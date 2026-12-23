const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-Crx6dLv3.js","./asset-r0oZAWzA.js","./RoundedBoxGeometry-BqKS22ci.js","./skeleton-DFbt8Vyp.js","./materials-DzRTmVqs.js","./materials-UxG7qVTZ.js","./modulepreload-polyfill-B5Qt9EMX.js","./middle_pool-BNzsJkKy.js","./junction_lawns-CobQDYWF.js","./index-CrT6NaEv.js","./jorge-lane-C7d4v7Au.js","./pool-levels-0Jop4k9V.js","./index-DvysJr4A.js","./smooth-path-BTCuaY_-.js","./paseo-details-xOb58Vys.js","./catalog-D-RQL_zT.js"])))=>i.map(i=>d[i]);
var X1=Object.defineProperty;var Z1=(e,t,o)=>t in e?X1(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var ke=(e,t,o)=>Z1(e,typeof t!="symbol"?t+"":t,o);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as h1,a as Rt,g as Ms,l as K1,c as Ho,m as vs,d as uo,e as Ia,n as C0,w as q0,f as Cs,G as J1,h as ea,i as m0,j as gn,k as So,o as Da,p as qa,s as Q1,_ as _n}from"./middle_pool-BNzsJkKy.js";import{V as F0,C as Ye,b as j,D as er,R as ga,H as Pn,B as ro,F as n0,O as tr,S as wa,M as wt,c as xa,W as f1,L as $s,d as g0,e as A0,U as ta,f as or,g as sr,N as nr,h as ar,P as rr,i as ir,j as cr,k as Pt,I as so,l as lr,m as hr,n as fr,o as dr,p as An,q as d1,r as u1,s as ur,t as pr,u as io,G as O0,v as En,w as Ca,a as mr,x as ba,y as Os,Q as $o,z as Wo,A as vr,E as gr,J as wr,K as ya,T as D0,X as Jo,Y as Ma,Z as xr,_ as dn,$ as ho,a0 as xo,a1 as br,a2 as yr,a3 as Bs,a4 as jo,a5 as Sa,a6 as Mr,a7 as Ga,a8 as Sr,a9 as zr,aa as kr,ab as Pr,ac as Ar,ad as Er}from"./asset-r0oZAWzA.js";import{c as R0,a as Tn,d as _a,b as Rn,e as Lo,l as Ra,f as un}from"./junction_lawns-CobQDYWF.js";function pn(e){let t=0;for(let o=0;o<e.length;o++){const a=e[o],s=e[(o+1)%e.length];t+=a[0]*s[1]-s[0]*a[1]}return t/2}function Po(e,t,o){let a=!1;for(let s=0,r=o.length-1;s<o.length;r=s++){const n=o[s][0],h=o[s][1],l=o[r][0],c=o[r][1];h>t!=c>t&&e<(l-n)*(t-h)/(c-h)+n&&(a=!a)}return a}function p1(e,t,o,a,s,r){const n=s-o,h=r-a,l=n*n+h*h;let c=l>0?((e-o)*n+(t-a)*h)/l:0;return c=Math.max(0,Math.min(1,c)),Math.hypot(e-(o+c*n),t-(a+c*h))}function Tr(e,t,o){let a=1/0;for(let s=0;s+1<o.length;s++)a=Math.min(a,p1(e,t,o[s][0],o[s][1],o[s+1][0],o[s+1][1]));return a}function Ir(e){let t=1/0,o=1/0,a=-1/0,s=-1/0;for(const r of e)t=Math.min(t,r[0]),o=Math.min(o,r[1]),a=Math.max(a,r[0]),s=Math.max(s,r[1]);return[t,o,a,s]}function Kt(e,t){const o=Math.hypot(t[0],t[1]),a=t[0]/o,s=t[1]/o;return{ox:e[0],oz:e[1],ax:a,az:s,cx:-s,cz:a}}function ot(e,t,o){const a=t-e.ox,s=o-e.oz;return[a*e.ax+s*e.az,a*e.cx+s*e.cz]}function $(e,t,o){return[e.ox+e.ax*t+e.cx*o,e.oz+e.az*t+e.cz*o]}const Ys=(e,t,o)=>Math.max(t,Math.min(o,e)),B0={axis:h1.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},Lt={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:Rt.end,stoneFrom:Rt.across[0]}},Wa={along:8*Lt.ramp.pitch-Lt.gate,across:2*Lt.ramp.pitch-(Lt.ramp.crossPhase+1.5*Lt.ramp.pitch)},Ie=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:ja,apron:Wn,lane:jn}=B0,m1=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${ja.along.map(Ie)}));
  vec2 d = p - vec2(${ja.origin.map(Ie)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${Ie(B0.crossing)};
  pitch = apron ? ${Ie(Wn.pitch)} : ${Ie(jn.pitch)};
  edge = (apron ? ${Ie(Wn.edge)} : ${Ie(jn.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${Ie(B0.slot)} : ${Ie(B0.crossing)}),
              w.y + (apron ? ${Ie(Wn.crossPhase)} : ${Ie(jn.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${Ie(B0.slot)}) < ${Ie(B0.slotHalfBand)}
      || abs(w.x-${Ie(B0.crossing)}) < ${Ie(B0.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:La,ramp:Dr,porch:Fa}=Lt,qr=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${Ie(La.phase)},0.);
  vec2 landing = (p + vec2(${Ie(Wa.along)},${Ie(Wa.across)}))
                  * (${Ie(La.pitch)}/${Ie(Dr.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${Ie(Fa.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${Ie(Fa.insert)}) return clay;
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
`,ss=Kt(B0.axis.origin,B0.axis.along),go=(e,t)=>ot(ss,e,t),N0=(e,t)=>$(ss,e,t),v1=30,Gr=Kt(R0.foot,[R0.toward[0]-R0.foot[0],R0.toward[1]-R0.foot[1]]),za=e=>$(Gr,v1,-e),In=go(...za(0))[0],Ss=[[2,.85],[6.4,.95],[B0.slot,.57],[B0.crossing,.57],[In,.6]];function gs(e){for(let t=1;t<Ss.length;t++){const[o,a]=Ss[t-1],[s,r]=Ss[t];if(e<=s)return a+(r-a)*Math.max(0,(e-o)/(s-o))}return .6}function _r(e,t){const[o,a]=go(e,t);return o>=2&&o<In&&Math.abs(a)<1.15?gs(o):void 0}function Rr(e,t){const[o,a]=go(e,t);return o>=2.2&&o<In+.35&&Math.abs(a)<(o<=11.45?.78:.69)}function oa(e,t){const[o,a]=go(e,t);return o<25.6&&Math.abs(a)<2.3}function Wr(e,t){const[o,a]=go(e,t);return o>14&&o<25.7&&a>0&&a<2.25}function jr(e,t){const[o,a]=go(e,t);return a>0&&a<1.25&&(Math.abs(o-17.48)<.93&&a>.67||Math.abs(o-22.83)<.86&&a>.54)}function lo(e){const t=e.map(o=>o.length);return()=>e.forEach((o,a)=>{o.length=t[a]})}const Fo={x:-170.47,z:63.99,turn:-45,soil:.6},Ns=93.6,Gs=Ns-Tn.end,qt=-.27,_s=-Tn.across[0],Qo=Tn.risers.map(e=>Ns-e),ws=71.7,Dn=123;function ps(e,t){return t<_s?qt*Qo.filter(o=>e>o).length/Qo.length:qt*Ys((e-Gs)/Tn.end,0,1)}function Lr(e,t){const[o,a]=go(e,t);if(o>=ws&&o<=Dn&&Math.abs(a)<=.95)return ps(o,a);if(o>=94.6&&o<=96.6&&a>=-2&&a<-.95)return qt}function Fr(e,t){const[o,a]=go(e,t);return o>=64&&o<Dn-.35&&Math.abs(a)<(o<71.7?.56:.61)||o>=94.85&&o<=96.35&&a>-1.76&&a<0}function Ln(e,t){const[o,a]=N0(e,t);return{x:o,z:a}}const Nr=[[26,-.45,1.5],[29.7,-.45,1.5]],Go=Kt(Ms.center,Ms.forward),Ao=(e,t)=>$(Go,e,t),g1=(e,t)=>ot(Go,e,t),{beds:Vr,openings:Ur,doorway:Fn,paving:sa}=K1,na=[...sa.sections,...Nr],zs=na.slice(1).flatMap(([e,t,o],a)=>{const[s,r,n]=na[a];return s<e?[{a:s,b:e,l:r,r:t,t:n,s:o}]:[]});function Na(e,t){if(t<96||t>131||e<-132||e>-110)return!1;const[o,a]=g1(e,t),s=.23;if(o<-7.6||o>na.at(-1)[0]-s)return!1;if(o<.35)return Math.abs(a)<Ms.opening/2-s;const r=zs.find(h=>o<=h.b),n=(o-r.a)/(r.b-r.a);return a>r.l+(r.r-r.l)*n+s&&a<r.t+(r.s-r.t)*n-s}const w1=Ur.map(e=>{const[t,o]=e.facade,a=o[0]-t[0],s=o[1]-t[1],r=Kt(t,[a,s]);return{...e,frame:r,mid:Math.hypot(a,s)*e.at}}),z0=Kt([...Lt.origin],[...Lt.along]),b0=Lt.end,Rs=[0,10,18,20.78,22.212226,23.61,29.5,b0],X0=e=>-.88552083*Math.max(0,(e-29.5)/(b0-29.5)),yo=(e,t=0)=>$(z0,e,t+X0(e)),Nn=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(Lt.gate-Lt.ramp.end)/13.2];function Zt(e){const t=Math.max(1,Rs.findIndex(o=>o>=e));return Nn[t-1]+(Nn[t]-Nn[t-1])*(e-Rs[t-1])/(Rs[t]-Rs[t-1])}function qn(e,t){const[o,a]=ot(z0,e,t);return[o,a-X0(o)]}function $r(e,t){const[o,a]=qn(e,t);if(Math.abs(o-22.212226)<.77&&a>=-2.1&&a<-1)return .6;if(o>=-1e-7&&o<=b0&&Math.abs(a)<=1)return Zt(o)}function Br(e,t){const[o,a]=qn(e,t);if(!(o<-.5||o>b0||Math.abs(a)>1.5))return Math.abs(o-22.212226)<.77&&a<-.74?!0:o>=-1e-7&&Math.abs(a)<(o>b0-.45?.61:.77)}const Hr=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,t,o,a])=>[[e,o],[t,o],[t,a],[e,a]].map(([s,r])=>$(z0,s,r)));function Or(e,t){const[o,a]=ot(z0,e,t);return o>11&&o<34.6&&a>-4.2&&a<5.4}const Yr=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,t,o,a,s])=>{const[r,n]=yo(Number(t));return{id:"W2-"+e,label:String(s),photo:"IMG_"+e,x:r,z:n,yaw:Number(o),pitch:Number(a),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),Xr=[{s:11.45,c:-2.34,y:2.29,nx:-z0.ax,nz:-z0.az},{s:26.68,c:1.04,y:2.03,nx:-z0.cx,nz:-z0.cz}].map(({s:e,c:t,y:o,nx:a,nz:s})=>{const[r,n]=$(z0,e,t);return{x:r,y:o,z:n,nx:a,nz:s,w:.69,text:"CALLE EVA"}}),Ws={x0:-186,x1:-117,z0:10,z1:126},Zr={x0:-250,x1:-100,z0:-20,z1:140},Kr=36.4552,Jr=-5.05,[Qr,ei]=Ao(-1.45,0),[ti,oi]=Ao(12,.14),aa=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...Yr,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Ln(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Ln(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Ln(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:Qr,z:ei,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:ti,z:oi,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function si(e){if(!e)return null;const t=e.toUpperCase();return aa.find(o=>o.id===t)??null}const ns={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},Ks={grain:.019,halo:.032,fringe:0,distort:.103},Va={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function ni(){const e=new URLSearchParams(location.search),t=e.get("q"),o=e.get("t"),a=s=>{const r=e.get(s);return r?Number(r):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:t&&t in ns?t:null,time:o==="golden"||o==="afternoon"||o==="midday"?o:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:a("w"),h:a("h"),debug:e.get("debug")}}const Ts=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function Js(){const e=new er(new Uint16Array(4),1,1,1);return e.format=ga,e.type=Pn,e.needsUpdate=!0,e}const ft={uTime:{value:0},uSunDir:{value:new j(0,1,0)},uSunColor:{value:new Ye(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new Ye(.8,.6,.4)},uSkyZenith:{value:new Ye(.1,.2,.4)},uSkyMid:{value:new Ye(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new Ye(1,.5,.2)},uSkyGround:{value:new Ye(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:Js()},uProbeB:{value:Js()},uProbeC:{value:Js()},uProbeD:{value:Js()},uProbeOrigin:{value:new j(0,0,0)},uProbeSize:{value:new j(1,1,1)},uProbeOn:{value:0},uPcss:{value:new F0(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new F0(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new F0(0,0,-100,1))},uGroundBounce:{value:new Ye(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new F0(0,0,0,0))},uSkyWarm:{value:0}},ka=new ro;ka.setAttribute("position",new n0([-1,-1,0,3,-1,0,-1,3,0],3));ka.setAttribute("uv",new n0([0,0,2,0,0,2],2));const ai="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Xs=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,ri=new tr(-1,1,1,-1,0,1),x1=new wa,Pa=new wt(ka,void 0);Pa.frustumCulled=!1;x1.add(Pa);function po(e,t,o={}){return new xa({vertexShader:ai,fragmentShader:e,uniforms:t,defines:o,depthTest:!1,depthWrite:!1,toneMapped:!1})}function mo(e,t,o){Pa.material=t,e.setRenderTarget(o),e.render(x1,ri)}function Mo(e,t,o={}){return new f1(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(t)),{type:Pn,format:ga,minFilter:$s,magFilter:$s,depthBuffer:!1,generateMipmaps:!1,...o})}const ii=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${Xs}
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
}`,ci=`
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
}`;class li{constructor(t,o){ke(this,"rt");ke(this,"tmp");ke(this,"gtao");ke(this,"blur");ke(this,"frame",0);this.rt=Mo(t,o,{type:ta}),this.tmp=Mo(t,o,{type:ta}),this.gtao=po(ii,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new A0},uProj:{value:new A0},uRes:{value:new g0(t,o)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=po(ci,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new g0(1/t,1/o)},uProjInv:{value:new A0}})}resize(t,o){this.rt.setSize(t,o),this.tmp.setSize(t,o),this.gtao.uniforms.uRes.value.set(t,o),this.blur.uniforms.uTexel.value.set(1/t,1/o)}render(t,o,a,s){const r=this.gtao.uniforms;r.tDepth.value=a,r.tG.value=s,r.uProjInv.value.copy(o.projectionMatrixInverse),r.uProj.value.copy(o.projectionMatrix),r.uFrame.value=this.frame++%16,mo(t,this.gtao,this.tmp);const n=this.blur.uniforms;n.tAO.value=this.tmp.texture,n.tDepth.value=a,n.uProjInv.value.copy(o.projectionMatrixInverse),mo(t,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const hi=`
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
}`,fi=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class di{constructor(t,o){ke(this,"down",[]);ke(this,"up",[]);ke(this,"downMat");ke(this,"upMat");ke(this,"levels",5);this.downMat=po(hi,{tSrc:{value:null},uTexel:{value:new g0},uClamp:{value:40}}),this.upMat=po(fi,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new g0},uMix:{value:.9}}),this.build(t,o)}build(t,o){for(const a of[...this.down,...this.up])a.dispose();this.down=[],this.up=[];for(let a=0;a<this.levels;a++){const s=Math.pow(2,a+1);this.down.push(Mo(t/s,o/s)),this.up.push(Mo(t/s,o/s))}}resize(t,o){this.build(t,o)}get output(){return this.up[0].texture}render(t,o,a,s){let r=o,n=a,h=s;for(let f=0;f<this.levels;f++)this.downMat.uniforms.tSrc.value=r,this.downMat.uniforms.uTexel.value.set(1/n,1/h),mo(t,this.downMat,this.down[f]),r=this.down[f].texture,n=this.down[f].width,h=this.down[f].height;let l=this.down[this.levels-1].texture,c=this.down[this.levels-1].width,i=this.down[this.levels-1].height;for(let f=this.levels-1;f>=0;f--)this.upMat.uniforms.tLow.value=l,this.upMat.uniforms.tHigh.value=this.down[f].texture,this.upMat.uniforms.uTexel.value.set(1/c,1/i),this.upMat.uniforms.uMix.value=f===this.levels-1?0:.85,mo(t,this.upMat,this.up[f]),l=this.up[f].texture,c=this.up[f].width,i=this.up[f].height}dispose(){for(const t of[...this.down,...this.up])t.dispose()}}const ui=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${Xs}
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
}`,pi=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${Xs}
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
  vec3 raw = texture2D(tHdr, uv).rgb;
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
  if (uCourt > 0.0) {
    // Use the meter before the exposure slider, sharpening or bloom.
    // A narrow linear ramp exaggerates wear on clay and stone. Blend
    // over several exposure stops to retain variation within each tile.
    float sunlit = smoothstep(-6.35, -2.6, log2(max(luma(raw) * meter, 1e-5)));
    col *= mix(1.0, fall, uCourt) * exp2(1.55 * uCourt * sunlit);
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
  outc *= mix(fall, 1.0, uCourt);
  // grain, animated; dither
  float gn = ign(gl_FragCoord.xy + floor(uTime * 24.0) * 11.3) - 0.5;
  outc += gn * uGrain * (0.35 + 0.65 * (1.0 - lm / (lm + 0.5)));
  outc += (ign(gl_FragCoord.xy * 1.7 + 3.0) - 0.5) / 255.0;
  gl_FragColor = vec4(outc, 1.0);
}`,mi=`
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
}`;class vi{constructor(t,o){ke(this,"merged");ke(this,"ldr");ke(this,"fxaa");ke(this,"merge");ke(this,"comp");this.merged=Mo(t,o,{generateMipmaps:!0,minFilter:or}),this.ldr=Mo(t,o,{type:ta}),this.fxaa=po(mi,{tSrc:{value:null},uRes:{value:new g0(t,o)}}),this.merge=po(ui,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new g0(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new F0(0,0,0,0)},uGRes:{value:new g0(t,o)}}),this.comp=po(pi,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new g0(t,o)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:Ks.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:Ks.halo},uFringe:{value:Ks.fringe},uDistort:{value:Ks.distort},uAutoExp:{value:1},uSunUV:{value:new j},uSunCol:{value:new Ye},uFlare:{value:1},uGlare:{value:new j},uWarm:ft.uSkyWarm})}resize(t,o){this.merged.setSize(t,o),this.ldr.setSize(t,o),this.comp.uniforms.uRes.value.set(t,o),this.fxaa.uniforms.uRes.value.set(t,o),this.merge.uniforms.uGRes.value.set(t,o)}setHaze(t,o,a,s){this.merge.uniforms.uHazeCol.value.set(t,o,a,s)}mergeInputs(t,o,a,s,r,n,h,l,c){const i=this.merge.uniforms;i.tDepth.value=h??null,l&&(i.uNear.value=l.near,i.uFar.value=l.far),c&&i.uShaftRes.value.copy(c),i.tColor.value=o,i.tG.value=a,i.tAO.value=s,i.tShaft.value=r,i.tSSR.value=n,i.uAO.value=s?1:0,i.uShaft.value=r?1:0,i.uSSR.value=n?1:0,mo(t,this.merge,this.merged)}finish(t,o,a,s,r){const n=this.comp.uniforms;n.uSunUV.value.copy(r.sunUV),n.uSunCol.value.copy(r.sunCol),n.uFlare.value=r.flare,r.glare?n.uGlare.value.copy(r.glare):n.uGlare.value.set(0,0,0),n.tHdr.value=o,n.tBloom.value=a,n.tExp.value=s,n.tG.value=r.gbuf,n.uCourt.value=r.court,n.uEV.value=r.ev,n.uBodycam.value=r.bodycam,n.uSharp.value=r.sharp,n.uGrain.value=r.grain,n.uTime.value=r.time,n.uTone.value=r.tone,n.uAutoExp.value=r.auto?1:0,mo(t,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,mo(t,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const gi=`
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
}`;class wi{constructor(){ke(this,"a",Mo(1,1));ke(this,"b",Mo(1,1));ke(this,"mat");ke(this,"first",1);this.mat=po(gi,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new g0(1,1)}})}get texture(){return this.a.texture}render(t,o,a,s,r,n){const h=this.mat.uniforms;h.tColor.value=o,h.tG.value=n,h.tPrev.value=this.a.texture,h.uDt.value=Math.min(r,.1),h.uFirst.value=this.first,h.uSize.value.set(a,s),this.first=0,mo(t,this.mat,this.b);const l=this.a;this.a=this.b,this.b=l}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const h0={segments:24,rectangles:8,mats:4,air:4};function ks(e,t,o){if(t>o)throw new RangeError(`Pilot ${e}: ${t} entries exceed capacity ${o}`)}function ls(e){return{value:Array.from({length:e},()=>new F0(0,0,0,0))}}function Qs(e,t){const o=new Map;for(const a of e){if(!a.id||o.has(a.id))throw Error(`Invalid or duplicate ${t} ID: ${a.id}`);o.set(a.id,a)}return o}function xi(e){const t=Qs(e,"section"),o=new Map;let a=0,s=0,r=0;for(const y of t.values()){o.set(y.id,Qs(y.lanes,y.id+" lane")),Qs(y.rectangles,y.id+" rectangle"),Qs(y.mats,y.id+" mat");for(const w of y.lanes){if(w.pts.length<2)throw Error(`Empty lane ${y.id}/${w.id}`);a+=w.pts.length-1}s+=y.rectangles.length,r+=y.mats.length}ks("lane segments",a,h0.segments),ks("rectangles",s,h0.rectangles),ks("mats",r,h0.mats);const n=ls(h0.segments),h=ls(h0.segments),l=ls(h0.rectangles),c=ls(h0.rectangles),i=ls(h0.rectangles),f=ls(h0.mats),u={value:new F0(0,0,0,0)};let m=0,p=0,d=0;for(const y of t.values()){const w=o.get(y.id);for(const g of[...w.keys()].sort()){const z=w.get(g);let A=0;for(let k=1;k<z.pts.length;k++){const[P,b]=z.pts[k-1],[E,q]=z.pts[k],B=Math.hypot(E-P,q-b);if(!(B>0&&Number.isFinite(B)&&z.hw>0))throw Error(`Invalid segment ${y.id}/${g}/${k-1}`);n.value[m].set(P,b,E,q),h.value[m++].set(z.hw,z.front,A,z.kind),A+=B}}for(const g of y.rectangles)l.value[p].set(g.f.ox,g.f.oz,g.f.ax,g.f.az),c.value[p].set(g.a0,g.a1,g.c0,g.c1),i.value[p++].set(g.kind,g.y,0,0);for(const g of y.mats)f.value[d].set(g.x,g.z,g.along,g.angle),u.value.setComponent(d++,g.across)}function v(y,w,g){var A,k;const z=(k=(A=o.get(y))==null?void 0:A.get(w))==null?void 0:k.pts;if(!(z!=null&&z[g])||!z[g+1])throw Error(`Missing paving axis ${y}/${w}/${g}`);return{value:new F0(...z[g],...z[g+1])}}return{segment:v,uniforms:{uLaneA:n,uLaneB:h,uRectA:l,uRectB:c,uRectC:i,uMatA:f,uMatAcross:u}}}const bi=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${h0.air}]; uniform vec4 uAirB[${h0.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${Xs}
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
  for (int i = 0; i < ${h0.air}; i++) {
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
  for (int i = 0; i < ${h0.air}; i++) {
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
}`;class yi{constructor(t,o,a,s){ke(this,"rt");ke(this,"mat");ke(this,"frame",0);ke(this,"invVP",new A0);ks("shaft air boxes",s.length,h0.air),this.rt=Mo(t,o);const r=Array.from({length:h0.air},()=>new F0),n=Array.from({length:h0.air},()=>new F0);s.forEach((h,l)=>{r[l].set(h.cx,h.cz,h.halfLen,h.halfWidth),n[l].set(h.ax,h.az,h.density,h.height)}),this.mat=po(bi,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new A0},uCam:{value:new j},uSunDir:{value:new j},uSunColor:{value:new Ye},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:r},uAirB:{value:n}},{STEPS:String(a)})}setSteps(t){this.mat.defines.STEPS=String(t),this.mat.needsUpdate=!0}resize(t,o){this.rt.setSize(t,o)}render(t,o,a,s,r,n){const h=s.shadow.map;if(!h)return!1;const l=this.mat.uniforms;return this.invVP.copy(o.projectionMatrix).multiply(o.matrixWorldInverse).invert(),l.tDepth.value=a,l.tShadow.value=h.texture,l.uShadowMat.value.copy(s.shadow.matrix),l.uCam.value.copy(o.position),l.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),l.uSunColor.value.copy(r),l.uFrame.value=this.frame++%32,l.uTime.value=performance.now()/1e3,l.uNear.value=o.near,l.uFar.value=o.far,l.uGain.value=n,l.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,mo(t,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const Mi=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${Xs}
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
}`;class Si{constructor(t,o,a){ke(this,"rt");ke(this,"mat");ke(this,"frame",0);this.rt=Mo(t,o),this.mat=po(Mi,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new A0},uProjInv:{value:new A0},uFrame:{value:0}},{SSR_STEPS:String(a)})}resize(t,o){this.rt.setSize(t,o)}render(t,o,a,s,r){const n=this.mat.uniforms;n.tColor.value=a,n.tDepth.value=s,n.tG.value=r,n.uProj.value.copy(o.projectionMatrix),n.uProjInv.value.copy(o.projectionMatrixInverse),n.uFrame.value=this.frame++%16,mo(t,this.mat,this.rt)}dispose(){this.rt.dispose()}}const zi=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class ki{constructor(t,o){ke(this,"renderer");ke(this,"sceneRT");ke(this,"width",2);ke(this,"height",2);ke(this,"preset",ns.balanced);ke(this,"caps");ke(this,"ao",null);ke(this,"shafts",null);ke(this,"ssr",null);ke(this,"bloom");ke(this,"exposure",new wi);ke(this,"comp");ke(this,"debugMat",po(zi,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));ke(this,"airs",[]);ke(this,"sun",null);ke(this,"sunColor",new Ye(1,1,1));ke(this,"shaftGain",1);ke(this,"flare",1);ke(this,"glareWorld",null);ke(this,"glareAmt",0);ke(this,"glareV",new j);ke(this,"hazeDensity",.03);ke(this,"hazeScale",1.1);ke(this,"preRender",[]);ke(this,"debug",null);ke(this,"fixedExposure",null);ke(this,"viewEV",0);ke(this,"sunUV",new j);ke(this,"sunTmp",new j);ke(this,"camera",null);ke(this,"shaftResV",new g0(1,1));this.settings=o;const a=new sr({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=a,a.toneMapping=nr,a.outputColorSpace=ar,a.shadowMap.enabled=!0,a.shadowMap.type=rr,a.shadowMap.autoUpdate=!1,a.autoClear=!0,a.setClearColor(0,1);const s=a.getContext(),r=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:r,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:r?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const t=ft.uSkyWarm.value,o=this.hazeScale;this.comp.setHaze(this.sunColor.r*o,this.sunColor.g*o*.8,this.sunColor.b*o*.5,t>0?this.hazeDensity*t:0)}setQuality(t){this.preset=t,this.build()}fit(t,o,a,s=1){let r=t*a,n=o*a;const h=this.preset.maxPixels,l=Math.min(1,Math.sqrt(h/(r*n)))*s;r=Math.max(2,Math.round(r*l)),n=Math.max(2,Math.round(n*l)),!(r===this.width&&n===this.height&&this.sceneRT)&&(this.width=r,this.height=n,this.renderer.setPixelRatio(1),this.renderer.setSize(r,n,!1),this.build())}build(){var c,i,f,u;const t=this.width,o=this.height,a=this.preset,s=Math.min(a.msaa,this.caps.maxSamples);this.caps.msaa=s,(c=this.sceneRT)==null||c.dispose();const r=new ir(t,o);r.type=cr,this.sceneRT=new f1(t,o,{type:Pn,format:ga,count:2,samples:s,minFilter:$s,magFilter:$s,depthBuffer:!0,depthTexture:r,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const n=m=>[Math.max(2,Math.round(t*m)),Math.max(2,Math.round(o*m))];if((i=this.ao)==null||i.dispose(),this.ao=null,a.gtao!=="off"){const[m,p]=n(a.gtao==="half"?.5:1);this.ao=new li(m,p)}(f=this.shafts)==null||f.dispose();const[h,l]=n(a.rayScale);if(this.shafts=new yi(h,l,a.steps,this.airs),(u=this.ssr)==null||u.dispose(),this.ssr=null,a.ssr!=="off"){const[m,p]=n(a.ssr==="half"?.5:1);this.ssr=new Si(m,p,a.ssr==="full"?40:28)}this.bloom?this.bloom.resize(t,o):this.bloom=new di(t,o),this.comp?this.comp.resize(t,o):this.comp=new vi(t,o),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(t){this.airs=t,this.sceneRT&&this.build()}render(t,o,a){const s=this.renderer,r=this.settings();for(const u of this.preRender)u(s,t,o);this.camera=o,ft.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(t,o);const n=this.sceneRT.depthTexture,h=this.sceneRT.textures[0],l=this.sceneRT.textures[1];let c=null;this.ao&&r.ao&&(this.ao.render(s,o,n,l),c=this.ao.rt.texture);let i=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(s,o,n,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let f=null;this.ssr&&r.reflections&&(this.ssr.render(s,o,h,n,l),f=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,h,l,c,i,f,n,o,this.shaftRes()),this.finishFrom(this.comp.merged.texture,a,r),s.setRenderTarget(null)}finishFrom(t,o,a){var h;const s=this.renderer;if(this.bloom.render(s,t,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,o.dt,this.sceneRT.textures[1]),this.debug){const l=this.debugMat.uniforms;let c=t;l.uMode.value=0,this.debug==="ao"&&this.ao?(c=this.ao.rt.texture,l.uMode.value=0):this.debug==="shafts"&&this.shafts?(c=this.shafts.rt.texture,l.uMode.value=2,l.uScale.value=1):this.debug==="g"?(c=this.sceneRT.textures[1],l.uMode.value=2,l.uScale.value=1):this.debug==="depth"?(c=this.sceneRT.depthTexture,l.uMode.value=1):this.debug==="ssr"&&this.ssr?(c=this.ssr.rt.texture,l.uMode.value=2):this.debug==="bloom"?(c=this.bloom.output,l.uMode.value=2,l.uScale.value=1):this.debug==="hdr"&&(c=this.sceneRT.textures[0],l.uMode.value=2,l.uScale.value=.3),l.tSrc.value=c,mo(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const l=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),c=l.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new j(0,0,-1).applyQuaternion(this.camera.quaternion).dot(l)>0&&Math.abs(c.x)<.98&&Math.abs(c.y)<.98&&this.sunUV.set(c.x*.5+.5,c.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const l=this.glareWorld.clone().project(this.camera),c=this.glareWorld.clone().sub(this.camera.position),i=new j(0,0,-1).applyQuaternion(this.camera.quaternion);c.dot(i)>0&&Math.abs(l.x)<.95&&Math.abs(l.y)<.95&&this.glareV.set(l.x*.5+.5,l.y*.5+.5,this.glareAmt)}const r=(h=this.camera)==null?void 0:h.position,n=r&&a.time==="midday"&&a.tone==="filmic"&&this.fixedExposure===null?1-Pt.smoothstep(Math.hypot(r.x+151.8,r.z-58.4),3.1,7):0;this.comp.finish(s,t,this.bloom.output,this.exposure.texture,{court:n,glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:a.exposure+this.viewEV,bodycam:a.bodycam,sharp:a.sharpness,grain:a.grain?.019:0,time:o.time,tone:a.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(t,o){const a=this.renderer,s=this.settings();for(const f of this.preRender)f(a,t,o);a.setRenderTarget(this.sceneRT),a.setClearColor(0,1),a.clear(!0,!0,!0),a.render(t,o);const r=this.sceneRT.depthTexture,n=this.sceneRT.textures[0],h=this.sceneRT.textures[1];let l=null;this.ao&&s.ao&&(this.ao.render(a,o,r,h),l=this.ao.rt.texture);let c=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(a,o,r,this.sun,this.sunColor,this.shaftGain)&&(c=this.shafts.rt.texture);let i=null;return this.ssr&&s.reflections&&(this.ssr.render(a,o,n,r,h),i=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(a,n,h,l,c,i,r,o,this.shaftRes()),this.comp.merged.texture}}const bo=Math.PI/180;function Pi(e,t,o){const s=e.getTime()/864e5+24405875e-1-2451545,r=(280.46+.9856474*s)%360,n=(357.528+.9856003*s)%360*bo,h=(r+1.915*Math.sin(n)+.02*Math.sin(2*n))*bo,l=(23.439-4e-7*s)*bo,c=Math.asin(Math.sin(l)*Math.sin(h)),i=Math.atan2(Math.cos(l)*Math.sin(h),Math.cos(h)),u=((280.46061837+360.98564736629*s)%360+o)*bo-i,m=t*bo,p=Math.sin(m)*Math.sin(c)+Math.cos(m)*Math.cos(c)*Math.cos(u),d=Math.asin(p),v=Math.atan2(Math.sin(u),Math.cos(u)*Math.sin(m)-Math.tan(c)*Math.cos(m))+Math.PI;return{elevation:d/bo,azimuth:(v/bo%360+360)%360}}function Ai(e){const t=e.elevation*bo,o=e.azimuth*bo;return[Math.sin(o)*Math.cos(t),Math.sin(t),-Math.cos(o)*Math.cos(t)]}function Ei(e){const t=Math.max(e,1.5),o=1/(Math.sin(t*bo)+.15*Math.pow(t+3.885,-1.253)),s=[.115,.17,.27].map(n=>Math.exp(-n*o)),r=Math.max(...s);return[s[0]/r,s[1]/r,s[2]/r]}const Ti={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},xs={el:NaN,az:NaN},No={el:NaN,az:NaN};function Ua(e){const t=Ti[e],o=Pi(new Date(t.when),Kr,Jr);t.el!==void 0&&t.az!==void 0&&(o.elevation=t.el,o.azimuth=t.az),e==="golden"&&Number.isFinite(No.el)&&Number.isFinite(No.az)&&(o.elevation=No.el,o.azimuth=No.az),Number.isFinite(xs.el)&&(o.elevation=xs.el),Number.isFinite(xs.az)&&(o.azimuth=xs.az);const a=Ai(o),s=new j(a[0],a[1],a[2]).normalize(),r=Ei(e==="golden"?Math.min(o.elevation,ft.uSkyWarm.value>0?5.5:8.5):o.elevation),n=new Ye(r[0],r[1],r[2]);return ft.uSunDir.value.copy(s),ft.uSunColor.value.copy(n),ft.uSunIntensity.value=t.sunPower*(.55+.45*Math.min(1,Math.sin(o.elevation*Math.PI/180)*3)),ft.uSkyHorizon.value.setRGB(...t.horizon),ft.uSkyMid.value.setRGB(...t.mid),ft.uSkyZenith.value.setRGB(...t.zenith),ft.uSkyGlow.value.setRGB(...t.glow),ft.uSkyGround.value.setRGB(...t.ground),{preset:e,sun:o,dir:s,colour:n}}const Ii=`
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
}`,Di=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,$a=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${Ii}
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
}`;function Ba(e,t){const o={};e?o.MRT="1":o.ENVCOOL="1",t&&(o.DISC="1",o.MOUNTAINS="1");const a=e?$a:$a.replace("layout(location = 1) out highp vec4 gNormal;","");return new xa({vertexShader:Di,fragmentShader:a,defines:o,uniforms:{uSunDir:ft.uSunDir,uSunColor:ft.uSunColor,uSkyHorizon:ft.uSkyHorizon,uSkyMid:ft.uSkyMid,uSkyGain:e?ft.uSkyGain:{value:1},uExpTex:ft.uExpTex,uSkyZenith:ft.uSkyZenith,uSkyGlow:ft.uSkyGlow,uSkyGround:ft.uSkyGround,uSkyWarm:ft.uSkyWarm,uDisc:{value:60}},side:dr,depthWrite:!1,depthTest:!1,toneMapped:!1})}class qi{constructor(t){ke(this,"dome");ke(this,"cubeRT");ke(this,"cubeCam");ke(this,"capScene",new wa);ke(this,"pmrem");ke(this,"envRT",null);this.renderer=t;const o=new so(1,3);this.dome=new wt(o,Ba(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const a=new wt(o,Ba(!1,!1));a.frustumCulled=!1,this.capScene.add(a),this.cubeRT=new lr(128,{type:Pn,generateMipmaps:!1}),this.cubeCam=new hr(.1,10,this.cubeRT),this.pmrem=new fr(t)}refreshEnvironment(t){this.cubeCam.update(this.renderer,this.capScene);const o=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=o,t.environment=o.texture}follow(t){this.dome.position.copy(t.position),this.dome.scale.setScalar(100)}}class yt{constructor(){ke(this,"pos",[]);ke(this,"nor",[]);ke(this,"uv",[]);ke(this,"idx",[]);ke(this,"seeds",[]);ke(this,"seed",0);ke(this,"extra",{});ke(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(t,o){this.extra[t]||(this.extra[t]=new Array(this.vertexCount*o).fill(0),this.extraSize[t]=o)}vertex(t,o,a,s,r){const n=this.vertexCount;this.pos.push(t[0],t[1],t[2]),this.nor.push(o[0],o[1],o[2]),this.uv.push(a,s),this.seeds.push(this.seed);for(const h of Object.keys(this.extra)){const l=this.extraSize[h],c=r&&r[h]?r[h]:new Array(l).fill(0);for(let i=0;i<l;i++)this.extra[h].push(c[i])}return n}tri(t,o,a){this.idx.push(t,o,a)}quad(t,o,a,s,r=0,n=0,h){const l=Ha(t,o,s),c=Math.hypot(o[0]-t[0],o[1]-t[1],o[2]-t[2]),i=Math.hypot(s[0]-t[0],s[1]-t[1],s[2]-t[2]),f=this.vertex(t,l,r,n,h),u=this.vertex(o,l,r+c,n,h),m=this.vertex(a,l,r+c,n+i,h),p=this.vertex(s,l,r,n+i,h);this.tri(f,u,m),this.tri(f,m,p)}quadUV(t,o,a,s,r,n,h,l){const c=Ha(t,o,s),i=this.vertex(t,c,r[0],r[1]),f=this.vertex(o,c,n[0],n[1]),u=this.vertex(a,c,h[0],h[1]),m=this.vertex(s,c,l[0],l[1]);this.tri(i,f,u),this.tri(i,u,m)}box(t,o,a,s,r,n){this.quad([t,o,n],[s,o,n],[s,r,n],[t,r,n],t,o),this.quad([s,o,a],[t,o,a],[t,r,a],[s,r,a],-s,o),this.quad([s,o,n],[s,o,a],[s,r,a],[s,r,n],n,o),this.quad([t,o,a],[t,o,n],[t,r,n],[t,r,a],-a,o),this.quad([t,r,n],[s,r,n],[s,r,a],[t,r,a],t,-n),this.quad([t,o,a],[s,o,a],[s,o,n],[t,o,n],t,a)}obox(t,o,a,s,r,n,h,l){const c=-s,i=a,f=r/2,u=n/2,m=(g,z)=>[t+a*g+c*z,o+s*g+i*z],p=m(-f,-u),d=m(f,-u),v=m(f,u),y=m(-f,u),w=(g,z)=>this.quad([g[0],h,g[1]],[z[0],h,z[1]],[z[0],l,z[1]],[g[0],l,g[1]],0,h);w(d,p),w(v,d),w(y,v),w(p,y),this.quad([p[0],l,p[1]],[y[0],l,y[1]],[v[0],l,v[1]],[d[0],l,d[1]],0,0)}horizontal(t,o,a=!0,s,r=[]){const n=[...t];for(const u of r)n.push(...u);const h=t.map(u=>new g0(u[0],u[1])),l=r.map(u=>u.map(m=>new g0(m[0],m[1]))),c=An.triangulateShape(h,l),i=a?[0,1,0]:[0,-1,0],f=this.vertexCount;for(const u of n){const m=s?s(u[0],u[1]):[u[0],u[1]];this.vertex([u[0],o,u[1]],i,m[0],m[1])}for(const u of c){const m=n[u[0]],p=n[u[1]],d=n[u[2]];(p[0]-m[0])*(d[1]-m[1])-(p[1]-m[1])*(d[0]-m[0])<0===a?this.tri(f+u[0],f+u[1],f+u[2]):this.tri(f+u[0],f+u[2],f+u[1])}}merge(t){const o=this.vertexCount;this.pos.push(...t.pos),this.nor.push(...t.nor),this.uv.push(...t.uv),this.seeds.push(...t.seeds);for(const a of t.idx)this.idx.push(a+o)}build(){const t=new ro;t.setAttribute("position",new n0(this.pos,3)),t.setAttribute("normal",new n0(this.nor,3)),t.setAttribute("uv",new n0(this.uv,2)),t.setAttribute("aSeed",new n0(this.seeds,1));for(const o of Object.keys(this.extra))t.setAttribute(o,new n0(this.extra[o],this.extraSize[o]));return t.setIndex(this.vertexCount>65535?new d1(this.idx,1):new u1(this.idx,1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}}function Ha(e,t,o){const a=t[0]-e[0],s=t[1]-e[1],r=t[2]-e[2],n=o[0]-e[0],h=o[1]-e[1],l=o[2]-e[2];let c=s*l-r*h,i=r*n-a*l,f=a*h-s*n;const u=Math.hypot(c,i,f)||1;return c/=u,i/=u,f/=u,[c,i,f]}const Ci=`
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
`,Gi=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,_i=`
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
  #ifdef ELENA_RISE
    // IMG_2540. The white risers face the bright approach. The ramp
    // and aggregate lips see less of it. Preserve the shadow at each foot.
    vec2 footPos = vec2(${R0.foot.join(",")});
    vec2 climb = normalize(vec2(${R0.toward.join(",")}) - footPos);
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
      vec2 foot = vec2(${R0.foot.join(",")});
      vec2 up = normalize(vec2(${R0.toward.join(",")}) - foot);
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
      vec2 origin = vec2(${Ho.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${Ho.axis.along.join(",")}));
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
`;function St(e){const t={color:16777215,roughness:1,metalness:0,...e.params??{}},o=e.physical?new ur({...t,clearcoat:1}):new pr(t);return o.shadowSide=io,o.onBeforeCompile=a=>{if(a.uniforms.uTime=ft.uTime,a.uniforms.uWind=ft.uWind,a.uniforms.uSunDir=ft.uSunDir,a.uniforms.uSunColor=ft.uSunColor,a.uniforms.uBounce=ft.uBounce,a.uniforms.uProbeOn=ft.uProbeOn,a.uniforms.uProbeA=ft.uProbeA,a.uniforms.uProbeB=ft.uProbeB,a.uniforms.uProbeC=ft.uProbeC,a.uniforms.uProbeD=ft.uProbeD,a.uniforms.uProbeOrigin=ft.uProbeOrigin,a.uniforms.uProbeSize=ft.uProbeSize,a.uniforms.uPcss=ft.uPcss,a.uniforms.uFlash=ft.uFlash,a.uniforms.uCoverA=ft.uCoverA,a.uniforms.uCoverB=ft.uCoverB,a.uniforms.uGroundBounce=ft.uGroundBounce,a.uniforms.uSkyWarm=ft.uSkyWarm,e.uniforms)for(const c of Object.keys(e.uniforms))a.uniforms[c]=e.uniforms[c];a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${Gi}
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
 #endif`),(e.key==="painted"||e.key==="terracotta")&&(a.vertexShader=a.vertexShader.replace("#include <shadowmap_pars_vertex>",`#include <shadowmap_pars_vertex>
uniform vec3 uSunDir;`).replace("#include <shadowmap_vertex>",`#include <shadowmap_vertex>
          if (aSeed == -1.) {
            vPSeed = 0.;
            #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
              float front = dot(uSunDir.xz,vec2(.51253667,.85866534));
              float amount = smoothstep(.45,.66,min(front,uSunDir.y));
              vec2 xy = (directionalShadowMatrix[0]*worldPosition).xy;
              vDirectionalShadowCoord[0].xy = mix(vDirectionalShadowCoord[0].xy,xy,amount);
            #endif
          }`));let s=a.fragmentShader;s=s.replace("#include <common>",`#include <common>
${Ci}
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
      #endif`);const n=e.key==="stucco"||e.key==="stuccoWarm"?"ELENA_LIME":e.key==="painted"?"ELENA_JAMB":e.key==="terracotta"?"ELENA_LANDING":e.key==="timberDark"?"ELENA_RAIL":e.key==="leaves"||e.key==="foliagecore"?"ELENA_UNDERPLANT":e.key==="ground"||e.key==="elena-corner-drain"?"ELENA_CROSSING":"",l=(e.key==="painted"||e.key==="ground"||e.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+_i;s=s.replace("#include <lights_fragment_maps>",n?`#define ${n}
`+l:l),s=s.replace("#include <opaque_fragment>",`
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
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),a.fragmentShader=s},o.customProgramCacheKey=()=>e.key,o}function We(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}function Yo(e){let t=2166136261;for(let o=0;o<e.length;o++)t^=e.charCodeAt(o),t=Math.imul(t,16777619);return t>>>0}function x(e,t,o){return t+(o-t)*e()}function at(e,t,o){const[a,s]=N0(e,t);return new j(a,o,s)}const T0=e=>[e.x,e.y,e.z];function o0(e,t,o,a,s=a,r=6){const n=o.clone().sub(t).normalize(),h=n.clone().cross(Math.abs(n.y)>.9?new j(1,0,0):new j(0,1,0)).normalize(),l=n.clone().cross(h),c=i=>h.clone().multiplyScalar(Math.cos(i*2*Math.PI/r)).addScaledVector(l,Math.sin(i*2*Math.PI/r));for(let i=0;i<r;i++){const f=c(i),u=c(i+1);if(r>=6&&a>=.01)for(const[m,p,d]of[[t,a,-1],[o,s,1]]){const v=T0(n.clone().multiplyScalar(d)),y=e.vertex(T0(m),v,0,0),w=g=>e.vertex(T0(m.clone().addScaledVector(g,p)),v,g.dot(h)*p,g.dot(l)*p);e.tri(y,w(d>0?f:u),w(d>0?u:f))}e.quad(T0(t.clone().addScaledVector(f,a)),T0(t.clone().addScaledVector(u,a)),T0(o.clone().addScaledVector(u,s)),T0(o.clone().addScaledVector(f,s)))}}const Do=(e,t,o)=>new j(t*Math.cos(e),o,t*Math.sin(e));function Aa(e,t,o,a){function s(l,c,i){o(l,c,.005,.0015,3);const f=e()*.5;for(let u=0;u<11;u++){const m=u*2.4+c.x*.9,p=u%2===0||t>=.75,d=.06+e()*.085,v=.023+e()*.025,y=.035+e()*.086,w=.045+e()*.075,g=f+.18*e();p&&a(l.clone().lerp(c,u/10),m,d,v,y,w,g)}if(i&&e()<.34)for(let u=0;u<6;u++)a(c,u*1.047,.044,.03,.055+e()*.029,.025,i)}function r(l,c,i,f,u=0){for(let m=0;m<8;m++){const p=m*2.4+c,d=l.clone().add(Do(p,f*.58,i*(.34+e()*.31)));o(l,d,.017,.006,5);for(let v=0;v<5;v++){const y=p+v*.91-1.82,w=d.clone().add(Do(y,f*(.34+e()*.45),i*(.08+e()*.35)));s(d,w,u)}}}function n(l,c,i,f){o(l,c,.026,.017),o(c,i,.018,.009);for(let u=0;u<8;u++){const m=i.clone().lerp(c,e()**2),p=m.clone().add(Do(2.4*u,.19+e()*.24,e()*.45-.12));o(m,p,.009,.004,4);for(let d=0;d<4;d++)s(p,p.clone().add(Do(d*1.57,.12+e()*.15,e()*.43-.22)),f)}}function h(l,c,i){o(l,c,.133,.085,9);for(const f of i)o(c,f,.078,.051,9);for(let f=0;f<13;f++){const u=i[f%i.length],m=u.clone().add(Do(f*2.4,.23+e()*.23,.04+e()*.2)),p=m.clone().add(Do(f*2.4+.38,.39+e()*.64,.11+e()*.84));o(u,m,.042,.03),o(m,p,.03,.013);for(let d=0;d<12;d++){const v=p.clone().add(Do(d*2.4,.52,e()*.83-.31));o(p,v,.014,.004,4);for(let y=0;y<6;y++)s(v,v.clone().add(Do(y,.28,e()*.55-.26)),0)}}}return{climber:n,shrub:r,tree:h}}const Oa=new j(0,1,0),en=(e,t,o)=>new j(t*Math.cos(e),o,t*Math.sin(e));function Ri(e,t){const o=new O0;o.name="W1-planting";let a=We(3090);const s=new yt,r=new yt,n=new yt;function h(v,y,w,g,z,A,k,P=2){const b=en(y+Math.PI/2,1,0),E=en(y,w,z);s.seed=k;const q=b.clone().multiplyScalar(8e-4);let B=[v.clone().sub(q),v,v.clone().add(q)];for(let H=1;H<=P;H++){const L=H/P,G=v.clone().addScaledVector(E,L).addScaledVector(Oa,-A*L*L),ie=g*(.035+.965*Math.sin(L*Math.PI)**.64),ve=G.clone().addScaledVector(Oa,-.24*ie),me=[ve.clone().addScaledVector(b,-ie),G,ve.clone().addScaledVector(b,ie)];for(let F=0;F<2;F++)s.quadUV(T0(B[F]),T0(me[F]),T0(me[F+1]),T0(B[F+1]),[F/2,(H-1)/P],[F/2,L],[(F+1)/2,L],[(F+1)/2,(H-1)/P]);B=me}}const{climber:l,shrub:c,tree:i}=Aa(()=>a(),t,(v,y,w,g,z)=>{if(o0(r,v,y,Math.max(w,.007),Math.max(g,.0035),z),z===5&&v.y<.69)for(let A=1;A<=6;A++)h(v.clone().lerp(y,A/7),A*2.4+y.z,.118,.052,.095,.064,.29)},(v,y,w,g,z,A,k)=>{const P=k>.7?.93:v.y>1.55?1.57:1.17;h(v,y,w*P,g*P,z,A*P,k)});for(let v=11.82;v<25.6;v+=.245+a()*.1)c(at(v,-1.31,.678),v,.59+.19*a(),.22);a=We(4094428816);for(const[v,y,w]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const g=at(v,-1.76,.67);for(let z=-2;z<=2;z++){const A=g.clone().lerp(at(v+z*.38,-1.68,.69+y),.62),k=at(v+z*.43,-1.73+a()*.14,.67+y+a()*.37);l(g,A,k,w)}}a=We(3092);for(let v=-3;v<=3;v++)l(at(28.25,-1.76,.68),at(28.25+v*.18,-1.8,1.46),at(28.25+v*.41,-1.69,1.87+.17*a()),.91);a=We(3685289768);for(const v of[19.13,23.93,24.33]){const y=at(v,-1.4,1.43+a()*.35);o0(r,at(v+.09,-1.39,.67),y,.038,.023);for(let w=0;w<23;w++)h(y,w*2.4,.3+a()*.25,.078,.26+a()*.48,.14+w*.04,.735,8)}a=We(687629809);const f=at(7.5,-2.03,2.36);o0(n,at(7.26,-1.85,1.37),f,.165,.121,9);for(let v=0;v<17;v++){const y=v*2.4,w=f.clone().add(en(y,.48,.71-v*.056));o0(r,f,w,.026,.015);for(let g=-8;g<=8;g++)h(w,y+g*.123,.69-.003*g*g,.047,.75-v*.044,.25+a()*.31,.33+a()*.29,4)}a=We(2770714907);for(let v=6.57;v<8.82;v+=.31)c(at(v,-1.3,1.38),v,.19,.24,.81);a=We(724199201);const u=at(11.84,-1.65,1.31);o0(n,at(11.82,-1.54,.684),u,.14,.109,9);for(let v=0;v<19;v++){const y=v*2.4,w=.63+.15*a(),g=.95-.032*v;let z=u;for(let A=1;A<=20;A++){const k=A/20,P=u.clone().add(en(y,w*k,g*k-.38*k*k));if(o0(r,z,P,.009,.007,3),A>=3)for(const b of[-1,1])h(P,y+b*1.12,.176*Math.sin(k*2.99),.011,.088,.045,.24);z=P}}a=We(1164211280);for(const v of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])c(at(v,-1.53,.68),v,(v<14?1.51:.91)+.39*a(),.35,v<13?.81:.91);a=We(3090);for(const v of[12.03,12.57,13.07,13.62,14.07])c(at(v,-1.43,.68),v,1.39+a()*.38,.29);a=We(1925033327);const m=at(13.43,2.26,2.57);i(at(13.75,2.33,0),m,[at(13.04,2.37,3.15),at(13.79,2.13,2.96),at(13.39,1.76,3.34)]);const p=St({key:"W1-garden",translucency:!0,surface:`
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
}`});p.side=io;const d=new wt(s.build(),p);d.name="W1-garden",d.castShadow=d.receiveShadow=!0,o.add(d);for(const[v,y,w]of[["W1-bark",r,e.bark],["W1-palmBark",n,e.palmBark]]){const g=new wt(y.build(),w);g.name=v,g.castShadow=g.receiveShadow=!0,o.add(g)}return o.userData.dispose=()=>{o.removeFromParent();for(const v of o.children)v instanceof wt&&v.geometry.dispose();p.dispose()},o}const wn=Kt(N0(0,0),[22.77,45.73]),as=(e,t=0)=>$(wn,e,-t);function _o(e,t){const[o,a]=ot(wn,e,t);return[o,-a]}const Ro=e=>.85-.04*Ys((e-2)/42,0,1),Io=[1.35,2.8],As=Io[0]-.38,xn=e=>{const t=Ys((1.56-e)/.56,0,1);return Io[0]-(Io[0]-As)*t*t},b1=(e,t)=>Zt(e)-.39*Ys((t-1)/4.3,0,1);function Wi(e,t){const[o,a]=_o(e,t);if(!(o<-2||o>53||a<-2.4||a>10.5)){if(o>44){const[s,r]=qn(e,t);if(s>=xn(r)&&s<=Io[1]&&r>=1&&r<=5.3)return b1(s,r);if(s<=0&&Math.abs(r)<=1)return Ro(o)}if(a<=1.85||go(e,t)[0]<=2&&o<2)return Ro(o)}}function ji(e,t){const[o,a]=_o(e,t);if(o<-1.45||o>53||a<-1.83||a>10.5)return!1;if(o<47.75&&a<1.72)return!0;if(o<2){const[n,h]=go(e,t);return n<2.35&&Math.abs(h)<.77}if(o<44)return!1;const[s,r]=qn(e,t);return s<=.05&&Math.abs(r)<.76||s>xn(r)+.2&&s<Io[1]-.2&&r>.65&&r<5.05}const ko=.5,Xo=uo.steps.end+.65;function Li(e,t){const o=[],a=([G,ie],ve)=>[G,ve,ie],s=(G,ie,ve)=>a($(e,G,ie),ve),r=(G,ie,ve)=>a($(t,G,ie),ve),n=uo.steps.width/2,h=uo.steps.risers[0],l=uo.steps.end,c=vs.planter.ring,i=a(c[5],0),f=a(c[4],0),u=a(c[3],0),m=s(h,-n,0),p=s(l,-n,ko),d=s(Xo,-n,ko),v=s(Xo,n,ko),y=r(Rt.end,Rt.across[1],ko),w=r(Rt.end,1.05,ko),g=[-139.4,ko,99.8],z=[-141.1,0,99.8],A=s(Xo+1.6,-n,0),k=(G,ie,ve,me)=>o.push([G,ie,ve],[G,ve,me]);k(m,p,g,i),o.push([i,g,f],[f,g,u]),o.push([u,g,w]),k(p,d,z,g),o.push([d,A,z],[z,w,g]);const P=a(yo(b0,-1),Zt(b0)),b=34.18,E=a(yo(b,-1),Zt(b)),q=a(yo(b,-1.45),0);o.push([z,P,w],[z,q,P],[P,q,E]),k(u,w,y,r(.62,Rt.across[1],0));const B=s(l,n,ko),H=s(Xo,1.6,0);k(p,B,v,d),k(d,v,s(Xo+1.6,n,0),A),k(B,v,H,s(h,n,0)),o.push([v,H,s(Xo+1.6,n,0)]);const L=o.map(([G,ie,ve])=>{const me=ie[0]-G[0],F=ie[2]-G[2],O=ve[0]-G[0],oe=ve[2]-G[2],ne=me*oe-F*O,je=ie[1]-G[1],Je=ve[1]-G[1],vt=(F*Je-je*oe)/ne,_t=(je*O-me*Je)/ne,Ut=Math.hypot(vt,1,_t),a0=[vt/Ut,1/Ut,_t/Ut];return{a:G,b:ie,c:ve,dx:me,dz:F,ex:O,ez:oe,det:ne,normal:a0}});return{height(G,ie){if(!(G<-146||G>-135||ie<87||ie>102))for(const{a:ve,b:me,c:F,dx:O,dz:oe,ex:ne,ez:je,det:Je}of L){const vt=((G-ve[0])*je-(ie-ve[2])*ne)/Je,_t=((ie-ve[2])*O-(G-ve[0])*oe)/Je;if(vt>=-1e-8&&_t>=-1e-8&&vt+_t<=1+1e-8)return(1-vt-_t)*ve[1]+vt*me[1]+_t*F[1]}},draw(G){for(const{a:ie,b:ve,c:me,det:F,normal:O}of L){const oe=ne=>G.vertex(ne,O,ne[0],ne[2]);G.tri(oe(ie),oe(F<0?ve:me),oe(F<0?me:ve))}}}}const Vn=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],Fi=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],Ni=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],Vi=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],y1=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],Ui=Fi;function Ya(e){const[t,o,a,s]=Ir(e);return(r,n,h=0)=>{if(r<t-h||r>a+h||n<o-h||n>s+h)return!1;if(Po(r,n,e))return!0;if(h>0){for(let l=0,c=e.length-1;l<e.length;c=l++)if(p1(r,n,...e[c],...e[l])<h)return!0}return!1}}function M1(e){const t=e.water,o=An.area(t.map(([s,r])=>new g0(s,r)));if(!Number.isFinite(o)||!o||t.some(([s,r],n)=>{const[h,l]=t[(n+1)%t.length],[c,i]=t[(n+2)%t.length];return h===s&&l===r||c===s&&i===r}))throw Error("Invalid water outline: "+e.id);const a=o<0?[...t].reverse():t;return{...e,water:a,wet:Ya(a),apron:Ya(e.deck)}}const Cn=M1({id:"north",centre:[-176.66,20.09],water:Ui,deck:Ni,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),Gn=M1({id:"middle",centre:[-128.57,91.95],water:Vi,deck:y1,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),$i=Cn.wet,Bi=Gn.wet;function ra(e,t){return Cn.apron(e,t)||Gn.apron(e,t)}function S1(e){function t(a,s){e.beginPath();for(const[r,n]of a)e.lineTo(r,n);e.closePath(),e.fillStyle=s,e.fill()}function o(a,s){e.strokeStyle=s,e.lineWidth=a,e.stroke()}return{draw:t,edge:o}}function Hi(e,{deck:t,water:o}){e.save();const{draw:a,edge:s}=S1(e);a(t,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),a(o,"#ffff00"),s(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let r=0;r<8;r++)s(.72+r*.03,"#00000e");e.restore()}let Un;const z1=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function k1(){if(Un)return Un;const e=document.createElement("canvas");e.width=2048,e.height=1024;const t=e.getContext("2d");t.fillStyle="black",t.fillRect(0,0,2048,1024);const o=1024/24,{draw:a,edge:s}=S1(t);for(const[n,h,l,c]of[[0,-189,8,Cn],[1024,-141,80,Gn]]){if(t.save(),t.beginPath(),t.rect(n,0,1024,1024),t.clip(),t.setTransform(o,0,0,o,n-h*o,-l*o),t.lineJoin="round",!n){const i=Ia.surfaces.find(f=>f.id==="north-pool-lawn");a(i.outline,"#004000");for(const f of Ia.surfaces)if(f.finish==="crazy-paving"){f.outline&&a(f.outline,"#400000");for(const u of f.lines??[]){t.beginPath();for(const[m,p]of u)t.lineTo(m,p);s(f.width,"#400000")}}}Hi(t,c),t.restore()}const r=new En(e);return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=$s,Un=r,r}const[$n,Xa]=C0.gateway.points,js=Kt(C0.lane.from,[C0.lane.to[0]-C0.lane.from[0],C0.lane.to[1]-C0.lane.from[1]]),Vs=Kt($n,[Xa[0]-$n[0],Xa[1]-$n[1]]),P1=-ot(Vs,js.ox,js.oz)[1]/(Vs.cx*js.ax+Vs.cz*js.az),S0=Kt($(js,P1,0),[Vs.cx,Vs.cz]),mt=Kt(R0.foot,[R0.toward[0]-R0.foot[0],R0.toward[1]-R0.foot[1]]),At=.6,_0=R0.end,L0=R0.risers,{foot:Bn,toward:Za}=uo.steps,Zs=Kt(Bn,[Za[0]-Bn[0],Za[1]-Bn[1]]),M0=Kt(Ho.axis.origin,Ho.axis.along),Ea={id:"elena-south",name:"Calle Elena (south)",pts:[Ho.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},K0=Kt(Rt.foot,[Rt.toward[0]-Rt.foot[0],Rt.toward[1]-Rt.foot[1]]),A1=Li(Zs,K0),Ta=15.8,Ps=[-154.45,99.4],bn=$(K0,Ta,0),i0=Kt(Ps,[bn[0]-Ps[0],bn[1]-Ps[1]]),H0=Math.hypot(bn[0]-Ps[0],bn[1]-Ps[1]),E1={id:"eva-west",name:"Calle Eva",pts:[Ea.pts[3],Rt.foot,$(K0,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},T1={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],Ps],hw:.85,front:2.3,walk:[0,99],kind:2},to=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[C0.lane.from,C0.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},Ea,T1,E1],Fe=Kt(q0.frame.origin,q0.frame.along),$0=q0.frame.length,nt=q0.frame.halfWidth,Le=q0.level.rise,Eo=Le+2.65,fo=.087,Hs=.94,cs=.94,Es=q0.doors.map(e=>{const t=Math.max(e.along,q0.level.rampLength+cs+.26+e.width/2),o=e.width/2+.26+cs/2;return{...e,along:t,bays:[t-o,t+o]}});function ia(e,t,o=0){return Math.abs(t)<=nt+Hs-o&&Es.some(a=>a.side*t>0&&a.bays.some(s=>Math.abs(s-e)<cs/2-o))}const tn=Cs.points.map(([e,t])=>ot(Fe,e,t)),c0={a0:$0,a1:(tn[0][0]+tn[1][0])/2,hw:Math.abs(tn[0][1]-tn[1][1])/2},Oi={a0:-1.6},k0={a0:c0.a1,a1:c0.a1+5,hw:1.7,path:.95},v0=Kt([-170.75,68.45],[.3,.954]),eo=1.15,j0=7.4,Yt=1.45,no=At+2.85,ca=[-176.66,20.09],la=[-128.57,91.95],Yi=-.16,Mt={x0:-185,x1:-168.3,z0:10.6,z1:29.4},W0=[{id:"walk-apron",f:Fe,a0:Oi.a0,a1:.02,c0:-nt,c1:nt,kind:1,y:0},{id:"walkway",f:Fe,a0:0,a1:$0,c0:-nt,c1:nt,kind:2,y:Le},{id:"walk-court",f:Fe,a0:c0.a0,a1:c0.a1,c0:-c0.hw,c1:c0.hw,kind:2,y:Le},{id:"miguel",f:v0,a0:0,a1:j0,c0:-Yt,c1:Yt,kind:2,y:At},{id:"junction",f:Kt([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:Fe,a0:k0.a0,a1:k0.a1-.5,c0:-.95,c1:k0.path,kind:1,y:Le},{id:"miguel-return",f:i0,a0:-.25,a1:H0,c0:-1.27,c1:1.27,kind:2,y:At}];function Xi(e,t){if(e<0)return 0;const{rampAcross:o,rampLength:a,risers:s}=q0.level;return t>o[0]?Math.min(1,e/a)*Le:Le*s.filter(r=>e>=r).length/s.length}function Zi(e,t){return e<0?0:e>=Rt.end?.5+(At-.5)*Math.min(1,(e-Rt.end)/(Ta-Rt.end)):t>=Rt.across[0]&&t<=Rt.across[1]?.5*Rt.risers.filter(o=>e>=o).length/Rt.risers.length:.5*e/Rt.end}function I1(e,t){const o=Lr(e,t);if(o!==void 0)return o;const a=_r(e,t);if(a!==void 0)return a;const s=$r(e,t);if(s!==void 0)return s;const r=Wi(e,t);if(r!==void 0)return r;const[n,h]=ot(Fe,e,t);if(n>=0&&n<=$0&&Math.abs(h)<=nt)return Xi(n,h);if(ia(n,h))return Le+fo;if(n>$0&&n<=c0.a1&&Math.abs(h)<=c0.hw||n>c0.a1&&n<=k0.a1+.3&&Math.abs(h)<=k0.hw+.3)return Le;const[l,c]=ot(Zs,e,t);if(l>=0&&l<=uo.steps.end&&Math.abs(c)<=uo.steps.width/2)return ko*uo.steps.risers.filter(g=>l>=g).length/uo.steps.count;const i=A1.height(e,t);if(i!==void 0)return i;const[f,u]=ot(mt,e,t);if(f>0&&Math.abs(u)<2.2)return f>=_0?At:u>=R0.across[0]?At*L0.filter(g=>f>=g).length/L0.length:At*f/_0;const[m,p]=ot(K0,e,t);if(m>=0&&m<Ta+1.1&&Math.abs(p)<1.1)return Zi(m,p);const[d,v]=ot(i0,e,t);if(d>-.5&&d<=H0&&Math.abs(v)<1.4)return At;const[y,w]=ot(v0,e,t);return y>-1&&y<j0+1&&Math.abs(w)<2||Bo(T1,e,t).d<2?At:0}function Bo(e,t,o){let a={d:1/0,s:0,side:0},s=0;for(let r=0;r+1<e.pts.length;r++){const n=e.pts[r],h=e.pts[r+1],l=h[0]-n[0],c=h[1]-n[1],i=Math.hypot(l,c);let f=((t-n[0])*l+(o-n[1])*c)/(i*i);f=Math.max(0,Math.min(1,f));const u=n[0]+l*f,m=n[1]+c*f,p=Math.hypot(t-u,o-m);p<a.d&&(a={d:p,s:s+f*i,side:Math.sign(l*(o-n[1])-c*(t-n[0]))}),s+=i}return a}function U0(e,t,o,a=0){const[s,r]=ot(e.f,t,o);return s>=e.a0-a&&s<=e.a1+a&&r>=e.c0-a&&r<=e.c1+a}function t0(e,t,o,a,s){return[$(e,t,a),$(e,o,a),$(e,o,s),$(e,t,s)]}function Ki(e,t){const o=[];for(let a=0;a+1<e.pts.length;a++){const s=e.pts[a],r=e.pts[a+1],n=r[0]-s[0],h=r[1]-s[1],l=Math.hypot(n,h),c=n/l,i=h/l,f=-i*t,u=c*t,m=.02;if(o.push([[s[0]-c*m+f,s[1]-i*m+u],[r[0]+c*m+f,r[1]+i*m+u],[r[0]+c*m-f,r[1]+i*m-u],[s[0]-c*m-f,s[1]-i*m-u]]),a>0){const p=[];for(let d=0;d<16;d++){const v=d/16*Math.PI*2;p.push([s[0]+Math.cos(v)*t,s[1]+Math.sin(v)*t])}o.push(p)}}return o}function oo(e,t,o,a){const s=t.map(([r,n,h])=>[r,a??n-o,h]);if(s.some((r,n)=>!(r[1]<t[n][1])))throw Error("Slab needs positive thickness");e.quad(...t),e.quad(s[3],s[2],s[1],s[0]);for(let r=0;r<4;r++){const n=(r+1)%4;e.quad(s[r],s[n],t[n],t[r])}}function yn(e,t){if(t.length<2)throw Error("Sweep needs at least two sections");const o=t.length-1;for(let f=1;f<=o;f++){const u=t[f-1],m=t[f];for(let p=0;p<4;p++){const d=(p+1)%4;e.quad(u[p],u[d],m[d],m[p])}}const[a,s,r,n]=t[0];e.quad(n,r,s,a);const[h,l,c,i]=t[o];e.quad(h,l,c,i)}function Ka(e,t){yn(e,t.map(({left:o,right:a,base:s,top:r})=>{if(!(r>s)||o[0]===a[0]&&o[1]===a[1])throw Error("Wall needs positive height and width");return[[o[0],s,o[1]],[o[0],r,o[1]],[a[0],r,a[1]],[a[0],s,a[1]]]}))}function ha(e,t,o,a,s,r=[]){if(!(a>o))throw Error("Wall needs positive thickness");const n=[s,...r].map((f,u)=>{const m=f[0],p=f.at(-1);p&&m[0]===p[0]&&m[1]===p[1]&&(f=f.slice(0,-1));const d=pn(f);if(!d)throw Error("Empty wall contour");return d>0==(u===0)?f:[...f].reverse()}),h=([f,u],m)=>{const[p,d]=$(t,f,m);return[p,u,d]},l=n.map(f=>f.map(([u,m])=>new g0(u,m))),c=An.triangulateShape(l[0],l.slice(1)),i=n.flat();for(const f of[-1,1]){const u=e.vertexCount,m=[t.cx*f,0,t.cz*f];for(const p of i)e.vertex(h(p,f<0?o:a),m,...p);for(const[p,d,v]of c)f>0?e.tri(u+p,u+d,u+v):e.tri(u+p,u+v,u+d)}for(const f of n)f.forEach((u,m)=>{const p=f[(m+1)%f.length];e.quad(h(u,o),h(p,o),h(p,a),h(u,a))})}const Ji=()=>St({key:"eva-mat",surface:`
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
}`}),Qi=()=>St({key:"eva-cover",surface:`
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
}`});function D1(e,t,o){const a=We(2708),s=e(St({key:"eva-leaf",params:{side:io},translucency:!0,surface:`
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
}`})),r=e(t.bark),n=new j(0,1,0),h=b=>b.toArray();function l(b,E,q,B=q*.65){B=Math.max(B,.0035);const H=E.clone().sub(b).normalize(),L=H.clone().cross(Math.abs(H.y)>.96?new j(1,0,0):n).normalize(),G=H.clone().cross(L),ie=q>.036?8:3;let ve=b.clone().addScaledVector(L,q),me=E.clone().addScaledVector(L,B);for(let F=1;F<=ie;F++){const O=Math.PI*2*F/ie,oe=L.clone().multiplyScalar(Math.cos(O)).addScaledVector(G,Math.sin(O)),ne=b.clone().addScaledVector(oe,q),je=E.clone().addScaledVector(oe,B);r.quad(h(ve),h(ne),h(je),h(me)),q>.024&&(r.quad(h(b),h(ne),h(ne),h(ve)),r.quad(h(E),h(me),h(me),h(je))),ve=ne,me=je}}function c(b,E,q,B,H,L=0,G=a,ie=1){if(q<.001)return;const ve=Math.cos(E),me=Math.sin(E),F=b.clone().add(new j(ve*q,B,me*q*ie)),O=b.clone().lerp(F,.49);O.y+=q*.21,s.seed=L+G();for(const oe of[-1,1]){const ne=O.clone().add(new j(me*H*oe,-H*.38,-ve*H*oe*ie)),je=b.clone().lerp(F,.81).add(new j(me*H*oe*.66,q*.08,-ve*H*oe*ie*.66));s.quadUV(h(b),h(ne),h(je),h(F),[.5,0],[.5+oe*.5,.48],[.5+oe*.33,.81],[.5,1])}}function i(b,E,q,B=0,H=1){const L=a()*6;for(let G=0;G<q;G++){const ie=E*(.51+.6*a());c(b,L+G*2.4,ie,ie*(a()*1.9-.96),ie*(B?.43:.24),B,a,H)}}function f(b,E,q,B,H=0){const L=r.idx.length,G=s.idx.length;for(let ie=0;ie<B*(.55+o*.45);ie++){const ve=ie*2.4,me=q*Math.sqrt(a()),F=b.clone().add(new j(Math.cos(ve)*me,E*(.5+a()*.51),Math.sin(ve)*me));l(b,F,.009,.003);for(let O=1;O<=3;O++)i(b.clone().lerp(F,O/3),.089+q*.13,6);H&&a()<.23&&i(F,.048,7,H)}b.x>As-q-.12&&b.x<Io[1]+q+.12&&b.z>1&&(r.idx.length=L,s.idx.length=G)}for(const[b,E]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let q=b;q<E;q+=.14)f(new j(q,Zt(q)+.05,1.31),.35+a()*.059,.137,9);for(let q=b+.51;q<E;q+=1.26+a()*.75)f(new j(q,Zt(q)+.05,2.1+a()*.49),.4+a()*.48,.31,18,1)}for(const[b,E]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let q=b;q<E;q+=.26)f(new j(q,b>32?.66:Zt(b)+.26,b>32?-2.067:-1.26),.46+a()*.36,.17,14,a()<.5?2:1);function u(b,E,q,B,H){const L=b.clone().add(new j(Math.cos(E)*q,q*(.31+a()),Math.sin(E)*q));if(b.x<22?(B===3&&(L.y+=.76*q),L.z=Math.max(-1.24,Math.min(L.y<2.98?-.99:.72,L.z))):L.z=Math.max(-3.19,Math.min(-2.28,L.z)),H>.035){const G=b.clone().lerp(L,.43);G.y-=.09*q,G.x+=.11*q*Math.sin(E),l(b,G,H,H*.83),l(G,L,H*.83,H*.64)}else l(b,L,H,H*.64);if(B)for(let G=0;G<3;G++)u(L,E+G*2.1+a(),q*.66,B-1,H*.56);else{const G=b.x<22?.315:.263;for(let ie=0;ie<4;ie++)i(b.clone().lerp(L,.25*(ie+1)),G,9)}}const m=new j(31.47,.82,-3.05),p=e(t.pot);for(let b=0;b<20;b++){const E=(q,B,H)=>[m.x+Math.cos(q*Math.PI/10)*B,H,m.z+Math.sin(q*Math.PI/10)*B];p.quad(E(b,.18,.82),E(b,.265,1.24),E(b+1,.265,1.24),E(b+1,.18,.82)),p.quad(E(b,.27,1.19),E(b,.27,1.26),E(b+1,.27,1.26),E(b+1,.27,1.19)),e(t.soil).quad(E(b,0,1.24),E(b+1,.27,1.24),E(b+1,.27,1.24),E(b,.27,1.24))}const d=new j(31.31,2.14,-2.91);l(m,d,.042);for(let b=0;b<8;b++)u(d,b*2.4,.23+.03*b,1,.018);f(new j(31.47,1.21,-3.05),.32,.21,14);const v=new j(17.34,.87,-1.31),y=new j(17.04,2.73,-1.03),w=new j(17.37,1.63,-1.26),g=[[v,.135],[v.clone().lerp(w,.68),.111],[w,.11],[w.clone().lerp(y,.22),.099],[y,.078]];for(let b=0;b<12;b++){let E=function(q,B){const[H,L]=g[q],G=B*Math.PI/6;return h(H.clone().add(new j(Math.cos(G)*L,0,Math.sin(G)*L)))};for(let q=1;q<g.length;q++)r.quad(E(q-1,b),E(q,b),E(q,b+1),E(q-1,b+1));r.quad(h(y),E(4,b+1),E(4,b+1),E(4,b))}for(const b of[-1,1]){const E=w.clone().lerp(y,b<0?.39:.68),q=E.clone().add(new j(b*.24,.32,.055)),B=q.clone().add(new j(b*.46,.43,.19));l(E,q,.069,.054),l(q,B,.057,.039),u(B,b<0?2.7:.31,.58,2,.039)}for(let b=0;b<12;b++)u(y,b*2.4,.32+a()*.2,2,.028);for(let b=0;b<6;b++)u(y,b*1.04,.73+a()*.36,3,.081);for(let b=0;b<5;b++){const E=new j(8.97+a()*.77,.83,-2.98+a()*.5),q=E.clone().add(new j(a()*.48-.24,1.1+a(),a()*.54-.27));l(E,q,.094,.063);for(let B=0;B<9;B++){const H=.5+b*.82+B*Math.PI+.24*a(),L=q.clone().add(new j(Math.cos(H)*a()*.83,.32+a()*.76,Math.sin(H)*a()*.87));l(q,L,.03,.015);const G=.29+a()*.73,ie=.53+a()*.91,ve=.213+a()*.14;s.seed=.18+a()*.77;const me=Math.cos(H),F=Math.sin(H);for(const O of[-1,1]){let oe=L,ne=L.clone().add(new j(F*.005*O,0,-me*.005*O));for(let je=1;je<=9;je++){const Je=je/9,vt=ve*Math.pow(Math.sin(Math.PI*Je),.56),_t=.24*Math.sin(Je*Math.PI),Ut=L.clone().add(new j(me*G*Je,ie*Je+_t,F*G*Je)),a0=Ut.clone().add(new j(F*vt*O,-vt*(.35+.27*Math.sin(Je*11+b)),-me*vt*O)),e0=(je-1)/9;if(je===1||je===9||(B+3*b+je*2+O)%13!==0)s.quadUV(h(oe),h(Ut),h(a0),h(ne),[.5,e0],[.5,Je],[.5+.5*O,Je],[.5+.5*O,e0]);else{const jt=ne.clone().lerp(a0,.8);s.quadUV(h(oe),h(Ut),h(jt),h(ne),[.5,e0],[.5,Je],[.5+.5*O,Je],[.5+.5*O,e0])}oe=Ut,ne=a0}}}}const z=We(2706);function A(b){let E=b;const q=3+Math.floor(z()*5);for(let B=0;B<q;B++){const H=E.clone().add(new j(z()*.13-.065,-.108,-.027));l(E,H,.008,.006);for(let L=0;L<6;L++){const G=.086+z()*.105;c(H,L*2.4+B,G,G*(z()-.72),G*.32,0,z)}E=H}}function k(b,E,q,B,H=1){const L=(ie,ve,me,F=0)=>i(ie,ve,me,F,H),G=b.clone().lerp(E,.68);b.x>33&&G.set(34.25,2.98,-2.12),G.x-=.16,l(b,G,.032),l(G,E,.024);for(let ie=0;ie<6;ie++){const ve=.28+.12*ie,me=b.clone().lerp(G,ve),F=ie%2?1:-1,O=me.clone().add(new j((.09+a()*.21)*F,.21+a()*.19,(b.z>0?-.06:.06)*H));for(let oe=1;oe<=3;oe++){const ne=me.clone().lerp(O,oe/4),je=ne.clone().add(new j(F*(.06+.17*a()),a()*.29-.095,(b.z>0?-1:1)*.085*H));l(ne,je,.005,.002),L(je,.165,6),B&&ie>2&&a()<.42&&L(je,.065,6,B)}l(me,O,.009),L(O,.177,9),L(me,.126,6)}for(const ie of[-1,1]){let ve=E;for(let me=1;me<=12;me++){const F=E.clone().addScaledVector(q,me*ie/12);F.y+=.13*Math.sin(me*.75)+.16*Math.sin(me*.49+b.x)-.095*a(),l(ve,F,.014),F.z>3&&F.x>7.45&&F.x<14.2&&me%2===0&&A(F);for(let O=0;O<6;O++){const oe=F.clone().add(new j(a()*.38-.19,a()*.66-.36,(a()*.36-.18)*H));l(F,oe,.004),L(oe,.194,8),L(F.clone().lerp(oe,.49),.154,5),B&&a()<.71&&L(oe,.099,9,B)}ve=F}}}for(const[b,E,q]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])k(new j(b,Zt(b),E),new j(b,Zt(b)+2.06,E-.04),new j(b===16.63?1.34:b===22?1.02:1.81,0,0),q);k(new j(27.6,.94,.94),new j(27.6,2.78,.935),new j(.78,0,0),1,.165),k(new j(28.87,.86,-1.22),new j(28.68,3.68,-1.19),new j(1.49,0,0),1),k(new j(33.73,.66,-2.05),new j(34.33,3.38,-.89),new j(0,0,1.32),1),k(new j(11.27,.77,-5.43),new j(11.24,2.67,-4.58),new j(0,0,1.68),1),k(new j(24.05,.63,1.69),new j(24.09,2.74,2.16),new j(0,0,.94),1);for(let b=32.2;b<34.1;b+=.13){const E=new j(b,.68,-2.03);for(let q=0;q<13;q++)c(E,q*2.4,.18+a()*.21,.08+a()*.36,.019)}for(let b=16.58;b<20.63;b+=.3){const E=new j(b,Zt(16.3)+.295,-1.13);for(let q=0;q<9;q++)c(E,q*2.4,.088+a()*.15,.15+a()*.21,.012)}for(const b of[18.52,20.86]){const E=new j(b,.65,4.1);l(E,E.clone().addScaledVector(n,2.54),.048);for(let q=0;q<10;q++)f(E.clone().addScaledVector(n,.236*q),.36,q>7?.12:.23,13)}const P=new j(17.86,3.17,3.82);l(new j(18,.65,3.82),P,.103,.082);for(let b=0;b<14;b++){const E=b*2.4,q=Math.cos(E),B=Math.sin(E);let H=P;for(let L=1;L<=17;L++){const G=L/17,ie=P.clone().add(new j(q*G*1.43,2.37*G-(1.1+b*.128)*G*G,B*G*1.43));l(H,ie,.013*(1-G*.8));for(const ve of[-1,1])c(ie,E+ve*1.24,.38*Math.sin(Math.PI*G)+.04,-.215*G,.032);H=ie}}for(const b of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])f(new j(b,Zt(16.3)+.28,-1.25),.57+a()*.32,.146,18);for(const b of[5.81,7.19,18.76,20.64])for(let E=0;E<5;E++)f(new j(b,Zt(b)+.05,1.47+E*.125),.25+a()*.13,.092,7)}const ec=`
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
`,[tc,on]=zs,oc=`
  vec2 offsetMP=wp.xz-vec2(${Ie(Go.ox)},${Ie(Go.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${Ie(Go.ax)},${Ie(Go.az)})),
               dot(offsetMP,vec2(${Ie(Go.cx)},${Ie(Go.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${Ie(Ms.paving.along[0])} && mp.x<${Ie(zs[0].a)} &&
       mp.y>=${Ie(Ms.paving.across[0])} && mp.y<=${Ie(Ms.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${zs.map(({a:e,b:t,l:o,r:a,t:s,s:r})=>`
    if(mp.x>=${Ie(e)} && mp.x<${Ie(t)}) bounds=mix(vec2(${Ie(o)},${Ie(s)}),vec2(${Ie(a)},${Ie(r)}),(mp.x-${Ie(e)})/${Ie(t-e)});`).join("")}
    bool apron=mp.x>=${Ie(Fn.along[0])} && mp.x<${Ie(Fn.along[1])} && mp.y<${Ie(Fn.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${Ie(sa.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${Ie(on.a)} && mp.x<${Ie(on.b)})
        right=mix(${Ie(tc.s)},right,smoothstep(${Ie(on.a)},${Ie(on.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${Ie(sa.columns)}*pitch/(right-bounds.x),mp.x-${Ie(zs[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,sc=new F0(Fe.ox,Fe.oz,Fe.ax,Fe.az),q1=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function Ja(e=new Ye(1,1,1),t="stucco"){return St({key:t,uniforms:{uTint:{value:e},uWalkF:{value:sc},uStains:ft.uStains},surface:q1+`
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
}`})}const C1=`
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
  s.albedo = mix(vec3(.81,.74,.63),vec3(.95,.91,.83),crest);
  s.albedo *= min(1.05,.93+.14*strokes+.22*grit-scuff);
  s.rough = .87-.09*crest+.06*scuff;
  s.height = .0014*wash+.0011*strokes+.0013*grit-.001*scuff;
  return s;
}
`;function nc(){const{risers:e,stepAcross:t}=q0.level;return St({key:"painted",surface:q1+C1+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${Ie(mt.ax)},${Ie(mt.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${Ie(mt.ox)},${Ie(mt.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${Ie(L0[0])} : (course < 1.5 ? ${Ie(L0[1])} : ${Ie(L0[2])});
    float above = wp.y-.2*course;
    if (abs(dot(delta,uphill)-station) < .001 && crossStep > .019 && crossStep < .781 && above < .157)
      return risePlaster(crossStep,above,course+1.,facePixel);
  }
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

  // IMG_2459. Provisional wear on the three white lips and riser faces.
  // Unfold the 40 mm lip at its arris so a chip wraps over the corner.
  vec2 axis = vec2(${Ie(Fe.ax)},${Ie(Fe.az)});
  vec2 rel = wp.xz - vec2(${Ie(Fe.ox)},${Ie(Fe.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  float pitch = ${Ie(e[1]-e[0])};
  float rise = ${Ie(Le/e.length)};
  float indexStep = floor((along - ${Ie(e[0])}) / pitch + .5);
  float lip = along - (${Ie(e[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${Ie(e.length)}
      && across > ${Ie(t[0])} && across < ${Ie(t[1])}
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
      bool riser = abs(a) < width+.001 && abs(depth+1.04-.33*course) < .001
        && above <= .131 && dot(wn.xz,vec2(run.y,-run.x)) > .99;
      float seat = 0.;
      bool innerSide = a*dot(wn.xz,run) < -.49;
      if (innerSide && abs(a) < .501) seat = .30;
      else if (abs(a) < .601 && (innerSide || abs(depth+.71) < .001)) seat = .15;
      float base = riser ? above : wp.y-seat;
      float under = riser ? 1.-smoothstep(.002,.038,.13-above) : 0.;
      float corner = riser ? 1.-smoothstep(.006,.058,width-abs(a)) : 0.;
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
}`})}const G1=`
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
                  float lane, vec2 lanePixel, out float rough, out float h) {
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
    clay=mix(clay,mix(clay*(1.+tone),vec3(.70,.49,.34),.43*scuff),flight);
  }
  vec3 lime=vec3(.49,.45,.395)*(.75+.37*wear+.58*grain);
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
  }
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
`;function ac(e){return St({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:k1()}},surface:G1+m1+Cr+`
uniform vec4 uLaneA[${h0.segments}]; uniform vec4 uLaneB[${h0.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${h0.rectangles}]; uniform vec4 uRectB[${h0.rectangles}]; uniform vec4 uRectC[${h0.rectangles}];
uniform vec4 uMatA[${h0.mats}];
${z1}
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
  for (int i = 0; i < ${h0.segments}; i++) {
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
  for (int i = 0; i < ${h0.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${Ie(Fe.ox)},${Ie(Fe.oz)})) < 0.01;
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
  // Take derivatives before the paving material branches.
  vec2 lanePixel=clamp(fwidth(sg),vec2(.0005),vec2(.45));
  vec2 drainPixel=clamp(fwidth(verge),vec2(.0005),vec2(.45));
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
    kind=eva.x<${Ie(Lt.ramp.end)} && eva.y>=${Ie(Lt.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${Ie(Lt.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${Ie(B0.miguelInset)};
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
    float pitch = upperEva ? ${Ie(Lt.ramp.pitch)} : 0.42;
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
      vec3 jc=junctionClay(tileP-seedOffset,pitch,gardenApron,flight,course,lane,lanePixel,jr,jh);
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
      bool ramp=w1.x<${Ie(B0.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${Ie(B0.aggregate)} : 0.115;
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
  for (int i = 0; i < ${h0.mats}; i++) {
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
  ${ec}
  ${oc}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function rc(e="terracotta"){return St({key:e,surface:G1+`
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
}`})}function ic(){return St({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function cc(){return St({key:"roof",surface:`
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
}`})}function sn(e=new Ye(.28,.14,.07),t="timber"){return St({key:t,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
    float bottom = ${Ie(Le+fo)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function fa(e,t){return St({key:t,uniforms:{uIron:{value:e}},surface:`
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
}`})}function lc(){return St({key:"glass",physical:!0,surface:`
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
}`})}function hc(){const e=St({key:"awning",surface:`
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
}`});return e.side=io,e}function Hn(e="leaves",t=.55){const o=St({key:e,translucency:!0,uniforms:{uLeafRough:{value:t}},vertexBegin:`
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
}`});return o.side=io,o}function Mn(e=new Ye(.2,.15,.11),t="bark"){return St({key:t,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function fc(){return St({key:"pot",surface:`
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
}`})}function Sn(e=null,t=new Ye(.78,.78,.74),o="ceramic"){return St({key:o,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:t}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function dc(){return St({key:"coping",surface:`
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
}`})}function uc(){return St({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function pc(){return St({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function mc(){return St({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function vc({centre:e,depths:t,steps:o}){return St({key:"water",uniforms:{uBasin:{value:new F0(...e,...t)},uFlight:{value:o?new F0(...o.start,...o.forward):new F0},uBend:{value:new j(...(o==null?void 0:o.bend)??[0,0],o!=null&&o.bend?2:o?1:0)}},physical:!0,surface:`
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
}`})}function gc(){return St({key:"pooltile",physical:!0,surface:`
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
}`})}function Qa(e=6){return St({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function wc(){const e=St({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=io,e}function hs(e,t){return St({key:t,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function xc(){return St({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${Ie(Fe.ox)},${Ie(Fe.oz)});
  vec2 axis = vec2(${Ie(Fe.ax)},${Ie(Fe.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${Ie(Es.find(e=>e.side>0).bays[1])}
                          : ${Ie(Es.find(e=>e.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${Ie(nt+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${Ie(Le+fo+.019)}) < .002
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
}`})}function bc(){return St({key:"soilmound",surface:`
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
}`})}function yc(e,t,o){const a=e.painted,s=e.ironBlack,r=e.timberDark;o(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),o(s,33.15,33.4,.193,.21,1.76,1.8),o(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),o(e.brass,33.24,33.29,.193,.21,1.615,1.65),yn(t(a),Array.from({length:25},(i,f)=>{const u=-5.22+f*.052,m=2.98-.4*(u+4.6)**2;return[[11.72,2.69,u],[11.72,m,u],[11.36,m,u],[11.36,2.69,u]]}));for(let i=0;i<12;i++){const f=-5.074+i*.079;o(r,11.51,11.55,f,f+.075,.805,2.73)}o(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const i of[-5.66,-3.39]){o(a,11.65,11.78,i-.63,i+.63,4,5.92),o(r,11.63,11.66,i-.5,i+.5,4.1,5.72);for(let f=0;f<24;f++)o(r,11.592,11.633,i-.48,i+.48,4.11+f*.066,4.161+f*.066);o(a,11.55,11.79,i-.66,i+.66,5.73,5.85)}function n(i,f,u,m,p,d,v){const y=i-u/2,w=i+u/2,g=(k,P,b,E,q,B,H)=>o(k,P,b,f+(d>0?E:-q),f+(d>0?q:-E),m+B,m+H),z=v==="gate";z||g(e.glass,y,w,0,.035,0,p);for(const k of[y-.06,w])g(a,k,k+.06,-.012,z?.11:.122,-.04,p+.065);if(g(a,y-.09,w+.09,0,.11,p,p+.085),g(e.terracotta,y-.08,w+.08,0,.14,-.04,0),v==="grille"){for(let k=y;k<=w;k+=.106)g(s,k,k+.016,.118,.134,0,p);for(const k of[0,.19,p*.53,p-.18,p-.025])g(s,y,w,.104,.126,k,k+.024);for(const k of[y,w-.032])g(s,k,k+.032,.035,.14,0,p);g(r,i-.024,i+.024,.034,.06,0,p);return}const A=Math.ceil(u/.088);for(let k=0;k<A;k++){const P=y+k*u/A;g(k%5===1?e.timberBench:r,P,P+u/A-.003,.034,.063,.01,p)}for(const k of[y,i-.024,w-.048])g(r,k,k+.048,.06,.081,0,p);if(z){for(const k of[.01,p-.13])g(r,y,w,.064,.085,k,k+.112);g(e.brass,w-.14,w-.084,.064,.108,.89,1.04),g(e.steel,w-.22,w-.085,.106,.135,.96,.985)}else for(let k=.07;k<p-.06;k+=.06)g(r,y+.04,w-.04,.061,.09,k,k+.039)}n(12.43,-1.96,.89,.78,2.1,1,"gate"),n(6.5,3.58,.94,.77,1.92,-1,"gate"),n(19.7,4.54,1.54,.65,2,-1,"gate"),n(25.515,1.14,1,.57,2.1,-1,"gate"),n(29.245,1.92,1.05,.87,2.09,-1,"gate"),n(32.49,.61,.83,.57,2.1,-1,"gate");for(const[i,f,u]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])n(i,f,u,1.58,1.55,1,"grille");for(const[i,f,u]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])n(i,f,u,4.19,1.56,1,"shutter");for(const[i,f]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])n(i,f,1.38,4.05,1.63,-1,"shutter");for(const[i,f,u]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])o(a,i,f,u-.22,u+.108,6.18,6.36),o(a,i,f,u-.16,u+.045,6.36,6.47);o(a,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const i of[11.87,12.91])o(r,i,i+.078,-1.8,-1.38,2.89,2.99);o(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),o(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const i of[29.55,31.97]){const f=i<31;o(a,f?i-.03:32,f?29.68:32.18,-1.9,-1.635,.32,1.15),o(a,f?i:32,f?29.68:i+.17,-1.86,-1.67,1.15,3.2),o(a,i-.03,i+.2,-1.9,-1.64,1.57,1.606)}yn(t(a),Array.from({length:43},(i,f)=>{const u=Math.cos(Math.PI*(1-f/42)),m=30.845+1.155*u,p=3.12-.63*(1-Math.sqrt(1-u*u));return[[m,p,-2.08],[m,3.15,-2.08],[m,3.15,-1.765],[m,p,-1.765]]})),o(e.soil,27.25,27.94,.875,1.035,.82,.961),o(a,27.19,28,.832,.875,.42,.998);for(const i of[27.19,27.94])o(a,i,i+.06,.875,1.035,.42,.998);for(const[i,f]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])o(a,i,f,.947,1.08,.41,.91),o(a,i,f,.932,1.08,.91,.938);o(a,31.41,31.91,-3.501,-3.48,1.04,1.42),o(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),o(s,31.95,32.02,-1.88,-1.21,2.95,3.006),o(s,31.85,32.09,-1.46,-1.2,2.86,2.95),o(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),o(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const i of[31.86,32.056])for(const f of[-1.44,-1.226])o(s,i,i+.02,f,f+.02,2.58,2.89);const h=fa(new Ye(.19,.082,.054),"eva-oxide");h.name="oxidised-iron";const l=Qi();l.name="cast-lid";const c=t(l);for(let i=0;i<48;i++){let f=function(p,d){const v=29.99+Math.cos(p)*.192;return[v,Zt(v)+d,-.63+Math.sin(p)*.192]};const u=i*Math.PI/24,m=(i+1)*Math.PI/24;for(const p of[1,-1]){const d=p>0?.004:-.01,v=[0,p,0],y=c.vertex([29.99,Zt(29.99)+d,-.63],v,0,0),w=g=>c.vertex(f(g,d),v,.192*Math.cos(g),.192*Math.sin(g));c.tri(y,w(p>0?m:u),w(p>0?u:m))}c.quad(f(u,-.01),f(u,.004),f(m,.004),f(m,-.01))}for(const[i,f,u]of[[0,9.79,-1.06],[0,As,1.06],[Io[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let m=i;m<f;m+=.54){const p=Math.min(f,m+.54);o(a,m,p,u-.06,u+.06,.21,Zt(m)+.114),o(a,m,p,u-.049,u+.049,Zt(m)+.112,Zt(m)+.124)}for(const i of[.45,26.08]){const f=Zt(i);for(let u=0;u<57;u++)o(h,i-.055,i+.055,-1+u*.035,-.982+u*.035,f-.004,f+.007);for(const u of[i-.066,i+.055])o(h,u,u+.011,-1,1,f-.008,f+.008)}for(const[i,f,u]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const m=Zt(i)+(i<4?.075:.007);o(h,i-u/2,i+u/2,f-u*.42,f+u*.42,m-.03,m),o(h,i-u*.46,i+u*.46,f-u*.38,f+u*.38,m,m+.004);for(let p=-5;p<=5;p++){const d=i+p*u*.075;o(h,d-.004,d+.004,f-u*.34,f+u*.34,m+.004,m+.006)}}for(const[i,f]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const u=Zt(i),m=i===1.8?2.83:.61;if(o(e.ironGreen,i-.065,i+.065,f-.065,f+.065,u,u+m),o(e.lanternPane,i-.11,i+.11,f-.11,f+.11,u+m-.16,u+m+.042),o(s,i-.133,i+.133,f-.133,f+.133,u+m+.04,u+m+.086),m>1){for(let p=0;p<9;p++){const d=.18-.017*p;o(s,i-d,i+d,f-d,f+d,u+m+.086+p*.02,u+m+.106+p*.02)}o(e.steel,i-.16,i+.16,f-.02,f+.086,u+2.28,u+2.39)}}}const _1=()=>St({key:"eva-pressed-clay",surface:qr+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${Ie(Lt.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${Ie(Lt.face.porch)};
  bool tread=face==${Ie(Lt.face.tread)};
  float approach=smoothstep(${Ie(Lt.blendStart)},${Ie(Lt.end)},uv.x);
  float pitch=(porch||tread)?${Ie(Lt.porch.pitch)}:${Ie(Lt.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${Ie(Lt.porch.halfJoint)}:mix(${Ie(Lt.clay.halfJoint)},${Ie(Lt.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${Ie(Lt.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),R1=()=>St({key:"eva-lime",surface:`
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
}`}),W1=()=>St({key:"eva-earth",surface:`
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
}`});function Mc(e,t=1,o=!0){const a=new O0;a.name="W2",a.position.set(z0.ox,0,z0.oz),a.rotation.y=Math.atan2(-z0.az,z0.ax);const s=_1(),r=R1(),n=W1(),h=new Map;function l(P){return h.has(P)||h.set(P,new yt),h.get(P)}function c(P,b,E,q,B,H,L){l(P).box(b,H,q,E,L,B)}function i(P,b,E,q,B,H=0,L=!1){const G=[b,...Rs.filter(ve=>ve>b&&ve<E),E];function ie(ve,me){return[ve,Zt(ve)+H,me+(L?X0(ve):0)]}for(let ve=1;ve<G.length;ve++){const me=G[ve-1],F=G[ve];l(P).quadUV(ie(me,q),ie(me,B),ie(F,B),ie(F,q),[me,q],[me,B],[F,B],[F,q])}}let f=0;for(const P of Lt.drains)i(s,f,P-Lt.drainHalfWidth,-1,1),i(e.ironBlack,P-Lt.drainHalfWidth,P+Lt.drainHalfWidth,-1,1),f=P+Lt.drainHalfWidth;i(s,f,b0,-1,1,0,!0);const u=P=>{const[b,E]=ot(z0,...$(K0,Lt.ramp.end,-P));return[b,.5,E]};l(s).quadUV([b0,Zt(b0),X0(b0)-1],[b0,Zt(b0),X0(b0)+1],u(1.05),u(-1.05),[b0,-1],[b0,1],[b0+Lt.gate-Lt.ramp.end,1.05],[b0+Lt.gate-Lt.ramp.end,-1.05]),i(e.lawn,0,9.9,-6,-1,.07);for(const[P,b,E]of[[0,As,3.6],[Io[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])i(n,P,b,1,E,.06);for(const[P,b,E]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){i(s,P,b,1,E);for(const q of[P-.11,b])c(r,q,q+.11,1.1,E,.25,Zt(q)+.115)}i(s,20.78,23.61,-1.5,-1),i(s,11.45,16.3,-1.82,-1),i(s,9.9,11.45,-5.15,-1),c(r,9.79,9.9,-6,-1,.26,Zt(9.9)+.12),i(n,9.9,11.45,-6,-5.15,.06),c(r,9.9,11.45,-5.25,-5.15,.26,.918),i(s,24.24,29.5,1,1.24),c(r,24.32,28.55,1.21,3.24,.3,.67);function m(P,b,E,q,B=2){c(r,P,b,E,q,0,Zt((P+b)/2)+B)}m(2.9,3.12,3.6,10.1);for(const P of[6.5,10.84,15.19])m(P,P+.19,3.71,10.4,1.86);m(2.9,6.025,3.49,3.71),m(6.975,15.19,3.49,3.71),m(15.19,15.41,3.6,4.72),m(15.19,18.9,4.51,4.73),m(20.5,24.25,4.51,4.73),c(e.timber,6.025,6.975,3.58,3.67,.73,2.69),c(e.timber,18.9,20.5,4.54,4.65,.6,2.68),m(11.66,11.86,-6.35,-1.801,5.7),m(11.45,11.69,-6.2,-5.075),m(11.45,11.69,-4.125,-1.78),c(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),m(11.69,11.92,-3.52,-1.8,5.68),m(12.94,16.3,-3.52,-1.8,5.68),c(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),c(r,11.92,12.94,-3.52,-1.8,2.91,6.45),c(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),m(16.3,20.78,-3.51,-1.5,5.65),m(23.61,29.54,-3.51,-1.49,5.72),c(r,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[P,b]of[[16.3,20.78],[23.61,29.54]]){c(e.painted,P,b,-1.5,-1,0,Zt(P)+.29);const q=Zt(P)+.29;c(n,P+.066,b-.066,-1.5+.01,-1.078,q,q+.022),c(r,P,b,-1.078,-.992,q,q+.067);for(const B of[P,b-.066])c(r,B,B+.066,-1.5,-1.078,q,q+.067)}m(29.54,29.68,-3.51,-1.8,5.77),m(32,34.2,-3.51,-2.27,5.77),c(r,29.68,32,-3.51,-1.8,3.13,6.31);function p(P,b,E,q,B,H,L=Lt.face.tread){const G=l(e.terracotta),ie=[[P,H,E],[P,H,q],[b,H,q],[b,H,E]],ve=ie.map(([F,,O])=>[F,B,O]);G.quad(ve[3],ve[2],ve[1],ve[0]);for(let F=0;F<4;F++){const O=(F+1)%4;G.quad(ve[F],ve[O],ie[O],ie[F])}const me=l(s);me.seed=L,me.quadUV([P,H,E],[P,H,q],[b,H,q],[b,H,E],[P,E],[P,q],[b,q],[b,E]),me.seed=Lt.face.lane}p(29.68,32,-3.51,-1.8,.3,.82,Lt.face.porch),c(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),c(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),p(29.68,30.82,-1.57,-1.235,.68,.696),p(29.68,30.82,-1.8,-1.56,.804,.82);const d=(P,b)=>[P,Zt(P)+b,X0(P)-1],v=(P,b)=>[[30.82,b,-1.8],d(30.82,P),d(32,P),[32,b,-1.8]];oo(l(e.painted),v(0,.805),0,.32);const y=Ji();y.name="porch-mat",oo(l(y),v(.015,.82),.015);for(const[P,b,E]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const q=(H,L)=>[H,Zt(H),L],B=H=>X0(H)-1;l(s).quadUV(q(P,E),q(P,B(P)),q(b,B(b)),q(b,E),[P,E-X0(P)],[P,-1],[b,-1],[b,E-X0(b)])}function w(P,b,E,q,B,H){const L=(G,ie)=>[G,Zt(G)+B,ie];oo(l(H),[L(P,q),L(P,X0(P)-1-E),L(b,X0(b)-1-E),L(b,q)],0,.25)}const g=34.18,z=(P,b)=>[P,Zt(P)+.19,b];w(32.08,g-.08,0,-2.27,.17,r),oo(l(n),[z(32.08,-2.27),z(32.08,X0(32.08)-1.081),z(g-.08,X0(g-.08)-1.081),z(g-.08,-2.27)],.02);for(const P of[32,g-.08])w(P,P+.08,0,-2.27,.24,r);const A=(P,b)=>[P,Zt(P)+.24,X0(P)-1-b];oo(l(r),[A(32.08,.081),A(32.08,0),A(g-.08,0),A(g-.08,.081)],.07),w(g,b0,0,-1.96,.17,r),m(34.18,b0,-2.32,-1.91,2.27);const k=b0-32.94;l(r).obox(32.94+k/2,.85,.985,-.1724,k*1.024,1,0,2.78),i(s,29.5,b0,1,1.5,0,!0),m(24.24,25.01,1.04,1.23,2.08),m(26.02,28.65,1.04,1.23,2.08),m(24.24,24.44,1.23,3.43,2.08),m(24.24,28.65,3.14,3.43,5.68),c(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),yn(l(e.painted),Array.from({length:31},(P,b)=>{const E=24.82+b*.047,q=2.91-.31*(E-25.5)**2;return[[E,2.66,.98],[E,q,.98],[E,q,1.32],[E,2.66,1.32]]}));for(const P of[24.9,26.02])c(r,P,P+.11,.986,1.31,.32,2.69);for(const[P,b]of[[24.24,24.9],[26.13,28.42]])c(r,P,b,1.006,1.262,2.61,2.716);c(r,24.207,24.47,1.262,3.19,2.61,2.716),m(29.84,32.04,.99,3.43,5.68),c(r,28.65,29.84,1.04,3.42,3.01,6.26),c(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),c(e.painted,28.65,29.84,.93,1.96,.45,.71),c(e.painted,28.65,29.84,1.22,1.96,.71,.87),c(r,28.42,28.65,1.04,3.43,.42,6.26),c(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),c(r,32.04,32.94,.46,3.42,2.7,6.26),c(e.terracotta,32.04,32.94,.43,.66,.4,.57),c(r,31.91,32.04,.46,1.02,.31,6.26),c(r,32.94,33.05,.44,1.03,.31,6.26),p(28.65,29.84,.918,1.23,.71,.725),p(28.65,29.84,1.216,1.96,.87,.885),yc(e,l,c),o&&D1(l,e,t);for(const[P,b]of h){const E=new wt(b.build(),P);E.name=P===s?"W2-clay":P===r?"W2-lime":P===n?"W2-earth":"W2-"+(Object.keys(e).find(q=>e[q]===P)??(P.name||"leaves")),E.castShadow=E.receiveShadow=!0,a.add(E)}return a}function Sc(e,t){const o=new O0;o.name="W2-planting",o.position.set(z0.ox,0,z0.oz),o.rotation.y=Math.atan2(-z0.az,z0.ax);const a=new Map;D1(n=>(a.has(n)||a.set(n,new yt),a.get(n)),e,t);const s=new Set(Object.values(e)),r=Array.from(a,([n,h])=>{const l=new wt(h.build(),n);return l.name="W2-"+(Object.keys(e).find(c=>e[c]===n)??"leaves"),l.castShadow=l.receiveShadow=!0,o.add(l),l});return a.clear(),o.userData.dispose=()=>{o.removeFromParent();for(const n of r)n.geometry.dispose(),s.has(n.material)||n.material.dispose()},o}function On(e,t,o,a,s,r=s*.86){const[n,h]=$(t,o,a);return{id:e,x:n,z:h,angle:Math.atan2(t.az,t.ax),along:s,across:r}}const{along:nn,across:an}=q0.pebbleMat,j1={id:"B0",lanes:to,rectangles:W0,mats:[On("walkway",Fe,(nn[0]+nn[1])/2,(an[0]+an[1])/2,(nn[1]-nn[0])/2,(an[1]-an[0])/2),On("inner",i0,4.85,0,.76),On("miguel",v0,4.9,0,.8)]};function Yn(e){return{value:new F0(e.ox,e.oz,e.ax,e.az)}}function zc(e){const t=xi(e);return{...t.uniforms,uElenaGrid:t.segment("B0","elena-north",0),uCervantesRise:t.segment("B0","cervantes",2),uEva:Yn(K0),uSouth:Yn(M0),uGateway:Yn(S0),uDeck:{value:new F0(Mt.x0,Mt.x1,Mt.z0,Mt.z1)}}}function es(e,t){const o=e.map(s=>s[0]),a=e.map(s=>s[1]);return{x0:Math.min(...o)-t,x1:Math.max(...o)+t,z0:Math.min(...a)-t,z1:Math.max(...a)+t}}function L1(e){return es(e.flatMap(({x0:t,x1:o,z0:a,z1:s})=>[[t,a],[o,s]]),0)}const qo={cervantes:za(0),west:N0(2,0),eva:yo(0),east:yo(b0),south:Ao(0,0),alberto:N0(ws,0)},rs=[{id:"B0",bounds:Ws,joins:["cervantes","east","south","alberto"],surface:j1},{id:"E1",bounds:es([qo.alberto,N0(Dn,0)],6),joins:["alberto"]},{id:"W1",bounds:es([qo.west,qo.cervantes,N0(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:es([as(-2,-2),as(-2,10.5),as(53,-2),as(53,10.5),qo.west,qo.eva],3),joins:["west","eva"]},{id:"W2",bounds:es([qo.eva,qo.east],4),joins:["eva","east"]},{id:"MP2",bounds:es(zs.flatMap(({a:e,b:t,l:o,r:a,t:s,s:r})=>[Ao(e,o),Ao(e,s),Ao(t,a),Ao(t,r)]),4),joins:["south"]}],Ls=L1(rs.map(e=>e.bounds)),kc={x0:-245,x1:-75,z0:-35,z1:135},F1=L1([kc,Zr,es([[Ls.x0,Ls.z0],[Ls.x1,Ls.z1]],12)]),Pc=rs.flatMap(e=>e.surface?[e.surface]:[]);function Ac(e,t,o){const a=[{id:"W1",build:()=>Ri(t,o)},{id:"W2",build:()=>Sc(t,o)}],s=new Set(rs.map(n=>n.id));if(s.size!==rs.length)throw Error("Duplicate section ID");for(const[n,[h,l]]of Object.entries(qo)){const c=rs.filter(i=>i.joins.includes(n));if(c.length!==2||c.some(({bounds:i})=>h<i.x0||h>i.x1||l<i.z0||l>i.z1))throw Error("Unpaired or uncovered join "+n)}const r=a.map(({id:n,build:h})=>{if(!s.delete(n))throw Error("Unknown or duplicate garden "+n);const l=rs.find(u=>u.id===n).bounds;let c;function i(){c==null||c.userData.dispose(),c=void 0}function f(u,m,p){const d=Math.hypot(Math.max(0,l.x0-u,u-l.x1),Math.max(0,l.z0-m,m-l.z1));if(!c&&d<=26)c=h(),e.add(c),c.updateWorldMatrix(!0,!0);else if(c&&d>(p?26:32))i();else return!1;return!0}return{update:f,release:i}});return{update(n,h,l=!1){let c=!1;for(const i of r)i.update(n,h,l)&&(c=!0);return c},dispose(){for(const n of r)n.release()}}}function Ec(){const e=Ca.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const t=`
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
float getShadowOrig(`;Ca.shadowmap_pars_fragment=e.replace("float getShadow(",t)}function Tc(e,t,o,a){const s=a??Ls,r=a??F1,n=new j((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);e.target.position.copy(n),e.target.updateMatrixWorld();const h=n.clone().addScaledVector(t,200);e.position.copy(h),e.updateMatrixWorld();const l=e.shadow.camera;l.position.copy(h),l.lookAt(n),l.updateMatrixWorld(!0);const c=l.matrixWorldInverse.copy(l.matrixWorld).invert(),i=a?[a]:rs.map(E=>E.bounds);let f=1/0,u=-1/0,m=1/0,p=-1/0;const d=new j;for(const E of i)for(const q of[E.x0-3,E.x1+3])for(const B of[E.z0-3,E.z1+3])for(const H of[a?-4:-.5,8])d.set(q,H,B).applyMatrix4(c),f=Math.min(f,d.x),u=Math.max(u,d.x),m=Math.min(m,d.y),p=Math.max(p,d.y);let v=1/0,y=-1/0;for(const E of[r.x0,r.x1])for(const q of[r.z0,r.z1])for(const B of[a?-4:-1,14])d.set(E,B,q).applyMatrix4(c),v=Math.min(v,-d.z),y=Math.max(y,-d.z);l.left=f,l.right=u,l.bottom=m,l.top=p,l.near=Math.max(.5,v-5),l.far=y+5,l.updateProjectionMatrix();const w=u-f,g=p-m,z=o/Math.max(w,g),A=Math.min(o,Math.max(256,Math.ceil(w*z/64)*64)),k=Math.min(o,Math.max(256,Math.ceil(g*z/64)*64));e.shadow.mapSize.set(A,k),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const P=l.far-l.near,b=Math.max(w,g)/o;return e.shadow.bias=-.05/P,e.shadow.normalBias=b*2.6,e.shadow.radius=1,ft.uPcss.value.set(P,b,2*Math.tan(.265*Math.PI/180),14),{range:P,texelM:b}}const e1="villacana-pilot-settings-v2";class t1{constructor(t={}){ke(this,"value");ke(this,"listeners",[]);let o={};try{o=JSON.parse(localStorage.getItem(e1)??"{}")}catch{}this.value={...Va,...o,...t},this.value.quality in ns||(this.value.quality=Va.quality)}set(t,o){if(this.value[t]!==o){this.value[t]=o;try{localStorage.setItem(e1,JSON.stringify(this.value))}catch{}for(const a of this.listeners)a(this.value,t)}}on(t){this.listeners.push(t)}static defaultQuality(t){return t?"performance":"balanced"}}async function Ic(){const{scene:e}=await new J1().loadAsync(mr("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(Fo.x,Fo.soil-.012,Fo.z),e.rotation.y=Fo.turn*Math.PI/180,e.traverse(t=>{var s;if(!(t instanceof wt))return;const o=t.material,a=o.name==="banana-leaf";t.material=St({key:o.name,params:{side:io,map:o.map,alphaTest:o.alphaTest},translucency:a,alphaTest:o.alphaTest,uniforms:{uAtlas:{value:o.map},uGlow:{value:o.emissiveMap??o.map}},surface:`
uniform sampler2D uAtlas;
uniform sampler2D uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  vec4 texel=texture2D(uAtlas,uv);
  s.alpha=texel.a;
  s.emissive=texture2D(uGlow,uv).rgb*${(o.emissive.r*8).toFixed(3)};
  s.trans=${a?"0.6":"0.0"};
  s.rough=0.62;
  return s;
}`}),t.castShadow=t.receiveShadow=!0,(s=o.normalMap)==null||s.dispose(),t.material.addEventListener("dispose",()=>{var r;return(r=o.emissiveMap)==null?void 0:r.dispose()}),o.dispose()}),e}const Fs=29.04,is=Kt(C0.lane.to,[C0.lane.to[0]-C0.lane.from[0],C0.lane.to[1]-C0.lane.from[1]]),N1=.0101,co=.742,Dc=(e,t)=>$(is,-e+N1*t,t);function qc(e,t){if(Math.abs(e-is.ox)>2.1||Math.abs(t-is.oz)>2.1)return!1;const[o,a]=ot(is,e,t),s=-o+N1*a;return Math.abs(a)>=1.43||Math.abs(s)>=1.43?!1:s<-.705||s>.705&&Math.abs(a)>.705}function Cc(e){const t=(o,a,s,r)=>{const n=r.map(([h,l])=>Dc(h,a*l));a<0&&n.reverse(),o.horizontal(n,s);for(let h=0;h<n.length;h++){const[l,c]=n[h],[i,f]=n[(h+1)%n.length];o.quad([l,-.012,c],[i,-.012,f],[i,s,f],[l,s,c])}};for(const o of[1,-1]){const a=o>0,s=a?5.91:1.67,r=a?7.34:1.81,n=co,h=.886,l=h-.006;t(e.painted,o,a?.5:.208,[[n,n],[s,n],[s,h],[h,h],[h,r],[n,r]]),a?t(e.coir,o,.385,[[l,l],[s,l],[s,2.09],[1.93,2.09],[1.93,r],[l,r]]):t(e.coir,o,.138,[[l,l],[s,l],[s,r],[l,r]])}}function Gc(e){const[,t,o]=to.find(h=>h.id==="cervantes").pts,a=Kt(t,[o[0]-t[0],o[1]-t[1]]),s=(h,l,c,i,f,u,m)=>{const[p,d,v,y]=t0(a,l,c,-f,-i),w=([g,z],A)=>[g,A,z];h.quad(w(y,u),w(v,u),w(v,m),w(y,m)),h.quad(w(d,u),w(p,u),w(p,m),w(d,m)),h.horizontal([p,d,v,y],m)};s(e.stucco,.9,6,1.9,2.16,-.02,1.85),s(e.painted,.91,5.99,1.87,2.19,1.85,1.91),Q0(e.painted,a,1.85,.91,5.99,-1.9,-1.87),Q0(e.painted,a,1.85,.91,5.99,-2.19,-2.16),s(e.painted,.9,6,1.93,2.13,1.91,1.97),s(e.painted,1.8,5.1,.75,.87,0,.2);const[r,n]=$(a,3.45,-1.385);e.coir.obox(r,n,a.ax,a.az,4.55,1.045,-.01,.138)}function _c(e){const t=new yt,o=(r,n,h,l,c,i)=>{const[f,u]=$(is,-(r+n)/2,(h+l)/2);t.obox(f,u,is.ax,is.az,n-r,l-h,c,i)};t.seed=-1,o(.768,1.205,-co,co,-.006,.0015),t.seed=0,o(.9,1.06,-co,co,.0015,.003),t.seed=1,o(.9,.914,-co,co,.003,.006),o(1.046,1.06,-co,co,.003,.006);for(let r=0;r<=49;r++){const n=(r-24.5)*.03;o(.914,1.046,Math.max(-co,n-.008),Math.min(co,n+.008),.003,.006)}const a=St({key:"elena-corner-drain",surface:`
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
}`}),s=new wt(t.build(),a);s.name="elena-corner-drain",s.receiveShadow=!0,e.add(s)}function Q0(e,t,o,a,s,r,n){e.horizontal(t0(t,a,s,r,n),o,!1)}function Rc(e){const{from:t,to:o}=C0.lane,a=Kt(t,[o[0]-t[0],o[1]-t[1]]),s=(k,P,b,E,q,B,H)=>{const[L,G]=$(a,(P+b)/2,(E+q)/2);k.obox(L,G,a.ax,a.az,b-P,q-E,B,H)},r=(k,P,b,[E,q,B,H],[L,G,ie,ve])=>{s(k,E,q,B,H,P,b),E<L&&Q0(k,a,P,E,L,B,H),G<q&&Q0(k,a,P,G,q,B,H),B<ie&&Q0(k,a,P,L,G,B,ie),ve<H&&Q0(k,a,P,L,G,ve,H)};s(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),r(e.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:n,height:h,width:l}=C0.gardenWindow,c=-1.5-l/2,i=-1.5+l/2,f=n+h;s(e.timberDark,19.675,19.715,c,i,n,f);for(let k=0;k<24;k++){const P=n+k*h/24;s(e.timberDark,19.713,19.73,c+.025,i-.025,P,P+h/24-.007),k>0&&Q0(e.timberDark,a,P,19.715,19.73,c+.025,i-.025)}s(e.painted,19.66,19.84,c-.045,i+.045,n-.075,n-.021),Q0(e.painted,a,n-.075,19.68,19.84,c-.045,i+.045),r(e.terra,n-.021,n+.005,[19.66,19.855,c-.053,i+.053],[19.66,19.84,c-.045,i+.045]);for(let k=0;k<=6;k++){const P=c+.02+k*(l-.04)/6;s(e.ironG,19.782,19.802,P-.009,P+.009,n,f)}for(const k of[n+.05,f-.055]){s(e.ironG,19.798,19.822,c,i,k,k+.023);for(const P of[c+.02,i-.02])s(e.ironG,19.672,19.8,P-.012,P+.012,k,k+.023)}const u=$(a,18.55,1.16),m=$(a,19.55,.819),p=m[0]-u[0],d=m[1]-u[1],v=Math.hypot(p,d);e.painted.obox((u[0]+m[0])/2,(u[1]+m[1])/2,p/v,d/v,v,.119,0,.202),s(e.painted,19.985,20.099,.826,1.11,0,.201),s(e.painted,19.95,20.431,1.043,1.43,1.679,1.741),Q0(e.painted,a,1.679,19.95,20.431,1.043,1.43),s(e.ironB,19.73,19.83,1.36,1.406,2.12,2.435),s(e.ironB,19.76,19.8,.947,1.377,2.364,2.395);const y=(k,P,b,E,q)=>s(k,19.78-P,19.78+P,.954-E,.954+E,b,q);y(e.ironB,.081,2.04,.081,2.066),y(e.ironB,.129,2.292,.129,2.316),y(e.ironB,.032,2.36,.032,2.431);const w=(k,P,b,E,q,B)=>{const H=(L,G,ie,ve=0)=>{const me=L%4<2?1:-1,F=(L+1)%4<2?1:-1,[O,oe]=$(a,19.78+me*G-F*ve,.954+F*G+me*ve);return[O,ie,oe]};for(let L=0;L<4;L++)if(k.quad(H(L,b,P),H(L+1,b,P),H(L+1,q,E),H(L,q,E)),B)for(const G of[L,L+1]){const ie=G===L?B:-B,ve=H(G,b+.002,P),me=H(G,b+.002,P,ie),F=H(G,q+.002,E,ie),O=H(G,q+.002,E);ie>0?e.ironB.quad(ve,me,F,O):e.ironB.quad(me,ve,O,F)}};w(e.ceramic,2.065,.072,2.294,.112,.012),w(e.ironB,2.315,.121,2.369,.03,0),e.coir.obox((u[0]+m[0])/2+.15*a.cx,(u[1]+m[1])/2+.15*a.cz,p/v,d/v,v,.18,0,.174),s(e.coir,19.51,19.994,.864,1.34,0,.175),s(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),r(e.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const g=Fs,z=(k,P,b,E,q,B,H)=>s(k,g+P,g+b,E,q,B,H);z(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),z(e.painted,-.565,.565,1.925,2.04,.34,1.82),z(e.painted,-.63,.63,1.57,2.02,.055,.37),Q0(e.painted,a,.055,g-.63,g+.63,1.57,2.02),r(e.terra,.37,.405,[g-.657,g+.657,1.546,2.02],[g-.63,g+.63,1.57,2.02]),z(e.terra,-.475,.475,1.805,1.95,1.365,1.404),Q0(e.terra,a,1.365,g-.475,g+.475,1.805,1.925),Q0(e.stucco,a,1.81,g-.565,g+.565,2.04,2.415),r(e.painted,2.485,2.585,[g-.6,g+.6,1.79,2.41],[g-.565,g+.565,1.925,2.41]);for(const k of[.46,1.14,1.98,2.39]){z(e.ironG,-.557,.557,1.606,1.629,k,k+.018);for(const P of[-.548,.548])z(e.ironG,P-.01,P+.01,1.615,1.932,k,k+.018)}const A=(k,P,b)=>{const[E,q]=$(a,g+k,P);return[E,b,q]};for(let k=0;k<11;k++){const P=(k-5)*.109,b=k%2===1,E=(B,H)=>{const L=b?20:1,G=(ie,ve)=>{const me=Math.PI*(4*ie/L+ve/2+.25);return A(P+.013*Math.cos(me),1.608+.013*Math.sin(me),B+(H-B)*ie/L)};for(let ie=0;ie<L;ie++)for(let ve=0;ve<4;ve++)e.ironG.quad(G(ie,ve),G(ie+1,ve),G(ie+1,ve+1),G(ie,ve+1))};if(!b){E(.4,2.409);continue}E(.4,1.526),E(1.654,2.409);const q=(B,H,L)=>{const G=Math.PI*B/8;return A(P+(.045+H)*Math.cos(G),L,1.59+(.069+H)*Math.sin(G))};for(let B=0;B<16;B++){for(const H of[1.598,1.618]){const L=H===1.618?B:B+1,G=2*B+1-L;e.ironG.quad(q(L,.008,H),q(G,.008,H),q(G,-.008,H),q(L,-.008,H))}for(const H of[-.008,.008]){const L=H<0?B:B+1,G=2*B+1-L;e.ironG.quad(q(L,H,1.618),q(G,H,1.618),q(G,H,1.598),q(L,H,1.598))}}}Cc(e),Gc(e),s(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function Wc(e,t){const o=new yt,a=(n,h,l,c,i,f)=>{const[u,m]=$(t,Fs+n,(l+c)/2);o.obox(u,m,t.ax,t.az,h,c-l,i,f)};o.seed=-1,a(0,.88,1.896,1.95,1.4,2.425);for(const n of[-.22,.22]){o.seed=0;for(const h of[n-.194,n+.194])a(h,.044,1.853,1.904,1.403,2.43);for(const h of[1.403,1.889,2.377]){a(n,.35,1.852,1.905,h,h+.052);const l=Fs+n;h>1.404&&Q0(o,t,h,l-.172,l+.172,1.852,1.896)}for(let h=0;h<22;h++){o.seed=1+h+(n>0?22:0);const l=1.456+.039*h+(h>=11?.052:0),c=(f,u,m)=>{const[p,d]=$(t,Fs+n+f*.174,1.852+u);return[p,l+m,d]},i=(f,u,m,p)=>o.quad(c(1,f,u),c(-1,f,u),c(-1,m,p),c(1,m,p));i(0,0,0,.007),i(0,.007,.003,.0115),i(.003,.0115,.048,.034),i(.048,.024,0,0)}}const s=St({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${t.ax},${t.az});
  vec2 p = wp.xz - vec2(${t.ox},${t.oz});
  float u = dot(p,lane) - ${Fs};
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
}`}),r=new wt(o.build(),s);r.name="elena-grille-shutter",r.castShadow=r.receiveShadow=!0,e.add(r)}function jc(e,t){const{from:o,to:a}=C0.lane,s=Kt(o,[a[0]-o[0],a[1]-o[1]]);Wc(e,s),_c(e);const r=(z,A,k)=>{const[P,b]=$(s,z,A);return new j(P,k,b)},n=We(2461),h=new yt,l=[],c=[],i=new j(0,1,0),f=(z,A,k,P)=>{const b=A.clone().sub(z).normalize(),E=new j(-s.cx,0,-s.cz).cross(b).normalize(),q=b.clone().cross(E),B=(G,ie,ve)=>{const me=ve*Math.PI/3;return G.clone().addScaledVector(E,ie*Math.cos(me)).addScaledVector(q,ie*Math.sin(me)).toArray()},H=z.clone().addScaledVector(b,-k*.55),L=A.clone().addScaledVector(b,P*.55);for(let G=0;G<6;G++)h.quad(B(H,k,G),B(H,k,G+1),B(L,P,G+1),B(L,P,G))},u=(z,A)=>{f(z,A,.007,.002);for(let k=0;k<9;k++){const P=z.clone().lerp(A,.2+.1*k),b=k*2.4+n()*.5,E=new j(Math.cos(b),n()-.53,Math.sin(b)).normalize(),q=new $o().setFromUnitVectors(i,E);q.multiply(new $o().setFromAxisAngle(i,n()*Math.PI));const B=.061+.047*n();l.push(new A0().compose(P,q,new j(B,B,B))),c.push(new Ye(.066,.147,.031).multiplyScalar(.58+n()*.83))}},m=(z,A,k)=>{const P=new Os(z),b=6*(z.length-1),E=P.getPoints(b),q=new j(-s.cx,0,-s.cz),B=E.map((H,L)=>{const G=P.getTangent(L/b),ie=q.clone().cross(G).normalize(),ve=G.clone().cross(ie),me=Pt.lerp(A,k,L/b)*(1+.06*Math.cos(1.2*L));return Array.from({length:10},(F,O)=>{const oe=O*Math.PI/5+.016*L,ne=me*(1+.09*Math.cos(3*oe+.13*L));return H.clone().addScaledVector(ie,ne*Math.cos(oe)).addScaledVector(ve,ne*Math.sin(oe)).toArray()})});for(let H=1;H<B.length;H++){const L=B[H-1],G=B[H];for(let ie=0;ie<10;ie++)h.quad(L[ie],L[(ie+1)%10],G[(ie+1)%10],G[ie])}return E},p=r(28.33,1.875,1.015),d=m([r(28.28,1.83,0),r(28.29,1.87,.48),r(28.31,1.89,.82),p,r(28.43,1.84,1.19),r(28.47,1.79,1.36),r(28.46,1.81,1.58),r(28.41,1.84,1.74),r(28.34,1.87,1.88)],.064,.026),v=[m([p,r(28.27,1.89,1.14),r(28.2,1.87,1.23),r(28.03,1.85,1.26),r(27.79,1.82,1.39)],.044,.019),m([d[24],r(28.49,1.77,1.24),r(28.53,1.73,1.37)],.022,.006),m([d[48],r(28.23,1.86,1.93),r(28.06,1.85,2.04),r(27.94,1.82,2.18),r(27.81,1.81,2.42)],.029,.012),m([d[43],r(28.43,1.78,1.96),r(28.39,1.76,2.11),r(28.32,1.79,2.32)],.019,.005),m([d[17],r(28.33,1.78,.99),r(28.24,1.77,1.15)],.015,.005)];for(const z of v)for(let A=0;A<7;A++){const k=z[Math.round((z.length-1)*(.13+.14*A))],P=new j((n()-.5)*.27,n()*.22-.075,(n()-.5)*.27);u(k,k.clone().add(P).addScaledVector(new j(s.cx,0,s.cz),-.105))}for(let z=0;z<13;z++){const A=18.65+.1*z,k=Math.max(1.04,1.32-.341*(A-18.55)),P=r(A,k,.15),b=r(A,k,.35+n()*.09);f(P,b,.016,.011);for(let E=0;E<11;E++){const q=E*2.4+n()*.3,B=r(A+.105*Math.cos(q),k+.15*Math.sin(q),.43+n()*.21);u(P.clone().lerp(b,.35+.065*E),B)}}const y=new ro;y.setAttribute("position",new n0([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),y.setAttribute("uv",new n0([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),y.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),y.computeVertexNormals();const w=new ba(y,t.leaves,l.length);l.forEach((z,A)=>{w.setMatrixAt(A,z),w.setColorAt(A,c[A])});const g=new wt(h.build(),t.bark);g.name="elena-grille-cane",w.name="elena-grille-leaves";for(const z of[g,w])z.castShadow=z.receiveShadow=!0,e.add(z)}function Lc(e,t){const o=We(2446),a=t(e.bark),s=t(St({key:"e1-garden",params:{side:io},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),r=Aa(o,.65,(u,m,p,d,v)=>o0(a,u,m,p,d,v),(u,m,p,d,v,y,w)=>{const g=new j(-Math.sin(m),0,Math.cos(m)).multiplyScalar(d*.5),z=u.clone().add(new j(Math.cos(m)*p,v-y,Math.sin(m)*p)),A=u.clone().lerp(z,.48);A.y+=y*.26,s.seed=w,s.quad(T0(u),T0(A.clone().add(g)),T0(z),T0(A.sub(g)))}),{pollardedTree:n,floweringShrub:h,lantern:l}=_a.furtherNorthLawn,c=at(n.s,n.o,qt+1.78);o0(a,at(n.s,n.o,qt),c,.21,.16,9);for(let u=0;u<7;u++){const m=at(n.s+.48*Math.cos(u*2.4),n.o+.46*Math.sin(u*2.4),qt+2.25+o()*.44);o0(a,c,m,.11,.064,8),r.shrub(m,u,.42,.21)}r.shrub(at(h.s,h.o,qt),h.s,h.height,h.radius,1.2);for(const u of[-1,1])r.climber(at(104.2+u*.83,-4.35,qt),at(104.2+u*.76,-4.38,1.43),at(104.2+u*1.63,-4.39,1.83),1.25);const i=t(e.ironGreen);o0(i,at(l.s,l.o,qt),at(l.s,l.o,l.height+qt),.048,.033,10),o0(i,at(l.s,l.o,l.height+qt),at(l.s,l.o,l.height+qt+.08),.09,.2,8),o0(t(e.ceramicWhite),at(l.s,l.o,l.height+qt+.08),at(l.s,l.o,l.height+qt+.35),.15,.21,8),o0(i,at(l.s,l.o,l.height+qt+.35),at(l.s,l.o,l.height+qt+.55),.26,.017,8);const f=t(e.timberGreen);for(const u of _a.candelabraCacti.items){const m=at(u.s,u.o,.88);o0(a,at(u.s,u.o,-.36),m,u.trunkRadius,u.trunkRadius*.68,9);for(let p=0;p<22;p++){const d=p*2.4,v=(.12+.32*o())*u.spread,y=u.s+Math.cos(d)*v,w=u.o+Math.sin(d)*v*.68,g=at(y,w,1.5+o()*.61),z=at(y,w,u.height-.9*o());o0(f,m,g,.105,.086,6),o0(f,g,z,.091,.045,6);const A=at(y+.19*Math.cos(d),w+.19*Math.sin(d),g.y+.35);o0(f,g,A,.071,.056,6),o0(f,A,at(y+.19*Math.cos(d),w+.19*Math.sin(d),z.y-.26),.055,.027,6)}}return r}const Fc=()=>St({key:"e1-clay",surface:m1+`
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
}`});function Nc(e,t){const o=new O0;o.name="E1";const a=new Map;function s(p){return a.has(p)||a.set(p,new yt),a.get(p)}function r(p,d,v){const[y,w]=N0(p,d);return[y,v,w]}function n(p,d,v,y,w,g,z,A=z){oo(s(p),[r(d,y,z),r(d,w,z),r(v,w,A),r(v,y,A)],0,g)}const h=s(t),l=[[ws,0],[ws+.5,-.012],[90.8,-.012],[93.1,qt-.014],[128,qt-.014],[130,0]];for(let p=1;p<l.length;p++){const[d,v]=l[p-1],[y,w]=l[p];h.quad(r(d,-6,0),r(d,-5,v),r(y,-5,w),r(y,-6,0)),h.quad(r(d,-5,v),r(d,2,v),r(y,2,w),r(y,-5,w)),h.quad(r(d,2,v),r(d,3,0),r(y,3,0),r(y,2,w))}n(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const c=Fc();n(c,ws,Gs,-.95,.95,-.4,0),n(c,Gs,Ns,_s,.95,-.4,0,qt);for(const[p,d]of[Gs,Qo[1],Qo[0]].entries()){const v=[Qo[1],Qo[0],Ns][p],y=ps((d+v)/2,-.4);n(e.stucco,d,v,-.95,_s,-.4,y-.032);const w=p===2?v:v-.085;n(c,d,w,-.95,_s,y-.032,y),w<v&&n(e.junctionStone,w,v,-.95,_s,y-.032,y)}n(c,Ns,96.6,-.95,.95,-.4,qt),n(c,94.6,96.6,-2,-.95,-.4,qt),n(c,96.6,128,-.95,.95,-.4,qt),n(e.lawn,96.6,110.75,-4.8,-.95,-.4,qt);const i=Rn.gardenWall;n(e.stucco,...fs(i.s),-4.76,-4.54,-.4,qt+i.heightStart,qt+i.heightEnd),n(e.stucco,...fs(i.s),-4.23,-4.07,-.4,qt+.15,qt+.38),n(e.stucco,ws,78.2,1.25,1.45,-.4,1.85),n(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+ps(93,.6));for(const p of[83.5,90]){n(e.timberDark,p-.47,p+.47,1.2,1.26,0,1.89);for(let d=0;d<8;d++)n(e.timber,p-.45+d*.114,p-.344+d*.114,1.18,1.21,.02,1.86)}for(let p=0;p<24;p++){const d=i.door.s-.575+p*.048,v=y=>Math.sqrt(Math.max(0,y*y-(d+.024-i.door.s)**2));n(e.painted,d,d+.048,-4.55,-4.46,qt,qt+1.58+v(.58)),Math.abs(d+.024-i.door.s)<.46&&n(e.timberDark,d,d+.047,-4.47,-4.44,qt,qt+1.49+v(.46))}const f=Lc(e,s);for(const p of h1.planters){const[d,v]=p.s;if(d<71||v>Dn)continue;const[y,w]=[...p.o].sort((A,k)=>A-k),g=A=>Math.max(ps(A,y),ps(A,w),ps(A,.5))+p.height,z=[d,Gs,...Qo.slice().reverse(),v].filter(A=>A>=d&&A<=v);for(let A=1;A<z.length;A++){const k=z[A-1],P=z[A];n(e.painted,k,P,y,w,-.4,g(k),g(P));const b=Math.min(.055,(w-y)*.2);n(e.soil,k+.025,P-.025,y+b,w-b,-.38,g(k)+.006,g(P)+.006);const E=p.height>.3||p.id==="cervantes-alberto-corner-bed";E&&p.coping!=="brick"&&n(e.foliageCore,k+.008,P-.008,y+.074,w-.074,Math.min(g(k),g(P)),g(k)+.89,g(P)+.89);const q=Math.ceil((P-k)/.5);for(let B=0;B<q;B++){const H=(B+.5)/q,L=k+(P-k)*H,G=at(L,(y+w)/2,g(k)*(1-H)+g(P)*H);f.shrub(G,L,p.coping==="brick"?.36:E?1.16:.44,Math.min(.315,(w-y)*.4),E?0:1.25)}}p.coping==="brick"&&n(e.terracotta,d,v,y-.015,y+.135,g(d),g(d)+.038)}const u=Rn.seatPillar;n(e.stucco,...fs(u.s),-1.8,-.95,-.4,qt+u.seatHeight),n(e.stucco,...fs(u.s),-1.8,-1.37,qt+u.seatHeight,qt+u.pillarHeight),n(e.stucco,118.56,119.29,-1.8,-1.37,qt+u.pillarHeight,qt+u.crestHeight),n(e.painted,119.4,119.426,-1.753,-1.412,qt+.54,qt+1.28),n(e.coping,119.426,119.431,-1.723,-1.442,qt+.57,qt+1.25),n(e.ceramicBlue,118.82,119.03,-1.37,-1.346,qt+1.15,qt+1.36);const m=Rn.brickSteps;for(let p=0;p<m.risers;p++){const d=-.95-p*.28,v=qt+m.totalRise*(p+1)/m.risers;n(e.painted,...fs(m.s),d-.28,d,-.4,v-.036);for(let y=0;y<6;y++){const w=m.s[0]+y*.126;n(e.terracotta,w,w+.124,d-.28,d+.015,v-.036,v)}}n(e.terracotta,...fs(m.s),-2.18,-1.79,-.4,qt+m.totalRise);for(const[p,d]of a){const v=new wt(d.build(),p);v.receiveShadow=!0,v.castShadow=p!==t,v.name="E1-"+p.name,o.add(v)}return o}function fs(e){return[e[0],e[1]]}function Vc({x0:e,x1:t,z0:o,z1:a}){const s=new Wo([[e,-a],[e,-o],[t,-o],[t,-a]].map(([r,n])=>new g0(r,n)));return s.holes.push(new vr([[71.7,-6],[130,-6],[130,3],[71.7,3]].map(([r,n])=>{const[h,l]=N0(r,n);return new g0(h,-l)}))),new gr(s).rotateX(-Math.PI/2)}function Uc(e){const t=new O0;t.name="D2";const o=St({key:"dali-asphalt",surface:`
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
}`}),a=new Map;function s(w){return a.has(w)||a.set(w,new yt),a.get(w)}function r(w,g,z=Ro(w)){const[A,k]=as(w,g);return[A,z,k]}const n=[[-70,2],[-2,2],[..._o(...N0(2,-1.03))],[..._o(...N0(2,1.03))],[2,6.49],[44,6.49],[..._o(...yo(0,-1))],[..._o(...yo(0,1))],[..._o(...yo(0,3.6))],[51,2],[105,2]];for(let w=1;w<n.length;w++){const[g,z]=n[w-1],[A,k]=n[w];s(o).quadUV(r(g,-2.4),r(A,-2.4),r(A,k),r(g,z),[g,-2.4],[A,-2.4],[A,k],[g,z]),s(e.stucco).quad(r(g,z),r(A,k),r(A,k,0),r(g,z,0))}function h(w,g,z,A,k,P,b){const[E,q]=as((g+z)/2,(A+k)/2);s(w).obox(E,q,wn.ax,wn.az,z-g,k-A,P,b)}for(let w=-70;w<105;w++){const g=Ro(w);h(e.painted,w,w+1,-2.46,-2.19,0,g+.12),h(e.stucco,w,w+1,-2.65,-2.4,g+.1,g+.42),h(e.foliageCore,w,w+1,-3.8,-2.36+.035*Math.sin(w*2),g+.4,g+1.96+.05*Math.sin(w))}const l=We(2269),c=new ba(new so(1,1),e.foliageCore,352),i=new wr;for(let w=0;w<16;w++){const g=-64+w*11+l()*3,z=6+l()*5;h(e.bark,g-.17,g+.17,-5.78,-5.44,0,z);for(let A=0;A<22;A++){const k=A*2.4,[P,b]=as(g+Math.min(2.4,A*.23)*Math.sin(k),-5.6+Math.min(2.4,A*.23)*Math.cos(k));i.position.set(P,z-1.6+l()*3.6,b),i.scale.set(1.1+l(),1.35+l()*1.7,1.1+l()),i.rotation.set(.22*l(),k,.33*l()),i.updateMatrix(),c.setMatrixAt(w*22+A,i.matrix)}}c.name="D2-west-screen",c.castShadow=c.receiveShadow=!0,t.add(c);for(const[w,g]of[[-160,-24],[50,180]])s(e.lawn).quad(r(w,-35,-.12),r(g,-35,-.12),r(g,48,-.12),r(w,48,-.12));for(const[w,g]of[[-70,-2],[51,105]])s(e.lawn).quad(r(w,2),r(g,2),r(g,6.5),r(w,6.5));for(const w of[-69,103])h(e.lawn,w-1,w+1,2,14,0,.78),h(e.foliageCore,w-1,w+1,2,14,.79,2.55);for(let w=2;w<44;w++){const g=Ro(w);if(h(e.painted,w,w+1,6.46,6.58,0,g+.1),w>=3&&w<40){const z=A=>Ro(A)-.23*Ys((35.5-A)/16,0,1);oo(s(e.lawn),[r(w,6.58,g+.04),r(w+1,6.58,Ro(w+1)+.04),r(w+1,9.1,z(w+1)),r(w,9.1,z(w))],0,0)}}for(const[w,g]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[z]=_o(w,g),A=6.78,k=Ro(z);h(e.stucco,z-.14,z+.14,A-.14,A+.14,k-.04,k+.052);const P=(b,E,q,B)=>h(b,z-E,z+E,A-E,A+E,k+q,k+B);P(e.ironBlack,.1,0,.29),P(e.ironBlack,.049,.27,2.65),P(e.ironBlack,.17,2.65,2.72),P(e.lanternPane,.135,2.72,3.09);for(const b of[-.14,.14])for(const E of[-.14,.14])h(e.ironBlack,z+b-.013,z+b+.013,A+E-.013,A+E+.013,k+2.72,k+3.09);P(e.ironBlack,.2,3.09,3.15),P(e.ironBlack,.13,3.15,3.2)}for(const w of[-1,1]){const g=(E,q,B)=>{const[H,L]=N0(E,q*w);return[H,B,L]},z=w<0?-2:2,A=g(2,1.08,.87),k=g(6.4,1.1,.94),P=r(z,6.49,.89),b=r(z,2,.87);if(w>0){const E=g(6.4,2.22,.938);oo(s(e.lawn),[A,P,E,k],0,0)}else oo(s(e.lawn),[b,A,k,P],0,0)}const[f,u]=Io,m=s(_1());function p(w,g,z=b1(w,g)){const[A,k]=yo(w,g);return[A,z,k]}const d=s(e.painted),v=s(W1()),y=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let w=1;w<y.length;w++){const g=y[w-1],z=y[w],A=xn(g),k=xn(z);if(m.quadUV(p(A,g),p(k,z),p(u,z),p(u,g),[A,g],[k,z],[u,z],[u,g]),z<=3.6){const P=(b,E)=>p(b,E,.88-.001*b);v.quad(P(As,g),P(As,z),P(k,z),w===1?P(k,z):P(A,g))}for(const[P,b]of[[A-.1,k-.1],[u,u]]){const E=(q,B)=>p(q,B,.93);d.quad(E(P,g),E(b,z),E(b+.1,z),E(P+.1,g)),d.quad(p(P,g,0),p(b,z,0),E(b,z),E(P,g)),d.quad(E(P+.1,g),E(b+.1,z),p(b+.1,z,0),p(P+.1,g,0)),w===1&&d.quad(p(P,g,0),E(P,g),E(P+.1,g),p(P+.1,g,0)),w===y.length-1&&d.quad(E(b,z),p(b,z,0),p(b+.1,z,0),E(b+.1,z))}}oo(s(e.lawn),[p(0,5.3,.41),p(0,10,.41),p(2.9,10,.41),p(2.9,5.3,.41)],0,0),oo(s(e.lawn),[p(0,3.6,.83),p(0,5.3,.83),p(f-.1,5.3,.83),p(f-.1,3.6,.83)],0,0),s(e.stucco).quad(p(f,5.3),p(f,5.3,0),p(u,5.3,0),p(u,5.3)),v.quad(p(0,3.6,.88),p(0,3.6,0),p(f-.1,3.6,0),p(f-.1,3.6,.88)),v.quad(p(0,1,0),p(0,3.6,0),p(0,3.6,.88),p(0,1,.88));for(const[w,g]of a){const z=new wt(g.build(),w);z.name="D2-"+w.name,z.receiveShadow=!0,z.castShadow=w!==o&&g!==m,t.add(z)}return t}function $c(e,t,o,a){const s=e.outline,r=s.length;function n(w,g){return s.map(([z,A],k)=>{const P=s[(k+r-1)%r],b=s[(k+1)%r],[E,q]=Ao(z-w*Math.sign(b[1]-P[1]),A+w*Math.sign(b[0]-P[0]));return[E,g,q]})}const h=e.height,l=e.wall,c=h-.052,i=n(.012,0),f=n(.012,h-.04),u=n(0,h-.04),m=n(0,h),p=n(l,h),d=n(l,c);function v(w,g,z){for(let A=0;A<r;A++){const k=(A+1)%r;w.quad(g[A],z[A],z[k],g[k])}}v(t,i,f),v(o,f,u),v(o,u,m),v(o,m,p),v(t,p,d);function y(w,g,z){const A=g.map(k=>w.vertex(k,[0,z,0],k[0],k[2]));for(const[k,P,b]of An.triangulateShape(g.map(([E,,q])=>new g0(E,q)),[]))w.tri(A[k],A[z>0?b:P],A[z>0?P:b])}return y(a,d,1),y(t,i,-1),c}function Bc(e,t,o,a){const{width:s,bottom:r,height:n,projection:h,bars:l,mid:c,frame:i}=e;function f(d,v,y,w,g,z,A){const k=(P,b)=>{const[E,q]=$(i,c+P,-b);return[E,A,q]};oo(d,[k(v,g),k(v,w),k(y,w),k(y,g)],A-z)}const u=s/2,m=h,p=r+n;f(a,-u-.07,u+.07,0,m+.035,r-.055,r),f(t,-u,u,0,.038,r,p);for(const d of[-u,0,u])f(t,d-.025,d+.025,.038,.073,r,p);for(let d=r+.045;d<p-.05;d+=.088)for(const v of[-1,1]){const y=v*u/2;f(t,y-u/2+.028,y+u/2-.028,.038,.06,d,d+.078)}for(let d=0;d<l;d++){const v=-u+d*s/(l-1);f(o,v-.012,v+.012,m-.012,m+.012,r,p)}for(const d of[-1,1]){const v=d*u;f(o,v-.012,v+.012,m/2-.012,m/2+.012,r,p);for(const y of[r+.04,r+.48,p-.1])f(o,v-.016,v+.016,.065,m-.012,y,y+.03)}for(const d of[r+.04,r+.48,p-.1])f(o,-u-.025,u+.025,m+.012,m+.04,d,d+.03)}function Hc(e,t){const o=new O0;o.name="MP2";const a=new Map;function s(i){return a.has(i)||a.set(i,new yt),a.get(i)}const r=new yt,n=s("bark");function h(i,f,u,m,p,d,v){const y=new j(Math.cos(f),0,Math.sin(f)),w=new j(-y.z,0,y.x);r.seed=v;const g=(z,A)=>T0(i.clone().addScaledVector(y,u*z).addScaledVector(w,m*A).add(new j(0,p*z-d*z*z-.26*m*Math.abs(A),0)));for(const z of[-1,1])r.quad(g(0,0),g(.48,0),g(.48,z),g(0,z*.03)),r.quad(g(.48,0),g(1,0),g(1,z*.035),g(.48,z))}for(const i of Vr){const f=$c(i,s("stucco"),s("coping"),s("soilMound")),u=i.planting;for(let m=0,p=u.along[0];p<=u.along[1]+1e-6;p+=u.spacing,m++){const d=We(Yo(i.id+"-"+m)),[v,y]=Ao(p,u.across),w=new j(v,f-.009,y);if(u.kind==="mixed"&&m%2)for(let g=0;g<30;g++)h(w,g*2.4,.09+.16*d(),.012+.015*d(),.34+.37*d(),.075+.22*d(),.35+.35*d());else{const g=Aa(d,t,(A,k,P,b,E)=>o0(n,A,k,P,b,E),h),z=u.scale*(i.id==="south-lane-right-far-bed"&&m===0?.42:.68);g.shrub(w,d()*6.28,u.scale*u.heightScale*(.93+.16*d()),z)}}}for(const i of w1)Bc(i,s("timberDark"),s("ironBlack"),s("terracotta"));const l=St({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});l.side=io;function c(i,f,u){const m=new wt(f.build(),u);m.name="MP2-"+i,m.castShadow=m.receiveShadow=!0,o.add(m)}c("leaves",r,l);for(const[i,f]of a)c(i,f,e[i]);return o.userData.dispose=()=>{o.removeFromParent();for(const i of o.children)i instanceof wt&&i.geometry.dispose();l.dispose()},o}const da=.026,V1=46,Vo=V1*da/2;function Oc(e,t){const o=document.createElement("canvas");o.width=1536,o.height=192;const a=o.getContext("2d");a.fillStyle="#151814",a.fillRect(0,0,1536,192),a.fillStyle="#fff4db",a.textAlign="center",a.font="156px serif";const s=new En(o);s.colorSpace=ya;const r=Sn(s,new Ye(.95,.94,.89),"W1-letters"),n=[],h=[],l=[];let c=13.21,i=0;for(const m of"CALLE DE MIGUEL"){if(m===" "){c-=.09;continue}a.fillText(m,(i+.5)*116,149,88),t("ironBlack",c-.04,c+.04,.97,.991,1.976,2.15);for(const[d,v]of[[0,1],[1,1],[0,0],[1,0]])n.push(...T0(at(c+(.5-d)*.079,.968,2.063+(v-.5)*.167))),h.push((i+d)*116/1536,v);const p=i*4;l.push(p,p+2,p+1,p+2,p+3,p+1),c-=.085,i++}const f=new ro;f.setAttribute("position",new n0(n,3)),f.setAttribute("uv",new n0(h,2)),f.setAttribute("aSeed",new n0(new Array(n.length/3).fill(0),1)),f.setIndex(l),f.computeVertexNormals(),r.side=io;const u=new wt(f,r);u.name="W1-sign",u.receiveShadow=!0,e.add(u)}function Yc(e,t,o,a){const s=o("ironBlack"),r=o("ironGreen");function n(c,i,f,u){const m=u/2;t("lanternPane",c-m*.82,c+m*.82,i-m*.82,i+m*.82,f,f+u*1.32);for(const d of[-1,1])for(const v of[-1,1]){const y=at(c+d*m*.78,i+v*m*.78,f),w=at(c+d*m,i+v*m,f+u*1.35);o0(s,y,w,.01),o0(s,w,at(c,i,f+u*1.87),.018)}t("ironBlack",c-m*.86,c+m*.86,i-m*.86,i+m*.86,f-.014,f+.014),t("ironBlack",c-m*1.15,c+m*1.15,i-m*1.15,i+m*1.15,f+u*1.31,f+u*1.36);const p=(d,v,y)=>T0(at(c+(d===0||d===3?-v:v),i+(d<2?-v:v),f+u*y));for(let d=0;d<4;d++){const v=(d+1)%4;s.quad(p(v,m*1.15,1.36),p(d,m*1.15,1.36),p(d,.018,1.86),p(v,.018,1.86))}o0(s,at(c,i,f+u*1.72),at(c,i,f+u*2.07),.035,.012)}function h(c,i,f,u,m){const p=c-f/2,d=c+f/2;t("painted",p-.055,d+.055,i-.19,i+.08,u-.19,u),t("terracotta",p-.05,d+.05,i-.205,i+.12,u,u+.032),t("painted",p-.07,d+.07,i-.18,i+.08,m,m+.085),t("painted",p-.105,d+.105,i-.21,i+.04,m+.085,m+.14);const v=Math.round(f/.109);for(let y=0;y<=v;y++){const w=p+y*f/v;t("ironGreen",w-.009,w+.009,i-.169,i-.15,u+.03,m)}for(const y of[u+.08,u+.48,u+.56,m-.55,m-.47,m-.04]){t("ironGreen",p-.012,d+.012,i-.178,i-.153,y,y+.021);for(const w of[p,d])t("ironGreen",w-.011,w+.011,i-.16,i+.06,y,y+.021)}}a.forEach(({s:c,face:i,width:f,sill:u,head:m},p)=>{if(p)for(const v of[-1,1]){const y=c+v*f*.25;t("timberBench",y-f*.245,y+f*.245,i+.077,i+.122,u,m);for(const w of[-1,1]){const g=y+w*(f*.25-.032);t("timberDark",g-.029,g+.029,i+.047,i+.079,u,m)}for(let w=u+.09;w<m-.05;w+=.055)t("timberDark",y-f*.25+.061,y+f*.25-.061,i+.064,i+.08,w,w+.043)}if(!p){t("timberBench",c-.405,c+.405,i+.092,i+.122,u,m),t("timber",c-.322,c+.322,i+.07,i+.092,u+.092,m-.1),t("timberBench",c-.295,c+.295,i+.062,i+.07,u+.123,m-.128);for(const y of[-1,1]){const w=c+y*.37;t("timberDark",w-.036,w+.036,i+.035,i+.1,u,m)}for(let y=0;y<48;y++){const w=c-.48+y*.02;t("painted",w,w+.02,i-.064,i+.014,u-.15-.045*Math.sin(Math.PI*(y%12)/12),u)}t("terracotta",c-.5,c+.5,i-.052,i+.119,u-.044,u+.011);for(const y of[-1,1]){const w=c+y*(f/2+.055);t("painted",w-.055,w+.055,i-.047,i+.02,u-.14,m+.043)}const v=[[c-Vo,m]];for(let y=0;y<V1;y++){const w=y*da-Vo,g=c+((y+1)*da-Vo),z=2.59+.122*Math.cos(5.1*w);v.push([c+w,z],[g,z]),t("painted",c+w,g,.804,1.32,z-.006,z+.065),t("coping",c+w,g,.846,.99,z-.043,z-.005)}v.push([c+Vo,m]),ha(o("stucco"),ss,.985,1.26,v);return}t("stucco",c-f/2,c+f/2,i,i+.047,u,u+.49),t("stucco",c-f/2,c+f/2,i,i+.047,m-.23,m),t("terracotta",c-f/2,c+f/2,i-.02,i+.06,u+.49,u+.515),t("stucco",c-f/2-.035,c+f/2+.035,i-.148,i+.005,0,u-.19),t("painted",c-f/2-.05,c+f/2+.05,i-.175,i-.14,0,.756),h(c,i,f,u,m),t("timberDark",c-.48,c+.48,i-.011,i+.025,4.18,5.54),h(c,i,.96,4.18,5.54);const d=c+.99;t("ironBlack",d-.05,d+.05,i-.045,i+.02,2.42,2.86),o0(s,at(d,i,2.56),at(d,i-.45,2.56),.017);for(let v=0;v<22;v++){const y=w=>at(d,i-.22+.17*Math.cos(w),2.44+.12*Math.sin(w));o0(s,y(v*.237),y((v+1)*.237),.008)}for(const v of[.093,.303]){const y=w=>at(d,i-v+.072*Math.cos(w)*(1-w/10),2.485+.067*Math.sin(w)*(1-w/10));for(let w=0;w<20;w++)o0(s,y(.3*w),y(.3*(w+1)),.006)}n(d,i-.44,2.565,.225)}),Oc(e,t);for(const[c,i,f]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){t("painted",c,i,f-.032,f,3.52,3.6),t("stucco",c,i,f-.12,1.93,6.23,6.36),t("coping",c,i,f-.19,f-.12,6.29,6.36);const u=Math.ceil((i-c)/.166);for(let m=0;m<u;m++){const p=c+(m+.5)*(i-c)/u;o0(o("roof"),at(p,f-.2,6.39),at(p,1.95,6.54),.083,.071,10)}}o0(o("painted"),at(19.63,1.046,.59),at(19.63,1.046,6.28),.044);for(const c of[.84,3.48,5.92])t("ironGreen",19.6,19.66,1.05,1.15,c,c+.029),o0(r,at(19.63,1.046,c),at(19.63,1.046,c+.029),.05,.05,10);for(let c=0;c<30;c++){const i=-1.93+c*.031,f=2.02+.14*Math.sin(c*Math.PI/30);t("stucco",8.84,9.16,i,i+.031,1.97,f),t("painted",8.8,9.2,i,i+.031,f-.01,f+.042)}t("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),t("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),t("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),t("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),o0(r,at(9.58,-1.88,1.05),at(9.58,-1.88,3.58),.057,.034,10),o0(r,at(9.58,-1.88,1.05),at(9.58,-1.88,1.37),.14,.07,10),n(9.58,-1.88,3.57,.29);for(let c=0;c<=30;c++){const i=-.905+c*.0314;t("steel",10.046,10.152,i,i+.006,.577,.581)}for(let c=0;c<3;c++)for(let i=0;i<2;i++)t("ironBlack",10.11+c*.06,10.14+c*.06,-1.26+.11*i,-1.17+.11*i,.578,.581);function l(c,i,f,u,m,p){const d=(w,g)=>T0(at(w,g,gs(w)+p)),v=[d(i,u),d(i,m),d(f,m),d(f,u)];o(c).quad(v[0],v[1],v[2],v[3]);const y=p<=.005?p+.001:p-.0049;for(let w=0;w<4;w++){const g=v[w],z=v[(w+1)%4];o(c).quad([g[0],g[1]-y,g[2]],[z[0],z[1]-y,z[2]],z,g)}}l("ironBlack",8.51,8.89,-.514,-.124,.003),l("pot",8.52,8.88,-.503,-.137,.005);for(let c=0;c<19;c++)l("terracotta",8.535+.018*c,8.539+.018*c,-.49,-.15,.006);l("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[c,i,f,u]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const m=i-u/2,p=i+u/2,d=c-f/2,v=c+f/2;if(l("ironBlack",d,v,m,p,.003),l(c<15?"coping":"ironGreen",d+.012,v-.012,m+.012,p-.012,.005),c>15){for(let y=m+.025;y<p-.018;y+=.016)l("ironBlack",d+.018,v-.018,y,y+.005,.0065);if(c<29)for(let y=d+.025;y<v-.018;y+=.022)l("ironBlack",y,y+.004,m+.018,p-.018,.0075);for(const y of[-.019,.019])l("ironBlack",c-.01,c+.01,i+y-.015,i+y+.015,.009)}else l("ironBlack",c-.013,c+.013,i-.011,i+.011,.007)}}const o1=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function Xc(e,t){const o=new O0;o.name="W1";const a=new Map;function s(p){return a.has(p)||a.set(p,new yt),a.get(p)}const r=(p,d,v)=>{const[y,w]=p===In?za(d):N0(p,d);return[y,v,w]},n=(p,d,v,y,w,g,z)=>{if(p==="coping"){oo(s(p),[r(d,y,z),r(d,w,z),r(v,w,z),r(v,y,z)],z-g);return}const[A,k]=N0((d+v)/2,(y+w)/2);g>0&&s(p).quad(r(d,y,g),r(v,y,g),r(v,w,g),r(d,w,g)),s(p).obox(A,k,ss.ax,ss.az,v-d,w-y,g,z)};function h(p,d,v,y=!0){const w=new wt(d.build(),v);w.name=p,w.receiveShadow=!0,w.castShadow=y,o.add(w)}const l=new yt;for(let p=1;p<Ss.length;p++){const[d,v]=Ss[p-1],[y,w]=Ss[p],g=p===4?1.12:1.03;l.quad(r(d,-g,v),r(d,g,v),r(y,g,w),r(y,-g,w));for(const z of[-1,1]){if(z<0&&d===10.1)continue;const A=g*z,k=[r(d,A,0),r(y,A,0),r(y,A,w),r(d,A,v)];z<0&&k.reverse(),s("stucco").quad(k[0],k[1],k[2],k[3])}}const c=s("stucco");l.quad(r(10.1,-1.5,.57),r(10.1,-1.03,.57),r(11.5,-1.03,.57),r(11.5,-1.5,.57)),c.quad(r(11.5,-1.5,0),r(10.1,-1.5,0),r(10.1,-1.5,.57),r(11.5,-1.5,.57));function i(p,d,v,y){c.quad(r(p,d,0),r(p,v,0),r(p,v,y),r(p,d,y))}i(2,-1.03,1.03,.85),i(11.5,-1.12,-1.5,.57),i(11.5,1.03,1.12,.57),h("W1-paving",l,t,!1),n("stucco",6.4,10.09,1,1.1,0,.98),n("lawn",6.4,9.99,1.1,2.22,0,.938),n("painted",9.99,10.09,1.1,2.22,0,.98),n("stucco",6.4,9.12,-2.38,-1.01,0,1.05),n("stucco",9.12,10.1,-1.11,-1.01,0,1.055),n("stucco",10,10.1,-2.38,-1.11,0,1.055),n("lawn",9.12,10,-2.38,-1.11,0,1.018),n("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),n("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),n("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),n("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),n("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const p of[-1,1]){const d=p<0?-1.08:.99,v=d+.09,y=s("painted"),w=gs(2)+.023,g=gs(6.4)+.023;y.quad(r(2,d,w),r(2,v,w),r(6.4,v,g),r(6.4,d,g));for(const[z,A,k]of[[2,6.4,v],[6.4,2,d]])y.quad(r(z,k,0),r(A,k,0),r(A,k,gs(A)+.023),r(z,k,gs(z)+.023));y.quad(r(2,d,0),r(2,v,0),r(2,v,w),r(2,d,w)),y.quad(r(6.4,v,0),r(6.4,d,0),r(6.4,d,g),r(6.4,v,g))}n("ironBlack",10.045,10.155,-.91,.045,.565,.578),n("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),n("stucco",11.5,13.5,-2.11,-1.89,0,2.3),n("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const f=(p,d,v,y)=>({left:N0(p,d),right:N0(p,v),base:0,top:y});Ka(s("painted"),[f(11.5,-.99,-.91,.707),f(24.95,-.99,-.91,.707),f(25.78,-.878,-.758,.8)]),Ka(s("soil"),[f(11.5,-1.9,-.94,.69),f(24.95,-1.9,-.94,.69),f(25.78,-1.9,-.82,.69),f(29.65,-1.9,-.82,.69)]),n("painted",11.49,11.6,-1.89,-.99,0,.707),n("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),n("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),n("coping",11.49,11.75,.96,3.31,2.49,2.535),n("coping",11.75,13.652,.96,1.29,2.49,2.535),n("coping",14.848,15.42,.96,1.29,2.49,2.535);function u(p,d,v,y){const{s:w,face:g,width:z,sill:A,head:k}=o1[p],P=w-z/2,b=w+z/2,E=p===0?1.26:1.91;p===0?ha(s("stucco"),ss,g,E,[[d,0],[v,0],[v,y],[w+Vo,y],[w+Vo,k],[b,k],[b,A],[P,A],[P,k],[w-Vo,k],[w-Vo,y],[d,y]]):ha(s("stucco"),ss,g,E,[[d,0],[v,0],[v,y],[d,y]],[[[P,A],[b,A],[b,k],[P,k]]]),n("timberDark",P,b,g+.12,g+.18,A,k),p&&n("painted",d,v,g-.05,g,0,.81)}u(0,11.52,15.42,2.49),u(1,15.42,19.72,6.26),u(2,19.72,25.65,6.26),n("stucco",11.52,11.72,1.26,3.28,0,2.49);const m=new wt(new D0(.48,1.05,Fo.soil,20),e.soilMound);m.name="W1-Musa-bed",m.position.set(Fo.x,Fo.soil/2,Fo.z),m.receiveShadow=!0,o.add(m),Yc(o,n,s,o1),o.userData.dispose=()=>{o.removeFromParent(),o.traverse(p=>{var d;p instanceof wt&&(p.geometry.dispose(),(p.name.startsWith("banana-")||p.name==="W1-sign")&&((d=p.material.map)==null||d.dispose(),p.material.dispose()))})};for(const[p,d]of a)h("W1-"+p,d,e[p]);return o}const Zo=.051;function Zc(e){const t=new O0;t.name="Eva-steps",t.position.set(K0.ox,0,K0.oz),t.rotation.y=Math.atan2(-K0.az,K0.ax);const o=new yt,a=new yt,[s,r]=Rt.across;Rt.risers.forEach((l,c)=>{const i=Rt.risers[c+1]??Rt.end,f=.5*(c+1)/Rt.risers.length,u=f-Zo;o.box(l,0,s,i,u,r),a.box(l,u,s,l+Zo,f,r),a.quad([l+Zo,u,s],[l+Zo,f,s],[i,f,s],[i,u,s]),a.quad([i,u,r],[i,f,r],[l+Zo,f,r],[l+Zo,u,r]),a.quad([i,u,s],[i,f,s],[i,f,r],[i,u,r])});function n(l,c,i){const f=(d,v)=>o.vertex([d,v,l],[0,0,i],d,v),u=f(0,0),m=f(c,0),p=f(c,.5*c/Rt.end);o.tri(u,i>0?m:p,i>0?p:m)}n(-.64,Rt.end,-1),n(s,Rt.risers[0],1);for(const[l,c]of[[-1.05,-.64],[r,1.05]])o.quad([Rt.end,0,l],[Rt.end,0,c],[Rt.end,.5,c],[Rt.end,.5,l]);const h=St({key:"eva-stone",surface:`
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
}`});for(const l of[new wt(o.build(),e.painted),new wt(a.build(),h)])l.name=l.material===h?"Eva-stone":"Eva-risers",l.castShadow=l.receiveShadow=!0,t.add(l);return t}const zn=ea.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),Kc="elena-south-lawn-west-wall",Ko=(e,t)=>Kt(e,[t[0]-e[0],t[1]-e[1]]),mn=(e,t)=>Math.hypot(t[0]-e[0],t[1]-e[1]);function Co(e){return(t,o,a,s,r,n,h)=>{const[l,c]=$(e,(o+a)/2,(s+r)/2);t.obox(l,c,e.ax,e.az,Math.abs(a-o),Math.abs(r-s),n,h)}}function Xn(e,t,o,a){for(let s=1;s<t.length;s++){const r=t[s-1],n=t[s];Co(Ko(r,n))(e,-.012,mn(r,n)+.012,-o/2,o/2,0,a)}}function Zn(e,t,o,a,s=!1,r=!1,n){const h=o/2,l=Math.min(.02,h*.68),c=t.map(([m,p])=>new g0(m,p)),i=[],f=(m,p,d=0)=>{const v=[];n!==void 0&&(d=Math.max(d,n-a));const y=(w,g,z,A)=>v.push(e.vertex([m.x-p.y*w,g>0?g+d:0,m.y+p.x*w],[-p.y*z,A,p.x*z],w,g));y(-h,0,-1,0);for(const w of[-1,1])for(let g=0;g<=5;g++){const z=(w<0?g:5-g)*Math.PI/10;y(w*(h-l+l*Math.cos(z)),a-l+l*Math.sin(z),w*Math.cos(z),Math.sin(z))}y(h,0,1,0),i.push(v)},u=c.length;c.forEach((m,p)=>{const d=m.clone().sub(c[(p+u-1)%u]).normalize(),v=c[(p+1)%u].clone().sub(m).normalize();if(!s&&(p===0||p===u-1)){if(f(m,p===0?v:d,r&&p===0?At:0),r&&p===0){const A=ot(mt,m.x,m.y)[0],k=v.x*mt.ax+v.y*mt.az;f(m.clone().addScaledVector(v,(_0-A)/k),v,At)}return}const y=Math.atan2(d.cross(v),d.dot(v));if(Math.abs(y)<.001){f(m,v);return}const w=h+.006,g=m.clone().addScaledVector(d,-w*Math.tan(Math.abs(y)/2)),z=g.clone().addScaledVector(new g0(-d.y,d.x),Math.sign(y)*w);for(let A=0;A<=10;A++){const k=y*A/10,P=g.clone().rotateAround(z,k),b=r&&p===1?At*ot(mt,P.x,P.y)[0]/_0:0;f(P,new g0(Math.cos(d.angle()+k),Math.sin(d.angle()+k)),b)}}),s&&i.push(i[0]);for(let m=1;m<i.length;m++){const p=i[m-1],d=i[m];for(let v=1;v<p.length;v++)e.tri(p[v-1],p[v],d[v]),e.tri(p[v-1],d[v],d[v-1])}if(!s)for(const m of[i[0].slice().reverse(),i[i.length-1]]){const p=m.map(y=>e.pos.slice(y*3,y*3+3)),d=new j().subVectors(new j(...p[1]),new j(...p[0])).cross(new j().subVectors(new j(...p[p.length-1]),new j(...p[0]))).normalize(),v=p.map(y=>e.vertex(y,[d.x,d.y,d.z],0,y[1]));for(let y=2;y<v.length;y++)e.tri(v[0],v[y-1],v[y])}}function Jc(e){const{s:t,o}=Lo.lamp,a=(r,n)=>$(M0,t+r,o+n),s=(r,n,h=16,l=[0,0])=>{const c=n.map(([f,u])=>Array.from({length:h},(m,p)=>{const d=.081+(f-2.802)*.045/.333,v=(p+.5)*2*Math.PI/h,y=h===4?Math.SQRT2:1,[w,g]=a(u*y*Math.cos(v)+l[0]*d,u*y*Math.sin(v)+l[1]*d);return[w,f,g]})),i=(f,u)=>r.horizontal(c[f].map(([m,,p])=>[m,p]),n[f][0],u);i(0,!1);for(let f=1;f<c.length;f++)for(let u=0;u<h;u++){const m=(u+1)%h;r.quad(c[f-1][u],c[f][u],c[f][m],c[f-1][m])}i(c.length-1,!0)};s(e.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),s(e.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),s(e.glass,[[2.802,.081],[3.135,.126]],4);for(const r of[-1,1])for(const n of[-1,1])s(e.ironB,[[2.797,.008],[3.14,.009]],4,[r,n]);s(e.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),s(e.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function Qc(e,t,o,a,s){const r=new yt;for(const Ve of zn)r.horizontal(Ve,.098);const n=new wt(r.build(),t.lawn);n.name="elena-junction-lawns",n.receiveShadow=!0,o.add(n);const h=new yt;for(const Ve of ea.borders){const Dt=Ve.id==="cervantes-elena-lawn-1-curb",Wt=Dt?[zn[0][3],...Ve.points]:Ve.points;Zn(h,Wt,.106,.145,!1,Dt)}const l=ea.regions.find(Ve=>Ve.id==="cervantes-lawn-door-path");e.terra.horizontal(l.ring,.006);for(const Ve of Ho.planters)Zn(h,Ve.ring,Ve.wall,Ve.height,!0);const c=Kt(m0.origin,m0.along),i=m0.steps[0],[f,u]=ot(mt,...$(c,i.width/2+.07,i.back)),m=.235,p=(m0.bed.height-m)*_0/At;Zn(h,[[5.02,.85],[p,.85],[f,.85],[f,u]].map(([Ve,Dt])=>$(mt,Ve,Dt)),.14,m,!1,!0,m0.bed.height);const v=new wt(h.build(),t.lawnLime);v.name="elena-lawn-lime",v.receiveShadow=v.castShadow=!0,o.add(v);const y=(Ve,Dt,Wt,P0,pt)=>{const Xt=Co(Ve),p0=Dt-Wt/2,f0=Dt+Wt/2,Tt=Math.sign(pt);for(let Ct=0;Ct<10;Ct++){const W=p0+Wt*Ct/10;Xt(e.timberDark,W,W+Wt/10-.004,pt,pt+Tt*.033,.07,P0)}for(const Ct of[p0-.09,f0])Xt(e.painted,Ct,Ct+.09,pt,pt+Tt*.085,0,P0+.12);Xt(e.painted,p0-.1,f0+.1,pt,pt+Tt*.12,P0,P0+.12),Xt(e.terra,p0-.04,f0+.04,pt,pt+Tt*.2,0,.1),Xt(e.ironB,f0-.17,f0-.08,pt+Tt*.03,pt+Tt*.094,1,1.046)};for(const Ve of gn.walls.filter(Dt=>Dt.id.startsWith("elena-south-")))for(let Dt=1;Dt<Ve.points.length;Dt++){const Wt=Ve.points[Dt-1],P0=Ve.points[Dt],pt=Ko(Wt,P0),Xt=mn(Wt,P0),p0=Ve.thickness/2,f0=Co(pt),Tt=Ve.id==="elena-south-mouth-patio-wall"&&Dt===1,Ct=Tt?.765:0,W=Tt?.142:0;if(Tt&&f0(e.painted,0,Xt,-p0,p0,0,W),f0(e.painted,Ct,Xt,-p0,p0,W,Ve.height),f0(e.painted,Ct-.025,Xt+.025,-p0-.03,p0+.03,Ve.height,Ve.height+.065),Tt){const X=p0+.03;e.painted.horizontal([$(pt,Ct-.025,-X),$(pt,Xt+.025,-X),$(pt,Xt+.025,X),$(pt,Ct-.025,X)],Ve.height,!1)}for(const X of Ve.doors){const[se]=ot(pt,X.at[0],X.at[1]);se>0&&se<Xt&&y(pt,se,X.width,X.height,-p0)}for(const X of Lo.climbers.filter(se=>se.wall===Ve.id&&se.segment===Dt-1)){const se=X.side==="west"?1:-1;s.push({p:$(pt,X.from,se*p0),q:$(pt,X.to,se*p0),n:[se*pt.cx,se*pt.cz],top:X.height+.24,base:X.height*.46})}if(Ve.id===Kc&&Dt===1){const X=Lo.sign;[...X.plaques].reverse().forEach((se,fe)=>{const[ye,de]=$(pt,X.from+X.plaqueWidth/2+fe*(X.plaqueWidth+X.gap),-p0);a.push({x:ye,z:de,y:X.y,nx:-pt.cx,nz:-pt.cz,text:se,w:X.plaqueWidth,h:X.plaqueHeight,darkTiles:!0})})}}for(const Ve of Lo.facade){const Dt=Co(Ko(Ve.face[0],Ve.face[1]));for(const Wt of Ve.boxes)Dt(e.painted,Wt.along[0],Wt.along[1],-Wt.out[1],-Wt.out[0],Wt.y[0],Wt.y[1])}const w=Ho.planters.find(Ve=>Ve.id==="elena-south-east-bed-mouth");e.coir.horizontal(w.ring,.108),Jc(e);const{wall:g,pergola:z,steps:A}=uo,[k,P]=g.points,b=Ko(k,P);Xn(e.painted,g.points,g.thickness,g.height),Xn(e.painted,g.points,g.thickness+.05,.14),y(b,g.door.along,g.door.width,g.door.height,g.thickness/2);const[E,q]=z.points,B=Ko(E,q),H=mn(E,q),L=Co(B),G=z.depth/2,ie=z.width/2;for(const Ve of[0,H])L(e.ironG,Ve-ie/2,Ve+ie/2,-.05,.05,0,z.height),L(e.ironG,Ve-ie,Ve+ie,-.08,.08,0,.18),L(e.painted,Ve-ie,Ve+ie,-G,G,z.height-.1,z.height+.04);const ve=new Wo;ve.moveTo(-.1,0),ve.quadraticCurveTo(H/2,.36,H+.1,0),ve.lineTo(H+.1,.13),ve.quadraticCurveTo(H/2,.49,-.1,.13),ve.closePath();const me=new Jo(ve,{depth:.094,bevelEnabled:!1,curveSegments:24});me.rotateY(-Math.atan2(B.az,B.ax));for(const Ve of[-G,0,G-.094]){const Dt=new wt(me,t.painted),[Wt,P0]=$(B,0,Ve);Dt.position.set(Wt,z.height,P0),Dt.castShadow=Dt.receiveShadow=!0,o.add(Dt)}for(let Ve=0;Ve<=12;Ve++){const Dt=Ve/12,Wt=z.height+.105+.18*(1-(2*Dt-1)**2);L(e.timberDark,Dt*H-.022,Dt*H+.022,-G-.06,G+.06,Wt,Wt+.05)}const F=vs.planter,O=ua;Xn(e.painted,[...O,O[0]],F.wall,F.height),e.coir.horizontal(O,F.height-.025);const oe=Co(Zs);oe(e.painted,0,A.risers[0],-.41,.41,-.04,.005),A.risers.forEach((Ve,Dt)=>{const Wt=A.risers[Dt+1]??A.end,P0=ko*(Dt+1)/A.count;oe(e.painted,Ve,Wt,-.41,.41,0,P0),oe(e.terra,Ve+.065,Wt,-.39,.39,P0,P0+.004)});const ne=Co(K0),je=So.gatewayAlong,Je=So.opening/2,vt=.51+So.height;for(const Ve of[-1,1]){ne(e.painted,je-.15,je+.15,Ve*Je,Ve*(Je+So.pierWidth),0,vt);for(let Dt=0;Dt<=9;Dt++){const Wt=je-.95+Dt*.09;ne(e.ironG,Wt-.01,Wt+.01,Ve*.816,Ve*.842,.54,vt-.08)}for(const Dt of[.54,.73,1.52,vt-.3,vt-.1])ne(e.ironG,je-.97,je-.12,Ve*.807,Ve*.85,Dt,Dt+.03)}ne(e.painted,je-.15,je+.15,-Je-So.pierWidth,Je+So.pierWidth,vt,vt+So.headHeight),ne(e.painted,je-.2,je+.2,-Je-.33,Je+.33,vt+So.headHeight,vt+So.headHeight+.07);const _t=vs.gateway,[Ut,a0]=_t.points,e0=Ko(Ut,a0),jt=Co(e0),$t=Ko(vs.lane.from,vs.lane.to),Jt=-ot($t,...Ut)[1]/(e0.ax*$t.cx+e0.az*$t.cz),[y0,w0]=_t.opening.map(Ve=>Jt+Ve),Ft=_t.pier;jt(e.painted,0,y0,-.125,.125,0,_t.height),jt(e.painted,w0,mn(Ut,a0),-.125,.125,0,_t.height);for(const Ve of[y0-Ft.width,w0])jt(e.painted,Ve,Ve+Ft.width,-.37/2,Ft.depth/2,0,Ft.height);jt(e.painted,y0,w0,-.125,.125,_t.height,Ft.height),jt(e.painted,y0-.46,w0+.46,-.23,.23,Ft.height,Ft.height+.1);for(let Ve=0;Ve<14;Ve++)jt(e.ironB,w0-.042,w0,.11+Ve*.106,.126+Ve*.106,.05,1.95);for(const Ve of[.05,.88,1.92])jt(e.ironB,w0-.046,w0,.11,1.51,Ve,Ve+.04)}const ua=[...vs.planter.ring,...uo.cap.ring.slice(1,-1).reverse()];function e2(e){const t=nt+.3,o=nt+Hs+.12,a=cs/2+.04;for(const{side:s,bays:r}of Es){const n=(h,l,c,i,f,u,m)=>{const[p,d]=$(Fe,(l+c)/2,s*(i+f)/2);h.obox(p,d,Fe.ax,Fe.az,c-l,f-i,u,m),u>0&&h.horizontal(t0(Fe,l,c,s*i,s*f),u,!1)};for(const h of r)n(e.stucco,h-a-.005,h+a+.005,t-.005,o+.005,Eo-.005,5.8),n(e.stucco,h-a-.005,h+a+.005,o-.06,o+.005,0,Eo);n(e.stucco,.003,1.02,t-.005,nt+1.005,Eo-.005,5.76),n(e.painted,-.32,.035,nt-.115,t+.018,0,.74),n(e.painted,-.33,.048,nt-.126,t+.028,.74,.776)}}class J0{constructor(t,o,a=!0){ke(this,"mats",[]);ke(this,"cols",[]);this.geo=t,this.mat=o,this.cast=a}add(t,o){this.mats.push(t.clone()),this.cols.push(o.clone())}build(t){if(!this.mats.length)return null;const o=new ba(this.geo,this.mat,this.mats.length);for(let a=0;a<this.mats.length;a++)o.setMatrixAt(a,this.mats[a]),o.setColorAt(a,this.cols[a]);return o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),o.castShadow=this.cast,o.receiveShadow=!0,o.name=t,o.computeBoundingSphere(),o}}function rn(e=.42){const t=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],o=[],a=[],s=[];for(const[h,l]of t)o.push(h,l,-Math.abs(h)*.35),a.push(h/e+.5,l),s.push(0,0,1);const r=[];for(let h=1;h<t.length-1;h++)r.push(0,h,h+1);const n=new ro;return n.setAttribute("position",new n0(o,3)),n.setAttribute("normal",new n0(s,3)),n.setAttribute("uv",new n0(a,2)),n.setIndex(r),n.computeVertexNormals(),n}function Kn(e=.16,t=.5){const o=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],a=[],s=[];for(const[h,l]of o)a.push(h,l,-Math.abs(h)*t-l*l*.12),s.push(h/e+.5,l);const r=[];for(let h=1;h<o.length-1;h++)r.push(0,h,h+1);const n=new ro;return n.setAttribute("position",new n0(a,3)),n.setAttribute("uv",new n0(s,2)),n.setIndex(r),n.computeVertexNormals(),n}function Jn(e=3){const t=[],o=[],a=[];for(let r=0;r<e;r++){const n=r/e*Math.PI*2,h=t.length/3,l=[[0,0,0]];for(let c=0;c<=6;c++){const i=(c/6-.5)*1.6,f=1-Math.abs(i)*.3,u=n+i*.55;l.push([Math.cos(u)*f,Math.sin(u)*f,.25+Math.abs(i)*.1])}for(const c of l)t.push(c[0],c[2],c[1]),o.push(.5+c[0]*.5,.5+c[1]*.5);for(let c=1;c<l.length-1;c++)a.push(h,h+c,h+c+1)}const s=new ro;return s.setAttribute("position",new n0(t,3)),s.setAttribute("uv",new n0(o,2)),s.setIndex(a),s.computeVertexNormals(),s}function t2(e=22,t=.75){const o=[],a=[],s=[],n=o.length/3;o.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),a.push(.45,0,.55,0,.55,.3,.45,.3),s.push(n,n+1,n+2,n,n+2,n+3);for(let l=0;l<e;l++){const c=(l/(e-1)-.5)*Math.PI*1.25,i=Math.sin(c),f=Math.cos(c),u=t*(.94+.06*Math.cos(8.4*l)),m=o.length/3,p=v=>-v*v*(.14+.04*Math.sin(4*l))*(.6+Math.abs(c)),d=4;for(let v=0;v<=d;v++){const y=v/d,w=y*u,g=[.003,.021,.018,.014,.004][v],z=i*w,A=.55+f*w,k=p(y)+Math.abs(i)*.05*y;o.push(z-f*g,A+i*g,k,z,A,k+g*.52,z+f*g,A-i*g,k-g*.15),a.push(0,y,.5,y,1,y)}for(let v=0;v<d;v++)for(let y=0;y<2;y++){const w=m+v*3+y;s.push(w,w+1,w+4,w,w+4,w+3)}}const h=new ro;return h.setAttribute("position",new n0(o,3)),h.setAttribute("uv",new n0(a,2)),h.setIndex(s),h.computeVertexNormals(),h}function o2(e=2.6,t=34){const o=[],a=[],s=[],r=c=>new j(0,e*(.42*Math.sin(c*Math.PI*.62)-.3*c*c),-c*e),n=c=>r(Math.min(1,c+.01)).sub(r(Math.max(0,c-.01))).normalize();{const i=o.length/3;for(let f=0;f<=14;f++){const u=f/14,m=r(u),p=.035*(1-u*.8);o.push(m.x-p,m.y+.01,m.z,m.x+p,m.y+.01,m.z),a.push(.45,u,.55,u)}for(let f=0;f<14;f++){const u=i+f*2;s.push(u,u+1,u+3,u,u+3,u+2)}}const h=new j(0,1,0);for(let c=0;c<t;c++){const i=.1+c/t*.88,f=r(i),u=n(i);for(const m of[-1,1]){const p=(.7*Math.sin(Math.min(1,i*1.05+.08)*Math.PI)+.14)*(.9+.2*((c*7+(m>0?3:0))%5)/5),d=new j(m*.78,.3-i*.35,0).addScaledVector(u,.5).normalize(),v=o.length/3,y=3;for(let w=0;w<=y;w++){const g=w/y,z=f.clone().addScaledVector(d,p*g).addScaledVector(h,-.22*p*g*g),A=.042*(1-g*.75);o.push(z.x-u.x*A,z.y-u.y*A,z.z-u.z*A,z.x+u.x*A,z.y+u.y*A+.004,z.z+u.z*A),a.push(0,g,1,g)}for(let w=0;w<y;w++){const g=v+w*2;s.push(g,g+1,g+3,g,g+3,g+2)}}}const l=new ro;return l.setAttribute("position",new n0(o,3)),l.setAttribute("uv",new n0(a,2)),l.setIndex(s),l.computeVertexNormals(),l}const ts=new A0,bs=new $o,ys=new br,Us=new j,os=new j;function Qe(e,t,o,a,s,r,n,h,l){ys.set(s,r,n,"YXZ"),bs.setFromEuler(ys),Us.set(t,o,a),os.set(h,h,h),ts.compose(Us,bs,os),e.add(ts,l)}function bt(e,t=0){return t===1?new Ye(x(e,.04,.075),x(e,.12,.2),x(e,.03,.055)):t===2?new Ye(x(e,.09,.15),x(e,.18,.27),x(e,.045,.08)):new Ye(x(e,.05,.11),x(e,.15,.27),x(e,.03,.065))}function zo(e){return new Ye(x(e,.55,.78),x(e,.015,.05),x(e,.2,.36))}function s2(e,t,o,a,s=[]){const r=new O0;r.name="foliage";const n=We(20261212),h=new J0(rn(),e.leaves),l=new J0(rn(.55),e.leaves),c=new J0(rn(.7),e.leaves),i=new J0(Jn(3),e.bracts),f=new J0(Jn(5),e.bracts,!1),u=new J0(t2(),e.fronds),m=new J0(o2(),e.fronds),p=new J0(Kn(.16),e.fronds),d=new J0(Kn(.05,.2),e.leaves,!1),v=[],y=[],w=new J0(Jn(3),e.bracts,!1),g=new J0(rn(.5),e.bark,!1),z=new J0(Kn(.035,.15),e.leaves,!0),A=We(4242),k=new yt,P=[],b=[],E=[],q=[],B=[],H=[],L=Math.max(.3,o),G=(M,S,I,D,T,R,C,_,Z=P)=>{const V=Math.hypot(D-M,T-S,R-I),te=new D0(_,C,V,7,1,!0);te.translate(0,V/2,0);const xe=new j(D-M,T-S,R-I).normalize();te.applyQuaternion(new $o().setFromUnitVectors(new j(0,1,0),xe)),te.translate(M,S,I),Z.push(te)},ie=(M,S)=>.055*Math.sin(18*M.x+13*M.y+22*M.z+S),ve=(M,S,I,D,T)=>{const R=new so(D,D>.3?2:1),C=R.getAttribute("position");for(let _=0;_<C.count;_++){const Z=new j().fromBufferAttribute(C,_),V=1+ie(Z,M);C.setXYZ(_,Z.x*V,Z.y*V*T,Z.z*V)}R.translate(M,S,I),v.push(R)},me=(M,S,I,D,T,R,C=h,_=.09,Z,V=n)=>{ve(M,S,I,D*.94,.85);const te=Math.round(T*L);for(let xe=0;xe<te;xe++){const le=V()*2-1,ee=V()*Math.PI*2,U=D*(.79+.14*Math.cbrt(V())),J=Math.sqrt(1-le*le)*Math.cos(ee),ae=Math.sqrt(1-le*le)*Math.sin(ee),Q=M+J*U,K=S+le*U*.85,re=I+ae*U;if(!(K<.02))if(Z&&V()<Z.frac)Qe(Z.sc,Q,K,re,V()*6,V()*6,V()*6,Z.size*x(V,.7,1.3),Z.col());else{const ue=Math.atan2(J,ae);Qe(C,Q,K,re,Math.acos(Math.max(-1,Math.min(1,le)))+x(V,-.5,.5),ue+x(V,-.6,.6),x(V,-.6,.6),_*x(V,.75,1.25),bt(V,R))}}};for(const M of s){const S=M.hall?lo([h.mats,h.cols,v]):void 0;me(M.x,M.y,M.z,M.r,Math.round(M.n*1.6),1,h,.092,M.flower==="red"?{col:()=>new Ye(.72,x(n,.01,.05),.03),frac:.14,sc:f,size:.032}:void 0),S==null||S()}const F=We(2520),O=(M,S,I,D,T,R,C,_)=>{const Z=Le+(D+I)/2,[V,te]=$(Fe,M,S),xe=Le+I+.04;G(V,Le+(M===8.25?.43:.28),te,V,xe,te,.029,.019);for(const Q of[-1,1]){const[K,re]=$(Fe,M+T*Q*.45,S+R*Q*.4);G(V,xe,te,K,Z,re,.017,.007)}const le=new so(1,4),ee=le.getAttribute("position"),U=Q=>Math.sign(Q)*Math.pow(Math.abs(Q),M===8.25?.72:.51);for(let Q=0;Q<ee.count;Q++){const K=ee.getX(Q),re=ee.getY(Q),ue=ee.getZ(Q),_e=Math.sin(K*7+re*6+ue*5+M*S),ze=M===8.25?1+.095*_e+.075*Math.cos(10*ue-5*K+S)+.08*re:1+.047*_e,[Ee,he]=$(Fe,M+U(K)*T*ze,S+C*re+U(ue)*R*ze*(.94+.1*re));ee.setXYZ(Q,Ee,Z+(U(re)*ze+C*ue*2)*(D-I)/2,he)}le.computeVertexNormals(),v.push(le);const J=new j,ae=new j;for(let Q=0;Q<_*L;Q++){const K=Math.floor(F()*ee.count/3)*3;J.fromBufferAttribute(ee,K).lerp(ae.fromBufferAttribute(ee,K+1),F()),J.lerp(ae.fromBufferAttribute(ee,K+2),F()**2);const re=Math.atan2(J.x-V,J.z-te)+x(F,-.85,.85),ue=Math.PI/2-(J.y-Z)*1.8+x(F,-.7,.7),_e=Pt.smoothstep((J.y-Z)/(D-I),.11,.46),ze=bt(F,1).multiplyScalar(x(F,.55,1.22)+(J.y-Z)*.45);M===8.25&&ze.multiplyScalar(.57+.23*_e),ze.multiply(new Ye(.71+1.85*_e,.77+1.21*_e,.78+.24*_e)),Qe(h,J.x,J.y,J.z,ue,re,F()*6.28,x(F,.055,Q%9===0?.19:.12),ze)}};O(8.25,-1,.49,1.36,.41,.42,-.065,1450),O(8.25,1,.47,1.16,.42,.47,.087,1450),O(9.55,-.91,.34,1.22,.72,.31,-.02,1300),O(10.08,.92,.35,1.37,.73,.37,.02,1550),O(11.15,-.93,.35,1.36,.73,.3,.015,1300),O(11.55,.94,.35,1.48,.68,.36,-.03,1500);const oe=We(2202),[ne,je]=$(Fe,9.66,-.94),Je=Le+1.99,[vt,_t]=$(Fe,9.636,-.93);G(vt,Le+.28,_t,ne,Je,je,.055,.034);const Ut=new Ma(1,1,1,9),a0=Ut.getAttribute("position");for(let M=0;M<a0.count;M++){const S=Math.floor(M/2)/9;a0.setXYZ(M,a0.getX(M)*.043*(1-S**3),.26*S-1.06*S*S,.45*(1-(1-S)**2))}Ut.computeVertexNormals();const e0=new J0(Ut,e.fronds),jt=We(2519);for(let M=0;M<86;M++){const S=M%5===0,I=S?x(jt,-1.65,-1.16):x(jt,-.41,.18),D=M*2.4,T=x(jt,-.42,.42),R=S?x(jt,.39,.69):x(jt,.7,1.14),_=-(Fe.cx*Math.sin(D)+Fe.cz*Math.cos(D))*(.45*Math.cos(I)-.8*Math.sin(I)),Z=(c0.hw-.97)/Math.max(.01,_);Qe(e0,ne,Je,je,I,D,T,Math.min(R,Z),bt(jt,2).multiplyScalar(x(jt,.32,1.02)))}for(let M=0;M<290;M++)oe();for(const M of[-1,1]){const[S,I]=$(Fe,M<0?11.15:11.55,M*.94),D=Le+2.44;G(S,Le+.25,I,S,D,I,.046,.025);for(let T=0;T<8;T++){const R=T===0,C=x(oe,10,12.8),_=M*x(oe,.23,1),Z=x(oe,3.24,3.61),[V,te]=R?$(Fe,M<0?10.48:11.06,M<0?-.17:.09):$(Fe,C,_),xe=R?M<0?3.5:3.38:Z;G(S,D,I,V,xe,te,.021,.006),me(V,xe,te,x(oe,.24,.43),240,2,h,.12,{col:()=>zo(oe),frac:.027,sc:i,size:.054},oe)}}const $t=We(2521);for(const M of[-1,1]){const[S,I]=$(Fe,M<0?11.15:11.55,M*.94),[D,T]=$(Fe,M<0?10.35:10.83,M*.17),R=Le+2.75;G(S,Le+2.44,I,D,R,T,.018,.009);for(let C=0;C<7;C++){const _=.22+.13*C,Z=[S+(D-S)*_,R-.31*(1-_),I+(T-I)*_],V=M<0?10.5:11,[te,xe]=$(Fe,V+x($t,-.32,.32),M*(.64-.79*_+x($t,-.14,.14))),le=x($t,2.82,3.13);G(...Z,te,le,xe,.008,.002);for(let ee=0;ee<56*L;ee++){const U=x($t,.18,1);Qe(h,Z[0]+U*(te-Z[0]),Z[1]+U*(le-Z[1]),Z[2]+U*(xe-Z[2]),x($t,.3,2.95),ee*2.4,$t()*6.28,x($t,.068,.145),bt($t,2).multiplyScalar(x($t,.7,1.65)))}}}for(const M of[-1,1]){const S=k0.a0+(M<0?1.7:1.1),[I,D]=$(Fe,S,M*(k0.path+.14)),T=Le+.49;G(I,Le,D,I,T,D,.032,.019);for(let R=0;R<5;R++){const[C,_]=$(Fe,S+x(oe,-.35,.35),M*x(oe,.5,1.02)),Z=T+x(oe,.08,M<0?.86:.49);G(I,T,D,C,Z,_,.014,.005),me(C,Z,_,x(oe,.18,.32),118,2,h,.115,void 0,oe)}}const Jt=We(3164),{from:y0,to:w0}=C0.lane,Ft=Kt(w0,[w0[0]-y0[0],w0[1]-y0[1]]),Ve=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],Dt=[];for(const[M,[S,I,D,T]]of Ve.entries()){const[R,C]=$(Ft,-S,I),_=D+x(Jt,-.04,.04);G(R,0,C,R,_,C,.078,.055);const Z=M===1||M===3;if(Z){Dt.push(new j(R,_,C));const V=new xr(.055,7,-Math.PI/2);P.push(V.rotateX(-Math.PI/2).translate(R,_,C))}for(let V=0;V<19;V++){const te=(V<6?.15:.66)+Jt()*.61,xe=T*x(Jt,.64,1.04),le=bt(Jt,2);Z&&le.multiplyScalar(V<6?.71:.52),Qe(u,R,_,C,-te,2.4*V+M,.19*Math.sin(3*M+V),xe,le)}}const Wt=We(28002967);for(const{x:M,y:S,z:I}of Dt){const D=Wt()*Math.PI*2;for(let T=0;T<24;T++){const R=T/23,C=1.07+1.43*R+x(Wt,-.18,.18),_=D+2.4*T+x(Wt,-.24,.24),Z=x(Wt,-.5,.5),V=x(Wt,.33,.435),te=bt(Wt,2).multiplyScalar(x(Wt,.37,.65));te.r*=1+.37*R,Qe(u,M,S,I,-C,_,Z,V,te)}}for(const M of[-1,1])for(const S of[1.3,2.2,4.7,5.6,6.5,7.4]){const[I,D]=$(S0,S,M*.97);for(const T of[-.23,0,.23])for(let R=0;R<32;R++)Qe(p,I+T*S0.ax,.313,D+T*S0.az,-x(Jt,.18,1.35),2.4*R,0,x(Jt,.25,.49),bt(Jt,2).multiplyScalar(R%4?1:2.4))}const P0=Ra.trees[0],[pt,Xt]=P0.point,p0=lo([h.mats,h.cols,v]);me(pt,1.65,Xt,.65,820,1,h,.08),p0(),B.push({x:pt,z:Xt,r:.14});const f0=(M=!1)=>lo([...[h,l,c,i,f,u,m,p,d,w,g,z].flatMap(S=>[S.mats,S.cols]),...M?[]:[B,H],v,y,P,E,q,k.idx]),Tt=Kt(m0.origin,m0.along),Ct=t.beds;let W=!1,X=!1;for(let M=0;M<Ct.length;M++){const S=Ct[M];if(S.width<.3)continue;const[I,D]=ot(M0,S.x,S.z),T=I>.7&&I<2.2&&D<0&&D>-1.55,[R,C]=ot(Fe,S.x,S.z),_=S.lane==="elena-north"&&Math.abs(R+2.86)<.12&&Math.abs(C)<2.42,[Z,V]=ot(Tt,S.x,S.z),te=S.lane==="cervantes"&&Math.abs(Z-.72)<.1&&Math.abs(V+.6)<.1,xe=S.lane==="cervantes"&&Math.abs(Z+1.08)<.1&&Math.abs(V+.6)<.1,le=Math.abs(D+1.643)<.04,ee=S.lane==="cervantes"&&Math.abs(I-1.44)<.04&&(le||Math.abs(D+2.243)<.04),[U,J]=ot(mt,S.x,S.z),ae=S.lane==="cervantes"&&U>-6.71&&U<-4.59&&Math.abs(J-1.397)<.01;ae&&(W=!0);const Q=S.lane==="cervantes"&&U>-7.31&&U<-3.98&&Math.abs(J+1.403)<.01;Q&&(X=!0);const K=ae||Q?lo([v,h.mats,h.cols,c.mats,c.cols,f.mats,f.cols,p.mats,p.cols]):ee?lo([v,h.mats,h.cols,f.mats,f.cols]):te||xe?lo([v,y,h.mats,h.cols,f.mats,f.cols]):_?f0(!0):S.lane==="cervantes"&&(T||oa(S.x,S.z))?f0():void 0,ue=S.lane==="cervantes"&&Math.abs(V+.6)<.1&&Z>-1.8&&Z<-1.4?lo([v,y,h.mats,h.cols,f.mats,f.cols]):void 0,_e=Ct[M-1];_e&&_e.lane===S.lane&&Math.hypot(_e.x-S.x,_e.z-S.z)<.9;const ze=Math.floor(S.s/6.5)+(S.nx>0?100:0),Ee=We(ze*7919+S.lane.length*31)(),he=S.width;{const ce=Math.min(.42,he*.55),Pe=[new Ye(.85,.8,.72),new Ye(.75,.22,.42),new Ye(.45,.3,.75),new Ye(.9,.55,.08)][Math.floor(We(ze*31+7)()*4)];he>.8&&M%3===1&&me(S.x,.45,S.z,Math.min(.5,he*.4),180,0,h,.08),me(S.x,.18,S.z,ce,150,0,h,.07,{col:()=>Pe.clone().multiplyScalar(x(n,.8,1.1)),frac:.16,sc:f,size:.026})}{const ce=S.lane==="garden"?Le:0,Pe=-S.nz,$e=S.nx;if(M%2===0&&he>.35){const ct=new dn(1,12,6,0,Math.PI*2,0,Math.PI/2);ct.scale(Math.min(.6,he*.6),.2+.06*A(),.45),ct.rotateY(Math.atan2(S.nx,S.nz)),ct.translate(S.x,ce+.08,S.z),y.push(ct);const Oe=We(M*977+ze)();if(Oe<.5){const gt=Math.min(.62,he*.5)*x(A,.85,1.15);if(me(S.x,ce+.14+gt*.75,S.z,gt,560,0,h,.095,A()<.35?{col:()=>new Ye(.9,.86,.8),frac:.06,sc:f,size:.02}:void 0,A),S.lane==="elena-north"&&S.nx<0&&Math.abs(S.s-29.25)<.1){const Ze=We(2461),xt=new j(0,1,0);for(let It=0;It<Math.round(560*Math.sqrt(L));It++){const kt=x(Ze,-.63,1),Gt=Ze()*Math.PI*2,Nt=Math.sqrt(1-kt*kt),Ht=new j(Nt*Math.cos(Gt),kt,Nt*Math.sin(Gt)),Vt=Ht.clone().multiplyScalar(.94*gt);Vt.multiplyScalar(.94+ie(Vt,S.x));const Qt=new j(S.x+Vt.x,ce+.14+gt*.75+.85*Vt.y,S.z+Vt.z);for(let G0=0;G0<4;G0++){const Y0=Gt+2.4*G0,wo=Ht.clone().add(new j(.71*Math.cos(Y0),x(Ze,-.28,.68),.71*Math.sin(Y0))).normalize();bs.setFromUnitVectors(xt,wo).multiply(new $o().setFromAxisAngle(xt,Ze()*Math.PI)),os.setScalar(x(Ze,.082,.132)),l.add(ts.compose(Qt,bs,os),bt(Ze,1).multiplyScalar(x(Ze,.72,1.62)))}}}}else if(Oe<.72){const gt=Oe>.56,Ze=Math.round(120*L);for(let xt=0;xt<Ze;xt++){const It=A()*Math.PI*2,kt=Math.sqrt(A())*Math.min(.32,he*.4),Gt=S.x+Math.cos(It)*kt,Nt=S.z+Math.sin(It)*kt,Ht=x(A,.5,.9)*(1-kt*.8),Vt=new Ye(x(A,.12,.2),x(A,.2,.28),x(A,.12,.18));Qe(z,Gt,ce+.1,Nt,x(A,-.35,.35)+(kt>.2?.2:0),A()*6.3,x(A,-.3,.3),Ht,Vt),gt&&A()<.45&&Qe(f,Gt+x(A,-.03,.03),ce+.1+Ht*.95,Nt+x(A,-.03,.03),A()*6,A()*6,A()*6,.022,new Ye(x(A,.32,.42),x(A,.2,.26),x(A,.62,.78)))}}else{for(let Ze=0;Ze<16;Ze++){const xt=Ze/16*Math.PI*2+A()*.3,It=Ze<5?x(A,.15,.4):x(A,.6,1.15),kt=new Ye(x(A,.17,.22),x(A,.26,.32),x(A,.22,.27));Qe(p,S.x,ce+.16,S.z,-It,xt,0,x(A,.75,1),kt)}B.push({x:S.x,z:S.z,r:.3})}}const Xe=Math.round(x(A,2,6)*L);for(let ct=0;ct<Xe;ct++){const Oe=he/2+.16+Math.pow(A(),2)*.4,gt=x(A,-.35,.35),Ze=S.x-S.nx*Oe+Pe*gt,xt=S.z-S.nz*Oe+$e*gt;A()<.7?Qe(w,Ze,ce+.004,xt,-Math.PI/2+x(A,-.2,.2),A()*6.3,0,x(A,.025,.04),zo(A)):Qe(g,Ze,ce+.006,xt,-Math.PI/2+x(A,-.25,.25),A()*6.3,0,x(A,.05,.08),new Ye(x(A,.45,.6),x(A,.3,.4),x(A,.12,.18)))}}if(Ee<.2){const ce=.75+.35*We(ze*13)(),Pe=new ho(.62,ce,Math.min(he,.95)*.9);Pe.lookAt(new j(S.nx,0,S.nz)),Pe.translate(S.x,ce/2,S.z),v.push(Pe);const $e=340;for(let Xe=0;Xe<$e*L;Xe++){const ct=n(),Oe=x(n,-.3,.3),gt=Math.min(he,.95)*.45,Ze=ct<.35?x(n,-gt,gt):(ct<.7?-1:1)*(gt-.002),xt=S.x-S.nz*Oe+S.nx*Ze,It=S.z+S.nx*Oe+S.nz*Ze,kt=ct<.35?ce-.002:x(n,.05,ce);Qe(l,xt,kt,It,x(n,-1.5,1.5),n()*6.3,x(n,-1,1),.065*x(n,.8,1.2),bt(n,1))}}else if(Ee<.62){if(M%2===0){const ce=Math.min(.55,he*.55),Pe=Ee<.52;me(S.x,ce*.95,S.z,ce,160,0,h,.07,Pe?{col:()=>new Ye(x(n,.3,.4),x(n,.45,.55),x(n,.75,.9)),frac:.22,sc:f,size:.018}:{col:()=>new Ye(.75,x(n,.02,.06),.04),frac:.08,sc:f,size:.025})}}else if(Ee<.8){if(M%2===0){const ce=Math.round(16*L);for(let Pe=0;Pe<ce;Pe++){const $e=n()*Math.PI*2,Xe=x(n,.3,1.1);Qe(c,S.x+x(n,-.2,.2),x(n,.05,.3),S.z+x(n,-.2,.2),-Xe,$e,0,x(n,.22,.38),bt(n,0))}}}else if(Ee<.88&&M%6===0&&he>.6){for(let ce=0;ce<3;ce++){const Pe=ce/3*Math.PI*2+n(),$e=x(n,.38,.5);me(S.x+Math.cos(Pe)*.22,$e*.95+x(n,0,.25),S.z+Math.sin(Pe)*.22,$e,200,0,h,.075,{col:()=>new Ye(.9,.86,.78),frac:.05,sc:f,size:.02})}B.push({x:S.x,z:S.z,r:.35})}else me(S.x,.18,S.z,.3,90,0,h,.07);if(ue){ue();const ce=We(25392463),Pe=We(24632539),$e=(kt,Gt,Nt)=>{const[Ht,Vt]=$(Tt,kt,Gt);return new j(Ht,Nt,Vt)},Xe=new ho(2,2,2,12,9,6).toNonIndexed(),ct=Xe.getAttribute("position"),Oe=new j,gt=new j;for(let kt=0;kt<ct.count;kt++){Oe.fromBufferAttribute(ct,kt),gt.copy(Oe).clampScalar(-.73,.73),Oe.sub(gt).setLength(.27).add(gt);const{x:Gt,y:Nt,z:Ht}=Oe,Qt=.356+(1.125-.071*Gt+.029*Math.sin(6*Gt+2*Ht)+.015*Math.sin(13*Gt-4*Ht)-.356)*(.5+.5*Nt),G0=Pt.smoothstep(Qt,.51,.67),Y0=-.872+.153*Ht+G0*(.061*Ht-.055+.013*Math.sin(8*Gt+5*Nt)),wo=$e(-2.074+.49*Gt+.008*Math.sin(5*Nt+3*Ht),Y0,Qt);ct.setXYZ(kt,wo.x,wo.y,wo.z)}Xe.computeVertexNormals(),v.push(Xe);const Ze=new xo,xt=new j,It=new j;for(let kt=0;kt<ct.count;kt+=3){Ze.setFromAttributeAndIndices(ct,kt,kt+1,kt+2).getNormal(xt);const Nt=-(xt.x*Tt.cx+xt.z*Tt.cz)<-.65?530:2450,Ht=Math.floor(Ze.getArea()*Nt*Math.sqrt(L)+ce());for(let Vt=0;Vt<Ht;Vt++){if(It.lerpVectors(Ze.a,Ze.b,ce()).lerp(Ze.c,1-Math.sqrt(ce())),It.y<.54)continue;const Qt=bt(ce,1).multiplyScalar(x(ce,.78,1.52)+.43*xt.y);Qt.r*=1.45,Qt.b*=.78;const G0=x(ce,.038,.067)*Pt.smoothstep(It.y,.53,.613);Qe(l,It.x,It.y,It.z,x(ce,.25,2.7),ce()*6.28,ce()*6.28,G0,Qt)}}for(const kt of[-1.76,-1.974,-2.21,-2.406]){const Gt=$e(kt,-.473,.369),Nt=$e(kt-.03,-.527,.908);G(Gt.x,Gt.y,Gt.z,Nt.x,Nt.y,Nt.z,.014,.008);for(let Ht=0;Ht<5;Ht++){const Vt=$e(kt+x(Pe,-.114,.106),x(Pe,-.639,-.412),x(Pe,1.102,1.316));G(Nt.x,Nt.y,Nt.z,Vt.x,Vt.y,Vt.z,.006,.002);for(let Qt=0;Qt<40*L;Qt++)It.lerpVectors(Nt,Vt,Math.sqrt(Pe())),Qe(h,It.x,It.y,It.z,x(Pe,.18,2.4),Qt*2.4,Pe()*6.28,x(Pe,.045,.083),bt(Pe,2).multiplyScalar(x(Pe,.73,1.37)));if(Ht%2===0)for(let Qt=0;Qt<5;Qt++)It.lerpVectors(Nt,Vt,x(Pe,.91,1)),Qe(f,It.x,It.y,It.z,Pe()*3,Qt*2.4,Pe()*6.28,x(Pe,.016,.026),new Ye(.39,.51,.92))}}}if(K==null||K(),ee){const ce=We(le?22652539:25392265),Pe=new so(1,3),$e=Pe.getAttribute("position"),Xe=Gt=>Math.sign(Gt)*Math.pow(Math.abs(Gt),.69);for(let Gt=0;Gt<$e.count;Gt++){const Nt=Xe($e.getX(Gt)),Ht=Xe($e.getY(Gt)),Vt=Xe($e.getZ(Gt)),Qt=.013*Math.sin(10*Vt+4*Nt)+.009*Math.cos(9*Nt-3*Vt),G0=(le?.248-.094*Vt:.435-.047*Vt)+Qt,Y0=le?-.122+Vt*.198:Vt*.368,wo=le?-.012:.096,[O1,Y1]=$(M0,I+Nt*((le?.327:.389)+Qt),D+Y0);$e.setXYZ(Gt,O1,wo+(.5+.5*Ht)*(G0-wo),Y1)}Pe.computeVertexNormals(),v.push(Pe);const ct=new xo,Oe=new j,gt=new j,Ze=new j,xt=new j,It=new j,kt=new A0;for(let Gt=0;Gt<$e.count;Gt+=3){ct.setFromAttributeAndIndices($e,Gt,Gt+1,Gt+2).getNormal(Oe);const Nt=-Oe.x*M0.ax-Oe.z*M0.az,Ht=Math.floor(2350*Math.sqrt(L)*ct.getArea()*Math.max(.12,Nt,.88*Oe.y)+ce());for(let Vt=0;Vt<Ht;Vt++){if(gt.lerpVectors(ct.a,ct.b,ce()).lerp(ct.c,1-Math.sqrt(ce())),gt.y<(le?.124:.185))continue;Ze.set(0,1,0),Math.abs(Oe.y)>.94&&Ze.set(1,0,0),Ze.cross(Oe).normalize().applyAxisAngle(Oe,ce()*6.28).addScaledVector(Oe,x(ce,.31,1.03)).normalize(),xt.crossVectors(Ze,Oe).normalize().applyAxisAngle(Ze,x(ce,-.68,.68)),kt.makeBasis(xt,Ze,It.crossVectors(xt,Ze));const Qt=bt(ce,2).multiplyScalar(x(ce,1.05,1.93)+.55*Math.max(0,Oe.y));Qt.r*=1.38,Qt.b*=.71;const[,G0]=ot(M0,gt.x,gt.z),Y0=Math.min(x(ce,.048,.076),.82*(-1.53-G0));l.add(kt.scale(It.set(1.18*Y0,Y0,Y0)).setPosition(gt),Qt)}}}}if(W){const M=We(24632539),S=new ho(2,2,2,22,8,6).toNonIndexed(),I=S.getAttribute("position"),D=new j,T=new j;for(let V=0;V<I.count;V++){D.fromBufferAttribute(I,V),T.copy(D).clampScalar(-.73,.73),D.sub(T).setLength(.27).add(T);const{x:te,y:xe,z:le}=D,U=.36+(1.22-.032*te+.047*Math.sin(6*te+1.8*le)+.026*Math.sin(14*te-3*le)-.36)*(.5+.5*xe),J=Pt.smoothstep(U,.515,.695),ae=1.172+.202*le+J*(.043*le-.036+.018*Math.sin(9*te+4*xe)),[Q,K]=$(mt,-5.55+1.285*te,ae);I.setXYZ(V,Q,U,K)}S.computeVertexNormals(),v.push(S);const R=new xo,C=new j;for(let V=0;V<I.count;V+=3){R.setFromAttributeAndIndices(I,V,V+1,V+2).getNormal(C);const xe=-C.x*mt.cx-C.z*mt.cz<-.6?320:1900,le=Math.floor(xe*R.getArea()*Math.sqrt(L)+M());for(let ee=0;ee<le;ee++){if(D.lerpVectors(R.a,R.b,M()).lerp(R.c,1-Math.sqrt(M())),D.y<.528)continue;const U=bt(M,2).multiplyScalar(x(M,.63,1.31)+.26*C.y);U.b*=.76;const J=x(M,.042,.074)*Pt.smoothstep(D.y,.52,.61);Qe(l,D.x,D.y,D.z,x(M,.24,2.58),M()*6.28,M()*6.28,J,U)}}const _=We(28002463),Z=We(24552463);for(const V of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[te,xe]=$(mt,V,1.56),[le,ee]=$(mt,V+.026,1.48);G(te,.364,xe,le,1.018,ee,.016,.009);for(let U=0;U<5;U++){const[J,ae]=$(mt,V+x(_,-.145,.114),x(_,1.34,1.56)),Q=x(_,1.23,1.446);G(le,1.018,ee,J,Q,ae,.006,.002);for(let K=0;K<Math.round(31*L);K++){const re=Math.sqrt(Z());Qe(h,le+re*(J-le),1.018+re*(Q-1.018),ee+re*(ae-ee),x(Z,.2,2.41),K*2.4,Z()*6,x(Z,.041,.079),bt(Z,2))}if(U===1||U===4)for(let K=0;K<4;K++)Qe(f,J,Q,ae,_()*6,K*2.4,_()*6,x(_,.014,.024),new Ye(.37,.49,.85))}}}if(X){const M=We(24642265),S=We(25392464),I=new ho(2,2,2,30,7,6).toNonIndexed(),D=I.getAttribute("position"),T=new j,R=new j,C=U=>.438+.43*Math.exp(-(((U+6.07)/.684)**2))+.391*Math.exp(-(((U+4.61)/.505)**2))+.078*Math.sin(5*U-1.58);for(let U=0;U<D.count;U++){T.fromBufferAttribute(D,U),R.copy(T).clampScalar(-.62,.62),T.sub(R).setLength(.38).add(R);const{x:J,y:ae,z:Q}=T,K=-5.635+1.96*J,re=C(K)+.041*Math.sin(8*K+3*Q)+.019*Math.cos(13*K-7*Q),ue=-.013+(.5+.5*ae)*(re+.013),_e=-1.363+.294*Q+.048*Math.sin(4*K+ae)+.023*Math.sin(10*K+4*ae)-.04*ae*ae,[ze,Ee]=$(mt,K,_e);D.setXYZ(U,ze,ue,Ee)}I.computeVertexNormals(),v.push(I);const _=new xo,Z=new j,V=new j,te=new j,xe=new j,le=new A0;for(let U=0;U<D.count;U+=3){_.setFromAttributeAndIndices(D,U,U+1,U+2).getNormal(Z);const J=Z.x*mt.cx+Z.z*mt.cz,ae=1730*Math.max(.125,J,.86*Z.y),Q=Math.floor(_.getArea()*ae*Math.sqrt(L)+S());for(let K=0;K<Q;K++){if(T.lerpVectors(_.a,_.b,S()).lerp(_.c,1-Math.sqrt(S())),T.y<.128)continue;V.set(0,1,0),Math.abs(Z.y)>.94&&V.set(1,0,0),V.cross(Z).normalize().applyAxisAngle(Z,S()*6.28).addScaledVector(Z,x(S,.29,1.19)).normalize(),te.crossVectors(V,Z).normalize().applyAxisAngle(V,x(S,-.68,.68)),le.makeBasis(te,V,xe.crossVectors(te,V));const re=x(S,.056,.092),ue=bt(S,2).multiplyScalar(x(S,.85,1.57)+.43*Z.y);ue.b*=.81,l.add(le.scale(xe.set(1.18*re,re,re)).setPosition(T),ue)}}const ee=We(22652464);for(const U of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[J,ae]=$(mt,U,-1.402),[Q,K]=$(mt,U+.023,-1.264),re=.67*C(U);G(J,-.012,ae,Q,re,K,.014,.008);for(let ue=0;ue<5;ue++){const _e=U+x(M,-.17,.16),[ze,Ee]=$(mt,_e,x(M,-1.325,-1.018)),he=C(_e)+x(M,.02,.168);G(Q,re,K,ze,he,Ee,.006,.002);for(let ce=0;ce<Math.round(24*L);ce++){const Pe=Math.sqrt(ee());Qe(h,Q+Pe*(ze-Q),re+Pe*(he-re),K+Pe*(Ee-K),x(ee,.18,2.24),ce*2.4,ee()*6,x(ee,.046,.085),bt(ee,2).multiplyScalar(x(ee,.91,1.57)))}if(ue===1||ue===4)for(let ce=0;ce<5;ce++)Qe(f,ze,he,Ee,M()*6,ce*2.4,M()*6,x(M,.014,.025),new Ye(.75,x(M,.059,.153),.034))}}}const se=(M,S=b)=>{const I=new Os(M.map(([te,xe,le])=>{const[ee,U]=$(Fe,te,xe);return new j(ee,le,U)})),D=I.getLength(),T=M.length*3,R=10,C=new Bs(I,T,1,R),_=C.getAttribute("position"),Z=C.getAttribute("normal"),V=new j;for(let te=0;te<=T;te++){const xe=te/T;I.getPointAt(xe,V);const le=I.getUtoTmapping(xe,xe*D)*(M.length-1),ee=Math.min(M.length-2,Math.floor(le)),U=Pt.lerp(M[ee][3],M[ee+1][3],le-ee);for(let J=0;J<=R;J++){const ae=te*(R+1)+J,Q=U*(1+.075*Math.sin(6*Math.PI*J/R+3*xe));_.setXYZ(ae,V.x+Q*Z.getX(ae),V.y+Q*Z.getY(ae),V.z+Q*Z.getZ(ae))}}return S.push(C),I},fe=[],ye=M=>se(M.map(([S,I,D,T])=>{const[R,C]=ot(Fe,pt+S,Xt+I);return[R,C,D,T]}),fe);ye([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const de=[],we=(M,S,I,D)=>{const T=new so(1,1),R=T.getAttribute("position");for(let C=0;C<R.count;C++){const _=R.getX(C),Z=R.getZ(C),V=R.getY(C),te=D*(1+.08*Math.sin(5*_+3*Z+12*M)+.06*Math.cos(6*Z-4*V));R.setXYZ(C,pt+M+_*te,I+V*te*1.25,Xt+S+Z*te)}de.push(T),v.push(T)};we(.013,.014,1.83,.175);const Me=We(23422540);for(let M=0;M<7;M++){const S=M*2.4,I=Math.sin(S),D=Math.cos(S);M<3&&ye([[0,.006,.228,.028],[I*.075,D*.075,.119,.026],[I*.125,D*.125,.067,.009]]);const T=x(Me,1.42,1.68);ye([[.014,.01,1.01+M*.018,.033],[I*.148,D*.148,1.18+M*.024,.021],[I*.32,D*.32,T,.008]]),we(I*.302,D*.302,T+.106,.127+.01*Math.cos(3*S))}const Se=new so(1,5).getAttribute("position");for(let M=0;M<Se.count;M++){const S=Se.getX(M),I=Se.getY(M),D=Se.getZ(M),T=.475+.024*Math.sin(10*S+4*D)+.017*Math.cos(13*D-7*I)+.03*I;Se.setXYZ(M,pt+S*T,1.71+I*T*.91,Xt+D*T)}const Ae=new xo,qe=new j,N=new j,Y=Math.min(1,Math.sqrt(.5/L)),ge=new j,De=new j;for(let M=0;M<Math.round(650*L);M++){const S=3*Math.floor(Me()*Se.count/3);ge.fromBufferAttribute(Se,S).lerp(De.fromBufferAttribute(Se,S+1),Me()),ge.lerp(De.fromBufferAttribute(Se,S+2),1-Math.sqrt(Me()));const I=Math.atan2(ge.x-pt,ge.z-Xt),D=Math.acos(Pt.clamp((ge.y-1.71)/.48,-1,1)),T=ge.clone().add(new j(ge.x-pt,ge.y-1.71,ge.z-Xt).normalize().multiplyScalar(x(Me,.044,.103)));let R=1/0;for(const C of de){const _=C.getAttribute("position");for(let Z=0;Z<_.count;Z+=3){Ae.setFromAttributeAndIndices(_,Z,Z+1,Z+2).closestPointToPoint(T,qe);const V=qe.distanceToSquared(T);V<R&&(R=V,N.copy(qe))}}T.sub(N).clampLength(0,.142).add(N),G(N.x,N.y,N.z,T.x,T.y,T.z,.0035,.0016,fe);for(let C=0;C<4;C++){De.lerpVectors(N,T,(C+1)/4);const _=bt(Me,2).multiplyScalar(x(Me,.61,1.44));_.r*=1.38,Qe(h,De.x,De.y,De.z,D*.4+x(Me,-1.02,1.02),I+x(Me,-1.1,1.1),Me()*6.28,x(Me,.056,.091)*Y,_)}}const pe=We(2538);for(let M=0;M<22;M++){const S=2.45-M*.228,[I,D]=$(Fe,-2.49+.01*S,S),T=x(pe,.275,.33);G(I,0,D,I,T,D,.022,.012,b),me(I,T,D,.166,91,1,l,.061,void 0,pe);const[R,C]=$(Fe,-3.18+.01*S,S);G(R,0,C,R,.145,C,.014,.007,b),me(R,x(pe,.135,.235),C,.17,48,1,h,.081,void 0,pe)}const Ge=We(22032),[tt,dt]=$(Fe,-2.96,.36);for(let M=0;M<8;M++){const S=x(Ge,-3.05,-2.82),I=.045+M*.084,[D,T]=$(Fe,S,I),R=x(Ge,.68,.85)-.28*Math.abs(I-.38);G(tt,0,dt,D,R,T,.017,.006,b);for(let C=0;C<3;C++){const _=.33+C*.23,[Z,V]=$(Fe,S+x(Ge,-.055,.078),I+x(Ge,-.045,.045)),te=R*_+.105;G(tt+(D-tt)*_,R*_,dt+(T-dt)*_,Z,te,V,.006,.002,b),me(Z,te,V,x(Ge,.112,.156),52,C===2?2:1,h,.084,void 0,pe)}}{((D,T,R,C,_)=>{for(let Z=0;Z<_*L;Z++){const V=A()*T,xe=(A()<.5?-1:1)*(R-.03-Math.pow(A(),3)*.4),le=D.ox+D.ax*V+D.cx*xe,ee=D.oz+D.az*V+D.cz*xe;A()<.62?Qe(w,le,C+.006,ee,-Math.PI/2+x(A,-.45,.45),A()*6.3,x(A,-.3,.3),x(A,.04,.065),zo(A).multiplyScalar(x(A,.85,1.25))):Qe(g,le,C+.012,ee,-Math.PI/2+x(A,-.6,.6),A()*6.3,x(A,-.6,.6),x(A,.07,.11),new Ye(x(A,.42,.58),x(A,.28,.38),x(A,.1,.16)))}})(v0,j0,Yt,At,64);const S=We(60613);((D,T,R,C,_,Z)=>{for(let V=0;V<Z;V++){const te=x(S,T,R),le=(V%2===0?-1:1)*(C-x(S,.28,.8)),ee=Math.round(x(S,7,15));for(let U=0;U<ee;U++){const J=Math.pow(S(),.7)*x(S,.16,.32),ae=S()*Math.PI*2,Q=te+Math.cos(ae)*J*1.6,K=Math.max(-C+.22,Math.min(C-.22,le+Math.sin(ae)*J)),re=D.ox+D.ax*Q+D.cx*K,ue=D.oz+D.az*Q+D.cz*K;if(S()<.72)Qe(w,re,_+.006+U*4e-4,ue,-Math.PI/2+x(S,-.3,.3),S()*6.3,x(S,-.25,.25),x(S,.075,.11),zo(S).multiplyScalar(x(S,1,1.3)));else{const ze=S()<.5?new Ye(x(S,.5,.62),x(S,.33,.42),x(S,.1,.15)):new Ye(x(S,.32,.42),x(S,.2,.26),x(S,.08,.12));Qe(g,re,_+.02,ue,-Math.PI/2+x(S,-.7,.7),S()*6.3,x(S,-.9,.9),x(S,.11,.16),ze)}}}})(v0,1,j0-.3,Yt,At,3)}for(const M of t.climbers){const S=M.q[0]-M.p[0],I=M.q[1]-M.p[1],D=Math.hypot(S,I);if(D<1)continue;const T=S/D,R=I/D,[C,_]=go(...M.p),Z=C>29&&C<29.6&&_<-1.7&&_>-2.1,V=C>8&&C<26.1&&Math.abs(_)<2.3||Z?f0():void 0,[te,xe]=ot(Fe,...M.p),le=Math.hypot(te+3.384,xe-2.459)<.05&&Math.abs(D-17.1)<.05&&Math.abs(M.top-1.95)<.01,[ee,U]=ot(M0,...M.p),J=Math.abs(ee-1.205)<.02&&Math.abs(U+1.261)<.02,ae=Math.max(1,Math.floor(D/3.2));for(let Q=0;Q<ae;Q++){if(n()>.8&&M.base===void 0)continue;const K=(Q+.5)*(D/ae)+(M.base===void 0?x(n,-.6,.6):0),re=M.base===void 0?x(n,1.4,2.6):D,ue=M.p[0]+T*(M.stemAt??K)+M.n[0]*.12,_e=M.p[1]+R*(M.stemAt??K)+M.n[1]*.12;if(a(ue,_e,.05))continue;const ze=le&&Q===0?f0():void 0,Ee=0;G(ue-M.n[0]*.06,Ee,_e-M.n[1]*.06,ue-M.n[0]*.04,M.top*.7,_e-M.n[1]*.04,.045,.028);for(let ce=0;ce<2;ce++){const Pe=x(n,-.5,.5);n(),G(ue-M.n[0]*.04,M.top*.45,_e-M.n[1]*.04,ue+T*Pe-M.n[0]*.03,M.top-x(n,.3,.6),_e+R*Pe-M.n[1]*.03,.018,.01)}const he=Math.round(re*62*L);for(let ce=0;ce<he;ce++){const Pe=x(n,-.5,.5)*re,$e=Math.pow(n(),.7),Xe=M.top+.2-$e*(M.base===void 0?Math.min(2.4,M.top*.85):M.top-M.base)*(.55+.45*Math.cos(Pe*1.4));if(Xe<.25)continue;const ct=.08+x(n,0,.3)*(1-$e*.6)+(Xe>M.top-.25?x(n,-.35,.05):0),Oe=x(n,.14,.26),gt=n(),Ze=Math.round(x(n,14,26)),xt=zo(n);gt<.25&&xt.setRGB(x(n,.42,.55),x(n,.01,.03),x(n,.08,.14));for(let It=0;It<Ze+14;It++){const kt=x(n,-1,1)*Oe,Gt=x(n,-1,.6)*Oe,Nt=x(n,-.4,1)*Oe,Ht=M.p[0]+T*(K+Pe+kt)+M.n[0]*(ct+Nt),Vt=Xe+Gt,Qt=M.p[1]+R*(K+Pe+kt)+M.n[1]*(ct+Nt);if(Vt<.15||a(Ht,Qt,-.05)&&Vt<2)continue;const G0=J&&ot(M0,Ht,Qt)[0]<1.99?lo([h.mats,h.cols,i.mats,i.cols]):void 0;if(It<Ze){const Y0=xt.clone().multiplyScalar(x(n,.8,1.15));Qe(i,Ht,Vt,Qt,n()*6,n()*6,n()*6,x(n,.045,.07),Y0)}else Qe(h,Ht,Vt,Qt,n()*6,n()*6,n()*6,x(n,.08,.12),bt(n,1));G0==null||G0()}}for(const ce of[1.2,2,2.8]){if(M.base!==void 0||ce>M.top-.15||ce<Ee+.3)continue;const Pe=M.p[0]+T*K+M.n[0]*.035,$e=M.p[1]+R*K+M.n[1]*.035;k.obox(Pe,$e,T,R,re+.4,.008,ce-.004,ce+.004)}ze==null||ze(),H.push({x:ue,z:_e,kind:"cicada"})}if(le){const Q=We(2203),K=We(22033),re=(ue,_e,ze=!1)=>{const Ee=se(ue.map(([he,ce],Pe)=>{const[$e,Xe]=ot(Fe,M.p[0]+T*he+M.n[0]*.094,M.p[1]+R*he+M.n[1]*.094);return[$e,Xe,ce,_e*.77**Pe]}));for(let he=1;he<ue.length;he++)if(!(ue[he][1]<.9))for(let ce=0;ce<4;ce++){const Pe=Ee.getPoint((he-1+(ce+.85)/4)/(ue.length-1)),$e=(ce%2?-1:1)*x(K,.065,.19),Xe=x(K,.032,.125),ct=Pe.clone().add(new j(T*$e+M.n[0]*Xe,x(K,-.14,.09),R*$e+M.n[1]*Xe));G(Pe.x,Pe.y,Pe.z,ct.x,ct.y,ct.z,.004,.0015,b);for(let Oe=0;Oe<Math.round(17*L);Oe++){const{x:gt,y:Ze,z:xt}=Pe.clone().lerp(ct,Q());ze&&Oe%5===0&&Qe(i,gt,Ze,xt,Q()*6,Q()*6,Q()*6,.063,zo(Q)),Qe(h,gt,Ze,xt,x(Q,.2,2.9),Q()*6.28,Q()*6.28,x(Q,.082,.153),bt(Q,1).multiplyScalar(x(Q,.4,.95)))}}};re([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),re([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),re([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),re([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),re([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),re([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),re([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),re([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),re([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),re([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),re([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}V==null||V()}const ut=(M,S,I,D,T)=>{if(a(M,S,.3))return;const R=We(Math.round(M*1009+S*1709)),C=We(Math.round(S*1777+M*379)),_=new j(M+x(R,-.14,.14),I*.49,S+x(R,-.14,.14));G(M,0,S,_.x,_.y,_.z,.16,.11);const Z=T?6:5;for(let V=0;V<=Z;V++){const te=V*2*Math.PI/Z+x(R,-.25,.25),xe=V===Z?0:D*x(R,.36,.52),le=new j(M+Math.cos(te)*xe,I*(V===Z?.87:x(R,.65,.78)),S+Math.sin(te)*xe);G(_.x,_.y,_.z,le.x,le.y,le.z,.084,.043);for(let ee=0;ee<6;ee++){const U=te+ee*2.4,J=D*x(R,.11,.27),ae=le.clone().add(new j(J*Math.cos(U),D*x(R,-.025,.21),J*Math.sin(U)));G(le.x,le.y,le.z,ae.x,ae.y,ae.z,.034,.012);const Q=D*x(R,.14,.21);ve(ae.x,ae.y,ae.z,Q*.82,.84);for(let K=0;K<18;K++){const re=K*2.4+U,ue=(K+.5)/9-1,_e=Math.sqrt(1-ue*ue),ze=new j(Math.cos(re)*_e,ue*.84,Math.sin(re)*_e).multiplyScalar(Q),Ee=ae.clone().addScaledVector(ze,.53),he=ae.clone().add(ze);G(ae.x,ae.y,ae.z,he.x,he.y,he.z,.011,.004);for(let ce=0;ce<Math.ceil(6+6*L);ce++){const Pe=he.clone().lerp(Ee,C()*.42);Qe(h,Pe.x,Pe.y,Pe.z,x(C,.55,2.25),Math.PI/2-re+x(C,-1.35,1.35),x(C,-.75,.75),x(C,.1,.18),bt(C,ee%3===0?2:0))}}}}B.push({x:M,z:S,r:.3}),H.push({x:M,z:S,kind:"cicada"})},lt=(M,S,I)=>{const D=M+x(n,-.4,.4),T=S+x(n,-.4,.4);G(M,0,S,D,I,T,.26,.2,E),G(D,I-.6,T,D,I+.15,T,.3,.34,E);const R=26;for(let C=0;C<R;C++){const _=C%3===0,Z=_?x(n,.35,.75):x(n,-.45,.1),V=C*2.399+n()*.25;Qe(m,D,I+(_?.12:0),T,Z,V,x(n,-.15,.15),(_?.75:1)*x(n,.9,1.15),bt(n,2))}B.push({x:M,z:S,r:.35})},be=(M,S,I)=>{G(M,0,S,M,I*.3,S,.12,.1);const D=new D0(.06,.5,I-.7,10,6),T=D.getAttribute("position");for(let C=0;C<T.count;C++){const _=T.getY(C)/(I-.7)+.5,Z=Math.sin(Math.min(1,(1-_)*1.25)*Math.PI*.5)*.5+.04,V=Math.atan2(T.getZ(C),T.getX(C)),te=Z*(.9+.15*Math.sin(V*5+_*9));T.setXYZ(C,Math.cos(V)*te,T.getY(C),Math.sin(V)*te)}D.computeVertexNormals(),D.translate(M,.7+(I-.7)/2,S),v.push(D);const R=Math.round(1700*L);for(let C=0;C<R;C++){const _=n(),Z=.6+_*(I-.6),V=.55*Math.sin(Math.min(1,(1-_)*1.25)*Math.PI*.5)*(.85+.25*n())+.05,te=n()*Math.PI*2;Qe(l,M+Math.cos(te)*V,Z,S+Math.sin(te)*V,x(n,-1.2,0),te+Math.PI/2,x(n,-.5,.5),x(n,.13,.18),bt(n,1))}},[Te,Ne]=$(Fe,-2.93,-.24);if(!a(Te,Ne,.3)){const M=We(22031);se([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),se([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);const S=We(22034);for(const I of[-1,1]){const D=I<0?-.88:.36,T=I<0?2.24:2.56;for(let R=0;R<5;R++){const C=x(M,-3.05,-2.42),_=I*(.32+R*.29),Z=x(M,2.71,3.16),V=se([[-2.86,D,T,.033],[(C-2.86)/2,D*.45+_*.55,T+(Z-T)*.37,.021],[C,_,Z,.008]]),[te,xe]=$(Fe,C,_);me(te,Z,xe,x(M,.26,.41),162,1,h,.155,void 0,S);const le=V.getPoint(.64),[ee,U]=$(Fe,C+.115,_+I*.09),J=Math.max(2.45,Z-.28);G(le.x,le.y,le.z,ee,J,U,.014,.003,b),me(ee,J,U,x(M,.124,.195),59,1,h,.14,void 0,S)}}}ut(-149.3,37,4.6,2.6,!0),ut(-147.2,42.8,4.2,2.4,!0),ut(-168.46,11.7,6,3.4,!1),ut(-163,15.9,5.2,3,!1),ut(-175.35,7,4.4,3,!0),ut(-158.37,62.56,4,2.2,!0),ut(-139,47,5,3,!1),ut(-166.5,79.7,4.2,2.4,!0);const Re=f0();lt(-188.4,75.6,9),Re();for(const[M,S,I]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])lt(M,S,I);for(const[M,S,I]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])be(M,S,I);const Ce=(M,S,I)=>{for(let T=0;T<34;T++){const R=T/34,C=.15+R*1.15,_=new Ye(x(n,.1,.14),x(n,.2,.25),x(n,.15,.19));Qe(p,M,.04,S,-C,T*2.399+n()*.2,0,I*(1.05-R*.45)*x(n,.9,1.1),_)}B.push({x:M,z:S,r:.35*I+.2})},Be=(M,S,I=1)=>{for(let D=0;D<12;D++){const T=n()*6.3,R=x(n,.1,.6);G(M,0,S,M+Math.sin(T)*Math.sin(R)*.5*I,Math.cos(R)*.5*I,S+Math.cos(T)*Math.sin(R)*.5*I,.012*I,.01*I),Qe(p,M+Math.sin(T)*Math.sin(R)*.5*I,Math.cos(R)*.5*I,S+Math.cos(T)*Math.sin(R)*.5*I,-R-.2,T,x(n,-.3,.3),x(n,.5,.75)*I,bt(n,0))}for(let D=0;D<4;D++){const T=M+x(n,-.25,.25),R=x(n,.85,1.1)*I,C=S+x(n,-.25,.25);G(M,0,S,T,R,C,.009*I,.005*I),Qe(f,T,R,C,0,n()*6,1.4,.06,new Ye(.8,.28,.03))}B.push({x:M,z:S,r:.4})};lt(-169.9,11.6,5.4),lt(-169.7,28.4,4.3),Be(-178.87,26.5,2.4),Be(-178.15,26.19,2.1),Be(-172.2,28.4),Ce(-178,28.1,.75),Ce(-183.1,12.5,.9),Ce(-169.4,12.2,.7);const He=(M,S,I,D,T,R,C=0,_=0)=>{const Z=Math.hypot(I-M,D-S),V=(I-M)/Z,te=(D-S)/Z,xe=new ho(Z-C,T-.08,R-.1);if(_>0){const ee=xe.getAttribute("position");for(let U=0;U<ee.count;U++)ee.getX(U)<0&&ee.setX(U,ee.getX(U)+_)}xe.rotateY(-Math.atan2(te,V)),xe.translate((M+I-C*V)/2,(T-.08)/2,(S+D-C*te)/2),v.push(xe);const le=Math.round(Z*R*260*L);for(let ee=0;ee<le;ee++){const U=x(n,0,Z-C),J=n();let ae=x(n,-.5,.5)*R,Q=x(n,.05,T);J<.4?Q=T+x(n,-.04,.02):ae=(J<.7?-.5:.5)*R+x(n,-.03,.03);const K=U<_?lo([l.mats,l.cols]):void 0;Qe(l,M+V*U-te*ae,Q,S+te*U+V*ae,x(n,-1.5,1.5),n()*6.3,x(n,-1,1),.07*x(n,.8,1.2),bt(n,1)),K==null||K()}for(let ee=.3;ee<Z-C;ee+=.6)B.push({x:M+V*ee,z:S+te*ee,r:R*.5+.05})};for(const[M,S,I]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const D=M<=.2?f0(!0):void 0,T=M===3.1?4.75-M:0;He(...$(mt,M,1.23),...$(mt,S,1.23),I,.59,0,T);for(let R=M+.28;R<S;R+=.47){const[C,_]=$(mt,R,1.11),Z=R<M+T?f0(!0):void 0;me(C,I-.1,_,.24,95,0,h,.072,{col:()=>new Ye(.36,.45,.84),frac:.24,sc:f,size:.043}),Z==null||Z()}D==null||D()}{const M=We(22862540),S=new ho(2,2,2,27,9,6).toNonIndexed(),I=S.getAttribute("position");for(let ue=0;ue<I.count;ue++){const _e=I.getX(ue),ze=I.getY(ue),Ee=I.getZ(ue),he=Pt.smoothstep(ze,.35,1),ce=1-Pt.smoothstep(_e,-1,-.74),Pe=1.63+1.49*_e+ce*(.093*Ee*Ee+.06*he),$e=Pt.smoothstep(Pe,2.02,3.1),Xe=1.29-.15*ce+.044*Math.sin(Pe*5+Ee)+.024*Math.cos(13*Pe-Ee)-.047*Ee*Ee,ct=Pt.lerp(Xe,1.46,$e),Oe=ze===-1?-.01:.24+(ct-.24)*(.5+.5*ze),gt=Pt.clamp(.235+.2*Pe,.425,.835),Ze=1-Pt.smoothstep(Oe-gt,.03,.35),xt=1.284+Ee*(.235-.042*he-.046*ce)+.013*Math.sin(9*Pe+ze),It=Pt.lerp(xt,1.23+.245*Ee,$e),kt=Pt.lerp(It,.984+.009*Math.sin(13*Pe),Ze*Math.max(0,-Ee)),[Gt,Nt]=$(mt,Pe,kt);I.setXYZ(ue,Gt,Oe,Nt)}S.computeVertexNormals(),v.push(S);const D=new j,T=new j,R=new j,C=new j,_=new j,Z=new j,V=new j,te=new A0,xe=new j,le=new j,ee=We(25402286),U=We(22862541),J=new xo(D,T,R);for(let ue=0;ue<I.count;ue+=3){D.fromBufferAttribute(I,ue),T.fromBufferAttribute(I,ue+1),R.fromBufferAttribute(I,ue+2),J.getNormal(C);const _e=-C.x*mt.cx-C.z*mt.cz,ze=-C.x*mt.ax-C.z*mt.az,Ee=Math.max(.08,_e,ze*1.52,C.y*.55),he=Math.floor(685*Math.sqrt(L)*J.getArea()*Ee+M());for(let ce=0;ce<he;ce++){V.lerpVectors(D,T,M()).lerp(R,1-Math.sqrt(M()));const[Pe,$e]=ot(mt,V.x,V.z);if(V.y<Math.min(.87,Math.max(.45,.26+.2*Pe)))continue;Z.set(0,1,0),Math.abs(C.y)>.94&&Z.set(1,0,0),Z.cross(C).normalize().applyAxisAngle(C,ee()*Math.PI);const Xe=Pt.smoothstep(V.y,.58,1.37),ct=Pt.smoothstep(Pe,2.16,3.1),Oe=Pt.smoothstep(Pe,.31,2.95)*(.36+.64*Xe),gt=bt(ee,ee()<.26+.55*Oe?2:1).multiplyScalar((x(ee,.86,1.51)+.28*Xe)*(1+.19*Oe));gt.r*=1+.28*Xe+.21*Oe,gt.b*=1-.14*Xe-.17*Oe;for(const Ze of[-1,1]){_.copy(Z).multiplyScalar(Ze).addScaledVector(C,x(ee,.27,.83)),_.y+=x(ee,-.21,.16)+.25*Xe,_.normalize(),xe.crossVectors(_,C).normalize().applyAxisAngle(_,x(ee,-.62,.62)),te.makeBasis(xe,_,le.crossVectors(xe,_));const xt=.89*($e-.921);te.scale(le.setScalar(Math.min(xt,x(ee,.049-.01*ct,.09-.025*ct)))).setPosition(V),l.add(te,gt.clone().multiplyScalar(x(ee,.79,1.18)))}if(V.y>1.01&&$e<1.26&&U()<.031){const Ze=new Ye(.35,.48,.91).multiplyScalar(x(U,.81,1.13));for(let xt=0;xt<4;xt++)Qe(f,V.x,V.y,V.z,U()*6,xt*2.4,U()*6,x(U,.024,.043),Ze)}}}const ae=new ho(2,2,2,20,9,5).toNonIndexed(),Q=ae.getAttribute("position");for(let ue=0;ue<Q.count;ue++){const _e=Q.getX(ue),ze=Q.getY(ue),Ee=Q.getZ(ue),he=4.033+.941*_e,ce=Pt.smoothstep(he,3.1,3.44),Pe=Pt.smoothstep(he,3.77,4.38),$e=Pe*Math.sin(Math.PI*Pt.clamp((he-3.77)/1.31,0,1)),Xe=Ee*Ee*Pt.smoothstep(ze,.48,1),Oe=.588+(1.46+ce*(.029+.019*Math.sin(he*9+Ee)-.043*Xe)+$e*(.21-.109*Xe+.016*Math.cos(21*he))-.588)*(.5+.5*ze),gt=Pt.smoothstep(Oe,.845,1.22),xt=1.23+(.245+ce*(.009*Math.sin(he*11+ze)-.046*Xe)+$e*(.02-.08*ze*ze))*Ee+ce*(.042-.018*Pe)*(1-gt),[It,kt]=$(mt,he,xt);Q.setXYZ(ue,It,Oe,kt)}ae.computeVertexNormals(),v.push(ae);const K=We(22862544),re=We(22862555);for(let ue=0;ue<Q.count;ue+=3){J.setFromAttributeAndIndices(Q,ue,ue+1,ue+2),J.getNormal(C);const _e=-C.x*mt.cx-C.z*mt.cz,ze=Math.max(0,_e,C.y*.36),Ee=Math.floor(1990*Math.sqrt(L)*J.getArea()*ze+K());for(let he=0;he<Ee;he++){V.lerpVectors(D,T,K()).lerp(R,1-Math.sqrt(K()));const[ce,Pe]=ot(mt,V.x,V.z);if(V.y<.865)continue;const $e=Pt.smoothstep(ce,3.82,4.49),Xe=x(K,.042,.067)+$e*x(K,.009,.032),ct=Math.min(Xe,.88*(5.02-ce),.88*(Pe-.922));if(ct<.029)continue;Z.set(0,1,0),Math.abs(C.y)>.94&&Z.set(1,0,0),Z.cross(C).normalize().applyAxisAngle(C,K()*6.28),_.copy(Z).addScaledVector(C,x(K,.36,1.12)),_.y+=x(K,-.17,.56),_.normalize(),xe.crossVectors(_,C).normalize().applyAxisAngle(_,x(K,-.58,.58)),te.makeBasis(xe,_,le.crossVectors(xe,_)),te.scale(le.setScalar(ct)).setPosition(V);const Oe=Pt.smoothstep(V.y,.86,1.45),gt=Pt.smoothstep(ce+.055*Math.sin(18*V.y),4.13,4.97),Ze=bt(K,K()<.81-.19*$e?2:0);Ze.r*=1.31+.19*Oe-.09*$e,Ze.b*=.78-.09*Oe+.12*$e,Ze.multiplyScalar((x(K,.94,1.82)+Oe*.42)*(.8+.2*Oe)*(1-.35*gt)),l.add(te,Ze),_e>.55&&re()<$e*(.13+.32*gt)*Oe&&(_.applyAxisAngle(C,x(re,1.45,3.17)),xe.crossVectors(_,C).normalize(),te.makeBasis(xe,_,le.crossVectors(xe,_)),te.scale(le.setScalar(ct*x(re,.72,.98))).setPosition(V),l.add(te,Ze.multiplyScalar(x(re,1.15,1.45))))}}}for(const M of[-1,1]){const S=$(S0,-.3,M*1.6),I=$(S0,-3.7,M*1.6);He(...S,...I,M>0?1.1:.74,.68)}He(Mt.x0+.6,Mt.z1-.55,Mt.x1-2.2,Mt.z1-.55,.85,.7),He(Mt.x0+.5,Mt.z0+.8,Mt.x0+.5,Mt.z1-2.6,.95,.7),He(Mt.x0+1.2,Mt.z0+.5,Mt.x1-3,Mt.z0+.5,.8,.6);{const M=Math.round(9e3*L);for(let S=0;S<M;S++){const I=x(n,Mt.x0+.9,Mt.x1-.3),D=x(n,Mt.z0+.9,Mt.z1-1);if(ra(I,D))continue;const T=new Ye(x(n,.05,.1),x(n,.12,.2),x(n,.025,.045));Qe(d,I,0,D,x(n,-.35,.35),n()*6.3,x(n,-.3,.3),x(n,.06,.11),T)}}for(const M of Ra.trees.slice(1)){const[S,I]=M.point;G(S,0,I,S,M.trunk+.54,I,.065,.04),me(S,M.trunk+M.crownHeight/2,I,M.crown/2,960,1,h,.076),B.push({x:S,z:I,r:.15})}for(const M of Lo.cypresses)be(M.at[0],M.at[1],M.height);for(const M of Ho.planters){const S=M.id===Lo.lamp.bed?f0(!0):void 0,I=(M.o[0]+M.o[1])/2;He(...$(M0,M.s[0],I),...$(M0,M.s[1],I),M.planting.height,.34);for(let D=M.s[0]+.2;D<M.s[1];D+=.37){const[T,R]=$(M0,D,I),C=M.id==="elena-south-east-bed-mouth"&&D<1.8,_=x(Jt,1.14,1.38);me(T,C?_-.075:_,R,C?.159:.245,126,0,h,.068,{col:()=>new Ye(.85,.15,.025),frac:.12,sc:f,size:.044})}S==null||S()}{const M=We(23302358),S=We(23302367),I=new ho(2,2,2,32,10,4).toNonIndexed(),D=I.getAttribute("position");for(let he=0;he<D.count;he++){const ce=D.getX(he),Pe=D.getY(he),$e=D.getZ(he),Xe=1-Pt.smoothstep(ce,-1,-.72),ct=Pt.smoothstep(Pe,.38,1),Oe=3.51+1.64*ce+Xe*.07*$e*$e-.035*(1-Xe)*ct,Ze=.097+(1.28-.94*Xe+.042*Math.cos(6*Oe+$e)+.026*Math.sin(15*Oe)-.042*$e*$e-.097)*(.5+.5*Pe),xt=Pt.smoothstep(Ze,.16,.39),It=.012*Math.sin(11*Oe+5*Pe),kt=-1.125+.072*$e+xt*(.041-.014*ct+It+$e*(.047-.021*ct-.021*Xe)),[Gt,Nt]=$(M0,Oe,kt);D.setXYZ(he,Gt,Ze,Nt)}I.computeVertexNormals(),v.push(I);const T=new xo,R=new j,C=new j;for(let he=0;he<D.count;he+=3){T.setFromAttributeAndIndices(D,he,he+1,he+2),T.getNormal(R);const ce=R.x*M0.cx+R.z*M0.cz,Pe=Math.max(ce,Math.abs(R.x*M0.ax+R.z*M0.az),R.y,0),$e=Math.floor(T.getArea()*Pe*2130*Math.sqrt(L)+M());for(let Xe=0;Xe<$e;Xe++){C.lerpVectors(T.a,T.b,M()).lerp(T.c,1-Math.sqrt(M()));const[,ct]=ot(M0,C.x,C.z),Oe=Math.min(x(M,.052,.085),.87*(ct+1.222),.87*(C.y-.153));if(Oe<.036)continue;const gt=bt(M,M()<.24?2:0).multiplyScalar(x(M,.86,1.53)+.32*C.y);if(Qe(l,C.x,C.y,C.z,x(M,.34,2.57),M()*6.28,M()*6.28,Oe,gt),C.y>1.13&&ce>.2&&S()<.012)for(let Ze=0;Ze<4;Ze++)Qe(f,C.x,C.y,C.z,S()*6,Ze*2.4,S()*6,.036,new Ye(.87,.081,.018))}}const _=We(23302196),Z=Lo.lamp,V=p.geo.getAttribute("position");for(const[he,ce,Pe]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let $e=0;$e<46;$e++){const[Xe,ct]=$(M0,he+x(_,-.036,.036),ce+x(_,-.018,.018)),Oe=x(_,.54,1.18)*Pe;ys.set(-x(_,.16,1.08),2.4*$e,x(_,-.3,.3),"YXZ"),ts.compose(Us.set(Xe,.104,ct),bs.setFromEuler(ys),os.setScalar(Oe));let gt=!0;for(let Ze=0;Ze<V.count;Ze++){C.fromBufferAttribute(V,Ze).applyMatrix4(ts);const[xt,It]=ot(M0,C.x,C.z),kt=.094*Oe*Math.abs(V.getY(Ze));if(It-kt<-1.239||It+kt>-.856||Math.hypot(xt-Z.s,It-Z.o)<.096+kt||C.y-kt<.168&&(xt-kt<.982||It-kt<-1.218||It+kt>-1.032)){gt=!1;break}}gt&&p.add(ts,bt(_,2).multiplyScalar(x(_,.71,1.85)))}const te=We(2265067);for(let he=0;he<24;he++){const[ce,Pe]=$(M0,1.143+x(te,-.012,.012),-1.541+x(te,-.012,.012)),$e=x(te,.19,1.03);Qe(p,ce,-.001,Pe,-$e,.55+x(te,-.23,.305),x(te,-.09,.09),x(te,.073,.114)+.033*$e,bt(te,2).multiplyScalar(x(te,.82,1.68)))}const xe=(he,ce,Pe)=>{const[$e,Xe]=$(M0,he,ce);return new j($e,Pe,Xe)},le=We(22872330),ee=new j,U=(he,ce,Pe,$e)=>G(he.x,he.y,he.z,ce.x,ce.y,ce.z,Pe,$e),J=[1.848,-1.073,1.288];let ae=xe(1.88,-1.146,.096);for(const[he,ce,Pe,$e]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...J,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const Xe=xe(he,ce,Pe);U(ae,Xe,.015,.011),ae=Xe;for(let ct=0;ct<4;ct++){const Oe=he-$e*(1-.45*ct),gt=ct===0?-.963:x(le,-1.09,-.976),Ze=xe(Oe,gt,Pe+x(le,-.075,.156));U(Xe,Ze,.007,.003);for(let xt=0;xt<Math.round(48*L);xt++)ee.lerpVectors(Xe,Ze,le()),Qe(h,ee.x,ee.y,ee.z,le()*3,2.4*xt,le()*6,x(le,.038,.081),bt(le).multiplyScalar(x(le,.92,1.64)));if(ct===0&&(Pe<.4||Pe>1.2))for(let xt=0;xt<9;xt++)ee.lerpVectors(Xe,Ze,x(le,.7,1)),Qe(f,ee.x,ee.y,ee.z,2.4*xt,le()*6,le()*6,x(le,.023,.043),new Ye(.92,x(le,.035,.14),.012))}}const Q=We(22872358),K=(he,ce,Pe,$e=1)=>{const Xe=new j,ct=new j,Oe=new j,gt=new j,Ze=new j,xt=new A0;let It=Q()*Math.PI;for(const[kt,Gt,Nt]of ce){const Ht=xe(kt,Gt,Nt);U(he,Ht,Pe,.76*Pe),Pe*=.76,Xe.subVectors(Ht,he).normalize();const Vt=.011/(L*he.distanceTo(Ht));for(let Qt=Vt*Q();Qt<1;Qt+=Vt*x(Q,.49,1.69)){ee.lerpVectors(he,Ht,Qt),It+=x(Q,.88,2.18),ct.set(0,1,0),Math.abs(Xe.y)>.93&&ct.set(1,0,0),ct.cross(Xe).normalize().applyAxisAngle(Xe,It);const G0=$e*x(Q,.039,.067)*(.83+Math.min(.25,55*Pe));for(const Y0 of[-1,1]){Oe.copy(ct).multiplyScalar(Y0).applyAxisAngle(Xe,x(Q,-.35,.35)),Oe.addScaledVector(Xe,x(Q,.16,.85)),Oe.y+=x(Q,-.24,.42),Oe.normalize(),gt.crossVectors(Oe,Xe).normalize().applyAxisAngle(Oe,x(Q,-.89,.89)),xt.makeBasis(gt,Oe,Ze.crossVectors(gt,Oe)),xt.scale(Ze.setScalar(G0*x(Q,.72,1.07))).setPosition(ee);const wo=bt(Q,Q()<.3?2:0).multiplyScalar(x(Q,.79,1.53));h.add(xt,wo)}}he=Ht}return he},re=K(xe(...J),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),ue=K(re,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),_e=K(re,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);K(ue,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),K(ue,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const ze=K(xe(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),Ee=K(ze,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);K(ze,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),K(ze,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),K(Ee,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),K(Ee,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),K(Ee,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),K(_e,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),K(_e,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const M of zn){const[S,I,D,T]=M;for(let R=0;R<3800*L;R++){const C=n(),_=n(),Z=J=>(1-_)*(S[J]+(I[J]-S[J])*C)+_*(T[J]+(D[J]-T[J])*C),V=Z(0),te=Z(1),xe=x(n,-.38,.38),le=n()*6.28,ee=x(n,.035,.076),U=bt(n,2);Math.hypot(V+154.68,te-61.42)<.445||Qe(d,V,.098,te,xe,le,0,ee,U)}}{const M=We(23422539);for(let S=0;S<3;S++){const I=S*2.4;for(let D=0;D<5;D++){const T=I+x(M,-.35,.39),R=.094+.016*D+x(M,-.007,.007),C=new so(1,0);C.scale(x(M,.013,.027),x(M,.007,.014),x(M,.021,.043)),C.rotateY(T+x(M,-.82,.82)),C.translate(pt+R*Math.sin(T),.095,Xt+R*Math.cos(T)),y.push(C)}}for(let S=0;S<37;S++){const I=M()*Math.PI*2,D=x(M,.137,.257),T=pt+D*Math.sin(I),R=Xt+D*Math.cos(I),C=M()<.39,_=Math.floor(x(M,3,8));for(let Z=0;Z<_;Z++){const V=C?new Ye(.29,.19,.058):bt(M,2),te=x(M,.022,.047);ys.set(x(M,.43,1.26),I+Z*2.4,x(M,-.21,.21),"YXZ"),Us.set(T+x(M,-.009,.009),.097,R+x(M,-.009,.009)),os.set(te*x(M,1.55,2.65),te,te),d.add(ts.compose(Us,bs.setFromEuler(ys),os),V.multiplyScalar(x(M,.61,1.32)))}}}for(const M of[-1,1]){const[S,I]=$(i0,-1.55,M*1.34);for(let R=0;R<24;R++)Qe(c,S,At+.08,I,-x(Jt,.14,.83),R*2.4,0,x(Jt,.65,1.42),bt(Jt,0));const[D,T]=$(i0,H0-1.65,M*.83);k.obox(D,T,1,0,.013,.013,2.82,3.46),me(D,2.78,T,.36,325,1,h,.075);for(let R=0;R<6;R++){const C=R*2.39;for(let _=0;_<11;_++)Qe(h,D+Math.cos(C)*.22,2.73-_*.05,T+Math.sin(C)*.22,2.1,C+_,0,.135,bt(Jt,0))}}lt(-122.57,81.95,7.1),ut(-138.07,82.45,4.3,2.2,!0),ut(-142.07,86.45,5.7,3.4,!1),ut(-139.07,98.45,5.5,2.6,!1);for(const[M,S]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])Be(M,S,2.6);He(-138.64,90.42,-134.84,98.71,1.44,.8);for(let M=0;M<32;M++){const S=M/32,I=-138.39+S*3.68,D=90.36+S*8.22;me(I,x(Jt,1.27,1.48),D,x(Jt,.21,.32),90,1,h,.085,{col:()=>new Ye(.71,.024,.04),frac:.085,sc:f,size:.057})}He(-134.96,98.59,-136.61,99.59,1.42,.66);for(let M=0;M<9;M++)me(-134.95-M*.2,1.37,98.66+M*.12,.235,80,1,h,.08,{col:()=>new Ye(.71,.024,.04),frac:.09,sc:f,size:.055});He(-135.95,83.3,-125,82.1,1.15,.65),He(-124.9,82.1,-118.3,83.5,1.14,.69),He(-118.2,86.22,-117.1,93.57,1.04,.85),He(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[M,S]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])Be(M,S,2.38);ut(-112.4,84.9,5.7,3.3,!1),lt(-111.8,89.3,8.7),be(-115.2,86.8,5.4);const Ue=We(23612202);for(const M of[-1,1]){const S=(C,_,Z)=>{const[V,te]=$(Fe,k0.a0+C,M*_);return[V,Le+Z,te]},I=S(.58,1.18,0),D=S(.26,1.09,1.19),T=S(.205,.99,2.28);G(...I,...D,.031,.019),G(...D,...T,.019,.013);const R=M>0?6:3;for(let C=0;C<R;C++){const _=.24+.77*C/(R-1),Z=M>0&&(C===2||C===4||C===5),V=S(.095,_+.08,2.47+Ue()*.055),te=S(-.21,_,Z?2.74+Ue()*.26:2.45+Ue()*.12);G(...T,...V,.01,.007),G(...V,...te,.007,.004);const xe=S(-.25,_-.08,te[1]-Le-.16);G(...te,...xe,.004,.002);for(const[le,ee]of[[V,te],[te,xe]])for(let U=0;U<29*L;U++){const J=Ue(),ae=le[0]+J*(ee[0]-le[0]),Q=le[1]+J*(ee[1]-le[1]),K=le[2]+J*(ee[2]-le[2]);Qe(h,ae,Q,K,Ue()*3,U*2.4,Ue()*6,x(Ue,.064,.125),bt(Ue,1).multiplyScalar(x(Ue,.78,1.68))),Z&&U%4===0&&Qe(i,ae,Q,K,Ue()*6,Ue()*6,Ue()*6,.078,zo(Ue))}}}const rt=We(2361),et=(M,S,I=.065)=>{const[D,T]=$(Fe,k0.a1-I,M);return[D,Le+S,T]},it=et(-.74,.65),Ke=et(-.49,1.06);G(...et(-1.09,0,.2),...it,.026,.018),G(...it,...Ke,.018,.012);for(const M of[-.96,-.69,-.38,-.16,.31,.72,.94]){const S=et(M*.78-.13,x(rt,1.43,1.89)),I=et(M,x(rt,1.94,2.24),.1);G(...Ke,...S,.008,.005),G(...S,...I,.005,.002);for(let D=0;D<42*L;D++){const T=rt(),R=S[0]+T*(I[0]-S[0]),C=S[1]+T*(I[1]-S[1]),_=S[2]+T*(I[2]-S[2]);Qe(h,R,C,_,rt()*3,D*2.4,rt()*6,x(rt,.055,.098),bt(rt,1))}}const zt=(M,S,I,D,T,R,C)=>{const _=S<0||M<0,Z=_?.138:.385,V=We(C),te=new so(1,3),xe=te.getAttribute("position"),le=ae=>Math.sign(ae)*Math.pow(Math.abs(ae),_?.47:.86),ee=Z+T*.42;for(let ae=0;ae<xe.count;ae++){const Q=xe.getX(ae),K=xe.getY(ae),re=xe.getZ(ae),ue=Math.sin(8*Q+4*K+12*re+C),_e=S+D*le(re),[ze,Ee]=$(Ft,-M+I*le(Q)+.0101*_e,_e);xe.setXYZ(ae,ze,ee+T*le(K)*(.58+.045*ue),Ee)}te.computeVertexNormals(),v.push(te);const U=new j,J=new j;for(let ae=0;ae<R*L;ae++){const Q=3*Math.floor(V()*xe.count/3);if(U.fromBufferAttribute(xe,Q).lerp(J.fromBufferAttribute(xe,Q+1),V()),U.lerp(J.fromBufferAttribute(xe,Q+2),1-Math.sqrt(V())),U.y<(_?.198:Z+.004))continue;const K=Pt.smoothstep(U.y,ee,Z+T),re=bt(V,1).multiplyScalar(x(V,.65,1.28)+.46*K);_||re.multiplyScalar(.68),re.r*=1.18+.3*K,Qe(l,U.x,U.y,U.z,x(V,.25,1.82),ae*2.4,V()*6.28,x(V,.036,_?.063:.074),re)}};zt(1.128,-1.347,.162,.382,.235,2950,28001),zt(1.38,-1.128,.205,.161,.224,1820,28002),zt(1.17,1.27,.16,.22,.13,400,29671),zt(1.46,1.55,.21,.18,.16,460,29672),zt(1.23,1.91,.19,.22,.19,510,29673);for(const[M,[S,I,D,T]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())zt(-1.15,S,D,I,T,610,21970+M);const r0=We(2197),d0=We(2799),l0=[],st=(M,S,I)=>{const[D,T]=$(Ft,M+.0101*S,S);return new j(D,I,T)},Et=(M,S,I)=>{G(M.x,M.y,M.z,S.x,S.y,S.z,I?.005:.009,.002,I?P:l0);const D=new j,T=Math.round((I?16:24)*L);for(let R=0;R<T;R++){D.lerpVectors(M,S,.09+.91*(R+1)/T);const C=I?x(d0,.22,1.44):x(d0,1.32,2.68),_=I?x(d0,.031,.068):x(d0,.075,.148),Z=bt(d0,1).multiplyScalar(x(d0,.54,1.26));I?Z.multiply(new Ye(1.74,1.11,1.44)):Z.multiply(new Ye(1.48,1.23,1.06)),Qe(I?l:h,D.x,D.y,D.z,C,2.4*R,d0()*6.28,_,Z)}};for(let M=0;M<28;M++){const S=-1.53+M*.112,I=st(1.15,S,.115),D=st(x(r0,1.1,1.19),S,x(r0,.19,.28));G(I.x,I.y,I.z,D.x,D.y,D.z,.014,.009);for(let T=0;T<6;T++){const R=st(x(r0,1.01,1.3),S+x(r0,-.096,.096),x(r0,.34,.43)+.027*Math.cos(M*.45));Et(D,R,!0)}}const Bt=M=>se(M.map(([S,I,D,T])=>{const R=st(S,I,D),[C,_]=ot(Fe,R.x,R.z);return[C,_,D,T]}),l0),u0=[Bt([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),Bt([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];Bt([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),Bt([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),Bt([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),Bt([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const x0=We(21972799);for(const[M,S]of u0.entries()){const I=M===0?11:31;for(let D=0;D<I;D++){const T=S.getPointAt((M===0?.59:.38)+(M===0?.41:.62)*D/(I-1)),[R,C]=ot(Ft,T.x,T.z),_=st(x(r0,1.38,1.66),C+x(r0,-.13,.13),T.y+x(r0,-.33,.26));Et(T,_,!1);const Z=T.clone().lerp(_,.64);Et(Z,st(R-.0101*C-.12,C+x(r0,-.16,.16),_.y+.14),!1);const V=2+Math.floor(4*x0());for(let te=0;te<V;te++){const xe=T.clone().lerp(_,x(x0,.22,.98)),le=st(x(x0,1.26,1.62),C+x(x0,-.12,.12),xe.y+x(x0,-.23,.09));Et(xe,le,!1)}}}{const M=gn.walls.find(ee=>ee.id===Lo.sign.wall),[S,I]=M.points,D=Kt(S,[I[0]-S[0],I[1]-S[1]]),T=(ee,U,J)=>{const[ae,Q]=$(D,ee,-M.thickness/2-J);return new j(ae,U,Q)},R=We(23422286),C=We(22862342),_=(ee,U,J,ae,Q)=>{G(ee.x,ee.y,ee.z,U.x,U.y,U.z,J,ae);const K=new j;for(let re=0;re<Math.round(Q*L);re++){K.lerpVectors(ee,U,R());const ue=bt(R,1).multiplyScalar(x(R,.85,1.72));Qe(h,K.x,K.y,K.z,x(R,.44,2.62),re*2.4,x(R,-.8,.8),x(R,.041,.083),ue)}},Z=T(1.76,.064,.29),V=T(1.65,.52,.139),te=T(1.71,.93,.115),xe=T(1.44,1.34,.136);_(Z,V,.026,.019,8),_(V,te,.019,.014,16),_(te,xe,.014,.009,25);const le=[[xe,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[xe,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[te,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[V,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[ee,U]of le){let J=ee;for(const[ae,[Q,K]]of U.entries()){const re=T(Q,K,x(R,.11,.195));_(J,re,.009-.0014*ae,.006-.001*ae,ae===0?19:10);const ue=T(Q+.04,K+x(R,-.07,.054),x(R,.2,.26));_(re,ue,.003,.001,12);const _e=K>1?5:3;for(let ze=0;ze<_e;ze++){const Ee=J.clone().lerp(re,(ze+.5)/_e),[he]=ot(D,Ee.x,Ee.z),ce=T(he+x(C,-.035,.075),Math.min(1.51,Ee.y+x(C,-.108,.072)),x(C,.206,.312));_(Ee,ce,.003,.001,29)}J=re}}for(let ee=0;ee<52;ee++){const U=T(x(R,1.42,1.95),.07,x(R,.255,.36)),J=T(x(R,1.16,2.17),x(R,.24,.56),x(R,.15,.56));_(U,J,.007,.002,23)}}{const M=We(228719),S=We(228759),I=new so(1,2),D=I.getAttribute("position"),T=ee=>Math.sign(ee)*Math.pow(Math.abs(ee),.65);for(let ee=0;ee<D.count;ee++){const U=T(D.getX(ee)),J=T(D.getY(ee)),ae=T(D.getZ(ee)),[Q,K]=$(Tt,-1.014+.29*U,-.952+.052*ae),re=.348-.045*U+.014*Math.sin(7*U+3*ae);D.setXYZ(ee,Q,.052+(.5+.5*J)*(re-.052),K)}I.computeVertexNormals(),v.push(I);for(const[ee,U]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let J=0;J<9;J++){const[ae,Q]=$(Tt,ee+x(M,-.021,.021),x(M,-.974,-.935)),K=J%3-1,[re,ue]=$(Tt,ee+x(M,-.038,.043),-.948+K*.047+x(M,-.013,.013)),_e=U+x(M,-.032,.023)-.022*Math.abs(K);G(ae,0,Q,re,_e,ue,.003,.001);for(let ze=0;ze<3;ze++)Qe(h,re,_e,ue,x(M,.46,1.37),J*1.84+ze*2.14,x(M,-.49,.49),x(M,.029,.048),bt(M,2))}const R=new xo,C=new j,_=new j,Z=new j,V=new j,te=new j,xe=new A0,le=We(228764);for(let ee=0;ee<D.count;ee+=3){R.setFromAttributeAndIndices(D,ee,ee+1,ee+2).getNormal(_);const U=-_.x*Tt.cx-_.z*Tt.cz,J=_.x*Tt.ax+_.z*Tt.az,ae=Math.max(.09,U,-J,.87*_.y),Q=Math.floor(5400*Math.sqrt(L)*R.getArea()*ae+S());for(let K=0;K<Q;K++){C.lerpVectors(R.a,R.b,S()).lerp(R.c,1-Math.sqrt(S()));const re=C.y<.177;if(re&&(C.y<.074||U<.15))continue;const ue=re?le:S;Z.set(0,1,0),Math.abs(_.y)>.95&&Z.set(1,0,0),Z.cross(_).normalize().applyAxisAngle(_,ue()*6.28).addScaledVector(_,x(ue,.29,.96)).normalize(),V.crossVectors(Z,_).normalize().applyAxisAngle(Z,x(ue,-.64,.64)),xe.makeBasis(V,Z,te.crossVectors(V,Z));const[_e,ze]=ot(Tt,C.x,C.z),Ee=Math.min(x(ue,.037,.059),.88*(_e+1.356),.88*(-.818-ze)),he=bt(ue,2).multiplyScalar(x(ue,.65,1.31)+.48*Pt.smoothstep(C.y,.21,.39));he.r*=1.23,he.b*=.63,h.add(xe.scale(te.setScalar(Ee)).setPosition(C),he)}}}{const M=We(23582367),S=We(21962245),I=(U,J,ae)=>{const[Q,K]=$(Tt,U,J);return new j(Q,ae,K)},D=U=>{se(U.map(([K,re,ue,_e])=>{const[ze,Ee]=ot(Fe,...$(Tt,K,re));return[ze,Ee,ue,_e]}),l0);const[J,ae,Q]=U[U.length-1];return I(J,ae,Q)},T=(U,J,ae,Q)=>G(U.x,U.y,U.z,J.x,J.y,J.z,ae,Q,l0);D([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const R=D([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),C=D([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),_=D([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),Z=[[R,-.862,.51,2.72],[R,-.96,.73,2.98],[R,-1.18,.64,3.18],[R,-1.29,.91,2.92],[R,-1.33,.37,3.14],[_,-1.13,1.09,3.22],[_,-1.39,.82,3.435],[_,-1.63,.51,3.43],[_,-1.71,1.1,3.16],[_,-1.89,.81,3.448],[C,-1.66,.56,2.81],[C,-1.93,.42,3.15],[C,-2.18,.59,3.01],[C,-2.12,.88,3.31],[C,-2.02,1.09,2.94],[C,-1.99,.56,2.76],[R,-1.21,.65,2.635],[_,-1.66,.69,3.2],[C,-1.99,.59,3.3]],V=new j;for(const[U,J,ae,Q]of Z){const K=I(J,ae,Q);T(U,K,x(M,.009,.015),.006);for(let re=0;re<12;re++){const ue=re*2.4+x(M,-.44,.44),_e=x(M,.072,.213),ze=U.clone().lerp(K,x(M,.26,.98)),Ee=Q+x(M,-.12,.186),he=Math.max(Math.min(Ee,ze.y)<2.98?.444:.22,ae+_e*Math.cos(ue)),ce=I(J+_e*Math.sin(ue),he,Ee);T(ze,ce,.004,.002);const Pe=Pt.smoothstep(Ee,2.68,3.49),$e=Math.round(42*L);for(let Xe=0;Xe<$e;Xe++){const ct=Math.sqrt((Xe+S())/$e);V.lerpVectors(ze,ce,ct);const Oe=Pe*ct,gt=bt(S,S()<.39+.61*Oe?2:1).multiplyScalar(x(S,.73,1.48)+Oe*1.17);gt.r*=1.05+.51*Oe,Qe(h,V.x,V.y,V.z,x(S,.38,2.65)-.29*Oe,ue+2.4*Xe,S()*6.28,x(S,.05,.091),gt)}}}const te=I(-1.64,.36,3.124),xe=I(-1.48,-.05,3.018),le=I(-1.454,-.247,2.862);T(_,te,.014,.011),T(te,xe,.011,.009),T(xe,le,.009,.008);const ee=We(21962248);for(const[U,J,ae,Q]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const K=I(U,J,ae);T(le,K,.007,.004);for(let re=0;re<7;re++){const ue=2.4*re,_e=le.clone().lerp(K,x(ee,.31,.98)),ze=I(U+Q*Math.cos(ue),J+.038*Math.sin(ue),ae+x(ee,-.107,.073));T(_e,ze,.003,.0015);const Ee=Math.round(34*L);for(let he=0;he<Ee;he++){V.lerpVectors(_e,ze,Math.sqrt((he+ee())/Ee));const ce=bt(ee,ee()<.39?2:1).multiplyScalar(x(ee,.73,1.48));Qe(h,V.x,V.y,V.z,x(ee,.87,2.73),ue+he*2.4,ee()*6.28,x(ee,.043,.079),ce)}}}}{const M=We(21962287),S=We(22872197),I=(le,ee,U)=>{const[J,ae]=$(Tt,le,-U);return new j(J,ee,ae)},D=(le,ee,U,J)=>G(le.x,le.y,le.z,ee.x,ee.y,ee.z,U,J),T=I(1.13,.31,.34),R=I(1.19,1.39,.27),C=I(1.04,1.67,.236),_=I(.82,2.08,.268);D(T,R,.032,.022),D(R,C,.022,.016),D(C,_,.016,.011);const Z=[[_,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[_,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[C,[[.81,1.92],[.69,1.86],[.65,1.61]]],[R,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[_,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[_,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[C,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[le,ee]of Z){let U=le;for(const[J,[ae,Q]]of ee.entries()){const K=I(ae,Q,x(M,.295,.359));D(U,K,.011-.0015*J,.009-.0014*J);const re=Q>2.3?10:4;for(let ue=0;ue<re;ue++){const _e=U.clone().lerp(K,(ue+.5)/re),ze=I(ae+x(M,-.018,.098),Q+x(M,Math.abs(ae)<.46?-.01:-.075,.132),x(M,.326,.459));D(_e,ze,.004,.0018);const Ee=new j;for(let ce=0;ce<Math.round(9*L);ce++)Ee.lerpVectors(_e,ze,S()),Qe(h,Ee.x,Ee.y,Ee.z,x(S,.42,2.41),ce*2.4,S()*6.28,x(S,.048,.103),bt(S,1));if(ue%4===0)continue;const he=zo(S);for(let ce=0;ce<Math.round(13*L);ce++)Ee.lerpVectors(_e,ze,x(S,.42,1)),Qe(i,Ee.x,Ee.y,Ee.z,S()*6,S()*6,S()*6,x(S,.027,.059),he.clone().multiplyScalar(x(S,.65,1.34)))}U=K}}const V=We(228741),te=We(219641),xe=[[_,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[_,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[C,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[C,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[_,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[_,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[_,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[le,ee]of xe){let U=le;for(const[J,ae]of ee){const Q=I(J,ae,x(V,.355,.452));D(U,Q,U===le?.016:.01,.007);for(let K=0;K<8;K++){const re=U.clone().lerp(Q,(K+.5)/8),[ue]=ot(Tt,re.x,re.z),_e=x(V,-.132,.205),ze=I(ue+x(V,-.094,.094),Math.max(Math.abs(ue)<.6?2.56:0,re.y+_e),x(V,.367,.592));D(re,ze,.004,.0015);const Ee=new j;for(let he=0;he<Math.round(24*L);he++)Ee.lerpVectors(re,ze,te()),Qe(h,Ee.x,Ee.y,Ee.z,x(te,.32,2.7),he*2.4,te()*6,x(te,.046,.091),bt(te).multiplyScalar(x(te,.86,1.72)));if(V()<.17)for(let he=0;he<6;he++)Ee.lerpVectors(re,ze,x(te,.7,1)),Qe(i,Ee.x,Ee.y,Ee.z,te()*6,te()*6,te()*6,x(te,.026,.051),zo(te))}U=Q}}}{const M=We(22872196),S=new so(1,7),I=S.getAttribute("position"),D=U=>Math.sign(U)*Math.pow(Math.abs(U),.58);for(let U=0;U<I.count;U++){const J=I.getX(U),ae=I.getY(U),Q=I.getZ(U),K=.014*Math.sin(13*J+9*Q+8*ae),re=D(ae),ue=.068*Math.sin(5*J+1.7*Q)+.044*Math.cos(8*Q-3*J),_e=.86+.545*re+(.5+.5*re)*ue,ze=Pt.smoothstep(re,-.96,-.08),Ee=Pt.smoothstep(_e,.427,.62),he=Ee*Pt.smoothstep(J,-.14,.75),ce=1.145+.125*ze+D(J)*(.47+.111*ze+K-.055*re*re)+he*(.269-.062*re+.026*Math.cos(8*Q+4*ae)),Pe=-.56-.04*ze+D(Q)*(.291+.024*ze+K-.052*re*re)-Ee*(.042+.029*Math.max(0,-Q))-.026*he,[$e,Xe]=$(Tt,ce,Pe);I.setXYZ(U,$e,_e,Xe)}S.computeVertexNormals(),v.push(S);const T=new j,R=new j,C=U=>{const J=3*Math.floor(U()*I.count/3);T.fromBufferAttribute(I,J).lerp(R.fromBufferAttribute(I,J+1),U()),T.lerp(R.fromBufferAttribute(I,J+2),1-Math.sqrt(U()))};for(let U=0;U<Math.round(4900*L);U++){if(C(M),T.y<.522)continue;const J=Pt.smoothstep(T.y,.34,1.4),ae=bt(M,2).multiplyScalar(x(M,.75,1.46)+J*.69);Qe(h,T.x,T.y,T.z,x(M,.12,2.36),U*2.4,M()*6.28,x(M,.052,.082),ae)}const _=We(22872143);for(let U=0;U<38;U++){const J=.783+.835*(U+_())/38,ae=.303*Pt.smoothstep(J,1.4,1.61),[Q,K]=$(Tt,J,x(_,-.909,-.849)),[re,ue]=$(Tt,J+ae+x(_,-.07,.117),x(_,-.995,-.944)),_e=x(_,.524,.736),ze=.471;G(Q,.349,K,Q,ze,K,.006,.004),G(Q,ze,K,re,_e,ue,.004,.002);for(let Ee=0;Ee<Math.round(37*L);Ee++){const he=_(),ce=bt(_,_()<.44?2:0).multiplyScalar(x(_,.82,1.51));Qe(l,Q+he*(re-Q),ze+he*(_e-ze),K+he*(ue-K),x(_,.31,2.24),Ee*2.4,_()*6,Math.min(.82*(ze+he*(_e-ze)-.425),x(_,.043,.079)),ce)}}const Z=We(25402196),V=We(21962286);for(let U=0;U<340;U++){C(V);const[J,ae]=ot(Tt,T.x,T.z);if(T.y<.76||J>.89||ae>-.51)continue;const[Q,K]=$(Tt,Math.max(.592,J-x(V,.08,.175)),ae-.066),re=T.y+x(V,-.018,.131);G(T.x,T.y,T.z,Q,re,K,.005,.002);for(let ue=0;ue<Math.round(15*L);ue++){const _e=V();Qe(l,T.x+(Q-T.x)*_e,T.y+(re-T.y)*_e,T.z+(K-T.z)*_e,x(V,.27,2.1),ue*2.4,V()*6,x(V,.045,.073),bt(V,2))}if(U%2)for(let ue=0;ue<5;ue++)Qe(l,Q,re,K,V()*6,ue*2.4,V()*6,x(V,.023,.045),bt(Z,2))}const te=We(21962327);for(let U=0;U<192;U++){C(te);const[J,ae]=ot(Tt,T.x,T.z);if(T.y<.55||ae>-.77&&T.y<1.25)continue;const[Q,K]=$(Tt,J+x(te,-.024,.024),Math.max(-1.023,ae-(ae<-.77?.044:.016))),re=T.y+x(te,.012,.061);G(T.x,T.y,T.z,Q,re,K,.004,.002);const ue=3+Math.floor(te()*4),_e=ae<-.83&&J>.89&&re>.77&&re<1.24&&(J>1.58||U%2===0),ze=Math.abs(J-.85)<.035&&re>1.3&&re<1.4&&ae>-.86&&ae<-.68||Math.abs(J-1.71)<.08&&re>1.37&&ae>-.8&&ae<-.71;for(let Ee=0;Ee<ue;Ee++){const he=x(te,.68,1.25),ce=_e?new Ye(.49*he,.63*he,.99*he):bt(Z,2).multiplyScalar(he);ze&&ce.setRGB(.42*he,.56*he,.95*he),Qe(_e?f:l,Q,re,K,x(te,.15,2.45),Ee*2.4+U,te()*6.28,x(te,.021,.044),ce)}}const xe=We(22872146),le=new yr,ee=new xo;le.direction.set(Tt.cx,0,Tt.cz);for(const[U,J]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[ae,Q]=$(Tt,U+x(xe,-.036,.051),-1.12);le.origin.set(ae,J-.052,Q);let K=1/0;for(let ze=0;ze<I.count;ze+=3)ee.setFromAttributeAndIndices(I,ze,ze+1,ze+2),le.intersectTriangle(ee.a,ee.b,ee.c,!1,R)&&(K=Math.min(K,R.distanceTo(le.origin)));if(!Number.isFinite(K))continue;le.at(K,T);const[re,ue]=$(Tt,U,x(xe,-1.026,-1.011));G(T.x,T.y,T.z,re,J,ue,.0038,.002);for(let ze=0;ze<8;ze++){const Ee=(ze+xe())*.096,he=bt(xe,2).multiplyScalar(x(xe,.83,1.38));Qe(l,T.x+Ee*(re-T.x),T.y+Ee*(J-T.y),T.z+Ee*(ue-T.z),x(xe,.33,2.18),ze*2.4,xe()*6,x(xe,.029,.046),he)}const _e=4+Math.floor(4*xe());for(let ze=0;ze<_e;ze++){const Ee=2.4*ze,he=.025*Math.sqrt(ze/_e),[ce,Pe]=$(Tt,U+he*Math.cos(Ee),-1.036),$e=J+he*Math.sin(Ee);G(re,J,ue,ce,$e,Pe,.0016,.001);const Xe=x(xe,.89,1.38);Qe(f,ce,$e,Pe,x(xe,.69,1.84),x(xe,-.43,1.44),Ee,x(xe,.016,.027),new Ye(.46*Xe,.61*Xe,1.04*Xe))}}}{const M=Tt,S=We(21962287),I=We(2287591),D=new so(1,4),T=D.getAttribute("position"),R=J=>Math.sign(J)*Math.pow(Math.abs(J),.66);for(let J=0;J<T.count;J++){const ae=T.getX(J),Q=T.getY(J),K=T.getZ(J),re=.018*Math.sin(7*ae+9*K+5*Q),ue=1-.24*Pt.smoothstep(Q,-.36,.91),[_e,ze]=$(M,-1-.035*Q+R(ae)*(.251+re)*ue,-.43+R(K)*(.134+re)*ue);T.setXYZ(J,_e,.815+R(Q)*(.462+re)-.044*ae+.028*K,ze)}D.computeVertexNormals(),v.push(D);const C=D.getAttribute("normal"),_=new j,Z=new j,V=new j,te=new j,xe=new j,le=new j,ee=new A0,U=new xo;for(let J=0;J<T.count;J+=3){U.setFromAttributeAndIndices(T,J,J+1,J+2),V.fromBufferAttribute(C,J);const ae=-V.x*M.cx-V.z*M.cz,Q=.18+.82*Pt.smoothstep(ae,-.45,.68),K=Math.floor(U.getArea()*Q*2950*Math.sqrt(L)+S());for(let re=0;re<K;re++){if(_.lerpVectors(U.a,U.b,S()).lerp(U.c,1-Math.sqrt(S())),_.y<.458)continue;te.set(0,1,0),Math.abs(V.y)>.94&&te.set(1,0,0),te.cross(V).normalize().applyAxisAngle(V,S()*Math.PI);const ue=Pt.smoothstep(_.y+x(S,-.108,.108),.68,1.32),_e=Pt.smoothstep(.55*V.y+.36*ae+x(I,-.42,.42),-.25,.93),ze=bt(S,2).multiplyScalar(x(S,.58,1.12)+.72*_e+.19*ue);ze.r*=1.08+.34*_e,ze.b*=.61,_.y>1.17&&S()<.1&&ze.setRGB(.37,.13,.036);for(const Ee of[-1,1]){xe.copy(te).multiplyScalar(Ee).applyAxisAngle(V,x(I,-.51,.51)).addScaledVector(V,x(S,.26,1.08)),xe.y+=x(S,-.27,.31)+.54*ue,xe.normalize(),le.crossVectors(xe,V).normalize().applyAxisAngle(xe,x(S,-.78,.78)),ee.makeBasis(le,xe,Z.crossVectors(le,xe));const he=x(S,.03,.051+.007*ue)*(.93+.18*_e)*Pt.smoothstep(_.y,.39,.49);ee.scale(Z.set(he*x(I,.68,1.05),he,he)).setPosition(_),l.add(ee,ze.clone().multiplyScalar(x(S,.64,1.26)))}}}}const E0=[h.build("leaves"),l.build("hedge-leaves"),c.build("big-leaves"),i.build("bougainvillea"),f.build("flowers"),u.build("fan-palms"),m.build("feather-palms"),p.build("blades"),d.build("lawn-tufts"),w.build("fallen-petals"),g.build("dry-leaves"),z.build("herbs"),e0.build("elena-straps")];if(k.vertexCount){const M=new wt(k.build(),e.ironBlack);M.castShadow=!0,M.receiveShadow=!0,r.add(M)}for(const M of E0)M&&r.add(M);const s0=(M,S,I)=>{if(!M.length)return;const D=Uo(M),T=new wt(D,S);T.castShadow=!0,T.receiveShadow=!0,T.name=I,r.add(T)};return s0(P,e.bark,"trunks"),b.length&&s0(b,Mn(new Ye(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),l0.push(...fe),s0(l0,Mn(new Ye(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),s0(E,e.palmBark,"palm-trunks"),s0(q,e.foliageCore,"hedge-cores"),s0(v,e.foliageCore,"foliage-cores"),s0(y,e.soilMound,"soil-mounds"),{group:r,obstacles:B,emitters:H}}function Uo(e){const t=[],o=[],a=[],s=[];for(const n of e){const h=(n.index,n),l=t.length/3,c=h.getAttribute("position"),i=h.getAttribute("normal"),f=h.getAttribute("uv");for(let u=0;u<c.count;u++)t.push(c.getX(u),c.getY(u),c.getZ(u)),i?o.push(i.getX(u),i.getY(u),i.getZ(u)):o.push(0,1,0),f?a.push(f.getX(u),f.getY(u)):a.push(0,0);if(h.index)for(let u=0;u<h.index.count;u++)s.push(h.index.getX(u)+l);else for(let u=0;u<c.count;u++)s.push(l+u);n.dispose()}const r=new ro;return r.setAttribute("position",new n0(t,3)),r.setAttribute("normal",new n0(o,3)),r.setAttribute("uv",new n0(a,2)),r.setIndex(t.length/3>65535?new d1(s,1):new u1(s,1)),r.computeBoundingSphere(),r}let I0=[],ms=[];function ao(e,t,o,a,s=28){const r=new Sa(e.map(([n,h])=>new g0(n,h)),s);return r.translate(t,o,a),r}function pa(e,t,o=0){for(const a of to)if(Bo(a,e,t).d<=a.hw+o)return!0;for(const a of W0)if(U0(a,e,t,o))return!0;return e>Mt.x0-o&&e<Mt.x1+o&&t>Mt.z0-o&&t<Mt.z1+o}function n2(){const e=[];for(const o of to)for(const a of Ki(o,o.front))e.push([V0(a)]);e.push([V0(t0(Fe,-2.6,$0+.01,-nt-.3,nt+.3))]);for(const{side:o,bays:a}of Es)for(const s of a)e.push([V0(t0(Fe,s-cs/2-.04,s+cs/2+.04,o*(nt+.25),o*(nt+Hs+.12)))]);e.push([V0(t0(Fe,c0.a0,c0.a1,-c0.hw,c0.hw))]),e.push([V0(t0(Fe,k0.a0-.01,k0.a1+.3,-1.7-.32,k0.hw+.32))]),e.push([V0(t0(v0,-1,j0+1.05,-Yt-.3,Yt+.3))]),e.push([V0([[Mt.x0,Mt.z0],[Mt.x1,Mt.z0],[Mt.x1,Mt.z1],[Mt.x0,Mt.z1]])]);for(const o of zn)e.push([V0(o)]);e.push([V0(y1)]),e.push([V0(t0(Zs,-.4,4.55,-.6,.6))]),e.push([V0(t0(i0,-1.2,H0+1.3,-1.65,1.65))]);const t=[];for(let o=0;o<20;o++)t.push([-145.08+Math.cos(o/20*Math.PI*2)*3.2,52.69+Math.sin(o/20*Math.PI*2)*3.2]);return e.push([V0(t)]),e}function V0(e){const t=e.map(s=>[s[0],s[1]]),o=t[0],a=t[t.length-1];return(o[0]!==a[0]||o[1]!==a[1])&&t.push([o[0],o[1]]),t}function s1(e,t,o){for(const a of e){if(!Po(t,o,a[0]))continue;let s=!1;for(let r=1;r<a.length;r++)Po(t,o,a[r])&&(s=!0);if(!s)return!0}return!1}function vo(e){return(t,o,a,s,r,n,h)=>{const l=(o+a)/2,c=(s+r)/2,i=e.p[0]+e.d[0]*l+e.n[0]*c,f=e.p[1]+e.d[1]*l+e.n[1]*c;t.obox(i,f,e.d[0],e.d[1],Math.abs(a-o),Math.abs(r-s),n,h)}}function a2(e,t,o,a,s,r){const n=(m,p)=>[t.p[0]+t.d[0]*m+t.n[0]*p,t.p[1]+t.d[1]*m+t.n[1]*p],h=n(o,.02),l=n(a,.02),c=n(a,r),i=n(o,r),f=s-r*.38;e.awning.quad([h[0],s,h[1]],[i[0],f,i[1]],[c[0],f,c[1]],[l[0],s,l[1]]),e.awning.quad([i[0],f,i[1]],[i[0],f-.2,i[1]],[c[0],f-.2,c[1]],[c[0],f,c[1]]);const u=vo(t);for(const m of[o+.05,a-.05])u(e.ironB,m-.01,m+.01,0,r,f-.02,f)}function r2(e,t,o,a,s){const r=vo(t),n=s/2;To(e,r,o,.85,a+.1,a+2.15),r(e.timberDark,o-n,o+n,0,.95,a-.12,a);for(const p of[o-n+.1,o,o+n-.1])r(e.timberDark,p-.05,p+.05,0,.85,a-.3,a-.12);r(e.timber,o-n,o+n,.88,.95,a+.95,a+1);for(let p=o-n+.04;p<=o+n-.03;p+=.12)r(e.ironB,p-.009,p+.009,.9,.92,a,a+.95);for(const p of[-1,1]){r(e.timber,o+p*n-.035,o+p*n+.035,0,.95,a+.95,a+1);for(let d=.08;d<.9;d+=.12)r(e.ironB,o+p*n-.009,o+p*n+.009,d-.009,d+.009,a,a+.95)}const h=(p,d)=>[t.p[0]+t.d[0]*p+t.n[0]*d,t.p[1]+t.d[1]*p+t.n[1]*d],l=a+2.55,c=h(o-n-.15,0),i=h(o+n+.15,0),f=h(o+n+.15,1.15),u=h(o-n-.15,1.15),m=Math.hypot(1.15,.42);e.roof.quadUV([u[0],l-.42,u[1]],[f[0],l-.42,f[1]],[i[0],l,i[1]],[c[0],l,c[1]],[0,0],[s+.3,0],[s+.3,m],[0,m]),e.soffit.quad([c[0],l-.05,c[1]],[i[0],l-.05,i[1]],[f[0],l-.46,f[1]],[u[0],l-.46,u[1]]),r(e.terra,o-n-.15,o+n+.15,1.08,1.15,l-.5,l-.42);for(const p of[-1,1])r(e.timberDark,o+p*(n+.05)-.05,o+p*(n+.05)+.05,0,1.05,l-.5,l-.42),r(e.timberDark,o+p*(n+.05)-.04,o+p*(n+.05)+.04,0,.08,l-1.1,l-.42)}function i2(){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d");t.fillStyle="#eee0c3",t.fillRect(0,0,128,128),t.fillStyle=t.strokeStyle="#142354",t.lineJoin=t.lineCap="round",t.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),t.lineWidth=7,t.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),t.lineWidth=4,t.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),t.fillStyle="#ecdfbd",t.fillRect(77,34,4,3),t.translate(64,64);for(let a=0;a<4;a++)t.rotate(Math.PI/2),t.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const o=new En(e);return o.colorSpace=ya,o.anisotropy=4,St({key:"elena-lion",physical:!0,params:{map:o},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function Qn(e,t,o,a,s=e.pane){const r=a-.51,[n,h]=$(t,o,0);for(const l of[-.077,.077])for(const c of[-.077,.077])ht(e.ironB,t,o+l-.006,o+l+.006,c-.006,c+.006,r,r+.245);if(t===Fe){I0.push(ao([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],n,r+.202,h));for(const[f,u]of[[.252,.132],[.28,.084],[.345,.019]])I0.push(new jo(u,.004,6,24).rotateX(Math.PI/2).translate(n,r+f,h));const l=t0(t,o-.074,o+.074,-.074,.074);for(let f=0;f<l.length;f++){const[u,m]=l[f],[p,d]=l[(f+1)%l.length];s.quad([u,r,m],[p,r,d],[p,r+.244,d],[u,r+.244,m])}e.ironB.horizontal(t0(t,o-.083,o+.083,-.083,.083),r+.244,!1);let c=t0(t,o-.09,o+.09,-.09,.09),i=r-.012;for(const[f,u]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const m=t0(t,o-f,o+f,-f,f);for(let p=0;p<4;++p){const d=(p+1)%4;e.ironB.quad([c[p][0],i,c[p][1]],[c[d][0],i,c[d][1]],[m[d][0],r-u,m[d][1]],[m[p][0],r-u,m[p][1]])}c=m,i=r-u}e.ironB.horizontal(c,i,!1)}else ht(e.pane,t,o-.074,o+.074,-.074,.074,r,r+.245);ht(e.ironB,t,o-.09,o+.09,-.09,.09,r-.012,r+.01),I0.push(ao([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],n,r+.245,h)),t===Fe?I0.push(ao([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],n,r-.07,h)):I0.push(ao([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],n,r-.07,h))}function n1(e,t,o,a,s,r,n,h){const l=[t.d[0]*Math.cos(n)*h+t.n[0]*Math.sin(n),t.d[1]*Math.cos(n)*h+t.n[1]*Math.sin(n)],c=t.p[0]+t.d[0]*o+t.n[0]*.03,i=t.p[1]+t.d[1]*o+t.n[1]*.03,f=c+l[0]*(a/2),u=i+l[1]*(a/2),m=[l[0]*h,l[1]*h];e.timber.obox(f,u,m[0],m[1],a,.035,s,s+.06),e.timber.obox(f,u,m[0],m[1],a,.035,r-.06,r);for(const p of[-1,1])e.timber.obox(f+l[0]*p*(a/2-.025),u+l[1]*p*(a/2-.025),m[0],m[1],.05,.035,s,r);for(let p=s+.08;p<r-.08;p+=.055)e.timber.obox(f,u,m[0],m[1],a-.08,.026,p,p+.035)}function Z0(e,t,o,a,s,r,n,h=e.timber){t(h,o,o+.05,n,n+.035,s,r),t(h,a-.05,a,n,n+.035,s,r),t(h,o,a,n,n+.035,s,s+.06),t(h,o,a,n,n+.035,r-.06,r);for(let c=s+.08;c<r-.08;c+=.055)t(h,o+.04,a-.04,n+.005,n+.035-.004,c,c+.035)}function kn(e,t,o,a,s,r,n,h=!1){const l=a/2+.06,c=.016,i=h?-.005:.01;for(let f=o-l+.05;f<=o+l-.04;f+=.105)t(e.ironG,f-c/2,f+c/2,n-c,n,s-.02,r+.02);for(const f of[s+.05,(s+r)/2,r-.05])t(e.ironG,o-l,o+l,n-c*1.4,n+.004,f-.012,f+.012),t(e.ironG,o-l-.01,o-l+.01,i,n,f-.01,f+.01),t(e.ironG,o+l-.01,o+l+.01,i,n,f-.01,f+.01);if(h)for(const f of[o-l,o+l])t(e.ironG,f-.008,f+.008,n-c,n,s-.02,r+.02);else for(let f=s+.2;f<r-.1;f+=.3)t(e.ironG,o-l-.008,o-l+.008,.02,n,f-.008,f+.008),t(e.ironG,o+l-.008,o+l+.008,.02,n,f-.008,f+.008);t(e.painted,o-l-.08,o+l+.08,0,n+.07,r+.03,r+.1),t(e.painted,o-l-.04,o+l+.04,0,n+.04,r+.1,r+.15),t(e.terra,o-l-.05,o+l+.05,0,n+.05,s-.1,s-.03)}let vn=[];function U1(e,t,o,a){e({obox:(r,n,h,l,c,i,f)=>vn.push([r,n,f,a])},t-.01,t+.01,0,.002,o,o+.01)}function To(e,t,o,a,s,r){const n=a/2;U1(t,o,s-.11,n+.08);const h=.17;t(e.glass,o-n,o+n,-.02,.006,s,r),t(e.painted,o-n-.12,o-n,0,h,s-.02,r+.12),t(e.painted,o+n,o+n+.12,0,h,s-.02,r+.12),t(e.painted,o-n-.12,o+n+.12,0,h,r,r+.12),t(e.painted,o-n-.17,o+n+.17,0,h-.03,r+.12,r+.17),t(e.timberDark,o-.02,o+.02,0,.02,s,r),t(e.timberDark,o-n,o+n,0,.02,s+(r-s)*.62,s+(r-s)*.62+.04),t(e.terra,o-n-.14,o+n+.14,0,h+.07,s-.06,s),t(e.painted,o-n-.1,o+n+.1,0,h-.02,s-.11,s-.06)}function c2(e,t,o,a,s){const r=a/2,n=2.12,h=s()<.7?e.timber:e.timberDark;t(h,o-r,o+r,-.04,0,0,n);const l=a>1.15?2:1,c=a/l;for(let i=0;i<l;i++){const f=o-r+i*c;for(let u=0;u<3;u++){const m=.18+u*.64;t(h,f+.09,f+c-.09,0,.022,m,m+.52)}t(e.ironB,f+c*(i===0?.85:.15)-.015,f+c*(i===0?.85:.15)+.015,0,.06,1,1.06)}t(e.timberDark,o-r-.09,o-r,-.04,.1,0,n+.09),t(e.timberDark,o+r,o+r+.09,-.04,.1,0,n+.09),t(e.timberDark,o-r-.09,o+r+.09,-.04,.1,n,n+.09),t(e.painted,o-r-.24,o-r-.09,0,.2,0,n+.24),t(e.painted,o+r+.09,o+r+.24,0,.2,0,n+.24),t(e.painted,o-r-.24,o+r+.24,0,.2,n+.09,n+.24),t(e.terra,o-r-.05,o+r+.05,0,.34,0,.11),t(e.ceramic,o+r+.32,o+r+.54,0,.015,1.55,1.72),t(e.coir,o-r+.08,o+r-.08,.36,.86,0,.018),t(e.timberDark,o-r+.06,o+r-.06,.34,.36,0,.02),t(e.painted,o-r-.4,o-r-.32,0,.025,1.18,1.28),t(e.painted,o-r-.385,o-r-.335,0,.012,1.28,2.2),s()<.55&&(t(e.ironG,o+r+.3,o+r+.58,0,.1,1,1.32),U1(t,o+r+.44,1,.13),t(e.ironB,o+r+.34,o+r+.54,.1,.106,1.24,1.26))}function $1(e,t,o,a){t(e.painted,o-.13,o+.13,0,.03,a-.08,a+.08);for(let s=-2;s<=2;s++)t(e.ironB,o-.1,o+.1,0,.035,a+s*.028-.006,a+s*.028+.006)}function ma(e,t,o,a){t(e.painted,o-.045,o+.045,.04,.13,.12,a-.15);for(let s=.6;s<a-.3;s+=1.2)t(e.ironB,o-.06,o+.06,0,.05,s,s+.03);t(e.painted,o-.05,o+.12,.04,.16,0,.14),t(e.painted,o-.11,o+.11,0,.2,a-.22,a-.12),t(e.painted,o+.16,o+.42,0,.09,.55,.88)}function B1(e,t){if(Math.hypot(e[0]+158.36,e[1]-52.25)<.001&&Math.hypot(t[0]+161.82,t[1]-54.33)<.001)return"loggia";if(Math.hypot(e[0]+154.24,e[1]-50.96)<.001&&Math.hypot(t[0]+157.84,t[1]-53.13)<.001)return"casements"}function l2(e,t,o){const a=vo(t),s=(m,p,d=0)=>[t.p[0]+m*t.d[0]+d*t.n[0],p,t.p[1]+m*t.d[1]+d*t.n[1]],r=o?3.01:3.45,n=o?5.035:4.62,h=.1,l=-.17,c=o?.84:.76,i=o?.11:.98,f=i+c+(o?.3:.18),u=(m,p,d,v=d,y=t.H)=>{e.stucco.quadUV(s(p,v),s(m,d),s(m,y),s(p,y),[t.len-p,v],[t.len-m,d],[t.len-m,y],[t.len-p,y])};u(0,t.len,-.02,-.02,r),u(0,i,r),u(i+c,f,r),u(f+c,t.len,r);for(const m of[i,f]){const p=m+c;e.stucco.quad(s(m,r,l),s(m,r),s(m,n),s(m,n,l)),e.stucco.quad(s(p,r),s(p,r,l),s(p,n,l),s(p,n)),a(e.painted,m,p,l,.018,r-.036,r),e.painted.quad(s(m,r-.036),s(m,r-.036,.018),s(p,r-.036,.018),s(p,r-.036));const d=g=>n+4*h*g*(1-g);for(let g=0;g<12;g++){const z=m+c*g/12,A=m+c*(g+1)/12,k=d(g/12),P=d((g+1)/12);u(z,A,k,P),e.stucco.quad(s(z,k,l),s(z,k),s(A,P),s(A,P,l)),e.timberDark.quad(s(A,n-.04,l),s(z,n-.04,l),s(z,k,l),s(A,P,l))}e.glass.quad(s(p,r,l),s(m,r,l),s(m,n-.04,l),s(p,n-.04,l)),a(e.timberDark,m,p,l,-.08,n-.055,n-.024),e.timberDark.quad(s(m,n-.055,l),s(m,n-.055,-.08),s(p,n-.055,-.08),s(p,n-.055,l));for(const g of[m,p-.032])a(e.timberDark,g,g+.032,l,-.08,r,n-.055);const v=o?.385:.345,y=r+.014,w=n-.059;for(const g of[!1,!0]){const z=!o&&g&&m===i?80*Math.PI/180:0,A=Math.cos(z),k=Math.sin(z),P=g?p-.033-v*A:m+.033,b=-.073+v*k,E=(F,O,oe)=>s(P+F*A+oe*k,O,b-F*k+oe*A),[q,,B]=E(0,0,0),H=vo({p:[q,B],d:[t.d[0]*A-t.n[0]*k,t.d[1]*A-t.n[1]*k],n:[t.n[0]*A+t.d[0]*k,t.n[1]*A+t.d[1]*k]}),L=g?p-.033:m+.033;for(const F of[y+.12,w-.17])a(e.ironB,L-.011,L+.011,-.092,-.052,F,F+.05);const G=.036,ie=(F,O,oe,ne)=>{H(e.timber,F,O,-.019,.019,oe,ne),e.timber.quad(E(F,oe,-.019),E(F,oe,.019),E(O,oe,.019),E(O,oe,-.019))};ie(0,G,y,w),ie(v-G,v,y,w);const ve=(y+w)/2,me=o?21:11;for(const[F,O]of[[y,y+.05],[ve-.03,ve+.03],[w-.05,w]])ie(G,v-G,F,O);for(const F of[y+.05,ve+.03])for(let O=0;O<me;O++){const oe=F+.003+O*(o?.0425:.041),ne=G,je=v-G;e.timber.quad(E(je,oe,.015),E(ne,oe,.015),E(ne,oe+.032,-.014),E(je,oe+.032,-.014)),e.timberDark.quad(E(ne,oe,.015),E(je,oe,.015),E(je,oe+.026,-.014),E(ne,oe+.026,-.014)),e.timberDark.quad(E(ne,oe+.026,-.014),E(je,oe+.026,-.014),E(je,oe+.032,-.014),E(ne,oe+.032,-.014))}}}}function h2(e,t){const o=vo(t),a=(w,g,z)=>[t.p[0]+w*t.d[0]+z*t.n[0],g,t.p[1]+w*t.d[1]+z*t.n[1]],s=(w,g,z,A,k,P,b)=>{o(w,g,z,A,k,P,b),w.quad(a(g,P,A),a(g,P,k),a(z,P,k),a(z,P,A))},r=2.96,n=5.16,h=t.len-.095,l=w=>t.len-.126*w,c=(w,g,z)=>{const A=G=>[a(0,G,0),a(t.len,G,0),a(l(.945),G,.945),a(0,G,.945)],[k,P,b,E]=A(g),[q,B,H,L]=A(z);w.quad(k,E,b,P),w.quad(q,B,H,L),w.quad(b,E,L,H),w.quad(E,k,q,L),w.quad(P,b,H,B)};c(e.painted,r-.17,r-.025),c(e.terra,r-.025,r),s(e.timberDark,0,h,.77,.895,n,n+.105),s(e.painted,0,h,.79,.946,n+.105,n+.21),s(e.painted,0,h,.93,.967,n+.116,n+.139);const i=[.19,1.31,2.52,h-.19];for(const w of i){s(e.timber,w-.05,w+.05,.78,.88,r,n-.068);for(const[g,z]of[[-.068,.079],[-.043,.114],[-.018,.15]])s(e.timberDark,w-z,w+z,.763,.895,n+g,n+Math.min(0,g+.025))}const f=(w,g)=>{s(e.timber,w,g,.803,.863,r+.845,r+.89),s(e.timber,w,g,.807,.859,r+.055,r+.09);const z=Math.ceil((g-w)/.115);for(let A=1;A<z;A++){const k=w+(g-w)*A/z;o(e.timberDark,k-.012,k+.012,.818,.848,r+.09,r+.845)}};let u=0;for(const w of i)f(u,w-.05),u=w+.05;f(u,h);const m=.99,p=t.H-.09,d=n+.21,v=w=>a(w*t.len/l(m),p-.085,0),y=w=>a(w,d-.085,m);e.soffit.quad(v(0),y(0),y(l(m)),v(l(m)));for(let w=0;w<17;w++){const g=l(m)/17,z=A=>.038*(1-Math.cos(A*Math.PI/3));for(let A=0;A<6;A++){const k=(w+A/6)*g,P=(w+(A+1)/6)*g,b=z(A),E=z(A+1),q=a(k*t.len/l(m),p+b,0),B=a(P*t.len/l(m),p+E,0),H=a(P,d+E,m),L=a(k,d+b,m);e.eaveClay.quad(q,B,H,L);const G=a(k,d+b-.032,m),ie=a(P,d+E-.032,m);e.eaveClay.quad(ie,G,L,H),e.painted.quad(y(P),y(k),G,ie),!w&&!A&&e.painted.quad(y(k),v(k),q,L),w===16&&A===5&&e.painted.quad(v(P),y(P),H,B)}}}function f2(e,t,o){const a=vo(t),s=t.len;if(s<2.4)return;const r=Math.max(1,Math.floor((s-.6)/2.7)),n=s/r,h=w1.some(({facade:c})=>[t.p,t.q].every(([i,f])=>c.some(([u,m])=>Math.hypot(i-u,f-m)<.001))),l=t.H>4.5;for(let c=0;c<r;c++){const i=n*(c+.5),f=o(),u=f<.62&&o()<.55;if(!h&&f<.62?(To(e,a,i,.8,1,2),u?(Z0(e,a,i-.41,i-.01,1.01,1.99,.03,e.shutterG),Z0(e,a,i+.01,i+.41,1.01,1.99,.03,e.shutterG)):(Z0(e,a,i-.98,i-.56,1.01,1.99,0,e.shutterG),Z0(e,a,i+.56,i+.98,1.01,1.99,0,e.shutterG))):!h&&f<.8&&(To(e,a,i,.5,1.45,1.95),kn(e,a,i,.5,1.45,1.95,.1)),l&&o()<.85){const m=o()<.5;B1(t.p,t.q)||(To(e,a,i,.8,3.55,4.75),m?(Z0(e,a,i-.98,i-.56,3.56,4.74,0,e.shutterG),Z0(e,a,i+.56,i+.98,3.56,4.74,0,e.shutterG)):(Z0(e,a,i-.41,i-.01,3.56,4.74,.03,e.timber),Z0(e,a,i+.01,i+.41,3.56,4.74,.03,e.timber)))}o()<.3&&$1(e,a,i+.9,.3)}s>3&&o()<.6&&ma(e,a,s-.25,t.H)}function d2(e,t,o,a,s){e.stucco.obox(t,o,1,0,.6,.48,a,a+s),e.painted.obox(t,o,1,0,.7,.58,a+s,a+s+.06);for(const r of[-1,1])e.painted.obox(t+r*.24,o,1,0,.1,.4,a+s+.06,a+s+.3);e.terra.obox(t,o,1,0,.8,.66,a+s+.3,a+s+.36),e.roof.obox(t,o,1,0,.74,.6,a+s+.36,a+s+.44)}function u2(e,t,o,a){To(e,t,o,.85,a+.1,a+2.15),t(e.painted,o-.85,o+.85,0,.55,a-.1,a),t(e.ironB,o-.85,o+.85,.5,.54,a+.92,a+.96);for(let s=o-.82;s<=o+.83;s+=.11)t(e.ironB,s-.007,s+.007,.515,.53,a,a+.93);t(e.ironB,o-.86,o-.84,0,.54,a+.92,a+.96),t(e.ironB,o+.84,o+.86,0,.54,a+.92,a+.96)}function p2(e,t,o,a,s,r){t(e.ironB,o-.015,o+.015,0,.26,a+.33,a+.36),t(e.ironB,o-.04,o+.04,0,.02,a+.2,a+.42),t(e.lantern,o-.07,o+.07,.17,.31,a,a+.28),t(e.ironB,o-.095,o+.095,.145,.335,a+.28,a+.33),t(e.ironB,o-.05,o+.05,.19,.29,a+.33,a+.38),t(e.ironB,o-.08,o+.08,.16,.32,a-.04,a);const n=r.p[0]+r.d[0]*o+r.n[0]*.24,h=r.p[1]+r.d[1]*o+r.n[1]*.24;s.push({x:n,y:a+.14,z:h,hanging:!1})}function m2(e,t,o,a,s,r){const{at:n,y:h}=un.lamp,l=h-.12,c=h+.27,i=vo(t),f=(P,b,E)=>[t.p[0]+t.d[0]*(n+P)+t.n[0]*b,E,t.p[1]+t.d[1]*(n+P)+t.n[1]*b],[u,,m]=f(0,r,l);i(e.ironB,n-.05,n+.05,0,.025,l-.32,l-.035),i(e.ironB,n-.014,n+.014,.022,r+.012,l-.109,l-.085);const p=[[.018,-.29],[r-.16,-.2],[r-.04,-.13],[r,-.16],[r-.025,-.22],[r-.076,-.2],[r-.056,-.17]].map(([P,b])=>new j(...f(0,P,l+b)));I0.push(new Bs(new Os(p),24,.011,6,!1)),I0.push(ao([[.016,0],[.025,.015],[.025,.057],[.044,.079]],u,l-.104,m));const d=new yt,v=(P,b)=>[f(-P,r-P,b),f(P,r-P,b),f(P,r+P,b),f(-P,r+P,b)],y=v(.079,l),w=v(.142,c),g=v(.167,c+.03),z=v(.063,c+.164);for(let P=0;P<4;P++){const b=(P+1)%4;d.quad(y[P],y[b],w[b],w[P]),e.ironB.quad(g[P],g[b],z[b],z[P]);const E=new Mr(new j(...y[P]),new j(...w[P]));I0.push(new Bs(E,1,.012,6,!1))}for(const[P,b,E]of[[.092,l-.026,l],[.17,c,c+.03],[.066,c+.164,c+.195]])i(e.ironB,n-P,n+P,r-P,r+P,b,E);I0.push(ao([[.035,0],[.034,.01],[.013,.026],[0,.04]],u,c+.195,m));const A=new wt(d.build(),St({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:io},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));A.name="elena-corner-frost",A.receiveShadow=!0;const k=new wt(ao([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],u,l,m,12),a.ceramicWhite);k.name="elena-corner-unlit-globe",o.add(A,k),s.push({x:u,y:l+.11,z:m,hanging:!1})}function v2(e,t,o,a){const s=vo(t),r=t.len;if(r<1.4)return;const n=Math.max(1,Math.floor((r-.6)/2.5)),h=r/n,l=t.H>4.5;for(let c=0;c<n;c++){const i=h*(c+.5),f=o();if(f<.42?(To(e,s,i,.95,.85,1.95),o()<.6&&(Z0(e,s,i-.46,i-.01,.86,1.94,.008),Z0(e,s,i+.01,i+.46,.86,1.94,.008)),kn(e,s,i,.95,.85,1.95,.26),o()<.5&&$1(e,s,i+.85,.32)):f<.62?c2(e,s,i,o()<.5?1:1.4,o):f<.78&&(To(e,s,i,.6,1.25,1.85),kn(e,s,i,.6,1.25,1.85,.12)),t.kind==="pool"&&f<.78&&o()<.6&&a2(e,t,i-Math.min(1,h*.42),i+Math.min(1,h*.42),2.45,1.15),l&&t.kind==="pool"&&o()<.5)r2(e,t,i,3.3,Math.min(1.9,h*.8));else if(l){const u=o();if(u<.55){To(e,s,i,.9,3.55,4.85);const m=a1(o)*1.3+.15,p=a1(o)*1.3+.15;n1(e,t,i-.58,.46,3.55,4.85,Math.PI-m,1),n1(e,t,i+.58,.46,3.55,4.85,p,1)}else u<.75?u2(e,s,i,3.3):u<.85&&(To(e,s,i,.9,3.55,4.85),Z0(e,s,i-.46,i-.01,3.56,4.84,.06),Z0(e,s,i+.01,i+.46,3.56,4.84,.06))}c%3===1&&o()<.7&&p2(e,s,Math.min(r-.3,i+h*.5),2.25,a,t)}r>3&&o()<.75&&ma(e,s,.25,t.H),r>7&&o()<.5&&ma(e,s,r-.25,t.H)}function a1(e){return e()}function g2(e,t){const o=vo(t);o(e.stucco,-.02,t.len+.02,-.22,0,t.H,t.H+.55),o(e.painted,-.04,t.len+.04,-.25,.04,t.H+.55,t.H+.62)}function Is(e,t,o=1){const s=Math.max(.7,Math.min(2.2,o)),r=(.55+s)*.4,n=t.H-.06,h=(p,d)=>[t.p[0]+t.d[0]*p+t.n[0]*d,t.p[1]+t.d[1]*p+t.n[1]*d],l=h(-.05,.55),c=h(t.len+.05,.55),i=h(t.len+.05,-s),f=h(-.05,-s),u=Math.hypot(.55+s,r);e.roof.quadUV([l[0],n,l[1]],[c[0],n,c[1]],[i[0],n+r,i[1]],[f[0],n+r,f[1]],[0,0],[t.len+.1,0],[t.len+.1,u],[0,u]),e.soffit.quad([c[0],n-.05,c[1]],[l[0],n-.05,l[1]],[f[0],n+r-.05,f[1]],[i[0],n+r-.05,i[1]]),e.soffit.quad([l[0],n-.05,l[1]],[c[0],n-.05,c[1]],[i[0],n+r-.05,i[1]],[f[0],n+r-.05,f[1]]);const m=vo(t);for(let p=.18;p<t.len-.1;p+=.5)m(e.timberDark,p-.04,p+.04,0,.55-.12,n-.13,n-.05);m(e.timberDark,-.05,t.len+.05,.55-.08,.55-.02,n-.12,n-.02),m(e.eaveClay,-.05,t.len+.05,.55-.05,.55+.035,n-.025,n+.06);{const[p,d]=[t.p[0]+t.n[0]*.5800000000000001,t.p[1]+t.n[1]*.5800000000000001];for(let v=.1;v<0;v+=.21){const y=new D0(.036,.04,.05,12,1,!1);y.rotateX(Math.PI/2),y.rotateY(Math.atan2(t.n[0],t.n[1])),y.translate(p+t.d[0]*v-t.n[0]*.028,n+.018,d+t.d[1]*v-t.n[1]*.028),ms.push(y)}}m(e.stucco,-.05,t.len+.05,-s-.14,-s+.02,t.H-.1,n+r),m(e.terra,-.06,t.len+.06,-s-.12,-s+.1,n+r-.02,n+r+.07),m(e.terra,-.06,t.len+.06,-s-.08,-s+.06,n+r+.07,n+r+.12);for(const p of[-.05,t.len+.05]){const d=h(p,.55),v=h(p,-s);e.stucco.quad([d[0],n-.05,d[1]],[v[0],n-.05,v[1]],[v[0],n+r-.03,v[1]],[d[0],n-.03,d[1]]),e.stucco.quad([d[0],n-.03,d[1]],[v[0],n+r-.03,v[1]],[v[0],n-.05,v[1]],[d[0],n-.05,d[1]])}}function Oo(e,t,o,a,s,r,n,h){const l=new Wo;l.moveTo(-o,a),l.lineTo(-r,a),l.lineTo(-r,n),l.absarc(0,n,r,Math.PI,0,!0),l.lineTo(r,a),l.lineTo(o,a),l.lineTo(o,s),l.lineTo(-o,s),l.lineTo(-o,a);const c=new Jo(l,{depth:h,bevelEnabled:!1,curveSegments:28}),[i,f]=$(e,t,0),u=new A0().makeBasis(new j(e.az,0,-e.ax),new j(0,1,0),new j(e.ax,0,e.az));return u.setPosition(i,0,f),c.applyMatrix4(u),c}function ht(e,t,o,a,s,r,n,h){const[l,c]=$(t,(o+a)/2,(s+r)/2);e.obox(l,c,t.ax,t.az,a-o,r-s,n,h)}function w2(e){const t=new yt,o=new O0;o.name="architecture";const a=new yt,s={stucco:new yt,painted:new yt,glass:new yt,timber:new yt,timberDark:new yt,ironG:new yt,ironB:new yt,terra:new yt,eaveClay:new yt,roof:new yt,lantern:new yt,ceramic:new yt,rubber:new yt,soffit:new yt,pane:new yt,awning:new yt,shutterG:new yt,coir:new yt,hose:new yt},r=[],n=[],h=[],l=[],c=Kt(m0.origin,m0.along),i=[];I0=[],ms=[],vn=[];const f=n2();for(const W of Hr)f.push([V0(W)]);const u=Vn.filter(W=>!W.passage||W.passage==="Calle Elena covered walkway").map(W=>[V0(W.ring),...W.holes.map(V0)]);let m=[];try{m=Da.difference(Da.union(u[0],...u.slice(1)),...f)}catch(W){console.warn("pilot: clipping failed",W),m=u.map(X=>X)}const p=(W,X)=>{for(const se of Vn)if(Po(W,X,se.ring)){const fe=Yo(se.id)/4294967296;return se.floors>=2?5.75+fe*.5:se.floors===1?3.15+fe*.3:2.6}return 5.9};for(const W of m){const X=W[0];if(Math.abs(pn(X))<1.5)continue;let se=0,fe=0;for(const Me of X)se+=Me[0],fe+=Me[1];se/=X.length,fe/=X.length;let ye=p(se,fe);if(!Po(se,fe,X)){const Me=X[0],Se=X[1];ye=p((Me[0]+Se[0])/2+.01,(Me[1]+Se[1])/2+.01)}s.stucco.seed=Yo(String(se.toFixed(1)))%997/997;const de=We(Yo(se.toFixed(1)+"/"+fe.toFixed(1)))()<.62,we=W.map((Me,Se)=>{const Ae=Me.slice(0,-1),qe=pn(Ae);return(Se===0?qe>0:qe<0)?Ae:Ae.slice().reverse()});for(const Me of we)for(let Se=0;Se<Me.length;Se++){const Ae=Me[Se],qe=Me[(Se+1)%Me.length],N=qe[0]-Ae[0],Y=qe[1]-Ae[1],ge=Math.hypot(N,Y);if(ge<.05)continue;const De=[N/ge,Y/ge],pe=[De[1],-De[0]],[Ge,tt]=ot(z0,(Ae[0]+qe[0])/2,(Ae[1]+qe[1])/2),dt=Ge>-2&&Ge<32&&Math.abs(tt)<12?a:s.stucco,ut=B1(Ae,qe);ut?l2(s,{p:Ae,d:De,n:pe,len:ge,H:ye},ut==="loggia"):dt.quad([qe[0],-.02,qe[1]],[Ae[0],-.02,Ae[1]],[Ae[0],ye,Ae[1]],[qe[0],ye,qe[1]],0,-.02);const lt=(Ae[0]+qe[0])/2+pe[0]*.5,be=(Ae[1]+qe[1])/2+pe[1]*.5;if(Or(lt,be))continue;let Te="back";for(const Ue of to)Bo(Ue,lt,be).d<Ue.front+.6&&(Te="lane");lt>Mt.x0&&lt<Mt.x1&&be>Mt.z0&&be<Mt.z1&&(Te="pool");{const Ue=be>68?la:ca,rt=Ue[0]-lt,et=Ue[1]-be,it=Math.hypot(rt,et);Te==="back"&&it<30&&(rt*pe[0]+et*pe[1])/it>.55&&ge>2.5&&(Te="pool")}const Ne=U0(W0[0],lt,be,.6)||U0(W0[1],lt,be,.8)||U0(W0[3],lt,be,.8);Ne&&(Te="back");const Ce=Wr(lt,be)?lo([...Object.values(s).map(Ue=>Ue.idx),I0,ms,n,vn]):void 0,Be={p:Ae,q:qe,d:De,n:pe,len:ge,H:ye,kind:Te};let He=.2;{const Ue=(Ae[0]+qe[0])/2,rt=(Ae[1]+qe[1])/2;for(;He<8&&Po(Ue-pe[0]*He,rt-pe[1]*He,X);)He+=.2}if(Te==="back"&&!Ne&&Me===we[0]&&ge>2.4){const Ue=(Ae[0]+qe[0])/2+pe[0]*1.6,rt=(Ae[1]+qe[1])/2+pe[1]*1.6;let it=Ue>Ws.x0-12&&Ue<Ws.x1+12&&rt>Ws.z0-12&&rt<Ws.z1+12&&!s1(m,Ue,rt);for(const Ke of W0)U0(Ke,Ue,rt,.6)&&(it=!1);it&&f2(s,Be,We(Yo("b"+Ae[0].toFixed(2)+","+Ae[1].toFixed(2))))}if(Te==="lane"||Te==="pool"){const Ue=We(Yo(Ae[0].toFixed(2)+","+Ae[1].toFixed(2)));v2(s,Be,Ue,n),Ue()<.35&&ge>2&&h.push({p:Ae,q:qe,n:pe,top:Math.min(ye,3.2)})}Se<0||Me!==we[0]||(de||Te==="lane"||Te==="pool"?ge>.8&&Is(s,Be,He/2-.05):ut==="loggia"?h2(s,Be):ge>.3&&g2(s,Be)),Ce==null||Ce()}if(de&&Math.abs(pn(X))>28&&Po(se,fe,X)){const Me=We(Yo("ch"+se.toFixed(1))),Se=se+(Me()-.5)*1.5,Ae=fe+(Me()-.5)*1.5;Po(Se,Ae,X)&&d2(s,Se,Ae,ye-.1,1.7+Me()*.5)}try{s.painted.horizontal(we[0],ye,!0,void 0,we.slice(1))}catch{}}const d=Fe,v=6.15,y=$0;s.painted.horizontal(t0(d,0,y,-nt-.26,nt+.26),Eo,!1),ht(s.stucco,d,0,y,-nt-.3,nt+.3,Eo,v);const{risers:w,rampLength:g,rampAcross:z}=q0.level,A=(W,X,se,fe)=>{const ye=t0(d,W,X,se,fe);for(let de=0;de<4;de++){const[we,Me]=ye[de],[Se,Ae]=ye[(de+1)%4];s.terra.quad([we,0,Me],[we,Le,Me],[Se,Le,Ae],[Se,0,Ae])}s.terra.horizontal(ye,0,!1)};A(w[2]+.04,y,-nt,z[0]),A(q0.level.rampLength,y,z[0],nt),A(c0.a0,c0.a1,-c0.hw,c0.hw);const k=Le/w.length;for(let W=0;W<2;W++){const X=w[W];ht(s.painted,d,X,w[W+1],-nt,z[0],0,(W+1)*k-.03),ht(s.terra,d,X+.04,w[W+1],-nt,z[0],(W+1)*k-.03,(W+1)*k),ht(s.painted,d,X,X+.04,-nt,z[0],(W+1)*k-.03,(W+1)*k+.004)}ht(s.painted,d,w[2],w[2]+.04,-nt,z[0],0,Le+.004);{const W=z[0],X=nt,se=$(d,0,W),fe=$(d,0,X),ye=$(d,g,W),de=$(d,g,X);s.rubber.quad([se[0],.005,se[1]],[fe[0],.005,fe[1]],[de[0],Le,de[1]],[ye[0],Le,ye[1]]),s.painted.quad([se[0],0,se[1]],[ye[0],0,ye[1]],[ye[0],Le,ye[1]],[se[0],.005,se[1]])}const P=[];P.push(Oo(d,-.3,nt+.3,0,v,nt-.05,1.72,.3)),P.push(Oo(d,y-.3,nt+.3,Le-.01,v,1.15,Le+1.42,.32));for(const[W,X]of[[y-.36,y-.3],[y+.02,y+.08]])for(const se of[-1,1]){const fe=se<0?-nt:1.15,ye=se<0?-1.15:nt;ht(s.painted,d,W,X,fe,ye,Le+1.37,Le+1.45),s.painted.horizontal(t0(d,W,X,fe,ye),Le+1.37,!1)}for(const W of[-1,1])ht(s.painted,d,y-.36,y+.08,W*1.15-.04,W*1.15+.04,Le+1.37,Le+1.45);for(const W of[-1,1])ht(s.painted,d,-.36,-.28,W*(nt-.05),W*(nt+.3),1.67,1.75);const b=c0;ht(s.stucco,d,b.a0,b.a1+.3,-b.hw-.3,-b.hw,0,3.4);const E=(W,X,se,fe,ye,de,we)=>{const Me=ye>0?Math.min(se,b.a1-.205):se;ht(W,d,X,Me,b.hw-ye,b.hw-fe,de,we),de>0&&W.horizontal(t0(d,X,Me,b.hw-ye,b.hw-fe),de,!1)},q=.165;E(s.stucco,b.a0,b.a1+.3,-.3,-q,0,3.4);let B=b.a0;for(const[W,X,se,fe]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const ye=W-X,de=W+X;E(s.stucco,B,ye,-q,0,0,3.4),E(s.terra,ye,de,-q,0,0,Le+.04);const we=new Wo;we.moveTo(-X,se),we.quadraticCurveTo(0,se+2*fe,X,se),we.lineTo(X,3.4),we.lineTo(-X,3.4),we.closePath();const Me=new Jo(we,{depth:q,bevelEnabled:!1,curveSegments:16}),[Se,Ae]=$(d,W,b.hw);Me.applyMatrix4(new A0().makeBasis(new j(d.ax,0,d.az),new j(0,1,0),new j(d.cx,0,d.cz)).setPosition(Se,0,Ae)),P.push(Me);for(let qe=0;qe<8;qe++){const N=1.38+.084*qe;E(s.ceramic,W-.04,W+.04,-q,-q+.012,N,N+.081)}B=de}E(s.painted,11.4,12.16,0,.07,2.52,2.63),E(s.painted,11.36,12.17,0,.1,2.63,2.68),E(s.stucco,B,12.33,-q,0,0,3.4),E(s.stucco,12.71,b.a1+.3,-q,0,0,3.4),E(s.stucco,12.33,12.71,-q,0,0,.82),E(s.stucco,12.33,12.71,-q,0,2.46,3.4),E(s.timberDark,12.33,12.71,-q,-.12,.82,2.46),kn(s,E,12.52,.38,.85,2.43,.095,!0);const H=Cs.opening/2+Cs.pierWidth/2,L=.075,G=H-Cs.pierWidth/2,ie=(G+L)/2,ve=Le+2,me=ve-Le-.06,F=me/2,O=b.a1;for(const W of[-H,0,H]){const X=W===0?L:Cs.pierWidth/2;ht(s.painted,d,O-.13,O+.13,W-X,W+X,Le,ve),ht(s.painted,d,O-.17,O+.17,W-X-.04,W+X+.04,ve-.055,ve)}const oe=(W,X,se,fe,ye,de)=>{const we=Me=>{const Se=Math.abs(Me),Ae=Se<fe?Se/fe:1+(Se-fe)/(se-fe);return ye+de*(.74-.26*Math.cos(Ae*Math.PI))};for(const Me of[!1,!0]){const Se=new Wo,Ae=Me?.36:.28;Se.moveTo(-se,Me?we(-se)-.044:ye);for(let ge=1;ge<=24;ge++){const De=se*(ge/12-1);Se.lineTo(De,Me?we(De)-.044:ye)}for(let ge=24;ge>=0;ge--){const De=se*(ge/12-1);Se.lineTo(De,we(De)-(Me?0:.044))}Se.closePath();const qe=new Jo(Se,{depth:Ae,bevelEnabled:!1}),[N,Y]=$(d,W-Ae/2,X);qe.applyMatrix4(new A0().makeBasis(new j(-d.cx,0,-d.cz),new j(0,1,0),new j(d.ax,0,d.az)).setPosition(N,0,Y)),P.push(qe)}};oe(O,0,b.hw,ie,ve,.16);for(const W of[-1,1]){const X=W*ie,se=(G-L)/2,fe=X-.0425,ye=X+.0425,de=ve+.014;ht(s.ironB,d,O-.151,O-.138,fe,ye,de,de+.08),s.ironB.horizontal(t0(d,O-.151,O-.138,fe,ye),de,!1);const we=(Ae,qe,N,Y)=>ht(s.ironB,d,O-qe,O+qe,X+Ae-qe,X+Ae+qe,Le+N,Le+Y);for(const Ae of[-1,1]){we(Ae*(se-.02),.019,.05,me);const qe=Ae*(se-.02)*.63;we(qe,.011,.05,F-.042),we(qe,.011,F+.042,me);const[N,Y]=$(d,O,X+qe),ge=new jo(.045,.01,6,16);ge.rotateY(Math.atan2(-d.cz,d.cx)).translate(N,Le+F,Y),I0.push(ge),we(Ae*(se-.02)*.31,.009,.05,me);for(const De of[-1,1]){const pe=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([Ge,tt])=>{const[dt,ut]=$(d,O,X+Ae*Ge);return new j(dt,Le+F+De*tt,ut)});I0.push(new Bs(new Os(pe),14,.007,5,!1))}}we(0,.01,.05,me);const Me=X+W*(se-.02),Se=X-W*(se-.055);ht(s.ironB,d,O-.041,O+.029,Se-.05,Se+.05,Le+F-.15,Le+F+.025);for(const Ae of[.17,me-.405]){ht(s.ironB,d,O-.031,O+.031,Me-.049,Me+.049,Le+Ae,Le+Ae+.045);const[qe,N]=$(d,O-.028,Me);I0.push(ao([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],qe,Le+Ae-.02,N,10))}for(const Ae of[.05,me-.045])ht(s.ironB,d,O-.034,O+.034,X-se,X+se,Le+Ae,Le+Ae+.045)}const ne=k0,je=Le+2.25;for(const W of[-1,1]){const X=(ye,de,we,Me,Se,Ae,qe)=>ht(ye,d,de,we,W>0?Me:-Se,W>0?Se:-Me,Ae,qe);X(s.stucco,ne.a0,ne.a1+.3,ne.hw,ne.hw+.3,0,je),X(s.painted,ne.a0,ne.a1+.3,ne.hw-.04,ne.hw+.34,je,je+.07),X(s.painted,ne.a0+.3,ne.a1-.3,ne.path,ne.path+.1,Le,Le+.16);const se=$(d,W>0?ne.a0+.4:ne.a1-.4,W*ne.hw),fe=$(d,W>0?ne.a1-.4:ne.a0+.4,W*ne.hw);h.push({p:se,q:fe,n:[-d.cx*W,-d.cz*W],top:je+.05});for(let ye=ne.a0+.6;ye<ne.a1-.4;ye+=.6){const[de,we]=$(d,ye,W*(ne.path+ne.hw)/2+W*.05);l.push({x:de,z:we,nx:d.cx*W,nz:d.cz*W,width:ne.hw-ne.path-.12,lane:"garden",s:ye})}}for(const W of[-1,1]){const X=(ye,de,we,Me,Se,Ae,qe)=>ht(ye,d,de,we,W>0?Me:-Se,W>0?Se:-Me,Ae,qe);X(s.stucco,b.a0,b.a1+.3,b.hw,b.hw+.3,3.4,6.14),X(s.painted,b.a0,b.a1+.32,b.hw-.025,b.hw+.32,6.14,6.22),X(s.stucco,b.a1+.1,b.a1+.3,b.hw+.3,ne.hw,0,6.14),X(s.painted,b.a1+.08,b.a1+.32,b.hw+.32,ne.hw,6.14,6.22),X(s.stucco,ne.a0,ne.a1+.3,ne.hw,ne.hw+.3,je+.07,6.14),X(s.painted,ne.a0,ne.a1+.3,ne.hw-.025,ne.hw+.32,6.14,6.22);const se=b.a1-(W>0?.98:1.38),fe=W>0?3.63:3.82;X(s.timberDark,se-.44,se+.44,b.hw-.055,b.hw,fe,5.25);for(let ye=0;ye<2;ye++){const de=se-.395+.405*ye;X(s.shutterG,de,de+.385,b.hw-.071,b.hw-.055,fe+.04,5.21)}X(s.terra,se-.5,se+.5,b.hw-.2,b.hw,fe-.065,fe),s.painted.horizontal(t0(d,se-.5,se+.5,W*b.hw,W*(b.hw-.2)),fe-.065,!1);for(let ye=-4;ye<=4;ye++)X(s.ironB,se+ye*.11-.009,se+ye*.11+.009,b.hw-.168,b.hw-.15,fe,fe+.88);X(s.ironB,se-.46,se+.46,b.hw-.18,b.hw-.14,fe+.88,fe+.915);for(const ye of[se-.46,se+.44])X(s.ironB,ye,ye+.02,b.hw-.14,b.hw,fe+.88,fe+.915)}{const se=(fe,ye,de,we,Me,Se)=>ht(fe,d,27.85-we,27.85+we,-.52+ye,-.52+de,Me,Se);for(const fe of[-1,1]){const ye=fe*.575;se(s.painted,Math.min(.99*fe,1.54*fe),Math.max(.99*fe,1.54*fe),.14,0,2.56);for(let de=-3;de<=3;de++){const we=ye+de*.135;se(s.ironB,we-.013,we+.013,.017,.04,2.3)}for(const de of[.04,2.26])se(s.ironB,ye-.415,ye+.415,.021,de,de+.04);if(fe<0)for(let de=0;de<6;de++){const we=ye-.405+de*.135;ht(s.timber,d,27.85+.028,27.85+.075,-.52+we,-.52+we+.133,0,2.3)}}se(s.painted,-.16,.16,.14,0,2.3),se(s.painted,-.99,.99,.14,2.3,2.56),oe(27.85,-.52,1.27,.575,2.56,.16),ht(s.painted,d,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),ht(s.stucco,d,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const Je=Vn.find(W=>W.id==="6265201UF1366N_part2");if(Je){const[W,X]=[...Je.ring].sort((De,pe)=>ot(d,...De)[0]-ot(d,...pe)[0]).slice(0,2).sort((De,pe)=>ot(d,...De)[1]-ot(d,...pe)[1]),se=X[0]-W[0],fe=X[1]-W[1],ye=Math.hypot(se,fe),de=ye/2,we=Kt([(W[0]+X[0])/2,(W[1]+X[1])/2],[fe,-se]),Me=(De,pe,Ge,tt,dt,ut,lt)=>ht(De,we,pe,Ge,tt,dt,ut,lt),Se=2.17,Ae=1.08,qe=4.22,N=5.7,Y=6.06,ge=2.2;P.push(Oo(we,0,de,0,qe,Ae,Se,.32)),Me(s.stucco,.32,ge,-de,de,Se+Ae,Y),s.soffit.horizontal(t0(we,.32,ge,-Ae,Ae),Se+Ae,!1),Me(s.painted,0,.32,-de,de,N,Y),Me(s.painted,-.035,.32,-.083,.083,qe,N),Me(s.painted,-.055,0,-de,de,N,N+.07),Me(s.painted,-.052,0,-de,de,qe-.1,qe),Me(s.ironB,-.065,0,-.054,.054,3.55,3.92),Me(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),Me(s.pane,-.342,-.158,-.092,.092,3.51,3.83),Me(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),Me(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const De of[-.092,.092])Me(s.ironB,-.353,-.329,De-.012,De+.012,3.51,3.83);for(const De of[-1,1]){const pe=(Ge,tt,dt,ut,lt,be,Te)=>Me(Ge,tt,dt,De>0?ut:-lt,De>0?lt:-ut,be,Te);pe(s.stucco,.32,ge,Ae,de,0,Se+Ae),pe(s.painted,0,.32,de-.16,de,qe,N),pe(s.timberDark,.12,.32,.083,de-.16,qe,N);for(let Ge=0;Ge<3;Ge++){const tt=(de-.3)/3,dt=.12+Ge*tt;if(Ge===2){pe(s.timberDark,.065,.12,dt,dt+tt-.035,qe+.06,N-.065);for(let ut=0;ut<18;ut++){const lt=qe+.092+.074*ut;pe(s.timber,.043,.065,dt+.023,dt+tt-.058,lt,lt+.042)}}else pe(s.glass,.1,.12,dt,dt+tt-.035,qe+.06,N-.065);Ge<2&&pe(s.timberDark,.085,.1,dt,dt+tt-.035,qe+.67,qe+.703)}}for(const De of[-1,1]){const pe=De<0?-de+.16:.083,Ge=De<0?-.083:de-.16;Me(s.painted,-.075,.12,pe,Ge,qe,qe+.045),s.painted.horizontal(t0(we,-.075,0,pe,Ge),qe,!1)}for(let De=0;De<16;De++){const[pe,Ge]=$(we,-.589,(De-7.5)*ye/16),tt=new jo(.074,.012,5,9,Math.PI);tt.rotateY(Math.atan2(-we.cz,we.cx)).translate(pe,Y-.081,Ge),ms.push(tt)}Is(s,{p:X,d:[-we.cx,-we.cz],n:[-we.ax,-we.az],len:ye,H:Y},1.7)}ht(s.painted,d,ne.a1-.032,ne.a1+.232,-1.7,ne.hw,je,je+.055),A(ne.a0,ne.a1+.3,-1.7,ne.hw),ht(s.painted,d,ne.a1,ne.a1+.2,-1.7,ne.hw,Le,je),h.push({p:$(d,b.a0+.2,b.hw),q:$(d,b.a1-.2,b.hw),n:[-d.cx,-d.cz],top:3.4}),h.push({p:$(d,b.a1-.2,-b.hw),q:$(d,b.a0+.2,-b.hw),n:[d.cx,d.cz],top:3.4});const vt=[],_t=[],Ut=new yt,a0=new yt,e0=(W,X,se,fe)=>{const[ye,de]=$(d,W,X),we=new j(-Math.sign(X)*d.cx,0,-Math.sign(X)*d.cz),Me=new $o().setFromUnitVectors(new j(0,1,0),we),Se=ao([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);vt.push(Se.applyQuaternion(Me).translate(ye,Le+se,de)),vt.push(new dn(fe,14,10).translate(ye+.045*we.x,Le+se,de+.045*we.z))};for(const{side:W,along:X,width:se,height:fe,bays:ye}of Es){const de=(Y,ge,De,pe,Ge,tt,dt)=>ht(Y,d,ge,De,W*nt-Math.max(W*pe,W*Ge),W*nt-Math.min(W*pe,W*Ge),Le+tt,Le+dt),we=X-se/2,Me=X+se/2,Se=6.55,Ae=cs/2,qe=ye[0]-Ae,N=ye[1]+Ae;for(const[Y,ge]of[[0,qe],[ye[0]+Ae,we-.1],[Me+.1,ye[1]-Ae],[N,Se-.44],[Se+.44,y]])de(s.painted,Y,ge,-Hs-.06,0,-Le,2.65);de(Ut,qe,N,-.025,.016,-.04,fo),de(s.painted,we-.1,Me+.1,-.3,0,fe+.08,2.65),s.painted.horizontal(t0(d,we-.1,Me+.1,W*nt,W*(nt+.27)),Le+fe+.08,!1),de(s.terra,we-.1,Me+.1,-.26,-.025,0,fo);for(const Y of ye){const ge=Y-Ae,De=Y+Ae,pe=Hs,Ge=fo;de(s.terra,ge,De,-pe-.04,-.025,0,Ge);const tt=new Wo;tt.moveTo(-Ae,2.1),tt.quadraticCurveTo(0,2.32,Ae,2.1),tt.lineTo(Ae,2.65),tt.lineTo(-Ae,2.65),tt.closePath();const dt=new Jo(tt,{depth:pe+.05,bevelEnabled:!1,curveSegments:18}),[ut,lt]=$(d,Y,W*nt+Math.min(W,0)*(pe+.05));dt.applyMatrix4(new A0().makeBasis(new j(d.ax,0,d.az),new j(0,1,0),new j(d.cx,0,d.cz)).setPosition(ut,Le,lt));const be=new wt(dt,e.painted);be.castShadow=be.receiveShadow=!0,o.add(be);const Te=W>0&&Y===ye[1],Ne=Te?s.timberDark:s.timber,Re=(Ce,Be,He,Ue,rt,et,it)=>de(Ce,Y+Be,Y+He,Ue-pe,rt-pe,Ge+et,Ge+it);Re(s.timberDark,-Ae,Ae,-.07,-.015,0,2.14),Re(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const Ce of[-1,1])Re(s.timberDark,Ce*.438-.023,Ce*.438+.023,-.016,.036,0,2.045),Re(Ne,Ce*.373-.036,Ce*.373+.036,.007,.026,.02,1.98);for(const Ce of[.02,.82,1.9])Re(Ne,-.34,.34,.007,.026,Ce,Ce+.08);for(let Ce=0;Ce<6;Ce++){const Be=-.33+Ce*.11,He=Ne.seed;for(const[Ue,rt]of[[.1,.82],[.9,1.9]])Te&&(Ne.seed=-(rt-Ue)),Re(Ne,Be,Be+.106,.008,.017,Ue,rt);Ne.seed=He}Re(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const Ce of[-.11,0,.11]){const[Be,He]=$(d,Y+Ce,W*(nt+pe-.034));_t.push(new D0(.011,.011,.36,10).translate(Be,Le+Ge+1.36,He));for(const it of[1.19,1.53]){const[Ke,zt]=$(d,Y+Ce,W*(nt+pe-.023));I0.push(new dn(.017,10,6).translate(Ke,Le+Ge+it,zt))}const[Ue,rt]=$(d,Y,W*(nt+pe-.051)),et=new $o().setFromUnitVectors(new j(0,1,0),new j(d.ax,0,d.az));_t.push(new D0(.01,.01,.36,10).applyQuaternion(et).translate(Ue,Le+Ge+1.36+Ce,rt))}if(e0(Y-.32,W*(nt+pe-.025),Ge+.86,.03),Te)de(s.terra,Y-.307,Y+.307,-.82,-.203,Ge,Ge+.004);else{de(s.painted,Y-.37,Y+.37,-.82,-.14,Ge,Ge+.004);const Ce=(Be,He)=>{const Ue=W*(nt+He);a0.horizontal(t0(d,Be-.035,Be+.035,Ue-.035,Ue+.035),Le+Ge+.006,!0,(rt,et)=>{const[it,Ke]=ot(d,rt,et);return[.5-W*(it-Be)/.07,.5+W*(Ke-Ue)/.07]})};for(let Be=0;Be<10;Be++)Ce(Y+(Be-4.5)*.073,.18);for(const Be of[-1,1])for(let He=1;He<=8;He++)Ce(Y+Be*.3285,.18+He*.073)}de(s.coir,Y-.29,Y+.29,-.81,-.22,Ge+.004,Ge+.019),de(s.painted,ge,ge+.022,-.46,-.38,1.16,1.25)}de(s.timberDark,we-.1,Me+.1,-.25,-.19,fo,fe+.08);for(const Y of[we-.1,Me])de(s.timberDark,Y,Y+.1,-.19,-.135,fo,fe),de(s.timber,Y+.016,Y+.084,-.135,-.128,fo,fe);de(s.timberDark,we-.1,Me+.1,-.19,-.135,fe,fe+.08),de(s.timber,we-.084,Me+.084,-.135,-.128,fe,fe+.064);for(const Y of[we,X]){const ge=Y+se/2;de(s.timberDark,Y+.004,ge-.004,-.19,-.16,fo+.004,fe);for(const[De,pe]of[[.12,.79],[.9,fe-.1]]){const Ge=(dt,ut)=>{const lt=Y+.06+dt,be=ge-.06-dt,Te=De+dt,Ne=pe-dt,Re=(Be,He)=>{const[Ue,rt]=$(d,Be,W*(nt+ut));return[Ue,Le+He,rt]},Ce=[Re(lt,Te),Re(be,Te),Re(be,Ne),Re(lt,Ne)];return W===1?Ce.reverse():Ce};let tt=Ge(0,.16);for(const[dt,ut]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const lt=Ge(dt,ut);for(let be=0;be<4;++be){const Te=(be+1)%4;(dt===.028||dt===.037?s.timber:s.timberDark).quad(tt[be],tt[Te],lt[Te],lt[be])}tt=lt}s.timber.quad(tt[0],tt[1],tt[2],tt[3],Y,De)}}for(const Y of[-.042,.042])for(const ge of[.24,.85,1.81]){const[De,pe]=$(d,X+Y,W*(nt+.154));vt.push(ao([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],De,Le+ge-.03,pe,10))}e0(X+W*(se/2-.042),W*(nt+.16),.85,.021),de(s.painted,Se-.44,Se+.44,-.3,0,0,.97),de(s.painted,Se-.44,Se+.44,-.3,0,2.08,2.65),s.painted.horizontal(t0(d,Se-.44,Se+.44,W*nt,W*(nt+.17)),Le+2.08,!1),de(s.terra,Se-.46,Se+.46,-.25,.065,.96,1),s.terra.horizontal(t0(d,Se-.46,Se+.46,W*nt,W*(nt-.065)),Le+.96,!1),de(s.timberDark,Se-.44,Se+.44,-.25,-.17,1,2.08),Z0(s,de,Se-.44,Se,1,2.08,-.16,s.timberDark),Z0(s,de,Se,Se+.44,1,2.08,-.16,s.timberDark),de(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const Y of[5.575,5.876])de(s.painted,Y,Y+.029,0,.019,.17,.45);for(const Y of[.17,.422])de(s.painted,5.604,5.876,0,.019,Y,Y+.028);for(let Y=0;Y<10;Y++){const ge=.198+.0224*Y;de(s.painted,5.604,5.876,.004,.014,ge,ge+.019)}}const jt=new wt(Uo(_t),e.ironGreen);jt.name="elena-door-grilles",jt.castShadow=jt.receiveShadow=!0,o.add(jt);const $t=new wt(Uo(vt),e.brass);$t.name="elena-brass-knobs",o.add($t);const Jt=q0.signs[0],[y0,w0]=$(d,Math.min(Jt.along,g-Jt.width/2-.05),nt);i.push({x:y0,z:w0,y:Le+Jt.up,nx:-d.cx,nz:-d.cz,text:Jt.text.join(" "),w:Jt.width});const Ft=q0.hatch;ht(s.painted,d,Ft.along-Ft.width/2,Ft.along+Ft.width/2,nt-.025,nt,Ft.up-Ft.height/2,Ft.up+Ft.height/2);const Ve=new yt;Qn(s,d,q0.lantern.along,Eo,Ve);const[Dt,Wt]=$(d,q0.lantern.along,0),P0=new wt(ao([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],Dt,Eo-.386,Wt,16),e.ceramicWhite);P0.name="elena-unlit-globe",o.add(P0);{const W=$(d,-.3,nt+.3),X=$(d,-.3,-nt-.3),se=X[0]-W[0],fe=X[1]-W[1],ye=Math.hypot(se,fe),de=[se/ye,fe/ye];Is(s,{p:W,d:de,n:[de[1],-de[0]],len:ye,H:v})}{const W=C0.gateway,X=W.opening[1],se=W.thickness/2,fe=new Wo;fe.moveTo(-X-.16,0),fe.lineTo(-X,0),fe.lineTo(-X,W.archSpring),fe.absellipse(0,W.archSpring,X,W.archCrown-W.archSpring,Math.PI,0,!0,0),fe.lineTo(X,0),fe.lineTo(X+.16,0),fe.lineTo(X+.16,W.top-.13),fe.quadraticCurveTo(0,W.top+.13,-X-.16,W.top-.13);const ye=new Jo(fe,{depth:W.thickness,bevelEnabled:!1,curveSegments:24});ye.rotateY(Math.atan2(S0.ax,S0.az));const[de,we]=$(S0,-se,0);ye.translate(de,0,we),P.push(ye);const Me=new Wo,Se=W.top-.13;Me.moveTo(-.98,Se-.02),Me.quadraticCurveTo(0,Se+.27,.98,Se-.02),Me.lineTo(.98,Se+.065),Me.quadraticCurveTo(0,Se+.355,-.98,Se+.065);const Ae=new Jo(Me,{depth:.42,bevelEnabled:!1,curveSegments:24}),[qe,N]=$(S0,-.21,0);Ae.rotateY(Math.atan2(S0.ax,S0.az)).translate(qe,0,N),P.push(Ae);for(const[be,Te,Ne]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const Re=Ne/2;ht(s.ironB,S0,be-Re,be+Re,Te-Re,Te+Re,0,.004),ht(s.rubber,S0,be-Re+.011,be+Re-.011,Te-Re+.011,Te+Re-.011,.004,.007),ht(s.ironB,S0,be-.016,be+.016,Te-.04,Te+.04,.007,.009)}for(const be of W.points){const Te=ot(S0,be[0],be[1])[1],Ne=Math.sign(Te),Re=(Ke,zt,r0,d0,l0,st,Et)=>ht(Ke,S0,zt,r0,Math.min(d0*Ne,l0*Ne),Math.max(d0*Ne,l0*Ne),st,Et);Re(s.stucco,-se,se,X+.15,Math.abs(Te),0,W.height),Re(s.painted,-se-.025,se+.025,X+.14,Math.abs(Te),1.99,2.06);for(let Ke=0;Ke<=8;Ke++){const zt=-.9+.091*Ke,r0=Ke===0||Ke===8?.018:.009;Re(s.ironG,zt-r0,zt+r0,X-.044,X-.016,.045,1.99)}for(const Ke of[.045,.26,1.01,1.78,1.96])Re(s.ironG,-.92,-.15,X-.05,X,Ke,Ke+.032);for(const Ke of[.23,1.54])Re(s.ironB,-.22,-.1,X-.06,X+.04,Ke,Ke+.07);const Ce=Ne>0?1.36:1.15;Re(s.painted,.13,8.75,Ce,Ce+.18,0,Ne>0?2.78:1.88),Re(s.painted,.13,8.75,Ce-.025,Ce+.205,1.87,1.94);const Be=Ne>0?2.55:1.02,He=Ne>0?1.62:1.07;Re(s.timberDark,Be,Be+He,Ce-.03,Ce,.62,2.02);for(let Ke=0;Ke<28;Ke++)Re(s.timber,Be,Be+He,Ce-.045,Ce-.03,.63+Ke*.049,.67+Ke*.049);Re(s.painted,Be-.065,Be+He+.065,Ce-.22,Ce,.51,.6),Re(s.terra,Be-.08,Be+He+.08,Ce-.24,Ce,.6,.635);for(let Ke=0;Ke<=12;Ke++){const zt=Be+He*Ke/12;Re(s.ironG,zt-.011,zt+.011,Ce-.212,Ce-.19,.63,2.07)}for(const Ke of[.7,1.46,2.04]){Re(s.ironG,Be,Be+He,Ce-.22,Ce-.18,Ke,Ke+.028);for(const zt of[Be,Be+He])Re(s.ironG,zt-.012,zt+.012,Ce-.2,Ce,Ke,Ke+.028)}for(const Ke of[1.3,2.2,4.7,5.6,6.5,7.4])Re(s.painted,Ke-.4,Ke+.4,.79,Ce,0,.31),Re(s.coir,Ke-.36,Ke+.36,.84,Ce-.05,.31,.32);const[Ue,rt]=$(S0,.16,Ne*1.01),[et,it]=$(S0,.16,Ne*2.38);h.push({p:[Ue,rt],q:[et,it],n:[-S0.ax,-S0.az],top:2.42,base:1.65})}const Y=gn.walls.find(be=>be.id==="elena-north-corner-patio-wall");for(let be=0;be<2;be++){const Te=Y.points[be],Ne=Y.points[be+1],Re=Math.hypot(Ne[0]-Te[0],Ne[1]-Te[1]),Ce=[(Ne[0]-Te[0])/Re,(Ne[1]-Te[1])/Re],Be=[Ce[1],-Ce[0]],He={p:Te,d:Ce,n:Be,H:Y.height},Ue=vo(He);Ue(s.stucco,be===1?.012:-.12,Re,-Y.thickness,0,0,Y.height),Ue(s.painted,-.14,Re+.14,-Y.thickness-.03,.04,Y.height,Y.height+.065);const rt=(et,it=0)=>[Te[0]+et*Ce[0]+it*Be[0],Te[1]+et*Ce[1]+it*Be[1]];if(be)m2(s,He,o,e,n,un.lamp.out+Y.thickness/2);else{const{centre:et,y:it,tileW:Ke,words:zt,gap:r0}=un.sign,[d0,l0]=rt(et-.04);i.push({x:d0,z:l0,y:it,nx:Be[0],nz:Be[1],text:zt.join(" "),w:zt.join("").length*Ke+2*r0});const st=Y.doors[0],Et=Math.hypot(st.at[0]-Te[0],st.at[1]-Te[1]);for(let Bt=0;Bt<10;Bt++){const u0=Et+st.width*(Bt/10-.5);Ue(s.timberDark,u0,u0+st.width/10-.003,0,.046,0,st.height)}Ue(s.ironB,Et-.07,Et-.035,.04,.1,1.07,1.14)}for(const et of un.climbers.filter(it=>it.segment===be))h.push({p:rt(et.from),q:rt(et.to),n:Be,top:et.base+et.height-.17,base:et.base,stemAt:be===0?.36:void 0})}const ge=m0.doorWidth/2;ht(s.painted,c,-2.5/2,m0.wallWidth/2,-.09,.09,0,m0.wallHeight+m0.rise);const De=s.painted.seed,pe=s.terra.seed;s.painted.seed=s.terra.seed=-1;for(const be of m0.steps){ht(s.painted,c,-be.width/2,be.width/2,be.front,be.back,0,be.top-.02),ht(s.painted,c,-be.width/2+.001,be.width/2-.001,be.front+.002,be.back-.001,be.top-.02,be.top-.003);for(let Te=0;Te<6;Te++){const Ne=be.width*(Te/6-.5);ht(s.terra,c,Ne,Ne+be.width/6-.004,be.front,be.back-.004,be.top-.02,be.top)}}s.painted.seed=De,s.terra.seed=pe;{const{height:be,ring:Te}=m0.bed,[Ne,Re]=m0.steps,[Ce,Be]=ot(c,Te[0][0],Te[0][1]),[He,Ue]=ot(c,...$(mt,0,.92)),rt=Re.width/2,et=Ne.width/2+.14,it=-.18/2,Ke=(st,Et)=>$(c,st,Et),zt=[Ke(rt,it),Ke(rt,Re.back),Ke(rt,Ne.back),Ke(et-.003,Ne.back),Ke(et-.003,Ue-.003),Ke(He,Ue-.003),Ke(He,it)],r0=(st,Et,Bt)=>s.painted.quad([Et[0],Bt,Et[1]],[st[0],Bt,st[1]],[st[0],be,st[1]],[Et[0],be,Et[1]]);r0(zt[1],zt[2],Re.top-.02);for(let st=2;st<zt.length-1;st++)r0(zt[st],zt[st+1],st===2?Ne.top-.02:-.012);const d0=be-.06,l0=[Ke(et+.035,Be+.105),Ke(et+.035,Ne.back+.035),Ke(Ce+.014,Ne.back+.035),Ke(Ce+.014,it-.11),Ke(He-.06,it-.11),Ke(He-.06,Be+.105)];s.painted.horizontal(zt,be,!0,void 0,[l0]);for(let st=0;st<l0.length;st++)r0(l0[st],l0[(st+1)%l0.length],d0);s.coir.horizontal(l0,d0)}{const{ring:be,height:Te}=m0.eastPlanter,[,,[Ne],[,Re],[Ce]]=be.map(([st,Et])=>ot(c,st,Et)),[Be,He,Ue]=m0.steps,rt=-He.width/2,et=-.18/2,it=(st,Et)=>$(c,st,Et),Ke=Ce+.12,zt=[it(rt,et),it(rt,Ue.front),it(rt,He.back-.004),it(rt,Be.back),it(-Be.width/2,Be.back),it(Ne,Be.back),it(Ne,Re+.03),it(Ne-.009,Re+.009),it(Ne-.03,Re),it(Ke,Re),it(Ke,-1.119),it(Ce-.018,-1.119),it(Ce-.018,et),it(-2.5/2,et)],r0=(st,Et,Bt)=>{for(let u0=0;u0<Bt;u0++){const[x0,E0]=st[u0],[s0,M]=st[(u0+1)%st.length],S=Et[u0]??-.012;S>=Te||s.painted.quad([x0,S,E0],[s0,S,M],[s0,Te,M],[x0,Te,E0])}};r0(zt,[Ue.top,He.top-.02,He.top,Be.top-.02],zt.length-1);const d0=[it(Ce+.1,Re+.12),it(Ne,Re+.12),it(Ne,et-.09),it(Ce+.1,et-.09)];s.painted.horizontal(zt,Te,!0,void 0,[d0]);const l0=Te-.065;r0(d0,d0.map(()=>l0),d0.length),s.coir.horizontal(d0,l0)}{const be=m0.rise,Te=be+m0.doorHeight,Ne=ge-.054,Re=Ne-.077,Ce=s.timberDark,Be=Ce.seed,He=(st,Et,Bt)=>{const[u0,x0]=$(c,st,Et);return[u0,Bt,x0]},Ue=[[be+.009,be+.124],[be+.67,be+.819],[Te-.168,Te-.079]];ht(Ce,c,-ge,ge,-.098,-.086,be,Te);for(const[st,Et]of[[Ue[0][1],Ue[1][0]],[Ue[1][1],Ue[2][0]]]){const Bt=Et-st,u0=Le+fo+.1;Ce.seed=-Bt;for(let x0=0;x0<4;x0++){const E0=Re*(x0*.5-1),s0=E0+Re*.5,M=(I,D)=>[x0%2?.106-I:I,u0+(x0<2?D:Bt-D)],S=(I,D,T,R,C,_)=>Ce.quadUV(He(I,D,st),He(I,D,Et),He(R,C,Et),He(R,C,st),M(T,0),M(T,Bt),M(_,Bt),M(_,0));S(E0,-.098,0,E0+.005,-.108,.003),S(E0+.005,-.108,.003,s0-.005,-.108,.103),S(s0-.005,-.108,.103,s0,-.098,.106)}}Ce.seed=Be;for(const st of[-1,1]){const Et=(Bt,u0,x0,E0)=>ht(Ce,c,st>0?Bt:-u0,st>0?u0:-Bt,x0,-.097,be,E0);Et(Re,Ne,-.13,Te-.079),Et(Ne+.009,ge,-.125,Te-.046),Et(Ne+.017,Ne+.032,-.142,Te-.061)}ht(Ce,c,-ge,ge,-.125,-.097,Te-.046,Te),ht(Ce,c,-Ne-.032,Ne+.032,-.142,-.097,Te-.061,Te-.046),Ce.horizontal(t0(c,-Ne-.032,Ne+.032,-.142,-.098),Te-.061,!1);for(const[st,Et]of Ue){const Bt=(u0,x0,E0,s0)=>Ce.quadUV(He(-Re,x0,u0),He(-Re,s0,E0),He(Re,s0,E0),He(Re,x0,u0),[u0,0],[E0,0],[E0,2*Re],[u0,2*Re]);Bt(st,-.098,st,-.124),Bt(st,-.124,st+.007,-.13),Bt(st+.007,-.13,Et-.007,-.13),Bt(Et-.007,-.13,Et,-.124),Bt(Et,-.124,Et,-.098)}const rt=-Ne+.041,et=be+.81;ht(s.ironB,c,rt-.017,rt+.017,-.141,-.128,et-.126,et+.058),ht(s.ironB,c,rt-.009,rt+.009,-.18,-.139,et-.009,et+.009),ht(s.ironB,c,rt-.012,rt+.079,-.184,-.17,et-.009,et+.009);const[it,Ke]=$(c,rt+.049,-.129),zt=new j(-c.cx,0,-c.cz),r0=new $o().setFromUnitVectors(new j(0,1,0),zt),d0=ao([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);I0.push(d0.applyQuaternion(r0).translate(it,et-.091,Ke));for(const st of[-ge-m0.frame.width,ge])ht(s.painted,c,st,st+m0.frame.width,-.15,.1,0,2.36);ht(s.painted,c,-ge,ge,-.15,.1,Te,2.36),s.painted.horizontal(t0(c,-ge,ge,-.15,-.125),Te,!1);const l0=(st,Et,Bt,u0,x0)=>{const E0=M=>{const S=st*(M/8-1),I=.0275*(1+Math.cos(Math.PI*S/st)),D=(T,R)=>{const[C,_]=$(c,S,T);return[C,R+I,_]};return[D(Et-.06,u0),D(-Et,u0),D(-Et,Bt),D(Et-.06,Bt)]};let s0=E0(0);s.painted.quad(s0[0],s0[1],s0[2],s0[3]);for(let M=1;M<=16;M++){const S=E0(M);for(let I=x0?0:1;I<4;I++){const D=(I+1)%4;s.painted.quad(s0[I],S[I],S[D],s0[D])}s0=S}s.painted.quad(s0[3],s0[2],s0[1],s0[0])};l0(m0.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),l0(m0.frame.copingHalfWidth,.205,2.34,2.395,!0)}const Ge=gn.walls.find(be=>be.id==="cervantes-north-garden-wall-west"),[tt,dt]=Ge.points,ut=Kt(dt,[tt[0]-dt[0],tt[1]-dt[1]]),lt=Math.hypot(tt[0]-dt[0],tt[1]-dt[1]);ht(s.painted,ut,0,lt,-.11,.11,0,Ge.height+At),ht(s.painted,ut,0,lt,-.14,.14,Ge.height+At,Ge.height+At+.065);for(const be of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])h.push({p:$(ut,be,-.13),q:$(ut,be+2.12,-.13),n:[-ut.cx,-ut.cz],top:2.75,base:1.25});for(const be of[-.535,-.175])ht(s.ironB,mt,-1.015,-.665,be-.175,be+.175,0,.004),ht(t,mt,-1.004,-.676,be-.164,be+.164,.004,.006);L0.forEach((be,Te)=>{const Ne=At*(Te+1)/L0.length,[Re,Ce,Be,He]=t0(mt,be,L0[Te+1]??_0,.02,.78),Ue=(rt,et,it=0)=>s.painted.quad([rt[0],it,rt[1]],[et[0],it,et[1]],[et[0],Ne,et[1]],[rt[0],Ne,rt[1]],0,it);Ue(Ce,Re),Ue(He,Be),Ue(Re,He,At*Te/L0.length),Te===L0.length-1&&Ue(Be,Ce),ht(t,mt,be-.016,be+.095,.01,.78,Ne-.043,Ne+.004)})}Qc(s,e,o,i,h);const pt=v0,Xt=6.05;ht(s.stucco,pt,eo,j0,-Yt-.3,-Yt,0,Xt),ht(s.stucco,pt,eo,j0,Yt,Yt+.3,0,Xt),ht(s.painted,pt,eo,j0,-Yt,Yt,no,no+.25),ht(s.stucco,pt,eo,j0,-Yt-.3,Yt+.3,Xt-.2,Xt),s.soffit.horizontal(t0(pt,eo,j0,-Yt,Yt),no,!1),P.push(Oo(pt,eo-.3,Yt+.3,0,Xt,Yt-.1,At+1.48,.3)),P.push(Oo(pt,j0-.3,Yt+.3,0,Xt,1.1,At+1.73,.3));{const[W,X]=$(pt,3.4,0);Qn(s,pt,3.4,no),r.push({x:W,y:no-.39,z:X}),n.push({x:W,y:no-.39,z:X,hanging:!0});const se=$(pt,eo-.3,-Yt-.3),fe=$(pt,eo-.3,Yt+.3),ye=fe[0]-se[0],de=fe[1]-se[1],we=Math.hypot(ye,de),Me=[ye/we,de/we];Is(s,{p:se,d:Me,n:[-pt.ax,-pt.az],len:we,H:Xt});const Se=$(pt,1.68,Yt-.01);i.push({x:Se[0],y:At+1.74,z:Se[1],nx:-pt.cx,nz:-pt.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const Ae of[-1,1]){const qe=(N,Y,ge,De,pe,Ge,tt)=>ht(N,pt,Y,ge,Ae*Yt-Math.max(Ae*De,Ae*pe),Ae*Yt-Math.min(Ae*De,Ae*pe),At+Ge,At+tt);qe(s.painted,eo,7.1,0,.045,0,.14),qe(s.timberDark,2.24,3.96,0,.084,0,2.3),qe(s.painted,2.18,4.02,0,.26,0,.095),qe(s.terra,2.23,3.97,.08,.24,.095,.11);for(const N of[2.33,3.11]){qe(s.timber,N,N+.76,.084,.11,.11,2.22);for(const[Y,ge]of[[.2,.86],[.97,2.13]])qe(s.timberDark,N+.08,N+.68,.11,.132,Y,ge),qe(s.timber,N+.11,N+.65,.132,.145,Y+.035,ge-.035)}for(const N of[3.02,3.16])qe(s.ironB,N,N+.034,.11,.19,.92,.98);qe(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let N=0;N<18;N++)qe(s.timber,5.16,5.88,.035,.056,1.04+.055*N,1.08+.055*N);qe(s.terra,5.08,5.96,0,.13,.96,1)}}{const W=to.find(N=>N.id==="miguel-inner"),X=W.pts[W.pts.length-2],se=W.pts[W.pts.length-1],fe=Kt(X,[se[0]-X[0],se[1]-X[1]]),ye=Math.hypot(se[0]-X[0],se[1]-X[1]);P.push(Oo(fe,ye-.6,2.6,0,3.6,.85,At+2,.35));for(const N of[-1,1]){const Y=(pe,Ge,tt,dt,ut,lt,be)=>ht(pe,i0,Ge,tt,N>0?dt:-ut,N>0?ut:-dt,At+lt,At+be);Y(s.painted,-.36,H0-.94,1.27,1.55,0,3.4),Y(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const pe of[1.14,1.85]){for(const[Ge,tt]of[[.12,.84],[.95,2.15]])Y(s.timber,pe,pe+.65,1.18,1.2,Ge,tt);Y(s.ironB,pe+.53,pe+.58,1.13,1.19,.89,.95)}Y(s.painted,1.03,2.63,1.03,1.265,0,.08);const ge=$(i0,H0-1,N*.54),De=$(i0,H0-1,N*1.7);h.push({p:ge,q:De,n:[-i0.ax,-i0.az],top:3.28,base:2.48})}s.soffit.horizontal(t0(i0,-.35,H0,-1.27,1.27),no,!1),ht(s.painted,i0,-.35,H0,-1.4,1.4,no,no+.24);for(const N of[2.55,7.35])Qn(s,i0,N,no);for(const N of[-1,1]){const Y=1.27*N,ge=Math.min(Y,Y-N*.05),De=Math.max(Y,Y-N*.05);ht(s.timberDark,i0,6.35,7.26,ge,De,At,At+2.14);for(let pe=0;pe<3;pe++)ht(s.timber,i0,6.43,7.18,ge-.02,De+.02,At+.16+pe*.63,At+.71+pe*.63)}P.push(Oo(i0,H0-1.18,1.55,0,4,1.05,At+1.68,.24));const de=$(fe,ye-.6,2.6),we=$(fe,ye-.6,-2.6),Me=we[0]-de[0],Se=we[1]-de[1],Ae=Math.hypot(Me,Se),qe=[Me/Ae,Se/Ae];Is(s,{p:de,d:qe,n:[qe[1],-qe[0]],len:Ae,H:3.6})}const p0=(W,X)=>{const[se,fe]=ot(mt,W,X);return se>-.95&&se<4.3&&fe<0},f0=(W,X)=>s1(m,W,X),Tt=(W,X)=>U0(W0[1],W,X,.35)||U0(W0[2],W,X,.35)||U0(W0[3],W,X,.35)||U0(W0[0],W,X,.1);for(const W of to){let X=0;for(let se=0;se+1<W.pts.length;se++){const fe=W.pts[se],ye=W.pts[se+1],de=Math.hypot(ye[0]-fe[0],ye[1]-fe[1]),we=[(ye[0]-fe[0])/de,(ye[1]-fe[1])/de];for(const Me of[-1,1]){const Se=[-we[1]*Me,we[0]*Me],Ae=.3;let qe=null,N=null;const Y=De=>{if(qe===null)return;const pe=qe,Ge=De,tt=fe[0]+we[0]*((pe+Ge)/2)+Se[0]*(W.hw+.06),dt=fe[1]+we[1]*((pe+Ge)/2)+Se[1]*(W.hw+.06),ut=I1(tt,dt);if(W.id==="cervantes"&&Me>0&&(se===2||se===1&&pe>de-1.3)){qe=null;return}if(W.id==="cervantes"&&se===1&&Me<0&&Math.abs(Ge-12.6)<.01&&pe<11.28){const lt=(et,it,Ke)=>[fe[0]+we[0]*et+Se[0]*it,Ke,fe[1]+we[1]*et+Se[1]*it],be=[[pe,.75,.87,ut+.2],[11.28,.75,.87,ut+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([et,it,Ke,zt])=>[lt(et,it,0),lt(et,Ke,0),lt(et,it,zt),lt(et,Ke,zt)]),[Te,Ne,Re,Ce]=be[0];s.painted.quad(Ne,Te,Re,Ce);for(let et=1;et<be.length;et++){const[it,Ke,zt,r0]=be[et-1],[d0,l0,st,Et]=be[et];s.painted.quad(it,d0,st,zt),s.painted.quad(l0,Ke,r0,Et),s.painted.quad(r0,zt,st,Et)}const[Be,He,Ue,rt]=be[be.length-1];s.painted.quad(Be,He,rt,Ue),qe=null;return}if(W.id==="cervantes"&&se===2){const lt=(Te,Ne,Re)=>[fe[0]+we[0]*Te+Se[0]*Ne,Re,fe[1]+we[1]*Te+Se[1]*Ne],be=[pe,...pe<_0&&Ge>_0?[_0]:[],Ge];for(let Te=1;Te<be.length;Te++){const Ne=be[Te-1],Re=be[Te],Ce=.18+At*Math.min(1,Ne/_0),Be=.18+At*Math.min(1,Re/_0),He=Me>0?.75:.87,Ue=1.62-He;s.painted.quad(lt(Ne,He,Ce),lt(Ne,Ue,Ce),lt(Re,Ue,Be),lt(Re,He,Be)),s.painted.quad(lt(Ne,He,0),lt(Ne,He,Ce),lt(Re,He,Be),lt(Re,He,0)),s.painted.quad(lt(Re,Ue,0),lt(Re,Ue,Be),lt(Ne,Ue,Ce),lt(Ne,Ue,0))}qe=null;return}s.painted.obox(tt,dt,we[0],we[1],Ge-pe,.12,0,ut+.2),qe=null},ge=De=>{if(N===null)return;const pe=N,Ge=De;if(Ge-pe>.5){const tt=W.front+.13,dt=fe[0]+we[0]*((pe+Ge)/2)+Se[0]*tt,ut=fe[1]+we[1]*((pe+Ge)/2)+Se[1]*tt,lt=se===2&&Me<0&&Math.abs(pe-4.2)<.01&&Ge===de,be=W.id==="cervantes"&&(lt||oa(dt,ut))?lo([s.stucco.idx,s.painted.idx]):void 0,Te=1.85;s.stucco.obox(dt,ut,we[0],we[1],Ge-pe,.26,-.02,Te),s.painted.obox(dt,ut,we[0],we[1],Ge-pe+.02,.32,Te,Te+.06),s.painted.obox(dt,ut,we[0],we[1],Ge-pe,.2,Te+.06,Te+.12),be==null||be();const Ne=[fe[0]+we[0]*pe+Se[0]*W.front,fe[1]+we[1]*pe+Se[1]*W.front],Re=[fe[0]+we[0]*Ge+Se[0]*W.front,fe[1]+we[1]*Ge+Se[1]*W.front];h.push({p:Ne,q:Re,n:[-Se[0],-Se[1]],top:Te+.1})}N=null};for(let De=0;De<de;De+=Ae){const pe=De+Ae/2,Ge=fe[0]+we[0]*pe+Se[0]*(W.hw+.06),tt=fe[1]+we[1]*pe+Se[1]*(W.hw+.06);let dt=!f0(Ge,tt)&&!Tt(Ge,tt);for(const zt of to)zt!==W&&Bo(zt,Ge,tt).d<zt.hw+.1&&(dt=!1);for(const zt of W0)U0(zt,Ge,tt,.05)&&(dt=!1);Ge>Mt.x0&&Ge<Mt.x1&&tt>Mt.z0&&tt<Mt.z1&&(dt=!1);const ut=W.id==="pool-link"||W.id==="elena-north"&&pe<P1+8.8,lt=W.id==="cervantes"&&Me>0&&Math.abs(ot(c,Ge,tt)[0])<.72,be=W===E1||W===Ea&&(se>0||pe>29.6||pe<(Me>0?18.6:10)),Te=W.id==="cervantes"&&Me<0&&p0(Ge,tt);(lt||ut||be||Te)&&(dt=!1);const Ne=W.id==="cervantes"&&oa(Ge,tt);dt&&!Ne&&qe===null&&(qe=De),(!dt||Ne)&&Y(De);const Re=fe[0]+we[0]*pe+Se[0]*(W.front+.15),Ce=fe[1]+we[1]*pe+Se[1]*(W.front+.15);let Be=!f0(Re,Ce)&&!Tt(Re,Ce)&&!pa(Re,Ce,.3);for(const zt of to)zt!==W&&Bo(zt,Re,Ce).d<zt.front+.05&&(Be=!1);Math.hypot(Re+145.08,Ce-52.69)<3.3&&(Be=!1),(be||Te||ut||W.id==="elena-north"&&Me>0&&pe>33||W.id==="cervantes"&&Me>0&&X+pe>12.5)&&(Be=!1),Be&&N===null&&(N=De),Be||ge(De);const He=(W.hw+.15+W.front)/2,Ue=fe[0]+we[0]*pe+Se[0]*He,rt=fe[1]+we[1]*pe+Se[1]*He,[et,it]=ot(mt,Ue,rt);!(et>-.8&&et<4.2&&it<-.7&&it>-3)&&dt&&!f0(Ue,rt)&&!pa(Ue,rt,.1)&&Math.round(pe/Ae)%2===0&&l.push({x:Ue,z:rt,nx:Se[0],nz:Se[1],width:W.front-W.hw-.2,lane:W.id,s:X+pe})}Y(de),ge(de)}X+=de}}s.painted.obox((Mt.x0+Mt.x1)/2,Mt.z1+.1,1,0,Mt.x1-Mt.x0,.2,0,.5),e2(s),Rc(s),jc(o,e);const Ct=(W,X,se=!0,fe="")=>{if(!W.vertexCount)return;const ye=new wt(W.build(),X);ye.castShadow=se,ye.receiveShadow=!0,ye.name=fe,o.add(ye)};Ct(Ut,St({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),Ct(Ve,St({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:io},surface:`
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
  vec2 centre = axis*(${q0.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),Ct(a,R1(),!0,"eva-whitewash"),Ct(s.stucco,e.stucco,!0,"stucco"),Ct(s.painted,e.painted,!0,"painted"),Ct(s.glass,e.glass,!1,"glass"),Ct(s.timber,e.timber,!0,"timber"),Ct(s.timberDark,e.timberDark,!0,"timberDark"),Ct(s.ironG,e.ironGreen,!0,"ironG"),Ct(s.ironB,e.ironBlack,!0,"ironB"),Ct(s.terra,e.terracotta,!0,"terra"),Ct(s.eaveClay,e.pot,!0,"eave-course"),Ct(s.roof,e.roof,!0,"roof"),Ct(s.soffit,e.painted,!1,"soffit"),Ct(s.lantern,e.lanternPane,!1,"lantern"),Ct(s.pane,e.lanternPane,!1,"lantern-panes");{const W=new dn(.032,12,8);for(const X of r){const se=new wt(W,e.bulb);se.position.set(X.x,X.y,X.z),se.scale.set(1,1.35,1),o.add(se)}}if(I0.length){const W=new wt(Uo(I0),e.ironBlack);W.castShadow=!0,W.receiveShadow=!0,W.name="lantern-iron",o.add(W)}if(ms.length){const W=new wt(Uo(ms),e.terracotta);W.castShadow=!0,W.receiveShadow=!0,W.name="tile-mouths",o.add(W)}Ct(t,e.junctionStone,!0,"elena-inserts"),Ct(a0,i2(),!1,"elena-lion-border"),Ct(s.ceramic,e.ceramicBlue,!1,"ceramic"),Ct(s.awning,e.awning,!0,"awnings"),Ct(s.shutterG,e.timberGreen,!0,"shutters-green"),Ct(s.coir,e.coir,!1,"doormats"),Ct(s.hose,e.hose,!0,"hose"),Ct(s.rubber,e.rubber,!1,"rubber");for(const[W,X]of P.entries()){const se=new wt(X,W<2?e.painted:e.stucco);se.castShadow=!0,se.receiveShadow=!0,o.add(se)}{const[W,X]=$(Fe,$0/2,0),[se,fe]=$(v0,j0/2,0),ye=we=>Math.min(Math.hypot(we[0]-W,we[1]-X),Math.hypot(we[0]-se,we[1]-fe)),de=vn.slice().sort((we,Me)=>ye(we)-ye(Me)).slice(0,24);ft.uStains.value.forEach((we,Me)=>de[Me]?we.set(de[Me][0],de[Me][1],de[Me][2],de[Me][3]):we.set(0,0,0,0))}return{group:o,masses:m,lanterns:n,climbers:h,beds:l,signs:i,bulbs:r}}function x2(){return{stucco:Ja(),stuccoWarm:Ja(new Ye(1,.97,.92),"stuccoWarm"),painted:nc(),glass:lc(),timber:sn(new Ye(.3,.15,.07),"timber"),timberDark:sn(new Ye(.16,.085,.045),"timberDark"),timberBench:sn(new Ye(.11,.07,.045),"timberBench"),ironGreen:fa(new Ye(.035,.085,.055),"ironGreen"),ironBlack:fa(new Ye(.018,.018,.02),"ironBlack"),terracotta:rc(),rubber:ic(),roof:cc(),leaves:Hn("leaves",.72),bracts:Hn("bracts",.6),fronds:Hn("fronds",.5),bark:Mn(),palmBark:Mn(new Ye(.24,.19,.13),"palmbark"),pot:fc(),ceramicBlue:Sn(null,new Ye(.55,.62,.78),"ceramicBlue"),ceramicWhite:Sn(null,new Ye(.8,.8,.76),"ceramicWhite"),coping:dc(),steel:mc(),poolTile:gc(),awning:hc(),lantern:Qa(7),lanternPane:wc(),bulb:Qa(55),foliageCore:pc(),brass:uc(),lawnLime:St({key:"elena-rim",surface:`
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
}`}),junctionStone:St({key:"elena-aggregate",surface:C1+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${mt.ox},${mt.oz});
  vec2 axis = vec2(${mt.ax},${mt.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${L0[0]} : (course < 2.5 ? ${L0[1]} : ${L0[2]});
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
}`}),lawn:St({key:"elena-turf",uniforms:{uPoolPlan:{value:k1()}},surface:`
${z1}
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
}`}),cushion:hs(new Ye(.72,.68,.6),"cushion"),lounger:hs(new Ye(.75,.74,.72),"loungerframe"),lifeRing:hs(new Ye(.75,.12,.06),"lifering"),lifeRingWhite:hs(new Ye(.8,.8,.78),"liferingw"),soil:hs(new Ye(.12,.08,.05),"soil"),timberGreen:sn(new Ye(.035,.11,.06),"timberGreen"),coir:xc(),hose:hs(new Ye(.03,.22,.06),"hose"),soilMound:bc()}}function b2(e,t,o){const{water:a,id:s}=t,r=new yt,n=new yt,h=new yt;h.horizontal(a,Yi);const l=a.map(([i,f],u)=>{const[m,p]=a[(u+a.length-1)%a.length],[d,v]=a[(u+1)%a.length],y=Math.hypot(v-p,d-m);return(w,g)=>[i+(v-p)*w/y,g,f-(d-m)*w/y]});let c=0;for(let i=0;i<a.length;i++){const f=(i+1)%a.length,u=l[i],m=l[f],p=c+Math.hypot(a[i][0]-a[f][0],a[i][1]-a[f][1]);n.quadUV(u(0,-.4),m(0,-.4),m(0,0),u(0,0),[c,-.4],[p,-.4],[p,0],[c,0]);const d=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let v=1;v<d.length;v++){const y=d[v-1],w=d[v];r.quadUV(u(...y),m(...y),m(...w),u(...w),[c,0],[p,0],[p,.03],[c,.03])}c=p}for(const[i,f,u]of[[n,o.poolTile,"mosaic"],[r,o.coping,"coping"],[h,vc(t),"water"]]){const m=new wt(i.build(),f);m.name=s+"-"+u,m.receiveShadow=!0,m.castShadow=u==="coping",e.add(m)}}function y2(){const e=St({key:"north-pool-steel",uniforms:{uCourtSkyGain:ft.uSkyGain,uCourtSun:ft.uSunIntensity},surface:`
uniform float uCourtSkyGain;
uniform float uCourtSun;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(.791,.823,.839);
  s.metal = .88;
  s.rough = .25+.06*vnoise(wp*40.);
  // Dark contact under the rolled edge and at the post seat.
  s.ao = .52+.48*smoothstep(.001,.012,abs(wp.y));
  return s;
}`}),t=e.onBeforeCompile;return e.onBeforeCompile=function(o,a){t.call(this,o,a),o.fragmentShader=o.fragmentShader.replace("#include <lights_fragment_end>",`
#if defined(USE_ENVMAP) && defined(RE_IndirectSpecular)
  {
    vec3 r = inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);
    float blur = .5*material.roughness;
    // Looking down from the pool edge, the cream apron gives way to
    // darker water toward the centre. Keep the transition broad.
    vec2 inward = normalize(vec2(-176.66,20.09)-vPWorld.xz);
    float basin = smoothstep(.06,.67,dot(inward,r.xz));
    vec3 deck = vec3(.62,.54,.43)*(.87+uSunColor*uCourtSun*max(0.,uSunDir.y)*RECIPROCAL_PI);
    vec3 ground = mix(deck,vec3(.18,.48,.56),basin);
    // Approximate 6 m eaves across a 13 m opening, with hedge below.
    float eave = (6.-vPWorld.y)/13.;
    float plaster = smoothstep(.11-blur,.11+blur,r.y);
    vec3 bank = mix(vec3(.08,.11,.065),vec3(1.65,1.56,1.40),plaster);
    vec3 court = mix(ground,bank,smoothstep(-.08-blur,-.08+blur,r.y));
    float sky = smoothstep(eave-blur,eave+blur,r.y);
    float dry = smoothstep(-.16,-.02,vPWorld.y);
    radiance = mix(radiance,mix(court,radiance*uCourtSkyGain,sky),dry*uBounce);
  }
#endif
#include <lights_fragment_end>`)},e}function M2(e,t,o=e.steel){const a=new O0;a.name="pool-gardens";const s=[];for(const d of t)b2(a,d,e);const r=[],n=[],h=d=>d.id==="north"?n:r,l=(d,v,y=.022)=>{const w=new Os(v.map(z=>new j(...z))),g=new Bs(w,v.length*7,y,10,!1);return d.push(g),g},c=(d,v,y)=>{if(d===n){const w=[[.07,0],[.07,.003],[.068,.006],[.066,.007],[.063,.013],[.056,.024],[.05,.027],[.032,.027],[.028,.028],[.018,.028]];d.push(new Sa(w.map(([g,z])=>new g0(g,z)),24).translate(v,0,y));return}d.push(new D0(.055,.07,.028,16).translate(v,.014,y))};function i(d,v,y,w){const[g,z]=w,A=y[0]-v[0],k=y[1]-v[1],P=Math.hypot(A,k);let b=[];for(const q of[-1,1]){const[B,H]=q<0?v:y,L=g+A*q/2,G=z+k*q/2;c(d,B,H);const ie=l(d,[[B,0,H],[B,.59,H],[(B+L)/2,.79,(H+G)/2],[L,.56,G],[L,-.96,G]]);d===n&&q<0&&(b=ie.parameters.path.getSpacedPoints(ie.parameters.tubularSegments)),s.push({x:B,z:H,r:.09})}const E=d===n?[-.22,-.48,-.74]:[-.12,-.44,-.76];for(const q of E){let B=g,H=z;if(d===n){const L=b.findIndex(me=>me.y<=q),G=b[L-1],ie=b[L],ve=G.clone().lerp(ie,(q-G.y)/(ie.y-G.y));B=ve.x+A/2,H=ve.z+k/2}d.push(new ho(P,.028,.1).rotateY(-Math.atan2(k,A)).translate(B,q,H))}}for(const d of t)for(const v of d.ladders??[])i(h(d),...v);for(const d of t){const{steps:v}=d;if(!v)continue;const{start:[y,w],forward:[g,z]}=v;for(const A of[-.35,.35]){const k=(b,E)=>[y+b*g-A*z,E,w+b*z+A*g],P=k(-.35,0);c(h(d),P[0],P[2]),l(h(d),[P,k(-.35,.68),k(-.21,.86),k(.12,.8),k(.95,.39),k(1.11,.21),k(1.11,-.74)]),s.push({x:P[0],z:P[2],r:.08})}}for(const[d,v]of t.flatMap(y=>y.showers??[]))c(r,d,v),l(r,[[d,0,v],[d,1.8,v],[d-.03,1.99,v],[d-.19,2.13,v],[d-.33,2.13,v],[d-.36,2.09,v]],.024),r.push(new D0(.031,.068,.046,20).translate(d-.36,2.07,v)),r.push(new D0(.027,.03,.07,16).rotateZ(Math.PI/2).translate(d-.041,1.04,v)),s.push({x:d,z:v,r:.07});const f=[],u=[];for(const[d,v]of t.flatMap(y=>y.covers??[]))f.push(new D0(.14,.14,.008,48).translate(d,.004,v)),u.push(new D0(.012,.012,.003,12).translate(d+.08,.009,v));for(const[d,v]of t.flatMap(y=>y.drains??[])){const y=new yt;y.box(d-.19,0,v-.19,d+.19,.006,v+.19),f.push(y.build()),u.push(new D0(.15,.15,.006,48).translate(d,.009,v));for(const w of[.054,.079,.104,.129])r.push(new jo(w,.004,6,48).rotateX(Math.PI/2).translate(d,.013,v));for(let w=0;w<4;w++)r.push(new ho(.27,.005,.008).rotateY(w*Math.PI/4).translate(d,.014,v));r.push(new D0(.042,.042,.01,24).translate(d,.015,v))}for(const[d,v]of[[f,e.coping],[u,e.ironBlack]]){if(!d.length)continue;const y=new wt(Uo(d),v);y.receiveShadow=!0,a.add(y)}const m=[],p=[];for(const d of t)for(const[v,y]of d.rings??[]){const{centre:w}=d,g=h(d),z=Math.atan2(w[0]-v,w[1]-y);c(g,v,y),g.push(new D0(.025,.031,1.23,12).translate(v,.615,y));const A=k=>k.translate(0,0,.104).rotateY(z).translate(v,.92,y);g.push(new ho(.042,.04,.21).rotateY(z).translate(v+.08*Math.sin(z),1.135,y+.08*Math.cos(z))),m.push(A(new jo(.287,.064,14,56)));for(let k=0;k<4;k++)p.push(A(new jo(.287,.066,14,6,.32).rotateZ(k*Math.PI/2-.16))),p.push(A(new jo(.351,.006,6,16,Math.PI/2).rotateZ(k*Math.PI/2)));s.push({x:v,z:y,r:.13})}for(const[d,v]of[[r,e.steel],[n,o],[m,e.lifeRing],[p,e.lifeRingWhite]]){if(!d.length)continue;const y=new wt(Uo(d),v);y.castShadow=y.receiveShadow=!0,a.add(y)}return{group:a,obstacles:s}}function S2(e){const t=y2(),{group:o,obstacles:a}=M2(e,[Cn,Gn],t);z2({group:o,obstacles:a},e,t);const s=new yt;s.box(-.535,0,-.435,.535,.046,.435),s.box(-.55,.046,-.45,.55,.51,.402),s.box(-.55,.046,.402,.55,.14,.45),s.box(-.55,.482,.402,.55,.51,.45);for(const i of[-.55,.48])s.box(i,.14,.402,i+.07,.482,.45);s.box(-.575,.51,-.475,.575,.555,.475),s.box(-.56,.555,-.46,.56,.57,.46);const r=Math.cos(.42),n=Math.sin(.42);for(let i=0;i<9;i++){const f=.159+.038*i,u=d=>[[-.007,-.021],[-.007,.021],[.007,.021],[.007,-.021]].map(([v,y])=>[d,f+r*v-n*y,.4275+n*v+r*y]),m=u(-.481),p=u(.481);for(let d=0;d<4;d++){const v=(d+1)%4;s.quad(m[d],p[d],p[v],m[v])}}const h=St({key:"north-pump",uniforms:{uApronSun:ft.uSunIntensity},surface:`
uniform float uApronSun;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float px = length(fwidth(wp));
  float grain = (vnoise(wp*145.)-.5)*(1.-smoothstep(.003,.011,px));
  float wash = fbm3(wp*8.);
  float toe = 1.-smoothstep(.015,.086,wp.y+.022*(wash-.5));
  s.albedo = mix(vec3(.85,.838,.81),vec3(.58,.53,.45),toe)
    * (.969+.059*wash+.055*grain);
  s.rough = .41+.13*wash+.08*grain+.14*toe;
  s.height = .00012*grain;
  s.ao = .57+.43*smoothstep(.0,.058,wp.y);
  return s;
}`}),l=h.onBeforeCompile;h.onBeforeCompile=function(i,f){l.call(this,i,f),i.fragmentShader=i.fragmentShader.replace("#include <lights_fragment_end>",`
    {
      vec3 n = inverseTransformDirection(geometryNormal,viewMatrix);
      float coverage = mix(.73,.45,smoothstep(.04,.57,vPWorld.y));
      float lower = .5*(1.-n.y)*coverage;
      vec3 incident = vec3(2.45,2.55,2.75)+.64*uSunColor*uApronSun*max(0.,uSunDir.y);
      vec3 stone = vec3(.81,.73,.60)*incident;
      iblIrradiance += uBounce*lower*max(vec3(0.),stone-.6*uGroundBounce);
    }
    #include <lights_fragment_end>`)};const c=new wt(s.build(),h);return c.position.set(-171.28,0,19.6),c.rotation.y=Pt.degToRad(40.1),c.castShadow=c.receiveShadow=!0,o.add(c),a.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:a}}function z2(e,t,o){const a=[],s=[],r=(m,p,d,v=0)=>new D0(m,m,d-p,16).translate(0,(p+d)/2,v);a.push(r(.085,0,.018),r(.024,.015,2.02),r(.032,1.04,1.12),r(.024,1.97,2.02,.38));const n=new jo(.19,.024,10,28,Math.PI);a.push(n.rotateY(Math.PI/2).translate(0,2.02,.19),new D0(.026,.058,.08,20).translate(0,1.94,.38),new D0(.018,.018,.07,12).rotateX(Math.PI/2).translate(0,1.08,.05),new D0(.012,.012,.12,10).rotateX(Math.PI/2).translate(0,.36,.07),r(.011,.31,.36,.13)),s.push(r(.052,1.895,1.901,.38));const h=new O0;for(const[m,p]of[[a,o],[s,t.ironBlack]]){const d=new wt(Uo(m),p);d.castShadow=d.receiveShadow=!0,h.add(d)}for(const m of qa.showers.filter(p=>p.id.startsWith("np-shower-north-"))){const[p,d]=m.at,v=h.clone();v.name=m.id,v.position.set(p,0,d),v.rotation.y=Pt.degToRad(m.turn),e.group.add(v),e.obstacles.push({x:p,z:d,r:.085})}const l=qa.hatches.find(m=>m.id==="np-east-deck-hatch"),[c,i]=l.size,f=St({key:"north-hatch",params:{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = (uv-.5)*vec2(${c},${i});
  vec2 edge = vec2(${c},${i})*.5-abs(q);
  float rim = min(edge.x,edge.y);
  // The short end strip continues through both corners in IMG_3169.
  bool endStrip = edge.x < .076;
  float along = endStrip ? q.y : q.x;
  float across = endStrip ? edge.x : edge.y;
  float px = max(.0001,length(fwidth(q)));
  // IMG_3169. Small transverse slots run in rows. Average the void
  // fraction once individual slots become smaller than a pixel.
  float gap = abs(fract(along/.024)-.5)*.024;
  float row = abs(fract((across-.008)/.009)-.5)*.009;
  // At an oblique angle the rows can merge while the long bars are
  // still distinct. Integrate each axis independently, including corners.
  vec2 footprint = max(abs(dFdx(q)),abs(dFdy(q)));
  vec2 axes = endStrip ? footprint.yx : footprint;
  float bars = mix(1.-smoothstep(.007,.010,gap),.7083,smoothstep(.005,.014,axes.x));
  float rows = mix(1.-smoothstep(.001,.003,row),.4444,smoothstep(.0018,.005,axes.y));
  float slot = bars*rows;
  slot *= smoothstep(.005,.009,rim)*(1.-smoothstep(.067,.071,across));
  float seam = 1.-smoothstep(.0015,.0015+px,abs(rim-.077));
  float grit = mix(vnoise2(q*140.),.5,smoothstep(.003,.012,px));
  // Pale mortar border around a single piece of banded stone. The
  // grain direction and mineral colours are estimated from the corner.
  vec2 strata = vec2(q.x+.4*q.y,q.y-.4*q.x);
  float band = fbm2(strata*vec2(5.,16.)+.8*fbm2(q*7.));
  float vein = 1.-smoothstep(.006,.025+px,abs(band-.49));
  vec3 stone = mix(vec3(.46,.42,.39),vec3(.77,.75,.72),smoothstep(.18,.80,band));
  stone = mix(stone,vec3(.84,.81,.75),.65*vein);
  float chips = vnoise2(strata*vec2(39.,75.)+band*2.);
  float calcite = smoothstep(.58,.79,chips+.13*grit);
  stone = mix(stone,vec3(.90,.86,.79),.45*calcite*(1.-smoothstep(.009,.027,px)));
  stone = mix(vec3(.68,.56,.40)*(.85+.3*chips),stone,smoothstep(.125,.132,rim+.009*grit));
  s.albedo = mix(vec3(.84,.83,.77),stone,smoothstep(.076,.079,rim))
    *(.91+.17*grit)*(1.-.88*slot)*(1.-.76*seam);
  s.rough = .83;
  s.height = .0007*grit-.002*slot-.002*seam+.0006*vein;
  return s;
}`}),u=new wt(new Ma(c,i).rotateX(-Math.PI/2),f);u.name=l.id,u.rotation.y=Pt.degToRad(l.turn),u.position.set(l.at[0],0,l.at[1]),u.receiveShadow=!0,e.group.add(u)}function k2(e,t,o=!1){const s=Math.max(96,Math.round(512/t*.22)),r=document.createElement("canvas");r.width=512,r.height=s;const n=r.getContext("2d");n.fillStyle="#e9e6dc",n.fillRect(0,0,512,s);const h=Math.max(1,Math.round(t/.15));n.strokeStyle="rgba(120,120,110,0.55)",n.lineWidth=2;for(let c=1;c<h;c++)n.beginPath(),n.moveTo(c/h*512,0),n.lineTo(c/h*512,s),n.stroke();if(n.strokeStyle="#1d3f8f",n.lineWidth=s*.06,n.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),n.fillStyle="#1d3f8f",n.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",n.textAlign="center",n.textBaseline="middle",n.fillText(e,512/2,s*.54,512*.86),e==="CALLE ELENA 18 36"){n.clearRect(0,0,512,s);let c=0;for(const i of e.split(" ")){const f=i.length*34;n.fillStyle="#14181e",n.fillRect(c,15,f,66),n.fillStyle="#faf9ed",n.font="bold 44px Georgia, serif",n.fillText(i,c+f/2,50,f-6),c+=f+12}}if(o||e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const c=512/e.length;n.clearRect(0,0,512,s),n.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...e].forEach((i,f)=>{i!==" "&&(n.fillStyle="#181923",n.fillRect(f*c+1,0,c-2,s),n.fillStyle="#fffced",n.fillText(i,(f+.5)*c,s*.54,c-5))})}const l=new En(r);return l.colorSpace=ya,l.anisotropy=4,l}function Ds(e,t=18){return new Sa(e.map(([o,a])=>new g0(o,a)),t)}function P2(){const e=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],t=new yt,o=64,a=t.vertex([0,-.008,0],[0,-1,0],0,0),s=t.vertex([0,.009,0],[0,1,0],0,0);let r=[];for(const[l,c,i]of e){const f=i*Math.PI/180,u=Array.from({length:o},(m,p)=>{const d=2*Math.PI*p/o,v=Math.cos(d),y=Math.sin(d),w=v*l/1e3,g=y*l/1e3;return t.vertex([w,c/1e3,g],[v*Math.sin(f),Math.cos(f),y*Math.sin(f)],w,g)});for(let m=0;m<o;m++){const p=(m+1)%o;r.length?(t.tri(r[m],u[m],u[p]),t.tri(r[m],u[p],r[p])):t.tri(a,u[m],u[p])}r=u}for(let l=0;l<o;l++)t.tri(s,r[(l+1)%o],r[l]);const n=St({key:"elena-lawn-cover",surface:`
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
}`}),h=new wt(t.build(),n);return h.name="elena-lawn-cover",h.position.set(-154.68,.098,61.42),h.receiveShadow=!0,h}function A2(e,t){const o=new O0;o.name="props";const a=[],s=[];for(const g of t.signs){const z=g.h??(g.text.length<=3?.18:.22),A=new Ma(g.w,z),k=Sn(k2(g.text,g.w,g.darkTiles),new Ye(.8,.8,.76),"sign-"+g.text.replace(/\s/g,"")),P=new wt(A,k);P.position.set(g.x+g.nx*.012,g.y,g.z+g.nz*.012),P.lookAt(g.x+g.nx,g.y,g.z+g.nz),o.add(P)}const r=Ds([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),n=Ds([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),h=Ds([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),l=Ds([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),c=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],i=Ds(c,32),f=i.getIndex().array,u=(c.length-1)*6,m=[],p=[];for(let g=0;g<f.length;g+=u){const z=g+u;m.push(...f.subarray(g,z-6)),p.push(...f.subarray(z-6,z))}i.setIndex(m.concat(p)),i.clearGroups(),i.addGroup(0,m.length,0),i.addGroup(m.length,p.length,1);const d=St({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${Le.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${Fe.ox},${Fe.oz}), vec2(${Fe.cx},${Fe.cz})));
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
    }`}),v=(g,z,A,k,P="none",b=!1,E=0)=>{const q=E?new wt(i,[d,e.soil]):new wt(b?h:k?r:n,b?e.ceramicBlue:e.pot);E&&!k&&q.scale.set(.66,.64,.66),q.position.set(g,z+(E?.012*(k?1:.7):.03),A);const B=new wt(l,E?d:e.pot);B.position.set(g,z,A),B.scale.setScalar(k?1:.7),B.receiveShadow=!0,o.add(B),q.rotation.y=g*3.1,q.castShadow=!0,q.receiveShadow=!0,o.add(q);const H=k?.5:b?.55:.31;a.push({x:g,y:z+H+(E&&k?.47-E*.055:k?.45:.26),z:A,r:E&&k?.46:k?.48:.28,n:k?520:180,flower:P,hall:!!E}),s.push({x:g,z:A,r:k?.38:.25})};for(const g of[-1,1]){const[z,A]=$(Fe,8.25,g);v(z,Le,A,!0,"none",!1,g)}const y=new yt,w=new yt;for(const[g,z]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[A,k]=$(Fe,g,z),P=(b,E,q,B,H,L,G)=>{const[ie,ve]=$(Fe,g+E,z+q);b.obox(ie,ve,Fe.ax,Fe.az,B,H,Le+L,Le+G)};P(y,0,0,.677,.395,0,.255),P(w,0,0,.636,.357,.255,.292);for(const b of[-1,1])P(y,b*.33,0,.04,.42,.255,.314),P(y,0,b*.19,.62,.04,.255,.314);s.push({x:A,z:k,r:.25}),a.push({x:A,y:Le+.57,z:k,r:.28,n:180,flower:"none",hall:!0});for(let b=0;b<3;b++){const[E,q]=$(Fe,g+.24*b,z);a.push({x:E,y:Le+.81+b*.23+(z>0?.12:0),z:q,r:.34+.03*b,n:235,hall:!0})}}for(const g of[new wt(y.build(),e.painted),new wt(w.build(),e.soil)])g.castShadow=g.receiveShadow=!0,g.name="elena-hedge-bed",o.add(g);for(const[g,z,A]of[[1.78,-Yt+.35,!0],[1.68,Yt-.35,!0],[5.6,-Yt+.3,!1]]){const[k,P]=$(v0,g,z);v(k,At,P,A,"none",!A)}for(const g of[-1,1]){const[z,A]=$(i0,H0-1.72,g*.86);v(z,At,A,!1,"red")}for(const[g,z]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])v(g,0,z,!1,"red");{const g=new yt,[z,A]=$(v0,5.75,Yt-.28),k=v0.ax,P=v0.az;for(let E=-2;E<=2;E++)g.obox(z+v0.cx*E*.082,A+v0.cz*E*.082,k,P,1.5,.074,.42,.46);for(const E of[.55,.67,.79])g.obox(z+v0.cx*.17,A+v0.cz*.17,k,P,1.5,.045,E,E+.105);for(const E of[-.65,.65])g.obox(z+k*E,A+P*E,k,P,.06,.4,0,.42),g.obox(z+k*E+v0.cx*.17,A+P*E+v0.cz*.17,k,P,.05,.05,.42,.9);const b=new wt(g.build().translate(0,At,0),e.timberBench);b.castShadow=!0,b.receiveShadow=!0,o.add(b),s.push({x:z+k*.5,z:A+P*.5,r:.35},{x:z-k*.5,z:A-P*.5,r:.35})}return o.add(P2()),{group:o,balls:a,obstacles:s}}const E2=`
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
}`,T2=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function I2(e){const t=new O0;t.name="motes";const o=[];for(const s of e){const r=new Float32Array(s.n*3),n=new Float32Array(s.n*4);for(let p=0;p<s.n;p++)n[p*4]=Math.random(),n[p*4+1]=Math.random(),n[p*4+2]=Math.random(),n[p*4+3]=Math.random();const h=new ro;h.setAttribute("position",new Ga(r,3)),h.setAttribute("aSeed",new Ga(n,4));const l=s.a1-s.a0,c=s.c1-s.c0,i=new xa({vertexShader:E2,fragmentShader:T2,uniforms:{uTime:ft.uTime,uSunColor:ft.uSunColor,tShadow:{value:null},uShadowMat:{value:new A0},uBoxMin:{value:new j(0,s.y0,0)},uBoxSize:{value:new j(l,s.y1-s.y0,c)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:Sr,depthWrite:!1,transparent:!0}),f=new zr(h,i);f.frustumCulled=!1;const[u,m]=$(s.f,s.a0,s.c0);f.matrixAutoUpdate=!1,f.matrix.makeBasis(new j(s.f.ax,0,s.f.az),new j(0,1,0),new j(s.f.cx,0,s.f.cz)),f.matrix.setPosition(u,0,m),f.renderOrder=20,t.add(f),o.push(i)}return{group:t,bind:(s,r)=>{const n=s.shadow.map;for(const h of o)h.uniforms.tShadow.value=n?n.texture:null,h.uniforms.uShadowMat.value.copy(s.shadow.matrix),h.uniforms.uPx.value=r,h.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,h.visible=!!n}}}async function D2(e,t,o){const a=new O0;a.name="world";const s=x2(),r=()=>new Promise(F=>setTimeout(F,0));t(.05,"Laying the terracotta");const n=ac(zc(Pc)),h=new wt(Vc(F1),n);h.receiveShadow=!0,h.name="ground",a.add(h);{const F=new ro,O=[[1,$0,-nt,.12],[q0.level.rampLength,$0,.12,nt],[$0,c0.a1,-c0.hw,c0.hw],[k0.a0,k0.a1+.3,-1.7,k0.hw]],oe=[],ne=[];for(const[vt,_t,Ut,a0]of O){const e0=oe.length/3;for(const[jt,$t]of[[vt,Ut],[_t,Ut],[_t,a0],[vt,a0]]){const[Jt,y0]=$(Fe,jt,$t);oe.push(Jt,Le,y0)}ne.push(e0,e0+2,e0+1,e0,e0+3,e0+2)}if(F.setAttribute("position",new n0(oe,3)),F.setAttribute("normal",new n0(oe.map((vt,_t)=>_t%3===1?1:0),3)),F.setAttribute("uv",new n0(new Array(oe.length/3*2).fill(0),2)),F.setIndex(ne),F.computeVertexNormals(),F.getAttribute("normal").getY(0)<0){for(let vt=0;vt<ne.length;vt+=3)[ne[vt+1],ne[vt+2]]=[ne[vt+2],ne[vt+1]];F.setIndex(ne),F.computeVertexNormals()}const Je=new wt(F,n);Je.receiveShadow=!0,a.add(Je)}await r();const l=new yt,c=(F,O,oe,ne,je,Je,vt=Je)=>{const _t=(Ut,a0,e0)=>{const[jt,$t]=$(F,Ut,a0);return[jt,e0,$t]};l.quad(_t(O,ne,Je),_t(O,je,Je),_t(oe,je,vt),_t(oe,ne,vt))},i=-1.075;c(mt,0,_0,i,.02,0,At);const[f,u]=$(mt,0,i),[m,p]=$(mt,_0,i),d=[-mt.cx,0,-mt.cz];l.tri(l.vertex([f,0,u],d,0,0),l.vertex([m,At,p],d,_0,At),l.vertex([m,0,p],d,_0,0)),L0.forEach((F,O)=>c(mt,F,L0[O+1]??_0,.02,.78,At*(O+1)/L0.length)),a.add(Xc(s,n)),a.add(Uc(s)),a.add(Nc(s,n)),a.add(Hc(s,o.foliageDensity)),c(mt,_0,v1,-1.12,1.12,At);const v=(F,O=!1)=>{const oe=vt=>ot(mt,...$(v0,vt,F))[1],ne=O?j0:(-1.12-oe(0))/(oe(1)-oe(0)),[je,Je]=$(v0,ne,F);return[je,At+(O?.001:0),Je]};l.quad(v(-Yt),v(Yt),v(Yt,!0),v(-Yt,!0)),c(K0,0,Rt.end,-.64,Rt.across[0],0,.5),Rt.risers.forEach((F,O)=>c(K0,F+Zo,Rt.risers[O+1]??Rt.end,Rt.across[0],Rt.across[1],.5*(O+1)/Rt.risers.length)),a.add(Zc(s));const y=to.find(F=>F.id==="miguel-inner");for(let F=1;F<y.pts.length;F++){const[O,oe]=y.pts[F-1],[ne,je]=y.pts[F],Je=Kt([O,oe],[ne-O,je-oe]);c(Je,-.07,Math.hypot(ne-O,je-oe)+.07,-1.15,1.15,At+5e-4*F)}const w=(F,O)=>{const[oe,ne]=$(i0,-.35,F);if(O)return[oe,At+.002,ne];const Je=(-1.5-ot(z0,oe,ne)[1])/(i0.ax*z0.cx+i0.az*z0.cz);return[oe+i0.ax*Je,At,ne+i0.az*Je]};l.quad(w(-1.27,!0),w(1.27,!0),w(1.27,!1),w(-1.27,!1)),A1.draw(l);const g=new wt(l.build(),n);g.receiveShadow=!0,g.name="cervantes-upper-lane",a.add(g),t(.2,"Raising the walls");const z=w2(s);z.signs.push(...Xr),a.add(z.group),a.add(Mc(s,o.foliageDensity,!1)),await r(),t(.45,"Filling the pools");const A=S2(s);a.add(A.group);const k=A2(s,z);a.add(k.group),await r();const P=[...A.obstacles,...k.obstacles],b=(F,O)=>{if(qc(F,O))return!1;const[oe,ne]=ot(Fe,F,O);if(oe>=c0.a1-.34&&oe<=k0.a1&&Math.abs(ne)<k0.hw)return!1;const je=oe>$0-.55?1.15:nt;let Je=oe>=-1.38&&oe<c0.a1-.34&&Math.abs(ne)<je-.22;if(ia(oe,ne,.22)&&(Je=!0),oe>=0&&oe<c0.a1&&Math.abs(ne)<nt&&!Je)return!1;for(const Ft of to){const Ve=Bo(Ft,F,O);Ve.d<=Ft.hw-.05&&Ve.s>=Ft.walk[0]&&Ve.s<=Ft.walk[1]&&(Je=!0)}if(!Je)for(const Ft of W0)U0(Ft,F,O,-.22)&&(Je=!0);!Je&&F>Mt.x0+.25&&F<Mt.x1&&O>Mt.z0+.25&&O<Mt.z1-.25&&(Je=!0),!Je&&F>-137.65&&F<-119.7&&O>85.8&&O<99.3&&(Je=ra(F,O)||F>-137.58+Math.max(0,O-89.43)*.45&&F<-121&&O>86.3&&O<98);const[vt,_t]=ot(Zs,F,O);vt>=-.56&&vt<Xo-.22&&Math.abs(_t)<.31&&(Je=!0);const[Ut,a0]=ot(K0,F,O);if(Ut>=0&&Ut<Rt.end&&(a0<-.6||a0>Rt.across[1])&&Math.abs(a0)<1.4||Ut>2.4&&Ut<3.7&&Math.abs(a0)>.61&&Math.abs(a0)<1.4||(Je=Fr(F,O)||ji(F,O)||Na(F,O)||(Br(F,O)??Je),jr(F,O)||!Je&&!Rr(F,O))||O>89&&O<101&&F<-134&&F>-140&&(Po(F,O,ua)||Tr(F,O,ua)<.22))return!1;const[e0,jt]=ot(i0,F,O);if(e0>H0-1.39&&e0<H0-.78&&Math.abs(jt)>.8&&Math.abs(jt)<1.8||e0>-.78&&e0<.1&&Math.abs(jt)>.63&&Math.abs(jt)<1.9)return!1;const[$t,Jt]=ot(S0,F,O);if($t>-1&&$t<.4&&Math.abs(Jt)>.51&&Math.abs(Jt)<3.9)return!1;const[y0,w0]=ot(v0,F,O);if(Math.abs(y0-j0+.15)<.36&&Math.abs(w0)>.9&&Math.abs(w0)<Yt+.3||y0>eo-.48&&y0<eo+.15&&Math.abs(w0)>1.14&&Math.abs(w0)<1.94||Bi(F,O,.38)||$i(F,O,.38))return!1;for(const Ft of P)if(Math.hypot(F-Ft.x,O-Ft.z)<Ft.r+.2)return!1;return!0};t(.6,"Training the bougainvillea");const E=s2(s,z,o.foliageDensity,(F,O,oe)=>pa(F,O,oe),k.balls);a.add(E.group);const q=Ac(E.group,s,o.foliageDensity);for(const F of E.obstacles)P.push(F);await r();const B=[];for(const F of z.lanterns.filter(O=>O.hanging)){const O=new kr(16761993,1.3,6.5,2);O.position.set(F.x,F.y-.9,F.z),O.castShadow=!1,a.add(O),B.push(O)}const H=[];{const[F,O]=$(Fe,$0/2,0);H.push([F,O,Fe.ax,Fe.az,$0/2,nt,Eo,2.4]);const[oe,ne]=$(v0,(j0+eo)/2,0),[je,Je]=$(i0,H0/2,0);H.push([je,Je,i0.ax,i0.az,H0/2,1.27,no,1.5]),H.push([oe,ne,v0.ax,v0.az,(j0-eo)/2,Yt,no,2.2])}ks("covered passages",H.length,ft.uCoverA.value.length),H.forEach((F,O)=>{ft.uCoverA.value[O].set(F[0],F[1],F[2],F[3]),ft.uCoverB.value[O].set(F[4],F[5],F[6],F[7])});const L=H.map(F=>({cx:F[0],cz:F[1],ax:F[2],az:F[3],halfLen:F[4]+1.2,halfWidth:F[5]+.2,height:F[6]+.2,density:.2}));{const F=c0.a0,O=k0.a1,[oe,ne]=$(Fe,(F+O)/2,0);L.push({cx:oe,cz:ne,ax:Fe.ax,az:Fe.az,halfLen:(O-F)/2,halfWidth:c0.hw+.2,height:3.6,density:.18})}ks("shaft air boxes",L.length,h0.air);const G=(F,O)=>{for(const oe of H){const ne=F-oe[0],je=O-oe[1],Je=ne*oe[2]+je*oe[3],vt=-ne*oe[3]+je*oe[2];if(Math.abs(Je)<oe[4]&&Math.abs(vt)<oe[5]+.1)return Math.min(1,(oe[4]-Math.abs(Je))/2)}return 0},ie=(F,O)=>{for(const je of j1.mats){const Je=F-je.x,vt=O-je.z,_t=Math.cos(je.angle),Ut=Math.sin(je.angle);if(Math.abs(_t*Je+Ut*vt)<je.along&&Math.abs(-Ut*Je+_t*vt)<je.across)return"pebble"}const[oe,ne]=ot(Fe,F,O);if(ia(oe,ne)&&Math.abs(ne)>nt)return"tile";if(oe>0&&oe<1.65&&ne>.12&&ne<nt)return"rubber";for(const je of W0)if(U0(je,F,O)&&je.kind===2)return"glaze";if(Na(F,O)&&g1(F,O)[0]>=.15)return"tile";if(ra(F,O)||O>85&&F>-139)return"deck";for(const je of to)if(Bo(je,F,O).d<je.hw&&je.kind===2)return"glaze";return"tile"},ve=I2([{f:Fe,a0:.2,a1:$0,c0:-nt+.05,c1:nt-.05,y0:Le+.1,y1:Eo-.1,n:1400},{f:Fe,a0:$0,a1:k0.a1,c0:-1.7,c1:k0.hw,y0:Le+.1,y1:3.3,n:1600}]);a.add(ve.group),e.add(a),t(1,"Ready");const me=[...E.emitters,{x:la[0],z:la[1],kind:"pool"},{x:ca[0],z:ca[1],kind:"pool"}];return{group:a,sections:q,mats:s,arch:z,walkable:b,groundY:I1,surfaceAt:ie,coverAt:G,airs:L,lights:B,emitters:me,motes:ve}}const q2=2.1,r1=3.8,C2=.75;class G2{constructor(t){ke(this,"x",0);ke(this,"z",0);ke(this,"yaw",0);ke(this,"pitch",0);ke(this,"eye",1.62);ke(this,"y",0);ke(this,"vx",0);ke(this,"vz",0);ke(this,"phase",0);ke(this,"crouchT",0);ke(this,"yawVel",0);ke(this,"dip",0);ke(this,"lastGround",0);ke(this,"onStep",null);ke(this,"speed",0);this.env=t}teleport(t,o,a,s,r){this.x=t,this.z=o,this.yaw=a*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(t,o),this.y=r!==void 0?r-this.eye:this.lastGround}update(t,o,a){var k;this.yaw+=o.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-o.lookDY)),this.yawVel=this.yawVel*.85+o.lookDX/Math.max(t,.001)*.15;const s=o.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,t*8);const r=o.crouch?C2:o.run?r1:q2,n=Math.sin(this.yaw),h=-Math.cos(this.yaw),l=Math.cos(this.yaw),c=Math.sin(this.yaw);let i=n*o.move.y+l*o.move.x,f=h*o.move.y+c*o.move.x;const u=Math.hypot(i,f);u>1&&(i/=u,f/=u);const m=i*r,p=f*r,d=u>.01?7:9;this.vx+=(m-this.vx)*Math.min(1,t*d),this.vz+=(p-this.vz)*Math.min(1,t*d);const v=this.x,y=this.z,w=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*t/.08));for(let P=0;P<w;P++){const b=this.vx*t/w,E=this.vz*t/w,q=this.x+b,B=this.z+E;this.env.walkable(q,B)?(this.x=q,this.z=B):this.env.walkable(q,this.z)?(this.x=q,this.vz*=.5):this.env.walkable(this.x,B)?(this.z=B,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const g=Math.hypot(this.x-v,this.z-y);this.speed=t>0?g/t:0;const z=this.env.groundY(this.x,this.z);Math.abs(z-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=z,this.y+=(z-this.y)*Math.min(1,t*10),this.dip*=Math.exp(-t*7);const A=this.phase;this.phase+=g*(o.run?2.15:2.6),Math.floor(A/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((k=this.onStep)==null||k.call(this,this.speed))}apply(t,o,a){const s=this.eye-(this.eye-1.05)*this.crouchT,r=o,n=Math.min(1,this.speed/r1),h=Math.abs(Math.sin(this.phase))*(.022+.03*n)*r*Math.min(1,this.speed/.6),l=Math.sin(this.phase)*.012*r*Math.min(1,this.speed/.6),c=Math.sin(a*1.6)*.004*r,i=Math.cos(this.yaw),f=Math.sin(this.yaw);t.position.set(this.x+i*l,this.y+s+h+c-this.dip*r,this.z+f*l),t.rotation.order="YXZ";const u=Pt.clamp(-this.yawVel*.012,-.05,.05)*r+Math.sin(this.phase*.5)*.004*r*n;t.rotation.set(this.pitch+Math.sin(a*.9)*.002*r,-this.yaw,u)}}function i1(e,t,o=!1){const a=Math.floor(e.sampleRate*t),s=e.createBuffer(2,a,e.sampleRate);for(let r=0;r<2;r++){const n=s.getChannelData(r);let h=0,l=0,c=0;for(let i=0;i<a;i++){const f=Math.random()*2-1;o?(h=.99765*h+f*.099,l=.963*l+f*.2965,c=.57*c+f*1.0526,n[i]=(h+l+c+f*.1848)*.18):n[i]=f}}return s}function c1(e,t,o){const a=Math.floor(e.sampleRate*t),s=e.createBuffer(2,a,e.sampleRate);for(let r=0;r<2;r++){const n=s.getChannelData(r);for(let h=0;h<a;h++){const l=h/e.sampleRate;n[h]=(Math.random()*2-1)*Math.pow(1-l/t,3)*.5}for(const h of o){const l=Math.floor((h+r*.0031)*e.sampleRate);l<a&&(n[l]+=.6*(1-h/t))}}return s}class _2{constructor(t){ke(this,"ctx",null);ke(this,"master");ke(this,"dry");ke(this,"wetIn");ke(this,"wetOut");ke(this,"passageSend");ke(this,"courtSend");ke(this,"noise");ke(this,"pink");ke(this,"cicadas",[]);ke(this,"pools");ke(this,"poolGain");ke(this,"poolPanner");ke(this,"outside");ke(this,"nextSong",0);ke(this,"nextVoice",0);ke(this,"birds");ke(this,"whistle");ke(this,"enabled",!0);this.pools=t.filter(o=>o.kind==="pool"),this.birds=t.filter(o=>o.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const o=new t;this.ctx=o,o.resume(),this.noise=i1(o,3),this.pink=i1(o,6,!0);const a=o.createBiquadFilter();a.type="highpass",a.frequency.value=36;const s=o.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=o.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,o.currentTime,.18),this.master.connect(a).connect(s).connect(o.destination),this.dry=o.createGain(),this.dry.connect(this.master),this.outside=o.createGain(),this.outside.connect(this.dry),this.wetIn=o.createGain(),this.wetOut=o.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const r=o.createConvolver();r.buffer=c1(o,.75,[.009,.018,.027,.041,.055]);const n=o.createConvolver();n.buffer=c1(o,1.3,[.03,.07]),this.passageSend=o.createGain(),this.courtSend=o.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(r).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(n).connect(this.wetOut),o.listener.positionY.value=1.6,this.beds()}setEnabled(t){t&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=t,this.ctx&&this.master.gain.setTargetAtTime(t?.9:0,this.ctx.currentTime,.1)}loop(t,o=1){const a=this.ctx.createBufferSource();return a.buffer=t,a.loop=!0,a.playbackRate.value=o,a.loopStart=Math.random()*.5,a.start(0,Math.random()*t.duration),a}panner(t,o,a,s=3,r=1.2){const n=this.ctx.createPanner();return n.panningModel="HRTF",n.distanceModel="inverse",n.refDistance=s,n.rolloffFactor=r,n.positionX.value=t,n.positionY.value=o,n.positionZ.value=a,n}beds(){const t=this.ctx;{const s=this.loop(this.pink,1),r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.4;const n=t.createGain();n.gain.value=.016;const h=t.createOscillator();h.frequency.value=.07;const l=t.createGain();l.gain.value=.009,h.connect(l).connect(n.gain),h.start(),s.connect(r).connect(n).connect(this.outside)}for(const[s,r,n]of[[-214,8.3,.67],[-75,11.8,.84]]){const h=t.createBiquadFilter();h.type="lowpass",h.frequency.value=750,h.Q.value=-3;const l=t.createGain();l.gain.value=.037;const c=t.createOscillator();c.frequency.value=1/r;const i=t.createGain();i.gain.value=.022,c.connect(i).connect(l.gain);const f=t.createGain();f.gain.value=420,c.connect(f).connect(h.frequency),c.start(),this.loop(this.pink,n).connect(h).connect(l).connect(this.panner(s,0,250,85,.35)).connect(this.outside)}const o=this.birds,a=[];for(const s of o)a.every(r=>Math.hypot(r.x-s.x,r.z-s.z)>12)&&a.push(s);for(const s of a.slice(0,7)){const r=this.loop(this.noise,1),n=t.createBiquadFilter();n.type="bandpass",n.frequency.value=4200+Math.random()*2500,n.Q.value=6;const h=t.createGain();h.gain.value=0;const l=t.createOscillator();l.type="square",l.frequency.value=55+Math.random()*60;const c=t.createGain();c.gain.value=.5,l.connect(c).connect(h.gain),l.start();const i=t.createGain();i.gain.value=0;const f=this.panner(s.x,3.5,s.z,2.5,1.4);r.connect(n).connect(h).connect(i).connect(f),f.connect(this.dry),f.connect(this.wetIn),this.cicadas.push({g:i,p:f,x:s.x,z:s.z})}{const s=this.loop(this.noise,.5),r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=600,r.Q.value=3,this.poolGain=t.createGain(),this.poolGain.gain.value=0;const n=t.createOscillator();n.frequency.value=.6;const h=t.createGain();h.gain.value=300,n.connect(h).connect(r.frequency),n.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),s.connect(r).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=t.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=t.currentTime+.65}song(t,o){const a=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const r=this.birds.filter(f=>{const u=Math.hypot(t-f.x,o-f.z);return u>5&&u<17}),n=r[Math.floor(Math.random()*r.length)]??this.birds[0];if(!n){this.nextSong=1/0;return}const h=this.panner(n.x,4.4,n.z,8,.65);h.connect(this.outside);const l=.91+Math.random()*.18;let c=a.currentTime+.04;const i=(f,u,m,p,d)=>{const v=a.createOscillator();v.setPeriodicWave(this.whistle);const y=f*(.9+Math.random()*.2);v.frequency.setValueAtTime(u*l,c),v.frequency.exponentialRampToValueAtTime(m*l,c+y*.32),v.frequency.exponentialRampToValueAtTime(p*l,c+y*.86),v.frequency.exponentialRampToValueAtTime(p*l*.92,c+y);const w=a.createGain();w.gain.setValueAtTime(0,c);const g=d*(2+Math.random()*.5);w.gain.linearRampToValueAtTime(g,c+.012),w.gain.exponentialRampToValueAtTime(g*.65,c+y*.62),w.gain.linearRampToValueAtTime(0,c+y),v.connect(w).connect(h),v.start(c),v.stop(c+y),c+=y+.008+Math.random()*.014};if(!s)i(.19,1740,2310,2100,.021),i(.1,2040,1790,1590,.016),c+=.08+Math.random()*.12,i(.13,1470,1690,2590,.019),Math.random()<.7&&i(.15,2610,2490,1780,.014);else{i(.095,2980,3550,2460,.012),c+=.1;const f=3+Math.floor(Math.random()*4);for(let u=0;u<f;u++){const m=3420-u*95;i(.062,m,m*1.15,m*.75,.012-u*.001)}}this.nextSong=c+2.2+Math.random()*4.8}step(t,o,a){if(!this.ctx||!this.enabled)return;const s=this.ctx,r=s.currentTime,n=s.createBufferSource();n.buffer=this.noise;const h=s.createBiquadFilter(),l=s.createBiquadFilter(),c=s.createGain(),i=(a?.4:1)*(.5+Math.min(.5,o/5))*(.94+Math.random()*.12);let f=.06;switch(t){case"glaze":h.type="bandpass",h.frequency.value=3200,h.Q.value=1.5,f=.09;break;case"pebble":h.type="bandpass",h.frequency.value=2200,h.Q.value=.6,f=.12;break;case"rubber":h.type="lowpass",h.frequency.value=320,h.Q.value=.7,f=.08;break;case"deck":h.type="bandpass",h.frequency.value=1500,h.Q.value=1,f=.05;break;default:h.type="bandpass",h.frequency.value=2400,h.Q.value=1.1,f=.06}if(l.type="peaking",l.frequency.value=350,l.gain.value=8,c.gain.setValueAtTime(0,r),c.gain.linearRampToValueAtTime(.32*i,r+.004),c.gain.exponentialRampToValueAtTime(.001,r+f),n.playbackRate.value=.94+Math.random()*.12,n.connect(h).connect(l).connect(c),c.connect(this.dry),c.connect(this.wetIn),n.start(r,Math.random()*2,f+.02),t==="pebble")for(let u=1;u<3;u++){const m=s.createBufferSource();m.buffer=this.noise;const p=s.createGain();p.gain.setValueAtTime(0,r+u*.025),p.gain.linearRampToValueAtTime(.12*i,r+u*.025+.003),p.gain.exponentialRampToValueAtTime(.001,r+u*.025+.04),m.connect(h),m.connect(p).connect(this.dry),m.start(r+u*.025,Math.random()*2,.05)}}update(t,o,a,s,r,n){if(!this.ctx)return;const h=this.ctx,l=h.listener,c=h.currentTime;l.positionX&&(l.positionX.setTargetAtTime(t,c,.05),l.positionY.setTargetAtTime(o,c,.05),l.positionZ.setTargetAtTime(a,c,.05),l.forwardX.setTargetAtTime(Math.sin(s),c,.05),l.forwardY.value=0,l.forwardZ.setTargetAtTime(-Math.cos(s),c,.05),l.upX.value=0,l.upY.value=1,l.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*r,c,.3),this.courtSend.gain.setTargetAtTime(.25*(1-r),c,.3),this.cicadas.forEach((u,m)=>{const p=Math.max(0,Math.sin(n*(.09+m*.013)+m*2.1));u.g.gain.setTargetAtTime(.019*p*p*(1-.6*r),c,.5)});let i=1/0,f;for(const u of this.pools){const m=Math.hypot(t-u.x,a-u.z);m<i&&(i=m,f=u)}f&&(this.poolPanner.positionX.value=f.x,this.poolPanner.positionZ.value=f.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-i/14),c,.4),this.outside.gain.setTargetAtTime(1-r*.59,c,.32),this.enabled&&c>=this.nextSong&&this.song(t,a)}}const H1=Kt([-100.46,74.56],[45.08,-26.42]),R2=(e,t)=>$(H1,e,t),J2=(e,t)=>ot(H1,e,t),W2={x0:-125,x1:-46,z0:38,z1:154};function ds(e,t,o,a,s,r,n){const[h,l]=R2(a,s);return{id:e,label:t,photo:"IMG_"+o,x:h,z:l,yaw:r,pitch:n,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const cn=[ds("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),ds("E2A","Eva · pool gate",2504,.045,0,239.6,-12),ds("E2B","Eva · bench",2727,38.4,0,235,-20),ds("E2C","Teodoro · inland",2493,0,40,329.6,-15),ds("E2D","Eva · paving",2732,18.8,0,218,-45),ds("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[ln,l1]=Q1.find(e=>e.id==="jorge").points,j2=Kt([ln[0],ln[1]],[l1[0]-ln[0],l1[1]-ln[1]]),L2=(e,t)=>$(j2,e,t),F2={x0:-140,x1:-15,z0:100,z1:198};function us(e,t,o,a,s,r,n,h){const[l,c]=L2(a,s);return{id:e,label:t,photo:"IMG_"+o,x:l,z:c,yaw:r,pitch:n,fov:62,note:h}}const hn=[us("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),us("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),us("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),us("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),us("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),us("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],N2=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),V2=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],U2={x0:-130,x1:49,z0:90,z1:245},fn=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...V2,...N2],Ot=e=>document.getElementById(e);function qs(e,t){Ot("loader-bar").style.width=Math.round(e*100)+"%",Ot("loader-text").textContent=t}function va(e){const t=Ot("fatal");t.hidden=!1,t.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",Ot("loader").hidden=!0}const $2=()=>new Promise(e=>requestAnimationFrame(()=>e()));function B2(e,t){if(U0(W0[1],e,t)||U0(W0[2],e,t))return"Calle Elena · covered walkway";if(U0(W0[3],e,t))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&t>85.2)return"Middle pool";if(e>Mt.x0&&e<Mt.x1&&t>Mt.z0&&t<Mt.z1)return"North pool";let o="",a=9;for(const s of to){const r=Bo(s,e,t).d;r<a&&(a=r,o=s.name)}return o}async function H2(){var qe;const e=ni(),t=fn.find(N=>{var Y;return N.id===((Y=e.cam)==null?void 0:Y.toUpperCase())}),o=cn.find(N=>{var Y;return N.id===((Y=e.cam)==null?void 0:Y.toUpperCase())}),a=hn.find(N=>{var Y;return N.id===((Y=e.cam)==null?void 0:Y.toUpperCase())}),s=o?cn[0]:a?hn[0]:t?fn[0]:aa[0];!o&&!t&&!a&&Ec();{const N=new URLSearchParams(location.search);N.get("el")&&(xs.el=Number(N.get("el"))),N.get("az")&&(xs.az=Number(N.get("az")))}Ts&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const r=Ot("view"),n=new t1(e.time?{time:e.time}:{});e.quality?n.value.quality=e.quality:Ts&&!localStorage.getItem("villacana-pilot-settings-v2")&&(n.value.quality=t1.defaultQuality(!0)),(e.cam||!e.hud)&&(n.value.flashlight=!1);let h;try{h=new ki(r,()=>n.value)}catch(N){va("WebGL 2 is required. "+N.message);return}if(!h.caps.webgl2||!h.caps.halfFloat){va("This browser lacks WebGL 2 with half-float render targets.");return}h.debug=e.debug;const l=h.renderer,c=new wa,i=new Pr(62,16/9,.05,400);c.add(i),qs(.05,"Lighting the sky");const f=new qi(l);c.add(f.dome);const u=new Ar(16777215,1);u.castShadow=!0,c.add(u,u.target),h.sun=u;const m=new Er(16773596,0,22,.42,.55,1.6);m.position.set(.12,-.18,0),m.target.position.set(0,-.3,-4),i.add(m,m.target);let p=s.shafts??1;h.viewEV=s.ev??0;let d=Ua(n.value.time);const v=()=>{d=Ua(n.value.time),u.color.copy(d.colour),u.intensity=ft.uSunIntensity.value,h.sunColor.copy(d.colour).multiplyScalar(ft.uSunIntensity.value/7),h.shaftGain=(n.value.time==="golden"?3.45:1)*p,h.flare=n.value.time==="midday"?.5:1,Tc(u,d.dir,ns[n.value.quality].shadowSize,o?W2:a?F2:t&&U2),l.shadowMap.needsUpdate=!0,f.refreshEnvironment(c);const N=Math.max(.1,Math.sin(d.sun.elevation*Math.PI/180)),Y=ft.uSunIntensity.value*Math.pow(N,.6)*.42*(1+.9*ft.uSkyWarm.value);ft.uGroundBounce.value.setRGB(d.colour.r*.4*Y,d.colour.g*.26*Y,d.colour.b*.17*Y)},y=ns[n.value.quality];h.setQuality(y);const w=()=>Math.min(window.devicePixelRatio||1,2),g=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],z=()=>{const[N,Y]=g();h.fit(N,Y,e.w?1:w()),i.aspect=N/Y,i.fov=N<Y?78:62,i.updateProjectionMatrix()};z(),v(),qs(.15,o?"Building Eva and Teodoro":a?"Building Calle Jorge":t?"Building the Paseo":"Building Calle Elena"),await $2();const A=o||a||t?null:Ic().catch(N=>(console.warn("Miguel banana unavailable",N),null)),k=o?(await _n(async()=>{const{buildEva:N}=await import("./index-Crx6dLv3.js");return{buildEva:N}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildEva(c):a?(await _n(async()=>{const{buildJorge:N}=await import("./index-CrT6NaEv.js");return{buildJorge:N}},__vite__mapDeps([9,1,7,3,10,11,4,5,6,8]),import.meta.url)).buildJorge(c):t?await(await _n(async()=>{const{buildCoast:N}=await import("./index-DvysJr4A.js");return{buildCoast:N}},__vite__mapDeps([12,1,13,7,3,11,4,14,15,5,6,8]),import.meta.url)).buildCoast(c):await D2(c,(N,Y)=>qs(.15+.7*N,Y),y),P=await A;P&&((qe=k.group.getObjectByName("W1"))==null||qe.add(P)),h.setAirBoxes(k.airs),l.shadowMap.needsUpdate=!0;const b=new G2({walkable:k.walkable,groundY:k.groundY});function E(N=!1){var Y;(Y=k.sections)!=null&&Y.update(b.x,b.z,N)&&(l.shadowMap.needsUpdate=!0)}const q=new _2(k.emitters);q.setEnabled(n.value.sound);const B=o??a??t??si(e.cam),H=(N,Y=!0)=>{b.teleport(N.x,N.z,N.yaw,N.pitch,N.y),E(!0);const ge=N.time??"golden";Y&&(h.viewEV=N.ev??0);const De=N.sunEl??NaN,pe=N.sunAz??NaN,Ge=Y?N.warm??0:ft.uSkyWarm.value,tt=!(Object.is(No.el,De)&&Object.is(No.az,pe))||Ge!==ft.uSkyWarm.value;if(ft.uSkyWarm.value=Ge,Y&&(p=N.shafts??1,h.shaftGain=(n.value.time==="golden"?3.45:1)*p,No.el=De,No.az=pe),Y&&(!e.time&&n.value.time!==ge||tt)){e.time||(n.value.time=ge),v();const ut=document.getElementById("s-time");ut&&(ut.value=ge)}if(h.glareWorld=null,h.glareAmt=0,Y&&N.glare){b.apply(i,0,0),i.updateMatrixWorld();const lt=new j(N.glare[0]*2-1,N.glare[1]*2-1,.5).unproject(i).sub(i.position).normalize();h.glareWorld=i.position.clone().addScaledVector(lt,11),h.glareAmt=N.glare[2]}const dt=Ot("compare");dt.src="photos-ref/"+N.photo+".jpg"};H(B??s,!!B),b.apply(i,0,0),qs(.92,"Compiling shaders"),await l.compileAsync(c,i),qs(1,"Ready"),Ot("loader").hidden=!0;let L=e.autostart||!e.hud?"play":"title",ie=!!B&&(!e.hud||e.autostart)&&!e.hud;const ve=new Set,me={move:new g0,run:!1,crouch:!1,lookDX:0,lookDY:0};let F=!1,O=!1;const oe={id:-1,x:0,y:0,cx:0,cy:0},ne={id:-1,x:0,y:0};let je=!1,Je=0,vt=0;const _t=.0022,Ut=Ot("hud"),a0=Ot("panel"),e0=Ot("title"),jt=N=>{const Y=Ot("toast");Y.textContent=N,Y.classList.add("show"),clearTimeout(jt.h),jt.h=window.setTimeout(()=>Y.classList.remove("show"),1800)},$t=N=>{L=N,e0.hidden=N!=="title",Ut.hidden=N==="title"||!e.hud,a0.hidden=N!=="pause",N!=="play"&&document.pointerLockElement&&document.exitPointerLock()};$t(L);const Jt=()=>{L==="play"&&n.value.sound&&q.start()};window.addEventListener("click",Jt),window.addEventListener("pointerdown",Jt),window.addEventListener("touchend",Jt,{passive:!0});const y0=()=>{if(!(Ts||!e.hud))try{const N=r.requestPointerLock();N&&typeof N.catch=="function"&&N.catch(()=>{})}catch{}};Ot("explore").addEventListener("click",()=>{ie=!1,$t("play"),y0()});const w0=()=>$t("pause");Ot("title-gear").addEventListener("click",w0),Ot("btn-pause").addEventListener("click",w0),Ot("panel-close").addEventListener("click",()=>$t(e0.hidden||L!=="title"?"play":"title")),Ot("btn-resume").addEventListener("click",()=>{$t("play"),y0()}),Ot("btn-restart").addEventListener("click",()=>{H(s),$t("play"),y0(),jt(o?"Back at the Eva lawn":a?"Back at the Jorge bench":t?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&L==="play"&&!Ts&&$t("pause")}),r.addEventListener("click",()=>{L==="play"&&!document.pointerLockElement&&y0()}),window.addEventListener("keydown",N=>{var Y,ge;N.repeat||Jt(),ve.add(N.code),N.code==="Escape"&&(L==="pause"?($t("play"),y0()):L==="play"&&$t("pause")),L==="play"&&(N.code==="KeyF"&&!N.shiftKey&&(n.set("flashlight",!n.value.flashlight),jt(n.value.flashlight?"Torch on":"Torch off")),N.code==="KeyF"&&N.shiftKey&&((ge=(Y=document.documentElement).requestFullscreen)==null||ge.call(Y)),N.code==="KeyG"&&(n.set("bounce",!n.value.bounce),jt(n.value.bounce?"Bounced light on":"Bounced light off")),N.code==="KeyC"&&(F=!F),N.code==="KeyP"&&W())}),window.addEventListener("keyup",N=>ve.delete(N.code)),window.addEventListener("blur",()=>ve.clear()),document.addEventListener("mousemove",N=>{L==="play"&&(document.pointerLockElement===r?(me.lookDX+=N.movementX*_t,me.lookDY+=N.movementY*_t):je&&(me.lookDX+=(N.clientX-Je)*_t*1.4,me.lookDY+=(N.clientY-vt)*_t*1.4,Je=N.clientX,vt=N.clientY))}),r.addEventListener("mousedown",N=>{je=!0,Je=N.clientX,vt=N.clientY}),window.addEventListener("mouseup",()=>je=!1);const Ft=Ot("stick"),Ve=Ft.querySelector("i");Ft.addEventListener("touchstart",N=>{const Y=N.changedTouches[0],ge=Ft.getBoundingClientRect();oe.id=Y.identifier,oe.cx=ge.left+ge.width/2,oe.cy=ge.top+ge.height/2,oe.x=(Y.clientX-oe.cx)/(ge.width/2),oe.y=(Y.clientY-oe.cy)/(ge.height/2),N.preventDefault()},{passive:!1});const Dt=N=>{for(const Y of Array.from(N.changedTouches))if(Y.identifier===oe.id){const ge=Ft.getBoundingClientRect();let De=(Y.clientX-oe.cx)/(ge.width/2),pe=(Y.clientY-oe.cy)/(ge.height/2);const Ge=Math.hypot(De,pe);Ge>1&&(De/=Ge,pe/=Ge),oe.x=De,oe.y=pe,Ve.style.transform="translate("+De*34+"px,"+pe*34+"px)"}else Y.identifier===ne.id&&(me.lookDX+=(Y.clientX-ne.x)*.0048,me.lookDY+=(Y.clientY-ne.y)*.0048,ne.x=Y.clientX,ne.y=Y.clientY);N.preventDefault()},Wt=N=>{for(const Y of Array.from(N.changedTouches))Y.identifier===oe.id&&(oe.id=-1,oe.x=oe.y=0,Ve.style.transform=""),Y.identifier===ne.id&&(ne.id=-1)};r.addEventListener("touchstart",N=>{if(L!=="play")return;const Y=N.changedTouches[0];ne.id<0&&(ne.id=Y.identifier,ne.x=Y.clientX,ne.y=Y.clientY),N.preventDefault()},{passive:!1}),window.addEventListener("touchmove",Dt,{passive:!1}),window.addEventListener("touchend",Wt),window.addEventListener("touchcancel",Wt),Ot("btn-crouch").addEventListener("click",()=>F=!F),Ot("btn-run").addEventListener("click",()=>{O=!O,Ot("btn-run").classList.toggle("on",O)}),Ot("btn-torch").addEventListener("click",()=>n.set("flashlight",!n.value.flashlight));const P0=[["exposure",N=>(N>=0?"+":"")+N.toFixed(1)+" EV"],["bodycam",N=>Math.round(N*100)+"%"],["motion",N=>Math.round(N*100)+"%"],["sharpness",N=>Math.round(N*100)+"%"]];for(const[N,Y]of P0){const ge=Ot("s-"+N),De=Ot("o-"+N);ge.value=String(n.value[N]),De.textContent=Y(Number(ge.value)),ge.addEventListener("input",()=>{n.set(N,Number(ge.value)),De.textContent=Y(Number(ge.value))})}const pt=Ot("s-quality"),Xt=()=>pt.querySelectorAll("button").forEach(N=>N.classList.toggle("on",N.dataset.q===n.value.quality));Xt(),pt.querySelectorAll("button").forEach(N=>N.addEventListener("click",()=>{const Y=N.dataset.q;n.set("quality",Y),h.setQuality(ns[Y]),z(),v(),Xt(),jt(ns[Y].label)}));const p0=Ot("s-time");p0.value=n.value.time,p0.addEventListener("change",()=>{n.set("time",p0.value),v()});const f0=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[N,Y]of f0){const ge=Ot(N);ge.checked=!!n.value[Y],ge.addEventListener("change",()=>n.set(Y,ge.checked))}n.on((N,Y)=>{for(const[ge,De]of f0)De===Y&&(Ot(ge).checked=!!N[De]);Y==="sound"&&(q.setEnabled(N.sound),N.sound&&q.start())});const Tt=Ot("photo-views");for(const N of[...aa,...fn,...hn,...cn]){const Y=document.createElement("button");Y.innerHTML="<b>"+N.id+"</b>"+N.label,Y.title=N.note+" ("+N.photo+")",Y.addEventListener("click",()=>{if(cn.includes(N)!==!!o||fn.includes(N)!==!!t||hn.includes(N)!==!!a){const ge=new URL(location.href);ge.searchParams.set("cam",N.id),location.assign(ge);return}H(N),$t("play"),y0()}),Tt.appendChild(Y)}const Ct=Ot("t-compare");Ct.addEventListener("change",()=>Ot("compare").hidden=!Ct.checked);const W=()=>{h.render(c,i,{time:performance.now()/1e3,dt:1/60});const N=r.toDataURL("image/jpeg",.92),Y=document.createElement("a"),ge=new Date,De=pe=>String(pe).padStart(2,"0");Y.download="villacana-"+ge.getFullYear()+"-"+De(ge.getMonth()+1)+"-"+De(ge.getDate())+"T"+De(ge.getHours())+"-"+De(ge.getMinutes())+"-"+De(ge.getSeconds())+".jpg",Y.href=N,Y.click(),jt("Still saved")};Ot("btn-save").addEventListener("click",W),window.addEventListener("resize",z);let X=performance.now(),se=0,fe=0,ye=0,de=0,we="",Me=0;const Se={camera:i,pipeline:h,scene:c,store:n,world:k,player:b,frames:0,fps:0,openPanel:w0,goHero:H};window.__pilot=Se;const Ae=N=>{const Y=Math.min(.1,(N-X)/1e3);X=N;const ge=N/1e3;ft.uTime.value=ge;const De=n.value;if(ft.uBounce.value+=((De.bounce?1:0)-ft.uBounce.value)*Math.min(1,Y*6),m.intensity=De.flashlight?14:0,L==="play"&&!ie){const pe=Ge=>ve.has(Ge)?1:0;me.move.set(pe("KeyD")-pe("KeyA")+oe.x,pe("KeyW")+pe("ArrowUp")-pe("KeyS")-pe("ArrowDown")-oe.y),me.lookDX+=(pe("ArrowRight")-pe("ArrowLeft"))*Y*1.8,me.run=ve.has("ShiftLeft")||ve.has("ShiftRight")||O||Math.hypot(oe.x,oe.y)>.95,me.crouch=F,b.update(Y,me,De.motion)}else L==="title"&&(me.lookDX=Math.sin(ge*.15)*6e-4,me.lookDY=0,me.move.set(0,0),b.update(Y,me,De.motion));if(me.lookDX=0,me.lookDY=0,b.apply(i,ie?0:De.motion,ge),E(),f.follow(i),q.update(i.position.x,i.position.y,i.position.z,b.yaw,k.coverAt(b.x,b.z),ge),L==="play"&&e.hud){const pe=o?"Eva · Teodoro · provisional":a?"Jorge · provisional":t?"Paseo · provisional":B2(b.x,b.z);pe!==we&&(we=pe,Me=ge,Ot("place").textContent=pe),Ot("place").style.opacity=ge-Me<3.5?"1":"0"}k.motes.group.visible=De.shafts,k.motes.bind(u,h.height/(2*Math.tan(i.fov*Math.PI/360))),h.render(c,i,{time:ge,dt:Y}),se++,de++,ye+=Y,ye>1&&(fe=de/ye,de=0,ye=0),Se.frames=se,Se.fps=Math.round(fe),requestAnimationFrame(Ae)};b.onStep=N=>q.step(k.surfaceAt(b.x,b.z),N,me.crouch),requestAnimationFrame(Ae)}H2().catch(e=>va(String(e&&e.message?e.message:e)));export{yt as M,H1 as a,I2 as b,j2 as c,L2 as d,M1 as e,M2 as f,x2 as g,Po as h,Tr as i,J2 as l,We as m,Aa as p,o0 as r,ot as t,T0 as x};
