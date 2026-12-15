const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-veQtWFim.js","./asset-Dpz9rZgN.js","./RoundedBoxGeometry-CoorDG9L.js","./skeleton-DFbt8Vyp.js","./materials-BsyOQNgQ.js","./materials-DamNHT41.js","./modulepreload-polyfill-B5Qt9EMX.js","./middle_pool-heOw99PE.js","./junction_lawns-CobQDYWF.js","./index-CZyJLt0l.js","./jorge-lane-C7cn8ai5.js","./pool-levels-BILfiugP.js","./index-BGM3vClN.js","./smooth-path-T7ipt3ch.js","./paseo-details-DX5-P3ft.js","./catalog-DwKdQDfa.js"])))=>i.map(i=>d[i]);
var a1=Object.defineProperty;var n1=(e,o,t)=>o in e?a1(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var re=(e,o,t)=>n1(e,typeof o!="symbol"?o+"":o,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as xn,a as Qe,g as bo,l as r1,m as vo,c as h0,d as _a,n as i0,e as No,w as Rt,f as U0,G as i1,h as ta,i as oa,j as b0,k as n0,o as Wa,s as c1,_ as _s}from"./middle_pool-heOw99PE.js";import{V as Ft,C as Ce,b as Y,D as l1,R as Ma,H as ks,B as l0,F as vt,O as h1,S as Sa,M as Ue,c as ka,W as bn,L as Vo,d as zt,e as a0,U as sa,f as f1,g as u1,N as d1,h as p1,P as v1,i as m1,j as g1,I as ds,k as w1,l as x1,m as b1,n as y1,o as zs,p as yn,q as Mn,r as M1,s as S1,t as d0,G as Zt,u as Ps,v as La,a as k1,w as K0,x as z1,y as P1,z as za,A as A1,E as Pa,J as Yt,K as mo,Q as As,T as so,X as ps,Y as Sn,Z as ls,_ as Lo,$ as D1,a0 as Aa,a1 as Z0,a2 as kn,a3 as Fa,a4 as E1,a5 as T1,a6 as C1,a7 as G1,a8 as q1,a9 as I1}from"./asset-Dpz9rZgN.js";import{c as o0,a as Ds,d as ja,b as Ws,e as E0,l as Na,f as Yo}from"./junction_lawns-CobQDYWF.js";function hs(e){let o=0;for(let t=0;t<e.length;t++){const a=e[t],s=e[(t+1)%e.length];o+=a[0]*s[1]-s[0]*a[1]}return o/2}function M0(e,o,t){let a=!1;for(let s=0,n=t.length-1;s<t.length;n=s++){const r=t[s][0],h=t[s][1],p=t[n][0],l=t[n][1];h>o!=l>o&&e<(p-r)*(o-h)/(l-h)+r&&(a=!a)}return a}function zn(e,o,t,a,s,n){const r=s-t,h=n-a,p=r*r+h*h;let l=p>0?((e-t)*r+(o-a)*h)/p:0;return l=Math.max(0,Math.min(1,l)),Math.hypot(e-(t+l*r),o-(a+l*h))}function R1(e,o,t){let a=1/0;for(let s=0;s+1<t.length;s++)a=Math.min(a,zn(e,o,t[s][0],t[s][1],t[s+1][0],t[s+1][1]));return a}function _1(e){let o=1/0,t=1/0,a=-1/0,s=-1/0;for(const n of e)o=Math.min(o,n[0]),t=Math.min(t,n[1]),a=Math.max(a,n[0]),s=Math.max(s,n[1]);return[o,t,a,s]}function wt(e,o){const t=Math.hypot(o[0],o[1]),a=o[0]/t,s=o[1]/t;return{ox:e[0],oz:e[1],ax:a,az:s,cx:-s,cz:a}}function Ze(e,o,t){const a=o-e.ox,s=t-e.oz;return[a*e.ax+s*e.az,a*e.cx+s*e.cz]}function X(e,o,t){return[e.ox+e.ax*o+e.cx*t,e.oz+e.az*o+e.cz*t]}const $o=(e,o,t)=>Math.max(o,Math.min(t,e)),Bt={axis:xn.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},et={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:Qe.end,stoneFrom:Qe.across[0]}},Va={along:8*et.ramp.pitch-et.gate,across:2*et.ramp.pitch-(et.ramp.crossPhase+1.5*et.ramp.pitch)},ve=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:Ua,apron:Ls,lane:Fs}=Bt,Pn=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Ua.along.map(ve)}));
  vec2 d = p - vec2(${Ua.origin.map(ve)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${ve(Bt.crossing)};
  pitch = apron ? ${ve(Ls.pitch)} : ${ve(Fs.pitch)};
  edge = (apron ? ${ve(Ls.edge)} : ${ve(Fs.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${ve(Bt.slot)} : ${ve(Bt.crossing)}),
              w.y + (apron ? ${ve(Ls.crossPhase)} : ${ve(Fs.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${ve(Bt.slot)}) < ${ve(Bt.slotHalfBand)}
      || abs(w.x-${ve(Bt.crossing)}) < ${ve(Bt.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:$a,ramp:W1,porch:Ba}=et,L1=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${ve($a.phase)},0.);
  vec2 landing = (p + vec2(${ve(Va.along)},${ve(Va.across)}))
                  * (${ve($a.pitch)}/${ve(W1.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${ve(Ba.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${ve(Ba.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,F1=`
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
`,Q0=wt(Bt.axis.origin,Bt.axis.along),p0=(e,o)=>Ze(Q0,e,o),jt=(e,o)=>X(Q0,e,o),An=30,j1=wt(o0.foot,[o0.toward[0]-o0.foot[0],o0.toward[1]-o0.foot[1]]),Da=e=>X(j1,An,-e),Es=p0(...Da(0))[0],yo=[[2,.85],[6.4,.95],[Bt.slot,.57],[Bt.crossing,.57],[Es,.6]];function go(e){for(let o=1;o<yo.length;o++){const[t,a]=yo[o-1],[s,n]=yo[o];if(e<=s)return a+(n-a)*Math.max(0,(e-t)/(s-t))}return .6}function N1(e,o){const[t,a]=p0(e,o);return t>=2&&t<Es&&Math.abs(a)<1.15?go(t):void 0}function V1(e,o){const[t,a]=p0(e,o);return t>=2.2&&t<Es+.35&&Math.abs(a)<(t<=11.45?.78:.69)}function aa(e,o){const[t,a]=p0(e,o);return t<25.6&&Math.abs(a)<2.3}function U1(e,o){const[t,a]=p0(e,o);return t>14&&t<25.7&&a>0&&a<2.25}function $1(e,o){const[t,a]=p0(e,o);return a>0&&a<1.25&&(Math.abs(t-17.48)<.93&&a>.67||Math.abs(t-22.83)<.86&&a>.54)}function vs(e){const o=e.map(t=>t.length);return()=>e.forEach((t,a)=>{t.length=o[a]})}const R0={x:-170.47,z:63.99,turn:-45,soil:.6},Fo=93.6,Go=Fo-Ds.end,Ye=-.27,qo=-Ds.across[0],Y0=Ds.risers.map(e=>Fo-e),wo=71.7,Ts=123;function uo(e,o){return o<qo?Ye*Y0.filter(t=>e>t).length/Y0.length:Ye*$o((e-Go)/Ds.end,0,1)}function B1(e,o){const[t,a]=p0(e,o);if(t>=wo&&t<=Ts&&Math.abs(a)<=.95)return uo(t,a);if(t>=94.6&&t<=96.6&&a>=-2&&a<-.95)return Ye}function H1(e,o){const[t,a]=p0(e,o);return t>=64&&t<Ts-.35&&Math.abs(a)<(t<71.7?.56:.61)||t>=94.85&&t<=96.35&&a>-1.76&&a<0}function js(e,o){const[t,a]=jt(e,o);return{x:t,z:a}}const O1=[[26,-.45,1.5],[29.7,-.45,1.5]],G0=wt(bo.center,bo.forward),S0=(e,o)=>X(G0,e,o),Dn=(e,o)=>Ze(G0,e,o),{beds:Y1,openings:X1,doorway:Ns,paving:na}=r1,ra=[...na.sections,...O1],Mo=ra.slice(1).flatMap(([e,o,t],a)=>{const[s,n,r]=ra[a];return s<e?[{a:s,b:e,l:n,r:o,t:r,s:t}]:[]});function Ha(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[t,a]=Dn(e,o),s=.23;if(t<-7.6||t>ra.at(-1)[0]-s)return!1;if(t<.35)return Math.abs(a)<bo.opening/2-s;const n=Mo.find(h=>t<=h.b),r=(t-n.a)/(n.b-n.a);return a>n.l+(n.r-n.l)*r+s&&a<n.t+(n.s-n.t)*r-s}const En=X1.map(e=>{const[o,t]=e.facade,a=t[0]-o[0],s=t[1]-o[1],n=wt(o,[a,s]);return{...e,frame:n,mid:Math.hypot(a,s)*e.at}}),At=wt([...et.origin],[...et.along]),St=et.end,Io=[0,10,18,20.78,22.212226,23.61,29.5,St],Ot=e=>-.88552083*Math.max(0,(e-29.5)/(St-29.5)),g0=(e,o=0)=>X(At,e,o+Ot(e)),Vs=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(et.gate-et.ramp.end)/13.2];function ht(e){const o=Math.max(1,Io.findIndex(t=>t>=e));return Vs[o-1]+(Vs[o]-Vs[o-1])*(e-Io[o-1])/(Io[o]-Io[o-1])}function Cs(e,o){const[t,a]=Ze(At,e,o);return[t,a-Ot(t)]}function K1(e,o){const[t,a]=Cs(e,o);if(Math.abs(t-22.212226)<.77&&a>=-2.1&&a<-1)return .6;if(t>=-1e-7&&t<=St&&Math.abs(a)<=1)return ht(t)}function Z1(e,o){const[t,a]=Cs(e,o);if(!(t<-.5||t>St||Math.abs(a)>1.5))return Math.abs(t-22.212226)<.77&&a<-.74?!0:t>=-1e-7&&Math.abs(a)<(t>St-.45?.61:.77)}const Q1=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,t,a])=>[[e,t],[o,t],[o,a],[e,a]].map(([s,n])=>X(At,s,n)));function J1(e,o){const[t,a]=Ze(At,e,o);return t>11&&t<34.6&&a>-4.2&&a<5.4}const er=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,t,a,s])=>{const[n,r]=g0(Number(o));return{id:"W2-"+e,label:String(s),photo:"IMG_"+e,x:n,z:r,yaw:Number(t),pitch:Number(a),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),tr=[{s:11.45,c:-2.34,y:2.29,nx:-At.ax,nz:-At.az},{s:26.68,c:1.04,y:2.03,nx:-At.cx,nz:-At.cz}].map(({s:e,c:o,y:t,nx:a,nz:s})=>{const[n,r]=X(At,e,o);return{x:n,y:t,z:r,nx:a,nz:s,w:.69,text:"CALLE EVA"}}),Ro={x0:-186,x1:-117,z0:10,z1:126},or={x0:-250,x1:-100,z0:-20,z1:140},sr=36.4552,ar=-5.05,[nr,rr]=S0(-1.45,0),[ir,cr]=S0(12,.14),ia=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...er,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...js(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...js(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...js(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:nr,z:rr,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:ir,z:cr,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function lr(e){if(!e)return null;const o=e.toUpperCase();return ia.find(t=>t.id===o)??null}const J0={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},Xo={grain:.019,halo:.032,fringe:0,distort:.103},Oa={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function hr(){const e=new URLSearchParams(location.search),o=e.get("q"),t=e.get("t"),a=s=>{const n=e.get(s);return n?Number(n):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in J0?o:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:a("w"),h:a("h"),debug:e.get("debug")}}const Do=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function Ko(){const e=new l1(new Uint16Array(4),1,1,1);return e.format=Ma,e.type=ks,e.needsUpdate=!0,e}const Ie={uTime:{value:0},uSunDir:{value:new Y(0,1,0)},uSunColor:{value:new Ce(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new Ce(.8,.6,.4)},uSkyZenith:{value:new Ce(.1,.2,.4)},uSkyMid:{value:new Ce(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new Ce(1,.5,.2)},uSkyGround:{value:new Ce(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:Ko()},uProbeB:{value:Ko()},uProbeC:{value:Ko()},uProbeD:{value:Ko()},uProbeOrigin:{value:new Y(0,0,0)},uProbeSize:{value:new Y(1,1,1)},uProbeOn:{value:0},uPcss:{value:new Ft(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new Ft(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new Ft(0,0,-100,1))},uGroundBounce:{value:new Ce(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new Ft(0,0,0,0))},uSkyWarm:{value:0}},Ea=new l0;Ea.setAttribute("position",new vt([-1,-1,0,3,-1,0,-1,3,0],3));Ea.setAttribute("uv",new vt([0,0,2,0,0,2],2));const fr="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Bo=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,ur=new h1(-1,1,1,-1,0,1),Tn=new Sa,Ta=new Ue(Ea,void 0);Ta.frustumCulled=!1;Tn.add(Ta);function f0(e,o,t={}){return new ka({vertexShader:fr,fragmentShader:e,uniforms:o,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function u0(e,o,t){Ta.material=o,e.setRenderTarget(t),e.render(Tn,ur)}function w0(e,o,t={}){return new bn(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:ks,format:Ma,minFilter:Vo,magFilter:Vo,depthBuffer:!1,generateMipmaps:!1,...t})}const dr=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${Bo}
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
}`,pr=`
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
}`;class vr{constructor(o,t){re(this,"rt");re(this,"tmp");re(this,"gtao");re(this,"blur");re(this,"frame",0);this.rt=w0(o,t,{type:sa}),this.tmp=w0(o,t,{type:sa}),this.gtao=f0(dr,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new a0},uProj:{value:new a0},uRes:{value:new zt(o,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=f0(pr,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new zt(1/o,1/t)},uProjInv:{value:new a0}})}resize(o,t){this.rt.setSize(o,t),this.tmp.setSize(o,t),this.gtao.uniforms.uRes.value.set(o,t),this.blur.uniforms.uTexel.value.set(1/o,1/t)}render(o,t,a,s){const n=this.gtao.uniforms;n.tDepth.value=a,n.tG.value=s,n.uProjInv.value.copy(t.projectionMatrixInverse),n.uProj.value.copy(t.projectionMatrix),n.uFrame.value=this.frame++%16,u0(o,this.gtao,this.tmp);const r=this.blur.uniforms;r.tAO.value=this.tmp.texture,r.tDepth.value=a,r.uProjInv.value.copy(t.projectionMatrixInverse),u0(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const mr=`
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
}`,gr=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class wr{constructor(o,t){re(this,"down",[]);re(this,"up",[]);re(this,"downMat");re(this,"upMat");re(this,"levels",5);this.downMat=f0(mr,{tSrc:{value:null},uTexel:{value:new zt},uClamp:{value:40}}),this.upMat=f0(gr,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new zt},uMix:{value:.9}}),this.build(o,t)}build(o,t){for(const a of[...this.down,...this.up])a.dispose();this.down=[],this.up=[];for(let a=0;a<this.levels;a++){const s=Math.pow(2,a+1);this.down.push(w0(o/s,t/s)),this.up.push(w0(o/s,t/s))}}resize(o,t){this.build(o,t)}get output(){return this.up[0].texture}render(o,t,a,s){let n=t,r=a,h=s;for(let f=0;f<this.levels;f++)this.downMat.uniforms.tSrc.value=n,this.downMat.uniforms.uTexel.value.set(1/r,1/h),u0(o,this.downMat,this.down[f]),n=this.down[f].texture,r=this.down[f].width,h=this.down[f].height;let p=this.down[this.levels-1].texture,l=this.down[this.levels-1].width,i=this.down[this.levels-1].height;for(let f=this.levels-1;f>=0;f--)this.upMat.uniforms.tLow.value=p,this.upMat.uniforms.tHigh.value=this.down[f].texture,this.upMat.uniforms.uTexel.value.set(1/l,1/i),this.upMat.uniforms.uMix.value=f===this.levels-1?0:.85,u0(o,this.upMat,this.up[f]),p=this.up[f].texture,l=this.up[f].width,i=this.up[f].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const xr=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${Bo}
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
}`,br=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${Bo}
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
}`,yr=`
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
}`;class Mr{constructor(o,t){re(this,"merged");re(this,"ldr");re(this,"fxaa");re(this,"merge");re(this,"comp");this.merged=w0(o,t,{generateMipmaps:!0,minFilter:f1}),this.ldr=w0(o,t,{type:sa}),this.fxaa=f0(yr,{tSrc:{value:null},uRes:{value:new zt(o,t)}}),this.merge=f0(xr,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new zt(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new Ft(0,0,0,0)},uGRes:{value:new zt(o,t)}}),this.comp=f0(br,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new zt(o,t)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:Xo.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:Xo.halo},uFringe:{value:Xo.fringe},uDistort:{value:Xo.distort},uAutoExp:{value:1},uSunUV:{value:new Y},uSunCol:{value:new Ce},uFlare:{value:1},uGlare:{value:new Y},uWarm:Ie.uSkyWarm})}resize(o,t){this.merged.setSize(o,t),this.ldr.setSize(o,t),this.comp.uniforms.uRes.value.set(o,t),this.fxaa.uniforms.uRes.value.set(o,t),this.merge.uniforms.uGRes.value.set(o,t)}setHaze(o,t,a,s){this.merge.uniforms.uHazeCol.value.set(o,t,a,s)}mergeInputs(o,t,a,s,n,r,h,p,l){const i=this.merge.uniforms;i.tDepth.value=h??null,p&&(i.uNear.value=p.near,i.uFar.value=p.far),l&&i.uShaftRes.value.copy(l),i.tColor.value=t,i.tG.value=a,i.tAO.value=s,i.tShaft.value=n,i.tSSR.value=r,i.uAO.value=s?1:0,i.uShaft.value=n?1:0,i.uSSR.value=r?1:0,u0(o,this.merge,this.merged)}finish(o,t,a,s,n){const r=this.comp.uniforms;r.uSunUV.value.copy(n.sunUV),r.uSunCol.value.copy(n.sunCol),r.uFlare.value=n.flare,n.glare?r.uGlare.value.copy(n.glare):r.uGlare.value.set(0,0,0),r.tHdr.value=t,r.tBloom.value=a,r.tExp.value=s,r.tG.value=n.gbuf,r.uEV.value=n.ev,r.uBodycam.value=n.bodycam,r.uSharp.value=n.sharp,r.uGrain.value=n.grain,r.uTime.value=n.time,r.uTone.value=n.tone,r.uAutoExp.value=n.auto?1:0,u0(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,u0(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const Sr=`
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
}`;class kr{constructor(){re(this,"a",w0(1,1));re(this,"b",w0(1,1));re(this,"mat");re(this,"first",1);this.mat=f0(Sr,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new zt(1,1)}})}get texture(){return this.a.texture}render(o,t,a,s,n,r){const h=this.mat.uniforms;h.tColor.value=t,h.tG.value=r,h.tPrev.value=this.a.texture,h.uDt.value=Math.min(n,.1),h.uFirst.value=this.first,h.uSize.value.set(a,s),this.first=0,u0(o,this.mat,this.b);const p=this.a;this.a=this.b,this.b=p}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const xt={segments:24,rectangles:8,mats:4,air:4};function So(e,o,t){if(o>t)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${t}`)}function io(e){return{value:Array.from({length:e},()=>new Ft(0,0,0,0))}}function Zo(e,o){const t=new Map;for(const a of e){if(!a.id||t.has(a.id))throw Error(`Invalid or duplicate ${o} ID: ${a.id}`);t.set(a.id,a)}return t}function zr(e){const o=Zo(e,"section"),t=new Map;let a=0,s=0,n=0;for(const M of o.values()){t.set(M.id,Zo(M.lanes,M.id+" lane")),Zo(M.rectangles,M.id+" rectangle"),Zo(M.mats,M.id+" mat");for(const w of M.lanes){if(w.pts.length<2)throw Error(`Empty lane ${M.id}/${w.id}`);a+=w.pts.length-1}s+=M.rectangles.length,n+=M.mats.length}So("lane segments",a,xt.segments),So("rectangles",s,xt.rectangles),So("mats",n,xt.mats);const r=io(xt.segments),h=io(xt.segments),p=io(xt.rectangles),l=io(xt.rectangles),i=io(xt.rectangles),f=io(xt.mats),c={value:new Ft(0,0,0,0)};let v=0,u=0,d=0;for(const M of o.values()){const w=t.get(M.id);for(const g of[...w.keys()].sort()){const k=w.get(g);let S=0;for(let z=1;z<k.pts.length;z++){const[A,m]=k.pts[z-1],[P,E]=k.pts[z],W=Math.hypot(P-A,E-m);if(!(W>0&&Number.isFinite(W)&&k.hw>0))throw Error(`Invalid segment ${M.id}/${g}/${z-1}`);r.value[v].set(A,m,P,E),h.value[v++].set(k.hw,k.front,S,k.kind),S+=W}}for(const g of M.rectangles)p.value[u].set(g.f.ox,g.f.oz,g.f.ax,g.f.az),l.value[u].set(g.a0,g.a1,g.c0,g.c1),i.value[u++].set(g.kind,g.y,0,0);for(const g of M.mats)f.value[d].set(g.x,g.z,g.along,g.angle),c.value.setComponent(d++,g.across)}function x(M,w,g){var S,z;const k=(z=(S=t.get(M))==null?void 0:S.get(w))==null?void 0:z.pts;if(!(k!=null&&k[g])||!k[g+1])throw Error(`Missing paving axis ${M}/${w}/${g}`);return{value:new Ft(...k[g],...k[g+1])}}return{segment:x,uniforms:{uLaneA:r,uLaneB:h,uRectA:p,uRectB:l,uRectC:i,uMatA:f,uMatAcross:c}}}const Pr=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${xt.air}]; uniform vec4 uAirB[${xt.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${Bo}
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
}`;class Ar{constructor(o,t,a,s){re(this,"rt");re(this,"mat");re(this,"frame",0);re(this,"invVP",new a0);So("shaft air boxes",s.length,xt.air),this.rt=w0(o,t);const n=Array.from({length:xt.air},()=>new Ft),r=Array.from({length:xt.air},()=>new Ft);s.forEach((h,p)=>{n[p].set(h.cx,h.cz,h.halfLen,h.halfWidth),r[p].set(h.ax,h.az,h.density,h.height)}),this.mat=f0(Pr,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new a0},uCam:{value:new Y},uSunDir:{value:new Y},uSunColor:{value:new Ce},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:n},uAirB:{value:r}},{STEPS:String(a)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,t){this.rt.setSize(o,t)}render(o,t,a,s,n,r){const h=s.shadow.map;if(!h)return!1;const p=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),p.tDepth.value=a,p.tShadow.value=h.texture,p.uShadowMat.value.copy(s.shadow.matrix),p.uCam.value.copy(t.position),p.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),p.uSunColor.value.copy(n),p.uFrame.value=this.frame++%32,p.uTime.value=performance.now()/1e3,p.uNear.value=t.near,p.uFar.value=t.far,p.uGain.value=r,p.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,u0(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const Dr=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${Bo}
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
}`;class Er{constructor(o,t,a){re(this,"rt");re(this,"mat");re(this,"frame",0);this.rt=w0(o,t),this.mat=f0(Dr,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new a0},uProjInv:{value:new a0},uFrame:{value:0}},{SSR_STEPS:String(a)})}resize(o,t){this.rt.setSize(o,t)}render(o,t,a,s,n){const r=this.mat.uniforms;r.tColor.value=a,r.tDepth.value=s,r.tG.value=n,r.uProj.value.copy(t.projectionMatrix),r.uProjInv.value.copy(t.projectionMatrixInverse),r.uFrame.value=this.frame++%16,u0(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const Tr=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class Cr{constructor(o,t){re(this,"renderer");re(this,"sceneRT");re(this,"width",2);re(this,"height",2);re(this,"preset",J0.balanced);re(this,"caps");re(this,"ao",null);re(this,"shafts",null);re(this,"ssr",null);re(this,"bloom");re(this,"exposure",new kr);re(this,"comp");re(this,"debugMat",f0(Tr,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));re(this,"airs",[]);re(this,"sun",null);re(this,"sunColor",new Ce(1,1,1));re(this,"shaftGain",1);re(this,"flare",1);re(this,"glareWorld",null);re(this,"glareAmt",0);re(this,"glareV",new Y);re(this,"hazeDensity",.03);re(this,"hazeScale",1.1);re(this,"preRender",[]);re(this,"debug",null);re(this,"fixedExposure",null);re(this,"viewEV",0);re(this,"sunUV",new Y);re(this,"sunTmp",new Y);re(this,"camera",null);re(this,"shaftResV",new zt(1,1));this.settings=t;const a=new u1({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=a,a.toneMapping=d1,a.outputColorSpace=p1,a.shadowMap.enabled=!0,a.shadowMap.type=v1,a.shadowMap.autoUpdate=!1,a.autoClear=!0,a.setClearColor(0,1);const s=a.getContext(),n=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:n,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:n?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const o=Ie.uSkyWarm.value,t=this.hazeScale;this.comp.setHaze(this.sunColor.r*t,this.sunColor.g*t*.8,this.sunColor.b*t*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,t,a,s=1){let n=o*a,r=t*a;const h=this.preset.maxPixels,p=Math.min(1,Math.sqrt(h/(n*r)))*s;n=Math.max(2,Math.round(n*p)),r=Math.max(2,Math.round(r*p)),!(n===this.width&&r===this.height&&this.sceneRT)&&(this.width=n,this.height=r,this.renderer.setPixelRatio(1),this.renderer.setSize(n,r,!1),this.build())}build(){var l,i,f,c;const o=this.width,t=this.height,a=this.preset,s=Math.min(a.msaa,this.caps.maxSamples);this.caps.msaa=s,(l=this.sceneRT)==null||l.dispose();const n=new m1(o,t);n.type=g1,this.sceneRT=new bn(o,t,{type:ks,format:Ma,count:2,samples:s,minFilter:Vo,magFilter:Vo,depthBuffer:!0,depthTexture:n,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const r=v=>[Math.max(2,Math.round(o*v)),Math.max(2,Math.round(t*v))];if((i=this.ao)==null||i.dispose(),this.ao=null,a.gtao!=="off"){const[v,u]=r(a.gtao==="half"?.5:1);this.ao=new vr(v,u)}(f=this.shafts)==null||f.dispose();const[h,p]=r(a.rayScale);if(this.shafts=new Ar(h,p,a.steps,this.airs),(c=this.ssr)==null||c.dispose(),this.ssr=null,a.ssr!=="off"){const[v,u]=r(a.ssr==="half"?.5:1);this.ssr=new Er(v,u,a.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,t):this.bloom=new wr(o,t),this.comp?this.comp.resize(o,t):this.comp=new Mr(o,t),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,t,a){const s=this.renderer,n=this.settings();for(const c of this.preRender)c(s,o,t);this.camera=t,Ie.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,t);const r=this.sceneRT.depthTexture,h=this.sceneRT.textures[0],p=this.sceneRT.textures[1];let l=null;this.ao&&n.ao&&(this.ao.render(s,t,r,p),l=this.ao.rt.texture);let i=null;this.shafts&&n.shafts&&this.sun&&this.shafts.render(s,t,r,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let f=null;this.ssr&&n.reflections&&(this.ssr.render(s,t,h,r,p),f=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,h,p,l,i,f,r,t,this.shaftRes()),this.finishFrom(this.comp.merged.texture,a,n),s.setRenderTarget(null)}finishFrom(o,t,a){const s=this.renderer;if(this.bloom.render(s,o,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,t.dt,this.sceneRT.textures[1]),this.debug){const n=this.debugMat.uniforms;let r=o;n.uMode.value=0,this.debug==="ao"&&this.ao?(r=this.ao.rt.texture,n.uMode.value=0):this.debug==="shafts"&&this.shafts?(r=this.shafts.rt.texture,n.uMode.value=2,n.uScale.value=1):this.debug==="g"?(r=this.sceneRT.textures[1],n.uMode.value=2,n.uScale.value=1):this.debug==="depth"?(r=this.sceneRT.depthTexture,n.uMode.value=1):this.debug==="ssr"&&this.ssr?(r=this.ssr.rt.texture,n.uMode.value=2):this.debug==="bloom"?(r=this.bloom.output,n.uMode.value=2,n.uScale.value=1):this.debug==="hdr"&&(r=this.sceneRT.textures[0],n.uMode.value=2,n.uScale.value=.3),n.tSrc.value=r,u0(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const n=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),r=n.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new Y(0,0,-1).applyQuaternion(this.camera.quaternion).dot(n)>0&&Math.abs(r.x)<.98&&Math.abs(r.y)<.98&&this.sunUV.set(r.x*.5+.5,r.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const n=this.glareWorld.clone().project(this.camera),r=this.glareWorld.clone().sub(this.camera.position),h=new Y(0,0,-1).applyQuaternion(this.camera.quaternion);r.dot(h)>0&&Math.abs(n.x)<.95&&Math.abs(n.y)<.95&&this.glareV.set(n.x*.5+.5,n.y*.5+.5,this.glareAmt)}this.comp.finish(s,o,this.bloom.output,this.exposure.texture,{glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:a.exposure+this.viewEV,bodycam:a.bodycam,sharp:a.sharpness,grain:a.grain?.019:0,time:t.time,tone:a.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,t){const a=this.renderer,s=this.settings();for(const f of this.preRender)f(a,o,t);a.setRenderTarget(this.sceneRT),a.setClearColor(0,1),a.clear(!0,!0,!0),a.render(o,t);const n=this.sceneRT.depthTexture,r=this.sceneRT.textures[0],h=this.sceneRT.textures[1];let p=null;this.ao&&s.ao&&(this.ao.render(a,t,n,h),p=this.ao.rt.texture);let l=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(a,t,n,this.sun,this.sunColor,this.shaftGain)&&(l=this.shafts.rt.texture);let i=null;return this.ssr&&s.reflections&&(this.ssr.render(a,t,r,n,h),i=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(a,r,h,p,l,i,n,t,this.shaftRes()),this.comp.merged.texture}}const v0=Math.PI/180;function Gr(e,o,t){const s=e.getTime()/864e5+24405875e-1-2451545,n=(280.46+.9856474*s)%360,r=(357.528+.9856003*s)%360*v0,h=(n+1.915*Math.sin(r)+.02*Math.sin(2*r))*v0,p=(23.439-4e-7*s)*v0,l=Math.asin(Math.sin(p)*Math.sin(h)),i=Math.atan2(Math.cos(p)*Math.sin(h),Math.cos(h)),c=((280.46061837+360.98564736629*s)%360+t)*v0-i,v=o*v0,u=Math.sin(v)*Math.sin(l)+Math.cos(v)*Math.cos(l)*Math.cos(c),d=Math.asin(u),x=Math.atan2(Math.sin(c),Math.cos(c)*Math.sin(v)-Math.tan(l)*Math.cos(v))+Math.PI;return{elevation:d/v0,azimuth:(x/v0%360+360)%360}}function qr(e){const o=e.elevation*v0,t=e.azimuth*v0;return[Math.sin(t)*Math.cos(o),Math.sin(o),-Math.cos(t)*Math.cos(o)]}function Ir(e){const o=Math.max(e,1.5),t=1/(Math.sin(o*v0)+.15*Math.pow(o+3.885,-1.253)),s=[.115,.17,.27].map(r=>Math.exp(-r*t)),n=Math.max(...s);return[s[0]/n,s[1]/n,s[2]/n]}const Rr={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},xo={el:NaN,az:NaN},_0={el:NaN,az:NaN};function Ya(e){const o=Rr[e],t=Gr(new Date(o.when),sr,ar);o.el!==void 0&&o.az!==void 0&&(t.elevation=o.el,t.azimuth=o.az),e==="golden"&&Number.isFinite(_0.el)&&Number.isFinite(_0.az)&&(t.elevation=_0.el,t.azimuth=_0.az),Number.isFinite(xo.el)&&(t.elevation=xo.el),Number.isFinite(xo.az)&&(t.azimuth=xo.az);const a=qr(t),s=new Y(a[0],a[1],a[2]).normalize(),n=Ir(e==="golden"?Math.min(t.elevation,Ie.uSkyWarm.value>0?5.5:8.5):t.elevation),r=new Ce(n[0],n[1],n[2]);return Ie.uSunDir.value.copy(s),Ie.uSunColor.value.copy(r),Ie.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),Ie.uSkyHorizon.value.setRGB(...o.horizon),Ie.uSkyMid.value.setRGB(...o.mid),Ie.uSkyZenith.value.setRGB(...o.zenith),Ie.uSkyGlow.value.setRGB(...o.glow),Ie.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:t,dir:s,colour:r}}const _r=`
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
}`,Wr=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,Xa=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${_r}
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
}`;function Ka(e,o){const t={};e?t.MRT="1":t.ENVCOOL="1",o&&(t.DISC="1",t.MOUNTAINS="1");const a=e?Xa:Xa.replace("layout(location = 1) out highp vec4 gNormal;","");return new ka({vertexShader:Wr,fragmentShader:a,defines:t,uniforms:{uSunDir:Ie.uSunDir,uSunColor:Ie.uSunColor,uSkyHorizon:Ie.uSkyHorizon,uSkyMid:Ie.uSkyMid,uSkyGain:e?Ie.uSkyGain:{value:1},uExpTex:Ie.uExpTex,uSkyZenith:Ie.uSkyZenith,uSkyGlow:Ie.uSkyGlow,uSkyGround:Ie.uSkyGround,uSkyWarm:Ie.uSkyWarm,uDisc:{value:60}},side:y1,depthWrite:!1,depthTest:!1,toneMapped:!1})}class Lr{constructor(o){re(this,"dome");re(this,"cubeRT");re(this,"cubeCam");re(this,"capScene",new Sa);re(this,"pmrem");re(this,"envRT",null);this.renderer=o;const t=new ds(1,3);this.dome=new Ue(t,Ka(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const a=new Ue(t,Ka(!1,!1));a.frustumCulled=!1,this.capScene.add(a),this.cubeRT=new w1(128,{type:ks,generateMipmaps:!1}),this.cubeCam=new x1(.1,10,this.cubeRT),this.pmrem=new b1(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,o.environment=t.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class je{constructor(){re(this,"pos",[]);re(this,"nor",[]);re(this,"uv",[]);re(this,"idx",[]);re(this,"seeds",[]);re(this,"seed",0);re(this,"extra",{});re(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,t){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*t).fill(0),this.extraSize[o]=t)}vertex(o,t,a,s,n){const r=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(a,s),this.seeds.push(this.seed);for(const h of Object.keys(this.extra)){const p=this.extraSize[h],l=n&&n[h]?n[h]:new Array(p).fill(0);for(let i=0;i<p;i++)this.extra[h].push(l[i])}return r}tri(o,t,a){this.idx.push(o,t,a)}quad(o,t,a,s,n=0,r=0,h){const p=Za(o,t,s),l=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),i=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),f=this.vertex(o,p,n,r,h),c=this.vertex(t,p,n+l,r,h),v=this.vertex(a,p,n+l,r+i,h),u=this.vertex(s,p,n,r+i,h);this.tri(f,c,v),this.tri(f,v,u)}quadUV(o,t,a,s,n,r,h,p){const l=Za(o,t,s),i=this.vertex(o,l,n[0],n[1]),f=this.vertex(t,l,r[0],r[1]),c=this.vertex(a,l,h[0],h[1]),v=this.vertex(s,l,p[0],p[1]);this.tri(i,f,c),this.tri(i,c,v)}box(o,t,a,s,n,r){this.quad([o,t,r],[s,t,r],[s,n,r],[o,n,r],o,t),this.quad([s,t,a],[o,t,a],[o,n,a],[s,n,a],-s,t),this.quad([s,t,r],[s,t,a],[s,n,a],[s,n,r],r,t),this.quad([o,t,a],[o,t,r],[o,n,r],[o,n,a],-a,t),this.quad([o,n,r],[s,n,r],[s,n,a],[o,n,a],o,-r),this.quad([o,t,a],[s,t,a],[s,t,r],[o,t,r],o,a)}obox(o,t,a,s,n,r,h,p){const l=-s,i=a,f=n/2,c=r/2,v=(g,k)=>[o+a*g+l*k,t+s*g+i*k],u=v(-f,-c),d=v(f,-c),x=v(f,c),M=v(-f,c),w=(g,k)=>this.quad([g[0],h,g[1]],[k[0],h,k[1]],[k[0],p,k[1]],[g[0],p,g[1]],0,h);w(d,u),w(x,d),w(M,x),w(u,M),this.quad([u[0],p,u[1]],[M[0],p,M[1]],[x[0],p,x[1]],[d[0],p,d[1]],0,0)}horizontal(o,t,a=!0,s,n=[]){const r=[...o];for(const c of n)r.push(...c);const h=o.map(c=>new zt(c[0],c[1])),p=n.map(c=>c.map(v=>new zt(v[0],v[1]))),l=zs.triangulateShape(h,p),i=a?[0,1,0]:[0,-1,0],f=this.vertexCount;for(const c of r){const v=s?s(c[0],c[1]):[c[0],c[1]];this.vertex([c[0],t,c[1]],i,v[0],v[1])}for(const c of l){const v=r[c[0]],u=r[c[1]],d=r[c[2]];(u[0]-v[0])*(d[1]-v[1])-(u[1]-v[1])*(d[0]-v[0])<0===a?this.tri(f+c[0],f+c[1],f+c[2]):this.tri(f+c[0],f+c[2],f+c[1])}}merge(o){const t=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const a of o.idx)this.idx.push(a+t)}build(){const o=new l0;o.setAttribute("position",new vt(this.pos,3)),o.setAttribute("normal",new vt(this.nor,3)),o.setAttribute("uv",new vt(this.uv,2)),o.setAttribute("aSeed",new vt(this.seeds,1));for(const t of Object.keys(this.extra))o.setAttribute(t,new vt(this.extra[t],this.extraSize[t]));return o.setIndex(this.vertexCount>65535?new yn(this.idx,1):new Mn(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function Za(e,o,t){const a=o[0]-e[0],s=o[1]-e[1],n=o[2]-e[2],r=t[0]-e[0],h=t[1]-e[1],p=t[2]-e[2];let l=s*p-n*h,i=n*r-a*p,f=a*h-s*r;const c=Math.hypot(l,i,f)||1;return l/=c,i/=c,f/=c,[l,i,f]}const Fr=`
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
`,jr=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,Qa=`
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
`;function Be(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},t=e.physical?new M1({...o,clearcoat:1}):new S1(o);return t.shadowSide=d0,t.onBeforeCompile=a=>{if(a.uniforms.uTime=Ie.uTime,a.uniforms.uWind=Ie.uWind,a.uniforms.uSunDir=Ie.uSunDir,a.uniforms.uSunColor=Ie.uSunColor,a.uniforms.uBounce=Ie.uBounce,a.uniforms.uProbeOn=Ie.uProbeOn,a.uniforms.uProbeA=Ie.uProbeA,a.uniforms.uProbeB=Ie.uProbeB,a.uniforms.uProbeC=Ie.uProbeC,a.uniforms.uProbeD=Ie.uProbeD,a.uniforms.uProbeOrigin=Ie.uProbeOrigin,a.uniforms.uProbeSize=Ie.uProbeSize,a.uniforms.uPcss=Ie.uPcss,a.uniforms.uFlash=Ie.uFlash,a.uniforms.uCoverA=Ie.uCoverA,a.uniforms.uCoverB=Ie.uCoverB,a.uniforms.uGroundBounce=Ie.uGroundBounce,a.uniforms.uSkyWarm=Ie.uSkyWarm,e.uniforms)for(const r of Object.keys(e.uniforms))a.uniforms[r]=e.uniforms[r];a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${jr}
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
${Fr}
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
      #endif`);const n=e.key==="stucco"||e.key==="stuccoWarm";s=s.replace("#include <lights_fragment_maps>",n?`#define ELENA_LIME
`+Qa:Qa),s=s.replace("#include <opaque_fragment>",`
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
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),a.fragmentShader=s},t.customProgramCacheKey=()=>e.key,t}function Ke(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let t=o;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function $0(e){let o=2166136261;for(let t=0;t<e.length;t++)o^=e.charCodeAt(t),o=Math.imul(o,16777619);return o>>>0}function T(e,o,t){return o+(t-o)*e()}function Te(e,o,t){const[a,s]=jt(e,o);return new Y(a,t,s)}const Gt=e=>[e.x,e.y,e.z];function dt(e,o,t,a,s=a,n=6){const r=t.clone().sub(o).normalize(),h=r.clone().cross(Math.abs(r.y)>.9?new Y(1,0,0):new Y(0,1,0)).normalize(),p=r.clone().cross(h),l=i=>h.clone().multiplyScalar(Math.cos(i*2*Math.PI/n)).addScaledVector(p,Math.sin(i*2*Math.PI/n));for(let i=0;i<n;i++){const f=l(i),c=l(i+1);if(n>=6&&a>=.01)for(const[v,u,d]of[[o,a,-1],[t,s,1]]){const x=Gt(r.clone().multiplyScalar(d)),M=e.vertex(Gt(v),x,0,0),w=g=>e.vertex(Gt(v.clone().addScaledVector(g,u)),x,g.dot(h)*u,g.dot(p)*u);e.tri(M,w(d>0?f:c),w(d>0?c:f))}e.quad(Gt(o.clone().addScaledVector(f,a)),Gt(o.clone().addScaledVector(c,a)),Gt(t.clone().addScaledVector(c,s)),Gt(t.clone().addScaledVector(f,s)))}}const D0=(e,o,t)=>new Y(o*Math.cos(e),t,o*Math.sin(e));function Ca(e,o,t,a){function s(p,l,i){t(p,l,.005,.0015,3);const f=e()*.5;for(let c=0;c<11;c++){const v=c*2.4+l.x*.9,u=c%2===0||o>=.75,d=.06+e()*.085,x=.023+e()*.025,M=.035+e()*.086,w=.045+e()*.075,g=f+.18*e();u&&a(p.clone().lerp(l,c/10),v,d,x,M,w,g)}if(i&&e()<.34)for(let c=0;c<6;c++)a(l,c*1.047,.044,.03,.055+e()*.029,.025,i)}function n(p,l,i,f,c=0){for(let v=0;v<8;v++){const u=v*2.4+l,d=p.clone().add(D0(u,f*.58,i*(.34+e()*.31)));t(p,d,.017,.006,5);for(let x=0;x<5;x++){const M=u+x*.91-1.82,w=d.clone().add(D0(M,f*(.34+e()*.45),i*(.08+e()*.35)));s(d,w,c)}}}function r(p,l,i,f){t(p,l,.026,.017),t(l,i,.018,.009);for(let c=0;c<8;c++){const v=i.clone().lerp(l,e()**2),u=v.clone().add(D0(2.4*c,.19+e()*.24,e()*.45-.12));t(v,u,.009,.004,4);for(let d=0;d<4;d++)s(u,u.clone().add(D0(d*1.57,.12+e()*.15,e()*.43-.22)),f)}}function h(p,l,i){t(p,l,.133,.085,9);for(const f of i)t(l,f,.078,.051,9);for(let f=0;f<13;f++){const c=i[f%i.length],v=c.clone().add(D0(f*2.4,.23+e()*.23,.04+e()*.2)),u=v.clone().add(D0(f*2.4+.38,.39+e()*.64,.11+e()*.84));t(c,v,.042,.03),t(v,u,.03,.013);for(let d=0;d<12;d++){const x=u.clone().add(D0(d*2.4,.52,e()*.83-.31));t(u,x,.014,.004,4);for(let M=0;M<6;M++)s(x,x.clone().add(D0(M,.28,e()*.55-.26)),0)}}}return{climber:r,shrub:n,tree:h}}const Ja=new Y(0,1,0),Qo=(e,o,t)=>new Y(o*Math.cos(e),t,o*Math.sin(e));function Nr(e,o){const t=new Zt;t.name="W1-planting";let a=Ke(3090);const s=new je,n=new je,r=new je;function h(x,M,w,g,k,S,z,A=2){const m=Qo(M+Math.PI/2,1,0),P=Qo(M,w,k);s.seed=z;const E=m.clone().multiplyScalar(8e-4);let W=[x.clone().sub(E),x,x.clone().add(E)];for(let N=1;N<=A;N++){const F=N/A,R=x.clone().addScaledVector(P,F).addScaledVector(Ja,-S*F*F),ae=g*(.035+.965*Math.sin(F*Math.PI)**.64),$=R.clone().addScaledVector(Ja,-.24*ae),Q=[$.clone().addScaledVector(m,-ae),R,$.clone().addScaledVector(m,ae)];for(let I=0;I<2;I++)s.quadUV(Gt(W[I]),Gt(Q[I]),Gt(Q[I+1]),Gt(W[I+1]),[I/2,(N-1)/A],[I/2,F],[(I+1)/2,F],[(I+1)/2,(N-1)/A]);W=Q}}const{climber:p,shrub:l,tree:i}=Ca(()=>a(),o,(x,M,w,g,k)=>{if(dt(n,x,M,Math.max(w,.007),Math.max(g,.0035),k),k===5&&x.y<.69)for(let S=1;S<=6;S++)h(x.clone().lerp(M,S/7),S*2.4+M.z,.118,.052,.095,.064,.29)},(x,M,w,g,k,S,z)=>{const A=z>.7?.93:x.y>1.55?1.57:1.17;h(x,M,w*A,g*A,k,S*A,z)});for(let x=11.82;x<25.6;x+=.245+a()*.1)l(Te(x,-1.31,.678),x,.59+.19*a(),.22);a=Ke(4094428816);for(const[x,M,w]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const g=Te(x,-1.76,.67);for(let k=-2;k<=2;k++){const S=g.clone().lerp(Te(x+k*.38,-1.68,.69+M),.62),z=Te(x+k*.43,-1.73+a()*.14,.67+M+a()*.37);p(g,S,z,w)}}a=Ke(3092);for(let x=-3;x<=3;x++)p(Te(28.25,-1.76,.68),Te(28.25+x*.18,-1.8,1.46),Te(28.25+x*.41,-1.69,1.87+.17*a()),.91);a=Ke(3685289768);for(const x of[19.13,23.93,24.33]){const M=Te(x,-1.4,1.43+a()*.35);dt(n,Te(x+.09,-1.39,.67),M,.038,.023);for(let w=0;w<23;w++)h(M,w*2.4,.3+a()*.25,.078,.26+a()*.48,.14+w*.04,.735,8)}a=Ke(687629809);const f=Te(7.5,-2.03,2.36);dt(r,Te(7.26,-1.85,1.37),f,.165,.121,9);for(let x=0;x<17;x++){const M=x*2.4,w=f.clone().add(Qo(M,.48,.71-x*.056));dt(n,f,w,.026,.015);for(let g=-8;g<=8;g++)h(w,M+g*.123,.69-.003*g*g,.047,.75-x*.044,.25+a()*.31,.33+a()*.29,4)}a=Ke(2770714907);for(let x=6.57;x<8.82;x+=.31)l(Te(x,-1.3,1.38),x,.19,.24,.81);a=Ke(724199201);const c=Te(11.84,-1.65,1.31);dt(r,Te(11.82,-1.54,.684),c,.14,.109,9);for(let x=0;x<19;x++){const M=x*2.4,w=.63+.15*a(),g=.95-.032*x;let k=c;for(let S=1;S<=20;S++){const z=S/20,A=c.clone().add(Qo(M,w*z,g*z-.38*z*z));if(dt(n,k,A,.009,.007,3),S>=3)for(const m of[-1,1])h(A,M+m*1.12,.176*Math.sin(z*2.99),.011,.088,.045,.24);k=A}}a=Ke(1164211280);for(const x of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])l(Te(x,-1.53,.68),x,(x<14?1.51:.91)+.39*a(),.35,x<13?.81:.91);a=Ke(3090);for(const x of[12.03,12.57,13.07,13.62,14.07])l(Te(x,-1.43,.68),x,1.39+a()*.38,.29);a=Ke(1925033327);const v=Te(13.43,2.26,2.57);i(Te(13.75,2.33,0),v,[Te(13.04,2.37,3.15),Te(13.79,2.13,2.96),Te(13.39,1.76,3.34)]);const u=Be({key:"W1-garden",translucency:!0,surface:`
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
}`});u.side=d0;const d=new Ue(s.build(),u);d.name="W1-garden",d.castShadow=d.receiveShadow=!0,t.add(d);for(const[x,M,w]of[["W1-bark",n,e.bark],["W1-palmBark",r,e.palmBark]]){const g=new Ue(M.build(),w);g.name=x,g.castShadow=g.receiveShadow=!0,t.add(g)}return t.userData.dispose=()=>{t.removeFromParent();for(const x of t.children)x instanceof Ue&&x.geometry.dispose();u.dispose()},t}const ms=wt(jt(0,0),[22.77,45.73]),eo=(e,o=0)=>X(ms,e,-o);function q0(e,o){const[t,a]=Ze(ms,e,o);return[t,-a]}const I0=e=>.85-.04*$o((e-2)/42,0,1),P0=[1.35,2.8],zo=P0[0]-.38,gs=e=>{const o=$o((1.56-e)/.56,0,1);return P0[0]-(P0[0]-zo)*o*o},Cn=(e,o)=>ht(e)-.39*$o((o-1)/4.3,0,1);function Vr(e,o){const[t,a]=q0(e,o);if(!(t<-2||t>53||a<-2.4||a>10.5)){if(t>44){const[s,n]=Cs(e,o);if(s>=gs(n)&&s<=P0[1]&&n>=1&&n<=5.3)return Cn(s,n);if(s<=0&&Math.abs(n)<=1)return I0(t)}if(a<=1.85||p0(e,o)[0]<=2&&t<2)return I0(t)}}function Ur(e,o){const[t,a]=q0(e,o);if(t<-1.45||t>53||a<-1.83||a>10.5)return!1;if(t<47.75&&a<1.72)return!0;if(t<2){const[r,h]=p0(e,o);return r<2.35&&Math.abs(h)<.77}if(t<44)return!1;const[s,n]=Cs(e,o);return s<=.05&&Math.abs(n)<.76||s>gs(n)+.2&&s<P0[1]-.2&&n>.65&&n<5.05}const y0=.5,B0=h0.steps.end+.65;function $r(e,o){const t=[],a=([R,ae],$)=>[R,$,ae],s=(R,ae,$)=>a(X(e,R,ae),$),n=(R,ae,$)=>a(X(o,R,ae),$),r=h0.steps.width/2,h=h0.steps.risers[0],p=h0.steps.end,l=vo.planter.ring,i=a(l[5],0),f=a(l[4],0),c=a(l[3],0),v=s(h,-r,0),u=s(p,-r,y0),d=s(B0,-r,y0),x=s(B0,r,y0),M=n(Qe.end,Qe.across[1],y0),w=n(Qe.end,1.05,y0),g=[-139.4,y0,99.8],k=[-141.1,0,99.8],S=s(B0+1.6,-r,0),z=(R,ae,$,Q)=>t.push([R,ae,$],[R,$,Q]);z(v,u,g,i),t.push([i,g,f],[f,g,c]),t.push([c,g,w]),z(u,d,k,g),t.push([d,S,k],[k,w,g]);const A=a(g0(St,-1),ht(St)),m=34.18,P=a(g0(m,-1),ht(m)),E=a(g0(m,-1.45),0);t.push([k,A,w],[k,E,A],[A,E,P]),z(c,w,M,n(.62,Qe.across[1],0));const W=s(p,r,y0),N=s(B0,1.6,0);z(u,W,x,d),z(d,x,s(B0+1.6,r,0),S),z(W,x,N,s(h,r,0)),t.push([x,N,s(B0+1.6,r,0)]);const F=t.map(([R,ae,$])=>{const Q=ae[0]-R[0],I=ae[2]-R[2],U=$[0]-R[0],Z=$[2]-R[2],ge=Q*Z-I*U,Ae=ae[1]-R[1],De=$[1]-R[1],We=(I*De-Ae*Z)/ge,tt=(Ae*U-Q*De)/ge,at=Math.hypot(We,1,tt),pt=[We/at,1/at,tt/at];return{a:R,b:ae,c:$,dx:Q,dz:I,ex:U,ez:Z,det:ge,normal:pt}});return{height(R,ae){if(!(R<-146||R>-135||ae<87||ae>102))for(const{a:$,b:Q,c:I,dx:U,dz:Z,ex:ge,ez:Ae,det:De}of F){const We=((R-$[0])*Ae-(ae-$[2])*ge)/De,tt=((ae-$[2])*U-(R-$[0])*Z)/De;if(We>=-1e-8&&tt>=-1e-8&&We+tt<=1+1e-8)return(1-We-tt)*$[1]+We*Q[1]+tt*I[1]}},draw(R){for(const{a:ae,b:$,c:Q,det:I,normal:U}of F){const Z=ge=>R.vertex(ge,U,ge[0],ge[2]);R.tri(Z(ae),Z(I<0?$:Q),Z(I<0?Q:$))}}}}const Us=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],Br=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],Hr=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],Or=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],Gn=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],Yr=Br;function en(e){const[o,t,a,s]=_1(e);return(n,r,h=0)=>{if(n<o-h||n>a+h||r<t-h||r>s+h)return!1;if(M0(n,r,e))return!0;if(h>0){for(let p=0,l=e.length-1;p<e.length;l=p++)if(zn(n,r,...e[l],...e[p])<h)return!0}return!1}}function qn(e){const o=e.water,t=zs.area(o.map(([s,n])=>new zt(s,n)));if(!Number.isFinite(t)||!t||o.some(([s,n],r)=>{const[h,p]=o[(r+1)%o.length],[l,i]=o[(r+2)%o.length];return h===s&&p===n||l===s&&i===n}))throw Error("Invalid water outline: "+e.id);const a=t<0?[...o].reverse():o;return{...e,water:a,wet:en(a),apron:en(e.deck)}}const Gs=qn({id:"north",centre:[-176.66,20.09],water:Yr,deck:Hr,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),qs=qn({id:"middle",centre:[-128.57,91.95],water:Or,deck:Gn,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),Xr=Gs.wet,Kr=qs.wet;function ca(e,o){return Gs.apron(e,o)||qs.apron(e,o)}function In(e){function o(a,s){e.beginPath();for(const[n,r]of a)e.lineTo(n,r);e.closePath(),e.fillStyle=s,e.fill()}function t(a,s){e.strokeStyle=s,e.lineWidth=a,e.stroke()}return{draw:o,edge:t}}function Zr(e,{deck:o,water:t}){e.save();const{draw:a,edge:s}=In(e);a(o,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),a(t,"#ffff00"),s(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let n=0;n<8;n++)s(.72+n*.03,"#00000e");e.restore()}let $s;const Rn=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function _n(){if($s)return $s;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const t=1024/24,{draw:a,edge:s}=In(o);for(const[r,h,p,l]of[[0,-189,8,Gs],[1024,-141,80,qs]]){if(o.save(),o.beginPath(),o.rect(r,0,1024,1024),o.clip(),o.setTransform(t,0,0,t,r-h*t,-p*t),o.lineJoin="round",!r){const i=_a.surfaces.find(f=>f.id==="north-pool-lawn");a(i.outline,"#004000");for(const f of _a.surfaces)if(f.finish==="crazy-paving"){f.outline&&a(f.outline,"#400000");for(const c of f.lines??[]){o.beginPath();for(const[v,u]of c)o.lineTo(v,u);s(f.width,"#400000")}}}Zr(o,l),o.restore()}const n=new Ps(e);return n.flipY=!1,n.generateMipmaps=!1,n.minFilter=Vo,$s=n,n}const[Bs,tn]=i0.gateway.points,_o=wt(i0.lane.from,[i0.lane.to[0]-i0.lane.from[0],i0.lane.to[1]-i0.lane.from[1]]),jo=wt(Bs,[tn[0]-Bs[0],tn[1]-Bs[1]]),Wn=-Ze(jo,_o.ox,_o.oz)[1]/(jo.cx*_o.ax+jo.cz*_o.az),Pt=wt(X(_o,Wn,0),[jo.cx,jo.cz]),kt=wt(o0.foot,[o0.toward[0]-o0.foot[0],o0.toward[1]-o0.foot[1]]),$e=.6,Lt=o0.end,F0=o0.risers,{foot:Hs,toward:on}=h0.steps,Ho=wt(Hs,[on[0]-Hs[0],on[1]-Hs[1]]),e0=wt(No.axis.origin,No.axis.along),Ga={id:"elena-south",name:"Calle Elena (south)",pts:[No.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},Kt=wt(Qe.foot,[Qe.toward[0]-Qe.foot[0],Qe.toward[1]-Qe.foot[1]]),Ln=$r(Ho,Kt),qa=15.8,ko=[-154.45,99.4],ws=X(Kt,qa,0),mt=wt(ko,[ws[0]-ko[0],ws[1]-ko[1]]),Ht=Math.hypot(ws[0]-ko[0],ws[1]-ko[1]),Fn={id:"eva-west",name:"Calle Eva",pts:[Ga.pts[3],Qe.foot,X(Kt,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},jn={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],ko],hw:.85,front:2.3,walk:[0,99],kind:2},c0=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[i0.lane.from,i0.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},Ga,jn,Fn],xe=wt(Rt.frame.origin,Rt.frame.along),$t=Rt.frame.length,Ee=Rt.frame.halfWidth,we=Rt.level.rise,k0=we+2.65,m0=.087,Uo=.94,ao=.94,Po=Rt.doors.map(e=>{const o=Math.max(e.along,Rt.level.rampLength+ao+.26+e.width/2),t=e.width/2+.26+ao/2;return{...e,along:o,bays:[o-t,o+t]}});function la(e,o,t=0){return Math.abs(o)<=Ee+Uo-t&&Po.some(a=>a.side*o>0&&a.bays.some(s=>Math.abs(s-e)<ao/2-t))}const Jo=U0.points.map(([e,o])=>Ze(xe,e,o)),gt={a0:$t,a1:(Jo[0][0]+Jo[1][0])/2,hw:Math.abs(Jo[0][1]-Jo[1][1])/2},Qr={a0:-1.6},Tt={a0:gt.a1,a1:gt.a1+5,hw:1.7,path:.95},yt=wt([-170.75,68.45],[.3,.954]),Jt=1.15,Wt=7.4,ct=1.45,r0=$e+2.85,ha=[-176.66,20.09],fa=[-128.57,91.95],Jr=-.16,Fe={x0:-185,x1:-168.3,z0:10.6,z1:29.4},_t=[{id:"walk-apron",f:xe,a0:Qr.a0,a1:.02,c0:-Ee,c1:Ee,kind:1,y:0},{id:"walkway",f:xe,a0:0,a1:$t,c0:-Ee,c1:Ee,kind:2,y:we},{id:"walk-court",f:xe,a0:gt.a0,a1:gt.a1,c0:-gt.hw,c1:gt.hw,kind:2,y:we},{id:"miguel",f:yt,a0:0,a1:Wt,c0:-ct,c1:ct,kind:2,y:$e},{id:"junction",f:wt([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:xe,a0:Tt.a0,a1:Tt.a1-.5,c0:-.95,c1:Tt.path,kind:1,y:we},{id:"miguel-return",f:mt,a0:-.25,a1:Ht,c0:-1.27,c1:1.27,kind:2,y:$e}];function ei(e,o){if(e<0)return 0;const{rampAcross:t,rampLength:a,risers:s}=Rt.level;return o>t[0]?Math.min(1,e/a)*we:we*s.filter(n=>e>=n).length/s.length}function ti(e,o){return e<0?0:e>=Qe.end?.5+($e-.5)*Math.min(1,(e-Qe.end)/(qa-Qe.end)):o>=Qe.across[0]&&o<=Qe.across[1]?.5*Qe.risers.filter(t=>e>=t).length/Qe.risers.length:.5*e/Qe.end}function Nn(e,o){const t=B1(e,o);if(t!==void 0)return t;const a=N1(e,o);if(a!==void 0)return a;const s=K1(e,o);if(s!==void 0)return s;const n=Vr(e,o);if(n!==void 0)return n;const[r,h]=Ze(xe,e,o);if(r>=0&&r<=$t&&Math.abs(h)<=Ee)return ei(r,h);if(la(r,h))return we+m0;if(r>$t&&r<=gt.a1&&Math.abs(h)<=gt.hw||r>gt.a1&&r<=Tt.a1+.3&&Math.abs(h)<=Tt.hw+.3)return we;const[p,l]=Ze(Ho,e,o);if(p>=0&&p<=h0.steps.end&&Math.abs(l)<=h0.steps.width/2)return y0*h0.steps.risers.filter(g=>p>=g).length/h0.steps.count;const i=Ln.height(e,o);if(i!==void 0)return i;const[f,c]=Ze(kt,e,o);if(f>0&&Math.abs(c)<2.2)return f>=Lt?$e:c>=o0.across[0]?$e*F0.filter(g=>f>=g).length/F0.length:$e*f/Lt;const[v,u]=Ze(Kt,e,o);if(v>=0&&v<qa+1.1&&Math.abs(u)<1.1)return ti(v,u);const[d,x]=Ze(mt,e,o);if(d>-.5&&d<=Ht&&Math.abs(x)<1.4)return $e;const[M,w]=Ze(yt,e,o);return M>-1&&M<Wt+1&&Math.abs(w)<2||j0(jn,e,o).d<2?$e:0}function j0(e,o,t){let a={d:1/0,s:0,side:0},s=0;for(let n=0;n+1<e.pts.length;n++){const r=e.pts[n],h=e.pts[n+1],p=h[0]-r[0],l=h[1]-r[1],i=Math.hypot(p,l);let f=((o-r[0])*p+(t-r[1])*l)/(i*i);f=Math.max(0,Math.min(1,f));const c=r[0]+p*f,v=r[1]+l*f,u=Math.hypot(o-c,t-v);u<a.d&&(a={d:u,s:s+f*i,side:Math.sign(p*(t-r[1])-l*(o-r[0]))}),s+=i}return a}function Ut(e,o,t,a=0){const[s,n]=Ze(e.f,o,t);return s>=e.a0-a&&s<=e.a1+a&&n>=e.c0-a&&n<=e.c1+a}function bt(e,o,t,a,s){return[X(e,o,a),X(e,t,a),X(e,t,s),X(e,o,s)]}function oi(e,o){const t=[];for(let a=0;a+1<e.pts.length;a++){const s=e.pts[a],n=e.pts[a+1],r=n[0]-s[0],h=n[1]-s[1],p=Math.hypot(r,h),l=r/p,i=h/p,f=-i*o,c=l*o,v=.02;if(t.push([[s[0]-l*v+f,s[1]-i*v+c],[n[0]+l*v+f,n[1]+i*v+c],[n[0]+l*v-f,n[1]+i*v-c],[s[0]-l*v-f,s[1]-i*v-c]]),a>0){const u=[];for(let d=0;d<16;d++){const x=d/16*Math.PI*2;u.push([s[0]+Math.cos(x)*o,s[1]+Math.sin(x)*o])}t.push(u)}}return t}function s0(e,o,t,a){const s=o.map(([n,r,h])=>[n,a??r-t,h]);if(s.some((n,r)=>!(n[1]<o[r][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(s[3],s[2],s[1],s[0]);for(let n=0;n<4;n++){const r=(n+1)%4;e.quad(s[n],s[r],o[r],o[n])}}function xs(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const t=o.length-1;for(let f=1;f<=t;f++){const c=o[f-1],v=o[f];for(let u=0;u<4;u++){const d=(u+1)%4;e.quad(c[u],c[d],v[d],v[u])}}const[a,s,n,r]=o[0];e.quad(r,n,s,a);const[h,p,l,i]=o[t];e.quad(h,p,l,i)}function sn(e,o){xs(e,o.map(({left:t,right:a,base:s,top:n})=>{if(!(n>s)||t[0]===a[0]&&t[1]===a[1])throw Error("Wall needs positive height and width");return[[t[0],s,t[1]],[t[0],n,t[1]],[a[0],n,a[1]],[a[0],s,a[1]]]}))}function ua(e,o,t,a,s,n=[]){if(!(a>t))throw Error("Wall needs positive thickness");const r=[s,...n].map((f,c)=>{const v=f[0],u=f.at(-1);u&&v[0]===u[0]&&v[1]===u[1]&&(f=f.slice(0,-1));const d=hs(f);if(!d)throw Error("Empty wall contour");return d>0==(c===0)?f:[...f].reverse()}),h=([f,c],v)=>{const[u,d]=X(o,f,v);return[u,c,d]},p=r.map(f=>f.map(([c,v])=>new zt(c,v))),l=zs.triangulateShape(p[0],p.slice(1)),i=r.flat();for(const f of[-1,1]){const c=e.vertexCount,v=[o.cx*f,0,o.cz*f];for(const u of i)e.vertex(h(u,f<0?t:a),v,...u);for(const[u,d,x]of l)f>0?e.tri(c+u,c+d,c+x):e.tri(c+u,c+x,c+d)}for(const f of r)f.forEach((c,v)=>{const u=f[(v+1)%f.length];e.quad(h(c,t),h(u,t),h(u,a),h(c,a))})}const si=()=>Be({key:"eva-mat",surface:`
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
}`}),ai=()=>Be({key:"eva-cover",surface:`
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
}`});function Vn(e,o,t){const a=Ke(2708),s=e(Be({key:"eva-leaf",params:{side:d0},translucency:!0,surface:`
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
}`})),n=e(o.bark),r=new Y(0,1,0),h=m=>m.toArray();function p(m,P,E,W=E*.65){W=Math.max(W,.0035);const N=P.clone().sub(m).normalize(),F=N.clone().cross(Math.abs(N.y)>.96?new Y(1,0,0):r).normalize(),R=N.clone().cross(F),ae=E>.036?8:3;let $=m.clone().addScaledVector(F,E),Q=P.clone().addScaledVector(F,W);for(let I=1;I<=ae;I++){const U=Math.PI*2*I/ae,Z=F.clone().multiplyScalar(Math.cos(U)).addScaledVector(R,Math.sin(U)),ge=m.clone().addScaledVector(Z,E),Ae=P.clone().addScaledVector(Z,W);n.quad(h($),h(ge),h(Ae),h(Q)),E>.024&&(n.quad(h(m),h(ge),h(ge),h($)),n.quad(h(P),h(Q),h(Q),h(Ae))),$=ge,Q=Ae}}function l(m,P,E,W,N,F=0,R=a,ae=1){if(E<.001)return;const $=Math.cos(P),Q=Math.sin(P),I=m.clone().add(new Y($*E,W,Q*E*ae)),U=m.clone().lerp(I,.49);U.y+=E*.21,s.seed=F+R();for(const Z of[-1,1]){const ge=U.clone().add(new Y(Q*N*Z,-N*.38,-$*N*Z*ae)),Ae=m.clone().lerp(I,.81).add(new Y(Q*N*Z*.66,E*.08,-$*N*Z*ae*.66));s.quadUV(h(m),h(ge),h(Ae),h(I),[.5,0],[.5+Z*.5,.48],[.5+Z*.33,.81],[.5,1])}}function i(m,P,E,W=0,N=1){const F=a()*6;for(let R=0;R<E;R++){const ae=P*(.51+.6*a());l(m,F+R*2.4,ae,ae*(a()*1.9-.96),ae*(W?.43:.24),W,a,N)}}function f(m,P,E,W,N=0){const F=n.idx.length,R=s.idx.length;for(let ae=0;ae<W*(.55+t*.45);ae++){const $=ae*2.4,Q=E*Math.sqrt(a()),I=m.clone().add(new Y(Math.cos($)*Q,P*(.5+a()*.51),Math.sin($)*Q));p(m,I,.009,.003);for(let U=1;U<=3;U++)i(m.clone().lerp(I,U/3),.089+E*.13,6);N&&a()<.23&&i(I,.048,7,N)}m.x>zo-E-.12&&m.x<P0[1]+E+.12&&m.z>1&&(n.idx.length=F,s.idx.length=R)}for(const[m,P]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let E=m;E<P;E+=.14)f(new Y(E,ht(E)+.05,1.31),.35+a()*.059,.137,9);for(let E=m+.51;E<P;E+=1.26+a()*.75)f(new Y(E,ht(E)+.05,2.1+a()*.49),.4+a()*.48,.31,18,1)}for(const[m,P]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let E=m;E<P;E+=.26)f(new Y(E,m>32?.66:ht(m)+.26,m>32?-2.067:-1.26),.46+a()*.36,.17,14,a()<.5?2:1);function c(m,P,E,W,N){const F=m.clone().add(new Y(Math.cos(P)*E,E*(.31+a()),Math.sin(P)*E));if(m.x<22?(W===3&&(F.y+=.76*E),F.z=Math.max(-1.24,Math.min(F.y<2.98?-.99:.72,F.z))):F.z=Math.max(-3.19,Math.min(-2.28,F.z)),N>.035){const R=m.clone().lerp(F,.43);R.y-=.09*E,R.x+=.11*E*Math.sin(P),p(m,R,N,N*.83),p(R,F,N*.83,N*.64)}else p(m,F,N,N*.64);if(W)for(let R=0;R<3;R++)c(F,P+R*2.1+a(),E*.66,W-1,N*.56);else{const R=m.x<22?.315:.263;for(let ae=0;ae<4;ae++)i(m.clone().lerp(F,.25*(ae+1)),R,9)}}const v=new Y(31.47,.82,-3.05),u=e(o.pot);for(let m=0;m<20;m++){const P=(E,W,N)=>[v.x+Math.cos(E*Math.PI/10)*W,N,v.z+Math.sin(E*Math.PI/10)*W];u.quad(P(m,.18,.82),P(m,.265,1.24),P(m+1,.265,1.24),P(m+1,.18,.82)),u.quad(P(m,.27,1.19),P(m,.27,1.26),P(m+1,.27,1.26),P(m+1,.27,1.19)),e(o.soil).quad(P(m,0,1.24),P(m+1,.27,1.24),P(m+1,.27,1.24),P(m,.27,1.24))}const d=new Y(31.31,2.14,-2.91);p(v,d,.042);for(let m=0;m<8;m++)c(d,m*2.4,.23+.03*m,1,.018);f(new Y(31.47,1.21,-3.05),.32,.21,14);const x=new Y(17.34,.87,-1.31),M=new Y(17.04,2.73,-1.03),w=new Y(17.37,1.63,-1.26),g=[[x,.135],[x.clone().lerp(w,.68),.111],[w,.11],[w.clone().lerp(M,.22),.099],[M,.078]];for(let m=0;m<12;m++){let P=function(E,W){const[N,F]=g[E],R=W*Math.PI/6;return h(N.clone().add(new Y(Math.cos(R)*F,0,Math.sin(R)*F)))};for(let E=1;E<g.length;E++)n.quad(P(E-1,m),P(E,m),P(E,m+1),P(E-1,m+1));n.quad(h(M),P(4,m+1),P(4,m+1),P(4,m))}for(const m of[-1,1]){const P=w.clone().lerp(M,m<0?.39:.68),E=P.clone().add(new Y(m*.24,.32,.055)),W=E.clone().add(new Y(m*.46,.43,.19));p(P,E,.069,.054),p(E,W,.057,.039),c(W,m<0?2.7:.31,.58,2,.039)}for(let m=0;m<12;m++)c(M,m*2.4,.32+a()*.2,2,.028);for(let m=0;m<6;m++)c(M,m*1.04,.73+a()*.36,3,.081);for(let m=0;m<5;m++){const P=new Y(8.97+a()*.77,.83,-2.98+a()*.5),E=P.clone().add(new Y(a()*.48-.24,1.1+a(),a()*.54-.27));p(P,E,.094,.063);for(let W=0;W<9;W++){const N=.5+m*.82+W*Math.PI+.24*a(),F=E.clone().add(new Y(Math.cos(N)*a()*.83,.32+a()*.76,Math.sin(N)*a()*.87));p(E,F,.03,.015);const R=.29+a()*.73,ae=.53+a()*.91,$=.213+a()*.14;s.seed=.18+a()*.77;const Q=Math.cos(N),I=Math.sin(N);for(const U of[-1,1]){let Z=F,ge=F.clone().add(new Y(I*.005*U,0,-Q*.005*U));for(let Ae=1;Ae<=9;Ae++){const De=Ae/9,We=$*Math.pow(Math.sin(Math.PI*De),.56),tt=.24*Math.sin(De*Math.PI),at=F.clone().add(new Y(Q*R*De,ae*De+tt,I*R*De)),pt=at.clone().add(new Y(I*We*U,-We*(.35+.27*Math.sin(De*11+m)),-Q*We*U)),nt=(Ae-1)/9;if(Ae===1||Ae===9||(W+3*m+Ae*2+U)%13!==0)s.quadUV(h(Z),h(at),h(pt),h(ge),[.5,nt],[.5,De],[.5+.5*U,De],[.5+.5*U,nt]);else{const Xe=ge.clone().lerp(pt,.8);s.quadUV(h(Z),h(at),h(Xe),h(ge),[.5,nt],[.5,De],[.5+.5*U,De],[.5+.5*U,nt])}Z=at,ge=pt}}}}const k=Ke(2706);function S(m){let P=m;const E=3+Math.floor(k()*5);for(let W=0;W<E;W++){const N=P.clone().add(new Y(k()*.13-.065,-.108,-.027));p(P,N,.008,.006);for(let F=0;F<6;F++){const R=.086+k()*.105;l(N,F*2.4+W,R,R*(k()-.72),R*.32,0,k)}P=N}}function z(m,P,E,W,N=1){const F=(ae,$,Q,I=0)=>i(ae,$,Q,I,N),R=m.clone().lerp(P,.68);m.x>33&&R.set(34.25,2.98,-2.12),R.x-=.16,p(m,R,.032),p(R,P,.024);for(let ae=0;ae<6;ae++){const $=.28+.12*ae,Q=m.clone().lerp(R,$),I=ae%2?1:-1,U=Q.clone().add(new Y((.09+a()*.21)*I,.21+a()*.19,(m.z>0?-.06:.06)*N));for(let Z=1;Z<=3;Z++){const ge=Q.clone().lerp(U,Z/4),Ae=ge.clone().add(new Y(I*(.06+.17*a()),a()*.29-.095,(m.z>0?-1:1)*.085*N));p(ge,Ae,.005,.002),F(Ae,.165,6),W&&ae>2&&a()<.42&&F(Ae,.065,6,W)}p(Q,U,.009),F(U,.177,9),F(Q,.126,6)}for(const ae of[-1,1]){let $=P;for(let Q=1;Q<=12;Q++){const I=P.clone().addScaledVector(E,Q*ae/12);I.y+=.13*Math.sin(Q*.75)+.16*Math.sin(Q*.49+m.x)-.095*a(),p($,I,.014),I.z>3&&I.x>7.45&&I.x<14.2&&Q%2===0&&S(I);for(let U=0;U<6;U++){const Z=I.clone().add(new Y(a()*.38-.19,a()*.66-.36,(a()*.36-.18)*N));p(I,Z,.004),F(Z,.194,8),F(I.clone().lerp(Z,.49),.154,5),W&&a()<.71&&F(Z,.099,9,W)}$=I}}}for(const[m,P,E]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])z(new Y(m,ht(m),P),new Y(m,ht(m)+2.06,P-.04),new Y(m===16.63?1.34:m===22?1.02:1.81,0,0),E);z(new Y(27.6,.94,.94),new Y(27.6,2.78,.935),new Y(.78,0,0),1,.165),z(new Y(28.87,.86,-1.22),new Y(28.68,3.68,-1.19),new Y(1.49,0,0),1),z(new Y(33.73,.66,-2.05),new Y(34.33,3.38,-.89),new Y(0,0,1.32),1),z(new Y(11.27,.77,-5.43),new Y(11.24,2.67,-4.58),new Y(0,0,1.68),1),z(new Y(24.05,.63,1.69),new Y(24.09,2.74,2.16),new Y(0,0,.94),1);for(let m=32.2;m<34.1;m+=.13){const P=new Y(m,.68,-2.03);for(let E=0;E<13;E++)l(P,E*2.4,.18+a()*.21,.08+a()*.36,.019)}for(let m=16.58;m<20.63;m+=.3){const P=new Y(m,ht(16.3)+.295,-1.13);for(let E=0;E<9;E++)l(P,E*2.4,.088+a()*.15,.15+a()*.21,.012)}for(const m of[18.52,20.86]){const P=new Y(m,.65,4.1);p(P,P.clone().addScaledVector(r,2.54),.048);for(let E=0;E<10;E++)f(P.clone().addScaledVector(r,.236*E),.36,E>7?.12:.23,13)}const A=new Y(17.86,3.17,3.82);p(new Y(18,.65,3.82),A,.103,.082);for(let m=0;m<14;m++){const P=m*2.4,E=Math.cos(P),W=Math.sin(P);let N=A;for(let F=1;F<=17;F++){const R=F/17,ae=A.clone().add(new Y(E*R*1.43,2.37*R-(1.1+m*.128)*R*R,W*R*1.43));p(N,ae,.013*(1-R*.8));for(const $ of[-1,1])l(ae,P+$*1.24,.38*Math.sin(Math.PI*R)+.04,-.215*R,.032);N=ae}}for(const m of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])f(new Y(m,ht(16.3)+.28,-1.25),.57+a()*.32,.146,18);for(const m of[5.81,7.19,18.76,20.64])for(let P=0;P<5;P++)f(new Y(m,ht(m)+.05,1.47+P*.125),.25+a()*.13,.092,7)}const ni=`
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
`,[ri,es]=Mo,ii=`
  vec2 offsetMP=wp.xz-vec2(${ve(G0.ox)},${ve(G0.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${ve(G0.ax)},${ve(G0.az)})),
               dot(offsetMP,vec2(${ve(G0.cx)},${ve(G0.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${ve(bo.paving.along[0])} && mp.x<${ve(Mo[0].a)} &&
       mp.y>=${ve(bo.paving.across[0])} && mp.y<=${ve(bo.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${Mo.map(({a:e,b:o,l:t,r:a,t:s,s:n})=>`
    if(mp.x>=${ve(e)} && mp.x<${ve(o)}) bounds=mix(vec2(${ve(t)},${ve(s)}),vec2(${ve(a)},${ve(n)}),(mp.x-${ve(e)})/${ve(o-e)});`).join("")}
    bool apron=mp.x>=${ve(Ns.along[0])} && mp.x<${ve(Ns.along[1])} && mp.y<${ve(Ns.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${ve(na.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${ve(es.a)} && mp.x<${ve(es.b)})
        right=mix(${ve(ri.s)},right,smoothstep(${ve(es.a)},${ve(es.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${ve(na.columns)}*pitch/(right-bounds.x),mp.x-${ve(Mo[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,ci=new Ft(xe.ox,xe.oz,xe.ax,xe.az),Un=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function an(e=new Ce(1,1,1),o="stucco"){return Be({key:o,uniforms:{uTint:{value:e},uWalkF:{value:ci},uStains:Ie.uStains},surface:Un+`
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
}`})}function li(){const{risers:e,stepAcross:o}=Rt.level;return Be({key:"painted",surface:Un+`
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
  vec2 axis = vec2(${ve(xe.ax)},${ve(xe.az)});
  vec2 rel = wp.xz - vec2(${ve(xe.ox)},${ve(xe.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  float pitch = ${ve(e[1]-e[0])};
  float rise = ${ve(we/e.length)};
  float indexStep = floor((along - ${ve(e[0])}) / pitch + .5);
  float lip = along - (${ve(e[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${ve(e.length)}
      && across > ${ve(o[0])} && across < ${ve(o[1])}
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
}`})}const $n=`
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
`;function hi(e){return Be({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:_n()}},surface:$n+Pn+F1+`
uniform vec4 uLaneA[${xt.segments}]; uniform vec4 uLaneB[${xt.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${xt.rectangles}]; uniform vec4 uRectB[${xt.rectangles}]; uniform vec4 uRectC[${xt.rectangles}];
uniform vec4 uMatA[${xt.mats}];
${Rn}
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${ve(xe.ox)},${ve(xe.oz)})) < 0.01;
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
    kind=eva.x<${ve(et.ramp.end)} && eva.y>=${ve(et.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${ve(et.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${ve(Bt.miguelInset)};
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
    float pitch = upperEva ? ${ve(et.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${ve(Bt.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${ve(Bt.aggregate)} : 0.115;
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
  ${ni}
  ${ii}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function fi(e="terracotta"){return Be({key:e,surface:$n+`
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
}`})}function ui(){return Be({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function di(){return Be({key:"roof",surface:`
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
}`})}function ts(e=new Ce(.28,.14,.07),o="timber"){return Be({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
    float bottom = ${ve(we+m0)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function da(e,o){return Be({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function pi(){return Be({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function vi(){const e=Be({key:"awning",surface:`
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
}`});return e.side=d0,e}function Os(e="leaves",o=.55){const t=Be({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return t.side=d0,t}function pa(e=new Ce(.2,.15,.11),o="bark"){return Be({key:o,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function mi(){return Be({key:"pot",surface:`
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
}`})}function bs(e=null,o=new Ce(.78,.78,.74),t="ceramic"){return Be({key:t,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function gi(){return Be({key:"coping",surface:`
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
}`})}function wi(){return Be({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function xi(){return Be({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function bi(){return Be({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function yi({centre:e,depths:o,steps:t}){return Be({key:"water",uniforms:{uBasin:{value:new Ft(...e,...o)},uFlight:{value:t?new Ft(...t.start,...t.forward):new Ft},uBend:{value:new Y(...(t==null?void 0:t.bend)??[0,0],t!=null&&t.bend?2:t?1:0)}},physical:!0,surface:`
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
}`})}function Mi(){return Be({key:"pooltile",physical:!0,surface:`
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
}`})}function nn(e=6){return Be({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function Si(){const e=Be({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=d0,e}function co(e,o){return Be({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function ki(){return Be({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${ve(xe.ox)},${ve(xe.oz)});
  vec2 axis = vec2(${ve(xe.ax)},${ve(xe.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${ve(Po.find(e=>e.side>0).bays[1])}
                          : ${ve(Po.find(e=>e.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${ve(Ee+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${ve(we+m0+.019)}) < .002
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
}`})}function zi(){return Be({key:"soilmound",surface:`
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
}`})}function Pi(e,o,t){const a=e.painted,s=e.ironBlack,n=e.timberDark;t(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),t(s,33.15,33.4,.193,.21,1.76,1.8),t(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),t(e.brass,33.24,33.29,.193,.21,1.615,1.65),xs(o(a),Array.from({length:25},(i,f)=>{const c=-5.22+f*.052,v=2.98-.4*(c+4.6)**2;return[[11.72,2.69,c],[11.72,v,c],[11.36,v,c],[11.36,2.69,c]]}));for(let i=0;i<12;i++){const f=-5.074+i*.079;t(n,11.51,11.55,f,f+.075,.805,2.73)}t(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const i of[-5.66,-3.39]){t(a,11.65,11.78,i-.63,i+.63,4,5.92),t(n,11.63,11.66,i-.5,i+.5,4.1,5.72);for(let f=0;f<24;f++)t(n,11.592,11.633,i-.48,i+.48,4.11+f*.066,4.161+f*.066);t(a,11.55,11.79,i-.66,i+.66,5.73,5.85)}function r(i,f,c,v,u,d,x){const M=i-c/2,w=i+c/2,g=(z,A,m,P,E,W,N)=>t(z,A,m,f+(d>0?P:-E),f+(d>0?E:-P),v+W,v+N),k=x==="gate";k||g(e.glass,M,w,0,.035,0,u);for(const z of[M-.06,w])g(a,z,z+.06,-.012,k?.11:.122,-.04,u+.065);if(g(a,M-.09,w+.09,0,.11,u,u+.085),g(e.terracotta,M-.08,w+.08,0,.14,-.04,0),x==="grille"){for(let z=M;z<=w;z+=.106)g(s,z,z+.016,.118,.134,0,u);for(const z of[0,.19,u*.53,u-.18,u-.025])g(s,M,w,.104,.126,z,z+.024);for(const z of[M,w-.032])g(s,z,z+.032,.035,.14,0,u);g(n,i-.024,i+.024,.034,.06,0,u);return}const S=Math.ceil(c/.088);for(let z=0;z<S;z++){const A=M+z*c/S;g(z%5===1?e.timberBench:n,A,A+c/S-.003,.034,.063,.01,u)}for(const z of[M,i-.024,w-.048])g(n,z,z+.048,.06,.081,0,u);if(k){for(const z of[.01,u-.13])g(n,M,w,.064,.085,z,z+.112);g(e.brass,w-.14,w-.084,.064,.108,.89,1.04),g(e.steel,w-.22,w-.085,.106,.135,.96,.985)}else for(let z=.07;z<u-.06;z+=.06)g(n,M+.04,w-.04,.061,.09,z,z+.039)}r(12.43,-1.96,.89,.78,2.1,1,"gate"),r(6.5,3.58,.94,.77,1.92,-1,"gate"),r(19.7,4.54,1.54,.65,2,-1,"gate"),r(25.515,1.14,1,.57,2.1,-1,"gate"),r(29.245,1.92,1.05,.87,2.09,-1,"gate"),r(32.49,.61,.83,.57,2.1,-1,"gate");for(const[i,f,c]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])r(i,f,c,1.58,1.55,1,"grille");for(const[i,f,c]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])r(i,f,c,4.19,1.56,1,"shutter");for(const[i,f]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])r(i,f,1.38,4.05,1.63,-1,"shutter");for(const[i,f,c]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])t(a,i,f,c-.22,c+.108,6.18,6.36),t(a,i,f,c-.16,c+.045,6.36,6.47);t(a,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const i of[11.87,12.91])t(n,i,i+.078,-1.8,-1.38,2.89,2.99);t(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),t(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const i of[29.55,31.97]){const f=i<31;t(a,f?i-.03:32,f?29.68:32.18,-1.9,-1.635,.32,1.15),t(a,f?i:32,f?29.68:i+.17,-1.86,-1.67,1.15,3.2),t(a,i-.03,i+.2,-1.9,-1.64,1.57,1.606)}xs(o(a),Array.from({length:43},(i,f)=>{const c=Math.cos(Math.PI*(1-f/42)),v=30.845+1.155*c,u=3.12-.63*(1-Math.sqrt(1-c*c));return[[v,u,-2.08],[v,3.15,-2.08],[v,3.15,-1.765],[v,u,-1.765]]})),t(e.soil,27.25,27.94,.875,1.035,.82,.961),t(a,27.19,28,.832,.875,.42,.998);for(const i of[27.19,27.94])t(a,i,i+.06,.875,1.035,.42,.998);for(const[i,f]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])t(a,i,f,.947,1.08,.41,.91),t(a,i,f,.932,1.08,.91,.938);t(a,31.41,31.91,-3.501,-3.48,1.04,1.42),t(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),t(s,31.95,32.02,-1.88,-1.21,2.95,3.006),t(s,31.85,32.09,-1.46,-1.2,2.86,2.95),t(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),t(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const i of[31.86,32.056])for(const f of[-1.44,-1.226])t(s,i,i+.02,f,f+.02,2.58,2.89);const h=da(new Ce(.19,.082,.054),"eva-oxide");h.name="oxidised-iron";const p=ai();p.name="cast-lid";const l=o(p);for(let i=0;i<48;i++){let f=function(u,d){const x=29.99+Math.cos(u)*.192;return[x,ht(x)+d,-.63+Math.sin(u)*.192]};const c=i*Math.PI/24,v=(i+1)*Math.PI/24;for(const u of[1,-1]){const d=u>0?.004:-.01,x=[0,u,0],M=l.vertex([29.99,ht(29.99)+d,-.63],x,0,0),w=g=>l.vertex(f(g,d),x,.192*Math.cos(g),.192*Math.sin(g));l.tri(M,w(u>0?v:c),w(u>0?c:v))}l.quad(f(c,-.01),f(c,.004),f(v,.004),f(v,-.01))}for(const[i,f,c]of[[0,9.79,-1.06],[0,zo,1.06],[P0[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let v=i;v<f;v+=.54){const u=Math.min(f,v+.54);t(a,v,u,c-.06,c+.06,.21,ht(v)+.114),t(a,v,u,c-.049,c+.049,ht(v)+.112,ht(v)+.124)}for(const i of[.45,26.08]){const f=ht(i);for(let c=0;c<57;c++)t(h,i-.055,i+.055,-1+c*.035,-.982+c*.035,f-.004,f+.007);for(const c of[i-.066,i+.055])t(h,c,c+.011,-1,1,f-.008,f+.008)}for(const[i,f,c]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const v=ht(i)+(i<4?.075:.007);t(h,i-c/2,i+c/2,f-c*.42,f+c*.42,v-.03,v),t(h,i-c*.46,i+c*.46,f-c*.38,f+c*.38,v,v+.004);for(let u=-5;u<=5;u++){const d=i+u*c*.075;t(h,d-.004,d+.004,f-c*.34,f+c*.34,v+.004,v+.006)}}for(const[i,f]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const c=ht(i),v=i===1.8?2.83:.61;if(t(e.ironGreen,i-.065,i+.065,f-.065,f+.065,c,c+v),t(e.lanternPane,i-.11,i+.11,f-.11,f+.11,c+v-.16,c+v+.042),t(s,i-.133,i+.133,f-.133,f+.133,c+v+.04,c+v+.086),v>1){for(let u=0;u<9;u++){const d=.18-.017*u;t(s,i-d,i+d,f-d,f+d,c+v+.086+u*.02,c+v+.106+u*.02)}t(e.steel,i-.16,i+.16,f-.02,f+.086,c+2.28,c+2.39)}}}const Bn=()=>Be({key:"eva-pressed-clay",surface:L1+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${ve(et.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${ve(et.face.porch)};
  bool tread=face==${ve(et.face.tread)};
  float approach=smoothstep(${ve(et.blendStart)},${ve(et.end)},uv.x);
  float pitch=(porch||tread)?${ve(et.porch.pitch)}:${ve(et.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${ve(et.porch.halfJoint)}:mix(${ve(et.clay.halfJoint)},${ve(et.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${ve(et.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),Hn=()=>Be({key:"eva-lime",surface:`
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
}`}),On=()=>Be({key:"eva-earth",surface:`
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
}`});function Ai(e,o=1,t=!0){const a=new Zt;a.name="W2",a.position.set(At.ox,0,At.oz),a.rotation.y=Math.atan2(-At.az,At.ax);const s=Bn(),n=Hn(),r=On(),h=new Map;function p(A){return h.has(A)||h.set(A,new je),h.get(A)}function l(A,m,P,E,W,N,F){p(A).box(m,N,E,P,F,W)}function i(A,m,P,E,W,N=0,F=!1){const R=[m,...Io.filter($=>$>m&&$<P),P];function ae($,Q){return[$,ht($)+N,Q+(F?Ot($):0)]}for(let $=1;$<R.length;$++){const Q=R[$-1],I=R[$];p(A).quadUV(ae(Q,E),ae(Q,W),ae(I,W),ae(I,E),[Q,E],[Q,W],[I,W],[I,E])}}let f=0;for(const A of et.drains)i(s,f,A-et.drainHalfWidth,-1,1),i(e.ironBlack,A-et.drainHalfWidth,A+et.drainHalfWidth,-1,1),f=A+et.drainHalfWidth;i(s,f,St,-1,1,0,!0);const c=A=>{const[m,P]=Ze(At,...X(Kt,et.ramp.end,-A));return[m,.5,P]};p(s).quadUV([St,ht(St),Ot(St)-1],[St,ht(St),Ot(St)+1],c(1.05),c(-1.05),[St,-1],[St,1],[St+et.gate-et.ramp.end,1.05],[St+et.gate-et.ramp.end,-1.05]),i(e.lawn,0,9.9,-6,-1,.07);for(const[A,m,P]of[[0,zo,3.6],[P0[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])i(r,A,m,1,P,.06);for(const[A,m,P]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){i(s,A,m,1,P);for(const E of[A-.11,m])l(n,E,E+.11,1.1,P,.25,ht(E)+.115)}i(s,20.78,23.61,-1.5,-1),i(s,11.45,16.3,-1.82,-1),i(s,9.9,11.45,-5.15,-1),l(n,9.79,9.9,-6,-1,.26,ht(9.9)+.12),i(r,9.9,11.45,-6,-5.15,.06),l(n,9.9,11.45,-5.25,-5.15,.26,.918),i(s,24.24,29.5,1,1.24),l(n,24.32,28.55,1.21,3.24,.3,.67);function v(A,m,P,E,W=2){l(n,A,m,P,E,0,ht((A+m)/2)+W)}v(2.9,3.12,3.6,10.1);for(const A of[6.5,10.84,15.19])v(A,A+.19,3.71,10.4,1.86);v(2.9,6.025,3.49,3.71),v(6.975,15.19,3.49,3.71),v(15.19,15.41,3.6,4.72),v(15.19,18.9,4.51,4.73),v(20.5,24.25,4.51,4.73),l(e.timber,6.025,6.975,3.58,3.67,.73,2.69),l(e.timber,18.9,20.5,4.54,4.65,.6,2.68),v(11.66,11.86,-6.35,-1.801,5.7),v(11.45,11.69,-6.2,-5.075),v(11.45,11.69,-4.125,-1.78),l(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),v(11.69,11.92,-3.52,-1.8,5.68),v(12.94,16.3,-3.52,-1.8,5.68),l(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),l(n,11.92,12.94,-3.52,-1.8,2.91,6.45),l(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),v(16.3,20.78,-3.51,-1.5,5.65),v(23.61,29.54,-3.51,-1.49,5.72),l(n,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[A,m]of[[16.3,20.78],[23.61,29.54]]){l(e.painted,A,m,-1.5,-1,0,ht(A)+.29);const E=ht(A)+.29;l(r,A+.066,m-.066,-1.5+.01,-1.078,E,E+.022),l(n,A,m,-1.078,-.992,E,E+.067);for(const W of[A,m-.066])l(n,W,W+.066,-1.5,-1.078,E,E+.067)}v(29.54,29.68,-3.51,-1.8,5.77),v(32,34.2,-3.51,-2.27,5.77),l(n,29.68,32,-3.51,-1.8,3.13,6.31);function u(A,m,P,E,W,N,F=et.face.tread){const R=p(e.terracotta),ae=[[A,N,P],[A,N,E],[m,N,E],[m,N,P]],$=ae.map(([I,,U])=>[I,W,U]);R.quad($[3],$[2],$[1],$[0]);for(let I=0;I<4;I++){const U=(I+1)%4;R.quad($[I],$[U],ae[U],ae[I])}const Q=p(s);Q.seed=F,Q.quadUV([A,N,P],[A,N,E],[m,N,E],[m,N,P],[A,P],[A,E],[m,E],[m,P]),Q.seed=et.face.lane}u(29.68,32,-3.51,-1.8,.3,.82,et.face.porch),l(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),l(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),u(29.68,30.82,-1.57,-1.235,.68,.696),u(29.68,30.82,-1.8,-1.56,.804,.82);const d=(A,m)=>[A,ht(A)+m,Ot(A)-1],x=(A,m)=>[[30.82,m,-1.8],d(30.82,A),d(32,A),[32,m,-1.8]];s0(p(e.painted),x(0,.805),0,.32);const M=si();M.name="porch-mat",s0(p(M),x(.015,.82),.015);for(const[A,m,P]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const E=(N,F)=>[N,ht(N),F],W=N=>Ot(N)-1;p(s).quadUV(E(A,P),E(A,W(A)),E(m,W(m)),E(m,P),[A,P-Ot(A)],[A,-1],[m,-1],[m,P-Ot(m)])}function w(A,m,P,E,W,N){const F=(R,ae)=>[R,ht(R)+W,ae];s0(p(N),[F(A,E),F(A,Ot(A)-1-P),F(m,Ot(m)-1-P),F(m,E)],0,.25)}const g=34.18,k=(A,m)=>[A,ht(A)+.19,m];w(32.08,g-.08,0,-2.27,.17,n),s0(p(r),[k(32.08,-2.27),k(32.08,Ot(32.08)-1.081),k(g-.08,Ot(g-.08)-1.081),k(g-.08,-2.27)],.02);for(const A of[32,g-.08])w(A,A+.08,0,-2.27,.24,n);const S=(A,m)=>[A,ht(A)+.24,Ot(A)-1-m];s0(p(n),[S(32.08,.081),S(32.08,0),S(g-.08,0),S(g-.08,.081)],.07),w(g,St,0,-1.96,.17,n),v(34.18,St,-2.32,-1.91,2.27);const z=St-32.94;p(n).obox(32.94+z/2,.85,.985,-.1724,z*1.024,1,0,2.78),i(s,29.5,St,1,1.5,0,!0),v(24.24,25.01,1.04,1.23,2.08),v(26.02,28.65,1.04,1.23,2.08),v(24.24,24.44,1.23,3.43,2.08),v(24.24,28.65,3.14,3.43,5.68),l(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),xs(p(e.painted),Array.from({length:31},(A,m)=>{const P=24.82+m*.047,E=2.91-.31*(P-25.5)**2;return[[P,2.66,.98],[P,E,.98],[P,E,1.32],[P,2.66,1.32]]}));for(const A of[24.9,26.02])l(n,A,A+.11,.986,1.31,.32,2.69);for(const[A,m]of[[24.24,24.9],[26.13,28.42]])l(n,A,m,1.006,1.262,2.61,2.716);l(n,24.207,24.47,1.262,3.19,2.61,2.716),v(29.84,32.04,.99,3.43,5.68),l(n,28.65,29.84,1.04,3.42,3.01,6.26),l(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),l(e.painted,28.65,29.84,.93,1.96,.45,.71),l(e.painted,28.65,29.84,1.22,1.96,.71,.87),l(n,28.42,28.65,1.04,3.43,.42,6.26),l(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),l(n,32.04,32.94,.46,3.42,2.7,6.26),l(e.terracotta,32.04,32.94,.43,.66,.4,.57),l(n,31.91,32.04,.46,1.02,.31,6.26),l(n,32.94,33.05,.44,1.03,.31,6.26),u(28.65,29.84,.918,1.23,.71,.725),u(28.65,29.84,1.216,1.96,.87,.885),Pi(e,p,l),t&&Vn(p,e,o);for(const[A,m]of h){const P=new Ue(m.build(),A);P.name=A===s?"W2-clay":A===n?"W2-lime":A===r?"W2-earth":"W2-"+(Object.keys(e).find(E=>e[E]===A)??(A.name||"leaves")),P.castShadow=P.receiveShadow=!0,a.add(P)}return a}function Di(e,o){const t=new Zt;t.name="W2-planting",t.position.set(At.ox,0,At.oz),t.rotation.y=Math.atan2(-At.az,At.ax);const a=new Map;Vn(r=>(a.has(r)||a.set(r,new je),a.get(r)),e,o);const s=new Set(Object.values(e)),n=Array.from(a,([r,h])=>{const p=new Ue(h.build(),r);return p.name="W2-"+(Object.keys(e).find(l=>e[l]===r)??"leaves"),p.castShadow=p.receiveShadow=!0,t.add(p),p});return a.clear(),t.userData.dispose=()=>{t.removeFromParent();for(const r of n)r.geometry.dispose(),s.has(r.material)||r.material.dispose()},t}function Ys(e,o,t,a,s,n=s*.86){const[r,h]=X(o,t,a);return{id:e,x:r,z:h,angle:Math.atan2(o.az,o.ax),along:s,across:n}}const{along:os,across:ss}=Rt.pebbleMat,Yn={id:"B0",lanes:c0,rectangles:_t,mats:[Ys("walkway",xe,(os[0]+os[1])/2,(ss[0]+ss[1])/2,(os[1]-os[0])/2,(ss[1]-ss[0])/2),Ys("inner",mt,4.85,0,.76),Ys("miguel",yt,4.9,0,.8)]};function Xs(e){return{value:new Ft(e.ox,e.oz,e.ax,e.az)}}function Ei(e){const o=zr(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:Xs(Kt),uSouth:Xs(e0),uGateway:Xs(Pt),uDeck:{value:new Ft(Fe.x0,Fe.x1,Fe.z0,Fe.z1)}}}function X0(e,o){const t=e.map(s=>s[0]),a=e.map(s=>s[1]);return{x0:Math.min(...t)-o,x1:Math.max(...t)+o,z0:Math.min(...a)-o,z1:Math.max(...a)+o}}function Xn(e){return X0(e.flatMap(({x0:o,x1:t,z0:a,z1:s})=>[[o,a],[t,s]]),0)}const T0={cervantes:Da(0),west:jt(2,0),eva:g0(0),east:g0(St),south:S0(0,0),alberto:jt(wo,0)},to=[{id:"B0",bounds:Ro,joins:["cervantes","east","south","alberto"],surface:Yn},{id:"E1",bounds:X0([T0.alberto,jt(Ts,0)],6),joins:["alberto"]},{id:"W1",bounds:X0([T0.west,T0.cervantes,jt(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:X0([eo(-2,-2),eo(-2,10.5),eo(53,-2),eo(53,10.5),T0.west,T0.eva],3),joins:["west","eva"]},{id:"W2",bounds:X0([T0.eva,T0.east],4),joins:["eva","east"]},{id:"MP2",bounds:X0(Mo.flatMap(({a:e,b:o,l:t,r:a,t:s,s:n})=>[S0(e,t),S0(e,s),S0(o,a),S0(o,n)]),4),joins:["south"]}],Wo=Xn(to.map(e=>e.bounds)),Ti={x0:-245,x1:-75,z0:-35,z1:135},Kn=Xn([Ti,or,X0([[Wo.x0,Wo.z0],[Wo.x1,Wo.z1]],12)]),Ci=to.flatMap(e=>e.surface?[e.surface]:[]);function Gi(e,o,t){const a=[{id:"W1",build:()=>Nr(o,t)},{id:"W2",build:()=>Di(o,t)}],s=new Set(to.map(r=>r.id));if(s.size!==to.length)throw Error("Duplicate section ID");for(const[r,[h,p]]of Object.entries(T0)){const l=to.filter(i=>i.joins.includes(r));if(l.length!==2||l.some(({bounds:i})=>h<i.x0||h>i.x1||p<i.z0||p>i.z1))throw Error("Unpaired or uncovered join "+r)}const n=a.map(({id:r,build:h})=>{if(!s.delete(r))throw Error("Unknown or duplicate garden "+r);const p=to.find(c=>c.id===r).bounds;let l;function i(){l==null||l.userData.dispose(),l=void 0}function f(c,v,u){const d=Math.hypot(Math.max(0,p.x0-c,c-p.x1),Math.max(0,p.z0-v,v-p.z1));if(!l&&d<=26)l=h(),e.add(l),l.updateWorldMatrix(!0,!0);else if(l&&d>(u?26:32))i();else return!1;return!0}return{update:f,release:i}});return{update(r,h,p=!1){let l=!1;for(const i of n)i.update(r,h,p)&&(l=!0);return l},dispose(){for(const r of n)r.release()}}}function qi(){const e=La.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
float getShadowOrig(`;La.shadowmap_pars_fragment=e.replace("float getShadow(",o)}function Ii(e,o,t,a){const s=a??Wo,n=a??Kn,r=new Y((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);e.target.position.copy(r),e.target.updateMatrixWorld();const h=r.clone().addScaledVector(o,200);e.position.copy(h),e.updateMatrixWorld();const p=e.shadow.camera;p.position.copy(h),p.lookAt(r),p.updateMatrixWorld(!0);const l=p.matrixWorldInverse.copy(p.matrixWorld).invert(),i=a?[a]:to.map(P=>P.bounds);let f=1/0,c=-1/0,v=1/0,u=-1/0;const d=new Y;for(const P of i)for(const E of[P.x0-3,P.x1+3])for(const W of[P.z0-3,P.z1+3])for(const N of[a?-4:-.5,8])d.set(E,N,W).applyMatrix4(l),f=Math.min(f,d.x),c=Math.max(c,d.x),v=Math.min(v,d.y),u=Math.max(u,d.y);let x=1/0,M=-1/0;for(const P of[n.x0,n.x1])for(const E of[n.z0,n.z1])for(const W of[a?-4:-1,14])d.set(P,W,E).applyMatrix4(l),x=Math.min(x,-d.z),M=Math.max(M,-d.z);p.left=f,p.right=c,p.bottom=v,p.top=u,p.near=Math.max(.5,x-5),p.far=M+5,p.updateProjectionMatrix();const w=c-f,g=u-v,k=t/Math.max(w,g),S=Math.min(t,Math.max(256,Math.ceil(w*k/64)*64)),z=Math.min(t,Math.max(256,Math.ceil(g*k/64)*64));e.shadow.mapSize.set(S,z),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const A=p.far-p.near,m=Math.max(w,g)/t;return e.shadow.bias=-.05/A,e.shadow.normalBias=m*2.6,e.shadow.radius=1,Ie.uPcss.value.set(A,m,2*Math.tan(.265*Math.PI/180),14),{range:A,texelM:m}}const rn="villacana-pilot-settings-v2";class cn{constructor(o={}){re(this,"value");re(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem(rn)??"{}")}catch{}this.value={...Oa,...t,...o},this.value.quality in J0||(this.value.quality=Oa.quality)}set(o,t){if(this.value[o]!==t){this.value[o]=t;try{localStorage.setItem(rn,JSON.stringify(this.value))}catch{}for(const a of this.listeners)a(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function Ri(){const{scene:e}=await new i1().loadAsync(k1("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(R0.x,R0.soil-.012,R0.z),e.rotation.y=R0.turn*Math.PI/180,e.traverse(o=>{var s;if(!(o instanceof Ue))return;const t=o.material,a=t.name==="banana-leaf";o.material=Be({key:t.name,params:{side:d0,map:t.map,alphaTest:t.alphaTest},translucency:a,alphaTest:t.alphaTest,uniforms:{uAtlas:{value:t.map},uGlow:{value:t.emissiveMap??t.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(s=t.normalMap)==null||s.dispose(),o.material.addEventListener("dispose",()=>{var n;return(n=t.emissiveMap)==null?void 0:n.dispose()}),t.dispose()}),e}function _i(e,o){const t=Ke(2446),a=o(e.bark),s=o(Be({key:"e1-garden",params:{side:d0},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),n=Ca(t,.65,(c,v,u,d,x)=>dt(a,c,v,u,d,x),(c,v,u,d,x,M,w)=>{const g=new Y(-Math.sin(v),0,Math.cos(v)).multiplyScalar(d*.5),k=c.clone().add(new Y(Math.cos(v)*u,x-M,Math.sin(v)*u)),S=c.clone().lerp(k,.48);S.y+=M*.26,s.seed=w,s.quad(Gt(c),Gt(S.clone().add(g)),Gt(k),Gt(S.sub(g)))}),{pollardedTree:r,floweringShrub:h,lantern:p}=ja.furtherNorthLawn,l=Te(r.s,r.o,Ye+1.78);dt(a,Te(r.s,r.o,Ye),l,.21,.16,9);for(let c=0;c<7;c++){const v=Te(r.s+.48*Math.cos(c*2.4),r.o+.46*Math.sin(c*2.4),Ye+2.25+t()*.44);dt(a,l,v,.11,.064,8),n.shrub(v,c,.42,.21)}n.shrub(Te(h.s,h.o,Ye),h.s,h.height,h.radius,1.2);for(const c of[-1,1])n.climber(Te(104.2+c*.83,-4.35,Ye),Te(104.2+c*.76,-4.38,1.43),Te(104.2+c*1.63,-4.39,1.83),1.25);const i=o(e.ironGreen);dt(i,Te(p.s,p.o,Ye),Te(p.s,p.o,p.height+Ye),.048,.033,10),dt(i,Te(p.s,p.o,p.height+Ye),Te(p.s,p.o,p.height+Ye+.08),.09,.2,8),dt(o(e.ceramicWhite),Te(p.s,p.o,p.height+Ye+.08),Te(p.s,p.o,p.height+Ye+.35),.15,.21,8),dt(i,Te(p.s,p.o,p.height+Ye+.35),Te(p.s,p.o,p.height+Ye+.55),.26,.017,8);const f=o(e.timberGreen);for(const c of ja.candelabraCacti.items){const v=Te(c.s,c.o,.88);dt(a,Te(c.s,c.o,-.36),v,c.trunkRadius,c.trunkRadius*.68,9);for(let u=0;u<22;u++){const d=u*2.4,x=(.12+.32*t())*c.spread,M=c.s+Math.cos(d)*x,w=c.o+Math.sin(d)*x*.68,g=Te(M,w,1.5+t()*.61),k=Te(M,w,c.height-.9*t());dt(f,v,g,.105,.086,6),dt(f,g,k,.091,.045,6);const S=Te(M+.19*Math.cos(d),w+.19*Math.sin(d),g.y+.35);dt(f,g,S,.071,.056,6),dt(f,S,Te(M+.19*Math.cos(d),w+.19*Math.sin(d),k.y-.26),.055,.027,6)}}return n}const Wi=()=>Be({key:"e1-clay",surface:Pn+`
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
}`});function Li(e,o){const t=new Zt;t.name="E1";const a=new Map;function s(u){return a.has(u)||a.set(u,new je),a.get(u)}function n(u,d,x){const[M,w]=jt(u,d);return[M,x,w]}function r(u,d,x,M,w,g,k,S=k){s0(s(u),[n(d,M,k),n(d,w,k),n(x,w,S),n(x,M,S)],0,g)}const h=s(o),p=[[wo,0],[wo+.5,-.012],[90.8,-.012],[93.1,Ye-.014],[128,Ye-.014],[130,0]];for(let u=1;u<p.length;u++){const[d,x]=p[u-1],[M,w]=p[u];h.quad(n(d,-6,0),n(d,-5,x),n(M,-5,w),n(M,-6,0)),h.quad(n(d,-5,x),n(d,2,x),n(M,2,w),n(M,-5,w)),h.quad(n(d,2,x),n(d,3,0),n(M,3,0),n(M,2,w))}r(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const l=Wi();r(l,wo,Go,-.95,.95,-.4,0),r(l,Go,Fo,qo,.95,-.4,0,Ye);for(const[u,d]of[Go,Y0[1],Y0[0]].entries()){const x=[Y0[1],Y0[0],Fo][u],M=uo((d+x)/2,-.4);r(e.stucco,d,x,-.95,qo,-.4,M-.032);const w=u===2?x:x-.085;r(l,d,w,-.95,qo,M-.032,M),w<x&&r(e.junctionStone,w,x,-.95,qo,M-.032,M)}r(l,Fo,96.6,-.95,.95,-.4,Ye),r(l,94.6,96.6,-2,-.95,-.4,Ye),r(l,96.6,128,-.95,.95,-.4,Ye),r(e.lawn,96.6,110.75,-4.8,-.95,-.4,Ye);const i=Ws.gardenWall;r(e.stucco,...lo(i.s),-4.76,-4.54,-.4,Ye+i.heightStart,Ye+i.heightEnd),r(e.stucco,...lo(i.s),-4.23,-4.07,-.4,Ye+.15,Ye+.38),r(e.stucco,wo,78.2,1.25,1.45,-.4,1.85),r(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+uo(93,.6));for(const u of[83.5,90]){r(e.timberDark,u-.47,u+.47,1.2,1.26,0,1.89);for(let d=0;d<8;d++)r(e.timber,u-.45+d*.114,u-.344+d*.114,1.18,1.21,.02,1.86)}for(let u=0;u<24;u++){const d=i.door.s-.575+u*.048,x=M=>Math.sqrt(Math.max(0,M*M-(d+.024-i.door.s)**2));r(e.painted,d,d+.048,-4.55,-4.46,Ye,Ye+1.58+x(.58)),Math.abs(d+.024-i.door.s)<.46&&r(e.timberDark,d,d+.047,-4.47,-4.44,Ye,Ye+1.49+x(.46))}const f=_i(e,s);for(const u of xn.planters){const[d,x]=u.s;if(d<71||x>Ts)continue;const[M,w]=[...u.o].sort((S,z)=>S-z),g=S=>Math.max(uo(S,M),uo(S,w),uo(S,.5))+u.height,k=[d,Go,...Y0.slice().reverse(),x].filter(S=>S>=d&&S<=x);for(let S=1;S<k.length;S++){const z=k[S-1],A=k[S];r(e.painted,z,A,M,w,-.4,g(z),g(A));const m=Math.min(.055,(w-M)*.2);r(e.soil,z+.025,A-.025,M+m,w-m,-.38,g(z)+.006,g(A)+.006);const P=u.height>.3||u.id==="cervantes-alberto-corner-bed";P&&u.coping!=="brick"&&r(e.foliageCore,z+.008,A-.008,M+.074,w-.074,Math.min(g(z),g(A)),g(z)+.89,g(A)+.89);const E=Math.ceil((A-z)/.5);for(let W=0;W<E;W++){const N=(W+.5)/E,F=z+(A-z)*N,R=Te(F,(M+w)/2,g(z)*(1-N)+g(A)*N);f.shrub(R,F,u.coping==="brick"?.36:P?1.16:.44,Math.min(.315,(w-M)*.4),P?0:1.25)}}u.coping==="brick"&&r(e.terracotta,d,x,M-.015,M+.135,g(d),g(d)+.038)}const c=Ws.seatPillar;r(e.stucco,...lo(c.s),-1.8,-.95,-.4,Ye+c.seatHeight),r(e.stucco,...lo(c.s),-1.8,-1.37,Ye+c.seatHeight,Ye+c.pillarHeight),r(e.stucco,118.56,119.29,-1.8,-1.37,Ye+c.pillarHeight,Ye+c.crestHeight),r(e.painted,119.4,119.426,-1.753,-1.412,Ye+.54,Ye+1.28),r(e.coping,119.426,119.431,-1.723,-1.442,Ye+.57,Ye+1.25),r(e.ceramicBlue,118.82,119.03,-1.37,-1.346,Ye+1.15,Ye+1.36);const v=Ws.brickSteps;for(let u=0;u<v.risers;u++){const d=-.95-u*.28,x=Ye+v.totalRise*(u+1)/v.risers;r(e.painted,...lo(v.s),d-.28,d,-.4,x-.036);for(let M=0;M<6;M++){const w=v.s[0]+M*.126;r(e.terracotta,w,w+.124,d-.28,d+.015,x-.036,x)}}r(e.terracotta,...lo(v.s),-2.18,-1.79,-.4,Ye+v.totalRise);for(const[u,d]of a){const x=new Ue(d.build(),u);x.receiveShadow=!0,x.castShadow=u!==o,x.name="E1-"+u.name,t.add(x)}return t}function lo(e){return[e[0],e[1]]}function Fi({x0:e,x1:o,z0:t,z1:a}){const s=new K0([[e,-a],[e,-t],[o,-t],[o,-a]].map(([n,r])=>new zt(n,r)));return s.holes.push(new z1([[71.7,-6],[130,-6],[130,3],[71.7,3]].map(([n,r])=>{const[h,p]=jt(n,r);return new zt(h,-p)}))),new P1(s).rotateX(-Math.PI/2)}function ji(e){const o=new Zt;o.name="D2";const t=Be({key:"dali-asphalt",surface:`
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
}`}),a=new Map;function s(w){return a.has(w)||a.set(w,new je),a.get(w)}function n(w,g,k=I0(w)){const[S,z]=eo(w,g);return[S,k,z]}const r=[[-70,2],[-2,2],[...q0(...jt(2,-1.03))],[...q0(...jt(2,1.03))],[2,6.49],[44,6.49],[...q0(...g0(0,-1))],[...q0(...g0(0,1))],[...q0(...g0(0,3.6))],[51,2],[105,2]];for(let w=1;w<r.length;w++){const[g,k]=r[w-1],[S,z]=r[w];s(t).quadUV(n(g,-2.4),n(S,-2.4),n(S,z),n(g,k),[g,-2.4],[S,-2.4],[S,z],[g,k]),s(e.stucco).quad(n(g,k),n(S,z),n(S,z,0),n(g,k,0))}function h(w,g,k,S,z,A,m){const[P,E]=eo((g+k)/2,(S+z)/2);s(w).obox(P,E,ms.ax,ms.az,k-g,z-S,A,m)}for(let w=-70;w<105;w++){const g=I0(w);h(e.painted,w,w+1,-2.46,-2.19,0,g+.12),h(e.stucco,w,w+1,-2.65,-2.4,g+.1,g+.42),h(e.foliageCore,w,w+1,-3.8,-2.36+.035*Math.sin(w*2),g+.4,g+1.96+.05*Math.sin(w))}const p=Ke(2269),l=new za(new ds(1,1),e.foliageCore,352),i=new A1;for(let w=0;w<16;w++){const g=-64+w*11+p()*3,k=6+p()*5;h(e.bark,g-.17,g+.17,-5.78,-5.44,0,k);for(let S=0;S<22;S++){const z=S*2.4,[A,m]=eo(g+Math.min(2.4,S*.23)*Math.sin(z),-5.6+Math.min(2.4,S*.23)*Math.cos(z));i.position.set(A,k-1.6+p()*3.6,m),i.scale.set(1.1+p(),1.35+p()*1.7,1.1+p()),i.rotation.set(.22*p(),z,.33*p()),i.updateMatrix(),l.setMatrixAt(w*22+S,i.matrix)}}l.name="D2-west-screen",l.castShadow=l.receiveShadow=!0,o.add(l);for(const[w,g]of[[-160,-24],[50,180]])s(e.lawn).quad(n(w,-35,-.12),n(g,-35,-.12),n(g,48,-.12),n(w,48,-.12));for(const[w,g]of[[-70,-2],[51,105]])s(e.lawn).quad(n(w,2),n(g,2),n(g,6.5),n(w,6.5));for(const w of[-69,103])h(e.lawn,w-1,w+1,2,14,0,.78),h(e.foliageCore,w-1,w+1,2,14,.79,2.55);for(let w=2;w<44;w++){const g=I0(w);if(h(e.painted,w,w+1,6.46,6.58,0,g+.1),w>=3&&w<40){const k=S=>I0(S)-.23*$o((35.5-S)/16,0,1);s0(s(e.lawn),[n(w,6.58,g+.04),n(w+1,6.58,I0(w+1)+.04),n(w+1,9.1,k(w+1)),n(w,9.1,k(w))],0,0)}}for(const[w,g]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[k]=q0(w,g),S=6.78,z=I0(k);h(e.stucco,k-.14,k+.14,S-.14,S+.14,z-.04,z+.052);const A=(m,P,E,W)=>h(m,k-P,k+P,S-P,S+P,z+E,z+W);A(e.ironBlack,.1,0,.29),A(e.ironBlack,.049,.27,2.65),A(e.ironBlack,.17,2.65,2.72),A(e.lanternPane,.135,2.72,3.09);for(const m of[-.14,.14])for(const P of[-.14,.14])h(e.ironBlack,k+m-.013,k+m+.013,S+P-.013,S+P+.013,z+2.72,z+3.09);A(e.ironBlack,.2,3.09,3.15),A(e.ironBlack,.13,3.15,3.2)}for(const w of[-1,1]){const g=(P,E,W)=>{const[N,F]=jt(P,E*w);return[N,W,F]},k=w<0?-2:2,S=g(2,1.08,.87),z=g(6.4,1.1,.94),A=n(k,6.49,.89),m=n(k,2,.87);if(w>0){const P=g(6.4,2.22,.938);s0(s(e.lawn),[S,A,P,z],0,0)}else s0(s(e.lawn),[m,S,z,A],0,0)}const[f,c]=P0,v=s(Bn());function u(w,g,k=Cn(w,g)){const[S,z]=g0(w,g);return[S,k,z]}const d=s(e.painted),x=s(On()),M=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let w=1;w<M.length;w++){const g=M[w-1],k=M[w],S=gs(g),z=gs(k);if(v.quadUV(u(S,g),u(z,k),u(c,k),u(c,g),[S,g],[z,k],[c,k],[c,g]),k<=3.6){const A=(m,P)=>u(m,P,.88-.001*m);x.quad(A(zo,g),A(zo,k),A(z,k),w===1?A(z,k):A(S,g))}for(const[A,m]of[[S-.1,z-.1],[c,c]]){const P=(E,W)=>u(E,W,.93);d.quad(P(A,g),P(m,k),P(m+.1,k),P(A+.1,g)),d.quad(u(A,g,0),u(m,k,0),P(m,k),P(A,g)),d.quad(P(A+.1,g),P(m+.1,k),u(m+.1,k,0),u(A+.1,g,0)),w===1&&d.quad(u(A,g,0),P(A,g),P(A+.1,g),u(A+.1,g,0)),w===M.length-1&&d.quad(P(m,k),u(m,k,0),u(m+.1,k,0),P(m+.1,k))}}s0(s(e.lawn),[u(0,5.3,.41),u(0,10,.41),u(2.9,10,.41),u(2.9,5.3,.41)],0,0),s0(s(e.lawn),[u(0,3.6,.83),u(0,5.3,.83),u(f-.1,5.3,.83),u(f-.1,3.6,.83)],0,0),s(e.stucco).quad(u(f,5.3),u(f,5.3,0),u(c,5.3,0),u(c,5.3)),x.quad(u(0,3.6,.88),u(0,3.6,0),u(f-.1,3.6,0),u(f-.1,3.6,.88)),x.quad(u(0,1,0),u(0,3.6,0),u(0,3.6,.88),u(0,1,.88));for(const[w,g]of a){const k=new Ue(g.build(),w);k.name="D2-"+w.name,k.receiveShadow=!0,k.castShadow=w!==t&&g!==v,o.add(k)}return o}function Ni(e,o,t,a){const s=e.outline,n=s.length;function r(w,g){return s.map(([k,S],z)=>{const A=s[(z+n-1)%n],m=s[(z+1)%n],[P,E]=S0(k-w*Math.sign(m[1]-A[1]),S+w*Math.sign(m[0]-A[0]));return[P,g,E]})}const h=e.height,p=e.wall,l=h-.052,i=r(.012,0),f=r(.012,h-.04),c=r(0,h-.04),v=r(0,h),u=r(p,h),d=r(p,l);function x(w,g,k){for(let S=0;S<n;S++){const z=(S+1)%n;w.quad(g[S],k[S],k[z],g[z])}}x(o,i,f),x(t,f,c),x(t,c,v),x(t,v,u),x(o,u,d);function M(w,g,k){const S=g.map(z=>w.vertex(z,[0,k,0],z[0],z[2]));for(const[z,A,m]of zs.triangulateShape(g.map(([P,,E])=>new zt(P,E)),[]))w.tri(S[z],S[k>0?m:A],S[k>0?A:m])}return M(a,d,1),M(o,i,-1),l}function Vi(e,o,t,a){const{width:s,bottom:n,height:r,projection:h,bars:p,mid:l,frame:i}=e;function f(d,x,M,w,g,k,S){const z=(A,m)=>{const[P,E]=X(i,l+A,-m);return[P,S,E]};s0(d,[z(x,g),z(x,w),z(M,w),z(M,g)],S-k)}const c=s/2,v=h,u=n+r;f(a,-c-.07,c+.07,0,v+.035,n-.055,n),f(o,-c,c,0,.038,n,u);for(const d of[-c,0,c])f(o,d-.025,d+.025,.038,.073,n,u);for(let d=n+.045;d<u-.05;d+=.088)for(const x of[-1,1]){const M=x*c/2;f(o,M-c/2+.028,M+c/2-.028,.038,.06,d,d+.078)}for(let d=0;d<p;d++){const x=-c+d*s/(p-1);f(t,x-.012,x+.012,v-.012,v+.012,n,u)}for(const d of[-1,1]){const x=d*c;f(t,x-.012,x+.012,v/2-.012,v/2+.012,n,u);for(const M of[n+.04,n+.48,u-.1])f(t,x-.016,x+.016,.065,v-.012,M,M+.03)}for(const d of[n+.04,n+.48,u-.1])f(t,-c-.025,c+.025,v+.012,v+.04,d,d+.03)}function Ui(e,o){const t=new Zt;t.name="MP2";const a=new Map;function s(i){return a.has(i)||a.set(i,new je),a.get(i)}const n=new je,r=s("bark");function h(i,f,c,v,u,d,x){const M=new Y(Math.cos(f),0,Math.sin(f)),w=new Y(-M.z,0,M.x);n.seed=x;const g=(k,S)=>Gt(i.clone().addScaledVector(M,c*k).addScaledVector(w,v*S).add(new Y(0,u*k-d*k*k-.26*v*Math.abs(S),0)));for(const k of[-1,1])n.quad(g(0,0),g(.48,0),g(.48,k),g(0,k*.03)),n.quad(g(.48,0),g(1,0),g(1,k*.035),g(.48,k))}for(const i of Y1){const f=Ni(i,s("stucco"),s("coping"),s("soilMound")),c=i.planting;for(let v=0,u=c.along[0];u<=c.along[1]+1e-6;u+=c.spacing,v++){const d=Ke($0(i.id+"-"+v)),[x,M]=S0(u,c.across),w=new Y(x,f-.009,M);if(c.kind==="mixed"&&v%2)for(let g=0;g<30;g++)h(w,g*2.4,.09+.16*d(),.012+.015*d(),.34+.37*d(),.075+.22*d(),.35+.35*d());else{const g=Ca(d,o,(S,z,A,m,P)=>dt(r,S,z,A,m,P),h),k=c.scale*(i.id==="south-lane-right-far-bed"&&v===0?.42:.68);g.shrub(w,d()*6.28,c.scale*c.heightScale*(.93+.16*d()),k)}}}for(const i of En)Vi(i,s("timberDark"),s("ironBlack"),s("terracotta"));const p=Be({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});p.side=d0;function l(i,f,c){const v=new Ue(f.build(),c);v.name="MP2-"+i,v.castShadow=v.receiveShadow=!0,t.add(v)}l("leaves",n,p);for(const[i,f]of a)l(i,f,e[i]);return t.userData.dispose=()=>{t.removeFromParent();for(const i of t.children)i instanceof Ue&&i.geometry.dispose();p.dispose()},t}const va=.026,Zn=46,W0=Zn*va/2;function $i(e,o){const t=document.createElement("canvas");t.width=1536,t.height=192;const a=t.getContext("2d");a.fillStyle="#151814",a.fillRect(0,0,1536,192),a.fillStyle="#fff4db",a.textAlign="center",a.font="156px serif";const s=new Ps(t);s.colorSpace=Pa;const n=bs(s,new Ce(.95,.94,.89),"W1-letters"),r=[],h=[],p=[];let l=13.21,i=0;for(const v of"CALLE DE MIGUEL"){if(v===" "){l-=.09;continue}a.fillText(v,(i+.5)*116,149,88),o("ironBlack",l-.04,l+.04,.97,.991,1.976,2.15);for(const[d,x]of[[0,1],[1,1],[0,0],[1,0]])r.push(...Gt(Te(l+(.5-d)*.079,.968,2.063+(x-.5)*.167))),h.push((i+d)*116/1536,x);const u=i*4;p.push(u,u+2,u+1,u+2,u+3,u+1),l-=.085,i++}const f=new l0;f.setAttribute("position",new vt(r,3)),f.setAttribute("uv",new vt(h,2)),f.setAttribute("aSeed",new vt(new Array(r.length/3).fill(0),1)),f.setIndex(p),f.computeVertexNormals(),n.side=d0;const c=new Ue(f,n);c.name="W1-sign",c.receiveShadow=!0,e.add(c)}function Bi(e,o,t,a){const s=t("ironBlack"),n=t("ironGreen");function r(l,i,f,c){const v=c/2;o("lanternPane",l-v*.82,l+v*.82,i-v*.82,i+v*.82,f,f+c*1.32);for(const d of[-1,1])for(const x of[-1,1]){const M=Te(l+d*v*.78,i+x*v*.78,f),w=Te(l+d*v,i+x*v,f+c*1.35);dt(s,M,w,.01),dt(s,w,Te(l,i,f+c*1.87),.018)}o("ironBlack",l-v*.86,l+v*.86,i-v*.86,i+v*.86,f-.014,f+.014),o("ironBlack",l-v*1.15,l+v*1.15,i-v*1.15,i+v*1.15,f+c*1.31,f+c*1.36);const u=(d,x,M)=>Gt(Te(l+(d===0||d===3?-x:x),i+(d<2?-x:x),f+c*M));for(let d=0;d<4;d++){const x=(d+1)%4;s.quad(u(x,v*1.15,1.36),u(d,v*1.15,1.36),u(d,.018,1.86),u(x,.018,1.86))}dt(s,Te(l,i,f+c*1.72),Te(l,i,f+c*2.07),.035,.012)}function h(l,i,f,c,v){const u=l-f/2,d=l+f/2;o("painted",u-.055,d+.055,i-.19,i+.08,c-.19,c),o("terracotta",u-.05,d+.05,i-.205,i+.12,c,c+.032),o("painted",u-.07,d+.07,i-.18,i+.08,v,v+.085),o("painted",u-.105,d+.105,i-.21,i+.04,v+.085,v+.14);const x=Math.round(f/.109);for(let M=0;M<=x;M++){const w=u+M*f/x;o("ironGreen",w-.009,w+.009,i-.169,i-.15,c+.03,v)}for(const M of[c+.08,c+.48,c+.56,v-.55,v-.47,v-.04]){o("ironGreen",u-.012,d+.012,i-.178,i-.153,M,M+.021);for(const w of[u,d])o("ironGreen",w-.011,w+.011,i-.16,i+.06,M,M+.021)}}a.forEach(({s:l,face:i,width:f,sill:c,head:v},u)=>{if(u)for(const x of[-1,1]){const M=l+x*f*.25;o("timberBench",M-f*.245,M+f*.245,i+.077,i+.122,c,v);for(const w of[-1,1]){const g=M+w*(f*.25-.032);o("timberDark",g-.029,g+.029,i+.047,i+.079,c,v)}for(let w=c+.09;w<v-.05;w+=.055)o("timberDark",M-f*.25+.061,M+f*.25-.061,i+.064,i+.08,w,w+.043)}if(!u){o("timberBench",l-.405,l+.405,i+.092,i+.122,c,v),o("timber",l-.322,l+.322,i+.07,i+.092,c+.092,v-.1),o("timberBench",l-.295,l+.295,i+.062,i+.07,c+.123,v-.128);for(const M of[-1,1]){const w=l+M*.37;o("timberDark",w-.036,w+.036,i+.035,i+.1,c,v)}for(let M=0;M<48;M++){const w=l-.48+M*.02;o("painted",w,w+.02,i-.064,i+.014,c-.15-.045*Math.sin(Math.PI*(M%12)/12),c)}o("terracotta",l-.5,l+.5,i-.052,i+.119,c-.044,c+.011);for(const M of[-1,1]){const w=l+M*(f/2+.055);o("painted",w-.055,w+.055,i-.047,i+.02,c-.14,v+.043)}const x=[[l-W0,v]];for(let M=0;M<Zn;M++){const w=M*va-W0,g=l+((M+1)*va-W0),k=2.59+.122*Math.cos(5.1*w);x.push([l+w,k],[g,k]),o("painted",l+w,g,.804,1.32,k-.006,k+.065),o("coping",l+w,g,.846,.99,k-.043,k-.005)}x.push([l+W0,v]),ua(t("stucco"),Q0,.985,1.26,x);return}o("stucco",l-f/2,l+f/2,i,i+.047,c,c+.49),o("stucco",l-f/2,l+f/2,i,i+.047,v-.23,v),o("terracotta",l-f/2,l+f/2,i-.02,i+.06,c+.49,c+.515),o("stucco",l-f/2-.035,l+f/2+.035,i-.148,i+.005,0,c-.19),o("painted",l-f/2-.05,l+f/2+.05,i-.175,i-.14,0,.756),h(l,i,f,c,v),o("timberDark",l-.48,l+.48,i-.011,i+.025,4.18,5.54),h(l,i,.96,4.18,5.54);const d=l+.99;o("ironBlack",d-.05,d+.05,i-.045,i+.02,2.42,2.86),dt(s,Te(d,i,2.56),Te(d,i-.45,2.56),.017);for(let x=0;x<22;x++){const M=w=>Te(d,i-.22+.17*Math.cos(w),2.44+.12*Math.sin(w));dt(s,M(x*.237),M((x+1)*.237),.008)}for(const x of[.093,.303]){const M=w=>Te(d,i-x+.072*Math.cos(w)*(1-w/10),2.485+.067*Math.sin(w)*(1-w/10));for(let w=0;w<20;w++)dt(s,M(.3*w),M(.3*(w+1)),.006)}r(d,i-.44,2.565,.225)}),$i(e,o);for(const[l,i,f]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",l,i,f-.032,f,3.52,3.6),o("stucco",l,i,f-.12,1.93,6.23,6.36),o("coping",l,i,f-.19,f-.12,6.29,6.36);const c=Math.ceil((i-l)/.166);for(let v=0;v<c;v++){const u=l+(v+.5)*(i-l)/c;dt(t("roof"),Te(u,f-.2,6.39),Te(u,1.95,6.54),.083,.071,10)}}dt(t("painted"),Te(19.63,1.046,.59),Te(19.63,1.046,6.28),.044);for(const l of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,l,l+.029),dt(n,Te(19.63,1.046,l),Te(19.63,1.046,l+.029),.05,.05,10);for(let l=0;l<30;l++){const i=-1.93+l*.031,f=2.02+.14*Math.sin(l*Math.PI/30);o("stucco",8.84,9.16,i,i+.031,1.97,f),o("painted",8.8,9.2,i,i+.031,f-.01,f+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),dt(n,Te(9.58,-1.88,1.05),Te(9.58,-1.88,3.58),.057,.034,10),dt(n,Te(9.58,-1.88,1.05),Te(9.58,-1.88,1.37),.14,.07,10),r(9.58,-1.88,3.57,.29);for(let l=0;l<=30;l++){const i=-.905+l*.0314;o("steel",10.046,10.152,i,i+.006,.577,.581)}for(let l=0;l<3;l++)for(let i=0;i<2;i++)o("ironBlack",10.11+l*.06,10.14+l*.06,-1.26+.11*i,-1.17+.11*i,.578,.581);function p(l,i,f,c,v,u){const d=(w,g)=>Gt(Te(w,g,go(w)+u)),x=[d(i,c),d(i,v),d(f,v),d(f,c)];t(l).quad(x[0],x[1],x[2],x[3]);const M=u<=.005?u+.001:u-.0049;for(let w=0;w<4;w++){const g=x[w],k=x[(w+1)%4];t(l).quad([g[0],g[1]-M,g[2]],[k[0],k[1]-M,k[2]],k,g)}}p("ironBlack",8.51,8.89,-.514,-.124,.003),p("pot",8.52,8.88,-.503,-.137,.005);for(let l=0;l<19;l++)p("terracotta",8.535+.018*l,8.539+.018*l,-.49,-.15,.006);p("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[l,i,f,c]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const v=i-c/2,u=i+c/2,d=l-f/2,x=l+f/2;if(p("ironBlack",d,x,v,u,.003),p(l<15?"coping":"ironGreen",d+.012,x-.012,v+.012,u-.012,.005),l>15){for(let M=v+.025;M<u-.018;M+=.016)p("ironBlack",d+.018,x-.018,M,M+.005,.0065);if(l<29)for(let M=d+.025;M<x-.018;M+=.022)p("ironBlack",M,M+.004,v+.018,u-.018,.0075);for(const M of[-.019,.019])p("ironBlack",l-.01,l+.01,i+M-.015,i+M+.015,.009)}else p("ironBlack",l-.013,l+.013,i-.011,i+.011,.007)}}const ln=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function Hi(e,o){const t=new Zt;t.name="W1";const a=new Map;function s(u){return a.has(u)||a.set(u,new je),a.get(u)}const n=(u,d,x)=>{const[M,w]=u===Es?Da(d):jt(u,d);return[M,x,w]},r=(u,d,x,M,w,g,k)=>{if(u==="coping"){s0(s(u),[n(d,M,k),n(d,w,k),n(x,w,k),n(x,M,k)],k-g);return}const[S,z]=jt((d+x)/2,(M+w)/2);g>0&&s(u).quad(n(d,M,g),n(x,M,g),n(x,w,g),n(d,w,g)),s(u).obox(S,z,Q0.ax,Q0.az,x-d,w-M,g,k)};function h(u,d,x,M=!0){const w=new Ue(d.build(),x);w.name=u,w.receiveShadow=!0,w.castShadow=M,t.add(w)}const p=new je;for(let u=1;u<yo.length;u++){const[d,x]=yo[u-1],[M,w]=yo[u],g=u===4?1.12:1.03;p.quad(n(d,-g,x),n(d,g,x),n(M,g,w),n(M,-g,w));for(const k of[-1,1]){if(k<0&&d===10.1)continue;const S=g*k,z=[n(d,S,0),n(M,S,0),n(M,S,w),n(d,S,x)];k<0&&z.reverse(),s("stucco").quad(z[0],z[1],z[2],z[3])}}const l=s("stucco");p.quad(n(10.1,-1.5,.57),n(10.1,-1.03,.57),n(11.5,-1.03,.57),n(11.5,-1.5,.57)),l.quad(n(11.5,-1.5,0),n(10.1,-1.5,0),n(10.1,-1.5,.57),n(11.5,-1.5,.57));function i(u,d,x,M){l.quad(n(u,d,0),n(u,x,0),n(u,x,M),n(u,d,M))}i(2,-1.03,1.03,.85),i(11.5,-1.12,-1.5,.57),i(11.5,1.03,1.12,.57),h("W1-paving",p,o,!1),r("stucco",6.4,10.09,1,1.1,0,.98),r("lawn",6.4,9.99,1.1,2.22,0,.938),r("painted",9.99,10.09,1.1,2.22,0,.98),r("stucco",6.4,9.12,-2.38,-1.01,0,1.05),r("stucco",9.12,10.1,-1.11,-1.01,0,1.055),r("stucco",10,10.1,-2.38,-1.11,0,1.055),r("lawn",9.12,10,-2.38,-1.11,0,1.018),r("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),r("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),r("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),r("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),r("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const u of[-1,1]){const d=u<0?-1.08:.99,x=d+.09,M=s("painted"),w=go(2)+.023,g=go(6.4)+.023;M.quad(n(2,d,w),n(2,x,w),n(6.4,x,g),n(6.4,d,g));for(const[k,S,z]of[[2,6.4,x],[6.4,2,d]])M.quad(n(k,z,0),n(S,z,0),n(S,z,go(S)+.023),n(k,z,go(k)+.023));M.quad(n(2,d,0),n(2,x,0),n(2,x,w),n(2,d,w)),M.quad(n(6.4,x,0),n(6.4,d,0),n(6.4,d,g),n(6.4,x,g))}r("ironBlack",10.045,10.155,-.91,.045,.565,.578),r("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),r("stucco",11.5,13.5,-2.11,-1.89,0,2.3),r("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const f=(u,d,x,M)=>({left:jt(u,d),right:jt(u,x),base:0,top:M});sn(s("painted"),[f(11.5,-.99,-.91,.707),f(24.95,-.99,-.91,.707),f(25.78,-.878,-.758,.8)]),sn(s("soil"),[f(11.5,-1.9,-.94,.69),f(24.95,-1.9,-.94,.69),f(25.78,-1.9,-.82,.69),f(29.65,-1.9,-.82,.69)]),r("painted",11.49,11.6,-1.89,-.99,0,.707),r("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),r("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),r("coping",11.49,11.75,.96,3.31,2.49,2.535),r("coping",11.75,13.652,.96,1.29,2.49,2.535),r("coping",14.848,15.42,.96,1.29,2.49,2.535);function c(u,d,x,M){const{s:w,face:g,width:k,sill:S,head:z}=ln[u],A=w-k/2,m=w+k/2,P=u===0?1.26:1.91;u===0?ua(s("stucco"),Q0,g,P,[[d,0],[x,0],[x,M],[w+W0,M],[w+W0,z],[m,z],[m,S],[A,S],[A,z],[w-W0,z],[w-W0,M],[d,M]]):ua(s("stucco"),Q0,g,P,[[d,0],[x,0],[x,M],[d,M]],[[[A,S],[m,S],[m,z],[A,z]]]),r("timberDark",A,m,g+.12,g+.18,S,z),u&&r("painted",d,x,g-.05,g,0,.81)}c(0,11.52,15.42,2.49),c(1,15.42,19.72,6.26),c(2,19.72,25.65,6.26),r("stucco",11.52,11.72,1.26,3.28,0,2.49);const v=new Ue(new Yt(.48,1.05,R0.soil,20),e.soilMound);v.name="W1-Musa-bed",v.position.set(R0.x,R0.soil/2,R0.z),v.receiveShadow=!0,t.add(v),Bi(t,r,s,ln),t.userData.dispose=()=>{t.removeFromParent(),t.traverse(u=>{var d;u instanceof Ue&&(u.geometry.dispose(),(u.name.startsWith("banana-")||u.name==="W1-sign")&&((d=u.material.map)==null||d.dispose(),u.material.dispose()))})};for(const[u,d]of a)h("W1-"+u,d,e[u]);return t}const H0=.051;function Oi(e){const o=new Zt;o.name="Eva-steps",o.position.set(Kt.ox,0,Kt.oz),o.rotation.y=Math.atan2(-Kt.az,Kt.ax);const t=new je,a=new je,[s,n]=Qe.across;Qe.risers.forEach((p,l)=>{const i=Qe.risers[l+1]??Qe.end,f=.5*(l+1)/Qe.risers.length,c=f-H0;t.box(p,0,s,i,c,n),a.box(p,c,s,p+H0,f,n),a.quad([p+H0,c,s],[p+H0,f,s],[i,f,s],[i,c,s]),a.quad([i,c,n],[i,f,n],[p+H0,f,n],[p+H0,c,n]),a.quad([i,c,s],[i,f,s],[i,f,n],[i,c,n])});function r(p,l,i){const f=(d,x)=>t.vertex([d,x,p],[0,0,i],d,x),c=f(0,0),v=f(l,0),u=f(l,.5*l/Qe.end);t.tri(c,i>0?v:u,i>0?u:v)}r(-.64,Qe.end,-1),r(s,Qe.risers[0],1);for(const[p,l]of[[-1.05,-.64],[n,1.05]])t.quad([Qe.end,0,p],[Qe.end,0,l],[Qe.end,.5,l],[Qe.end,.5,p]);const h=Be({key:"eva-stone",surface:`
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
}`});for(const p of[new Ue(t.build(),e.painted),new Ue(a.build(),h)])p.name=p.material===h?"Eva-stone":"Eva-risers",p.castShadow=p.receiveShadow=!0,o.add(p);return o}const ys=ta.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),Yi="elena-south-lawn-west-wall",O0=(e,o)=>wt(e,[o[0]-e[0],o[1]-e[1]]),fs=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function C0(e){return(o,t,a,s,n,r,h)=>{const[p,l]=X(e,(t+a)/2,(s+n)/2);o.obox(p,l,e.ax,e.az,Math.abs(a-t),Math.abs(n-s),r,h)}}function Ks(e,o,t,a){for(let s=1;s<o.length;s++){const n=o[s-1],r=o[s];C0(O0(n,r))(e,-.012,fs(n,r)+.012,-t/2,t/2,0,a)}}function Zs(e,o,t,a,s=!1,n=!1){const r=t/2,h=Math.min(.02,r*.68),p=o.map(([c,v])=>new zt(c,v)),l=[],i=(c,v,u=0)=>{const d=[],x=(M,w,g,k)=>d.push(e.vertex([c.x-v.y*M,w>0?w+u:0,c.y+v.x*M],[-v.y*g,k,v.x*g],M,w));x(-r,0,-1,0);for(const M of[-1,1])for(let w=0;w<=5;w++){const g=(M<0?w:5-w)*Math.PI/10;x(M*(r-h+h*Math.cos(g)),a-h+h*Math.sin(g),M*Math.cos(g),Math.sin(g))}x(r,0,1,0),l.push(d)},f=p.length;p.forEach((c,v)=>{const u=c.clone().sub(p[(v+f-1)%f]).normalize(),d=p[(v+1)%f].clone().sub(c).normalize();if(!s&&(v===0||v===f-1)){if(i(c,v===0?d:u,n&&v===0?$e:0),n&&v===0){const k=Ze(kt,c.x,c.y)[0],S=d.x*kt.ax+d.y*kt.az;i(c.clone().addScaledVector(d,(Lt-k)/S),d,$e)}return}const x=Math.atan2(u.cross(d),u.dot(d));if(Math.abs(x)<.001){i(c,d);return}const M=r+.006,w=c.clone().addScaledVector(u,-M*Math.tan(Math.abs(x)/2)),g=w.clone().addScaledVector(new zt(-u.y,u.x),Math.sign(x)*M);for(let k=0;k<=10;k++){const S=x*k/10,z=w.clone().rotateAround(g,S),A=n&&v===1?$e*Ze(kt,z.x,z.y)[0]/Lt:0;i(z,new zt(Math.cos(u.angle()+S),Math.sin(u.angle()+S)),A)}}),s&&l.push(l[0]);for(let c=1;c<l.length;c++){const v=l[c-1],u=l[c];for(let d=1;d<v.length;d++)e.tri(v[d-1],v[d],u[d]),e.tri(v[d-1],u[d],u[d-1])}if(!s)for(const c of[l[0].slice().reverse(),l[l.length-1]]){const v=c.map(x=>e.pos.slice(x*3,x*3+3)),u=new Y().subVectors(new Y(...v[1]),new Y(...v[0])).cross(new Y().subVectors(new Y(...v[v.length-1]),new Y(...v[0]))).normalize(),d=v.map(x=>e.vertex(x,[u.x,u.y,u.z],0,x[1]));for(let x=2;x<d.length;x++)e.tri(d[0],d[x-1],d[x])}}function Xi(e,o,t,a,s){const n=new je;for(const fe of ys)n.horizontal(fe,.098);const r=new Ue(n.build(),o.lawn);r.name="elena-junction-lawns",r.receiveShadow=!0,t.add(r);const h=new je;for(const fe of ta.borders){const ze=fe.id==="cervantes-elena-lawn-1-curb",Ve=ze?[ys[0][3],...fe.points]:fe.points;Zs(h,Ve,.106,.145,!1,ze)}const p=ta.regions.find(fe=>fe.id==="cervantes-lawn-door-path");e.terra.horizontal(p.ring,.006);for(const fe of No.planters)Zs(h,fe.ring,fe.wall,fe.height,!0);Zs(h,[[5.02,.85],[0,.85],[-1.045,.85],[-1.045,1.17]].map(([fe,ze])=>X(kt,fe,ze)),.14,.235,!1,!0);const i=new Ue(h.build(),o.lawnLime);i.name="elena-lawn-lime",i.receiveShadow=i.castShadow=!0,t.add(i);const f=(fe,ze,Ve,ft,qe)=>{const ut=C0(fe),Dt=ze-Ve/2,Ct=ze+Ve/2,ot=Math.sign(qe);for(let Le=0;Le<10;Le++){const G=Dt+Ve*Le/10;ut(e.timberDark,G,G+Ve/10-.004,qe,qe+ot*.033,.07,ft)}for(const Le of[Dt-.09,Ct])ut(e.painted,Le,Le+.09,qe,qe+ot*.085,0,ft+.12);ut(e.painted,Dt-.1,Ct+.1,qe,qe+ot*.12,ft,ft+.12),ut(e.terra,Dt-.04,Ct+.04,qe,qe+ot*.2,0,.1),ut(e.ironB,Ct-.17,Ct-.08,qe+ot*.03,qe+ot*.094,1,1.046)};for(const fe of oa.walls.filter(ze=>ze.id.startsWith("elena-south-")))for(let ze=1;ze<fe.points.length;ze++){const Ve=fe.points[ze-1],ft=fe.points[ze],qe=O0(Ve,ft),ut=fs(Ve,ft),Dt=fe.thickness/2,Ct=C0(qe);Ct(e.painted,0,ut,-Dt,Dt,0,fe.height),Ct(e.painted,-.025,ut+.025,-Dt-.03,Dt+.03,fe.height,fe.height+.065);for(const ot of fe.doors){const[Le]=Ze(qe,ot.at[0],ot.at[1]);Le>0&&Le<ut&&f(qe,Le,ot.width,ot.height,-Dt)}for(const ot of E0.climbers.filter(Le=>Le.wall===fe.id&&Le.segment===ze-1)){const Le=ot.side==="west"?1:-1;s.push({p:X(qe,ot.from,Le*Dt),q:X(qe,ot.to,Le*Dt),n:[Le*qe.cx,Le*qe.cz],top:ot.height+.24,base:ot.height*.46})}if(fe.id===Yi&&ze===1){const ot=E0.sign;ot.plaques.forEach((Le,G)=>{const[O,K]=X(qe,ot.from+ot.plaqueWidth/2+G*(ot.plaqueWidth+ot.gap),-Dt);a.push({x:O,z:K,y:ot.y,nx:-qe.cx,nz:-qe.cz,text:Le,w:ot.plaqueWidth})})}}for(const fe of E0.facade){const ze=C0(O0(fe.face[0],fe.face[1]));for(const Ve of fe.boxes)ze(e.painted,Ve.along[0],Ve.along[1],-Ve.out[1],-Ve.out[0],Ve.y[0],Ve.y[1])}const[c,v]=X(e0,E0.lamp.s,E0.lamp.o);for(const[fe,ze,Ve]of[[.14,0,.24],[.063,.24,2.11],[.22,2.11,2.16],[.28,2.45,2.49],[.2,2.49,2.55],[.08,2.55,2.61]])e.ironB.obox(c,v,e0.ax,e0.az,fe,fe,ze,Ve);e.lantern.obox(c,v,e0.ax,e0.az,.17,.17,2.16,2.45);for(const fe of[-.09,.09])for(const ze of[-.09,.09]){const[Ve,ft]=X(e0,E0.lamp.s+fe,E0.lamp.o+ze);e.ironB.obox(Ve,ft,e0.ax,e0.az,.015,.015,2.16,2.46)}const{wall:u,pergola:d,steps:x}=h0,[M,w]=u.points,g=O0(M,w);Ks(e.painted,u.points,u.thickness,u.height),Ks(e.painted,u.points,u.thickness+.05,.14),f(g,u.door.along,u.door.width,u.door.height,u.thickness/2);const[k,S]=d.points,z=O0(k,S),A=fs(k,S),m=C0(z),P=d.depth/2,E=d.width/2;for(const fe of[0,A])m(e.ironG,fe-E/2,fe+E/2,-.05,.05,0,d.height),m(e.ironG,fe-E,fe+E,-.08,.08,0,.18),m(e.painted,fe-E,fe+E,-P,P,d.height-.1,d.height+.04);const W=new K0;W.moveTo(-.1,0),W.quadraticCurveTo(A/2,.36,A+.1,0),W.lineTo(A+.1,.13),W.quadraticCurveTo(A/2,.49,-.1,.13),W.closePath();const N=new mo(W,{depth:.094,bevelEnabled:!1,curveSegments:24});N.rotateY(-Math.atan2(z.az,z.ax));for(const fe of[-P,0,P-.094]){const ze=new Ue(N,o.painted),[Ve,ft]=X(z,0,fe);ze.position.set(Ve,d.height,ft),ze.castShadow=ze.receiveShadow=!0,t.add(ze)}for(let fe=0;fe<=12;fe++){const ze=fe/12,Ve=d.height+.105+.18*(1-(2*ze-1)**2);m(e.timberDark,ze*A-.022,ze*A+.022,-P-.06,P+.06,Ve,Ve+.05)}const F=vo.planter,R=ma;Ks(e.painted,[...R,R[0]],F.wall,F.height),e.coir.horizontal(R,F.height-.025);const ae=C0(Ho);ae(e.painted,0,x.risers[0],-.41,.41,-.04,.005),x.risers.forEach((fe,ze)=>{const Ve=x.risers[ze+1]??x.end,ft=y0*(ze+1)/x.count;ae(e.painted,fe,Ve,-.41,.41,0,ft),ae(e.terra,fe+.065,Ve,-.39,.39,ft,ft+.004)});const $=C0(Kt),Q=b0.gatewayAlong,I=b0.opening/2,U=.51+b0.height;for(const fe of[-1,1]){$(e.painted,Q-.15,Q+.15,fe*I,fe*(I+b0.pierWidth),0,U);for(let ze=0;ze<=9;ze++){const Ve=Q-.95+ze*.09;$(e.ironG,Ve-.01,Ve+.01,fe*.816,fe*.842,.54,U-.08)}for(const ze of[.54,.73,1.52,U-.3,U-.1])$(e.ironG,Q-.97,Q-.12,fe*.807,fe*.85,ze,ze+.03)}$(e.painted,Q-.15,Q+.15,-I-b0.pierWidth,I+b0.pierWidth,U,U+b0.headHeight),$(e.painted,Q-.2,Q+.2,-I-.33,I+.33,U+b0.headHeight,U+b0.headHeight+.07);const Z=vo.gateway,[ge,Ae]=Z.points,De=O0(ge,Ae),We=C0(De),tt=O0(vo.lane.from,vo.lane.to),at=-Ze(tt,...ge)[1]/(De.ax*tt.cx+De.az*tt.cz),[pt,nt]=Z.opening.map(fe=>at+fe),Xe=Z.pier;We(e.painted,0,pt,-.125,.125,0,Z.height),We(e.painted,nt,fs(ge,Ae),-.125,.125,0,Z.height);for(const fe of[pt-Xe.width,nt])We(e.painted,fe,fe+Xe.width,-.37/2,Xe.depth/2,0,Xe.height);We(e.painted,pt,nt,-.125,.125,Z.height,Xe.height),We(e.painted,pt-.46,nt+.46,-.23,.23,Xe.height,Xe.height+.1);for(let fe=0;fe<14;fe++)We(e.ironB,nt-.042,nt,.11+fe*.106,.126+fe*.106,.05,1.95);for(const fe of[.05,.88,1.92])We(e.ironB,nt-.046,nt,.11,1.51,fe,fe+.04)}const ma=[...vo.planter.ring,...h0.cap.ring.slice(1,-1).reverse()];function Ki(e){const o=Ee+.3,t=Ee+Uo+.12,a=ao/2+.04;for(const{side:s,bays:n}of Po){const r=(h,p,l,i,f,c,v)=>{const[u,d]=X(xe,(p+l)/2,s*(i+f)/2);h.obox(u,d,xe.ax,xe.az,l-p,f-i,c,v),c>0&&h.horizontal(bt(xe,p,l,s*i,s*f),c,!1)};for(const h of n)r(e.stucco,h-a-.005,h+a+.005,o-.005,t+.005,k0-.005,5.8),r(e.stucco,h-a-.005,h+a+.005,t-.06,t+.005,0,k0);r(e.stucco,.003,1.02,o-.005,Ee+1.005,k0-.005,5.76),r(e.painted,-.32,.035,Ee-.115,o+.018,0,.74),r(e.painted,-.33,.048,Ee-.126,o+.028,.74,.776)}}function Zi(e){const{from:o,to:t}=i0.lane,a=wt(o,[t[0]-o[0],t[1]-o[1]]),s=(S,z,A,m,P,E,W)=>{const[N,F]=X(a,(z+A)/2,(m+P)/2);S.obox(N,F,a.ax,a.az,A-z,P-m,E,W)};s(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),s(e.painted,19.43,19.71,-2.19,-.915,1.89,1.96);const{sill:n,height:r,width:h}=i0.gardenWindow,p=-1.5-h/2,l=-1.5+h/2,i=n+r;s(e.timberDark,19.675,19.715,p,l,n,i);for(let S=0;S<24;S++){const z=n+S*r/24;s(e.timberDark,19.713,19.73,p+.025,l-.025,z,z+r/24-.007)}s(e.painted,19.66,19.84,p-.045,l+.045,n-.075,n-.021),s(e.terra,19.66,19.855,p-.053,l+.053,n-.021,n+.005);for(let S=0;S<=6;S++){const z=p+.02+S*(h-.04)/6;s(e.ironG,19.782,19.802,z-.009,z+.009,n,i)}for(const S of[n+.05,i-.055]){s(e.ironG,19.798,19.822,p,l,S,S+.023);for(const z of[p+.02,l-.02])s(e.ironG,19.672,19.8,z-.012,z+.012,S,S+.023)}const f=X(a,18.55,1.16),c=X(a,19.55,.819),v=c[0]-f[0],u=c[1]-f[1],d=Math.hypot(v,u);e.painted.obox((f[0]+c[0])/2,(f[1]+c[1])/2,v/d,u/d,d,.119,0,.202),s(e.painted,19.985,20.099,.826,1.11,0,.201),s(e.painted,19.95,20.431,1.043,1.43,1.679,1.741),s(e.ironB,19.73,19.83,1.36,1.406,2.12,2.435),s(e.ironB,19.76,19.8,.947,1.377,2.364,2.395);const x=(S,z,A,m,P)=>s(S,19.78-z,19.78+z,.954-m,.954+m,A,P);x(e.ironB,.081,2.04,.081,2.066),x(e.ironB,.129,2.292,.129,2.316),x(e.ironB,.032,2.36,.032,2.431);const M=(S,z,A,m,P,E)=>{const W=(N,F,R,ae=0)=>{const $=N%4<2?1:-1,Q=(N+1)%4<2?1:-1,[I,U]=X(a,19.78+$*F-Q*ae,.954+Q*F+$*ae);return[I,R,U]};for(let N=0;N<4;N++)if(S.quad(W(N,A,z),W(N+1,A,z),W(N+1,P,m),W(N,P,m)),E)for(const F of[N,N+1]){const R=F===N?E:-E,ae=W(F,A+.002,z),$=W(F,A+.002,z,R),Q=W(F,P+.002,m,R),I=W(F,P+.002,m);R>0?e.ironB.quad(ae,$,Q,I):e.ironB.quad($,ae,I,Q)}};M(e.ceramic,2.065,.072,2.294,.112,.012),M(e.ironB,2.315,.121,2.369,.03,0),e.coir.obox((f[0]+c[0])/2+.15*a.cx,(f[1]+c[1])/2+.15*a.cz,v/d,u/d,d,.18,0,.174),s(e.coir,19.51,19.994,.864,1.34,0,.175),s(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),s(e.painted,10.625,10.885,2.37,2.58,2.01,2.075);const w=29.04,g=(S,z,A,m,P,E,W)=>s(S,w+z,w+A,m,P,E,W);g(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),g(e.painted,-.565,.565,1.925,2.04,.34,1.82),g(e.painted,-.63,.63,1.57,2.02,.055,.37),g(e.terra,-.657,.657,1.546,2.02,.37,.405),g(e.terra,-.475,.475,1.805,1.95,1.365,1.404),g(e.timberDark,-.44,.44,1.896,1.95,1.4,2.425);for(const S of[-.22,.22]){for(const z of[S-.194,S+.194])g(e.timberDark,z-.022,z+.022,1.853,1.904,1.403,2.43);for(const z of[1.403,1.889,2.377])g(e.timberDark,S-.175,S+.175,1.852,1.905,z,z+.052);for(let z=0;z<22;z++){const A=1.456+.039*z+(z>=11?.052:0),m=(P,E,W)=>{const[N,F]=X(a,w+S+P*.174,1.852+E*.048);return[N,A+.024*E+.01*W,F]};e.timberDark.quad(m(1,0,0),m(-1,0,0),m(-1,0,1),m(1,0,1)),e.timberDark.quad(m(-1,0,1),m(-1,1,1),m(1,1,1),m(1,0,1)),e.timberDark.quad(m(-1,0,0),m(1,0,0),m(1,1,0),m(-1,1,0))}}g(e.painted,-.6,.6,1.79,2.41,2.485,2.585);for(const S of[.46,1.14,1.98,2.39]){g(e.ironG,-.557,.557,1.606,1.629,S,S+.018);for(const z of[-.548,.548])g(e.ironG,z-.01,z+.01,1.615,1.932,S,S+.018)}const k=(S,z,A)=>{const[m,P]=X(a,w+S,z);return[m,A,P]};for(let S=0;S<11;S++){const z=(S-5)*.109,A=S%2===1,m=(E,W)=>{const N=A?20:1,F=(R,ae)=>{const $=Math.PI*(4*R/N+ae/2+.25);return k(z+.013*Math.cos($),1.608+.013*Math.sin($),E+(W-E)*R/N)};for(let R=0;R<N;R++)for(let ae=0;ae<4;ae++)e.ironG.quad(F(R,ae),F(R+1,ae),F(R+1,ae+1),F(R,ae+1))};if(!A){m(.4,2.409);continue}m(.4,1.526),m(1.654,2.409);const P=(E,W,N)=>{const F=Math.PI*E/8;return k(z+(.045+W)*Math.cos(F),N,1.59+(.069+W)*Math.sin(F))};for(let E=0;E<16;E++){for(const W of[1.598,1.618]){const N=W===1.618?E:E+1,F=2*E+1-N;e.ironG.quad(P(N,.008,W),P(F,.008,W),P(F,-.008,W),P(N,-.008,W))}for(const W of[-.008,.008]){const N=W<0?E:E+1,F=2*E+1-N;e.ironG.quad(P(N,W,1.618),P(F,W,1.618),P(F,W,1.598),P(N,W,1.598))}}}s(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function Qi(e,o){const{from:t,to:a}=i0.lane,s=wt(t,[a[0]-t[0],a[1]-t[1]]),n=(k,S,z)=>{const[A,m]=X(s,k,S);return new Y(A,z,m)},r=Ke(2461),h=new je,p=[],l=[],i=new Y(0,1,0),f=(k,S,z,A)=>{const m=S.clone().sub(k).normalize(),P=new Y(-s.cx,0,-s.cz).cross(m).normalize(),E=m.clone().cross(P),W=(R,ae,$)=>{const Q=$*Math.PI/3;return R.clone().addScaledVector(P,ae*Math.cos(Q)).addScaledVector(E,ae*Math.sin(Q)).toArray()},N=k.clone().addScaledVector(m,-z*.55),F=S.clone().addScaledVector(m,A*.55);for(let R=0;R<6;R++)h.quad(W(N,z,R),W(N,z,R+1),W(F,A,R+1),W(F,A,R))},c=(k,S)=>{f(k,S,.007,.002);for(let z=0;z<9;z++){const A=k.clone().lerp(S,.2+.1*z),m=z*2.4+r()*.5,P=new Y(Math.cos(m),r()-.53,Math.sin(m)).normalize(),E=new so().setFromUnitVectors(i,P);E.multiply(new so().setFromAxisAngle(i,r()*Math.PI));const W=.061+.047*r();p.push(new a0().compose(A,E,new Y(W,W,W))),l.push(new Ce(.066,.147,.031).multiplyScalar(.58+r()*.83))}},v=(k,S,z)=>{const A=new As(k),m=6*(k.length-1),P=A.getPoints(m),E=new Y(-s.cx,0,-s.cz),W=P.map((N,F)=>{const R=A.getTangent(F/m),ae=E.clone().cross(R).normalize(),$=R.clone().cross(ae),Q=ps.lerp(S,z,F/m)*(1+.06*Math.cos(1.2*F));return Array.from({length:10},(I,U)=>{const Z=U*Math.PI/5+.016*F,ge=Q*(1+.09*Math.cos(3*Z+.13*F));return N.clone().addScaledVector(ae,ge*Math.cos(Z)).addScaledVector($,ge*Math.sin(Z)).toArray()})});for(let N=1;N<W.length;N++){const F=W[N-1],R=W[N];for(let ae=0;ae<10;ae++)h.quad(F[ae],F[(ae+1)%10],R[(ae+1)%10],R[ae])}return P},u=n(28.33,1.875,1.015),d=v([n(28.28,1.83,0),n(28.29,1.87,.48),n(28.31,1.89,.82),u,n(28.43,1.84,1.19),n(28.47,1.79,1.36),n(28.46,1.81,1.58),n(28.41,1.84,1.74),n(28.34,1.87,1.88)],.064,.026),x=[v([u,n(28.27,1.89,1.14),n(28.2,1.87,1.23),n(28.03,1.85,1.26),n(27.79,1.82,1.39)],.044,.019),v([d[24],n(28.49,1.77,1.24),n(28.53,1.73,1.37)],.022,.006),v([d[48],n(28.23,1.86,1.93),n(28.06,1.85,2.04),n(27.94,1.82,2.18),n(27.81,1.81,2.42)],.029,.012),v([d[43],n(28.43,1.78,1.96),n(28.39,1.76,2.11),n(28.32,1.79,2.32)],.019,.005),v([d[17],n(28.33,1.78,.99),n(28.24,1.77,1.15)],.015,.005)];for(const k of x)for(let S=0;S<7;S++){const z=k[Math.round((k.length-1)*(.13+.14*S))],A=new Y((r()-.5)*.27,r()*.22-.075,(r()-.5)*.27);c(z,z.clone().add(A).addScaledVector(new Y(s.cx,0,s.cz),-.105))}for(let k=0;k<13;k++){const S=18.65+.1*k,z=Math.max(1.04,1.32-.341*(S-18.55)),A=n(S,z,.15),m=n(S,z,.35+r()*.09);f(A,m,.016,.011);for(let P=0;P<11;P++){const E=P*2.4+r()*.3,W=n(S+.105*Math.cos(E),z+.15*Math.sin(E),.43+r()*.21);c(A.clone().lerp(m,.35+.065*P),W)}}const M=new l0;M.setAttribute("position",new vt([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),M.setAttribute("uv",new vt([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),M.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),M.computeVertexNormals();const w=new za(M,o.leaves,p.length);p.forEach((k,S)=>{w.setMatrixAt(S,k),w.setColorAt(S,l[S])});const g=new Ue(h.build(),o.bark);g.name="elena-grille-cane",w.name="elena-grille-leaves";for(const k of[g,w])k.castShadow=k.receiveShadow=!0,e.add(k)}class Qt{constructor(o,t,a=!0){re(this,"mats",[]);re(this,"cols",[]);this.geo=o,this.mat=t,this.cast=a}add(o,t){this.mats.push(o.clone()),this.cols.push(t.clone())}build(o){if(!this.mats.length)return null;const t=new za(this.geo,this.mat,this.mats.length);for(let a=0;a<this.mats.length;a++)t.setMatrixAt(a,this.mats[a]),t.setColorAt(a,this.cols[a]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=o,t.computeBoundingSphere(),t}}function as(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],t=[],a=[],s=[];for(const[h,p]of o)t.push(h,p,-Math.abs(h)*.35),a.push(h/e+.5,p),s.push(0,0,1);const n=[];for(let h=1;h<o.length-1;h++)n.push(0,h,h+1);const r=new l0;return r.setAttribute("position",new vt(t,3)),r.setAttribute("normal",new vt(s,3)),r.setAttribute("uv",new vt(a,2)),r.setIndex(n),r.computeVertexNormals(),r}function Qs(e=.16,o=.5){const t=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],a=[],s=[];for(const[h,p]of t)a.push(h,p,-Math.abs(h)*o-p*p*.12),s.push(h/e+.5,p);const n=[];for(let h=1;h<t.length-1;h++)n.push(0,h,h+1);const r=new l0;return r.setAttribute("position",new vt(a,3)),r.setAttribute("uv",new vt(s,2)),r.setIndex(n),r.computeVertexNormals(),r}function Js(e=3){const o=[],t=[],a=[];for(let n=0;n<e;n++){const r=n/e*Math.PI*2,h=o.length/3,p=[[0,0,0]];for(let l=0;l<=6;l++){const i=(l/6-.5)*1.6,f=1-Math.abs(i)*.3,c=r+i*.55;p.push([Math.cos(c)*f,Math.sin(c)*f,.25+Math.abs(i)*.1])}for(const l of p)o.push(l[0],l[2],l[1]),t.push(.5+l[0]*.5,.5+l[1]*.5);for(let l=1;l<p.length-1;l++)a.push(h,h+l,h+l+1)}const s=new l0;return s.setAttribute("position",new vt(o,3)),s.setAttribute("uv",new vt(t,2)),s.setIndex(a),s.computeVertexNormals(),s}function Ji(e=22,o=.75){const t=[],a=[],s=[],r=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),a.push(.45,0,.55,0,.55,.3,.45,.3),s.push(r,r+1,r+2,r,r+2,r+3);for(let p=0;p<e;p++){const l=(p/(e-1)-.5)*Math.PI*1.25,i=Math.sin(l),f=Math.cos(l),c=o*(.94+.06*Math.cos(8.4*p)),v=t.length/3,u=x=>-x*x*(.14+.04*Math.sin(4*p))*(.6+Math.abs(l)),d=4;for(let x=0;x<=d;x++){const M=x/d,w=M*c,g=[.003,.021,.018,.014,.004][x],k=i*w,S=.55+f*w,z=u(M)+Math.abs(i)*.05*M;t.push(k-f*g,S+i*g,z,k,S,z+g*.52,k+f*g,S-i*g,z-g*.15),a.push(0,M,.5,M,1,M)}for(let x=0;x<d;x++)for(let M=0;M<2;M++){const w=v+x*3+M;s.push(w,w+1,w+4,w,w+4,w+3)}}const h=new l0;return h.setAttribute("position",new vt(t,3)),h.setAttribute("uv",new vt(a,2)),h.setIndex(s),h.computeVertexNormals(),h}function ec(e=2.6,o=34){const t=[],a=[],s=[],n=l=>new Y(0,e*(.42*Math.sin(l*Math.PI*.62)-.3*l*l),-l*e),r=l=>n(Math.min(1,l+.01)).sub(n(Math.max(0,l-.01))).normalize();{const i=t.length/3;for(let f=0;f<=14;f++){const c=f/14,v=n(c),u=.035*(1-c*.8);t.push(v.x-u,v.y+.01,v.z,v.x+u,v.y+.01,v.z),a.push(.45,c,.55,c)}for(let f=0;f<14;f++){const c=i+f*2;s.push(c,c+1,c+3,c,c+3,c+2)}}const h=new Y(0,1,0);for(let l=0;l<o;l++){const i=.1+l/o*.88,f=n(i),c=r(i);for(const v of[-1,1]){const u=(.7*Math.sin(Math.min(1,i*1.05+.08)*Math.PI)+.14)*(.9+.2*((l*7+(v>0?3:0))%5)/5),d=new Y(v*.78,.3-i*.35,0).addScaledVector(c,.5).normalize(),x=t.length/3,M=3;for(let w=0;w<=M;w++){const g=w/M,k=f.clone().addScaledVector(d,u*g).addScaledVector(h,-.22*u*g*g),S=.042*(1-g*.75);t.push(k.x-c.x*S,k.y-c.y*S,k.z-c.z*S,k.x+c.x*S,k.y+c.y*S+.004,k.z+c.z*S),a.push(0,g,1,g)}for(let w=0;w<M;w++){const g=x+w*2;s.push(g,g+1,g+3,g,g+3,g+2)}}}const p=new l0;return p.setAttribute("position",new vt(t,3)),p.setAttribute("uv",new vt(a,2)),p.setIndex(s),p.computeVertexNormals(),p}const ga=new a0,Ms=new so,hn=new D1,fn=new Y,Ss=new Y;function st(e,o,t,a,s,n,r,h,p){hn.set(s,n,r,"YXZ"),Ms.setFromEuler(hn),fn.set(o,t,a),Ss.set(h,h,h),ga.compose(fn,Ms,Ss),e.add(ga,p)}function Et(e,o=0){return o===1?new Ce(T(e,.04,.075),T(e,.12,.2),T(e,.03,.055)):o===2?new Ce(T(e,.09,.15),T(e,.18,.27),T(e,.045,.08)):new Ce(T(e,.05,.11),T(e,.15,.27),T(e,.03,.065))}function N0(e){return new Ce(T(e,.55,.78),T(e,.015,.05),T(e,.2,.36))}function tc(e,o,t,a,s=[]){const n=new Zt;n.name="foliage";const r=Ke(20261212),h=new Qt(as(),e.leaves),p=new Qt(as(.55),e.leaves),l=new Qt(as(.7),e.leaves),i=new Qt(Js(3),e.bracts),f=new Qt(Js(5),e.bracts,!1),c=new Qt(Ji(),e.fronds),v=new Qt(ec(),e.fronds),u=new Qt(Qs(.16),e.fronds),d=new Qt(Qs(.05,.2),e.leaves,!1),x=[],M=[],w=new Qt(Js(3),e.bracts,!1),g=new Qt(as(.5),e.bark,!1),k=new Qt(Qs(.035,.15),e.leaves,!0),S=Ke(4242),z=new je,A=[],m=[],P=[],E=[],W=[],N=[],F=Math.max(.3,t),R=(y,b,D,q,_,L,j,B,J=A)=>{const H=Math.hypot(q-y,_-b,L-D),ne=new Yt(B,j,H,7,1,!0);ne.translate(0,H/2,0);const ke=new Y(q-y,_-b,L-D).normalize();ne.applyQuaternion(new so().setFromUnitVectors(new Y(0,1,0),ke)),ne.translate(y,b,D),J.push(ne)},ae=(y,b)=>.055*Math.sin(18*y.x+13*y.y+22*y.z+b),$=(y,b,D,q,_)=>{const L=new ds(q,q>.3?2:1),j=L.getAttribute("position");for(let B=0;B<j.count;B++){const J=new Y().fromBufferAttribute(j,B),H=1+ae(J,y);j.setXYZ(B,J.x*H,J.y*H*_,J.z*H)}L.translate(y,b,D),x.push(L)},Q=(y,b,D,q,_,L,j=h,B=.09,J,H=r)=>{$(y,b,D,q*.94,.85);const ne=Math.round(_*F);for(let ke=0;ke<ne;ke++){const oe=H()*2-1,pe=H()*Math.PI*2,be=q*(.79+.14*Math.cbrt(H())),Me=Math.sqrt(1-oe*oe)*Math.cos(pe),Re=Math.sqrt(1-oe*oe)*Math.sin(pe),Ge=y+Me*be,Ne=b+oe*be*.85,He=D+Re*be;if(!(Ne<.02))if(J&&H()<J.frac)st(J.sc,Ge,Ne,He,H()*6,H()*6,H()*6,J.size*T(H,.7,1.3),J.col());else{const Oe=Math.atan2(Me,Re);st(j,Ge,Ne,He,Math.acos(Math.max(-1,Math.min(1,oe)))+T(H,-.5,.5),Oe+T(H,-.6,.6),T(H,-.6,.6),B*T(H,.75,1.25),Et(H,L))}}};for(const y of s){const b=y.hall?vs([h.mats,h.cols,x]):void 0;Q(y.x,y.y,y.z,y.r,Math.round(y.n*1.6),1,h,.092,y.flower==="red"?{col:()=>new Ce(.72,T(r,.01,.05),.03),frac:.14,sc:f,size:.032}:void 0),b==null||b()}const I=Ke(2520),U=(y,b,D,q,_,L,j,B)=>{const J=we+(q+D)/2,[H,ne]=X(xe,y,b),ke=we+D+.04;R(H,we+(y===8.25?.43:.28),ne,H,ke,ne,.029,.019);for(const Ge of[-1,1]){const[Ne,He]=X(xe,y+_*Ge*.45,b+L*Ge*.4);R(H,ke,ne,Ne,J,He,.017,.007)}const oe=new ds(1,4),pe=oe.getAttribute("position"),be=Ge=>Math.sign(Ge)*Math.pow(Math.abs(Ge),y===8.25?.72:.51);for(let Ge=0;Ge<pe.count;Ge++){const Ne=pe.getX(Ge),He=pe.getY(Ge),Oe=pe.getZ(Ge),rt=Math.sin(Ne*7+He*6+Oe*5+y*b),Je=y===8.25?1+.095*rt+.075*Math.cos(10*Oe-5*Ne+b)+.08*He:1+.047*rt,[lt,Mt]=X(xe,y+be(Ne)*_*Je,b+j*He+be(Oe)*L*Je*(.94+.1*He));pe.setXYZ(Ge,lt,J+(be(He)*Je+j*Oe*2)*(q-D)/2,Mt)}oe.computeVertexNormals(),x.push(oe);const Me=new Y,Re=new Y;for(let Ge=0;Ge<B*F;Ge++){const Ne=Math.floor(I()*pe.count/3)*3;Me.fromBufferAttribute(pe,Ne).lerp(Re.fromBufferAttribute(pe,Ne+1),I()),Me.lerp(Re.fromBufferAttribute(pe,Ne+2),I()**2);const He=Math.atan2(Me.x-H,Me.z-ne)+T(I,-.85,.85),Oe=Math.PI/2-(Me.y-J)*1.8+T(I,-.7,.7),rt=ps.smoothstep((Me.y-J)/(q-D),.11,.46),Je=Et(I,1).multiplyScalar(T(I,.55,1.22)+(Me.y-J)*.45);y===8.25&&Je.multiplyScalar(.57+.23*rt),Je.multiply(new Ce(.71+1.85*rt,.77+1.21*rt,.78+.24*rt)),st(h,Me.x,Me.y,Me.z,Oe,He,I()*6.28,T(I,.055,Ge%9===0?.19:.12),Je)}};U(8.25,-1,.49,1.36,.41,.42,-.065,1450),U(8.25,1,.47,1.16,.42,.47,.087,1450),U(9.55,-.91,.34,1.22,.72,.31,-.02,1300),U(10.08,.92,.35,1.37,.73,.37,.02,1550),U(11.15,-.93,.35,1.36,.73,.3,.015,1300),U(11.55,.94,.35,1.48,.68,.36,-.03,1500);const Z=Ke(2202),[ge,Ae]=X(xe,9.66,-.94),De=we+1.99,[We,tt]=X(xe,9.636,-.93);R(We,we+.28,tt,ge,De,Ae,.055,.034);const at=new Sn(1,1,1,9),pt=at.getAttribute("position");for(let y=0;y<pt.count;y++){const b=Math.floor(y/2)/9;pt.setXYZ(y,pt.getX(y)*.043*(1-b**3),.26*b-1.06*b*b,.45*(1-(1-b)**2))}at.computeVertexNormals();const nt=new Qt(at,e.fronds),Xe=Ke(2519);for(let y=0;y<86;y++){const b=y%5===0,D=b?T(Xe,-1.65,-1.16):T(Xe,-.41,.18),q=y*2.4,_=T(Xe,-.42,.42),L=b?T(Xe,.39,.69):T(Xe,.7,1.14),B=-(xe.cx*Math.sin(q)+xe.cz*Math.cos(q))*(.45*Math.cos(D)-.8*Math.sin(D)),J=(gt.hw-.97)/Math.max(.01,B);st(nt,ge,De,Ae,D,q,_,Math.min(L,J),Et(Xe,2).multiplyScalar(T(Xe,.32,1.02)))}for(let y=0;y<290;y++)Z();for(const y of[-1,1]){const[b,D]=X(xe,y<0?11.15:11.55,y*.94),q=we+2.44;R(b,we+.25,D,b,q,D,.046,.025);for(let _=0;_<8;_++){const L=_===0,j=T(Z,10,12.8),B=y*T(Z,.23,1),J=T(Z,3.24,3.61),[H,ne]=L?X(xe,y<0?10.48:11.06,y<0?-.17:.09):X(xe,j,B),ke=L?y<0?3.5:3.38:J;R(b,q,D,H,ke,ne,.021,.006),Q(H,ke,ne,T(Z,.24,.43),240,2,h,.12,{col:()=>N0(Z),frac:.027,sc:i,size:.054},Z)}}const fe=Ke(2521);for(const y of[-1,1]){const[b,D]=X(xe,y<0?11.15:11.55,y*.94),[q,_]=X(xe,y<0?10.35:10.83,y*.17),L=we+2.75;R(b,we+2.44,D,q,L,_,.018,.009);for(let j=0;j<7;j++){const B=.22+.13*j,J=[b+(q-b)*B,L-.31*(1-B),D+(_-D)*B],H=y<0?10.5:11,[ne,ke]=X(xe,H+T(fe,-.32,.32),y*(.64-.79*B+T(fe,-.14,.14))),oe=T(fe,2.82,3.13);R(...J,ne,oe,ke,.008,.002);for(let pe=0;pe<56*F;pe++){const be=T(fe,.18,1);st(h,J[0]+be*(ne-J[0]),J[1]+be*(oe-J[1]),J[2]+be*(ke-J[2]),T(fe,.3,2.95),pe*2.4,fe()*6.28,T(fe,.068,.145),Et(fe,2).multiplyScalar(T(fe,.7,1.65)))}}}for(const y of[-1,1]){const b=Tt.a0+(y<0?1.7:1.1),[D,q]=X(xe,b,y*(Tt.path+.14)),_=we+.49;R(D,we,q,D,_,q,.032,.019);for(let L=0;L<5;L++){const[j,B]=X(xe,b+T(Z,-.35,.35),y*T(Z,.5,1.02)),J=_+T(Z,.08,y<0?.86:.49);R(D,_,q,j,J,B,.014,.005),Q(j,J,B,T(Z,.18,.32),118,2,h,.115,void 0,Z)}}const ze=Ke(3164);for(let y=0;y<7;y++){const b=1.45+y*.64,D=-145.1-.5036*b-1.32,q=52.7-.864*b+.77,_=T(ze,.39,.7);R(D,0,q,D,_,q,.095,.073);for(let L=0;L<19;L++){const j=T(ze,.2,1.32),B=y===0&&L===2;st(c,D,_,q,B?-.72:-j,2.4*L+y+(B?.66:0),0,T(ze,.51,.86),Et(ze,2))}}for(const y of[-1,1])for(const b of[1.3,2.2,4.7,5.6,6.5,7.4]){const[D,q]=X(Pt,b,y*.97);for(const _ of[-.23,0,.23])for(let L=0;L<32;L++)st(u,D+_*Pt.ax,.313,q+_*Pt.az,-T(ze,.18,1.35),2.4*L,0,T(ze,.25,.49),Et(ze,2).multiplyScalar(L%4?1:2.4))}const Ve=Na.trees[0],[ft,qe]=Ve.point;R(ft,0,qe,ft,1.55,qe,.068,.044),Q(ft,1.65,qe,.65,820,1,h,.08),W.push({x:ft,z:qe,r:.14});const ut=(y=!1)=>vs([...[h,p,l,i,f,c,v,u,d,w,g,k].flatMap(b=>[b.mats,b.cols]),...y?[]:[W,N],x,M,A,P,E,z.idx]),Dt=o.beds;for(let y=0;y<Dt.length;y++){const b=Dt[y];if(b.width<.3)continue;const[D,q]=Ze(e0,b.x,b.z),_=D>.7&&D<2.2&&q<0&&q>-1.55,[L,j]=Ze(xe,b.x,b.z),J=b.lane==="elena-north"&&Math.abs(L+2.86)<.12&&Math.abs(j)<2.42?ut(!0):b.lane==="cervantes"&&(_||aa(b.x,b.z))?ut():void 0,H=Dt[y-1];H&&H.lane===b.lane&&Math.hypot(H.x-b.x,H.z-b.z)<.9;const ne=Math.floor(b.s/6.5)+(b.nx>0?100:0),ke=Ke(ne*7919+b.lane.length*31)(),oe=b.width;{const pe=Math.min(.42,oe*.55),be=[new Ce(.85,.8,.72),new Ce(.75,.22,.42),new Ce(.45,.3,.75),new Ce(.9,.55,.08)][Math.floor(Ke(ne*31+7)()*4)];oe>.8&&y%3===1&&Q(b.x,.45,b.z,Math.min(.5,oe*.4),180,0,h,.08),Q(b.x,.18,b.z,pe,150,0,h,.07,{col:()=>be.clone().multiplyScalar(T(r,.8,1.1)),frac:.16,sc:f,size:.026})}{const pe=b.lane==="garden"?we:0,be=-b.nz,Me=b.nx;if(y%2===0&&oe>.35){const Ge=new ls(1,12,6,0,Math.PI*2,0,Math.PI/2);Ge.scale(Math.min(.6,oe*.6),.2+.06*S(),.45),Ge.rotateY(Math.atan2(b.nx,b.nz)),Ge.translate(b.x,pe+.08,b.z),M.push(Ge);const Ne=Ke(y*977+ne)();if(Ne<.5){const He=Math.min(.62,oe*.5)*T(S,.85,1.15);if(Q(b.x,pe+.14+He*.75,b.z,He,560,0,h,.095,S()<.35?{col:()=>new Ce(.9,.86,.8),frac:.06,sc:f,size:.02}:void 0,S),b.lane==="elena-north"&&b.nx<0&&Math.abs(b.s-29.25)<.1){const Oe=Ke(2461),rt=new Y(0,1,0);for(let Je=0;Je<Math.round(560*Math.sqrt(F));Je++){const lt=T(Oe,-.63,1),Mt=Oe()*Math.PI*2,qt=Math.sqrt(1-lt*lt),It=new Y(qt*Math.cos(Mt),lt,qt*Math.sin(Mt)),Nt=It.clone().multiplyScalar(.94*He);Nt.multiplyScalar(.94+ae(Nt,b.x));const ro=new Y(b.x+Nt.x,pe+.14+He*.75+.85*Nt.y,b.z+Nt.z);for(let x0=0;x0<4;x0++){const A0=Mt+2.4*x0,Ao=It.clone().add(new Y(.71*Math.cos(A0),T(Oe,-.28,.68),.71*Math.sin(A0))).normalize();Ms.setFromUnitVectors(rt,Ao).multiply(new so().setFromAxisAngle(rt,Oe()*Math.PI)),Ss.setScalar(T(Oe,.082,.132)),p.add(ga.compose(ro,Ms,Ss),Et(Oe,1).multiplyScalar(T(Oe,.72,1.62)))}}}}else if(Ne<.72){const He=Ne>.56,Oe=Math.round(120*F);for(let rt=0;rt<Oe;rt++){const Je=S()*Math.PI*2,lt=Math.sqrt(S())*Math.min(.32,oe*.4),Mt=b.x+Math.cos(Je)*lt,qt=b.z+Math.sin(Je)*lt,It=T(S,.5,.9)*(1-lt*.8),Nt=new Ce(T(S,.12,.2),T(S,.2,.28),T(S,.12,.18));st(k,Mt,pe+.1,qt,T(S,-.35,.35)+(lt>.2?.2:0),S()*6.3,T(S,-.3,.3),It,Nt),He&&S()<.45&&st(f,Mt+T(S,-.03,.03),pe+.1+It*.95,qt+T(S,-.03,.03),S()*6,S()*6,S()*6,.022,new Ce(T(S,.32,.42),T(S,.2,.26),T(S,.62,.78)))}}else{for(let Oe=0;Oe<16;Oe++){const rt=Oe/16*Math.PI*2+S()*.3,Je=Oe<5?T(S,.15,.4):T(S,.6,1.15),lt=new Ce(T(S,.17,.22),T(S,.26,.32),T(S,.22,.27));st(u,b.x,pe+.16,b.z,-Je,rt,0,T(S,.75,1),lt)}W.push({x:b.x,z:b.z,r:.3})}}const Re=Math.round(T(S,2,6)*F);for(let Ge=0;Ge<Re;Ge++){const Ne=oe/2+.16+Math.pow(S(),2)*.4,He=T(S,-.35,.35),Oe=b.x-b.nx*Ne+be*He,rt=b.z-b.nz*Ne+Me*He;S()<.7?st(w,Oe,pe+.004,rt,-Math.PI/2+T(S,-.2,.2),S()*6.3,0,T(S,.025,.04),N0(S)):st(g,Oe,pe+.006,rt,-Math.PI/2+T(S,-.25,.25),S()*6.3,0,T(S,.05,.08),new Ce(T(S,.45,.6),T(S,.3,.4),T(S,.12,.18)))}}if(ke<.2){const pe=.75+.35*Ke(ne*13)(),be=new Lo(.62,pe,Math.min(oe,.95)*.9);be.lookAt(new Y(b.nx,0,b.nz)),be.translate(b.x,pe/2,b.z),x.push(be);const Me=340;for(let Re=0;Re<Me*F;Re++){const Ge=r(),Ne=T(r,-.3,.3),He=Math.min(oe,.95)*.45,Oe=Ge<.35?T(r,-He,He):(Ge<.7?-1:1)*(He-.002),rt=b.x-b.nz*Ne+b.nx*Oe,Je=b.z+b.nx*Ne+b.nz*Oe,lt=Ge<.35?pe-.002:T(r,.05,pe);st(p,rt,lt,Je,T(r,-1.5,1.5),r()*6.3,T(r,-1,1),.065*T(r,.8,1.2),Et(r,1))}}else if(ke<.62){if(y%2===0){const pe=Math.min(.55,oe*.55),be=ke<.52;Q(b.x,pe*.95,b.z,pe,160,0,h,.07,be?{col:()=>new Ce(T(r,.3,.4),T(r,.45,.55),T(r,.75,.9)),frac:.22,sc:f,size:.018}:{col:()=>new Ce(.75,T(r,.02,.06),.04),frac:.08,sc:f,size:.025})}}else if(ke<.8){if(y%2===0){const pe=Math.round(16*F);for(let be=0;be<pe;be++){const Me=r()*Math.PI*2,Re=T(r,.3,1.1);st(l,b.x+T(r,-.2,.2),T(r,.05,.3),b.z+T(r,-.2,.2),-Re,Me,0,T(r,.22,.38),Et(r,0))}}}else if(ke<.88&&y%6===0&&oe>.6){for(let pe=0;pe<3;pe++){const be=pe/3*Math.PI*2+r(),Me=T(r,.38,.5);Q(b.x+Math.cos(be)*.22,Me*.95+T(r,0,.25),b.z+Math.sin(be)*.22,Me,200,0,h,.075,{col:()=>new Ce(.9,.86,.78),frac:.05,sc:f,size:.02})}W.push({x:b.x,z:b.z,r:.35})}else Q(b.x,.18,b.z,.3,90,0,h,.07);J==null||J()}const Ct=y=>{const b=new As(y.map(([H,ne,ke])=>{const[oe,pe]=X(xe,H,ne);return new Y(oe,ke,pe)})),D=b.getLength(),q=y.length*3,_=10,L=new Aa(b,q,1,_),j=L.getAttribute("position"),B=L.getAttribute("normal"),J=new Y;for(let H=0;H<=q;H++){const ne=H/q;b.getPointAt(ne,J);const ke=b.getUtoTmapping(ne,ne*D)*(y.length-1),oe=Math.min(y.length-2,Math.floor(ke)),pe=ps.lerp(y[oe][3],y[oe+1][3],ke-oe);for(let be=0;be<=_;be++){const Me=H*(_+1)+be,Re=pe*(1+.075*Math.sin(6*Math.PI*be/_+3*ne));j.setXYZ(Me,J.x+Re*B.getX(Me),J.y+Re*B.getY(Me),J.z+Re*B.getZ(Me))}}return m.push(L),b},ot=Ke(2538);for(let y=0;y<22;y++){const b=2.45-y*.228,[D,q]=X(xe,-2.49+.01*b,b),_=T(ot,.275,.33);R(D,0,q,D,_,q,.022,.012,m),Q(D,_,q,.166,91,1,p,.061,void 0,ot);const[L,j]=X(xe,-3.18+.01*b,b);R(L,0,j,L,.145,j,.014,.007,m),Q(L,T(ot,.135,.235),j,.17,48,1,h,.081,void 0,ot)}const Le=Ke(22032),[G,O]=X(xe,-2.96,.36);for(let y=0;y<8;y++){const b=T(Le,-3.05,-2.82),D=.045+y*.084,[q,_]=X(xe,b,D),L=T(Le,.68,.85)-.28*Math.abs(D-.38);R(G,0,O,q,L,_,.017,.006,m);for(let j=0;j<3;j++){const B=.33+j*.23,[J,H]=X(xe,b+T(Le,-.055,.078),D+T(Le,-.045,.045)),ne=L*B+.105;R(G+(q-G)*B,L*B,O+(_-O)*B,J,ne,H,.006,.002,m),Q(J,ne,H,T(Le,.112,.156),52,j===2?2:1,h,.084,void 0,ot)}}{((q,_,L,j,B)=>{for(let J=0;J<B*F;J++){const H=S()*_,ke=(S()<.5?-1:1)*(L-.03-Math.pow(S(),3)*.4),oe=q.ox+q.ax*H+q.cx*ke,pe=q.oz+q.az*H+q.cz*ke;S()<.62?st(w,oe,j+.006,pe,-Math.PI/2+T(S,-.45,.45),S()*6.3,T(S,-.3,.3),T(S,.04,.065),N0(S).multiplyScalar(T(S,.85,1.25))):st(g,oe,j+.012,pe,-Math.PI/2+T(S,-.6,.6),S()*6.3,T(S,-.6,.6),T(S,.07,.11),new Ce(T(S,.42,.58),T(S,.28,.38),T(S,.1,.16)))}})(yt,Wt,ct,$e,64);const b=Ke(60613);((q,_,L,j,B,J)=>{for(let H=0;H<J;H++){const ne=T(b,_,L),oe=(H%2===0?-1:1)*(j-T(b,.28,.8)),pe=Math.round(T(b,7,15));for(let be=0;be<pe;be++){const Me=Math.pow(b(),.7)*T(b,.16,.32),Re=b()*Math.PI*2,Ge=ne+Math.cos(Re)*Me*1.6,Ne=Math.max(-j+.22,Math.min(j-.22,oe+Math.sin(Re)*Me)),He=q.ox+q.ax*Ge+q.cx*Ne,Oe=q.oz+q.az*Ge+q.cz*Ne;if(b()<.72)st(w,He,B+.006+be*4e-4,Oe,-Math.PI/2+T(b,-.3,.3),b()*6.3,T(b,-.25,.25),T(b,.075,.11),N0(b).multiplyScalar(T(b,1,1.3)));else{const Je=b()<.5?new Ce(T(b,.5,.62),T(b,.33,.42),T(b,.1,.15)):new Ce(T(b,.32,.42),T(b,.2,.26),T(b,.08,.12));st(g,He,B+.02,Oe,-Math.PI/2+T(b,-.7,.7),b()*6.3,T(b,-.9,.9),T(b,.11,.16),Je)}}}})(yt,1,Wt-.3,ct,$e,3)}for(const y of o.climbers){const b=y.q[0]-y.p[0],D=y.q[1]-y.p[1],q=Math.hypot(b,D);if(q<1)continue;const _=b/q,L=D/q,[j,B]=p0(...y.p),J=j>29&&j<29.6&&B<-1.7&&B>-2.1,H=j>8&&j<26.1&&Math.abs(B)<2.3||J?ut():void 0,[ne,ke]=Ze(xe,...y.p),oe=Math.hypot(ne+3.384,ke-2.459)<.05&&Math.abs(q-17.1)<.05&&Math.abs(y.top-1.95)<.01,pe=Math.max(1,Math.floor(q/3.2));for(let be=0;be<pe;be++){if(r()>.8&&y.base===void 0)continue;const Me=(be+.5)*(q/pe)+(y.base===void 0?T(r,-.6,.6):0),Re=y.base===void 0?T(r,1.4,2.6):q,Ge=y.p[0]+_*(y.stemAt??Me)+y.n[0]*.12,Ne=y.p[1]+L*(y.stemAt??Me)+y.n[1]*.12;if(a(Ge,Ne,.05))continue;const He=oe&&be===0?ut():void 0,Oe=0;R(Ge-y.n[0]*.06,Oe,Ne-y.n[1]*.06,Ge-y.n[0]*.04,y.top*.7,Ne-y.n[1]*.04,.045,.028);for(let Je=0;Je<2;Je++){const lt=T(r,-.5,.5);r(),R(Ge-y.n[0]*.04,y.top*.45,Ne-y.n[1]*.04,Ge+_*lt-y.n[0]*.03,y.top-T(r,.3,.6),Ne+L*lt-y.n[1]*.03,.018,.01)}const rt=Math.round(Re*62*F);for(let Je=0;Je<rt;Je++){const lt=T(r,-.5,.5)*Re,Mt=Math.pow(r(),.7),qt=y.top+.2-Mt*(y.base===void 0?Math.min(2.4,y.top*.85):y.top-y.base)*(.55+.45*Math.cos(lt*1.4));if(qt<.25)continue;const It=.08+T(r,0,.3)*(1-Mt*.6)+(qt>y.top-.25?T(r,-.35,.05):0),Nt=T(r,.14,.26),ro=r(),x0=Math.round(T(r,14,26)),A0=N0(r);ro<.25&&A0.setRGB(T(r,.42,.55),T(r,.01,.03),T(r,.08,.14));for(let Ao=0;Ao<x0+14;Ao++){const Ia=T(r,-1,1)*Nt,o1=T(r,-1,.6)*Nt,Ra=T(r,-.4,1)*Nt,Is=y.p[0]+_*(Me+lt+Ia)+y.n[0]*(It+Ra),Oo=qt+o1,Rs=y.p[1]+L*(Me+lt+Ia)+y.n[1]*(It+Ra);if(!(Oo<.15)&&!(a(Is,Rs,-.05)&&Oo<2))if(Ao<x0){const s1=A0.clone().multiplyScalar(T(r,.8,1.15));st(i,Is,Oo,Rs,r()*6,r()*6,r()*6,T(r,.045,.07),s1)}else st(h,Is,Oo,Rs,r()*6,r()*6,r()*6,T(r,.08,.12),Et(r,1))}}for(const Je of[1.2,2,2.8]){if(y.base!==void 0||Je>y.top-.15||Je<Oe+.3)continue;const lt=y.p[0]+_*Me+y.n[0]*.035,Mt=y.p[1]+L*Me+y.n[1]*.035;z.obox(lt,Mt,_,L,Re+.4,.008,Je-.004,Je+.004)}He==null||He(),N.push({x:Ge,z:Ne,kind:"cicada"})}if(oe){const be=Ke(2203),Me=Ke(22033),Re=(Ge,Ne,He=!1)=>{const Oe=Ct(Ge.map(([rt,Je],lt)=>{const[Mt,qt]=Ze(xe,y.p[0]+_*rt+y.n[0]*.094,y.p[1]+L*rt+y.n[1]*.094);return[Mt,qt,Je,Ne*.77**lt]}));for(let rt=1;rt<Ge.length;rt++)if(!(Ge[rt][1]<.9))for(let Je=0;Je<4;Je++){const lt=Oe.getPoint((rt-1+(Je+.85)/4)/(Ge.length-1)),Mt=(Je%2?-1:1)*T(Me,.065,.19),qt=T(Me,.032,.125),It=lt.clone().add(new Y(_*Mt+y.n[0]*qt,T(Me,-.14,.09),L*Mt+y.n[1]*qt));R(lt.x,lt.y,lt.z,It.x,It.y,It.z,.004,.0015,m);for(let Nt=0;Nt<Math.round(17*F);Nt++){const{x:ro,y:x0,z:A0}=lt.clone().lerp(It,be());He&&Nt%5===0&&st(i,ro,x0,A0,be()*6,be()*6,be()*6,.063,N0(be)),st(h,ro,x0,A0,T(be,.2,2.9),be()*6.28,be()*6.28,T(be,.082,.153),Et(be,1).multiplyScalar(T(be,.4,.95)))}}};Re([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),Re([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),Re([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),Re([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),Re([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),Re([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),Re([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),Re([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),Re([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),Re([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),Re([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}H==null||H()}const K=(y,b,D,q,_)=>{if(a(y,b,.3))return;const L=Ke(Math.round(y*1009+b*1709)),j=Ke(Math.round(b*1777+y*379)),B=new Y(y+T(L,-.14,.14),D*.49,b+T(L,-.14,.14));R(y,0,b,B.x,B.y,B.z,.16,.11);const J=_?6:5;for(let H=0;H<=J;H++){const ne=H*2*Math.PI/J+T(L,-.25,.25),ke=H===J?0:q*T(L,.36,.52),oe=new Y(y+Math.cos(ne)*ke,D*(H===J?.87:T(L,.65,.78)),b+Math.sin(ne)*ke);R(B.x,B.y,B.z,oe.x,oe.y,oe.z,.084,.043);for(let pe=0;pe<6;pe++){const be=ne+pe*2.4,Me=q*T(L,.11,.27),Re=oe.clone().add(new Y(Me*Math.cos(be),q*T(L,-.025,.21),Me*Math.sin(be)));R(oe.x,oe.y,oe.z,Re.x,Re.y,Re.z,.034,.012);const Ge=q*T(L,.14,.21);$(Re.x,Re.y,Re.z,Ge*.82,.84);for(let Ne=0;Ne<18;Ne++){const He=Ne*2.4+be,Oe=(Ne+.5)/9-1,rt=Math.sqrt(1-Oe*Oe),Je=new Y(Math.cos(He)*rt,Oe*.84,Math.sin(He)*rt).multiplyScalar(Ge),lt=Re.clone().addScaledVector(Je,.53),Mt=Re.clone().add(Je);R(Re.x,Re.y,Re.z,Mt.x,Mt.y,Mt.z,.011,.004);for(let qt=0;qt<Math.ceil(6+6*F);qt++){const It=Mt.clone().lerp(lt,j()*.42);st(h,It.x,It.y,It.z,T(j,.55,2.25),Math.PI/2-He+T(j,-1.35,1.35),T(j,-.75,.75),T(j,.1,.18),Et(j,pe%3===0?2:0))}}}}W.push({x:y,z:b,r:.3}),N.push({x:y,z:b,kind:"cicada"})},ee=(y,b,D)=>{const q=y+T(r,-.4,.4),_=b+T(r,-.4,.4);R(y,0,b,q,D,_,.26,.2,P),R(q,D-.6,_,q,D+.15,_,.3,.34,P);const L=26;for(let j=0;j<L;j++){const B=j%3===0,J=B?T(r,.35,.75):T(r,-.45,.1),H=j*2.399+r()*.25;st(v,q,D+(B?.12:0),_,J,H,T(r,-.15,.15),(B?.75:1)*T(r,.9,1.15),Et(r,2))}W.push({x:y,z:b,r:.35})},le=(y,b,D)=>{R(y,0,b,y,D*.3,b,.12,.1);const q=new Yt(.06,.5,D-.7,10,6),_=q.getAttribute("position");for(let j=0;j<_.count;j++){const B=_.getY(j)/(D-.7)+.5,J=Math.sin(Math.min(1,(1-B)*1.25)*Math.PI*.5)*.5+.04,H=Math.atan2(_.getZ(j),_.getX(j)),ne=J*(.9+.15*Math.sin(H*5+B*9));_.setXYZ(j,Math.cos(H)*ne,_.getY(j),Math.sin(H)*ne)}q.computeVertexNormals(),q.translate(y,.7+(D-.7)/2,b),x.push(q);const L=Math.round(1700*F);for(let j=0;j<L;j++){const B=r(),J=.6+B*(D-.6),H=.55*Math.sin(Math.min(1,(1-B)*1.25)*Math.PI*.5)*(.85+.25*r())+.05,ne=r()*Math.PI*2;st(p,y+Math.cos(ne)*H,J,b+Math.sin(ne)*H,T(r,-1.2,0),ne+Math.PI/2,T(r,-.5,.5),T(r,.13,.18),Et(r,1))}},[se,te]=X(xe,-2.93,-.24);if(!a(se,te,.3)){const y=Ke(22031);Ct([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),Ct([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);const b=Ke(22034);for(const D of[-1,1]){const q=D<0?-.88:.36,_=D<0?2.24:2.56;for(let L=0;L<5;L++){const j=T(y,-3.05,-2.42),B=D*(.32+L*.29),J=T(y,2.71,3.16),H=Ct([[-2.86,q,_,.033],[(j-2.86)/2,q*.45+B*.55,_+(J-_)*.37,.021],[j,B,J,.008]]),[ne,ke]=X(xe,j,B);Q(ne,J,ke,T(y,.26,.41),162,1,h,.155,void 0,b);const oe=H.getPoint(.64),[pe,be]=X(xe,j+.115,B+D*.09),Me=Math.max(2.45,J-.28);R(oe.x,oe.y,oe.z,pe,Me,be,.014,.003,m),Q(pe,Me,be,T(y,.124,.195),59,1,h,.14,void 0,b)}}}K(-149.3,37,4.6,2.6,!0),K(-147.2,42.8,4.2,2.4,!0),K(-168.46,11.7,6,3.4,!1),K(-163,15.9,5.2,3,!1),K(-175.35,7,4.4,3,!0),K(-157.2,61.8,4,2.2,!0),K(-139,47,5,3,!1),K(-166.5,79.7,4.2,2.4,!0);const ie=ut();ee(-188.4,75.6,9),ie();for(const[y,b,D]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])ee(y,b,D);for(const[y,b,D]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])le(y,b,D);const ce=(y,b,D)=>{for(let _=0;_<34;_++){const L=_/34,j=.15+L*1.15,B=new Ce(T(r,.1,.14),T(r,.2,.25),T(r,.15,.19));st(u,y,.04,b,-j,_*2.399+r()*.2,0,D*(1.05-L*.45)*T(r,.9,1.1),B)}W.push({x:y,z:b,r:.35*D+.2})},de=(y,b,D=1)=>{for(let q=0;q<12;q++){const _=r()*6.3,L=T(r,.1,.6);R(y,0,b,y+Math.sin(_)*Math.sin(L)*.5*D,Math.cos(L)*.5*D,b+Math.cos(_)*Math.sin(L)*.5*D,.012*D,.01*D),st(u,y+Math.sin(_)*Math.sin(L)*.5*D,Math.cos(L)*.5*D,b+Math.cos(_)*Math.sin(L)*.5*D,-L-.2,_,T(r,-.3,.3),T(r,.5,.75)*D,Et(r,0))}for(let q=0;q<4;q++){const _=y+T(r,-.25,.25),L=T(r,.85,1.1)*D,j=b+T(r,-.25,.25);R(y,0,b,_,L,j,.009*D,.005*D),st(f,_,L,j,0,r()*6,1.4,.06,new Ce(.8,.28,.03))}W.push({x:y,z:b,r:.4})};ee(-169.9,11.6,5.4),ee(-169.7,28.4,4.3),de(-178.87,26.5,2.4),de(-178.15,26.19,2.1),de(-172.2,28.4),ce(-178,28.1,.75),ce(-183.1,12.5,.9),ce(-169.4,12.2,.7);const me=(y,b,D,q,_,L,j=0)=>{const B=Math.hypot(D-y,q-b),J=(D-y)/B,H=(q-b)/B,ne=new Lo(B-j,_-.08,L-.1);ne.rotateY(-Math.atan2(H,J)),ne.translate((y+D-j*J)/2,(_-.08)/2,(b+q-j*H)/2),x.push(ne);const ke=Math.round(B*L*260*F);for(let oe=0;oe<ke;oe++){const pe=T(r,0,B-j),be=r();let Me=T(r,-.5,.5)*L,Re=T(r,.05,_);be<.4?Re=_+T(r,-.04,.02):Me=(be<.7?-.5:.5)*L+T(r,-.03,.03),st(p,y+J*pe-H*Me,Re,b+H*pe+J*Me,T(r,-1.5,1.5),r()*6.3,T(r,-1,1),.07*T(r,.8,1.2),Et(r,1))}for(let oe=.3;oe<B-j;oe+=.6)W.push({x:y+J*oe,z:b+H*oe,r:L*.5+.05})};for(const[y,b,D]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){me(...X(kt,y,1.23),...X(kt,b,1.23),D,.59);for(let q=y+.28;q<b;q+=.47){const[_,L]=X(kt,q,1.11);Q(_,D-.1,L,.24,95,0,h,.072,{col:()=>new Ce(.36,.45,.84),frac:.24,sc:f,size:.043})}}for(const y of[-1,1]){const b=X(Pt,-.3,y*1.6),D=X(Pt,-3.7,y*1.6);me(...b,...D,y>0?1.1:.74,.68)}me(Fe.x0+.6,Fe.z1-.55,Fe.x1-2.2,Fe.z1-.55,.85,.7),me(Fe.x0+.5,Fe.z0+.8,Fe.x0+.5,Fe.z1-2.6,.95,.7),me(Fe.x0+1.2,Fe.z0+.5,Fe.x1-3,Fe.z0+.5,.8,.6);{const y=Math.round(9e3*F);for(let b=0;b<y;b++){const D=T(r,Fe.x0+.9,Fe.x1-.3),q=T(r,Fe.z0+.9,Fe.z1-1);if(ca(D,q))continue;const _=new Ce(T(r,.05,.1),T(r,.12,.2),T(r,.025,.045));st(d,D,0,q,T(r,-.35,.35),r()*6.3,T(r,-.3,.3),T(r,.06,.11),_)}}for(const y of Na.trees.slice(1)){const[b,D]=y.point;R(b,0,D,b,y.trunk+.54,D,.065,.04),Q(b,y.trunk+y.crownHeight/2,D,y.crown/2,960,1,h,.076),W.push({x:b,z:D,r:.15})}for(const y of E0.cypresses)le(y.at[0],y.at[1],y.height);for(const y of No.planters){const b=(y.o[0]+y.o[1])/2;me(...X(e0,y.s[0],b),...X(e0,y.s[1],b),y.planting.height,.34);for(let D=y.s[0]+.2;D<y.s[1];D+=.37){const[q,_]=X(e0,D,b);Q(q,T(ze,1.14,1.38),_,.245,126,0,h,.068,{col:()=>new Ce(.85,.15,.025),frac:.12,sc:f,size:.044})}}for(const y of ys){const[b,D,q,_]=y;for(let L=0;L<3800*F;L++){const j=r(),B=r(),J=H=>(1-B)*(b[H]+(D[H]-b[H])*j)+B*(_[H]+(q[H]-_[H])*j);st(d,J(0),.098,J(1),T(r,-.38,.38),r()*6.28,0,T(r,.035,.076),Et(r,2))}}for(const y of[-1,1]){const[b,D]=X(mt,-1.55,y*1.34);for(let L=0;L<24;L++)st(l,b,$e+.08,D,-T(ze,.14,.83),L*2.4,0,T(ze,.65,1.42),Et(ze,0));const[q,_]=X(mt,Ht-1.65,y*.83);z.obox(q,_,1,0,.013,.013,2.82,3.46),Q(q,2.78,_,.36,325,1,h,.075);for(let L=0;L<6;L++){const j=L*2.39;for(let B=0;B<11;B++)st(h,q+Math.cos(j)*.22,2.73-B*.05,_+Math.sin(j)*.22,2.1,j+B,0,.135,Et(ze,0))}}ee(-122.57,81.95,7.1),K(-138.07,82.45,4.3,2.2,!0),K(-142.07,86.45,5.7,3.4,!1),K(-139.07,98.45,5.5,2.6,!1);for(const[y,b]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])de(y,b,2.6);me(-138.64,90.42,-134.84,98.71,1.44,.8);for(let y=0;y<32;y++){const b=y/32,D=-138.39+b*3.68,q=90.36+b*8.22;Q(D,T(ze,1.27,1.48),q,T(ze,.21,.32),90,1,h,.085,{col:()=>new Ce(.71,.024,.04),frac:.085,sc:f,size:.057})}me(-134.96,98.59,-136.61,99.59,1.42,.66);for(let y=0;y<9;y++)Q(-134.95-y*.2,1.37,98.66+y*.12,.235,80,1,h,.08,{col:()=>new Ce(.71,.024,.04),frac:.09,sc:f,size:.055});me(-135.95,83.3,-125,82.1,1.15,.65),me(-124.9,82.1,-118.3,83.5,1.14,.69),me(-118.2,86.22,-117.1,93.57,1.04,.85),me(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[y,b]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])de(y,b,2.38);K(-112.4,84.9,5.7,3.3,!1),ee(-111.8,89.3,8.7),le(-115.2,86.8,5.4);const ye=Ke(23612202);for(const y of[-1,1]){const b=(j,B,J)=>{const[H,ne]=X(xe,Tt.a0+j,y*B);return[H,we+J,ne]},D=b(.58,1.18,0),q=b(.26,1.09,1.19),_=b(.205,.99,2.28);R(...D,...q,.031,.019),R(...q,..._,.019,.013);const L=y>0?6:3;for(let j=0;j<L;j++){const B=.24+.77*j/(L-1),J=y>0&&(j===2||j===4||j===5),H=b(.095,B+.08,2.47+ye()*.055),ne=b(-.21,B,J?2.74+ye()*.26:2.45+ye()*.12);R(..._,...H,.01,.007),R(...H,...ne,.007,.004);const ke=b(-.25,B-.08,ne[1]-we-.16);R(...ne,...ke,.004,.002);for(const[oe,pe]of[[H,ne],[ne,ke]])for(let be=0;be<29*F;be++){const Me=ye(),Re=oe[0]+Me*(pe[0]-oe[0]),Ge=oe[1]+Me*(pe[1]-oe[1]),Ne=oe[2]+Me*(pe[2]-oe[2]);st(h,Re,Ge,Ne,ye()*3,be*2.4,ye()*6,T(ye,.064,.125),Et(ye,1).multiplyScalar(T(ye,.78,1.68))),J&&be%4===0&&st(i,Re,Ge,Ne,ye()*6,ye()*6,ye()*6,.078,N0(ye))}}}const ue=Ke(2361),Pe=(y,b,D=.065)=>{const[q,_]=X(xe,Tt.a1-D,y);return[q,we+b,_]},Se=Pe(-.74,.65),he=Pe(-.49,1.06);R(...Pe(-1.09,0,.2),...Se,.026,.018),R(...Se,...he,.018,.012);for(const y of[-.96,-.69,-.38,-.16,.31,.72,.94]){const b=Pe(y*.78-.13,T(ue,1.43,1.89)),D=Pe(y,T(ue,1.94,2.24),.1);R(...he,...b,.008,.005),R(...b,...D,.005,.002);for(let q=0;q<42*F;q++){const _=ue(),L=b[0]+_*(D[0]-b[0]),j=b[1]+_*(D[1]-b[1]),B=b[2]+_*(D[2]-b[2]);st(h,L,j,B,ue()*3,q*2.4,ue()*6,T(ue,.055,.098),Et(ue,1))}}const C=[h.build("leaves"),p.build("hedge-leaves"),l.build("big-leaves"),i.build("bougainvillea"),f.build("flowers"),c.build("fan-palms"),v.build("feather-palms"),u.build("blades"),d.build("lawn-tufts"),w.build("fallen-petals"),g.build("dry-leaves"),k.build("herbs"),nt.build("elena-straps")];if(z.vertexCount){const y=new Ue(z.build(),e.ironBlack);y.castShadow=!0,y.receiveShadow=!0,n.add(y)}for(const y of C)y&&n.add(y);const V=(y,b,D)=>{if(!y.length)return;const q=oo(y),_=new Ue(q,b);_.castShadow=!0,_.receiveShadow=!0,_.name=D,n.add(_)};return V(A,e.bark,"trunks"),m.length&&V(m,pa(new Ce(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),V(P,e.palmBark,"palm-trunks"),V(E,e.foliageCore,"hedge-cores"),V(x,e.foliageCore,"foliage-cores"),V(M,e.soilMound,"soil-mounds"),{group:n,obstacles:W,emitters:N}}function oo(e){const o=[],t=[],a=[],s=[];for(const r of e){const h=(r.index,r),p=o.length/3,l=h.getAttribute("position"),i=h.getAttribute("normal"),f=h.getAttribute("uv");for(let c=0;c<l.count;c++)o.push(l.getX(c),l.getY(c),l.getZ(c)),i?t.push(i.getX(c),i.getY(c),i.getZ(c)):t.push(0,1,0),f?a.push(f.getX(c),f.getY(c)):a.push(0,0);if(h.index)for(let c=0;c<h.index.count;c++)s.push(h.index.getX(c)+p);else for(let c=0;c<l.count;c++)s.push(p+c);r.dispose()}const n=new l0;return n.setAttribute("position",new vt(o,3)),n.setAttribute("normal",new vt(t,3)),n.setAttribute("uv",new vt(a,2)),n.setIndex(o.length/3>65535?new yn(s,1):new Mn(s,1)),n.computeBoundingSphere(),n}let t0=[],po=[];function L0(e,o,t,a,s=28){const n=new kn(e.map(([r,h])=>new zt(r,h)),s);return n.translate(o,t,a),n}function wa(e,o,t=0){for(const a of c0)if(j0(a,e,o).d<=a.hw+t)return!0;for(const a of _t)if(Ut(a,e,o,t))return!0;return e>Fe.x0-t&&e<Fe.x1+t&&o>Fe.z0-t&&o<Fe.z1+t}function oc(){const e=[];for(const t of c0)for(const a of oi(t,t.front))e.push([Vt(a)]);e.push([Vt(bt(xe,-2.6,$t+.01,-Ee-.3,Ee+.3))]);for(const{side:t,bays:a}of Po)for(const s of a)e.push([Vt(bt(xe,s-ao/2-.04,s+ao/2+.04,t*(Ee+.25),t*(Ee+Uo+.12)))]);e.push([Vt(bt(xe,gt.a0,gt.a1,-gt.hw,gt.hw))]),e.push([Vt(bt(xe,Tt.a0-.01,Tt.a1+.3,-1.7-.32,Tt.hw+.32))]),e.push([Vt(bt(yt,-1,Wt+1.05,-ct-.3,ct+.3))]),e.push([Vt([[Fe.x0,Fe.z0],[Fe.x1,Fe.z0],[Fe.x1,Fe.z1],[Fe.x0,Fe.z1]])]);for(const t of ys)e.push([Vt(t)]);e.push([Vt(Gn)]),e.push([Vt(bt(Ho,-.4,4.55,-.6,.6))]),e.push([Vt(bt(mt,-1.2,Ht+1.3,-1.65,1.65))]);const o=[];for(let t=0;t<20;t++)o.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return e.push([Vt(o)]),e}function Vt(e){const o=e.map(s=>[s[0],s[1]]),t=o[0],a=o[o.length-1];return(t[0]!==a[0]||t[1]!==a[1])&&o.push([t[0],t[1]]),o}function un(e,o,t){for(const a of e){if(!M0(o,t,a[0]))continue;let s=!1;for(let n=1;n<a.length;n++)M0(o,t,a[n])&&(s=!0);if(!s)return!0}return!1}function no(e){return(o,t,a,s,n,r,h)=>{const p=(t+a)/2,l=(s+n)/2,i=e.p[0]+e.d[0]*p+e.n[0]*l,f=e.p[1]+e.d[1]*p+e.n[1]*l;o.obox(i,f,e.d[0],e.d[1],Math.abs(a-t),Math.abs(n-s),r,h)}}function sc(e,o,t,a,s,n){const r=(v,u)=>[o.p[0]+o.d[0]*v+o.n[0]*u,o.p[1]+o.d[1]*v+o.n[1]*u],h=r(t,.02),p=r(a,.02),l=r(a,n),i=r(t,n),f=s-n*.38;e.awning.quad([h[0],s,h[1]],[i[0],f,i[1]],[l[0],f,l[1]],[p[0],s,p[1]]),e.awning.quad([i[0],f,i[1]],[i[0],f-.2,i[1]],[l[0],f-.2,l[1]],[l[0],f,l[1]]);const c=no(o);for(const v of[t+.05,a-.05])c(e.ironB,v-.01,v+.01,0,n,f-.02,f)}function ac(e,o,t,a,s){const n=no(o),r=s/2;z0(e,n,t,.85,a+.1,a+2.15),n(e.timberDark,t-r,t+r,0,.95,a-.12,a);for(const u of[t-r+.1,t,t+r-.1])n(e.timberDark,u-.05,u+.05,0,.85,a-.3,a-.12);n(e.timber,t-r,t+r,.88,.95,a+.95,a+1);for(let u=t-r+.04;u<=t+r-.03;u+=.12)n(e.ironB,u-.009,u+.009,.9,.92,a,a+.95);for(const u of[-1,1]){n(e.timber,t+u*r-.035,t+u*r+.035,0,.95,a+.95,a+1);for(let d=.08;d<.9;d+=.12)n(e.ironB,t+u*r-.009,t+u*r+.009,d-.009,d+.009,a,a+.95)}const h=(u,d)=>[o.p[0]+o.d[0]*u+o.n[0]*d,o.p[1]+o.d[1]*u+o.n[1]*d],p=a+2.55,l=h(t-r-.15,0),i=h(t+r+.15,0),f=h(t+r+.15,1.15),c=h(t-r-.15,1.15),v=Math.hypot(1.15,.42);e.roof.quadUV([c[0],p-.42,c[1]],[f[0],p-.42,f[1]],[i[0],p,i[1]],[l[0],p,l[1]],[0,0],[s+.3,0],[s+.3,v],[0,v]),e.soffit.quad([l[0],p-.05,l[1]],[i[0],p-.05,i[1]],[f[0],p-.46,f[1]],[c[0],p-.46,c[1]]),n(e.terra,t-r-.15,t+r+.15,1.08,1.15,p-.5,p-.42);for(const u of[-1,1])n(e.timberDark,t+u*(r+.05)-.05,t+u*(r+.05)+.05,0,1.05,p-.5,p-.42),n(e.timberDark,t+u*(r+.05)-.04,t+u*(r+.05)+.04,0,.08,p-1.1,p-.42)}function nc(){const e=document.createElement("canvas");e.width=e.height=128;const o=e.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let a=0;a<4;a++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const t=new Ps(e);return t.colorSpace=Pa,t.anisotropy=4,Be({key:"elena-lion",physical:!0,params:{map:t},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function ea(e,o,t,a,s=e.pane){const n=a-.51,[r,h]=X(o,t,0);for(const p of[-.077,.077])for(const l of[-.077,.077])_e(e.ironB,o,t+p-.006,t+p+.006,l-.006,l+.006,n,n+.245);if(o===xe){t0.push(L0([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],r,n+.202,h));for(const[f,c]of[[.252,.132],[.28,.084],[.345,.019]])t0.push(new Z0(c,.004,6,24).rotateX(Math.PI/2).translate(r,n+f,h));const p=bt(o,t-.074,t+.074,-.074,.074);for(let f=0;f<p.length;f++){const[c,v]=p[f],[u,d]=p[(f+1)%p.length];s.quad([c,n,v],[u,n,d],[u,n+.244,d],[c,n+.244,v])}e.ironB.horizontal(bt(o,t-.083,t+.083,-.083,.083),n+.244,!1);let l=bt(o,t-.09,t+.09,-.09,.09),i=n-.012;for(const[f,c]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const v=bt(o,t-f,t+f,-f,f);for(let u=0;u<4;++u){const d=(u+1)%4;e.ironB.quad([l[u][0],i,l[u][1]],[l[d][0],i,l[d][1]],[v[d][0],n-c,v[d][1]],[v[u][0],n-c,v[u][1]])}l=v,i=n-c}e.ironB.horizontal(l,i,!1)}else _e(e.pane,o,t-.074,t+.074,-.074,.074,n,n+.245);_e(e.ironB,o,t-.09,t+.09,-.09,.09,n-.012,n+.01),t0.push(L0([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],r,n+.245,h)),o===xe?t0.push(L0([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],r,n-.07,h)):t0.push(L0([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],r,n-.07,h))}function dn(e,o,t,a,s,n,r,h){const p=[o.d[0]*Math.cos(r)*h+o.n[0]*Math.sin(r),o.d[1]*Math.cos(r)*h+o.n[1]*Math.sin(r)],l=o.p[0]+o.d[0]*t+o.n[0]*.03,i=o.p[1]+o.d[1]*t+o.n[1]*.03,f=l+p[0]*(a/2),c=i+p[1]*(a/2),v=[p[0]*h,p[1]*h];e.timber.obox(f,c,v[0],v[1],a,.035,s,s+.06),e.timber.obox(f,c,v[0],v[1],a,.035,n-.06,n);for(const u of[-1,1])e.timber.obox(f+p[0]*u*(a/2-.025),c+p[1]*u*(a/2-.025),v[0],v[1],.05,.035,s,n);for(let u=s+.08;u<n-.08;u+=.055)e.timber.obox(f,c,v[0],v[1],a-.08,.026,u,u+.035)}function Xt(e,o,t,a,s,n,r,h=e.timber){o(h,t,t+.05,r,r+.035,s,n),o(h,a-.05,a,r,r+.035,s,n),o(h,t,a,r,r+.035,s,s+.06),o(h,t,a,r,r+.035,n-.06,n);for(let l=s+.08;l<n-.08;l+=.055)o(h,t+.04,a-.04,r+.005,r+.035-.004,l,l+.035)}function xa(e,o,t,a,s,n,r){const h=a/2+.06,p=.016;for(let l=t-h+.05;l<=t+h-.04;l+=.105)o(e.ironG,l-p/2,l+p/2,r-p,r,s-.02,n+.02);for(const l of[s+.05,(s+n)/2,n-.05])o(e.ironG,t-h,t+h,r-p*1.4,r+.004,l-.012,l+.012),o(e.ironG,t-h-.01,t-h+.01,.01,r,l-.01,l+.01),o(e.ironG,t+h-.01,t+h+.01,.01,r,l-.01,l+.01);for(let l=s+.2;l<n-.1;l+=.3)o(e.ironG,t-h-.008,t-h+.008,.02,r,l-.008,l+.008),o(e.ironG,t+h-.008,t+h+.008,.02,r,l-.008,l+.008);o(e.painted,t-h-.08,t+h+.08,0,r+.07,n+.03,n+.1),o(e.painted,t-h-.04,t+h+.04,0,r+.04,n+.1,n+.15),o(e.terra,t-h-.05,t+h+.05,0,r+.05,s-.1,s-.03)}let us=[];function Qn(e,o,t,a){e({obox:(n,r,h,p,l,i,f)=>us.push([n,r,f,a])},o-.01,o+.01,0,.002,t,t+.01)}function z0(e,o,t,a,s,n){const r=a/2;Qn(o,t,s-.11,r+.08);const h=.17;o(e.glass,t-r,t+r,-.02,.006,s,n),o(e.painted,t-r-.12,t-r,0,h,s-.02,n+.12),o(e.painted,t+r,t+r+.12,0,h,s-.02,n+.12),o(e.painted,t-r-.12,t+r+.12,0,h,n,n+.12),o(e.painted,t-r-.17,t+r+.17,0,h-.03,n+.12,n+.17),o(e.timberDark,t-.02,t+.02,0,.02,s,n),o(e.timberDark,t-r,t+r,0,.02,s+(n-s)*.62,s+(n-s)*.62+.04),o(e.terra,t-r-.14,t+r+.14,0,h+.07,s-.06,s),o(e.painted,t-r-.1,t+r+.1,0,h-.02,s-.11,s-.06)}function rc(e,o,t,a,s){const n=a/2,r=2.12,h=s()<.7?e.timber:e.timberDark;o(h,t-n,t+n,-.04,0,0,r);const p=a>1.15?2:1,l=a/p;for(let i=0;i<p;i++){const f=t-n+i*l;for(let c=0;c<3;c++){const v=.18+c*.64;o(h,f+.09,f+l-.09,0,.022,v,v+.52)}o(e.ironB,f+l*(i===0?.85:.15)-.015,f+l*(i===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,t-n-.09,t-n,-.04,.1,0,r+.09),o(e.timberDark,t+n,t+n+.09,-.04,.1,0,r+.09),o(e.timberDark,t-n-.09,t+n+.09,-.04,.1,r,r+.09),o(e.painted,t-n-.24,t-n-.09,0,.2,0,r+.24),o(e.painted,t+n+.09,t+n+.24,0,.2,0,r+.24),o(e.painted,t-n-.24,t+n+.24,0,.2,r+.09,r+.24),o(e.terra,t-n-.05,t+n+.05,0,.34,0,.11),o(e.ceramic,t+n+.32,t+n+.54,0,.015,1.55,1.72),o(e.coir,t-n+.08,t+n-.08,.36,.86,0,.018),o(e.timberDark,t-n+.06,t+n-.06,.34,.36,0,.02),o(e.painted,t-n-.4,t-n-.32,0,.025,1.18,1.28),o(e.painted,t-n-.385,t-n-.335,0,.012,1.28,2.2),s()<.55&&(o(e.ironG,t+n+.3,t+n+.58,0,.1,1,1.32),Qn(o,t+n+.44,1,.13),o(e.ironB,t+n+.34,t+n+.54,.1,.106,1.24,1.26))}function Jn(e,o,t,a){o(e.painted,t-.13,t+.13,0,.03,a-.08,a+.08);for(let s=-2;s<=2;s++)o(e.ironB,t-.1,t+.1,0,.035,a+s*.028-.006,a+s*.028+.006)}function ba(e,o,t,a){o(e.painted,t-.045,t+.045,.04,.13,.12,a-.15);for(let s=.6;s<a-.3;s+=1.2)o(e.ironB,t-.06,t+.06,0,.05,s,s+.03);o(e.painted,t-.05,t+.12,.04,.16,0,.14),o(e.painted,t-.11,t+.11,0,.2,a-.22,a-.12),o(e.painted,t+.16,t+.42,0,.09,.55,.88)}function ic(e,o,t){const a=no(o),s=o.len;if(s<2.4)return;const n=Math.max(1,Math.floor((s-.6)/2.7)),r=s/n,h=En.some(({facade:l})=>[o.p,o.q].every(([i,f])=>l.some(([c,v])=>Math.hypot(i-c,f-v)<.001))),p=o.H>4.5;for(let l=0;l<n;l++){const i=r*(l+.5),f=t(),c=f<.62&&t()<.55;!h&&f<.62?(z0(e,a,i,.8,1,2),c?(Xt(e,a,i-.41,i-.01,1.01,1.99,.03,e.shutterG),Xt(e,a,i+.01,i+.41,1.01,1.99,.03,e.shutterG)):(Xt(e,a,i-.98,i-.56,1.01,1.99,0,e.shutterG),Xt(e,a,i+.56,i+.98,1.01,1.99,0,e.shutterG))):!h&&f<.8&&(z0(e,a,i,.5,1.45,1.95),xa(e,a,i,.5,1.45,1.95,.1)),p&&t()<.85&&(z0(e,a,i,.8,3.55,4.75),t()<.5?(Xt(e,a,i-.98,i-.56,3.56,4.74,0,e.shutterG),Xt(e,a,i+.56,i+.98,3.56,4.74,0,e.shutterG)):(Xt(e,a,i-.41,i-.01,3.56,4.74,.03,e.timber),Xt(e,a,i+.01,i+.41,3.56,4.74,.03,e.timber))),t()<.3&&Jn(e,a,i+.9,.3)}s>3&&t()<.6&&ba(e,a,s-.25,o.H)}function cc(e,o,t,a,s){e.stucco.obox(o,t,1,0,.6,.48,a,a+s),e.painted.obox(o,t,1,0,.7,.58,a+s,a+s+.06);for(const n of[-1,1])e.painted.obox(o+n*.24,t,1,0,.1,.4,a+s+.06,a+s+.3);e.terra.obox(o,t,1,0,.8,.66,a+s+.3,a+s+.36),e.roof.obox(o,t,1,0,.74,.6,a+s+.36,a+s+.44)}function lc(e,o,t,a){z0(e,o,t,.85,a+.1,a+2.15),o(e.painted,t-.85,t+.85,0,.55,a-.1,a),o(e.ironB,t-.85,t+.85,.5,.54,a+.92,a+.96);for(let s=t-.82;s<=t+.83;s+=.11)o(e.ironB,s-.007,s+.007,.515,.53,a,a+.93);o(e.ironB,t-.86,t-.84,0,.54,a+.92,a+.96),o(e.ironB,t+.84,t+.86,0,.54,a+.92,a+.96)}function e1(e,o,t,a,s,n){o(e.ironB,t-.015,t+.015,0,.26,a+.33,a+.36),o(e.ironB,t-.04,t+.04,0,.02,a+.2,a+.42),o(e.lantern,t-.07,t+.07,.17,.31,a,a+.28),o(e.ironB,t-.095,t+.095,.145,.335,a+.28,a+.33),o(e.ironB,t-.05,t+.05,.19,.29,a+.33,a+.38),o(e.ironB,t-.08,t+.08,.16,.32,a-.04,a);const r=n.p[0]+n.d[0]*t+n.n[0]*.24,h=n.p[1]+n.d[1]*t+n.n[1]*.24;s.push({x:r,y:a+.14,z:h,hanging:!1})}function hc(e,o,t,a){const s=no(o),n=o.len;if(n<1.4)return;const r=Math.max(1,Math.floor((n-.6)/2.5)),h=n/r,p=o.H>4.5;for(let l=0;l<r;l++){const i=h*(l+.5),f=t();if(f<.42?(z0(e,s,i,.95,.85,1.95),t()<.6&&(Xt(e,s,i-.46,i-.01,.86,1.94,.008),Xt(e,s,i+.01,i+.46,.86,1.94,.008)),xa(e,s,i,.95,.85,1.95,.26),t()<.5&&Jn(e,s,i+.85,.32)):f<.62?rc(e,s,i,t()<.5?1:1.4,t):f<.78&&(z0(e,s,i,.6,1.25,1.85),xa(e,s,i,.6,1.25,1.85,.12)),o.kind==="pool"&&f<.78&&t()<.6&&sc(e,o,i-Math.min(1,h*.42),i+Math.min(1,h*.42),2.45,1.15),p&&o.kind==="pool"&&t()<.5)ac(e,o,i,3.3,Math.min(1.9,h*.8));else if(p){const c=t();if(c<.55){z0(e,s,i,.9,3.55,4.85);const v=pn(t)*1.3+.15,u=pn(t)*1.3+.15;dn(e,o,i-.58,.46,3.55,4.85,Math.PI-v,1),dn(e,o,i+.58,.46,3.55,4.85,u,1)}else c<.75?lc(e,s,i,3.3):c<.85&&(z0(e,s,i,.9,3.55,4.85),Xt(e,s,i-.46,i-.01,3.56,4.84,.06),Xt(e,s,i+.01,i+.46,3.56,4.84,.06))}l%3===1&&t()<.7&&e1(e,s,Math.min(n-.3,i+h*.5),2.25,a,o)}n>3&&t()<.75&&ba(e,s,.25,o.H),n>7&&t()<.5&&ba(e,s,n-.25,o.H)}function pn(e){return e()}function fc(e,o){const t=no(o);t(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),t(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function Eo(e,o,t=1){const s=Math.max(.7,Math.min(2.2,t)),n=(.55+s)*.4,r=o.H-.06,h=(u,d)=>[o.p[0]+o.d[0]*u+o.n[0]*d,o.p[1]+o.d[1]*u+o.n[1]*d],p=h(-.05,.55),l=h(o.len+.05,.55),i=h(o.len+.05,-s),f=h(-.05,-s),c=Math.hypot(.55+s,n);e.roof.quadUV([p[0],r,p[1]],[l[0],r,l[1]],[i[0],r+n,i[1]],[f[0],r+n,f[1]],[0,0],[o.len+.1,0],[o.len+.1,c],[0,c]),e.soffit.quad([l[0],r-.05,l[1]],[p[0],r-.05,p[1]],[f[0],r+n-.05,f[1]],[i[0],r+n-.05,i[1]]),e.soffit.quad([p[0],r-.05,p[1]],[l[0],r-.05,l[1]],[i[0],r+n-.05,i[1]],[f[0],r+n-.05,f[1]]);const v=no(o);for(let u=.18;u<o.len-.1;u+=.5)v(e.timberDark,u-.04,u+.04,0,.55-.12,r-.13,r-.05);v(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,r-.12,r-.02),v(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,r-.025,r+.06);{const[u,d]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let x=.1;x<0;x+=.21){const M=new Yt(.036,.04,.05,12,1,!1);M.rotateX(Math.PI/2),M.rotateY(Math.atan2(o.n[0],o.n[1])),M.translate(u+o.d[0]*x-o.n[0]*.028,r+.018,d+o.d[1]*x-o.n[1]*.028),po.push(M)}}v(e.stucco,-.05,o.len+.05,-s-.14,-s+.02,o.H-.1,r+n),v(e.terra,-.06,o.len+.06,-s-.12,-s+.1,r+n-.02,r+n+.07),v(e.terra,-.06,o.len+.06,-s-.08,-s+.06,r+n+.07,r+n+.12);for(const u of[-.05,o.len+.05]){const d=h(u,.55),x=h(u,-s);e.stucco.quad([d[0],r-.05,d[1]],[x[0],r-.05,x[1]],[x[0],r+n-.03,x[1]],[d[0],r-.03,d[1]]),e.stucco.quad([d[0],r-.03,d[1]],[x[0],r+n-.03,x[1]],[x[0],r-.05,x[1]],[d[0],r-.05,d[1]])}}function V0(e,o,t,a,s,n,r,h){const p=new K0;p.moveTo(-t,a),p.lineTo(-n,a),p.lineTo(-n,r),p.absarc(0,r,n,Math.PI,0,!0),p.lineTo(n,a),p.lineTo(t,a),p.lineTo(t,s),p.lineTo(-t,s),p.lineTo(-t,a);const l=new mo(p,{depth:h,bevelEnabled:!1,curveSegments:28}),[i,f]=X(e,o,0),c=new a0().makeBasis(new Y(e.az,0,-e.ax),new Y(0,1,0),new Y(e.ax,0,e.az));return c.setPosition(i,0,f),l.applyMatrix4(c),l}function _e(e,o,t,a,s,n,r,h){const[p,l]=X(o,(t+a)/2,(s+n)/2);e.obox(p,l,o.ax,o.az,a-t,n-s,r,h)}function uc(e){const o=new je,t=new Zt;t.name="architecture";const a=new je,s={stucco:new je,painted:new je,glass:new je,timber:new je,timberDark:new je,ironG:new je,ironB:new je,terra:new je,eaveClay:new je,roof:new je,lantern:new je,ceramic:new je,rubber:new je,soffit:new je,pane:new je,awning:new je,shutterG:new je,coir:new je,hose:new je},n=[],r=[],h=[],p=[],l=wt(n0.origin,n0.along),i=[];t0=[],po=[],us=[];const f=oc();for(const G of Q1)f.push([Vt(G)]);const c=Us.filter(G=>!G.passage||G.passage==="Calle Elena covered walkway").map(G=>[Vt(G.ring),...G.holes.map(Vt)]);let v=[];try{v=Wa.difference(Wa.union(c[0],...c.slice(1)),...f)}catch(G){console.warn("pilot: clipping failed",G),v=c.map(O=>O)}const u=(G,O)=>{for(const K of Us)if(M0(G,O,K.ring)){const ee=$0(K.id)/4294967296;return K.floors>=2?5.75+ee*.5:K.floors===1?3.15+ee*.3:2.6}return 5.9};for(const G of v){const O=G[0];if(Math.abs(hs(O))<1.5)continue;let K=0,ee=0;for(const ie of O)K+=ie[0],ee+=ie[1];K/=O.length,ee/=O.length;let le=u(K,ee);if(!M0(K,ee,O)){const ie=O[0],ce=O[1];le=u((ie[0]+ce[0])/2+.01,(ie[1]+ce[1])/2+.01)}s.stucco.seed=$0(String(K.toFixed(1)))%997/997;const se=Ke($0(K.toFixed(1)+"/"+ee.toFixed(1)))()<.62,te=G.map((ie,ce)=>{const de=ie.slice(0,-1),me=hs(de);return(ce===0?me>0:me<0)?de:de.slice().reverse()});for(const ie of te)for(let ce=0;ce<ie.length;ce++){const de=ie[ce],me=ie[(ce+1)%ie.length],ye=me[0]-de[0],ue=me[1]-de[1],Pe=Math.hypot(ye,ue);if(Pe<.05)continue;const Se=[ye/Pe,ue/Pe],he=[Se[1],-Se[0]],[C,V]=Ze(At,(de[0]+me[0])/2,(de[1]+me[1])/2);(C>-2&&C<32&&Math.abs(V)<12?a:s.stucco).quad([me[0],-.02,me[1]],[de[0],-.02,de[1]],[de[0],le,de[1]],[me[0],le,me[1]],0,-.02);const b=(de[0]+me[0])/2+he[0]*.5,D=(de[1]+me[1])/2+he[1]*.5;if(J1(b,D))continue;let q="back";for(const H of c0)j0(H,b,D).d<H.front+.6&&(q="lane");b>Fe.x0&&b<Fe.x1&&D>Fe.z0&&D<Fe.z1&&(q="pool");{const H=D>68?fa:ha,ne=H[0]-b,ke=H[1]-D,oe=Math.hypot(ne,ke);q==="back"&&oe<30&&(ne*he[0]+ke*he[1])/oe>.55&&Pe>2.5&&(q="pool")}const _=Ut(_t[0],b,D,.6)||Ut(_t[1],b,D,.8)||Ut(_t[3],b,D,.8);_&&(q="back");const j=U1(b,D)?vs([...Object.values(s).map(H=>H.idx),t0,po,r,us]):void 0,B={p:de,q:me,d:Se,n:he,len:Pe,H:le,kind:q};let J=.2;{const H=(de[0]+me[0])/2,ne=(de[1]+me[1])/2;for(;J<8&&M0(H-he[0]*J,ne-he[1]*J,O);)J+=.2}if(q==="back"&&!_&&ie===te[0]&&Pe>2.4){const H=(de[0]+me[0])/2+he[0]*1.6,ne=(de[1]+me[1])/2+he[1]*1.6;let oe=H>Ro.x0-12&&H<Ro.x1+12&&ne>Ro.z0-12&&ne<Ro.z1+12&&!un(v,H,ne);for(const pe of _t)Ut(pe,H,ne,.6)&&(oe=!1);oe&&ic(s,B,Ke($0("b"+de[0].toFixed(2)+","+de[1].toFixed(2))))}if(q==="lane"||q==="pool"){const H=Ke($0(de[0].toFixed(2)+","+de[1].toFixed(2)));hc(s,B,H,r),H()<.35&&Pe>2&&h.push({p:de,q:me,n:he,top:Math.min(le,3.2)})}ce<0||ie!==te[0]||(se||q==="lane"||q==="pool"?Pe>.8&&Eo(s,B,J/2-.05):Pe>.3&&fc(s,B)),j==null||j()}if(se&&Math.abs(hs(O))>28&&M0(K,ee,O)){const ie=Ke($0("ch"+K.toFixed(1))),ce=K+(ie()-.5)*1.5,de=ee+(ie()-.5)*1.5;M0(ce,de,O)&&cc(s,ce,de,le-.1,1.7+ie()*.5)}try{s.painted.horizontal(te[0],le,!0,void 0,te.slice(1))}catch{}}const d=xe,x=6.15,M=$t;s.painted.horizontal(bt(d,0,M,-Ee-.26,Ee+.26),k0,!1),_e(s.stucco,d,0,M,-Ee-.3,Ee+.3,k0,x);const{risers:w,rampLength:g,rampAcross:k}=Rt.level,S=(G,O,K,ee)=>{const le=bt(d,G,O,K,ee);for(let se=0;se<4;se++){const[te,ie]=le[se],[ce,de]=le[(se+1)%4];s.terra.quad([te,0,ie],[te,we,ie],[ce,we,de],[ce,0,de])}s.terra.horizontal(le,0,!1)};S(w[2]+.04,M,-Ee,k[0]),S(Rt.level.rampLength,M,k[0],Ee),S(gt.a0,gt.a1,-gt.hw,gt.hw);const z=we/w.length;for(let G=0;G<2;G++){const O=w[G];_e(s.painted,d,O,w[G+1],-Ee,k[0],0,(G+1)*z-.03),_e(s.terra,d,O+.04,w[G+1],-Ee,k[0],(G+1)*z-.03,(G+1)*z),_e(s.painted,d,O,O+.04,-Ee,k[0],(G+1)*z-.03,(G+1)*z+.004)}_e(s.painted,d,w[2],w[2]+.04,-Ee,k[0],0,we+.004);{const G=k[0],O=Ee,K=X(d,0,G),ee=X(d,0,O),le=X(d,g,G),se=X(d,g,O);s.rubber.quad([K[0],.005,K[1]],[ee[0],.005,ee[1]],[se[0],we,se[1]],[le[0],we,le[1]]),s.painted.quad([K[0],0,K[1]],[le[0],0,le[1]],[le[0],we,le[1]],[K[0],.005,K[1]])}const A=[];A.push(V0(d,-.3,Ee+.3,0,x,Ee-.05,1.72,.3)),A.push(V0(d,M-.3,Ee+.3,we-.01,x,1.15,we+1.42,.32));for(const[G,O]of[[M-.36,M-.3],[M+.02,M+.08]])for(const K of[-1,1]){const ee=K<0?-Ee:1.15,le=K<0?-1.15:Ee;_e(s.painted,d,G,O,ee,le,we+1.37,we+1.45),s.painted.horizontal(bt(d,G,O,ee,le),we+1.37,!1)}for(const G of[-1,1])_e(s.painted,d,M-.36,M+.08,G*1.15-.04,G*1.15+.04,we+1.37,we+1.45);for(const G of[-1,1])_e(s.painted,d,-.36,-.28,G*(Ee-.05),G*(Ee+.3),1.67,1.75);const m=gt;_e(s.stucco,d,m.a0,m.a1+.3,-m.hw-.3,-m.hw,0,3.4),_e(s.stucco,d,m.a0,m.a1+.3,m.hw,m.hw+.3,0,3.4);const P=U0.opening/2+U0.pierWidth/2,E=.075,W=P-U0.pierWidth/2,N=(W+E)/2,F=we+U0.height,R=m.a1;for(const G of[-P,0,P]){const O=G===0?E:U0.pierWidth/2;_e(s.painted,d,R-.13,R+.13,G-O,G+O,we,F),_e(s.painted,d,R-.17,R+.17,G-O-.04,G+O+.04,F-.12,F)}const ae=(G,O,K,ee,le,se)=>{const te=ie=>{const ce=Math.abs(ie),de=ce<ee?ce/ee:1+(ce-ee)/(K-ee);return le+se*(.74-.26*Math.cos(de*Math.PI))};for(const ie of[!1,!0]){const ce=new K0,de=ie?.36:.28;ce.moveTo(-K,ie?te(-K)-.044:le);for(let Pe=1;Pe<=24;Pe++){const Se=K*(Pe/12-1);ce.lineTo(Se,ie?te(Se)-.044:le)}for(let Pe=24;Pe>=0;Pe--){const Se=K*(Pe/12-1);ce.lineTo(Se,te(Se)-(ie?0:.044))}ce.closePath();const me=new mo(ce,{depth:de,bevelEnabled:!1}),[ye,ue]=X(d,G-de/2,O);me.applyMatrix4(new a0().makeBasis(new Y(-d.cx,0,-d.cz),new Y(0,1,0),new Y(d.ax,0,d.az)).setPosition(ye,0,ue)),A.push(me)}};ae(R,0,m.hw,N,F,U0.headHeight);for(const G of[-1,1]){const O=G*N,K=(W-E)/2,ee=(te,ie,ce,de)=>_e(s.ironB,d,R-ie,R+ie,O+te-ie,O+te+ie,we+ce,we+de);for(const te of[-1,1]){ee(te*(K-.02),.019,.05,2.095);const ie=te*(K-.02)*.63;ee(ie,.011,.05,.998),ee(ie,.011,1.082,2.095);const[ce,de]=X(d,R,O+ie),me=new Z0(.045,.01,6,16);me.rotateY(Math.atan2(-d.cz,d.cx)).translate(ce,we+1.04,de),t0.push(me),ee(te*(K-.02)*.31,.009,.05,2.095);for(const ye of[-1,1]){const ue=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([Pe,Se])=>{const[he,C]=X(d,R,O+te*Pe);return new Y(he,we+1.04+ye*Se,C)});t0.push(new Aa(new As(ue),14,.007,5,!1))}}ee(0,.01,.05,2.095);const le=O+G*(K-.02),se=O-G*(K-.055);_e(s.ironB,d,R-.041,R+.029,se-.05,se+.05,we+.89,we+1.065);for(const te of[.17,1.69]){_e(s.ironB,d,R-.031,R+.031,le-.049,le+.049,we+te,we+te+.045);const[ie,ce]=X(d,R-.028,le);t0.push(L0([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],ie,we+te-.02,ce,10))}for(const te of[.05,2.05])_e(s.ironB,d,R-.034,R+.034,O-K,O+K,we+te,we+te+.045)}const $=Tt,Q=we+2.25;for(const G of[-1,1]){const O=(le,se,te,ie,ce,de,me)=>_e(le,d,se,te,G>0?ie:-ce,G>0?ce:-ie,de,me);O(s.stucco,$.a0,$.a1+.3,$.hw,$.hw+.3,0,Q),O(s.painted,$.a0,$.a1+.3,$.hw-.04,$.hw+.34,Q,Q+.07),O(s.painted,$.a0+.3,$.a1-.3,$.path,$.path+.1,we,we+.16);const K=X(d,G>0?$.a0+.4:$.a1-.4,G*$.hw),ee=X(d,G>0?$.a1-.4:$.a0+.4,G*$.hw);h.push({p:K,q:ee,n:[-d.cx*G,-d.cz*G],top:Q+.05});for(let le=$.a0+.6;le<$.a1-.4;le+=.6){const[se,te]=X(d,le,G*($.path+$.hw)/2+G*.05);p.push({x:se,z:te,nx:d.cx*G,nz:d.cz*G,width:$.hw-$.path-.12,lane:"garden",s:le})}}for(const G of[-1,1]){const O=(le,se,te,ie,ce,de,me)=>_e(le,d,se,te,G>0?ie:-ce,G>0?ce:-ie,de,me);O(s.stucco,m.a0,m.a1+.3,m.hw,m.hw+.3,3.4,6.14),O(s.painted,m.a0,m.a1+.32,m.hw-.025,m.hw+.32,6.14,6.22),O(s.stucco,m.a1+.1,m.a1+.3,m.hw+.3,$.hw,0,6.14),O(s.painted,m.a1+.08,m.a1+.32,m.hw+.32,$.hw,6.14,6.22),O(s.stucco,$.a0,$.a1+.3,$.hw,$.hw+.3,Q+.07,6.14),O(s.painted,$.a0,$.a1+.3,$.hw-.025,$.hw+.32,6.14,6.22);const K=m.a1-(G>0?.98:1.38),ee=G>0?3.63:3.82;O(s.timberDark,K-.44,K+.44,m.hw-.055,m.hw,ee,5.25);for(let le=0;le<2;le++){const se=K-.395+.405*le;O(s.shutterG,se,se+.385,m.hw-.071,m.hw-.055,ee+.04,5.21)}O(s.terra,K-.5,K+.5,m.hw-.2,m.hw,ee-.065,ee),s.painted.horizontal(bt(d,K-.5,K+.5,G*m.hw,G*(m.hw-.2)),ee-.065,!1);for(let le=-4;le<=4;le++)O(s.ironB,K+le*.11-.009,K+le*.11+.009,m.hw-.168,m.hw-.15,ee,ee+.88);O(s.ironB,K-.46,K+.46,m.hw-.18,m.hw-.14,ee+.88,ee+.915);for(const le of[K-.46,K+.44])O(s.ironB,le,le+.02,m.hw-.14,m.hw,ee+.88,ee+.915)}{const K=(ee,le,se,te,ie,ce)=>_e(ee,d,27.85-te,27.85+te,-.52+le,-.52+se,ie,ce);for(const ee of[-1,1]){const le=ee*.575;K(s.painted,Math.min(.99*ee,1.54*ee),Math.max(.99*ee,1.54*ee),.14,0,2.56);for(let se=-3;se<=3;se++){const te=le+se*.135;K(s.ironB,te-.013,te+.013,.017,.04,2.3)}for(const se of[.04,2.26])K(s.ironB,le-.415,le+.415,.021,se,se+.04);if(ee<0)for(let se=0;se<6;se++){const te=le-.405+se*.135;_e(s.timber,d,27.85+.028,27.85+.075,-.52+te,-.52+te+.133,0,2.3)}}K(s.painted,-.16,.16,.14,0,2.3),K(s.painted,-.99,.99,.14,2.3,2.56),ae(27.85,-.52,1.27,.575,2.56,.16),_e(s.painted,d,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),_e(s.stucco,d,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const I=Us.find(G=>G.id==="6265201UF1366N_part2");if(I){const[G,O]=[...I.ring].sort((Se,he)=>Ze(d,...Se)[0]-Ze(d,...he)[0]).slice(0,2).sort((Se,he)=>Ze(d,...Se)[1]-Ze(d,...he)[1]),K=O[0]-G[0],ee=O[1]-G[1],le=Math.hypot(K,ee),se=le/2,te=wt([(G[0]+O[0])/2,(G[1]+O[1])/2],[ee,-K]),ie=(Se,he,C,V,y,b,D)=>_e(Se,te,he,C,V,y,b,D),ce=2.17,de=1.08,me=4.22,ye=5.44,ue=6.06,Pe=2.2;A.push(V0(te,0,se,0,me,de,ce,.32)),ie(s.stucco,.32,Pe,-se,se,ce+de,ue),s.soffit.horizontal(bt(te,.32,Pe,-de,de),ce+de,!1),ie(s.painted,0,.32,-se,se,ye,ue),ie(s.painted,-.035,.32,-.083,.083,me,ye),ie(s.painted,-.055,0,-se,se,ye,ye+.07),ie(s.painted,-.052,0,-se,se,me-.1,me),ie(s.ironB,-.065,0,-.054,.054,3.55,3.92),ie(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),ie(s.pane,-.342,-.158,-.092,.092,3.51,3.83),ie(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),ie(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const Se of[-.092,.092])ie(s.ironB,-.353,-.329,Se-.012,Se+.012,3.51,3.83);for(const Se of[-1,1]){const he=(C,V,y,b,D,q,_)=>ie(C,V,y,Se>0?b:-D,Se>0?D:-b,q,_);he(s.stucco,.32,Pe,de,se,0,ce+de),he(s.painted,0,.32,se-.16,se,me,ye),he(s.timberDark,.12,.32,.083,se-.16,me,ye);for(let C=0;C<3;C++){const V=(se-.3)/3,y=.12+C*V;if(C===2){he(s.timberDark,.065,.12,y,y+V-.035,me+.06,ye-.065);for(let b=0;b<14;b++){const D=me+.092+.074*b;he(s.timber,.043,.065,y+.023,y+V-.058,D,D+.042)}}else he(s.glass,.1,.12,y,y+V-.035,me+.06,ye-.065);C<2&&he(s.timberDark,.085,.1,y,y+V-.035,me+.67,me+.703)}}for(const Se of[-1,1]){const he=Se<0?-se+.16:.083,C=Se<0?-.083:se-.16;ie(s.painted,-.075,.12,he,C,me,me+.045),s.painted.horizontal(bt(te,-.075,0,he,C),me,!1)}for(let Se=0;Se<16;Se++){const[he,C]=X(te,-.589,(Se-7.5)*le/16),V=new Z0(.074,.012,5,9,Math.PI);V.rotateY(Math.atan2(-te.cz,te.cx)).translate(he,ue-.081,C),po.push(V)}Eo(s,{p:O,d:[-te.cx,-te.cz],n:[-te.ax,-te.az],len:le,H:ue},1.7)}_e(s.painted,d,$.a1-.032,$.a1+.232,-1.7,$.hw,Q,Q+.055),S($.a0,$.a1+.3,-1.7,$.hw),_e(s.painted,d,$.a1,$.a1+.2,-1.7,$.hw,we,Q),h.push({p:X(d,m.a0+.2,m.hw),q:X(d,m.a1-.2,m.hw),n:[-d.cx,-d.cz],top:3.4}),h.push({p:X(d,m.a1-.2,-m.hw),q:X(d,m.a0+.2,-m.hw),n:[d.cx,d.cz],top:3.4});const U=[],Z=[],ge=new je,Ae=new je,De=(G,O,K,ee)=>{const[le,se]=X(d,G,O),te=new Y(-Math.sign(O)*d.cx,0,-Math.sign(O)*d.cz),ie=new so().setFromUnitVectors(new Y(0,1,0),te),ce=L0([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);U.push(ce.applyQuaternion(ie).translate(le,we+K,se)),U.push(new ls(ee,14,10).translate(le+.045*te.x,we+K,se+.045*te.z))};for(const{side:G,along:O,width:K,height:ee,bays:le}of Po){const se=(ue,Pe,Se,he,C,V,y)=>_e(ue,d,Pe,Se,G*Ee-Math.max(G*he,G*C),G*Ee-Math.min(G*he,G*C),we+V,we+y),te=O-K/2,ie=O+K/2,ce=6.55,de=ao/2,me=le[0]-de,ye=le[1]+de;for(const[ue,Pe]of[[0,me],[le[0]+de,te-.1],[ie+.1,le[1]-de],[ye,ce-.44],[ce+.44,M]])se(s.painted,ue,Pe,-Uo-.06,0,-we,2.65);se(ge,me,ye,-.025,.016,-.04,m0),se(s.painted,te-.1,ie+.1,-.3,0,ee+.08,2.65),s.painted.horizontal(bt(d,te-.1,ie+.1,G*Ee,G*(Ee+.27)),we+ee+.08,!1),se(s.terra,te-.1,ie+.1,-.26,-.025,0,m0);for(const ue of le){const Pe=ue-de,Se=ue+de,he=Uo,C=m0;se(s.terra,Pe,Se,-he-.04,-.025,0,C);const V=new K0;V.moveTo(-de,2.1),V.quadraticCurveTo(0,2.32,de,2.1),V.lineTo(de,2.65),V.lineTo(-de,2.65),V.closePath();const y=new mo(V,{depth:he+.05,bevelEnabled:!1,curveSegments:18}),[b,D]=X(d,ue,G*Ee+Math.min(G,0)*(he+.05));y.applyMatrix4(new a0().makeBasis(new Y(d.ax,0,d.az),new Y(0,1,0),new Y(d.cx,0,d.cz)).setPosition(b,we,D));const q=new Ue(y,e.painted);q.castShadow=q.receiveShadow=!0,t.add(q);const _=G>0&&ue===le[1],L=_?s.timberDark:s.timber,j=(B,J,H,ne,ke,oe,pe)=>se(B,ue+J,ue+H,ne-he,ke-he,C+oe,C+pe);j(s.timberDark,-de,de,-.07,-.015,0,2.14),j(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const B of[-1,1])j(s.timberDark,B*.438-.023,B*.438+.023,-.016,.036,0,2.045),j(L,B*.373-.036,B*.373+.036,.007,.026,.02,1.98);for(const B of[.02,.82,1.9])j(L,-.34,.34,.007,.026,B,B+.08);for(let B=0;B<6;B++){const J=-.33+B*.11,H=L.seed;for(const[ne,ke]of[[.1,.82],[.9,1.9]])_&&(L.seed=-(ke-ne)),j(L,J,J+.106,.008,.017,ne,ke);L.seed=H}j(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const B of[-.11,0,.11]){const[J,H]=X(d,ue+B,G*(Ee+he-.034));Z.push(new Yt(.011,.011,.36,10).translate(J,we+C+1.36,H));for(const pe of[1.19,1.53]){const[be,Me]=X(d,ue+B,G*(Ee+he-.023));t0.push(new ls(.017,10,6).translate(be,we+C+pe,Me))}const[ne,ke]=X(d,ue,G*(Ee+he-.051)),oe=new so().setFromUnitVectors(new Y(0,1,0),new Y(d.ax,0,d.az));Z.push(new Yt(.01,.01,.36,10).applyQuaternion(oe).translate(ne,we+C+1.36+B,ke))}if(De(ue-.32,G*(Ee+he-.025),C+.86,.03),_)se(s.terra,ue-.307,ue+.307,-.82,-.203,C,C+.004);else{se(s.painted,ue-.37,ue+.37,-.82,-.14,C,C+.004);const B=(J,H)=>{const ne=G*(Ee+H);Ae.horizontal(bt(d,J-.035,J+.035,ne-.035,ne+.035),we+C+.006,!0,(ke,oe)=>{const[pe,be]=Ze(d,ke,oe);return[.5-G*(pe-J)/.07,.5+G*(be-ne)/.07]})};for(let J=0;J<10;J++)B(ue+(J-4.5)*.073,.18);for(const J of[-1,1])for(let H=1;H<=8;H++)B(ue+J*.3285,.18+H*.073)}se(s.coir,ue-.29,ue+.29,-.81,-.22,C+.004,C+.019),se(s.painted,Pe,Pe+.022,-.46,-.38,1.16,1.25)}se(s.timberDark,te-.1,ie+.1,-.25,-.19,m0,ee+.08);for(const ue of[te-.1,ie])se(s.timberDark,ue,ue+.1,-.19,-.135,m0,ee),se(s.timber,ue+.016,ue+.084,-.135,-.128,m0,ee);se(s.timberDark,te-.1,ie+.1,-.19,-.135,ee,ee+.08),se(s.timber,te-.084,ie+.084,-.135,-.128,ee,ee+.064);for(const ue of[te,O]){const Pe=ue+K/2;se(s.timberDark,ue+.004,Pe-.004,-.19,-.16,m0+.004,ee);for(const[Se,he]of[[.12,.79],[.9,ee-.1]]){const C=(y,b)=>{const D=ue+.06+y,q=Pe-.06-y,_=Se+y,L=he-y,j=(J,H)=>{const[ne,ke]=X(d,J,G*(Ee+b));return[ne,we+H,ke]},B=[j(D,_),j(q,_),j(q,L),j(D,L)];return G===1?B.reverse():B};let V=C(0,.16);for(const[y,b]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const D=C(y,b);for(let q=0;q<4;++q){const _=(q+1)%4;(y===.028||y===.037?s.timber:s.timberDark).quad(V[q],V[_],D[_],D[q])}V=D}s.timber.quad(V[0],V[1],V[2],V[3],ue,Se)}}for(const ue of[-.042,.042])for(const Pe of[.24,.85,1.81]){const[Se,he]=X(d,O+ue,G*(Ee+.154));U.push(L0([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],Se,we+Pe-.03,he,10))}De(O+G*(K/2-.042),G*(Ee+.16),.85,.021),se(s.painted,ce-.44,ce+.44,-.3,0,0,.97),se(s.painted,ce-.44,ce+.44,-.3,0,2.08,2.65),s.painted.horizontal(bt(d,ce-.44,ce+.44,G*Ee,G*(Ee+.17)),we+2.08,!1),se(s.terra,ce-.46,ce+.46,-.25,.065,.96,1),s.terra.horizontal(bt(d,ce-.46,ce+.46,G*Ee,G*(Ee-.065)),we+.96,!1),se(s.timberDark,ce-.44,ce+.44,-.25,-.17,1,2.08),Xt(s,se,ce-.44,ce,1,2.08,-.16,s.timberDark),Xt(s,se,ce,ce+.44,1,2.08,-.16,s.timberDark),se(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const ue of[5.575,5.876])se(s.painted,ue,ue+.029,0,.019,.17,.45);for(const ue of[.17,.422])se(s.painted,5.604,5.876,0,.019,ue,ue+.028);for(let ue=0;ue<10;ue++){const Pe=.198+.0224*ue;se(s.painted,5.604,5.876,.004,.014,Pe,Pe+.019)}}const We=new Ue(oo(Z),e.ironGreen);We.name="elena-door-grilles",We.castShadow=We.receiveShadow=!0,t.add(We);const tt=new Ue(oo(U),e.brass);tt.name="elena-brass-knobs",t.add(tt);const at=Rt.signs[0],[pt,nt]=X(d,Math.min(at.along,g-at.width/2-.05),Ee);i.push({x:pt,z:nt,y:we+at.up,nx:-d.cx,nz:-d.cz,text:at.text.join(" "),w:at.width});const Xe=Rt.hatch;_e(s.painted,d,Xe.along-Xe.width/2,Xe.along+Xe.width/2,Ee-.025,Ee,Xe.up-Xe.height/2,Xe.up+Xe.height/2);const fe=new je;ea(s,d,Rt.lantern.along,k0,fe);const[ze,Ve]=X(d,Rt.lantern.along,0),ft=new Ue(L0([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],ze,k0-.386,Ve,16),e.ceramicWhite);ft.name="elena-unlit-globe",t.add(ft);{const G=X(d,-.3,Ee+.3),O=X(d,-.3,-Ee-.3),K=O[0]-G[0],ee=O[1]-G[1],le=Math.hypot(K,ee),se=[K/le,ee/le];Eo(s,{p:G,d:se,n:[se[1],-se[0]],len:le,H:x})}{const G=i0.gateway,O=G.opening[1],K=G.thickness/2,ee=new K0;ee.moveTo(-O-.16,0),ee.lineTo(-O,0),ee.lineTo(-O,G.archSpring),ee.absellipse(0,G.archSpring,O,G.archCrown-G.archSpring,Math.PI,0,!0,0),ee.lineTo(O,0),ee.lineTo(O+.16,0),ee.lineTo(O+.16,G.top-.13),ee.quadraticCurveTo(0,G.top+.13,-O-.16,G.top-.13);const le=new mo(ee,{depth:G.thickness,bevelEnabled:!1,curveSegments:24});le.rotateY(Math.atan2(Pt.ax,Pt.az));const[se,te]=X(Pt,-K,0);le.translate(se,0,te),A.push(le);const ie=new K0,ce=G.top-.13;ie.moveTo(-.98,ce-.02),ie.quadraticCurveTo(0,ce+.27,.98,ce-.02),ie.lineTo(.98,ce+.065),ie.quadraticCurveTo(0,ce+.355,-.98,ce+.065);const de=new mo(ie,{depth:.42,bevelEnabled:!1,curveSegments:24}),[me,ye]=X(Pt,-.21,0);de.rotateY(Math.atan2(Pt.ax,Pt.az)).translate(me,0,ye),A.push(de);for(const[b,D,q]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const _=q/2;_e(s.ironB,Pt,b-_,b+_,D-_,D+_,0,.004),_e(s.rubber,Pt,b-_+.011,b+_-.011,D-_+.011,D+_-.011,.004,.007),_e(s.ironB,Pt,b-.016,b+.016,D-.04,D+.04,.007,.009)}for(const b of G.points){const D=Ze(Pt,b[0],b[1])[1],q=Math.sign(D),_=(oe,pe,be,Me,Re,Ge,Ne)=>_e(oe,Pt,pe,be,Math.min(Me*q,Re*q),Math.max(Me*q,Re*q),Ge,Ne);_(s.stucco,-K,K,O+.15,Math.abs(D),0,G.height),_(s.painted,-K-.025,K+.025,O+.14,Math.abs(D),1.99,2.06);for(let oe=0;oe<=8;oe++){const pe=-.9+.091*oe,be=oe===0||oe===8?.018:.009;_(s.ironG,pe-be,pe+be,O-.044,O-.016,.045,1.99)}for(const oe of[.045,.26,1.01,1.78,1.96])_(s.ironG,-.92,-.15,O-.05,O,oe,oe+.032);for(const oe of[.23,1.54])_(s.ironB,-.22,-.1,O-.06,O+.04,oe,oe+.07);const L=q>0?1.36:1.15;_(s.painted,.13,8.75,L,L+.18,0,q>0?2.78:1.88),_(s.painted,.13,8.75,L-.025,L+.205,1.87,1.94);const j=q>0?2.55:1.02,B=q>0?1.62:1.07;_(s.timberDark,j,j+B,L-.03,L,.62,2.02);for(let oe=0;oe<28;oe++)_(s.timber,j,j+B,L-.045,L-.03,.63+oe*.049,.67+oe*.049);_(s.painted,j-.065,j+B+.065,L-.22,L,.51,.6),_(s.terra,j-.08,j+B+.08,L-.24,L,.6,.635);for(let oe=0;oe<=12;oe++){const pe=j+B*oe/12;_(s.ironG,pe-.011,pe+.011,L-.212,L-.19,.63,2.07)}for(const oe of[.7,1.46,2.04]){_(s.ironG,j,j+B,L-.22,L-.18,oe,oe+.028);for(const pe of[j,j+B])_(s.ironG,pe-.012,pe+.012,L-.2,L,oe,oe+.028)}for(const oe of[1.3,2.2,4.7,5.6,6.5,7.4])_(s.painted,oe-.4,oe+.4,.79,L,0,.31),_(s.coir,oe-.36,oe+.36,.84,L-.05,.31,.32);const[J,H]=X(Pt,.16,q*1.01),[ne,ke]=X(Pt,.16,q*2.38);h.push({p:[J,H],q:[ne,ke],n:[-Pt.ax,-Pt.az],top:2.42,base:1.65})}const ue=oa.walls.find(b=>b.id==="elena-north-corner-patio-wall");for(let b=0;b<2;b++){const D=ue.points[b],q=ue.points[b+1],_=Math.hypot(q[0]-D[0],q[1]-D[1]),L=[(q[0]-D[0])/_,(q[1]-D[1])/_],j=[L[1],-L[0]],B={p:D,d:L,n:j,H:ue.height},J=no(B);J(s.stucco,b===1?.012:-.12,_,-ue.thickness,0,0,ue.height),J(s.painted,-.14,_+.14,-ue.thickness-.03,.04,ue.height,ue.height+.065);const H=(ne,ke=0)=>[D[0]+ne*L[0]+ke*j[0],D[1]+ne*L[1]+ke*j[1]];if(b)e1(s,J,Yo.lamp.at,Yo.lamp.y-.33,r,B);else{const{centre:ne,y:ke,tileW:oe,words:pe,gap:be}=Yo.sign,[Me,Re]=H(ne-.04);i.push({x:Me,z:Re,y:ke,nx:j[0],nz:j[1],text:pe.join(" "),w:pe.join("").length*oe+2*be});const Ge=ue.doors[0],Ne=Math.hypot(Ge.at[0]-D[0],Ge.at[1]-D[1]);for(let He=0;He<10;He++){const Oe=Ne+Ge.width*(He/10-.5);J(s.timberDark,Oe,Oe+Ge.width/10-.003,0,.046,0,Ge.height)}J(s.ironB,Ne-.07,Ne-.035,.04,.1,1.07,1.14)}for(const ne of Yo.climbers.filter(ke=>ke.segment===b))h.push({p:H(ne.from),q:H(ne.to),n:j,top:ne.base+ne.height-.17,base:ne.base,stemAt:b===0?.36:void 0})}const Pe=n0.doorWidth/2;_e(s.painted,l,-2.5/2,n0.wallWidth/2,-.09,.09,0,n0.wallHeight+n0.rise);for(const b of n0.steps){_e(s.painted,l,-b.width/2,b.width/2,b.front,b.back,0,b.top-.02);for(let D=0;D<6;D++){const q=b.width*(D/6-.5);_e(s.terra,l,q,q+b.width/6-.004,b.front,b.back-.004,b.top-.02,b.top)}}for(let b=0;b<9;b++){const D=Pe*(2*b/9-1);_e(s.timberDark,l,D,D+2*Pe/9-.003,-.115,-.086,n0.rise,n0.rise+n0.doorHeight)}for(const b of[-Pe-n0.frame.width,Pe])_e(s.painted,l,b,b+n0.frame.width,-.15,.1,0,2.36);_e(s.painted,l,-.55,.55,-.19,.14,2.35,2.425),_e(s.ironB,l,.21,.27,-.165,-.11,1.31,1.37);const Se=oa.walls.find(b=>b.id==="cervantes-north-garden-wall-west"),[he,C]=Se.points,V=wt(C,[he[0]-C[0],he[1]-C[1]]),y=Math.hypot(he[0]-C[0],he[1]-C[1]);_e(s.painted,V,0,y,-.11,.11,0,Se.height+$e),_e(s.painted,V,0,y,-.14,.14,Se.height+$e,Se.height+$e+.065);for(const b of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])h.push({p:X(V,b,-.13),q:X(V,b+2.12,-.13),n:[-V.cx,-V.cz],top:2.75,base:1.25});for(const b of[-.535,-.175])_e(s.ironB,kt,-1.015,-.665,b-.175,b+.175,0,.004),_e(o,kt,-1.004,-.676,b-.164,b+.164,.004,.006);F0.forEach((b,D)=>{const q=$e*(D+1)/F0.length;_e(s.painted,kt,b,F0[D+1]??Lt,.02,.78,0,q-.005),_e(o,kt,b-.016,b+.095,.01,.78,q-.043,q+.004)})}Xi(s,e,t,i,h);const qe=yt,ut=6.05;_e(s.stucco,qe,Jt,Wt,-ct-.3,-ct,0,ut),_e(s.stucco,qe,Jt,Wt,ct,ct+.3,0,ut),_e(s.painted,qe,Jt,Wt,-ct,ct,r0,r0+.25),_e(s.stucco,qe,Jt,Wt,-ct-.3,ct+.3,ut-.2,ut),s.soffit.horizontal(bt(qe,Jt,Wt,-ct,ct),r0,!1),A.push(V0(qe,Jt-.3,ct+.3,0,ut,ct-.1,$e+1.48,.3)),A.push(V0(qe,Wt-.3,ct+.3,0,ut,1.1,$e+1.73,.3));{const[G,O]=X(qe,3.4,0);ea(s,qe,3.4,r0),n.push({x:G,y:r0-.39,z:O}),r.push({x:G,y:r0-.39,z:O,hanging:!0});const K=X(qe,Jt-.3,-ct-.3),ee=X(qe,Jt-.3,ct+.3),le=ee[0]-K[0],se=ee[1]-K[1],te=Math.hypot(le,se),ie=[le/te,se/te];Eo(s,{p:K,d:ie,n:[ie[1],-ie[0]],len:te,H:ut});const ce=X(qe,1.68,ct-.01);i.push({x:ce[0],y:$e+1.74,z:ce[1],nx:-qe.cx,nz:-qe.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const de of[-1,1]){const me=(ye,ue,Pe,Se,he,C,V)=>_e(ye,qe,ue,Pe,de*ct-Math.max(de*Se,de*he),de*ct-Math.min(de*Se,de*he),$e+C,$e+V);me(s.painted,Jt,7.1,0,.045,0,.14),me(s.timberDark,2.24,3.96,0,.084,0,2.3),me(s.painted,2.18,4.02,0,.26,0,.095),me(s.terra,2.23,3.97,.08,.24,.095,.11);for(const ye of[2.33,3.11]){me(s.timber,ye,ye+.76,.084,.11,.11,2.22);for(const[ue,Pe]of[[.2,.86],[.97,2.13]])me(s.timberDark,ye+.08,ye+.68,.11,.132,ue,Pe),me(s.timber,ye+.11,ye+.65,.132,.145,ue+.035,Pe-.035)}for(const ye of[3.02,3.16])me(s.ironB,ye,ye+.034,.11,.19,.92,.98);me(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let ye=0;ye<18;ye++)me(s.timber,5.16,5.88,.035,.056,1.04+.055*ye,1.08+.055*ye);me(s.terra,5.08,5.96,0,.13,.96,1)}}{const G=c0.find(ye=>ye.id==="miguel-inner"),O=G.pts[G.pts.length-2],K=G.pts[G.pts.length-1],ee=wt(O,[K[0]-O[0],K[1]-O[1]]),le=Math.hypot(K[0]-O[0],K[1]-O[1]);A.push(V0(ee,le-.6,2.6,0,3.6,.85,$e+2,.35));for(const ye of[-1,1]){const ue=(he,C,V,y,b,D,q)=>_e(he,mt,C,V,ye>0?y:-b,ye>0?b:-y,$e+D,$e+q);ue(s.painted,-.36,Ht-.94,1.27,1.55,0,3.4),ue(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const he of[1.14,1.85]){for(const[C,V]of[[.12,.84],[.95,2.15]])ue(s.timber,he,he+.65,1.18,1.2,C,V);ue(s.ironB,he+.53,he+.58,1.13,1.19,.89,.95)}ue(s.painted,1.03,2.63,1.03,1.265,0,.08);const Pe=X(mt,Ht-1,ye*.54),Se=X(mt,Ht-1,ye*1.7);h.push({p:Pe,q:Se,n:[-mt.ax,-mt.az],top:3.28,base:2.48})}s.soffit.horizontal(bt(mt,-.35,Ht,-1.27,1.27),r0,!1),_e(s.painted,mt,-.35,Ht,-1.4,1.4,r0,r0+.24);for(const ye of[2.55,7.35])ea(s,mt,ye,r0);for(const ye of[-1,1]){const ue=1.27*ye,Pe=Math.min(ue,ue-ye*.05),Se=Math.max(ue,ue-ye*.05);_e(s.timberDark,mt,6.35,7.26,Pe,Se,$e,$e+2.14);for(let he=0;he<3;he++)_e(s.timber,mt,6.43,7.18,Pe-.02,Se+.02,$e+.16+he*.63,$e+.71+he*.63)}A.push(V0(mt,Ht-1.18,1.55,0,4,1.05,$e+1.68,.24));const se=X(ee,le-.6,2.6),te=X(ee,le-.6,-2.6),ie=te[0]-se[0],ce=te[1]-se[1],de=Math.hypot(ie,ce),me=[ie/de,ce/de];Eo(s,{p:se,d:me,n:[me[1],-me[0]],len:de,H:3.6})}const Dt=(G,O)=>{const[K,ee]=Ze(kt,G,O);return K>-.95&&K<4.3&&ee<0},Ct=(G,O)=>un(v,G,O),ot=(G,O)=>Ut(_t[1],G,O,.35)||Ut(_t[2],G,O,.35)||Ut(_t[3],G,O,.35)||Ut(_t[0],G,O,.1);for(const G of c0){let O=0;for(let K=0;K+1<G.pts.length;K++){const ee=G.pts[K],le=G.pts[K+1],se=Math.hypot(le[0]-ee[0],le[1]-ee[1]),te=[(le[0]-ee[0])/se,(le[1]-ee[1])/se];for(const ie of[-1,1]){const ce=[-te[1]*ie,te[0]*ie],de=.3;let me=null,ye=null;const ue=Se=>{if(me===null)return;const he=me,C=Se,V=ee[0]+te[0]*((he+C)/2)+ce[0]*(G.hw+.06),y=ee[1]+te[1]*((he+C)/2)+ce[1]*(G.hw+.06),b=Nn(V,y);if(G.id==="cervantes"&&ie>0&&(K===2||K===1&&he>se-1.3)){me=null;return}if(G.id==="cervantes"&&K===2){const D=(_,L,j)=>[ee[0]+te[0]*_+ce[0]*L,j,ee[1]+te[1]*_+ce[1]*L],q=[he,...he<Lt&&C>Lt?[Lt]:[],C];for(let _=1;_<q.length;_++){const L=q[_-1],j=q[_],B=.18+$e*Math.min(1,L/Lt),J=.18+$e*Math.min(1,j/Lt),H=ie>0?.75:.87,ne=1.62-H;s.painted.quad(D(L,H,B),D(L,ne,B),D(j,ne,J),D(j,H,J)),s.painted.quad(D(L,H,0),D(L,H,B),D(j,H,J),D(j,H,0)),s.painted.quad(D(j,ne,0),D(j,ne,J),D(L,ne,B),D(L,ne,0))}me=null;return}s.painted.obox(V,y,te[0],te[1],C-he,.12,0,b+.2),me=null},Pe=Se=>{if(ye===null)return;const he=ye,C=Se;if(C-he>.5){const V=G.front+.13,y=ee[0]+te[0]*((he+C)/2)+ce[0]*V,b=ee[1]+te[1]*((he+C)/2)+ce[1]*V,D=G.id==="cervantes"&&aa(y,b)?vs([s.stucco.idx,s.painted.idx]):void 0,q=1.85;s.stucco.obox(y,b,te[0],te[1],C-he,.26,-.02,q),s.painted.obox(y,b,te[0],te[1],C-he+.02,.32,q,q+.06),s.painted.obox(y,b,te[0],te[1],C-he,.2,q+.06,q+.12),D==null||D();const _=[ee[0]+te[0]*he+ce[0]*G.front,ee[1]+te[1]*he+ce[1]*G.front],L=[ee[0]+te[0]*C+ce[0]*G.front,ee[1]+te[1]*C+ce[1]*G.front];h.push({p:_,q:L,n:[-ce[0],-ce[1]],top:q+.1})}ye=null};for(let Se=0;Se<se;Se+=de){const he=Se+de/2,C=ee[0]+te[0]*he+ce[0]*(G.hw+.06),V=ee[1]+te[1]*he+ce[1]*(G.hw+.06);let y=!Ct(C,V)&&!ot(C,V);for(const Me of c0)Me!==G&&j0(Me,C,V).d<Me.hw+.1&&(y=!1);for(const Me of _t)Ut(Me,C,V,.05)&&(y=!1);C>Fe.x0&&C<Fe.x1&&V>Fe.z0&&V<Fe.z1&&(y=!1);const b=G.id==="pool-link"||G.id==="elena-north"&&he<Wn+8.8,D=G.id==="cervantes"&&ie>0&&Math.abs(Ze(l,C,V)[0])<.72,q=G===Fn||G===Ga&&(K>0||he>29.6||he<(ie>0?18.6:10)),_=G.id==="cervantes"&&ie<0&&Dt(C,V);(D||b||q||_)&&(y=!1);const L=G.id==="cervantes"&&aa(C,V);y&&!L&&me===null&&(me=Se),(!y||L)&&ue(Se);const j=ee[0]+te[0]*he+ce[0]*(G.front+.15),B=ee[1]+te[1]*he+ce[1]*(G.front+.15);let J=!Ct(j,B)&&!ot(j,B)&&!wa(j,B,.3);for(const Me of c0)Me!==G&&j0(Me,j,B).d<Me.front+.05&&(J=!1);Math.hypot(j+145.08,B-52.69)<3.3&&(J=!1),(q||_||b||G.id==="elena-north"&&ie>0&&he>33||G.id==="cervantes"&&ie>0&&O+he>12.5)&&(J=!1),J&&ye===null&&(ye=Se),J||Pe(Se);const H=(G.hw+.15+G.front)/2,ne=ee[0]+te[0]*he+ce[0]*H,ke=ee[1]+te[1]*he+ce[1]*H,[oe,pe]=Ze(kt,ne,ke);!(oe>-.8&&oe<4.2&&pe<-.7&&pe>-3)&&y&&!Ct(ne,ke)&&!wa(ne,ke,.1)&&Math.round(he/de)%2===0&&p.push({x:ne,z:ke,nx:ce[0],nz:ce[1],width:G.front-G.hw-.2,lane:G.id,s:O+he})}ue(se),Pe(se)}O+=se}}s.painted.obox((Fe.x0+Fe.x1)/2,Fe.z1+.1,1,0,Fe.x1-Fe.x0,.2,0,.5),Ki(s),Zi(s),Qi(t,e);const Le=(G,O,K=!0,ee="")=>{if(!G.vertexCount)return;const le=new Ue(G.build(),O);le.castShadow=K,le.receiveShadow=!0,le.name=ee,t.add(le)};Le(ge,Be({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),Le(fe,Be({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:d0},surface:`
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
}`}),!1,"elena-pendant-glass"),Le(a,Hn(),!0,"eva-whitewash"),Le(s.stucco,e.stucco,!0,"stucco"),Le(s.painted,e.painted,!0,"painted"),Le(s.glass,e.glass,!1,"glass"),Le(s.timber,e.timber,!0,"timber"),Le(s.timberDark,e.timberDark,!0,"timberDark"),Le(s.ironG,e.ironGreen,!0,"ironG"),Le(s.ironB,e.ironBlack,!0,"ironB"),Le(s.terra,e.terracotta,!0,"terra"),Le(s.eaveClay,e.pot,!0,"eave-course"),Le(s.roof,e.roof,!0,"roof"),Le(s.soffit,e.painted,!1,"soffit"),Le(s.lantern,e.lanternPane,!1,"lantern"),Le(s.pane,e.lanternPane,!1,"lantern-panes");{const G=new ls(.032,12,8);for(const O of n){const K=new Ue(G,e.bulb);K.position.set(O.x,O.y,O.z),K.scale.set(1,1.35,1),t.add(K)}}if(t0.length){const G=new Ue(oo(t0),e.ironBlack);G.castShadow=!0,G.receiveShadow=!0,G.name="lantern-iron",t.add(G)}if(po.length){const G=new Ue(oo(po),e.terracotta);G.castShadow=!0,G.receiveShadow=!0,G.name="tile-mouths",t.add(G)}Le(o,e.junctionStone,!0,"elena-inserts"),Le(Ae,nc(),!1,"elena-lion-border"),Le(s.ceramic,e.ceramicBlue,!1,"ceramic"),Le(s.awning,e.awning,!0,"awnings"),Le(s.shutterG,e.timberGreen,!0,"shutters-green"),Le(s.coir,e.coir,!1,"doormats"),Le(s.hose,e.hose,!0,"hose"),Le(s.rubber,e.rubber,!1,"rubber");for(const[G,O]of A.entries()){const K=new Ue(O,G<2?e.painted:e.stucco);K.castShadow=!0,K.receiveShadow=!0,t.add(K)}{const[G,O]=X(xe,$t/2,0),[K,ee]=X(yt,Wt/2,0),le=te=>Math.min(Math.hypot(te[0]-G,te[1]-O),Math.hypot(te[0]-K,te[1]-ee)),se=us.slice().sort((te,ie)=>le(te)-le(ie)).slice(0,24);Ie.uStains.value.forEach((te,ie)=>se[ie]?te.set(se[ie][0],se[ie][1],se[ie][2],se[ie][3]):te.set(0,0,0,0))}return{group:t,masses:v,lanterns:r,climbers:h,beds:p,signs:i,bulbs:n}}function dc(){return{stucco:an(),stuccoWarm:an(new Ce(1,.97,.92),"stuccoWarm"),painted:li(),glass:pi(),timber:ts(new Ce(.3,.15,.07),"timber"),timberDark:ts(new Ce(.16,.085,.045),"timberDark"),timberBench:ts(new Ce(.11,.07,.045),"timberBench"),ironGreen:da(new Ce(.035,.085,.055),"ironGreen"),ironBlack:da(new Ce(.018,.018,.02),"ironBlack"),terracotta:fi(),rubber:ui(),roof:di(),leaves:Os("leaves",.72),bracts:Os("bracts",.6),fronds:Os("fronds",.5),bark:pa(),palmBark:pa(new Ce(.24,.19,.13),"palmbark"),pot:mi(),ceramicBlue:bs(null,new Ce(.55,.62,.78),"ceramicBlue"),ceramicWhite:bs(null,new Ce(.8,.8,.76),"ceramicWhite"),coping:gi(),steel:bi(),poolTile:Mi(),awning:vi(),lantern:nn(7),lanternPane:Si(),bulb:nn(55),foliageCore:xi(),brass:wi(),lawnLime:Be({key:"elena-rim",surface:`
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
}`}),junctionStone:Be({key:"elena-aggregate",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise(wp*410.);
  float stone = smoothstep(.20,.66,vnoise(wp*295.));
  s.albedo = mix(vec3(.138,.127,.11),vec3(.66,.64,.58),stone)*(.82+.40*grit);
  s.rough=.94;
  s.height=.001*(grit+stone);
  return s;
}`}),lawn:Be({key:"elena-turf",uniforms:{uPoolPlan:{value:_n()}},surface:`
${Rn}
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
}`}),cushion:co(new Ce(.72,.68,.6),"cushion"),lounger:co(new Ce(.75,.74,.72),"loungerframe"),lifeRing:co(new Ce(.75,.12,.06),"lifering"),lifeRingWhite:co(new Ce(.8,.8,.78),"liferingw"),soil:co(new Ce(.12,.08,.05),"soil"),timberGreen:ts(new Ce(.035,.11,.06),"timberGreen"),coir:ki(),hose:co(new Ce(.03,.22,.06),"hose"),soilMound:zi()}}function pc(e,o,t){const{water:a,id:s}=o,n=new je,r=new je,h=new je;h.horizontal(a,Jr);const p=a.map(([i,f],c)=>{const[v,u]=a[(c+a.length-1)%a.length],[d,x]=a[(c+1)%a.length],M=Math.hypot(x-u,d-v);return(w,g)=>[i+(x-u)*w/M,g,f-(d-v)*w/M]});let l=0;for(let i=0;i<a.length;i++){const f=(i+1)%a.length,c=p[i],v=p[f],u=l+Math.hypot(a[i][0]-a[f][0],a[i][1]-a[f][1]);r.quadUV(c(0,-.4),v(0,-.4),v(0,0),c(0,0),[l,-.4],[u,-.4],[u,0],[l,0]);const d=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let x=1;x<d.length;x++){const M=d[x-1],w=d[x];n.quadUV(c(...M),v(...M),v(...w),c(...w),[l,0],[u,0],[u,.03],[l,.03])}l=u}for(const[i,f,c]of[[r,t.poolTile,"mosaic"],[n,t.coping,"coping"],[h,yi(o),"water"]]){const v=new Ue(i.build(),f);v.name=s+"-"+c,v.receiveShadow=!0,v.castShadow=c==="coping",e.add(v)}}function vc(e,o){const t=new Zt;t.name="pool-gardens";const a=[];for(const c of o)pc(t,c,e);const s=[],n=(c,v=.022)=>{const u=new As(c.map(d=>new Y(...d)));s.push(new Aa(u,c.length*7,v,10,!1))},r=(c,v)=>{s.push(new Yt(.055,.07,.028,16).translate(c,.014,v))};function h(c,v,u){const[d,x]=u,M=v[0]-c[0],w=v[1]-c[1],g=Math.hypot(M,w);for(const k of[-1,1]){const[S,z]=k<0?c:v,A=d+M*k/2,m=x+w*k/2;r(S,z),n([[S,0,z],[S,.59,z],[(S+A)/2,.79,(z+m)/2],[A,.56,m],[A,-.96,m]]),a.push({x:S,z,r:.09})}for(const k of[-.12,-.44,-.76])s.push(new Lo(g,.028,.1).rotateY(-Math.atan2(w,M)).translate(d,k,x))}for(const c of o)for(const v of c.ladders??[])h(...v);for(const{steps:c}of o){if(!c)continue;const{start:[v,u],forward:[d,x]}=c;for(const M of[-.35,.35]){const w=(k,S)=>[v+k*d-M*x,S,u+k*x+M*d],g=w(-.35,0);r(g[0],g[2]),n([g,w(-.35,.68),w(-.21,.86),w(.12,.8),w(.95,.39),w(1.11,.21),w(1.11,-.74)]),a.push({x:g[0],z:g[2],r:.08})}}for(const[c,v]of o.flatMap(u=>u.showers??[]))r(c,v),n([[c,0,v],[c,1.8,v],[c-.03,1.99,v],[c-.19,2.13,v],[c-.33,2.13,v],[c-.36,2.09,v]],.024),s.push(new Yt(.031,.068,.046,20).translate(c-.36,2.07,v)),s.push(new Yt(.027,.03,.07,16).rotateZ(Math.PI/2).translate(c-.041,1.04,v)),a.push({x:c,z:v,r:.07});const p=[],l=[];for(const[c,v]of o.flatMap(u=>u.covers??[]))p.push(new Yt(.14,.14,.008,48).translate(c,.004,v)),l.push(new Yt(.012,.012,.003,12).translate(c+.08,.009,v));for(const[c,v]of o.flatMap(u=>u.drains??[])){const u=new je;u.box(c-.19,0,v-.19,c+.19,.006,v+.19),p.push(u.build()),l.push(new Yt(.15,.15,.006,48).translate(c,.009,v));for(const d of[.054,.079,.104,.129])s.push(new Z0(d,.004,6,48).rotateX(Math.PI/2).translate(c,.013,v));for(let d=0;d<4;d++)s.push(new Lo(.27,.005,.008).rotateY(d*Math.PI/4).translate(c,.014,v));s.push(new Yt(.042,.042,.01,24).translate(c,.015,v))}for(const[c,v]of[[p,e.coping],[l,e.ironBlack]]){if(!c.length)continue;const u=new Ue(oo(c),v);u.receiveShadow=!0,t.add(u)}const i=[],f=[];for(const{centre:c,rings:v}of o)for(const[u,d]of v??[]){const x=Math.atan2(c[0]-u,c[1]-d);r(u,d),s.push(new Yt(.025,.031,1.23,12).translate(u,.615,d));const M=w=>w.translate(0,0,.104).rotateY(x).translate(u,.92,d);s.push(new Lo(.042,.04,.21).rotateY(x).translate(u+.08*Math.sin(x),1.135,d+.08*Math.cos(x))),i.push(M(new Z0(.287,.064,14,56)));for(let w=0;w<4;w++)f.push(M(new Z0(.287,.066,14,6,.32).rotateZ(w*Math.PI/2-.16))),f.push(M(new Z0(.351,.006,6,16,Math.PI/2).rotateZ(w*Math.PI/2)));a.push({x:u,z:d,r:.13})}for(const[c,v]of[[s,e.steel],[i,e.lifeRing],[f,e.lifeRingWhite]]){if(!c.length)continue;const u=new Ue(oo(c),v);u.castShadow=u.receiveShadow=!0,t.add(u)}return{group:t,obstacles:a}}function mc(e){const{group:o,obstacles:t}=vc(e,[Gs,qs]),a=new je,s=new je;a.box(-.55,0,-.45,.55,.51,.45),a.box(-.575,.51,-.475,.575,.57,.475);for(const n of[-1,1]){const r=n*.265;s.box(r-.235,.048,.45,r+.235,.477,.454);for(let h=0;h<10;h++)a.box(r-.228,.062+.04*h,.454,r+.228,.09+.04*h,.472);s.box(r-.02,.38,.471,r+.02,.42,.485)}for(const[n,r]of[[a,e.painted],[s,e.ironBlack]]){const h=new Ue(n.build(),r);h.position.set(-171.28,0,19.6),h.rotation.y=40.1*Math.PI/180,h.castShadow=h.receiveShadow=!0,o.add(h)}return t.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:t}}function gc(e,o){const a=Math.max(96,Math.round(512/o*.22)),s=document.createElement("canvas");s.width=512,s.height=a;const n=s.getContext("2d");n.fillStyle="#e9e6dc",n.fillRect(0,0,512,a);const r=Math.max(1,Math.round(o/.15));n.strokeStyle="rgba(120,120,110,0.55)",n.lineWidth=2;for(let p=1;p<r;p++)n.beginPath(),n.moveTo(p/r*512,0),n.lineTo(p/r*512,a),n.stroke();if(n.strokeStyle="#1d3f8f",n.lineWidth=a*.06,n.strokeRect(a*.07,a*.07,512-a*.14,a-a*.14),n.fillStyle="#1d3f8f",n.font="600 "+Math.round(a*.5)+"px Georgia, 'Times New Roman', serif",n.textAlign="center",n.textBaseline="middle",n.fillText(e,512/2,a*.54,512*.86),e==="CALLE ELENA 18 36"){n.clearRect(0,0,512,a);let p=0;for(const l of e.split(" ")){const i=l.length*34;n.fillStyle="#14181e",n.fillRect(p,15,i,66),n.fillStyle="#faf9ed",n.font="bold 44px Georgia, serif",n.fillText(l,p+i/2,50,i-6),p+=i+12}}if(e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const p=512/e.length;n.clearRect(0,0,512,a),n.font="bold "+Math.round(a*.81)+"px Georgia, serif",[...e].forEach((l,i)=>{l!==" "&&(n.fillStyle="#181923",n.fillRect(i*p+1,0,p-2,a),n.fillStyle="#fffced",n.fillText(l,(i+.5)*p,a*.54,p-5))})}const h=new Ps(s);return h.colorSpace=Pa,h.anisotropy=4,h}function To(e,o=18){return new kn(e.map(([t,a])=>new zt(t,a)),o)}function wc(e,o){const t=new Zt;t.name="props";const a=[],s=[];for(const g of o.signs){const k=g.text.length<=3?.18:.22,S=new Sn(g.w,k),z=bs(gc(g.text,g.w),new Ce(.8,.8,.76),"sign-"+g.text.replace(/\s/g,"")),A=new Ue(S,z);A.position.set(g.x+g.nx*.012,g.y,g.z+g.nz*.012),A.lookAt(g.x+g.nx,g.y,g.z+g.nz),t.add(A)}const n=To([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),r=To([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),h=To([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),p=To([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),l=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],i=To(l,32),f=i.getIndex().array,c=(l.length-1)*6,v=[],u=[];for(let g=0;g<f.length;g+=c){const k=g+c;v.push(...f.subarray(g,k-6)),u.push(...f.subarray(k-6,k))}i.setIndex(v.concat(u)),i.clearGroups(),i.addGroup(0,v.length,0),i.addGroup(v.length,u.length,1);const d=Be({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${we.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${xe.ox},${xe.oz}), vec2(${xe.cx},${xe.cz})));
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
    }`}),x=(g,k,S,z,A="none",m=!1,P=0)=>{const E=P?new Ue(i,[d,e.soil]):new Ue(m?h:z?n:r,m?e.ceramicBlue:e.pot);P&&!z&&E.scale.set(.66,.64,.66),E.position.set(g,k+(P?.012*(z?1:.7):.03),S);const W=new Ue(p,P?d:e.pot);W.position.set(g,k,S),W.scale.setScalar(z?1:.7),W.receiveShadow=!0,t.add(W),E.rotation.y=g*3.1,E.castShadow=!0,E.receiveShadow=!0,t.add(E);const N=z?.5:m?.55:.31;a.push({x:g,y:k+N+(P&&z?.47-P*.055:z?.45:.26),z:S,r:P&&z?.46:z?.48:.28,n:z?520:180,flower:A,hall:!!P}),s.push({x:g,z:S,r:z?.38:.25})};for(const g of[-1,1]){const[k,S]=X(xe,8.25,g);x(k,we,S,!0,"none",!1,g)}const M=new je,w=new je;for(const[g,k]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[S,z]=X(xe,g,k),A=(m,P,E,W,N,F,R)=>{const[ae,$]=X(xe,g+P,k+E);m.obox(ae,$,xe.ax,xe.az,W,N,we+F,we+R)};A(M,0,0,.677,.395,0,.255),A(w,0,0,.636,.357,.255,.292);for(const m of[-1,1])A(M,m*.33,0,.04,.42,.255,.314),A(M,0,m*.19,.62,.04,.255,.314);s.push({x:S,z,r:.25}),a.push({x:S,y:we+.57,z,r:.28,n:180,flower:"none",hall:!0});for(let m=0;m<3;m++){const[P,E]=X(xe,g+.24*m,k);a.push({x:P,y:we+.81+m*.23+(k>0?.12:0),z:E,r:.34+.03*m,n:235,hall:!0})}}for(const g of[new Ue(M.build(),e.painted),new Ue(w.build(),e.soil)])g.castShadow=g.receiveShadow=!0,g.name="elena-hedge-bed",t.add(g);for(const[g,k,S]of[[1.78,-ct+.35,!0],[1.68,ct-.35,!0],[5.6,-ct+.3,!1]]){const[z,A]=X(yt,g,k);x(z,$e,A,S,"none",!S)}for(const g of[-1,1]){const[k,S]=X(mt,Ht-1.72,g*.86);x(k,$e,S,!1,"red")}for(const[g,k]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])x(g,0,k,!1,"red");{const g=new je,[k,S]=X(yt,5.75,ct-.28),z=yt.ax,A=yt.az;for(let P=-2;P<=2;P++)g.obox(k+yt.cx*P*.082,S+yt.cz*P*.082,z,A,1.5,.074,.42,.46);for(const P of[.55,.67,.79])g.obox(k+yt.cx*.17,S+yt.cz*.17,z,A,1.5,.045,P,P+.105);for(const P of[-.65,.65])g.obox(k+z*P,S+A*P,z,A,.06,.4,0,.42),g.obox(k+z*P+yt.cx*.17,S+A*P+yt.cz*.17,z,A,.05,.05,.42,.9);const m=new Ue(g.build().translate(0,$e,0),e.timberBench);m.castShadow=!0,m.receiveShadow=!0,t.add(m),s.push({x:k+z*.5,z:S+A*.5,r:.35},{x:k-z*.5,z:S-A*.5,r:.35})}return{group:t,balls:a,obstacles:s}}const xc=`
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
}`,bc=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function yc(e){const o=new Zt;o.name="motes";const t=[];for(const s of e){const n=new Float32Array(s.n*3),r=new Float32Array(s.n*4);for(let u=0;u<s.n;u++)r[u*4]=Math.random(),r[u*4+1]=Math.random(),r[u*4+2]=Math.random(),r[u*4+3]=Math.random();const h=new l0;h.setAttribute("position",new Fa(n,3)),h.setAttribute("aSeed",new Fa(r,4));const p=s.a1-s.a0,l=s.c1-s.c0,i=new ka({vertexShader:xc,fragmentShader:bc,uniforms:{uTime:Ie.uTime,uSunColor:Ie.uSunColor,tShadow:{value:null},uShadowMat:{value:new a0},uBoxMin:{value:new Y(0,s.y0,0)},uBoxSize:{value:new Y(p,s.y1-s.y0,l)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:E1,depthWrite:!1,transparent:!0}),f=new T1(h,i);f.frustumCulled=!1;const[c,v]=X(s.f,s.a0,s.c0);f.matrixAutoUpdate=!1,f.matrix.makeBasis(new Y(s.f.ax,0,s.f.az),new Y(0,1,0),new Y(s.f.cx,0,s.f.cz)),f.matrix.setPosition(c,0,v),f.renderOrder=20,o.add(f),t.push(i)}return{group:o,bind:(s,n)=>{const r=s.shadow.map;for(const h of t)h.uniforms.tShadow.value=r?r.texture:null,h.uniforms.uShadowMat.value.copy(s.shadow.matrix),h.uniforms.uPx.value=n,h.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,h.visible=!!r}}}async function Mc(e,o,t){const a=new Zt;a.name="world";const s=dc(),n=()=>new Promise(I=>setTimeout(I,0));o(.05,"Laying the terracotta");const r=hi(Ei(Ci)),h=new Ue(Fi(Kn),r);h.receiveShadow=!0,h.name="ground",a.add(h);{const I=new l0,U=[[1,$t,-Ee,.12],[Rt.level.rampLength,$t,.12,Ee],[$t,gt.a1,-gt.hw,gt.hw],[Tt.a0,Tt.a1+.3,-1.7,Tt.hw]],Z=[],ge=[];for(const[We,tt,at,pt]of U){const nt=Z.length/3;for(const[Xe,fe]of[[We,at],[tt,at],[tt,pt],[We,pt]]){const[ze,Ve]=X(xe,Xe,fe);Z.push(ze,we,Ve)}ge.push(nt,nt+2,nt+1,nt,nt+3,nt+2)}if(I.setAttribute("position",new vt(Z,3)),I.setAttribute("normal",new vt(Z.map((We,tt)=>tt%3===1?1:0),3)),I.setAttribute("uv",new vt(new Array(Z.length/3*2).fill(0),2)),I.setIndex(ge),I.computeVertexNormals(),I.getAttribute("normal").getY(0)<0){for(let We=0;We<ge.length;We+=3)[ge[We+1],ge[We+2]]=[ge[We+2],ge[We+1]];I.setIndex(ge),I.computeVertexNormals()}const De=new Ue(I,r);De.receiveShadow=!0,a.add(De)}await n();const p=new je,l=(I,U,Z,ge,Ae,De,We=De)=>{const tt=(at,pt,nt)=>{const[Xe,fe]=X(I,at,pt);return[Xe,nt,fe]};p.quad(tt(U,ge,De),tt(U,Ae,De),tt(Z,Ae,We),tt(Z,ge,We))},i=-1.075;l(kt,0,Lt,i,.02,0,$e);const[f,c]=X(kt,0,i),[v,u]=X(kt,Lt,i),d=[-kt.cx,0,-kt.cz];p.tri(p.vertex([f,0,c],d,0,0),p.vertex([v,$e,u],d,Lt,$e),p.vertex([v,0,u],d,Lt,0)),F0.forEach((I,U)=>l(kt,I,F0[U+1]??Lt,.02,.77,$e*(U+1)/F0.length)),a.add(Hi(s,r)),a.add(ji(s)),a.add(Li(s,r)),a.add(Ui(s,t.foliageDensity)),l(kt,Lt,An,-1.12,1.12,$e);const x=(I,U=!1)=>{const Z=We=>Ze(kt,...X(yt,We,I))[1],ge=U?Wt:(-1.12-Z(0))/(Z(1)-Z(0)),[Ae,De]=X(yt,ge,I);return[Ae,$e+(U?.001:0),De]};p.quad(x(-ct),x(ct),x(ct,!0),x(-ct,!0)),l(Kt,0,Qe.end,-.64,Qe.across[0],0,.5),Qe.risers.forEach((I,U)=>l(Kt,I+H0,Qe.risers[U+1]??Qe.end,Qe.across[0],Qe.across[1],.5*(U+1)/Qe.risers.length)),a.add(Oi(s));const M=c0.find(I=>I.id==="miguel-inner");for(let I=1;I<M.pts.length;I++){const[U,Z]=M.pts[I-1],[ge,Ae]=M.pts[I],De=wt([U,Z],[ge-U,Ae-Z]);l(De,-.07,Math.hypot(ge-U,Ae-Z)+.07,-1.15,1.15,$e+5e-4*I)}const w=(I,U)=>{const[Z,ge]=X(mt,-.35,I);if(U)return[Z,$e+.002,ge];const De=(-1.5-Ze(At,Z,ge)[1])/(mt.ax*At.cx+mt.az*At.cz);return[Z+mt.ax*De,$e,ge+mt.az*De]};p.quad(w(-1.27,!0),w(1.27,!0),w(1.27,!1),w(-1.27,!1)),Ln.draw(p);const g=new Ue(p.build(),r);g.receiveShadow=!0,g.name="cervantes-upper-lane",a.add(g),o(.2,"Raising the walls");const k=uc(s);k.signs.push(...tr),a.add(k.group),a.add(Ai(s,t.foliageDensity,!1)),await n(),o(.45,"Filling the pools");const S=mc(s);a.add(S.group);const z=wc(s,k);a.add(z.group),await n();const A=[...S.obstacles,...z.obstacles],m=(I,U)=>{const[Z,ge]=Ze(xe,I,U);if(Z>=gt.a1-.34&&Z<=Tt.a1&&Math.abs(ge)<Tt.hw)return!1;const Ae=Z>$t-.55?1.15:Ee;let De=Z>=-1.38&&Z<gt.a1-.34&&Math.abs(ge)<Ae-.22;if(la(Z,ge,.22)&&(De=!0),Z>=0&&Z<gt.a1&&Math.abs(ge)<Ee&&!De)return!1;for(const qe of c0){const ut=j0(qe,I,U);ut.d<=qe.hw-.05&&ut.s>=qe.walk[0]&&ut.s<=qe.walk[1]&&(De=!0)}if(!De)for(const qe of _t)Ut(qe,I,U,-.22)&&(De=!0);!De&&I>Fe.x0+.25&&I<Fe.x1&&U>Fe.z0+.25&&U<Fe.z1-.25&&(De=!0),!De&&I>-137.65&&I<-119.7&&U>85.8&&U<99.3&&(De=ca(I,U)||I>-137.58+Math.max(0,U-89.43)*.45&&I<-121&&U>86.3&&U<98);const[We,tt]=Ze(Ho,I,U);We>=-.56&&We<B0-.22&&Math.abs(tt)<.31&&(De=!0);const[at,pt]=Ze(Kt,I,U);if(at>=0&&at<Qe.end&&(pt<-.6||pt>Qe.across[1])&&Math.abs(pt)<1.4||at>2.4&&at<3.7&&Math.abs(pt)>.61&&Math.abs(pt)<1.4||(De=H1(I,U)||Ur(I,U)||Ha(I,U)||(Z1(I,U)??De),$1(I,U)||!De&&!V1(I,U))||U>89&&U<101&&I<-134&&I>-140&&(M0(I,U,ma)||R1(I,U,ma)<.22))return!1;const[nt,Xe]=Ze(mt,I,U);if(nt>Ht-1.39&&nt<Ht-.78&&Math.abs(Xe)>.8&&Math.abs(Xe)<1.8||nt>-.78&&nt<.1&&Math.abs(Xe)>.63&&Math.abs(Xe)<1.9)return!1;const[fe,ze]=Ze(Pt,I,U);if(fe>-1&&fe<.4&&Math.abs(ze)>.51&&Math.abs(ze)<3.9)return!1;const[Ve,ft]=Ze(yt,I,U);if(Math.abs(Ve-Wt+.15)<.36&&Math.abs(ft)>.9&&Math.abs(ft)<ct+.3||Ve>Jt-.48&&Ve<Jt+.15&&Math.abs(ft)>1.14&&Math.abs(ft)<1.94||Kr(I,U,.38)||Xr(I,U,.38))return!1;for(const qe of A)if(Math.hypot(I-qe.x,U-qe.z)<qe.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const P=tc(s,k,t.foliageDensity,(I,U,Z)=>wa(I,U,Z),z.balls);a.add(P.group);const E=Gi(P.group,s,t.foliageDensity);for(const I of P.obstacles)A.push(I);await n();const W=[];for(const I of k.lanterns.filter(U=>U.hanging)){const U=new C1(16761993,1.3,6.5,2);U.position.set(I.x,I.y-.9,I.z),U.castShadow=!1,a.add(U),W.push(U)}const N=[];{const[I,U]=X(xe,$t/2,0);N.push([I,U,xe.ax,xe.az,$t/2,Ee,k0,2.4]);const[Z,ge]=X(yt,(Wt+Jt)/2,0),[Ae,De]=X(mt,Ht/2,0);N.push([Ae,De,mt.ax,mt.az,Ht/2,1.27,r0,1.5]),N.push([Z,ge,yt.ax,yt.az,(Wt-Jt)/2,ct,r0,2.2])}So("covered passages",N.length,Ie.uCoverA.value.length),N.forEach((I,U)=>{Ie.uCoverA.value[U].set(I[0],I[1],I[2],I[3]),Ie.uCoverB.value[U].set(I[4],I[5],I[6],I[7])});const F=N.map(I=>({cx:I[0],cz:I[1],ax:I[2],az:I[3],halfLen:I[4]+1.2,halfWidth:I[5]+.2,height:I[6]+.2,density:.2}));{const I=gt.a0,U=Tt.a1,[Z,ge]=X(xe,(I+U)/2,0);F.push({cx:Z,cz:ge,ax:xe.ax,az:xe.az,halfLen:(U-I)/2,halfWidth:gt.hw+.2,height:3.6,density:.18})}So("shaft air boxes",F.length,xt.air);const R=(I,U)=>{for(const Z of N){const ge=I-Z[0],Ae=U-Z[1],De=ge*Z[2]+Ae*Z[3],We=-ge*Z[3]+Ae*Z[2];if(Math.abs(De)<Z[4]&&Math.abs(We)<Z[5]+.1)return Math.min(1,(Z[4]-Math.abs(De))/2)}return 0},ae=(I,U)=>{for(const Ae of Yn.mats){const De=I-Ae.x,We=U-Ae.z,tt=Math.cos(Ae.angle),at=Math.sin(Ae.angle);if(Math.abs(tt*De+at*We)<Ae.along&&Math.abs(-at*De+tt*We)<Ae.across)return"pebble"}const[Z,ge]=Ze(xe,I,U);if(la(Z,ge)&&Math.abs(ge)>Ee)return"tile";if(Z>0&&Z<1.65&&ge>.12&&ge<Ee)return"rubber";for(const Ae of _t)if(Ut(Ae,I,U)&&Ae.kind===2)return"glaze";if(Ha(I,U)&&Dn(I,U)[0]>=.15)return"tile";if(ca(I,U)||U>85&&I>-139)return"deck";for(const Ae of c0)if(j0(Ae,I,U).d<Ae.hw&&Ae.kind===2)return"glaze";return"tile"},$=yc([{f:xe,a0:.2,a1:$t,c0:-Ee+.05,c1:Ee-.05,y0:we+.1,y1:k0-.1,n:1400},{f:xe,a0:$t,a1:Tt.a1,c0:-1.7,c1:Tt.hw,y0:we+.1,y1:3.3,n:1600}]);a.add($.group),e.add(a),o(1,"Ready");const Q=[...P.emitters,{x:fa[0],z:fa[1],kind:"pool"},{x:ha[0],z:ha[1],kind:"pool"}];return{group:a,sections:E,mats:s,arch:k,walkable:m,groundY:Nn,surfaceAt:ae,coverAt:R,airs:F,lights:W,emitters:Q,motes:$}}const Sc=2.1,vn=3.8,kc=.75;class zc{constructor(o){re(this,"x",0);re(this,"z",0);re(this,"yaw",0);re(this,"pitch",0);re(this,"eye",1.62);re(this,"y",0);re(this,"vx",0);re(this,"vz",0);re(this,"phase",0);re(this,"crouchT",0);re(this,"yawVel",0);re(this,"dip",0);re(this,"lastGround",0);re(this,"onStep",null);re(this,"speed",0);this.env=o}teleport(o,t,a,s,n){this.x=o,this.z=t,this.yaw=a*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,t),this.y=n!==void 0?n-this.eye:this.lastGround}update(o,t,a){var z;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(o,.001)*.15;const s=t.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,o*8);const n=t.crouch?kc:t.run?vn:Sc,r=Math.sin(this.yaw),h=-Math.cos(this.yaw),p=Math.cos(this.yaw),l=Math.sin(this.yaw);let i=r*t.move.y+p*t.move.x,f=h*t.move.y+l*t.move.x;const c=Math.hypot(i,f);c>1&&(i/=c,f/=c);const v=i*n,u=f*n,d=c>.01?7:9;this.vx+=(v-this.vx)*Math.min(1,o*d),this.vz+=(u-this.vz)*Math.min(1,o*d);const x=this.x,M=this.z,w=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let A=0;A<w;A++){const m=this.vx*o/w,P=this.vz*o/w,E=this.x+m,W=this.z+P;this.env.walkable(E,W)?(this.x=E,this.z=W):this.env.walkable(E,this.z)?(this.x=E,this.vz*=.5):this.env.walkable(this.x,W)?(this.z=W,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const g=Math.hypot(this.x-x,this.z-M);this.speed=o>0?g/o:0;const k=this.env.groundY(this.x,this.z);Math.abs(k-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=k,this.y+=(k-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const S=this.phase;this.phase+=g*(t.run?2.15:2.6),Math.floor(S/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((z=this.onStep)==null||z.call(this,this.speed))}apply(o,t,a){const s=this.eye-(this.eye-1.05)*this.crouchT,n=t,r=Math.min(1,this.speed/vn),h=Math.abs(Math.sin(this.phase))*(.022+.03*r)*n*Math.min(1,this.speed/.6),p=Math.sin(this.phase)*.012*n*Math.min(1,this.speed/.6),l=Math.sin(a*1.6)*.004*n,i=Math.cos(this.yaw),f=Math.sin(this.yaw);o.position.set(this.x+i*p,this.y+s+h+l-this.dip*n,this.z+f*p),o.rotation.order="YXZ";const c=ps.clamp(-this.yawVel*.012,-.05,.05)*n+Math.sin(this.phase*.5)*.004*n*r;o.rotation.set(this.pitch+Math.sin(a*.9)*.002*n,-this.yaw,c)}}function mn(e,o,t=!1){const a=Math.floor(e.sampleRate*o),s=e.createBuffer(2,a,e.sampleRate);for(let n=0;n<2;n++){const r=s.getChannelData(n);let h=0,p=0,l=0;for(let i=0;i<a;i++){const f=Math.random()*2-1;t?(h=.99765*h+f*.099,p=.963*p+f*.2965,l=.57*l+f*1.0526,r[i]=(h+p+l+f*.1848)*.18):r[i]=f}}return s}function gn(e,o,t){const a=Math.floor(e.sampleRate*o),s=e.createBuffer(2,a,e.sampleRate);for(let n=0;n<2;n++){const r=s.getChannelData(n);for(let h=0;h<a;h++){const p=h/e.sampleRate;r[h]=(Math.random()*2-1)*Math.pow(1-p/o,3)*.5}for(const h of t){const p=Math.floor((h+n*.0031)*e.sampleRate);p<a&&(r[p]+=.6*(1-h/o))}}return s}class Pc{constructor(o){re(this,"ctx",null);re(this,"master");re(this,"dry");re(this,"wetIn");re(this,"wetOut");re(this,"passageSend");re(this,"courtSend");re(this,"noise");re(this,"pink");re(this,"cicadas",[]);re(this,"pools");re(this,"poolGain");re(this,"poolPanner");re(this,"outside");re(this,"nextSong",0);re(this,"nextVoice",0);re(this,"birds");re(this,"whistle");re(this,"enabled",!0);this.pools=o.filter(t=>t.kind==="pool"),this.birds=o.filter(t=>t.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const t=new o;this.ctx=t,t.resume(),this.noise=mn(t,3),this.pink=mn(t,6,!0);const a=t.createBiquadFilter();a.type="highpass",a.frequency.value=36;const s=t.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=t.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,t.currentTime,.18),this.master.connect(a).connect(s).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.outside=t.createGain(),this.outside.connect(this.dry),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const n=t.createConvolver();n.buffer=gn(t,.75,[.009,.018,.027,.041,.055]);const r=t.createConvolver();r.buffer=gn(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(n).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(r).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,t=1){const a=this.ctx.createBufferSource();return a.buffer=o,a.loop=!0,a.playbackRate.value=t,a.loopStart=Math.random()*.5,a.start(0,Math.random()*o.duration),a}panner(o,t,a,s=3,n=1.2){const r=this.ctx.createPanner();return r.panningModel="HRTF",r.distanceModel="inverse",r.refDistance=s,r.rolloffFactor=n,r.positionX.value=o,r.positionY.value=t,r.positionZ.value=a,r}beds(){const o=this.ctx;{const s=this.loop(this.pink,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=1400,n.Q.value=.4;const r=o.createGain();r.gain.value=.016;const h=o.createOscillator();h.frequency.value=.07;const p=o.createGain();p.gain.value=.009,h.connect(p).connect(r.gain),h.start(),s.connect(n).connect(r).connect(this.outside)}for(const[s,n,r]of[[-214,8.3,.67],[-75,11.8,.84]]){const h=o.createBiquadFilter();h.type="lowpass",h.frequency.value=750,h.Q.value=-3;const p=o.createGain();p.gain.value=.037;const l=o.createOscillator();l.frequency.value=1/n;const i=o.createGain();i.gain.value=.022,l.connect(i).connect(p.gain);const f=o.createGain();f.gain.value=420,l.connect(f).connect(h.frequency),l.start(),this.loop(this.pink,r).connect(h).connect(p).connect(this.panner(s,0,250,85,.35)).connect(this.outside)}const t=this.birds,a=[];for(const s of t)a.every(n=>Math.hypot(n.x-s.x,n.z-s.z)>12)&&a.push(s);for(const s of a.slice(0,7)){const n=this.loop(this.noise,1),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=4200+Math.random()*2500,r.Q.value=6;const h=o.createGain();h.gain.value=0;const p=o.createOscillator();p.type="square",p.frequency.value=55+Math.random()*60;const l=o.createGain();l.gain.value=.5,p.connect(l).connect(h.gain),p.start();const i=o.createGain();i.gain.value=0;const f=this.panner(s.x,3.5,s.z,2.5,1.4);n.connect(r).connect(h).connect(i).connect(f),f.connect(this.dry),f.connect(this.wetIn),this.cicadas.push({g:i,p:f,x:s.x,z:s.z})}{const s=this.loop(this.noise,.5),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=600,n.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const r=o.createOscillator();r.frequency.value=.6;const h=o.createGain();h.gain.value=300,r.connect(h).connect(n.frequency),r.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),s.connect(n).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,t){const a=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const n=this.birds.filter(f=>{const c=Math.hypot(o-f.x,t-f.z);return c>5&&c<17}),r=n[Math.floor(Math.random()*n.length)]??this.birds[0];if(!r){this.nextSong=1/0;return}const h=this.panner(r.x,4.4,r.z,8,.65);h.connect(this.outside);const p=.91+Math.random()*.18;let l=a.currentTime+.04;const i=(f,c,v,u,d)=>{const x=a.createOscillator();x.setPeriodicWave(this.whistle);const M=f*(.9+Math.random()*.2);x.frequency.setValueAtTime(c*p,l),x.frequency.exponentialRampToValueAtTime(v*p,l+M*.32),x.frequency.exponentialRampToValueAtTime(u*p,l+M*.86),x.frequency.exponentialRampToValueAtTime(u*p*.92,l+M);const w=a.createGain();w.gain.setValueAtTime(0,l);const g=d*(2+Math.random()*.5);w.gain.linearRampToValueAtTime(g,l+.012),w.gain.exponentialRampToValueAtTime(g*.65,l+M*.62),w.gain.linearRampToValueAtTime(0,l+M),x.connect(w).connect(h),x.start(l),x.stop(l+M),l+=M+.008+Math.random()*.014};if(!s)i(.19,1740,2310,2100,.021),i(.1,2040,1790,1590,.016),l+=.08+Math.random()*.12,i(.13,1470,1690,2590,.019),Math.random()<.7&&i(.15,2610,2490,1780,.014);else{i(.095,2980,3550,2460,.012),l+=.1;const f=3+Math.floor(Math.random()*4);for(let c=0;c<f;c++){const v=3420-c*95;i(.062,v,v*1.15,v*.75,.012-c*.001)}}this.nextSong=l+2.2+Math.random()*4.8}step(o,t,a){if(!this.ctx||!this.enabled)return;const s=this.ctx,n=s.currentTime,r=s.createBufferSource();r.buffer=this.noise;const h=s.createBiquadFilter(),p=s.createBiquadFilter(),l=s.createGain(),i=(a?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let f=.06;switch(o){case"glaze":h.type="bandpass",h.frequency.value=3200,h.Q.value=1.5,f=.09;break;case"pebble":h.type="bandpass",h.frequency.value=2200,h.Q.value=.6,f=.12;break;case"rubber":h.type="lowpass",h.frequency.value=320,h.Q.value=.7,f=.08;break;case"deck":h.type="bandpass",h.frequency.value=1500,h.Q.value=1,f=.05;break;default:h.type="bandpass",h.frequency.value=2400,h.Q.value=1.1,f=.06}if(p.type="peaking",p.frequency.value=350,p.gain.value=8,l.gain.setValueAtTime(0,n),l.gain.linearRampToValueAtTime(.32*i,n+.004),l.gain.exponentialRampToValueAtTime(.001,n+f),r.playbackRate.value=.94+Math.random()*.12,r.connect(h).connect(p).connect(l),l.connect(this.dry),l.connect(this.wetIn),r.start(n,Math.random()*2,f+.02),o==="pebble")for(let c=1;c<3;c++){const v=s.createBufferSource();v.buffer=this.noise;const u=s.createGain();u.gain.setValueAtTime(0,n+c*.025),u.gain.linearRampToValueAtTime(.12*i,n+c*.025+.003),u.gain.exponentialRampToValueAtTime(.001,n+c*.025+.04),v.connect(h),v.connect(u).connect(this.dry),v.start(n+c*.025,Math.random()*2,.05)}}update(o,t,a,s,n,r){if(!this.ctx)return;const h=this.ctx,p=h.listener,l=h.currentTime;p.positionX&&(p.positionX.setTargetAtTime(o,l,.05),p.positionY.setTargetAtTime(t,l,.05),p.positionZ.setTargetAtTime(a,l,.05),p.forwardX.setTargetAtTime(Math.sin(s),l,.05),p.forwardY.value=0,p.forwardZ.setTargetAtTime(-Math.cos(s),l,.05),p.upX.value=0,p.upY.value=1,p.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*n,l,.3),this.courtSend.gain.setTargetAtTime(.25*(1-n),l,.3),this.cicadas.forEach((c,v)=>{const u=Math.max(0,Math.sin(r*(.09+v*.013)+v*2.1));c.g.gain.setTargetAtTime(.019*u*u*(1-.6*n),l,.5)});let i=1/0,f;for(const c of this.pools){const v=Math.hypot(o-c.x,a-c.z);v<i&&(i=v,f=c)}f&&(this.poolPanner.positionX.value=f.x,this.poolPanner.positionZ.value=f.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-i/14),l,.4),this.outside.gain.setTargetAtTime(1-n*.59,l,.32),this.enabled&&l>=this.nextSong&&this.song(o,a)}}const t1=wt([-100.46,74.56],[45.08,-26.42]),Ac=(e,o)=>X(t1,e,o),Uc=(e,o)=>Ze(t1,e,o),Dc={x0:-125,x1:-46,z0:38,z1:154};function ho(e,o,t,a,s,n,r){const[h,p]=Ac(a,s);return{id:e,label:o,photo:"IMG_"+t,x:h,z:p,yaw:n,pitch:r,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const ns=[ho("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),ho("E2A","Eva · pool gate",2504,.045,0,239.6,-12),ho("E2B","Eva · bench",2727,38.4,0,235,-20),ho("E2C","Teodoro · inland",2493,0,40,329.6,-15),ho("E2D","Eva · paving",2732,18.8,0,218,-45),ho("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[rs,wn]=c1.find(e=>e.id==="jorge").points,Ec=wt([rs[0],rs[1]],[wn[0]-rs[0],wn[1]-rs[1]]),Tc=(e,o)=>X(Ec,e,o),Cc={x0:-140,x1:-15,z0:100,z1:198};function fo(e,o,t,a,s,n,r,h){const[p,l]=Tc(a,s);return{id:e,label:o,photo:"IMG_"+t,x:p,z:l,yaw:n,pitch:r,fov:62,note:h}}const is=[fo("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),fo("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),fo("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),fo("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),fo("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),fo("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],Gc=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),qc=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],Ic={x0:-130,x1:49,z0:90,z1:245},cs=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...qc,...Gc],it=e=>document.getElementById(e);function Co(e,o){it("loader-bar").style.width=Math.round(e*100)+"%",it("loader-text").textContent=o}function ya(e){const o=it("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",it("loader").hidden=!0}const Rc=()=>new Promise(e=>requestAnimationFrame(()=>e()));function _c(e,o){if(Ut(_t[1],e,o)||Ut(_t[2],e,o))return"Calle Elena · covered walkway";if(Ut(_t[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>Fe.x0&&e<Fe.x1&&o>Fe.z0&&o<Fe.z1)return"North pool";let t="",a=9;for(const s of c0){const n=j0(s,e,o).d;n<a&&(a=n,t=s.name)}return t}async function Wc(){var he;const e=hr(),o=cs.find(C=>{var V;return C.id===((V=e.cam)==null?void 0:V.toUpperCase())}),t=ns.find(C=>{var V;return C.id===((V=e.cam)==null?void 0:V.toUpperCase())}),a=is.find(C=>{var V;return C.id===((V=e.cam)==null?void 0:V.toUpperCase())}),s=t?ns[0]:a?is[0]:o?cs[0]:ia[0];!t&&!o&&!a&&qi();{const C=new URLSearchParams(location.search);C.get("el")&&(xo.el=Number(C.get("el"))),C.get("az")&&(xo.az=Number(C.get("az")))}Do&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const n=it("view"),r=new cn(e.time?{time:e.time}:{});e.quality?r.value.quality=e.quality:Do&&!localStorage.getItem("villacana-pilot-settings-v2")&&(r.value.quality=cn.defaultQuality(!0)),(e.cam||!e.hud)&&(r.value.flashlight=!1);let h;try{h=new Cr(n,()=>r.value)}catch(C){ya("WebGL 2 is required. "+C.message);return}if(!h.caps.webgl2||!h.caps.halfFloat){ya("This browser lacks WebGL 2 with half-float render targets.");return}h.debug=e.debug;const p=h.renderer,l=new Sa,i=new G1(62,16/9,.05,400);l.add(i),Co(.05,"Lighting the sky");const f=new Lr(p);l.add(f.dome);const c=new q1(16777215,1);c.castShadow=!0,l.add(c,c.target),h.sun=c;const v=new I1(16773596,0,22,.42,.55,1.6);v.position.set(.12,-.18,0),v.target.position.set(0,-.3,-4),i.add(v,v.target);let u=s.shafts??1;h.viewEV=s.ev??0;let d=Ya(r.value.time);const x=()=>{d=Ya(r.value.time),c.color.copy(d.colour),c.intensity=Ie.uSunIntensity.value,h.sunColor.copy(d.colour).multiplyScalar(Ie.uSunIntensity.value/7),h.shaftGain=(r.value.time==="golden"?3.45:1)*u,h.flare=r.value.time==="midday"?.5:1,Ii(c,d.dir,J0[r.value.quality].shadowSize,t?Dc:a?Cc:o&&Ic),p.shadowMap.needsUpdate=!0,f.refreshEnvironment(l);const C=Math.max(.1,Math.sin(d.sun.elevation*Math.PI/180)),V=Ie.uSunIntensity.value*Math.pow(C,.6)*.42*(1+.9*Ie.uSkyWarm.value);Ie.uGroundBounce.value.setRGB(d.colour.r*.4*V,d.colour.g*.26*V,d.colour.b*.17*V)},M=J0[r.value.quality];h.setQuality(M);const w=()=>Math.min(window.devicePixelRatio||1,2),g=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],k=()=>{const[C,V]=g();h.fit(C,V,e.w?1:w()),i.aspect=C/V,i.fov=C<V?78:62,i.updateProjectionMatrix()};k(),x(),Co(.15,t?"Building Eva and Teodoro":a?"Building Calle Jorge":o?"Building the Paseo":"Building Calle Elena"),await Rc();const S=t||a||o?null:Ri().catch(C=>(console.warn("Miguel banana unavailable",C),null)),z=t?(await _s(async()=>{const{buildEva:C}=await import("./index-veQtWFim.js");return{buildEva:C}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildEva(l):a?(await _s(async()=>{const{buildJorge:C}=await import("./index-CZyJLt0l.js");return{buildJorge:C}},__vite__mapDeps([9,1,7,3,10,11,4,5,6,8]),import.meta.url)).buildJorge(l):o?await(await _s(async()=>{const{buildCoast:C}=await import("./index-BGM3vClN.js");return{buildCoast:C}},__vite__mapDeps([12,1,13,7,3,11,4,14,15,5,6,8]),import.meta.url)).buildCoast(l):await Mc(l,(C,V)=>Co(.15+.7*C,V),M),A=await S;A&&((he=z.group.getObjectByName("W1"))==null||he.add(A)),h.setAirBoxes(z.airs),p.shadowMap.needsUpdate=!0;const m=new zc({walkable:z.walkable,groundY:z.groundY});function P(C=!1){var V;(V=z.sections)!=null&&V.update(m.x,m.z,C)&&(p.shadowMap.needsUpdate=!0)}const E=new Pc(z.emitters);E.setEnabled(r.value.sound);const W=t??a??o??lr(e.cam),N=(C,V=!0)=>{m.teleport(C.x,C.z,C.yaw,C.pitch,C.y),P(!0);const y=C.time??"golden";V&&(h.viewEV=C.ev??0);const b=C.sunEl??NaN,D=C.sunAz??NaN,q=V?C.warm??0:Ie.uSkyWarm.value,_=!(Object.is(_0.el,b)&&Object.is(_0.az,D))||q!==Ie.uSkyWarm.value;if(Ie.uSkyWarm.value=q,V&&(u=C.shafts??1,h.shaftGain=(r.value.time==="golden"?3.45:1)*u,_0.el=b,_0.az=D),V&&(!e.time&&r.value.time!==y||_)){e.time||(r.value.time=y),x();const j=document.getElementById("s-time");j&&(j.value=y)}if(h.glareWorld=null,h.glareAmt=0,V&&C.glare){m.apply(i,0,0),i.updateMatrixWorld();const B=new Y(C.glare[0]*2-1,C.glare[1]*2-1,.5).unproject(i).sub(i.position).normalize();h.glareWorld=i.position.clone().addScaledVector(B,11),h.glareAmt=C.glare[2]}const L=it("compare");L.src="photos-ref/"+C.photo+".jpg"};N(W??s,!!W),m.apply(i,0,0),Co(.92,"Compiling shaders"),await p.compileAsync(l,i),Co(1,"Ready"),it("loader").hidden=!0;let F=e.autostart||!e.hud?"play":"title",ae=!!W&&(!e.hud||e.autostart)&&!e.hud;const $=new Set,Q={move:new zt,run:!1,crouch:!1,lookDX:0,lookDY:0};let I=!1,U=!1;const Z={id:-1,x:0,y:0,cx:0,cy:0},ge={id:-1,x:0,y:0};let Ae=!1,De=0,We=0;const tt=.0022,at=it("hud"),pt=it("panel"),nt=it("title"),Xe=C=>{const V=it("toast");V.textContent=C,V.classList.add("show"),clearTimeout(Xe.h),Xe.h=window.setTimeout(()=>V.classList.remove("show"),1800)},fe=C=>{F=C,nt.hidden=C!=="title",at.hidden=C==="title"||!e.hud,pt.hidden=C!=="pause",C!=="play"&&document.pointerLockElement&&document.exitPointerLock()};fe(F);const ze=()=>{F==="play"&&r.value.sound&&E.start()};window.addEventListener("click",ze),window.addEventListener("pointerdown",ze),window.addEventListener("touchend",ze,{passive:!0});const Ve=()=>{if(!(Do||!e.hud))try{const C=n.requestPointerLock();C&&typeof C.catch=="function"&&C.catch(()=>{})}catch{}};it("explore").addEventListener("click",()=>{ae=!1,fe("play"),Ve()});const ft=()=>fe("pause");it("title-gear").addEventListener("click",ft),it("btn-pause").addEventListener("click",ft),it("panel-close").addEventListener("click",()=>fe(nt.hidden||F!=="title"?"play":"title")),it("btn-resume").addEventListener("click",()=>{fe("play"),Ve()}),it("btn-restart").addEventListener("click",()=>{N(s),fe("play"),Ve(),Xe(t?"Back at the Eva lawn":a?"Back at the Jorge bench":o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&F==="play"&&!Do&&fe("pause")}),n.addEventListener("click",()=>{F==="play"&&!document.pointerLockElement&&Ve()}),window.addEventListener("keydown",C=>{var V,y;C.repeat||ze(),$.add(C.code),C.code==="Escape"&&(F==="pause"?(fe("play"),Ve()):F==="play"&&fe("pause")),F==="play"&&(C.code==="KeyF"&&!C.shiftKey&&(r.set("flashlight",!r.value.flashlight),Xe(r.value.flashlight?"Torch on":"Torch off")),C.code==="KeyF"&&C.shiftKey&&((y=(V=document.documentElement).requestFullscreen)==null||y.call(V)),C.code==="KeyG"&&(r.set("bounce",!r.value.bounce),Xe(r.value.bounce?"Bounced light on":"Bounced light off")),C.code==="KeyC"&&(I=!I),C.code==="KeyP"&&se())}),window.addEventListener("keyup",C=>$.delete(C.code)),window.addEventListener("blur",()=>$.clear()),document.addEventListener("mousemove",C=>{F==="play"&&(document.pointerLockElement===n?(Q.lookDX+=C.movementX*tt,Q.lookDY+=C.movementY*tt):Ae&&(Q.lookDX+=(C.clientX-De)*tt*1.4,Q.lookDY+=(C.clientY-We)*tt*1.4,De=C.clientX,We=C.clientY))}),n.addEventListener("mousedown",C=>{Ae=!0,De=C.clientX,We=C.clientY}),window.addEventListener("mouseup",()=>Ae=!1);const qe=it("stick"),ut=qe.querySelector("i");qe.addEventListener("touchstart",C=>{const V=C.changedTouches[0],y=qe.getBoundingClientRect();Z.id=V.identifier,Z.cx=y.left+y.width/2,Z.cy=y.top+y.height/2,Z.x=(V.clientX-Z.cx)/(y.width/2),Z.y=(V.clientY-Z.cy)/(y.height/2),C.preventDefault()},{passive:!1});const Dt=C=>{for(const V of Array.from(C.changedTouches))if(V.identifier===Z.id){const y=qe.getBoundingClientRect();let b=(V.clientX-Z.cx)/(y.width/2),D=(V.clientY-Z.cy)/(y.height/2);const q=Math.hypot(b,D);q>1&&(b/=q,D/=q),Z.x=b,Z.y=D,ut.style.transform="translate("+b*34+"px,"+D*34+"px)"}else V.identifier===ge.id&&(Q.lookDX+=(V.clientX-ge.x)*.0048,Q.lookDY+=(V.clientY-ge.y)*.0048,ge.x=V.clientX,ge.y=V.clientY);C.preventDefault()},Ct=C=>{for(const V of Array.from(C.changedTouches))V.identifier===Z.id&&(Z.id=-1,Z.x=Z.y=0,ut.style.transform=""),V.identifier===ge.id&&(ge.id=-1)};n.addEventListener("touchstart",C=>{if(F!=="play")return;const V=C.changedTouches[0];ge.id<0&&(ge.id=V.identifier,ge.x=V.clientX,ge.y=V.clientY),C.preventDefault()},{passive:!1}),window.addEventListener("touchmove",Dt,{passive:!1}),window.addEventListener("touchend",Ct),window.addEventListener("touchcancel",Ct),it("btn-crouch").addEventListener("click",()=>I=!I),it("btn-run").addEventListener("click",()=>{U=!U,it("btn-run").classList.toggle("on",U)}),it("btn-torch").addEventListener("click",()=>r.set("flashlight",!r.value.flashlight));const ot=[["exposure",C=>(C>=0?"+":"")+C.toFixed(1)+" EV"],["bodycam",C=>Math.round(C*100)+"%"],["motion",C=>Math.round(C*100)+"%"],["sharpness",C=>Math.round(C*100)+"%"]];for(const[C,V]of ot){const y=it("s-"+C),b=it("o-"+C);y.value=String(r.value[C]),b.textContent=V(Number(y.value)),y.addEventListener("input",()=>{r.set(C,Number(y.value)),b.textContent=V(Number(y.value))})}const Le=it("s-quality"),G=()=>Le.querySelectorAll("button").forEach(C=>C.classList.toggle("on",C.dataset.q===r.value.quality));G(),Le.querySelectorAll("button").forEach(C=>C.addEventListener("click",()=>{const V=C.dataset.q;r.set("quality",V),h.setQuality(J0[V]),k(),x(),G(),Xe(J0[V].label)}));const O=it("s-time");O.value=r.value.time,O.addEventListener("change",()=>{r.set("time",O.value),x()});const K=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[C,V]of K){const y=it(C);y.checked=!!r.value[V],y.addEventListener("change",()=>r.set(V,y.checked))}r.on((C,V)=>{for(const[y,b]of K)b===V&&(it(y).checked=!!C[b]);V==="sound"&&(E.setEnabled(C.sound),C.sound&&E.start())});const ee=it("photo-views");for(const C of[...ia,...cs,...is,...ns]){const V=document.createElement("button");V.innerHTML="<b>"+C.id+"</b>"+C.label,V.title=C.note+" ("+C.photo+")",V.addEventListener("click",()=>{if(ns.includes(C)!==!!t||cs.includes(C)!==!!o||is.includes(C)!==!!a){const y=new URL(location.href);y.searchParams.set("cam",C.id),location.assign(y);return}N(C),fe("play"),Ve()}),ee.appendChild(V)}const le=it("t-compare");le.addEventListener("change",()=>it("compare").hidden=!le.checked);const se=()=>{h.render(l,i,{time:performance.now()/1e3,dt:1/60});const C=n.toDataURL("image/jpeg",.92),V=document.createElement("a"),y=new Date,b=D=>String(D).padStart(2,"0");V.download="villacana-"+y.getFullYear()+"-"+b(y.getMonth()+1)+"-"+b(y.getDate())+"T"+b(y.getHours())+"-"+b(y.getMinutes())+"-"+b(y.getSeconds())+".jpg",V.href=C,V.click(),Xe("Still saved")};it("btn-save").addEventListener("click",se),window.addEventListener("resize",k);let te=performance.now(),ie=0,ce=0,de=0,me=0,ye="",ue=0;const Pe={camera:i,pipeline:h,scene:l,store:r,world:z,player:m,frames:0,fps:0,openPanel:ft,goHero:N};window.__pilot=Pe;const Se=C=>{const V=Math.min(.1,(C-te)/1e3);te=C;const y=C/1e3;Ie.uTime.value=y;const b=r.value;if(Ie.uBounce.value+=((b.bounce?1:0)-Ie.uBounce.value)*Math.min(1,V*6),v.intensity=b.flashlight?14:0,F==="play"&&!ae){const D=q=>$.has(q)?1:0;Q.move.set(D("KeyD")-D("KeyA")+Z.x,D("KeyW")+D("ArrowUp")-D("KeyS")-D("ArrowDown")-Z.y),Q.lookDX+=(D("ArrowRight")-D("ArrowLeft"))*V*1.8,Q.run=$.has("ShiftLeft")||$.has("ShiftRight")||U||Math.hypot(Z.x,Z.y)>.95,Q.crouch=I,m.update(V,Q,b.motion)}else F==="title"&&(Q.lookDX=Math.sin(y*.15)*6e-4,Q.lookDY=0,Q.move.set(0,0),m.update(V,Q,b.motion));if(Q.lookDX=0,Q.lookDY=0,m.apply(i,ae?0:b.motion,y),P(),f.follow(i),E.update(i.position.x,i.position.y,i.position.z,m.yaw,z.coverAt(m.x,m.z),y),F==="play"&&e.hud){const D=t?"Eva · Teodoro · provisional":a?"Jorge · provisional":o?"Paseo · provisional":_c(m.x,m.z);D!==ye&&(ye=D,ue=y,it("place").textContent=D),it("place").style.opacity=y-ue<3.5?"1":"0"}z.motes.group.visible=b.shafts,z.motes.bind(c,h.height/(2*Math.tan(i.fov*Math.PI/360))),h.render(l,i,{time:y,dt:V}),ie++,me++,de+=V,de>1&&(ce=me/de,me=0,de=0),Pe.frames=ie,Pe.fps=Math.round(ce),requestAnimationFrame(Se)};m.onStep=C=>E.step(z.surfaceAt(m.x,m.z),C,Q.crouch),requestAnimationFrame(Se)}Wc().catch(e=>ya(String(e&&e.message?e.message:e)));export{je as M,t1 as a,yc as b,Ec as c,Tc as d,qn as e,vc as f,dc as g,M0 as h,R1 as i,Uc as l,Ke as m,Ca as p,dt as r,Ze as t,Gt as x};
