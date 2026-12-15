const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-cWlDWzn3.js","./asset-BP3CykV6.js","./paseo-details-BHx05lO0.js","./smooth-path-DY9s-ON0.js","./middle_pool-BQ5eeh5h.js","./materials-BUNTvIid.js","./catalog-CqavwqT-.js","./modulepreload-polyfill-B5Qt9EMX.js","./junction_lawns-deNFBSrL.js"])))=>i.map(i=>d[i]);
var os=Object.defineProperty;var ns=(e,o,t)=>o in e?os(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var X=(e,o,t)=>ns(e,typeof o!="symbol"?o+"":o,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as kn,a as _e,g as T0,l as ss,G as as,m as M0,c as It,d as F1,n as Ot,e as K0,w as xt,f as f0,h as s1,i as a1,j as Bt,k as Pt,o as j1,_ as rs}from"./middle_pool-BQ5eeh5h.js";import{V as zt,C as be,b as Z,D as is,R as M1,H as Ro,B as jt,F as He,O as cs,S as k1,M as Ge,c as z1,W as zn,L as Z0,d as tt,e as _t,U as r1,f as ls,g as us,N as fs,h as hs,P as ds,i as ps,j as vs,I as P1,k as ms,l as gs,m as ws,n as xs,o as N1,p as bs,q as ys,r as Zt,a as Ss,s as D1,t as Pn,u as Dn,G as Rt,v as C0,w as Ms,x as ks,y as Tn,z as zs,A as T1,E as Cn,J as Ct,K as $0,Q as i1,T as B0,X as An,Y as Ps,Z as En,_ as no,$ as Ds,a0 as Ts,a1 as Cs,a2 as W1,a3 as As,a4 as Es,a5 as qs,a6 as Rs,a7 as Gs,a8 as Is,a9 as _s}from"./asset-BP3CykV6.js";import{c as kt,a as Go,d as Wo,b as Jt,l as U1,e as so}from"./junction_lawns-deNFBSrL.js";function bo(e){let o=0;for(let t=0;t<e.length;t++){const s=e[t],n=e[(t+1)%e.length];o+=s[0]*n[1]-n[0]*s[1]}return o/2}function Yt(e,o,t){let s=!1;for(let n=0,a=t.length-1;n<t.length;a=n++){const r=t[n][0],u=t[n][1],l=t[a][0],i=t[a][1];u>o!=i>o&&e<(l-r)*(o-u)/(i-u)+r&&(s=!s)}return s}function qn(e,o,t,s,n,a){const r=n-t,u=a-s,l=r*r+u*u;let i=l>0?((e-t)*r+(o-s)*u)/l:0;return i=Math.max(0,Math.min(1,i)),Math.hypot(e-(t+i*r),o-(s+i*u))}function Ls(e,o,t){let s=1/0;for(let n=0;n+1<t.length;n++)s=Math.min(s,qn(e,o,t[n][0],t[n][1],t[n+1][0],t[n+1][1]));return s}function Fs(e){let o=1/0,t=1/0,s=-1/0,n=-1/0;for(const a of e)o=Math.min(o,a[0]),t=Math.min(t,a[1]),s=Math.max(s,a[0]),n=Math.max(n,a[1]);return[o,t,s,n]}function ot(e,o){const t=Math.hypot(o[0],o[1]),s=o[0]/t,n=o[1]/t;return{ox:e[0],oz:e[1],ax:s,az:n,cx:-n,cz:s}}function We(e,o,t){const s=o-e.ox,n=t-e.oz;return[s*e.ax+n*e.az,s*e.cx+n*e.cz]}function ae(e,o,t){return[e.ox+e.ax*o+e.cx*t,e.oz+e.az*o+e.cz*t]}const J0=(e,o,t)=>Math.max(o,Math.min(t,e)),mt={axis:kn.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},Ie={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:_e.end,stoneFrom:_e.across[0]}},V1={along:8*Ie.ramp.pitch-Ie.gate,across:2*Ie.ramp.pitch-(Ie.ramp.crossPhase+1.5*Ie.ramp.pitch)},ge=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:$1,apron:Uo,lane:Vo}=mt,js=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${$1.along.map(ge)}));
  vec2 d = p - vec2(${$1.origin.map(ge)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${ge(mt.crossing)};
  pitch = apron ? ${ge(Uo.pitch)} : ${ge(Vo.pitch)};
  edge = (apron ? ${ge(Uo.edge)} : ${ge(Vo.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${ge(mt.slot)} : ${ge(mt.crossing)}),
              w.y + (apron ? ${ge(Uo.crossPhase)} : ${ge(Vo.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${ge(mt.slot)}) < ${ge(mt.slotHalfBand)}
      || abs(w.x-${ge(mt.crossing)}) < ${ge(mt.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:B1,ramp:Ns,porch:H1}=Ie,Ws=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${ge(B1.phase)},0.);
  vec2 landing = (p + vec2(${ge(V1.along)},${ge(V1.across)}))
                  * (${ge(B1.pitch)}/${ge(Ns.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${ge(H1.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${ge(H1.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,Us=`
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
`,m0=ot(mt.axis.origin,mt.axis.along),Nt=(e,o)=>We(m0,e,o),qt=(e,o)=>ae(m0,e,o),Rn=30,Vs=ot(kt.foot,[kt.toward[0]-kt.foot[0],kt.toward[1]-kt.foot[1]]),Gn=e=>ae(Vs,Rn,-e),Io=Nt(...Gn(0))[0],A0=[[2,.85],[6.4,.95],[mt.slot,.57],[mt.crossing,.57],[Io,.6]];function k0(e){for(let o=1;o<A0.length;o++){const[t,s]=A0[o-1],[n,a]=A0[o];if(e<=n)return s+(a-s)*Math.max(0,(e-t)/(n-t))}return .6}function $s(e,o){const[t,s]=Nt(e,o);return t>=2&&t<Io&&Math.abs(s)<1.15?k0(t):void 0}function Bs(e,o){const[t,s]=Nt(e,o);return t>=2.2&&t<Io+.35&&Math.abs(s)<(t<=11.45?.78:.69)}function c1(e,o){const[t,s]=Nt(e,o);return t<25.6&&Math.abs(s)<2.3}function Hs(e,o){const[t,s]=Nt(e,o);return t>14&&t<25.7&&s>0&&s<2.25}function Os(e,o){const[t,s]=Nt(e,o);return s>0&&s<1.25&&(Math.abs(t-17.48)<.93&&s>.67||Math.abs(t-22.83)<.86&&s>.54)}function l1(e){const o=e.map(t=>t.length);return()=>e.forEach((t,s)=>{t.length=o[s]})}const s0={x:-170.47,z:63.99,turn:-45,soil:.6},H0=93.6,yo=H0-Go.end,nt=-.27,j0=-Go.across[0],z0=Go.risers.map(e=>H0-e),h0=71.7,C1=123;function So(e,o){return o<j0?nt*z0.filter(t=>e>t).length/z0.length:nt*J0((e-yo)/Go.end,0,1)}function Ys(e,o){const[t,s]=Nt(e,o);if(t>=h0&&t<=C1&&Math.abs(s)<=.95)return So(t,s);if(t>=94.6&&t<=96.6&&s>=-2&&s<-.95)return nt}function Xs(e,o){const[t,s]=Nt(e,o);return t>=64&&t<C1-.35&&Math.abs(s)<(t<71.7?.56:.61)||t>=94.85&&t<=96.35&&s>-1.76&&s<0}function $o(e,o){const[t,s]=qt(e,o);return{x:t,z:s}}const t0=ot(T0.center,T0.forward),_o=(e,o)=>ae(t0,e,o),In=(e,o)=>We(t0,e,o),{beds:Ks,openings:Zs,doorway:Bo,paving:Q0}=ss,O0=Q0.sections.slice(1).flatMap(([e,o,t],s)=>{const[n,a,r]=Q0.sections[s];return n<e?[{a:n,b:e,l:a,r:o,t:r,s:t}]:[]});function O1(e,o){if(o<96||o>120||e<-132||e>-116)return!1;const[t,s]=In(e,o),n=.23;if(t<-7.6||t>Q0.sections.at(-1)[0]-n)return!1;if(t<.35)return Math.abs(s)<T0.opening/2-n;const a=O0.find(u=>t<=u.b),r=(t-a.a)/(a.b-a.a);return s>a.l+(a.r-a.l)*r+n&&s<a.t+(a.s-a.t)*r-n}const _n=Zs.map(e=>{const[o,t]=e.facade,s=t[0]-o[0],n=t[1]-o[1],a=ot(o,[s,n]);return{...e,frame:a,mid:Math.hypot(s,n)*e.at}}),at=ot([...Ie.origin],[...Ie.along]),Je=Ie.end,N0=[0,10,18,20.78,22.212226,23.61,29.5,Je],ht=e=>-.88552083*Math.max(0,(e-29.5)/(Je-29.5)),a0=(e,o=0)=>ae(at,e,o+ht(e)),Ho=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(Ie.gate-Ie.ramp.end)/13.2];function Fe(e){const o=Math.max(1,N0.findIndex(t=>t>=e));return Ho[o-1]+(Ho[o]-Ho[o-1])*(e-N0[o-1])/(N0[o]-N0[o-1])}function Lo(e,o){const[t,s]=We(at,e,o);return[t,s-ht(t)]}function Qs(e,o){const[t,s]=Lo(e,o);if(Math.abs(t-22.212226)<.77&&s>=-2.1&&s<-1)return .6;if(t>=-1e-7&&t<=Je&&Math.abs(s)<=1)return Fe(t)}function Js(e,o){const[t,s]=Lo(e,o);if(!(t<-.5||t>Je||Math.abs(s)>1.5))return Math.abs(t-22.212226)<.77&&s<-.74?!0:t>=-1e-7&&Math.abs(s)<(t>Je-.45?.61:.77)}const ea=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,t,s])=>[[e,t],[o,t],[o,s],[e,s]].map(([n,a])=>ae(at,n,a)));function ta(e,o){const[t,s]=We(at,e,o);return t>11&&t<34.6&&s>-4.2&&s<5.4}const oa=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,t,s,n])=>{const[a,r]=a0(Number(o));return{id:"W2-"+e,label:String(n),photo:"IMG_"+e,x:a,z:r,yaw:Number(t),pitch:Number(s),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),na=[{s:11.45,c:-2.34,y:2.29,nx:-at.ax,nz:-at.az},{s:26.68,c:1.04,y:2.03,nx:-at.cx,nz:-at.cz}].map(({s:e,c:o,y:t,nx:s,nz:n})=>{const[a,r]=ae(at,e,o);return{x:a,y:t,z:r,nx:s,nz:n,w:.69,text:"CALLE EVA"}}),W0={x0:-186,x1:-117,z0:10,z1:126},sa={x0:-250,x1:-100,z0:-20,z1:140},aa=36.4552,ra=-5.05,[ia,ca]=_o(-1.45,0),[la,ua]=_o(12,.14),u1=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...oa,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...$o(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...$o(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...$o(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:ia,z:ca,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:la,z:ua,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function fa(e){if(!e)return null;const o=e.toUpperCase();return u1.find(t=>t.id===o)??null}const g0={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},ao={grain:.019,halo:.032,fringe:0,distort:.103},Y1={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function ha(){const e=new URLSearchParams(location.search),o=e.get("q"),t=e.get("t"),s=n=>{const a=e.get(n);return a?Number(a):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in g0?o:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:s("w"),h:s("h"),debug:e.get("debug")}}const L0=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function ro(){const e=new is(new Uint16Array(4),1,1,1);return e.format=M1,e.type=Ro,e.needsUpdate=!0,e}const Se={uTime:{value:0},uSunDir:{value:new Z(0,1,0)},uSunColor:{value:new be(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new be(.8,.6,.4)},uSkyZenith:{value:new be(.1,.2,.4)},uSkyMid:{value:new be(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new be(1,.5,.2)},uSkyGround:{value:new be(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:ro()},uProbeB:{value:ro()},uProbeC:{value:ro()},uProbeD:{value:ro()},uProbeOrigin:{value:new Z(0,0,0)},uProbeSize:{value:new Z(1,1,1)},uProbeOn:{value:0},uPcss:{value:new zt(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new zt(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new zt(0,0,-100,1))},uGroundBounce:{value:new be(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new zt(0,0,0,0))},uSkyWarm:{value:0}},A1=new jt;A1.setAttribute("position",new He([-1,-1,0,3,-1,0,-1,3,0],3));A1.setAttribute("uv",new He([0,0,2,0,0,2],2));const da="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",eo=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,pa=new cs(-1,1,1,-1,0,1),Ln=new k1,E1=new Ge(A1,void 0);E1.frustumCulled=!1;Ln.add(E1);function Lt(e,o,t={}){return new z1({vertexShader:da,fragmentShader:e,uniforms:o,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Ft(e,o,t){E1.material=o,e.setRenderTarget(t),e.render(Ln,pa)}function $t(e,o,t={}){return new zn(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:Ro,format:M1,minFilter:Z0,magFilter:Z0,depthBuffer:!1,generateMipmaps:!1,...t})}const va=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${eo}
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
}`,ma=`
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
}`;class ga{constructor(o,t){X(this,"rt");X(this,"tmp");X(this,"gtao");X(this,"blur");X(this,"frame",0);this.rt=$t(o,t,{type:r1}),this.tmp=$t(o,t,{type:r1}),this.gtao=Lt(va,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new _t},uProj:{value:new _t},uRes:{value:new tt(o,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Lt(ma,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new tt(1/o,1/t)},uProjInv:{value:new _t}})}resize(o,t){this.rt.setSize(o,t),this.tmp.setSize(o,t),this.gtao.uniforms.uRes.value.set(o,t),this.blur.uniforms.uTexel.value.set(1/o,1/t)}render(o,t,s,n){const a=this.gtao.uniforms;a.tDepth.value=s,a.tG.value=n,a.uProjInv.value.copy(t.projectionMatrixInverse),a.uProj.value.copy(t.projectionMatrix),a.uFrame.value=this.frame++%16,Ft(o,this.gtao,this.tmp);const r=this.blur.uniforms;r.tAO.value=this.tmp.texture,r.tDepth.value=s,r.uProjInv.value.copy(t.projectionMatrixInverse),Ft(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const wa=`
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
}`,xa=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class ba{constructor(o,t){X(this,"down",[]);X(this,"up",[]);X(this,"downMat");X(this,"upMat");X(this,"levels",5);this.downMat=Lt(wa,{tSrc:{value:null},uTexel:{value:new tt},uClamp:{value:40}}),this.upMat=Lt(xa,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new tt},uMix:{value:.9}}),this.build(o,t)}build(o,t){for(const s of[...this.down,...this.up])s.dispose();this.down=[],this.up=[];for(let s=0;s<this.levels;s++){const n=Math.pow(2,s+1);this.down.push($t(o/n,t/n)),this.up.push($t(o/n,t/n))}}resize(o,t){this.build(o,t)}get output(){return this.up[0].texture}render(o,t,s,n){let a=t,r=s,u=n;for(let f=0;f<this.levels;f++)this.downMat.uniforms.tSrc.value=a,this.downMat.uniforms.uTexel.value.set(1/r,1/u),Ft(o,this.downMat,this.down[f]),a=this.down[f].texture,r=this.down[f].width,u=this.down[f].height;let l=this.down[this.levels-1].texture,i=this.down[this.levels-1].width,c=this.down[this.levels-1].height;for(let f=this.levels-1;f>=0;f--)this.upMat.uniforms.tLow.value=l,this.upMat.uniforms.tHigh.value=this.down[f].texture,this.upMat.uniforms.uTexel.value.set(1/i,1/c),this.upMat.uniforms.uMix.value=f===this.levels-1?0:.85,Ft(o,this.upMat,this.up[f]),l=this.up[f].texture,i=this.up[f].width,c=this.up[f].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const ya=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${eo}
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
}`,Sa=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${eo}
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
}`,Ma=`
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
}`;class ka{constructor(o,t){X(this,"merged");X(this,"ldr");X(this,"fxaa");X(this,"merge");X(this,"comp");this.merged=$t(o,t,{generateMipmaps:!0,minFilter:ls}),this.ldr=$t(o,t,{type:r1}),this.fxaa=Lt(Ma,{tSrc:{value:null},uRes:{value:new tt(o,t)}}),this.merge=Lt(ya,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new tt(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new zt(0,0,0,0)},uGRes:{value:new tt(o,t)}}),this.comp=Lt(Sa,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new tt(o,t)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:ao.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:ao.halo},uFringe:{value:ao.fringe},uDistort:{value:ao.distort},uAutoExp:{value:1},uSunUV:{value:new Z},uSunCol:{value:new be},uFlare:{value:1},uGlare:{value:new Z},uWarm:Se.uSkyWarm})}resize(o,t){this.merged.setSize(o,t),this.ldr.setSize(o,t),this.comp.uniforms.uRes.value.set(o,t),this.fxaa.uniforms.uRes.value.set(o,t),this.merge.uniforms.uGRes.value.set(o,t)}setHaze(o,t,s,n){this.merge.uniforms.uHazeCol.value.set(o,t,s,n)}mergeInputs(o,t,s,n,a,r,u,l,i){const c=this.merge.uniforms;c.tDepth.value=u??null,l&&(c.uNear.value=l.near,c.uFar.value=l.far),i&&c.uShaftRes.value.copy(i),c.tColor.value=t,c.tG.value=s,c.tAO.value=n,c.tShaft.value=a,c.tSSR.value=r,c.uAO.value=n?1:0,c.uShaft.value=a?1:0,c.uSSR.value=r?1:0,Ft(o,this.merge,this.merged)}finish(o,t,s,n,a){const r=this.comp.uniforms;r.uSunUV.value.copy(a.sunUV),r.uSunCol.value.copy(a.sunCol),r.uFlare.value=a.flare,a.glare?r.uGlare.value.copy(a.glare):r.uGlare.value.set(0,0,0),r.tHdr.value=t,r.tBloom.value=s,r.tExp.value=n,r.tG.value=a.gbuf,r.uEV.value=a.ev,r.uBodycam.value=a.bodycam,r.uSharp.value=a.sharp,r.uGrain.value=a.grain,r.uTime.value=a.time,r.uTone.value=a.tone,r.uAutoExp.value=a.auto?1:0,Ft(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Ft(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const za=`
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
}`;class Pa{constructor(){X(this,"a",$t(1,1));X(this,"b",$t(1,1));X(this,"mat");X(this,"first",1);this.mat=Lt(za,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new tt(1,1)}})}get texture(){return this.a.texture}render(o,t,s,n,a,r){const u=this.mat.uniforms;u.tColor.value=t,u.tG.value=r,u.tPrev.value=this.a.texture,u.uDt.value=Math.min(a,.1),u.uFirst.value=this.first,u.uSize.value.set(s,n),this.first=0,Ft(o,this.mat,this.b);const l=this.a;this.a=this.b,this.b=l}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const Oe={segments:24,rectangles:8,mats:4,air:4};function E0(e,o,t){if(o>t)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${t}`)}function b0(e){return{value:Array.from({length:e},()=>new zt(0,0,0,0))}}function io(e,o){const t=new Map;for(const s of e){if(!s.id||t.has(s.id))throw Error(`Invalid or duplicate ${o} ID: ${s.id}`);t.set(s.id,s)}return t}function Da(e){const o=io(e,"section"),t=new Map;let s=0,n=0,a=0;for(const w of o.values()){t.set(w.id,io(w.lanes,w.id+" lane")),io(w.rectangles,w.id+" rectangle"),io(w.mats,w.id+" mat");for(const x of w.lanes){if(x.pts.length<2)throw Error(`Empty lane ${w.id}/${x.id}`);s+=x.pts.length-1}n+=w.rectangles.length,a+=w.mats.length}E0("lane segments",s,Oe.segments),E0("rectangles",n,Oe.rectangles),E0("mats",a,Oe.mats);const r=b0(Oe.segments),u=b0(Oe.segments),l=b0(Oe.rectangles),i=b0(Oe.rectangles),c=b0(Oe.rectangles),f=b0(Oe.mats),h={value:new zt(0,0,0,0)};let g=0,p=0,d=0;for(const w of o.values()){const x=t.get(w.id);for(const m of[...x.keys()].sort()){const y=x.get(m);let M=0;for(let b=1;b<y.pts.length;b++){const[z,D]=y.pts[b-1],[W,j]=y.pts[b],U=Math.hypot(W-z,j-D);if(!(U>0&&Number.isFinite(U)&&y.hw>0))throw Error(`Invalid segment ${w.id}/${m}/${b-1}`);r.value[g].set(z,D,W,j),u.value[g++].set(y.hw,y.front,M,y.kind),M+=U}}for(const m of w.rectangles)l.value[p].set(m.f.ox,m.f.oz,m.f.ax,m.f.az),i.value[p].set(m.a0,m.a1,m.c0,m.c1),c.value[p++].set(m.kind,m.y,0,0);for(const m of w.mats)f.value[d].set(m.x,m.z,m.along,m.angle),h.value.setComponent(d++,m.across)}function v(w,x,m){var M,b;const y=(b=(M=t.get(w))==null?void 0:M.get(x))==null?void 0:b.pts;if(!(y!=null&&y[m])||!y[m+1])throw Error(`Missing paving axis ${w}/${x}/${m}`);return{value:new zt(...y[m],...y[m+1])}}return{segment:v,uniforms:{uLaneA:r,uLaneB:u,uRectA:l,uRectB:i,uRectC:c,uMatA:f,uMatAcross:h}}}const Ta=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${Oe.air}]; uniform vec4 uAirB[${Oe.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${eo}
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
  for (int i = 0; i < ${Oe.air}; i++) {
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
  for (int i = 0; i < ${Oe.air}; i++) {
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
}`;class Ca{constructor(o,t,s,n){X(this,"rt");X(this,"mat");X(this,"frame",0);X(this,"invVP",new _t);E0("shaft air boxes",n.length,Oe.air),this.rt=$t(o,t);const a=Array.from({length:Oe.air},()=>new zt),r=Array.from({length:Oe.air},()=>new zt);n.forEach((u,l)=>{a[l].set(u.cx,u.cz,u.halfLen,u.halfWidth),r[l].set(u.ax,u.az,u.density,u.height)}),this.mat=Lt(Ta,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new _t},uCam:{value:new Z},uSunDir:{value:new Z},uSunColor:{value:new be},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:a},uAirB:{value:r}},{STEPS:String(s)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,t){this.rt.setSize(o,t)}render(o,t,s,n,a,r){const u=n.shadow.map;if(!u)return!1;const l=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),l.tDepth.value=s,l.tShadow.value=u.texture,l.uShadowMat.value.copy(n.shadow.matrix),l.uCam.value.copy(t.position),l.uSunDir.value.copy(n.position).sub(n.target.position).normalize(),l.uSunColor.value.copy(a),l.uFrame.value=this.frame++%32,l.uTime.value=performance.now()/1e3,l.uNear.value=t.near,l.uFar.value=t.far,l.uGain.value=r,l.uBias.value=Math.abs(n.shadow.bias)*1.5+2e-4,Ft(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const Aa=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${eo}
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
}`;class Ea{constructor(o,t,s){X(this,"rt");X(this,"mat");X(this,"frame",0);this.rt=$t(o,t),this.mat=Lt(Aa,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new _t},uProjInv:{value:new _t},uFrame:{value:0}},{SSR_STEPS:String(s)})}resize(o,t){this.rt.setSize(o,t)}render(o,t,s,n,a){const r=this.mat.uniforms;r.tColor.value=s,r.tDepth.value=n,r.tG.value=a,r.uProj.value.copy(t.projectionMatrix),r.uProjInv.value.copy(t.projectionMatrixInverse),r.uFrame.value=this.frame++%16,Ft(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const qa=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class Ra{constructor(o,t){X(this,"renderer");X(this,"sceneRT");X(this,"width",2);X(this,"height",2);X(this,"preset",g0.balanced);X(this,"caps");X(this,"ao",null);X(this,"shafts",null);X(this,"ssr",null);X(this,"bloom");X(this,"exposure",new Pa);X(this,"comp");X(this,"debugMat",Lt(qa,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));X(this,"airs",[]);X(this,"sun",null);X(this,"sunColor",new be(1,1,1));X(this,"shaftGain",1);X(this,"flare",1);X(this,"glareWorld",null);X(this,"glareAmt",0);X(this,"glareV",new Z);X(this,"hazeDensity",.03);X(this,"hazeScale",1.1);X(this,"preRender",[]);X(this,"debug",null);X(this,"fixedExposure",null);X(this,"viewEV",0);X(this,"sunUV",new Z);X(this,"sunTmp",new Z);X(this,"camera",null);X(this,"shaftResV",new tt(1,1));this.settings=t;const s=new us({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=s,s.toneMapping=fs,s.outputColorSpace=hs,s.shadowMap.enabled=!0,s.shadowMap.type=ds,s.shadowMap.autoUpdate=!1,s.autoClear=!0,s.setClearColor(0,1);const n=s.getContext(),a=typeof WebGL2RenderingContext<"u"&&n instanceof WebGL2RenderingContext;this.caps={webgl2:a,halfFloat:!!n.getExtension("EXT_color_buffer_half_float")||!!n.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:a?n.getParameter(n.MAX_SAMPLES):0}}setMergeHaze(){const o=Se.uSkyWarm.value,t=this.hazeScale;this.comp.setHaze(this.sunColor.r*t,this.sunColor.g*t*.8,this.sunColor.b*t*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,t,s,n=1){let a=o*s,r=t*s;const u=this.preset.maxPixels,l=Math.min(1,Math.sqrt(u/(a*r)))*n;a=Math.max(2,Math.round(a*l)),r=Math.max(2,Math.round(r*l)),!(a===this.width&&r===this.height&&this.sceneRT)&&(this.width=a,this.height=r,this.renderer.setPixelRatio(1),this.renderer.setSize(a,r,!1),this.build())}build(){var i,c,f,h;const o=this.width,t=this.height,s=this.preset,n=Math.min(s.msaa,this.caps.maxSamples);this.caps.msaa=n,(i=this.sceneRT)==null||i.dispose();const a=new ps(o,t);a.type=vs,this.sceneRT=new zn(o,t,{type:Ro,format:M1,count:2,samples:n,minFilter:Z0,magFilter:Z0,depthBuffer:!0,depthTexture:a,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const r=g=>[Math.max(2,Math.round(o*g)),Math.max(2,Math.round(t*g))];if((c=this.ao)==null||c.dispose(),this.ao=null,s.gtao!=="off"){const[g,p]=r(s.gtao==="half"?.5:1);this.ao=new ga(g,p)}(f=this.shafts)==null||f.dispose();const[u,l]=r(s.rayScale);if(this.shafts=new Ca(u,l,s.steps,this.airs),(h=this.ssr)==null||h.dispose(),this.ssr=null,s.ssr!=="off"){const[g,p]=r(s.ssr==="half"?.5:1);this.ssr=new Ea(g,p,s.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,t):this.bloom=new ba(o,t),this.comp?this.comp.resize(o,t):this.comp=new ka(o,t),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,t,s){const n=this.renderer,a=this.settings();for(const h of this.preRender)h(n,o,t);this.camera=t,Se.uExpTex.value=this.exposure.texture,n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,t);const r=this.sceneRT.depthTexture,u=this.sceneRT.textures[0],l=this.sceneRT.textures[1];let i=null;this.ao&&a.ao&&(this.ao.render(n,t,r,l),i=this.ao.rt.texture);let c=null;this.shafts&&a.shafts&&this.sun&&this.shafts.render(n,t,r,this.sun,this.sunColor,this.shaftGain)&&(c=this.shafts.rt.texture);let f=null;this.ssr&&a.reflections&&(this.ssr.render(n,t,u,r,l),f=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,u,l,i,c,f,r,t,this.shaftRes()),this.finishFrom(this.comp.merged.texture,s,a),n.setRenderTarget(null)}finishFrom(o,t,s){const n=this.renderer;if(this.bloom.render(n,o,this.width,this.height),this.exposure.render(n,this.comp.merged.texture,this.width,this.height,t.dt,this.sceneRT.textures[1]),this.debug){const a=this.debugMat.uniforms;let r=o;a.uMode.value=0,this.debug==="ao"&&this.ao?(r=this.ao.rt.texture,a.uMode.value=0):this.debug==="shafts"&&this.shafts?(r=this.shafts.rt.texture,a.uMode.value=2,a.uScale.value=1):this.debug==="g"?(r=this.sceneRT.textures[1],a.uMode.value=2,a.uScale.value=1):this.debug==="depth"?(r=this.sceneRT.depthTexture,a.uMode.value=1):this.debug==="ssr"&&this.ssr?(r=this.ssr.rt.texture,a.uMode.value=2):this.debug==="bloom"?(r=this.bloom.output,a.uMode.value=2,a.uScale.value=1):this.debug==="hdr"&&(r=this.sceneRT.textures[0],a.uMode.value=2,a.uScale.value=.3),a.tSrc.value=r,Ft(n,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const a=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),r=a.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new Z(0,0,-1).applyQuaternion(this.camera.quaternion).dot(a)>0&&Math.abs(r.x)<.98&&Math.abs(r.y)<.98&&this.sunUV.set(r.x*.5+.5,r.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const a=this.glareWorld.clone().project(this.camera),r=this.glareWorld.clone().sub(this.camera.position),u=new Z(0,0,-1).applyQuaternion(this.camera.quaternion);r.dot(u)>0&&Math.abs(a.x)<.95&&Math.abs(a.y)<.95&&this.glareV.set(a.x*.5+.5,a.y*.5+.5,this.glareAmt)}this.comp.finish(n,o,this.bloom.output,this.exposure.texture,{glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:s.exposure+this.viewEV,bodycam:s.bodycam,sharp:s.sharpness,grain:s.grain?.019:0,time:t.time,tone:s.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,t){const s=this.renderer,n=this.settings();for(const f of this.preRender)f(s,o,t);s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,t);const a=this.sceneRT.depthTexture,r=this.sceneRT.textures[0],u=this.sceneRT.textures[1];let l=null;this.ao&&n.ao&&(this.ao.render(s,t,a,u),l=this.ao.rt.texture);let i=null;this.shafts&&n.shafts&&this.sun&&this.shafts.render(s,t,a,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let c=null;return this.ssr&&n.reflections&&(this.ssr.render(s,t,r,a,u),c=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,r,u,l,i,c,a,t,this.shaftRes()),this.comp.merged.texture}}const Ut=Math.PI/180;function Ga(e,o,t){const n=e.getTime()/864e5+24405875e-1-2451545,a=(280.46+.9856474*n)%360,r=(357.528+.9856003*n)%360*Ut,u=(a+1.915*Math.sin(r)+.02*Math.sin(2*r))*Ut,l=(23.439-4e-7*n)*Ut,i=Math.asin(Math.sin(l)*Math.sin(u)),c=Math.atan2(Math.cos(l)*Math.sin(u),Math.cos(u)),h=((280.46061837+360.98564736629*n)%360+t)*Ut-c,g=o*Ut,p=Math.sin(g)*Math.sin(i)+Math.cos(g)*Math.cos(i)*Math.cos(h),d=Math.asin(p),v=Math.atan2(Math.sin(h),Math.cos(h)*Math.sin(g)-Math.tan(i)*Math.cos(g))+Math.PI;return{elevation:d/Ut,azimuth:(v/Ut%360+360)%360}}function Ia(e){const o=e.elevation*Ut,t=e.azimuth*Ut;return[Math.sin(t)*Math.cos(o),Math.sin(o),-Math.cos(t)*Math.cos(o)]}function _a(e){const o=Math.max(e,1.5),t=1/(Math.sin(o*Ut)+.15*Math.pow(o+3.885,-1.253)),n=[.115,.17,.27].map(r=>Math.exp(-r*t)),a=Math.max(...n);return[n[0]/a,n[1]/a,n[2]/a]}const La={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},P0={el:NaN,az:NaN},r0={el:NaN,az:NaN};function X1(e){const o=La[e],t=Ga(new Date(o.when),aa,ra);o.el!==void 0&&o.az!==void 0&&(t.elevation=o.el,t.azimuth=o.az),e==="golden"&&Number.isFinite(r0.el)&&Number.isFinite(r0.az)&&(t.elevation=r0.el,t.azimuth=r0.az),Number.isFinite(P0.el)&&(t.elevation=P0.el),Number.isFinite(P0.az)&&(t.azimuth=P0.az);const s=Ia(t),n=new Z(s[0],s[1],s[2]).normalize(),a=_a(e==="golden"?Math.min(t.elevation,Se.uSkyWarm.value>0?5.5:8.5):t.elevation),r=new be(a[0],a[1],a[2]);return Se.uSunDir.value.copy(n),Se.uSunColor.value.copy(r),Se.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),Se.uSkyHorizon.value.setRGB(...o.horizon),Se.uSkyMid.value.setRGB(...o.mid),Se.uSkyZenith.value.setRGB(...o.zenith),Se.uSkyGlow.value.setRGB(...o.glow),Se.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:t,dir:n,colour:r}}const Fa=`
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
}`,ja=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,K1=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${Fa}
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
}`;function Z1(e,o){const t={};e?t.MRT="1":t.ENVCOOL="1",o&&(t.DISC="1",t.MOUNTAINS="1");const s=e?K1:K1.replace("layout(location = 1) out highp vec4 gNormal;","");return new z1({vertexShader:ja,fragmentShader:s,defines:t,uniforms:{uSunDir:Se.uSunDir,uSunColor:Se.uSunColor,uSkyHorizon:Se.uSkyHorizon,uSkyMid:Se.uSkyMid,uSkyGain:e?Se.uSkyGain:{value:1},uExpTex:Se.uExpTex,uSkyZenith:Se.uSkyZenith,uSkyGlow:Se.uSkyGlow,uSkyGround:Se.uSkyGround,uSkyWarm:Se.uSkyWarm,uDisc:{value:60}},side:xs,depthWrite:!1,depthTest:!1,toneMapped:!1})}class Na{constructor(o){X(this,"dome");X(this,"cubeRT");X(this,"cubeCam");X(this,"capScene",new k1);X(this,"pmrem");X(this,"envRT",null);this.renderer=o;const t=new P1(1,3);this.dome=new Ge(t,Z1(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const s=new Ge(t,Z1(!1,!1));s.frustumCulled=!1,this.capScene.add(s),this.cubeRT=new ms(128,{type:Ro,generateMipmaps:!1}),this.cubeCam=new gs(.1,10,this.cubeRT),this.pmrem=new ws(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,o.environment=t.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}function Wa(){const e=N1.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
float getShadowOrig(`;N1.shadowmap_pars_fragment=e.replace("float getShadow(",o)}function Ua(e,o,t,s){const n=s??W0,a=s??sa,r=new Z((n.x0+n.x1)/2,2,(n.z0+n.z1)/2);e.target.position.copy(r),e.target.updateMatrixWorld();const u=r.clone().addScaledVector(o,200);e.position.copy(u),e.updateMatrixWorld();const l=e.shadow.camera;l.position.copy(u),l.lookAt(r),l.updateMatrixWorld(!0);const i=l.matrixWorldInverse.copy(l.matrixWorld).invert(),c=[n.x0-3,n.x1+3],f=[n.z0-3,n.z1+3];let h=1/0,g=-1/0,p=1/0,d=-1/0;const v=new Z;for(const j of c)for(const U of f)for(const Y of[s?-4:-.5,8])v.set(j,Y,U).applyMatrix4(i),h=Math.min(h,v.x),g=Math.max(g,v.x),p=Math.min(p,v.y),d=Math.max(d,v.y);let w=1/0,x=-1/0;for(const j of[a.x0,a.x1])for(const U of[a.z0,a.z1])for(const Y of[s?-4:-1,14])v.set(j,Y,U).applyMatrix4(i),w=Math.min(w,-v.z),x=Math.max(x,-v.z);l.left=h,l.right=g,l.bottom=p,l.top=d,l.near=Math.max(.5,w-5),l.far=x+5,l.updateProjectionMatrix();const m=g-h,y=d-p,M=t/Math.max(m,y),b=Math.min(t,Math.max(256,Math.ceil(m*M/64)*64)),z=Math.min(t,Math.max(256,Math.ceil(y*M/64)*64));e.shadow.mapSize.set(b,z),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const D=l.far-l.near,W=Math.max(m,y)/t;return e.shadow.bias=-.05/D,e.shadow.normalBias=W*2.6,e.shadow.radius=1,Se.uPcss.value.set(D,W,2*Math.tan(.265*Math.PI/180),14),{range:D,texelM:W}}const Q1="villacana-pilot-settings-v2";class J1{constructor(o={}){X(this,"value");X(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem(Q1)??"{}")}catch{}this.value={...Y1,...t,...o},this.value.quality in g0||(this.value.quality=Y1.quality)}set(o,t){if(this.value[o]!==t){this.value[o]=t;try{localStorage.setItem(Q1,JSON.stringify(this.value))}catch{}for(const s of this.listeners)s(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}const Va=`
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
`,$a=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,Ba=`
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
`;function Le(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},t=e.physical?new bs({...o,clearcoat:1}):new ys(o);return t.shadowSide=Zt,t.onBeforeCompile=s=>{if(s.uniforms.uTime=Se.uTime,s.uniforms.uWind=Se.uWind,s.uniforms.uSunDir=Se.uSunDir,s.uniforms.uSunColor=Se.uSunColor,s.uniforms.uBounce=Se.uBounce,s.uniforms.uProbeOn=Se.uProbeOn,s.uniforms.uProbeA=Se.uProbeA,s.uniforms.uProbeB=Se.uProbeB,s.uniforms.uProbeC=Se.uProbeC,s.uniforms.uProbeD=Se.uProbeD,s.uniforms.uProbeOrigin=Se.uProbeOrigin,s.uniforms.uProbeSize=Se.uProbeSize,s.uniforms.uPcss=Se.uPcss,s.uniforms.uFlash=Se.uFlash,s.uniforms.uCoverA=Se.uCoverA,s.uniforms.uCoverB=Se.uCoverB,s.uniforms.uGroundBounce=Se.uGroundBounce,s.uniforms.uSkyWarm=Se.uSkyWarm,e.uniforms)for(const a of Object.keys(e.uniforms))s.uniforms[a]=e.uniforms[a];s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${$a}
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
${Va}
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
      #endif`),n=n.replace("#include <lights_fragment_maps>",Ba),n=n.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${e.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${e.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),n=n.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),s.fragmentShader=n},t.customProgramCacheKey=()=>e.key,t}async function Ha(){const{scene:e}=await new as().loadAsync(Ss("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(s0.x,s0.soil-.012,s0.z),e.rotation.y=s0.turn*Math.PI/180,e.traverse(o=>{var n;if(!(o instanceof Ge))return;const t=o.material,s=t.name==="banana-leaf";o.material=Le({key:t.name,params:{side:Zt,map:t.map,alphaTest:t.alphaTest},translucency:s,alphaTest:t.alphaTest,uniforms:{uAtlas:{value:t.map},uGlow:{value:t.emissiveMap??t.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(n=t.normalMap)==null||n.dispose(),o.material.addEventListener("dispose",()=>{var a;return(a=t.emissiveMap)==null?void 0:a.dispose()}),t.dispose()}),e}class qe{constructor(){X(this,"pos",[]);X(this,"nor",[]);X(this,"uv",[]);X(this,"idx",[]);X(this,"seeds",[]);X(this,"seed",0);X(this,"extra",{});X(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,t){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*t).fill(0),this.extraSize[o]=t)}vertex(o,t,s,n,a){const r=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(s,n),this.seeds.push(this.seed);for(const u of Object.keys(this.extra)){const l=this.extraSize[u],i=a&&a[u]?a[u]:new Array(l).fill(0);for(let c=0;c<l;c++)this.extra[u].push(i[c])}return r}tri(o,t,s){this.idx.push(o,t,s)}quad(o,t,s,n,a=0,r=0,u){const l=en(o,t,n),i=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),c=Math.hypot(n[0]-o[0],n[1]-o[1],n[2]-o[2]),f=this.vertex(o,l,a,r,u),h=this.vertex(t,l,a+i,r,u),g=this.vertex(s,l,a+i,r+c,u),p=this.vertex(n,l,a,r+c,u);this.tri(f,h,g),this.tri(f,g,p)}quadUV(o,t,s,n,a,r,u,l){const i=en(o,t,n),c=this.vertex(o,i,a[0],a[1]),f=this.vertex(t,i,r[0],r[1]),h=this.vertex(s,i,u[0],u[1]),g=this.vertex(n,i,l[0],l[1]);this.tri(c,f,h),this.tri(c,h,g)}box(o,t,s,n,a,r){this.quad([o,t,r],[n,t,r],[n,a,r],[o,a,r],o,t),this.quad([n,t,s],[o,t,s],[o,a,s],[n,a,s],-n,t),this.quad([n,t,r],[n,t,s],[n,a,s],[n,a,r],r,t),this.quad([o,t,s],[o,t,r],[o,a,r],[o,a,s],-s,t),this.quad([o,a,r],[n,a,r],[n,a,s],[o,a,s],o,-r),this.quad([o,t,s],[n,t,s],[n,t,r],[o,t,r],o,s)}obox(o,t,s,n,a,r,u,l){const i=-n,c=s,f=a/2,h=r/2,g=(m,y)=>[o+s*m+i*y,t+n*m+c*y],p=g(-f,-h),d=g(f,-h),v=g(f,h),w=g(-f,h),x=(m,y)=>this.quad([m[0],u,m[1]],[y[0],u,y[1]],[y[0],l,y[1]],[m[0],l,m[1]],0,u);x(d,p),x(v,d),x(w,v),x(p,w),this.quad([p[0],l,p[1]],[w[0],l,w[1]],[v[0],l,v[1]],[d[0],l,d[1]],0,0)}horizontal(o,t,s=!0,n,a=[]){const r=[...o];for(const h of a)r.push(...h);const u=o.map(h=>new tt(h[0],h[1])),l=a.map(h=>h.map(g=>new tt(g[0],g[1]))),i=D1.triangulateShape(u,l),c=s?[0,1,0]:[0,-1,0],f=this.vertexCount;for(const h of r){const g=n?n(h[0],h[1]):[h[0],h[1]];this.vertex([h[0],t,h[1]],c,g[0],g[1])}for(const h of i){const g=r[h[0]],p=r[h[1]],d=r[h[2]];(p[0]-g[0])*(d[1]-g[1])-(p[1]-g[1])*(d[0]-g[0])<0===s?this.tri(f+h[0],f+h[1],f+h[2]):this.tri(f+h[0],f+h[2],f+h[1])}}merge(o){const t=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const s of o.idx)this.idx.push(s+t)}build(){const o=new jt;o.setAttribute("position",new He(this.pos,3)),o.setAttribute("normal",new He(this.nor,3)),o.setAttribute("uv",new He(this.uv,2)),o.setAttribute("aSeed",new He(this.seeds,1));for(const t of Object.keys(this.extra))o.setAttribute(t,new He(this.extra[t],this.extraSize[t]));return o.setIndex(this.vertexCount>65535?new Pn(this.idx,1):new Dn(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function en(e,o,t){const s=o[0]-e[0],n=o[1]-e[1],a=o[2]-e[2],r=t[0]-e[0],u=t[1]-e[1],l=t[2]-e[2];let i=n*l-a*u,c=a*r-s*l,f=s*u-n*r;const h=Math.hypot(i,c,f)||1;return i/=h,c/=h,f/=h,[i,c,f]}function At(e,o,t,s){const n=o.map(([a,r,u])=>[a,s??r-t,u]);if(n.some((a,r)=>!(a[1]<o[r][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(n[3],n[2],n[1],n[0]);for(let a=0;a<4;a++){const r=(a+1)%4;e.quad(n[a],n[r],o[r],o[a])}}function Po(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const t=o.length-1;for(let f=1;f<=t;f++){const h=o[f-1],g=o[f];for(let p=0;p<4;p++){const d=(p+1)%4;e.quad(h[p],h[d],g[d],g[p])}}const[s,n,a,r]=o[0];e.quad(r,a,n,s);const[u,l,i,c]=o[t];e.quad(u,l,i,c)}function tn(e,o){Po(e,o.map(({left:t,right:s,base:n,top:a})=>{if(!(a>n)||t[0]===s[0]&&t[1]===s[1])throw Error("Wall needs positive height and width");return[[t[0],n,t[1]],[t[0],a,t[1]],[s[0],a,s[1]],[s[0],n,s[1]]]}))}function f1(e,o,t,s,n,a=[]){if(!(s>t))throw Error("Wall needs positive thickness");const r=[n,...a].map((f,h)=>{const g=f[0],p=f.at(-1);p&&g[0]===p[0]&&g[1]===p[1]&&(f=f.slice(0,-1));const d=bo(f);if(!d)throw Error("Empty wall contour");return d>0==(h===0)?f:[...f].reverse()}),u=([f,h],g)=>{const[p,d]=ae(o,f,g);return[p,h,d]},l=r.map(f=>f.map(([h,g])=>new tt(h,g))),i=D1.triangulateShape(l[0],l.slice(1)),c=r.flat();for(const f of[-1,1]){const h=e.vertexCount,g=[o.cx*f,0,o.cz*f];for(const p of c)e.vertex(u(p,f<0?t:s),g,...p);for(const[p,d,v]of i)f>0?e.tri(h+p,h+d,h+v):e.tri(h+p,h+v,h+d)}for(const f of r)f.forEach((h,g)=>{const p=f[(g+1)%f.length];e.quad(u(h,t),u(p,t),u(p,s),u(h,s))})}function Oa(e,o){const t=new Rt;t.name="E1";const s=new Map;function n(d){return s.has(d)||s.set(d,new qe),s.get(d)}function a(d,v,w){const[x,m]=qt(d,v);return[x,w,m]}function r(d,v,w,x,m,y,M,b=M){At(n(d),[a(v,x,M),a(v,m,M),a(w,m,b),a(w,x,b)],0,y)}const u=nt-.04,l=n(o),i=[a(h0,-6,0),a(h0,3,0),a(130,3,0),a(130,-6,0)],c=[a(h0+.5,-5,u),a(h0+.5,2,u),a(128,2,u),a(128,-5,u)];for(let d=0;d<4;d++){const v=(d+1)%4;l.quad(i[d],i[v],c[v],c[d])}l.quad(c[0],c[1],c[2],c[3]),r(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const f=e.terracotta;r(f,h0,yo,-.95,.95,-.4,0),r(f,yo,H0,j0,.95,-.4,0,nt);for(const[d,v]of[yo,z0[1],z0[0]].entries()){const w=[z0[1],z0[0],H0][d],x=So((v+w)/2,-.4);r(e.stucco,v,w,-.95,j0,-.4,x-.032);const m=d===2?w:w-.085;r(f,v,m,-.95,j0,x-.032,x),m<w&&r(e.coping,m,w,-.95,j0,x-.032,x)}r(f,H0,96.6,-.95,.95,-.4,nt),r(f,94.6,96.6,-2,-.95,-.4,nt),r(f,96.6,128,-.95,.95,-.4,nt),r(e.lawnLime,96.6,110.75,-4.8,-.95,-.4,nt);const h=Wo.gardenWall;r(e.stucco,...u0(h.s),-4.76,-4.54,-.4,nt+h.heightStart,nt+h.heightEnd),r(e.stucco,...u0(h.s),-4.23,-4.07,-.4,nt+.15,nt+.38),r(e.stucco,h0,78.2,1.25,1.45,-.4,1.85),r(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+So(93,.6));for(const d of kn.planters){const[v,w]=d.s;if(v<71||w>C1)continue;const[x,m]=[...d.o].sort((M,b)=>M-b),y=M=>So(M,x)+d.height;r(e.stucco,v,w,x,m,-.4,y(v),y(w)),d.coping==="brick"&&r(e.terracotta,v,w,x-.015,m+.015,y(v),y(v)+.038)}const g=Wo.seatPillar;r(e.stucco,...u0(g.s),-1.8,-.95,-.4,nt+g.seatHeight),r(e.stucco,...u0(g.s),-1.8,-1.37,nt+g.seatHeight,nt+g.pillarHeight),r(e.stucco,118.56,119.29,-1.8,-1.37,nt+g.pillarHeight,nt+g.crestHeight);const p=Wo.brickSteps;for(let d=0;d<p.risers;d++){const v=-.95-d*.28,w=nt+p.totalRise*(d+1)/p.risers;r(e.stucco,...u0(p.s),v-.28,v,-.4,w-.036),r(e.terracotta,...u0(p.s),v-.28,v+.015,w-.036,w)}r(e.terracotta,...u0(p.s),-2.18,-1.79,-.4,nt+p.totalRise);for(const[d,v]of s){const w=new Ge(v.build(),d);w.receiveShadow=!0,w.castShadow=d!==o,w.name="E1-"+d.name,t.add(w)}return t}function u0(e){return[e[0],e[1]]}function Ya(){const e=new C0([[-85,-85],[-85,85],[85,85],[85,-85]].map(([o,t])=>new tt(o,t)));return e.holes.push(new Ms([[71.7,-6],[130,-6],[130,3],[71.7,3]].map(([o,t])=>{const[s,n]=qt(o,t);return new tt(s+160,50-n)}))),new ks(e).rotateX(-Math.PI/2)}function $e(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let t=o;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function d0(e){let o=2166136261;for(let t=0;t<e.length;t++)o^=e.charCodeAt(t),o=Math.imul(o,16777619);return o>>>0}function A(e,o,t){return o+(t-o)*e()}const Fn=()=>Le({key:"eva-pressed-clay",surface:Ws+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${ge(Ie.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${ge(Ie.face.porch)};
  bool tread=face==${ge(Ie.face.tread)};
  float approach=smoothstep(${ge(Ie.blendStart)},${ge(Ie.end)},uv.x);
  float pitch=(porch||tread)?${ge(Ie.porch.pitch)}:${ge(Ie.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${ge(Ie.porch.halfJoint)}:mix(${ge(Ie.clay.halfJoint)},${ge(Ie.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${ge(Ie.clay.halfBand)} && abs(uv.y)<=1.){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),jn=()=>Le({key:"eva-lime",surface:`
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
}`}),Nn=()=>Le({key:"eva-earth",surface:`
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
}`}),Do=ot(qt(0,0),[22.77,45.73]),Oo=(e,o=0)=>ae(Do,e,-o);function o0(e,o){const[t,s]=We(Do,e,o);return[t,-s]}const n0=e=>.85-.04*J0((e-2)/42,0,1),Kt=[1.35,2.8],R0=Kt[0]-.38,To=e=>{const o=J0((1.56-e)/.56,0,1);return Kt[0]-(Kt[0]-R0)*o*o},Wn=(e,o)=>Fe(e)-.39*J0((o-1)/4.3,0,1);function Xa(e,o){const[t,s]=o0(e,o);if(!(t<-2||t>53||s<-2.4||s>10.5)){if(t>44){const[n,a]=Lo(e,o);if(n>=To(a)&&n<=Kt[1]&&a>=1&&a<=5.3)return Wn(n,a);if(n<=0&&Math.abs(a)<=1)return n0(t)}if(s<=1.85||Nt(e,o)[0]<=2&&t<2)return n0(t)}}function Ka(e,o){const[t,s]=o0(e,o);if(t<-1.45||t>53||s<-1.83||s>10.5)return!1;if(t<47.75&&s<1.72)return!0;if(t<2){const[r,u]=Nt(e,o);return r<2.35&&Math.abs(u)<.77}if(t<44)return!1;const[n,a]=Lo(e,o);return n<=.05&&Math.abs(a)<.76||n>To(a)+.2&&n<Kt[1]-.2&&a>.65&&a<5.05}function Za(e){const o=new Rt;o.name="D2";const t=Le({key:"dali-asphalt",surface:`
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
}`}),s=new Map;function n(x){return s.has(x)||s.set(x,new qe),s.get(x)}function a(x,m,y=n0(x)){const[M,b]=Oo(x,m);return[M,y,b]}const r=[[-70,2],[-2,2],[...o0(...qt(2,-1.03))],[...o0(...qt(2,1.03))],[2,6.49],[44,6.49],[...o0(...a0(0,-1))],[...o0(...a0(0,1))],[...o0(...a0(0,3.6))],[51,2],[105,2]];for(let x=1;x<r.length;x++){const[m,y]=r[x-1],[M,b]=r[x];n(t).quadUV(a(m,-2.4),a(M,-2.4),a(M,b),a(m,y),[m,-2.4],[M,-2.4],[M,b],[m,y]),n(e.stucco).quad(a(m,y),a(M,b),a(M,b,0),a(m,y,0))}function u(x,m,y,M,b,z,D){const[W,j]=Oo((m+y)/2,(M+b)/2);n(x).obox(W,j,Do.ax,Do.az,y-m,b-M,z,D)}for(let x=-70;x<105;x++){const m=n0(x);u(e.painted,x,x+1,-2.46,-2.19,0,m+.12),u(e.stucco,x,x+1,-2.65,-2.4,m+.1,m+.42),u(e.foliageCore,x,x+1,-3.8,-2.36+.035*Math.sin(x*2),m+.4,m+1.96+.05*Math.sin(x))}const l=$e(2269),i=new Tn(new P1(1,1),e.foliageCore,352),c=new zs;for(let x=0;x<16;x++){const m=-64+x*11+l()*3,y=6+l()*5;u(e.bark,m-.17,m+.17,-5.78,-5.44,0,y);for(let M=0;M<22;M++){const b=M*2.4,[z,D]=Oo(m+Math.min(2.4,M*.23)*Math.sin(b),-5.6+Math.min(2.4,M*.23)*Math.cos(b));c.position.set(z,y-1.6+l()*3.6,D),c.scale.set(1.1+l(),1.35+l()*1.7,1.1+l()),c.rotation.set(.22*l(),b,.33*l()),c.updateMatrix(),i.setMatrixAt(x*22+M,c.matrix)}}i.name="D2-west-screen",i.castShadow=i.receiveShadow=!0,o.add(i);for(const[x,m]of[[-160,-24],[50,180]])n(e.lawn).quad(a(x,-35,-.12),a(m,-35,-.12),a(m,48,-.12),a(x,48,-.12));for(const[x,m]of[[-70,-2],[51,105]])n(e.lawn).quad(a(x,2),a(m,2),a(m,6.5),a(x,6.5));for(const x of[-69,103])u(e.lawn,x-1,x+1,2,14,0,.78),u(e.foliageCore,x-1,x+1,2,14,.79,2.55);for(let x=2;x<44;x++){const m=n0(x);if(u(e.painted,x,x+1,6.46,6.58,0,m+.1),x>=3&&x<40){const y=M=>n0(M)-.23*J0((35.5-M)/16,0,1);At(n(e.lawn),[a(x,6.58,m+.04),a(x+1,6.58,n0(x+1)+.04),a(x+1,9.1,y(x+1)),a(x,9.1,y(x))],0,0)}}for(const[x,m]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[y]=o0(x,m),M=6.78,b=n0(y);u(e.stucco,y-.14,y+.14,M-.14,M+.14,b-.04,b+.052);const z=(D,W,j,U)=>u(D,y-W,y+W,M-W,M+W,b+j,b+U);z(e.ironBlack,.1,0,.29),z(e.ironBlack,.049,.27,2.65),z(e.ironBlack,.17,2.65,2.72),z(e.lanternPane,.135,2.72,3.09);for(const D of[-.14,.14])for(const W of[-.14,.14])u(e.ironBlack,y+D-.013,y+D+.013,M+W-.013,M+W+.013,b+2.72,b+3.09);z(e.ironBlack,.2,3.09,3.15),z(e.ironBlack,.13,3.15,3.2)}for(const x of[-1,1]){const m=(W,j,U)=>{const[Y,ue]=qt(W,j*x);return[Y,U,ue]},y=x<0?-2:2,M=m(2,1.08,.87),b=m(6.4,1.1,.94),z=a(y,6.49,.89),D=a(y,2,.87);if(x>0){const W=m(6.4,2.22,.938);At(n(e.lawn),[M,z,W,b],0,0)}else At(n(e.lawn),[D,M,b,z],0,0)}const[f,h]=Kt,g=n(Fn());function p(x,m,y=Wn(x,m)){const[M,b]=a0(x,m);return[M,y,b]}const d=n(e.painted),v=n(Nn()),w=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let x=1;x<w.length;x++){const m=w[x-1],y=w[x],M=To(m),b=To(y);if(g.quadUV(p(M,m),p(b,y),p(h,y),p(h,m),[M,m],[b,y],[h,y],[h,m]),y<=3.6){const z=(D,W)=>p(D,W,.88-.001*D);v.quad(z(R0,m),z(R0,y),z(b,y),x===1?z(b,y):z(M,m))}for(const[z,D]of[[M-.1,b-.1],[h,h]]){const W=(j,U)=>p(j,U,.93);d.quad(W(z,m),W(D,y),W(D+.1,y),W(z+.1,m)),d.quad(p(z,m,0),p(D,y,0),W(D,y),W(z,m)),d.quad(W(z+.1,m),W(D+.1,y),p(D+.1,y,0),p(z+.1,m,0)),x===1&&d.quad(p(z,m,0),W(z,m),W(z+.1,m),p(z+.1,m,0)),x===w.length-1&&d.quad(W(D,y),p(D,y,0),p(D+.1,y,0),W(D+.1,y))}}At(n(e.lawn),[p(0,5.3,.41),p(0,10,.41),p(2.9,10,.41),p(2.9,5.3,.41)],0,0),At(n(e.lawn),[p(0,3.6,.83),p(0,5.3,.83),p(f-.1,5.3,.83),p(f-.1,3.6,.83)],0,0),n(e.stucco).quad(p(f,5.3),p(f,5.3,0),p(h,5.3,0),p(h,5.3)),v.quad(p(0,3.6,.88),p(0,3.6,0),p(f-.1,3.6,0),p(f-.1,3.6,.88)),v.quad(p(0,1,0),p(0,3.6,0),p(0,3.6,.88),p(0,1,.88));for(const[x,m]of s){const y=new Ge(m.build(),x);y.name="D2-"+x.name,y.receiveShadow=!0,y.castShadow=x!==t&&m!==g,o.add(y)}return o}const Qt=(e,o,t)=>new Z(o*Math.cos(e),t,o*Math.sin(e));function Un(e,o,t,s){function n(l,i,c){t(l,i,.005,.0015,3);const f=e()*.5;for(let h=0;h<11;h++){const g=h*2.4+i.x*.9,p=h%2===0||o>=.75,d=.06+e()*.085,v=.023+e()*.025,w=.035+e()*.086,x=.045+e()*.075,m=f+.18*e();p&&s(l.clone().lerp(i,h/10),g,d,v,w,x,m)}if(c&&e()<.34)for(let h=0;h<6;h++)s(i,h*1.047,.044,.03,.055+e()*.029,.025,c)}function a(l,i,c,f,h=0){for(let g=0;g<8;g++){const p=g*2.4+i,d=l.clone().add(Qt(p,f*.58,c*(.34+e()*.31)));t(l,d,.017,.006,5);for(let v=0;v<5;v++){const w=p+v*.91-1.82,x=d.clone().add(Qt(w,f*(.34+e()*.45),c*(.08+e()*.35)));n(d,x,h)}}}function r(l,i,c,f){t(l,i,.026,.017),t(i,c,.018,.009);for(let h=0;h<8;h++){const g=c.clone().lerp(i,e()**2),p=g.clone().add(Qt(2.4*h,.19+e()*.24,e()*.45-.12));t(g,p,.009,.004,4);for(let d=0;d<4;d++)n(p,p.clone().add(Qt(d*1.57,.12+e()*.15,e()*.43-.22)),f)}}function u(l,i,c){t(l,i,.133,.085,9);for(const f of c)t(i,f,.078,.051,9);for(let f=0;f<13;f++){const h=c[f%c.length],g=h.clone().add(Qt(f*2.4,.23+e()*.23,.04+e()*.2)),p=g.clone().add(Qt(f*2.4+.38,.39+e()*.64,.11+e()*.84));t(h,g,.042,.03),t(g,p,.03,.013);for(let d=0;d<12;d++){const v=p.clone().add(Qt(d*2.4,.52,e()*.83-.31));t(p,v,.014,.004,4);for(let w=0;w<6;w++)n(v,v.clone().add(Qt(w,.28,e()*.55-.26)),0)}}}return{climber:r,shrub:a,tree:u}}function Re(e,o,t){const[s,n]=qt(e,o);return new Z(s,t,n)}const gt=e=>[e.x,e.y,e.z];function st(e,o,t,s,n=s,a=6){const r=t.clone().sub(o).normalize(),u=r.clone().cross(Math.abs(r.y)>.9?new Z(1,0,0):new Z(0,1,0)).normalize(),l=r.clone().cross(u),i=c=>u.clone().multiplyScalar(Math.cos(c*2*Math.PI/a)).addScaledVector(l,Math.sin(c*2*Math.PI/a));for(let c=0;c<a;c++){const f=i(c),h=i(c+1);if(a>=6&&s>=.01)for(const[g,p,d]of[[o,s,-1],[t,n,1]]){const v=gt(r.clone().multiplyScalar(d)),w=e.vertex(gt(g),v,0,0),x=m=>e.vertex(gt(g.clone().addScaledVector(m,p)),v,m.dot(u)*p,m.dot(l)*p);e.tri(w,x(d>0?f:h),x(d>0?h:f))}e.quad(gt(o.clone().addScaledVector(f,s)),gt(o.clone().addScaledVector(h,s)),gt(t.clone().addScaledVector(h,n)),gt(t.clone().addScaledVector(f,n)))}}function Qa(e,o,t,s){const n=e.outline,a=n.length;function r(x,m){return n.map(([y,M],b)=>{const z=n[(b+a-1)%a],D=n[(b+1)%a],[W,j]=_o(y-x*Math.sign(D[1]-z[1]),M+x*Math.sign(D[0]-z[0]));return[W,m,j]})}const u=e.height,l=e.wall,i=u-.052,c=r(.012,0),f=r(.012,u-.04),h=r(0,u-.04),g=r(0,u),p=r(l,u),d=r(l,i);function v(x,m,y){for(let M=0;M<a;M++){const b=(M+1)%a;x.quad(m[M],y[M],y[b],m[b])}}v(o,c,f),v(t,f,h),v(t,h,g),v(t,g,p),v(o,p,d);function w(x,m,y){const M=m.map(b=>x.vertex(b,[0,y,0],b[0],b[2]));for(const[b,z,D]of D1.triangulateShape(m.map(([W,,j])=>new tt(W,j)),[]))x.tri(M[b],M[y>0?D:z],M[y>0?z:D])}return w(s,d,1),w(o,c,-1),i}function Ja(e,o,t,s){const{width:n,bottom:a,height:r,projection:u,bars:l,mid:i,frame:c}=e;function f(d,v,w,x,m,y,M){const b=(z,D)=>{const[W,j]=ae(c,i+z,-D);return[W,M,j]};At(d,[b(v,m),b(v,x),b(w,x),b(w,m)],M-y)}const h=n/2,g=u,p=a+r;f(s,-h-.07,h+.07,0,g+.035,a-.055,a),f(o,-h,h,0,.038,a,p);for(const d of[-h,0,h])f(o,d-.025,d+.025,.038,.073,a,p);for(let d=a+.045;d<p-.05;d+=.088)for(const v of[-1,1]){const w=v*h/2;f(o,w-h/2+.028,w+h/2-.028,.038,.06,d,d+.078)}for(let d=0;d<l;d++){const v=-h+d*n/(l-1);f(t,v-.012,v+.012,g-.012,g+.012,a,p)}for(const d of[-1,1]){const v=d*h;f(t,v-.012,v+.012,g/2-.012,g/2+.012,a,p);for(const w of[a+.04,a+.48,p-.1])f(t,v-.016,v+.016,.065,g-.012,w,w+.03)}for(const d of[a+.04,a+.48,p-.1])f(t,-h-.025,h+.025,g+.012,g+.04,d,d+.03)}function er(e,o){const t=new Rt;t.name="MP2";const s=new Map;function n(c){return s.has(c)||s.set(c,new qe),s.get(c)}const a=new qe,r=n("bark");function u(c,f,h,g,p,d,v){const w=new Z(Math.cos(f),0,Math.sin(f)),x=new Z(-w.z,0,w.x);a.seed=v;const m=(y,M)=>gt(c.clone().addScaledVector(w,h*y).addScaledVector(x,g*M).add(new Z(0,p*y-d*y*y-.26*g*Math.abs(M),0)));for(const y of[-1,1])a.quad(m(0,0),m(.48,0),m(.48,y),m(0,y*.03)),a.quad(m(.48,0),m(1,0),m(1,y*.035),m(.48,y))}for(const c of Ks){const f=Qa(c,n("stucco"),n("coping"),n("soilMound")),h=c.planting;for(let g=0,p=h.along[0];p<=h.along[1]+1e-6;p+=h.spacing,g++){const d=$e(d0(c.id+"-"+g)),[v,w]=_o(p,h.across),x=new Z(v,f-.009,w);if(h.kind==="mixed"&&g%2)for(let m=0;m<30;m++)u(x,m*2.4,.09+.16*d(),.012+.015*d(),.34+.37*d(),.075+.22*d(),.35+.35*d());else{const m=Un(d,o,(M,b,z,D,W)=>st(r,M,b,z,D,W),u),y=h.scale*(c.id==="south-lane-right-far-bed"&&g===0?.42:.68);m.shrub(x,d()*6.28,h.scale*h.heightScale*(.93+.16*d()),y)}}}for(const c of _n)Ja(c,n("timberDark"),n("ironBlack"),n("terracotta"));const l=Le({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});l.side=Zt;function i(c,f,h){const g=new Ge(f.build(),h);g.name="MP2-"+c,g.castShadow=g.receiveShadow=!0,t.add(g)}i("leaves",a,l);for(const[c,f]of s)i(c,f,e[c]);return t.userData.dispose=()=>{t.removeFromParent();for(const c of t.children)c instanceof Ge&&c.geometry.dispose();l.dispose()},t}const Ht=.5,p0=It.steps.end+.65;function tr(e,o){const t=[],s=([se,de],he)=>[se,he,de],n=(se,de,he)=>s(ae(e,se,de),he),a=(se,de,he)=>s(ae(o,se,de),he),r=It.steps.width/2,u=It.steps.risers[0],l=It.steps.end,i=M0.planter.ring,c=s(i[5],0),f=s(i[4],0),h=s(i[3],0),g=n(u,-r,0),p=n(l,-r,Ht),d=n(p0,-r,Ht),v=n(p0,r,Ht),w=a(_e.end,_e.across[1],Ht),x=a(_e.end,1.05,Ht),m=[-139.4,Ht,99.8],y=[-141.1,0,99.8],M=n(p0+1.6,-r,0),b=(se,de,he,C)=>t.push([se,de,he],[se,he,C]);b(g,p,m,c),t.push([c,m,f],[f,m,h]),t.push([h,m,x]),b(p,d,y,m),t.push([d,M,y],[y,x,m]);const z=s(a0(Je,-1),Fe(Je)),D=34.18,W=s(a0(D,-1),Fe(D)),j=s(a0(D,-1.45),0);t.push([y,z,x],[y,j,z],[z,j,W]),b(h,x,w,a(.62,_e.across[1],0));const U=n(l,r,Ht),Y=n(p0,1.6,0);b(p,U,v,d),b(d,v,n(p0+1.6,r,0),M),b(U,v,Y,n(u,r,0)),t.push([v,Y,n(p0+1.6,r,0)]);const ue=t.map(([se,de,he])=>{const C=de[0]-se[0],_=de[2]-se[2],ee=he[0]-se[0],le=he[2]-se[2],me=C*le-_*ee,ye=de[1]-se[1],Ae=he[1]-se[1],Ee=(_*Ae-ye*le)/me,we=(ye*ee-C*Ae)/me,P=Math.hypot(Ee,1,we),N=[Ee/P,1/P,we/P];return{a:se,b:de,c:he,dx:C,dz:_,ex:ee,ez:le,det:me,normal:N}});return{height(se,de){if(!(se<-146||se>-135||de<87||de>102))for(const{a:he,b:C,c:_,dx:ee,dz:le,ex:me,ez:ye,det:Ae}of ue){const Ee=((se-he[0])*ye-(de-he[2])*me)/Ae,we=((de-he[2])*ee-(se-he[0])*le)/Ae;if(Ee>=-1e-8&&we>=-1e-8&&Ee+we<=1+1e-8)return(1-Ee-we)*he[1]+Ee*C[1]+we*_[1]}},draw(se){for(const{a:de,b:he,c:C,det:_,normal:ee}of ue){const le=me=>se.vertex(me,ee,me[0],me[2]);se.tri(le(de),le(_<0?he:C),le(_<0?C:he))}}}}const[or,co]=O0,nr=`
  vec2 offsetMP=wp.xz-vec2(${ge(t0.ox)},${ge(t0.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${ge(t0.ax)},${ge(t0.az)})),
               dot(offsetMP,vec2(${ge(t0.cx)},${ge(t0.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${ge(T0.paving.along[0])} && mp.x<${ge(O0[0].a)} &&
       mp.y>=${ge(T0.paving.across[0])} && mp.y<=${ge(T0.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${O0.map(({a:e,b:o,l:t,r:s,t:n,s:a})=>`
    if(mp.x>=${ge(e)} && mp.x<${ge(o)}) bounds=mix(vec2(${ge(t)},${ge(n)}),vec2(${ge(s)},${ge(a)}),(mp.x-${ge(e)})/${ge(o-e)});`).join("")}
    bool apron=mp.x>=${ge(Bo.along[0])} && mp.x<${ge(Bo.along[1])} && mp.y<${ge(Bo.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${ge(Q0.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${ge(co.a)} && mp.x<${ge(co.b)})
        right=mix(${ge(or.s)},right,smoothstep(${ge(co.a)},${ge(co.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${ge(Q0.columns)}*pitch/(right-bounds.x),mp.x-${ge(O0[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,on=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],sr=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],Vn=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],q1=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],R1=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],G1=sr;function Fo(e){const[o,t,s,n]=Fs(e);return(a,r,u=0)=>{if(a<o-u||a>s+u||r<t-u||r>n+u)return!1;if(Yt(a,r,e))return!0;if(u>0){for(let l=0,i=e.length-1;l<e.length;i=l++)if(qn(a,r,...e[i],...e[l])<u)return!0}return!1}}const ar=Fo(G1),rr=Fo(q1),ir=Fo(Vn),cr=Fo(R1);function h1(e,o){return ir(e,o)||cr(e,o)}function lr(){const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const t=1024/24;function s(r,u){o.beginPath();for(const[l,i]of r)o.lineTo(l,i);o.closePath(),o.fillStyle=u,o.fill()}function n(r,u){o.strokeStyle=u,o.lineWidth=r,o.stroke()}for(const[r,u,l,i,c]of[[0,-189,8,G1,Vn],[1024,-141,80,q1,R1]]){if(o.save(),o.beginPath(),o.rect(r,0,1024,1024),o.clip(),o.setTransform(t,0,0,t,r-u*t,-l*t),o.lineJoin="round",!r){const f=F1.surfaces.find(h=>h.id==="north-pool-lawn");s(f.outline,"#004000");for(const h of F1.surfaces)if(h.finish==="crazy-paving"){h.outline&&s(h.outline,"#400000");for(const g of h.lines??[]){o.beginPath();for(const[p,d]of g)o.lineTo(p,d);n(h.width,"#400000")}}}s(c,"#00ff00"),n(.1,"rgba(0,255,115,0.42)"),s(i,"#ffff00"),n(.055,"#00ff00"),o.globalCompositeOperation="lighter";for(let f=0;f<8;f++)n(.72+f*.03,"#00000e");o.restore()}const a=new T1(e);return a.flipY=!1,a.generateMipmaps=!1,a.minFilter=Z0,a}const[Yo,nn]=Ot.gateway.points,U0=ot(Ot.lane.from,[Ot.lane.to[0]-Ot.lane.from[0],Ot.lane.to[1]-Ot.lane.from[1]]),Y0=ot(Yo,[nn[0]-Yo[0],nn[1]-Yo[1]]),$n=-We(Y0,U0.ox,U0.oz)[1]/(Y0.cx*U0.ax+Y0.cz*U0.az),et=ot(ae(U0,$n,0),[Y0.cx,Y0.cz]),Ze=ot(kt.foot,[kt.toward[0]-kt.foot[0],kt.toward[1]-kt.foot[1]]),Ce=.6,lt=kt.end,c0=kt.risers,{foot:Xo,toward:sn}=It.steps,to=ot(Xo,[sn[0]-Xo[0],sn[1]-Xo[1]]),Mt=ot(K0.axis.origin,K0.axis.along),I1={id:"elena-south",name:"Calle Elena (south)",pts:[K0.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},Vt=ot(_e.foot,[_e.toward[0]-_e.foot[0],_e.toward[1]-_e.foot[1]]),Bn=tr(to,Vt),_1=15.8,q0=[-154.45,99.4],Co=ae(Vt,_1,0),Be=ot(q0,[Co[0]-q0[0],Co[1]-q0[1]]),wt=Math.hypot(Co[0]-q0[0],Co[1]-q0[1]),Hn={id:"eva-west",name:"Calle Eva",pts:[I1.pts[3],_e.foot,ae(Vt,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},On={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],q0],hw:.85,front:2.3,walk:[0,99],kind:2},Et=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[Ot.lane.from,Ot.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},I1,On,Hn],Ue=ot(xt.frame.origin,xt.frame.along),vt=xt.frame.length,Te=xt.frame.halfWidth,De=xt.level.rise,X0=De+2.65,Mo=.087,Ao=.94,G0=.94,L1=xt.doors.map(e=>{const o=Math.max(e.along,xt.level.rampLength+G0+.26+e.width/2),t=e.width/2+.26+G0/2;return{...e,along:o,bays:[o-t,o+t]}});function d1(e,o,t=0){return Math.abs(o)<=Te+Ao-t&&L1.some(s=>s.side*o>0&&s.bays.some(n=>Math.abs(n-e)<G0/2-t))}const lo=f0.points.map(([e,o])=>We(Ue,e,o)),Ye={a0:vt,a1:(lo[0][0]+lo[1][0])/2,hw:Math.abs(lo[0][1]-lo[1][1])/2},ur={a0:-1.6},rt={a0:Ye.a1,a1:Ye.a1+5,hw:1.7,path:.95},Ke=ot([-170.75,68.45],[.3,.954]),St=1.15,ct=7.4,Ne=1.45,Tt=Ce+2.85,p1=[-176.66,20.09],v1=[-128.57,91.95],fr=-.16,ze={x0:-185,x1:-168.3,z0:10.6,z1:29.4},it=[{id:"walk-apron",f:Ue,a0:ur.a0,a1:.02,c0:-Te,c1:Te,kind:1,y:0},{id:"walkway",f:Ue,a0:0,a1:vt,c0:-Te,c1:Te,kind:2,y:De},{id:"walk-court",f:Ue,a0:Ye.a0,a1:Ye.a1,c0:-Ye.hw,c1:Ye.hw,kind:2,y:De},{id:"miguel",f:Ke,a0:0,a1:ct,c0:-Ne,c1:Ne,kind:2,y:Ce},{id:"junction",f:ot([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:Ue,a0:rt.a0,a1:rt.a1-.5,c0:-.95,c1:rt.path,kind:1,y:De},{id:"miguel-return",f:Be,a0:-.25,a1:wt,c0:-1.27,c1:1.27,kind:2,y:Ce}];function hr(e,o){if(e<0)return 0;const{rampAcross:t,rampLength:s,risers:n}=xt.level;return o>t[0]?Math.min(1,e/s)*De:De*n.filter(a=>e>=a).length/n.length}function dr(e,o){return e<0?0:e>=_e.end?.5+(Ce-.5)*Math.min(1,(e-_e.end)/(_1-_e.end)):o>=_e.across[0]&&o<=_e.across[1]?.5*_e.risers.filter(t=>e>=t).length/_e.risers.length:.5*e/_e.end}function Yn(e,o){const t=Ys(e,o);if(t!==void 0)return t;const s=$s(e,o);if(s!==void 0)return s;const n=Qs(e,o);if(n!==void 0)return n;const a=Xa(e,o);if(a!==void 0)return a;const[r,u]=We(Ue,e,o);if(r>=0&&r<=vt&&Math.abs(u)<=Te)return hr(r,u);if(d1(r,u))return De+Mo;if(r>vt&&r<=Ye.a1&&Math.abs(u)<=Ye.hw||r>Ye.a1&&r<=rt.a1+.3&&Math.abs(u)<=rt.hw+.3)return De;const[l,i]=We(to,e,o);if(l>=0&&l<=It.steps.end&&Math.abs(i)<=It.steps.width/2)return Ht*It.steps.risers.filter(m=>l>=m).length/It.steps.count;const c=Bn.height(e,o);if(c!==void 0)return c;const[f,h]=We(Ze,e,o);if(f>0&&Math.abs(h)<2.2)return f>=lt?Ce:h>=kt.across[0]?Ce*c0.filter(m=>f>=m).length/c0.length:Ce*f/lt;const[g,p]=We(Vt,e,o);if(g>=0&&g<_1+1.1&&Math.abs(p)<1.1)return dr(g,p);const[d,v]=We(Be,e,o);if(d>-.5&&d<=wt&&Math.abs(v)<1.4)return Ce;const[w,x]=We(Ke,e,o);return w>-1&&w<ct+1&&Math.abs(x)<2||l0(On,e,o).d<2?Ce:0}function l0(e,o,t){let s={d:1/0,s:0,side:0},n=0;for(let a=0;a+1<e.pts.length;a++){const r=e.pts[a],u=e.pts[a+1],l=u[0]-r[0],i=u[1]-r[1],c=Math.hypot(l,i);let f=((o-r[0])*l+(t-r[1])*i)/(c*c);f=Math.max(0,Math.min(1,f));const h=r[0]+l*f,g=r[1]+i*f,p=Math.hypot(o-h,t-g);p<s.d&&(s={d:p,s:n+f*c,side:Math.sign(l*(t-r[1])-i*(o-r[0]))}),n+=c}return s}function pt(e,o,t,s=0){const[n,a]=We(e.f,o,t);return n>=e.a0-s&&n<=e.a1+s&&a>=e.c0-s&&a<=e.c1+s}function Gt(e,o,t,s,n){return[ae(e,o,s),ae(e,t,s),ae(e,t,n),ae(e,o,n)]}function pr(e,o){const t=[];for(let s=0;s+1<e.pts.length;s++){const n=e.pts[s],a=e.pts[s+1],r=a[0]-n[0],u=a[1]-n[1],l=Math.hypot(r,u),i=r/l,c=u/l,f=-c*o,h=i*o,g=.02;if(t.push([[n[0]-i*g+f,n[1]-c*g+h],[a[0]+i*g+f,a[1]+c*g+h],[a[0]+i*g-f,a[1]+c*g-h],[n[0]-i*g-f,n[1]-c*g-h]]),s>0){const p=[];for(let d=0;d<16;d++){const v=d/16*Math.PI*2;p.push([n[0]+Math.cos(v)*o,n[1]+Math.sin(v)*o])}t.push(p)}}return t}const vr=new zt(Ue.ox,Ue.oz,Ue.ax,Ue.az),Xn=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function an(e=new be(1,1,1),o="stucco"){return Le({key:o,uniforms:{uTint:{value:e},uWalkF:{value:vr},uStains:Se.uStains},surface:Xn+`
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
}`})}function mr(){return Le({key:"painted",surface:Xn+`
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
`;function gr(e){return Le({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:lr()}},surface:Kn+js+Us+`
uniform vec4 uLaneA[${Oe.segments}]; uniform vec4 uLaneB[${Oe.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${Oe.rectangles}]; uniform vec4 uRectB[${Oe.rectangles}]; uniform vec4 uRectC[${Oe.rectangles}];
uniform vec4 uMatA[${Oe.mats}];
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
  for (int i = 0; i < ${Oe.segments}; i++) {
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
  for (int i = 0; i < ${Oe.rectangles}; i++) {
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
    kind=eva.x<${ge(Ie.ramp.end)} && eva.y>=${ge(Ie.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${ge(Ie.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${ge(mt.miguelInset)};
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
    float pitch = upperEva ? ${ge(Ie.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${ge(mt.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${ge(mt.aggregate)} : 0.115;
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
  for (int i = 0; i < ${Oe.mats}; i++) {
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
  ${nr}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function wr(e="terracotta"){return Le({key:e,surface:Kn+`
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
}`})}function xr(){return Le({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function br(){return Le({key:"roof",surface:`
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
}`})}function uo(e=new be(.28,.14,.07),o="timber"){return Le({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
}`})}function m1(e,o){return Le({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function yr(){return Le({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function Sr(){const e=Le({key:"awning",surface:`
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
}`});return e.side=Zt,e}function Ko(e="leaves",o=.55){const t=Le({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return t.side=Zt,t}function rn(e=new be(.2,.15,.11),o="bark"){return Le({key:o,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function Mr(){return Le({key:"pot",surface:`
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
}`})}function Eo(e=null,o=new be(.78,.78,.74),t="ceramic"){return Le({key:t,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function kr(){return Le({key:"coping",surface:`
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
}`})}function zr(){return Le({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function Pr(){return Le({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function Dr(){return Le({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function Tr(){return Le({key:"water",physical:!0,surface:`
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
}`})}function Cr(){return Le({key:"pooltile",physical:!0,surface:`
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
}`})}function cn(e=6){return Le({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function Ar(){const e=Le({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=Zt,e}function y0(e,o){return Le({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function Er(){return Le({key:"coir",surface:`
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
}`})}function qr(){return Le({key:"soilmound",surface:`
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
}`})}const g1=.026,Zn=46,i0=Zn*g1/2;function Rr(e,o){const t=document.createElement("canvas");t.width=1536,t.height=192;const s=t.getContext("2d");s.fillStyle="#151814",s.fillRect(0,0,1536,192),s.fillStyle="#fff4db",s.textAlign="center",s.font="156px serif";const n=new T1(t);n.colorSpace=Cn;const a=Eo(n,new be(.95,.94,.89),"W1-letters"),r=[],u=[],l=[];let i=13.21,c=0;for(const g of"CALLE DE MIGUEL"){if(g===" "){i-=.09;continue}s.fillText(g,(c+.5)*116,149,88),o("ironBlack",i-.04,i+.04,.97,.991,1.976,2.15);for(const[d,v]of[[0,1],[1,1],[0,0],[1,0]])r.push(...gt(Re(i+(.5-d)*.079,.968,2.063+(v-.5)*.167))),u.push((c+d)*116/1536,v);const p=c*4;l.push(p,p+2,p+1,p+2,p+3,p+1),i-=.085,c++}const f=new jt;f.setAttribute("position",new He(r,3)),f.setAttribute("uv",new He(u,2)),f.setAttribute("aSeed",new He(new Array(r.length/3).fill(0),1)),f.setIndex(l),f.computeVertexNormals(),a.side=Zt;const h=new Ge(f,a);h.name="W1-sign",h.receiveShadow=!0,e.add(h)}function Gr(e,o,t,s){const n=t("ironBlack"),a=t("ironGreen");function r(i,c,f,h){const g=h/2;o("lanternPane",i-g*.82,i+g*.82,c-g*.82,c+g*.82,f,f+h*1.32);for(const d of[-1,1])for(const v of[-1,1]){const w=Re(i+d*g*.78,c+v*g*.78,f),x=Re(i+d*g,c+v*g,f+h*1.35);st(n,w,x,.01),st(n,x,Re(i,c,f+h*1.87),.018)}o("ironBlack",i-g*.86,i+g*.86,c-g*.86,c+g*.86,f-.014,f+.014),o("ironBlack",i-g*1.15,i+g*1.15,c-g*1.15,c+g*1.15,f+h*1.31,f+h*1.36);const p=(d,v,w)=>gt(Re(i+(d===0||d===3?-v:v),c+(d<2?-v:v),f+h*w));for(let d=0;d<4;d++){const v=(d+1)%4;n.quad(p(v,g*1.15,1.36),p(d,g*1.15,1.36),p(d,.018,1.86),p(v,.018,1.86))}st(n,Re(i,c,f+h*1.72),Re(i,c,f+h*2.07),.035,.012)}function u(i,c,f,h,g){const p=i-f/2,d=i+f/2;o("painted",p-.055,d+.055,c-.19,c+.08,h-.19,h),o("terracotta",p-.05,d+.05,c-.205,c+.12,h,h+.032),o("painted",p-.07,d+.07,c-.18,c+.08,g,g+.085),o("painted",p-.105,d+.105,c-.21,c+.04,g+.085,g+.14);const v=Math.round(f/.109);for(let w=0;w<=v;w++){const x=p+w*f/v;o("ironGreen",x-.009,x+.009,c-.169,c-.15,h+.03,g)}for(const w of[h+.08,h+.48,h+.56,g-.55,g-.47,g-.04]){o("ironGreen",p-.012,d+.012,c-.178,c-.153,w,w+.021);for(const x of[p,d])o("ironGreen",x-.011,x+.011,c-.16,c+.06,w,w+.021)}}s.forEach(({s:i,face:c,width:f,sill:h,head:g},p)=>{if(p)for(const v of[-1,1]){const w=i+v*f*.25;o("timberBench",w-f*.245,w+f*.245,c+.077,c+.122,h,g);for(const x of[-1,1]){const m=w+x*(f*.25-.032);o("timberDark",m-.029,m+.029,c+.047,c+.079,h,g)}for(let x=h+.09;x<g-.05;x+=.055)o("timberDark",w-f*.25+.061,w+f*.25-.061,c+.064,c+.08,x,x+.043)}if(!p){o("timberBench",i-.405,i+.405,c+.092,c+.122,h,g),o("timber",i-.322,i+.322,c+.07,c+.092,h+.092,g-.1),o("timberBench",i-.295,i+.295,c+.062,c+.07,h+.123,g-.128);for(const w of[-1,1]){const x=i+w*.37;o("timberDark",x-.036,x+.036,c+.035,c+.1,h,g)}for(let w=0;w<48;w++){const x=i-.48+w*.02;o("painted",x,x+.02,c-.064,c+.014,h-.15-.045*Math.sin(Math.PI*(w%12)/12),h)}o("terracotta",i-.5,i+.5,c-.052,c+.119,h-.044,h+.011);for(const w of[-1,1]){const x=i+w*(f/2+.055);o("painted",x-.055,x+.055,c-.047,c+.02,h-.14,g+.043)}const v=[[i-i0,g]];for(let w=0;w<Zn;w++){const x=w*g1-i0,m=i+((w+1)*g1-i0),y=2.59+.122*Math.cos(5.1*x);v.push([i+x,y],[m,y]),o("painted",i+x,m,.804,1.32,y-.006,y+.065),o("coping",i+x,m,.846,.99,y-.043,y-.005)}v.push([i+i0,g]),f1(t("stucco"),m0,.985,1.26,v);return}o("stucco",i-f/2,i+f/2,c,c+.047,h,h+.49),o("stucco",i-f/2,i+f/2,c,c+.047,g-.23,g),o("terracotta",i-f/2,i+f/2,c-.02,c+.06,h+.49,h+.515),o("stucco",i-f/2-.035,i+f/2+.035,c-.148,c+.005,0,h-.19),o("painted",i-f/2-.05,i+f/2+.05,c-.175,c-.14,0,.756),u(i,c,f,h,g),o("timberDark",i-.48,i+.48,c-.011,c+.025,4.18,5.54),u(i,c,.96,4.18,5.54);const d=i+.99;o("ironBlack",d-.05,d+.05,c-.045,c+.02,2.42,2.86),st(n,Re(d,c,2.56),Re(d,c-.45,2.56),.017);for(let v=0;v<22;v++){const w=x=>Re(d,c-.22+.17*Math.cos(x),2.44+.12*Math.sin(x));st(n,w(v*.237),w((v+1)*.237),.008)}for(const v of[.093,.303]){const w=x=>Re(d,c-v+.072*Math.cos(x)*(1-x/10),2.485+.067*Math.sin(x)*(1-x/10));for(let x=0;x<20;x++)st(n,w(.3*x),w(.3*(x+1)),.006)}r(d,c-.44,2.565,.225)}),Rr(e,o);for(const[i,c,f]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",i,c,f-.032,f,3.52,3.6),o("stucco",i,c,f-.12,1.93,6.23,6.36),o("coping",i,c,f-.19,f-.12,6.29,6.36);const h=Math.ceil((c-i)/.166);for(let g=0;g<h;g++){const p=i+(g+.5)*(c-i)/h;st(t("roof"),Re(p,f-.2,6.39),Re(p,1.95,6.54),.083,.071,10)}}st(t("painted"),Re(19.63,1.046,.59),Re(19.63,1.046,6.28),.044);for(const i of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,i,i+.029),st(a,Re(19.63,1.046,i),Re(19.63,1.046,i+.029),.05,.05,10);for(let i=0;i<30;i++){const c=-1.93+i*.031,f=2.02+.14*Math.sin(i*Math.PI/30);o("stucco",8.84,9.16,c,c+.031,1.97,f),o("painted",8.8,9.2,c,c+.031,f-.01,f+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),st(a,Re(9.58,-1.88,1.05),Re(9.58,-1.88,3.58),.057,.034,10),st(a,Re(9.58,-1.88,1.05),Re(9.58,-1.88,1.37),.14,.07,10),r(9.58,-1.88,3.57,.29);for(let i=0;i<=30;i++){const c=-.905+i*.0314;o("steel",10.046,10.152,c,c+.006,.577,.581)}for(let i=0;i<3;i++)for(let c=0;c<2;c++)o("ironBlack",10.11+i*.06,10.14+i*.06,-1.26+.11*c,-1.17+.11*c,.578,.581);function l(i,c,f,h,g,p){const d=(x,m)=>gt(Re(x,m,k0(x)+p)),v=[d(c,h),d(c,g),d(f,g),d(f,h)];t(i).quad(v[0],v[1],v[2],v[3]);const w=p<=.005?p+.001:p-.0049;for(let x=0;x<4;x++){const m=v[x],y=v[(x+1)%4];t(i).quad([m[0],m[1]-w,m[2]],[y[0],y[1]-w,y[2]],y,m)}}l("ironBlack",8.51,8.89,-.514,-.124,.003),l("pot",8.52,8.88,-.503,-.137,.005);for(let i=0;i<19;i++)l("terracotta",8.535+.018*i,8.539+.018*i,-.49,-.15,.006);l("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[i,c,f,h]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const g=c-h/2,p=c+h/2,d=i-f/2,v=i+f/2;if(l("ironBlack",d,v,g,p,.003),l(i<15?"coping":"ironGreen",d+.012,v-.012,g+.012,p-.012,.005),i>15){for(let w=g+.025;w<p-.018;w+=.016)l("ironBlack",d+.018,v-.018,w,w+.005,.0065);if(i<29)for(let w=d+.025;w<v-.018;w+=.022)l("ironBlack",w,w+.004,g+.018,p-.018,.0075);for(const w of[-.019,.019])l("ironBlack",i-.01,i+.01,c+w-.015,c+w+.015,.009)}else l("ironBlack",i-.013,i+.013,c-.011,c+.011,.007)}}const ln=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function Ir(e,o){const t=new Rt;t.name="W1";const s=new Map;function n(p){return s.has(p)||s.set(p,new qe),s.get(p)}const a=(p,d,v)=>{const[w,x]=p===Io?Gn(d):qt(p,d);return[w,v,x]},r=(p,d,v,w,x,m,y)=>{if(p==="coping"){At(n(p),[a(d,w,y),a(d,x,y),a(v,x,y),a(v,w,y)],y-m);return}const[M,b]=qt((d+v)/2,(w+x)/2);m>0&&n(p).quad(a(d,w,m),a(v,w,m),a(v,x,m),a(d,x,m)),n(p).obox(M,b,m0.ax,m0.az,v-d,x-w,m,y)};function u(p,d,v,w=!0){const x=new Ge(d.build(),v);x.name=p,x.receiveShadow=!0,x.castShadow=w,t.add(x)}const l=new qe;for(let p=1;p<A0.length;p++){const[d,v]=A0[p-1],[w,x]=A0[p],m=p===4?1.12:1.03;l.quad(a(d,-m,v),a(d,m,v),a(w,m,x),a(w,-m,x));for(const y of[-1,1]){if(y<0&&d===10.1)continue;const M=m*y,b=[a(d,M,0),a(w,M,0),a(w,M,x),a(d,M,v)];y<0&&b.reverse(),n("stucco").quad(b[0],b[1],b[2],b[3])}}const i=n("stucco");l.quad(a(10.1,-1.5,.57),a(10.1,-1.03,.57),a(11.5,-1.03,.57),a(11.5,-1.5,.57)),i.quad(a(11.5,-1.5,0),a(10.1,-1.5,0),a(10.1,-1.5,.57),a(11.5,-1.5,.57));function c(p,d,v,w){i.quad(a(p,d,0),a(p,v,0),a(p,v,w),a(p,d,w))}c(2,-1.03,1.03,.85),c(11.5,-1.12,-1.5,.57),c(11.5,1.03,1.12,.57),u("W1-paving",l,o,!1),r("stucco",6.4,10.09,1,1.1,0,.98),r("lawn",6.4,9.99,1.1,2.22,0,.938),r("painted",9.99,10.09,1.1,2.22,0,.98),r("stucco",6.4,9.12,-2.38,-1.01,0,1.05),r("stucco",9.12,10.1,-1.11,-1.01,0,1.055),r("stucco",10,10.1,-2.38,-1.11,0,1.055),r("lawn",9.12,10,-2.38,-1.11,0,1.018),r("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),r("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),r("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),r("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),r("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const p of[-1,1]){const d=p<0?-1.08:.99,v=d+.09,w=n("painted"),x=k0(2)+.023,m=k0(6.4)+.023;w.quad(a(2,d,x),a(2,v,x),a(6.4,v,m),a(6.4,d,m));for(const[y,M,b]of[[2,6.4,v],[6.4,2,d]])w.quad(a(y,b,0),a(M,b,0),a(M,b,k0(M)+.023),a(y,b,k0(y)+.023));w.quad(a(2,d,0),a(2,v,0),a(2,v,x),a(2,d,x)),w.quad(a(6.4,v,0),a(6.4,d,0),a(6.4,d,m),a(6.4,v,m))}r("ironBlack",10.045,10.155,-.91,.045,.565,.578),r("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),r("stucco",11.5,13.5,-2.11,-1.89,0,2.3),r("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const f=(p,d,v,w)=>({left:qt(p,d),right:qt(p,v),base:0,top:w});tn(n("painted"),[f(11.5,-.99,-.91,.707),f(24.95,-.99,-.91,.707),f(25.78,-.878,-.758,.8)]),tn(n("soil"),[f(11.5,-1.9,-.94,.69),f(24.95,-1.9,-.94,.69),f(25.78,-1.9,-.82,.69),f(29.65,-1.9,-.82,.69)]),r("painted",11.49,11.6,-1.89,-.99,0,.707),r("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),r("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),r("coping",11.49,11.75,.96,3.31,2.49,2.535),r("coping",11.75,13.652,.96,1.29,2.49,2.535),r("coping",14.848,15.42,.96,1.29,2.49,2.535);function h(p,d,v,w){const{s:x,face:m,width:y,sill:M,head:b}=ln[p],z=x-y/2,D=x+y/2,W=p===0?1.26:1.91;p===0?f1(n("stucco"),m0,m,W,[[d,0],[v,0],[v,w],[x+i0,w],[x+i0,b],[D,b],[D,M],[z,M],[z,b],[x-i0,b],[x-i0,w],[d,w]]):f1(n("stucco"),m0,m,W,[[d,0],[v,0],[v,w],[d,w]],[[[z,M],[D,M],[D,b],[z,b]]]),r("timberDark",z,D,m+.12,m+.18,M,b),p&&r("painted",d,v,m-.05,m,0,.81)}h(0,11.52,15.42,2.49),h(1,15.42,19.72,6.26),h(2,19.72,25.65,6.26),r("stucco",11.52,11.72,1.26,3.28,0,2.49);const g=new Ge(new Ct(.48,1.05,s0.soil,20),e.soilMound);g.name="W1-Musa-bed",g.position.set(s0.x,s0.soil/2,s0.z),g.receiveShadow=!0,t.add(g),Gr(t,r,n,ln),t.userData.dispose=()=>{t.removeFromParent(),t.traverse(p=>{var d;p instanceof Ge&&(p.geometry.dispose(),(p.name.startsWith("banana-")||p.name==="W1-sign")&&((d=p.material.map)==null||d.dispose(),p.material.dispose()))})};for(const[p,d]of s)u("W1-"+p,d,e[p]);return t}function _r(e,o,t){const s=$e(2708),n=e(Le({key:"eva-leaf",params:{side:Zt},translucency:!0,surface:`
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
}`})),a=e(o.bark),r=new Z(0,1,0),u=b=>b.toArray();function l(b,z,D,W=D*.65){const j=z.clone().sub(b).normalize(),U=j.clone().cross(Math.abs(j.y)>.96?new Z(1,0,0):r).normalize(),Y=j.clone().cross(U),ue=D>.036?8:3;let se=b.clone().addScaledVector(U,D),de=z.clone().addScaledVector(U,W);for(let he=1;he<=ue;he++){const C=Math.PI*2*he/ue,_=U.clone().multiplyScalar(Math.cos(C)).addScaledVector(Y,Math.sin(C)),ee=b.clone().addScaledVector(_,D),le=z.clone().addScaledVector(_,W);a.quad(u(se),u(ee),u(le),u(de)),D>.024&&(a.quad(u(b),u(ee),u(ee),u(se)),a.quad(u(z),u(de),u(de),u(le))),se=ee,de=le}}function i(b,z,D,W,j,U=0){if(D<.001)return;const Y=Math.cos(z),ue=Math.sin(z),se=b.clone().add(new Z(Y*D,W,ue*D)),de=b.clone().lerp(se,.49);de.y+=D*.21,n.seed=U+s();for(const he of[-1,1]){const C=de.clone().add(new Z(ue*j*he,-j*.38,-Y*j*he)),_=b.clone().lerp(se,.81).add(new Z(ue*j*he*.66,D*.08,-Y*j*he*.66));n.quadUV(u(b),u(C),u(_),u(se),[.5,0],[.5+he*.5,.48],[.5+he*.33,.81],[.5,1])}}function c(b,z,D,W=0){const j=s()*6;for(let U=0;U<D;U++){const Y=z*(.51+.6*s());i(b,j+U*2.4,Y,Y*(s()*1.9-.96),Y*(W?.43:.24),W)}}function f(b,z,D,W,j=0){const U=a.idx.length,Y=n.idx.length;for(let ue=0;ue<W*(.55+t*.45);ue++){const se=ue*2.4,de=D*Math.sqrt(s()),he=b.clone().add(new Z(Math.cos(se)*de,z*(.5+s()*.51),Math.sin(se)*de));l(b,he,.009,.003);for(let C=1;C<=3;C++)c(b.clone().lerp(he,C/3),.067+D*.13,6);j&&s()<.23&&c(he,.048,7,j)}b.x>R0-D-.12&&b.x<Kt[1]+D+.12&&b.z>1&&(a.idx.length=U,n.idx.length=Y)}for(const[b,z]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let D=b;D<z;D+=.14)f(new Z(D,Fe(D)+.05,1.31),.24+s()*.092,.111,9);for(let D=b+.51;D<z;D+=1.26+s()*.75)f(new Z(D,Fe(D)+.05,2.1+s()*.49),.4+s()*.48,.31,18,1)}for(const[b,z]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let D=b;D<z;D+=.26)f(new Z(D,b>32?.66:Fe(b)+.26,b>32?-2.067:-1.26),.33+s()*.43,.17,14,s()<.5?2:1);function h(b,z,D,W,j){const U=b.clone().add(new Z(Math.cos(z)*D,D*(.31+s()),Math.sin(z)*D));if(b.x<22?U.z=Math.max(-1.14,U.z):U.z=Math.max(-3.19,Math.min(-2.28,U.z)),j>.035){const Y=b.clone().lerp(U,.43);Y.y-=.09*D,Y.x+=.11*D*Math.sin(z),l(b,Y,j,j*.83),l(Y,U,j*.83,j*.64)}else l(b,U,j,j*.64);if(W)for(let Y=0;Y<3;Y++)h(U,z+Y*2.1+s(),D*.66,W-1,j*.56);else for(let Y=0;Y<4;Y++)c(b.clone().lerp(U,.25*(Y+1)),.263,9)}const g=new Z(31.47,.82,-3.05),p=e(o.pot);for(let b=0;b<20;b++){const z=(D,W,j)=>[g.x+Math.cos(D*Math.PI/10)*W,j,g.z+Math.sin(D*Math.PI/10)*W];p.quad(z(b,.18,.82),z(b,.265,1.24),z(b+1,.265,1.24),z(b+1,.18,.82)),p.quad(z(b,.27,1.19),z(b,.27,1.26),z(b+1,.27,1.26),z(b+1,.27,1.19)),e(o.soil).quad(z(b,0,1.24),z(b+1,.27,1.24),z(b+1,.27,1.24),z(b,.27,1.24))}const d=new Z(31.31,2.14,-2.91);l(g,d,.042);for(let b=0;b<8;b++)h(d,b*2.4,.23+.03*b,1,.018);f(new Z(31.47,1.21,-3.05),.32,.21,14);const v=new Z(17.34,.87,-1.31),w=new Z(17.21,2.62,-1.21),x=new Z(17.43,1.63,-1.26),m=[[v,.135],[v.clone().lerp(x,.68),.111],[x,.11],[x.clone().lerp(w,.22),.099],[w,.078]];for(let b=0;b<12;b++){let z=function(D,W){const[j,U]=m[D],Y=W*Math.PI/6;return u(j.clone().add(new Z(Math.cos(Y)*U,0,Math.sin(Y)*U)))};for(let D=1;D<m.length;D++)a.quad(z(D-1,b),z(D,b),z(D,b+1),z(D-1,b+1));a.quad(u(w),z(4,b+1),z(4,b+1),z(4,b))}for(const b of[-1,1]){const z=x.clone().lerp(w,b<0?.39:.68),D=z.clone().add(new Z(b*.24,.32,.055)),W=D.clone().add(new Z(b*.46,.43,.19));l(z,D,.069,.054),l(D,W,.057,.039),h(W,b<0?2.7:.31,.58,2,.039)}for(let b=0;b<12;b++)h(w,b*2.4,.32+s()*.2,2,.028);for(let b=0;b<6;b++)h(w,b*1.04,.73+s()*.36,3,.081);for(let b=0;b<5;b++){const z=new Z(8.97+s()*.77,.83,-2.98+s()*.5),D=z.clone().add(new Z(s()*.48-.24,1.1+s(),s()*.54-.27));l(z,D,.094,.063);for(let W=0;W<9;W++){const j=.5+b*.82+W*Math.PI+.24*s(),U=D.clone().add(new Z(Math.cos(j)*s()*.83,.32+s()*.76,Math.sin(j)*s()*.87));l(D,U,.03,.015);const Y=.29+s()*.73,ue=.53+s()*.91,se=.213+s()*.14;n.seed=.18+s()*.77;const de=Math.cos(j),he=Math.sin(j);for(const C of[-1,1]){let _=U,ee=U.clone().add(new Z(he*.005*C,0,-de*.005*C));for(let le=1;le<=9;le++){const me=le/9,ye=se*Math.pow(Math.sin(Math.PI*me),.56),Ae=.24*Math.sin(me*Math.PI),Ee=U.clone().add(new Z(de*Y*me,ue*me+Ae,he*Y*me)),we=Ee.clone().add(new Z(he*ye*C,-ye*(.35+.27*Math.sin(me*11+b)),-de*ye*C)),P=(le-1)/9;if(le===1||le===9||(W+3*b+le*2+C)%13!==0)n.quadUV(u(_),u(Ee),u(we),u(ee),[.5,P],[.5,me],[.5+.5*C,me],[.5+.5*C,P]);else{const N=ee.clone().lerp(we,.8);n.quadUV(u(_),u(Ee),u(N),u(ee),[.5,P],[.5,me],[.5+.5*C,me],[.5+.5*C,P])}_=Ee,ee=we}}}}function y(b,z,D,W){const j=b.clone().lerp(z,.68);b.x>33&&j.set(34.25,2.86,-2.02),j.x-=.16,l(b,j,.032),l(j,z,.024);for(let U=0;U<6;U++){const Y=.28+.12*U,ue=b.clone().lerp(j,Y),se=U%2?1:-1,de=ue.clone().add(new Z((.09+s()*.21)*se,.21+s()*.19,b.z>0?-.06:.06));for(let he=1;he<=3;he++){const C=ue.clone().lerp(de,he/4),_=C.clone().add(new Z(se*(.06+.17*s()),s()*.29-.095,(b.z>0?-1:1)*.085));l(C,_,.005,.002),c(_,.114,6),W&&U>2&&s()<.42&&c(_,.065,6,W)}l(ue,de,.009),c(de,.14,9),c(ue,.09,6)}for(const U of[-1,1]){let Y=z;for(let ue=1;ue<=12;ue++){const se=z.clone().addScaledVector(D,ue*U/12);se.y+=.13*Math.sin(ue*.75)+.16*Math.sin(ue*.49+b.x)-.095*s(),l(Y,se,.014);for(let de=0;de<6;de++){const he=se.clone().add(new Z(s()*.38-.19,s()*.66-.36,s()*.36-.18));l(se,he,.004),c(he,.134,8),c(se.clone().lerp(he,.49),.113,5),W&&s()<.71&&c(he,.099,9,W)}Y=se}}}for(const[b,z,D]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1],[27.6,.925,1]])y(new Z(b,Fe(b),z),new Z(b,Fe(b)+2.06,z-.04),new Z(b>27?.81:b===16.63?1.34:b===22?1.02:1.81,0,0),D);y(new Z(28.87,.86,-1.22),new Z(28.68,3.68,-1.19),new Z(1.49,0,0),1),y(new Z(33.73,.66,-2.05),new Z(34.33,2.96,-.89),new Z(0,0,1.32),1),y(new Z(11.27,.77,-5.43),new Z(11.24,2.67,-4.58),new Z(0,0,1.68),1),y(new Z(24.05,.63,1.69),new Z(24.09,2.74,2.16),new Z(0,0,1.23),1);for(let b=32.2;b<34.1;b+=.13){const z=new Z(b,.68,-2.03);for(let D=0;D<13;D++)i(z,D*2.4,.18+s()*.21,.08+s()*.36,.019)}for(let b=16.58;b<20.63;b+=.3){const z=new Z(b,Fe(16.3)+.295,-1.13);for(let D=0;D<9;D++)i(z,D*2.4,.088+s()*.15,.15+s()*.21,.012)}for(const b of[18.52,20.86]){const z=new Z(b,.65,4.1);l(z,z.clone().addScaledVector(r,2.54),.048);for(let D=0;D<10;D++)f(z.clone().addScaledVector(r,.236*D),.36,D>7?.12:.23,13)}const M=new Z(17.86,3.17,3.82);l(new Z(18,.65,3.82),M,.103,.082);for(let b=0;b<14;b++){const z=b*2.4,D=Math.cos(z),W=Math.sin(z);let j=M;for(let U=1;U<=17;U++){const Y=U/17,ue=M.clone().add(new Z(D*Y*1.43,2.37*Y-(1.1+b*.128)*Y*Y,W*Y*1.43));l(j,ue,.013*(1-Y*.8));for(const se of[-1,1])i(ue,z+se*1.24,.38*Math.sin(Math.PI*Y)+.04,-.215*Y,.032);j=ue}}for(const b of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])f(new Z(b,Fe(16.3)+.28,-1.25),.57+s()*.32,.146,18);for(const b of[5.81,7.19,18.76,20.64])for(let z=0;z<5;z++)f(new Z(b,Fe(b)+.05,1.47+z*.125),.25+s()*.13,.092,7)}function Lr(e,o,t){const s=e.painted,n=e.ironBlack,a=e.timberDark;t(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),t(n,33.15,33.4,.193,.21,1.76,1.8),t(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),t(e.brass,33.24,33.29,.193,.21,1.615,1.65),Po(o(s),Array.from({length:25},(l,i)=>{const c=-5.22+i*.052,f=2.98-.4*(c+4.6)**2;return[[11.72,2.69,c],[11.72,f,c],[11.36,f,c],[11.36,2.69,c]]}));for(let l=0;l<12;l++){const i=-5.074+l*.079;t(a,11.51,11.55,i,i+.075,.805,2.73)}t(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const l of[-5.66,-3.39]){t(s,11.65,11.78,l-.63,l+.63,4,5.92),t(a,11.63,11.66,l-.5,l+.5,4.1,5.72);for(let i=0;i<24;i++)t(a,11.592,11.633,l-.48,l+.48,4.11+i*.066,4.161+i*.066);t(s,11.55,11.79,l-.66,l+.66,5.73,5.85)}function r(l,i,c,f,h,g,p){const d=l-c/2,v=l+c/2,w=(y,M,b,z,D,W,j)=>t(y,M,b,i+(g>0?z:-D),i+(g>0?D:-z),f+W,f+j),x=p==="gate";x||w(e.glass,d,v,0,.035,0,h);for(const y of[d-.06,v])w(s,y,y+.06,-.012,x?.11:.122,-.04,h+.065);if(w(s,d-.09,v+.09,0,.11,h,h+.085),w(e.terracotta,d-.08,v+.08,0,.14,-.04,0),p==="grille"){for(let y=d;y<=v;y+=.106)w(n,y,y+.016,.118,.134,0,h);for(const y of[0,.19,h*.53,h-.18,h-.025])w(n,d,v,.104,.126,y,y+.024);for(const y of[d,v-.032])w(n,y,y+.032,.035,.14,0,h);w(a,l-.024,l+.024,.034,.06,0,h);return}const m=Math.ceil(c/.088);for(let y=0;y<m;y++){const M=d+y*c/m;w(y%5===1?e.timberBench:a,M,M+c/m-.003,.034,.063,.01,h)}for(const y of[d,l-.024,v-.048])w(a,y,y+.048,.06,.081,0,h);if(x){for(const y of[.01,h-.13])w(a,d,v,.064,.085,y,y+.112);w(e.brass,v-.14,v-.084,.064,.108,.89,1.04),w(e.steel,v-.22,v-.085,.106,.135,.96,.985)}else for(let y=.07;y<h-.06;y+=.06)w(a,d+.04,v-.04,.061,.09,y,y+.039)}r(12.43,-1.96,.89,.78,2.1,1,"gate"),r(6.5,3.58,.94,.77,1.92,-1,"gate"),r(19.7,4.54,1.54,.65,2,-1,"gate"),r(25.515,1.14,1,.57,2.1,-1,"gate"),r(29.245,1.92,1.05,.87,2.09,-1,"gate"),r(32.49,.61,.83,.57,2.1,-1,"gate");for(const[l,i,c]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])r(l,i,c,1.58,1.55,1,"grille");for(const[l,i,c]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])r(l,i,c,4.19,1.56,1,"shutter");for(const[l,i]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])r(l,i,1.38,4.05,1.63,-1,"shutter");for(const[l,i,c]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])t(s,l,i,c-.22,c+.108,6.18,6.36),t(s,l,i,c-.16,c+.045,6.36,6.47);t(s,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const l of[11.87,12.91])t(a,l,l+.078,-1.8,-1.38,2.89,2.99);t(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),t(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const l of[29.55,31.97]){t(s,l,l+.17,-1.86,-1.67,.59,3.2);for(const i of[.62,1.55,2.89])t(s,l>31&&i<1?32:l-.03,l+.2,-1.9,-1.64,i,i+.08)}Po(o(s),Array.from({length:43},(l,i)=>{const c=Math.cos(Math.PI*(1-i/42)),f=30.845+1.155*c,h=3.12-.63*(1-Math.sqrt(1-c*c));return[[f,h,-2.08],[f,3.15,-2.08],[f,3.15,-1.765],[f,h,-1.765]]})),t(e.soil,27.25,27.94,.875,1.035,.82,.961),t(s,27.19,28,.832,.875,.42,.998);for(const l of[27.19,27.94])t(s,l,l+.06,.875,1.035,.42,.998);for(const[l,i]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])t(s,l,i,.947,1.08,.41,.91),t(s,l,i,.932,1.08,.91,.938);t(s,31.41,31.91,-3.501,-3.48,1.04,1.42),t(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),t(n,31.95,32.02,-1.88,-1.21,2.95,3.006),t(n,31.85,32.09,-1.46,-1.2,2.86,2.95),t(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),t(n,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const l of[31.86,32.056])for(const i of[-1.44,-1.226])t(n,l,l+.02,i,i+.02,2.58,2.89);const u=m1(new be(.19,.082,.054),"eva-oxide");u.name="oxidised-iron";for(let l=0;l<48;l++){let i=function(p,d,v){const w=29.99+Math.cos(p)*d;return[w,Fe(w)+v,-.63+Math.sin(p)*d]},c=function(p,d,v,w){const x=o(u);x.quad(i(f,p,v),i(h,p,v),i(h,d,v),i(f,d,v)),x.quad(i(f,d,w),i(f,d,v),i(h,d,v),i(h,d,w)),p>0&&x.quad(i(h,p,w),i(h,p,v),i(f,p,v),i(f,p,w))};const f=l*Math.PI/24,h=(l+1)*Math.PI/24,g=o(u);g.quad(i(f,0,.003),i(h,.192,.003),i(h,.192,.003),i(f,.192,.003)),g.quad(i(f,.192,-.01),i(f,.192,.003),i(h,.192,.003),i(h,.192,-.01));for(const p of[.033,.073,.113,.146,.181])c(p,p+.008,.007,.003);if(l%3===0){const[p,d,v]=i(f,.166,.003);t(e.steel,p-.005,p+.005,v-.005,v+.005,d-.001,d+.003)}}for(let l=-7;l<=7;l++){const i=29.99+l*.017,c=Math.sqrt(.138**2-(i-29.99)**2);t(u,i-.0025,i+.0025,-.63-c,-.63+c,Fe(i)+.002,Fe(i)+.0055)}for(const[l,i,c]of[[0,9.79,-1.06],[0,R0,1.06],[Kt[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let f=l;f<i;f+=.54){const h=Math.min(i,f+.54);t(s,f,h,c-.06,c+.06,.21,Fe(f)+.114),t(s,f,h,c-.049,c+.049,Fe(f)+.112,Fe(f)+.124)}for(const l of[.45,26.08]){const i=Fe(l);for(let c=0;c<57;c++)t(u,l-.055,l+.055,-1+c*.035,-.982+c*.035,i-.004,i+.007);for(const c of[l-.066,l+.055])t(u,c,c+.011,-1,1,i-.008,i+.008)}for(const[l,i,c]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const f=Fe(l)+(l<4?.075:.007);t(u,l-c/2,l+c/2,i-c*.42,i+c*.42,f-.03,f),t(u,l-c*.46,l+c*.46,i-c*.38,i+c*.38,f,f+.004);for(let h=-5;h<=5;h++){const g=l+h*c*.075;t(u,g-.004,g+.004,i-c*.34,i+c*.34,f+.004,f+.006)}}for(const[l,i]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const c=Fe(l),f=l===1.8?2.83:.61;if(t(e.ironGreen,l-.065,l+.065,i-.065,i+.065,c,c+f),t(e.lanternPane,l-.11,l+.11,i-.11,i+.11,c+f-.16,c+f+.042),t(n,l-.133,l+.133,i-.133,i+.133,c+f+.04,c+f+.086),f>1){for(let h=0;h<9;h++){const g=.18-.017*h;t(n,l-g,l+g,i-g,i+g,c+f+.086+h*.02,c+f+.106+h*.02)}t(e.steel,l-.16,l+.16,i-.02,i+.086,c+2.28,c+2.39)}}}function Fr(e,o=1){const t=new Rt;t.name="W2",t.position.set(at.ox,0,at.oz),t.rotation.y=Math.atan2(-at.az,at.ax);const s=Fn(),n=jn(),a=Nn(),r=new Map;function u(m){return r.has(m)||r.set(m,new qe),r.get(m)}function l(m,y,M,b,z,D,W){u(m).box(y,D,b,M,W,z)}function i(m,y,M,b,z,D=0,W=!1){const j=[y,...N0.filter(Y=>Y>y&&Y<M),M];function U(Y,ue){return[Y,Fe(Y)+D,ue+(W?ht(Y):0)]}for(let Y=1;Y<j.length;Y++){const ue=j[Y-1],se=j[Y];u(m).quadUV(U(ue,b),U(ue,z),U(se,z),U(se,b),[ue,b],[ue,z],[se,z],[se,b])}}let c=0;for(const m of Ie.drains)i(s,c,m-Ie.drainHalfWidth,-1,1),i(e.ironBlack,m-Ie.drainHalfWidth,m+Ie.drainHalfWidth,-1,1),c=m+Ie.drainHalfWidth;i(s,c,Je,-1,1,0,!0);const f=m=>{const[y,M]=We(at,...ae(Vt,Ie.ramp.end,-m));return[y,.5,M]};u(s).quadUV([Je,Fe(Je),ht(Je)-1],[Je,Fe(Je),ht(Je)+1],f(1.05),f(-1.05),[Je,-1],[Je,1],[Je+Ie.gate-Ie.ramp.end,1.05],[Je+Ie.gate-Ie.ramp.end,-1.05]),i(e.lawn,0,9.9,-6,-1,.07);for(const[m,y,M]of[[0,R0,3.6],[Kt[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])i(a,m,y,1,M,.06);for(const[m,y,M]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){i(s,m,y,1,M);for(const b of[m-.11,y])l(n,b,b+.11,1.1,M,.25,Fe(b)+.115)}i(s,20.78,23.61,-1.5,-1),i(s,11.45,16.3,-1.82,-1),i(s,9.9,11.45,-5.15,-1),l(n,9.79,9.9,-6,-1,.26,Fe(9.9)+.12),i(a,9.9,11.45,-6,-5.15,.06),l(n,9.9,11.45,-5.25,-5.15,.26,.918),i(s,24.24,29.5,1,1.24),l(n,24.32,28.55,1.21,3.24,.3,.67);function h(m,y,M,b,z=2){l(n,m,y,M,b,0,Fe((m+y)/2)+z)}h(2.9,3.12,3.6,10.1);for(const m of[6.5,10.84,15.19])h(m,m+.19,3.71,10.4,1.86);h(2.9,6.025,3.49,3.71),h(6.975,15.19,3.49,3.71),h(15.19,15.41,3.6,4.72),h(15.19,18.9,4.51,4.73),h(20.5,24.25,4.51,4.73),l(e.timber,6.025,6.975,3.58,3.67,.73,2.69),l(e.timber,18.9,20.5,4.54,4.65,.6,2.68),h(11.66,11.86,-6.35,-1.801,5.7),h(11.45,11.69,-6.2,-5.075),h(11.45,11.69,-4.125,-1.78),l(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),h(11.69,11.92,-3.52,-1.8,5.68),h(12.94,16.3,-3.52,-1.8,5.68),l(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),l(n,11.92,12.94,-3.52,-1.8,2.91,6.45),l(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),h(16.3,20.78,-3.51,-1.5,5.65),h(23.61,29.54,-3.51,-1.49,5.72),l(n,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[m,y]of[[16.3,20.78],[23.61,29.54]]){l(e.painted,m,y,-1.5,-1,0,Fe(m)+.29);const b=Fe(m)+.29;l(a,m+.066,y-.066,-1.5+.01,-1.078,b,b+.022),l(n,m,y,-1.078,-.992,b,b+.067);for(const z of[m,y-.066])l(n,z,z+.066,-1.5,-1.078,b,b+.067)}h(29.54,29.68,-3.51,-1.8,5.77),h(32,34.2,-3.51,-2.27,5.77),l(n,29.68,32,-3.51,-1.8,3.13,6.31);function g(m,y,M,b,z,D,W=Ie.face.tread){const j=u(e.terracotta),U=[[m,D,M],[m,D,b],[y,D,b],[y,D,M]],Y=U.map(([se,,de])=>[se,z,de]);j.quad(Y[3],Y[2],Y[1],Y[0]);for(let se=0;se<4;se++){const de=(se+1)%4;j.quad(Y[se],Y[de],U[de],U[se])}const ue=u(s);ue.seed=W,ue.quadUV([m,D,M],[m,D,b],[y,D,b],[y,D,M],[m,M],[m,b],[y,b],[y,M]),ue.seed=Ie.face.lane}g(29.68,32,-3.51,-1.8,.3,.82,Ie.face.porch),l(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),l(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),g(29.68,30.82,-1.58,-1.235,.68,.696),g(29.68,30.82,-1.8,-1.56,.804,.82),At(u(e.rubber),[[30.82,.82,-1.8],[30.82,Fe(30.82),ht(30.82)-1],[32,Fe(32),ht(32)-1],[32,.82,-1.8]],0,.32);for(const[m,y,M]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const b=(D,W)=>[D,Fe(D),W],z=D=>ht(D)-1;u(s).quadUV(b(m,M),b(m,z(m)),b(y,z(y)),b(y,M),[m,M-ht(m)],[m,-1],[y,-1],[y,M-ht(y)])}function p(m,y,M,b,z,D){const W=(j,U)=>[j,Fe(j)+z,U];At(u(D),[W(m,b),W(m,ht(m)-1-M),W(y,ht(y)-1-M),W(y,b)],0,.25)}const d=34.18,v=(m,y)=>[m,Fe(m)+.19,y];p(32.08,d-.08,0,-2.27,.17,n),At(u(a),[v(32.08,-2.27),v(32.08,ht(32.08)-1.081),v(d-.08,ht(d-.08)-1.081),v(d-.08,-2.27)],.02);for(const m of[32,d-.08])p(m,m+.08,0,-2.27,.24,n);const w=(m,y)=>[m,Fe(m)+.24,ht(m)-1-y];At(u(n),[w(32.08,.081),w(32.08,0),w(d-.08,0),w(d-.08,.081)],.07),p(d,Je,0,-1.96,.17,n),h(34.18,Je,-2.32,-1.91,2.27);const x=Je-32.94;u(n).obox(32.94+x/2,.85,.985,-.1724,x*1.024,1,0,2.78),i(s,29.5,Je,1,1.5,0,!0),h(24.24,25.01,1.04,1.23,2.08),h(26.02,28.65,1.04,1.23,2.08),h(24.24,24.44,1.23,3.43,2.08),h(24.24,28.65,3.14,3.43,5.68),l(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),Po(u(e.painted),Array.from({length:31},(m,y)=>{const M=24.82+y*.047,b=2.91-.31*(M-25.5)**2;return[[M,2.66,.98],[M,b,.98],[M,b,1.32],[M,2.66,1.32]]}));for(const m of[24.9,26.02])l(n,m,m+.11,.986,1.31,.32,2.69);for(const[m,y]of[[24.24,24.9],[26.13,28.42]])l(n,m,y,1.006,1.262,2.61,2.716);l(n,24.207,24.47,1.262,3.19,2.61,2.716),h(29.84,32.04,.99,3.43,5.68),l(n,28.65,29.84,1.04,3.42,3.01,6.26),l(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),l(e.painted,28.65,29.84,.93,1.96,.45,.71),l(e.painted,28.65,29.84,1.22,1.96,.71,.87),l(n,28.42,28.65,1.04,3.43,.42,6.26),l(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),l(n,32.04,32.94,.46,3.42,2.7,6.26),l(e.terracotta,32.04,32.94,.43,.66,.4,.57),l(n,31.91,32.04,.46,1.02,.31,6.26),l(n,32.94,33.05,.44,1.03,.31,6.26),g(28.65,29.84,.918,1.23,.71,.725),g(28.65,29.84,1.216,1.96,.87,.885),Lr(e,u,l),_r(u,e,o);for(const[m,y]of r){const M=new Ge(y.build(),m);M.name=m===s?"W2-clay":m===n?"W2-lime":m===a?"W2-earth":"W2-"+(Object.keys(e).find(b=>e[b]===m)??(m.name||"leaves")),M.castShadow=M.receiveShadow=!0,t.add(M)}return t}function Zo(e,o,t,s,n,a=n*.86){const[r,u]=ae(o,t,s);return{id:e,x:r,z:u,angle:Math.atan2(o.az,o.ax),along:n,across:a}}const{along:fo,across:ho}=xt.pebbleMat,un={id:"B0",lanes:Et,rectangles:it,mats:[Zo("walkway",Ue,(fo[0]+fo[1])/2,(ho[0]+ho[1])/2,(fo[1]-fo[0])/2,(ho[1]-ho[0])/2),Zo("inner",Be,4.85,0,.76),Zo("miguel",Ke,4.9,0,.8)]};function Qo(e){return{value:new zt(e.ox,e.oz,e.ax,e.az)}}function jr(e){const o=Da(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:Qo(Vt),uSouth:Qo(Mt),uGateway:Qo(et),uDeck:{value:new zt(ze.x0,ze.x1,ze.z0,ze.z1)}}}const qo=s1.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),Nr="elena-south-lawn-west-wall",v0=(e,o)=>ot(e,[o[0]-e[0],o[1]-e[1]]),ko=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function e0(e){return(o,t,s,n,a,r,u)=>{const[l,i]=ae(e,(t+s)/2,(n+a)/2);o.obox(l,i,e.ax,e.az,Math.abs(s-t),Math.abs(a-n),r,u)}}function Jo(e,o,t,s){for(let n=1;n<o.length;n++){const a=o[n-1],r=o[n];e0(v0(a,r))(e,-.012,ko(a,r)+.012,-t/2,t/2,0,s)}}function e1(e,o,t,s,n=!1,a=!1){const r=t/2,u=Math.min(.02,r*.68),l=o.map(([h,g])=>new tt(h,g)),i=[],c=(h,g,p=0)=>{const d=[],v=(w,x,m,y)=>d.push(e.vertex([h.x-g.y*w,x>0?x+p:0,h.y+g.x*w],[-g.y*m,y,g.x*m],w,x));v(-r,0,-1,0);for(const w of[-1,1])for(let x=0;x<=5;x++){const m=(w<0?x:5-x)*Math.PI/10;v(w*(r-u+u*Math.cos(m)),s-u+u*Math.sin(m),w*Math.cos(m),Math.sin(m))}v(r,0,1,0),i.push(d)},f=l.length;l.forEach((h,g)=>{const p=h.clone().sub(l[(g+f-1)%f]).normalize(),d=l[(g+1)%f].clone().sub(h).normalize();if(!n&&(g===0||g===f-1)){if(c(h,g===0?d:p,a&&g===0?Ce:0),a&&g===0){const y=We(Ze,h.x,h.y)[0],M=d.x*Ze.ax+d.y*Ze.az;c(h.clone().addScaledVector(d,(lt-y)/M),d,Ce)}return}const v=Math.atan2(p.cross(d),p.dot(d));if(Math.abs(v)<.001){c(h,d);return}const w=r+.006,x=h.clone().addScaledVector(p,-w*Math.tan(Math.abs(v)/2)),m=x.clone().addScaledVector(new tt(-p.y,p.x),Math.sign(v)*w);for(let y=0;y<=10;y++){const M=v*y/10,b=x.clone().rotateAround(m,M),z=a&&g===1?Ce*We(Ze,b.x,b.y)[0]/lt:0;c(b,new tt(Math.cos(p.angle()+M),Math.sin(p.angle()+M)),z)}}),n&&i.push(i[0]);for(let h=1;h<i.length;h++){const g=i[h-1],p=i[h];for(let d=1;d<g.length;d++)e.tri(g[d-1],g[d],p[d]),e.tri(g[d-1],p[d],p[d-1])}if(!n)for(const h of[i[0].slice().reverse(),i[i.length-1]]){const g=h.map(v=>e.pos.slice(v*3,v*3+3)),p=new Z().subVectors(new Z(...g[1]),new Z(...g[0])).cross(new Z().subVectors(new Z(...g[g.length-1]),new Z(...g[0]))).normalize(),d=g.map(v=>e.vertex(v,[p.x,p.y,p.z],0,v[1]));for(let v=2;v<d.length;v++)e.tri(d[0],d[v-1],d[v])}}function Wr(e,o,t,s,n){const a=new qe;for(const R of qo)a.horizontal(R,.098);const r=new Ge(a.build(),o.lawn);r.name="elena-junction-lawns",r.receiveShadow=!0,t.add(r);const u=new qe;for(const R of s1.borders){const V=R.id==="cervantes-elena-lawn-1-curb",J=V?[qo[0][3],...R.points]:R.points;e1(u,J,.106,.145,!1,V)}const l=s1.regions.find(R=>R.id==="cervantes-lawn-door-path");e.terra.horizontal(l.ring,.006);for(const R of K0.planters)e1(u,R.ring,R.wall,R.height,!0);e1(u,[[5.02,.85],[0,.85],[-1.045,.85],[-1.045,1.17]].map(([R,V])=>ae(Ze,R,V)),.14,.235,!1,!0);const c=new Ge(u.build(),o.lawnLime);c.name="elena-lawn-lime",c.receiveShadow=c.castShadow=!0,t.add(c);const f=(R,V,J,ie,S)=>{const k=e0(R),q=V-J/2,I=V+J/2,E=Math.sign(S);for(let G=0;G<10;G++){const K=q+J*G/10;k(e.timberDark,K,K+J/10-.004,S,S+E*.033,.07,ie)}for(const G of[q-.09,I])k(e.painted,G,G+.09,S,S+E*.085,0,ie+.12);k(e.painted,q-.1,I+.1,S,S+E*.12,ie,ie+.12),k(e.terra,q-.04,I+.04,S,S+E*.2,0,.1),k(e.ironB,I-.17,I-.08,S+E*.03,S+E*.094,1,1.046)};for(const R of a1.walls.filter(V=>V.id.startsWith("elena-south-")))for(let V=1;V<R.points.length;V++){const J=R.points[V-1],ie=R.points[V],S=v0(J,ie),k=ko(J,ie),q=R.thickness/2,I=e0(S);I(e.painted,0,k,-q,q,0,R.height),I(e.painted,-.025,k+.025,-q-.03,q+.03,R.height,R.height+.065);for(const E of R.doors){const[G]=We(S,E.at[0],E.at[1]);G>0&&G<k&&f(S,G,E.width,E.height,-q)}for(const E of Jt.climbers.filter(G=>G.wall===R.id&&G.segment===V-1)){const G=E.side==="west"?1:-1;n.push({p:ae(S,E.from,G*q),q:ae(S,E.to,G*q),n:[G*S.cx,G*S.cz],top:E.height+.24,base:E.height*.46})}if(R.id===Nr&&V===1){const E=Jt.sign;E.plaques.forEach((G,K)=>{const[L,O]=ae(S,E.from+E.plaqueWidth/2+K*(E.plaqueWidth+E.gap),-q);s.push({x:L,z:O,y:E.y,nx:-S.cx,nz:-S.cz,text:G,w:E.plaqueWidth})})}}for(const R of Jt.facade){const V=e0(v0(R.face[0],R.face[1]));for(const J of R.boxes)V(e.painted,J.along[0],J.along[1],-J.out[1],-J.out[0],J.y[0],J.y[1])}const[h,g]=ae(Mt,Jt.lamp.s,Jt.lamp.o);for(const[R,V,J]of[[.14,0,.24],[.063,.24,2.11],[.22,2.11,2.16],[.28,2.45,2.49],[.2,2.49,2.55],[.08,2.55,2.61]])e.ironB.obox(h,g,Mt.ax,Mt.az,R,R,V,J);e.lantern.obox(h,g,Mt.ax,Mt.az,.17,.17,2.16,2.45);for(const R of[-.09,.09])for(const V of[-.09,.09]){const[J,ie]=ae(Mt,Jt.lamp.s+R,Jt.lamp.o+V);e.ironB.obox(J,ie,Mt.ax,Mt.az,.015,.015,2.16,2.46)}const{wall:p,pergola:d,steps:v}=It,[w,x]=p.points,m=v0(w,x);Jo(e.painted,p.points,p.thickness,p.height),Jo(e.painted,p.points,p.thickness+.05,.14),f(m,p.door.along,p.door.width,p.door.height,p.thickness/2);const[y,M]=d.points,b=v0(y,M),z=ko(y,M),D=e0(b),W=d.depth/2,j=d.width/2;for(const R of[0,z])D(e.ironG,R-j/2,R+j/2,-.05,.05,0,d.height),D(e.ironG,R-j,R+j,-.08,.08,0,.18),D(e.painted,R-j,R+j,-W,W,d.height-.1,d.height+.04);const U=new C0;U.moveTo(-.1,0),U.quadraticCurveTo(z/2,.36,z+.1,0),U.lineTo(z+.1,.13),U.quadraticCurveTo(z/2,.49,-.1,.13),U.closePath();const Y=new $0(U,{depth:.094,bevelEnabled:!1,curveSegments:24});Y.rotateY(-Math.atan2(b.az,b.ax));for(const R of[-W,0,W-.094]){const V=new Ge(Y,o.painted),[J,ie]=ae(b,0,R);V.position.set(J,d.height,ie),V.castShadow=V.receiveShadow=!0,t.add(V)}for(let R=0;R<=12;R++){const V=R/12,J=d.height+.105+.18*(1-(2*V-1)**2);D(e.timberDark,V*z-.022,V*z+.022,-W-.06,W+.06,J,J+.05)}const ue=M0.planter,se=w1;Jo(e.painted,[...se,se[0]],ue.wall,ue.height),e.coir.horizontal(se,ue.height-.025);const de=e0(to);de(e.painted,0,v.risers[0],-.41,.41,-.04,.005),v.risers.forEach((R,V)=>{const J=v.risers[V+1]??v.end,ie=Ht*(V+1)/v.count;de(e.painted,R,J,-.41,.41,0,ie),de(e.terra,R+.065,J,-.39,.39,ie,ie+.004)});const he=e0(Vt);_e.risers.forEach((R,V)=>{const J=.5*(V+1)/_e.risers.length;he(e.painted,R,_e.risers[V+1]??_e.end,_e.across[0],_e.across[1],0,J-.005),he(e.painted,R-.015,R+.04,_e.across[0],_e.across[1],J-.045,J+.006)});const C=Bt.gatewayAlong,_=Bt.opening/2,ee=.51+Bt.height;for(const R of[-1,1]){he(e.painted,C-.15,C+.15,R*_,R*(_+Bt.pierWidth),0,ee);for(let V=0;V<=9;V++){const J=C-.95+V*.09;he(e.ironG,J-.01,J+.01,R*.816,R*.842,.54,ee-.08)}for(const V of[.54,.73,1.52,ee-.3,ee-.1])he(e.ironG,C-.97,C-.12,R*.807,R*.85,V,V+.03)}he(e.painted,C-.15,C+.15,-_-Bt.pierWidth,_+Bt.pierWidth,ee,ee+Bt.headHeight),he(e.painted,C-.2,C+.2,-_-.33,_+.33,ee+Bt.headHeight,ee+Bt.headHeight+.07);const le=M0.gateway,[me,ye]=le.points,Ae=v0(me,ye),Ee=e0(Ae),we=v0(M0.lane.from,M0.lane.to),P=-We(we,...me)[1]/(Ae.ax*we.cx+Ae.az*we.cz),[N,te]=le.opening.map(R=>P+R),Q=le.pier;Ee(e.painted,0,N,-.125,.125,0,le.height),Ee(e.painted,te,ko(me,ye),-.125,.125,0,le.height);for(const R of[N-Q.width,te])Ee(e.painted,R,R+Q.width,-.37/2,Q.depth/2,0,Q.height);Ee(e.painted,N,te,-.125,.125,le.height,Q.height),Ee(e.painted,N-.46,te+.46,-.23,.23,Q.height,Q.height+.1);for(let R=0;R<14;R++)Ee(e.ironB,te-.042,te,.11+R*.106,.126+R*.106,.05,1.95);for(const R of[.05,.88,1.92])Ee(e.ironB,te-.046,te,.11,1.51,R,R+.04)}const w1=[...M0.planter.ring,...It.cap.ring.slice(1,-1).reverse()],fn=new Z(0,1,0),po=(e,o,t)=>new Z(o*Math.cos(e),t,o*Math.sin(e));function Ur(e,o){const t=new Rt;t.name="W1-planting";let s=$e(3090);const n=new qe,a=new qe,r=new qe;function u(v,w,x,m,y,M,b,z=2){const D=po(w+Math.PI/2,1,0),W=po(w,x,y);n.seed=b;const j=D.clone().multiplyScalar(8e-4);let U=[v.clone().sub(j),v,v.clone().add(j)];for(let Y=1;Y<=z;Y++){const ue=Y/z,se=v.clone().addScaledVector(W,ue).addScaledVector(fn,-M*ue*ue),de=m*(.035+.965*Math.sin(ue*Math.PI)**.64),he=se.clone().addScaledVector(fn,-.24*de),C=[he.clone().addScaledVector(D,-de),se,he.clone().addScaledVector(D,de)];for(let _=0;_<2;_++)n.quadUV(gt(U[_]),gt(C[_]),gt(C[_+1]),gt(U[_+1]),[_/2,(Y-1)/z],[_/2,ue],[(_+1)/2,ue],[(_+1)/2,(Y-1)/z]);U=C}}const{climber:l,shrub:i,tree:c}=Un(()=>s(),o,(v,w,x,m,y)=>st(a,v,w,x,m,y),u);for(let v=11.82;v<25.6;v+=.245+s()*.1)i(Re(v,-1.245,.678),v,.48+.22*s(),.235);s=$e(4094428816);for(const[v,w,x]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const m=Re(v,-1.76,.67);for(let y=-2;y<=2;y++){const M=m.clone().lerp(Re(v+y*.38,-1.68,.69+w),.62),b=Re(v+y*.43,-1.63+s()*.21,.67+w+s()*.37);l(m,M,b,x)}}s=$e(3092);for(let v=-3;v<=3;v++)l(Re(28.25,-1.76,.68),Re(28.25+v*.18,-1.8,1.46),Re(28.25+v*.41,-1.69,1.87+.17*s()),.91);s=$e(3685289768);for(const v of[19.13,23.93,24.33]){const w=Re(v,-1.36,1.43+s()*.35);st(a,Re(v+.09,-1.39,.67),w,.038,.023);for(let x=0;x<23;x++)u(w,x*2.4,.3+s()*.25,.058,.26+s()*.48,.14+x*.04,.735,8)}s=$e(687629809);const f=Re(7.5,-1.83,2.36);st(r,Re(7.26,-1.85,1.37),f,.165,.121,9);for(let v=0;v<17;v++){const w=v*2.4,x=f.clone().add(po(w,.48,.71-v*.056));st(a,f,x,.026,.015);for(let m=-8;m<=8;m++)u(x,w+m*.123,.69-.003*m*m,.047,.75-v*.044,.25+s()*.31,.33+s()*.29,4)}s=$e(2770714907);for(let v=6.57;v<8.82;v+=.31)i(Re(v,-1.3,1.38),v,.19,.24,.81);s=$e(724199201);const h=Re(11.84,-1.54,1.31);st(r,Re(11.82,-1.54,.684),h,.14,.109,9);for(let v=0;v<19;v++){const w=v*2.4,x=.63+.15*s(),m=.95-.032*v;let y=h;for(let M=1;M<=20;M++){const b=M/20,z=h.clone().add(po(w,x*b,m*b-.38*b*b));if(st(a,y,z,.009,.007,3),M>=3)for(const D of[-1,1])u(z,w+D*1.12,.176*Math.sin(b*2.99),.011,.088,.045,.24);y=z}}s=$e(1164211280);for(const v of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])i(Re(v,-1.45,.68),v,.9+.47*s(),.42,v<13?.81:.91);s=$e(1925033327);const g=Re(13.43,2.26,2.57);c(Re(13.75,2.33,0),g,[Re(13.04,2.37,3.15),Re(13.79,2.13,2.96),Re(13.39,1.76,3.34)]);const p=Le({key:"W1-garden",translucency:!0,surface:`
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
}`});p.side=Zt;const d=new Ge(n.build(),p);d.name="W1-garden",d.castShadow=d.receiveShadow=!0,t.add(d);for(const[v,w,x]of[["W1-bark",a,e.bark],["W1-palmBark",r,e.palmBark]]){const m=new Ge(w.build(),x);m.name=v,m.castShadow=m.receiveShadow=!0,t.add(m)}return t.userData.dispose=()=>{t.removeFromParent();for(const v of t.children)v instanceof Ge&&v.geometry.dispose();p.dispose()},t}class Dt{constructor(o,t,s=!0){X(this,"mats",[]);X(this,"cols",[]);this.geo=o,this.mat=t,this.cast=s}add(o,t){this.mats.push(o.clone()),this.cols.push(t.clone())}build(o){if(!this.mats.length)return null;const t=new Tn(this.geo,this.mat,this.mats.length);for(let s=0;s<this.mats.length;s++)t.setMatrixAt(s,this.mats[s]),t.setColorAt(s,this.cols[s]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=o,t.computeBoundingSphere(),t}}function vo(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],t=[],s=[],n=[];for(const[u,l]of o)t.push(u,l,-Math.abs(u)*.35),s.push(u/e+.5,l),n.push(0,0,1);const a=[];for(let u=1;u<o.length-1;u++)a.push(0,u,u+1);const r=new jt;return r.setAttribute("position",new He(t,3)),r.setAttribute("normal",new He(n,3)),r.setAttribute("uv",new He(s,2)),r.setIndex(a),r.computeVertexNormals(),r}function t1(e=.16,o=.5){const t=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],s=[],n=[];for(const[u,l]of t)s.push(u,l,-Math.abs(u)*o-l*l*.12),n.push(u/e+.5,l);const a=[];for(let u=1;u<t.length-1;u++)a.push(0,u,u+1);const r=new jt;return r.setAttribute("position",new He(s,3)),r.setAttribute("uv",new He(n,2)),r.setIndex(a),r.computeVertexNormals(),r}function o1(e=3){const o=[],t=[],s=[];for(let a=0;a<e;a++){const r=a/e*Math.PI*2,u=o.length/3,l=[[0,0,0]];for(let i=0;i<=6;i++){const c=(i/6-.5)*1.6,f=1-Math.abs(c)*.3,h=r+c*.55;l.push([Math.cos(h)*f,Math.sin(h)*f,.25+Math.abs(c)*.1])}for(const i of l)o.push(i[0],i[2],i[1]),t.push(.5+i[0]*.5,.5+i[1]*.5);for(let i=1;i<l.length-1;i++)s.push(u,u+i,u+i+1)}const n=new jt;return n.setAttribute("position",new He(o,3)),n.setAttribute("uv",new He(t,2)),n.setIndex(s),n.computeVertexNormals(),n}function Vr(e=22,o=.75){const t=[],s=[],n=[],r=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),s.push(.45,0,.55,0,.55,.3,.45,.3),n.push(r,r+1,r+2,r,r+2,r+3);for(let l=0;l<e;l++){const i=(l/(e-1)-.5)*Math.PI*1.25,c=Math.sin(i),f=Math.cos(i),h=.028,g=t.length/3,p=v=>-v*v*.18*(.6+Math.abs(i)),d=4;for(let v=0;v<=d;v++){const w=v/d,x=w*o,m=h*(1-w*.6),y=c*x,M=.55+f*x,b=p(w)+Math.abs(c)*.05*w;t.push(y-f*m,M+c*m,b,y+f*m,M-c*m,b-.01),s.push(0,w,1,w)}for(let v=0;v<d;v++){const w=g+v*2;n.push(w,w+1,w+3,w,w+3,w+2)}}const u=new jt;return u.setAttribute("position",new He(t,3)),u.setAttribute("uv",new He(s,2)),u.setIndex(n),u.computeVertexNormals(),u}function $r(e=2.6,o=34){const t=[],s=[],n=[],a=i=>new Z(0,e*(.42*Math.sin(i*Math.PI*.62)-.3*i*i),-i*e),r=i=>a(Math.min(1,i+.01)).sub(a(Math.max(0,i-.01))).normalize();{const c=t.length/3;for(let f=0;f<=14;f++){const h=f/14,g=a(h),p=.035*(1-h*.8);t.push(g.x-p,g.y+.01,g.z,g.x+p,g.y+.01,g.z),s.push(.45,h,.55,h)}for(let f=0;f<14;f++){const h=c+f*2;n.push(h,h+1,h+3,h,h+3,h+2)}}const u=new Z(0,1,0);for(let i=0;i<o;i++){const c=.1+i/o*.88,f=a(c),h=r(c);for(const g of[-1,1]){const p=(.7*Math.sin(Math.min(1,c*1.05+.08)*Math.PI)+.14)*(.9+.2*((i*7+(g>0?3:0))%5)/5),d=new Z(g*.78,.3-c*.35,0).addScaledVector(h,.5).normalize(),v=t.length/3,w=3;for(let x=0;x<=w;x++){const m=x/w,y=f.clone().addScaledVector(d,p*m).addScaledVector(u,-.22*p*m*m),M=.042*(1-m*.75);t.push(y.x-h.x*M,y.y-h.y*M,y.z-h.z*M,y.x+h.x*M,y.y+h.y*M+.004,y.z+h.z*M),s.push(0,m,1,m)}for(let x=0;x<w;x++){const m=v+x*2;n.push(m,m+1,m+3,m,m+3,m+2)}}}const l=new jt;return l.setAttribute("position",new He(t,3)),l.setAttribute("uv",new He(s,2)),l.setIndex(n),l.computeVertexNormals(),l}const hn=new _t,dn=new An,pn=new Ps,vn=new Z,mn=new Z;function Ve(e,o,t,s,n,a,r,u,l){pn.set(n,a,r,"YXZ"),dn.setFromEuler(pn),vn.set(o,t,s),mn.set(u,u,u),hn.compose(vn,dn,mn),e.add(hn,l)}function ft(e,o=0){return o===1?new be(A(e,.04,.075),A(e,.12,.2),A(e,.03,.055)):o===2?new be(A(e,.09,.15),A(e,.18,.27),A(e,.045,.08)):new be(A(e,.05,.11),A(e,.15,.27),A(e,.03,.065))}function mo(e){return new be(A(e,.55,.78),A(e,.015,.05),A(e,.2,.36))}function Br(e,o,t,s,n=[]){const a=new Rt;a.name="foliage",a.add(Ur(e,t));const r=$e(20261212),u=new Dt(vo(),e.leaves),l=new Dt(vo(.55),e.leaves),i=new Dt(vo(.7),e.leaves),c=new Dt(o1(3),e.bracts),f=new Dt(o1(5),e.bracts,!1),h=new Dt(Vr(),e.fronds),g=new Dt($r(),e.fronds),p=new Dt(t1(.16),e.fronds),d=new Dt(t1(.05,.2),e.leaves,!1),v=[],w=[],x=new Dt(o1(3),e.bracts,!1),m=new Dt(vo(.5),e.bark,!1),y=new Dt(t1(.035,.15),e.leaves,!0),M=$e(4242),b=new qe,z=[],D=[],W=[],j=[],U=[],Y=Math.max(.3,t),ue=(S,k,q,I,E,G,K,L,O=z)=>{const $=Math.hypot(I-S,E-k,G-q),fe=new Ct(L,K,$,7,1,!0);fe.translate(0,$/2,0);const B=new Z(I-S,E-k,G-q).normalize();fe.applyQuaternion(new An().setFromUnitVectors(new Z(0,1,0),B)),fe.translate(S,k,q),O.push(fe)},se=(S,k,q,I,E)=>{const G=new P1(I,I>.3?2:1),K=G.getAttribute("position");for(let L=0;L<K.count;L++){const O=new Z().fromBufferAttribute(K,L),$=1+.055*Math.sin(18*O.x+13*O.y+22*O.z+S);K.setXYZ(L,O.x*$,O.y*$*E,O.z*$)}G.translate(S,k,q),v.push(G)},de=(S,k,q,I,E,G,K=u,L=.09,O,$=r)=>{se(S,k,q,I*.94,.85);const fe=Math.round(E*Y);for(let B=0;B<fe;B++){const H=$()*2-1,ce=$()*Math.PI*2,ne=I*(.79+.14*Math.cbrt($())),oe=Math.sqrt(1-H*H)*Math.cos(ce),re=Math.sqrt(1-H*H)*Math.sin(ce),Me=S+oe*ne,xe=k+H*ne*.85,T=q+re*ne;if(!(xe<.02))if(O&&$()<O.frac)Ve(O.sc,Me,xe,T,$()*6,$()*6,$()*6,O.size*A($,.7,1.3),O.col());else{const F=Math.atan2(oe,re);Ve(K,Me,xe,T,Math.acos(Math.max(-1,Math.min(1,H)))+A($,-.5,.5),F+A($,-.6,.6),A($,-.6,.6),L*A($,.75,1.25),ft($,G))}}};for(const S of n)de(S.x,S.y,S.z,S.r,Math.round(S.n*1.6),1,u,.092,S.flower==="red"?{col:()=>new be(.72,A(r,.01,.05),.03),frac:.14,sc:f,size:.032}:void 0);const he=$e(2202),[C,_]=ae(Ue,9.66,-.94);ue(C,De,_,C,2.43,_,.055,.034);for(let S=0;S<58;S++){const k=A(he,.18,1.95);Ve(p,C,2.43,_,-k,S*2.4,0,A(he,.48,.83),ft(he,2))}for(let S=0;S<16;S++){const[k,q]=ae(Ue,A(he,10,12.8),A(he,-1,1));de(k,A(he,3.12,3.54),q,A(he,.36,.67),280,2,u,.12,void 0,he)}const ee=$e(3164);for(let S=0;S<7;S++){const k=1.45+S*.64,q=-145.1-.5036*k-1.32,I=52.7-.864*k+.77,E=A(ee,.39,.7);ue(q,0,I,q,E,I,.095,.073);for(let G=0;G<19;G++)Ve(h,q,E,I,-A(ee,.2,1.32),2.4*G+S,0,A(ee,.51,.86),ft(ee,2))}for(const S of[-1,1])for(const k of[1.3,2.2,4.7,5.6,6.5,7.4]){const[q,I]=ae(et,k,S*.97);for(const E of[-.23,0,.23])for(let G=0;G<32;G++)Ve(p,q+E*et.ax,.313,I+E*et.az,-A(ee,.18,1.35),2.4*G,0,A(ee,.25,.49),ft(ee,2).multiplyScalar(G%4?1:2.4))}const le=U1.trees[0],[me,ye]=le.point;ue(me,0,ye,me,1.55,ye,.068,.044),de(me,1.65,ye,.65,820,1,u,.08),j.push({x:me,z:ye,r:.14});const Ae=()=>l1([...[u,l,i,c,f,h,g,p,d,x,m,y].flatMap(S=>[S.mats,S.cols]),j,U,v,w,z,D,W,b.idx]),Ee=o.beds;for(let S=0;S<Ee.length;S++){const k=Ee[S];if(k.width<.3)continue;const[q,I]=We(Mt,k.x,k.z),E=q>.7&&q<2.2&&I<0&&I>-1.55,G=k.lane==="cervantes"&&(E||c1(k.x,k.z))?Ae():void 0,K=Ee[S-1];K&&K.lane===k.lane&&Math.hypot(K.x-k.x,K.z-k.z)<.9;const L=Math.floor(k.s/6.5)+(k.nx>0?100:0),O=$e(L*7919+k.lane.length*31)(),$=k.width;{const fe=Math.min(.42,$*.55),B=[new be(.85,.8,.72),new be(.75,.22,.42),new be(.45,.3,.75),new be(.9,.55,.08)][Math.floor($e(L*31+7)()*4)];$>.8&&S%3===1&&de(k.x,.45,k.z,Math.min(.5,$*.4),180,0,u,.08),de(k.x,.18,k.z,fe,150,0,u,.07,{col:()=>B.clone().multiplyScalar(A(r,.8,1.1)),frac:.16,sc:f,size:.026})}{const fe=k.lane==="garden"?De:0,B=-k.nz,H=k.nx;if(S%2===0&&$>.35){const ne=new i1(1,12,6,0,Math.PI*2,0,Math.PI/2);ne.scale(Math.min(.6,$*.6),.2+.06*M(),.45),ne.rotateY(Math.atan2(k.nx,k.nz)),ne.translate(k.x,fe+.08,k.z),w.push(ne);const oe=$e(S*977+L)();if(oe<.5){const re=Math.min(.62,$*.5)*A(M,.85,1.15);de(k.x,fe+.14+re*.75,k.z,re,560,0,u,.095,M()<.35?{col:()=>new be(.9,.86,.8),frac:.06,sc:f,size:.02}:void 0,M)}else if(oe<.72){const re=oe>.56,Me=Math.round(120*Y);for(let xe=0;xe<Me;xe++){const T=M()*Math.PI*2,F=Math.sqrt(M())*Math.min(.32,$*.4),ve=k.x+Math.cos(T)*F,pe=k.z+Math.sin(T)*F,Pe=A(M,.5,.9)*(1-F*.8),Xe=new be(A(M,.12,.2),A(M,.2,.28),A(M,.12,.18));Ve(y,ve,fe+.1,pe,A(M,-.35,.35)+(F>.2?.2:0),M()*6.3,A(M,-.3,.3),Pe,Xe),re&&M()<.45&&Ve(f,ve+A(M,-.03,.03),fe+.1+Pe*.95,pe+A(M,-.03,.03),M()*6,M()*6,M()*6,.022,new be(A(M,.32,.42),A(M,.2,.26),A(M,.62,.78)))}}else{for(let Me=0;Me<16;Me++){const xe=Me/16*Math.PI*2+M()*.3,T=Me<5?A(M,.15,.4):A(M,.6,1.15),F=new be(A(M,.17,.22),A(M,.26,.32),A(M,.22,.27));Ve(p,k.x,fe+.16,k.z,-T,xe,0,A(M,.75,1),F)}j.push({x:k.x,z:k.z,r:.3})}}const ce=Math.round(A(M,2,6)*Y);for(let ne=0;ne<ce;ne++){const oe=$/2+.16+Math.pow(M(),2)*.4,re=A(M,-.35,.35),Me=k.x-k.nx*oe+B*re,xe=k.z-k.nz*oe+H*re;M()<.7?Ve(x,Me,fe+.004,xe,-Math.PI/2+A(M,-.2,.2),M()*6.3,0,A(M,.025,.04),mo(M)):Ve(m,Me,fe+.006,xe,-Math.PI/2+A(M,-.25,.25),M()*6.3,0,A(M,.05,.08),new be(A(M,.45,.6),A(M,.3,.4),A(M,.12,.18)))}}if(O<.2){const fe=.75+.35*$e(L*13)(),B=new B0(.62,fe,Math.min($,.95)*.9);B.lookAt(new Z(k.nx,0,k.nz)),B.translate(k.x,fe/2,k.z),v.push(B);const H=340;for(let ce=0;ce<H*Y;ce++){const ne=r(),oe=A(r,-.3,.3),re=Math.min($,.95)*.45,Me=ne<.35?A(r,-re,re):(ne<.7?-1:1)*(re-.002),xe=k.x-k.nz*oe+k.nx*Me,T=k.z+k.nx*oe+k.nz*Me,F=ne<.35?fe-.002:A(r,.05,fe);Ve(l,xe,F,T,A(r,-1.5,1.5),r()*6.3,A(r,-1,1),.065*A(r,.8,1.2),ft(r,1))}}else if(O<.62){if(S%2===0){const fe=Math.min(.55,$*.55),B=O<.52;de(k.x,fe*.95,k.z,fe,160,0,u,.07,B?{col:()=>new be(A(r,.3,.4),A(r,.45,.55),A(r,.75,.9)),frac:.22,sc:f,size:.018}:{col:()=>new be(.75,A(r,.02,.06),.04),frac:.08,sc:f,size:.025})}}else if(O<.8){if(S%2===0){const fe=Math.round(16*Y);for(let B=0;B<fe;B++){const H=r()*Math.PI*2,ce=A(r,.3,1.1);Ve(i,k.x+A(r,-.2,.2),A(r,.05,.3),k.z+A(r,-.2,.2),-ce,H,0,A(r,.22,.38),ft(r,0))}}}else if(O<.88&&S%6===0&&$>.6){for(let fe=0;fe<3;fe++){const B=fe/3*Math.PI*2+r(),H=A(r,.38,.5);de(k.x+Math.cos(B)*.22,H*.95+A(r,0,.25),k.z+Math.sin(B)*.22,H,200,0,u,.075,{col:()=>new be(.9,.86,.78),frac:.05,sc:f,size:.02})}j.push({x:k.x,z:k.z,r:.35})}else de(k.x,.18,k.z,.3,90,0,u,.07);G==null||G()}{((I,E,G,K,L)=>{for(let O=0;O<L*Y;O++){const $=M()*E,B=(M()<.5?-1:1)*(G-.03-Math.pow(M(),3)*.4),H=I.ox+I.ax*$+I.cx*B,ce=I.oz+I.az*$+I.cz*B;M()<.62?Ve(x,H,K+.006,ce,-Math.PI/2+A(M,-.45,.45),M()*6.3,A(M,-.3,.3),A(M,.04,.065),mo(M).multiplyScalar(A(M,.85,1.25))):Ve(m,H,K+.012,ce,-Math.PI/2+A(M,-.6,.6),M()*6.3,A(M,-.6,.6),A(M,.07,.11),new be(A(M,.42,.58),A(M,.28,.38),A(M,.1,.16)))}})(Ke,ct,Ne,Ce,64);const k=$e(60613);((I,E,G,K,L,O)=>{for(let $=0;$<O;$++){const fe=A(k,E,G),H=($%2===0?-1:1)*(K-A(k,.28,.8)),ce=Math.round(A(k,7,15));for(let ne=0;ne<ce;ne++){const oe=Math.pow(k(),.7)*A(k,.16,.32),re=k()*Math.PI*2,Me=fe+Math.cos(re)*oe*1.6,xe=Math.max(-K+.22,Math.min(K-.22,H+Math.sin(re)*oe)),T=I.ox+I.ax*Me+I.cx*xe,F=I.oz+I.az*Me+I.cz*xe;if(k()<.72)Ve(x,T,L+.006+ne*4e-4,F,-Math.PI/2+A(k,-.3,.3),k()*6.3,A(k,-.25,.25),A(k,.075,.11),mo(k).multiplyScalar(A(k,1,1.3)));else{const pe=k()<.5?new be(A(k,.5,.62),A(k,.33,.42),A(k,.1,.15)):new be(A(k,.32,.42),A(k,.2,.26),A(k,.08,.12));Ve(m,T,L+.02,F,-Math.PI/2+A(k,-.7,.7),k()*6.3,A(k,-.9,.9),A(k,.11,.16),pe)}}}})(Ke,1,ct-.3,Ne,Ce,3)}for(const S of o.climbers){const k=S.q[0]-S.p[0],q=S.q[1]-S.p[1],I=Math.hypot(k,q);if(I<1)continue;const E=k/I,G=q/I,[K,L]=Nt(...S.p),O=K>29&&K<29.6&&L<-1.7&&L>-2.1,$=K>8&&K<26.1&&Math.abs(L)<2.3||O?Ae():void 0,fe=Math.max(1,Math.floor(I/3.2));for(let B=0;B<fe;B++){if(r()>.8&&S.base===void 0)continue;const H=(B+.5)*(I/fe)+(S.base===void 0?A(r,-.6,.6):0),ce=S.base===void 0?A(r,1.4,2.6):I,ne=S.p[0]+E*(S.stemAt??H)+S.n[0]*.12,oe=S.p[1]+G*(S.stemAt??H)+S.n[1]*.12;if(s(ne,oe,.05))continue;const re=0;ue(ne-S.n[0]*.06,re,oe-S.n[1]*.06,ne-S.n[0]*.04,S.top*.7,oe-S.n[1]*.04,.045,.028);for(let xe=0;xe<2;xe++){const T=A(r,-.5,.5);r(),ue(ne-S.n[0]*.04,S.top*.45,oe-S.n[1]*.04,ne+E*T-S.n[0]*.03,S.top-A(r,.3,.6),oe+G*T-S.n[1]*.03,.018,.01)}const Me=Math.round(ce*62*Y);for(let xe=0;xe<Me;xe++){const T=A(r,-.5,.5)*ce,F=Math.pow(r(),.7),ve=S.top+.2-F*(S.base===void 0?Math.min(2.4,S.top*.85):S.top-S.base)*(.55+.45*Math.cos(T*1.4));if(ve<.25)continue;const pe=.08+A(r,0,.3)*(1-F*.6)+(ve>S.top-.25?A(r,-.35,.05):0),Pe=A(r,.14,.26),Xe=r(),Qe=Math.round(A(r,14,26)),yt=mo(r);Xe<.25&&yt.setRGB(A(r,.42,.55),A(r,.01,.03),A(r,.08,.14));for(let ut=0;ut<Qe+14;ut++){const Wt=A(r,-1,1)*Pe,I0=A(r,-1,.6)*Pe,_0=A(r,-.4,1)*Pe,jo=S.p[0]+E*(H+T+Wt)+S.n[0]*(pe+_0),oo=ve+I0,No=S.p[1]+G*(H+T+Wt)+S.n[1]*(pe+_0);if(!(oo<.15)&&!(s(jo,No,-.05)&&oo<2))if(ut<Qe){const ts=yt.clone().multiplyScalar(A(r,.8,1.15));Ve(c,jo,oo,No,r()*6,r()*6,r()*6,A(r,.045,.07),ts)}else Ve(u,jo,oo,No,r()*6,r()*6,r()*6,A(r,.08,.12),ft(r,1))}}for(const xe of[1.2,2,2.8]){if(S.base!==void 0||xe>S.top-.15||xe<re+.3)continue;const T=S.p[0]+E*H+S.n[0]*.035,F=S.p[1]+G*H+S.n[1]*.035;b.obox(T,F,E,G,ce+.4,.008,xe-.004,xe+.004)}U.push({x:ne,z:oe,kind:"cicada"})}$==null||$()}const we=(S,k,q,I,E)=>{if(s(S,k,.3))return;const G=$e(Math.round(S*1009+k*1709)),K=$e(Math.round(k*1777+S*379)),L=new Z(S+A(G,-.14,.14),q*.49,k+A(G,-.14,.14));ue(S,0,k,L.x,L.y,L.z,.16,.11);const O=E?6:5;for(let $=0;$<=O;$++){const fe=$*2*Math.PI/O+A(G,-.25,.25),B=$===O?0:I*A(G,.36,.52),H=new Z(S+Math.cos(fe)*B,q*($===O?.87:A(G,.65,.78)),k+Math.sin(fe)*B);ue(L.x,L.y,L.z,H.x,H.y,H.z,.084,.043);for(let ce=0;ce<6;ce++){const ne=fe+ce*2.4,oe=I*A(G,.11,.27),re=H.clone().add(new Z(oe*Math.cos(ne),I*A(G,-.025,.21),oe*Math.sin(ne)));ue(H.x,H.y,H.z,re.x,re.y,re.z,.034,.012);const Me=I*A(G,.14,.21);se(re.x,re.y,re.z,Me*.82,.84);for(let xe=0;xe<18;xe++){const T=xe*2.4+ne,F=(xe+.5)/9-1,ve=Math.sqrt(1-F*F),pe=new Z(Math.cos(T)*ve,F*.84,Math.sin(T)*ve).multiplyScalar(Me),Pe=re.clone().addScaledVector(pe,.53),Xe=re.clone().add(pe);ue(re.x,re.y,re.z,Xe.x,Xe.y,Xe.z,.011,.004);for(let Qe=0;Qe<Math.ceil(6+6*Y);Qe++){const yt=Xe.clone().lerp(Pe,K()*.42);Ve(u,yt.x,yt.y,yt.z,A(K,.55,2.25),Math.PI/2-T+A(K,-1.35,1.35),A(K,-.75,.75),A(K,.1,.18),ft(K,ce%3===0?2:0))}}}}j.push({x:S,z:k,r:.3}),U.push({x:S,z:k,kind:"cicada"})},P=(S,k,q)=>{const I=S+A(r,-.4,.4),E=k+A(r,-.4,.4);ue(S,0,k,I,q,E,.26,.2,D),ue(I,q-.6,E,I,q+.15,E,.3,.34,D);const G=26;for(let K=0;K<G;K++){const L=K%3===0,O=L?A(r,.35,.75):A(r,-.45,.1),$=K*2.399+r()*.25;Ve(g,I,q+(L?.12:0),E,O,$,A(r,-.15,.15),(L?.75:1)*A(r,.9,1.15),ft(r,2))}j.push({x:S,z:k,r:.35})},N=(S,k,q)=>{ue(S,0,k,S,q*.3,k,.12,.1);const I=new Ct(.06,.5,q-.7,10,6),E=I.getAttribute("position");for(let K=0;K<E.count;K++){const L=E.getY(K)/(q-.7)+.5,O=Math.sin(Math.min(1,(1-L)*1.25)*Math.PI*.5)*.5+.04,$=Math.atan2(E.getZ(K),E.getX(K)),fe=O*(.9+.15*Math.sin($*5+L*9));E.setXYZ(K,Math.cos($)*fe,E.getY(K),Math.sin($)*fe)}I.computeVertexNormals(),I.translate(S,.7+(q-.7)/2,k),v.push(I);const G=Math.round(1700*Y);for(let K=0;K<G;K++){const L=r(),O=.6+L*(q-.6),$=.55*Math.sin(Math.min(1,(1-L)*1.25)*Math.PI*.5)*(.85+.25*r())+.05,fe=r()*Math.PI*2;Ve(l,S+Math.cos(fe)*$,O,k+Math.sin(fe)*$,A(r,-1.2,0),fe+Math.PI/2,A(r,-.5,.5),A(r,.13,.18),ft(r,1))}};we(-149.3,37,4.6,2.6,!0),we(-147.2,42.8,4.2,2.4,!0),we(-168.46,11.7,6,3.4,!1),we(-163,15.9,5.2,3,!1),we(-175.35,7,4.4,3,!0),we(-157.2,61.8,4,2.2,!0),we(-139,47,5,3,!1),we(-166.5,79.7,4.2,2.4,!0);const te=Ae();P(-188.4,75.6,9),te();for(const[S,k,q]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])P(S,k,q);for(const[S,k,q]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])N(S,k,q);const Q=(S,k,q)=>{for(let E=0;E<34;E++){const G=E/34,K=.15+G*1.15,L=new be(A(r,.1,.14),A(r,.2,.25),A(r,.15,.19));Ve(p,S,.04,k,-K,E*2.399+r()*.2,0,q*(1.05-G*.45)*A(r,.9,1.1),L)}j.push({x:S,z:k,r:.35*q+.2})},R=(S,k,q=1)=>{for(let I=0;I<12;I++){const E=r()*6.3,G=A(r,.1,.6);ue(S,0,k,S+Math.sin(E)*Math.sin(G)*.5*q,Math.cos(G)*.5*q,k+Math.cos(E)*Math.sin(G)*.5*q,.012*q,.01*q),Ve(p,S+Math.sin(E)*Math.sin(G)*.5*q,Math.cos(G)*.5*q,k+Math.cos(E)*Math.sin(G)*.5*q,-G-.2,E,A(r,-.3,.3),A(r,.5,.75)*q,ft(r,0))}for(let I=0;I<4;I++){const E=S+A(r,-.25,.25),G=A(r,.85,1.1)*q,K=k+A(r,-.25,.25);ue(S,0,k,E,G,K,.009*q,.005*q),Ve(f,E,G,K,0,r()*6,1.4,.06,new be(.8,.28,.03))}j.push({x:S,z:k,r:.4})};P(-169.9,11.6,5.4),P(-169.7,28.4,4.3),R(-178.87,26.5,2.4),R(-178.15,26.19,2.1),R(-172.2,28.4),Q(-178,28.1,.75),Q(-183.1,12.5,.9),Q(-169.4,12.2,.7);const V=(S,k,q,I,E,G,K=0)=>{const L=Math.hypot(q-S,I-k),O=(q-S)/L,$=(I-k)/L,fe=new B0(L-K,E-.08,G-.1);fe.rotateY(-Math.atan2($,O)),fe.translate((S+q-K*O)/2,(E-.08)/2,(k+I-K*$)/2),v.push(fe);const B=Math.round(L*G*260*Y);for(let H=0;H<B;H++){const ce=A(r,0,L-K),ne=r();let oe=A(r,-.5,.5)*G,re=A(r,.05,E);ne<.4?re=E+A(r,-.04,.02):oe=(ne<.7?-.5:.5)*G+A(r,-.03,.03),Ve(l,S+O*ce-$*oe,re,k+$*ce+O*oe,A(r,-1.5,1.5),r()*6.3,A(r,-1,1),.07*A(r,.8,1.2),ft(r,1))}for(let H=.3;H<L-K;H+=.6)j.push({x:S+O*H,z:k+$*H,r:G*.5+.05})};for(const[S,k,q]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){V(...ae(Ze,S,1.23),...ae(Ze,k,1.23),q,.59);for(let I=S+.28;I<k;I+=.47){const[E,G]=ae(Ze,I,1.11);de(E,q-.1,G,.24,95,0,u,.072,{col:()=>new be(.36,.45,.84),frac:.24,sc:f,size:.043})}}for(const S of[-1,1]){const k=ae(et,-.3,S*1.6),q=ae(et,-3.7,S*1.6);V(...k,...q,S>0?1.1:.74,.68)}V(ze.x0+.6,ze.z1-.55,ze.x1-2.2,ze.z1-.55,.85,.7),V(ze.x0+.5,ze.z0+.8,ze.x0+.5,ze.z1-2.6,.95,.7),V(ze.x0+1.2,ze.z0+.5,ze.x1-3,ze.z0+.5,.8,.6);{const S=Math.round(9e3*Y);for(let k=0;k<S;k++){const q=A(r,ze.x0+.9,ze.x1-.3),I=A(r,ze.z0+.9,ze.z1-1);if(h1(q,I))continue;const E=new be(A(r,.05,.1),A(r,.12,.2),A(r,.025,.045));Ve(d,q,0,I,A(r,-.35,.35),r()*6.3,A(r,-.3,.3),A(r,.06,.11),E)}}for(const S of U1.trees.slice(1)){const[k,q]=S.point;ue(k,0,q,k,S.trunk+.54,q,.065,.04),de(k,S.trunk+S.crownHeight/2,q,S.crown/2,960,1,u,.076),j.push({x:k,z:q,r:.15})}for(const S of Jt.cypresses)N(S.at[0],S.at[1],S.height);for(const S of K0.planters){const k=(S.o[0]+S.o[1])/2;V(...ae(Mt,S.s[0],k),...ae(Mt,S.s[1],k),S.planting.height,.34);for(let q=S.s[0]+.2;q<S.s[1];q+=.37){const[I,E]=ae(Mt,q,k);de(I,A(ee,1.14,1.38),E,.245,126,0,u,.068,{col:()=>new be(.85,.15,.025),frac:.12,sc:f,size:.044})}}for(const S of qo){const[k,q,I,E]=S;for(let G=0;G<3800*Y;G++){const K=r(),L=r(),O=$=>(1-L)*(k[$]+(q[$]-k[$])*K)+L*(E[$]+(I[$]-E[$])*K);Ve(d,O(0),.098,O(1),A(r,-.38,.38),r()*6.28,0,A(r,.035,.076),ft(r,2))}}for(const S of[-1,1]){const[k,q]=ae(Be,-1.55,S*1.34);for(let G=0;G<24;G++)Ve(i,k,Ce+.08,q,-A(ee,.14,.83),G*2.4,0,A(ee,.65,1.42),ft(ee,0));const[I,E]=ae(Be,wt-1.65,S*.83);b.obox(I,E,1,0,.013,.013,2.82,3.46),de(I,2.78,E,.36,325,1,u,.075);for(let G=0;G<6;G++){const K=G*2.39;for(let L=0;L<11;L++)Ve(u,I+Math.cos(K)*.22,2.73-L*.05,E+Math.sin(K)*.22,2.1,K+L,0,.135,ft(ee,0))}}P(-122.57,81.95,7.1),we(-138.07,82.45,4.3,2.2,!0),we(-142.07,86.45,5.7,3.4,!1),we(-139.07,98.45,5.5,2.6,!1);for(const[S,k]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])R(S,k,2.6);V(-138.64,90.42,-134.84,98.71,1.44,.8);for(let S=0;S<32;S++){const k=S/32,q=-138.39+k*3.68,I=90.36+k*8.22;de(q,A(ee,1.27,1.48),I,A(ee,.21,.32),90,1,u,.085,{col:()=>new be(.71,.024,.04),frac:.085,sc:f,size:.057})}V(-134.96,98.59,-136.61,99.59,1.42,.66);for(let S=0;S<9;S++)de(-134.95-S*.2,1.37,98.66+S*.12,.235,80,1,u,.08,{col:()=>new be(.71,.024,.04),frac:.09,sc:f,size:.055});V(-135.95,83.3,-125,82.1,1.15,.65),V(-124.9,82.1,-118.3,83.5,1.14,.69),V(-118.2,86.22,-117.1,93.57,1.04,.85),V(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[S,k]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])R(S,k,2.38);we(-112.4,84.9,5.7,3.3,!1),P(-111.8,89.3,8.7),N(-115.2,86.8,5.4);const J=[u.build("leaves"),l.build("hedge-leaves"),i.build("big-leaves"),c.build("bougainvillea"),f.build("flowers"),h.build("fan-palms"),g.build("feather-palms"),p.build("blades"),d.build("lawn-tufts"),x.build("fallen-petals"),m.build("dry-leaves"),y.build("herbs")];if(b.vertexCount){const S=new Ge(b.build(),e.ironBlack);S.castShadow=!0,S.receiveShadow=!0,a.add(S)}for(const S of J)S&&a.add(S);const ie=(S,k,q)=>{if(!S.length)return;const I=w0(S),E=new Ge(I,k);E.castShadow=!0,E.receiveShadow=!0,E.name=q,a.add(E)};return ie(z,e.bark,"trunks"),ie(D,e.palmBark,"palm-trunks"),ie(W,e.foliageCore,"hedge-cores"),ie(v,e.foliageCore,"foliage-cores"),ie(w,e.soilMound,"soil-mounds"),{group:a,obstacles:j,emitters:U}}function w0(e){const o=[],t=[],s=[],n=[];for(const r of e){const u=(r.index,r),l=o.length/3,i=u.getAttribute("position"),c=u.getAttribute("normal"),f=u.getAttribute("uv");for(let h=0;h<i.count;h++)o.push(i.getX(h),i.getY(h),i.getZ(h)),c?t.push(c.getX(h),c.getY(h),c.getZ(h)):t.push(0,1,0),f?s.push(f.getX(h),f.getY(h)):s.push(0,0);if(u.index)for(let h=0;h<u.index.count;h++)n.push(u.index.getX(h)+l);else for(let h=0;h<i.count;h++)n.push(l+h);r.dispose()}const a=new jt;return a.setAttribute("position",new He(o,3)),a.setAttribute("normal",new He(t,3)),a.setAttribute("uv",new He(s,2)),a.setIndex(o.length/3>65535?new Pn(n,1):new Dn(n,1)),a.computeBoundingSphere(),a}let D0=[],V0=[];function gn(e,o,t,s,n=28){const a=new En(e.map(([r,u])=>new tt(r,u)),n);return a.translate(o,t,s),a}function x1(e,o,t=0){for(const s of Et)if(l0(s,e,o).d<=s.hw+t)return!0;for(const s of it)if(pt(s,e,o,t))return!0;return e>ze.x0-t&&e<ze.x1+t&&o>ze.z0-t&&o<ze.z1+t}function Hr(){const e=[];for(const t of Et)for(const s of pr(t,t.front))e.push([dt(s)]);e.push([dt(Gt(Ue,-2.6,vt+.01,-Te-.3,Te+.3))]);for(const{side:t,bays:s}of L1)for(const n of s)e.push([dt(Gt(Ue,n-G0/2-.04,n+G0/2+.04,t*(Te+.25),t*(Te+Ao+.12)))]);e.push([dt(Gt(Ue,Ye.a0,Ye.a1,-Ye.hw,Ye.hw))]),e.push([dt(Gt(Ue,rt.a0-.01,rt.a1+.3,-1.7-.32,rt.hw+.32))]),e.push([dt(Gt(Ke,-1,ct+1.05,-Ne-.3,Ne+.3))]),e.push([dt([[ze.x0,ze.z0],[ze.x1,ze.z0],[ze.x1,ze.z1],[ze.x0,ze.z1]])]);for(const t of qo)e.push([dt(t)]);e.push([dt(R1)]),e.push([dt(Gt(to,-.4,4.55,-.6,.6))]),e.push([dt(Gt(Be,-1.2,wt+1.3,-1.65,1.65))]);const o=[];for(let t=0;t<20;t++)o.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return e.push([dt(o)]),e}function dt(e){const o=e.map(n=>[n[0],n[1]]),t=o[0],s=o[o.length-1];return(t[0]!==s[0]||t[1]!==s[1])&&o.push([t[0],t[1]]),o}function wn(e,o,t){for(const s of e){if(!Yt(o,t,s[0]))continue;let n=!1;for(let a=1;a<s.length;a++)Yt(o,t,s[a])&&(n=!0);if(!n)return!0}return!1}function x0(e){return(o,t,s,n,a,r,u)=>{const l=(t+s)/2,i=(n+a)/2,c=e.p[0]+e.d[0]*l+e.n[0]*i,f=e.p[1]+e.d[1]*l+e.n[1]*i;o.obox(c,f,e.d[0],e.d[1],Math.abs(s-t),Math.abs(a-n),r,u)}}function Or(e,o,t,s,n,a){const r=(g,p)=>[o.p[0]+o.d[0]*g+o.n[0]*p,o.p[1]+o.d[1]*g+o.n[1]*p],u=r(t,.02),l=r(s,.02),i=r(s,a),c=r(t,a),f=n-a*.38;e.awning.quad([u[0],n,u[1]],[c[0],f,c[1]],[i[0],f,i[1]],[l[0],n,l[1]]),e.awning.quad([c[0],f,c[1]],[c[0],f-.2,c[1]],[i[0],f-.2,i[1]],[i[0],f,i[1]]);const h=x0(o);for(const g of[t+.05,s-.05])h(e.ironB,g-.01,g+.01,0,a,f-.02,f)}function Yr(e,o,t,s,n){const a=x0(o),r=n/2;Xt(e,a,t,.85,s+.1,s+2.15),a(e.timberDark,t-r,t+r,0,.95,s-.12,s);for(const p of[t-r+.1,t,t+r-.1])a(e.timberDark,p-.05,p+.05,0,.85,s-.3,s-.12);a(e.timber,t-r,t+r,.88,.95,s+.95,s+1);for(let p=t-r+.04;p<=t+r-.03;p+=.12)a(e.ironB,p-.009,p+.009,.9,.92,s,s+.95);for(const p of[-1,1]){a(e.timber,t+p*r-.035,t+p*r+.035,0,.95,s+.95,s+1);for(let d=.08;d<.9;d+=.12)a(e.ironB,t+p*r-.009,t+p*r+.009,d-.009,d+.009,s,s+.95)}const u=(p,d)=>[o.p[0]+o.d[0]*p+o.n[0]*d,o.p[1]+o.d[1]*p+o.n[1]*d],l=s+2.55,i=u(t-r-.15,0),c=u(t+r+.15,0),f=u(t+r+.15,1.15),h=u(t-r-.15,1.15),g=Math.hypot(1.15,.42);e.roof.quadUV([h[0],l-.42,h[1]],[f[0],l-.42,f[1]],[c[0],l,c[1]],[i[0],l,i[1]],[0,0],[n+.3,0],[n+.3,g],[0,g]),e.soffit.quad([i[0],l-.05,i[1]],[c[0],l-.05,c[1]],[f[0],l-.46,f[1]],[h[0],l-.46,h[1]]),a(e.terra,t-r-.15,t+r+.15,1.08,1.15,l-.5,l-.42);for(const p of[-1,1])a(e.timberDark,t+p*(r+.05)-.05,t+p*(r+.05)+.05,0,1.05,l-.5,l-.42),a(e.timberDark,t+p*(r+.05)-.04,t+p*(r+.05)+.04,0,.08,l-1.1,l-.42)}function n1(e,o,t,s){const n=s-.51,[a,r]=ae(o,t,0);for(const u of[-.077,.077])for(const l of[-.077,.077])ke(e.ironB,o,t+u-.006,t+u+.006,l-.006,l+.006,n,n+.245);ke(e.pane,o,t-.074,t+.074,-.074,.074,n,n+.245),ke(e.ironB,o,t-.09,t+.09,-.09,.09,n-.012,n+.01),D0.push(gn([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],a,n+.245,r)),D0.push(gn([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],a,n-.07,r))}function xn(e,o,t,s,n,a,r,u){const l=[o.d[0]*Math.cos(r)*u+o.n[0]*Math.sin(r),o.d[1]*Math.cos(r)*u+o.n[1]*Math.sin(r)],i=o.p[0]+o.d[0]*t+o.n[0]*.03,c=o.p[1]+o.d[1]*t+o.n[1]*.03,f=i+l[0]*(s/2),h=c+l[1]*(s/2),g=[l[0]*u,l[1]*u];e.timber.obox(f,h,g[0],g[1],s,.035,n,n+.06),e.timber.obox(f,h,g[0],g[1],s,.035,a-.06,a);for(const p of[-1,1])e.timber.obox(f+l[0]*p*(s/2-.025),h+l[1]*p*(s/2-.025),g[0],g[1],.05,.035,n,a);for(let p=n+.08;p<a-.08;p+=.055)e.timber.obox(f,h,g[0],g[1],s-.08,.026,p,p+.035)}function bt(e,o,t,s,n,a,r,u=e.timber){o(u,t,t+.05,r,r+.035,n,a),o(u,s-.05,s,r,r+.035,n,a),o(u,t,s,r,r+.035,n,n+.06),o(u,t,s,r,r+.035,a-.06,a);for(let i=n+.08;i<a-.08;i+=.055)o(u,t+.04,s-.04,r+.005,r+.035-.004,i,i+.035)}function b1(e,o,t,s,n,a,r){const u=s/2+.06,l=.016;for(let i=t-u+.05;i<=t+u-.04;i+=.105)o(e.ironG,i-l/2,i+l/2,r-l,r,n-.02,a+.02);for(const i of[n+.05,(n+a)/2,a-.05])o(e.ironG,t-u,t+u,r-l*1.4,r+.004,i-.012,i+.012),o(e.ironG,t-u-.01,t-u+.01,.01,r,i-.01,i+.01),o(e.ironG,t+u-.01,t+u+.01,.01,r,i-.01,i+.01);for(let i=n+.2;i<a-.1;i+=.3)o(e.ironG,t-u-.008,t-u+.008,.02,r,i-.008,i+.008),o(e.ironG,t+u-.008,t+u+.008,.02,r,i-.008,i+.008);o(e.painted,t-u-.08,t+u+.08,0,r+.07,a+.03,a+.1),o(e.painted,t-u-.04,t+u+.04,0,r+.04,a+.1,a+.15),o(e.terra,t-u-.05,t+u+.05,0,r+.05,n-.1,n-.03)}let zo=[];function Qn(e,o,t,s){e({obox:(a,r,u,l,i,c,f)=>zo.push([a,r,f,s])},o-.01,o+.01,0,.002,t,t+.01)}function Xt(e,o,t,s,n,a){const r=s/2;Qn(o,t,n-.11,r+.08);const u=.17;o(e.glass,t-r,t+r,-.02,.006,n,a),o(e.painted,t-r-.12,t-r,0,u,n-.02,a+.12),o(e.painted,t+r,t+r+.12,0,u,n-.02,a+.12),o(e.painted,t-r-.12,t+r+.12,0,u,a,a+.12),o(e.painted,t-r-.17,t+r+.17,0,u-.03,a+.12,a+.17),o(e.timberDark,t-.02,t+.02,0,.02,n,a),o(e.timberDark,t-r,t+r,0,.02,n+(a-n)*.62,n+(a-n)*.62+.04),o(e.terra,t-r-.14,t+r+.14,0,u+.07,n-.06,n),o(e.painted,t-r-.1,t+r+.1,0,u-.02,n-.11,n-.06)}function Xr(e,o,t,s,n){const a=s/2,r=2.12,u=n()<.7?e.timber:e.timberDark;o(u,t-a,t+a,-.04,0,0,r);const l=s>1.15?2:1,i=s/l;for(let c=0;c<l;c++){const f=t-a+c*i;for(let h=0;h<3;h++){const g=.18+h*.64;o(u,f+.09,f+i-.09,0,.022,g,g+.52)}o(e.ironB,f+i*(c===0?.85:.15)-.015,f+i*(c===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,t-a-.09,t-a,-.04,.1,0,r+.09),o(e.timberDark,t+a,t+a+.09,-.04,.1,0,r+.09),o(e.timberDark,t-a-.09,t+a+.09,-.04,.1,r,r+.09),o(e.painted,t-a-.24,t-a-.09,0,.2,0,r+.24),o(e.painted,t+a+.09,t+a+.24,0,.2,0,r+.24),o(e.painted,t-a-.24,t+a+.24,0,.2,r+.09,r+.24),o(e.terra,t-a-.05,t+a+.05,0,.34,0,.11),o(e.ceramic,t+a+.32,t+a+.54,0,.015,1.55,1.72),o(e.coir,t-a+.08,t+a-.08,.36,.86,0,.018),o(e.timberDark,t-a+.06,t+a-.06,.34,.36,0,.02),o(e.painted,t-a-.4,t-a-.32,0,.025,1.18,1.28),o(e.painted,t-a-.385,t-a-.335,0,.012,1.28,2.2),n()<.55&&(o(e.ironG,t+a+.3,t+a+.58,0,.1,1,1.32),Qn(o,t+a+.44,1,.13),o(e.ironB,t+a+.34,t+a+.54,.1,.106,1.24,1.26))}function Jn(e,o,t,s){o(e.painted,t-.13,t+.13,0,.03,s-.08,s+.08);for(let n=-2;n<=2;n++)o(e.ironB,t-.1,t+.1,0,.035,s+n*.028-.006,s+n*.028+.006)}function y1(e,o,t,s){o(e.painted,t-.045,t+.045,.04,.13,.12,s-.15);for(let n=.6;n<s-.3;n+=1.2)o(e.ironB,t-.06,t+.06,0,.05,n,n+.03);o(e.painted,t-.05,t+.12,.04,.16,0,.14),o(e.painted,t-.11,t+.11,0,.2,s-.22,s-.12),o(e.painted,t+.16,t+.42,0,.09,.55,.88)}function Kr(e,o,t){const s=x0(o),n=o.len;if(n<2.4)return;const a=Math.max(1,Math.floor((n-.6)/2.7)),r=n/a,u=_n.some(({facade:i})=>[o.p,o.q].every(([c,f])=>i.some(([h,g])=>Math.hypot(c-h,f-g)<.001))),l=o.H>4.5;for(let i=0;i<a;i++){const c=r*(i+.5),f=t(),h=f<.62&&t()<.55;!u&&f<.62?(Xt(e,s,c,.8,1,2),h?(bt(e,s,c-.41,c-.01,1.01,1.99,.03,e.shutterG),bt(e,s,c+.01,c+.41,1.01,1.99,.03,e.shutterG)):(bt(e,s,c-.98,c-.56,1.01,1.99,0,e.shutterG),bt(e,s,c+.56,c+.98,1.01,1.99,0,e.shutterG))):!u&&f<.8&&(Xt(e,s,c,.5,1.45,1.95),b1(e,s,c,.5,1.45,1.95,.1)),l&&t()<.85&&(Xt(e,s,c,.8,3.55,4.75),t()<.5?(bt(e,s,c-.98,c-.56,3.56,4.74,0,e.shutterG),bt(e,s,c+.56,c+.98,3.56,4.74,0,e.shutterG)):(bt(e,s,c-.41,c-.01,3.56,4.74,.03,e.timber),bt(e,s,c+.01,c+.41,3.56,4.74,.03,e.timber))),t()<.3&&Jn(e,s,c+.9,.3)}n>3&&t()<.6&&y1(e,s,n-.25,o.H)}function Zr(e,o,t,s,n){e.stucco.obox(o,t,1,0,.6,.48,s,s+n),e.painted.obox(o,t,1,0,.7,.58,s+n,s+n+.06);for(const a of[-1,1])e.painted.obox(o+a*.24,t,1,0,.1,.4,s+n+.06,s+n+.3);e.terra.obox(o,t,1,0,.8,.66,s+n+.3,s+n+.36),e.roof.obox(o,t,1,0,.74,.6,s+n+.36,s+n+.44)}function Qr(e,o,t,s){Xt(e,o,t,.85,s+.1,s+2.15),o(e.painted,t-.85,t+.85,0,.55,s-.1,s),o(e.ironB,t-.85,t+.85,.5,.54,s+.92,s+.96);for(let n=t-.82;n<=t+.83;n+=.11)o(e.ironB,n-.007,n+.007,.515,.53,s,s+.93);o(e.ironB,t-.86,t-.84,0,.54,s+.92,s+.96),o(e.ironB,t+.84,t+.86,0,.54,s+.92,s+.96)}function es(e,o,t,s,n,a){o(e.ironB,t-.015,t+.015,0,.26,s+.33,s+.36),o(e.ironB,t-.04,t+.04,0,.02,s+.2,s+.42),o(e.lantern,t-.07,t+.07,.17,.31,s,s+.28),o(e.ironB,t-.095,t+.095,.145,.335,s+.28,s+.33),o(e.ironB,t-.05,t+.05,.19,.29,s+.33,s+.38),o(e.ironB,t-.08,t+.08,.16,.32,s-.04,s);const r=a.p[0]+a.d[0]*t+a.n[0]*.24,u=a.p[1]+a.d[1]*t+a.n[1]*.24;n.push({x:r,y:s+.14,z:u,hanging:!1})}function Jr(e,o,t,s){const n=x0(o),a=o.len;if(a<1.4)return;const r=Math.max(1,Math.floor((a-.6)/2.5)),u=a/r,l=o.H>4.5;for(let i=0;i<r;i++){const c=u*(i+.5),f=t();if(f<.42?(Xt(e,n,c,.95,.85,1.95),t()<.6&&(bt(e,n,c-.46,c-.01,.86,1.94,.008),bt(e,n,c+.01,c+.46,.86,1.94,.008)),b1(e,n,c,.95,.85,1.95,.26),t()<.5&&Jn(e,n,c+.85,.32)):f<.62?Xr(e,n,c,t()<.5?1:1.4,t):f<.78&&(Xt(e,n,c,.6,1.25,1.85),b1(e,n,c,.6,1.25,1.85,.12)),o.kind==="pool"&&f<.78&&t()<.6&&Or(e,o,c-Math.min(1,u*.42),c+Math.min(1,u*.42),2.45,1.15),l&&o.kind==="pool"&&t()<.5)Yr(e,o,c,3.3,Math.min(1.9,u*.8));else if(l){const h=t();if(h<.55){Xt(e,n,c,.9,3.55,4.85);const g=bn(t)*1.3+.15,p=bn(t)*1.3+.15;xn(e,o,c-.58,.46,3.55,4.85,Math.PI-g,1),xn(e,o,c+.58,.46,3.55,4.85,p,1)}else h<.75?Qr(e,n,c,3.3):h<.85&&(Xt(e,n,c,.9,3.55,4.85),bt(e,n,c-.46,c-.01,3.56,4.84,.06),bt(e,n,c+.01,c+.46,3.56,4.84,.06))}i%3===1&&t()<.7&&es(e,n,Math.min(a-.3,c+u*.5),2.25,s,o)}a>3&&t()<.75&&y1(e,n,.25,o.H),a>7&&t()<.5&&y1(e,n,a-.25,o.H)}function bn(e){return e()}function ei(e,o){const t=x0(o);t(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),t(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function go(e,o,t=1){const n=Math.max(.7,Math.min(2.2,t)),a=(.55+n)*.4,r=o.H-.06,u=(p,d)=>[o.p[0]+o.d[0]*p+o.n[0]*d,o.p[1]+o.d[1]*p+o.n[1]*d],l=u(-.05,.55),i=u(o.len+.05,.55),c=u(o.len+.05,-n),f=u(-.05,-n),h=Math.hypot(.55+n,a);e.roof.quadUV([l[0],r,l[1]],[i[0],r,i[1]],[c[0],r+a,c[1]],[f[0],r+a,f[1]],[0,0],[o.len+.1,0],[o.len+.1,h],[0,h]),e.soffit.quad([i[0],r-.05,i[1]],[l[0],r-.05,l[1]],[f[0],r+a-.05,f[1]],[c[0],r+a-.05,c[1]]),e.soffit.quad([l[0],r-.05,l[1]],[i[0],r-.05,i[1]],[c[0],r+a-.05,c[1]],[f[0],r+a-.05,f[1]]);const g=x0(o);for(let p=.18;p<o.len-.1;p+=.5)g(e.timberDark,p-.04,p+.04,0,.55-.12,r-.13,r-.05);g(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,r-.12,r-.02),g(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,r-.025,r+.06);{const[p,d]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let v=.1;v<0;v+=.21){const w=new Ct(.036,.04,.05,12,1,!1);w.rotateX(Math.PI/2),w.rotateY(Math.atan2(o.n[0],o.n[1])),w.translate(p+o.d[0]*v-o.n[0]*.028,r+.018,d+o.d[1]*v-o.n[1]*.028),V0.push(w)}}g(e.stucco,-.05,o.len+.05,-n-.14,-n+.02,o.H-.1,r+a),g(e.terra,-.06,o.len+.06,-n-.12,-n+.1,r+a-.02,r+a+.07),g(e.terra,-.06,o.len+.06,-n-.08,-n+.06,r+a+.07,r+a+.12);for(const p of[-.05,o.len+.05]){const d=u(p,.55),v=u(p,-n);e.stucco.quad([d[0],r-.05,d[1]],[v[0],r-.05,v[1]],[v[0],r+a-.03,v[1]],[d[0],r-.03,d[1]]),e.stucco.quad([d[0],r-.03,d[1]],[v[0],r+a-.03,v[1]],[v[0],r-.05,v[1]],[d[0],r-.05,d[1]])}}function S0(e,o,t,s,n,a,r,u){const l=new C0;l.moveTo(-t,s),l.lineTo(-a,s),l.lineTo(-a,r),l.absarc(0,r,a,Math.PI,0,!0),l.lineTo(a,s),l.lineTo(t,s),l.lineTo(t,n),l.lineTo(-t,n),l.lineTo(-t,s);const i=new $0(l,{depth:u,bevelEnabled:!1,curveSegments:28}),[c,f]=ae(e,o,0),h=new _t().makeBasis(new Z(e.az,0,-e.ax),new Z(0,1,0),new Z(e.ax,0,e.az));return h.setPosition(c,0,f),i.applyMatrix4(h),i}function ke(e,o,t,s,n,a,r,u){const[l,i]=ae(o,(t+s)/2,(n+a)/2);e.obox(l,i,o.ax,o.az,s-t,a-n,r,u)}function ti(e){const o=new qe,t=new Rt;t.name="architecture";const s=new qe,n={stucco:new qe,painted:new qe,glass:new qe,timber:new qe,timberDark:new qe,ironG:new qe,ironB:new qe,terra:new qe,eaveClay:new qe,roof:new qe,lantern:new qe,ceramic:new qe,rubber:new qe,soffit:new qe,pane:new qe,awning:new qe,shutterG:new qe,coir:new qe,hose:new qe},a=[],r=[],u=[],l=[],i=ot(Pt.origin,Pt.along),c=[];D0=[],V0=[],zo=[];const f=Hr();for(const P of ea)f.push([dt(P)]);const h=on.filter(P=>!P.passage||P.passage==="Calle Elena covered walkway").map(P=>[dt(P.ring),...P.holes.map(dt)]);let g=[];try{g=j1.difference(j1.union(h[0],...h.slice(1)),...f)}catch(P){console.warn("pilot: clipping failed",P),g=h.map(N=>N)}const p=(P,N)=>{for(const te of on)if(Yt(P,N,te.ring)){const Q=d0(te.id)/4294967296;return te.floors>=2?5.75+Q*.5:te.floors===1?3.15+Q*.3:2.6}return 5.9};for(const P of g){const N=P[0];if(Math.abs(bo(N))<1.5)continue;let te=0,Q=0;for(const ie of N)te+=ie[0],Q+=ie[1];te/=N.length,Q/=N.length;let R=p(te,Q);if(!Yt(te,Q,N)){const ie=N[0],S=N[1];R=p((ie[0]+S[0])/2+.01,(ie[1]+S[1])/2+.01)}n.stucco.seed=d0(String(te.toFixed(1)))%997/997;const V=$e(d0(te.toFixed(1)+"/"+Q.toFixed(1)))()<.62,J=P.map((ie,S)=>{const k=ie.slice(0,-1),q=bo(k);return(S===0?q>0:q<0)?k:k.slice().reverse()});for(const ie of J)for(let S=0;S<ie.length;S++){const k=ie[S],q=ie[(S+1)%ie.length],I=q[0]-k[0],E=q[1]-k[1],G=Math.hypot(I,E);if(G<.05)continue;const K=[I/G,E/G],L=[K[1],-K[0]],[O,$]=We(at,(k[0]+q[0])/2,(k[1]+q[1])/2);(O>-2&&O<32&&Math.abs($)<12?s:n.stucco).quad([q[0],-.02,q[1]],[k[0],-.02,k[1]],[k[0],R,k[1]],[q[0],R,q[1]],0,-.02);const B=(k[0]+q[0])/2+L[0]*.5,H=(k[1]+q[1])/2+L[1]*.5;if(ta(B,H))continue;let ce="back";for(const T of Et)l0(T,B,H).d<T.front+.6&&(ce="lane");B>ze.x0&&B<ze.x1&&H>ze.z0&&H<ze.z1&&(ce="pool");{const T=H>68?v1:p1,F=T[0]-B,ve=T[1]-H,pe=Math.hypot(F,ve);ce==="back"&&pe<30&&(F*L[0]+ve*L[1])/pe>.55&&G>2.5&&(ce="pool")}const ne=pt(it[0],B,H,.6)||pt(it[1],B,H,.8)||pt(it[3],B,H,.8);ne&&(ce="back");const re=Hs(B,H)?l1([...Object.values(n).map(T=>T.idx),D0,V0,r,zo]):void 0,Me={p:k,q,d:K,n:L,len:G,H:R,kind:ce};let xe=.2;{const T=(k[0]+q[0])/2,F=(k[1]+q[1])/2;for(;xe<8&&Yt(T-L[0]*xe,F-L[1]*xe,N);)xe+=.2}if(ce==="back"&&!ne&&ie===J[0]&&G>2.4){const T=(k[0]+q[0])/2+L[0]*1.6,F=(k[1]+q[1])/2+L[1]*1.6;let pe=T>W0.x0-12&&T<W0.x1+12&&F>W0.z0-12&&F<W0.z1+12&&!wn(g,T,F);for(const Pe of it)pt(Pe,T,F,.6)&&(pe=!1);pe&&Kr(n,Me,$e(d0("b"+k[0].toFixed(2)+","+k[1].toFixed(2))))}if(ce==="lane"||ce==="pool"){const T=$e(d0(k[0].toFixed(2)+","+k[1].toFixed(2)));Jr(n,Me,T,r),T()<.35&&G>2&&u.push({p:k,q,n:L,top:Math.min(R,3.2)})}S<0||ie!==J[0]||(V||ce==="lane"||ce==="pool"?G>.8&&go(n,Me,xe/2-.05):G>.3&&ei(n,Me)),re==null||re()}if(V&&Math.abs(bo(N))>28&&Yt(te,Q,N)){const ie=$e(d0("ch"+te.toFixed(1))),S=te+(ie()-.5)*1.5,k=Q+(ie()-.5)*1.5;Yt(S,k,N)&&Zr(n,S,k,R-.1,1.7+ie()*.5)}try{n.painted.horizontal(J[0],R,!0,void 0,J.slice(1))}catch{}}const d=Ue,v=6.15,w=vt;n.painted.horizontal(Gt(d,0,w,-Te-.26,Te+.26),X0,!1),ke(n.stucco,d,0,w,-Te-.3,Te+.3,X0,v);const{risers:x,rampLength:m,rampAcross:y}=xt.level;ke(n.terra,d,x[2]+.04,w,-Te,y[0],0,De-.001),ke(n.terra,d,xt.level.rampLength,w,y[0],Te,0,De-.001),ke(n.terra,d,Ye.a0,Ye.a1,-Ye.hw,Ye.hw,0,De-.001);const M=De/x.length;for(let P=0;P<2;P++){const N=x[P];ke(n.painted,d,N,x[P+1],-Te,y[0],0,(P+1)*M-.03),ke(n.terra,d,N+.04,x[P+1],-Te,y[0],(P+1)*M-.03,(P+1)*M),ke(n.painted,d,N,N+.04,-Te,y[0],(P+1)*M-.03,(P+1)*M+.004)}ke(n.painted,d,x[2],x[2]+.04,-Te,y[0],0,De+.004);{const P=y[0],N=Te,te=ae(d,0,P),Q=ae(d,0,N),R=ae(d,m,P),V=ae(d,m,N);n.rubber.quad([te[0],.005,te[1]],[Q[0],.005,Q[1]],[V[0],De,V[1]],[R[0],De,R[1]]),n.painted.quad([te[0],0,te[1]],[R[0],0,R[1]],[R[0],De,R[1]],[te[0],.005,te[1]])}const b=[];b.push(S0(d,-.3,Te+.3,0,v,Te-.05,1.72,.3)),b.push(S0(d,w-.3,Te+.3,De-.01,v,1.15,De+1.42,.32));for(const[P,N]of[[w-.36,w-.3],[w+.02,w+.08]])for(const te of[-1,1])ke(n.painted,d,P,N,te*1.15,te*Te,De+1.37,De+1.45);for(const P of[-1,1])ke(n.painted,d,w-.36,w+.08,P*1.15-.04,P*1.15+.04,De+1.37,De+1.45);for(const P of[-1,1])ke(n.painted,d,-.36,-.28,P*(Te-.05),P*(Te+.3),1.67,1.75);const z=Ye;ke(n.stucco,d,z.a0,z.a1+.3,-z.hw-.3,-z.hw,0,3.4),ke(n.stucco,d,z.a0,z.a1+.3,z.hw,z.hw+.3,0,3.4);const D=f0.opening/2+f0.pierWidth/2,W=De+f0.height,j=z.a1;for(const P of[-D,0,D]){const N=f0.pierWidth/2;ke(n.painted,d,j-.13,j+.13,P-N,P+N,De,W),ke(n.painted,d,j-.17,j+.17,P-N-.04,P+N+.04,W-.12,W)}ke(n.painted,d,j-.14,j+.14,-z.hw,z.hw,W,W+f0.headHeight);for(const P of[-1,1]){const N=P*D/2,te=(D-f0.pierWidth)/2;for(let Q=-4;Q<=4;Q++){const R=N+Q*(te-.02)/4;ke(n.ironG,d,j-.02,j+.02,R-.011,R+.011,De+.04,W-.08)}for(const Q of[.05,.95,1.84,2.05])ke(n.ironG,d,j-.034,j+.034,N-te,N+te,De+Q,De+Q+.045)}const U=rt,Y=De+2.25;for(const P of[-1,1]){ke(n.stucco,d,U.a0,U.a1+.3,P*U.hw,P*(U.hw+.3),0,Y),ke(n.painted,d,U.a0,U.a1+.3,P*(U.hw-.04),P*(U.hw+.34),Y,Y+.07),ke(n.painted,d,U.a0+.3,U.a1-.3,P*U.path,P*(U.path+.1),De,De+.16);const N=ae(d,P>0?U.a0+.4:U.a1-.4,P*U.hw),te=ae(d,P>0?U.a1-.4:U.a0+.4,P*U.hw);u.push({p:N,q:te,n:[-d.cx*P,-d.cz*P],top:Y+.05});for(let Q=U.a0+.6;Q<U.a1-.4;Q+=.6){const[R,V]=ae(d,Q,P*(U.path+U.hw)/2+P*.05);l.push({x:R,z:V,nx:d.cx*P,nz:d.cz*P,width:U.hw-U.path-.12,lane:"garden",s:Q})}}ke(n.terra,d,U.a0,U.a1+.3,-1.7,U.hw,0,De-.001),ke(n.painted,d,U.a1,U.a1+.2,-1.7,U.hw,De,Y),u.push({p:ae(d,z.a0+.2,z.hw),q:ae(d,z.a1-.2,z.hw),n:[-d.cx,-d.cz],top:3.4}),u.push({p:ae(d,z.a1-.2,-z.hw),q:ae(d,z.a0+.2,-z.hw),n:[d.cx,d.cz],top:3.4});const ue=[],se=(P,N,te,Q)=>{const[R,V]=ae(d,P,N);ue.push(new i1(Q,14,10).translate(R,De+te,V))};for(const{side:P,along:N,width:te,height:Q,bays:R}of L1){const V=(E,G,K,L,O,$,fe)=>ke(E,d,G,K,P*Te-Math.max(P*L,P*O),P*Te-Math.min(P*L,P*O),De+$,De+fe),J=N-te/2,ie=N+te/2,S=6.55,k=G0/2,q=R[0]-k,I=R[1]+k;for(const[E,G]of[[0,q],[R[0]+k,J-.1],[ie+.1,R[1]-k],[I,S-.44],[S+.44,w]])V(n.painted,E,G,-Ao-.06,0,-De,2.65);V(n.painted,q,I,-.025,.016,-.04,Mo),V(n.painted,J-.1,ie+.1,-.3,0,Q+.08,2.65),n.painted.horizontal(Gt(d,J-.1,ie+.1,P*Te,P*(Te+.27)),De+Q+.08,!1),V(n.terra,J-.1,ie+.1,-.26,-.025,0,Mo);for(const E of R){const G=E-k,K=E+k,L=Ao,O=Mo;V(n.terra,G,K,-L-.04,-.025,0,O);const $=new C0;$.moveTo(-k,2.1),$.quadraticCurveTo(0,2.32,k,2.1),$.lineTo(k,2.65),$.lineTo(-k,2.65),$.closePath();const fe=new $0($,{depth:L+.05,bevelEnabled:!1,curveSegments:18}),[B,H]=ae(d,E,P*Te+Math.min(P,0)*(L+.05));fe.applyMatrix4(new _t().makeBasis(new Z(d.ax,0,d.az),new Z(0,1,0),new Z(d.cx,0,d.cz)).setPosition(B,De,H));const ce=new Ge(fe,e.painted);ce.castShadow=ce.receiveShadow=!0,t.add(ce);const ne=(oe,re,Me,xe,T,F,ve)=>V(oe,E+re,E+Me,xe-L,T-L,O+F,O+ve);ne(n.timberDark,-k,k,-.07,-.015,0,2.14),ne(n.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const oe of[-1,1])ne(n.timberDark,oe*.438-.023,oe*.438+.023,-.016,.036,0,2.045),ne(n.timber,oe*.373-.036,oe*.373+.036,.007,.026,.02,1.98);for(const oe of[.02,.82,1.9])ne(n.timber,-.34,.34,.007,.026,oe,oe+.08);for(let oe=0;oe<6;oe++){const re=-.33+oe*.11;ne(n.timberDark,re,re+.106,.008,.017,.1,1.9)}ne(n.glass,-.117,.117,.017,.02,1.23,1.49);for(const oe of[-.11,0,.11])ne(n.ironG,oe-.01,oe+.01,.021,.047,1.18,1.54),ne(n.ironG,-.18,.18,.04,.059,1.35+oe,1.37+oe);se(E-.32,P*(Te+L-.05),O+.86,.034),V(n.painted,E-.37,E+.37,-.82,-.14,O,O+.004);for(let oe=0;oe<9;oe++){const re=E-.32+.08*oe;V(n.ceramic,re-.026,re+.026,-.207,-.155,O+.004,O+.006)}for(const oe of[-1,1])for(let re=0;re<7;re++){const Me=E+oe*.327,xe=-.28-re*.08;V(n.ceramic,Me-.026,Me+.026,xe,xe+.05,O+.004,O+.006)}V(n.coir,E-.29,E+.29,-.81,-.22,O+.004,O+.019),V(n.painted,G,G+.022,-.46,-.38,1.16,1.25)}V(n.timberDark,J-.1,ie+.1,-.25,-.19,0,Q+.08);for(const E of[J,N]){const G=E+te/2;V(n.timberDark,E+.004,G-.004,-.19,-.16,.02,Q);for(const[K,L]of[[.12,.79],[.9,Q-.1]]){for(const[O,$]of[[0,.134],[.017,.126]]){const fe=E+.06+O,B=G-.06-O,H=K+O,ce=L-O;for(const ne of[fe,B-.017])V(n.timberDark,ne,ne+.017,-.16,-$,H,ce);for(const ne of[H,ce-.017])V(n.timberDark,fe+.017,B-.017,-.16,-$,ne,ne+.017)}V(n.timber,E+.1,G-.1,-.151,-.144,K+.04,L-.04)}}for(const E of[-.055,.055])se(N+E,P*(Te+.132),.85,.03);V(n.painted,S-.44,S+.44,-.3,0,0,.97),V(n.painted,S-.44,S+.44,-.3,0,2.08,2.65),V(n.terra,S-.46,S+.46,-.25,.065,.96,1),V(n.timberDark,S-.44,S+.44,-.25,-.17,1,2.08),bt(n,V,S-.44,S,1,2.08,-.16),bt(n,V,S,S+.44,1,2.08,-.16),V(n.ceramic,J-.245,J-.115,0,.016,1.53,1.66),V(n.painted,5.58,5.9,0,.012,.17,.38);for(let E=0;E<5;E++)V(n.painted,5.62,5.86,.012,.025,.21+E*.03,.223+E*.03)}const de=new Ge(w0(ue),e.brass);de.name="elena-brass-knobs",t.add(de);const he=xt.signs[0],[C,_]=ae(d,Math.min(he.along,m-he.width/2-.05),Te);c.push({x:C,z:_,y:De+he.up,nx:-d.cx,nz:-d.cz,text:he.text.join(" "),w:he.width});const ee=xt.hatch;ke(n.painted,d,ee.along-ee.width/2,ee.along+ee.width/2,Te-.025,Te,ee.up-ee.height/2,ee.up+ee.height/2);for(const P of[xt.lantern.along,6.95])n1(n,d,P,X0);{const P=ae(d,-.3,Te+.3),N=ae(d,-.3,-Te-.3),te=N[0]-P[0],Q=N[1]-P[1],R=Math.hypot(te,Q),V=[te/R,Q/R];go(n,{p:P,d:V,n:[V[1],-V[0]],len:R,H:v})}{const P=Ot.gateway,N=P.opening[1],te=P.thickness/2,Q=new C0;Q.moveTo(-N-.16,0),Q.lineTo(-N,0),Q.lineTo(-N,P.archSpring),Q.absellipse(0,P.archSpring,N,P.archCrown-P.archSpring,Math.PI,0,!0,0),Q.lineTo(N,0),Q.lineTo(N+.16,0),Q.lineTo(N+.16,P.top-.13),Q.quadraticCurveTo(0,P.top+.13,-N-.16,P.top-.13);const R=new $0(Q,{depth:P.thickness,bevelEnabled:!1,curveSegments:24});R.rotateY(Math.atan2(et.ax,et.az));const[V,J]=ae(et,-te,0);R.translate(V,0,J),b.push(R);const ie=new C0,S=P.top-.13;ie.moveTo(-.98,S-.02),ie.quadraticCurveTo(0,S+.27,.98,S-.02),ie.lineTo(.98,S+.065),ie.quadraticCurveTo(0,S+.355,-.98,S+.065);const k=new $0(ie,{depth:.42,bevelEnabled:!1,curveSegments:24}),[q,I]=ae(et,-.21,0);k.rotateY(Math.atan2(et.ax,et.az)).translate(q,0,I),b.push(k);for(const[B,H,ce]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const ne=ce/2;ke(n.ironB,et,B-ne,B+ne,H-ne,H+ne,0,.004),ke(n.rubber,et,B-ne+.011,B+ne-.011,H-ne+.011,H+ne-.011,.004,.007),ke(n.ironB,et,B-.016,B+.016,H-.04,H+.04,.007,.009)}for(const B of P.points){const H=We(et,B[0],B[1])[1],ce=Math.sign(H),ne=(pe,Pe,Xe,Qe,yt,ut,Wt)=>ke(pe,et,Pe,Xe,Math.min(Qe*ce,yt*ce),Math.max(Qe*ce,yt*ce),ut,Wt);ne(n.stucco,-te,te,N+.15,Math.abs(H),0,P.height),ne(n.painted,-te-.025,te+.025,N+.14,Math.abs(H),1.99,2.06);for(let pe=0;pe<=8;pe++){const Pe=-.9+.091*pe,Xe=pe===0||pe===8?.018:.009;ne(n.ironG,Pe-Xe,Pe+Xe,N-.044,N-.016,.045,1.99)}for(const pe of[.045,.26,1.01,1.78,1.96])ne(n.ironG,-.92,-.15,N-.05,N,pe,pe+.032);for(const pe of[.23,1.54])ne(n.ironB,-.22,-.1,N-.06,N+.04,pe,pe+.07);const oe=ce>0?1.36:1.15;ne(n.painted,.13,8.75,oe,oe+.18,0,ce>0?2.78:1.88),ne(n.painted,.13,8.75,oe-.025,oe+.205,1.87,1.94);const re=ce>0?2.55:1.02,Me=ce>0?1.62:1.07;ne(n.timberDark,re,re+Me,oe-.03,oe,.62,2.02);for(let pe=0;pe<28;pe++)ne(n.timber,re,re+Me,oe-.045,oe-.03,.63+pe*.049,.67+pe*.049);ne(n.painted,re-.065,re+Me+.065,oe-.22,oe,.51,.6),ne(n.terra,re-.08,re+Me+.08,oe-.24,oe,.6,.635);for(let pe=0;pe<=12;pe++){const Pe=re+Me*pe/12;ne(n.ironG,Pe-.011,Pe+.011,oe-.212,oe-.19,.63,2.07)}for(const pe of[.7,1.46,2.04]){ne(n.ironG,re,re+Me,oe-.22,oe-.18,pe,pe+.028);for(const Pe of[re,re+Me])ne(n.ironG,Pe-.012,Pe+.012,oe-.2,oe,pe,pe+.028)}for(const pe of[1.3,2.2,4.7,5.6,6.5,7.4])ne(n.painted,pe-.4,pe+.4,.79,oe,0,.31),ne(n.coir,pe-.36,pe+.36,.84,oe-.05,.31,.32);const[xe,T]=ae(et,.16,ce*1.01),[F,ve]=ae(et,.16,ce*2.38);u.push({p:[xe,T],q:[F,ve],n:[-et.ax,-et.az],top:2.42,base:1.65})}const E=a1.walls.find(B=>B.id==="elena-north-corner-patio-wall");for(let B=0;B<2;B++){const H=E.points[B],ce=E.points[B+1],ne=Math.hypot(ce[0]-H[0],ce[1]-H[1]),oe=[(ce[0]-H[0])/ne,(ce[1]-H[1])/ne],re=[oe[1],-oe[0]],Me={p:H,d:oe,n:re,H:E.height},xe=x0(Me);xe(n.stucco,B===1?.012:-.12,ne,-E.thickness,0,0,E.height),xe(n.painted,-.14,ne+.14,-E.thickness-.03,.04,E.height,E.height+.065);const T=(F,ve=0)=>[H[0]+F*oe[0]+ve*re[0],H[1]+F*oe[1]+ve*re[1]];if(B)es(n,xe,so.lamp.at,so.lamp.y-.33,r,Me);else{const{centre:F,y:ve,tileW:pe,words:Pe,gap:Xe}=so.sign,[Qe,yt]=T(F-.04);c.push({x:Qe,z:yt,y:ve,nx:re[0],nz:re[1],text:Pe.join(" "),w:Pe.join("").length*pe+2*Xe});const ut=E.doors[0],Wt=Math.hypot(ut.at[0]-H[0],ut.at[1]-H[1]);for(let I0=0;I0<10;I0++){const _0=Wt+ut.width*(I0/10-.5);xe(n.timberDark,_0,_0+ut.width/10-.003,0,.046,0,ut.height)}xe(n.ironB,Wt-.07,Wt-.035,.04,.1,1.07,1.14)}for(const F of so.climbers.filter(ve=>ve.segment===B))u.push({p:T(F.from),q:T(F.to),n:re,top:F.base+F.height-.17,base:F.base,stemAt:B===0?.36:void 0})}const G=Pt.doorWidth/2;ke(n.painted,i,-2.5/2,Pt.wallWidth/2,-.09,.09,0,Pt.wallHeight+Pt.rise);for(const B of Pt.steps){ke(n.painted,i,-B.width/2,B.width/2,B.front,B.back,0,B.top-.02);for(let H=0;H<6;H++){const ce=B.width*(H/6-.5);ke(n.terra,i,ce,ce+B.width/6-.004,B.front,B.back-.004,B.top-.02,B.top)}}for(let B=0;B<9;B++){const H=G*(2*B/9-1);ke(n.timberDark,i,H,H+2*G/9-.003,-.115,-.086,Pt.rise,Pt.rise+Pt.doorHeight)}for(const B of[-G-Pt.frame.width,G])ke(n.painted,i,B,B+Pt.frame.width,-.15,.1,0,2.36);ke(n.painted,i,-.55,.55,-.19,.14,2.35,2.425),ke(n.ironB,i,.21,.27,-.165,-.11,1.31,1.37);const K=a1.walls.find(B=>B.id==="cervantes-north-garden-wall-west"),[L,O]=K.points,$=ot(O,[L[0]-O[0],L[1]-O[1]]),fe=Math.hypot(L[0]-O[0],L[1]-O[1]);ke(n.painted,$,0,fe,-.11,.11,0,K.height+Ce),ke(n.painted,$,0,fe,-.14,.14,K.height+Ce,K.height+Ce+.065);for(const B of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])u.push({p:ae($,B,-.13),q:ae($,B+2.12,-.13),n:[-$.cx,-$.cz],top:2.75,base:1.25});for(const B of[-.535,-.175])ke(n.ironB,Ze,-1.015,-.665,B-.175,B+.175,0,.004),ke(o,Ze,-1.004,-.676,B-.164,B+.164,.004,.006);c0.forEach((B,H)=>{const ce=Ce*(H+1)/c0.length;ke(n.painted,Ze,B,c0[H+1]??lt,.02,.78,0,ce-.005),ke(o,Ze,B-.016,B+.095,.01,.78,ce-.043,ce+.004)})}Wr(n,e,t,c,u);const le=Ke,me=6.05;ke(n.stucco,le,St,ct,-Ne-.3,-Ne,0,me),ke(n.stucco,le,St,ct,Ne,Ne+.3,0,me),ke(n.painted,le,St,ct,-Ne,Ne,Tt,Tt+.25),ke(n.stucco,le,St,ct,-Ne-.3,Ne+.3,me-.2,me),n.soffit.horizontal(Gt(le,St,ct,-Ne,Ne),Tt,!1),b.push(S0(le,St-.3,Ne+.3,0,me,Ne-.1,Ce+1.48,.3)),b.push(S0(le,ct-.3,Ne+.3,0,me,1.1,Ce+1.73,.3));{const[P,N]=ae(le,3.4,0);n1(n,le,3.4,Tt),a.push({x:P,y:Tt-.39,z:N}),r.push({x:P,y:Tt-.39,z:N,hanging:!0});const te=ae(le,St-.3,-Ne-.3),Q=ae(le,St-.3,Ne+.3),R=Q[0]-te[0],V=Q[1]-te[1],J=Math.hypot(R,V),ie=[R/J,V/J];go(n,{p:te,d:ie,n:[ie[1],-ie[0]],len:J,H:me});const S=ae(le,1.68,Ne-.01);c.push({x:S[0],y:Ce+1.74,z:S[1],nx:-le.cx,nz:-le.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const k of[-1,1]){const q=(I,E,G,K,L,O,$)=>ke(I,le,E,G,k*Ne-Math.max(k*K,k*L),k*Ne-Math.min(k*K,k*L),Ce+O,Ce+$);q(n.painted,St,7.1,0,.045,0,.14),q(n.timberDark,2.24,3.96,0,.084,0,2.3),q(n.painted,2.18,4.02,0,.26,0,.095),q(n.terra,2.23,3.97,.08,.24,.095,.11);for(const I of[2.33,3.11]){q(n.timber,I,I+.76,.084,.11,.11,2.22);for(const[E,G]of[[.2,.86],[.97,2.13]])q(n.timberDark,I+.08,I+.68,.11,.132,E,G),q(n.timber,I+.11,I+.65,.132,.145,E+.035,G-.035)}for(const I of[3.02,3.16])q(n.ironB,I,I+.034,.11,.19,.92,.98);q(n.timberDark,5.13,5.91,0,.035,1,2.08);for(let I=0;I<18;I++)q(n.timber,5.16,5.88,.035,.056,1.04+.055*I,1.08+.055*I);q(n.terra,5.08,5.96,0,.13,.96,1)}}{const P=Et.find(I=>I.id==="miguel-inner"),N=P.pts[P.pts.length-2],te=P.pts[P.pts.length-1],Q=ot(N,[te[0]-N[0],te[1]-N[1]]),R=Math.hypot(te[0]-N[0],te[1]-N[1]);b.push(S0(Q,R-.6,2.6,0,3.6,.85,Ce+2,.35));for(const I of[-1,1]){const E=(L,O,$,fe,B,H,ce)=>ke(L,Be,O,$,I>0?fe:-B,I>0?B:-fe,Ce+H,Ce+ce);E(n.painted,-.36,wt-.94,1.27,1.55,0,3.4),E(n.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const L of[1.14,1.85]){for(const[O,$]of[[.12,.84],[.95,2.15]])E(n.timber,L,L+.65,1.18,1.2,O,$);E(n.ironB,L+.53,L+.58,1.13,1.19,.89,.95)}E(n.painted,1.03,2.63,1.03,1.265,0,.08);const G=ae(Be,wt-1,I*.54),K=ae(Be,wt-1,I*1.7);u.push({p:G,q:K,n:[-Be.ax,-Be.az],top:3.28,base:2.48})}n.soffit.horizontal(Gt(Be,-.35,wt,-1.27,1.27),Tt,!1),ke(n.painted,Be,-.35,wt,-1.4,1.4,Tt,Tt+.24);for(const I of[2.55,7.35])n1(n,Be,I,Tt);for(const I of[-1,1]){const E=1.27*I,G=Math.min(E,E-I*.05),K=Math.max(E,E-I*.05);ke(n.timberDark,Be,6.35,7.26,G,K,Ce,Ce+2.14);for(let L=0;L<3;L++)ke(n.timber,Be,6.43,7.18,G-.02,K+.02,Ce+.16+L*.63,Ce+.71+L*.63)}b.push(S0(Be,wt-1.18,1.55,0,4,1.05,Ce+1.68,.24));const V=ae(Q,R-.6,2.6),J=ae(Q,R-.6,-2.6),ie=J[0]-V[0],S=J[1]-V[1],k=Math.hypot(ie,S),q=[ie/k,S/k];go(n,{p:V,d:q,n:[q[1],-q[0]],len:k,H:3.6})}const ye=(P,N)=>{const[te,Q]=We(Ze,P,N);return te>-.95&&te<4.3&&Q<0},Ae=(P,N)=>wn(g,P,N),Ee=(P,N)=>pt(it[1],P,N,.35)||pt(it[2],P,N,.35)||pt(it[3],P,N,.35)||pt(it[0],P,N,.1);for(const P of Et){let N=0;for(let te=0;te+1<P.pts.length;te++){const Q=P.pts[te],R=P.pts[te+1],V=Math.hypot(R[0]-Q[0],R[1]-Q[1]),J=[(R[0]-Q[0])/V,(R[1]-Q[1])/V];for(const ie of[-1,1]){const S=[-J[1]*ie,J[0]*ie],k=.3;let q=null,I=null;const E=K=>{if(q===null)return;const L=q,O=K,$=Q[0]+J[0]*((L+O)/2)+S[0]*(P.hw+.06),fe=Q[1]+J[1]*((L+O)/2)+S[1]*(P.hw+.06),B=Yn($,fe);if(P.id==="cervantes"&&ie>0&&(te===2||te===1&&L>V-1.3)){q=null;return}if(P.id==="cervantes"&&te===2){const H=(ne,oe,re)=>[Q[0]+J[0]*ne+S[0]*oe,re,Q[1]+J[1]*ne+S[1]*oe],ce=[L,...L<lt&&O>lt?[lt]:[],O];for(let ne=1;ne<ce.length;ne++){const oe=ce[ne-1],re=ce[ne],Me=.18+Ce*Math.min(1,oe/lt),xe=.18+Ce*Math.min(1,re/lt),T=ie>0?.75:.87,F=1.62-T;n.painted.quad(H(oe,T,Me),H(oe,F,Me),H(re,F,xe),H(re,T,xe)),n.painted.quad(H(oe,T,0),H(oe,T,Me),H(re,T,xe),H(re,T,0)),n.painted.quad(H(re,F,0),H(re,F,xe),H(oe,F,Me),H(oe,F,0))}q=null;return}n.painted.obox($,fe,J[0],J[1],O-L,.12,0,B+.2),q=null},G=K=>{if(I===null)return;const L=I,O=K;if(O-L>.5){const $=P.front+.13,fe=Q[0]+J[0]*((L+O)/2)+S[0]*$,B=Q[1]+J[1]*((L+O)/2)+S[1]*$,H=P.id==="cervantes"&&c1(fe,B)?l1([n.stucco.idx,n.painted.idx]):void 0,ce=1.85;n.stucco.obox(fe,B,J[0],J[1],O-L,.26,-.02,ce),n.painted.obox(fe,B,J[0],J[1],O-L+.02,.32,ce,ce+.06),n.painted.obox(fe,B,J[0],J[1],O-L,.2,ce+.06,ce+.12),H==null||H();const ne=[Q[0]+J[0]*L+S[0]*P.front,Q[1]+J[1]*L+S[1]*P.front],oe=[Q[0]+J[0]*O+S[0]*P.front,Q[1]+J[1]*O+S[1]*P.front];u.push({p:ne,q:oe,n:[-S[0],-S[1]],top:ce+.1})}I=null};for(let K=0;K<V;K+=k){const L=K+k/2,O=Q[0]+J[0]*L+S[0]*(P.hw+.06),$=Q[1]+J[1]*L+S[1]*(P.hw+.06);let fe=!Ae(O,$)&&!Ee(O,$);for(const Qe of Et)Qe!==P&&l0(Qe,O,$).d<Qe.hw+.1&&(fe=!1);for(const Qe of it)pt(Qe,O,$,.05)&&(fe=!1);O>ze.x0&&O<ze.x1&&$>ze.z0&&$<ze.z1&&(fe=!1);const B=P.id==="pool-link"||P.id==="elena-north"&&L<$n+8.8,H=P.id==="cervantes"&&ie>0&&Math.abs(We(i,O,$)[0])<.72,ce=P===Hn||P===I1&&(te>0||L>29.6||L<(ie>0?18.6:10)),ne=P.id==="cervantes"&&ie<0&&ye(O,$);(H||B||ce||ne)&&(fe=!1);const oe=P.id==="cervantes"&&c1(O,$);fe&&!oe&&q===null&&(q=K),(!fe||oe)&&E(K);const re=Q[0]+J[0]*L+S[0]*(P.front+.15),Me=Q[1]+J[1]*L+S[1]*(P.front+.15);let xe=!Ae(re,Me)&&!Ee(re,Me)&&!x1(re,Me,.3);for(const Qe of Et)Qe!==P&&l0(Qe,re,Me).d<Qe.front+.05&&(xe=!1);Math.hypot(re+145.08,Me-52.69)<3.3&&(xe=!1),(ce||ne||B||P.id==="elena-north"&&ie>0&&L>33||P.id==="cervantes"&&ie>0&&N+L>12.5)&&(xe=!1),xe&&I===null&&(I=K),xe||G(K);const T=(P.hw+.15+P.front)/2,F=Q[0]+J[0]*L+S[0]*T,ve=Q[1]+J[1]*L+S[1]*T,[pe,Pe]=We(Ze,F,ve);!(pe>-.8&&pe<4.2&&Pe<-.7&&Pe>-3)&&fe&&!Ae(F,ve)&&!x1(F,ve,.1)&&Math.round(L/k)%2===0&&l.push({x:F,z:ve,nx:S[0],nz:S[1],width:P.front-P.hw-.2,lane:P.id,s:N+L})}E(V),G(V)}N+=V}}n.painted.obox((ze.x0+ze.x1)/2,ze.z1+.1,1,0,ze.x1-ze.x0,.2,0,.5);const we=(P,N,te=!0,Q="")=>{if(!P.vertexCount)return;const R=new Ge(P.build(),N);R.castShadow=te,R.receiveShadow=!0,R.name=Q,t.add(R)};we(s,jn(),!0,"eva-whitewash"),we(n.stucco,e.stucco,!0,"stucco"),we(n.painted,e.painted,!0,"painted"),we(n.glass,e.glass,!1,"glass"),we(n.timber,e.timber,!0,"timber"),we(n.timberDark,e.timberDark,!0,"timberDark"),we(n.ironG,e.ironGreen,!0,"ironG"),we(n.ironB,e.ironBlack,!0,"ironB"),we(n.terra,e.terracotta,!0,"terra"),we(n.eaveClay,e.pot,!0,"eave-course"),we(n.roof,e.roof,!0,"roof"),we(n.soffit,e.painted,!1,"soffit"),we(n.lantern,e.lanternPane,!1,"lantern"),we(n.pane,e.lanternPane,!1,"lantern-panes");{const P=new i1(.032,12,8);for(const N of a){const te=new Ge(P,e.bulb);te.position.set(N.x,N.y,N.z),te.scale.set(1,1.35,1),t.add(te)}}if(D0.length){const P=new Ge(w0(D0),e.ironBlack);P.castShadow=!0,P.receiveShadow=!0,P.name="lantern-iron",t.add(P)}if(V0.length){const P=new Ge(w0(V0),e.terracotta);P.castShadow=!0,P.receiveShadow=!0,P.name="tile-mouths",t.add(P)}we(o,e.junctionStone,!0,"elena-inserts"),we(n.ceramic,e.ceramicBlue,!1,"ceramic"),we(n.awning,e.awning,!0,"awnings"),we(n.shutterG,e.timberGreen,!0,"shutters-green"),we(n.coir,e.coir,!1,"doormats"),we(n.hose,e.hose,!0,"hose"),we(n.rubber,e.rubber,!1,"rubber");for(const[P,N]of b.entries()){const te=new Ge(N,P<2?e.painted:e.stucco);te.castShadow=!0,te.receiveShadow=!0,t.add(te)}{const[P,N]=ae(Ue,vt/2,0),[te,Q]=ae(Ke,ct/2,0),R=J=>Math.min(Math.hypot(J[0]-P,J[1]-N),Math.hypot(J[0]-te,J[1]-Q)),V=zo.slice().sort((J,ie)=>R(J)-R(ie)).slice(0,24);Se.uStains.value.forEach((J,ie)=>V[ie]?J.set(V[ie][0],V[ie][1],V[ie][2],V[ie][3]):J.set(0,0,0,0))}return{group:t,masses:g,lanterns:r,climbers:u,beds:l,signs:c,bulbs:a}}function oi(){return{stucco:an(),stuccoWarm:an(new be(1,.97,.92),"stuccoWarm"),painted:mr(),glass:yr(),timber:uo(new be(.3,.15,.07),"timber"),timberDark:uo(new be(.16,.085,.045),"timberDark"),timberBench:uo(new be(.11,.07,.045),"timberBench"),ironGreen:m1(new be(.035,.085,.055),"ironGreen"),ironBlack:m1(new be(.018,.018,.02),"ironBlack"),terracotta:wr(),rubber:xr(),roof:br(),leaves:Ko("leaves",.72),bracts:Ko("bracts",.6),fronds:Ko("fronds",.5),bark:rn(),palmBark:rn(new be(.24,.19,.13),"palmbark"),pot:Mr(),ceramicBlue:Eo(null,new be(.55,.62,.78),"ceramicBlue"),ceramicWhite:Eo(null,new be(.8,.8,.76),"ceramicWhite"),coping:kr(),steel:Dr(),water:Tr(),poolTile:Cr(),awning:Sr(),lantern:cn(7),lanternPane:Ar(),bulb:cn(55),foliageCore:Pr(),brass:zr(),lawnLime:Le({key:"elena-rim",surface:`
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
}`}),junctionStone:Le({key:"elena-aggregate",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise(wp*410.);
  float stone = smoothstep(.20,.66,vnoise(wp*295.));
  s.albedo = mix(vec3(.138,.127,.11),vec3(.66,.64,.58),stone)*(.82+.40*grit);
  s.rough=.94;
  s.height=.001*(grit+stone);
  return s;
}`}),lawn:Le({key:"elena-turf",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise2(wp.xz * 138.);
  float dry = smoothstep(0.36,0.77,fbm2(wp.xz*1.24)+0.15*(grain-0.52));
  s.albedo = mix(vec3(0.095,0.175,0.042),vec3(0.30,0.235,0.087),dry)*(0.68+0.58*grain);
  s.rough=0.94;
  s.height=grain*0.003;
  return s;
}`}),cushion:y0(new be(.72,.68,.6),"cushion"),lounger:y0(new be(.75,.74,.72),"loungerframe"),lifeRing:y0(new be(.75,.12,.06),"lifering"),lifeRingWhite:y0(new be(.8,.8,.78),"liferingw"),soil:y0(new be(.12,.08,.05),"soil"),timberGreen:uo(new be(.035,.11,.06),"timberGreen"),coir:Er(),hose:y0(new be(.03,.22,.06),"hose"),soilMound:qr()}}function yn(e,o,t,s){const n=new qe,a=new qe,r=new qe;r.horizontal(o,fr);const u=o.map(([i,c],f)=>{const[h,g]=o[(f+o.length-1)%o.length],[p,d]=o[(f+1)%o.length],v=Math.hypot(d-g,p-h);return(w,x)=>[i+(d-g)*w/v,x,c-(p-h)*w/v]});let l=0;for(let i=0;i<o.length;i++){const c=(i+1)%o.length,f=u[i],h=u[c],g=l+Math.hypot(o[i][0]-o[c][0],o[i][1]-o[c][1]);a.quadUV(f(0,-.4),h(0,-.4),h(0,0),f(0,0),[l,-.4],[g,-.4],[g,0],[l,0]);const p=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let d=1;d<p.length;d++){const v=p[d-1],w=p[d];n.quadUV(f(...v),h(...v),h(...w),f(...w),[l,0],[g,0],[g,.03],[l,.03])}l=g}for(const[i,c,f]of[[a,t.poolTile,"mosaic"],[n,t.coping,"coping"],[r,t.water,"water"]]){const h=new Ge(i.build(),c);h.name=s+"-"+f,h.receiveShadow=!0,h.castShadow=f==="coping",e.add(h)}}function ni(e){const o=new Rt;o.name="pool-gardens";const t=[];yn(o,G1,e,"north"),yn(o,q1,e,"middle");const s=[],n=(w,x=.022)=>{const m=new Ds(w.map(y=>new Z(...y)));s.push(new Ts(m,w.length*7,x,10,!1))},a=(w,x)=>{s.push(new Ct(.055,.07,.028,16).translate(w,.014,x))};function r(w,x,m){const[y,M]=m,b=x[0]-w[0],z=x[1]-w[1],D=Math.hypot(b,z);for(const W of[-1,1]){const[j,U]=W<0?w:x,Y=y+b*W/2,ue=M+z*W/2;a(j,U),n([[j,0,U],[j,.59,U],[(j+Y)/2,.79,(U+ue)/2],[Y,.56,ue],[Y,-.96,ue]]),t.push({x:j,z:U,r:.09})}for(const W of[-.12,-.44,-.76])s.push(new B0(D,.028,.1).rotateY(-Math.atan2(z,b)).translate(y,W,M))}r([-178.11,23.3],[-177.61,23.28],[-177.88,22.37]),r([-172.45,17.46],[-172,17.43],[-172.72,16.35]),r([-134.86,92.71],[-134.94,92.21],[-134.17,92.55]);for(const[w,x,m,y]of[[-179.26,17.59,.44,.898],[-125.17,87.38,.25,.968]])for(const M of[-.35,.35]){const b=(D,W)=>[w+D*m-M*y,W,x+D*y+M*m],z=b(-.35,0);a(z[0],z[2]),n([z,b(-.35,.68),b(-.21,.86),b(.12,.8),b(.95,.39),b(1.11,.21),b(1.11,-.74)]),t.push({x:z[0],z:z[2],r:.08})}for(const w of[90.21,90.59])a(-121.7,w),n([[-121.7,0,w],[-121.7,1.8,w],[-121.7-.03,1.99,w],[-121.7-.19,2.13,w],[-121.7-.33,2.13,w],[-121.7-.36,2.09,w]],.024),s.push(new Ct(.031,.068,.046,20).translate(-121.7-.36,2.07,w)),s.push(new Ct(.027,.03,.07,16).rotateZ(Math.PI/2).translate(-121.7-.041,1.04,w)),t.push({x:-121.7,z:w,r:.07});const u=new qe;u.box(-136.69,0,92.81,-136.31,.006,93.19);const l=new Ct(.14,.14,.008,48).translate(-135.1,.004,93.7),i=new Ge(w0([u.build(),l]),e.coping);i.receiveShadow=!0,o.add(i);const c=new Ct(.15,.15,.006,48).translate(-136.5,.009,93),f=new Ct(.012,.012,.003,12).translate(-135.02,.009,93.7),h=new Ge(w0([c,f]),e.ironBlack);h.receiveShadow=!0,o.add(h);for(const w of[.054,.079,.104,.129])s.push(new no(w,.004,6,48).rotateX(Math.PI/2).translate(-136.5,.013,93));for(let w=0;w<4;w++)s.push(new B0(.27,.005,.008).rotateY(w*Math.PI/4).translate(-136.5,.014,93));s.push(new Ct(.042,.042,.01,24).translate(-136.5,.015,93));const g=[],p=[];for(const[w,x]of[[-181.36,16],[-170.94,16.86],[-178.35,24.68],[-121.37,89.15],[-135.77,95.35]]){const m=Math.atan2((x>80?-128.57:-176.66)-w,(x>80?91.95:20.09)-x);a(w,x),s.push(new Ct(.025,.031,1.23,12).translate(w,.615,x));const y=M=>M.translate(0,0,.104).rotateY(m).translate(w,.92,x);s.push(new B0(.042,.04,.21).rotateY(m).translate(w+.08*Math.sin(m),1.135,x+.08*Math.cos(m))),g.push(y(new no(.287,.064,14,56)));for(let M=0;M<4;M++)p.push(y(new no(.287,.066,14,6,.32).rotateZ(M*Math.PI/2-.16))),p.push(y(new no(.351,.006,6,16,Math.PI/2).rotateZ(M*Math.PI/2)));t.push({x:w,z:x,r:.13})}for(const[w,x]of[[s,e.steel],[g,e.lifeRing],[p,e.lifeRingWhite]]){const m=new Ge(w0(w),x);m.castShadow=m.receiveShadow=!0,o.add(m)}const d=new qe,v=new qe;d.box(-.55,0,-.45,.55,.51,.45),d.box(-.575,.51,-.475,.575,.57,.475);for(const w of[-1,1]){const x=w*.265;v.box(x-.235,.048,.45,x+.235,.477,.454);for(let m=0;m<10;m++)d.box(x-.228,.062+.04*m,.454,x+.228,.09+.04*m,.472);v.box(x-.02,.38,.471,x+.02,.42,.485)}for(const[w,x]of[[d,e.painted],[v,e.ironBlack]]){const m=new Ge(w.build(),x);m.position.set(-171.28,0,19.6),m.rotation.y=40.1*Math.PI/180,m.castShadow=m.receiveShadow=!0,o.add(m)}return t.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:t}}function si(e,o){const s=Math.max(96,Math.round(512/o*.22)),n=document.createElement("canvas");n.width=512,n.height=s;const a=n.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,s);const r=Math.max(1,Math.round(o/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let l=1;l<r;l++)a.beginPath(),a.moveTo(l/r*512,0),a.lineTo(l/r*512,s),a.stroke();if(a.strokeStyle="#1d3f8f",a.lineWidth=s*.06,a.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(e,512/2,s*.54,512*.86),e==="CALLE ELENA 18 36"){a.clearRect(0,0,512,s);let l=0;for(const i of e.split(" ")){const c=i.length*34;a.fillStyle="#14181e",a.fillRect(l,15,c,66),a.fillStyle="#faf9ed",a.font="bold 44px Georgia, serif",a.fillText(i,l+c/2,50,c-6),l+=c+12}}if(e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const l=e.includes("MIGUEL"),i=512/e.length;a.clearRect(0,0,512,s),a.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...e].forEach((c,f)=>{c!==" "&&(a.fillStyle=l?"#181923":"#fffced",a.fillRect(f*i+1,0,i-2,s),a.fillStyle=l?"#fffced":"#171827",a.fillText(c,(f+.5)*i,s*.54,i-5))})}const u=new T1(n);return u.colorSpace=Cn,u.anisotropy=4,u}function wo(e,o=18){return new En(e.map(([t,s])=>new tt(t,s)),o)}function ai(e,o){const t=new Rt;t.name="props";const s=[],n=[];for(const c of o.signs){const f=c.text.length<=3?.18:.22,h=new Cs(c.w,f),g=Eo(si(c.text,c.w),new be(.8,.8,.76),"sign-"+c.text.replace(/\s/g,"")),p=new Ge(h,g);p.position.set(c.x+c.nx*.012,c.y,c.z+c.nz*.012),p.lookAt(c.x+c.nx,c.y,c.z+c.nz),t.add(p)}const a=wo([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),r=wo([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),u=wo([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),l=wo([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),i=(c,f,h,g,p="none",d=!1)=>{const v=new Ge(d?u:g?a:r,d?e.ceramicBlue:e.pot);v.position.set(c,f+.03,h);const w=new Ge(l,e.pot);w.position.set(c,f,h),w.scale.setScalar(g?1:.7),w.receiveShadow=!0,t.add(w),v.rotation.y=c*3.1,v.castShadow=!0,v.receiveShadow=!0,t.add(v);const x=g?.5:d?.55:.31;s.push({x:c,y:f+x+(g?.45:.26),z:h,r:g?.48:.28,n:g?520:180,flower:p}),n.push({x:c,z:h,r:g?.38:.25})};for(const c of[-1,1]){const[f,h]=ae(Ue,8.25,c);i(f,De,h,!0)}for(const[c,f]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[h,g]=ae(Ue,c,f);i(h,De,g,!1);for(let p=0;p<3;p++){const[d,v]=ae(Ue,c+.24*p,f);s.push({x:d,y:De+.81+p*.23+(f>0?.12:0),z:v,r:.34+.03*p,n:235})}}for(const[c,f,h]of[[1.78,-Ne+.35,!0],[1.68,Ne-.35,!0],[5.6,-Ne+.3,!1]]){const[g,p]=ae(Ke,c,f);i(g,Ce,p,h,"none",!h)}for(const c of[-1,1]){const[f,h]=ae(Be,wt-1.72,c*.86);i(f,Ce,h,!1,"red")}for(const[c,f]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])i(c,0,f,!1,"red");{const c=new qe,[f,h]=ae(Ke,5.75,Ne-.28),g=Ke.ax,p=Ke.az;for(let v=-2;v<=2;v++)c.obox(f+Ke.cx*v*.082,h+Ke.cz*v*.082,g,p,1.5,.074,.42,.46);for(const v of[.55,.67,.79])c.obox(f+Ke.cx*.17,h+Ke.cz*.17,g,p,1.5,.045,v,v+.105);for(const v of[-.65,.65])c.obox(f+g*v,h+p*v,g,p,.06,.4,0,.42),c.obox(f+g*v+Ke.cx*.17,h+p*v+Ke.cz*.17,g,p,.05,.05,.42,.9);const d=new Ge(c.build().translate(0,Ce,0),e.timberBench);d.castShadow=!0,d.receiveShadow=!0,t.add(d),n.push({x:f+g*.5,z:h+p*.5,r:.35},{x:f-g*.5,z:h-p*.5,r:.35})}return{group:t,balls:s,obstacles:n}}const ri=`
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
}`,ii=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function ci(e){const o=new Rt;o.name="motes";const t=[];for(const n of e){const a=new Float32Array(n.n*3),r=new Float32Array(n.n*4);for(let p=0;p<n.n;p++)r[p*4]=Math.random(),r[p*4+1]=Math.random(),r[p*4+2]=Math.random(),r[p*4+3]=Math.random();const u=new jt;u.setAttribute("position",new W1(a,3)),u.setAttribute("aSeed",new W1(r,4));const l=n.a1-n.a0,i=n.c1-n.c0,c=new z1({vertexShader:ri,fragmentShader:ii,uniforms:{uTime:Se.uTime,uSunColor:Se.uSunColor,tShadow:{value:null},uShadowMat:{value:new _t},uBoxMin:{value:new Z(0,n.y0,0)},uBoxSize:{value:new Z(l,n.y1-n.y0,i)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:As,depthWrite:!1,transparent:!0}),f=new Es(u,c);f.frustumCulled=!1;const[h,g]=ae(n.f,n.a0,n.c0);f.matrixAutoUpdate=!1,f.matrix.makeBasis(new Z(n.f.ax,0,n.f.az),new Z(0,1,0),new Z(n.f.cx,0,n.f.cz)),f.matrix.setPosition(h,0,g),f.renderOrder=20,o.add(f),t.push(c)}return{group:o,bind:(n,a)=>{const r=n.shadow.map;for(const u of t)u.uniforms.tShadow.value=r?r.texture:null,u.uniforms.uShadowMat.value.copy(n.shadow.matrix),u.uniforms.uPx.value=a,u.uniforms.uBias.value=Math.abs(n.shadow.bias)*1.5+3e-4,u.visible=!!r}}}async function li(e,o,t){const s=new Rt;s.name="world";const n=oi(),a=()=>new Promise(C=>setTimeout(C,0));o(.05,"Laying the terracotta");const r=gr(jr([un])),u=new Ge(Ya(),r);u.position.set(-160,0,50),u.receiveShadow=!0,u.name="ground",s.add(u);{const C=new jt,_=[[1,vt,-Te,.12],[xt.level.rampLength,vt,.12,Te],[vt,Ye.a1,-Ye.hw,Ye.hw],[rt.a0,rt.a1+.3,-1.7,rt.hw]],ee=[],le=[];for(const[Ae,Ee,we,P]of _){const N=ee.length/3;for(const[te,Q]of[[Ae,we],[Ee,we],[Ee,P],[Ae,P]]){const[R,V]=ae(Ue,te,Q);ee.push(R,De,V)}le.push(N,N+2,N+1,N,N+3,N+2)}if(C.setAttribute("position",new He(ee,3)),C.setAttribute("normal",new He(ee.map((Ae,Ee)=>Ee%3===1?1:0),3)),C.setAttribute("uv",new He(new Array(ee.length/3*2).fill(0),2)),C.setIndex(le),C.computeVertexNormals(),C.getAttribute("normal").getY(0)<0){for(let Ae=0;Ae<le.length;Ae+=3)[le[Ae+1],le[Ae+2]]=[le[Ae+2],le[Ae+1]];C.setIndex(le),C.computeVertexNormals()}const ye=new Ge(C,r);ye.receiveShadow=!0,s.add(ye)}await a();const l=new qe,i=(C,_,ee,le,me,ye,Ae=ye)=>{const Ee=(we,P,N)=>{const[te,Q]=ae(C,we,P);return[te,N,Q]};l.quad(Ee(_,le,ye),Ee(_,me,ye),Ee(ee,me,Ae),Ee(ee,le,Ae))},c=-1.075;i(Ze,0,lt,c,.02,0,Ce);const[f,h]=ae(Ze,0,c),[g,p]=ae(Ze,lt,c),d=[-Ze.cx,0,-Ze.cz];l.tri(l.vertex([f,0,h],d,0,0),l.vertex([g,Ce,p],d,lt,Ce),l.vertex([g,0,p],d,lt,0)),c0.forEach((C,_)=>i(Ze,C,c0[_+1]??lt,.02,.77,Ce*(_+1)/c0.length)),s.add(Ir(n,r)),s.add(Za(n)),s.add(Oa(n,r)),s.add(er(n,t.foliageDensity)),i(Ze,lt,Rn,-1.12,1.12,Ce);const v=(C,_=!1)=>{const ee=Ae=>We(Ze,...ae(Ke,Ae,C))[1],le=_?ct:(-1.12-ee(0))/(ee(1)-ee(0)),[me,ye]=ae(Ke,le,C);return[me,Ce+(_?.001:0),ye]};l.quad(v(-Ne),v(Ne),v(Ne,!0),v(-Ne,!0)),i(Vt,0,_e.end,-.64,_e.across[0],0,.5),_e.risers.forEach((C,_)=>i(Vt,C,_e.risers[_+1]??_e.end,_e.across[0],_e.across[1],.5*(_+1)/_e.risers.length));const w=Et.find(C=>C.id==="miguel-inner");for(let C=1;C<w.pts.length;C++){const[_,ee]=w.pts[C-1],[le,me]=w.pts[C],ye=ot([_,ee],[le-_,me-ee]);i(ye,-.07,Math.hypot(le-_,me-ee)+.07,-1.15,1.15,Ce+5e-4*C)}const x=(C,_)=>{const[ee,le]=ae(Be,-.35,C);if(_)return[ee,Ce+.002,le];const ye=(-1.5-We(at,ee,le)[1])/(Be.ax*at.cx+Be.az*at.cz);return[ee+Be.ax*ye,Ce,le+Be.az*ye]};l.quad(x(-1.27,!0),x(1.27,!0),x(1.27,!1),x(-1.27,!1)),Bn.draw(l);const m=new Ge(l.build(),r);m.receiveShadow=!0,m.name="cervantes-upper-lane",s.add(m),o(.2,"Raising the walls");const y=ti(n);y.signs.push(...na),s.add(y.group),s.add(Fr(n,t.foliageDensity)),await a(),o(.45,"Filling the pools");const M=ni(n);s.add(M.group);const b=ai(n,y);s.add(b.group),await a();const z=[...M.obstacles,...b.obstacles],D=(C,_)=>{const[ee,le]=We(Ue,C,_);if(ee>=Ye.a1-.34&&ee<=rt.a1&&Math.abs(le)<rt.hw)return!1;const me=ee>vt-.55?1.15:Te;let ye=ee>=-1.38&&ee<Ye.a1-.34&&Math.abs(le)<me-.22;if(d1(ee,le,.22)&&(ye=!0),ee>=0&&ee<Ye.a1&&Math.abs(le)<Te&&!ye)return!1;for(const ie of Et){const S=l0(ie,C,_);S.d<=ie.hw-.05&&S.s>=ie.walk[0]&&S.s<=ie.walk[1]&&(ye=!0)}if(!ye)for(const ie of it)pt(ie,C,_,-.22)&&(ye=!0);!ye&&C>ze.x0+.25&&C<ze.x1&&_>ze.z0+.25&&_<ze.z1-.25&&(ye=!0),!ye&&C>-137.65&&C<-119.7&&_>85.8&&_<99.3&&(ye=h1(C,_)||C>-137.58+Math.max(0,_-89.43)*.45&&C<-121&&_>86.3&&_<98);const[Ae,Ee]=We(to,C,_);Ae>=-.56&&Ae<p0-.22&&Math.abs(Ee)<.31&&(ye=!0);const[we,P]=We(Vt,C,_);if(we>=0&&we<_e.end&&(P<-.6||P>_e.across[1])&&Math.abs(P)<1.4||we>2.4&&we<3.7&&Math.abs(P)>.61&&Math.abs(P)<1.4||(ye=Xs(C,_)||Ka(C,_)||O1(C,_)||(Js(C,_)??ye),Os(C,_)||!ye&&!Bs(C,_))||_>89&&_<101&&C<-134&&C>-140&&(Yt(C,_,w1)||Ls(C,_,w1)<.22))return!1;const[N,te]=We(Be,C,_);if(N>wt-1.39&&N<wt-.78&&Math.abs(te)>.8&&Math.abs(te)<1.8||N>-.78&&N<.1&&Math.abs(te)>.63&&Math.abs(te)<1.9)return!1;const[Q,R]=We(et,C,_);if(Q>-1&&Q<.4&&Math.abs(R)>.51&&Math.abs(R)<3.9)return!1;const[V,J]=We(Ke,C,_);if(Math.abs(V-ct+.15)<.36&&Math.abs(J)>.9&&Math.abs(J)<Ne+.3||V>St-.48&&V<St+.15&&Math.abs(J)>1.14&&Math.abs(J)<1.94||rr(C,_,.38)||ar(C,_,.38))return!1;for(const ie of z)if(Math.hypot(C-ie.x,_-ie.z)<ie.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const W=Br(n,y,t.foliageDensity,(C,_,ee)=>x1(C,_,ee),b.balls);s.add(W.group);for(const C of W.obstacles)z.push(C);await a();const j=[];for(const C of y.lanterns.filter(_=>_.hanging)){const _=new qs(16761993,1.3,6.5,2);_.position.set(C.x,C.y-.9,C.z),_.castShadow=!1,s.add(_),j.push(_)}const U=[];{const[C,_]=ae(Ue,vt/2,0);U.push([C,_,Ue.ax,Ue.az,vt/2,Te,X0,2.4]);const[ee,le]=ae(Ke,(ct+St)/2,0),[me,ye]=ae(Be,wt/2,0);U.push([me,ye,Be.ax,Be.az,wt/2,1.27,Tt,1.5]),U.push([ee,le,Ke.ax,Ke.az,(ct-St)/2,Ne,Tt,2.2])}E0("covered passages",U.length,Se.uCoverA.value.length),U.forEach((C,_)=>{Se.uCoverA.value[_].set(C[0],C[1],C[2],C[3]),Se.uCoverB.value[_].set(C[4],C[5],C[6],C[7])});const Y=U.map(C=>({cx:C[0],cz:C[1],ax:C[2],az:C[3],halfLen:C[4]+1.2,halfWidth:C[5]+.2,height:C[6]+.2,density:.2}));{const C=Ye.a0,_=rt.a1,[ee,le]=ae(Ue,(C+_)/2,0);Y.push({cx:ee,cz:le,ax:Ue.ax,az:Ue.az,halfLen:(_-C)/2,halfWidth:Ye.hw+.2,height:3.6,density:.18})}E0("shaft air boxes",Y.length,Oe.air);const ue=(C,_)=>{for(const ee of U){const le=C-ee[0],me=_-ee[1],ye=le*ee[2]+me*ee[3],Ae=-le*ee[3]+me*ee[2];if(Math.abs(ye)<ee[4]&&Math.abs(Ae)<ee[5]+.1)return Math.min(1,(ee[4]-Math.abs(ye))/2)}return 0},se=(C,_)=>{for(const me of un.mats){const ye=C-me.x,Ae=_-me.z,Ee=Math.cos(me.angle),we=Math.sin(me.angle);if(Math.abs(Ee*ye+we*Ae)<me.along&&Math.abs(-we*ye+Ee*Ae)<me.across)return"pebble"}const[ee,le]=We(Ue,C,_);if(d1(ee,le)&&Math.abs(le)>Te)return"tile";if(ee>0&&ee<1.65&&le>.12&&le<Te)return"rubber";for(const me of it)if(pt(me,C,_)&&me.kind===2)return"glaze";if(O1(C,_)&&In(C,_)[0]>=.15)return"tile";if(h1(C,_)||_>85&&C>-139)return"deck";for(const me of Et)if(l0(me,C,_).d<me.hw&&me.kind===2)return"glaze";return"tile"},de=ci([{f:Ue,a0:.2,a1:vt,c0:-Te+.05,c1:Te-.05,y0:De+.1,y1:X0-.1,n:1400},{f:Ue,a0:vt,a1:rt.a1,c0:-1.7,c1:rt.hw,y0:De+.1,y1:3.3,n:1600}]);s.add(de.group),e.add(s),o(1,"Ready");const he=[...W.emitters,{x:v1[0],z:v1[1],kind:"pool"},{x:p1[0],z:p1[1],kind:"pool"}];return{group:s,mats:n,arch:y,walkable:D,groundY:Yn,surfaceAt:se,coverAt:ue,airs:Y,lights:j,emitters:he,motes:de}}class ui{constructor(o){X(this,"x",0);X(this,"z",0);X(this,"yaw",0);X(this,"pitch",0);X(this,"eye",1.62);X(this,"y",0);X(this,"vx",0);X(this,"vz",0);X(this,"phase",0);X(this,"crouchT",0);X(this,"yawVel",0);X(this,"dip",0);X(this,"lastGround",0);X(this,"onStep",null);X(this,"speed",0);this.env=o}teleport(o,t,s,n,a){this.x=o,this.z=t,this.yaw=s*Math.PI/180,this.pitch=n*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,t),this.y=a!==void 0?a-this.eye:this.lastGround}update(o,t,s){var m;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(o,.001)*.15;const n=t.crouch?1:0;this.crouchT+=(n-this.crouchT)*Math.min(1,o*8);const a=t.crouch?.75:t.run?2.7:1.4,r=Math.sin(this.yaw),u=-Math.cos(this.yaw),l=Math.cos(this.yaw),i=Math.sin(this.yaw);let c=r*t.move.y+l*t.move.x,f=u*t.move.y+i*t.move.x;const h=Math.hypot(c,f);h>1&&(c/=h,f/=h);const g=c*a,p=f*a,d=h>.01?7:9;this.vx+=(g-this.vx)*Math.min(1,o*d),this.vz+=(p-this.vz)*Math.min(1,o*d);const v=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let y=0;y<v;y++){const M=this.vx*o/v,b=this.vz*o/v,z=this.x+M,D=this.z+b;this.env.walkable(z,D)?(this.x=z,this.z=D):this.env.walkable(z,this.z)?(this.x=z,this.vz*=.5):this.env.walkable(this.x,D)?(this.z=D,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}this.speed=Math.hypot(this.vx,this.vz);const w=this.env.groundY(this.x,this.z);Math.abs(w-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=w,this.y+=(w-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const x=this.phase;this.phase+=this.speed*o*(t.run?2.15:2.6),Math.floor(x/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((m=this.onStep)==null||m.call(this,this.speed))}apply(o,t,s){const n=this.eye-(this.eye-1.05)*this.crouchT,a=t,r=Math.min(1,this.speed/2.7),u=Math.abs(Math.sin(this.phase))*(.022+.03*r)*a*Math.min(1,this.speed/.6),l=Math.sin(this.phase)*.012*a*Math.min(1,this.speed/.6),i=Math.sin(s*1.6)*.004*a,c=Math.cos(this.yaw),f=Math.sin(this.yaw);o.position.set(this.x+c*l,this.y+n+u+i-this.dip*a,this.z+f*l),o.rotation.order="YXZ";const h=Rs.clamp(-this.yawVel*.012,-.05,.05)*a+Math.sin(this.phase*.5)*.004*a*r;o.rotation.set(this.pitch+Math.sin(s*.9)*.002*a,-this.yaw,h)}}function Sn(e,o,t=!1){const s=Math.floor(e.sampleRate*o),n=e.createBuffer(2,s,e.sampleRate);for(let a=0;a<2;a++){const r=n.getChannelData(a);let u=0,l=0,i=0;for(let c=0;c<s;c++){const f=Math.random()*2-1;t?(u=.99765*u+f*.099,l=.963*l+f*.2965,i=.57*i+f*1.0526,r[c]=(u+l+i+f*.1848)*.18):r[c]=f}}return n}function Mn(e,o,t){const s=Math.floor(e.sampleRate*o),n=e.createBuffer(2,s,e.sampleRate);for(let a=0;a<2;a++){const r=n.getChannelData(a);for(let u=0;u<s;u++){const l=u/e.sampleRate;r[u]=(Math.random()*2-1)*Math.pow(1-l/o,3)*.5}for(const u of t){const l=Math.floor((u+a*.0031)*e.sampleRate);l<s&&(r[l]+=.6*(1-u/o))}}return n}class fi{constructor(o){X(this,"ctx",null);X(this,"master");X(this,"dry");X(this,"wetIn");X(this,"wetOut");X(this,"passageSend");X(this,"courtSend");X(this,"noise");X(this,"pink");X(this,"cicadas",[]);X(this,"pools");X(this,"poolGain");X(this,"poolPanner");X(this,"outside");X(this,"nextSong",0);X(this,"nextVoice",0);X(this,"birds");X(this,"whistle");X(this,"enabled",!0);this.pools=o.filter(t=>t.kind==="pool"),this.birds=o.filter(t=>t.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const t=new o;this.ctx=t,t.resume(),this.noise=Sn(t,3),this.pink=Sn(t,6,!0);const s=t.createBiquadFilter();s.type="highpass",s.frequency.value=36;const n=t.createDynamicsCompressor();n.threshold.value=-18,n.ratio.value=3,this.master=t.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,t.currentTime,.18),this.master.connect(s).connect(n).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.outside=t.createGain(),this.outside.connect(this.dry),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const a=t.createConvolver();a.buffer=Mn(t,.75,[.009,.018,.027,.041,.055]);const r=t.createConvolver();r.buffer=Mn(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(a).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(r).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,t=1){const s=this.ctx.createBufferSource();return s.buffer=o,s.loop=!0,s.playbackRate.value=t,s.loopStart=Math.random()*.5,s.start(0,Math.random()*o.duration),s}panner(o,t,s,n=3,a=1.2){const r=this.ctx.createPanner();return r.panningModel="HRTF",r.distanceModel="inverse",r.refDistance=n,r.rolloffFactor=a,r.positionX.value=o,r.positionY.value=t,r.positionZ.value=s,r}beds(){const o=this.ctx;{const n=this.loop(this.pink,1),a=o.createBiquadFilter();a.type="bandpass",a.frequency.value=1400,a.Q.value=.4;const r=o.createGain();r.gain.value=.016;const u=o.createOscillator();u.frequency.value=.07;const l=o.createGain();l.gain.value=.009,u.connect(l).connect(r.gain),u.start(),n.connect(a).connect(r).connect(this.outside)}for(const[n,a,r]of[[-214,8.3,.67],[-75,11.8,.84]]){const u=o.createBiquadFilter();u.type="lowpass",u.frequency.value=750,u.Q.value=-3;const l=o.createGain();l.gain.value=.037;const i=o.createOscillator();i.frequency.value=1/a;const c=o.createGain();c.gain.value=.022,i.connect(c).connect(l.gain);const f=o.createGain();f.gain.value=420,i.connect(f).connect(u.frequency),i.start(),this.loop(this.pink,r).connect(u).connect(l).connect(this.panner(n,0,250,85,.35)).connect(this.outside)}const t=this.birds,s=[];for(const n of t)s.every(a=>Math.hypot(a.x-n.x,a.z-n.z)>12)&&s.push(n);for(const n of s.slice(0,7)){const a=this.loop(this.noise,1),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=4200+Math.random()*2500,r.Q.value=6;const u=o.createGain();u.gain.value=0;const l=o.createOscillator();l.type="square",l.frequency.value=55+Math.random()*60;const i=o.createGain();i.gain.value=.5,l.connect(i).connect(u.gain),l.start();const c=o.createGain();c.gain.value=0;const f=this.panner(n.x,3.5,n.z,2.5,1.4);a.connect(r).connect(u).connect(c).connect(f),f.connect(this.dry),f.connect(this.wetIn),this.cicadas.push({g:c,p:f,x:n.x,z:n.z})}{const n=this.loop(this.noise,.5),a=o.createBiquadFilter();a.type="bandpass",a.frequency.value=600,a.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const r=o.createOscillator();r.frequency.value=.6;const u=o.createGain();u.gain.value=300,r.connect(u).connect(a.frequency),r.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),n.connect(a).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,t){const s=this.ctx,n=this.nextVoice;this.nextVoice=1-n;const a=this.birds.filter(f=>{const h=Math.hypot(o-f.x,t-f.z);return h>5&&h<17}),r=a[Math.floor(Math.random()*a.length)]??this.birds[0];if(!r){this.nextSong=1/0;return}const u=this.panner(r.x,4.4,r.z,8,.65);u.connect(this.outside);const l=.91+Math.random()*.18;let i=s.currentTime+.04;const c=(f,h,g,p,d)=>{const v=s.createOscillator();v.setPeriodicWave(this.whistle);const w=f*(.9+Math.random()*.2);v.frequency.setValueAtTime(h*l,i),v.frequency.exponentialRampToValueAtTime(g*l,i+w*.32),v.frequency.exponentialRampToValueAtTime(p*l,i+w*.86),v.frequency.exponentialRampToValueAtTime(p*l*.92,i+w);const x=s.createGain();x.gain.setValueAtTime(0,i);const m=d*(2+Math.random()*.5);x.gain.linearRampToValueAtTime(m,i+.012),x.gain.exponentialRampToValueAtTime(m*.65,i+w*.62),x.gain.linearRampToValueAtTime(0,i+w),v.connect(x).connect(u),v.start(i),v.stop(i+w),i+=w+.008+Math.random()*.014};if(!n)c(.19,1740,2310,2100,.021),c(.1,2040,1790,1590,.016),i+=.08+Math.random()*.12,c(.13,1470,1690,2590,.019),Math.random()<.7&&c(.15,2610,2490,1780,.014);else{c(.095,2980,3550,2460,.012),i+=.1;const f=3+Math.floor(Math.random()*4);for(let h=0;h<f;h++){const g=3420-h*95;c(.062,g,g*1.15,g*.75,.012-h*.001)}}this.nextSong=i+2.2+Math.random()*4.8}step(o,t,s){if(!this.ctx||!this.enabled)return;const n=this.ctx,a=n.currentTime,r=n.createBufferSource();r.buffer=this.noise;const u=n.createBiquadFilter(),l=n.createBiquadFilter(),i=n.createGain(),c=(s?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let f=.06;switch(o){case"glaze":u.type="bandpass",u.frequency.value=3200,u.Q.value=1.5,f=.09;break;case"pebble":u.type="bandpass",u.frequency.value=2200,u.Q.value=.6,f=.12;break;case"rubber":u.type="lowpass",u.frequency.value=320,u.Q.value=.7,f=.08;break;case"deck":u.type="bandpass",u.frequency.value=1500,u.Q.value=1,f=.05;break;default:u.type="bandpass",u.frequency.value=2400,u.Q.value=1.1,f=.06}if(l.type="peaking",l.frequency.value=350,l.gain.value=8,i.gain.setValueAtTime(0,a),i.gain.linearRampToValueAtTime(.32*c,a+.004),i.gain.exponentialRampToValueAtTime(.001,a+f),r.playbackRate.value=.94+Math.random()*.12,r.connect(u).connect(l).connect(i),i.connect(this.dry),i.connect(this.wetIn),r.start(a,Math.random()*2,f+.02),o==="pebble")for(let h=1;h<3;h++){const g=n.createBufferSource();g.buffer=this.noise;const p=n.createGain();p.gain.setValueAtTime(0,a+h*.025),p.gain.linearRampToValueAtTime(.12*c,a+h*.025+.003),p.gain.exponentialRampToValueAtTime(.001,a+h*.025+.04),g.connect(u),g.connect(p).connect(this.dry),g.start(a+h*.025,Math.random()*2,.05)}}update(o,t,s,n,a,r){if(!this.ctx)return;const u=this.ctx,l=u.listener,i=u.currentTime;l.positionX&&(l.positionX.setTargetAtTime(o,i,.05),l.positionY.setTargetAtTime(t,i,.05),l.positionZ.setTargetAtTime(s,i,.05),l.forwardX.setTargetAtTime(Math.sin(n),i,.05),l.forwardY.value=0,l.forwardZ.setTargetAtTime(-Math.cos(n),i,.05),l.upX.value=0,l.upY.value=1,l.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*a,i,.3),this.courtSend.gain.setTargetAtTime(.25*(1-a),i,.3),this.cicadas.forEach((h,g)=>{const p=Math.max(0,Math.sin(r*(.09+g*.013)+g*2.1));h.g.gain.setTargetAtTime(.019*p*p*(1-.6*a),i,.5)});let c=1/0,f;for(const h of this.pools){const g=Math.hypot(o-h.x,s-h.z);g<c&&(c=g,f=h)}f&&(this.poolPanner.positionX.value=f.x,this.poolPanner.positionZ.value=f.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-c/14),i,.4),this.outside.gain.setTargetAtTime(1-a*.59,i,.32),this.enabled&&i>=this.nextSong&&this.song(o,s)}}const hi={x0:-130,x1:34,z0:90,z1:245},xo=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"}],je=e=>document.getElementById(e);function F0(e,o){je("loader-bar").style.width=Math.round(e*100)+"%",je("loader-text").textContent=o}function S1(e){const o=je("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",je("loader").hidden=!0}const di=()=>new Promise(e=>requestAnimationFrame(()=>e()));function pi(e,o){if(pt(it[1],e,o)||pt(it[2],e,o))return"Calle Elena · covered walkway";if(pt(it[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>ze.x0&&e<ze.x1&&o>ze.z0&&o<ze.z1)return"North pool";let t="",s=9;for(const n of Et){const a=l0(n,e,o).d;a<s&&(s=a,t=n.name)}return t}async function vi(){var xe;const e=ha(),o=xo.find(T=>{var F;return T.id===((F=e.cam)==null?void 0:F.toUpperCase())}),t=o?xo[0]:u1[0];o||Wa();{const T=new URLSearchParams(location.search);T.get("el")&&(P0.el=Number(T.get("el"))),T.get("az")&&(P0.az=Number(T.get("az")))}L0&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const s=je("view"),n=new J1(e.time?{time:e.time}:{});e.quality?n.value.quality=e.quality:L0&&!localStorage.getItem("villacana-pilot-settings-v2")&&(n.value.quality=J1.defaultQuality(!0)),(e.cam||!e.hud)&&(n.value.flashlight=!1);let a;try{a=new Ra(s,()=>n.value)}catch(T){S1("WebGL 2 is required. "+T.message);return}if(!a.caps.webgl2||!a.caps.halfFloat){S1("This browser lacks WebGL 2 with half-float render targets.");return}a.debug=e.debug;const r=a.renderer,u=new k1,l=new Gs(62,16/9,.05,400);u.add(l),F0(.05,"Lighting the sky");const i=new Na(r);u.add(i.dome);const c=new Is(16777215,1);c.castShadow=!0,u.add(c,c.target),a.sun=c;const f=new _s(16773596,0,22,.42,.55,1.6);f.position.set(.12,-.18,0),f.target.position.set(0,-.3,-4),l.add(f,f.target);let h=t.shafts??1;a.viewEV=t.ev??0;let g=X1(n.value.time);const p=()=>{g=X1(n.value.time),c.color.copy(g.colour),c.intensity=Se.uSunIntensity.value,a.sunColor.copy(g.colour).multiplyScalar(Se.uSunIntensity.value/7),a.shaftGain=(n.value.time==="golden"?3.45:1)*h,a.flare=n.value.time==="midday"?.5:1,Ua(c,g.dir,g0[n.value.quality].shadowSize,o&&hi),r.shadowMap.needsUpdate=!0,i.refreshEnvironment(u);const T=Math.max(.1,Math.sin(g.sun.elevation*Math.PI/180)),F=Se.uSunIntensity.value*Math.pow(T,.6)*.42*(1+.9*Se.uSkyWarm.value);Se.uGroundBounce.value.setRGB(g.colour.r*.4*F,g.colour.g*.26*F,g.colour.b*.17*F)},d=g0[n.value.quality];a.setQuality(d);const v=()=>Math.min(window.devicePixelRatio||1,2),w=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],x=()=>{const[T,F]=w();a.fit(T,F,e.w?1:v()),l.aspect=T/F,l.fov=T<F?78:62,l.updateProjectionMatrix()};x(),p(),F0(.15,o?"Building the Paseo":"Building Calle Elena"),await di();const m=o?null:Ha().catch(T=>(console.warn("Miguel banana unavailable",T),null)),y=o?await(await rs(async()=>{const{buildCoast:T}=await import("./index-cWlDWzn3.js");return{buildCoast:T}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildCoast(u):await li(u,(T,F)=>F0(.15+.7*T,F),d),M=await m;M&&((xe=y.group.getObjectByName("W1"))==null||xe.add(M)),a.setAirBoxes(y.airs),r.shadowMap.needsUpdate=!0;const b=new ui({walkable:y.walkable,groundY:y.groundY}),z=new fi(y.emitters);z.setEnabled(n.value.sound);const D=o??fa(e.cam),W=(T,F=!0)=>{b.teleport(T.x,T.z,T.yaw,T.pitch,T.y);const ve=T.time??"golden";F&&(a.viewEV=T.ev??0);const pe=T.sunEl??NaN,Pe=T.sunAz??NaN,Xe=F?T.warm??0:Se.uSkyWarm.value,Qe=!(Object.is(r0.el,pe)&&Object.is(r0.az,Pe))||Xe!==Se.uSkyWarm.value;if(Se.uSkyWarm.value=Xe,F&&(h=T.shafts??1,a.shaftGain=(n.value.time==="golden"?3.45:1)*h,r0.el=pe,r0.az=Pe),F&&(!e.time&&n.value.time!==ve||Qe)){e.time||(n.value.time=ve),p();const ut=document.getElementById("s-time");ut&&(ut.value=ve)}if(a.glareWorld=null,a.glareAmt=0,F&&T.glare){b.apply(l,0,0),l.updateMatrixWorld();const Wt=new Z(T.glare[0]*2-1,T.glare[1]*2-1,.5).unproject(l).sub(l.position).normalize();a.glareWorld=l.position.clone().addScaledVector(Wt,11),a.glareAmt=T.glare[2]}const yt=je("compare");yt.src="photos-ref/"+T.photo+".jpg"};W(D??t,!!D),b.apply(l,0,0),F0(.92,"Compiling shaders"),await r.compileAsync(u,l),F0(1,"Ready"),je("loader").hidden=!0;let j=e.autostart||!e.hud?"play":"title",Y=!!D&&(!e.hud||e.autostart)&&!e.hud;const ue=new Set,se={move:new tt,run:!1,crouch:!1,lookDX:0,lookDY:0};let de=!1,he=!1;const C={id:-1,x:0,y:0,cx:0,cy:0},_={id:-1,x:0,y:0};let ee=!1,le=0,me=0;const ye=.0022,Ae=je("hud"),Ee=je("panel"),we=je("title"),P=T=>{const F=je("toast");F.textContent=T,F.classList.add("show"),clearTimeout(P.h),P.h=window.setTimeout(()=>F.classList.remove("show"),1800)},N=T=>{j=T,we.hidden=T!=="title",Ae.hidden=T==="title"||!e.hud,Ee.hidden=T!=="pause",T!=="play"&&document.pointerLockElement&&document.exitPointerLock()};N(j);const te=()=>{j==="play"&&n.value.sound&&z.start()};window.addEventListener("click",te),window.addEventListener("pointerdown",te),window.addEventListener("touchend",te,{passive:!0});const Q=()=>{if(!(L0||!e.hud))try{const T=s.requestPointerLock();T&&typeof T.catch=="function"&&T.catch(()=>{})}catch{}};je("explore").addEventListener("click",()=>{Y=!1,N("play"),Q()});const R=()=>N("pause");je("title-gear").addEventListener("click",R),je("btn-pause").addEventListener("click",R),je("panel-close").addEventListener("click",()=>N(we.hidden||j!=="title"?"play":"title")),je("btn-resume").addEventListener("click",()=>{N("play"),Q()}),je("btn-restart").addEventListener("click",()=>{W(t),N("play"),Q(),P(o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&j==="play"&&!L0&&N("pause")}),s.addEventListener("click",()=>{j==="play"&&!document.pointerLockElement&&Q()}),window.addEventListener("keydown",T=>{var F,ve;T.repeat||te(),ue.add(T.code),T.code==="Escape"&&(j==="pause"?(N("play"),Q()):j==="play"&&N("pause")),j==="play"&&(T.code==="KeyF"&&!T.shiftKey&&(n.set("flashlight",!n.value.flashlight),P(n.value.flashlight?"Torch on":"Torch off")),T.code==="KeyF"&&T.shiftKey&&((ve=(F=document.documentElement).requestFullscreen)==null||ve.call(F)),T.code==="KeyG"&&(n.set("bounce",!n.value.bounce),P(n.value.bounce?"Bounced light on":"Bounced light off")),T.code==="KeyC"&&(de=!de),T.code==="KeyP"&&O())}),window.addEventListener("keyup",T=>ue.delete(T.code)),window.addEventListener("blur",()=>ue.clear()),document.addEventListener("mousemove",T=>{j==="play"&&(document.pointerLockElement===s?(se.lookDX+=T.movementX*ye,se.lookDY+=T.movementY*ye):ee&&(se.lookDX+=(T.clientX-le)*ye*1.4,se.lookDY+=(T.clientY-me)*ye*1.4,le=T.clientX,me=T.clientY))}),s.addEventListener("mousedown",T=>{ee=!0,le=T.clientX,me=T.clientY}),window.addEventListener("mouseup",()=>ee=!1);const V=je("stick"),J=V.querySelector("i");V.addEventListener("touchstart",T=>{const F=T.changedTouches[0],ve=V.getBoundingClientRect();C.id=F.identifier,C.cx=ve.left+ve.width/2,C.cy=ve.top+ve.height/2,C.x=(F.clientX-C.cx)/(ve.width/2),C.y=(F.clientY-C.cy)/(ve.height/2),T.preventDefault()},{passive:!1});const ie=T=>{for(const F of Array.from(T.changedTouches))if(F.identifier===C.id){const ve=V.getBoundingClientRect();let pe=(F.clientX-C.cx)/(ve.width/2),Pe=(F.clientY-C.cy)/(ve.height/2);const Xe=Math.hypot(pe,Pe);Xe>1&&(pe/=Xe,Pe/=Xe),C.x=pe,C.y=Pe,J.style.transform="translate("+pe*34+"px,"+Pe*34+"px)"}else F.identifier===_.id&&(se.lookDX+=(F.clientX-_.x)*.0048,se.lookDY+=(F.clientY-_.y)*.0048,_.x=F.clientX,_.y=F.clientY);T.preventDefault()},S=T=>{for(const F of Array.from(T.changedTouches))F.identifier===C.id&&(C.id=-1,C.x=C.y=0,J.style.transform=""),F.identifier===_.id&&(_.id=-1)};s.addEventListener("touchstart",T=>{if(j!=="play")return;const F=T.changedTouches[0];_.id<0&&(_.id=F.identifier,_.x=F.clientX,_.y=F.clientY),T.preventDefault()},{passive:!1}),window.addEventListener("touchmove",ie,{passive:!1}),window.addEventListener("touchend",S),window.addEventListener("touchcancel",S),je("btn-crouch").addEventListener("click",()=>de=!de),je("btn-run").addEventListener("click",()=>{he=!he,je("btn-run").classList.toggle("on",he)}),je("btn-torch").addEventListener("click",()=>n.set("flashlight",!n.value.flashlight));const k=[["exposure",T=>(T>=0?"+":"")+T.toFixed(1)+" EV"],["bodycam",T=>Math.round(T*100)+"%"],["motion",T=>Math.round(T*100)+"%"],["sharpness",T=>Math.round(T*100)+"%"]];for(const[T,F]of k){const ve=je("s-"+T),pe=je("o-"+T);ve.value=String(n.value[T]),pe.textContent=F(Number(ve.value)),ve.addEventListener("input",()=>{n.set(T,Number(ve.value)),pe.textContent=F(Number(ve.value))})}const q=je("s-quality"),I=()=>q.querySelectorAll("button").forEach(T=>T.classList.toggle("on",T.dataset.q===n.value.quality));I(),q.querySelectorAll("button").forEach(T=>T.addEventListener("click",()=>{const F=T.dataset.q;n.set("quality",F),a.setQuality(g0[F]),x(),p(),I(),P(g0[F].label)}));const E=je("s-time");E.value=n.value.time,E.addEventListener("change",()=>{n.set("time",E.value),p()});const G=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[T,F]of G){const ve=je(T);ve.checked=!!n.value[F],ve.addEventListener("change",()=>n.set(F,ve.checked))}n.on((T,F)=>{for(const[ve,pe]of G)pe===F&&(je(ve).checked=!!T[pe]);F==="sound"&&(z.setEnabled(T.sound),T.sound&&z.start())});const K=je("photo-views");for(const T of[...u1,...xo]){const F=document.createElement("button");F.innerHTML="<b>"+T.id+"</b>"+T.label,F.title=T.note+" ("+T.photo+")",F.addEventListener("click",()=>{if(xo.includes(T)!==!!o){const ve=new URL(location.href);ve.searchParams.set("cam",T.id),location.assign(ve);return}W(T),N("play"),Q()}),K.appendChild(F)}const L=je("t-compare");L.addEventListener("change",()=>je("compare").hidden=!L.checked);const O=()=>{a.render(u,l,{time:performance.now()/1e3,dt:1/60});const T=s.toDataURL("image/jpeg",.92),F=document.createElement("a"),ve=new Date,pe=Pe=>String(Pe).padStart(2,"0");F.download="villacana-"+ve.getFullYear()+"-"+pe(ve.getMonth()+1)+"-"+pe(ve.getDate())+"T"+pe(ve.getHours())+"-"+pe(ve.getMinutes())+"-"+pe(ve.getSeconds())+".jpg",F.href=T,F.click(),P("Still saved")};je("btn-save").addEventListener("click",O),window.addEventListener("resize",x);let $=performance.now(),fe=0,B=0,H=0,ce=0,ne="",oe=0;const re={camera:l,pipeline:a,scene:u,store:n,world:y,player:b,frames:0,fps:0,openPanel:R,goHero:W};window.__pilot=re;const Me=T=>{const F=Math.min(.1,(T-$)/1e3);$=T;const ve=T/1e3;Se.uTime.value=ve;const pe=n.value;if(Se.uBounce.value+=((pe.bounce?1:0)-Se.uBounce.value)*Math.min(1,F*6),f.intensity=pe.flashlight?14:0,j==="play"&&!Y){const Pe=Xe=>ue.has(Xe)?1:0;se.move.set(Pe("KeyD")-Pe("KeyA")+C.x,Pe("KeyW")+Pe("ArrowUp")-Pe("KeyS")-Pe("ArrowDown")-C.y),se.lookDX+=(Pe("ArrowRight")-Pe("ArrowLeft"))*F*1.8,se.run=ue.has("ShiftLeft")||ue.has("ShiftRight")||he||Math.hypot(C.x,C.y)>.95,se.crouch=de,b.update(F,se,pe.motion)}else j==="title"&&(se.lookDX=Math.sin(ve*.15)*6e-4,se.lookDY=0,se.move.set(0,0),b.update(F,se,pe.motion));if(se.lookDX=0,se.lookDY=0,b.apply(l,Y?0:pe.motion,ve),i.follow(l),z.update(l.position.x,l.position.y,l.position.z,b.yaw,y.coverAt(b.x,b.z),ve),j==="play"&&e.hud){const Pe=o?"Paseo · provisional":pi(b.x,b.z);Pe!==ne&&(ne=Pe,oe=ve,je("place").textContent=Pe),je("place").style.opacity=ve-oe<3.5?"1":"0"}y.motes.group.visible=pe.shafts,y.motes.bind(c,a.height/(2*Math.tan(l.fov*Math.PI/360))),a.render(u,l,{time:ve,dt:F}),fe++,ce++,H+=F,H>1&&(B=ce/H,ce=0,H=0),re.frames=fe,re.fps=Math.round(B),requestAnimationFrame(Me)};b.onStep=T=>z.step(y.surfaceAt(b.x,b.z),T,se.crouch),requestAnimationFrame(Me)}vi().catch(e=>S1(String(e&&e.message?e.message:e)));export{ci as b};
