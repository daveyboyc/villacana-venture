const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-CqKWUNAg.js","./asset-DLh0wKUm.js","./paseo-details-eU5g5LHE.js","./smooth-path-DHTeqWN-.js","./middle_pool-Bsk__m01.js","./materials-BwS_96yq.js","./catalog-BGjIYiQ7.js","./modulepreload-polyfill-B5Qt9EMX.js","./junction_lawns-BcPXuVK7.js"])))=>i.map(i=>d[i]);
var Gn=Object.defineProperty;var In=(o,t,e)=>t in o?Gn(o,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[t]=e;var Y=(o,t,e)=>In(o,typeof t!="symbol"?t+"":t,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{l as _n,g as b0,b as Ln,a as Ie,G as Fn,m as p0,c as Et,d as w1,n as Vt,e as j0,w as wt,f as o0,h as jo,i as No,j as Wt,k as zt,o as x1,_ as jn}from"./middle_pool-Bsk__m01.js";import{V as kt,C as be,b as K,D as Nn,R as s1,H as wo,B as It,F as Be,O as Wn,S as a1,M as _e,c as r1,W as nn,L as N0,d as ot,e as Rt,U as Wo,f as Un,g as Vn,N as $n,h as Bn,P as On,i as Hn,j as Yn,I as sn,k as Xn,l as Kn,m as Zn,n as Qn,o as b1,p as Jn,q as es,r as Ot,a as ts,s as i1,t as an,u as rn,G as Nt,v as c1,w as cn,x as Dt,y as q0,E as G0,z as Uo,A as I0,J as os,Q as ln,K as ns,T as un,X as B0,Y as ss,Z as as,_ as fn,$ as y1,a0 as rs,a1 as is,a2 as cs,a3 as ls,a4 as us,a5 as fs,a6 as hs}from"./asset-DLh0wKUm.js";import{c as Mt,d as Yt,l as S1,a as O0}from"./junction_lawns-BcPXuVK7.js";function io(o){let t=0;for(let e=0;e<o.length;e++){const s=o[e],n=o[(e+1)%o.length];t+=s[0]*n[1]-n[0]*s[1]}return t/2}function $t(o,t,e){let s=!1;for(let n=0,a=e.length-1;n<e.length;a=n++){const r=e[n][0],h=e[n][1],l=e[a][0],i=e[a][1];h>t!=i>t&&o<(l-r)*(t-h)/(i-h)+r&&(s=!s)}return s}function hn(o,t,e,s,n,a){const r=n-e,h=a-s,l=r*r+h*h;let i=l>0?((o-e)*r+(t-s)*h)/l:0;return i=Math.max(0,Math.min(1,i)),Math.hypot(o-(e+i*r),t-(s+i*h))}function ds(o,t,e){let s=1/0;for(let n=0;n+1<e.length;n++)s=Math.min(s,hn(o,t,e[n][0],e[n][1],e[n+1][0],e[n+1][1]));return s}function ps(o){let t=1/0,e=1/0,s=-1/0,n=-1/0;for(const a of o)t=Math.min(t,a[0]),e=Math.min(e,a[1]),s=Math.max(s,a[0]),n=Math.max(n,a[1]);return[t,e,s,n]}function tt(o,t){const e=Math.hypot(t[0],t[1]),s=t[0]/e,n=t[1]/e;return{ox:o[0],oz:o[1],ax:s,az:n,cx:-n,cz:s}}function Ue(o,t,e){const s=t-o.ox,n=e-o.oz;return[s*o.ax+n*o.az,s*o.cx+n*o.cz]}function re(o,t,e){return[o.ox+o.ax*t+o.cx*e,o.oz+o.az*t+o.cz*e]}const Kt=tt(b0.center,b0.forward),xo=(o,t)=>re(Kt,o,t),dn=(o,t)=>Ue(Kt,o,t),{beds:vs,openings:ms,doorway:zo,paving:W0}=_n,_0=W0.sections.slice(1).flatMap(([o,t,e],s)=>{const[n,a,r]=W0.sections[s];return n<o?[{a:n,b:o,l:a,r:t,t:r,s:e}]:[]});function M1(o,t){if(t<96||t>120||o<-132||o>-116)return!1;const[e,s]=dn(o,t),n=.23;if(e<-7.6||e>W0.sections.at(-1)[0]-n)return!1;if(e<.35)return Math.abs(s)<b0.opening/2-n;const a=_0.find(h=>e<=h.b),r=(e-a.a)/(a.b-a.a);return s>a.l+(a.r-a.l)*r+n&&s<a.t+(a.s-a.t)*r-n}const pn=ms.map(o=>{const[t,e]=o.facade,s=e[0]-t[0],n=e[1]-t[1],a=tt(t,[s,n]);return{...o,frame:a,mid:Math.hypot(s,n)*o.at}}),vt={axis:Ln.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},Ge={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:Ie.end,stoneFrom:Ie.across[0]}},k1={along:8*Ge.ramp.pitch-Ge.gate,across:2*Ge.ramp.pitch-(Ge.ramp.crossPhase+1.5*Ge.ramp.pitch)},ge=o=>Number.isInteger(o)?o.toFixed(1):String(o),{axis:z1,apron:Po,lane:To}=vt,gs=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${z1.along.map(ge)}));
  vec2 d = p - vec2(${z1.origin.map(ge)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${ge(vt.crossing)};
  pitch = apron ? ${ge(Po.pitch)} : ${ge(To.pitch)};
  edge = (apron ? ${ge(Po.edge)} : ${ge(To.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${ge(vt.slot)} : ${ge(vt.crossing)}),
              w.y + (apron ? ${ge(Po.crossPhase)} : ${ge(To.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${ge(vt.slot)}) < ${ge(vt.slotHalfBand)}
      || abs(w.x-${ge(vt.crossing)}) < ${ge(vt.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:P1,ramp:ws,porch:T1}=Ge,xs=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${ge(P1.phase)},0.);
  vec2 landing = (p + vec2(${ge(k1.along)},${ge(k1.across)}))
                  * (${ge(P1.pitch)}/${ge(ws.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${ge(T1.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${ge(T1.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,bs=`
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
`,st=tt([...Ge.origin],[...Ge.along]),Je=Ge.end,C0=[0,10,18,20.78,22.212226,23.61,29.5,Je],ft=o=>-.88552083*Math.max(0,(o-29.5)/(Je-29.5)),co=(o,t=0)=>re(st,o,t+ft(o)),Do=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(Ge.gate-Ge.ramp.end)/13.2];function Ne(o){const t=Math.max(1,C0.findIndex(e=>e>=o));return Do[t-1]+(Do[t]-Do[t-1])*(o-C0[t-1])/(C0[t]-C0[t-1])}function vn(o,t){const[e,s]=Ue(st,o,t);return[e,s-ft(e)]}function ys(o,t){const[e,s]=vn(o,t);if(Math.abs(e-22.212226)<.77&&s>=-2.1&&s<-1)return .6;if(e>=-1e-7&&e<=Je&&Math.abs(s)<=1)return Ne(e)}function Ss(o,t){const[e,s]=vn(o,t);if(!(e<-.5||e>Je||Math.abs(s)>1.5))return Math.abs(e-22.212226)<.77&&s<-.74?!0:e>=-1e-7&&Math.abs(s)<(e>Je-.45?.61:.77)}const Ms=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([o,t,e,s])=>[[o,e],[t,e],[t,s],[o,s]].map(([n,a])=>re(st,n,a)));function ks(o,t){const[e,s]=Ue(st,o,t);return e>11&&e<34.6&&s>-4.2&&s<5.4}const zs=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([o,t,e,s,n])=>{const[a,r]=co(Number(t));return{id:"W2-"+o,label:String(n),photo:"IMG_"+o,x:a,z:r,yaw:Number(e),pitch:Number(s),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),Ps=[{s:11.45,c:-2.34,y:2.29,nx:-st.ax,nz:-st.az},{s:26.68,c:1.04,y:2.03,nx:-st.cx,nz:-st.cz}].map(({s:o,c:t,y:e,nx:s,nz:n})=>{const[a,r]=re(st,o,t);return{x:a,y:e,z:r,nx:s,nz:n,w:.69,text:"CALLE EVA"}}),A0={x0:-186,x1:-117,z0:10,z1:126},Ts={x0:-250,x1:-100,z0:-20,z1:140},Ds=36.4552,Cs=-5.05,[As,Es]=xo(-1.45,0),[Rs,qs]=xo(12,.14),Vo=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...zs,{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:As,z:Es,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:Rs,z:qs,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function Gs(o){if(!o)return null;const t=o.toUpperCase();return Vo.find(e=>e.id===t)??null}const r0={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},H0={grain:.019,halo:.032,fringe:0,distort:.103},D1={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function Is(){const o=new URLSearchParams(location.search),t=o.get("q"),e=o.get("t"),s=n=>{const a=o.get(n);return a?Number(a):null};return{cam:o.get("cam"),hud:o.get("hud")!=="0",quality:t&&t in r0?t:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:o.get("autostart")==="1"||o.has("cam"),w:s("w"),h:s("h"),debug:o.get("debug")}}const T0=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function Y0(){const o=new Nn(new Uint16Array(4),1,1,1);return o.format=s1,o.type=wo,o.needsUpdate=!0,o}const Se={uTime:{value:0},uSunDir:{value:new K(0,1,0)},uSunColor:{value:new be(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new be(.8,.6,.4)},uSkyZenith:{value:new be(.1,.2,.4)},uSkyMid:{value:new be(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new be(1,.5,.2)},uSkyGround:{value:new be(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:Y0()},uProbeB:{value:Y0()},uProbeC:{value:Y0()},uProbeD:{value:Y0()},uProbeOrigin:{value:new K(0,0,0)},uProbeSize:{value:new K(1,1,1)},uProbeOn:{value:0},uPcss:{value:new kt(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new kt(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new kt(0,0,-100,1))},uGroundBounce:{value:new be(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new kt(0,0,0,0))},uSkyWarm:{value:0}},l1=new It;l1.setAttribute("position",new Be([-1,-1,0,3,-1,0,-1,3,0],3));l1.setAttribute("uv",new Be([0,0,2,0,0,2],2));const _s="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",U0=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,Ls=new Wn(-1,1,1,-1,0,1),mn=new a1,u1=new _e(l1,void 0);u1.frustumCulled=!1;mn.add(u1);function qt(o,t,e={}){return new r1({vertexShader:_s,fragmentShader:o,uniforms:t,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Gt(o,t,e){u1.material=t,o.setRenderTarget(e),o.render(mn,Ls)}function jt(o,t,e={}){return new nn(Math.max(1,Math.floor(o)),Math.max(1,Math.floor(t)),{type:wo,format:s1,minFilter:N0,magFilter:N0,depthBuffer:!1,generateMipmaps:!1,...e})}const Fs=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${U0}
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
}`,js=`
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
}`;class Ns{constructor(t,e){Y(this,"rt");Y(this,"tmp");Y(this,"gtao");Y(this,"blur");Y(this,"frame",0);this.rt=jt(t,e,{type:Wo}),this.tmp=jt(t,e,{type:Wo}),this.gtao=qt(Fs,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Rt},uProj:{value:new Rt},uRes:{value:new ot(t,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=qt(js,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new ot(1/t,1/e)},uProjInv:{value:new Rt}})}resize(t,e){this.rt.setSize(t,e),this.tmp.setSize(t,e),this.gtao.uniforms.uRes.value.set(t,e),this.blur.uniforms.uTexel.value.set(1/t,1/e)}render(t,e,s,n){const a=this.gtao.uniforms;a.tDepth.value=s,a.tG.value=n,a.uProjInv.value.copy(e.projectionMatrixInverse),a.uProj.value.copy(e.projectionMatrix),a.uFrame.value=this.frame++%16,Gt(t,this.gtao,this.tmp);const r=this.blur.uniforms;r.tAO.value=this.tmp.texture,r.tDepth.value=s,r.uProjInv.value.copy(e.projectionMatrixInverse),Gt(t,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const Ws=`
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
}`,Us=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class Vs{constructor(t,e){Y(this,"down",[]);Y(this,"up",[]);Y(this,"downMat");Y(this,"upMat");Y(this,"levels",5);this.downMat=qt(Ws,{tSrc:{value:null},uTexel:{value:new ot},uClamp:{value:40}}),this.upMat=qt(Us,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new ot},uMix:{value:.9}}),this.build(t,e)}build(t,e){for(const s of[...this.down,...this.up])s.dispose();this.down=[],this.up=[];for(let s=0;s<this.levels;s++){const n=Math.pow(2,s+1);this.down.push(jt(t/n,e/n)),this.up.push(jt(t/n,e/n))}}resize(t,e){this.build(t,e)}get output(){return this.up[0].texture}render(t,e,s,n){let a=e,r=s,h=n;for(let u=0;u<this.levels;u++)this.downMat.uniforms.tSrc.value=a,this.downMat.uniforms.uTexel.value.set(1/r,1/h),Gt(t,this.downMat,this.down[u]),a=this.down[u].texture,r=this.down[u].width,h=this.down[u].height;let l=this.down[this.levels-1].texture,i=this.down[this.levels-1].width,c=this.down[this.levels-1].height;for(let u=this.levels-1;u>=0;u--)this.upMat.uniforms.tLow.value=l,this.upMat.uniforms.tHigh.value=this.down[u].texture,this.upMat.uniforms.uTexel.value.set(1/i,1/c),this.upMat.uniforms.uMix.value=u===this.levels-1?0:.85,Gt(t,this.upMat,this.up[u]),l=this.up[u].texture,i=this.up[u].width,c=this.up[u].height}dispose(){for(const t of[...this.down,...this.up])t.dispose()}}const $s=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${U0}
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
}`,Bs=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${U0}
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
}`,Os=`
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
}`;class Hs{constructor(t,e){Y(this,"merged");Y(this,"ldr");Y(this,"fxaa");Y(this,"merge");Y(this,"comp");this.merged=jt(t,e,{generateMipmaps:!0,minFilter:Un}),this.ldr=jt(t,e,{type:Wo}),this.fxaa=qt(Os,{tSrc:{value:null},uRes:{value:new ot(t,e)}}),this.merge=qt($s,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new ot(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new kt(0,0,0,0)},uGRes:{value:new ot(t,e)}}),this.comp=qt(Bs,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new ot(t,e)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:H0.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:H0.halo},uFringe:{value:H0.fringe},uDistort:{value:H0.distort},uAutoExp:{value:1},uSunUV:{value:new K},uSunCol:{value:new be},uFlare:{value:1},uGlare:{value:new K},uWarm:Se.uSkyWarm})}resize(t,e){this.merged.setSize(t,e),this.ldr.setSize(t,e),this.comp.uniforms.uRes.value.set(t,e),this.fxaa.uniforms.uRes.value.set(t,e),this.merge.uniforms.uGRes.value.set(t,e)}setHaze(t,e,s,n){this.merge.uniforms.uHazeCol.value.set(t,e,s,n)}mergeInputs(t,e,s,n,a,r,h,l,i){const c=this.merge.uniforms;c.tDepth.value=h??null,l&&(c.uNear.value=l.near,c.uFar.value=l.far),i&&c.uShaftRes.value.copy(i),c.tColor.value=e,c.tG.value=s,c.tAO.value=n,c.tShaft.value=a,c.tSSR.value=r,c.uAO.value=n?1:0,c.uShaft.value=a?1:0,c.uSSR.value=r?1:0,Gt(t,this.merge,this.merged)}finish(t,e,s,n,a){const r=this.comp.uniforms;r.uSunUV.value.copy(a.sunUV),r.uSunCol.value.copy(a.sunCol),r.uFlare.value=a.flare,a.glare?r.uGlare.value.copy(a.glare):r.uGlare.value.set(0,0,0),r.tHdr.value=e,r.tBloom.value=s,r.tExp.value=n,r.tG.value=a.gbuf,r.uEV.value=a.ev,r.uBodycam.value=a.bodycam,r.uSharp.value=a.sharp,r.uGrain.value=a.grain,r.uTime.value=a.time,r.uTone.value=a.tone,r.uAutoExp.value=a.auto?1:0,Gt(t,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Gt(t,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const Ys=`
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
}`;class Xs{constructor(){Y(this,"a",jt(1,1));Y(this,"b",jt(1,1));Y(this,"mat");Y(this,"first",1);this.mat=qt(Ys,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new ot(1,1)}})}get texture(){return this.a.texture}render(t,e,s,n,a,r){const h=this.mat.uniforms;h.tColor.value=e,h.tG.value=r,h.tPrev.value=this.a.texture,h.uDt.value=Math.min(a,.1),h.uFirst.value=this.first,h.uSize.value.set(s,n),this.first=0,Gt(t,this.mat,this.b);const l=this.a;this.a=this.b,this.b=l}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const He={segments:24,rectangles:8,mats:4,air:4};function y0(o,t,e){if(t>e)throw new RangeError(`Pilot ${o}: ${t} entries exceed capacity ${e}`)}function f0(o){return{value:Array.from({length:o},()=>new kt(0,0,0,0))}}function X0(o,t){const e=new Map;for(const s of o){if(!s.id||e.has(s.id))throw Error(`Invalid or duplicate ${t} ID: ${s.id}`);e.set(s.id,s)}return e}function Ks(o){const t=X0(o,"section"),e=new Map;let s=0,n=0,a=0;for(const g of t.values()){e.set(g.id,X0(g.lanes,g.id+" lane")),X0(g.rectangles,g.id+" rectangle"),X0(g.mats,g.id+" mat");for(const y of g.lanes){if(y.pts.length<2)throw Error(`Empty lane ${g.id}/${y.id}`);s+=y.pts.length-1}n+=g.rectangles.length,a+=g.mats.length}y0("lane segments",s,He.segments),y0("rectangles",n,He.rectangles),y0("mats",a,He.mats);const r=f0(He.segments),h=f0(He.segments),l=f0(He.rectangles),i=f0(He.rectangles),c=f0(He.rectangles),u=f0(He.mats),f={value:new kt(0,0,0,0)};let v=0,p=0,d=0;for(const g of t.values()){const y=e.get(g.id);for(const w of[...y.keys()].sort()){const S=y.get(w);let k=0;for(let x=1;x<S.pts.length;x++){const[T,E]=S.pts[x-1],[ee,W]=S.pts[x],U=Math.hypot(ee-T,W-E);if(!(U>0&&Number.isFinite(U)&&S.hw>0))throw Error(`Invalid segment ${g.id}/${w}/${x-1}`);r.value[v].set(T,E,ee,W),h.value[v++].set(S.hw,S.front,k,S.kind),k+=U}}for(const w of g.rectangles)l.value[p].set(w.f.ox,w.f.oz,w.f.ax,w.f.az),i.value[p].set(w.a0,w.a1,w.c0,w.c1),c.value[p++].set(w.kind,w.y,0,0);for(const w of g.mats)u.value[d].set(w.x,w.z,w.along,w.angle),f.value.setComponent(d++,w.across)}function m(g,y,w){var k,x;const S=(x=(k=e.get(g))==null?void 0:k.get(y))==null?void 0:x.pts;if(!(S!=null&&S[w])||!S[w+1])throw Error(`Missing paving axis ${g}/${y}/${w}`);return{value:new kt(...S[w],...S[w+1])}}return{segment:m,uniforms:{uLaneA:r,uLaneB:h,uRectA:l,uRectB:i,uRectC:c,uMatA:u,uMatAcross:f}}}const Zs=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${He.air}]; uniform vec4 uAirB[${He.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${U0}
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
  for (int i = 0; i < ${He.air}; i++) {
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
  for (int i = 0; i < ${He.air}; i++) {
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
}`;class Qs{constructor(t,e,s,n){Y(this,"rt");Y(this,"mat");Y(this,"frame",0);Y(this,"invVP",new Rt);y0("shaft air boxes",n.length,He.air),this.rt=jt(t,e);const a=Array.from({length:He.air},()=>new kt),r=Array.from({length:He.air},()=>new kt);n.forEach((h,l)=>{a[l].set(h.cx,h.cz,h.halfLen,h.halfWidth),r[l].set(h.ax,h.az,h.density,h.height)}),this.mat=qt(Zs,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Rt},uCam:{value:new K},uSunDir:{value:new K},uSunColor:{value:new be},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:a},uAirB:{value:r}},{STEPS:String(s)})}setSteps(t){this.mat.defines.STEPS=String(t),this.mat.needsUpdate=!0}resize(t,e){this.rt.setSize(t,e)}render(t,e,s,n,a,r){const h=n.shadow.map;if(!h)return!1;const l=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),l.tDepth.value=s,l.tShadow.value=h.texture,l.uShadowMat.value.copy(n.shadow.matrix),l.uCam.value.copy(e.position),l.uSunDir.value.copy(n.position).sub(n.target.position).normalize(),l.uSunColor.value.copy(a),l.uFrame.value=this.frame++%32,l.uTime.value=performance.now()/1e3,l.uNear.value=e.near,l.uFar.value=e.far,l.uGain.value=r,l.uBias.value=Math.abs(n.shadow.bias)*1.5+2e-4,Gt(t,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const Js=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${U0}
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
}`;class ea{constructor(t,e,s){Y(this,"rt");Y(this,"mat");Y(this,"frame",0);this.rt=jt(t,e),this.mat=qt(Js,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Rt},uProjInv:{value:new Rt},uFrame:{value:0}},{SSR_STEPS:String(s)})}resize(t,e){this.rt.setSize(t,e)}render(t,e,s,n,a){const r=this.mat.uniforms;r.tColor.value=s,r.tDepth.value=n,r.tG.value=a,r.uProj.value.copy(e.projectionMatrix),r.uProjInv.value.copy(e.projectionMatrixInverse),r.uFrame.value=this.frame++%16,Gt(t,this.mat,this.rt)}dispose(){this.rt.dispose()}}const ta=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class oa{constructor(t,e){Y(this,"renderer");Y(this,"sceneRT");Y(this,"width",2);Y(this,"height",2);Y(this,"preset",r0.balanced);Y(this,"caps");Y(this,"ao",null);Y(this,"shafts",null);Y(this,"ssr",null);Y(this,"bloom");Y(this,"exposure",new Xs);Y(this,"comp");Y(this,"debugMat",qt(ta,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));Y(this,"airs",[]);Y(this,"sun",null);Y(this,"sunColor",new be(1,1,1));Y(this,"shaftGain",1);Y(this,"flare",1);Y(this,"glareWorld",null);Y(this,"glareAmt",0);Y(this,"glareV",new K);Y(this,"hazeDensity",.03);Y(this,"hazeScale",1.1);Y(this,"preRender",[]);Y(this,"debug",null);Y(this,"fixedExposure",null);Y(this,"viewEV",0);Y(this,"sunUV",new K);Y(this,"sunTmp",new K);Y(this,"camera",null);Y(this,"shaftResV",new ot(1,1));this.settings=e;const s=new Vn({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=s,s.toneMapping=$n,s.outputColorSpace=Bn,s.shadowMap.enabled=!0,s.shadowMap.type=On,s.shadowMap.autoUpdate=!1,s.autoClear=!0,s.setClearColor(0,1);const n=s.getContext(),a=typeof WebGL2RenderingContext<"u"&&n instanceof WebGL2RenderingContext;this.caps={webgl2:a,halfFloat:!!n.getExtension("EXT_color_buffer_half_float")||!!n.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:a?n.getParameter(n.MAX_SAMPLES):0}}setMergeHaze(){const t=Se.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,t>0?this.hazeDensity*t:0)}setQuality(t){this.preset=t,this.build()}fit(t,e,s,n=1){let a=t*s,r=e*s;const h=this.preset.maxPixels,l=Math.min(1,Math.sqrt(h/(a*r)))*n;a=Math.max(2,Math.round(a*l)),r=Math.max(2,Math.round(r*l)),!(a===this.width&&r===this.height&&this.sceneRT)&&(this.width=a,this.height=r,this.renderer.setPixelRatio(1),this.renderer.setSize(a,r,!1),this.build())}build(){var i,c,u,f;const t=this.width,e=this.height,s=this.preset,n=Math.min(s.msaa,this.caps.maxSamples);this.caps.msaa=n,(i=this.sceneRT)==null||i.dispose();const a=new Hn(t,e);a.type=Yn,this.sceneRT=new nn(t,e,{type:wo,format:s1,count:2,samples:n,minFilter:N0,magFilter:N0,depthBuffer:!0,depthTexture:a,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const r=v=>[Math.max(2,Math.round(t*v)),Math.max(2,Math.round(e*v))];if((c=this.ao)==null||c.dispose(),this.ao=null,s.gtao!=="off"){const[v,p]=r(s.gtao==="half"?.5:1);this.ao=new Ns(v,p)}(u=this.shafts)==null||u.dispose();const[h,l]=r(s.rayScale);if(this.shafts=new Qs(h,l,s.steps,this.airs),(f=this.ssr)==null||f.dispose(),this.ssr=null,s.ssr!=="off"){const[v,p]=r(s.ssr==="half"?.5:1);this.ssr=new ea(v,p,s.ssr==="full"?40:28)}this.bloom?this.bloom.resize(t,e):this.bloom=new Vs(t,e),this.comp?this.comp.resize(t,e):this.comp=new Hs(t,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(t){this.airs=t,this.sceneRT&&this.build()}render(t,e,s){const n=this.renderer,a=this.settings();for(const f of this.preRender)f(n,t,e);this.camera=e,Se.uExpTex.value=this.exposure.texture,n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(t,e);const r=this.sceneRT.depthTexture,h=this.sceneRT.textures[0],l=this.sceneRT.textures[1];let i=null;this.ao&&a.ao&&(this.ao.render(n,e,r,l),i=this.ao.rt.texture);let c=null;this.shafts&&a.shafts&&this.sun&&this.shafts.render(n,e,r,this.sun,this.sunColor,this.shaftGain)&&(c=this.shafts.rt.texture);let u=null;this.ssr&&a.reflections&&(this.ssr.render(n,e,h,r,l),u=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,h,l,i,c,u,r,e,this.shaftRes()),this.finishFrom(this.comp.merged.texture,s,a),n.setRenderTarget(null)}finishFrom(t,e,s){const n=this.renderer;if(this.bloom.render(n,t,this.width,this.height),this.exposure.render(n,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const a=this.debugMat.uniforms;let r=t;a.uMode.value=0,this.debug==="ao"&&this.ao?(r=this.ao.rt.texture,a.uMode.value=0):this.debug==="shafts"&&this.shafts?(r=this.shafts.rt.texture,a.uMode.value=2,a.uScale.value=1):this.debug==="g"?(r=this.sceneRT.textures[1],a.uMode.value=2,a.uScale.value=1):this.debug==="depth"?(r=this.sceneRT.depthTexture,a.uMode.value=1):this.debug==="ssr"&&this.ssr?(r=this.ssr.rt.texture,a.uMode.value=2):this.debug==="bloom"?(r=this.bloom.output,a.uMode.value=2,a.uScale.value=1):this.debug==="hdr"&&(r=this.sceneRT.textures[0],a.uMode.value=2,a.uScale.value=.3),a.tSrc.value=r,Gt(n,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const a=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),r=a.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new K(0,0,-1).applyQuaternion(this.camera.quaternion).dot(a)>0&&Math.abs(r.x)<.98&&Math.abs(r.y)<.98&&this.sunUV.set(r.x*.5+.5,r.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const a=this.glareWorld.clone().project(this.camera),r=this.glareWorld.clone().sub(this.camera.position),h=new K(0,0,-1).applyQuaternion(this.camera.quaternion);r.dot(h)>0&&Math.abs(a.x)<.95&&Math.abs(a.y)<.95&&this.glareV.set(a.x*.5+.5,a.y*.5+.5,this.glareAmt)}this.comp.finish(n,t,this.bloom.output,this.exposure.texture,{glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:s.exposure+this.viewEV,bodycam:s.bodycam,sharp:s.sharpness,grain:s.grain?.019:0,time:e.time,tone:s.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(t,e){const s=this.renderer,n=this.settings();for(const u of this.preRender)u(s,t,e);s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(t,e);const a=this.sceneRT.depthTexture,r=this.sceneRT.textures[0],h=this.sceneRT.textures[1];let l=null;this.ao&&n.ao&&(this.ao.render(s,e,a,h),l=this.ao.rt.texture);let i=null;this.shafts&&n.shafts&&this.sun&&this.shafts.render(s,e,a,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let c=null;return this.ssr&&n.reflections&&(this.ssr.render(s,e,r,a,h),c=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,r,h,l,i,c,a,e,this.shaftRes()),this.comp.merged.texture}}const Lt=Math.PI/180;function na(o,t,e){const n=o.getTime()/864e5+24405875e-1-2451545,a=(280.46+.9856474*n)%360,r=(357.528+.9856003*n)%360*Lt,h=(a+1.915*Math.sin(r)+.02*Math.sin(2*r))*Lt,l=(23.439-4e-7*n)*Lt,i=Math.asin(Math.sin(l)*Math.sin(h)),c=Math.atan2(Math.cos(l)*Math.sin(h),Math.cos(h)),f=((280.46061837+360.98564736629*n)%360+e)*Lt-c,v=t*Lt,p=Math.sin(v)*Math.sin(i)+Math.cos(v)*Math.cos(i)*Math.cos(f),d=Math.asin(p),m=Math.atan2(Math.sin(f),Math.cos(f)*Math.sin(v)-Math.tan(i)*Math.cos(v))+Math.PI;return{elevation:d/Lt,azimuth:(m/Lt%360+360)%360}}function sa(o){const t=o.elevation*Lt,e=o.azimuth*Lt;return[Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t)]}function aa(o){const t=Math.max(o,1.5),e=1/(Math.sin(t*Lt)+.15*Math.pow(t+3.885,-1.253)),n=[.115,.17,.27].map(r=>Math.exp(-r*e)),a=Math.max(...n);return[n[0]/a,n[1]/a,n[2]/a]}const ra={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},v0={el:NaN,az:NaN},Zt={el:NaN,az:NaN};function C1(o){const t=ra[o],e=na(new Date(t.when),Ds,Cs);t.el!==void 0&&t.az!==void 0&&(e.elevation=t.el,e.azimuth=t.az),o==="golden"&&Number.isFinite(Zt.el)&&Number.isFinite(Zt.az)&&(e.elevation=Zt.el,e.azimuth=Zt.az),Number.isFinite(v0.el)&&(e.elevation=v0.el),Number.isFinite(v0.az)&&(e.azimuth=v0.az);const s=sa(e),n=new K(s[0],s[1],s[2]).normalize(),a=aa(o==="golden"?Math.min(e.elevation,Se.uSkyWarm.value>0?5.5:8.5):e.elevation),r=new be(a[0],a[1],a[2]);return Se.uSunDir.value.copy(n),Se.uSunColor.value.copy(r),Se.uSunIntensity.value=t.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),Se.uSkyHorizon.value.setRGB(...t.horizon),Se.uSkyMid.value.setRGB(...t.mid),Se.uSkyZenith.value.setRGB(...t.zenith),Se.uSkyGlow.value.setRGB(...t.glow),Se.uSkyGround.value.setRGB(...t.ground),{preset:o,sun:e,dir:n,colour:r}}const ia=`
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
}`,ca=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,A1=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${ia}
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
}`;function E1(o,t){const e={};o?e.MRT="1":e.ENVCOOL="1",t&&(e.DISC="1",e.MOUNTAINS="1");const s=o?A1:A1.replace("layout(location = 1) out highp vec4 gNormal;","");return new r1({vertexShader:ca,fragmentShader:s,defines:e,uniforms:{uSunDir:Se.uSunDir,uSunColor:Se.uSunColor,uSkyHorizon:Se.uSkyHorizon,uSkyMid:Se.uSkyMid,uSkyGain:o?Se.uSkyGain:{value:1},uExpTex:Se.uExpTex,uSkyZenith:Se.uSkyZenith,uSkyGlow:Se.uSkyGlow,uSkyGround:Se.uSkyGround,uSkyWarm:Se.uSkyWarm,uDisc:{value:60}},side:Qn,depthWrite:!1,depthTest:!1,toneMapped:!1})}class la{constructor(t){Y(this,"dome");Y(this,"cubeRT");Y(this,"cubeCam");Y(this,"capScene",new a1);Y(this,"pmrem");Y(this,"envRT",null);this.renderer=t;const e=new sn(1,3);this.dome=new _e(e,E1(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const s=new _e(e,E1(!1,!1));s.frustumCulled=!1,this.capScene.add(s),this.cubeRT=new Xn(128,{type:wo,generateMipmaps:!1}),this.cubeCam=new Kn(.1,10,this.cubeRT),this.pmrem=new Zn(t)}refreshEnvironment(t){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,t.environment=e.texture}follow(t){this.dome.position.copy(t.position),this.dome.scale.setScalar(100)}}function ua(){const o=b1.shadowmap_pars_fragment;if(o.includes("PILOT_PCSS"))return;const t=`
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
float getShadowOrig(`;b1.shadowmap_pars_fragment=o.replace("float getShadow(",t)}function fa(o,t,e,s){const n=s??A0,a=s??Ts,r=new K((n.x0+n.x1)/2,2,(n.z0+n.z1)/2);o.target.position.copy(r),o.target.updateMatrixWorld();const h=r.clone().addScaledVector(t,200);o.position.copy(h),o.updateMatrixWorld();const l=o.shadow.camera;l.position.copy(h),l.lookAt(r),l.updateMatrixWorld(!0);const i=l.matrixWorldInverse.copy(l.matrixWorld).invert(),c=[n.x0-3,n.x1+3],u=[n.z0-3,n.z1+3];let f=1/0,v=-1/0,p=1/0,d=-1/0;const m=new K;for(const W of c)for(const U of u)for(const H of[s?-4:-.5,8])m.set(W,H,U).applyMatrix4(i),f=Math.min(f,m.x),v=Math.max(v,m.x),p=Math.min(p,m.y),d=Math.max(d,m.y);let g=1/0,y=-1/0;for(const W of[a.x0,a.x1])for(const U of[a.z0,a.z1])for(const H of[s?-4:-1,14])m.set(W,H,U).applyMatrix4(i),g=Math.min(g,-m.z),y=Math.max(y,-m.z);l.left=f,l.right=v,l.bottom=p,l.top=d,l.near=Math.max(.5,g-5),l.far=y+5,l.updateProjectionMatrix();const w=v-f,S=d-p,k=e/Math.max(w,S),x=Math.min(e,Math.max(256,Math.ceil(w*k/64)*64)),T=Math.min(e,Math.max(256,Math.ceil(S*k/64)*64));o.shadow.mapSize.set(x,T),o.shadow.map&&(o.shadow.map.dispose(),o.shadow.map=null);const E=l.far-l.near,ee=Math.max(w,S)/e;return o.shadow.bias=-.05/E,o.shadow.normalBias=ee*2.6,o.shadow.radius=1,Se.uPcss.value.set(E,ee,2*Math.tan(.265*Math.PI/180),14),{range:E,texelM:ee}}const R1="villacana-pilot-settings-v2";class q1{constructor(t={}){Y(this,"value");Y(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(R1)??"{}")}catch{}this.value={...D1,...e,...t},this.value.quality in r0||(this.value.quality=D1.quality)}set(t,e){if(this.value[t]!==e){this.value[t]=e;try{localStorage.setItem(R1,JSON.stringify(this.value))}catch{}for(const s of this.listeners)s(this.value,t)}}on(t){this.listeners.push(t)}static defaultQuality(t){return t?"performance":"balanced"}}const i0=tt(vt.axis.origin,vt.axis.along),l0=(o,t)=>Ue(i0,o,t),m0=(o,t)=>re(i0,o,t),gn=30,ha=tt(Mt.foot,[Mt.toward[0]-Mt.foot[0],Mt.toward[1]-Mt.foot[1]]),wn=o=>re(ha,gn,-o),bo=l0(...wn(0))[0],S0=[[2,.85],[6.4,.95],[vt.slot,.57],[vt.crossing,.57],[bo,.6]];function g0(o){for(let t=1;t<S0.length;t++){const[e,s]=S0[t-1],[n,a]=S0[t];if(o<=n)return s+(a-s)*Math.max(0,(o-e)/(n-e))}return .6}function da(o,t){const[e,s]=l0(o,t);return e>=2&&e<bo&&Math.abs(s)<1.15?g0(e):void 0}function pa(o,t){const[e,s]=l0(o,t);return e>=2.2&&e<bo+.35&&Math.abs(s)<(e<=11.45?.78:.69)}function $o(o,t){const[e,s]=l0(o,t);return e<25.6&&Math.abs(s)<2.3}function va(o,t){const[e,s]=l0(o,t);return e>14&&e<25.7&&s>0&&s<2.25}function ma(o,t){const[e,s]=l0(o,t);return s>0&&s<1.25&&(Math.abs(e-17.48)<.93&&s>.67||Math.abs(e-22.83)<.86&&s>.54)}function Bo(o){const t=o.map(e=>e.length);return()=>o.forEach((e,s)=>{e.length=t[s]})}const Qt={x:-170.47,z:63.99,turn:-45,soil:.6},ga=`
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
`,wa=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,xa=`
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
`;function Le(o){const t={color:16777215,roughness:1,metalness:0,...o.params??{}},e=o.physical?new Jn({...t,clearcoat:1}):new es(t);return e.shadowSide=Ot,e.onBeforeCompile=s=>{if(s.uniforms.uTime=Se.uTime,s.uniforms.uWind=Se.uWind,s.uniforms.uSunDir=Se.uSunDir,s.uniforms.uSunColor=Se.uSunColor,s.uniforms.uBounce=Se.uBounce,s.uniforms.uProbeOn=Se.uProbeOn,s.uniforms.uProbeA=Se.uProbeA,s.uniforms.uProbeB=Se.uProbeB,s.uniforms.uProbeC=Se.uProbeC,s.uniforms.uProbeD=Se.uProbeD,s.uniforms.uProbeOrigin=Se.uProbeOrigin,s.uniforms.uProbeSize=Se.uProbeSize,s.uniforms.uPcss=Se.uPcss,s.uniforms.uFlash=Se.uFlash,s.uniforms.uCoverA=Se.uCoverA,s.uniforms.uCoverB=Se.uCoverB,s.uniforms.uGroundBounce=Se.uGroundBounce,s.uniforms.uSkyWarm=Se.uSkyWarm,o.uniforms)for(const a of Object.keys(o.uniforms))s.uniforms[a]=o.uniforms[a];s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${wa}
${o.vertexPars??""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${o.vertexBegin??"vPSway = 0.0;"}`).replace("#include <project_vertex>",`#include <project_vertex>
 { vec4 pw = vec4(transformed, 1.0); vec3 pn = objectNormal;
   #ifdef USE_INSTANCING
     pw = instanceMatrix * pw; pn = mat3(instanceMatrix) * pn;
   #endif
   vPWorld = (modelMatrix * pw).xyz; vPNormal = normalize(mat3(modelMatrix) * pn); }
 vPUv = uv; vPSeed = aSeed;
 #ifdef USE_INSTANCING
   vPSeed = fract(float(gl_InstanceID) * 0.6180339 + aSeed);
 #endif`);let n=s.fragmentShader;n=n.replace("#include <common>",`#include <common>
${ga}
${o.surface}`),n=n.replace("#include <map_fragment>",`PS ps = pilotSurface(vPWorld, vPUv, normalize(vPNormal));
       #ifdef USE_MAP
         { vec4 mc = texture2D(map, vMapUv); ps.albedo = mix(ps.albedo, mc.rgb, mc.a); }
       #endif
       diffuseColor.rgb = ps.albedo; diffuseColor.a *= ps.alpha;
       ${o.alphaTest?`if (diffuseColor.a < ${o.alphaTest.toFixed(3)}) discard;`:""}`),n=n.replace("#include <roughnessmap_fragment>","float roughnessFactor = ps.rough;"),n=n.replace("#include <metalnessmap_fragment>","float metalnessFactor = ps.metal;"),n=n.replace("#include <normal_fragment_maps>","normal = pilotBump( normal, ps.height, ps.bump );"),n=n.replace("#include <emissivemap_fragment>","totalEmissiveRadiance += ps.emissive;"),n=n.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      { vec3 dn = dFdx(normal); vec3 dm = dFdy(normal); float var = 0.25 * (dot(dn, dn) + dot(dm, dm));
        material.roughness = clamp(sqrt(material.roughness * material.roughness + min(2.0 * var, 0.18)), 0.04, 1.0); }
      #ifdef USE_CLEARCOAT
        { vec3 dn2 = dFdx(normal); vec3 dm2 = dFdy(normal); float var2 = 0.25 * (dot(dn2, dn2) + dot(dm2, dm2));
          float nv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
          float cr = ps.ccRough + 0.08 * pow(1.0 - nv, 4.0);
          material.clearcoat = ps.clear; material.clearcoatRoughness = clamp(sqrt(cr * cr + min(3.0 * var2, 0.25)), 0.03, 1.0); }
      #endif`),n=n.replace("#include <lights_fragment_maps>",xa),n=n.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${o.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${o.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),n=n.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${o.translucency||o.key==="foliagecore"?" + 2.0":""}, ${o.transparent?"0.0":"g_sunVis"});`),s.fragmentShader=n},e.customProgramCacheKey=()=>o.key,e}async function ba(){const{scene:o}=await new Fn().loadAsync(ts("/models/plants/banana.glb"));return o.name="miguel-banana-1",o.position.set(Qt.x,Qt.soil-.012,Qt.z),o.rotation.y=Qt.turn*Math.PI/180,o.traverse(t=>{var n;if(!(t instanceof _e))return;const e=t.material,s=e.name==="banana-leaf";t.material=Le({key:e.name,params:{side:Ot,map:e.map,alphaTest:e.alphaTest},translucency:s,alphaTest:e.alphaTest,uniforms:{uAtlas:{value:e.map},uGlow:{value:e.emissiveMap??e.map}},surface:`
uniform sampler2D uAtlas;
uniform sampler2D uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  vec4 texel=texture2D(uAtlas,uv);
  s.alpha=texel.a;
  s.emissive=texture2D(uGlow,uv).rgb*${(e.emissive.r*8).toFixed(3)};
  s.trans=${s?"0.6":"0.0"};
  s.rough=0.62;
  return s;
}`}),t.castShadow=t.receiveShadow=!0,(n=e.normalMap)==null||n.dispose(),t.material.addEventListener("dispose",()=>{var a;return(a=e.emissiveMap)==null?void 0:a.dispose()}),e.dispose()}),o}class qe{constructor(){Y(this,"pos",[]);Y(this,"nor",[]);Y(this,"uv",[]);Y(this,"idx",[]);Y(this,"seeds",[]);Y(this,"seed",0);Y(this,"extra",{});Y(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(t,e){this.extra[t]||(this.extra[t]=new Array(this.vertexCount*e).fill(0),this.extraSize[t]=e)}vertex(t,e,s,n,a){const r=this.vertexCount;this.pos.push(t[0],t[1],t[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(s,n),this.seeds.push(this.seed);for(const h of Object.keys(this.extra)){const l=this.extraSize[h],i=a&&a[h]?a[h]:new Array(l).fill(0);for(let c=0;c<l;c++)this.extra[h].push(i[c])}return r}tri(t,e,s){this.idx.push(t,e,s)}quad(t,e,s,n,a=0,r=0,h){const l=G1(t,e,n),i=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),c=Math.hypot(n[0]-t[0],n[1]-t[1],n[2]-t[2]),u=this.vertex(t,l,a,r,h),f=this.vertex(e,l,a+i,r,h),v=this.vertex(s,l,a+i,r+c,h),p=this.vertex(n,l,a,r+c,h);this.tri(u,f,v),this.tri(u,v,p)}quadUV(t,e,s,n,a,r,h,l){const i=G1(t,e,n),c=this.vertex(t,i,a[0],a[1]),u=this.vertex(e,i,r[0],r[1]),f=this.vertex(s,i,h[0],h[1]),v=this.vertex(n,i,l[0],l[1]);this.tri(c,u,f),this.tri(c,f,v)}box(t,e,s,n,a,r){this.quad([t,e,r],[n,e,r],[n,a,r],[t,a,r],t,e),this.quad([n,e,s],[t,e,s],[t,a,s],[n,a,s],-n,e),this.quad([n,e,r],[n,e,s],[n,a,s],[n,a,r],r,e),this.quad([t,e,s],[t,e,r],[t,a,r],[t,a,s],-s,e),this.quad([t,a,r],[n,a,r],[n,a,s],[t,a,s],t,-r),this.quad([t,e,s],[n,e,s],[n,e,r],[t,e,r],t,s)}obox(t,e,s,n,a,r,h,l){const i=-n,c=s,u=a/2,f=r/2,v=(w,S)=>[t+s*w+i*S,e+n*w+c*S],p=v(-u,-f),d=v(u,-f),m=v(u,f),g=v(-u,f),y=(w,S)=>this.quad([w[0],h,w[1]],[S[0],h,S[1]],[S[0],l,S[1]],[w[0],l,w[1]],0,h);y(d,p),y(m,d),y(g,m),y(p,g),this.quad([p[0],l,p[1]],[g[0],l,g[1]],[m[0],l,m[1]],[d[0],l,d[1]],0,0)}horizontal(t,e,s=!0,n,a=[]){const r=[...t];for(const f of a)r.push(...f);const h=t.map(f=>new ot(f[0],f[1])),l=a.map(f=>f.map(v=>new ot(v[0],v[1]))),i=i1.triangulateShape(h,l),c=s?[0,1,0]:[0,-1,0],u=this.vertexCount;for(const f of r){const v=n?n(f[0],f[1]):[f[0],f[1]];this.vertex([f[0],e,f[1]],c,v[0],v[1])}for(const f of i){const v=r[f[0]],p=r[f[1]],d=r[f[2]];(p[0]-v[0])*(d[1]-v[1])-(p[1]-v[1])*(d[0]-v[0])<0===s?this.tri(u+f[0],u+f[1],u+f[2]):this.tri(u+f[0],u+f[2],u+f[1])}}merge(t){const e=this.vertexCount;this.pos.push(...t.pos),this.nor.push(...t.nor),this.uv.push(...t.uv),this.seeds.push(...t.seeds);for(const s of t.idx)this.idx.push(s+e)}build(){const t=new It;t.setAttribute("position",new Be(this.pos,3)),t.setAttribute("normal",new Be(this.nor,3)),t.setAttribute("uv",new Be(this.uv,2)),t.setAttribute("aSeed",new Be(this.seeds,1));for(const e of Object.keys(this.extra))t.setAttribute(e,new Be(this.extra[e],this.extraSize[e]));return t.setIndex(this.vertexCount>65535?new an(this.idx,1):new rn(this.idx,1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}}function G1(o,t,e){const s=t[0]-o[0],n=t[1]-o[1],a=t[2]-o[2],r=e[0]-o[0],h=e[1]-o[1],l=e[2]-o[2];let i=n*l-a*h,c=a*r-s*l,u=s*h-n*r;const f=Math.hypot(i,c,u)||1;return i/=f,c/=f,u/=f,[i,c,u]}function Oe(o){let t=o>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function n0(o){let t=2166136261;for(let e=0;e<o.length;e++)t^=o.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function D(o,t,e){return t+(e-t)*o()}const Ht=(o,t,e)=>new K(t*Math.cos(o),e,t*Math.sin(o));function xn(o,t,e,s){function n(l,i,c){e(l,i,.005,.0015,3);const u=o()*.5;for(let f=0;f<11;f++){const v=f*2.4+i.x*.9,p=f%2===0||t>=.75,d=.06+o()*.085,m=.023+o()*.025,g=.035+o()*.086,y=.045+o()*.075,w=u+.18*o();p&&s(l.clone().lerp(i,f/10),v,d,m,g,y,w)}if(c&&o()<.34)for(let f=0;f<6;f++)s(i,f*1.047,.044,.03,.055+o()*.029,.025,c)}function a(l,i,c,u,f=0){for(let v=0;v<8;v++){const p=v*2.4+i,d=l.clone().add(Ht(p,u*.58,c*(.34+o()*.31)));e(l,d,.017,.006,5);for(let m=0;m<5;m++){const g=p+m*.91-1.82,y=d.clone().add(Ht(g,u*(.34+o()*.45),c*(.08+o()*.35)));n(d,y,f)}}}function r(l,i,c,u){e(l,i,.026,.017),e(i,c,.018,.009);for(let f=0;f<8;f++){const v=c.clone().lerp(i,o()**2),p=v.clone().add(Ht(2.4*f,.19+o()*.24,o()*.45-.12));e(v,p,.009,.004,4);for(let d=0;d<4;d++)n(p,p.clone().add(Ht(d*1.57,.12+o()*.15,o()*.43-.22)),u)}}function h(l,i,c){e(l,i,.133,.085,9);for(const u of c)e(i,u,.078,.051,9);for(let u=0;u<13;u++){const f=c[u%c.length],v=f.clone().add(Ht(u*2.4,.23+o()*.23,.04+o()*.2)),p=v.clone().add(Ht(u*2.4+.38,.39+o()*.64,.11+o()*.84));e(f,v,.042,.03),e(v,p,.03,.013);for(let d=0;d<12;d++){const m=p.clone().add(Ht(d*2.4,.52,o()*.83-.31));e(p,m,.014,.004,4);for(let g=0;g<6;g++)n(m,m.clone().add(Ht(g,.28,o()*.55-.26)),0)}}}return{climber:r,shrub:a,tree:h}}function w0(o,t,e,s){const n=t.map(([a,r,h])=>[a,s??r-e,h]);if(n.some((a,r)=>!(a[1]<t[r][1])))throw Error("Slab needs positive thickness");o.quad(...t),o.quad(n[3],n[2],n[1],n[0]);for(let a=0;a<4;a++){const r=(a+1)%4;o.quad(n[a],n[r],t[r],t[a])}}function ho(o,t){if(t.length<2)throw Error("Sweep needs at least two sections");const e=t.length-1;for(let u=1;u<=e;u++){const f=t[u-1],v=t[u];for(let p=0;p<4;p++){const d=(p+1)%4;o.quad(f[p],f[d],v[d],v[p])}}const[s,n,a,r]=t[0];o.quad(r,a,n,s);const[h,l,i,c]=t[e];o.quad(h,l,i,c)}function I1(o,t){ho(o,t.map(({left:e,right:s,base:n,top:a})=>{if(!(a>n)||e[0]===s[0]&&e[1]===s[1])throw Error("Wall needs positive height and width");return[[e[0],n,e[1]],[e[0],a,e[1]],[s[0],a,s[1]],[s[0],n,s[1]]]}))}function Oo(o,t,e,s,n,a=[]){if(!(s>e))throw Error("Wall needs positive thickness");const r=[n,...a].map((u,f)=>{const v=u[0],p=u.at(-1);p&&v[0]===p[0]&&v[1]===p[1]&&(u=u.slice(0,-1));const d=io(u);if(!d)throw Error("Empty wall contour");return d>0==(f===0)?u:[...u].reverse()}),h=([u,f],v)=>{const[p,d]=re(t,u,v);return[p,f,d]},l=r.map(u=>u.map(([f,v])=>new ot(f,v))),i=i1.triangulateShape(l[0],l.slice(1)),c=r.flat();for(const u of[-1,1]){const f=o.vertexCount,v=[t.cx*u,0,t.cz*u];for(const p of c)o.vertex(h(p,u<0?e:s),v,...p);for(const[p,d,m]of i)u>0?o.tri(f+p,f+d,f+m):o.tri(f+p,f+m,f+d)}for(const u of r)u.forEach((f,v)=>{const p=u[(v+1)%u.length];o.quad(h(f,e),h(p,e),h(p,s),h(f,s))})}function Re(o,t,e){const[s,n]=m0(o,t);return new K(s,e,n)}const mt=o=>[o.x,o.y,o.z];function nt(o,t,e,s,n=s,a=6){const r=e.clone().sub(t).normalize(),h=r.clone().cross(Math.abs(r.y)>.9?new K(1,0,0):new K(0,1,0)).normalize(),l=r.clone().cross(h),i=c=>h.clone().multiplyScalar(Math.cos(c*2*Math.PI/a)).addScaledVector(l,Math.sin(c*2*Math.PI/a));for(let c=0;c<a;c++){const u=i(c),f=i(c+1);if(a>=6&&s>=.01)for(const[v,p,d]of[[t,s,-1],[e,n,1]]){const m=mt(r.clone().multiplyScalar(d)),g=o.vertex(mt(v),m,0,0),y=w=>o.vertex(mt(v.clone().addScaledVector(w,p)),m,w.dot(h)*p,w.dot(l)*p);o.tri(g,y(d>0?u:f),y(d>0?f:u))}o.quad(mt(t.clone().addScaledVector(u,s)),mt(t.clone().addScaledVector(f,s)),mt(e.clone().addScaledVector(f,n)),mt(e.clone().addScaledVector(u,n)))}}function ya(o,t,e,s){const n=o.outline,a=n.length;function r(y,w){return n.map(([S,k],x)=>{const T=n[(x+a-1)%a],E=n[(x+1)%a],[ee,W]=xo(S-y*Math.sign(E[1]-T[1]),k+y*Math.sign(E[0]-T[0]));return[ee,w,W]})}const h=o.height,l=o.wall,i=h-.052,c=r(.012,0),u=r(.012,h-.04),f=r(0,h-.04),v=r(0,h),p=r(l,h),d=r(l,i);function m(y,w,S){for(let k=0;k<a;k++){const x=(k+1)%a;y.quad(w[k],S[k],S[x],w[x])}}m(t,c,u),m(e,u,f),m(e,f,v),m(e,v,p),m(t,p,d);function g(y,w,S){const k=w.map(x=>y.vertex(x,[0,S,0],x[0],x[2]));for(const[x,T,E]of i1.triangulateShape(w.map(([ee,,W])=>new ot(ee,W)),[]))y.tri(k[x],k[S>0?E:T],k[S>0?T:E])}return g(s,d,1),g(t,c,-1),i}function Sa(o,t,e,s){const{width:n,bottom:a,height:r,projection:h,bars:l,mid:i,frame:c}=o;function u(d,m,g,y,w,S,k){const x=(T,E)=>{const[ee,W]=re(c,i+T,-E);return[ee,k,W]};w0(d,[x(m,w),x(m,y),x(g,y),x(g,w)],k-S)}const f=n/2,v=h,p=a+r;u(s,-f-.07,f+.07,0,v+.035,a-.055,a),u(t,-f,f,0,.038,a,p);for(const d of[-f,0,f])u(t,d-.025,d+.025,.038,.073,a,p);for(let d=a+.045;d<p-.05;d+=.088)for(const m of[-1,1]){const g=m*f/2;u(t,g-f/2+.028,g+f/2-.028,.038,.06,d,d+.078)}for(let d=0;d<l;d++){const m=-f+d*n/(l-1);u(e,m-.012,m+.012,v-.012,v+.012,a,p)}for(const d of[-1,1]){const m=d*f;u(e,m-.012,m+.012,v/2-.012,v/2+.012,a,p);for(const g of[a+.04,a+.48,p-.1])u(e,m-.016,m+.016,.065,v-.012,g,g+.03)}for(const d of[a+.04,a+.48,p-.1])u(e,-f-.025,f+.025,v+.012,v+.04,d,d+.03)}function Ma(o,t){const e=new Nt;e.name="MP2";const s=new Map;function n(c){return s.has(c)||s.set(c,new qe),s.get(c)}const a=new qe,r=n("bark");function h(c,u,f,v,p,d,m){const g=new K(Math.cos(u),0,Math.sin(u)),y=new K(-g.z,0,g.x);a.seed=m;const w=(S,k)=>mt(c.clone().addScaledVector(g,f*S).addScaledVector(y,v*k).add(new K(0,p*S-d*S*S-.26*v*Math.abs(k),0)));for(const S of[-1,1])a.quad(w(0,0),w(.48,0),w(.48,S),w(0,S*.03)),a.quad(w(.48,0),w(1,0),w(1,S*.035),w(.48,S))}for(const c of vs){const u=ya(c,n("stucco"),n("coping"),n("soilMound")),f=c.planting;for(let v=0,p=f.along[0];p<=f.along[1]+1e-6;p+=f.spacing,v++){const d=Oe(n0(c.id+"-"+v)),[m,g]=xo(p,f.across),y=new K(m,u-.009,g);if(f.kind==="mixed"&&v%2)for(let w=0;w<30;w++)h(y,w*2.4,.09+.16*d(),.012+.015*d(),.34+.37*d(),.075+.22*d(),.35+.35*d());else{const w=xn(d,t,(k,x,T,E,ee)=>nt(r,k,x,T,E,ee),h),S=f.scale*(c.id==="south-lane-right-far-bed"&&v===0?.42:.68);w.shrub(y,d()*6.28,f.scale*f.heightScale*(.93+.16*d()),S)}}}for(const c of pn)Sa(c,n("timberDark"),n("ironBlack"),n("terracotta"));const l=Le({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});l.side=Ot;function i(c,u,f){const v=new _e(u.build(),f);v.name="MP2-"+c,v.castShadow=v.receiveShadow=!0,e.add(v)}i("leaves",a,l);for(const[c,u]of s)i(c,u,o[c]);return e.userData.dispose=()=>{e.removeFromParent();for(const c of e.children)c instanceof _e&&c.geometry.dispose();l.dispose()},e}const Ut=.5,s0=Et.steps.end+.65;function ka(o,t){const e=[],s=([se,de],he)=>[se,he,de],n=(se,de,he)=>s(re(o,se,de),he),a=(se,de,he)=>s(re(t,se,de),he),r=Et.steps.width/2,h=Et.steps.risers[0],l=Et.steps.end,i=p0.planter.ring,c=s(i[5],0),u=s(i[4],0),f=s(i[3],0),v=n(h,-r,0),p=n(l,-r,Ut),d=n(s0,-r,Ut),m=n(s0,r,Ut),g=a(Ie.end,Ie.across[1],Ut),y=a(Ie.end,1.05,Ut),w=[-139.4,Ut,99.8],S=[-141.1,0,99.8],k=n(s0+1.6,-r,0),x=(se,de,he,C)=>e.push([se,de,he],[se,he,C]);x(v,p,w,c),e.push([c,w,u],[u,w,f]),e.push([f,w,y]),x(p,d,S,w),e.push([d,k,S],[S,y,w]);const T=s(co(Je,-1),Ne(Je)),E=34.18,ee=s(co(E,-1),Ne(E)),W=s(co(E,-1.45),0);e.push([S,T,y],[S,W,T],[T,W,ee]),x(f,y,g,a(.62,Ie.across[1],0));const U=n(l,r,Ut),H=n(s0,1.6,0);x(p,U,m,d),x(d,m,n(s0+1.6,r,0),k),x(U,m,H,n(h,r,0)),e.push([m,H,n(s0+1.6,r,0)]);const fe=e.map(([se,de,he])=>{const C=de[0]-se[0],F=de[2]-se[2],J=he[0]-se[0],le=he[2]-se[2],me=C*le-F*J,ye=de[1]-se[1],Ae=he[1]-se[1],Ee=(F*Ae-ye*le)/me,we=(ye*J-C*Ae)/me,z=Math.hypot(Ee,1,we),j=[Ee/z,1/z,we/z];return{a:se,b:de,c:he,dx:C,dz:F,ex:J,ez:le,det:me,normal:j}});return{height(se,de){if(!(se<-146||se>-135||de<87||de>102))for(const{a:he,b:C,c:F,dx:J,dz:le,ex:me,ez:ye,det:Ae}of fe){const Ee=((se-he[0])*ye-(de-he[2])*me)/Ae,we=((de-he[2])*J-(se-he[0])*le)/Ae;if(Ee>=-1e-8&&we>=-1e-8&&Ee+we<=1+1e-8)return(1-Ee-we)*he[1]+Ee*C[1]+we*F[1]}},draw(se){for(const{a:de,b:he,c:C,det:F,normal:J}of fe){const le=me=>se.vertex(me,J,me[0],me[2]);se.tri(le(de),le(F<0?he:C),le(F<0?C:he))}}}}const[za,K0]=_0,Pa=`
  vec2 offsetMP=wp.xz-vec2(${ge(Kt.ox)},${ge(Kt.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${ge(Kt.ax)},${ge(Kt.az)})),
               dot(offsetMP,vec2(${ge(Kt.cx)},${ge(Kt.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${ge(b0.paving.along[0])} && mp.x<${ge(_0[0].a)} &&
       mp.y>=${ge(b0.paving.across[0])} && mp.y<=${ge(b0.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${_0.map(({a:o,b:t,l:e,r:s,t:n,s:a})=>`
    if(mp.x>=${ge(o)} && mp.x<${ge(t)}) bounds=mix(vec2(${ge(e)},${ge(n)}),vec2(${ge(s)},${ge(a)}),(mp.x-${ge(o)})/${ge(t-o)});`).join("")}
    bool apron=mp.x>=${ge(zo.along[0])} && mp.x<${ge(zo.along[1])} && mp.y<${ge(zo.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${ge(W0.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${ge(K0.a)} && mp.x<${ge(K0.b)})
        right=mix(${ge(za.s)},right,smoothstep(${ge(K0.a)},${ge(K0.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${ge(W0.columns)}*pitch/(right-bounds.x),mp.x-${ge(_0[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,_1=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],Ta=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],bn=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],f1=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],h1=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],d1=Ta;function yo(o){const[t,e,s,n]=ps(o);return(a,r,h=0)=>{if(a<t-h||a>s+h||r<e-h||r>n+h)return!1;if($t(a,r,o))return!0;if(h>0){for(let l=0,i=o.length-1;l<o.length;i=l++)if(hn(a,r,...o[i],...o[l])<h)return!0}return!1}}const Da=yo(d1),Ca=yo(f1),Aa=yo(bn),Ea=yo(h1);function Ho(o,t){return Aa(o,t)||Ea(o,t)}function Ra(){const o=document.createElement("canvas");o.width=2048,o.height=1024;const t=o.getContext("2d");t.fillStyle="black",t.fillRect(0,0,2048,1024);const e=1024/24;function s(r,h){t.beginPath();for(const[l,i]of r)t.lineTo(l,i);t.closePath(),t.fillStyle=h,t.fill()}function n(r,h){t.strokeStyle=h,t.lineWidth=r,t.stroke()}for(const[r,h,l,i,c]of[[0,-189,8,d1,bn],[1024,-141,80,f1,h1]]){if(t.save(),t.beginPath(),t.rect(r,0,1024,1024),t.clip(),t.setTransform(e,0,0,e,r-h*e,-l*e),t.lineJoin="round",!r){const u=w1.surfaces.find(f=>f.id==="north-pool-lawn");s(u.outline,"#004000");for(const f of w1.surfaces)if(f.finish==="crazy-paving"){f.outline&&s(f.outline,"#400000");for(const v of f.lines??[]){t.beginPath();for(const[p,d]of v)t.lineTo(p,d);n(f.width,"#400000")}}}s(c,"#00ff00"),n(.1,"rgba(0,255,115,0.42)"),s(i,"#ffff00"),n(.055,"#00ff00"),t.globalCompositeOperation="lighter";for(let u=0;u<8;u++)n(.72+u*.03,"#00000e");t.restore()}const a=new c1(o);return a.flipY=!1,a.generateMipmaps=!1,a.minFilter=N0,a}const[Co,L1]=Vt.gateway.points,E0=tt(Vt.lane.from,[Vt.lane.to[0]-Vt.lane.from[0],Vt.lane.to[1]-Vt.lane.from[1]]),L0=tt(Co,[L1[0]-Co[0],L1[1]-Co[1]]),yn=-Ue(L0,E0.ox,E0.oz)[1]/(L0.cx*E0.ax+L0.cz*E0.az),et=tt(re(E0,yn,0),[L0.cx,L0.cz]),Ze=tt(Mt.foot,[Mt.toward[0]-Mt.foot[0],Mt.toward[1]-Mt.foot[1]]),Ce=.6,ct=Mt.end,e0=Mt.risers,{foot:Ao,toward:F1}=Et.steps,V0=tt(Ao,[F1[0]-Ao[0],F1[1]-Ao[1]]),St=tt(j0.axis.origin,j0.axis.along),p1={id:"elena-south",name:"Calle Elena (south)",pts:[j0.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},Ft=tt(Ie.foot,[Ie.toward[0]-Ie.foot[0],Ie.toward[1]-Ie.foot[1]]),Sn=ka(V0,Ft),v1=15.8,M0=[-154.45,99.4],po=re(Ft,v1,0),$e=tt(M0,[po[0]-M0[0],po[1]-M0[1]]),gt=Math.hypot(po[0]-M0[0],po[1]-M0[1]),Mn={id:"eva-west",name:"Calle Eva",pts:[p1.pts[3],Ie.foot,re(Ft,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},kn={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],M0],hw:.85,front:2.3,walk:[0,99],kind:2},Ct=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[Vt.lane.from,Vt.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},p1,kn,Mn],We=tt(wt.frame.origin,wt.frame.along),pt=wt.frame.length,De=wt.frame.halfWidth,Te=wt.level.rise,F0=Te+2.65,lo=.087,vo=.94,k0=.94,m1=wt.doors.map(o=>{const t=Math.max(o.along,wt.level.rampLength+k0+.26+o.width/2),e=o.width/2+.26+k0/2;return{...o,along:t,bays:[t-e,t+e]}});function Yo(o,t,e=0){return Math.abs(t)<=De+vo-e&&m1.some(s=>s.side*t>0&&s.bays.some(n=>Math.abs(n-o)<k0/2-e))}const Z0=o0.points.map(([o,t])=>Ue(We,o,t)),Ye={a0:pt,a1:(Z0[0][0]+Z0[1][0])/2,hw:Math.abs(Z0[0][1]-Z0[1][1])/2},qa={a0:-1.6},at={a0:Ye.a1,a1:Ye.a1+5,hw:1.7,path:.95},Ke=tt([-170.75,68.45],[.3,.954]),yt=1.15,it=7.4,je=1.45,Tt=Ce+2.85,Xo=[-176.66,20.09],Ko=[-128.57,91.95],Ga=-.16,ze={x0:-185,x1:-168.3,z0:10.6,z1:29.4},rt=[{id:"walk-apron",f:We,a0:qa.a0,a1:.02,c0:-De,c1:De,kind:1,y:0},{id:"walkway",f:We,a0:0,a1:pt,c0:-De,c1:De,kind:2,y:Te},{id:"walk-court",f:We,a0:Ye.a0,a1:Ye.a1,c0:-Ye.hw,c1:Ye.hw,kind:2,y:Te},{id:"miguel",f:Ke,a0:0,a1:it,c0:-je,c1:je,kind:2,y:Ce},{id:"junction",f:tt([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:We,a0:at.a0,a1:at.a1-.5,c0:-.95,c1:at.path,kind:1,y:Te},{id:"miguel-return",f:$e,a0:-.25,a1:gt,c0:-1.27,c1:1.27,kind:2,y:Ce}];function Ia(o,t){if(o<0)return 0;const{rampAcross:e,rampLength:s,risers:n}=wt.level;return t>e[0]?Math.min(1,o/s)*Te:Te*n.filter(a=>o>=a).length/n.length}function _a(o,t){return o<0?0:o>=Ie.end?.5+(Ce-.5)*Math.min(1,(o-Ie.end)/(v1-Ie.end)):t>=Ie.across[0]&&t<=Ie.across[1]?.5*Ie.risers.filter(e=>o>=e).length/Ie.risers.length:.5*o/Ie.end}function zn(o,t){const e=da(o,t);if(e!==void 0)return e;const s=ys(o,t);if(s!==void 0)return s;const[n,a]=Ue(We,o,t);if(n>=0&&n<=pt&&Math.abs(a)<=De)return Ia(n,a);if(Yo(n,a))return Te+lo;if(n>pt&&n<=Ye.a1&&Math.abs(a)<=Ye.hw||n>Ye.a1&&n<=at.a1+.3&&Math.abs(a)<=at.hw+.3)return Te;const[r,h]=Ue(V0,o,t);if(r>=0&&r<=Et.steps.end&&Math.abs(h)<=Et.steps.width/2)return Ut*Et.steps.risers.filter(g=>r>=g).length/Et.steps.count;const l=Sn.height(o,t);if(l!==void 0)return l;const[i,c]=Ue(Ze,o,t);if(i>0&&Math.abs(c)<2.2)return i>=ct?Ce:c>=Mt.across[0]?Ce*e0.filter(g=>i>=g).length/e0.length:Ce*i/ct;const[u,f]=Ue(Ft,o,t);if(u>=0&&u<v1+1.1&&Math.abs(f)<1.1)return _a(u,f);const[v,p]=Ue($e,o,t);if(v>-.5&&v<=gt&&Math.abs(p)<1.4)return Ce;const[d,m]=Ue(Ke,o,t);return d>-1&&d<it+1&&Math.abs(m)<2||t0(kn,o,t).d<2?Ce:0}function t0(o,t,e){let s={d:1/0,s:0,side:0},n=0;for(let a=0;a+1<o.pts.length;a++){const r=o.pts[a],h=o.pts[a+1],l=h[0]-r[0],i=h[1]-r[1],c=Math.hypot(l,i);let u=((t-r[0])*l+(e-r[1])*i)/(c*c);u=Math.max(0,Math.min(1,u));const f=r[0]+l*u,v=r[1]+i*u,p=Math.hypot(t-f,e-v);p<s.d&&(s={d:p,s:n+u*c,side:Math.sign(l*(e-r[1])-i*(t-r[0]))}),n+=c}return s}function dt(o,t,e,s=0){const[n,a]=Ue(o.f,t,e);return n>=o.a0-s&&n<=o.a1+s&&a>=o.c0-s&&a<=o.c1+s}function At(o,t,e,s,n){return[re(o,t,s),re(o,e,s),re(o,e,n),re(o,t,n)]}function La(o,t){const e=[];for(let s=0;s+1<o.pts.length;s++){const n=o.pts[s],a=o.pts[s+1],r=a[0]-n[0],h=a[1]-n[1],l=Math.hypot(r,h),i=r/l,c=h/l,u=-c*t,f=i*t,v=.02;if(e.push([[n[0]-i*v+u,n[1]-c*v+f],[a[0]+i*v+u,a[1]+c*v+f],[a[0]+i*v-u,a[1]+c*v-f],[n[0]-i*v-u,n[1]-c*v-f]]),s>0){const p=[];for(let d=0;d<16;d++){const m=d/16*Math.PI*2;p.push([n[0]+Math.cos(m)*t,n[1]+Math.sin(m)*t])}e.push(p)}}return e}const Fa=new kt(We.ox,We.oz,We.ax,We.az),Pn=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function j1(o=new be(1,1,1),t="stucco"){return Le({key:t,uniforms:{uTint:{value:o},uWalkF:{value:Fa},uStains:Se.uStains},surface:Pn+`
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
}`})}function ja(){return Le({key:"painted",surface:Pn+`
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
}`})}const Tn=`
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
`;function Na(o){return Le({key:"ground",physical:!0,uniforms:{...o,uPoolPlan:{value:Ra()}},surface:Tn+gs+bs+`
uniform vec4 uLaneA[${He.segments}]; uniform vec4 uLaneB[${He.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${He.rectangles}]; uniform vec4 uRectB[${He.rectangles}]; uniform vec4 uRectC[${He.rectangles}];
uniform vec4 uMatA[${He.mats}];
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
  for (int i = 0; i < ${He.segments}; i++) {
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
  for (int i = 0; i < ${He.rectangles}; i++) {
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
    kind=eva.x<${ge(Ge.ramp.end)} && eva.y>=${ge(Ge.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${ge(Ge.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${ge(vt.miguelInset)};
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
    float pitch = upperEva ? ${ge(Ge.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${ge(vt.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${ge(vt.aggregate)} : 0.115;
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
  for (int i = 0; i < ${He.mats}; i++) {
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
  ${Pa}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function Wa(o="terracotta"){return Le({key:o,surface:Tn+`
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
}`})}function Ua(){return Le({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function Va(){return Le({key:"roof",surface:`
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
}`})}function Q0(o=new be(.28,.14,.07),t="timber"){return Le({key:t,physical:!0,uniforms:{uTone:{value:o}},surface:`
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
}`})}function Zo(o,t){return Le({key:t,uniforms:{uIron:{value:o}},surface:`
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
}`})}function $a(){return Le({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function Ba(){const o=Le({key:"awning",surface:`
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
}`});return o.side=Ot,o}function Eo(o="leaves",t=.55){const e=Le({key:o,translucency:!0,uniforms:{uLeafRough:{value:t}},vertexBegin:`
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
}`});return e.side=Ot,e}function N1(o=new be(.2,.15,.11),t="bark"){return Le({key:t,uniforms:{uBark:{value:o}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function Oa(){return Le({key:"pot",surface:`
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
}`})}function mo(o=null,t=new be(.78,.78,.74),e="ceramic"){return Le({key:e,physical:!0,params:o?{map:o}:{},uniforms:{uCer:{value:t}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function Ha(){return Le({key:"coping",surface:`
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
}`})}function Ya(){return Le({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function Xa(){return Le({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function Ka(){return Le({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function Za(){return Le({key:"water",physical:!0,surface:`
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
}`})}function Qa(){return Le({key:"pooltile",physical:!0,surface:`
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
}`})}function W1(o=6){return Le({key:"lanternglass",uniforms:{uGlow:{value:o}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function Ja(){const o=Le({key:"lanternpane",transparent:!0,surface:`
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
}`});return o.transparent=!0,o.depthWrite=!1,o.side=Ot,o}function h0(o,t){return Le({key:t,uniforms:{uCloth:{value:o}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function er(){return Le({key:"coir",surface:`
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
}`})}function tr(){return Le({key:"soilmound",surface:`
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
}`})}const Qo=.026,Dn=46,Jt=Dn*Qo/2;function or(o,t){const e=document.createElement("canvas");e.width=1536,e.height=192;const s=e.getContext("2d");s.fillStyle="#151814",s.fillRect(0,0,1536,192),s.fillStyle="#fff4db",s.textAlign="center",s.font="156px serif";const n=new c1(e);n.colorSpace=cn;const a=mo(n,new be(.95,.94,.89),"W1-letters"),r=[],h=[],l=[];let i=13.21,c=0;for(const v of"CALLE DE MIGUEL"){if(v===" "){i-=.09;continue}s.fillText(v,(c+.5)*116,149,88),t("ironBlack",i-.04,i+.04,.97,.991,1.976,2.15);for(const[d,m]of[[0,1],[1,1],[0,0],[1,0]])r.push(...mt(Re(i+(.5-d)*.079,.968,2.063+(m-.5)*.167))),h.push((c+d)*116/1536,m);const p=c*4;l.push(p,p+2,p+1,p+2,p+3,p+1),i-=.085,c++}const u=new It;u.setAttribute("position",new Be(r,3)),u.setAttribute("uv",new Be(h,2)),u.setAttribute("aSeed",new Be(new Array(r.length/3).fill(0),1)),u.setIndex(l),u.computeVertexNormals(),a.side=Ot;const f=new _e(u,a);f.name="W1-sign",f.receiveShadow=!0,o.add(f)}function nr(o,t,e,s){const n=e("ironBlack"),a=e("ironGreen");function r(i,c,u,f){const v=f/2;t("lanternPane",i-v*.82,i+v*.82,c-v*.82,c+v*.82,u,u+f*1.32);for(const d of[-1,1])for(const m of[-1,1]){const g=Re(i+d*v*.78,c+m*v*.78,u),y=Re(i+d*v,c+m*v,u+f*1.35);nt(n,g,y,.01),nt(n,y,Re(i,c,u+f*1.87),.018)}t("ironBlack",i-v*.86,i+v*.86,c-v*.86,c+v*.86,u-.014,u+.014),t("ironBlack",i-v*1.15,i+v*1.15,c-v*1.15,c+v*1.15,u+f*1.31,u+f*1.36);const p=(d,m,g)=>mt(Re(i+(d===0||d===3?-m:m),c+(d<2?-m:m),u+f*g));for(let d=0;d<4;d++){const m=(d+1)%4;n.quad(p(m,v*1.15,1.36),p(d,v*1.15,1.36),p(d,.018,1.86),p(m,.018,1.86))}nt(n,Re(i,c,u+f*1.72),Re(i,c,u+f*2.07),.035,.012)}function h(i,c,u,f,v){const p=i-u/2,d=i+u/2;t("painted",p-.055,d+.055,c-.19,c+.08,f-.19,f),t("terracotta",p-.05,d+.05,c-.205,c+.12,f,f+.032),t("painted",p-.07,d+.07,c-.18,c+.08,v,v+.085),t("painted",p-.105,d+.105,c-.21,c+.04,v+.085,v+.14);const m=Math.round(u/.109);for(let g=0;g<=m;g++){const y=p+g*u/m;t("ironGreen",y-.009,y+.009,c-.169,c-.15,f+.03,v)}for(const g of[f+.08,f+.48,f+.56,v-.55,v-.47,v-.04]){t("ironGreen",p-.012,d+.012,c-.178,c-.153,g,g+.021);for(const y of[p,d])t("ironGreen",y-.011,y+.011,c-.16,c+.06,g,g+.021)}}s.forEach(({s:i,face:c,width:u,sill:f,head:v},p)=>{if(p)for(const m of[-1,1]){const g=i+m*u*.25;t("timberBench",g-u*.245,g+u*.245,c+.077,c+.122,f,v);for(const y of[-1,1]){const w=g+y*(u*.25-.032);t("timberDark",w-.029,w+.029,c+.047,c+.079,f,v)}for(let y=f+.09;y<v-.05;y+=.055)t("timberDark",g-u*.25+.061,g+u*.25-.061,c+.064,c+.08,y,y+.043)}if(!p){t("timberBench",i-.405,i+.405,c+.092,c+.122,f,v),t("timber",i-.322,i+.322,c+.07,c+.092,f+.092,v-.1),t("timberBench",i-.295,i+.295,c+.062,c+.07,f+.123,v-.128);for(const g of[-1,1]){const y=i+g*.37;t("timberDark",y-.036,y+.036,c+.035,c+.1,f,v)}for(let g=0;g<48;g++){const y=i-.48+g*.02;t("painted",y,y+.02,c-.064,c+.014,f-.15-.045*Math.sin(Math.PI*(g%12)/12),f)}t("terracotta",i-.5,i+.5,c-.052,c+.119,f-.044,f+.011);for(const g of[-1,1]){const y=i+g*(u/2+.055);t("painted",y-.055,y+.055,c-.047,c+.02,f-.14,v+.043)}const m=[[i-Jt,v]];for(let g=0;g<Dn;g++){const y=g*Qo-Jt,w=i+((g+1)*Qo-Jt),S=2.59+.122*Math.cos(5.1*y);m.push([i+y,S],[w,S]),t("painted",i+y,w,.804,1.32,S-.006,S+.065),t("coping",i+y,w,.846,.99,S-.043,S-.005)}m.push([i+Jt,v]),Oo(e("stucco"),i0,.985,1.26,m);return}t("stucco",i-u/2,i+u/2,c,c+.047,f,f+.49),t("stucco",i-u/2,i+u/2,c,c+.047,v-.23,v),t("terracotta",i-u/2,i+u/2,c-.02,c+.06,f+.49,f+.515),t("stucco",i-u/2-.035,i+u/2+.035,c-.148,c+.005,0,f-.19),t("painted",i-u/2-.05,i+u/2+.05,c-.175,c-.14,0,.756),h(i,c,u,f,v),t("timberDark",i-.48,i+.48,c-.011,c+.025,4.18,5.54),h(i,c,.96,4.18,5.54);const d=i+.99;t("ironBlack",d-.05,d+.05,c-.045,c+.02,2.42,2.86),nt(n,Re(d,c,2.56),Re(d,c-.45,2.56),.017);for(let m=0;m<22;m++){const g=y=>Re(d,c-.22+.17*Math.cos(y),2.44+.12*Math.sin(y));nt(n,g(m*.237),g((m+1)*.237),.008)}for(const m of[.093,.303]){const g=y=>Re(d,c-m+.072*Math.cos(y)*(1-y/10),2.485+.067*Math.sin(y)*(1-y/10));for(let y=0;y<20;y++)nt(n,g(.3*y),g(.3*(y+1)),.006)}r(d,c-.44,2.565,.225)}),or(o,t);for(const[i,c,u]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){t("painted",i,c,u-.032,u,3.52,3.6),t("stucco",i,c,u-.12,1.93,6.23,6.36),t("coping",i,c,u-.19,u-.12,6.29,6.36);const f=Math.ceil((c-i)/.166);for(let v=0;v<f;v++){const p=i+(v+.5)*(c-i)/f;nt(e("roof"),Re(p,u-.2,6.39),Re(p,1.95,6.54),.083,.071,10)}}nt(e("painted"),Re(19.63,1.046,.59),Re(19.63,1.046,6.28),.044);for(const i of[.84,3.48,5.92])t("ironGreen",19.6,19.66,1.05,1.15,i,i+.029),nt(a,Re(19.63,1.046,i),Re(19.63,1.046,i+.029),.05,.05,10);for(let i=0;i<30;i++){const c=-1.93+i*.031,u=2.02+.14*Math.sin(i*Math.PI/30);t("stucco",8.84,9.16,c,c+.031,1.97,u),t("painted",8.8,9.2,c,c+.031,u-.01,u+.042)}t("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),t("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),t("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),t("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),nt(a,Re(9.58,-1.88,1.05),Re(9.58,-1.88,3.58),.057,.034,10),nt(a,Re(9.58,-1.88,1.05),Re(9.58,-1.88,1.37),.14,.07,10),r(9.58,-1.88,3.57,.29);for(let i=0;i<=30;i++){const c=-.905+i*.0314;t("steel",10.046,10.152,c,c+.006,.577,.581)}for(let i=0;i<3;i++)for(let c=0;c<2;c++)t("ironBlack",10.11+i*.06,10.14+i*.06,-1.26+.11*c,-1.17+.11*c,.578,.581);function l(i,c,u,f,v,p){const d=(y,w)=>mt(Re(y,w,g0(y)+p)),m=[d(c,f),d(c,v),d(u,v),d(u,f)];e(i).quad(m[0],m[1],m[2],m[3]);const g=p<=.005?p+.001:p-.0049;for(let y=0;y<4;y++){const w=m[y],S=m[(y+1)%4];e(i).quad([w[0],w[1]-g,w[2]],[S[0],S[1]-g,S[2]],S,w)}}l("ironBlack",8.51,8.89,-.514,-.124,.003),l("pot",8.52,8.88,-.503,-.137,.005);for(let i=0;i<19;i++)l("terracotta",8.535+.018*i,8.539+.018*i,-.49,-.15,.006);l("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[i,c,u,f]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const v=c-f/2,p=c+f/2,d=i-u/2,m=i+u/2;if(l("ironBlack",d,m,v,p,.003),l(i<15?"coping":"ironGreen",d+.012,m-.012,v+.012,p-.012,.005),i>15){for(let g=v+.025;g<p-.018;g+=.016)l("ironBlack",d+.018,m-.018,g,g+.005,.0065);if(i<29)for(let g=d+.025;g<m-.018;g+=.022)l("ironBlack",g,g+.004,v+.018,p-.018,.0075);for(const g of[-.019,.019])l("ironBlack",i-.01,i+.01,c+g-.015,c+g+.015,.009)}else l("ironBlack",i-.013,i+.013,c-.011,c+.011,.007)}}const U1=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function sr(o,t){const e=new Nt;e.name="W1";const s=new Map;function n(p){return s.has(p)||s.set(p,new qe),s.get(p)}const a=(p,d,m)=>{const[g,y]=p===bo?wn(d):m0(p,d);return[g,m,y]},r=(p,d,m,g,y,w,S)=>{if(p==="coping"){w0(n(p),[a(d,g,S),a(d,y,S),a(m,y,S),a(m,g,S)],S-w);return}const[k,x]=m0((d+m)/2,(g+y)/2);w>0&&n(p).quad(a(d,g,w),a(m,g,w),a(m,y,w),a(d,y,w)),n(p).obox(k,x,i0.ax,i0.az,m-d,y-g,w,S)};function h(p,d,m,g=!0){const y=new _e(d.build(),m);y.name=p,y.receiveShadow=!0,y.castShadow=g,e.add(y)}const l=new qe;for(let p=1;p<S0.length;p++){const[d,m]=S0[p-1],[g,y]=S0[p],w=p===4?1.12:1.03;l.quad(a(d,-w,m),a(d,w,m),a(g,w,y),a(g,-w,y));for(const S of[-1,1]){if(S<0&&d===10.1)continue;const k=w*S,x=[a(d,k,0),a(g,k,0),a(g,k,y),a(d,k,m)];S<0&&x.reverse(),n("stucco").quad(x[0],x[1],x[2],x[3])}}const i=n("stucco");l.quad(a(10.1,-1.5,.57),a(10.1,-1.03,.57),a(11.5,-1.03,.57),a(11.5,-1.5,.57)),i.quad(a(11.5,-1.5,0),a(10.1,-1.5,0),a(10.1,-1.5,.57),a(11.5,-1.5,.57));function c(p,d,m,g){i.quad(a(p,d,0),a(p,m,0),a(p,m,g),a(p,d,g))}c(2,-1.03,1.03,.85),c(11.5,-1.12,-1.5,.57),c(11.5,1.03,1.12,.57),h("W1-paving",l,t,!1),r("stucco",6.4,10.09,1,1.1,0,.98),r("lawn",6.4,9.99,1.1,2.22,0,.938),r("painted",9.99,10.09,1.1,2.22,0,.98),r("stucco",6.4,9.12,-2.38,-1.01,0,1.05),r("stucco",9.12,10.1,-1.11,-1.01,0,1.055),r("stucco",10,10.1,-2.38,-1.11,0,1.055),r("lawn",9.12,10,-2.38,-1.11,0,1.018),r("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),r("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),r("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),r("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),r("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const p of[-1,1]){const d=p<0?-1.08:.99,m=d+.09,g=n("painted"),y=g0(2)+.023,w=g0(6.4)+.023;g.quad(a(2,d,y),a(2,m,y),a(6.4,m,w),a(6.4,d,w));for(const[S,k,x]of[[2,6.4,m],[6.4,2,d]])g.quad(a(S,x,0),a(k,x,0),a(k,x,g0(k)+.023),a(S,x,g0(S)+.023));g.quad(a(2,d,0),a(2,m,0),a(2,m,y),a(2,d,y)),g.quad(a(6.4,m,0),a(6.4,d,0),a(6.4,d,w),a(6.4,m,w))}r("ironBlack",10.045,10.155,-.91,.045,.565,.578),r("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),r("stucco",11.5,13.5,-2.11,-1.89,0,2.3),r("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const u=(p,d,m,g)=>({left:m0(p,d),right:m0(p,m),base:0,top:g});I1(n("painted"),[u(11.5,-.99,-.91,.707),u(24.95,-.99,-.91,.707),u(25.78,-.878,-.758,.8)]),I1(n("soil"),[u(11.5,-1.9,-.94,.69),u(24.95,-1.9,-.94,.69),u(25.78,-1.9,-.82,.69),u(29.65,-1.9,-.82,.69)]),r("painted",11.49,11.6,-1.89,-.99,0,.707),r("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),r("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),r("coping",11.49,11.75,.96,3.31,2.49,2.535),r("coping",11.75,13.652,.96,1.29,2.49,2.535),r("coping",14.848,15.42,.96,1.29,2.49,2.535);function f(p,d,m,g){const{s:y,face:w,width:S,sill:k,head:x}=U1[p],T=y-S/2,E=y+S/2,ee=p===0?1.26:1.91;p===0?Oo(n("stucco"),i0,w,ee,[[d,0],[m,0],[m,g],[y+Jt,g],[y+Jt,x],[E,x],[E,k],[T,k],[T,x],[y-Jt,x],[y-Jt,g],[d,g]]):Oo(n("stucco"),i0,w,ee,[[d,0],[m,0],[m,g],[d,g]],[[[T,k],[E,k],[E,x],[T,x]]]),r("timberDark",T,E,w+.12,w+.18,k,x),p&&r("painted",d,m,w-.05,w,0,.81)}f(0,11.52,15.42,2.49),f(1,15.42,19.72,6.26),f(2,19.72,25.65,6.26),r("stucco",11.52,11.72,1.26,3.28,0,2.49);const v=new _e(new Dt(.48,1.05,Qt.soil,20),o.soilMound);v.name="W1-Musa-bed",v.position.set(Qt.x,Qt.soil/2,Qt.z),v.receiveShadow=!0,e.add(v),nr(e,r,n,U1),e.userData.dispose=()=>{e.removeFromParent(),e.traverse(p=>{var d;p instanceof _e&&(p.geometry.dispose(),(p.name.startsWith("banana-")||p.name==="W1-sign")&&((d=p.material.map)==null||d.dispose(),p.material.dispose()))})};for(const[p,d]of s)h("W1-"+p,d,o[p]);return e}tt(m0(0,0),[22.77,45.73]);const So=[1.35,2.8],g1=So[0]-.38;function ar(o,t,e){const s=Oe(2708),n=o(Le({key:"eva-leaf",params:{side:Ot},translucency:!0,surface:`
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
}`})),a=o(t.bark),r=new K(0,1,0),h=x=>x.toArray();function l(x,T,E,ee=E*.65){const W=T.clone().sub(x).normalize(),U=W.clone().cross(Math.abs(W.y)>.96?new K(1,0,0):r).normalize(),H=W.clone().cross(U),fe=E>.036?8:3;let se=x.clone().addScaledVector(U,E),de=T.clone().addScaledVector(U,ee);for(let he=1;he<=fe;he++){const C=Math.PI*2*he/fe,F=U.clone().multiplyScalar(Math.cos(C)).addScaledVector(H,Math.sin(C)),J=x.clone().addScaledVector(F,E),le=T.clone().addScaledVector(F,ee);a.quad(h(se),h(J),h(le),h(de)),E>.024&&(a.quad(h(x),h(J),h(J),h(se)),a.quad(h(T),h(de),h(de),h(le))),se=J,de=le}}function i(x,T,E,ee,W,U=0){if(E<.001)return;const H=Math.cos(T),fe=Math.sin(T),se=x.clone().add(new K(H*E,ee,fe*E)),de=x.clone().lerp(se,.49);de.y+=E*.21,n.seed=U+s();for(const he of[-1,1]){const C=de.clone().add(new K(fe*W*he,-W*.38,-H*W*he)),F=x.clone().lerp(se,.81).add(new K(fe*W*he*.66,E*.08,-H*W*he*.66));n.quadUV(h(x),h(C),h(F),h(se),[.5,0],[.5+he*.5,.48],[.5+he*.33,.81],[.5,1])}}function c(x,T,E,ee=0){const W=s()*6;for(let U=0;U<E;U++){const H=T*(.51+.6*s());i(x,W+U*2.4,H,H*(s()*1.9-.96),H*(ee?.43:.24),ee)}}function u(x,T,E,ee,W=0){const U=a.idx.length,H=n.idx.length;for(let fe=0;fe<ee*(.55+e*.45);fe++){const se=fe*2.4,de=E*Math.sqrt(s()),he=x.clone().add(new K(Math.cos(se)*de,T*(.5+s()*.51),Math.sin(se)*de));l(x,he,.009,.003);for(let C=1;C<=3;C++)c(x.clone().lerp(he,C/3),.067+E*.13,6);W&&s()<.23&&c(he,.048,7,W)}x.x>g1-E-.12&&x.x<So[1]+E+.12&&x.z>1&&(a.idx.length=U,n.idx.length=H)}for(const[x,T]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let E=x;E<T;E+=.14)u(new K(E,Ne(E)+.05,1.31),.24+s()*.092,.111,9);for(let E=x+.51;E<T;E+=1.26+s()*.75)u(new K(E,Ne(E)+.05,2.1+s()*.49),.4+s()*.48,.31,18,1)}for(const[x,T]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let E=x;E<T;E+=.26)u(new K(E,x>32?.66:Ne(x)+.26,x>32?-2.067:-1.26),.33+s()*.43,.17,14,s()<.5?2:1);function f(x,T,E,ee,W){const U=x.clone().add(new K(Math.cos(T)*E,E*(.31+s()),Math.sin(T)*E));if(x.x<22?U.z=Math.max(-1.14,U.z):U.z=Math.max(-3.19,Math.min(-2.28,U.z)),W>.035){const H=x.clone().lerp(U,.43);H.y-=.09*E,H.x+=.11*E*Math.sin(T),l(x,H,W,W*.83),l(H,U,W*.83,W*.64)}else l(x,U,W,W*.64);if(ee)for(let H=0;H<3;H++)f(U,T+H*2.1+s(),E*.66,ee-1,W*.56);else for(let H=0;H<4;H++)c(x.clone().lerp(U,.25*(H+1)),.263,9)}const v=new K(31.47,.82,-3.05),p=o(t.pot);for(let x=0;x<20;x++){const T=(E,ee,W)=>[v.x+Math.cos(E*Math.PI/10)*ee,W,v.z+Math.sin(E*Math.PI/10)*ee];p.quad(T(x,.18,.82),T(x,.265,1.24),T(x+1,.265,1.24),T(x+1,.18,.82)),p.quad(T(x,.27,1.19),T(x,.27,1.26),T(x+1,.27,1.26),T(x+1,.27,1.19)),o(t.soil).quad(T(x,0,1.24),T(x+1,.27,1.24),T(x+1,.27,1.24),T(x,.27,1.24))}const d=new K(31.31,2.14,-2.91);l(v,d,.042);for(let x=0;x<8;x++)f(d,x*2.4,.23+.03*x,1,.018);u(new K(31.47,1.21,-3.05),.32,.21,14);const m=new K(17.34,.87,-1.31),g=new K(17.21,2.62,-1.21),y=new K(17.43,1.63,-1.26),w=[[m,.135],[m.clone().lerp(y,.68),.111],[y,.11],[y.clone().lerp(g,.22),.099],[g,.078]];for(let x=0;x<12;x++){let T=function(E,ee){const[W,U]=w[E],H=ee*Math.PI/6;return h(W.clone().add(new K(Math.cos(H)*U,0,Math.sin(H)*U)))};for(let E=1;E<w.length;E++)a.quad(T(E-1,x),T(E,x),T(E,x+1),T(E-1,x+1));a.quad(h(g),T(4,x+1),T(4,x+1),T(4,x))}for(const x of[-1,1]){const T=y.clone().lerp(g,x<0?.39:.68),E=T.clone().add(new K(x*.24,.32,.055)),ee=E.clone().add(new K(x*.46,.43,.19));l(T,E,.069,.054),l(E,ee,.057,.039),f(ee,x<0?2.7:.31,.58,2,.039)}for(let x=0;x<12;x++)f(g,x*2.4,.32+s()*.2,2,.028);for(let x=0;x<6;x++)f(g,x*1.04,.73+s()*.36,3,.081);for(let x=0;x<5;x++){const T=new K(8.97+s()*.77,.83,-2.98+s()*.5),E=T.clone().add(new K(s()*.48-.24,1.1+s(),s()*.54-.27));l(T,E,.094,.063);for(let ee=0;ee<9;ee++){const W=.5+x*.82+ee*Math.PI+.24*s(),U=E.clone().add(new K(Math.cos(W)*s()*.83,.32+s()*.76,Math.sin(W)*s()*.87));l(E,U,.03,.015);const H=.29+s()*.73,fe=.53+s()*.91,se=.213+s()*.14;n.seed=.18+s()*.77;const de=Math.cos(W),he=Math.sin(W);for(const C of[-1,1]){let F=U,J=U.clone().add(new K(he*.005*C,0,-de*.005*C));for(let le=1;le<=9;le++){const me=le/9,ye=se*Math.pow(Math.sin(Math.PI*me),.56),Ae=.24*Math.sin(me*Math.PI),Ee=U.clone().add(new K(de*H*me,fe*me+Ae,he*H*me)),we=Ee.clone().add(new K(he*ye*C,-ye*(.35+.27*Math.sin(me*11+x)),-de*ye*C)),z=(le-1)/9;if(le===1||le===9||(ee+3*x+le*2+C)%13!==0)n.quadUV(h(F),h(Ee),h(we),h(J),[.5,z],[.5,me],[.5+.5*C,me],[.5+.5*C,z]);else{const j=J.clone().lerp(we,.8);n.quadUV(h(F),h(Ee),h(j),h(J),[.5,z],[.5,me],[.5+.5*C,me],[.5+.5*C,z])}F=Ee,J=we}}}}function S(x,T,E,ee){const W=x.clone().lerp(T,.68);x.x>33&&W.set(34.25,2.86,-2.02),W.x-=.16,l(x,W,.032),l(W,T,.024);for(let U=0;U<6;U++){const H=.28+.12*U,fe=x.clone().lerp(W,H),se=U%2?1:-1,de=fe.clone().add(new K((.09+s()*.21)*se,.21+s()*.19,x.z>0?-.06:.06));for(let he=1;he<=3;he++){const C=fe.clone().lerp(de,he/4),F=C.clone().add(new K(se*(.06+.17*s()),s()*.29-.095,(x.z>0?-1:1)*.085));l(C,F,.005,.002),c(F,.114,6),ee&&U>2&&s()<.42&&c(F,.065,6,ee)}l(fe,de,.009),c(de,.14,9),c(fe,.09,6)}for(const U of[-1,1]){let H=T;for(let fe=1;fe<=12;fe++){const se=T.clone().addScaledVector(E,fe*U/12);se.y+=.13*Math.sin(fe*.75)+.16*Math.sin(fe*.49+x.x)-.095*s(),l(H,se,.014);for(let de=0;de<6;de++){const he=se.clone().add(new K(s()*.38-.19,s()*.66-.36,s()*.36-.18));l(se,he,.004),c(he,.134,8),c(se.clone().lerp(he,.49),.113,5),ee&&s()<.71&&c(he,.099,9,ee)}H=se}}}for(const[x,T,E]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1],[27.6,.925,1]])S(new K(x,Ne(x),T),new K(x,Ne(x)+2.06,T-.04),new K(x>27?.81:x===16.63?1.34:x===22?1.02:1.81,0,0),E);S(new K(28.87,.86,-1.22),new K(28.68,3.68,-1.19),new K(1.49,0,0),1),S(new K(33.73,.66,-2.05),new K(34.33,2.96,-.89),new K(0,0,1.32),1),S(new K(11.27,.77,-5.43),new K(11.24,2.67,-4.58),new K(0,0,1.68),1),S(new K(24.05,.63,1.69),new K(24.09,2.74,2.16),new K(0,0,1.23),1);for(let x=32.2;x<34.1;x+=.13){const T=new K(x,.68,-2.03);for(let E=0;E<13;E++)i(T,E*2.4,.18+s()*.21,.08+s()*.36,.019)}for(let x=16.58;x<20.63;x+=.3){const T=new K(x,Ne(16.3)+.295,-1.13);for(let E=0;E<9;E++)i(T,E*2.4,.088+s()*.15,.15+s()*.21,.012)}for(const x of[18.52,20.86]){const T=new K(x,.65,4.1);l(T,T.clone().addScaledVector(r,2.54),.048);for(let E=0;E<10;E++)u(T.clone().addScaledVector(r,.236*E),.36,E>7?.12:.23,13)}const k=new K(17.86,3.17,3.82);l(new K(18,.65,3.82),k,.103,.082);for(let x=0;x<14;x++){const T=x*2.4,E=Math.cos(T),ee=Math.sin(T);let W=k;for(let U=1;U<=17;U++){const H=U/17,fe=k.clone().add(new K(E*H*1.43,2.37*H-(1.1+x*.128)*H*H,ee*H*1.43));l(W,fe,.013*(1-H*.8));for(const se of[-1,1])i(fe,T+se*1.24,.38*Math.sin(Math.PI*H)+.04,-.215*H,.032);W=fe}}for(const x of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])u(new K(x,Ne(16.3)+.28,-1.25),.57+s()*.32,.146,18);for(const x of[5.81,7.19,18.76,20.64])for(let T=0;T<5;T++)u(new K(x,Ne(x)+.05,1.47+T*.125),.25+s()*.13,.092,7)}function rr(o,t,e){const s=o.painted,n=o.ironBlack,a=o.timberDark;e(o.ironGreen,33.11,33.44,.203,.41,1.53,1.89),e(n,33.15,33.4,.193,.21,1.76,1.8),e(o.ironGreen,33.09,33.46,.182,.42,1.883,1.92),e(o.brass,33.24,33.29,.193,.21,1.615,1.65),ho(t(s),Array.from({length:25},(l,i)=>{const c=-5.22+i*.052,u=2.98-.4*(c+4.6)**2;return[[11.72,2.69,c],[11.72,u,c],[11.36,u,c],[11.36,2.69,c]]}));for(let l=0;l<12;l++){const i=-5.074+l*.079;e(a,11.51,11.55,i,i+.075,.805,2.73)}e(o.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const l of[-5.66,-3.39]){e(s,11.65,11.78,l-.63,l+.63,4,5.92),e(a,11.63,11.66,l-.5,l+.5,4.1,5.72);for(let i=0;i<24;i++)e(a,11.592,11.633,l-.48,l+.48,4.11+i*.066,4.161+i*.066);e(s,11.55,11.79,l-.66,l+.66,5.73,5.85)}function r(l,i,c,u,f,v,p){const d=l-c/2,m=l+c/2,g=(S,k,x,T,E,ee,W)=>e(S,k,x,i+(v>0?T:-E),i+(v>0?E:-T),u+ee,u+W),y=p==="gate";y||g(o.glass,d,m,0,.035,0,f);for(const S of[d-.06,m])g(s,S,S+.06,-.012,y?.11:.122,-.04,f+.065);if(g(s,d-.09,m+.09,0,.11,f,f+.085),g(o.terracotta,d-.08,m+.08,0,.14,-.04,0),p==="grille"){for(let S=d;S<=m;S+=.106)g(n,S,S+.016,.118,.134,0,f);for(const S of[0,.19,f*.53,f-.18,f-.025])g(n,d,m,.104,.126,S,S+.024);for(const S of[d,m-.032])g(n,S,S+.032,.035,.14,0,f);g(a,l-.024,l+.024,.034,.06,0,f);return}const w=Math.ceil(c/.088);for(let S=0;S<w;S++){const k=d+S*c/w;g(S%5===1?o.timberBench:a,k,k+c/w-.003,.034,.063,.01,f)}for(const S of[d,l-.024,m-.048])g(a,S,S+.048,.06,.081,0,f);if(y){for(const S of[.01,f-.13])g(a,d,m,.064,.085,S,S+.112);g(o.brass,m-.14,m-.084,.064,.108,.89,1.04),g(o.steel,m-.22,m-.085,.106,.135,.96,.985)}else for(let S=.07;S<f-.06;S+=.06)g(a,d+.04,m-.04,.061,.09,S,S+.039)}r(12.43,-1.96,.89,.78,2.1,1,"gate"),r(6.5,3.58,.94,.77,1.92,-1,"gate"),r(19.7,4.54,1.54,.65,2,-1,"gate"),r(25.515,1.14,1,.57,2.1,-1,"gate"),r(29.245,1.92,1.05,.87,2.09,-1,"gate"),r(32.49,.61,.83,.57,2.1,-1,"gate");for(const[l,i,c]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])r(l,i,c,1.58,1.55,1,"grille");for(const[l,i,c]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])r(l,i,c,4.19,1.56,1,"shutter");for(const[l,i]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])r(l,i,1.38,4.05,1.63,-1,"shutter");for(const[l,i,c]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])e(s,l,i,c-.22,c+.108,6.18,6.36),e(s,l,i,c-.16,c+.045,6.36,6.47);e(s,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const l of[11.87,12.91])e(a,l,l+.078,-1.8,-1.38,2.89,2.99);e(o.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),e(o.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const l of[29.55,31.97]){e(s,l,l+.17,-1.86,-1.67,.59,3.2);for(const i of[.62,1.55,2.89])e(s,l>31&&i<1?32:l-.03,l+.2,-1.9,-1.64,i,i+.08)}ho(t(s),Array.from({length:43},(l,i)=>{const c=Math.cos(Math.PI*(1-i/42)),u=30.845+1.155*c,f=3.12-.63*(1-Math.sqrt(1-c*c));return[[u,f,-2.08],[u,3.15,-2.08],[u,3.15,-1.765],[u,f,-1.765]]})),e(o.soil,27.25,27.94,.875,1.035,.82,.961),e(s,27.19,28,.832,.875,.42,.998);for(const l of[27.19,27.94])e(s,l,l+.06,.875,1.035,.42,.998);for(const[l,i]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])e(s,l,i,.947,1.08,.41,.91),e(s,l,i,.932,1.08,.91,.938);e(s,31.41,31.91,-3.501,-3.48,1.04,1.42),e(o.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),e(n,31.95,32.02,-1.88,-1.21,2.95,3.006),e(n,31.85,32.09,-1.46,-1.2,2.86,2.95),e(o.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),e(n,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const l of[31.86,32.056])for(const i of[-1.44,-1.226])e(n,l,l+.02,i,i+.02,2.58,2.89);const h=Zo(new be(.19,.082,.054),"eva-oxide");h.name="oxidised-iron";for(let l=0;l<48;l++){let i=function(p,d,m){const g=29.99+Math.cos(p)*d;return[g,Ne(g)+m,-.63+Math.sin(p)*d]},c=function(p,d,m,g){const y=t(h);y.quad(i(u,p,m),i(f,p,m),i(f,d,m),i(u,d,m)),y.quad(i(u,d,g),i(u,d,m),i(f,d,m),i(f,d,g)),p>0&&y.quad(i(f,p,g),i(f,p,m),i(u,p,m),i(u,p,g))};const u=l*Math.PI/24,f=(l+1)*Math.PI/24,v=t(h);v.quad(i(u,0,.003),i(f,.192,.003),i(f,.192,.003),i(u,.192,.003)),v.quad(i(u,.192,-.01),i(u,.192,.003),i(f,.192,.003),i(f,.192,-.01));for(const p of[.033,.073,.113,.146,.181])c(p,p+.008,.007,.003);if(l%3===0){const[p,d,m]=i(u,.166,.003);e(o.steel,p-.005,p+.005,m-.005,m+.005,d-.001,d+.003)}}for(let l=-7;l<=7;l++){const i=29.99+l*.017,c=Math.sqrt(.138**2-(i-29.99)**2);e(h,i-.0025,i+.0025,-.63-c,-.63+c,Ne(i)+.002,Ne(i)+.0055)}for(const[l,i,c]of[[0,9.79,-1.06],[0,g1,1.06],[So[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let u=l;u<i;u+=.54){const f=Math.min(i,u+.54);e(s,u,f,c-.06,c+.06,.21,Ne(u)+.114),e(s,u,f,c-.049,c+.049,Ne(u)+.112,Ne(u)+.124)}for(const l of[.45,26.08]){const i=Ne(l);for(let c=0;c<57;c++)e(h,l-.055,l+.055,-1+c*.035,-.982+c*.035,i-.004,i+.007);for(const c of[l-.066,l+.055])e(h,c,c+.011,-1,1,i-.008,i+.008)}for(const[l,i,c]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const u=Ne(l)+(l<4?.075:.007);e(h,l-c/2,l+c/2,i-c*.42,i+c*.42,u-.03,u),e(h,l-c*.46,l+c*.46,i-c*.38,i+c*.38,u,u+.004);for(let f=-5;f<=5;f++){const v=l+f*c*.075;e(h,v-.004,v+.004,i-c*.34,i+c*.34,u+.004,u+.006)}}for(const[l,i]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const c=Ne(l),u=l===1.8?2.83:.61;if(e(o.ironGreen,l-.065,l+.065,i-.065,i+.065,c,c+u),e(o.lanternPane,l-.11,l+.11,i-.11,i+.11,c+u-.16,c+u+.042),e(n,l-.133,l+.133,i-.133,i+.133,c+u+.04,c+u+.086),u>1){for(let f=0;f<9;f++){const v=.18-.017*f;e(n,l-v,l+v,i-v,i+v,c+u+.086+f*.02,c+u+.106+f*.02)}e(o.steel,l-.16,l+.16,i-.02,i+.086,c+2.28,c+2.39)}}}const ir=()=>Le({key:"eva-pressed-clay",surface:xs+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${ge(Ge.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${ge(Ge.face.porch)};
  bool tread=face==${ge(Ge.face.tread)};
  float approach=smoothstep(${ge(Ge.blendStart)},${ge(Ge.end)},uv.x);
  float pitch=(porch||tread)?${ge(Ge.porch.pitch)}:${ge(Ge.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${ge(Ge.porch.halfJoint)}:mix(${ge(Ge.clay.halfJoint)},${ge(Ge.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${ge(Ge.clay.halfBand)} && abs(uv.y)<=1.){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),Cn=()=>Le({key:"eva-lime",surface:`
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
}`}),cr=()=>Le({key:"eva-earth",surface:`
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
}`});function lr(o,t=1){const e=new Nt;e.name="W2",e.position.set(st.ox,0,st.oz),e.rotation.y=Math.atan2(-st.az,st.ax);const s=ir(),n=Cn(),a=cr(),r=new Map;function h(w){return r.has(w)||r.set(w,new qe),r.get(w)}function l(w,S,k,x,T,E,ee){h(w).box(S,E,x,k,ee,T)}function i(w,S,k,x,T,E=0,ee=!1){const W=[S,...C0.filter(H=>H>S&&H<k),k];function U(H,fe){return[H,Ne(H)+E,fe+(ee?ft(H):0)]}for(let H=1;H<W.length;H++){const fe=W[H-1],se=W[H];h(w).quadUV(U(fe,x),U(fe,T),U(se,T),U(se,x),[fe,x],[fe,T],[se,T],[se,x])}}let c=0;for(const w of Ge.drains)i(s,c,w-Ge.drainHalfWidth,-1,1),i(o.ironBlack,w-Ge.drainHalfWidth,w+Ge.drainHalfWidth,-1,1),c=w+Ge.drainHalfWidth;i(s,c,Je,-1,1,0,!0);const u=w=>{const[S,k]=Ue(st,...re(Ft,Ge.ramp.end,-w));return[S,.5,k]};h(s).quadUV([Je,Ne(Je),ft(Je)-1],[Je,Ne(Je),ft(Je)+1],u(1.05),u(-1.05),[Je,-1],[Je,1],[Je+Ge.gate-Ge.ramp.end,1.05],[Je+Ge.gate-Ge.ramp.end,-1.05]),i(o.lawn,0,9.9,-6,-1,.07);for(const[w,S,k]of[[0,g1,3.6],[So[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])i(a,w,S,1,k,.06);for(const[w,S,k]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){i(s,w,S,1,k);for(const x of[w-.11,S])l(n,x,x+.11,1.1,k,.25,Ne(x)+.115)}i(s,20.78,23.61,-1.5,-1),i(s,11.45,16.3,-1.82,-1),i(s,9.9,11.45,-5.15,-1),l(n,9.79,9.9,-6,-1,.26,Ne(9.9)+.12),i(a,9.9,11.45,-6,-5.15,.06),l(n,9.9,11.45,-5.25,-5.15,.26,.918),i(s,24.24,29.5,1,1.24),l(n,24.32,28.55,1.21,3.24,.3,.67);function f(w,S,k,x,T=2){l(n,w,S,k,x,0,Ne((w+S)/2)+T)}f(2.9,3.12,3.6,10.1);for(const w of[6.5,10.84,15.19])f(w,w+.19,3.71,10.4,1.86);f(2.9,6.025,3.49,3.71),f(6.975,15.19,3.49,3.71),f(15.19,15.41,3.6,4.72),f(15.19,18.9,4.51,4.73),f(20.5,24.25,4.51,4.73),l(o.timber,6.025,6.975,3.58,3.67,.73,2.69),l(o.timber,18.9,20.5,4.54,4.65,.6,2.68),f(11.66,11.86,-6.35,-1.801,5.7),f(11.45,11.69,-6.2,-5.075),f(11.45,11.69,-4.125,-1.78),l(o.timber,11.54,11.64,-5.075,-4.125,.8,2.75),f(11.69,11.92,-3.52,-1.8,5.68),f(12.94,16.3,-3.52,-1.8,5.68),l(o.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),l(n,11.92,12.94,-3.52,-1.8,2.91,6.45),l(o.terracotta,11.92,12.94,-2,-1.77,.56,.78),f(16.3,20.78,-3.51,-1.5,5.65),f(23.61,29.54,-3.51,-1.49,5.72),l(n,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[w,S]of[[16.3,20.78],[23.61,29.54]]){l(o.painted,w,S,-1.5,-1,0,Ne(w)+.29);const x=Ne(w)+.29;l(a,w+.066,S-.066,-1.5+.01,-1.078,x,x+.022),l(n,w,S,-1.078,-.992,x,x+.067);for(const T of[w,S-.066])l(n,T,T+.066,-1.5,-1.078,x,x+.067)}f(29.54,29.68,-3.51,-1.8,5.77),f(32,34.2,-3.51,-2.27,5.77),l(n,29.68,32,-3.51,-1.8,3.13,6.31);function v(w,S,k,x,T,E,ee=Ge.face.tread){const W=h(o.terracotta),U=[[w,E,k],[w,E,x],[S,E,x],[S,E,k]],H=U.map(([se,,de])=>[se,T,de]);W.quad(H[3],H[2],H[1],H[0]);for(let se=0;se<4;se++){const de=(se+1)%4;W.quad(H[se],H[de],U[de],U[se])}const fe=h(s);fe.seed=ee,fe.quadUV([w,E,k],[w,E,x],[S,E,x],[S,E,k],[w,k],[w,x],[S,x],[S,k]),fe.seed=Ge.face.lane}v(29.68,32,-3.51,-1.8,.3,.82,Ge.face.porch),l(o.painted,29.68,30.82,-1.8,-1.25,.3,.68),l(o.painted,29.68,30.82,-1.8,-1.57,.68,.804),v(29.68,30.82,-1.58,-1.235,.68,.696),v(29.68,30.82,-1.8,-1.56,.804,.82),w0(h(o.rubber),[[30.82,.82,-1.8],[30.82,Ne(30.82),ft(30.82)-1],[32,Ne(32),ft(32)-1],[32,.82,-1.8]],0,.32);for(const[w,S,k]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const x=(E,ee)=>[E,Ne(E),ee],T=E=>ft(E)-1;h(s).quadUV(x(w,k),x(w,T(w)),x(S,T(S)),x(S,k),[w,k-ft(w)],[w,-1],[S,-1],[S,k-ft(S)])}function p(w,S,k,x,T,E){const ee=(W,U)=>[W,Ne(W)+T,U];w0(h(E),[ee(w,x),ee(w,ft(w)-1-k),ee(S,ft(S)-1-k),ee(S,x)],0,.25)}const d=34.18,m=(w,S)=>[w,Ne(w)+.19,S];p(32.08,d-.08,0,-2.27,.17,n),w0(h(a),[m(32.08,-2.27),m(32.08,ft(32.08)-1.081),m(d-.08,ft(d-.08)-1.081),m(d-.08,-2.27)],.02);for(const w of[32,d-.08])p(w,w+.08,0,-2.27,.24,n);const g=(w,S)=>[w,Ne(w)+.24,ft(w)-1-S];w0(h(n),[g(32.08,.081),g(32.08,0),g(d-.08,0),g(d-.08,.081)],.07),p(d,Je,0,-1.96,.17,n),f(34.18,Je,-2.32,-1.91,2.27);const y=Je-32.94;h(n).obox(32.94+y/2,.85,.985,-.1724,y*1.024,1,0,2.78),i(s,29.5,Je,1,1.5,0,!0),f(24.24,25.01,1.04,1.23,2.08),f(26.02,28.65,1.04,1.23,2.08),f(24.24,24.44,1.23,3.43,2.08),f(24.24,28.65,3.14,3.43,5.68),l(o.timberDark,25.01,26.02,1.14,1.24,.5,2.68),ho(h(o.painted),Array.from({length:31},(w,S)=>{const k=24.82+S*.047,x=2.91-.31*(k-25.5)**2;return[[k,2.66,.98],[k,x,.98],[k,x,1.32],[k,2.66,1.32]]}));for(const w of[24.9,26.02])l(n,w,w+.11,.986,1.31,.32,2.69);for(const[w,S]of[[24.24,24.9],[26.13,28.42]])l(n,w,S,1.006,1.262,2.61,2.716);l(n,24.207,24.47,1.262,3.19,2.61,2.716),f(29.84,32.04,.99,3.43,5.68),l(n,28.65,29.84,1.04,3.42,3.01,6.26),l(o.timberDark,28.65,29.84,1.92,3.42,.45,3.01),l(o.painted,28.65,29.84,.93,1.96,.45,.71),l(o.painted,28.65,29.84,1.22,1.96,.71,.87),l(n,28.42,28.65,1.04,3.43,.42,6.26),l(o.timberDark,32.04,32.94,.61,3.42,.45,2.7),l(n,32.04,32.94,.46,3.42,2.7,6.26),l(o.terracotta,32.04,32.94,.43,.66,.4,.57),l(n,31.91,32.04,.46,1.02,.31,6.26),l(n,32.94,33.05,.44,1.03,.31,6.26),v(28.65,29.84,.918,1.23,.71,.725),v(28.65,29.84,1.216,1.96,.87,.885),rr(o,h,l),ar(h,o,t);for(const[w,S]of r){const k=new _e(S.build(),w);k.name=w===s?"W2-clay":w===n?"W2-lime":w===a?"W2-earth":"W2-"+(Object.keys(o).find(x=>o[x]===w)??(w.name||"leaves")),k.castShadow=k.receiveShadow=!0,e.add(k)}return e}function Ro(o,t,e,s,n,a=n*.86){const[r,h]=re(t,e,s);return{id:o,x:r,z:h,angle:Math.atan2(t.az,t.ax),along:n,across:a}}const{along:J0,across:eo}=wt.pebbleMat,V1={id:"B0",lanes:Ct,rectangles:rt,mats:[Ro("walkway",We,(J0[0]+J0[1])/2,(eo[0]+eo[1])/2,(J0[1]-J0[0])/2,(eo[1]-eo[0])/2),Ro("inner",$e,4.85,0,.76),Ro("miguel",Ke,4.9,0,.8)]};function qo(o){return{value:new kt(o.ox,o.oz,o.ax,o.az)}}function ur(o){const t=Ks(o);return{...t.uniforms,uElenaGrid:t.segment("B0","elena-north",0),uCervantesRise:t.segment("B0","cervantes",2),uEva:qo(Ft),uSouth:qo(St),uGateway:qo(et),uDeck:{value:new kt(ze.x0,ze.x1,ze.z0,ze.z1)}}}const go=jo.regions.filter(o=>o.kind==="lawn").map(o=>o.ring),fr="elena-south-lawn-west-wall",a0=(o,t)=>tt(o,[t[0]-o[0],t[1]-o[1]]),uo=(o,t)=>Math.hypot(t[0]-o[0],t[1]-o[1]);function Xt(o){return(t,e,s,n,a,r,h)=>{const[l,i]=re(o,(e+s)/2,(n+a)/2);t.obox(l,i,o.ax,o.az,Math.abs(s-e),Math.abs(a-n),r,h)}}function Go(o,t,e,s){for(let n=1;n<t.length;n++){const a=t[n-1],r=t[n];Xt(a0(a,r))(o,-.012,uo(a,r)+.012,-e/2,e/2,0,s)}}function Io(o,t,e,s,n=!1,a=!1){const r=e/2,h=Math.min(.02,r*.68),l=t.map(([f,v])=>new ot(f,v)),i=[],c=(f,v,p=0)=>{const d=[],m=(g,y,w,S)=>d.push(o.vertex([f.x-v.y*g,y>0?y+p:0,f.y+v.x*g],[-v.y*w,S,v.x*w],g,y));m(-r,0,-1,0);for(const g of[-1,1])for(let y=0;y<=5;y++){const w=(g<0?y:5-y)*Math.PI/10;m(g*(r-h+h*Math.cos(w)),s-h+h*Math.sin(w),g*Math.cos(w),Math.sin(w))}m(r,0,1,0),i.push(d)},u=l.length;l.forEach((f,v)=>{const p=f.clone().sub(l[(v+u-1)%u]).normalize(),d=l[(v+1)%u].clone().sub(f).normalize();if(!n&&(v===0||v===u-1)){if(c(f,v===0?d:p,a&&v===0?Ce:0),a&&v===0){const S=Ue(Ze,f.x,f.y)[0],k=d.x*Ze.ax+d.y*Ze.az;c(f.clone().addScaledVector(d,(ct-S)/k),d,Ce)}return}const m=Math.atan2(p.cross(d),p.dot(d));if(Math.abs(m)<.001){c(f,d);return}const g=r+.006,y=f.clone().addScaledVector(p,-g*Math.tan(Math.abs(m)/2)),w=y.clone().addScaledVector(new ot(-p.y,p.x),Math.sign(m)*g);for(let S=0;S<=10;S++){const k=m*S/10,x=y.clone().rotateAround(w,k),T=a&&v===1?Ce*Ue(Ze,x.x,x.y)[0]/ct:0;c(x,new ot(Math.cos(p.angle()+k),Math.sin(p.angle()+k)),T)}}),n&&i.push(i[0]);for(let f=1;f<i.length;f++){const v=i[f-1],p=i[f];for(let d=1;d<v.length;d++)o.tri(v[d-1],v[d],p[d]),o.tri(v[d-1],p[d],p[d-1])}if(!n)for(const f of[i[0].slice().reverse(),i[i.length-1]]){const v=f.map(m=>o.pos.slice(m*3,m*3+3)),p=new K().subVectors(new K(...v[1]),new K(...v[0])).cross(new K().subVectors(new K(...v[v.length-1]),new K(...v[0]))).normalize(),d=v.map(m=>o.vertex(m,[p.x,p.y,p.z],0,m[1]));for(let m=2;m<d.length;m++)o.tri(d[0],d[m-1],d[m])}}function hr(o,t,e,s,n){const a=new qe;for(const q of go)a.horizontal(q,.098);const r=new _e(a.build(),t.lawn);r.name="elena-junction-lawns",r.receiveShadow=!0,e.add(r);const h=new qe;for(const q of jo.borders){const N=q.id==="cervantes-elena-lawn-1-curb",Q=N?[go[0][3],...q.points]:q.points;Io(h,Q,.106,.145,!1,N)}const l=jo.regions.find(q=>q.id==="cervantes-lawn-door-path");o.terra.horizontal(l.ring,.006);for(const q of j0.planters)Io(h,q.ring,q.wall,q.height,!0);Io(h,[[5.02,.85],[0,.85],[-1.045,.85],[-1.045,1.17]].map(([q,N])=>re(Ze,q,N)),.14,.235,!1,!0);const c=new _e(h.build(),t.lawnLime);c.name="elena-lawn-lime",c.receiveShadow=c.castShadow=!0,e.add(c);const u=(q,N,Q,ie,b)=>{const M=Xt(q),R=N-Q/2,I=N+Q/2,A=Math.sign(b);for(let G=0;G<10;G++){const X=R+Q*G/10;M(o.timberDark,X,X+Q/10-.004,b,b+A*.033,.07,ie)}for(const G of[R-.09,I])M(o.painted,G,G+.09,b,b+A*.085,0,ie+.12);M(o.painted,R-.1,I+.1,b,b+A*.12,ie,ie+.12),M(o.terra,R-.04,I+.04,b,b+A*.2,0,.1),M(o.ironB,I-.17,I-.08,b+A*.03,b+A*.094,1,1.046)};for(const q of No.walls.filter(N=>N.id.startsWith("elena-south-")))for(let N=1;N<q.points.length;N++){const Q=q.points[N-1],ie=q.points[N],b=a0(Q,ie),M=uo(Q,ie),R=q.thickness/2,I=Xt(b);I(o.painted,0,M,-R,R,0,q.height),I(o.painted,-.025,M+.025,-R-.03,R+.03,q.height,q.height+.065);for(const A of q.doors){const[G]=Ue(b,A.at[0],A.at[1]);G>0&&G<M&&u(b,G,A.width,A.height,-R)}for(const A of Yt.climbers.filter(G=>G.wall===q.id&&G.segment===N-1)){const G=A.side==="west"?1:-1;n.push({p:re(b,A.from,G*R),q:re(b,A.to,G*R),n:[G*b.cx,G*b.cz],top:A.height+.24,base:A.height*.46})}if(q.id===fr&&N===1){const A=Yt.sign;A.plaques.forEach((G,X)=>{const[_,O]=re(b,A.from+A.plaqueWidth/2+X*(A.plaqueWidth+A.gap),-R);s.push({x:_,z:O,y:A.y,nx:-b.cx,nz:-b.cz,text:G,w:A.plaqueWidth})})}}for(const q of Yt.facade){const N=Xt(a0(q.face[0],q.face[1]));for(const Q of q.boxes)N(o.painted,Q.along[0],Q.along[1],-Q.out[1],-Q.out[0],Q.y[0],Q.y[1])}const[f,v]=re(St,Yt.lamp.s,Yt.lamp.o);for(const[q,N,Q]of[[.14,0,.24],[.063,.24,2.11],[.22,2.11,2.16],[.28,2.45,2.49],[.2,2.49,2.55],[.08,2.55,2.61]])o.ironB.obox(f,v,St.ax,St.az,q,q,N,Q);o.lantern.obox(f,v,St.ax,St.az,.17,.17,2.16,2.45);for(const q of[-.09,.09])for(const N of[-.09,.09]){const[Q,ie]=re(St,Yt.lamp.s+q,Yt.lamp.o+N);o.ironB.obox(Q,ie,St.ax,St.az,.015,.015,2.16,2.46)}const{wall:p,pergola:d,steps:m}=Et,[g,y]=p.points,w=a0(g,y);Go(o.painted,p.points,p.thickness,p.height),Go(o.painted,p.points,p.thickness+.05,.14),u(w,p.door.along,p.door.width,p.door.height,p.thickness/2);const[S,k]=d.points,x=a0(S,k),T=uo(S,k),E=Xt(x),ee=d.depth/2,W=d.width/2;for(const q of[0,T])E(o.ironG,q-W/2,q+W/2,-.05,.05,0,d.height),E(o.ironG,q-W,q+W,-.08,.08,0,.18),E(o.painted,q-W,q+W,-ee,ee,d.height-.1,d.height+.04);const U=new q0;U.moveTo(-.1,0),U.quadraticCurveTo(T/2,.36,T+.1,0),U.lineTo(T+.1,.13),U.quadraticCurveTo(T/2,.49,-.1,.13),U.closePath();const H=new G0(U,{depth:.094,bevelEnabled:!1,curveSegments:24});H.rotateY(-Math.atan2(x.az,x.ax));for(const q of[-ee,0,ee-.094]){const N=new _e(H,t.painted),[Q,ie]=re(x,0,q);N.position.set(Q,d.height,ie),N.castShadow=N.receiveShadow=!0,e.add(N)}for(let q=0;q<=12;q++){const N=q/12,Q=d.height+.105+.18*(1-(2*N-1)**2);E(o.timberDark,N*T-.022,N*T+.022,-ee-.06,ee+.06,Q,Q+.05)}const fe=p0.planter,se=Jo;Go(o.painted,[...se,se[0]],fe.wall,fe.height),o.coir.horizontal(se,fe.height-.025);const de=Xt(V0);de(o.painted,0,m.risers[0],-.41,.41,-.04,.005),m.risers.forEach((q,N)=>{const Q=m.risers[N+1]??m.end,ie=Ut*(N+1)/m.count;de(o.painted,q,Q,-.41,.41,0,ie),de(o.terra,q+.065,Q,-.39,.39,ie,ie+.004)});const he=Xt(Ft);Ie.risers.forEach((q,N)=>{const Q=.5*(N+1)/Ie.risers.length;he(o.painted,q,Ie.risers[N+1]??Ie.end,Ie.across[0],Ie.across[1],0,Q-.005),he(o.painted,q-.015,q+.04,Ie.across[0],Ie.across[1],Q-.045,Q+.006)});const C=Wt.gatewayAlong,F=Wt.opening/2,J=.51+Wt.height;for(const q of[-1,1]){he(o.painted,C-.15,C+.15,q*F,q*(F+Wt.pierWidth),0,J);for(let N=0;N<=9;N++){const Q=C-.95+N*.09;he(o.ironG,Q-.01,Q+.01,q*.816,q*.842,.54,J-.08)}for(const N of[.54,.73,1.52,J-.3,J-.1])he(o.ironG,C-.97,C-.12,q*.807,q*.85,N,N+.03)}he(o.painted,C-.15,C+.15,-F-Wt.pierWidth,F+Wt.pierWidth,J,J+Wt.headHeight),he(o.painted,C-.2,C+.2,-F-.33,F+.33,J+Wt.headHeight,J+Wt.headHeight+.07);const le=p0.gateway,[me,ye]=le.points,Ae=a0(me,ye),Ee=Xt(Ae),we=a0(p0.lane.from,p0.lane.to),z=-Ue(we,...me)[1]/(Ae.ax*we.cx+Ae.az*we.cz),[j,te]=le.opening.map(q=>z+q),Z=le.pier;Ee(o.painted,0,j,-.125,.125,0,le.height),Ee(o.painted,te,uo(me,ye),-.125,.125,0,le.height);for(const q of[j-Z.width,te])Ee(o.painted,q,q+Z.width,-.37/2,Z.depth/2,0,Z.height);Ee(o.painted,j,te,-.125,.125,le.height,Z.height),Ee(o.painted,j-.46,te+.46,-.23,.23,Z.height,Z.height+.1);for(let q=0;q<14;q++)Ee(o.ironB,te-.042,te,.11+q*.106,.126+q*.106,.05,1.95);for(const q of[.05,.88,1.92])Ee(o.ironB,te-.046,te,.11,1.51,q,q+.04)}const Jo=[...p0.planter.ring,...Et.cap.ring.slice(1,-1).reverse()],$1=new K(0,1,0),to=(o,t,e)=>new K(t*Math.cos(o),e,t*Math.sin(o));function dr(o,t){const e=new Nt;e.name="W1-planting";let s=Oe(3090);const n=new qe,a=new qe,r=new qe;function h(m,g,y,w,S,k,x,T=2){const E=to(g+Math.PI/2,1,0),ee=to(g,y,S);n.seed=x;const W=E.clone().multiplyScalar(8e-4);let U=[m.clone().sub(W),m,m.clone().add(W)];for(let H=1;H<=T;H++){const fe=H/T,se=m.clone().addScaledVector(ee,fe).addScaledVector($1,-k*fe*fe),de=w*(.035+.965*Math.sin(fe*Math.PI)**.64),he=se.clone().addScaledVector($1,-.24*de),C=[he.clone().addScaledVector(E,-de),se,he.clone().addScaledVector(E,de)];for(let F=0;F<2;F++)n.quadUV(mt(U[F]),mt(C[F]),mt(C[F+1]),mt(U[F+1]),[F/2,(H-1)/T],[F/2,fe],[(F+1)/2,fe],[(F+1)/2,(H-1)/T]);U=C}}const{climber:l,shrub:i,tree:c}=xn(()=>s(),t,(m,g,y,w,S)=>nt(a,m,g,y,w,S),h);for(let m=11.82;m<25.6;m+=.245+s()*.1)i(Re(m,-1.245,.678),m,.48+.22*s(),.235);s=Oe(4094428816);for(const[m,g,y]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const w=Re(m,-1.76,.67);for(let S=-2;S<=2;S++){const k=w.clone().lerp(Re(m+S*.38,-1.68,.69+g),.62),x=Re(m+S*.43,-1.63+s()*.21,.67+g+s()*.37);l(w,k,x,y)}}s=Oe(3092);for(let m=-3;m<=3;m++)l(Re(28.25,-1.76,.68),Re(28.25+m*.18,-1.8,1.46),Re(28.25+m*.41,-1.69,1.87+.17*s()),.91);s=Oe(3685289768);for(const m of[19.13,23.93,24.33]){const g=Re(m,-1.36,1.43+s()*.35);nt(a,Re(m+.09,-1.39,.67),g,.038,.023);for(let y=0;y<23;y++)h(g,y*2.4,.3+s()*.25,.058,.26+s()*.48,.14+y*.04,.735,8)}s=Oe(687629809);const u=Re(7.5,-1.83,2.36);nt(r,Re(7.26,-1.85,1.37),u,.165,.121,9);for(let m=0;m<17;m++){const g=m*2.4,y=u.clone().add(to(g,.48,.71-m*.056));nt(a,u,y,.026,.015);for(let w=-8;w<=8;w++)h(y,g+w*.123,.69-.003*w*w,.047,.75-m*.044,.25+s()*.31,.33+s()*.29,4)}s=Oe(2770714907);for(let m=6.57;m<8.82;m+=.31)i(Re(m,-1.3,1.38),m,.19,.24,.81);s=Oe(724199201);const f=Re(11.84,-1.54,1.31);nt(r,Re(11.82,-1.54,.684),f,.14,.109,9);for(let m=0;m<19;m++){const g=m*2.4,y=.63+.15*s(),w=.95-.032*m;let S=f;for(let k=1;k<=20;k++){const x=k/20,T=f.clone().add(to(g,y*x,w*x-.38*x*x));if(nt(a,S,T,.009,.007,3),k>=3)for(const E of[-1,1])h(T,g+E*1.12,.176*Math.sin(x*2.99),.011,.088,.045,.24);S=T}}s=Oe(1164211280);for(const m of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])i(Re(m,-1.45,.68),m,.9+.47*s(),.42,m<13?.81:.91);s=Oe(1925033327);const v=Re(13.43,2.26,2.57);c(Re(13.75,2.33,0),v,[Re(13.04,2.37,3.15),Re(13.79,2.13,2.96),Re(13.39,1.76,3.34)]);const p=Le({key:"W1-garden",translucency:!0,surface:`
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
}`});p.side=Ot;const d=new _e(n.build(),p);d.name="W1-garden",d.castShadow=d.receiveShadow=!0,e.add(d);for(const[m,g,y]of[["W1-bark",a,o.bark],["W1-palmBark",r,o.palmBark]]){const w=new _e(g.build(),y);w.name=m,w.castShadow=w.receiveShadow=!0,e.add(w)}return e.userData.dispose=()=>{e.removeFromParent();for(const m of e.children)m instanceof _e&&m.geometry.dispose();p.dispose()},e}class Pt{constructor(t,e,s=!0){Y(this,"mats",[]);Y(this,"cols",[]);this.geo=t,this.mat=e,this.cast=s}add(t,e){this.mats.push(t.clone()),this.cols.push(e.clone())}build(t){if(!this.mats.length)return null;const e=new os(this.geo,this.mat,this.mats.length);for(let s=0;s<this.mats.length;s++)e.setMatrixAt(s,this.mats[s]),e.setColorAt(s,this.cols[s]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=t,e.computeBoundingSphere(),e}}function oo(o=.42){const t=[[0,0],[o*.45,.25],[o*.5,.5],[o*.32,.78],[0,1],[-o*.32,.78],[-o*.5,.5],[-o*.45,.25]],e=[],s=[],n=[];for(const[h,l]of t)e.push(h,l,-Math.abs(h)*.35),s.push(h/o+.5,l),n.push(0,0,1);const a=[];for(let h=1;h<t.length-1;h++)a.push(0,h,h+1);const r=new It;return r.setAttribute("position",new Be(e,3)),r.setAttribute("normal",new Be(n,3)),r.setAttribute("uv",new Be(s,2)),r.setIndex(a),r.computeVertexNormals(),r}function _o(o=.16,t=.5){const e=[[0,0],[o*.5,.12],[o*.48,.45],[o*.28,.78],[0,1],[-o*.28,.78],[-o*.48,.45],[-o*.5,.12]],s=[],n=[];for(const[h,l]of e)s.push(h,l,-Math.abs(h)*t-l*l*.12),n.push(h/o+.5,l);const a=[];for(let h=1;h<e.length-1;h++)a.push(0,h,h+1);const r=new It;return r.setAttribute("position",new Be(s,3)),r.setAttribute("uv",new Be(n,2)),r.setIndex(a),r.computeVertexNormals(),r}function Lo(o=3){const t=[],e=[],s=[];for(let a=0;a<o;a++){const r=a/o*Math.PI*2,h=t.length/3,l=[[0,0,0]];for(let i=0;i<=6;i++){const c=(i/6-.5)*1.6,u=1-Math.abs(c)*.3,f=r+c*.55;l.push([Math.cos(f)*u,Math.sin(f)*u,.25+Math.abs(c)*.1])}for(const i of l)t.push(i[0],i[2],i[1]),e.push(.5+i[0]*.5,.5+i[1]*.5);for(let i=1;i<l.length-1;i++)s.push(h,h+i,h+i+1)}const n=new It;return n.setAttribute("position",new Be(t,3)),n.setAttribute("uv",new Be(e,2)),n.setIndex(s),n.computeVertexNormals(),n}function pr(o=22,t=.75){const e=[],s=[],n=[],r=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),s.push(.45,0,.55,0,.55,.3,.45,.3),n.push(r,r+1,r+2,r,r+2,r+3);for(let l=0;l<o;l++){const i=(l/(o-1)-.5)*Math.PI*1.25,c=Math.sin(i),u=Math.cos(i),f=.028,v=e.length/3,p=m=>-m*m*.18*(.6+Math.abs(i)),d=4;for(let m=0;m<=d;m++){const g=m/d,y=g*t,w=f*(1-g*.6),S=c*y,k=.55+u*y,x=p(g)+Math.abs(c)*.05*g;e.push(S-u*w,k+c*w,x,S+u*w,k-c*w,x-.01),s.push(0,g,1,g)}for(let m=0;m<d;m++){const g=v+m*2;n.push(g,g+1,g+3,g,g+3,g+2)}}const h=new It;return h.setAttribute("position",new Be(e,3)),h.setAttribute("uv",new Be(s,2)),h.setIndex(n),h.computeVertexNormals(),h}function vr(o=2.6,t=34){const e=[],s=[],n=[],a=i=>new K(0,o*(.42*Math.sin(i*Math.PI*.62)-.3*i*i),-i*o),r=i=>a(Math.min(1,i+.01)).sub(a(Math.max(0,i-.01))).normalize();{const c=e.length/3;for(let u=0;u<=14;u++){const f=u/14,v=a(f),p=.035*(1-f*.8);e.push(v.x-p,v.y+.01,v.z,v.x+p,v.y+.01,v.z),s.push(.45,f,.55,f)}for(let u=0;u<14;u++){const f=c+u*2;n.push(f,f+1,f+3,f,f+3,f+2)}}const h=new K(0,1,0);for(let i=0;i<t;i++){const c=.1+i/t*.88,u=a(c),f=r(c);for(const v of[-1,1]){const p=(.7*Math.sin(Math.min(1,c*1.05+.08)*Math.PI)+.14)*(.9+.2*((i*7+(v>0?3:0))%5)/5),d=new K(v*.78,.3-c*.35,0).addScaledVector(f,.5).normalize(),m=e.length/3,g=3;for(let y=0;y<=g;y++){const w=y/g,S=u.clone().addScaledVector(d,p*w).addScaledVector(h,-.22*p*w*w),k=.042*(1-w*.75);e.push(S.x-f.x*k,S.y-f.y*k,S.z-f.z*k,S.x+f.x*k,S.y+f.y*k+.004,S.z+f.z*k),s.push(0,w,1,w)}for(let y=0;y<g;y++){const w=m+y*2;n.push(w,w+1,w+3,w,w+3,w+2)}}}const l=new It;return l.setAttribute("position",new Be(e,3)),l.setAttribute("uv",new Be(s,2)),l.setIndex(n),l.computeVertexNormals(),l}const B1=new Rt,O1=new ln,H1=new ns,Y1=new K,X1=new K;function Ve(o,t,e,s,n,a,r,h,l){H1.set(n,a,r,"YXZ"),O1.setFromEuler(H1),Y1.set(t,e,s),X1.set(h,h,h),B1.compose(Y1,O1,X1),o.add(B1,l)}function ut(o,t=0){return t===1?new be(D(o,.04,.075),D(o,.12,.2),D(o,.03,.055)):t===2?new be(D(o,.09,.15),D(o,.18,.27),D(o,.045,.08)):new be(D(o,.05,.11),D(o,.15,.27),D(o,.03,.065))}function no(o){return new be(D(o,.55,.78),D(o,.015,.05),D(o,.2,.36))}function mr(o,t,e,s,n=[]){const a=new Nt;a.name="foliage",a.add(dr(o,e));const r=Oe(20261212),h=new Pt(oo(),o.leaves),l=new Pt(oo(.55),o.leaves),i=new Pt(oo(.7),o.leaves),c=new Pt(Lo(3),o.bracts),u=new Pt(Lo(5),o.bracts,!1),f=new Pt(pr(),o.fronds),v=new Pt(vr(),o.fronds),p=new Pt(_o(.16),o.fronds),d=new Pt(_o(.05,.2),o.leaves,!1),m=[],g=[],y=new Pt(Lo(3),o.bracts,!1),w=new Pt(oo(.5),o.bark,!1),S=new Pt(_o(.035,.15),o.leaves,!0),k=Oe(4242),x=new qe,T=[],E=[],ee=[],W=[],U=[],H=Math.max(.3,e),fe=(b,M,R,I,A,G,X,_,O=T)=>{const V=Math.hypot(I-b,A-M,G-R),ue=new Dt(_,X,V,7,1,!0);ue.translate(0,V/2,0);const $=new K(I-b,A-M,G-R).normalize();ue.applyQuaternion(new ln().setFromUnitVectors(new K(0,1,0),$)),ue.translate(b,M,R),O.push(ue)},se=(b,M,R,I,A)=>{const G=new sn(I,I>.3?2:1),X=G.getAttribute("position");for(let _=0;_<X.count;_++){const O=new K().fromBufferAttribute(X,_),V=1+.055*Math.sin(18*O.x+13*O.y+22*O.z+b);X.setXYZ(_,O.x*V,O.y*V*A,O.z*V)}G.translate(b,M,R),m.push(G)},de=(b,M,R,I,A,G,X=h,_=.09,O,V=r)=>{se(b,M,R,I*.94,.85);const ue=Math.round(A*H);for(let $=0;$<ue;$++){const B=V()*2-1,ce=V()*Math.PI*2,ne=I*(.79+.14*Math.cbrt(V())),oe=Math.sqrt(1-B*B)*Math.cos(ce),ae=Math.sqrt(1-B*B)*Math.sin(ce),Me=b+oe*ne,xe=M+B*ne*.85,P=R+ae*ne;if(!(xe<.02))if(O&&V()<O.frac)Ve(O.sc,Me,xe,P,V()*6,V()*6,V()*6,O.size*D(V,.7,1.3),O.col());else{const L=Math.atan2(oe,ae);Ve(X,Me,xe,P,Math.acos(Math.max(-1,Math.min(1,B)))+D(V,-.5,.5),L+D(V,-.6,.6),D(V,-.6,.6),_*D(V,.75,1.25),ut(V,G))}}};for(const b of n)de(b.x,b.y,b.z,b.r,Math.round(b.n*1.6),1,h,.092,b.flower==="red"?{col:()=>new be(.72,D(r,.01,.05),.03),frac:.14,sc:u,size:.032}:void 0);const he=Oe(2202),[C,F]=re(We,9.66,-.94);fe(C,Te,F,C,2.43,F,.055,.034);for(let b=0;b<58;b++){const M=D(he,.18,1.95);Ve(p,C,2.43,F,-M,b*2.4,0,D(he,.48,.83),ut(he,2))}for(let b=0;b<16;b++){const[M,R]=re(We,D(he,10,12.8),D(he,-1,1));de(M,D(he,3.12,3.54),R,D(he,.36,.67),280,2,h,.12,void 0,he)}const J=Oe(3164);for(let b=0;b<7;b++){const M=1.45+b*.64,R=-145.1-.5036*M-1.32,I=52.7-.864*M+.77,A=D(J,.39,.7);fe(R,0,I,R,A,I,.095,.073);for(let G=0;G<19;G++)Ve(f,R,A,I,-D(J,.2,1.32),2.4*G+b,0,D(J,.51,.86),ut(J,2))}for(const b of[-1,1])for(const M of[1.3,2.2,4.7,5.6,6.5,7.4]){const[R,I]=re(et,M,b*.97);for(const A of[-.23,0,.23])for(let G=0;G<32;G++)Ve(p,R+A*et.ax,.313,I+A*et.az,-D(J,.18,1.35),2.4*G,0,D(J,.25,.49),ut(J,2).multiplyScalar(G%4?1:2.4))}const le=S1.trees[0],[me,ye]=le.point;fe(me,0,ye,me,1.55,ye,.068,.044),de(me,1.65,ye,.65,820,1,h,.08),W.push({x:me,z:ye,r:.14});const Ae=()=>Bo([...[h,l,i,c,u,f,v,p,d,y,w,S].flatMap(b=>[b.mats,b.cols]),W,U,m,g,T,E,ee,x.idx]),Ee=t.beds;for(let b=0;b<Ee.length;b++){const M=Ee[b];if(M.width<.3)continue;const[R,I]=Ue(St,M.x,M.z),A=R>.7&&R<2.2&&I<0&&I>-1.55,G=M.lane==="cervantes"&&(A||$o(M.x,M.z))?Ae():void 0,X=Ee[b-1];X&&X.lane===M.lane&&Math.hypot(X.x-M.x,X.z-M.z)<.9;const _=Math.floor(M.s/6.5)+(M.nx>0?100:0),O=Oe(_*7919+M.lane.length*31)(),V=M.width;{const ue=Math.min(.42,V*.55),$=[new be(.85,.8,.72),new be(.75,.22,.42),new be(.45,.3,.75),new be(.9,.55,.08)][Math.floor(Oe(_*31+7)()*4)];V>.8&&b%3===1&&de(M.x,.45,M.z,Math.min(.5,V*.4),180,0,h,.08),de(M.x,.18,M.z,ue,150,0,h,.07,{col:()=>$.clone().multiplyScalar(D(r,.8,1.1)),frac:.16,sc:u,size:.026})}{const ue=M.lane==="garden"?Te:0,$=-M.nz,B=M.nx;if(b%2===0&&V>.35){const ne=new Uo(1,12,6,0,Math.PI*2,0,Math.PI/2);ne.scale(Math.min(.6,V*.6),.2+.06*k(),.45),ne.rotateY(Math.atan2(M.nx,M.nz)),ne.translate(M.x,ue+.08,M.z),g.push(ne);const oe=Oe(b*977+_)();if(oe<.5){const ae=Math.min(.62,V*.5)*D(k,.85,1.15);de(M.x,ue+.14+ae*.75,M.z,ae,560,0,h,.095,k()<.35?{col:()=>new be(.9,.86,.8),frac:.06,sc:u,size:.02}:void 0,k)}else if(oe<.72){const ae=oe>.56,Me=Math.round(120*H);for(let xe=0;xe<Me;xe++){const P=k()*Math.PI*2,L=Math.sqrt(k())*Math.min(.32,V*.4),ve=M.x+Math.cos(P)*L,pe=M.z+Math.sin(P)*L,Pe=D(k,.5,.9)*(1-L*.8),Xe=new be(D(k,.12,.2),D(k,.2,.28),D(k,.12,.18));Ve(S,ve,ue+.1,pe,D(k,-.35,.35)+(L>.2?.2:0),k()*6.3,D(k,-.3,.3),Pe,Xe),ae&&k()<.45&&Ve(u,ve+D(k,-.03,.03),ue+.1+Pe*.95,pe+D(k,-.03,.03),k()*6,k()*6,k()*6,.022,new be(D(k,.32,.42),D(k,.2,.26),D(k,.62,.78)))}}else{for(let Me=0;Me<16;Me++){const xe=Me/16*Math.PI*2+k()*.3,P=Me<5?D(k,.15,.4):D(k,.6,1.15),L=new be(D(k,.17,.22),D(k,.26,.32),D(k,.22,.27));Ve(p,M.x,ue+.16,M.z,-P,xe,0,D(k,.75,1),L)}W.push({x:M.x,z:M.z,r:.3})}}const ce=Math.round(D(k,2,6)*H);for(let ne=0;ne<ce;ne++){const oe=V/2+.16+Math.pow(k(),2)*.4,ae=D(k,-.35,.35),Me=M.x-M.nx*oe+$*ae,xe=M.z-M.nz*oe+B*ae;k()<.7?Ve(y,Me,ue+.004,xe,-Math.PI/2+D(k,-.2,.2),k()*6.3,0,D(k,.025,.04),no(k)):Ve(w,Me,ue+.006,xe,-Math.PI/2+D(k,-.25,.25),k()*6.3,0,D(k,.05,.08),new be(D(k,.45,.6),D(k,.3,.4),D(k,.12,.18)))}}if(O<.2){const ue=.75+.35*Oe(_*13)(),$=new I0(.62,ue,Math.min(V,.95)*.9);$.lookAt(new K(M.nx,0,M.nz)),$.translate(M.x,ue/2,M.z),m.push($);const B=340;for(let ce=0;ce<B*H;ce++){const ne=r(),oe=D(r,-.3,.3),ae=Math.min(V,.95)*.45,Me=ne<.35?D(r,-ae,ae):(ne<.7?-1:1)*(ae-.002),xe=M.x-M.nz*oe+M.nx*Me,P=M.z+M.nx*oe+M.nz*Me,L=ne<.35?ue-.002:D(r,.05,ue);Ve(l,xe,L,P,D(r,-1.5,1.5),r()*6.3,D(r,-1,1),.065*D(r,.8,1.2),ut(r,1))}}else if(O<.62){if(b%2===0){const ue=Math.min(.55,V*.55),$=O<.52;de(M.x,ue*.95,M.z,ue,160,0,h,.07,$?{col:()=>new be(D(r,.3,.4),D(r,.45,.55),D(r,.75,.9)),frac:.22,sc:u,size:.018}:{col:()=>new be(.75,D(r,.02,.06),.04),frac:.08,sc:u,size:.025})}}else if(O<.8){if(b%2===0){const ue=Math.round(16*H);for(let $=0;$<ue;$++){const B=r()*Math.PI*2,ce=D(r,.3,1.1);Ve(i,M.x+D(r,-.2,.2),D(r,.05,.3),M.z+D(r,-.2,.2),-ce,B,0,D(r,.22,.38),ut(r,0))}}}else if(O<.88&&b%6===0&&V>.6){for(let ue=0;ue<3;ue++){const $=ue/3*Math.PI*2+r(),B=D(r,.38,.5);de(M.x+Math.cos($)*.22,B*.95+D(r,0,.25),M.z+Math.sin($)*.22,B,200,0,h,.075,{col:()=>new be(.9,.86,.78),frac:.05,sc:u,size:.02})}W.push({x:M.x,z:M.z,r:.35})}else de(M.x,.18,M.z,.3,90,0,h,.07);G==null||G()}{((I,A,G,X,_)=>{for(let O=0;O<_*H;O++){const V=k()*A,$=(k()<.5?-1:1)*(G-.03-Math.pow(k(),3)*.4),B=I.ox+I.ax*V+I.cx*$,ce=I.oz+I.az*V+I.cz*$;k()<.62?Ve(y,B,X+.006,ce,-Math.PI/2+D(k,-.45,.45),k()*6.3,D(k,-.3,.3),D(k,.04,.065),no(k).multiplyScalar(D(k,.85,1.25))):Ve(w,B,X+.012,ce,-Math.PI/2+D(k,-.6,.6),k()*6.3,D(k,-.6,.6),D(k,.07,.11),new be(D(k,.42,.58),D(k,.28,.38),D(k,.1,.16)))}})(Ke,it,je,Ce,64);const M=Oe(60613);((I,A,G,X,_,O)=>{for(let V=0;V<O;V++){const ue=D(M,A,G),B=(V%2===0?-1:1)*(X-D(M,.28,.8)),ce=Math.round(D(M,7,15));for(let ne=0;ne<ce;ne++){const oe=Math.pow(M(),.7)*D(M,.16,.32),ae=M()*Math.PI*2,Me=ue+Math.cos(ae)*oe*1.6,xe=Math.max(-X+.22,Math.min(X-.22,B+Math.sin(ae)*oe)),P=I.ox+I.ax*Me+I.cx*xe,L=I.oz+I.az*Me+I.cz*xe;if(M()<.72)Ve(y,P,_+.006+ne*4e-4,L,-Math.PI/2+D(M,-.3,.3),M()*6.3,D(M,-.25,.25),D(M,.075,.11),no(M).multiplyScalar(D(M,1,1.3)));else{const pe=M()<.5?new be(D(M,.5,.62),D(M,.33,.42),D(M,.1,.15)):new be(D(M,.32,.42),D(M,.2,.26),D(M,.08,.12));Ve(w,P,_+.02,L,-Math.PI/2+D(M,-.7,.7),M()*6.3,D(M,-.9,.9),D(M,.11,.16),pe)}}}})(Ke,1,it-.3,je,Ce,3)}for(const b of t.climbers){const M=b.q[0]-b.p[0],R=b.q[1]-b.p[1],I=Math.hypot(M,R);if(I<1)continue;const A=M/I,G=R/I,[X,_]=l0(...b.p),O=X>29&&X<29.6&&_<-1.7&&_>-2.1,V=X>8&&X<26.1&&Math.abs(_)<2.3||O?Ae():void 0,ue=Math.max(1,Math.floor(I/3.2));for(let $=0;$<ue;$++){if(r()>.8&&b.base===void 0)continue;const B=($+.5)*(I/ue)+(b.base===void 0?D(r,-.6,.6):0),ce=b.base===void 0?D(r,1.4,2.6):I,ne=b.p[0]+A*(b.stemAt??B)+b.n[0]*.12,oe=b.p[1]+G*(b.stemAt??B)+b.n[1]*.12;if(s(ne,oe,.05))continue;const ae=0;fe(ne-b.n[0]*.06,ae,oe-b.n[1]*.06,ne-b.n[0]*.04,b.top*.7,oe-b.n[1]*.04,.045,.028);for(let xe=0;xe<2;xe++){const P=D(r,-.5,.5);r(),fe(ne-b.n[0]*.04,b.top*.45,oe-b.n[1]*.04,ne+A*P-b.n[0]*.03,b.top-D(r,.3,.6),oe+G*P-b.n[1]*.03,.018,.01)}const Me=Math.round(ce*62*H);for(let xe=0;xe<Me;xe++){const P=D(r,-.5,.5)*ce,L=Math.pow(r(),.7),ve=b.top+.2-L*(b.base===void 0?Math.min(2.4,b.top*.85):b.top-b.base)*(.55+.45*Math.cos(P*1.4));if(ve<.25)continue;const pe=.08+D(r,0,.3)*(1-L*.6)+(ve>b.top-.25?D(r,-.35,.05):0),Pe=D(r,.14,.26),Xe=r(),Qe=Math.round(D(r,14,26)),bt=no(r);Xe<.25&&bt.setRGB(D(r,.42,.55),D(r,.01,.03),D(r,.08,.14));for(let lt=0;lt<Qe+14;lt++){const _t=D(r,-1,1)*Pe,z0=D(r,-1,.6)*Pe,P0=D(r,-.4,1)*Pe,Mo=b.p[0]+A*(B+P+_t)+b.n[0]*(pe+P0),$0=ve+z0,ko=b.p[1]+G*(B+P+_t)+b.n[1]*(pe+P0);if(!($0<.15)&&!(s(Mo,ko,-.05)&&$0<2))if(lt<Qe){const qn=bt.clone().multiplyScalar(D(r,.8,1.15));Ve(c,Mo,$0,ko,r()*6,r()*6,r()*6,D(r,.045,.07),qn)}else Ve(h,Mo,$0,ko,r()*6,r()*6,r()*6,D(r,.08,.12),ut(r,1))}}for(const xe of[1.2,2,2.8]){if(b.base!==void 0||xe>b.top-.15||xe<ae+.3)continue;const P=b.p[0]+A*B+b.n[0]*.035,L=b.p[1]+G*B+b.n[1]*.035;x.obox(P,L,A,G,ce+.4,.008,xe-.004,xe+.004)}U.push({x:ne,z:oe,kind:"cicada"})}V==null||V()}const we=(b,M,R,I,A)=>{if(s(b,M,.3))return;const G=Oe(Math.round(b*1009+M*1709)),X=Oe(Math.round(M*1777+b*379)),_=new K(b+D(G,-.14,.14),R*.49,M+D(G,-.14,.14));fe(b,0,M,_.x,_.y,_.z,.16,.11);const O=A?6:5;for(let V=0;V<=O;V++){const ue=V*2*Math.PI/O+D(G,-.25,.25),$=V===O?0:I*D(G,.36,.52),B=new K(b+Math.cos(ue)*$,R*(V===O?.87:D(G,.65,.78)),M+Math.sin(ue)*$);fe(_.x,_.y,_.z,B.x,B.y,B.z,.084,.043);for(let ce=0;ce<6;ce++){const ne=ue+ce*2.4,oe=I*D(G,.11,.27),ae=B.clone().add(new K(oe*Math.cos(ne),I*D(G,-.025,.21),oe*Math.sin(ne)));fe(B.x,B.y,B.z,ae.x,ae.y,ae.z,.034,.012);const Me=I*D(G,.14,.21);se(ae.x,ae.y,ae.z,Me*.82,.84);for(let xe=0;xe<18;xe++){const P=xe*2.4+ne,L=(xe+.5)/9-1,ve=Math.sqrt(1-L*L),pe=new K(Math.cos(P)*ve,L*.84,Math.sin(P)*ve).multiplyScalar(Me),Pe=ae.clone().addScaledVector(pe,.53),Xe=ae.clone().add(pe);fe(ae.x,ae.y,ae.z,Xe.x,Xe.y,Xe.z,.011,.004);for(let Qe=0;Qe<Math.ceil(6+6*H);Qe++){const bt=Xe.clone().lerp(Pe,X()*.42);Ve(h,bt.x,bt.y,bt.z,D(X,.55,2.25),Math.PI/2-P+D(X,-1.35,1.35),D(X,-.75,.75),D(X,.1,.18),ut(X,ce%3===0?2:0))}}}}W.push({x:b,z:M,r:.3}),U.push({x:b,z:M,kind:"cicada"})},z=(b,M,R)=>{const I=b+D(r,-.4,.4),A=M+D(r,-.4,.4);fe(b,0,M,I,R,A,.26,.2,E),fe(I,R-.6,A,I,R+.15,A,.3,.34,E);const G=26;for(let X=0;X<G;X++){const _=X%3===0,O=_?D(r,.35,.75):D(r,-.45,.1),V=X*2.399+r()*.25;Ve(v,I,R+(_?.12:0),A,O,V,D(r,-.15,.15),(_?.75:1)*D(r,.9,1.15),ut(r,2))}W.push({x:b,z:M,r:.35})},j=(b,M,R)=>{fe(b,0,M,b,R*.3,M,.12,.1);const I=new Dt(.06,.5,R-.7,10,6),A=I.getAttribute("position");for(let X=0;X<A.count;X++){const _=A.getY(X)/(R-.7)+.5,O=Math.sin(Math.min(1,(1-_)*1.25)*Math.PI*.5)*.5+.04,V=Math.atan2(A.getZ(X),A.getX(X)),ue=O*(.9+.15*Math.sin(V*5+_*9));A.setXYZ(X,Math.cos(V)*ue,A.getY(X),Math.sin(V)*ue)}I.computeVertexNormals(),I.translate(b,.7+(R-.7)/2,M),m.push(I);const G=Math.round(1700*H);for(let X=0;X<G;X++){const _=r(),O=.6+_*(R-.6),V=.55*Math.sin(Math.min(1,(1-_)*1.25)*Math.PI*.5)*(.85+.25*r())+.05,ue=r()*Math.PI*2;Ve(l,b+Math.cos(ue)*V,O,M+Math.sin(ue)*V,D(r,-1.2,0),ue+Math.PI/2,D(r,-.5,.5),D(r,.13,.18),ut(r,1))}};we(-149.3,37,4.6,2.6,!0),we(-147.2,42.8,4.2,2.4,!0),we(-168.46,11.7,6,3.4,!1),we(-163,15.9,5.2,3,!1),we(-175.35,7,4.4,3,!0),we(-157.2,61.8,4,2.2,!0),we(-139,47,5,3,!1),we(-166.5,79.7,4.2,2.4,!0);const te=Ae();z(-188.4,75.6,9),te();for(const[b,M,R]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])z(b,M,R);for(const[b,M,R]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])j(b,M,R);const Z=(b,M,R)=>{for(let A=0;A<34;A++){const G=A/34,X=.15+G*1.15,_=new be(D(r,.1,.14),D(r,.2,.25),D(r,.15,.19));Ve(p,b,.04,M,-X,A*2.399+r()*.2,0,R*(1.05-G*.45)*D(r,.9,1.1),_)}W.push({x:b,z:M,r:.35*R+.2})},q=(b,M,R=1)=>{for(let I=0;I<12;I++){const A=r()*6.3,G=D(r,.1,.6);fe(b,0,M,b+Math.sin(A)*Math.sin(G)*.5*R,Math.cos(G)*.5*R,M+Math.cos(A)*Math.sin(G)*.5*R,.012*R,.01*R),Ve(p,b+Math.sin(A)*Math.sin(G)*.5*R,Math.cos(G)*.5*R,M+Math.cos(A)*Math.sin(G)*.5*R,-G-.2,A,D(r,-.3,.3),D(r,.5,.75)*R,ut(r,0))}for(let I=0;I<4;I++){const A=b+D(r,-.25,.25),G=D(r,.85,1.1)*R,X=M+D(r,-.25,.25);fe(b,0,M,A,G,X,.009*R,.005*R),Ve(u,A,G,X,0,r()*6,1.4,.06,new be(.8,.28,.03))}W.push({x:b,z:M,r:.4})};z(-169.9,11.6,5.4),z(-169.7,28.4,4.3),q(-178.87,26.5,2.4),q(-178.15,26.19,2.1),q(-172.2,28.4),Z(-178,28.1,.75),Z(-183.1,12.5,.9),Z(-169.4,12.2,.7);const N=(b,M,R,I,A,G,X=0)=>{const _=Math.hypot(R-b,I-M),O=(R-b)/_,V=(I-M)/_,ue=new I0(_-X,A-.08,G-.1);ue.rotateY(-Math.atan2(V,O)),ue.translate((b+R-X*O)/2,(A-.08)/2,(M+I-X*V)/2),m.push(ue);const $=Math.round(_*G*260*H);for(let B=0;B<$;B++){const ce=D(r,0,_-X),ne=r();let oe=D(r,-.5,.5)*G,ae=D(r,.05,A);ne<.4?ae=A+D(r,-.04,.02):oe=(ne<.7?-.5:.5)*G+D(r,-.03,.03),Ve(l,b+O*ce-V*oe,ae,M+V*ce+O*oe,D(r,-1.5,1.5),r()*6.3,D(r,-1,1),.07*D(r,.8,1.2),ut(r,1))}for(let B=.3;B<_-X;B+=.6)W.push({x:b+O*B,z:M+V*B,r:G*.5+.05})};for(const[b,M,R]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){N(...re(Ze,b,1.23),...re(Ze,M,1.23),R,.59);for(let I=b+.28;I<M;I+=.47){const[A,G]=re(Ze,I,1.11);de(A,R-.1,G,.24,95,0,h,.072,{col:()=>new be(.36,.45,.84),frac:.24,sc:u,size:.043})}}for(const b of[-1,1]){const M=re(et,-.3,b*1.6),R=re(et,-3.7,b*1.6);N(...M,...R,b>0?1.1:.74,.68)}N(ze.x0+.6,ze.z1-.55,ze.x1-2.2,ze.z1-.55,.85,.7),N(ze.x0+.5,ze.z0+.8,ze.x0+.5,ze.z1-2.6,.95,.7),N(ze.x0+1.2,ze.z0+.5,ze.x1-3,ze.z0+.5,.8,.6);{const b=Math.round(9e3*H);for(let M=0;M<b;M++){const R=D(r,ze.x0+.9,ze.x1-.3),I=D(r,ze.z0+.9,ze.z1-1);if(Ho(R,I))continue;const A=new be(D(r,.05,.1),D(r,.12,.2),D(r,.025,.045));Ve(d,R,0,I,D(r,-.35,.35),r()*6.3,D(r,-.3,.3),D(r,.06,.11),A)}}for(const b of S1.trees.slice(1)){const[M,R]=b.point;fe(M,0,R,M,b.trunk+.54,R,.065,.04),de(M,b.trunk+b.crownHeight/2,R,b.crown/2,960,1,h,.076),W.push({x:M,z:R,r:.15})}for(const b of Yt.cypresses)j(b.at[0],b.at[1],b.height);for(const b of j0.planters){const M=(b.o[0]+b.o[1])/2;N(...re(St,b.s[0],M),...re(St,b.s[1],M),b.planting.height,.34);for(let R=b.s[0]+.2;R<b.s[1];R+=.37){const[I,A]=re(St,R,M);de(I,D(J,1.14,1.38),A,.245,126,0,h,.068,{col:()=>new be(.85,.15,.025),frac:.12,sc:u,size:.044})}}for(const b of go){const[M,R,I,A]=b;for(let G=0;G<3800*H;G++){const X=r(),_=r(),O=V=>(1-_)*(M[V]+(R[V]-M[V])*X)+_*(A[V]+(I[V]-A[V])*X);Ve(d,O(0),.098,O(1),D(r,-.38,.38),r()*6.28,0,D(r,.035,.076),ut(r,2))}}for(const b of[-1,1]){const[M,R]=re($e,-1.55,b*1.34);for(let G=0;G<24;G++)Ve(i,M,Ce+.08,R,-D(J,.14,.83),G*2.4,0,D(J,.65,1.42),ut(J,0));const[I,A]=re($e,gt-1.65,b*.83);x.obox(I,A,1,0,.013,.013,2.82,3.46),de(I,2.78,A,.36,325,1,h,.075);for(let G=0;G<6;G++){const X=G*2.39;for(let _=0;_<11;_++)Ve(h,I+Math.cos(X)*.22,2.73-_*.05,A+Math.sin(X)*.22,2.1,X+_,0,.135,ut(J,0))}}z(-122.57,81.95,7.1),we(-138.07,82.45,4.3,2.2,!0),we(-142.07,86.45,5.7,3.4,!1),we(-139.07,98.45,5.5,2.6,!1);for(const[b,M]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])q(b,M,2.6);N(-138.64,90.42,-134.84,98.71,1.44,.8);for(let b=0;b<32;b++){const M=b/32,R=-138.39+M*3.68,I=90.36+M*8.22;de(R,D(J,1.27,1.48),I,D(J,.21,.32),90,1,h,.085,{col:()=>new be(.71,.024,.04),frac:.085,sc:u,size:.057})}N(-134.96,98.59,-136.61,99.59,1.42,.66);for(let b=0;b<9;b++)de(-134.95-b*.2,1.37,98.66+b*.12,.235,80,1,h,.08,{col:()=>new be(.71,.024,.04),frac:.09,sc:u,size:.055});N(-135.95,83.3,-125,82.1,1.15,.65),N(-124.9,82.1,-118.3,83.5,1.14,.69),N(-118.2,86.22,-117.1,93.57,1.04,.85),N(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[b,M]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])q(b,M,2.38);we(-112.4,84.9,5.7,3.3,!1),z(-111.8,89.3,8.7),j(-115.2,86.8,5.4);const Q=[h.build("leaves"),l.build("hedge-leaves"),i.build("big-leaves"),c.build("bougainvillea"),u.build("flowers"),f.build("fan-palms"),v.build("feather-palms"),p.build("blades"),d.build("lawn-tufts"),y.build("fallen-petals"),w.build("dry-leaves"),S.build("herbs")];if(x.vertexCount){const b=new _e(x.build(),o.ironBlack);b.castShadow=!0,b.receiveShadow=!0,a.add(b)}for(const b of Q)b&&a.add(b);const ie=(b,M,R)=>{if(!b.length)return;const I=c0(b),A=new _e(I,M);A.castShadow=!0,A.receiveShadow=!0,A.name=R,a.add(A)};return ie(T,o.bark,"trunks"),ie(E,o.palmBark,"palm-trunks"),ie(ee,o.foliageCore,"hedge-cores"),ie(m,o.foliageCore,"foliage-cores"),ie(g,o.soilMound,"soil-mounds"),{group:a,obstacles:W,emitters:U}}function c0(o){const t=[],e=[],s=[],n=[];for(const r of o){const h=(r.index,r),l=t.length/3,i=h.getAttribute("position"),c=h.getAttribute("normal"),u=h.getAttribute("uv");for(let f=0;f<i.count;f++)t.push(i.getX(f),i.getY(f),i.getZ(f)),c?e.push(c.getX(f),c.getY(f),c.getZ(f)):e.push(0,1,0),u?s.push(u.getX(f),u.getY(f)):s.push(0,0);if(h.index)for(let f=0;f<h.index.count;f++)n.push(h.index.getX(f)+l);else for(let f=0;f<i.count;f++)n.push(l+f);r.dispose()}const a=new It;return a.setAttribute("position",new Be(t,3)),a.setAttribute("normal",new Be(e,3)),a.setAttribute("uv",new Be(s,2)),a.setIndex(t.length/3>65535?new an(n,1):new rn(n,1)),a.computeBoundingSphere(),a}let x0=[],R0=[];function K1(o,t,e,s,n=28){const a=new un(o.map(([r,h])=>new ot(r,h)),n);return a.translate(t,e,s),a}function e1(o,t,e=0){for(const s of Ct)if(t0(s,o,t).d<=s.hw+e)return!0;for(const s of rt)if(dt(s,o,t,e))return!0;return o>ze.x0-e&&o<ze.x1+e&&t>ze.z0-e&&t<ze.z1+e}function gr(){const o=[];for(const e of Ct)for(const s of La(e,e.front))o.push([ht(s)]);o.push([ht(At(We,-2.6,pt+.01,-De-.3,De+.3))]);for(const{side:e,bays:s}of m1)for(const n of s)o.push([ht(At(We,n-k0/2-.04,n+k0/2+.04,e*(De+.25),e*(De+vo+.12)))]);o.push([ht(At(We,Ye.a0,Ye.a1,-Ye.hw,Ye.hw))]),o.push([ht(At(We,at.a0-.01,at.a1+.3,-1.7-.32,at.hw+.32))]),o.push([ht(At(Ke,-1,it+1.05,-je-.3,je+.3))]),o.push([ht([[ze.x0,ze.z0],[ze.x1,ze.z0],[ze.x1,ze.z1],[ze.x0,ze.z1]])]);for(const e of go)o.push([ht(e)]);o.push([ht(h1)]),o.push([ht(At(V0,-.4,4.55,-.6,.6))]),o.push([ht(At($e,-1.2,gt+1.3,-1.65,1.65))]);const t=[];for(let e=0;e<20;e++)t.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return o.push([ht(t)]),o}function ht(o){const t=o.map(n=>[n[0],n[1]]),e=t[0],s=t[t.length-1];return(e[0]!==s[0]||e[1]!==s[1])&&t.push([e[0],e[1]]),t}function Z1(o,t,e){for(const s of o){if(!$t(t,e,s[0]))continue;let n=!1;for(let a=1;a<s.length;a++)$t(t,e,s[a])&&(n=!0);if(!n)return!0}return!1}function u0(o){return(t,e,s,n,a,r,h)=>{const l=(e+s)/2,i=(n+a)/2,c=o.p[0]+o.d[0]*l+o.n[0]*i,u=o.p[1]+o.d[1]*l+o.n[1]*i;t.obox(c,u,o.d[0],o.d[1],Math.abs(s-e),Math.abs(a-n),r,h)}}function wr(o,t,e,s,n,a){const r=(v,p)=>[t.p[0]+t.d[0]*v+t.n[0]*p,t.p[1]+t.d[1]*v+t.n[1]*p],h=r(e,.02),l=r(s,.02),i=r(s,a),c=r(e,a),u=n-a*.38;o.awning.quad([h[0],n,h[1]],[c[0],u,c[1]],[i[0],u,i[1]],[l[0],n,l[1]]),o.awning.quad([c[0],u,c[1]],[c[0],u-.2,c[1]],[i[0],u-.2,i[1]],[i[0],u,i[1]]);const f=u0(t);for(const v of[e+.05,s-.05])f(o.ironB,v-.01,v+.01,0,a,u-.02,u)}function xr(o,t,e,s,n){const a=u0(t),r=n/2;Bt(o,a,e,.85,s+.1,s+2.15),a(o.timberDark,e-r,e+r,0,.95,s-.12,s);for(const p of[e-r+.1,e,e+r-.1])a(o.timberDark,p-.05,p+.05,0,.85,s-.3,s-.12);a(o.timber,e-r,e+r,.88,.95,s+.95,s+1);for(let p=e-r+.04;p<=e+r-.03;p+=.12)a(o.ironB,p-.009,p+.009,.9,.92,s,s+.95);for(const p of[-1,1]){a(o.timber,e+p*r-.035,e+p*r+.035,0,.95,s+.95,s+1);for(let d=.08;d<.9;d+=.12)a(o.ironB,e+p*r-.009,e+p*r+.009,d-.009,d+.009,s,s+.95)}const h=(p,d)=>[t.p[0]+t.d[0]*p+t.n[0]*d,t.p[1]+t.d[1]*p+t.n[1]*d],l=s+2.55,i=h(e-r-.15,0),c=h(e+r+.15,0),u=h(e+r+.15,1.15),f=h(e-r-.15,1.15),v=Math.hypot(1.15,.42);o.roof.quadUV([f[0],l-.42,f[1]],[u[0],l-.42,u[1]],[c[0],l,c[1]],[i[0],l,i[1]],[0,0],[n+.3,0],[n+.3,v],[0,v]),o.soffit.quad([i[0],l-.05,i[1]],[c[0],l-.05,c[1]],[u[0],l-.46,u[1]],[f[0],l-.46,f[1]]),a(o.terra,e-r-.15,e+r+.15,1.08,1.15,l-.5,l-.42);for(const p of[-1,1])a(o.timberDark,e+p*(r+.05)-.05,e+p*(r+.05)+.05,0,1.05,l-.5,l-.42),a(o.timberDark,e+p*(r+.05)-.04,e+p*(r+.05)+.04,0,.08,l-1.1,l-.42)}function Fo(o,t,e,s){const n=s-.51,[a,r]=re(t,e,0);for(const h of[-.077,.077])for(const l of[-.077,.077])ke(o.ironB,t,e+h-.006,e+h+.006,l-.006,l+.006,n,n+.245);ke(o.pane,t,e-.074,e+.074,-.074,.074,n,n+.245),ke(o.ironB,t,e-.09,e+.09,-.09,.09,n-.012,n+.01),x0.push(K1([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],a,n+.245,r)),x0.push(K1([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],a,n-.07,r))}function Q1(o,t,e,s,n,a,r,h){const l=[t.d[0]*Math.cos(r)*h+t.n[0]*Math.sin(r),t.d[1]*Math.cos(r)*h+t.n[1]*Math.sin(r)],i=t.p[0]+t.d[0]*e+t.n[0]*.03,c=t.p[1]+t.d[1]*e+t.n[1]*.03,u=i+l[0]*(s/2),f=c+l[1]*(s/2),v=[l[0]*h,l[1]*h];o.timber.obox(u,f,v[0],v[1],s,.035,n,n+.06),o.timber.obox(u,f,v[0],v[1],s,.035,a-.06,a);for(const p of[-1,1])o.timber.obox(u+l[0]*p*(s/2-.025),f+l[1]*p*(s/2-.025),v[0],v[1],.05,.035,n,a);for(let p=n+.08;p<a-.08;p+=.055)o.timber.obox(u,f,v[0],v[1],s-.08,.026,p,p+.035)}function xt(o,t,e,s,n,a,r,h=o.timber){t(h,e,e+.05,r,r+.035,n,a),t(h,s-.05,s,r,r+.035,n,a),t(h,e,s,r,r+.035,n,n+.06),t(h,e,s,r,r+.035,a-.06,a);for(let i=n+.08;i<a-.08;i+=.055)t(h,e+.04,s-.04,r+.005,r+.035-.004,i,i+.035)}function t1(o,t,e,s,n,a,r){const h=s/2+.06,l=.016;for(let i=e-h+.05;i<=e+h-.04;i+=.105)t(o.ironG,i-l/2,i+l/2,r-l,r,n-.02,a+.02);for(const i of[n+.05,(n+a)/2,a-.05])t(o.ironG,e-h,e+h,r-l*1.4,r+.004,i-.012,i+.012),t(o.ironG,e-h-.01,e-h+.01,.01,r,i-.01,i+.01),t(o.ironG,e+h-.01,e+h+.01,.01,r,i-.01,i+.01);for(let i=n+.2;i<a-.1;i+=.3)t(o.ironG,e-h-.008,e-h+.008,.02,r,i-.008,i+.008),t(o.ironG,e+h-.008,e+h+.008,.02,r,i-.008,i+.008);t(o.painted,e-h-.08,e+h+.08,0,r+.07,a+.03,a+.1),t(o.painted,e-h-.04,e+h+.04,0,r+.04,a+.1,a+.15),t(o.terra,e-h-.05,e+h+.05,0,r+.05,n-.1,n-.03)}let fo=[];function An(o,t,e,s){o({obox:(a,r,h,l,i,c,u)=>fo.push([a,r,u,s])},t-.01,t+.01,0,.002,e,e+.01)}function Bt(o,t,e,s,n,a){const r=s/2;An(t,e,n-.11,r+.08);const h=.17;t(o.glass,e-r,e+r,-.02,.006,n,a),t(o.painted,e-r-.12,e-r,0,h,n-.02,a+.12),t(o.painted,e+r,e+r+.12,0,h,n-.02,a+.12),t(o.painted,e-r-.12,e+r+.12,0,h,a,a+.12),t(o.painted,e-r-.17,e+r+.17,0,h-.03,a+.12,a+.17),t(o.timberDark,e-.02,e+.02,0,.02,n,a),t(o.timberDark,e-r,e+r,0,.02,n+(a-n)*.62,n+(a-n)*.62+.04),t(o.terra,e-r-.14,e+r+.14,0,h+.07,n-.06,n),t(o.painted,e-r-.1,e+r+.1,0,h-.02,n-.11,n-.06)}function br(o,t,e,s,n){const a=s/2,r=2.12,h=n()<.7?o.timber:o.timberDark;t(h,e-a,e+a,-.04,0,0,r);const l=s>1.15?2:1,i=s/l;for(let c=0;c<l;c++){const u=e-a+c*i;for(let f=0;f<3;f++){const v=.18+f*.64;t(h,u+.09,u+i-.09,0,.022,v,v+.52)}t(o.ironB,u+i*(c===0?.85:.15)-.015,u+i*(c===0?.85:.15)+.015,0,.06,1,1.06)}t(o.timberDark,e-a-.09,e-a,-.04,.1,0,r+.09),t(o.timberDark,e+a,e+a+.09,-.04,.1,0,r+.09),t(o.timberDark,e-a-.09,e+a+.09,-.04,.1,r,r+.09),t(o.painted,e-a-.24,e-a-.09,0,.2,0,r+.24),t(o.painted,e+a+.09,e+a+.24,0,.2,0,r+.24),t(o.painted,e-a-.24,e+a+.24,0,.2,r+.09,r+.24),t(o.terra,e-a-.05,e+a+.05,0,.34,0,.11),t(o.ceramic,e+a+.32,e+a+.54,0,.015,1.55,1.72),t(o.coir,e-a+.08,e+a-.08,.36,.86,0,.018),t(o.timberDark,e-a+.06,e+a-.06,.34,.36,0,.02),t(o.painted,e-a-.4,e-a-.32,0,.025,1.18,1.28),t(o.painted,e-a-.385,e-a-.335,0,.012,1.28,2.2),n()<.55&&(t(o.ironG,e+a+.3,e+a+.58,0,.1,1,1.32),An(t,e+a+.44,1,.13),t(o.ironB,e+a+.34,e+a+.54,.1,.106,1.24,1.26))}function En(o,t,e,s){t(o.painted,e-.13,e+.13,0,.03,s-.08,s+.08);for(let n=-2;n<=2;n++)t(o.ironB,e-.1,e+.1,0,.035,s+n*.028-.006,s+n*.028+.006)}function o1(o,t,e,s){t(o.painted,e-.045,e+.045,.04,.13,.12,s-.15);for(let n=.6;n<s-.3;n+=1.2)t(o.ironB,e-.06,e+.06,0,.05,n,n+.03);t(o.painted,e-.05,e+.12,.04,.16,0,.14),t(o.painted,e-.11,e+.11,0,.2,s-.22,s-.12),t(o.painted,e+.16,e+.42,0,.09,.55,.88)}function yr(o,t,e){const s=u0(t),n=t.len;if(n<2.4)return;const a=Math.max(1,Math.floor((n-.6)/2.7)),r=n/a,h=pn.some(({facade:i})=>[t.p,t.q].every(([c,u])=>i.some(([f,v])=>Math.hypot(c-f,u-v)<.001))),l=t.H>4.5;for(let i=0;i<a;i++){const c=r*(i+.5),u=e(),f=u<.62&&e()<.55;!h&&u<.62?(Bt(o,s,c,.8,1,2),f?(xt(o,s,c-.41,c-.01,1.01,1.99,.03,o.shutterG),xt(o,s,c+.01,c+.41,1.01,1.99,.03,o.shutterG)):(xt(o,s,c-.98,c-.56,1.01,1.99,0,o.shutterG),xt(o,s,c+.56,c+.98,1.01,1.99,0,o.shutterG))):!h&&u<.8&&(Bt(o,s,c,.5,1.45,1.95),t1(o,s,c,.5,1.45,1.95,.1)),l&&e()<.85&&(Bt(o,s,c,.8,3.55,4.75),e()<.5?(xt(o,s,c-.98,c-.56,3.56,4.74,0,o.shutterG),xt(o,s,c+.56,c+.98,3.56,4.74,0,o.shutterG)):(xt(o,s,c-.41,c-.01,3.56,4.74,.03,o.timber),xt(o,s,c+.01,c+.41,3.56,4.74,.03,o.timber))),e()<.3&&En(o,s,c+.9,.3)}n>3&&e()<.6&&o1(o,s,n-.25,t.H)}function Sr(o,t,e,s,n){o.stucco.obox(t,e,1,0,.6,.48,s,s+n),o.painted.obox(t,e,1,0,.7,.58,s+n,s+n+.06);for(const a of[-1,1])o.painted.obox(t+a*.24,e,1,0,.1,.4,s+n+.06,s+n+.3);o.terra.obox(t,e,1,0,.8,.66,s+n+.3,s+n+.36),o.roof.obox(t,e,1,0,.74,.6,s+n+.36,s+n+.44)}function Mr(o,t,e,s){Bt(o,t,e,.85,s+.1,s+2.15),t(o.painted,e-.85,e+.85,0,.55,s-.1,s),t(o.ironB,e-.85,e+.85,.5,.54,s+.92,s+.96);for(let n=e-.82;n<=e+.83;n+=.11)t(o.ironB,n-.007,n+.007,.515,.53,s,s+.93);t(o.ironB,e-.86,e-.84,0,.54,s+.92,s+.96),t(o.ironB,e+.84,e+.86,0,.54,s+.92,s+.96)}function Rn(o,t,e,s,n,a){t(o.ironB,e-.015,e+.015,0,.26,s+.33,s+.36),t(o.ironB,e-.04,e+.04,0,.02,s+.2,s+.42),t(o.lantern,e-.07,e+.07,.17,.31,s,s+.28),t(o.ironB,e-.095,e+.095,.145,.335,s+.28,s+.33),t(o.ironB,e-.05,e+.05,.19,.29,s+.33,s+.38),t(o.ironB,e-.08,e+.08,.16,.32,s-.04,s);const r=a.p[0]+a.d[0]*e+a.n[0]*.24,h=a.p[1]+a.d[1]*e+a.n[1]*.24;n.push({x:r,y:s+.14,z:h,hanging:!1})}function kr(o,t,e,s){const n=u0(t),a=t.len;if(a<1.4)return;const r=Math.max(1,Math.floor((a-.6)/2.5)),h=a/r,l=t.H>4.5;for(let i=0;i<r;i++){const c=h*(i+.5),u=e();if(u<.42?(Bt(o,n,c,.95,.85,1.95),e()<.6&&(xt(o,n,c-.46,c-.01,.86,1.94,.008),xt(o,n,c+.01,c+.46,.86,1.94,.008)),t1(o,n,c,.95,.85,1.95,.26),e()<.5&&En(o,n,c+.85,.32)):u<.62?br(o,n,c,e()<.5?1:1.4,e):u<.78&&(Bt(o,n,c,.6,1.25,1.85),t1(o,n,c,.6,1.25,1.85,.12)),t.kind==="pool"&&u<.78&&e()<.6&&wr(o,t,c-Math.min(1,h*.42),c+Math.min(1,h*.42),2.45,1.15),l&&t.kind==="pool"&&e()<.5)xr(o,t,c,3.3,Math.min(1.9,h*.8));else if(l){const f=e();if(f<.55){Bt(o,n,c,.9,3.55,4.85);const v=J1(e)*1.3+.15,p=J1(e)*1.3+.15;Q1(o,t,c-.58,.46,3.55,4.85,Math.PI-v,1),Q1(o,t,c+.58,.46,3.55,4.85,p,1)}else f<.75?Mr(o,n,c,3.3):f<.85&&(Bt(o,n,c,.9,3.55,4.85),xt(o,n,c-.46,c-.01,3.56,4.84,.06),xt(o,n,c+.01,c+.46,3.56,4.84,.06))}i%3===1&&e()<.7&&Rn(o,n,Math.min(a-.3,c+h*.5),2.25,s,t)}a>3&&e()<.75&&o1(o,n,.25,t.H),a>7&&e()<.5&&o1(o,n,a-.25,t.H)}function J1(o){return o()}function zr(o,t){const e=u0(t);e(o.stucco,-.02,t.len+.02,-.22,0,t.H,t.H+.55),e(o.painted,-.04,t.len+.04,-.25,.04,t.H+.55,t.H+.62)}function so(o,t,e=1){const n=Math.max(.7,Math.min(2.2,e)),a=(.55+n)*.4,r=t.H-.06,h=(p,d)=>[t.p[0]+t.d[0]*p+t.n[0]*d,t.p[1]+t.d[1]*p+t.n[1]*d],l=h(-.05,.55),i=h(t.len+.05,.55),c=h(t.len+.05,-n),u=h(-.05,-n),f=Math.hypot(.55+n,a);o.roof.quadUV([l[0],r,l[1]],[i[0],r,i[1]],[c[0],r+a,c[1]],[u[0],r+a,u[1]],[0,0],[t.len+.1,0],[t.len+.1,f],[0,f]),o.soffit.quad([i[0],r-.05,i[1]],[l[0],r-.05,l[1]],[u[0],r+a-.05,u[1]],[c[0],r+a-.05,c[1]]),o.soffit.quad([l[0],r-.05,l[1]],[i[0],r-.05,i[1]],[c[0],r+a-.05,c[1]],[u[0],r+a-.05,u[1]]);const v=u0(t);for(let p=.18;p<t.len-.1;p+=.5)v(o.timberDark,p-.04,p+.04,0,.55-.12,r-.13,r-.05);v(o.timberDark,-.05,t.len+.05,.55-.08,.55-.02,r-.12,r-.02),v(o.eaveClay,-.05,t.len+.05,.55-.05,.55+.035,r-.025,r+.06);{const[p,d]=[t.p[0]+t.n[0]*.5800000000000001,t.p[1]+t.n[1]*.5800000000000001];for(let m=.1;m<0;m+=.21){const g=new Dt(.036,.04,.05,12,1,!1);g.rotateX(Math.PI/2),g.rotateY(Math.atan2(t.n[0],t.n[1])),g.translate(p+t.d[0]*m-t.n[0]*.028,r+.018,d+t.d[1]*m-t.n[1]*.028),R0.push(g)}}v(o.stucco,-.05,t.len+.05,-n-.14,-n+.02,t.H-.1,r+a),v(o.terra,-.06,t.len+.06,-n-.12,-n+.1,r+a-.02,r+a+.07),v(o.terra,-.06,t.len+.06,-n-.08,-n+.06,r+a+.07,r+a+.12);for(const p of[-.05,t.len+.05]){const d=h(p,.55),m=h(p,-n);o.stucco.quad([d[0],r-.05,d[1]],[m[0],r-.05,m[1]],[m[0],r+a-.03,m[1]],[d[0],r-.03,d[1]]),o.stucco.quad([d[0],r-.03,d[1]],[m[0],r+a-.03,m[1]],[m[0],r-.05,m[1]],[d[0],r-.05,d[1]])}}function d0(o,t,e,s,n,a,r,h){const l=new q0;l.moveTo(-e,s),l.lineTo(-a,s),l.lineTo(-a,r),l.absarc(0,r,a,Math.PI,0,!0),l.lineTo(a,s),l.lineTo(e,s),l.lineTo(e,n),l.lineTo(-e,n),l.lineTo(-e,s);const i=new G0(l,{depth:h,bevelEnabled:!1,curveSegments:28}),[c,u]=re(o,t,0),f=new Rt().makeBasis(new K(o.az,0,-o.ax),new K(0,1,0),new K(o.ax,0,o.az));return f.setPosition(c,0,u),i.applyMatrix4(f),i}function ke(o,t,e,s,n,a,r,h){const[l,i]=re(t,(e+s)/2,(n+a)/2);o.obox(l,i,t.ax,t.az,s-e,a-n,r,h)}function Pr(o){const t=new qe,e=new Nt;e.name="architecture";const s=new qe,n={stucco:new qe,painted:new qe,glass:new qe,timber:new qe,timberDark:new qe,ironG:new qe,ironB:new qe,terra:new qe,eaveClay:new qe,roof:new qe,lantern:new qe,ceramic:new qe,rubber:new qe,soffit:new qe,pane:new qe,awning:new qe,shutterG:new qe,coir:new qe,hose:new qe},a=[],r=[],h=[],l=[],i=tt(zt.origin,zt.along),c=[];x0=[],R0=[],fo=[];const u=gr();for(const z of Ms)u.push([ht(z)]);const f=_1.filter(z=>!z.passage||z.passage==="Calle Elena covered walkway").map(z=>[ht(z.ring),...z.holes.map(ht)]);let v=[];try{v=x1.difference(x1.union(f[0],...f.slice(1)),...u)}catch(z){console.warn("pilot: clipping failed",z),v=f.map(j=>j)}const p=(z,j)=>{for(const te of _1)if($t(z,j,te.ring)){const Z=n0(te.id)/4294967296;return te.floors>=2?5.75+Z*.5:te.floors===1?3.15+Z*.3:2.6}return 5.9};for(const z of v){const j=z[0];if(Math.abs(io(j))<1.5)continue;let te=0,Z=0;for(const ie of j)te+=ie[0],Z+=ie[1];te/=j.length,Z/=j.length;let q=p(te,Z);if(!$t(te,Z,j)){const ie=j[0],b=j[1];q=p((ie[0]+b[0])/2+.01,(ie[1]+b[1])/2+.01)}n.stucco.seed=n0(String(te.toFixed(1)))%997/997;const N=Oe(n0(te.toFixed(1)+"/"+Z.toFixed(1)))()<.62,Q=z.map((ie,b)=>{const M=ie.slice(0,-1),R=io(M);return(b===0?R>0:R<0)?M:M.slice().reverse()});for(const ie of Q)for(let b=0;b<ie.length;b++){const M=ie[b],R=ie[(b+1)%ie.length],I=R[0]-M[0],A=R[1]-M[1],G=Math.hypot(I,A);if(G<.05)continue;const X=[I/G,A/G],_=[X[1],-X[0]],[O,V]=Ue(st,(M[0]+R[0])/2,(M[1]+R[1])/2);(O>-2&&O<32&&Math.abs(V)<12?s:n.stucco).quad([R[0],-.02,R[1]],[M[0],-.02,M[1]],[M[0],q,M[1]],[R[0],q,R[1]],0,-.02);const $=(M[0]+R[0])/2+_[0]*.5,B=(M[1]+R[1])/2+_[1]*.5;if(ks($,B))continue;let ce="back";for(const P of Ct)t0(P,$,B).d<P.front+.6&&(ce="lane");$>ze.x0&&$<ze.x1&&B>ze.z0&&B<ze.z1&&(ce="pool");{const P=B>68?Ko:Xo,L=P[0]-$,ve=P[1]-B,pe=Math.hypot(L,ve);ce==="back"&&pe<30&&(L*_[0]+ve*_[1])/pe>.55&&G>2.5&&(ce="pool")}const ne=dt(rt[0],$,B,.6)||dt(rt[1],$,B,.8)||dt(rt[3],$,B,.8);ne&&(ce="back");const ae=va($,B)?Bo([...Object.values(n).map(P=>P.idx),x0,R0,r,fo]):void 0,Me={p:M,q:R,d:X,n:_,len:G,H:q,kind:ce};let xe=.2;{const P=(M[0]+R[0])/2,L=(M[1]+R[1])/2;for(;xe<8&&$t(P-_[0]*xe,L-_[1]*xe,j);)xe+=.2}if(ce==="back"&&!ne&&ie===Q[0]&&G>2.4){const P=(M[0]+R[0])/2+_[0]*1.6,L=(M[1]+R[1])/2+_[1]*1.6;let pe=P>A0.x0-12&&P<A0.x1+12&&L>A0.z0-12&&L<A0.z1+12&&!Z1(v,P,L);for(const Pe of rt)dt(Pe,P,L,.6)&&(pe=!1);pe&&yr(n,Me,Oe(n0("b"+M[0].toFixed(2)+","+M[1].toFixed(2))))}if(ce==="lane"||ce==="pool"){const P=Oe(n0(M[0].toFixed(2)+","+M[1].toFixed(2)));kr(n,Me,P,r),P()<.35&&G>2&&h.push({p:M,q:R,n:_,top:Math.min(q,3.2)})}b<0||ie!==Q[0]||(N||ce==="lane"||ce==="pool"?G>.8&&so(n,Me,xe/2-.05):G>.3&&zr(n,Me)),ae==null||ae()}if(N&&Math.abs(io(j))>28&&$t(te,Z,j)){const ie=Oe(n0("ch"+te.toFixed(1))),b=te+(ie()-.5)*1.5,M=Z+(ie()-.5)*1.5;$t(b,M,j)&&Sr(n,b,M,q-.1,1.7+ie()*.5)}try{n.painted.horizontal(Q[0],q,!0,void 0,Q.slice(1))}catch{}}const d=We,m=6.15,g=pt;n.painted.horizontal(At(d,0,g,-De-.26,De+.26),F0,!1),ke(n.stucco,d,0,g,-De-.3,De+.3,F0,m);const{risers:y,rampLength:w,rampAcross:S}=wt.level;ke(n.terra,d,y[2]+.04,g,-De,S[0],0,Te-.001),ke(n.terra,d,wt.level.rampLength,g,S[0],De,0,Te-.001),ke(n.terra,d,Ye.a0,Ye.a1,-Ye.hw,Ye.hw,0,Te-.001);const k=Te/y.length;for(let z=0;z<2;z++){const j=y[z];ke(n.painted,d,j,y[z+1],-De,S[0],0,(z+1)*k-.03),ke(n.terra,d,j+.04,y[z+1],-De,S[0],(z+1)*k-.03,(z+1)*k),ke(n.painted,d,j,j+.04,-De,S[0],(z+1)*k-.03,(z+1)*k+.004)}ke(n.painted,d,y[2],y[2]+.04,-De,S[0],0,Te+.004);{const z=S[0],j=De,te=re(d,0,z),Z=re(d,0,j),q=re(d,w,z),N=re(d,w,j);n.rubber.quad([te[0],.005,te[1]],[Z[0],.005,Z[1]],[N[0],Te,N[1]],[q[0],Te,q[1]]),n.painted.quad([te[0],0,te[1]],[q[0],0,q[1]],[q[0],Te,q[1]],[te[0],.005,te[1]])}const x=[];x.push(d0(d,-.3,De+.3,0,m,De-.05,1.72,.3)),x.push(d0(d,g-.3,De+.3,Te-.01,m,1.15,Te+1.42,.32));for(const[z,j]of[[g-.36,g-.3],[g+.02,g+.08]])for(const te of[-1,1])ke(n.painted,d,z,j,te*1.15,te*De,Te+1.37,Te+1.45);for(const z of[-1,1])ke(n.painted,d,g-.36,g+.08,z*1.15-.04,z*1.15+.04,Te+1.37,Te+1.45);for(const z of[-1,1])ke(n.painted,d,-.36,-.28,z*(De-.05),z*(De+.3),1.67,1.75);const T=Ye;ke(n.stucco,d,T.a0,T.a1+.3,-T.hw-.3,-T.hw,0,3.4),ke(n.stucco,d,T.a0,T.a1+.3,T.hw,T.hw+.3,0,3.4);const E=o0.opening/2+o0.pierWidth/2,ee=Te+o0.height,W=T.a1;for(const z of[-E,0,E]){const j=o0.pierWidth/2;ke(n.painted,d,W-.13,W+.13,z-j,z+j,Te,ee),ke(n.painted,d,W-.17,W+.17,z-j-.04,z+j+.04,ee-.12,ee)}ke(n.painted,d,W-.14,W+.14,-T.hw,T.hw,ee,ee+o0.headHeight);for(const z of[-1,1]){const j=z*E/2,te=(E-o0.pierWidth)/2;for(let Z=-4;Z<=4;Z++){const q=j+Z*(te-.02)/4;ke(n.ironG,d,W-.02,W+.02,q-.011,q+.011,Te+.04,ee-.08)}for(const Z of[.05,.95,1.84,2.05])ke(n.ironG,d,W-.034,W+.034,j-te,j+te,Te+Z,Te+Z+.045)}const U=at,H=Te+2.25;for(const z of[-1,1]){ke(n.stucco,d,U.a0,U.a1+.3,z*U.hw,z*(U.hw+.3),0,H),ke(n.painted,d,U.a0,U.a1+.3,z*(U.hw-.04),z*(U.hw+.34),H,H+.07),ke(n.painted,d,U.a0+.3,U.a1-.3,z*U.path,z*(U.path+.1),Te,Te+.16);const j=re(d,z>0?U.a0+.4:U.a1-.4,z*U.hw),te=re(d,z>0?U.a1-.4:U.a0+.4,z*U.hw);h.push({p:j,q:te,n:[-d.cx*z,-d.cz*z],top:H+.05});for(let Z=U.a0+.6;Z<U.a1-.4;Z+=.6){const[q,N]=re(d,Z,z*(U.path+U.hw)/2+z*.05);l.push({x:q,z:N,nx:d.cx*z,nz:d.cz*z,width:U.hw-U.path-.12,lane:"garden",s:Z})}}ke(n.terra,d,U.a0,U.a1+.3,-1.7,U.hw,0,Te-.001),ke(n.painted,d,U.a1,U.a1+.2,-1.7,U.hw,Te,H),h.push({p:re(d,T.a0+.2,T.hw),q:re(d,T.a1-.2,T.hw),n:[-d.cx,-d.cz],top:3.4}),h.push({p:re(d,T.a1-.2,-T.hw),q:re(d,T.a0+.2,-T.hw),n:[d.cx,d.cz],top:3.4});const fe=[],se=(z,j,te,Z)=>{const[q,N]=re(d,z,j);fe.push(new Uo(Z,14,10).translate(q,Te+te,N))};for(const{side:z,along:j,width:te,height:Z,bays:q}of m1){const N=(A,G,X,_,O,V,ue)=>ke(A,d,G,X,z*De-Math.max(z*_,z*O),z*De-Math.min(z*_,z*O),Te+V,Te+ue),Q=j-te/2,ie=j+te/2,b=6.55,M=k0/2,R=q[0]-M,I=q[1]+M;for(const[A,G]of[[0,R],[q[0]+M,Q-.1],[ie+.1,q[1]-M],[I,b-.44],[b+.44,g]])N(n.painted,A,G,-vo-.06,0,-Te,2.65);N(n.painted,R,I,-.025,.016,-.04,lo),N(n.painted,Q-.1,ie+.1,-.3,0,Z+.08,2.65),n.painted.horizontal(At(d,Q-.1,ie+.1,z*De,z*(De+.27)),Te+Z+.08,!1),N(n.terra,Q-.1,ie+.1,-.26,-.025,0,lo);for(const A of q){const G=A-M,X=A+M,_=vo,O=lo;N(n.terra,G,X,-_-.04,-.025,0,O);const V=new q0;V.moveTo(-M,2.1),V.quadraticCurveTo(0,2.32,M,2.1),V.lineTo(M,2.65),V.lineTo(-M,2.65),V.closePath();const ue=new G0(V,{depth:_+.05,bevelEnabled:!1,curveSegments:18}),[$,B]=re(d,A,z*De+Math.min(z,0)*(_+.05));ue.applyMatrix4(new Rt().makeBasis(new K(d.ax,0,d.az),new K(0,1,0),new K(d.cx,0,d.cz)).setPosition($,Te,B));const ce=new _e(ue,o.painted);ce.castShadow=ce.receiveShadow=!0,e.add(ce);const ne=(oe,ae,Me,xe,P,L,ve)=>N(oe,A+ae,A+Me,xe-_,P-_,O+L,O+ve);ne(n.timberDark,-M,M,-.07,-.015,0,2.14),ne(n.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const oe of[-1,1])ne(n.timberDark,oe*.438-.023,oe*.438+.023,-.016,.036,0,2.045),ne(n.timber,oe*.373-.036,oe*.373+.036,.007,.026,.02,1.98);for(const oe of[.02,.82,1.9])ne(n.timber,-.34,.34,.007,.026,oe,oe+.08);for(let oe=0;oe<6;oe++){const ae=-.33+oe*.11;ne(n.timberDark,ae,ae+.106,.008,.017,.1,1.9)}ne(n.glass,-.117,.117,.017,.02,1.23,1.49);for(const oe of[-.11,0,.11])ne(n.ironG,oe-.01,oe+.01,.021,.047,1.18,1.54),ne(n.ironG,-.18,.18,.04,.059,1.35+oe,1.37+oe);se(A-.32,z*(De+_-.05),O+.86,.034),N(n.painted,A-.37,A+.37,-.82,-.14,O,O+.004);for(let oe=0;oe<9;oe++){const ae=A-.32+.08*oe;N(n.ceramic,ae-.026,ae+.026,-.207,-.155,O+.004,O+.006)}for(const oe of[-1,1])for(let ae=0;ae<7;ae++){const Me=A+oe*.327,xe=-.28-ae*.08;N(n.ceramic,Me-.026,Me+.026,xe,xe+.05,O+.004,O+.006)}N(n.coir,A-.29,A+.29,-.81,-.22,O+.004,O+.019),N(n.painted,G,G+.022,-.46,-.38,1.16,1.25)}N(n.timberDark,Q-.1,ie+.1,-.25,-.19,0,Z+.08);for(const A of[Q,j]){const G=A+te/2;N(n.timberDark,A+.004,G-.004,-.19,-.16,.02,Z);for(const[X,_]of[[.12,.79],[.9,Z-.1]]){for(const[O,V]of[[0,.134],[.017,.126]]){const ue=A+.06+O,$=G-.06-O,B=X+O,ce=_-O;for(const ne of[ue,$-.017])N(n.timberDark,ne,ne+.017,-.16,-V,B,ce);for(const ne of[B,ce-.017])N(n.timberDark,ue+.017,$-.017,-.16,-V,ne,ne+.017)}N(n.timber,A+.1,G-.1,-.151,-.144,X+.04,_-.04)}}for(const A of[-.055,.055])se(j+A,z*(De+.132),.85,.03);N(n.painted,b-.44,b+.44,-.3,0,0,.97),N(n.painted,b-.44,b+.44,-.3,0,2.08,2.65),N(n.terra,b-.46,b+.46,-.25,.065,.96,1),N(n.timberDark,b-.44,b+.44,-.25,-.17,1,2.08),xt(n,N,b-.44,b,1,2.08,-.16),xt(n,N,b,b+.44,1,2.08,-.16),N(n.ceramic,Q-.245,Q-.115,0,.016,1.53,1.66),N(n.painted,5.58,5.9,0,.012,.17,.38);for(let A=0;A<5;A++)N(n.painted,5.62,5.86,.012,.025,.21+A*.03,.223+A*.03)}const de=new _e(c0(fe),o.brass);de.name="elena-brass-knobs",e.add(de);const he=wt.signs[0],[C,F]=re(d,Math.min(he.along,w-he.width/2-.05),De);c.push({x:C,z:F,y:Te+he.up,nx:-d.cx,nz:-d.cz,text:he.text.join(" "),w:he.width});const J=wt.hatch;ke(n.painted,d,J.along-J.width/2,J.along+J.width/2,De-.025,De,J.up-J.height/2,J.up+J.height/2);for(const z of[wt.lantern.along,6.95])Fo(n,d,z,F0);{const z=re(d,-.3,De+.3),j=re(d,-.3,-De-.3),te=j[0]-z[0],Z=j[1]-z[1],q=Math.hypot(te,Z),N=[te/q,Z/q];so(n,{p:z,d:N,n:[N[1],-N[0]],len:q,H:m})}{const z=Vt.gateway,j=z.opening[1],te=z.thickness/2,Z=new q0;Z.moveTo(-j-.16,0),Z.lineTo(-j,0),Z.lineTo(-j,z.archSpring),Z.absellipse(0,z.archSpring,j,z.archCrown-z.archSpring,Math.PI,0,!0,0),Z.lineTo(j,0),Z.lineTo(j+.16,0),Z.lineTo(j+.16,z.top-.13),Z.quadraticCurveTo(0,z.top+.13,-j-.16,z.top-.13);const q=new G0(Z,{depth:z.thickness,bevelEnabled:!1,curveSegments:24});q.rotateY(Math.atan2(et.ax,et.az));const[N,Q]=re(et,-te,0);q.translate(N,0,Q),x.push(q);const ie=new q0,b=z.top-.13;ie.moveTo(-.98,b-.02),ie.quadraticCurveTo(0,b+.27,.98,b-.02),ie.lineTo(.98,b+.065),ie.quadraticCurveTo(0,b+.355,-.98,b+.065);const M=new G0(ie,{depth:.42,bevelEnabled:!1,curveSegments:24}),[R,I]=re(et,-.21,0);M.rotateY(Math.atan2(et.ax,et.az)).translate(R,0,I),x.push(M);for(const[$,B,ce]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const ne=ce/2;ke(n.ironB,et,$-ne,$+ne,B-ne,B+ne,0,.004),ke(n.rubber,et,$-ne+.011,$+ne-.011,B-ne+.011,B+ne-.011,.004,.007),ke(n.ironB,et,$-.016,$+.016,B-.04,B+.04,.007,.009)}for(const $ of z.points){const B=Ue(et,$[0],$[1])[1],ce=Math.sign(B),ne=(pe,Pe,Xe,Qe,bt,lt,_t)=>ke(pe,et,Pe,Xe,Math.min(Qe*ce,bt*ce),Math.max(Qe*ce,bt*ce),lt,_t);ne(n.stucco,-te,te,j+.15,Math.abs(B),0,z.height),ne(n.painted,-te-.025,te+.025,j+.14,Math.abs(B),1.99,2.06);for(let pe=0;pe<=8;pe++){const Pe=-.9+.091*pe,Xe=pe===0||pe===8?.018:.009;ne(n.ironG,Pe-Xe,Pe+Xe,j-.044,j-.016,.045,1.99)}for(const pe of[.045,.26,1.01,1.78,1.96])ne(n.ironG,-.92,-.15,j-.05,j,pe,pe+.032);for(const pe of[.23,1.54])ne(n.ironB,-.22,-.1,j-.06,j+.04,pe,pe+.07);const oe=ce>0?1.36:1.15;ne(n.painted,.13,8.75,oe,oe+.18,0,ce>0?2.78:1.88),ne(n.painted,.13,8.75,oe-.025,oe+.205,1.87,1.94);const ae=ce>0?2.55:1.02,Me=ce>0?1.62:1.07;ne(n.timberDark,ae,ae+Me,oe-.03,oe,.62,2.02);for(let pe=0;pe<28;pe++)ne(n.timber,ae,ae+Me,oe-.045,oe-.03,.63+pe*.049,.67+pe*.049);ne(n.painted,ae-.065,ae+Me+.065,oe-.22,oe,.51,.6),ne(n.terra,ae-.08,ae+Me+.08,oe-.24,oe,.6,.635);for(let pe=0;pe<=12;pe++){const Pe=ae+Me*pe/12;ne(n.ironG,Pe-.011,Pe+.011,oe-.212,oe-.19,.63,2.07)}for(const pe of[.7,1.46,2.04]){ne(n.ironG,ae,ae+Me,oe-.22,oe-.18,pe,pe+.028);for(const Pe of[ae,ae+Me])ne(n.ironG,Pe-.012,Pe+.012,oe-.2,oe,pe,pe+.028)}for(const pe of[1.3,2.2,4.7,5.6,6.5,7.4])ne(n.painted,pe-.4,pe+.4,.79,oe,0,.31),ne(n.coir,pe-.36,pe+.36,.84,oe-.05,.31,.32);const[xe,P]=re(et,.16,ce*1.01),[L,ve]=re(et,.16,ce*2.38);h.push({p:[xe,P],q:[L,ve],n:[-et.ax,-et.az],top:2.42,base:1.65})}const A=No.walls.find($=>$.id==="elena-north-corner-patio-wall");for(let $=0;$<2;$++){const B=A.points[$],ce=A.points[$+1],ne=Math.hypot(ce[0]-B[0],ce[1]-B[1]),oe=[(ce[0]-B[0])/ne,(ce[1]-B[1])/ne],ae=[oe[1],-oe[0]],Me={p:B,d:oe,n:ae,H:A.height},xe=u0(Me);xe(n.stucco,$===1?.012:-.12,ne,-A.thickness,0,0,A.height),xe(n.painted,-.14,ne+.14,-A.thickness-.03,.04,A.height,A.height+.065);const P=(L,ve=0)=>[B[0]+L*oe[0]+ve*ae[0],B[1]+L*oe[1]+ve*ae[1]];if($)Rn(n,xe,O0.lamp.at,O0.lamp.y-.33,r,Me);else{const{centre:L,y:ve,tileW:pe,words:Pe,gap:Xe}=O0.sign,[Qe,bt]=P(L-.04);c.push({x:Qe,z:bt,y:ve,nx:ae[0],nz:ae[1],text:Pe.join(" "),w:Pe.join("").length*pe+2*Xe});const lt=A.doors[0],_t=Math.hypot(lt.at[0]-B[0],lt.at[1]-B[1]);for(let z0=0;z0<10;z0++){const P0=_t+lt.width*(z0/10-.5);xe(n.timberDark,P0,P0+lt.width/10-.003,0,.046,0,lt.height)}xe(n.ironB,_t-.07,_t-.035,.04,.1,1.07,1.14)}for(const L of O0.climbers.filter(ve=>ve.segment===$))h.push({p:P(L.from),q:P(L.to),n:ae,top:L.base+L.height-.17,base:L.base,stemAt:$===0?.36:void 0})}const G=zt.doorWidth/2;ke(n.painted,i,-2.5/2,zt.wallWidth/2,-.09,.09,0,zt.wallHeight+zt.rise);for(const $ of zt.steps){ke(n.painted,i,-$.width/2,$.width/2,$.front,$.back,0,$.top-.02);for(let B=0;B<6;B++){const ce=$.width*(B/6-.5);ke(n.terra,i,ce,ce+$.width/6-.004,$.front,$.back-.004,$.top-.02,$.top)}}for(let $=0;$<9;$++){const B=G*(2*$/9-1);ke(n.timberDark,i,B,B+2*G/9-.003,-.115,-.086,zt.rise,zt.rise+zt.doorHeight)}for(const $ of[-G-zt.frame.width,G])ke(n.painted,i,$,$+zt.frame.width,-.15,.1,0,2.36);ke(n.painted,i,-.55,.55,-.19,.14,2.35,2.425),ke(n.ironB,i,.21,.27,-.165,-.11,1.31,1.37);const X=No.walls.find($=>$.id==="cervantes-north-garden-wall-west"),[_,O]=X.points,V=tt(O,[_[0]-O[0],_[1]-O[1]]),ue=Math.hypot(_[0]-O[0],_[1]-O[1]);ke(n.painted,V,0,ue,-.11,.11,0,X.height+Ce),ke(n.painted,V,0,ue,-.14,.14,X.height+Ce,X.height+Ce+.065);for(const $ of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])h.push({p:re(V,$,-.13),q:re(V,$+2.12,-.13),n:[-V.cx,-V.cz],top:2.75,base:1.25});for(const $ of[-.535,-.175])ke(n.ironB,Ze,-1.015,-.665,$-.175,$+.175,0,.004),ke(t,Ze,-1.004,-.676,$-.164,$+.164,.004,.006);e0.forEach(($,B)=>{const ce=Ce*(B+1)/e0.length;ke(n.painted,Ze,$,e0[B+1]??ct,.02,.78,0,ce-.005),ke(t,Ze,$-.016,$+.095,.01,.78,ce-.043,ce+.004)})}hr(n,o,e,c,h);const le=Ke,me=6.05;ke(n.stucco,le,yt,it,-je-.3,-je,0,me),ke(n.stucco,le,yt,it,je,je+.3,0,me),ke(n.painted,le,yt,it,-je,je,Tt,Tt+.25),ke(n.stucco,le,yt,it,-je-.3,je+.3,me-.2,me),n.soffit.horizontal(At(le,yt,it,-je,je),Tt,!1),x.push(d0(le,yt-.3,je+.3,0,me,je-.1,Ce+1.48,.3)),x.push(d0(le,it-.3,je+.3,0,me,1.1,Ce+1.73,.3));{const[z,j]=re(le,3.4,0);Fo(n,le,3.4,Tt),a.push({x:z,y:Tt-.39,z:j}),r.push({x:z,y:Tt-.39,z:j,hanging:!0});const te=re(le,yt-.3,-je-.3),Z=re(le,yt-.3,je+.3),q=Z[0]-te[0],N=Z[1]-te[1],Q=Math.hypot(q,N),ie=[q/Q,N/Q];so(n,{p:te,d:ie,n:[ie[1],-ie[0]],len:Q,H:me});const b=re(le,1.68,je-.01);c.push({x:b[0],y:Ce+1.74,z:b[1],nx:-le.cx,nz:-le.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const M of[-1,1]){const R=(I,A,G,X,_,O,V)=>ke(I,le,A,G,M*je-Math.max(M*X,M*_),M*je-Math.min(M*X,M*_),Ce+O,Ce+V);R(n.painted,yt,7.1,0,.045,0,.14),R(n.timberDark,2.24,3.96,0,.084,0,2.3),R(n.painted,2.18,4.02,0,.26,0,.095),R(n.terra,2.23,3.97,.08,.24,.095,.11);for(const I of[2.33,3.11]){R(n.timber,I,I+.76,.084,.11,.11,2.22);for(const[A,G]of[[.2,.86],[.97,2.13]])R(n.timberDark,I+.08,I+.68,.11,.132,A,G),R(n.timber,I+.11,I+.65,.132,.145,A+.035,G-.035)}for(const I of[3.02,3.16])R(n.ironB,I,I+.034,.11,.19,.92,.98);R(n.timberDark,5.13,5.91,0,.035,1,2.08);for(let I=0;I<18;I++)R(n.timber,5.16,5.88,.035,.056,1.04+.055*I,1.08+.055*I);R(n.terra,5.08,5.96,0,.13,.96,1)}}{const z=Ct.find(I=>I.id==="miguel-inner"),j=z.pts[z.pts.length-2],te=z.pts[z.pts.length-1],Z=tt(j,[te[0]-j[0],te[1]-j[1]]),q=Math.hypot(te[0]-j[0],te[1]-j[1]);x.push(d0(Z,q-.6,2.6,0,3.6,.85,Ce+2,.35));for(const I of[-1,1]){const A=(_,O,V,ue,$,B,ce)=>ke(_,$e,O,V,I>0?ue:-$,I>0?$:-ue,Ce+B,Ce+ce);A(n.painted,-.36,gt-.94,1.27,1.55,0,3.4),A(n.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const _ of[1.14,1.85]){for(const[O,V]of[[.12,.84],[.95,2.15]])A(n.timber,_,_+.65,1.18,1.2,O,V);A(n.ironB,_+.53,_+.58,1.13,1.19,.89,.95)}A(n.painted,1.03,2.63,1.03,1.265,0,.08);const G=re($e,gt-1,I*.54),X=re($e,gt-1,I*1.7);h.push({p:G,q:X,n:[-$e.ax,-$e.az],top:3.28,base:2.48})}n.soffit.horizontal(At($e,-.35,gt,-1.27,1.27),Tt,!1),ke(n.painted,$e,-.35,gt,-1.4,1.4,Tt,Tt+.24);for(const I of[2.55,7.35])Fo(n,$e,I,Tt);for(const I of[-1,1]){const A=1.27*I,G=Math.min(A,A-I*.05),X=Math.max(A,A-I*.05);ke(n.timberDark,$e,6.35,7.26,G,X,Ce,Ce+2.14);for(let _=0;_<3;_++)ke(n.timber,$e,6.43,7.18,G-.02,X+.02,Ce+.16+_*.63,Ce+.71+_*.63)}x.push(d0($e,gt-1.18,1.55,0,4,1.05,Ce+1.68,.24));const N=re(Z,q-.6,2.6),Q=re(Z,q-.6,-2.6),ie=Q[0]-N[0],b=Q[1]-N[1],M=Math.hypot(ie,b),R=[ie/M,b/M];so(n,{p:N,d:R,n:[R[1],-R[0]],len:M,H:3.6})}const ye=(z,j)=>{const[te,Z]=Ue(Ze,z,j);return te>-.95&&te<4.3&&Z<0},Ae=(z,j)=>Z1(v,z,j),Ee=(z,j)=>dt(rt[1],z,j,.35)||dt(rt[2],z,j,.35)||dt(rt[3],z,j,.35)||dt(rt[0],z,j,.1);for(const z of Ct){let j=0;for(let te=0;te+1<z.pts.length;te++){const Z=z.pts[te],q=z.pts[te+1],N=Math.hypot(q[0]-Z[0],q[1]-Z[1]),Q=[(q[0]-Z[0])/N,(q[1]-Z[1])/N];for(const ie of[-1,1]){const b=[-Q[1]*ie,Q[0]*ie],M=.3;let R=null,I=null;const A=X=>{if(R===null)return;const _=R,O=X,V=Z[0]+Q[0]*((_+O)/2)+b[0]*(z.hw+.06),ue=Z[1]+Q[1]*((_+O)/2)+b[1]*(z.hw+.06),$=zn(V,ue);if(z.id==="cervantes"&&ie>0&&(te===2||te===1&&_>N-1.3)){R=null;return}if(z.id==="cervantes"&&te===2){const B=(ne,oe,ae)=>[Z[0]+Q[0]*ne+b[0]*oe,ae,Z[1]+Q[1]*ne+b[1]*oe],ce=[_,..._<ct&&O>ct?[ct]:[],O];for(let ne=1;ne<ce.length;ne++){const oe=ce[ne-1],ae=ce[ne],Me=.18+Ce*Math.min(1,oe/ct),xe=.18+Ce*Math.min(1,ae/ct),P=ie>0?.75:.87,L=1.62-P;n.painted.quad(B(oe,P,Me),B(oe,L,Me),B(ae,L,xe),B(ae,P,xe)),n.painted.quad(B(oe,P,0),B(oe,P,Me),B(ae,P,xe),B(ae,P,0)),n.painted.quad(B(ae,L,0),B(ae,L,xe),B(oe,L,Me),B(oe,L,0))}R=null;return}n.painted.obox(V,ue,Q[0],Q[1],O-_,.12,0,$+.2),R=null},G=X=>{if(I===null)return;const _=I,O=X;if(O-_>.5){const V=z.front+.13,ue=Z[0]+Q[0]*((_+O)/2)+b[0]*V,$=Z[1]+Q[1]*((_+O)/2)+b[1]*V,B=z.id==="cervantes"&&$o(ue,$)?Bo([n.stucco.idx,n.painted.idx]):void 0,ce=1.85;n.stucco.obox(ue,$,Q[0],Q[1],O-_,.26,-.02,ce),n.painted.obox(ue,$,Q[0],Q[1],O-_+.02,.32,ce,ce+.06),n.painted.obox(ue,$,Q[0],Q[1],O-_,.2,ce+.06,ce+.12),B==null||B();const ne=[Z[0]+Q[0]*_+b[0]*z.front,Z[1]+Q[1]*_+b[1]*z.front],oe=[Z[0]+Q[0]*O+b[0]*z.front,Z[1]+Q[1]*O+b[1]*z.front];h.push({p:ne,q:oe,n:[-b[0],-b[1]],top:ce+.1})}I=null};for(let X=0;X<N;X+=M){const _=X+M/2,O=Z[0]+Q[0]*_+b[0]*(z.hw+.06),V=Z[1]+Q[1]*_+b[1]*(z.hw+.06);let ue=!Ae(O,V)&&!Ee(O,V);for(const Qe of Ct)Qe!==z&&t0(Qe,O,V).d<Qe.hw+.1&&(ue=!1);for(const Qe of rt)dt(Qe,O,V,.05)&&(ue=!1);O>ze.x0&&O<ze.x1&&V>ze.z0&&V<ze.z1&&(ue=!1);const $=z.id==="pool-link"||z.id==="elena-north"&&_<yn+8.8,B=z.id==="cervantes"&&ie>0&&Math.abs(Ue(i,O,V)[0])<.72,ce=z===Mn||z===p1&&(te>0||_>29.6||_<(ie>0?18.6:10)),ne=z.id==="cervantes"&&ie<0&&ye(O,V);(B||$||ce||ne)&&(ue=!1);const oe=z.id==="cervantes"&&$o(O,V);ue&&!oe&&R===null&&(R=X),(!ue||oe)&&A(X);const ae=Z[0]+Q[0]*_+b[0]*(z.front+.15),Me=Z[1]+Q[1]*_+b[1]*(z.front+.15);let xe=!Ae(ae,Me)&&!Ee(ae,Me)&&!e1(ae,Me,.3);for(const Qe of Ct)Qe!==z&&t0(Qe,ae,Me).d<Qe.front+.05&&(xe=!1);Math.hypot(ae+145.08,Me-52.69)<3.3&&(xe=!1),(ce||ne||$||z.id==="elena-north"&&ie>0&&_>33||z.id==="cervantes"&&ie>0&&j+_>12.5)&&(xe=!1),xe&&I===null&&(I=X),xe||G(X);const P=(z.hw+.15+z.front)/2,L=Z[0]+Q[0]*_+b[0]*P,ve=Z[1]+Q[1]*_+b[1]*P,[pe,Pe]=Ue(Ze,L,ve);!(pe>-.8&&pe<4.2&&Pe<-.7&&Pe>-3)&&ue&&!Ae(L,ve)&&!e1(L,ve,.1)&&Math.round(_/M)%2===0&&l.push({x:L,z:ve,nx:b[0],nz:b[1],width:z.front-z.hw-.2,lane:z.id,s:j+_})}A(N),G(N)}j+=N}}n.painted.obox((ze.x0+ze.x1)/2,ze.z1+.1,1,0,ze.x1-ze.x0,.2,0,.5);const we=(z,j,te=!0,Z="")=>{if(!z.vertexCount)return;const q=new _e(z.build(),j);q.castShadow=te,q.receiveShadow=!0,q.name=Z,e.add(q)};we(s,Cn(),!0,"eva-whitewash"),we(n.stucco,o.stucco,!0,"stucco"),we(n.painted,o.painted,!0,"painted"),we(n.glass,o.glass,!1,"glass"),we(n.timber,o.timber,!0,"timber"),we(n.timberDark,o.timberDark,!0,"timberDark"),we(n.ironG,o.ironGreen,!0,"ironG"),we(n.ironB,o.ironBlack,!0,"ironB"),we(n.terra,o.terracotta,!0,"terra"),we(n.eaveClay,o.pot,!0,"eave-course"),we(n.roof,o.roof,!0,"roof"),we(n.soffit,o.painted,!1,"soffit"),we(n.lantern,o.lanternPane,!1,"lantern"),we(n.pane,o.lanternPane,!1,"lantern-panes");{const z=new Uo(.032,12,8);for(const j of a){const te=new _e(z,o.bulb);te.position.set(j.x,j.y,j.z),te.scale.set(1,1.35,1),e.add(te)}}if(x0.length){const z=new _e(c0(x0),o.ironBlack);z.castShadow=!0,z.receiveShadow=!0,z.name="lantern-iron",e.add(z)}if(R0.length){const z=new _e(c0(R0),o.terracotta);z.castShadow=!0,z.receiveShadow=!0,z.name="tile-mouths",e.add(z)}we(t,o.junctionStone,!0,"elena-inserts"),we(n.ceramic,o.ceramicBlue,!1,"ceramic"),we(n.awning,o.awning,!0,"awnings"),we(n.shutterG,o.timberGreen,!0,"shutters-green"),we(n.coir,o.coir,!1,"doormats"),we(n.hose,o.hose,!0,"hose"),we(n.rubber,o.rubber,!1,"rubber");for(const[z,j]of x.entries()){const te=new _e(j,z<2?o.painted:o.stucco);te.castShadow=!0,te.receiveShadow=!0,e.add(te)}{const[z,j]=re(We,pt/2,0),[te,Z]=re(Ke,it/2,0),q=Q=>Math.min(Math.hypot(Q[0]-z,Q[1]-j),Math.hypot(Q[0]-te,Q[1]-Z)),N=fo.slice().sort((Q,ie)=>q(Q)-q(ie)).slice(0,24);Se.uStains.value.forEach((Q,ie)=>N[ie]?Q.set(N[ie][0],N[ie][1],N[ie][2],N[ie][3]):Q.set(0,0,0,0))}return{group:e,masses:v,lanterns:r,climbers:h,beds:l,signs:c,bulbs:a}}function Tr(){return{stucco:j1(),stuccoWarm:j1(new be(1,.97,.92),"stuccoWarm"),painted:ja(),glass:$a(),timber:Q0(new be(.3,.15,.07),"timber"),timberDark:Q0(new be(.16,.085,.045),"timberDark"),timberBench:Q0(new be(.11,.07,.045),"timberBench"),ironGreen:Zo(new be(.035,.085,.055),"ironGreen"),ironBlack:Zo(new be(.018,.018,.02),"ironBlack"),terracotta:Wa(),rubber:Ua(),roof:Va(),leaves:Eo("leaves",.72),bracts:Eo("bracts",.6),fronds:Eo("fronds",.5),bark:N1(),palmBark:N1(new be(.24,.19,.13),"palmbark"),pot:Oa(),ceramicBlue:mo(null,new be(.55,.62,.78),"ceramicBlue"),ceramicWhite:mo(null,new be(.8,.8,.76),"ceramicWhite"),coping:Ha(),steel:Ka(),water:Za(),poolTile:Qa(),awning:Ba(),lantern:W1(7),lanternPane:Ja(),bulb:W1(55),foliageCore:Xa(),brass:Ya(),lawnLime:Le({key:"elena-rim",surface:`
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
}`}),cushion:h0(new be(.72,.68,.6),"cushion"),lounger:h0(new be(.75,.74,.72),"loungerframe"),lifeRing:h0(new be(.75,.12,.06),"lifering"),lifeRingWhite:h0(new be(.8,.8,.78),"liferingw"),soil:h0(new be(.12,.08,.05),"soil"),timberGreen:Q0(new be(.035,.11,.06),"timberGreen"),coir:er(),hose:h0(new be(.03,.22,.06),"hose"),soilMound:tr()}}function en(o,t,e,s){const n=new qe,a=new qe,r=new qe;r.horizontal(t,Ga);const h=t.map(([i,c],u)=>{const[f,v]=t[(u+t.length-1)%t.length],[p,d]=t[(u+1)%t.length],m=Math.hypot(d-v,p-f);return(g,y)=>[i+(d-v)*g/m,y,c-(p-f)*g/m]});let l=0;for(let i=0;i<t.length;i++){const c=(i+1)%t.length,u=h[i],f=h[c],v=l+Math.hypot(t[i][0]-t[c][0],t[i][1]-t[c][1]);a.quadUV(u(0,-.4),f(0,-.4),f(0,0),u(0,0),[l,-.4],[v,-.4],[v,0],[l,0]);const p=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let d=1;d<p.length;d++){const m=p[d-1],g=p[d];n.quadUV(u(...m),f(...m),f(...g),u(...g),[l,0],[v,0],[v,.03],[l,.03])}l=v}for(const[i,c,u]of[[a,e.poolTile,"mosaic"],[n,e.coping,"coping"],[r,e.water,"water"]]){const f=new _e(i.build(),c);f.name=s+"-"+u,f.receiveShadow=!0,f.castShadow=u==="coping",o.add(f)}}function Dr(o){const t=new Nt;t.name="pool-gardens";const e=[];en(t,d1,o,"north"),en(t,f1,o,"middle");const s=[],n=(g,y=.022)=>{const w=new ss(g.map(S=>new K(...S)));s.push(new as(w,g.length*7,y,10,!1))},a=(g,y)=>{s.push(new Dt(.055,.07,.028,16).translate(g,.014,y))};function r(g,y,w){const[S,k]=w,x=y[0]-g[0],T=y[1]-g[1],E=Math.hypot(x,T);for(const ee of[-1,1]){const[W,U]=ee<0?g:y,H=S+x*ee/2,fe=k+T*ee/2;a(W,U),n([[W,0,U],[W,.59,U],[(W+H)/2,.79,(U+fe)/2],[H,.56,fe],[H,-.96,fe]]),e.push({x:W,z:U,r:.09})}for(const ee of[-.12,-.44,-.76])s.push(new I0(E,.028,.1).rotateY(-Math.atan2(T,x)).translate(S,ee,k))}r([-178.11,23.3],[-177.61,23.28],[-177.88,22.37]),r([-172.45,17.46],[-172,17.43],[-172.72,16.35]),r([-134.86,92.71],[-134.94,92.21],[-134.17,92.55]);for(const[g,y,w,S]of[[-179.26,17.59,.44,.898],[-125.17,87.38,.25,.968]])for(const k of[-.35,.35]){const x=(E,ee)=>[g+E*w-k*S,ee,y+E*S+k*w],T=x(-.35,0);a(T[0],T[2]),n([T,x(-.35,.68),x(-.21,.86),x(.12,.8),x(.95,.39),x(1.11,.21),x(1.11,-.74)]),e.push({x:T[0],z:T[2],r:.08})}for(const g of[90.21,90.59])a(-121.7,g),n([[-121.7,0,g],[-121.7,1.8,g],[-121.7-.03,1.99,g],[-121.7-.19,2.13,g],[-121.7-.33,2.13,g],[-121.7-.36,2.09,g]],.024),s.push(new Dt(.031,.068,.046,20).translate(-121.7-.36,2.07,g)),s.push(new Dt(.027,.03,.07,16).rotateZ(Math.PI/2).translate(-121.7-.041,1.04,g)),e.push({x:-121.7,z:g,r:.07});const h=new qe;h.box(-136.69,0,92.81,-136.31,.006,93.19);const l=new Dt(.14,.14,.008,48).translate(-135.1,.004,93.7),i=new _e(c0([h.build(),l]),o.coping);i.receiveShadow=!0,t.add(i);const c=new Dt(.15,.15,.006,48).translate(-136.5,.009,93),u=new Dt(.012,.012,.003,12).translate(-135.02,.009,93.7),f=new _e(c0([c,u]),o.ironBlack);f.receiveShadow=!0,t.add(f);for(const g of[.054,.079,.104,.129])s.push(new B0(g,.004,6,48).rotateX(Math.PI/2).translate(-136.5,.013,93));for(let g=0;g<4;g++)s.push(new I0(.27,.005,.008).rotateY(g*Math.PI/4).translate(-136.5,.014,93));s.push(new Dt(.042,.042,.01,24).translate(-136.5,.015,93));const v=[],p=[];for(const[g,y]of[[-181.36,16],[-170.94,16.86],[-178.35,24.68],[-121.37,89.15],[-135.77,95.35]]){const w=Math.atan2((y>80?-128.57:-176.66)-g,(y>80?91.95:20.09)-y);a(g,y),s.push(new Dt(.025,.031,1.23,12).translate(g,.615,y));const S=k=>k.translate(0,0,.104).rotateY(w).translate(g,.92,y);s.push(new I0(.042,.04,.21).rotateY(w).translate(g+.08*Math.sin(w),1.135,y+.08*Math.cos(w))),v.push(S(new B0(.287,.064,14,56)));for(let k=0;k<4;k++)p.push(S(new B0(.287,.066,14,6,.32).rotateZ(k*Math.PI/2-.16))),p.push(S(new B0(.351,.006,6,16,Math.PI/2).rotateZ(k*Math.PI/2)));e.push({x:g,z:y,r:.13})}for(const[g,y]of[[s,o.steel],[v,o.lifeRing],[p,o.lifeRingWhite]]){const w=new _e(c0(g),y);w.castShadow=w.receiveShadow=!0,t.add(w)}const d=new qe,m=new qe;d.box(-.55,0,-.45,.55,.51,.45),d.box(-.575,.51,-.475,.575,.57,.475);for(const g of[-1,1]){const y=g*.265;m.box(y-.235,.048,.45,y+.235,.477,.454);for(let w=0;w<10;w++)d.box(y-.228,.062+.04*w,.454,y+.228,.09+.04*w,.472);m.box(y-.02,.38,.471,y+.02,.42,.485)}for(const[g,y]of[[d,o.painted],[m,o.ironBlack]]){const w=new _e(g.build(),y);w.position.set(-171.28,0,19.6),w.rotation.y=40.1*Math.PI/180,w.castShadow=w.receiveShadow=!0,t.add(w)}return e.push({x:-171.28,z:19.6,r:.72}),{group:t,obstacles:e}}function Cr(o,t){const s=Math.max(96,Math.round(512/t*.22)),n=document.createElement("canvas");n.width=512,n.height=s;const a=n.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,s);const r=Math.max(1,Math.round(t/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let l=1;l<r;l++)a.beginPath(),a.moveTo(l/r*512,0),a.lineTo(l/r*512,s),a.stroke();if(a.strokeStyle="#1d3f8f",a.lineWidth=s*.06,a.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(o,512/2,s*.54,512*.86),o==="CALLE ELENA 18 36"){a.clearRect(0,0,512,s);let l=0;for(const i of o.split(" ")){const c=i.length*34;a.fillStyle="#14181e",a.fillRect(l,15,c,66),a.fillStyle="#faf9ed",a.font="bold 44px Georgia, serif",a.fillText(i,l+c/2,50,c-6),l+=c+12}}if(o==="CALLE DE ELENA"||o==="CALLE MIGUEL 1 19"){const l=o.includes("MIGUEL"),i=512/o.length;a.clearRect(0,0,512,s),a.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...o].forEach((c,u)=>{c!==" "&&(a.fillStyle=l?"#181923":"#fffced",a.fillRect(u*i+1,0,i-2,s),a.fillStyle=l?"#fffced":"#171827",a.fillText(c,(u+.5)*i,s*.54,i-5))})}const h=new c1(n);return h.colorSpace=cn,h.anisotropy=4,h}function ao(o,t=18){return new un(o.map(([e,s])=>new ot(e,s)),t)}function Ar(o,t){const e=new Nt;e.name="props";const s=[],n=[];for(const c of t.signs){const u=c.text.length<=3?.18:.22,f=new fn(c.w,u),v=mo(Cr(c.text,c.w),new be(.8,.8,.76),"sign-"+c.text.replace(/\s/g,"")),p=new _e(f,v);p.position.set(c.x+c.nx*.012,c.y,c.z+c.nz*.012),p.lookAt(c.x+c.nx,c.y,c.z+c.nz),e.add(p)}const a=ao([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),r=ao([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),h=ao([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),l=ao([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),i=(c,u,f,v,p="none",d=!1)=>{const m=new _e(d?h:v?a:r,d?o.ceramicBlue:o.pot);m.position.set(c,u+.03,f);const g=new _e(l,o.pot);g.position.set(c,u,f),g.scale.setScalar(v?1:.7),g.receiveShadow=!0,e.add(g),m.rotation.y=c*3.1,m.castShadow=!0,m.receiveShadow=!0,e.add(m);const y=v?.5:d?.55:.31;s.push({x:c,y:u+y+(v?.45:.26),z:f,r:v?.48:.28,n:v?520:180,flower:p}),n.push({x:c,z:f,r:v?.38:.25})};for(const c of[-1,1]){const[u,f]=re(We,8.25,c);i(u,Te,f,!0)}for(const[c,u]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[f,v]=re(We,c,u);i(f,Te,v,!1);for(let p=0;p<3;p++){const[d,m]=re(We,c+.24*p,u);s.push({x:d,y:Te+.81+p*.23+(u>0?.12:0),z:m,r:.34+.03*p,n:235})}}for(const[c,u,f]of[[1.78,-je+.35,!0],[1.68,je-.35,!0],[5.6,-je+.3,!1]]){const[v,p]=re(Ke,c,u);i(v,Ce,p,f,"none",!f)}for(const c of[-1,1]){const[u,f]=re($e,gt-1.72,c*.86);i(u,Ce,f,!1,"red")}for(const[c,u]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])i(c,0,u,!1,"red");{const c=new qe,[u,f]=re(Ke,5.75,je-.28),v=Ke.ax,p=Ke.az;for(let m=-2;m<=2;m++)c.obox(u+Ke.cx*m*.082,f+Ke.cz*m*.082,v,p,1.5,.074,.42,.46);for(const m of[.55,.67,.79])c.obox(u+Ke.cx*.17,f+Ke.cz*.17,v,p,1.5,.045,m,m+.105);for(const m of[-.65,.65])c.obox(u+v*m,f+p*m,v,p,.06,.4,0,.42),c.obox(u+v*m+Ke.cx*.17,f+p*m+Ke.cz*.17,v,p,.05,.05,.42,.9);const d=new _e(c.build().translate(0,Ce,0),o.timberBench);d.castShadow=!0,d.receiveShadow=!0,e.add(d),n.push({x:u+v*.5,z:f+p*.5,r:.35},{x:u-v*.5,z:f-p*.5,r:.35})}return{group:e,balls:s,obstacles:n}}const Er=`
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
}`,Rr=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function qr(o){const t=new Nt;t.name="motes";const e=[];for(const n of o){const a=new Float32Array(n.n*3),r=new Float32Array(n.n*4);for(let p=0;p<n.n;p++)r[p*4]=Math.random(),r[p*4+1]=Math.random(),r[p*4+2]=Math.random(),r[p*4+3]=Math.random();const h=new It;h.setAttribute("position",new y1(a,3)),h.setAttribute("aSeed",new y1(r,4));const l=n.a1-n.a0,i=n.c1-n.c0,c=new r1({vertexShader:Er,fragmentShader:Rr,uniforms:{uTime:Se.uTime,uSunColor:Se.uSunColor,tShadow:{value:null},uShadowMat:{value:new Rt},uBoxMin:{value:new K(0,n.y0,0)},uBoxSize:{value:new K(l,n.y1-n.y0,i)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:rs,depthWrite:!1,transparent:!0}),u=new is(h,c);u.frustumCulled=!1;const[f,v]=re(n.f,n.a0,n.c0);u.matrixAutoUpdate=!1,u.matrix.makeBasis(new K(n.f.ax,0,n.f.az),new K(0,1,0),new K(n.f.cx,0,n.f.cz)),u.matrix.setPosition(f,0,v),u.renderOrder=20,t.add(u),e.push(c)}return{group:t,bind:(n,a)=>{const r=n.shadow.map;for(const h of e)h.uniforms.tShadow.value=r?r.texture:null,h.uniforms.uShadowMat.value.copy(n.shadow.matrix),h.uniforms.uPx.value=a,h.uniforms.uBias.value=Math.abs(n.shadow.bias)*1.5+3e-4,h.visible=!!r}}}async function Gr(o,t,e){const s=new Nt;s.name="world";const n=Tr(),a=()=>new Promise(C=>setTimeout(C,0));t(.05,"Laying the terracotta");const r=Na(ur([V1])),h=new _e(new fn(170,170).rotateX(-Math.PI/2),r);h.position.set(-160,0,50),h.receiveShadow=!0,h.name="ground",s.add(h);{const C=new It,F=[[1,pt,-De,.12],[wt.level.rampLength,pt,.12,De],[pt,Ye.a1,-Ye.hw,Ye.hw],[at.a0,at.a1+.3,-1.7,at.hw]],J=[],le=[];for(const[Ae,Ee,we,z]of F){const j=J.length/3;for(const[te,Z]of[[Ae,we],[Ee,we],[Ee,z],[Ae,z]]){const[q,N]=re(We,te,Z);J.push(q,Te,N)}le.push(j,j+2,j+1,j,j+3,j+2)}if(C.setAttribute("position",new Be(J,3)),C.setAttribute("normal",new Be(J.map((Ae,Ee)=>Ee%3===1?1:0),3)),C.setAttribute("uv",new Be(new Array(J.length/3*2).fill(0),2)),C.setIndex(le),C.computeVertexNormals(),C.getAttribute("normal").getY(0)<0){for(let Ae=0;Ae<le.length;Ae+=3)[le[Ae+1],le[Ae+2]]=[le[Ae+2],le[Ae+1]];C.setIndex(le),C.computeVertexNormals()}const ye=new _e(C,r);ye.receiveShadow=!0,s.add(ye)}await a();const l=new qe,i=(C,F,J,le,me,ye,Ae=ye)=>{const Ee=(we,z,j)=>{const[te,Z]=re(C,we,z);return[te,j,Z]};l.quad(Ee(F,le,ye),Ee(F,me,ye),Ee(J,me,Ae),Ee(J,le,Ae))},c=-1.075;i(Ze,0,ct,c,.02,0,Ce);const[u,f]=re(Ze,0,c),[v,p]=re(Ze,ct,c),d=[-Ze.cx,0,-Ze.cz];l.tri(l.vertex([u,0,f],d,0,0),l.vertex([v,Ce,p],d,ct,Ce),l.vertex([v,0,p],d,ct,0)),e0.forEach((C,F)=>i(Ze,C,e0[F+1]??ct,.02,.77,Ce*(F+1)/e0.length)),s.add(sr(n,r)),s.add(Ma(n,e.foliageDensity)),i(Ze,ct,gn,-1.12,1.12,Ce);const m=(C,F=!1)=>{const J=Ae=>Ue(Ze,...re(Ke,Ae,C))[1],le=F?it:(-1.12-J(0))/(J(1)-J(0)),[me,ye]=re(Ke,le,C);return[me,Ce+(F?.001:0),ye]};l.quad(m(-je),m(je),m(je,!0),m(-je,!0)),i(Ft,0,Ie.end,-.64,Ie.across[0],0,.5),Ie.risers.forEach((C,F)=>i(Ft,C,Ie.risers[F+1]??Ie.end,Ie.across[0],Ie.across[1],.5*(F+1)/Ie.risers.length));const g=Ct.find(C=>C.id==="miguel-inner");for(let C=1;C<g.pts.length;C++){const[F,J]=g.pts[C-1],[le,me]=g.pts[C],ye=tt([F,J],[le-F,me-J]);i(ye,-.07,Math.hypot(le-F,me-J)+.07,-1.15,1.15,Ce+5e-4*C)}const y=(C,F)=>{const[J,le]=re($e,-.35,C);if(F)return[J,Ce+.002,le];const ye=(-1.5-Ue(st,J,le)[1])/($e.ax*st.cx+$e.az*st.cz);return[J+$e.ax*ye,Ce,le+$e.az*ye]};l.quad(y(-1.27,!0),y(1.27,!0),y(1.27,!1),y(-1.27,!1)),Sn.draw(l);const w=new _e(l.build(),r);w.receiveShadow=!0,w.name="cervantes-upper-lane",s.add(w),t(.2,"Raising the walls");const S=Pr(n);S.signs.push(...Ps),s.add(S.group),s.add(lr(n,e.foliageDensity)),await a(),t(.45,"Filling the pools");const k=Dr(n);s.add(k.group);const x=Ar(n,S);s.add(x.group),await a();const T=[...k.obstacles,...x.obstacles],E=(C,F)=>{const[J,le]=Ue(We,C,F);if(J>=Ye.a1-.34&&J<=at.a1&&Math.abs(le)<at.hw)return!1;const me=J>pt-.55?1.15:De;let ye=J>=-1.38&&J<Ye.a1-.34&&Math.abs(le)<me-.22;if(Yo(J,le,.22)&&(ye=!0),J>=0&&J<Ye.a1&&Math.abs(le)<De&&!ye)return!1;for(const ie of Ct){const b=t0(ie,C,F);b.d<=ie.hw-.05&&b.s>=ie.walk[0]&&b.s<=ie.walk[1]&&(ye=!0)}if(!ye)for(const ie of rt)dt(ie,C,F,-.22)&&(ye=!0);!ye&&C>ze.x0+.25&&C<ze.x1&&F>ze.z0+.25&&F<ze.z1-.25&&(ye=!0),!ye&&C>-137.65&&C<-119.7&&F>85.8&&F<99.3&&(ye=Ho(C,F)||C>-137.58+Math.max(0,F-89.43)*.45&&C<-121&&F>86.3&&F<98);const[Ae,Ee]=Ue(V0,C,F);Ae>=-.56&&Ae<s0-.22&&Math.abs(Ee)<.31&&(ye=!0);const[we,z]=Ue(Ft,C,F);if(we>=0&&we<Ie.end&&(z<-.6||z>Ie.across[1])&&Math.abs(z)<1.4||we>2.4&&we<3.7&&Math.abs(z)>.61&&Math.abs(z)<1.4||(ye=M1(C,F)||(Ss(C,F)??ye),ma(C,F)||!ye&&!pa(C,F))||F>89&&F<101&&C<-134&&C>-140&&($t(C,F,Jo)||ds(C,F,Jo)<.22))return!1;const[j,te]=Ue($e,C,F);if(j>gt-1.39&&j<gt-.78&&Math.abs(te)>.8&&Math.abs(te)<1.8||j>-.78&&j<.1&&Math.abs(te)>.63&&Math.abs(te)<1.9)return!1;const[Z,q]=Ue(et,C,F);if(Z>-1&&Z<.4&&Math.abs(q)>.51&&Math.abs(q)<3.9)return!1;const[N,Q]=Ue(Ke,C,F);if(Math.abs(N-it+.15)<.36&&Math.abs(Q)>.9&&Math.abs(Q)<je+.3||N>yt-.48&&N<yt+.15&&Math.abs(Q)>1.14&&Math.abs(Q)<1.94||Ca(C,F,.38)||Da(C,F,.38))return!1;for(const ie of T)if(Math.hypot(C-ie.x,F-ie.z)<ie.r+.2)return!1;return!0};t(.6,"Training the bougainvillea");const ee=mr(n,S,e.foliageDensity,(C,F,J)=>e1(C,F,J),x.balls);s.add(ee.group);for(const C of ee.obstacles)T.push(C);await a();const W=[];for(const C of S.lanterns.filter(F=>F.hanging)){const F=new cs(16761993,1.3,6.5,2);F.position.set(C.x,C.y-.9,C.z),F.castShadow=!1,s.add(F),W.push(F)}const U=[];{const[C,F]=re(We,pt/2,0);U.push([C,F,We.ax,We.az,pt/2,De,F0,2.4]);const[J,le]=re(Ke,(it+yt)/2,0),[me,ye]=re($e,gt/2,0);U.push([me,ye,$e.ax,$e.az,gt/2,1.27,Tt,1.5]),U.push([J,le,Ke.ax,Ke.az,(it-yt)/2,je,Tt,2.2])}y0("covered passages",U.length,Se.uCoverA.value.length),U.forEach((C,F)=>{Se.uCoverA.value[F].set(C[0],C[1],C[2],C[3]),Se.uCoverB.value[F].set(C[4],C[5],C[6],C[7])});const H=U.map(C=>({cx:C[0],cz:C[1],ax:C[2],az:C[3],halfLen:C[4]+1.2,halfWidth:C[5]+.2,height:C[6]+.2,density:.2}));{const C=Ye.a0,F=at.a1,[J,le]=re(We,(C+F)/2,0);H.push({cx:J,cz:le,ax:We.ax,az:We.az,halfLen:(F-C)/2,halfWidth:Ye.hw+.2,height:3.6,density:.18})}y0("shaft air boxes",H.length,He.air);const fe=(C,F)=>{for(const J of U){const le=C-J[0],me=F-J[1],ye=le*J[2]+me*J[3],Ae=-le*J[3]+me*J[2];if(Math.abs(ye)<J[4]&&Math.abs(Ae)<J[5]+.1)return Math.min(1,(J[4]-Math.abs(ye))/2)}return 0},se=(C,F)=>{for(const me of V1.mats){const ye=C-me.x,Ae=F-me.z,Ee=Math.cos(me.angle),we=Math.sin(me.angle);if(Math.abs(Ee*ye+we*Ae)<me.along&&Math.abs(-we*ye+Ee*Ae)<me.across)return"pebble"}const[J,le]=Ue(We,C,F);if(Yo(J,le)&&Math.abs(le)>De)return"tile";if(J>0&&J<1.65&&le>.12&&le<De)return"rubber";for(const me of rt)if(dt(me,C,F)&&me.kind===2)return"glaze";if(M1(C,F)&&dn(C,F)[0]>=.15)return"tile";if(Ho(C,F)||F>85&&C>-139)return"deck";for(const me of Ct)if(t0(me,C,F).d<me.hw&&me.kind===2)return"glaze";return"tile"},de=qr([{f:We,a0:.2,a1:pt,c0:-De+.05,c1:De-.05,y0:Te+.1,y1:F0-.1,n:1400},{f:We,a0:pt,a1:at.a1,c0:-1.7,c1:at.hw,y0:Te+.1,y1:3.3,n:1600}]);s.add(de.group),o.add(s),t(1,"Ready");const he=[...ee.emitters,{x:Ko[0],z:Ko[1],kind:"pool"},{x:Xo[0],z:Xo[1],kind:"pool"}];return{group:s,mats:n,arch:S,walkable:E,groundY:zn,surfaceAt:se,coverAt:fe,airs:H,lights:W,emitters:he,motes:de}}class Ir{constructor(t){Y(this,"x",0);Y(this,"z",0);Y(this,"yaw",0);Y(this,"pitch",0);Y(this,"eye",1.62);Y(this,"y",0);Y(this,"vx",0);Y(this,"vz",0);Y(this,"phase",0);Y(this,"crouchT",0);Y(this,"yawVel",0);Y(this,"dip",0);Y(this,"lastGround",0);Y(this,"onStep",null);Y(this,"speed",0);this.env=t}teleport(t,e,s,n,a){this.x=t,this.z=e,this.yaw=s*Math.PI/180,this.pitch=n*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(t,e),this.y=a!==void 0?a-this.eye:this.lastGround}update(t,e,s){var w;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(t,.001)*.15;const n=e.crouch?1:0;this.crouchT+=(n-this.crouchT)*Math.min(1,t*8);const a=e.crouch?.75:e.run?2.7:1.4,r=Math.sin(this.yaw),h=-Math.cos(this.yaw),l=Math.cos(this.yaw),i=Math.sin(this.yaw);let c=r*e.move.y+l*e.move.x,u=h*e.move.y+i*e.move.x;const f=Math.hypot(c,u);f>1&&(c/=f,u/=f);const v=c*a,p=u*a,d=f>.01?7:9;this.vx+=(v-this.vx)*Math.min(1,t*d),this.vz+=(p-this.vz)*Math.min(1,t*d);const m=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*t/.08));for(let S=0;S<m;S++){const k=this.vx*t/m,x=this.vz*t/m,T=this.x+k,E=this.z+x;this.env.walkable(T,E)?(this.x=T,this.z=E):this.env.walkable(T,this.z)?(this.x=T,this.vz*=.5):this.env.walkable(this.x,E)?(this.z=E,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}this.speed=Math.hypot(this.vx,this.vz);const g=this.env.groundY(this.x,this.z);Math.abs(g-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=g,this.y+=(g-this.y)*Math.min(1,t*10),this.dip*=Math.exp(-t*7);const y=this.phase;this.phase+=this.speed*t*(e.run?2.15:2.6),Math.floor(y/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((w=this.onStep)==null||w.call(this,this.speed))}apply(t,e,s){const n=this.eye-(this.eye-1.05)*this.crouchT,a=e,r=Math.min(1,this.speed/2.7),h=Math.abs(Math.sin(this.phase))*(.022+.03*r)*a*Math.min(1,this.speed/.6),l=Math.sin(this.phase)*.012*a*Math.min(1,this.speed/.6),i=Math.sin(s*1.6)*.004*a,c=Math.cos(this.yaw),u=Math.sin(this.yaw);t.position.set(this.x+c*l,this.y+n+h+i-this.dip*a,this.z+u*l),t.rotation.order="YXZ";const f=ls.clamp(-this.yawVel*.012,-.05,.05)*a+Math.sin(this.phase*.5)*.004*a*r;t.rotation.set(this.pitch+Math.sin(s*.9)*.002*a,-this.yaw,f)}}function tn(o,t,e=!1){const s=Math.floor(o.sampleRate*t),n=o.createBuffer(2,s,o.sampleRate);for(let a=0;a<2;a++){const r=n.getChannelData(a);let h=0,l=0,i=0;for(let c=0;c<s;c++){const u=Math.random()*2-1;e?(h=.99765*h+u*.099,l=.963*l+u*.2965,i=.57*i+u*1.0526,r[c]=(h+l+i+u*.1848)*.18):r[c]=u}}return n}function on(o,t,e){const s=Math.floor(o.sampleRate*t),n=o.createBuffer(2,s,o.sampleRate);for(let a=0;a<2;a++){const r=n.getChannelData(a);for(let h=0;h<s;h++){const l=h/o.sampleRate;r[h]=(Math.random()*2-1)*Math.pow(1-l/t,3)*.5}for(const h of e){const l=Math.floor((h+a*.0031)*o.sampleRate);l<s&&(r[l]+=.6*(1-h/t))}}return n}class _r{constructor(t){Y(this,"ctx",null);Y(this,"master");Y(this,"dry");Y(this,"wetIn");Y(this,"wetOut");Y(this,"passageSend");Y(this,"courtSend");Y(this,"noise");Y(this,"pink");Y(this,"cicadas",[]);Y(this,"pools");Y(this,"poolGain");Y(this,"poolPanner");Y(this,"outside");Y(this,"nextSong",0);Y(this,"nextVoice",0);Y(this,"birds");Y(this,"whistle");Y(this,"enabled",!0);this.pools=t.filter(e=>e.kind==="pool"),this.birds=t.filter(e=>e.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e,e.resume(),this.noise=tn(e,3),this.pink=tn(e,6,!0);const s=e.createBiquadFilter();s.type="highpass",s.frequency.value=36;const n=e.createDynamicsCompressor();n.threshold.value=-18,n.ratio.value=3,this.master=e.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,e.currentTime,.18),this.master.connect(s).connect(n).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.outside=e.createGain(),this.outside.connect(this.dry),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const a=e.createConvolver();a.buffer=on(e,.75,[.009,.018,.027,.041,.055]);const r=e.createConvolver();r.buffer=on(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(a).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(r).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(t){t&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=t,this.ctx&&this.master.gain.setTargetAtTime(t?.9:0,this.ctx.currentTime,.1)}loop(t,e=1){const s=this.ctx.createBufferSource();return s.buffer=t,s.loop=!0,s.playbackRate.value=e,s.loopStart=Math.random()*.5,s.start(0,Math.random()*t.duration),s}panner(t,e,s,n=3,a=1.2){const r=this.ctx.createPanner();return r.panningModel="HRTF",r.distanceModel="inverse",r.refDistance=n,r.rolloffFactor=a,r.positionX.value=t,r.positionY.value=e,r.positionZ.value=s,r}beds(){const t=this.ctx;{const n=this.loop(this.pink,1),a=t.createBiquadFilter();a.type="bandpass",a.frequency.value=1400,a.Q.value=.4;const r=t.createGain();r.gain.value=.016;const h=t.createOscillator();h.frequency.value=.07;const l=t.createGain();l.gain.value=.009,h.connect(l).connect(r.gain),h.start(),n.connect(a).connect(r).connect(this.outside)}for(const[n,a,r]of[[-214,8.3,.67],[-75,11.8,.84]]){const h=t.createBiquadFilter();h.type="lowpass",h.frequency.value=750,h.Q.value=-3;const l=t.createGain();l.gain.value=.037;const i=t.createOscillator();i.frequency.value=1/a;const c=t.createGain();c.gain.value=.022,i.connect(c).connect(l.gain);const u=t.createGain();u.gain.value=420,i.connect(u).connect(h.frequency),i.start(),this.loop(this.pink,r).connect(h).connect(l).connect(this.panner(n,0,250,85,.35)).connect(this.outside)}const e=this.birds,s=[];for(const n of e)s.every(a=>Math.hypot(a.x-n.x,a.z-n.z)>12)&&s.push(n);for(const n of s.slice(0,7)){const a=this.loop(this.noise,1),r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=4200+Math.random()*2500,r.Q.value=6;const h=t.createGain();h.gain.value=0;const l=t.createOscillator();l.type="square",l.frequency.value=55+Math.random()*60;const i=t.createGain();i.gain.value=.5,l.connect(i).connect(h.gain),l.start();const c=t.createGain();c.gain.value=0;const u=this.panner(n.x,3.5,n.z,2.5,1.4);a.connect(r).connect(h).connect(c).connect(u),u.connect(this.dry),u.connect(this.wetIn),this.cicadas.push({g:c,p:u,x:n.x,z:n.z})}{const n=this.loop(this.noise,.5),a=t.createBiquadFilter();a.type="bandpass",a.frequency.value=600,a.Q.value=3,this.poolGain=t.createGain(),this.poolGain.gain.value=0;const r=t.createOscillator();r.frequency.value=.6;const h=t.createGain();h.gain.value=300,r.connect(h).connect(a.frequency),r.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),n.connect(a).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=t.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=t.currentTime+.65}song(t,e){const s=this.ctx,n=this.nextVoice;this.nextVoice=1-n;const a=this.birds.filter(u=>{const f=Math.hypot(t-u.x,e-u.z);return f>5&&f<17}),r=a[Math.floor(Math.random()*a.length)]??this.birds[0];if(!r){this.nextSong=1/0;return}const h=this.panner(r.x,4.4,r.z,8,.65);h.connect(this.outside);const l=.91+Math.random()*.18;let i=s.currentTime+.04;const c=(u,f,v,p,d)=>{const m=s.createOscillator();m.setPeriodicWave(this.whistle);const g=u*(.9+Math.random()*.2);m.frequency.setValueAtTime(f*l,i),m.frequency.exponentialRampToValueAtTime(v*l,i+g*.32),m.frequency.exponentialRampToValueAtTime(p*l,i+g*.86),m.frequency.exponentialRampToValueAtTime(p*l*.92,i+g);const y=s.createGain();y.gain.setValueAtTime(0,i);const w=d*(2+Math.random()*.5);y.gain.linearRampToValueAtTime(w,i+.012),y.gain.exponentialRampToValueAtTime(w*.65,i+g*.62),y.gain.linearRampToValueAtTime(0,i+g),m.connect(y).connect(h),m.start(i),m.stop(i+g),i+=g+.008+Math.random()*.014};if(!n)c(.19,1740,2310,2100,.021),c(.1,2040,1790,1590,.016),i+=.08+Math.random()*.12,c(.13,1470,1690,2590,.019),Math.random()<.7&&c(.15,2610,2490,1780,.014);else{c(.095,2980,3550,2460,.012),i+=.1;const u=3+Math.floor(Math.random()*4);for(let f=0;f<u;f++){const v=3420-f*95;c(.062,v,v*1.15,v*.75,.012-f*.001)}}this.nextSong=i+2.2+Math.random()*4.8}step(t,e,s){if(!this.ctx||!this.enabled)return;const n=this.ctx,a=n.currentTime,r=n.createBufferSource();r.buffer=this.noise;const h=n.createBiquadFilter(),l=n.createBiquadFilter(),i=n.createGain(),c=(s?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);let u=.06;switch(t){case"glaze":h.type="bandpass",h.frequency.value=3200,h.Q.value=1.5,u=.09;break;case"pebble":h.type="bandpass",h.frequency.value=2200,h.Q.value=.6,u=.12;break;case"rubber":h.type="lowpass",h.frequency.value=320,h.Q.value=.7,u=.08;break;case"deck":h.type="bandpass",h.frequency.value=1500,h.Q.value=1,u=.05;break;default:h.type="bandpass",h.frequency.value=2400,h.Q.value=1.1,u=.06}if(l.type="peaking",l.frequency.value=350,l.gain.value=8,i.gain.setValueAtTime(0,a),i.gain.linearRampToValueAtTime(.32*c,a+.004),i.gain.exponentialRampToValueAtTime(.001,a+u),r.playbackRate.value=.94+Math.random()*.12,r.connect(h).connect(l).connect(i),i.connect(this.dry),i.connect(this.wetIn),r.start(a,Math.random()*2,u+.02),t==="pebble")for(let f=1;f<3;f++){const v=n.createBufferSource();v.buffer=this.noise;const p=n.createGain();p.gain.setValueAtTime(0,a+f*.025),p.gain.linearRampToValueAtTime(.12*c,a+f*.025+.003),p.gain.exponentialRampToValueAtTime(.001,a+f*.025+.04),v.connect(h),v.connect(p).connect(this.dry),v.start(a+f*.025,Math.random()*2,.05)}}update(t,e,s,n,a,r){if(!this.ctx)return;const h=this.ctx,l=h.listener,i=h.currentTime;l.positionX&&(l.positionX.setTargetAtTime(t,i,.05),l.positionY.setTargetAtTime(e,i,.05),l.positionZ.setTargetAtTime(s,i,.05),l.forwardX.setTargetAtTime(Math.sin(n),i,.05),l.forwardY.value=0,l.forwardZ.setTargetAtTime(-Math.cos(n),i,.05),l.upX.value=0,l.upY.value=1,l.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*a,i,.3),this.courtSend.gain.setTargetAtTime(.25*(1-a),i,.3),this.cicadas.forEach((f,v)=>{const p=Math.max(0,Math.sin(r*(.09+v*.013)+v*2.1));f.g.gain.setTargetAtTime(.019*p*p*(1-.6*a),i,.5)});let c=1/0,u;for(const f of this.pools){const v=Math.hypot(t-f.x,s-f.z);v<c&&(c=v,u=f)}u&&(this.poolPanner.positionX.value=u.x,this.poolPanner.positionZ.value=u.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-c/14),i,.4),this.outside.gain.setTargetAtTime(1-a*.59,i,.32),this.enabled&&i>=this.nextSong&&this.song(t,s)}}const Lr={x0:-130,x1:34,z0:90,z1:245},ro=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"}],Fe=o=>document.getElementById(o);function D0(o,t){Fe("loader-bar").style.width=Math.round(o*100)+"%",Fe("loader-text").textContent=t}function n1(o){const t=Fe("fatal");t.hidden=!1,t.innerHTML="<div><h2>The pilot cannot start</h2><p>"+o+"</p></div>",Fe("loader").hidden=!0}const Fr=()=>new Promise(o=>requestAnimationFrame(()=>o()));function jr(o,t){if(dt(rt[1],o,t)||dt(rt[2],o,t))return"Calle Elena · covered walkway";if(dt(rt[3],o,t))return"Calle Miguel · covered passage";if(o>-139&&o<-118&&t>85.2)return"Middle pool";if(o>ze.x0&&o<ze.x1&&t>ze.z0&&t<ze.z1)return"North pool";let e="",s=9;for(const n of Ct){const a=t0(n,o,t).d;a<s&&(s=a,e=n.name)}return e}async function Nr(){var xe;const o=Is(),t=ro.find(P=>{var L;return P.id===((L=o.cam)==null?void 0:L.toUpperCase())}),e=t?ro[0]:Vo[0];t||ua();{const P=new URLSearchParams(location.search);P.get("el")&&(v0.el=Number(P.get("el"))),P.get("az")&&(v0.az=Number(P.get("az")))}T0&&document.body.classList.add("touch"),o.hud||document.body.classList.add("nohud");const s=Fe("view"),n=new q1(o.time?{time:o.time}:{});o.quality?n.value.quality=o.quality:T0&&!localStorage.getItem("villacana-pilot-settings-v2")&&(n.value.quality=q1.defaultQuality(!0)),(o.cam||!o.hud)&&(n.value.flashlight=!1);let a;try{a=new oa(s,()=>n.value)}catch(P){n1("WebGL 2 is required. "+P.message);return}if(!a.caps.webgl2||!a.caps.halfFloat){n1("This browser lacks WebGL 2 with half-float render targets.");return}a.debug=o.debug;const r=a.renderer,h=new a1,l=new us(62,16/9,.05,400);h.add(l),D0(.05,"Lighting the sky");const i=new la(r);h.add(i.dome);const c=new fs(16777215,1);c.castShadow=!0,h.add(c,c.target),a.sun=c;const u=new hs(16773596,0,22,.42,.55,1.6);u.position.set(.12,-.18,0),u.target.position.set(0,-.3,-4),l.add(u,u.target);let f=e.shafts??1;a.viewEV=e.ev??0;let v=C1(n.value.time);const p=()=>{v=C1(n.value.time),c.color.copy(v.colour),c.intensity=Se.uSunIntensity.value,a.sunColor.copy(v.colour).multiplyScalar(Se.uSunIntensity.value/7),a.shaftGain=(n.value.time==="golden"?3.45:1)*f,a.flare=n.value.time==="midday"?.5:1,fa(c,v.dir,r0[n.value.quality].shadowSize,t&&Lr),r.shadowMap.needsUpdate=!0,i.refreshEnvironment(h);const P=Math.max(.1,Math.sin(v.sun.elevation*Math.PI/180)),L=Se.uSunIntensity.value*Math.pow(P,.6)*.42*(1+.9*Se.uSkyWarm.value);Se.uGroundBounce.value.setRGB(v.colour.r*.4*L,v.colour.g*.26*L,v.colour.b*.17*L)},d=r0[n.value.quality];a.setQuality(d);const m=()=>Math.min(window.devicePixelRatio||1,2),g=()=>o.w&&o.h?[o.w,o.h]:[window.innerWidth,window.innerHeight],y=()=>{const[P,L]=g();a.fit(P,L,o.w?1:m()),l.aspect=P/L,l.fov=P<L?78:62,l.updateProjectionMatrix()};y(),p(),D0(.15,t?"Building the Paseo":"Building Calle Elena"),await Fr();const w=t?null:ba().catch(P=>(console.warn("Miguel banana unavailable",P),null)),S=t?await(await jn(async()=>{const{buildCoast:P}=await import("./index-CqKWUNAg.js");return{buildCoast:P}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildCoast(h):await Gr(h,(P,L)=>D0(.15+.7*P,L),d),k=await w;k&&((xe=S.group.getObjectByName("W1"))==null||xe.add(k)),a.setAirBoxes(S.airs),r.shadowMap.needsUpdate=!0;const x=new Ir({walkable:S.walkable,groundY:S.groundY}),T=new _r(S.emitters);T.setEnabled(n.value.sound);const E=t??Gs(o.cam),ee=(P,L=!0)=>{x.teleport(P.x,P.z,P.yaw,P.pitch,P.y);const ve=P.time??"golden";L&&(a.viewEV=P.ev??0);const pe=P.sunEl??NaN,Pe=P.sunAz??NaN,Xe=L?P.warm??0:Se.uSkyWarm.value,Qe=!(Object.is(Zt.el,pe)&&Object.is(Zt.az,Pe))||Xe!==Se.uSkyWarm.value;if(Se.uSkyWarm.value=Xe,L&&(f=P.shafts??1,a.shaftGain=(n.value.time==="golden"?3.45:1)*f,Zt.el=pe,Zt.az=Pe),L&&(!o.time&&n.value.time!==ve||Qe)){o.time||(n.value.time=ve),p();const lt=document.getElementById("s-time");lt&&(lt.value=ve)}if(a.glareWorld=null,a.glareAmt=0,L&&P.glare){x.apply(l,0,0),l.updateMatrixWorld();const _t=new K(P.glare[0]*2-1,P.glare[1]*2-1,.5).unproject(l).sub(l.position).normalize();a.glareWorld=l.position.clone().addScaledVector(_t,11),a.glareAmt=P.glare[2]}const bt=Fe("compare");bt.src="photos-ref/"+P.photo+".jpg"};ee(E??e,!!E),x.apply(l,0,0),D0(.92,"Compiling shaders"),await r.compileAsync(h,l),D0(1,"Ready"),Fe("loader").hidden=!0;let W=o.autostart||!o.hud?"play":"title",H=!!E&&(!o.hud||o.autostart)&&!o.hud;const fe=new Set,se={move:new ot,run:!1,crouch:!1,lookDX:0,lookDY:0};let de=!1,he=!1;const C={id:-1,x:0,y:0,cx:0,cy:0},F={id:-1,x:0,y:0};let J=!1,le=0,me=0;const ye=.0022,Ae=Fe("hud"),Ee=Fe("panel"),we=Fe("title"),z=P=>{const L=Fe("toast");L.textContent=P,L.classList.add("show"),clearTimeout(z.h),z.h=window.setTimeout(()=>L.classList.remove("show"),1800)},j=P=>{W=P,we.hidden=P!=="title",Ae.hidden=P==="title"||!o.hud,Ee.hidden=P!=="pause",P!=="play"&&document.pointerLockElement&&document.exitPointerLock()};j(W);const te=()=>{W==="play"&&n.value.sound&&T.start()};window.addEventListener("click",te),window.addEventListener("pointerdown",te),window.addEventListener("touchend",te,{passive:!0});const Z=()=>{if(!(T0||!o.hud))try{const P=s.requestPointerLock();P&&typeof P.catch=="function"&&P.catch(()=>{})}catch{}};Fe("explore").addEventListener("click",()=>{H=!1,j("play"),Z()});const q=()=>j("pause");Fe("title-gear").addEventListener("click",q),Fe("btn-pause").addEventListener("click",q),Fe("panel-close").addEventListener("click",()=>j(we.hidden||W!=="title"?"play":"title")),Fe("btn-resume").addEventListener("click",()=>{j("play"),Z()}),Fe("btn-restart").addEventListener("click",()=>{ee(e),j("play"),Z(),z(t?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&W==="play"&&!T0&&j("pause")}),s.addEventListener("click",()=>{W==="play"&&!document.pointerLockElement&&Z()}),window.addEventListener("keydown",P=>{var L,ve;P.repeat||te(),fe.add(P.code),P.code==="Escape"&&(W==="pause"?(j("play"),Z()):W==="play"&&j("pause")),W==="play"&&(P.code==="KeyF"&&!P.shiftKey&&(n.set("flashlight",!n.value.flashlight),z(n.value.flashlight?"Torch on":"Torch off")),P.code==="KeyF"&&P.shiftKey&&((ve=(L=document.documentElement).requestFullscreen)==null||ve.call(L)),P.code==="KeyG"&&(n.set("bounce",!n.value.bounce),z(n.value.bounce?"Bounced light on":"Bounced light off")),P.code==="KeyC"&&(de=!de),P.code==="KeyP"&&O())}),window.addEventListener("keyup",P=>fe.delete(P.code)),window.addEventListener("blur",()=>fe.clear()),document.addEventListener("mousemove",P=>{W==="play"&&(document.pointerLockElement===s?(se.lookDX+=P.movementX*ye,se.lookDY+=P.movementY*ye):J&&(se.lookDX+=(P.clientX-le)*ye*1.4,se.lookDY+=(P.clientY-me)*ye*1.4,le=P.clientX,me=P.clientY))}),s.addEventListener("mousedown",P=>{J=!0,le=P.clientX,me=P.clientY}),window.addEventListener("mouseup",()=>J=!1);const N=Fe("stick"),Q=N.querySelector("i");N.addEventListener("touchstart",P=>{const L=P.changedTouches[0],ve=N.getBoundingClientRect();C.id=L.identifier,C.cx=ve.left+ve.width/2,C.cy=ve.top+ve.height/2,C.x=(L.clientX-C.cx)/(ve.width/2),C.y=(L.clientY-C.cy)/(ve.height/2),P.preventDefault()},{passive:!1});const ie=P=>{for(const L of Array.from(P.changedTouches))if(L.identifier===C.id){const ve=N.getBoundingClientRect();let pe=(L.clientX-C.cx)/(ve.width/2),Pe=(L.clientY-C.cy)/(ve.height/2);const Xe=Math.hypot(pe,Pe);Xe>1&&(pe/=Xe,Pe/=Xe),C.x=pe,C.y=Pe,Q.style.transform="translate("+pe*34+"px,"+Pe*34+"px)"}else L.identifier===F.id&&(se.lookDX+=(L.clientX-F.x)*.0048,se.lookDY+=(L.clientY-F.y)*.0048,F.x=L.clientX,F.y=L.clientY);P.preventDefault()},b=P=>{for(const L of Array.from(P.changedTouches))L.identifier===C.id&&(C.id=-1,C.x=C.y=0,Q.style.transform=""),L.identifier===F.id&&(F.id=-1)};s.addEventListener("touchstart",P=>{if(W!=="play")return;const L=P.changedTouches[0];F.id<0&&(F.id=L.identifier,F.x=L.clientX,F.y=L.clientY),P.preventDefault()},{passive:!1}),window.addEventListener("touchmove",ie,{passive:!1}),window.addEventListener("touchend",b),window.addEventListener("touchcancel",b),Fe("btn-crouch").addEventListener("click",()=>de=!de),Fe("btn-run").addEventListener("click",()=>{he=!he,Fe("btn-run").classList.toggle("on",he)}),Fe("btn-torch").addEventListener("click",()=>n.set("flashlight",!n.value.flashlight));const M=[["exposure",P=>(P>=0?"+":"")+P.toFixed(1)+" EV"],["bodycam",P=>Math.round(P*100)+"%"],["motion",P=>Math.round(P*100)+"%"],["sharpness",P=>Math.round(P*100)+"%"]];for(const[P,L]of M){const ve=Fe("s-"+P),pe=Fe("o-"+P);ve.value=String(n.value[P]),pe.textContent=L(Number(ve.value)),ve.addEventListener("input",()=>{n.set(P,Number(ve.value)),pe.textContent=L(Number(ve.value))})}const R=Fe("s-quality"),I=()=>R.querySelectorAll("button").forEach(P=>P.classList.toggle("on",P.dataset.q===n.value.quality));I(),R.querySelectorAll("button").forEach(P=>P.addEventListener("click",()=>{const L=P.dataset.q;n.set("quality",L),a.setQuality(r0[L]),y(),p(),I(),z(r0[L].label)}));const A=Fe("s-time");A.value=n.value.time,A.addEventListener("change",()=>{n.set("time",A.value),p()});const G=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[P,L]of G){const ve=Fe(P);ve.checked=!!n.value[L],ve.addEventListener("change",()=>n.set(L,ve.checked))}n.on((P,L)=>{for(const[ve,pe]of G)pe===L&&(Fe(ve).checked=!!P[pe]);L==="sound"&&(T.setEnabled(P.sound),P.sound&&T.start())});const X=Fe("photo-views");for(const P of[...Vo,...ro]){const L=document.createElement("button");L.innerHTML="<b>"+P.id+"</b>"+P.label,L.title=P.note+" ("+P.photo+")",L.addEventListener("click",()=>{if(ro.includes(P)!==!!t){const ve=new URL(location.href);ve.searchParams.set("cam",P.id),location.assign(ve);return}ee(P),j("play"),Z()}),X.appendChild(L)}const _=Fe("t-compare");_.addEventListener("change",()=>Fe("compare").hidden=!_.checked);const O=()=>{a.render(h,l,{time:performance.now()/1e3,dt:1/60});const P=s.toDataURL("image/jpeg",.92),L=document.createElement("a"),ve=new Date,pe=Pe=>String(Pe).padStart(2,"0");L.download="villacana-"+ve.getFullYear()+"-"+pe(ve.getMonth()+1)+"-"+pe(ve.getDate())+"T"+pe(ve.getHours())+"-"+pe(ve.getMinutes())+"-"+pe(ve.getSeconds())+".jpg",L.href=P,L.click(),z("Still saved")};Fe("btn-save").addEventListener("click",O),window.addEventListener("resize",y);let V=performance.now(),ue=0,$=0,B=0,ce=0,ne="",oe=0;const ae={camera:l,pipeline:a,scene:h,store:n,world:S,player:x,frames:0,fps:0,openPanel:q,goHero:ee};window.__pilot=ae;const Me=P=>{const L=Math.min(.1,(P-V)/1e3);V=P;const ve=P/1e3;Se.uTime.value=ve;const pe=n.value;if(Se.uBounce.value+=((pe.bounce?1:0)-Se.uBounce.value)*Math.min(1,L*6),u.intensity=pe.flashlight?14:0,W==="play"&&!H){const Pe=Xe=>fe.has(Xe)?1:0;se.move.set(Pe("KeyD")-Pe("KeyA")+C.x,Pe("KeyW")+Pe("ArrowUp")-Pe("KeyS")-Pe("ArrowDown")-C.y),se.lookDX+=(Pe("ArrowRight")-Pe("ArrowLeft"))*L*1.8,se.run=fe.has("ShiftLeft")||fe.has("ShiftRight")||he||Math.hypot(C.x,C.y)>.95,se.crouch=de,x.update(L,se,pe.motion)}else W==="title"&&(se.lookDX=Math.sin(ve*.15)*6e-4,se.lookDY=0,se.move.set(0,0),x.update(L,se,pe.motion));if(se.lookDX=0,se.lookDY=0,x.apply(l,H?0:pe.motion,ve),i.follow(l),T.update(l.position.x,l.position.y,l.position.z,x.yaw,S.coverAt(x.x,x.z),ve),W==="play"&&o.hud){const Pe=t?"Paseo · provisional":jr(x.x,x.z);Pe!==ne&&(ne=Pe,oe=ve,Fe("place").textContent=Pe),Fe("place").style.opacity=ve-oe<3.5?"1":"0"}S.motes.group.visible=pe.shafts,S.motes.bind(c,a.height/(2*Math.tan(l.fov*Math.PI/360))),a.render(h,l,{time:ve,dt:L}),ue++,ce++,B+=L,B>1&&($=ce/B,ce=0,B=0),ae.frames=ue,ae.fps=Math.round($),requestAnimationFrame(Me)};x.onStep=P=>T.step(S.surfaceAt(x.x,x.z),P,se.crouch),requestAnimationFrame(Me)}Nr().catch(o=>n1(String(o&&o.message?o.message:o)));export{qr as b};
