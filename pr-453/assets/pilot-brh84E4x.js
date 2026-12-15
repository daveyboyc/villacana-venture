const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-Xyii04ht.js","./asset-BlG5oQ1J.js","./RoundedBoxGeometry-CzSeoD-J.js","./skeleton-DFbt8Vyp.js","./materials-NTNkk5Hq.js","./materials-BZPB6qtN.js","./modulepreload-polyfill-B5Qt9EMX.js","./middle_pool-C6Q_PnY4.js","./junction_lawns-CobQDYWF.js","./index-XNNCAimv.js","./jorge-lane-D8ZK3MQn.js","./pool-levels-YQ--YKpe.js","./index-Cz0BvcEb.js","./smooth-path-DYaB6OCP.js","./paseo-details-C9uvgp3l.js","./catalog-CbQ8mXr4.js"])))=>i.map(i=>d[i]);
var Ca=Object.defineProperty;var Aa=(e,o,t)=>o in e?Ca(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var Q=(e,o,t)=>Aa(e,typeof o!="symbol"?o+"":o,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as V1,a as Fe,g as B0,l as Ga,m as L0,c as Nt,d as n1,n as Qt,e as vo,w as zt,f as w0,G as qa,h as Sn,i as kn,j as Zt,k as It,o as a1,s as Ra,_ as an}from"./middle_pool-C6Q_PnY4.js";import{V as gt,C as ke,b as O,D as Ia,R as Bn,H as Yo,B as Bt,F as Je,O as _a,S as $n,M as _e,c as Hn,W as B1,L as mo,d as st,e as Wt,U as zn,f as Fa,g as La,N as ja,h as Wa,P as Na,i as Ua,j as Va,I as On,k as Ba,l as $a,m as Ha,n as Oa,o as Xo,p as $1,q as H1,r as Ya,s as Xa,t as Kt,G as Et,u as Yn,v as s1,a as Ka,w as z0,x as Za,y as Ja,z as O1,A as Qa,E as Y1,J as Lt,K as j0,Q as Pn,T as uo,X as X1,Y as es,Z as K1,_ as yo,$ as ts,a0 as os,a1 as ns,a2 as r1,a3 as as,a4 as ss,a5 as rs,a6 as is,a7 as cs,a8 as ls,a9 as us}from"./asset-BlG5oQ1J.js";import{c as Gt,a as Ko,d as i1,b as sn,e as s0,l as c1,f as Mo}from"./junction_lawns-CobQDYWF.js";function Lo(e){let o=0;for(let t=0;t<e.length;t++){const a=e[t],n=e[(t+1)%e.length];o+=a[0]*n[1]-n[0]*a[1]}return o/2}function e0(e,o,t){let a=!1;for(let n=0,r=t.length-1;n<t.length;r=n++){const s=t[n][0],u=t[n][1],d=t[r][0],l=t[r][1];u>o!=l>o&&e<(d-s)*(o-u)/(l-u)+s&&(a=!a)}return a}function Z1(e,o,t,a,n,r){const s=n-t,u=r-a,d=s*s+u*u;let l=d>0?((e-t)*s+(o-a)*u)/d:0;return l=Math.max(0,Math.min(1,l)),Math.hypot(e-(t+l*s),o-(a+l*u))}function fs(e,o,t){let a=1/0;for(let n=0;n+1<t.length;n++)a=Math.min(a,Z1(e,o,t[n][0],t[n][1],t[n+1][0],t[n+1][1]));return a}function hs(e){let o=1/0,t=1/0,a=-1/0,n=-1/0;for(const r of e)o=Math.min(o,r[0]),t=Math.min(t,r[1]),a=Math.max(a,r[0]),n=Math.max(n,r[1]);return[o,t,a,n]}function ot(e,o){const t=Math.hypot(o[0],o[1]),a=o[0]/t,n=o[1]/t;return{ox:e[0],oz:e[1],ax:a,az:n,cx:-n,cz:a}}function Ve(e,o,t){const a=o-e.ox,n=t-e.oz;return[a*e.ax+n*e.az,a*e.cx+n*e.cz]}function se(e,o,t){return[e.ox+e.ax*o+e.cx*t,e.oz+e.az*o+e.cz*t]}const go=(e,o,t)=>Math.max(o,Math.min(t,e)),St={axis:V1.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},Ne={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:Fe.end,stoneFrom:Fe.across[0]}},l1={along:8*Ne.ramp.pitch-Ne.gate,across:2*Ne.ramp.pitch-(Ne.ramp.crossPhase+1.5*Ne.ramp.pitch)},we=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:u1,apron:rn,lane:cn}=St,J1=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${u1.along.map(we)}));
  vec2 d = p - vec2(${u1.origin.map(we)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${we(St.crossing)};
  pitch = apron ? ${we(rn.pitch)} : ${we(cn.pitch)};
  edge = (apron ? ${we(rn.edge)} : ${we(cn.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${we(St.slot)} : ${we(St.crossing)}),
              w.y + (apron ? ${we(rn.crossPhase)} : ${we(cn.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${we(St.slot)}) < ${we(St.slotHalfBand)}
      || abs(w.x-${we(St.crossing)}) < ${we(St.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:f1,ramp:ds,porch:h1}=Ne,ps=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${we(f1.phase)},0.);
  vec2 landing = (p + vec2(${we(l1.along)},${we(l1.across)}))
                  * (${we(f1.pitch)}/${we(ds.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${we(h1.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${we(h1.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,vs=`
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
`,P0=ot(St.axis.origin,St.axis.along),$t=(e,o)=>Ve(P0,e,o),wt=(e,o)=>se(P0,e,o),Q1=30,ms=ot(Gt.foot,[Gt.toward[0]-Gt.foot[0],Gt.toward[1]-Gt.foot[1]]),Xn=e=>se(ms,Q1,-e),Zo=$t(...Xn(0))[0],$0=[[2,.85],[6.4,.95],[St.slot,.57],[St.crossing,.57],[Zo,.6]];function W0(e){for(let o=1;o<$0.length;o++){const[t,a]=$0[o-1],[n,r]=$0[o];if(e<=n)return a+(r-a)*Math.max(0,(e-t)/(n-t))}return .6}function gs(e,o){const[t,a]=$t(e,o);return t>=2&&t<Zo&&Math.abs(a)<1.15?W0(t):void 0}function ws(e,o){const[t,a]=$t(e,o);return t>=2.2&&t<Zo+.35&&Math.abs(a)<(t<=11.45?.78:.69)}function Dn(e,o){const[t,a]=$t(e,o);return t<25.6&&Math.abs(a)<2.3}function xs(e,o){const[t,a]=$t(e,o);return t>14&&t<25.7&&a>0&&a<2.25}function bs(e,o){const[t,a]=$t(e,o);return a>0&&a<1.25&&(Math.abs(t-17.48)<.93&&a>.67||Math.abs(t-22.83)<.86&&a>.54)}function Tn(e){const o=e.map(t=>t.length);return()=>e.forEach((t,a)=>{t.length=o[a]})}const h0={x:-170.47,z:63.99,turn:-45,soil:.6},fo=93.6,no=fo-Ko.end,Ie=-.27,ao=-Ko.across[0],S0=Ko.risers.map(e=>fo-e),N0=71.7,Jo=123;function F0(e,o){return o<ao?Ie*S0.filter(t=>e>t).length/S0.length:Ie*go((e-no)/Ko.end,0,1)}function ys(e,o){const[t,a]=$t(e,o);if(t>=N0&&t<=Jo&&Math.abs(a)<=.95)return F0(t,a);if(t>=94.6&&t<=96.6&&a>=-2&&a<-.95)return Ie}function Ms(e,o){const[t,a]=$t(e,o);return t>=64&&t<Jo-.35&&Math.abs(a)<(t<71.7?.56:.61)||t>=94.85&&t<=96.35&&a>-1.76&&a<0}function ln(e,o){const[t,a]=wt(e,o);return{x:t,z:a}}const Ss=[[26,-.45,1.5],[29.7,-.45,1.5]],l0=ot(B0.center,B0.forward),t0=(e,o)=>se(l0,e,o),ea=(e,o)=>Ve(l0,e,o),{beds:ks,openings:zs,doorway:un,paving:En}=Ga,Cn=[...En.sections,...Ss],H0=Cn.slice(1).flatMap(([e,o,t],a)=>{const[n,r,s]=Cn[a];return n<e?[{a:n,b:e,l:r,r:o,t:s,s:t}]:[]});function d1(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[t,a]=ea(e,o),n=.23;if(t<-7.6||t>Cn.at(-1)[0]-n)return!1;if(t<.35)return Math.abs(a)<B0.opening/2-n;const r=H0.find(u=>t<=u.b),s=(t-r.a)/(r.b-r.a);return a>r.l+(r.r-r.l)*s+n&&a<r.t+(r.s-r.t)*s-n}const ta=zs.map(e=>{const[o,t]=e.facade,a=t[0]-o[0],n=t[1]-o[1],r=ot(o,[a,n]);return{...e,frame:r,mid:Math.hypot(a,n)*e.at}}),ct=ot([...Ne.origin],[...Ne.along]),nt=Ne.end,so=[0,10,18,20.78,22.212226,23.61,29.5,nt],Pt=e=>-.88552083*Math.max(0,(e-29.5)/(nt-29.5)),Yt=(e,o=0)=>se(ct,e,o+Pt(e)),fn=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(Ne.gate-Ne.ramp.end)/13.2];function He(e){const o=Math.max(1,so.findIndex(t=>t>=e));return fn[o-1]+(fn[o]-fn[o-1])*(e-so[o-1])/(so[o]-so[o-1])}function Qo(e,o){const[t,a]=Ve(ct,e,o);return[t,a-Pt(t)]}function Ps(e,o){const[t,a]=Qo(e,o);if(Math.abs(t-22.212226)<.77&&a>=-2.1&&a<-1)return .6;if(t>=-1e-7&&t<=nt&&Math.abs(a)<=1)return He(t)}function Ds(e,o){const[t,a]=Qo(e,o);if(!(t<-.5||t>nt||Math.abs(a)>1.5))return Math.abs(t-22.212226)<.77&&a<-.74?!0:t>=-1e-7&&Math.abs(a)<(t>nt-.45?.61:.77)}const Ts=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,t,a])=>[[e,t],[o,t],[o,a],[e,a]].map(([n,r])=>se(ct,n,r)));function Es(e,o){const[t,a]=Ve(ct,e,o);return t>11&&t<34.6&&a>-4.2&&a<5.4}const Cs=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,t,a,n])=>{const[r,s]=Yt(Number(o));return{id:"W2-"+e,label:String(n),photo:"IMG_"+e,x:r,z:s,yaw:Number(t),pitch:Number(a),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),As=[{s:11.45,c:-2.34,y:2.29,nx:-ct.ax,nz:-ct.az},{s:26.68,c:1.04,y:2.03,nx:-ct.cx,nz:-ct.cz}].map(({s:e,c:o,y:t,nx:a,nz:n})=>{const[r,s]=se(ct,e,o);return{x:r,y:t,z:s,nx:a,nz:n,w:.69,text:"CALLE EVA"}}),ro={x0:-186,x1:-117,z0:10,z1:126},Gs={x0:-250,x1:-100,z0:-20,z1:140},qs=36.4552,Rs=-5.05,[Is,_s]=t0(-1.45,0),[Fs,Ls]=t0(12,.14),An=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...Cs,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...ln(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...ln(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...ln(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:Is,z:_s,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:Fs,z:Ls,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function js(e){if(!e)return null;const o=e.toUpperCase();return An.find(t=>t.id===o)??null}const D0={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},So={grain:.019,halo:.032,fringe:0,distort:.103},p1={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function Ws(){const e=new URLSearchParams(location.search),o=e.get("q"),t=e.get("t"),a=n=>{const r=e.get(n);return r?Number(r):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in D0?o:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:a("w"),h:a("h"),debug:e.get("debug")}}const Q0=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function ko(){const e=new Ia(new Uint16Array(4),1,1,1);return e.format=Bn,e.type=Yo,e.needsUpdate=!0,e}const Pe={uTime:{value:0},uSunDir:{value:new O(0,1,0)},uSunColor:{value:new ke(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new ke(.8,.6,.4)},uSkyZenith:{value:new ke(.1,.2,.4)},uSkyMid:{value:new ke(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new ke(1,.5,.2)},uSkyGround:{value:new ke(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:ko()},uProbeB:{value:ko()},uProbeC:{value:ko()},uProbeD:{value:ko()},uProbeOrigin:{value:new O(0,0,0)},uProbeSize:{value:new O(1,1,1)},uProbeOn:{value:0},uPcss:{value:new gt(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new gt(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new gt(0,0,-100,1))},uGroundBounce:{value:new ke(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new gt(0,0,0,0))},uSkyWarm:{value:0}},Kn=new Bt;Kn.setAttribute("position",new Je([-1,-1,0,3,-1,0,-1,3,0],3));Kn.setAttribute("uv",new Je([0,0,2,0,0,2],2));const Ns="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",wo=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,Us=new _a(-1,1,1,-1,0,1),oa=new $n,Zn=new _e(Kn,void 0);Zn.frustumCulled=!1;oa.add(Zn);function Ut(e,o,t={}){return new Hn({vertexShader:Ns,fragmentShader:e,uniforms:o,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Vt(e,o,t){Zn.material=o,e.setRenderTarget(t),e.render(oa,Us)}function Xt(e,o,t={}){return new B1(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:Yo,format:Bn,minFilter:mo,magFilter:mo,depthBuffer:!1,generateMipmaps:!1,...t})}const Vs=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${wo}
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
}`,Bs=`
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
}`;class $s{constructor(o,t){Q(this,"rt");Q(this,"tmp");Q(this,"gtao");Q(this,"blur");Q(this,"frame",0);this.rt=Xt(o,t,{type:zn}),this.tmp=Xt(o,t,{type:zn}),this.gtao=Ut(Vs,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Wt},uProj:{value:new Wt},uRes:{value:new st(o,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Ut(Bs,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new st(1/o,1/t)},uProjInv:{value:new Wt}})}resize(o,t){this.rt.setSize(o,t),this.tmp.setSize(o,t),this.gtao.uniforms.uRes.value.set(o,t),this.blur.uniforms.uTexel.value.set(1/o,1/t)}render(o,t,a,n){const r=this.gtao.uniforms;r.tDepth.value=a,r.tG.value=n,r.uProjInv.value.copy(t.projectionMatrixInverse),r.uProj.value.copy(t.projectionMatrix),r.uFrame.value=this.frame++%16,Vt(o,this.gtao,this.tmp);const s=this.blur.uniforms;s.tAO.value=this.tmp.texture,s.tDepth.value=a,s.uProjInv.value.copy(t.projectionMatrixInverse),Vt(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const Hs=`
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
}`,Os=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class Ys{constructor(o,t){Q(this,"down",[]);Q(this,"up",[]);Q(this,"downMat");Q(this,"upMat");Q(this,"levels",5);this.downMat=Ut(Hs,{tSrc:{value:null},uTexel:{value:new st},uClamp:{value:40}}),this.upMat=Ut(Os,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new st},uMix:{value:.9}}),this.build(o,t)}build(o,t){for(const a of[...this.down,...this.up])a.dispose();this.down=[],this.up=[];for(let a=0;a<this.levels;a++){const n=Math.pow(2,a+1);this.down.push(Xt(o/n,t/n)),this.up.push(Xt(o/n,t/n))}}resize(o,t){this.build(o,t)}get output(){return this.up[0].texture}render(o,t,a,n){let r=t,s=a,u=n;for(let f=0;f<this.levels;f++)this.downMat.uniforms.tSrc.value=r,this.downMat.uniforms.uTexel.value.set(1/s,1/u),Vt(o,this.downMat,this.down[f]),r=this.down[f].texture,s=this.down[f].width,u=this.down[f].height;let d=this.down[this.levels-1].texture,l=this.down[this.levels-1].width,i=this.down[this.levels-1].height;for(let f=this.levels-1;f>=0;f--)this.upMat.uniforms.tLow.value=d,this.upMat.uniforms.tHigh.value=this.down[f].texture,this.upMat.uniforms.uTexel.value.set(1/l,1/i),this.upMat.uniforms.uMix.value=f===this.levels-1?0:.85,Vt(o,this.upMat,this.up[f]),d=this.up[f].texture,l=this.up[f].width,i=this.up[f].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const Xs=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${wo}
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
}`,Ks=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${wo}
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
}`,Zs=`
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
}`;class Js{constructor(o,t){Q(this,"merged");Q(this,"ldr");Q(this,"fxaa");Q(this,"merge");Q(this,"comp");this.merged=Xt(o,t,{generateMipmaps:!0,minFilter:Fa}),this.ldr=Xt(o,t,{type:zn}),this.fxaa=Ut(Zs,{tSrc:{value:null},uRes:{value:new st(o,t)}}),this.merge=Ut(Xs,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new st(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new gt(0,0,0,0)},uGRes:{value:new st(o,t)}}),this.comp=Ut(Ks,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new st(o,t)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:So.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:So.halo},uFringe:{value:So.fringe},uDistort:{value:So.distort},uAutoExp:{value:1},uSunUV:{value:new O},uSunCol:{value:new ke},uFlare:{value:1},uGlare:{value:new O},uWarm:Pe.uSkyWarm})}resize(o,t){this.merged.setSize(o,t),this.ldr.setSize(o,t),this.comp.uniforms.uRes.value.set(o,t),this.fxaa.uniforms.uRes.value.set(o,t),this.merge.uniforms.uGRes.value.set(o,t)}setHaze(o,t,a,n){this.merge.uniforms.uHazeCol.value.set(o,t,a,n)}mergeInputs(o,t,a,n,r,s,u,d,l){const i=this.merge.uniforms;i.tDepth.value=u??null,d&&(i.uNear.value=d.near,i.uFar.value=d.far),l&&i.uShaftRes.value.copy(l),i.tColor.value=t,i.tG.value=a,i.tAO.value=n,i.tShaft.value=r,i.tSSR.value=s,i.uAO.value=n?1:0,i.uShaft.value=r?1:0,i.uSSR.value=s?1:0,Vt(o,this.merge,this.merged)}finish(o,t,a,n,r){const s=this.comp.uniforms;s.uSunUV.value.copy(r.sunUV),s.uSunCol.value.copy(r.sunCol),s.uFlare.value=r.flare,r.glare?s.uGlare.value.copy(r.glare):s.uGlare.value.set(0,0,0),s.tHdr.value=t,s.tBloom.value=a,s.tExp.value=n,s.tG.value=r.gbuf,s.uEV.value=r.ev,s.uBodycam.value=r.bodycam,s.uSharp.value=r.sharp,s.uGrain.value=r.grain,s.uTime.value=r.time,s.uTone.value=r.tone,s.uAutoExp.value=r.auto?1:0,Vt(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Vt(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const Qs=`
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
}`;class er{constructor(){Q(this,"a",Xt(1,1));Q(this,"b",Xt(1,1));Q(this,"mat");Q(this,"first",1);this.mat=Ut(Qs,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new st(1,1)}})}get texture(){return this.a.texture}render(o,t,a,n,r,s){const u=this.mat.uniforms;u.tColor.value=t,u.tG.value=s,u.tPrev.value=this.a.texture,u.uDt.value=Math.min(r,.1),u.uFirst.value=this.first,u.uSize.value.set(a,n),this.first=0,Vt(o,this.mat,this.b);const d=this.a;this.a=this.b,this.b=d}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const Qe={segments:24,rectangles:8,mats:4,air:4};function O0(e,o,t){if(o>t)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${t}`)}function A0(e){return{value:Array.from({length:e},()=>new gt(0,0,0,0))}}function zo(e,o){const t=new Map;for(const a of e){if(!a.id||t.has(a.id))throw Error(`Invalid or duplicate ${o} ID: ${a.id}`);t.set(a.id,a)}return t}function tr(e){const o=zo(e,"section"),t=new Map;let a=0,n=0,r=0;for(const g of o.values()){t.set(g.id,zo(g.lanes,g.id+" lane")),zo(g.rectangles,g.id+" rectangle"),zo(g.mats,g.id+" mat");for(const m of g.lanes){if(m.pts.length<2)throw Error(`Empty lane ${g.id}/${m.id}`);a+=m.pts.length-1}n+=g.rectangles.length,r+=g.mats.length}O0("lane segments",a,Qe.segments),O0("rectangles",n,Qe.rectangles),O0("mats",r,Qe.mats);const s=A0(Qe.segments),u=A0(Qe.segments),d=A0(Qe.rectangles),l=A0(Qe.rectangles),i=A0(Qe.rectangles),f=A0(Qe.mats),c={value:new gt(0,0,0,0)};let v=0,h=0,p=0;for(const g of o.values()){const m=t.get(g.id);for(const x of[...m.keys()].sort()){const M=m.get(x);let k=0;for(let D=1;D<M.pts.length;D++){const[P,b]=M.pts[D-1],[T,C]=M.pts[D],Z=Math.hypot(T-P,C-b);if(!(Z>0&&Number.isFinite(Z)&&M.hw>0))throw Error(`Invalid segment ${g.id}/${x}/${D-1}`);s.value[v].set(P,b,T,C),u.value[v++].set(M.hw,M.front,k,M.kind),k+=Z}}for(const x of g.rectangles)d.value[h].set(x.f.ox,x.f.oz,x.f.ax,x.f.az),l.value[h].set(x.a0,x.a1,x.c0,x.c1),i.value[h++].set(x.kind,x.y,0,0);for(const x of g.mats)f.value[p].set(x.x,x.z,x.along,x.angle),c.value.setComponent(p++,x.across)}function w(g,m,x){var k,D;const M=(D=(k=t.get(g))==null?void 0:k.get(m))==null?void 0:D.pts;if(!(M!=null&&M[x])||!M[x+1])throw Error(`Missing paving axis ${g}/${m}/${x}`);return{value:new gt(...M[x],...M[x+1])}}return{segment:w,uniforms:{uLaneA:s,uLaneB:u,uRectA:d,uRectB:l,uRectC:i,uMatA:f,uMatAcross:c}}}const or=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${Qe.air}]; uniform vec4 uAirB[${Qe.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${wo}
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
  for (int i = 0; i < ${Qe.air}; i++) {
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
  for (int i = 0; i < ${Qe.air}; i++) {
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
}`;class nr{constructor(o,t,a,n){Q(this,"rt");Q(this,"mat");Q(this,"frame",0);Q(this,"invVP",new Wt);O0("shaft air boxes",n.length,Qe.air),this.rt=Xt(o,t);const r=Array.from({length:Qe.air},()=>new gt),s=Array.from({length:Qe.air},()=>new gt);n.forEach((u,d)=>{r[d].set(u.cx,u.cz,u.halfLen,u.halfWidth),s[d].set(u.ax,u.az,u.density,u.height)}),this.mat=Ut(or,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Wt},uCam:{value:new O},uSunDir:{value:new O},uSunColor:{value:new ke},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:r},uAirB:{value:s}},{STEPS:String(a)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,t){this.rt.setSize(o,t)}render(o,t,a,n,r,s){const u=n.shadow.map;if(!u)return!1;const d=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),d.tDepth.value=a,d.tShadow.value=u.texture,d.uShadowMat.value.copy(n.shadow.matrix),d.uCam.value.copy(t.position),d.uSunDir.value.copy(n.position).sub(n.target.position).normalize(),d.uSunColor.value.copy(r),d.uFrame.value=this.frame++%32,d.uTime.value=performance.now()/1e3,d.uNear.value=t.near,d.uFar.value=t.far,d.uGain.value=s,d.uBias.value=Math.abs(n.shadow.bias)*1.5+2e-4,Vt(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const ar=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${wo}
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
}`;class sr{constructor(o,t,a){Q(this,"rt");Q(this,"mat");Q(this,"frame",0);this.rt=Xt(o,t),this.mat=Ut(ar,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Wt},uProjInv:{value:new Wt},uFrame:{value:0}},{SSR_STEPS:String(a)})}resize(o,t){this.rt.setSize(o,t)}render(o,t,a,n,r){const s=this.mat.uniforms;s.tColor.value=a,s.tDepth.value=n,s.tG.value=r,s.uProj.value.copy(t.projectionMatrix),s.uProjInv.value.copy(t.projectionMatrixInverse),s.uFrame.value=this.frame++%16,Vt(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const rr=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class ir{constructor(o,t){Q(this,"renderer");Q(this,"sceneRT");Q(this,"width",2);Q(this,"height",2);Q(this,"preset",D0.balanced);Q(this,"caps");Q(this,"ao",null);Q(this,"shafts",null);Q(this,"ssr",null);Q(this,"bloom");Q(this,"exposure",new er);Q(this,"comp");Q(this,"debugMat",Ut(rr,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));Q(this,"airs",[]);Q(this,"sun",null);Q(this,"sunColor",new ke(1,1,1));Q(this,"shaftGain",1);Q(this,"flare",1);Q(this,"glareWorld",null);Q(this,"glareAmt",0);Q(this,"glareV",new O);Q(this,"hazeDensity",.03);Q(this,"hazeScale",1.1);Q(this,"preRender",[]);Q(this,"debug",null);Q(this,"fixedExposure",null);Q(this,"viewEV",0);Q(this,"sunUV",new O);Q(this,"sunTmp",new O);Q(this,"camera",null);Q(this,"shaftResV",new st(1,1));this.settings=t;const a=new La({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=a,a.toneMapping=ja,a.outputColorSpace=Wa,a.shadowMap.enabled=!0,a.shadowMap.type=Na,a.shadowMap.autoUpdate=!1,a.autoClear=!0,a.setClearColor(0,1);const n=a.getContext(),r=typeof WebGL2RenderingContext<"u"&&n instanceof WebGL2RenderingContext;this.caps={webgl2:r,halfFloat:!!n.getExtension("EXT_color_buffer_half_float")||!!n.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:r?n.getParameter(n.MAX_SAMPLES):0}}setMergeHaze(){const o=Pe.uSkyWarm.value,t=this.hazeScale;this.comp.setHaze(this.sunColor.r*t,this.sunColor.g*t*.8,this.sunColor.b*t*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,t,a,n=1){let r=o*a,s=t*a;const u=this.preset.maxPixels,d=Math.min(1,Math.sqrt(u/(r*s)))*n;r=Math.max(2,Math.round(r*d)),s=Math.max(2,Math.round(s*d)),!(r===this.width&&s===this.height&&this.sceneRT)&&(this.width=r,this.height=s,this.renderer.setPixelRatio(1),this.renderer.setSize(r,s,!1),this.build())}build(){var l,i,f,c;const o=this.width,t=this.height,a=this.preset,n=Math.min(a.msaa,this.caps.maxSamples);this.caps.msaa=n,(l=this.sceneRT)==null||l.dispose();const r=new Ua(o,t);r.type=Va,this.sceneRT=new B1(o,t,{type:Yo,format:Bn,count:2,samples:n,minFilter:mo,magFilter:mo,depthBuffer:!0,depthTexture:r,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const s=v=>[Math.max(2,Math.round(o*v)),Math.max(2,Math.round(t*v))];if((i=this.ao)==null||i.dispose(),this.ao=null,a.gtao!=="off"){const[v,h]=s(a.gtao==="half"?.5:1);this.ao=new $s(v,h)}(f=this.shafts)==null||f.dispose();const[u,d]=s(a.rayScale);if(this.shafts=new nr(u,d,a.steps,this.airs),(c=this.ssr)==null||c.dispose(),this.ssr=null,a.ssr!=="off"){const[v,h]=s(a.ssr==="half"?.5:1);this.ssr=new sr(v,h,a.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,t):this.bloom=new Ys(o,t),this.comp?this.comp.resize(o,t):this.comp=new Js(o,t),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,t,a){const n=this.renderer,r=this.settings();for(const c of this.preRender)c(n,o,t);this.camera=t,Pe.uExpTex.value=this.exposure.texture,n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,t);const s=this.sceneRT.depthTexture,u=this.sceneRT.textures[0],d=this.sceneRT.textures[1];let l=null;this.ao&&r.ao&&(this.ao.render(n,t,s,d),l=this.ao.rt.texture);let i=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(n,t,s,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let f=null;this.ssr&&r.reflections&&(this.ssr.render(n,t,u,s,d),f=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,u,d,l,i,f,s,t,this.shaftRes()),this.finishFrom(this.comp.merged.texture,a,r),n.setRenderTarget(null)}finishFrom(o,t,a){const n=this.renderer;if(this.bloom.render(n,o,this.width,this.height),this.exposure.render(n,this.comp.merged.texture,this.width,this.height,t.dt,this.sceneRT.textures[1]),this.debug){const r=this.debugMat.uniforms;let s=o;r.uMode.value=0,this.debug==="ao"&&this.ao?(s=this.ao.rt.texture,r.uMode.value=0):this.debug==="shafts"&&this.shafts?(s=this.shafts.rt.texture,r.uMode.value=2,r.uScale.value=1):this.debug==="g"?(s=this.sceneRT.textures[1],r.uMode.value=2,r.uScale.value=1):this.debug==="depth"?(s=this.sceneRT.depthTexture,r.uMode.value=1):this.debug==="ssr"&&this.ssr?(s=this.ssr.rt.texture,r.uMode.value=2):this.debug==="bloom"?(s=this.bloom.output,r.uMode.value=2,r.uScale.value=1):this.debug==="hdr"&&(s=this.sceneRT.textures[0],r.uMode.value=2,r.uScale.value=.3),r.tSrc.value=s,Vt(n,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const r=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),s=r.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new O(0,0,-1).applyQuaternion(this.camera.quaternion).dot(r)>0&&Math.abs(s.x)<.98&&Math.abs(s.y)<.98&&this.sunUV.set(s.x*.5+.5,s.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const r=this.glareWorld.clone().project(this.camera),s=this.glareWorld.clone().sub(this.camera.position),u=new O(0,0,-1).applyQuaternion(this.camera.quaternion);s.dot(u)>0&&Math.abs(r.x)<.95&&Math.abs(r.y)<.95&&this.glareV.set(r.x*.5+.5,r.y*.5+.5,this.glareAmt)}this.comp.finish(n,o,this.bloom.output,this.exposure.texture,{glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:a.exposure+this.viewEV,bodycam:a.bodycam,sharp:a.sharpness,grain:a.grain?.019:0,time:t.time,tone:a.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,t){const a=this.renderer,n=this.settings();for(const f of this.preRender)f(a,o,t);a.setRenderTarget(this.sceneRT),a.setClearColor(0,1),a.clear(!0,!0,!0),a.render(o,t);const r=this.sceneRT.depthTexture,s=this.sceneRT.textures[0],u=this.sceneRT.textures[1];let d=null;this.ao&&n.ao&&(this.ao.render(a,t,r,u),d=this.ao.rt.texture);let l=null;this.shafts&&n.shafts&&this.sun&&this.shafts.render(a,t,r,this.sun,this.sunColor,this.shaftGain)&&(l=this.shafts.rt.texture);let i=null;return this.ssr&&n.reflections&&(this.ssr.render(a,t,s,r,u),i=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(a,s,u,d,l,i,r,t,this.shaftRes()),this.comp.merged.texture}}const Ot=Math.PI/180;function cr(e,o,t){const n=e.getTime()/864e5+24405875e-1-2451545,r=(280.46+.9856474*n)%360,s=(357.528+.9856003*n)%360*Ot,u=(r+1.915*Math.sin(s)+.02*Math.sin(2*s))*Ot,d=(23.439-4e-7*n)*Ot,l=Math.asin(Math.sin(d)*Math.sin(u)),i=Math.atan2(Math.cos(d)*Math.sin(u),Math.cos(u)),c=((280.46061837+360.98564736629*n)%360+t)*Ot-i,v=o*Ot,h=Math.sin(v)*Math.sin(l)+Math.cos(v)*Math.cos(l)*Math.cos(c),p=Math.asin(h),w=Math.atan2(Math.sin(c),Math.cos(c)*Math.sin(v)-Math.tan(l)*Math.cos(v))+Math.PI;return{elevation:p/Ot,azimuth:(w/Ot%360+360)%360}}function lr(e){const o=e.elevation*Ot,t=e.azimuth*Ot;return[Math.sin(t)*Math.cos(o),Math.sin(o),-Math.cos(t)*Math.cos(o)]}function ur(e){const o=Math.max(e,1.5),t=1/(Math.sin(o*Ot)+.15*Math.pow(o+3.885,-1.253)),n=[.115,.17,.27].map(s=>Math.exp(-s*t)),r=Math.max(...n);return[n[0]/r,n[1]/r,n[2]/r]}const fr={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},U0={el:NaN,az:NaN},d0={el:NaN,az:NaN};function v1(e){const o=fr[e],t=cr(new Date(o.when),qs,Rs);o.el!==void 0&&o.az!==void 0&&(t.elevation=o.el,t.azimuth=o.az),e==="golden"&&Number.isFinite(d0.el)&&Number.isFinite(d0.az)&&(t.elevation=d0.el,t.azimuth=d0.az),Number.isFinite(U0.el)&&(t.elevation=U0.el),Number.isFinite(U0.az)&&(t.azimuth=U0.az);const a=lr(t),n=new O(a[0],a[1],a[2]).normalize(),r=ur(e==="golden"?Math.min(t.elevation,Pe.uSkyWarm.value>0?5.5:8.5):t.elevation),s=new ke(r[0],r[1],r[2]);return Pe.uSunDir.value.copy(n),Pe.uSunColor.value.copy(s),Pe.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),Pe.uSkyHorizon.value.setRGB(...o.horizon),Pe.uSkyMid.value.setRGB(...o.mid),Pe.uSkyZenith.value.setRGB(...o.zenith),Pe.uSkyGlow.value.setRGB(...o.glow),Pe.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:t,dir:n,colour:s}}const hr=`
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
}`,dr=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,m1=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${hr}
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
}`;function g1(e,o){const t={};e?t.MRT="1":t.ENVCOOL="1",o&&(t.DISC="1",t.MOUNTAINS="1");const a=e?m1:m1.replace("layout(location = 1) out highp vec4 gNormal;","");return new Hn({vertexShader:dr,fragmentShader:a,defines:t,uniforms:{uSunDir:Pe.uSunDir,uSunColor:Pe.uSunColor,uSkyHorizon:Pe.uSkyHorizon,uSkyMid:Pe.uSkyMid,uSkyGain:e?Pe.uSkyGain:{value:1},uExpTex:Pe.uExpTex,uSkyZenith:Pe.uSkyZenith,uSkyGlow:Pe.uSkyGlow,uSkyGround:Pe.uSkyGround,uSkyWarm:Pe.uSkyWarm,uDisc:{value:60}},side:Oa,depthWrite:!1,depthTest:!1,toneMapped:!1})}class pr{constructor(o){Q(this,"dome");Q(this,"cubeRT");Q(this,"cubeCam");Q(this,"capScene",new $n);Q(this,"pmrem");Q(this,"envRT",null);this.renderer=o;const t=new On(1,3);this.dome=new _e(t,g1(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const a=new _e(t,g1(!1,!1));a.frustumCulled=!1,this.capScene.add(a),this.cubeRT=new Ba(128,{type:Yo,generateMipmaps:!1}),this.cubeCam=new $a(.1,10,this.cubeRT),this.pmrem=new Ha(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,o.environment=t.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class Re{constructor(){Q(this,"pos",[]);Q(this,"nor",[]);Q(this,"uv",[]);Q(this,"idx",[]);Q(this,"seeds",[]);Q(this,"seed",0);Q(this,"extra",{});Q(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,t){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*t).fill(0),this.extraSize[o]=t)}vertex(o,t,a,n,r){const s=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(a,n),this.seeds.push(this.seed);for(const u of Object.keys(this.extra)){const d=this.extraSize[u],l=r&&r[u]?r[u]:new Array(d).fill(0);for(let i=0;i<d;i++)this.extra[u].push(l[i])}return s}tri(o,t,a){this.idx.push(o,t,a)}quad(o,t,a,n,r=0,s=0,u){const d=w1(o,t,n),l=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),i=Math.hypot(n[0]-o[0],n[1]-o[1],n[2]-o[2]),f=this.vertex(o,d,r,s,u),c=this.vertex(t,d,r+l,s,u),v=this.vertex(a,d,r+l,s+i,u),h=this.vertex(n,d,r,s+i,u);this.tri(f,c,v),this.tri(f,v,h)}quadUV(o,t,a,n,r,s,u,d){const l=w1(o,t,n),i=this.vertex(o,l,r[0],r[1]),f=this.vertex(t,l,s[0],s[1]),c=this.vertex(a,l,u[0],u[1]),v=this.vertex(n,l,d[0],d[1]);this.tri(i,f,c),this.tri(i,c,v)}box(o,t,a,n,r,s){this.quad([o,t,s],[n,t,s],[n,r,s],[o,r,s],o,t),this.quad([n,t,a],[o,t,a],[o,r,a],[n,r,a],-n,t),this.quad([n,t,s],[n,t,a],[n,r,a],[n,r,s],s,t),this.quad([o,t,a],[o,t,s],[o,r,s],[o,r,a],-a,t),this.quad([o,r,s],[n,r,s],[n,r,a],[o,r,a],o,-s),this.quad([o,t,a],[n,t,a],[n,t,s],[o,t,s],o,a)}obox(o,t,a,n,r,s,u,d){const l=-n,i=a,f=r/2,c=s/2,v=(x,M)=>[o+a*x+l*M,t+n*x+i*M],h=v(-f,-c),p=v(f,-c),w=v(f,c),g=v(-f,c),m=(x,M)=>this.quad([x[0],u,x[1]],[M[0],u,M[1]],[M[0],d,M[1]],[x[0],d,x[1]],0,u);m(p,h),m(w,p),m(g,w),m(h,g),this.quad([h[0],d,h[1]],[g[0],d,g[1]],[w[0],d,w[1]],[p[0],d,p[1]],0,0)}horizontal(o,t,a=!0,n,r=[]){const s=[...o];for(const c of r)s.push(...c);const u=o.map(c=>new st(c[0],c[1])),d=r.map(c=>c.map(v=>new st(v[0],v[1]))),l=Xo.triangulateShape(u,d),i=a?[0,1,0]:[0,-1,0],f=this.vertexCount;for(const c of s){const v=n?n(c[0],c[1]):[c[0],c[1]];this.vertex([c[0],t,c[1]],i,v[0],v[1])}for(const c of l){const v=s[c[0]],h=s[c[1]],p=s[c[2]];(h[0]-v[0])*(p[1]-v[1])-(h[1]-v[1])*(p[0]-v[0])<0===a?this.tri(f+c[0],f+c[1],f+c[2]):this.tri(f+c[0],f+c[2],f+c[1])}}merge(o){const t=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const a of o.idx)this.idx.push(a+t)}build(){const o=new Bt;o.setAttribute("position",new Je(this.pos,3)),o.setAttribute("normal",new Je(this.nor,3)),o.setAttribute("uv",new Je(this.uv,2)),o.setAttribute("aSeed",new Je(this.seeds,1));for(const t of Object.keys(this.extra))o.setAttribute(t,new Je(this.extra[t],this.extraSize[t]));return o.setIndex(this.vertexCount>65535?new $1(this.idx,1):new H1(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function w1(e,o,t){const a=o[0]-e[0],n=o[1]-e[1],r=o[2]-e[2],s=t[0]-e[0],u=t[1]-e[1],d=t[2]-e[2];let l=n*d-r*u,i=r*s-a*d,f=a*u-n*s;const c=Math.hypot(l,i,f)||1;return l/=c,i/=c,f/=c,[l,i,f]}const vr=`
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
`,mr=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,gr=`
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
  iblIrradiance += vec3(18.4,18.6,15.1) * court * (1.0 - smoothstep(3.5,4.5,vPWorld.y));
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
  iblIrradiance += plaster * garden * 16.0;
  // Return daylight on the east wall and threshold (IMG_2203). Reduce
  // irradiance deep in the reveals and close to the raised door sills.
  float east = along + uCoverB[0].x;
  float opening = smoothstep(-3.85,-3.42,east)*(1.0-smoothstep(0.25,2.6,east));
  opening *= (1.0-smoothstep(1.65,2.5,across))*(1.0-smoothstep(2.5,3.45,vPWorld.y));
  float sill = smoothstep(1.45,1.64,across)*(1.-smoothstep(.47,.58,vPWorld.y));
  float fill = 1.0 - 0.7*smoothstep(1.64,2.4,across);
  iblIrradiance += plaster * (10.0*opening + 4.8*inside*occ*fill) * (1.-.8*sill);
  iblIrradiance *= 1.-.42*sill*inside;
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
`;function Le(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},t=e.physical?new Ya({...o,clearcoat:1}):new Xa(o);return t.shadowSide=Kt,t.onBeforeCompile=a=>{if(a.uniforms.uTime=Pe.uTime,a.uniforms.uWind=Pe.uWind,a.uniforms.uSunDir=Pe.uSunDir,a.uniforms.uSunColor=Pe.uSunColor,a.uniforms.uBounce=Pe.uBounce,a.uniforms.uProbeOn=Pe.uProbeOn,a.uniforms.uProbeA=Pe.uProbeA,a.uniforms.uProbeB=Pe.uProbeB,a.uniforms.uProbeC=Pe.uProbeC,a.uniforms.uProbeD=Pe.uProbeD,a.uniforms.uProbeOrigin=Pe.uProbeOrigin,a.uniforms.uProbeSize=Pe.uProbeSize,a.uniforms.uPcss=Pe.uPcss,a.uniforms.uFlash=Pe.uFlash,a.uniforms.uCoverA=Pe.uCoverA,a.uniforms.uCoverB=Pe.uCoverB,a.uniforms.uGroundBounce=Pe.uGroundBounce,a.uniforms.uSkyWarm=Pe.uSkyWarm,e.uniforms)for(const r of Object.keys(e.uniforms))a.uniforms[r]=e.uniforms[r];a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${mr}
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
 #endif`);let n=a.fragmentShader;n=n.replace("#include <common>",`#include <common>
${vr}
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
      #endif`),n=n.replace("#include <lights_fragment_maps>",gr),n=n.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${e.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${e.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),n=n.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),a.fragmentShader=n},t.customProgramCacheKey=()=>e.key,t}function Oe(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let t=o;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function x0(e){let o=2166136261;for(let t=0;t<e.length;t++)o^=e.charCodeAt(t),o=Math.imul(o,16777619);return o>>>0}function q(e,o,t){return o+(t-o)*e()}function be(e,o,t){const[a,n]=wt(e,o);return new O(a,t,n)}const ut=e=>[e.x,e.y,e.z];function Ke(e,o,t,a,n=a,r=6){const s=t.clone().sub(o).normalize(),u=s.clone().cross(Math.abs(s.y)>.9?new O(1,0,0):new O(0,1,0)).normalize(),d=s.clone().cross(u),l=i=>u.clone().multiplyScalar(Math.cos(i*2*Math.PI/r)).addScaledVector(d,Math.sin(i*2*Math.PI/r));for(let i=0;i<r;i++){const f=l(i),c=l(i+1);if(r>=6&&a>=.01)for(const[v,h,p]of[[o,a,-1],[t,n,1]]){const w=ut(s.clone().multiplyScalar(p)),g=e.vertex(ut(v),w,0,0),m=x=>e.vertex(ut(v.clone().addScaledVector(x,h)),w,x.dot(u)*h,x.dot(d)*h);e.tri(g,m(p>0?f:c),m(p>0?c:f))}e.quad(ut(o.clone().addScaledVector(f,a)),ut(o.clone().addScaledVector(c,a)),ut(t.clone().addScaledVector(c,n)),ut(t.clone().addScaledVector(f,n)))}}const a0=(e,o,t)=>new O(o*Math.cos(e),t,o*Math.sin(e));function Jn(e,o,t,a){function n(d,l,i){t(d,l,.005,.0015,3);const f=e()*.5;for(let c=0;c<11;c++){const v=c*2.4+l.x*.9,h=c%2===0||o>=.75,p=.06+e()*.085,w=.023+e()*.025,g=.035+e()*.086,m=.045+e()*.075,x=f+.18*e();h&&a(d.clone().lerp(l,c/10),v,p,w,g,m,x)}if(i&&e()<.34)for(let c=0;c<6;c++)a(l,c*1.047,.044,.03,.055+e()*.029,.025,i)}function r(d,l,i,f,c=0){for(let v=0;v<8;v++){const h=v*2.4+l,p=d.clone().add(a0(h,f*.58,i*(.34+e()*.31)));t(d,p,.017,.006,5);for(let w=0;w<5;w++){const g=h+w*.91-1.82,m=p.clone().add(a0(g,f*(.34+e()*.45),i*(.08+e()*.35)));n(p,m,c)}}}function s(d,l,i,f){t(d,l,.026,.017),t(l,i,.018,.009);for(let c=0;c<8;c++){const v=i.clone().lerp(l,e()**2),h=v.clone().add(a0(2.4*c,.19+e()*.24,e()*.45-.12));t(v,h,.009,.004,4);for(let p=0;p<4;p++)n(h,h.clone().add(a0(p*1.57,.12+e()*.15,e()*.43-.22)),f)}}function u(d,l,i){t(d,l,.133,.085,9);for(const f of i)t(l,f,.078,.051,9);for(let f=0;f<13;f++){const c=i[f%i.length],v=c.clone().add(a0(f*2.4,.23+e()*.23,.04+e()*.2)),h=v.clone().add(a0(f*2.4+.38,.39+e()*.64,.11+e()*.84));t(c,v,.042,.03),t(v,h,.03,.013);for(let p=0;p<12;p++){const w=h.clone().add(a0(p*2.4,.52,e()*.83-.31));t(h,w,.014,.004,4);for(let g=0;g<6;g++)n(w,w.clone().add(a0(g,.28,e()*.55-.26)),0)}}}return{climber:s,shrub:r,tree:u}}const x1=new O(0,1,0),Po=(e,o,t)=>new O(o*Math.cos(e),t,o*Math.sin(e));function wr(e,o){const t=new Et;t.name="W1-planting";let a=Oe(3090);const n=new Re,r=new Re,s=new Re;function u(w,g,m,x,M,k,D,P=2){const b=Po(g+Math.PI/2,1,0),T=Po(g,m,M);n.seed=D;const C=b.clone().multiplyScalar(8e-4);let Z=[w.clone().sub(C),w,w.clone().add(C)];for(let Y=1;Y<=P;Y++){const $=Y/P,ie=w.clone().addScaledVector(T,$).addScaledVector(x1,-k*$*$),V=x*(.035+.965*Math.sin($*Math.PI)**.64),fe=ie.clone().addScaledVector(x1,-.24*V),ae=[fe.clone().addScaledVector(b,-V),ie,fe.clone().addScaledVector(b,V)];for(let G=0;G<2;G++)n.quadUV(ut(Z[G]),ut(ae[G]),ut(ae[G+1]),ut(Z[G+1]),[G/2,(Y-1)/P],[G/2,$],[(G+1)/2,$],[(G+1)/2,(Y-1)/P]);Z=ae}}const{climber:d,shrub:l,tree:i}=Jn(()=>a(),o,(w,g,m,x,M)=>{if(Ke(r,w,g,Math.max(m,.007),Math.max(x,.0035),M),M===5&&w.y<.69)for(let k=1;k<=6;k++)u(w.clone().lerp(g,k/7),k*2.4+g.z,.118,.052,.095,.064,.29)},(w,g,m,x,M,k,D)=>{const P=D>.7?.93:w.y>1.55?1.57:1.17;u(w,g,m*P,x*P,M,k*P,D)});for(let w=11.82;w<25.6;w+=.245+a()*.1)l(be(w,-1.31,.678),w,.59+.19*a(),.22);a=Oe(4094428816);for(const[w,g,m]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const x=be(w,-1.76,.67);for(let M=-2;M<=2;M++){const k=x.clone().lerp(be(w+M*.38,-1.68,.69+g),.62),D=be(w+M*.43,-1.73+a()*.14,.67+g+a()*.37);d(x,k,D,m)}}a=Oe(3092);for(let w=-3;w<=3;w++)d(be(28.25,-1.76,.68),be(28.25+w*.18,-1.8,1.46),be(28.25+w*.41,-1.69,1.87+.17*a()),.91);a=Oe(3685289768);for(const w of[19.13,23.93,24.33]){const g=be(w,-1.4,1.43+a()*.35);Ke(r,be(w+.09,-1.39,.67),g,.038,.023);for(let m=0;m<23;m++)u(g,m*2.4,.3+a()*.25,.078,.26+a()*.48,.14+m*.04,.735,8)}a=Oe(687629809);const f=be(7.5,-2.03,2.36);Ke(s,be(7.26,-1.85,1.37),f,.165,.121,9);for(let w=0;w<17;w++){const g=w*2.4,m=f.clone().add(Po(g,.48,.71-w*.056));Ke(r,f,m,.026,.015);for(let x=-8;x<=8;x++)u(m,g+x*.123,.69-.003*x*x,.047,.75-w*.044,.25+a()*.31,.33+a()*.29,4)}a=Oe(2770714907);for(let w=6.57;w<8.82;w+=.31)l(be(w,-1.3,1.38),w,.19,.24,.81);a=Oe(724199201);const c=be(11.84,-1.65,1.31);Ke(s,be(11.82,-1.54,.684),c,.14,.109,9);for(let w=0;w<19;w++){const g=w*2.4,m=.63+.15*a(),x=.95-.032*w;let M=c;for(let k=1;k<=20;k++){const D=k/20,P=c.clone().add(Po(g,m*D,x*D-.38*D*D));if(Ke(r,M,P,.009,.007,3),k>=3)for(const b of[-1,1])u(P,g+b*1.12,.176*Math.sin(D*2.99),.011,.088,.045,.24);M=P}}a=Oe(1164211280);for(const w of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])l(be(w,-1.53,.68),w,(w<14?1.51:.91)+.39*a(),.35,w<13?.81:.91);a=Oe(3090);for(const w of[12.03,12.57,13.07,13.62,14.07])l(be(w,-1.43,.68),w,1.39+a()*.38,.29);a=Oe(1925033327);const v=be(13.43,2.26,2.57);i(be(13.75,2.33,0),v,[be(13.04,2.37,3.15),be(13.79,2.13,2.96),be(13.39,1.76,3.34)]);const h=Le({key:"W1-garden",translucency:!0,surface:`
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
}`});h.side=Kt;const p=new _e(n.build(),h);p.name="W1-garden",p.castShadow=p.receiveShadow=!0,t.add(p);for(const[w,g,m]of[["W1-bark",r,e.bark],["W1-palmBark",s,e.palmBark]]){const x=new _e(g.build(),m);x.name=w,x.castShadow=x.receiveShadow=!0,t.add(x)}return t.userData.dispose=()=>{t.removeFromParent();for(const w of t.children)w instanceof _e&&w.geometry.dispose();h.dispose()},t}const No=ot(wt(0,0),[22.77,45.73]),T0=(e,o=0)=>se(No,e,-o);function u0(e,o){const[t,a]=Ve(No,e,o);return[t,-a]}const f0=e=>.85-.04*go((e-2)/42,0,1),n0=[1.35,2.8],K0=n0[0]-.38,Uo=e=>{const o=go((1.56-e)/.56,0,1);return n0[0]-(n0[0]-K0)*o*o},na=(e,o)=>He(e)-.39*go((o-1)/4.3,0,1);function xr(e,o){const[t,a]=u0(e,o);if(!(t<-2||t>53||a<-2.4||a>10.5)){if(t>44){const[n,r]=Qo(e,o);if(n>=Uo(r)&&n<=n0[1]&&r>=1&&r<=5.3)return na(n,r);if(n<=0&&Math.abs(r)<=1)return f0(t)}if(a<=1.85||$t(e,o)[0]<=2&&t<2)return f0(t)}}function br(e,o){const[t,a]=u0(e,o);if(t<-1.45||t>53||a<-1.83||a>10.5)return!1;if(t<47.75&&a<1.72)return!0;if(t<2){const[s,u]=$t(e,o);return s<2.35&&Math.abs(u)<.77}if(t<44)return!1;const[n,r]=Qo(e,o);return n<=.05&&Math.abs(r)<.76||n>Uo(r)+.2&&n<n0[1]-.2&&r>.65&&r<5.05}const Jt=.5,b0=Nt.steps.end+.65;function yr(e,o){const t=[],a=([ie,V],fe)=>[ie,fe,V],n=(ie,V,fe)=>a(se(e,ie,V),fe),r=(ie,V,fe)=>a(se(o,ie,V),fe),s=Nt.steps.width/2,u=Nt.steps.risers[0],d=Nt.steps.end,l=L0.planter.ring,i=a(l[5],0),f=a(l[4],0),c=a(l[3],0),v=n(u,-s,0),h=n(d,-s,Jt),p=n(b0,-s,Jt),w=n(b0,s,Jt),g=r(Fe.end,Fe.across[1],Jt),m=r(Fe.end,1.05,Jt),x=[-139.4,Jt,99.8],M=[-141.1,0,99.8],k=n(b0+1.6,-s,0),D=(ie,V,fe,ae)=>t.push([ie,V,fe],[ie,fe,ae]);D(v,h,x,i),t.push([i,x,f],[f,x,c]),t.push([c,x,m]),D(h,p,M,x),t.push([p,k,M],[M,m,x]);const P=a(Yt(nt,-1),He(nt)),b=34.18,T=a(Yt(b,-1),He(b)),C=a(Yt(b,-1.45),0);t.push([M,P,m],[M,C,P],[P,C,T]),D(c,m,g,r(.62,Fe.across[1],0));const Z=n(d,s,Jt),Y=n(b0,1.6,0);D(h,Z,w,p),D(p,w,n(b0+1.6,s,0),k),D(Z,w,Y,n(u,s,0)),t.push([w,Y,n(b0+1.6,s,0)]);const $=t.map(([ie,V,fe])=>{const ae=V[0]-ie[0],G=V[2]-ie[2],j=fe[0]-ie[0],H=fe[2]-ie[2],ce=ae*H-G*j,ye=V[1]-ie[1],me=fe[1]-ie[1],xe=(G*me-ye*H)/ce,Ae=(ye*j-ae*me)/ce,Ye=Math.hypot(xe,1,Ae),je=[xe/Ye,1/Ye,Ae/Ye];return{a:ie,b:V,c:fe,dx:ae,dz:G,ex:j,ez:H,det:ce,normal:je}});return{height(ie,V){if(!(ie<-146||ie>-135||V<87||V>102))for(const{a:fe,b:ae,c:G,dx:j,dz:H,ex:ce,ez:ye,det:me}of $){const xe=((ie-fe[0])*ye-(V-fe[2])*ce)/me,Ae=((V-fe[2])*j-(ie-fe[0])*H)/me;if(xe>=-1e-8&&Ae>=-1e-8&&xe+Ae<=1+1e-8)return(1-xe-Ae)*fe[1]+xe*ae[1]+Ae*G[1]}},draw(ie){for(const{a:V,b:fe,c:ae,det:G,normal:j}of $){const H=ce=>ie.vertex(ce,j,ce[0],ce[2]);ie.tri(H(V),H(G<0?fe:ae),H(G<0?ae:fe))}}}}const b1=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],Mr=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],Sr=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],kr=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],aa=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],zr=Mr;function y1(e){const[o,t,a,n]=hs(e);return(r,s,u=0)=>{if(r<o-u||r>a+u||s<t-u||s>n+u)return!1;if(e0(r,s,e))return!0;if(u>0){for(let d=0,l=e.length-1;d<e.length;l=d++)if(Z1(r,s,...e[l],...e[d])<u)return!0}return!1}}function sa(e){const o=e.water,t=Xo.area(o.map(([n,r])=>new st(n,r)));if(!Number.isFinite(t)||!t||o.some(([n,r],s)=>{const[u,d]=o[(s+1)%o.length],[l,i]=o[(s+2)%o.length];return u===n&&d===r||l===n&&i===r}))throw Error("Invalid water outline: "+e.id);const a=t<0?[...o].reverse():o;return{...e,water:a,wet:y1(a),apron:y1(e.deck)}}const en=sa({id:"north",centre:[-176.66,20.09],water:zr,deck:Sr,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),tn=sa({id:"middle",centre:[-128.57,91.95],water:kr,deck:aa,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),Pr=en.wet,Dr=tn.wet;function Gn(e,o){return en.apron(e,o)||tn.apron(e,o)}function ra(e){function o(a,n){e.beginPath();for(const[r,s]of a)e.lineTo(r,s);e.closePath(),e.fillStyle=n,e.fill()}function t(a,n){e.strokeStyle=n,e.lineWidth=a,e.stroke()}return{draw:o,edge:t}}function Tr(e,{deck:o,water:t}){e.save();const{draw:a,edge:n}=ra(e);a(o,"#00ff00"),n(.08,"rgba(0,255,115,0.29)"),a(t,"#ffff00"),n(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let r=0;r<8;r++)n(.72+r*.03,"#00000e");e.restore()}let hn;const ia=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function ca(){if(hn)return hn;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const t=1024/24,{draw:a,edge:n}=ra(o);for(const[s,u,d,l]of[[0,-189,8,en],[1024,-141,80,tn]]){if(o.save(),o.beginPath(),o.rect(s,0,1024,1024),o.clip(),o.setTransform(t,0,0,t,s-u*t,-d*t),o.lineJoin="round",!s){const i=n1.surfaces.find(f=>f.id==="north-pool-lawn");a(i.outline,"#004000");for(const f of n1.surfaces)if(f.finish==="crazy-paving"){f.outline&&a(f.outline,"#400000");for(const c of f.lines??[]){o.beginPath();for(const[v,h]of c)o.lineTo(v,h);n(f.width,"#400000")}}}Tr(o,l),o.restore()}const r=new Yn(e);return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=mo,hn=r,r}const[dn,M1]=Qt.gateway.points,io=ot(Qt.lane.from,[Qt.lane.to[0]-Qt.lane.from[0],Qt.lane.to[1]-Qt.lane.from[1]]),ho=ot(dn,[M1[0]-dn[0],M1[1]-dn[1]]),la=-Ve(ho,io.ox,io.oz)[1]/(ho.cx*io.ax+ho.cz*io.az),it=ot(se(io,la,0),[ho.cx,ho.cz]),at=ot(Gt.foot,[Gt.toward[0]-Gt.foot[0],Gt.toward[1]-Gt.foot[1]]),Ge=.6,mt=Gt.end,v0=Gt.risers,{foot:pn,toward:S1}=Nt.steps,xo=ot(pn,[S1[0]-pn[0],S1[1]-pn[1]]),At=ot(vo.axis.origin,vo.axis.along),Qn={id:"elena-south",name:"Calle Elena (south)",pts:[vo.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},Tt=ot(Fe.foot,[Fe.toward[0]-Fe.foot[0],Fe.toward[1]-Fe.foot[1]]),ua=yr(xo,Tt),e1=15.8,Y0=[-154.45,99.4],Vo=se(Tt,e1,0),Ze=ot(Y0,[Vo[0]-Y0[0],Vo[1]-Y0[1]]),kt=Math.hypot(Vo[0]-Y0[0],Vo[1]-Y0[1]),fa={id:"eva-west",name:"Calle Eva",pts:[Qn.pts[3],Fe.foot,se(Tt,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},ha={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],Y0],hw:.85,front:2.3,walk:[0,99],kind:2},jt=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[Qt.lane.from,Qt.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},Qn,ha,fa],qe=ot(zt.frame.origin,zt.frame.along),Mt=zt.frame.length,Te=zt.frame.halfWidth,Me=zt.level.rise,po=Me+2.65,r0=.087,Bo=.94,Z0=.94,t1=zt.doors.map(e=>{const o=Math.max(e.along,zt.level.rampLength+Z0+.26+e.width/2),t=e.width/2+.26+Z0/2;return{...e,along:o,bays:[o-t,o+t]}});function qn(e,o,t=0){return Math.abs(o)<=Te+Bo-t&&t1.some(a=>a.side*o>0&&a.bays.some(n=>Math.abs(n-e)<Z0/2-t))}const Do=w0.points.map(([e,o])=>Ve(qe,e,o)),et={a0:Mt,a1:(Do[0][0]+Do[1][0])/2,hw:Math.abs(Do[0][1]-Do[1][1])/2},Er={a0:-1.6},lt={a0:et.a1,a1:et.a1+5,hw:1.7,path:.95},tt=ot([-170.75,68.45],[.3,.954]),Ct=1.15,vt=7.4,$e=1.45,Ft=Ge+2.85,Rn=[-176.66,20.09],In=[-128.57,91.95],Cr=-.16,Ee={x0:-185,x1:-168.3,z0:10.6,z1:29.4},pt=[{id:"walk-apron",f:qe,a0:Er.a0,a1:.02,c0:-Te,c1:Te,kind:1,y:0},{id:"walkway",f:qe,a0:0,a1:Mt,c0:-Te,c1:Te,kind:2,y:Me},{id:"walk-court",f:qe,a0:et.a0,a1:et.a1,c0:-et.hw,c1:et.hw,kind:2,y:Me},{id:"miguel",f:tt,a0:0,a1:vt,c0:-$e,c1:$e,kind:2,y:Ge},{id:"junction",f:ot([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:qe,a0:lt.a0,a1:lt.a1-.5,c0:-.95,c1:lt.path,kind:1,y:Me},{id:"miguel-return",f:Ze,a0:-.25,a1:kt,c0:-1.27,c1:1.27,kind:2,y:Ge}];function Ar(e,o){if(e<0)return 0;const{rampAcross:t,rampLength:a,risers:n}=zt.level;return o>t[0]?Math.min(1,e/a)*Me:Me*n.filter(r=>e>=r).length/n.length}function Gr(e,o){return e<0?0:e>=Fe.end?.5+(Ge-.5)*Math.min(1,(e-Fe.end)/(e1-Fe.end)):o>=Fe.across[0]&&o<=Fe.across[1]?.5*Fe.risers.filter(t=>e>=t).length/Fe.risers.length:.5*e/Fe.end}function da(e,o){const t=ys(e,o);if(t!==void 0)return t;const a=gs(e,o);if(a!==void 0)return a;const n=Ps(e,o);if(n!==void 0)return n;const r=xr(e,o);if(r!==void 0)return r;const[s,u]=Ve(qe,e,o);if(s>=0&&s<=Mt&&Math.abs(u)<=Te)return Ar(s,u);if(qn(s,u))return Me+r0;if(s>Mt&&s<=et.a1&&Math.abs(u)<=et.hw||s>et.a1&&s<=lt.a1+.3&&Math.abs(u)<=lt.hw+.3)return Me;const[d,l]=Ve(xo,e,o);if(d>=0&&d<=Nt.steps.end&&Math.abs(l)<=Nt.steps.width/2)return Jt*Nt.steps.risers.filter(x=>d>=x).length/Nt.steps.count;const i=ua.height(e,o);if(i!==void 0)return i;const[f,c]=Ve(at,e,o);if(f>0&&Math.abs(c)<2.2)return f>=mt?Ge:c>=Gt.across[0]?Ge*v0.filter(x=>f>=x).length/v0.length:Ge*f/mt;const[v,h]=Ve(Tt,e,o);if(v>=0&&v<e1+1.1&&Math.abs(h)<1.1)return Gr(v,h);const[p,w]=Ve(Ze,e,o);if(p>-.5&&p<=kt&&Math.abs(w)<1.4)return Ge;const[g,m]=Ve(tt,e,o);return g>-1&&g<vt+1&&Math.abs(m)<2||m0(ha,e,o).d<2?Ge:0}function m0(e,o,t){let a={d:1/0,s:0,side:0},n=0;for(let r=0;r+1<e.pts.length;r++){const s=e.pts[r],u=e.pts[r+1],d=u[0]-s[0],l=u[1]-s[1],i=Math.hypot(d,l);let f=((o-s[0])*d+(t-s[1])*l)/(i*i);f=Math.max(0,Math.min(1,f));const c=s[0]+d*f,v=s[1]+l*f,h=Math.hypot(o-c,t-v);h<a.d&&(a={d:h,s:n+f*i,side:Math.sign(d*(t-s[1])-l*(o-s[0]))}),n+=i}return a}function yt(e,o,t,a=0){const[n,r]=Ve(e.f,o,t);return n>=e.a0-a&&n<=e.a1+a&&r>=e.c0-a&&r<=e.c1+a}function ht(e,o,t,a,n){return[se(e,o,a),se(e,t,a),se(e,t,n),se(e,o,n)]}function qr(e,o){const t=[];for(let a=0;a+1<e.pts.length;a++){const n=e.pts[a],r=e.pts[a+1],s=r[0]-n[0],u=r[1]-n[1],d=Math.hypot(s,u),l=s/d,i=u/d,f=-i*o,c=l*o,v=.02;if(t.push([[n[0]-l*v+f,n[1]-i*v+c],[r[0]+l*v+f,r[1]+i*v+c],[r[0]+l*v-f,r[1]+i*v-c],[n[0]-l*v-f,n[1]-i*v-c]]),a>0){const h=[];for(let p=0;p<16;p++){const w=p/16*Math.PI*2;h.push([n[0]+Math.cos(w)*o,n[1]+Math.sin(w)*o])}t.push(h)}}return t}function qt(e,o,t,a){const n=o.map(([r,s,u])=>[r,a??s-t,u]);if(n.some((r,s)=>!(r[1]<o[s][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(n[3],n[2],n[1],n[0]);for(let r=0;r<4;r++){const s=(r+1)%4;e.quad(n[r],n[s],o[s],o[r])}}function $o(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const t=o.length-1;for(let f=1;f<=t;f++){const c=o[f-1],v=o[f];for(let h=0;h<4;h++){const p=(h+1)%4;e.quad(c[h],c[p],v[p],v[h])}}const[a,n,r,s]=o[0];e.quad(s,r,n,a);const[u,d,l,i]=o[t];e.quad(u,d,l,i)}function k1(e,o){$o(e,o.map(({left:t,right:a,base:n,top:r})=>{if(!(r>n)||t[0]===a[0]&&t[1]===a[1])throw Error("Wall needs positive height and width");return[[t[0],n,t[1]],[t[0],r,t[1]],[a[0],r,a[1]],[a[0],n,a[1]]]}))}function _n(e,o,t,a,n,r=[]){if(!(a>t))throw Error("Wall needs positive thickness");const s=[n,...r].map((f,c)=>{const v=f[0],h=f.at(-1);h&&v[0]===h[0]&&v[1]===h[1]&&(f=f.slice(0,-1));const p=Lo(f);if(!p)throw Error("Empty wall contour");return p>0==(c===0)?f:[...f].reverse()}),u=([f,c],v)=>{const[h,p]=se(o,f,v);return[h,c,p]},d=s.map(f=>f.map(([c,v])=>new st(c,v))),l=Xo.triangulateShape(d[0],d.slice(1)),i=s.flat();for(const f of[-1,1]){const c=e.vertexCount,v=[o.cx*f,0,o.cz*f];for(const h of i)e.vertex(u(h,f<0?t:a),v,...h);for(const[h,p,w]of l)f>0?e.tri(c+h,c+p,c+w):e.tri(c+h,c+w,c+p)}for(const f of s)f.forEach((c,v)=>{const h=f[(v+1)%f.length];e.quad(u(c,t),u(h,t),u(h,a),u(c,a))})}const Rr=()=>Le({key:"eva-mat",surface:`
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
}`}),Ir=()=>Le({key:"eva-cover",surface:`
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
}`});function pa(e,o,t){const a=Oe(2708),n=e(Le({key:"eva-leaf",params:{side:Kt},translucency:!0,surface:`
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
}`})),r=e(o.bark),s=new O(0,1,0),u=b=>b.toArray();function d(b,T,C,Z=C*.65){Z=Math.max(Z,.0035);const Y=T.clone().sub(b).normalize(),$=Y.clone().cross(Math.abs(Y.y)>.96?new O(1,0,0):s).normalize(),ie=Y.clone().cross($),V=C>.036?8:3;let fe=b.clone().addScaledVector($,C),ae=T.clone().addScaledVector($,Z);for(let G=1;G<=V;G++){const j=Math.PI*2*G/V,H=$.clone().multiplyScalar(Math.cos(j)).addScaledVector(ie,Math.sin(j)),ce=b.clone().addScaledVector(H,C),ye=T.clone().addScaledVector(H,Z);r.quad(u(fe),u(ce),u(ye),u(ae)),C>.024&&(r.quad(u(b),u(ce),u(ce),u(fe)),r.quad(u(T),u(ae),u(ae),u(ye))),fe=ce,ae=ye}}function l(b,T,C,Z,Y,$=0,ie=a,V=1){if(C<.001)return;const fe=Math.cos(T),ae=Math.sin(T),G=b.clone().add(new O(fe*C,Z,ae*C*V)),j=b.clone().lerp(G,.49);j.y+=C*.21,n.seed=$+ie();for(const H of[-1,1]){const ce=j.clone().add(new O(ae*Y*H,-Y*.38,-fe*Y*H*V)),ye=b.clone().lerp(G,.81).add(new O(ae*Y*H*.66,C*.08,-fe*Y*H*V*.66));n.quadUV(u(b),u(ce),u(ye),u(G),[.5,0],[.5+H*.5,.48],[.5+H*.33,.81],[.5,1])}}function i(b,T,C,Z=0,Y=1){const $=a()*6;for(let ie=0;ie<C;ie++){const V=T*(.51+.6*a());l(b,$+ie*2.4,V,V*(a()*1.9-.96),V*(Z?.43:.24),Z,a,Y)}}function f(b,T,C,Z,Y=0){const $=r.idx.length,ie=n.idx.length;for(let V=0;V<Z*(.55+t*.45);V++){const fe=V*2.4,ae=C*Math.sqrt(a()),G=b.clone().add(new O(Math.cos(fe)*ae,T*(.5+a()*.51),Math.sin(fe)*ae));d(b,G,.009,.003);for(let j=1;j<=3;j++)i(b.clone().lerp(G,j/3),.089+C*.13,6);Y&&a()<.23&&i(G,.048,7,Y)}b.x>K0-C-.12&&b.x<n0[1]+C+.12&&b.z>1&&(r.idx.length=$,n.idx.length=ie)}for(const[b,T]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let C=b;C<T;C+=.14)f(new O(C,He(C)+.05,1.31),.35+a()*.059,.137,9);for(let C=b+.51;C<T;C+=1.26+a()*.75)f(new O(C,He(C)+.05,2.1+a()*.49),.4+a()*.48,.31,18,1)}for(const[b,T]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let C=b;C<T;C+=.26)f(new O(C,b>32?.66:He(b)+.26,b>32?-2.067:-1.26),.46+a()*.36,.17,14,a()<.5?2:1);function c(b,T,C,Z,Y){const $=b.clone().add(new O(Math.cos(T)*C,C*(.31+a()),Math.sin(T)*C));if(b.x<22?(Z===3&&($.y+=.76*C),$.z=Math.max(-1.24,Math.min($.y<2.98?-.99:.72,$.z))):$.z=Math.max(-3.19,Math.min(-2.28,$.z)),Y>.035){const ie=b.clone().lerp($,.43);ie.y-=.09*C,ie.x+=.11*C*Math.sin(T),d(b,ie,Y,Y*.83),d(ie,$,Y*.83,Y*.64)}else d(b,$,Y,Y*.64);if(Z)for(let ie=0;ie<3;ie++)c($,T+ie*2.1+a(),C*.66,Z-1,Y*.56);else{const ie=b.x<22?.315:.263;for(let V=0;V<4;V++)i(b.clone().lerp($,.25*(V+1)),ie,9)}}const v=new O(31.47,.82,-3.05),h=e(o.pot);for(let b=0;b<20;b++){const T=(C,Z,Y)=>[v.x+Math.cos(C*Math.PI/10)*Z,Y,v.z+Math.sin(C*Math.PI/10)*Z];h.quad(T(b,.18,.82),T(b,.265,1.24),T(b+1,.265,1.24),T(b+1,.18,.82)),h.quad(T(b,.27,1.19),T(b,.27,1.26),T(b+1,.27,1.26),T(b+1,.27,1.19)),e(o.soil).quad(T(b,0,1.24),T(b+1,.27,1.24),T(b+1,.27,1.24),T(b,.27,1.24))}const p=new O(31.31,2.14,-2.91);d(v,p,.042);for(let b=0;b<8;b++)c(p,b*2.4,.23+.03*b,1,.018);f(new O(31.47,1.21,-3.05),.32,.21,14);const w=new O(17.34,.87,-1.31),g=new O(17.04,2.73,-1.03),m=new O(17.37,1.63,-1.26),x=[[w,.135],[w.clone().lerp(m,.68),.111],[m,.11],[m.clone().lerp(g,.22),.099],[g,.078]];for(let b=0;b<12;b++){let T=function(C,Z){const[Y,$]=x[C],ie=Z*Math.PI/6;return u(Y.clone().add(new O(Math.cos(ie)*$,0,Math.sin(ie)*$)))};for(let C=1;C<x.length;C++)r.quad(T(C-1,b),T(C,b),T(C,b+1),T(C-1,b+1));r.quad(u(g),T(4,b+1),T(4,b+1),T(4,b))}for(const b of[-1,1]){const T=m.clone().lerp(g,b<0?.39:.68),C=T.clone().add(new O(b*.24,.32,.055)),Z=C.clone().add(new O(b*.46,.43,.19));d(T,C,.069,.054),d(C,Z,.057,.039),c(Z,b<0?2.7:.31,.58,2,.039)}for(let b=0;b<12;b++)c(g,b*2.4,.32+a()*.2,2,.028);for(let b=0;b<6;b++)c(g,b*1.04,.73+a()*.36,3,.081);for(let b=0;b<5;b++){const T=new O(8.97+a()*.77,.83,-2.98+a()*.5),C=T.clone().add(new O(a()*.48-.24,1.1+a(),a()*.54-.27));d(T,C,.094,.063);for(let Z=0;Z<9;Z++){const Y=.5+b*.82+Z*Math.PI+.24*a(),$=C.clone().add(new O(Math.cos(Y)*a()*.83,.32+a()*.76,Math.sin(Y)*a()*.87));d(C,$,.03,.015);const ie=.29+a()*.73,V=.53+a()*.91,fe=.213+a()*.14;n.seed=.18+a()*.77;const ae=Math.cos(Y),G=Math.sin(Y);for(const j of[-1,1]){let H=$,ce=$.clone().add(new O(G*.005*j,0,-ae*.005*j));for(let ye=1;ye<=9;ye++){const me=ye/9,xe=fe*Math.pow(Math.sin(Math.PI*me),.56),Ae=.24*Math.sin(me*Math.PI),Ye=$.clone().add(new O(ae*ie*me,V*me+Ae,G*ie*me)),je=Ye.clone().add(new O(G*xe*j,-xe*(.35+.27*Math.sin(me*11+b)),-ae*xe*j)),We=(ye-1)/9;if(ye===1||ye===9||(Z+3*b+ye*2+j)%13!==0)n.quadUV(u(H),u(Ye),u(je),u(ce),[.5,We],[.5,me],[.5+.5*j,me],[.5+.5*j,We]);else{const Ce=ce.clone().lerp(je,.8);n.quadUV(u(H),u(Ye),u(Ce),u(ce),[.5,We],[.5,me],[.5+.5*j,me],[.5+.5*j,We])}H=Ye,ce=je}}}}const M=Oe(2706);function k(b){let T=b;const C=3+Math.floor(M()*5);for(let Z=0;Z<C;Z++){const Y=T.clone().add(new O(M()*.13-.065,-.108,-.027));d(T,Y,.008,.006);for(let $=0;$<6;$++){const ie=.086+M()*.105;l(Y,$*2.4+Z,ie,ie*(M()-.72),ie*.32,0,M)}T=Y}}function D(b,T,C,Z,Y=1){const $=(V,fe,ae,G=0)=>i(V,fe,ae,G,Y),ie=b.clone().lerp(T,.68);b.x>33&&ie.set(34.25,2.98,-2.12),ie.x-=.16,d(b,ie,.032),d(ie,T,.024);for(let V=0;V<6;V++){const fe=.28+.12*V,ae=b.clone().lerp(ie,fe),G=V%2?1:-1,j=ae.clone().add(new O((.09+a()*.21)*G,.21+a()*.19,(b.z>0?-.06:.06)*Y));for(let H=1;H<=3;H++){const ce=ae.clone().lerp(j,H/4),ye=ce.clone().add(new O(G*(.06+.17*a()),a()*.29-.095,(b.z>0?-1:1)*.085*Y));d(ce,ye,.005,.002),$(ye,.165,6),Z&&V>2&&a()<.42&&$(ye,.065,6,Z)}d(ae,j,.009),$(j,.177,9),$(ae,.126,6)}for(const V of[-1,1]){let fe=T;for(let ae=1;ae<=12;ae++){const G=T.clone().addScaledVector(C,ae*V/12);G.y+=.13*Math.sin(ae*.75)+.16*Math.sin(ae*.49+b.x)-.095*a(),d(fe,G,.014),G.z>3&&G.x>7.45&&G.x<14.2&&ae%2===0&&k(G);for(let j=0;j<6;j++){const H=G.clone().add(new O(a()*.38-.19,a()*.66-.36,(a()*.36-.18)*Y));d(G,H,.004),$(H,.194,8),$(G.clone().lerp(H,.49),.154,5),Z&&a()<.71&&$(H,.099,9,Z)}fe=G}}}for(const[b,T,C]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])D(new O(b,He(b),T),new O(b,He(b)+2.06,T-.04),new O(b===16.63?1.34:b===22?1.02:1.81,0,0),C);D(new O(27.6,.94,.94),new O(27.6,2.78,.935),new O(.78,0,0),1,.165),D(new O(28.87,.86,-1.22),new O(28.68,3.68,-1.19),new O(1.49,0,0),1),D(new O(33.73,.66,-2.05),new O(34.33,3.38,-.89),new O(0,0,1.32),1),D(new O(11.27,.77,-5.43),new O(11.24,2.67,-4.58),new O(0,0,1.68),1),D(new O(24.05,.63,1.69),new O(24.09,2.74,2.16),new O(0,0,.94),1);for(let b=32.2;b<34.1;b+=.13){const T=new O(b,.68,-2.03);for(let C=0;C<13;C++)l(T,C*2.4,.18+a()*.21,.08+a()*.36,.019)}for(let b=16.58;b<20.63;b+=.3){const T=new O(b,He(16.3)+.295,-1.13);for(let C=0;C<9;C++)l(T,C*2.4,.088+a()*.15,.15+a()*.21,.012)}for(const b of[18.52,20.86]){const T=new O(b,.65,4.1);d(T,T.clone().addScaledVector(s,2.54),.048);for(let C=0;C<10;C++)f(T.clone().addScaledVector(s,.236*C),.36,C>7?.12:.23,13)}const P=new O(17.86,3.17,3.82);d(new O(18,.65,3.82),P,.103,.082);for(let b=0;b<14;b++){const T=b*2.4,C=Math.cos(T),Z=Math.sin(T);let Y=P;for(let $=1;$<=17;$++){const ie=$/17,V=P.clone().add(new O(C*ie*1.43,2.37*ie-(1.1+b*.128)*ie*ie,Z*ie*1.43));d(Y,V,.013*(1-ie*.8));for(const fe of[-1,1])l(V,T+fe*1.24,.38*Math.sin(Math.PI*ie)+.04,-.215*ie,.032);Y=V}}for(const b of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])f(new O(b,He(16.3)+.28,-1.25),.57+a()*.32,.146,18);for(const b of[5.81,7.19,18.76,20.64])for(let T=0;T<5;T++)f(new O(b,He(b)+.05,1.47+T*.125),.25+a()*.13,.092,7)}const _r=`
  if (elena) {
    float radius = length(vec2(lp.x - 8.25, abs(lp.y) - 1.0));
    float shade = 0.7 * (1.0 - smoothstep(0.18,0.55,radius));
    shade += 0.43 * smoothstep(8.4,9.8,lp.x) * smoothstep(0.32,0.93,abs(lp.y));
    shade += 0.24 * smoothstep(1.42,1.65,abs(lp.y));
    if (elenaHall) {
      // Tight contact cores under the two large pots and four court pots.
      vec2 pair = lp.y < 0.0 ? vec2(9.55,11.15) : vec2(10.08,11.55);
      vec2 d = abs(pair - lp.x);
      float small = length(vec2(min(d.x,d.y),abs(lp.y)-0.93));
      shade += 0.23 * (1.0 - smoothstep(0.135,0.24,radius));
      shade += 0.46 * (1.0 - smoothstep(0.08,0.29,small));
      shade += 0.25 * smoothstep(1.57,1.65,abs(lp.y));
      shade = min(0.94,shade);
    }
    c *= 1.0 - shade;
    glaze *= 1.0 - shade;
    if (glaze > 0.0) {
      vec3 ray = reflect(normalize(wp - cameraPosition), vec3(0,1,0));
      vec2 axis = uCoverA[0].zw;
      float da = dot(ray.xz,axis);
      float dc = dot(ray.xz,vec2(-axis.y,axis.x));
      float dist = (da > 0.0 ? 8.8 - lp.x : lp.x) / max(0.01, abs(da));
      float off = lp.y + dc * dist;
      float blur = 0.4 + rough * dist;
      float light = exp(-off*off/(blur*blur)) * (1.0 - smoothstep(1.8,3.0+blur,ray.y*dist));
      vec3 reflection = vec3(0.78,0.89,1.02) * light;
      if (elenaHall) {
        // Narrow sky between the shrubs. A softer, warm band comes from
        // the sunlit plaster flanking it. The wear field breaks up both.
        float width = 0.40 + rough * 0.39 * max(dist,0.0);
        float sky = exp(-off*off/(width*width)) * (1.0 - smoothstep(1.6,2.9+width,ray.y*dist));
        float sun = 1.0 - 0.55 * uSkyWarm;
        vec3 tint = mix(vec3(0.79,0.92,1.08),vec3(1.0,0.84,0.61),uSkyWarm);
        float intensity = da > 0.0 ? 5.1 : 1.85;
        reflection = sun * (vec3(1.0,0.84,0.64) * light * 0.68 + tint * sky * intensity);
      }
      s.emissive += reflection * glaze * smoothstep(0.0,0.75,abs(da)) * smoothstep(0.0,1.0,dist);
    }
  }
`,[Fr,To]=H0,Lr=`
  vec2 offsetMP=wp.xz-vec2(${we(l0.ox)},${we(l0.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${we(l0.ax)},${we(l0.az)})),
               dot(offsetMP,vec2(${we(l0.cx)},${we(l0.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${we(B0.paving.along[0])} && mp.x<${we(H0[0].a)} &&
       mp.y>=${we(B0.paving.across[0])} && mp.y<=${we(B0.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${H0.map(({a:e,b:o,l:t,r:a,t:n,s:r})=>`
    if(mp.x>=${we(e)} && mp.x<${we(o)}) bounds=mix(vec2(${we(t)},${we(n)}),vec2(${we(a)},${we(r)}),(mp.x-${we(e)})/${we(o-e)});`).join("")}
    bool apron=mp.x>=${we(un.along[0])} && mp.x<${we(un.along[1])} && mp.y<${we(un.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${we(En.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${we(To.a)} && mp.x<${we(To.b)})
        right=mix(${we(Fr.s)},right,smoothstep(${we(To.a)},${we(To.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${we(En.columns)}*pitch/(right-bounds.x),mp.x-${we(H0[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,jr=new gt(qe.ox,qe.oz,qe.ax,qe.az),va=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function z1(e=new ke(1,1,1),o="stucco"){return Le({key:o,uniforms:{uTint:{value:e},uWalkF:{value:jr},uStains:Pe.uStains},surface:va+`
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
}`})}function Wr(){return Le({key:"painted",surface:va+`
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
}`})}const ma=`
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
      col = mix(vec3(.35,.091,.032),vec3(.55,.178,.062),seed);
      col *= .78 + .44 * wear + .16 * grain;
      col = mix(col,vec3(.63,.37,.17),lip * (.09 + .18 * wear));
    }
  }
  h = (smoothstep(0.0,0.005,joint) * 0.0014 + wear * 0.00065) * resolved(0.014);
  rough = mix(0.19 + 0.14 * wear + 0.05 * seed,0.86,grout);
  glaze = (1.0 - grout) * (0.42 + 0.32 * wear);
  return mix(col, hall ? vec3(.64,.54,.39) : vec3(0.38,0.31,0.24), grout * resolved(0.018));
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
  vec2 q = m / .019;
  vec2 cell = floor(q);
  vec2 id = cell;
  vec2 delta = vec2(0.);
  float nearest = 4.;
  for (int y=-1; y<=1; ++y) for (int x=-1; x<=1; ++x) {
    vec2 candidate = cell + vec2(float(x),float(y));
    vec2 d = q - candidate - .25 - .5 * hash22(candidate);
    float d2 = dot(d,d);
    if (d2 < nearest) { nearest = d2; id = candidate; delta = d; }
  }
  // Keep the larger motif visible even when the individual stones
  // fall below a pixel along the receding floor.
  float detail = 1.0 - smoothstep(.009,.036,g_fw);
  vec2 centre = m - .019 * delta * detail;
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
  float d = length(uv * vec2(1.88,3.75)) + .3*(seed.y-.5);
  float aa = clamp(g_fw * 1.6 / .019,.09,.92);
  float stone = 1.0 - smoothstep(.95-aa,.95+aa,d);
  float pale = 1.0-smoothstep(.005,.021 + .25*g_fw,line);
  vec3 rock = mix(vec3(.046,.029,.021),vec3(.245,.195,.14),seed.y);
  vec3 cream = vec3(.99,.88,.65);
  rock = mix(rock,cream,pale);
  rough = .88;
  h = .002 * max(1.-d*d,0.) * detail;
  vec3 mortar = vec3(.83,.73,.53) * (.88+.24*seed.x);
  // Filter the petal arcs separately from the 19 mm individual stones.
  // From the west return the whole mat is only about 20 pixels deep.
  float band = min(line,abs(min(margin.x,margin.y)-.033));
  float blur = clamp(g_fw*.45,.006,.047);
  float motif = 1.-smoothstep(.005,.021+blur,band);
  vec3 filtered = mix(vec3(.38,.313,.223),cream,.92*motif*resolved(.36));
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
`;function Nr(e){return Le({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:ca()}},surface:ma+J1+vs+`
uniform vec4 uLaneA[${Qe.segments}]; uniform vec4 uLaneB[${Qe.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${Qe.rectangles}]; uniform vec4 uRectB[${Qe.rectangles}]; uniform vec4 uRectC[${Qe.rectangles}];
uniform vec4 uMatA[${Qe.mats}];
${ia}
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
  float clayEdge = 10.0;
  float apronEdge = 10.0;
  float best = 9.0;
  for (int i = 0; i < ${Qe.segments}; i++) {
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
  for (int i = 0; i < ${Qe.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${we(qe.ox)},${we(qe.oz)})) < 0.01;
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
    kind=eva.x<${we(Ne.ramp.end)} && eva.y>=${we(Ne.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${we(Ne.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${we(St.miguelInset)};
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
    float pitch = upperEva ? ${we(Ne.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${we(St.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${we(St.aggregate)} : 0.115;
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
  for (int i = 0; i < ${Qe.mats}; i++) {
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
  ${_r}
  ${Lr}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function Ur(e="terracotta"){return Le({key:e,surface:ma+`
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
}`})}function Vr(){return Le({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function Br(){return Le({key:"roof",surface:`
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
}`})}function Eo(e=new ke(.28,.14,.07),o="timber"){return Le({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
  s.rough = 0.48 + 0.2 * grain - .16*door;
  s.height = rings * 0.0004 + grain * 0.0008;
  s.clear = 0.35 * (1.0 - bleach);
  s.ccRough = 0.3;
  return s;
}`})}function Fn(e,o){return Le({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function $r(){return Le({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function Hr(){const e=Le({key:"awning",surface:`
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
}`});return e.side=Kt,e}function vn(e="leaves",o=.55){const t=Le({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return t.side=Kt,t}function P1(e=new ke(.2,.15,.11),o="bark"){return Le({key:o,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function Or(){return Le({key:"pot",surface:`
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
}`})}function Ho(e=null,o=new ke(.78,.78,.74),t="ceramic"){return Le({key:t,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function Yr(){return Le({key:"coping",surface:`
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
}`})}function Xr(){return Le({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function Kr(){return Le({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function Zr(){return Le({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function Jr({centre:e,depths:o,steps:t}){return Le({key:"water",uniforms:{uBasin:{value:new gt(...e,...o)},uFlight:{value:t?new gt(...t.start,...t.forward):new gt},uBend:{value:new O(...(t==null?void 0:t.bend)??[0,0],t!=null&&t.bend?2:t?1:0)}},physical:!0,surface:`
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
}`})}function Qr(){return Le({key:"pooltile",physical:!0,surface:`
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
}`})}function D1(e=6){return Le({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function ei(){const e=Le({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=Kt,e}function G0(e,o){return Le({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function ti(){return Le({key:"coir",surface:`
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
}`})}function oi(){return Le({key:"soilmound",surface:`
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
}`})}function ni(e,o,t){const a=e.painted,n=e.ironBlack,r=e.timberDark;t(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),t(n,33.15,33.4,.193,.21,1.76,1.8),t(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),t(e.brass,33.24,33.29,.193,.21,1.615,1.65),$o(o(a),Array.from({length:25},(i,f)=>{const c=-5.22+f*.052,v=2.98-.4*(c+4.6)**2;return[[11.72,2.69,c],[11.72,v,c],[11.36,v,c],[11.36,2.69,c]]}));for(let i=0;i<12;i++){const f=-5.074+i*.079;t(r,11.51,11.55,f,f+.075,.805,2.73)}t(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const i of[-5.66,-3.39]){t(a,11.65,11.78,i-.63,i+.63,4,5.92),t(r,11.63,11.66,i-.5,i+.5,4.1,5.72);for(let f=0;f<24;f++)t(r,11.592,11.633,i-.48,i+.48,4.11+f*.066,4.161+f*.066);t(a,11.55,11.79,i-.66,i+.66,5.73,5.85)}function s(i,f,c,v,h,p,w){const g=i-c/2,m=i+c/2,x=(D,P,b,T,C,Z,Y)=>t(D,P,b,f+(p>0?T:-C),f+(p>0?C:-T),v+Z,v+Y),M=w==="gate";M||x(e.glass,g,m,0,.035,0,h);for(const D of[g-.06,m])x(a,D,D+.06,-.012,M?.11:.122,-.04,h+.065);if(x(a,g-.09,m+.09,0,.11,h,h+.085),x(e.terracotta,g-.08,m+.08,0,.14,-.04,0),w==="grille"){for(let D=g;D<=m;D+=.106)x(n,D,D+.016,.118,.134,0,h);for(const D of[0,.19,h*.53,h-.18,h-.025])x(n,g,m,.104,.126,D,D+.024);for(const D of[g,m-.032])x(n,D,D+.032,.035,.14,0,h);x(r,i-.024,i+.024,.034,.06,0,h);return}const k=Math.ceil(c/.088);for(let D=0;D<k;D++){const P=g+D*c/k;x(D%5===1?e.timberBench:r,P,P+c/k-.003,.034,.063,.01,h)}for(const D of[g,i-.024,m-.048])x(r,D,D+.048,.06,.081,0,h);if(M){for(const D of[.01,h-.13])x(r,g,m,.064,.085,D,D+.112);x(e.brass,m-.14,m-.084,.064,.108,.89,1.04),x(e.steel,m-.22,m-.085,.106,.135,.96,.985)}else for(let D=.07;D<h-.06;D+=.06)x(r,g+.04,m-.04,.061,.09,D,D+.039)}s(12.43,-1.96,.89,.78,2.1,1,"gate"),s(6.5,3.58,.94,.77,1.92,-1,"gate"),s(19.7,4.54,1.54,.65,2,-1,"gate"),s(25.515,1.14,1,.57,2.1,-1,"gate"),s(29.245,1.92,1.05,.87,2.09,-1,"gate"),s(32.49,.61,.83,.57,2.1,-1,"gate");for(const[i,f,c]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])s(i,f,c,1.58,1.55,1,"grille");for(const[i,f,c]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])s(i,f,c,4.19,1.56,1,"shutter");for(const[i,f]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])s(i,f,1.38,4.05,1.63,-1,"shutter");for(const[i,f,c]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])t(a,i,f,c-.22,c+.108,6.18,6.36),t(a,i,f,c-.16,c+.045,6.36,6.47);t(a,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const i of[11.87,12.91])t(r,i,i+.078,-1.8,-1.38,2.89,2.99);t(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),t(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const i of[29.55,31.97]){const f=i<31;t(a,f?i-.03:32,f?29.68:32.18,-1.9,-1.635,.32,1.15),t(a,f?i:32,f?29.68:i+.17,-1.86,-1.67,1.15,3.2),t(a,i-.03,i+.2,-1.9,-1.64,1.57,1.606)}$o(o(a),Array.from({length:43},(i,f)=>{const c=Math.cos(Math.PI*(1-f/42)),v=30.845+1.155*c,h=3.12-.63*(1-Math.sqrt(1-c*c));return[[v,h,-2.08],[v,3.15,-2.08],[v,3.15,-1.765],[v,h,-1.765]]})),t(e.soil,27.25,27.94,.875,1.035,.82,.961),t(a,27.19,28,.832,.875,.42,.998);for(const i of[27.19,27.94])t(a,i,i+.06,.875,1.035,.42,.998);for(const[i,f]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])t(a,i,f,.947,1.08,.41,.91),t(a,i,f,.932,1.08,.91,.938);t(a,31.41,31.91,-3.501,-3.48,1.04,1.42),t(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),t(n,31.95,32.02,-1.88,-1.21,2.95,3.006),t(n,31.85,32.09,-1.46,-1.2,2.86,2.95),t(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),t(n,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const i of[31.86,32.056])for(const f of[-1.44,-1.226])t(n,i,i+.02,f,f+.02,2.58,2.89);const u=Fn(new ke(.19,.082,.054),"eva-oxide");u.name="oxidised-iron";const d=Ir();d.name="cast-lid";const l=o(d);for(let i=0;i<48;i++){let f=function(h,p){const w=29.99+Math.cos(h)*.192;return[w,He(w)+p,-.63+Math.sin(h)*.192]};const c=i*Math.PI/24,v=(i+1)*Math.PI/24;for(const h of[1,-1]){const p=h>0?.004:-.01,w=[0,h,0],g=l.vertex([29.99,He(29.99)+p,-.63],w,0,0),m=x=>l.vertex(f(x,p),w,.192*Math.cos(x),.192*Math.sin(x));l.tri(g,m(h>0?v:c),m(h>0?c:v))}l.quad(f(c,-.01),f(c,.004),f(v,.004),f(v,-.01))}for(const[i,f,c]of[[0,9.79,-1.06],[0,K0,1.06],[n0[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let v=i;v<f;v+=.54){const h=Math.min(f,v+.54);t(a,v,h,c-.06,c+.06,.21,He(v)+.114),t(a,v,h,c-.049,c+.049,He(v)+.112,He(v)+.124)}for(const i of[.45,26.08]){const f=He(i);for(let c=0;c<57;c++)t(u,i-.055,i+.055,-1+c*.035,-.982+c*.035,f-.004,f+.007);for(const c of[i-.066,i+.055])t(u,c,c+.011,-1,1,f-.008,f+.008)}for(const[i,f,c]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const v=He(i)+(i<4?.075:.007);t(u,i-c/2,i+c/2,f-c*.42,f+c*.42,v-.03,v),t(u,i-c*.46,i+c*.46,f-c*.38,f+c*.38,v,v+.004);for(let h=-5;h<=5;h++){const p=i+h*c*.075;t(u,p-.004,p+.004,f-c*.34,f+c*.34,v+.004,v+.006)}}for(const[i,f]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const c=He(i),v=i===1.8?2.83:.61;if(t(e.ironGreen,i-.065,i+.065,f-.065,f+.065,c,c+v),t(e.lanternPane,i-.11,i+.11,f-.11,f+.11,c+v-.16,c+v+.042),t(n,i-.133,i+.133,f-.133,f+.133,c+v+.04,c+v+.086),v>1){for(let h=0;h<9;h++){const p=.18-.017*h;t(n,i-p,i+p,f-p,f+p,c+v+.086+h*.02,c+v+.106+h*.02)}t(e.steel,i-.16,i+.16,f-.02,f+.086,c+2.28,c+2.39)}}}const ga=()=>Le({key:"eva-pressed-clay",surface:ps+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${we(Ne.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${we(Ne.face.porch)};
  bool tread=face==${we(Ne.face.tread)};
  float approach=smoothstep(${we(Ne.blendStart)},${we(Ne.end)},uv.x);
  float pitch=(porch||tread)?${we(Ne.porch.pitch)}:${we(Ne.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${we(Ne.porch.halfJoint)}:mix(${we(Ne.clay.halfJoint)},${we(Ne.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${we(Ne.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),wa=()=>Le({key:"eva-lime",surface:`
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
}`}),xa=()=>Le({key:"eva-earth",surface:`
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
}`});function ai(e,o=1,t=!0){const a=new Et;a.name="W2",a.position.set(ct.ox,0,ct.oz),a.rotation.y=Math.atan2(-ct.az,ct.ax);const n=ga(),r=wa(),s=xa(),u=new Map;function d(P){return u.has(P)||u.set(P,new Re),u.get(P)}function l(P,b,T,C,Z,Y,$){d(P).box(b,Y,C,T,$,Z)}function i(P,b,T,C,Z,Y=0,$=!1){const ie=[b,...so.filter(fe=>fe>b&&fe<T),T];function V(fe,ae){return[fe,He(fe)+Y,ae+($?Pt(fe):0)]}for(let fe=1;fe<ie.length;fe++){const ae=ie[fe-1],G=ie[fe];d(P).quadUV(V(ae,C),V(ae,Z),V(G,Z),V(G,C),[ae,C],[ae,Z],[G,Z],[G,C])}}let f=0;for(const P of Ne.drains)i(n,f,P-Ne.drainHalfWidth,-1,1),i(e.ironBlack,P-Ne.drainHalfWidth,P+Ne.drainHalfWidth,-1,1),f=P+Ne.drainHalfWidth;i(n,f,nt,-1,1,0,!0);const c=P=>{const[b,T]=Ve(ct,...se(Tt,Ne.ramp.end,-P));return[b,.5,T]};d(n).quadUV([nt,He(nt),Pt(nt)-1],[nt,He(nt),Pt(nt)+1],c(1.05),c(-1.05),[nt,-1],[nt,1],[nt+Ne.gate-Ne.ramp.end,1.05],[nt+Ne.gate-Ne.ramp.end,-1.05]),i(e.lawn,0,9.9,-6,-1,.07);for(const[P,b,T]of[[0,K0,3.6],[n0[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])i(s,P,b,1,T,.06);for(const[P,b,T]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){i(n,P,b,1,T);for(const C of[P-.11,b])l(r,C,C+.11,1.1,T,.25,He(C)+.115)}i(n,20.78,23.61,-1.5,-1),i(n,11.45,16.3,-1.82,-1),i(n,9.9,11.45,-5.15,-1),l(r,9.79,9.9,-6,-1,.26,He(9.9)+.12),i(s,9.9,11.45,-6,-5.15,.06),l(r,9.9,11.45,-5.25,-5.15,.26,.918),i(n,24.24,29.5,1,1.24),l(r,24.32,28.55,1.21,3.24,.3,.67);function v(P,b,T,C,Z=2){l(r,P,b,T,C,0,He((P+b)/2)+Z)}v(2.9,3.12,3.6,10.1);for(const P of[6.5,10.84,15.19])v(P,P+.19,3.71,10.4,1.86);v(2.9,6.025,3.49,3.71),v(6.975,15.19,3.49,3.71),v(15.19,15.41,3.6,4.72),v(15.19,18.9,4.51,4.73),v(20.5,24.25,4.51,4.73),l(e.timber,6.025,6.975,3.58,3.67,.73,2.69),l(e.timber,18.9,20.5,4.54,4.65,.6,2.68),v(11.66,11.86,-6.35,-1.801,5.7),v(11.45,11.69,-6.2,-5.075),v(11.45,11.69,-4.125,-1.78),l(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),v(11.69,11.92,-3.52,-1.8,5.68),v(12.94,16.3,-3.52,-1.8,5.68),l(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),l(r,11.92,12.94,-3.52,-1.8,2.91,6.45),l(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),v(16.3,20.78,-3.51,-1.5,5.65),v(23.61,29.54,-3.51,-1.49,5.72),l(r,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[P,b]of[[16.3,20.78],[23.61,29.54]]){l(e.painted,P,b,-1.5,-1,0,He(P)+.29);const C=He(P)+.29;l(s,P+.066,b-.066,-1.5+.01,-1.078,C,C+.022),l(r,P,b,-1.078,-.992,C,C+.067);for(const Z of[P,b-.066])l(r,Z,Z+.066,-1.5,-1.078,C,C+.067)}v(29.54,29.68,-3.51,-1.8,5.77),v(32,34.2,-3.51,-2.27,5.77),l(r,29.68,32,-3.51,-1.8,3.13,6.31);function h(P,b,T,C,Z,Y,$=Ne.face.tread){const ie=d(e.terracotta),V=[[P,Y,T],[P,Y,C],[b,Y,C],[b,Y,T]],fe=V.map(([G,,j])=>[G,Z,j]);ie.quad(fe[3],fe[2],fe[1],fe[0]);for(let G=0;G<4;G++){const j=(G+1)%4;ie.quad(fe[G],fe[j],V[j],V[G])}const ae=d(n);ae.seed=$,ae.quadUV([P,Y,T],[P,Y,C],[b,Y,C],[b,Y,T],[P,T],[P,C],[b,C],[b,T]),ae.seed=Ne.face.lane}h(29.68,32,-3.51,-1.8,.3,.82,Ne.face.porch),l(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),l(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),h(29.68,30.82,-1.57,-1.235,.68,.696),h(29.68,30.82,-1.8,-1.56,.804,.82);const p=(P,b)=>[P,He(P)+b,Pt(P)-1],w=(P,b)=>[[30.82,b,-1.8],p(30.82,P),p(32,P),[32,b,-1.8]];qt(d(e.painted),w(0,.805),0,.32);const g=Rr();g.name="porch-mat",qt(d(g),w(.015,.82),.015);for(const[P,b,T]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const C=(Y,$)=>[Y,He(Y),$],Z=Y=>Pt(Y)-1;d(n).quadUV(C(P,T),C(P,Z(P)),C(b,Z(b)),C(b,T),[P,T-Pt(P)],[P,-1],[b,-1],[b,T-Pt(b)])}function m(P,b,T,C,Z,Y){const $=(ie,V)=>[ie,He(ie)+Z,V];qt(d(Y),[$(P,C),$(P,Pt(P)-1-T),$(b,Pt(b)-1-T),$(b,C)],0,.25)}const x=34.18,M=(P,b)=>[P,He(P)+.19,b];m(32.08,x-.08,0,-2.27,.17,r),qt(d(s),[M(32.08,-2.27),M(32.08,Pt(32.08)-1.081),M(x-.08,Pt(x-.08)-1.081),M(x-.08,-2.27)],.02);for(const P of[32,x-.08])m(P,P+.08,0,-2.27,.24,r);const k=(P,b)=>[P,He(P)+.24,Pt(P)-1-b];qt(d(r),[k(32.08,.081),k(32.08,0),k(x-.08,0),k(x-.08,.081)],.07),m(x,nt,0,-1.96,.17,r),v(34.18,nt,-2.32,-1.91,2.27);const D=nt-32.94;d(r).obox(32.94+D/2,.85,.985,-.1724,D*1.024,1,0,2.78),i(n,29.5,nt,1,1.5,0,!0),v(24.24,25.01,1.04,1.23,2.08),v(26.02,28.65,1.04,1.23,2.08),v(24.24,24.44,1.23,3.43,2.08),v(24.24,28.65,3.14,3.43,5.68),l(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),$o(d(e.painted),Array.from({length:31},(P,b)=>{const T=24.82+b*.047,C=2.91-.31*(T-25.5)**2;return[[T,2.66,.98],[T,C,.98],[T,C,1.32],[T,2.66,1.32]]}));for(const P of[24.9,26.02])l(r,P,P+.11,.986,1.31,.32,2.69);for(const[P,b]of[[24.24,24.9],[26.13,28.42]])l(r,P,b,1.006,1.262,2.61,2.716);l(r,24.207,24.47,1.262,3.19,2.61,2.716),v(29.84,32.04,.99,3.43,5.68),l(r,28.65,29.84,1.04,3.42,3.01,6.26),l(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),l(e.painted,28.65,29.84,.93,1.96,.45,.71),l(e.painted,28.65,29.84,1.22,1.96,.71,.87),l(r,28.42,28.65,1.04,3.43,.42,6.26),l(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),l(r,32.04,32.94,.46,3.42,2.7,6.26),l(e.terracotta,32.04,32.94,.43,.66,.4,.57),l(r,31.91,32.04,.46,1.02,.31,6.26),l(r,32.94,33.05,.44,1.03,.31,6.26),h(28.65,29.84,.918,1.23,.71,.725),h(28.65,29.84,1.216,1.96,.87,.885),ni(e,d,l),t&&pa(d,e,o);for(const[P,b]of u){const T=new _e(b.build(),P);T.name=P===n?"W2-clay":P===r?"W2-lime":P===s?"W2-earth":"W2-"+(Object.keys(e).find(C=>e[C]===P)??(P.name||"leaves")),T.castShadow=T.receiveShadow=!0,a.add(T)}return a}function si(e,o){const t=new Et;t.name="W2-planting",t.position.set(ct.ox,0,ct.oz),t.rotation.y=Math.atan2(-ct.az,ct.ax);const a=new Map;pa(s=>(a.has(s)||a.set(s,new Re),a.get(s)),e,o);const n=new Set(Object.values(e)),r=Array.from(a,([s,u])=>{const d=new _e(u.build(),s);return d.name="W2-"+(Object.keys(e).find(l=>e[l]===s)??"leaves"),d.castShadow=d.receiveShadow=!0,t.add(d),d});return a.clear(),t.userData.dispose=()=>{t.removeFromParent();for(const s of r)s.geometry.dispose(),n.has(s.material)||s.material.dispose()},t}function mn(e,o,t,a,n,r=n*.86){const[s,u]=se(o,t,a);return{id:e,x:s,z:u,angle:Math.atan2(o.az,o.ax),along:n,across:r}}const{along:Co,across:Ao}=zt.pebbleMat,ba={id:"B0",lanes:jt,rectangles:pt,mats:[mn("walkway",qe,(Co[0]+Co[1])/2,(Ao[0]+Ao[1])/2,(Co[1]-Co[0])/2,(Ao[1]-Ao[0])/2),mn("inner",Ze,4.85,0,.76),mn("miguel",tt,4.9,0,.8)]};function gn(e){return{value:new gt(e.ox,e.oz,e.ax,e.az)}}function ri(e){const o=tr(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:gn(Tt),uSouth:gn(At),uGateway:gn(it),uDeck:{value:new gt(Ee.x0,Ee.x1,Ee.z0,Ee.z1)}}}function k0(e,o){const t=e.map(n=>n[0]),a=e.map(n=>n[1]);return{x0:Math.min(...t)-o,x1:Math.max(...t)+o,z0:Math.min(...a)-o,z1:Math.max(...a)+o}}function ya(e){return k0(e.flatMap(({x0:o,x1:t,z0:a,z1:n})=>[[o,a],[t,n]]),0)}const i0={cervantes:Xn(0),west:wt(2,0),eva:Yt(0),east:Yt(nt),south:t0(0,0),alberto:wt(N0,0)},E0=[{id:"B0",bounds:ro,joins:["cervantes","east","south","alberto"],surface:ba},{id:"E1",bounds:k0([i0.alberto,wt(Jo,0)],6),joins:["alberto"]},{id:"W1",bounds:k0([i0.west,i0.cervantes,wt(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:k0([T0(-2,-2),T0(-2,10.5),T0(53,-2),T0(53,10.5),i0.west,i0.eva],3),joins:["west","eva"]},{id:"W2",bounds:k0([i0.eva,i0.east],4),joins:["eva","east"]},{id:"MP2",bounds:k0(H0.flatMap(({a:e,b:o,l:t,r:a,t:n,s:r})=>[t0(e,t),t0(e,n),t0(o,a),t0(o,r)]),4),joins:["south"]}],co=ya(E0.map(e=>e.bounds)),ii={x0:-245,x1:-75,z0:-35,z1:135},Ma=ya([ii,Gs,k0([[co.x0,co.z0],[co.x1,co.z1]],12)]),ci=E0.flatMap(e=>e.surface?[e.surface]:[]);function li(e,o,t){const a=[{id:"W1",build:()=>wr(o,t)},{id:"W2",build:()=>si(o,t)}],n=new Set(E0.map(s=>s.id));if(n.size!==E0.length)throw Error("Duplicate section ID");for(const[s,[u,d]]of Object.entries(i0)){const l=E0.filter(i=>i.joins.includes(s));if(l.length!==2||l.some(({bounds:i})=>u<i.x0||u>i.x1||d<i.z0||d>i.z1))throw Error("Unpaired or uncovered join "+s)}const r=a.map(({id:s,build:u})=>{if(!n.delete(s))throw Error("Unknown or duplicate garden "+s);const d=E0.find(c=>c.id===s).bounds;let l;function i(){l==null||l.userData.dispose(),l=void 0}function f(c,v,h){const p=Math.hypot(Math.max(0,d.x0-c,c-d.x1),Math.max(0,d.z0-v,v-d.z1));if(!l&&p<=26)l=u(),e.add(l),l.updateWorldMatrix(!0,!0);else if(l&&p>(h?26:32))i();else return!1;return!0}return{update:f,release:i}});return{update(s,u,d=!1){let l=!1;for(const i of r)i.update(s,u,d)&&(l=!0);return l},dispose(){for(const s of r)s.release()}}}function ui(){const e=s1.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
float getShadowOrig(`;s1.shadowmap_pars_fragment=e.replace("float getShadow(",o)}function fi(e,o,t,a){const n=a??co,r=a??Ma,s=new O((n.x0+n.x1)/2,2,(n.z0+n.z1)/2);e.target.position.copy(s),e.target.updateMatrixWorld();const u=s.clone().addScaledVector(o,200);e.position.copy(u),e.updateMatrixWorld();const d=e.shadow.camera;d.position.copy(u),d.lookAt(s),d.updateMatrixWorld(!0);const l=d.matrixWorldInverse.copy(d.matrixWorld).invert(),i=a?[a]:E0.map(T=>T.bounds);let f=1/0,c=-1/0,v=1/0,h=-1/0;const p=new O;for(const T of i)for(const C of[T.x0-3,T.x1+3])for(const Z of[T.z0-3,T.z1+3])for(const Y of[a?-4:-.5,8])p.set(C,Y,Z).applyMatrix4(l),f=Math.min(f,p.x),c=Math.max(c,p.x),v=Math.min(v,p.y),h=Math.max(h,p.y);let w=1/0,g=-1/0;for(const T of[r.x0,r.x1])for(const C of[r.z0,r.z1])for(const Z of[a?-4:-1,14])p.set(T,Z,C).applyMatrix4(l),w=Math.min(w,-p.z),g=Math.max(g,-p.z);d.left=f,d.right=c,d.bottom=v,d.top=h,d.near=Math.max(.5,w-5),d.far=g+5,d.updateProjectionMatrix();const m=c-f,x=h-v,M=t/Math.max(m,x),k=Math.min(t,Math.max(256,Math.ceil(m*M/64)*64)),D=Math.min(t,Math.max(256,Math.ceil(x*M/64)*64));e.shadow.mapSize.set(k,D),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const P=d.far-d.near,b=Math.max(m,x)/t;return e.shadow.bias=-.05/P,e.shadow.normalBias=b*2.6,e.shadow.radius=1,Pe.uPcss.value.set(P,b,2*Math.tan(.265*Math.PI/180),14),{range:P,texelM:b}}const T1="villacana-pilot-settings-v2";class E1{constructor(o={}){Q(this,"value");Q(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem(T1)??"{}")}catch{}this.value={...p1,...t,...o},this.value.quality in D0||(this.value.quality=p1.quality)}set(o,t){if(this.value[o]!==t){this.value[o]=t;try{localStorage.setItem(T1,JSON.stringify(this.value))}catch{}for(const a of this.listeners)a(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function hi(){const{scene:e}=await new qa().loadAsync(Ka("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(h0.x,h0.soil-.012,h0.z),e.rotation.y=h0.turn*Math.PI/180,e.traverse(o=>{var n;if(!(o instanceof _e))return;const t=o.material,a=t.name==="banana-leaf";o.material=Le({key:t.name,params:{side:Kt,map:t.map,alphaTest:t.alphaTest},translucency:a,alphaTest:t.alphaTest,uniforms:{uAtlas:{value:t.map},uGlow:{value:t.emissiveMap??t.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(n=t.normalMap)==null||n.dispose(),o.material.addEventListener("dispose",()=>{var r;return(r=t.emissiveMap)==null?void 0:r.dispose()}),t.dispose()}),e}function di(e,o){const t=Oe(2446),a=o(e.bark),n=o(Le({key:"e1-garden",params:{side:Kt},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),r=Jn(t,.65,(c,v,h,p,w)=>Ke(a,c,v,h,p,w),(c,v,h,p,w,g,m)=>{const x=new O(-Math.sin(v),0,Math.cos(v)).multiplyScalar(p*.5),M=c.clone().add(new O(Math.cos(v)*h,w-g,Math.sin(v)*h)),k=c.clone().lerp(M,.48);k.y+=g*.26,n.seed=m,n.quad(ut(c),ut(k.clone().add(x)),ut(M),ut(k.sub(x)))}),{pollardedTree:s,floweringShrub:u,lantern:d}=i1.furtherNorthLawn,l=be(s.s,s.o,Ie+1.78);Ke(a,be(s.s,s.o,Ie),l,.21,.16,9);for(let c=0;c<7;c++){const v=be(s.s+.48*Math.cos(c*2.4),s.o+.46*Math.sin(c*2.4),Ie+2.25+t()*.44);Ke(a,l,v,.11,.064,8),r.shrub(v,c,.42,.21)}r.shrub(be(u.s,u.o,Ie),u.s,u.height,u.radius,1.2);for(const c of[-1,1])r.climber(be(104.2+c*.83,-4.35,Ie),be(104.2+c*.76,-4.38,1.43),be(104.2+c*1.63,-4.39,1.83),1.25);const i=o(e.ironGreen);Ke(i,be(d.s,d.o,Ie),be(d.s,d.o,d.height+Ie),.048,.033,10),Ke(i,be(d.s,d.o,d.height+Ie),be(d.s,d.o,d.height+Ie+.08),.09,.2,8),Ke(o(e.ceramicWhite),be(d.s,d.o,d.height+Ie+.08),be(d.s,d.o,d.height+Ie+.35),.15,.21,8),Ke(i,be(d.s,d.o,d.height+Ie+.35),be(d.s,d.o,d.height+Ie+.55),.26,.017,8);const f=o(e.timberGreen);for(const c of i1.candelabraCacti.items){const v=be(c.s,c.o,.88);Ke(a,be(c.s,c.o,-.36),v,c.trunkRadius,c.trunkRadius*.68,9);for(let h=0;h<22;h++){const p=h*2.4,w=(.12+.32*t())*c.spread,g=c.s+Math.cos(p)*w,m=c.o+Math.sin(p)*w*.68,x=be(g,m,1.5+t()*.61),M=be(g,m,c.height-.9*t());Ke(f,v,x,.105,.086,6),Ke(f,x,M,.091,.045,6);const k=be(g+.19*Math.cos(p),m+.19*Math.sin(p),x.y+.35);Ke(f,x,k,.071,.056,6),Ke(f,k,be(g+.19*Math.cos(p),m+.19*Math.sin(p),M.y-.26),.055,.027,6)}}return r}const pi=()=>Le({key:"e1-clay",surface:J1+`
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
}`});function vi(e,o){const t=new Et;t.name="E1";const a=new Map;function n(h){return a.has(h)||a.set(h,new Re),a.get(h)}function r(h,p,w){const[g,m]=wt(h,p);return[g,w,m]}function s(h,p,w,g,m,x,M,k=M){qt(n(h),[r(p,g,M),r(p,m,M),r(w,m,k),r(w,g,k)],0,x)}const u=n(o),d=[[N0,0],[N0+.5,-.012],[90.8,-.012],[93.1,Ie-.014],[128,Ie-.014],[130,0]];for(let h=1;h<d.length;h++){const[p,w]=d[h-1],[g,m]=d[h];u.quad(r(p,-6,0),r(p,-5,w),r(g,-5,m),r(g,-6,0)),u.quad(r(p,-5,w),r(p,2,w),r(g,2,m),r(g,-5,m)),u.quad(r(p,2,w),r(p,3,0),r(g,3,0),r(g,2,m))}s(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const l=pi();s(l,N0,no,-.95,.95,-.4,0),s(l,no,fo,ao,.95,-.4,0,Ie);for(const[h,p]of[no,S0[1],S0[0]].entries()){const w=[S0[1],S0[0],fo][h],g=F0((p+w)/2,-.4);s(e.stucco,p,w,-.95,ao,-.4,g-.032);const m=h===2?w:w-.085;s(l,p,m,-.95,ao,g-.032,g),m<w&&s(e.junctionStone,m,w,-.95,ao,g-.032,g)}s(l,fo,96.6,-.95,.95,-.4,Ie),s(l,94.6,96.6,-2,-.95,-.4,Ie),s(l,96.6,128,-.95,.95,-.4,Ie),s(e.lawn,96.6,110.75,-4.8,-.95,-.4,Ie);const i=sn.gardenWall;s(e.stucco,...q0(i.s),-4.76,-4.54,-.4,Ie+i.heightStart,Ie+i.heightEnd),s(e.stucco,...q0(i.s),-4.23,-4.07,-.4,Ie+.15,Ie+.38),s(e.stucco,N0,78.2,1.25,1.45,-.4,1.85),s(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+F0(93,.6));for(const h of[83.5,90]){s(e.timberDark,h-.47,h+.47,1.2,1.26,0,1.89);for(let p=0;p<8;p++)s(e.timber,h-.45+p*.114,h-.344+p*.114,1.18,1.21,.02,1.86)}for(let h=0;h<24;h++){const p=i.door.s-.575+h*.048,w=g=>Math.sqrt(Math.max(0,g*g-(p+.024-i.door.s)**2));s(e.painted,p,p+.048,-4.55,-4.46,Ie,Ie+1.58+w(.58)),Math.abs(p+.024-i.door.s)<.46&&s(e.timberDark,p,p+.047,-4.47,-4.44,Ie,Ie+1.49+w(.46))}const f=di(e,n);for(const h of V1.planters){const[p,w]=h.s;if(p<71||w>Jo)continue;const[g,m]=[...h.o].sort((k,D)=>k-D),x=k=>Math.max(F0(k,g),F0(k,m),F0(k,.5))+h.height,M=[p,no,...S0.slice().reverse(),w].filter(k=>k>=p&&k<=w);for(let k=1;k<M.length;k++){const D=M[k-1],P=M[k];s(e.painted,D,P,g,m,-.4,x(D),x(P));const b=Math.min(.055,(m-g)*.2);s(e.soil,D+.025,P-.025,g+b,m-b,-.38,x(D)+.006,x(P)+.006);const T=h.height>.3||h.id==="cervantes-alberto-corner-bed";T&&h.coping!=="brick"&&s(e.foliageCore,D+.008,P-.008,g+.074,m-.074,Math.min(x(D),x(P)),x(D)+.89,x(P)+.89);const C=Math.ceil((P-D)/.5);for(let Z=0;Z<C;Z++){const Y=(Z+.5)/C,$=D+(P-D)*Y,ie=be($,(g+m)/2,x(D)*(1-Y)+x(P)*Y);f.shrub(ie,$,h.coping==="brick"?.36:T?1.16:.44,Math.min(.315,(m-g)*.4),T?0:1.25)}}h.coping==="brick"&&s(e.terracotta,p,w,g-.015,g+.135,x(p),x(p)+.038)}const c=sn.seatPillar;s(e.stucco,...q0(c.s),-1.8,-.95,-.4,Ie+c.seatHeight),s(e.stucco,...q0(c.s),-1.8,-1.37,Ie+c.seatHeight,Ie+c.pillarHeight),s(e.stucco,118.56,119.29,-1.8,-1.37,Ie+c.pillarHeight,Ie+c.crestHeight),s(e.painted,119.4,119.426,-1.753,-1.412,Ie+.54,Ie+1.28),s(e.coping,119.426,119.431,-1.723,-1.442,Ie+.57,Ie+1.25),s(e.ceramicBlue,118.82,119.03,-1.37,-1.346,Ie+1.15,Ie+1.36);const v=sn.brickSteps;for(let h=0;h<v.risers;h++){const p=-.95-h*.28,w=Ie+v.totalRise*(h+1)/v.risers;s(e.painted,...q0(v.s),p-.28,p,-.4,w-.036);for(let g=0;g<6;g++){const m=v.s[0]+g*.126;s(e.terracotta,m,m+.124,p-.28,p+.015,w-.036,w)}}s(e.terracotta,...q0(v.s),-2.18,-1.79,-.4,Ie+v.totalRise);for(const[h,p]of a){const w=new _e(p.build(),h);w.receiveShadow=!0,w.castShadow=h!==o,w.name="E1-"+h.name,t.add(w)}return t}function q0(e){return[e[0],e[1]]}function mi({x0:e,x1:o,z0:t,z1:a}){const n=new z0([[e,-a],[e,-t],[o,-t],[o,-a]].map(([r,s])=>new st(r,s)));return n.holes.push(new Za([[71.7,-6],[130,-6],[130,3],[71.7,3]].map(([r,s])=>{const[u,d]=wt(r,s);return new st(u,-d)}))),new Ja(n).rotateX(-Math.PI/2)}function gi(e){const o=new Et;o.name="D2";const t=Le({key:"dali-asphalt",surface:`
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
}`}),a=new Map;function n(m){return a.has(m)||a.set(m,new Re),a.get(m)}function r(m,x,M=f0(m)){const[k,D]=T0(m,x);return[k,M,D]}const s=[[-70,2],[-2,2],[...u0(...wt(2,-1.03))],[...u0(...wt(2,1.03))],[2,6.49],[44,6.49],[...u0(...Yt(0,-1))],[...u0(...Yt(0,1))],[...u0(...Yt(0,3.6))],[51,2],[105,2]];for(let m=1;m<s.length;m++){const[x,M]=s[m-1],[k,D]=s[m];n(t).quadUV(r(x,-2.4),r(k,-2.4),r(k,D),r(x,M),[x,-2.4],[k,-2.4],[k,D],[x,M]),n(e.stucco).quad(r(x,M),r(k,D),r(k,D,0),r(x,M,0))}function u(m,x,M,k,D,P,b){const[T,C]=T0((x+M)/2,(k+D)/2);n(m).obox(T,C,No.ax,No.az,M-x,D-k,P,b)}for(let m=-70;m<105;m++){const x=f0(m);u(e.painted,m,m+1,-2.46,-2.19,0,x+.12),u(e.stucco,m,m+1,-2.65,-2.4,x+.1,x+.42),u(e.foliageCore,m,m+1,-3.8,-2.36+.035*Math.sin(m*2),x+.4,x+1.96+.05*Math.sin(m))}const d=Oe(2269),l=new O1(new On(1,1),e.foliageCore,352),i=new Qa;for(let m=0;m<16;m++){const x=-64+m*11+d()*3,M=6+d()*5;u(e.bark,x-.17,x+.17,-5.78,-5.44,0,M);for(let k=0;k<22;k++){const D=k*2.4,[P,b]=T0(x+Math.min(2.4,k*.23)*Math.sin(D),-5.6+Math.min(2.4,k*.23)*Math.cos(D));i.position.set(P,M-1.6+d()*3.6,b),i.scale.set(1.1+d(),1.35+d()*1.7,1.1+d()),i.rotation.set(.22*d(),D,.33*d()),i.updateMatrix(),l.setMatrixAt(m*22+k,i.matrix)}}l.name="D2-west-screen",l.castShadow=l.receiveShadow=!0,o.add(l);for(const[m,x]of[[-160,-24],[50,180]])n(e.lawn).quad(r(m,-35,-.12),r(x,-35,-.12),r(x,48,-.12),r(m,48,-.12));for(const[m,x]of[[-70,-2],[51,105]])n(e.lawn).quad(r(m,2),r(x,2),r(x,6.5),r(m,6.5));for(const m of[-69,103])u(e.lawn,m-1,m+1,2,14,0,.78),u(e.foliageCore,m-1,m+1,2,14,.79,2.55);for(let m=2;m<44;m++){const x=f0(m);if(u(e.painted,m,m+1,6.46,6.58,0,x+.1),m>=3&&m<40){const M=k=>f0(k)-.23*go((35.5-k)/16,0,1);qt(n(e.lawn),[r(m,6.58,x+.04),r(m+1,6.58,f0(m+1)+.04),r(m+1,9.1,M(m+1)),r(m,9.1,M(m))],0,0)}}for(const[m,x]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[M]=u0(m,x),k=6.78,D=f0(M);u(e.stucco,M-.14,M+.14,k-.14,k+.14,D-.04,D+.052);const P=(b,T,C,Z)=>u(b,M-T,M+T,k-T,k+T,D+C,D+Z);P(e.ironBlack,.1,0,.29),P(e.ironBlack,.049,.27,2.65),P(e.ironBlack,.17,2.65,2.72),P(e.lanternPane,.135,2.72,3.09);for(const b of[-.14,.14])for(const T of[-.14,.14])u(e.ironBlack,M+b-.013,M+b+.013,k+T-.013,k+T+.013,D+2.72,D+3.09);P(e.ironBlack,.2,3.09,3.15),P(e.ironBlack,.13,3.15,3.2)}for(const m of[-1,1]){const x=(T,C,Z)=>{const[Y,$]=wt(T,C*m);return[Y,Z,$]},M=m<0?-2:2,k=x(2,1.08,.87),D=x(6.4,1.1,.94),P=r(M,6.49,.89),b=r(M,2,.87);if(m>0){const T=x(6.4,2.22,.938);qt(n(e.lawn),[k,P,T,D],0,0)}else qt(n(e.lawn),[b,k,D,P],0,0)}const[f,c]=n0,v=n(ga());function h(m,x,M=na(m,x)){const[k,D]=Yt(m,x);return[k,M,D]}const p=n(e.painted),w=n(xa()),g=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let m=1;m<g.length;m++){const x=g[m-1],M=g[m],k=Uo(x),D=Uo(M);if(v.quadUV(h(k,x),h(D,M),h(c,M),h(c,x),[k,x],[D,M],[c,M],[c,x]),M<=3.6){const P=(b,T)=>h(b,T,.88-.001*b);w.quad(P(K0,x),P(K0,M),P(D,M),m===1?P(D,M):P(k,x))}for(const[P,b]of[[k-.1,D-.1],[c,c]]){const T=(C,Z)=>h(C,Z,.93);p.quad(T(P,x),T(b,M),T(b+.1,M),T(P+.1,x)),p.quad(h(P,x,0),h(b,M,0),T(b,M),T(P,x)),p.quad(T(P+.1,x),T(b+.1,M),h(b+.1,M,0),h(P+.1,x,0)),m===1&&p.quad(h(P,x,0),T(P,x),T(P+.1,x),h(P+.1,x,0)),m===g.length-1&&p.quad(T(b,M),h(b,M,0),h(b+.1,M,0),T(b+.1,M))}}qt(n(e.lawn),[h(0,5.3,.41),h(0,10,.41),h(2.9,10,.41),h(2.9,5.3,.41)],0,0),qt(n(e.lawn),[h(0,3.6,.83),h(0,5.3,.83),h(f-.1,5.3,.83),h(f-.1,3.6,.83)],0,0),n(e.stucco).quad(h(f,5.3),h(f,5.3,0),h(c,5.3,0),h(c,5.3)),w.quad(h(0,3.6,.88),h(0,3.6,0),h(f-.1,3.6,0),h(f-.1,3.6,.88)),w.quad(h(0,1,0),h(0,3.6,0),h(0,3.6,.88),h(0,1,.88));for(const[m,x]of a){const M=new _e(x.build(),m);M.name="D2-"+m.name,M.receiveShadow=!0,M.castShadow=m!==t&&x!==v,o.add(M)}return o}function wi(e,o,t,a){const n=e.outline,r=n.length;function s(m,x){return n.map(([M,k],D)=>{const P=n[(D+r-1)%r],b=n[(D+1)%r],[T,C]=t0(M-m*Math.sign(b[1]-P[1]),k+m*Math.sign(b[0]-P[0]));return[T,x,C]})}const u=e.height,d=e.wall,l=u-.052,i=s(.012,0),f=s(.012,u-.04),c=s(0,u-.04),v=s(0,u),h=s(d,u),p=s(d,l);function w(m,x,M){for(let k=0;k<r;k++){const D=(k+1)%r;m.quad(x[k],M[k],M[D],x[D])}}w(o,i,f),w(t,f,c),w(t,c,v),w(t,v,h),w(o,h,p);function g(m,x,M){const k=x.map(D=>m.vertex(D,[0,M,0],D[0],D[2]));for(const[D,P,b]of Xo.triangulateShape(x.map(([T,,C])=>new st(T,C)),[]))m.tri(k[D],k[M>0?b:P],k[M>0?P:b])}return g(a,p,1),g(o,i,-1),l}function xi(e,o,t,a){const{width:n,bottom:r,height:s,projection:u,bars:d,mid:l,frame:i}=e;function f(p,w,g,m,x,M,k){const D=(P,b)=>{const[T,C]=se(i,l+P,-b);return[T,k,C]};qt(p,[D(w,x),D(w,m),D(g,m),D(g,x)],k-M)}const c=n/2,v=u,h=r+s;f(a,-c-.07,c+.07,0,v+.035,r-.055,r),f(o,-c,c,0,.038,r,h);for(const p of[-c,0,c])f(o,p-.025,p+.025,.038,.073,r,h);for(let p=r+.045;p<h-.05;p+=.088)for(const w of[-1,1]){const g=w*c/2;f(o,g-c/2+.028,g+c/2-.028,.038,.06,p,p+.078)}for(let p=0;p<d;p++){const w=-c+p*n/(d-1);f(t,w-.012,w+.012,v-.012,v+.012,r,h)}for(const p of[-1,1]){const w=p*c;f(t,w-.012,w+.012,v/2-.012,v/2+.012,r,h);for(const g of[r+.04,r+.48,h-.1])f(t,w-.016,w+.016,.065,v-.012,g,g+.03)}for(const p of[r+.04,r+.48,h-.1])f(t,-c-.025,c+.025,v+.012,v+.04,p,p+.03)}function bi(e,o){const t=new Et;t.name="MP2";const a=new Map;function n(i){return a.has(i)||a.set(i,new Re),a.get(i)}const r=new Re,s=n("bark");function u(i,f,c,v,h,p,w){const g=new O(Math.cos(f),0,Math.sin(f)),m=new O(-g.z,0,g.x);r.seed=w;const x=(M,k)=>ut(i.clone().addScaledVector(g,c*M).addScaledVector(m,v*k).add(new O(0,h*M-p*M*M-.26*v*Math.abs(k),0)));for(const M of[-1,1])r.quad(x(0,0),x(.48,0),x(.48,M),x(0,M*.03)),r.quad(x(.48,0),x(1,0),x(1,M*.035),x(.48,M))}for(const i of ks){const f=wi(i,n("stucco"),n("coping"),n("soilMound")),c=i.planting;for(let v=0,h=c.along[0];h<=c.along[1]+1e-6;h+=c.spacing,v++){const p=Oe(x0(i.id+"-"+v)),[w,g]=t0(h,c.across),m=new O(w,f-.009,g);if(c.kind==="mixed"&&v%2)for(let x=0;x<30;x++)u(m,x*2.4,.09+.16*p(),.012+.015*p(),.34+.37*p(),.075+.22*p(),.35+.35*p());else{const x=Jn(p,o,(k,D,P,b,T)=>Ke(s,k,D,P,b,T),u),M=c.scale*(i.id==="south-lane-right-far-bed"&&v===0?.42:.68);x.shrub(m,p()*6.28,c.scale*c.heightScale*(.93+.16*p()),M)}}}for(const i of ta)xi(i,n("timberDark"),n("ironBlack"),n("terracotta"));const d=Le({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});d.side=Kt;function l(i,f,c){const v=new _e(f.build(),c);v.name="MP2-"+i,v.castShadow=v.receiveShadow=!0,t.add(v)}l("leaves",r,d);for(const[i,f]of a)l(i,f,e[i]);return t.userData.dispose=()=>{t.removeFromParent();for(const i of t.children)i instanceof _e&&i.geometry.dispose();d.dispose()},t}const Ln=.026,Sa=46,p0=Sa*Ln/2;function yi(e,o){const t=document.createElement("canvas");t.width=1536,t.height=192;const a=t.getContext("2d");a.fillStyle="#151814",a.fillRect(0,0,1536,192),a.fillStyle="#fff4db",a.textAlign="center",a.font="156px serif";const n=new Yn(t);n.colorSpace=Y1;const r=Ho(n,new ke(.95,.94,.89),"W1-letters"),s=[],u=[],d=[];let l=13.21,i=0;for(const v of"CALLE DE MIGUEL"){if(v===" "){l-=.09;continue}a.fillText(v,(i+.5)*116,149,88),o("ironBlack",l-.04,l+.04,.97,.991,1.976,2.15);for(const[p,w]of[[0,1],[1,1],[0,0],[1,0]])s.push(...ut(be(l+(.5-p)*.079,.968,2.063+(w-.5)*.167))),u.push((i+p)*116/1536,w);const h=i*4;d.push(h,h+2,h+1,h+2,h+3,h+1),l-=.085,i++}const f=new Bt;f.setAttribute("position",new Je(s,3)),f.setAttribute("uv",new Je(u,2)),f.setAttribute("aSeed",new Je(new Array(s.length/3).fill(0),1)),f.setIndex(d),f.computeVertexNormals(),r.side=Kt;const c=new _e(f,r);c.name="W1-sign",c.receiveShadow=!0,e.add(c)}function Mi(e,o,t,a){const n=t("ironBlack"),r=t("ironGreen");function s(l,i,f,c){const v=c/2;o("lanternPane",l-v*.82,l+v*.82,i-v*.82,i+v*.82,f,f+c*1.32);for(const p of[-1,1])for(const w of[-1,1]){const g=be(l+p*v*.78,i+w*v*.78,f),m=be(l+p*v,i+w*v,f+c*1.35);Ke(n,g,m,.01),Ke(n,m,be(l,i,f+c*1.87),.018)}o("ironBlack",l-v*.86,l+v*.86,i-v*.86,i+v*.86,f-.014,f+.014),o("ironBlack",l-v*1.15,l+v*1.15,i-v*1.15,i+v*1.15,f+c*1.31,f+c*1.36);const h=(p,w,g)=>ut(be(l+(p===0||p===3?-w:w),i+(p<2?-w:w),f+c*g));for(let p=0;p<4;p++){const w=(p+1)%4;n.quad(h(w,v*1.15,1.36),h(p,v*1.15,1.36),h(p,.018,1.86),h(w,.018,1.86))}Ke(n,be(l,i,f+c*1.72),be(l,i,f+c*2.07),.035,.012)}function u(l,i,f,c,v){const h=l-f/2,p=l+f/2;o("painted",h-.055,p+.055,i-.19,i+.08,c-.19,c),o("terracotta",h-.05,p+.05,i-.205,i+.12,c,c+.032),o("painted",h-.07,p+.07,i-.18,i+.08,v,v+.085),o("painted",h-.105,p+.105,i-.21,i+.04,v+.085,v+.14);const w=Math.round(f/.109);for(let g=0;g<=w;g++){const m=h+g*f/w;o("ironGreen",m-.009,m+.009,i-.169,i-.15,c+.03,v)}for(const g of[c+.08,c+.48,c+.56,v-.55,v-.47,v-.04]){o("ironGreen",h-.012,p+.012,i-.178,i-.153,g,g+.021);for(const m of[h,p])o("ironGreen",m-.011,m+.011,i-.16,i+.06,g,g+.021)}}a.forEach(({s:l,face:i,width:f,sill:c,head:v},h)=>{if(h)for(const w of[-1,1]){const g=l+w*f*.25;o("timberBench",g-f*.245,g+f*.245,i+.077,i+.122,c,v);for(const m of[-1,1]){const x=g+m*(f*.25-.032);o("timberDark",x-.029,x+.029,i+.047,i+.079,c,v)}for(let m=c+.09;m<v-.05;m+=.055)o("timberDark",g-f*.25+.061,g+f*.25-.061,i+.064,i+.08,m,m+.043)}if(!h){o("timberBench",l-.405,l+.405,i+.092,i+.122,c,v),o("timber",l-.322,l+.322,i+.07,i+.092,c+.092,v-.1),o("timberBench",l-.295,l+.295,i+.062,i+.07,c+.123,v-.128);for(const g of[-1,1]){const m=l+g*.37;o("timberDark",m-.036,m+.036,i+.035,i+.1,c,v)}for(let g=0;g<48;g++){const m=l-.48+g*.02;o("painted",m,m+.02,i-.064,i+.014,c-.15-.045*Math.sin(Math.PI*(g%12)/12),c)}o("terracotta",l-.5,l+.5,i-.052,i+.119,c-.044,c+.011);for(const g of[-1,1]){const m=l+g*(f/2+.055);o("painted",m-.055,m+.055,i-.047,i+.02,c-.14,v+.043)}const w=[[l-p0,v]];for(let g=0;g<Sa;g++){const m=g*Ln-p0,x=l+((g+1)*Ln-p0),M=2.59+.122*Math.cos(5.1*m);w.push([l+m,M],[x,M]),o("painted",l+m,x,.804,1.32,M-.006,M+.065),o("coping",l+m,x,.846,.99,M-.043,M-.005)}w.push([l+p0,v]),_n(t("stucco"),P0,.985,1.26,w);return}o("stucco",l-f/2,l+f/2,i,i+.047,c,c+.49),o("stucco",l-f/2,l+f/2,i,i+.047,v-.23,v),o("terracotta",l-f/2,l+f/2,i-.02,i+.06,c+.49,c+.515),o("stucco",l-f/2-.035,l+f/2+.035,i-.148,i+.005,0,c-.19),o("painted",l-f/2-.05,l+f/2+.05,i-.175,i-.14,0,.756),u(l,i,f,c,v),o("timberDark",l-.48,l+.48,i-.011,i+.025,4.18,5.54),u(l,i,.96,4.18,5.54);const p=l+.99;o("ironBlack",p-.05,p+.05,i-.045,i+.02,2.42,2.86),Ke(n,be(p,i,2.56),be(p,i-.45,2.56),.017);for(let w=0;w<22;w++){const g=m=>be(p,i-.22+.17*Math.cos(m),2.44+.12*Math.sin(m));Ke(n,g(w*.237),g((w+1)*.237),.008)}for(const w of[.093,.303]){const g=m=>be(p,i-w+.072*Math.cos(m)*(1-m/10),2.485+.067*Math.sin(m)*(1-m/10));for(let m=0;m<20;m++)Ke(n,g(.3*m),g(.3*(m+1)),.006)}s(p,i-.44,2.565,.225)}),yi(e,o);for(const[l,i,f]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",l,i,f-.032,f,3.52,3.6),o("stucco",l,i,f-.12,1.93,6.23,6.36),o("coping",l,i,f-.19,f-.12,6.29,6.36);const c=Math.ceil((i-l)/.166);for(let v=0;v<c;v++){const h=l+(v+.5)*(i-l)/c;Ke(t("roof"),be(h,f-.2,6.39),be(h,1.95,6.54),.083,.071,10)}}Ke(t("painted"),be(19.63,1.046,.59),be(19.63,1.046,6.28),.044);for(const l of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,l,l+.029),Ke(r,be(19.63,1.046,l),be(19.63,1.046,l+.029),.05,.05,10);for(let l=0;l<30;l++){const i=-1.93+l*.031,f=2.02+.14*Math.sin(l*Math.PI/30);o("stucco",8.84,9.16,i,i+.031,1.97,f),o("painted",8.8,9.2,i,i+.031,f-.01,f+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),Ke(r,be(9.58,-1.88,1.05),be(9.58,-1.88,3.58),.057,.034,10),Ke(r,be(9.58,-1.88,1.05),be(9.58,-1.88,1.37),.14,.07,10),s(9.58,-1.88,3.57,.29);for(let l=0;l<=30;l++){const i=-.905+l*.0314;o("steel",10.046,10.152,i,i+.006,.577,.581)}for(let l=0;l<3;l++)for(let i=0;i<2;i++)o("ironBlack",10.11+l*.06,10.14+l*.06,-1.26+.11*i,-1.17+.11*i,.578,.581);function d(l,i,f,c,v,h){const p=(m,x)=>ut(be(m,x,W0(m)+h)),w=[p(i,c),p(i,v),p(f,v),p(f,c)];t(l).quad(w[0],w[1],w[2],w[3]);const g=h<=.005?h+.001:h-.0049;for(let m=0;m<4;m++){const x=w[m],M=w[(m+1)%4];t(l).quad([x[0],x[1]-g,x[2]],[M[0],M[1]-g,M[2]],M,x)}}d("ironBlack",8.51,8.89,-.514,-.124,.003),d("pot",8.52,8.88,-.503,-.137,.005);for(let l=0;l<19;l++)d("terracotta",8.535+.018*l,8.539+.018*l,-.49,-.15,.006);d("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[l,i,f,c]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const v=i-c/2,h=i+c/2,p=l-f/2,w=l+f/2;if(d("ironBlack",p,w,v,h,.003),d(l<15?"coping":"ironGreen",p+.012,w-.012,v+.012,h-.012,.005),l>15){for(let g=v+.025;g<h-.018;g+=.016)d("ironBlack",p+.018,w-.018,g,g+.005,.0065);if(l<29)for(let g=p+.025;g<w-.018;g+=.022)d("ironBlack",g,g+.004,v+.018,h-.018,.0075);for(const g of[-.019,.019])d("ironBlack",l-.01,l+.01,i+g-.015,i+g+.015,.009)}else d("ironBlack",l-.013,l+.013,i-.011,i+.011,.007)}}const C1=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function Si(e,o){const t=new Et;t.name="W1";const a=new Map;function n(h){return a.has(h)||a.set(h,new Re),a.get(h)}const r=(h,p,w)=>{const[g,m]=h===Zo?Xn(p):wt(h,p);return[g,w,m]},s=(h,p,w,g,m,x,M)=>{if(h==="coping"){qt(n(h),[r(p,g,M),r(p,m,M),r(w,m,M),r(w,g,M)],M-x);return}const[k,D]=wt((p+w)/2,(g+m)/2);x>0&&n(h).quad(r(p,g,x),r(w,g,x),r(w,m,x),r(p,m,x)),n(h).obox(k,D,P0.ax,P0.az,w-p,m-g,x,M)};function u(h,p,w,g=!0){const m=new _e(p.build(),w);m.name=h,m.receiveShadow=!0,m.castShadow=g,t.add(m)}const d=new Re;for(let h=1;h<$0.length;h++){const[p,w]=$0[h-1],[g,m]=$0[h],x=h===4?1.12:1.03;d.quad(r(p,-x,w),r(p,x,w),r(g,x,m),r(g,-x,m));for(const M of[-1,1]){if(M<0&&p===10.1)continue;const k=x*M,D=[r(p,k,0),r(g,k,0),r(g,k,m),r(p,k,w)];M<0&&D.reverse(),n("stucco").quad(D[0],D[1],D[2],D[3])}}const l=n("stucco");d.quad(r(10.1,-1.5,.57),r(10.1,-1.03,.57),r(11.5,-1.03,.57),r(11.5,-1.5,.57)),l.quad(r(11.5,-1.5,0),r(10.1,-1.5,0),r(10.1,-1.5,.57),r(11.5,-1.5,.57));function i(h,p,w,g){l.quad(r(h,p,0),r(h,w,0),r(h,w,g),r(h,p,g))}i(2,-1.03,1.03,.85),i(11.5,-1.12,-1.5,.57),i(11.5,1.03,1.12,.57),u("W1-paving",d,o,!1),s("stucco",6.4,10.09,1,1.1,0,.98),s("lawn",6.4,9.99,1.1,2.22,0,.938),s("painted",9.99,10.09,1.1,2.22,0,.98),s("stucco",6.4,9.12,-2.38,-1.01,0,1.05),s("stucco",9.12,10.1,-1.11,-1.01,0,1.055),s("stucco",10,10.1,-2.38,-1.11,0,1.055),s("lawn",9.12,10,-2.38,-1.11,0,1.018),s("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),s("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),s("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),s("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),s("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const h of[-1,1]){const p=h<0?-1.08:.99,w=p+.09,g=n("painted"),m=W0(2)+.023,x=W0(6.4)+.023;g.quad(r(2,p,m),r(2,w,m),r(6.4,w,x),r(6.4,p,x));for(const[M,k,D]of[[2,6.4,w],[6.4,2,p]])g.quad(r(M,D,0),r(k,D,0),r(k,D,W0(k)+.023),r(M,D,W0(M)+.023));g.quad(r(2,p,0),r(2,w,0),r(2,w,m),r(2,p,m)),g.quad(r(6.4,w,0),r(6.4,p,0),r(6.4,p,x),r(6.4,w,x))}s("ironBlack",10.045,10.155,-.91,.045,.565,.578),s("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),s("stucco",11.5,13.5,-2.11,-1.89,0,2.3),s("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const f=(h,p,w,g)=>({left:wt(h,p),right:wt(h,w),base:0,top:g});k1(n("painted"),[f(11.5,-.99,-.91,.707),f(24.95,-.99,-.91,.707),f(25.78,-.878,-.758,.8)]),k1(n("soil"),[f(11.5,-1.9,-.94,.69),f(24.95,-1.9,-.94,.69),f(25.78,-1.9,-.82,.69),f(29.65,-1.9,-.82,.69)]),s("painted",11.49,11.6,-1.89,-.99,0,.707),s("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),s("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),s("coping",11.49,11.75,.96,3.31,2.49,2.535),s("coping",11.75,13.652,.96,1.29,2.49,2.535),s("coping",14.848,15.42,.96,1.29,2.49,2.535);function c(h,p,w,g){const{s:m,face:x,width:M,sill:k,head:D}=C1[h],P=m-M/2,b=m+M/2,T=h===0?1.26:1.91;h===0?_n(n("stucco"),P0,x,T,[[p,0],[w,0],[w,g],[m+p0,g],[m+p0,D],[b,D],[b,k],[P,k],[P,D],[m-p0,D],[m-p0,g],[p,g]]):_n(n("stucco"),P0,x,T,[[p,0],[w,0],[w,g],[p,g]],[[[P,k],[b,k],[b,D],[P,D]]]),s("timberDark",P,b,x+.12,x+.18,k,D),h&&s("painted",p,w,x-.05,x,0,.81)}c(0,11.52,15.42,2.49),c(1,15.42,19.72,6.26),c(2,19.72,25.65,6.26),s("stucco",11.52,11.72,1.26,3.28,0,2.49);const v=new _e(new Lt(.48,1.05,h0.soil,20),e.soilMound);v.name="W1-Musa-bed",v.position.set(h0.x,h0.soil/2,h0.z),v.receiveShadow=!0,t.add(v),Mi(t,s,n,C1),t.userData.dispose=()=>{t.removeFromParent(),t.traverse(h=>{var p;h instanceof _e&&(h.geometry.dispose(),(h.name.startsWith("banana-")||h.name==="W1-sign")&&((p=h.material.map)==null||p.dispose(),h.material.dispose()))})};for(const[h,p]of a)u("W1-"+h,p,e[h]);return t}const y0=.051;function ki(e){const o=new Et;o.name="Eva-steps",o.position.set(Tt.ox,0,Tt.oz),o.rotation.y=Math.atan2(-Tt.az,Tt.ax);const t=new Re,a=new Re,[n,r]=Fe.across;Fe.risers.forEach((d,l)=>{const i=Fe.risers[l+1]??Fe.end,f=.5*(l+1)/Fe.risers.length,c=f-y0;t.box(d,0,n,i,c,r),a.box(d,c,n,d+y0,f,r),a.quad([d+y0,c,n],[d+y0,f,n],[i,f,n],[i,c,n]),a.quad([i,c,r],[i,f,r],[d+y0,f,r],[d+y0,c,r]),a.quad([i,c,n],[i,f,n],[i,f,r],[i,c,r])});function s(d,l,i){const f=(p,w)=>t.vertex([p,w,d],[0,0,i],p,w),c=f(0,0),v=f(l,0),h=f(l,.5*l/Fe.end);t.tri(c,i>0?v:h,i>0?h:v)}s(-.64,Fe.end,-1),s(n,Fe.risers[0],1);for(const[d,l]of[[-1.05,-.64],[r,1.05]])t.quad([Fe.end,0,d],[Fe.end,0,l],[Fe.end,.5,l],[Fe.end,.5,d]);const u=Le({key:"eva-stone",surface:`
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
}`});for(const d of[new _e(t.build(),e.painted),new _e(a.build(),u)])d.name=d.material===u?"Eva-stone":"Eva-risers",d.castShadow=d.receiveShadow=!0,o.add(d);return o}const Oo=Sn.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),zi="elena-south-lawn-west-wall",M0=(e,o)=>ot(e,[o[0]-e[0],o[1]-e[1]]),jo=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function c0(e){return(o,t,a,n,r,s,u)=>{const[d,l]=se(e,(t+a)/2,(n+r)/2);o.obox(d,l,e.ax,e.az,Math.abs(a-t),Math.abs(r-n),s,u)}}function wn(e,o,t,a){for(let n=1;n<o.length;n++){const r=o[n-1],s=o[n];c0(M0(r,s))(e,-.012,jo(r,s)+.012,-t/2,t/2,0,a)}}function xn(e,o,t,a,n=!1,r=!1){const s=t/2,u=Math.min(.02,s*.68),d=o.map(([c,v])=>new st(c,v)),l=[],i=(c,v,h=0)=>{const p=[],w=(g,m,x,M)=>p.push(e.vertex([c.x-v.y*g,m>0?m+h:0,c.y+v.x*g],[-v.y*x,M,v.x*x],g,m));w(-s,0,-1,0);for(const g of[-1,1])for(let m=0;m<=5;m++){const x=(g<0?m:5-m)*Math.PI/10;w(g*(s-u+u*Math.cos(x)),a-u+u*Math.sin(x),g*Math.cos(x),Math.sin(x))}w(s,0,1,0),l.push(p)},f=d.length;d.forEach((c,v)=>{const h=c.clone().sub(d[(v+f-1)%f]).normalize(),p=d[(v+1)%f].clone().sub(c).normalize();if(!n&&(v===0||v===f-1)){if(i(c,v===0?p:h,r&&v===0?Ge:0),r&&v===0){const M=Ve(at,c.x,c.y)[0],k=p.x*at.ax+p.y*at.az;i(c.clone().addScaledVector(p,(mt-M)/k),p,Ge)}return}const w=Math.atan2(h.cross(p),h.dot(p));if(Math.abs(w)<.001){i(c,p);return}const g=s+.006,m=c.clone().addScaledVector(h,-g*Math.tan(Math.abs(w)/2)),x=m.clone().addScaledVector(new st(-h.y,h.x),Math.sign(w)*g);for(let M=0;M<=10;M++){const k=w*M/10,D=m.clone().rotateAround(x,k),P=r&&v===1?Ge*Ve(at,D.x,D.y)[0]/mt:0;i(D,new st(Math.cos(h.angle()+k),Math.sin(h.angle()+k)),P)}}),n&&l.push(l[0]);for(let c=1;c<l.length;c++){const v=l[c-1],h=l[c];for(let p=1;p<v.length;p++)e.tri(v[p-1],v[p],h[p]),e.tri(v[p-1],h[p],h[p-1])}if(!n)for(const c of[l[0].slice().reverse(),l[l.length-1]]){const v=c.map(w=>e.pos.slice(w*3,w*3+3)),h=new O().subVectors(new O(...v[1]),new O(...v[0])).cross(new O().subVectors(new O(...v[v.length-1]),new O(...v[0]))).normalize(),p=v.map(w=>e.vertex(w,[h.x,h.y,h.z],0,w[1]));for(let w=2;w<p.length;w++)e.tri(p[0],p[w-1],p[w])}}function Pi(e,o,t,a,n){const r=new Re;for(const S of Oo)r.horizontal(S,.098);const s=new _e(r.build(),o.lawn);s.name="elena-junction-lawns",s.receiveShadow=!0,t.add(s);const u=new Re;for(const S of Sn.borders){const I=S.id==="cervantes-elena-lawn-1-curb",U=I?[Oo[0][3],...S.points]:S.points;xn(u,U,.106,.145,!1,I)}const d=Sn.regions.find(S=>S.id==="cervantes-lawn-door-path");e.terra.horizontal(d.ring,.006);for(const S of vo.planters)xn(u,S.ring,S.wall,S.height,!0);xn(u,[[5.02,.85],[0,.85],[-1.045,.85],[-1.045,1.17]].map(([S,I])=>se(at,S,I)),.14,.235,!1,!0);const i=new _e(u.build(),o.lawnLime);i.name="elena-lawn-lime",i.receiveShadow=i.castShadow=!0,t.add(i);const f=(S,I,U,B,re)=>{const ue=c0(S),y=I-U/2,z=I+U/2,E=Math.sign(re);for(let R=0;R<10;R++){const L=y+U*R/10;ue(e.timberDark,L,L+U/10-.004,re,re+E*.033,.07,B)}for(const R of[y-.09,z])ue(e.painted,R,R+.09,re,re+E*.085,0,B+.12);ue(e.painted,y-.1,z+.1,re,re+E*.12,B,B+.12),ue(e.terra,y-.04,z+.04,re,re+E*.2,0,.1),ue(e.ironB,z-.17,z-.08,re+E*.03,re+E*.094,1,1.046)};for(const S of kn.walls.filter(I=>I.id.startsWith("elena-south-")))for(let I=1;I<S.points.length;I++){const U=S.points[I-1],B=S.points[I],re=M0(U,B),ue=jo(U,B),y=S.thickness/2,z=c0(re);z(e.painted,0,ue,-y,y,0,S.height),z(e.painted,-.025,ue+.025,-y-.03,y+.03,S.height,S.height+.065);for(const E of S.doors){const[R]=Ve(re,E.at[0],E.at[1]);R>0&&R<ue&&f(re,R,E.width,E.height,-y)}for(const E of s0.climbers.filter(R=>R.wall===S.id&&R.segment===I-1)){const R=E.side==="west"?1:-1;n.push({p:se(re,E.from,R*y),q:se(re,E.to,R*y),n:[R*re.cx,R*re.cz],top:E.height+.24,base:E.height*.46})}if(S.id===zi&&I===1){const E=s0.sign;E.plaques.forEach((R,L)=>{const[W,F]=se(re,E.from+E.plaqueWidth/2+L*(E.plaqueWidth+E.gap),-y);a.push({x:W,z:F,y:E.y,nx:-re.cx,nz:-re.cz,text:R,w:E.plaqueWidth})})}}for(const S of s0.facade){const I=c0(M0(S.face[0],S.face[1]));for(const U of S.boxes)I(e.painted,U.along[0],U.along[1],-U.out[1],-U.out[0],U.y[0],U.y[1])}const[c,v]=se(At,s0.lamp.s,s0.lamp.o);for(const[S,I,U]of[[.14,0,.24],[.063,.24,2.11],[.22,2.11,2.16],[.28,2.45,2.49],[.2,2.49,2.55],[.08,2.55,2.61]])e.ironB.obox(c,v,At.ax,At.az,S,S,I,U);e.lantern.obox(c,v,At.ax,At.az,.17,.17,2.16,2.45);for(const S of[-.09,.09])for(const I of[-.09,.09]){const[U,B]=se(At,s0.lamp.s+S,s0.lamp.o+I);e.ironB.obox(U,B,At.ax,At.az,.015,.015,2.16,2.46)}const{wall:h,pergola:p,steps:w}=Nt,[g,m]=h.points,x=M0(g,m);wn(e.painted,h.points,h.thickness,h.height),wn(e.painted,h.points,h.thickness+.05,.14),f(x,h.door.along,h.door.width,h.door.height,h.thickness/2);const[M,k]=p.points,D=M0(M,k),P=jo(M,k),b=c0(D),T=p.depth/2,C=p.width/2;for(const S of[0,P])b(e.ironG,S-C/2,S+C/2,-.05,.05,0,p.height),b(e.ironG,S-C,S+C,-.08,.08,0,.18),b(e.painted,S-C,S+C,-T,T,p.height-.1,p.height+.04);const Z=new z0;Z.moveTo(-.1,0),Z.quadraticCurveTo(P/2,.36,P+.1,0),Z.lineTo(P+.1,.13),Z.quadraticCurveTo(P/2,.49,-.1,.13),Z.closePath();const Y=new j0(Z,{depth:.094,bevelEnabled:!1,curveSegments:24});Y.rotateY(-Math.atan2(D.az,D.ax));for(const S of[-T,0,T-.094]){const I=new _e(Y,o.painted),[U,B]=se(D,0,S);I.position.set(U,p.height,B),I.castShadow=I.receiveShadow=!0,t.add(I)}for(let S=0;S<=12;S++){const I=S/12,U=p.height+.105+.18*(1-(2*I-1)**2);b(e.timberDark,I*P-.022,I*P+.022,-T-.06,T+.06,U,U+.05)}const $=L0.planter,ie=jn;wn(e.painted,[...ie,ie[0]],$.wall,$.height),e.coir.horizontal(ie,$.height-.025);const V=c0(xo);V(e.painted,0,w.risers[0],-.41,.41,-.04,.005),w.risers.forEach((S,I)=>{const U=w.risers[I+1]??w.end,B=Jt*(I+1)/w.count;V(e.painted,S,U,-.41,.41,0,B),V(e.terra,S+.065,U,-.39,.39,B,B+.004)});const fe=c0(Tt),ae=Zt.gatewayAlong,G=Zt.opening/2,j=.51+Zt.height;for(const S of[-1,1]){fe(e.painted,ae-.15,ae+.15,S*G,S*(G+Zt.pierWidth),0,j);for(let I=0;I<=9;I++){const U=ae-.95+I*.09;fe(e.ironG,U-.01,U+.01,S*.816,S*.842,.54,j-.08)}for(const I of[.54,.73,1.52,j-.3,j-.1])fe(e.ironG,ae-.97,ae-.12,S*.807,S*.85,I,I+.03)}fe(e.painted,ae-.15,ae+.15,-G-Zt.pierWidth,G+Zt.pierWidth,j,j+Zt.headHeight),fe(e.painted,ae-.2,ae+.2,-G-.33,G+.33,j+Zt.headHeight,j+Zt.headHeight+.07);const H=L0.gateway,[ce,ye]=H.points,me=M0(ce,ye),xe=c0(me),Ae=M0(L0.lane.from,L0.lane.to),Ye=-Ve(Ae,...ce)[1]/(me.ax*Ae.cx+me.az*Ae.cz),[je,We]=H.opening.map(S=>Ye+S),Ce=H.pier;xe(e.painted,0,je,-.125,.125,0,H.height),xe(e.painted,We,jo(ce,ye),-.125,.125,0,H.height);for(const S of[je-Ce.width,We])xe(e.painted,S,S+Ce.width,-.37/2,Ce.depth/2,0,Ce.height);xe(e.painted,je,We,-.125,.125,H.height,Ce.height),xe(e.painted,je-.46,We+.46,-.23,.23,Ce.height,Ce.height+.1);for(let S=0;S<14;S++)xe(e.ironB,We-.042,We,.11+S*.106,.126+S*.106,.05,1.95);for(const S of[.05,.88,1.92])xe(e.ironB,We-.046,We,.11,1.51,S,S+.04)}const jn=[...L0.planter.ring,...Nt.cap.ring.slice(1,-1).reverse()];class _t{constructor(o,t,a=!0){Q(this,"mats",[]);Q(this,"cols",[]);this.geo=o,this.mat=t,this.cast=a}add(o,t){this.mats.push(o.clone()),this.cols.push(t.clone())}build(o){if(!this.mats.length)return null;const t=new O1(this.geo,this.mat,this.mats.length);for(let a=0;a<this.mats.length;a++)t.setMatrixAt(a,this.mats[a]),t.setColorAt(a,this.cols[a]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=o,t.computeBoundingSphere(),t}}function Go(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],t=[],a=[],n=[];for(const[u,d]of o)t.push(u,d,-Math.abs(u)*.35),a.push(u/e+.5,d),n.push(0,0,1);const r=[];for(let u=1;u<o.length-1;u++)r.push(0,u,u+1);const s=new Bt;return s.setAttribute("position",new Je(t,3)),s.setAttribute("normal",new Je(n,3)),s.setAttribute("uv",new Je(a,2)),s.setIndex(r),s.computeVertexNormals(),s}function bn(e=.16,o=.5){const t=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],a=[],n=[];for(const[u,d]of t)a.push(u,d,-Math.abs(u)*o-d*d*.12),n.push(u/e+.5,d);const r=[];for(let u=1;u<t.length-1;u++)r.push(0,u,u+1);const s=new Bt;return s.setAttribute("position",new Je(a,3)),s.setAttribute("uv",new Je(n,2)),s.setIndex(r),s.computeVertexNormals(),s}function yn(e=3){const o=[],t=[],a=[];for(let r=0;r<e;r++){const s=r/e*Math.PI*2,u=o.length/3,d=[[0,0,0]];for(let l=0;l<=6;l++){const i=(l/6-.5)*1.6,f=1-Math.abs(i)*.3,c=s+i*.55;d.push([Math.cos(c)*f,Math.sin(c)*f,.25+Math.abs(i)*.1])}for(const l of d)o.push(l[0],l[2],l[1]),t.push(.5+l[0]*.5,.5+l[1]*.5);for(let l=1;l<d.length-1;l++)a.push(u,u+l,u+l+1)}const n=new Bt;return n.setAttribute("position",new Je(o,3)),n.setAttribute("uv",new Je(t,2)),n.setIndex(a),n.computeVertexNormals(),n}function Di(e=22,o=.75){const t=[],a=[],n=[],s=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),a.push(.45,0,.55,0,.55,.3,.45,.3),n.push(s,s+1,s+2,s,s+2,s+3);for(let d=0;d<e;d++){const l=(d/(e-1)-.5)*Math.PI*1.25,i=Math.sin(l),f=Math.cos(l),c=.028,v=t.length/3,h=w=>-w*w*.18*(.6+Math.abs(l)),p=4;for(let w=0;w<=p;w++){const g=w/p,m=g*o,x=c*(1-g*.6),M=i*m,k=.55+f*m,D=h(g)+Math.abs(i)*.05*g;t.push(M-f*x,k+i*x,D,M+f*x,k-i*x,D-.01),a.push(0,g,1,g)}for(let w=0;w<p;w++){const g=v+w*2;n.push(g,g+1,g+3,g,g+3,g+2)}}const u=new Bt;return u.setAttribute("position",new Je(t,3)),u.setAttribute("uv",new Je(a,2)),u.setIndex(n),u.computeVertexNormals(),u}function Ti(e=2.6,o=34){const t=[],a=[],n=[],r=l=>new O(0,e*(.42*Math.sin(l*Math.PI*.62)-.3*l*l),-l*e),s=l=>r(Math.min(1,l+.01)).sub(r(Math.max(0,l-.01))).normalize();{const i=t.length/3;for(let f=0;f<=14;f++){const c=f/14,v=r(c),h=.035*(1-c*.8);t.push(v.x-h,v.y+.01,v.z,v.x+h,v.y+.01,v.z),a.push(.45,c,.55,c)}for(let f=0;f<14;f++){const c=i+f*2;n.push(c,c+1,c+3,c,c+3,c+2)}}const u=new O(0,1,0);for(let l=0;l<o;l++){const i=.1+l/o*.88,f=r(i),c=s(i);for(const v of[-1,1]){const h=(.7*Math.sin(Math.min(1,i*1.05+.08)*Math.PI)+.14)*(.9+.2*((l*7+(v>0?3:0))%5)/5),p=new O(v*.78,.3-i*.35,0).addScaledVector(c,.5).normalize(),w=t.length/3,g=3;for(let m=0;m<=g;m++){const x=m/g,M=f.clone().addScaledVector(p,h*x).addScaledVector(u,-.22*h*x*x),k=.042*(1-x*.75);t.push(M.x-c.x*k,M.y-c.y*k,M.z-c.z*k,M.x+c.x*k,M.y+c.y*k+.004,M.z+c.z*k),a.push(0,x,1,x)}for(let m=0;m<g;m++){const x=w+m*2;n.push(x,x+1,x+3,x,x+3,x+2)}}}const d=new Bt;return d.setAttribute("position",new Je(t,3)),d.setAttribute("uv",new Je(a,2)),d.setIndex(n),d.computeVertexNormals(),d}const A1=new Wt,G1=new X1,q1=new es,R1=new O,I1=new O;function Xe(e,o,t,a,n,r,s,u,d){q1.set(n,r,s,"YXZ"),G1.setFromEuler(q1),R1.set(o,t,a),I1.set(u,u,u),A1.compose(R1,G1,I1),e.add(A1,d)}function dt(e,o=0){return o===1?new ke(q(e,.04,.075),q(e,.12,.2),q(e,.03,.055)):o===2?new ke(q(e,.09,.15),q(e,.18,.27),q(e,.045,.08)):new ke(q(e,.05,.11),q(e,.15,.27),q(e,.03,.065))}function eo(e){return new ke(q(e,.55,.78),q(e,.015,.05),q(e,.2,.36))}function Ei(e,o,t,a,n=[]){const r=new Et;r.name="foliage";const s=Oe(20261212),u=new _t(Go(),e.leaves),d=new _t(Go(.55),e.leaves),l=new _t(Go(.7),e.leaves),i=new _t(yn(3),e.bracts),f=new _t(yn(5),e.bracts,!1),c=new _t(Di(),e.fronds),v=new _t(Ti(),e.fronds),h=new _t(bn(.16),e.fronds),p=new _t(bn(.05,.2),e.leaves,!1),w=[],g=[],m=new _t(yn(3),e.bracts,!1),x=new _t(Go(.5),e.bark,!1),M=new _t(bn(.035,.15),e.leaves,!0),k=Oe(4242),D=new Re,P=[],b=[],T=[],C=[],Z=[],Y=Math.max(.3,t),$=(y,z,E,R,L,W,F,oe,he=P)=>{const _=Math.hypot(R-y,L-z,W-E),X=new Lt(oe,F,_,7,1,!0);X.translate(0,_/2,0);const ve=new O(R-y,L-z,W-E).normalize();X.applyQuaternion(new X1().setFromUnitVectors(new O(0,1,0),ve)),X.translate(y,z,E),he.push(X)},ie=(y,z,E,R,L)=>{const W=new On(R,R>.3?2:1),F=W.getAttribute("position");for(let oe=0;oe<F.count;oe++){const he=new O().fromBufferAttribute(F,oe),_=1+.055*Math.sin(18*he.x+13*he.y+22*he.z+y);F.setXYZ(oe,he.x*_,he.y*_*L,he.z*_)}W.translate(y,z,E),w.push(W)},V=(y,z,E,R,L,W,F=u,oe=.09,he,_=s)=>{ie(y,z,E,R*.94,.85);const X=Math.round(L*Y);for(let ve=0;ve<X;ve++){const ge=_()*2-1,K=_()*Math.PI*2,J=R*(.79+.14*Math.cbrt(_())),le=Math.sqrt(1-ge*ge)*Math.cos(K),ee=Math.sqrt(1-ge*ge)*Math.sin(K),te=y+le*J,de=z+ge*J*.85,ze=E+ee*J;if(!(de<.02))if(he&&_()<he.frac)Xe(he.sc,te,de,ze,_()*6,_()*6,_()*6,he.size*q(_,.7,1.3),he.col());else{const A=Math.atan2(le,ee);Xe(F,te,de,ze,Math.acos(Math.max(-1,Math.min(1,ge)))+q(_,-.5,.5),A+q(_,-.6,.6),q(_,-.6,.6),oe*q(_,.75,1.25),dt(_,W))}}};for(const y of n)V(y.x,y.y,y.z,y.r,Math.round(y.n*1.6),1,u,.092,y.flower==="red"?{col:()=>new ke(.72,q(s,.01,.05),.03),frac:.14,sc:f,size:.032}:void 0);const fe=Oe(2520);for(const y of[-1,1]){const[z,E]=se(qe,8.25,y),R=Me+.6;$(z,Me+.43,E,z,R,E,.034,.025);for(let L=0;L<7;L++){const W=L*2.4+y,F=q(fe,.23,.36),oe=z+F*Math.cos(W),he=E+F*Math.sin(W),_=Me+(y<0?1.04:.93)+q(fe,-.22,.24);$(z,R,E,oe,_,he,.014,.005),V(oe,_,he,q(fe,.14,.21),52,1,u,.085,void 0,fe)}}for(const[y,z]of[[9.55,-.91],[10.08,.92]]){const[E,R]=se(qe,y,z);$(E,Me+.28,R,E,Me+.65,R,.023,.013)}const ae=Oe(2202),[G,j]=se(qe,9.66,-.94),H=Me+1.99;$(G,Me,j,G,H,j,.055,.034);for(let y=0;y<58;y++){const z=q(ae,1.49,2.73);Xe(M,G,H,j,-z,y*2.4,0,q(ae,.51,.89),dt(ae,2))}for(const y of[-1,1]){const[z,E]=se(qe,y<0?11.15:11.55,y*.94),R=Me+2.44;$(z,Me+.25,E,z,R,E,.046,.025);for(let L=0;L<8;L++){const[W,F]=se(qe,q(ae,10,12.8),y*q(ae,.23,1)),oe=q(ae,3.24,3.61);$(z,R,E,W,oe,F,.021,.006),V(W,oe,F,q(ae,.24,.43),240,2,u,.12,{col:()=>eo(ae),frac:.027,sc:i,size:.054},ae)}}for(const y of[-1,1]){const z=lt.a0+(y<0?1.7:1.1),[E,R]=se(qe,z,y*(lt.path+.14)),L=Me+.49;$(E,Me,R,E,L,R,.032,.019);for(let W=0;W<5;W++){const[F,oe]=se(qe,z+q(ae,-.35,.35),y*q(ae,.5,1.02)),he=L+q(ae,.08,y<0?.86:.49);$(E,L,R,F,he,oe,.014,.005),V(F,he,oe,q(ae,.18,.32),118,2,u,.115,void 0,ae)}}const ce=Oe(3164);for(let y=0;y<7;y++){const z=1.45+y*.64,E=-145.1-.5036*z-1.32,R=52.7-.864*z+.77,L=q(ce,.39,.7);$(E,0,R,E,L,R,.095,.073);for(let W=0;W<19;W++)Xe(c,E,L,R,-q(ce,.2,1.32),2.4*W+y,0,q(ce,.51,.86),dt(ce,2))}for(const y of[-1,1])for(const z of[1.3,2.2,4.7,5.6,6.5,7.4]){const[E,R]=se(it,z,y*.97);for(const L of[-.23,0,.23])for(let W=0;W<32;W++)Xe(h,E+L*it.ax,.313,R+L*it.az,-q(ce,.18,1.35),2.4*W,0,q(ce,.25,.49),dt(ce,2).multiplyScalar(W%4?1:2.4))}const ye=c1.trees[0],[me,xe]=ye.point;$(me,0,xe,me,1.55,xe,.068,.044),V(me,1.65,xe,.65,820,1,u,.08),C.push({x:me,z:xe,r:.14});const Ae=()=>Tn([...[u,d,l,i,f,c,v,h,p,m,x,M].flatMap(y=>[y.mats,y.cols]),C,Z,w,g,P,b,T,D.idx]),Ye=o.beds;for(let y=0;y<Ye.length;y++){const z=Ye[y];if(z.width<.3)continue;const[E,R]=Ve(At,z.x,z.z),L=E>.7&&E<2.2&&R<0&&R>-1.55,W=z.lane==="cervantes"&&(L||Dn(z.x,z.z))?Ae():void 0,F=Ye[y-1];F&&F.lane===z.lane&&Math.hypot(F.x-z.x,F.z-z.z)<.9;const oe=Math.floor(z.s/6.5)+(z.nx>0?100:0),he=Oe(oe*7919+z.lane.length*31)(),_=z.width;{const X=Math.min(.42,_*.55),ve=[new ke(.85,.8,.72),new ke(.75,.22,.42),new ke(.45,.3,.75),new ke(.9,.55,.08)][Math.floor(Oe(oe*31+7)()*4)];_>.8&&y%3===1&&V(z.x,.45,z.z,Math.min(.5,_*.4),180,0,u,.08),V(z.x,.18,z.z,X,150,0,u,.07,{col:()=>ve.clone().multiplyScalar(q(s,.8,1.1)),frac:.16,sc:f,size:.026})}{const X=z.lane==="garden"?Me:0,ve=-z.nz,ge=z.nx;if(y%2===0&&_>.35){const J=new Pn(1,12,6,0,Math.PI*2,0,Math.PI/2);J.scale(Math.min(.6,_*.6),.2+.06*k(),.45),J.rotateY(Math.atan2(z.nx,z.nz)),J.translate(z.x,X+.08,z.z),g.push(J);const le=Oe(y*977+oe)();if(le<.5){const ee=Math.min(.62,_*.5)*q(k,.85,1.15);V(z.x,X+.14+ee*.75,z.z,ee,560,0,u,.095,k()<.35?{col:()=>new ke(.9,.86,.8),frac:.06,sc:f,size:.02}:void 0,k)}else if(le<.72){const ee=le>.56,te=Math.round(120*Y);for(let de=0;de<te;de++){const ze=k()*Math.PI*2,A=Math.sqrt(k())*Math.min(.32,_*.4),N=z.x+Math.cos(ze)*A,ne=z.z+Math.sin(ze)*A,Se=q(k,.5,.9)*(1-A*.8),pe=new ke(q(k,.12,.2),q(k,.2,.28),q(k,.12,.18));Xe(M,N,X+.1,ne,q(k,-.35,.35)+(A>.2?.2:0),k()*6.3,q(k,-.3,.3),Se,pe),ee&&k()<.45&&Xe(f,N+q(k,-.03,.03),X+.1+Se*.95,ne+q(k,-.03,.03),k()*6,k()*6,k()*6,.022,new ke(q(k,.32,.42),q(k,.2,.26),q(k,.62,.78)))}}else{for(let te=0;te<16;te++){const de=te/16*Math.PI*2+k()*.3,ze=te<5?q(k,.15,.4):q(k,.6,1.15),A=new ke(q(k,.17,.22),q(k,.26,.32),q(k,.22,.27));Xe(h,z.x,X+.16,z.z,-ze,de,0,q(k,.75,1),A)}C.push({x:z.x,z:z.z,r:.3})}}const K=Math.round(q(k,2,6)*Y);for(let J=0;J<K;J++){const le=_/2+.16+Math.pow(k(),2)*.4,ee=q(k,-.35,.35),te=z.x-z.nx*le+ve*ee,de=z.z-z.nz*le+ge*ee;k()<.7?Xe(m,te,X+.004,de,-Math.PI/2+q(k,-.2,.2),k()*6.3,0,q(k,.025,.04),eo(k)):Xe(x,te,X+.006,de,-Math.PI/2+q(k,-.25,.25),k()*6.3,0,q(k,.05,.08),new ke(q(k,.45,.6),q(k,.3,.4),q(k,.12,.18)))}}if(he<.2){const X=.75+.35*Oe(oe*13)(),ve=new uo(.62,X,Math.min(_,.95)*.9);ve.lookAt(new O(z.nx,0,z.nz)),ve.translate(z.x,X/2,z.z),w.push(ve);const ge=340;for(let K=0;K<ge*Y;K++){const J=s(),le=q(s,-.3,.3),ee=Math.min(_,.95)*.45,te=J<.35?q(s,-ee,ee):(J<.7?-1:1)*(ee-.002),de=z.x-z.nz*le+z.nx*te,ze=z.z+z.nx*le+z.nz*te,A=J<.35?X-.002:q(s,.05,X);Xe(d,de,A,ze,q(s,-1.5,1.5),s()*6.3,q(s,-1,1),.065*q(s,.8,1.2),dt(s,1))}}else if(he<.62){if(y%2===0){const X=Math.min(.55,_*.55),ve=he<.52;V(z.x,X*.95,z.z,X,160,0,u,.07,ve?{col:()=>new ke(q(s,.3,.4),q(s,.45,.55),q(s,.75,.9)),frac:.22,sc:f,size:.018}:{col:()=>new ke(.75,q(s,.02,.06),.04),frac:.08,sc:f,size:.025})}}else if(he<.8){if(y%2===0){const X=Math.round(16*Y);for(let ve=0;ve<X;ve++){const ge=s()*Math.PI*2,K=q(s,.3,1.1);Xe(l,z.x+q(s,-.2,.2),q(s,.05,.3),z.z+q(s,-.2,.2),-K,ge,0,q(s,.22,.38),dt(s,0))}}}else if(he<.88&&y%6===0&&_>.6){for(let X=0;X<3;X++){const ve=X/3*Math.PI*2+s(),ge=q(s,.38,.5);V(z.x+Math.cos(ve)*.22,ge*.95+q(s,0,.25),z.z+Math.sin(ve)*.22,ge,200,0,u,.075,{col:()=>new ke(.9,.86,.78),frac:.05,sc:f,size:.02})}C.push({x:z.x,z:z.z,r:.35})}else V(z.x,.18,z.z,.3,90,0,u,.07);W==null||W()}{((R,L,W,F,oe)=>{for(let he=0;he<oe*Y;he++){const _=k()*L,ve=(k()<.5?-1:1)*(W-.03-Math.pow(k(),3)*.4),ge=R.ox+R.ax*_+R.cx*ve,K=R.oz+R.az*_+R.cz*ve;k()<.62?Xe(m,ge,F+.006,K,-Math.PI/2+q(k,-.45,.45),k()*6.3,q(k,-.3,.3),q(k,.04,.065),eo(k).multiplyScalar(q(k,.85,1.25))):Xe(x,ge,F+.012,K,-Math.PI/2+q(k,-.6,.6),k()*6.3,q(k,-.6,.6),q(k,.07,.11),new ke(q(k,.42,.58),q(k,.28,.38),q(k,.1,.16)))}})(tt,vt,$e,Ge,64);const z=Oe(60613);((R,L,W,F,oe,he)=>{for(let _=0;_<he;_++){const X=q(z,L,W),ge=(_%2===0?-1:1)*(F-q(z,.28,.8)),K=Math.round(q(z,7,15));for(let J=0;J<K;J++){const le=Math.pow(z(),.7)*q(z,.16,.32),ee=z()*Math.PI*2,te=X+Math.cos(ee)*le*1.6,de=Math.max(-F+.22,Math.min(F-.22,ge+Math.sin(ee)*le)),ze=R.ox+R.ax*te+R.cx*de,A=R.oz+R.az*te+R.cz*de;if(z()<.72)Xe(m,ze,oe+.006+J*4e-4,A,-Math.PI/2+q(z,-.3,.3),z()*6.3,q(z,-.25,.25),q(z,.075,.11),eo(z).multiplyScalar(q(z,1,1.3)));else{const ne=z()<.5?new ke(q(z,.5,.62),q(z,.33,.42),q(z,.1,.15)):new ke(q(z,.32,.42),q(z,.2,.26),q(z,.08,.12));Xe(x,ze,oe+.02,A,-Math.PI/2+q(z,-.7,.7),z()*6.3,q(z,-.9,.9),q(z,.11,.16),ne)}}}})(tt,1,vt-.3,$e,Ge,3)}for(const y of o.climbers){const z=y.q[0]-y.p[0],E=y.q[1]-y.p[1],R=Math.hypot(z,E);if(R<1)continue;const L=z/R,W=E/R,[F,oe]=$t(...y.p),he=F>29&&F<29.6&&oe<-1.7&&oe>-2.1,_=F>8&&F<26.1&&Math.abs(oe)<2.3||he?Ae():void 0,[X,ve]=Ve(qe,...y.p),ge=Math.hypot(X+3.384,ve-2.459)<.05&&Math.abs(R-17.1)<.05&&Math.abs(y.top-1.95)<.01,K=Math.max(1,Math.floor(R/3.2));for(let J=0;J<K;J++){if(s()>.8&&y.base===void 0)continue;const le=(J+.5)*(R/K)+(y.base===void 0?q(s,-.6,.6):0),ee=y.base===void 0?q(s,1.4,2.6):R,te=y.p[0]+L*(y.stemAt??le)+y.n[0]*.12,de=y.p[1]+W*(y.stemAt??le)+y.n[1]*.12;if(a(te,de,.05))continue;const ze=ge&&J===0?Ae():void 0,A=0;$(te-y.n[0]*.06,A,de-y.n[1]*.06,te-y.n[0]*.04,y.top*.7,de-y.n[1]*.04,.045,.028);for(let ne=0;ne<2;ne++){const Se=q(s,-.5,.5);s(),$(te-y.n[0]*.04,y.top*.45,de-y.n[1]*.04,te+L*Se-y.n[0]*.03,y.top-q(s,.3,.6),de+W*Se-y.n[1]*.03,.018,.01)}const N=Math.round(ee*62*Y);for(let ne=0;ne<N;ne++){const Se=q(s,-.5,.5)*ee,pe=Math.pow(s(),.7),Ue=y.top+.2-pe*(y.base===void 0?Math.min(2.4,y.top*.85):y.top-y.base)*(.55+.45*Math.cos(Se*1.4));if(Ue<.25)continue;const ft=.08+q(s,0,.3)*(1-pe*.6)+(Ue>y.top-.25?q(s,-.35,.05):0),rt=q(s,.14,.26),Rt=s(),xt=Math.round(q(s,14,26)),Ht=eo(s);Rt<.25&&Ht.setRGB(q(s,.42,.55),q(s,.01,.03),q(s,.08,.14));for(let g0=0;g0<xt+14;g0++){const J0=q(s,-1,1)*rt,Ta=q(s,-1,.6)*rt,o1=q(s,-.4,1)*rt,on=y.p[0]+L*(le+Se+J0)+y.n[0]*(ft+o1),bo=Ue+Ta,nn=y.p[1]+W*(le+Se+J0)+y.n[1]*(ft+o1);if(!(bo<.15)&&!(a(on,nn,-.05)&&bo<2))if(g0<xt){const Ea=Ht.clone().multiplyScalar(q(s,.8,1.15));Xe(i,on,bo,nn,s()*6,s()*6,s()*6,q(s,.045,.07),Ea)}else Xe(u,on,bo,nn,s()*6,s()*6,s()*6,q(s,.08,.12),dt(s,1))}}for(const ne of[1.2,2,2.8]){if(y.base!==void 0||ne>y.top-.15||ne<A+.3)continue;const Se=y.p[0]+L*le+y.n[0]*.035,pe=y.p[1]+W*le+y.n[1]*.035;D.obox(Se,pe,L,W,ee+.4,.008,ne-.004,ne+.004)}ze==null||ze(),Z.push({x:te,z:de,kind:"cicada"})}if(ge){const J=Oe(2203),le=(te,de)=>[y.p[0]+L*te+y.n[0]*.084,de,y.p[1]+W*te+y.n[1]*.084],ee=(te,de)=>{for(let ze=1;ze<te.length;ze++){const A=le(...te[ze-1]),N=le(...te[ze]),ne=de*.79;if($(...A,...N,de,ne),de=ne,N[1]<.9)continue;const Se=Math.round(21*Y);for(let pe=0;pe<Se;pe++){const Ue=q(J,.25,1),[ft,rt,Rt]=A.map((xt,Ht)=>xt+Ue*(N[Ht]-xt));Xe(u,ft,rt,Rt,q(J,.2,2.9),J()*6.28,J()*6.28,q(J,.065,.13),dt(J,1))}}};ee([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),ee([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),ee([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),ee([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),ee([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019)}_==null||_()}const je=(y,z,E,R,L)=>{if(a(y,z,.3))return;const W=Oe(Math.round(y*1009+z*1709)),F=Oe(Math.round(z*1777+y*379)),oe=new O(y+q(W,-.14,.14),E*.49,z+q(W,-.14,.14));$(y,0,z,oe.x,oe.y,oe.z,.16,.11);const he=L?6:5;for(let _=0;_<=he;_++){const X=_*2*Math.PI/he+q(W,-.25,.25),ve=_===he?0:R*q(W,.36,.52),ge=new O(y+Math.cos(X)*ve,E*(_===he?.87:q(W,.65,.78)),z+Math.sin(X)*ve);$(oe.x,oe.y,oe.z,ge.x,ge.y,ge.z,.084,.043);for(let K=0;K<6;K++){const J=X+K*2.4,le=R*q(W,.11,.27),ee=ge.clone().add(new O(le*Math.cos(J),R*q(W,-.025,.21),le*Math.sin(J)));$(ge.x,ge.y,ge.z,ee.x,ee.y,ee.z,.034,.012);const te=R*q(W,.14,.21);ie(ee.x,ee.y,ee.z,te*.82,.84);for(let de=0;de<18;de++){const ze=de*2.4+J,A=(de+.5)/9-1,N=Math.sqrt(1-A*A),ne=new O(Math.cos(ze)*N,A*.84,Math.sin(ze)*N).multiplyScalar(te),Se=ee.clone().addScaledVector(ne,.53),pe=ee.clone().add(ne);$(ee.x,ee.y,ee.z,pe.x,pe.y,pe.z,.011,.004);for(let Ue=0;Ue<Math.ceil(6+6*Y);Ue++){const ft=pe.clone().lerp(Se,F()*.42);Xe(u,ft.x,ft.y,ft.z,q(F,.55,2.25),Math.PI/2-ze+q(F,-1.35,1.35),q(F,-.75,.75),q(F,.1,.18),dt(F,K%3===0?2:0))}}}}C.push({x:y,z,r:.3}),Z.push({x:y,z,kind:"cicada"})},We=(y,z,E)=>{const R=y+q(s,-.4,.4),L=z+q(s,-.4,.4);$(y,0,z,R,E,L,.26,.2,b),$(R,E-.6,L,R,E+.15,L,.3,.34,b);const W=26;for(let F=0;F<W;F++){const oe=F%3===0,he=oe?q(s,.35,.75):q(s,-.45,.1),_=F*2.399+s()*.25;Xe(v,R,E+(oe?.12:0),L,he,_,q(s,-.15,.15),(oe?.75:1)*q(s,.9,1.15),dt(s,2))}C.push({x:y,z,r:.35})},Ce=(y,z,E)=>{$(y,0,z,y,E*.3,z,.12,.1);const R=new Lt(.06,.5,E-.7,10,6),L=R.getAttribute("position");for(let F=0;F<L.count;F++){const oe=L.getY(F)/(E-.7)+.5,he=Math.sin(Math.min(1,(1-oe)*1.25)*Math.PI*.5)*.5+.04,_=Math.atan2(L.getZ(F),L.getX(F)),X=he*(.9+.15*Math.sin(_*5+oe*9));L.setXYZ(F,Math.cos(_)*X,L.getY(F),Math.sin(_)*X)}R.computeVertexNormals(),R.translate(y,.7+(E-.7)/2,z),w.push(R);const W=Math.round(1700*Y);for(let F=0;F<W;F++){const oe=s(),he=.6+oe*(E-.6),_=.55*Math.sin(Math.min(1,(1-oe)*1.25)*Math.PI*.5)*(.85+.25*s())+.05,X=s()*Math.PI*2;Xe(d,y+Math.cos(X)*_,he,z+Math.sin(X)*_,q(s,-1.2,0),X+Math.PI/2,q(s,-.5,.5),q(s,.13,.18),dt(s,1))}};je(-149.3,37,4.6,2.6,!0),je(-147.2,42.8,4.2,2.4,!0),je(-168.46,11.7,6,3.4,!1),je(-163,15.9,5.2,3,!1),je(-175.35,7,4.4,3,!0),je(-157.2,61.8,4,2.2,!0),je(-139,47,5,3,!1),je(-166.5,79.7,4.2,2.4,!0);const S=Ae();We(-188.4,75.6,9),S();for(const[y,z,E]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])We(y,z,E);for(const[y,z,E]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])Ce(y,z,E);const I=(y,z,E)=>{for(let L=0;L<34;L++){const W=L/34,F=.15+W*1.15,oe=new ke(q(s,.1,.14),q(s,.2,.25),q(s,.15,.19));Xe(h,y,.04,z,-F,L*2.399+s()*.2,0,E*(1.05-W*.45)*q(s,.9,1.1),oe)}C.push({x:y,z,r:.35*E+.2})},U=(y,z,E=1)=>{for(let R=0;R<12;R++){const L=s()*6.3,W=q(s,.1,.6);$(y,0,z,y+Math.sin(L)*Math.sin(W)*.5*E,Math.cos(W)*.5*E,z+Math.cos(L)*Math.sin(W)*.5*E,.012*E,.01*E),Xe(h,y+Math.sin(L)*Math.sin(W)*.5*E,Math.cos(W)*.5*E,z+Math.cos(L)*Math.sin(W)*.5*E,-W-.2,L,q(s,-.3,.3),q(s,.5,.75)*E,dt(s,0))}for(let R=0;R<4;R++){const L=y+q(s,-.25,.25),W=q(s,.85,1.1)*E,F=z+q(s,-.25,.25);$(y,0,z,L,W,F,.009*E,.005*E),Xe(f,L,W,F,0,s()*6,1.4,.06,new ke(.8,.28,.03))}C.push({x:y,z,r:.4})};We(-169.9,11.6,5.4),We(-169.7,28.4,4.3),U(-178.87,26.5,2.4),U(-178.15,26.19,2.1),U(-172.2,28.4),I(-178,28.1,.75),I(-183.1,12.5,.9),I(-169.4,12.2,.7);const B=(y,z,E,R,L,W,F=0)=>{const oe=Math.hypot(E-y,R-z),he=(E-y)/oe,_=(R-z)/oe,X=new uo(oe-F,L-.08,W-.1);X.rotateY(-Math.atan2(_,he)),X.translate((y+E-F*he)/2,(L-.08)/2,(z+R-F*_)/2),w.push(X);const ve=Math.round(oe*W*260*Y);for(let ge=0;ge<ve;ge++){const K=q(s,0,oe-F),J=s();let le=q(s,-.5,.5)*W,ee=q(s,.05,L);J<.4?ee=L+q(s,-.04,.02):le=(J<.7?-.5:.5)*W+q(s,-.03,.03),Xe(d,y+he*K-_*le,ee,z+_*K+he*le,q(s,-1.5,1.5),s()*6.3,q(s,-1,1),.07*q(s,.8,1.2),dt(s,1))}for(let ge=.3;ge<oe-F;ge+=.6)C.push({x:y+he*ge,z:z+_*ge,r:W*.5+.05})};for(const[y,z,E]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){B(...se(at,y,1.23),...se(at,z,1.23),E,.59);for(let R=y+.28;R<z;R+=.47){const[L,W]=se(at,R,1.11);V(L,E-.1,W,.24,95,0,u,.072,{col:()=>new ke(.36,.45,.84),frac:.24,sc:f,size:.043})}}for(const y of[-1,1]){const z=se(it,-.3,y*1.6),E=se(it,-3.7,y*1.6);B(...z,...E,y>0?1.1:.74,.68)}B(Ee.x0+.6,Ee.z1-.55,Ee.x1-2.2,Ee.z1-.55,.85,.7),B(Ee.x0+.5,Ee.z0+.8,Ee.x0+.5,Ee.z1-2.6,.95,.7),B(Ee.x0+1.2,Ee.z0+.5,Ee.x1-3,Ee.z0+.5,.8,.6);{const y=Math.round(9e3*Y);for(let z=0;z<y;z++){const E=q(s,Ee.x0+.9,Ee.x1-.3),R=q(s,Ee.z0+.9,Ee.z1-1);if(Gn(E,R))continue;const L=new ke(q(s,.05,.1),q(s,.12,.2),q(s,.025,.045));Xe(p,E,0,R,q(s,-.35,.35),s()*6.3,q(s,-.3,.3),q(s,.06,.11),L)}}for(const y of c1.trees.slice(1)){const[z,E]=y.point;$(z,0,E,z,y.trunk+.54,E,.065,.04),V(z,y.trunk+y.crownHeight/2,E,y.crown/2,960,1,u,.076),C.push({x:z,z:E,r:.15})}for(const y of s0.cypresses)Ce(y.at[0],y.at[1],y.height);for(const y of vo.planters){const z=(y.o[0]+y.o[1])/2;B(...se(At,y.s[0],z),...se(At,y.s[1],z),y.planting.height,.34);for(let E=y.s[0]+.2;E<y.s[1];E+=.37){const[R,L]=se(At,E,z);V(R,q(ce,1.14,1.38),L,.245,126,0,u,.068,{col:()=>new ke(.85,.15,.025),frac:.12,sc:f,size:.044})}}for(const y of Oo){const[z,E,R,L]=y;for(let W=0;W<3800*Y;W++){const F=s(),oe=s(),he=_=>(1-oe)*(z[_]+(E[_]-z[_])*F)+oe*(L[_]+(R[_]-L[_])*F);Xe(p,he(0),.098,he(1),q(s,-.38,.38),s()*6.28,0,q(s,.035,.076),dt(s,2))}}for(const y of[-1,1]){const[z,E]=se(Ze,-1.55,y*1.34);for(let W=0;W<24;W++)Xe(l,z,Ge+.08,E,-q(ce,.14,.83),W*2.4,0,q(ce,.65,1.42),dt(ce,0));const[R,L]=se(Ze,kt-1.65,y*.83);D.obox(R,L,1,0,.013,.013,2.82,3.46),V(R,2.78,L,.36,325,1,u,.075);for(let W=0;W<6;W++){const F=W*2.39;for(let oe=0;oe<11;oe++)Xe(u,R+Math.cos(F)*.22,2.73-oe*.05,L+Math.sin(F)*.22,2.1,F+oe,0,.135,dt(ce,0))}}We(-122.57,81.95,7.1),je(-138.07,82.45,4.3,2.2,!0),je(-142.07,86.45,5.7,3.4,!1),je(-139.07,98.45,5.5,2.6,!1);for(const[y,z]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])U(y,z,2.6);B(-138.64,90.42,-134.84,98.71,1.44,.8);for(let y=0;y<32;y++){const z=y/32,E=-138.39+z*3.68,R=90.36+z*8.22;V(E,q(ce,1.27,1.48),R,q(ce,.21,.32),90,1,u,.085,{col:()=>new ke(.71,.024,.04),frac:.085,sc:f,size:.057})}B(-134.96,98.59,-136.61,99.59,1.42,.66);for(let y=0;y<9;y++)V(-134.95-y*.2,1.37,98.66+y*.12,.235,80,1,u,.08,{col:()=>new ke(.71,.024,.04),frac:.09,sc:f,size:.055});B(-135.95,83.3,-125,82.1,1.15,.65),B(-124.9,82.1,-118.3,83.5,1.14,.69),B(-118.2,86.22,-117.1,93.57,1.04,.85),B(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[y,z]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])U(y,z,2.38);je(-112.4,84.9,5.7,3.3,!1),We(-111.8,89.3,8.7),Ce(-115.2,86.8,5.4);const re=[u.build("leaves"),d.build("hedge-leaves"),l.build("big-leaves"),i.build("bougainvillea"),f.build("flowers"),c.build("fan-palms"),v.build("feather-palms"),h.build("blades"),p.build("lawn-tufts"),m.build("fallen-petals"),x.build("dry-leaves"),M.build("herbs")];if(D.vertexCount){const y=new _e(D.build(),e.ironBlack);y.castShadow=!0,y.receiveShadow=!0,r.add(y)}for(const y of re)y&&r.add(y);const ue=(y,z,E)=>{if(!y.length)return;const R=X0(y),L=new _e(R,z);L.castShadow=!0,L.receiveShadow=!0,L.name=E,r.add(L)};return ue(P,e.bark,"trunks"),ue(b,e.palmBark,"palm-trunks"),ue(T,e.foliageCore,"hedge-cores"),ue(w,e.foliageCore,"foliage-cores"),ue(g,e.soilMound,"soil-mounds"),{group:r,obstacles:C,emitters:Z}}function X0(e){const o=[],t=[],a=[],n=[];for(const s of e){const u=(s.index,s),d=o.length/3,l=u.getAttribute("position"),i=u.getAttribute("normal"),f=u.getAttribute("uv");for(let c=0;c<l.count;c++)o.push(l.getX(c),l.getY(c),l.getZ(c)),i?t.push(i.getX(c),i.getY(c),i.getZ(c)):t.push(0,1,0),f?a.push(f.getX(c),f.getY(c)):a.push(0,0);if(u.index)for(let c=0;c<u.index.count;c++)n.push(u.index.getX(c)+d);else for(let c=0;c<l.count;c++)n.push(d+c);s.dispose()}const r=new Bt;return r.setAttribute("position",new Je(o,3)),r.setAttribute("normal",new Je(t,3)),r.setAttribute("uv",new Je(a,2)),r.setIndex(o.length/3>65535?new $1(n,1):new H1(n,1)),r.computeBoundingSphere(),r}let V0=[],lo=[];function _1(e,o,t,a,n=28){const r=new K1(e.map(([s,u])=>new st(s,u)),n);return r.translate(o,t,a),r}function Wn(e,o,t=0){for(const a of jt)if(m0(a,e,o).d<=a.hw+t)return!0;for(const a of pt)if(yt(a,e,o,t))return!0;return e>Ee.x0-t&&e<Ee.x1+t&&o>Ee.z0-t&&o<Ee.z1+t}function Ci(){const e=[];for(const t of jt)for(const a of qr(t,t.front))e.push([bt(a)]);e.push([bt(ht(qe,-2.6,Mt+.01,-Te-.3,Te+.3))]);for(const{side:t,bays:a}of t1)for(const n of a)e.push([bt(ht(qe,n-Z0/2-.04,n+Z0/2+.04,t*(Te+.25),t*(Te+Bo+.12)))]);e.push([bt(ht(qe,et.a0,et.a1,-et.hw,et.hw))]),e.push([bt(ht(qe,lt.a0-.01,lt.a1+.3,-1.7-.32,lt.hw+.32))]),e.push([bt(ht(tt,-1,vt+1.05,-$e-.3,$e+.3))]),e.push([bt([[Ee.x0,Ee.z0],[Ee.x1,Ee.z0],[Ee.x1,Ee.z1],[Ee.x0,Ee.z1]])]);for(const t of Oo)e.push([bt(t)]);e.push([bt(aa)]),e.push([bt(ht(xo,-.4,4.55,-.6,.6))]),e.push([bt(ht(Ze,-1.2,kt+1.3,-1.65,1.65))]);const o=[];for(let t=0;t<20;t++)o.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return e.push([bt(o)]),e}function bt(e){const o=e.map(n=>[n[0],n[1]]),t=o[0],a=o[o.length-1];return(t[0]!==a[0]||t[1]!==a[1])&&o.push([t[0],t[1]]),o}function F1(e,o,t){for(const a of e){if(!e0(o,t,a[0]))continue;let n=!1;for(let r=1;r<a.length;r++)e0(o,t,a[r])&&(n=!0);if(!n)return!0}return!1}function C0(e){return(o,t,a,n,r,s,u)=>{const d=(t+a)/2,l=(n+r)/2,i=e.p[0]+e.d[0]*d+e.n[0]*l,f=e.p[1]+e.d[1]*d+e.n[1]*l;o.obox(i,f,e.d[0],e.d[1],Math.abs(a-t),Math.abs(r-n),s,u)}}function Ai(e,o,t,a,n,r){const s=(v,h)=>[o.p[0]+o.d[0]*v+o.n[0]*h,o.p[1]+o.d[1]*v+o.n[1]*h],u=s(t,.02),d=s(a,.02),l=s(a,r),i=s(t,r),f=n-r*.38;e.awning.quad([u[0],n,u[1]],[i[0],f,i[1]],[l[0],f,l[1]],[d[0],n,d[1]]),e.awning.quad([i[0],f,i[1]],[i[0],f-.2,i[1]],[l[0],f-.2,l[1]],[l[0],f,l[1]]);const c=C0(o);for(const v of[t+.05,a-.05])c(e.ironB,v-.01,v+.01,0,r,f-.02,f)}function Gi(e,o,t,a,n){const r=C0(o),s=n/2;o0(e,r,t,.85,a+.1,a+2.15),r(e.timberDark,t-s,t+s,0,.95,a-.12,a);for(const h of[t-s+.1,t,t+s-.1])r(e.timberDark,h-.05,h+.05,0,.85,a-.3,a-.12);r(e.timber,t-s,t+s,.88,.95,a+.95,a+1);for(let h=t-s+.04;h<=t+s-.03;h+=.12)r(e.ironB,h-.009,h+.009,.9,.92,a,a+.95);for(const h of[-1,1]){r(e.timber,t+h*s-.035,t+h*s+.035,0,.95,a+.95,a+1);for(let p=.08;p<.9;p+=.12)r(e.ironB,t+h*s-.009,t+h*s+.009,p-.009,p+.009,a,a+.95)}const u=(h,p)=>[o.p[0]+o.d[0]*h+o.n[0]*p,o.p[1]+o.d[1]*h+o.n[1]*p],d=a+2.55,l=u(t-s-.15,0),i=u(t+s+.15,0),f=u(t+s+.15,1.15),c=u(t-s-.15,1.15),v=Math.hypot(1.15,.42);e.roof.quadUV([c[0],d-.42,c[1]],[f[0],d-.42,f[1]],[i[0],d,i[1]],[l[0],d,l[1]],[0,0],[n+.3,0],[n+.3,v],[0,v]),e.soffit.quad([l[0],d-.05,l[1]],[i[0],d-.05,i[1]],[f[0],d-.46,f[1]],[c[0],d-.46,c[1]]),r(e.terra,t-s-.15,t+s+.15,1.08,1.15,d-.5,d-.42);for(const h of[-1,1])r(e.timberDark,t+h*(s+.05)-.05,t+h*(s+.05)+.05,0,1.05,d-.5,d-.42),r(e.timberDark,t+h*(s+.05)-.04,t+h*(s+.05)+.04,0,.08,d-1.1,d-.42)}function Mn(e,o,t,a){const n=a-.51,[r,s]=se(o,t,0);for(const u of[-.077,.077])for(const d of[-.077,.077])De(e.ironB,o,t+u-.006,t+u+.006,d-.006,d+.006,n,n+.245);if(o===qe){const u=ht(o,t-.074,t+.074,-.074,.074);for(let d=0;d<u.length;d++){const[l,i]=u[d],[f,c]=u[(d+1)%u.length];e.pane.quad([l,n,i],[f,n,c],[f,n+.244,c],[l,n+.244,i])}e.ironB.horizontal(ht(o,t-.083,t+.083,-.083,.083),n+.244,!1),e.ironB.horizontal(ht(o,t-.09,t+.09,-.09,.09),n-.012,!1)}else De(e.pane,o,t-.074,t+.074,-.074,.074,n,n+.245);De(e.ironB,o,t-.09,t+.09,-.09,.09,n-.012,n+.01),V0.push(_1([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],r,n+.245,s)),V0.push(_1([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],r,n-.07,s))}function L1(e,o,t,a,n,r,s,u){const d=[o.d[0]*Math.cos(s)*u+o.n[0]*Math.sin(s),o.d[1]*Math.cos(s)*u+o.n[1]*Math.sin(s)],l=o.p[0]+o.d[0]*t+o.n[0]*.03,i=o.p[1]+o.d[1]*t+o.n[1]*.03,f=l+d[0]*(a/2),c=i+d[1]*(a/2),v=[d[0]*u,d[1]*u];e.timber.obox(f,c,v[0],v[1],a,.035,n,n+.06),e.timber.obox(f,c,v[0],v[1],a,.035,r-.06,r);for(const h of[-1,1])e.timber.obox(f+d[0]*h*(a/2-.025),c+d[1]*h*(a/2-.025),v[0],v[1],.05,.035,n,r);for(let h=n+.08;h<r-.08;h+=.055)e.timber.obox(f,c,v[0],v[1],a-.08,.026,h,h+.035)}function Dt(e,o,t,a,n,r,s,u=e.timber){o(u,t,t+.05,s,s+.035,n,r),o(u,a-.05,a,s,s+.035,n,r),o(u,t,a,s,s+.035,n,n+.06),o(u,t,a,s,s+.035,r-.06,r);for(let l=n+.08;l<r-.08;l+=.055)o(u,t+.04,a-.04,s+.005,s+.035-.004,l,l+.035)}function Nn(e,o,t,a,n,r,s){const u=a/2+.06,d=.016;for(let l=t-u+.05;l<=t+u-.04;l+=.105)o(e.ironG,l-d/2,l+d/2,s-d,s,n-.02,r+.02);for(const l of[n+.05,(n+r)/2,r-.05])o(e.ironG,t-u,t+u,s-d*1.4,s+.004,l-.012,l+.012),o(e.ironG,t-u-.01,t-u+.01,.01,s,l-.01,l+.01),o(e.ironG,t+u-.01,t+u+.01,.01,s,l-.01,l+.01);for(let l=n+.2;l<r-.1;l+=.3)o(e.ironG,t-u-.008,t-u+.008,.02,s,l-.008,l+.008),o(e.ironG,t+u-.008,t+u+.008,.02,s,l-.008,l+.008);o(e.painted,t-u-.08,t+u+.08,0,s+.07,r+.03,r+.1),o(e.painted,t-u-.04,t+u+.04,0,s+.04,r+.1,r+.15),o(e.terra,t-u-.05,t+u+.05,0,s+.05,n-.1,n-.03)}let Wo=[];function ka(e,o,t,a){e({obox:(r,s,u,d,l,i,f)=>Wo.push([r,s,f,a])},o-.01,o+.01,0,.002,t,t+.01)}function o0(e,o,t,a,n,r){const s=a/2;ka(o,t,n-.11,s+.08);const u=.17;o(e.glass,t-s,t+s,-.02,.006,n,r),o(e.painted,t-s-.12,t-s,0,u,n-.02,r+.12),o(e.painted,t+s,t+s+.12,0,u,n-.02,r+.12),o(e.painted,t-s-.12,t+s+.12,0,u,r,r+.12),o(e.painted,t-s-.17,t+s+.17,0,u-.03,r+.12,r+.17),o(e.timberDark,t-.02,t+.02,0,.02,n,r),o(e.timberDark,t-s,t+s,0,.02,n+(r-n)*.62,n+(r-n)*.62+.04),o(e.terra,t-s-.14,t+s+.14,0,u+.07,n-.06,n),o(e.painted,t-s-.1,t+s+.1,0,u-.02,n-.11,n-.06)}function qi(e,o,t,a,n){const r=a/2,s=2.12,u=n()<.7?e.timber:e.timberDark;o(u,t-r,t+r,-.04,0,0,s);const d=a>1.15?2:1,l=a/d;for(let i=0;i<d;i++){const f=t-r+i*l;for(let c=0;c<3;c++){const v=.18+c*.64;o(u,f+.09,f+l-.09,0,.022,v,v+.52)}o(e.ironB,f+l*(i===0?.85:.15)-.015,f+l*(i===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,t-r-.09,t-r,-.04,.1,0,s+.09),o(e.timberDark,t+r,t+r+.09,-.04,.1,0,s+.09),o(e.timberDark,t-r-.09,t+r+.09,-.04,.1,s,s+.09),o(e.painted,t-r-.24,t-r-.09,0,.2,0,s+.24),o(e.painted,t+r+.09,t+r+.24,0,.2,0,s+.24),o(e.painted,t-r-.24,t+r+.24,0,.2,s+.09,s+.24),o(e.terra,t-r-.05,t+r+.05,0,.34,0,.11),o(e.ceramic,t+r+.32,t+r+.54,0,.015,1.55,1.72),o(e.coir,t-r+.08,t+r-.08,.36,.86,0,.018),o(e.timberDark,t-r+.06,t+r-.06,.34,.36,0,.02),o(e.painted,t-r-.4,t-r-.32,0,.025,1.18,1.28),o(e.painted,t-r-.385,t-r-.335,0,.012,1.28,2.2),n()<.55&&(o(e.ironG,t+r+.3,t+r+.58,0,.1,1,1.32),ka(o,t+r+.44,1,.13),o(e.ironB,t+r+.34,t+r+.54,.1,.106,1.24,1.26))}function za(e,o,t,a){o(e.painted,t-.13,t+.13,0,.03,a-.08,a+.08);for(let n=-2;n<=2;n++)o(e.ironB,t-.1,t+.1,0,.035,a+n*.028-.006,a+n*.028+.006)}function Un(e,o,t,a){o(e.painted,t-.045,t+.045,.04,.13,.12,a-.15);for(let n=.6;n<a-.3;n+=1.2)o(e.ironB,t-.06,t+.06,0,.05,n,n+.03);o(e.painted,t-.05,t+.12,.04,.16,0,.14),o(e.painted,t-.11,t+.11,0,.2,a-.22,a-.12),o(e.painted,t+.16,t+.42,0,.09,.55,.88)}function Ri(e,o,t){const a=C0(o),n=o.len;if(n<2.4)return;const r=Math.max(1,Math.floor((n-.6)/2.7)),s=n/r,u=ta.some(({facade:l})=>[o.p,o.q].every(([i,f])=>l.some(([c,v])=>Math.hypot(i-c,f-v)<.001))),d=o.H>4.5;for(let l=0;l<r;l++){const i=s*(l+.5),f=t(),c=f<.62&&t()<.55;!u&&f<.62?(o0(e,a,i,.8,1,2),c?(Dt(e,a,i-.41,i-.01,1.01,1.99,.03,e.shutterG),Dt(e,a,i+.01,i+.41,1.01,1.99,.03,e.shutterG)):(Dt(e,a,i-.98,i-.56,1.01,1.99,0,e.shutterG),Dt(e,a,i+.56,i+.98,1.01,1.99,0,e.shutterG))):!u&&f<.8&&(o0(e,a,i,.5,1.45,1.95),Nn(e,a,i,.5,1.45,1.95,.1)),d&&t()<.85&&(o0(e,a,i,.8,3.55,4.75),t()<.5?(Dt(e,a,i-.98,i-.56,3.56,4.74,0,e.shutterG),Dt(e,a,i+.56,i+.98,3.56,4.74,0,e.shutterG)):(Dt(e,a,i-.41,i-.01,3.56,4.74,.03,e.timber),Dt(e,a,i+.01,i+.41,3.56,4.74,.03,e.timber))),t()<.3&&za(e,a,i+.9,.3)}n>3&&t()<.6&&Un(e,a,n-.25,o.H)}function Ii(e,o,t,a,n){e.stucco.obox(o,t,1,0,.6,.48,a,a+n),e.painted.obox(o,t,1,0,.7,.58,a+n,a+n+.06);for(const r of[-1,1])e.painted.obox(o+r*.24,t,1,0,.1,.4,a+n+.06,a+n+.3);e.terra.obox(o,t,1,0,.8,.66,a+n+.3,a+n+.36),e.roof.obox(o,t,1,0,.74,.6,a+n+.36,a+n+.44)}function _i(e,o,t,a){o0(e,o,t,.85,a+.1,a+2.15),o(e.painted,t-.85,t+.85,0,.55,a-.1,a),o(e.ironB,t-.85,t+.85,.5,.54,a+.92,a+.96);for(let n=t-.82;n<=t+.83;n+=.11)o(e.ironB,n-.007,n+.007,.515,.53,a,a+.93);o(e.ironB,t-.86,t-.84,0,.54,a+.92,a+.96),o(e.ironB,t+.84,t+.86,0,.54,a+.92,a+.96)}function Pa(e,o,t,a,n,r){o(e.ironB,t-.015,t+.015,0,.26,a+.33,a+.36),o(e.ironB,t-.04,t+.04,0,.02,a+.2,a+.42),o(e.lantern,t-.07,t+.07,.17,.31,a,a+.28),o(e.ironB,t-.095,t+.095,.145,.335,a+.28,a+.33),o(e.ironB,t-.05,t+.05,.19,.29,a+.33,a+.38),o(e.ironB,t-.08,t+.08,.16,.32,a-.04,a);const s=r.p[0]+r.d[0]*t+r.n[0]*.24,u=r.p[1]+r.d[1]*t+r.n[1]*.24;n.push({x:s,y:a+.14,z:u,hanging:!1})}function Fi(e,o,t,a){const n=C0(o),r=o.len;if(r<1.4)return;const s=Math.max(1,Math.floor((r-.6)/2.5)),u=r/s,d=o.H>4.5;for(let l=0;l<s;l++){const i=u*(l+.5),f=t();if(f<.42?(o0(e,n,i,.95,.85,1.95),t()<.6&&(Dt(e,n,i-.46,i-.01,.86,1.94,.008),Dt(e,n,i+.01,i+.46,.86,1.94,.008)),Nn(e,n,i,.95,.85,1.95,.26),t()<.5&&za(e,n,i+.85,.32)):f<.62?qi(e,n,i,t()<.5?1:1.4,t):f<.78&&(o0(e,n,i,.6,1.25,1.85),Nn(e,n,i,.6,1.25,1.85,.12)),o.kind==="pool"&&f<.78&&t()<.6&&Ai(e,o,i-Math.min(1,u*.42),i+Math.min(1,u*.42),2.45,1.15),d&&o.kind==="pool"&&t()<.5)Gi(e,o,i,3.3,Math.min(1.9,u*.8));else if(d){const c=t();if(c<.55){o0(e,n,i,.9,3.55,4.85);const v=j1(t)*1.3+.15,h=j1(t)*1.3+.15;L1(e,o,i-.58,.46,3.55,4.85,Math.PI-v,1),L1(e,o,i+.58,.46,3.55,4.85,h,1)}else c<.75?_i(e,n,i,3.3):c<.85&&(o0(e,n,i,.9,3.55,4.85),Dt(e,n,i-.46,i-.01,3.56,4.84,.06),Dt(e,n,i+.01,i+.46,3.56,4.84,.06))}l%3===1&&t()<.7&&Pa(e,n,Math.min(r-.3,i+u*.5),2.25,a,o)}r>3&&t()<.75&&Un(e,n,.25,o.H),r>7&&t()<.5&&Un(e,n,r-.25,o.H)}function j1(e){return e()}function Li(e,o){const t=C0(o);t(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),t(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function qo(e,o,t=1){const n=Math.max(.7,Math.min(2.2,t)),r=(.55+n)*.4,s=o.H-.06,u=(h,p)=>[o.p[0]+o.d[0]*h+o.n[0]*p,o.p[1]+o.d[1]*h+o.n[1]*p],d=u(-.05,.55),l=u(o.len+.05,.55),i=u(o.len+.05,-n),f=u(-.05,-n),c=Math.hypot(.55+n,r);e.roof.quadUV([d[0],s,d[1]],[l[0],s,l[1]],[i[0],s+r,i[1]],[f[0],s+r,f[1]],[0,0],[o.len+.1,0],[o.len+.1,c],[0,c]),e.soffit.quad([l[0],s-.05,l[1]],[d[0],s-.05,d[1]],[f[0],s+r-.05,f[1]],[i[0],s+r-.05,i[1]]),e.soffit.quad([d[0],s-.05,d[1]],[l[0],s-.05,l[1]],[i[0],s+r-.05,i[1]],[f[0],s+r-.05,f[1]]);const v=C0(o);for(let h=.18;h<o.len-.1;h+=.5)v(e.timberDark,h-.04,h+.04,0,.55-.12,s-.13,s-.05);v(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,s-.12,s-.02),v(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,s-.025,s+.06);{const[h,p]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let w=.1;w<0;w+=.21){const g=new Lt(.036,.04,.05,12,1,!1);g.rotateX(Math.PI/2),g.rotateY(Math.atan2(o.n[0],o.n[1])),g.translate(h+o.d[0]*w-o.n[0]*.028,s+.018,p+o.d[1]*w-o.n[1]*.028),lo.push(g)}}v(e.stucco,-.05,o.len+.05,-n-.14,-n+.02,o.H-.1,s+r),v(e.terra,-.06,o.len+.06,-n-.12,-n+.1,s+r-.02,s+r+.07),v(e.terra,-.06,o.len+.06,-n-.08,-n+.06,s+r+.07,s+r+.12);for(const h of[-.05,o.len+.05]){const p=u(h,.55),w=u(h,-n);e.stucco.quad([p[0],s-.05,p[1]],[w[0],s-.05,w[1]],[w[0],s+r-.03,w[1]],[p[0],s-.03,p[1]]),e.stucco.quad([p[0],s-.03,p[1]],[w[0],s+r-.03,w[1]],[w[0],s-.05,w[1]],[p[0],s-.05,p[1]])}}function R0(e,o,t,a,n,r,s,u){const d=new z0;d.moveTo(-t,a),d.lineTo(-r,a),d.lineTo(-r,s),d.absarc(0,s,r,Math.PI,0,!0),d.lineTo(r,a),d.lineTo(t,a),d.lineTo(t,n),d.lineTo(-t,n),d.lineTo(-t,a);const l=new j0(d,{depth:u,bevelEnabled:!1,curveSegments:28}),[i,f]=se(e,o,0),c=new Wt().makeBasis(new O(e.az,0,-e.ax),new O(0,1,0),new O(e.ax,0,e.az));return c.setPosition(i,0,f),l.applyMatrix4(c),l}function De(e,o,t,a,n,r,s,u){const[d,l]=se(o,(t+a)/2,(n+r)/2);e.obox(d,l,o.ax,o.az,a-t,r-n,s,u)}function ji(e){const o=new Re,t=new Et;t.name="architecture";const a=new Re,n={stucco:new Re,painted:new Re,glass:new Re,timber:new Re,timberDark:new Re,ironG:new Re,ironB:new Re,terra:new Re,eaveClay:new Re,roof:new Re,lantern:new Re,ceramic:new Re,rubber:new Re,soffit:new Re,pane:new Re,awning:new Re,shutterG:new Re,coir:new Re,hose:new Re},r=[],s=[],u=[],d=[],l=ot(It.origin,It.along),i=[];V0=[],lo=[],Wo=[];const f=Ci();for(const S of Ts)f.push([bt(S)]);const c=b1.filter(S=>!S.passage||S.passage==="Calle Elena covered walkway").map(S=>[bt(S.ring),...S.holes.map(bt)]);let v=[];try{v=a1.difference(a1.union(c[0],...c.slice(1)),...f)}catch(S){console.warn("pilot: clipping failed",S),v=c.map(I=>I)}const h=(S,I)=>{for(const U of b1)if(e0(S,I,U.ring)){const B=x0(U.id)/4294967296;return U.floors>=2?5.75+B*.5:U.floors===1?3.15+B*.3:2.6}return 5.9};for(const S of v){const I=S[0];if(Math.abs(Lo(I))<1.5)continue;let U=0,B=0;for(const z of I)U+=z[0],B+=z[1];U/=I.length,B/=I.length;let re=h(U,B);if(!e0(U,B,I)){const z=I[0],E=I[1];re=h((z[0]+E[0])/2+.01,(z[1]+E[1])/2+.01)}n.stucco.seed=x0(String(U.toFixed(1)))%997/997;const ue=Oe(x0(U.toFixed(1)+"/"+B.toFixed(1)))()<.62,y=S.map((z,E)=>{const R=z.slice(0,-1),L=Lo(R);return(E===0?L>0:L<0)?R:R.slice().reverse()});for(const z of y)for(let E=0;E<z.length;E++){const R=z[E],L=z[(E+1)%z.length],W=L[0]-R[0],F=L[1]-R[1],oe=Math.hypot(W,F);if(oe<.05)continue;const he=[W/oe,F/oe],_=[he[1],-he[0]],[X,ve]=Ve(ct,(R[0]+L[0])/2,(R[1]+L[1])/2);(X>-2&&X<32&&Math.abs(ve)<12?a:n.stucco).quad([L[0],-.02,L[1]],[R[0],-.02,R[1]],[R[0],re,R[1]],[L[0],re,L[1]],0,-.02);const K=(R[0]+L[0])/2+_[0]*.5,J=(R[1]+L[1])/2+_[1]*.5;if(Es(K,J))continue;let le="back";for(const N of jt)m0(N,K,J).d<N.front+.6&&(le="lane");K>Ee.x0&&K<Ee.x1&&J>Ee.z0&&J<Ee.z1&&(le="pool");{const N=J>68?In:Rn,ne=N[0]-K,Se=N[1]-J,pe=Math.hypot(ne,Se);le==="back"&&pe<30&&(ne*_[0]+Se*_[1])/pe>.55&&oe>2.5&&(le="pool")}const ee=yt(pt[0],K,J,.6)||yt(pt[1],K,J,.8)||yt(pt[3],K,J,.8);ee&&(le="back");const de=xs(K,J)?Tn([...Object.values(n).map(N=>N.idx),V0,lo,s,Wo]):void 0,ze={p:R,q:L,d:he,n:_,len:oe,H:re,kind:le};let A=.2;{const N=(R[0]+L[0])/2,ne=(R[1]+L[1])/2;for(;A<8&&e0(N-_[0]*A,ne-_[1]*A,I);)A+=.2}if(le==="back"&&!ee&&z===y[0]&&oe>2.4){const N=(R[0]+L[0])/2+_[0]*1.6,ne=(R[1]+L[1])/2+_[1]*1.6;let pe=N>ro.x0-12&&N<ro.x1+12&&ne>ro.z0-12&&ne<ro.z1+12&&!F1(v,N,ne);for(const Ue of pt)yt(Ue,N,ne,.6)&&(pe=!1);pe&&Ri(n,ze,Oe(x0("b"+R[0].toFixed(2)+","+R[1].toFixed(2))))}if(le==="lane"||le==="pool"){const N=Oe(x0(R[0].toFixed(2)+","+R[1].toFixed(2)));Fi(n,ze,N,s),N()<.35&&oe>2&&u.push({p:R,q:L,n:_,top:Math.min(re,3.2)})}E<0||z!==y[0]||(ue||le==="lane"||le==="pool"?oe>.8&&qo(n,ze,A/2-.05):oe>.3&&Li(n,ze)),de==null||de()}if(ue&&Math.abs(Lo(I))>28&&e0(U,B,I)){const z=Oe(x0("ch"+U.toFixed(1))),E=U+(z()-.5)*1.5,R=B+(z()-.5)*1.5;e0(E,R,I)&&Ii(n,E,R,re-.1,1.7+z()*.5)}try{n.painted.horizontal(y[0],re,!0,void 0,y.slice(1))}catch{}}const p=qe,w=6.15,g=Mt;n.painted.horizontal(ht(p,0,g,-Te-.26,Te+.26),po,!1),De(n.stucco,p,0,g,-Te-.3,Te+.3,po,w);const{risers:m,rampLength:x,rampAcross:M}=zt.level;De(n.terra,p,m[2]+.04,g,-Te,M[0],0,Me-.001),De(n.terra,p,zt.level.rampLength,g,M[0],Te,0,Me-.001),De(n.terra,p,et.a0,et.a1,-et.hw,et.hw,0,Me-.001);const k=Me/m.length;for(let S=0;S<2;S++){const I=m[S];De(n.painted,p,I,m[S+1],-Te,M[0],0,(S+1)*k-.03),De(n.terra,p,I+.04,m[S+1],-Te,M[0],(S+1)*k-.03,(S+1)*k),De(n.painted,p,I,I+.04,-Te,M[0],(S+1)*k-.03,(S+1)*k+.004)}De(n.painted,p,m[2],m[2]+.04,-Te,M[0],0,Me+.004);{const S=M[0],I=Te,U=se(p,0,S),B=se(p,0,I),re=se(p,x,S),ue=se(p,x,I);n.rubber.quad([U[0],.005,U[1]],[B[0],.005,B[1]],[ue[0],Me,ue[1]],[re[0],Me,re[1]]),n.painted.quad([U[0],0,U[1]],[re[0],0,re[1]],[re[0],Me,re[1]],[U[0],.005,U[1]])}const D=[];D.push(R0(p,-.3,Te+.3,0,w,Te-.05,1.72,.3)),D.push(R0(p,g-.3,Te+.3,Me-.01,w,1.15,Me+1.42,.32));for(const[S,I]of[[g-.36,g-.3],[g+.02,g+.08]])for(const U of[-1,1]){const B=U<0?-Te:1.15,re=U<0?-1.15:Te;De(n.painted,p,S,I,B,re,Me+1.37,Me+1.45),n.painted.horizontal(ht(p,S,I,B,re),Me+1.37,!1)}for(const S of[-1,1])De(n.painted,p,g-.36,g+.08,S*1.15-.04,S*1.15+.04,Me+1.37,Me+1.45);for(const S of[-1,1])De(n.painted,p,-.36,-.28,S*(Te-.05),S*(Te+.3),1.67,1.75);const P=et;De(n.stucco,p,P.a0,P.a1+.3,-P.hw-.3,-P.hw,0,3.4),De(n.stucco,p,P.a0,P.a1+.3,P.hw,P.hw+.3,0,3.4);const b=w0.opening/2+w0.pierWidth/2,T=Me+w0.height,C=P.a1;for(const S of[-b,0,b]){const I=w0.pierWidth/2;De(n.painted,p,C-.13,C+.13,S-I,S+I,Me,T),De(n.painted,p,C-.17,C+.17,S-I-.04,S+I+.04,T-.12,T)}const Z=new z0;Z.moveTo(-P.hw,T),Z.lineTo(P.hw,T);for(const S of[P.hw,b/2,0,-b/2,-P.hw])Z.lineTo(S,T+w0.headHeight*(Math.abs(S)===b/2?1:.55));Z.closePath();const Y=new j0(Z,{depth:.28,bevelEnabled:!1}),[$,ie]=se(p,C-.14,0);Y.applyMatrix4(new Wt().makeBasis(new O(-p.cx,0,-p.cz),new O(0,1,0),new O(p.ax,0,p.az)).setPosition($,0,ie)),D.push(Y);for(const S of[-1,1]){const I=S*b/2,U=(b-w0.pierWidth)/2;for(let B=-3;B<=3;B++){const re=I+B*(U-.02)/3,ue=Math.abs(B)===3?.018:.007;De(n.ironG,p,C-ue,C+ue,re-ue,re+ue,Me+.05,Me+2.095)}for(const B of[.05,.95,1.84,2.05])De(n.ironG,p,C-.034,C+.034,I-U,I+U,Me+B,Me+B+.045)}const V=lt,fe=Me+2.25;for(const S of[-1,1]){De(n.stucco,p,V.a0,V.a1+.3,S*V.hw,S*(V.hw+.3),0,fe),De(n.painted,p,V.a0,V.a1+.3,S*(V.hw-.04),S*(V.hw+.34),fe,fe+.07),De(n.painted,p,V.a0+.3,V.a1-.3,S*V.path,S*(V.path+.1),Me,Me+.16);const I=se(p,S>0?V.a0+.4:V.a1-.4,S*V.hw),U=se(p,S>0?V.a1-.4:V.a0+.4,S*V.hw);u.push({p:I,q:U,n:[-p.cx*S,-p.cz*S],top:fe+.05});for(let B=V.a0+.6;B<V.a1-.4;B+=.6){const[re,ue]=se(p,B,S*(V.path+V.hw)/2+S*.05);d.push({x:re,z:ue,nx:p.cx*S,nz:p.cz*S,width:V.hw-V.path-.12,lane:"garden",s:B})}}De(n.terra,p,V.a0,V.a1+.3,-1.7,V.hw,0,Me-.001),De(n.painted,p,V.a1,V.a1+.2,-1.7,V.hw,Me,fe),u.push({p:se(p,P.a0+.2,P.hw),q:se(p,P.a1-.2,P.hw),n:[-p.cx,-p.cz],top:3.4}),u.push({p:se(p,P.a1-.2,-P.hw),q:se(p,P.a0+.2,-P.hw),n:[p.cx,p.cz],top:3.4});const ae=[],G=(S,I,U,B)=>{const[re,ue]=se(p,S,I);ae.push(new Pn(B,14,10).translate(re,Me+U,ue))};for(const{side:S,along:I,width:U,height:B,bays:re}of t1){const ue=(F,oe,he,_,X,ve,ge)=>De(F,p,oe,he,S*Te-Math.max(S*_,S*X),S*Te-Math.min(S*_,S*X),Me+ve,Me+ge),y=I-U/2,z=I+U/2,E=6.55,R=Z0/2,L=re[0]-R,W=re[1]+R;for(const[F,oe]of[[0,L],[re[0]+R,y-.1],[z+.1,re[1]-R],[W,E-.44],[E+.44,g]])ue(n.painted,F,oe,-Bo-.06,0,-Me,2.65);ue(n.painted,L,W,-.025,.016,-.04,r0),ue(n.painted,y-.1,z+.1,-.3,0,B+.08,2.65),n.painted.horizontal(ht(p,y-.1,z+.1,S*Te,S*(Te+.27)),Me+B+.08,!1),ue(n.terra,y-.1,z+.1,-.26,-.025,0,r0);for(const F of re){const oe=F-R,he=F+R,_=Bo,X=r0;ue(n.terra,oe,he,-_-.04,-.025,0,X);const ve=new z0;ve.moveTo(-R,2.1),ve.quadraticCurveTo(0,2.32,R,2.1),ve.lineTo(R,2.65),ve.lineTo(-R,2.65),ve.closePath();const ge=new j0(ve,{depth:_+.05,bevelEnabled:!1,curveSegments:18}),[K,J]=se(p,F,S*Te+Math.min(S,0)*(_+.05));ge.applyMatrix4(new Wt().makeBasis(new O(p.ax,0,p.az),new O(0,1,0),new O(p.cx,0,p.cz)).setPosition(K,Me,J));const le=new _e(ge,e.painted);le.castShadow=le.receiveShadow=!0,t.add(le);const ee=(te,de,ze,A,N,ne,Se)=>ue(te,F+de,F+ze,A-_,N-_,X+ne,X+Se);ee(n.timberDark,-R,R,-.07,-.015,0,2.14),ee(n.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const te of[-1,1])ee(n.timberDark,te*.438-.023,te*.438+.023,-.016,.036,0,2.045),ee(n.timber,te*.373-.036,te*.373+.036,.007,.026,.02,1.98);for(const te of[.02,.82,1.9])ee(n.timber,-.34,.34,.007,.026,te,te+.08);for(let te=0;te<6;te++){const de=-.33+te*.11;ee(n.timberDark,de,de+.106,.008,.017,.1,1.9)}ee(n.glass,-.117,.117,.017,.02,1.23,1.49);for(const te of[-.11,0,.11])ee(n.ironG,te-.01,te+.01,.021,.047,1.18,1.54),ee(n.ironG,-.18,.18,.04,.059,1.35+te,1.37+te);G(F-.32,S*(Te+_-.05),X+.86,.034),ue(n.painted,F-.37,F+.37,-.82,-.14,X,X+.004);for(let te=0;te<9;te++){const de=F-.32+.08*te;ue(n.ceramic,de-.026,de+.026,-.207,-.155,X+.004,X+.006)}for(const te of[-1,1])for(let de=0;de<7;de++){const ze=F+te*.327,A=-.28-de*.08;ue(n.ceramic,ze-.026,ze+.026,A,A+.05,X+.004,X+.006)}ue(n.coir,F-.29,F+.29,-.81,-.22,X+.004,X+.019),ue(n.painted,oe,oe+.022,-.46,-.38,1.16,1.25)}ue(n.timberDark,y-.1,z+.1,-.25,-.19,r0,B+.08);for(const F of[y-.1,z])ue(n.timberDark,F,F+.1,-.19,-.135,r0,B),ue(n.timber,F+.016,F+.084,-.135,-.128,r0,B);ue(n.timberDark,y-.1,z+.1,-.19,-.135,B,B+.08),ue(n.timber,y-.084,z+.084,-.135,-.128,B,B+.064);for(const F of[y,I]){const oe=F+U/2;ue(n.timberDark,F+.004,oe-.004,-.19,-.16,r0+.004,B);for(const[he,_]of[[.12,.79],[.9,B-.1]]){for(const[X,ve]of[[0,.134],[.017,.126]]){const ge=F+.06+X,K=oe-.06-X,J=he+X,le=_-X;for(const ee of[ge,K-.017])ue(n.timberDark,ee,ee+.017,-.16,-ve,J,le);for(const ee of[J,le-.017])ue(n.timberDark,ge+.017,K-.017,-.16,-ve,ee,ee+.017)}ue(n.timber,F+.1,oe-.1,-.16,-.144,he+.04,_-.04)}}for(const F of[-.055,.055])G(I+F,S*(Te+.132),.85,.03);ue(n.painted,E-.44,E+.44,-.3,0,0,.97),ue(n.painted,E-.44,E+.44,-.3,0,2.08,2.65),n.painted.horizontal(ht(p,E-.44,E+.44,S*Te,S*(Te+.17)),Me+2.08,!1),ue(n.terra,E-.46,E+.46,-.25,.065,.96,1),n.terra.horizontal(ht(p,E-.46,E+.46,S*Te,S*(Te-.065)),Me+.96,!1),ue(n.timberDark,E-.44,E+.44,-.25,-.17,1,2.08),Dt(n,ue,E-.44,E,1,2.08,-.16),Dt(n,ue,E,E+.44,1,2.08,-.16),ue(n.ceramic,y-.245,y-.115,0,.016,1.53,1.66),ue(n.painted,5.58,5.9,0,.012,.17,.38);for(let F=0;F<5;F++)ue(n.painted,5.62,5.86,.012,.025,.21+F*.03,.223+F*.03)}const j=new _e(X0(ae),e.brass);j.name="elena-brass-knobs",t.add(j);const H=zt.signs[0],[ce,ye]=se(p,Math.min(H.along,x-H.width/2-.05),Te);i.push({x:ce,z:ye,y:Me+H.up,nx:-p.cx,nz:-p.cz,text:H.text.join(" "),w:H.width});const me=zt.hatch;De(n.painted,p,me.along-me.width/2,me.along+me.width/2,Te-.025,Te,me.up-me.height/2,me.up+me.height/2),Mn(n,p,zt.lantern.along,po);{const S=se(p,-.3,Te+.3),I=se(p,-.3,-Te-.3),U=I[0]-S[0],B=I[1]-S[1],re=Math.hypot(U,B),ue=[U/re,B/re];qo(n,{p:S,d:ue,n:[ue[1],-ue[0]],len:re,H:w})}{const S=Qt.gateway,I=S.opening[1],U=S.thickness/2,B=new z0;B.moveTo(-I-.16,0),B.lineTo(-I,0),B.lineTo(-I,S.archSpring),B.absellipse(0,S.archSpring,I,S.archCrown-S.archSpring,Math.PI,0,!0,0),B.lineTo(I,0),B.lineTo(I+.16,0),B.lineTo(I+.16,S.top-.13),B.quadraticCurveTo(0,S.top+.13,-I-.16,S.top-.13);const re=new j0(B,{depth:S.thickness,bevelEnabled:!1,curveSegments:24});re.rotateY(Math.atan2(it.ax,it.az));const[ue,y]=se(it,-U,0);re.translate(ue,0,y),D.push(re);const z=new z0,E=S.top-.13;z.moveTo(-.98,E-.02),z.quadraticCurveTo(0,E+.27,.98,E-.02),z.lineTo(.98,E+.065),z.quadraticCurveTo(0,E+.355,-.98,E+.065);const R=new j0(z,{depth:.42,bevelEnabled:!1,curveSegments:24}),[L,W]=se(it,-.21,0);R.rotateY(Math.atan2(it.ax,it.az)).translate(L,0,W),D.push(R);for(const[K,J,le]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const ee=le/2;De(n.ironB,it,K-ee,K+ee,J-ee,J+ee,0,.004),De(n.rubber,it,K-ee+.011,K+ee-.011,J-ee+.011,J+ee-.011,.004,.007),De(n.ironB,it,K-.016,K+.016,J-.04,J+.04,.007,.009)}for(const K of S.points){const J=Ve(it,K[0],K[1])[1],le=Math.sign(J),ee=(pe,Ue,ft,rt,Rt,xt,Ht)=>De(pe,it,Ue,ft,Math.min(rt*le,Rt*le),Math.max(rt*le,Rt*le),xt,Ht);ee(n.stucco,-U,U,I+.15,Math.abs(J),0,S.height),ee(n.painted,-U-.025,U+.025,I+.14,Math.abs(J),1.99,2.06);for(let pe=0;pe<=8;pe++){const Ue=-.9+.091*pe,ft=pe===0||pe===8?.018:.009;ee(n.ironG,Ue-ft,Ue+ft,I-.044,I-.016,.045,1.99)}for(const pe of[.045,.26,1.01,1.78,1.96])ee(n.ironG,-.92,-.15,I-.05,I,pe,pe+.032);for(const pe of[.23,1.54])ee(n.ironB,-.22,-.1,I-.06,I+.04,pe,pe+.07);const te=le>0?1.36:1.15;ee(n.painted,.13,8.75,te,te+.18,0,le>0?2.78:1.88),ee(n.painted,.13,8.75,te-.025,te+.205,1.87,1.94);const de=le>0?2.55:1.02,ze=le>0?1.62:1.07;ee(n.timberDark,de,de+ze,te-.03,te,.62,2.02);for(let pe=0;pe<28;pe++)ee(n.timber,de,de+ze,te-.045,te-.03,.63+pe*.049,.67+pe*.049);ee(n.painted,de-.065,de+ze+.065,te-.22,te,.51,.6),ee(n.terra,de-.08,de+ze+.08,te-.24,te,.6,.635);for(let pe=0;pe<=12;pe++){const Ue=de+ze*pe/12;ee(n.ironG,Ue-.011,Ue+.011,te-.212,te-.19,.63,2.07)}for(const pe of[.7,1.46,2.04]){ee(n.ironG,de,de+ze,te-.22,te-.18,pe,pe+.028);for(const Ue of[de,de+ze])ee(n.ironG,Ue-.012,Ue+.012,te-.2,te,pe,pe+.028)}for(const pe of[1.3,2.2,4.7,5.6,6.5,7.4])ee(n.painted,pe-.4,pe+.4,.79,te,0,.31),ee(n.coir,pe-.36,pe+.36,.84,te-.05,.31,.32);const[A,N]=se(it,.16,le*1.01),[ne,Se]=se(it,.16,le*2.38);u.push({p:[A,N],q:[ne,Se],n:[-it.ax,-it.az],top:2.42,base:1.65})}const F=kn.walls.find(K=>K.id==="elena-north-corner-patio-wall");for(let K=0;K<2;K++){const J=F.points[K],le=F.points[K+1],ee=Math.hypot(le[0]-J[0],le[1]-J[1]),te=[(le[0]-J[0])/ee,(le[1]-J[1])/ee],de=[te[1],-te[0]],ze={p:J,d:te,n:de,H:F.height},A=C0(ze);A(n.stucco,K===1?.012:-.12,ee,-F.thickness,0,0,F.height),A(n.painted,-.14,ee+.14,-F.thickness-.03,.04,F.height,F.height+.065);const N=(ne,Se=0)=>[J[0]+ne*te[0]+Se*de[0],J[1]+ne*te[1]+Se*de[1]];if(K)Pa(n,A,Mo.lamp.at,Mo.lamp.y-.33,s,ze);else{const{centre:ne,y:Se,tileW:pe,words:Ue,gap:ft}=Mo.sign,[rt,Rt]=N(ne-.04);i.push({x:rt,z:Rt,y:Se,nx:de[0],nz:de[1],text:Ue.join(" "),w:Ue.join("").length*pe+2*ft});const xt=F.doors[0],Ht=Math.hypot(xt.at[0]-J[0],xt.at[1]-J[1]);for(let g0=0;g0<10;g0++){const J0=Ht+xt.width*(g0/10-.5);A(n.timberDark,J0,J0+xt.width/10-.003,0,.046,0,xt.height)}A(n.ironB,Ht-.07,Ht-.035,.04,.1,1.07,1.14)}for(const ne of Mo.climbers.filter(Se=>Se.segment===K))u.push({p:N(ne.from),q:N(ne.to),n:de,top:ne.base+ne.height-.17,base:ne.base,stemAt:K===0?.36:void 0})}const oe=It.doorWidth/2;De(n.painted,l,-2.5/2,It.wallWidth/2,-.09,.09,0,It.wallHeight+It.rise);for(const K of It.steps){De(n.painted,l,-K.width/2,K.width/2,K.front,K.back,0,K.top-.02);for(let J=0;J<6;J++){const le=K.width*(J/6-.5);De(n.terra,l,le,le+K.width/6-.004,K.front,K.back-.004,K.top-.02,K.top)}}for(let K=0;K<9;K++){const J=oe*(2*K/9-1);De(n.timberDark,l,J,J+2*oe/9-.003,-.115,-.086,It.rise,It.rise+It.doorHeight)}for(const K of[-oe-It.frame.width,oe])De(n.painted,l,K,K+It.frame.width,-.15,.1,0,2.36);De(n.painted,l,-.55,.55,-.19,.14,2.35,2.425),De(n.ironB,l,.21,.27,-.165,-.11,1.31,1.37);const he=kn.walls.find(K=>K.id==="cervantes-north-garden-wall-west"),[_,X]=he.points,ve=ot(X,[_[0]-X[0],_[1]-X[1]]),ge=Math.hypot(_[0]-X[0],_[1]-X[1]);De(n.painted,ve,0,ge,-.11,.11,0,he.height+Ge),De(n.painted,ve,0,ge,-.14,.14,he.height+Ge,he.height+Ge+.065);for(const K of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])u.push({p:se(ve,K,-.13),q:se(ve,K+2.12,-.13),n:[-ve.cx,-ve.cz],top:2.75,base:1.25});for(const K of[-.535,-.175])De(n.ironB,at,-1.015,-.665,K-.175,K+.175,0,.004),De(o,at,-1.004,-.676,K-.164,K+.164,.004,.006);v0.forEach((K,J)=>{const le=Ge*(J+1)/v0.length;De(n.painted,at,K,v0[J+1]??mt,.02,.78,0,le-.005),De(o,at,K-.016,K+.095,.01,.78,le-.043,le+.004)})}Pi(n,e,t,i,u);const xe=tt,Ae=6.05;De(n.stucco,xe,Ct,vt,-$e-.3,-$e,0,Ae),De(n.stucco,xe,Ct,vt,$e,$e+.3,0,Ae),De(n.painted,xe,Ct,vt,-$e,$e,Ft,Ft+.25),De(n.stucco,xe,Ct,vt,-$e-.3,$e+.3,Ae-.2,Ae),n.soffit.horizontal(ht(xe,Ct,vt,-$e,$e),Ft,!1),D.push(R0(xe,Ct-.3,$e+.3,0,Ae,$e-.1,Ge+1.48,.3)),D.push(R0(xe,vt-.3,$e+.3,0,Ae,1.1,Ge+1.73,.3));{const[S,I]=se(xe,3.4,0);Mn(n,xe,3.4,Ft),r.push({x:S,y:Ft-.39,z:I}),s.push({x:S,y:Ft-.39,z:I,hanging:!0});const U=se(xe,Ct-.3,-$e-.3),B=se(xe,Ct-.3,$e+.3),re=B[0]-U[0],ue=B[1]-U[1],y=Math.hypot(re,ue),z=[re/y,ue/y];qo(n,{p:U,d:z,n:[z[1],-z[0]],len:y,H:Ae});const E=se(xe,1.68,$e-.01);i.push({x:E[0],y:Ge+1.74,z:E[1],nx:-xe.cx,nz:-xe.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const R of[-1,1]){const L=(W,F,oe,he,_,X,ve)=>De(W,xe,F,oe,R*$e-Math.max(R*he,R*_),R*$e-Math.min(R*he,R*_),Ge+X,Ge+ve);L(n.painted,Ct,7.1,0,.045,0,.14),L(n.timberDark,2.24,3.96,0,.084,0,2.3),L(n.painted,2.18,4.02,0,.26,0,.095),L(n.terra,2.23,3.97,.08,.24,.095,.11);for(const W of[2.33,3.11]){L(n.timber,W,W+.76,.084,.11,.11,2.22);for(const[F,oe]of[[.2,.86],[.97,2.13]])L(n.timberDark,W+.08,W+.68,.11,.132,F,oe),L(n.timber,W+.11,W+.65,.132,.145,F+.035,oe-.035)}for(const W of[3.02,3.16])L(n.ironB,W,W+.034,.11,.19,.92,.98);L(n.timberDark,5.13,5.91,0,.035,1,2.08);for(let W=0;W<18;W++)L(n.timber,5.16,5.88,.035,.056,1.04+.055*W,1.08+.055*W);L(n.terra,5.08,5.96,0,.13,.96,1)}}{const S=jt.find(W=>W.id==="miguel-inner"),I=S.pts[S.pts.length-2],U=S.pts[S.pts.length-1],B=ot(I,[U[0]-I[0],U[1]-I[1]]),re=Math.hypot(U[0]-I[0],U[1]-I[1]);D.push(R0(B,re-.6,2.6,0,3.6,.85,Ge+2,.35));for(const W of[-1,1]){const F=(_,X,ve,ge,K,J,le)=>De(_,Ze,X,ve,W>0?ge:-K,W>0?K:-ge,Ge+J,Ge+le);F(n.painted,-.36,kt-.94,1.27,1.55,0,3.4),F(n.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const _ of[1.14,1.85]){for(const[X,ve]of[[.12,.84],[.95,2.15]])F(n.timber,_,_+.65,1.18,1.2,X,ve);F(n.ironB,_+.53,_+.58,1.13,1.19,.89,.95)}F(n.painted,1.03,2.63,1.03,1.265,0,.08);const oe=se(Ze,kt-1,W*.54),he=se(Ze,kt-1,W*1.7);u.push({p:oe,q:he,n:[-Ze.ax,-Ze.az],top:3.28,base:2.48})}n.soffit.horizontal(ht(Ze,-.35,kt,-1.27,1.27),Ft,!1),De(n.painted,Ze,-.35,kt,-1.4,1.4,Ft,Ft+.24);for(const W of[2.55,7.35])Mn(n,Ze,W,Ft);for(const W of[-1,1]){const F=1.27*W,oe=Math.min(F,F-W*.05),he=Math.max(F,F-W*.05);De(n.timberDark,Ze,6.35,7.26,oe,he,Ge,Ge+2.14);for(let _=0;_<3;_++)De(n.timber,Ze,6.43,7.18,oe-.02,he+.02,Ge+.16+_*.63,Ge+.71+_*.63)}D.push(R0(Ze,kt-1.18,1.55,0,4,1.05,Ge+1.68,.24));const ue=se(B,re-.6,2.6),y=se(B,re-.6,-2.6),z=y[0]-ue[0],E=y[1]-ue[1],R=Math.hypot(z,E),L=[z/R,E/R];qo(n,{p:ue,d:L,n:[L[1],-L[0]],len:R,H:3.6})}const Ye=(S,I)=>{const[U,B]=Ve(at,S,I);return U>-.95&&U<4.3&&B<0},je=(S,I)=>F1(v,S,I),We=(S,I)=>yt(pt[1],S,I,.35)||yt(pt[2],S,I,.35)||yt(pt[3],S,I,.35)||yt(pt[0],S,I,.1);for(const S of jt){let I=0;for(let U=0;U+1<S.pts.length;U++){const B=S.pts[U],re=S.pts[U+1],ue=Math.hypot(re[0]-B[0],re[1]-B[1]),y=[(re[0]-B[0])/ue,(re[1]-B[1])/ue];for(const z of[-1,1]){const E=[-y[1]*z,y[0]*z],R=.3;let L=null,W=null;const F=he=>{if(L===null)return;const _=L,X=he,ve=B[0]+y[0]*((_+X)/2)+E[0]*(S.hw+.06),ge=B[1]+y[1]*((_+X)/2)+E[1]*(S.hw+.06),K=da(ve,ge);if(S.id==="cervantes"&&z>0&&(U===2||U===1&&_>ue-1.3)){L=null;return}if(S.id==="cervantes"&&U===2){const J=(ee,te,de)=>[B[0]+y[0]*ee+E[0]*te,de,B[1]+y[1]*ee+E[1]*te],le=[_,..._<mt&&X>mt?[mt]:[],X];for(let ee=1;ee<le.length;ee++){const te=le[ee-1],de=le[ee],ze=.18+Ge*Math.min(1,te/mt),A=.18+Ge*Math.min(1,de/mt),N=z>0?.75:.87,ne=1.62-N;n.painted.quad(J(te,N,ze),J(te,ne,ze),J(de,ne,A),J(de,N,A)),n.painted.quad(J(te,N,0),J(te,N,ze),J(de,N,A),J(de,N,0)),n.painted.quad(J(de,ne,0),J(de,ne,A),J(te,ne,ze),J(te,ne,0))}L=null;return}n.painted.obox(ve,ge,y[0],y[1],X-_,.12,0,K+.2),L=null},oe=he=>{if(W===null)return;const _=W,X=he;if(X-_>.5){const ve=S.front+.13,ge=B[0]+y[0]*((_+X)/2)+E[0]*ve,K=B[1]+y[1]*((_+X)/2)+E[1]*ve,J=S.id==="cervantes"&&Dn(ge,K)?Tn([n.stucco.idx,n.painted.idx]):void 0,le=1.85;n.stucco.obox(ge,K,y[0],y[1],X-_,.26,-.02,le),n.painted.obox(ge,K,y[0],y[1],X-_+.02,.32,le,le+.06),n.painted.obox(ge,K,y[0],y[1],X-_,.2,le+.06,le+.12),J==null||J();const ee=[B[0]+y[0]*_+E[0]*S.front,B[1]+y[1]*_+E[1]*S.front],te=[B[0]+y[0]*X+E[0]*S.front,B[1]+y[1]*X+E[1]*S.front];u.push({p:ee,q:te,n:[-E[0],-E[1]],top:le+.1})}W=null};for(let he=0;he<ue;he+=R){const _=he+R/2,X=B[0]+y[0]*_+E[0]*(S.hw+.06),ve=B[1]+y[1]*_+E[1]*(S.hw+.06);let ge=!je(X,ve)&&!We(X,ve);for(const rt of jt)rt!==S&&m0(rt,X,ve).d<rt.hw+.1&&(ge=!1);for(const rt of pt)yt(rt,X,ve,.05)&&(ge=!1);X>Ee.x0&&X<Ee.x1&&ve>Ee.z0&&ve<Ee.z1&&(ge=!1);const K=S.id==="pool-link"||S.id==="elena-north"&&_<la+8.8,J=S.id==="cervantes"&&z>0&&Math.abs(Ve(l,X,ve)[0])<.72,le=S===fa||S===Qn&&(U>0||_>29.6||_<(z>0?18.6:10)),ee=S.id==="cervantes"&&z<0&&Ye(X,ve);(J||K||le||ee)&&(ge=!1);const te=S.id==="cervantes"&&Dn(X,ve);ge&&!te&&L===null&&(L=he),(!ge||te)&&F(he);const de=B[0]+y[0]*_+E[0]*(S.front+.15),ze=B[1]+y[1]*_+E[1]*(S.front+.15);let A=!je(de,ze)&&!We(de,ze)&&!Wn(de,ze,.3);for(const rt of jt)rt!==S&&m0(rt,de,ze).d<rt.front+.05&&(A=!1);Math.hypot(de+145.08,ze-52.69)<3.3&&(A=!1),(le||ee||K||S.id==="elena-north"&&z>0&&_>33||S.id==="cervantes"&&z>0&&I+_>12.5)&&(A=!1),A&&W===null&&(W=he),A||oe(he);const N=(S.hw+.15+S.front)/2,ne=B[0]+y[0]*_+E[0]*N,Se=B[1]+y[1]*_+E[1]*N,[pe,Ue]=Ve(at,ne,Se);!(pe>-.8&&pe<4.2&&Ue<-.7&&Ue>-3)&&ge&&!je(ne,Se)&&!Wn(ne,Se,.1)&&Math.round(_/R)%2===0&&d.push({x:ne,z:Se,nx:E[0],nz:E[1],width:S.front-S.hw-.2,lane:S.id,s:I+_})}F(ue),oe(ue)}I+=ue}}n.painted.obox((Ee.x0+Ee.x1)/2,Ee.z1+.1,1,0,Ee.x1-Ee.x0,.2,0,.5);const Ce=(S,I,U=!0,B="")=>{if(!S.vertexCount)return;const re=new _e(S.build(),I);re.castShadow=U,re.receiveShadow=!0,re.name=B,t.add(re)};Ce(a,wa(),!0,"eva-whitewash"),Ce(n.stucco,e.stucco,!0,"stucco"),Ce(n.painted,e.painted,!0,"painted"),Ce(n.glass,e.glass,!1,"glass"),Ce(n.timber,e.timber,!0,"timber"),Ce(n.timberDark,e.timberDark,!0,"timberDark"),Ce(n.ironG,e.ironGreen,!0,"ironG"),Ce(n.ironB,e.ironBlack,!0,"ironB"),Ce(n.terra,e.terracotta,!0,"terra"),Ce(n.eaveClay,e.pot,!0,"eave-course"),Ce(n.roof,e.roof,!0,"roof"),Ce(n.soffit,e.painted,!1,"soffit"),Ce(n.lantern,e.lanternPane,!1,"lantern"),Ce(n.pane,e.lanternPane,!1,"lantern-panes");{const S=new Pn(.032,12,8);for(const I of r){const U=new _e(S,e.bulb);U.position.set(I.x,I.y,I.z),U.scale.set(1,1.35,1),t.add(U)}}if(V0.length){const S=new _e(X0(V0),e.ironBlack);S.castShadow=!0,S.receiveShadow=!0,S.name="lantern-iron",t.add(S)}if(lo.length){const S=new _e(X0(lo),e.terracotta);S.castShadow=!0,S.receiveShadow=!0,S.name="tile-mouths",t.add(S)}Ce(o,e.junctionStone,!0,"elena-inserts"),Ce(n.ceramic,e.ceramicBlue,!1,"ceramic"),Ce(n.awning,e.awning,!0,"awnings"),Ce(n.shutterG,e.timberGreen,!0,"shutters-green"),Ce(n.coir,e.coir,!1,"doormats"),Ce(n.hose,e.hose,!0,"hose"),Ce(n.rubber,e.rubber,!1,"rubber");for(const[S,I]of D.entries()){const U=new _e(I,S<2?e.painted:e.stucco);U.castShadow=!0,U.receiveShadow=!0,t.add(U)}{const[S,I]=se(qe,Mt/2,0),[U,B]=se(tt,vt/2,0),re=y=>Math.min(Math.hypot(y[0]-S,y[1]-I),Math.hypot(y[0]-U,y[1]-B)),ue=Wo.slice().sort((y,z)=>re(y)-re(z)).slice(0,24);Pe.uStains.value.forEach((y,z)=>ue[z]?y.set(ue[z][0],ue[z][1],ue[z][2],ue[z][3]):y.set(0,0,0,0))}return{group:t,masses:v,lanterns:s,climbers:u,beds:d,signs:i,bulbs:r}}function Wi(){return{stucco:z1(),stuccoWarm:z1(new ke(1,.97,.92),"stuccoWarm"),painted:Wr(),glass:$r(),timber:Eo(new ke(.3,.15,.07),"timber"),timberDark:Eo(new ke(.16,.085,.045),"timberDark"),timberBench:Eo(new ke(.11,.07,.045),"timberBench"),ironGreen:Fn(new ke(.035,.085,.055),"ironGreen"),ironBlack:Fn(new ke(.018,.018,.02),"ironBlack"),terracotta:Ur(),rubber:Vr(),roof:Br(),leaves:vn("leaves",.72),bracts:vn("bracts",.6),fronds:vn("fronds",.5),bark:P1(),palmBark:P1(new ke(.24,.19,.13),"palmbark"),pot:Or(),ceramicBlue:Ho(null,new ke(.55,.62,.78),"ceramicBlue"),ceramicWhite:Ho(null,new ke(.8,.8,.76),"ceramicWhite"),coping:Yr(),steel:Zr(),poolTile:Qr(),awning:Hr(),lantern:D1(7),lanternPane:ei(),bulb:D1(55),foliageCore:Kr(),brass:Xr(),lawnLime:Le({key:"elena-rim",surface:`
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
}`}),lawn:Le({key:"elena-turf",uniforms:{uPoolPlan:{value:ca()}},surface:`
${ia}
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
}`}),cushion:G0(new ke(.72,.68,.6),"cushion"),lounger:G0(new ke(.75,.74,.72),"loungerframe"),lifeRing:G0(new ke(.75,.12,.06),"lifering"),lifeRingWhite:G0(new ke(.8,.8,.78),"liferingw"),soil:G0(new ke(.12,.08,.05),"soil"),timberGreen:Eo(new ke(.035,.11,.06),"timberGreen"),coir:ti(),hose:G0(new ke(.03,.22,.06),"hose"),soilMound:oi()}}function Ni(e,o,t){const{water:a,id:n}=o,r=new Re,s=new Re,u=new Re;u.horizontal(a,Cr);const d=a.map(([i,f],c)=>{const[v,h]=a[(c+a.length-1)%a.length],[p,w]=a[(c+1)%a.length],g=Math.hypot(w-h,p-v);return(m,x)=>[i+(w-h)*m/g,x,f-(p-v)*m/g]});let l=0;for(let i=0;i<a.length;i++){const f=(i+1)%a.length,c=d[i],v=d[f],h=l+Math.hypot(a[i][0]-a[f][0],a[i][1]-a[f][1]);s.quadUV(c(0,-.4),v(0,-.4),v(0,0),c(0,0),[l,-.4],[h,-.4],[h,0],[l,0]);const p=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let w=1;w<p.length;w++){const g=p[w-1],m=p[w];r.quadUV(c(...g),v(...g),v(...m),c(...m),[l,0],[h,0],[h,.03],[l,.03])}l=h}for(const[i,f,c]of[[s,t.poolTile,"mosaic"],[r,t.coping,"coping"],[u,Jr(o),"water"]]){const v=new _e(i.build(),f);v.name=n+"-"+c,v.receiveShadow=!0,v.castShadow=c==="coping",e.add(v)}}function Ui(e,o){const t=new Et;t.name="pool-gardens";const a=[];for(const c of o)Ni(t,c,e);const n=[],r=(c,v=.022)=>{const h=new ts(c.map(p=>new O(...p)));n.push(new os(h,c.length*7,v,10,!1))},s=(c,v)=>{n.push(new Lt(.055,.07,.028,16).translate(c,.014,v))};function u(c,v,h){const[p,w]=h,g=v[0]-c[0],m=v[1]-c[1],x=Math.hypot(g,m);for(const M of[-1,1]){const[k,D]=M<0?c:v,P=p+g*M/2,b=w+m*M/2;s(k,D),r([[k,0,D],[k,.59,D],[(k+P)/2,.79,(D+b)/2],[P,.56,b],[P,-.96,b]]),a.push({x:k,z:D,r:.09})}for(const M of[-.12,-.44,-.76])n.push(new uo(x,.028,.1).rotateY(-Math.atan2(m,g)).translate(p,M,w))}for(const c of o)for(const v of c.ladders??[])u(...v);for(const{steps:c}of o){if(!c)continue;const{start:[v,h],forward:[p,w]}=c;for(const g of[-.35,.35]){const m=(M,k)=>[v+M*p-g*w,k,h+M*w+g*p],x=m(-.35,0);s(x[0],x[2]),r([x,m(-.35,.68),m(-.21,.86),m(.12,.8),m(.95,.39),m(1.11,.21),m(1.11,-.74)]),a.push({x:x[0],z:x[2],r:.08})}}for(const[c,v]of o.flatMap(h=>h.showers??[]))s(c,v),r([[c,0,v],[c,1.8,v],[c-.03,1.99,v],[c-.19,2.13,v],[c-.33,2.13,v],[c-.36,2.09,v]],.024),n.push(new Lt(.031,.068,.046,20).translate(c-.36,2.07,v)),n.push(new Lt(.027,.03,.07,16).rotateZ(Math.PI/2).translate(c-.041,1.04,v)),a.push({x:c,z:v,r:.07});const d=[],l=[];for(const[c,v]of o.flatMap(h=>h.covers??[]))d.push(new Lt(.14,.14,.008,48).translate(c,.004,v)),l.push(new Lt(.012,.012,.003,12).translate(c+.08,.009,v));for(const[c,v]of o.flatMap(h=>h.drains??[])){const h=new Re;h.box(c-.19,0,v-.19,c+.19,.006,v+.19),d.push(h.build()),l.push(new Lt(.15,.15,.006,48).translate(c,.009,v));for(const p of[.054,.079,.104,.129])n.push(new yo(p,.004,6,48).rotateX(Math.PI/2).translate(c,.013,v));for(let p=0;p<4;p++)n.push(new uo(.27,.005,.008).rotateY(p*Math.PI/4).translate(c,.014,v));n.push(new Lt(.042,.042,.01,24).translate(c,.015,v))}for(const[c,v]of[[d,e.coping],[l,e.ironBlack]]){if(!c.length)continue;const h=new _e(X0(c),v);h.receiveShadow=!0,t.add(h)}const i=[],f=[];for(const{centre:c,rings:v}of o)for(const[h,p]of v??[]){const w=Math.atan2(c[0]-h,c[1]-p);s(h,p),n.push(new Lt(.025,.031,1.23,12).translate(h,.615,p));const g=m=>m.translate(0,0,.104).rotateY(w).translate(h,.92,p);n.push(new uo(.042,.04,.21).rotateY(w).translate(h+.08*Math.sin(w),1.135,p+.08*Math.cos(w))),i.push(g(new yo(.287,.064,14,56)));for(let m=0;m<4;m++)f.push(g(new yo(.287,.066,14,6,.32).rotateZ(m*Math.PI/2-.16))),f.push(g(new yo(.351,.006,6,16,Math.PI/2).rotateZ(m*Math.PI/2)));a.push({x:h,z:p,r:.13})}for(const[c,v]of[[n,e.steel],[i,e.lifeRing],[f,e.lifeRingWhite]]){if(!c.length)continue;const h=new _e(X0(c),v);h.castShadow=h.receiveShadow=!0,t.add(h)}return{group:t,obstacles:a}}function Vi(e){const{group:o,obstacles:t}=Ui(e,[en,tn]),a=new Re,n=new Re;a.box(-.55,0,-.45,.55,.51,.45),a.box(-.575,.51,-.475,.575,.57,.475);for(const r of[-1,1]){const s=r*.265;n.box(s-.235,.048,.45,s+.235,.477,.454);for(let u=0;u<10;u++)a.box(s-.228,.062+.04*u,.454,s+.228,.09+.04*u,.472);n.box(s-.02,.38,.471,s+.02,.42,.485)}for(const[r,s]of[[a,e.painted],[n,e.ironBlack]]){const u=new _e(r.build(),s);u.position.set(-171.28,0,19.6),u.rotation.y=40.1*Math.PI/180,u.castShadow=u.receiveShadow=!0,o.add(u)}return t.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:t}}function Bi(e,o){const a=Math.max(96,Math.round(512/o*.22)),n=document.createElement("canvas");n.width=512,n.height=a;const r=n.getContext("2d");r.fillStyle="#e9e6dc",r.fillRect(0,0,512,a);const s=Math.max(1,Math.round(o/.15));r.strokeStyle="rgba(120,120,110,0.55)",r.lineWidth=2;for(let d=1;d<s;d++)r.beginPath(),r.moveTo(d/s*512,0),r.lineTo(d/s*512,a),r.stroke();if(r.strokeStyle="#1d3f8f",r.lineWidth=a*.06,r.strokeRect(a*.07,a*.07,512-a*.14,a-a*.14),r.fillStyle="#1d3f8f",r.font="600 "+Math.round(a*.5)+"px Georgia, 'Times New Roman', serif",r.textAlign="center",r.textBaseline="middle",r.fillText(e,512/2,a*.54,512*.86),e==="CALLE ELENA 18 36"){r.clearRect(0,0,512,a);let d=0;for(const l of e.split(" ")){const i=l.length*34;r.fillStyle="#14181e",r.fillRect(d,15,i,66),r.fillStyle="#faf9ed",r.font="bold 44px Georgia, serif",r.fillText(l,d+i/2,50,i-6),d+=i+12}}if(e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const d=e.includes("MIGUEL"),l=512/e.length;r.clearRect(0,0,512,a),r.font="bold "+Math.round(a*.81)+"px Georgia, serif",[...e].forEach((i,f)=>{i!==" "&&(r.fillStyle=d?"#181923":"#fffced",r.fillRect(f*l+1,0,l-2,a),r.fillStyle=d?"#fffced":"#171827",r.fillText(i,(f+.5)*l,a*.54,l-5))})}const u=new Yn(n);return u.colorSpace=Y1,u.anisotropy=4,u}function to(e,o=18){return new K1(e.map(([t,a])=>new st(t,a)),o)}function $i(e,o){const t=new Et;t.name="props";const a=[],n=[];for(const g of o.signs){const m=g.text.length<=3?.18:.22,x=new ns(g.w,m),M=Ho(Bi(g.text,g.w),new ke(.8,.8,.76),"sign-"+g.text.replace(/\s/g,"")),k=new _e(x,M);k.position.set(g.x+g.nx*.012,g.y,g.z+g.nz*.012),k.lookAt(g.x+g.nx,g.y,g.z+g.nz),t.add(k)}const r=to([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),s=to([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),u=to([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),d=to([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),l=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],i=to(l,32),f=i.getIndex().array,c=(l.length-1)*6,v=[],h=[];for(let g=0;g<f.length;g+=c){const m=g+c;v.push(...f.subarray(g,m-6)),h.push(...f.subarray(m-6,m))}i.setIndex(v.concat(h)),i.clearGroups(),i.addGroup(0,v.length,0),i.addGroup(v.length,h.length,1);const p=Le({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${Me.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${qe.ox},${qe.oz}), vec2(${qe.cx},${qe.cz})));
      float grain = vnoise(wp * 135.);
      float patchiness = fbm3(wp * vec3(12.,17.,12.)) + .19*(grain-.5);
      float lime = smoothstep(.54,.65,patchiness + .075*south - .28*height);
      vec3 clay = vec3(.30,.086,.041) * (.72 + .42*patchiness + .12*grain);
      s.albedo = mix(clay, vec3(.65,.53,.41), lime * mix(.15,.87,south));
      s.albedo *= .51 + .49*smoothstep(.015,.115,height);
      s.rough = .87;
      s.height = grain*.001 + lime*.0013;
      return s;
    }`}),w=(g,m,x,M,k="none",D=!1,P=0)=>{const b=P&&M?new _e(i,[p,e.soil]):new _e(D?u:M?r:s,D?e.ceramicBlue:e.pot);b.position.set(g,m+(P?.012*(M?1:.7):.03),x);const T=new _e(d,P?p:e.pot);T.position.set(g,m,x),T.scale.setScalar(M?1:.7),T.receiveShadow=!0,t.add(T),b.rotation.y=g*3.1,b.castShadow=!0,b.receiveShadow=!0,t.add(b);const C=M?.5:D?.55:.31;a.push({x:g,y:m+C+(P&&M?.47-P*.055:M?.45:.26),z:x,r:P&&M?.46:M?.48:.28,n:M?520:180,flower:k}),n.push({x:g,z:x,r:M?.38:.25})};for(const g of[-1,1]){const[m,x]=se(qe,8.25,g);w(m,Me,x,!0,"none",!1,g)}for(const[g,m]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[x,M]=se(qe,g,m);w(x,Me,M,!1,"none",!1,Math.sign(m));for(let k=0;k<3;k++){const[D,P]=se(qe,g+.24*k,m);a.push({x:D,y:Me+.81+k*.23+(m>0?.12:0),z:P,r:.34+.03*k,n:235})}}for(const[g,m,x]of[[1.78,-$e+.35,!0],[1.68,$e-.35,!0],[5.6,-$e+.3,!1]]){const[M,k]=se(tt,g,m);w(M,Ge,k,x,"none",!x)}for(const g of[-1,1]){const[m,x]=se(Ze,kt-1.72,g*.86);w(m,Ge,x,!1,"red")}for(const[g,m]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])w(g,0,m,!1,"red");{const g=new Re,[m,x]=se(tt,5.75,$e-.28),M=tt.ax,k=tt.az;for(let P=-2;P<=2;P++)g.obox(m+tt.cx*P*.082,x+tt.cz*P*.082,M,k,1.5,.074,.42,.46);for(const P of[.55,.67,.79])g.obox(m+tt.cx*.17,x+tt.cz*.17,M,k,1.5,.045,P,P+.105);for(const P of[-.65,.65])g.obox(m+M*P,x+k*P,M,k,.06,.4,0,.42),g.obox(m+M*P+tt.cx*.17,x+k*P+tt.cz*.17,M,k,.05,.05,.42,.9);const D=new _e(g.build().translate(0,Ge,0),e.timberBench);D.castShadow=!0,D.receiveShadow=!0,t.add(D),n.push({x:m+M*.5,z:x+k*.5,r:.35},{x:m-M*.5,z:x-k*.5,r:.35})}return{group:t,balls:a,obstacles:n}}const Hi=`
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
}`,Oi=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function Yi(e){const o=new Et;o.name="motes";const t=[];for(const n of e){const r=new Float32Array(n.n*3),s=new Float32Array(n.n*4);for(let h=0;h<n.n;h++)s[h*4]=Math.random(),s[h*4+1]=Math.random(),s[h*4+2]=Math.random(),s[h*4+3]=Math.random();const u=new Bt;u.setAttribute("position",new r1(r,3)),u.setAttribute("aSeed",new r1(s,4));const d=n.a1-n.a0,l=n.c1-n.c0,i=new Hn({vertexShader:Hi,fragmentShader:Oi,uniforms:{uTime:Pe.uTime,uSunColor:Pe.uSunColor,tShadow:{value:null},uShadowMat:{value:new Wt},uBoxMin:{value:new O(0,n.y0,0)},uBoxSize:{value:new O(d,n.y1-n.y0,l)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:as,depthWrite:!1,transparent:!0}),f=new ss(u,i);f.frustumCulled=!1;const[c,v]=se(n.f,n.a0,n.c0);f.matrixAutoUpdate=!1,f.matrix.makeBasis(new O(n.f.ax,0,n.f.az),new O(0,1,0),new O(n.f.cx,0,n.f.cz)),f.matrix.setPosition(c,0,v),f.renderOrder=20,o.add(f),t.push(i)}return{group:o,bind:(n,r)=>{const s=n.shadow.map;for(const u of t)u.uniforms.tShadow.value=s?s.texture:null,u.uniforms.uShadowMat.value.copy(n.shadow.matrix),u.uniforms.uPx.value=r,u.uniforms.uBias.value=Math.abs(n.shadow.bias)*1.5+3e-4,u.visible=!!s}}}async function Xi(e,o,t){const a=new Et;a.name="world";const n=Wi(),r=()=>new Promise(G=>setTimeout(G,0));o(.05,"Laying the terracotta");const s=Nr(ri(ci)),u=new _e(mi(Ma),s);u.receiveShadow=!0,u.name="ground",a.add(u);{const G=new Bt,j=[[1,Mt,-Te,.12],[zt.level.rampLength,Mt,.12,Te],[Mt,et.a1,-et.hw,et.hw],[lt.a0,lt.a1+.3,-1.7,lt.hw]],H=[],ce=[];for(const[xe,Ae,Ye,je]of j){const We=H.length/3;for(const[Ce,S]of[[xe,Ye],[Ae,Ye],[Ae,je],[xe,je]]){const[I,U]=se(qe,Ce,S);H.push(I,Me,U)}ce.push(We,We+2,We+1,We,We+3,We+2)}if(G.setAttribute("position",new Je(H,3)),G.setAttribute("normal",new Je(H.map((xe,Ae)=>Ae%3===1?1:0),3)),G.setAttribute("uv",new Je(new Array(H.length/3*2).fill(0),2)),G.setIndex(ce),G.computeVertexNormals(),G.getAttribute("normal").getY(0)<0){for(let xe=0;xe<ce.length;xe+=3)[ce[xe+1],ce[xe+2]]=[ce[xe+2],ce[xe+1]];G.setIndex(ce),G.computeVertexNormals()}const me=new _e(G,s);me.receiveShadow=!0,a.add(me)}await r();const d=new Re,l=(G,j,H,ce,ye,me,xe=me)=>{const Ae=(Ye,je,We)=>{const[Ce,S]=se(G,Ye,je);return[Ce,We,S]};d.quad(Ae(j,ce,me),Ae(j,ye,me),Ae(H,ye,xe),Ae(H,ce,xe))},i=-1.075;l(at,0,mt,i,.02,0,Ge);const[f,c]=se(at,0,i),[v,h]=se(at,mt,i),p=[-at.cx,0,-at.cz];d.tri(d.vertex([f,0,c],p,0,0),d.vertex([v,Ge,h],p,mt,Ge),d.vertex([v,0,h],p,mt,0)),v0.forEach((G,j)=>l(at,G,v0[j+1]??mt,.02,.77,Ge*(j+1)/v0.length)),a.add(Si(n,s)),a.add(gi(n)),a.add(vi(n,s)),a.add(bi(n,t.foliageDensity)),l(at,mt,Q1,-1.12,1.12,Ge);const w=(G,j=!1)=>{const H=xe=>Ve(at,...se(tt,xe,G))[1],ce=j?vt:(-1.12-H(0))/(H(1)-H(0)),[ye,me]=se(tt,ce,G);return[ye,Ge+(j?.001:0),me]};d.quad(w(-$e),w($e),w($e,!0),w(-$e,!0)),l(Tt,0,Fe.end,-.64,Fe.across[0],0,.5),Fe.risers.forEach((G,j)=>l(Tt,G+y0,Fe.risers[j+1]??Fe.end,Fe.across[0],Fe.across[1],.5*(j+1)/Fe.risers.length)),a.add(ki(n));const g=jt.find(G=>G.id==="miguel-inner");for(let G=1;G<g.pts.length;G++){const[j,H]=g.pts[G-1],[ce,ye]=g.pts[G],me=ot([j,H],[ce-j,ye-H]);l(me,-.07,Math.hypot(ce-j,ye-H)+.07,-1.15,1.15,Ge+5e-4*G)}const m=(G,j)=>{const[H,ce]=se(Ze,-.35,G);if(j)return[H,Ge+.002,ce];const me=(-1.5-Ve(ct,H,ce)[1])/(Ze.ax*ct.cx+Ze.az*ct.cz);return[H+Ze.ax*me,Ge,ce+Ze.az*me]};d.quad(m(-1.27,!0),m(1.27,!0),m(1.27,!1),m(-1.27,!1)),ua.draw(d);const x=new _e(d.build(),s);x.receiveShadow=!0,x.name="cervantes-upper-lane",a.add(x),o(.2,"Raising the walls");const M=ji(n);M.signs.push(...As),a.add(M.group),a.add(ai(n,t.foliageDensity,!1)),await r(),o(.45,"Filling the pools");const k=Vi(n);a.add(k.group);const D=$i(n,M);a.add(D.group),await r();const P=[...k.obstacles,...D.obstacles],b=(G,j)=>{const[H,ce]=Ve(qe,G,j);if(H>=et.a1-.34&&H<=lt.a1&&Math.abs(ce)<lt.hw)return!1;const ye=H>Mt-.55?1.15:Te;let me=H>=-1.38&&H<et.a1-.34&&Math.abs(ce)<ye-.22;if(qn(H,ce,.22)&&(me=!0),H>=0&&H<et.a1&&Math.abs(ce)<Te&&!me)return!1;for(const re of jt){const ue=m0(re,G,j);ue.d<=re.hw-.05&&ue.s>=re.walk[0]&&ue.s<=re.walk[1]&&(me=!0)}if(!me)for(const re of pt)yt(re,G,j,-.22)&&(me=!0);!me&&G>Ee.x0+.25&&G<Ee.x1&&j>Ee.z0+.25&&j<Ee.z1-.25&&(me=!0),!me&&G>-137.65&&G<-119.7&&j>85.8&&j<99.3&&(me=Gn(G,j)||G>-137.58+Math.max(0,j-89.43)*.45&&G<-121&&j>86.3&&j<98);const[xe,Ae]=Ve(xo,G,j);xe>=-.56&&xe<b0-.22&&Math.abs(Ae)<.31&&(me=!0);const[Ye,je]=Ve(Tt,G,j);if(Ye>=0&&Ye<Fe.end&&(je<-.6||je>Fe.across[1])&&Math.abs(je)<1.4||Ye>2.4&&Ye<3.7&&Math.abs(je)>.61&&Math.abs(je)<1.4||(me=Ms(G,j)||br(G,j)||d1(G,j)||(Ds(G,j)??me),bs(G,j)||!me&&!ws(G,j))||j>89&&j<101&&G<-134&&G>-140&&(e0(G,j,jn)||fs(G,j,jn)<.22))return!1;const[We,Ce]=Ve(Ze,G,j);if(We>kt-1.39&&We<kt-.78&&Math.abs(Ce)>.8&&Math.abs(Ce)<1.8||We>-.78&&We<.1&&Math.abs(Ce)>.63&&Math.abs(Ce)<1.9)return!1;const[S,I]=Ve(it,G,j);if(S>-1&&S<.4&&Math.abs(I)>.51&&Math.abs(I)<3.9)return!1;const[U,B]=Ve(tt,G,j);if(Math.abs(U-vt+.15)<.36&&Math.abs(B)>.9&&Math.abs(B)<$e+.3||U>Ct-.48&&U<Ct+.15&&Math.abs(B)>1.14&&Math.abs(B)<1.94||Dr(G,j,.38)||Pr(G,j,.38))return!1;for(const re of P)if(Math.hypot(G-re.x,j-re.z)<re.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const T=Ei(n,M,t.foliageDensity,(G,j,H)=>Wn(G,j,H),D.balls);a.add(T.group);const C=li(T.group,n,t.foliageDensity);for(const G of T.obstacles)P.push(G);await r();const Z=[];for(const G of M.lanterns.filter(j=>j.hanging)){const j=new rs(16761993,1.3,6.5,2);j.position.set(G.x,G.y-.9,G.z),j.castShadow=!1,a.add(j),Z.push(j)}const Y=[];{const[G,j]=se(qe,Mt/2,0);Y.push([G,j,qe.ax,qe.az,Mt/2,Te,po,2.4]);const[H,ce]=se(tt,(vt+Ct)/2,0),[ye,me]=se(Ze,kt/2,0);Y.push([ye,me,Ze.ax,Ze.az,kt/2,1.27,Ft,1.5]),Y.push([H,ce,tt.ax,tt.az,(vt-Ct)/2,$e,Ft,2.2])}O0("covered passages",Y.length,Pe.uCoverA.value.length),Y.forEach((G,j)=>{Pe.uCoverA.value[j].set(G[0],G[1],G[2],G[3]),Pe.uCoverB.value[j].set(G[4],G[5],G[6],G[7])});const $=Y.map(G=>({cx:G[0],cz:G[1],ax:G[2],az:G[3],halfLen:G[4]+1.2,halfWidth:G[5]+.2,height:G[6]+.2,density:.2}));{const G=et.a0,j=lt.a1,[H,ce]=se(qe,(G+j)/2,0);$.push({cx:H,cz:ce,ax:qe.ax,az:qe.az,halfLen:(j-G)/2,halfWidth:et.hw+.2,height:3.6,density:.18})}O0("shaft air boxes",$.length,Qe.air);const ie=(G,j)=>{for(const H of Y){const ce=G-H[0],ye=j-H[1],me=ce*H[2]+ye*H[3],xe=-ce*H[3]+ye*H[2];if(Math.abs(me)<H[4]&&Math.abs(xe)<H[5]+.1)return Math.min(1,(H[4]-Math.abs(me))/2)}return 0},V=(G,j)=>{for(const ye of ba.mats){const me=G-ye.x,xe=j-ye.z,Ae=Math.cos(ye.angle),Ye=Math.sin(ye.angle);if(Math.abs(Ae*me+Ye*xe)<ye.along&&Math.abs(-Ye*me+Ae*xe)<ye.across)return"pebble"}const[H,ce]=Ve(qe,G,j);if(qn(H,ce)&&Math.abs(ce)>Te)return"tile";if(H>0&&H<1.65&&ce>.12&&ce<Te)return"rubber";for(const ye of pt)if(yt(ye,G,j)&&ye.kind===2)return"glaze";if(d1(G,j)&&ea(G,j)[0]>=.15)return"tile";if(Gn(G,j)||j>85&&G>-139)return"deck";for(const ye of jt)if(m0(ye,G,j).d<ye.hw&&ye.kind===2)return"glaze";return"tile"},fe=Yi([{f:qe,a0:.2,a1:Mt,c0:-Te+.05,c1:Te-.05,y0:Me+.1,y1:po-.1,n:1400},{f:qe,a0:Mt,a1:lt.a1,c0:-1.7,c1:lt.hw,y0:Me+.1,y1:3.3,n:1600}]);a.add(fe.group),e.add(a),o(1,"Ready");const ae=[...T.emitters,{x:In[0],z:In[1],kind:"pool"},{x:Rn[0],z:Rn[1],kind:"pool"}];return{group:a,sections:C,mats:n,arch:M,walkable:b,groundY:da,surfaceAt:V,coverAt:ie,airs:$,lights:Z,emitters:ae,motes:fe}}class Ki{constructor(o){Q(this,"x",0);Q(this,"z",0);Q(this,"yaw",0);Q(this,"pitch",0);Q(this,"eye",1.62);Q(this,"y",0);Q(this,"vx",0);Q(this,"vz",0);Q(this,"phase",0);Q(this,"crouchT",0);Q(this,"yawVel",0);Q(this,"dip",0);Q(this,"lastGround",0);Q(this,"onStep",null);Q(this,"speed",0);this.env=o}teleport(o,t,a,n,r){this.x=o,this.z=t,this.yaw=a*Math.PI/180,this.pitch=n*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,t),this.y=r!==void 0?r-this.eye:this.lastGround}update(o,t,a){var x;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(o,.001)*.15;const n=t.crouch?1:0;this.crouchT+=(n-this.crouchT)*Math.min(1,o*8);const r=t.crouch?.75:t.run?2.7:1.4,s=Math.sin(this.yaw),u=-Math.cos(this.yaw),d=Math.cos(this.yaw),l=Math.sin(this.yaw);let i=s*t.move.y+d*t.move.x,f=u*t.move.y+l*t.move.x;const c=Math.hypot(i,f);c>1&&(i/=c,f/=c);const v=i*r,h=f*r,p=c>.01?7:9;this.vx+=(v-this.vx)*Math.min(1,o*p),this.vz+=(h-this.vz)*Math.min(1,o*p);const w=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let M=0;M<w;M++){const k=this.vx*o/w,D=this.vz*o/w,P=this.x+k,b=this.z+D;this.env.walkable(P,b)?(this.x=P,this.z=b):this.env.walkable(P,this.z)?(this.x=P,this.vz*=.5):this.env.walkable(this.x,b)?(this.z=b,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}this.speed=Math.hypot(this.vx,this.vz);const g=this.env.groundY(this.x,this.z);Math.abs(g-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=g,this.y+=(g-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const m=this.phase;this.phase+=this.speed*o*(t.run?2.15:2.6),Math.floor(m/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((x=this.onStep)==null||x.call(this,this.speed))}apply(o,t,a){const n=this.eye-(this.eye-1.05)*this.crouchT,r=t,s=Math.min(1,this.speed/2.7),u=Math.abs(Math.sin(this.phase))*(.022+.03*s)*r*Math.min(1,this.speed/.6),d=Math.sin(this.phase)*.012*r*Math.min(1,this.speed/.6),l=Math.sin(a*1.6)*.004*r,i=Math.cos(this.yaw),f=Math.sin(this.yaw);o.position.set(this.x+i*d,this.y+n+u+l-this.dip*r,this.z+f*d),o.rotation.order="YXZ";const c=is.clamp(-this.yawVel*.012,-.05,.05)*r+Math.sin(this.phase*.5)*.004*r*s;o.rotation.set(this.pitch+Math.sin(a*.9)*.002*r,-this.yaw,c)}}function W1(e,o,t=!1){const a=Math.floor(e.sampleRate*o),n=e.createBuffer(2,a,e.sampleRate);for(let r=0;r<2;r++){const s=n.getChannelData(r);let u=0,d=0,l=0;for(let i=0;i<a;i++){const f=Math.random()*2-1;t?(u=.99765*u+f*.099,d=.963*d+f*.2965,l=.57*l+f*1.0526,s[i]=(u+d+l+f*.1848)*.18):s[i]=f}}return n}function N1(e,o,t){const a=Math.floor(e.sampleRate*o),n=e.createBuffer(2,a,e.sampleRate);for(let r=0;r<2;r++){const s=n.getChannelData(r);for(let u=0;u<a;u++){const d=u/e.sampleRate;s[u]=(Math.random()*2-1)*Math.pow(1-d/o,3)*.5}for(const u of t){const d=Math.floor((u+r*.0031)*e.sampleRate);d<a&&(s[d]+=.6*(1-u/o))}}return n}class Zi{constructor(o){Q(this,"ctx",null);Q(this,"master");Q(this,"dry");Q(this,"wetIn");Q(this,"wetOut");Q(this,"passageSend");Q(this,"courtSend");Q(this,"noise");Q(this,"pink");Q(this,"cicadas",[]);Q(this,"pools");Q(this,"poolGain");Q(this,"poolPanner");Q(this,"outside");Q(this,"nextSong",0);Q(this,"nextVoice",0);Q(this,"birds");Q(this,"whistle");Q(this,"enabled",!0);this.pools=o.filter(t=>t.kind==="pool"),this.birds=o.filter(t=>t.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const t=new o;this.ctx=t,t.resume(),this.noise=W1(t,3),this.pink=W1(t,6,!0);const a=t.createBiquadFilter();a.type="highpass",a.frequency.value=36;const n=t.createDynamicsCompressor();n.threshold.value=-18,n.ratio.value=3,this.master=t.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,t.currentTime,.18),this.master.connect(a).connect(n).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.outside=t.createGain(),this.outside.connect(this.dry),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const r=t.createConvolver();r.buffer=N1(t,.75,[.009,.018,.027,.041,.055]);const s=t.createConvolver();s.buffer=N1(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(r).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(s).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,t=1){const a=this.ctx.createBufferSource();return a.buffer=o,a.loop=!0,a.playbackRate.value=t,a.loopStart=Math.random()*.5,a.start(0,Math.random()*o.duration),a}panner(o,t,a,n=3,r=1.2){const s=this.ctx.createPanner();return s.panningModel="HRTF",s.distanceModel="inverse",s.refDistance=n,s.rolloffFactor=r,s.positionX.value=o,s.positionY.value=t,s.positionZ.value=a,s}beds(){const o=this.ctx;{const n=this.loop(this.pink,1),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.4;const s=o.createGain();s.gain.value=.016;const u=o.createOscillator();u.frequency.value=.07;const d=o.createGain();d.gain.value=.009,u.connect(d).connect(s.gain),u.start(),n.connect(r).connect(s).connect(this.outside)}for(const[n,r,s]of[[-214,8.3,.67],[-75,11.8,.84]]){const u=o.createBiquadFilter();u.type="lowpass",u.frequency.value=750,u.Q.value=-3;const d=o.createGain();d.gain.value=.037;const l=o.createOscillator();l.frequency.value=1/r;const i=o.createGain();i.gain.value=.022,l.connect(i).connect(d.gain);const f=o.createGain();f.gain.value=420,l.connect(f).connect(u.frequency),l.start(),this.loop(this.pink,s).connect(u).connect(d).connect(this.panner(n,0,250,85,.35)).connect(this.outside)}const t=this.birds,a=[];for(const n of t)a.every(r=>Math.hypot(r.x-n.x,r.z-n.z)>12)&&a.push(n);for(const n of a.slice(0,7)){const r=this.loop(this.noise,1),s=o.createBiquadFilter();s.type="bandpass",s.frequency.value=4200+Math.random()*2500,s.Q.value=6;const u=o.createGain();u.gain.value=0;const d=o.createOscillator();d.type="square",d.frequency.value=55+Math.random()*60;const l=o.createGain();l.gain.value=.5,d.connect(l).connect(u.gain),d.start();const i=o.createGain();i.gain.value=0;const f=this.panner(n.x,3.5,n.z,2.5,1.4);r.connect(s).connect(u).connect(i).connect(f),f.connect(this.dry),f.connect(this.wetIn),this.cicadas.push({g:i,p:f,x:n.x,z:n.z})}{const n=this.loop(this.noise,.5),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=600,r.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const s=o.createOscillator();s.frequency.value=.6;const u=o.createGain();u.gain.value=300,s.connect(u).connect(r.frequency),s.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),n.connect(r).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,t){const a=this.ctx,n=this.nextVoice;this.nextVoice=1-n;const r=this.birds.filter(f=>{const c=Math.hypot(o-f.x,t-f.z);return c>5&&c<17}),s=r[Math.floor(Math.random()*r.length)]??this.birds[0];if(!s){this.nextSong=1/0;return}const u=this.panner(s.x,4.4,s.z,8,.65);u.connect(this.outside);const d=.91+Math.random()*.18;let l=a.currentTime+.04;const i=(f,c,v,h,p)=>{const w=a.createOscillator();w.setPeriodicWave(this.whistle);const g=f*(.9+Math.random()*.2);w.frequency.setValueAtTime(c*d,l),w.frequency.exponentialRampToValueAtTime(v*d,l+g*.32),w.frequency.exponentialRampToValueAtTime(h*d,l+g*.86),w.frequency.exponentialRampToValueAtTime(h*d*.92,l+g);const m=a.createGain();m.gain.setValueAtTime(0,l);const x=p*(2+Math.random()*.5);m.gain.linearRampToValueAtTime(x,l+.012),m.gain.exponentialRampToValueAtTime(x*.65,l+g*.62),m.gain.linearRampToValueAtTime(0,l+g),w.connect(m).connect(u),w.start(l),w.stop(l+g),l+=g+.008+Math.random()*.014};if(!n)i(.19,1740,2310,2100,.021),i(.1,2040,1790,1590,.016),l+=.08+Math.random()*.12,i(.13,1470,1690,2590,.019),Math.random()<.7&&i(.15,2610,2490,1780,.014);else{i(.095,2980,3550,2460,.012),l+=.1;const f=3+Math.floor(Math.random()*4);for(let c=0;c<f;c++){const v=3420-c*95;i(.062,v,v*1.15,v*.75,.012-c*.001)}}this.nextSong=l+2.2+Math.random()*4.8}step(o,t,a){if(!this.ctx||!this.enabled)return;const n=this.ctx,r=n.currentTime,s=n.createBufferSource();s.buffer=this.noise;const u=n.createBiquadFilter(),d=n.createBiquadFilter(),l=n.createGain(),i=(a?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let f=.06;switch(o){case"glaze":u.type="bandpass",u.frequency.value=3200,u.Q.value=1.5,f=.09;break;case"pebble":u.type="bandpass",u.frequency.value=2200,u.Q.value=.6,f=.12;break;case"rubber":u.type="lowpass",u.frequency.value=320,u.Q.value=.7,f=.08;break;case"deck":u.type="bandpass",u.frequency.value=1500,u.Q.value=1,f=.05;break;default:u.type="bandpass",u.frequency.value=2400,u.Q.value=1.1,f=.06}if(d.type="peaking",d.frequency.value=350,d.gain.value=8,l.gain.setValueAtTime(0,r),l.gain.linearRampToValueAtTime(.32*i,r+.004),l.gain.exponentialRampToValueAtTime(.001,r+f),s.playbackRate.value=.94+Math.random()*.12,s.connect(u).connect(d).connect(l),l.connect(this.dry),l.connect(this.wetIn),s.start(r,Math.random()*2,f+.02),o==="pebble")for(let c=1;c<3;c++){const v=n.createBufferSource();v.buffer=this.noise;const h=n.createGain();h.gain.setValueAtTime(0,r+c*.025),h.gain.linearRampToValueAtTime(.12*i,r+c*.025+.003),h.gain.exponentialRampToValueAtTime(.001,r+c*.025+.04),v.connect(u),v.connect(h).connect(this.dry),v.start(r+c*.025,Math.random()*2,.05)}}update(o,t,a,n,r,s){if(!this.ctx)return;const u=this.ctx,d=u.listener,l=u.currentTime;d.positionX&&(d.positionX.setTargetAtTime(o,l,.05),d.positionY.setTargetAtTime(t,l,.05),d.positionZ.setTargetAtTime(a,l,.05),d.forwardX.setTargetAtTime(Math.sin(n),l,.05),d.forwardY.value=0,d.forwardZ.setTargetAtTime(-Math.cos(n),l,.05),d.upX.value=0,d.upY.value=1,d.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*r,l,.3),this.courtSend.gain.setTargetAtTime(.25*(1-r),l,.3),this.cicadas.forEach((c,v)=>{const h=Math.max(0,Math.sin(s*(.09+v*.013)+v*2.1));c.g.gain.setTargetAtTime(.019*h*h*(1-.6*r),l,.5)});let i=1/0,f;for(const c of this.pools){const v=Math.hypot(o-c.x,a-c.z);v<i&&(i=v,f=c)}f&&(this.poolPanner.positionX.value=f.x,this.poolPanner.positionZ.value=f.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-i/14),l,.4),this.outside.gain.setTargetAtTime(1-r*.59,l,.32),this.enabled&&l>=this.nextSong&&this.song(o,a)}}const Da=ot([-100.46,74.56],[45.08,-26.42]),Ji=(e,o)=>se(Da,e,o),pc=(e,o)=>Ve(Da,e,o),Qi={x0:-125,x1:-46,z0:38,z1:154};function I0(e,o,t,a,n,r,s){const[u,d]=Ji(a,n);return{id:e,label:o,photo:"IMG_"+t,x:u,z:d,yaw:r,pitch:s,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const Ro=[I0("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),I0("E2A","Eva · pool gate",2504,.045,0,239.6,-12),I0("E2B","Eva · bench",2727,38.4,0,235,-20),I0("E2C","Teodoro · inland",2493,0,40,329.6,-15),I0("E2D","Eva · paving",2732,18.8,0,218,-45),I0("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[Io,U1]=Ra.find(e=>e.id==="jorge").points,ec=ot([Io[0],Io[1]],[U1[0]-Io[0],U1[1]-Io[1]]),tc=(e,o)=>se(ec,e,o),oc={x0:-140,x1:-15,z0:100,z1:198};function _0(e,o,t,a,n,r,s,u){const[d,l]=tc(a,n);return{id:e,label:o,photo:"IMG_"+t,x:d,z:l,yaw:r,pitch:s,fov:62,note:u}}const _o=[_0("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),_0("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),_0("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),_0("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),_0("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),_0("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],nc=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),ac=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],sc={x0:-130,x1:49,z0:90,z1:245},Fo=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...ac,...nc],Be=e=>document.getElementById(e);function oo(e,o){Be("loader-bar").style.width=Math.round(e*100)+"%",Be("loader-text").textContent=o}function Vn(e){const o=Be("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",Be("loader").hidden=!0}const rc=()=>new Promise(e=>requestAnimationFrame(()=>e()));function ic(e,o){if(yt(pt[1],e,o)||yt(pt[2],e,o))return"Calle Elena · covered walkway";if(yt(pt[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>Ee.x0&&e<Ee.x1&&o>Ee.z0&&o<Ee.z1)return"North pool";let t="",a=9;for(const n of jt){const r=m0(n,e,o).d;r<a&&(a=r,t=n.name)}return t}async function cc(){var ze;const e=Ws(),o=Fo.find(A=>{var N;return A.id===((N=e.cam)==null?void 0:N.toUpperCase())}),t=Ro.find(A=>{var N;return A.id===((N=e.cam)==null?void 0:N.toUpperCase())}),a=_o.find(A=>{var N;return A.id===((N=e.cam)==null?void 0:N.toUpperCase())}),n=t?Ro[0]:a?_o[0]:o?Fo[0]:An[0];!t&&!o&&!a&&ui();{const A=new URLSearchParams(location.search);A.get("el")&&(U0.el=Number(A.get("el"))),A.get("az")&&(U0.az=Number(A.get("az")))}Q0&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const r=Be("view"),s=new E1(e.time?{time:e.time}:{});e.quality?s.value.quality=e.quality:Q0&&!localStorage.getItem("villacana-pilot-settings-v2")&&(s.value.quality=E1.defaultQuality(!0)),(e.cam||!e.hud)&&(s.value.flashlight=!1);let u;try{u=new ir(r,()=>s.value)}catch(A){Vn("WebGL 2 is required. "+A.message);return}if(!u.caps.webgl2||!u.caps.halfFloat){Vn("This browser lacks WebGL 2 with half-float render targets.");return}u.debug=e.debug;const d=u.renderer,l=new $n,i=new cs(62,16/9,.05,400);l.add(i),oo(.05,"Lighting the sky");const f=new pr(d);l.add(f.dome);const c=new ls(16777215,1);c.castShadow=!0,l.add(c,c.target),u.sun=c;const v=new us(16773596,0,22,.42,.55,1.6);v.position.set(.12,-.18,0),v.target.position.set(0,-.3,-4),i.add(v,v.target);let h=n.shafts??1;u.viewEV=n.ev??0;let p=v1(s.value.time);const w=()=>{p=v1(s.value.time),c.color.copy(p.colour),c.intensity=Pe.uSunIntensity.value,u.sunColor.copy(p.colour).multiplyScalar(Pe.uSunIntensity.value/7),u.shaftGain=(s.value.time==="golden"?3.45:1)*h,u.flare=s.value.time==="midday"?.5:1,fi(c,p.dir,D0[s.value.quality].shadowSize,t?Qi:a?oc:o&&sc),d.shadowMap.needsUpdate=!0,f.refreshEnvironment(l);const A=Math.max(.1,Math.sin(p.sun.elevation*Math.PI/180)),N=Pe.uSunIntensity.value*Math.pow(A,.6)*.42*(1+.9*Pe.uSkyWarm.value);Pe.uGroundBounce.value.setRGB(p.colour.r*.4*N,p.colour.g*.26*N,p.colour.b*.17*N)},g=D0[s.value.quality];u.setQuality(g);const m=()=>Math.min(window.devicePixelRatio||1,2),x=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],M=()=>{const[A,N]=x();u.fit(A,N,e.w?1:m()),i.aspect=A/N,i.fov=A<N?78:62,i.updateProjectionMatrix()};M(),w(),oo(.15,t?"Building Eva and Teodoro":a?"Building Calle Jorge":o?"Building the Paseo":"Building Calle Elena"),await rc();const k=t||a||o?null:hi().catch(A=>(console.warn("Miguel banana unavailable",A),null)),D=t?(await an(async()=>{const{buildEva:A}=await import("./index-Xyii04ht.js");return{buildEva:A}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildEva(l):a?(await an(async()=>{const{buildJorge:A}=await import("./index-XNNCAimv.js");return{buildJorge:A}},__vite__mapDeps([9,1,7,3,10,11,4,5,6,8]),import.meta.url)).buildJorge(l):o?await(await an(async()=>{const{buildCoast:A}=await import("./index-Cz0BvcEb.js");return{buildCoast:A}},__vite__mapDeps([12,1,13,7,3,11,4,14,15,5,6,8]),import.meta.url)).buildCoast(l):await Xi(l,(A,N)=>oo(.15+.7*A,N),g),P=await k;P&&((ze=D.group.getObjectByName("W1"))==null||ze.add(P)),u.setAirBoxes(D.airs),d.shadowMap.needsUpdate=!0;const b=new Ki({walkable:D.walkable,groundY:D.groundY});function T(A=!1){var N;(N=D.sections)!=null&&N.update(b.x,b.z,A)&&(d.shadowMap.needsUpdate=!0)}const C=new Zi(D.emitters);C.setEnabled(s.value.sound);const Z=t??a??o??js(e.cam),Y=(A,N=!0)=>{b.teleport(A.x,A.z,A.yaw,A.pitch,A.y),T(!0);const ne=A.time??"golden";N&&(u.viewEV=A.ev??0);const Se=A.sunEl??NaN,pe=A.sunAz??NaN,Ue=N?A.warm??0:Pe.uSkyWarm.value,ft=!(Object.is(d0.el,Se)&&Object.is(d0.az,pe))||Ue!==Pe.uSkyWarm.value;if(Pe.uSkyWarm.value=Ue,N&&(h=A.shafts??1,u.shaftGain=(s.value.time==="golden"?3.45:1)*h,d0.el=Se,d0.az=pe),N&&(!e.time&&s.value.time!==ne||ft)){e.time||(s.value.time=ne),w();const Rt=document.getElementById("s-time");Rt&&(Rt.value=ne)}if(u.glareWorld=null,u.glareAmt=0,N&&A.glare){b.apply(i,0,0),i.updateMatrixWorld();const xt=new O(A.glare[0]*2-1,A.glare[1]*2-1,.5).unproject(i).sub(i.position).normalize();u.glareWorld=i.position.clone().addScaledVector(xt,11),u.glareAmt=A.glare[2]}const rt=Be("compare");rt.src="photos-ref/"+A.photo+".jpg"};Y(Z??n,!!Z),b.apply(i,0,0),oo(.92,"Compiling shaders"),await d.compileAsync(l,i),oo(1,"Ready"),Be("loader").hidden=!0;let $=e.autostart||!e.hud?"play":"title",V=!!Z&&(!e.hud||e.autostart)&&!e.hud;const fe=new Set,ae={move:new st,run:!1,crouch:!1,lookDX:0,lookDY:0};let G=!1,j=!1;const H={id:-1,x:0,y:0,cx:0,cy:0},ce={id:-1,x:0,y:0};let ye=!1,me=0,xe=0;const Ae=.0022,Ye=Be("hud"),je=Be("panel"),We=Be("title"),Ce=A=>{const N=Be("toast");N.textContent=A,N.classList.add("show"),clearTimeout(Ce.h),Ce.h=window.setTimeout(()=>N.classList.remove("show"),1800)},S=A=>{$=A,We.hidden=A!=="title",Ye.hidden=A==="title"||!e.hud,je.hidden=A!=="pause",A!=="play"&&document.pointerLockElement&&document.exitPointerLock()};S($);const I=()=>{$==="play"&&s.value.sound&&C.start()};window.addEventListener("click",I),window.addEventListener("pointerdown",I),window.addEventListener("touchend",I,{passive:!0});const U=()=>{if(!(Q0||!e.hud))try{const A=r.requestPointerLock();A&&typeof A.catch=="function"&&A.catch(()=>{})}catch{}};Be("explore").addEventListener("click",()=>{V=!1,S("play"),U()});const B=()=>S("pause");Be("title-gear").addEventListener("click",B),Be("btn-pause").addEventListener("click",B),Be("panel-close").addEventListener("click",()=>S(We.hidden||$!=="title"?"play":"title")),Be("btn-resume").addEventListener("click",()=>{S("play"),U()}),Be("btn-restart").addEventListener("click",()=>{Y(n),S("play"),U(),Ce(t?"Back at the Eva lawn":a?"Back at the Jorge bench":o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&$==="play"&&!Q0&&S("pause")}),r.addEventListener("click",()=>{$==="play"&&!document.pointerLockElement&&U()}),window.addEventListener("keydown",A=>{var N,ne;A.repeat||I(),fe.add(A.code),A.code==="Escape"&&($==="pause"?(S("play"),U()):$==="play"&&S("pause")),$==="play"&&(A.code==="KeyF"&&!A.shiftKey&&(s.set("flashlight",!s.value.flashlight),Ce(s.value.flashlight?"Torch on":"Torch off")),A.code==="KeyF"&&A.shiftKey&&((ne=(N=document.documentElement).requestFullscreen)==null||ne.call(N)),A.code==="KeyG"&&(s.set("bounce",!s.value.bounce),Ce(s.value.bounce?"Bounced light on":"Bounced light off")),A.code==="KeyC"&&(G=!G),A.code==="KeyP"&&_())}),window.addEventListener("keyup",A=>fe.delete(A.code)),window.addEventListener("blur",()=>fe.clear()),document.addEventListener("mousemove",A=>{$==="play"&&(document.pointerLockElement===r?(ae.lookDX+=A.movementX*Ae,ae.lookDY+=A.movementY*Ae):ye&&(ae.lookDX+=(A.clientX-me)*Ae*1.4,ae.lookDY+=(A.clientY-xe)*Ae*1.4,me=A.clientX,xe=A.clientY))}),r.addEventListener("mousedown",A=>{ye=!0,me=A.clientX,xe=A.clientY}),window.addEventListener("mouseup",()=>ye=!1);const re=Be("stick"),ue=re.querySelector("i");re.addEventListener("touchstart",A=>{const N=A.changedTouches[0],ne=re.getBoundingClientRect();H.id=N.identifier,H.cx=ne.left+ne.width/2,H.cy=ne.top+ne.height/2,H.x=(N.clientX-H.cx)/(ne.width/2),H.y=(N.clientY-H.cy)/(ne.height/2),A.preventDefault()},{passive:!1});const y=A=>{for(const N of Array.from(A.changedTouches))if(N.identifier===H.id){const ne=re.getBoundingClientRect();let Se=(N.clientX-H.cx)/(ne.width/2),pe=(N.clientY-H.cy)/(ne.height/2);const Ue=Math.hypot(Se,pe);Ue>1&&(Se/=Ue,pe/=Ue),H.x=Se,H.y=pe,ue.style.transform="translate("+Se*34+"px,"+pe*34+"px)"}else N.identifier===ce.id&&(ae.lookDX+=(N.clientX-ce.x)*.0048,ae.lookDY+=(N.clientY-ce.y)*.0048,ce.x=N.clientX,ce.y=N.clientY);A.preventDefault()},z=A=>{for(const N of Array.from(A.changedTouches))N.identifier===H.id&&(H.id=-1,H.x=H.y=0,ue.style.transform=""),N.identifier===ce.id&&(ce.id=-1)};r.addEventListener("touchstart",A=>{if($!=="play")return;const N=A.changedTouches[0];ce.id<0&&(ce.id=N.identifier,ce.x=N.clientX,ce.y=N.clientY),A.preventDefault()},{passive:!1}),window.addEventListener("touchmove",y,{passive:!1}),window.addEventListener("touchend",z),window.addEventListener("touchcancel",z),Be("btn-crouch").addEventListener("click",()=>G=!G),Be("btn-run").addEventListener("click",()=>{j=!j,Be("btn-run").classList.toggle("on",j)}),Be("btn-torch").addEventListener("click",()=>s.set("flashlight",!s.value.flashlight));const E=[["exposure",A=>(A>=0?"+":"")+A.toFixed(1)+" EV"],["bodycam",A=>Math.round(A*100)+"%"],["motion",A=>Math.round(A*100)+"%"],["sharpness",A=>Math.round(A*100)+"%"]];for(const[A,N]of E){const ne=Be("s-"+A),Se=Be("o-"+A);ne.value=String(s.value[A]),Se.textContent=N(Number(ne.value)),ne.addEventListener("input",()=>{s.set(A,Number(ne.value)),Se.textContent=N(Number(ne.value))})}const R=Be("s-quality"),L=()=>R.querySelectorAll("button").forEach(A=>A.classList.toggle("on",A.dataset.q===s.value.quality));L(),R.querySelectorAll("button").forEach(A=>A.addEventListener("click",()=>{const N=A.dataset.q;s.set("quality",N),u.setQuality(D0[N]),M(),w(),L(),Ce(D0[N].label)}));const W=Be("s-time");W.value=s.value.time,W.addEventListener("change",()=>{s.set("time",W.value),w()});const F=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[A,N]of F){const ne=Be(A);ne.checked=!!s.value[N],ne.addEventListener("change",()=>s.set(N,ne.checked))}s.on((A,N)=>{for(const[ne,Se]of F)Se===N&&(Be(ne).checked=!!A[Se]);N==="sound"&&(C.setEnabled(A.sound),A.sound&&C.start())});const oe=Be("photo-views");for(const A of[...An,...Fo,..._o,...Ro]){const N=document.createElement("button");N.innerHTML="<b>"+A.id+"</b>"+A.label,N.title=A.note+" ("+A.photo+")",N.addEventListener("click",()=>{if(Ro.includes(A)!==!!t||Fo.includes(A)!==!!o||_o.includes(A)!==!!a){const ne=new URL(location.href);ne.searchParams.set("cam",A.id),location.assign(ne);return}Y(A),S("play"),U()}),oe.appendChild(N)}const he=Be("t-compare");he.addEventListener("change",()=>Be("compare").hidden=!he.checked);const _=()=>{u.render(l,i,{time:performance.now()/1e3,dt:1/60});const A=r.toDataURL("image/jpeg",.92),N=document.createElement("a"),ne=new Date,Se=pe=>String(pe).padStart(2,"0");N.download="villacana-"+ne.getFullYear()+"-"+Se(ne.getMonth()+1)+"-"+Se(ne.getDate())+"T"+Se(ne.getHours())+"-"+Se(ne.getMinutes())+"-"+Se(ne.getSeconds())+".jpg",N.href=A,N.click(),Ce("Still saved")};Be("btn-save").addEventListener("click",_),window.addEventListener("resize",M);let X=performance.now(),ve=0,ge=0,K=0,J=0,le="",ee=0;const te={camera:i,pipeline:u,scene:l,store:s,world:D,player:b,frames:0,fps:0,openPanel:B,goHero:Y};window.__pilot=te;const de=A=>{const N=Math.min(.1,(A-X)/1e3);X=A;const ne=A/1e3;Pe.uTime.value=ne;const Se=s.value;if(Pe.uBounce.value+=((Se.bounce?1:0)-Pe.uBounce.value)*Math.min(1,N*6),v.intensity=Se.flashlight?14:0,$==="play"&&!V){const pe=Ue=>fe.has(Ue)?1:0;ae.move.set(pe("KeyD")-pe("KeyA")+H.x,pe("KeyW")+pe("ArrowUp")-pe("KeyS")-pe("ArrowDown")-H.y),ae.lookDX+=(pe("ArrowRight")-pe("ArrowLeft"))*N*1.8,ae.run=fe.has("ShiftLeft")||fe.has("ShiftRight")||j||Math.hypot(H.x,H.y)>.95,ae.crouch=G,b.update(N,ae,Se.motion)}else $==="title"&&(ae.lookDX=Math.sin(ne*.15)*6e-4,ae.lookDY=0,ae.move.set(0,0),b.update(N,ae,Se.motion));if(ae.lookDX=0,ae.lookDY=0,b.apply(i,V?0:Se.motion,ne),T(),f.follow(i),C.update(i.position.x,i.position.y,i.position.z,b.yaw,D.coverAt(b.x,b.z),ne),$==="play"&&e.hud){const pe=t?"Eva · Teodoro · provisional":a?"Jorge · provisional":o?"Paseo · provisional":ic(b.x,b.z);pe!==le&&(le=pe,ee=ne,Be("place").textContent=pe),Be("place").style.opacity=ne-ee<3.5?"1":"0"}D.motes.group.visible=Se.shafts,D.motes.bind(c,u.height/(2*Math.tan(i.fov*Math.PI/360))),u.render(l,i,{time:ne,dt:N}),ve++,J++,K+=N,K>1&&(ge=J/K,J=0,K=0),te.frames=ve,te.fps=Math.round(ge),requestAnimationFrame(de)};b.onStep=A=>C.step(D.surfaceAt(b.x,b.z),A,ae.crouch),requestAnimationFrame(de)}cc().catch(e=>Vn(String(e&&e.message?e.message:e)));export{Re as M,Da as a,Yi as b,ec as c,tc as d,sa as e,Ui as f,Wi as g,e0 as h,fs as i,pc as l,Oe as m,Jn as p,Ke as r,Ve as t,ut as x};
