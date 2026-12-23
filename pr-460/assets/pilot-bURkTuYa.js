const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-BHDSNXzr.js","./asset-Bs08ZrUl.js","./RoundedBoxGeometry-Cu98pNIq.js","./skeleton-DFbt8Vyp.js","./materials-CQ5uf7l1.js","./materials-C-TGnGPh.js","./modulepreload-polyfill-B5Qt9EMX.js","./middle_pool-BDdoJOjC.js","./junction_lawns-VMulb-x5.js","./index-DhapNwMC.js","./jorge-lane-Fvfu3crW.js","./pool-levels-BV4iup9R.js","./index-D8O4UUDP.js","./smooth-path-DaC1TXw_.js","./paseo-details-BtMJPPQA.js","./catalog-C1uKVPG_.js"])))=>i.map(i=>d[i]);
var ii=Object.defineProperty;var ci=(e,o,s)=>o in e?ii(e,o,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[o]=s;var $e=(e,o,s)=>ci(e,typeof o!="symbol"?o+"":o,s);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as dr,a as d0,g as ln,l as li,c as Ds,m as nn,d as Zo,e as T1,n as ao,w as $0,f as Sn,p as vn,h as T0,G as hi,t as ur,i as Xa,j as Rn,k as ds,o as I1,s as fi,_ as Ia}from"./middle_pool-BDdoJOjC.js";import{V as xo,C as tt,b as L,D as di,R as m1,H as ba,B as qo,F as I0,O as ui,S as v1,M as Zt,c as g1,W as pr,L as Fn,d as B0,e as U0,U as Ka,A as pi,f as mi,g as vi,N as gi,h as wi,P as xi,i as bi,j as yi,I as Ho,k as Mi,l as zi,m as ki,n as Si,o as ya,p as mr,q as vr,r as Pi,s as Ai,t as To,G as Wo,u as Ma,v as Nt,w as G1,a as Ei,x as Xs,y as w1,Q as vs,z as ss,E as gr,J as Ti,K as Ii,T as x1,X as So,Y as us,Z as wr,_ as Za,$ as Dn,a0 as zo,a1 as jo,a2 as Gi,a3 as _i,a4 as Di,a5 as _1,a6 as Nn,a7 as Es,a8 as xr,a9 as qi,aa as Wi,ab as ji,ac as Ci,ad as Li,ae as Ri,af as Fi}from"./asset-Bs08ZrUl.js";import{c as so,a as za,d as D1,b as Ga,e as gs,l as q1,f as Ni,g as la}from"./junction_lawns-VMulb-x5.js";function ha(e){let o=0;for(let s=0;s<e.length;s++){const a=e[s],t=e[(s+1)%e.length];o+=a[0]*t[1]-t[0]*a[1]}return o/2}function as(e,o,s){let a=!1;for(let t=0,r=s.length-1;t<s.length;r=t++){const n=s[t][0],f=s[t][1],d=s[r][0],c=s[r][1];f>o!=c>o&&e<(d-n)*(o-f)/(c-f)+n&&(a=!a)}return a}function br(e,o,s,a,t,r){const n=t-s,f=r-a,d=n*n+f*f;let c=d>0?((e-s)*n+(o-a)*f)/d:0;return c=Math.max(0,Math.min(1,c)),Math.hypot(e-(s+c*n),o-(a+c*f))}function W1(e,o,s){let a=1/0;for(let t=0;t+1<s.length;t++)a=Math.min(a,br(e,o,s[t][0],s[t][1],s[t+1][0],s[t+1][1]));return a}function Vi(e){let o=1/0,s=1/0,a=-1/0,t=-1/0;for(const r of e)o=Math.min(o,r[0]),s=Math.min(s,r[1]),a=Math.max(a,r[0]),t=Math.max(t,r[1]);return[o,s,a,t]}function b0(e,o){const s=Math.hypot(o[0],o[1]),a=o[0]/s,t=o[1]/s;return{ox:e[0],oz:e[1],ax:a,az:t,cx:-t,cz:a}}function mt(e,o,s){const a=o-e.ox,t=s-e.oz;return[a*e.ax+t*e.az,a*e.cx+t*e.cz]}function Q(e,o,s){return[e.ox+e.ax*o+e.cx*s,e.oz+e.az*o+e.cz*s]}const Un=(e,o,s)=>Math.max(o,Math.min(s,e)),Ao={axis:dr.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},p0={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:d0.end,stoneFrom:d0.across[0]}},j1={along:8*p0.ramp.pitch-p0.gate,across:2*p0.ramp.pitch-(p0.ramp.crossPhase+1.5*p0.ramp.pitch)},Ge=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:C1,apron:_a,lane:Da}=Ao,yr=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${C1.along.map(Ge)}));
  vec2 d = p - vec2(${C1.origin.map(Ge)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${Ge(Ao.crossing)};
  pitch = apron ? ${Ge(_a.pitch)} : ${Ge(Da.pitch)};
  edge = (apron ? ${Ge(_a.edge)} : ${Ge(Da.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${Ge(Ao.slot)} : ${Ge(Ao.crossing)}),
              w.y + (apron ? ${Ge(_a.crossPhase)} : ${Ge(Da.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${Ge(Ao.slot)}) < ${Ge(Ao.slotHalfBand)}
      || abs(w.x-${Ge(Ao.crossing)}) < ${Ge(Ao.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:L1,ramp:$i,porch:R1}=p0,Ui=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${Ge(L1.phase)},0.);
  vec2 landing = (p + vec2(${Ge(j1.along)},${Ge(j1.across)}))
                  * (${Ge(L1.pitch)}/${Ge($i.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${Ge(R1.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${Ge(R1.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,Mr=`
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
`,Us=b0(Ao.axis.origin,Ao.axis.along),es=(e,o)=>mt(Us,e,o),bo=(e,o)=>Q(Us,e,o),zr=30,Bi=b0(so.foot,[so.toward[0]-so.foot[0],so.toward[1]-so.foot[1]]),b1=e=>Q(Bi,zr,-e),ka=es(...b1(0))[0],hn=[[2,.85],[6.4,.95],[Ao.slot,.57],[Ao.crossing,.57],[ka,.6]];function an(e){for(let o=1;o<hn.length;o++){const[s,a]=hn[o-1],[t,r]=hn[o];if(e<=t)return a+(r-a)*Math.max(0,(e-s)/(t-s))}return .6}function Hi(e,o){const[s,a]=es(e,o);return s>=2&&s<ka&&Math.abs(a)<1.15?an(s):void 0}function Oi(e,o){const[s,a]=es(e,o);return s>=2.2&&s<ka+.35&&Math.abs(a)<(s<=11.45?.78:.69)}function Ja(e,o){const[s,a]=es(e,o);return s<25.6&&Math.abs(a)<2.3}function Yi(e,o){const[s,a]=es(e,o);return s>14&&s<25.7&&a>0&&a<2.25}function Xi(e,o){const[s,a]=es(e,o);return a>0&&a<1.25&&(Math.abs(s-17.48)<.93&&a>.67||Math.abs(s-22.83)<.86&&a>.54)}function fo(e){const o=e.map(s=>s.length);return()=>e.forEach((s,a)=>{s.length=o[a]})}const Ts={x:-170.47,z:63.99,turn:-45,soil:.6},qn=93.6,Pn=qn-za.end,h0=-.27,An=-za.across[0],Fs=za.risers.map(e=>qn-e),rn=71.7,Sa=123;function on(e,o){return o<An?h0*Fs.filter(s=>e>s).length/Fs.length:h0*Un((e-Pn)/za.end,0,1)}function Ki(e,o){const[s,a]=es(e,o);if(s>=rn&&s<=Sa&&Math.abs(a)<=.95)return on(s,a);if(s>=94.6&&s<=96.6&&a>=-2&&a<-.95)return h0}function Zi(e,o){const[s,a]=es(e,o);return s>=64&&s<Sa-.35&&Math.abs(a)<(s<71.7?.56:.61)||s>=94.85&&s<=96.35&&a>-1.76&&a<0}function qa(e,o){const[s,a]=bo(e,o);return{x:s,z:a}}const Ji=[[26,-.45,1.5],[29.7,-.45,1.5]],zs=b0(ln.center,ln.forward),ws=(e,o)=>Q(zs,e,o),kr=(e,o)=>mt(zs,e,o),{beds:Qi,openings:ec,doorway:Wa,paving:Qa}=li,e1=[...Qa.sections,...Ji],fn=e1.slice(1).flatMap(([e,o,s],a)=>{const[t,r,n]=e1[a];return t<e?[{a:t,b:e,l:r,r:o,t:n,s}]:[]});function F1(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[s,a]=kr(e,o),t=.23;if(s<-7.6||s>e1.at(-1)[0]-t)return!1;if(s<.35)return Math.abs(a)<ln.opening/2-t;const r=fn.find(f=>s<=f.b),n=(s-r.a)/(r.b-r.a);return a>r.l+(r.r-r.l)*n+t&&a<r.t+(r.s-r.t)*n-t}const Sr=ec.map(e=>{const[o,s]=e.facade,a=s[0]-o[0],t=s[1]-o[1],r=b0(o,[a,t]);return{...e,frame:r,mid:Math.hypot(a,t)*e.at}}),oo=b0([...p0.origin],[...p0.along]),Q0=p0.end,En=[0,10,18,20.78,22.212226,23.61,29.5,Q0],_o=e=>-.88552083*Math.max(0,(e-29.5)/(Q0-29.5)),rs=(e,o=0)=>Q(oo,e,o+_o(e)),ja=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(p0.gate-p0.ramp.end)/13.2];function S0(e){const o=Math.max(1,En.findIndex(s=>s>=e));return ja[o-1]+(ja[o]-ja[o-1])*(e-En[o-1])/(En[o]-En[o-1])}function Pa(e,o){const[s,a]=mt(oo,e,o);return[s,a-_o(s)]}function tc(e,o){const[s,a]=Pa(e,o);if(Math.abs(s-22.212226)<.77&&a>=-2.1&&a<-1)return .6;if(s>=-1e-7&&s<=Q0&&Math.abs(a)<=1)return S0(s)}function oc(e,o){const[s,a]=Pa(e,o);if(!(s<-.5||s>Q0||Math.abs(a)>1.5))return Math.abs(s-22.212226)<.77&&a<-.74?!0:s>=-1e-7&&Math.abs(a)<(s>Q0-.45?.61:.77)}const sc=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,s,a])=>[[e,s],[o,s],[o,a],[e,a]].map(([t,r])=>Q(oo,t,r)));function nc(e,o){const[s,a]=mt(oo,e,o);return s>11&&s<34.6&&a>-4.2&&a<5.4}const ac=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,s,a,t])=>{const[r,n]=rs(Number(o));return{id:"W2-"+e,label:String(t),photo:"IMG_"+e,x:r,z:n,yaw:Number(s),pitch:Number(a),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),rc=[{s:11.45,c:-2.34,y:2.29,nx:-oo.ax,nz:-oo.az},{s:26.68,c:1.04,y:2.03,nx:-oo.cx,nz:-oo.cz}].map(({s:e,c:o,y:s,nx:a,nz:t})=>{const[r,n]=Q(oo,e,o);return{x:r,y:s,z:n,nx:a,nz:t,w:.69,text:"CALLE EVA"}}),Tn={x0:-186,x1:-117,z0:10,z1:126},ic={x0:-250,x1:-100,z0:-20,z1:140},cc=36.4552,lc=-5.05,[hc,fc]=ws(-1.45,0),[dc,uc]=ws(12,.14),t1=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_2974",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path. IMG_2974 looks down the lane. IMG_3170 shows the ironwork from the lawn."},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...ac,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...qa(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...qa(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...qa(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:hc,z:fc,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:dc,z:uc,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function pc(e){if(!e)return null;const o=e.toUpperCase();return t1.find(s=>s.id===o)??null}const Bs={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},Xn={grain:.019,halo:.032,fringe:0,distort:.103},N1={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function mc(){const e=new URLSearchParams(location.search),o=e.get("q"),s=e.get("t"),a=t=>{const r=e.get(t);return r?Number(r):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in Bs?o:null,time:s==="golden"||s==="afternoon"||s==="midday"?s:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:a("w"),h:a("h"),debug:e.get("debug")}}const yn=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function Kn(){const e=new di(new Uint16Array(4),1,1,1);return e.format=m1,e.type=ba,e.needsUpdate=!0,e}const Yt={uTime:{value:0},uSunDir:{value:new L(0,1,0)},uSunColor:{value:new tt(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new tt(.8,.6,.4)},uSkyZenith:{value:new tt(.1,.2,.4)},uSkyMid:{value:new tt(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new tt(1,.5,.2)},uSkyGround:{value:new tt(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:Kn()},uProbeB:{value:Kn()},uProbeC:{value:Kn()},uProbeD:{value:Kn()},uProbeOrigin:{value:new L(0,0,0)},uProbeSize:{value:new L(1,1,1)},uProbeOn:{value:0},uPcss:{value:new xo(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new xo(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new xo(0,0,-100,1))},uGroundBounce:{value:new tt(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new xo(0,0,0,0))},uSkyWarm:{value:0}},y1=new qo;y1.setAttribute("position",new I0([-1,-1,0,3,-1,0,-1,3,0],3));y1.setAttribute("uv",new I0([0,0,2,0,0,2],2));const vc="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Bn=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,gc=new ui(-1,1,1,-1,0,1),Pr=new v1,M1=new Zt(y1,void 0);M1.frustumCulled=!1;Pr.add(M1);function Jo(e,o,s={}){return new g1({vertexShader:vc,fragmentShader:e,uniforms:o,defines:s,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Qo(e,o,s){M1.material=o,e.setRenderTarget(s),e.render(Pr,gc)}function cs(e,o,s={}){return new pr(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:ba,format:m1,minFilter:Fn,magFilter:Fn,depthBuffer:!1,generateMipmaps:!1,...s})}const wc=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${Bn}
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
}`,xc=`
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
}`;class bc{constructor(o,s){$e(this,"rt");$e(this,"tmp");$e(this,"gtao");$e(this,"blur");$e(this,"frame",0);this.rt=cs(o,s,{type:Ka}),this.tmp=cs(o,s,{type:Ka}),this.gtao=Jo(wc,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new U0},uProj:{value:new U0},uRes:{value:new B0(o,s)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Jo(xc,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new B0(1/o,1/s)},uProjInv:{value:new U0}})}resize(o,s){this.rt.setSize(o,s),this.tmp.setSize(o,s),this.gtao.uniforms.uRes.value.set(o,s),this.blur.uniforms.uTexel.value.set(1/o,1/s)}render(o,s,a,t){const r=this.gtao.uniforms;r.tDepth.value=a,r.tG.value=t,r.uProjInv.value.copy(s.projectionMatrixInverse),r.uProj.value.copy(s.projectionMatrix),r.uFrame.value=this.frame++%16,Qo(o,this.gtao,this.tmp);const n=this.blur.uniforms;n.tAO.value=this.tmp.texture,n.tDepth.value=a,n.uProjInv.value.copy(s.projectionMatrixInverse),Qo(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const yc=`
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
}`,Mc=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class zc{constructor(o,s){$e(this,"down",[]);$e(this,"up",[]);$e(this,"downMat");$e(this,"upMat");$e(this,"levels",5);this.downMat=Jo(yc,{tSrc:{value:null},uTexel:{value:new B0},uClamp:{value:40}}),this.upMat=Jo(Mc,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new B0},uMix:{value:.9}}),this.build(o,s)}build(o,s){for(const a of[...this.down,...this.up])a.dispose();this.down=[],this.up=[];for(let a=0;a<this.levels;a++){const t=Math.pow(2,a+1);this.down.push(cs(o/t,s/t)),this.up.push(cs(o/t,s/t))}}resize(o,s){this.build(o,s)}get output(){return this.up[0].texture}render(o,s,a,t){let r=s,n=a,f=t;for(let i=0;i<this.levels;i++)this.downMat.uniforms.tSrc.value=r,this.downMat.uniforms.uTexel.value.set(1/n,1/f),Qo(o,this.downMat,this.down[i]),r=this.down[i].texture,n=this.down[i].width,f=this.down[i].height;let d=this.down[this.levels-1].texture,c=this.down[this.levels-1].width,l=this.down[this.levels-1].height;for(let i=this.levels-1;i>=0;i--)this.upMat.uniforms.tLow.value=d,this.upMat.uniforms.tHigh.value=this.down[i].texture,this.upMat.uniforms.uTexel.value.set(1/c,1/l),this.upMat.uniforms.uMix.value=i===this.levels-1?0:.85,Qo(o,this.upMat,this.up[i]),d=this.up[i].texture,c=this.up[i].width,l=this.up[i].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const kc=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform mat4 uClipToCourt; uniform bool uLocalDaylight;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${Bn}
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
}`,Sc=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${Bn}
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
}`,Pc=`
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
}`;class Ac{constructor(o,s){$e(this,"merged");$e(this,"ldr");$e(this,"fxaa");$e(this,"merge");$e(this,"comp");this.merged=cs(o,s,{generateMipmaps:!0,minFilter:mi}),this.ldr=cs(o,s,{type:Ka}),this.fxaa=Jo(Pc,{tSrc:{value:null},uRes:{value:new B0(o,s)}}),this.merge=Jo(kc,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uLocalDaylight:{value:!1},uClipToCourt:{value:new U0},uShaftRes:{value:new B0(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new xo(0,0,0,0)},uGRes:{value:new B0(o,s)}}),this.comp=Jo(Sc,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new B0(o,s)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:Xn.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:Xn.halo},uFringe:{value:Xn.fringe},uDistort:{value:Xn.distort},uAutoExp:{value:1},uSunUV:{value:new L},uSunCol:{value:new tt},uFlare:{value:1},uGlare:{value:new L},uWarm:Yt.uSkyWarm})}resize(o,s){this.merged.setSize(o,s),this.ldr.setSize(o,s),this.comp.uniforms.uRes.value.set(o,s),this.fxaa.uniforms.uRes.value.set(o,s),this.merge.uniforms.uGRes.value.set(o,s)}setHaze(o,s,a,t){this.merge.uniforms.uHazeCol.value.set(o,s,a,t)}mergeInputs(o,s,a,t,r,n,f,d,c,l=!1){const i=this.merge.uniforms;i.tDepth.value=f??null,i.uLocalDaylight.value=!!(l&&f&&(d!=null&&d.isPerspectiveCamera)&&!(d instanceof pi)&&!o.xr.isPresenting),d&&i.uLocalDaylight.value&&i.uClipToCourt.value.makeTranslation(151.8,0,-58.4).multiply(d.matrixWorld).multiply(d.projectionMatrixInverse),d&&(i.uNear.value=d.near,i.uFar.value=d.far),c&&i.uShaftRes.value.copy(c),i.tColor.value=s,i.tG.value=a,i.tAO.value=t,i.tShaft.value=r,i.tSSR.value=n,i.uAO.value=t?1:0,i.uShaft.value=r?1:0,i.uSSR.value=n?1:0,Qo(o,this.merge,this.merged)}finish(o,s,a,t,r){const n=this.comp.uniforms;n.uSunUV.value.copy(r.sunUV),n.uSunCol.value.copy(r.sunCol),n.uFlare.value=r.flare,r.glare?n.uGlare.value.copy(r.glare):n.uGlare.value.set(0,0,0),n.tHdr.value=s,n.tBloom.value=a,n.tExp.value=t,n.tG.value=r.gbuf,n.uCourt.value=r.court&&s===this.merged.texture&&this.merge.uniforms.uLocalDaylight.value?1:0,n.uEV.value=r.ev,n.uBodycam.value=r.bodycam,n.uSharp.value=r.sharp,n.uGrain.value=r.grain,n.uTime.value=r.time,n.uTone.value=r.tone,n.uAutoExp.value=r.auto?1:0,Qo(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Qo(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const Ec=`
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
}`;class Tc{constructor(){$e(this,"a",cs(1,1));$e(this,"b",cs(1,1));$e(this,"mat");$e(this,"first",1);this.mat=Jo(Ec,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new B0(1,1)}})}get texture(){return this.a.texture}render(o,s,a,t,r,n){const f=this.mat.uniforms;f.tColor.value=s,f.tG.value=n,f.tPrev.value=this.a.texture,f.uDt.value=Math.min(r,.1),f.uFirst.value=this.first,f.uSize.value.set(a,t),this.first=0,Qo(o,this.mat,this.b);const d=this.a;this.a=this.b,this.b=d}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const V0={segments:24,rectangles:8,mats:4,air:4};function dn(e,o,s){if(o>s)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${s}`)}function Zs(e){return{value:Array.from({length:e},()=>new xo(0,0,0,0))}}function Zn(e,o){const s=new Map;for(const a of e){if(!a.id||s.has(a.id))throw Error(`Invalid or duplicate ${o} ID: ${a.id}`);s.set(a.id,a)}return s}function Ic(e){const o=Zn(e,"section"),s=new Map;let a=0,t=0,r=0;for(const b of o.values()){s.set(b.id,Zn(b.lanes,b.id+" lane")),Zn(b.rectangles,b.id+" rectangle"),Zn(b.mats,b.id+" mat");for(const w of b.lanes){if(w.pts.length<2)throw Error(`Empty lane ${b.id}/${w.id}`);a+=w.pts.length-1}t+=b.rectangles.length,r+=b.mats.length}dn("lane segments",a,V0.segments),dn("rectangles",t,V0.rectangles),dn("mats",r,V0.mats);const n=Zs(V0.segments),f=Zs(V0.segments),d=Zs(V0.rectangles),c=Zs(V0.rectangles),l=Zs(V0.rectangles),i=Zs(V0.mats),h={value:new xo(0,0,0,0)};let p=0,m=0,v=0;for(const b of o.values()){const w=s.get(b.id);for(const y of[...w.keys()].sort()){const z=w.get(y);let k=0;for(let A=1;A<z.pts.length;A++){const[P,S]=z.pts[A-1],[D,U]=z.pts[A],F=Math.hypot(D-P,U-S);if(!(F>0&&Number.isFinite(F)&&z.hw>0))throw Error(`Invalid segment ${b.id}/${y}/${A-1}`);n.value[p].set(P,S,D,U),f.value[p++].set(z.hw,z.front,k,z.kind),k+=F}}for(const y of b.rectangles)d.value[m].set(y.f.ox,y.f.oz,y.f.ax,y.f.az),c.value[m].set(y.a0,y.a1,y.c0,y.c1),l.value[m++].set(y.kind,y.y,0,0);for(const y of b.mats)i.value[v].set(y.x,y.z,y.along,y.angle),h.value.setComponent(v++,y.across)}function g(b,w,y){var k,A;const z=(A=(k=s.get(b))==null?void 0:k.get(w))==null?void 0:A.pts;if(!(z!=null&&z[y])||!z[y+1])throw Error(`Missing paving axis ${b}/${w}/${y}`);return{value:new xo(...z[y],...z[y+1])}}return{segment:g,uniforms:{uLaneA:n,uLaneB:f,uRectA:d,uRectB:c,uRectC:l,uMatA:i,uMatAcross:h}}}const Gc=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${V0.air}]; uniform vec4 uAirB[${V0.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${Bn}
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
  for (int i = 0; i < ${V0.air}; i++) {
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
  for (int i = 0; i < ${V0.air}; i++) {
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
}`;class _c{constructor(o,s,a,t){$e(this,"rt");$e(this,"mat");$e(this,"frame",0);$e(this,"invVP",new U0);dn("shaft air boxes",t.length,V0.air),this.rt=cs(o,s);const r=Array.from({length:V0.air},()=>new xo),n=Array.from({length:V0.air},()=>new xo);t.forEach((f,d)=>{r[d].set(f.cx,f.cz,f.halfLen,f.halfWidth),n[d].set(f.ax,f.az,f.density,f.height)}),this.mat=Jo(Gc,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new U0},uCam:{value:new L},uSunDir:{value:new L},uSunColor:{value:new tt},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:r},uAirB:{value:n}},{STEPS:String(a)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,s){this.rt.setSize(o,s)}render(o,s,a,t,r,n){const f=t.shadow.map;if(!f)return!1;const d=this.mat.uniforms;return this.invVP.copy(s.projectionMatrix).multiply(s.matrixWorldInverse).invert(),d.tDepth.value=a,d.tShadow.value=f.texture,d.uShadowMat.value.copy(t.shadow.matrix),d.uCam.value.copy(s.position),d.uSunDir.value.copy(t.position).sub(t.target.position).normalize(),d.uSunColor.value.copy(r),d.uFrame.value=this.frame++%32,d.uTime.value=performance.now()/1e3,d.uNear.value=s.near,d.uFar.value=s.far,d.uGain.value=n,d.uBias.value=Math.abs(t.shadow.bias)*1.5+2e-4,Qo(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const Dc=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${Bn}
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
}`;class qc{constructor(o,s,a){$e(this,"rt");$e(this,"mat");$e(this,"frame",0);this.rt=cs(o,s),this.mat=Jo(Dc,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new U0},uProjInv:{value:new U0},uFrame:{value:0}},{SSR_STEPS:String(a)})}resize(o,s){this.rt.setSize(o,s)}render(o,s,a,t,r){const n=this.mat.uniforms;n.tColor.value=a,n.tDepth.value=t,n.tG.value=r,n.uProj.value.copy(s.projectionMatrix),n.uProjInv.value.copy(s.projectionMatrixInverse),n.uFrame.value=this.frame++%16,Qo(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const Wc=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class jc{constructor(o,s){$e(this,"renderer");$e(this,"sceneRT");$e(this,"width",2);$e(this,"height",2);$e(this,"preset",Bs.balanced);$e(this,"caps");$e(this,"ao",null);$e(this,"shafts",null);$e(this,"ssr",null);$e(this,"bloom");$e(this,"exposure",new Tc);$e(this,"comp");$e(this,"debugMat",Jo(Wc,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));$e(this,"airs",[]);$e(this,"sun",null);$e(this,"sunColor",new tt(1,1,1));$e(this,"shaftGain",1);$e(this,"flare",1);$e(this,"glareWorld",null);$e(this,"glareAmt",0);$e(this,"glareV",new L);$e(this,"hazeDensity",.03);$e(this,"hazeScale",1.1);$e(this,"preRender",[]);$e(this,"debug",null);$e(this,"fixedExposure",null);$e(this,"viewEV",0);$e(this,"sunUV",new L);$e(this,"sunTmp",new L);$e(this,"camera",null);$e(this,"shaftResV",new B0(1,1));this.settings=s;const a=new vi({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=a,a.toneMapping=gi,a.outputColorSpace=wi,a.shadowMap.enabled=!0,a.shadowMap.type=xi,a.shadowMap.autoUpdate=!1,a.autoClear=!0,a.setClearColor(0,1);const t=a.getContext(),r=typeof WebGL2RenderingContext<"u"&&t instanceof WebGL2RenderingContext;this.caps={webgl2:r,halfFloat:!!t.getExtension("EXT_color_buffer_half_float")||!!t.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:r?t.getParameter(t.MAX_SAMPLES):0}}setMergeHaze(){const o=Yt.uSkyWarm.value,s=this.hazeScale;this.comp.setHaze(this.sunColor.r*s,this.sunColor.g*s*.8,this.sunColor.b*s*.5,o>0?this.hazeDensity*o:0)}courtEnabled(o){return o.time==="midday"&&o.tone==="filmic"&&this.fixedExposure===null}setQuality(o){this.preset=o,this.build()}fit(o,s,a,t=1){let r=o*a,n=s*a;const f=this.preset.maxPixels,d=Math.min(1,Math.sqrt(f/(r*n)))*t;r=Math.max(2,Math.round(r*d)),n=Math.max(2,Math.round(n*d)),!(r===this.width&&n===this.height&&this.sceneRT)&&(this.width=r,this.height=n,this.renderer.setPixelRatio(1),this.renderer.setSize(r,n,!1),this.build())}build(){var c,l,i,h;const o=this.width,s=this.height,a=this.preset,t=Math.min(a.msaa,this.caps.maxSamples);this.caps.msaa=t,(c=this.sceneRT)==null||c.dispose();const r=new bi(o,s);r.type=yi,this.sceneRT=new pr(o,s,{type:ba,format:m1,count:2,samples:t,minFilter:Fn,magFilter:Fn,depthBuffer:!0,depthTexture:r,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const n=p=>[Math.max(2,Math.round(o*p)),Math.max(2,Math.round(s*p))];if((l=this.ao)==null||l.dispose(),this.ao=null,a.gtao!=="off"){const[p,m]=n(a.gtao==="half"?.5:1);this.ao=new bc(p,m)}(i=this.shafts)==null||i.dispose();const[f,d]=n(a.rayScale);if(this.shafts=new _c(f,d,a.steps,this.airs),(h=this.ssr)==null||h.dispose(),this.ssr=null,a.ssr!=="off"){const[p,m]=n(a.ssr==="half"?.5:1);this.ssr=new qc(p,m,a.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,s):this.bloom=new zc(o,s),this.comp?this.comp.resize(o,s):this.comp=new Ac(o,s),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,s,a){const t=this.renderer,r=this.settings();for(const h of this.preRender)h(t,o,s);this.camera=s,Yt.uExpTex.value=this.exposure.texture,t.setRenderTarget(this.sceneRT),t.setClearColor(0,1),t.clear(!0,!0,!0),t.render(o,s);const n=this.sceneRT.depthTexture,f=this.sceneRT.textures[0],d=this.sceneRT.textures[1];let c=null;this.ao&&r.ao&&(this.ao.render(t,s,n,d),c=this.ao.rt.texture);let l=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(t,s,n,this.sun,this.sunColor,this.shaftGain)&&(l=this.shafts.rt.texture);let i=null;this.ssr&&r.reflections&&(this.ssr.render(t,s,f,n,d),i=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(t,f,d,c,l,i,n,s,this.shaftRes(),this.courtEnabled(r)),this.finishFrom(this.comp.merged.texture,a,r),t.setRenderTarget(null)}finishFrom(o,s,a){const t=this.renderer;if(this.bloom.render(t,o,this.width,this.height),this.exposure.render(t,this.comp.merged.texture,this.width,this.height,s.dt,this.sceneRT.textures[1]),this.debug){const r=this.debugMat.uniforms;let n=o;r.uMode.value=0,this.debug==="ao"&&this.ao?(n=this.ao.rt.texture,r.uMode.value=0):this.debug==="shafts"&&this.shafts?(n=this.shafts.rt.texture,r.uMode.value=2,r.uScale.value=1):this.debug==="g"?(n=this.sceneRT.textures[1],r.uMode.value=2,r.uScale.value=1):this.debug==="depth"?(n=this.sceneRT.depthTexture,r.uMode.value=1):this.debug==="ssr"&&this.ssr?(n=this.ssr.rt.texture,r.uMode.value=2):this.debug==="bloom"?(n=this.bloom.output,r.uMode.value=2,r.uScale.value=1):this.debug==="hdr"&&(n=this.sceneRT.textures[0],r.uMode.value=2,r.uScale.value=.3),r.tSrc.value=n,Qo(t,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const r=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),n=r.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new L(0,0,-1).applyQuaternion(this.camera.quaternion).dot(r)>0&&Math.abs(n.x)<.98&&Math.abs(n.y)<.98&&this.sunUV.set(n.x*.5+.5,n.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const r=this.glareWorld.clone().project(this.camera),n=this.glareWorld.clone().sub(this.camera.position),f=new L(0,0,-1).applyQuaternion(this.camera.quaternion);n.dot(f)>0&&Math.abs(r.x)<.95&&Math.abs(r.y)<.95&&this.glareV.set(r.x*.5+.5,r.y*.5+.5,this.glareAmt)}this.comp.finish(t,o,this.bloom.output,this.exposure.texture,{court:this.courtEnabled(a),glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:a.exposure+this.viewEV,bodycam:a.bodycam,sharp:a.sharpness,grain:a.grain?.019:0,time:s.time,tone:a.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,s){const a=this.renderer,t=this.settings();for(const i of this.preRender)i(a,o,s);a.setRenderTarget(this.sceneRT),a.setClearColor(0,1),a.clear(!0,!0,!0),a.render(o,s);const r=this.sceneRT.depthTexture,n=this.sceneRT.textures[0],f=this.sceneRT.textures[1];let d=null;this.ao&&t.ao&&(this.ao.render(a,s,r,f),d=this.ao.rt.texture);let c=null;this.shafts&&t.shafts&&this.sun&&this.shafts.render(a,s,r,this.sun,this.sunColor,this.shaftGain)&&(c=this.shafts.rt.texture);let l=null;return this.ssr&&t.reflections&&(this.ssr.render(a,s,n,r,f),l=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(a,n,f,d,c,l,r,s,this.shaftRes(),this.courtEnabled(t)),this.comp.merged.texture}}const ns=Math.PI/180;function Cc(e,o,s){const t=e.getTime()/864e5+24405875e-1-2451545,r=(280.46+.9856474*t)%360,n=(357.528+.9856003*t)%360*ns,f=(r+1.915*Math.sin(n)+.02*Math.sin(2*n))*ns,d=(23.439-4e-7*t)*ns,c=Math.asin(Math.sin(d)*Math.sin(f)),l=Math.atan2(Math.cos(d)*Math.sin(f),Math.cos(f)),h=((280.46061837+360.98564736629*t)%360+s)*ns-l,p=o*ns,m=Math.sin(p)*Math.sin(c)+Math.cos(p)*Math.cos(c)*Math.cos(h),v=Math.asin(m),g=Math.atan2(Math.sin(h),Math.cos(h)*Math.sin(p)-Math.tan(c)*Math.cos(p))+Math.PI;return{elevation:v/ns,azimuth:(g/ns%360+360)%360}}function Lc(e){const o=e.elevation*ns,s=e.azimuth*ns;return[Math.sin(s)*Math.cos(o),Math.sin(o),-Math.cos(s)*Math.cos(o)]}function Rc(e){const o=Math.max(e,1.5),s=1/(Math.sin(o*ns)+.15*Math.pow(o+3.885,-1.253)),t=[.115,.17,.27].map(n=>Math.exp(-n*s)),r=Math.max(...t);return[t[0]/r,t[1]/r,t[2]/r]}const Fc={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},cn={el:NaN,az:NaN},Is={el:NaN,az:NaN};function V1(e){const o=Fc[e],s=Cc(new Date(o.when),cc,lc);o.el!==void 0&&o.az!==void 0&&(s.elevation=o.el,s.azimuth=o.az),e==="golden"&&Number.isFinite(Is.el)&&Number.isFinite(Is.az)&&(s.elevation=Is.el,s.azimuth=Is.az),Number.isFinite(cn.el)&&(s.elevation=cn.el),Number.isFinite(cn.az)&&(s.azimuth=cn.az);const a=Lc(s),t=new L(a[0],a[1],a[2]).normalize(),r=Rc(e==="golden"?Math.min(s.elevation,Yt.uSkyWarm.value>0?5.5:8.5):s.elevation),n=new tt(r[0],r[1],r[2]);return Yt.uSunDir.value.copy(t),Yt.uSunColor.value.copy(n),Yt.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(s.elevation*Math.PI/180)*3)),Yt.uSkyHorizon.value.setRGB(...o.horizon),Yt.uSkyMid.value.setRGB(...o.mid),Yt.uSkyZenith.value.setRGB(...o.zenith),Yt.uSkyGlow.value.setRGB(...o.glow),Yt.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:s,dir:t,colour:n}}const Nc=`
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
}`,Vc=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,$1=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${Nc}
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
}`;function U1(e,o){const s={};e?s.MRT="1":s.ENVCOOL="1",o&&(s.DISC="1",s.MOUNTAINS="1");const a=e?$1:$1.replace("layout(location = 1) out highp vec4 gNormal;","");return new g1({vertexShader:Vc,fragmentShader:a,defines:s,uniforms:{uSunDir:Yt.uSunDir,uSunColor:Yt.uSunColor,uSkyHorizon:Yt.uSkyHorizon,uSkyMid:Yt.uSkyMid,uSkyGain:e?Yt.uSkyGain:{value:1},uExpTex:Yt.uExpTex,uSkyZenith:Yt.uSkyZenith,uSkyGlow:Yt.uSkyGlow,uSkyGround:Yt.uSkyGround,uSkyWarm:Yt.uSkyWarm,uDisc:{value:60}},side:Si,depthWrite:!1,depthTest:!1,toneMapped:!1})}class $c{constructor(o){$e(this,"dome");$e(this,"cubeRT");$e(this,"cubeCam");$e(this,"capScene",new v1);$e(this,"pmrem");$e(this,"envRT",null);this.renderer=o;const s=new Ho(1,3);this.dome=new Zt(s,U1(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const a=new Zt(s,U1(!1,!1));a.frustumCulled=!1,this.capScene.add(a),this.cubeRT=new Mi(128,{type:ba,generateMipmaps:!1}),this.cubeCam=new zi(.1,10,this.cubeRT),this.pmrem=new ki(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const s=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=s,o.environment=s.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class Vt{constructor(){$e(this,"pos",[]);$e(this,"nor",[]);$e(this,"uv",[]);$e(this,"idx",[]);$e(this,"seeds",[]);$e(this,"seed",0);$e(this,"extra",{});$e(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,s){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*s).fill(0),this.extraSize[o]=s)}vertex(o,s,a,t,r){const n=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(s[0],s[1],s[2]),this.uv.push(a,t),this.seeds.push(this.seed);for(const f of Object.keys(this.extra)){const d=this.extraSize[f],c=r&&r[f]?r[f]:new Array(d).fill(0);for(let l=0;l<d;l++)this.extra[f].push(c[l])}return n}tri(o,s,a){this.idx.push(o,s,a)}quad(o,s,a,t,r=0,n=0,f){const d=o1(o,s,t),c=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),l=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),i=this.vertex(o,d,r,n,f),h=this.vertex(s,d,r+c,n,f),p=this.vertex(a,d,r+c,n+l,f),m=this.vertex(t,d,r,n+l,f);this.tri(i,h,p),this.tri(i,p,m)}quadUV(o,s,a,t,r,n,f,d){const c=o1(o,s,t),l=this.vertex(o,c,r[0],r[1]),i=this.vertex(s,c,n[0],n[1]),h=this.vertex(a,c,f[0],f[1]),p=this.vertex(t,c,d[0],d[1]);this.tri(l,i,h),this.tri(l,h,p)}box(o,s,a,t,r,n){this.quad([o,s,n],[t,s,n],[t,r,n],[o,r,n],o,s),this.quad([t,s,a],[o,s,a],[o,r,a],[t,r,a],-t,s),this.quad([t,s,n],[t,s,a],[t,r,a],[t,r,n],n,s),this.quad([o,s,a],[o,s,n],[o,r,n],[o,r,a],-a,s),this.quad([o,r,n],[t,r,n],[t,r,a],[o,r,a],o,-n),this.quad([o,s,a],[t,s,a],[t,s,n],[o,s,n],o,a)}obox(o,s,a,t,r,n,f,d){const c=-t,l=a,i=r/2,h=n/2,p=(y,z)=>[o+a*y+c*z,s+t*y+l*z],m=p(-i,-h),v=p(i,-h),g=p(i,h),b=p(-i,h),w=(y,z)=>this.quad([y[0],f,y[1]],[z[0],f,z[1]],[z[0],d,z[1]],[y[0],d,y[1]],0,f);w(v,m),w(g,v),w(b,g),w(m,b),this.quad([m[0],d,m[1]],[b[0],d,b[1]],[g[0],d,g[1]],[v[0],d,v[1]],0,0)}horizontal(o,s,a=!0,t,r=[]){const n=[...o];for(const h of r)n.push(...h);const f=o.map(h=>new B0(h[0],h[1])),d=r.map(h=>h.map(p=>new B0(p[0],p[1]))),c=ya.triangulateShape(f,d),l=a?[0,1,0]:[0,-1,0],i=this.vertexCount;for(const h of n){const p=t?t(h[0],h[1]):[h[0],h[1]];this.vertex([h[0],s,h[1]],l,p[0],p[1])}for(const h of c){const p=n[h[0]],m=n[h[1]],v=n[h[2]];(m[0]-p[0])*(v[1]-p[1])-(m[1]-p[1])*(v[0]-p[0])<0===a?this.tri(i+h[0],i+h[1],i+h[2]):this.tri(i+h[0],i+h[2],i+h[1])}}merge(o){const s=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const a of o.idx)this.idx.push(a+s)}build(){const o=new qo;o.setAttribute("position",new I0(this.pos,3)),o.setAttribute("normal",new I0(this.nor,3)),o.setAttribute("uv",new I0(this.uv,2)),o.setAttribute("aSeed",new I0(this.seeds,1));for(const s of Object.keys(this.extra))o.setAttribute(s,new I0(this.extra[s],this.extraSize[s]));return o.setIndex(this.vertexCount>65535?new mr(this.idx,1):new vr(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function o1(e,o,s){const a=o[0]-e[0],t=o[1]-e[1],r=o[2]-e[2],n=s[0]-e[0],f=s[1]-e[1],d=s[2]-e[2];let c=t*d-r*f,l=r*n-a*d,i=a*f-t*n;const h=Math.hypot(c,l,i)||1;return c/=h,l/=h,i/=h,[c,l,i]}const Uc=`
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
`,Bc=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,Hc=`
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
      vec2 origin = vec2(${Ds.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${Ds.axis.along.join(",")}));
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
      vec2 offDeck = abs(vPWorld.xz-vec2(-176.65,20.1))-vec2(8.35,9.50);
      float house = smoothstep(.01,1.,max(offDeck.x,offDeck.y));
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
`;function e0(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},s=e.physical?new Pi({...o,clearcoat:1}):new Ai(o);return s.shadowSide=To,s.onBeforeCompile=a=>{if(a.uniforms.uTime=Yt.uTime,a.uniforms.uWind=Yt.uWind,a.uniforms.uSunDir=Yt.uSunDir,a.uniforms.uSunColor=Yt.uSunColor,a.uniforms.uBounce=Yt.uBounce,a.uniforms.uProbeOn=Yt.uProbeOn,a.uniforms.uProbeA=Yt.uProbeA,a.uniforms.uProbeB=Yt.uProbeB,a.uniforms.uProbeC=Yt.uProbeC,a.uniforms.uProbeD=Yt.uProbeD,a.uniforms.uProbeOrigin=Yt.uProbeOrigin,a.uniforms.uProbeSize=Yt.uProbeSize,a.uniforms.uPcss=Yt.uPcss,a.uniforms.uFlash=Yt.uFlash,a.uniforms.uCoverA=Yt.uCoverA,a.uniforms.uCoverB=Yt.uCoverB,a.uniforms.uGroundBounce=Yt.uGroundBounce,a.uniforms.uSkyWarm=Yt.uSkyWarm,e.uniforms)for(const c of Object.keys(e.uniforms))a.uniforms[c]=e.uniforms[c];a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${Bc}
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
${Uc}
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
      #endif`);const r=e.key==="stucco"||e.key==="stuccoWarm",n=e.key==="bark"?"ELENA_BARK":e.key==="brass"||e.key==="ironBlack"||e.key==="glass"?"ELENA_FITTING":e.key==="elena-grille-shutter"?"ELENA_SHUTTER":r?"ELENA_LIME":e.key==="painted"?"ELENA_JAMB":e.key==="terracotta"?"ELENA_LANDING":e.key==="timberDark"?"ELENA_RAIL":e.key==="leaves"||e.key==="foliagecore"?"ELENA_UNDERPLANT":e.key==="ground"||e.key==="elena-corner-drain"?"ELENA_CROSSING":"",d=(e.key==="painted"||e.key==="ground"||e.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+Hc;t=t.replace("#include <lights_fragment_maps>",n?`#define ${n}
`+d:d),t=t.replace("#include <opaque_fragment>",`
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
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),a.fragmentShader=t},s.customProgramCacheKey=()=>e.key,s}function Ee(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let s=o;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296}}function ms(e){let o=2166136261;for(let s=0;s<e.length;s++)o^=e.charCodeAt(s),o=Math.imul(o,16777619);return o>>>0}function u(e,o,s){return o+(s-o)*e()}function Ct(e,o,s){const[a,t]=bo(e,o);return new L(a,s,t)}const lo=e=>[e.x,e.y,e.z];function G0(e,o,s,a,t=a,r=6){const n=s.clone().sub(o).normalize(),f=n.clone().cross(Math.abs(n.y)>.9?new L(1,0,0):new L(0,1,0)).normalize(),d=n.clone().cross(f),c=l=>f.clone().multiplyScalar(Math.cos(l*2*Math.PI/r)).addScaledVector(d,Math.sin(l*2*Math.PI/r));for(let l=0;l<r;l++){const i=c(l),h=c(l+1);if(r>=6&&a>=.01)for(const[p,m,v]of[[o,a,-1],[s,t,1]]){const g=lo(n.clone().multiplyScalar(v)),b=e.vertex(lo(p),g,0,0),w=y=>e.vertex(lo(p.clone().addScaledVector(y,m)),g,y.dot(f)*m,y.dot(d)*m);e.tri(b,w(v>0?i:h),w(v>0?h:i))}e.quad(lo(o.clone().addScaledVector(i,a)),lo(o.clone().addScaledVector(h,a)),lo(s.clone().addScaledVector(h,t)),lo(s.clone().addScaledVector(i,t)))}}const bs=(e,o,s)=>new L(o*Math.cos(e),s,o*Math.sin(e));function z1(e,o,s,a){function t(d,c,l){s(d,c,.005,.0015,3);const i=e()*.5;for(let h=0;h<11;h++){const p=h*2.4+c.x*.9,m=h%2===0||o>=.75,v=.06+e()*.085,g=.023+e()*.025,b=.035+e()*.086,w=.045+e()*.075,y=i+.18*e();m&&a(d.clone().lerp(c,h/10),p,v,g,b,w,y)}if(l&&e()<.34)for(let h=0;h<6;h++)a(c,h*1.047,.044,.03,.055+e()*.029,.025,l)}function r(d,c,l,i,h=0){for(let p=0;p<8;p++){const m=p*2.4+c,v=d.clone().add(bs(m,i*.58,l*(.34+e()*.31)));s(d,v,.017,.006,5);for(let g=0;g<5;g++){const b=m+g*.91-1.82,w=v.clone().add(bs(b,i*(.34+e()*.45),l*(.08+e()*.35)));t(v,w,h)}}}function n(d,c,l,i){s(d,c,.026,.017),s(c,l,.018,.009);for(let h=0;h<8;h++){const p=l.clone().lerp(c,e()**2),m=p.clone().add(bs(2.4*h,.19+e()*.24,e()*.45-.12));s(p,m,.009,.004,4);for(let v=0;v<4;v++)t(m,m.clone().add(bs(v*1.57,.12+e()*.15,e()*.43-.22)),i)}}function f(d,c,l){s(d,c,.133,.085,9);for(const i of l)s(c,i,.078,.051,9);for(let i=0;i<13;i++){const h=l[i%l.length],p=h.clone().add(bs(i*2.4,.23+e()*.23,.04+e()*.2)),m=p.clone().add(bs(i*2.4+.38,.39+e()*.64,.11+e()*.84));s(h,p,.042,.03),s(p,m,.03,.013);for(let v=0;v<12;v++){const g=m.clone().add(bs(v*2.4,.52,e()*.83-.31));s(m,g,.014,.004,4);for(let b=0;b<6;b++)t(g,g.clone().add(bs(b,.28,e()*.55-.26)),0)}}}return{climber:n,shrub:r,tree:f}}const B1=new L(0,1,0),Jn=(e,o,s)=>new L(o*Math.cos(e),s,o*Math.sin(e));function Oc(e,o){const s=new Wo;s.name="W1-planting";let a=Ee(3090);const t=new Vt,r=new Vt,n=new Vt;function f(g,b,w,y,z,k,A,P=2){const S=Jn(b+Math.PI/2,1,0),D=Jn(b,w,z);t.seed=A;const U=S.clone().multiplyScalar(8e-4);let F=[g.clone().sub(U),g,g.clone().add(U)];for(let te=1;te<=P;te++){const O=te/P,K=g.clone().addScaledVector(D,O).addScaledVector(B1,-k*O*O),le=y*(.035+.965*Math.sin(O*Math.PI)**.64),me=K.clone().addScaledVector(B1,-.24*le),we=[me.clone().addScaledVector(S,-le),K,me.clone().addScaledVector(S,le)];for(let N=0;N<2;N++)t.quadUV(lo(F[N]),lo(we[N]),lo(we[N+1]),lo(F[N+1]),[N/2,(te-1)/P],[N/2,O],[(N+1)/2,O],[(N+1)/2,(te-1)/P]);F=we}}const{climber:d,shrub:c,tree:l}=z1(()=>a(),o,(g,b,w,y,z)=>{if(G0(r,g,b,Math.max(w,.007),Math.max(y,.0035),z),z===5&&g.y<.69)for(let k=1;k<=6;k++)f(g.clone().lerp(b,k/7),k*2.4+b.z,.118,.052,.095,.064,.29)},(g,b,w,y,z,k,A)=>{const P=A>.7?.93:g.y>1.55?1.57:1.17;f(g,b,w*P,y*P,z,k*P,A)});for(let g=11.82;g<25.6;g+=.245+a()*.1)c(Ct(g,-1.31,.678),g,.59+.19*a(),.22);a=Ee(4094428816);for(const[g,b,w]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const y=Ct(g,-1.76,.67);for(let z=-2;z<=2;z++){const k=y.clone().lerp(Ct(g+z*.38,-1.68,.69+b),.62),A=Ct(g+z*.43,-1.73+a()*.14,.67+b+a()*.37);d(y,k,A,w)}}a=Ee(3092);for(let g=-3;g<=3;g++)d(Ct(28.25,-1.76,.68),Ct(28.25+g*.18,-1.8,1.46),Ct(28.25+g*.41,-1.69,1.87+.17*a()),.91);a=Ee(3685289768);for(const g of[19.13,23.93,24.33]){const b=Ct(g,-1.4,1.43+a()*.35);G0(r,Ct(g+.09,-1.39,.67),b,.038,.023);for(let w=0;w<23;w++)f(b,w*2.4,.3+a()*.25,.078,.26+a()*.48,.14+w*.04,.735,8)}a=Ee(687629809);const i=Ct(7.5,-2.03,2.36);G0(n,Ct(7.26,-1.85,1.37),i,.165,.121,9);for(let g=0;g<17;g++){const b=g*2.4,w=i.clone().add(Jn(b,.48,.71-g*.056));G0(r,i,w,.026,.015);for(let y=-8;y<=8;y++)f(w,b+y*.123,.69-.003*y*y,.047,.75-g*.044,.25+a()*.31,.33+a()*.29,4)}a=Ee(2770714907);for(let g=6.57;g<8.82;g+=.31)c(Ct(g,-1.3,1.38),g,.19,.24,.81);a=Ee(724199201);const h=Ct(11.84,-1.65,1.31);G0(n,Ct(11.82,-1.54,.684),h,.14,.109,9);for(let g=0;g<19;g++){const b=g*2.4,w=.63+.15*a(),y=.95-.032*g;let z=h;for(let k=1;k<=20;k++){const A=k/20,P=h.clone().add(Jn(b,w*A,y*A-.38*A*A));if(G0(r,z,P,.009,.007,3),k>=3)for(const S of[-1,1])f(P,b+S*1.12,.176*Math.sin(A*2.99),.011,.088,.045,.24);z=P}}a=Ee(1164211280);for(const g of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])c(Ct(g,-1.53,.68),g,(g<14?1.51:.91)+.39*a(),.35,g<13?.81:.91);a=Ee(3090);for(const g of[12.03,12.57,13.07,13.62,14.07])c(Ct(g,-1.43,.68),g,1.39+a()*.38,.29);a=Ee(1925033327);const p=Ct(13.43,2.26,2.57);l(Ct(13.75,2.33,0),p,[Ct(13.04,2.37,3.15),Ct(13.79,2.13,2.96),Ct(13.39,1.76,3.34)]);const m=e0({key:"W1-garden",translucency:!0,surface:`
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
}`});m.side=To;const v=new Zt(t.build(),m);v.name="W1-garden",v.castShadow=v.receiveShadow=!0,s.add(v);for(const[g,b,w]of[["W1-bark",r,e.bark],["W1-palmBark",n,e.palmBark]]){const y=new Zt(b.build(),w);y.name=g,y.castShadow=y.receiveShadow=!0,s.add(y)}return s.userData.dispose=()=>{s.removeFromParent();for(const g of s.children)g instanceof Zt&&g.geometry.dispose();m.dispose()},s}const da=b0(bo(0,0),[22.77,45.73]),Hs=(e,o=0)=>Q(da,e,-o);function ks(e,o){const[s,a]=mt(da,e,o);return[s,-a]}const Ss=e=>.85-.04*Un((e-2)/42,0,1),xs=[1.35,2.8],gn=xs[0]-.38,ua=e=>{const o=Un((1.56-e)/.56,0,1);return xs[0]-(xs[0]-gn)*o*o},Ar=(e,o)=>S0(e)-.39*Un((o-1)/4.3,0,1);function Yc(e,o){const[s,a]=ks(e,o);if(!(s<-2||s>53||a<-2.4||a>10.5)){if(s>44){const[t,r]=Pa(e,o);if(t>=ua(r)&&t<=xs[1]&&r>=1&&r<=5.3)return Ar(t,r);if(t<=0&&Math.abs(r)<=1)return Ss(s)}if(a<=1.85||es(e,o)[0]<=2&&s<2)return Ss(s)}}function Xc(e,o){const[s,a]=ks(e,o);if(s<-1.45||s>53||a<-1.83||a>10.5)return!1;if(s<47.75&&a<1.72)return!0;if(s<2){const[n,f]=es(e,o);return n<2.35&&Math.abs(f)<.77}if(s<44)return!1;const[t,r]=Pa(e,o);return t<=.05&&Math.abs(r)<.76||t>ua(r)+.2&&t<xs[1]-.2&&r>.65&&r<5.05}const ps=.5,Cs=Zo.steps.end+.65;function Kc(e,o){const s=[],a=([K,le],me)=>[K,me,le],t=(K,le,me)=>a(Q(e,K,le),me),r=(K,le,me)=>a(Q(o,K,le),me),n=Zo.steps.width/2,f=Zo.steps.risers[0],d=Zo.steps.end,c=nn.planter.ring,l=a(c[5],0),i=a(c[4],0),h=a(c[3],0),p=t(f,-n,0),m=t(d,-n,ps),v=t(Cs,-n,ps),g=t(Cs,n,ps),b=r(d0.end,d0.across[1],ps),w=r(d0.end,1.05,ps),y=[-139.4,ps,99.8],z=[-141.1,0,99.8],k=t(Cs+1.6,-n,0),A=(K,le,me,we)=>s.push([K,le,me],[K,me,we]);A(p,m,y,l),s.push([l,y,i],[i,y,h]),s.push([h,y,w]),A(m,v,z,y),s.push([v,k,z],[z,w,y]);const P=a(rs(Q0,-1),S0(Q0)),S=34.18,D=a(rs(S,-1),S0(S)),U=a(rs(S,-1.45),0);s.push([z,P,w],[z,U,P],[P,U,D]),A(h,w,b,r(.62,d0.across[1],0));const F=t(d,n,ps),te=t(Cs,1.6,0);A(m,F,g,v),A(v,g,t(Cs+1.6,n,0),k),A(F,g,te,t(f,n,0)),s.push([g,te,t(Cs+1.6,n,0)]);const O=s.map(([K,le,me])=>{const we=le[0]-K[0],N=le[2]-K[2],ie=me[0]-K[0],pe=me[2]-K[2],je=we*pe-N*ie,Ye=le[1]-K[1],qt=me[1]-K[1],Ze=(N*qt-Ye*pe)/je,s0=(Ye*ie-we*qt)/je,y0=Math.hypot(Ze,1,s0),v0=[Ze/y0,1/y0,s0/y0];return{a:K,b:le,c:me,dx:we,dz:N,ex:ie,ez:pe,det:je,normal:v0}});return{height(K,le){if(!(K<-146||K>-135||le<87||le>102))for(const{a:me,b:we,c:N,dx:ie,dz:pe,ex:je,ez:Ye,det:qt}of O){const Ze=((K-me[0])*Ye-(le-me[2])*je)/qt,s0=((le-me[2])*ie-(K-me[0])*pe)/qt;if(Ze>=-1e-8&&s0>=-1e-8&&Ze+s0<=1+1e-8)return(1-Ze-s0)*me[1]+Ze*we[1]+s0*N[1]}},draw(K){for(const{a:le,b:me,c:we,det:N,normal:ie}of O){const pe=je=>K.vertex(je,ie,je[0],je[2]);K.tri(pe(le),pe(N<0?me:we),pe(N<0?we:me))}}}}const Ca=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],Zc=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],Jc=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],Qc=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],Er=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],e2=Zc;function H1(e){const[o,s,a,t]=Vi(e);return(r,n,f=0)=>{if(r<o-f||r>a+f||n<s-f||n>t+f)return!1;if(as(r,n,e))return!0;if(f>0){for(let d=0,c=e.length-1;d<e.length;c=d++)if(br(r,n,...e[c],...e[d])<f)return!0}return!1}}function Tr(e){const o=e.water,s=ya.area(o.map(([t,r])=>new B0(t,r)));if(!Number.isFinite(s)||!s||o.some(([t,r],n)=>{const[f,d]=o[(n+1)%o.length],[c,l]=o[(n+2)%o.length];return f===t&&d===r||c===t&&l===r}))throw Error("Invalid water outline: "+e.id);const a=s<0?[...o].reverse():o;return{...e,water:a,wet:H1(a),apron:H1(e.deck)}}const Aa=Tr({id:"north",centre:[-176.66,20.09],water:e2,deck:Jc,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),Ea=Tr({id:"middle",centre:[-128.57,91.95],water:Qc,deck:Er,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),t2=Aa.wet,o2=Ea.wet;function pa(e,o){return Aa.apron(e,o)||Ea.apron(e,o)}function Ir(e){function o(a,t){e.beginPath();for(const[r,n]of a)e.lineTo(r,n);e.closePath(),e.fillStyle=t,e.fill()}function s(a,t){e.strokeStyle=t,e.lineWidth=a,e.stroke()}return{draw:o,edge:s}}function s2(e,{deck:o,water:s}){e.save();const{draw:a,edge:t}=Ir(e);a(o,"#00ff00"),t(.08,"rgba(0,255,115,0.29)"),a(s,"#ffff00"),t(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let r=0;r<8;r++)t(.72+r*.03,"#00000e");e.restore()}let La;const Gr=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function _r(){if(La)return La;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const s=1024/24,{draw:a,edge:t}=Ir(o);for(const[n,f,d,c]of[[0,-189,8,Aa],[1024,-141,80,Ea]]){if(o.save(),o.beginPath(),o.rect(n,0,1024,1024),o.clip(),o.setTransform(s,0,0,s,n-f*s,-d*s),o.lineJoin="round",!n){const l=T1.surfaces.find(i=>i.id==="north-pool-lawn");a(l.outline,"#004000");for(const i of T1.surfaces)if(i.finish==="crazy-paving"){i.outline&&a(i.outline,"#400000");for(const h of i.lines??[]){o.beginPath();for(const[p,m]of h)o.lineTo(p,m);t(i.width,"#400000")}}}s2(o,c),o.restore()}const r=new Ma(e);return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=Fn,La=r,r}const[Ra,O1]=ao.gateway.points,In=b0(ao.lane.from,[ao.lane.to[0]-ao.lane.from[0],ao.lane.to[1]-ao.lane.from[1]]),Wn=b0(Ra,[O1[0]-Ra[0],O1[1]-Ra[1]]),Dr=-mt(Wn,In.ox,In.oz)[1]/(Wn.cx*In.ax+Wn.cz*In.az),Xt=b0(Q(In,Dr,0),[Wn.cx,Wn.cz]),yt=b0(so.foot,[so.toward[0]-so.foot[0],so.toward[1]-so.foot[1]]),c0=.6,mo=so.end,wo=so.risers,{foot:Fa,toward:Y1}=Zo.steps,Hn=b0(Fa,[Y1[0]-Fa[0],Y1[1]-Fa[1]]),to=b0(Ds.axis.origin,Ds.axis.along),k1={id:"elena-south",name:"Calle Elena (south)",pts:[Ds.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},Do=b0(d0.foot,[d0.toward[0]-d0.foot[0],d0.toward[1]-d0.foot[1]]),qr=Kc(Hn,Do),S1=15.8,un=[-154.45,99.4],ma=Q(Do,S1,0),R0=b0(un,[ma[0]-un[0],ma[1]-un[1]]),Eo=Math.hypot(ma[0]-un[0],ma[1]-un[1]),Wr={id:"eva-west",name:"Calle Eva",pts:[k1.pts[3],d0.foot,Q(Do,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},jr={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],un],hw:.85,front:2.3,walk:[0,99],kind:2},No=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[ao.lane.from,ao.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},k1,jr,Wr],Re=b0($0.frame.origin,$0.frame.along),Po=$0.frame.length,Qe=$0.frame.halfWidth,Oe=$0.level.rise,is=Oe+2.65,Ro=.087,pn=.94,Ks=.94,wn=$0.doors.map(e=>{const o=Math.max(e.along,$0.level.rampLength+Ks+.26+e.width/2),s=e.width/2+.26+Ks/2;return{...e,along:o,bays:[o-s,o+s]}});function s1(e,o,s=0){return Math.abs(o)<=Qe+pn-s&&wn.some(a=>a.side*o>0&&a.bays.some(t=>Math.abs(t-e)<Ks/2-s))}const Qn=Sn.points.map(([e,o])=>mt(Re,e,o)),q0={a0:Po,a1:(Qn[0][0]+Qn[1][0])/2,hw:Math.abs(Qn[0][1]-Qn[1][1])/2},n2={a0:-1.6},no={a0:q0.a1,a1:q0.a1+5,hw:1.7,path:.95},K0=b0([-170.75,68.45],[.3,.954]),Lo=1.15,go=7.4,k0=1.45,Oo=c0+2.85,n1=[-176.66,20.09],a1=[-128.57,91.95],a2=-.16,Qt={x0:-185,x1:-168.3,z0:10.6,z1:29.4},vo=[{id:"walk-apron",f:Re,a0:n2.a0,a1:.02,c0:-Qe,c1:Qe,kind:1,y:0},{id:"walkway",f:Re,a0:0,a1:Po,c0:-Qe,c1:Qe,kind:2,y:Oe},{id:"walk-court",f:Re,a0:q0.a0,a1:q0.a1,c0:-q0.hw,c1:q0.hw,kind:2,y:Oe},{id:"miguel",f:K0,a0:0,a1:go,c0:-k0,c1:k0,kind:2,y:c0},{id:"junction",f:b0([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:Re,a0:no.a0,a1:no.a1-.5,c0:-.95,c1:no.path,kind:1,y:Oe},{id:"miguel-return",f:R0,a0:-.25,a1:Eo,c0:-1.27,c1:1.27,kind:2,y:c0}];function r2(e,o){if(e<0)return 0;const{rampAcross:s,rampLength:a,risers:t}=$0.level;return o>s[0]?Math.min(1,e/a)*Oe:Oe*t.filter(r=>e>=r).length/t.length}function i2(e,o){return e<0?0:e>=d0.end?.5+(c0-.5)*Math.min(1,(e-d0.end)/(S1-d0.end)):o>=d0.across[0]&&o<=d0.across[1]?.5*d0.risers.filter(s=>e>=s).length/d0.risers.length:.5*e/d0.end}function Cr(e,o){const s=Ki(e,o);if(s!==void 0)return s;const a=Hi(e,o);if(a!==void 0)return a;const t=tc(e,o);if(t!==void 0)return t;const r=Yc(e,o);if(r!==void 0)return r;const[n,f]=mt(Re,e,o);if(n>=0&&n<=Po&&Math.abs(f)<=Qe)return r2(n,f);if(s1(n,f))return Oe+Ro;if(n>Po&&n<=q0.a1&&Math.abs(f)<=q0.hw||n>q0.a1&&n<=no.a1+.3&&Math.abs(f)<=no.hw+.3)return Oe;const[d,c]=mt(Hn,e,o);if(d>=0&&d<=Zo.steps.end&&Math.abs(c)<=Zo.steps.width/2)return ps*Zo.steps.risers.filter(y=>d>=y).length/Zo.steps.count;const l=qr.height(e,o);if(l!==void 0)return l;const[i,h]=mt(yt,e,o);if(i>0&&Math.abs(h)<2.2)return i>=mo?c0:h>=so.across[0]?c0*wo.filter(y=>i>=y).length/wo.length:c0*i/mo;const[p,m]=mt(Do,e,o);if(p>=0&&p<S1+1.1&&Math.abs(m)<1.1)return i2(p,m);const[v,g]=mt(R0,e,o);if(v>-.5&&v<=Eo&&Math.abs(g)<1.4)return c0;const[b,w]=mt(K0,e,o);return b>-1&&b<go+1&&Math.abs(w)<2||_s(jr,e,o).d<2?c0:0}function _s(e,o,s){let a={d:1/0,s:0,side:0},t=0;for(let r=0;r+1<e.pts.length;r++){const n=e.pts[r],f=e.pts[r+1],d=f[0]-n[0],c=f[1]-n[1],l=Math.hypot(d,c);let i=((o-n[0])*d+(s-n[1])*c)/(l*l);i=Math.max(0,Math.min(1,i));const h=n[0]+d*i,p=n[1]+c*i,m=Math.hypot(o-h,s-p);m<a.d&&(a={d:m,s:t+i*l,side:Math.sign(d*(s-n[1])-c*(o-n[0]))}),t+=l}return a}function ko(e,o,s,a=0){const[t,r]=mt(e.f,o,s);return t>=e.a0-a&&t<=e.a1+a&&r>=e.c0-a&&r<=e.c1+a}function f0(e,o,s,a,t){return[Q(e,o,a),Q(e,s,a),Q(e,s,t),Q(e,o,t)]}function c2(e,o){const s=[];for(let a=0;a+1<e.pts.length;a++){const t=e.pts[a],r=e.pts[a+1],n=r[0]-t[0],f=r[1]-t[1],d=Math.hypot(n,f),c=n/d,l=f/d,i=-l*o,h=c*o,p=.02;if(s.push([[t[0]-c*p+i,t[1]-l*p+h],[r[0]+c*p+i,r[1]+l*p+h],[r[0]+c*p-i,r[1]+l*p-h],[t[0]-c*p-i,t[1]-l*p-h]]),a>0){const m=[];for(let v=0;v<16;v++){const g=v/16*Math.PI*2;m.push([t[0]+Math.cos(g)*o,t[1]+Math.sin(g)*o])}s.push(m)}}return s}function Vo(e,o,s,a){const t=o.map(([r,n,f])=>[r,a??n-s,f]);if(t.some((r,n)=>!(r[1]<o[n][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(t[3],t[2],t[1],t[0]);for(let r=0;r<4;r++){const n=(r+1)%4;e.quad(t[r],t[n],o[n],o[r])}}function va(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const s=o.length-1;for(let i=1;i<=s;i++){const h=o[i-1],p=o[i];for(let m=0;m<4;m++){const v=(m+1)%4;e.quad(h[m],h[v],p[v],p[m])}}const[a,t,r,n]=o[0];e.quad(n,r,t,a);const[f,d,c,l]=o[s];e.quad(f,d,c,l)}function X1(e,o){va(e,o.map(({left:s,right:a,base:t,top:r})=>{if(!(r>t)||s[0]===a[0]&&s[1]===a[1])throw Error("Wall needs positive height and width");return[[s[0],t,s[1]],[s[0],r,s[1]],[a[0],r,a[1]],[a[0],t,a[1]]]}))}function r1(e,o,s,a,t,r=[]){if(!(a>s))throw Error("Wall needs positive thickness");const n=[t,...r].map((i,h)=>{const p=i[0],m=i.at(-1);m&&p[0]===m[0]&&p[1]===m[1]&&(i=i.slice(0,-1));const v=ha(i);if(!v)throw Error("Empty wall contour");return v>0==(h===0)?i:[...i].reverse()}),f=([i,h],p)=>{const[m,v]=Q(o,i,p);return[m,h,v]},d=n.map(i=>i.map(([h,p])=>new B0(h,p))),c=ya.triangulateShape(d[0],d.slice(1)),l=n.flat();for(const i of[-1,1]){const h=e.vertexCount,p=[o.cx*i,0,o.cz*i];for(const m of l)e.vertex(f(m,i<0?s:a),p,...m);for(const[m,v,g]of c)i>0?e.tri(h+m,h+v,h+g):e.tri(h+m,h+g,h+v)}for(const i of n)i.forEach((h,p)=>{const m=i[(p+1)%i.length];e.quad(f(h,s),f(m,s),f(m,a),f(h,a))})}const l2=()=>e0({key:"eva-mat",surface:`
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
}`}),h2=()=>e0({key:"eva-cover",surface:`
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
}`});function Lr(e,o,s){const a=Ee(2708),t=e(e0({key:"eva-leaf",params:{side:To},translucency:!0,surface:`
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
}`})),r=e(o.bark),n=new L(0,1,0),f=S=>S.toArray();function d(S,D,U,F=U*.65){F=Math.max(F,.0035);const te=D.clone().sub(S).normalize(),O=te.clone().cross(Math.abs(te.y)>.96?new L(1,0,0):n).normalize(),K=te.clone().cross(O),le=U>.036?8:3;let me=S.clone().addScaledVector(O,U),we=D.clone().addScaledVector(O,F);for(let N=1;N<=le;N++){const ie=Math.PI*2*N/le,pe=O.clone().multiplyScalar(Math.cos(ie)).addScaledVector(K,Math.sin(ie)),je=S.clone().addScaledVector(pe,U),Ye=D.clone().addScaledVector(pe,F);r.quad(f(me),f(je),f(Ye),f(we)),U>.024&&(r.quad(f(S),f(je),f(je),f(me)),r.quad(f(D),f(we),f(we),f(Ye))),me=je,we=Ye}}function c(S,D,U,F,te,O=0,K=a,le=1){if(U<.001)return;const me=Math.cos(D),we=Math.sin(D),N=S.clone().add(new L(me*U,F,we*U*le)),ie=S.clone().lerp(N,.49);ie.y+=U*.21,t.seed=O+K();for(const pe of[-1,1]){const je=ie.clone().add(new L(we*te*pe,-te*.38,-me*te*pe*le)),Ye=S.clone().lerp(N,.81).add(new L(we*te*pe*.66,U*.08,-me*te*pe*le*.66));t.quadUV(f(S),f(je),f(Ye),f(N),[.5,0],[.5+pe*.5,.48],[.5+pe*.33,.81],[.5,1])}}function l(S,D,U,F=0,te=1){const O=a()*6;for(let K=0;K<U;K++){const le=D*(.51+.6*a());c(S,O+K*2.4,le,le*(a()*1.9-.96),le*(F?.43:.24),F,a,te)}}function i(S,D,U,F,te=0){const O=r.idx.length,K=t.idx.length;for(let le=0;le<F*(.55+s*.45);le++){const me=le*2.4,we=U*Math.sqrt(a()),N=S.clone().add(new L(Math.cos(me)*we,D*(.5+a()*.51),Math.sin(me)*we));d(S,N,.009,.003);for(let ie=1;ie<=3;ie++)l(S.clone().lerp(N,ie/3),.089+U*.13,6);te&&a()<.23&&l(N,.048,7,te)}S.x>gn-U-.12&&S.x<xs[1]+U+.12&&S.z>1&&(r.idx.length=O,t.idx.length=K)}for(const[S,D]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let U=S;U<D;U+=.14)i(new L(U,S0(U)+.05,1.31),.35+a()*.059,.137,9);for(let U=S+.51;U<D;U+=1.26+a()*.75)i(new L(U,S0(U)+.05,2.1+a()*.49),.4+a()*.48,.31,18,1)}for(const[S,D]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let U=S;U<D;U+=.26)i(new L(U,S>32?.66:S0(S)+.26,S>32?-2.067:-1.26),.46+a()*.36,.17,14,a()<.5?2:1);function h(S,D,U,F,te){const O=S.clone().add(new L(Math.cos(D)*U,U*(.31+a()),Math.sin(D)*U));if(S.x<22?(F===3&&(O.y+=.76*U),O.z=Math.max(-1.24,Math.min(O.y<2.98?-.99:.72,O.z))):O.z=Math.max(-3.19,Math.min(-2.28,O.z)),te>.035){const K=S.clone().lerp(O,.43);K.y-=.09*U,K.x+=.11*U*Math.sin(D),d(S,K,te,te*.83),d(K,O,te*.83,te*.64)}else d(S,O,te,te*.64);if(F)for(let K=0;K<3;K++)h(O,D+K*2.1+a(),U*.66,F-1,te*.56);else{const K=S.x<22?.315:.263;for(let le=0;le<4;le++)l(S.clone().lerp(O,.25*(le+1)),K,9)}}const p=new L(31.47,.82,-3.05),m=e(o.pot);for(let S=0;S<20;S++){const D=(U,F,te)=>[p.x+Math.cos(U*Math.PI/10)*F,te,p.z+Math.sin(U*Math.PI/10)*F];m.quad(D(S,.18,.82),D(S,.265,1.24),D(S+1,.265,1.24),D(S+1,.18,.82)),m.quad(D(S,.27,1.19),D(S,.27,1.26),D(S+1,.27,1.26),D(S+1,.27,1.19)),e(o.soil).quad(D(S,0,1.24),D(S+1,.27,1.24),D(S+1,.27,1.24),D(S,.27,1.24))}const v=new L(31.31,2.14,-2.91);d(p,v,.042);for(let S=0;S<8;S++)h(v,S*2.4,.23+.03*S,1,.018);i(new L(31.47,1.21,-3.05),.32,.21,14);const g=new L(17.34,.87,-1.31),b=new L(17.04,2.73,-1.03),w=new L(17.37,1.63,-1.26),y=[[g,.135],[g.clone().lerp(w,.68),.111],[w,.11],[w.clone().lerp(b,.22),.099],[b,.078]];for(let S=0;S<12;S++){let D=function(U,F){const[te,O]=y[U],K=F*Math.PI/6;return f(te.clone().add(new L(Math.cos(K)*O,0,Math.sin(K)*O)))};for(let U=1;U<y.length;U++)r.quad(D(U-1,S),D(U,S),D(U,S+1),D(U-1,S+1));r.quad(f(b),D(4,S+1),D(4,S+1),D(4,S))}for(const S of[-1,1]){const D=w.clone().lerp(b,S<0?.39:.68),U=D.clone().add(new L(S*.24,.32,.055)),F=U.clone().add(new L(S*.46,.43,.19));d(D,U,.069,.054),d(U,F,.057,.039),h(F,S<0?2.7:.31,.58,2,.039)}for(let S=0;S<12;S++)h(b,S*2.4,.32+a()*.2,2,.028);for(let S=0;S<6;S++)h(b,S*1.04,.73+a()*.36,3,.081);for(let S=0;S<5;S++){const D=new L(8.97+a()*.77,.83,-2.98+a()*.5),U=D.clone().add(new L(a()*.48-.24,1.1+a(),a()*.54-.27));d(D,U,.094,.063);for(let F=0;F<9;F++){const te=.5+S*.82+F*Math.PI+.24*a(),O=U.clone().add(new L(Math.cos(te)*a()*.83,.32+a()*.76,Math.sin(te)*a()*.87));d(U,O,.03,.015);const K=.29+a()*.73,le=.53+a()*.91,me=.213+a()*.14;t.seed=.18+a()*.77;const we=Math.cos(te),N=Math.sin(te);for(const ie of[-1,1]){let pe=O,je=O.clone().add(new L(N*.005*ie,0,-we*.005*ie));for(let Ye=1;Ye<=9;Ye++){const qt=Ye/9,Ze=me*Math.pow(Math.sin(Math.PI*qt),.56),s0=.24*Math.sin(qt*Math.PI),y0=O.clone().add(new L(we*K*qt,le*qt+s0,N*K*qt)),v0=y0.clone().add(new L(N*Ze*ie,-Ze*(.35+.27*Math.sin(qt*11+S)),-we*Ze*ie)),M0=(Ye-1)/9;if(Ye===1||Ye===9||(F+3*S+Ye*2+ie)%13!==0)t.quadUV(f(pe),f(y0),f(v0),f(je),[.5,M0],[.5,qt],[.5+.5*ie,qt],[.5+.5*ie,M0]);else{const _0=je.clone().lerp(v0,.8);t.quadUV(f(pe),f(y0),f(_0),f(je),[.5,M0],[.5,qt],[.5+.5*ie,qt],[.5+.5*ie,M0])}pe=y0,je=v0}}}}const z=Ee(2706);function k(S){let D=S;const U=3+Math.floor(z()*5);for(let F=0;F<U;F++){const te=D.clone().add(new L(z()*.13-.065,-.108,-.027));d(D,te,.008,.006);for(let O=0;O<6;O++){const K=.086+z()*.105;c(te,O*2.4+F,K,K*(z()-.72),K*.32,0,z)}D=te}}function A(S,D,U,F,te=1){const O=(le,me,we,N=0)=>l(le,me,we,N,te),K=S.clone().lerp(D,.68);S.x>33&&K.set(34.25,2.98,-2.12),K.x-=.16,d(S,K,.032),d(K,D,.024);for(let le=0;le<6;le++){const me=.28+.12*le,we=S.clone().lerp(K,me),N=le%2?1:-1,ie=we.clone().add(new L((.09+a()*.21)*N,.21+a()*.19,(S.z>0?-.06:.06)*te));for(let pe=1;pe<=3;pe++){const je=we.clone().lerp(ie,pe/4),Ye=je.clone().add(new L(N*(.06+.17*a()),a()*.29-.095,(S.z>0?-1:1)*.085*te));d(je,Ye,.005,.002),O(Ye,.165,6),F&&le>2&&a()<.42&&O(Ye,.065,6,F)}d(we,ie,.009),O(ie,.177,9),O(we,.126,6)}for(const le of[-1,1]){let me=D;for(let we=1;we<=12;we++){const N=D.clone().addScaledVector(U,we*le/12);N.y+=.13*Math.sin(we*.75)+.16*Math.sin(we*.49+S.x)-.095*a(),d(me,N,.014),N.z>3&&N.x>7.45&&N.x<14.2&&we%2===0&&k(N);for(let ie=0;ie<6;ie++){const pe=N.clone().add(new L(a()*.38-.19,a()*.66-.36,(a()*.36-.18)*te));d(N,pe,.004),O(pe,.194,8),O(N.clone().lerp(pe,.49),.154,5),F&&a()<.71&&O(pe,.099,9,F)}me=N}}}for(const[S,D,U]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])A(new L(S,S0(S),D),new L(S,S0(S)+2.06,D-.04),new L(S===16.63?1.34:S===22?1.02:1.81,0,0),U);A(new L(27.6,.94,.94),new L(27.6,2.78,.935),new L(.78,0,0),1,.165),A(new L(28.87,.86,-1.22),new L(28.68,3.68,-1.19),new L(1.49,0,0),1),A(new L(33.73,.66,-2.05),new L(34.33,3.38,-.89),new L(0,0,1.32),1),A(new L(11.27,.77,-5.43),new L(11.24,2.67,-4.58),new L(0,0,1.68),1),A(new L(24.05,.63,1.69),new L(24.09,2.74,2.16),new L(0,0,.94),1);for(let S=32.2;S<34.1;S+=.13){const D=new L(S,.68,-2.03);for(let U=0;U<13;U++)c(D,U*2.4,.18+a()*.21,.08+a()*.36,.019)}for(let S=16.58;S<20.63;S+=.3){const D=new L(S,S0(16.3)+.295,-1.13);for(let U=0;U<9;U++)c(D,U*2.4,.088+a()*.15,.15+a()*.21,.012)}for(const S of[18.52,20.86]){const D=new L(S,.65,4.1);d(D,D.clone().addScaledVector(n,2.54),.048);for(let U=0;U<10;U++)i(D.clone().addScaledVector(n,.236*U),.36,U>7?.12:.23,13)}const P=new L(17.86,3.17,3.82);d(new L(18,.65,3.82),P,.103,.082);for(let S=0;S<14;S++){const D=S*2.4,U=Math.cos(D),F=Math.sin(D);let te=P;for(let O=1;O<=17;O++){const K=O/17,le=P.clone().add(new L(U*K*1.43,2.37*K-(1.1+S*.128)*K*K,F*K*1.43));d(te,le,.013*(1-K*.8));for(const me of[-1,1])c(le,D+me*1.24,.38*Math.sin(Math.PI*K)+.04,-.215*K,.032);te=le}}for(const S of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])i(new L(S,S0(16.3)+.28,-1.25),.57+a()*.32,.146,18);for(const S of[5.81,7.19,18.76,20.64])for(let D=0;D<5;D++)i(new L(S,S0(S)+.05,1.47+D*.125),.25+a()*.13,.092,7)}const f2=`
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
`,[d2,ea]=fn,u2=`
  vec2 offsetMP=wp.xz-vec2(${Ge(zs.ox)},${Ge(zs.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${Ge(zs.ax)},${Ge(zs.az)})),
               dot(offsetMP,vec2(${Ge(zs.cx)},${Ge(zs.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${Ge(ln.paving.along[0])} && mp.x<${Ge(fn[0].a)} &&
       mp.y>=${Ge(ln.paving.across[0])} && mp.y<=${Ge(ln.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${fn.map(({a:e,b:o,l:s,r:a,t,s:r})=>`
    if(mp.x>=${Ge(e)} && mp.x<${Ge(o)}) bounds=mix(vec2(${Ge(s)},${Ge(t)}),vec2(${Ge(a)},${Ge(r)}),(mp.x-${Ge(e)})/${Ge(o-e)});`).join("")}
    bool apron=mp.x>=${Ge(Wa.along[0])} && mp.x<${Ge(Wa.along[1])} && mp.y<${Ge(Wa.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${Ge(Qa.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${Ge(ea.a)} && mp.x<${Ge(ea.b)})
        right=mix(${Ge(d2.s)},right,smoothstep(${Ge(ea.a)},${Ge(ea.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${Ge(Qa.columns)}*pitch/(right-bounds.x),mp.x-${Ge(fn[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,p2=new xo(Re.ox,Re.oz,Re.ax,Re.az),Rr=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function K1(e=new tt(1,1,1),o="stucco"){return e0({key:o,uniforms:{uTint:{value:e},uWalkF:{value:p2},uStains:Yt.uStains},surface:Rr+`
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
}`})}const Fr=`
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
`;function m2(){const{risers:e,stepAcross:o}=$0.level;return e0({key:"painted",surface:Rr+Fr+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${Ge(yt.ax)},${Ge(yt.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${Ge(yt.ox)},${Ge(yt.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${Ge(wo[0])} : (course < 1.5 ? ${Ge(wo[1])} : ${Ge(wo[2])});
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

  vec2 axis = vec2(${Ge(Re.ax)},${Ge(Re.az)});
  vec2 rel = wp.xz - vec2(${Ge(Re.ox)},${Ge(Re.oz)});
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
  float pitch = ${Ge(e[1]-e[0])};
  float rise = ${Ge(Oe/e.length)};
  float indexStep = floor((along - ${Ge(e[0])}) / pitch + .5);
  float lip = along - (${Ge(e[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${Ge(e.length)}
      && across > ${Ge(o[0])} && across < ${Ge(o[1])}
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
}`})}const Nr=`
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
    vec2 lo = vec2(${Ge($0.pebbleMat.along[0])},${Ge($0.pebbleMat.across[0])});
    vec2 hi = vec2(${Ge($0.pebbleMat.along[1])},${Ge($0.pebbleMat.across[1])});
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
      if (cell.x >= floor(${Ge($0.frame.length)}/.06)) {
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
`;function v2(e){const o=vn.hatches.find(a=>a.id==="np-east-deck-hatch"),s=Nt.degToRad(o.turn);return e0({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:_r()}},surface:Nr+yr+Mr+`
uniform vec4 uLaneA[${V0.segments}]; uniform vec4 uLaneB[${V0.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${V0.rectangles}]; uniform vec4 uRectB[${V0.rectangles}]; uniform vec4 uRectC[${V0.rectangles}];
uniform vec4 uMatA[${V0.mats}];
${Gr}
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
  for (int i = 0; i < ${V0.segments}; i++) {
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
  for (int i = 0; i < ${V0.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${Ge(Re.ox)},${Ge(Re.oz)})) < 0.01;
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
    kind=eva.x<${Ge(p0.ramp.end)} && eva.y>=${Ge(p0.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${Ge(p0.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${Ge(Ao.miguelInset)};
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
    float pitch = upperEva ? ${Ge(p0.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${Ge(Ao.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${Ge(Ao.aggregate)} : 0.115;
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
    // IMG_3169 and 2205. The same short lawn surrounds the pump and
    // continues towards the yucca. Blend across the old deck rectangle.
    // Avoid the generic orthogonal blade grid and straight mowing stripes.
    vec2 lawnOffset = abs(p-vec2(-169.,20.));
    float gardenTurf = (1.-smoothstep(10.,14.,lawnOffset.x))*(1.-smoothstep(8.,11.,lawnOffset.y));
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
      vec2 q = p-vec2(${o.at.map(Ge).join(",")});
      vec2 cs = vec2(${Ge(Math.cos(s))},${Ge(Math.sin(s))});
      vec2 d = abs(mat2(cs,vec2(-cs.y,cs.x))*q)-.5*vec2(${o.size.map(Ge).join(",")});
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
  for (int i = 0; i < ${V0.mats}; i++) {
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
  ${f2}
  ${u2}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function g2(e="terracotta"){const o=T0.steps.map(({front:s,back:a,width:t,top:r})=>`vec4(${[s,a,t,r].map(Ge).join(",")})`);return e0({key:e,surface:Nr+`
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
    vec2 d = wp.xz-vec2(${T0.origin.map(Ge).join(",")});
    vec2 along = vec2(${T0.along.map(Ge).join(",")});
    float a = dot(d,along), c = dot(d,vec2(-along.y,along.x));
    float course = floor(wp.y/${Ge(T0.steps[0].top)}+.5);
    vec4 run = course<1.5 ? ${o[0]} : (course<2.5 ? ${o[1]} : ${o[2]});
    float depth = run.w-wp.y;
    // Centre the tone changes inside the 4 mm gaps. The scribed
    // corner continues the first tile of the lower back row.
    float count = floor(run.z/${Ge(T0.tile)}+.5);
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
}`})}function w2(){return e0({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2459 and 2518. Rows follow the incline, with a slightly
  // burnished crown and a dusty red web between the studs. Estimated
  // pitch and sheet joins. Keep the vertical leading lip solid.
  vec2 rel = wp.xz - vec2(${Ge(Re.ox)},${Ge(Re.oz)});
  vec2 axis = vec2(${Ge(Re.ax)},${Ge(Re.az)});
  vec2 p = vec2(dot(rel,axis),dot(rel,vec2(-axis.y,axis.x))-${Ge($0.level.rampAcross[0])});
  vec2 sheet = p/vec2(${Ge($0.level.rampLength)},${Ge(Qe-$0.level.rampAcross[0])});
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
}`})}function x2(){return e0({key:"roof",surface:`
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
}`})}function ta(e=new tt(.28,.14,.07),o="timber"){return e0({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
    float foot = 1.-smoothstep(.02,.30,wp.y-${Ge(Oe+Ro)});
    vec3 stain = uTone*vec3(.31,.245,.205) + vec3(.017,.005,.002);
    s.albedo = stain*(1.+figure+.045*foot);
    s.rough = .46-.14*figure+.07*foot;
    s.clear = .21-.08*foot;
    s.ccRough = .34;
    s.height = .00030*figure;
    if (panel) {
      float y = wp.y-${Ge(Oe+Ro)};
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
    float bottom = ${Ge(Oe+Ro)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function i1(e,o){return e0({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function b2(){return e0({key:"glass",physical:!0,surface:`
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
}`})}function y2(){const e=e0({key:"awning",surface:`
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
}`});return e.side=To,e}function Na(e="leaves",o=.55){const s=e0({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return s.side=To,s}function Vn(e=new tt(.2,.15,.11),o="bark"){return e0({key:o,uniforms:{uBark:{value:e}},surface:`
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
}`})}function M2(){return e0({key:"pot",surface:`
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
}`})}function $n(e=null,o=new tt(.78,.78,.74),s="ceramic"){return e0({key:s,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function z2(){return e0({key:"coping",surface:`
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
}`})}function k2(){return e0({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function S2(){return e0({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function P2(){return e0({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function A2({centre:e,depths:o,steps:s}){return e0({key:"water",uniforms:{uBasin:{value:new xo(...e,...o)},uFlight:{value:s?new xo(...s.start,...s.forward):new xo},uBend:{value:new L(...(s==null?void 0:s.bend)??[0,0],s!=null&&s.bend?2:s?1:0)}},physical:!0,surface:`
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
}`})}function E2(){return e0({key:"pooltile",physical:!0,surface:`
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
}`})}function Z1(e=6){return e0({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function T2(){const e=e0({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=To,e}function Js(e,o){return e0({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function I2(){return e0({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${Ge(Re.ox)},${Ge(Re.oz)});
  vec2 axis = vec2(${Ge(Re.ax)},${Ge(Re.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${Ge(wn.find(e=>e.side>0).bays[1])}
                          : ${Ge(wn.find(e=>e.side<0).bays[1])};
  float depth = across > 0. ? ${Ge(Qe+.49)} : ${Ge(Qe+.515)};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-depth);
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${Ge(Oe+Ro+.019)}) < .002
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
}`})}function G2(){return e0({key:"soilmound",surface:`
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
}`})}function _2(e,o,s){const a=e.painted,t=e.ironBlack,r=e.timberDark;s(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),s(t,33.15,33.4,.193,.21,1.76,1.8),s(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),s(e.brass,33.24,33.29,.193,.21,1.615,1.65),va(o(a),Array.from({length:25},(l,i)=>{const h=-5.22+i*.052,p=2.98-.4*(h+4.6)**2;return[[11.72,2.69,h],[11.72,p,h],[11.36,p,h],[11.36,2.69,h]]}));for(let l=0;l<12;l++){const i=-5.074+l*.079;s(r,11.51,11.55,i,i+.075,.805,2.73)}s(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const l of[-5.66,-3.39]){s(a,11.65,11.78,l-.63,l+.63,4,5.92),s(r,11.63,11.66,l-.5,l+.5,4.1,5.72);for(let i=0;i<24;i++)s(r,11.592,11.633,l-.48,l+.48,4.11+i*.066,4.161+i*.066);s(a,11.55,11.79,l-.66,l+.66,5.73,5.85)}function n(l,i,h,p,m,v,g){const b=l-h/2,w=l+h/2,y=(A,P,S,D,U,F,te)=>s(A,P,S,i+(v>0?D:-U),i+(v>0?U:-D),p+F,p+te),z=g==="gate";z||y(e.glass,b,w,0,.035,0,m);for(const A of[b-.06,w])y(a,A,A+.06,-.012,z?.11:.122,-.04,m+.065);if(y(a,b-.09,w+.09,0,.11,m,m+.085),y(e.terracotta,b-.08,w+.08,0,.14,-.04,0),g==="grille"){for(let A=b;A<=w;A+=.106)y(t,A,A+.016,.118,.134,0,m);for(const A of[0,.19,m*.53,m-.18,m-.025])y(t,b,w,.104,.126,A,A+.024);for(const A of[b,w-.032])y(t,A,A+.032,.035,.14,0,m);y(r,l-.024,l+.024,.034,.06,0,m);return}const k=Math.ceil(h/.088);for(let A=0;A<k;A++){const P=b+A*h/k;y(A%5===1?e.timberBench:r,P,P+h/k-.003,.034,.063,.01,m)}for(const A of[b,l-.024,w-.048])y(r,A,A+.048,.06,.081,0,m);if(z){for(const A of[.01,m-.13])y(r,b,w,.064,.085,A,A+.112);y(e.brass,w-.14,w-.084,.064,.108,.89,1.04),y(e.steel,w-.22,w-.085,.106,.135,.96,.985)}else for(let A=.07;A<m-.06;A+=.06)y(r,b+.04,w-.04,.061,.09,A,A+.039)}n(12.43,-1.96,.89,.78,2.1,1,"gate"),n(6.5,3.58,.94,.77,1.92,-1,"gate"),n(19.7,4.54,1.54,.65,2,-1,"gate"),n(25.515,1.14,1,.57,2.1,-1,"gate"),n(29.245,1.92,1.05,.87,2.09,-1,"gate"),n(32.49,.61,.83,.57,2.1,-1,"gate");for(const[l,i,h]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])n(l,i,h,1.58,1.55,1,"grille");for(const[l,i,h]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])n(l,i,h,4.19,1.56,1,"shutter");for(const[l,i]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])n(l,i,1.38,4.05,1.63,-1,"shutter");for(const[l,i,h]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])s(a,l,i,h-.22,h+.108,6.18,6.36),s(a,l,i,h-.16,h+.045,6.36,6.47);s(a,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const l of[11.87,12.91])s(r,l,l+.078,-1.8,-1.38,2.89,2.99);s(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),s(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const l of[29.55,31.97]){const i=l<31;s(a,i?l-.03:32,i?29.68:32.18,-1.9,-1.635,.32,1.15),s(a,i?l:32,i?29.68:l+.17,-1.86,-1.67,1.15,3.2),s(a,l-.03,l+.2,-1.9,-1.64,1.57,1.606)}va(o(a),Array.from({length:43},(l,i)=>{const h=Math.cos(Math.PI*(1-i/42)),p=30.845+1.155*h,m=3.12-.63*(1-Math.sqrt(1-h*h));return[[p,m,-2.08],[p,3.15,-2.08],[p,3.15,-1.765],[p,m,-1.765]]})),s(e.soil,27.25,27.94,.875,1.035,.82,.961),s(a,27.19,28,.832,.875,.42,.998);for(const l of[27.19,27.94])s(a,l,l+.06,.875,1.035,.42,.998);for(const[l,i]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])s(a,l,i,.947,1.08,.41,.91),s(a,l,i,.932,1.08,.91,.938);s(a,31.41,31.91,-3.501,-3.48,1.04,1.42),s(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),s(t,31.95,32.02,-1.88,-1.21,2.95,3.006),s(t,31.85,32.09,-1.46,-1.2,2.86,2.95),s(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),s(t,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const l of[31.86,32.056])for(const i of[-1.44,-1.226])s(t,l,l+.02,i,i+.02,2.58,2.89);const f=i1(new tt(.19,.082,.054),"eva-oxide");f.name="oxidised-iron";const d=h2();d.name="cast-lid";const c=o(d);for(let l=0;l<48;l++){let i=function(m,v){const g=29.99+Math.cos(m)*.192;return[g,S0(g)+v,-.63+Math.sin(m)*.192]};const h=l*Math.PI/24,p=(l+1)*Math.PI/24;for(const m of[1,-1]){const v=m>0?.004:-.01,g=[0,m,0],b=c.vertex([29.99,S0(29.99)+v,-.63],g,0,0),w=y=>c.vertex(i(y,v),g,.192*Math.cos(y),.192*Math.sin(y));c.tri(b,w(m>0?p:h),w(m>0?h:p))}c.quad(i(h,-.01),i(h,.004),i(p,.004),i(p,-.01))}for(const[l,i,h]of[[0,9.79,-1.06],[0,gn,1.06],[xs[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let p=l;p<i;p+=.54){const m=Math.min(i,p+.54);s(a,p,m,h-.06,h+.06,.21,S0(p)+.114),s(a,p,m,h-.049,h+.049,S0(p)+.112,S0(p)+.124)}for(const l of[.45,26.08]){const i=S0(l);for(let h=0;h<57;h++)s(f,l-.055,l+.055,-1+h*.035,-.982+h*.035,i-.004,i+.007);for(const h of[l-.066,l+.055])s(f,h,h+.011,-1,1,i-.008,i+.008)}for(const[l,i,h]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const p=S0(l)+(l<4?.075:.007);s(f,l-h/2,l+h/2,i-h*.42,i+h*.42,p-.03,p),s(f,l-h*.46,l+h*.46,i-h*.38,i+h*.38,p,p+.004);for(let m=-5;m<=5;m++){const v=l+m*h*.075;s(f,v-.004,v+.004,i-h*.34,i+h*.34,p+.004,p+.006)}}for(const[l,i]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const h=S0(l),p=l===1.8?2.83:.61;if(s(e.ironGreen,l-.065,l+.065,i-.065,i+.065,h,h+p),s(e.lanternPane,l-.11,l+.11,i-.11,i+.11,h+p-.16,h+p+.042),s(t,l-.133,l+.133,i-.133,i+.133,h+p+.04,h+p+.086),p>1){for(let m=0;m<9;m++){const v=.18-.017*m;s(t,l-v,l+v,i-v,i+v,h+p+.086+m*.02,h+p+.106+m*.02)}s(e.steel,l-.16,l+.16,i-.02,i+.086,h+2.28,h+2.39)}}}const Vr=()=>e0({key:"eva-pressed-clay",surface:Ui+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${Ge(p0.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${Ge(p0.face.porch)};
  bool tread=face==${Ge(p0.face.tread)};
  float approach=smoothstep(${Ge(p0.blendStart)},${Ge(p0.end)},uv.x);
  float pitch=(porch||tread)?${Ge(p0.porch.pitch)}:${Ge(p0.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${Ge(p0.porch.halfJoint)}:mix(${Ge(p0.clay.halfJoint)},${Ge(p0.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${Ge(p0.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),$r=()=>e0({key:"eva-lime",surface:`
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
}`}),Ur=()=>e0({key:"eva-earth",surface:`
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
}`});function D2(e,o=1,s=!0){const a=new Wo;a.name="W2",a.position.set(oo.ox,0,oo.oz),a.rotation.y=Math.atan2(-oo.az,oo.ax);const t=Vr(),r=$r(),n=Ur(),f=new Map;function d(P){return f.has(P)||f.set(P,new Vt),f.get(P)}function c(P,S,D,U,F,te,O){d(P).box(S,te,U,D,O,F)}function l(P,S,D,U,F,te=0,O=!1){const K=[S,...En.filter(me=>me>S&&me<D),D];function le(me,we){return[me,S0(me)+te,we+(O?_o(me):0)]}for(let me=1;me<K.length;me++){const we=K[me-1],N=K[me];d(P).quadUV(le(we,U),le(we,F),le(N,F),le(N,U),[we,U],[we,F],[N,F],[N,U])}}let i=0;for(const P of p0.drains)l(t,i,P-p0.drainHalfWidth,-1,1),l(e.ironBlack,P-p0.drainHalfWidth,P+p0.drainHalfWidth,-1,1),i=P+p0.drainHalfWidth;l(t,i,Q0,-1,1,0,!0);const h=P=>{const[S,D]=mt(oo,...Q(Do,p0.ramp.end,-P));return[S,.5,D]};d(t).quadUV([Q0,S0(Q0),_o(Q0)-1],[Q0,S0(Q0),_o(Q0)+1],h(1.05),h(-1.05),[Q0,-1],[Q0,1],[Q0+p0.gate-p0.ramp.end,1.05],[Q0+p0.gate-p0.ramp.end,-1.05]),l(e.lawn,0,9.9,-6,-1,.07);for(const[P,S,D]of[[0,gn,3.6],[xs[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])l(n,P,S,1,D,.06);for(const[P,S,D]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){l(t,P,S,1,D);for(const U of[P-.11,S])c(r,U,U+.11,1.1,D,.25,S0(U)+.115)}l(t,20.78,23.61,-1.5,-1),l(t,11.45,16.3,-1.82,-1),l(t,9.9,11.45,-5.15,-1),c(r,9.79,9.9,-6,-1,.26,S0(9.9)+.12),l(n,9.9,11.45,-6,-5.15,.06),c(r,9.9,11.45,-5.25,-5.15,.26,.918),l(t,24.24,29.5,1,1.24),c(r,24.32,28.55,1.21,3.24,.3,.67);function p(P,S,D,U,F=2){c(r,P,S,D,U,0,S0((P+S)/2)+F)}p(2.9,3.12,3.6,10.1);for(const P of[6.5,10.84,15.19])p(P,P+.19,3.71,10.4,1.86);p(2.9,6.025,3.49,3.71),p(6.975,15.19,3.49,3.71),p(15.19,15.41,3.6,4.72),p(15.19,18.9,4.51,4.73),p(20.5,24.25,4.51,4.73),c(e.timber,6.025,6.975,3.58,3.67,.73,2.69),c(e.timber,18.9,20.5,4.54,4.65,.6,2.68),p(11.66,11.86,-6.35,-1.801,5.7),p(11.45,11.69,-6.2,-5.075),p(11.45,11.69,-4.125,-1.78),c(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),p(11.69,11.92,-3.52,-1.8,5.68),p(12.94,16.3,-3.52,-1.8,5.68),c(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),c(r,11.92,12.94,-3.52,-1.8,2.91,6.45),c(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),p(16.3,20.78,-3.51,-1.5,5.65),p(23.61,29.54,-3.51,-1.49,5.72),c(r,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[P,S]of[[16.3,20.78],[23.61,29.54]]){c(e.painted,P,S,-1.5,-1,0,S0(P)+.29);const U=S0(P)+.29;c(n,P+.066,S-.066,-1.5+.01,-1.078,U,U+.022),c(r,P,S,-1.078,-.992,U,U+.067);for(const F of[P,S-.066])c(r,F,F+.066,-1.5,-1.078,U,U+.067)}p(29.54,29.68,-3.51,-1.8,5.77),p(32,34.2,-3.51,-2.27,5.77),c(r,29.68,32,-3.51,-1.8,3.13,6.31);function m(P,S,D,U,F,te,O=p0.face.tread){const K=d(e.terracotta),le=[[P,te,D],[P,te,U],[S,te,U],[S,te,D]],me=le.map(([N,,ie])=>[N,F,ie]);K.quad(me[3],me[2],me[1],me[0]);for(let N=0;N<4;N++){const ie=(N+1)%4;K.quad(me[N],me[ie],le[ie],le[N])}const we=d(t);we.seed=O,we.quadUV([P,te,D],[P,te,U],[S,te,U],[S,te,D],[P,D],[P,U],[S,U],[S,D]),we.seed=p0.face.lane}m(29.68,32,-3.51,-1.8,.3,.82,p0.face.porch),c(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),c(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),m(29.68,30.82,-1.57,-1.235,.68,.696),m(29.68,30.82,-1.8,-1.56,.804,.82);const v=(P,S)=>[P,S0(P)+S,_o(P)-1],g=(P,S)=>[[30.82,S,-1.8],v(30.82,P),v(32,P),[32,S,-1.8]];Vo(d(e.painted),g(0,.805),0,.32);const b=l2();b.name="porch-mat",Vo(d(b),g(.015,.82),.015);for(const[P,S,D]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const U=(te,O)=>[te,S0(te),O],F=te=>_o(te)-1;d(t).quadUV(U(P,D),U(P,F(P)),U(S,F(S)),U(S,D),[P,D-_o(P)],[P,-1],[S,-1],[S,D-_o(S)])}function w(P,S,D,U,F,te){const O=(K,le)=>[K,S0(K)+F,le];Vo(d(te),[O(P,U),O(P,_o(P)-1-D),O(S,_o(S)-1-D),O(S,U)],0,.25)}const y=34.18,z=(P,S)=>[P,S0(P)+.19,S];w(32.08,y-.08,0,-2.27,.17,r),Vo(d(n),[z(32.08,-2.27),z(32.08,_o(32.08)-1.081),z(y-.08,_o(y-.08)-1.081),z(y-.08,-2.27)],.02);for(const P of[32,y-.08])w(P,P+.08,0,-2.27,.24,r);const k=(P,S)=>[P,S0(P)+.24,_o(P)-1-S];Vo(d(r),[k(32.08,.081),k(32.08,0),k(y-.08,0),k(y-.08,.081)],.07),w(y,Q0,0,-1.96,.17,r),p(34.18,Q0,-2.32,-1.91,2.27);const A=Q0-32.94;d(r).obox(32.94+A/2,.85,.985,-.1724,A*1.024,1,0,2.78),l(t,29.5,Q0,1,1.5,0,!0),p(24.24,25.01,1.04,1.23,2.08),p(26.02,28.65,1.04,1.23,2.08),p(24.24,24.44,1.23,3.43,2.08),p(24.24,28.65,3.14,3.43,5.68),c(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),va(d(e.painted),Array.from({length:31},(P,S)=>{const D=24.82+S*.047,U=2.91-.31*(D-25.5)**2;return[[D,2.66,.98],[D,U,.98],[D,U,1.32],[D,2.66,1.32]]}));for(const P of[24.9,26.02])c(r,P,P+.11,.986,1.31,.32,2.69);for(const[P,S]of[[24.24,24.9],[26.13,28.42]])c(r,P,S,1.006,1.262,2.61,2.716);c(r,24.207,24.47,1.262,3.19,2.61,2.716),p(29.84,32.04,.99,3.43,5.68),c(r,28.65,29.84,1.04,3.42,3.01,6.26),c(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),c(e.painted,28.65,29.84,.93,1.96,.45,.71),c(e.painted,28.65,29.84,1.22,1.96,.71,.87),c(r,28.42,28.65,1.04,3.43,.42,6.26),c(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),c(r,32.04,32.94,.46,3.42,2.7,6.26),c(e.terracotta,32.04,32.94,.43,.66,.4,.57),c(r,31.91,32.04,.46,1.02,.31,6.26),c(r,32.94,33.05,.44,1.03,.31,6.26),m(28.65,29.84,.918,1.23,.71,.725),m(28.65,29.84,1.216,1.96,.87,.885),_2(e,d,c),s&&Lr(d,e,o);for(const[P,S]of f){const D=new Zt(S.build(),P);D.name=P===t?"W2-clay":P===r?"W2-lime":P===n?"W2-earth":"W2-"+(Object.keys(e).find(U=>e[U]===P)??(P.name||"leaves")),D.castShadow=D.receiveShadow=!0,a.add(D)}return a}function q2(e,o){const s=new Wo;s.name="W2-planting",s.position.set(oo.ox,0,oo.oz),s.rotation.y=Math.atan2(-oo.az,oo.ax);const a=new Map;Lr(n=>(a.has(n)||a.set(n,new Vt),a.get(n)),e,o);const t=new Set(Object.values(e)),r=Array.from(a,([n,f])=>{const d=new Zt(f.build(),n);return d.name="W2-"+(Object.keys(e).find(c=>e[c]===n)??"leaves"),d.castShadow=d.receiveShadow=!0,s.add(d),d});return a.clear(),s.userData.dispose=()=>{s.removeFromParent();for(const n of r)n.geometry.dispose(),t.has(n.material)||n.material.dispose()},s}function Va(e,o,s,a,t,r=t*.86){const[n,f]=Q(o,s,a);return{id:e,x:n,z:f,angle:Math.atan2(o.az,o.ax),along:t,across:r}}const{along:oa,across:sa}=$0.pebbleMat,Br={id:"B0",lanes:No,rectangles:vo,mats:[Va("walkway",Re,(oa[0]+oa[1])/2,(sa[0]+sa[1])/2,(oa[1]-oa[0])/2,(sa[1]-sa[0])/2),Va("inner",R0,4.85,0,.76),Va("miguel",K0,4.9,0,.8)]};function $a(e){return{value:new xo(e.ox,e.oz,e.ax,e.az)}}function W2(e){const o=Ic(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:$a(Do),uSouth:$a(to),uGateway:$a(Xt),uDeck:{value:new xo(Qt.x0,Qt.x1,Qt.z0,Qt.z1)}}}function Ns(e,o){const s=e.map(t=>t[0]),a=e.map(t=>t[1]);return{x0:Math.min(...s)-o,x1:Math.max(...s)+o,z0:Math.min(...a)-o,z1:Math.max(...a)+o}}function Hr(e){return Ns(e.flatMap(({x0:o,x1:s,z0:a,z1:t})=>[[o,a],[s,t]]),0)}const ys={cervantes:b1(0),west:bo(2,0),eva:rs(0),east:rs(Q0),south:ws(0,0),alberto:bo(rn,0)},Os=[{id:"B0",bounds:Tn,joins:["cervantes","east","south","alberto"],surface:Br},{id:"E1",bounds:Ns([ys.alberto,bo(Sa,0)],6),joins:["alberto"]},{id:"W1",bounds:Ns([ys.west,ys.cervantes,bo(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:Ns([Hs(-2,-2),Hs(-2,10.5),Hs(53,-2),Hs(53,10.5),ys.west,ys.eva],3),joins:["west","eva"]},{id:"W2",bounds:Ns([ys.eva,ys.east],4),joins:["eva","east"]},{id:"MP2",bounds:Ns(fn.flatMap(({a:e,b:o,l:s,r:a,t,s:r})=>[ws(e,s),ws(e,t),ws(o,a),ws(o,r)]),4),joins:["south"]}],Gn=Hr(Os.map(e=>e.bounds)),j2={x0:-245,x1:-75,z0:-35,z1:135},Or=Hr([j2,ic,Ns([[Gn.x0,Gn.z0],[Gn.x1,Gn.z1]],12)]),C2=Os.flatMap(e=>e.surface?[e.surface]:[]);function L2(e,o,s){const a=[{id:"W1",build:()=>Oc(o,s)},{id:"W2",build:()=>q2(o,s)}],t=new Set(Os.map(n=>n.id));if(t.size!==Os.length)throw Error("Duplicate section ID");for(const[n,[f,d]]of Object.entries(ys)){const c=Os.filter(l=>l.joins.includes(n));if(c.length!==2||c.some(({bounds:l})=>f<l.x0||f>l.x1||d<l.z0||d>l.z1))throw Error("Unpaired or uncovered join "+n)}const r=a.map(({id:n,build:f})=>{if(!t.delete(n))throw Error("Unknown or duplicate garden "+n);const d=Os.find(h=>h.id===n).bounds;let c;function l(){c==null||c.userData.dispose(),c=void 0}function i(h,p,m){const v=Math.hypot(Math.max(0,d.x0-h,h-d.x1),Math.max(0,d.z0-p,p-d.z1));if(!c&&v<=26)c=f(),e.add(c),c.updateWorldMatrix(!0,!0);else if(c&&v>(m?26:32))l();else return!1;return!0}return{update:i,release:l}});return{update(n,f,d=!1){let c=!1;for(const l of r)l.update(n,f,d)&&(c=!0);return c},dispose(){for(const n of r)n.release()}}}function R2(){const e=G1.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
float getShadowOrig(`;G1.shadowmap_pars_fragment=e.replace("float getShadow(",o)}function F2(e,o,s,a){const t=a??Gn,r=a??Or,n=new L((t.x0+t.x1)/2,2,(t.z0+t.z1)/2);e.target.position.copy(n),e.target.updateMatrixWorld();const f=n.clone().addScaledVector(o,200);e.position.copy(f),e.updateMatrixWorld();const d=e.shadow.camera;d.position.copy(f),d.lookAt(n),d.updateMatrixWorld(!0);const c=d.matrixWorldInverse.copy(d.matrixWorld).invert(),l=a?[a]:Os.map(D=>D.bounds);let i=1/0,h=-1/0,p=1/0,m=-1/0;const v=new L;for(const D of l)for(const U of[D.x0-3,D.x1+3])for(const F of[D.z0-3,D.z1+3])for(const te of[a?-4:-.5,8])v.set(U,te,F).applyMatrix4(c),i=Math.min(i,v.x),h=Math.max(h,v.x),p=Math.min(p,v.y),m=Math.max(m,v.y);let g=1/0,b=-1/0;for(const D of[r.x0,r.x1])for(const U of[r.z0,r.z1])for(const F of[a?-4:-1,14])v.set(D,F,U).applyMatrix4(c),g=Math.min(g,-v.z),b=Math.max(b,-v.z);d.left=i,d.right=h,d.bottom=p,d.top=m,d.near=Math.max(.5,g-5),d.far=b+5,d.updateProjectionMatrix();const w=h-i,y=m-p,z=s/Math.max(w,y),k=Math.min(s,Math.max(256,Math.ceil(w*z/64)*64)),A=Math.min(s,Math.max(256,Math.ceil(y*z/64)*64));e.shadow.mapSize.set(k,A),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const P=d.far-d.near,S=Math.max(w,y)/s;return e.shadow.bias=-.05/P,e.shadow.normalBias=S*2.6,e.shadow.radius=1,Yt.uPcss.value.set(P,S,2*Math.tan(.265*Math.PI/180),14),{range:P,texelM:S}}const J1="villacana-pilot-settings-v2";class Q1{constructor(o={}){$e(this,"value");$e(this,"listeners",[]);let s={};try{s=JSON.parse(localStorage.getItem(J1)??"{}")}catch{}this.value={...N1,...s,...o},this.value.quality in Bs||(this.value.quality=N1.quality)}set(o,s){if(this.value[o]!==s){this.value[o]=s;try{localStorage.setItem(J1,JSON.stringify(this.value))}catch{}for(const a of this.listeners)a(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function N2(){const{scene:e}=await new hi().loadAsync(Ei("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(Ts.x,Ts.soil-.012,Ts.z),e.rotation.y=Ts.turn*Math.PI/180,e.traverse(o=>{var t;if(!(o instanceof Zt))return;const s=o.material,a=s.name==="banana-leaf";o.material=e0({key:s.name,params:{side:To,map:s.map,alphaTest:s.alphaTest},translucency:a,alphaTest:s.alphaTest,uniforms:{uAtlas:{value:s.map},uGlow:{value:s.emissiveMap??s.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(t=s.normalMap)==null||t.dispose(),o.material.addEventListener("dispose",()=>{var r;return(r=s.emissiveMap)==null?void 0:r.dispose()}),s.dispose()}),e}const Ta=ur.terraces.find(e=>e.id==="north-pool-north-patios"),On=ur.terraces.find(e=>e.id==="north-pool-west-terrace"),mn=On.rise,er=On.outline,V2=On.planting,P1=Ta.rise,$2=Ta.planting;function Yr({outline:e,openings:o,rise:s,edges:a}){return a.map(({kind:t},r)=>{const n=e[r],f=e[(r+1)%e.length],d=Math.hypot(f[0]-n[0],f[1]-n[1]),c=(f[0]-n[0])/d,l=(f[1]-n[1])/d,i=(m,v=0)=>[n[0]+c*m+l*v,n[1]+l*m-c*v],h=o.find(m=>m.edge===r),p=h?[[0,h.at],[h.at+h.width,d]]:[[0,d]];return{kind:t,point:i,dx:c,dz:l,len:d,solid:p,cut:h,rise:s}})}const Xr=Yr(Ta),c1=Yr(On);function U2(e,o){const s=[],{thickness:a,coping:t}=On.face;for(const{point:r,kind:n,dx:f,dz:d,len:c,cut:l,rise:i}of c1){const h=(F,te,O,K,le,me,we)=>{const[N,ie]=r((te+O)/2,(K+le)/2);F.obox(N,ie,f,d,O-te,le-K,me,we)};if(!l){if(s.push(r(0)),n==="house")continue;h(e.stucco,-.04,c+.04,0,a,-.06,i-.005),n==="face"&&h(e.painted,-.04,c+.04,-t.overhang,a,i-.005,i+t.height);continue}const{stair:p,width:m}=l,v=i/p.risers,g=(p.risers-1)*p.tread;s.push(r(0),r(0,g),r(m,g),r(m));for(const F of[-a,m])h(e.stucco,F,F+a,0,g,-.06,i-.005),h(e.painted,F,F+a,0,g,i-.005,i+t.height);const b=(F,te,O)=>{const[K,le]=r(F,te);return[K,O,le]};for(let F=0;F<p.risers;F++){const te=F*p.tread,O=F*v,K=F===p.risers-1;h(e.terra,0,m,te,K?te+.04:g,O,O+v-(K?.004:0));const le=Math.round(m/v);o.quadUV(b(0,te-.002,O),b(m,te-.002,O),b(m,te-.002,O+v),b(0,te-.002,O+v),[0,0],[le,0],[le,1],[0,1])}const w=m-.08,y=.12,z=g+.35,k=F=>v+.9+(i-v)*(F-y)/(z-y);for(const F of[y,g/2,z]){const te=v*Math.min(p.risers,1+Math.floor(F/p.tread));h(e.ironB,w-.02,w+.02,F-.02,F+.02,te-.004,k(F))}const A=e.ironB,P=.0225,S=F=>[b(w-P,F,k(F)-P),b(w+P,F,k(F)-P),b(w+P,F,k(F)+P),b(w-P,F,k(F)+P)],D=S(y-P),U=S(z+P);A.quad(...D),A.quad(U[3],U[2],U[1],U[0]);for(let F=0;F<4;F++){const te=(F+1)%4;A.quad(D[F],U[F],U[te],D[te])}}o.horizontal(s,mn)}function B2(e){const o=new Vt,s=[],{thickness:a,coping:t}=Ta.face,r=P1;for(const{kind:n,point:f,dx:d,dz:c,solid:l,cut:i}of Xr){const h=(y,z,k,A,P,S,D)=>{const[U,F]=f((z+k)/2,(A+P)/2);y.obox(U,F,d,c,k-z,P-A,S,D)};if(s.push(f(0)),n==="house")continue;for(const[y,z]of l){const k=y===0?y-.02:y,A=i&&y===0?z:z+.02;h(e.stucco,k,A,0,a,-.06,r-.005),n==="face"&&h(e.painted,k,A,-t.overhang,a,r-.005,r+t.height)}if(!i)continue;const{at:p,width:m,stair:v}=i,g=p+m,b=v.tread,w=r/v.risers;s.push(f(p),f(p,b),f(g,b),f(g)),h(e.stucco,p,g,0,b,-.06,w-.004),h(e.stucco,p,g,b,b+.04,w-.006,r-.004),o.horizontal([f(p),f(p,b),f(g,b),f(g)],w);for(const y of[0,b]){const z=y===0?w:r;h(e.painted,p,g,y-.004,y+.052,z-.018,z+.006)}for(const y of[p-a,g])h(e.stucco,y,y+a,a-.002,b,-.06,r-.005),h(e.painted,y,y+a,a,b,r-.005,r+t.height)}return o.horizontal(s,r),U2(e,o),o}function H2(){return e0({key:"north-patio-stone",surface:Mr+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = brokenStone(wp.xz, length(fwidth(wp.xz)), s.rough, s.height);
  // Only the six vertical riser faces have tile UVs. Match the
  // red ground, blue diamonds and cream dots in Inspect's riserTiles.
  vec2 p=abs(fract(uv)-.5);
  float w=clamp(length(fwidth(uv))*.42,.01,.4);
  if(abs(wn.y)<.5) {
    float blue=1.-smoothstep(.406-w,.406+w,p.x+p.y);
    float dots=min(length(p)-.11,length(.5-p)-.14);
    float seam=.5-max(p.x,p.y);
    s.albedo=mix(vec3(.392,.038,.024),vec3(.019,.070,.254),blue);
    s.albedo=mix(s.albedo,vec3(.863,.791,.645),1.-smoothstep(-w,w,min(dots,seam-.014)));
    s.rough=.55;
    s.height=0.;
  }
  return s;
}`})}const _n=29.04,ga=[1.3,2.2,4.7,5.6,6.5,7.4];function O2(e,o){if(e<-1.116||e>8.96||o<-1.56||o>1.57)return!1;const s=(a,t,r,n)=>{const f=Math.max(a-e,0,e-t),d=Math.max(r-o,0,o-n);return f*f+d*d<.2*.2};if(e<-.1){const a=o<0?-1:1;return s(-.916,-.885,a*.729-.016,a*.729+.016)}if(o<0)return s(.13,8.75,-1.33,-1.125);for(const a of ga)if(s(a-.4,a+.4,.79,1.36))return!0;return!1}function Y2(e,o){const s=Math.abs(o);if(e<-.56||e>.25||s<Qe-.326||s>Qe+.53)return!1;const a=(r,n,f,d)=>{const c=Math.max(r-e,0,e-n),l=Math.max(f-s,0,s-d);return c*c+l*l<.2*.2},t=Qe+.3;return o<0?a(-.33,.048,Qe-.126,t+.028)||a(-.36,-.28,Qe-.05,t):a(-.317,.043,Qe-.123,t+.026)||a(-.329,-.317,1.622,t+.026)||a(-.332,.036,Qe-.097,t+.022)||a(-.344,-.332,1.622,t+.022)}const Ys=b0(ao.lane.to,[ao.lane.to[0]-ao.lane.from[0],ao.lane.to[1]-ao.lane.from[1]]),Kr=.0101,Ko=.742,X2=(e,o)=>Q(Ys,-e+Kr*o,o);function K2(e,o){if(Math.abs(e-Ys.ox)>2.1||Math.abs(o-Ys.oz)>2.1)return!1;const[s,a]=mt(Ys,e,o),t=-s+Kr*a;return Math.abs(a)>=1.43||Math.abs(t)>=1.43?!1:t<-.705||t>.705&&Math.abs(a)>.705}function Z2(e){const t=[[.244,-.012],[.244,.494],[.2424,.5],[.238,.5044],[.232,.506],[.191,.506],[.18534,.50366],[.183,.498],[.183,.465]],r=c=>{const l=-.544+c,i=[Q(Xt,l,1.6-c)];for(let h=0;h<=32;h++){const p=h*Math.PI/32;i.push(Q(Xt,-3.6-c*Math.sin(p),1.6-c*Math.cos(p)))}return i.push(Q(Xt,l,1.6+c)),i},n=e.painted,f=t.map(([c])=>r(c));n.horizontal(f[0],t[0][1],!1);const d=(c,l)=>{const[i,h]=f[c][l];return[i,t[c][1],h]};for(let c=0;c<f[0].length;c++){const l=(c+1)%f[0].length;for(let i=1;i<t.length;i++)n.quad(d(i-1,c),d(i-1,l),d(i,l),d(i,c))}e.coir.horizontal(f[f.length-1],t[t.length-1][1])}function J2(e){const o=(s,a,t,r)=>{const n=r.map(([f,d])=>X2(f,a*d));a<0&&n.reverse(),s.horizontal(n,t);for(let f=0;f<n.length;f++){const[d,c]=n[f],[l,i]=n[(f+1)%n.length];s.quad([d,-.012,c],[l,-.012,i],[l,t,i],[d,t,c])}};for(const s of[1,-1]){const a=s>0,t=a?5.91:1.67,r=a?7.34:1.81,n=Ko,f=.886,d=f-.006,c=e.painted.seed;e.painted.seed=a?2800:2197,o(e.painted,s,a?.5:.208,[[n,n],[t,n],[t,f],[f,f],[f,r],[n,r]]),e.painted.seed=c,a?o(e.coir,s,.385,[[d,d],[t,d],[t,2.09],[1.93,2.09],[1.93,r],[d,r]]):o(e.coir,s,.138,[[d,d],[t,d],[t,r],[d,r]])}}function Q2(e){const[,o,s]=No.find(f=>f.id==="cervantes").pts,a=b0(o,[s[0]-o[0],s[1]-o[1]]),t=(f,d,c,l,i,h,p)=>{const[m,v,g,b]=f0(a,d,c,-i,-l),w=([y,z],k)=>[y,k,z];f.quad(w(b,h),w(g,h),w(g,p),w(b,p)),f.quad(w(v,h),w(m,h),w(m,p),w(v,p)),f.horizontal([m,v,g,b],p)};t(e.stucco,.9,6,1.9,2.16,-.02,1.85),t(e.painted,.91,5.99,1.87,2.19,1.85,1.91),co(e.painted,a,1.85,.91,5.99,-1.9,-1.87),co(e.painted,a,1.85,.91,5.99,-2.19,-2.16),t(e.painted,.9,6,1.93,2.13,1.91,1.97),t(e.painted,1.8,5.1,.75,.87,0,.2);const[r,n]=Q(a,3.45,-1.385);e.coir.obox(r,n,a.ax,a.az,4.55,1.045,-.01,.138)}function el(e){const o=new Vt,s=(r,n,f,d,c,l)=>{const[i,h]=Q(Ys,-(r+n)/2,(f+d)/2);o.obox(i,h,Ys.ax,Ys.az,n-r,d-f,c,l)};o.seed=-1,s(.768,1.205,-Ko,Ko,-.006,.0015),o.seed=0,s(.9,1.06,-Ko,Ko,.0015,.003),o.seed=1,s(.9,.914,-Ko,Ko,.003,.006),s(1.046,1.06,-Ko,Ko,.003,.006);for(let r=0;r<=49;r++){const n=(r-24.5)*.03;s(.914,1.046,Math.max(-Ko,n-.008),Math.min(Ko,n+.008),.003,.006)}const a=e0({key:"elena-corner-drain",surface:`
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
}`}),t=new Zt(o.build(),a);t.name="elena-corner-drain",t.receiveShadow=!0,e.add(t)}function co(e,o,s,a,t,r,n){e.horizontal(f0(o,a,t,r,n),s,!1)}function tl(e){const{from:o,to:s}=ao.lane,a=b0(o,[s[0]-o[0],s[1]-o[1]]),t=(z,k,A,P,S,D,U)=>{const[F,te]=Q(a,(k+A)/2,(P+S)/2);z.obox(F,te,a.ax,a.az,A-k,S-P,D,U)},r=(z,k,A,[P,S,D,U],[F,te,O,K])=>{t(z,P,S,D,U,k,A),P<F&&co(z,a,k,P,F,D,U),te<S&&co(z,a,k,te,S,D,U),D<O&&co(z,a,k,F,te,D,O),K<U&&co(z,a,k,F,te,K,U)};t(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),r(e.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:n,height:f,width:d}=ao.gardenWindow,c=-1.5-d/2,l=-1.5+d/2,i=n+f;t(e.timberDark,19.675,19.715,c,l,n,i);for(let z=0;z<24;z++){const k=n+z*f/24;t(e.timberDark,19.713,19.73,c+.025,l-.025,k,k+f/24-.007),z>0&&co(e.timberDark,a,k,19.715,19.73,c+.025,l-.025)}t(e.painted,19.66,19.84,c-.045,l+.045,n-.075,n-.021),co(e.painted,a,n-.075,19.68,19.84,c-.045,l+.045),r(e.terra,n-.021,n+.005,[19.66,19.855,c-.053,l+.053],[19.66,19.84,c-.045,l+.045]);for(let z=0;z<=6;z++){const k=c+.02+z*(d-.04)/6;t(e.ironG,19.782,19.802,k-.009,k+.009,n,i)}for(const z of[n+.05,i-.055]){t(e.ironG,19.798,19.822,c,l,z,z+.023);for(const k of[c+.02,l-.02])t(e.ironG,19.672,19.8,k-.012,k+.012,z,z+.023)}const h=Q(a,18.55,1.16),p=Q(a,19.55,.819),m=p[0]-h[0],v=p[1]-h[1],g=Math.hypot(m,v);e.painted.obox((h[0]+p[0])/2,(h[1]+p[1])/2,m/g,v/g,g,.119,0,.202),t(e.painted,19.985,20.099,.826,1.11,0,.201);{const A=e.ironB,P=(le,me,we)=>{const[N,ie]=Q(a,19.952+le,me);return[N,we,ie]},S=(le,me,we,N,ie,pe)=>{t(A,19.952+le,19.952+me,we,N,ie,pe),co(A,a,ie,19.952+le,19.952+me,we,N)};S(.002,.045,1.253,1.349,1.807,2.035),S(-.014,.014,.913,1.318,1.973,1.993);const D=(le,me,we)=>{for(let N=0;N<me.length;N++){const ie=(N+1)%me.length;le.quad(me[N],me[ie],we[ie],we[N])}},U=new Xs([[.958,1.928],[.961,1.916],[.947,1.912],[.929,1.925],[.933,1.955],[.956,1.974],[.996,1.963],[1.108,1.856],[1.198,1.82],[1.26,1.841],[1.282,1.907],[1.248,1.969],[1.199,1.973],[1.167,1.937],[1.181,1.899],[1.212,1.894],[1.226,1.915],[1.215,1.928],[1.205,1.921]].map(([le,me])=>new L(0,me,le))),F=le=>{const me=U.getPoint(le),we=U.getTangent(le),N=(ie,pe)=>P(ie,me.z-pe*we.y,me.y+pe*we.z);return[N(-.006,-.005),N(.006,-.005),N(.006,.005),N(-.006,.005)]};let te=F(0);A.quad(te[3],te[2],te[1],te[0]);for(let le=1;le<=54;le++){const me=F(le/54);D(A,te,me),te=me}A.quad(te[0],te[1],te[2],te[3]);const O=(le,me,we=0,N=.954)=>[P(we+le,N+le,me),P(we+le,N-le,me),P(we-le,N-le,me),P(we-le,N+le,me)];S(-.074,.074,.954-.074,.954+.074,2.054,2.072),D(e.ceramic,O(.063,2.07),O(.107,2.304));for(const le of[-1,1])for(const me of[-1,1])D(A,O(.007,2.069,.062*le,.954+.062*me),O(.007,2.305,.106*le,.954+.106*me));S(-.118,.118,.954-.118,.954+.118,2.302,2.315),S(-.128,.128,.954-.128,.954+.128,2.314,2.329),D(A,O(.114,2.327),O(.077,2.418)),S(-.079,.079,.954-.079,.954+.079,2.416,2.423);const K=le=>{const me=([N,ie])=>Array.from({length:10},(pe,je)=>{const Ye=je*Math.PI/5;return P(N*Math.cos(Ye),.954-N*Math.sin(Ye),ie)});let we=me(le[0]);for(const N of le.slice(1)){const ie=me(N);D(A,we,ie),we=ie}A.horizontal(we.map(([N,,ie])=>[N,ie]),we[0][1])};K([[.013,1.99],[.022,2.001],[.014,2.008],[.016,2.036],[.03,2.049],[.03,2.057]]),K([[.024,2.42],[.024,2.435],[.034,2.442],[.034,2.451],[.016,2.463],[.009,2.482]])}e.coir.obox((h[0]+p[0])/2+.15*a.cx,(h[1]+p[1])/2+.15*a.cz,m/g,v/g,g,.18,0,.174),t(e.coir,19.51,19.994,.864,1.34,0,.175),t(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),r(e.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const b=_n,w=(z,k,A,P,S,D,U)=>t(z,b+k,b+A,P,S,D,U);w(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),w(e.painted,-.565,.565,1.925,2.04,.34,1.82),w(e.painted,-.63,.63,1.57,2.02,.055,.37),co(e.painted,a,.055,b-.63,b+.63,1.57,2.02),co(e.terra,a,.37,b-.657,b-.63,1.546,2.02),co(e.terra,a,.37,b+.63,b+.657,1.546,2.02),co(e.terra,a,.37,b-.63,b+.63,1.546,1.57),w(e.painted,-.563,.563,1.882,1.925,.404,.832),r(e.stucco,.832,.853,[b-.564,b+.564,1.858,1.925],[b-.563,b+.563,1.882,1.925]);for(const z of[-.474,.438])w(e.painted,z,z+.036,1.822,1.929,1.403,2.486);w(e.painted,-.438,.438,1.823,1.927,2.429,2.487),co(e.painted,a,2.429,b-.438,b+.438,1.823,1.925),co(e.terra,a,1.365,b-.475,b+.475,1.805,1.925),co(e.stucco,a,1.81,b-.565,b+.565,2.04,2.415),r(e.painted,2.485,2.585,[b-.6,b+.6,1.79,2.41],[b-.565,b+.565,1.925,2.41]);for(const z of[.46,1.14,1.98,2.39]){w(e.ironG,-.557,.557,1.606,1.629,z,z+.018),co(e.ironG,a,z,b-.557,b+.557,1.606,1.629);for(const k of[-.548,.548])w(e.ironG,k-.01,k+.01,1.615,1.932,z,z+.018),co(e.ironG,a,z,b+k-.01,b+k+.01,1.629,1.925)}const y=(z,k,A)=>{const[P,S]=Q(a,b+z,k);return[P,A,S]};for(let z=0;z<11;z++){const k=(z-5)*.109,A=z%2===1,P=(U,F)=>{const te=A?20:1,O=(K,le)=>{const me=Math.PI*(4*K/te+le/2+.25);return y(k+.013*Math.cos(me),1.608+.013*Math.sin(me),U+(F-U)*K/te)};for(let K=0;K<te;K++)for(let le=0;le<4;le++)e.ironG.quad(O(K,le),O(K+1,le),O(K+1,le+1),O(K,le+1))},S=.013*Math.SQRT1_2;if(e.ironG.horizontal(f0(a,b+k-S,b+k+S,1.608-S,1.608+S),2.409),!A){P(.4,2.409);continue}P(.4,1.526),P(1.654,2.409);const D=(U,F,te)=>{const O=Math.PI*U/8;return y(k+(.045+F)*Math.cos(O),te,1.59+(.069+F)*Math.sin(O))};for(let U=0;U<16;U++){for(const F of[1.598,1.618]){const te=F===1.618?U:U+1,O=2*U+1-te;e.ironG.quad(D(te,.008,F),D(O,.008,F),D(O,-.008,F),D(te,-.008,F))}for(const F of[-.008,.008]){const te=F<0?U:U+1,O=2*U+1-te;e.ironG.quad(D(te,F,1.618),D(O,F,1.618),D(O,F,1.598),D(te,F,1.598))}}}Z2(e),J2(e),Q2(e),t(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),t(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),t(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),t(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),t(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),t(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function ol(e,o){const s=new Vt,a=(n,f,d,c,l,i)=>{const[h,p]=Q(o,_n+n,(d+c)/2);s.obox(h,p,o.ax,o.az,f,c-d,l,i)};s.seed=-3,a(0,1.314,1.546,2.02,.37,.405),s.seed=-2,a(0,.95,1.805,1.95,1.365,1.404),s.seed=-1,a(0,.88,1.896,1.95,1.4,2.425);for(const n of[-.22,.22]){s.seed=0;for(const f of[n-.194,n+.194])a(f,.044,1.853,1.904,1.403,2.43);for(const f of[1.403,1.889,2.377]){a(n,.35,1.852,1.905,f,f+.052);const d=_n+n;f>1.404&&co(s,o,f,d-.172,d+.172,1.852,1.896)}for(const f of[0,1])for(let d=0;d<15;d++){s.seed=1+d+15*f+(n>0?30:0);const c=1.4595+.486*f+.0287*d,l=(h,p,m)=>{const[v,g]=Q(o,_n+n+h*.174,1.859+p);return[v,c+m,g]},i=(h,p,m,v)=>s.quad(l(1,h,p),l(-1,h,p),l(-1,m,v),l(1,m,v));i(0,0,0,.005),i(0,.005,.0025,.0075),i(.0025,.0075,.041,.025),i(.041,.0175,0,0)}}const t=e0({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${_n};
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
}`}),r=new Zt(s.build(),t);r.name="elena-grille-shutter",r.castShadow=r.receiveShadow=!0,e.add(r)}function sl(e,o){const{from:s,to:a}=ao.lane,t=b0(s,[a[0]-s[0],a[1]-s[1]]);ol(e,t),el(e);const r=(k,A,P)=>{const[S,D]=Q(t,k,A);return new L(S,P,D)},n=Ee(2461),f=new Vt,d=[],c=[],l=new L(0,1,0),i=(k,A,P,S)=>{const D=A.clone().sub(k).normalize(),U=new L(-t.cx,0,-t.cz).cross(D).normalize(),F=D.clone().cross(U),te=(le,me,we)=>{const N=we*Math.PI/3;return le.clone().addScaledVector(U,me*Math.cos(N)).addScaledVector(F,me*Math.sin(N)).toArray()},O=k.clone().addScaledVector(D,-P*.55),K=A.clone().addScaledVector(D,S*.55);for(let le=0;le<6;le++)f.quad(te(O,P,le),te(O,P,le+1),te(K,S,le+1),te(K,S,le))},h=(k,A,P=!1)=>{i(k,A,.007,.002);for(let S=0;S<9;S++){const D=k.clone().lerp(A,.2+.1*S),U=S*2.4+n()*.5,F=new L(Math.cos(U),n()-(P?.87:.53),Math.sin(U)).normalize(),te=new vs().setFromUnitVectors(l,F);te.multiply(new vs().setFromAxisAngle(l,n()*Math.PI));const O=P?.072+.057*n():.061+.047*n();d.push(new U0().compose(D,te,new L(O,O,O))),c.push((P?new tt(.046,.064,.031):new tt(.066,.147,.031)).multiplyScalar(.58+n()*.83))}},p=(k,A,P)=>{const S=new Xs(k),D=6*(k.length-1),U=S.getPoints(D),F=new L(-t.cx,0,-t.cz),te=U.map((O,K)=>{const le=S.getTangent(K/D),me=F.clone().cross(le).normalize(),we=le.clone().cross(me),N=Nt.lerp(A,P,K/D)*(1+.06*Math.cos(1.2*K));return Array.from({length:10},(ie,pe)=>{const je=pe*Math.PI/5+.016*K,Ye=N*(1+.09*Math.cos(3*je+.13*K));return O.clone().addScaledVector(me,Ye*Math.cos(je)).addScaledVector(we,Ye*Math.sin(je)).toArray()})});for(let O=1;O<te.length;O++){const K=te[O-1],le=te[O];for(let me=0;me<10;me++)f.quad(K[me],K[(me+1)%10],le[(me+1)%10],le[me])}for(const O of[0,D]){const K=S.getTangent(O/D).multiplyScalar(O?1:-1).toArray(),le=f.vertex(U[O].toArray(),K,0,0),me=te[O].map(we=>f.vertex(we,K,we[0],we[2]));for(let we=0;we<10;we++){const N=(we+1)%10;f.tri(le,me[O?we:N],me[O?N:we])}}return U},m=r(28.264,1.861,.961),v=p([r(28.205,1.83,-.012),r(28.173,1.865,.445),r(28.249,1.84,.755),m,r(28.398,1.84,1.176),r(28.47,1.79,1.36),r(28.46,1.81,1.58),r(28.41,1.84,1.74),r(28.34,1.87,1.88)],.064,.026),g=[p([m,r(28.168,1.86,1.034),r(28.13,1.87,1.163),r(27.96,1.85,1.22),r(27.648,1.82,1.407)],.044,.019),p([v[24],r(28.413,1.78,1.239),r(28.352,1.73,1.368)],.022,.006),p([v[48],r(28.23,1.86,1.93),r(28.028,1.85,2.04),r(27.94,1.82,2.18),r(27.71,1.81,2.42)],.029,.012),p([v[43],r(28.43,1.78,1.96),r(28.39,1.76,2.11),r(28.32,1.79,2.32)],.019,.005),p([v[17],r(28.253,1.78,1.04),r(28.148,1.77,1.181)],.015,.005)],b=(k,A)=>{const P=k.clone().add(A),[S,D]=mt(t,P.x,P.z);h(k,r(Math.min(S,28.31-.035*Math.sin(7*P.y)**2),Math.min(D,1.759),P.y),!0)};for(const k of g)for(let A=0;A<7;A++){const P=k[Math.round((k.length-1)*(.46+.089*A))],S=new L((n()-.5)*.27,n()*.22-.075,(n()-.5)*.27);b(P,S.addScaledVector(new L(t.cx,0,t.cz),-.105))}for(let k=0;k<13;k++){const A=18.65+.1*k,P=Math.max(1.04,1.32-.341*(A-18.55)),S=r(A,P,.15),D=r(A,P,.35+n()*.09);i(S,D,.016,.011);for(let U=0;U<11;U++){const F=U*2.4+n()*.3,te=r(A+.105*Math.cos(F),P+.15*Math.sin(F),.43+n()*.21);h(S.clone().lerp(D,.35+.065*U),te)}}for(const k of[v[13],v[16],v[36],v[47],g[0][16],g[0][21],g[0][24],g[1][12],g[2][14],g[2][22],g[3][14],g[4][10]])for(const A of[-.085,.093])b(k,new L(.17*(n()-.5),.24*n()-.113,A));const w=new qo;w.setAttribute("position",new I0([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),w.setAttribute("uv",new I0([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),w.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),w.computeVertexNormals();const y=new w1(w,o.leaves,d.length);d.forEach((k,A)=>{y.setMatrixAt(A,k),y.setColorAt(A,c[A])});const z=new Zt(f.build(),Vn(new tt(.2,.15,.11),"elena-fork-bark"));z.name="elena-grille-cane",y.name="elena-grille-leaves";for(const k of[z,y])k.castShadow=k.receiveShadow=!0,e.add(k)}function nl(e,o){const s=Ee(2446),a=o(e.bark),t=o(e0({key:"e1-garden",params:{side:To},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),r=z1(s,.65,(h,p,m,v,g)=>G0(a,h,p,m,v,g),(h,p,m,v,g,b,w)=>{const y=new L(-Math.sin(p),0,Math.cos(p)).multiplyScalar(v*.5),z=h.clone().add(new L(Math.cos(p)*m,g-b,Math.sin(p)*m)),k=h.clone().lerp(z,.48);k.y+=b*.26,t.seed=w,t.quad(lo(h),lo(k.clone().add(y)),lo(z),lo(k.sub(y)))}),{pollardedTree:n,floweringShrub:f,lantern:d}=D1.furtherNorthLawn,c=Ct(n.s,n.o,h0+1.78);G0(a,Ct(n.s,n.o,h0),c,.21,.16,9);for(let h=0;h<7;h++){const p=Ct(n.s+.48*Math.cos(h*2.4),n.o+.46*Math.sin(h*2.4),h0+2.25+s()*.44);G0(a,c,p,.11,.064,8),r.shrub(p,h,.42,.21)}r.shrub(Ct(f.s,f.o,h0),f.s,f.height,f.radius,1.2);for(const h of[-1,1])r.climber(Ct(104.2+h*.83,-4.35,h0),Ct(104.2+h*.76,-4.38,1.43),Ct(104.2+h*1.63,-4.39,1.83),1.25);const l=o(e.ironGreen);G0(l,Ct(d.s,d.o,h0),Ct(d.s,d.o,d.height+h0),.048,.033,10),G0(l,Ct(d.s,d.o,d.height+h0),Ct(d.s,d.o,d.height+h0+.08),.09,.2,8),G0(o(e.ceramicWhite),Ct(d.s,d.o,d.height+h0+.08),Ct(d.s,d.o,d.height+h0+.35),.15,.21,8),G0(l,Ct(d.s,d.o,d.height+h0+.35),Ct(d.s,d.o,d.height+h0+.55),.26,.017,8);const i=o(e.timberGreen);for(const h of D1.candelabraCacti.items){const p=Ct(h.s,h.o,.88);G0(a,Ct(h.s,h.o,-.36),p,h.trunkRadius,h.trunkRadius*.68,9);for(let m=0;m<22;m++){const v=m*2.4,g=(.12+.32*s())*h.spread,b=h.s+Math.cos(v)*g,w=h.o+Math.sin(v)*g*.68,y=Ct(b,w,1.5+s()*.61),z=Ct(b,w,h.height-.9*s());G0(i,p,y,.105,.086,6),G0(i,y,z,.091,.045,6);const k=Ct(b+.19*Math.cos(v),w+.19*Math.sin(v),y.y+.35);G0(i,y,k,.071,.056,6),G0(i,k,Ct(b+.19*Math.cos(v),w+.19*Math.sin(v),z.y-.26),.055,.027,6)}}return r}const al=()=>e0({key:"e1-clay",surface:yr+`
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
}`});function rl(e,o){const s=new Wo;s.name="E1";const a=new Map;function t(m){return a.has(m)||a.set(m,new Vt),a.get(m)}function r(m,v,g){const[b,w]=bo(m,v);return[b,g,w]}function n(m,v,g,b,w,y,z,k=z){Vo(t(m),[r(v,b,z),r(v,w,z),r(g,w,k),r(g,b,k)],0,y)}const f=t(o),d=[[rn,0],[rn+.5,-.012],[90.8,-.012],[93.1,h0-.014],[128,h0-.014],[130,0]];for(let m=1;m<d.length;m++){const[v,g]=d[m-1],[b,w]=d[m];f.quad(r(v,-6,0),r(v,-5,g),r(b,-5,w),r(b,-6,0)),f.quad(r(v,-5,g),r(v,2,g),r(b,2,w),r(b,-5,w)),f.quad(r(v,2,g),r(v,3,0),r(b,3,0),r(b,2,w))}n(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const c=al();n(c,rn,Pn,-.95,.95,-.4,0),n(c,Pn,qn,An,.95,-.4,0,h0);for(const[m,v]of[Pn,Fs[1],Fs[0]].entries()){const g=[Fs[1],Fs[0],qn][m],b=on((v+g)/2,-.4);n(e.stucco,v,g,-.95,An,-.4,b-.032);const w=m===2?g:g-.085;n(c,v,w,-.95,An,b-.032,b),w<g&&n(e.junctionStone,w,g,-.95,An,b-.032,b)}n(c,qn,96.6,-.95,.95,-.4,h0),n(c,94.6,96.6,-2,-.95,-.4,h0),n(c,96.6,128,-.95,.95,-.4,h0),n(e.lawn,96.6,110.75,-4.8,-.95,-.4,h0);const l=Ga.gardenWall;n(e.stucco,...Qs(l.s),-4.76,-4.54,-.4,h0+l.heightStart,h0+l.heightEnd),n(e.stucco,...Qs(l.s),-4.23,-4.07,-.4,h0+.15,h0+.38),n(e.stucco,rn,78.2,1.25,1.45,-.4,1.85),n(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+on(93,.6));for(const m of[83.5,90]){n(e.timberDark,m-.47,m+.47,1.2,1.26,0,1.89);for(let v=0;v<8;v++)n(e.timber,m-.45+v*.114,m-.344+v*.114,1.18,1.21,.02,1.86)}for(let m=0;m<24;m++){const v=l.door.s-.575+m*.048,g=b=>Math.sqrt(Math.max(0,b*b-(v+.024-l.door.s)**2));n(e.painted,v,v+.048,-4.55,-4.46,h0,h0+1.58+g(.58)),Math.abs(v+.024-l.door.s)<.46&&n(e.timberDark,v,v+.047,-4.47,-4.44,h0,h0+1.49+g(.46))}const i=nl(e,t);for(const m of dr.planters){const[v,g]=m.s;if(v<71||g>Sa)continue;const[b,w]=[...m.o].sort((k,A)=>k-A),y=k=>Math.max(on(k,b),on(k,w),on(k,.5))+m.height,z=[v,Pn,...Fs.slice().reverse(),g].filter(k=>k>=v&&k<=g);for(let k=1;k<z.length;k++){const A=z[k-1],P=z[k];n(e.painted,A,P,b,w,-.4,y(A),y(P));const S=Math.min(.055,(w-b)*.2);n(e.soil,A+.025,P-.025,b+S,w-S,-.38,y(A)+.006,y(P)+.006);const D=m.height>.3||m.id==="cervantes-alberto-corner-bed";D&&m.coping!=="brick"&&n(e.foliageCore,A+.008,P-.008,b+.074,w-.074,Math.min(y(A),y(P)),y(A)+.89,y(P)+.89);const U=Math.ceil((P-A)/.5);for(let F=0;F<U;F++){const te=(F+.5)/U,O=A+(P-A)*te,K=Ct(O,(b+w)/2,y(A)*(1-te)+y(P)*te);i.shrub(K,O,m.coping==="brick"?.36:D?1.16:.44,Math.min(.315,(w-b)*.4),D?0:1.25)}}m.coping==="brick"&&n(e.terracotta,v,g,b-.015,b+.135,y(v),y(v)+.038)}const h=Ga.seatPillar;n(e.stucco,...Qs(h.s),-1.8,-.95,-.4,h0+h.seatHeight),n(e.stucco,...Qs(h.s),-1.8,-1.37,h0+h.seatHeight,h0+h.pillarHeight),n(e.stucco,118.56,119.29,-1.8,-1.37,h0+h.pillarHeight,h0+h.crestHeight),n(e.painted,119.4,119.426,-1.753,-1.412,h0+.54,h0+1.28),n(e.coping,119.426,119.431,-1.723,-1.442,h0+.57,h0+1.25),n(e.ceramicBlue,118.82,119.03,-1.37,-1.346,h0+1.15,h0+1.36);const p=Ga.brickSteps;for(let m=0;m<p.risers;m++){const v=-.95-m*.28,g=h0+p.totalRise*(m+1)/p.risers;n(e.painted,...Qs(p.s),v-.28,v,-.4,g-.036);for(let b=0;b<6;b++){const w=p.s[0]+b*.126;n(e.terracotta,w,w+.124,v-.28,v+.015,g-.036,g)}}n(e.terracotta,...Qs(p.s),-2.18,-1.79,-.4,h0+p.totalRise);for(const[m,v]of a){const g=new Zt(v.build(),m);g.receiveShadow=!0,g.castShadow=m!==o,g.name="E1-"+m.name,s.add(g)}return s}function Qs(e){return[e[0],e[1]]}function il({x0:e,x1:o,z0:s,z1:a}){const t=new ss([[e,-a],[e,-s],[o,-s],[o,-a]].map(([r,n])=>new B0(r,n)));return t.holes.push(new gr([[71.7,-6],[130,-6],[130,3],[71.7,3]].map(([r,n])=>{const[f,d]=bo(r,n);return new B0(f,-d)}))),new Ti(t).rotateX(-Math.PI/2)}function cl(e){const o=new Wo;o.name="D2";const s=e0({key:"dali-asphalt",surface:`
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
}`}),a=new Map;function t(w){return a.has(w)||a.set(w,new Vt),a.get(w)}function r(w,y,z=Ss(w)){const[k,A]=Hs(w,y);return[k,z,A]}const n=[[-70,2],[-2,2],[...ks(...bo(2,-1.03))],[...ks(...bo(2,1.03))],[2,6.49],[44,6.49],[...ks(...rs(0,-1))],[...ks(...rs(0,1))],[...ks(...rs(0,3.6))],[51,2],[105,2]];for(let w=1;w<n.length;w++){const[y,z]=n[w-1],[k,A]=n[w];t(s).quadUV(r(y,-2.4),r(k,-2.4),r(k,A),r(y,z),[y,-2.4],[k,-2.4],[k,A],[y,z]),t(e.stucco).quad(r(y,z),r(k,A),r(k,A,0),r(y,z,0))}function f(w,y,z,k,A,P,S){const[D,U]=Hs((y+z)/2,(k+A)/2);t(w).obox(D,U,da.ax,da.az,z-y,A-k,P,S)}for(let w=-70;w<105;w++){const y=Ss(w);f(e.painted,w,w+1,-2.46,-2.19,0,y+.12),f(e.stucco,w,w+1,-2.65,-2.4,y+.1,y+.42),f(e.foliageCore,w,w+1,-3.8,-2.36+.035*Math.sin(w*2),y+.4,y+1.96+.05*Math.sin(w))}const d=Ee(2269),c=new w1(new Ho(1,1),e.foliageCore,352),l=new Ii;for(let w=0;w<16;w++){const y=-64+w*11+d()*3,z=6+d()*5;f(e.bark,y-.17,y+.17,-5.78,-5.44,0,z);for(let k=0;k<22;k++){const A=k*2.4,[P,S]=Hs(y+Math.min(2.4,k*.23)*Math.sin(A),-5.6+Math.min(2.4,k*.23)*Math.cos(A));l.position.set(P,z-1.6+d()*3.6,S),l.scale.set(1.1+d(),1.35+d()*1.7,1.1+d()),l.rotation.set(.22*d(),A,.33*d()),l.updateMatrix(),c.setMatrixAt(w*22+k,l.matrix)}}c.name="D2-west-screen",c.castShadow=c.receiveShadow=!0,o.add(c);for(const[w,y]of[[-160,-24],[50,180]])t(e.lawn).quad(r(w,-35,-.12),r(y,-35,-.12),r(y,48,-.12),r(w,48,-.12));for(const[w,y]of[[-70,-2],[51,105]])t(e.lawn).quad(r(w,2),r(y,2),r(y,6.5),r(w,6.5));for(const w of[-69,103])f(e.lawn,w-1,w+1,2,14,0,.78),f(e.foliageCore,w-1,w+1,2,14,.79,2.55);for(let w=2;w<44;w++){const y=Ss(w);if(f(e.painted,w,w+1,6.46,6.58,0,y+.1),w>=3&&w<40){const z=k=>Ss(k)-.23*Un((35.5-k)/16,0,1);Vo(t(e.lawn),[r(w,6.58,y+.04),r(w+1,6.58,Ss(w+1)+.04),r(w+1,9.1,z(w+1)),r(w,9.1,z(w))],0,0)}}for(const[w,y]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[z]=ks(w,y),k=6.78,A=Ss(z);f(e.stucco,z-.14,z+.14,k-.14,k+.14,A-.04,A+.052);const P=(S,D,U,F)=>f(S,z-D,z+D,k-D,k+D,A+U,A+F);P(e.ironBlack,.1,0,.29),P(e.ironBlack,.049,.27,2.65),P(e.ironBlack,.17,2.65,2.72),P(e.lanternPane,.135,2.72,3.09);for(const S of[-.14,.14])for(const D of[-.14,.14])f(e.ironBlack,z+S-.013,z+S+.013,k+D-.013,k+D+.013,A+2.72,A+3.09);P(e.ironBlack,.2,3.09,3.15),P(e.ironBlack,.13,3.15,3.2)}for(const w of[-1,1]){const y=(D,U,F)=>{const[te,O]=bo(D,U*w);return[te,F,O]},z=w<0?-2:2,k=y(2,1.08,.87),A=y(6.4,1.1,.94),P=r(z,6.49,.89),S=r(z,2,.87);if(w>0){const D=y(6.4,2.22,.938);Vo(t(e.lawn),[k,P,D,A],0,0)}else Vo(t(e.lawn),[S,k,A,P],0,0)}const[i,h]=xs,p=t(Vr());function m(w,y,z=Ar(w,y)){const[k,A]=rs(w,y);return[k,z,A]}const v=t(e.painted),g=t(Ur()),b=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let w=1;w<b.length;w++){const y=b[w-1],z=b[w],k=ua(y),A=ua(z);if(p.quadUV(m(k,y),m(A,z),m(h,z),m(h,y),[k,y],[A,z],[h,z],[h,y]),z<=3.6){const P=(S,D)=>m(S,D,.88-.001*S);g.quad(P(gn,y),P(gn,z),P(A,z),w===1?P(A,z):P(k,y))}for(const[P,S]of[[k-.1,A-.1],[h,h]]){const D=(U,F)=>m(U,F,.93);v.quad(D(P,y),D(S,z),D(S+.1,z),D(P+.1,y)),v.quad(m(P,y,0),m(S,z,0),D(S,z),D(P,y)),v.quad(D(P+.1,y),D(S+.1,z),m(S+.1,z,0),m(P+.1,y,0)),w===1&&v.quad(m(P,y,0),D(P,y),D(P+.1,y),m(P+.1,y,0)),w===b.length-1&&v.quad(D(S,z),m(S,z,0),m(S+.1,z,0),D(S+.1,z))}}Vo(t(e.lawn),[m(0,5.3,.41),m(0,10,.41),m(2.9,10,.41),m(2.9,5.3,.41)],0,0),Vo(t(e.lawn),[m(0,3.6,.83),m(0,5.3,.83),m(i-.1,5.3,.83),m(i-.1,3.6,.83)],0,0),t(e.stucco).quad(m(i,5.3),m(i,5.3,0),m(h,5.3,0),m(h,5.3)),g.quad(m(0,3.6,.88),m(0,3.6,0),m(i-.1,3.6,0),m(i-.1,3.6,.88)),g.quad(m(0,1,0),m(0,3.6,0),m(0,3.6,.88),m(0,1,.88));for(const[w,y]of a){const z=new Zt(y.build(),w);z.name="D2-"+w.name,z.receiveShadow=!0,z.castShadow=w!==s&&y!==p,o.add(z)}return o}function ll(e,o,s,a){const t=e.outline,r=t.length;function n(w,y){return t.map(([z,k],A)=>{const P=t[(A+r-1)%r],S=t[(A+1)%r],[D,U]=ws(z-w*Math.sign(S[1]-P[1]),k+w*Math.sign(S[0]-P[0]));return[D,y,U]})}const f=e.height,d=e.wall,c=f-.052,l=n(.012,0),i=n(.012,f-.04),h=n(0,f-.04),p=n(0,f),m=n(d,f),v=n(d,c);function g(w,y,z){for(let k=0;k<r;k++){const A=(k+1)%r;w.quad(y[k],z[k],z[A],y[A])}}g(o,l,i),g(s,i,h),g(s,h,p),g(s,p,m),g(o,m,v);function b(w,y,z){const k=y.map(A=>w.vertex(A,[0,z,0],A[0],A[2]));for(const[A,P,S]of ya.triangulateShape(y.map(([D,,U])=>new B0(D,U)),[]))w.tri(k[A],k[z>0?S:P],k[z>0?P:S])}return b(a,v,1),b(o,l,-1),c}function hl(e,o,s,a){const{width:t,bottom:r,height:n,projection:f,bars:d,mid:c,frame:l}=e;function i(v,g,b,w,y,z,k){const A=(P,S)=>{const[D,U]=Q(l,c+P,-S);return[D,k,U]};Vo(v,[A(g,y),A(g,w),A(b,w),A(b,y)],k-z)}const h=t/2,p=f,m=r+n;i(a,-h-.07,h+.07,0,p+.035,r-.055,r),i(o,-h,h,0,.038,r,m);for(const v of[-h,0,h])i(o,v-.025,v+.025,.038,.073,r,m);for(let v=r+.045;v<m-.05;v+=.088)for(const g of[-1,1]){const b=g*h/2;i(o,b-h/2+.028,b+h/2-.028,.038,.06,v,v+.078)}for(let v=0;v<d;v++){const g=-h+v*t/(d-1);i(s,g-.012,g+.012,p-.012,p+.012,r,m)}for(const v of[-1,1]){const g=v*h;i(s,g-.012,g+.012,p/2-.012,p/2+.012,r,m);for(const b of[r+.04,r+.48,m-.1])i(s,g-.016,g+.016,.065,p-.012,b,b+.03)}for(const v of[r+.04,r+.48,m-.1])i(s,-h-.025,h+.025,p+.012,p+.04,v,v+.03)}function fl(e,o){const s=new Wo;s.name="MP2";const a=new Map;function t(l){return a.has(l)||a.set(l,new Vt),a.get(l)}const r=new Vt,n=t("bark");function f(l,i,h,p,m,v,g){const b=new L(Math.cos(i),0,Math.sin(i)),w=new L(-b.z,0,b.x);r.seed=g;const y=(z,k)=>lo(l.clone().addScaledVector(b,h*z).addScaledVector(w,p*k).add(new L(0,m*z-v*z*z-.26*p*Math.abs(k),0)));for(const z of[-1,1])r.quad(y(0,0),y(.48,0),y(.48,z),y(0,z*.03)),r.quad(y(.48,0),y(1,0),y(1,z*.035),y(.48,z))}for(const l of Qi){const i=ll(l,t("stucco"),t("coping"),t("soilMound")),h=l.planting;for(let p=0,m=h.along[0];m<=h.along[1]+1e-6;m+=h.spacing,p++){const v=Ee(ms(l.id+"-"+p)),[g,b]=ws(m,h.across),w=new L(g,i-.009,b);if(h.kind==="mixed"&&p%2)for(let y=0;y<30;y++)f(w,y*2.4,.09+.16*v(),.012+.015*v(),.34+.37*v(),.075+.22*v(),.35+.35*v());else{const y=z1(v,o,(k,A,P,S,D)=>G0(n,k,A,P,S,D),f),z=h.scale*(l.id==="south-lane-right-far-bed"&&p===0?.42:.68);y.shrub(w,v()*6.28,h.scale*h.heightScale*(.93+.16*v()),z)}}}for(const l of Sr)hl(l,t("timberDark"),t("ironBlack"),t("terracotta"));const d=e0({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});d.side=To;function c(l,i,h){const p=new Zt(i.build(),h);p.name="MP2-"+l,p.castShadow=p.receiveShadow=!0,s.add(p)}c("leaves",r,d);for(const[l,i]of a)c(l,i,e[l]);return s.userData.dispose=()=>{s.removeFromParent();for(const l of s.children)l instanceof Zt&&l.geometry.dispose();d.dispose()},s}const l1=.026,Zr=46,Gs=Zr*l1/2;function dl(e,o){const s=document.createElement("canvas");s.width=1536,s.height=192;const a=s.getContext("2d");a.fillStyle="#151814",a.fillRect(0,0,1536,192),a.fillStyle="#fff4db",a.textAlign="center",a.font="156px serif";const t=new Ma(s);t.colorSpace=x1;const r=$n(t,new tt(.95,.94,.89),"W1-letters"),n=[],f=[],d=[];let c=13.21,l=0;for(const p of"CALLE DE MIGUEL"){if(p===" "){c-=.09;continue}a.fillText(p,(l+.5)*116,149,88),o("ironBlack",c-.04,c+.04,.97,.991,1.976,2.15);for(const[v,g]of[[0,1],[1,1],[0,0],[1,0]])n.push(...lo(Ct(c+(.5-v)*.079,.968,2.063+(g-.5)*.167))),f.push((l+v)*116/1536,g);const m=l*4;d.push(m,m+2,m+1,m+2,m+3,m+1),c-=.085,l++}const i=new qo;i.setAttribute("position",new I0(n,3)),i.setAttribute("uv",new I0(f,2)),i.setAttribute("aSeed",new I0(new Array(n.length/3).fill(0),1)),i.setIndex(d),i.computeVertexNormals(),r.side=To;const h=new Zt(i,r);h.name="W1-sign",h.receiveShadow=!0,e.add(h)}function ul(e,o,s,a){const t=s("ironBlack"),r=s("ironGreen");function n(c,l,i,h){const p=h/2;o("lanternPane",c-p*.82,c+p*.82,l-p*.82,l+p*.82,i,i+h*1.32);for(const v of[-1,1])for(const g of[-1,1]){const b=Ct(c+v*p*.78,l+g*p*.78,i),w=Ct(c+v*p,l+g*p,i+h*1.35);G0(t,b,w,.01),G0(t,w,Ct(c,l,i+h*1.87),.018)}o("ironBlack",c-p*.86,c+p*.86,l-p*.86,l+p*.86,i-.014,i+.014),o("ironBlack",c-p*1.15,c+p*1.15,l-p*1.15,l+p*1.15,i+h*1.31,i+h*1.36);const m=(v,g,b)=>lo(Ct(c+(v===0||v===3?-g:g),l+(v<2?-g:g),i+h*b));for(let v=0;v<4;v++){const g=(v+1)%4;t.quad(m(g,p*1.15,1.36),m(v,p*1.15,1.36),m(v,.018,1.86),m(g,.018,1.86))}G0(t,Ct(c,l,i+h*1.72),Ct(c,l,i+h*2.07),.035,.012)}function f(c,l,i,h,p){const m=c-i/2,v=c+i/2;o("painted",m-.055,v+.055,l-.19,l+.08,h-.19,h),o("terracotta",m-.05,v+.05,l-.205,l+.12,h,h+.032),o("painted",m-.07,v+.07,l-.18,l+.08,p,p+.085),o("painted",m-.105,v+.105,l-.21,l+.04,p+.085,p+.14);const g=Math.round(i/.109);for(let b=0;b<=g;b++){const w=m+b*i/g;o("ironGreen",w-.009,w+.009,l-.169,l-.15,h+.03,p)}for(const b of[h+.08,h+.48,h+.56,p-.55,p-.47,p-.04]){o("ironGreen",m-.012,v+.012,l-.178,l-.153,b,b+.021);for(const w of[m,v])o("ironGreen",w-.011,w+.011,l-.16,l+.06,b,b+.021)}}a.forEach(({s:c,face:l,width:i,sill:h,head:p},m)=>{if(m)for(const g of[-1,1]){const b=c+g*i*.25;o("timberBench",b-i*.245,b+i*.245,l+.077,l+.122,h,p);for(const w of[-1,1]){const y=b+w*(i*.25-.032);o("timberDark",y-.029,y+.029,l+.047,l+.079,h,p)}for(let w=h+.09;w<p-.05;w+=.055)o("timberDark",b-i*.25+.061,b+i*.25-.061,l+.064,l+.08,w,w+.043)}if(!m){o("timberBench",c-.405,c+.405,l+.092,l+.122,h,p),o("timber",c-.322,c+.322,l+.07,l+.092,h+.092,p-.1),o("timberBench",c-.295,c+.295,l+.062,l+.07,h+.123,p-.128);for(const b of[-1,1]){const w=c+b*.37;o("timberDark",w-.036,w+.036,l+.035,l+.1,h,p)}for(let b=0;b<48;b++){const w=c-.48+b*.02;o("painted",w,w+.02,l-.064,l+.014,h-.15-.045*Math.sin(Math.PI*(b%12)/12),h)}o("terracotta",c-.5,c+.5,l-.052,l+.119,h-.044,h+.011);for(const b of[-1,1]){const w=c+b*(i/2+.055);o("painted",w-.055,w+.055,l-.047,l+.02,h-.14,p+.043)}const g=[[c-Gs,p]];for(let b=0;b<Zr;b++){const w=b*l1-Gs,y=c+((b+1)*l1-Gs),z=2.59+.122*Math.cos(5.1*w);g.push([c+w,z],[y,z]),o("painted",c+w,y,.804,1.32,z-.006,z+.065),o("coping",c+w,y,.846,.99,z-.043,z-.005)}g.push([c+Gs,p]),r1(s("stucco"),Us,.985,1.26,g);return}o("stucco",c-i/2,c+i/2,l,l+.047,h,h+.49),o("stucco",c-i/2,c+i/2,l,l+.047,p-.23,p),o("terracotta",c-i/2,c+i/2,l-.02,l+.06,h+.49,h+.515),o("stucco",c-i/2-.035,c+i/2+.035,l-.148,l+.005,0,h-.19),o("painted",c-i/2-.05,c+i/2+.05,l-.175,l-.14,0,.756),f(c,l,i,h,p),o("timberDark",c-.48,c+.48,l-.011,l+.025,4.18,5.54),f(c,l,.96,4.18,5.54);const v=c+.99;o("ironBlack",v-.05,v+.05,l-.045,l+.02,2.42,2.86),G0(t,Ct(v,l,2.56),Ct(v,l-.45,2.56),.017);for(let g=0;g<22;g++){const b=w=>Ct(v,l-.22+.17*Math.cos(w),2.44+.12*Math.sin(w));G0(t,b(g*.237),b((g+1)*.237),.008)}for(const g of[.093,.303]){const b=w=>Ct(v,l-g+.072*Math.cos(w)*(1-w/10),2.485+.067*Math.sin(w)*(1-w/10));for(let w=0;w<20;w++)G0(t,b(.3*w),b(.3*(w+1)),.006)}n(v,l-.44,2.565,.225)}),dl(e,o);for(const[c,l,i]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",c,l,i-.032,i,3.52,3.6),o("stucco",c,l,i-.12,1.93,6.23,6.36),o("coping",c,l,i-.19,i-.12,6.29,6.36);const h=Math.ceil((l-c)/.166);for(let p=0;p<h;p++){const m=c+(p+.5)*(l-c)/h;G0(s("roof"),Ct(m,i-.2,6.39),Ct(m,1.95,6.54),.083,.071,10)}}G0(s("painted"),Ct(19.63,1.046,.59),Ct(19.63,1.046,6.28),.044);for(const c of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,c,c+.029),G0(r,Ct(19.63,1.046,c),Ct(19.63,1.046,c+.029),.05,.05,10);for(let c=0;c<30;c++){const l=-1.93+c*.031,i=2.02+.14*Math.sin(c*Math.PI/30);o("stucco",8.84,9.16,l,l+.031,1.97,i),o("painted",8.8,9.2,l,l+.031,i-.01,i+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),G0(r,Ct(9.58,-1.88,1.05),Ct(9.58,-1.88,3.58),.057,.034,10),G0(r,Ct(9.58,-1.88,1.05),Ct(9.58,-1.88,1.37),.14,.07,10),n(9.58,-1.88,3.57,.29);for(let c=0;c<=30;c++){const l=-.905+c*.0314;o("steel",10.046,10.152,l,l+.006,.577,.581)}for(let c=0;c<3;c++)for(let l=0;l<2;l++)o("ironBlack",10.11+c*.06,10.14+c*.06,-1.26+.11*l,-1.17+.11*l,.578,.581);function d(c,l,i,h,p,m){const v=(w,y)=>lo(Ct(w,y,an(w)+m)),g=[v(l,h),v(l,p),v(i,p),v(i,h)];s(c).quad(g[0],g[1],g[2],g[3]);const b=m<=.005?m+.001:m-.0049;for(let w=0;w<4;w++){const y=g[w],z=g[(w+1)%4];s(c).quad([y[0],y[1]-b,y[2]],[z[0],z[1]-b,z[2]],z,y)}}d("ironBlack",8.51,8.89,-.514,-.124,.003),d("pot",8.52,8.88,-.503,-.137,.005);for(let c=0;c<19;c++)d("terracotta",8.535+.018*c,8.539+.018*c,-.49,-.15,.006);d("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[c,l,i,h]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const p=l-h/2,m=l+h/2,v=c-i/2,g=c+i/2;if(d("ironBlack",v,g,p,m,.003),d(c<15?"coping":"ironGreen",v+.012,g-.012,p+.012,m-.012,.005),c>15){for(let b=p+.025;b<m-.018;b+=.016)d("ironBlack",v+.018,g-.018,b,b+.005,.0065);if(c<29)for(let b=v+.025;b<g-.018;b+=.022)d("ironBlack",b,b+.004,p+.018,m-.018,.0075);for(const b of[-.019,.019])d("ironBlack",c-.01,c+.01,l+b-.015,l+b+.015,.009)}else d("ironBlack",c-.013,c+.013,l-.011,l+.011,.007)}}const tr=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function pl(e,o){const s=new Wo;s.name="W1";const a=new Map;function t(m){return a.has(m)||a.set(m,new Vt),a.get(m)}const r=(m,v,g)=>{const[b,w]=m===ka?b1(v):bo(m,v);return[b,g,w]},n=(m,v,g,b,w,y,z)=>{if(m==="coping"){Vo(t(m),[r(v,b,z),r(v,w,z),r(g,w,z),r(g,b,z)],z-y);return}const[k,A]=bo((v+g)/2,(b+w)/2);y>0&&t(m).quad(r(v,b,y),r(g,b,y),r(g,w,y),r(v,w,y)),t(m).obox(k,A,Us.ax,Us.az,g-v,w-b,y,z)};function f(m,v,g,b=!0){const w=new Zt(v.build(),g);w.name=m,w.receiveShadow=!0,w.castShadow=b,s.add(w)}const d=new Vt;for(let m=1;m<hn.length;m++){const[v,g]=hn[m-1],[b,w]=hn[m],y=m===4?1.12:1.03;d.quad(r(v,-y,g),r(v,y,g),r(b,y,w),r(b,-y,w));for(const z of[-1,1]){if(z<0&&v===10.1)continue;const k=y*z,A=[r(v,k,0),r(b,k,0),r(b,k,w),r(v,k,g)];z<0&&A.reverse(),t("stucco").quad(A[0],A[1],A[2],A[3])}}const c=t("stucco");d.quad(r(10.1,-1.5,.57),r(10.1,-1.03,.57),r(11.5,-1.03,.57),r(11.5,-1.5,.57)),c.quad(r(11.5,-1.5,0),r(10.1,-1.5,0),r(10.1,-1.5,.57),r(11.5,-1.5,.57));function l(m,v,g,b){c.quad(r(m,v,0),r(m,g,0),r(m,g,b),r(m,v,b))}l(2,-1.03,1.03,.85),l(11.5,-1.12,-1.5,.57),l(11.5,1.03,1.12,.57),f("W1-paving",d,o,!1),n("stucco",6.4,10.09,1,1.1,0,.98),n("lawn",6.4,9.99,1.1,2.22,0,.938),n("painted",9.99,10.09,1.1,2.22,0,.98),n("stucco",6.4,9.12,-2.38,-1.01,0,1.05),n("stucco",9.12,10.1,-1.11,-1.01,0,1.055),n("stucco",10,10.1,-2.38,-1.11,0,1.055),n("lawn",9.12,10,-2.38,-1.11,0,1.018),n("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),n("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),n("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),n("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),n("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const m of[-1,1]){const v=m<0?-1.08:.99,g=v+.09,b=t("painted"),w=an(2)+.023,y=an(6.4)+.023;b.quad(r(2,v,w),r(2,g,w),r(6.4,g,y),r(6.4,v,y));for(const[z,k,A]of[[2,6.4,g],[6.4,2,v]])b.quad(r(z,A,0),r(k,A,0),r(k,A,an(k)+.023),r(z,A,an(z)+.023));b.quad(r(2,v,0),r(2,g,0),r(2,g,w),r(2,v,w)),b.quad(r(6.4,g,0),r(6.4,v,0),r(6.4,v,y),r(6.4,g,y))}n("ironBlack",10.045,10.155,-.91,.045,.565,.578),n("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),n("stucco",11.5,13.5,-2.11,-1.89,0,2.3),n("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const i=(m,v,g,b)=>({left:bo(m,v),right:bo(m,g),base:0,top:b});X1(t("painted"),[i(11.5,-.99,-.91,.707),i(24.95,-.99,-.91,.707),i(25.78,-.878,-.758,.8)]),X1(t("soil"),[i(11.5,-1.9,-.94,.69),i(24.95,-1.9,-.94,.69),i(25.78,-1.9,-.82,.69),i(29.65,-1.9,-.82,.69)]),n("painted",11.49,11.6,-1.89,-.99,0,.707),n("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),n("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),n("coping",11.49,11.75,.96,3.31,2.49,2.535),n("coping",11.75,13.652,.96,1.29,2.49,2.535),n("coping",14.848,15.42,.96,1.29,2.49,2.535);function h(m,v,g,b){const{s:w,face:y,width:z,sill:k,head:A}=tr[m],P=w-z/2,S=w+z/2,D=m===0?1.26:1.91;m===0?r1(t("stucco"),Us,y,D,[[v,0],[g,0],[g,b],[w+Gs,b],[w+Gs,A],[S,A],[S,k],[P,k],[P,A],[w-Gs,A],[w-Gs,b],[v,b]]):r1(t("stucco"),Us,y,D,[[v,0],[g,0],[g,b],[v,b]],[[[P,k],[S,k],[S,A],[P,A]]]),n("timberDark",P,S,y+.12,y+.18,k,A),m&&n("painted",v,g,y-.05,y,0,.81)}h(0,11.52,15.42,2.49),h(1,15.42,19.72,6.26),h(2,19.72,25.65,6.26),n("stucco",11.52,11.72,1.26,3.28,0,2.49);const p=new Zt(new So(.48,1.05,Ts.soil,20),e.soilMound);p.name="W1-Musa-bed",p.position.set(Ts.x,Ts.soil/2,Ts.z),p.receiveShadow=!0,s.add(p),ul(s,n,t,tr),s.userData.dispose=()=>{s.removeFromParent(),s.traverse(m=>{var v;m instanceof Zt&&(m.geometry.dispose(),(m.name.startsWith("banana-")||m.name==="W1-sign")&&((v=m.material.map)==null||v.dispose(),m.material.dispose()))})};for(const[m,v]of a)f("W1-"+m,v,e[m]);return s}const Ls=.051;function ml(e){const o=new Wo;o.name="Eva-steps",o.position.set(Do.ox,0,Do.oz),o.rotation.y=Math.atan2(-Do.az,Do.ax);const s=new Vt,a=new Vt,[t,r]=d0.across;d0.risers.forEach((d,c)=>{const l=d0.risers[c+1]??d0.end,i=.5*(c+1)/d0.risers.length,h=i-Ls;s.box(d,0,t,l,h,r),a.box(d,h,t,d+Ls,i,r),a.quad([d+Ls,h,t],[d+Ls,i,t],[l,i,t],[l,h,t]),a.quad([l,h,r],[l,i,r],[d+Ls,i,r],[d+Ls,h,r]),a.quad([l,h,t],[l,i,t],[l,i,r],[l,h,r])});function n(d,c,l){const i=(v,g)=>s.vertex([v,g,d],[0,0,l],v,g),h=i(0,0),p=i(c,0),m=i(c,.5*c/d0.end);s.tri(h,l>0?p:m,l>0?m:p)}n(-.64,d0.end,-1),n(t,d0.risers[0],1);for(const[d,c]of[[-1.05,-.64],[r,1.05]])s.quad([d0.end,0,d],[d0.end,0,c],[d0.end,.5,c],[d0.end,.5,d]);const f=e0({key:"eva-stone",surface:`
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
}`});for(const d of[new Zt(s.build(),e.painted),new Zt(a.build(),f)])d.name=d.material===f?"Eva-stone":"Eva-risers",d.castShadow=d.receiveShadow=!0,o.add(d);return o}const wa=Xa.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),vl="elena-south-lawn-west-wall",Rs=(e,o)=>b0(e,[o[0]-e[0],o[1]-e[1]]),fa=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function Ms(e){return(o,s,a,t,r,n,f)=>{const[d,c]=Q(e,(s+a)/2,(t+r)/2);o.obox(d,c,e.ax,e.az,Math.abs(a-s),Math.abs(r-t),n,f)}}function Ua(e,o,s,a){for(let t=1;t<o.length;t++){const r=o[t-1],n=o[t];Ms(Rs(r,n))(e,-.012,fa(r,n)+.012,-s/2,s/2,0,a)}}function Ba(e,o,s,a,t=!1,r=!1,n){const f=s/2,d=Math.min(.02,f*.68),c=o.map(([p,m])=>new B0(p,m)),l=[],i=(p,m,v=0)=>{const g=[];n!==void 0&&(v=Math.max(v,n-a));const b=(w,y,z,k)=>g.push(e.vertex([p.x-m.y*w,y>0?y+v:0,p.y+m.x*w],[-m.y*z,k,m.x*z],w,y));b(-f,0,-1,0);for(const w of[-1,1])for(let y=0;y<=5;y++){const z=(w<0?y:5-y)*Math.PI/10;b(w*(f-d+d*Math.cos(z)),a-d+d*Math.sin(z),w*Math.cos(z),Math.sin(z))}b(f,0,1,0),l.push(g)},h=c.length;c.forEach((p,m)=>{const v=p.clone().sub(c[(m+h-1)%h]).normalize(),g=c[(m+1)%h].clone().sub(p).normalize();if(!t&&(m===0||m===h-1)){if(i(p,m===0?g:v,r&&m===0?c0:0),r&&m===0){const k=mt(yt,p.x,p.y)[0],A=g.x*yt.ax+g.y*yt.az;i(p.clone().addScaledVector(g,(mo-k)/A),g,c0)}return}const b=Math.atan2(v.cross(g),v.dot(g));if(Math.abs(b)<.001){i(p,g);return}const w=f+.006,y=p.clone().addScaledVector(v,-w*Math.tan(Math.abs(b)/2)),z=y.clone().addScaledVector(new B0(-v.y,v.x),Math.sign(b)*w);for(let k=0;k<=10;k++){const A=b*k/10,P=y.clone().rotateAround(z,A),S=r&&m===1?c0*mt(yt,P.x,P.y)[0]/mo:0;i(P,new B0(Math.cos(v.angle()+A),Math.sin(v.angle()+A)),S)}}),t&&l.push(l[0]);for(let p=1;p<l.length;p++){const m=l[p-1],v=l[p];for(let g=1;g<m.length;g++)e.tri(m[g-1],m[g],v[g]),e.tri(m[g-1],v[g],v[g-1])}if(!t)for(const p of[l[0].slice().reverse(),l[l.length-1]]){const m=p.map(b=>e.pos.slice(b*3,b*3+3)),v=new L().subVectors(new L(...m[1]),new L(...m[0])).cross(new L().subVectors(new L(...m[m.length-1]),new L(...m[0]))).normalize(),g=m.map(b=>e.vertex(b,[v.x,v.y,v.z],0,b[1]));for(let b=2;b<g.length;b++)e.tri(g[0],g[b-1],g[b])}}function Jr(e){const o=T0.steps[0],s=.14,[a,t]=mt(e,...Q(yt,0,.85)),r=o.width/2+s/2,n=o.front+s/2;return{width:s,end:a,far:t,near:n,bend:r,shoulder:a-s,start:r+.15}}function gl(e){const{s:o,o:s}=gs.lamp,a=(r,n)=>Q(to,o+r,s+n),t=(r,n,f=16,d=[0,0])=>{const c=n.map(([i,h])=>Array.from({length:f},(p,m)=>{const v=.081+(i-2.802)*.045/.333,g=(m+.5)*2*Math.PI/f,b=f===4?Math.SQRT2:1,[w,y]=a(h*b*Math.cos(g)+d[0]*v,h*b*Math.sin(g)+d[1]*v);return[w,i,y]})),l=(i,h)=>r.horizontal(c[i].map(([p,,m])=>[p,m]),n[i][0],h);l(0,!1);for(let i=1;i<c.length;i++)for(let h=0;h<f;h++){const p=(h+1)%f;r.quad(c[i-1][h],c[i][h],c[i][p],c[i-1][p])}l(c.length-1,!0)};t(e.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),t(e.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),t(e.glass,[[2.802,.081],[3.135,.126]],4);for(const r of[-1,1])for(const n of[-1,1])t(e.ironB,[[2.797,.008],[3.14,.009]],4,[r,n]);t(e.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),t(e.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function wl(e,o,s,a,t){const r=new Vt;for(const Mt of wa)r.horizontal(Mt,.098);const n=new Zt(r.build(),o.lawn);n.name="elena-junction-lawns",n.receiveShadow=!0,s.add(n);const f=new Vt;for(const Mt of Xa.borders){const n0=Mt.id==="cervantes-elena-lawn-1-curb",g0=n0?[wa[0][3],...Mt.points]:Mt.points;Ba(f,g0,.106,.145,!1,n0)}const d=Xa.regions.find(Mt=>Mt.id==="cervantes-lawn-door-path");e.terra.horizontal(d.ring,.006);for(const Mt of Ds.planters)Ba(f,Mt.ring,Mt.wall,Mt.height,!0);const c=b0(T0.origin,T0.along),{width:l,far:i,near:h,bend:p,shoulder:m,start:v}=Jr(c),g=.235,b=(T0.bed.height-g)*mo/c0,w=[Q(yt,5.02,.85),Q(yt,b,.85),Q(c,m,i),Q(c,v,h),Q(c,p,h),Q(c,p,T0.steps[0].back)];Ba(f,w,l,g,!1,!0,T0.bed.height);const y=new Zt(f.build(),o.lawnLime);y.name="elena-lawn-lime",y.receiveShadow=y.castShadow=!0,s.add(y);const z=(Mt,n0,g0,Z0,a0)=>{const O0=Ms(Mt),A0=n0-g0/2,C0=n0+g0/2,io=Math.sign(a0);for(let Kt=0;Kt<10;Kt++){const V=A0+g0*Kt/10;O0(e.timberDark,V,V+g0/10-.004,a0,a0+io*.033,.07,Z0)}for(const Kt of[A0-.09,C0])O0(e.painted,Kt,Kt+.09,a0,a0+io*.085,0,Z0+.12);O0(e.painted,A0-.1,C0+.1,a0,a0+io*.12,Z0,Z0+.12),O0(e.terra,A0-.04,C0+.04,a0,a0+io*.2,0,.1),O0(e.ironB,C0-.17,C0-.08,a0+io*.03,a0+io*.094,1,1.046)};for(const Mt of Rn.walls.filter(n0=>n0.id.startsWith("elena-south-")))for(let n0=1;n0<Mt.points.length;n0++){const g0=Mt.points[n0-1],Z0=Mt.points[n0],a0=Rs(g0,Z0),O0=fa(g0,Z0),A0=Mt.thickness/2,C0=Ms(a0),io=Mt.id==="elena-south-mouth-patio-wall"&&n0===1,Kt=io?.765:0,V=io?.142:0;if(io&&C0(e.painted,0,O0,-A0,A0,0,V),C0(e.painted,Kt,O0,-A0,A0,V,Mt.height),C0(e.painted,Kt-.025,O0+.025,-A0-.03,A0+.03,Mt.height,Mt.height+.065),io){const ne=A0+.03;e.painted.horizontal([Q(a0,Kt-.025,-ne),Q(a0,O0+.025,-ne),Q(a0,O0+.025,ne),Q(a0,Kt-.025,ne)],Mt.height,!1)}for(const ne of Mt.doors){const[ue]=mt(a0,ne.at[0],ne.at[1]);ue>0&&ue<O0&&z(a0,ue,ne.width,ne.height,-A0)}for(const ne of gs.climbers.filter(ue=>ue.wall===Mt.id&&ue.segment===n0-1)){const ue=ne.side==="west"?1:-1;t.push({p:Q(a0,ne.from,ue*A0),q:Q(a0,ne.to,ue*A0),n:[ue*a0.cx,ue*a0.cz],top:ne.height+.24,base:ne.height*.46})}if(Mt.id===vl&&n0===1){const ne=gs.sign;[...ne.plaques].reverse().forEach((ue,xe)=>{const[_e,ve]=Q(a0,ne.from+ne.plaqueWidth/2+xe*(ne.plaqueWidth+ne.gap),-A0);a.push({x:_e,z:ve,y:ne.y,nx:-a0.cx,nz:-a0.cz,text:ue,w:ne.plaqueWidth,h:ne.plaqueHeight,darkTiles:!0})})}}for(const Mt of gs.facade){const n0=Ms(Rs(Mt.face[0],Mt.face[1]));for(const g0 of Mt.boxes)n0(e.painted,g0.along[0],g0.along[1],-g0.out[1],-g0.out[0],g0.y[0],g0.y[1])}const k=Ds.planters.find(Mt=>Mt.id==="elena-south-east-bed-mouth");e.coir.horizontal(k.ring,.108),gl(e);const{wall:A,pergola:P,steps:S}=Zo,[D,U]=A.points,F=Rs(D,U);Ua(e.painted,A.points,A.thickness,A.height),Ua(e.painted,A.points,A.thickness+.05,.14),z(F,A.door.along,A.door.width,A.door.height,A.thickness/2);const[te,O]=P.points,K=Rs(te,O),le=fa(te,O),me=Ms(K),we=P.depth/2,N=P.width/2;for(const Mt of[0,le])me(e.ironG,Mt-N/2,Mt+N/2,-.05,.05,0,P.height),me(e.ironG,Mt-N,Mt+N,-.08,.08,0,.18),me(e.painted,Mt-N,Mt+N,-we,we,P.height-.1,P.height+.04);const ie=new ss;ie.moveTo(-.1,0),ie.quadraticCurveTo(le/2,.36,le+.1,0),ie.lineTo(le+.1,.13),ie.quadraticCurveTo(le/2,.49,-.1,.13),ie.closePath();const pe=new us(ie,{depth:.094,bevelEnabled:!1,curveSegments:24});pe.rotateY(-Math.atan2(K.az,K.ax));for(const Mt of[-we,0,we-.094]){const n0=new Zt(pe,o.painted),[g0,Z0]=Q(K,0,Mt);n0.position.set(g0,P.height,Z0),n0.castShadow=n0.receiveShadow=!0,s.add(n0)}for(let Mt=0;Mt<=12;Mt++){const n0=Mt/12,g0=P.height+.105+.18*(1-(2*n0-1)**2);me(e.timberDark,n0*le-.022,n0*le+.022,-we-.06,we+.06,g0,g0+.05)}const je=nn.planter,Ye=h1;Ua(e.painted,[...Ye,Ye[0]],je.wall,je.height),e.coir.horizontal(Ye,je.height-.025);const qt=Ms(Hn);qt(e.painted,0,S.risers[0],-.41,.41,-.04,.005),S.risers.forEach((Mt,n0)=>{const g0=S.risers[n0+1]??S.end,Z0=ps*(n0+1)/S.count;qt(e.painted,Mt,g0,-.41,.41,0,Z0),qt(e.terra,Mt+.065,g0,-.39,.39,Z0,Z0+.004)});const Ze=Ms(Do),s0=ds.gatewayAlong,y0=ds.opening/2,v0=.51+ds.height;for(const Mt of[-1,1]){Ze(e.painted,s0-.15,s0+.15,Mt*y0,Mt*(y0+ds.pierWidth),0,v0);for(let n0=0;n0<=9;n0++){const g0=s0-.95+n0*.09;Ze(e.ironG,g0-.01,g0+.01,Mt*.816,Mt*.842,.54,v0-.08)}for(const n0 of[.54,.73,1.52,v0-.3,v0-.1])Ze(e.ironG,s0-.97,s0-.12,Mt*.807,Mt*.85,n0,n0+.03)}Ze(e.painted,s0-.15,s0+.15,-y0-ds.pierWidth,y0+ds.pierWidth,v0,v0+ds.headHeight),Ze(e.painted,s0-.2,s0+.2,-y0-.33,y0+.33,v0+ds.headHeight,v0+ds.headHeight+.07);const M0=nn.gateway,[_0,P0]=M0.points,W0=Rs(_0,P0),m0=Ms(W0),ho=Rs(nn.lane.from,nn.lane.to),j0=-mt(ho,..._0)[1]/(W0.ax*ho.cx+W0.az*ho.cz),[ro,Io]=M0.opening.map(Mt=>j0+Mt),H0=M0.pier;m0(e.painted,0,ro,-.125,.125,0,M0.height),m0(e.painted,Io,fa(_0,P0),-.125,.125,0,M0.height);for(const Mt of[ro-H0.width,Io])m0(e.painted,Mt,Mt+H0.width,-.37/2,H0.depth/2,0,H0.height);m0(e.painted,ro,Io,-.125,.125,M0.height,H0.height),m0(e.painted,ro-.46,Io+.46,-.23,.23,H0.height,H0.height+.1);for(let Mt=0;Mt<14;Mt++)m0(e.ironB,Io-.042,Io,.11+Mt*.106,.126+Mt*.106,.05,1.95);for(const Mt of[.05,.88,1.92])m0(e.ironB,Io-.046,Io,.11,1.51,Mt,Mt+.04)}const h1=[...nn.planter.ring,...Zo.cap.ring.slice(1,-1).reverse()],Qr=(is-.12-1.72)/(Qe-.05);function xl(e){const o=Qe+.3,s=Qe+pn+.12,a=Ks/2+.04;for(const{side:t,bays:r}of wn){const n=(f,d,c,l,i,h,p)=>{const[m,v]=Q(Re,(d+c)/2,t*(l+i)/2);f.obox(m,v,Re.ax,Re.az,c-d,i-l,h,p),h>0&&f.horizontal(f0(Re,d,c,t*l,t*i),h,!1)};for(const f of r)n(e.stucco,f-a-.005,f+a+.005,o-.005,s+.005,is-.005,5.8),n(e.stucco,f-a-.005,f+a+.005,s-.06,s+.005,0,is);if(n(e.stucco,.003,1.02,o-.005,Qe+1.005,is-.005,5.76),t>0){const f=(i,h,p,m,v)=>{const g=z=>[Q(Re,i-z,p-z),Q(Re,h+z,p-z),Q(Re,h+z,m+z),Q(Re,i-.012-z,m+z),Q(Re,i-.012-z,1.622),Q(Re,i-z,1.622)];let[b,w]=v[0],y=g(w);b>0&&e.painted.horizontal(y,b,!1);for(const[z,k]of v.slice(1)){const A=g(k);for(let P=0;P<y.length;P++){const S=(P+1)%y.length,[D,U]=y[P],[F,te]=y[S],[O,K]=A[S],[le,me]=A[P];e.painted.quad([F,b,te],[D,b,U],[le,z,me],[O,z,K])}b=z,y=A}e.painted.horizontal(y,b)};f(-.309,.035,Qe-.115,o+.018,[[0,0],[.89,0],[.898,.008],[.918,.008],[.936,-.007]]),f(-.321,.025,Qe-.086,o+.011,[[1.681,0],[1.689,0],[1.697,.011],[1.728,.011],[1.734,.005]]);const d=i=>{const h=Math.max(0,i)*Math.PI/56,p=Math.max(0,i-6)/10,m=-.308+.033*p,v=.018-.033*p,g=Qe-.07+.033*p,b=Qe+.076;return[[m,g],[v,g],[v,b],[m-.019,b],[m-.019,1.648],[m,1.648]].map(([w,y])=>{const[z,k]=Q(Re,w,y*Math.cos(h));return[z,i<0?.91:1.72+y*Qr*Math.sin(h),k]})};let c=d(-1);const l=(i,h)=>{const[p,m,v,g,b,w]=i;h?(e.painted.quad(p,m,v,w),e.painted.quad(w,v,g,b)):(e.painted.quad(w,v,m,p),e.painted.quad(b,g,v,w))};l(c,!0);for(let i=0;i<=16;i++){const h=d(i);for(let p=0;p<h.length;p++){const m=(p+1)%h.length;e.painted.quad(c[m],c[p],h[p],h[m])}c=h}l(c,!1);continue}n(e.painted,-.32,.035,Qe-.115,o+.018,0,.74),n(e.painted,-.33,.048,Qe-.126,o+.028,.74,.776)}}class Co{constructor(o,s,a=!0){$e(this,"mats",[]);$e(this,"cols",[]);this.geo=o,this.mat=s,this.cast=a}add(o,s){this.mats.push(o.clone()),this.cols.push(s.clone())}build(o){if(!this.mats.length)return null;const s=new w1(this.geo,this.mat,this.mats.length);for(let a=0;a<this.mats.length;a++)s.setMatrixAt(a,this.mats[a]),s.setColorAt(a,this.cols[a]);return s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0),s.castShadow=this.cast,s.receiveShadow=!0,s.name=o,s.computeBoundingSphere(),s}}function na(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],s=[],a=[],t=[];for(const[f,d]of o)s.push(f,d,-Math.abs(f)*.35),a.push(f/e+.5,d),t.push(0,0,1);const r=[];for(let f=1;f<o.length-1;f++)r.push(0,f,f+1);const n=new qo;return n.setAttribute("position",new I0(s,3)),n.setAttribute("normal",new I0(t,3)),n.setAttribute("uv",new I0(a,2)),n.setIndex(r),n.computeVertexNormals(),n}function Ha(e=.16,o=.5){const s=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],a=[],t=[];for(const[f,d]of s)a.push(f,d,-Math.abs(f)*o-d*d*.12),t.push(f/e+.5,d);const r=[];for(let f=1;f<s.length-1;f++)r.push(0,f,f+1);const n=new qo;return n.setAttribute("position",new I0(a,3)),n.setAttribute("uv",new I0(t,2)),n.setIndex(r),n.computeVertexNormals(),n}function Oa(e=3){const o=[],s=[],a=[];for(let r=0;r<e;r++){const n=r/e*Math.PI*2,f=o.length/3,d=[[0,0,0]];for(let c=0;c<=6;c++){const l=(c/6-.5)*1.6,i=1-Math.abs(l)*.3,h=n+l*.55;d.push([Math.cos(h)*i,Math.sin(h)*i,.25+Math.abs(l)*.1])}for(const c of d)o.push(c[0],c[2],c[1]),s.push(.5+c[0]*.5,.5+c[1]*.5);for(let c=1;c<d.length-1;c++)a.push(f,f+c,f+c+1)}const t=new qo;return t.setAttribute("position",new I0(o,3)),t.setAttribute("uv",new I0(s,2)),t.setIndex(a),t.computeVertexNormals(),t}function bl(e=22,o=.75){const s=[],a=[],t=[],n=s.length/3;s.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),a.push(.45,0,.55,0,.55,.3,.45,.3),t.push(n,n+1,n+2,n,n+2,n+3);for(let d=0;d<e;d++){const c=(d/(e-1)-.5)*Math.PI*.892,l=Math.sin(c),i=Math.cos(c),h=o*(.94+.06*Math.cos(8.4*d)-.08*Math.abs(l)),p=s.length/3,m=g=>-g*g*(.14+.04*Math.sin(4*d))*(.6+Math.abs(c)),v=4;for(let g=0;g<=v;g++){const b=g/v,w=b*h,y=[.002,.011,.025,.026,.002][g],z=l*w,k=.55+i*w,A=m(b)+Math.abs(l)*.05*b;s.push(z-i*y,k+l*y,A,z,k,A+y*.52,z+i*y,k-l*y,A-y*.15),a.push(0,b,.5,b,1,b)}for(let g=0;g<v;g++)for(let b=0;b<2;b++){const w=p+g*3+b;t.push(w,w+1,w+4,w,w+4,w+3)}}const f=new qo;return f.setAttribute("position",new I0(s,3)),f.setAttribute("uv",new I0(a,2)),f.setIndex(t),f.computeVertexNormals(),f}function yl(e=2.6,o=34){const s=[],a=[],t=[],r=c=>new L(0,e*(.42*Math.sin(c*Math.PI*.62)-.3*c*c),-c*e),n=c=>r(Math.min(1,c+.01)).sub(r(Math.max(0,c-.01))).normalize();{const l=s.length/3;for(let i=0;i<=14;i++){const h=i/14,p=r(h),m=.035*(1-h*.8);s.push(p.x-m,p.y+.01,p.z,p.x+m,p.y+.01,p.z),a.push(.45,h,.55,h)}for(let i=0;i<14;i++){const h=l+i*2;t.push(h,h+1,h+3,h,h+3,h+2)}}const f=new L(0,1,0);for(let c=0;c<o;c++){const l=.1+c/o*.88,i=r(l),h=n(l);for(const p of[-1,1]){const m=(.7*Math.sin(Math.min(1,l*1.05+.08)*Math.PI)+.14)*(.9+.2*((c*7+(p>0?3:0))%5)/5),v=new L(p*.78,.3-l*.35,0).addScaledVector(h,.5).normalize(),g=s.length/3,b=3;for(let w=0;w<=b;w++){const y=w/b,z=i.clone().addScaledVector(v,m*y).addScaledVector(f,-.22*m*y*y),k=.042*(1-y*.75);s.push(z.x-h.x*k,z.y-h.y*k,z.z-h.z*k,z.x+h.x*k,z.y+h.y*k+.004,z.z+h.z*k),a.push(0,y,1,y)}for(let w=0;w<b;w++){const y=g+w*2;t.push(y,y+1,y+3,y,y+3,y+2)}}}const d=new qo;return d.setAttribute("position",new I0(s,3)),d.setAttribute("uv",new I0(a,2)),d.setIndex(t),d.computeVertexNormals(),d}const Vs=new U0,jn=new vs,Ps=new Gi,Cn=new L,$s=new L;function Ke(e,o,s,a,t,r,n,f,d){Ps.set(t,r,n,"YXZ"),jn.setFromEuler(Ps),Cn.set(o,s,a),$s.set(f,f,f),Vs.compose(Cn,jn,$s),e.add(Vs,d)}function St(e,o=0){return o===1?new tt(u(e,.04,.075),u(e,.12,.2),u(e,.03,.055)):o===2?new tt(u(e,.09,.15),u(e,.18,.27),u(e,.045,.08)):new tt(u(e,.05,.11),u(e,.15,.27),u(e,.03,.065))}function Bo(e){return new tt(u(e,.55,.78),u(e,.015,.05),u(e,.2,.36))}function Ml(e,o,s,a,t=[]){var E1;const r=new Wo;r.name="foliage";const n=Ee(20261212),f=new Co(na(),e.leaves),d=new Co(na(.55),e.leaves),c=new Co(na(.7),e.leaves),l=new Co(Oa(3),e.bracts),i=new Co(Oa(5),e.bracts,!1),h=new Co(bl(),e.fronds),p=new Co(yl(),e.fronds),m=new Co(Ha(.16),e.fronds),v=new Co(Ha(.05,.2),e.leaves,!1),g=[],b=[],w=new Co(Oa(3),e.bracts,!1),y=new Co(na(.5),e.bark,!1),z=new Co(Ha(.035,.15),e.leaves,!0),k=Ee(4242),A=new Vt,P=[],S=[],D=[],U=[],F=[],te=[],O=Math.max(.3,s),K=(x,M,q,G,T,j,E,_,W=P)=>{const I=Math.hypot(G-x,T-M,j-q),R=new So(_,E,I,7,1,!0);R.translate(0,I/2,0);const J=new L(G-x,T-M,j-q).normalize();R.applyQuaternion(new vs().setFromUnitVectors(new L(0,1,0),J)),R.translate(x,M,q),W.push(R)},le=(x,M)=>.055*Math.sin(18*x.x+13*x.y+22*x.z+M),me=(x,M,q,G,T)=>{const j=new Ho(G,G>.3?2:1),E=j.getAttribute("position");for(let _=0;_<E.count;_++){const W=new L().fromBufferAttribute(E,_),I=1+le(W,x);E.setXYZ(_,W.x*I,W.y*I*T,W.z*I)}j.translate(x,M,q),g.push(j)},we=(x,M,q,G,T,j,E=f,_=.09,W,I=n)=>{me(x,M,q,G*.94,.85);const R=Math.round(T*O);for(let J=0;J<R;J++){const Z=I()*2-1,$=I()*Math.PI*2,X=G*(.79+.14*Math.cbrt(I())),C=Math.sqrt(1-Z*Z)*Math.cos($),Y=Math.sqrt(1-Z*Z)*Math.sin($),H=x+C*X,ee=M+Z*X*.85,se=q+Y*X;if(!(ee<.02))if(W&&I()<W.frac)Ke(W.sc,H,ee,se,I()*6,I()*6,I()*6,W.size*u(I,.7,1.3),W.col());else{const ae=Math.atan2(C,Y);Ke(E,H,ee,se,Math.acos(Math.max(-1,Math.min(1,Z)))+u(I,-.5,.5),ae+u(I,-.6,.6),u(I,-.6,.6),_*u(I,.75,1.25),St(I,j))}}};for(const x of t){const M=x.hall?fo([f.mats,f.cols,g]):void 0;we(x.x,x.y,x.z,x.r,Math.round(x.n*1.6),1,f,.092,x.flower==="red"?{col:()=>new tt(.72,u(n,.01,.05),.03),frac:.14,sc:i,size:.032}:void 0),M==null||M()}const N=Ee(2520),ie=x=>{const M=x<0,q=Ee(M?25202519:26902520),G=(Z,$,X)=>{const[C,Y]=Q(Re,8.25+Z,x+$);return new L(C,Oe+X,Y)},T=(Z,$,X)=>(K(Z.x,Z.y,Z.z,$.x,$.y,$.z,X,X*.58),$),j=[],E=M?[[-.105,-.271,1.18],[.13,-.2,.976],[-.126,-.1,1.248],[.15,.006,1.116],[-.093,.186,1.275],[.117,.275,.982],[-.142,.163,.81],[-.103,-.113,.769]]:[[.121,-.234,1.076],[-.125,-.262,.88],[.05,-.098,.822],[-.13,-.095,1.129],[.14,.044,1.165],[-.104,.15,1.198],[-.06,.296,1.187],[.084,.24,.866]];for(const[Z,$,X]of E){const C=G(.31*Z,.34*$,.425),Y=T(C,G(.59*Z,.59*$,.52+(X-.72)*.355),u(q,.014,.024)),H=T(Y,G(Z,$,X),.011);for(let ee=0;ee<7;ee++){const se=ee*2.4+q(),ae=u(q,-.11,.12),de=Y.clone().lerp(H,u(q,.1,.72)),ce=G(Z+.096*Math.cos(se),$+.135*Math.sin(se),Math.max(.709,X+ae));j.push([de,T(de,ce,.0045)])}}const _=new L,W=G(0,0,0);let I=j[0],R=0,J=0;for(let Z=0;Z<1450*O;Z++){const $=j[Math.floor(N()*j.length)],X=N(),C=N(),Y=u(N,-1.22,1.22),H=Z%9,ee=H<4;H===0&&(I=$,R=.48+.48*X,J=Math.atan2(I[1].x-W.x,I[1].z-W.z)+Y);const[se,ae]=ee?I:$;_.lerpVectors(se,ae,ee?R+.038*(C-.5):.15+.85*(.83*X+.17*C));const de=ee?J+H*1.72+.32*Y:Math.atan2(_.x-W.x,_.z-W.z)+Y,ce=Nt.smoothstep(_.y-Oe,M?.89:.84,M?1.32:1.142),he=ee?u(N,1.17,1.97)-.67*ce+.092*H:u(N,.58,2.68)-.32*ce,fe=St(N,1).multiplyScalar(u(N,.34,.69)+ce*.15);ee&&fe.multiplyScalar(.93+.27*ce),fe.r*=1.36+.49*ce,fe.b*=.91;const ge=(.575-Math.hypot(_.x-W.x,_.z-W.z))/1.094;Ke(f,_.x,_.y,_.z,he,de,u(N,-1.19,1.19),Math.min(ee?u(N,.117,.179):u(N,.155,.193),ge,(_.y-Oe-.503)/1.094),fe)}};ie(-1),ie(1);const pe=(x,M,q,G,T,j,E,_)=>{const W=Oe+(G+q)/2,[I,R]=Q(Re,x,M),J=Oe+q+.04;K(I,Oe+.28,R,I,J,R,.029,.019);for(const H of[-1,1]){const[ee,se]=Q(Re,x+T*H*.45,M+j*H*.4);K(I,J,R,ee,W,se,.017,.007)}const Z=new Ho(1,4),$=Z.getAttribute("position"),X=H=>Math.sign(H)*Math.pow(Math.abs(H),.51);for(let H=0;H<$.count;H++){const ee=$.getX(H),se=$.getY(H),ae=$.getZ(H),ce=1+.047*Math.sin(ee*7+se*6+ae*5+x*M),[he,fe]=Q(Re,x+X(ee)*T*ce,M+E*se+X(ae)*j*ce*(.94+.1*se));$.setXYZ(H,he,W+(X(se)*ce+E*ae*2)*(G-q)/2,fe)}Z.computeVertexNormals(),g.push(Z);const C=new L,Y=new L;for(let H=0;H<_*O;H++){const ee=Math.floor(N()*$.count/3)*3;C.fromBufferAttribute($,ee).lerp(Y.fromBufferAttribute($,ee+1),N()),C.lerp(Y.fromBufferAttribute($,ee+2),N()**2);const se=Math.atan2(C.x-I,C.z-R)+u(N,-.85,.85),ae=Math.PI/2-(C.y-W)*1.8+u(N,-.7,.7),de=Nt.smoothstep((C.y-W)/(G-q),.11,.46),ce=St(N,1).multiplyScalar(u(N,.55,1.22)+(C.y-W)*.45);ce.multiply(new tt(.71+1.85*de,.77+1.21*de,.78+.24*de)),Ke(f,C.x,C.y,C.z,ae,se,N()*6.28,u(N,.055,H%9===0?.19:.12),ce)}};pe(9.55,-.91,.34,1.22,.72,.31,-.02,1300),pe(10.08,.92,.35,1.37,.73,.37,.02,1550),pe(11.15,-.93,.35,1.36,.73,.3,.015,1300),pe(11.55,.94,.35,1.48,.68,.36,-.03,1500);const je=Ee(2202),[Ye,qt]=Q(Re,9.66,-.94),Ze=Oe+1.99,[s0,y0]=Q(Re,9.636,-.93);K(s0,Oe+.28,y0,Ye,Ze,qt,.055,.034);const v0=new wr(1,1,1,9),M0=v0.getAttribute("position");for(let x=0;x<M0.count;x++){const M=Math.floor(x/2)/9;M0.setXYZ(x,M0.getX(x)*.043*(1-M**3),.26*M-1.06*M*M,.45*(1-(1-M)**2))}v0.computeVertexNormals();const _0=new Co(v0,e.fronds),P0=Ee(2519);for(let x=0;x<86;x++){const M=x%5===0,q=M?u(P0,-1.65,-1.16):u(P0,-.41,.18),G=x*2.4,T=u(P0,-.42,.42),j=M?u(P0,.39,.69):u(P0,.7,1.14),_=-(Re.cx*Math.sin(G)+Re.cz*Math.cos(G))*(.45*Math.cos(q)-.8*Math.sin(q)),W=(q0.hw-.97)/Math.max(.01,_);Ke(_0,Ye,Ze,qt,q,G,T,Math.min(j,W),St(P0,2).multiplyScalar(u(P0,.32,1.02)))}for(let x=0;x<290;x++)je();for(const x of[-1,1]){const[M,q]=Q(Re,x<0?11.15:11.55,x*.94),G=Oe+2.44;K(M,Oe+.25,q,M,G,q,.046,.025);for(let T=0;T<8;T++){const j=T===0,E=u(je,10,12.8),_=x*u(je,.23,1),W=u(je,3.24,3.61),[I,R]=j?Q(Re,x<0?10.48:11.06,x<0?-.17:.09):Q(Re,E,_),J=j?x<0?3.5:3.38:W;K(M,G,q,I,J,R,.021,.006),we(I,J,R,u(je,.24,.43),240,2,f,.12,{col:()=>Bo(je),frac:.027,sc:l,size:.054},je)}}const W0=Ee(2521);for(const x of[-1,1]){const[M,q]=Q(Re,x<0?11.15:11.55,x*.94),[G,T]=Q(Re,x<0?10.35:10.83,x*.17),j=Oe+2.75;K(M,Oe+2.44,q,G,j,T,.018,.009);for(let E=0;E<7;E++){const _=.22+.13*E,W=[M+(G-M)*_,j-.31*(1-_),q+(T-q)*_],I=x<0?10.5:11,[R,J]=Q(Re,I+u(W0,-.32,.32),x*(.64-.79*_+u(W0,-.14,.14))),Z=u(W0,2.82,3.13);K(...W,R,Z,J,.008,.002);for(let $=0;$<56*O;$++){const X=u(W0,.18,1);Ke(f,W[0]+X*(R-W[0]),W[1]+X*(Z-W[1]),W[2]+X*(J-W[2]),u(W0,.3,2.95),$*2.4,W0()*6.28,u(W0,.068,.145),St(W0,2).multiplyScalar(u(W0,.7,1.65)))}}}for(const x of[-1,1]){const M=no.a0+(x<0?1.7:1.1),[q,G]=Q(Re,M,x*(no.path+.14)),T=Oe+.49;K(q,Oe,G,q,T,G,.032,.019);for(let j=0;j<5;j++){const[E,_]=Q(Re,M+u(je,-.35,.35),x*u(je,.5,1.02)),W=T+u(je,.08,x<0?.86:.49);K(q,T,G,E,W,_,.014,.005),we(E,W,_,u(je,.18,.32),118,2,f,.115,void 0,je)}}const m0=Ee(3164),{from:ho,to:j0}=ao.lane,ro=b0(j0,[j0[0]-ho[0],j0[1]-ho[1]]),Io=[[1.98,1.54,.815,.48],[2.43,1.53,1.196,.53],[2.85,1.48,.866,.47],[3.47,1.53,1.157,.56],[4.05,1.47,.782,.46],[4.63,1.52,.916,.49],[5.21,1.49,.765,.45]],H0=(x,M,q)=>{const[G,T]=Q(ro,-x,M);K(G,.359,T,G,q,T,.056,.039);const j=new Di(.039,7,-Math.PI/2);return P.push(j.rotateX(-Math.PI/2).translate(G,q,T)),new L(G,q,T)},Mt=[];for(const[x,[M,q,G,T]]of Io.entries()){const j=H0(M,q,G+u(m0,-.04,.04)),{x:E,y:_,z:W}=j,I=x===1||x===3;I&&Mt.push(j);for(let R=0;R<19;R++){const J=.08+.081*R+u(m0,-.12,.12),Z=T*u(m0,.74,1.03)*(I?1-.195*Math.sin(J)**2:1),$=St(m0,2).multiplyScalar((I?.535:.445)-R*.011);$.r*=1.28,$.b*=1.21,!(!I&&R>=13)&&Ke(h,E,_,W,-J,2.4*R+x,.53*Math.sin(3*x+R),Z,$)}}const n0=Ee(28002967),g0=(x,M,q,G,T)=>{const j=n0()*Math.PI*2;for(let E=0;E<M;E++){const _=E/(M-1),W=q+G*_+u(n0,-.13,.13),I=j+2.4*E+u(n0,-.24,.24),R=u(n0,-.64,.64),J=T*u(n0,.78,1),Z=St(n0,2).multiplyScalar(u(n0,.218,.381));Z.r*=1.17+.43*_,Z.b*=1.22,Ke(h,x.x,x.y,x.z,-W,I,R,J,Z)}};for(const x of Mt)g0(x,15,1.53,1.12,.471);g0(H0(1.424,1.454,.836),16,.27,1.93,.442),g0(H0(1.476,1.876,.923),16,.15,2.04,.475),g0(H0(1.421,2.329,.769),16,.2,1.77,.397);const Z0=2*ga.length*3*32;for(let x=0;x<Z0*5;x++)m0();const a0=new Float32Array(m.geo.getAttribute("position").count);m.geo.setAttribute("aSeed",new Za(a0.fill(Z0),1));const O0=q1.trees[0],[A0,C0]=O0.point,io=fo([f.mats,f.cols,g]);we(A0,1.65,C0,.65,820,1,f,.08),io(),F.push({x:A0,z:C0,r:.14});const Kt=(x=!1)=>fo([...[f,d,c,l,i,h,p,m,v,w,y,z].flatMap(M=>[M.mats,M.cols]),...x?[]:[F,te],g,b,P,D,U,A.idx]),V=b0(T0.origin,T0.along),ne=o.beds;let ue,xe=!1,_e=!1,ve=!1;for(let x=0;x<ne.length;x++){const M=ne[x];if(M.width<.3)continue;const[q,G]=mt(to,M.x,M.z),T=q>.7&&q<2.2&&G<0&&G>-1.55,[j,E]=mt(Re,M.x,M.z),_=M.lane==="elena-north"&&Math.abs(j+2.86)<.12&&Math.abs(E)<2.42,[W,I]=mt(V,M.x,M.z),R=M.lane==="cervantes"&&Math.abs(W-.72)<.1&&Math.abs(I+.6)<.1,J=M.lane==="cervantes"&&Math.abs(W+1.08)<.1&&Math.abs(I+.6)<.1,Z=Math.abs(G+1.643)<.04,$=M.lane==="cervantes"&&Math.abs(q-1.44)<.04&&(Z||Math.abs(G+2.243)<.04),[X,C]=mt(yt,M.x,M.z),Y=M.lane==="cervantes"&&X>-7.91&&X<-4.59&&Math.abs(C-1.397)<.01;Y&&(xe=!0);const H=M.lane==="cervantes"&&X>-7.31&&X<-3.98&&Math.abs(C+1.403)<.01;H&&(_e=!0);const ee=M.lane==="cervantes"&&X>-8.51&&X<-7.85&&Math.abs(C+1.404)<.01;ee&&(ve=!0);const se=Y||H||ee?fo([g,f.mats,f.cols,c.mats,c.cols,i.mats,i.cols,m.mats,m.cols,z.mats,z.cols]):$?fo([g,f.mats,f.cols,i.mats,i.cols]):R||J?fo([g,b,f.mats,f.cols,i.mats,i.cols]):_?Kt(!0):M.lane==="cervantes"&&(T||Ja(M.x,M.z))?Kt():void 0,de=M.lane==="cervantes"&&Math.abs(I+.6)<.1&&W>-1.8&&W<-1.4?fo([g,b,f.mats,f.cols,i.mats,i.cols]):void 0,ce=ne[x-1];ce&&ce.lane===M.lane&&Math.hypot(ce.x-M.x,ce.z-M.z)<.9;const he=Math.floor(M.s/6.5)+(M.nx>0?100:0),fe=Ee(he*7919+M.lane.length*31)(),ge=M.width,Ie=M.lane==="elena-north"&&M.nx<0&&M.s>28&&M.s<30,Je=f.mats.length,Le=i.mats.length,bt=m.mats.length,ct=Ie?fo([g,f.mats,f.cols,i.mats,i.cols,m.mats,m.cols]):void 0,jt=M.lane==="elena-north"&&M.nx<0&&M.s>33.2&&M.s<37.3?fo([g,f.mats,f.cols]):void 0;let At=0,r0=0,o0=0;{const lt=Math.min(.42,ge*.55),gt=[new tt(.85,.8,.72),new tt(.75,.22,.42),new tt(.45,.3,.75),new tt(.9,.55,.08)][Math.floor(Ee(he*31+7)()*4)];ge>.8&&x%3===1&&we(M.x,.45,M.z,Math.min(.5,ge*.4),180,0,f,.08);const ht=M.lane==="elena-north"&&Math.abs(j)<.05&&Math.abs(E+1.92)<.025,[_t,Lt]=ht?Q(Re,-.12,-2.46):[M.x,M.z];we(_t,.18,Lt,lt,150,0,f,.07,{col:()=>gt.clone().multiplyScalar(u(n,.8,1.1)),frac:.16,sc:i,size:.026}),M.lane==="cervantes"&&Math.abs(X+3.399)<.01&&Math.abs(C+1.402)<.01&&(ue=g[g.length-1])}{const lt=M.lane==="garden"?Oe:0,gt=-M.nz,ht=M.nx;if(x%2===0&&ge>.35){const Lt=new Dn(1,12,6,0,Math.PI*2,0,Math.PI/2);Lt.scale(Math.min(.6,ge*.6),.2+.06*k(),.45),Lt.rotateY(Math.atan2(M.nx,M.nz)),Lt.translate(M.x,lt+.08,M.z),b.push(Lt);const Ht=Ee(x*977+he)();if(Ht<.5){const It=Math.min(.62,ge*.5)*u(k,.85,1.15);we(M.x,lt+.14+It*.75,M.z,It,560,0,f,.095,k()<.35?{col:()=>new tt(.9,.86,.8),frac:.06,sc:i,size:.02}:void 0,k),Ie&&Math.abs(M.s-29.25)<.1&&(o0=4*Math.round(560*Math.sqrt(O)))}else if(Ht<.72){At=i.mats.length;const It=Ht>.56,wt=Math.round(120*O);for(let Ut=0;Ut<wt;Ut++){const Ot=k()*Math.PI*2,i0=Math.sqrt(k())*Math.min(.32,ge*.4),xt=M.x+Math.cos(Ot)*i0,Gt=M.z+Math.sin(Ot)*i0,Jt=u(k,.5,.9)*(1-i0*.8),Et=new tt(u(k,.12,.2),u(k,.2,.28),u(k,.12,.18));Ke(z,xt,lt+.1,Gt,u(k,-.35,.35)+(i0>.2?.2:0),k()*6.3,u(k,-.3,.3),Jt,Et),It&&k()<.45&&Ke(i,xt+u(k,-.03,.03),lt+.1+Jt*.95,Gt+u(k,-.03,.03),k()*6,k()*6,k()*6,.022,new tt(u(k,.32,.42),u(k,.2,.26),u(k,.62,.78)))}r0=i.mats.length}else{for(let wt=0;wt<16;wt++){const Ut=wt/16*Math.PI*2+k()*.3,Ot=wt<5?u(k,.15,.4):u(k,.6,1.15),i0=new tt(u(k,.17,.22),u(k,.26,.32),u(k,.22,.27));Ke(m,M.x,lt+.16,M.z,-Ot,Ut,0,u(k,.75,1),i0)}F.push({x:M.x,z:M.z,r:.3})}}const _t=Math.round(u(k,2,6)*O);for(let Lt=0;Lt<_t;Lt++){const Ht=ge/2+.16+Math.pow(k(),2)*.4,It=u(k,-.35,.35),wt=M.x-M.nx*Ht+gt*It,Ut=M.z-M.nz*Ht+ht*It;k()<.7?Ke(w,wt,lt+.004,Ut,-Math.PI/2+u(k,-.2,.2),k()*6.3,0,u(k,.025,.04),Bo(k)):Ke(y,wt,lt+.006,Ut,-Math.PI/2+u(k,-.25,.25),k()*6.3,0,u(k,.05,.08),new tt(u(k,.45,.6),u(k,.3,.4),u(k,.12,.18)))}}if(fe<.2){const lt=.75+.35*Ee(he*13)(),gt=new zo(.62,lt,Math.min(ge,.95)*.9);gt.lookAt(new L(M.nx,0,M.nz)),gt.translate(M.x,lt/2,M.z),g.push(gt);const ht=340;for(let _t=0;_t<ht*O;_t++){const Lt=n(),Ht=u(n,-.3,.3),It=Math.min(ge,.95)*.45,wt=Lt<.35?u(n,-It,It):(Lt<.7?-1:1)*(It-.002),Ut=M.x-M.nz*Ht+M.nx*wt,Ot=M.z+M.nx*Ht+M.nz*wt,i0=Lt<.35?lt-.002:u(n,.05,lt);Ke(d,Ut,i0,Ot,u(n,-1.5,1.5),n()*6.3,u(n,-1,1),.065*u(n,.8,1.2),St(n,1))}}else if(fe<.62){if(x%2===0){const lt=Math.min(.55,ge*.55),gt=fe<.52;we(M.x,lt*.95,M.z,lt,160,0,f,.07,gt?{col:()=>new tt(u(n,.3,.4),u(n,.45,.55),u(n,.75,.9)),frac:.22,sc:i,size:.018}:{col:()=>new tt(.75,u(n,.02,.06),.04),frac:.08,sc:i,size:.025})}}else if(fe<.8){if(x%2===0){const lt=Math.round(16*O);for(let gt=0;gt<lt;gt++){const ht=n()*Math.PI*2,_t=u(n,.3,1.1);Ke(c,M.x+u(n,-.2,.2),u(n,.05,.3),M.z+u(n,-.2,.2),-_t,ht,0,u(n,.22,.38),St(n,0))}}}else if(fe<.88&&x%6===0&&ge>.6){for(let lt=0;lt<3;lt++){const gt=lt/3*Math.PI*2+n(),ht=u(n,.38,.5);we(M.x+Math.cos(gt)*.22,ht*.95+u(n,0,.25),M.z+Math.sin(gt)*.22,ht,200,0,f,.075,{col:()=>new tt(.9,.86,.78),frac:.05,sc:i,size:.02})}F.push({x:M.x,z:M.z,r:.35})}else we(M.x,.18,M.z,.3,90,0,f,.07);if(jt){const lt=f.mats.length-Je;jt();const gt=24552800+Math.round(M.s*100),ht=Ee(gt),_t=Ee(gt+1),Lt=(xt,Gt,Jt)=>new L(M.x+M.nz*xt+M.nx*(Gt-1.45),Jt,M.z-M.nx*xt+M.nz*(Gt-1.45)),Ht=(xt,Gt,Jt,Et)=>(K(xt.x,xt.y,xt.z,Gt.x,Gt.y,Gt.z,Jt,Et),Gt),It=Ht(Lt(u(ht,-.13,.13),1.27,.361),Lt(-.01,1.25,u(ht,.43,.483)),.013,.009),wt=[],Ut=M.s>35&&M.s<35.5?.62:.376;for(let xt=0;xt<6;xt++){const Gt=Ut*((xt+ht())/3-1),Jt=u(ht,1.072,1.33),Et=Ht(It,Lt(.59*Gt,Jt,u(ht,.474,.612)),.008,.005);for(let kt=0;kt<3;kt++){const l0=u(ht,1.071,1.21)+.116*kt,w0=.719+.074*Math.sin(4*(M.s+Gt))+.038*kt-(xt%3===0&&!kt?.147:0),N0=Lt(Gt+u(ht,-.106,.106),l0,w0+u(ht,-.08,.074));wt.push([Et,Ht(Et,N0,.005,.0018)])}}const Ot=new L,i0=xt=>{const[Gt,Jt]=wt[xt%wt.length];Ot.lerpVectors(Gt,Jt,u(_t,.13,1));const Et=St(_t,Ot.y>.715?2:1).multiplyScalar(u(_t,.24,.48));return Et.r*=1.43,Et};for(let xt=0;xt<lt;xt++){const Gt=i0(xt);Ke(f,Ot.x,Ot.y,Ot.z,u(_t,.48,2.48),xt*2.4,u(_t,-.87,.87),u(_t,.093,.159),Gt)}for(let xt=Le;xt<i.mats.length;xt++)xt>=At&&xt<r0||(i.cols[xt]=i0(xt-Le),i.mats[xt].setPosition(Ot))}if(ct){const lt=f.mats.length-Je,gt=i.mats.length-Le,ht=m.mats.length-bt;ct();const _t=2461+Math.round(M.s*100),Lt=Ee(_t),Ht=Ee(_t+3172),It=(Et,kt,l0)=>new L(M.x+M.nz*Et+M.nx*(kt-1.45),l0,M.z-M.nx*Et+M.nz*(kt-1.45)),wt=(Et,kt,l0,w0)=>(K(Et.x,Et.y,Et.z,kt.x,kt.y,kt.z,l0,w0),kt),Ut=o0?.614:M.s>29?.53:M.s<28.4?.668:.441,Ot=It(0,1.275,0),i0=wt(Ot,It(.018,1.275,Ut*.46),.023,.015),xt=[],Gt=o0?8:4;for(let Et=0;Et<Gt;Et++){const kt=Et*2.4+.5,l0=o0&&Et===1,w0=o0?-.196:M.s<28.4?-.137:0,N0=wt(i0,It(l0?-.455:w0+.202*Math.cos(kt),1.234+.095*Math.sin(kt),l0?.355:Ut*u(Lt,.69,.89)),.011,.006);for(let Y0=0;Y0<(o0?5:4);Y0++){const eo=kt+u(Lt,-1.08,1.08),uo=l0?u(Lt,.261,.408):Y0===0?u(Lt,.26,.345):Ut*u(Lt,.79,1.04),yo=l0?-.56-Y0*.114:w0+u(Lt,.284,.429)*Math.cos(eo),bn=1.221+u(Lt,.111,.151)*Math.sin(eo),Yn=l0&&Y0>=3?1.319:bn,fs=o0&&!l0&&!Y0?It(-.425+.069*Et,1.061+.019*Math.sin(eo),uo-.092):It(yo,Yn,uo);xt.push([N0,wt(N0,fs,.004,.0015)])}}const Jt=new L;for(const[Et,kt]of[[f,lt],[d,o0],[i,gt]])for(let l0=0;l0<kt;l0++){const[w0,N0]=xt[l0%xt.length],Y0=Et===i;Jt.lerpVectors(w0,N0,u(Ht,Y0?.85:.14,1));const uo=(Jt.y>Ut*.82&&Ht()<.13?new tt(.249,.259,.069):new tt(.072,.096,.039)).multiplyScalar(u(Ht,.57,1.55)),yo=Y0?.021:o0?u(Ht,.066,.11):u(Ht,.082,.136);Ke(Et,Jt.x,Jt.y,Jt.z,u(Ht,.34,2.22),l0*2.4,u(Ht,-.93,.93),yo,uo)}for(let Et=0;Et<ht;Et++){const kt=new tt(.115,.154,.044).multiplyScalar(u(Ht,.78,1.43));Ke(m,Ot.x,.198,Ot.z,-u(Ht,.27,.94),Et*2.4,0,u(Ht,.165,.238),kt)}}if(de){de();const lt=Ee(25392463),gt=Ee(24632539),ht=(i0,xt,Gt)=>{const[Jt,Et]=Q(V,i0,xt);return new L(Jt,Gt,Et)},_t=new zo(2,2,2,12,9,6).toNonIndexed(),Lt=_t.getAttribute("position"),Ht=new L,It=new L;for(let i0=0;i0<Lt.count;i0++){Ht.fromBufferAttribute(Lt,i0),It.copy(Ht).clampScalar(-.73,.73),Ht.sub(It).setLength(.27).add(It);const{x:xt,y:Gt,z:Jt}=Ht,kt=.356+(1.125-.071*xt+.029*Math.sin(6*xt+2*Jt)+.015*Math.sin(13*xt-4*Jt)-.356)*(.5+.5*Gt),l0=Nt.smoothstep(kt,.51,.67),w0=-.872+.153*Jt+l0*(.061*Jt-.055+.013*Math.sin(8*xt+5*Gt)),N0=ht(-2.074+.49*xt+.008*Math.sin(5*Gt+3*Jt),w0,kt);Lt.setXYZ(i0,N0.x,N0.y,N0.z)}_t.computeVertexNormals(),g.push(_t);const wt=new jo,Ut=new L,Ot=new L;for(let i0=0;i0<Lt.count;i0+=3){wt.setFromAttributeAndIndices(Lt,i0,i0+1,i0+2).getNormal(Ut);const Gt=-(Ut.x*V.cx+Ut.z*V.cz)<-.65?530:2450,Jt=Math.floor(wt.getArea()*Gt*Math.sqrt(O)+lt());for(let Et=0;Et<Jt;Et++){if(Ot.lerpVectors(wt.a,wt.b,lt()).lerp(wt.c,1-Math.sqrt(lt())),Ot.y<.54)continue;const kt=St(lt,1).multiplyScalar(u(lt,.78,1.52)+.43*Ut.y);kt.r*=1.45,kt.b*=.78;const l0=u(lt,.038,.067)*Nt.smoothstep(Ot.y,.53,.613);Ke(d,Ot.x,Ot.y,Ot.z,u(lt,.25,2.7),lt()*6.28,lt()*6.28,l0,kt)}}for(const i0 of[-1.76,-1.974,-2.21,-2.406]){const xt=ht(i0,-.473,.369),Gt=ht(i0-.03,-.527,.908);K(xt.x,xt.y,xt.z,Gt.x,Gt.y,Gt.z,.014,.008);for(let Jt=0;Jt<5;Jt++){const Et=ht(i0+u(gt,-.114,.106),u(gt,-.639,-.412),u(gt,1.102,1.316));K(Gt.x,Gt.y,Gt.z,Et.x,Et.y,Et.z,.006,.002);for(let kt=0;kt<40*O;kt++)Ot.lerpVectors(Gt,Et,Math.sqrt(gt())),Ke(f,Ot.x,Ot.y,Ot.z,u(gt,.18,2.4),kt*2.4,gt()*6.28,u(gt,.045,.083),St(gt,2).multiplyScalar(u(gt,.73,1.37)));if(Jt%2===0)for(let kt=0;kt<5;kt++)Ot.lerpVectors(Gt,Et,u(gt,.91,1)),Ke(i,Ot.x,Ot.y,Ot.z,gt()*3,kt*2.4,gt()*6.28,u(gt,.016,.026),new tt(.39,.51,.92))}}}if(se==null||se(),$){const lt=Ee(Z?22652539:25392265),gt=new Ho(1,3),ht=gt.getAttribute("position"),_t=xt=>Math.sign(xt)*Math.pow(Math.abs(xt),.69);for(let xt=0;xt<ht.count;xt++){const Gt=_t(ht.getX(xt)),Jt=_t(ht.getY(xt)),Et=_t(ht.getZ(xt)),kt=.013*Math.sin(10*Et+4*Gt)+.009*Math.cos(9*Gt-3*Et),l0=(Z?.248-.094*Et:.435-.047*Et)+kt,w0=Z?-.122+Et*.198:Et*.368,N0=Z?-.012:.096,[Y0,eo]=Q(to,q+Gt*((Z?.327:.389)+kt),G+w0);ht.setXYZ(xt,Y0,N0+(.5+.5*Jt)*(l0-N0),eo)}gt.computeVertexNormals(),g.push(gt);const Lt=new jo,Ht=new L,It=new L,wt=new L,Ut=new L,Ot=new L,i0=new U0;for(let xt=0;xt<ht.count;xt+=3){Lt.setFromAttributeAndIndices(ht,xt,xt+1,xt+2).getNormal(Ht);const Gt=-Ht.x*to.ax-Ht.z*to.az,Jt=Math.floor(2350*Math.sqrt(O)*Lt.getArea()*Math.max(.12,Gt,.88*Ht.y)+lt());for(let Et=0;Et<Jt;Et++){if(It.lerpVectors(Lt.a,Lt.b,lt()).lerp(Lt.c,1-Math.sqrt(lt())),It.y<(Z?.124:.185))continue;wt.set(0,1,0),Math.abs(Ht.y)>.94&&wt.set(1,0,0),wt.cross(Ht).normalize().applyAxisAngle(Ht,lt()*6.28).addScaledVector(Ht,u(lt,.31,1.03)).normalize(),Ut.crossVectors(wt,Ht).normalize().applyAxisAngle(wt,u(lt,-.68,.68)),i0.makeBasis(Ut,wt,Ot.crossVectors(Ut,wt));const kt=St(lt,2).multiplyScalar(u(lt,1.05,1.93)+.55*Math.max(0,Ht.y));kt.r*=1.38,kt.b*=.71;const[,l0]=mt(to,It.x,It.z),w0=Math.min(u(lt,.048,.076),.82*(-1.53-l0));d.add(i0.scale(Ot.set(1.18*w0,w0,w0)).setPosition(It),kt)}}}}if(xe){const x=Ee(24632539),M=new zo(2,2,2,22,8,6).toNonIndexed(),q=M.getAttribute("position"),G=new L,T=new L;for(let I=0;I<q.count;I++){G.fromBufferAttribute(q,I),T.copy(G).clampScalar(-.73,.73),G.sub(T).setLength(.27).add(T);const{x:R,y:J,z:Z}=G,$=Nt.smoothstep(-R,.53,1),X=$*(1.075-.148*J*J-.079*Z*Z),Y=.36+(1.22-.032*R+.047*Math.sin(6*R+1.8*Z)+.026*Math.sin(14*R-3*Z)-$*(.188+.039*Math.sin(14*R+2*Z))-.36)*(.5+.5*J),H=Nt.smoothstep(Y,.515,.695),ee=1.172+.202*Z+H*(.043*Z-.036+.018*Math.sin(9*R+4*J)),[se,ae]=Q(yt,-5.55+1.285*R-X,ee);q.setXYZ(I,se,Y,ae)}M.computeVertexNormals(),g.push(M);const j=new jo,E=new L;for(let I=0;I<q.count;I+=3){j.setFromAttributeAndIndices(q,I,I+1,I+2).getNormal(E);const J=-E.x*yt.cx-E.z*yt.cz<-.6?320:1900,Z=Math.floor(J*j.getArea()*Math.sqrt(O)+x());for(let $=0;$<Z;$++){if(G.lerpVectors(j.a,j.b,x()).lerp(j.c,1-Math.sqrt(x())),G.y<.528)continue;const X=St(x,2).multiplyScalar(u(x,.63,1.31)+.26*E.y);X.b*=.76;const C=u(x,.042,.074)*Nt.smoothstep(G.y,.52,.61);Ke(d,G.x,G.y,G.z,u(x,.24,2.58),x()*6.28,x()*6.28,C,X)}}const _=Ee(28002463),W=Ee(24552463);for(const I of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54,-6.97,-7.41,-7.68]){const[R,J]=Q(yt,I,1.56),[Z,$]=Q(yt,I+.026,1.48),X=.18*Nt.smoothstep(-I,6.6,7.76),C=1.018-X;K(R,.364,J,Z,C,$,.016,.009);for(let Y=0;Y<5;Y++){const[H,ee]=Q(yt,I+u(_,-.145,.114),u(_,1.34,1.56)),se=u(_,1.23,1.446)-X;K(Z,C,$,H,se,ee,.006,.002);for(let ae=0;ae<Math.round(31*O);ae++){const de=Math.sqrt(W());Ke(f,Z+de*(H-Z),C+de*(se-C),$+de*(ee-$),u(W,.2,2.41),ae*2.4,W()*6,u(W,.041,.079),St(W,2))}if(Y===1||Y===4)for(let ae=0;ae<4;ae++){const de=I*11+Y+ae*2.0944+u(_,-.22,.22),ce=ae===3?.006:.03,he=u(_,.022,.038)+(ae===3?.025:0),fe=ce*Math.cos(de),ge=ce*Math.sin(de)-.014,Ie=fe*yt.ax+ge*yt.cx,Je=fe*yt.az+ge*yt.cz;K(H,se,ee,H+Ie,se+he,ee+Je,.0016,.001),Ke(i,H+Ie,se+he,ee+Je,Math.atan2(Math.hypot(Ie,Je),he),Math.atan2(Ie,Je),0,u(_,.014,.019),new tt(.37,.49,.85))}}}}const Pe=x=>{const M=Ee(x?22652455:25392464),q=new zo(2,2,2,x?14:30,7,6).toNonIndexed(),G=q.getAttribute("position"),T=new L,j=new L,E=C=>x?.387+.475*Math.exp(-(((C+8.49)/.337)**2))+.29*Math.exp(-(((C+7.86)/.265)**2)):.438+.43*Math.exp(-(((C+6.07)/.684)**2))+.391*Math.exp(-(((C+4.61)/.505)**2))+.078*Math.sin(5*C-1.58);for(let C=0;C<G.count;C++){T.fromBufferAttribute(G,C),j.copy(T).clampScalar(-.62,.62),T.sub(j).setLength(.38).add(j);const{x:Y,y:H,z:ee}=T,se=x?-8.185+.785*Y:-5.635+1.96*Y,ae=E(se)+.041*Math.sin(8*se+3*ee)+.019*Math.cos(13*se-7*ee),de=-.013+(.5+.5*H)*(ae+.013),ce=-1.363+.294*ee+.048*Math.sin(4*se+H)+.023*Math.sin(10*se+4*H)-.04*H*H,[he,fe]=Q(yt,se,ce);G.setXYZ(C,he,de,fe)}q.computeVertexNormals(),g.push(q);const _=new jo,W=new L,I=new L,R=new L,J=new L,Z=new U0;for(let C=0;C<G.count;C+=3){_.setFromAttributeAndIndices(G,C,C+1,C+2).getNormal(W);const Y=W.x*yt.cx+W.z*yt.cz,H=x?Math.abs(W.x*yt.ax+W.z*yt.az):0,ee=1730*Math.max(.125,Y,.86*W.y,.84*H),se=Math.floor(_.getArea()*ee*Math.sqrt(O)+M());for(let ae=0;ae<se;ae++){if(T.lerpVectors(_.a,_.b,M()).lerp(_.c,1-Math.sqrt(M())),T.y<.128)continue;I.set(0,1,0),Math.abs(W.y)>.94&&I.set(1,0,0),I.cross(W).normalize().applyAxisAngle(W,M()*6.28).addScaledVector(W,u(M,.29,1.19)).normalize(),R.crossVectors(I,W).normalize().applyAxisAngle(I,u(M,-.68,.68)),Z.makeBasis(R,I,J.crossVectors(R,I));const de=u(M,.056,.092),ce=St(M,2).multiplyScalar(u(M,.85,1.57)+.43*W.y);ce.b*=.81,d.add(Z.scale(J.set(1.18*de,de,de)).setPosition(T),ce)}}if(x)return;const $=Ee(24642265),X=Ee(22652464);for(const C of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[Y,H]=Q(yt,C,-1.402),[ee,se]=Q(yt,C+.023,-1.264),ae=.67*E(C);K(Y,-.012,H,ee,ae,se,.014,.008);for(let de=0;de<5;de++){const ce=C+u($,-.17,.16),[he,fe]=Q(yt,ce,u($,-1.325,-1.018)),ge=E(ce)+u($,.02,.168);K(ee,ae,se,he,ge,fe,.006,.002);for(let Ie=0;Ie<Math.round(24*O);Ie++){const Je=Math.sqrt(X());Ke(f,ee+Je*(he-ee),ae+Je*(ge-ae),se+Je*(fe-se),u(X,.18,2.24),Ie*2.4,X()*6,u(X,.046,.085),St(X,2).multiplyScalar(u(X,.91,1.57)))}if(de===1||de===4)for(let Ie=0;Ie<5;Ie++)Ke(i,he,ge,fe,$()*6,Ie*2.4,$()*6,u($,.014,.025),new tt(.75,u($,.059,.153),.034))}}};_e&&Pe(!1),ve&&Pe(!0);const Fe=(x,M=S)=>{const q=new Xs(x.map(([R,J,Z])=>{const[$,X]=Q(Re,R,J);return new L($,Z,X)})),G=q.getLength(),T=x.length*3,j=10,E=new Nn(q,T,1,j),_=E.getAttribute("position"),W=E.getAttribute("normal"),I=new L;for(let R=0;R<=T;R++){const J=R/T;q.getPointAt(J,I);const Z=q.getUtoTmapping(J,J*G)*(x.length-1),$=Math.min(x.length-2,Math.floor(Z)),X=Nt.lerp(x[$][3],x[$+1][3],Z-$);for(let C=0;C<=j;C++){const Y=R*(j+1)+C,H=X*(1+.075*Math.sin(6*Math.PI*C/j+3*J));_.setXYZ(Y,I.x+H*W.getX(Y),I.y+H*W.getY(Y),I.z+H*W.getZ(Y))}}return M.push(E),q},B=[],re=x=>Fe(x.map(([M,q,G,T])=>{const[j,E]=mt(Re,A0+M,C0+q);return[j,E,G,T]}),B);re([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.39,.022],[.013,.014,1.605,.009]]);const be=[],He=(x,M,q,G)=>{const T=new Ho(1,1),j=T.getAttribute("position");for(let E=0;E<j.count;E++){const _=j.getX(E),W=j.getZ(E),I=j.getY(E),R=G*(1+.08*Math.sin(5*_+3*W+12*x)+.06*Math.cos(6*W-4*I));j.setXYZ(E,A0+x+_*R,q+I*R*1.25,C0+M+W*R)}be.push(T),g.push(T)};He(.013,.014,1.605,.168);const rt=Ee(23422540);for(let x=0;x<7;x++){const M=x*2.4,q=Math.sin(M),G=Math.cos(M);x<3&&re([[0,.006,.228,.028],[q*.075,G*.075,.119,.026],[q*.125,G*.125,.067,.009]]);const T=u(rt,1.17,1.39),j=.321+.029*Math.sin(2*M+.51)-.1*Math.max(0,q*yt.cx+G*yt.cz-.55),E=q*j+.042,_=G*j+.064;re([[.014,.01,.94+x*.015,.033],[q*.16,G*.16,1.033+x*.016,.021],[E,_,T,.008]]),He(E,_,T+.086,.143+.012*Math.cos(3*M))}const We=1.432,ot=new Ho(1,5).getAttribute("position");for(let x=0;x<ot.count;x++){const M=ot.getX(x),q=ot.getY(x),G=ot.getZ(x),T=.493+.027*Math.sin(10*M+4*G)+.022*Math.cos(13*G-7*q)-.063*q,j=Math.max(.459*q,-.28+.067*q);ot.setXYZ(x,A0+.061+M*T,We+j,C0+.088+G*T)}const Te=new jo,De=new L,Xe=new L,Pt=Math.min(1,Math.sqrt(.5/O)),Dt=new L,oe=new L;for(let x=0;x<Math.round(650*O);x++){const M=3*Math.floor(rt()*ot.count/3);Dt.fromBufferAttribute(ot,M).lerp(oe.fromBufferAttribute(ot,M+1),rt()),Dt.lerp(oe.fromBufferAttribute(ot,M+2),1-Math.sqrt(rt()));const q=Math.atan2(Dt.x-A0,Dt.z-C0),G=Math.acos(Nt.clamp((Dt.y-We)/.48,-1,1)),T=Dt.clone().add(new L(Dt.x-A0,Dt.y-We,Dt.z-C0).normalize().multiplyScalar(u(rt,.044,.103))),j=.6*Math.max(0,(T.x-A0)*yt.cx+(T.z-C0)*yt.cz-.21);T.x-=j*yt.cx,T.z-=j*yt.cz;let E=1/0;for(const I of be){const R=I.getAttribute("position");for(let J=0;J<R.count;J+=3){Te.setFromAttributeAndIndices(R,J,J+1,J+2).closestPointToPoint(T,De);const Z=De.distanceToSquared(T);Z<E&&(E=Z,Xe.copy(De))}}T.sub(Xe).clampLength(0,.196).add(Xe),K(Xe.x,Xe.y,Xe.z,T.x,T.y,T.z,.0035,.0016,B);const _=rt()<.16,W=u(rt,.68,1.25);for(let I=0;I<4;I++){oe.lerpVectors(Xe,T,.37+.21*I);const R=St(rt,2).multiplyScalar(W*(.56+I*.105));R.r*=1.46,R.b*=1.64,_&&I>=2?R.setRGB(.225,.063,.037).multiplyScalar(W):I===3&&rt()<.21&&R.multiplyScalar(1.64),Ke(f,oe.x,oe.y,oe.z,G*.46+u(rt,-.36,.35),q+(I%2?1:-1)*u(rt,.45,1.37),u(rt,-.8,.8),u(rt,.068,.106)*Pt,R)}}const Se=Ee(2538),ze=Ee(2456),ye=Ee(24581),Ae=Ee(24582),Ne=(x,M,q)=>{const G=x+u(ye,-.026,.026),T=M?-2.522+u(ze,-.01,.01):(Math.abs(G)<.62?-3.207:-3.155)+u(ye,-.009,.011),[j,E]=Q(Re,T+.009*G,G),_=M?u(Se,.158,.177):u(Se,.135,.235),W=M?_*q:.053+.086*q;K(j,0,E,j,W,E,.012,.006,S);const I=M?d:f,R=I.mats.length,J=M?.58:.4,Z=M?.89:.84;we(j,_,E,M?u(ze,.146,.162):.17,M?91:48,1,I,.048,void 0,Se);const $=Math.atan2(Re.az,Re.ax);g[g.length-1].translate(-j,-_,-E).rotateY($).scale(J,M?q*.87:.34,Z).rotateY(-$).translate(j,W,E);const X=[];for(const Y of[-1,1]){const H=new L(j,W*u(ye,.54,.81),E),ee=Math.min(u(ye,.131,.178),2.48-Y*G),se=(ce,he,fe)=>new L(j+ce*Re.ax+Y*he*Re.cx,fe,E+ce*Re.az+Y*he*Re.cz),ae=se(M?.058+Y*.015:Y*.023,ee*.53,W*u(ye,1.02,1.35)),de=se(M?.046:Y*.017,ee,W*u(ye,1.14,1.52));for(const ce of[new _1(H,ae),new _1(ae,de)]){const{start:he,end:fe}=ce;K(he.x,he.y,he.z,fe.x,fe.y,fe.z,he===H?.005:.003,he===H?.003:.0013,S),X.push(ce)}}const C=new L;for(let Y=R;Y<I.mats.length;Y++){const H=I.mats[Y],ee=Y-R;ee%9===8?C.set(j,W*u(Ae,.76,1),E):X[ee%4].at(u(Ae,.08,1),C),H.setPosition(C);const se=Math.min(M?1.03:1.2,C.y/.066);H.scale(C.setScalar(se));const ae=Nt.smoothstep(H.elements[13],W*.65,W*1.28);I.cols[Y].multiplyScalar(.57+.82*ae),I.cols[Y].r*=1.21+.55*ae}};for(let x=0;x<22;x++){const M=2.39-x*.226+u(ze,-.016,.016),q=Nt.smoothstep(Math.abs(M),.54,1.64);Ne(M,!0,u(ze,.15,.34)+.42*q),Ne(M,!1,u(ze,.28,.62))}const Ve=Ee(22032),Ue=Ee(25381),Ce=new L;for(const[x,M,q]of[[-2.85,.086,.63],[-2.9,.31,.94],[-2.81,.48,.74],[-2.96,.71,.68]]){const[G,T]=Q(Re,u(Ve,-2.955,-2.84),.36+(M-.36)*.36),[j,E]=Q(Re,x,M);K(G,0,T,j,q,E,.014,.003,S);for(let _=0;_<6;_++){const W=.38+_*.101,I=new L(G+(j-G)*W,q*W,T+(E-T)*W),R=u(Ve,-.115,.095),J=(_%2?-1:1)*u(Ve,.085,.19),Z=I.clone().add(new L(R*Re.ax+J*Re.cx,u(Ve,.075,.185),R*Re.az+J*Re.cz));K(I.x,I.y,I.z,Z.x,Z.y,Z.z,.004,.0015,S);for(let $=0;$<Math.round(52*O);$++){Ce.lerpVectors(I,Z,u(Ue,.17,1));const X=St(Ue,2).multiplyScalar(u(Ue,.53,1.14));X.b*=1.29,Ke(f,Ce.x,Ce.y,Ce.z,u(Ue,.35,2.18),$*2.4+_,u(Ue,-.65,.65),u(Ue,.046,.093),X)}}}{((G,T,j,E,_)=>{for(let W=0;W<_*O;W++){const I=k()*T,J=(k()<.5?-1:1)*(j-.03-Math.pow(k(),3)*.4),Z=G.ox+G.ax*I+G.cx*J,$=G.oz+G.az*I+G.cz*J;k()<.62?Ke(w,Z,E+.006,$,-Math.PI/2+u(k,-.45,.45),k()*6.3,u(k,-.3,.3),u(k,.04,.065),Bo(k).multiplyScalar(u(k,.85,1.25))):Ke(y,Z,E+.012,$,-Math.PI/2+u(k,-.6,.6),k()*6.3,u(k,-.6,.6),u(k,.07,.11),new tt(u(k,.42,.58),u(k,.28,.38),u(k,.1,.16)))}})(K0,go,k0,c0,64);const M=Ee(60613);((G,T,j,E,_,W)=>{for(let I=0;I<W;I++){const R=u(M,T,j),Z=(I%2===0?-1:1)*(E-u(M,.28,.8)),$=Math.round(u(M,7,15));for(let X=0;X<$;X++){const C=Math.pow(M(),.7)*u(M,.16,.32),Y=M()*Math.PI*2,H=R+Math.cos(Y)*C*1.6,ee=Math.max(-E+.22,Math.min(E-.22,Z+Math.sin(Y)*C)),se=G.ox+G.ax*H+G.cx*ee,ae=G.oz+G.az*H+G.cz*ee;if(M()<.72)Ke(w,se,_+.006+X*4e-4,ae,-Math.PI/2+u(M,-.3,.3),M()*6.3,u(M,-.25,.25),u(M,.075,.11),Bo(M).multiplyScalar(u(M,1,1.3)));else{const ce=M()<.5?new tt(u(M,.5,.62),u(M,.33,.42),u(M,.1,.15)):new tt(u(M,.32,.42),u(M,.2,.26),u(M,.08,.12));Ke(y,se,_+.02,ae,-Math.PI/2+u(M,-.7,.7),M()*6.3,u(M,-.9,.9),u(M,.11,.16),ce)}}}})(K0,1,go-.3,k0,c0,3)}const ke=[],it=()=>{if(!ke.length)return;const x=Ee(31702974),M=new L,q=Math.atan2(-Xt.ax,-Xt.az);for(let G=0;G<Math.round(1888*O);G++){const[T,j]=ke[G%ke.length];M.lerpVectors(T,j,u(x,.06,1));const[E,_]=mt(Xt,M.x,M.z),W=Math.min(.79+E,-.18-E,-_-.97),I=Math.min(u(x,.145,.218),.83*W),R=(x()<.17?new tt(.103,.154,.052):new tt(.05,.079,.039)).multiplyScalar(u(x,.62,1.44)),J=q+u(x,-1.3,1.3);Ps.set(u(x,.92,2.97),J,u(x,-1.06,1.06),"YXZ"),$s.set(I*u(x,1.46,1.87),I,I),f.add(Vs.compose(M,jn.setFromEuler(Ps),$s),R)}},et=(x,M,q)=>{const G=x<0,T=Ee(G?2363:2974),j=Ee(G?29742363:23632974),E=(R,J,Z)=>{const[$,X]=Q(Xt,R,x*J);return new L($,Z,X)},_=[],W=(R,J,Z,$=0)=>{K(R.x,R.y,R.z,J.x,J.y,J.z,Z,Z*.72);for(let X=0;X<$;X++){const C=R.clone().lerp(J,(X+u(T,.27,.99))/$),[Y,H]=mt(Xt,C.x,C.z),ee=Y>.301,se=H*x<1.048,ae=H*x+u(T,se?-.185:-.121,.132),de=!G&&C.y<2.64&&!se?Math.max(1.159,ae):ae,ce=Y+u(T,-.087,.104),he=ee?C.y-u(T,.05,.151):se?Math.max(ao.gateway.top+.155-.145*(de/.98)**2,C.y+u(T,.036,.104)+.065*Math.sin(8*H)**4):C.y+u(T,-.108,.143),fe=E(ee?u(T,.32,.383):!G&&de>1.19?Math.min(ce,-.03):ce,de,he);K(C.x,C.y,C.z,fe.x,fe.y,fe.z,.0034,.0014),_.push([C,fe,T()<.4&&fe.y>2.25])}return J};if(G){const R=W(E(-.198,1.74,0),E(-.202,1.81,.52),.043),J=W(R,E(-.216,1.762,.937),.031),Z=W(J,E(-.213,1.32,1.32),.021),$=W(Z,E(-.223,1.22,1.87),.013),X=W($,E(-.152,1.31,2.285),.011),C=W(J,E(-.224,1.914,1.56),.022),Y=W(C,E(-.205,1.745,2.285),.013),H=Ee(31702363),ee=(ce,he,fe)=>{const ge=W(ce,E(u(H,-.509,-.431),he,fe),.011);for(let Ie=0;Ie<8;Ie++){const Je=Ie*2.4+H(),Le=E(u(H,-.611,-.376),Math.max(1.089,he+u(H,.184,.342)*Math.cos(Je)),fe+u(H,.174,.331)*Math.sin(Je)),bt=ce.clone().lerp(ge,u(H,.71,1));ke.push([bt,W(bt,Le,.005)])}};ee(Z,1.41,1.597),ee($,1.306,1.911),ee(X,1.772,2.134),ee(Y,2.254,2.112),ee(C,1.858,1.711),ee(C,2.276,1.473),ee(C,2.649,1.884),ee(J,2.115,1.034),W(Y,E(.05,1.376,2.37),.009,8),W(Y,E(.13,2.153,2.28),.008,7);const se=W(X,E(.064,1.128,2.62),.01,6),ae=W(se,E(.241,1.462,2.435),.008,6);W(ae,E(.277,1.124,2.205),.006,7),W(se,E(-.021,1.345,2.712),.007,5);let de=se;for(const ce of[.932,.745,.556,.367,.178,-.011,-.2]){const he=ao.gateway.top+.08-.145*(ce/.98)**2;de=W(de,E(.187+.012*Math.sin(ce*6),ce,he+.009),.009,3),ce===.745&&W(de,E(.383,.619,2.629),.004,3)}}else{const R=W(E(-.191,1.43,0),E(-.192,1.356,.72),.023),J=W(R,E(-.193,1.536,1.53),.018),Z=W(J,E(-.22,1.295,2.231),.013),$=W(Z,E(.005,1.16,2.555),.011,8);W($,E(.091,1.167,2.353),.008,5),W($,E(.015,1.576,2.68),.009,6);const X=W($,E(.176,.924,2.516),.007,2),C=W(X,E(.197,.705,2.567),.006,3);W(C,E(.337,.34,2.65),.005,2),W(Z,E(-.122,1.77,2.448),.008,6),W(Z,E(.025,1.181,2.289),.007,6)}const I=new L;for(let R=0;R<M;R++){const[J,Z]=_[R%_.length];I.lerpVectors(J,Z,u(j,.195,1));const $=St(j,R%5?1:2).multiplyScalar(u(j,.62,1.28)),[X,C]=mt(Xt,I.x,I.z),Y=Math.abs(C)<1.106&&X<.329,H=Y?u(j,.66,1.257):u(j,.45,2.67);Ke(f,I.x,I.y,I.z,H,R*2.4,u(j,-.39,.39),u(j,.059,Y?.105:.128),$)}for(let R=0;R<q;R++){const[J,Z,$]=_[R%_.length],X=$&&j()<(G?.67:.48);I.lerpVectors(J,Z,u(j,X?.78:.68,1));const C=X?new tt(u(j,.26,.55),u(j,.012,.04),u(j,.17,.38)):St(j,1).multiplyScalar(u(j,.44,1));Ke(l,I.x,I.y,I.z,j()*6,j()*6,j()*6,u(j,.021,X?.043:.05),C)}},zt=[];for(const x of o.climbers){const M=x.q[0]-x.p[0],q=x.q[1]-x.p[1],G=Math.hypot(M,q);if(G<1)continue;const T=M/G,j=q/G,[E,_]=es(...x.p),W=E>29&&E<29.6&&_<-1.7&&_>-2.1,I=x.p[0]===-184.28&&x.p[1]===9.32&&x.q[0]===-187.71&&x.q[1]===11.38;if(x.shadeHost){const ge=vn.climbers.find(gt=>gt.id==="np-bougainvillea-3"),[Ie,Je]=ge.at,Le=(gt,ht,_t)=>new L(Ie+T*gt+x.n[0]*_t,ht,Je+j*gt+x.n[1]*_t),bt=(gt,ht,_t)=>K(gt.x,gt.y,gt.z,ht.x,ht.y,ht.z,_t,.8*_t),ct=Ee(42205),jt=Ee(42204);let At=Le(0,P1-.05,.08);const r0=Le(-.04,1.04,.41);bt(At,r0,.039),At=r0;const o0=ge.from,lt=19;for(let gt=0;gt<=lt;gt++){const ht=gt/lt,_t=o0+ht*(ge.height-o0-.19),Lt=Le(.102*Math.sin(9*ht),_t,.425+.028*Math.sin(19*ht));bt(At,Lt,.037-.027*ht),At=Lt;for(const Ht of[-1,1]){const It=Ht<0?.52:.68,wt=Le(Ht*u(ct,.1,It*.68),_t+.028,.49);bt(Lt,wt,.012);for(let Ut=0;Ut<6;Ut++){const Ot=Le(Ht*u(ct,.1,It),_t+u(ct,-.095,.1),u(ct,.51,.72));bt(wt,Ot,.005);const i0=ct()<.42;for(let xt=0;xt<Math.ceil(11*O);xt++){const Gt=wt.clone().lerp(Ot,jt());Ke(f,Gt.x,Gt.y,Gt.z,jt()*6,xt*2.4,jt()*6,u(jt,.068,.127),St(jt,1)),i0&&xt%2===0&&(Gt.lerp(Ot,u(jt,.72,.97)),Ke(l,Gt.x,Gt.y,Gt.z,jt()*6,xt*2.4,jt()*6,u(jt,.041,.069),Bo(jt)))}}}}}const R=x.shadeHost||I||E>8&&E<26.1&&Math.abs(_)<2.3||W?Kt():void 0,[J,Z]=mt(Re,...x.p),$=Math.hypot(J+3.384,Z-2.459)<.05&&Math.abs(G-17.1)<.05&&Math.abs(x.top-1.95)<.01,[X,C]=mt(to,...x.p),Y=Math.abs(X-1.205)<.02&&Math.abs(C+1.261)<.02,[H,ee]=mt(yt,...x.p),se=Math.abs(H+8.048)<.01&&Math.abs(ee+1.904)<.01&&Math.abs(G-6)<.01,[ae,de]=mt(ro,...x.p),ce=Math.abs(ae+15.2)<.06&&Math.abs(G-4.664)<.02,he=(ce||Math.abs(ae+10.57)<.05&&Math.abs(G-4.5)<.01)&&de>1.8&&de<2.3&&x.base===void 0,fe=Math.max(1,Math.floor(G/3.2));for(let ge=0;ge<fe;ge++){const Ie=n()>.8&&x.base===void 0;if(Ie&&!se&&!he)continue;const Le=Ie?he?ce?2.649977:2.82019:3.48:(ge+.5)*(G/fe)+(x.base===void 0?u(n,-.6,.6):0),bt=Ie?0:x.base===void 0?u(n,1.4,2.6):G,ct=x.p[0]+T*(x.stemAt??Le)+x.n[0]*.12,jt=x.p[1]+j*(x.stemAt??Le)+x.n[1]*.12;if(a(ct,jt,.05))continue;const At=$&&ge===0?Kt():void 0,r0=x.top===2.42&&x.base===1.65&&Math.abs(mt(Xt,...x.p)[0]-.16)<.001,o0=f.mats.length,lt=l.mats.length,gt=r0?fo([P,f.mats,f.cols,l.mats,l.cols]):void 0,ht=he?fo([P,f.mats,f.cols,l.mats,l.cols]):void 0,_t=0;K(ct-x.n[0]*.06,_t,jt-x.n[1]*.06,ct-x.n[0]*.04,x.top*.7,jt-x.n[1]*.04,.045,.028);const Lt=se?fo([P,f.mats,f.cols,l.mats,l.cols]):void 0;for(let It=0;!Ie&&It<2;It++){const wt=u(n,-.5,.5);n(),K(ct-x.n[0]*.04,x.top*.45,jt-x.n[1]*.04,ct+T*wt-x.n[0]*.03,x.top-u(n,.3,.6),jt+j*wt-x.n[1]*.03,.018,.01)}const Ht=Math.round(bt*62*O);for(let It=0;It<Ht;It++){const wt=u(n,-.5,.5)*bt,Ut=Math.pow(n(),.7),Ot=x.top+.2-Ut*(x.base===void 0?Math.min(2.4,x.top*.85):x.top-x.base)*(.55+.45*Math.cos(wt*1.4));if(Ot<.25)continue;const i0=.08+u(n,0,.3)*(1-Ut*.6)+(Ot>x.top-.25?u(n,-.35,.05):0),xt=u(n,.14,.26),Gt=n(),Jt=Math.round(u(n,14,26)),Et=Bo(n);Gt<.25&&Et.setRGB(u(n,.42,.55),u(n,.01,.03),u(n,.08,.14));for(let kt=0;kt<Jt+14;kt++){const l0=u(n,-1,1)*xt,w0=u(n,-1,.6)*xt,N0=u(n,-.4,1)*xt,Y0=x.p[0]+T*(Le+wt+l0)+x.n[0]*(i0+N0),eo=Ot+w0,uo=x.p[1]+j*(Le+wt+l0)+x.n[1]*(i0+N0);if(eo<.15||a(Y0,uo,-.05)&&eo<2)continue;const yo=Y&&mt(to,Y0,uo)[0]<1.99?fo([f.mats,f.cols,l.mats,l.cols]):void 0;if(kt<Jt){const bn=Et.clone().multiplyScalar(u(n,.8,1.15));Ke(l,Y0,eo,uo,n()*6,n()*6,n()*6,u(n,.045,.07),bn)}else Ke(f,Y0,eo,uo,n()*6,n()*6,n()*6,u(n,.08,.12),St(n,1));yo==null||yo()}}if(ht){const It=Ie?ce?910:1036:f.mats.length-o0,wt=Ie?ce?1329:1464:l.mats.length-lt;ht();const Ut=Ee(ce?24612455:24552800),Ot=(kt,l0,w0)=>new L(x.p[0]+T*kt+x.n[0]*w0,l0,x.p[1]+j*kt+x.n[1]*w0),i0=(kt,l0,w0)=>K(kt.x,kt.y,kt.z,l0.x,l0.y,l0.z,w0,.56*w0),xt=Ot(Le,-.01,.103),Gt=Ot(Le,.91,.142);i0(xt,Gt,.033);const Jt=[];for(const[kt,l0]of[[-.64,1.86],[-.44,1.52],[-.13,2.08],[.23,1.75],[.39,2.03],[.74,1.74]]){const w0=l0+(ce?.93+.42*kt:0),N0=Ot(Le+kt*.38,w0*.79,.175);i0(Gt,N0,.014);const Y0=Ot(Le+kt,w0,u(Ut,.19,.27));i0(N0,Y0,.009);for(let eo=0;eo<12;eo++){const uo=N0.clone().lerp(Y0,.08+eo/12),yo=uo.clone().addScaledVector(new L(T,0,j),u(Ut,-.18,.18)).addScaledVector(new L(x.n[0],0,x.n[1]),u(Ut,.015,.16));yo.y+=u(Ut,-.205,.12),i0(uo,yo,.0035),Jt.push([uo,yo])}}const Et=()=>{const kt=new L;for(let l0=0;l0<It+wt;l0++){const w0=l0>=It,[N0,Y0]=Jt[l0%Jt.length];kt.lerpVectors(N0,Y0,u(Ut,w0?.71:.06,1));const eo=w0?Bo(Ut).multiplyScalar(u(Ut,.36,.83)):St(Ut,1).multiplyScalar(u(Ut,.66,1.04));w0&&(eo.g*=.6),Ke(w0?l:f,kt.x,kt.y,kt.z,Ut()*6.28,Ut()*6.28,Ut()*6.28,w0?u(Ut,.022,.044):u(Ut,.082,.124),eo)}};Ie?zt.push(Et):Et()}if(gt){const It=f.mats.length-o0,wt=l.mats.length-lt;gt(),et(Math.sign(mt(Xt,...x.p)[1]),It,wt)}if(Lt){Lt();const It=Ee(24642265),wt=Ee(25392196),Ut=(Jt,Et,kt)=>new L(ct+T*Jt+x.n[0]*(kt-.12),Et,jt+j*Jt+x.n[1]*(kt-.12)),Ot=(Jt,Et,kt,l0)=>K(Jt.x,Jt.y,Jt.z,Et.x,Et.y,Et.z,kt,l0),i0=Ut(0,x.top*.7,.08),xt=[[[-.17,1.59],[-.42,1.81],[-.79,1.84],[-1.12,2.02]],[[-.32,1.37],[-.55,1.43],[-.81,1.27],[-.94,1.04]],[[.09,1.68],[.34,1.89],[.68,1.97],[.97,1.84],[1.12,1.65]],[[.26,1.42],[.52,1.29],[.67,1.04]],[[-.04,1.21],[.14,1.03],[.12,.87]]],Gt=new L;for(const Jt of xt){let Et=i0;for(const[kt,[l0,w0]]of Jt.entries()){const N0=Ut(l0,w0,u(It,.16,.24));Ot(Et,N0,.015-.002*kt,.013-.002*kt);const Y0=kt===0?4:7;for(let eo=0;eo<Y0;eo++){const uo=Et.clone().lerp(N0,(eo+.5)/Y0),yo=Ut(l0+u(It,-.165,.173),w0+u(It,-.155,.128),u(It,.25,.46));Ot(uo,yo,.004,.0017);const bn=It()<(w0>1.66?.42:.14),Yn=Math.round(28*O);for(let fs=0;fs<Yn;fs++){Gt.lerpVectors(uo,yo,Math.sqrt((fs+wt())/Yn));const ri=St(wt,wt()<.37?2:1).multiplyScalar(u(wt,.72,1.48));Ke(f,Gt.x,Gt.y,Gt.z,u(wt,.38,2.62),fs*2.4,wt()*6.28,u(wt,.058,.11),ri)}if(bn)for(let fs=0;fs<Math.round(8*O);fs++)Gt.lerpVectors(uo,yo,u(wt,.72,1)),Ke(l,Gt.x,Gt.y,Gt.z,wt()*6,wt()*6,wt()*6,u(wt,.028,.054),new tt(u(wt,.65,.94),u(wt,.045,.137),.027))}Et=N0}}}if(!Ie){for(const It of[1.2,2,2.8]){if(se||ht||x.base!==void 0||It>x.top-.15||It<_t+.3)continue;const wt=x.p[0]+T*Le+x.n[0]*.035,Ut=x.p[1]+j*Le+x.n[1]*.035;A.obox(wt,Ut,T,j,bt+.4,.008,It-.004,It+.004)}At==null||At(),te.push({x:ct,z:jt,kind:"cicada"})}}if($){const ge=Ee(2203),Ie=Ee(22033),Je=Math.atan2(x.n[0],x.n[1]),Le=(bt,ct,jt,At=!1)=>{const r0=Fe(bt.map(([lt,gt],ht)=>{const[_t,Lt]=mt(Re,x.p[0]+T*lt+x.n[0]*.094,x.p[1]+j*lt+x.n[1]*.094);return[_t,Lt,gt,ct*.79**ht]})),o0=bt[0][0]>2.5;for(let lt=jt;lt<bt.length;lt++)for(let gt=0;gt<4;gt++){const ht=r0.getPoint((lt-1+(gt+.85)/4)/(bt.length-1)),_t=(gt%2?-1:1)*u(Ie,.041,.133),Lt=u(Ie,.014,.06),Ht=ht.clone().add(new L(T*_t+x.n[0]*Lt,u(Ie,-.17,.08),j*_t+x.n[1]*Lt));K(ht.x,ht.y,ht.z,Ht.x,Ht.y,Ht.z,.005,.0018,S);for(let It=0;It<Math.round(17*O);It++){const{x:wt,y:Ut,z:Ot}=ht.clone().lerp(Ht,ge());At&&It%5===0&&Ke(l,wt,Ut,Ot,ge()*6,ge()*6,ge()*6,.051,Bo(ge));const i0=It%3?2.68:.42;Ke(f,wt,Ut,Ot,i0+u(ge,-.24,.24),Je+u(ge,-.42,.42),u(ge,-1.18,1.18),u(ge,.094,o0?.188:.158),St(ge,1).multiplyScalar(u(ge,.21,o0?.57:.76)))}}};Le([[1.04,-.025],[1.13,.45],[1.27,.9],[1.5,1.12],[1.79,1.16],[2,1.46],[1.96,1.94]],.056,5),Le([[1.27,.9],[1.12,1.32],[.86,1.69],[.53,1.92]],.035,3),Le([[1.13,.45],[.86,.69],[.84,1.12],[.89,1.56],[.68,1.91]],.027,4),Le([[.53,1.92],[.43,2.02],[.31,1.95],[.25,1.72]],.018,1,!0),Le([[1.79,1.16],[1.58,1.32],[1.46,1.57],[1.32,2.06]],.019,2),Le([[1.96,1.94],[2.18,2.02],[2.21,1.7],[2.13,1.46]],.015,1),Le([[3.23,-.025],[3.36,.33],[3.64,.48],[3.71,.84],[3.69,1.37],[3.71,1.78],[3.71,2.05]],.044,3),Le([[3.64,.48],[3.51,.69],[3.25,.76],[3.18,1.17],[3.2,1.58],[3.14,1.87]],.024,3),Le([[3.25,.76],[3.49,1.03],[3.67,1.37],[3.71,1.78]],.019,2),Le([[3.71,1.78],[3.47,1.88],[3.24,1.96],[3.03,1.84]],.022,1),Le([[3.69,1.37],[3.55,1.58],[3.37,1.4],[3.45,1.12]],.016,1),Le([[3.71,1.78],[3.6,1.94],[3.71,1.97],[3.69,1.82]],.016,1)}if(R==null||R(),I)for(const ge of[1,-1]){const Ie=ge<0,Je=Ie?"np-bougainvillea-1":"np-bougainvillea-2",Le=vn.climbers.find(ht=>ht.id===Je),[bt,ct]=Le.at,jt=Ee(ms(Je)),At=Ee(ms(Je+"-leaves")),r0=(ht,_t,Lt)=>new L(bt+T*ge*ht+x.n[0]*Lt,_t,ct+j*ge*ht+x.n[1]*Lt),o0=(ht,_t,Lt)=>K(ht.x,ht.y,ht.z,_t.x,_t.y,_t.z,Lt,.78*Lt);let lt=r0(0,mn-.04,.108);const gt=22;for(let ht=0;ht<gt;ht++){const _t=.58+(Le.height-.72)*ht/(gt-1);if(_t<mn+.32)continue;const Lt=_t>2.67&&_t<3.98,Ht=Lt?Ie?.024:-.114:.095+.05*Math.sin(ht*.81),It=r0(Ht,_t,.12+.02*Math.cos(ht));if(o0(lt,It,.038-.025*ht/gt),lt=It,Lt)continue;const wt=_t>3.98,Ut=wt?Ie?.98:.85:.52,Ot=r0(u(jt,.08,Ut*.67),_t+.05,wt?.35:.28);o0(It,Ot,.011);const i0=_t>(Ie?3.9:3.1)||_t>1.7&&jt()<.19;for(let xt=0;xt<(wt?28:14);xt++){const Gt=r0(u(jt,.03,Ut),_t+u(jt,-.17,wt?.23:.14),wt?u(jt,.46,.82):u(jt,.32,.67));o0(Ot,Gt,.004);for(let Jt=0;Jt<Math.ceil(10*O);Jt++){const Et=Ot.clone().lerp(Gt,At());if(Ke(f,Et.x,Et.y,Et.z,At()*6,At()*6,At()*6,u(At,.075,.124),St(At,1)),i0&&Jt%2===0){const kt=Ot.clone().lerp(Gt,u(At,.72,1));Ke(l,kt.x,kt.y,kt.z,At()*6,At()*6,At()*6,u(At,.044,.061),Bo(At))}}}}}}const vt=(x,M,q,G,T,j=!1)=>{const E=x===-168.46&&M===11.7&&!pa(x,M);if(!E&&a(x,M,.3))return;const _=Ee(Math.round(x*1009+M*1709)),W=Ee(Math.round(M*1777+x*379)),I=new L(x+u(_,-.14,.14),q*.49,M+u(_,-.14,.14));j&&(I.y=2.69);const R=x===-193.2&&M===20.6?mn-.04:j||E?-.02:0;K(x,R,M,I.x,I.y,I.z,.16,.11);const J=T?6:5;for(let Z=0;Z<=J;Z++){const $=Z*2*Math.PI/J+u(_,-.25,.25),X=Z===J?0:G*u(_,.36,.52),C=new L(x+Math.cos($)*X,q*(Z===J?.87:u(_,.65,.78)),M+Math.sin($)*X);if(j&&Z<J){const[,Y]=mt(yt,C.x,C.z),H=Nt.smoothstep(Y,-2.12,-1.34);C.y+=H*(.285+.033*Math.sin(3.7*$)),C.x-=.11*H*yt.cx,C.z-=.11*H*yt.cz}K(I.x,I.y,I.z,C.x,C.y,C.z,.084,.043);for(let Y=0;Y<6;Y++){const H=$+Y*2.4,ee=G*u(_,.11,.27),se=C.clone().add(new L(ee*Math.cos(H),G*u(_,-.025,.21),ee*Math.sin(H)));K(C.x,C.y,C.z,se.x,se.y,se.z,.034,.012);const ae=G*u(_,.14,.21),de=j&&Z<J?.68+.055*Math.sin(H*3.7):.82;me(se.x,se.y,se.z,ae*de,.84);for(let ce=0;ce<18;ce++){const he=ce*2.4+H,fe=(ce+.5)/9-1,ge=Math.sqrt(1-fe*fe),Ie=new L(Math.cos(he)*ge,fe*.84,Math.sin(he)*ge).multiplyScalar(ae);j&&Z<J&&(Ie.multiplyScalar(.93+.1*Math.cos(7*he)),Ie.y+=ae*.09);const Je=se.clone().addScaledVector(Ie,.53),Le=se.clone().add(Ie);K(se.x,se.y,se.z,Le.x,Le.y,Le.z,.011,.004);for(let bt=0;bt<Math.ceil(6+6*O);bt++){const ct=Le.clone().lerp(Je,W()*.42);Ke(f,ct.x,ct.y,ct.z,u(W,.55,2.25),Math.PI/2-he+u(W,-1.35,1.35),u(W,-.75,.75),u(W,.1,.18),St(W,Y%3===0?2:0))}}}}return F.push({x,z:M,r:.3}),te.push({x,z:M,kind:"cicada"}),I},at=(x,M,q)=>{const G=x+u(n,-.4,.4),T=M+u(n,-.4,.4);K(x,0,M,G,q,T,.26,.2,D),K(G,q-.6,T,G,q+.15,T,.3,.34,D);const j=26;for(let E=0;E<j;E++){const _=E%3===0,W=_?u(n,.35,.75):u(n,-.45,.1),I=E*2.399+n()*.25;Ke(p,G,q+(_?.12:0),T,W,I,u(n,-.15,.15),(_?.75:1)*u(n,.9,1.15),St(n,2))}F.push({x,z:M,r:.35})},st=(x,M,q)=>{K(x,0,M,x,q*.3,M,.12,.1);const G=new So(.06,.5,q-.7,10,6),T=G.getAttribute("position");for(let E=0;E<T.count;E++){const _=T.getY(E)/(q-.7)+.5,W=Math.sin(Math.min(1,(1-_)*1.25)*Math.PI*.5)*.5+.04,I=Math.atan2(T.getZ(E),T.getX(E)),R=W*(.9+.15*Math.sin(I*5+_*9));T.setXYZ(E,Math.cos(I)*R,T.getY(E),Math.sin(I)*R)}G.computeVertexNormals(),G.translate(x,.7+(q-.7)/2,M),g.push(G);const j=Math.round(1700*O);for(let E=0;E<j;E++){const _=n(),W=.6+_*(q-.6),I=.55*Math.sin(Math.min(1,(1-_)*1.25)*Math.PI*.5)*(.85+.25*n())+.05,R=n()*Math.PI*2;Ke(d,x+Math.cos(R)*I,W,M+Math.sin(R)*I,u(n,-1.2,0),R+Math.PI/2,u(n,-.5,.5),u(n,.13,.18),St(n,1))}},[Me,qe]=Q(Re,-2.93,-.24);if(!a(Me,qe,.3)){const x=Ee(22031),M=I=>{const R=Fe(I),J=S[S.length-1],{radialSegments:Z,tubularSegments:$}=J.parameters,X=J.getAttribute("position"),C=X.count-Z-1,Y=new qo,H=[];for(let ee=1;ee<Z-1;ee++)H.push(0,ee+1,ee);return Y.setFromPoints(Array.from({length:Z},(ee,se)=>new L().fromBufferAttribute(X,C+se))),Y.setIndex(H),Y.computeVertexNormals(),S.push(Y),{limb:R,steps:$,tube:J}},{tube:q}=M([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),G=q.getAttribute("position"),T=q.getAttribute("normal"),j=q.getAttribute("uv");for(let I=0;I<G.count;I++){const R=G.getY(I),J=T.getX(I),Z=T.getZ(I),$=J*Re.cx+Z*Re.cz,X=J*Re.ax+Z*Re.az;if(j.setXY(I,-2+.112*X,.112*$),R<=.01||R>=1.95)continue;const C=(ee,se)=>1-Nt.smoothstep(Math.abs(R-ee),0,se),Y=.025*C(.68,.66)-.017*C(1.42,.49),H=.021*C(.11,.21)+.009*C(.79,.17)+(.009+.021*Math.max(0,X+.35*$))*C(1.26,.24)+.012*C(1.8,.15);G.setXYZ(I,G.getX(I)+J*H+Re.cx*Y,R,G.getZ(I)+Z*H+Re.cz*Y)}M([[-2.91,-.14,1.98,.101],[-2.88,-.49,2.21,.09],[-2.86,-.88,2.33,.084],[-2.81,-1.04,2.31,.067]]),M([[-2.86,-.88,2.33,.058],[-2.77,-.86,2.41,.055],[-2.69,-.94,2.42,.044]]),M([[-2.94,-.07,2.25,.086],[-2.92,-.14,2.58,.07],[-2.98,-.11,2.95,.046]]),M([[-2.86,.36,2.56,.063],[-2.86,.65,2.66,.059],[-2.88,.91,2.86,.043]]);const E=Ee(22034),_=new L,W=(I,R,J)=>{const{limb:Z,steps:$}=M([I,R,J]),X=[];for(let Y=0;Y<11;Y++){const H=Z.getPointAt(1-Math.floor((10-Y)/2)/$),ee=Y*2.4+x(),se=u(x,.083,.235),ae=H.clone().add(new L(se*Math.sin(ee),u(x,-.08,.2),se*Math.cos(ee)));K(H.x,H.y,H.z,ae.x,ae.y,ae.z,.009,.003,S),X.push([H,ae])}const C=Math.round(162*O)+Math.round(59*O);for(let Y=0;Y<C;Y++){const[H,ee]=X[Y%X.length];_.lerpVectors(H,ee,u(E,.56,1));const se=Math.atan2(ee.x-H.x,ee.z-H.z)+2.4*Math.floor(Y/X.length),ae=Nt.smoothstep(_.y,2.58,3.32),de=St(E,1).multiplyScalar(u(E,.24,.55)+.19*ae);de.r*=1.1,de.b*=1.94,Ke(f,_.x,_.y,_.z,u(E,.9,2.67),se,u(E,-.72,.72),u(E,.13,.222),de)}};W([-2.88,-.49,2.21,.053],[-2.91,-.77,2.77,.039],[-2.85,-1.42,2.95,.014]),W([-2.92,-.14,2.58,.062],[-2.89,-.55,2.95,.05],[-2.94,-.92,3.35,.023]),W([-2.89,-.55,2.95,.032],[-2.73,-.93,2.87,.024],[-2.52,-1.1,3.17,.012]),W([-2.92,-.14,2.58,.041],[-2.72,-.41,3.1,.031],[-2.53,-.54,3.28,.009]),W([-2.98,-.11,2.95,.038],[-3.02,.09,3.17,.022],[-2.87,-.16,3.48,.01]),W([-2.94,-.07,2.25,.044],[-2.66,.11,2.97,.034],[-2.63,.29,3.25,.011]),W([-2.86,.36,2.56,.042],[-2.76,.53,3.06,.026],[-2.65,.68,3.35,.01]),W([-2.86,.65,2.66,.033],[-2.93,.85,3.02,.02],[-2.84,1.08,3.19,.007]),W([-2.88,.91,2.86,.036],[-2.83,1.18,2.79,.023],[-2.8,1.61,2.78,.009]),W([-2.88,.91,2.86,.034],[-2.62,1.19,3.12,.019],[-2.45,1.4,3.35,.009])}vt(-149.3,37,4.6,2.6,!0),vt(-147.2,42.8,4.2,2.4,!0),vt(-168.46,11.7,6,3.4,!1),vt(-163,15.9,5.2,3,!1);{const q=25*Math.PI/180,G=(E,_,W)=>new L(-175.35+E*Math.cos(q)+W*Math.sin(q),_,7-E*Math.sin(q)+W*Math.cos(q)),T=E=>{const _=E.map(([W,I,R])=>G(W,I,R));for(let W=1;W<_.length;W++){const I=_[W-1],R=_[W],J=E[W][3];K(I.x,I.y,I.z,R.x,R.y,R.z,E[W-1][3],J),P.push(new Dn(J,10,8).translate(R.x,R.y,R.z))}};T([[0,-.06,0,.24],[.03,.35,.02,.18],[.06,.8,.04,.16],[.04,1.25,.02,.15],[.02,1.65,0,.17]]),T([[.02,1.55,0,.14],[-.16,1.95,.04,.125],[-.36,2.4,.08,.11],[-.54,2.85,.1,.12],[-.62,3.05,.11,.135]]),T([[-.3,2.25,.06,.085],[-.48,2.48,-.1,.075],[-.62,2.68,-.18,.09]]),T([[.02,1.55,0,.145],[.18,2,-.02,.13],[.32,2.5,-.05,.115],[.45,2.98,-.04,.125],[.54,3.28,-.02,.14]]),T([[.28,2.38,-.04,.09],[.18,2.75,.14,.08],[.14,3.02,.22,.095]]);const j=Ee(122205);for(const[E,_,W,I]of[[-.62,3.05,.11,.135],[.54,3.28,-.02,.14],[.14,3.02,.22,.095]]){const R=G(E,_,W);for(let J=0;J<16;J++){const Z=J*2.4;Ke(f,R.x+I*.68*Math.cos(Z),R.y+I*.68,R.z+I*.68*Math.sin(Z),u(j,.2,1.4),Z,0,u(j,.07,.14),St(j,2))}}F.push({x:-175.35,z:7,r:.3}),te.push({x:-175.35,z:7,kind:"cicada"})}const Be=vt(-158.37,62.56,4,2.2,!0,!0);vt(-139,47,5,3,!1),vt(-166.5,79.7,4.2,2.4,!0);const dt=Kt();at(-188.4,75.6,9),dt();for(const[x,M,q]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12]])at(x,M,q);const ft=Kt();at(-190,12,10),st(-187.5,22,9),st(-187,18,8.5),ft(),vt(-193.2,20.6,5.7,3.6,!1);for(const[x,M,q]of[[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])st(x,M,q);const ut=(x,M,q)=>{for(let T=0;T<34;T++){const j=T/34,E=.15+j*1.15,_=new tt(u(n,.1,.14),u(n,.2,.25),u(n,.15,.19));Ke(m,x,.04,M,-E,T*2.399+n()*.2,0,q*(1.05-j*.45)*u(n,.9,1.1),_)}F.push({x,z:M,r:.35*q+.2})},nt=(x,M,q=1)=>{for(let G=0;G<12;G++){const T=n()*6.3,j=u(n,.1,.6);K(x,0,M,x+Math.sin(T)*Math.sin(j)*.5*q,Math.cos(j)*.5*q,M+Math.cos(T)*Math.sin(j)*.5*q,.012*q,.01*q),Ke(m,x+Math.sin(T)*Math.sin(j)*.5*q,Math.cos(j)*.5*q,M+Math.cos(T)*Math.sin(j)*.5*q,-j-.2,T,u(n,-.3,.3),u(n,.5,.75)*q,St(n,0))}for(let G=0;G<4;G++){const T=x+u(n,-.25,.25),j=u(n,.85,1.1)*q,E=M+u(n,-.25,.25);K(x,0,M,T,j,E,.009*q,.005*q),Ke(i,T,j,E,0,n()*6,1.4,.06,new tt(.8,.28,.03))}F.push({x,z:M,r:.4})},$t=Kt();at(-169.9,11.6,5.4),$t(),at(-169.7,28.4,4.3),nt(-178.87,26.5,2.4),nt(-178.15,26.19,2.1),nt(-172.2,28.4),ut(-178,28.1,.75);const Bt=Kt();ut(-183.1,12.5,.9),Bt(),ut(-169.4,12.2,.7);const Tt=(x,M,q,G,T,j,E=0,_=0)=>{const W=Math.hypot(q-x,G-M),I=(q-x)/W,R=(G-M)/W,J=new zo(W-E,T-.08,j-.1);if(_>0){const $=J.getAttribute("position");for(let X=0;X<$.count;X++)$.getX(X)<0&&$.setX(X,$.getX(X)+_)}J.rotateY(-Math.atan2(R,I)),J.translate((x+q-E*I)/2,(T-.08)/2,(M+G-E*R)/2),g.push(J);const Z=Math.round(W*j*260*O);for(let $=0;$<Z;$++){const X=u(n,0,W-E),C=n();let Y=u(n,-.5,.5)*j,H=u(n,.05,T);C<.4?H=T+u(n,-.04,.02):Y=(C<.7?-.5:.5)*j+u(n,-.03,.03);const ee=X<_?fo([d.mats,d.cols]):void 0;Ke(d,x+I*X-R*Y,H,M+R*X+I*Y,u(n,-1.5,1.5),n()*6.3,u(n,-1,1),.07*u(n,.8,1.2),St(n,1)),ee==null||ee()}for(let $=.3;$<W-E;$+=.6)F.push({x:x+I*$,z:M+R*$,r:j*.5+.05})};for(const[x,M,q]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const G=x<=.2?Kt(!0):void 0,T=x===3.1?4.75-x:0;Tt(...Q(yt,x,1.23),...Q(yt,M,1.23),q,.59,0,T);for(let j=x+.28;j<M;j+=.47){const[E,_]=Q(yt,j,1.11),W=j<x+T?Kt(!0):void 0;we(E,q-.1,_,.24,95,0,f,.072,{col:()=>new tt(.36,.45,.84),frac:.24,sc:i,size:.043}),W==null||W()}G==null||G()}{const x=Ee(22862540),M=new zo(2,2,2,27,9,6).toNonIndexed(),q=M.getAttribute("position");for(let ae=0;ae<q.count;ae++){const de=q.getX(ae),ce=q.getY(ae),he=q.getZ(ae),fe=Nt.smoothstep(ce,.35,1),ge=1-Nt.smoothstep(de,-1,-.74),Ie=1.63+1.49*de+ge*(.093*he*he+.06*fe),Je=Nt.smoothstep(Ie,2.02,3.1),Le=1.29-.15*ge+.044*Math.sin(Ie*5+he)+.024*Math.cos(13*Ie-he)-.047*he*he,bt=Nt.lerp(Le,1.46,Je),ct=ce===-1?-.01:.24+(bt-.24)*(.5+.5*ce),jt=Nt.clamp(.235+.2*Ie,.425,.835),At=1-Nt.smoothstep(ct-jt,.03,.35),r0=1.284+he*(.235-.042*fe-.046*ge)+.013*Math.sin(9*Ie+ce),o0=Nt.lerp(r0,1.23+.245*he,Je),lt=Nt.lerp(o0,.984+.009*Math.sin(13*Ie),At*Math.max(0,-he)),[gt,ht]=Q(yt,Ie,lt);q.setXYZ(ae,gt,ct,ht)}M.computeVertexNormals(),g.push(M);const G=new L,T=new L,j=new L,E=new L,_=new L,W=new L,I=new L,R=new U0,J=new L,Z=new L,$=Ee(25402286),X=Ee(22862541),C=new jo(G,T,j);for(let ae=0;ae<q.count;ae+=3){G.fromBufferAttribute(q,ae),T.fromBufferAttribute(q,ae+1),j.fromBufferAttribute(q,ae+2),C.getNormal(E);const de=-E.x*yt.cx-E.z*yt.cz,ce=-E.x*yt.ax-E.z*yt.az,he=Math.max(.08,de,ce*1.52,E.y*.55),fe=Math.floor(685*Math.sqrt(O)*C.getArea()*he+x());for(let ge=0;ge<fe;ge++){I.lerpVectors(G,T,x()).lerp(j,1-Math.sqrt(x()));const[Ie,Je]=mt(yt,I.x,I.z);if(I.y<Math.min(.87,Math.max(.45,.26+.2*Ie)))continue;W.set(0,1,0),Math.abs(E.y)>.94&&W.set(1,0,0),W.cross(E).normalize().applyAxisAngle(E,$()*Math.PI);const Le=Nt.smoothstep(I.y,.58,1.37),bt=Nt.smoothstep(Ie,2.16,3.1),ct=Nt.smoothstep(Ie,.31,2.95)*(.36+.64*Le),jt=St($,$()<.26+.55*ct?2:1).multiplyScalar((u($,.86,1.51)+.28*Le)*(1+.19*ct));jt.r*=1+.28*Le+.21*ct,jt.b*=1-.14*Le-.17*ct;for(const At of[-1,1]){_.copy(W).multiplyScalar(At).addScaledVector(E,u($,.27,.83)),_.y+=u($,-.21,.16)+.25*Le,_.normalize(),J.crossVectors(_,E).normalize().applyAxisAngle(_,u($,-.62,.62)),R.makeBasis(J,_,Z.crossVectors(J,_));const r0=.89*(Je-.921);R.scale(Z.setScalar(Math.min(r0,u($,.049-.01*bt,.09-.025*bt)))).setPosition(I),d.add(R,jt.clone().multiplyScalar(u($,.79,1.18)))}if(I.y>1.01&&Je<1.26&&X()<.031){const At=new tt(.35,.48,.91).multiplyScalar(u(X,.81,1.13));for(let r0=0;r0<4;r0++)Ke(i,I.x,I.y,I.z,X()*6,r0*2.4,X()*6,u(X,.024,.043),At)}}}const Y=new zo(2,2,2,20,9,5).toNonIndexed(),H=Y.getAttribute("position");for(let ae=0;ae<H.count;ae++){const de=H.getX(ae),ce=H.getY(ae),he=H.getZ(ae),fe=4.033+.941*de,ge=Nt.smoothstep(fe,3.1,3.44),Ie=Nt.smoothstep(fe,3.77,4.38),Je=Ie*Math.sin(Math.PI*Nt.clamp((fe-3.77)/1.31,0,1)),Le=he*he*Nt.smoothstep(ce,.48,1),ct=.588+(1.46+ge*(.029+.019*Math.sin(fe*9+he)-.043*Le)+Je*(.21-.109*Le+.016*Math.cos(21*fe))-.588)*(.5+.5*ce),jt=Nt.smoothstep(ct,.845,1.22),r0=1.23+(.245+ge*(.009*Math.sin(fe*11+ce)-.046*Le)+Je*(.02-.08*ce*ce))*he+ge*(.042-.018*Ie)*(1-jt),[o0,lt]=Q(yt,fe,r0);H.setXYZ(ae,o0,ct,lt)}Y.computeVertexNormals(),g.push(Y);const ee=Ee(22862544),se=Ee(22862555);for(let ae=0;ae<H.count;ae+=3){C.setFromAttributeAndIndices(H,ae,ae+1,ae+2),C.getNormal(E);const de=-E.x*yt.cx-E.z*yt.cz,ce=Math.max(0,de,E.y*.36),he=Math.floor(1990*Math.sqrt(O)*C.getArea()*ce+ee());for(let fe=0;fe<he;fe++){I.lerpVectors(G,T,ee()).lerp(j,1-Math.sqrt(ee()));const[ge,Ie]=mt(yt,I.x,I.z);if(I.y<.865)continue;const Je=Nt.smoothstep(ge,3.82,4.49),Le=u(ee,.042,.067)+Je*u(ee,.009,.032),bt=Math.min(Le,.88*(5.02-ge),.88*(Ie-.922));if(bt<.029)continue;W.set(0,1,0),Math.abs(E.y)>.94&&W.set(1,0,0),W.cross(E).normalize().applyAxisAngle(E,ee()*6.28),_.copy(W).addScaledVector(E,u(ee,.36,1.12)),_.y+=u(ee,-.17,.56),_.normalize(),J.crossVectors(_,E).normalize().applyAxisAngle(_,u(ee,-.58,.58)),R.makeBasis(J,_,Z.crossVectors(J,_)),R.scale(Z.setScalar(bt)).setPosition(I);const ct=Nt.smoothstep(I.y,.86,1.45),jt=Nt.smoothstep(ge+.055*Math.sin(18*I.y),4.13,4.97),At=St(ee,ee()<.81-.19*Je?2:0);At.r*=1.31+.19*ct-.09*Je,At.b*=.78-.09*ct+.12*Je,At.multiplyScalar((u(ee,.94,1.82)+ct*.42)*(.8+.2*ct)*(1-.35*jt)),d.add(R,At),de>.55&&se()<Je*(.13+.32*jt)*ct&&(_.applyAxisAngle(E,u(se,1.45,3.17)),J.crossVectors(_,E).normalize(),R.makeBasis(J,_,Z.crossVectors(J,_)),R.scale(Z.setScalar(bt*u(se,.72,.98))).setPosition(I),d.add(R,At.multiplyScalar(u(se,1.15,1.45))))}}}const pt=Ee(31702363),u0=[];for(const x of[-1,1]){const M=Q(Xt,-.3,x*1.6),q=Q(Xt,-3.7,x*1.6),G=x>0,T=d.mats.length;Tt(...M,...q,G?1.1:.74,.68),(E1=g.pop())==null||E1.dispose();const j=new zo(2,2,2,32,7,8).toNonIndexed(),E=j.getAttribute("position");for(let X=0;X<E.count;X++){const C=E.getX(X),Y=E.getY(X),H=E.getZ(X),ee=.5+.5*Y,se=Nt.smoothstep(C,.76,1),de=(G?.159+.056*Nt.smoothstep(ee,.03,.21):.182+.021*Math.cos(14*C)-.082*Y*Y)*(1-.19*ee**7),ce=(G?.375-.156*Nt.smoothstep(ee,.07,.27):.36)*(1-C)/2+1.8*(1+C)+se*de*Math.sqrt(Math.max(0,1-H*H)),he=G?1.63-.087*ce-.061*H*H+.042*Math.sin(5*ce+H)-.09*se:.135+.4*Math.exp(-((ce-.68)**2)/.32)+.053*Math.sin(8*ce)+.026*Math.cos(17*ce+H),fe=Nt.lerp(G?.448:-.009,he,ee),[ge,Ie]=Q(Xt,-ce,1.6*x-H*de+.008*Math.sin(11*ce+Y));E.setXYZ(X,ge,fe,Ie)}j.computeVertexNormals(),g.push(j);const _=new jo,W=new L,I=new L,R=new L,J=new L,Z=new L(0,1,0);let $=T;for(let X=0;X<E.count;X+=3){if(_.a.fromBufferAttribute(E,X),_.b.fromBufferAttribute(E,X+1),_.c.fromBufferAttribute(E,X+2),_.getNormal(W),W.y<-.6)continue;const C=-x*(W.x*Xt.cx+W.z*Xt.cz),Y=Math.max(.35,C,W.y*.81),H=Math.floor(575*Math.sqrt(O)*Y*_.getArea()+pt());for(let ee=0;ee<H;ee++){if(I.lerpVectors(_.a,_.b,pt()).lerp(_.c,1-Math.sqrt(pt())),I.y<(G?.568:.039))continue;const[se,ae]=mt(Xt,I.x,I.z);if(se>-.32)continue;J.copy(Math.abs(W.y)>.95?new L(1,0,0):Z).cross(W).normalize().applyAxisAngle(W,pt()*Math.PI*2),R.copy(J).addScaledVector(W,u(pt,.44,1.41)),R.y+=u(pt,-.48,.21),R.normalize(),J.crossVectors(R,W).normalize().applyAxisAngle(R,u(pt,-.58,.58));const de=Math.min(3.6,Math.max(.6,Math.round(-se/.6)*.6)),ce=se>-.87?.12:.389-Math.hypot(se+de,ae-1.6*x),he=Math.min(u(pt,.053,.091),ce/1.1,(I.y-(G?.508:0))/1.1),fe=new U0().makeBasis(J,R,J.clone().cross(R)).scale(new L(he,he,he)).setPosition(I),ge=St(pt,pt()<.36?2:1).multiplyScalar(u(pt,.68,1.49));ge.r*=1.21,$<d.mats.length?(d.mats[$]=fe,d.cols[$++]=ge):u0.push([fe,ge])}}}Tt(Qt.x0+.6,Qt.z1-.55,Qt.x1-2.2,Qt.z1-.55,.85,.7);const x0=Kt();Tt(Qt.x0+.5,Qt.z0+.8,Qt.x0+.5,Qt.z1-2.6,.95,.7),x0();const D0=Kt();Tt(Qt.x0+1.2,Qt.z0+.5,Qt.x1-3,Qt.z0+.5,.8,.6),D0();for(const[x,M]of[[$2,Xr],[V2,c1]]){const q=M===c1,G=Ee(q?22062204:22052204),{inset:T,depth:j=.7,height:E=.9}=x;for(const _ of x.edges){const{solid:W,len:I,dx:R,dz:J,rise:Z,point:$}=M[_];for(const[X,C]of W){const Y=X+(q&&_===4?.48:X>0?.12:_===0?.15:-.08),H=C-(q?_===2?.48:_===8?.84:-.08:C<I||_===1?.12:_===6?.15:-.08),[ee,se]=$((Y+H)/2,T),ae=new zo(H-Y,E-.075,j-.12);ae.rotateY(-Math.atan2(J,R)),g.push(ae.translate(ee,Z+(E-.075)/2,se));for(let de=0;de<(H-Y)*650*O;de++){const ce=u(G,Y,H),he=G(),fe=E+.025*Math.sin(ce*6)+.013*Math.sin(ce*11),ge=he<.38?fe+u(G,-.036,.02):u(G,.09,fe),Ie=he<.38?u(G,-.5,.5):he<.82?-.46:.46,[Je,Le]=$(ce,T+j*Ie+u(G,-.025,.025)),bt=St(G,G()<.22?2:1).multiplyScalar(.64+.52*ge);Ke(d,Je,Z+ge,Le,G()*6,de*2.4,G()*6,u(G,.052,.092),bt)}}}}{const x=(I,R,J)=>{const[Z,$]=Q(Xt,I,R);return new L(Z,J,$)},M=(I,R,J)=>{const Z=new Xs(I),$=6*(I.length-1),X=[],C=[],Y=[],H=(R[0]+R[R.length-1])*.5;for(let de=0;de<=$;de++){const ce=Z.getPoint(de/$),he=Math.min(I.length-2,Math.floor(de/6)),fe=Nt.lerp(R[he],R[he+1],de/6-he);for(let ge=0;ge<J;ge++){const Ie=ge*2*Math.PI/J,Je=.032*Math.sin(5*Ie+de*.113)+.022*Math.cos(9*Ie-de*.12),Le=fe*(1+Je+.031*Math.sin(2.44*de+2*Ie));if(Y.push(-2+H*Math.cos(Ie),H*Math.sin(Ie)),X.push(ce.x+Le*Math.cos(Ie),ce.y+(de===0||de===$?0:.008*Math.sin(3*Ie+de)),ce.z+Le*Math.sin(Ie)),de===$)continue;const bt=de*J+ge,ct=de*J+(ge+1)%J;C.push(bt,bt+J,ct,ct,bt+J,ct+J)}}const ee=$*J,se=ee+J;X.push(...I[0].toArray(),...I[I.length-1].toArray());for(let de=0;de<J;de++){const ce=(de+1)%J;C.push(se,de,ce,se+1,ee+ce,ee+de)}const ae=new qo;ae.setAttribute("position",new I0(X,3)),Y.push(-2,0,-2,0),ae.setAttribute("uv",new I0(Y,2)),ae.setIndex(C),ae.computeVertexNormals(),P.push(ae)},q=x(-6.022,1.554,2.236),G=x(-5.93,1.078,2.84),T=x(-5.75,.55,3.5),j=x(-5.88,.046,4.39),E=x(-5.49,1.26,3.946);M([x(-7.567,1.724,-.051),x(-7.28,1.66,.6),x(-6.78,1.619,1.25),x(-6.36,1.58,1.75),q,G,T],[.202,.177,.161,.146,.142,.123,.109],20),M([G,x(-5.993,.71,3.491),j],[.086,.072,.054],12),M([q,x(-5.711,1.624,2.903),x(-5.638,1.463,3.268),E],[.107,.092,.074,.056],12);const _=Ee(31702974),W=(I,R,J)=>{const Z=_()*6.28;for(let $=0;$<R;$++){const X=$/(R-1),C=-2.49+2.69*X+u(_,-.17,.17),Y=Z+2.4*$+u(_,-.146,.146),H=J*u(_,.69,1)*(1-.35*(1-X)**4),ee=St(_,2).multiplyScalar(u(_,.71,1.32)*(1-.57*X));ee.r*=1.13+.89*X**6,ee.b*=.78,Ke(_0,I.x,I.y,I.z,C,Y,u(_,-.36,.36),H,ee)}};W(T,104,1.175),W(j,87,1.034),W(E,78,.96)}{const x=20*Math.PI/180,M=Math.cos(x),q=Math.sin(x),G=Math.round(9e3*O);for(let T=0;T<G;T++){const j=u(n,Qt.x0+.9,Qt.x1-.3),E=u(n,Qt.z0+.9,Qt.z1-1);if(pa(j,E))continue;const _=new tt(u(n,.05,.1),u(n,.12,.2),u(n,.025,.045)),W=u(n,-.35,.35),I=n()*6.3,R=u(n,-.3,.3),J=u(n,.06,.11),Z=j+169.65,$=E-18.1;Math.abs(M*Z-q*$)<.59+.06&&Math.abs(q*Z+M*$)<.42+.06||Ke(v,j,0,E,W,I,R,J,_)}}for(const x of q1.trees.slice(1)){const[M,q]=x.point;K(M,0,q,M,x.trunk+.54,q,.065,.04),we(M,x.trunk+x.crownHeight/2,q,x.crown/2,960,1,f,.076),F.push({x:M,z:q,r:.15})}for(const x of gs.cypresses)st(x.at[0],x.at[1],x.height);for(const x of Ds.planters){const M=x.id===gs.lamp.bed?Kt(!0):void 0,q=(x.o[0]+x.o[1])/2;Tt(...Q(to,x.s[0],q),...Q(to,x.s[1],q),x.planting.height,.34);for(let G=x.s[0]+.2;G<x.s[1];G+=.37){const[T,j]=Q(to,G,q),E=x.id==="elena-south-east-bed-mouth"&&G<1.8,_=u(m0,1.14,1.38);we(T,E?_-.075:_,j,E?.159:.245,126,0,f,.068,{col:()=>new tt(.85,.15,.025),frac:.12,sc:i,size:.044})}M==null||M()}{const x=Ee(23302358),M=Ee(23302367),q=new zo(2,2,2,32,10,4).toNonIndexed(),G=q.getAttribute("position");for(let fe=0;fe<G.count;fe++){const ge=G.getX(fe),Ie=G.getY(fe),Je=G.getZ(fe),Le=1-Nt.smoothstep(ge,-1,-.72),bt=Nt.smoothstep(Ie,.38,1),ct=3.51+1.64*ge+Le*.07*Je*Je-.035*(1-Le)*bt,At=.097+(1.28-.94*Le+.042*Math.cos(6*ct+Je)+.026*Math.sin(15*ct)-.042*Je*Je-.097)*(.5+.5*Ie),r0=Nt.smoothstep(At,.16,.39),o0=.012*Math.sin(11*ct+5*Ie),lt=-1.125+.072*Je+r0*(.041-.014*bt+o0+Je*(.047-.021*bt-.021*Le)),[gt,ht]=Q(to,ct,lt);G.setXYZ(fe,gt,At,ht)}q.computeVertexNormals(),g.push(q);const T=new jo,j=new L,E=new L;for(let fe=0;fe<G.count;fe+=3){T.setFromAttributeAndIndices(G,fe,fe+1,fe+2),T.getNormal(j);const ge=j.x*to.cx+j.z*to.cz,Ie=Math.max(ge,Math.abs(j.x*to.ax+j.z*to.az),j.y,0),Je=Math.floor(T.getArea()*Ie*2130*Math.sqrt(O)+x());for(let Le=0;Le<Je;Le++){E.lerpVectors(T.a,T.b,x()).lerp(T.c,1-Math.sqrt(x()));const[,bt]=mt(to,E.x,E.z),ct=Math.min(u(x,.052,.085),.87*(bt+1.222),.87*(E.y-.153));if(ct<.036)continue;const jt=St(x,x()<.24?2:0).multiplyScalar(u(x,.86,1.53)+.32*E.y);if(Ke(d,E.x,E.y,E.z,u(x,.34,2.57),x()*6.28,x()*6.28,ct,jt),E.y>1.13&&ge>.2&&M()<.012)for(let At=0;At<4;At++)Ke(i,E.x,E.y,E.z,M()*6,At*2.4,M()*6,.036,new tt(.87,.081,.018))}}const _=Ee(23302196),W=gs.lamp,I=m.geo.getAttribute("position");for(const[fe,ge,Ie]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let Je=0;Je<46;Je++){const[Le,bt]=Q(to,fe+u(_,-.036,.036),ge+u(_,-.018,.018)),ct=u(_,.54,1.18)*Ie;Ps.set(-u(_,.16,1.08),2.4*Je,u(_,-.3,.3),"YXZ"),Vs.compose(Cn.set(Le,.104,bt),jn.setFromEuler(Ps),$s.setScalar(ct));let jt=!0;for(let At=0;At<I.count;At++){E.fromBufferAttribute(I,At).applyMatrix4(Vs);const[r0,o0]=mt(to,E.x,E.z),lt=.094*ct*Math.abs(I.getY(At));if(o0-lt<-1.239||o0+lt>-.856||Math.hypot(r0-W.s,o0-W.o)<.096+lt||E.y-lt<.168&&(r0-lt<.982||o0-lt<-1.218||o0+lt>-1.032)){jt=!1;break}}jt&&m.add(Vs,St(_,2).multiplyScalar(u(_,.71,1.85)))}const R=Ee(2265067);for(let fe=0;fe<24;fe++){const[ge,Ie]=Q(to,1.143+u(R,-.012,.012),-1.541+u(R,-.012,.012)),Je=u(R,.19,1.03);Ke(m,ge,-.001,Ie,-Je,.55+u(R,-.23,.305),u(R,-.09,.09),u(R,.073,.114)+.033*Je,St(R,2).multiplyScalar(u(R,.82,1.68)))}const J=(fe,ge,Ie)=>{const[Je,Le]=Q(to,fe,ge);return new L(Je,Ie,Le)},Z=Ee(22872330),$=new L,X=(fe,ge,Ie,Je)=>K(fe.x,fe.y,fe.z,ge.x,ge.y,ge.z,Ie,Je),C=[1.848,-1.073,1.288];let Y=J(1.88,-1.146,.096);for(const[fe,ge,Ie,Je]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...C,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const Le=J(fe,ge,Ie);X(Y,Le,.015,.011),Y=Le;for(let bt=0;bt<4;bt++){const ct=fe-Je*(1-.45*bt),jt=bt===0?-.963:u(Z,-1.09,-.976),At=J(ct,jt,Ie+u(Z,-.075,.156));X(Le,At,.007,.003);for(let r0=0;r0<Math.round(48*O);r0++)$.lerpVectors(Le,At,Z()),Ke(f,$.x,$.y,$.z,Z()*3,2.4*r0,Z()*6,u(Z,.038,.081),St(Z).multiplyScalar(u(Z,.92,1.64)));if(bt===0&&(Ie<.4||Ie>1.2))for(let r0=0;r0<9;r0++)$.lerpVectors(Le,At,u(Z,.7,1)),Ke(i,$.x,$.y,$.z,2.4*r0,Z()*6,Z()*6,u(Z,.023,.043),new tt(.92,u(Z,.035,.14),.012))}}const H=Ee(22872358),ee=(fe,ge,Ie,Je=1)=>{const Le=new L,bt=new L,ct=new L,jt=new L,At=new L,r0=new U0;let o0=H()*Math.PI;for(const[lt,gt,ht]of ge){const _t=J(lt,gt,ht);X(fe,_t,Ie,.76*Ie),Ie*=.76,Le.subVectors(_t,fe).normalize();const Lt=.011/(O*fe.distanceTo(_t));for(let Ht=Lt*H();Ht<1;Ht+=Lt*u(H,.49,1.69)){$.lerpVectors(fe,_t,Ht),o0+=u(H,.88,2.18),bt.set(0,1,0),Math.abs(Le.y)>.93&&bt.set(1,0,0),bt.cross(Le).normalize().applyAxisAngle(Le,o0);const It=Je*u(H,.039,.067)*(.83+Math.min(.25,55*Ie));for(const wt of[-1,1]){ct.copy(bt).multiplyScalar(wt).applyAxisAngle(Le,u(H,-.35,.35)),ct.addScaledVector(Le,u(H,.16,.85)),ct.y+=u(H,-.24,.42),ct.normalize(),jt.crossVectors(ct,Le).normalize().applyAxisAngle(ct,u(H,-.89,.89)),r0.makeBasis(jt,ct,At.crossVectors(jt,ct)),r0.scale(At.setScalar(It*u(H,.72,1.07))).setPosition($);const Ut=St(H,H()<.3?2:0).multiplyScalar(u(H,.79,1.53));f.add(r0,Ut)}}fe=_t}return fe},se=ee(J(...C),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),ae=ee(se,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),de=ee(se,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);ee(ae,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),ee(ae,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const ce=ee(J(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),he=ee(ce,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);ee(ce,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),ee(ce,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),ee(he,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),ee(he,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),ee(he,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),ee(de,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),ee(de,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const x of wa){const[M,q,G,T]=x;for(let j=0;j<3800*O;j++){const E=n(),_=n(),W=C=>(1-_)*(M[C]+(q[C]-M[C])*E)+_*(T[C]+(G[C]-T[C])*E),I=W(0),R=W(1),J=u(n,-.38,.38),Z=n()*6.28,$=u(n,.035,.076),X=St(n,2);Math.hypot(I+154.68,R-61.42)<.445||Ke(v,I,.098,R,J,Z,0,$,X)}}{const x=Ee(23422539);for(let M=0;M<3;M++){const q=M*2.4;for(let G=0;G<5;G++){const T=q+u(x,-.35,.39),j=.094+.016*G+u(x,-.007,.007),E=new Ho(1,0);E.scale(u(x,.013,.027),u(x,.007,.014),u(x,.021,.043)),E.rotateY(T+u(x,-.82,.82)),E.translate(A0+j*Math.sin(T),.095,C0+j*Math.cos(T)),b.push(E)}}for(let M=0;M<37;M++){const q=x()*Math.PI*2,G=u(x,.137,.257),T=A0+G*Math.sin(q),j=C0+G*Math.cos(q),E=x()<.39,_=Math.floor(u(x,3,8));for(let W=0;W<_;W++){const I=E?new tt(.29,.19,.058):St(x,2),R=u(x,.022,.047);Ps.set(u(x,.43,1.26),q+W*2.4,u(x,-.21,.21),"YXZ"),Cn.set(T+u(x,-.009,.009),.097,j+u(x,-.009,.009)),$s.set(R*u(x,1.55,2.65),R,R),v.add(Vs.compose(Cn,jn.setFromEuler(Ps),$s),I.multiplyScalar(u(x,.61,1.32)))}}}for(const x of[-1,1]){const[M,q]=Q(R0,-1.55,x*1.34);for(let j=0;j<24;j++)Ke(c,M,c0+.08,q,-u(m0,.14,.83),j*2.4,0,u(m0,.65,1.42),St(m0,0));const[G,T]=Q(R0,Eo-1.65,x*.83);A.obox(G,T,1,0,.013,.013,2.82,3.46),we(G,2.78,T,.36,325,1,f,.075);for(let j=0;j<6;j++){const E=j*2.39;for(let _=0;_<11;_++)Ke(f,G+Math.cos(E)*.22,2.73-_*.05,T+Math.sin(E)*.22,2.1,E+_,0,.135,St(m0,0))}}at(-122.57,81.95,7.1),vt(-138.07,82.45,4.3,2.2,!0),vt(-142.07,86.45,5.7,3.4,!1),vt(-139.07,98.45,5.5,2.6,!1);for(const[x,M]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])nt(x,M,2.6);Tt(-138.64,90.42,-134.84,98.71,1.44,.8);for(let x=0;x<32;x++){const M=x/32,q=-138.39+M*3.68,G=90.36+M*8.22;we(q,u(m0,1.27,1.48),G,u(m0,.21,.32),90,1,f,.085,{col:()=>new tt(.71,.024,.04),frac:.085,sc:i,size:.057})}Tt(-134.96,98.59,-136.61,99.59,1.42,.66);for(let x=0;x<9;x++)we(-134.95-x*.2,1.37,98.66+x*.12,.235,80,1,f,.08,{col:()=>new tt(.71,.024,.04),frac:.09,sc:i,size:.055});Tt(-135.95,83.3,-125,82.1,1.15,.65),Tt(-124.9,82.1,-118.3,83.5,1.14,.69),Tt(-118.2,86.22,-117.1,93.57,1.04,.85),Tt(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[x,M]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])nt(x,M,2.38);vt(-112.4,84.9,5.7,3.3,!1),at(-111.8,89.3,8.7),st(-115.2,86.8,5.4);const t0=Ee(23612202);for(const x of[-1,1]){const M=(E,_,W)=>{const[I,R]=Q(Re,no.a0+E,x*_);return[I,Oe+W,R]},q=M(.58,1.18,0),G=M(.26,1.09,1.19),T=M(.205,.99,2.28);K(...q,...G,.031,.019),K(...G,...T,.019,.013);const j=x>0?6:3;for(let E=0;E<j;E++){const _=.24+.77*E/(j-1),W=x>0&&(E===2||E===4||E===5),I=M(.095,_+.08,2.47+t0()*.055),R=M(-.21,_,W?2.74+t0()*.26:2.45+t0()*.12);K(...T,...I,.01,.007),K(...I,...R,.007,.004);const J=M(-.25,_-.08,R[1]-Oe-.16);K(...R,...J,.004,.002);for(const[Z,$]of[[I,R],[R,J]])for(let X=0;X<29*O;X++){const C=t0(),Y=Z[0]+C*($[0]-Z[0]),H=Z[1]+C*($[1]-Z[1]),ee=Z[2]+C*($[2]-Z[2]);Ke(f,Y,H,ee,t0()*3,X*2.4,t0()*6,u(t0,.064,.125),St(t0,1).multiplyScalar(u(t0,.78,1.68))),W&&X%4===0&&Ke(l,Y,H,ee,t0()*6,t0()*6,t0()*6,.078,Bo(t0))}}}const Wt=Ee(2361),Rt=(x,M,q=.065)=>{const[G,T]=Q(Re,no.a1-q,x);return[G,Oe+M,T]},E0=Rt(-.74,.65),F0=Rt(-.49,1.06);K(...Rt(-1.09,0,.2),...E0,.026,.018),K(...E0,...F0,.018,.012);for(const x of[-.96,-.69,-.38,-.16,.31,.72,.94]){const M=Rt(x*.78-.13,u(Wt,1.43,1.89)),q=Rt(x,u(Wt,1.94,2.24),.1);K(...F0,...M,.008,.005),K(...M,...q,.005,.002);for(let G=0;G<42*O;G++){const T=Wt(),j=M[0]+T*(q[0]-M[0]),E=M[1]+T*(q[1]-M[1]),_=M[2]+T*(q[2]-M[2]);Ke(f,j,E,_,Wt()*3,G*2.4,Wt()*6,u(Wt,.055,.098),St(Wt,1))}}const J0=(x,M,q,G,T,j,E)=>{const _=M<0||x<0,W=_?.138:.385,I=Ee(E),R=new Ho(1,3),J=R.getAttribute("position"),Z=Y=>Math.sign(Y)*Math.pow(Math.abs(Y),_?.47:.86),$=W+T*.42;for(let Y=0;Y<J.count;Y++){const H=J.getX(Y),ee=J.getY(Y),se=J.getZ(Y),ae=Math.sin(8*H+4*ee+12*se+E),de=M+G*Z(se),[ce,he]=Q(ro,-x+q*Z(H)+.0101*de,de);J.setXYZ(Y,ce,$+T*Z(ee)*(.58+.045*ae),he)}R.computeVertexNormals(),g.push(R);const X=new L,C=new L;for(let Y=0;Y<j*O;Y++){const H=3*Math.floor(I()*J.count/3);if(X.fromBufferAttribute(J,H).lerp(C.fromBufferAttribute(J,H+1),I()),X.lerp(C.fromBufferAttribute(J,H+2),1-Math.sqrt(I())),X.y<(_?.198:W+.004))continue;const ee=Nt.smoothstep(X.y,$,W+T),se=St(I,1).multiplyScalar(u(I,.65,1.28)+.46*ee);_||se.multiplyScalar(.68),se.r*=1.18+.3*ee,Ke(d,X.x,X.y,X.z,u(I,.25,1.82),Y*2.4,I()*6.28,u(I,.036,_?.063:.074),se)}};J0(1.128,-1.347,.162,.382,.235,2950,28001),J0(1.38,-1.128,.205,.161,.224,1820,28002);const L0=fo([g,d.mats,d.cols]),ls=d.mats.length;J0(1.17,1.27,.16,.22,.13,400,29671),J0(1.46,1.55,.21,.18,.16,460,29672),J0(1.23,1.91,.19,.22,.19,510,29673);const Go=d.mats.length-ls;L0();{const x=Ee(29672800),M=[],q=(T,j,E)=>{const[_,W]=Q(ro,-T,j);return new L(_,E,W)};for(const[T,j]of[[1.162,1.22],[1.607,1.162],[1.127,1.64],[1.248,2.117],[1.393,2.57]]){const E=q(T,j,.369);for(let _=0;_<12;_++){const W=x()*6.28,I=q(T+.109*Math.cos(W),j+.119*Math.sin(W),u(x,.457,.662));K(E.x,E.y,E.z,I.x,I.y,I.z,.004,.001),M.push([E,I])}}const G=new L;for(let T=0;T<Go;T++){const[j,E]=M[T%M.length];G.lerpVectors(j,E,u(x,.46,1));const _=St(x,1).multiplyScalar(u(x,.32,.74));_.r*=1.36,Ke(d,G.x,G.y,G.z,u(x,.39,1.84),T*2.4,x()*6.28,u(x,.046,.091),_)}}for(const[x,[M,q,G,T]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())J0(-1.15,M,G,q,T,610,21970+x);const Uo=Ee(2197),Xo=Ee(2799),hs=[],ts=(x,M,q)=>{const[G,T]=Q(ro,x+.0101*M,M);return new L(G,q,T)},qs=(x,M,q)=>{K(x.x,x.y,x.z,M.x,M.y,M.z,q?.005:.009,.002,q?P:hs);const G=new L,T=Math.round((q?16:24)*O);for(let j=0;j<T;j++){G.lerpVectors(x,M,.09+.91*(j+1)/T);const E=q?u(Xo,.22,1.44):u(Xo,1.32,2.68),_=q?u(Xo,.031,.068):u(Xo,.075,.148),W=St(Xo,1).multiplyScalar(u(Xo,.54,1.26));q?W.multiply(new tt(1.74,1.11,1.44)):W.multiply(new tt(1.48,1.23,1.06)),Ke(q?d:f,G.x,G.y,G.z,E,2.4*j,Xo()*6.28,_,W)}};for(let x=0;x<28;x++){const M=-1.53+x*.112,q=ts(1.15,M,.115),G=ts(u(Uo,1.1,1.19),M,u(Uo,.19,.28));K(q.x,q.y,q.z,G.x,G.y,G.z,.014,.009);for(let T=0;T<6;T++){const j=ts(u(Uo,1.01,1.3),M+u(Uo,-.096,.096),u(Uo,.34,.43)+.027*Math.cos(x*.45));qs(G,j,!0)}}const os=x=>Fe(x.map(([M,q,G,T])=>{const j=ts(M,q,G),[E,_]=mt(Re,j.x,j.z);return[E,_,G,T]}),hs),ni=[os([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),os([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];os([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),os([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),os([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),os([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const xn=Ee(21972799);for(const[x,M]of ni.entries()){const q=x===0?11:31;for(let G=0;G<q;G++){const T=M.getPointAt((x===0?.59:.38)+(x===0?.41:.62)*G/(q-1)),[j,E]=mt(ro,T.x,T.z),_=ts(u(Uo,1.38,1.66),E+u(Uo,-.13,.13),T.y+u(Uo,-.33,.26));qs(T,_,!1);const W=T.clone().lerp(_,.64);qs(W,ts(j-.0101*E-.12,E+u(Uo,-.16,.16),_.y+.14),!1);const I=2+Math.floor(4*xn());for(let R=0;R<I;R++){const J=T.clone().lerp(_,u(xn,.22,.98)),Z=ts(u(xn,1.26,1.62),E+u(xn,-.12,.12),J.y+u(xn,-.23,.09));qs(J,Z,!1)}}}{const x=Rn.walls.find($=>$.id===gs.sign.wall),[M,q]=x.points,G=b0(M,[q[0]-M[0],q[1]-M[1]]),T=($,X,C)=>{const[Y,H]=Q(G,$,-x.thickness/2-C);return new L(Y,X,H)},j=Ee(23422286),E=Ee(22862342),_=($,X,C,Y,H)=>{K($.x,$.y,$.z,X.x,X.y,X.z,C,Y);const ee=new L;for(let se=0;se<Math.round(H*O);se++){ee.lerpVectors($,X,j());const ae=St(j,1).multiplyScalar(u(j,.85,1.72));Ke(f,ee.x,ee.y,ee.z,u(j,.44,2.62),se*2.4,u(j,-.8,.8),u(j,.041,.083),ae)}},W=T(1.76,.064,.29),I=T(1.65,.52,.139),R=T(1.71,.93,.115),J=T(1.44,1.34,.136);_(W,I,.026,.019,8),_(I,R,.019,.014,16),_(R,J,.014,.009,25);const Z=[[J,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[J,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[R,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[I,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[$,X]of Z){let C=$;for(const[Y,[H,ee]]of X.entries()){const se=T(H,ee,u(j,.11,.195));_(C,se,.009-.0014*Y,.006-.001*Y,Y===0?19:10);const ae=T(H+.04,ee+u(j,-.07,.054),u(j,.2,.26));_(se,ae,.003,.001,12);const de=ee>1?5:3;for(let ce=0;ce<de;ce++){const he=C.clone().lerp(se,(ce+.5)/de),[fe]=mt(G,he.x,he.z),ge=T(fe+u(E,-.035,.075),Math.min(1.51,he.y+u(E,-.108,.072)),u(E,.206,.312));_(he,ge,.003,.001,29)}C=se}}for(let $=0;$<52;$++){const X=T(u(j,1.42,1.95),.07,u(j,.255,.36)),C=T(u(j,1.16,2.17),u(j,.24,.56),u(j,.15,.56));_(X,C,.007,.002,23)}}{const x=Ee(228719),M=Ee(228759),q=new Ho(1,2),G=q.getAttribute("position"),T=$=>Math.sign($)*Math.pow(Math.abs($),.65);for(let $=0;$<G.count;$++){const X=T(G.getX($)),C=T(G.getY($)),Y=T(G.getZ($)),[H,ee]=Q(V,-1.014+.29*X,-.952+.052*Y),se=.348-.045*X+.014*Math.sin(7*X+3*Y);G.setXYZ($,H,.052+(.5+.5*C)*(se-.052),ee)}q.computeVertexNormals(),g.push(q);for(const[$,X]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let C=0;C<9;C++){const[Y,H]=Q(V,$+u(x,-.021,.021),u(x,-.974,-.935)),ee=C%3-1,[se,ae]=Q(V,$+u(x,-.038,.043),-.948+ee*.047+u(x,-.013,.013)),de=X+u(x,-.032,.023)-.022*Math.abs(ee);K(Y,0,H,se,de,ae,.003,.001);for(let ce=0;ce<3;ce++)Ke(f,se,de,ae,u(x,.46,1.37),C*1.84+ce*2.14,u(x,-.49,.49),u(x,.029,.048),St(x,2))}const j=new jo,E=new L,_=new L,W=new L,I=new L,R=new L,J=new U0,Z=Ee(228764);for(let $=0;$<G.count;$+=3){j.setFromAttributeAndIndices(G,$,$+1,$+2).getNormal(_);const X=-_.x*V.cx-_.z*V.cz,C=_.x*V.ax+_.z*V.az,Y=Math.max(.09,X,-C,.87*_.y),H=Math.floor(5400*Math.sqrt(O)*j.getArea()*Y+M());for(let ee=0;ee<H;ee++){E.lerpVectors(j.a,j.b,M()).lerp(j.c,1-Math.sqrt(M()));const se=E.y<.177;if(se&&(E.y<.074||X<.15))continue;const ae=se?Z:M;W.set(0,1,0),Math.abs(_.y)>.95&&W.set(1,0,0),W.cross(_).normalize().applyAxisAngle(_,ae()*6.28).addScaledVector(_,u(ae,.29,.96)).normalize(),I.crossVectors(W,_).normalize().applyAxisAngle(W,u(ae,-.64,.64)),J.makeBasis(I,W,R.crossVectors(I,W));const[de,ce]=mt(V,E.x,E.z),he=Math.min(u(ae,.037,.059),.88*(de+1.356),.88*(-.818-ce)),fe=St(ae,2).multiplyScalar(u(ae,.65,1.31)+.48*Nt.smoothstep(E.y,.21,.39));fe.r*=1.23,fe.b*=.63,f.add(J.scale(R.setScalar(he)).setPosition(E),fe)}}}{const x=Ee(23582367),M=Ee(21962245),q=(X,C,Y)=>{const[H,ee]=Q(V,X,C);return new L(H,Y,ee)},G=X=>{Fe(X.map(([ee,se,ae,de])=>{const[ce,he]=mt(Re,...Q(V,ee,se));return[ce,he,ae,de]}),hs);const[C,Y,H]=X[X.length-1];return q(C,Y,H)},T=(X,C,Y,H)=>K(X.x,X.y,X.z,C.x,C.y,C.z,Y,H,hs);G([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const j=G([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),E=G([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),_=G([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),W=[[j,-.862,.51,2.72],[j,-.96,.73,2.98],[j,-1.18,.64,3.18],[j,-1.29,.91,2.92],[j,-1.33,.37,3.14],[_,-1.13,1.09,3.22],[_,-1.39,.82,3.435],[_,-1.63,.51,3.43],[_,-1.71,1.1,3.16],[_,-1.89,.81,3.448],[E,-1.66,.56,2.81],[E,-1.93,.42,3.15],[E,-2.18,.59,3.01],[E,-2.12,.88,3.31],[E,-2.02,1.09,2.94],[E,-1.99,.56,2.76],[j,-1.21,.65,2.635],[_,-1.66,.69,3.2],[E,-1.99,.59,3.3]],I=new L;for(const[X,C,Y,H]of W){const ee=q(C,Y,H);T(X,ee,u(x,.009,.015),.006);for(let se=0;se<12;se++){const ae=se*2.4+u(x,-.44,.44),de=u(x,.072,.213),ce=X.clone().lerp(ee,u(x,.26,.98)),he=H+u(x,-.12,.186),fe=Math.max(Math.min(he,ce.y)<2.98?.444:.22,Y+de*Math.cos(ae)),ge=q(C+de*Math.sin(ae),fe,he);T(ce,ge,.004,.002);const Ie=Nt.smoothstep(he,2.68,3.49),Je=Math.round(42*O);for(let Le=0;Le<Je;Le++){const bt=Math.sqrt((Le+M())/Je);I.lerpVectors(ce,ge,bt);const ct=Ie*bt,jt=St(M,M()<.39+.61*ct?2:1).multiplyScalar(u(M,.73,1.48)+ct*1.17);jt.r*=1.05+.51*ct,Ke(f,I.x,I.y,I.z,u(M,.38,2.65)-.29*ct,ae+2.4*Le,M()*6.28,u(M,.05,.091),jt)}}}const R=q(-1.64,.36,3.124),J=q(-1.48,-.05,3.018),Z=q(-1.454,-.247,2.862);T(_,R,.014,.011),T(R,J,.011,.009),T(J,Z,.009,.008);const $=Ee(21962248);for(const[X,C,Y,H]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const ee=q(X,C,Y);T(Z,ee,.007,.004);for(let se=0;se<7;se++){const ae=2.4*se,de=Z.clone().lerp(ee,u($,.31,.98)),ce=q(X+H*Math.cos(ae),C+.038*Math.sin(ae),Y+u($,-.107,.073));T(de,ce,.003,.0015);const he=Math.round(34*O);for(let fe=0;fe<he;fe++){I.lerpVectors(de,ce,Math.sqrt((fe+$())/he));const ge=St($,$()<.39?2:1).multiplyScalar(u($,.73,1.48));Ke(f,I.x,I.y,I.z,u($,.87,2.73),ae+fe*2.4,$()*6.28,u($,.043,.079),ge)}}}}{const x=Ee(21962287),M=Ee(22872197),q=(Z,$,X)=>{const[C,Y]=Q(V,Z,-X);return new L(C,$,Y)},G=(Z,$,X,C)=>K(Z.x,Z.y,Z.z,$.x,$.y,$.z,X,C),T=q(1.13,.31,.34),j=q(1.19,1.39,.27),E=q(1.04,1.67,.236),_=q(.82,2.08,.268);G(T,j,.032,.022),G(j,E,.022,.016),G(E,_,.016,.011);const W=[[_,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[_,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[E,[[.81,1.92],[.69,1.86],[.65,1.61]]],[j,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[_,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[_,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[E,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[Z,$]of W){let X=Z;for(const[C,[Y,H]]of $.entries()){const ee=q(Y,H,u(x,.295,.359));G(X,ee,.011-.0015*C,.009-.0014*C);const se=H>2.3?10:4;for(let ae=0;ae<se;ae++){const de=X.clone().lerp(ee,(ae+.5)/se),ce=q(Y+u(x,-.018,.098),H+u(x,Math.abs(Y)<.46?-.01:-.075,.132),u(x,.326,.459));G(de,ce,.004,.0018);const he=new L;for(let ge=0;ge<Math.round(9*O);ge++)he.lerpVectors(de,ce,M()),Ke(f,he.x,he.y,he.z,u(M,.42,2.41),ge*2.4,M()*6.28,u(M,.048,.103),St(M,1));if(ae%4===0)continue;const fe=Bo(M);for(let ge=0;ge<Math.round(13*O);ge++)he.lerpVectors(de,ce,u(M,.42,1)),Ke(l,he.x,he.y,he.z,M()*6,M()*6,M()*6,u(M,.027,.059),fe.clone().multiplyScalar(u(M,.65,1.34)))}X=ee}}const I=Ee(228741),R=Ee(219641),J=[[_,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[_,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[E,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[E,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[_,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[_,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[_,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[Z,$]of J){let X=Z;for(const[C,Y]of $){const H=q(C,Y,u(I,.355,.452));G(X,H,X===Z?.016:.01,.007);for(let ee=0;ee<8;ee++){const se=X.clone().lerp(H,(ee+.5)/8),[ae]=mt(V,se.x,se.z),de=u(I,-.132,.205),ce=q(ae+u(I,-.094,.094),Math.max(Math.abs(ae)<.6?2.56:0,se.y+de),u(I,.367,.592));G(se,ce,.004,.0015);const he=new L;for(let fe=0;fe<Math.round(24*O);fe++)he.lerpVectors(se,ce,R()),Ke(f,he.x,he.y,he.z,u(R,.32,2.7),fe*2.4,R()*6,u(R,.046,.091),St(R).multiplyScalar(u(R,.86,1.72)));if(I()<.17)for(let fe=0;fe<6;fe++)he.lerpVectors(se,ce,u(R,.7,1)),Ke(l,he.x,he.y,he.z,R()*6,R()*6,R()*6,u(R,.026,.051),Bo(R))}X=H}}}{const x=Ee(22872196),M=new Ho(1,7),q=M.getAttribute("position"),G=C=>Math.sign(C)*Math.pow(Math.abs(C),.58);for(let C=0;C<q.count;C++){const Y=q.getX(C),H=q.getY(C),ee=q.getZ(C),se=.014*Math.sin(13*Y+9*ee+8*H),ae=G(H),de=.068*Math.sin(5*Y+1.7*ee)+.044*Math.cos(8*ee-3*Y),ce=.86+.545*ae+(.5+.5*ae)*de,he=Nt.smoothstep(ae,-.96,-.08),fe=Nt.smoothstep(ce,.427,.62),ge=fe*Nt.smoothstep(Y,-.14,.75),Ie=1.145+.125*he+G(Y)*(.47+.111*he+se-.055*ae*ae)+ge*(.269-.062*ae+.026*Math.cos(8*ee+4*H)),Je=-.56-.04*he+G(ee)*(.291+.024*he+se-.052*ae*ae)-fe*(.042+.029*Math.max(0,-ee))-.026*ge,[Le,bt]=Q(V,Ie,Je);q.setXYZ(C,Le,ce,bt)}M.computeVertexNormals(),g.push(M);const T=new L,j=new L,E=C=>{const Y=3*Math.floor(C()*q.count/3);T.fromBufferAttribute(q,Y).lerp(j.fromBufferAttribute(q,Y+1),C()),T.lerp(j.fromBufferAttribute(q,Y+2),1-Math.sqrt(C()))};for(let C=0;C<Math.round(4900*O);C++){if(E(x),T.y<.522)continue;const Y=Nt.smoothstep(T.y,.34,1.4),H=St(x,2).multiplyScalar(u(x,.75,1.46)+Y*.69);Ke(f,T.x,T.y,T.z,u(x,.12,2.36),C*2.4,x()*6.28,u(x,.052,.082),H)}const _=Ee(22872143),W=Ee(21962328);for(let C=0;C<38;C++){const Y=.783+.835*(C+_())/38,H=.303*Nt.smoothstep(Y,1.4,1.61),ee=.815+.0635*Math.floor(C/3),se=-.81-.079*(ee-.775),[ae,de]=Q(V,ee,se),[ce,he]=Q(V,ee+.018*Math.sin(31*ee),se-.019),fe=.453+.012*Math.sin(22*ee);C%3===0&&K(ae,.349,de,ce,fe,he,.009,.006);const ge=Y+H+u(_,-.07,.117),[Ie,Je]=Q(V,ge,u(_,-.968,-.922)),Le=u(_,.524,.736),bt=-1.04-.18*Nt.smoothstep(Y,.82,1.58)+.265*Nt.smoothstep(Y+H,1.4,1.54),[ct,jt]=Q(V,Y+H+u(W,-.055,.05),bt+u(W,.008,.083)),At=u(W,.465,.505);K(ce,fe,he,ct,At,jt,.004,.003),K(ct,At,jt,Ie,Le,Je,.003,.002);for(let r0=0;r0<Math.round(37*O);r0++){const o0=_(),lt=St(_,_()<.44?2:0).multiplyScalar(u(_,.82,1.51)),gt=o0<.43?o0/.43:(1-o0)/.57,ht=At+gt*((o0<.43?fe:Le)-At);Ke(d,ct+gt*((o0<.43?ce:Ie)-ct),ht,jt+gt*((o0<.43?he:Je)-jt),u(_,.31,2.24),r0*2.4,_()*6,Math.min(.82*(ht-.425),u(_,.043,.079)),lt)}}const I=Ee(25402196),R=Ee(21962286);for(let C=0;C<340;C++){E(R);const[Y,H]=mt(V,T.x,T.z);if(T.y<.76||Y>.89||H>-.51)continue;const[ee,se]=Q(V,Math.max(.592,Y-u(R,.08,.175)),H-.066),ae=T.y+u(R,-.018,.131);K(T.x,T.y,T.z,ee,ae,se,.005,.002);for(let de=0;de<Math.round(15*O);de++){const ce=R();Ke(d,T.x+(ee-T.x)*ce,T.y+(ae-T.y)*ce,T.z+(se-T.z)*ce,u(R,.27,2.1),de*2.4,R()*6,u(R,.045,.073),St(R,2))}if(C%2)for(let de=0;de<5;de++)Ke(d,ee,ae,se,R()*6,de*2.4,R()*6,u(R,.023,.045),St(I,2))}const J=Ee(21962327);for(let C=0;C<192;C++){E(J);const[Y,H]=mt(V,T.x,T.z);if(T.y<.55||H>-.77&&T.y<1.25)continue;const[ee,se]=Q(V,Y+u(J,-.024,.024),Math.max(-1.023,H-(H<-.77?.044:.016))),ae=T.y+u(J,.012,.061);K(T.x,T.y,T.z,ee,ae,se,.004,.002);const de=3+Math.floor(J()*4),ce=H<-.83&&Y>.89&&ae>.77&&ae<1.24&&(Y>1.58||C%2===0),he=Math.abs(Y-.85)<.035&&ae>1.3&&ae<1.4&&H>-.86&&H<-.68||Math.abs(Y-1.71)<.08&&ae>1.37&&H>-.8&&H<-.71;for(let fe=0;fe<de;fe++){const ge=u(J,.68,1.25),Ie=ce?new tt(.49*ge,.63*ge,.99*ge):St(I,2).multiplyScalar(ge);he&&Ie.setRGB(.42*ge,.56*ge,.95*ge),Ke(ce?i:d,ee,ae,se,u(J,.15,2.45),fe*2.4+C,J()*6.28,u(J,.021,.044),Ie)}}const Z=Ee(22872146),$=new _i,X=new jo;$.direction.set(V.cx,0,V.cz);for(const[C,Y]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[H,ee]=Q(V,C+u(Z,-.036,.051),-1.12);$.origin.set(H,Y-.052,ee);let se=1/0;for(let he=0;he<q.count;he+=3)X.setFromAttributeAndIndices(q,he,he+1,he+2),$.intersectTriangle(X.a,X.b,X.c,!1,j)&&(se=Math.min(se,j.distanceTo($.origin)));if(!Number.isFinite(se))continue;$.at(se,T);const[ae,de]=Q(V,C,u(Z,-1.026,-1.011));K(T.x,T.y,T.z,ae,Y,de,.0038,.002);for(let he=0;he<8;he++){const fe=(he+Z())*.096,ge=St(Z,2).multiplyScalar(u(Z,.83,1.38));Ke(d,T.x+fe*(ae-T.x),T.y+fe*(Y-T.y),T.z+fe*(de-T.z),u(Z,.33,2.18),he*2.4,Z()*6,u(Z,.029,.046),ge)}const ce=4+Math.floor(4*Z());for(let he=0;he<ce;he++){const fe=2.4*he,ge=.025*Math.sqrt(he/ce),[Ie,Je]=Q(V,C+ge*Math.cos(fe),-1.036),Le=Y+ge*Math.sin(fe);K(ae,Y,de,Ie,Le,Je,.0016,.001);const bt=u(Z,.89,1.38);Ke(i,Ie,Le,Je,u(Z,.69,1.84),u(Z,-.43,1.44),fe,u(Z,.016,.027),new tt(.46*bt,.61*bt,1.04*bt))}}}const A1=new Ho(1,4);{const x=V,M=Ee(21962287),q=Ee(2287591),G=A1,T=G.getAttribute("position"),j=C=>Math.sign(C)*Math.pow(Math.abs(C),.66);for(let C=0;C<T.count;C++){const Y=T.getX(C),H=T.getY(C),ee=T.getZ(C),se=.018*Math.sin(7*Y+9*ee+5*H),ae=1-.24*Nt.smoothstep(H,-.36,.91),[de,ce]=Q(x,-1-.035*H+j(Y)*(.251+se)*ae,-.43+j(ee)*(.134+se)*ae);T.setXYZ(C,de,.815+j(H)*(.462+se)-.044*Y+.028*ee,ce)}G.computeVertexNormals(),g.push(G);const E=G.getAttribute("normal"),_=new L,W=new L,I=new L,R=new L,J=new L,Z=new L,$=new U0,X=new jo;for(let C=0;C<T.count;C+=3){X.setFromAttributeAndIndices(T,C,C+1,C+2),I.fromBufferAttribute(E,C);const Y=-I.x*x.cx-I.z*x.cz,H=.18+.82*Nt.smoothstep(Y,-.45,.68),ee=Math.floor(X.getArea()*H*2950*Math.sqrt(O)+M());for(let se=0;se<ee;se++){if(_.lerpVectors(X.a,X.b,M()).lerp(X.c,1-Math.sqrt(M())),_.y<.458)continue;R.set(0,1,0),Math.abs(I.y)>.94&&R.set(1,0,0),R.cross(I).normalize().applyAxisAngle(I,M()*Math.PI);const ae=Nt.smoothstep(_.y+u(M,-.108,.108),.68,1.32),de=Nt.smoothstep(.55*I.y+.36*Y+u(q,-.42,.42),-.25,.93),ce=St(M,2).multiplyScalar(u(M,.58,1.12)+.72*de+.19*ae);ce.r*=1.08+.34*de,ce.b*=.61,_.y>1.17&&M()<.1&&ce.setRGB(.37,.13,.036);for(const he of[-1,1]){J.copy(R).multiplyScalar(he).applyAxisAngle(I,u(q,-.51,.51)).addScaledVector(I,u(M,.26,1.08)),J.y+=u(M,-.27,.31)+.54*ae,J.normalize(),Z.crossVectors(J,I).normalize().applyAxisAngle(J,u(M,-.78,.78)),$.makeBasis(Z,J,W.crossVectors(Z,J));const fe=u(M,.03,.051+.007*ae)*(.93+.18*de)*Nt.smoothstep(_.y,.39,.49);$.scale(W.set(fe*u(q,.68,1.05),fe,fe)).setPosition(_),d.add($,ce.clone().multiplyScalar(u(M,.64,1.26)))}}}}if(ue){const x=ue.getAttribute("position"),M=new L,q=new L,G=new jo,T=new L,j=new L,E=new L,_=new U0,W=Ee(246422651);for(let I=0;I<x.count;I+=3){G.setFromAttributeAndIndices(x,I,I+1,I+2).getNormal(q);const R=q.x*yt.cx+q.z*yt.cz,J=q.x*yt.ax+q.z*yt.az,Z=Math.floor(2380*Math.sqrt(O)*G.getArea()*Math.max(J,R,q.y,0)+W());for(let $=0;$<Z;$++){M.lerpVectors(G.a,G.b,W()).lerp(G.c,1-Math.sqrt(W()));const[X,C]=mt(yt,M.x,M.z);if(M.y<.164||C<-1.666||X<-3.627)continue;const Y=St(W,2).multiplyScalar(u(W,1.05,1.84)+.39*Math.max(0,q.y));Y.r*=1.23,Y.b*=.78,T.set(0,1,0),Math.abs(q.y)>.94&&T.set(1,0,0),T.cross(q).normalize().applyAxisAngle(q,W()*6.28).addScaledVector(q,u(W,.25,.98)).normalize(),j.crossVectors(T,q).normalize().applyAxisAngle(T,u(W,-.63,.63)),_.makeBasis(j,T,E.crossVectors(j,T));const H=Math.min(u(W,.059,.094),.88*(-C-.944));d.add(_.scale(E.set(1.18*H,H,H)).setPosition(M),Y)}}}{const x=A1.getAttribute("position"),M=Ee(23272287),q=new jo,G=new L,T=new L,j=new L,E=new L,_=new L,W=new U0;for(let I=0;I<x.count;I+=3){if(q.setFromAttributeAndIndices(x,I,I+1,I+2).getNormal(T),Math.min(q.a.y,q.b.y,q.c.y)>.52)continue;const R=Math.floor(5100*Math.sqrt(O)*q.getArea()+M());for(let J=0;J<R;J++){if(G.lerpVectors(q.a,q.b,M()).lerp(q.c,1-Math.sqrt(M())),G.y<.405||G.y>.52)continue;const[Z,$]=mt(V,G.x,G.z);if($>-.35)continue;const X=Math.min(u(M,.049,.086),.78*(G.y-.388),.8*Math.min(Z+1.37,-.63-Z,$+.67,-.19-$));if(X<.015)continue;const C=St(M,2).multiplyScalar(u(M,.95,1.65));C.r*=1.23,C.b*=.65,j.set(0,1,0).cross(T).normalize().applyAxisAngle(T,M()*6.28).addScaledVector(T,u(M,.33,1.26)),j.y+=.41,j.normalize(),E.crossVectors(j,T).normalize().applyAxisAngle(j,u(M,-.61,.61)),W.makeBasis(E,j,_.crossVectors(E,j)),d.add(W.scale(_.set(X*1.12,X,X)).setPosition(G),C)}}}if(Be){const x=Rn.walls.find(J=>J.id===gs.sign.wall),[M,q]=x.points,G=b0(M,[q[0]-M[0],q[1]-M[1]]),T=x.height+.065,j=(J,Z,$)=>{const[X,C]=Q(G,J,Z);return new L(X,T+$,C)},E=(J,Z,$,X)=>K(J.x,J.y,J.z,Z.x,Z.y,Z.z,$,X),_=j(.74,.34,.166);E(Be,_,.047,.029);const W=Ee(23282464),I=Ee(24642540),R=new L;for(let J=0;J<8;J++){const Z=.448+.134*J,$=.108+.111*Math.sin(J*.44)+u(W,-.043,.041),X=j(Z,u(W,.043,.147),$);E(_,X,.016,.007);for(let C=0;C<10;C++){const Y=C*2.4+u(W,-.52,.52),H=u(W,-.11,.191),ee=j(Z+.118*Math.sin(Y),-.066+.137*Math.cos(Y),Math.max(.089,$+H));E(X,ee,.004,.0018);const se=H>.058&&W()<.21,ae=Math.round(15*O);for(let de=0;de<ae;de++){const ce=Math.sqrt((de+I())/ae);R.lerpVectors(X,ee,ce);const he=St(I,2).multiplyScalar(u(I,.75,1.49)*(.74+.53*ce));he.r*=1.48,se&&ce>.82&&he.setRGB(.43,.083,.035);const fe=Math.min(.84*(R.y-T),u(I,.061,.1)*Math.sqrt(.5/O));Ke(d,R.x,R.y,R.z,u(I,.29,2.22),Y+2.4*de,u(I,-.9,.9),fe,he)}}}}{const x=Ee(29742363),M=Ee(22012972),q=(Y,H,ee)=>{const[se,ae]=Q(Xt,Y,H);return new L(se,ee,ae)},G=(Y,H)=>Y+H>2.45&&Y-H<4.27||Y+H>6.31&&Y-H<8.11,T=new L,j=Math.round(6+7*O);for(const Y of ga){const H=Y>6?.713:Y<3?.69:.644;for(const ee of[-.3,0,.3]){const se=Y+ee,ae=G(se,.32)?.968:1.015,de=q(se,ae,.316),ce=q(se,ae,u(x,.363,.384)),he=q(se+u(x,-.033,.033),ae,u(x,.495,.527));K(de.x,de.y,de.z,ce.x,ce.y,ce.z,.015,.012),K(ce.x,ce.y,ce.z,he.x,he.y,he.z,.012,.007);const fe=u(x,.83,1.27),ge=H+u(x,-.018,.023)+(se>7.59?.084:0);for(const[Ie,Je,Le]of[[.342,.906,0],[.384,1.198,0],[.45,.93,1],[.508,.958,1],[.581,.929,1],[ge,.975,2]]){const bt=Ie<.48?ce:he;for(const ct of[-.154,-.052,.052,.154]){const jt=se+ct+u(x,-.022,.022),At=q(jt,Je+u(x,-.014,.014),Ie+u(x,-1,1)*(Le?.031:.008));K(bt.x,bt.y,bt.z,At.x,At.y,At.z,.0045,.0017);const r0=M()*Math.PI*2;for(let o0=0;o0<j;o0++){T.lerpVectors(bt,At,u(M,.59,1));const[lt,gt]=mt(Xt,T.x,T.z),_t=G(lt,.17)?Je>1.1?.498-T.y:1.111-gt:1.34-gt,Lt=.89*Math.min(gt-.797,_t),Ht=u(M,.095,.133)*Math.pow(.5/O,.27),It=St(M,2).multiplyScalar(fe*(.77+.21*Le)*u(M,.78,1.33));It.r*=1.27;const wt=Le?u(M,.61,1.98)-.14*Le:u(M,.62,1.69);Ke(d,T.x,T.y,T.z,wt,r0+o0*2.4,u(M,-.44,.44),Math.min(Ht,Lt,(T.y-.322)*(Le?2.35:4.45)),It)}}}}}const E=(Y,H,ee,se,ae)=>{const de=q(H,ee,se);return K(Y.x,Y.y,Y.z,de.x,de.y,de.z,ae,ae*.72),de},_=Ee(31722974),W=Ee(31712363),I=(Y,H,ee,se,ae)=>{const de=E(Y,H,ee,se,.014);for(let ce=0;ce<10;ce++){const he=Y.clone().lerp(de,u(_,.44,1)),[fe,ge]=mt(Xt,he.x,he.z),Ie=ce*2.4+u(_,-.4,.4),Je=E(he,fe+Math.cos(Ie)*ae,Nt.clamp(ge+Math.sin(Ie)*.096,.948,G(fe,.32)?.961:1.159),he.y+u(_,-.09,.155),.004),Le=Je.y>1.41&&W()<.33,bt=u(W,.109,.151)*(Le?.82:1),ct=u(W,.69,1.22),jt=7+Math.round(2*O);for(let At=0;At<jt;At++){const r0=Ie+(At+u(W,-.17,.17))*Math.PI*2/jt,o0=Le?St(W,2).multiplyScalar(1.63):new tt(.039,.095,.058);o0.multiplyScalar(ct*u(W,.78,1.25));const lt=u(W,1.05,2.07)-(Le?.54:0);Ke(c,Je.x,Je.y,Je.z,lt,r0,u(W,-.19,.19),bt*u(W,.81,1),o0)}}},R=E(q(5.773,1.144,.316),5.773,1.144,.64,.047),J=E(R,6.045,.942,.918,.037),Z=E(J,5.893,1.104,1.18,.028),$=E(Z,5.985,1.077,1.57,.022),X=E(J,6.264,.96,1.21,.025),C=E(X,6.372,.951,1.568,.019);I(R,5.59,1.079,.844,.134),I(J,5.648,1.04,.939,.121),I(Z,5.664,1.096,1.369,.134),I($,5.728,1.109,1.765,.134),I($,6.111,1.026,1.685,.143),I(C,6.243,.954,1.831,.132),I(C,6.521,.958,1.725,.135),I(X,6.495,.948,1.324,.127),I(X,6.124,1.022,1.323,.141)}it();for(const x of zt)x();(()=>{const x=Ee(3170755),M=Ee(3170756),q=(_,W,I)=>{const[R,J]=Q(Xt,-_,W);return new L(R,I,J)},G=(_,W,I)=>(K(_.x,_.y,_.z,W.x,W.y,W.z,I,I*.43),W),T=[[5.76,1.55,.248],[5.96,1.59,.338],[6.2,1.56,.293],[6.44,1.608,.326],[6.68,1.592,.263],[6.942,1.57,.316],[5.9,1.816,.308],[6.18,1.828,.341],[6.47,1.86,.351],[6.73,1.817,.412],[6.917,1.786,.369],[7.2,2.102,.316],[7.887,1.58,.268],[8.288,1.719,.304],[5.36,1.583,.215],[5.52,1.656,.291],[5.671,1.796,.317],[5.864,1.464,.164],[6.15,1.486,.19],[6.36,1.51,.226],[6.636,1.49,.195],[6.87,1.504,.258]],j=Ee(3170180),E=new L;for(const[_,W,I]of T){const R=_>7.8,J=_>=7&&!R,Z=G(q(_,W,-.009),q(_,W,I*.36),.008),$=x()*Math.PI*2,X=x()>.45;for(let C=0;C<10;C++){const Y=$+C*2.4,H=_<7&&W<1.68&&C%3===1,ee=u(x,.093,.165)+(H?.079:0),se=_+ee*Math.cos(Y),ae=_<7?Math.min(H?7.012:6.964,se):R?Math.max(7.872,se):se,de=Math.max(J?2.041:1.211+.038*ae,ae>6.964&&H?1.477:W+ee*Math.sin(Y)),ce=C%3!==0,he=I*u(x,ce?.84:.34,ce?1.09:.71)+(ce?.031:0),fe=G(Z,q(ae,de,he),.0036);for(let ge=0;ge<9;ge++){E.lerpVectors(Z,fe,u(M,.19,ce?.79:.99));const[Ie,Je]=mt(Xt,E.x,E.z),Le=_<7?Math.hypot(7.28+Ie,Math.max(0,1.66-Je))-.255:R?-Ie-7.805:Je-1.975,bt=Math.min(Je-1.15+.038*Ie,-Ie-5.12,8.54+Ie,E.y,Le),ct=St(M,1).multiplyScalar(u(M,1.04,2.02));ct.r*=1.58,ct.b*=1.13,Ke(c,E.x,E.y,E.z,u(M,.51,2.13),Y+ge*2.4,u(M,-.65,.65),Math.min(.86*bt,u(M,.078,.135)),ct)}if(ce&&M()<(X?.97:.64)){const ge=(X?new tt(1.63,.61,1.32):new tt(1.41,.3,1.13)).multiplyScalar(u(M,.86,1.02));Ke(i,fe.x,fe.y,fe.z,u(M,.44,.98),Math.PI+u(M,-.71,.93),u(M,-.46,.46),u(M,.034,.048),ge),H&&j()>.29&&(E.lerpVectors(Z,fe,u(j,.68,.83)),Ke(i,E.x,E.y,E.z,u(j,.21,.73),Y,.35,u(j,.022,.034),ge.clone().multiplyScalar(.87)))}}}})();for(const[x,M]of u0)d.add(x,M);const ai=[f.build("leaves"),d.build("hedge-leaves"),c.build("big-leaves"),l.build("bougainvillea"),i.build("flowers"),h.build("fan-palms"),p.build("feather-palms"),m.build("blades"),v.build("lawn-tufts"),w.build("fallen-petals"),y.build("dry-leaves"),z.build("herbs"),_0.build("elena-straps")];if(A.vertexCount){const x=new Zt(A.build(),e.ironBlack);x.castShadow=!0,x.receiveShadow=!0,r.add(x)}for(const x of ai)x&&r.add(x);const Ws=(x,M,q)=>{if(!x.length)return;const G=As(x),T=new Zt(G,M);T.castShadow=!0,T.receiveShadow=!0,T.name=q,r.add(T)};return Ws(P,e.bark,"trunks"),S.length&&Ws(S,Vn(new tt(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),hs.push(...B),Ws(hs,Vn(new tt(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),Ws(D,e.palmBark,"palm-trunks"),Ws(U,e.foliageCore,"hedge-cores"),Ws(g,e.foliageCore,"foliage-cores"),Ws(b,e.soilMound,"soil-mounds"),{group:r,obstacles:F,emitters:te}}function As(e){const o=[],s=[],a=[],t=[];for(const n of e){const f=(n.index,n),d=o.length/3,c=f.getAttribute("position"),l=f.getAttribute("normal"),i=f.getAttribute("uv");for(let h=0;h<c.count;h++)o.push(c.getX(h),c.getY(h),c.getZ(h)),l?s.push(l.getX(h),l.getY(h),l.getZ(h)):s.push(0,1,0),i?a.push(i.getX(h),i.getY(h)):a.push(0,0);if(f.index)for(let h=0;h<f.index.count;h++)t.push(f.index.getX(h)+d);else for(let h=0;h<c.count;h++)t.push(d+h);n.dispose()}const r=new qo;return r.setAttribute("position",new I0(o,3)),r.setAttribute("normal",new I0(s,3)),r.setAttribute("uv",new I0(a,2)),r.setIndex(o.length/3>65535?new mr(t,1):new vr(t,1)),r.computeBoundingSphere(),r}let X0=[],sn=[];function Fo(e,o,s,a,t=28){const r=new xr(e.map(([n,f])=>new B0(n,f)),t);return r.translate(o,s,a),r}function f1(e,o,s=0){for(const a of No)if(_s(a,e,o).d<=a.hw+s)return!0;for(const a of vo)if(ko(a,e,o,s))return!0;return e>Qt.x0-s&&e<Qt.x1+s&&o>Qt.z0-s&&o<Qt.z1+s}function zl(){const e=[];for(const s of No)for(const a of c2(s,s.front))e.push([Mo(a)]);e.push([Mo(f0(Re,-2.6,Po+.01,-Qe-.3,Qe+.3))]);for(const{side:s,bays:a}of wn)for(const t of a)e.push([Mo(f0(Re,t-Ks/2-.04,t+Ks/2+.04,s*(Qe+.25),s*(Qe+pn+.12)))]);e.push([Mo(f0(Re,q0.a0,q0.a1,-q0.hw,q0.hw))]),e.push([Mo(f0(Re,no.a0-.01,no.a1+.3,-1.7-.32,no.hw+.32))]),e.push([Mo(f0(K0,-1,go+1.05,-k0-.3,k0+.3))]),e.push([Mo([[Qt.x0,Qt.z0],[Qt.x1,Qt.z0],[Qt.x1,Qt.z1],[Qt.x0,Qt.z1]])]);for(const s of wa)e.push([Mo(s)]);e.push([Mo(Er)]),e.push([Mo(f0(Hn,-.4,4.55,-.6,.6))]),e.push([Mo(f0(R0,-1.2,Eo+1.3,-1.65,1.65))]);const o=[];for(let s=0;s<20;s++)o.push([-145.08+Math.cos(s/20*Math.PI*2)*3.2,52.69+Math.sin(s/20*Math.PI*2)*3.2]);return e.push([Mo(o)]),e}function Mo(e){const o=e.map(t=>[t[0],t[1]]),s=o[0],a=o[o.length-1];return(s[0]!==a[0]||s[1]!==a[1])&&o.push([s[0],s[1]]),o}function or(e,o,s){for(const a of e){if(!as(o,s,a[0]))continue;let t=!1;for(let r=1;r<a.length;r++)as(o,s,a[r])&&(t=!0);if(!t)return!0}return!1}function $o(e){return(o,s,a,t,r,n,f)=>{const d=(s+a)/2,c=(t+r)/2,l=e.p[0]+e.d[0]*d+e.n[0]*c,i=e.p[1]+e.d[1]*d+e.n[1]*c;o.obox(l,i,e.d[0],e.d[1],Math.abs(a-s),Math.abs(r-t),n,f)}}function kl(e,o,s,a,t,r){const n=(p,m)=>[o.p[0]+o.d[0]*p+o.n[0]*m,o.p[1]+o.d[1]*p+o.n[1]*m],f=n(s,.02),d=n(a,.02),c=n(a,r),l=n(s,r),i=t-r*.38;e.awning.quad([f[0],t,f[1]],[l[0],i,l[1]],[c[0],i,c[1]],[d[0],t,d[1]]),e.awning.quad([l[0],i,l[1]],[l[0],i-.2,l[1]],[c[0],i-.2,c[1]],[c[0],i,c[1]]);const h=$o(o);for(const p of[s+.05,a-.05])h(e.ironB,p-.01,p+.01,0,r,i-.02,i)}function Sl(e,o,s,a,t){const r=$o(o),n=t/2;Yo(e,r,s,.85,a+.1,a+2.15),r(e.timberDark,s-n,s+n,0,.95,a-.12,a);for(const m of[s-n+.1,s,s+n-.1])r(e.timberDark,m-.05,m+.05,0,.85,a-.3,a-.12);r(e.timber,s-n,s+n,.88,.95,a+.95,a+1);for(let m=s-n+.04;m<=s+n-.03;m+=.12)r(e.ironB,m-.009,m+.009,.9,.92,a,a+.95);for(const m of[-1,1]){r(e.timber,s+m*n-.035,s+m*n+.035,0,.95,a+.95,a+1);for(let v=.08;v<.9;v+=.12)r(e.ironB,s+m*n-.009,s+m*n+.009,v-.009,v+.009,a,a+.95)}const f=(m,v)=>[o.p[0]+o.d[0]*m+o.n[0]*v,o.p[1]+o.d[1]*m+o.n[1]*v],d=a+2.55,c=f(s-n-.15,0),l=f(s+n+.15,0),i=f(s+n+.15,1.15),h=f(s-n-.15,1.15),p=Math.hypot(1.15,.42);e.roof.quadUV([h[0],d-.42,h[1]],[i[0],d-.42,i[1]],[l[0],d,l[1]],[c[0],d,c[1]],[0,0],[t+.3,0],[t+.3,p],[0,p]),e.soffit.quad([c[0],d-.05,c[1]],[l[0],d-.05,l[1]],[i[0],d-.46,i[1]],[h[0],d-.46,h[1]]),r(e.terra,s-n-.15,s+n+.15,1.08,1.15,d-.5,d-.42);for(const m of[-1,1])r(e.timberDark,s+m*(n+.05)-.05,s+m*(n+.05)+.05,0,1.05,d-.5,d-.42),r(e.timberDark,s+m*(n+.05)-.04,s+m*(n+.05)+.04,0,.08,d-1.1,d-.42)}function Pl(){const e=document.createElement("canvas");e.width=e.height=128;const o=e.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let a=0;a<4;a++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const s=new Ma(e);return s.colorSpace=x1,s.anisotropy=4,e0({key:"elena-lion",physical:!0,params:{map:s},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function Ya(e,o,s,a,t=e.pane){const r=a-.51,[n,f]=Q(o,s,0);for(const d of[-.077,.077])for(const c of[-.077,.077])Ft(e.ironB,o,s+d-.006,s+d+.006,c-.006,c+.006,r,r+.245);if(o===Re){X0.push(Fo([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],n,r+.202,f));for(const[i,h]of[[.252,.132],[.28,.084],[.345,.019]])X0.push(new Es(h,.004,6,24).rotateX(Math.PI/2).translate(n,r+i,f));const d=f0(o,s-.074,s+.074,-.074,.074);for(let i=0;i<d.length;i++){const[h,p]=d[i],[m,v]=d[(i+1)%d.length];t.quad([h,r,p],[m,r,v],[m,r+.244,v],[h,r+.244,p])}e.ironB.horizontal(f0(o,s-.083,s+.083,-.083,.083),r+.244,!1);let c=f0(o,s-.09,s+.09,-.09,.09),l=r-.012;for(const[i,h]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const p=f0(o,s-i,s+i,-i,i);for(let m=0;m<4;++m){const v=(m+1)%4;e.ironB.quad([c[m][0],l,c[m][1]],[c[v][0],l,c[v][1]],[p[v][0],r-h,p[v][1]],[p[m][0],r-h,p[m][1]])}c=p,l=r-h}e.ironB.horizontal(c,l,!1)}else Ft(e.pane,o,s-.074,s+.074,-.074,.074,r,r+.245);Ft(e.ironB,o,s-.09,s+.09,-.09,.09,r-.012,r+.01),X0.push(Fo([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],n,r+.245,f)),o===Re?X0.push(Fo([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],n,r-.07,f)):X0.push(Fo([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],n,r-.07,f))}function sr(e,o,s,a,t,r,n,f){const d=[o.d[0]*Math.cos(n)*f+o.n[0]*Math.sin(n),o.d[1]*Math.cos(n)*f+o.n[1]*Math.sin(n)],c=o.p[0]+o.d[0]*s+o.n[0]*.03,l=o.p[1]+o.d[1]*s+o.n[1]*.03,i=c+d[0]*(a/2),h=l+d[1]*(a/2),p=[d[0]*f,d[1]*f];e.timber.obox(i,h,p[0],p[1],a,.035,t,t+.06),e.timber.obox(i,h,p[0],p[1],a,.035,r-.06,r);for(const m of[-1,1])e.timber.obox(i+d[0]*m*(a/2-.025),h+d[1]*m*(a/2-.025),p[0],p[1],.05,.035,t,r);for(let m=t+.08;m<r-.08;m+=.055)e.timber.obox(i,h,p[0],p[1],a-.08,.026,m,m+.035)}function po(e,o,s,a,t,r,n,f=e.timber){o(f,s,s+.05,n,n+.035,t,r),o(f,a-.05,a,n,n+.035,t,r),o(f,s,a,n,n+.035,t,t+.06),o(f,s,a,n,n+.035,r-.06,r);for(let c=t+.08;c<r-.08;c+=.055)o(f,s+.04,a-.04,n+.005,n+.035-.004,c,c+.035)}function xa(e,o,s,a,t,r,n,f=!1){const d=a/2+.06,c=.016,l=f?-.005:.01;for(let i=s-d+.05;i<=s+d-.04;i+=.105)o(e.ironG,i-c/2,i+c/2,n-c,n,t-.02,r+.02);for(const i of[t+.05,(t+r)/2,r-.05])o(e.ironG,s-d,s+d,n-c*1.4,n+.004,i-.012,i+.012),o(e.ironG,s-d-.01,s-d+.01,l,n,i-.01,i+.01),o(e.ironG,s+d-.01,s+d+.01,l,n,i-.01,i+.01);if(f)for(const i of[s-d,s+d])o(e.ironG,i-.008,i+.008,n-c,n,t-.02,r+.02);else for(let i=t+.2;i<r-.1;i+=.3)o(e.ironG,s-d-.008,s-d+.008,.02,n,i-.008,i+.008),o(e.ironG,s+d-.008,s+d+.008,.02,n,i-.008,i+.008);o(e.painted,s-d-.08,s+d+.08,0,n+.07,r+.03,r+.1),o(e.painted,s-d-.04,s+d+.04,0,n+.04,r+.1,r+.15),o(e.terra,s-d-.05,s+d+.05,0,n+.05,t-.1,t-.03)}let Ln=[];function ei(e,o,s,a){e({obox:(r,n,f,d,c,l,i)=>Ln.push([r,n,i,a])},o-.01,o+.01,0,.002,s,s+.01)}function Yo(e,o,s,a,t,r){const n=a/2;ei(o,s,t-.11,n+.08);const f=.17;o(e.glass,s-n,s+n,-.02,.006,t,r),o(e.painted,s-n-.12,s-n,0,f,t-.02,r+.12),o(e.painted,s+n,s+n+.12,0,f,t-.02,r+.12),o(e.painted,s-n-.12,s+n+.12,0,f,r,r+.12),o(e.painted,s-n-.17,s+n+.17,0,f-.03,r+.12,r+.17),o(e.timberDark,s-.02,s+.02,0,.02,t,r),o(e.timberDark,s-n,s+n,0,.02,t+(r-t)*.62,t+(r-t)*.62+.04),o(e.terra,s-n-.14,s+n+.14,0,f+.07,t-.06,t),o(e.painted,s-n-.1,s+n+.1,0,f-.02,t-.11,t-.06)}function Al(e,o,s,a,t){const r=a/2,n=2.12,f=t()<.7?e.timber:e.timberDark;o(f,s-r,s+r,-.04,0,0,n);const d=a>1.15?2:1,c=a/d;for(let l=0;l<d;l++){const i=s-r+l*c;for(let h=0;h<3;h++){const p=.18+h*.64;o(f,i+.09,i+c-.09,0,.022,p,p+.52)}o(e.ironB,i+c*(l===0?.85:.15)-.015,i+c*(l===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,s-r-.09,s-r,-.04,.1,0,n+.09),o(e.timberDark,s+r,s+r+.09,-.04,.1,0,n+.09),o(e.timberDark,s-r-.09,s+r+.09,-.04,.1,n,n+.09),o(e.painted,s-r-.24,s-r-.09,0,.2,0,n+.24),o(e.painted,s+r+.09,s+r+.24,0,.2,0,n+.24),o(e.painted,s-r-.24,s+r+.24,0,.2,n+.09,n+.24),o(e.terra,s-r-.05,s+r+.05,0,.34,0,.11),o(e.ceramic,s+r+.32,s+r+.54,0,.015,1.55,1.72),o(e.coir,s-r+.08,s+r-.08,.36,.86,0,.018),o(e.timberDark,s-r+.06,s+r-.06,.34,.36,0,.02),o(e.painted,s-r-.4,s-r-.32,0,.025,1.18,1.28),o(e.painted,s-r-.385,s-r-.335,0,.012,1.28,2.2),t()<.55&&(o(e.ironG,s+r+.3,s+r+.58,0,.1,1,1.32),ei(o,s+r+.44,1,.13),o(e.ironB,s+r+.34,s+r+.54,.1,.106,1.24,1.26))}function ti(e,o,s,a){o(e.painted,s-.13,s+.13,0,.03,a-.08,a+.08);for(let t=-2;t<=2;t++)o(e.ironB,s-.1,s+.1,0,.035,a+t*.028-.006,a+t*.028+.006)}function d1(e,o,s,a){o(e.painted,s-.045,s+.045,.04,.13,.12,a-.15);for(let t=.6;t<a-.3;t+=1.2)o(e.ironB,s-.06,s+.06,0,.05,t,t+.03);o(e.painted,s-.05,s+.12,.04,.16,0,.14),o(e.painted,s-.11,s+.11,0,.2,a-.22,a-.12),o(e.painted,s+.16,s+.42,0,.09,.55,.88)}function oi(e,o){if(Math.hypot(e[0]+158.36,e[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(e[0]+154.24,e[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function El(e,o,s){const a=$o(o),t=(p,m,v=0)=>[o.p[0]+p*o.d[0]+v*o.n[0],m,o.p[1]+p*o.d[1]+v*o.n[1]],r=s?3.01:3.45,n=s?5.035:4.62,f=.1,d=-.17,c=s?.84:.76,l=s?.11:.98,i=l+c+(s?.3:.18),h=(p,m,v,g=v,b=o.H)=>{e.stucco.quadUV(t(m,g),t(p,v),t(p,b),t(m,b),[o.len-m,g],[o.len-p,v],[o.len-p,b],[o.len-m,b])};h(0,o.len,-.02,-.02,r),h(0,l,r),h(l+c,i,r),h(i+c,o.len,r);for(const p of[l,i]){const m=p+c;e.stucco.quad(t(p,r,d),t(p,r),t(p,n),t(p,n,d)),e.stucco.quad(t(m,r),t(m,r,d),t(m,n,d),t(m,n)),a(e.painted,p,m,d,.018,r-.036,r),e.painted.quad(t(p,r-.036),t(p,r-.036,.018),t(m,r-.036,.018),t(m,r-.036));const v=y=>n+4*f*y*(1-y);for(let y=0;y<12;y++){const z=p+c*y/12,k=p+c*(y+1)/12,A=v(y/12),P=v((y+1)/12);h(z,k,A,P),e.stucco.quad(t(z,A,d),t(z,A),t(k,P),t(k,P,d)),e.timberDark.quad(t(k,n-.04,d),t(z,n-.04,d),t(z,A,d),t(k,P,d))}e.glass.quad(t(m,r,d),t(p,r,d),t(p,n-.04,d),t(m,n-.04,d)),a(e.timberDark,p,m,d,-.08,n-.055,n-.024),e.timberDark.quad(t(p,n-.055,d),t(p,n-.055,-.08),t(m,n-.055,-.08),t(m,n-.055,d));for(const y of[p,m-.032])a(e.timberDark,y,y+.032,d,-.08,r,n-.055);const g=s?.385:.345,b=r+.014,w=n-.059;for(const y of[!1,!0]){const z=!s&&y&&p===l?80*Math.PI/180:0,k=Math.cos(z),A=Math.sin(z),P=y?m-.033-g*k:p+.033,S=-.073+g*A,D=(N,ie,pe)=>t(P+N*k+pe*A,ie,S-N*A+pe*k),[U,,F]=D(0,0,0),te=$o({p:[U,F],d:[o.d[0]*k-o.n[0]*A,o.d[1]*k-o.n[1]*A],n:[o.n[0]*k+o.d[0]*A,o.n[1]*k+o.d[1]*A]}),O=y?m-.033:p+.033;for(const N of[b+.12,w-.17])a(e.ironB,O-.011,O+.011,-.092,-.052,N,N+.05);const K=.036,le=(N,ie,pe,je)=>{te(e.timber,N,ie,-.019,.019,pe,je),e.timber.quad(D(N,pe,-.019),D(N,pe,.019),D(ie,pe,.019),D(ie,pe,-.019))};le(0,K,b,w),le(g-K,g,b,w);const me=(b+w)/2,we=s?21:11;for(const[N,ie]of[[b,b+.05],[me-.03,me+.03],[w-.05,w]])le(K,g-K,N,ie);for(const N of[b+.05,me+.03])for(let ie=0;ie<we;ie++){const pe=N+.003+ie*(s?.0425:.041),je=K,Ye=g-K;e.timber.quad(D(Ye,pe,.015),D(je,pe,.015),D(je,pe+.032,-.014),D(Ye,pe+.032,-.014)),e.timberDark.quad(D(je,pe,.015),D(Ye,pe,.015),D(Ye,pe+.026,-.014),D(je,pe+.026,-.014)),e.timberDark.quad(D(je,pe+.026,-.014),D(Ye,pe+.026,-.014),D(Ye,pe+.032,-.014),D(je,pe+.032,-.014))}}}}function Tl(e,o){const s=$o(o),a=(w,y,z)=>[o.p[0]+w*o.d[0]+z*o.n[0],y,o.p[1]+w*o.d[1]+z*o.n[1]],t=(w,y,z,k,A,P,S)=>{s(w,y,z,k,A,P,S),w.quad(a(y,P,k),a(y,P,A),a(z,P,A),a(z,P,k))},r=2.96,n=5.16,f=o.len-.095,d=w=>o.len-.126*w,c=(w,y,z)=>{const k=K=>[a(0,K,0),a(o.len,K,0),a(d(.945),K,.945),a(0,K,.945)],[A,P,S,D]=k(y),[U,F,te,O]=k(z);w.quad(A,D,S,P),w.quad(U,F,te,O),w.quad(S,D,O,te),w.quad(D,A,U,O),w.quad(P,S,te,F)};c(e.painted,r-.17,r-.025),c(e.terra,r-.025,r),t(e.timberDark,0,f,.77,.895,n,n+.105),t(e.painted,0,f,.79,.946,n+.105,n+.21),t(e.painted,0,f,.93,.967,n+.116,n+.139);const l=[.19,1.31,2.52,f-.19];for(const w of l){t(e.timber,w-.05,w+.05,.78,.88,r,n-.068);for(const[y,z]of[[-.068,.079],[-.043,.114],[-.018,.15]])t(e.timberDark,w-z,w+z,.763,.895,n+y,n+Math.min(0,y+.025))}const i=(w,y)=>{t(e.timber,w,y,.803,.863,r+.845,r+.89),t(e.timber,w,y,.807,.859,r+.055,r+.09);const z=Math.ceil((y-w)/.115);for(let k=1;k<z;k++){const A=w+(y-w)*k/z;s(e.timberDark,A-.012,A+.012,.818,.848,r+.09,r+.845)}};let h=0;for(const w of l)i(h,w-.05),h=w+.05;i(h,f);const p=.99,m=o.H-.09,v=n+.21,g=w=>a(w*o.len/d(p),m-.085,0),b=w=>a(w,v-.085,p);e.soffit.quad(g(0),b(0),b(d(p)),g(d(p)));for(let w=0;w<17;w++){const y=d(p)/17,z=k=>.038*(1-Math.cos(k*Math.PI/3));for(let k=0;k<6;k++){const A=(w+k/6)*y,P=(w+(k+1)/6)*y,S=z(k),D=z(k+1),U=a(A*o.len/d(p),m+S,0),F=a(P*o.len/d(p),m+D,0),te=a(P,v+D,p),O=a(A,v+S,p);e.eaveClay.quad(U,F,te,O);const K=a(A,v+S-.032,p),le=a(P,v+D-.032,p);e.eaveClay.quad(le,K,O,te),e.painted.quad(b(P),b(A),K,le),!w&&!k&&e.painted.quad(b(A),g(A),U,O),w===16&&k===5&&e.painted.quad(g(P),b(P),te,F)}}}function Il(e,o,s){const a=$o(o),t=o.len;if(t<2.4)return;const r=Math.max(1,Math.floor((t-.6)/2.7)),n=t/r,f=Sr.some(({facade:c})=>[o.p,o.q].every(([l,i])=>c.some(([h,p])=>Math.hypot(l-h,i-p)<.001))),d=o.H>4.5;for(let c=0;c<r;c++){const l=n*(c+.5),i=s(),h=i<.62&&s()<.55;if(!f&&i<.62?(Yo(e,a,l,.8,1,2),h?(po(e,a,l-.41,l-.01,1.01,1.99,.03,e.shutterG),po(e,a,l+.01,l+.41,1.01,1.99,.03,e.shutterG)):(po(e,a,l-.98,l-.56,1.01,1.99,0,e.shutterG),po(e,a,l+.56,l+.98,1.01,1.99,0,e.shutterG))):!f&&i<.8&&(Yo(e,a,l,.5,1.45,1.95),xa(e,a,l,.5,1.45,1.95,.1)),d&&s()<.85){const p=s()<.5;oi(o.p,o.q)||(Yo(e,a,l,.8,3.55,4.75),p?(po(e,a,l-.98,l-.56,3.56,4.74,0,e.shutterG),po(e,a,l+.56,l+.98,3.56,4.74,0,e.shutterG)):(po(e,a,l-.41,l-.01,3.56,4.74,.03,e.timber),po(e,a,l+.01,l+.41,3.56,4.74,.03,e.timber)))}s()<.3&&ti(e,a,l+.9,.3)}t>3&&s()<.6&&d1(e,a,t-.25,o.H)}function Gl(e,o,s,a,t){e.stucco.obox(o,s,1,0,.6,.48,a,a+t),e.painted.obox(o,s,1,0,.7,.58,a+t,a+t+.06);for(const r of[-1,1])e.painted.obox(o+r*.24,s,1,0,.1,.4,a+t+.06,a+t+.3);e.terra.obox(o,s,1,0,.8,.66,a+t+.3,a+t+.36),e.roof.obox(o,s,1,0,.74,.6,a+t+.36,a+t+.44)}function _l(e,o,s,a){Yo(e,o,s,.85,a+.1,a+2.15),o(e.painted,s-.85,s+.85,0,.55,a-.1,a),o(e.ironB,s-.85,s+.85,.5,.54,a+.92,a+.96);for(let t=s-.82;t<=s+.83;t+=.11)o(e.ironB,t-.007,t+.007,.515,.53,a,a+.93);o(e.ironB,s-.86,s-.84,0,.54,a+.92,a+.96),o(e.ironB,s+.84,s+.86,0,.54,a+.92,a+.96)}function Dl(e,o,s,a,t,r){o(e.ironB,s-.015,s+.015,0,.26,a+.33,a+.36),o(e.ironB,s-.04,s+.04,0,.02,a+.2,a+.42),o(e.lantern,s-.07,s+.07,.17,.31,a,a+.28),o(e.ironB,s-.095,s+.095,.145,.335,a+.28,a+.33),o(e.ironB,s-.05,s+.05,.19,.29,a+.33,a+.38),o(e.ironB,s-.08,s+.08,.16,.32,a-.04,a);const n=r.p[0]+r.d[0]*s+r.n[0]*.24,f=r.p[1]+r.d[1]*s+r.n[1]*.24;t.push({x:n,y:a+.14,z:f,hanging:!1})}function ql(e,o,s,a,t,r){const{at:n,y:f}=la.lamp,d=f-.12,c=f+.27,l=$o(o),i=(P,S,D)=>[o.p[0]+o.d[0]*(n+P)+o.n[0]*S,D,o.p[1]+o.d[1]*(n+P)+o.n[1]*S],[h,,p]=i(0,r,d);l(e.ironB,n-.05,n+.05,0,.025,d-.32,d-.035),l(e.ironB,n-.014,n+.014,.022,r+.012,d-.109,d-.085);const m=[[.018,-.29],[r-.16,-.2],[r-.04,-.13],[r,-.16],[r-.025,-.22],[r-.076,-.2],[r-.056,-.17]].map(([P,S])=>new L(...i(0,P,d+S)));X0.push(new Nn(new Xs(m),24,.011,6,!1)),X0.push(Fo([[.016,0],[.025,.015],[.025,.057],[.044,.079]],h,d-.104,p));const v=new Vt,g=(P,S)=>[i(-P,r-P,S),i(P,r-P,S),i(P,r+P,S),i(-P,r+P,S)],b=g(.079,d),w=g(.142,c),y=g(.167,c+.03),z=g(.063,c+.164);for(let P=0;P<4;P++){const S=(P+1)%4;v.quad(b[P],b[S],w[S],w[P]),e.ironB.quad(y[P],y[S],z[S],z[P]);const D=new qi(new L(...b[P]),new L(...w[P]));X0.push(new Nn(D,1,.012,6,!1))}for(const[P,S,D]of[[.092,d-.026,d],[.17,c,c+.03],[.066,c+.164,c+.195]])l(e.ironB,n-P,n+P,r-P,r+P,S,D);X0.push(Fo([[.035,0],[.034,.01],[.013,.026],[0,.04]],h,c+.195,p));const k=new Zt(v.build(),e0({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:To},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));k.name="elena-corner-frost",k.receiveShadow=!0;const A=new Zt(Fo([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],h,d,p,12),a.ceramicWhite);A.name="elena-corner-unlit-globe",s.add(k,A),t.push({x:h,y:d+.11,z:p,hanging:!1})}const Wl=Ni.fronts.filter(e=>e.noPorches&&["north-pool-north-row-recess","north-pool-north-row-return","north-pool-parasol-house"].includes(e.id));function u1({p:e,q:o}){return e[0]===-174.06&&e[1]===3.53&&o[0]===-181.78&&o[1]===8.14}function nr(e){return e.p[0]===-184.28&&e.p[1]===9.32&&e.q[0]===-187.71&&e.q[1]===11.38}function jl(e,o){const s=vn.awnings.find(i=>i.id==="np-awning-blue-stripes"),a=$o(o),t=o.len/2,r=o.len*75/328,n=(i,h,p)=>[o.p[0]+o.d[0]*i+o.n[0]*h,p,o.p[1]+o.d[1]*i+o.n[1]*h],f=mn,d=f+s.height+s.drop,c=d+.17,l=Math.min(o.H-.35,5.54);for(const[i,h]of[[f,d-.44],[c,l]]){a(e.timberDark,t-r,t+r,-.01,.024,i,h+.105);for(let v=0;v<4;v++){const g=t-r+v*r/2;po(e,a,g+.005,g+r/2-.005,i,h,.022)}for(const v of[-1,1]){const g=t+v*(r+.105);a(e.painted,g-.105,g+.105,-.01,.155,i,h+.12)}const p=r+.21,m=v=>h+.095*(1-((v-t)/p)**2);for(let v=0;v<16;v++){const g=t-p+v*p/8,b=g+p/8,w=m(g),y=m(b),z=e.painted;z.quad(n(b,.16,y),n(g,.16,w),n(g,.16,w+.15),n(b,.16,y+.15)),z.quad(n(b,.16,y),n(b,0,y),n(g,0,w),n(g,.16,w)),z.quad(n(b,.21,y+.15),n(g,.21,w+.15),n(g,.21,w+.2),n(b,.21,y+.2)),z.quad(n(b,.21,y+.2),n(g,.21,w+.2),n(g,0,w+.2),n(b,0,y+.2)),z.quad(n(b,.21,y+.15),n(b,.16,y+.15),n(g,.16,w+.15),n(g,.21,w+.15))}for(const v of[-1,1]){const g=t+v*p;a(e.painted,g-.006,g+.006,0,.21,h,h+.2)}}a(e.painted,t-r-.26,t+r+.26,-.01,.275,c-.1,c);for(const i of[c+.06,c+.76]){a(e.ironB,t-r-.08,t+r+.08,.215,.242,i,i+.026);for(const h of[-1,1]){const p=t+h*(r+.07);a(e.ironB,p-.012,p+.012,.14,.24,i,i+.026)}}for(let i=-8;i<=8;i++){const h=t+i*r/8;a(e.ironB,h-.009,h+.009,.219,.237,c,c+.78)}}function ar(e,o=!1){const s=o?"np-awning-blue-stripes":"np-awning-grey",a=vn.awnings.find(b=>b.id===s),[t,r]=a.wall,n=Math.hypot(r[0]-t[0],r[1]-t[1]),f=[(r[0]-t[0])/n,(r[1]-t[1])/n],d=a.out,c=$o({p:t,d:f,n:d}),l=o?a.depth:Math.min(1.85,a.depth),i=(o?mn:1.22-.82)+a.height+a.drop,h=i-a.drop*l/a.depth,p=new Vt,m=(b,w,y)=>[t[0]+f[0]*b+d[0]*w,y,t[1]+f[1]*b+d[1]*w],v=m(0,l,h),g=m(n,l,h);p.quad(v,g,m(n,0,i),m(0,0,i)),p.quad(m(0,l,h-.22),m(n,l,h-.22),g,v),c(e.painted,0,n,-.018,.065,i-.055,i+.028),c(e.painted,0,n,l-.072,l+.008,h-.04,h+.02);for(const b of[.06,n-.06])c(e.ironB,b-.014,b+.014,-.01,.046,h-.04,i),c(e.ironB,b-.014,b+.014,.045,l-.06,h-.035,h-.008);return p}function Cl(e,o,s,a){const t=$o(o),r=o.len;if(r<1.4)return;const n=(o.p[0]+o.q[0])/2,f=(o.p[1]+o.q[1])/2,d=Wl.some(({box:[h,p,m,v],facing:g})=>n>=h&&n<=m&&f>=p&&f<=v&&g[0]*o.n[0]+g[1]*o.n[1]>.5),c=Math.max(1,Math.floor((r-.6)/2.5)),l=r/c,i=o.H>4.5;for(let h=0;h<c;h++){const p=l*(h+.5),m=u1(o),v=h===0&&m?3.62:3.4,g=s();g<.42?(Yo(e,t,p,.95,.85,1.95),s()<.6&&(po(e,t,p-.46,p-.01,.86,1.94,.008),po(e,t,p+.01,p+.46,.86,1.94,.008)),xa(e,t,p,.95,.85,1.95,.26),s()<.5&&ti(e,t,p+.85,.32)):g<.62?Al(e,t,p,s()<.5?1:1.4,s):g<.78&&(Yo(e,t,p,.6,1.25,1.85),xa(e,t,p,.6,1.25,1.85,.12)),o.kind==="pool"&&g<.78&&s()<.6&&!d&&kl(e,o,p-Math.min(1,l*.42),p+Math.min(1,l*.42),2.45,1.15);const b=m?fo([...Object.values(e).map(w=>w.idx),Ln,X0]):void 0;if(i&&o.kind==="pool"&&s()<.5)d?Yo(e,t,p,.85,v,5.45):Sl(e,o,p,3.3,Math.min(1.9,l*.8));else if(i){const w=s();if(w<.55){Yo(e,t,p,.9,3.55,4.85);const y=rr(s)*1.3+.15,z=rr(s)*1.3+.15;sr(e,o,p-.58,.46,3.55,4.85,Math.PI-y,1),sr(e,o,p+.58,.46,3.55,4.85,z,1)}else w<.75?d?Yo(e,t,p,.85,v,5.45):_l(e,t,p,3.3):w<.85&&(Yo(e,t,p,.9,3.55,4.85),po(e,t,p-.46,p-.01,3.56,4.84,.06),po(e,t,p+.01,p+.46,3.56,4.84,.06))}if(b==null||b(),i&&m&&h!==1){const w=h===0?r*39/355:.75,y=v+1.24;Yo(e,t,p,w*2,v,y);for(const z of[-1,1])if(h===0){for(const A of[0,1]){const P=p+z*(A*w/2+.006),S=p+z*((A+1)*w/2-.006);po(e,t,Math.min(P,S),Math.max(P,S),v+.012,y-.005,.026,e.timberDark)}const k=p+z*w;t(e.timberDark,Math.min(p,k),Math.max(p,k),.056,.071,v+.58,v+.64)}else{const k=p+z*(w+.12),A=k+z*.32;t(e.timberDark,Math.min(k,A),Math.max(k,A),-.005,.012,v,y),po(e,t,Math.min(k,A),Math.max(k,A),v,y,.012,e.timberDark)}if(h===2){t(e.painted,p-1.19,p+1.19,0,.31,v-.09,v+.012),t(e.stucco,p-1.11,p+1.11,0,.24,v-.43,v-.09);for(const z of[.26,.45])t(e.painted,p-1.16,p+1.16,0,.28,v-z,v-z+.052)}}h%3===1&&s()<.7&&Dl(e,t,Math.min(r-.3,p+l*.5),2.25,a,o)}r>3&&s()<.75&&d1(e,t,.25,o.H),r>7&&s()<.5&&d1(e,t,r-.25,o.H)}function rr(e){return e()}function ir(e,o){const s=$o(o);s(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),s(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function Mn(e,o,s=1){const t=Math.max(.7,Math.min(2.2,s)),r=(.55+t)*.4,n=o.H-.06,f=(m,v)=>[o.p[0]+o.d[0]*m+o.n[0]*v,o.p[1]+o.d[1]*m+o.n[1]*v],d=f(-.05,.55),c=f(o.len+.05,.55),l=f(o.len+.05,-t),i=f(-.05,-t),h=Math.hypot(.55+t,r);e.roof.quadUV([d[0],n,d[1]],[c[0],n,c[1]],[l[0],n+r,l[1]],[i[0],n+r,i[1]],[0,0],[o.len+.1,0],[o.len+.1,h],[0,h]),e.soffit.quad([c[0],n-.05,c[1]],[d[0],n-.05,d[1]],[i[0],n+r-.05,i[1]],[l[0],n+r-.05,l[1]]),e.soffit.quad([d[0],n-.05,d[1]],[c[0],n-.05,c[1]],[l[0],n+r-.05,l[1]],[i[0],n+r-.05,i[1]]);const p=$o(o);for(let m=.18;m<o.len-.1;m+=.5)p(e.timberDark,m-.04,m+.04,0,.55-.12,n-.13,n-.05);p(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,n-.12,n-.02),p(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,n-.025,n+.06);{const[m,v]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let g=.1;g<0;g+=.21){const b=new So(.036,.04,.05,12,1,!1);b.rotateX(Math.PI/2),b.rotateY(Math.atan2(o.n[0],o.n[1])),b.translate(m+o.d[0]*g-o.n[0]*.028,n+.018,v+o.d[1]*g-o.n[1]*.028),sn.push(b)}}p(e.stucco,-.05,o.len+.05,-t-.14,-t+.02,o.H-.1,n+r),p(e.terra,-.06,o.len+.06,-t-.12,-t+.1,n+r-.02,n+r+.07),p(e.terra,-.06,o.len+.06,-t-.08,-t+.06,n+r+.07,n+r+.12);for(const m of[-.05,o.len+.05]){const v=f(m,.55),g=f(m,-t);e.stucco.quad([v[0],n-.05,v[1]],[g[0],n-.05,g[1]],[g[0],n+r-.03,g[1]],[v[0],n-.03,v[1]]),e.stucco.quad([v[0],n-.03,v[1]],[g[0],n+r-.03,g[1]],[g[0],n-.05,g[1]],[v[0],n-.05,v[1]])}}function js(e,o,s,a,t,r,n,f,d=r){const c=new ss;c.moveTo(-s,a),c.lineTo(-r,a),c.lineTo(-r,n),c.absellipse(0,n,r,d,Math.PI,0,!0),c.lineTo(r,a),c.lineTo(s,a),c.lineTo(s,t),c.lineTo(-s,t),c.lineTo(-s,a);const l=new us(c,{depth:f,bevelEnabled:!1,curveSegments:28}),[i,h]=Q(e,o,0),p=new U0().makeBasis(new L(e.az,0,-e.ax),new L(0,1,0),new L(e.ax,0,e.az));return p.setPosition(i,0,h),l.applyMatrix4(p),l}function Ft(e,o,s,a,t,r,n,f){const[d,c]=Q(o,(s+a)/2,(t+r)/2);e.obox(d,c,o.ax,o.az,a-s,r-t,n,f)}function Ll(e){const o=new Vt,s=new Wo;s.name="architecture";const a=new Vt,t={stucco:new Vt,painted:new Vt,glass:new Vt,timber:new Vt,timberDark:new Vt,ironG:new Vt,ironB:new Vt,terra:new Vt,eaveClay:new Vt,roof:new Vt,lantern:new Vt,ceramic:new Vt,rubber:new Vt,soffit:new Vt,pane:new Vt,awning:new Vt,shutterG:new Vt,coir:new Vt,hose:new Vt},r=[],n=[],f=[],d=[],c=b0(T0.origin,T0.along),l=[];X0=[],sn=[],Ln=[];const i=zl();for(const V of sc)i.push([Mo(V)]);const h=Ca.filter(V=>!V.passage||V.passage==="Calle Elena covered walkway").map(V=>[Mo(V.ring),...V.holes.map(Mo)]);let p=[];try{p=I1.difference(I1.union(h[0],...h.slice(1)),...i)}catch(V){console.warn("pilot: clipping failed",V),p=h.map(ne=>ne)}const m=(V,ne)=>{for(const ue of Ca)if(as(V,ne,ue.ring)){const xe=ms(ue.id)/4294967296;return ue.floors>=2?5.75+xe*.5:ue.floors===1?3.15+xe*.3:2.6}return 5.9};for(const V of p){const ne=V[0];if(Math.abs(ha(ne))<1.5)continue;let ue=0,xe=0;for(const Fe of ne)ue+=Fe[0],xe+=Fe[1];ue/=ne.length,xe/=ne.length;let _e=m(ue,xe);if(!as(ue,xe,ne)){const Fe=ne[0],B=ne[1];_e=m((Fe[0]+B[0])/2+.01,(Fe[1]+B[1])/2+.01)}t.stucco.seed=ms(String(ue.toFixed(1)))%997/997;const ve=Ee(ms(ue.toFixed(1)+"/"+xe.toFixed(1)))()<.62,Pe=V.map((Fe,B)=>{const re=Fe.slice(0,-1),be=ha(re);return(B===0?be>0:be<0)?re:re.slice().reverse()});for(const Fe of Pe)for(let B=0;B<Fe.length;B++){const re=Fe[B],be=Fe[(B+1)%Fe.length],He=be[0]-re[0],rt=be[1]-re[1],We=Math.hypot(He,rt);if(We<.05)continue;const ot=[He/We,rt/We],Te=[ot[1],-ot[0]],[De,Xe]=mt(oo,(re[0]+be[0])/2,(re[1]+be[1])/2),Pt=De>-2&&De<32&&Math.abs(Xe)<12?a:t.stucco,Dt=oi(re,be);Dt?El(t,{p:re,d:ot,n:Te,len:We,H:_e},Dt==="loggia"):Pt.quad([be[0],-.02,be[1]],[re[0],-.02,re[1]],[re[0],_e,re[1]],[be[0],_e,be[1]],0,-.02);const oe=(re[0]+be[0])/2+Te[0]*.5,Se=(re[1]+be[1])/2+Te[1]*.5;if(nc(oe,Se))continue;let ze="back";for(const Ce of No)_s(Ce,oe,Se).d<Ce.front+.6&&(ze="lane");oe>Qt.x0&&oe<Qt.x1&&Se>Qt.z0&&Se<Qt.z1&&(ze="pool");{const Ce=Se>68?a1:n1,ke=Ce[0]-oe,it=Ce[1]-Se,et=Math.hypot(ke,it);ze==="back"&&et<30&&(ke*Te[0]+it*Te[1])/et>.55&&We>2.5&&(ze="pool")}const ye=ko(vo[0],oe,Se,.6)||ko(vo[1],oe,Se,.8)||ko(vo[3],oe,Se,.8);ye&&(ze="back");const Ne=Yi(oe,Se)?fo([...Object.values(t).map(Ce=>Ce.idx),X0,sn,n,Ln]):void 0,Ve={p:re,q:be,d:ot,n:Te,len:We,H:_e,kind:ze};let Ue=.2;{const Ce=(re[0]+be[0])/2,ke=(re[1]+be[1])/2;for(;Ue<8&&as(Ce-Te[0]*Ue,ke-Te[1]*Ue,ne);)Ue+=.2}if(ze==="back"&&!ye&&Fe===Pe[0]&&We>2.4){const Ce=(re[0]+be[0])/2+Te[0]*1.6,ke=(re[1]+be[1])/2+Te[1]*1.6;let et=Ce>Tn.x0-12&&Ce<Tn.x1+12&&ke>Tn.z0-12&&ke<Tn.z1+12&&!or(p,Ce,ke);for(const zt of vo)ko(zt,Ce,ke,.6)&&(et=!1);et&&Il(t,Ve,Ee(ms("b"+re[0].toFixed(2)+","+re[1].toFixed(2))))}if(nr(Ve))jl(t,Ve),f.push({p:re,q:be,n:Te,top:Math.min(_e,3.2)});else if(ze==="lane"||ze==="pool"){const Ce=Ee(ms(re[0].toFixed(2)+","+re[1].toFixed(2)));Cl(t,Ve,Ce,n),Ce()<.35&&We>2&&f.push({p:re,q:be,n:Te,top:Math.min(_e,3.2),shadeHost:u1(Ve)})}B<0||Fe!==Pe[0]||(u1(Ve)||nr(Ve)?ir(t,Ve):ve||ze==="lane"||ze==="pool"?We>.8&&Mn(t,Ve,Ue/2-.05):Dt==="loggia"?Tl(t,Ve):We>.3&&ir(t,Ve)),Ne==null||Ne()}if(ve&&Math.abs(ha(ne))>28&&as(ue,xe,ne)){const Fe=Ee(ms("ch"+ue.toFixed(1))),B=ue+(Fe()-.5)*1.5,re=xe+(Fe()-.5)*1.5;as(B,re,ne)&&Gl(t,B,re,_e-.1,1.7+Fe()*.5)}try{t.painted.horizontal(Pe[0],_e,!0,void 0,Pe.slice(1))}catch{}}const v=Re,g=6.15,b=Po;t.painted.horizontal(f0(v,0,b,-Qe-.26,Qe+.26),is,!1),Ft(t.stucco,v,0,b,-Qe-.3,Qe+.3,is,g);const{risers:w,rampLength:y,rampAcross:z}=$0.level,k=(V,ne,ue,xe)=>{const _e=f0(v,V,ne,ue,xe);for(let ve=0;ve<4;ve++){const[Pe,Fe]=_e[ve],[B,re]=_e[(ve+1)%4];t.terra.quad([Pe,0,Fe],[Pe,Oe,Fe],[B,Oe,re],[B,0,re])}t.terra.horizontal(_e,0,!1)};k(w[2]+.04,b,-Qe,z[0]),k($0.level.rampLength,b,z[0],Qe),k(q0.a0,q0.a1,-q0.hw,q0.hw);const A=Oe/w.length;for(let V=0;V<2;V++){const ne=w[V];Ft(t.painted,v,ne,w[V+1],-Qe,z[0],0,(V+1)*A-.03),Ft(t.terra,v,ne+.04,w[V+1],-Qe,z[0],(V+1)*A-.03,(V+1)*A),Ft(t.painted,v,ne,ne+.04,-Qe,z[0],(V+1)*A-.03,(V+1)*A+.004)}Ft(t.painted,v,w[2],w[2]+.04,-Qe,z[0],0,Oe+.004);{const V=z[0],ne=Qe,ue=Q(v,0,V),xe=Q(v,0,ne),_e=Q(v,y,V),ve=Q(v,y,ne);t.rubber.quad([ue[0],0,ue[1]],[xe[0],0,xe[1]],[xe[0],.005,xe[1]],[ue[0],.005,ue[1]]),t.rubber.quad([ue[0],.005,ue[1]],[xe[0],.005,xe[1]],[ve[0],Oe,ve[1]],[_e[0],Oe,_e[1]]),t.painted.quad([ue[0],0,ue[1]],[_e[0],0,_e[1]],[_e[0],Oe,_e[1]],[ue[0],.005,ue[1]])}const P=[],S=Qe-.05;P.push(js(v,-.3,Qe+.3,0,g,S,1.72,.3,S*Qr)),P.push(js(v,b-.3,Qe+.3,Oe-.01,g,1.15,Oe+1.42,.32));const D=new Set(P),U=(V,ne)=>{const ue=V.map(([xe,_e])=>Q(v,xe,_e));t.painted.horizontal(ue,ne,!1),t.painted.horizontal(ue,ne+.08);for(let xe=0;xe<ue.length;xe++){const[_e,ve]=ue[xe],[Pe,Fe]=ue[(xe+1)%ue.length];t.painted.quad([Pe,ne,Fe],[_e,ne,ve],[_e,ne+.08,ve],[Pe,ne+.08,Fe])}};for(const V of[-1,1]){const ne=Qe+.004,ue=q0.hw+.004,xe=[[b-.36,1.11],[b+.08,1.11],[b+.08,ue],[b+.016,ue],[b+.016,1.154],[b-.296,1.154],[b-.296,ne],[b-.36,ne]];V<0&&xe.reverse(),U(xe.map(([_e,ve])=>[_e,ve*V]),Oe+1.37)}U([[-.36,-Qe-.3],[-.28,-Qe-.296],[-.28,-Qe+.046],[-.36,-Qe+.05]],1.67);const F=q0;Ft(t.stucco,v,F.a0,F.a1+.3,-F.hw-.3,-F.hw,0,3.4);const te=(V,ne,ue,xe,_e,ve,Pe)=>{const Fe=_e>0?Math.min(ue,F.a1-.205):ue;Ft(V,v,ne,Fe,F.hw-_e,F.hw-xe,ve,Pe),ve>0&&V.horizontal(f0(v,ne,Fe,F.hw-_e,F.hw-xe),ve,!1)},O=.165;te(t.stucco,F.a0,F.a1+.3,-.3,-O,0,3.4);let K=F.a0;for(const[V,ne,ue,xe]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const _e=V-ne,ve=V+ne;te(t.stucco,K,_e,-O,0,0,3.4),te(t.terra,_e,ve,-O,0,0,Oe+.04);const Pe=new ss;Pe.moveTo(-ne,ue),Pe.quadraticCurveTo(0,ue+2*xe,ne,ue),Pe.lineTo(ne,3.4),Pe.lineTo(-ne,3.4),Pe.closePath();const Fe=new us(Pe,{depth:O,bevelEnabled:!1,curveSegments:16}),[B,re]=Q(v,V,F.hw);Fe.applyMatrix4(new U0().makeBasis(new L(v.ax,0,v.az),new L(0,1,0),new L(v.cx,0,v.cz)).setPosition(B,0,re)),P.push(Fe);for(let be=0;be<8;be++){const He=1.38+.084*be;te(t.ceramic,V-.04,V+.04,-O,-O+.012,He,He+.081)}K=ve}te(t.painted,11.4,12.16,0,.07,2.52,2.63),te(t.painted,11.36,12.17,0,.1,2.63,2.68),te(t.stucco,K,12.33,-O,0,0,3.4),te(t.stucco,12.71,F.a1+.3,-O,0,0,3.4),te(t.stucco,12.33,12.71,-O,0,0,.82),te(t.stucco,12.33,12.71,-O,0,2.46,3.4),te(t.timberDark,12.33,12.71,-O,-.12,.82,2.46),xa(t,te,12.52,.38,.85,2.43,.095,!0);const le=Sn.opening/2+Sn.pierWidth/2,me=.075,we=le-Sn.pierWidth/2,N=(we+me)/2,ie=Oe+2,pe=ie-Oe-.06,je=pe/2,Ye=F.a1;for(const V of[-le,0,le]){const ne=V===0?me:Sn.pierWidth/2;Ft(t.painted,v,Ye-.13,Ye+.13,V-ne,V+ne,Oe,ie),Ft(t.painted,v,Ye-.17,Ye+.17,V-ne-.04,V+ne+.04,ie-.055,ie)}const qt=(V,ne,ue,xe,_e,ve)=>{const Pe=Fe=>{const B=Math.abs(Fe),re=B<xe?B/xe:1+(B-xe)/(ue-xe);return _e+ve*(.74-.26*Math.cos(re*Math.PI))};for(const Fe of[!1,!0]){const B=new ss,re=Fe?.36:.28;B.moveTo(-ue,Fe?Pe(-ue)-.044:_e);for(let We=1;We<=24;We++){const ot=ue*(We/12-1);B.lineTo(ot,Fe?Pe(ot)-.044:_e)}for(let We=24;We>=0;We--){const ot=ue*(We/12-1);B.lineTo(ot,Pe(ot)-(Fe?0:.044))}B.closePath();const be=new us(B,{depth:re,bevelEnabled:!1}),[He,rt]=Q(v,V-re/2,ne);be.applyMatrix4(new U0().makeBasis(new L(-v.cx,0,-v.cz),new L(0,1,0),new L(v.ax,0,v.az)).setPosition(He,0,rt)),P.push(be)}};qt(Ye,0,F.hw,N,ie,.16);for(const V of[-1,1]){const ne=V*N,ue=(we-me)/2,xe=ne-.0425,_e=ne+.0425,ve=ie+.014;Ft(t.ironB,v,Ye-.151,Ye-.138,xe,_e,ve,ve+.08),t.ironB.horizontal(f0(v,Ye-.151,Ye-.138,xe,_e),ve,!1);const Pe=(re,be,He,rt)=>Ft(t.ironB,v,Ye-be,Ye+be,ne+re-be,ne+re+be,Oe+He,Oe+rt);for(const re of[-1,1]){Pe(re*(ue-.02),.019,.05,pe);const be=re*(ue-.02)*.63;Pe(be,.011,.05,je-.042),Pe(be,.011,je+.042,pe);const[He,rt]=Q(v,Ye,ne+be),We=new Es(.045,.01,6,16);We.rotateY(Math.atan2(-v.cz,v.cx)).translate(He,Oe+je,rt),X0.push(We),Pe(re*(ue-.02)*.31,.009,.05,pe);for(const ot of[-1,1]){const Te=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([De,Xe])=>{const[Pt,Dt]=Q(v,Ye,ne+re*De);return new L(Pt,Oe+je+ot*Xe,Dt)});X0.push(new Nn(new Xs(Te),14,.007,5,!1))}}Pe(0,.01,.05,pe);const Fe=ne+V*(ue-.02),B=ne-V*(ue-.055);Ft(t.ironB,v,Ye-.041,Ye+.029,B-.05,B+.05,Oe+je-.15,Oe+je+.025);for(const re of[.17,pe-.405]){Ft(t.ironB,v,Ye-.031,Ye+.031,Fe-.049,Fe+.049,Oe+re,Oe+re+.045);const[be,He]=Q(v,Ye-.028,Fe);X0.push(Fo([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],be,Oe+re-.02,He,10))}for(const re of[.05,pe-.045])Ft(t.ironB,v,Ye-.034,Ye+.034,ne-ue,ne+ue,Oe+re,Oe+re+.045)}const Ze=no,s0=Oe+2.25;for(const V of[-1,1]){const ne=(_e,ve,Pe,Fe,B,re,be)=>Ft(_e,v,ve,Pe,V>0?Fe:-B,V>0?B:-Fe,re,be);ne(t.stucco,Ze.a0,Ze.a1+.3,Ze.hw,Ze.hw+.3,0,s0),ne(t.painted,Ze.a0,Ze.a1+.3,Ze.hw-.04,Ze.hw+.34,s0,s0+.07),ne(t.painted,Ze.a0+.3,Ze.a1-.3,Ze.path,Ze.path+.1,Oe,Oe+.16);const ue=Q(v,V>0?Ze.a0+.4:Ze.a1-.4,V*Ze.hw),xe=Q(v,V>0?Ze.a1-.4:Ze.a0+.4,V*Ze.hw);f.push({p:ue,q:xe,n:[-v.cx*V,-v.cz*V],top:s0+.05});for(let _e=Ze.a0+.6;_e<Ze.a1-.4;_e+=.6){const[ve,Pe]=Q(v,_e,V*(Ze.path+Ze.hw)/2+V*.05);d.push({x:ve,z:Pe,nx:v.cx*V,nz:v.cz*V,width:Ze.hw-Ze.path-.12,lane:"garden",s:_e})}}for(const V of[-1,1]){const ne=(_e,ve,Pe,Fe,B,re,be)=>Ft(_e,v,ve,Pe,V>0?Fe:-B,V>0?B:-Fe,re,be);ne(t.stucco,F.a0,F.a1+.3,F.hw,F.hw+.3,3.4,6.14),ne(t.painted,F.a0,F.a1+.32,F.hw-.025,F.hw+.32,6.14,6.22),ne(t.stucco,F.a1+.1,F.a1+.3,F.hw+.3,Ze.hw,0,6.14),ne(t.painted,F.a1+.08,F.a1+.32,F.hw+.32,Ze.hw,6.14,6.22),ne(t.stucco,Ze.a0,Ze.a1+.3,Ze.hw,Ze.hw+.3,s0+.07,6.14),ne(t.painted,Ze.a0,Ze.a1+.3,Ze.hw-.025,Ze.hw+.32,6.14,6.22);const ue=F.a1-(V>0?.98:1.38),xe=V>0?3.63:3.82;ne(t.timberDark,ue-.44,ue+.44,F.hw-.055,F.hw,xe,5.25);for(let _e=0;_e<2;_e++){const ve=ue-.395+.405*_e;ne(t.shutterG,ve,ve+.385,F.hw-.071,F.hw-.055,xe+.04,5.21)}ne(t.terra,ue-.5,ue+.5,F.hw-.2,F.hw,xe-.065,xe),t.painted.horizontal(f0(v,ue-.5,ue+.5,V*F.hw,V*(F.hw-.2)),xe-.065,!1);for(let _e=-4;_e<=4;_e++)ne(t.ironB,ue+_e*.11-.009,ue+_e*.11+.009,F.hw-.168,F.hw-.15,xe,xe+.88);ne(t.ironB,ue-.46,ue+.46,F.hw-.18,F.hw-.14,xe+.88,xe+.915);for(const _e of[ue-.46,ue+.44])ne(t.ironB,_e,_e+.02,F.hw-.14,F.hw,xe+.88,xe+.915)}{const ue=(xe,_e,ve,Pe,Fe,B)=>Ft(xe,v,27.85-Pe,27.85+Pe,-.52+_e,-.52+ve,Fe,B);for(const xe of[-1,1]){const _e=xe*.575;ue(t.painted,Math.min(.99*xe,1.54*xe),Math.max(.99*xe,1.54*xe),.14,0,2.56);for(let ve=-3;ve<=3;ve++){const Pe=_e+ve*.135;ue(t.ironB,Pe-.013,Pe+.013,.017,.04,2.3)}for(const ve of[.04,2.26])ue(t.ironB,_e-.415,_e+.415,.021,ve,ve+.04);if(xe<0)for(let ve=0;ve<6;ve++){const Pe=_e-.405+ve*.135;Ft(t.timber,v,27.85+.028,27.85+.075,-.52+Pe,-.52+Pe+.133,0,2.3)}}ue(t.painted,-.16,.16,.14,0,2.3),ue(t.painted,-.99,.99,.14,2.3,2.56),qt(27.85,-.52,1.27,.575,2.56,.16),Ft(t.painted,v,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),Ft(t.stucco,v,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const y0=Ca.find(V=>V.id==="6265201UF1366N_part2");if(y0){const[V,ne]=[...y0.ring].sort((ot,Te)=>mt(v,...ot)[0]-mt(v,...Te)[0]).slice(0,2).sort((ot,Te)=>mt(v,...ot)[1]-mt(v,...Te)[1]),ue=ne[0]-V[0],xe=ne[1]-V[1],_e=Math.hypot(ue,xe),ve=_e/2,Pe=b0([(V[0]+ne[0])/2,(V[1]+ne[1])/2],[xe,-ue]),Fe=(ot,Te,De,Xe,Pt,Dt,oe)=>Ft(ot,Pe,Te,De,Xe,Pt,Dt,oe),B=2.17,re=1.08,be=4.22,He=5.7,rt=6.06,We=2.2;P.push(js(Pe,0,ve,0,be,re,B,.32)),Fe(t.stucco,.32,We,-ve,ve,B+re,rt),t.soffit.horizontal(f0(Pe,.32,We,-re,re),B+re,!1),Fe(t.painted,0,.32,-ve,ve,He,rt),Fe(t.painted,-.035,.32,-.083,.083,be,He),Fe(t.painted,-.055,0,-ve,ve,He,He+.07),Fe(t.painted,-.052,0,-ve,ve,be-.1,be),Fe(t.ironB,-.065,0,-.054,.054,3.55,3.92),Fe(t.ironB,-.265,-.065,-.02,.02,3.83,3.87),Fe(t.pane,-.342,-.158,-.092,.092,3.51,3.83),Fe(t.ironB,-.38,-.12,-.13,.13,3.83,3.89),Fe(t.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const ot of[-.092,.092])Fe(t.ironB,-.353,-.329,ot-.012,ot+.012,3.51,3.83);for(const ot of[-1,1]){const Te=(De,Xe,Pt,Dt,oe,Se,ze)=>Fe(De,Xe,Pt,ot>0?Dt:-oe,ot>0?oe:-Dt,Se,ze);Te(t.stucco,.32,We,re,ve,0,B+re),Te(t.painted,0,.32,ve-.16,ve,be,He),Te(t.timberDark,.12,.32,.083,ve-.16,be,He);for(let De=0;De<3;De++){const Xe=(ve-.3)/3,Pt=.12+De*Xe;if(De===2){Te(t.timberDark,.065,.12,Pt,Pt+Xe-.035,be+.06,He-.065);for(let Dt=0;Dt<18;Dt++){const oe=be+.092+.074*Dt;Te(t.timber,.043,.065,Pt+.023,Pt+Xe-.058,oe,oe+.042)}}else Te(t.glass,.1,.12,Pt,Pt+Xe-.035,be+.06,He-.065);De<2&&Te(t.timberDark,.085,.1,Pt,Pt+Xe-.035,be+.67,be+.703)}}for(const ot of[-1,1]){const Te=ot<0?-ve+.16:.083,De=ot<0?-.083:ve-.16;Fe(t.painted,-.075,.12,Te,De,be,be+.045),t.painted.horizontal(f0(Pe,-.075,0,Te,De),be,!1)}for(let ot=0;ot<16;ot++){const[Te,De]=Q(Pe,-.589,(ot-7.5)*_e/16),Xe=new Es(.074,.012,5,9,Math.PI);Xe.rotateY(Math.atan2(-Pe.cz,Pe.cx)).translate(Te,rt-.081,De),sn.push(Xe)}Mn(t,{p:ne,d:[-Pe.cx,-Pe.cz],n:[-Pe.ax,-Pe.az],len:_e,H:rt},1.7)}Ft(t.painted,v,Ze.a1-.032,Ze.a1+.232,-1.7,Ze.hw,s0,s0+.055),k(Ze.a0,Ze.a1+.3,-1.7,Ze.hw),Ft(t.painted,v,Ze.a1,Ze.a1+.2,-1.7,Ze.hw,Oe,s0),f.push({p:Q(v,F.a0+.2,F.hw),q:Q(v,F.a1-.2,F.hw),n:[-v.cx,-v.cz],top:3.4}),f.push({p:Q(v,F.a1-.2,-F.hw),q:Q(v,F.a0+.2,-F.hw),n:[v.cx,v.cz],top:3.4});const v0=[],M0=[],_0=new Vt,P0=new Vt,W0=(V,ne,ue,xe)=>{const[_e,ve]=Q(v,V,ne),Pe=new L(-Math.sign(ne)*v.cx,0,-Math.sign(ne)*v.cz),Fe=new vs().setFromUnitVectors(new L(0,1,0),Pe),B=Fo([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);v0.push(B.applyQuaternion(Fe).translate(_e,Oe+ue,ve)),v0.push(new Dn(xe,14,10).translate(_e+.045*Pe.x,Oe+ue,ve+.045*Pe.z))};for(const{side:V,along:ne,width:ue,height:xe,bays:_e}of wn){const ve=(We,ot,Te,De,Xe,Pt,Dt)=>Ft(We,v,ot,Te,V*Qe-Math.max(V*De,V*Xe),V*Qe-Math.min(V*De,V*Xe),Oe+Pt,Oe+Dt),Pe=ne-ue/2,Fe=ne+ue/2,B=6.55,re=Ks/2,be=_e[0]-re,He=_e[1]+re;for(const[We,ot]of[[0,be],[_e[0]+re,Pe-.1],[Fe+.1,_e[1]-re],[He,B-.44],[B+.44,b]])if(V<0&&We===0){const Te=w[1],De=ot-.16,Xe=-pn-.06;ve(t.painted,We,Te,Xe,0,-Oe,2.65),ve(t.painted,Te,De,Xe,-.18,-Oe,2.65),ve(t.painted,De,ot,Xe,0,-Oe,2.65),ve(t.painted,Te,De,-.18,0,-Oe,-.008),ve(t.terra,Te,De,-.18,0,-.008,0)}else ve(t.painted,We,ot,-pn-.06,0,-Oe,2.65);ve(_0,be,He,-.025,.016,-.04,Ro),ve(t.painted,Pe-.1,Fe+.1,-.3,0,xe+.08,2.65),t.painted.horizontal(f0(v,Pe-.1,Fe+.1,V*Qe,V*(Qe+.27)),Oe+xe+.08,!1),ve(t.terra,Pe-.1,Fe+.1,-.26,-.025,0,Ro);for(const We of _e){const ot=We-re,Te=We+re,De=pn,Xe=Ro;ve(t.terra,ot,Te,-De-.04,-.025,0,Xe);const Pt=new ss;Pt.moveTo(-re,2.1),Pt.quadraticCurveTo(0,2.32,re,2.1),Pt.lineTo(re,2.65),Pt.lineTo(-re,2.65),Pt.closePath();const Dt=new us(Pt,{depth:De+.05,bevelEnabled:!1,curveSegments:18}),[oe,Se]=Q(v,We,V*Qe+Math.min(V,0)*(De+.05));Dt.applyMatrix4(new U0().makeBasis(new L(v.ax,0,v.az),new L(0,1,0),new L(v.cx,0,v.cz)).setPosition(oe,Oe,Se));const ze=new Zt(Dt,e.painted);ze.castShadow=ze.receiveShadow=!0,s.add(ze);const ye=V>0&&We===_e[1],Ae=ye?t.timberDark:t.timber,Ne=(Me,qe,Be,dt,ft,ut,nt)=>ve(Me,We+qe,We+Be,dt-De,ft-De,Xe+ut,Xe+nt);Ne(t.timberDark,-re,re,-.07,-.015,0,2.14),Ne(t.timberDark,-.415,.415,-.016,.008,.015,1.99);const Ve=Ae.seed;for(const Me of[-1,1])Ne(t.timberDark,Me*.438-.023,Me*.438+.023,-.016,.036,0,2.045),Ae.seed=2,Ne(Ae,Me*.373-.036,Me*.373+.036,.007,.026,.02,1.98),Ae.seed=Ve;const Ue=.337;Ae.seed=3;for(const Me of[.02,.82,1.9])Ne(Ae,-Ue,Ue,.007,.026,Me,Me+.08);for(let Me=0;Me<6;Me++){const qe=-.33+Me*.11;Ae.seed=(ye?-1:1)*(4+Me);for(const[Be,dt]of[[.1,.82],[.9,1.9]])Ne(Ae,qe,qe+.106,.008,.017,Be,dt)}Ae.seed=Ve;const Ce=V<0&&We===_e[1],ke=ye?1.52:1.36,it=ye?X0:M0,et=(Me,qe,Be,dt,ft,ut)=>{const nt=V*(Qe+De-ft),$t=V*(Qe+De-dt);Me.horizontal(f0(v,We+qe,We+Be,Math.min(nt,$t),Math.max(nt,$t)),Oe+Xe+ut,!1)};et(t.timberDark,-.415,.415,-.015,.008,.015),Ae.seed=3,et(Ae,-.409,.409,.008,.026,.02);for(const Me of[.82,1.9]){et(Ae,-Ue,Ue,.017,.026,Me),et(Ae,-Ue,-.33,.008,.017,Me),et(Ae,.326,Ue,.008,.017,Me);for(let qe=1;qe<6;qe++){const Be=-.33+qe*.11;et(Ae,Be-.004,Be,.008,.017,Me)}}if(Ae.seed=Ve,ye)Ne(t.ironB,-.096,.096,.016,.019,ke-.1,ke+.1),Ne(t.glass,-.089,.089,.019,.021,ke-.093,ke+.093),et(t.glass,-.089,.089,.019,.021,ke-.093),et(t.ironB,-.096,.096,.017,.019,ke-.1),et(t.ironB,-.004,0,.016,.017,ke-.1);else if(Ce){const Me=(Be,dt)=>[[-Be,-Be],[Be,-Be],[Be,Be],[-Be,Be]].map(([ft,ut])=>{const[nt,$t]=Q(v,We+ft,-Qe-De+dt);return[nt,Oe+Xe+ke+ut,$t]});let qe=Me(.095,.008);for(const[Be,dt]of[[.095,.027],[.091,.031],[.058,.022],[.056,.019]]){const ft=Me(Be,dt);for(let ut=0;ut<4;ut++){const nt=(ut+1)%4;Ae.quad(qe[ut],qe[nt],ft[nt],ft[ut])}qe=ft}Ne(t.glass,-.057,.057,.008,.02,ke-.057,ke+.057),et(t.glass,-.057,.057,.017,.02,ke-.057)}else Ne(t.glass,-.117,.117,.017,.02,1.23,1.49),et(t.glass,-.117,.117,.017,.02,1.23);const zt=ye?.008:.011,vt=ye?.276:.36,at=Me=>{const qe=Me.getAttribute("uv");for(let Be=0;Be<qe.count;Be++)qe.setX(Be,-512);it.push(Me)};if(Ce){const[Me,qe]=Q(v,We,-Qe-De),Be=new U0().makeBasis(new L(v.ax,0,v.az),new L(0,1,0),new L(v.cx,0,v.cz)).setPosition(Me,Oe+Xe+ke,qe),dt=.045,ft=dt-.0068,ut=dt+.0068,nt=[];for(let Bt=0;Bt<4;Bt++)for(const[Tt,pt]of[[-ut,-ut],[-ut,-.1343],[-ft,-.1343],[-ft,-ut],[ft,-ut],[ft,-.1343],[ut,-.1343]])nt.push(new B0(Tt,pt).rotateAround(new B0,Bt*Math.PI/2));const $t=new ss(nt);$t.holes.push(new gr().moveTo(-ft,-ft).lineTo(-ft,ft).lineTo(ft,ft).lineTo(ft,-ft).closePath()),at(new us($t,{depth:.0136,bevelSize:7e-4,bevelThickness:7e-4,bevelSegments:1}).translate(0,0,.0357).applyMatrix4(Be));for(const Bt of[-dt,dt])for(const Tt of[-.127,.127])for(const[pt,u0]of[[Bt,Tt],[Tt,Bt]])at(new zo(.012,.012,.02).translate(pt,u0,.026).applyMatrix4(Be))}else for(const Me of ye?[-.044,.044]:[-.11,0,.11]){const[qe,Be]=Q(v,We+Me,V*(Qe+De-(ye?.03:.034)));at(new So(zt,zt,vt,10).translate(qe,Oe+Xe+ke,Be));for(const $t of ye?[ke-.126,ke+.126]:[1.19,1.53]){const[Bt,Tt]=Q(v,We+Me,V*(Qe+De-.023));X0.push(new Dn(.017,10,6).translate(Bt,Oe+Xe+$t,Tt))}const[dt,ft]=Q(v,We,V*(Qe+De-(ye?.044:.051))),ut=new vs().setFromUnitVectors(new L(0,1,0),new L(v.ax,0,v.az)),nt=ye?.008:.01;at(new So(nt,nt,vt,10).applyQuaternion(ut).translate(dt,Oe+Xe+ke+Me,ft))}if(ye){const Me=new ss;Me.moveTo(-.065,-.073).lineTo(.065,-.073).lineTo(.065,.073).lineTo(-.065,.073).closePath();const qe=new Zt(new us(Me,{depth:.009,bevelThickness:.002,bevelSize:.002,bevelSegments:1}),$n(null,new tt(.012,.019,.038),"elenaBlankTile")),[Be,dt]=Q(v,We,Qe-.009);qe.name="elena-blank-tile",qe.position.set(Be,Oe+2.325,dt),qe.rotation.y=Math.atan2(-v.az,v.ax),qe.receiveShadow=!0,s.add(qe);const ft=(pt,u0)=>{const x0=(t0,Wt)=>{const[Rt,E0]=Q(v,We+t0,Qe+De-u0);return[Rt,Oe+Xe+Wt,E0]},D0=1.976+(pt-.406);return[x0(-pt,0),x0(-pt,D0),x0(pt,D0),x0(pt,0)]};let ut=ft(.406,.007);for(const[pt,u0]of[[.41,.044],[.417,.044],[.421,.038],[.439,.038],[.443,.045],[.449,.045],[.452,.035],[.457,-.016]]){const x0=ft(pt,u0);for(let D0=0;D0<3;D0++)Ae.quad(ut[D0],x0[D0],x0[D0+1],ut[D0+1],pt,0);ut=x0}Ne(t.ironB,-re,-.431,.034,.078,1.49,1.61),t.ironB.horizontal(f0(v,ot,We-.431,Qe+De-.078,Qe+De-.034),Oe+Xe+1.49,!1);const[nt,$t]=Q(v,We-.32,Qe+De-.024),Bt=new vs().setFromUnitVectors(new L(0,1,0),new L(-v.cx,0,-v.cz)),Tt=pt=>Fo(pt,0,0,0,14).applyQuaternion(Bt).translate(nt,Oe+Xe+.86,$t);X0.push(Tt([[.035,0],[.035,.005],[.031,.01],[.03,.017],[.016,.025],[0,.025]])),v0.push(Tt([[.011,.021],[.012,.032],[.023,.037],[.025,.047],[.022,.054],[.018,.058],[0,.059]]))}else W0(We-.32,V*(Qe+De-.025),Xe+.86,.03);const st=(Me,qe,Be)=>{const dt=V*(Qe+qe),ft=Be/2,ut=f0(v,Me-ft,Me+ft,dt-ft,dt+ft);if(ye)for(let nt=0;nt<4;nt++){const[$t,Bt]=ut[nt],[Tt,pt]=ut[(nt+1)%4],u0=Oe+Xe+.004,x0=u0+.002;t.terra.quad([$t,u0,Bt],[$t,x0,Bt],[Tt,x0,pt],[Tt,u0,pt])}P0.horizontal(ut,Oe+Xe+.006,!0,(nt,$t)=>{const[Bt,Tt]=mt(v,nt,$t);return[.5-V*(Bt-Me)/Be,.5+V*(Tt-dt)/Be]})};if(ye){ve(t.terra,We-.36,We+.36,-.76,-.16,Xe,Xe+.004);for(let Me=0;Me<12;Me++)st(We+(Me-5.5)*.06,.19,.057);for(const Me of[-1,1])for(let qe=1;qe<=9;qe++)st(We+Me*.33,.19+qe*.06,.057);ve(t.coir,We-.3,We+.3,-.76,-.22,Xe+.004,Xe+.019)}else{ve(t.painted,We-.37,We+.37,-.82,-.14,Xe,Xe+.004);for(let Me=0;Me<10;Me++)st(We+(Me-4.5)*.073,.18,.07);for(const Me of[-1,1])for(let qe=1;qe<=8;qe++)st(We+Me*.3285,.18+qe*.073,.07);ve(t.coir,We-.29,We+.29,-.81,-.22,Xe+.004,Xe+.019)}ve(t.painted,ot,ot+.022,-.46,-.38,1.16,1.25)}ve(t.timberDark,Pe-.1,Fe+.1,-.25,-.19,Ro,xe+.08);for(const We of[Pe-.1,Fe])ve(t.timberDark,We,We+.1,-.19,-.135,Ro,xe),ve(t.timber,We+.016,We+.084,-.135,-.128,Ro,xe);ve(t.timberDark,Pe-.1,Fe+.1,-.19,-.135,xe,xe+.08),ve(t.timber,Pe-.084,Fe+.084,-.135,-.128,xe,xe+.064);for(const We of[Pe,ne]){const ot=We+ue/2;ve(t.timberDark,We+.004,ot-.004,-.19,-.16,Ro+.004,xe);for(const[Te,De]of[[.12,.79],[.9,xe-.1]]){const Xe=(Dt,oe)=>{const Se=We+.06+Dt,ze=ot-.06-Dt,ye=Te+Dt,Ae=De-Dt,Ne=(Ue,Ce)=>{const[ke,it]=Q(v,Ue,V*(Qe+oe));return[ke,Oe+Ce,it]},Ve=[Ne(Se,ye),Ne(ze,ye),Ne(ze,Ae),Ne(Se,Ae)];return V===1?Ve.reverse():Ve};let Pt=Xe(0,.16);for(const[Dt,oe]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const Se=Xe(Dt,oe);for(let ze=0;ze<4;++ze){const ye=(ze+1)%4;(Dt===.028||Dt===.037?t.timber:t.timberDark).quad(Pt[ze],Pt[ye],Se[ye],Se[ze])}Pt=Se}t.timber.quad(Pt[0],Pt[1],Pt[2],Pt[3],We,Te)}}for(const We of[-.042,.042])for(const ot of[.24,.85,1.81]){const[Te,De]=Q(v,ne+We,V*(Qe+.154));v0.push(Fo([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],Te,Oe+ot-.03,De,10))}W0(ne+V*(ue/2-.042),V*(Qe+.16),.85,.021),ve(t.painted,B-.44,B+.44,-.3,0,0,.97),ve(t.painted,B-.44,B+.44,-.3,0,2.08,2.65),t.painted.horizontal(f0(v,B-.44,B+.44,V*Qe,V*(Qe+.17)),Oe+2.08,!1);const rt=V>0?.019:.065;if(ve(t.terra,B-.46,B+.46,-.25,rt,.96,1),t.terra.horizontal(f0(v,B-.46,B+.46,V*Qe,V*(Qe-rt)),Oe+.96,!1),ve(t.timberDark,B-.44,B+.44,-.25,-.17,1,2.08),V>0){const We=(De,Xe,Pt,Dt,oe,Se,ze)=>{ve(De,Xe,Pt,Dt,oe,Se,ze),De.horizontal(f0(v,Xe,Pt,Qe-oe,Qe-Dt),Oe+Se,!1)};for(const De of[B-.438,B+.002]){const Xe=De+.068,Pt=De+.368;for(const oe of[De,Pt])We(t.timberDark,oe,oe+.068,-.17,-.11,1,2.08);for(const[oe,Se]of[[1,1.095],[1.51,1.58],[1.995,2.08]])We(t.timberDark,Xe,Pt,-.17,-.11,oe,Se);const Dt=(oe,Se,ze)=>{const[ye,Ae]=Q(v,oe,Qe+ze);return[ye,Oe+Se,Ae]};for(const oe of[1.095,1.58])for(let Se=0;Se<12;Se++){const ze=oe+.006+Se*.034,ye=[[ze,.118],[ze+.01,.118],[ze+.029,.154],[ze+.019,.154]];for(let Ae=0;Ae<4;Ae++){const[Ne,Ve]=ye[Ae],[Ue,Ce]=ye[(Ae+1)%4];t.timberDark.quad(Dt(Xe,Ne,Ve),Dt(Xe,Ue,Ce),Dt(Pt,Ue,Ce),Dt(Pt,Ne,Ve),ze,Xe)}}}const ot=6.17,Te=(De,Xe,Pt,Dt,oe,Se,ze)=>We(De,ot+Xe,ot+Pt,Dt,oe,Se,ze);Te(t.ironB,-.178,.178,0,.003,.13,.39);for(const De of[-.178,.166])Te(t.painted,De,De+.012,.003,.015,.13,.39);for(const De of[.13,.378])Te(t.painted,-.166,.166,.003,.015,De,De+.012);Te(t.painted,-.162,.162,.003,.009,.146,.374),Te(t.painted,-.111,.111,.009,.016,.151,.369);for(const De of[.166,.326])Te(t.painted,.153,.174,.009,.019,De,De+.032);Te(t.ironB,-.147,-.132,.009,.014,.253,.267);continue}po(t,ve,B-.44,B,1,2.08,-.16,t.timberDark),po(t,ve,B,B+.44,1,2.08,-.16,t.timberDark),ve(t.ironB,5.6,5.88,.001,.004,.196,.426);for(const We of[5.575,5.876])ve(t.painted,We,We+.029,0,.019,.17,.45);for(const We of[.17,.422])ve(t.painted,5.604,5.876,0,.019,We,We+.028);for(let We=0;We<10;We++){const ot=.198+.0224*We;ve(t.painted,5.604,5.876,.004,.014,ot,ot+.019)}}const m0=new Zt(As(M0),e.ironGreen);m0.name="elena-door-grilles",m0.castShadow=m0.receiveShadow=!0,s.add(m0);const ho=new Zt(As(v0),e.brass);ho.name="elena-brass-knobs",s.add(ho);const j0=$0.signs[0],[ro,Io]=Q(v,Math.min(j0.along,y-j0.width/2-.05),Qe);l.push({x:ro,z:Io,y:Oe+j0.up,nx:-v.cx,nz:-v.cz,text:j0.text.join(" "),w:j0.width});const H0=$0.hatch;Ft(t.painted,v,H0.along-H0.width/2,H0.along+H0.width/2,Qe-.025,Qe,H0.up-H0.height/2,H0.up+H0.height/2);const Mt=new Vt;Ya(t,v,$0.lantern.along,is,Mt);const[n0,g0]=Q(v,$0.lantern.along,0),Z0=new Zt(Fo([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],n0,is-.386,g0,16),e.ceramicWhite);Z0.name="elena-unlit-globe",s.add(Z0);{const V=Q(v,-.3,Qe+.3),ne=Q(v,-.3,-Qe-.3),ue=ne[0]-V[0],xe=ne[1]-V[1],_e=Math.hypot(ue,xe),ve=[ue/_e,xe/_e];Mn(t,{p:V,d:ve,n:[ve[1],-ve[0]],len:_e,H:g})}{const V=ao.gateway,ne=V.opening[1],ue=V.thickness/2,xe=new ss;xe.moveTo(-ne-.16,0),xe.lineTo(-ne,0);const _e=V.archCrown+.033;xe.lineTo(-ne,_e),xe.lineTo(ne,_e),xe.lineTo(ne,0),xe.lineTo(ne+.16,0),xe.lineTo(ne+.16,V.top-.13),xe.quadraticCurveTo(0,V.top+.13,-ne-.16,V.top-.13);const ve=new us(xe,{depth:V.thickness,bevelEnabled:!1,curveSegments:24});ve.rotateY(Math.atan2(Xt.ax,Xt.az));const[Pe,Fe]=Q(Xt,-ue,0);ve.translate(Pe,0,Fe),D.add(ve),P.push(ve);const B=(oe,Se,ze,ye)=>{const Ae=new ss,Ne=.145*(oe/.98)**2,Ve=V.top-.005-Ne-ze;Ae.moveTo(-oe,Ve),Ae.quadraticCurveTo(0,Ve+2*Ne,oe,Ve),Ae.lineTo(oe,Ve+ye),Ae.quadraticCurveTo(0,Ve+ye+2*Ne,-oe,Ve+ye);const Ue=new us(Ae,{depth:2*Se,bevelEnabled:!1,curveSegments:24}),[Ce,ke]=Q(Xt,-Se,0);return Ue.rotateY(Math.atan2(Xt.ax,Xt.az)).translate(Ce,0,ke)},re=As([B(.98,.21,0,.085),B(.94,.178,.059,.063)]);D.add(re),P.push(re),Ft(t.ironB,Xt,-.141,.01,-ne,ne,V.archCrown,_e+.002),t.ironB.horizontal(f0(Xt,-.141,.01,-ne,ne),V.archCrown,!1);const be=t.ironB.seed;for(const[oe,Se,ze,ye]of[[-3.2,-.73,.018,.68],[-6.68,-.86,.043,.62]]){const Ae=ye/2,Ne=Ae-ze;Ft(t.ironB,Xt,oe-Ae,oe+Ae,Se-Ae,Se+Ae,-.004,.002),t.ironB.seed=-3170,Ft(t.ironB,Xt,oe-Ne,oe+Ne,Se-Ne,Se+Ne,.002,.004),t.ironB.seed=be;for(const Ve of[-1,1]){const Ue=oe+Ve*(Ne-.045);Ft(t.ironB,Xt,Ue-.018,Ue+.018,Se-.006,Se+.006,.004,.005)}}Ft(t.ironB,Xt,-3.45,-3.19,-.39,-.15,-.004,.002),t.ironB.seed=-3171;for(const oe of[-.39,-.164])Ft(t.ironB,Xt,-3.45,-3.19,oe,oe+.014,.002,.005);for(let oe=0;oe<9;oe++){const Se=-3.45+.03*oe;Ft(t.ironB,Xt,Se,Se+.02,-.376,-.164,.002,.005)}t.ironB.seed=be;for(const oe of V.points){const Se=mt(Xt,oe[0],oe[1])[1],ze=Math.sign(Se),ye=(at,st,Me,qe,Be,dt,ft)=>Ft(at,Xt,st,Me,Math.min(qe*ze,Be*ze),Math.max(qe*ze,Be*ze),dt,ft);ye(t.painted,-ue,ue,ne+.16,Math.abs(Se),0,V.height),ye(t.painted,-ue-.025,ue+.025,ne+.14,Math.abs(Se),1.99,2.06);for(const at of[-ue-.025,ue])t.painted.horizontal(f0(Xt,at,at+.025,ze*(ne+.14),Se),1.99,!1);const Ae=Q(Xt,-.915,ze*(ne-.022)),Ne=b0(Ae,[Xt.ax+ze*.039*Xt.cx,Xt.az+ze*.039*Xt.cz]),Ve=(at,st,Me,qe,Be)=>{Ft(t.ironB,Ne,at,st,-Me,Me,qe,Be),t.ironB.horizontal(f0(Ne,at,st,-Me,Me),qe,!1)},Ue=.72/6,Ce=1.085;Ve(0,.75,.014,.045,.076),Ve(0,.75,.014,2.094,2.125);for(const at of[.015,.735])Ve(at-.014,at+.014,.015,.073,2.097);for(const at of[Ce-.335,Ce+.335])Ve(.026,.724,.009,at-.006,at+.006);for(let at=1;at<=5;at++){const st=.015+Ue*at;if(at===1||at===5){Ve(st-.007,st+.007,.0055,.074,Ce-.041),Ve(st-.007,st+.007,.0055,Ce+.041,2.096);const[Me,qe]=Q(Ne,st,0);X0.push(new Es(.041,.007,6,16).rotateY(-Math.atan2(Ne.az,Ne.ax)).translate(Me,Ce,qe))}else Ve(st-.006,st+.006,.005,.074,2.096)}for(const at of[-1,1])for(const st of[-1,1]){const[Me,qe]=Q(Ne,.375+at*Ue/2,0);X0.push(new zo(.009,Math.hypot(Ue,.21),.009).rotateZ(Math.atan2(-at*Ue,st*.21)).rotateY(-Math.atan2(Ne.az,Ne.ax)).translate(Me,Ce+st*.105,qe))}ye(t.ironB,-.14,-.101,ne-.026,ne+.002,0,V.archCrown+.003);for(const at of[.23,1.54])ye(t.ironB,-.22,-.112,ne-.037,ne+.04,at,at+.07),t.ironB.horizontal(f0(Xt,-.22,-.112,ze*(ne-.037),ze*(ne+.04)),at,!1);const ke=ze>0?1.36:1.15;ye(t.painted,.13,8.75,ke,ke+.18,0,ze>0?2.78:1.88),ye(t.painted,.13,8.75,ke-.025,ke+.205,1.87,1.94);for(const at of[ke-.025,ke+.18])t.painted.horizontal(f0(Xt,.13,8.75,ze*at,ze*(at+.025)),1.87,!1);if(ze>0){const at=(st,Me,qe)=>{const dt=st+1.62,ft=(Wt,Rt,E0,F0,J0,L0)=>Wt.horizontal(f0(Xt,Rt,E0,F0,J0),L0,!1);ye(t.timberDark,st,dt,ke-.03,ke,.62,Me);const ut=Math.round((Me-.65)/.049),nt=(Me-.65)/ut;for(let Wt=0;Wt<ut;Wt++){const Rt=.635+Wt*nt;ye(t.timber,st,dt,ke-.045,ke-.03,Rt,Rt+nt-.009),ft(t.timber,st,dt,ke-.045,ke-.03,Rt)}if(qe)for(const Wt of[st+.027,st+.81,dt-.027])ye(t.timberDark,Wt-.026,Wt+.026,ke-.052,ke-.045,.635,Me);const $t=st-.065,Bt=dt+.065;ye(t.painted,$t,Bt,ke-.22,ke,.51,.6),ye(t.terra,st-.08,dt+.08,ke-.24,ke,.6,.635),ft(t.painted,$t,Bt,ke-.22,ke,.51),ft(t.terra,$t,Bt,ke-.24,ke-.22,.6);for(const[Wt,Rt]of[[st-.08,$t],[Bt,dt+.08]])ft(t.terra,Wt,Rt,ke-.24,ke,.6);const Tt=qe?16:12,pt=qe?.008:.011,u0=qe?t.ironB:t.ironG,x0=Me+.05;for(let Wt=0;Wt<=Tt;Wt++){const Rt=st+1.62*Wt/Tt;ye(u0,Rt-pt,Rt+pt,ke-.212,ke-.19,.63,x0)}const D0=qe?[.68,1.22,1.295,1.96,2.035,x0-.035]:[.7,1.46,2.04],t0=qe?.014:.028;for(const Wt of D0){ye(u0,st,dt,ke-.22,ke-.185,Wt,Wt+t0),ft(u0,st,dt,ke-.22,ke-.185,Wt);for(const Rt of[st,dt])ye(u0,Rt-.01,Rt+.01,ke-.185,ke,Wt,Wt+t0),ft(u0,Rt-.01,Rt+.01,ke-.185,ke,Wt)}};at(2.55,2.02,!1),at(6.4,2.61,!0);for(const st of ga)ye(t.painted,st-.4,st+.4,.79,ke,0,.31),ye(t.coir,st-.36,st+.36,.84,ke-.05,.31,.32)}const[it,et]=Q(Xt,.16,ze*1.01),[zt,vt]=Q(Xt,.16,ze*2.38);f.push({p:[it,et],q:[zt,vt],n:[-Xt.ax,-Xt.az],top:2.42,base:1.65})}{let oe=function(zt,vt,at,st,Me,qe,Be,dt=0,ft=0,ut=0){const nt=(Tt,pt)=>[Ce(vt+pt,st===0?st:st+pt,Tt),Ce(at-pt,st===0?st:st+pt,Tt),Ce(at-pt,Me===1.87?Me:Me+ut-pt,Tt),Ce(vt+pt,Me===1.87?Me:Me-pt,Tt)],$t=nt(qe,0),Bt=nt(Be,dt);zt.quad(Bt[0],Bt[1],Bt[2],Bt[3],vt+ft,st);for(let Tt=st===0?1:0;Tt<4;Tt++){if(Tt===2&&Me===1.87)continue;const pt=(Tt+1)%4;zt.quad($t[Tt],$t[pt],Bt[pt],Bt[Tt])}};const Se=ao.walls.find(zt=>zt.id==="elena-north-patio-east").doors[0],ze=4.4,ye=.625,Ae=Se.width/2,Ne=Se.height,Ve=ye+Ae+.1,Ue=Ve+.035,Ce=(zt,vt,at)=>{const[st,Me]=Q(Xt,ze+zt,at-1.15);return[st,vt,Me]};oe(t.painted,-Ve,Ve,0,1.87,0,.004),oe(t.painted,-ye+Ae,ye-Ae,0,1.87,.004,.022,.003);const ke=new vs().setFromUnitVectors(new L(0,1,0),new L(Xt.cx,0,Xt.cz));for(const zt of[-1,1]){const vt=zt*ye,at=vt-Ae,st=vt+Ae;oe(t.ironB,at,st,0,Ne,.004,.006);const Me=zt<0,qe=Me?.018:.031,Be=at+qe+.007,dt=st-qe-.007,ft=Ne-qe-.007;if(oe(t.timberDark,at+.002,at+qe,.004,Ne-.002,.006,.018,.003),oe(t.timberDark,st-qe,st-.002,.004,Ne-.002,.006,.018,.003),oe(t.timberDark,at+qe+.001,st-qe-.001,Ne-qe,Ne-.002,.006,.018,.003),Me){oe(t.timberDark,Be,dt,.012,ft,.006,.008);const pt=(dt-Be)/10;for(let u0=0;u0<10;u0++){const x0=Be+u0*pt;oe(t.timber,x0+.001,x0+pt-.001,.014,ft-.002,.008,.012,.0025,.317*u0)}}else{const pt=Be+.081,u0=dt-.081,x0=(u0-pt)/7;for(const Rt of[Be,u0+.001])oe(t.timberDark,Rt,Rt+.08,.012,ft,.006,.015,.005);for(const[Rt,E0]of[[.012,.098],[.669,.782]])oe(t.timberDark,pt,u0,Rt,E0,.006,.016,.005);const D0=Rt=>Ne-.166+.047*(1-(2*Rt/7-1)**2),t0=Rt=>{const E0=pt+Rt*x0,F0=D0(Rt);return[Ce(E0,F0,.006),Ce(E0,F0+.008,.016),Ce(E0,ft,.016),Ce(E0,ft,.006)]};let Wt=t0(0);t.timberDark.quad(Wt[0],Wt[1],Wt[2],Wt[3]);for(let Rt=0;Rt<7;Rt++){const E0=pt+Rt*x0,F0=E0+x0,J0=t0(Rt+1);for(let L0=0;L0<3;L0++)t.timberDark.quad(Wt[L0],J0[L0],J0[L0+1],Wt[L0+1],E0,Wt[L0][1]);Wt=J0,oe(t.timberDark,E0+.001,F0-.001,.1,.667,.006,.01,.002,.23*Rt),oe(t.timberDark,E0+.001,F0-.001,.784,D0(Rt)-.002,.006,.01,.002,.23*Rt,D0(Rt+1)-D0(Rt))}t.timberDark.quad(Wt[3],Wt[2],Wt[1],Wt[0])}const ut=zt<0?at-.1:st;if(oe(t.painted,ut,ut+.1,0,1.87,.004,.019,.003),Me)oe(t.ironB,ut+.011,ut+.089,1.35,1.46,.019,.021),oe(t.painted,ut+.018,ut+.082,1.357,1.453,.021,.024);else{const pt=Ve+.15;oe(t.ironB,pt-.074,pt+.074,1.536,1.684,-.001,.01,.002),oe(t.ironB,pt-.106,pt+.106,1.304,1.416,-.001,.008,.002),oe(t.painted,pt-.094,pt+.094,1.316,1.404,.008,.011,.001)}const[nt,$t,Bt]=Ce(vt+zt*(Ae-.065),.83,.0175),Tt=new So(.026,.016,.013,12);X0.push(Tt.applyQuaternion(ke).translate(nt,$t,Bt))}const it=zt=>{const vt=2.025-.035*Math.cos(2*Math.PI*zt/Ue);return[Ce(zt,1.94,.022),Ce(zt,vt,.022),Ce(zt,vt,-.194),Ce(zt,1.94,-.194)]};let et=it(-Ue);t.painted.quad(et[0],et[1],et[2],et[3]);for(let zt=1;zt<=40;zt++){const vt=it(Ue*(zt/20-1));for(let at=0;at<3;at++)t.painted.quad(et[at],vt[at],vt[at+1],et[at+1]);et=vt}t.painted.quad(et[3],et[2],et[1],et[0])}const He=Rn.walls.find(oe=>oe.id==="elena-north-corner-patio-wall");for(let oe=0;oe<2;oe++){const Se=He.points[oe],ze=He.points[oe+1],ye=Math.hypot(ze[0]-Se[0],ze[1]-Se[1]),Ae=[(ze[0]-Se[0])/ye,(ze[1]-Se[1])/ye],Ne=[Ae[1],-Ae[0]],Ve={p:Se,d:Ae,n:Ne,H:He.height},Ue=$o(Ve);Ue(t.stucco,oe===1?.012:-.12,ye,-He.thickness,0,0,He.height),Ue(t.painted,-.14,ye+.14,-He.thickness-.03,.04,He.height,He.height+.065);const Ce=(ke,it=0)=>[Se[0]+ke*Ae[0]+it*Ne[0],Se[1]+ke*Ae[1]+it*Ne[1]];if(oe)ql(t,Ve,s,e,n,la.lamp.out+He.thickness/2);else{const{centre:ke,y:it,tileW:et,words:zt,gap:vt}=la.sign,[at,st]=Ce(ke-.04);l.push({x:at,z:st,y:it,nx:Ne[0],nz:Ne[1],text:zt.join(" "),w:zt.join("").length*et+2*vt});const Me=He.doors[0],qe=Math.hypot(Me.at[0]-Se[0],Me.at[1]-Se[1]);for(let Be=0;Be<10;Be++){const dt=qe+Me.width*(Be/10-.5);Ue(t.timberDark,dt,dt+Me.width/10-.003,0,.046,0,Me.height)}Ue(t.ironB,qe-.07,qe-.035,.04,.1,1.07,1.14)}for(const ke of la.climbers.filter(it=>it.segment===oe))f.push({p:Ce(ke.from),q:Ce(ke.to),n:Ne,top:ke.base+ke.height-.17,base:ke.base,stemAt:oe===0?.36:void 0})}const rt=T0.doorWidth/2;Ft(t.painted,c,-2.5/2,T0.wallWidth/2,-.09,.09,0,T0.wallHeight+T0.rise);const We=t.painted.seed,ot=t.terra.seed;t.painted.seed=t.terra.seed=-1;for(const oe of T0.steps){const Se=oe.radius??0,ze=oe.width/2,ye=(Ue,Ce,ke,it,et,zt,vt)=>{const at=ze-Se,st=oe.front+Se;if(!Se||it>=st||Ce>=-at&&ke<=at){Ft(Ue,c,Ce,ke,it,et,zt,vt);return}const Me=[Q(c,Ce,et),Q(c,ke,et)],qe=new Map;for(const Be of[1,-1]){let dt=Be>0?ke:Ce;if(Be*dt<=at){Me.push(Q(c,dt,it));continue}Be>0&&Ue===t.painted&&zt>0&&(Me.push(Q(c,ke,st)),dt-=.004);for(let ft=0;ft<=16;ft++){const ut=(Be>0?ft:16-ft)*Math.PI/32,nt=Be*at+(dt-Be*at)*Math.cos(ut),$t=Math.cos(ut)/(dt-Be*at),Bt=Math.sin(ut)/(it-st),Tt=Math.hypot($t,Bt);qe.set(Me.length,[(c.ax*$t+c.cx*Bt)/Tt,0,(c.az*$t+c.cz*Bt)/Tt]),Me.push(Q(c,nt,st+(it-st)*Math.sin(ut)))}}Ue.horizontal(Me,vt),Me.forEach(([Be,dt],ft)=>{const ut=(ft+1)%Me.length,[nt,$t]=Me[ut],Bt=qe.get(ft),Tt=qe.get(ut);if(!Bt||!Tt||Bt[0]*Tt[0]+Bt[2]*Tt[2]>.999999){Ue.quad([Be,zt,dt],[nt,zt,$t],[nt,vt,$t],[Be,vt,dt]);return}const pt=Math.hypot(nt-Be,$t-dt),u0=Ue.vertex([Be,zt,dt],Bt,0,0),x0=Ue.vertex([nt,zt,$t],Tt,pt,0),D0=Ue.vertex([nt,vt,$t],Tt,pt,vt-zt),t0=Ue.vertex([Be,vt,dt],Bt,0,vt-zt);Ue.tri(u0,x0,D0),Ue.tri(u0,D0,t0)})};ye(t.painted,-oe.width/2,oe.width/2,oe.front,oe.back,0,oe.top-.02),ye(t.painted,-oe.width/2+.001,oe.width/2-.001,oe.front+.002,oe.back-.001,oe.top-.02,oe.top-.003);const Ae=Math.round(oe.width/T0.tile),Ne=oe.width/Ae,Ve=(oe.back-oe.front)/2;for(let Ue=0;Ue<2;Ue++){const Ce=oe.front+Ue*Ve;for(let ke=0;ke<Ae;ke++){const it=ke*Ne-oe.width/2;ye(t.terra,it,it+Ne-.004,Ce,Ce+Ve-.004,oe.top-.02,oe.top)}}}t.painted.seed=We,t.terra.seed=ot;{const{height:oe,ring:Se}=T0.bed,[ze,ye]=T0.steps,[Ae,Ne]=mt(c,Se[0][0],Se[0][1]),{width:Ve,end:Ue,far:Ce,near:ke,bend:it,shoulder:et,start:zt}=Jr(c),vt=ye.width/2,at=it+Ve/2,st=-.18/2,Me=Ve/2-.003,qe=(nt,$t)=>Q(c,nt,$t),Be=[qe(vt,st),qe(vt,ye.back),qe(vt,ze.back),qe(it+Me,ze.back),qe(it+Me,ke+Me),qe(zt,ke+Me),qe(et,Ce+Me),qe(Ue,Ce+Me),qe(Ue,st)],dt=(nt,$t,Bt)=>t.painted.quad([$t[0],Bt,$t[1]],[nt[0],Bt,nt[1]],[nt[0],oe,nt[1]],[$t[0],oe,$t[1]]);dt(Be[1],Be[2],ye.top-.02);for(let nt=2;nt<Be.length-1;nt++)dt(Be[nt],Be[nt+1],nt===2?ze.top-.02:-.012);const ft=oe-.06,ut=[qe(at+.035,ke+Ve/2+.035),qe(at+.035,ze.back+.035),qe(Ae+.014,ze.back+.035),qe(Ae+.014,st-.11),qe(Ue-.06,st-.11),qe(Ue-.06,Ne+.105)];t.painted.horizontal(Be,oe,!0,void 0,[ut]);for(let nt=0;nt<ut.length;nt++)dt(ut[nt],ut[(nt+1)%ut.length],ft);t.coir.horizontal(ut,ft)}{const{ring:oe,height:Se}=T0.eastPlanter,[,,[ze],[,ye],[Ae]]=oe.map(([t0,Wt])=>mt(c,t0,Wt)),[Ne,Ve,Ue]=T0.steps,Ce=-Ve.width/2,ke=-.18/2,it=(t0,Wt)=>Q(c,t0,Wt),et=Ae+.12,zt=[it(Ce,ke),it(Ce,Ue.front),it(Ce,Ve.back-.004),it(Ce,Ne.back),it(-Ne.width/2,Ne.back),it(ze,Ne.back),it(ze,ye+.03),it(ze-.009,ye+.009),it(ze-.03,ye),it(et,ye),it(et,-1.119),it(Ae-.018,-1.119),it(Ae-.018,ke),it(-2.5/2,ke)],vt=(t0,Wt,Rt)=>{for(let E0=0;E0<Rt;E0++){const[F0,J0]=t0[E0],[L0,ls]=t0[(E0+1)%t0.length],Go=Wt[E0]??-.012;Go>=Se||t.painted.quad([F0,Go,J0],[L0,Go,ls],[L0,Se,ls],[F0,Se,J0])}};vt(zt,[Ue.top,Ve.top-.02,Ve.top,Ne.top-.02],4),vt(zt.slice(10),[],zt.length-11);const at=zt.slice(),st=.022,Me=t.painted,qe=(t0,Wt)=>{const[Rt,E0]=zt[t0],F0=Math.max(0,Math.min(2,t0-6))*Math.PI/4,J0=c.ax*Math.cos(F0)-c.cx*Math.sin(F0),L0=c.az*Math.cos(F0)-c.cz*Math.sin(F0),ls=[];for(let Go=-1;Go<=5;Go++){const Uo=Math.max(Go,0)*Math.PI/10,Xo=Math.cos(Uo),hs=Math.sin(Uo),ts=st*(1-Xo),qs=Go<0?-.012:Se-st*(1-hs),os=[Rt-J0*ts,E0-L0*ts];Go===5&&(at[t0]=os),ls.push(Me.vertex([os[0],qs,os[1]],Wt?[Wt[0],0,Wt[1]]:[J0*Xo,hs,L0*Xo],t0,qs))}return ls};let Be=qe(5);for(let t0=6;t0<=9;t0++){const Wt=qe(t0);for(let Rt=1;Rt<Be.length;Rt++)Me.tri(Be[Rt-1],Wt[Rt-1],Wt[Rt]),Me.tri(Be[Rt-1],Wt[Rt],Be[Rt]);Be=Wt}const dt=(t0,Wt,Rt)=>{const E0=([L0,ls],Go)=>Me.vertex([L0,Go,ls],[Rt[0],0,Rt[1]],t0,Go),F0=[E0(zt[Wt],-.012),...qe(t0,Rt)],J0=E0(zt[Wt],Se);Wt>t0&&F0.reverse();for(let L0=1;L0<F0.length;L0++)Me.tri(J0,F0[L0-1],F0[L0])};dt(5,4,[-c.cx,-c.cz]),dt(9,10,[c.ax,c.az]);const ft=-Ne.width/2+5e-4,ut=Ne.top-5e-4,nt=Ne.back-.004,$t=it(ft,ye),Bt=zt[8],Tt=it(ft,nt),pt=it(ze,nt),u0=(t0,[Wt,Rt],[E0,F0],J0,L0)=>t0.quad([Wt,J0,Rt],[E0,J0,F0],[E0,L0,F0],[Wt,L0,Rt]);t.painted.seed=t.terra.seed=-1,u0(t.painted,$t,Bt,-.012,Ne.top-.02),u0(t.terra,$t,Bt,Ne.top-.02,ut),t.terra.horizontal([$t,Bt,zt[7],zt[6],pt,Tt],ut),u0(t.terra,pt,it(-Ne.width/2,nt),ut-.003,ut),t.painted.horizontal([it(ft+.001,nt),pt,zt[5],it(ft+.001,Ne.back)],ut-.003),t.painted.seed=We,t.terra.seed=ot;const x0=[it(Ae+.1,ye+.12),it(ze,ye+.12),it(ze,ke-.09),it(Ae+.1,ke-.09)];t.painted.horizontal(at,Se,!0,void 0,[x0]);const D0=Se-.065;vt(x0,x0.map(()=>D0),x0.length),t.coir.horizontal(x0,D0)}{const oe=T0.rise,Se=oe+T0.doorHeight,ze=rt-.054,ye=ze-.077,Ae=t.timberDark,Ne=Ae.seed,Ve=(Me,qe,Be)=>{const[dt,ft]=Q(c,Me,qe);return[dt,Be,ft]},Ue=[[oe+.009,oe+.124],[oe+.67,oe+.819],[Se-.168,Se-.079]];Ft(Ae,c,-rt,rt,-.098,-.086,oe,Se);for(const[Me,qe]of[[Ue[0][1],Ue[1][0]],[Ue[1][1],Ue[2][0]]]){const Be=qe-Me,dt=Oe+Ro+.1;Ae.seed=-Be;for(let ft=0;ft<4;ft++){const ut=ye*(ft*.5-1),nt=ut+ye*.5,$t=(Tt,pt)=>[ft%2?.106-Tt:Tt,dt+(ft<2?pt:Be-pt)],Bt=(Tt,pt,u0,x0,D0,t0)=>Ae.quadUV(Ve(Tt,pt,Me),Ve(Tt,pt,qe),Ve(x0,D0,qe),Ve(x0,D0,Me),$t(u0,0),$t(u0,Be),$t(t0,Be),$t(t0,0));Bt(ut,-.098,0,ut+.005,-.108,.003),Bt(ut+.005,-.108,.003,nt-.005,-.108,.103),Bt(nt-.005,-.108,.103,nt,-.098,.106)}}Ae.seed=Ne;for(const Me of[-1,1]){const qe=(Be,dt,ft,ut)=>Ft(Ae,c,Me>0?Be:-dt,Me>0?dt:-Be,ft,-.097,oe,ut);qe(ye,ze,-.13,Se-.079),qe(ze+.009,rt,-.125,Se-.046),qe(ze+.017,ze+.032,-.142,Se-.061)}Ft(Ae,c,-rt,rt,-.125,-.097,Se-.046,Se),Ft(Ae,c,-ze-.032,ze+.032,-.142,-.097,Se-.061,Se-.046),Ae.horizontal(f0(c,-ze-.032,ze+.032,-.142,-.098),Se-.061,!1);for(const[Me,qe]of Ue){const Be=(dt,ft,ut,nt)=>Ae.quadUV(Ve(-ye,ft,dt),Ve(-ye,nt,ut),Ve(ye,nt,ut),Ve(ye,ft,dt),[dt,0],[ut,0],[ut,2*ye],[dt,2*ye]);Be(Me,-.098,Me,-.124),Be(Me,-.124,Me+.007,-.13),Be(Me+.007,-.13,qe-.007,-.13),Be(qe-.007,-.13,qe,-.124),Be(qe,-.124,qe,-.098)}const Ce=-ze+.041,ke=oe+.81;Ft(t.ironB,c,Ce-.017,Ce+.017,-.141,-.128,ke-.126,ke+.058),Ft(t.ironB,c,Ce-.009,Ce+.009,-.18,-.139,ke-.009,ke+.009),Ft(t.ironB,c,Ce-.012,Ce+.079,-.184,-.17,ke-.009,ke+.009);const[it,et]=Q(c,Ce+.049,-.129),zt=new L(-c.cx,0,-c.cz),vt=new vs().setFromUnitVectors(new L(0,1,0),zt),at=Fo([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);X0.push(at.applyQuaternion(vt).translate(it,ke-.091,et));for(const Me of[-rt-T0.frame.width,rt])Ft(t.painted,c,Me,Me+T0.frame.width,-.15,.1,0,2.36);Ft(t.painted,c,-rt,rt,-.15,.1,Se,2.36),t.painted.horizontal(f0(c,-rt,rt,-.15,-.125),Se,!1);const st=(Me,qe,Be,dt,ft)=>{const ut=$t=>{const Bt=Me*($t/8-1),Tt=.0275*(1+Math.cos(Math.PI*Bt/Me)),pt=(u0,x0)=>{const[D0,t0]=Q(c,Bt,u0);return[D0,x0+Tt,t0]};return[pt(qe-.06,dt),pt(-qe,dt),pt(-qe,Be),pt(qe-.06,Be)]};let nt=ut(0);t.painted.quad(nt[0],nt[1],nt[2],nt[3]);for(let $t=1;$t<=16;$t++){const Bt=ut($t);for(let Tt=ft?0:1;Tt<4;Tt++){const pt=(Tt+1)%4;t.painted.quad(nt[Tt],Bt[Tt],Bt[pt],nt[pt])}nt=Bt}t.painted.quad(nt[3],nt[2],nt[1],nt[0])};st(T0.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),st(T0.frame.copingHalfWidth,.205,2.34,2.395,!0)}const Te=Rn.walls.find(oe=>oe.id==="cervantes-north-garden-wall-west"),[De,Xe]=Te.points,Pt=b0(Xe,[De[0]-Xe[0],De[1]-Xe[1]]),Dt=Math.hypot(De[0]-Xe[0],De[1]-Xe[1]);Ft(t.painted,Pt,0,Dt,-.11,.11,0,Te.height+c0),Ft(t.painted,Pt,0,Dt,-.14,.14,Te.height+c0,Te.height+c0+.065);for(const oe of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])f.push({p:Q(Pt,oe,-.13),q:Q(Pt,oe+2.12,-.13),n:[-Pt.cx,-Pt.cz],top:2.75,base:1.25});for(const oe of[-.535,-.175])Ft(t.ironB,yt,-1.015,-.665,oe-.175,oe+.175,0,.004),Ft(o,yt,-1.004,-.676,oe-.164,oe+.164,.004,.006);wo.forEach((oe,Se)=>{const ze=c0*(Se+1)/wo.length,[ye,Ae,Ne,Ve]=f0(yt,oe,wo[Se+1]??mo,.02,.78),Ue=(Ce,ke,it=0)=>t.painted.quad([Ce[0],it,Ce[1]],[ke[0],it,ke[1]],[ke[0],ze,ke[1]],[Ce[0],ze,Ce[1]],0,it);Ue(Ae,ye),Ue(Ve,Ne),Ue(ye,Ve,c0*Se/wo.length),Se===wo.length-1&&Ue(Ne,Ae),Ft(o,yt,oe-.016,oe+.095,.01,.78,ze-.043,ze+.004)})}wl(t,e,s,l,f);const a0=K0,O0=6.05;Ft(t.stucco,a0,Lo,go,-k0-.3,-k0,0,O0),Ft(t.stucco,a0,Lo,go,k0,k0+.3,0,O0),Ft(t.painted,a0,Lo,go,-k0,k0,Oo,Oo+.25),Ft(t.stucco,a0,Lo,go,-k0-.3,k0+.3,O0-.2,O0),t.soffit.horizontal(f0(a0,Lo,go,-k0,k0),Oo,!1),P.push(js(a0,Lo-.3,k0+.3,0,O0,k0-.1,c0+1.48,.3)),P.push(js(a0,go-.3,k0+.3,0,O0,1.1,c0+1.73,.3));{const[V,ne]=Q(a0,3.4,0);Ya(t,a0,3.4,Oo),r.push({x:V,y:Oo-.39,z:ne}),n.push({x:V,y:Oo-.39,z:ne,hanging:!0});const ue=Q(a0,Lo-.3,-k0-.3),xe=Q(a0,Lo-.3,k0+.3),_e=xe[0]-ue[0],ve=xe[1]-ue[1],Pe=Math.hypot(_e,ve),Fe=[_e/Pe,ve/Pe];Mn(t,{p:ue,d:Fe,n:[-a0.ax,-a0.az],len:Pe,H:O0});const B=Q(a0,1.68,k0-.01);l.push({x:B[0],y:c0+1.74,z:B[1],nx:-a0.cx,nz:-a0.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const re of[-1,1]){const be=(He,rt,We,ot,Te,De,Xe)=>Ft(He,a0,rt,We,re*k0-Math.max(re*ot,re*Te),re*k0-Math.min(re*ot,re*Te),c0+De,c0+Xe);be(t.painted,Lo,7.1,0,.045,0,.14),be(t.timberDark,2.24,3.96,0,.084,0,2.3),be(t.painted,2.18,4.02,0,.26,0,.095),be(t.terra,2.23,3.97,.08,.24,.095,.11);for(const He of[2.33,3.11]){be(t.timber,He,He+.76,.084,.11,.11,2.22);for(const[rt,We]of[[.2,.86],[.97,2.13]])be(t.timberDark,He+.08,He+.68,.11,.132,rt,We),be(t.timber,He+.11,He+.65,.132,.145,rt+.035,We-.035)}for(const He of[3.02,3.16])be(t.ironB,He,He+.034,.11,.19,.92,.98);be(t.timberDark,5.13,5.91,0,.035,1,2.08);for(let He=0;He<18;He++)be(t.timber,5.16,5.88,.035,.056,1.04+.055*He,1.08+.055*He);be(t.terra,5.08,5.96,0,.13,.96,1)}}{const V=No.find(He=>He.id==="miguel-inner"),ne=V.pts[V.pts.length-2],ue=V.pts[V.pts.length-1],xe=b0(ne,[ue[0]-ne[0],ue[1]-ne[1]]),_e=Math.hypot(ue[0]-ne[0],ue[1]-ne[1]);P.push(js(xe,_e-.6,2.6,0,3.6,.85,c0+2,.35));for(const He of[-1,1]){const rt=(Te,De,Xe,Pt,Dt,oe,Se)=>Ft(Te,R0,De,Xe,He>0?Pt:-Dt,He>0?Dt:-Pt,c0+oe,c0+Se);rt(t.painted,-.36,Eo-.94,1.27,1.55,0,3.4),rt(t.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const Te of[1.14,1.85]){for(const[De,Xe]of[[.12,.84],[.95,2.15]])rt(t.timber,Te,Te+.65,1.18,1.2,De,Xe);rt(t.ironB,Te+.53,Te+.58,1.13,1.19,.89,.95)}rt(t.painted,1.03,2.63,1.03,1.265,0,.08);const We=Q(R0,Eo-1,He*.54),ot=Q(R0,Eo-1,He*1.7);f.push({p:We,q:ot,n:[-R0.ax,-R0.az],top:3.28,base:2.48})}t.soffit.horizontal(f0(R0,-.35,Eo,-1.27,1.27),Oo,!1),Ft(t.painted,R0,-.35,Eo,-1.4,1.4,Oo,Oo+.24);for(const He of[2.55,7.35])Ya(t,R0,He,Oo);for(const He of[-1,1]){const rt=1.27*He,We=Math.min(rt,rt-He*.05),ot=Math.max(rt,rt-He*.05);Ft(t.timberDark,R0,6.35,7.26,We,ot,c0,c0+2.14);for(let Te=0;Te<3;Te++)Ft(t.timber,R0,6.43,7.18,We-.02,ot+.02,c0+.16+Te*.63,c0+.71+Te*.63)}P.push(js(R0,Eo-1.18,1.55,0,4,1.05,c0+1.68,.24));const ve=Q(xe,_e-.6,2.6),Pe=Q(xe,_e-.6,-2.6),Fe=Pe[0]-ve[0],B=Pe[1]-ve[1],re=Math.hypot(Fe,B),be=[Fe/re,B/re];Mn(t,{p:ve,d:be,n:[be[1],-be[0]],len:re,H:3.6})}const A0=(V,ne)=>{const[ue,xe]=mt(yt,V,ne);return ue>-.95&&ue<4.3&&xe<0},C0=(V,ne)=>or(p,V,ne),io=(V,ne)=>ko(vo[1],V,ne,.35)||ko(vo[2],V,ne,.35)||ko(vo[3],V,ne,.35)||ko(vo[0],V,ne,.1);for(const V of No){let ne=0;for(let ue=0;ue+1<V.pts.length;ue++){const xe=V.pts[ue],_e=V.pts[ue+1],ve=Math.hypot(_e[0]-xe[0],_e[1]-xe[1]),Pe=[(_e[0]-xe[0])/ve,(_e[1]-xe[1])/ve];for(const Fe of[-1,1]){const B=[-Pe[1]*Fe,Pe[0]*Fe],re=.3;let be=null,He=null;const rt=ot=>{if(be===null)return;const Te=be,De=ot,Xe=xe[0]+Pe[0]*((Te+De)/2)+B[0]*(V.hw+.06),Pt=xe[1]+Pe[1]*((Te+De)/2)+B[1]*(V.hw+.06),Dt=Cr(Xe,Pt);if(V.id==="cervantes"&&Fe>0&&(ue===2||ue===1&&Te>ve-1.3)){be=null;return}if(V.id==="elena-north"&&Fe>0&&Math.abs(Te-23.7)<.01&&De>Te+1){const oe=(et,zt,vt)=>[xe[0]+Pe[0]*et+B[0]*zt,vt,xe[1]+Pe[1]*et+B[1]*zt],Se=et=>[oe(et,.75,0),oe(et,.75,.055),oe(et,.762,.083),oe(et,.79,.095),oe(et,.87,.095),oe(et,.87,0)],ze=et=>[oe(et,.75,0),oe(et,.75,.2),oe(et,.87,.2),oe(et,.87,0)],ye=Se(Te),Ae=Se(Te+.12),Ne=ze(Te+.74),Ve=ze(De);for(let et=0;et<4;et++)t.painted.quad(ye[et],ye[et+1],Ae[et+1],Ae[et]);t.painted.quad(ye[0],ye[5],ye[4],ye[1]),t.painted.quad(ye[1],ye[4],ye[3],ye[2]),t.painted.quad(Ae[0],Ae[1],Ne[1],Ne[0]);for(const et of[1,2]){const zt=Ae[et],vt=Ae[et+1],at=Ne[1],st=o1(zt,vt,at),Me=Math.hypot(vt[0]-zt[0],vt[1]-zt[1],vt[2]-zt[2]);t.painted.tri(t.painted.vertex(zt,st,0,0),t.painted.vertex(vt,st,Me,0),t.painted.vertex(at,st,0,.62))}t.painted.quad(Ae[3],Ae[4],Ne[2],Ne[1]),t.painted.quad(Ae[4],Ae[5],Ne[3],Ne[2]);for(let et=0;et<3;et++)t.painted.quad(Ne[et],Ne[et+1],Ve[et+1],Ve[et]);t.painted.quad(Ve[0],Ve[1],Ve[2],Ve[3]);const Ue=oe(Te,1.108,0),Ce=oe(Te,1.108,.095),ke=oe(Te+.12,1.108,0),it=oe(Te+.12,1.108,.095);t.painted.quad(ye[5],Ue,Ce,ye[4]),t.painted.quad(ye[4],Ce,it,Ae[4]),t.painted.quad(Ae[4],it,ke,Ae[5]),t.painted.quad(Ce,Ue,ke,it),be=null;return}if(V.id==="elena-north"&&Fe<0&&Math.abs(Te-19.5)<.01&&De>24.25){const oe=(Ve,Ue,Ce)=>[xe[0]+Pe[0]*Ve+B[0]*Ue,Ce,xe[1]+Pe[1]*Ve+B[1]*Ue],Se=[[Te,.2,0],[19.68,.2,0],[19.88,.043,.011],[24.03,.043,.011],[24.25,.2,0],[De,.2,0]].map(([Ve,Ue,Ce])=>[oe(Ve,.75,0),oe(Ve,.75,Ue-Ce),oe(Ve,.765,Ue),oe(Ve,.87,Ue),oe(Ve,.87,0)]);for(let Ve=1;Ve<Se.length;Ve++){const Ue=Se[Ve-1],Ce=Se[Ve];for(let ke=0;ke<4;ke++)t.painted.quad(Ue[ke],Ce[ke],Ce[ke+1],Ue[ke+1])}const ze=Se[0],ye=Se[Se.length-1],Ae=oe(Te,.765,0),Ne=oe(De,.765,0);t.painted.quad(ze[4],Ae,ze[2],ze[3]),t.painted.quad(Ae,ze[0],ze[1],ze[2]),t.painted.quad(ye[0],Ne,ye[2],ye[1]),t.painted.quad(Ne,ye[4],ye[3],ye[2]),be=null;return}if(V.id==="cervantes"&&ue===1&&Fe<0&&Math.abs(De-12.6)<.01&&Te<11.28){const oe=(it,et,zt)=>[xe[0]+Pe[0]*it+B[0]*et,zt,xe[1]+Pe[1]*it+B[1]*et],Se=[[Te,.75,.87,Dt+.2],[11.28,.75,.87,Dt+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([it,et,zt,vt])=>[oe(it,et,0),oe(it,zt,0),oe(it,et,vt),oe(it,zt,vt)]),[ze,ye,Ae,Ne]=Se[0];t.painted.quad(ye,ze,Ae,Ne);for(let it=1;it<Se.length;it++){const[et,zt,vt,at]=Se[it-1],[st,Me,qe,Be]=Se[it];t.painted.quad(et,st,qe,vt),t.painted.quad(Me,zt,at,Be),t.painted.quad(at,vt,qe,Be)}const[Ve,Ue,Ce,ke]=Se[Se.length-1];t.painted.quad(Ve,Ue,ke,Ce),be=null;return}if(V.id==="cervantes"&&ue===2){const oe=(ze,ye,Ae)=>[xe[0]+Pe[0]*ze+B[0]*ye,Ae,xe[1]+Pe[1]*ze+B[1]*ye],Se=[Te,...Te<mo&&De>mo?[mo]:[],De];for(let ze=1;ze<Se.length;ze++){const ye=Se[ze-1],Ae=Se[ze],Ne=.18+c0*Math.min(1,ye/mo),Ve=.18+c0*Math.min(1,Ae/mo),Ue=Fe>0?.75:.87,Ce=1.62-Ue;t.painted.quad(oe(ye,Ue,Ne),oe(ye,Ce,Ne),oe(Ae,Ce,Ve),oe(Ae,Ue,Ve)),t.painted.quad(oe(ye,Ue,0),oe(ye,Ue,Ne),oe(Ae,Ue,Ve),oe(Ae,Ue,0)),t.painted.quad(oe(Ae,Ce,0),oe(Ae,Ce,Ve),oe(ye,Ce,Ne),oe(ye,Ce,0))}be=null;return}t.painted.obox(Xe,Pt,Pe[0],Pe[1],De-Te,.12,0,Dt+.2),be=null},We=ot=>{if(He===null)return;const Te=He,De=ot;if(De-Te>.5){const Xe=V.front+.13,Pt=xe[0]+Pe[0]*((Te+De)/2)+B[0]*Xe,Dt=xe[1]+Pe[1]*((Te+De)/2)+B[1]*Xe,oe=ue===2&&Fe<0&&Math.abs(Te-4.2)<.01&&De===ve,Se=V.id==="cervantes"&&(oe||Ja(Pt,Dt))?fo([t.stucco.idx,t.painted.idx]):void 0,ze=1.85;t.stucco.obox(Pt,Dt,Pe[0],Pe[1],De-Te,.26,-.02,ze),t.painted.obox(Pt,Dt,Pe[0],Pe[1],De-Te+.02,.32,ze,ze+.06),t.painted.obox(Pt,Dt,Pe[0],Pe[1],De-Te,.2,ze+.06,ze+.12);const ye=b0([Pt,Dt],Pe),Ae=(De-Te)/2,Ne=f0(ye,-Ae-.01,Ae+.01,-.16,.16),Ve=f0(ye,-Ae,Ae,-.13,.13);t.painted.horizontal(Ne,ze,!1,void 0,[Ve]),Se==null||Se();const Ue=[xe[0]+Pe[0]*Te+B[0]*V.front,xe[1]+Pe[1]*Te+B[1]*V.front],Ce=[xe[0]+Pe[0]*De+B[0]*V.front,xe[1]+Pe[1]*De+B[1]*V.front];f.push({p:Ue,q:Ce,n:[-B[0],-B[1]],top:ze+.1})}He=null};for(let ot=0;ot<ve;ot+=re){const Te=ot+re/2,De=xe[0]+Pe[0]*Te+B[0]*(V.hw+.06),Xe=xe[1]+Pe[1]*Te+B[1]*(V.hw+.06);let Pt=!C0(De,Xe)&&!io(De,Xe);for(const vt of No)vt!==V&&_s(vt,De,Xe).d<vt.hw+.1&&(Pt=!1);for(const vt of vo)ko(vt,De,Xe,.05)&&(Pt=!1);De>Qt.x0&&De<Qt.x1&&Xe>Qt.z0&&Xe<Qt.z1&&(Pt=!1);const Dt=V.id==="pool-link"||V.id==="elena-north"&&Te<Dr+8.8,oe=V.id==="cervantes"&&Fe>0&&Math.abs(mt(c,De,Xe)[0])<.72,Se=V===Wr||V===k1&&(ue>0||Te>29.6||Te<(Fe>0?18.6:10)),ze=V.id==="cervantes"&&Fe<0&&A0(De,Xe);(oe||Dt||Se||ze)&&(Pt=!1);const ye=V.id==="cervantes"&&Ja(De,Xe);Pt&&!ye&&be===null&&(be=ot),(!Pt||ye)&&rt(ot);const Ae=xe[0]+Pe[0]*Te+B[0]*(V.front+.15),Ne=xe[1]+Pe[1]*Te+B[1]*(V.front+.15);let Ve=!C0(Ae,Ne)&&!io(Ae,Ne)&&!f1(Ae,Ne,.3);for(const vt of No)vt!==V&&_s(vt,Ae,Ne).d<vt.front+.05&&(Ve=!1);Math.hypot(Ae+145.08,Ne-52.69)<3.3&&(Ve=!1),(Se||ze||Dt||V.id==="elena-north"&&Fe>0&&Te>33||V.id==="cervantes"&&Fe>0&&ne+Te>12.5)&&(Ve=!1),Ve&&He===null&&(He=ot),Ve||We(ot);const Ue=(V.hw+.15+V.front)/2,Ce=xe[0]+Pe[0]*Te+B[0]*Ue,ke=xe[1]+Pe[1]*Te+B[1]*Ue,[it,et]=mt(yt,Ce,ke);!(it>-.8&&it<4.2&&et<-.7&&et>-3)&&Pt&&!C0(Ce,ke)&&!f1(Ce,ke,.1)&&Math.round(Te/re)%2===0&&d.push({x:Ce,z:ke,nx:B[0],nz:B[1],width:V.front-V.hw-.2,lane:V.id,s:ne+Te})}rt(ve),We(ve)}ne+=ve}}t.painted.obox((Qt.x0+Qt.x1)/2,Qt.z1+.1,1,0,Qt.x1-Qt.x0,.2,0,.5),xl(t),tl(t),sl(s,e);const Kt=(V,ne,ue=!0,xe="")=>{if(!V.vertexCount)return;const _e=new Zt(V.build(),ne);_e.castShadow=ue,_e.receiveShadow=!0,_e.name=xe,s.add(_e)};Kt(_0,e0({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),Kt(Mt,e0({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:To},surface:`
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
  vec2 centre = axis*(${$0.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),Kt(a,$r(),!0,"eva-whitewash"),Kt(B2(t),H2(),!0,"north-pool-north-patios"),Kt(ar(t,!0),e0({key:"np-awning-blue-stripes",params:{side:To},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float t = uv.x/.30;
  float w = clamp(fwidth(t),.015,.5);
  float stripe = smoothstep(.25-w,.25+w,abs(fract(t)-.5));
  s.albedo = mix(vec3(.014,.076,.262),vec3(.905,.88,.807),stripe)*(.93+.14*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-blue-stripes"),Kt(ar(t),e0({key:"np-awning-grey",params:{side:To},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #8e8e8a fabric.
  s.albedo = vec3(.270,.270,.254)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-grey"),Kt(t.stucco,e.stucco,!0,"stucco"),Kt(t.painted,e.painted,!0,"painted"),Kt(t.glass,e.glass,!1,"glass"),Kt(t.timber,e.timber,!0,"timber"),Kt(t.timberDark,e.timberDark,!0,"timberDark"),Kt(t.ironG,e.ironGreen,!0,"ironG"),Kt(t.ironB,e.ironBlack,!0,"ironB"),Kt(t.terra,e.terracotta,!0,"terra"),Kt(t.eaveClay,e.pot,!0,"eave-course"),Kt(t.roof,e.roof,!0,"roof"),Kt(t.soffit,e.painted,!1,"soffit"),Kt(t.lantern,e.lanternPane,!1,"lantern"),Kt(t.pane,e.lanternPane,!1,"lantern-panes");{const V=new Dn(.032,12,8);for(const ne of r){const ue=new Zt(V,e.bulb);ue.position.set(ne.x,ne.y,ne.z),ue.scale.set(1,1.35,1),s.add(ue)}}if(X0.length){const V=new Zt(As(X0),e.ironBlack);V.castShadow=!0,V.receiveShadow=!0,V.name="lantern-iron",s.add(V)}if(sn.length){const V=new Zt(As(sn),e.terracotta);V.castShadow=!0,V.receiveShadow=!0,V.name="tile-mouths",s.add(V)}Kt(o,e.junctionStone,!0,"elena-inserts"),Kt(P0,Pl(),!1,"elena-lion-border"),Kt(t.ceramic,e.ceramicBlue,!1,"ceramic"),Kt(t.awning,e.awning,!0,"awnings"),Kt(t.shutterG,e.timberGreen,!0,"shutters-green"),Kt(t.coir,e.coir,!1,"doormats"),Kt(t.hose,e.hose,!0,"hose"),Kt(t.rubber,e.rubber,!1,"rubber");for(const V of P){const ne=new Zt(V,D.has(V)?e.painted:e.stucco);ne.castShadow=!0,ne.receiveShadow=!0,s.add(ne)}{const[V,ne]=Q(Re,Po/2,0),[ue,xe]=Q(K0,go/2,0),_e=Pe=>Math.min(Math.hypot(Pe[0]-V,Pe[1]-ne),Math.hypot(Pe[0]-ue,Pe[1]-xe)),ve=Ln.slice().sort((Pe,Fe)=>_e(Pe)-_e(Fe)).slice(0,24);Yt.uStains.value.forEach((Pe,Fe)=>ve[Fe]?Pe.set(ve[Fe][0],ve[Fe][1],ve[Fe][2],ve[Fe][3]):Pe.set(0,0,0,0))}return{group:s,masses:p,lanterns:n,climbers:f,beds:d,signs:l,bulbs:r}}function Rl(){return{stucco:K1(),stuccoWarm:K1(new tt(1,.97,.92),"stuccoWarm"),painted:m2(),glass:b2(),timber:ta(new tt(.3,.15,.07),"timber"),timberDark:ta(new tt(.16,.085,.045),"timberDark"),timberBench:ta(new tt(.11,.07,.045),"timberBench"),ironGreen:i1(new tt(.035,.085,.055),"ironGreen"),ironBlack:i1(new tt(.018,.018,.02),"ironBlack"),terracotta:g2(),rubber:w2(),roof:x2(),leaves:Na("leaves",.72),bracts:Na("bracts",.6),fronds:Na("fronds",.5),bark:Vn(),palmBark:Vn(new tt(.24,.19,.13),"palmbark"),pot:M2(),ceramicBlue:$n(null,new tt(.55,.62,.78),"ceramicBlue"),ceramicWhite:$n(null,new tt(.8,.8,.76),"ceramicWhite"),coping:z2(),steel:P2(),poolTile:E2(),awning:y2(),lantern:Z1(7),lanternPane:T2(),bulb:Z1(55),foliageCore:S2(),brass:k2(),lawnLime:e0({key:"elena-rim",surface:`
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
}`}),junctionStone:e0({key:"elena-aggregate",surface:Fr+`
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
}`}),lawn:e0({key:"elena-turf",uniforms:{uPoolPlan:{value:_r()}},surface:`
${Gr}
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
}`}),cushion:Js(new tt(.72,.68,.6),"cushion"),lounger:Js(new tt(.75,.74,.72),"loungerframe"),lifeRing:Js(new tt(.75,.12,.06),"lifering"),lifeRingWhite:Js(new tt(.8,.8,.78),"liferingw"),soil:Js(new tt(.12,.08,.05),"soil"),timberGreen:ta(new tt(.035,.11,.06),"timberGreen"),coir:I2(),hose:Js(new tt(.03,.22,.06),"hose"),soilMound:G2()}}function Fl(e,o,s){const{water:a,id:t}=o,r=new Vt,n=new Vt,f=new Vt;f.horizontal(a,a2);const d=a.map(([l,i],h)=>{const[p,m]=a[(h+a.length-1)%a.length],[v,g]=a[(h+1)%a.length],b=Math.hypot(g-m,v-p);return(w,y)=>[l+(g-m)*w/b,y,i-(v-p)*w/b]});let c=0;for(let l=0;l<a.length;l++){const i=(l+1)%a.length,h=d[l],p=d[i],m=c+Math.hypot(a[l][0]-a[i][0],a[l][1]-a[i][1]);n.quadUV(h(0,-.4),p(0,-.4),p(0,0),h(0,0),[c,-.4],[m,-.4],[m,0],[c,0]);const v=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let g=1;g<v.length;g++){const b=v[g-1],w=v[g];r.quadUV(h(...b),p(...b),p(...w),h(...w),[c,0],[m,0],[m,.03],[c,.03])}c=m}for(const[l,i,h]of[[n,s.poolTile,"mosaic"],[r,s.coping,"coping"],[f,A2(o),"water"]]){const p=new Zt(l.build(),i);p.name=t+"-"+h,p.receiveShadow=!0,p.castShadow=h==="coping",e.add(p)}}function Nl(e,o){const s=new Wo;s.name="pool-gardens";const a=[];for(const h of o)Fl(s,h,e);const t=[],r=(h,p=.022)=>{const m=new Xs(h.map(v=>new L(...v)));t.push(new Nn(m,h.length*7,p,10,!1))},n=(h,p)=>{t.push(new So(.055,.07,.028,16).translate(h,.014,p))};function f(h,p,m){const[v,g]=m,b=p[0]-h[0],w=p[1]-h[1],y=Math.hypot(b,w);for(const z of[-1,1]){const[k,A]=z<0?h:p,P=v+b*z/2,S=g+w*z/2;n(k,A),r([[k,0,A],[k,.59,A],[(k+P)/2,.79,(A+S)/2],[P,.56,S],[P,-.96,S]]),a.push({x:k,z:A,r:.09})}for(const z of[-.12,-.44,-.76])t.push(new zo(y,.028,.1).rotateY(-Math.atan2(w,b)).translate(v,z,g))}for(const h of o)for(const p of h.ladders??[])f(...p);for(const{steps:h}of o){if(!h)continue;const{start:[p,m],forward:[v,g]}=h;for(const b of[-.35,.35]){const w=(z,k)=>[p+z*v-b*g,k,m+z*g+b*v],y=w(-.35,0);n(y[0],y[2]),r([y,w(-.35,.68),w(-.21,.86),w(.12,.8),w(.95,.39),w(1.11,.21),w(1.11,-.74)]),a.push({x:y[0],z:y[2],r:.08})}}for(const[h,p]of o.flatMap(m=>m.showers??[]))n(h,p),r([[h,0,p],[h,1.8,p],[h-.03,1.99,p],[h-.19,2.13,p],[h-.33,2.13,p],[h-.36,2.09,p]],.024),t.push(new So(.031,.068,.046,20).translate(h-.36,2.07,p)),t.push(new So(.027,.03,.07,16).rotateZ(Math.PI/2).translate(h-.041,1.04,p)),a.push({x:h,z:p,r:.07});const d=[],c=[];for(const[h,p]of o.flatMap(m=>m.covers??[]))d.push(new So(.14,.14,.008,48).translate(h,.004,p)),c.push(new So(.012,.012,.003,12).translate(h+.08,.009,p));for(const[h,p]of o.flatMap(m=>m.drains??[])){const m=new Vt;m.box(h-.19,0,p-.19,h+.19,.006,p+.19),d.push(m.build()),c.push(new So(.15,.15,.006,48).translate(h,.009,p));for(const v of[.054,.079,.104,.129])t.push(new Es(v,.004,6,48).rotateX(Math.PI/2).translate(h,.013,p));for(let v=0;v<4;v++)t.push(new zo(.27,.005,.008).rotateY(v*Math.PI/4).translate(h,.014,p));t.push(new So(.042,.042,.01,24).translate(h,.015,p))}for(const[h,p]of[[d,e.coping],[c,e.ironBlack]]){if(!h.length)continue;const m=new Zt(As(h),p);m.receiveShadow=!0,s.add(m)}const l=[],i=[];for(const{centre:h,rings:p}of o)for(const[m,v]of p??[]){const g=Math.atan2(h[0]-m,h[1]-v);n(m,v),t.push(new So(.025,.031,1.23,12).translate(m,.615,v));const b=w=>w.translate(0,0,.104).rotateY(g).translate(m,.92,v);t.push(new zo(.042,.04,.21).rotateY(g).translate(m+.08*Math.sin(g),1.135,v+.08*Math.cos(g))),l.push(b(new Es(.287,.064,14,56)));for(let w=0;w<4;w++)i.push(b(new Es(.287,.066,14,6,.32).rotateZ(w*Math.PI/2-.16))),i.push(b(new Es(.351,.006,6,16,Math.PI/2).rotateZ(w*Math.PI/2)));a.push({x:m,z:v,r:.13})}for(const[h,p]of[[t,e.steel],[l,e.lifeRing],[i,e.lifeRingWhite]]){if(!h.length)continue;const m=new Zt(As(h),p);m.castShadow=m.receiveShadow=!0,s.add(m)}return{group:s,obstacles:a}}function Vl(e){const{group:o,obstacles:s}=Nl(e,[Aa,Ea]),a=new Vt,t=new Vt;a.box(-.55,0,-.45,.55,.51,.45),a.box(-.575,.51,-.475,.575,.57,.475);for(const r of[-1,1]){const n=r*.265;t.box(n-.235,.048,.45,n+.235,.477,.454);for(let f=0;f<10;f++)a.box(n-.228,.062+.04*f,.454,n+.228,.09+.04*f,.472);t.box(n-.02,.38,.471,n+.02,.42,.485)}for(const[r,n]of[[a,e.painted],[t,e.ironBlack]]){const f=new Zt(r.build(),n);f.position.set(-171.28,0,19.6),f.rotation.y=40.1*Math.PI/180,f.castShadow=f.receiveShadow=!0,o.add(f)}return s.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:s}}function $l(e,o,s=!1){const t=Math.max(96,Math.round(512/o*.22)),r=document.createElement("canvas");r.width=512,r.height=t;const n=r.getContext("2d");n.fillStyle="#e9e6dc",n.fillRect(0,0,512,t);const f=Math.max(1,Math.round(o/.15));n.strokeStyle="rgba(120,120,110,0.55)",n.lineWidth=2;for(let c=1;c<f;c++)n.beginPath(),n.moveTo(c/f*512,0),n.lineTo(c/f*512,t),n.stroke();if(n.strokeStyle="#1d3f8f",n.lineWidth=t*.06,n.strokeRect(t*.07,t*.07,512-t*.14,t-t*.14),n.fillStyle="#1d3f8f",n.font="600 "+Math.round(t*.5)+"px Georgia, 'Times New Roman', serif",n.textAlign="center",n.textBaseline="middle",n.fillText(e,512/2,t*.54,512*.86),e==="CALLE ELENA 18 36"){n.clearRect(0,0,512,t);let c=0;for(const l of e.split(" ")){const i=l.length*34;n.fillStyle="#14181e",n.fillRect(c,15,i,66),n.fillStyle="#faf9ed",n.font="bold 44px Georgia, serif",n.fillText(l,c+i/2,50,i-6),c+=i+12}}if(s||e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const c=512/e.length;n.clearRect(0,0,512,t),n.font="bold "+Math.round(t*.81)+"px Georgia, serif",[...e].forEach((l,i)=>{l!==" "&&(n.fillStyle="#181923",n.fillRect(i*c+1,0,c-2,t),n.fillStyle="#fffced",n.fillText(l,(i+.5)*c,t*.54,c-5))})}const d=new Ma(r);return d.colorSpace=x1,d.anisotropy=4,d}function zn(e,o=18){return new xr(e.map(([s,a])=>new B0(s,a)),o)}function Ul(){const e=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new Vt,s=64,a=o.vertex([0,-.008,0],[0,-1,0],0,0),t=o.vertex([0,.009,0],[0,1,0],0,0);let r=[];for(const[d,c,l]of e){const i=l*Math.PI/180,h=Array.from({length:s},(p,m)=>{const v=2*Math.PI*m/s,g=Math.cos(v),b=Math.sin(v),w=g*d/1e3,y=b*d/1e3;return o.vertex([w,c/1e3,y],[g*Math.sin(i),Math.cos(i),b*Math.sin(i)],w,y)});for(let p=0;p<s;p++){const m=(p+1)%s;r.length?(o.tri(r[p],h[p],h[m]),o.tri(r[p],h[m],r[m])):o.tri(a,h[p],h[m])}r=h}for(let d=0;d<s;d++)o.tri(t,r[(d+1)%s],r[d]);const n=e0({key:"elena-lawn-cover",surface:`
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
}`}),f=new Zt(o.build(),n);return f.name="elena-lawn-cover",f.position.set(-154.68,.098,61.42),f.receiveShadow=!0,f}function Bl(e,o){const s=(l,i,h=e.painted)=>{const p=vn.furniture.find(v=>v.id===l),m=new Zt(i.build(),h);m.name=l+(h===e.painted?"":"-canopy"),m.rotation.y=(p.turn??0)*Math.PI/180,m.position.set(p.at[0],P1,p.at[1]),m.castShadow=m.receiveShadow=!0,o.add(m)};function a(l,i,h,p,m=!1){const v=h+p*.21;for(const g of[i-.21,i+.21]){for(const b of[v,h-p*.21])l.box(g-.015,0,b-.015,g+.015,b===v?.85:m?.62:.42,b+.015);m&&l.box(g-.02,.62,h-.23,g+.02,.66,h+.23)}l.box(i-.23,.42,h-.23,i+.23,.46,h+.23);for(let g=0;g<4;g++){const b=.515+.097*g;l.box(i-.225,b,v-.016,i+.225,b+.072,v+.016)}}const t=new Vt,r=new Vt;t.box(-.9,.725,-.45,.9,.755,.45);for(const l of[-1,1]){for(const i of[-.84,.84])t.box(i-.02,0,l*.39-.02,i+.02,.725,l*.39+.02);for(const i of[-.55,0,.55])a(t,i,l*.75,l)}a(r,0,0,1,!0),s("np-patio-dining-a",t),s("np-patio-armchair",r);const n=new Vt,f=new Vt;n.box(-.21,0,-.21,.21,.08,.21),n.box(-.023,.08,-.023,.023,2.76,.023),n.box(-.045,2.76,-.045,.045,2.81,.045);const d=.79;for(let l=0;l<4;l++){const i=l*Math.PI/2,h=Math.cos(i),p=Math.sin(i),m=(v,g,b)=>[v*h-b*p,g,v*p+b*h];f.quad(m(-d,2.33,d),m(d,2.33,d),m(.03,2.77,.03),m(-.03,2.77,.03)),f.quad(m(-d,2.24,d),m(d,2.24,d),m(d,2.33,d),m(-d,2.33,d))}s("np-patio-parasol",n);const c=e0({key:"np-patio-canvas",params:{side:To},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(.337,.366,.397)*(.93+.14*fbm2(uv*6.));
  s.rough = .91;
  return s;
}`});s("np-patio-parasol",f,c)}function Hl(e,o){const s=new Wo;s.name="props";const a=[],t=[];for(const y of o.signs){const z=y.h??(y.text.length<=3?.18:.22),k=new wr(y.w,z),A=$n($l(y.text,y.w,y.darkTiles),new tt(.8,.8,.76),"sign-"+y.text.replace(/\s/g,"")),P=new Zt(k,A);P.position.set(y.x+y.nx*.012,y.y,y.z+y.nz*.012),P.lookAt(y.x+y.nx,y.y,y.z+y.nz),s.add(P)}const r=zn([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),n=zn([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),f=zn([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),d=zn([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),c=[[0,0],[.17,0],[.18,.023],[.185,.07],[.236,.36],[.237,.368],[.25,.372],[.257,.448],[.258,.453],[.27,.456],[.272,.475],[.268,.486],[.249,.486],[.232,.436],[0,.436]],l=zn(c,32),i=l.getIndex().array,h=(c.length-1)*6,p=[],m=[];for(let y=0;y<i.length;y+=h){const z=y+h;p.push(...i.subarray(y,z-6)),m.push(...i.subarray(z-6,z))}l.setIndex(p.concat(m)),l.clearGroups(),l.addGroup(0,p.length,0),l.addGroup(p.length,m.length,1);const v=e0({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${Oe.toFixed(4)};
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
    }`}),g=(y,z,k,A,P="none",S=!1,D=0)=>{const U=D?new Zt(l,[v,e.soil]):new Zt(S?f:A?r:n,S?e.ceramicBlue:e.pot);D&&!A&&U.scale.set(.66,.64,.66),U.position.set(y,z+(D?.012*(A?1:.7):.03),k);const F=new Zt(d,D?v:e.pot);F.position.set(y,z,k),F.scale.setScalar(A?1:.7),F.receiveShadow=!0,s.add(F),U.rotation.y=y*3.1,U.castShadow=!0,U.receiveShadow=!0,s.add(U);const te=A?.5:S?.55:.31;a.push({x:y,y:z+te+(D&&A?.47-D*.055:A?.45:.26),z:k,r:D&&A?.46:A?.48:.28,n:A?520:180,flower:P,hall:!!D}),t.push({x:y,z:k,r:A?.38:.25})};for(const y of[-1,1]){const[z,k]=Q(Re,8.25,y);g(z,Oe,k,!0,"none",!1,y)}const b=new Vt,w=new Vt;for(const[y,z]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[k,A]=Q(Re,y,z),P=(S,D,U,F,te,O,K)=>{const[le,me]=Q(Re,y+D,z+U);S.obox(le,me,Re.ax,Re.az,F,te,Oe+O,Oe+K)};P(b,0,0,.677,.395,0,.255),P(w,0,0,.636,.357,.255,.292);for(const S of[-1,1])P(b,S*.33,0,.04,.42,.255,.314),P(b,0,S*.19,.62,.04,.255,.314);t.push({x:k,z:A,r:.25}),a.push({x:k,y:Oe+.57,z:A,r:.28,n:180,flower:"none",hall:!0});for(let S=0;S<3;S++){const[D,U]=Q(Re,y+.24*S,z);a.push({x:D,y:Oe+.81+S*.23+(z>0?.12:0),z:U,r:.34+.03*S,n:235,hall:!0})}}for(const y of[new Zt(b.build(),e.painted),new Zt(w.build(),e.soil)])y.castShadow=y.receiveShadow=!0,y.name="elena-hedge-bed",s.add(y);for(const[y,z,k]of[[1.78,-k0+.35,!0],[1.68,k0-.35,!0],[5.6,-k0+.3,!1]]){const[A,P]=Q(K0,y,z);g(A,c0,P,k,"none",!k)}for(const y of[-1,1]){const[z,k]=Q(R0,Eo-1.72,y*.86);g(z,c0,k,!1,"red")}for(const[y,z]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])g(y,0,z,!1,"red");{const y=new Vt,[z,k]=Q(K0,5.75,k0-.28),A=K0.ax,P=K0.az;for(let D=-2;D<=2;D++)y.obox(z+K0.cx*D*.082,k+K0.cz*D*.082,A,P,1.5,.074,.42,.46);for(const D of[.55,.67,.79])y.obox(z+K0.cx*.17,k+K0.cz*.17,A,P,1.5,.045,D,D+.105);for(const D of[-.65,.65])y.obox(z+A*D,k+P*D,A,P,.06,.4,0,.42),y.obox(z+A*D+K0.cx*.17,k+P*D+K0.cz*.17,A,P,.05,.05,.42,.9);const S=new Zt(y.build().translate(0,c0,0),e.timberBench);S.castShadow=!0,S.receiveShadow=!0,s.add(S),t.push({x:z+A*.5,z:k+P*.5,r:.35},{x:z-A*.5,z:k-P*.5,r:.35})}return Bl(e,s),s.add(Ul()),{group:s,balls:a,obstacles:t}}const Ol=`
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
}`,Yl=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function Xl(e){const o=new Wo;o.name="motes";const s=[];for(const t of e){const r=new Float32Array(t.n*3),n=new Float32Array(t.n*4);for(let m=0;m<t.n;m++)n[m*4]=Math.random(),n[m*4+1]=Math.random(),n[m*4+2]=Math.random(),n[m*4+3]=Math.random();const f=new qo;f.setAttribute("position",new Za(r,3)),f.setAttribute("aSeed",new Za(n,4));const d=t.a1-t.a0,c=t.c1-t.c0,l=new g1({vertexShader:Ol,fragmentShader:Yl,uniforms:{uTime:Yt.uTime,uSunColor:Yt.uSunColor,tShadow:{value:null},uShadowMat:{value:new U0},uBoxMin:{value:new L(0,t.y0,0)},uBoxSize:{value:new L(d,t.y1-t.y0,c)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:Wi,depthWrite:!1,transparent:!0}),i=new ji(f,l);i.frustumCulled=!1;const[h,p]=Q(t.f,t.a0,t.c0);i.matrixAutoUpdate=!1,i.matrix.makeBasis(new L(t.f.ax,0,t.f.az),new L(0,1,0),new L(t.f.cx,0,t.f.cz)),i.matrix.setPosition(h,0,p),i.renderOrder=20,o.add(i),s.push(l)}return{group:o,bind:(t,r)=>{const n=t.shadow.map;for(const f of s)f.uniforms.tShadow.value=n?n.texture:null,f.uniforms.uShadowMat.value.copy(t.shadow.matrix),f.uniforms.uPx.value=r,f.uniforms.uBias.value=Math.abs(t.shadow.bias)*1.5+3e-4,f.visible=!!n}}}async function Kl(e,o,s){const a=new Wo;a.name="world";const t=Rl(),r=()=>new Promise(N=>setTimeout(N,0));o(.05,"Laying the terracotta");const n=v2(W2(C2)),f=new Zt(il(Or),n);f.receiveShadow=!0,f.name="ground",a.add(f);{const N=new qo,ie=[[1,Po,-Qe,.12],[$0.level.rampLength,Po,.12,Qe],[Po,q0.a1,-q0.hw,q0.hw],[no.a0,no.a1+.3,-1.7,no.hw]],pe=[],je=[];for(const[Ze,s0,y0,v0]of ie){const M0=pe.length/3;for(const[_0,P0]of[[Ze,y0],[s0,y0],[s0,v0],[Ze,v0]]){const[W0,m0]=Q(Re,_0,P0);pe.push(W0,Oe,m0)}je.push(M0,M0+2,M0+1,M0,M0+3,M0+2)}if(N.setAttribute("position",new I0(pe,3)),N.setAttribute("normal",new I0(pe.map((Ze,s0)=>s0%3===1?1:0),3)),N.setAttribute("uv",new I0(new Array(pe.length/3*2).fill(0),2)),N.setIndex(je),N.computeVertexNormals(),N.getAttribute("normal").getY(0)<0){for(let Ze=0;Ze<je.length;Ze+=3)[je[Ze+1],je[Ze+2]]=[je[Ze+2],je[Ze+1]];N.setIndex(je),N.computeVertexNormals()}const qt=new Zt(N,n);qt.receiveShadow=!0,a.add(qt)}await r();const d=new Vt,c=(N,ie,pe,je,Ye,qt,Ze=qt)=>{const s0=(y0,v0,M0)=>{const[_0,P0]=Q(N,y0,v0);return[_0,M0,P0]};d.quad(s0(ie,je,qt),s0(ie,Ye,qt),s0(pe,Ye,Ze),s0(pe,je,Ze))},l=-1.075;c(yt,0,mo,l,.02,0,c0);const[i,h]=Q(yt,0,l),[p,m]=Q(yt,mo,l),v=[-yt.cx,0,-yt.cz];d.tri(d.vertex([i,0,h],v,0,0),d.vertex([p,c0,m],v,mo,c0),d.vertex([p,0,m],v,mo,0)),wo.forEach((N,ie)=>c(yt,N,wo[ie+1]??mo,.02,.78,c0*(ie+1)/wo.length)),a.add(pl(t,n)),a.add(cl(t)),a.add(rl(t,n)),a.add(fl(t,s.foliageDensity)),c(yt,mo,zr,-1.12,1.12,c0);const g=(N,ie=!1)=>{const pe=Ze=>mt(yt,...Q(K0,Ze,N))[1],je=ie?go:(-1.12-pe(0))/(pe(1)-pe(0)),[Ye,qt]=Q(K0,je,N);return[Ye,c0+(ie?.001:0),qt]};d.quad(g(-k0),g(k0),g(k0,!0),g(-k0,!0)),c(Do,0,d0.end,-.64,d0.across[0],0,.5),d0.risers.forEach((N,ie)=>c(Do,N+Ls,d0.risers[ie+1]??d0.end,d0.across[0],d0.across[1],.5*(ie+1)/d0.risers.length)),a.add(ml(t));const b=No.find(N=>N.id==="miguel-inner");for(let N=1;N<b.pts.length;N++){const[ie,pe]=b.pts[N-1],[je,Ye]=b.pts[N],qt=b0([ie,pe],[je-ie,Ye-pe]);c(qt,-.07,Math.hypot(je-ie,Ye-pe)+.07,-1.15,1.15,c0+5e-4*N)}const w=(N,ie)=>{const[pe,je]=Q(R0,-.35,N);if(ie)return[pe,c0+.002,je];const qt=(-1.5-mt(oo,pe,je)[1])/(R0.ax*oo.cx+R0.az*oo.cz);return[pe+R0.ax*qt,c0,je+R0.az*qt]};d.quad(w(-1.27,!0),w(1.27,!0),w(1.27,!1),w(-1.27,!1)),qr.draw(d);const y=new Zt(d.build(),n);y.receiveShadow=!0,y.name="cervantes-upper-lane",a.add(y),o(.2,"Raising the walls");const z=Ll(t);z.signs.push(...rc),a.add(z.group),a.add(D2(t,s.foliageDensity,!1)),await r(),o(.45,"Filling the pools");const k=Vl(t);a.add(k.group);const A=Hl(t,z);a.add(A.group),await r();const P=[...k.obstacles,...A.obstacles],S=(N,ie)=>{if(K2(N,ie))return!1;const[pe,je]=mt(Re,N,ie);if(Y2(pe,je)||pe>=q0.a1-.34&&pe<=no.a1&&Math.abs(je)<no.hw)return!1;const Ye=pe>Po-.55?1.15:Qe;let qt=pe>=-1.38&&pe<q0.a1-.34&&Math.abs(je)<Ye-.22;if(s1(pe,je,.22)&&(qt=!0),pe>=0&&pe<q0.a1&&Math.abs(je)<Qe&&!qt)return!1;for(const j0 of No){const ro=_s(j0,N,ie);ro.d<=j0.hw-.05&&ro.s>=j0.walk[0]&&ro.s<=j0.walk[1]&&(qt=!0)}if(!qt)for(const j0 of vo)ko(j0,N,ie,-.22)&&(qt=!0);!qt&&N>Qt.x0+.25&&N<Qt.x1&&ie>Qt.z0+.25&&ie<Qt.z1-.25&&(qt=!0),!qt&&N>-137.65&&N<-119.7&&ie>85.8&&ie<99.3&&(qt=pa(N,ie)||N>-137.58+Math.max(0,ie-89.43)*.45&&N<-121&&ie>86.3&&ie<98);const[Ze,s0]=mt(Hn,N,ie);Ze>=-.56&&Ze<Cs-.22&&Math.abs(s0)<.31&&(qt=!0);const[y0,v0]=mt(Do,N,ie);if(y0>=0&&y0<d0.end&&(v0<-.6||v0>d0.across[1])&&Math.abs(v0)<1.4||y0>2.4&&y0<3.7&&Math.abs(v0)>.61&&Math.abs(v0)<1.4||(qt=Zi(N,ie)||Xc(N,ie)||F1(N,ie)||(oc(N,ie)??qt),Xi(N,ie)||!qt&&!Oi(N,ie))||N<-181&&ie>9&&ie<25.3&&(as(N,ie,er)||W1(N,ie,er)<.25)||ie>89&&ie<101&&N<-134&&N>-140&&(as(N,ie,h1)||W1(N,ie,h1)<.22))return!1;const[M0,_0]=mt(R0,N,ie);if(M0>Eo-1.39&&M0<Eo-.78&&Math.abs(_0)>.8&&Math.abs(_0)<1.8||M0>-.78&&M0<.1&&Math.abs(_0)>.63&&Math.abs(_0)<1.9)return!1;const[P0,W0]=mt(Xt,N,ie);if(O2(P0,W0)||P0>-1&&P0<.4&&Math.abs(W0)>.51&&Math.abs(W0)<3.9)return!1;const[m0,ho]=mt(K0,N,ie);if(Math.abs(m0-go+.15)<.36&&Math.abs(ho)>.9&&Math.abs(ho)<k0+.3||m0>Lo-.48&&m0<Lo+.15&&Math.abs(ho)>1.14&&Math.abs(ho)<1.94||o2(N,ie,.38)||t2(N,ie,.38))return!1;for(const j0 of P)if(Math.hypot(N-j0.x,ie-j0.z)<j0.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const D=Ml(t,z,s.foliageDensity,(N,ie,pe)=>f1(N,ie,pe),A.balls);a.add(D.group);const U=L2(D.group,t,s.foliageDensity);for(const N of D.obstacles)P.push(N);await r();const F=[];for(const N of z.lanterns.filter(ie=>ie.hanging)){const ie=new Ci(16761993,1.3,6.5,2);ie.position.set(N.x,N.y-.9,N.z),ie.castShadow=!1,a.add(ie),F.push(ie)}const te=[];{const[N,ie]=Q(Re,Po/2,0);te.push([N,ie,Re.ax,Re.az,Po/2,Qe,is,2.4]);const[pe,je]=Q(K0,(go+Lo)/2,0),[Ye,qt]=Q(R0,Eo/2,0);te.push([Ye,qt,R0.ax,R0.az,Eo/2,1.27,Oo,1.5]),te.push([pe,je,K0.ax,K0.az,(go-Lo)/2,k0,Oo,2.2])}dn("covered passages",te.length,Yt.uCoverA.value.length),te.forEach((N,ie)=>{Yt.uCoverA.value[ie].set(N[0],N[1],N[2],N[3]),Yt.uCoverB.value[ie].set(N[4],N[5],N[6],N[7])});const O=te.map(N=>({cx:N[0],cz:N[1],ax:N[2],az:N[3],halfLen:N[4]+1.2,halfWidth:N[5]+.2,height:N[6]+.2,density:.2}));{const N=q0.a0,ie=no.a1,[pe,je]=Q(Re,(N+ie)/2,0);O.push({cx:pe,cz:je,ax:Re.ax,az:Re.az,halfLen:(ie-N)/2,halfWidth:q0.hw+.2,height:3.6,density:.18})}dn("shaft air boxes",O.length,V0.air);const K=(N,ie)=>{for(const pe of te){const je=N-pe[0],Ye=ie-pe[1],qt=je*pe[2]+Ye*pe[3],Ze=-je*pe[3]+Ye*pe[2];if(Math.abs(qt)<pe[4]&&Math.abs(Ze)<pe[5]+.1)return Math.min(1,(pe[4]-Math.abs(qt))/2)}return 0},le=(N,ie)=>{for(const Ye of Br.mats){const qt=N-Ye.x,Ze=ie-Ye.z,s0=Math.cos(Ye.angle),y0=Math.sin(Ye.angle);if(Math.abs(s0*qt+y0*Ze)<Ye.along&&Math.abs(-y0*qt+s0*Ze)<Ye.across)return"pebble"}const[pe,je]=mt(Re,N,ie);if(s1(pe,je)&&Math.abs(je)>Qe)return"tile";if(pe>0&&pe<1.65&&je>.12&&je<Qe)return"rubber";for(const Ye of vo)if(ko(Ye,N,ie)&&Ye.kind===2)return"glaze";if(F1(N,ie)&&kr(N,ie)[0]>=.15)return"tile";if(pa(N,ie)||ie>85&&N>-139)return"deck";for(const Ye of No)if(_s(Ye,N,ie).d<Ye.hw&&Ye.kind===2)return"glaze";return"tile"},me=Xl([{f:Re,a0:.2,a1:Po,c0:-Qe+.05,c1:Qe-.05,y0:Oe+.1,y1:is-.1,n:1400},{f:Re,a0:Po,a1:no.a1,c0:-1.7,c1:no.hw,y0:Oe+.1,y1:3.3,n:1600}]);a.add(me.group),e.add(a),o(1,"Ready");const we=[...D.emitters,{x:a1[0],z:a1[1],kind:"pool"},{x:n1[0],z:n1[1],kind:"pool"}];return{group:a,sections:U,mats:t,arch:z,walkable:S,groundY:Cr,surfaceAt:le,coverAt:K,airs:O,lights:F,emitters:we,motes:me}}const Zl=2.1,cr=3.8,Jl=.75;class Ql{constructor(o){$e(this,"x",0);$e(this,"z",0);$e(this,"yaw",0);$e(this,"pitch",0);$e(this,"eye",1.62);$e(this,"y",0);$e(this,"vx",0);$e(this,"vz",0);$e(this,"phase",0);$e(this,"crouchT",0);$e(this,"yawVel",0);$e(this,"dip",0);$e(this,"lastGround",0);$e(this,"onStep",null);$e(this,"speed",0);this.env=o}teleport(o,s,a,t,r){this.x=o,this.z=s,this.yaw=a*Math.PI/180,this.pitch=t*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,s),this.y=r!==void 0?r-this.eye:this.lastGround}update(o,s,a){var A;this.yaw+=s.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-s.lookDY)),this.yawVel=this.yawVel*.85+s.lookDX/Math.max(o,.001)*.15;const t=s.crouch?1:0;this.crouchT+=(t-this.crouchT)*Math.min(1,o*8);const r=s.crouch?Jl:s.run?cr:Zl,n=Math.sin(this.yaw),f=-Math.cos(this.yaw),d=Math.cos(this.yaw),c=Math.sin(this.yaw);let l=n*s.move.y+d*s.move.x,i=f*s.move.y+c*s.move.x;const h=Math.hypot(l,i);h>1&&(l/=h,i/=h);const p=l*r,m=i*r,v=h>.01?7:9;this.vx+=(p-this.vx)*Math.min(1,o*v),this.vz+=(m-this.vz)*Math.min(1,o*v);const g=this.x,b=this.z,w=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let P=0;P<w;P++){const S=this.vx*o/w,D=this.vz*o/w,U=this.x+S,F=this.z+D;this.env.walkable(U,F)?(this.x=U,this.z=F):this.env.walkable(U,this.z)?(this.x=U,this.vz*=.5):this.env.walkable(this.x,F)?(this.z=F,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const y=Math.hypot(this.x-g,this.z-b);this.speed=o>0?y/o:0;const z=this.env.groundY(this.x,this.z);Math.abs(z-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=z,this.y+=(z-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const k=this.phase;this.phase+=y*(s.run?2.15:2.6),Math.floor(k/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((A=this.onStep)==null||A.call(this,this.speed))}apply(o,s,a){const t=this.eye-(this.eye-1.05)*this.crouchT,r=s,n=Math.min(1,this.speed/cr),f=Math.abs(Math.sin(this.phase))*(.022+.03*n)*r*Math.min(1,this.speed/.6),d=Math.sin(this.phase)*.012*r*Math.min(1,this.speed/.6),c=Math.sin(a*1.6)*.004*r,l=Math.cos(this.yaw),i=Math.sin(this.yaw);o.position.set(this.x+l*d,this.y+t+f+c-this.dip*r,this.z+i*d),o.rotation.order="YXZ";const h=Nt.clamp(-this.yawVel*.012,-.05,.05)*r+Math.sin(this.phase*.5)*.004*r*n;o.rotation.set(this.pitch+Math.sin(a*.9)*.002*r,-this.yaw,h)}}function lr(e,o,s=!1){const a=Math.floor(e.sampleRate*o),t=e.createBuffer(2,a,e.sampleRate);for(let r=0;r<2;r++){const n=t.getChannelData(r);let f=0,d=0,c=0;for(let l=0;l<a;l++){const i=Math.random()*2-1;s?(f=.99765*f+i*.099,d=.963*d+i*.2965,c=.57*c+i*1.0526,n[l]=(f+d+c+i*.1848)*.18):n[l]=i}}return t}function hr(e,o,s){const a=Math.floor(e.sampleRate*o),t=e.createBuffer(2,a,e.sampleRate);for(let r=0;r<2;r++){const n=t.getChannelData(r);for(let f=0;f<a;f++){const d=f/e.sampleRate;n[f]=(Math.random()*2-1)*Math.pow(1-d/o,3)*.5}for(const f of s){const d=Math.floor((f+r*.0031)*e.sampleRate);d<a&&(n[d]+=.6*(1-f/o))}}return t}class e3{constructor(o){$e(this,"ctx",null);$e(this,"master");$e(this,"dry");$e(this,"wetIn");$e(this,"wetOut");$e(this,"passageSend");$e(this,"courtSend");$e(this,"noise");$e(this,"pink");$e(this,"cicadas",[]);$e(this,"pools");$e(this,"poolGain");$e(this,"poolPanner");$e(this,"outside");$e(this,"nextSong",0);$e(this,"nextVoice",0);$e(this,"birds");$e(this,"whistle");$e(this,"enabled",!0);this.pools=o.filter(s=>s.kind==="pool"),this.birds=o.filter(s=>s.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const s=new o;this.ctx=s,s.resume(),this.noise=lr(s,3),this.pink=lr(s,6,!0);const a=s.createBiquadFilter();a.type="highpass",a.frequency.value=36;const t=s.createDynamicsCompressor();t.threshold.value=-18,t.ratio.value=3,this.master=s.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,s.currentTime,.18),this.master.connect(a).connect(t).connect(s.destination),this.dry=s.createGain(),this.dry.connect(this.master),this.outside=s.createGain(),this.outside.connect(this.dry),this.wetIn=s.createGain(),this.wetOut=s.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const r=s.createConvolver();r.buffer=hr(s,.75,[.009,.018,.027,.041,.055]);const n=s.createConvolver();n.buffer=hr(s,1.3,[.03,.07]),this.passageSend=s.createGain(),this.courtSend=s.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(r).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(n).connect(this.wetOut),s.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,s=1){const a=this.ctx.createBufferSource();return a.buffer=o,a.loop=!0,a.playbackRate.value=s,a.loopStart=Math.random()*.5,a.start(0,Math.random()*o.duration),a}panner(o,s,a,t=3,r=1.2){const n=this.ctx.createPanner();return n.panningModel="HRTF",n.distanceModel="inverse",n.refDistance=t,n.rolloffFactor=r,n.positionX.value=o,n.positionY.value=s,n.positionZ.value=a,n}beds(){const o=this.ctx;{const t=this.loop(this.pink,1),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.4;const n=o.createGain();n.gain.value=.016;const f=o.createOscillator();f.frequency.value=.07;const d=o.createGain();d.gain.value=.009,f.connect(d).connect(n.gain),f.start(),t.connect(r).connect(n).connect(this.outside)}for(const[t,r,n]of[[-214,8.3,.67],[-75,11.8,.84]]){const f=o.createBiquadFilter();f.type="lowpass",f.frequency.value=750,f.Q.value=-3;const d=o.createGain();d.gain.value=.037;const c=o.createOscillator();c.frequency.value=1/r;const l=o.createGain();l.gain.value=.022,c.connect(l).connect(d.gain);const i=o.createGain();i.gain.value=420,c.connect(i).connect(f.frequency),c.start(),this.loop(this.pink,n).connect(f).connect(d).connect(this.panner(t,0,250,85,.35)).connect(this.outside)}const s=this.birds,a=[];for(const t of s)a.every(r=>Math.hypot(r.x-t.x,r.z-t.z)>12)&&a.push(t);for(const t of a.slice(0,7)){const r=this.loop(this.noise,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=4200+Math.random()*2500,n.Q.value=6;const f=o.createGain();f.gain.value=0;const d=o.createOscillator();d.type="square",d.frequency.value=55+Math.random()*60;const c=o.createGain();c.gain.value=.5,d.connect(c).connect(f.gain),d.start();const l=o.createGain();l.gain.value=0;const i=this.panner(t.x,3.5,t.z,2.5,1.4);r.connect(n).connect(f).connect(l).connect(i),i.connect(this.dry),i.connect(this.wetIn),this.cicadas.push({g:l,p:i,x:t.x,z:t.z})}{const t=this.loop(this.noise,.5),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=600,r.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const n=o.createOscillator();n.frequency.value=.6;const f=o.createGain();f.gain.value=300,n.connect(f).connect(r.frequency),n.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),t.connect(r).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,s){const a=this.ctx,t=this.nextVoice;this.nextVoice=1-t;const r=this.birds.filter(i=>{const h=Math.hypot(o-i.x,s-i.z);return h>5&&h<17}),n=r[Math.floor(Math.random()*r.length)]??this.birds[0];if(!n){this.nextSong=1/0;return}const f=this.panner(n.x,4.4,n.z,8,.65);f.connect(this.outside);const d=.91+Math.random()*.18;let c=a.currentTime+.04;const l=(i,h,p,m,v)=>{const g=a.createOscillator();g.setPeriodicWave(this.whistle);const b=i*(.9+Math.random()*.2);g.frequency.setValueAtTime(h*d,c),g.frequency.exponentialRampToValueAtTime(p*d,c+b*.32),g.frequency.exponentialRampToValueAtTime(m*d,c+b*.86),g.frequency.exponentialRampToValueAtTime(m*d*.92,c+b);const w=a.createGain();w.gain.setValueAtTime(0,c);const y=v*(2+Math.random()*.5);w.gain.linearRampToValueAtTime(y,c+.012),w.gain.exponentialRampToValueAtTime(y*.65,c+b*.62),w.gain.linearRampToValueAtTime(0,c+b),g.connect(w).connect(f),g.start(c),g.stop(c+b),c+=b+.008+Math.random()*.014};if(!t)l(.19,1740,2310,2100,.021),l(.1,2040,1790,1590,.016),c+=.08+Math.random()*.12,l(.13,1470,1690,2590,.019),Math.random()<.7&&l(.15,2610,2490,1780,.014);else{l(.095,2980,3550,2460,.012),c+=.1;const i=3+Math.floor(Math.random()*4);for(let h=0;h<i;h++){const p=3420-h*95;l(.062,p,p*1.15,p*.75,.012-h*.001)}}this.nextSong=c+2.2+Math.random()*4.8}step(o,s,a){if(!this.ctx||!this.enabled)return;const t=this.ctx,r=t.currentTime,n=t.createBufferSource();n.buffer=this.noise;const f=t.createBiquadFilter(),d=t.createBiquadFilter(),c=t.createGain(),l=(a?.4:1)*(.5+Math.min(.5,s/5))*(.94+Math.random()*.12);let i=.06;switch(o){case"glaze":f.type="bandpass",f.frequency.value=3200,f.Q.value=1.5,i=.09;break;case"pebble":f.type="bandpass",f.frequency.value=2200,f.Q.value=.6,i=.12;break;case"rubber":f.type="lowpass",f.frequency.value=320,f.Q.value=.7,i=.08;break;case"deck":f.type="bandpass",f.frequency.value=1500,f.Q.value=1,i=.05;break;default:f.type="bandpass",f.frequency.value=2400,f.Q.value=1.1,i=.06}if(d.type="peaking",d.frequency.value=350,d.gain.value=8,c.gain.setValueAtTime(0,r),c.gain.linearRampToValueAtTime(.32*l,r+.004),c.gain.exponentialRampToValueAtTime(.001,r+i),n.playbackRate.value=.94+Math.random()*.12,n.connect(f).connect(d).connect(c),c.connect(this.dry),c.connect(this.wetIn),n.start(r,Math.random()*2,i+.02),o==="pebble")for(let h=1;h<3;h++){const p=t.createBufferSource();p.buffer=this.noise;const m=t.createGain();m.gain.setValueAtTime(0,r+h*.025),m.gain.linearRampToValueAtTime(.12*l,r+h*.025+.003),m.gain.exponentialRampToValueAtTime(.001,r+h*.025+.04),p.connect(f),p.connect(m).connect(this.dry),p.start(r+h*.025,Math.random()*2,.05)}}update(o,s,a,t,r,n){if(!this.ctx)return;const f=this.ctx,d=f.listener,c=f.currentTime;d.positionX&&(d.positionX.setTargetAtTime(o,c,.05),d.positionY.setTargetAtTime(s,c,.05),d.positionZ.setTargetAtTime(a,c,.05),d.forwardX.setTargetAtTime(Math.sin(t),c,.05),d.forwardY.value=0,d.forwardZ.setTargetAtTime(-Math.cos(t),c,.05),d.upX.value=0,d.upY.value=1,d.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*r,c,.3),this.courtSend.gain.setTargetAtTime(.25*(1-r),c,.3),this.cicadas.forEach((h,p)=>{const m=Math.max(0,Math.sin(n*(.09+p*.013)+p*2.1));h.g.gain.setTargetAtTime(.019*m*m*(1-.6*r),c,.5)});let l=1/0,i;for(const h of this.pools){const p=Math.hypot(o-h.x,a-h.z);p<l&&(l=p,i=h)}i&&(this.poolPanner.positionX.value=i.x,this.poolPanner.positionZ.value=i.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-l/14),c,.4),this.outside.gain.setTargetAtTime(1-r*.59,c,.32),this.enabled&&c>=this.nextSong&&this.song(o,a)}}const si=b0([-100.46,74.56],[45.08,-26.42]),t3=(e,o)=>Q(si,e,o),w3=(e,o)=>mt(si,e,o),o3={x0:-125,x1:-46,z0:38,z1:154};function en(e,o,s,a,t,r,n){const[f,d]=t3(a,t);return{id:e,label:o,photo:"IMG_"+s,x:f,z:d,yaw:r,pitch:n,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const aa=[en("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),en("E2A","Eva · pool gate",2504,.045,0,239.6,-12),en("E2B","Eva · bench",2727,38.4,0,235,-20),en("E2C","Teodoro · inland",2493,0,40,329.6,-15),en("E2D","Eva · paving",2732,18.8,0,218,-45),en("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[ra,fr]=fi.find(e=>e.id==="jorge").points,s3=b0([ra[0],ra[1]],[fr[0]-ra[0],fr[1]-ra[1]]),n3=(e,o)=>Q(s3,e,o),a3={x0:-140,x1:-15,z0:100,z1:198};function tn(e,o,s,a,t,r,n,f){const[d,c]=n3(a,t);return{id:e,label:o,photo:"IMG_"+s,x:d,z:c,yaw:r,pitch:n,fov:62,note:f}}const ia=[tn("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),tn("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),tn("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),tn("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),tn("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),tn("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],r3=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),i3=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],c3={x0:-130,x1:49,z0:90,z1:245},ca=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...i3,...r3],z0=e=>document.getElementById(e);function kn(e,o){z0("loader-bar").style.width=Math.round(e*100)+"%",z0("loader-text").textContent=o}function p1(e){const o=z0("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",z0("loader").hidden=!0}const l3=()=>new Promise(e=>requestAnimationFrame(()=>e()));function h3(e,o){if(ko(vo[1],e,o)||ko(vo[2],e,o))return"Calle Elena · covered walkway";if(ko(vo[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>Qt.x0&&e<Qt.x1&&o>Qt.z0&&o<Qt.z1)return"North pool";let s="",a=9;for(const t of No){const r=_s(t,e,o).d;r<a&&(a=r,s=t.name)}return s}async function f3(){var Fe;const e=mc(),o=ca.find(B=>{var re;return B.id===((re=e.cam)==null?void 0:re.toUpperCase())}),s=aa.find(B=>{var re;return B.id===((re=e.cam)==null?void 0:re.toUpperCase())}),a=ia.find(B=>{var re;return B.id===((re=e.cam)==null?void 0:re.toUpperCase())}),t=s?aa[0]:a?ia[0]:o?ca[0]:t1[0];!s&&!o&&!a&&R2();{const B=new URLSearchParams(location.search);B.get("el")&&(cn.el=Number(B.get("el"))),B.get("az")&&(cn.az=Number(B.get("az")))}yn&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const r=z0("view"),n=new Q1(e.time?{time:e.time}:{});e.quality?n.value.quality=e.quality:yn&&!localStorage.getItem("villacana-pilot-settings-v2")&&(n.value.quality=Q1.defaultQuality(!0)),(e.cam||!e.hud)&&(n.value.flashlight=!1);let f;try{f=new jc(r,()=>n.value)}catch(B){p1("WebGL 2 is required. "+B.message);return}if(!f.caps.webgl2||!f.caps.halfFloat){p1("This browser lacks WebGL 2 with half-float render targets.");return}f.debug=e.debug;const d=f.renderer,c=new v1,l=new Li(62,16/9,.05,400);c.add(l),kn(.05,"Lighting the sky");const i=new $c(d);c.add(i.dome);const h=new Ri(16777215,1);h.castShadow=!0,c.add(h,h.target),f.sun=h;const p=new Fi(16773596,0,22,.42,.55,1.6);p.position.set(.12,-.18,0),p.target.position.set(0,-.3,-4),l.add(p,p.target);let m=t.shafts??1;f.viewEV=t.ev??0;let v=V1(n.value.time);const g=()=>{v=V1(n.value.time),h.color.copy(v.colour),h.intensity=Yt.uSunIntensity.value,f.sunColor.copy(v.colour).multiplyScalar(Yt.uSunIntensity.value/7),f.shaftGain=(n.value.time==="golden"?3.45:1)*m,f.flare=n.value.time==="midday"?.5:1,F2(h,v.dir,Bs[n.value.quality].shadowSize,s?o3:a?a3:o&&c3),d.shadowMap.needsUpdate=!0,i.refreshEnvironment(c);const B=Math.max(.1,Math.sin(v.sun.elevation*Math.PI/180)),re=Yt.uSunIntensity.value*Math.pow(B,.6)*.42*(1+.9*Yt.uSkyWarm.value);Yt.uGroundBounce.value.setRGB(v.colour.r*.4*re,v.colour.g*.26*re,v.colour.b*.17*re)},b=Bs[n.value.quality];f.setQuality(b);const w=()=>Math.min(window.devicePixelRatio||1,2),y=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],z=()=>{const[B,re]=y();f.fit(B,re,e.w?1:w()),l.aspect=B/re,l.fov=B<re?78:62,l.updateProjectionMatrix()};z(),g(),kn(.15,s?"Building Eva and Teodoro":a?"Building Calle Jorge":o?"Building the Paseo":"Building Calle Elena"),await l3();const k=s||a||o?null:N2().catch(B=>(console.warn("Miguel banana unavailable",B),null)),A=s?(await Ia(async()=>{const{buildEva:B}=await import("./index-BHDSNXzr.js");return{buildEva:B}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildEva(c):a?(await Ia(async()=>{const{buildJorge:B}=await import("./index-DhapNwMC.js");return{buildJorge:B}},__vite__mapDeps([9,1,7,3,10,11,4,5,6,8]),import.meta.url)).buildJorge(c):o?await(await Ia(async()=>{const{buildCoast:B}=await import("./index-D8O4UUDP.js");return{buildCoast:B}},__vite__mapDeps([12,1,13,7,3,11,4,14,15,5,6,8]),import.meta.url)).buildCoast(c):await Kl(c,(B,re)=>kn(.15+.7*B,re),b),P=await k;P&&((Fe=A.group.getObjectByName("W1"))==null||Fe.add(P)),f.setAirBoxes(A.airs),d.shadowMap.needsUpdate=!0;const S=new Ql({walkable:A.walkable,groundY:A.groundY});function D(B=!1){var re;(re=A.sections)!=null&&re.update(S.x,S.z,B)&&(d.shadowMap.needsUpdate=!0)}const U=new e3(A.emitters);U.setEnabled(n.value.sound);const F=s??a??o??pc(e.cam),te=(B,re=!0)=>{S.teleport(B.x,B.z,B.yaw,B.pitch,B.y),D(!0);const be=B.time??"golden";re&&(f.viewEV=B.ev??0);const He=B.sunEl??NaN,rt=B.sunAz??NaN,We=re?B.warm??0:Yt.uSkyWarm.value,ot=!(Object.is(Is.el,He)&&Object.is(Is.az,rt))||We!==Yt.uSkyWarm.value;if(Yt.uSkyWarm.value=We,re&&(m=B.shafts??1,f.shaftGain=(n.value.time==="golden"?3.45:1)*m,Is.el=He,Is.az=rt),re&&(!e.time&&n.value.time!==be||ot)){e.time||(n.value.time=be),g();const De=document.getElementById("s-time");De&&(De.value=be)}if(f.glareWorld=null,f.glareAmt=0,re&&B.glare){S.apply(l,0,0),l.updateMatrixWorld();const Xe=new L(B.glare[0]*2-1,B.glare[1]*2-1,.5).unproject(l).sub(l.position).normalize();f.glareWorld=l.position.clone().addScaledVector(Xe,11),f.glareAmt=B.glare[2]}const Te=z0("compare");Te.src="photos-ref/"+B.photo+".jpg"};te(F??t,!!F),S.apply(l,0,0),kn(.92,"Compiling shaders"),await d.compileAsync(c,l),kn(1,"Ready"),z0("loader").hidden=!0;let O=e.autostart||!e.hud?"play":"title",le=!!F&&(!e.hud||e.autostart)&&!e.hud;const me=new Set,we={move:new B0,run:!1,crouch:!1,lookDX:0,lookDY:0};let N=!1,ie=!1;const pe={id:-1,x:0,y:0,cx:0,cy:0},je={id:-1,x:0,y:0};let Ye=!1,qt=0,Ze=0;const s0=.0022,y0=z0("hud"),v0=z0("panel"),M0=z0("title"),_0=B=>{const re=z0("toast");re.textContent=B,re.classList.add("show"),clearTimeout(_0.h),_0.h=window.setTimeout(()=>re.classList.remove("show"),1800)},P0=B=>{O=B,M0.hidden=B!=="title",y0.hidden=B==="title"||!e.hud,v0.hidden=B!=="pause",B!=="play"&&document.pointerLockElement&&document.exitPointerLock()};P0(O);const W0=()=>{O==="play"&&n.value.sound&&U.start()};window.addEventListener("click",W0),window.addEventListener("pointerdown",W0),window.addEventListener("touchend",W0,{passive:!0});const m0=()=>{if(!(yn||!e.hud))try{const B=r.requestPointerLock();B&&typeof B.catch=="function"&&B.catch(()=>{})}catch{}};z0("explore").addEventListener("click",()=>{le=!1,P0("play"),m0()});const ho=()=>P0("pause");z0("title-gear").addEventListener("click",ho),z0("btn-pause").addEventListener("click",ho),z0("panel-close").addEventListener("click",()=>P0(M0.hidden||O!=="title"?"play":"title")),z0("btn-resume").addEventListener("click",()=>{P0("play"),m0()}),z0("btn-restart").addEventListener("click",()=>{te(t),P0("play"),m0(),_0(s?"Back at the Eva lawn":a?"Back at the Jorge bench":o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&O==="play"&&!yn&&P0("pause")}),r.addEventListener("click",()=>{O==="play"&&!document.pointerLockElement&&m0()}),window.addEventListener("keydown",B=>{var re,be;B.repeat||W0(),me.add(B.code),B.code==="Escape"&&(O==="pause"?(P0("play"),m0()):O==="play"&&P0("pause")),O==="play"&&(B.code==="KeyF"&&!B.shiftKey&&(n.set("flashlight",!n.value.flashlight),_0(n.value.flashlight?"Torch on":"Torch off")),B.code==="KeyF"&&B.shiftKey&&((be=(re=document.documentElement).requestFullscreen)==null||be.call(re)),B.code==="KeyG"&&(n.set("bounce",!n.value.bounce),_0(n.value.bounce?"Bounced light on":"Bounced light off")),B.code==="KeyC"&&(N=!N),B.code==="KeyP"&&C0())}),window.addEventListener("keyup",B=>me.delete(B.code)),window.addEventListener("blur",()=>me.clear()),document.addEventListener("mousemove",B=>{O==="play"&&(document.pointerLockElement===r?(we.lookDX+=B.movementX*s0,we.lookDY+=B.movementY*s0):Ye&&(we.lookDX+=(B.clientX-qt)*s0*1.4,we.lookDY+=(B.clientY-Ze)*s0*1.4,qt=B.clientX,Ze=B.clientY))}),r.addEventListener("mousedown",B=>{Ye=!0,qt=B.clientX,Ze=B.clientY}),window.addEventListener("mouseup",()=>Ye=!1);const j0=z0("stick"),ro=j0.querySelector("i");j0.addEventListener("touchstart",B=>{const re=B.changedTouches[0],be=j0.getBoundingClientRect();pe.id=re.identifier,pe.cx=be.left+be.width/2,pe.cy=be.top+be.height/2,pe.x=(re.clientX-pe.cx)/(be.width/2),pe.y=(re.clientY-pe.cy)/(be.height/2),B.preventDefault()},{passive:!1});const Io=B=>{for(const re of Array.from(B.changedTouches))if(re.identifier===pe.id){const be=j0.getBoundingClientRect();let He=(re.clientX-pe.cx)/(be.width/2),rt=(re.clientY-pe.cy)/(be.height/2);const We=Math.hypot(He,rt);We>1&&(He/=We,rt/=We),pe.x=He,pe.y=rt,ro.style.transform="translate("+He*34+"px,"+rt*34+"px)"}else re.identifier===je.id&&(we.lookDX+=(re.clientX-je.x)*.0048,we.lookDY+=(re.clientY-je.y)*.0048,je.x=re.clientX,je.y=re.clientY);B.preventDefault()},H0=B=>{for(const re of Array.from(B.changedTouches))re.identifier===pe.id&&(pe.id=-1,pe.x=pe.y=0,ro.style.transform=""),re.identifier===je.id&&(je.id=-1)};r.addEventListener("touchstart",B=>{if(O!=="play")return;const re=B.changedTouches[0];je.id<0&&(je.id=re.identifier,je.x=re.clientX,je.y=re.clientY),B.preventDefault()},{passive:!1}),window.addEventListener("touchmove",Io,{passive:!1}),window.addEventListener("touchend",H0),window.addEventListener("touchcancel",H0),z0("btn-crouch").addEventListener("click",()=>N=!N),z0("btn-run").addEventListener("click",()=>{ie=!ie,z0("btn-run").classList.toggle("on",ie)}),z0("btn-torch").addEventListener("click",()=>n.set("flashlight",!n.value.flashlight));const Mt=[["exposure",B=>(B>=0?"+":"")+B.toFixed(1)+" EV"],["bodycam",B=>Math.round(B*100)+"%"],["motion",B=>Math.round(B*100)+"%"],["sharpness",B=>Math.round(B*100)+"%"]];for(const[B,re]of Mt){const be=z0("s-"+B),He=z0("o-"+B);be.value=String(n.value[B]),He.textContent=re(Number(be.value)),be.addEventListener("input",()=>{n.set(B,Number(be.value)),He.textContent=re(Number(be.value))})}const n0=z0("s-quality"),g0=()=>n0.querySelectorAll("button").forEach(B=>B.classList.toggle("on",B.dataset.q===n.value.quality));g0(),n0.querySelectorAll("button").forEach(B=>B.addEventListener("click",()=>{const re=B.dataset.q;n.set("quality",re),f.setQuality(Bs[re]),z(),g(),g0(),_0(Bs[re].label)}));const Z0=z0("s-time");Z0.value=n.value.time,Z0.addEventListener("change",()=>{n.set("time",Z0.value),g()});const a0=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[B,re]of a0){const be=z0(B);be.checked=!!n.value[re],be.addEventListener("change",()=>n.set(re,be.checked))}n.on((B,re)=>{for(const[be,He]of a0)He===re&&(z0(be).checked=!!B[He]);re==="sound"&&(U.setEnabled(B.sound),B.sound&&U.start())});const O0=z0("photo-views");for(const B of[...t1,...ca,...ia,...aa]){const re=document.createElement("button");re.innerHTML="<b>"+B.id+"</b>"+B.label,re.title=B.note+" ("+B.photo+")",re.addEventListener("click",()=>{if(aa.includes(B)!==!!s||ca.includes(B)!==!!o||ia.includes(B)!==!!a){const be=new URL(location.href);be.searchParams.set("cam",B.id),location.assign(be);return}te(B),P0("play"),m0()}),O0.appendChild(re)}const A0=z0("t-compare");A0.addEventListener("change",()=>z0("compare").hidden=!A0.checked);const C0=()=>{f.render(c,l,{time:performance.now()/1e3,dt:1/60});const B=r.toDataURL("image/jpeg",.92),re=document.createElement("a"),be=new Date,He=rt=>String(rt).padStart(2,"0");re.download="villacana-"+be.getFullYear()+"-"+He(be.getMonth()+1)+"-"+He(be.getDate())+"T"+He(be.getHours())+"-"+He(be.getMinutes())+"-"+He(be.getSeconds())+".jpg",re.href=B,re.click(),_0("Still saved")};z0("btn-save").addEventListener("click",C0),window.addEventListener("resize",z);let io=performance.now(),Kt=0,V=0,ne=0,ue=0,xe="",_e=0;const ve={camera:l,pipeline:f,scene:c,store:n,world:A,player:S,frames:0,fps:0,openPanel:ho,goHero:te};window.__pilot=ve;const Pe=B=>{const re=Math.min(.1,(B-io)/1e3);io=B;const be=B/1e3;Yt.uTime.value=be;const He=n.value;if(Yt.uBounce.value+=((He.bounce?1:0)-Yt.uBounce.value)*Math.min(1,re*6),p.intensity=He.flashlight?14:0,O==="play"&&!le){const rt=We=>me.has(We)?1:0;we.move.set(rt("KeyD")-rt("KeyA")+pe.x,rt("KeyW")+rt("ArrowUp")-rt("KeyS")-rt("ArrowDown")-pe.y),we.lookDX+=(rt("ArrowRight")-rt("ArrowLeft"))*re*1.8,we.run=me.has("ShiftLeft")||me.has("ShiftRight")||ie||Math.hypot(pe.x,pe.y)>.95,we.crouch=N,S.update(re,we,He.motion)}else O==="title"&&(we.lookDX=Math.sin(be*.15)*6e-4,we.lookDY=0,we.move.set(0,0),S.update(re,we,He.motion));if(we.lookDX=0,we.lookDY=0,S.apply(l,le?0:He.motion,be),D(),i.follow(l),U.update(l.position.x,l.position.y,l.position.z,S.yaw,A.coverAt(S.x,S.z),be),O==="play"&&e.hud){const rt=s?"Eva · Teodoro · provisional":a?"Jorge · provisional":o?"Paseo · provisional":h3(S.x,S.z);rt!==xe&&(xe=rt,_e=be,z0("place").textContent=rt),z0("place").style.opacity=be-_e<3.5?"1":"0"}A.motes.group.visible=He.shafts,A.motes.bind(h,f.height/(2*Math.tan(l.fov*Math.PI/360))),f.render(c,l,{time:be,dt:re}),Kt++,ue++,ne+=re,ne>1&&(V=ue/ne,ue=0,ne=0),ve.frames=Kt,ve.fps=Math.round(V),requestAnimationFrame(Pe)};S.onStep=B=>U.step(A.surfaceAt(S.x,S.z),B,we.crouch),requestAnimationFrame(Pe)}f3().catch(e=>p1(String(e&&e.message?e.message:e)));export{Vt as M,si as a,Xl as b,s3 as c,n3 as d,Tr as e,Nl as f,Rl as g,as as h,W1 as i,w3 as l,Ee as m,z1 as p,G0 as r,mt as t,lo as x};
