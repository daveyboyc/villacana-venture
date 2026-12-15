const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-bL8GS2mJ.js","./asset-BP3CykV6.js","./paseo-details-BHx05lO0.js","./smooth-path-DY9s-ON0.js","./middle_pool-BQ5eeh5h.js","./materials-BUNTvIid.js","./catalog-CqavwqT-.js","./modulepreload-polyfill-B5Qt9EMX.js","./junction_lawns-CobQDYWF.js"])))=>i.map(i=>d[i]);
var cs=Object.defineProperty;var ls=(e,o,t)=>o in e?cs(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var K=(e,o,t)=>ls(e,typeof o!="symbol"?o+"":o,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as Pn,a as Fe,g as D0,l as us,G as fs,m as M0,c as It,d as j1,n as Yt,e as Q0,w as bt,f as u0,h as r1,i as i1,j as Ht,k as Pt,o as N1,_ as hs}from"./middle_pool-BQ5eeh5h.js";import{V as ft,C as ye,b as X,D as ds,R as D1,H as qo,B as jt,F as Ye,O as ps,S as T1,M as _e,c as C1,W as Dn,L as J0,d as et,e as _t,U as c1,f as vs,g as ms,N as gs,h as ws,P as xs,i as bs,j as ys,I as E1,k as Ss,l as Ms,m as ks,n as zs,o as W1,p as Ps,q as Ds,r as $t,a as Ts,s as Ro,t as Tn,u as Cn,G as Rt,v as T0,w as Cs,x as Es,y as En,z as As,A as A1,E as An,J as Ct,K as H0,Q as l1,T as O0,X as qn,Y as qs,Z as Rn,_ as so,$ as Rs,a0 as Gs,a1 as Is,a2 as U1,a3 as _s,a4 as Fs,a5 as Ls,a6 as js,a7 as Ns,a8 as Ws,a9 as Us}from"./asset-BP3CykV6.js";import{c as zt,a as Go,d as V1,b as Uo,e as Jt,l as B1,f as ao}from"./junction_lawns-CobQDYWF.js";function yo(e){let o=0;for(let t=0;t<e.length;t++){const s=e[t],n=e[(t+1)%e.length];o+=s[0]*n[1]-n[0]*s[1]}return o/2}function Xt(e,o,t){let s=!1;for(let n=0,a=t.length-1;n<t.length;a=n++){const r=t[n][0],f=t[n][1],l=t[a][0],c=t[a][1];f>o!=c>o&&e<(l-r)*(o-f)/(c-f)+r&&(s=!s)}return s}function Gn(e,o,t,s,n,a){const r=n-t,f=a-s,l=r*r+f*f;let c=l>0?((e-t)*r+(o-s)*f)/l:0;return c=Math.max(0,Math.min(1,c)),Math.hypot(e-(t+c*r),o-(s+c*f))}function Vs(e,o,t){let s=1/0;for(let n=0;n+1<t.length;n++)s=Math.min(s,Gn(e,o,t[n][0],t[n][1],t[n+1][0],t[n+1][1]));return s}function Bs(e){let o=1/0,t=1/0,s=-1/0,n=-1/0;for(const a of e)o=Math.min(o,a[0]),t=Math.min(t,a[1]),s=Math.max(s,a[0]),n=Math.max(n,a[1]);return[o,t,s,n]}function st(e,o){const t=Math.hypot(o[0],o[1]),s=o[0]/t,n=o[1]/t;return{ox:e[0],oz:e[1],ax:s,az:n,cx:-n,cz:s}}function Ue(e,o,t){const s=o-e.ox,n=t-e.oz;return[s*e.ax+n*e.az,s*e.cx+n*e.cz]}function ae(e,o,t){return[e.ox+e.ax*o+e.cx*t,e.oz+e.az*o+e.cz*t]}const eo=(e,o,t)=>Math.max(o,Math.min(t,e)),wt={axis:Pn.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},Ie={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:Fe.end,stoneFrom:Fe.across[0]}},$1={along:8*Ie.ramp.pitch-Ie.gate,across:2*Ie.ramp.pitch-(Ie.ramp.crossPhase+1.5*Ie.ramp.pitch)},ge=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:H1,apron:Vo,lane:Bo}=wt,In=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${H1.along.map(ge)}));
  vec2 d = p - vec2(${H1.origin.map(ge)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${ge(wt.crossing)};
  pitch = apron ? ${ge(Vo.pitch)} : ${ge(Bo.pitch)};
  edge = (apron ? ${ge(Vo.edge)} : ${ge(Bo.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${ge(wt.slot)} : ${ge(wt.crossing)}),
              w.y + (apron ? ${ge(Vo.crossPhase)} : ${ge(Bo.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${ge(wt.slot)}) < ${ge(wt.slotHalfBand)}
      || abs(w.x-${ge(wt.crossing)}) < ${ge(wt.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:O1,ramp:$s,porch:Y1}=Ie,Hs=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${ge(O1.phase)},0.);
  vec2 landing = (p + vec2(${ge($1.along)},${ge($1.across)}))
                  * (${ge(O1.pitch)}/${ge($s.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${ge(Y1.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${ge(Y1.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,Os=`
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
`,v0=st(wt.axis.origin,wt.axis.along),Nt=(e,o)=>Ue(v0,e,o),qt=(e,o)=>ae(v0,e,o),_n=30,Ys=st(zt.foot,[zt.toward[0]-zt.foot[0],zt.toward[1]-zt.foot[1]]),Fn=e=>ae(Ys,_n,-e),Io=Nt(...Fn(0))[0],C0=[[2,.85],[6.4,.95],[wt.slot,.57],[wt.crossing,.57],[Io,.6]];function k0(e){for(let o=1;o<C0.length;o++){const[t,s]=C0[o-1],[n,a]=C0[o];if(e<=n)return s+(a-s)*Math.max(0,(e-t)/(n-t))}return .6}function Xs(e,o){const[t,s]=Nt(e,o);return t>=2&&t<Io&&Math.abs(s)<1.15?k0(t):void 0}function Ks(e,o){const[t,s]=Nt(e,o);return t>=2.2&&t<Io+.35&&Math.abs(s)<(t<=11.45?.78:.69)}function u1(e,o){const[t,s]=Nt(e,o);return t<25.6&&Math.abs(s)<2.3}function Zs(e,o){const[t,s]=Nt(e,o);return t>14&&t<25.7&&s>0&&s<2.25}function Qs(e,o){const[t,s]=Nt(e,o);return s>0&&s<1.25&&(Math.abs(t-17.48)<.93&&s>.67||Math.abs(t-22.83)<.86&&s>.54)}function f1(e){const o=e.map(t=>t.length);return()=>e.forEach((t,s)=>{t.length=o[s]})}const s0={x:-170.47,z:63.99,turn:-45,soil:.6},Y0=93.6,j0=Y0-Go.end,Re=-.27,N0=-Go.across[0],p0=Go.risers.map(e=>Y0-e),W0=71.7,q1=123;function S0(e,o){return o<N0?Re*p0.filter(t=>e>t).length/p0.length:Re*eo((e-j0)/Go.end,0,1)}function Js(e,o){const[t,s]=Nt(e,o);if(t>=W0&&t<=q1&&Math.abs(s)<=.95)return S0(t,s);if(t>=94.6&&t<=96.6&&s>=-2&&s<-.95)return Re}function ea(e,o){const[t,s]=Nt(e,o);return t>=64&&t<q1-.35&&Math.abs(s)<(t<71.7?.56:.61)||t>=94.85&&t<=96.35&&s>-1.76&&s<0}function $o(e,o){const[t,s]=qt(e,o);return{x:t,z:s}}const ta=[[26,-.45,1.5],[29.7,-.45,1.5]],t0=st(D0.center,D0.forward),_o=(e,o)=>ae(t0,e,o),Ln=(e,o)=>Ue(t0,e,o),{beds:oa,openings:na,doorway:Ho,paving:h1}=us,d1=[...h1.sections,...ta],X0=d1.slice(1).flatMap(([e,o,t],s)=>{const[n,a,r]=d1[s];return n<e?[{a:n,b:e,l:a,r:o,t:r,s:t}]:[]});function X1(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[t,s]=Ln(e,o),n=.23;if(t<-7.6||t>d1.at(-1)[0]-n)return!1;if(t<.35)return Math.abs(s)<D0.opening/2-n;const a=X0.find(f=>t<=f.b),r=(t-a.a)/(a.b-a.a);return s>a.l+(a.r-a.l)*r+n&&s<a.t+(a.s-a.t)*r-n}const jn=na.map(e=>{const[o,t]=e.facade,s=t[0]-o[0],n=t[1]-o[1],a=st(o,[s,n]);return{...e,frame:a,mid:Math.hypot(s,n)*e.at}}),rt=st([...Ie.origin],[...Ie.along]),ot=Ie.end,U0=[0,10,18,20.78,22.212226,23.61,29.5,ot],pt=e=>-.88552083*Math.max(0,(e-29.5)/(ot-29.5)),a0=(e,o=0)=>ae(rt,e,o+pt(e)),Oo=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(Ie.gate-Ie.ramp.end)/13.2];function je(e){const o=Math.max(1,U0.findIndex(t=>t>=e));return Oo[o-1]+(Oo[o]-Oo[o-1])*(e-U0[o-1])/(U0[o]-U0[o-1])}function Fo(e,o){const[t,s]=Ue(rt,e,o);return[t,s-pt(t)]}function sa(e,o){const[t,s]=Fo(e,o);if(Math.abs(t-22.212226)<.77&&s>=-2.1&&s<-1)return .6;if(t>=-1e-7&&t<=ot&&Math.abs(s)<=1)return je(t)}function aa(e,o){const[t,s]=Fo(e,o);if(!(t<-.5||t>ot||Math.abs(s)>1.5))return Math.abs(t-22.212226)<.77&&s<-.74?!0:t>=-1e-7&&Math.abs(s)<(t>ot-.45?.61:.77)}const ra=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,t,s])=>[[e,t],[o,t],[o,s],[e,s]].map(([n,a])=>ae(rt,n,a)));function ia(e,o){const[t,s]=Ue(rt,e,o);return t>11&&t<34.6&&s>-4.2&&s<5.4}const ca=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,t,s,n])=>{const[a,r]=a0(Number(o));return{id:"W2-"+e,label:String(n),photo:"IMG_"+e,x:a,z:r,yaw:Number(t),pitch:Number(s),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),la=[{s:11.45,c:-2.34,y:2.29,nx:-rt.ax,nz:-rt.az},{s:26.68,c:1.04,y:2.03,nx:-rt.cx,nz:-rt.cz}].map(({s:e,c:o,y:t,nx:s,nz:n})=>{const[a,r]=ae(rt,e,o);return{x:a,y:t,z:r,nx:s,nz:n,w:.69,text:"CALLE EVA"}}),V0={x0:-186,x1:-117,z0:10,z1:126},ua={x0:-250,x1:-100,z0:-20,z1:140},fa=36.4552,ha=-5.05,[da,pa]=_o(-1.45,0),[va,ma]=_o(12,.14),p1=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...ca,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...$o(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...$o(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...$o(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:da,z:pa,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:va,z:ma,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function ga(e){if(!e)return null;const o=e.toUpperCase();return p1.find(t=>t.id===o)??null}const m0={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},ro={grain:.019,halo:.032,fringe:0,distort:.103},K1={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function wa(){const e=new URLSearchParams(location.search),o=e.get("q"),t=e.get("t"),s=n=>{const a=e.get(n);return a?Number(a):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in m0?o:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:s("w"),h:s("h"),debug:e.get("debug")}}const F0=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function io(){const e=new ds(new Uint16Array(4),1,1,1);return e.format=D1,e.type=qo,e.needsUpdate=!0,e}const Me={uTime:{value:0},uSunDir:{value:new X(0,1,0)},uSunColor:{value:new ye(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new ye(.8,.6,.4)},uSkyZenith:{value:new ye(.1,.2,.4)},uSkyMid:{value:new ye(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new ye(1,.5,.2)},uSkyGround:{value:new ye(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:io()},uProbeB:{value:io()},uProbeC:{value:io()},uProbeD:{value:io()},uProbeOrigin:{value:new X(0,0,0)},uProbeSize:{value:new X(1,1,1)},uProbeOn:{value:0},uPcss:{value:new ft(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new ft(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new ft(0,0,-100,1))},uGroundBounce:{value:new ye(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new ft(0,0,0,0))},uSkyWarm:{value:0}},R1=new jt;R1.setAttribute("position",new Ye([-1,-1,0,3,-1,0,-1,3,0],3));R1.setAttribute("uv",new Ye([0,0,2,0,0,2],2));const xa="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",to=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,ba=new ps(-1,1,1,-1,0,1),Nn=new T1,G1=new _e(R1,void 0);G1.frustumCulled=!1;Nn.add(G1);function Ft(e,o,t={}){return new C1({vertexShader:xa,fragmentShader:e,uniforms:o,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Lt(e,o,t){G1.material=o,e.setRenderTarget(t),e.render(Nn,ba)}function Bt(e,o,t={}){return new Dn(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:qo,format:D1,minFilter:J0,magFilter:J0,depthBuffer:!1,generateMipmaps:!1,...t})}const ya=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${to}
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
}`,Sa=`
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
}`;class Ma{constructor(o,t){K(this,"rt");K(this,"tmp");K(this,"gtao");K(this,"blur");K(this,"frame",0);this.rt=Bt(o,t,{type:c1}),this.tmp=Bt(o,t,{type:c1}),this.gtao=Ft(ya,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new _t},uProj:{value:new _t},uRes:{value:new et(o,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Ft(Sa,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new et(1/o,1/t)},uProjInv:{value:new _t}})}resize(o,t){this.rt.setSize(o,t),this.tmp.setSize(o,t),this.gtao.uniforms.uRes.value.set(o,t),this.blur.uniforms.uTexel.value.set(1/o,1/t)}render(o,t,s,n){const a=this.gtao.uniforms;a.tDepth.value=s,a.tG.value=n,a.uProjInv.value.copy(t.projectionMatrixInverse),a.uProj.value.copy(t.projectionMatrix),a.uFrame.value=this.frame++%16,Lt(o,this.gtao,this.tmp);const r=this.blur.uniforms;r.tAO.value=this.tmp.texture,r.tDepth.value=s,r.uProjInv.value.copy(t.projectionMatrixInverse),Lt(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const ka=`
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
}`,za=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class Pa{constructor(o,t){K(this,"down",[]);K(this,"up",[]);K(this,"downMat");K(this,"upMat");K(this,"levels",5);this.downMat=Ft(ka,{tSrc:{value:null},uTexel:{value:new et},uClamp:{value:40}}),this.upMat=Ft(za,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new et},uMix:{value:.9}}),this.build(o,t)}build(o,t){for(const s of[...this.down,...this.up])s.dispose();this.down=[],this.up=[];for(let s=0;s<this.levels;s++){const n=Math.pow(2,s+1);this.down.push(Bt(o/n,t/n)),this.up.push(Bt(o/n,t/n))}}resize(o,t){this.build(o,t)}get output(){return this.up[0].texture}render(o,t,s,n){let a=t,r=s,f=n;for(let h=0;h<this.levels;h++)this.downMat.uniforms.tSrc.value=a,this.downMat.uniforms.uTexel.value.set(1/r,1/f),Lt(o,this.downMat,this.down[h]),a=this.down[h].texture,r=this.down[h].width,f=this.down[h].height;let l=this.down[this.levels-1].texture,c=this.down[this.levels-1].width,i=this.down[this.levels-1].height;for(let h=this.levels-1;h>=0;h--)this.upMat.uniforms.tLow.value=l,this.upMat.uniforms.tHigh.value=this.down[h].texture,this.upMat.uniforms.uTexel.value.set(1/c,1/i),this.upMat.uniforms.uMix.value=h===this.levels-1?0:.85,Lt(o,this.upMat,this.up[h]),l=this.up[h].texture,c=this.up[h].width,i=this.up[h].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const Da=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${to}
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
}`,Ta=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${to}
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
}`,Ca=`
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
}`;class Ea{constructor(o,t){K(this,"merged");K(this,"ldr");K(this,"fxaa");K(this,"merge");K(this,"comp");this.merged=Bt(o,t,{generateMipmaps:!0,minFilter:vs}),this.ldr=Bt(o,t,{type:c1}),this.fxaa=Ft(Ca,{tSrc:{value:null},uRes:{value:new et(o,t)}}),this.merge=Ft(Da,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new et(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new ft(0,0,0,0)},uGRes:{value:new et(o,t)}}),this.comp=Ft(Ta,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new et(o,t)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:ro.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:ro.halo},uFringe:{value:ro.fringe},uDistort:{value:ro.distort},uAutoExp:{value:1},uSunUV:{value:new X},uSunCol:{value:new ye},uFlare:{value:1},uGlare:{value:new X},uWarm:Me.uSkyWarm})}resize(o,t){this.merged.setSize(o,t),this.ldr.setSize(o,t),this.comp.uniforms.uRes.value.set(o,t),this.fxaa.uniforms.uRes.value.set(o,t),this.merge.uniforms.uGRes.value.set(o,t)}setHaze(o,t,s,n){this.merge.uniforms.uHazeCol.value.set(o,t,s,n)}mergeInputs(o,t,s,n,a,r,f,l,c){const i=this.merge.uniforms;i.tDepth.value=f??null,l&&(i.uNear.value=l.near,i.uFar.value=l.far),c&&i.uShaftRes.value.copy(c),i.tColor.value=t,i.tG.value=s,i.tAO.value=n,i.tShaft.value=a,i.tSSR.value=r,i.uAO.value=n?1:0,i.uShaft.value=a?1:0,i.uSSR.value=r?1:0,Lt(o,this.merge,this.merged)}finish(o,t,s,n,a){const r=this.comp.uniforms;r.uSunUV.value.copy(a.sunUV),r.uSunCol.value.copy(a.sunCol),r.uFlare.value=a.flare,a.glare?r.uGlare.value.copy(a.glare):r.uGlare.value.set(0,0,0),r.tHdr.value=t,r.tBloom.value=s,r.tExp.value=n,r.tG.value=a.gbuf,r.uEV.value=a.ev,r.uBodycam.value=a.bodycam,r.uSharp.value=a.sharp,r.uGrain.value=a.grain,r.uTime.value=a.time,r.uTone.value=a.tone,r.uAutoExp.value=a.auto?1:0,Lt(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Lt(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const Aa=`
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
}`;class qa{constructor(){K(this,"a",Bt(1,1));K(this,"b",Bt(1,1));K(this,"mat");K(this,"first",1);this.mat=Ft(Aa,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new et(1,1)}})}get texture(){return this.a.texture}render(o,t,s,n,a,r){const f=this.mat.uniforms;f.tColor.value=t,f.tG.value=r,f.tPrev.value=this.a.texture,f.uDt.value=Math.min(a,.1),f.uFirst.value=this.first,f.uSize.value.set(s,n),this.first=0,Lt(o,this.mat,this.b);const l=this.a;this.a=this.b,this.b=l}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const Xe={segments:24,rectangles:8,mats:4,air:4};function E0(e,o,t){if(o>t)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${t}`)}function w0(e){return{value:Array.from({length:e},()=>new ft(0,0,0,0))}}function co(e,o){const t=new Map;for(const s of e){if(!s.id||t.has(s.id))throw Error(`Invalid or duplicate ${o} ID: ${s.id}`);t.set(s.id,s)}return t}function Ra(e){const o=co(e,"section"),t=new Map;let s=0,n=0,a=0;for(const x of o.values()){t.set(x.id,co(x.lanes,x.id+" lane")),co(x.rectangles,x.id+" rectangle"),co(x.mats,x.id+" mat");for(const w of x.lanes){if(w.pts.length<2)throw Error(`Empty lane ${x.id}/${w.id}`);s+=w.pts.length-1}n+=x.rectangles.length,a+=x.mats.length}E0("lane segments",s,Xe.segments),E0("rectangles",n,Xe.rectangles),E0("mats",a,Xe.mats);const r=w0(Xe.segments),f=w0(Xe.segments),l=w0(Xe.rectangles),c=w0(Xe.rectangles),i=w0(Xe.rectangles),h=w0(Xe.mats),u={value:new ft(0,0,0,0)};let v=0,d=0,p=0;for(const x of o.values()){const w=t.get(x.id);for(const g of[...w.keys()].sort()){const y=w.get(g);let M=0;for(let b=1;b<y.pts.length;b++){const[z,D]=y.pts[b-1],[V,N]=y.pts[b],U=Math.hypot(V-z,N-D);if(!(U>0&&Number.isFinite(U)&&y.hw>0))throw Error(`Invalid segment ${x.id}/${g}/${b-1}`);r.value[v].set(z,D,V,N),f.value[v++].set(y.hw,y.front,M,y.kind),M+=U}}for(const g of x.rectangles)l.value[d].set(g.f.ox,g.f.oz,g.f.ax,g.f.az),c.value[d].set(g.a0,g.a1,g.c0,g.c1),i.value[d++].set(g.kind,g.y,0,0);for(const g of x.mats)h.value[p].set(g.x,g.z,g.along,g.angle),u.value.setComponent(p++,g.across)}function m(x,w,g){var M,b;const y=(b=(M=t.get(x))==null?void 0:M.get(w))==null?void 0:b.pts;if(!(y!=null&&y[g])||!y[g+1])throw Error(`Missing paving axis ${x}/${w}/${g}`);return{value:new ft(...y[g],...y[g+1])}}return{segment:m,uniforms:{uLaneA:r,uLaneB:f,uRectA:l,uRectB:c,uRectC:i,uMatA:h,uMatAcross:u}}}const Ga=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${Xe.air}]; uniform vec4 uAirB[${Xe.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${to}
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
  for (int i = 0; i < ${Xe.air}; i++) {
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
  for (int i = 0; i < ${Xe.air}; i++) {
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
}`;class Ia{constructor(o,t,s,n){K(this,"rt");K(this,"mat");K(this,"frame",0);K(this,"invVP",new _t);E0("shaft air boxes",n.length,Xe.air),this.rt=Bt(o,t);const a=Array.from({length:Xe.air},()=>new ft),r=Array.from({length:Xe.air},()=>new ft);n.forEach((f,l)=>{a[l].set(f.cx,f.cz,f.halfLen,f.halfWidth),r[l].set(f.ax,f.az,f.density,f.height)}),this.mat=Ft(Ga,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new _t},uCam:{value:new X},uSunDir:{value:new X},uSunColor:{value:new ye},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:a},uAirB:{value:r}},{STEPS:String(s)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,t){this.rt.setSize(o,t)}render(o,t,s,n,a,r){const f=n.shadow.map;if(!f)return!1;const l=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),l.tDepth.value=s,l.tShadow.value=f.texture,l.uShadowMat.value.copy(n.shadow.matrix),l.uCam.value.copy(t.position),l.uSunDir.value.copy(n.position).sub(n.target.position).normalize(),l.uSunColor.value.copy(a),l.uFrame.value=this.frame++%32,l.uTime.value=performance.now()/1e3,l.uNear.value=t.near,l.uFar.value=t.far,l.uGain.value=r,l.uBias.value=Math.abs(n.shadow.bias)*1.5+2e-4,Lt(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const _a=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${to}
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
}`;class Fa{constructor(o,t,s){K(this,"rt");K(this,"mat");K(this,"frame",0);this.rt=Bt(o,t),this.mat=Ft(_a,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new _t},uProjInv:{value:new _t},uFrame:{value:0}},{SSR_STEPS:String(s)})}resize(o,t){this.rt.setSize(o,t)}render(o,t,s,n,a){const r=this.mat.uniforms;r.tColor.value=s,r.tDepth.value=n,r.tG.value=a,r.uProj.value.copy(t.projectionMatrix),r.uProjInv.value.copy(t.projectionMatrixInverse),r.uFrame.value=this.frame++%16,Lt(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const La=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class ja{constructor(o,t){K(this,"renderer");K(this,"sceneRT");K(this,"width",2);K(this,"height",2);K(this,"preset",m0.balanced);K(this,"caps");K(this,"ao",null);K(this,"shafts",null);K(this,"ssr",null);K(this,"bloom");K(this,"exposure",new qa);K(this,"comp");K(this,"debugMat",Ft(La,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));K(this,"airs",[]);K(this,"sun",null);K(this,"sunColor",new ye(1,1,1));K(this,"shaftGain",1);K(this,"flare",1);K(this,"glareWorld",null);K(this,"glareAmt",0);K(this,"glareV",new X);K(this,"hazeDensity",.03);K(this,"hazeScale",1.1);K(this,"preRender",[]);K(this,"debug",null);K(this,"fixedExposure",null);K(this,"viewEV",0);K(this,"sunUV",new X);K(this,"sunTmp",new X);K(this,"camera",null);K(this,"shaftResV",new et(1,1));this.settings=t;const s=new ms({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=s,s.toneMapping=gs,s.outputColorSpace=ws,s.shadowMap.enabled=!0,s.shadowMap.type=xs,s.shadowMap.autoUpdate=!1,s.autoClear=!0,s.setClearColor(0,1);const n=s.getContext(),a=typeof WebGL2RenderingContext<"u"&&n instanceof WebGL2RenderingContext;this.caps={webgl2:a,halfFloat:!!n.getExtension("EXT_color_buffer_half_float")||!!n.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:a?n.getParameter(n.MAX_SAMPLES):0}}setMergeHaze(){const o=Me.uSkyWarm.value,t=this.hazeScale;this.comp.setHaze(this.sunColor.r*t,this.sunColor.g*t*.8,this.sunColor.b*t*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,t,s,n=1){let a=o*s,r=t*s;const f=this.preset.maxPixels,l=Math.min(1,Math.sqrt(f/(a*r)))*n;a=Math.max(2,Math.round(a*l)),r=Math.max(2,Math.round(r*l)),!(a===this.width&&r===this.height&&this.sceneRT)&&(this.width=a,this.height=r,this.renderer.setPixelRatio(1),this.renderer.setSize(a,r,!1),this.build())}build(){var c,i,h,u;const o=this.width,t=this.height,s=this.preset,n=Math.min(s.msaa,this.caps.maxSamples);this.caps.msaa=n,(c=this.sceneRT)==null||c.dispose();const a=new bs(o,t);a.type=ys,this.sceneRT=new Dn(o,t,{type:qo,format:D1,count:2,samples:n,minFilter:J0,magFilter:J0,depthBuffer:!0,depthTexture:a,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const r=v=>[Math.max(2,Math.round(o*v)),Math.max(2,Math.round(t*v))];if((i=this.ao)==null||i.dispose(),this.ao=null,s.gtao!=="off"){const[v,d]=r(s.gtao==="half"?.5:1);this.ao=new Ma(v,d)}(h=this.shafts)==null||h.dispose();const[f,l]=r(s.rayScale);if(this.shafts=new Ia(f,l,s.steps,this.airs),(u=this.ssr)==null||u.dispose(),this.ssr=null,s.ssr!=="off"){const[v,d]=r(s.ssr==="half"?.5:1);this.ssr=new Fa(v,d,s.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,t):this.bloom=new Pa(o,t),this.comp?this.comp.resize(o,t):this.comp=new Ea(o,t),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,t,s){const n=this.renderer,a=this.settings();for(const u of this.preRender)u(n,o,t);this.camera=t,Me.uExpTex.value=this.exposure.texture,n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,t);const r=this.sceneRT.depthTexture,f=this.sceneRT.textures[0],l=this.sceneRT.textures[1];let c=null;this.ao&&a.ao&&(this.ao.render(n,t,r,l),c=this.ao.rt.texture);let i=null;this.shafts&&a.shafts&&this.sun&&this.shafts.render(n,t,r,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let h=null;this.ssr&&a.reflections&&(this.ssr.render(n,t,f,r,l),h=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,f,l,c,i,h,r,t,this.shaftRes()),this.finishFrom(this.comp.merged.texture,s,a),n.setRenderTarget(null)}finishFrom(o,t,s){const n=this.renderer;if(this.bloom.render(n,o,this.width,this.height),this.exposure.render(n,this.comp.merged.texture,this.width,this.height,t.dt,this.sceneRT.textures[1]),this.debug){const a=this.debugMat.uniforms;let r=o;a.uMode.value=0,this.debug==="ao"&&this.ao?(r=this.ao.rt.texture,a.uMode.value=0):this.debug==="shafts"&&this.shafts?(r=this.shafts.rt.texture,a.uMode.value=2,a.uScale.value=1):this.debug==="g"?(r=this.sceneRT.textures[1],a.uMode.value=2,a.uScale.value=1):this.debug==="depth"?(r=this.sceneRT.depthTexture,a.uMode.value=1):this.debug==="ssr"&&this.ssr?(r=this.ssr.rt.texture,a.uMode.value=2):this.debug==="bloom"?(r=this.bloom.output,a.uMode.value=2,a.uScale.value=1):this.debug==="hdr"&&(r=this.sceneRT.textures[0],a.uMode.value=2,a.uScale.value=.3),a.tSrc.value=r,Lt(n,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const a=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),r=a.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new X(0,0,-1).applyQuaternion(this.camera.quaternion).dot(a)>0&&Math.abs(r.x)<.98&&Math.abs(r.y)<.98&&this.sunUV.set(r.x*.5+.5,r.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const a=this.glareWorld.clone().project(this.camera),r=this.glareWorld.clone().sub(this.camera.position),f=new X(0,0,-1).applyQuaternion(this.camera.quaternion);r.dot(f)>0&&Math.abs(a.x)<.95&&Math.abs(a.y)<.95&&this.glareV.set(a.x*.5+.5,a.y*.5+.5,this.glareAmt)}this.comp.finish(n,o,this.bloom.output,this.exposure.texture,{glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:s.exposure+this.viewEV,bodycam:s.bodycam,sharp:s.sharpness,grain:s.grain?.019:0,time:t.time,tone:s.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,t){const s=this.renderer,n=this.settings();for(const h of this.preRender)h(s,o,t);s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,t);const a=this.sceneRT.depthTexture,r=this.sceneRT.textures[0],f=this.sceneRT.textures[1];let l=null;this.ao&&n.ao&&(this.ao.render(s,t,a,f),l=this.ao.rt.texture);let c=null;this.shafts&&n.shafts&&this.sun&&this.shafts.render(s,t,a,this.sun,this.sunColor,this.shaftGain)&&(c=this.shafts.rt.texture);let i=null;return this.ssr&&n.reflections&&(this.ssr.render(s,t,r,a,f),i=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,r,f,l,c,i,a,t,this.shaftRes()),this.comp.merged.texture}}const Ut=Math.PI/180;function Na(e,o,t){const n=e.getTime()/864e5+24405875e-1-2451545,a=(280.46+.9856474*n)%360,r=(357.528+.9856003*n)%360*Ut,f=(a+1.915*Math.sin(r)+.02*Math.sin(2*r))*Ut,l=(23.439-4e-7*n)*Ut,c=Math.asin(Math.sin(l)*Math.sin(f)),i=Math.atan2(Math.cos(l)*Math.sin(f),Math.cos(f)),u=((280.46061837+360.98564736629*n)%360+t)*Ut-i,v=o*Ut,d=Math.sin(v)*Math.sin(c)+Math.cos(v)*Math.cos(c)*Math.cos(u),p=Math.asin(d),m=Math.atan2(Math.sin(u),Math.cos(u)*Math.sin(v)-Math.tan(c)*Math.cos(v))+Math.PI;return{elevation:p/Ut,azimuth:(m/Ut%360+360)%360}}function Wa(e){const o=e.elevation*Ut,t=e.azimuth*Ut;return[Math.sin(t)*Math.cos(o),Math.sin(o),-Math.cos(t)*Math.cos(o)]}function Ua(e){const o=Math.max(e,1.5),t=1/(Math.sin(o*Ut)+.15*Math.pow(o+3.885,-1.253)),n=[.115,.17,.27].map(r=>Math.exp(-r*t)),a=Math.max(...n);return[n[0]/a,n[1]/a,n[2]/a]}const Va={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},z0={el:NaN,az:NaN},r0={el:NaN,az:NaN};function Z1(e){const o=Va[e],t=Na(new Date(o.when),fa,ha);o.el!==void 0&&o.az!==void 0&&(t.elevation=o.el,t.azimuth=o.az),e==="golden"&&Number.isFinite(r0.el)&&Number.isFinite(r0.az)&&(t.elevation=r0.el,t.azimuth=r0.az),Number.isFinite(z0.el)&&(t.elevation=z0.el),Number.isFinite(z0.az)&&(t.azimuth=z0.az);const s=Wa(t),n=new X(s[0],s[1],s[2]).normalize(),a=Ua(e==="golden"?Math.min(t.elevation,Me.uSkyWarm.value>0?5.5:8.5):t.elevation),r=new ye(a[0],a[1],a[2]);return Me.uSunDir.value.copy(n),Me.uSunColor.value.copy(r),Me.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),Me.uSkyHorizon.value.setRGB(...o.horizon),Me.uSkyMid.value.setRGB(...o.mid),Me.uSkyZenith.value.setRGB(...o.zenith),Me.uSkyGlow.value.setRGB(...o.glow),Me.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:t,dir:n,colour:r}}const Ba=`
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
}`,$a=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,Q1=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${Ba}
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
}`;function J1(e,o){const t={};e?t.MRT="1":t.ENVCOOL="1",o&&(t.DISC="1",t.MOUNTAINS="1");const s=e?Q1:Q1.replace("layout(location = 1) out highp vec4 gNormal;","");return new C1({vertexShader:$a,fragmentShader:s,defines:t,uniforms:{uSunDir:Me.uSunDir,uSunColor:Me.uSunColor,uSkyHorizon:Me.uSkyHorizon,uSkyMid:Me.uSkyMid,uSkyGain:e?Me.uSkyGain:{value:1},uExpTex:Me.uExpTex,uSkyZenith:Me.uSkyZenith,uSkyGlow:Me.uSkyGlow,uSkyGround:Me.uSkyGround,uSkyWarm:Me.uSkyWarm,uDisc:{value:60}},side:zs,depthWrite:!1,depthTest:!1,toneMapped:!1})}class Ha{constructor(o){K(this,"dome");K(this,"cubeRT");K(this,"cubeCam");K(this,"capScene",new T1);K(this,"pmrem");K(this,"envRT",null);this.renderer=o;const t=new E1(1,3);this.dome=new _e(t,J1(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const s=new _e(t,J1(!1,!1));s.frustumCulled=!1,this.capScene.add(s),this.cubeRT=new Ss(128,{type:qo,generateMipmaps:!1}),this.cubeCam=new Ms(.1,10,this.cubeRT),this.pmrem=new ks(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,o.environment=t.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}function Oa(){const e=W1.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
float getShadowOrig(`;W1.shadowmap_pars_fragment=e.replace("float getShadow(",o)}function Ya(e,o,t,s){const n=s??V0,a=s??ua,r=new X((n.x0+n.x1)/2,2,(n.z0+n.z1)/2);e.target.position.copy(r),e.target.updateMatrixWorld();const f=r.clone().addScaledVector(o,200);e.position.copy(f),e.updateMatrixWorld();const l=e.shadow.camera;l.position.copy(f),l.lookAt(r),l.updateMatrixWorld(!0);const c=l.matrixWorldInverse.copy(l.matrixWorld).invert(),i=[n.x0-3,n.x1+3],h=[n.z0-3,n.z1+3];let u=1/0,v=-1/0,d=1/0,p=-1/0;const m=new X;for(const N of i)for(const U of h)for(const Y of[s?-4:-.5,8])m.set(N,Y,U).applyMatrix4(c),u=Math.min(u,m.x),v=Math.max(v,m.x),d=Math.min(d,m.y),p=Math.max(p,m.y);let x=1/0,w=-1/0;for(const N of[a.x0,a.x1])for(const U of[a.z0,a.z1])for(const Y of[s?-4:-1,14])m.set(N,Y,U).applyMatrix4(c),x=Math.min(x,-m.z),w=Math.max(w,-m.z);l.left=u,l.right=v,l.bottom=d,l.top=p,l.near=Math.max(.5,x-5),l.far=w+5,l.updateProjectionMatrix();const g=v-u,y=p-d,M=t/Math.max(g,y),b=Math.min(t,Math.max(256,Math.ceil(g*M/64)*64)),z=Math.min(t,Math.max(256,Math.ceil(y*M/64)*64));e.shadow.mapSize.set(b,z),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const D=l.far-l.near,V=Math.max(g,y)/t;return e.shadow.bias=-.05/D,e.shadow.normalBias=V*2.6,e.shadow.radius=1,Me.uPcss.value.set(D,V,2*Math.tan(.265*Math.PI/180),14),{range:D,texelM:V}}const en="villacana-pilot-settings-v2";class tn{constructor(o={}){K(this,"value");K(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem(en)??"{}")}catch{}this.value={...K1,...t,...o},this.value.quality in m0||(this.value.quality=K1.quality)}set(o,t){if(this.value[o]!==t){this.value[o]=t;try{localStorage.setItem(en,JSON.stringify(this.value))}catch{}for(const s of this.listeners)s(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}const Xa=`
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
`,Ka=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,Za=`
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
`;function Le(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},t=e.physical?new Ps({...o,clearcoat:1}):new Ds(o);return t.shadowSide=$t,t.onBeforeCompile=s=>{if(s.uniforms.uTime=Me.uTime,s.uniforms.uWind=Me.uWind,s.uniforms.uSunDir=Me.uSunDir,s.uniforms.uSunColor=Me.uSunColor,s.uniforms.uBounce=Me.uBounce,s.uniforms.uProbeOn=Me.uProbeOn,s.uniforms.uProbeA=Me.uProbeA,s.uniforms.uProbeB=Me.uProbeB,s.uniforms.uProbeC=Me.uProbeC,s.uniforms.uProbeD=Me.uProbeD,s.uniforms.uProbeOrigin=Me.uProbeOrigin,s.uniforms.uProbeSize=Me.uProbeSize,s.uniforms.uPcss=Me.uPcss,s.uniforms.uFlash=Me.uFlash,s.uniforms.uCoverA=Me.uCoverA,s.uniforms.uCoverB=Me.uCoverB,s.uniforms.uGroundBounce=Me.uGroundBounce,s.uniforms.uSkyWarm=Me.uSkyWarm,e.uniforms)for(const a of Object.keys(e.uniforms))s.uniforms[a]=e.uniforms[a];s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${Ka}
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
${Xa}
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
      #endif`),n=n.replace("#include <lights_fragment_maps>",Za),n=n.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${e.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${e.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),n=n.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),s.fragmentShader=n},t.customProgramCacheKey=()=>e.key,t}async function Qa(){const{scene:e}=await new fs().loadAsync(Ts("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(s0.x,s0.soil-.012,s0.z),e.rotation.y=s0.turn*Math.PI/180,e.traverse(o=>{var n;if(!(o instanceof _e))return;const t=o.material,s=t.name==="banana-leaf";o.material=Le({key:t.name,params:{side:$t,map:t.map,alphaTest:t.alphaTest},translucency:s,alphaTest:t.alphaTest,uniforms:{uAtlas:{value:t.map},uGlow:{value:t.emissiveMap??t.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(n=t.normalMap)==null||n.dispose(),o.material.addEventListener("dispose",()=>{var a;return(a=t.emissiveMap)==null?void 0:a.dispose()}),t.dispose()}),e}function be(e,o,t){const[s,n]=qt(e,o);return new X(s,t,n)}const at=e=>[e.x,e.y,e.z];function Be(e,o,t,s,n=s,a=6){const r=t.clone().sub(o).normalize(),f=r.clone().cross(Math.abs(r.y)>.9?new X(1,0,0):new X(0,1,0)).normalize(),l=r.clone().cross(f),c=i=>f.clone().multiplyScalar(Math.cos(i*2*Math.PI/a)).addScaledVector(l,Math.sin(i*2*Math.PI/a));for(let i=0;i<a;i++){const h=c(i),u=c(i+1);if(a>=6&&s>=.01)for(const[v,d,p]of[[o,s,-1],[t,n,1]]){const m=at(r.clone().multiplyScalar(p)),x=e.vertex(at(v),m,0,0),w=g=>e.vertex(at(v.clone().addScaledVector(g,d)),m,g.dot(f)*d,g.dot(l)*d);e.tri(x,w(p>0?h:u),w(p>0?u:h))}e.quad(at(o.clone().addScaledVector(h,s)),at(o.clone().addScaledVector(u,s)),at(t.clone().addScaledVector(u,n)),at(t.clone().addScaledVector(h,n)))}}function He(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let t=o;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function f0(e){let o=2166136261;for(let t=0;t<e.length;t++)o^=e.charCodeAt(t),o=Math.imul(o,16777619);return o>>>0}function E(e,o,t){return o+(t-o)*e()}const Qt=(e,o,t)=>new X(o*Math.cos(e),t,o*Math.sin(e));function I1(e,o,t,s){function n(l,c,i){t(l,c,.005,.0015,3);const h=e()*.5;for(let u=0;u<11;u++){const v=u*2.4+c.x*.9,d=u%2===0||o>=.75,p=.06+e()*.085,m=.023+e()*.025,x=.035+e()*.086,w=.045+e()*.075,g=h+.18*e();d&&s(l.clone().lerp(c,u/10),v,p,m,x,w,g)}if(i&&e()<.34)for(let u=0;u<6;u++)s(c,u*1.047,.044,.03,.055+e()*.029,.025,i)}function a(l,c,i,h,u=0){for(let v=0;v<8;v++){const d=v*2.4+c,p=l.clone().add(Qt(d,h*.58,i*(.34+e()*.31)));t(l,p,.017,.006,5);for(let m=0;m<5;m++){const x=d+m*.91-1.82,w=p.clone().add(Qt(x,h*(.34+e()*.45),i*(.08+e()*.35)));n(p,w,u)}}}function r(l,c,i,h){t(l,c,.026,.017),t(c,i,.018,.009);for(let u=0;u<8;u++){const v=i.clone().lerp(c,e()**2),d=v.clone().add(Qt(2.4*u,.19+e()*.24,e()*.45-.12));t(v,d,.009,.004,4);for(let p=0;p<4;p++)n(d,d.clone().add(Qt(p*1.57,.12+e()*.15,e()*.43-.22)),h)}}function f(l,c,i){t(l,c,.133,.085,9);for(const h of i)t(c,h,.078,.051,9);for(let h=0;h<13;h++){const u=i[h%i.length],v=u.clone().add(Qt(h*2.4,.23+e()*.23,.04+e()*.2)),d=v.clone().add(Qt(h*2.4+.38,.39+e()*.64,.11+e()*.84));t(u,v,.042,.03),t(v,d,.03,.013);for(let p=0;p<12;p++){const m=d.clone().add(Qt(p*2.4,.52,e()*.83-.31));t(d,m,.014,.004,4);for(let x=0;x<6;x++)n(m,m.clone().add(Qt(x,.28,e()*.55-.26)),0)}}}return{climber:r,shrub:a,tree:f}}function Ja(e,o){const t=He(2446),s=o(e.bark),n=o(Le({key:"e1-garden",params:{side:$t},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),a=I1(t,.65,(u,v,d,p,m)=>Be(s,u,v,d,p,m),(u,v,d,p,m,x,w)=>{const g=new X(-Math.sin(v),0,Math.cos(v)).multiplyScalar(p*.5),y=u.clone().add(new X(Math.cos(v)*d,m-x,Math.sin(v)*d)),M=u.clone().lerp(y,.48);M.y+=x*.26,n.seed=w,n.quad(at(u),at(M.clone().add(g)),at(y),at(M.sub(g)))}),{pollardedTree:r,floweringShrub:f,lantern:l}=V1.furtherNorthLawn,c=be(r.s,r.o,Re+1.78);Be(s,be(r.s,r.o,Re),c,.21,.16,9);for(let u=0;u<7;u++){const v=be(r.s+.48*Math.cos(u*2.4),r.o+.46*Math.sin(u*2.4),Re+2.25+t()*.44);Be(s,c,v,.11,.064,8),a.shrub(v,u,.42,.21)}a.shrub(be(f.s,f.o,Re),f.s,f.height,f.radius,1.2);for(const u of[-1,1])a.climber(be(104.2+u*.83,-4.35,Re),be(104.2+u*.76,-4.38,1.43),be(104.2+u*1.63,-4.39,1.83),1.25);const i=o(e.ironGreen);Be(i,be(l.s,l.o,Re),be(l.s,l.o,l.height+Re),.048,.033,10),Be(i,be(l.s,l.o,l.height+Re),be(l.s,l.o,l.height+Re+.08),.09,.2,8),Be(o(e.ceramicWhite),be(l.s,l.o,l.height+Re+.08),be(l.s,l.o,l.height+Re+.35),.15,.21,8),Be(i,be(l.s,l.o,l.height+Re+.35),be(l.s,l.o,l.height+Re+.55),.26,.017,8);const h=o(e.timberGreen);for(const u of V1.candelabraCacti.items){const v=be(u.s,u.o,.88);Be(s,be(u.s,u.o,-.36),v,u.trunkRadius,u.trunkRadius*.68,9);for(let d=0;d<22;d++){const p=d*2.4,m=(.12+.32*t())*u.spread,x=u.s+Math.cos(p)*m,w=u.o+Math.sin(p)*m*.68,g=be(x,w,1.5+t()*.61),y=be(x,w,u.height-.9*t());Be(h,v,g,.105,.086,6),Be(h,g,y,.091,.045,6);const M=be(x+.19*Math.cos(p),w+.19*Math.sin(p),g.y+.35);Be(h,g,M,.071,.056,6),Be(h,M,be(x+.19*Math.cos(p),w+.19*Math.sin(p),y.y-.26),.055,.027,6)}}return a}const er=()=>Le({key:"e1-clay",surface:In+`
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
}`});class Ge{constructor(){K(this,"pos",[]);K(this,"nor",[]);K(this,"uv",[]);K(this,"idx",[]);K(this,"seeds",[]);K(this,"seed",0);K(this,"extra",{});K(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,t){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*t).fill(0),this.extraSize[o]=t)}vertex(o,t,s,n,a){const r=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(s,n),this.seeds.push(this.seed);for(const f of Object.keys(this.extra)){const l=this.extraSize[f],c=a&&a[f]?a[f]:new Array(l).fill(0);for(let i=0;i<l;i++)this.extra[f].push(c[i])}return r}tri(o,t,s){this.idx.push(o,t,s)}quad(o,t,s,n,a=0,r=0,f){const l=on(o,t,n),c=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),i=Math.hypot(n[0]-o[0],n[1]-o[1],n[2]-o[2]),h=this.vertex(o,l,a,r,f),u=this.vertex(t,l,a+c,r,f),v=this.vertex(s,l,a+c,r+i,f),d=this.vertex(n,l,a,r+i,f);this.tri(h,u,v),this.tri(h,v,d)}quadUV(o,t,s,n,a,r,f,l){const c=on(o,t,n),i=this.vertex(o,c,a[0],a[1]),h=this.vertex(t,c,r[0],r[1]),u=this.vertex(s,c,f[0],f[1]),v=this.vertex(n,c,l[0],l[1]);this.tri(i,h,u),this.tri(i,u,v)}box(o,t,s,n,a,r){this.quad([o,t,r],[n,t,r],[n,a,r],[o,a,r],o,t),this.quad([n,t,s],[o,t,s],[o,a,s],[n,a,s],-n,t),this.quad([n,t,r],[n,t,s],[n,a,s],[n,a,r],r,t),this.quad([o,t,s],[o,t,r],[o,a,r],[o,a,s],-s,t),this.quad([o,a,r],[n,a,r],[n,a,s],[o,a,s],o,-r),this.quad([o,t,s],[n,t,s],[n,t,r],[o,t,r],o,s)}obox(o,t,s,n,a,r,f,l){const c=-n,i=s,h=a/2,u=r/2,v=(g,y)=>[o+s*g+c*y,t+n*g+i*y],d=v(-h,-u),p=v(h,-u),m=v(h,u),x=v(-h,u),w=(g,y)=>this.quad([g[0],f,g[1]],[y[0],f,y[1]],[y[0],l,y[1]],[g[0],l,g[1]],0,f);w(p,d),w(m,p),w(x,m),w(d,x),this.quad([d[0],l,d[1]],[x[0],l,x[1]],[m[0],l,m[1]],[p[0],l,p[1]],0,0)}horizontal(o,t,s=!0,n,a=[]){const r=[...o];for(const u of a)r.push(...u);const f=o.map(u=>new et(u[0],u[1])),l=a.map(u=>u.map(v=>new et(v[0],v[1]))),c=Ro.triangulateShape(f,l),i=s?[0,1,0]:[0,-1,0],h=this.vertexCount;for(const u of r){const v=n?n(u[0],u[1]):[u[0],u[1]];this.vertex([u[0],t,u[1]],i,v[0],v[1])}for(const u of c){const v=r[u[0]],d=r[u[1]],p=r[u[2]];(d[0]-v[0])*(p[1]-v[1])-(d[1]-v[1])*(p[0]-v[0])<0===s?this.tri(h+u[0],h+u[1],h+u[2]):this.tri(h+u[0],h+u[2],h+u[1])}}merge(o){const t=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const s of o.idx)this.idx.push(s+t)}build(){const o=new jt;o.setAttribute("position",new Ye(this.pos,3)),o.setAttribute("normal",new Ye(this.nor,3)),o.setAttribute("uv",new Ye(this.uv,2)),o.setAttribute("aSeed",new Ye(this.seeds,1));for(const t of Object.keys(this.extra))o.setAttribute(t,new Ye(this.extra[t],this.extraSize[t]));return o.setIndex(this.vertexCount>65535?new Tn(this.idx,1):new Cn(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function on(e,o,t){const s=o[0]-e[0],n=o[1]-e[1],a=o[2]-e[2],r=t[0]-e[0],f=t[1]-e[1],l=t[2]-e[2];let c=n*l-a*f,i=a*r-s*l,h=s*f-n*r;const u=Math.hypot(c,i,h)||1;return c/=u,i/=u,h/=u,[c,i,h]}function Et(e,o,t,s){const n=o.map(([a,r,f])=>[a,s??r-t,f]);if(n.some((a,r)=>!(a[1]<o[r][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(n[3],n[2],n[1],n[0]);for(let a=0;a<4;a++){const r=(a+1)%4;e.quad(n[a],n[r],o[r],o[a])}}function zo(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const t=o.length-1;for(let h=1;h<=t;h++){const u=o[h-1],v=o[h];for(let d=0;d<4;d++){const p=(d+1)%4;e.quad(u[d],u[p],v[p],v[d])}}const[s,n,a,r]=o[0];e.quad(r,a,n,s);const[f,l,c,i]=o[t];e.quad(f,l,c,i)}function nn(e,o){zo(e,o.map(({left:t,right:s,base:n,top:a})=>{if(!(a>n)||t[0]===s[0]&&t[1]===s[1])throw Error("Wall needs positive height and width");return[[t[0],n,t[1]],[t[0],a,t[1]],[s[0],a,s[1]],[s[0],n,s[1]]]}))}function v1(e,o,t,s,n,a=[]){if(!(s>t))throw Error("Wall needs positive thickness");const r=[n,...a].map((h,u)=>{const v=h[0],d=h.at(-1);d&&v[0]===d[0]&&v[1]===d[1]&&(h=h.slice(0,-1));const p=yo(h);if(!p)throw Error("Empty wall contour");return p>0==(u===0)?h:[...h].reverse()}),f=([h,u],v)=>{const[d,p]=ae(o,h,v);return[d,u,p]},l=r.map(h=>h.map(([u,v])=>new et(u,v))),c=Ro.triangulateShape(l[0],l.slice(1)),i=r.flat();for(const h of[-1,1]){const u=e.vertexCount,v=[o.cx*h,0,o.cz*h];for(const d of i)e.vertex(f(d,h<0?t:s),v,...d);for(const[d,p,m]of c)h>0?e.tri(u+d,u+p,u+m):e.tri(u+d,u+m,u+p)}for(const h of r)h.forEach((u,v)=>{const d=h[(v+1)%h.length];e.quad(f(u,t),f(d,t),f(d,s),f(u,s))})}function tr(e,o){const t=new Rt;t.name="E1";const s=new Map;function n(d){return s.has(d)||s.set(d,new Ge),s.get(d)}function a(d,p,m){const[x,w]=qt(d,p);return[x,m,w]}function r(d,p,m,x,w,g,y,M=y){Et(n(d),[a(p,x,y),a(p,w,y),a(m,w,M),a(m,x,M)],0,g)}const f=n(o),l=[[W0,0],[W0+.5,-.012],[90.8,-.012],[93.1,Re-.014],[128,Re-.014],[130,0]];for(let d=1;d<l.length;d++){const[p,m]=l[d-1],[x,w]=l[d];f.quad(a(p,-6,0),a(p,-5,m),a(x,-5,w),a(x,-6,0)),f.quad(a(p,-5,m),a(p,2,m),a(x,2,w),a(x,-5,w)),f.quad(a(p,2,m),a(p,3,0),a(x,3,0),a(x,2,w))}r(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const c=er();r(c,W0,j0,-.95,.95,-.4,0),r(c,j0,Y0,N0,.95,-.4,0,Re);for(const[d,p]of[j0,p0[1],p0[0]].entries()){const m=[p0[1],p0[0],Y0][d],x=S0((p+m)/2,-.4);r(e.stucco,p,m,-.95,N0,-.4,x-.032);const w=d===2?m:m-.085;r(c,p,w,-.95,N0,x-.032,x),w<m&&r(e.junctionStone,w,m,-.95,N0,x-.032,x)}r(c,Y0,96.6,-.95,.95,-.4,Re),r(c,94.6,96.6,-2,-.95,-.4,Re),r(c,96.6,128,-.95,.95,-.4,Re),r(e.lawn,96.6,110.75,-4.8,-.95,-.4,Re);const i=Uo.gardenWall;r(e.stucco,...x0(i.s),-4.76,-4.54,-.4,Re+i.heightStart,Re+i.heightEnd),r(e.stucco,...x0(i.s),-4.23,-4.07,-.4,Re+.15,Re+.38),r(e.stucco,W0,78.2,1.25,1.45,-.4,1.85),r(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+S0(93,.6));for(const d of[83.5,90]){r(e.timberDark,d-.47,d+.47,1.2,1.26,0,1.89);for(let p=0;p<8;p++)r(e.timber,d-.45+p*.114,d-.344+p*.114,1.18,1.21,.02,1.86)}for(let d=0;d<24;d++){const p=i.door.s-.575+d*.048,m=x=>Math.sqrt(Math.max(0,x*x-(p+.024-i.door.s)**2));r(e.painted,p,p+.048,-4.55,-4.46,Re,Re+1.58+m(.58)),Math.abs(p+.024-i.door.s)<.46&&r(e.timberDark,p,p+.047,-4.47,-4.44,Re,Re+1.49+m(.46))}const h=Ja(e,n);for(const d of Pn.planters){const[p,m]=d.s;if(p<71||m>q1)continue;const[x,w]=[...d.o].sort((M,b)=>M-b),g=M=>Math.max(S0(M,x),S0(M,w),S0(M,.5))+d.height,y=[p,j0,...p0.slice().reverse(),m].filter(M=>M>=p&&M<=m);for(let M=1;M<y.length;M++){const b=y[M-1],z=y[M];r(e.painted,b,z,x,w,-.4,g(b),g(z));const D=Math.min(.055,(w-x)*.2);r(e.soil,b+.025,z-.025,x+D,w-D,-.38,g(b)+.006,g(z)+.006);const V=d.height>.3||d.id==="cervantes-alberto-corner-bed";V&&d.coping!=="brick"&&r(e.foliageCore,b+.008,z-.008,x+.074,w-.074,Math.min(g(b),g(z)),g(b)+.89,g(z)+.89);const N=Math.ceil((z-b)/.5);for(let U=0;U<N;U++){const Y=(U+.5)/N,ue=b+(z-b)*Y,se=be(ue,(x+w)/2,g(b)*(1-Y)+g(z)*Y);h.shrub(se,ue,d.coping==="brick"?.36:V?1.16:.44,Math.min(.315,(w-x)*.4),V?0:1.25)}}d.coping==="brick"&&r(e.terracotta,p,m,x-.015,x+.135,g(p),g(p)+.038)}const u=Uo.seatPillar;r(e.stucco,...x0(u.s),-1.8,-.95,-.4,Re+u.seatHeight),r(e.stucco,...x0(u.s),-1.8,-1.37,Re+u.seatHeight,Re+u.pillarHeight),r(e.stucco,118.56,119.29,-1.8,-1.37,Re+u.pillarHeight,Re+u.crestHeight),r(e.painted,119.4,119.426,-1.753,-1.412,Re+.54,Re+1.28),r(e.coping,119.426,119.431,-1.723,-1.442,Re+.57,Re+1.25),r(e.ceramicBlue,118.82,119.03,-1.37,-1.346,Re+1.15,Re+1.36);const v=Uo.brickSteps;for(let d=0;d<v.risers;d++){const p=-.95-d*.28,m=Re+v.totalRise*(d+1)/v.risers;r(e.painted,...x0(v.s),p-.28,p,-.4,m-.036);for(let x=0;x<6;x++){const w=v.s[0]+x*.126;r(e.terracotta,w,w+.124,p-.28,p+.015,m-.036,m)}}r(e.terracotta,...x0(v.s),-2.18,-1.79,-.4,Re+v.totalRise);for(const[d,p]of s){const m=new _e(p.build(),d);m.receiveShadow=!0,m.castShadow=d!==o,m.name="E1-"+d.name,t.add(m)}return t}function x0(e){return[e[0],e[1]]}function or(){const e=new T0([[-85,-85],[-85,85],[85,85],[85,-85]].map(([o,t])=>new et(o,t)));return e.holes.push(new Cs([[71.7,-6],[130,-6],[130,3],[71.7,3]].map(([o,t])=>{const[s,n]=qt(o,t);return new et(s+160,50-n)}))),new Es(e).rotateX(-Math.PI/2)}const Wn=()=>Le({key:"eva-pressed-clay",surface:Hs+`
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
}`}),Un=()=>Le({key:"eva-lime",surface:`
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
}`}),Vn=()=>Le({key:"eva-earth",surface:`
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
}`}),Po=st(qt(0,0),[22.77,45.73]),Yo=(e,o=0)=>ae(Po,e,-o);function o0(e,o){const[t,s]=Ue(Po,e,o);return[t,-s]}const n0=e=>.85-.04*eo((e-2)/42,0,1),Zt=[1.35,2.8],R0=Zt[0]-.38,Do=e=>{const o=eo((1.56-e)/.56,0,1);return Zt[0]-(Zt[0]-R0)*o*o},Bn=(e,o)=>je(e)-.39*eo((o-1)/4.3,0,1);function nr(e,o){const[t,s]=o0(e,o);if(!(t<-2||t>53||s<-2.4||s>10.5)){if(t>44){const[n,a]=Fo(e,o);if(n>=Do(a)&&n<=Zt[1]&&a>=1&&a<=5.3)return Bn(n,a);if(n<=0&&Math.abs(a)<=1)return n0(t)}if(s<=1.85||Nt(e,o)[0]<=2&&t<2)return n0(t)}}function sr(e,o){const[t,s]=o0(e,o);if(t<-1.45||t>53||s<-1.83||s>10.5)return!1;if(t<47.75&&s<1.72)return!0;if(t<2){const[r,f]=Nt(e,o);return r<2.35&&Math.abs(f)<.77}if(t<44)return!1;const[n,a]=Fo(e,o);return n<=.05&&Math.abs(a)<.76||n>Do(a)+.2&&n<Zt[1]-.2&&a>.65&&a<5.05}function ar(e){const o=new Rt;o.name="D2";const t=Le({key:"dali-asphalt",surface:`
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
}`}),s=new Map;function n(w){return s.has(w)||s.set(w,new Ge),s.get(w)}function a(w,g,y=n0(w)){const[M,b]=Yo(w,g);return[M,y,b]}const r=[[-70,2],[-2,2],[...o0(...qt(2,-1.03))],[...o0(...qt(2,1.03))],[2,6.49],[44,6.49],[...o0(...a0(0,-1))],[...o0(...a0(0,1))],[...o0(...a0(0,3.6))],[51,2],[105,2]];for(let w=1;w<r.length;w++){const[g,y]=r[w-1],[M,b]=r[w];n(t).quadUV(a(g,-2.4),a(M,-2.4),a(M,b),a(g,y),[g,-2.4],[M,-2.4],[M,b],[g,y]),n(e.stucco).quad(a(g,y),a(M,b),a(M,b,0),a(g,y,0))}function f(w,g,y,M,b,z,D){const[V,N]=Yo((g+y)/2,(M+b)/2);n(w).obox(V,N,Po.ax,Po.az,y-g,b-M,z,D)}for(let w=-70;w<105;w++){const g=n0(w);f(e.painted,w,w+1,-2.46,-2.19,0,g+.12),f(e.stucco,w,w+1,-2.65,-2.4,g+.1,g+.42),f(e.foliageCore,w,w+1,-3.8,-2.36+.035*Math.sin(w*2),g+.4,g+1.96+.05*Math.sin(w))}const l=He(2269),c=new En(new E1(1,1),e.foliageCore,352),i=new As;for(let w=0;w<16;w++){const g=-64+w*11+l()*3,y=6+l()*5;f(e.bark,g-.17,g+.17,-5.78,-5.44,0,y);for(let M=0;M<22;M++){const b=M*2.4,[z,D]=Yo(g+Math.min(2.4,M*.23)*Math.sin(b),-5.6+Math.min(2.4,M*.23)*Math.cos(b));i.position.set(z,y-1.6+l()*3.6,D),i.scale.set(1.1+l(),1.35+l()*1.7,1.1+l()),i.rotation.set(.22*l(),b,.33*l()),i.updateMatrix(),c.setMatrixAt(w*22+M,i.matrix)}}c.name="D2-west-screen",c.castShadow=c.receiveShadow=!0,o.add(c);for(const[w,g]of[[-160,-24],[50,180]])n(e.lawn).quad(a(w,-35,-.12),a(g,-35,-.12),a(g,48,-.12),a(w,48,-.12));for(const[w,g]of[[-70,-2],[51,105]])n(e.lawn).quad(a(w,2),a(g,2),a(g,6.5),a(w,6.5));for(const w of[-69,103])f(e.lawn,w-1,w+1,2,14,0,.78),f(e.foliageCore,w-1,w+1,2,14,.79,2.55);for(let w=2;w<44;w++){const g=n0(w);if(f(e.painted,w,w+1,6.46,6.58,0,g+.1),w>=3&&w<40){const y=M=>n0(M)-.23*eo((35.5-M)/16,0,1);Et(n(e.lawn),[a(w,6.58,g+.04),a(w+1,6.58,n0(w+1)+.04),a(w+1,9.1,y(w+1)),a(w,9.1,y(w))],0,0)}}for(const[w,g]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[y]=o0(w,g),M=6.78,b=n0(y);f(e.stucco,y-.14,y+.14,M-.14,M+.14,b-.04,b+.052);const z=(D,V,N,U)=>f(D,y-V,y+V,M-V,M+V,b+N,b+U);z(e.ironBlack,.1,0,.29),z(e.ironBlack,.049,.27,2.65),z(e.ironBlack,.17,2.65,2.72),z(e.lanternPane,.135,2.72,3.09);for(const D of[-.14,.14])for(const V of[-.14,.14])f(e.ironBlack,y+D-.013,y+D+.013,M+V-.013,M+V+.013,b+2.72,b+3.09);z(e.ironBlack,.2,3.09,3.15),z(e.ironBlack,.13,3.15,3.2)}for(const w of[-1,1]){const g=(V,N,U)=>{const[Y,ue]=qt(V,N*w);return[Y,U,ue]},y=w<0?-2:2,M=g(2,1.08,.87),b=g(6.4,1.1,.94),z=a(y,6.49,.89),D=a(y,2,.87);if(w>0){const V=g(6.4,2.22,.938);Et(n(e.lawn),[M,z,V,b],0,0)}else Et(n(e.lawn),[D,M,b,z],0,0)}const[h,u]=Zt,v=n(Wn());function d(w,g,y=Bn(w,g)){const[M,b]=a0(w,g);return[M,y,b]}const p=n(e.painted),m=n(Vn()),x=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let w=1;w<x.length;w++){const g=x[w-1],y=x[w],M=Do(g),b=Do(y);if(v.quadUV(d(M,g),d(b,y),d(u,y),d(u,g),[M,g],[b,y],[u,y],[u,g]),y<=3.6){const z=(D,V)=>d(D,V,.88-.001*D);m.quad(z(R0,g),z(R0,y),z(b,y),w===1?z(b,y):z(M,g))}for(const[z,D]of[[M-.1,b-.1],[u,u]]){const V=(N,U)=>d(N,U,.93);p.quad(V(z,g),V(D,y),V(D+.1,y),V(z+.1,g)),p.quad(d(z,g,0),d(D,y,0),V(D,y),V(z,g)),p.quad(V(z+.1,g),V(D+.1,y),d(D+.1,y,0),d(z+.1,g,0)),w===1&&p.quad(d(z,g,0),V(z,g),V(z+.1,g),d(z+.1,g,0)),w===x.length-1&&p.quad(V(D,y),d(D,y,0),d(D+.1,y,0),V(D+.1,y))}}Et(n(e.lawn),[d(0,5.3,.41),d(0,10,.41),d(2.9,10,.41),d(2.9,5.3,.41)],0,0),Et(n(e.lawn),[d(0,3.6,.83),d(0,5.3,.83),d(h-.1,5.3,.83),d(h-.1,3.6,.83)],0,0),n(e.stucco).quad(d(h,5.3),d(h,5.3,0),d(u,5.3,0),d(u,5.3)),m.quad(d(0,3.6,.88),d(0,3.6,0),d(h-.1,3.6,0),d(h-.1,3.6,.88)),m.quad(d(0,1,0),d(0,3.6,0),d(0,3.6,.88),d(0,1,.88));for(const[w,g]of s){const y=new _e(g.build(),w);y.name="D2-"+w.name,y.receiveShadow=!0,y.castShadow=w!==t&&g!==v,o.add(y)}return o}function rr(e,o,t,s){const n=e.outline,a=n.length;function r(w,g){return n.map(([y,M],b)=>{const z=n[(b+a-1)%a],D=n[(b+1)%a],[V,N]=_o(y-w*Math.sign(D[1]-z[1]),M+w*Math.sign(D[0]-z[0]));return[V,g,N]})}const f=e.height,l=e.wall,c=f-.052,i=r(.012,0),h=r(.012,f-.04),u=r(0,f-.04),v=r(0,f),d=r(l,f),p=r(l,c);function m(w,g,y){for(let M=0;M<a;M++){const b=(M+1)%a;w.quad(g[M],y[M],y[b],g[b])}}m(o,i,h),m(t,h,u),m(t,u,v),m(t,v,d),m(o,d,p);function x(w,g,y){const M=g.map(b=>w.vertex(b,[0,y,0],b[0],b[2]));for(const[b,z,D]of Ro.triangulateShape(g.map(([V,,N])=>new et(V,N)),[]))w.tri(M[b],M[y>0?D:z],M[y>0?z:D])}return x(s,p,1),x(o,i,-1),c}function ir(e,o,t,s){const{width:n,bottom:a,height:r,projection:f,bars:l,mid:c,frame:i}=e;function h(p,m,x,w,g,y,M){const b=(z,D)=>{const[V,N]=ae(i,c+z,-D);return[V,M,N]};Et(p,[b(m,g),b(m,w),b(x,w),b(x,g)],M-y)}const u=n/2,v=f,d=a+r;h(s,-u-.07,u+.07,0,v+.035,a-.055,a),h(o,-u,u,0,.038,a,d);for(const p of[-u,0,u])h(o,p-.025,p+.025,.038,.073,a,d);for(let p=a+.045;p<d-.05;p+=.088)for(const m of[-1,1]){const x=m*u/2;h(o,x-u/2+.028,x+u/2-.028,.038,.06,p,p+.078)}for(let p=0;p<l;p++){const m=-u+p*n/(l-1);h(t,m-.012,m+.012,v-.012,v+.012,a,d)}for(const p of[-1,1]){const m=p*u;h(t,m-.012,m+.012,v/2-.012,v/2+.012,a,d);for(const x of[a+.04,a+.48,d-.1])h(t,m-.016,m+.016,.065,v-.012,x,x+.03)}for(const p of[a+.04,a+.48,d-.1])h(t,-u-.025,u+.025,v+.012,v+.04,p,p+.03)}function cr(e,o){const t=new Rt;t.name="MP2";const s=new Map;function n(i){return s.has(i)||s.set(i,new Ge),s.get(i)}const a=new Ge,r=n("bark");function f(i,h,u,v,d,p,m){const x=new X(Math.cos(h),0,Math.sin(h)),w=new X(-x.z,0,x.x);a.seed=m;const g=(y,M)=>at(i.clone().addScaledVector(x,u*y).addScaledVector(w,v*M).add(new X(0,d*y-p*y*y-.26*v*Math.abs(M),0)));for(const y of[-1,1])a.quad(g(0,0),g(.48,0),g(.48,y),g(0,y*.03)),a.quad(g(.48,0),g(1,0),g(1,y*.035),g(.48,y))}for(const i of oa){const h=rr(i,n("stucco"),n("coping"),n("soilMound")),u=i.planting;for(let v=0,d=u.along[0];d<=u.along[1]+1e-6;d+=u.spacing,v++){const p=He(f0(i.id+"-"+v)),[m,x]=_o(d,u.across),w=new X(m,h-.009,x);if(u.kind==="mixed"&&v%2)for(let g=0;g<30;g++)f(w,g*2.4,.09+.16*p(),.012+.015*p(),.34+.37*p(),.075+.22*p(),.35+.35*p());else{const g=I1(p,o,(M,b,z,D,V)=>Be(r,M,b,z,D,V),f),y=u.scale*(i.id==="south-lane-right-far-bed"&&v===0?.42:.68);g.shrub(w,p()*6.28,u.scale*u.heightScale*(.93+.16*p()),y)}}}for(const i of jn)ir(i,n("timberDark"),n("ironBlack"),n("terracotta"));const l=Le({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});l.side=$t;function c(i,h,u){const v=new _e(h.build(),u);v.name="MP2-"+i,v.castShadow=v.receiveShadow=!0,t.add(v)}c("leaves",a,l);for(const[i,h]of s)c(i,h,e[i]);return t.userData.dispose=()=>{t.removeFromParent();for(const i of t.children)i instanceof _e&&i.geometry.dispose();l.dispose()},t}const Ot=.5,h0=It.steps.end+.65;function lr(e,o){const t=[],s=([se,de],he)=>[se,he,de],n=(se,de,he)=>s(ae(e,se,de),he),a=(se,de,he)=>s(ae(o,se,de),he),r=It.steps.width/2,f=It.steps.risers[0],l=It.steps.end,c=M0.planter.ring,i=s(c[5],0),h=s(c[4],0),u=s(c[3],0),v=n(f,-r,0),d=n(l,-r,Ot),p=n(h0,-r,Ot),m=n(h0,r,Ot),x=a(Fe.end,Fe.across[1],Ot),w=a(Fe.end,1.05,Ot),g=[-139.4,Ot,99.8],y=[-141.1,0,99.8],M=n(h0+1.6,-r,0),b=(se,de,he,C)=>t.push([se,de,he],[se,he,C]);b(v,d,g,i),t.push([i,g,h],[h,g,u]),t.push([u,g,w]),b(d,p,y,g),t.push([p,M,y],[y,w,g]);const z=s(a0(ot,-1),je(ot)),D=34.18,V=s(a0(D,-1),je(D)),N=s(a0(D,-1.45),0);t.push([y,z,w],[y,N,z],[z,N,V]),b(u,w,x,a(.62,Fe.across[1],0));const U=n(l,r,Ot),Y=n(h0,1.6,0);b(d,U,m,p),b(p,m,n(h0+1.6,r,0),M),b(U,m,Y,n(f,r,0)),t.push([m,Y,n(h0+1.6,r,0)]);const ue=t.map(([se,de,he])=>{const C=de[0]-se[0],_=de[2]-se[2],ee=he[0]-se[0],le=he[2]-se[2],me=C*le-_*ee,Se=de[1]-se[1],Ae=he[1]-se[1],qe=(_*Ae-Se*le)/me,we=(Se*ee-C*Ae)/me,P=Math.hypot(qe,1,we),j=[qe/P,1/P,we/P];return{a:se,b:de,c:he,dx:C,dz:_,ex:ee,ez:le,det:me,normal:j}});return{height(se,de){if(!(se<-146||se>-135||de<87||de>102))for(const{a:he,b:C,c:_,dx:ee,dz:le,ex:me,ez:Se,det:Ae}of ue){const qe=((se-he[0])*Se-(de-he[2])*me)/Ae,we=((de-he[2])*ee-(se-he[0])*le)/Ae;if(qe>=-1e-8&&we>=-1e-8&&qe+we<=1+1e-8)return(1-qe-we)*he[1]+qe*C[1]+we*_[1]}},draw(se){for(const{a:de,b:he,c:C,det:_,normal:ee}of ue){const le=me=>se.vertex(me,ee,me[0],me[2]);se.tri(le(de),le(_<0?he:C),le(_<0?C:he))}}}}const[ur,lo]=X0,fr=`
  vec2 offsetMP=wp.xz-vec2(${ge(t0.ox)},${ge(t0.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${ge(t0.ax)},${ge(t0.az)})),
               dot(offsetMP,vec2(${ge(t0.cx)},${ge(t0.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${ge(D0.paving.along[0])} && mp.x<${ge(X0[0].a)} &&
       mp.y>=${ge(D0.paving.across[0])} && mp.y<=${ge(D0.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${X0.map(({a:e,b:o,l:t,r:s,t:n,s:a})=>`
    if(mp.x>=${ge(e)} && mp.x<${ge(o)}) bounds=mix(vec2(${ge(t)},${ge(n)}),vec2(${ge(s)},${ge(a)}),(mp.x-${ge(e)})/${ge(o-e)});`).join("")}
    bool apron=mp.x>=${ge(Ho.along[0])} && mp.x<${ge(Ho.along[1])} && mp.y<${ge(Ho.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${ge(h1.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${ge(lo.a)} && mp.x<${ge(lo.b)})
        right=mix(${ge(ur.s)},right,smoothstep(${ge(lo.a)},${ge(lo.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${ge(h1.columns)}*pitch/(right-bounds.x),mp.x-${ge(X0[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,sn=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],hr=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],dr=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],pr=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],$n=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],vr=hr;function an(e){const[o,t,s,n]=Bs(e);return(a,r,f=0)=>{if(a<o-f||a>s+f||r<t-f||r>n+f)return!1;if(Xt(a,r,e))return!0;if(f>0){for(let l=0,c=e.length-1;l<e.length;c=l++)if(Gn(a,r,...e[c],...e[l])<f)return!0}return!1}}function Hn(e){const o=e.water,t=Ro.area(o.map(([n,a])=>new et(n,a)));if(!Number.isFinite(t)||!t||o.some(([n,a],r)=>{const[f,l]=o[(r+1)%o.length],[c,i]=o[(r+2)%o.length];return f===n&&l===a||c===n&&i===a}))throw Error("Invalid water outline: "+e.id);const s=t<0?[...o].reverse():o;return{...e,water:s,wet:an(s),apron:an(e.deck)}}const Lo=Hn({id:"north",centre:[-176.66,20.09],water:vr,deck:dr,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),jo=Hn({id:"middle",centre:[-128.57,91.95],water:pr,deck:$n,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),mr=Lo.wet,gr=jo.wet;function m1(e,o){return Lo.apron(e,o)||jo.apron(e,o)}function On(e){function o(s,n){e.beginPath();for(const[a,r]of s)e.lineTo(a,r);e.closePath(),e.fillStyle=n,e.fill()}function t(s,n){e.strokeStyle=n,e.lineWidth=s,e.stroke()}return{draw:o,edge:t}}function wr(e,{deck:o,water:t}){e.save();const{draw:s,edge:n}=On(e);s(o,"#00ff00"),n(.08,"rgba(0,255,115,0.29)"),s(t,"#ffff00"),n(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let a=0;a<8;a++)n(.72+a*.03,"#00000e");e.restore()}let Xo;const Yn=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function Xn(){if(Xo)return Xo;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const t=1024/24,{draw:s,edge:n}=On(o);for(const[r,f,l,c]of[[0,-189,8,Lo],[1024,-141,80,jo]]){if(o.save(),o.beginPath(),o.rect(r,0,1024,1024),o.clip(),o.setTransform(t,0,0,t,r-f*t,-l*t),o.lineJoin="round",!r){const i=j1.surfaces.find(h=>h.id==="north-pool-lawn");s(i.outline,"#004000");for(const h of j1.surfaces)if(h.finish==="crazy-paving"){h.outline&&s(h.outline,"#400000");for(const u of h.lines??[]){o.beginPath();for(const[v,d]of u)o.lineTo(v,d);n(h.width,"#400000")}}}wr(o,c),o.restore()}const a=new A1(e);return a.flipY=!1,a.generateMipmaps=!1,a.minFilter=J0,Xo=a,a}const[Ko,rn]=Yt.gateway.points,B0=st(Yt.lane.from,[Yt.lane.to[0]-Yt.lane.from[0],Yt.lane.to[1]-Yt.lane.from[1]]),K0=st(Ko,[rn[0]-Ko[0],rn[1]-Ko[1]]),Kn=-Ue(K0,B0.ox,B0.oz)[1]/(K0.cx*B0.ax+K0.cz*B0.az),nt=st(ae(B0,Kn,0),[K0.cx,K0.cz]),Je=st(zt.foot,[zt.toward[0]-zt.foot[0],zt.toward[1]-zt.foot[1]]),Ee=.6,ut=zt.end,c0=zt.risers,{foot:Zo,toward:cn}=It.steps,oo=st(Zo,[cn[0]-Zo[0],cn[1]-Zo[1]]),kt=st(Q0.axis.origin,Q0.axis.along),_1={id:"elena-south",name:"Calle Elena (south)",pts:[Q0.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},Vt=st(Fe.foot,[Fe.toward[0]-Fe.foot[0],Fe.toward[1]-Fe.foot[1]]),Zn=lr(oo,Vt),F1=15.8,A0=[-154.45,99.4],To=ae(Vt,F1,0),Oe=st(A0,[To[0]-A0[0],To[1]-A0[1]]),xt=Math.hypot(To[0]-A0[0],To[1]-A0[1]),Qn={id:"eva-west",name:"Calle Eva",pts:[_1.pts[3],Fe.foot,ae(Vt,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},Jn={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],A0],hw:.85,front:2.3,walk:[0,99],kind:2},At=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[Yt.lane.from,Yt.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},_1,Jn,Qn],Ve=st(bt.frame.origin,bt.frame.along),gt=bt.frame.length,Ce=bt.frame.halfWidth,Te=bt.level.rise,Z0=Te+2.65,So=.087,Co=.94,G0=.94,L1=bt.doors.map(e=>{const o=Math.max(e.along,bt.level.rampLength+G0+.26+e.width/2),t=e.width/2+.26+G0/2;return{...e,along:o,bays:[o-t,o+t]}});function g1(e,o,t=0){return Math.abs(o)<=Ce+Co-t&&L1.some(s=>s.side*o>0&&s.bays.some(n=>Math.abs(n-e)<G0/2-t))}const uo=u0.points.map(([e,o])=>Ue(Ve,e,o)),Ke={a0:gt,a1:(uo[0][0]+uo[1][0])/2,hw:Math.abs(uo[0][1]-uo[1][1])/2},xr={a0:-1.6},it={a0:Ke.a1,a1:Ke.a1+5,hw:1.7,path:.95},Qe=st([-170.75,68.45],[.3,.954]),Mt=1.15,lt=7.4,We=1.45,Tt=Ee+2.85,w1=[-176.66,20.09],x1=[-128.57,91.95],br=-.16,Pe={x0:-185,x1:-168.3,z0:10.6,z1:29.4},ct=[{id:"walk-apron",f:Ve,a0:xr.a0,a1:.02,c0:-Ce,c1:Ce,kind:1,y:0},{id:"walkway",f:Ve,a0:0,a1:gt,c0:-Ce,c1:Ce,kind:2,y:Te},{id:"walk-court",f:Ve,a0:Ke.a0,a1:Ke.a1,c0:-Ke.hw,c1:Ke.hw,kind:2,y:Te},{id:"miguel",f:Qe,a0:0,a1:lt,c0:-We,c1:We,kind:2,y:Ee},{id:"junction",f:st([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:Ve,a0:it.a0,a1:it.a1-.5,c0:-.95,c1:it.path,kind:1,y:Te},{id:"miguel-return",f:Oe,a0:-.25,a1:xt,c0:-1.27,c1:1.27,kind:2,y:Ee}];function yr(e,o){if(e<0)return 0;const{rampAcross:t,rampLength:s,risers:n}=bt.level;return o>t[0]?Math.min(1,e/s)*Te:Te*n.filter(a=>e>=a).length/n.length}function Sr(e,o){return e<0?0:e>=Fe.end?.5+(Ee-.5)*Math.min(1,(e-Fe.end)/(F1-Fe.end)):o>=Fe.across[0]&&o<=Fe.across[1]?.5*Fe.risers.filter(t=>e>=t).length/Fe.risers.length:.5*e/Fe.end}function es(e,o){const t=Js(e,o);if(t!==void 0)return t;const s=Xs(e,o);if(s!==void 0)return s;const n=sa(e,o);if(n!==void 0)return n;const a=nr(e,o);if(a!==void 0)return a;const[r,f]=Ue(Ve,e,o);if(r>=0&&r<=gt&&Math.abs(f)<=Ce)return yr(r,f);if(g1(r,f))return Te+So;if(r>gt&&r<=Ke.a1&&Math.abs(f)<=Ke.hw||r>Ke.a1&&r<=it.a1+.3&&Math.abs(f)<=it.hw+.3)return Te;const[l,c]=Ue(oo,e,o);if(l>=0&&l<=It.steps.end&&Math.abs(c)<=It.steps.width/2)return Ot*It.steps.risers.filter(g=>l>=g).length/It.steps.count;const i=Zn.height(e,o);if(i!==void 0)return i;const[h,u]=Ue(Je,e,o);if(h>0&&Math.abs(u)<2.2)return h>=ut?Ee:u>=zt.across[0]?Ee*c0.filter(g=>h>=g).length/c0.length:Ee*h/ut;const[v,d]=Ue(Vt,e,o);if(v>=0&&v<F1+1.1&&Math.abs(d)<1.1)return Sr(v,d);const[p,m]=Ue(Oe,e,o);if(p>-.5&&p<=xt&&Math.abs(m)<1.4)return Ee;const[x,w]=Ue(Qe,e,o);return x>-1&&x<lt+1&&Math.abs(w)<2||l0(Jn,e,o).d<2?Ee:0}function l0(e,o,t){let s={d:1/0,s:0,side:0},n=0;for(let a=0;a+1<e.pts.length;a++){const r=e.pts[a],f=e.pts[a+1],l=f[0]-r[0],c=f[1]-r[1],i=Math.hypot(l,c);let h=((o-r[0])*l+(t-r[1])*c)/(i*i);h=Math.max(0,Math.min(1,h));const u=r[0]+l*h,v=r[1]+c*h,d=Math.hypot(o-u,t-v);d<s.d&&(s={d,s:n+h*i,side:Math.sign(l*(t-r[1])-c*(o-r[0]))}),n+=i}return s}function mt(e,o,t,s=0){const[n,a]=Ue(e.f,o,t);return n>=e.a0-s&&n<=e.a1+s&&a>=e.c0-s&&a<=e.c1+s}function Gt(e,o,t,s,n){return[ae(e,o,s),ae(e,t,s),ae(e,t,n),ae(e,o,n)]}function Mr(e,o){const t=[];for(let s=0;s+1<e.pts.length;s++){const n=e.pts[s],a=e.pts[s+1],r=a[0]-n[0],f=a[1]-n[1],l=Math.hypot(r,f),c=r/l,i=f/l,h=-i*o,u=c*o,v=.02;if(t.push([[n[0]-c*v+h,n[1]-i*v+u],[a[0]+c*v+h,a[1]+i*v+u],[a[0]+c*v-h,a[1]+i*v-u],[n[0]-c*v-h,n[1]-i*v-u]]),s>0){const d=[];for(let p=0;p<16;p++){const m=p/16*Math.PI*2;d.push([n[0]+Math.cos(m)*o,n[1]+Math.sin(m)*o])}t.push(d)}}return t}const kr=new ft(Ve.ox,Ve.oz,Ve.ax,Ve.az),ts=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function ln(e=new ye(1,1,1),o="stucco"){return Le({key:o,uniforms:{uTint:{value:e},uWalkF:{value:kr},uStains:Me.uStains},surface:ts+`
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
}`})}function zr(){return Le({key:"painted",surface:ts+`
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
}`})}const os=`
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
`;function Pr(e){return Le({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:Xn()}},surface:os+In+Os+`
uniform vec4 uLaneA[${Xe.segments}]; uniform vec4 uLaneB[${Xe.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${Xe.rectangles}]; uniform vec4 uRectB[${Xe.rectangles}]; uniform vec4 uRectC[${Xe.rectangles}];
uniform vec4 uMatA[${Xe.mats}];
${Yn}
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
  // One physical paving grid for the northern exterior paths, including
  // the apron and the junction. Rectangle boundaries only select coverage.
  vec2 laneAxis = normalize(uElenaGrid.zw - uElenaGrid.xy);
  vec2 delta = p - uElenaGrid.xy;
  vec2 grid = vec2(dot(delta,laneAxis), dot(delta,vec2(-laneAxis.y,laneAxis.x)));
  float clayEdge = 10.0;
  float apronEdge = 10.0;
  float best = 9.0;
  for (int i = 0; i < ${Xe.segments}; i++) {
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
  for (int i = 0; i < ${Xe.rectangles}; i++) {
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
  bool inlaid=kind==2. && w1.y>${ge(wt.miguelInset)};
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
      bool ramp=w1.x<${ge(wt.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${ge(wt.aggregate)} : 0.115;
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
  for (int i = 0; i < ${Xe.mats}; i++) {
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
  ${fr}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function Dr(e="terracotta"){return Le({key:e,surface:os+`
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
}`})}function Tr(){return Le({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function Cr(){return Le({key:"roof",surface:`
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
}`})}function fo(e=new ye(.28,.14,.07),o="timber"){return Le({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
}`})}function b1(e,o){return Le({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function Er(){return Le({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function Ar(){const e=Le({key:"awning",surface:`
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
}`});return e.side=$t,e}function Qo(e="leaves",o=.55){const t=Le({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return t.side=$t,t}function un(e=new ye(.2,.15,.11),o="bark"){return Le({key:o,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function qr(){return Le({key:"pot",surface:`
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
}`})}function Eo(e=null,o=new ye(.78,.78,.74),t="ceramic"){return Le({key:t,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function Rr(){return Le({key:"coping",surface:`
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
}`})}function Gr(){return Le({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function Ir(){return Le({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function _r(){return Le({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function Fr({centre:e,depths:o,steps:t}){return Le({key:"water",uniforms:{uBasin:{value:new ft(...e,...o)},uFlight:{value:t?new ft(...t.start,...t.forward):new ft},uBend:{value:new X(...(t==null?void 0:t.bend)??[0,0],t!=null&&t.bend?2:t?1:0)}},physical:!0,surface:`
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
}`})}function Lr(){return Le({key:"pooltile",physical:!0,surface:`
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
}`})}function fn(e=6){return Le({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function jr(){const e=Le({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=$t,e}function b0(e,o){return Le({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function Nr(){return Le({key:"coir",surface:`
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
}`})}function Wr(){return Le({key:"soilmound",surface:`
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
}`})}const y1=.026,ns=46,i0=ns*y1/2;function Ur(e,o){const t=document.createElement("canvas");t.width=1536,t.height=192;const s=t.getContext("2d");s.fillStyle="#151814",s.fillRect(0,0,1536,192),s.fillStyle="#fff4db",s.textAlign="center",s.font="156px serif";const n=new A1(t);n.colorSpace=An;const a=Eo(n,new ye(.95,.94,.89),"W1-letters"),r=[],f=[],l=[];let c=13.21,i=0;for(const v of"CALLE DE MIGUEL"){if(v===" "){c-=.09;continue}s.fillText(v,(i+.5)*116,149,88),o("ironBlack",c-.04,c+.04,.97,.991,1.976,2.15);for(const[p,m]of[[0,1],[1,1],[0,0],[1,0]])r.push(...at(be(c+(.5-p)*.079,.968,2.063+(m-.5)*.167))),f.push((i+p)*116/1536,m);const d=i*4;l.push(d,d+2,d+1,d+2,d+3,d+1),c-=.085,i++}const h=new jt;h.setAttribute("position",new Ye(r,3)),h.setAttribute("uv",new Ye(f,2)),h.setAttribute("aSeed",new Ye(new Array(r.length/3).fill(0),1)),h.setIndex(l),h.computeVertexNormals(),a.side=$t;const u=new _e(h,a);u.name="W1-sign",u.receiveShadow=!0,e.add(u)}function Vr(e,o,t,s){const n=t("ironBlack"),a=t("ironGreen");function r(c,i,h,u){const v=u/2;o("lanternPane",c-v*.82,c+v*.82,i-v*.82,i+v*.82,h,h+u*1.32);for(const p of[-1,1])for(const m of[-1,1]){const x=be(c+p*v*.78,i+m*v*.78,h),w=be(c+p*v,i+m*v,h+u*1.35);Be(n,x,w,.01),Be(n,w,be(c,i,h+u*1.87),.018)}o("ironBlack",c-v*.86,c+v*.86,i-v*.86,i+v*.86,h-.014,h+.014),o("ironBlack",c-v*1.15,c+v*1.15,i-v*1.15,i+v*1.15,h+u*1.31,h+u*1.36);const d=(p,m,x)=>at(be(c+(p===0||p===3?-m:m),i+(p<2?-m:m),h+u*x));for(let p=0;p<4;p++){const m=(p+1)%4;n.quad(d(m,v*1.15,1.36),d(p,v*1.15,1.36),d(p,.018,1.86),d(m,.018,1.86))}Be(n,be(c,i,h+u*1.72),be(c,i,h+u*2.07),.035,.012)}function f(c,i,h,u,v){const d=c-h/2,p=c+h/2;o("painted",d-.055,p+.055,i-.19,i+.08,u-.19,u),o("terracotta",d-.05,p+.05,i-.205,i+.12,u,u+.032),o("painted",d-.07,p+.07,i-.18,i+.08,v,v+.085),o("painted",d-.105,p+.105,i-.21,i+.04,v+.085,v+.14);const m=Math.round(h/.109);for(let x=0;x<=m;x++){const w=d+x*h/m;o("ironGreen",w-.009,w+.009,i-.169,i-.15,u+.03,v)}for(const x of[u+.08,u+.48,u+.56,v-.55,v-.47,v-.04]){o("ironGreen",d-.012,p+.012,i-.178,i-.153,x,x+.021);for(const w of[d,p])o("ironGreen",w-.011,w+.011,i-.16,i+.06,x,x+.021)}}s.forEach(({s:c,face:i,width:h,sill:u,head:v},d)=>{if(d)for(const m of[-1,1]){const x=c+m*h*.25;o("timberBench",x-h*.245,x+h*.245,i+.077,i+.122,u,v);for(const w of[-1,1]){const g=x+w*(h*.25-.032);o("timberDark",g-.029,g+.029,i+.047,i+.079,u,v)}for(let w=u+.09;w<v-.05;w+=.055)o("timberDark",x-h*.25+.061,x+h*.25-.061,i+.064,i+.08,w,w+.043)}if(!d){o("timberBench",c-.405,c+.405,i+.092,i+.122,u,v),o("timber",c-.322,c+.322,i+.07,i+.092,u+.092,v-.1),o("timberBench",c-.295,c+.295,i+.062,i+.07,u+.123,v-.128);for(const x of[-1,1]){const w=c+x*.37;o("timberDark",w-.036,w+.036,i+.035,i+.1,u,v)}for(let x=0;x<48;x++){const w=c-.48+x*.02;o("painted",w,w+.02,i-.064,i+.014,u-.15-.045*Math.sin(Math.PI*(x%12)/12),u)}o("terracotta",c-.5,c+.5,i-.052,i+.119,u-.044,u+.011);for(const x of[-1,1]){const w=c+x*(h/2+.055);o("painted",w-.055,w+.055,i-.047,i+.02,u-.14,v+.043)}const m=[[c-i0,v]];for(let x=0;x<ns;x++){const w=x*y1-i0,g=c+((x+1)*y1-i0),y=2.59+.122*Math.cos(5.1*w);m.push([c+w,y],[g,y]),o("painted",c+w,g,.804,1.32,y-.006,y+.065),o("coping",c+w,g,.846,.99,y-.043,y-.005)}m.push([c+i0,v]),v1(t("stucco"),v0,.985,1.26,m);return}o("stucco",c-h/2,c+h/2,i,i+.047,u,u+.49),o("stucco",c-h/2,c+h/2,i,i+.047,v-.23,v),o("terracotta",c-h/2,c+h/2,i-.02,i+.06,u+.49,u+.515),o("stucco",c-h/2-.035,c+h/2+.035,i-.148,i+.005,0,u-.19),o("painted",c-h/2-.05,c+h/2+.05,i-.175,i-.14,0,.756),f(c,i,h,u,v),o("timberDark",c-.48,c+.48,i-.011,i+.025,4.18,5.54),f(c,i,.96,4.18,5.54);const p=c+.99;o("ironBlack",p-.05,p+.05,i-.045,i+.02,2.42,2.86),Be(n,be(p,i,2.56),be(p,i-.45,2.56),.017);for(let m=0;m<22;m++){const x=w=>be(p,i-.22+.17*Math.cos(w),2.44+.12*Math.sin(w));Be(n,x(m*.237),x((m+1)*.237),.008)}for(const m of[.093,.303]){const x=w=>be(p,i-m+.072*Math.cos(w)*(1-w/10),2.485+.067*Math.sin(w)*(1-w/10));for(let w=0;w<20;w++)Be(n,x(.3*w),x(.3*(w+1)),.006)}r(p,i-.44,2.565,.225)}),Ur(e,o);for(const[c,i,h]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",c,i,h-.032,h,3.52,3.6),o("stucco",c,i,h-.12,1.93,6.23,6.36),o("coping",c,i,h-.19,h-.12,6.29,6.36);const u=Math.ceil((i-c)/.166);for(let v=0;v<u;v++){const d=c+(v+.5)*(i-c)/u;Be(t("roof"),be(d,h-.2,6.39),be(d,1.95,6.54),.083,.071,10)}}Be(t("painted"),be(19.63,1.046,.59),be(19.63,1.046,6.28),.044);for(const c of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,c,c+.029),Be(a,be(19.63,1.046,c),be(19.63,1.046,c+.029),.05,.05,10);for(let c=0;c<30;c++){const i=-1.93+c*.031,h=2.02+.14*Math.sin(c*Math.PI/30);o("stucco",8.84,9.16,i,i+.031,1.97,h),o("painted",8.8,9.2,i,i+.031,h-.01,h+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),Be(a,be(9.58,-1.88,1.05),be(9.58,-1.88,3.58),.057,.034,10),Be(a,be(9.58,-1.88,1.05),be(9.58,-1.88,1.37),.14,.07,10),r(9.58,-1.88,3.57,.29);for(let c=0;c<=30;c++){const i=-.905+c*.0314;o("steel",10.046,10.152,i,i+.006,.577,.581)}for(let c=0;c<3;c++)for(let i=0;i<2;i++)o("ironBlack",10.11+c*.06,10.14+c*.06,-1.26+.11*i,-1.17+.11*i,.578,.581);function l(c,i,h,u,v,d){const p=(w,g)=>at(be(w,g,k0(w)+d)),m=[p(i,u),p(i,v),p(h,v),p(h,u)];t(c).quad(m[0],m[1],m[2],m[3]);const x=d<=.005?d+.001:d-.0049;for(let w=0;w<4;w++){const g=m[w],y=m[(w+1)%4];t(c).quad([g[0],g[1]-x,g[2]],[y[0],y[1]-x,y[2]],y,g)}}l("ironBlack",8.51,8.89,-.514,-.124,.003),l("pot",8.52,8.88,-.503,-.137,.005);for(let c=0;c<19;c++)l("terracotta",8.535+.018*c,8.539+.018*c,-.49,-.15,.006);l("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[c,i,h,u]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const v=i-u/2,d=i+u/2,p=c-h/2,m=c+h/2;if(l("ironBlack",p,m,v,d,.003),l(c<15?"coping":"ironGreen",p+.012,m-.012,v+.012,d-.012,.005),c>15){for(let x=v+.025;x<d-.018;x+=.016)l("ironBlack",p+.018,m-.018,x,x+.005,.0065);if(c<29)for(let x=p+.025;x<m-.018;x+=.022)l("ironBlack",x,x+.004,v+.018,d-.018,.0075);for(const x of[-.019,.019])l("ironBlack",c-.01,c+.01,i+x-.015,i+x+.015,.009)}else l("ironBlack",c-.013,c+.013,i-.011,i+.011,.007)}}const hn=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function Br(e,o){const t=new Rt;t.name="W1";const s=new Map;function n(d){return s.has(d)||s.set(d,new Ge),s.get(d)}const a=(d,p,m)=>{const[x,w]=d===Io?Fn(p):qt(d,p);return[x,m,w]},r=(d,p,m,x,w,g,y)=>{if(d==="coping"){Et(n(d),[a(p,x,y),a(p,w,y),a(m,w,y),a(m,x,y)],y-g);return}const[M,b]=qt((p+m)/2,(x+w)/2);g>0&&n(d).quad(a(p,x,g),a(m,x,g),a(m,w,g),a(p,w,g)),n(d).obox(M,b,v0.ax,v0.az,m-p,w-x,g,y)};function f(d,p,m,x=!0){const w=new _e(p.build(),m);w.name=d,w.receiveShadow=!0,w.castShadow=x,t.add(w)}const l=new Ge;for(let d=1;d<C0.length;d++){const[p,m]=C0[d-1],[x,w]=C0[d],g=d===4?1.12:1.03;l.quad(a(p,-g,m),a(p,g,m),a(x,g,w),a(x,-g,w));for(const y of[-1,1]){if(y<0&&p===10.1)continue;const M=g*y,b=[a(p,M,0),a(x,M,0),a(x,M,w),a(p,M,m)];y<0&&b.reverse(),n("stucco").quad(b[0],b[1],b[2],b[3])}}const c=n("stucco");l.quad(a(10.1,-1.5,.57),a(10.1,-1.03,.57),a(11.5,-1.03,.57),a(11.5,-1.5,.57)),c.quad(a(11.5,-1.5,0),a(10.1,-1.5,0),a(10.1,-1.5,.57),a(11.5,-1.5,.57));function i(d,p,m,x){c.quad(a(d,p,0),a(d,m,0),a(d,m,x),a(d,p,x))}i(2,-1.03,1.03,.85),i(11.5,-1.12,-1.5,.57),i(11.5,1.03,1.12,.57),f("W1-paving",l,o,!1),r("stucco",6.4,10.09,1,1.1,0,.98),r("lawn",6.4,9.99,1.1,2.22,0,.938),r("painted",9.99,10.09,1.1,2.22,0,.98),r("stucco",6.4,9.12,-2.38,-1.01,0,1.05),r("stucco",9.12,10.1,-1.11,-1.01,0,1.055),r("stucco",10,10.1,-2.38,-1.11,0,1.055),r("lawn",9.12,10,-2.38,-1.11,0,1.018),r("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),r("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),r("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),r("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),r("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const d of[-1,1]){const p=d<0?-1.08:.99,m=p+.09,x=n("painted"),w=k0(2)+.023,g=k0(6.4)+.023;x.quad(a(2,p,w),a(2,m,w),a(6.4,m,g),a(6.4,p,g));for(const[y,M,b]of[[2,6.4,m],[6.4,2,p]])x.quad(a(y,b,0),a(M,b,0),a(M,b,k0(M)+.023),a(y,b,k0(y)+.023));x.quad(a(2,p,0),a(2,m,0),a(2,m,w),a(2,p,w)),x.quad(a(6.4,m,0),a(6.4,p,0),a(6.4,p,g),a(6.4,m,g))}r("ironBlack",10.045,10.155,-.91,.045,.565,.578),r("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),r("stucco",11.5,13.5,-2.11,-1.89,0,2.3),r("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const h=(d,p,m,x)=>({left:qt(d,p),right:qt(d,m),base:0,top:x});nn(n("painted"),[h(11.5,-.99,-.91,.707),h(24.95,-.99,-.91,.707),h(25.78,-.878,-.758,.8)]),nn(n("soil"),[h(11.5,-1.9,-.94,.69),h(24.95,-1.9,-.94,.69),h(25.78,-1.9,-.82,.69),h(29.65,-1.9,-.82,.69)]),r("painted",11.49,11.6,-1.89,-.99,0,.707),r("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),r("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),r("coping",11.49,11.75,.96,3.31,2.49,2.535),r("coping",11.75,13.652,.96,1.29,2.49,2.535),r("coping",14.848,15.42,.96,1.29,2.49,2.535);function u(d,p,m,x){const{s:w,face:g,width:y,sill:M,head:b}=hn[d],z=w-y/2,D=w+y/2,V=d===0?1.26:1.91;d===0?v1(n("stucco"),v0,g,V,[[p,0],[m,0],[m,x],[w+i0,x],[w+i0,b],[D,b],[D,M],[z,M],[z,b],[w-i0,b],[w-i0,x],[p,x]]):v1(n("stucco"),v0,g,V,[[p,0],[m,0],[m,x],[p,x]],[[[z,M],[D,M],[D,b],[z,b]]]),r("timberDark",z,D,g+.12,g+.18,M,b),d&&r("painted",p,m,g-.05,g,0,.81)}u(0,11.52,15.42,2.49),u(1,15.42,19.72,6.26),u(2,19.72,25.65,6.26),r("stucco",11.52,11.72,1.26,3.28,0,2.49);const v=new _e(new Ct(.48,1.05,s0.soil,20),e.soilMound);v.name="W1-Musa-bed",v.position.set(s0.x,s0.soil/2,s0.z),v.receiveShadow=!0,t.add(v),Vr(t,r,n,hn),t.userData.dispose=()=>{t.removeFromParent(),t.traverse(d=>{var p;d instanceof _e&&(d.geometry.dispose(),(d.name.startsWith("banana-")||d.name==="W1-sign")&&((p=d.material.map)==null||p.dispose(),d.material.dispose()))})};for(const[d,p]of s)f("W1-"+d,p,e[d]);return t}function $r(e,o,t){const s=He(2708),n=e(Le({key:"eva-leaf",params:{side:$t},translucency:!0,surface:`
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
}`})),a=e(o.bark),r=new X(0,1,0),f=b=>b.toArray();function l(b,z,D,V=D*.65){const N=z.clone().sub(b).normalize(),U=N.clone().cross(Math.abs(N.y)>.96?new X(1,0,0):r).normalize(),Y=N.clone().cross(U),ue=D>.036?8:3;let se=b.clone().addScaledVector(U,D),de=z.clone().addScaledVector(U,V);for(let he=1;he<=ue;he++){const C=Math.PI*2*he/ue,_=U.clone().multiplyScalar(Math.cos(C)).addScaledVector(Y,Math.sin(C)),ee=b.clone().addScaledVector(_,D),le=z.clone().addScaledVector(_,V);a.quad(f(se),f(ee),f(le),f(de)),D>.024&&(a.quad(f(b),f(ee),f(ee),f(se)),a.quad(f(z),f(de),f(de),f(le))),se=ee,de=le}}function c(b,z,D,V,N,U=0){if(D<.001)return;const Y=Math.cos(z),ue=Math.sin(z),se=b.clone().add(new X(Y*D,V,ue*D)),de=b.clone().lerp(se,.49);de.y+=D*.21,n.seed=U+s();for(const he of[-1,1]){const C=de.clone().add(new X(ue*N*he,-N*.38,-Y*N*he)),_=b.clone().lerp(se,.81).add(new X(ue*N*he*.66,D*.08,-Y*N*he*.66));n.quadUV(f(b),f(C),f(_),f(se),[.5,0],[.5+he*.5,.48],[.5+he*.33,.81],[.5,1])}}function i(b,z,D,V=0){const N=s()*6;for(let U=0;U<D;U++){const Y=z*(.51+.6*s());c(b,N+U*2.4,Y,Y*(s()*1.9-.96),Y*(V?.43:.24),V)}}function h(b,z,D,V,N=0){const U=a.idx.length,Y=n.idx.length;for(let ue=0;ue<V*(.55+t*.45);ue++){const se=ue*2.4,de=D*Math.sqrt(s()),he=b.clone().add(new X(Math.cos(se)*de,z*(.5+s()*.51),Math.sin(se)*de));l(b,he,.009,.003);for(let C=1;C<=3;C++)i(b.clone().lerp(he,C/3),.067+D*.13,6);N&&s()<.23&&i(he,.048,7,N)}b.x>R0-D-.12&&b.x<Zt[1]+D+.12&&b.z>1&&(a.idx.length=U,n.idx.length=Y)}for(const[b,z]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let D=b;D<z;D+=.14)h(new X(D,je(D)+.05,1.31),.24+s()*.092,.111,9);for(let D=b+.51;D<z;D+=1.26+s()*.75)h(new X(D,je(D)+.05,2.1+s()*.49),.4+s()*.48,.31,18,1)}for(const[b,z]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let D=b;D<z;D+=.26)h(new X(D,b>32?.66:je(b)+.26,b>32?-2.067:-1.26),.33+s()*.43,.17,14,s()<.5?2:1);function u(b,z,D,V,N){const U=b.clone().add(new X(Math.cos(z)*D,D*(.31+s()),Math.sin(z)*D));if(b.x<22?U.z=Math.max(-1.14,U.z):U.z=Math.max(-3.19,Math.min(-2.28,U.z)),N>.035){const Y=b.clone().lerp(U,.43);Y.y-=.09*D,Y.x+=.11*D*Math.sin(z),l(b,Y,N,N*.83),l(Y,U,N*.83,N*.64)}else l(b,U,N,N*.64);if(V)for(let Y=0;Y<3;Y++)u(U,z+Y*2.1+s(),D*.66,V-1,N*.56);else for(let Y=0;Y<4;Y++)i(b.clone().lerp(U,.25*(Y+1)),.263,9)}const v=new X(31.47,.82,-3.05),d=e(o.pot);for(let b=0;b<20;b++){const z=(D,V,N)=>[v.x+Math.cos(D*Math.PI/10)*V,N,v.z+Math.sin(D*Math.PI/10)*V];d.quad(z(b,.18,.82),z(b,.265,1.24),z(b+1,.265,1.24),z(b+1,.18,.82)),d.quad(z(b,.27,1.19),z(b,.27,1.26),z(b+1,.27,1.26),z(b+1,.27,1.19)),e(o.soil).quad(z(b,0,1.24),z(b+1,.27,1.24),z(b+1,.27,1.24),z(b,.27,1.24))}const p=new X(31.31,2.14,-2.91);l(v,p,.042);for(let b=0;b<8;b++)u(p,b*2.4,.23+.03*b,1,.018);h(new X(31.47,1.21,-3.05),.32,.21,14);const m=new X(17.34,.87,-1.31),x=new X(17.21,2.62,-1.21),w=new X(17.43,1.63,-1.26),g=[[m,.135],[m.clone().lerp(w,.68),.111],[w,.11],[w.clone().lerp(x,.22),.099],[x,.078]];for(let b=0;b<12;b++){let z=function(D,V){const[N,U]=g[D],Y=V*Math.PI/6;return f(N.clone().add(new X(Math.cos(Y)*U,0,Math.sin(Y)*U)))};for(let D=1;D<g.length;D++)a.quad(z(D-1,b),z(D,b),z(D,b+1),z(D-1,b+1));a.quad(f(x),z(4,b+1),z(4,b+1),z(4,b))}for(const b of[-1,1]){const z=w.clone().lerp(x,b<0?.39:.68),D=z.clone().add(new X(b*.24,.32,.055)),V=D.clone().add(new X(b*.46,.43,.19));l(z,D,.069,.054),l(D,V,.057,.039),u(V,b<0?2.7:.31,.58,2,.039)}for(let b=0;b<12;b++)u(x,b*2.4,.32+s()*.2,2,.028);for(let b=0;b<6;b++)u(x,b*1.04,.73+s()*.36,3,.081);for(let b=0;b<5;b++){const z=new X(8.97+s()*.77,.83,-2.98+s()*.5),D=z.clone().add(new X(s()*.48-.24,1.1+s(),s()*.54-.27));l(z,D,.094,.063);for(let V=0;V<9;V++){const N=.5+b*.82+V*Math.PI+.24*s(),U=D.clone().add(new X(Math.cos(N)*s()*.83,.32+s()*.76,Math.sin(N)*s()*.87));l(D,U,.03,.015);const Y=.29+s()*.73,ue=.53+s()*.91,se=.213+s()*.14;n.seed=.18+s()*.77;const de=Math.cos(N),he=Math.sin(N);for(const C of[-1,1]){let _=U,ee=U.clone().add(new X(he*.005*C,0,-de*.005*C));for(let le=1;le<=9;le++){const me=le/9,Se=se*Math.pow(Math.sin(Math.PI*me),.56),Ae=.24*Math.sin(me*Math.PI),qe=U.clone().add(new X(de*Y*me,ue*me+Ae,he*Y*me)),we=qe.clone().add(new X(he*Se*C,-Se*(.35+.27*Math.sin(me*11+b)),-de*Se*C)),P=(le-1)/9;if(le===1||le===9||(V+3*b+le*2+C)%13!==0)n.quadUV(f(_),f(qe),f(we),f(ee),[.5,P],[.5,me],[.5+.5*C,me],[.5+.5*C,P]);else{const j=ee.clone().lerp(we,.8);n.quadUV(f(_),f(qe),f(j),f(ee),[.5,P],[.5,me],[.5+.5*C,me],[.5+.5*C,P])}_=qe,ee=we}}}}function y(b,z,D,V){const N=b.clone().lerp(z,.68);b.x>33&&N.set(34.25,2.86,-2.02),N.x-=.16,l(b,N,.032),l(N,z,.024);for(let U=0;U<6;U++){const Y=.28+.12*U,ue=b.clone().lerp(N,Y),se=U%2?1:-1,de=ue.clone().add(new X((.09+s()*.21)*se,.21+s()*.19,b.z>0?-.06:.06));for(let he=1;he<=3;he++){const C=ue.clone().lerp(de,he/4),_=C.clone().add(new X(se*(.06+.17*s()),s()*.29-.095,(b.z>0?-1:1)*.085));l(C,_,.005,.002),i(_,.114,6),V&&U>2&&s()<.42&&i(_,.065,6,V)}l(ue,de,.009),i(de,.14,9),i(ue,.09,6)}for(const U of[-1,1]){let Y=z;for(let ue=1;ue<=12;ue++){const se=z.clone().addScaledVector(D,ue*U/12);se.y+=.13*Math.sin(ue*.75)+.16*Math.sin(ue*.49+b.x)-.095*s(),l(Y,se,.014);for(let de=0;de<6;de++){const he=se.clone().add(new X(s()*.38-.19,s()*.66-.36,s()*.36-.18));l(se,he,.004),i(he,.134,8),i(se.clone().lerp(he,.49),.113,5),V&&s()<.71&&i(he,.099,9,V)}Y=se}}}for(const[b,z,D]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1],[27.6,.925,1]])y(new X(b,je(b),z),new X(b,je(b)+2.06,z-.04),new X(b>27?.81:b===16.63?1.34:b===22?1.02:1.81,0,0),D);y(new X(28.87,.86,-1.22),new X(28.68,3.68,-1.19),new X(1.49,0,0),1),y(new X(33.73,.66,-2.05),new X(34.33,2.96,-.89),new X(0,0,1.32),1),y(new X(11.27,.77,-5.43),new X(11.24,2.67,-4.58),new X(0,0,1.68),1),y(new X(24.05,.63,1.69),new X(24.09,2.74,2.16),new X(0,0,1.23),1);for(let b=32.2;b<34.1;b+=.13){const z=new X(b,.68,-2.03);for(let D=0;D<13;D++)c(z,D*2.4,.18+s()*.21,.08+s()*.36,.019)}for(let b=16.58;b<20.63;b+=.3){const z=new X(b,je(16.3)+.295,-1.13);for(let D=0;D<9;D++)c(z,D*2.4,.088+s()*.15,.15+s()*.21,.012)}for(const b of[18.52,20.86]){const z=new X(b,.65,4.1);l(z,z.clone().addScaledVector(r,2.54),.048);for(let D=0;D<10;D++)h(z.clone().addScaledVector(r,.236*D),.36,D>7?.12:.23,13)}const M=new X(17.86,3.17,3.82);l(new X(18,.65,3.82),M,.103,.082);for(let b=0;b<14;b++){const z=b*2.4,D=Math.cos(z),V=Math.sin(z);let N=M;for(let U=1;U<=17;U++){const Y=U/17,ue=M.clone().add(new X(D*Y*1.43,2.37*Y-(1.1+b*.128)*Y*Y,V*Y*1.43));l(N,ue,.013*(1-Y*.8));for(const se of[-1,1])c(ue,z+se*1.24,.38*Math.sin(Math.PI*Y)+.04,-.215*Y,.032);N=ue}}for(const b of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])h(new X(b,je(16.3)+.28,-1.25),.57+s()*.32,.146,18);for(const b of[5.81,7.19,18.76,20.64])for(let z=0;z<5;z++)h(new X(b,je(b)+.05,1.47+z*.125),.25+s()*.13,.092,7)}function Hr(e,o,t){const s=e.painted,n=e.ironBlack,a=e.timberDark;t(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),t(n,33.15,33.4,.193,.21,1.76,1.8),t(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),t(e.brass,33.24,33.29,.193,.21,1.615,1.65),zo(o(s),Array.from({length:25},(l,c)=>{const i=-5.22+c*.052,h=2.98-.4*(i+4.6)**2;return[[11.72,2.69,i],[11.72,h,i],[11.36,h,i],[11.36,2.69,i]]}));for(let l=0;l<12;l++){const c=-5.074+l*.079;t(a,11.51,11.55,c,c+.075,.805,2.73)}t(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const l of[-5.66,-3.39]){t(s,11.65,11.78,l-.63,l+.63,4,5.92),t(a,11.63,11.66,l-.5,l+.5,4.1,5.72);for(let c=0;c<24;c++)t(a,11.592,11.633,l-.48,l+.48,4.11+c*.066,4.161+c*.066);t(s,11.55,11.79,l-.66,l+.66,5.73,5.85)}function r(l,c,i,h,u,v,d){const p=l-i/2,m=l+i/2,x=(y,M,b,z,D,V,N)=>t(y,M,b,c+(v>0?z:-D),c+(v>0?D:-z),h+V,h+N),w=d==="gate";w||x(e.glass,p,m,0,.035,0,u);for(const y of[p-.06,m])x(s,y,y+.06,-.012,w?.11:.122,-.04,u+.065);if(x(s,p-.09,m+.09,0,.11,u,u+.085),x(e.terracotta,p-.08,m+.08,0,.14,-.04,0),d==="grille"){for(let y=p;y<=m;y+=.106)x(n,y,y+.016,.118,.134,0,u);for(const y of[0,.19,u*.53,u-.18,u-.025])x(n,p,m,.104,.126,y,y+.024);for(const y of[p,m-.032])x(n,y,y+.032,.035,.14,0,u);x(a,l-.024,l+.024,.034,.06,0,u);return}const g=Math.ceil(i/.088);for(let y=0;y<g;y++){const M=p+y*i/g;x(y%5===1?e.timberBench:a,M,M+i/g-.003,.034,.063,.01,u)}for(const y of[p,l-.024,m-.048])x(a,y,y+.048,.06,.081,0,u);if(w){for(const y of[.01,u-.13])x(a,p,m,.064,.085,y,y+.112);x(e.brass,m-.14,m-.084,.064,.108,.89,1.04),x(e.steel,m-.22,m-.085,.106,.135,.96,.985)}else for(let y=.07;y<u-.06;y+=.06)x(a,p+.04,m-.04,.061,.09,y,y+.039)}r(12.43,-1.96,.89,.78,2.1,1,"gate"),r(6.5,3.58,.94,.77,1.92,-1,"gate"),r(19.7,4.54,1.54,.65,2,-1,"gate"),r(25.515,1.14,1,.57,2.1,-1,"gate"),r(29.245,1.92,1.05,.87,2.09,-1,"gate"),r(32.49,.61,.83,.57,2.1,-1,"gate");for(const[l,c,i]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])r(l,c,i,1.58,1.55,1,"grille");for(const[l,c,i]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])r(l,c,i,4.19,1.56,1,"shutter");for(const[l,c]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])r(l,c,1.38,4.05,1.63,-1,"shutter");for(const[l,c,i]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])t(s,l,c,i-.22,i+.108,6.18,6.36),t(s,l,c,i-.16,i+.045,6.36,6.47);t(s,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const l of[11.87,12.91])t(a,l,l+.078,-1.8,-1.38,2.89,2.99);t(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),t(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const l of[29.55,31.97]){t(s,l,l+.17,-1.86,-1.67,.59,3.2);for(const c of[.62,1.55,2.89])t(s,l>31&&c<1?32:l-.03,l+.2,-1.9,-1.64,c,c+.08)}zo(o(s),Array.from({length:43},(l,c)=>{const i=Math.cos(Math.PI*(1-c/42)),h=30.845+1.155*i,u=3.12-.63*(1-Math.sqrt(1-i*i));return[[h,u,-2.08],[h,3.15,-2.08],[h,3.15,-1.765],[h,u,-1.765]]})),t(e.soil,27.25,27.94,.875,1.035,.82,.961),t(s,27.19,28,.832,.875,.42,.998);for(const l of[27.19,27.94])t(s,l,l+.06,.875,1.035,.42,.998);for(const[l,c]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])t(s,l,c,.947,1.08,.41,.91),t(s,l,c,.932,1.08,.91,.938);t(s,31.41,31.91,-3.501,-3.48,1.04,1.42),t(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),t(n,31.95,32.02,-1.88,-1.21,2.95,3.006),t(n,31.85,32.09,-1.46,-1.2,2.86,2.95),t(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),t(n,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const l of[31.86,32.056])for(const c of[-1.44,-1.226])t(n,l,l+.02,c,c+.02,2.58,2.89);const f=b1(new ye(.19,.082,.054),"eva-oxide");f.name="oxidised-iron";for(let l=0;l<48;l++){let c=function(d,p,m){const x=29.99+Math.cos(d)*p;return[x,je(x)+m,-.63+Math.sin(d)*p]},i=function(d,p,m,x){const w=o(f);w.quad(c(h,d,m),c(u,d,m),c(u,p,m),c(h,p,m)),w.quad(c(h,p,x),c(h,p,m),c(u,p,m),c(u,p,x)),d>0&&w.quad(c(u,d,x),c(u,d,m),c(h,d,m),c(h,d,x))};const h=l*Math.PI/24,u=(l+1)*Math.PI/24,v=o(f);v.quad(c(h,0,.003),c(u,.192,.003),c(u,.192,.003),c(h,.192,.003)),v.quad(c(h,.192,-.01),c(h,.192,.003),c(u,.192,.003),c(u,.192,-.01));for(const d of[.033,.073,.113,.146,.181])i(d,d+.008,.007,.003);if(l%3===0){const[d,p,m]=c(h,.166,.003);t(e.steel,d-.005,d+.005,m-.005,m+.005,p-.001,p+.003)}}for(let l=-7;l<=7;l++){const c=29.99+l*.017,i=Math.sqrt(.138**2-(c-29.99)**2);t(f,c-.0025,c+.0025,-.63-i,-.63+i,je(c)+.002,je(c)+.0055)}for(const[l,c,i]of[[0,9.79,-1.06],[0,R0,1.06],[Zt[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let h=l;h<c;h+=.54){const u=Math.min(c,h+.54);t(s,h,u,i-.06,i+.06,.21,je(h)+.114),t(s,h,u,i-.049,i+.049,je(h)+.112,je(h)+.124)}for(const l of[.45,26.08]){const c=je(l);for(let i=0;i<57;i++)t(f,l-.055,l+.055,-1+i*.035,-.982+i*.035,c-.004,c+.007);for(const i of[l-.066,l+.055])t(f,i,i+.011,-1,1,c-.008,c+.008)}for(const[l,c,i]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const h=je(l)+(l<4?.075:.007);t(f,l-i/2,l+i/2,c-i*.42,c+i*.42,h-.03,h),t(f,l-i*.46,l+i*.46,c-i*.38,c+i*.38,h,h+.004);for(let u=-5;u<=5;u++){const v=l+u*i*.075;t(f,v-.004,v+.004,c-i*.34,c+i*.34,h+.004,h+.006)}}for(const[l,c]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const i=je(l),h=l===1.8?2.83:.61;if(t(e.ironGreen,l-.065,l+.065,c-.065,c+.065,i,i+h),t(e.lanternPane,l-.11,l+.11,c-.11,c+.11,i+h-.16,i+h+.042),t(n,l-.133,l+.133,c-.133,c+.133,i+h+.04,i+h+.086),h>1){for(let u=0;u<9;u++){const v=.18-.017*u;t(n,l-v,l+v,c-v,c+v,i+h+.086+u*.02,i+h+.106+u*.02)}t(e.steel,l-.16,l+.16,c-.02,c+.086,i+2.28,i+2.39)}}}function Or(e,o=1){const t=new Rt;t.name="W2",t.position.set(rt.ox,0,rt.oz),t.rotation.y=Math.atan2(-rt.az,rt.ax);const s=Wn(),n=Un(),a=Vn(),r=new Map;function f(g){return r.has(g)||r.set(g,new Ge),r.get(g)}function l(g,y,M,b,z,D,V){f(g).box(y,D,b,M,V,z)}function c(g,y,M,b,z,D=0,V=!1){const N=[y,...U0.filter(Y=>Y>y&&Y<M),M];function U(Y,ue){return[Y,je(Y)+D,ue+(V?pt(Y):0)]}for(let Y=1;Y<N.length;Y++){const ue=N[Y-1],se=N[Y];f(g).quadUV(U(ue,b),U(ue,z),U(se,z),U(se,b),[ue,b],[ue,z],[se,z],[se,b])}}let i=0;for(const g of Ie.drains)c(s,i,g-Ie.drainHalfWidth,-1,1),c(e.ironBlack,g-Ie.drainHalfWidth,g+Ie.drainHalfWidth,-1,1),i=g+Ie.drainHalfWidth;c(s,i,ot,-1,1,0,!0);const h=g=>{const[y,M]=Ue(rt,...ae(Vt,Ie.ramp.end,-g));return[y,.5,M]};f(s).quadUV([ot,je(ot),pt(ot)-1],[ot,je(ot),pt(ot)+1],h(1.05),h(-1.05),[ot,-1],[ot,1],[ot+Ie.gate-Ie.ramp.end,1.05],[ot+Ie.gate-Ie.ramp.end,-1.05]),c(e.lawn,0,9.9,-6,-1,.07);for(const[g,y,M]of[[0,R0,3.6],[Zt[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])c(a,g,y,1,M,.06);for(const[g,y,M]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){c(s,g,y,1,M);for(const b of[g-.11,y])l(n,b,b+.11,1.1,M,.25,je(b)+.115)}c(s,20.78,23.61,-1.5,-1),c(s,11.45,16.3,-1.82,-1),c(s,9.9,11.45,-5.15,-1),l(n,9.79,9.9,-6,-1,.26,je(9.9)+.12),c(a,9.9,11.45,-6,-5.15,.06),l(n,9.9,11.45,-5.25,-5.15,.26,.918),c(s,24.24,29.5,1,1.24),l(n,24.32,28.55,1.21,3.24,.3,.67);function u(g,y,M,b,z=2){l(n,g,y,M,b,0,je((g+y)/2)+z)}u(2.9,3.12,3.6,10.1);for(const g of[6.5,10.84,15.19])u(g,g+.19,3.71,10.4,1.86);u(2.9,6.025,3.49,3.71),u(6.975,15.19,3.49,3.71),u(15.19,15.41,3.6,4.72),u(15.19,18.9,4.51,4.73),u(20.5,24.25,4.51,4.73),l(e.timber,6.025,6.975,3.58,3.67,.73,2.69),l(e.timber,18.9,20.5,4.54,4.65,.6,2.68),u(11.66,11.86,-6.35,-1.801,5.7),u(11.45,11.69,-6.2,-5.075),u(11.45,11.69,-4.125,-1.78),l(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),u(11.69,11.92,-3.52,-1.8,5.68),u(12.94,16.3,-3.52,-1.8,5.68),l(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),l(n,11.92,12.94,-3.52,-1.8,2.91,6.45),l(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),u(16.3,20.78,-3.51,-1.5,5.65),u(23.61,29.54,-3.51,-1.49,5.72),l(n,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[g,y]of[[16.3,20.78],[23.61,29.54]]){l(e.painted,g,y,-1.5,-1,0,je(g)+.29);const b=je(g)+.29;l(a,g+.066,y-.066,-1.5+.01,-1.078,b,b+.022),l(n,g,y,-1.078,-.992,b,b+.067);for(const z of[g,y-.066])l(n,z,z+.066,-1.5,-1.078,b,b+.067)}u(29.54,29.68,-3.51,-1.8,5.77),u(32,34.2,-3.51,-2.27,5.77),l(n,29.68,32,-3.51,-1.8,3.13,6.31);function v(g,y,M,b,z,D,V=Ie.face.tread){const N=f(e.terracotta),U=[[g,D,M],[g,D,b],[y,D,b],[y,D,M]],Y=U.map(([se,,de])=>[se,z,de]);N.quad(Y[3],Y[2],Y[1],Y[0]);for(let se=0;se<4;se++){const de=(se+1)%4;N.quad(Y[se],Y[de],U[de],U[se])}const ue=f(s);ue.seed=V,ue.quadUV([g,D,M],[g,D,b],[y,D,b],[y,D,M],[g,M],[g,b],[y,b],[y,M]),ue.seed=Ie.face.lane}v(29.68,32,-3.51,-1.8,.3,.82,Ie.face.porch),l(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),l(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),v(29.68,30.82,-1.58,-1.235,.68,.696),v(29.68,30.82,-1.8,-1.56,.804,.82),Et(f(e.rubber),[[30.82,.82,-1.8],[30.82,je(30.82),pt(30.82)-1],[32,je(32),pt(32)-1],[32,.82,-1.8]],0,.32);for(const[g,y,M]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const b=(D,V)=>[D,je(D),V],z=D=>pt(D)-1;f(s).quadUV(b(g,M),b(g,z(g)),b(y,z(y)),b(y,M),[g,M-pt(g)],[g,-1],[y,-1],[y,M-pt(y)])}function d(g,y,M,b,z,D){const V=(N,U)=>[N,je(N)+z,U];Et(f(D),[V(g,b),V(g,pt(g)-1-M),V(y,pt(y)-1-M),V(y,b)],0,.25)}const p=34.18,m=(g,y)=>[g,je(g)+.19,y];d(32.08,p-.08,0,-2.27,.17,n),Et(f(a),[m(32.08,-2.27),m(32.08,pt(32.08)-1.081),m(p-.08,pt(p-.08)-1.081),m(p-.08,-2.27)],.02);for(const g of[32,p-.08])d(g,g+.08,0,-2.27,.24,n);const x=(g,y)=>[g,je(g)+.24,pt(g)-1-y];Et(f(n),[x(32.08,.081),x(32.08,0),x(p-.08,0),x(p-.08,.081)],.07),d(p,ot,0,-1.96,.17,n),u(34.18,ot,-2.32,-1.91,2.27);const w=ot-32.94;f(n).obox(32.94+w/2,.85,.985,-.1724,w*1.024,1,0,2.78),c(s,29.5,ot,1,1.5,0,!0),u(24.24,25.01,1.04,1.23,2.08),u(26.02,28.65,1.04,1.23,2.08),u(24.24,24.44,1.23,3.43,2.08),u(24.24,28.65,3.14,3.43,5.68),l(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),zo(f(e.painted),Array.from({length:31},(g,y)=>{const M=24.82+y*.047,b=2.91-.31*(M-25.5)**2;return[[M,2.66,.98],[M,b,.98],[M,b,1.32],[M,2.66,1.32]]}));for(const g of[24.9,26.02])l(n,g,g+.11,.986,1.31,.32,2.69);for(const[g,y]of[[24.24,24.9],[26.13,28.42]])l(n,g,y,1.006,1.262,2.61,2.716);l(n,24.207,24.47,1.262,3.19,2.61,2.716),u(29.84,32.04,.99,3.43,5.68),l(n,28.65,29.84,1.04,3.42,3.01,6.26),l(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),l(e.painted,28.65,29.84,.93,1.96,.45,.71),l(e.painted,28.65,29.84,1.22,1.96,.71,.87),l(n,28.42,28.65,1.04,3.43,.42,6.26),l(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),l(n,32.04,32.94,.46,3.42,2.7,6.26),l(e.terracotta,32.04,32.94,.43,.66,.4,.57),l(n,31.91,32.04,.46,1.02,.31,6.26),l(n,32.94,33.05,.44,1.03,.31,6.26),v(28.65,29.84,.918,1.23,.71,.725),v(28.65,29.84,1.216,1.96,.87,.885),Hr(e,f,l),$r(f,e,o);for(const[g,y]of r){const M=new _e(y.build(),g);M.name=g===s?"W2-clay":g===n?"W2-lime":g===a?"W2-earth":"W2-"+(Object.keys(e).find(b=>e[b]===g)??(g.name||"leaves")),M.castShadow=M.receiveShadow=!0,t.add(M)}return t}function Jo(e,o,t,s,n,a=n*.86){const[r,f]=ae(o,t,s);return{id:e,x:r,z:f,angle:Math.atan2(o.az,o.ax),along:n,across:a}}const{along:ho,across:po}=bt.pebbleMat,dn={id:"B0",lanes:At,rectangles:ct,mats:[Jo("walkway",Ve,(ho[0]+ho[1])/2,(po[0]+po[1])/2,(ho[1]-ho[0])/2,(po[1]-po[0])/2),Jo("inner",Oe,4.85,0,.76),Jo("miguel",Qe,4.9,0,.8)]};function e1(e){return{value:new ft(e.ox,e.oz,e.ax,e.az)}}function Yr(e){const o=Ra(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:e1(Vt),uSouth:e1(kt),uGateway:e1(nt),uDeck:{value:new ft(Pe.x0,Pe.x1,Pe.z0,Pe.z1)}}}const Ao=r1.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),Xr="elena-south-lawn-west-wall",d0=(e,o)=>st(e,[o[0]-e[0],o[1]-e[1]]),Mo=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function e0(e){return(o,t,s,n,a,r,f)=>{const[l,c]=ae(e,(t+s)/2,(n+a)/2);o.obox(l,c,e.ax,e.az,Math.abs(s-t),Math.abs(a-n),r,f)}}function t1(e,o,t,s){for(let n=1;n<o.length;n++){const a=o[n-1],r=o[n];e0(d0(a,r))(e,-.012,Mo(a,r)+.012,-t/2,t/2,0,s)}}function o1(e,o,t,s,n=!1,a=!1){const r=t/2,f=Math.min(.02,r*.68),l=o.map(([u,v])=>new et(u,v)),c=[],i=(u,v,d=0)=>{const p=[],m=(x,w,g,y)=>p.push(e.vertex([u.x-v.y*x,w>0?w+d:0,u.y+v.x*x],[-v.y*g,y,v.x*g],x,w));m(-r,0,-1,0);for(const x of[-1,1])for(let w=0;w<=5;w++){const g=(x<0?w:5-w)*Math.PI/10;m(x*(r-f+f*Math.cos(g)),s-f+f*Math.sin(g),x*Math.cos(g),Math.sin(g))}m(r,0,1,0),c.push(p)},h=l.length;l.forEach((u,v)=>{const d=u.clone().sub(l[(v+h-1)%h]).normalize(),p=l[(v+1)%h].clone().sub(u).normalize();if(!n&&(v===0||v===h-1)){if(i(u,v===0?p:d,a&&v===0?Ee:0),a&&v===0){const y=Ue(Je,u.x,u.y)[0],M=p.x*Je.ax+p.y*Je.az;i(u.clone().addScaledVector(p,(ut-y)/M),p,Ee)}return}const m=Math.atan2(d.cross(p),d.dot(p));if(Math.abs(m)<.001){i(u,p);return}const x=r+.006,w=u.clone().addScaledVector(d,-x*Math.tan(Math.abs(m)/2)),g=w.clone().addScaledVector(new et(-d.y,d.x),Math.sign(m)*x);for(let y=0;y<=10;y++){const M=m*y/10,b=w.clone().rotateAround(g,M),z=a&&v===1?Ee*Ue(Je,b.x,b.y)[0]/ut:0;i(b,new et(Math.cos(d.angle()+M),Math.sin(d.angle()+M)),z)}}),n&&c.push(c[0]);for(let u=1;u<c.length;u++){const v=c[u-1],d=c[u];for(let p=1;p<v.length;p++)e.tri(v[p-1],v[p],d[p]),e.tri(v[p-1],d[p],d[p-1])}if(!n)for(const u of[c[0].slice().reverse(),c[c.length-1]]){const v=u.map(m=>e.pos.slice(m*3,m*3+3)),d=new X().subVectors(new X(...v[1]),new X(...v[0])).cross(new X().subVectors(new X(...v[v.length-1]),new X(...v[0]))).normalize(),p=v.map(m=>e.vertex(m,[d.x,d.y,d.z],0,m[1]));for(let m=2;m<p.length;m++)e.tri(p[0],p[m-1],p[m])}}function Kr(e,o,t,s,n){const a=new Ge;for(const R of Ao)a.horizontal(R,.098);const r=new _e(a.build(),o.lawn);r.name="elena-junction-lawns",r.receiveShadow=!0,t.add(r);const f=new Ge;for(const R of r1.borders){const W=R.id==="cervantes-elena-lawn-1-curb",J=W?[Ao[0][3],...R.points]:R.points;o1(f,J,.106,.145,!1,W)}const l=r1.regions.find(R=>R.id==="cervantes-lawn-door-path");e.terra.horizontal(l.ring,.006);for(const R of Q0.planters)o1(f,R.ring,R.wall,R.height,!0);o1(f,[[5.02,.85],[0,.85],[-1.045,.85],[-1.045,1.17]].map(([R,W])=>ae(Je,R,W)),.14,.235,!1,!0);const i=new _e(f.build(),o.lawnLime);i.name="elena-lawn-lime",i.receiveShadow=i.castShadow=!0,t.add(i);const h=(R,W,J,ie,S)=>{const k=e0(R),q=W-J/2,I=W+J/2,A=Math.sign(S);for(let G=0;G<10;G++){const Z=q+J*G/10;k(e.timberDark,Z,Z+J/10-.004,S,S+A*.033,.07,ie)}for(const G of[q-.09,I])k(e.painted,G,G+.09,S,S+A*.085,0,ie+.12);k(e.painted,q-.1,I+.1,S,S+A*.12,ie,ie+.12),k(e.terra,q-.04,I+.04,S,S+A*.2,0,.1),k(e.ironB,I-.17,I-.08,S+A*.03,S+A*.094,1,1.046)};for(const R of i1.walls.filter(W=>W.id.startsWith("elena-south-")))for(let W=1;W<R.points.length;W++){const J=R.points[W-1],ie=R.points[W],S=d0(J,ie),k=Mo(J,ie),q=R.thickness/2,I=e0(S);I(e.painted,0,k,-q,q,0,R.height),I(e.painted,-.025,k+.025,-q-.03,q+.03,R.height,R.height+.065);for(const A of R.doors){const[G]=Ue(S,A.at[0],A.at[1]);G>0&&G<k&&h(S,G,A.width,A.height,-q)}for(const A of Jt.climbers.filter(G=>G.wall===R.id&&G.segment===W-1)){const G=A.side==="west"?1:-1;n.push({p:ae(S,A.from,G*q),q:ae(S,A.to,G*q),n:[G*S.cx,G*S.cz],top:A.height+.24,base:A.height*.46})}if(R.id===Xr&&W===1){const A=Jt.sign;A.plaques.forEach((G,Z)=>{const[F,O]=ae(S,A.from+A.plaqueWidth/2+Z*(A.plaqueWidth+A.gap),-q);s.push({x:F,z:O,y:A.y,nx:-S.cx,nz:-S.cz,text:G,w:A.plaqueWidth})})}}for(const R of Jt.facade){const W=e0(d0(R.face[0],R.face[1]));for(const J of R.boxes)W(e.painted,J.along[0],J.along[1],-J.out[1],-J.out[0],J.y[0],J.y[1])}const[u,v]=ae(kt,Jt.lamp.s,Jt.lamp.o);for(const[R,W,J]of[[.14,0,.24],[.063,.24,2.11],[.22,2.11,2.16],[.28,2.45,2.49],[.2,2.49,2.55],[.08,2.55,2.61]])e.ironB.obox(u,v,kt.ax,kt.az,R,R,W,J);e.lantern.obox(u,v,kt.ax,kt.az,.17,.17,2.16,2.45);for(const R of[-.09,.09])for(const W of[-.09,.09]){const[J,ie]=ae(kt,Jt.lamp.s+R,Jt.lamp.o+W);e.ironB.obox(J,ie,kt.ax,kt.az,.015,.015,2.16,2.46)}const{wall:d,pergola:p,steps:m}=It,[x,w]=d.points,g=d0(x,w);t1(e.painted,d.points,d.thickness,d.height),t1(e.painted,d.points,d.thickness+.05,.14),h(g,d.door.along,d.door.width,d.door.height,d.thickness/2);const[y,M]=p.points,b=d0(y,M),z=Mo(y,M),D=e0(b),V=p.depth/2,N=p.width/2;for(const R of[0,z])D(e.ironG,R-N/2,R+N/2,-.05,.05,0,p.height),D(e.ironG,R-N,R+N,-.08,.08,0,.18),D(e.painted,R-N,R+N,-V,V,p.height-.1,p.height+.04);const U=new T0;U.moveTo(-.1,0),U.quadraticCurveTo(z/2,.36,z+.1,0),U.lineTo(z+.1,.13),U.quadraticCurveTo(z/2,.49,-.1,.13),U.closePath();const Y=new H0(U,{depth:.094,bevelEnabled:!1,curveSegments:24});Y.rotateY(-Math.atan2(b.az,b.ax));for(const R of[-V,0,V-.094]){const W=new _e(Y,o.painted),[J,ie]=ae(b,0,R);W.position.set(J,p.height,ie),W.castShadow=W.receiveShadow=!0,t.add(W)}for(let R=0;R<=12;R++){const W=R/12,J=p.height+.105+.18*(1-(2*W-1)**2);D(e.timberDark,W*z-.022,W*z+.022,-V-.06,V+.06,J,J+.05)}const ue=M0.planter,se=S1;t1(e.painted,[...se,se[0]],ue.wall,ue.height),e.coir.horizontal(se,ue.height-.025);const de=e0(oo);de(e.painted,0,m.risers[0],-.41,.41,-.04,.005),m.risers.forEach((R,W)=>{const J=m.risers[W+1]??m.end,ie=Ot*(W+1)/m.count;de(e.painted,R,J,-.41,.41,0,ie),de(e.terra,R+.065,J,-.39,.39,ie,ie+.004)});const he=e0(Vt);Fe.risers.forEach((R,W)=>{const J=.5*(W+1)/Fe.risers.length;he(e.painted,R,Fe.risers[W+1]??Fe.end,Fe.across[0],Fe.across[1],0,J-.005),he(e.painted,R-.015,R+.04,Fe.across[0],Fe.across[1],J-.045,J+.006)});const C=Ht.gatewayAlong,_=Ht.opening/2,ee=.51+Ht.height;for(const R of[-1,1]){he(e.painted,C-.15,C+.15,R*_,R*(_+Ht.pierWidth),0,ee);for(let W=0;W<=9;W++){const J=C-.95+W*.09;he(e.ironG,J-.01,J+.01,R*.816,R*.842,.54,ee-.08)}for(const W of[.54,.73,1.52,ee-.3,ee-.1])he(e.ironG,C-.97,C-.12,R*.807,R*.85,W,W+.03)}he(e.painted,C-.15,C+.15,-_-Ht.pierWidth,_+Ht.pierWidth,ee,ee+Ht.headHeight),he(e.painted,C-.2,C+.2,-_-.33,_+.33,ee+Ht.headHeight,ee+Ht.headHeight+.07);const le=M0.gateway,[me,Se]=le.points,Ae=d0(me,Se),qe=e0(Ae),we=d0(M0.lane.from,M0.lane.to),P=-Ue(we,...me)[1]/(Ae.ax*we.cx+Ae.az*we.cz),[j,te]=le.opening.map(R=>P+R),Q=le.pier;qe(e.painted,0,j,-.125,.125,0,le.height),qe(e.painted,te,Mo(me,Se),-.125,.125,0,le.height);for(const R of[j-Q.width,te])qe(e.painted,R,R+Q.width,-.37/2,Q.depth/2,0,Q.height);qe(e.painted,j,te,-.125,.125,le.height,Q.height),qe(e.painted,j-.46,te+.46,-.23,.23,Q.height,Q.height+.1);for(let R=0;R<14;R++)qe(e.ironB,te-.042,te,.11+R*.106,.126+R*.106,.05,1.95);for(const R of[.05,.88,1.92])qe(e.ironB,te-.046,te,.11,1.51,R,R+.04)}const S1=[...M0.planter.ring,...It.cap.ring.slice(1,-1).reverse()],pn=new X(0,1,0),vo=(e,o,t)=>new X(o*Math.cos(e),t,o*Math.sin(e));function Zr(e,o){const t=new Rt;t.name="W1-planting";let s=He(3090);const n=new Ge,a=new Ge,r=new Ge;function f(m,x,w,g,y,M,b,z=2){const D=vo(x+Math.PI/2,1,0),V=vo(x,w,y);n.seed=b;const N=D.clone().multiplyScalar(8e-4);let U=[m.clone().sub(N),m,m.clone().add(N)];for(let Y=1;Y<=z;Y++){const ue=Y/z,se=m.clone().addScaledVector(V,ue).addScaledVector(pn,-M*ue*ue),de=g*(.035+.965*Math.sin(ue*Math.PI)**.64),he=se.clone().addScaledVector(pn,-.24*de),C=[he.clone().addScaledVector(D,-de),se,he.clone().addScaledVector(D,de)];for(let _=0;_<2;_++)n.quadUV(at(U[_]),at(C[_]),at(C[_+1]),at(U[_+1]),[_/2,(Y-1)/z],[_/2,ue],[(_+1)/2,ue],[(_+1)/2,(Y-1)/z]);U=C}}const{climber:l,shrub:c,tree:i}=I1(()=>s(),o,(m,x,w,g,y)=>Be(a,m,x,w,g,y),f);for(let m=11.82;m<25.6;m+=.245+s()*.1)c(be(m,-1.245,.678),m,.48+.22*s(),.235);s=He(4094428816);for(const[m,x,w]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const g=be(m,-1.76,.67);for(let y=-2;y<=2;y++){const M=g.clone().lerp(be(m+y*.38,-1.68,.69+x),.62),b=be(m+y*.43,-1.63+s()*.21,.67+x+s()*.37);l(g,M,b,w)}}s=He(3092);for(let m=-3;m<=3;m++)l(be(28.25,-1.76,.68),be(28.25+m*.18,-1.8,1.46),be(28.25+m*.41,-1.69,1.87+.17*s()),.91);s=He(3685289768);for(const m of[19.13,23.93,24.33]){const x=be(m,-1.36,1.43+s()*.35);Be(a,be(m+.09,-1.39,.67),x,.038,.023);for(let w=0;w<23;w++)f(x,w*2.4,.3+s()*.25,.058,.26+s()*.48,.14+w*.04,.735,8)}s=He(687629809);const h=be(7.5,-1.83,2.36);Be(r,be(7.26,-1.85,1.37),h,.165,.121,9);for(let m=0;m<17;m++){const x=m*2.4,w=h.clone().add(vo(x,.48,.71-m*.056));Be(a,h,w,.026,.015);for(let g=-8;g<=8;g++)f(w,x+g*.123,.69-.003*g*g,.047,.75-m*.044,.25+s()*.31,.33+s()*.29,4)}s=He(2770714907);for(let m=6.57;m<8.82;m+=.31)c(be(m,-1.3,1.38),m,.19,.24,.81);s=He(724199201);const u=be(11.84,-1.54,1.31);Be(r,be(11.82,-1.54,.684),u,.14,.109,9);for(let m=0;m<19;m++){const x=m*2.4,w=.63+.15*s(),g=.95-.032*m;let y=u;for(let M=1;M<=20;M++){const b=M/20,z=u.clone().add(vo(x,w*b,g*b-.38*b*b));if(Be(a,y,z,.009,.007,3),M>=3)for(const D of[-1,1])f(z,x+D*1.12,.176*Math.sin(b*2.99),.011,.088,.045,.24);y=z}}s=He(1164211280);for(const m of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])c(be(m,-1.45,.68),m,.9+.47*s(),.42,m<13?.81:.91);s=He(1925033327);const v=be(13.43,2.26,2.57);i(be(13.75,2.33,0),v,[be(13.04,2.37,3.15),be(13.79,2.13,2.96),be(13.39,1.76,3.34)]);const d=Le({key:"W1-garden",translucency:!0,surface:`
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
}`});d.side=$t;const p=new _e(n.build(),d);p.name="W1-garden",p.castShadow=p.receiveShadow=!0,t.add(p);for(const[m,x,w]of[["W1-bark",a,e.bark],["W1-palmBark",r,e.palmBark]]){const g=new _e(x.build(),w);g.name=m,g.castShadow=g.receiveShadow=!0,t.add(g)}return t.userData.dispose=()=>{t.removeFromParent();for(const m of t.children)m instanceof _e&&m.geometry.dispose();d.dispose()},t}class Dt{constructor(o,t,s=!0){K(this,"mats",[]);K(this,"cols",[]);this.geo=o,this.mat=t,this.cast=s}add(o,t){this.mats.push(o.clone()),this.cols.push(t.clone())}build(o){if(!this.mats.length)return null;const t=new En(this.geo,this.mat,this.mats.length);for(let s=0;s<this.mats.length;s++)t.setMatrixAt(s,this.mats[s]),t.setColorAt(s,this.cols[s]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=o,t.computeBoundingSphere(),t}}function mo(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],t=[],s=[],n=[];for(const[f,l]of o)t.push(f,l,-Math.abs(f)*.35),s.push(f/e+.5,l),n.push(0,0,1);const a=[];for(let f=1;f<o.length-1;f++)a.push(0,f,f+1);const r=new jt;return r.setAttribute("position",new Ye(t,3)),r.setAttribute("normal",new Ye(n,3)),r.setAttribute("uv",new Ye(s,2)),r.setIndex(a),r.computeVertexNormals(),r}function n1(e=.16,o=.5){const t=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],s=[],n=[];for(const[f,l]of t)s.push(f,l,-Math.abs(f)*o-l*l*.12),n.push(f/e+.5,l);const a=[];for(let f=1;f<t.length-1;f++)a.push(0,f,f+1);const r=new jt;return r.setAttribute("position",new Ye(s,3)),r.setAttribute("uv",new Ye(n,2)),r.setIndex(a),r.computeVertexNormals(),r}function s1(e=3){const o=[],t=[],s=[];for(let a=0;a<e;a++){const r=a/e*Math.PI*2,f=o.length/3,l=[[0,0,0]];for(let c=0;c<=6;c++){const i=(c/6-.5)*1.6,h=1-Math.abs(i)*.3,u=r+i*.55;l.push([Math.cos(u)*h,Math.sin(u)*h,.25+Math.abs(i)*.1])}for(const c of l)o.push(c[0],c[2],c[1]),t.push(.5+c[0]*.5,.5+c[1]*.5);for(let c=1;c<l.length-1;c++)s.push(f,f+c,f+c+1)}const n=new jt;return n.setAttribute("position",new Ye(o,3)),n.setAttribute("uv",new Ye(t,2)),n.setIndex(s),n.computeVertexNormals(),n}function Qr(e=22,o=.75){const t=[],s=[],n=[],r=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),s.push(.45,0,.55,0,.55,.3,.45,.3),n.push(r,r+1,r+2,r,r+2,r+3);for(let l=0;l<e;l++){const c=(l/(e-1)-.5)*Math.PI*1.25,i=Math.sin(c),h=Math.cos(c),u=.028,v=t.length/3,d=m=>-m*m*.18*(.6+Math.abs(c)),p=4;for(let m=0;m<=p;m++){const x=m/p,w=x*o,g=u*(1-x*.6),y=i*w,M=.55+h*w,b=d(x)+Math.abs(i)*.05*x;t.push(y-h*g,M+i*g,b,y+h*g,M-i*g,b-.01),s.push(0,x,1,x)}for(let m=0;m<p;m++){const x=v+m*2;n.push(x,x+1,x+3,x,x+3,x+2)}}const f=new jt;return f.setAttribute("position",new Ye(t,3)),f.setAttribute("uv",new Ye(s,2)),f.setIndex(n),f.computeVertexNormals(),f}function Jr(e=2.6,o=34){const t=[],s=[],n=[],a=c=>new X(0,e*(.42*Math.sin(c*Math.PI*.62)-.3*c*c),-c*e),r=c=>a(Math.min(1,c+.01)).sub(a(Math.max(0,c-.01))).normalize();{const i=t.length/3;for(let h=0;h<=14;h++){const u=h/14,v=a(u),d=.035*(1-u*.8);t.push(v.x-d,v.y+.01,v.z,v.x+d,v.y+.01,v.z),s.push(.45,u,.55,u)}for(let h=0;h<14;h++){const u=i+h*2;n.push(u,u+1,u+3,u,u+3,u+2)}}const f=new X(0,1,0);for(let c=0;c<o;c++){const i=.1+c/o*.88,h=a(i),u=r(i);for(const v of[-1,1]){const d=(.7*Math.sin(Math.min(1,i*1.05+.08)*Math.PI)+.14)*(.9+.2*((c*7+(v>0?3:0))%5)/5),p=new X(v*.78,.3-i*.35,0).addScaledVector(u,.5).normalize(),m=t.length/3,x=3;for(let w=0;w<=x;w++){const g=w/x,y=h.clone().addScaledVector(p,d*g).addScaledVector(f,-.22*d*g*g),M=.042*(1-g*.75);t.push(y.x-u.x*M,y.y-u.y*M,y.z-u.z*M,y.x+u.x*M,y.y+u.y*M+.004,y.z+u.z*M),s.push(0,g,1,g)}for(let w=0;w<x;w++){const g=m+w*2;n.push(g,g+1,g+3,g,g+3,g+2)}}}const l=new jt;return l.setAttribute("position",new Ye(t,3)),l.setAttribute("uv",new Ye(s,2)),l.setIndex(n),l.computeVertexNormals(),l}const vn=new _t,mn=new qn,gn=new qs,wn=new X,xn=new X;function $e(e,o,t,s,n,a,r,f,l){gn.set(n,a,r,"YXZ"),mn.setFromEuler(gn),wn.set(o,t,s),xn.set(f,f,f),vn.compose(wn,mn,xn),e.add(vn,l)}function dt(e,o=0){return o===1?new ye(E(e,.04,.075),E(e,.12,.2),E(e,.03,.055)):o===2?new ye(E(e,.09,.15),E(e,.18,.27),E(e,.045,.08)):new ye(E(e,.05,.11),E(e,.15,.27),E(e,.03,.065))}function go(e){return new ye(E(e,.55,.78),E(e,.015,.05),E(e,.2,.36))}function ei(e,o,t,s,n=[]){const a=new Rt;a.name="foliage",a.add(Zr(e,t));const r=He(20261212),f=new Dt(mo(),e.leaves),l=new Dt(mo(.55),e.leaves),c=new Dt(mo(.7),e.leaves),i=new Dt(s1(3),e.bracts),h=new Dt(s1(5),e.bracts,!1),u=new Dt(Qr(),e.fronds),v=new Dt(Jr(),e.fronds),d=new Dt(n1(.16),e.fronds),p=new Dt(n1(.05,.2),e.leaves,!1),m=[],x=[],w=new Dt(s1(3),e.bracts,!1),g=new Dt(mo(.5),e.bark,!1),y=new Dt(n1(.035,.15),e.leaves,!0),M=He(4242),b=new Ge,z=[],D=[],V=[],N=[],U=[],Y=Math.max(.3,t),ue=(S,k,q,I,A,G,Z,F,O=z)=>{const B=Math.hypot(I-S,A-k,G-q),fe=new Ct(F,Z,B,7,1,!0);fe.translate(0,B/2,0);const $=new X(I-S,A-k,G-q).normalize();fe.applyQuaternion(new qn().setFromUnitVectors(new X(0,1,0),$)),fe.translate(S,k,q),O.push(fe)},se=(S,k,q,I,A)=>{const G=new E1(I,I>.3?2:1),Z=G.getAttribute("position");for(let F=0;F<Z.count;F++){const O=new X().fromBufferAttribute(Z,F),B=1+.055*Math.sin(18*O.x+13*O.y+22*O.z+S);Z.setXYZ(F,O.x*B,O.y*B*A,O.z*B)}G.translate(S,k,q),m.push(G)},de=(S,k,q,I,A,G,Z=f,F=.09,O,B=r)=>{se(S,k,q,I*.94,.85);const fe=Math.round(A*Y);for(let $=0;$<fe;$++){const H=B()*2-1,ce=B()*Math.PI*2,ne=I*(.79+.14*Math.cbrt(B())),oe=Math.sqrt(1-H*H)*Math.cos(ce),re=Math.sqrt(1-H*H)*Math.sin(ce),ke=S+oe*ne,xe=k+H*ne*.85,T=q+re*ne;if(!(xe<.02))if(O&&B()<O.frac)$e(O.sc,ke,xe,T,B()*6,B()*6,B()*6,O.size*E(B,.7,1.3),O.col());else{const L=Math.atan2(oe,re);$e(Z,ke,xe,T,Math.acos(Math.max(-1,Math.min(1,H)))+E(B,-.5,.5),L+E(B,-.6,.6),E(B,-.6,.6),F*E(B,.75,1.25),dt(B,G))}}};for(const S of n)de(S.x,S.y,S.z,S.r,Math.round(S.n*1.6),1,f,.092,S.flower==="red"?{col:()=>new ye(.72,E(r,.01,.05),.03),frac:.14,sc:h,size:.032}:void 0);const he=He(2202),[C,_]=ae(Ve,9.66,-.94);ue(C,Te,_,C,2.43,_,.055,.034);for(let S=0;S<58;S++){const k=E(he,.18,1.95);$e(d,C,2.43,_,-k,S*2.4,0,E(he,.48,.83),dt(he,2))}for(let S=0;S<16;S++){const[k,q]=ae(Ve,E(he,10,12.8),E(he,-1,1));de(k,E(he,3.12,3.54),q,E(he,.36,.67),280,2,f,.12,void 0,he)}const ee=He(3164);for(let S=0;S<7;S++){const k=1.45+S*.64,q=-145.1-.5036*k-1.32,I=52.7-.864*k+.77,A=E(ee,.39,.7);ue(q,0,I,q,A,I,.095,.073);for(let G=0;G<19;G++)$e(u,q,A,I,-E(ee,.2,1.32),2.4*G+S,0,E(ee,.51,.86),dt(ee,2))}for(const S of[-1,1])for(const k of[1.3,2.2,4.7,5.6,6.5,7.4]){const[q,I]=ae(nt,k,S*.97);for(const A of[-.23,0,.23])for(let G=0;G<32;G++)$e(d,q+A*nt.ax,.313,I+A*nt.az,-E(ee,.18,1.35),2.4*G,0,E(ee,.25,.49),dt(ee,2).multiplyScalar(G%4?1:2.4))}const le=B1.trees[0],[me,Se]=le.point;ue(me,0,Se,me,1.55,Se,.068,.044),de(me,1.65,Se,.65,820,1,f,.08),N.push({x:me,z:Se,r:.14});const Ae=()=>f1([...[f,l,c,i,h,u,v,d,p,w,g,y].flatMap(S=>[S.mats,S.cols]),N,U,m,x,z,D,V,b.idx]),qe=o.beds;for(let S=0;S<qe.length;S++){const k=qe[S];if(k.width<.3)continue;const[q,I]=Ue(kt,k.x,k.z),A=q>.7&&q<2.2&&I<0&&I>-1.55,G=k.lane==="cervantes"&&(A||u1(k.x,k.z))?Ae():void 0,Z=qe[S-1];Z&&Z.lane===k.lane&&Math.hypot(Z.x-k.x,Z.z-k.z)<.9;const F=Math.floor(k.s/6.5)+(k.nx>0?100:0),O=He(F*7919+k.lane.length*31)(),B=k.width;{const fe=Math.min(.42,B*.55),$=[new ye(.85,.8,.72),new ye(.75,.22,.42),new ye(.45,.3,.75),new ye(.9,.55,.08)][Math.floor(He(F*31+7)()*4)];B>.8&&S%3===1&&de(k.x,.45,k.z,Math.min(.5,B*.4),180,0,f,.08),de(k.x,.18,k.z,fe,150,0,f,.07,{col:()=>$.clone().multiplyScalar(E(r,.8,1.1)),frac:.16,sc:h,size:.026})}{const fe=k.lane==="garden"?Te:0,$=-k.nz,H=k.nx;if(S%2===0&&B>.35){const ne=new l1(1,12,6,0,Math.PI*2,0,Math.PI/2);ne.scale(Math.min(.6,B*.6),.2+.06*M(),.45),ne.rotateY(Math.atan2(k.nx,k.nz)),ne.translate(k.x,fe+.08,k.z),x.push(ne);const oe=He(S*977+F)();if(oe<.5){const re=Math.min(.62,B*.5)*E(M,.85,1.15);de(k.x,fe+.14+re*.75,k.z,re,560,0,f,.095,M()<.35?{col:()=>new ye(.9,.86,.8),frac:.06,sc:h,size:.02}:void 0,M)}else if(oe<.72){const re=oe>.56,ke=Math.round(120*Y);for(let xe=0;xe<ke;xe++){const T=M()*Math.PI*2,L=Math.sqrt(M())*Math.min(.32,B*.4),ve=k.x+Math.cos(T)*L,pe=k.z+Math.sin(T)*L,De=E(M,.5,.9)*(1-L*.8),Ze=new ye(E(M,.12,.2),E(M,.2,.28),E(M,.12,.18));$e(y,ve,fe+.1,pe,E(M,-.35,.35)+(L>.2?.2:0),M()*6.3,E(M,-.3,.3),De,Ze),re&&M()<.45&&$e(h,ve+E(M,-.03,.03),fe+.1+De*.95,pe+E(M,-.03,.03),M()*6,M()*6,M()*6,.022,new ye(E(M,.32,.42),E(M,.2,.26),E(M,.62,.78)))}}else{for(let ke=0;ke<16;ke++){const xe=ke/16*Math.PI*2+M()*.3,T=ke<5?E(M,.15,.4):E(M,.6,1.15),L=new ye(E(M,.17,.22),E(M,.26,.32),E(M,.22,.27));$e(d,k.x,fe+.16,k.z,-T,xe,0,E(M,.75,1),L)}N.push({x:k.x,z:k.z,r:.3})}}const ce=Math.round(E(M,2,6)*Y);for(let ne=0;ne<ce;ne++){const oe=B/2+.16+Math.pow(M(),2)*.4,re=E(M,-.35,.35),ke=k.x-k.nx*oe+$*re,xe=k.z-k.nz*oe+H*re;M()<.7?$e(w,ke,fe+.004,xe,-Math.PI/2+E(M,-.2,.2),M()*6.3,0,E(M,.025,.04),go(M)):$e(g,ke,fe+.006,xe,-Math.PI/2+E(M,-.25,.25),M()*6.3,0,E(M,.05,.08),new ye(E(M,.45,.6),E(M,.3,.4),E(M,.12,.18)))}}if(O<.2){const fe=.75+.35*He(F*13)(),$=new O0(.62,fe,Math.min(B,.95)*.9);$.lookAt(new X(k.nx,0,k.nz)),$.translate(k.x,fe/2,k.z),m.push($);const H=340;for(let ce=0;ce<H*Y;ce++){const ne=r(),oe=E(r,-.3,.3),re=Math.min(B,.95)*.45,ke=ne<.35?E(r,-re,re):(ne<.7?-1:1)*(re-.002),xe=k.x-k.nz*oe+k.nx*ke,T=k.z+k.nx*oe+k.nz*ke,L=ne<.35?fe-.002:E(r,.05,fe);$e(l,xe,L,T,E(r,-1.5,1.5),r()*6.3,E(r,-1,1),.065*E(r,.8,1.2),dt(r,1))}}else if(O<.62){if(S%2===0){const fe=Math.min(.55,B*.55),$=O<.52;de(k.x,fe*.95,k.z,fe,160,0,f,.07,$?{col:()=>new ye(E(r,.3,.4),E(r,.45,.55),E(r,.75,.9)),frac:.22,sc:h,size:.018}:{col:()=>new ye(.75,E(r,.02,.06),.04),frac:.08,sc:h,size:.025})}}else if(O<.8){if(S%2===0){const fe=Math.round(16*Y);for(let $=0;$<fe;$++){const H=r()*Math.PI*2,ce=E(r,.3,1.1);$e(c,k.x+E(r,-.2,.2),E(r,.05,.3),k.z+E(r,-.2,.2),-ce,H,0,E(r,.22,.38),dt(r,0))}}}else if(O<.88&&S%6===0&&B>.6){for(let fe=0;fe<3;fe++){const $=fe/3*Math.PI*2+r(),H=E(r,.38,.5);de(k.x+Math.cos($)*.22,H*.95+E(r,0,.25),k.z+Math.sin($)*.22,H,200,0,f,.075,{col:()=>new ye(.9,.86,.78),frac:.05,sc:h,size:.02})}N.push({x:k.x,z:k.z,r:.35})}else de(k.x,.18,k.z,.3,90,0,f,.07);G==null||G()}{((I,A,G,Z,F)=>{for(let O=0;O<F*Y;O++){const B=M()*A,$=(M()<.5?-1:1)*(G-.03-Math.pow(M(),3)*.4),H=I.ox+I.ax*B+I.cx*$,ce=I.oz+I.az*B+I.cz*$;M()<.62?$e(w,H,Z+.006,ce,-Math.PI/2+E(M,-.45,.45),M()*6.3,E(M,-.3,.3),E(M,.04,.065),go(M).multiplyScalar(E(M,.85,1.25))):$e(g,H,Z+.012,ce,-Math.PI/2+E(M,-.6,.6),M()*6.3,E(M,-.6,.6),E(M,.07,.11),new ye(E(M,.42,.58),E(M,.28,.38),E(M,.1,.16)))}})(Qe,lt,We,Ee,64);const k=He(60613);((I,A,G,Z,F,O)=>{for(let B=0;B<O;B++){const fe=E(k,A,G),H=(B%2===0?-1:1)*(Z-E(k,.28,.8)),ce=Math.round(E(k,7,15));for(let ne=0;ne<ce;ne++){const oe=Math.pow(k(),.7)*E(k,.16,.32),re=k()*Math.PI*2,ke=fe+Math.cos(re)*oe*1.6,xe=Math.max(-Z+.22,Math.min(Z-.22,H+Math.sin(re)*oe)),T=I.ox+I.ax*ke+I.cx*xe,L=I.oz+I.az*ke+I.cz*xe;if(k()<.72)$e(w,T,F+.006+ne*4e-4,L,-Math.PI/2+E(k,-.3,.3),k()*6.3,E(k,-.25,.25),E(k,.075,.11),go(k).multiplyScalar(E(k,1,1.3)));else{const pe=k()<.5?new ye(E(k,.5,.62),E(k,.33,.42),E(k,.1,.15)):new ye(E(k,.32,.42),E(k,.2,.26),E(k,.08,.12));$e(g,T,F+.02,L,-Math.PI/2+E(k,-.7,.7),k()*6.3,E(k,-.9,.9),E(k,.11,.16),pe)}}}})(Qe,1,lt-.3,We,Ee,3)}for(const S of o.climbers){const k=S.q[0]-S.p[0],q=S.q[1]-S.p[1],I=Math.hypot(k,q);if(I<1)continue;const A=k/I,G=q/I,[Z,F]=Nt(...S.p),O=Z>29&&Z<29.6&&F<-1.7&&F>-2.1,B=Z>8&&Z<26.1&&Math.abs(F)<2.3||O?Ae():void 0,fe=Math.max(1,Math.floor(I/3.2));for(let $=0;$<fe;$++){if(r()>.8&&S.base===void 0)continue;const H=($+.5)*(I/fe)+(S.base===void 0?E(r,-.6,.6):0),ce=S.base===void 0?E(r,1.4,2.6):I,ne=S.p[0]+A*(S.stemAt??H)+S.n[0]*.12,oe=S.p[1]+G*(S.stemAt??H)+S.n[1]*.12;if(s(ne,oe,.05))continue;const re=0;ue(ne-S.n[0]*.06,re,oe-S.n[1]*.06,ne-S.n[0]*.04,S.top*.7,oe-S.n[1]*.04,.045,.028);for(let xe=0;xe<2;xe++){const T=E(r,-.5,.5);r(),ue(ne-S.n[0]*.04,S.top*.45,oe-S.n[1]*.04,ne+A*T-S.n[0]*.03,S.top-E(r,.3,.6),oe+G*T-S.n[1]*.03,.018,.01)}const ke=Math.round(ce*62*Y);for(let xe=0;xe<ke;xe++){const T=E(r,-.5,.5)*ce,L=Math.pow(r(),.7),ve=S.top+.2-L*(S.base===void 0?Math.min(2.4,S.top*.85):S.top-S.base)*(.55+.45*Math.cos(T*1.4));if(ve<.25)continue;const pe=.08+E(r,0,.3)*(1-L*.6)+(ve>S.top-.25?E(r,-.35,.05):0),De=E(r,.14,.26),Ze=r(),tt=Math.round(E(r,14,26)),St=go(r);Ze<.25&&St.setRGB(E(r,.42,.55),E(r,.01,.03),E(r,.08,.14));for(let ht=0;ht<tt+14;ht++){const Wt=E(r,-1,1)*De,I0=E(r,-1,.6)*De,_0=E(r,-.4,1)*De,No=S.p[0]+A*(H+T+Wt)+S.n[0]*(pe+_0),no=ve+I0,Wo=S.p[1]+G*(H+T+Wt)+S.n[1]*(pe+_0);if(!(no<.15)&&!(s(No,Wo,-.05)&&no<2))if(ht<tt){const is=St.clone().multiplyScalar(E(r,.8,1.15));$e(i,No,no,Wo,r()*6,r()*6,r()*6,E(r,.045,.07),is)}else $e(f,No,no,Wo,r()*6,r()*6,r()*6,E(r,.08,.12),dt(r,1))}}for(const xe of[1.2,2,2.8]){if(S.base!==void 0||xe>S.top-.15||xe<re+.3)continue;const T=S.p[0]+A*H+S.n[0]*.035,L=S.p[1]+G*H+S.n[1]*.035;b.obox(T,L,A,G,ce+.4,.008,xe-.004,xe+.004)}U.push({x:ne,z:oe,kind:"cicada"})}B==null||B()}const we=(S,k,q,I,A)=>{if(s(S,k,.3))return;const G=He(Math.round(S*1009+k*1709)),Z=He(Math.round(k*1777+S*379)),F=new X(S+E(G,-.14,.14),q*.49,k+E(G,-.14,.14));ue(S,0,k,F.x,F.y,F.z,.16,.11);const O=A?6:5;for(let B=0;B<=O;B++){const fe=B*2*Math.PI/O+E(G,-.25,.25),$=B===O?0:I*E(G,.36,.52),H=new X(S+Math.cos(fe)*$,q*(B===O?.87:E(G,.65,.78)),k+Math.sin(fe)*$);ue(F.x,F.y,F.z,H.x,H.y,H.z,.084,.043);for(let ce=0;ce<6;ce++){const ne=fe+ce*2.4,oe=I*E(G,.11,.27),re=H.clone().add(new X(oe*Math.cos(ne),I*E(G,-.025,.21),oe*Math.sin(ne)));ue(H.x,H.y,H.z,re.x,re.y,re.z,.034,.012);const ke=I*E(G,.14,.21);se(re.x,re.y,re.z,ke*.82,.84);for(let xe=0;xe<18;xe++){const T=xe*2.4+ne,L=(xe+.5)/9-1,ve=Math.sqrt(1-L*L),pe=new X(Math.cos(T)*ve,L*.84,Math.sin(T)*ve).multiplyScalar(ke),De=re.clone().addScaledVector(pe,.53),Ze=re.clone().add(pe);ue(re.x,re.y,re.z,Ze.x,Ze.y,Ze.z,.011,.004);for(let tt=0;tt<Math.ceil(6+6*Y);tt++){const St=Ze.clone().lerp(De,Z()*.42);$e(f,St.x,St.y,St.z,E(Z,.55,2.25),Math.PI/2-T+E(Z,-1.35,1.35),E(Z,-.75,.75),E(Z,.1,.18),dt(Z,ce%3===0?2:0))}}}}N.push({x:S,z:k,r:.3}),U.push({x:S,z:k,kind:"cicada"})},P=(S,k,q)=>{const I=S+E(r,-.4,.4),A=k+E(r,-.4,.4);ue(S,0,k,I,q,A,.26,.2,D),ue(I,q-.6,A,I,q+.15,A,.3,.34,D);const G=26;for(let Z=0;Z<G;Z++){const F=Z%3===0,O=F?E(r,.35,.75):E(r,-.45,.1),B=Z*2.399+r()*.25;$e(v,I,q+(F?.12:0),A,O,B,E(r,-.15,.15),(F?.75:1)*E(r,.9,1.15),dt(r,2))}N.push({x:S,z:k,r:.35})},j=(S,k,q)=>{ue(S,0,k,S,q*.3,k,.12,.1);const I=new Ct(.06,.5,q-.7,10,6),A=I.getAttribute("position");for(let Z=0;Z<A.count;Z++){const F=A.getY(Z)/(q-.7)+.5,O=Math.sin(Math.min(1,(1-F)*1.25)*Math.PI*.5)*.5+.04,B=Math.atan2(A.getZ(Z),A.getX(Z)),fe=O*(.9+.15*Math.sin(B*5+F*9));A.setXYZ(Z,Math.cos(B)*fe,A.getY(Z),Math.sin(B)*fe)}I.computeVertexNormals(),I.translate(S,.7+(q-.7)/2,k),m.push(I);const G=Math.round(1700*Y);for(let Z=0;Z<G;Z++){const F=r(),O=.6+F*(q-.6),B=.55*Math.sin(Math.min(1,(1-F)*1.25)*Math.PI*.5)*(.85+.25*r())+.05,fe=r()*Math.PI*2;$e(l,S+Math.cos(fe)*B,O,k+Math.sin(fe)*B,E(r,-1.2,0),fe+Math.PI/2,E(r,-.5,.5),E(r,.13,.18),dt(r,1))}};we(-149.3,37,4.6,2.6,!0),we(-147.2,42.8,4.2,2.4,!0),we(-168.46,11.7,6,3.4,!1),we(-163,15.9,5.2,3,!1),we(-175.35,7,4.4,3,!0),we(-157.2,61.8,4,2.2,!0),we(-139,47,5,3,!1),we(-166.5,79.7,4.2,2.4,!0);const te=Ae();P(-188.4,75.6,9),te();for(const[S,k,q]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])P(S,k,q);for(const[S,k,q]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])j(S,k,q);const Q=(S,k,q)=>{for(let A=0;A<34;A++){const G=A/34,Z=.15+G*1.15,F=new ye(E(r,.1,.14),E(r,.2,.25),E(r,.15,.19));$e(d,S,.04,k,-Z,A*2.399+r()*.2,0,q*(1.05-G*.45)*E(r,.9,1.1),F)}N.push({x:S,z:k,r:.35*q+.2})},R=(S,k,q=1)=>{for(let I=0;I<12;I++){const A=r()*6.3,G=E(r,.1,.6);ue(S,0,k,S+Math.sin(A)*Math.sin(G)*.5*q,Math.cos(G)*.5*q,k+Math.cos(A)*Math.sin(G)*.5*q,.012*q,.01*q),$e(d,S+Math.sin(A)*Math.sin(G)*.5*q,Math.cos(G)*.5*q,k+Math.cos(A)*Math.sin(G)*.5*q,-G-.2,A,E(r,-.3,.3),E(r,.5,.75)*q,dt(r,0))}for(let I=0;I<4;I++){const A=S+E(r,-.25,.25),G=E(r,.85,1.1)*q,Z=k+E(r,-.25,.25);ue(S,0,k,A,G,Z,.009*q,.005*q),$e(h,A,G,Z,0,r()*6,1.4,.06,new ye(.8,.28,.03))}N.push({x:S,z:k,r:.4})};P(-169.9,11.6,5.4),P(-169.7,28.4,4.3),R(-178.87,26.5,2.4),R(-178.15,26.19,2.1),R(-172.2,28.4),Q(-178,28.1,.75),Q(-183.1,12.5,.9),Q(-169.4,12.2,.7);const W=(S,k,q,I,A,G,Z=0)=>{const F=Math.hypot(q-S,I-k),O=(q-S)/F,B=(I-k)/F,fe=new O0(F-Z,A-.08,G-.1);fe.rotateY(-Math.atan2(B,O)),fe.translate((S+q-Z*O)/2,(A-.08)/2,(k+I-Z*B)/2),m.push(fe);const $=Math.round(F*G*260*Y);for(let H=0;H<$;H++){const ce=E(r,0,F-Z),ne=r();let oe=E(r,-.5,.5)*G,re=E(r,.05,A);ne<.4?re=A+E(r,-.04,.02):oe=(ne<.7?-.5:.5)*G+E(r,-.03,.03),$e(l,S+O*ce-B*oe,re,k+B*ce+O*oe,E(r,-1.5,1.5),r()*6.3,E(r,-1,1),.07*E(r,.8,1.2),dt(r,1))}for(let H=.3;H<F-Z;H+=.6)N.push({x:S+O*H,z:k+B*H,r:G*.5+.05})};for(const[S,k,q]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){W(...ae(Je,S,1.23),...ae(Je,k,1.23),q,.59);for(let I=S+.28;I<k;I+=.47){const[A,G]=ae(Je,I,1.11);de(A,q-.1,G,.24,95,0,f,.072,{col:()=>new ye(.36,.45,.84),frac:.24,sc:h,size:.043})}}for(const S of[-1,1]){const k=ae(nt,-.3,S*1.6),q=ae(nt,-3.7,S*1.6);W(...k,...q,S>0?1.1:.74,.68)}W(Pe.x0+.6,Pe.z1-.55,Pe.x1-2.2,Pe.z1-.55,.85,.7),W(Pe.x0+.5,Pe.z0+.8,Pe.x0+.5,Pe.z1-2.6,.95,.7),W(Pe.x0+1.2,Pe.z0+.5,Pe.x1-3,Pe.z0+.5,.8,.6);{const S=Math.round(9e3*Y);for(let k=0;k<S;k++){const q=E(r,Pe.x0+.9,Pe.x1-.3),I=E(r,Pe.z0+.9,Pe.z1-1);if(m1(q,I))continue;const A=new ye(E(r,.05,.1),E(r,.12,.2),E(r,.025,.045));$e(p,q,0,I,E(r,-.35,.35),r()*6.3,E(r,-.3,.3),E(r,.06,.11),A)}}for(const S of B1.trees.slice(1)){const[k,q]=S.point;ue(k,0,q,k,S.trunk+.54,q,.065,.04),de(k,S.trunk+S.crownHeight/2,q,S.crown/2,960,1,f,.076),N.push({x:k,z:q,r:.15})}for(const S of Jt.cypresses)j(S.at[0],S.at[1],S.height);for(const S of Q0.planters){const k=(S.o[0]+S.o[1])/2;W(...ae(kt,S.s[0],k),...ae(kt,S.s[1],k),S.planting.height,.34);for(let q=S.s[0]+.2;q<S.s[1];q+=.37){const[I,A]=ae(kt,q,k);de(I,E(ee,1.14,1.38),A,.245,126,0,f,.068,{col:()=>new ye(.85,.15,.025),frac:.12,sc:h,size:.044})}}for(const S of Ao){const[k,q,I,A]=S;for(let G=0;G<3800*Y;G++){const Z=r(),F=r(),O=B=>(1-F)*(k[B]+(q[B]-k[B])*Z)+F*(A[B]+(I[B]-A[B])*Z);$e(p,O(0),.098,O(1),E(r,-.38,.38),r()*6.28,0,E(r,.035,.076),dt(r,2))}}for(const S of[-1,1]){const[k,q]=ae(Oe,-1.55,S*1.34);for(let G=0;G<24;G++)$e(c,k,Ee+.08,q,-E(ee,.14,.83),G*2.4,0,E(ee,.65,1.42),dt(ee,0));const[I,A]=ae(Oe,xt-1.65,S*.83);b.obox(I,A,1,0,.013,.013,2.82,3.46),de(I,2.78,A,.36,325,1,f,.075);for(let G=0;G<6;G++){const Z=G*2.39;for(let F=0;F<11;F++)$e(f,I+Math.cos(Z)*.22,2.73-F*.05,A+Math.sin(Z)*.22,2.1,Z+F,0,.135,dt(ee,0))}}P(-122.57,81.95,7.1),we(-138.07,82.45,4.3,2.2,!0),we(-142.07,86.45,5.7,3.4,!1),we(-139.07,98.45,5.5,2.6,!1);for(const[S,k]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])R(S,k,2.6);W(-138.64,90.42,-134.84,98.71,1.44,.8);for(let S=0;S<32;S++){const k=S/32,q=-138.39+k*3.68,I=90.36+k*8.22;de(q,E(ee,1.27,1.48),I,E(ee,.21,.32),90,1,f,.085,{col:()=>new ye(.71,.024,.04),frac:.085,sc:h,size:.057})}W(-134.96,98.59,-136.61,99.59,1.42,.66);for(let S=0;S<9;S++)de(-134.95-S*.2,1.37,98.66+S*.12,.235,80,1,f,.08,{col:()=>new ye(.71,.024,.04),frac:.09,sc:h,size:.055});W(-135.95,83.3,-125,82.1,1.15,.65),W(-124.9,82.1,-118.3,83.5,1.14,.69),W(-118.2,86.22,-117.1,93.57,1.04,.85),W(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[S,k]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])R(S,k,2.38);we(-112.4,84.9,5.7,3.3,!1),P(-111.8,89.3,8.7),j(-115.2,86.8,5.4);const J=[f.build("leaves"),l.build("hedge-leaves"),c.build("big-leaves"),i.build("bougainvillea"),h.build("flowers"),u.build("fan-palms"),v.build("feather-palms"),d.build("blades"),p.build("lawn-tufts"),w.build("fallen-petals"),g.build("dry-leaves"),y.build("herbs")];if(b.vertexCount){const S=new _e(b.build(),e.ironBlack);S.castShadow=!0,S.receiveShadow=!0,a.add(S)}for(const S of J)S&&a.add(S);const ie=(S,k,q)=>{if(!S.length)return;const I=q0(S),A=new _e(I,k);A.castShadow=!0,A.receiveShadow=!0,A.name=q,a.add(A)};return ie(z,e.bark,"trunks"),ie(D,e.palmBark,"palm-trunks"),ie(V,e.foliageCore,"hedge-cores"),ie(m,e.foliageCore,"foliage-cores"),ie(x,e.soilMound,"soil-mounds"),{group:a,obstacles:N,emitters:U}}function q0(e){const o=[],t=[],s=[],n=[];for(const r of e){const f=(r.index,r),l=o.length/3,c=f.getAttribute("position"),i=f.getAttribute("normal"),h=f.getAttribute("uv");for(let u=0;u<c.count;u++)o.push(c.getX(u),c.getY(u),c.getZ(u)),i?t.push(i.getX(u),i.getY(u),i.getZ(u)):t.push(0,1,0),h?s.push(h.getX(u),h.getY(u)):s.push(0,0);if(f.index)for(let u=0;u<f.index.count;u++)n.push(f.index.getX(u)+l);else for(let u=0;u<c.count;u++)n.push(l+u);r.dispose()}const a=new jt;return a.setAttribute("position",new Ye(o,3)),a.setAttribute("normal",new Ye(t,3)),a.setAttribute("uv",new Ye(s,2)),a.setIndex(o.length/3>65535?new Tn(n,1):new Cn(n,1)),a.computeBoundingSphere(),a}let P0=[],$0=[];function bn(e,o,t,s,n=28){const a=new Rn(e.map(([r,f])=>new et(r,f)),n);return a.translate(o,t,s),a}function M1(e,o,t=0){for(const s of At)if(l0(s,e,o).d<=s.hw+t)return!0;for(const s of ct)if(mt(s,e,o,t))return!0;return e>Pe.x0-t&&e<Pe.x1+t&&o>Pe.z0-t&&o<Pe.z1+t}function ti(){const e=[];for(const t of At)for(const s of Mr(t,t.front))e.push([vt(s)]);e.push([vt(Gt(Ve,-2.6,gt+.01,-Ce-.3,Ce+.3))]);for(const{side:t,bays:s}of L1)for(const n of s)e.push([vt(Gt(Ve,n-G0/2-.04,n+G0/2+.04,t*(Ce+.25),t*(Ce+Co+.12)))]);e.push([vt(Gt(Ve,Ke.a0,Ke.a1,-Ke.hw,Ke.hw))]),e.push([vt(Gt(Ve,it.a0-.01,it.a1+.3,-1.7-.32,it.hw+.32))]),e.push([vt(Gt(Qe,-1,lt+1.05,-We-.3,We+.3))]),e.push([vt([[Pe.x0,Pe.z0],[Pe.x1,Pe.z0],[Pe.x1,Pe.z1],[Pe.x0,Pe.z1]])]);for(const t of Ao)e.push([vt(t)]);e.push([vt($n)]),e.push([vt(Gt(oo,-.4,4.55,-.6,.6))]),e.push([vt(Gt(Oe,-1.2,xt+1.3,-1.65,1.65))]);const o=[];for(let t=0;t<20;t++)o.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return e.push([vt(o)]),e}function vt(e){const o=e.map(n=>[n[0],n[1]]),t=o[0],s=o[o.length-1];return(t[0]!==s[0]||t[1]!==s[1])&&o.push([t[0],t[1]]),o}function yn(e,o,t){for(const s of e){if(!Xt(o,t,s[0]))continue;let n=!1;for(let a=1;a<s.length;a++)Xt(o,t,s[a])&&(n=!0);if(!n)return!0}return!1}function g0(e){return(o,t,s,n,a,r,f)=>{const l=(t+s)/2,c=(n+a)/2,i=e.p[0]+e.d[0]*l+e.n[0]*c,h=e.p[1]+e.d[1]*l+e.n[1]*c;o.obox(i,h,e.d[0],e.d[1],Math.abs(s-t),Math.abs(a-n),r,f)}}function oi(e,o,t,s,n,a){const r=(v,d)=>[o.p[0]+o.d[0]*v+o.n[0]*d,o.p[1]+o.d[1]*v+o.n[1]*d],f=r(t,.02),l=r(s,.02),c=r(s,a),i=r(t,a),h=n-a*.38;e.awning.quad([f[0],n,f[1]],[i[0],h,i[1]],[c[0],h,c[1]],[l[0],n,l[1]]),e.awning.quad([i[0],h,i[1]],[i[0],h-.2,i[1]],[c[0],h-.2,c[1]],[c[0],h,c[1]]);const u=g0(o);for(const v of[t+.05,s-.05])u(e.ironB,v-.01,v+.01,0,a,h-.02,h)}function ni(e,o,t,s,n){const a=g0(o),r=n/2;Kt(e,a,t,.85,s+.1,s+2.15),a(e.timberDark,t-r,t+r,0,.95,s-.12,s);for(const d of[t-r+.1,t,t+r-.1])a(e.timberDark,d-.05,d+.05,0,.85,s-.3,s-.12);a(e.timber,t-r,t+r,.88,.95,s+.95,s+1);for(let d=t-r+.04;d<=t+r-.03;d+=.12)a(e.ironB,d-.009,d+.009,.9,.92,s,s+.95);for(const d of[-1,1]){a(e.timber,t+d*r-.035,t+d*r+.035,0,.95,s+.95,s+1);for(let p=.08;p<.9;p+=.12)a(e.ironB,t+d*r-.009,t+d*r+.009,p-.009,p+.009,s,s+.95)}const f=(d,p)=>[o.p[0]+o.d[0]*d+o.n[0]*p,o.p[1]+o.d[1]*d+o.n[1]*p],l=s+2.55,c=f(t-r-.15,0),i=f(t+r+.15,0),h=f(t+r+.15,1.15),u=f(t-r-.15,1.15),v=Math.hypot(1.15,.42);e.roof.quadUV([u[0],l-.42,u[1]],[h[0],l-.42,h[1]],[i[0],l,i[1]],[c[0],l,c[1]],[0,0],[n+.3,0],[n+.3,v],[0,v]),e.soffit.quad([c[0],l-.05,c[1]],[i[0],l-.05,i[1]],[h[0],l-.46,h[1]],[u[0],l-.46,u[1]]),a(e.terra,t-r-.15,t+r+.15,1.08,1.15,l-.5,l-.42);for(const d of[-1,1])a(e.timberDark,t+d*(r+.05)-.05,t+d*(r+.05)+.05,0,1.05,l-.5,l-.42),a(e.timberDark,t+d*(r+.05)-.04,t+d*(r+.05)+.04,0,.08,l-1.1,l-.42)}function a1(e,o,t,s){const n=s-.51,[a,r]=ae(o,t,0);for(const f of[-.077,.077])for(const l of[-.077,.077])ze(e.ironB,o,t+f-.006,t+f+.006,l-.006,l+.006,n,n+.245);ze(e.pane,o,t-.074,t+.074,-.074,.074,n,n+.245),ze(e.ironB,o,t-.09,t+.09,-.09,.09,n-.012,n+.01),P0.push(bn([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],a,n+.245,r)),P0.push(bn([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],a,n-.07,r))}function Sn(e,o,t,s,n,a,r,f){const l=[o.d[0]*Math.cos(r)*f+o.n[0]*Math.sin(r),o.d[1]*Math.cos(r)*f+o.n[1]*Math.sin(r)],c=o.p[0]+o.d[0]*t+o.n[0]*.03,i=o.p[1]+o.d[1]*t+o.n[1]*.03,h=c+l[0]*(s/2),u=i+l[1]*(s/2),v=[l[0]*f,l[1]*f];e.timber.obox(h,u,v[0],v[1],s,.035,n,n+.06),e.timber.obox(h,u,v[0],v[1],s,.035,a-.06,a);for(const d of[-1,1])e.timber.obox(h+l[0]*d*(s/2-.025),u+l[1]*d*(s/2-.025),v[0],v[1],.05,.035,n,a);for(let d=n+.08;d<a-.08;d+=.055)e.timber.obox(h,u,v[0],v[1],s-.08,.026,d,d+.035)}function yt(e,o,t,s,n,a,r,f=e.timber){o(f,t,t+.05,r,r+.035,n,a),o(f,s-.05,s,r,r+.035,n,a),o(f,t,s,r,r+.035,n,n+.06),o(f,t,s,r,r+.035,a-.06,a);for(let c=n+.08;c<a-.08;c+=.055)o(f,t+.04,s-.04,r+.005,r+.035-.004,c,c+.035)}function k1(e,o,t,s,n,a,r){const f=s/2+.06,l=.016;for(let c=t-f+.05;c<=t+f-.04;c+=.105)o(e.ironG,c-l/2,c+l/2,r-l,r,n-.02,a+.02);for(const c of[n+.05,(n+a)/2,a-.05])o(e.ironG,t-f,t+f,r-l*1.4,r+.004,c-.012,c+.012),o(e.ironG,t-f-.01,t-f+.01,.01,r,c-.01,c+.01),o(e.ironG,t+f-.01,t+f+.01,.01,r,c-.01,c+.01);for(let c=n+.2;c<a-.1;c+=.3)o(e.ironG,t-f-.008,t-f+.008,.02,r,c-.008,c+.008),o(e.ironG,t+f-.008,t+f+.008,.02,r,c-.008,c+.008);o(e.painted,t-f-.08,t+f+.08,0,r+.07,a+.03,a+.1),o(e.painted,t-f-.04,t+f+.04,0,r+.04,a+.1,a+.15),o(e.terra,t-f-.05,t+f+.05,0,r+.05,n-.1,n-.03)}let ko=[];function ss(e,o,t,s){e({obox:(a,r,f,l,c,i,h)=>ko.push([a,r,h,s])},o-.01,o+.01,0,.002,t,t+.01)}function Kt(e,o,t,s,n,a){const r=s/2;ss(o,t,n-.11,r+.08);const f=.17;o(e.glass,t-r,t+r,-.02,.006,n,a),o(e.painted,t-r-.12,t-r,0,f,n-.02,a+.12),o(e.painted,t+r,t+r+.12,0,f,n-.02,a+.12),o(e.painted,t-r-.12,t+r+.12,0,f,a,a+.12),o(e.painted,t-r-.17,t+r+.17,0,f-.03,a+.12,a+.17),o(e.timberDark,t-.02,t+.02,0,.02,n,a),o(e.timberDark,t-r,t+r,0,.02,n+(a-n)*.62,n+(a-n)*.62+.04),o(e.terra,t-r-.14,t+r+.14,0,f+.07,n-.06,n),o(e.painted,t-r-.1,t+r+.1,0,f-.02,n-.11,n-.06)}function si(e,o,t,s,n){const a=s/2,r=2.12,f=n()<.7?e.timber:e.timberDark;o(f,t-a,t+a,-.04,0,0,r);const l=s>1.15?2:1,c=s/l;for(let i=0;i<l;i++){const h=t-a+i*c;for(let u=0;u<3;u++){const v=.18+u*.64;o(f,h+.09,h+c-.09,0,.022,v,v+.52)}o(e.ironB,h+c*(i===0?.85:.15)-.015,h+c*(i===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,t-a-.09,t-a,-.04,.1,0,r+.09),o(e.timberDark,t+a,t+a+.09,-.04,.1,0,r+.09),o(e.timberDark,t-a-.09,t+a+.09,-.04,.1,r,r+.09),o(e.painted,t-a-.24,t-a-.09,0,.2,0,r+.24),o(e.painted,t+a+.09,t+a+.24,0,.2,0,r+.24),o(e.painted,t-a-.24,t+a+.24,0,.2,r+.09,r+.24),o(e.terra,t-a-.05,t+a+.05,0,.34,0,.11),o(e.ceramic,t+a+.32,t+a+.54,0,.015,1.55,1.72),o(e.coir,t-a+.08,t+a-.08,.36,.86,0,.018),o(e.timberDark,t-a+.06,t+a-.06,.34,.36,0,.02),o(e.painted,t-a-.4,t-a-.32,0,.025,1.18,1.28),o(e.painted,t-a-.385,t-a-.335,0,.012,1.28,2.2),n()<.55&&(o(e.ironG,t+a+.3,t+a+.58,0,.1,1,1.32),ss(o,t+a+.44,1,.13),o(e.ironB,t+a+.34,t+a+.54,.1,.106,1.24,1.26))}function as(e,o,t,s){o(e.painted,t-.13,t+.13,0,.03,s-.08,s+.08);for(let n=-2;n<=2;n++)o(e.ironB,t-.1,t+.1,0,.035,s+n*.028-.006,s+n*.028+.006)}function z1(e,o,t,s){o(e.painted,t-.045,t+.045,.04,.13,.12,s-.15);for(let n=.6;n<s-.3;n+=1.2)o(e.ironB,t-.06,t+.06,0,.05,n,n+.03);o(e.painted,t-.05,t+.12,.04,.16,0,.14),o(e.painted,t-.11,t+.11,0,.2,s-.22,s-.12),o(e.painted,t+.16,t+.42,0,.09,.55,.88)}function ai(e,o,t){const s=g0(o),n=o.len;if(n<2.4)return;const a=Math.max(1,Math.floor((n-.6)/2.7)),r=n/a,f=jn.some(({facade:c})=>[o.p,o.q].every(([i,h])=>c.some(([u,v])=>Math.hypot(i-u,h-v)<.001))),l=o.H>4.5;for(let c=0;c<a;c++){const i=r*(c+.5),h=t(),u=h<.62&&t()<.55;!f&&h<.62?(Kt(e,s,i,.8,1,2),u?(yt(e,s,i-.41,i-.01,1.01,1.99,.03,e.shutterG),yt(e,s,i+.01,i+.41,1.01,1.99,.03,e.shutterG)):(yt(e,s,i-.98,i-.56,1.01,1.99,0,e.shutterG),yt(e,s,i+.56,i+.98,1.01,1.99,0,e.shutterG))):!f&&h<.8&&(Kt(e,s,i,.5,1.45,1.95),k1(e,s,i,.5,1.45,1.95,.1)),l&&t()<.85&&(Kt(e,s,i,.8,3.55,4.75),t()<.5?(yt(e,s,i-.98,i-.56,3.56,4.74,0,e.shutterG),yt(e,s,i+.56,i+.98,3.56,4.74,0,e.shutterG)):(yt(e,s,i-.41,i-.01,3.56,4.74,.03,e.timber),yt(e,s,i+.01,i+.41,3.56,4.74,.03,e.timber))),t()<.3&&as(e,s,i+.9,.3)}n>3&&t()<.6&&z1(e,s,n-.25,o.H)}function ri(e,o,t,s,n){e.stucco.obox(o,t,1,0,.6,.48,s,s+n),e.painted.obox(o,t,1,0,.7,.58,s+n,s+n+.06);for(const a of[-1,1])e.painted.obox(o+a*.24,t,1,0,.1,.4,s+n+.06,s+n+.3);e.terra.obox(o,t,1,0,.8,.66,s+n+.3,s+n+.36),e.roof.obox(o,t,1,0,.74,.6,s+n+.36,s+n+.44)}function ii(e,o,t,s){Kt(e,o,t,.85,s+.1,s+2.15),o(e.painted,t-.85,t+.85,0,.55,s-.1,s),o(e.ironB,t-.85,t+.85,.5,.54,s+.92,s+.96);for(let n=t-.82;n<=t+.83;n+=.11)o(e.ironB,n-.007,n+.007,.515,.53,s,s+.93);o(e.ironB,t-.86,t-.84,0,.54,s+.92,s+.96),o(e.ironB,t+.84,t+.86,0,.54,s+.92,s+.96)}function rs(e,o,t,s,n,a){o(e.ironB,t-.015,t+.015,0,.26,s+.33,s+.36),o(e.ironB,t-.04,t+.04,0,.02,s+.2,s+.42),o(e.lantern,t-.07,t+.07,.17,.31,s,s+.28),o(e.ironB,t-.095,t+.095,.145,.335,s+.28,s+.33),o(e.ironB,t-.05,t+.05,.19,.29,s+.33,s+.38),o(e.ironB,t-.08,t+.08,.16,.32,s-.04,s);const r=a.p[0]+a.d[0]*t+a.n[0]*.24,f=a.p[1]+a.d[1]*t+a.n[1]*.24;n.push({x:r,y:s+.14,z:f,hanging:!1})}function ci(e,o,t,s){const n=g0(o),a=o.len;if(a<1.4)return;const r=Math.max(1,Math.floor((a-.6)/2.5)),f=a/r,l=o.H>4.5;for(let c=0;c<r;c++){const i=f*(c+.5),h=t();if(h<.42?(Kt(e,n,i,.95,.85,1.95),t()<.6&&(yt(e,n,i-.46,i-.01,.86,1.94,.008),yt(e,n,i+.01,i+.46,.86,1.94,.008)),k1(e,n,i,.95,.85,1.95,.26),t()<.5&&as(e,n,i+.85,.32)):h<.62?si(e,n,i,t()<.5?1:1.4,t):h<.78&&(Kt(e,n,i,.6,1.25,1.85),k1(e,n,i,.6,1.25,1.85,.12)),o.kind==="pool"&&h<.78&&t()<.6&&oi(e,o,i-Math.min(1,f*.42),i+Math.min(1,f*.42),2.45,1.15),l&&o.kind==="pool"&&t()<.5)ni(e,o,i,3.3,Math.min(1.9,f*.8));else if(l){const u=t();if(u<.55){Kt(e,n,i,.9,3.55,4.85);const v=Mn(t)*1.3+.15,d=Mn(t)*1.3+.15;Sn(e,o,i-.58,.46,3.55,4.85,Math.PI-v,1),Sn(e,o,i+.58,.46,3.55,4.85,d,1)}else u<.75?ii(e,n,i,3.3):u<.85&&(Kt(e,n,i,.9,3.55,4.85),yt(e,n,i-.46,i-.01,3.56,4.84,.06),yt(e,n,i+.01,i+.46,3.56,4.84,.06))}c%3===1&&t()<.7&&rs(e,n,Math.min(a-.3,i+f*.5),2.25,s,o)}a>3&&t()<.75&&z1(e,n,.25,o.H),a>7&&t()<.5&&z1(e,n,a-.25,o.H)}function Mn(e){return e()}function li(e,o){const t=g0(o);t(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),t(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function wo(e,o,t=1){const n=Math.max(.7,Math.min(2.2,t)),a=(.55+n)*.4,r=o.H-.06,f=(d,p)=>[o.p[0]+o.d[0]*d+o.n[0]*p,o.p[1]+o.d[1]*d+o.n[1]*p],l=f(-.05,.55),c=f(o.len+.05,.55),i=f(o.len+.05,-n),h=f(-.05,-n),u=Math.hypot(.55+n,a);e.roof.quadUV([l[0],r,l[1]],[c[0],r,c[1]],[i[0],r+a,i[1]],[h[0],r+a,h[1]],[0,0],[o.len+.1,0],[o.len+.1,u],[0,u]),e.soffit.quad([c[0],r-.05,c[1]],[l[0],r-.05,l[1]],[h[0],r+a-.05,h[1]],[i[0],r+a-.05,i[1]]),e.soffit.quad([l[0],r-.05,l[1]],[c[0],r-.05,c[1]],[i[0],r+a-.05,i[1]],[h[0],r+a-.05,h[1]]);const v=g0(o);for(let d=.18;d<o.len-.1;d+=.5)v(e.timberDark,d-.04,d+.04,0,.55-.12,r-.13,r-.05);v(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,r-.12,r-.02),v(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,r-.025,r+.06);{const[d,p]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let m=.1;m<0;m+=.21){const x=new Ct(.036,.04,.05,12,1,!1);x.rotateX(Math.PI/2),x.rotateY(Math.atan2(o.n[0],o.n[1])),x.translate(d+o.d[0]*m-o.n[0]*.028,r+.018,p+o.d[1]*m-o.n[1]*.028),$0.push(x)}}v(e.stucco,-.05,o.len+.05,-n-.14,-n+.02,o.H-.1,r+a),v(e.terra,-.06,o.len+.06,-n-.12,-n+.1,r+a-.02,r+a+.07),v(e.terra,-.06,o.len+.06,-n-.08,-n+.06,r+a+.07,r+a+.12);for(const d of[-.05,o.len+.05]){const p=f(d,.55),m=f(d,-n);e.stucco.quad([p[0],r-.05,p[1]],[m[0],r-.05,m[1]],[m[0],r+a-.03,m[1]],[p[0],r-.03,p[1]]),e.stucco.quad([p[0],r-.03,p[1]],[m[0],r+a-.03,m[1]],[m[0],r-.05,m[1]],[p[0],r-.05,p[1]])}}function y0(e,o,t,s,n,a,r,f){const l=new T0;l.moveTo(-t,s),l.lineTo(-a,s),l.lineTo(-a,r),l.absarc(0,r,a,Math.PI,0,!0),l.lineTo(a,s),l.lineTo(t,s),l.lineTo(t,n),l.lineTo(-t,n),l.lineTo(-t,s);const c=new H0(l,{depth:f,bevelEnabled:!1,curveSegments:28}),[i,h]=ae(e,o,0),u=new _t().makeBasis(new X(e.az,0,-e.ax),new X(0,1,0),new X(e.ax,0,e.az));return u.setPosition(i,0,h),c.applyMatrix4(u),c}function ze(e,o,t,s,n,a,r,f){const[l,c]=ae(o,(t+s)/2,(n+a)/2);e.obox(l,c,o.ax,o.az,s-t,a-n,r,f)}function ui(e){const o=new Ge,t=new Rt;t.name="architecture";const s=new Ge,n={stucco:new Ge,painted:new Ge,glass:new Ge,timber:new Ge,timberDark:new Ge,ironG:new Ge,ironB:new Ge,terra:new Ge,eaveClay:new Ge,roof:new Ge,lantern:new Ge,ceramic:new Ge,rubber:new Ge,soffit:new Ge,pane:new Ge,awning:new Ge,shutterG:new Ge,coir:new Ge,hose:new Ge},a=[],r=[],f=[],l=[],c=st(Pt.origin,Pt.along),i=[];P0=[],$0=[],ko=[];const h=ti();for(const P of ra)h.push([vt(P)]);const u=sn.filter(P=>!P.passage||P.passage==="Calle Elena covered walkway").map(P=>[vt(P.ring),...P.holes.map(vt)]);let v=[];try{v=N1.difference(N1.union(u[0],...u.slice(1)),...h)}catch(P){console.warn("pilot: clipping failed",P),v=u.map(j=>j)}const d=(P,j)=>{for(const te of sn)if(Xt(P,j,te.ring)){const Q=f0(te.id)/4294967296;return te.floors>=2?5.75+Q*.5:te.floors===1?3.15+Q*.3:2.6}return 5.9};for(const P of v){const j=P[0];if(Math.abs(yo(j))<1.5)continue;let te=0,Q=0;for(const ie of j)te+=ie[0],Q+=ie[1];te/=j.length,Q/=j.length;let R=d(te,Q);if(!Xt(te,Q,j)){const ie=j[0],S=j[1];R=d((ie[0]+S[0])/2+.01,(ie[1]+S[1])/2+.01)}n.stucco.seed=f0(String(te.toFixed(1)))%997/997;const W=He(f0(te.toFixed(1)+"/"+Q.toFixed(1)))()<.62,J=P.map((ie,S)=>{const k=ie.slice(0,-1),q=yo(k);return(S===0?q>0:q<0)?k:k.slice().reverse()});for(const ie of J)for(let S=0;S<ie.length;S++){const k=ie[S],q=ie[(S+1)%ie.length],I=q[0]-k[0],A=q[1]-k[1],G=Math.hypot(I,A);if(G<.05)continue;const Z=[I/G,A/G],F=[Z[1],-Z[0]],[O,B]=Ue(rt,(k[0]+q[0])/2,(k[1]+q[1])/2);(O>-2&&O<32&&Math.abs(B)<12?s:n.stucco).quad([q[0],-.02,q[1]],[k[0],-.02,k[1]],[k[0],R,k[1]],[q[0],R,q[1]],0,-.02);const $=(k[0]+q[0])/2+F[0]*.5,H=(k[1]+q[1])/2+F[1]*.5;if(ia($,H))continue;let ce="back";for(const T of At)l0(T,$,H).d<T.front+.6&&(ce="lane");$>Pe.x0&&$<Pe.x1&&H>Pe.z0&&H<Pe.z1&&(ce="pool");{const T=H>68?x1:w1,L=T[0]-$,ve=T[1]-H,pe=Math.hypot(L,ve);ce==="back"&&pe<30&&(L*F[0]+ve*F[1])/pe>.55&&G>2.5&&(ce="pool")}const ne=mt(ct[0],$,H,.6)||mt(ct[1],$,H,.8)||mt(ct[3],$,H,.8);ne&&(ce="back");const re=Zs($,H)?f1([...Object.values(n).map(T=>T.idx),P0,$0,r,ko]):void 0,ke={p:k,q,d:Z,n:F,len:G,H:R,kind:ce};let xe=.2;{const T=(k[0]+q[0])/2,L=(k[1]+q[1])/2;for(;xe<8&&Xt(T-F[0]*xe,L-F[1]*xe,j);)xe+=.2}if(ce==="back"&&!ne&&ie===J[0]&&G>2.4){const T=(k[0]+q[0])/2+F[0]*1.6,L=(k[1]+q[1])/2+F[1]*1.6;let pe=T>V0.x0-12&&T<V0.x1+12&&L>V0.z0-12&&L<V0.z1+12&&!yn(v,T,L);for(const De of ct)mt(De,T,L,.6)&&(pe=!1);pe&&ai(n,ke,He(f0("b"+k[0].toFixed(2)+","+k[1].toFixed(2))))}if(ce==="lane"||ce==="pool"){const T=He(f0(k[0].toFixed(2)+","+k[1].toFixed(2)));ci(n,ke,T,r),T()<.35&&G>2&&f.push({p:k,q,n:F,top:Math.min(R,3.2)})}S<0||ie!==J[0]||(W||ce==="lane"||ce==="pool"?G>.8&&wo(n,ke,xe/2-.05):G>.3&&li(n,ke)),re==null||re()}if(W&&Math.abs(yo(j))>28&&Xt(te,Q,j)){const ie=He(f0("ch"+te.toFixed(1))),S=te+(ie()-.5)*1.5,k=Q+(ie()-.5)*1.5;Xt(S,k,j)&&ri(n,S,k,R-.1,1.7+ie()*.5)}try{n.painted.horizontal(J[0],R,!0,void 0,J.slice(1))}catch{}}const p=Ve,m=6.15,x=gt;n.painted.horizontal(Gt(p,0,x,-Ce-.26,Ce+.26),Z0,!1),ze(n.stucco,p,0,x,-Ce-.3,Ce+.3,Z0,m);const{risers:w,rampLength:g,rampAcross:y}=bt.level;ze(n.terra,p,w[2]+.04,x,-Ce,y[0],0,Te-.001),ze(n.terra,p,bt.level.rampLength,x,y[0],Ce,0,Te-.001),ze(n.terra,p,Ke.a0,Ke.a1,-Ke.hw,Ke.hw,0,Te-.001);const M=Te/w.length;for(let P=0;P<2;P++){const j=w[P];ze(n.painted,p,j,w[P+1],-Ce,y[0],0,(P+1)*M-.03),ze(n.terra,p,j+.04,w[P+1],-Ce,y[0],(P+1)*M-.03,(P+1)*M),ze(n.painted,p,j,j+.04,-Ce,y[0],(P+1)*M-.03,(P+1)*M+.004)}ze(n.painted,p,w[2],w[2]+.04,-Ce,y[0],0,Te+.004);{const P=y[0],j=Ce,te=ae(p,0,P),Q=ae(p,0,j),R=ae(p,g,P),W=ae(p,g,j);n.rubber.quad([te[0],.005,te[1]],[Q[0],.005,Q[1]],[W[0],Te,W[1]],[R[0],Te,R[1]]),n.painted.quad([te[0],0,te[1]],[R[0],0,R[1]],[R[0],Te,R[1]],[te[0],.005,te[1]])}const b=[];b.push(y0(p,-.3,Ce+.3,0,m,Ce-.05,1.72,.3)),b.push(y0(p,x-.3,Ce+.3,Te-.01,m,1.15,Te+1.42,.32));for(const[P,j]of[[x-.36,x-.3],[x+.02,x+.08]])for(const te of[-1,1])ze(n.painted,p,P,j,te*1.15,te*Ce,Te+1.37,Te+1.45);for(const P of[-1,1])ze(n.painted,p,x-.36,x+.08,P*1.15-.04,P*1.15+.04,Te+1.37,Te+1.45);for(const P of[-1,1])ze(n.painted,p,-.36,-.28,P*(Ce-.05),P*(Ce+.3),1.67,1.75);const z=Ke;ze(n.stucco,p,z.a0,z.a1+.3,-z.hw-.3,-z.hw,0,3.4),ze(n.stucco,p,z.a0,z.a1+.3,z.hw,z.hw+.3,0,3.4);const D=u0.opening/2+u0.pierWidth/2,V=Te+u0.height,N=z.a1;for(const P of[-D,0,D]){const j=u0.pierWidth/2;ze(n.painted,p,N-.13,N+.13,P-j,P+j,Te,V),ze(n.painted,p,N-.17,N+.17,P-j-.04,P+j+.04,V-.12,V)}ze(n.painted,p,N-.14,N+.14,-z.hw,z.hw,V,V+u0.headHeight);for(const P of[-1,1]){const j=P*D/2,te=(D-u0.pierWidth)/2;for(let Q=-4;Q<=4;Q++){const R=j+Q*(te-.02)/4;ze(n.ironG,p,N-.02,N+.02,R-.011,R+.011,Te+.04,V-.08)}for(const Q of[.05,.95,1.84,2.05])ze(n.ironG,p,N-.034,N+.034,j-te,j+te,Te+Q,Te+Q+.045)}const U=it,Y=Te+2.25;for(const P of[-1,1]){ze(n.stucco,p,U.a0,U.a1+.3,P*U.hw,P*(U.hw+.3),0,Y),ze(n.painted,p,U.a0,U.a1+.3,P*(U.hw-.04),P*(U.hw+.34),Y,Y+.07),ze(n.painted,p,U.a0+.3,U.a1-.3,P*U.path,P*(U.path+.1),Te,Te+.16);const j=ae(p,P>0?U.a0+.4:U.a1-.4,P*U.hw),te=ae(p,P>0?U.a1-.4:U.a0+.4,P*U.hw);f.push({p:j,q:te,n:[-p.cx*P,-p.cz*P],top:Y+.05});for(let Q=U.a0+.6;Q<U.a1-.4;Q+=.6){const[R,W]=ae(p,Q,P*(U.path+U.hw)/2+P*.05);l.push({x:R,z:W,nx:p.cx*P,nz:p.cz*P,width:U.hw-U.path-.12,lane:"garden",s:Q})}}ze(n.terra,p,U.a0,U.a1+.3,-1.7,U.hw,0,Te-.001),ze(n.painted,p,U.a1,U.a1+.2,-1.7,U.hw,Te,Y),f.push({p:ae(p,z.a0+.2,z.hw),q:ae(p,z.a1-.2,z.hw),n:[-p.cx,-p.cz],top:3.4}),f.push({p:ae(p,z.a1-.2,-z.hw),q:ae(p,z.a0+.2,-z.hw),n:[p.cx,p.cz],top:3.4});const ue=[],se=(P,j,te,Q)=>{const[R,W]=ae(p,P,j);ue.push(new l1(Q,14,10).translate(R,Te+te,W))};for(const{side:P,along:j,width:te,height:Q,bays:R}of L1){const W=(A,G,Z,F,O,B,fe)=>ze(A,p,G,Z,P*Ce-Math.max(P*F,P*O),P*Ce-Math.min(P*F,P*O),Te+B,Te+fe),J=j-te/2,ie=j+te/2,S=6.55,k=G0/2,q=R[0]-k,I=R[1]+k;for(const[A,G]of[[0,q],[R[0]+k,J-.1],[ie+.1,R[1]-k],[I,S-.44],[S+.44,x]])W(n.painted,A,G,-Co-.06,0,-Te,2.65);W(n.painted,q,I,-.025,.016,-.04,So),W(n.painted,J-.1,ie+.1,-.3,0,Q+.08,2.65),n.painted.horizontal(Gt(p,J-.1,ie+.1,P*Ce,P*(Ce+.27)),Te+Q+.08,!1),W(n.terra,J-.1,ie+.1,-.26,-.025,0,So);for(const A of R){const G=A-k,Z=A+k,F=Co,O=So;W(n.terra,G,Z,-F-.04,-.025,0,O);const B=new T0;B.moveTo(-k,2.1),B.quadraticCurveTo(0,2.32,k,2.1),B.lineTo(k,2.65),B.lineTo(-k,2.65),B.closePath();const fe=new H0(B,{depth:F+.05,bevelEnabled:!1,curveSegments:18}),[$,H]=ae(p,A,P*Ce+Math.min(P,0)*(F+.05));fe.applyMatrix4(new _t().makeBasis(new X(p.ax,0,p.az),new X(0,1,0),new X(p.cx,0,p.cz)).setPosition($,Te,H));const ce=new _e(fe,e.painted);ce.castShadow=ce.receiveShadow=!0,t.add(ce);const ne=(oe,re,ke,xe,T,L,ve)=>W(oe,A+re,A+ke,xe-F,T-F,O+L,O+ve);ne(n.timberDark,-k,k,-.07,-.015,0,2.14),ne(n.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const oe of[-1,1])ne(n.timberDark,oe*.438-.023,oe*.438+.023,-.016,.036,0,2.045),ne(n.timber,oe*.373-.036,oe*.373+.036,.007,.026,.02,1.98);for(const oe of[.02,.82,1.9])ne(n.timber,-.34,.34,.007,.026,oe,oe+.08);for(let oe=0;oe<6;oe++){const re=-.33+oe*.11;ne(n.timberDark,re,re+.106,.008,.017,.1,1.9)}ne(n.glass,-.117,.117,.017,.02,1.23,1.49);for(const oe of[-.11,0,.11])ne(n.ironG,oe-.01,oe+.01,.021,.047,1.18,1.54),ne(n.ironG,-.18,.18,.04,.059,1.35+oe,1.37+oe);se(A-.32,P*(Ce+F-.05),O+.86,.034),W(n.painted,A-.37,A+.37,-.82,-.14,O,O+.004);for(let oe=0;oe<9;oe++){const re=A-.32+.08*oe;W(n.ceramic,re-.026,re+.026,-.207,-.155,O+.004,O+.006)}for(const oe of[-1,1])for(let re=0;re<7;re++){const ke=A+oe*.327,xe=-.28-re*.08;W(n.ceramic,ke-.026,ke+.026,xe,xe+.05,O+.004,O+.006)}W(n.coir,A-.29,A+.29,-.81,-.22,O+.004,O+.019),W(n.painted,G,G+.022,-.46,-.38,1.16,1.25)}W(n.timberDark,J-.1,ie+.1,-.25,-.19,0,Q+.08);for(const A of[J,j]){const G=A+te/2;W(n.timberDark,A+.004,G-.004,-.19,-.16,.02,Q);for(const[Z,F]of[[.12,.79],[.9,Q-.1]]){for(const[O,B]of[[0,.134],[.017,.126]]){const fe=A+.06+O,$=G-.06-O,H=Z+O,ce=F-O;for(const ne of[fe,$-.017])W(n.timberDark,ne,ne+.017,-.16,-B,H,ce);for(const ne of[H,ce-.017])W(n.timberDark,fe+.017,$-.017,-.16,-B,ne,ne+.017)}W(n.timber,A+.1,G-.1,-.151,-.144,Z+.04,F-.04)}}for(const A of[-.055,.055])se(j+A,P*(Ce+.132),.85,.03);W(n.painted,S-.44,S+.44,-.3,0,0,.97),W(n.painted,S-.44,S+.44,-.3,0,2.08,2.65),W(n.terra,S-.46,S+.46,-.25,.065,.96,1),W(n.timberDark,S-.44,S+.44,-.25,-.17,1,2.08),yt(n,W,S-.44,S,1,2.08,-.16),yt(n,W,S,S+.44,1,2.08,-.16),W(n.ceramic,J-.245,J-.115,0,.016,1.53,1.66),W(n.painted,5.58,5.9,0,.012,.17,.38);for(let A=0;A<5;A++)W(n.painted,5.62,5.86,.012,.025,.21+A*.03,.223+A*.03)}const de=new _e(q0(ue),e.brass);de.name="elena-brass-knobs",t.add(de);const he=bt.signs[0],[C,_]=ae(p,Math.min(he.along,g-he.width/2-.05),Ce);i.push({x:C,z:_,y:Te+he.up,nx:-p.cx,nz:-p.cz,text:he.text.join(" "),w:he.width});const ee=bt.hatch;ze(n.painted,p,ee.along-ee.width/2,ee.along+ee.width/2,Ce-.025,Ce,ee.up-ee.height/2,ee.up+ee.height/2);for(const P of[bt.lantern.along,6.95])a1(n,p,P,Z0);{const P=ae(p,-.3,Ce+.3),j=ae(p,-.3,-Ce-.3),te=j[0]-P[0],Q=j[1]-P[1],R=Math.hypot(te,Q),W=[te/R,Q/R];wo(n,{p:P,d:W,n:[W[1],-W[0]],len:R,H:m})}{const P=Yt.gateway,j=P.opening[1],te=P.thickness/2,Q=new T0;Q.moveTo(-j-.16,0),Q.lineTo(-j,0),Q.lineTo(-j,P.archSpring),Q.absellipse(0,P.archSpring,j,P.archCrown-P.archSpring,Math.PI,0,!0,0),Q.lineTo(j,0),Q.lineTo(j+.16,0),Q.lineTo(j+.16,P.top-.13),Q.quadraticCurveTo(0,P.top+.13,-j-.16,P.top-.13);const R=new H0(Q,{depth:P.thickness,bevelEnabled:!1,curveSegments:24});R.rotateY(Math.atan2(nt.ax,nt.az));const[W,J]=ae(nt,-te,0);R.translate(W,0,J),b.push(R);const ie=new T0,S=P.top-.13;ie.moveTo(-.98,S-.02),ie.quadraticCurveTo(0,S+.27,.98,S-.02),ie.lineTo(.98,S+.065),ie.quadraticCurveTo(0,S+.355,-.98,S+.065);const k=new H0(ie,{depth:.42,bevelEnabled:!1,curveSegments:24}),[q,I]=ae(nt,-.21,0);k.rotateY(Math.atan2(nt.ax,nt.az)).translate(q,0,I),b.push(k);for(const[$,H,ce]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const ne=ce/2;ze(n.ironB,nt,$-ne,$+ne,H-ne,H+ne,0,.004),ze(n.rubber,nt,$-ne+.011,$+ne-.011,H-ne+.011,H+ne-.011,.004,.007),ze(n.ironB,nt,$-.016,$+.016,H-.04,H+.04,.007,.009)}for(const $ of P.points){const H=Ue(nt,$[0],$[1])[1],ce=Math.sign(H),ne=(pe,De,Ze,tt,St,ht,Wt)=>ze(pe,nt,De,Ze,Math.min(tt*ce,St*ce),Math.max(tt*ce,St*ce),ht,Wt);ne(n.stucco,-te,te,j+.15,Math.abs(H),0,P.height),ne(n.painted,-te-.025,te+.025,j+.14,Math.abs(H),1.99,2.06);for(let pe=0;pe<=8;pe++){const De=-.9+.091*pe,Ze=pe===0||pe===8?.018:.009;ne(n.ironG,De-Ze,De+Ze,j-.044,j-.016,.045,1.99)}for(const pe of[.045,.26,1.01,1.78,1.96])ne(n.ironG,-.92,-.15,j-.05,j,pe,pe+.032);for(const pe of[.23,1.54])ne(n.ironB,-.22,-.1,j-.06,j+.04,pe,pe+.07);const oe=ce>0?1.36:1.15;ne(n.painted,.13,8.75,oe,oe+.18,0,ce>0?2.78:1.88),ne(n.painted,.13,8.75,oe-.025,oe+.205,1.87,1.94);const re=ce>0?2.55:1.02,ke=ce>0?1.62:1.07;ne(n.timberDark,re,re+ke,oe-.03,oe,.62,2.02);for(let pe=0;pe<28;pe++)ne(n.timber,re,re+ke,oe-.045,oe-.03,.63+pe*.049,.67+pe*.049);ne(n.painted,re-.065,re+ke+.065,oe-.22,oe,.51,.6),ne(n.terra,re-.08,re+ke+.08,oe-.24,oe,.6,.635);for(let pe=0;pe<=12;pe++){const De=re+ke*pe/12;ne(n.ironG,De-.011,De+.011,oe-.212,oe-.19,.63,2.07)}for(const pe of[.7,1.46,2.04]){ne(n.ironG,re,re+ke,oe-.22,oe-.18,pe,pe+.028);for(const De of[re,re+ke])ne(n.ironG,De-.012,De+.012,oe-.2,oe,pe,pe+.028)}for(const pe of[1.3,2.2,4.7,5.6,6.5,7.4])ne(n.painted,pe-.4,pe+.4,.79,oe,0,.31),ne(n.coir,pe-.36,pe+.36,.84,oe-.05,.31,.32);const[xe,T]=ae(nt,.16,ce*1.01),[L,ve]=ae(nt,.16,ce*2.38);f.push({p:[xe,T],q:[L,ve],n:[-nt.ax,-nt.az],top:2.42,base:1.65})}const A=i1.walls.find($=>$.id==="elena-north-corner-patio-wall");for(let $=0;$<2;$++){const H=A.points[$],ce=A.points[$+1],ne=Math.hypot(ce[0]-H[0],ce[1]-H[1]),oe=[(ce[0]-H[0])/ne,(ce[1]-H[1])/ne],re=[oe[1],-oe[0]],ke={p:H,d:oe,n:re,H:A.height},xe=g0(ke);xe(n.stucco,$===1?.012:-.12,ne,-A.thickness,0,0,A.height),xe(n.painted,-.14,ne+.14,-A.thickness-.03,.04,A.height,A.height+.065);const T=(L,ve=0)=>[H[0]+L*oe[0]+ve*re[0],H[1]+L*oe[1]+ve*re[1]];if($)rs(n,xe,ao.lamp.at,ao.lamp.y-.33,r,ke);else{const{centre:L,y:ve,tileW:pe,words:De,gap:Ze}=ao.sign,[tt,St]=T(L-.04);i.push({x:tt,z:St,y:ve,nx:re[0],nz:re[1],text:De.join(" "),w:De.join("").length*pe+2*Ze});const ht=A.doors[0],Wt=Math.hypot(ht.at[0]-H[0],ht.at[1]-H[1]);for(let I0=0;I0<10;I0++){const _0=Wt+ht.width*(I0/10-.5);xe(n.timberDark,_0,_0+ht.width/10-.003,0,.046,0,ht.height)}xe(n.ironB,Wt-.07,Wt-.035,.04,.1,1.07,1.14)}for(const L of ao.climbers.filter(ve=>ve.segment===$))f.push({p:T(L.from),q:T(L.to),n:re,top:L.base+L.height-.17,base:L.base,stemAt:$===0?.36:void 0})}const G=Pt.doorWidth/2;ze(n.painted,c,-2.5/2,Pt.wallWidth/2,-.09,.09,0,Pt.wallHeight+Pt.rise);for(const $ of Pt.steps){ze(n.painted,c,-$.width/2,$.width/2,$.front,$.back,0,$.top-.02);for(let H=0;H<6;H++){const ce=$.width*(H/6-.5);ze(n.terra,c,ce,ce+$.width/6-.004,$.front,$.back-.004,$.top-.02,$.top)}}for(let $=0;$<9;$++){const H=G*(2*$/9-1);ze(n.timberDark,c,H,H+2*G/9-.003,-.115,-.086,Pt.rise,Pt.rise+Pt.doorHeight)}for(const $ of[-G-Pt.frame.width,G])ze(n.painted,c,$,$+Pt.frame.width,-.15,.1,0,2.36);ze(n.painted,c,-.55,.55,-.19,.14,2.35,2.425),ze(n.ironB,c,.21,.27,-.165,-.11,1.31,1.37);const Z=i1.walls.find($=>$.id==="cervantes-north-garden-wall-west"),[F,O]=Z.points,B=st(O,[F[0]-O[0],F[1]-O[1]]),fe=Math.hypot(F[0]-O[0],F[1]-O[1]);ze(n.painted,B,0,fe,-.11,.11,0,Z.height+Ee),ze(n.painted,B,0,fe,-.14,.14,Z.height+Ee,Z.height+Ee+.065);for(const $ of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])f.push({p:ae(B,$,-.13),q:ae(B,$+2.12,-.13),n:[-B.cx,-B.cz],top:2.75,base:1.25});for(const $ of[-.535,-.175])ze(n.ironB,Je,-1.015,-.665,$-.175,$+.175,0,.004),ze(o,Je,-1.004,-.676,$-.164,$+.164,.004,.006);c0.forEach(($,H)=>{const ce=Ee*(H+1)/c0.length;ze(n.painted,Je,$,c0[H+1]??ut,.02,.78,0,ce-.005),ze(o,Je,$-.016,$+.095,.01,.78,ce-.043,ce+.004)})}Kr(n,e,t,i,f);const le=Qe,me=6.05;ze(n.stucco,le,Mt,lt,-We-.3,-We,0,me),ze(n.stucco,le,Mt,lt,We,We+.3,0,me),ze(n.painted,le,Mt,lt,-We,We,Tt,Tt+.25),ze(n.stucco,le,Mt,lt,-We-.3,We+.3,me-.2,me),n.soffit.horizontal(Gt(le,Mt,lt,-We,We),Tt,!1),b.push(y0(le,Mt-.3,We+.3,0,me,We-.1,Ee+1.48,.3)),b.push(y0(le,lt-.3,We+.3,0,me,1.1,Ee+1.73,.3));{const[P,j]=ae(le,3.4,0);a1(n,le,3.4,Tt),a.push({x:P,y:Tt-.39,z:j}),r.push({x:P,y:Tt-.39,z:j,hanging:!0});const te=ae(le,Mt-.3,-We-.3),Q=ae(le,Mt-.3,We+.3),R=Q[0]-te[0],W=Q[1]-te[1],J=Math.hypot(R,W),ie=[R/J,W/J];wo(n,{p:te,d:ie,n:[ie[1],-ie[0]],len:J,H:me});const S=ae(le,1.68,We-.01);i.push({x:S[0],y:Ee+1.74,z:S[1],nx:-le.cx,nz:-le.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const k of[-1,1]){const q=(I,A,G,Z,F,O,B)=>ze(I,le,A,G,k*We-Math.max(k*Z,k*F),k*We-Math.min(k*Z,k*F),Ee+O,Ee+B);q(n.painted,Mt,7.1,0,.045,0,.14),q(n.timberDark,2.24,3.96,0,.084,0,2.3),q(n.painted,2.18,4.02,0,.26,0,.095),q(n.terra,2.23,3.97,.08,.24,.095,.11);for(const I of[2.33,3.11]){q(n.timber,I,I+.76,.084,.11,.11,2.22);for(const[A,G]of[[.2,.86],[.97,2.13]])q(n.timberDark,I+.08,I+.68,.11,.132,A,G),q(n.timber,I+.11,I+.65,.132,.145,A+.035,G-.035)}for(const I of[3.02,3.16])q(n.ironB,I,I+.034,.11,.19,.92,.98);q(n.timberDark,5.13,5.91,0,.035,1,2.08);for(let I=0;I<18;I++)q(n.timber,5.16,5.88,.035,.056,1.04+.055*I,1.08+.055*I);q(n.terra,5.08,5.96,0,.13,.96,1)}}{const P=At.find(I=>I.id==="miguel-inner"),j=P.pts[P.pts.length-2],te=P.pts[P.pts.length-1],Q=st(j,[te[0]-j[0],te[1]-j[1]]),R=Math.hypot(te[0]-j[0],te[1]-j[1]);b.push(y0(Q,R-.6,2.6,0,3.6,.85,Ee+2,.35));for(const I of[-1,1]){const A=(F,O,B,fe,$,H,ce)=>ze(F,Oe,O,B,I>0?fe:-$,I>0?$:-fe,Ee+H,Ee+ce);A(n.painted,-.36,xt-.94,1.27,1.55,0,3.4),A(n.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const F of[1.14,1.85]){for(const[O,B]of[[.12,.84],[.95,2.15]])A(n.timber,F,F+.65,1.18,1.2,O,B);A(n.ironB,F+.53,F+.58,1.13,1.19,.89,.95)}A(n.painted,1.03,2.63,1.03,1.265,0,.08);const G=ae(Oe,xt-1,I*.54),Z=ae(Oe,xt-1,I*1.7);f.push({p:G,q:Z,n:[-Oe.ax,-Oe.az],top:3.28,base:2.48})}n.soffit.horizontal(Gt(Oe,-.35,xt,-1.27,1.27),Tt,!1),ze(n.painted,Oe,-.35,xt,-1.4,1.4,Tt,Tt+.24);for(const I of[2.55,7.35])a1(n,Oe,I,Tt);for(const I of[-1,1]){const A=1.27*I,G=Math.min(A,A-I*.05),Z=Math.max(A,A-I*.05);ze(n.timberDark,Oe,6.35,7.26,G,Z,Ee,Ee+2.14);for(let F=0;F<3;F++)ze(n.timber,Oe,6.43,7.18,G-.02,Z+.02,Ee+.16+F*.63,Ee+.71+F*.63)}b.push(y0(Oe,xt-1.18,1.55,0,4,1.05,Ee+1.68,.24));const W=ae(Q,R-.6,2.6),J=ae(Q,R-.6,-2.6),ie=J[0]-W[0],S=J[1]-W[1],k=Math.hypot(ie,S),q=[ie/k,S/k];wo(n,{p:W,d:q,n:[q[1],-q[0]],len:k,H:3.6})}const Se=(P,j)=>{const[te,Q]=Ue(Je,P,j);return te>-.95&&te<4.3&&Q<0},Ae=(P,j)=>yn(v,P,j),qe=(P,j)=>mt(ct[1],P,j,.35)||mt(ct[2],P,j,.35)||mt(ct[3],P,j,.35)||mt(ct[0],P,j,.1);for(const P of At){let j=0;for(let te=0;te+1<P.pts.length;te++){const Q=P.pts[te],R=P.pts[te+1],W=Math.hypot(R[0]-Q[0],R[1]-Q[1]),J=[(R[0]-Q[0])/W,(R[1]-Q[1])/W];for(const ie of[-1,1]){const S=[-J[1]*ie,J[0]*ie],k=.3;let q=null,I=null;const A=Z=>{if(q===null)return;const F=q,O=Z,B=Q[0]+J[0]*((F+O)/2)+S[0]*(P.hw+.06),fe=Q[1]+J[1]*((F+O)/2)+S[1]*(P.hw+.06),$=es(B,fe);if(P.id==="cervantes"&&ie>0&&(te===2||te===1&&F>W-1.3)){q=null;return}if(P.id==="cervantes"&&te===2){const H=(ne,oe,re)=>[Q[0]+J[0]*ne+S[0]*oe,re,Q[1]+J[1]*ne+S[1]*oe],ce=[F,...F<ut&&O>ut?[ut]:[],O];for(let ne=1;ne<ce.length;ne++){const oe=ce[ne-1],re=ce[ne],ke=.18+Ee*Math.min(1,oe/ut),xe=.18+Ee*Math.min(1,re/ut),T=ie>0?.75:.87,L=1.62-T;n.painted.quad(H(oe,T,ke),H(oe,L,ke),H(re,L,xe),H(re,T,xe)),n.painted.quad(H(oe,T,0),H(oe,T,ke),H(re,T,xe),H(re,T,0)),n.painted.quad(H(re,L,0),H(re,L,xe),H(oe,L,ke),H(oe,L,0))}q=null;return}n.painted.obox(B,fe,J[0],J[1],O-F,.12,0,$+.2),q=null},G=Z=>{if(I===null)return;const F=I,O=Z;if(O-F>.5){const B=P.front+.13,fe=Q[0]+J[0]*((F+O)/2)+S[0]*B,$=Q[1]+J[1]*((F+O)/2)+S[1]*B,H=P.id==="cervantes"&&u1(fe,$)?f1([n.stucco.idx,n.painted.idx]):void 0,ce=1.85;n.stucco.obox(fe,$,J[0],J[1],O-F,.26,-.02,ce),n.painted.obox(fe,$,J[0],J[1],O-F+.02,.32,ce,ce+.06),n.painted.obox(fe,$,J[0],J[1],O-F,.2,ce+.06,ce+.12),H==null||H();const ne=[Q[0]+J[0]*F+S[0]*P.front,Q[1]+J[1]*F+S[1]*P.front],oe=[Q[0]+J[0]*O+S[0]*P.front,Q[1]+J[1]*O+S[1]*P.front];f.push({p:ne,q:oe,n:[-S[0],-S[1]],top:ce+.1})}I=null};for(let Z=0;Z<W;Z+=k){const F=Z+k/2,O=Q[0]+J[0]*F+S[0]*(P.hw+.06),B=Q[1]+J[1]*F+S[1]*(P.hw+.06);let fe=!Ae(O,B)&&!qe(O,B);for(const tt of At)tt!==P&&l0(tt,O,B).d<tt.hw+.1&&(fe=!1);for(const tt of ct)mt(tt,O,B,.05)&&(fe=!1);O>Pe.x0&&O<Pe.x1&&B>Pe.z0&&B<Pe.z1&&(fe=!1);const $=P.id==="pool-link"||P.id==="elena-north"&&F<Kn+8.8,H=P.id==="cervantes"&&ie>0&&Math.abs(Ue(c,O,B)[0])<.72,ce=P===Qn||P===_1&&(te>0||F>29.6||F<(ie>0?18.6:10)),ne=P.id==="cervantes"&&ie<0&&Se(O,B);(H||$||ce||ne)&&(fe=!1);const oe=P.id==="cervantes"&&u1(O,B);fe&&!oe&&q===null&&(q=Z),(!fe||oe)&&A(Z);const re=Q[0]+J[0]*F+S[0]*(P.front+.15),ke=Q[1]+J[1]*F+S[1]*(P.front+.15);let xe=!Ae(re,ke)&&!qe(re,ke)&&!M1(re,ke,.3);for(const tt of At)tt!==P&&l0(tt,re,ke).d<tt.front+.05&&(xe=!1);Math.hypot(re+145.08,ke-52.69)<3.3&&(xe=!1),(ce||ne||$||P.id==="elena-north"&&ie>0&&F>33||P.id==="cervantes"&&ie>0&&j+F>12.5)&&(xe=!1),xe&&I===null&&(I=Z),xe||G(Z);const T=(P.hw+.15+P.front)/2,L=Q[0]+J[0]*F+S[0]*T,ve=Q[1]+J[1]*F+S[1]*T,[pe,De]=Ue(Je,L,ve);!(pe>-.8&&pe<4.2&&De<-.7&&De>-3)&&fe&&!Ae(L,ve)&&!M1(L,ve,.1)&&Math.round(F/k)%2===0&&l.push({x:L,z:ve,nx:S[0],nz:S[1],width:P.front-P.hw-.2,lane:P.id,s:j+F})}A(W),G(W)}j+=W}}n.painted.obox((Pe.x0+Pe.x1)/2,Pe.z1+.1,1,0,Pe.x1-Pe.x0,.2,0,.5);const we=(P,j,te=!0,Q="")=>{if(!P.vertexCount)return;const R=new _e(P.build(),j);R.castShadow=te,R.receiveShadow=!0,R.name=Q,t.add(R)};we(s,Un(),!0,"eva-whitewash"),we(n.stucco,e.stucco,!0,"stucco"),we(n.painted,e.painted,!0,"painted"),we(n.glass,e.glass,!1,"glass"),we(n.timber,e.timber,!0,"timber"),we(n.timberDark,e.timberDark,!0,"timberDark"),we(n.ironG,e.ironGreen,!0,"ironG"),we(n.ironB,e.ironBlack,!0,"ironB"),we(n.terra,e.terracotta,!0,"terra"),we(n.eaveClay,e.pot,!0,"eave-course"),we(n.roof,e.roof,!0,"roof"),we(n.soffit,e.painted,!1,"soffit"),we(n.lantern,e.lanternPane,!1,"lantern"),we(n.pane,e.lanternPane,!1,"lantern-panes");{const P=new l1(.032,12,8);for(const j of a){const te=new _e(P,e.bulb);te.position.set(j.x,j.y,j.z),te.scale.set(1,1.35,1),t.add(te)}}if(P0.length){const P=new _e(q0(P0),e.ironBlack);P.castShadow=!0,P.receiveShadow=!0,P.name="lantern-iron",t.add(P)}if($0.length){const P=new _e(q0($0),e.terracotta);P.castShadow=!0,P.receiveShadow=!0,P.name="tile-mouths",t.add(P)}we(o,e.junctionStone,!0,"elena-inserts"),we(n.ceramic,e.ceramicBlue,!1,"ceramic"),we(n.awning,e.awning,!0,"awnings"),we(n.shutterG,e.timberGreen,!0,"shutters-green"),we(n.coir,e.coir,!1,"doormats"),we(n.hose,e.hose,!0,"hose"),we(n.rubber,e.rubber,!1,"rubber");for(const[P,j]of b.entries()){const te=new _e(j,P<2?e.painted:e.stucco);te.castShadow=!0,te.receiveShadow=!0,t.add(te)}{const[P,j]=ae(Ve,gt/2,0),[te,Q]=ae(Qe,lt/2,0),R=J=>Math.min(Math.hypot(J[0]-P,J[1]-j),Math.hypot(J[0]-te,J[1]-Q)),W=ko.slice().sort((J,ie)=>R(J)-R(ie)).slice(0,24);Me.uStains.value.forEach((J,ie)=>W[ie]?J.set(W[ie][0],W[ie][1],W[ie][2],W[ie][3]):J.set(0,0,0,0))}return{group:t,masses:v,lanterns:r,climbers:f,beds:l,signs:i,bulbs:a}}function fi(){return{stucco:ln(),stuccoWarm:ln(new ye(1,.97,.92),"stuccoWarm"),painted:zr(),glass:Er(),timber:fo(new ye(.3,.15,.07),"timber"),timberDark:fo(new ye(.16,.085,.045),"timberDark"),timberBench:fo(new ye(.11,.07,.045),"timberBench"),ironGreen:b1(new ye(.035,.085,.055),"ironGreen"),ironBlack:b1(new ye(.018,.018,.02),"ironBlack"),terracotta:Dr(),rubber:Tr(),roof:Cr(),leaves:Qo("leaves",.72),bracts:Qo("bracts",.6),fronds:Qo("fronds",.5),bark:un(),palmBark:un(new ye(.24,.19,.13),"palmbark"),pot:qr(),ceramicBlue:Eo(null,new ye(.55,.62,.78),"ceramicBlue"),ceramicWhite:Eo(null,new ye(.8,.8,.76),"ceramicWhite"),coping:Rr(),steel:_r(),poolTile:Lr(),awning:Ar(),lantern:fn(7),lanternPane:jr(),bulb:fn(55),foliageCore:Ir(),brass:Gr(),lawnLime:Le({key:"elena-rim",surface:`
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
}`}),lawn:Le({key:"elena-turf",uniforms:{uPoolPlan:{value:Xn()}},surface:`
${Yn}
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
}`}),cushion:b0(new ye(.72,.68,.6),"cushion"),lounger:b0(new ye(.75,.74,.72),"loungerframe"),lifeRing:b0(new ye(.75,.12,.06),"lifering"),lifeRingWhite:b0(new ye(.8,.8,.78),"liferingw"),soil:b0(new ye(.12,.08,.05),"soil"),timberGreen:fo(new ye(.035,.11,.06),"timberGreen"),coir:Nr(),hose:b0(new ye(.03,.22,.06),"hose"),soilMound:Wr()}}function hi(e,o,t){const{water:s,id:n}=o,a=new Ge,r=new Ge,f=new Ge;f.horizontal(s,br);const l=s.map(([i,h],u)=>{const[v,d]=s[(u+s.length-1)%s.length],[p,m]=s[(u+1)%s.length],x=Math.hypot(m-d,p-v);return(w,g)=>[i+(m-d)*w/x,g,h-(p-v)*w/x]});let c=0;for(let i=0;i<s.length;i++){const h=(i+1)%s.length,u=l[i],v=l[h],d=c+Math.hypot(s[i][0]-s[h][0],s[i][1]-s[h][1]);r.quadUV(u(0,-.4),v(0,-.4),v(0,0),u(0,0),[c,-.4],[d,-.4],[d,0],[c,0]);const p=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let m=1;m<p.length;m++){const x=p[m-1],w=p[m];a.quadUV(u(...x),v(...x),v(...w),u(...w),[c,0],[d,0],[d,.03],[c,.03])}c=d}for(const[i,h,u]of[[r,t.poolTile,"mosaic"],[a,t.coping,"coping"],[f,Fr(o),"water"]]){const v=new _e(i.build(),h);v.name=n+"-"+u,v.receiveShadow=!0,v.castShadow=u==="coping",e.add(v)}}function di(e,o){const t=new Rt;t.name="pool-gardens";const s=[];for(const u of o)hi(t,u,e);const n=[],a=(u,v=.022)=>{const d=new Rs(u.map(p=>new X(...p)));n.push(new Gs(d,u.length*7,v,10,!1))},r=(u,v)=>{n.push(new Ct(.055,.07,.028,16).translate(u,.014,v))};function f(u,v,d){const[p,m]=d,x=v[0]-u[0],w=v[1]-u[1],g=Math.hypot(x,w);for(const y of[-1,1]){const[M,b]=y<0?u:v,z=p+x*y/2,D=m+w*y/2;r(M,b),a([[M,0,b],[M,.59,b],[(M+z)/2,.79,(b+D)/2],[z,.56,D],[z,-.96,D]]),s.push({x:M,z:b,r:.09})}for(const y of[-.12,-.44,-.76])n.push(new O0(g,.028,.1).rotateY(-Math.atan2(w,x)).translate(p,y,m))}for(const u of o)for(const v of u.ladders??[])f(...v);for(const{steps:u}of o){if(!u)continue;const{start:[v,d],forward:[p,m]}=u;for(const x of[-.35,.35]){const w=(y,M)=>[v+y*p-x*m,M,d+y*m+x*p],g=w(-.35,0);r(g[0],g[2]),a([g,w(-.35,.68),w(-.21,.86),w(.12,.8),w(.95,.39),w(1.11,.21),w(1.11,-.74)]),s.push({x:g[0],z:g[2],r:.08})}}for(const[u,v]of o.flatMap(d=>d.showers??[]))r(u,v),a([[u,0,v],[u,1.8,v],[u-.03,1.99,v],[u-.19,2.13,v],[u-.33,2.13,v],[u-.36,2.09,v]],.024),n.push(new Ct(.031,.068,.046,20).translate(u-.36,2.07,v)),n.push(new Ct(.027,.03,.07,16).rotateZ(Math.PI/2).translate(u-.041,1.04,v)),s.push({x:u,z:v,r:.07});const l=[],c=[];for(const[u,v]of o.flatMap(d=>d.covers??[]))l.push(new Ct(.14,.14,.008,48).translate(u,.004,v)),c.push(new Ct(.012,.012,.003,12).translate(u+.08,.009,v));for(const[u,v]of o.flatMap(d=>d.drains??[])){const d=new Ge;d.box(u-.19,0,v-.19,u+.19,.006,v+.19),l.push(d.build()),c.push(new Ct(.15,.15,.006,48).translate(u,.009,v));for(const p of[.054,.079,.104,.129])n.push(new so(p,.004,6,48).rotateX(Math.PI/2).translate(u,.013,v));for(let p=0;p<4;p++)n.push(new O0(.27,.005,.008).rotateY(p*Math.PI/4).translate(u,.014,v));n.push(new Ct(.042,.042,.01,24).translate(u,.015,v))}for(const[u,v]of[[l,e.coping],[c,e.ironBlack]]){if(!u.length)continue;const d=new _e(q0(u),v);d.receiveShadow=!0,t.add(d)}const i=[],h=[];for(const{centre:u,rings:v}of o)for(const[d,p]of v??[]){const m=Math.atan2(u[0]-d,u[1]-p);r(d,p),n.push(new Ct(.025,.031,1.23,12).translate(d,.615,p));const x=w=>w.translate(0,0,.104).rotateY(m).translate(d,.92,p);n.push(new O0(.042,.04,.21).rotateY(m).translate(d+.08*Math.sin(m),1.135,p+.08*Math.cos(m))),i.push(x(new so(.287,.064,14,56)));for(let w=0;w<4;w++)h.push(x(new so(.287,.066,14,6,.32).rotateZ(w*Math.PI/2-.16))),h.push(x(new so(.351,.006,6,16,Math.PI/2).rotateZ(w*Math.PI/2)));s.push({x:d,z:p,r:.13})}for(const[u,v]of[[n,e.steel],[i,e.lifeRing],[h,e.lifeRingWhite]]){if(!u.length)continue;const d=new _e(q0(u),v);d.castShadow=d.receiveShadow=!0,t.add(d)}return{group:t,obstacles:s}}function pi(e){const{group:o,obstacles:t}=di(e,[Lo,jo]),s=new Ge,n=new Ge;s.box(-.55,0,-.45,.55,.51,.45),s.box(-.575,.51,-.475,.575,.57,.475);for(const a of[-1,1]){const r=a*.265;n.box(r-.235,.048,.45,r+.235,.477,.454);for(let f=0;f<10;f++)s.box(r-.228,.062+.04*f,.454,r+.228,.09+.04*f,.472);n.box(r-.02,.38,.471,r+.02,.42,.485)}for(const[a,r]of[[s,e.painted],[n,e.ironBlack]]){const f=new _e(a.build(),r);f.position.set(-171.28,0,19.6),f.rotation.y=40.1*Math.PI/180,f.castShadow=f.receiveShadow=!0,o.add(f)}return t.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:t}}function vi(e,o){const s=Math.max(96,Math.round(512/o*.22)),n=document.createElement("canvas");n.width=512,n.height=s;const a=n.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,s);const r=Math.max(1,Math.round(o/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let l=1;l<r;l++)a.beginPath(),a.moveTo(l/r*512,0),a.lineTo(l/r*512,s),a.stroke();if(a.strokeStyle="#1d3f8f",a.lineWidth=s*.06,a.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(e,512/2,s*.54,512*.86),e==="CALLE ELENA 18 36"){a.clearRect(0,0,512,s);let l=0;for(const c of e.split(" ")){const i=c.length*34;a.fillStyle="#14181e",a.fillRect(l,15,i,66),a.fillStyle="#faf9ed",a.font="bold 44px Georgia, serif",a.fillText(c,l+i/2,50,i-6),l+=i+12}}if(e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const l=e.includes("MIGUEL"),c=512/e.length;a.clearRect(0,0,512,s),a.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...e].forEach((i,h)=>{i!==" "&&(a.fillStyle=l?"#181923":"#fffced",a.fillRect(h*c+1,0,c-2,s),a.fillStyle=l?"#fffced":"#171827",a.fillText(i,(h+.5)*c,s*.54,c-5))})}const f=new A1(n);return f.colorSpace=An,f.anisotropy=4,f}function xo(e,o=18){return new Rn(e.map(([t,s])=>new et(t,s)),o)}function mi(e,o){const t=new Rt;t.name="props";const s=[],n=[];for(const i of o.signs){const h=i.text.length<=3?.18:.22,u=new Is(i.w,h),v=Eo(vi(i.text,i.w),new ye(.8,.8,.76),"sign-"+i.text.replace(/\s/g,"")),d=new _e(u,v);d.position.set(i.x+i.nx*.012,i.y,i.z+i.nz*.012),d.lookAt(i.x+i.nx,i.y,i.z+i.nz),t.add(d)}const a=xo([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),r=xo([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),f=xo([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),l=xo([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),c=(i,h,u,v,d="none",p=!1)=>{const m=new _e(p?f:v?a:r,p?e.ceramicBlue:e.pot);m.position.set(i,h+.03,u);const x=new _e(l,e.pot);x.position.set(i,h,u),x.scale.setScalar(v?1:.7),x.receiveShadow=!0,t.add(x),m.rotation.y=i*3.1,m.castShadow=!0,m.receiveShadow=!0,t.add(m);const w=v?.5:p?.55:.31;s.push({x:i,y:h+w+(v?.45:.26),z:u,r:v?.48:.28,n:v?520:180,flower:d}),n.push({x:i,z:u,r:v?.38:.25})};for(const i of[-1,1]){const[h,u]=ae(Ve,8.25,i);c(h,Te,u,!0)}for(const[i,h]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[u,v]=ae(Ve,i,h);c(u,Te,v,!1);for(let d=0;d<3;d++){const[p,m]=ae(Ve,i+.24*d,h);s.push({x:p,y:Te+.81+d*.23+(h>0?.12:0),z:m,r:.34+.03*d,n:235})}}for(const[i,h,u]of[[1.78,-We+.35,!0],[1.68,We-.35,!0],[5.6,-We+.3,!1]]){const[v,d]=ae(Qe,i,h);c(v,Ee,d,u,"none",!u)}for(const i of[-1,1]){const[h,u]=ae(Oe,xt-1.72,i*.86);c(h,Ee,u,!1,"red")}for(const[i,h]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])c(i,0,h,!1,"red");{const i=new Ge,[h,u]=ae(Qe,5.75,We-.28),v=Qe.ax,d=Qe.az;for(let m=-2;m<=2;m++)i.obox(h+Qe.cx*m*.082,u+Qe.cz*m*.082,v,d,1.5,.074,.42,.46);for(const m of[.55,.67,.79])i.obox(h+Qe.cx*.17,u+Qe.cz*.17,v,d,1.5,.045,m,m+.105);for(const m of[-.65,.65])i.obox(h+v*m,u+d*m,v,d,.06,.4,0,.42),i.obox(h+v*m+Qe.cx*.17,u+d*m+Qe.cz*.17,v,d,.05,.05,.42,.9);const p=new _e(i.build().translate(0,Ee,0),e.timberBench);p.castShadow=!0,p.receiveShadow=!0,t.add(p),n.push({x:h+v*.5,z:u+d*.5,r:.35},{x:h-v*.5,z:u-d*.5,r:.35})}return{group:t,balls:s,obstacles:n}}const gi=`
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
}`,wi=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function xi(e){const o=new Rt;o.name="motes";const t=[];for(const n of e){const a=new Float32Array(n.n*3),r=new Float32Array(n.n*4);for(let d=0;d<n.n;d++)r[d*4]=Math.random(),r[d*4+1]=Math.random(),r[d*4+2]=Math.random(),r[d*4+3]=Math.random();const f=new jt;f.setAttribute("position",new U1(a,3)),f.setAttribute("aSeed",new U1(r,4));const l=n.a1-n.a0,c=n.c1-n.c0,i=new C1({vertexShader:gi,fragmentShader:wi,uniforms:{uTime:Me.uTime,uSunColor:Me.uSunColor,tShadow:{value:null},uShadowMat:{value:new _t},uBoxMin:{value:new X(0,n.y0,0)},uBoxSize:{value:new X(l,n.y1-n.y0,c)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:_s,depthWrite:!1,transparent:!0}),h=new Fs(f,i);h.frustumCulled=!1;const[u,v]=ae(n.f,n.a0,n.c0);h.matrixAutoUpdate=!1,h.matrix.makeBasis(new X(n.f.ax,0,n.f.az),new X(0,1,0),new X(n.f.cx,0,n.f.cz)),h.matrix.setPosition(u,0,v),h.renderOrder=20,o.add(h),t.push(i)}return{group:o,bind:(n,a)=>{const r=n.shadow.map;for(const f of t)f.uniforms.tShadow.value=r?r.texture:null,f.uniforms.uShadowMat.value.copy(n.shadow.matrix),f.uniforms.uPx.value=a,f.uniforms.uBias.value=Math.abs(n.shadow.bias)*1.5+3e-4,f.visible=!!r}}}async function bi(e,o,t){const s=new Rt;s.name="world";const n=fi(),a=()=>new Promise(C=>setTimeout(C,0));o(.05,"Laying the terracotta");const r=Pr(Yr([dn])),f=new _e(or(),r);f.position.set(-160,0,50),f.receiveShadow=!0,f.name="ground",s.add(f);{const C=new jt,_=[[1,gt,-Ce,.12],[bt.level.rampLength,gt,.12,Ce],[gt,Ke.a1,-Ke.hw,Ke.hw],[it.a0,it.a1+.3,-1.7,it.hw]],ee=[],le=[];for(const[Ae,qe,we,P]of _){const j=ee.length/3;for(const[te,Q]of[[Ae,we],[qe,we],[qe,P],[Ae,P]]){const[R,W]=ae(Ve,te,Q);ee.push(R,Te,W)}le.push(j,j+2,j+1,j,j+3,j+2)}if(C.setAttribute("position",new Ye(ee,3)),C.setAttribute("normal",new Ye(ee.map((Ae,qe)=>qe%3===1?1:0),3)),C.setAttribute("uv",new Ye(new Array(ee.length/3*2).fill(0),2)),C.setIndex(le),C.computeVertexNormals(),C.getAttribute("normal").getY(0)<0){for(let Ae=0;Ae<le.length;Ae+=3)[le[Ae+1],le[Ae+2]]=[le[Ae+2],le[Ae+1]];C.setIndex(le),C.computeVertexNormals()}const Se=new _e(C,r);Se.receiveShadow=!0,s.add(Se)}await a();const l=new Ge,c=(C,_,ee,le,me,Se,Ae=Se)=>{const qe=(we,P,j)=>{const[te,Q]=ae(C,we,P);return[te,j,Q]};l.quad(qe(_,le,Se),qe(_,me,Se),qe(ee,me,Ae),qe(ee,le,Ae))},i=-1.075;c(Je,0,ut,i,.02,0,Ee);const[h,u]=ae(Je,0,i),[v,d]=ae(Je,ut,i),p=[-Je.cx,0,-Je.cz];l.tri(l.vertex([h,0,u],p,0,0),l.vertex([v,Ee,d],p,ut,Ee),l.vertex([v,0,d],p,ut,0)),c0.forEach((C,_)=>c(Je,C,c0[_+1]??ut,.02,.77,Ee*(_+1)/c0.length)),s.add(Br(n,r)),s.add(ar(n)),s.add(tr(n,r)),s.add(cr(n,t.foliageDensity)),c(Je,ut,_n,-1.12,1.12,Ee);const m=(C,_=!1)=>{const ee=Ae=>Ue(Je,...ae(Qe,Ae,C))[1],le=_?lt:(-1.12-ee(0))/(ee(1)-ee(0)),[me,Se]=ae(Qe,le,C);return[me,Ee+(_?.001:0),Se]};l.quad(m(-We),m(We),m(We,!0),m(-We,!0)),c(Vt,0,Fe.end,-.64,Fe.across[0],0,.5),Fe.risers.forEach((C,_)=>c(Vt,C,Fe.risers[_+1]??Fe.end,Fe.across[0],Fe.across[1],.5*(_+1)/Fe.risers.length));const x=At.find(C=>C.id==="miguel-inner");for(let C=1;C<x.pts.length;C++){const[_,ee]=x.pts[C-1],[le,me]=x.pts[C],Se=st([_,ee],[le-_,me-ee]);c(Se,-.07,Math.hypot(le-_,me-ee)+.07,-1.15,1.15,Ee+5e-4*C)}const w=(C,_)=>{const[ee,le]=ae(Oe,-.35,C);if(_)return[ee,Ee+.002,le];const Se=(-1.5-Ue(rt,ee,le)[1])/(Oe.ax*rt.cx+Oe.az*rt.cz);return[ee+Oe.ax*Se,Ee,le+Oe.az*Se]};l.quad(w(-1.27,!0),w(1.27,!0),w(1.27,!1),w(-1.27,!1)),Zn.draw(l);const g=new _e(l.build(),r);g.receiveShadow=!0,g.name="cervantes-upper-lane",s.add(g),o(.2,"Raising the walls");const y=ui(n);y.signs.push(...la),s.add(y.group),s.add(Or(n,t.foliageDensity)),await a(),o(.45,"Filling the pools");const M=pi(n);s.add(M.group);const b=mi(n,y);s.add(b.group),await a();const z=[...M.obstacles,...b.obstacles],D=(C,_)=>{const[ee,le]=Ue(Ve,C,_);if(ee>=Ke.a1-.34&&ee<=it.a1&&Math.abs(le)<it.hw)return!1;const me=ee>gt-.55?1.15:Ce;let Se=ee>=-1.38&&ee<Ke.a1-.34&&Math.abs(le)<me-.22;if(g1(ee,le,.22)&&(Se=!0),ee>=0&&ee<Ke.a1&&Math.abs(le)<Ce&&!Se)return!1;for(const ie of At){const S=l0(ie,C,_);S.d<=ie.hw-.05&&S.s>=ie.walk[0]&&S.s<=ie.walk[1]&&(Se=!0)}if(!Se)for(const ie of ct)mt(ie,C,_,-.22)&&(Se=!0);!Se&&C>Pe.x0+.25&&C<Pe.x1&&_>Pe.z0+.25&&_<Pe.z1-.25&&(Se=!0),!Se&&C>-137.65&&C<-119.7&&_>85.8&&_<99.3&&(Se=m1(C,_)||C>-137.58+Math.max(0,_-89.43)*.45&&C<-121&&_>86.3&&_<98);const[Ae,qe]=Ue(oo,C,_);Ae>=-.56&&Ae<h0-.22&&Math.abs(qe)<.31&&(Se=!0);const[we,P]=Ue(Vt,C,_);if(we>=0&&we<Fe.end&&(P<-.6||P>Fe.across[1])&&Math.abs(P)<1.4||we>2.4&&we<3.7&&Math.abs(P)>.61&&Math.abs(P)<1.4||(Se=ea(C,_)||sr(C,_)||X1(C,_)||(aa(C,_)??Se),Qs(C,_)||!Se&&!Ks(C,_))||_>89&&_<101&&C<-134&&C>-140&&(Xt(C,_,S1)||Vs(C,_,S1)<.22))return!1;const[j,te]=Ue(Oe,C,_);if(j>xt-1.39&&j<xt-.78&&Math.abs(te)>.8&&Math.abs(te)<1.8||j>-.78&&j<.1&&Math.abs(te)>.63&&Math.abs(te)<1.9)return!1;const[Q,R]=Ue(nt,C,_);if(Q>-1&&Q<.4&&Math.abs(R)>.51&&Math.abs(R)<3.9)return!1;const[W,J]=Ue(Qe,C,_);if(Math.abs(W-lt+.15)<.36&&Math.abs(J)>.9&&Math.abs(J)<We+.3||W>Mt-.48&&W<Mt+.15&&Math.abs(J)>1.14&&Math.abs(J)<1.94||gr(C,_,.38)||mr(C,_,.38))return!1;for(const ie of z)if(Math.hypot(C-ie.x,_-ie.z)<ie.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const V=ei(n,y,t.foliageDensity,(C,_,ee)=>M1(C,_,ee),b.balls);s.add(V.group);for(const C of V.obstacles)z.push(C);await a();const N=[];for(const C of y.lanterns.filter(_=>_.hanging)){const _=new Ls(16761993,1.3,6.5,2);_.position.set(C.x,C.y-.9,C.z),_.castShadow=!1,s.add(_),N.push(_)}const U=[];{const[C,_]=ae(Ve,gt/2,0);U.push([C,_,Ve.ax,Ve.az,gt/2,Ce,Z0,2.4]);const[ee,le]=ae(Qe,(lt+Mt)/2,0),[me,Se]=ae(Oe,xt/2,0);U.push([me,Se,Oe.ax,Oe.az,xt/2,1.27,Tt,1.5]),U.push([ee,le,Qe.ax,Qe.az,(lt-Mt)/2,We,Tt,2.2])}E0("covered passages",U.length,Me.uCoverA.value.length),U.forEach((C,_)=>{Me.uCoverA.value[_].set(C[0],C[1],C[2],C[3]),Me.uCoverB.value[_].set(C[4],C[5],C[6],C[7])});const Y=U.map(C=>({cx:C[0],cz:C[1],ax:C[2],az:C[3],halfLen:C[4]+1.2,halfWidth:C[5]+.2,height:C[6]+.2,density:.2}));{const C=Ke.a0,_=it.a1,[ee,le]=ae(Ve,(C+_)/2,0);Y.push({cx:ee,cz:le,ax:Ve.ax,az:Ve.az,halfLen:(_-C)/2,halfWidth:Ke.hw+.2,height:3.6,density:.18})}E0("shaft air boxes",Y.length,Xe.air);const ue=(C,_)=>{for(const ee of U){const le=C-ee[0],me=_-ee[1],Se=le*ee[2]+me*ee[3],Ae=-le*ee[3]+me*ee[2];if(Math.abs(Se)<ee[4]&&Math.abs(Ae)<ee[5]+.1)return Math.min(1,(ee[4]-Math.abs(Se))/2)}return 0},se=(C,_)=>{for(const me of dn.mats){const Se=C-me.x,Ae=_-me.z,qe=Math.cos(me.angle),we=Math.sin(me.angle);if(Math.abs(qe*Se+we*Ae)<me.along&&Math.abs(-we*Se+qe*Ae)<me.across)return"pebble"}const[ee,le]=Ue(Ve,C,_);if(g1(ee,le)&&Math.abs(le)>Ce)return"tile";if(ee>0&&ee<1.65&&le>.12&&le<Ce)return"rubber";for(const me of ct)if(mt(me,C,_)&&me.kind===2)return"glaze";if(X1(C,_)&&Ln(C,_)[0]>=.15)return"tile";if(m1(C,_)||_>85&&C>-139)return"deck";for(const me of At)if(l0(me,C,_).d<me.hw&&me.kind===2)return"glaze";return"tile"},de=xi([{f:Ve,a0:.2,a1:gt,c0:-Ce+.05,c1:Ce-.05,y0:Te+.1,y1:Z0-.1,n:1400},{f:Ve,a0:gt,a1:it.a1,c0:-1.7,c1:it.hw,y0:Te+.1,y1:3.3,n:1600}]);s.add(de.group),e.add(s),o(1,"Ready");const he=[...V.emitters,{x:x1[0],z:x1[1],kind:"pool"},{x:w1[0],z:w1[1],kind:"pool"}];return{group:s,mats:n,arch:y,walkable:D,groundY:es,surfaceAt:se,coverAt:ue,airs:Y,lights:N,emitters:he,motes:de}}class yi{constructor(o){K(this,"x",0);K(this,"z",0);K(this,"yaw",0);K(this,"pitch",0);K(this,"eye",1.62);K(this,"y",0);K(this,"vx",0);K(this,"vz",0);K(this,"phase",0);K(this,"crouchT",0);K(this,"yawVel",0);K(this,"dip",0);K(this,"lastGround",0);K(this,"onStep",null);K(this,"speed",0);this.env=o}teleport(o,t,s,n,a){this.x=o,this.z=t,this.yaw=s*Math.PI/180,this.pitch=n*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,t),this.y=a!==void 0?a-this.eye:this.lastGround}update(o,t,s){var g;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(o,.001)*.15;const n=t.crouch?1:0;this.crouchT+=(n-this.crouchT)*Math.min(1,o*8);const a=t.crouch?.75:t.run?2.7:1.4,r=Math.sin(this.yaw),f=-Math.cos(this.yaw),l=Math.cos(this.yaw),c=Math.sin(this.yaw);let i=r*t.move.y+l*t.move.x,h=f*t.move.y+c*t.move.x;const u=Math.hypot(i,h);u>1&&(i/=u,h/=u);const v=i*a,d=h*a,p=u>.01?7:9;this.vx+=(v-this.vx)*Math.min(1,o*p),this.vz+=(d-this.vz)*Math.min(1,o*p);const m=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let y=0;y<m;y++){const M=this.vx*o/m,b=this.vz*o/m,z=this.x+M,D=this.z+b;this.env.walkable(z,D)?(this.x=z,this.z=D):this.env.walkable(z,this.z)?(this.x=z,this.vz*=.5):this.env.walkable(this.x,D)?(this.z=D,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}this.speed=Math.hypot(this.vx,this.vz);const x=this.env.groundY(this.x,this.z);Math.abs(x-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=x,this.y+=(x-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const w=this.phase;this.phase+=this.speed*o*(t.run?2.15:2.6),Math.floor(w/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((g=this.onStep)==null||g.call(this,this.speed))}apply(o,t,s){const n=this.eye-(this.eye-1.05)*this.crouchT,a=t,r=Math.min(1,this.speed/2.7),f=Math.abs(Math.sin(this.phase))*(.022+.03*r)*a*Math.min(1,this.speed/.6),l=Math.sin(this.phase)*.012*a*Math.min(1,this.speed/.6),c=Math.sin(s*1.6)*.004*a,i=Math.cos(this.yaw),h=Math.sin(this.yaw);o.position.set(this.x+i*l,this.y+n+f+c-this.dip*a,this.z+h*l),o.rotation.order="YXZ";const u=js.clamp(-this.yawVel*.012,-.05,.05)*a+Math.sin(this.phase*.5)*.004*a*r;o.rotation.set(this.pitch+Math.sin(s*.9)*.002*a,-this.yaw,u)}}function kn(e,o,t=!1){const s=Math.floor(e.sampleRate*o),n=e.createBuffer(2,s,e.sampleRate);for(let a=0;a<2;a++){const r=n.getChannelData(a);let f=0,l=0,c=0;for(let i=0;i<s;i++){const h=Math.random()*2-1;t?(f=.99765*f+h*.099,l=.963*l+h*.2965,c=.57*c+h*1.0526,r[i]=(f+l+c+h*.1848)*.18):r[i]=h}}return n}function zn(e,o,t){const s=Math.floor(e.sampleRate*o),n=e.createBuffer(2,s,e.sampleRate);for(let a=0;a<2;a++){const r=n.getChannelData(a);for(let f=0;f<s;f++){const l=f/e.sampleRate;r[f]=(Math.random()*2-1)*Math.pow(1-l/o,3)*.5}for(const f of t){const l=Math.floor((f+a*.0031)*e.sampleRate);l<s&&(r[l]+=.6*(1-f/o))}}return n}class Si{constructor(o){K(this,"ctx",null);K(this,"master");K(this,"dry");K(this,"wetIn");K(this,"wetOut");K(this,"passageSend");K(this,"courtSend");K(this,"noise");K(this,"pink");K(this,"cicadas",[]);K(this,"pools");K(this,"poolGain");K(this,"poolPanner");K(this,"outside");K(this,"nextSong",0);K(this,"nextVoice",0);K(this,"birds");K(this,"whistle");K(this,"enabled",!0);this.pools=o.filter(t=>t.kind==="pool"),this.birds=o.filter(t=>t.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const t=new o;this.ctx=t,t.resume(),this.noise=kn(t,3),this.pink=kn(t,6,!0);const s=t.createBiquadFilter();s.type="highpass",s.frequency.value=36;const n=t.createDynamicsCompressor();n.threshold.value=-18,n.ratio.value=3,this.master=t.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,t.currentTime,.18),this.master.connect(s).connect(n).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.outside=t.createGain(),this.outside.connect(this.dry),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const a=t.createConvolver();a.buffer=zn(t,.75,[.009,.018,.027,.041,.055]);const r=t.createConvolver();r.buffer=zn(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(a).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(r).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,t=1){const s=this.ctx.createBufferSource();return s.buffer=o,s.loop=!0,s.playbackRate.value=t,s.loopStart=Math.random()*.5,s.start(0,Math.random()*o.duration),s}panner(o,t,s,n=3,a=1.2){const r=this.ctx.createPanner();return r.panningModel="HRTF",r.distanceModel="inverse",r.refDistance=n,r.rolloffFactor=a,r.positionX.value=o,r.positionY.value=t,r.positionZ.value=s,r}beds(){const o=this.ctx;{const n=this.loop(this.pink,1),a=o.createBiquadFilter();a.type="bandpass",a.frequency.value=1400,a.Q.value=.4;const r=o.createGain();r.gain.value=.016;const f=o.createOscillator();f.frequency.value=.07;const l=o.createGain();l.gain.value=.009,f.connect(l).connect(r.gain),f.start(),n.connect(a).connect(r).connect(this.outside)}for(const[n,a,r]of[[-214,8.3,.67],[-75,11.8,.84]]){const f=o.createBiquadFilter();f.type="lowpass",f.frequency.value=750,f.Q.value=-3;const l=o.createGain();l.gain.value=.037;const c=o.createOscillator();c.frequency.value=1/a;const i=o.createGain();i.gain.value=.022,c.connect(i).connect(l.gain);const h=o.createGain();h.gain.value=420,c.connect(h).connect(f.frequency),c.start(),this.loop(this.pink,r).connect(f).connect(l).connect(this.panner(n,0,250,85,.35)).connect(this.outside)}const t=this.birds,s=[];for(const n of t)s.every(a=>Math.hypot(a.x-n.x,a.z-n.z)>12)&&s.push(n);for(const n of s.slice(0,7)){const a=this.loop(this.noise,1),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=4200+Math.random()*2500,r.Q.value=6;const f=o.createGain();f.gain.value=0;const l=o.createOscillator();l.type="square",l.frequency.value=55+Math.random()*60;const c=o.createGain();c.gain.value=.5,l.connect(c).connect(f.gain),l.start();const i=o.createGain();i.gain.value=0;const h=this.panner(n.x,3.5,n.z,2.5,1.4);a.connect(r).connect(f).connect(i).connect(h),h.connect(this.dry),h.connect(this.wetIn),this.cicadas.push({g:i,p:h,x:n.x,z:n.z})}{const n=this.loop(this.noise,.5),a=o.createBiquadFilter();a.type="bandpass",a.frequency.value=600,a.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const r=o.createOscillator();r.frequency.value=.6;const f=o.createGain();f.gain.value=300,r.connect(f).connect(a.frequency),r.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),n.connect(a).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,t){const s=this.ctx,n=this.nextVoice;this.nextVoice=1-n;const a=this.birds.filter(h=>{const u=Math.hypot(o-h.x,t-h.z);return u>5&&u<17}),r=a[Math.floor(Math.random()*a.length)]??this.birds[0];if(!r){this.nextSong=1/0;return}const f=this.panner(r.x,4.4,r.z,8,.65);f.connect(this.outside);const l=.91+Math.random()*.18;let c=s.currentTime+.04;const i=(h,u,v,d,p)=>{const m=s.createOscillator();m.setPeriodicWave(this.whistle);const x=h*(.9+Math.random()*.2);m.frequency.setValueAtTime(u*l,c),m.frequency.exponentialRampToValueAtTime(v*l,c+x*.32),m.frequency.exponentialRampToValueAtTime(d*l,c+x*.86),m.frequency.exponentialRampToValueAtTime(d*l*.92,c+x);const w=s.createGain();w.gain.setValueAtTime(0,c);const g=p*(2+Math.random()*.5);w.gain.linearRampToValueAtTime(g,c+.012),w.gain.exponentialRampToValueAtTime(g*.65,c+x*.62),w.gain.linearRampToValueAtTime(0,c+x),m.connect(w).connect(f),m.start(c),m.stop(c+x),c+=x+.008+Math.random()*.014};if(!n)i(.19,1740,2310,2100,.021),i(.1,2040,1790,1590,.016),c+=.08+Math.random()*.12,i(.13,1470,1690,2590,.019),Math.random()<.7&&i(.15,2610,2490,1780,.014);else{i(.095,2980,3550,2460,.012),c+=.1;const h=3+Math.floor(Math.random()*4);for(let u=0;u<h;u++){const v=3420-u*95;i(.062,v,v*1.15,v*.75,.012-u*.001)}}this.nextSong=c+2.2+Math.random()*4.8}step(o,t,s){if(!this.ctx||!this.enabled)return;const n=this.ctx,a=n.currentTime,r=n.createBufferSource();r.buffer=this.noise;const f=n.createBiquadFilter(),l=n.createBiquadFilter(),c=n.createGain(),i=(s?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let h=.06;switch(o){case"glaze":f.type="bandpass",f.frequency.value=3200,f.Q.value=1.5,h=.09;break;case"pebble":f.type="bandpass",f.frequency.value=2200,f.Q.value=.6,h=.12;break;case"rubber":f.type="lowpass",f.frequency.value=320,f.Q.value=.7,h=.08;break;case"deck":f.type="bandpass",f.frequency.value=1500,f.Q.value=1,h=.05;break;default:f.type="bandpass",f.frequency.value=2400,f.Q.value=1.1,h=.06}if(l.type="peaking",l.frequency.value=350,l.gain.value=8,c.gain.setValueAtTime(0,a),c.gain.linearRampToValueAtTime(.32*i,a+.004),c.gain.exponentialRampToValueAtTime(.001,a+h),r.playbackRate.value=.94+Math.random()*.12,r.connect(f).connect(l).connect(c),c.connect(this.dry),c.connect(this.wetIn),r.start(a,Math.random()*2,h+.02),o==="pebble")for(let u=1;u<3;u++){const v=n.createBufferSource();v.buffer=this.noise;const d=n.createGain();d.gain.setValueAtTime(0,a+u*.025),d.gain.linearRampToValueAtTime(.12*i,a+u*.025+.003),d.gain.exponentialRampToValueAtTime(.001,a+u*.025+.04),v.connect(f),v.connect(d).connect(this.dry),v.start(a+u*.025,Math.random()*2,.05)}}update(o,t,s,n,a,r){if(!this.ctx)return;const f=this.ctx,l=f.listener,c=f.currentTime;l.positionX&&(l.positionX.setTargetAtTime(o,c,.05),l.positionY.setTargetAtTime(t,c,.05),l.positionZ.setTargetAtTime(s,c,.05),l.forwardX.setTargetAtTime(Math.sin(n),c,.05),l.forwardY.value=0,l.forwardZ.setTargetAtTime(-Math.cos(n),c,.05),l.upX.value=0,l.upY.value=1,l.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*a,c,.3),this.courtSend.gain.setTargetAtTime(.25*(1-a),c,.3),this.cicadas.forEach((u,v)=>{const d=Math.max(0,Math.sin(r*(.09+v*.013)+v*2.1));u.g.gain.setTargetAtTime(.019*d*d*(1-.6*a),c,.5)});let i=1/0,h;for(const u of this.pools){const v=Math.hypot(o-u.x,s-u.z);v<i&&(i=v,h=u)}h&&(this.poolPanner.positionX.value=h.x,this.poolPanner.positionZ.value=h.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-i/14),c,.4),this.outside.gain.setTargetAtTime(1-a*.59,c,.32),this.enabled&&c>=this.nextSong&&this.song(o,s)}}const Mi={x0:-130,x1:34,z0:90,z1:245},bo=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"}],Ne=e=>document.getElementById(e);function L0(e,o){Ne("loader-bar").style.width=Math.round(e*100)+"%",Ne("loader-text").textContent=o}function P1(e){const o=Ne("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",Ne("loader").hidden=!0}const ki=()=>new Promise(e=>requestAnimationFrame(()=>e()));function zi(e,o){if(mt(ct[1],e,o)||mt(ct[2],e,o))return"Calle Elena · covered walkway";if(mt(ct[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>Pe.x0&&e<Pe.x1&&o>Pe.z0&&o<Pe.z1)return"North pool";let t="",s=9;for(const n of At){const a=l0(n,e,o).d;a<s&&(s=a,t=n.name)}return t}async function Pi(){var xe;const e=wa(),o=bo.find(T=>{var L;return T.id===((L=e.cam)==null?void 0:L.toUpperCase())}),t=o?bo[0]:p1[0];o||Oa();{const T=new URLSearchParams(location.search);T.get("el")&&(z0.el=Number(T.get("el"))),T.get("az")&&(z0.az=Number(T.get("az")))}F0&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const s=Ne("view"),n=new tn(e.time?{time:e.time}:{});e.quality?n.value.quality=e.quality:F0&&!localStorage.getItem("villacana-pilot-settings-v2")&&(n.value.quality=tn.defaultQuality(!0)),(e.cam||!e.hud)&&(n.value.flashlight=!1);let a;try{a=new ja(s,()=>n.value)}catch(T){P1("WebGL 2 is required. "+T.message);return}if(!a.caps.webgl2||!a.caps.halfFloat){P1("This browser lacks WebGL 2 with half-float render targets.");return}a.debug=e.debug;const r=a.renderer,f=new T1,l=new Ns(62,16/9,.05,400);f.add(l),L0(.05,"Lighting the sky");const c=new Ha(r);f.add(c.dome);const i=new Ws(16777215,1);i.castShadow=!0,f.add(i,i.target),a.sun=i;const h=new Us(16773596,0,22,.42,.55,1.6);h.position.set(.12,-.18,0),h.target.position.set(0,-.3,-4),l.add(h,h.target);let u=t.shafts??1;a.viewEV=t.ev??0;let v=Z1(n.value.time);const d=()=>{v=Z1(n.value.time),i.color.copy(v.colour),i.intensity=Me.uSunIntensity.value,a.sunColor.copy(v.colour).multiplyScalar(Me.uSunIntensity.value/7),a.shaftGain=(n.value.time==="golden"?3.45:1)*u,a.flare=n.value.time==="midday"?.5:1,Ya(i,v.dir,m0[n.value.quality].shadowSize,o&&Mi),r.shadowMap.needsUpdate=!0,c.refreshEnvironment(f);const T=Math.max(.1,Math.sin(v.sun.elevation*Math.PI/180)),L=Me.uSunIntensity.value*Math.pow(T,.6)*.42*(1+.9*Me.uSkyWarm.value);Me.uGroundBounce.value.setRGB(v.colour.r*.4*L,v.colour.g*.26*L,v.colour.b*.17*L)},p=m0[n.value.quality];a.setQuality(p);const m=()=>Math.min(window.devicePixelRatio||1,2),x=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],w=()=>{const[T,L]=x();a.fit(T,L,e.w?1:m()),l.aspect=T/L,l.fov=T<L?78:62,l.updateProjectionMatrix()};w(),d(),L0(.15,o?"Building the Paseo":"Building Calle Elena"),await ki();const g=o?null:Qa().catch(T=>(console.warn("Miguel banana unavailable",T),null)),y=o?await(await hs(async()=>{const{buildCoast:T}=await import("./index-bL8GS2mJ.js");return{buildCoast:T}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildCoast(f):await bi(f,(T,L)=>L0(.15+.7*T,L),p),M=await g;M&&((xe=y.group.getObjectByName("W1"))==null||xe.add(M)),a.setAirBoxes(y.airs),r.shadowMap.needsUpdate=!0;const b=new yi({walkable:y.walkable,groundY:y.groundY}),z=new Si(y.emitters);z.setEnabled(n.value.sound);const D=o??ga(e.cam),V=(T,L=!0)=>{b.teleport(T.x,T.z,T.yaw,T.pitch,T.y);const ve=T.time??"golden";L&&(a.viewEV=T.ev??0);const pe=T.sunEl??NaN,De=T.sunAz??NaN,Ze=L?T.warm??0:Me.uSkyWarm.value,tt=!(Object.is(r0.el,pe)&&Object.is(r0.az,De))||Ze!==Me.uSkyWarm.value;if(Me.uSkyWarm.value=Ze,L&&(u=T.shafts??1,a.shaftGain=(n.value.time==="golden"?3.45:1)*u,r0.el=pe,r0.az=De),L&&(!e.time&&n.value.time!==ve||tt)){e.time||(n.value.time=ve),d();const ht=document.getElementById("s-time");ht&&(ht.value=ve)}if(a.glareWorld=null,a.glareAmt=0,L&&T.glare){b.apply(l,0,0),l.updateMatrixWorld();const Wt=new X(T.glare[0]*2-1,T.glare[1]*2-1,.5).unproject(l).sub(l.position).normalize();a.glareWorld=l.position.clone().addScaledVector(Wt,11),a.glareAmt=T.glare[2]}const St=Ne("compare");St.src="photos-ref/"+T.photo+".jpg"};V(D??t,!!D),b.apply(l,0,0),L0(.92,"Compiling shaders"),await r.compileAsync(f,l),L0(1,"Ready"),Ne("loader").hidden=!0;let N=e.autostart||!e.hud?"play":"title",Y=!!D&&(!e.hud||e.autostart)&&!e.hud;const ue=new Set,se={move:new et,run:!1,crouch:!1,lookDX:0,lookDY:0};let de=!1,he=!1;const C={id:-1,x:0,y:0,cx:0,cy:0},_={id:-1,x:0,y:0};let ee=!1,le=0,me=0;const Se=.0022,Ae=Ne("hud"),qe=Ne("panel"),we=Ne("title"),P=T=>{const L=Ne("toast");L.textContent=T,L.classList.add("show"),clearTimeout(P.h),P.h=window.setTimeout(()=>L.classList.remove("show"),1800)},j=T=>{N=T,we.hidden=T!=="title",Ae.hidden=T==="title"||!e.hud,qe.hidden=T!=="pause",T!=="play"&&document.pointerLockElement&&document.exitPointerLock()};j(N);const te=()=>{N==="play"&&n.value.sound&&z.start()};window.addEventListener("click",te),window.addEventListener("pointerdown",te),window.addEventListener("touchend",te,{passive:!0});const Q=()=>{if(!(F0||!e.hud))try{const T=s.requestPointerLock();T&&typeof T.catch=="function"&&T.catch(()=>{})}catch{}};Ne("explore").addEventListener("click",()=>{Y=!1,j("play"),Q()});const R=()=>j("pause");Ne("title-gear").addEventListener("click",R),Ne("btn-pause").addEventListener("click",R),Ne("panel-close").addEventListener("click",()=>j(we.hidden||N!=="title"?"play":"title")),Ne("btn-resume").addEventListener("click",()=>{j("play"),Q()}),Ne("btn-restart").addEventListener("click",()=>{V(t),j("play"),Q(),P(o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&N==="play"&&!F0&&j("pause")}),s.addEventListener("click",()=>{N==="play"&&!document.pointerLockElement&&Q()}),window.addEventListener("keydown",T=>{var L,ve;T.repeat||te(),ue.add(T.code),T.code==="Escape"&&(N==="pause"?(j("play"),Q()):N==="play"&&j("pause")),N==="play"&&(T.code==="KeyF"&&!T.shiftKey&&(n.set("flashlight",!n.value.flashlight),P(n.value.flashlight?"Torch on":"Torch off")),T.code==="KeyF"&&T.shiftKey&&((ve=(L=document.documentElement).requestFullscreen)==null||ve.call(L)),T.code==="KeyG"&&(n.set("bounce",!n.value.bounce),P(n.value.bounce?"Bounced light on":"Bounced light off")),T.code==="KeyC"&&(de=!de),T.code==="KeyP"&&O())}),window.addEventListener("keyup",T=>ue.delete(T.code)),window.addEventListener("blur",()=>ue.clear()),document.addEventListener("mousemove",T=>{N==="play"&&(document.pointerLockElement===s?(se.lookDX+=T.movementX*Se,se.lookDY+=T.movementY*Se):ee&&(se.lookDX+=(T.clientX-le)*Se*1.4,se.lookDY+=(T.clientY-me)*Se*1.4,le=T.clientX,me=T.clientY))}),s.addEventListener("mousedown",T=>{ee=!0,le=T.clientX,me=T.clientY}),window.addEventListener("mouseup",()=>ee=!1);const W=Ne("stick"),J=W.querySelector("i");W.addEventListener("touchstart",T=>{const L=T.changedTouches[0],ve=W.getBoundingClientRect();C.id=L.identifier,C.cx=ve.left+ve.width/2,C.cy=ve.top+ve.height/2,C.x=(L.clientX-C.cx)/(ve.width/2),C.y=(L.clientY-C.cy)/(ve.height/2),T.preventDefault()},{passive:!1});const ie=T=>{for(const L of Array.from(T.changedTouches))if(L.identifier===C.id){const ve=W.getBoundingClientRect();let pe=(L.clientX-C.cx)/(ve.width/2),De=(L.clientY-C.cy)/(ve.height/2);const Ze=Math.hypot(pe,De);Ze>1&&(pe/=Ze,De/=Ze),C.x=pe,C.y=De,J.style.transform="translate("+pe*34+"px,"+De*34+"px)"}else L.identifier===_.id&&(se.lookDX+=(L.clientX-_.x)*.0048,se.lookDY+=(L.clientY-_.y)*.0048,_.x=L.clientX,_.y=L.clientY);T.preventDefault()},S=T=>{for(const L of Array.from(T.changedTouches))L.identifier===C.id&&(C.id=-1,C.x=C.y=0,J.style.transform=""),L.identifier===_.id&&(_.id=-1)};s.addEventListener("touchstart",T=>{if(N!=="play")return;const L=T.changedTouches[0];_.id<0&&(_.id=L.identifier,_.x=L.clientX,_.y=L.clientY),T.preventDefault()},{passive:!1}),window.addEventListener("touchmove",ie,{passive:!1}),window.addEventListener("touchend",S),window.addEventListener("touchcancel",S),Ne("btn-crouch").addEventListener("click",()=>de=!de),Ne("btn-run").addEventListener("click",()=>{he=!he,Ne("btn-run").classList.toggle("on",he)}),Ne("btn-torch").addEventListener("click",()=>n.set("flashlight",!n.value.flashlight));const k=[["exposure",T=>(T>=0?"+":"")+T.toFixed(1)+" EV"],["bodycam",T=>Math.round(T*100)+"%"],["motion",T=>Math.round(T*100)+"%"],["sharpness",T=>Math.round(T*100)+"%"]];for(const[T,L]of k){const ve=Ne("s-"+T),pe=Ne("o-"+T);ve.value=String(n.value[T]),pe.textContent=L(Number(ve.value)),ve.addEventListener("input",()=>{n.set(T,Number(ve.value)),pe.textContent=L(Number(ve.value))})}const q=Ne("s-quality"),I=()=>q.querySelectorAll("button").forEach(T=>T.classList.toggle("on",T.dataset.q===n.value.quality));I(),q.querySelectorAll("button").forEach(T=>T.addEventListener("click",()=>{const L=T.dataset.q;n.set("quality",L),a.setQuality(m0[L]),w(),d(),I(),P(m0[L].label)}));const A=Ne("s-time");A.value=n.value.time,A.addEventListener("change",()=>{n.set("time",A.value),d()});const G=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[T,L]of G){const ve=Ne(T);ve.checked=!!n.value[L],ve.addEventListener("change",()=>n.set(L,ve.checked))}n.on((T,L)=>{for(const[ve,pe]of G)pe===L&&(Ne(ve).checked=!!T[pe]);L==="sound"&&(z.setEnabled(T.sound),T.sound&&z.start())});const Z=Ne("photo-views");for(const T of[...p1,...bo]){const L=document.createElement("button");L.innerHTML="<b>"+T.id+"</b>"+T.label,L.title=T.note+" ("+T.photo+")",L.addEventListener("click",()=>{if(bo.includes(T)!==!!o){const ve=new URL(location.href);ve.searchParams.set("cam",T.id),location.assign(ve);return}V(T),j("play"),Q()}),Z.appendChild(L)}const F=Ne("t-compare");F.addEventListener("change",()=>Ne("compare").hidden=!F.checked);const O=()=>{a.render(f,l,{time:performance.now()/1e3,dt:1/60});const T=s.toDataURL("image/jpeg",.92),L=document.createElement("a"),ve=new Date,pe=De=>String(De).padStart(2,"0");L.download="villacana-"+ve.getFullYear()+"-"+pe(ve.getMonth()+1)+"-"+pe(ve.getDate())+"T"+pe(ve.getHours())+"-"+pe(ve.getMinutes())+"-"+pe(ve.getSeconds())+".jpg",L.href=T,L.click(),P("Still saved")};Ne("btn-save").addEventListener("click",O),window.addEventListener("resize",w);let B=performance.now(),fe=0,$=0,H=0,ce=0,ne="",oe=0;const re={camera:l,pipeline:a,scene:f,store:n,world:y,player:b,frames:0,fps:0,openPanel:R,goHero:V};window.__pilot=re;const ke=T=>{const L=Math.min(.1,(T-B)/1e3);B=T;const ve=T/1e3;Me.uTime.value=ve;const pe=n.value;if(Me.uBounce.value+=((pe.bounce?1:0)-Me.uBounce.value)*Math.min(1,L*6),h.intensity=pe.flashlight?14:0,N==="play"&&!Y){const De=Ze=>ue.has(Ze)?1:0;se.move.set(De("KeyD")-De("KeyA")+C.x,De("KeyW")+De("ArrowUp")-De("KeyS")-De("ArrowDown")-C.y),se.lookDX+=(De("ArrowRight")-De("ArrowLeft"))*L*1.8,se.run=ue.has("ShiftLeft")||ue.has("ShiftRight")||he||Math.hypot(C.x,C.y)>.95,se.crouch=de,b.update(L,se,pe.motion)}else N==="title"&&(se.lookDX=Math.sin(ve*.15)*6e-4,se.lookDY=0,se.move.set(0,0),b.update(L,se,pe.motion));if(se.lookDX=0,se.lookDY=0,b.apply(l,Y?0:pe.motion,ve),c.follow(l),z.update(l.position.x,l.position.y,l.position.z,b.yaw,y.coverAt(b.x,b.z),ve),N==="play"&&e.hud){const De=o?"Paseo · provisional":zi(b.x,b.z);De!==ne&&(ne=De,oe=ve,Ne("place").textContent=De),Ne("place").style.opacity=ve-oe<3.5?"1":"0"}y.motes.group.visible=pe.shafts,y.motes.bind(i,a.height/(2*Math.tan(l.fov*Math.PI/360))),a.render(f,l,{time:ve,dt:L}),fe++,ce++,H+=L,H>1&&($=ce/H,ce=0,H=0),re.frames=fe,re.fps=Math.round($),requestAnimationFrame(ke)};b.onStep=T=>z.step(y.surfaceAt(b.x,b.z),T,se.crouch),requestAnimationFrame(ke)}Pi().catch(e=>P1(String(e&&e.message?e.message:e)));export{xi as b};
