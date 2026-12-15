const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-BfnrqHWE.js","./asset-BlG5oQ1J.js","./RoundedBoxGeometry-CzSeoD-J.js","./skeleton-DFbt8Vyp.js","./materials-NTNkk5Hq.js","./materials-BZPB6qtN.js","./modulepreload-polyfill-B5Qt9EMX.js","./middle_pool-C6Q_PnY4.js","./junction_lawns-CobQDYWF.js","./index-AdjZTEky.js","./jorge-lane-D8ZK3MQn.js","./pool-levels-YQ--YKpe.js","./index-CDLSzOxQ.js","./smooth-path-DYaB6OCP.js","./paseo-details-C9uvgp3l.js","./catalog-CbQ8mXr4.js"])))=>i.map(i=>d[i]);
var ks=Object.defineProperty;var zs=(e,o,t)=>o in e?ks(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var ee=(e,o,t)=>zs(e,typeof o!="symbol"?o+"":o,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as Fn,a as _e,g as F0,l as Ps,m as q0,c as _t,d as Z1,n as Kt,e as co,w as yt,f as p0,G as Ds,h as w1,i as x1,j as Yt,k as Ct,o as J1,s as Es,_ as e1}from"./middle_pool-C6Q_PnY4.js";import{V as dt,C as ke,b as Y,D as Ts,R as j1,H as $o,B as Wt,F as Ze,O as Cs,S as W1,M as Le,c as N1,W as jn,L as lo,d as st,e as Lt,U as b1,f as As,g as Rs,N as qs,h as Gs,P as Is,i as _s,j as Ls,I as U1,k as Fs,l as js,m as Ws,n as Ns,o as Ho,p as Wn,q as Nn,r as Us,s as Vs,t as Ht,G as zt,u as V1,v as Q1,a as Bs,w as j0,x as $s,y as Hs,z as Un,A as Os,E as Vn,J as qt,K as no,Q as y1,T as so,X as Bn,Y as Ys,Z as $n,_ as vo,$ as Xs,a0 as Ks,a1 as Zs,a2 as en,a3 as Js,a4 as Qs,a5 as ea,a6 as ta,a7 as oa,a8 as na,a9 as sa}from"./asset-BlG5oQ1J.js";import{c as Et,a as Oo,d as tn,b as t1,e as o0,l as on,f as mo}from"./junction_lawns-CobQDYWF.js";function Go(e){let o=0;for(let t=0;t<e.length;t++){const s=e[t],n=e[(t+1)%e.length];o+=s[0]*n[1]-n[0]*s[1]}return o/2}function Zt(e,o,t){let s=!1;for(let n=0,r=t.length-1;n<t.length;r=n++){const a=t[n][0],f=t[n][1],d=t[r][0],l=t[r][1];f>o!=l>o&&e<(d-a)*(o-f)/(l-f)+a&&(s=!s)}return s}function Hn(e,o,t,s,n,r){const a=n-t,f=r-s,d=a*a+f*f;let l=d>0?((e-t)*a+(o-s)*f)/d:0;return l=Math.max(0,Math.min(1,l)),Math.hypot(e-(t+l*a),o-(s+l*f))}function aa(e,o,t){let s=1/0;for(let n=0;n+1<t.length;n++)s=Math.min(s,Hn(e,o,t[n][0],t[n][1],t[n+1][0],t[n+1][1]));return s}function ra(e){let o=1/0,t=1/0,s=-1/0,n=-1/0;for(const r of e)o=Math.min(o,r[0]),t=Math.min(t,r[1]),s=Math.max(s,r[0]),n=Math.max(n,r[1]);return[o,t,s,n]}function tt(e,o){const t=Math.hypot(o[0],o[1]),s=o[0]/t,n=o[1]/t;return{ox:e[0],oz:e[1],ax:s,az:n,cx:-n,cz:s}}function We(e,o,t){const s=o-e.ox,n=t-e.oz;return[s*e.ax+n*e.az,s*e.cx+n*e.cz]}function ce(e,o,t){return[e.ox+e.ax*o+e.cx*t,e.oz+e.az*o+e.cz*t]}const uo=(e,o,t)=>Math.max(o,Math.min(t,e)),xt={axis:Fn.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},je={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:_e.end,stoneFrom:_e.across[0]}},nn={along:8*je.ramp.pitch-je.gate,across:2*je.ramp.pitch-(je.ramp.crossPhase+1.5*je.ramp.pitch)},ve=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:sn,apron:o1,lane:n1}=xt,On=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${sn.along.map(ve)}));
  vec2 d = p - vec2(${sn.origin.map(ve)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${ve(xt.crossing)};
  pitch = apron ? ${ve(o1.pitch)} : ${ve(n1.pitch)};
  edge = (apron ? ${ve(o1.edge)} : ${ve(n1.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${ve(xt.slot)} : ${ve(xt.crossing)}),
              w.y + (apron ? ${ve(o1.crossPhase)} : ${ve(n1.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${ve(xt.slot)}) < ${ve(xt.slotHalfBand)}
      || abs(w.x-${ve(xt.crossing)}) < ${ve(xt.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:an,ramp:ia,porch:rn}=je,ca=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${ve(an.phase)},0.);
  vec2 landing = (p + vec2(${ve(nn.along)},${ve(nn.across)}))
                  * (${ve(an.pitch)}/${ve(ia.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${ve(rn.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${ve(rn.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,la=`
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
`,y0=tt(xt.axis.origin,xt.axis.along),Nt=(e,o)=>We(y0,e,o),pt=(e,o)=>ce(y0,e,o),Yn=30,ua=tt(Et.foot,[Et.toward[0]-Et.foot[0],Et.toward[1]-Et.foot[1]]),B1=e=>ce(ua,Yn,-e),Yo=Nt(...B1(0))[0],W0=[[2,.85],[6.4,.95],[xt.slot,.57],[xt.crossing,.57],[Yo,.6]];function G0(e){for(let o=1;o<W0.length;o++){const[t,s]=W0[o-1],[n,r]=W0[o];if(e<=n)return s+(r-s)*Math.max(0,(e-t)/(n-t))}return .6}function fa(e,o){const[t,s]=Nt(e,o);return t>=2&&t<Yo&&Math.abs(s)<1.15?G0(t):void 0}function ha(e,o){const[t,s]=Nt(e,o);return t>=2.2&&t<Yo+.35&&Math.abs(s)<(t<=11.45?.78:.69)}function M1(e,o){const[t,s]=Nt(e,o);return t<25.6&&Math.abs(s)<2.3}function da(e,o){const[t,s]=Nt(e,o);return t>14&&t<25.7&&s>0&&s<2.25}function pa(e,o){const[t,s]=Nt(e,o);return s>0&&s<1.25&&(Math.abs(t-17.48)<.93&&s>.67||Math.abs(t-22.83)<.86&&s>.54)}function S1(e){const o=e.map(t=>t.length);return()=>e.forEach((t,s)=>{t.length=o[s]})}const c0={x:-170.47,z:63.99,turn:-45,soil:.6},ao=93.6,K0=ao-Oo.end,Ie=-.27,Z0=-Oo.across[0],x0=Oo.risers.map(e=>ao-e),I0=71.7,Xo=123;function R0(e,o){return o<Z0?Ie*x0.filter(t=>e>t).length/x0.length:Ie*uo((e-K0)/Oo.end,0,1)}function va(e,o){const[t,s]=Nt(e,o);if(t>=I0&&t<=Xo&&Math.abs(s)<=.95)return R0(t,s);if(t>=94.6&&t<=96.6&&s>=-2&&s<-.95)return Ie}function ma(e,o){const[t,s]=Nt(e,o);return t>=64&&t<Xo-.35&&Math.abs(s)<(t<71.7?.56:.61)||t>=94.85&&t<=96.35&&s>-1.76&&s<0}function s1(e,o){const[t,s]=pt(e,o);return{x:t,z:s}}const ga=[[26,-.45,1.5],[29.7,-.45,1.5]],a0=tt(F0.center,F0.forward),Jt=(e,o)=>ce(a0,e,o),Xn=(e,o)=>We(a0,e,o),{beds:wa,openings:xa,doorway:a1,paving:k1}=Ps,z1=[...k1.sections,...ga],N0=z1.slice(1).flatMap(([e,o,t],s)=>{const[n,r,a]=z1[s];return n<e?[{a:n,b:e,l:r,r:o,t:a,s:t}]:[]});function cn(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[t,s]=Xn(e,o),n=.23;if(t<-7.6||t>z1.at(-1)[0]-n)return!1;if(t<.35)return Math.abs(s)<F0.opening/2-n;const r=N0.find(f=>t<=f.b),a=(t-r.a)/(r.b-r.a);return s>r.l+(r.r-r.l)*a+n&&s<r.t+(r.s-r.t)*a-n}const Kn=xa.map(e=>{const[o,t]=e.facade,s=t[0]-o[0],n=t[1]-o[1],r=tt(o,[s,n]);return{...e,frame:r,mid:Math.hypot(s,n)*e.at}}),rt=tt([...je.origin],[...je.along]),ot=je.end,J0=[0,10,18,20.78,22.212226,23.61,29.5,ot],Mt=e=>-.88552083*Math.max(0,(e-29.5)/(ot-29.5)),Bt=(e,o=0)=>ce(rt,e,o+Mt(e)),r1=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(je.gate-je.ramp.end)/13.2];function $e(e){const o=Math.max(1,J0.findIndex(t=>t>=e));return r1[o-1]+(r1[o]-r1[o-1])*(e-J0[o-1])/(J0[o]-J0[o-1])}function Ko(e,o){const[t,s]=We(rt,e,o);return[t,s-Mt(t)]}function ba(e,o){const[t,s]=Ko(e,o);if(Math.abs(t-22.212226)<.77&&s>=-2.1&&s<-1)return .6;if(t>=-1e-7&&t<=ot&&Math.abs(s)<=1)return $e(t)}function ya(e,o){const[t,s]=Ko(e,o);if(!(t<-.5||t>ot||Math.abs(s)>1.5))return Math.abs(t-22.212226)<.77&&s<-.74?!0:t>=-1e-7&&Math.abs(s)<(t>ot-.45?.61:.77)}const Ma=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,t,s])=>[[e,t],[o,t],[o,s],[e,s]].map(([n,r])=>ce(rt,n,r)));function Sa(e,o){const[t,s]=We(rt,e,o);return t>11&&t<34.6&&s>-4.2&&s<5.4}const ka=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,t,s,n])=>{const[r,a]=Bt(Number(o));return{id:"W2-"+e,label:String(n),photo:"IMG_"+e,x:r,z:a,yaw:Number(t),pitch:Number(s),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),za=[{s:11.45,c:-2.34,y:2.29,nx:-rt.ax,nz:-rt.az},{s:26.68,c:1.04,y:2.03,nx:-rt.cx,nz:-rt.cz}].map(({s:e,c:o,y:t,nx:s,nz:n})=>{const[r,a]=ce(rt,e,o);return{x:r,y:t,z:a,nx:s,nz:n,w:.69,text:"CALLE EVA"}}),Q0={x0:-186,x1:-117,z0:10,z1:126},Pa={x0:-250,x1:-100,z0:-20,z1:140},Da=36.4552,Ea=-5.05,[Ta,Ca]=Jt(-1.45,0),[Aa,Ra]=Jt(12,.14),P1=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...ka,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...s1(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...s1(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...s1(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:Ta,z:Ca,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:Aa,z:Ra,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function qa(e){if(!e)return null;const o=e.toUpperCase();return P1.find(t=>t.id===o)??null}const M0={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},go={grain:.019,halo:.032,fringe:0,distort:.103},ln={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function Ga(){const e=new URLSearchParams(location.search),o=e.get("q"),t=e.get("t"),s=n=>{const r=e.get(n);return r?Number(r):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in M0?o:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:s("w"),h:s("h"),debug:e.get("debug")}}const Y0=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function wo(){const e=new Ts(new Uint16Array(4),1,1,1);return e.format=j1,e.type=$o,e.needsUpdate=!0,e}const ze={uTime:{value:0},uSunDir:{value:new Y(0,1,0)},uSunColor:{value:new ke(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new ke(.8,.6,.4)},uSkyZenith:{value:new ke(.1,.2,.4)},uSkyMid:{value:new ke(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new ke(1,.5,.2)},uSkyGround:{value:new ke(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:wo()},uProbeB:{value:wo()},uProbeC:{value:wo()},uProbeD:{value:wo()},uProbeOrigin:{value:new Y(0,0,0)},uProbeSize:{value:new Y(1,1,1)},uProbeOn:{value:0},uPcss:{value:new dt(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new dt(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new dt(0,0,-100,1))},uGroundBounce:{value:new ke(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new dt(0,0,0,0))},uSkyWarm:{value:0}},$1=new Wt;$1.setAttribute("position",new Ze([-1,-1,0,3,-1,0,-1,3,0],3));$1.setAttribute("uv",new Ze([0,0,2,0,0,2],2));const Ia="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fo=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,_a=new Cs(-1,1,1,-1,0,1),Zn=new W1,H1=new Le($1,void 0);H1.frustumCulled=!1;Zn.add(H1);function Ft(e,o,t={}){return new N1({vertexShader:Ia,fragmentShader:e,uniforms:o,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function jt(e,o,t){H1.material=o,e.setRenderTarget(t),e.render(Zn,_a)}function $t(e,o,t={}){return new jn(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:$o,format:j1,minFilter:lo,magFilter:lo,depthBuffer:!1,generateMipmaps:!1,...t})}const La=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${fo}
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
}`,Fa=`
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
}`;class ja{constructor(o,t){ee(this,"rt");ee(this,"tmp");ee(this,"gtao");ee(this,"blur");ee(this,"frame",0);this.rt=$t(o,t,{type:b1}),this.tmp=$t(o,t,{type:b1}),this.gtao=Ft(La,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Lt},uProj:{value:new Lt},uRes:{value:new st(o,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Ft(Fa,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new st(1/o,1/t)},uProjInv:{value:new Lt}})}resize(o,t){this.rt.setSize(o,t),this.tmp.setSize(o,t),this.gtao.uniforms.uRes.value.set(o,t),this.blur.uniforms.uTexel.value.set(1/o,1/t)}render(o,t,s,n){const r=this.gtao.uniforms;r.tDepth.value=s,r.tG.value=n,r.uProjInv.value.copy(t.projectionMatrixInverse),r.uProj.value.copy(t.projectionMatrix),r.uFrame.value=this.frame++%16,jt(o,this.gtao,this.tmp);const a=this.blur.uniforms;a.tAO.value=this.tmp.texture,a.tDepth.value=s,a.uProjInv.value.copy(t.projectionMatrixInverse),jt(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const Wa=`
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
}`,Na=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class Ua{constructor(o,t){ee(this,"down",[]);ee(this,"up",[]);ee(this,"downMat");ee(this,"upMat");ee(this,"levels",5);this.downMat=Ft(Wa,{tSrc:{value:null},uTexel:{value:new st},uClamp:{value:40}}),this.upMat=Ft(Na,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new st},uMix:{value:.9}}),this.build(o,t)}build(o,t){for(const s of[...this.down,...this.up])s.dispose();this.down=[],this.up=[];for(let s=0;s<this.levels;s++){const n=Math.pow(2,s+1);this.down.push($t(o/n,t/n)),this.up.push($t(o/n,t/n))}}resize(o,t){this.build(o,t)}get output(){return this.up[0].texture}render(o,t,s,n){let r=t,a=s,f=n;for(let u=0;u<this.levels;u++)this.downMat.uniforms.tSrc.value=r,this.downMat.uniforms.uTexel.value.set(1/a,1/f),jt(o,this.downMat,this.down[u]),r=this.down[u].texture,a=this.down[u].width,f=this.down[u].height;let d=this.down[this.levels-1].texture,l=this.down[this.levels-1].width,i=this.down[this.levels-1].height;for(let u=this.levels-1;u>=0;u--)this.upMat.uniforms.tLow.value=d,this.upMat.uniforms.tHigh.value=this.down[u].texture,this.upMat.uniforms.uTexel.value.set(1/l,1/i),this.upMat.uniforms.uMix.value=u===this.levels-1?0:.85,jt(o,this.upMat,this.up[u]),d=this.up[u].texture,l=this.up[u].width,i=this.up[u].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const Va=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${fo}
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
}`,Ba=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${fo}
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
}`,$a=`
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
}`;class Ha{constructor(o,t){ee(this,"merged");ee(this,"ldr");ee(this,"fxaa");ee(this,"merge");ee(this,"comp");this.merged=$t(o,t,{generateMipmaps:!0,minFilter:As}),this.ldr=$t(o,t,{type:b1}),this.fxaa=Ft($a,{tSrc:{value:null},uRes:{value:new st(o,t)}}),this.merge=Ft(Va,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new st(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new dt(0,0,0,0)},uGRes:{value:new st(o,t)}}),this.comp=Ft(Ba,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new st(o,t)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:go.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:go.halo},uFringe:{value:go.fringe},uDistort:{value:go.distort},uAutoExp:{value:1},uSunUV:{value:new Y},uSunCol:{value:new ke},uFlare:{value:1},uGlare:{value:new Y},uWarm:ze.uSkyWarm})}resize(o,t){this.merged.setSize(o,t),this.ldr.setSize(o,t),this.comp.uniforms.uRes.value.set(o,t),this.fxaa.uniforms.uRes.value.set(o,t),this.merge.uniforms.uGRes.value.set(o,t)}setHaze(o,t,s,n){this.merge.uniforms.uHazeCol.value.set(o,t,s,n)}mergeInputs(o,t,s,n,r,a,f,d,l){const i=this.merge.uniforms;i.tDepth.value=f??null,d&&(i.uNear.value=d.near,i.uFar.value=d.far),l&&i.uShaftRes.value.copy(l),i.tColor.value=t,i.tG.value=s,i.tAO.value=n,i.tShaft.value=r,i.tSSR.value=a,i.uAO.value=n?1:0,i.uShaft.value=r?1:0,i.uSSR.value=a?1:0,jt(o,this.merge,this.merged)}finish(o,t,s,n,r){const a=this.comp.uniforms;a.uSunUV.value.copy(r.sunUV),a.uSunCol.value.copy(r.sunCol),a.uFlare.value=r.flare,r.glare?a.uGlare.value.copy(r.glare):a.uGlare.value.set(0,0,0),a.tHdr.value=t,a.tBloom.value=s,a.tExp.value=n,a.tG.value=r.gbuf,a.uEV.value=r.ev,a.uBodycam.value=r.bodycam,a.uSharp.value=r.sharp,a.uGrain.value=r.grain,a.uTime.value=r.time,a.uTone.value=r.tone,a.uAutoExp.value=r.auto?1:0,jt(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,jt(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const Oa=`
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
}`;class Ya{constructor(){ee(this,"a",$t(1,1));ee(this,"b",$t(1,1));ee(this,"mat");ee(this,"first",1);this.mat=Ft(Oa,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new st(1,1)}})}get texture(){return this.a.texture}render(o,t,s,n,r,a){const f=this.mat.uniforms;f.tColor.value=t,f.tG.value=a,f.tPrev.value=this.a.texture,f.uDt.value=Math.min(r,.1),f.uFirst.value=this.first,f.uSize.value.set(s,n),this.first=0,jt(o,this.mat,this.b);const d=this.a;this.a=this.b,this.b=d}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const Je={segments:24,rectangles:8,mats:4,air:4};function U0(e,o,t){if(o>t)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${t}`)}function P0(e){return{value:Array.from({length:e},()=>new dt(0,0,0,0))}}function xo(e,o){const t=new Map;for(const s of e){if(!s.id||t.has(s.id))throw Error(`Invalid or duplicate ${o} ID: ${s.id}`);t.set(s.id,s)}return t}function Xa(e){const o=xo(e,"section"),t=new Map;let s=0,n=0,r=0;for(const w of o.values()){t.set(w.id,xo(w.lanes,w.id+" lane")),xo(w.rectangles,w.id+" rectangle"),xo(w.mats,w.id+" mat");for(const g of w.lanes){if(g.pts.length<2)throw Error(`Empty lane ${w.id}/${g.id}`);s+=g.pts.length-1}n+=w.rectangles.length,r+=w.mats.length}U0("lane segments",s,Je.segments),U0("rectangles",n,Je.rectangles),U0("mats",r,Je.mats);const a=P0(Je.segments),f=P0(Je.segments),d=P0(Je.rectangles),l=P0(Je.rectangles),i=P0(Je.rectangles),u=P0(Je.mats),c={value:new dt(0,0,0,0)};let p=0,h=0,v=0;for(const w of o.values()){const g=t.get(w.id);for(const x of[...g.keys()].sort()){const S=g.get(x);let k=0;for(let P=1;P<S.pts.length;P++){const[z,b]=S.pts[P-1],[D,T]=S.pts[P],W=Math.hypot(D-z,T-b);if(!(W>0&&Number.isFinite(W)&&S.hw>0))throw Error(`Invalid segment ${w.id}/${x}/${P-1}`);a.value[p].set(z,b,D,T),f.value[p++].set(S.hw,S.front,k,S.kind),k+=W}}for(const x of w.rectangles)d.value[h].set(x.f.ox,x.f.oz,x.f.ax,x.f.az),l.value[h].set(x.a0,x.a1,x.c0,x.c1),i.value[h++].set(x.kind,x.y,0,0);for(const x of w.mats)u.value[v].set(x.x,x.z,x.along,x.angle),c.value.setComponent(v++,x.across)}function m(w,g,x){var k,P;const S=(P=(k=t.get(w))==null?void 0:k.get(g))==null?void 0:P.pts;if(!(S!=null&&S[x])||!S[x+1])throw Error(`Missing paving axis ${w}/${g}/${x}`);return{value:new dt(...S[x],...S[x+1])}}return{segment:m,uniforms:{uLaneA:a,uLaneB:f,uRectA:d,uRectB:l,uRectC:i,uMatA:u,uMatAcross:c}}}const Ka=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${Je.air}]; uniform vec4 uAirB[${Je.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${fo}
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
  for (int i = 0; i < ${Je.air}; i++) {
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
  for (int i = 0; i < ${Je.air}; i++) {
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
}`;class Za{constructor(o,t,s,n){ee(this,"rt");ee(this,"mat");ee(this,"frame",0);ee(this,"invVP",new Lt);U0("shaft air boxes",n.length,Je.air),this.rt=$t(o,t);const r=Array.from({length:Je.air},()=>new dt),a=Array.from({length:Je.air},()=>new dt);n.forEach((f,d)=>{r[d].set(f.cx,f.cz,f.halfLen,f.halfWidth),a[d].set(f.ax,f.az,f.density,f.height)}),this.mat=Ft(Ka,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Lt},uCam:{value:new Y},uSunDir:{value:new Y},uSunColor:{value:new ke},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:r},uAirB:{value:a}},{STEPS:String(s)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,t){this.rt.setSize(o,t)}render(o,t,s,n,r,a){const f=n.shadow.map;if(!f)return!1;const d=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),d.tDepth.value=s,d.tShadow.value=f.texture,d.uShadowMat.value.copy(n.shadow.matrix),d.uCam.value.copy(t.position),d.uSunDir.value.copy(n.position).sub(n.target.position).normalize(),d.uSunColor.value.copy(r),d.uFrame.value=this.frame++%32,d.uTime.value=performance.now()/1e3,d.uNear.value=t.near,d.uFar.value=t.far,d.uGain.value=a,d.uBias.value=Math.abs(n.shadow.bias)*1.5+2e-4,jt(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const Ja=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${fo}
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
}`;class Qa{constructor(o,t,s){ee(this,"rt");ee(this,"mat");ee(this,"frame",0);this.rt=$t(o,t),this.mat=Ft(Ja,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Lt},uProjInv:{value:new Lt},uFrame:{value:0}},{SSR_STEPS:String(s)})}resize(o,t){this.rt.setSize(o,t)}render(o,t,s,n,r){const a=this.mat.uniforms;a.tColor.value=s,a.tDepth.value=n,a.tG.value=r,a.uProj.value.copy(t.projectionMatrix),a.uProjInv.value.copy(t.projectionMatrixInverse),a.uFrame.value=this.frame++%16,jt(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const er=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class tr{constructor(o,t){ee(this,"renderer");ee(this,"sceneRT");ee(this,"width",2);ee(this,"height",2);ee(this,"preset",M0.balanced);ee(this,"caps");ee(this,"ao",null);ee(this,"shafts",null);ee(this,"ssr",null);ee(this,"bloom");ee(this,"exposure",new Ya);ee(this,"comp");ee(this,"debugMat",Ft(er,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));ee(this,"airs",[]);ee(this,"sun",null);ee(this,"sunColor",new ke(1,1,1));ee(this,"shaftGain",1);ee(this,"flare",1);ee(this,"glareWorld",null);ee(this,"glareAmt",0);ee(this,"glareV",new Y);ee(this,"hazeDensity",.03);ee(this,"hazeScale",1.1);ee(this,"preRender",[]);ee(this,"debug",null);ee(this,"fixedExposure",null);ee(this,"viewEV",0);ee(this,"sunUV",new Y);ee(this,"sunTmp",new Y);ee(this,"camera",null);ee(this,"shaftResV",new st(1,1));this.settings=t;const s=new Rs({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=s,s.toneMapping=qs,s.outputColorSpace=Gs,s.shadowMap.enabled=!0,s.shadowMap.type=Is,s.shadowMap.autoUpdate=!1,s.autoClear=!0,s.setClearColor(0,1);const n=s.getContext(),r=typeof WebGL2RenderingContext<"u"&&n instanceof WebGL2RenderingContext;this.caps={webgl2:r,halfFloat:!!n.getExtension("EXT_color_buffer_half_float")||!!n.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:r?n.getParameter(n.MAX_SAMPLES):0}}setMergeHaze(){const o=ze.uSkyWarm.value,t=this.hazeScale;this.comp.setHaze(this.sunColor.r*t,this.sunColor.g*t*.8,this.sunColor.b*t*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,t,s,n=1){let r=o*s,a=t*s;const f=this.preset.maxPixels,d=Math.min(1,Math.sqrt(f/(r*a)))*n;r=Math.max(2,Math.round(r*d)),a=Math.max(2,Math.round(a*d)),!(r===this.width&&a===this.height&&this.sceneRT)&&(this.width=r,this.height=a,this.renderer.setPixelRatio(1),this.renderer.setSize(r,a,!1),this.build())}build(){var l,i,u,c;const o=this.width,t=this.height,s=this.preset,n=Math.min(s.msaa,this.caps.maxSamples);this.caps.msaa=n,(l=this.sceneRT)==null||l.dispose();const r=new _s(o,t);r.type=Ls,this.sceneRT=new jn(o,t,{type:$o,format:j1,count:2,samples:n,minFilter:lo,magFilter:lo,depthBuffer:!0,depthTexture:r,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const a=p=>[Math.max(2,Math.round(o*p)),Math.max(2,Math.round(t*p))];if((i=this.ao)==null||i.dispose(),this.ao=null,s.gtao!=="off"){const[p,h]=a(s.gtao==="half"?.5:1);this.ao=new ja(p,h)}(u=this.shafts)==null||u.dispose();const[f,d]=a(s.rayScale);if(this.shafts=new Za(f,d,s.steps,this.airs),(c=this.ssr)==null||c.dispose(),this.ssr=null,s.ssr!=="off"){const[p,h]=a(s.ssr==="half"?.5:1);this.ssr=new Qa(p,h,s.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,t):this.bloom=new Ua(o,t),this.comp?this.comp.resize(o,t):this.comp=new Ha(o,t),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,t,s){const n=this.renderer,r=this.settings();for(const c of this.preRender)c(n,o,t);this.camera=t,ze.uExpTex.value=this.exposure.texture,n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,t);const a=this.sceneRT.depthTexture,f=this.sceneRT.textures[0],d=this.sceneRT.textures[1];let l=null;this.ao&&r.ao&&(this.ao.render(n,t,a,d),l=this.ao.rt.texture);let i=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(n,t,a,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let u=null;this.ssr&&r.reflections&&(this.ssr.render(n,t,f,a,d),u=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,f,d,l,i,u,a,t,this.shaftRes()),this.finishFrom(this.comp.merged.texture,s,r),n.setRenderTarget(null)}finishFrom(o,t,s){const n=this.renderer;if(this.bloom.render(n,o,this.width,this.height),this.exposure.render(n,this.comp.merged.texture,this.width,this.height,t.dt,this.sceneRT.textures[1]),this.debug){const r=this.debugMat.uniforms;let a=o;r.uMode.value=0,this.debug==="ao"&&this.ao?(a=this.ao.rt.texture,r.uMode.value=0):this.debug==="shafts"&&this.shafts?(a=this.shafts.rt.texture,r.uMode.value=2,r.uScale.value=1):this.debug==="g"?(a=this.sceneRT.textures[1],r.uMode.value=2,r.uScale.value=1):this.debug==="depth"?(a=this.sceneRT.depthTexture,r.uMode.value=1):this.debug==="ssr"&&this.ssr?(a=this.ssr.rt.texture,r.uMode.value=2):this.debug==="bloom"?(a=this.bloom.output,r.uMode.value=2,r.uScale.value=1):this.debug==="hdr"&&(a=this.sceneRT.textures[0],r.uMode.value=2,r.uScale.value=.3),r.tSrc.value=a,jt(n,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const r=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),a=r.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new Y(0,0,-1).applyQuaternion(this.camera.quaternion).dot(r)>0&&Math.abs(a.x)<.98&&Math.abs(a.y)<.98&&this.sunUV.set(a.x*.5+.5,a.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const r=this.glareWorld.clone().project(this.camera),a=this.glareWorld.clone().sub(this.camera.position),f=new Y(0,0,-1).applyQuaternion(this.camera.quaternion);a.dot(f)>0&&Math.abs(r.x)<.95&&Math.abs(r.y)<.95&&this.glareV.set(r.x*.5+.5,r.y*.5+.5,this.glareAmt)}this.comp.finish(n,o,this.bloom.output,this.exposure.texture,{glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:s.exposure+this.viewEV,bodycam:s.bodycam,sharp:s.sharpness,grain:s.grain?.019:0,time:t.time,tone:s.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,t){const s=this.renderer,n=this.settings();for(const u of this.preRender)u(s,o,t);s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,t);const r=this.sceneRT.depthTexture,a=this.sceneRT.textures[0],f=this.sceneRT.textures[1];let d=null;this.ao&&n.ao&&(this.ao.render(s,t,r,f),d=this.ao.rt.texture);let l=null;this.shafts&&n.shafts&&this.sun&&this.shafts.render(s,t,r,this.sun,this.sunColor,this.shaftGain)&&(l=this.shafts.rt.texture);let i=null;return this.ssr&&n.reflections&&(this.ssr.render(s,t,a,r,f),i=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,a,f,d,l,i,r,t,this.shaftRes()),this.comp.merged.texture}}const Vt=Math.PI/180;function or(e,o,t){const n=e.getTime()/864e5+24405875e-1-2451545,r=(280.46+.9856474*n)%360,a=(357.528+.9856003*n)%360*Vt,f=(r+1.915*Math.sin(a)+.02*Math.sin(2*a))*Vt,d=(23.439-4e-7*n)*Vt,l=Math.asin(Math.sin(d)*Math.sin(f)),i=Math.atan2(Math.cos(d)*Math.sin(f),Math.cos(f)),c=((280.46061837+360.98564736629*n)%360+t)*Vt-i,p=o*Vt,h=Math.sin(p)*Math.sin(l)+Math.cos(p)*Math.cos(l)*Math.cos(c),v=Math.asin(h),m=Math.atan2(Math.sin(c),Math.cos(c)*Math.sin(p)-Math.tan(l)*Math.cos(p))+Math.PI;return{elevation:v/Vt,azimuth:(m/Vt%360+360)%360}}function nr(e){const o=e.elevation*Vt,t=e.azimuth*Vt;return[Math.sin(t)*Math.cos(o),Math.sin(o),-Math.cos(t)*Math.cos(o)]}function sr(e){const o=Math.max(e,1.5),t=1/(Math.sin(o*Vt)+.15*Math.pow(o+3.885,-1.253)),n=[.115,.17,.27].map(a=>Math.exp(-a*t)),r=Math.max(...n);return[n[0]/r,n[1]/r,n[2]/r]}const ar={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},_0={el:NaN,az:NaN},l0={el:NaN,az:NaN};function un(e){const o=ar[e],t=or(new Date(o.when),Da,Ea);o.el!==void 0&&o.az!==void 0&&(t.elevation=o.el,t.azimuth=o.az),e==="golden"&&Number.isFinite(l0.el)&&Number.isFinite(l0.az)&&(t.elevation=l0.el,t.azimuth=l0.az),Number.isFinite(_0.el)&&(t.elevation=_0.el),Number.isFinite(_0.az)&&(t.azimuth=_0.az);const s=nr(t),n=new Y(s[0],s[1],s[2]).normalize(),r=sr(e==="golden"?Math.min(t.elevation,ze.uSkyWarm.value>0?5.5:8.5):t.elevation),a=new ke(r[0],r[1],r[2]);return ze.uSunDir.value.copy(n),ze.uSunColor.value.copy(a),ze.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),ze.uSkyHorizon.value.setRGB(...o.horizon),ze.uSkyMid.value.setRGB(...o.mid),ze.uSkyZenith.value.setRGB(...o.zenith),ze.uSkyGlow.value.setRGB(...o.glow),ze.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:t,dir:n,colour:a}}const rr=`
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
}`,ir=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,fn=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${rr}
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
}`;function hn(e,o){const t={};e?t.MRT="1":t.ENVCOOL="1",o&&(t.DISC="1",t.MOUNTAINS="1");const s=e?fn:fn.replace("layout(location = 1) out highp vec4 gNormal;","");return new N1({vertexShader:ir,fragmentShader:s,defines:t,uniforms:{uSunDir:ze.uSunDir,uSunColor:ze.uSunColor,uSkyHorizon:ze.uSkyHorizon,uSkyMid:ze.uSkyMid,uSkyGain:e?ze.uSkyGain:{value:1},uExpTex:ze.uExpTex,uSkyZenith:ze.uSkyZenith,uSkyGlow:ze.uSkyGlow,uSkyGround:ze.uSkyGround,uSkyWarm:ze.uSkyWarm,uDisc:{value:60}},side:Ns,depthWrite:!1,depthTest:!1,toneMapped:!1})}class cr{constructor(o){ee(this,"dome");ee(this,"cubeRT");ee(this,"cubeCam");ee(this,"capScene",new W1);ee(this,"pmrem");ee(this,"envRT",null);this.renderer=o;const t=new U1(1,3);this.dome=new Le(t,hn(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const s=new Le(t,hn(!1,!1));s.frustumCulled=!1,this.capScene.add(s),this.cubeRT=new Fs(128,{type:$o,generateMipmaps:!1}),this.cubeCam=new js(.1,10,this.cubeRT),this.pmrem=new Ws(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,o.environment=t.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class Ge{constructor(){ee(this,"pos",[]);ee(this,"nor",[]);ee(this,"uv",[]);ee(this,"idx",[]);ee(this,"seeds",[]);ee(this,"seed",0);ee(this,"extra",{});ee(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,t){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*t).fill(0),this.extraSize[o]=t)}vertex(o,t,s,n,r){const a=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(s,n),this.seeds.push(this.seed);for(const f of Object.keys(this.extra)){const d=this.extraSize[f],l=r&&r[f]?r[f]:new Array(d).fill(0);for(let i=0;i<d;i++)this.extra[f].push(l[i])}return a}tri(o,t,s){this.idx.push(o,t,s)}quad(o,t,s,n,r=0,a=0,f){const d=dn(o,t,n),l=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),i=Math.hypot(n[0]-o[0],n[1]-o[1],n[2]-o[2]),u=this.vertex(o,d,r,a,f),c=this.vertex(t,d,r+l,a,f),p=this.vertex(s,d,r+l,a+i,f),h=this.vertex(n,d,r,a+i,f);this.tri(u,c,p),this.tri(u,p,h)}quadUV(o,t,s,n,r,a,f,d){const l=dn(o,t,n),i=this.vertex(o,l,r[0],r[1]),u=this.vertex(t,l,a[0],a[1]),c=this.vertex(s,l,f[0],f[1]),p=this.vertex(n,l,d[0],d[1]);this.tri(i,u,c),this.tri(i,c,p)}box(o,t,s,n,r,a){this.quad([o,t,a],[n,t,a],[n,r,a],[o,r,a],o,t),this.quad([n,t,s],[o,t,s],[o,r,s],[n,r,s],-n,t),this.quad([n,t,a],[n,t,s],[n,r,s],[n,r,a],a,t),this.quad([o,t,s],[o,t,a],[o,r,a],[o,r,s],-s,t),this.quad([o,r,a],[n,r,a],[n,r,s],[o,r,s],o,-a),this.quad([o,t,s],[n,t,s],[n,t,a],[o,t,a],o,s)}obox(o,t,s,n,r,a,f,d){const l=-n,i=s,u=r/2,c=a/2,p=(x,S)=>[o+s*x+l*S,t+n*x+i*S],h=p(-u,-c),v=p(u,-c),m=p(u,c),w=p(-u,c),g=(x,S)=>this.quad([x[0],f,x[1]],[S[0],f,S[1]],[S[0],d,S[1]],[x[0],d,x[1]],0,f);g(v,h),g(m,v),g(w,m),g(h,w),this.quad([h[0],d,h[1]],[w[0],d,w[1]],[m[0],d,m[1]],[v[0],d,v[1]],0,0)}horizontal(o,t,s=!0,n,r=[]){const a=[...o];for(const c of r)a.push(...c);const f=o.map(c=>new st(c[0],c[1])),d=r.map(c=>c.map(p=>new st(p[0],p[1]))),l=Ho.triangulateShape(f,d),i=s?[0,1,0]:[0,-1,0],u=this.vertexCount;for(const c of a){const p=n?n(c[0],c[1]):[c[0],c[1]];this.vertex([c[0],t,c[1]],i,p[0],p[1])}for(const c of l){const p=a[c[0]],h=a[c[1]],v=a[c[2]];(h[0]-p[0])*(v[1]-p[1])-(h[1]-p[1])*(v[0]-p[0])<0===s?this.tri(u+c[0],u+c[1],u+c[2]):this.tri(u+c[0],u+c[2],u+c[1])}}merge(o){const t=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const s of o.idx)this.idx.push(s+t)}build(){const o=new Wt;o.setAttribute("position",new Ze(this.pos,3)),o.setAttribute("normal",new Ze(this.nor,3)),o.setAttribute("uv",new Ze(this.uv,2)),o.setAttribute("aSeed",new Ze(this.seeds,1));for(const t of Object.keys(this.extra))o.setAttribute(t,new Ze(this.extra[t],this.extraSize[t]));return o.setIndex(this.vertexCount>65535?new Wn(this.idx,1):new Nn(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function dn(e,o,t){const s=o[0]-e[0],n=o[1]-e[1],r=o[2]-e[2],a=t[0]-e[0],f=t[1]-e[1],d=t[2]-e[2];let l=n*d-r*f,i=r*a-s*d,u=s*f-n*a;const c=Math.hypot(l,i,u)||1;return l/=c,i/=c,u/=c,[l,i,u]}const lr=`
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
`,ur=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,fr=`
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
`;function Fe(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},t=e.physical?new Us({...o,clearcoat:1}):new Vs(o);return t.shadowSide=Ht,t.onBeforeCompile=s=>{if(s.uniforms.uTime=ze.uTime,s.uniforms.uWind=ze.uWind,s.uniforms.uSunDir=ze.uSunDir,s.uniforms.uSunColor=ze.uSunColor,s.uniforms.uBounce=ze.uBounce,s.uniforms.uProbeOn=ze.uProbeOn,s.uniforms.uProbeA=ze.uProbeA,s.uniforms.uProbeB=ze.uProbeB,s.uniforms.uProbeC=ze.uProbeC,s.uniforms.uProbeD=ze.uProbeD,s.uniforms.uProbeOrigin=ze.uProbeOrigin,s.uniforms.uProbeSize=ze.uProbeSize,s.uniforms.uPcss=ze.uPcss,s.uniforms.uFlash=ze.uFlash,s.uniforms.uCoverA=ze.uCoverA,s.uniforms.uCoverB=ze.uCoverB,s.uniforms.uGroundBounce=ze.uGroundBounce,s.uniforms.uSkyWarm=ze.uSkyWarm,e.uniforms)for(const r of Object.keys(e.uniforms))s.uniforms[r]=e.uniforms[r];s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${ur}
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
${lr}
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
      #endif`),n=n.replace("#include <lights_fragment_maps>",fr),n=n.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${e.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${e.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),n=n.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),s.fragmentShader=n},t.customProgramCacheKey=()=>e.key,t}function Ye(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let t=o;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function v0(e){let o=2166136261;for(let t=0;t<e.length;t++)o^=e.charCodeAt(t),o=Math.imul(o,16777619);return o>>>0}function R(e,o,t){return o+(t-o)*e()}function ye(e,o,t){const[s,n]=pt(e,o);return new Y(s,t,n)}const ct=e=>[e.x,e.y,e.z];function Oe(e,o,t,s,n=s,r=6){const a=t.clone().sub(o).normalize(),f=a.clone().cross(Math.abs(a.y)>.9?new Y(1,0,0):new Y(0,1,0)).normalize(),d=a.clone().cross(f),l=i=>f.clone().multiplyScalar(Math.cos(i*2*Math.PI/r)).addScaledVector(d,Math.sin(i*2*Math.PI/r));for(let i=0;i<r;i++){const u=l(i),c=l(i+1);if(r>=6&&s>=.01)for(const[p,h,v]of[[o,s,-1],[t,n,1]]){const m=ct(a.clone().multiplyScalar(v)),w=e.vertex(ct(p),m,0,0),g=x=>e.vertex(ct(p.clone().addScaledVector(x,h)),m,x.dot(f)*h,x.dot(d)*h);e.tri(w,g(v>0?u:c),g(v>0?c:u))}e.quad(ct(o.clone().addScaledVector(u,s)),ct(o.clone().addScaledVector(c,s)),ct(t.clone().addScaledVector(c,n)),ct(t.clone().addScaledVector(u,n)))}}const t0=(e,o,t)=>new Y(o*Math.cos(e),t,o*Math.sin(e));function O1(e,o,t,s){function n(d,l,i){t(d,l,.005,.0015,3);const u=e()*.5;for(let c=0;c<11;c++){const p=c*2.4+l.x*.9,h=c%2===0||o>=.75,v=.06+e()*.085,m=.023+e()*.025,w=.035+e()*.086,g=.045+e()*.075,x=u+.18*e();h&&s(d.clone().lerp(l,c/10),p,v,m,w,g,x)}if(i&&e()<.34)for(let c=0;c<6;c++)s(l,c*1.047,.044,.03,.055+e()*.029,.025,i)}function r(d,l,i,u,c=0){for(let p=0;p<8;p++){const h=p*2.4+l,v=d.clone().add(t0(h,u*.58,i*(.34+e()*.31)));t(d,v,.017,.006,5);for(let m=0;m<5;m++){const w=h+m*.91-1.82,g=v.clone().add(t0(w,u*(.34+e()*.45),i*(.08+e()*.35)));n(v,g,c)}}}function a(d,l,i,u){t(d,l,.026,.017),t(l,i,.018,.009);for(let c=0;c<8;c++){const p=i.clone().lerp(l,e()**2),h=p.clone().add(t0(2.4*c,.19+e()*.24,e()*.45-.12));t(p,h,.009,.004,4);for(let v=0;v<4;v++)n(h,h.clone().add(t0(v*1.57,.12+e()*.15,e()*.43-.22)),u)}}function f(d,l,i){t(d,l,.133,.085,9);for(const u of i)t(l,u,.078,.051,9);for(let u=0;u<13;u++){const c=i[u%i.length],p=c.clone().add(t0(u*2.4,.23+e()*.23,.04+e()*.2)),h=p.clone().add(t0(u*2.4+.38,.39+e()*.64,.11+e()*.84));t(c,p,.042,.03),t(p,h,.03,.013);for(let v=0;v<12;v++){const m=h.clone().add(t0(v*2.4,.52,e()*.83-.31));t(h,m,.014,.004,4);for(let w=0;w<6;w++)n(m,m.clone().add(t0(w,.28,e()*.55-.26)),0)}}}return{climber:a,shrub:r,tree:f}}const pn=new Y(0,1,0),bo=(e,o,t)=>new Y(o*Math.cos(e),t,o*Math.sin(e));function hr(e,o){const t=new zt;t.name="W1-planting";let s=Ye(3090);const n=new Ge,r=new Ge,a=new Ge;function f(m,w,g,x,S,k,P,z=2){const b=bo(w+Math.PI/2,1,0),D=bo(w,g,S);n.seed=P;const T=b.clone().multiplyScalar(8e-4);let W=[m.clone().sub(T),m,m.clone().add(T)];for(let B=1;B<=z;B++){const O=B/z,ae=m.clone().addScaledVector(D,O).addScaledVector(pn,-k*O*O),re=x*(.035+.965*Math.sin(O*Math.PI)**.64),ie=ae.clone().addScaledVector(pn,-.24*re),ue=[ie.clone().addScaledVector(b,-re),ae,ie.clone().addScaledVector(b,re)];for(let A=0;A<2;A++)n.quadUV(ct(W[A]),ct(ue[A]),ct(ue[A+1]),ct(W[A+1]),[A/2,(B-1)/z],[A/2,O],[(A+1)/2,O],[(A+1)/2,(B-1)/z]);W=ue}}const{climber:d,shrub:l,tree:i}=O1(()=>s(),o,(m,w,g,x,S)=>{if(Oe(r,m,w,Math.max(g,.007),Math.max(x,.0035),S),S===5&&m.y<.69)for(let k=1;k<=6;k++)f(m.clone().lerp(w,k/7),k*2.4+w.z,.118,.052,.095,.064,.29)},(m,w,g,x,S,k,P)=>{const z=P>.7?.93:m.y>1.55?1.57:1.17;f(m,w,g*z,x*z,S,k*z,P)});for(let m=11.82;m<25.6;m+=.245+s()*.1)l(ye(m,-1.31,.678),m,.59+.19*s(),.22);s=Ye(4094428816);for(const[m,w,g]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const x=ye(m,-1.76,.67);for(let S=-2;S<=2;S++){const k=x.clone().lerp(ye(m+S*.38,-1.68,.69+w),.62),P=ye(m+S*.43,-1.73+s()*.14,.67+w+s()*.37);d(x,k,P,g)}}s=Ye(3092);for(let m=-3;m<=3;m++)d(ye(28.25,-1.76,.68),ye(28.25+m*.18,-1.8,1.46),ye(28.25+m*.41,-1.69,1.87+.17*s()),.91);s=Ye(3685289768);for(const m of[19.13,23.93,24.33]){const w=ye(m,-1.4,1.43+s()*.35);Oe(r,ye(m+.09,-1.39,.67),w,.038,.023);for(let g=0;g<23;g++)f(w,g*2.4,.3+s()*.25,.078,.26+s()*.48,.14+g*.04,.735,8)}s=Ye(687629809);const u=ye(7.5,-2.03,2.36);Oe(a,ye(7.26,-1.85,1.37),u,.165,.121,9);for(let m=0;m<17;m++){const w=m*2.4,g=u.clone().add(bo(w,.48,.71-m*.056));Oe(r,u,g,.026,.015);for(let x=-8;x<=8;x++)f(g,w+x*.123,.69-.003*x*x,.047,.75-m*.044,.25+s()*.31,.33+s()*.29,4)}s=Ye(2770714907);for(let m=6.57;m<8.82;m+=.31)l(ye(m,-1.3,1.38),m,.19,.24,.81);s=Ye(724199201);const c=ye(11.84,-1.65,1.31);Oe(a,ye(11.82,-1.54,.684),c,.14,.109,9);for(let m=0;m<19;m++){const w=m*2.4,g=.63+.15*s(),x=.95-.032*m;let S=c;for(let k=1;k<=20;k++){const P=k/20,z=c.clone().add(bo(w,g*P,x*P-.38*P*P));if(Oe(r,S,z,.009,.007,3),k>=3)for(const b of[-1,1])f(z,w+b*1.12,.176*Math.sin(P*2.99),.011,.088,.045,.24);S=z}}s=Ye(1164211280);for(const m of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])l(ye(m,-1.53,.68),m,(m<14?1.51:.91)+.39*s(),.35,m<13?.81:.91);s=Ye(3090);for(const m of[12.03,12.57,13.07,13.62,14.07])l(ye(m,-1.43,.68),m,1.39+s()*.38,.29);s=Ye(1925033327);const p=ye(13.43,2.26,2.57);i(ye(13.75,2.33,0),p,[ye(13.04,2.37,3.15),ye(13.79,2.13,2.96),ye(13.39,1.76,3.34)]);const h=Fe({key:"W1-garden",translucency:!0,surface:`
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
}`});h.side=Ht;const v=new Le(n.build(),h);v.name="W1-garden",v.castShadow=v.receiveShadow=!0,t.add(v);for(const[m,w,g]of[["W1-bark",r,e.bark],["W1-palmBark",a,e.palmBark]]){const x=new Le(w.build(),g);x.name=m,x.castShadow=x.receiveShadow=!0,t.add(x)}return t.userData.dispose=()=>{t.removeFromParent();for(const m of t.children)m instanceof Le&&m.geometry.dispose();h.dispose()},t}const Fo=tt(pt(0,0),[22.77,45.73]),S0=(e,o=0)=>ce(Fo,e,-o);function r0(e,o){const[t,s]=We(Fo,e,o);return[t,-s]}const i0=e=>.85-.04*uo((e-2)/42,0,1),e0=[1.35,2.8],$0=e0[0]-.38,jo=e=>{const o=uo((1.56-e)/.56,0,1);return e0[0]-(e0[0]-$0)*o*o},Jn=(e,o)=>$e(e)-.39*uo((o-1)/4.3,0,1);function dr(e,o){const[t,s]=r0(e,o);if(!(t<-2||t>53||s<-2.4||s>10.5)){if(t>44){const[n,r]=Ko(e,o);if(n>=jo(r)&&n<=e0[1]&&r>=1&&r<=5.3)return Jn(n,r);if(n<=0&&Math.abs(r)<=1)return i0(t)}if(s<=1.85||Nt(e,o)[0]<=2&&t<2)return i0(t)}}function pr(e,o){const[t,s]=r0(e,o);if(t<-1.45||t>53||s<-1.83||s>10.5)return!1;if(t<47.75&&s<1.72)return!0;if(t<2){const[a,f]=Nt(e,o);return a<2.35&&Math.abs(f)<.77}if(t<44)return!1;const[n,r]=Ko(e,o);return n<=.05&&Math.abs(r)<.76||n>jo(r)+.2&&n<e0[1]-.2&&r>.65&&r<5.05}const Xt=.5,m0=_t.steps.end+.65;function vr(e,o){const t=[],s=([ae,re],ie)=>[ae,ie,re],n=(ae,re,ie)=>s(ce(e,ae,re),ie),r=(ae,re,ie)=>s(ce(o,ae,re),ie),a=_t.steps.width/2,f=_t.steps.risers[0],d=_t.steps.end,l=q0.planter.ring,i=s(l[5],0),u=s(l[4],0),c=s(l[3],0),p=n(f,-a,0),h=n(d,-a,Xt),v=n(m0,-a,Xt),m=n(m0,a,Xt),w=r(_e.end,_e.across[1],Xt),g=r(_e.end,1.05,Xt),x=[-139.4,Xt,99.8],S=[-141.1,0,99.8],k=n(m0+1.6,-a,0),P=(ae,re,ie,ue)=>t.push([ae,re,ie],[ae,ie,ue]);P(p,h,x,i),t.push([i,x,u],[u,x,c]),t.push([c,x,g]),P(h,v,S,x),t.push([v,k,S],[S,g,x]);const z=s(Bt(ot,-1),$e(ot)),b=34.18,D=s(Bt(b,-1),$e(b)),T=s(Bt(b,-1.45),0);t.push([S,z,g],[S,T,z],[z,T,D]),P(c,g,w,r(.62,_e.across[1],0));const W=n(d,a,Xt),B=n(m0,1.6,0);P(h,W,m,v),P(v,m,n(m0+1.6,a,0),k),P(W,m,B,n(f,a,0)),t.push([m,B,n(m0+1.6,a,0)]);const O=t.map(([ae,re,ie])=>{const ue=re[0]-ae[0],A=re[2]-ae[2],G=ie[0]-ae[0],N=ie[2]-ae[2],fe=ue*N-A*G,we=re[1]-ae[1],me=ie[1]-ae[1],De=(A*me-we*N)/fe,ge=(we*G-ue*me)/fe,E=Math.hypot(De,1,ge),V=[De/E,1/E,ge/E];return{a:ae,b:re,c:ie,dx:ue,dz:A,ex:G,ez:N,det:fe,normal:V}});return{height(ae,re){if(!(ae<-146||ae>-135||re<87||re>102))for(const{a:ie,b:ue,c:A,dx:G,dz:N,ex:fe,ez:we,det:me}of O){const De=((ae-ie[0])*we-(re-ie[2])*fe)/me,ge=((re-ie[2])*G-(ae-ie[0])*N)/me;if(De>=-1e-8&&ge>=-1e-8&&De+ge<=1+1e-8)return(1-De-ge)*ie[1]+De*ue[1]+ge*A[1]}},draw(ae){for(const{a:re,b:ie,c:ue,det:A,normal:G}of O){const N=fe=>ae.vertex(fe,G,fe[0],fe[2]);ae.tri(N(re),N(A<0?ie:ue),N(A<0?ue:ie))}}}}const vn=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],mr=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],gr=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],wr=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],Qn=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],xr=mr;function mn(e){const[o,t,s,n]=ra(e);return(r,a,f=0)=>{if(r<o-f||r>s+f||a<t-f||a>n+f)return!1;if(Zt(r,a,e))return!0;if(f>0){for(let d=0,l=e.length-1;d<e.length;l=d++)if(Hn(r,a,...e[l],...e[d])<f)return!0}return!1}}function es(e){const o=e.water,t=Ho.area(o.map(([n,r])=>new st(n,r)));if(!Number.isFinite(t)||!t||o.some(([n,r],a)=>{const[f,d]=o[(a+1)%o.length],[l,i]=o[(a+2)%o.length];return f===n&&d===r||l===n&&i===r}))throw Error("Invalid water outline: "+e.id);const s=t<0?[...o].reverse():o;return{...e,water:s,wet:mn(s),apron:mn(e.deck)}}const Zo=es({id:"north",centre:[-176.66,20.09],water:xr,deck:gr,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),Jo=es({id:"middle",centre:[-128.57,91.95],water:wr,deck:Qn,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),br=Zo.wet,yr=Jo.wet;function D1(e,o){return Zo.apron(e,o)||Jo.apron(e,o)}function ts(e){function o(s,n){e.beginPath();for(const[r,a]of s)e.lineTo(r,a);e.closePath(),e.fillStyle=n,e.fill()}function t(s,n){e.strokeStyle=n,e.lineWidth=s,e.stroke()}return{draw:o,edge:t}}function Mr(e,{deck:o,water:t}){e.save();const{draw:s,edge:n}=ts(e);s(o,"#00ff00"),n(.08,"rgba(0,255,115,0.29)"),s(t,"#ffff00"),n(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let r=0;r<8;r++)n(.72+r*.03,"#00000e");e.restore()}let i1;const os=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function ns(){if(i1)return i1;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const t=1024/24,{draw:s,edge:n}=ts(o);for(const[a,f,d,l]of[[0,-189,8,Zo],[1024,-141,80,Jo]]){if(o.save(),o.beginPath(),o.rect(a,0,1024,1024),o.clip(),o.setTransform(t,0,0,t,a-f*t,-d*t),o.lineJoin="round",!a){const i=Z1.surfaces.find(u=>u.id==="north-pool-lawn");s(i.outline,"#004000");for(const u of Z1.surfaces)if(u.finish==="crazy-paving"){u.outline&&s(u.outline,"#400000");for(const c of u.lines??[]){o.beginPath();for(const[p,h]of c)o.lineTo(p,h);n(u.width,"#400000")}}}Mr(o,l),o.restore()}const r=new V1(e);return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=lo,i1=r,r}const[c1,gn]=Kt.gateway.points,eo=tt(Kt.lane.from,[Kt.lane.to[0]-Kt.lane.from[0],Kt.lane.to[1]-Kt.lane.from[1]]),ro=tt(c1,[gn[0]-c1[0],gn[1]-c1[1]]),ss=-We(ro,eo.ox,eo.oz)[1]/(ro.cx*eo.ax+ro.cz*eo.az),at=tt(ce(eo,ss,0),[ro.cx,ro.cz]),nt=tt(Et.foot,[Et.toward[0]-Et.foot[0],Et.toward[1]-Et.foot[1]]),qe=.6,ht=Et.end,f0=Et.risers,{foot:l1,toward:wn}=_t.steps,ho=tt(l1,[wn[0]-l1[0],wn[1]-l1[1]]),Dt=tt(co.axis.origin,co.axis.along),Y1={id:"elena-south",name:"Calle Elena (south)",pts:[co.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},kt=tt(_e.foot,[_e.toward[0]-_e.foot[0],_e.toward[1]-_e.foot[1]]),as=vr(ho,kt),X1=15.8,V0=[-154.45,99.4],Wo=ce(kt,X1,0),Ke=tt(V0,[Wo[0]-V0[0],Wo[1]-V0[1]]),bt=Math.hypot(Wo[0]-V0[0],Wo[1]-V0[1]),rs={id:"eva-west",name:"Calle Eva",pts:[Y1.pts[3],_e.foot,ce(kt,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},is={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],V0],hw:.85,front:2.3,walk:[0,99],kind:2},Gt=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[Kt.lane.from,Kt.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},Y1,is,rs],He=tt(yt.frame.origin,yt.frame.along),wt=yt.frame.length,Ae=yt.frame.halfWidth,Ce=yt.level.rise,io=Ce+2.65,Io=.087,No=.94,H0=.94,K1=yt.doors.map(e=>{const o=Math.max(e.along,yt.level.rampLength+H0+.26+e.width/2),t=e.width/2+.26+H0/2;return{...e,along:o,bays:[o-t,o+t]}});function E1(e,o,t=0){return Math.abs(o)<=Ae+No-t&&K1.some(s=>s.side*o>0&&s.bays.some(n=>Math.abs(n-e)<H0/2-t))}const yo=p0.points.map(([e,o])=>We(He,e,o)),Qe={a0:wt,a1:(yo[0][0]+yo[1][0])/2,hw:Math.abs(yo[0][1]-yo[1][1])/2},Sr={a0:-1.6},lt={a0:Qe.a1,a1:Qe.a1+5,hw:1.7,path:.95},et=tt([-170.75,68.45],[.3,.954]),Pt=1.15,ft=7.4,Ve=1.45,Rt=qe+2.85,T1=[-176.66,20.09],C1=[-128.57,91.95],kr=-.16,Te={x0:-185,x1:-168.3,z0:10.6,z1:29.4},ut=[{id:"walk-apron",f:He,a0:Sr.a0,a1:.02,c0:-Ae,c1:Ae,kind:1,y:0},{id:"walkway",f:He,a0:0,a1:wt,c0:-Ae,c1:Ae,kind:2,y:Ce},{id:"walk-court",f:He,a0:Qe.a0,a1:Qe.a1,c0:-Qe.hw,c1:Qe.hw,kind:2,y:Ce},{id:"miguel",f:et,a0:0,a1:ft,c0:-Ve,c1:Ve,kind:2,y:qe},{id:"junction",f:tt([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:He,a0:lt.a0,a1:lt.a1-.5,c0:-.95,c1:lt.path,kind:1,y:Ce},{id:"miguel-return",f:Ke,a0:-.25,a1:bt,c0:-1.27,c1:1.27,kind:2,y:qe}];function zr(e,o){if(e<0)return 0;const{rampAcross:t,rampLength:s,risers:n}=yt.level;return o>t[0]?Math.min(1,e/s)*Ce:Ce*n.filter(r=>e>=r).length/n.length}function Pr(e,o){return e<0?0:e>=_e.end?.5+(qe-.5)*Math.min(1,(e-_e.end)/(X1-_e.end)):o>=_e.across[0]&&o<=_e.across[1]?.5*_e.risers.filter(t=>e>=t).length/_e.risers.length:.5*e/_e.end}function cs(e,o){const t=va(e,o);if(t!==void 0)return t;const s=fa(e,o);if(s!==void 0)return s;const n=ba(e,o);if(n!==void 0)return n;const r=dr(e,o);if(r!==void 0)return r;const[a,f]=We(He,e,o);if(a>=0&&a<=wt&&Math.abs(f)<=Ae)return zr(a,f);if(E1(a,f))return Ce+Io;if(a>wt&&a<=Qe.a1&&Math.abs(f)<=Qe.hw||a>Qe.a1&&a<=lt.a1+.3&&Math.abs(f)<=lt.hw+.3)return Ce;const[d,l]=We(ho,e,o);if(d>=0&&d<=_t.steps.end&&Math.abs(l)<=_t.steps.width/2)return Xt*_t.steps.risers.filter(x=>d>=x).length/_t.steps.count;const i=as.height(e,o);if(i!==void 0)return i;const[u,c]=We(nt,e,o);if(u>0&&Math.abs(c)<2.2)return u>=ht?qe:c>=Et.across[0]?qe*f0.filter(x=>u>=x).length/f0.length:qe*u/ht;const[p,h]=We(kt,e,o);if(p>=0&&p<X1+1.1&&Math.abs(h)<1.1)return Pr(p,h);const[v,m]=We(Ke,e,o);if(v>-.5&&v<=bt&&Math.abs(m)<1.4)return qe;const[w,g]=We(et,e,o);return w>-1&&w<ft+1&&Math.abs(g)<2||h0(is,e,o).d<2?qe:0}function h0(e,o,t){let s={d:1/0,s:0,side:0},n=0;for(let r=0;r+1<e.pts.length;r++){const a=e.pts[r],f=e.pts[r+1],d=f[0]-a[0],l=f[1]-a[1],i=Math.hypot(d,l);let u=((o-a[0])*d+(t-a[1])*l)/(i*i);u=Math.max(0,Math.min(1,u));const c=a[0]+d*u,p=a[1]+l*u,h=Math.hypot(o-c,t-p);h<s.d&&(s={d:h,s:n+u*i,side:Math.sign(d*(t-a[1])-l*(o-a[0]))}),n+=i}return s}function gt(e,o,t,s=0){const[n,r]=We(e.f,o,t);return n>=e.a0-s&&n<=e.a1+s&&r>=e.c0-s&&r<=e.c1+s}function It(e,o,t,s,n){return[ce(e,o,s),ce(e,t,s),ce(e,t,n),ce(e,o,n)]}function Dr(e,o){const t=[];for(let s=0;s+1<e.pts.length;s++){const n=e.pts[s],r=e.pts[s+1],a=r[0]-n[0],f=r[1]-n[1],d=Math.hypot(a,f),l=a/d,i=f/d,u=-i*o,c=l*o,p=.02;if(t.push([[n[0]-l*p+u,n[1]-i*p+c],[r[0]+l*p+u,r[1]+i*p+c],[r[0]+l*p-u,r[1]+i*p-c],[n[0]-l*p-u,n[1]-i*p-c]]),s>0){const h=[];for(let v=0;v<16;v++){const m=v/16*Math.PI*2;h.push([n[0]+Math.cos(m)*o,n[1]+Math.sin(m)*o])}t.push(h)}}return t}function Tt(e,o,t,s){const n=o.map(([r,a,f])=>[r,s??a-t,f]);if(n.some((r,a)=>!(r[1]<o[a][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(n[3],n[2],n[1],n[0]);for(let r=0;r<4;r++){const a=(r+1)%4;e.quad(n[r],n[a],o[a],o[r])}}function Uo(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const t=o.length-1;for(let u=1;u<=t;u++){const c=o[u-1],p=o[u];for(let h=0;h<4;h++){const v=(h+1)%4;e.quad(c[h],c[v],p[v],p[h])}}const[s,n,r,a]=o[0];e.quad(a,r,n,s);const[f,d,l,i]=o[t];e.quad(f,d,l,i)}function xn(e,o){Uo(e,o.map(({left:t,right:s,base:n,top:r})=>{if(!(r>n)||t[0]===s[0]&&t[1]===s[1])throw Error("Wall needs positive height and width");return[[t[0],n,t[1]],[t[0],r,t[1]],[s[0],r,s[1]],[s[0],n,s[1]]]}))}function A1(e,o,t,s,n,r=[]){if(!(s>t))throw Error("Wall needs positive thickness");const a=[n,...r].map((u,c)=>{const p=u[0],h=u.at(-1);h&&p[0]===h[0]&&p[1]===h[1]&&(u=u.slice(0,-1));const v=Go(u);if(!v)throw Error("Empty wall contour");return v>0==(c===0)?u:[...u].reverse()}),f=([u,c],p)=>{const[h,v]=ce(o,u,p);return[h,c,v]},d=a.map(u=>u.map(([c,p])=>new st(c,p))),l=Ho.triangulateShape(d[0],d.slice(1)),i=a.flat();for(const u of[-1,1]){const c=e.vertexCount,p=[o.cx*u,0,o.cz*u];for(const h of i)e.vertex(f(h,u<0?t:s),p,...h);for(const[h,v,m]of l)u>0?e.tri(c+h,c+v,c+m):e.tri(c+h,c+m,c+v)}for(const u of a)u.forEach((c,p)=>{const h=u[(p+1)%u.length];e.quad(f(c,t),f(h,t),f(h,s),f(c,s))})}const Er=()=>Fe({key:"eva-mat",surface:`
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
}`}),Tr=()=>Fe({key:"eva-cover",surface:`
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
}`});function ls(e,o,t){const s=Ye(2708),n=e(Fe({key:"eva-leaf",params:{side:Ht},translucency:!0,surface:`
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
}`})),r=e(o.bark),a=new Y(0,1,0),f=b=>b.toArray();function d(b,D,T,W=T*.65){W=Math.max(W,.0035);const B=D.clone().sub(b).normalize(),O=B.clone().cross(Math.abs(B.y)>.96?new Y(1,0,0):a).normalize(),ae=B.clone().cross(O),re=T>.036?8:3;let ie=b.clone().addScaledVector(O,T),ue=D.clone().addScaledVector(O,W);for(let A=1;A<=re;A++){const G=Math.PI*2*A/re,N=O.clone().multiplyScalar(Math.cos(G)).addScaledVector(ae,Math.sin(G)),fe=b.clone().addScaledVector(N,T),we=D.clone().addScaledVector(N,W);r.quad(f(ie),f(fe),f(we),f(ue)),T>.024&&(r.quad(f(b),f(fe),f(fe),f(ie)),r.quad(f(D),f(ue),f(ue),f(we))),ie=fe,ue=we}}function l(b,D,T,W,B,O=0,ae=s,re=1){if(T<.001)return;const ie=Math.cos(D),ue=Math.sin(D),A=b.clone().add(new Y(ie*T,W,ue*T*re)),G=b.clone().lerp(A,.49);G.y+=T*.21,n.seed=O+ae();for(const N of[-1,1]){const fe=G.clone().add(new Y(ue*B*N,-B*.38,-ie*B*N*re)),we=b.clone().lerp(A,.81).add(new Y(ue*B*N*.66,T*.08,-ie*B*N*re*.66));n.quadUV(f(b),f(fe),f(we),f(A),[.5,0],[.5+N*.5,.48],[.5+N*.33,.81],[.5,1])}}function i(b,D,T,W=0,B=1){const O=s()*6;for(let ae=0;ae<T;ae++){const re=D*(.51+.6*s());l(b,O+ae*2.4,re,re*(s()*1.9-.96),re*(W?.43:.24),W,s,B)}}function u(b,D,T,W,B=0){const O=r.idx.length,ae=n.idx.length;for(let re=0;re<W*(.55+t*.45);re++){const ie=re*2.4,ue=T*Math.sqrt(s()),A=b.clone().add(new Y(Math.cos(ie)*ue,D*(.5+s()*.51),Math.sin(ie)*ue));d(b,A,.009,.003);for(let G=1;G<=3;G++)i(b.clone().lerp(A,G/3),.089+T*.13,6);B&&s()<.23&&i(A,.048,7,B)}b.x>$0-T-.12&&b.x<e0[1]+T+.12&&b.z>1&&(r.idx.length=O,n.idx.length=ae)}for(const[b,D]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let T=b;T<D;T+=.14)u(new Y(T,$e(T)+.05,1.31),.35+s()*.059,.137,9);for(let T=b+.51;T<D;T+=1.26+s()*.75)u(new Y(T,$e(T)+.05,2.1+s()*.49),.4+s()*.48,.31,18,1)}for(const[b,D]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let T=b;T<D;T+=.26)u(new Y(T,b>32?.66:$e(b)+.26,b>32?-2.067:-1.26),.46+s()*.36,.17,14,s()<.5?2:1);function c(b,D,T,W,B){const O=b.clone().add(new Y(Math.cos(D)*T,T*(.31+s()),Math.sin(D)*T));if(b.x<22?(W===3&&(O.y+=.76*T),O.z=Math.max(-1.24,Math.min(O.y<2.98?-.99:.72,O.z))):O.z=Math.max(-3.19,Math.min(-2.28,O.z)),B>.035){const ae=b.clone().lerp(O,.43);ae.y-=.09*T,ae.x+=.11*T*Math.sin(D),d(b,ae,B,B*.83),d(ae,O,B*.83,B*.64)}else d(b,O,B,B*.64);if(W)for(let ae=0;ae<3;ae++)c(O,D+ae*2.1+s(),T*.66,W-1,B*.56);else{const ae=b.x<22?.315:.263;for(let re=0;re<4;re++)i(b.clone().lerp(O,.25*(re+1)),ae,9)}}const p=new Y(31.47,.82,-3.05),h=e(o.pot);for(let b=0;b<20;b++){const D=(T,W,B)=>[p.x+Math.cos(T*Math.PI/10)*W,B,p.z+Math.sin(T*Math.PI/10)*W];h.quad(D(b,.18,.82),D(b,.265,1.24),D(b+1,.265,1.24),D(b+1,.18,.82)),h.quad(D(b,.27,1.19),D(b,.27,1.26),D(b+1,.27,1.26),D(b+1,.27,1.19)),e(o.soil).quad(D(b,0,1.24),D(b+1,.27,1.24),D(b+1,.27,1.24),D(b,.27,1.24))}const v=new Y(31.31,2.14,-2.91);d(p,v,.042);for(let b=0;b<8;b++)c(v,b*2.4,.23+.03*b,1,.018);u(new Y(31.47,1.21,-3.05),.32,.21,14);const m=new Y(17.34,.87,-1.31),w=new Y(17.04,2.73,-1.03),g=new Y(17.37,1.63,-1.26),x=[[m,.135],[m.clone().lerp(g,.68),.111],[g,.11],[g.clone().lerp(w,.22),.099],[w,.078]];for(let b=0;b<12;b++){let D=function(T,W){const[B,O]=x[T],ae=W*Math.PI/6;return f(B.clone().add(new Y(Math.cos(ae)*O,0,Math.sin(ae)*O)))};for(let T=1;T<x.length;T++)r.quad(D(T-1,b),D(T,b),D(T,b+1),D(T-1,b+1));r.quad(f(w),D(4,b+1),D(4,b+1),D(4,b))}for(const b of[-1,1]){const D=g.clone().lerp(w,b<0?.39:.68),T=D.clone().add(new Y(b*.24,.32,.055)),W=T.clone().add(new Y(b*.46,.43,.19));d(D,T,.069,.054),d(T,W,.057,.039),c(W,b<0?2.7:.31,.58,2,.039)}for(let b=0;b<12;b++)c(w,b*2.4,.32+s()*.2,2,.028);for(let b=0;b<6;b++)c(w,b*1.04,.73+s()*.36,3,.081);for(let b=0;b<5;b++){const D=new Y(8.97+s()*.77,.83,-2.98+s()*.5),T=D.clone().add(new Y(s()*.48-.24,1.1+s(),s()*.54-.27));d(D,T,.094,.063);for(let W=0;W<9;W++){const B=.5+b*.82+W*Math.PI+.24*s(),O=T.clone().add(new Y(Math.cos(B)*s()*.83,.32+s()*.76,Math.sin(B)*s()*.87));d(T,O,.03,.015);const ae=.29+s()*.73,re=.53+s()*.91,ie=.213+s()*.14;n.seed=.18+s()*.77;const ue=Math.cos(B),A=Math.sin(B);for(const G of[-1,1]){let N=O,fe=O.clone().add(new Y(A*.005*G,0,-ue*.005*G));for(let we=1;we<=9;we++){const me=we/9,De=ie*Math.pow(Math.sin(Math.PI*me),.56),ge=.24*Math.sin(me*Math.PI),E=O.clone().add(new Y(ue*ae*me,re*me+ge,A*ae*me)),V=E.clone().add(new Y(A*De*G,-De*(.35+.27*Math.sin(me*11+b)),-ue*De*G)),Z=(we-1)/9;if(we===1||we===9||(W+3*b+we*2+G)%13!==0)n.quadUV(f(N),f(E),f(V),f(fe),[.5,Z],[.5,me],[.5+.5*G,me],[.5+.5*G,Z]);else{const J=fe.clone().lerp(V,.8);n.quadUV(f(N),f(E),f(J),f(fe),[.5,Z],[.5,me],[.5+.5*G,me],[.5+.5*G,Z])}N=E,fe=V}}}}const S=Ye(2706);function k(b){let D=b;const T=3+Math.floor(S()*5);for(let W=0;W<T;W++){const B=D.clone().add(new Y(S()*.13-.065,-.108,-.027));d(D,B,.008,.006);for(let O=0;O<6;O++){const ae=.086+S()*.105;l(B,O*2.4+W,ae,ae*(S()-.72),ae*.32,0,S)}D=B}}function P(b,D,T,W,B=1){const O=(re,ie,ue,A=0)=>i(re,ie,ue,A,B),ae=b.clone().lerp(D,.68);b.x>33&&ae.set(34.25,2.98,-2.12),ae.x-=.16,d(b,ae,.032),d(ae,D,.024);for(let re=0;re<6;re++){const ie=.28+.12*re,ue=b.clone().lerp(ae,ie),A=re%2?1:-1,G=ue.clone().add(new Y((.09+s()*.21)*A,.21+s()*.19,(b.z>0?-.06:.06)*B));for(let N=1;N<=3;N++){const fe=ue.clone().lerp(G,N/4),we=fe.clone().add(new Y(A*(.06+.17*s()),s()*.29-.095,(b.z>0?-1:1)*.085*B));d(fe,we,.005,.002),O(we,.165,6),W&&re>2&&s()<.42&&O(we,.065,6,W)}d(ue,G,.009),O(G,.177,9),O(ue,.126,6)}for(const re of[-1,1]){let ie=D;for(let ue=1;ue<=12;ue++){const A=D.clone().addScaledVector(T,ue*re/12);A.y+=.13*Math.sin(ue*.75)+.16*Math.sin(ue*.49+b.x)-.095*s(),d(ie,A,.014),A.z>3&&A.x>7.45&&A.x<14.2&&ue%2===0&&k(A);for(let G=0;G<6;G++){const N=A.clone().add(new Y(s()*.38-.19,s()*.66-.36,(s()*.36-.18)*B));d(A,N,.004),O(N,.194,8),O(A.clone().lerp(N,.49),.154,5),W&&s()<.71&&O(N,.099,9,W)}ie=A}}}for(const[b,D,T]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])P(new Y(b,$e(b),D),new Y(b,$e(b)+2.06,D-.04),new Y(b===16.63?1.34:b===22?1.02:1.81,0,0),T);P(new Y(27.6,.94,.94),new Y(27.6,2.78,.935),new Y(.78,0,0),1,.165),P(new Y(28.87,.86,-1.22),new Y(28.68,3.68,-1.19),new Y(1.49,0,0),1),P(new Y(33.73,.66,-2.05),new Y(34.33,3.38,-.89),new Y(0,0,1.32),1),P(new Y(11.27,.77,-5.43),new Y(11.24,2.67,-4.58),new Y(0,0,1.68),1),P(new Y(24.05,.63,1.69),new Y(24.09,2.74,2.16),new Y(0,0,.94),1);for(let b=32.2;b<34.1;b+=.13){const D=new Y(b,.68,-2.03);for(let T=0;T<13;T++)l(D,T*2.4,.18+s()*.21,.08+s()*.36,.019)}for(let b=16.58;b<20.63;b+=.3){const D=new Y(b,$e(16.3)+.295,-1.13);for(let T=0;T<9;T++)l(D,T*2.4,.088+s()*.15,.15+s()*.21,.012)}for(const b of[18.52,20.86]){const D=new Y(b,.65,4.1);d(D,D.clone().addScaledVector(a,2.54),.048);for(let T=0;T<10;T++)u(D.clone().addScaledVector(a,.236*T),.36,T>7?.12:.23,13)}const z=new Y(17.86,3.17,3.82);d(new Y(18,.65,3.82),z,.103,.082);for(let b=0;b<14;b++){const D=b*2.4,T=Math.cos(D),W=Math.sin(D);let B=z;for(let O=1;O<=17;O++){const ae=O/17,re=z.clone().add(new Y(T*ae*1.43,2.37*ae-(1.1+b*.128)*ae*ae,W*ae*1.43));d(B,re,.013*(1-ae*.8));for(const ie of[-1,1])l(re,D+ie*1.24,.38*Math.sin(Math.PI*ae)+.04,-.215*ae,.032);B=re}}for(const b of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])u(new Y(b,$e(16.3)+.28,-1.25),.57+s()*.32,.146,18);for(const b of[5.81,7.19,18.76,20.64])for(let D=0;D<5;D++)u(new Y(b,$e(b)+.05,1.47+D*.125),.25+s()*.13,.092,7)}const[Cr,Mo]=N0,Ar=`
  vec2 offsetMP=wp.xz-vec2(${ve(a0.ox)},${ve(a0.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${ve(a0.ax)},${ve(a0.az)})),
               dot(offsetMP,vec2(${ve(a0.cx)},${ve(a0.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${ve(F0.paving.along[0])} && mp.x<${ve(N0[0].a)} &&
       mp.y>=${ve(F0.paving.across[0])} && mp.y<=${ve(F0.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${N0.map(({a:e,b:o,l:t,r:s,t:n,s:r})=>`
    if(mp.x>=${ve(e)} && mp.x<${ve(o)}) bounds=mix(vec2(${ve(t)},${ve(n)}),vec2(${ve(s)},${ve(r)}),(mp.x-${ve(e)})/${ve(o-e)});`).join("")}
    bool apron=mp.x>=${ve(a1.along[0])} && mp.x<${ve(a1.along[1])} && mp.y<${ve(a1.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${ve(k1.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${ve(Mo.a)} && mp.x<${ve(Mo.b)})
        right=mix(${ve(Cr.s)},right,smoothstep(${ve(Mo.a)},${ve(Mo.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${ve(k1.columns)}*pitch/(right-bounds.x),mp.x-${ve(N0[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,Rr=new dt(He.ox,He.oz,He.ax,He.az),us=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function bn(e=new ke(1,1,1),o="stucco"){return Fe({key:o,uniforms:{uTint:{value:e},uWalkF:{value:Rr},uStains:ze.uStains},surface:us+`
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
}`})}function qr(){return Fe({key:"painted",surface:us+`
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
}`})}const fs=`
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
`;function Gr(e){return Fe({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:ns()}},surface:fs+On+la+`
uniform vec4 uLaneA[${Je.segments}]; uniform vec4 uLaneB[${Je.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${Je.rectangles}]; uniform vec4 uRectB[${Je.rectangles}]; uniform vec4 uRectC[${Je.rectangles}];
uniform vec4 uMatA[${Je.mats}];
${os}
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
  for (int i = 0; i < ${Je.segments}; i++) {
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
  for (int i = 0; i < ${Je.rectangles}; i++) {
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
    kind=eva.x<${ve(je.ramp.end)} && eva.y>=${ve(je.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${ve(je.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${ve(xt.miguelInset)};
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
    float pitch = upperEva ? ${ve(je.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${ve(xt.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${ve(xt.aggregate)} : 0.115;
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
  for (int i = 0; i < ${Je.mats}; i++) {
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
  ${Ar}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function Ir(e="terracotta"){return Fe({key:e,surface:fs+`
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
}`})}function _r(){return Fe({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function Lr(){return Fe({key:"roof",surface:`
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
}`})}function So(e=new ke(.28,.14,.07),o="timber"){return Fe({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
}`})}function R1(e,o){return Fe({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function Fr(){return Fe({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function jr(){const e=Fe({key:"awning",surface:`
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
}`});return e.side=Ht,e}function u1(e="leaves",o=.55){const t=Fe({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return t.side=Ht,t}function yn(e=new ke(.2,.15,.11),o="bark"){return Fe({key:o,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function Wr(){return Fe({key:"pot",surface:`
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
}`})}function Vo(e=null,o=new ke(.78,.78,.74),t="ceramic"){return Fe({key:t,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function Nr(){return Fe({key:"coping",surface:`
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
}`})}function Ur(){return Fe({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function Vr(){return Fe({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function Br(){return Fe({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function $r({centre:e,depths:o,steps:t}){return Fe({key:"water",uniforms:{uBasin:{value:new dt(...e,...o)},uFlight:{value:t?new dt(...t.start,...t.forward):new dt},uBend:{value:new Y(...(t==null?void 0:t.bend)??[0,0],t!=null&&t.bend?2:t?1:0)}},physical:!0,surface:`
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
}`})}function Hr(){return Fe({key:"pooltile",physical:!0,surface:`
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
}`})}function Mn(e=6){return Fe({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function Or(){const e=Fe({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=Ht,e}function D0(e,o){return Fe({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function Yr(){return Fe({key:"coir",surface:`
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
}`})}function Xr(){return Fe({key:"soilmound",surface:`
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
}`})}function Kr(e,o,t){const s=e.painted,n=e.ironBlack,r=e.timberDark;t(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),t(n,33.15,33.4,.193,.21,1.76,1.8),t(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),t(e.brass,33.24,33.29,.193,.21,1.615,1.65),Uo(o(s),Array.from({length:25},(i,u)=>{const c=-5.22+u*.052,p=2.98-.4*(c+4.6)**2;return[[11.72,2.69,c],[11.72,p,c],[11.36,p,c],[11.36,2.69,c]]}));for(let i=0;i<12;i++){const u=-5.074+i*.079;t(r,11.51,11.55,u,u+.075,.805,2.73)}t(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const i of[-5.66,-3.39]){t(s,11.65,11.78,i-.63,i+.63,4,5.92),t(r,11.63,11.66,i-.5,i+.5,4.1,5.72);for(let u=0;u<24;u++)t(r,11.592,11.633,i-.48,i+.48,4.11+u*.066,4.161+u*.066);t(s,11.55,11.79,i-.66,i+.66,5.73,5.85)}function a(i,u,c,p,h,v,m){const w=i-c/2,g=i+c/2,x=(P,z,b,D,T,W,B)=>t(P,z,b,u+(v>0?D:-T),u+(v>0?T:-D),p+W,p+B),S=m==="gate";S||x(e.glass,w,g,0,.035,0,h);for(const P of[w-.06,g])x(s,P,P+.06,-.012,S?.11:.122,-.04,h+.065);if(x(s,w-.09,g+.09,0,.11,h,h+.085),x(e.terracotta,w-.08,g+.08,0,.14,-.04,0),m==="grille"){for(let P=w;P<=g;P+=.106)x(n,P,P+.016,.118,.134,0,h);for(const P of[0,.19,h*.53,h-.18,h-.025])x(n,w,g,.104,.126,P,P+.024);for(const P of[w,g-.032])x(n,P,P+.032,.035,.14,0,h);x(r,i-.024,i+.024,.034,.06,0,h);return}const k=Math.ceil(c/.088);for(let P=0;P<k;P++){const z=w+P*c/k;x(P%5===1?e.timberBench:r,z,z+c/k-.003,.034,.063,.01,h)}for(const P of[w,i-.024,g-.048])x(r,P,P+.048,.06,.081,0,h);if(S){for(const P of[.01,h-.13])x(r,w,g,.064,.085,P,P+.112);x(e.brass,g-.14,g-.084,.064,.108,.89,1.04),x(e.steel,g-.22,g-.085,.106,.135,.96,.985)}else for(let P=.07;P<h-.06;P+=.06)x(r,w+.04,g-.04,.061,.09,P,P+.039)}a(12.43,-1.96,.89,.78,2.1,1,"gate"),a(6.5,3.58,.94,.77,1.92,-1,"gate"),a(19.7,4.54,1.54,.65,2,-1,"gate"),a(25.515,1.14,1,.57,2.1,-1,"gate"),a(29.245,1.92,1.05,.87,2.09,-1,"gate"),a(32.49,.61,.83,.57,2.1,-1,"gate");for(const[i,u,c]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])a(i,u,c,1.58,1.55,1,"grille");for(const[i,u,c]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])a(i,u,c,4.19,1.56,1,"shutter");for(const[i,u]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])a(i,u,1.38,4.05,1.63,-1,"shutter");for(const[i,u,c]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])t(s,i,u,c-.22,c+.108,6.18,6.36),t(s,i,u,c-.16,c+.045,6.36,6.47);t(s,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const i of[11.87,12.91])t(r,i,i+.078,-1.8,-1.38,2.89,2.99);t(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),t(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const i of[29.55,31.97]){const u=i<31;t(s,u?i-.03:32,u?29.68:32.18,-1.9,-1.635,.32,1.15),t(s,u?i:32,u?29.68:i+.17,-1.86,-1.67,1.15,3.2),t(s,i-.03,i+.2,-1.9,-1.64,1.57,1.606)}Uo(o(s),Array.from({length:43},(i,u)=>{const c=Math.cos(Math.PI*(1-u/42)),p=30.845+1.155*c,h=3.12-.63*(1-Math.sqrt(1-c*c));return[[p,h,-2.08],[p,3.15,-2.08],[p,3.15,-1.765],[p,h,-1.765]]})),t(e.soil,27.25,27.94,.875,1.035,.82,.961),t(s,27.19,28,.832,.875,.42,.998);for(const i of[27.19,27.94])t(s,i,i+.06,.875,1.035,.42,.998);for(const[i,u]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])t(s,i,u,.947,1.08,.41,.91),t(s,i,u,.932,1.08,.91,.938);t(s,31.41,31.91,-3.501,-3.48,1.04,1.42),t(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),t(n,31.95,32.02,-1.88,-1.21,2.95,3.006),t(n,31.85,32.09,-1.46,-1.2,2.86,2.95),t(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),t(n,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const i of[31.86,32.056])for(const u of[-1.44,-1.226])t(n,i,i+.02,u,u+.02,2.58,2.89);const f=R1(new ke(.19,.082,.054),"eva-oxide");f.name="oxidised-iron";const d=Tr();d.name="cast-lid";const l=o(d);for(let i=0;i<48;i++){let u=function(h,v){const m=29.99+Math.cos(h)*.192;return[m,$e(m)+v,-.63+Math.sin(h)*.192]};const c=i*Math.PI/24,p=(i+1)*Math.PI/24;for(const h of[1,-1]){const v=h>0?.004:-.01,m=[0,h,0],w=l.vertex([29.99,$e(29.99)+v,-.63],m,0,0),g=x=>l.vertex(u(x,v),m,.192*Math.cos(x),.192*Math.sin(x));l.tri(w,g(h>0?p:c),g(h>0?c:p))}l.quad(u(c,-.01),u(c,.004),u(p,.004),u(p,-.01))}for(const[i,u,c]of[[0,9.79,-1.06],[0,$0,1.06],[e0[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let p=i;p<u;p+=.54){const h=Math.min(u,p+.54);t(s,p,h,c-.06,c+.06,.21,$e(p)+.114),t(s,p,h,c-.049,c+.049,$e(p)+.112,$e(p)+.124)}for(const i of[.45,26.08]){const u=$e(i);for(let c=0;c<57;c++)t(f,i-.055,i+.055,-1+c*.035,-.982+c*.035,u-.004,u+.007);for(const c of[i-.066,i+.055])t(f,c,c+.011,-1,1,u-.008,u+.008)}for(const[i,u,c]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const p=$e(i)+(i<4?.075:.007);t(f,i-c/2,i+c/2,u-c*.42,u+c*.42,p-.03,p),t(f,i-c*.46,i+c*.46,u-c*.38,u+c*.38,p,p+.004);for(let h=-5;h<=5;h++){const v=i+h*c*.075;t(f,v-.004,v+.004,u-c*.34,u+c*.34,p+.004,p+.006)}}for(const[i,u]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const c=$e(i),p=i===1.8?2.83:.61;if(t(e.ironGreen,i-.065,i+.065,u-.065,u+.065,c,c+p),t(e.lanternPane,i-.11,i+.11,u-.11,u+.11,c+p-.16,c+p+.042),t(n,i-.133,i+.133,u-.133,u+.133,c+p+.04,c+p+.086),p>1){for(let h=0;h<9;h++){const v=.18-.017*h;t(n,i-v,i+v,u-v,u+v,c+p+.086+h*.02,c+p+.106+h*.02)}t(e.steel,i-.16,i+.16,u-.02,u+.086,c+2.28,c+2.39)}}}const hs=()=>Fe({key:"eva-pressed-clay",surface:ca+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${ve(je.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${ve(je.face.porch)};
  bool tread=face==${ve(je.face.tread)};
  float approach=smoothstep(${ve(je.blendStart)},${ve(je.end)},uv.x);
  float pitch=(porch||tread)?${ve(je.porch.pitch)}:${ve(je.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${ve(je.porch.halfJoint)}:mix(${ve(je.clay.halfJoint)},${ve(je.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${ve(je.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),ds=()=>Fe({key:"eva-lime",surface:`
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
}`}),ps=()=>Fe({key:"eva-earth",surface:`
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
}`});function Zr(e,o=1,t=!0){const s=new zt;s.name="W2",s.position.set(rt.ox,0,rt.oz),s.rotation.y=Math.atan2(-rt.az,rt.ax);const n=hs(),r=ds(),a=ps(),f=new Map;function d(z){return f.has(z)||f.set(z,new Ge),f.get(z)}function l(z,b,D,T,W,B,O){d(z).box(b,B,T,D,O,W)}function i(z,b,D,T,W,B=0,O=!1){const ae=[b,...J0.filter(ie=>ie>b&&ie<D),D];function re(ie,ue){return[ie,$e(ie)+B,ue+(O?Mt(ie):0)]}for(let ie=1;ie<ae.length;ie++){const ue=ae[ie-1],A=ae[ie];d(z).quadUV(re(ue,T),re(ue,W),re(A,W),re(A,T),[ue,T],[ue,W],[A,W],[A,T])}}let u=0;for(const z of je.drains)i(n,u,z-je.drainHalfWidth,-1,1),i(e.ironBlack,z-je.drainHalfWidth,z+je.drainHalfWidth,-1,1),u=z+je.drainHalfWidth;i(n,u,ot,-1,1,0,!0);const c=z=>{const[b,D]=We(rt,...ce(kt,je.ramp.end,-z));return[b,.5,D]};d(n).quadUV([ot,$e(ot),Mt(ot)-1],[ot,$e(ot),Mt(ot)+1],c(1.05),c(-1.05),[ot,-1],[ot,1],[ot+je.gate-je.ramp.end,1.05],[ot+je.gate-je.ramp.end,-1.05]),i(e.lawn,0,9.9,-6,-1,.07);for(const[z,b,D]of[[0,$0,3.6],[e0[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])i(a,z,b,1,D,.06);for(const[z,b,D]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){i(n,z,b,1,D);for(const T of[z-.11,b])l(r,T,T+.11,1.1,D,.25,$e(T)+.115)}i(n,20.78,23.61,-1.5,-1),i(n,11.45,16.3,-1.82,-1),i(n,9.9,11.45,-5.15,-1),l(r,9.79,9.9,-6,-1,.26,$e(9.9)+.12),i(a,9.9,11.45,-6,-5.15,.06),l(r,9.9,11.45,-5.25,-5.15,.26,.918),i(n,24.24,29.5,1,1.24),l(r,24.32,28.55,1.21,3.24,.3,.67);function p(z,b,D,T,W=2){l(r,z,b,D,T,0,$e((z+b)/2)+W)}p(2.9,3.12,3.6,10.1);for(const z of[6.5,10.84,15.19])p(z,z+.19,3.71,10.4,1.86);p(2.9,6.025,3.49,3.71),p(6.975,15.19,3.49,3.71),p(15.19,15.41,3.6,4.72),p(15.19,18.9,4.51,4.73),p(20.5,24.25,4.51,4.73),l(e.timber,6.025,6.975,3.58,3.67,.73,2.69),l(e.timber,18.9,20.5,4.54,4.65,.6,2.68),p(11.66,11.86,-6.35,-1.801,5.7),p(11.45,11.69,-6.2,-5.075),p(11.45,11.69,-4.125,-1.78),l(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),p(11.69,11.92,-3.52,-1.8,5.68),p(12.94,16.3,-3.52,-1.8,5.68),l(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),l(r,11.92,12.94,-3.52,-1.8,2.91,6.45),l(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),p(16.3,20.78,-3.51,-1.5,5.65),p(23.61,29.54,-3.51,-1.49,5.72),l(r,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[z,b]of[[16.3,20.78],[23.61,29.54]]){l(e.painted,z,b,-1.5,-1,0,$e(z)+.29);const T=$e(z)+.29;l(a,z+.066,b-.066,-1.5+.01,-1.078,T,T+.022),l(r,z,b,-1.078,-.992,T,T+.067);for(const W of[z,b-.066])l(r,W,W+.066,-1.5,-1.078,T,T+.067)}p(29.54,29.68,-3.51,-1.8,5.77),p(32,34.2,-3.51,-2.27,5.77),l(r,29.68,32,-3.51,-1.8,3.13,6.31);function h(z,b,D,T,W,B,O=je.face.tread){const ae=d(e.terracotta),re=[[z,B,D],[z,B,T],[b,B,T],[b,B,D]],ie=re.map(([A,,G])=>[A,W,G]);ae.quad(ie[3],ie[2],ie[1],ie[0]);for(let A=0;A<4;A++){const G=(A+1)%4;ae.quad(ie[A],ie[G],re[G],re[A])}const ue=d(n);ue.seed=O,ue.quadUV([z,B,D],[z,B,T],[b,B,T],[b,B,D],[z,D],[z,T],[b,T],[b,D]),ue.seed=je.face.lane}h(29.68,32,-3.51,-1.8,.3,.82,je.face.porch),l(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),l(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),h(29.68,30.82,-1.57,-1.235,.68,.696),h(29.68,30.82,-1.8,-1.56,.804,.82);const v=(z,b)=>[z,$e(z)+b,Mt(z)-1],m=(z,b)=>[[30.82,b,-1.8],v(30.82,z),v(32,z),[32,b,-1.8]];Tt(d(e.painted),m(0,.805),0,.32);const w=Er();w.name="porch-mat",Tt(d(w),m(.015,.82),.015);for(const[z,b,D]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const T=(B,O)=>[B,$e(B),O],W=B=>Mt(B)-1;d(n).quadUV(T(z,D),T(z,W(z)),T(b,W(b)),T(b,D),[z,D-Mt(z)],[z,-1],[b,-1],[b,D-Mt(b)])}function g(z,b,D,T,W,B){const O=(ae,re)=>[ae,$e(ae)+W,re];Tt(d(B),[O(z,T),O(z,Mt(z)-1-D),O(b,Mt(b)-1-D),O(b,T)],0,.25)}const x=34.18,S=(z,b)=>[z,$e(z)+.19,b];g(32.08,x-.08,0,-2.27,.17,r),Tt(d(a),[S(32.08,-2.27),S(32.08,Mt(32.08)-1.081),S(x-.08,Mt(x-.08)-1.081),S(x-.08,-2.27)],.02);for(const z of[32,x-.08])g(z,z+.08,0,-2.27,.24,r);const k=(z,b)=>[z,$e(z)+.24,Mt(z)-1-b];Tt(d(r),[k(32.08,.081),k(32.08,0),k(x-.08,0),k(x-.08,.081)],.07),g(x,ot,0,-1.96,.17,r),p(34.18,ot,-2.32,-1.91,2.27);const P=ot-32.94;d(r).obox(32.94+P/2,.85,.985,-.1724,P*1.024,1,0,2.78),i(n,29.5,ot,1,1.5,0,!0),p(24.24,25.01,1.04,1.23,2.08),p(26.02,28.65,1.04,1.23,2.08),p(24.24,24.44,1.23,3.43,2.08),p(24.24,28.65,3.14,3.43,5.68),l(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),Uo(d(e.painted),Array.from({length:31},(z,b)=>{const D=24.82+b*.047,T=2.91-.31*(D-25.5)**2;return[[D,2.66,.98],[D,T,.98],[D,T,1.32],[D,2.66,1.32]]}));for(const z of[24.9,26.02])l(r,z,z+.11,.986,1.31,.32,2.69);for(const[z,b]of[[24.24,24.9],[26.13,28.42]])l(r,z,b,1.006,1.262,2.61,2.716);l(r,24.207,24.47,1.262,3.19,2.61,2.716),p(29.84,32.04,.99,3.43,5.68),l(r,28.65,29.84,1.04,3.42,3.01,6.26),l(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),l(e.painted,28.65,29.84,.93,1.96,.45,.71),l(e.painted,28.65,29.84,1.22,1.96,.71,.87),l(r,28.42,28.65,1.04,3.43,.42,6.26),l(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),l(r,32.04,32.94,.46,3.42,2.7,6.26),l(e.terracotta,32.04,32.94,.43,.66,.4,.57),l(r,31.91,32.04,.46,1.02,.31,6.26),l(r,32.94,33.05,.44,1.03,.31,6.26),h(28.65,29.84,.918,1.23,.71,.725),h(28.65,29.84,1.216,1.96,.87,.885),Kr(e,d,l),t&&ls(d,e,o);for(const[z,b]of f){const D=new Le(b.build(),z);D.name=z===n?"W2-clay":z===r?"W2-lime":z===a?"W2-earth":"W2-"+(Object.keys(e).find(T=>e[T]===z)??(z.name||"leaves")),D.castShadow=D.receiveShadow=!0,s.add(D)}return s}function Jr(e,o){const t=new zt;t.name="W2-planting",t.position.set(rt.ox,0,rt.oz),t.rotation.y=Math.atan2(-rt.az,rt.ax);const s=new Map;ls(a=>(s.has(a)||s.set(a,new Ge),s.get(a)),e,o);const n=new Set(Object.values(e)),r=Array.from(s,([a,f])=>{const d=new Le(f.build(),a);return d.name="W2-"+(Object.keys(e).find(l=>e[l]===a)??"leaves"),d.castShadow=d.receiveShadow=!0,t.add(d),d});return s.clear(),t.userData.dispose=()=>{t.removeFromParent();for(const a of r)a.geometry.dispose(),n.has(a.material)||a.material.dispose()},t}function f1(e,o,t,s,n,r=n*.86){const[a,f]=ce(o,t,s);return{id:e,x:a,z:f,angle:Math.atan2(o.az,o.ax),along:n,across:r}}const{along:ko,across:zo}=yt.pebbleMat,vs={id:"B0",lanes:Gt,rectangles:ut,mats:[f1("walkway",He,(ko[0]+ko[1])/2,(zo[0]+zo[1])/2,(ko[1]-ko[0])/2,(zo[1]-zo[0])/2),f1("inner",Ke,4.85,0,.76),f1("miguel",et,4.9,0,.8)]};function h1(e){return{value:new dt(e.ox,e.oz,e.ax,e.az)}}function Qr(e){const o=Xa(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:h1(kt),uSouth:h1(Dt),uGateway:h1(at),uDeck:{value:new dt(Te.x0,Te.x1,Te.z0,Te.z1)}}}function b0(e,o){const t=e.map(n=>n[0]),s=e.map(n=>n[1]);return{x0:Math.min(...t)-o,x1:Math.max(...t)+o,z0:Math.min(...s)-o,z1:Math.max(...s)+o}}function ms(e){return b0(e.flatMap(({x0:o,x1:t,z0:s,z1:n})=>[[o,s],[t,n]]),0)}const n0={cervantes:B1(0),west:pt(2,0),eva:Bt(0),east:Bt(ot),south:Jt(0,0),alberto:pt(I0,0)},k0=[{id:"B0",bounds:Q0,joins:["cervantes","east","south","alberto"],surface:vs},{id:"E1",bounds:b0([n0.alberto,pt(Xo,0)],6),joins:["alberto"]},{id:"W1",bounds:b0([n0.west,n0.cervantes,pt(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:b0([S0(-2,-2),S0(-2,10.5),S0(53,-2),S0(53,10.5),n0.west,n0.eva],3),joins:["west","eva"]},{id:"W2",bounds:b0([n0.eva,n0.east],4),joins:["eva","east"]},{id:"MP2",bounds:b0(N0.flatMap(({a:e,b:o,l:t,r:s,t:n,s:r})=>[Jt(e,t),Jt(e,n),Jt(o,s),Jt(o,r)]),4),joins:["south"]}],to=ms(k0.map(e=>e.bounds)),ei={x0:-245,x1:-75,z0:-35,z1:135},gs=ms([ei,Pa,b0([[to.x0,to.z0],[to.x1,to.z1]],12)]),ti=k0.flatMap(e=>e.surface?[e.surface]:[]);function oi(e,o,t){const s=[{id:"W1",build:()=>hr(o,t)},{id:"W2",build:()=>Jr(o,t)}],n=new Set(k0.map(a=>a.id));if(n.size!==k0.length)throw Error("Duplicate section ID");for(const[a,[f,d]]of Object.entries(n0)){const l=k0.filter(i=>i.joins.includes(a));if(l.length!==2||l.some(({bounds:i})=>f<i.x0||f>i.x1||d<i.z0||d>i.z1))throw Error("Unpaired or uncovered join "+a)}const r=s.map(({id:a,build:f})=>{if(!n.delete(a))throw Error("Unknown or duplicate garden "+a);const d=k0.find(c=>c.id===a).bounds;let l;function i(){l==null||l.userData.dispose(),l=void 0}function u(c,p,h){const v=Math.hypot(Math.max(0,d.x0-c,c-d.x1),Math.max(0,d.z0-p,p-d.z1));if(!l&&v<=26)l=f(),e.add(l),l.updateWorldMatrix(!0,!0);else if(l&&v>(h?26:32))i();else return!1;return!0}return{update:u,release:i}});return{update(a,f,d=!1){let l=!1;for(const i of r)i.update(a,f,d)&&(l=!0);return l},dispose(){for(const a of r)a.release()}}}function ni(){const e=Q1.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
float getShadowOrig(`;Q1.shadowmap_pars_fragment=e.replace("float getShadow(",o)}function si(e,o,t,s){const n=s??to,r=s??gs,a=new Y((n.x0+n.x1)/2,2,(n.z0+n.z1)/2);e.target.position.copy(a),e.target.updateMatrixWorld();const f=a.clone().addScaledVector(o,200);e.position.copy(f),e.updateMatrixWorld();const d=e.shadow.camera;d.position.copy(f),d.lookAt(a),d.updateMatrixWorld(!0);const l=d.matrixWorldInverse.copy(d.matrixWorld).invert(),i=s?[s]:k0.map(D=>D.bounds);let u=1/0,c=-1/0,p=1/0,h=-1/0;const v=new Y;for(const D of i)for(const T of[D.x0-3,D.x1+3])for(const W of[D.z0-3,D.z1+3])for(const B of[s?-4:-.5,8])v.set(T,B,W).applyMatrix4(l),u=Math.min(u,v.x),c=Math.max(c,v.x),p=Math.min(p,v.y),h=Math.max(h,v.y);let m=1/0,w=-1/0;for(const D of[r.x0,r.x1])for(const T of[r.z0,r.z1])for(const W of[s?-4:-1,14])v.set(D,W,T).applyMatrix4(l),m=Math.min(m,-v.z),w=Math.max(w,-v.z);d.left=u,d.right=c,d.bottom=p,d.top=h,d.near=Math.max(.5,m-5),d.far=w+5,d.updateProjectionMatrix();const g=c-u,x=h-p,S=t/Math.max(g,x),k=Math.min(t,Math.max(256,Math.ceil(g*S/64)*64)),P=Math.min(t,Math.max(256,Math.ceil(x*S/64)*64));e.shadow.mapSize.set(k,P),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const z=d.far-d.near,b=Math.max(g,x)/t;return e.shadow.bias=-.05/z,e.shadow.normalBias=b*2.6,e.shadow.radius=1,ze.uPcss.value.set(z,b,2*Math.tan(.265*Math.PI/180),14),{range:z,texelM:b}}const Sn="villacana-pilot-settings-v2";class kn{constructor(o={}){ee(this,"value");ee(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem(Sn)??"{}")}catch{}this.value={...ln,...t,...o},this.value.quality in M0||(this.value.quality=ln.quality)}set(o,t){if(this.value[o]!==t){this.value[o]=t;try{localStorage.setItem(Sn,JSON.stringify(this.value))}catch{}for(const s of this.listeners)s(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function ai(){const{scene:e}=await new Ds().loadAsync(Bs("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(c0.x,c0.soil-.012,c0.z),e.rotation.y=c0.turn*Math.PI/180,e.traverse(o=>{var n;if(!(o instanceof Le))return;const t=o.material,s=t.name==="banana-leaf";o.material=Fe({key:t.name,params:{side:Ht,map:t.map,alphaTest:t.alphaTest},translucency:s,alphaTest:t.alphaTest,uniforms:{uAtlas:{value:t.map},uGlow:{value:t.emissiveMap??t.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(n=t.normalMap)==null||n.dispose(),o.material.addEventListener("dispose",()=>{var r;return(r=t.emissiveMap)==null?void 0:r.dispose()}),t.dispose()}),e}function ri(e,o){const t=Ye(2446),s=o(e.bark),n=o(Fe({key:"e1-garden",params:{side:Ht},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),r=O1(t,.65,(c,p,h,v,m)=>Oe(s,c,p,h,v,m),(c,p,h,v,m,w,g)=>{const x=new Y(-Math.sin(p),0,Math.cos(p)).multiplyScalar(v*.5),S=c.clone().add(new Y(Math.cos(p)*h,m-w,Math.sin(p)*h)),k=c.clone().lerp(S,.48);k.y+=w*.26,n.seed=g,n.quad(ct(c),ct(k.clone().add(x)),ct(S),ct(k.sub(x)))}),{pollardedTree:a,floweringShrub:f,lantern:d}=tn.furtherNorthLawn,l=ye(a.s,a.o,Ie+1.78);Oe(s,ye(a.s,a.o,Ie),l,.21,.16,9);for(let c=0;c<7;c++){const p=ye(a.s+.48*Math.cos(c*2.4),a.o+.46*Math.sin(c*2.4),Ie+2.25+t()*.44);Oe(s,l,p,.11,.064,8),r.shrub(p,c,.42,.21)}r.shrub(ye(f.s,f.o,Ie),f.s,f.height,f.radius,1.2);for(const c of[-1,1])r.climber(ye(104.2+c*.83,-4.35,Ie),ye(104.2+c*.76,-4.38,1.43),ye(104.2+c*1.63,-4.39,1.83),1.25);const i=o(e.ironGreen);Oe(i,ye(d.s,d.o,Ie),ye(d.s,d.o,d.height+Ie),.048,.033,10),Oe(i,ye(d.s,d.o,d.height+Ie),ye(d.s,d.o,d.height+Ie+.08),.09,.2,8),Oe(o(e.ceramicWhite),ye(d.s,d.o,d.height+Ie+.08),ye(d.s,d.o,d.height+Ie+.35),.15,.21,8),Oe(i,ye(d.s,d.o,d.height+Ie+.35),ye(d.s,d.o,d.height+Ie+.55),.26,.017,8);const u=o(e.timberGreen);for(const c of tn.candelabraCacti.items){const p=ye(c.s,c.o,.88);Oe(s,ye(c.s,c.o,-.36),p,c.trunkRadius,c.trunkRadius*.68,9);for(let h=0;h<22;h++){const v=h*2.4,m=(.12+.32*t())*c.spread,w=c.s+Math.cos(v)*m,g=c.o+Math.sin(v)*m*.68,x=ye(w,g,1.5+t()*.61),S=ye(w,g,c.height-.9*t());Oe(u,p,x,.105,.086,6),Oe(u,x,S,.091,.045,6);const k=ye(w+.19*Math.cos(v),g+.19*Math.sin(v),x.y+.35);Oe(u,x,k,.071,.056,6),Oe(u,k,ye(w+.19*Math.cos(v),g+.19*Math.sin(v),S.y-.26),.055,.027,6)}}return r}const ii=()=>Fe({key:"e1-clay",surface:On+`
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
}`});function ci(e,o){const t=new zt;t.name="E1";const s=new Map;function n(h){return s.has(h)||s.set(h,new Ge),s.get(h)}function r(h,v,m){const[w,g]=pt(h,v);return[w,m,g]}function a(h,v,m,w,g,x,S,k=S){Tt(n(h),[r(v,w,S),r(v,g,S),r(m,g,k),r(m,w,k)],0,x)}const f=n(o),d=[[I0,0],[I0+.5,-.012],[90.8,-.012],[93.1,Ie-.014],[128,Ie-.014],[130,0]];for(let h=1;h<d.length;h++){const[v,m]=d[h-1],[w,g]=d[h];f.quad(r(v,-6,0),r(v,-5,m),r(w,-5,g),r(w,-6,0)),f.quad(r(v,-5,m),r(v,2,m),r(w,2,g),r(w,-5,g)),f.quad(r(v,2,m),r(v,3,0),r(w,3,0),r(w,2,g))}a(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const l=ii();a(l,I0,K0,-.95,.95,-.4,0),a(l,K0,ao,Z0,.95,-.4,0,Ie);for(const[h,v]of[K0,x0[1],x0[0]].entries()){const m=[x0[1],x0[0],ao][h],w=R0((v+m)/2,-.4);a(e.stucco,v,m,-.95,Z0,-.4,w-.032);const g=h===2?m:m-.085;a(l,v,g,-.95,Z0,w-.032,w),g<m&&a(e.junctionStone,g,m,-.95,Z0,w-.032,w)}a(l,ao,96.6,-.95,.95,-.4,Ie),a(l,94.6,96.6,-2,-.95,-.4,Ie),a(l,96.6,128,-.95,.95,-.4,Ie),a(e.lawn,96.6,110.75,-4.8,-.95,-.4,Ie);const i=t1.gardenWall;a(e.stucco,...E0(i.s),-4.76,-4.54,-.4,Ie+i.heightStart,Ie+i.heightEnd),a(e.stucco,...E0(i.s),-4.23,-4.07,-.4,Ie+.15,Ie+.38),a(e.stucco,I0,78.2,1.25,1.45,-.4,1.85),a(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+R0(93,.6));for(const h of[83.5,90]){a(e.timberDark,h-.47,h+.47,1.2,1.26,0,1.89);for(let v=0;v<8;v++)a(e.timber,h-.45+v*.114,h-.344+v*.114,1.18,1.21,.02,1.86)}for(let h=0;h<24;h++){const v=i.door.s-.575+h*.048,m=w=>Math.sqrt(Math.max(0,w*w-(v+.024-i.door.s)**2));a(e.painted,v,v+.048,-4.55,-4.46,Ie,Ie+1.58+m(.58)),Math.abs(v+.024-i.door.s)<.46&&a(e.timberDark,v,v+.047,-4.47,-4.44,Ie,Ie+1.49+m(.46))}const u=ri(e,n);for(const h of Fn.planters){const[v,m]=h.s;if(v<71||m>Xo)continue;const[w,g]=[...h.o].sort((k,P)=>k-P),x=k=>Math.max(R0(k,w),R0(k,g),R0(k,.5))+h.height,S=[v,K0,...x0.slice().reverse(),m].filter(k=>k>=v&&k<=m);for(let k=1;k<S.length;k++){const P=S[k-1],z=S[k];a(e.painted,P,z,w,g,-.4,x(P),x(z));const b=Math.min(.055,(g-w)*.2);a(e.soil,P+.025,z-.025,w+b,g-b,-.38,x(P)+.006,x(z)+.006);const D=h.height>.3||h.id==="cervantes-alberto-corner-bed";D&&h.coping!=="brick"&&a(e.foliageCore,P+.008,z-.008,w+.074,g-.074,Math.min(x(P),x(z)),x(P)+.89,x(z)+.89);const T=Math.ceil((z-P)/.5);for(let W=0;W<T;W++){const B=(W+.5)/T,O=P+(z-P)*B,ae=ye(O,(w+g)/2,x(P)*(1-B)+x(z)*B);u.shrub(ae,O,h.coping==="brick"?.36:D?1.16:.44,Math.min(.315,(g-w)*.4),D?0:1.25)}}h.coping==="brick"&&a(e.terracotta,v,m,w-.015,w+.135,x(v),x(v)+.038)}const c=t1.seatPillar;a(e.stucco,...E0(c.s),-1.8,-.95,-.4,Ie+c.seatHeight),a(e.stucco,...E0(c.s),-1.8,-1.37,Ie+c.seatHeight,Ie+c.pillarHeight),a(e.stucco,118.56,119.29,-1.8,-1.37,Ie+c.pillarHeight,Ie+c.crestHeight),a(e.painted,119.4,119.426,-1.753,-1.412,Ie+.54,Ie+1.28),a(e.coping,119.426,119.431,-1.723,-1.442,Ie+.57,Ie+1.25),a(e.ceramicBlue,118.82,119.03,-1.37,-1.346,Ie+1.15,Ie+1.36);const p=t1.brickSteps;for(let h=0;h<p.risers;h++){const v=-.95-h*.28,m=Ie+p.totalRise*(h+1)/p.risers;a(e.painted,...E0(p.s),v-.28,v,-.4,m-.036);for(let w=0;w<6;w++){const g=p.s[0]+w*.126;a(e.terracotta,g,g+.124,v-.28,v+.015,m-.036,m)}}a(e.terracotta,...E0(p.s),-2.18,-1.79,-.4,Ie+p.totalRise);for(const[h,v]of s){const m=new Le(v.build(),h);m.receiveShadow=!0,m.castShadow=h!==o,m.name="E1-"+h.name,t.add(m)}return t}function E0(e){return[e[0],e[1]]}function li({x0:e,x1:o,z0:t,z1:s}){const n=new j0([[e,-s],[e,-t],[o,-t],[o,-s]].map(([r,a])=>new st(r,a)));return n.holes.push(new $s([[71.7,-6],[130,-6],[130,3],[71.7,3]].map(([r,a])=>{const[f,d]=pt(r,a);return new st(f,-d)}))),new Hs(n).rotateX(-Math.PI/2)}function ui(e){const o=new zt;o.name="D2";const t=Fe({key:"dali-asphalt",surface:`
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
}`}),s=new Map;function n(g){return s.has(g)||s.set(g,new Ge),s.get(g)}function r(g,x,S=i0(g)){const[k,P]=S0(g,x);return[k,S,P]}const a=[[-70,2],[-2,2],[...r0(...pt(2,-1.03))],[...r0(...pt(2,1.03))],[2,6.49],[44,6.49],[...r0(...Bt(0,-1))],[...r0(...Bt(0,1))],[...r0(...Bt(0,3.6))],[51,2],[105,2]];for(let g=1;g<a.length;g++){const[x,S]=a[g-1],[k,P]=a[g];n(t).quadUV(r(x,-2.4),r(k,-2.4),r(k,P),r(x,S),[x,-2.4],[k,-2.4],[k,P],[x,S]),n(e.stucco).quad(r(x,S),r(k,P),r(k,P,0),r(x,S,0))}function f(g,x,S,k,P,z,b){const[D,T]=S0((x+S)/2,(k+P)/2);n(g).obox(D,T,Fo.ax,Fo.az,S-x,P-k,z,b)}for(let g=-70;g<105;g++){const x=i0(g);f(e.painted,g,g+1,-2.46,-2.19,0,x+.12),f(e.stucco,g,g+1,-2.65,-2.4,x+.1,x+.42),f(e.foliageCore,g,g+1,-3.8,-2.36+.035*Math.sin(g*2),x+.4,x+1.96+.05*Math.sin(g))}const d=Ye(2269),l=new Un(new U1(1,1),e.foliageCore,352),i=new Os;for(let g=0;g<16;g++){const x=-64+g*11+d()*3,S=6+d()*5;f(e.bark,x-.17,x+.17,-5.78,-5.44,0,S);for(let k=0;k<22;k++){const P=k*2.4,[z,b]=S0(x+Math.min(2.4,k*.23)*Math.sin(P),-5.6+Math.min(2.4,k*.23)*Math.cos(P));i.position.set(z,S-1.6+d()*3.6,b),i.scale.set(1.1+d(),1.35+d()*1.7,1.1+d()),i.rotation.set(.22*d(),P,.33*d()),i.updateMatrix(),l.setMatrixAt(g*22+k,i.matrix)}}l.name="D2-west-screen",l.castShadow=l.receiveShadow=!0,o.add(l);for(const[g,x]of[[-160,-24],[50,180]])n(e.lawn).quad(r(g,-35,-.12),r(x,-35,-.12),r(x,48,-.12),r(g,48,-.12));for(const[g,x]of[[-70,-2],[51,105]])n(e.lawn).quad(r(g,2),r(x,2),r(x,6.5),r(g,6.5));for(const g of[-69,103])f(e.lawn,g-1,g+1,2,14,0,.78),f(e.foliageCore,g-1,g+1,2,14,.79,2.55);for(let g=2;g<44;g++){const x=i0(g);if(f(e.painted,g,g+1,6.46,6.58,0,x+.1),g>=3&&g<40){const S=k=>i0(k)-.23*uo((35.5-k)/16,0,1);Tt(n(e.lawn),[r(g,6.58,x+.04),r(g+1,6.58,i0(g+1)+.04),r(g+1,9.1,S(g+1)),r(g,9.1,S(g))],0,0)}}for(const[g,x]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[S]=r0(g,x),k=6.78,P=i0(S);f(e.stucco,S-.14,S+.14,k-.14,k+.14,P-.04,P+.052);const z=(b,D,T,W)=>f(b,S-D,S+D,k-D,k+D,P+T,P+W);z(e.ironBlack,.1,0,.29),z(e.ironBlack,.049,.27,2.65),z(e.ironBlack,.17,2.65,2.72),z(e.lanternPane,.135,2.72,3.09);for(const b of[-.14,.14])for(const D of[-.14,.14])f(e.ironBlack,S+b-.013,S+b+.013,k+D-.013,k+D+.013,P+2.72,P+3.09);z(e.ironBlack,.2,3.09,3.15),z(e.ironBlack,.13,3.15,3.2)}for(const g of[-1,1]){const x=(D,T,W)=>{const[B,O]=pt(D,T*g);return[B,W,O]},S=g<0?-2:2,k=x(2,1.08,.87),P=x(6.4,1.1,.94),z=r(S,6.49,.89),b=r(S,2,.87);if(g>0){const D=x(6.4,2.22,.938);Tt(n(e.lawn),[k,z,D,P],0,0)}else Tt(n(e.lawn),[b,k,P,z],0,0)}const[u,c]=e0,p=n(hs());function h(g,x,S=Jn(g,x)){const[k,P]=Bt(g,x);return[k,S,P]}const v=n(e.painted),m=n(ps()),w=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let g=1;g<w.length;g++){const x=w[g-1],S=w[g],k=jo(x),P=jo(S);if(p.quadUV(h(k,x),h(P,S),h(c,S),h(c,x),[k,x],[P,S],[c,S],[c,x]),S<=3.6){const z=(b,D)=>h(b,D,.88-.001*b);m.quad(z($0,x),z($0,S),z(P,S),g===1?z(P,S):z(k,x))}for(const[z,b]of[[k-.1,P-.1],[c,c]]){const D=(T,W)=>h(T,W,.93);v.quad(D(z,x),D(b,S),D(b+.1,S),D(z+.1,x)),v.quad(h(z,x,0),h(b,S,0),D(b,S),D(z,x)),v.quad(D(z+.1,x),D(b+.1,S),h(b+.1,S,0),h(z+.1,x,0)),g===1&&v.quad(h(z,x,0),D(z,x),D(z+.1,x),h(z+.1,x,0)),g===w.length-1&&v.quad(D(b,S),h(b,S,0),h(b+.1,S,0),D(b+.1,S))}}Tt(n(e.lawn),[h(0,5.3,.41),h(0,10,.41),h(2.9,10,.41),h(2.9,5.3,.41)],0,0),Tt(n(e.lawn),[h(0,3.6,.83),h(0,5.3,.83),h(u-.1,5.3,.83),h(u-.1,3.6,.83)],0,0),n(e.stucco).quad(h(u,5.3),h(u,5.3,0),h(c,5.3,0),h(c,5.3)),m.quad(h(0,3.6,.88),h(0,3.6,0),h(u-.1,3.6,0),h(u-.1,3.6,.88)),m.quad(h(0,1,0),h(0,3.6,0),h(0,3.6,.88),h(0,1,.88));for(const[g,x]of s){const S=new Le(x.build(),g);S.name="D2-"+g.name,S.receiveShadow=!0,S.castShadow=g!==t&&x!==p,o.add(S)}return o}function fi(e,o,t,s){const n=e.outline,r=n.length;function a(g,x){return n.map(([S,k],P)=>{const z=n[(P+r-1)%r],b=n[(P+1)%r],[D,T]=Jt(S-g*Math.sign(b[1]-z[1]),k+g*Math.sign(b[0]-z[0]));return[D,x,T]})}const f=e.height,d=e.wall,l=f-.052,i=a(.012,0),u=a(.012,f-.04),c=a(0,f-.04),p=a(0,f),h=a(d,f),v=a(d,l);function m(g,x,S){for(let k=0;k<r;k++){const P=(k+1)%r;g.quad(x[k],S[k],S[P],x[P])}}m(o,i,u),m(t,u,c),m(t,c,p),m(t,p,h),m(o,h,v);function w(g,x,S){const k=x.map(P=>g.vertex(P,[0,S,0],P[0],P[2]));for(const[P,z,b]of Ho.triangulateShape(x.map(([D,,T])=>new st(D,T)),[]))g.tri(k[P],k[S>0?b:z],k[S>0?z:b])}return w(s,v,1),w(o,i,-1),l}function hi(e,o,t,s){const{width:n,bottom:r,height:a,projection:f,bars:d,mid:l,frame:i}=e;function u(v,m,w,g,x,S,k){const P=(z,b)=>{const[D,T]=ce(i,l+z,-b);return[D,k,T]};Tt(v,[P(m,x),P(m,g),P(w,g),P(w,x)],k-S)}const c=n/2,p=f,h=r+a;u(s,-c-.07,c+.07,0,p+.035,r-.055,r),u(o,-c,c,0,.038,r,h);for(const v of[-c,0,c])u(o,v-.025,v+.025,.038,.073,r,h);for(let v=r+.045;v<h-.05;v+=.088)for(const m of[-1,1]){const w=m*c/2;u(o,w-c/2+.028,w+c/2-.028,.038,.06,v,v+.078)}for(let v=0;v<d;v++){const m=-c+v*n/(d-1);u(t,m-.012,m+.012,p-.012,p+.012,r,h)}for(const v of[-1,1]){const m=v*c;u(t,m-.012,m+.012,p/2-.012,p/2+.012,r,h);for(const w of[r+.04,r+.48,h-.1])u(t,m-.016,m+.016,.065,p-.012,w,w+.03)}for(const v of[r+.04,r+.48,h-.1])u(t,-c-.025,c+.025,p+.012,p+.04,v,v+.03)}function di(e,o){const t=new zt;t.name="MP2";const s=new Map;function n(i){return s.has(i)||s.set(i,new Ge),s.get(i)}const r=new Ge,a=n("bark");function f(i,u,c,p,h,v,m){const w=new Y(Math.cos(u),0,Math.sin(u)),g=new Y(-w.z,0,w.x);r.seed=m;const x=(S,k)=>ct(i.clone().addScaledVector(w,c*S).addScaledVector(g,p*k).add(new Y(0,h*S-v*S*S-.26*p*Math.abs(k),0)));for(const S of[-1,1])r.quad(x(0,0),x(.48,0),x(.48,S),x(0,S*.03)),r.quad(x(.48,0),x(1,0),x(1,S*.035),x(.48,S))}for(const i of wa){const u=fi(i,n("stucco"),n("coping"),n("soilMound")),c=i.planting;for(let p=0,h=c.along[0];h<=c.along[1]+1e-6;h+=c.spacing,p++){const v=Ye(v0(i.id+"-"+p)),[m,w]=Jt(h,c.across),g=new Y(m,u-.009,w);if(c.kind==="mixed"&&p%2)for(let x=0;x<30;x++)f(g,x*2.4,.09+.16*v(),.012+.015*v(),.34+.37*v(),.075+.22*v(),.35+.35*v());else{const x=O1(v,o,(k,P,z,b,D)=>Oe(a,k,P,z,b,D),f),S=c.scale*(i.id==="south-lane-right-far-bed"&&p===0?.42:.68);x.shrub(g,v()*6.28,c.scale*c.heightScale*(.93+.16*v()),S)}}}for(const i of Kn)hi(i,n("timberDark"),n("ironBlack"),n("terracotta"));const d=Fe({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});d.side=Ht;function l(i,u,c){const p=new Le(u.build(),c);p.name="MP2-"+i,p.castShadow=p.receiveShadow=!0,t.add(p)}l("leaves",r,d);for(const[i,u]of s)l(i,u,e[i]);return t.userData.dispose=()=>{t.removeFromParent();for(const i of t.children)i instanceof Le&&i.geometry.dispose();d.dispose()},t}const q1=.026,ws=46,u0=ws*q1/2;function pi(e,o){const t=document.createElement("canvas");t.width=1536,t.height=192;const s=t.getContext("2d");s.fillStyle="#151814",s.fillRect(0,0,1536,192),s.fillStyle="#fff4db",s.textAlign="center",s.font="156px serif";const n=new V1(t);n.colorSpace=Vn;const r=Vo(n,new ke(.95,.94,.89),"W1-letters"),a=[],f=[],d=[];let l=13.21,i=0;for(const p of"CALLE DE MIGUEL"){if(p===" "){l-=.09;continue}s.fillText(p,(i+.5)*116,149,88),o("ironBlack",l-.04,l+.04,.97,.991,1.976,2.15);for(const[v,m]of[[0,1],[1,1],[0,0],[1,0]])a.push(...ct(ye(l+(.5-v)*.079,.968,2.063+(m-.5)*.167))),f.push((i+v)*116/1536,m);const h=i*4;d.push(h,h+2,h+1,h+2,h+3,h+1),l-=.085,i++}const u=new Wt;u.setAttribute("position",new Ze(a,3)),u.setAttribute("uv",new Ze(f,2)),u.setAttribute("aSeed",new Ze(new Array(a.length/3).fill(0),1)),u.setIndex(d),u.computeVertexNormals(),r.side=Ht;const c=new Le(u,r);c.name="W1-sign",c.receiveShadow=!0,e.add(c)}function vi(e,o,t,s){const n=t("ironBlack"),r=t("ironGreen");function a(l,i,u,c){const p=c/2;o("lanternPane",l-p*.82,l+p*.82,i-p*.82,i+p*.82,u,u+c*1.32);for(const v of[-1,1])for(const m of[-1,1]){const w=ye(l+v*p*.78,i+m*p*.78,u),g=ye(l+v*p,i+m*p,u+c*1.35);Oe(n,w,g,.01),Oe(n,g,ye(l,i,u+c*1.87),.018)}o("ironBlack",l-p*.86,l+p*.86,i-p*.86,i+p*.86,u-.014,u+.014),o("ironBlack",l-p*1.15,l+p*1.15,i-p*1.15,i+p*1.15,u+c*1.31,u+c*1.36);const h=(v,m,w)=>ct(ye(l+(v===0||v===3?-m:m),i+(v<2?-m:m),u+c*w));for(let v=0;v<4;v++){const m=(v+1)%4;n.quad(h(m,p*1.15,1.36),h(v,p*1.15,1.36),h(v,.018,1.86),h(m,.018,1.86))}Oe(n,ye(l,i,u+c*1.72),ye(l,i,u+c*2.07),.035,.012)}function f(l,i,u,c,p){const h=l-u/2,v=l+u/2;o("painted",h-.055,v+.055,i-.19,i+.08,c-.19,c),o("terracotta",h-.05,v+.05,i-.205,i+.12,c,c+.032),o("painted",h-.07,v+.07,i-.18,i+.08,p,p+.085),o("painted",h-.105,v+.105,i-.21,i+.04,p+.085,p+.14);const m=Math.round(u/.109);for(let w=0;w<=m;w++){const g=h+w*u/m;o("ironGreen",g-.009,g+.009,i-.169,i-.15,c+.03,p)}for(const w of[c+.08,c+.48,c+.56,p-.55,p-.47,p-.04]){o("ironGreen",h-.012,v+.012,i-.178,i-.153,w,w+.021);for(const g of[h,v])o("ironGreen",g-.011,g+.011,i-.16,i+.06,w,w+.021)}}s.forEach(({s:l,face:i,width:u,sill:c,head:p},h)=>{if(h)for(const m of[-1,1]){const w=l+m*u*.25;o("timberBench",w-u*.245,w+u*.245,i+.077,i+.122,c,p);for(const g of[-1,1]){const x=w+g*(u*.25-.032);o("timberDark",x-.029,x+.029,i+.047,i+.079,c,p)}for(let g=c+.09;g<p-.05;g+=.055)o("timberDark",w-u*.25+.061,w+u*.25-.061,i+.064,i+.08,g,g+.043)}if(!h){o("timberBench",l-.405,l+.405,i+.092,i+.122,c,p),o("timber",l-.322,l+.322,i+.07,i+.092,c+.092,p-.1),o("timberBench",l-.295,l+.295,i+.062,i+.07,c+.123,p-.128);for(const w of[-1,1]){const g=l+w*.37;o("timberDark",g-.036,g+.036,i+.035,i+.1,c,p)}for(let w=0;w<48;w++){const g=l-.48+w*.02;o("painted",g,g+.02,i-.064,i+.014,c-.15-.045*Math.sin(Math.PI*(w%12)/12),c)}o("terracotta",l-.5,l+.5,i-.052,i+.119,c-.044,c+.011);for(const w of[-1,1]){const g=l+w*(u/2+.055);o("painted",g-.055,g+.055,i-.047,i+.02,c-.14,p+.043)}const m=[[l-u0,p]];for(let w=0;w<ws;w++){const g=w*q1-u0,x=l+((w+1)*q1-u0),S=2.59+.122*Math.cos(5.1*g);m.push([l+g,S],[x,S]),o("painted",l+g,x,.804,1.32,S-.006,S+.065),o("coping",l+g,x,.846,.99,S-.043,S-.005)}m.push([l+u0,p]),A1(t("stucco"),y0,.985,1.26,m);return}o("stucco",l-u/2,l+u/2,i,i+.047,c,c+.49),o("stucco",l-u/2,l+u/2,i,i+.047,p-.23,p),o("terracotta",l-u/2,l+u/2,i-.02,i+.06,c+.49,c+.515),o("stucco",l-u/2-.035,l+u/2+.035,i-.148,i+.005,0,c-.19),o("painted",l-u/2-.05,l+u/2+.05,i-.175,i-.14,0,.756),f(l,i,u,c,p),o("timberDark",l-.48,l+.48,i-.011,i+.025,4.18,5.54),f(l,i,.96,4.18,5.54);const v=l+.99;o("ironBlack",v-.05,v+.05,i-.045,i+.02,2.42,2.86),Oe(n,ye(v,i,2.56),ye(v,i-.45,2.56),.017);for(let m=0;m<22;m++){const w=g=>ye(v,i-.22+.17*Math.cos(g),2.44+.12*Math.sin(g));Oe(n,w(m*.237),w((m+1)*.237),.008)}for(const m of[.093,.303]){const w=g=>ye(v,i-m+.072*Math.cos(g)*(1-g/10),2.485+.067*Math.sin(g)*(1-g/10));for(let g=0;g<20;g++)Oe(n,w(.3*g),w(.3*(g+1)),.006)}a(v,i-.44,2.565,.225)}),pi(e,o);for(const[l,i,u]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",l,i,u-.032,u,3.52,3.6),o("stucco",l,i,u-.12,1.93,6.23,6.36),o("coping",l,i,u-.19,u-.12,6.29,6.36);const c=Math.ceil((i-l)/.166);for(let p=0;p<c;p++){const h=l+(p+.5)*(i-l)/c;Oe(t("roof"),ye(h,u-.2,6.39),ye(h,1.95,6.54),.083,.071,10)}}Oe(t("painted"),ye(19.63,1.046,.59),ye(19.63,1.046,6.28),.044);for(const l of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,l,l+.029),Oe(r,ye(19.63,1.046,l),ye(19.63,1.046,l+.029),.05,.05,10);for(let l=0;l<30;l++){const i=-1.93+l*.031,u=2.02+.14*Math.sin(l*Math.PI/30);o("stucco",8.84,9.16,i,i+.031,1.97,u),o("painted",8.8,9.2,i,i+.031,u-.01,u+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),Oe(r,ye(9.58,-1.88,1.05),ye(9.58,-1.88,3.58),.057,.034,10),Oe(r,ye(9.58,-1.88,1.05),ye(9.58,-1.88,1.37),.14,.07,10),a(9.58,-1.88,3.57,.29);for(let l=0;l<=30;l++){const i=-.905+l*.0314;o("steel",10.046,10.152,i,i+.006,.577,.581)}for(let l=0;l<3;l++)for(let i=0;i<2;i++)o("ironBlack",10.11+l*.06,10.14+l*.06,-1.26+.11*i,-1.17+.11*i,.578,.581);function d(l,i,u,c,p,h){const v=(g,x)=>ct(ye(g,x,G0(g)+h)),m=[v(i,c),v(i,p),v(u,p),v(u,c)];t(l).quad(m[0],m[1],m[2],m[3]);const w=h<=.005?h+.001:h-.0049;for(let g=0;g<4;g++){const x=m[g],S=m[(g+1)%4];t(l).quad([x[0],x[1]-w,x[2]],[S[0],S[1]-w,S[2]],S,x)}}d("ironBlack",8.51,8.89,-.514,-.124,.003),d("pot",8.52,8.88,-.503,-.137,.005);for(let l=0;l<19;l++)d("terracotta",8.535+.018*l,8.539+.018*l,-.49,-.15,.006);d("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[l,i,u,c]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const p=i-c/2,h=i+c/2,v=l-u/2,m=l+u/2;if(d("ironBlack",v,m,p,h,.003),d(l<15?"coping":"ironGreen",v+.012,m-.012,p+.012,h-.012,.005),l>15){for(let w=p+.025;w<h-.018;w+=.016)d("ironBlack",v+.018,m-.018,w,w+.005,.0065);if(l<29)for(let w=v+.025;w<m-.018;w+=.022)d("ironBlack",w,w+.004,p+.018,h-.018,.0075);for(const w of[-.019,.019])d("ironBlack",l-.01,l+.01,i+w-.015,i+w+.015,.009)}else d("ironBlack",l-.013,l+.013,i-.011,i+.011,.007)}}const zn=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function mi(e,o){const t=new zt;t.name="W1";const s=new Map;function n(h){return s.has(h)||s.set(h,new Ge),s.get(h)}const r=(h,v,m)=>{const[w,g]=h===Yo?B1(v):pt(h,v);return[w,m,g]},a=(h,v,m,w,g,x,S)=>{if(h==="coping"){Tt(n(h),[r(v,w,S),r(v,g,S),r(m,g,S),r(m,w,S)],S-x);return}const[k,P]=pt((v+m)/2,(w+g)/2);x>0&&n(h).quad(r(v,w,x),r(m,w,x),r(m,g,x),r(v,g,x)),n(h).obox(k,P,y0.ax,y0.az,m-v,g-w,x,S)};function f(h,v,m,w=!0){const g=new Le(v.build(),m);g.name=h,g.receiveShadow=!0,g.castShadow=w,t.add(g)}const d=new Ge;for(let h=1;h<W0.length;h++){const[v,m]=W0[h-1],[w,g]=W0[h],x=h===4?1.12:1.03;d.quad(r(v,-x,m),r(v,x,m),r(w,x,g),r(w,-x,g));for(const S of[-1,1]){if(S<0&&v===10.1)continue;const k=x*S,P=[r(v,k,0),r(w,k,0),r(w,k,g),r(v,k,m)];S<0&&P.reverse(),n("stucco").quad(P[0],P[1],P[2],P[3])}}const l=n("stucco");d.quad(r(10.1,-1.5,.57),r(10.1,-1.03,.57),r(11.5,-1.03,.57),r(11.5,-1.5,.57)),l.quad(r(11.5,-1.5,0),r(10.1,-1.5,0),r(10.1,-1.5,.57),r(11.5,-1.5,.57));function i(h,v,m,w){l.quad(r(h,v,0),r(h,m,0),r(h,m,w),r(h,v,w))}i(2,-1.03,1.03,.85),i(11.5,-1.12,-1.5,.57),i(11.5,1.03,1.12,.57),f("W1-paving",d,o,!1),a("stucco",6.4,10.09,1,1.1,0,.98),a("lawn",6.4,9.99,1.1,2.22,0,.938),a("painted",9.99,10.09,1.1,2.22,0,.98),a("stucco",6.4,9.12,-2.38,-1.01,0,1.05),a("stucco",9.12,10.1,-1.11,-1.01,0,1.055),a("stucco",10,10.1,-2.38,-1.11,0,1.055),a("lawn",9.12,10,-2.38,-1.11,0,1.018),a("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),a("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),a("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),a("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),a("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const h of[-1,1]){const v=h<0?-1.08:.99,m=v+.09,w=n("painted"),g=G0(2)+.023,x=G0(6.4)+.023;w.quad(r(2,v,g),r(2,m,g),r(6.4,m,x),r(6.4,v,x));for(const[S,k,P]of[[2,6.4,m],[6.4,2,v]])w.quad(r(S,P,0),r(k,P,0),r(k,P,G0(k)+.023),r(S,P,G0(S)+.023));w.quad(r(2,v,0),r(2,m,0),r(2,m,g),r(2,v,g)),w.quad(r(6.4,m,0),r(6.4,v,0),r(6.4,v,x),r(6.4,m,x))}a("ironBlack",10.045,10.155,-.91,.045,.565,.578),a("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),a("stucco",11.5,13.5,-2.11,-1.89,0,2.3),a("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const u=(h,v,m,w)=>({left:pt(h,v),right:pt(h,m),base:0,top:w});xn(n("painted"),[u(11.5,-.99,-.91,.707),u(24.95,-.99,-.91,.707),u(25.78,-.878,-.758,.8)]),xn(n("soil"),[u(11.5,-1.9,-.94,.69),u(24.95,-1.9,-.94,.69),u(25.78,-1.9,-.82,.69),u(29.65,-1.9,-.82,.69)]),a("painted",11.49,11.6,-1.89,-.99,0,.707),a("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),a("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),a("coping",11.49,11.75,.96,3.31,2.49,2.535),a("coping",11.75,13.652,.96,1.29,2.49,2.535),a("coping",14.848,15.42,.96,1.29,2.49,2.535);function c(h,v,m,w){const{s:g,face:x,width:S,sill:k,head:P}=zn[h],z=g-S/2,b=g+S/2,D=h===0?1.26:1.91;h===0?A1(n("stucco"),y0,x,D,[[v,0],[m,0],[m,w],[g+u0,w],[g+u0,P],[b,P],[b,k],[z,k],[z,P],[g-u0,P],[g-u0,w],[v,w]]):A1(n("stucco"),y0,x,D,[[v,0],[m,0],[m,w],[v,w]],[[[z,k],[b,k],[b,P],[z,P]]]),a("timberDark",z,b,x+.12,x+.18,k,P),h&&a("painted",v,m,x-.05,x,0,.81)}c(0,11.52,15.42,2.49),c(1,15.42,19.72,6.26),c(2,19.72,25.65,6.26),a("stucco",11.52,11.72,1.26,3.28,0,2.49);const p=new Le(new qt(.48,1.05,c0.soil,20),e.soilMound);p.name="W1-Musa-bed",p.position.set(c0.x,c0.soil/2,c0.z),p.receiveShadow=!0,t.add(p),vi(t,a,n,zn),t.userData.dispose=()=>{t.removeFromParent(),t.traverse(h=>{var v;h instanceof Le&&(h.geometry.dispose(),(h.name.startsWith("banana-")||h.name==="W1-sign")&&((v=h.material.map)==null||v.dispose(),h.material.dispose()))})};for(const[h,v]of s)f("W1-"+h,v,e[h]);return t}const g0=.051;function gi(e){const o=new zt;o.name="Eva-steps",o.position.set(kt.ox,0,kt.oz),o.rotation.y=Math.atan2(-kt.az,kt.ax);const t=new Ge,s=new Ge,[n,r]=_e.across;_e.risers.forEach((d,l)=>{const i=_e.risers[l+1]??_e.end,u=.5*(l+1)/_e.risers.length,c=u-g0;t.box(d,0,n,i,c,r),s.box(d,c,n,d+g0,u,r),s.quad([d+g0,c,n],[d+g0,u,n],[i,u,n],[i,c,n]),s.quad([i,c,r],[i,u,r],[d+g0,u,r],[d+g0,c,r]),s.quad([i,c,n],[i,u,n],[i,u,r],[i,c,r])});function a(d,l,i){const u=(v,m)=>t.vertex([v,m,d],[0,0,i],v,m),c=u(0,0),p=u(l,0),h=u(l,.5*l/_e.end);t.tri(c,i>0?p:h,i>0?h:p)}a(-.64,_e.end,-1),a(n,_e.risers[0],1);for(const[d,l]of[[-1.05,-.64],[r,1.05]])t.quad([_e.end,0,d],[_e.end,0,l],[_e.end,.5,l],[_e.end,.5,d]);const f=Fe({key:"eva-stone",surface:`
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
}`});for(const d of[new Le(t.build(),e.painted),new Le(s.build(),f)])d.name=d.material===f?"Eva-stone":"Eva-risers",d.castShadow=d.receiveShadow=!0,o.add(d);return o}const Bo=w1.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),wi="elena-south-lawn-west-wall",w0=(e,o)=>tt(e,[o[0]-e[0],o[1]-e[1]]),_o=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function s0(e){return(o,t,s,n,r,a,f)=>{const[d,l]=ce(e,(t+s)/2,(n+r)/2);o.obox(d,l,e.ax,e.az,Math.abs(s-t),Math.abs(r-n),a,f)}}function d1(e,o,t,s){for(let n=1;n<o.length;n++){const r=o[n-1],a=o[n];s0(w0(r,a))(e,-.012,_o(r,a)+.012,-t/2,t/2,0,s)}}function p1(e,o,t,s,n=!1,r=!1){const a=t/2,f=Math.min(.02,a*.68),d=o.map(([c,p])=>new st(c,p)),l=[],i=(c,p,h=0)=>{const v=[],m=(w,g,x,S)=>v.push(e.vertex([c.x-p.y*w,g>0?g+h:0,c.y+p.x*w],[-p.y*x,S,p.x*x],w,g));m(-a,0,-1,0);for(const w of[-1,1])for(let g=0;g<=5;g++){const x=(w<0?g:5-g)*Math.PI/10;m(w*(a-f+f*Math.cos(x)),s-f+f*Math.sin(x),w*Math.cos(x),Math.sin(x))}m(a,0,1,0),l.push(v)},u=d.length;d.forEach((c,p)=>{const h=c.clone().sub(d[(p+u-1)%u]).normalize(),v=d[(p+1)%u].clone().sub(c).normalize();if(!n&&(p===0||p===u-1)){if(i(c,p===0?v:h,r&&p===0?qe:0),r&&p===0){const S=We(nt,c.x,c.y)[0],k=v.x*nt.ax+v.y*nt.az;i(c.clone().addScaledVector(v,(ht-S)/k),v,qe)}return}const m=Math.atan2(h.cross(v),h.dot(v));if(Math.abs(m)<.001){i(c,v);return}const w=a+.006,g=c.clone().addScaledVector(h,-w*Math.tan(Math.abs(m)/2)),x=g.clone().addScaledVector(new st(-h.y,h.x),Math.sign(m)*w);for(let S=0;S<=10;S++){const k=m*S/10,P=g.clone().rotateAround(x,k),z=r&&p===1?qe*We(nt,P.x,P.y)[0]/ht:0;i(P,new st(Math.cos(h.angle()+k),Math.sin(h.angle()+k)),z)}}),n&&l.push(l[0]);for(let c=1;c<l.length;c++){const p=l[c-1],h=l[c];for(let v=1;v<p.length;v++)e.tri(p[v-1],p[v],h[v]),e.tri(p[v-1],h[v],h[v-1])}if(!n)for(const c of[l[0].slice().reverse(),l[l.length-1]]){const p=c.map(m=>e.pos.slice(m*3,m*3+3)),h=new Y().subVectors(new Y(...p[1]),new Y(...p[0])).cross(new Y().subVectors(new Y(...p[p.length-1]),new Y(...p[0]))).normalize(),v=p.map(m=>e.vertex(m,[h.x,h.y,h.z],0,m[1]));for(let m=2;m<v.length;m++)e.tri(v[0],v[m-1],v[m])}}function xi(e,o,t,s,n){const r=new Ge;for(const I of Bo)r.horizontal(I,.098);const a=new Le(r.build(),o.lawn);a.name="elena-junction-lawns",a.receiveShadow=!0,t.add(a);const f=new Ge;for(const I of w1.borders){const U=I.id==="cervantes-elena-lawn-1-curb",oe=U?[Bo[0][3],...I.points]:I.points;p1(f,oe,.106,.145,!1,U)}const d=w1.regions.find(I=>I.id==="cervantes-lawn-door-path");e.terra.horizontal(d.ring,.006);for(const I of co.planters)p1(f,I.ring,I.wall,I.height,!0);p1(f,[[5.02,.85],[0,.85],[-1.045,.85],[-1.045,1.17]].map(([I,U])=>ce(nt,I,U)),.14,.235,!1,!0);const i=new Le(f.build(),o.lawnLime);i.name="elena-lawn-lime",i.receiveShadow=i.castShadow=!0,t.add(i);const u=(I,U,oe,de,y)=>{const M=s0(I),_=U-oe/2,F=U+oe/2,q=Math.sign(y);for(let L=0;L<10;L++){const te=_+oe*L/10;M(e.timberDark,te,te+oe/10-.004,y,y+q*.033,.07,de)}for(const L of[_-.09,F])M(e.painted,L,L+.09,y,y+q*.085,0,de+.12);M(e.painted,_-.1,F+.1,y,y+q*.12,de,de+.12),M(e.terra,_-.04,F+.04,y,y+q*.2,0,.1),M(e.ironB,F-.17,F-.08,y+q*.03,y+q*.094,1,1.046)};for(const I of x1.walls.filter(U=>U.id.startsWith("elena-south-")))for(let U=1;U<I.points.length;U++){const oe=I.points[U-1],de=I.points[U],y=w0(oe,de),M=_o(oe,de),_=I.thickness/2,F=s0(y);F(e.painted,0,M,-_,_,0,I.height),F(e.painted,-.025,M+.025,-_-.03,_+.03,I.height,I.height+.065);for(const q of I.doors){const[L]=We(y,q.at[0],q.at[1]);L>0&&L<M&&u(y,L,q.width,q.height,-_)}for(const q of o0.climbers.filter(L=>L.wall===I.id&&L.segment===U-1)){const L=q.side==="west"?1:-1;n.push({p:ce(y,q.from,L*_),q:ce(y,q.to,L*_),n:[L*y.cx,L*y.cz],top:q.height+.24,base:q.height*.46})}if(I.id===wi&&U===1){const q=o0.sign;q.plaques.forEach((L,te)=>{const[j,K]=ce(y,q.from+q.plaqueWidth/2+te*(q.plaqueWidth+q.gap),-_);s.push({x:j,z:K,y:q.y,nx:-y.cx,nz:-y.cz,text:L,w:q.plaqueWidth})})}}for(const I of o0.facade){const U=s0(w0(I.face[0],I.face[1]));for(const oe of I.boxes)U(e.painted,oe.along[0],oe.along[1],-oe.out[1],-oe.out[0],oe.y[0],oe.y[1])}const[c,p]=ce(Dt,o0.lamp.s,o0.lamp.o);for(const[I,U,oe]of[[.14,0,.24],[.063,.24,2.11],[.22,2.11,2.16],[.28,2.45,2.49],[.2,2.49,2.55],[.08,2.55,2.61]])e.ironB.obox(c,p,Dt.ax,Dt.az,I,I,U,oe);e.lantern.obox(c,p,Dt.ax,Dt.az,.17,.17,2.16,2.45);for(const I of[-.09,.09])for(const U of[-.09,.09]){const[oe,de]=ce(Dt,o0.lamp.s+I,o0.lamp.o+U);e.ironB.obox(oe,de,Dt.ax,Dt.az,.015,.015,2.16,2.46)}const{wall:h,pergola:v,steps:m}=_t,[w,g]=h.points,x=w0(w,g);d1(e.painted,h.points,h.thickness,h.height),d1(e.painted,h.points,h.thickness+.05,.14),u(x,h.door.along,h.door.width,h.door.height,h.thickness/2);const[S,k]=v.points,P=w0(S,k),z=_o(S,k),b=s0(P),D=v.depth/2,T=v.width/2;for(const I of[0,z])b(e.ironG,I-T/2,I+T/2,-.05,.05,0,v.height),b(e.ironG,I-T,I+T,-.08,.08,0,.18),b(e.painted,I-T,I+T,-D,D,v.height-.1,v.height+.04);const W=new j0;W.moveTo(-.1,0),W.quadraticCurveTo(z/2,.36,z+.1,0),W.lineTo(z+.1,.13),W.quadraticCurveTo(z/2,.49,-.1,.13),W.closePath();const B=new no(W,{depth:.094,bevelEnabled:!1,curveSegments:24});B.rotateY(-Math.atan2(P.az,P.ax));for(const I of[-D,0,D-.094]){const U=new Le(B,o.painted),[oe,de]=ce(P,0,I);U.position.set(oe,v.height,de),U.castShadow=U.receiveShadow=!0,t.add(U)}for(let I=0;I<=12;I++){const U=I/12,oe=v.height+.105+.18*(1-(2*U-1)**2);b(e.timberDark,U*z-.022,U*z+.022,-D-.06,D+.06,oe,oe+.05)}const O=q0.planter,ae=G1;d1(e.painted,[...ae,ae[0]],O.wall,O.height),e.coir.horizontal(ae,O.height-.025);const re=s0(ho);re(e.painted,0,m.risers[0],-.41,.41,-.04,.005),m.risers.forEach((I,U)=>{const oe=m.risers[U+1]??m.end,de=Xt*(U+1)/m.count;re(e.painted,I,oe,-.41,.41,0,de),re(e.terra,I+.065,oe,-.39,.39,de,de+.004)});const ie=s0(kt),ue=Yt.gatewayAlong,A=Yt.opening/2,G=.51+Yt.height;for(const I of[-1,1]){ie(e.painted,ue-.15,ue+.15,I*A,I*(A+Yt.pierWidth),0,G);for(let U=0;U<=9;U++){const oe=ue-.95+U*.09;ie(e.ironG,oe-.01,oe+.01,I*.816,I*.842,.54,G-.08)}for(const U of[.54,.73,1.52,G-.3,G-.1])ie(e.ironG,ue-.97,ue-.12,I*.807,I*.85,U,U+.03)}ie(e.painted,ue-.15,ue+.15,-A-Yt.pierWidth,A+Yt.pierWidth,G,G+Yt.headHeight),ie(e.painted,ue-.2,ue+.2,-A-.33,A+.33,G+Yt.headHeight,G+Yt.headHeight+.07);const N=q0.gateway,[fe,we]=N.points,me=w0(fe,we),De=s0(me),ge=w0(q0.lane.from,q0.lane.to),E=-We(ge,...fe)[1]/(me.ax*ge.cx+me.az*ge.cz),[V,Z]=N.opening.map(I=>E+I),J=N.pier;De(e.painted,0,V,-.125,.125,0,N.height),De(e.painted,Z,_o(fe,we),-.125,.125,0,N.height);for(const I of[V-J.width,Z])De(e.painted,I,I+J.width,-.37/2,J.depth/2,0,J.height);De(e.painted,V,Z,-.125,.125,N.height,J.height),De(e.painted,V-.46,Z+.46,-.23,.23,J.height,J.height+.1);for(let I=0;I<14;I++)De(e.ironB,Z-.042,Z,.11+I*.106,.126+I*.106,.05,1.95);for(const I of[.05,.88,1.92])De(e.ironB,Z-.046,Z,.11,1.51,I,I+.04)}const G1=[...q0.planter.ring,..._t.cap.ring.slice(1,-1).reverse()];class At{constructor(o,t,s=!0){ee(this,"mats",[]);ee(this,"cols",[]);this.geo=o,this.mat=t,this.cast=s}add(o,t){this.mats.push(o.clone()),this.cols.push(t.clone())}build(o){if(!this.mats.length)return null;const t=new Un(this.geo,this.mat,this.mats.length);for(let s=0;s<this.mats.length;s++)t.setMatrixAt(s,this.mats[s]),t.setColorAt(s,this.cols[s]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=o,t.computeBoundingSphere(),t}}function Po(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],t=[],s=[],n=[];for(const[f,d]of o)t.push(f,d,-Math.abs(f)*.35),s.push(f/e+.5,d),n.push(0,0,1);const r=[];for(let f=1;f<o.length-1;f++)r.push(0,f,f+1);const a=new Wt;return a.setAttribute("position",new Ze(t,3)),a.setAttribute("normal",new Ze(n,3)),a.setAttribute("uv",new Ze(s,2)),a.setIndex(r),a.computeVertexNormals(),a}function v1(e=.16,o=.5){const t=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],s=[],n=[];for(const[f,d]of t)s.push(f,d,-Math.abs(f)*o-d*d*.12),n.push(f/e+.5,d);const r=[];for(let f=1;f<t.length-1;f++)r.push(0,f,f+1);const a=new Wt;return a.setAttribute("position",new Ze(s,3)),a.setAttribute("uv",new Ze(n,2)),a.setIndex(r),a.computeVertexNormals(),a}function m1(e=3){const o=[],t=[],s=[];for(let r=0;r<e;r++){const a=r/e*Math.PI*2,f=o.length/3,d=[[0,0,0]];for(let l=0;l<=6;l++){const i=(l/6-.5)*1.6,u=1-Math.abs(i)*.3,c=a+i*.55;d.push([Math.cos(c)*u,Math.sin(c)*u,.25+Math.abs(i)*.1])}for(const l of d)o.push(l[0],l[2],l[1]),t.push(.5+l[0]*.5,.5+l[1]*.5);for(let l=1;l<d.length-1;l++)s.push(f,f+l,f+l+1)}const n=new Wt;return n.setAttribute("position",new Ze(o,3)),n.setAttribute("uv",new Ze(t,2)),n.setIndex(s),n.computeVertexNormals(),n}function bi(e=22,o=.75){const t=[],s=[],n=[],a=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),s.push(.45,0,.55,0,.55,.3,.45,.3),n.push(a,a+1,a+2,a,a+2,a+3);for(let d=0;d<e;d++){const l=(d/(e-1)-.5)*Math.PI*1.25,i=Math.sin(l),u=Math.cos(l),c=.028,p=t.length/3,h=m=>-m*m*.18*(.6+Math.abs(l)),v=4;for(let m=0;m<=v;m++){const w=m/v,g=w*o,x=c*(1-w*.6),S=i*g,k=.55+u*g,P=h(w)+Math.abs(i)*.05*w;t.push(S-u*x,k+i*x,P,S+u*x,k-i*x,P-.01),s.push(0,w,1,w)}for(let m=0;m<v;m++){const w=p+m*2;n.push(w,w+1,w+3,w,w+3,w+2)}}const f=new Wt;return f.setAttribute("position",new Ze(t,3)),f.setAttribute("uv",new Ze(s,2)),f.setIndex(n),f.computeVertexNormals(),f}function yi(e=2.6,o=34){const t=[],s=[],n=[],r=l=>new Y(0,e*(.42*Math.sin(l*Math.PI*.62)-.3*l*l),-l*e),a=l=>r(Math.min(1,l+.01)).sub(r(Math.max(0,l-.01))).normalize();{const i=t.length/3;for(let u=0;u<=14;u++){const c=u/14,p=r(c),h=.035*(1-c*.8);t.push(p.x-h,p.y+.01,p.z,p.x+h,p.y+.01,p.z),s.push(.45,c,.55,c)}for(let u=0;u<14;u++){const c=i+u*2;n.push(c,c+1,c+3,c,c+3,c+2)}}const f=new Y(0,1,0);for(let l=0;l<o;l++){const i=.1+l/o*.88,u=r(i),c=a(i);for(const p of[-1,1]){const h=(.7*Math.sin(Math.min(1,i*1.05+.08)*Math.PI)+.14)*(.9+.2*((l*7+(p>0?3:0))%5)/5),v=new Y(p*.78,.3-i*.35,0).addScaledVector(c,.5).normalize(),m=t.length/3,w=3;for(let g=0;g<=w;g++){const x=g/w,S=u.clone().addScaledVector(v,h*x).addScaledVector(f,-.22*h*x*x),k=.042*(1-x*.75);t.push(S.x-c.x*k,S.y-c.y*k,S.z-c.z*k,S.x+c.x*k,S.y+c.y*k+.004,S.z+c.z*k),s.push(0,x,1,x)}for(let g=0;g<w;g++){const x=m+g*2;n.push(x,x+1,x+3,x,x+3,x+2)}}}const d=new Wt;return d.setAttribute("position",new Ze(t,3)),d.setAttribute("uv",new Ze(s,2)),d.setIndex(n),d.computeVertexNormals(),d}const Pn=new Lt,Dn=new Bn,En=new Ys,Tn=new Y,Cn=new Y;function Xe(e,o,t,s,n,r,a,f,d){En.set(n,r,a,"YXZ"),Dn.setFromEuler(En),Tn.set(o,t,s),Cn.set(f,f,f),Pn.compose(Tn,Dn,Cn),e.add(Pn,d)}function vt(e,o=0){return o===1?new ke(R(e,.04,.075),R(e,.12,.2),R(e,.03,.055)):o===2?new ke(R(e,.09,.15),R(e,.18,.27),R(e,.045,.08)):new ke(R(e,.05,.11),R(e,.15,.27),R(e,.03,.065))}function Do(e){return new ke(R(e,.55,.78),R(e,.015,.05),R(e,.2,.36))}function Mi(e,o,t,s,n=[]){const r=new zt;r.name="foliage";const a=Ye(20261212),f=new At(Po(),e.leaves),d=new At(Po(.55),e.leaves),l=new At(Po(.7),e.leaves),i=new At(m1(3),e.bracts),u=new At(m1(5),e.bracts,!1),c=new At(bi(),e.fronds),p=new At(yi(),e.fronds),h=new At(v1(.16),e.fronds),v=new At(v1(.05,.2),e.leaves,!1),m=[],w=[],g=new At(m1(3),e.bracts,!1),x=new At(Po(.5),e.bark,!1),S=new At(v1(.035,.15),e.leaves,!0),k=Ye(4242),P=new Ge,z=[],b=[],D=[],T=[],W=[],B=Math.max(.3,t),O=(y,M,_,F,q,L,te,j,K=z)=>{const H=Math.hypot(F-y,q-M,L-_),pe=new qt(j,te,H,7,1,!0);pe.translate(0,H/2,0);const $=new Y(F-y,q-M,L-_).normalize();pe.applyQuaternion(new Bn().setFromUnitVectors(new Y(0,1,0),$)),pe.translate(y,M,_),K.push(pe)},ae=(y,M,_,F,q)=>{const L=new U1(F,F>.3?2:1),te=L.getAttribute("position");for(let j=0;j<te.count;j++){const K=new Y().fromBufferAttribute(te,j),H=1+.055*Math.sin(18*K.x+13*K.y+22*K.z+y);te.setXYZ(j,K.x*H,K.y*H*q,K.z*H)}L.translate(y,M,_),m.push(L)},re=(y,M,_,F,q,L,te=f,j=.09,K,H=a)=>{ae(y,M,_,F*.94,.85);const pe=Math.round(q*B);for(let $=0;$<pe;$++){const X=H()*2-1,he=H()*Math.PI*2,se=F*(.79+.14*Math.cbrt(H())),ne=Math.sqrt(1-X*X)*Math.cos(he),le=Math.sqrt(1-X*X)*Math.sin(he),Pe=y+ne*se,be=M+X*se*.85,xe=_+le*se;if(!(be<.02))if(K&&H()<K.frac)Xe(K.sc,Pe,be,xe,H()*6,H()*6,H()*6,K.size*R(H,.7,1.3),K.col());else{const Me=Math.atan2(ne,le);Xe(te,Pe,be,xe,Math.acos(Math.max(-1,Math.min(1,X)))+R(H,-.5,.5),Me+R(H,-.6,.6),R(H,-.6,.6),j*R(H,.75,1.25),vt(H,L))}}};for(const y of n)re(y.x,y.y,y.z,y.r,Math.round(y.n*1.6),1,f,.092,y.flower==="red"?{col:()=>new ke(.72,R(a,.01,.05),.03),frac:.14,sc:u,size:.032}:void 0);const ie=Ye(2202),[ue,A]=ce(He,9.66,-.94);O(ue,Ce,A,ue,2.43,A,.055,.034);for(let y=0;y<58;y++){const M=R(ie,.18,1.95);Xe(h,ue,2.43,A,-M,y*2.4,0,R(ie,.48,.83),vt(ie,2))}for(let y=0;y<16;y++){const[M,_]=ce(He,R(ie,10,12.8),R(ie,-1,1));re(M,R(ie,3.12,3.54),_,R(ie,.36,.67),280,2,f,.12,void 0,ie)}const G=Ye(3164);for(let y=0;y<7;y++){const M=1.45+y*.64,_=-145.1-.5036*M-1.32,F=52.7-.864*M+.77,q=R(G,.39,.7);O(_,0,F,_,q,F,.095,.073);for(let L=0;L<19;L++)Xe(c,_,q,F,-R(G,.2,1.32),2.4*L+y,0,R(G,.51,.86),vt(G,2))}for(const y of[-1,1])for(const M of[1.3,2.2,4.7,5.6,6.5,7.4]){const[_,F]=ce(at,M,y*.97);for(const q of[-.23,0,.23])for(let L=0;L<32;L++)Xe(h,_+q*at.ax,.313,F+q*at.az,-R(G,.18,1.35),2.4*L,0,R(G,.25,.49),vt(G,2).multiplyScalar(L%4?1:2.4))}const N=on.trees[0],[fe,we]=N.point;O(fe,0,we,fe,1.55,we,.068,.044),re(fe,1.65,we,.65,820,1,f,.08),T.push({x:fe,z:we,r:.14});const me=()=>S1([...[f,d,l,i,u,c,p,h,v,g,x,S].flatMap(y=>[y.mats,y.cols]),T,W,m,w,z,b,D,P.idx]),De=o.beds;for(let y=0;y<De.length;y++){const M=De[y];if(M.width<.3)continue;const[_,F]=We(Dt,M.x,M.z),q=_>.7&&_<2.2&&F<0&&F>-1.55,L=M.lane==="cervantes"&&(q||M1(M.x,M.z))?me():void 0,te=De[y-1];te&&te.lane===M.lane&&Math.hypot(te.x-M.x,te.z-M.z)<.9;const j=Math.floor(M.s/6.5)+(M.nx>0?100:0),K=Ye(j*7919+M.lane.length*31)(),H=M.width;{const pe=Math.min(.42,H*.55),$=[new ke(.85,.8,.72),new ke(.75,.22,.42),new ke(.45,.3,.75),new ke(.9,.55,.08)][Math.floor(Ye(j*31+7)()*4)];H>.8&&y%3===1&&re(M.x,.45,M.z,Math.min(.5,H*.4),180,0,f,.08),re(M.x,.18,M.z,pe,150,0,f,.07,{col:()=>$.clone().multiplyScalar(R(a,.8,1.1)),frac:.16,sc:u,size:.026})}{const pe=M.lane==="garden"?Ce:0,$=-M.nz,X=M.nx;if(y%2===0&&H>.35){const se=new y1(1,12,6,0,Math.PI*2,0,Math.PI/2);se.scale(Math.min(.6,H*.6),.2+.06*k(),.45),se.rotateY(Math.atan2(M.nx,M.nz)),se.translate(M.x,pe+.08,M.z),w.push(se);const ne=Ye(y*977+j)();if(ne<.5){const le=Math.min(.62,H*.5)*R(k,.85,1.15);re(M.x,pe+.14+le*.75,M.z,le,560,0,f,.095,k()<.35?{col:()=>new ke(.9,.86,.8),frac:.06,sc:u,size:.02}:void 0,k)}else if(ne<.72){const le=ne>.56,Pe=Math.round(120*B);for(let be=0;be<Pe;be++){const xe=k()*Math.PI*2,Me=Math.sqrt(k())*Math.min(.32,H*.4),Be=M.x+Math.cos(xe)*Me,C=M.z+Math.sin(xe)*Me,Q=R(k,.5,.9)*(1-Me*.8),Se=new ke(R(k,.12,.2),R(k,.2,.28),R(k,.12,.18));Xe(S,Be,pe+.1,C,R(k,-.35,.35)+(Me>.2?.2:0),k()*6.3,R(k,-.3,.3),Q,Se),le&&k()<.45&&Xe(u,Be+R(k,-.03,.03),pe+.1+Q*.95,C+R(k,-.03,.03),k()*6,k()*6,k()*6,.022,new ke(R(k,.32,.42),R(k,.2,.26),R(k,.62,.78)))}}else{for(let Pe=0;Pe<16;Pe++){const be=Pe/16*Math.PI*2+k()*.3,xe=Pe<5?R(k,.15,.4):R(k,.6,1.15),Me=new ke(R(k,.17,.22),R(k,.26,.32),R(k,.22,.27));Xe(h,M.x,pe+.16,M.z,-xe,be,0,R(k,.75,1),Me)}T.push({x:M.x,z:M.z,r:.3})}}const he=Math.round(R(k,2,6)*B);for(let se=0;se<he;se++){const ne=H/2+.16+Math.pow(k(),2)*.4,le=R(k,-.35,.35),Pe=M.x-M.nx*ne+$*le,be=M.z-M.nz*ne+X*le;k()<.7?Xe(g,Pe,pe+.004,be,-Math.PI/2+R(k,-.2,.2),k()*6.3,0,R(k,.025,.04),Do(k)):Xe(x,Pe,pe+.006,be,-Math.PI/2+R(k,-.25,.25),k()*6.3,0,R(k,.05,.08),new ke(R(k,.45,.6),R(k,.3,.4),R(k,.12,.18)))}}if(K<.2){const pe=.75+.35*Ye(j*13)(),$=new so(.62,pe,Math.min(H,.95)*.9);$.lookAt(new Y(M.nx,0,M.nz)),$.translate(M.x,pe/2,M.z),m.push($);const X=340;for(let he=0;he<X*B;he++){const se=a(),ne=R(a,-.3,.3),le=Math.min(H,.95)*.45,Pe=se<.35?R(a,-le,le):(se<.7?-1:1)*(le-.002),be=M.x-M.nz*ne+M.nx*Pe,xe=M.z+M.nx*ne+M.nz*Pe,Me=se<.35?pe-.002:R(a,.05,pe);Xe(d,be,Me,xe,R(a,-1.5,1.5),a()*6.3,R(a,-1,1),.065*R(a,.8,1.2),vt(a,1))}}else if(K<.62){if(y%2===0){const pe=Math.min(.55,H*.55),$=K<.52;re(M.x,pe*.95,M.z,pe,160,0,f,.07,$?{col:()=>new ke(R(a,.3,.4),R(a,.45,.55),R(a,.75,.9)),frac:.22,sc:u,size:.018}:{col:()=>new ke(.75,R(a,.02,.06),.04),frac:.08,sc:u,size:.025})}}else if(K<.8){if(y%2===0){const pe=Math.round(16*B);for(let $=0;$<pe;$++){const X=a()*Math.PI*2,he=R(a,.3,1.1);Xe(l,M.x+R(a,-.2,.2),R(a,.05,.3),M.z+R(a,-.2,.2),-he,X,0,R(a,.22,.38),vt(a,0))}}}else if(K<.88&&y%6===0&&H>.6){for(let pe=0;pe<3;pe++){const $=pe/3*Math.PI*2+a(),X=R(a,.38,.5);re(M.x+Math.cos($)*.22,X*.95+R(a,0,.25),M.z+Math.sin($)*.22,X,200,0,f,.075,{col:()=>new ke(.9,.86,.78),frac:.05,sc:u,size:.02})}T.push({x:M.x,z:M.z,r:.35})}else re(M.x,.18,M.z,.3,90,0,f,.07);L==null||L()}{((F,q,L,te,j)=>{for(let K=0;K<j*B;K++){const H=k()*q,$=(k()<.5?-1:1)*(L-.03-Math.pow(k(),3)*.4),X=F.ox+F.ax*H+F.cx*$,he=F.oz+F.az*H+F.cz*$;k()<.62?Xe(g,X,te+.006,he,-Math.PI/2+R(k,-.45,.45),k()*6.3,R(k,-.3,.3),R(k,.04,.065),Do(k).multiplyScalar(R(k,.85,1.25))):Xe(x,X,te+.012,he,-Math.PI/2+R(k,-.6,.6),k()*6.3,R(k,-.6,.6),R(k,.07,.11),new ke(R(k,.42,.58),R(k,.28,.38),R(k,.1,.16)))}})(et,ft,Ve,qe,64);const M=Ye(60613);((F,q,L,te,j,K)=>{for(let H=0;H<K;H++){const pe=R(M,q,L),X=(H%2===0?-1:1)*(te-R(M,.28,.8)),he=Math.round(R(M,7,15));for(let se=0;se<he;se++){const ne=Math.pow(M(),.7)*R(M,.16,.32),le=M()*Math.PI*2,Pe=pe+Math.cos(le)*ne*1.6,be=Math.max(-te+.22,Math.min(te-.22,X+Math.sin(le)*ne)),xe=F.ox+F.ax*Pe+F.cx*be,Me=F.oz+F.az*Pe+F.cz*be;if(M()<.72)Xe(g,xe,j+.006+se*4e-4,Me,-Math.PI/2+R(M,-.3,.3),M()*6.3,R(M,-.25,.25),R(M,.075,.11),Do(M).multiplyScalar(R(M,1,1.3)));else{const C=M()<.5?new ke(R(M,.5,.62),R(M,.33,.42),R(M,.1,.15)):new ke(R(M,.32,.42),R(M,.2,.26),R(M,.08,.12));Xe(x,xe,j+.02,Me,-Math.PI/2+R(M,-.7,.7),M()*6.3,R(M,-.9,.9),R(M,.11,.16),C)}}}})(et,1,ft-.3,Ve,qe,3)}for(const y of o.climbers){const M=y.q[0]-y.p[0],_=y.q[1]-y.p[1],F=Math.hypot(M,_);if(F<1)continue;const q=M/F,L=_/F,[te,j]=Nt(...y.p),K=te>29&&te<29.6&&j<-1.7&&j>-2.1,H=te>8&&te<26.1&&Math.abs(j)<2.3||K?me():void 0,pe=Math.max(1,Math.floor(F/3.2));for(let $=0;$<pe;$++){if(a()>.8&&y.base===void 0)continue;const X=($+.5)*(F/pe)+(y.base===void 0?R(a,-.6,.6):0),he=y.base===void 0?R(a,1.4,2.6):F,se=y.p[0]+q*(y.stemAt??X)+y.n[0]*.12,ne=y.p[1]+L*(y.stemAt??X)+y.n[1]*.12;if(s(se,ne,.05))continue;const le=0;O(se-y.n[0]*.06,le,ne-y.n[1]*.06,se-y.n[0]*.04,y.top*.7,ne-y.n[1]*.04,.045,.028);for(let be=0;be<2;be++){const xe=R(a,-.5,.5);a(),O(se-y.n[0]*.04,y.top*.45,ne-y.n[1]*.04,se+q*xe-y.n[0]*.03,y.top-R(a,.3,.6),ne+L*xe-y.n[1]*.03,.018,.01)}const Pe=Math.round(he*62*B);for(let be=0;be<Pe;be++){const xe=R(a,-.5,.5)*he,Me=Math.pow(a(),.7),Be=y.top+.2-Me*(y.base===void 0?Math.min(2.4,y.top*.85):y.top-y.base)*(.55+.45*Math.cos(xe*1.4));if(Be<.25)continue;const C=.08+R(a,0,.3)*(1-Me*.6)+(Be>y.top-.25?R(a,-.35,.05):0),Q=R(a,.14,.26),Se=a(),Re=Math.round(R(a,14,26)),Ne=Do(a);Se<.25&&Ne.setRGB(R(a,.42,.55),R(a,.01,.03),R(a,.08,.14));for(let it=0;it<Re+14;it++){const Ut=R(a,-1,1)*Q,d0=R(a,-1,.6)*Q,Ot=R(a,-.4,1)*Q,O0=y.p[0]+q*(X+xe+Ut)+y.n[0]*(C+Ot),po=Be+d0,Qo=y.p[1]+L*(X+xe+Ut)+y.n[1]*(C+Ot);if(!(po<.15)&&!(s(O0,Qo,-.05)&&po<2))if(it<Re){const Ss=Ne.clone().multiplyScalar(R(a,.8,1.15));Xe(i,O0,po,Qo,a()*6,a()*6,a()*6,R(a,.045,.07),Ss)}else Xe(f,O0,po,Qo,a()*6,a()*6,a()*6,R(a,.08,.12),vt(a,1))}}for(const be of[1.2,2,2.8]){if(y.base!==void 0||be>y.top-.15||be<le+.3)continue;const xe=y.p[0]+q*X+y.n[0]*.035,Me=y.p[1]+L*X+y.n[1]*.035;P.obox(xe,Me,q,L,he+.4,.008,be-.004,be+.004)}W.push({x:se,z:ne,kind:"cicada"})}H==null||H()}const ge=(y,M,_,F,q)=>{if(s(y,M,.3))return;const L=Ye(Math.round(y*1009+M*1709)),te=Ye(Math.round(M*1777+y*379)),j=new Y(y+R(L,-.14,.14),_*.49,M+R(L,-.14,.14));O(y,0,M,j.x,j.y,j.z,.16,.11);const K=q?6:5;for(let H=0;H<=K;H++){const pe=H*2*Math.PI/K+R(L,-.25,.25),$=H===K?0:F*R(L,.36,.52),X=new Y(y+Math.cos(pe)*$,_*(H===K?.87:R(L,.65,.78)),M+Math.sin(pe)*$);O(j.x,j.y,j.z,X.x,X.y,X.z,.084,.043);for(let he=0;he<6;he++){const se=pe+he*2.4,ne=F*R(L,.11,.27),le=X.clone().add(new Y(ne*Math.cos(se),F*R(L,-.025,.21),ne*Math.sin(se)));O(X.x,X.y,X.z,le.x,le.y,le.z,.034,.012);const Pe=F*R(L,.14,.21);ae(le.x,le.y,le.z,Pe*.82,.84);for(let be=0;be<18;be++){const xe=be*2.4+se,Me=(be+.5)/9-1,Be=Math.sqrt(1-Me*Me),C=new Y(Math.cos(xe)*Be,Me*.84,Math.sin(xe)*Be).multiplyScalar(Pe),Q=le.clone().addScaledVector(C,.53),Se=le.clone().add(C);O(le.x,le.y,le.z,Se.x,Se.y,Se.z,.011,.004);for(let Re=0;Re<Math.ceil(6+6*B);Re++){const Ne=Se.clone().lerp(Q,te()*.42);Xe(f,Ne.x,Ne.y,Ne.z,R(te,.55,2.25),Math.PI/2-xe+R(te,-1.35,1.35),R(te,-.75,.75),R(te,.1,.18),vt(te,he%3===0?2:0))}}}}T.push({x:y,z:M,r:.3}),W.push({x:y,z:M,kind:"cicada"})},E=(y,M,_)=>{const F=y+R(a,-.4,.4),q=M+R(a,-.4,.4);O(y,0,M,F,_,q,.26,.2,b),O(F,_-.6,q,F,_+.15,q,.3,.34,b);const L=26;for(let te=0;te<L;te++){const j=te%3===0,K=j?R(a,.35,.75):R(a,-.45,.1),H=te*2.399+a()*.25;Xe(p,F,_+(j?.12:0),q,K,H,R(a,-.15,.15),(j?.75:1)*R(a,.9,1.15),vt(a,2))}T.push({x:y,z:M,r:.35})},V=(y,M,_)=>{O(y,0,M,y,_*.3,M,.12,.1);const F=new qt(.06,.5,_-.7,10,6),q=F.getAttribute("position");for(let te=0;te<q.count;te++){const j=q.getY(te)/(_-.7)+.5,K=Math.sin(Math.min(1,(1-j)*1.25)*Math.PI*.5)*.5+.04,H=Math.atan2(q.getZ(te),q.getX(te)),pe=K*(.9+.15*Math.sin(H*5+j*9));q.setXYZ(te,Math.cos(H)*pe,q.getY(te),Math.sin(H)*pe)}F.computeVertexNormals(),F.translate(y,.7+(_-.7)/2,M),m.push(F);const L=Math.round(1700*B);for(let te=0;te<L;te++){const j=a(),K=.6+j*(_-.6),H=.55*Math.sin(Math.min(1,(1-j)*1.25)*Math.PI*.5)*(.85+.25*a())+.05,pe=a()*Math.PI*2;Xe(d,y+Math.cos(pe)*H,K,M+Math.sin(pe)*H,R(a,-1.2,0),pe+Math.PI/2,R(a,-.5,.5),R(a,.13,.18),vt(a,1))}};ge(-149.3,37,4.6,2.6,!0),ge(-147.2,42.8,4.2,2.4,!0),ge(-168.46,11.7,6,3.4,!1),ge(-163,15.9,5.2,3,!1),ge(-175.35,7,4.4,3,!0),ge(-157.2,61.8,4,2.2,!0),ge(-139,47,5,3,!1),ge(-166.5,79.7,4.2,2.4,!0);const Z=me();E(-188.4,75.6,9),Z();for(const[y,M,_]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])E(y,M,_);for(const[y,M,_]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])V(y,M,_);const J=(y,M,_)=>{for(let q=0;q<34;q++){const L=q/34,te=.15+L*1.15,j=new ke(R(a,.1,.14),R(a,.2,.25),R(a,.15,.19));Xe(h,y,.04,M,-te,q*2.399+a()*.2,0,_*(1.05-L*.45)*R(a,.9,1.1),j)}T.push({x:y,z:M,r:.35*_+.2})},I=(y,M,_=1)=>{for(let F=0;F<12;F++){const q=a()*6.3,L=R(a,.1,.6);O(y,0,M,y+Math.sin(q)*Math.sin(L)*.5*_,Math.cos(L)*.5*_,M+Math.cos(q)*Math.sin(L)*.5*_,.012*_,.01*_),Xe(h,y+Math.sin(q)*Math.sin(L)*.5*_,Math.cos(L)*.5*_,M+Math.cos(q)*Math.sin(L)*.5*_,-L-.2,q,R(a,-.3,.3),R(a,.5,.75)*_,vt(a,0))}for(let F=0;F<4;F++){const q=y+R(a,-.25,.25),L=R(a,.85,1.1)*_,te=M+R(a,-.25,.25);O(y,0,M,q,L,te,.009*_,.005*_),Xe(u,q,L,te,0,a()*6,1.4,.06,new ke(.8,.28,.03))}T.push({x:y,z:M,r:.4})};E(-169.9,11.6,5.4),E(-169.7,28.4,4.3),I(-178.87,26.5,2.4),I(-178.15,26.19,2.1),I(-172.2,28.4),J(-178,28.1,.75),J(-183.1,12.5,.9),J(-169.4,12.2,.7);const U=(y,M,_,F,q,L,te=0)=>{const j=Math.hypot(_-y,F-M),K=(_-y)/j,H=(F-M)/j,pe=new so(j-te,q-.08,L-.1);pe.rotateY(-Math.atan2(H,K)),pe.translate((y+_-te*K)/2,(q-.08)/2,(M+F-te*H)/2),m.push(pe);const $=Math.round(j*L*260*B);for(let X=0;X<$;X++){const he=R(a,0,j-te),se=a();let ne=R(a,-.5,.5)*L,le=R(a,.05,q);se<.4?le=q+R(a,-.04,.02):ne=(se<.7?-.5:.5)*L+R(a,-.03,.03),Xe(d,y+K*he-H*ne,le,M+H*he+K*ne,R(a,-1.5,1.5),a()*6.3,R(a,-1,1),.07*R(a,.8,1.2),vt(a,1))}for(let X=.3;X<j-te;X+=.6)T.push({x:y+K*X,z:M+H*X,r:L*.5+.05})};for(const[y,M,_]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){U(...ce(nt,y,1.23),...ce(nt,M,1.23),_,.59);for(let F=y+.28;F<M;F+=.47){const[q,L]=ce(nt,F,1.11);re(q,_-.1,L,.24,95,0,f,.072,{col:()=>new ke(.36,.45,.84),frac:.24,sc:u,size:.043})}}for(const y of[-1,1]){const M=ce(at,-.3,y*1.6),_=ce(at,-3.7,y*1.6);U(...M,..._,y>0?1.1:.74,.68)}U(Te.x0+.6,Te.z1-.55,Te.x1-2.2,Te.z1-.55,.85,.7),U(Te.x0+.5,Te.z0+.8,Te.x0+.5,Te.z1-2.6,.95,.7),U(Te.x0+1.2,Te.z0+.5,Te.x1-3,Te.z0+.5,.8,.6);{const y=Math.round(9e3*B);for(let M=0;M<y;M++){const _=R(a,Te.x0+.9,Te.x1-.3),F=R(a,Te.z0+.9,Te.z1-1);if(D1(_,F))continue;const q=new ke(R(a,.05,.1),R(a,.12,.2),R(a,.025,.045));Xe(v,_,0,F,R(a,-.35,.35),a()*6.3,R(a,-.3,.3),R(a,.06,.11),q)}}for(const y of on.trees.slice(1)){const[M,_]=y.point;O(M,0,_,M,y.trunk+.54,_,.065,.04),re(M,y.trunk+y.crownHeight/2,_,y.crown/2,960,1,f,.076),T.push({x:M,z:_,r:.15})}for(const y of o0.cypresses)V(y.at[0],y.at[1],y.height);for(const y of co.planters){const M=(y.o[0]+y.o[1])/2;U(...ce(Dt,y.s[0],M),...ce(Dt,y.s[1],M),y.planting.height,.34);for(let _=y.s[0]+.2;_<y.s[1];_+=.37){const[F,q]=ce(Dt,_,M);re(F,R(G,1.14,1.38),q,.245,126,0,f,.068,{col:()=>new ke(.85,.15,.025),frac:.12,sc:u,size:.044})}}for(const y of Bo){const[M,_,F,q]=y;for(let L=0;L<3800*B;L++){const te=a(),j=a(),K=H=>(1-j)*(M[H]+(_[H]-M[H])*te)+j*(q[H]+(F[H]-q[H])*te);Xe(v,K(0),.098,K(1),R(a,-.38,.38),a()*6.28,0,R(a,.035,.076),vt(a,2))}}for(const y of[-1,1]){const[M,_]=ce(Ke,-1.55,y*1.34);for(let L=0;L<24;L++)Xe(l,M,qe+.08,_,-R(G,.14,.83),L*2.4,0,R(G,.65,1.42),vt(G,0));const[F,q]=ce(Ke,bt-1.65,y*.83);P.obox(F,q,1,0,.013,.013,2.82,3.46),re(F,2.78,q,.36,325,1,f,.075);for(let L=0;L<6;L++){const te=L*2.39;for(let j=0;j<11;j++)Xe(f,F+Math.cos(te)*.22,2.73-j*.05,q+Math.sin(te)*.22,2.1,te+j,0,.135,vt(G,0))}}E(-122.57,81.95,7.1),ge(-138.07,82.45,4.3,2.2,!0),ge(-142.07,86.45,5.7,3.4,!1),ge(-139.07,98.45,5.5,2.6,!1);for(const[y,M]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])I(y,M,2.6);U(-138.64,90.42,-134.84,98.71,1.44,.8);for(let y=0;y<32;y++){const M=y/32,_=-138.39+M*3.68,F=90.36+M*8.22;re(_,R(G,1.27,1.48),F,R(G,.21,.32),90,1,f,.085,{col:()=>new ke(.71,.024,.04),frac:.085,sc:u,size:.057})}U(-134.96,98.59,-136.61,99.59,1.42,.66);for(let y=0;y<9;y++)re(-134.95-y*.2,1.37,98.66+y*.12,.235,80,1,f,.08,{col:()=>new ke(.71,.024,.04),frac:.09,sc:u,size:.055});U(-135.95,83.3,-125,82.1,1.15,.65),U(-124.9,82.1,-118.3,83.5,1.14,.69),U(-118.2,86.22,-117.1,93.57,1.04,.85),U(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[y,M]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])I(y,M,2.38);ge(-112.4,84.9,5.7,3.3,!1),E(-111.8,89.3,8.7),V(-115.2,86.8,5.4);const oe=[f.build("leaves"),d.build("hedge-leaves"),l.build("big-leaves"),i.build("bougainvillea"),u.build("flowers"),c.build("fan-palms"),p.build("feather-palms"),h.build("blades"),v.build("lawn-tufts"),g.build("fallen-petals"),x.build("dry-leaves"),S.build("herbs")];if(P.vertexCount){const y=new Le(P.build(),e.ironBlack);y.castShadow=!0,y.receiveShadow=!0,r.add(y)}for(const y of oe)y&&r.add(y);const de=(y,M,_)=>{if(!y.length)return;const F=B0(y),q=new Le(F,M);q.castShadow=!0,q.receiveShadow=!0,q.name=_,r.add(q)};return de(z,e.bark,"trunks"),de(b,e.palmBark,"palm-trunks"),de(D,e.foliageCore,"hedge-cores"),de(m,e.foliageCore,"foliage-cores"),de(w,e.soilMound,"soil-mounds"),{group:r,obstacles:T,emitters:W}}function B0(e){const o=[],t=[],s=[],n=[];for(const a of e){const f=(a.index,a),d=o.length/3,l=f.getAttribute("position"),i=f.getAttribute("normal"),u=f.getAttribute("uv");for(let c=0;c<l.count;c++)o.push(l.getX(c),l.getY(c),l.getZ(c)),i?t.push(i.getX(c),i.getY(c),i.getZ(c)):t.push(0,1,0),u?s.push(u.getX(c),u.getY(c)):s.push(0,0);if(f.index)for(let c=0;c<f.index.count;c++)n.push(f.index.getX(c)+d);else for(let c=0;c<l.count;c++)n.push(d+c);a.dispose()}const r=new Wt;return r.setAttribute("position",new Ze(o,3)),r.setAttribute("normal",new Ze(t,3)),r.setAttribute("uv",new Ze(s,2)),r.setIndex(o.length/3>65535?new Wn(n,1):new Nn(n,1)),r.computeBoundingSphere(),r}let L0=[],oo=[];function An(e,o,t,s,n=28){const r=new $n(e.map(([a,f])=>new st(a,f)),n);return r.translate(o,t,s),r}function I1(e,o,t=0){for(const s of Gt)if(h0(s,e,o).d<=s.hw+t)return!0;for(const s of ut)if(gt(s,e,o,t))return!0;return e>Te.x0-t&&e<Te.x1+t&&o>Te.z0-t&&o<Te.z1+t}function Si(){const e=[];for(const t of Gt)for(const s of Dr(t,t.front))e.push([mt(s)]);e.push([mt(It(He,-2.6,wt+.01,-Ae-.3,Ae+.3))]);for(const{side:t,bays:s}of K1)for(const n of s)e.push([mt(It(He,n-H0/2-.04,n+H0/2+.04,t*(Ae+.25),t*(Ae+No+.12)))]);e.push([mt(It(He,Qe.a0,Qe.a1,-Qe.hw,Qe.hw))]),e.push([mt(It(He,lt.a0-.01,lt.a1+.3,-1.7-.32,lt.hw+.32))]),e.push([mt(It(et,-1,ft+1.05,-Ve-.3,Ve+.3))]),e.push([mt([[Te.x0,Te.z0],[Te.x1,Te.z0],[Te.x1,Te.z1],[Te.x0,Te.z1]])]);for(const t of Bo)e.push([mt(t)]);e.push([mt(Qn)]),e.push([mt(It(ho,-.4,4.55,-.6,.6))]),e.push([mt(It(Ke,-1.2,bt+1.3,-1.65,1.65))]);const o=[];for(let t=0;t<20;t++)o.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return e.push([mt(o)]),e}function mt(e){const o=e.map(n=>[n[0],n[1]]),t=o[0],s=o[o.length-1];return(t[0]!==s[0]||t[1]!==s[1])&&o.push([t[0],t[1]]),o}function Rn(e,o,t){for(const s of e){if(!Zt(o,t,s[0]))continue;let n=!1;for(let r=1;r<s.length;r++)Zt(o,t,s[r])&&(n=!0);if(!n)return!0}return!1}function z0(e){return(o,t,s,n,r,a,f)=>{const d=(t+s)/2,l=(n+r)/2,i=e.p[0]+e.d[0]*d+e.n[0]*l,u=e.p[1]+e.d[1]*d+e.n[1]*l;o.obox(i,u,e.d[0],e.d[1],Math.abs(s-t),Math.abs(r-n),a,f)}}function ki(e,o,t,s,n,r){const a=(p,h)=>[o.p[0]+o.d[0]*p+o.n[0]*h,o.p[1]+o.d[1]*p+o.n[1]*h],f=a(t,.02),d=a(s,.02),l=a(s,r),i=a(t,r),u=n-r*.38;e.awning.quad([f[0],n,f[1]],[i[0],u,i[1]],[l[0],u,l[1]],[d[0],n,d[1]]),e.awning.quad([i[0],u,i[1]],[i[0],u-.2,i[1]],[l[0],u-.2,l[1]],[l[0],u,l[1]]);const c=z0(o);for(const p of[t+.05,s-.05])c(e.ironB,p-.01,p+.01,0,r,u-.02,u)}function zi(e,o,t,s,n){const r=z0(o),a=n/2;Qt(e,r,t,.85,s+.1,s+2.15),r(e.timberDark,t-a,t+a,0,.95,s-.12,s);for(const h of[t-a+.1,t,t+a-.1])r(e.timberDark,h-.05,h+.05,0,.85,s-.3,s-.12);r(e.timber,t-a,t+a,.88,.95,s+.95,s+1);for(let h=t-a+.04;h<=t+a-.03;h+=.12)r(e.ironB,h-.009,h+.009,.9,.92,s,s+.95);for(const h of[-1,1]){r(e.timber,t+h*a-.035,t+h*a+.035,0,.95,s+.95,s+1);for(let v=.08;v<.9;v+=.12)r(e.ironB,t+h*a-.009,t+h*a+.009,v-.009,v+.009,s,s+.95)}const f=(h,v)=>[o.p[0]+o.d[0]*h+o.n[0]*v,o.p[1]+o.d[1]*h+o.n[1]*v],d=s+2.55,l=f(t-a-.15,0),i=f(t+a+.15,0),u=f(t+a+.15,1.15),c=f(t-a-.15,1.15),p=Math.hypot(1.15,.42);e.roof.quadUV([c[0],d-.42,c[1]],[u[0],d-.42,u[1]],[i[0],d,i[1]],[l[0],d,l[1]],[0,0],[n+.3,0],[n+.3,p],[0,p]),e.soffit.quad([l[0],d-.05,l[1]],[i[0],d-.05,i[1]],[u[0],d-.46,u[1]],[c[0],d-.46,c[1]]),r(e.terra,t-a-.15,t+a+.15,1.08,1.15,d-.5,d-.42);for(const h of[-1,1])r(e.timberDark,t+h*(a+.05)-.05,t+h*(a+.05)+.05,0,1.05,d-.5,d-.42),r(e.timberDark,t+h*(a+.05)-.04,t+h*(a+.05)+.04,0,.08,d-1.1,d-.42)}function g1(e,o,t,s){const n=s-.51,[r,a]=ce(o,t,0);for(const f of[-.077,.077])for(const d of[-.077,.077])Ee(e.ironB,o,t+f-.006,t+f+.006,d-.006,d+.006,n,n+.245);Ee(e.pane,o,t-.074,t+.074,-.074,.074,n,n+.245),Ee(e.ironB,o,t-.09,t+.09,-.09,.09,n-.012,n+.01),L0.push(An([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],r,n+.245,a)),L0.push(An([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],r,n-.07,a))}function qn(e,o,t,s,n,r,a,f){const d=[o.d[0]*Math.cos(a)*f+o.n[0]*Math.sin(a),o.d[1]*Math.cos(a)*f+o.n[1]*Math.sin(a)],l=o.p[0]+o.d[0]*t+o.n[0]*.03,i=o.p[1]+o.d[1]*t+o.n[1]*.03,u=l+d[0]*(s/2),c=i+d[1]*(s/2),p=[d[0]*f,d[1]*f];e.timber.obox(u,c,p[0],p[1],s,.035,n,n+.06),e.timber.obox(u,c,p[0],p[1],s,.035,r-.06,r);for(const h of[-1,1])e.timber.obox(u+d[0]*h*(s/2-.025),c+d[1]*h*(s/2-.025),p[0],p[1],.05,.035,n,r);for(let h=n+.08;h<r-.08;h+=.055)e.timber.obox(u,c,p[0],p[1],s-.08,.026,h,h+.035)}function St(e,o,t,s,n,r,a,f=e.timber){o(f,t,t+.05,a,a+.035,n,r),o(f,s-.05,s,a,a+.035,n,r),o(f,t,s,a,a+.035,n,n+.06),o(f,t,s,a,a+.035,r-.06,r);for(let l=n+.08;l<r-.08;l+=.055)o(f,t+.04,s-.04,a+.005,a+.035-.004,l,l+.035)}function _1(e,o,t,s,n,r,a){const f=s/2+.06,d=.016;for(let l=t-f+.05;l<=t+f-.04;l+=.105)o(e.ironG,l-d/2,l+d/2,a-d,a,n-.02,r+.02);for(const l of[n+.05,(n+r)/2,r-.05])o(e.ironG,t-f,t+f,a-d*1.4,a+.004,l-.012,l+.012),o(e.ironG,t-f-.01,t-f+.01,.01,a,l-.01,l+.01),o(e.ironG,t+f-.01,t+f+.01,.01,a,l-.01,l+.01);for(let l=n+.2;l<r-.1;l+=.3)o(e.ironG,t-f-.008,t-f+.008,.02,a,l-.008,l+.008),o(e.ironG,t+f-.008,t+f+.008,.02,a,l-.008,l+.008);o(e.painted,t-f-.08,t+f+.08,0,a+.07,r+.03,r+.1),o(e.painted,t-f-.04,t+f+.04,0,a+.04,r+.1,r+.15),o(e.terra,t-f-.05,t+f+.05,0,a+.05,n-.1,n-.03)}let Lo=[];function xs(e,o,t,s){e({obox:(r,a,f,d,l,i,u)=>Lo.push([r,a,u,s])},o-.01,o+.01,0,.002,t,t+.01)}function Qt(e,o,t,s,n,r){const a=s/2;xs(o,t,n-.11,a+.08);const f=.17;o(e.glass,t-a,t+a,-.02,.006,n,r),o(e.painted,t-a-.12,t-a,0,f,n-.02,r+.12),o(e.painted,t+a,t+a+.12,0,f,n-.02,r+.12),o(e.painted,t-a-.12,t+a+.12,0,f,r,r+.12),o(e.painted,t-a-.17,t+a+.17,0,f-.03,r+.12,r+.17),o(e.timberDark,t-.02,t+.02,0,.02,n,r),o(e.timberDark,t-a,t+a,0,.02,n+(r-n)*.62,n+(r-n)*.62+.04),o(e.terra,t-a-.14,t+a+.14,0,f+.07,n-.06,n),o(e.painted,t-a-.1,t+a+.1,0,f-.02,n-.11,n-.06)}function Pi(e,o,t,s,n){const r=s/2,a=2.12,f=n()<.7?e.timber:e.timberDark;o(f,t-r,t+r,-.04,0,0,a);const d=s>1.15?2:1,l=s/d;for(let i=0;i<d;i++){const u=t-r+i*l;for(let c=0;c<3;c++){const p=.18+c*.64;o(f,u+.09,u+l-.09,0,.022,p,p+.52)}o(e.ironB,u+l*(i===0?.85:.15)-.015,u+l*(i===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,t-r-.09,t-r,-.04,.1,0,a+.09),o(e.timberDark,t+r,t+r+.09,-.04,.1,0,a+.09),o(e.timberDark,t-r-.09,t+r+.09,-.04,.1,a,a+.09),o(e.painted,t-r-.24,t-r-.09,0,.2,0,a+.24),o(e.painted,t+r+.09,t+r+.24,0,.2,0,a+.24),o(e.painted,t-r-.24,t+r+.24,0,.2,a+.09,a+.24),o(e.terra,t-r-.05,t+r+.05,0,.34,0,.11),o(e.ceramic,t+r+.32,t+r+.54,0,.015,1.55,1.72),o(e.coir,t-r+.08,t+r-.08,.36,.86,0,.018),o(e.timberDark,t-r+.06,t+r-.06,.34,.36,0,.02),o(e.painted,t-r-.4,t-r-.32,0,.025,1.18,1.28),o(e.painted,t-r-.385,t-r-.335,0,.012,1.28,2.2),n()<.55&&(o(e.ironG,t+r+.3,t+r+.58,0,.1,1,1.32),xs(o,t+r+.44,1,.13),o(e.ironB,t+r+.34,t+r+.54,.1,.106,1.24,1.26))}function bs(e,o,t,s){o(e.painted,t-.13,t+.13,0,.03,s-.08,s+.08);for(let n=-2;n<=2;n++)o(e.ironB,t-.1,t+.1,0,.035,s+n*.028-.006,s+n*.028+.006)}function L1(e,o,t,s){o(e.painted,t-.045,t+.045,.04,.13,.12,s-.15);for(let n=.6;n<s-.3;n+=1.2)o(e.ironB,t-.06,t+.06,0,.05,n,n+.03);o(e.painted,t-.05,t+.12,.04,.16,0,.14),o(e.painted,t-.11,t+.11,0,.2,s-.22,s-.12),o(e.painted,t+.16,t+.42,0,.09,.55,.88)}function Di(e,o,t){const s=z0(o),n=o.len;if(n<2.4)return;const r=Math.max(1,Math.floor((n-.6)/2.7)),a=n/r,f=Kn.some(({facade:l})=>[o.p,o.q].every(([i,u])=>l.some(([c,p])=>Math.hypot(i-c,u-p)<.001))),d=o.H>4.5;for(let l=0;l<r;l++){const i=a*(l+.5),u=t(),c=u<.62&&t()<.55;!f&&u<.62?(Qt(e,s,i,.8,1,2),c?(St(e,s,i-.41,i-.01,1.01,1.99,.03,e.shutterG),St(e,s,i+.01,i+.41,1.01,1.99,.03,e.shutterG)):(St(e,s,i-.98,i-.56,1.01,1.99,0,e.shutterG),St(e,s,i+.56,i+.98,1.01,1.99,0,e.shutterG))):!f&&u<.8&&(Qt(e,s,i,.5,1.45,1.95),_1(e,s,i,.5,1.45,1.95,.1)),d&&t()<.85&&(Qt(e,s,i,.8,3.55,4.75),t()<.5?(St(e,s,i-.98,i-.56,3.56,4.74,0,e.shutterG),St(e,s,i+.56,i+.98,3.56,4.74,0,e.shutterG)):(St(e,s,i-.41,i-.01,3.56,4.74,.03,e.timber),St(e,s,i+.01,i+.41,3.56,4.74,.03,e.timber))),t()<.3&&bs(e,s,i+.9,.3)}n>3&&t()<.6&&L1(e,s,n-.25,o.H)}function Ei(e,o,t,s,n){e.stucco.obox(o,t,1,0,.6,.48,s,s+n),e.painted.obox(o,t,1,0,.7,.58,s+n,s+n+.06);for(const r of[-1,1])e.painted.obox(o+r*.24,t,1,0,.1,.4,s+n+.06,s+n+.3);e.terra.obox(o,t,1,0,.8,.66,s+n+.3,s+n+.36),e.roof.obox(o,t,1,0,.74,.6,s+n+.36,s+n+.44)}function Ti(e,o,t,s){Qt(e,o,t,.85,s+.1,s+2.15),o(e.painted,t-.85,t+.85,0,.55,s-.1,s),o(e.ironB,t-.85,t+.85,.5,.54,s+.92,s+.96);for(let n=t-.82;n<=t+.83;n+=.11)o(e.ironB,n-.007,n+.007,.515,.53,s,s+.93);o(e.ironB,t-.86,t-.84,0,.54,s+.92,s+.96),o(e.ironB,t+.84,t+.86,0,.54,s+.92,s+.96)}function ys(e,o,t,s,n,r){o(e.ironB,t-.015,t+.015,0,.26,s+.33,s+.36),o(e.ironB,t-.04,t+.04,0,.02,s+.2,s+.42),o(e.lantern,t-.07,t+.07,.17,.31,s,s+.28),o(e.ironB,t-.095,t+.095,.145,.335,s+.28,s+.33),o(e.ironB,t-.05,t+.05,.19,.29,s+.33,s+.38),o(e.ironB,t-.08,t+.08,.16,.32,s-.04,s);const a=r.p[0]+r.d[0]*t+r.n[0]*.24,f=r.p[1]+r.d[1]*t+r.n[1]*.24;n.push({x:a,y:s+.14,z:f,hanging:!1})}function Ci(e,o,t,s){const n=z0(o),r=o.len;if(r<1.4)return;const a=Math.max(1,Math.floor((r-.6)/2.5)),f=r/a,d=o.H>4.5;for(let l=0;l<a;l++){const i=f*(l+.5),u=t();if(u<.42?(Qt(e,n,i,.95,.85,1.95),t()<.6&&(St(e,n,i-.46,i-.01,.86,1.94,.008),St(e,n,i+.01,i+.46,.86,1.94,.008)),_1(e,n,i,.95,.85,1.95,.26),t()<.5&&bs(e,n,i+.85,.32)):u<.62?Pi(e,n,i,t()<.5?1:1.4,t):u<.78&&(Qt(e,n,i,.6,1.25,1.85),_1(e,n,i,.6,1.25,1.85,.12)),o.kind==="pool"&&u<.78&&t()<.6&&ki(e,o,i-Math.min(1,f*.42),i+Math.min(1,f*.42),2.45,1.15),d&&o.kind==="pool"&&t()<.5)zi(e,o,i,3.3,Math.min(1.9,f*.8));else if(d){const c=t();if(c<.55){Qt(e,n,i,.9,3.55,4.85);const p=Gn(t)*1.3+.15,h=Gn(t)*1.3+.15;qn(e,o,i-.58,.46,3.55,4.85,Math.PI-p,1),qn(e,o,i+.58,.46,3.55,4.85,h,1)}else c<.75?Ti(e,n,i,3.3):c<.85&&(Qt(e,n,i,.9,3.55,4.85),St(e,n,i-.46,i-.01,3.56,4.84,.06),St(e,n,i+.01,i+.46,3.56,4.84,.06))}l%3===1&&t()<.7&&ys(e,n,Math.min(r-.3,i+f*.5),2.25,s,o)}r>3&&t()<.75&&L1(e,n,.25,o.H),r>7&&t()<.5&&L1(e,n,r-.25,o.H)}function Gn(e){return e()}function Ai(e,o){const t=z0(o);t(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),t(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function Eo(e,o,t=1){const n=Math.max(.7,Math.min(2.2,t)),r=(.55+n)*.4,a=o.H-.06,f=(h,v)=>[o.p[0]+o.d[0]*h+o.n[0]*v,o.p[1]+o.d[1]*h+o.n[1]*v],d=f(-.05,.55),l=f(o.len+.05,.55),i=f(o.len+.05,-n),u=f(-.05,-n),c=Math.hypot(.55+n,r);e.roof.quadUV([d[0],a,d[1]],[l[0],a,l[1]],[i[0],a+r,i[1]],[u[0],a+r,u[1]],[0,0],[o.len+.1,0],[o.len+.1,c],[0,c]),e.soffit.quad([l[0],a-.05,l[1]],[d[0],a-.05,d[1]],[u[0],a+r-.05,u[1]],[i[0],a+r-.05,i[1]]),e.soffit.quad([d[0],a-.05,d[1]],[l[0],a-.05,l[1]],[i[0],a+r-.05,i[1]],[u[0],a+r-.05,u[1]]);const p=z0(o);for(let h=.18;h<o.len-.1;h+=.5)p(e.timberDark,h-.04,h+.04,0,.55-.12,a-.13,a-.05);p(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,a-.12,a-.02),p(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,a-.025,a+.06);{const[h,v]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let m=.1;m<0;m+=.21){const w=new qt(.036,.04,.05,12,1,!1);w.rotateX(Math.PI/2),w.rotateY(Math.atan2(o.n[0],o.n[1])),w.translate(h+o.d[0]*m-o.n[0]*.028,a+.018,v+o.d[1]*m-o.n[1]*.028),oo.push(w)}}p(e.stucco,-.05,o.len+.05,-n-.14,-n+.02,o.H-.1,a+r),p(e.terra,-.06,o.len+.06,-n-.12,-n+.1,a+r-.02,a+r+.07),p(e.terra,-.06,o.len+.06,-n-.08,-n+.06,a+r+.07,a+r+.12);for(const h of[-.05,o.len+.05]){const v=f(h,.55),m=f(h,-n);e.stucco.quad([v[0],a-.05,v[1]],[m[0],a-.05,m[1]],[m[0],a+r-.03,m[1]],[v[0],a-.03,v[1]]),e.stucco.quad([v[0],a-.03,v[1]],[m[0],a+r-.03,m[1]],[m[0],a-.05,m[1]],[v[0],a-.05,v[1]])}}function T0(e,o,t,s,n,r,a,f){const d=new j0;d.moveTo(-t,s),d.lineTo(-r,s),d.lineTo(-r,a),d.absarc(0,a,r,Math.PI,0,!0),d.lineTo(r,s),d.lineTo(t,s),d.lineTo(t,n),d.lineTo(-t,n),d.lineTo(-t,s);const l=new no(d,{depth:f,bevelEnabled:!1,curveSegments:28}),[i,u]=ce(e,o,0),c=new Lt().makeBasis(new Y(e.az,0,-e.ax),new Y(0,1,0),new Y(e.ax,0,e.az));return c.setPosition(i,0,u),l.applyMatrix4(c),l}function Ee(e,o,t,s,n,r,a,f){const[d,l]=ce(o,(t+s)/2,(n+r)/2);e.obox(d,l,o.ax,o.az,s-t,r-n,a,f)}function Ri(e){const o=new Ge,t=new zt;t.name="architecture";const s=new Ge,n={stucco:new Ge,painted:new Ge,glass:new Ge,timber:new Ge,timberDark:new Ge,ironG:new Ge,ironB:new Ge,terra:new Ge,eaveClay:new Ge,roof:new Ge,lantern:new Ge,ceramic:new Ge,rubber:new Ge,soffit:new Ge,pane:new Ge,awning:new Ge,shutterG:new Ge,coir:new Ge,hose:new Ge},r=[],a=[],f=[],d=[],l=tt(Ct.origin,Ct.along),i=[];L0=[],oo=[],Lo=[];const u=Si();for(const E of Ma)u.push([mt(E)]);const c=vn.filter(E=>!E.passage||E.passage==="Calle Elena covered walkway").map(E=>[mt(E.ring),...E.holes.map(mt)]);let p=[];try{p=J1.difference(J1.union(c[0],...c.slice(1)),...u)}catch(E){console.warn("pilot: clipping failed",E),p=c.map(V=>V)}const h=(E,V)=>{for(const Z of vn)if(Zt(E,V,Z.ring)){const J=v0(Z.id)/4294967296;return Z.floors>=2?5.75+J*.5:Z.floors===1?3.15+J*.3:2.6}return 5.9};for(const E of p){const V=E[0];if(Math.abs(Go(V))<1.5)continue;let Z=0,J=0;for(const de of V)Z+=de[0],J+=de[1];Z/=V.length,J/=V.length;let I=h(Z,J);if(!Zt(Z,J,V)){const de=V[0],y=V[1];I=h((de[0]+y[0])/2+.01,(de[1]+y[1])/2+.01)}n.stucco.seed=v0(String(Z.toFixed(1)))%997/997;const U=Ye(v0(Z.toFixed(1)+"/"+J.toFixed(1)))()<.62,oe=E.map((de,y)=>{const M=de.slice(0,-1),_=Go(M);return(y===0?_>0:_<0)?M:M.slice().reverse()});for(const de of oe)for(let y=0;y<de.length;y++){const M=de[y],_=de[(y+1)%de.length],F=_[0]-M[0],q=_[1]-M[1],L=Math.hypot(F,q);if(L<.05)continue;const te=[F/L,q/L],j=[te[1],-te[0]],[K,H]=We(rt,(M[0]+_[0])/2,(M[1]+_[1])/2);(K>-2&&K<32&&Math.abs(H)<12?s:n.stucco).quad([_[0],-.02,_[1]],[M[0],-.02,M[1]],[M[0],I,M[1]],[_[0],I,_[1]],0,-.02);const $=(M[0]+_[0])/2+j[0]*.5,X=(M[1]+_[1])/2+j[1]*.5;if(Sa($,X))continue;let he="back";for(const xe of Gt)h0(xe,$,X).d<xe.front+.6&&(he="lane");$>Te.x0&&$<Te.x1&&X>Te.z0&&X<Te.z1&&(he="pool");{const xe=X>68?C1:T1,Me=xe[0]-$,Be=xe[1]-X,C=Math.hypot(Me,Be);he==="back"&&C<30&&(Me*j[0]+Be*j[1])/C>.55&&L>2.5&&(he="pool")}const se=gt(ut[0],$,X,.6)||gt(ut[1],$,X,.8)||gt(ut[3],$,X,.8);se&&(he="back");const le=da($,X)?S1([...Object.values(n).map(xe=>xe.idx),L0,oo,a,Lo]):void 0,Pe={p:M,q:_,d:te,n:j,len:L,H:I,kind:he};let be=.2;{const xe=(M[0]+_[0])/2,Me=(M[1]+_[1])/2;for(;be<8&&Zt(xe-j[0]*be,Me-j[1]*be,V);)be+=.2}if(he==="back"&&!se&&de===oe[0]&&L>2.4){const xe=(M[0]+_[0])/2+j[0]*1.6,Me=(M[1]+_[1])/2+j[1]*1.6;let C=xe>Q0.x0-12&&xe<Q0.x1+12&&Me>Q0.z0-12&&Me<Q0.z1+12&&!Rn(p,xe,Me);for(const Q of ut)gt(Q,xe,Me,.6)&&(C=!1);C&&Di(n,Pe,Ye(v0("b"+M[0].toFixed(2)+","+M[1].toFixed(2))))}if(he==="lane"||he==="pool"){const xe=Ye(v0(M[0].toFixed(2)+","+M[1].toFixed(2)));Ci(n,Pe,xe,a),xe()<.35&&L>2&&f.push({p:M,q:_,n:j,top:Math.min(I,3.2)})}y<0||de!==oe[0]||(U||he==="lane"||he==="pool"?L>.8&&Eo(n,Pe,be/2-.05):L>.3&&Ai(n,Pe)),le==null||le()}if(U&&Math.abs(Go(V))>28&&Zt(Z,J,V)){const de=Ye(v0("ch"+Z.toFixed(1))),y=Z+(de()-.5)*1.5,M=J+(de()-.5)*1.5;Zt(y,M,V)&&Ei(n,y,M,I-.1,1.7+de()*.5)}try{n.painted.horizontal(oe[0],I,!0,void 0,oe.slice(1))}catch{}}const v=He,m=6.15,w=wt;n.painted.horizontal(It(v,0,w,-Ae-.26,Ae+.26),io,!1),Ee(n.stucco,v,0,w,-Ae-.3,Ae+.3,io,m);const{risers:g,rampLength:x,rampAcross:S}=yt.level;Ee(n.terra,v,g[2]+.04,w,-Ae,S[0],0,Ce-.001),Ee(n.terra,v,yt.level.rampLength,w,S[0],Ae,0,Ce-.001),Ee(n.terra,v,Qe.a0,Qe.a1,-Qe.hw,Qe.hw,0,Ce-.001);const k=Ce/g.length;for(let E=0;E<2;E++){const V=g[E];Ee(n.painted,v,V,g[E+1],-Ae,S[0],0,(E+1)*k-.03),Ee(n.terra,v,V+.04,g[E+1],-Ae,S[0],(E+1)*k-.03,(E+1)*k),Ee(n.painted,v,V,V+.04,-Ae,S[0],(E+1)*k-.03,(E+1)*k+.004)}Ee(n.painted,v,g[2],g[2]+.04,-Ae,S[0],0,Ce+.004);{const E=S[0],V=Ae,Z=ce(v,0,E),J=ce(v,0,V),I=ce(v,x,E),U=ce(v,x,V);n.rubber.quad([Z[0],.005,Z[1]],[J[0],.005,J[1]],[U[0],Ce,U[1]],[I[0],Ce,I[1]]),n.painted.quad([Z[0],0,Z[1]],[I[0],0,I[1]],[I[0],Ce,I[1]],[Z[0],.005,Z[1]])}const P=[];P.push(T0(v,-.3,Ae+.3,0,m,Ae-.05,1.72,.3)),P.push(T0(v,w-.3,Ae+.3,Ce-.01,m,1.15,Ce+1.42,.32));for(const[E,V]of[[w-.36,w-.3],[w+.02,w+.08]])for(const Z of[-1,1])Ee(n.painted,v,E,V,Z*1.15,Z*Ae,Ce+1.37,Ce+1.45);for(const E of[-1,1])Ee(n.painted,v,w-.36,w+.08,E*1.15-.04,E*1.15+.04,Ce+1.37,Ce+1.45);for(const E of[-1,1])Ee(n.painted,v,-.36,-.28,E*(Ae-.05),E*(Ae+.3),1.67,1.75);const z=Qe;Ee(n.stucco,v,z.a0,z.a1+.3,-z.hw-.3,-z.hw,0,3.4),Ee(n.stucco,v,z.a0,z.a1+.3,z.hw,z.hw+.3,0,3.4);const b=p0.opening/2+p0.pierWidth/2,D=Ce+p0.height,T=z.a1;for(const E of[-b,0,b]){const V=p0.pierWidth/2;Ee(n.painted,v,T-.13,T+.13,E-V,E+V,Ce,D),Ee(n.painted,v,T-.17,T+.17,E-V-.04,E+V+.04,D-.12,D)}Ee(n.painted,v,T-.14,T+.14,-z.hw,z.hw,D,D+p0.headHeight);for(const E of[-1,1]){const V=E*b/2,Z=(b-p0.pierWidth)/2;for(let J=-4;J<=4;J++){const I=V+J*(Z-.02)/4;Ee(n.ironG,v,T-.02,T+.02,I-.011,I+.011,Ce+.04,D-.08)}for(const J of[.05,.95,1.84,2.05])Ee(n.ironG,v,T-.034,T+.034,V-Z,V+Z,Ce+J,Ce+J+.045)}const W=lt,B=Ce+2.25;for(const E of[-1,1]){Ee(n.stucco,v,W.a0,W.a1+.3,E*W.hw,E*(W.hw+.3),0,B),Ee(n.painted,v,W.a0,W.a1+.3,E*(W.hw-.04),E*(W.hw+.34),B,B+.07),Ee(n.painted,v,W.a0+.3,W.a1-.3,E*W.path,E*(W.path+.1),Ce,Ce+.16);const V=ce(v,E>0?W.a0+.4:W.a1-.4,E*W.hw),Z=ce(v,E>0?W.a1-.4:W.a0+.4,E*W.hw);f.push({p:V,q:Z,n:[-v.cx*E,-v.cz*E],top:B+.05});for(let J=W.a0+.6;J<W.a1-.4;J+=.6){const[I,U]=ce(v,J,E*(W.path+W.hw)/2+E*.05);d.push({x:I,z:U,nx:v.cx*E,nz:v.cz*E,width:W.hw-W.path-.12,lane:"garden",s:J})}}Ee(n.terra,v,W.a0,W.a1+.3,-1.7,W.hw,0,Ce-.001),Ee(n.painted,v,W.a1,W.a1+.2,-1.7,W.hw,Ce,B),f.push({p:ce(v,z.a0+.2,z.hw),q:ce(v,z.a1-.2,z.hw),n:[-v.cx,-v.cz],top:3.4}),f.push({p:ce(v,z.a1-.2,-z.hw),q:ce(v,z.a0+.2,-z.hw),n:[v.cx,v.cz],top:3.4});const O=[],ae=(E,V,Z,J)=>{const[I,U]=ce(v,E,V);O.push(new y1(J,14,10).translate(I,Ce+Z,U))};for(const{side:E,along:V,width:Z,height:J,bays:I}of K1){const U=(q,L,te,j,K,H,pe)=>Ee(q,v,L,te,E*Ae-Math.max(E*j,E*K),E*Ae-Math.min(E*j,E*K),Ce+H,Ce+pe),oe=V-Z/2,de=V+Z/2,y=6.55,M=H0/2,_=I[0]-M,F=I[1]+M;for(const[q,L]of[[0,_],[I[0]+M,oe-.1],[de+.1,I[1]-M],[F,y-.44],[y+.44,w]])U(n.painted,q,L,-No-.06,0,-Ce,2.65);U(n.painted,_,F,-.025,.016,-.04,Io),U(n.painted,oe-.1,de+.1,-.3,0,J+.08,2.65),n.painted.horizontal(It(v,oe-.1,de+.1,E*Ae,E*(Ae+.27)),Ce+J+.08,!1),U(n.terra,oe-.1,de+.1,-.26,-.025,0,Io);for(const q of I){const L=q-M,te=q+M,j=No,K=Io;U(n.terra,L,te,-j-.04,-.025,0,K);const H=new j0;H.moveTo(-M,2.1),H.quadraticCurveTo(0,2.32,M,2.1),H.lineTo(M,2.65),H.lineTo(-M,2.65),H.closePath();const pe=new no(H,{depth:j+.05,bevelEnabled:!1,curveSegments:18}),[$,X]=ce(v,q,E*Ae+Math.min(E,0)*(j+.05));pe.applyMatrix4(new Lt().makeBasis(new Y(v.ax,0,v.az),new Y(0,1,0),new Y(v.cx,0,v.cz)).setPosition($,Ce,X));const he=new Le(pe,e.painted);he.castShadow=he.receiveShadow=!0,t.add(he);const se=(ne,le,Pe,be,xe,Me,Be)=>U(ne,q+le,q+Pe,be-j,xe-j,K+Me,K+Be);se(n.timberDark,-M,M,-.07,-.015,0,2.14),se(n.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const ne of[-1,1])se(n.timberDark,ne*.438-.023,ne*.438+.023,-.016,.036,0,2.045),se(n.timber,ne*.373-.036,ne*.373+.036,.007,.026,.02,1.98);for(const ne of[.02,.82,1.9])se(n.timber,-.34,.34,.007,.026,ne,ne+.08);for(let ne=0;ne<6;ne++){const le=-.33+ne*.11;se(n.timberDark,le,le+.106,.008,.017,.1,1.9)}se(n.glass,-.117,.117,.017,.02,1.23,1.49);for(const ne of[-.11,0,.11])se(n.ironG,ne-.01,ne+.01,.021,.047,1.18,1.54),se(n.ironG,-.18,.18,.04,.059,1.35+ne,1.37+ne);ae(q-.32,E*(Ae+j-.05),K+.86,.034),U(n.painted,q-.37,q+.37,-.82,-.14,K,K+.004);for(let ne=0;ne<9;ne++){const le=q-.32+.08*ne;U(n.ceramic,le-.026,le+.026,-.207,-.155,K+.004,K+.006)}for(const ne of[-1,1])for(let le=0;le<7;le++){const Pe=q+ne*.327,be=-.28-le*.08;U(n.ceramic,Pe-.026,Pe+.026,be,be+.05,K+.004,K+.006)}U(n.coir,q-.29,q+.29,-.81,-.22,K+.004,K+.019),U(n.painted,L,L+.022,-.46,-.38,1.16,1.25)}U(n.timberDark,oe-.1,de+.1,-.25,-.19,0,J+.08);for(const q of[oe,V]){const L=q+Z/2;U(n.timberDark,q+.004,L-.004,-.19,-.16,.02,J);for(const[te,j]of[[.12,.79],[.9,J-.1]]){for(const[K,H]of[[0,.134],[.017,.126]]){const pe=q+.06+K,$=L-.06-K,X=te+K,he=j-K;for(const se of[pe,$-.017])U(n.timberDark,se,se+.017,-.16,-H,X,he);for(const se of[X,he-.017])U(n.timberDark,pe+.017,$-.017,-.16,-H,se,se+.017)}U(n.timber,q+.1,L-.1,-.151,-.144,te+.04,j-.04)}}for(const q of[-.055,.055])ae(V+q,E*(Ae+.132),.85,.03);U(n.painted,y-.44,y+.44,-.3,0,0,.97),U(n.painted,y-.44,y+.44,-.3,0,2.08,2.65),U(n.terra,y-.46,y+.46,-.25,.065,.96,1),U(n.timberDark,y-.44,y+.44,-.25,-.17,1,2.08),St(n,U,y-.44,y,1,2.08,-.16),St(n,U,y,y+.44,1,2.08,-.16),U(n.ceramic,oe-.245,oe-.115,0,.016,1.53,1.66),U(n.painted,5.58,5.9,0,.012,.17,.38);for(let q=0;q<5;q++)U(n.painted,5.62,5.86,.012,.025,.21+q*.03,.223+q*.03)}const re=new Le(B0(O),e.brass);re.name="elena-brass-knobs",t.add(re);const ie=yt.signs[0],[ue,A]=ce(v,Math.min(ie.along,x-ie.width/2-.05),Ae);i.push({x:ue,z:A,y:Ce+ie.up,nx:-v.cx,nz:-v.cz,text:ie.text.join(" "),w:ie.width});const G=yt.hatch;Ee(n.painted,v,G.along-G.width/2,G.along+G.width/2,Ae-.025,Ae,G.up-G.height/2,G.up+G.height/2);for(const E of[yt.lantern.along,6.95])g1(n,v,E,io);{const E=ce(v,-.3,Ae+.3),V=ce(v,-.3,-Ae-.3),Z=V[0]-E[0],J=V[1]-E[1],I=Math.hypot(Z,J),U=[Z/I,J/I];Eo(n,{p:E,d:U,n:[U[1],-U[0]],len:I,H:m})}{const E=Kt.gateway,V=E.opening[1],Z=E.thickness/2,J=new j0;J.moveTo(-V-.16,0),J.lineTo(-V,0),J.lineTo(-V,E.archSpring),J.absellipse(0,E.archSpring,V,E.archCrown-E.archSpring,Math.PI,0,!0,0),J.lineTo(V,0),J.lineTo(V+.16,0),J.lineTo(V+.16,E.top-.13),J.quadraticCurveTo(0,E.top+.13,-V-.16,E.top-.13);const I=new no(J,{depth:E.thickness,bevelEnabled:!1,curveSegments:24});I.rotateY(Math.atan2(at.ax,at.az));const[U,oe]=ce(at,-Z,0);I.translate(U,0,oe),P.push(I);const de=new j0,y=E.top-.13;de.moveTo(-.98,y-.02),de.quadraticCurveTo(0,y+.27,.98,y-.02),de.lineTo(.98,y+.065),de.quadraticCurveTo(0,y+.355,-.98,y+.065);const M=new no(de,{depth:.42,bevelEnabled:!1,curveSegments:24}),[_,F]=ce(at,-.21,0);M.rotateY(Math.atan2(at.ax,at.az)).translate(_,0,F),P.push(M);for(const[$,X,he]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const se=he/2;Ee(n.ironB,at,$-se,$+se,X-se,X+se,0,.004),Ee(n.rubber,at,$-se+.011,$+se-.011,X-se+.011,X+se-.011,.004,.007),Ee(n.ironB,at,$-.016,$+.016,X-.04,X+.04,.007,.009)}for(const $ of E.points){const X=We(at,$[0],$[1])[1],he=Math.sign(X),se=(C,Q,Se,Re,Ne,it,Ut)=>Ee(C,at,Q,Se,Math.min(Re*he,Ne*he),Math.max(Re*he,Ne*he),it,Ut);se(n.stucco,-Z,Z,V+.15,Math.abs(X),0,E.height),se(n.painted,-Z-.025,Z+.025,V+.14,Math.abs(X),1.99,2.06);for(let C=0;C<=8;C++){const Q=-.9+.091*C,Se=C===0||C===8?.018:.009;se(n.ironG,Q-Se,Q+Se,V-.044,V-.016,.045,1.99)}for(const C of[.045,.26,1.01,1.78,1.96])se(n.ironG,-.92,-.15,V-.05,V,C,C+.032);for(const C of[.23,1.54])se(n.ironB,-.22,-.1,V-.06,V+.04,C,C+.07);const ne=he>0?1.36:1.15;se(n.painted,.13,8.75,ne,ne+.18,0,he>0?2.78:1.88),se(n.painted,.13,8.75,ne-.025,ne+.205,1.87,1.94);const le=he>0?2.55:1.02,Pe=he>0?1.62:1.07;se(n.timberDark,le,le+Pe,ne-.03,ne,.62,2.02);for(let C=0;C<28;C++)se(n.timber,le,le+Pe,ne-.045,ne-.03,.63+C*.049,.67+C*.049);se(n.painted,le-.065,le+Pe+.065,ne-.22,ne,.51,.6),se(n.terra,le-.08,le+Pe+.08,ne-.24,ne,.6,.635);for(let C=0;C<=12;C++){const Q=le+Pe*C/12;se(n.ironG,Q-.011,Q+.011,ne-.212,ne-.19,.63,2.07)}for(const C of[.7,1.46,2.04]){se(n.ironG,le,le+Pe,ne-.22,ne-.18,C,C+.028);for(const Q of[le,le+Pe])se(n.ironG,Q-.012,Q+.012,ne-.2,ne,C,C+.028)}for(const C of[1.3,2.2,4.7,5.6,6.5,7.4])se(n.painted,C-.4,C+.4,.79,ne,0,.31),se(n.coir,C-.36,C+.36,.84,ne-.05,.31,.32);const[be,xe]=ce(at,.16,he*1.01),[Me,Be]=ce(at,.16,he*2.38);f.push({p:[be,xe],q:[Me,Be],n:[-at.ax,-at.az],top:2.42,base:1.65})}const q=x1.walls.find($=>$.id==="elena-north-corner-patio-wall");for(let $=0;$<2;$++){const X=q.points[$],he=q.points[$+1],se=Math.hypot(he[0]-X[0],he[1]-X[1]),ne=[(he[0]-X[0])/se,(he[1]-X[1])/se],le=[ne[1],-ne[0]],Pe={p:X,d:ne,n:le,H:q.height},be=z0(Pe);be(n.stucco,$===1?.012:-.12,se,-q.thickness,0,0,q.height),be(n.painted,-.14,se+.14,-q.thickness-.03,.04,q.height,q.height+.065);const xe=(Me,Be=0)=>[X[0]+Me*ne[0]+Be*le[0],X[1]+Me*ne[1]+Be*le[1]];if($)ys(n,be,mo.lamp.at,mo.lamp.y-.33,a,Pe);else{const{centre:Me,y:Be,tileW:C,words:Q,gap:Se}=mo.sign,[Re,Ne]=xe(Me-.04);i.push({x:Re,z:Ne,y:Be,nx:le[0],nz:le[1],text:Q.join(" "),w:Q.join("").length*C+2*Se});const it=q.doors[0],Ut=Math.hypot(it.at[0]-X[0],it.at[1]-X[1]);for(let d0=0;d0<10;d0++){const Ot=Ut+it.width*(d0/10-.5);be(n.timberDark,Ot,Ot+it.width/10-.003,0,.046,0,it.height)}be(n.ironB,Ut-.07,Ut-.035,.04,.1,1.07,1.14)}for(const Me of mo.climbers.filter(Be=>Be.segment===$))f.push({p:xe(Me.from),q:xe(Me.to),n:le,top:Me.base+Me.height-.17,base:Me.base,stemAt:$===0?.36:void 0})}const L=Ct.doorWidth/2;Ee(n.painted,l,-2.5/2,Ct.wallWidth/2,-.09,.09,0,Ct.wallHeight+Ct.rise);for(const $ of Ct.steps){Ee(n.painted,l,-$.width/2,$.width/2,$.front,$.back,0,$.top-.02);for(let X=0;X<6;X++){const he=$.width*(X/6-.5);Ee(n.terra,l,he,he+$.width/6-.004,$.front,$.back-.004,$.top-.02,$.top)}}for(let $=0;$<9;$++){const X=L*(2*$/9-1);Ee(n.timberDark,l,X,X+2*L/9-.003,-.115,-.086,Ct.rise,Ct.rise+Ct.doorHeight)}for(const $ of[-L-Ct.frame.width,L])Ee(n.painted,l,$,$+Ct.frame.width,-.15,.1,0,2.36);Ee(n.painted,l,-.55,.55,-.19,.14,2.35,2.425),Ee(n.ironB,l,.21,.27,-.165,-.11,1.31,1.37);const te=x1.walls.find($=>$.id==="cervantes-north-garden-wall-west"),[j,K]=te.points,H=tt(K,[j[0]-K[0],j[1]-K[1]]),pe=Math.hypot(j[0]-K[0],j[1]-K[1]);Ee(n.painted,H,0,pe,-.11,.11,0,te.height+qe),Ee(n.painted,H,0,pe,-.14,.14,te.height+qe,te.height+qe+.065);for(const $ of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])f.push({p:ce(H,$,-.13),q:ce(H,$+2.12,-.13),n:[-H.cx,-H.cz],top:2.75,base:1.25});for(const $ of[-.535,-.175])Ee(n.ironB,nt,-1.015,-.665,$-.175,$+.175,0,.004),Ee(o,nt,-1.004,-.676,$-.164,$+.164,.004,.006);f0.forEach(($,X)=>{const he=qe*(X+1)/f0.length;Ee(n.painted,nt,$,f0[X+1]??ht,.02,.78,0,he-.005),Ee(o,nt,$-.016,$+.095,.01,.78,he-.043,he+.004)})}xi(n,e,t,i,f);const N=et,fe=6.05;Ee(n.stucco,N,Pt,ft,-Ve-.3,-Ve,0,fe),Ee(n.stucco,N,Pt,ft,Ve,Ve+.3,0,fe),Ee(n.painted,N,Pt,ft,-Ve,Ve,Rt,Rt+.25),Ee(n.stucco,N,Pt,ft,-Ve-.3,Ve+.3,fe-.2,fe),n.soffit.horizontal(It(N,Pt,ft,-Ve,Ve),Rt,!1),P.push(T0(N,Pt-.3,Ve+.3,0,fe,Ve-.1,qe+1.48,.3)),P.push(T0(N,ft-.3,Ve+.3,0,fe,1.1,qe+1.73,.3));{const[E,V]=ce(N,3.4,0);g1(n,N,3.4,Rt),r.push({x:E,y:Rt-.39,z:V}),a.push({x:E,y:Rt-.39,z:V,hanging:!0});const Z=ce(N,Pt-.3,-Ve-.3),J=ce(N,Pt-.3,Ve+.3),I=J[0]-Z[0],U=J[1]-Z[1],oe=Math.hypot(I,U),de=[I/oe,U/oe];Eo(n,{p:Z,d:de,n:[de[1],-de[0]],len:oe,H:fe});const y=ce(N,1.68,Ve-.01);i.push({x:y[0],y:qe+1.74,z:y[1],nx:-N.cx,nz:-N.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const M of[-1,1]){const _=(F,q,L,te,j,K,H)=>Ee(F,N,q,L,M*Ve-Math.max(M*te,M*j),M*Ve-Math.min(M*te,M*j),qe+K,qe+H);_(n.painted,Pt,7.1,0,.045,0,.14),_(n.timberDark,2.24,3.96,0,.084,0,2.3),_(n.painted,2.18,4.02,0,.26,0,.095),_(n.terra,2.23,3.97,.08,.24,.095,.11);for(const F of[2.33,3.11]){_(n.timber,F,F+.76,.084,.11,.11,2.22);for(const[q,L]of[[.2,.86],[.97,2.13]])_(n.timberDark,F+.08,F+.68,.11,.132,q,L),_(n.timber,F+.11,F+.65,.132,.145,q+.035,L-.035)}for(const F of[3.02,3.16])_(n.ironB,F,F+.034,.11,.19,.92,.98);_(n.timberDark,5.13,5.91,0,.035,1,2.08);for(let F=0;F<18;F++)_(n.timber,5.16,5.88,.035,.056,1.04+.055*F,1.08+.055*F);_(n.terra,5.08,5.96,0,.13,.96,1)}}{const E=Gt.find(F=>F.id==="miguel-inner"),V=E.pts[E.pts.length-2],Z=E.pts[E.pts.length-1],J=tt(V,[Z[0]-V[0],Z[1]-V[1]]),I=Math.hypot(Z[0]-V[0],Z[1]-V[1]);P.push(T0(J,I-.6,2.6,0,3.6,.85,qe+2,.35));for(const F of[-1,1]){const q=(j,K,H,pe,$,X,he)=>Ee(j,Ke,K,H,F>0?pe:-$,F>0?$:-pe,qe+X,qe+he);q(n.painted,-.36,bt-.94,1.27,1.55,0,3.4),q(n.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const j of[1.14,1.85]){for(const[K,H]of[[.12,.84],[.95,2.15]])q(n.timber,j,j+.65,1.18,1.2,K,H);q(n.ironB,j+.53,j+.58,1.13,1.19,.89,.95)}q(n.painted,1.03,2.63,1.03,1.265,0,.08);const L=ce(Ke,bt-1,F*.54),te=ce(Ke,bt-1,F*1.7);f.push({p:L,q:te,n:[-Ke.ax,-Ke.az],top:3.28,base:2.48})}n.soffit.horizontal(It(Ke,-.35,bt,-1.27,1.27),Rt,!1),Ee(n.painted,Ke,-.35,bt,-1.4,1.4,Rt,Rt+.24);for(const F of[2.55,7.35])g1(n,Ke,F,Rt);for(const F of[-1,1]){const q=1.27*F,L=Math.min(q,q-F*.05),te=Math.max(q,q-F*.05);Ee(n.timberDark,Ke,6.35,7.26,L,te,qe,qe+2.14);for(let j=0;j<3;j++)Ee(n.timber,Ke,6.43,7.18,L-.02,te+.02,qe+.16+j*.63,qe+.71+j*.63)}P.push(T0(Ke,bt-1.18,1.55,0,4,1.05,qe+1.68,.24));const U=ce(J,I-.6,2.6),oe=ce(J,I-.6,-2.6),de=oe[0]-U[0],y=oe[1]-U[1],M=Math.hypot(de,y),_=[de/M,y/M];Eo(n,{p:U,d:_,n:[_[1],-_[0]],len:M,H:3.6})}const we=(E,V)=>{const[Z,J]=We(nt,E,V);return Z>-.95&&Z<4.3&&J<0},me=(E,V)=>Rn(p,E,V),De=(E,V)=>gt(ut[1],E,V,.35)||gt(ut[2],E,V,.35)||gt(ut[3],E,V,.35)||gt(ut[0],E,V,.1);for(const E of Gt){let V=0;for(let Z=0;Z+1<E.pts.length;Z++){const J=E.pts[Z],I=E.pts[Z+1],U=Math.hypot(I[0]-J[0],I[1]-J[1]),oe=[(I[0]-J[0])/U,(I[1]-J[1])/U];for(const de of[-1,1]){const y=[-oe[1]*de,oe[0]*de],M=.3;let _=null,F=null;const q=te=>{if(_===null)return;const j=_,K=te,H=J[0]+oe[0]*((j+K)/2)+y[0]*(E.hw+.06),pe=J[1]+oe[1]*((j+K)/2)+y[1]*(E.hw+.06),$=cs(H,pe);if(E.id==="cervantes"&&de>0&&(Z===2||Z===1&&j>U-1.3)){_=null;return}if(E.id==="cervantes"&&Z===2){const X=(se,ne,le)=>[J[0]+oe[0]*se+y[0]*ne,le,J[1]+oe[1]*se+y[1]*ne],he=[j,...j<ht&&K>ht?[ht]:[],K];for(let se=1;se<he.length;se++){const ne=he[se-1],le=he[se],Pe=.18+qe*Math.min(1,ne/ht),be=.18+qe*Math.min(1,le/ht),xe=de>0?.75:.87,Me=1.62-xe;n.painted.quad(X(ne,xe,Pe),X(ne,Me,Pe),X(le,Me,be),X(le,xe,be)),n.painted.quad(X(ne,xe,0),X(ne,xe,Pe),X(le,xe,be),X(le,xe,0)),n.painted.quad(X(le,Me,0),X(le,Me,be),X(ne,Me,Pe),X(ne,Me,0))}_=null;return}n.painted.obox(H,pe,oe[0],oe[1],K-j,.12,0,$+.2),_=null},L=te=>{if(F===null)return;const j=F,K=te;if(K-j>.5){const H=E.front+.13,pe=J[0]+oe[0]*((j+K)/2)+y[0]*H,$=J[1]+oe[1]*((j+K)/2)+y[1]*H,X=E.id==="cervantes"&&M1(pe,$)?S1([n.stucco.idx,n.painted.idx]):void 0,he=1.85;n.stucco.obox(pe,$,oe[0],oe[1],K-j,.26,-.02,he),n.painted.obox(pe,$,oe[0],oe[1],K-j+.02,.32,he,he+.06),n.painted.obox(pe,$,oe[0],oe[1],K-j,.2,he+.06,he+.12),X==null||X();const se=[J[0]+oe[0]*j+y[0]*E.front,J[1]+oe[1]*j+y[1]*E.front],ne=[J[0]+oe[0]*K+y[0]*E.front,J[1]+oe[1]*K+y[1]*E.front];f.push({p:se,q:ne,n:[-y[0],-y[1]],top:he+.1})}F=null};for(let te=0;te<U;te+=M){const j=te+M/2,K=J[0]+oe[0]*j+y[0]*(E.hw+.06),H=J[1]+oe[1]*j+y[1]*(E.hw+.06);let pe=!me(K,H)&&!De(K,H);for(const Re of Gt)Re!==E&&h0(Re,K,H).d<Re.hw+.1&&(pe=!1);for(const Re of ut)gt(Re,K,H,.05)&&(pe=!1);K>Te.x0&&K<Te.x1&&H>Te.z0&&H<Te.z1&&(pe=!1);const $=E.id==="pool-link"||E.id==="elena-north"&&j<ss+8.8,X=E.id==="cervantes"&&de>0&&Math.abs(We(l,K,H)[0])<.72,he=E===rs||E===Y1&&(Z>0||j>29.6||j<(de>0?18.6:10)),se=E.id==="cervantes"&&de<0&&we(K,H);(X||$||he||se)&&(pe=!1);const ne=E.id==="cervantes"&&M1(K,H);pe&&!ne&&_===null&&(_=te),(!pe||ne)&&q(te);const le=J[0]+oe[0]*j+y[0]*(E.front+.15),Pe=J[1]+oe[1]*j+y[1]*(E.front+.15);let be=!me(le,Pe)&&!De(le,Pe)&&!I1(le,Pe,.3);for(const Re of Gt)Re!==E&&h0(Re,le,Pe).d<Re.front+.05&&(be=!1);Math.hypot(le+145.08,Pe-52.69)<3.3&&(be=!1),(he||se||$||E.id==="elena-north"&&de>0&&j>33||E.id==="cervantes"&&de>0&&V+j>12.5)&&(be=!1),be&&F===null&&(F=te),be||L(te);const xe=(E.hw+.15+E.front)/2,Me=J[0]+oe[0]*j+y[0]*xe,Be=J[1]+oe[1]*j+y[1]*xe,[C,Q]=We(nt,Me,Be);!(C>-.8&&C<4.2&&Q<-.7&&Q>-3)&&pe&&!me(Me,Be)&&!I1(Me,Be,.1)&&Math.round(j/M)%2===0&&d.push({x:Me,z:Be,nx:y[0],nz:y[1],width:E.front-E.hw-.2,lane:E.id,s:V+j})}q(U),L(U)}V+=U}}n.painted.obox((Te.x0+Te.x1)/2,Te.z1+.1,1,0,Te.x1-Te.x0,.2,0,.5);const ge=(E,V,Z=!0,J="")=>{if(!E.vertexCount)return;const I=new Le(E.build(),V);I.castShadow=Z,I.receiveShadow=!0,I.name=J,t.add(I)};ge(s,ds(),!0,"eva-whitewash"),ge(n.stucco,e.stucco,!0,"stucco"),ge(n.painted,e.painted,!0,"painted"),ge(n.glass,e.glass,!1,"glass"),ge(n.timber,e.timber,!0,"timber"),ge(n.timberDark,e.timberDark,!0,"timberDark"),ge(n.ironG,e.ironGreen,!0,"ironG"),ge(n.ironB,e.ironBlack,!0,"ironB"),ge(n.terra,e.terracotta,!0,"terra"),ge(n.eaveClay,e.pot,!0,"eave-course"),ge(n.roof,e.roof,!0,"roof"),ge(n.soffit,e.painted,!1,"soffit"),ge(n.lantern,e.lanternPane,!1,"lantern"),ge(n.pane,e.lanternPane,!1,"lantern-panes");{const E=new y1(.032,12,8);for(const V of r){const Z=new Le(E,e.bulb);Z.position.set(V.x,V.y,V.z),Z.scale.set(1,1.35,1),t.add(Z)}}if(L0.length){const E=new Le(B0(L0),e.ironBlack);E.castShadow=!0,E.receiveShadow=!0,E.name="lantern-iron",t.add(E)}if(oo.length){const E=new Le(B0(oo),e.terracotta);E.castShadow=!0,E.receiveShadow=!0,E.name="tile-mouths",t.add(E)}ge(o,e.junctionStone,!0,"elena-inserts"),ge(n.ceramic,e.ceramicBlue,!1,"ceramic"),ge(n.awning,e.awning,!0,"awnings"),ge(n.shutterG,e.timberGreen,!0,"shutters-green"),ge(n.coir,e.coir,!1,"doormats"),ge(n.hose,e.hose,!0,"hose"),ge(n.rubber,e.rubber,!1,"rubber");for(const[E,V]of P.entries()){const Z=new Le(V,E<2?e.painted:e.stucco);Z.castShadow=!0,Z.receiveShadow=!0,t.add(Z)}{const[E,V]=ce(He,wt/2,0),[Z,J]=ce(et,ft/2,0),I=oe=>Math.min(Math.hypot(oe[0]-E,oe[1]-V),Math.hypot(oe[0]-Z,oe[1]-J)),U=Lo.slice().sort((oe,de)=>I(oe)-I(de)).slice(0,24);ze.uStains.value.forEach((oe,de)=>U[de]?oe.set(U[de][0],U[de][1],U[de][2],U[de][3]):oe.set(0,0,0,0))}return{group:t,masses:p,lanterns:a,climbers:f,beds:d,signs:i,bulbs:r}}function qi(){return{stucco:bn(),stuccoWarm:bn(new ke(1,.97,.92),"stuccoWarm"),painted:qr(),glass:Fr(),timber:So(new ke(.3,.15,.07),"timber"),timberDark:So(new ke(.16,.085,.045),"timberDark"),timberBench:So(new ke(.11,.07,.045),"timberBench"),ironGreen:R1(new ke(.035,.085,.055),"ironGreen"),ironBlack:R1(new ke(.018,.018,.02),"ironBlack"),terracotta:Ir(),rubber:_r(),roof:Lr(),leaves:u1("leaves",.72),bracts:u1("bracts",.6),fronds:u1("fronds",.5),bark:yn(),palmBark:yn(new ke(.24,.19,.13),"palmbark"),pot:Wr(),ceramicBlue:Vo(null,new ke(.55,.62,.78),"ceramicBlue"),ceramicWhite:Vo(null,new ke(.8,.8,.76),"ceramicWhite"),coping:Nr(),steel:Br(),poolTile:Hr(),awning:jr(),lantern:Mn(7),lanternPane:Or(),bulb:Mn(55),foliageCore:Vr(),brass:Ur(),lawnLime:Fe({key:"elena-rim",surface:`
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
}`}),junctionStone:Fe({key:"elena-aggregate",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise(wp*410.);
  float stone = smoothstep(.20,.66,vnoise(wp*295.));
  s.albedo = mix(vec3(.138,.127,.11),vec3(.66,.64,.58),stone)*(.82+.40*grit);
  s.rough=.94;
  s.height=.001*(grit+stone);
  return s;
}`}),lawn:Fe({key:"elena-turf",uniforms:{uPoolPlan:{value:ns()}},surface:`
${os}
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
}`}),cushion:D0(new ke(.72,.68,.6),"cushion"),lounger:D0(new ke(.75,.74,.72),"loungerframe"),lifeRing:D0(new ke(.75,.12,.06),"lifering"),lifeRingWhite:D0(new ke(.8,.8,.78),"liferingw"),soil:D0(new ke(.12,.08,.05),"soil"),timberGreen:So(new ke(.035,.11,.06),"timberGreen"),coir:Yr(),hose:D0(new ke(.03,.22,.06),"hose"),soilMound:Xr()}}function Gi(e,o,t){const{water:s,id:n}=o,r=new Ge,a=new Ge,f=new Ge;f.horizontal(s,kr);const d=s.map(([i,u],c)=>{const[p,h]=s[(c+s.length-1)%s.length],[v,m]=s[(c+1)%s.length],w=Math.hypot(m-h,v-p);return(g,x)=>[i+(m-h)*g/w,x,u-(v-p)*g/w]});let l=0;for(let i=0;i<s.length;i++){const u=(i+1)%s.length,c=d[i],p=d[u],h=l+Math.hypot(s[i][0]-s[u][0],s[i][1]-s[u][1]);a.quadUV(c(0,-.4),p(0,-.4),p(0,0),c(0,0),[l,-.4],[h,-.4],[h,0],[l,0]);const v=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let m=1;m<v.length;m++){const w=v[m-1],g=v[m];r.quadUV(c(...w),p(...w),p(...g),c(...g),[l,0],[h,0],[h,.03],[l,.03])}l=h}for(const[i,u,c]of[[a,t.poolTile,"mosaic"],[r,t.coping,"coping"],[f,$r(o),"water"]]){const p=new Le(i.build(),u);p.name=n+"-"+c,p.receiveShadow=!0,p.castShadow=c==="coping",e.add(p)}}function Ii(e,o){const t=new zt;t.name="pool-gardens";const s=[];for(const c of o)Gi(t,c,e);const n=[],r=(c,p=.022)=>{const h=new Xs(c.map(v=>new Y(...v)));n.push(new Ks(h,c.length*7,p,10,!1))},a=(c,p)=>{n.push(new qt(.055,.07,.028,16).translate(c,.014,p))};function f(c,p,h){const[v,m]=h,w=p[0]-c[0],g=p[1]-c[1],x=Math.hypot(w,g);for(const S of[-1,1]){const[k,P]=S<0?c:p,z=v+w*S/2,b=m+g*S/2;a(k,P),r([[k,0,P],[k,.59,P],[(k+z)/2,.79,(P+b)/2],[z,.56,b],[z,-.96,b]]),s.push({x:k,z:P,r:.09})}for(const S of[-.12,-.44,-.76])n.push(new so(x,.028,.1).rotateY(-Math.atan2(g,w)).translate(v,S,m))}for(const c of o)for(const p of c.ladders??[])f(...p);for(const{steps:c}of o){if(!c)continue;const{start:[p,h],forward:[v,m]}=c;for(const w of[-.35,.35]){const g=(S,k)=>[p+S*v-w*m,k,h+S*m+w*v],x=g(-.35,0);a(x[0],x[2]),r([x,g(-.35,.68),g(-.21,.86),g(.12,.8),g(.95,.39),g(1.11,.21),g(1.11,-.74)]),s.push({x:x[0],z:x[2],r:.08})}}for(const[c,p]of o.flatMap(h=>h.showers??[]))a(c,p),r([[c,0,p],[c,1.8,p],[c-.03,1.99,p],[c-.19,2.13,p],[c-.33,2.13,p],[c-.36,2.09,p]],.024),n.push(new qt(.031,.068,.046,20).translate(c-.36,2.07,p)),n.push(new qt(.027,.03,.07,16).rotateZ(Math.PI/2).translate(c-.041,1.04,p)),s.push({x:c,z:p,r:.07});const d=[],l=[];for(const[c,p]of o.flatMap(h=>h.covers??[]))d.push(new qt(.14,.14,.008,48).translate(c,.004,p)),l.push(new qt(.012,.012,.003,12).translate(c+.08,.009,p));for(const[c,p]of o.flatMap(h=>h.drains??[])){const h=new Ge;h.box(c-.19,0,p-.19,c+.19,.006,p+.19),d.push(h.build()),l.push(new qt(.15,.15,.006,48).translate(c,.009,p));for(const v of[.054,.079,.104,.129])n.push(new vo(v,.004,6,48).rotateX(Math.PI/2).translate(c,.013,p));for(let v=0;v<4;v++)n.push(new so(.27,.005,.008).rotateY(v*Math.PI/4).translate(c,.014,p));n.push(new qt(.042,.042,.01,24).translate(c,.015,p))}for(const[c,p]of[[d,e.coping],[l,e.ironBlack]]){if(!c.length)continue;const h=new Le(B0(c),p);h.receiveShadow=!0,t.add(h)}const i=[],u=[];for(const{centre:c,rings:p}of o)for(const[h,v]of p??[]){const m=Math.atan2(c[0]-h,c[1]-v);a(h,v),n.push(new qt(.025,.031,1.23,12).translate(h,.615,v));const w=g=>g.translate(0,0,.104).rotateY(m).translate(h,.92,v);n.push(new so(.042,.04,.21).rotateY(m).translate(h+.08*Math.sin(m),1.135,v+.08*Math.cos(m))),i.push(w(new vo(.287,.064,14,56)));for(let g=0;g<4;g++)u.push(w(new vo(.287,.066,14,6,.32).rotateZ(g*Math.PI/2-.16))),u.push(w(new vo(.351,.006,6,16,Math.PI/2).rotateZ(g*Math.PI/2)));s.push({x:h,z:v,r:.13})}for(const[c,p]of[[n,e.steel],[i,e.lifeRing],[u,e.lifeRingWhite]]){if(!c.length)continue;const h=new Le(B0(c),p);h.castShadow=h.receiveShadow=!0,t.add(h)}return{group:t,obstacles:s}}function _i(e){const{group:o,obstacles:t}=Ii(e,[Zo,Jo]),s=new Ge,n=new Ge;s.box(-.55,0,-.45,.55,.51,.45),s.box(-.575,.51,-.475,.575,.57,.475);for(const r of[-1,1]){const a=r*.265;n.box(a-.235,.048,.45,a+.235,.477,.454);for(let f=0;f<10;f++)s.box(a-.228,.062+.04*f,.454,a+.228,.09+.04*f,.472);n.box(a-.02,.38,.471,a+.02,.42,.485)}for(const[r,a]of[[s,e.painted],[n,e.ironBlack]]){const f=new Le(r.build(),a);f.position.set(-171.28,0,19.6),f.rotation.y=40.1*Math.PI/180,f.castShadow=f.receiveShadow=!0,o.add(f)}return t.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:t}}function Li(e,o){const s=Math.max(96,Math.round(512/o*.22)),n=document.createElement("canvas");n.width=512,n.height=s;const r=n.getContext("2d");r.fillStyle="#e9e6dc",r.fillRect(0,0,512,s);const a=Math.max(1,Math.round(o/.15));r.strokeStyle="rgba(120,120,110,0.55)",r.lineWidth=2;for(let d=1;d<a;d++)r.beginPath(),r.moveTo(d/a*512,0),r.lineTo(d/a*512,s),r.stroke();if(r.strokeStyle="#1d3f8f",r.lineWidth=s*.06,r.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),r.fillStyle="#1d3f8f",r.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",r.textAlign="center",r.textBaseline="middle",r.fillText(e,512/2,s*.54,512*.86),e==="CALLE ELENA 18 36"){r.clearRect(0,0,512,s);let d=0;for(const l of e.split(" ")){const i=l.length*34;r.fillStyle="#14181e",r.fillRect(d,15,i,66),r.fillStyle="#faf9ed",r.font="bold 44px Georgia, serif",r.fillText(l,d+i/2,50,i-6),d+=i+12}}if(e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const d=e.includes("MIGUEL"),l=512/e.length;r.clearRect(0,0,512,s),r.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...e].forEach((i,u)=>{i!==" "&&(r.fillStyle=d?"#181923":"#fffced",r.fillRect(u*l+1,0,l-2,s),r.fillStyle=d?"#fffced":"#171827",r.fillText(i,(u+.5)*l,s*.54,l-5))})}const f=new V1(n);return f.colorSpace=Vn,f.anisotropy=4,f}function To(e,o=18){return new $n(e.map(([t,s])=>new st(t,s)),o)}function Fi(e,o){const t=new zt;t.name="props";const s=[],n=[];for(const i of o.signs){const u=i.text.length<=3?.18:.22,c=new Zs(i.w,u),p=Vo(Li(i.text,i.w),new ke(.8,.8,.76),"sign-"+i.text.replace(/\s/g,"")),h=new Le(c,p);h.position.set(i.x+i.nx*.012,i.y,i.z+i.nz*.012),h.lookAt(i.x+i.nx,i.y,i.z+i.nz),t.add(h)}const r=To([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),a=To([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),f=To([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),d=To([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),l=(i,u,c,p,h="none",v=!1)=>{const m=new Le(v?f:p?r:a,v?e.ceramicBlue:e.pot);m.position.set(i,u+.03,c);const w=new Le(d,e.pot);w.position.set(i,u,c),w.scale.setScalar(p?1:.7),w.receiveShadow=!0,t.add(w),m.rotation.y=i*3.1,m.castShadow=!0,m.receiveShadow=!0,t.add(m);const g=p?.5:v?.55:.31;s.push({x:i,y:u+g+(p?.45:.26),z:c,r:p?.48:.28,n:p?520:180,flower:h}),n.push({x:i,z:c,r:p?.38:.25})};for(const i of[-1,1]){const[u,c]=ce(He,8.25,i);l(u,Ce,c,!0)}for(const[i,u]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[c,p]=ce(He,i,u);l(c,Ce,p,!1);for(let h=0;h<3;h++){const[v,m]=ce(He,i+.24*h,u);s.push({x:v,y:Ce+.81+h*.23+(u>0?.12:0),z:m,r:.34+.03*h,n:235})}}for(const[i,u,c]of[[1.78,-Ve+.35,!0],[1.68,Ve-.35,!0],[5.6,-Ve+.3,!1]]){const[p,h]=ce(et,i,u);l(p,qe,h,c,"none",!c)}for(const i of[-1,1]){const[u,c]=ce(Ke,bt-1.72,i*.86);l(u,qe,c,!1,"red")}for(const[i,u]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])l(i,0,u,!1,"red");{const i=new Ge,[u,c]=ce(et,5.75,Ve-.28),p=et.ax,h=et.az;for(let m=-2;m<=2;m++)i.obox(u+et.cx*m*.082,c+et.cz*m*.082,p,h,1.5,.074,.42,.46);for(const m of[.55,.67,.79])i.obox(u+et.cx*.17,c+et.cz*.17,p,h,1.5,.045,m,m+.105);for(const m of[-.65,.65])i.obox(u+p*m,c+h*m,p,h,.06,.4,0,.42),i.obox(u+p*m+et.cx*.17,c+h*m+et.cz*.17,p,h,.05,.05,.42,.9);const v=new Le(i.build().translate(0,qe,0),e.timberBench);v.castShadow=!0,v.receiveShadow=!0,t.add(v),n.push({x:u+p*.5,z:c+h*.5,r:.35},{x:u-p*.5,z:c-h*.5,r:.35})}return{group:t,balls:s,obstacles:n}}const ji=`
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
}`,Wi=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function Ni(e){const o=new zt;o.name="motes";const t=[];for(const n of e){const r=new Float32Array(n.n*3),a=new Float32Array(n.n*4);for(let h=0;h<n.n;h++)a[h*4]=Math.random(),a[h*4+1]=Math.random(),a[h*4+2]=Math.random(),a[h*4+3]=Math.random();const f=new Wt;f.setAttribute("position",new en(r,3)),f.setAttribute("aSeed",new en(a,4));const d=n.a1-n.a0,l=n.c1-n.c0,i=new N1({vertexShader:ji,fragmentShader:Wi,uniforms:{uTime:ze.uTime,uSunColor:ze.uSunColor,tShadow:{value:null},uShadowMat:{value:new Lt},uBoxMin:{value:new Y(0,n.y0,0)},uBoxSize:{value:new Y(d,n.y1-n.y0,l)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:Js,depthWrite:!1,transparent:!0}),u=new Qs(f,i);u.frustumCulled=!1;const[c,p]=ce(n.f,n.a0,n.c0);u.matrixAutoUpdate=!1,u.matrix.makeBasis(new Y(n.f.ax,0,n.f.az),new Y(0,1,0),new Y(n.f.cx,0,n.f.cz)),u.matrix.setPosition(c,0,p),u.renderOrder=20,o.add(u),t.push(i)}return{group:o,bind:(n,r)=>{const a=n.shadow.map;for(const f of t)f.uniforms.tShadow.value=a?a.texture:null,f.uniforms.uShadowMat.value.copy(n.shadow.matrix),f.uniforms.uPx.value=r,f.uniforms.uBias.value=Math.abs(n.shadow.bias)*1.5+3e-4,f.visible=!!a}}}async function Ui(e,o,t){const s=new zt;s.name="world";const n=qi(),r=()=>new Promise(A=>setTimeout(A,0));o(.05,"Laying the terracotta");const a=Gr(Qr(ti)),f=new Le(li(gs),a);f.receiveShadow=!0,f.name="ground",s.add(f);{const A=new Wt,G=[[1,wt,-Ae,.12],[yt.level.rampLength,wt,.12,Ae],[wt,Qe.a1,-Qe.hw,Qe.hw],[lt.a0,lt.a1+.3,-1.7,lt.hw]],N=[],fe=[];for(const[De,ge,E,V]of G){const Z=N.length/3;for(const[J,I]of[[De,E],[ge,E],[ge,V],[De,V]]){const[U,oe]=ce(He,J,I);N.push(U,Ce,oe)}fe.push(Z,Z+2,Z+1,Z,Z+3,Z+2)}if(A.setAttribute("position",new Ze(N,3)),A.setAttribute("normal",new Ze(N.map((De,ge)=>ge%3===1?1:0),3)),A.setAttribute("uv",new Ze(new Array(N.length/3*2).fill(0),2)),A.setIndex(fe),A.computeVertexNormals(),A.getAttribute("normal").getY(0)<0){for(let De=0;De<fe.length;De+=3)[fe[De+1],fe[De+2]]=[fe[De+2],fe[De+1]];A.setIndex(fe),A.computeVertexNormals()}const me=new Le(A,a);me.receiveShadow=!0,s.add(me)}await r();const d=new Ge,l=(A,G,N,fe,we,me,De=me)=>{const ge=(E,V,Z)=>{const[J,I]=ce(A,E,V);return[J,Z,I]};d.quad(ge(G,fe,me),ge(G,we,me),ge(N,we,De),ge(N,fe,De))},i=-1.075;l(nt,0,ht,i,.02,0,qe);const[u,c]=ce(nt,0,i),[p,h]=ce(nt,ht,i),v=[-nt.cx,0,-nt.cz];d.tri(d.vertex([u,0,c],v,0,0),d.vertex([p,qe,h],v,ht,qe),d.vertex([p,0,h],v,ht,0)),f0.forEach((A,G)=>l(nt,A,f0[G+1]??ht,.02,.77,qe*(G+1)/f0.length)),s.add(mi(n,a)),s.add(ui(n)),s.add(ci(n,a)),s.add(di(n,t.foliageDensity)),l(nt,ht,Yn,-1.12,1.12,qe);const m=(A,G=!1)=>{const N=De=>We(nt,...ce(et,De,A))[1],fe=G?ft:(-1.12-N(0))/(N(1)-N(0)),[we,me]=ce(et,fe,A);return[we,qe+(G?.001:0),me]};d.quad(m(-Ve),m(Ve),m(Ve,!0),m(-Ve,!0)),l(kt,0,_e.end,-.64,_e.across[0],0,.5),_e.risers.forEach((A,G)=>l(kt,A+g0,_e.risers[G+1]??_e.end,_e.across[0],_e.across[1],.5*(G+1)/_e.risers.length)),s.add(gi(n));const w=Gt.find(A=>A.id==="miguel-inner");for(let A=1;A<w.pts.length;A++){const[G,N]=w.pts[A-1],[fe,we]=w.pts[A],me=tt([G,N],[fe-G,we-N]);l(me,-.07,Math.hypot(fe-G,we-N)+.07,-1.15,1.15,qe+5e-4*A)}const g=(A,G)=>{const[N,fe]=ce(Ke,-.35,A);if(G)return[N,qe+.002,fe];const me=(-1.5-We(rt,N,fe)[1])/(Ke.ax*rt.cx+Ke.az*rt.cz);return[N+Ke.ax*me,qe,fe+Ke.az*me]};d.quad(g(-1.27,!0),g(1.27,!0),g(1.27,!1),g(-1.27,!1)),as.draw(d);const x=new Le(d.build(),a);x.receiveShadow=!0,x.name="cervantes-upper-lane",s.add(x),o(.2,"Raising the walls");const S=Ri(n);S.signs.push(...za),s.add(S.group),s.add(Zr(n,t.foliageDensity,!1)),await r(),o(.45,"Filling the pools");const k=_i(n);s.add(k.group);const P=Fi(n,S);s.add(P.group),await r();const z=[...k.obstacles,...P.obstacles],b=(A,G)=>{const[N,fe]=We(He,A,G);if(N>=Qe.a1-.34&&N<=lt.a1&&Math.abs(fe)<lt.hw)return!1;const we=N>wt-.55?1.15:Ae;let me=N>=-1.38&&N<Qe.a1-.34&&Math.abs(fe)<we-.22;if(E1(N,fe,.22)&&(me=!0),N>=0&&N<Qe.a1&&Math.abs(fe)<Ae&&!me)return!1;for(const y of Gt){const M=h0(y,A,G);M.d<=y.hw-.05&&M.s>=y.walk[0]&&M.s<=y.walk[1]&&(me=!0)}if(!me)for(const y of ut)gt(y,A,G,-.22)&&(me=!0);!me&&A>Te.x0+.25&&A<Te.x1&&G>Te.z0+.25&&G<Te.z1-.25&&(me=!0),!me&&A>-137.65&&A<-119.7&&G>85.8&&G<99.3&&(me=D1(A,G)||A>-137.58+Math.max(0,G-89.43)*.45&&A<-121&&G>86.3&&G<98);const[De,ge]=We(ho,A,G);De>=-.56&&De<m0-.22&&Math.abs(ge)<.31&&(me=!0);const[E,V]=We(kt,A,G);if(E>=0&&E<_e.end&&(V<-.6||V>_e.across[1])&&Math.abs(V)<1.4||E>2.4&&E<3.7&&Math.abs(V)>.61&&Math.abs(V)<1.4||(me=ma(A,G)||pr(A,G)||cn(A,G)||(ya(A,G)??me),pa(A,G)||!me&&!ha(A,G))||G>89&&G<101&&A<-134&&A>-140&&(Zt(A,G,G1)||aa(A,G,G1)<.22))return!1;const[Z,J]=We(Ke,A,G);if(Z>bt-1.39&&Z<bt-.78&&Math.abs(J)>.8&&Math.abs(J)<1.8||Z>-.78&&Z<.1&&Math.abs(J)>.63&&Math.abs(J)<1.9)return!1;const[I,U]=We(at,A,G);if(I>-1&&I<.4&&Math.abs(U)>.51&&Math.abs(U)<3.9)return!1;const[oe,de]=We(et,A,G);if(Math.abs(oe-ft+.15)<.36&&Math.abs(de)>.9&&Math.abs(de)<Ve+.3||oe>Pt-.48&&oe<Pt+.15&&Math.abs(de)>1.14&&Math.abs(de)<1.94||yr(A,G,.38)||br(A,G,.38))return!1;for(const y of z)if(Math.hypot(A-y.x,G-y.z)<y.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const D=Mi(n,S,t.foliageDensity,(A,G,N)=>I1(A,G,N),P.balls);s.add(D.group);const T=oi(D.group,n,t.foliageDensity);for(const A of D.obstacles)z.push(A);await r();const W=[];for(const A of S.lanterns.filter(G=>G.hanging)){const G=new ea(16761993,1.3,6.5,2);G.position.set(A.x,A.y-.9,A.z),G.castShadow=!1,s.add(G),W.push(G)}const B=[];{const[A,G]=ce(He,wt/2,0);B.push([A,G,He.ax,He.az,wt/2,Ae,io,2.4]);const[N,fe]=ce(et,(ft+Pt)/2,0),[we,me]=ce(Ke,bt/2,0);B.push([we,me,Ke.ax,Ke.az,bt/2,1.27,Rt,1.5]),B.push([N,fe,et.ax,et.az,(ft-Pt)/2,Ve,Rt,2.2])}U0("covered passages",B.length,ze.uCoverA.value.length),B.forEach((A,G)=>{ze.uCoverA.value[G].set(A[0],A[1],A[2],A[3]),ze.uCoverB.value[G].set(A[4],A[5],A[6],A[7])});const O=B.map(A=>({cx:A[0],cz:A[1],ax:A[2],az:A[3],halfLen:A[4]+1.2,halfWidth:A[5]+.2,height:A[6]+.2,density:.2}));{const A=Qe.a0,G=lt.a1,[N,fe]=ce(He,(A+G)/2,0);O.push({cx:N,cz:fe,ax:He.ax,az:He.az,halfLen:(G-A)/2,halfWidth:Qe.hw+.2,height:3.6,density:.18})}U0("shaft air boxes",O.length,Je.air);const ae=(A,G)=>{for(const N of B){const fe=A-N[0],we=G-N[1],me=fe*N[2]+we*N[3],De=-fe*N[3]+we*N[2];if(Math.abs(me)<N[4]&&Math.abs(De)<N[5]+.1)return Math.min(1,(N[4]-Math.abs(me))/2)}return 0},re=(A,G)=>{for(const we of vs.mats){const me=A-we.x,De=G-we.z,ge=Math.cos(we.angle),E=Math.sin(we.angle);if(Math.abs(ge*me+E*De)<we.along&&Math.abs(-E*me+ge*De)<we.across)return"pebble"}const[N,fe]=We(He,A,G);if(E1(N,fe)&&Math.abs(fe)>Ae)return"tile";if(N>0&&N<1.65&&fe>.12&&fe<Ae)return"rubber";for(const we of ut)if(gt(we,A,G)&&we.kind===2)return"glaze";if(cn(A,G)&&Xn(A,G)[0]>=.15)return"tile";if(D1(A,G)||G>85&&A>-139)return"deck";for(const we of Gt)if(h0(we,A,G).d<we.hw&&we.kind===2)return"glaze";return"tile"},ie=Ni([{f:He,a0:.2,a1:wt,c0:-Ae+.05,c1:Ae-.05,y0:Ce+.1,y1:io-.1,n:1400},{f:He,a0:wt,a1:lt.a1,c0:-1.7,c1:lt.hw,y0:Ce+.1,y1:3.3,n:1600}]);s.add(ie.group),e.add(s),o(1,"Ready");const ue=[...D.emitters,{x:C1[0],z:C1[1],kind:"pool"},{x:T1[0],z:T1[1],kind:"pool"}];return{group:s,sections:T,mats:n,arch:S,walkable:b,groundY:cs,surfaceAt:re,coverAt:ae,airs:O,lights:W,emitters:ue,motes:ie}}class Vi{constructor(o){ee(this,"x",0);ee(this,"z",0);ee(this,"yaw",0);ee(this,"pitch",0);ee(this,"eye",1.62);ee(this,"y",0);ee(this,"vx",0);ee(this,"vz",0);ee(this,"phase",0);ee(this,"crouchT",0);ee(this,"yawVel",0);ee(this,"dip",0);ee(this,"lastGround",0);ee(this,"onStep",null);ee(this,"speed",0);this.env=o}teleport(o,t,s,n,r){this.x=o,this.z=t,this.yaw=s*Math.PI/180,this.pitch=n*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,t),this.y=r!==void 0?r-this.eye:this.lastGround}update(o,t,s){var x;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(o,.001)*.15;const n=t.crouch?1:0;this.crouchT+=(n-this.crouchT)*Math.min(1,o*8);const r=t.crouch?.75:t.run?2.7:1.4,a=Math.sin(this.yaw),f=-Math.cos(this.yaw),d=Math.cos(this.yaw),l=Math.sin(this.yaw);let i=a*t.move.y+d*t.move.x,u=f*t.move.y+l*t.move.x;const c=Math.hypot(i,u);c>1&&(i/=c,u/=c);const p=i*r,h=u*r,v=c>.01?7:9;this.vx+=(p-this.vx)*Math.min(1,o*v),this.vz+=(h-this.vz)*Math.min(1,o*v);const m=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let S=0;S<m;S++){const k=this.vx*o/m,P=this.vz*o/m,z=this.x+k,b=this.z+P;this.env.walkable(z,b)?(this.x=z,this.z=b):this.env.walkable(z,this.z)?(this.x=z,this.vz*=.5):this.env.walkable(this.x,b)?(this.z=b,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}this.speed=Math.hypot(this.vx,this.vz);const w=this.env.groundY(this.x,this.z);Math.abs(w-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=w,this.y+=(w-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const g=this.phase;this.phase+=this.speed*o*(t.run?2.15:2.6),Math.floor(g/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((x=this.onStep)==null||x.call(this,this.speed))}apply(o,t,s){const n=this.eye-(this.eye-1.05)*this.crouchT,r=t,a=Math.min(1,this.speed/2.7),f=Math.abs(Math.sin(this.phase))*(.022+.03*a)*r*Math.min(1,this.speed/.6),d=Math.sin(this.phase)*.012*r*Math.min(1,this.speed/.6),l=Math.sin(s*1.6)*.004*r,i=Math.cos(this.yaw),u=Math.sin(this.yaw);o.position.set(this.x+i*d,this.y+n+f+l-this.dip*r,this.z+u*d),o.rotation.order="YXZ";const c=ta.clamp(-this.yawVel*.012,-.05,.05)*r+Math.sin(this.phase*.5)*.004*r*a;o.rotation.set(this.pitch+Math.sin(s*.9)*.002*r,-this.yaw,c)}}function In(e,o,t=!1){const s=Math.floor(e.sampleRate*o),n=e.createBuffer(2,s,e.sampleRate);for(let r=0;r<2;r++){const a=n.getChannelData(r);let f=0,d=0,l=0;for(let i=0;i<s;i++){const u=Math.random()*2-1;t?(f=.99765*f+u*.099,d=.963*d+u*.2965,l=.57*l+u*1.0526,a[i]=(f+d+l+u*.1848)*.18):a[i]=u}}return n}function _n(e,o,t){const s=Math.floor(e.sampleRate*o),n=e.createBuffer(2,s,e.sampleRate);for(let r=0;r<2;r++){const a=n.getChannelData(r);for(let f=0;f<s;f++){const d=f/e.sampleRate;a[f]=(Math.random()*2-1)*Math.pow(1-d/o,3)*.5}for(const f of t){const d=Math.floor((f+r*.0031)*e.sampleRate);d<s&&(a[d]+=.6*(1-f/o))}}return n}class Bi{constructor(o){ee(this,"ctx",null);ee(this,"master");ee(this,"dry");ee(this,"wetIn");ee(this,"wetOut");ee(this,"passageSend");ee(this,"courtSend");ee(this,"noise");ee(this,"pink");ee(this,"cicadas",[]);ee(this,"pools");ee(this,"poolGain");ee(this,"poolPanner");ee(this,"outside");ee(this,"nextSong",0);ee(this,"nextVoice",0);ee(this,"birds");ee(this,"whistle");ee(this,"enabled",!0);this.pools=o.filter(t=>t.kind==="pool"),this.birds=o.filter(t=>t.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const t=new o;this.ctx=t,t.resume(),this.noise=In(t,3),this.pink=In(t,6,!0);const s=t.createBiquadFilter();s.type="highpass",s.frequency.value=36;const n=t.createDynamicsCompressor();n.threshold.value=-18,n.ratio.value=3,this.master=t.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,t.currentTime,.18),this.master.connect(s).connect(n).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.outside=t.createGain(),this.outside.connect(this.dry),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const r=t.createConvolver();r.buffer=_n(t,.75,[.009,.018,.027,.041,.055]);const a=t.createConvolver();a.buffer=_n(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(r).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(a).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,t=1){const s=this.ctx.createBufferSource();return s.buffer=o,s.loop=!0,s.playbackRate.value=t,s.loopStart=Math.random()*.5,s.start(0,Math.random()*o.duration),s}panner(o,t,s,n=3,r=1.2){const a=this.ctx.createPanner();return a.panningModel="HRTF",a.distanceModel="inverse",a.refDistance=n,a.rolloffFactor=r,a.positionX.value=o,a.positionY.value=t,a.positionZ.value=s,a}beds(){const o=this.ctx;{const n=this.loop(this.pink,1),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.4;const a=o.createGain();a.gain.value=.016;const f=o.createOscillator();f.frequency.value=.07;const d=o.createGain();d.gain.value=.009,f.connect(d).connect(a.gain),f.start(),n.connect(r).connect(a).connect(this.outside)}for(const[n,r,a]of[[-214,8.3,.67],[-75,11.8,.84]]){const f=o.createBiquadFilter();f.type="lowpass",f.frequency.value=750,f.Q.value=-3;const d=o.createGain();d.gain.value=.037;const l=o.createOscillator();l.frequency.value=1/r;const i=o.createGain();i.gain.value=.022,l.connect(i).connect(d.gain);const u=o.createGain();u.gain.value=420,l.connect(u).connect(f.frequency),l.start(),this.loop(this.pink,a).connect(f).connect(d).connect(this.panner(n,0,250,85,.35)).connect(this.outside)}const t=this.birds,s=[];for(const n of t)s.every(r=>Math.hypot(r.x-n.x,r.z-n.z)>12)&&s.push(n);for(const n of s.slice(0,7)){const r=this.loop(this.noise,1),a=o.createBiquadFilter();a.type="bandpass",a.frequency.value=4200+Math.random()*2500,a.Q.value=6;const f=o.createGain();f.gain.value=0;const d=o.createOscillator();d.type="square",d.frequency.value=55+Math.random()*60;const l=o.createGain();l.gain.value=.5,d.connect(l).connect(f.gain),d.start();const i=o.createGain();i.gain.value=0;const u=this.panner(n.x,3.5,n.z,2.5,1.4);r.connect(a).connect(f).connect(i).connect(u),u.connect(this.dry),u.connect(this.wetIn),this.cicadas.push({g:i,p:u,x:n.x,z:n.z})}{const n=this.loop(this.noise,.5),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=600,r.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const a=o.createOscillator();a.frequency.value=.6;const f=o.createGain();f.gain.value=300,a.connect(f).connect(r.frequency),a.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),n.connect(r).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,t){const s=this.ctx,n=this.nextVoice;this.nextVoice=1-n;const r=this.birds.filter(u=>{const c=Math.hypot(o-u.x,t-u.z);return c>5&&c<17}),a=r[Math.floor(Math.random()*r.length)]??this.birds[0];if(!a){this.nextSong=1/0;return}const f=this.panner(a.x,4.4,a.z,8,.65);f.connect(this.outside);const d=.91+Math.random()*.18;let l=s.currentTime+.04;const i=(u,c,p,h,v)=>{const m=s.createOscillator();m.setPeriodicWave(this.whistle);const w=u*(.9+Math.random()*.2);m.frequency.setValueAtTime(c*d,l),m.frequency.exponentialRampToValueAtTime(p*d,l+w*.32),m.frequency.exponentialRampToValueAtTime(h*d,l+w*.86),m.frequency.exponentialRampToValueAtTime(h*d*.92,l+w);const g=s.createGain();g.gain.setValueAtTime(0,l);const x=v*(2+Math.random()*.5);g.gain.linearRampToValueAtTime(x,l+.012),g.gain.exponentialRampToValueAtTime(x*.65,l+w*.62),g.gain.linearRampToValueAtTime(0,l+w),m.connect(g).connect(f),m.start(l),m.stop(l+w),l+=w+.008+Math.random()*.014};if(!n)i(.19,1740,2310,2100,.021),i(.1,2040,1790,1590,.016),l+=.08+Math.random()*.12,i(.13,1470,1690,2590,.019),Math.random()<.7&&i(.15,2610,2490,1780,.014);else{i(.095,2980,3550,2460,.012),l+=.1;const u=3+Math.floor(Math.random()*4);for(let c=0;c<u;c++){const p=3420-c*95;i(.062,p,p*1.15,p*.75,.012-c*.001)}}this.nextSong=l+2.2+Math.random()*4.8}step(o,t,s){if(!this.ctx||!this.enabled)return;const n=this.ctx,r=n.currentTime,a=n.createBufferSource();a.buffer=this.noise;const f=n.createBiquadFilter(),d=n.createBiquadFilter(),l=n.createGain(),i=(s?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let u=.06;switch(o){case"glaze":f.type="bandpass",f.frequency.value=3200,f.Q.value=1.5,u=.09;break;case"pebble":f.type="bandpass",f.frequency.value=2200,f.Q.value=.6,u=.12;break;case"rubber":f.type="lowpass",f.frequency.value=320,f.Q.value=.7,u=.08;break;case"deck":f.type="bandpass",f.frequency.value=1500,f.Q.value=1,u=.05;break;default:f.type="bandpass",f.frequency.value=2400,f.Q.value=1.1,u=.06}if(d.type="peaking",d.frequency.value=350,d.gain.value=8,l.gain.setValueAtTime(0,r),l.gain.linearRampToValueAtTime(.32*i,r+.004),l.gain.exponentialRampToValueAtTime(.001,r+u),a.playbackRate.value=.94+Math.random()*.12,a.connect(f).connect(d).connect(l),l.connect(this.dry),l.connect(this.wetIn),a.start(r,Math.random()*2,u+.02),o==="pebble")for(let c=1;c<3;c++){const p=n.createBufferSource();p.buffer=this.noise;const h=n.createGain();h.gain.setValueAtTime(0,r+c*.025),h.gain.linearRampToValueAtTime(.12*i,r+c*.025+.003),h.gain.exponentialRampToValueAtTime(.001,r+c*.025+.04),p.connect(f),p.connect(h).connect(this.dry),p.start(r+c*.025,Math.random()*2,.05)}}update(o,t,s,n,r,a){if(!this.ctx)return;const f=this.ctx,d=f.listener,l=f.currentTime;d.positionX&&(d.positionX.setTargetAtTime(o,l,.05),d.positionY.setTargetAtTime(t,l,.05),d.positionZ.setTargetAtTime(s,l,.05),d.forwardX.setTargetAtTime(Math.sin(n),l,.05),d.forwardY.value=0,d.forwardZ.setTargetAtTime(-Math.cos(n),l,.05),d.upX.value=0,d.upY.value=1,d.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*r,l,.3),this.courtSend.gain.setTargetAtTime(.25*(1-r),l,.3),this.cicadas.forEach((c,p)=>{const h=Math.max(0,Math.sin(a*(.09+p*.013)+p*2.1));c.g.gain.setTargetAtTime(.019*h*h*(1-.6*r),l,.5)});let i=1/0,u;for(const c of this.pools){const p=Math.hypot(o-c.x,s-c.z);p<i&&(i=p,u=c)}u&&(this.poolPanner.positionX.value=u.x,this.poolPanner.positionZ.value=u.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-i/14),l,.4),this.outside.gain.setTargetAtTime(1-r*.59,l,.32),this.enabled&&l>=this.nextSong&&this.song(o,s)}}const Ms=tt([-100.46,74.56],[45.08,-26.42]),$i=(e,o)=>ce(Ms,e,o),ic=(e,o)=>We(Ms,e,o),Hi={x0:-125,x1:-46,z0:38,z1:154};function C0(e,o,t,s,n,r,a){const[f,d]=$i(s,n);return{id:e,label:o,photo:"IMG_"+t,x:f,z:d,yaw:r,pitch:a,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const Co=[C0("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),C0("E2A","Eva · pool gate",2504,.045,0,239.6,-12),C0("E2B","Eva · bench",2727,38.4,0,235,-20),C0("E2C","Teodoro · inland",2493,0,40,329.6,-15),C0("E2D","Eva · paving",2732,18.8,0,218,-45),C0("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[Ao,Ln]=Es.find(e=>e.id==="jorge").points,Oi=tt([Ao[0],Ao[1]],[Ln[0]-Ao[0],Ln[1]-Ao[1]]),Yi=(e,o)=>ce(Oi,e,o),Xi={x0:-140,x1:-15,z0:100,z1:198};function A0(e,o,t,s,n,r,a,f){const[d,l]=Yi(s,n);return{id:e,label:o,photo:"IMG_"+t,x:d,z:l,yaw:r,pitch:a,fov:62,note:f}}const Ro=[A0("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),A0("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),A0("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),A0("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),A0("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),A0("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],Ki=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-82.46,z:211.83,yaw:341,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),Zi=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],Ji={x0:-130,x1:49,z0:90,z1:245},qo=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...Zi,...Ki],Ue=e=>document.getElementById(e);function X0(e,o){Ue("loader-bar").style.width=Math.round(e*100)+"%",Ue("loader-text").textContent=o}function F1(e){const o=Ue("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",Ue("loader").hidden=!0}const Qi=()=>new Promise(e=>requestAnimationFrame(()=>e()));function ec(e,o){if(gt(ut[1],e,o)||gt(ut[2],e,o))return"Calle Elena · covered walkway";if(gt(ut[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>Te.x0&&e<Te.x1&&o>Te.z0&&o<Te.z1)return"North pool";let t="",s=9;for(const n of Gt){const r=h0(n,e,o).d;r<s&&(s=r,t=n.name)}return t}async function tc(){var Be;const e=Ga(),o=qo.find(C=>{var Q;return C.id===((Q=e.cam)==null?void 0:Q.toUpperCase())}),t=Co.find(C=>{var Q;return C.id===((Q=e.cam)==null?void 0:Q.toUpperCase())}),s=Ro.find(C=>{var Q;return C.id===((Q=e.cam)==null?void 0:Q.toUpperCase())}),n=t?Co[0]:s?Ro[0]:o?qo[0]:P1[0];!t&&!o&&!s&&ni();{const C=new URLSearchParams(location.search);C.get("el")&&(_0.el=Number(C.get("el"))),C.get("az")&&(_0.az=Number(C.get("az")))}Y0&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const r=Ue("view"),a=new kn(e.time?{time:e.time}:{});e.quality?a.value.quality=e.quality:Y0&&!localStorage.getItem("villacana-pilot-settings-v2")&&(a.value.quality=kn.defaultQuality(!0)),(e.cam||!e.hud)&&(a.value.flashlight=!1);let f;try{f=new tr(r,()=>a.value)}catch(C){F1("WebGL 2 is required. "+C.message);return}if(!f.caps.webgl2||!f.caps.halfFloat){F1("This browser lacks WebGL 2 with half-float render targets.");return}f.debug=e.debug;const d=f.renderer,l=new W1,i=new oa(62,16/9,.05,400);l.add(i),X0(.05,"Lighting the sky");const u=new cr(d);l.add(u.dome);const c=new na(16777215,1);c.castShadow=!0,l.add(c,c.target),f.sun=c;const p=new sa(16773596,0,22,.42,.55,1.6);p.position.set(.12,-.18,0),p.target.position.set(0,-.3,-4),i.add(p,p.target);let h=n.shafts??1;f.viewEV=n.ev??0;let v=un(a.value.time);const m=()=>{v=un(a.value.time),c.color.copy(v.colour),c.intensity=ze.uSunIntensity.value,f.sunColor.copy(v.colour).multiplyScalar(ze.uSunIntensity.value/7),f.shaftGain=(a.value.time==="golden"?3.45:1)*h,f.flare=a.value.time==="midday"?.5:1,si(c,v.dir,M0[a.value.quality].shadowSize,t?Hi:s?Xi:o&&Ji),d.shadowMap.needsUpdate=!0,u.refreshEnvironment(l);const C=Math.max(.1,Math.sin(v.sun.elevation*Math.PI/180)),Q=ze.uSunIntensity.value*Math.pow(C,.6)*.42*(1+.9*ze.uSkyWarm.value);ze.uGroundBounce.value.setRGB(v.colour.r*.4*Q,v.colour.g*.26*Q,v.colour.b*.17*Q)},w=M0[a.value.quality];f.setQuality(w);const g=()=>Math.min(window.devicePixelRatio||1,2),x=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],S=()=>{const[C,Q]=x();f.fit(C,Q,e.w?1:g()),i.aspect=C/Q,i.fov=C<Q?78:62,i.updateProjectionMatrix()};S(),m(),X0(.15,t?"Building Eva and Teodoro":s?"Building Calle Jorge":o?"Building the Paseo":"Building Calle Elena"),await Qi();const k=t||s||o?null:ai().catch(C=>(console.warn("Miguel banana unavailable",C),null)),P=t?(await e1(async()=>{const{buildEva:C}=await import("./index-BfnrqHWE.js");return{buildEva:C}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildEva(l):s?(await e1(async()=>{const{buildJorge:C}=await import("./index-AdjZTEky.js");return{buildJorge:C}},__vite__mapDeps([9,1,7,3,10,11,4,5,6,8]),import.meta.url)).buildJorge(l):o?await(await e1(async()=>{const{buildCoast:C}=await import("./index-CDLSzOxQ.js");return{buildCoast:C}},__vite__mapDeps([12,1,13,7,3,11,4,14,15,5,6,8]),import.meta.url)).buildCoast(l):await Ui(l,(C,Q)=>X0(.15+.7*C,Q),w),z=await k;z&&((Be=P.group.getObjectByName("W1"))==null||Be.add(z)),f.setAirBoxes(P.airs),d.shadowMap.needsUpdate=!0;const b=new Vi({walkable:P.walkable,groundY:P.groundY});function D(C=!1){var Q;(Q=P.sections)!=null&&Q.update(b.x,b.z,C)&&(d.shadowMap.needsUpdate=!0)}const T=new Bi(P.emitters);T.setEnabled(a.value.sound);const W=t??s??o??qa(e.cam),B=(C,Q=!0)=>{b.teleport(C.x,C.z,C.yaw,C.pitch,C.y),D(!0);const Se=C.time??"golden";Q&&(f.viewEV=C.ev??0);const Re=C.sunEl??NaN,Ne=C.sunAz??NaN,it=Q?C.warm??0:ze.uSkyWarm.value,Ut=!(Object.is(l0.el,Re)&&Object.is(l0.az,Ne))||it!==ze.uSkyWarm.value;if(ze.uSkyWarm.value=it,Q&&(h=C.shafts??1,f.shaftGain=(a.value.time==="golden"?3.45:1)*h,l0.el=Re,l0.az=Ne),Q&&(!e.time&&a.value.time!==Se||Ut)){e.time||(a.value.time=Se),m();const Ot=document.getElementById("s-time");Ot&&(Ot.value=Se)}if(f.glareWorld=null,f.glareAmt=0,Q&&C.glare){b.apply(i,0,0),i.updateMatrixWorld();const O0=new Y(C.glare[0]*2-1,C.glare[1]*2-1,.5).unproject(i).sub(i.position).normalize();f.glareWorld=i.position.clone().addScaledVector(O0,11),f.glareAmt=C.glare[2]}const d0=Ue("compare");d0.src="photos-ref/"+C.photo+".jpg"};B(W??n,!!W),b.apply(i,0,0),X0(.92,"Compiling shaders"),await d.compileAsync(l,i),X0(1,"Ready"),Ue("loader").hidden=!0;let O=e.autostart||!e.hud?"play":"title",re=!!W&&(!e.hud||e.autostart)&&!e.hud;const ie=new Set,ue={move:new st,run:!1,crouch:!1,lookDX:0,lookDY:0};let A=!1,G=!1;const N={id:-1,x:0,y:0,cx:0,cy:0},fe={id:-1,x:0,y:0};let we=!1,me=0,De=0;const ge=.0022,E=Ue("hud"),V=Ue("panel"),Z=Ue("title"),J=C=>{const Q=Ue("toast");Q.textContent=C,Q.classList.add("show"),clearTimeout(J.h),J.h=window.setTimeout(()=>Q.classList.remove("show"),1800)},I=C=>{O=C,Z.hidden=C!=="title",E.hidden=C==="title"||!e.hud,V.hidden=C!=="pause",C!=="play"&&document.pointerLockElement&&document.exitPointerLock()};I(O);const U=()=>{O==="play"&&a.value.sound&&T.start()};window.addEventListener("click",U),window.addEventListener("pointerdown",U),window.addEventListener("touchend",U,{passive:!0});const oe=()=>{if(!(Y0||!e.hud))try{const C=r.requestPointerLock();C&&typeof C.catch=="function"&&C.catch(()=>{})}catch{}};Ue("explore").addEventListener("click",()=>{re=!1,I("play"),oe()});const de=()=>I("pause");Ue("title-gear").addEventListener("click",de),Ue("btn-pause").addEventListener("click",de),Ue("panel-close").addEventListener("click",()=>I(Z.hidden||O!=="title"?"play":"title")),Ue("btn-resume").addEventListener("click",()=>{I("play"),oe()}),Ue("btn-restart").addEventListener("click",()=>{B(n),I("play"),oe(),J(t?"Back at the Eva lawn":s?"Back at the Jorge bench":o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&O==="play"&&!Y0&&I("pause")}),r.addEventListener("click",()=>{O==="play"&&!document.pointerLockElement&&oe()}),window.addEventListener("keydown",C=>{var Q,Se;C.repeat||U(),ie.add(C.code),C.code==="Escape"&&(O==="pause"?(I("play"),oe()):O==="play"&&I("pause")),O==="play"&&(C.code==="KeyF"&&!C.shiftKey&&(a.set("flashlight",!a.value.flashlight),J(a.value.flashlight?"Torch on":"Torch off")),C.code==="KeyF"&&C.shiftKey&&((Se=(Q=document.documentElement).requestFullscreen)==null||Se.call(Q)),C.code==="KeyG"&&(a.set("bounce",!a.value.bounce),J(a.value.bounce?"Bounced light on":"Bounced light off")),C.code==="KeyC"&&(A=!A),C.code==="KeyP"&&$())}),window.addEventListener("keyup",C=>ie.delete(C.code)),window.addEventListener("blur",()=>ie.clear()),document.addEventListener("mousemove",C=>{O==="play"&&(document.pointerLockElement===r?(ue.lookDX+=C.movementX*ge,ue.lookDY+=C.movementY*ge):we&&(ue.lookDX+=(C.clientX-me)*ge*1.4,ue.lookDY+=(C.clientY-De)*ge*1.4,me=C.clientX,De=C.clientY))}),r.addEventListener("mousedown",C=>{we=!0,me=C.clientX,De=C.clientY}),window.addEventListener("mouseup",()=>we=!1);const y=Ue("stick"),M=y.querySelector("i");y.addEventListener("touchstart",C=>{const Q=C.changedTouches[0],Se=y.getBoundingClientRect();N.id=Q.identifier,N.cx=Se.left+Se.width/2,N.cy=Se.top+Se.height/2,N.x=(Q.clientX-N.cx)/(Se.width/2),N.y=(Q.clientY-N.cy)/(Se.height/2),C.preventDefault()},{passive:!1});const _=C=>{for(const Q of Array.from(C.changedTouches))if(Q.identifier===N.id){const Se=y.getBoundingClientRect();let Re=(Q.clientX-N.cx)/(Se.width/2),Ne=(Q.clientY-N.cy)/(Se.height/2);const it=Math.hypot(Re,Ne);it>1&&(Re/=it,Ne/=it),N.x=Re,N.y=Ne,M.style.transform="translate("+Re*34+"px,"+Ne*34+"px)"}else Q.identifier===fe.id&&(ue.lookDX+=(Q.clientX-fe.x)*.0048,ue.lookDY+=(Q.clientY-fe.y)*.0048,fe.x=Q.clientX,fe.y=Q.clientY);C.preventDefault()},F=C=>{for(const Q of Array.from(C.changedTouches))Q.identifier===N.id&&(N.id=-1,N.x=N.y=0,M.style.transform=""),Q.identifier===fe.id&&(fe.id=-1)};r.addEventListener("touchstart",C=>{if(O!=="play")return;const Q=C.changedTouches[0];fe.id<0&&(fe.id=Q.identifier,fe.x=Q.clientX,fe.y=Q.clientY),C.preventDefault()},{passive:!1}),window.addEventListener("touchmove",_,{passive:!1}),window.addEventListener("touchend",F),window.addEventListener("touchcancel",F),Ue("btn-crouch").addEventListener("click",()=>A=!A),Ue("btn-run").addEventListener("click",()=>{G=!G,Ue("btn-run").classList.toggle("on",G)}),Ue("btn-torch").addEventListener("click",()=>a.set("flashlight",!a.value.flashlight));const q=[["exposure",C=>(C>=0?"+":"")+C.toFixed(1)+" EV"],["bodycam",C=>Math.round(C*100)+"%"],["motion",C=>Math.round(C*100)+"%"],["sharpness",C=>Math.round(C*100)+"%"]];for(const[C,Q]of q){const Se=Ue("s-"+C),Re=Ue("o-"+C);Se.value=String(a.value[C]),Re.textContent=Q(Number(Se.value)),Se.addEventListener("input",()=>{a.set(C,Number(Se.value)),Re.textContent=Q(Number(Se.value))})}const L=Ue("s-quality"),te=()=>L.querySelectorAll("button").forEach(C=>C.classList.toggle("on",C.dataset.q===a.value.quality));te(),L.querySelectorAll("button").forEach(C=>C.addEventListener("click",()=>{const Q=C.dataset.q;a.set("quality",Q),f.setQuality(M0[Q]),S(),m(),te(),J(M0[Q].label)}));const j=Ue("s-time");j.value=a.value.time,j.addEventListener("change",()=>{a.set("time",j.value),m()});const K=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[C,Q]of K){const Se=Ue(C);Se.checked=!!a.value[Q],Se.addEventListener("change",()=>a.set(Q,Se.checked))}a.on((C,Q)=>{for(const[Se,Re]of K)Re===Q&&(Ue(Se).checked=!!C[Re]);Q==="sound"&&(T.setEnabled(C.sound),C.sound&&T.start())});const H=Ue("photo-views");for(const C of[...P1,...qo,...Ro,...Co]){const Q=document.createElement("button");Q.innerHTML="<b>"+C.id+"</b>"+C.label,Q.title=C.note+" ("+C.photo+")",Q.addEventListener("click",()=>{if(Co.includes(C)!==!!t||qo.includes(C)!==!!o||Ro.includes(C)!==!!s){const Se=new URL(location.href);Se.searchParams.set("cam",C.id),location.assign(Se);return}B(C),I("play"),oe()}),H.appendChild(Q)}const pe=Ue("t-compare");pe.addEventListener("change",()=>Ue("compare").hidden=!pe.checked);const $=()=>{f.render(l,i,{time:performance.now()/1e3,dt:1/60});const C=r.toDataURL("image/jpeg",.92),Q=document.createElement("a"),Se=new Date,Re=Ne=>String(Ne).padStart(2,"0");Q.download="villacana-"+Se.getFullYear()+"-"+Re(Se.getMonth()+1)+"-"+Re(Se.getDate())+"T"+Re(Se.getHours())+"-"+Re(Se.getMinutes())+"-"+Re(Se.getSeconds())+".jpg",Q.href=C,Q.click(),J("Still saved")};Ue("btn-save").addEventListener("click",$),window.addEventListener("resize",S);let X=performance.now(),he=0,se=0,ne=0,le=0,Pe="",be=0;const xe={camera:i,pipeline:f,scene:l,store:a,world:P,player:b,frames:0,fps:0,openPanel:de,goHero:B};window.__pilot=xe;const Me=C=>{const Q=Math.min(.1,(C-X)/1e3);X=C;const Se=C/1e3;ze.uTime.value=Se;const Re=a.value;if(ze.uBounce.value+=((Re.bounce?1:0)-ze.uBounce.value)*Math.min(1,Q*6),p.intensity=Re.flashlight?14:0,O==="play"&&!re){const Ne=it=>ie.has(it)?1:0;ue.move.set(Ne("KeyD")-Ne("KeyA")+N.x,Ne("KeyW")+Ne("ArrowUp")-Ne("KeyS")-Ne("ArrowDown")-N.y),ue.lookDX+=(Ne("ArrowRight")-Ne("ArrowLeft"))*Q*1.8,ue.run=ie.has("ShiftLeft")||ie.has("ShiftRight")||G||Math.hypot(N.x,N.y)>.95,ue.crouch=A,b.update(Q,ue,Re.motion)}else O==="title"&&(ue.lookDX=Math.sin(Se*.15)*6e-4,ue.lookDY=0,ue.move.set(0,0),b.update(Q,ue,Re.motion));if(ue.lookDX=0,ue.lookDY=0,b.apply(i,re?0:Re.motion,Se),D(),u.follow(i),T.update(i.position.x,i.position.y,i.position.z,b.yaw,P.coverAt(b.x,b.z),Se),O==="play"&&e.hud){const Ne=t?"Eva · Teodoro · provisional":s?"Jorge · provisional":o?"Paseo · provisional":ec(b.x,b.z);Ne!==Pe&&(Pe=Ne,be=Se,Ue("place").textContent=Ne),Ue("place").style.opacity=Se-be<3.5?"1":"0"}P.motes.group.visible=Re.shafts,P.motes.bind(c,f.height/(2*Math.tan(i.fov*Math.PI/360))),f.render(l,i,{time:Se,dt:Q}),he++,le++,ne+=Q,ne>1&&(se=le/ne,le=0,ne=0),xe.frames=he,xe.fps=Math.round(se),requestAnimationFrame(Me)};b.onStep=C=>T.step(P.surfaceAt(b.x,b.z),C,ue.crouch),requestAnimationFrame(Me)}tc().catch(e=>F1(String(e&&e.message?e.message:e)));export{Ge as M,Ms as a,Ni as b,Oi as c,Yi as d,es as e,Ii as f,qi as g,Zt as h,aa as i,ic as l,Ye as m,O1 as p,Oe as r,We as t,ct as x};
