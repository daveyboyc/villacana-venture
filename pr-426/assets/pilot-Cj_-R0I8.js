const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-BeP6HU_e.js","./three.module-BLjEnBqK.js","./paseo-details-CFBfMASf.js","./materials-4Vkl-gqF.js","./smooth-path-CsJyn91c.js","./middle_pool-DROuP25z.js","./catalog-CMVqozdn.js","./modulepreload-polyfill-B5Qt9EMX.js","./junction_lawns-BcPXuVK7.js"])))=>i.map(i=>d[i]);
var ln=Object.defineProperty;var un=(o,t,e)=>t in o?ln(o,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[t]=e;var X=(o,t,e)=>un(o,typeof t!="symbol"?t+"":t,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as fn,a as qe,m as d0,c as Ct,g as Qo,n as Wt,d as q0,w as vt,e as Jt,f as yo,h as So,i as jt,j as kt,k as Jo,_ as hn}from"./middle_pool-DROuP25z.js";import{V as Tt,C as ge,a as ee,D as dn,R as No,H as so,B as Gt,F as He,O as pn,S as Wo,M as We,b as Uo,W as I1,L as G0,c as et,d as Et,U as Mo,e as vn,f as mn,N as gn,g as wn,P as xn,h as bn,i as yn,I as _1,j as Sn,k as Mn,l as kn,m as zn,n as e1,o as L1,p as F1,q as j1,r as Pn,s as Tn,t as s0,u as Vo,v as N1,G as Kt,w as D0,E as A0,x as ko,y as C0,z as Dn,A as Dt,Q as W1,J as An,K as U1,T as F0,X as Cn,Y as En,Z as V1,_ as t1,$ as Rn,a0 as qn,a1 as Gn,a2 as In,a3 as _n,a4 as Ln,a5 as Fn}from"./three.module-BLjEnBqK.js";import{c as yt,d as Bt,l as o1,a as j0}from"./junction_lawns-BcPXuVK7.js";const dt={axis:fn.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},Ee={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:qe.end,stoneFrom:qe.across[0]}},n1={along:8*Ee.ramp.pitch-Ee.gate,across:2*Ee.ramp.pitch-(Ee.ramp.crossPhase+1.5*Ee.ramp.pitch)},Ae=o=>Number.isInteger(o)?o.toFixed(1):String(o),{axis:a1,apron:lo,lane:uo}=dt,jn=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${a1.along.map(Ae)}));
  vec2 d = p - vec2(${a1.origin.map(Ae)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${Ae(dt.crossing)};
  pitch = apron ? ${Ae(lo.pitch)} : ${Ae(uo.pitch)};
  edge = (apron ? ${Ae(lo.edge)} : ${Ae(uo.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${Ae(dt.slot)} : ${Ae(dt.crossing)}),
              w.y + (apron ? ${Ae(lo.crossPhase)} : ${Ae(uo.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${Ae(dt.slot)}) < ${Ae(dt.slotHalfBand)}
      || abs(w.x-${Ae(dt.crossing)}) < ${Ae(dt.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:s1,ramp:Nn,porch:r1}=Ee,Wn=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${Ae(s1.phase)},0.);
  vec2 landing = (p + vec2(${Ae(n1.along)},${Ae(n1.across)}))
                  * (${Ae(s1.pitch)}/${Ae(Nn.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${Ae(r1.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${Ae(r1.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,Un=`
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
`;function X0(o){let t=0;for(let e=0;e<o.length;e++){const a=o[e],n=o[(e+1)%o.length];t+=a[0]*n[1]-n[0]*a[1]}return t/2}function Ut(o,t,e){let a=!1;for(let n=0,r=e.length-1;n<e.length;r=n++){const s=e[n][0],u=e[n][1],c=e[r][0],i=e[r][1];u>t!=i>t&&o<(c-s)*(t-u)/(i-u)+s&&(a=!a)}return a}function B1(o,t,e,a,n,r){const s=n-e,u=r-a,c=s*s+u*u;let i=c>0?((o-e)*s+(t-a)*u)/c:0;return i=Math.max(0,Math.min(1,i)),Math.hypot(o-(e+i*s),t-(a+i*u))}function Vn(o,t,e){let a=1/0;for(let n=0;n+1<e.length;n++)a=Math.min(a,B1(o,t,e[n][0],e[n][1],e[n+1][0],e[n+1][1]));return a}function Bn(o){let t=1/0,e=1/0,a=-1/0,n=-1/0;for(const r of o)t=Math.min(t,r[0]),e=Math.min(e,r[1]),a=Math.max(a,r[0]),n=Math.max(n,r[1]);return[t,e,a,n]}function tt(o,t){const e=Math.hypot(t[0],t[1]),a=t[0]/e,n=t[1]/e;return{ox:o[0],oz:o[1],ax:a,az:n,cx:-n,cz:a}}function Ne(o,t,e){const a=t-o.ox,n=e-o.oz;return[a*o.ax+n*o.az,a*o.cx+n*o.cz]}function re(o,t,e){return[o.ox+o.ax*t+o.cx*e,o.oz+o.az*t+o.cz*e]}const ot=tt([...Ee.origin],[...Ee.along]),Qe=Ee.end,S0=[0,10,18,20.78,22.212226,23.61,29.5,Qe],lt=o=>-.88552083*Math.max(0,(o-29.5)/(Qe-29.5)),K0=(o,t=0)=>re(ot,o,t+lt(o)),fo=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(Ee.gate-Ee.ramp.end)/13.2];function Fe(o){const t=Math.max(1,S0.findIndex(e=>e>=o));return fo[t-1]+(fo[t]-fo[t-1])*(o-S0[t-1])/(S0[t]-S0[t-1])}function O1(o,t){const[e,a]=Ne(ot,o,t);return[e,a-lt(e)]}function On(o,t){const[e,a]=O1(o,t);if(Math.abs(e-22.212226)<.77&&a>=-2.1&&a<-1)return .6;if(e>=-1e-7&&e<=Qe&&Math.abs(a)<=1)return Fe(e)}function Hn(o,t){const[e,a]=O1(o,t);if(!(e<-.5||e>Qe||Math.abs(a)>1.5))return Math.abs(e-22.212226)<.77&&a<-.74?!0:e>=-1e-7&&Math.abs(a)<(e>Qe-.45?.61:.77)}const $n=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([o,t,e,a])=>[[o,e],[t,e],[t,a],[o,a]].map(([n,r])=>re(ot,n,r)));function Yn(o,t){const[e,a]=Ne(ot,o,t);return e>11&&e<34.6&&a>-4.2&&a<5.4}const Xn=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([o,t,e,a,n])=>{const[r,s]=K0(Number(t));return{id:"W2-"+o,label:String(n),photo:"IMG_"+o,x:r,z:s,yaw:Number(e),pitch:Number(a),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),Kn=[{s:11.45,c:-2.34,y:2.29,nx:-ot.ax,nz:-ot.az},{s:26.68,c:1.04,y:2.03,nx:-ot.cx,nz:-ot.cz}].map(({s:o,c:t,y:e,nx:a,nz:n})=>{const[r,s]=re(ot,o,t);return{x:r,y:e,z:s,nx:a,nz:n,w:.69,text:"CALLE EVA"}}),M0={x0:-186,x1:-117,z0:10,z1:126},Zn={x0:-250,x1:-100,z0:-20,z1:140},Qn=36.4552,Jn=-5.05,zo=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},...Xn,{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"}];function ea(o){if(!o)return null;const t=o.toUpperCase();return zo.find(e=>e.id===t)??null}const o0={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},N0={grain:.019,halo:.032,fringe:0,distort:.103},i1={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function ta(){const o=new URLSearchParams(location.search),t=o.get("q"),e=o.get("t"),a=n=>{const r=o.get(n);return r?Number(r):null};return{cam:o.get("cam"),hud:o.get("hud")!=="0",quality:t&&t in o0?t:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:o.get("autostart")==="1"||o.has("cam"),w:a("w"),h:a("h"),debug:o.get("debug")}}const b0=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function W0(){const o=new dn(new Uint16Array(4),1,1,1);return o.format=No,o.type=so,o.needsUpdate=!0,o}const we={uTime:{value:0},uSunDir:{value:new ee(0,1,0)},uSunColor:{value:new ge(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new ge(.8,.6,.4)},uSkyZenith:{value:new ge(.1,.2,.4)},uSkyMid:{value:new ge(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new ge(1,.5,.2)},uSkyGround:{value:new ge(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:W0()},uProbeB:{value:W0()},uProbeC:{value:W0()},uProbeD:{value:W0()},uProbeOrigin:{value:new ee(0,0,0)},uProbeSize:{value:new ee(1,1,1)},uProbeOn:{value:0},uPcss:{value:new Tt(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new Tt(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new Tt(0,0,-100,1))},uGroundBounce:{value:new ge(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new Tt(0,0,0,0))},uSkyWarm:{value:0}},Bo=new Gt;Bo.setAttribute("position",new He([-1,-1,0,3,-1,0,-1,3,0],3));Bo.setAttribute("uv",new He([0,0,2,0,0,2],2));const oa="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",I0=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,na=new pn(-1,1,1,-1,0,1),H1=new Wo,Oo=new We(Bo,void 0);Oo.frustumCulled=!1;H1.add(Oo);function Rt(o,t,e={}){return new Uo({vertexShader:oa,fragmentShader:o,uniforms:t,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function qt(o,t,e){Oo.material=t,o.setRenderTarget(e),o.render(H1,na)}function Ft(o,t,e={}){return new I1(Math.max(1,Math.floor(o)),Math.max(1,Math.floor(t)),{type:so,format:No,minFilter:G0,magFilter:G0,depthBuffer:!1,generateMipmaps:!1,...e})}const aa=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${I0}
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
}`,sa=`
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
}`;class ra{constructor(t,e){X(this,"rt");X(this,"tmp");X(this,"gtao");X(this,"blur");X(this,"frame",0);this.rt=Ft(t,e,{type:Mo}),this.tmp=Ft(t,e,{type:Mo}),this.gtao=Rt(aa,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Et},uProj:{value:new Et},uRes:{value:new et(t,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Rt(sa,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new et(1/t,1/e)},uProjInv:{value:new Et}})}resize(t,e){this.rt.setSize(t,e),this.tmp.setSize(t,e),this.gtao.uniforms.uRes.value.set(t,e),this.blur.uniforms.uTexel.value.set(1/t,1/e)}render(t,e,a,n){const r=this.gtao.uniforms;r.tDepth.value=a,r.tG.value=n,r.uProjInv.value.copy(e.projectionMatrixInverse),r.uProj.value.copy(e.projectionMatrix),r.uFrame.value=this.frame++%16,qt(t,this.gtao,this.tmp);const s=this.blur.uniforms;s.tAO.value=this.tmp.texture,s.tDepth.value=a,s.uProjInv.value.copy(e.projectionMatrixInverse),qt(t,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const ia=`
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
}`,ca=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class la{constructor(t,e){X(this,"down",[]);X(this,"up",[]);X(this,"downMat");X(this,"upMat");X(this,"levels",5);this.downMat=Rt(ia,{tSrc:{value:null},uTexel:{value:new et},uClamp:{value:40}}),this.upMat=Rt(ca,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new et},uMix:{value:.9}}),this.build(t,e)}build(t,e){for(const a of[...this.down,...this.up])a.dispose();this.down=[],this.up=[];for(let a=0;a<this.levels;a++){const n=Math.pow(2,a+1);this.down.push(Ft(t/n,e/n)),this.up.push(Ft(t/n,e/n))}}resize(t,e){this.build(t,e)}get output(){return this.up[0].texture}render(t,e,a,n){let r=e,s=a,u=n;for(let f=0;f<this.levels;f++)this.downMat.uniforms.tSrc.value=r,this.downMat.uniforms.uTexel.value.set(1/s,1/u),qt(t,this.downMat,this.down[f]),r=this.down[f].texture,s=this.down[f].width,u=this.down[f].height;let c=this.down[this.levels-1].texture,i=this.down[this.levels-1].width,l=this.down[this.levels-1].height;for(let f=this.levels-1;f>=0;f--)this.upMat.uniforms.tLow.value=c,this.upMat.uniforms.tHigh.value=this.down[f].texture,this.upMat.uniforms.uTexel.value.set(1/i,1/l),this.upMat.uniforms.uMix.value=f===this.levels-1?0:.85,qt(t,this.upMat,this.up[f]),c=this.up[f].texture,i=this.up[f].width,l=this.up[f].height}dispose(){for(const t of[...this.down,...this.up])t.dispose()}}const ua=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${I0}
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
}`,fa=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${I0}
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
}`,ha=`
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
}`;class da{constructor(t,e){X(this,"merged");X(this,"ldr");X(this,"fxaa");X(this,"merge");X(this,"comp");this.merged=Ft(t,e,{generateMipmaps:!0,minFilter:vn}),this.ldr=Ft(t,e,{type:Mo}),this.fxaa=Rt(ha,{tSrc:{value:null},uRes:{value:new et(t,e)}}),this.merge=Rt(ua,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new et(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new Tt(0,0,0,0)},uGRes:{value:new et(t,e)}}),this.comp=Rt(fa,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new et(t,e)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:N0.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:N0.halo},uFringe:{value:N0.fringe},uDistort:{value:N0.distort},uAutoExp:{value:1},uSunUV:{value:new ee},uSunCol:{value:new ge},uFlare:{value:1},uGlare:{value:new ee},uWarm:we.uSkyWarm})}resize(t,e){this.merged.setSize(t,e),this.ldr.setSize(t,e),this.comp.uniforms.uRes.value.set(t,e),this.fxaa.uniforms.uRes.value.set(t,e),this.merge.uniforms.uGRes.value.set(t,e)}setHaze(t,e,a,n){this.merge.uniforms.uHazeCol.value.set(t,e,a,n)}mergeInputs(t,e,a,n,r,s,u,c,i){const l=this.merge.uniforms;l.tDepth.value=u??null,c&&(l.uNear.value=c.near,l.uFar.value=c.far),i&&l.uShaftRes.value.copy(i),l.tColor.value=e,l.tG.value=a,l.tAO.value=n,l.tShaft.value=r,l.tSSR.value=s,l.uAO.value=n?1:0,l.uShaft.value=r?1:0,l.uSSR.value=s?1:0,qt(t,this.merge,this.merged)}finish(t,e,a,n,r){const s=this.comp.uniforms;s.uSunUV.value.copy(r.sunUV),s.uSunCol.value.copy(r.sunCol),s.uFlare.value=r.flare,r.glare?s.uGlare.value.copy(r.glare):s.uGlare.value.set(0,0,0),s.tHdr.value=e,s.tBloom.value=a,s.tExp.value=n,s.tG.value=r.gbuf,s.uEV.value=r.ev,s.uBodycam.value=r.bodycam,s.uSharp.value=r.sharp,s.uGrain.value=r.grain,s.uTime.value=r.time,s.uTone.value=r.tone,s.uAutoExp.value=r.auto?1:0,qt(t,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,qt(t,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const pa=`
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
}`;class va{constructor(){X(this,"a",Ft(1,1));X(this,"b",Ft(1,1));X(this,"mat");X(this,"first",1);this.mat=Rt(pa,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new et(1,1)}})}get texture(){return this.a.texture}render(t,e,a,n,r,s){const u=this.mat.uniforms;u.tColor.value=e,u.tG.value=s,u.tPrev.value=this.a.texture,u.uDt.value=Math.min(r,.1),u.uFirst.value=this.first,u.uSize.value.set(a,n),this.first=0,qt(t,this.mat,this.b);const c=this.a;this.a=this.b,this.b=c}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const ma=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[4]; uniform vec4 uAirB[4]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${I0}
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
  for (int i = 0; i < 4; i++) {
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
  for (int i = 0; i < 4; i++) {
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
}`;class ga{constructor(t,e,a,n){X(this,"rt");X(this,"mat");X(this,"frame",0);X(this,"invVP",new Et);this.rt=Ft(t,e);const r=[0,1,2,3].map(()=>new Tt),s=[0,1,2,3].map(()=>new Tt);n.slice(0,4).forEach((u,c)=>{r[c].set(u.cx,u.cz,u.halfLen,u.halfWidth),s[c].set(u.ax,u.az,u.density,u.height)}),this.mat=Rt(ma,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Et},uCam:{value:new ee},uSunDir:{value:new ee},uSunColor:{value:new ge},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:r},uAirB:{value:s}},{STEPS:String(a)})}setSteps(t){this.mat.defines.STEPS=String(t),this.mat.needsUpdate=!0}resize(t,e){this.rt.setSize(t,e)}render(t,e,a,n,r,s){const u=n.shadow.map;if(!u)return!1;const c=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),c.tDepth.value=a,c.tShadow.value=u.texture,c.uShadowMat.value.copy(n.shadow.matrix),c.uCam.value.copy(e.position),c.uSunDir.value.copy(n.position).sub(n.target.position).normalize(),c.uSunColor.value.copy(r),c.uFrame.value=this.frame++%32,c.uTime.value=performance.now()/1e3,c.uNear.value=e.near,c.uFar.value=e.far,c.uGain.value=s,c.uBias.value=Math.abs(n.shadow.bias)*1.5+2e-4,qt(t,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const wa=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${I0}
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
}`;class xa{constructor(t,e,a){X(this,"rt");X(this,"mat");X(this,"frame",0);this.rt=Ft(t,e),this.mat=Rt(wa,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Et},uProjInv:{value:new Et},uFrame:{value:0}},{SSR_STEPS:String(a)})}resize(t,e){this.rt.setSize(t,e)}render(t,e,a,n,r){const s=this.mat.uniforms;s.tColor.value=a,s.tDepth.value=n,s.tG.value=r,s.uProj.value.copy(e.projectionMatrix),s.uProjInv.value.copy(e.projectionMatrixInverse),s.uFrame.value=this.frame++%16,qt(t,this.mat,this.rt)}dispose(){this.rt.dispose()}}const ba=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class ya{constructor(t,e){X(this,"renderer");X(this,"sceneRT");X(this,"width",2);X(this,"height",2);X(this,"preset",o0.balanced);X(this,"caps");X(this,"ao",null);X(this,"shafts",null);X(this,"ssr",null);X(this,"bloom");X(this,"exposure",new va);X(this,"comp");X(this,"debugMat",Rt(ba,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));X(this,"airs",[]);X(this,"sun",null);X(this,"sunColor",new ge(1,1,1));X(this,"shaftGain",1);X(this,"flare",1);X(this,"glareWorld",null);X(this,"glareAmt",0);X(this,"glareV",new ee);X(this,"hazeDensity",.03);X(this,"hazeScale",1.1);X(this,"preRender",[]);X(this,"debug",null);X(this,"fixedExposure",null);X(this,"viewEV",0);X(this,"sunUV",new ee);X(this,"sunTmp",new ee);X(this,"camera",null);X(this,"shaftResV",new et(1,1));this.settings=e;const a=new mn({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=a,a.toneMapping=gn,a.outputColorSpace=wn,a.shadowMap.enabled=!0,a.shadowMap.type=xn,a.shadowMap.autoUpdate=!1,a.autoClear=!0,a.setClearColor(0,1);const n=a.getContext(),r=typeof WebGL2RenderingContext<"u"&&n instanceof WebGL2RenderingContext;this.caps={webgl2:r,halfFloat:!!n.getExtension("EXT_color_buffer_half_float")||!!n.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:r?n.getParameter(n.MAX_SAMPLES):0}}setMergeHaze(){const t=we.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,t>0?this.hazeDensity*t:0)}setQuality(t){this.preset=t,this.build()}fit(t,e,a,n=1){let r=t*a,s=e*a;const u=this.preset.maxPixels,c=Math.min(1,Math.sqrt(u/(r*s)))*n;r=Math.max(2,Math.round(r*c)),s=Math.max(2,Math.round(s*c)),!(r===this.width&&s===this.height&&this.sceneRT)&&(this.width=r,this.height=s,this.renderer.setPixelRatio(1),this.renderer.setSize(r,s,!1),this.build())}build(){var i,l,f,h;const t=this.width,e=this.height,a=this.preset,n=Math.min(a.msaa,this.caps.maxSamples);this.caps.msaa=n,(i=this.sceneRT)==null||i.dispose();const r=new bn(t,e);r.type=yn,this.sceneRT=new I1(t,e,{type:so,format:No,count:2,samples:n,minFilter:G0,magFilter:G0,depthBuffer:!0,depthTexture:r,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const s=p=>[Math.max(2,Math.round(t*p)),Math.max(2,Math.round(e*p))];if((l=this.ao)==null||l.dispose(),this.ao=null,a.gtao!=="off"){const[p,d]=s(a.gtao==="half"?.5:1);this.ao=new ra(p,d)}(f=this.shafts)==null||f.dispose();const[u,c]=s(a.rayScale);if(this.shafts=new ga(u,c,a.steps,this.airs),(h=this.ssr)==null||h.dispose(),this.ssr=null,a.ssr!=="off"){const[p,d]=s(a.ssr==="half"?.5:1);this.ssr=new xa(p,d,a.ssr==="full"?40:28)}this.bloom?this.bloom.resize(t,e):this.bloom=new la(t,e),this.comp?this.comp.resize(t,e):this.comp=new da(t,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(t){this.airs=t,this.sceneRT&&this.build()}render(t,e,a){const n=this.renderer,r=this.settings();for(const h of this.preRender)h(n,t,e);this.camera=e,we.uExpTex.value=this.exposure.texture,n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(t,e);const s=this.sceneRT.depthTexture,u=this.sceneRT.textures[0],c=this.sceneRT.textures[1];let i=null;this.ao&&r.ao&&(this.ao.render(n,e,s,c),i=this.ao.rt.texture);let l=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(n,e,s,this.sun,this.sunColor,this.shaftGain)&&(l=this.shafts.rt.texture);let f=null;this.ssr&&r.reflections&&(this.ssr.render(n,e,u,s,c),f=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,u,c,i,l,f,s,e,this.shaftRes()),this.finishFrom(this.comp.merged.texture,a,r),n.setRenderTarget(null)}finishFrom(t,e,a){const n=this.renderer;if(this.bloom.render(n,t,this.width,this.height),this.exposure.render(n,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const r=this.debugMat.uniforms;let s=t;r.uMode.value=0,this.debug==="ao"&&this.ao?(s=this.ao.rt.texture,r.uMode.value=0):this.debug==="shafts"&&this.shafts?(s=this.shafts.rt.texture,r.uMode.value=2,r.uScale.value=1):this.debug==="g"?(s=this.sceneRT.textures[1],r.uMode.value=2,r.uScale.value=1):this.debug==="depth"?(s=this.sceneRT.depthTexture,r.uMode.value=1):this.debug==="ssr"&&this.ssr?(s=this.ssr.rt.texture,r.uMode.value=2):this.debug==="bloom"?(s=this.bloom.output,r.uMode.value=2,r.uScale.value=1):this.debug==="hdr"&&(s=this.sceneRT.textures[0],r.uMode.value=2,r.uScale.value=.3),r.tSrc.value=s,qt(n,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const r=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),s=r.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new ee(0,0,-1).applyQuaternion(this.camera.quaternion).dot(r)>0&&Math.abs(s.x)<.98&&Math.abs(s.y)<.98&&this.sunUV.set(s.x*.5+.5,s.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const r=this.glareWorld.clone().project(this.camera),s=this.glareWorld.clone().sub(this.camera.position),u=new ee(0,0,-1).applyQuaternion(this.camera.quaternion);s.dot(u)>0&&Math.abs(r.x)<.95&&Math.abs(r.y)<.95&&this.glareV.set(r.x*.5+.5,r.y*.5+.5,this.glareAmt)}this.comp.finish(n,t,this.bloom.output,this.exposure.texture,{glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:a.exposure+this.viewEV,bodycam:a.bodycam,sharp:a.sharpness,grain:a.grain?.019:0,time:e.time,tone:a.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(t,e){const a=this.renderer,n=this.settings();for(const f of this.preRender)f(a,t,e);a.setRenderTarget(this.sceneRT),a.setClearColor(0,1),a.clear(!0,!0,!0),a.render(t,e);const r=this.sceneRT.depthTexture,s=this.sceneRT.textures[0],u=this.sceneRT.textures[1];let c=null;this.ao&&n.ao&&(this.ao.render(a,e,r,u),c=this.ao.rt.texture);let i=null;this.shafts&&n.shafts&&this.sun&&this.shafts.render(a,e,r,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let l=null;return this.ssr&&n.reflections&&(this.ssr.render(a,e,s,r,u),l=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(a,s,u,c,i,l,r,e,this.shaftRes()),this.comp.merged.texture}}const _t=Math.PI/180;function Sa(o,t,e){const n=o.getTime()/864e5+24405875e-1-2451545,r=(280.46+.9856474*n)%360,s=(357.528+.9856003*n)%360*_t,u=(r+1.915*Math.sin(s)+.02*Math.sin(2*s))*_t,c=(23.439-4e-7*n)*_t,i=Math.asin(Math.sin(c)*Math.sin(u)),l=Math.atan2(Math.cos(c)*Math.sin(u),Math.cos(u)),h=((280.46061837+360.98564736629*n)%360+e)*_t-l,p=t*_t,d=Math.sin(p)*Math.sin(i)+Math.cos(p)*Math.cos(i)*Math.cos(h),v=Math.asin(d),g=Math.atan2(Math.sin(h),Math.cos(h)*Math.sin(p)-Math.tan(i)*Math.cos(p))+Math.PI;return{elevation:v/_t,azimuth:(g/_t%360+360)%360}}function Ma(o){const t=o.elevation*_t,e=o.azimuth*_t;return[Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t)]}function ka(o){const t=Math.max(o,1.5),e=1/(Math.sin(t*_t)+.15*Math.pow(t+3.885,-1.253)),n=[.115,.17,.27].map(s=>Math.exp(-s*e)),r=Math.max(...n);return[n[0]/r,n[1]/r,n[2]/r]}const za={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},p0={el:NaN,az:NaN},Ht={el:NaN,az:NaN};function c1(o){const t=za[o],e=Sa(new Date(t.when),Qn,Jn);t.el!==void 0&&t.az!==void 0&&(e.elevation=t.el,e.azimuth=t.az),o==="golden"&&Number.isFinite(Ht.el)&&Number.isFinite(Ht.az)&&(e.elevation=Ht.el,e.azimuth=Ht.az),Number.isFinite(p0.el)&&(e.elevation=p0.el),Number.isFinite(p0.az)&&(e.azimuth=p0.az);const a=Ma(e),n=new ee(a[0],a[1],a[2]).normalize(),r=ka(o==="golden"?Math.min(e.elevation,we.uSkyWarm.value>0?5.5:8.5):e.elevation),s=new ge(r[0],r[1],r[2]);return we.uSunDir.value.copy(n),we.uSunColor.value.copy(s),we.uSunIntensity.value=t.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),we.uSkyHorizon.value.setRGB(...t.horizon),we.uSkyMid.value.setRGB(...t.mid),we.uSkyZenith.value.setRGB(...t.zenith),we.uSkyGlow.value.setRGB(...t.glow),we.uSkyGround.value.setRGB(...t.ground),{preset:o,sun:e,dir:n,colour:s}}const Pa=`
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
}`,Ta=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,l1=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${Pa}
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
}`;function u1(o,t){const e={};o?e.MRT="1":e.ENVCOOL="1",t&&(e.DISC="1",e.MOUNTAINS="1");const a=o?l1:l1.replace("layout(location = 1) out highp vec4 gNormal;","");return new Uo({vertexShader:Ta,fragmentShader:a,defines:e,uniforms:{uSunDir:we.uSunDir,uSunColor:we.uSunColor,uSkyHorizon:we.uSkyHorizon,uSkyMid:we.uSkyMid,uSkyGain:o?we.uSkyGain:{value:1},uExpTex:we.uExpTex,uSkyZenith:we.uSkyZenith,uSkyGlow:we.uSkyGlow,uSkyGround:we.uSkyGround,uSkyWarm:we.uSkyWarm,uDisc:{value:60}},side:zn,depthWrite:!1,depthTest:!1,toneMapped:!1})}class Da{constructor(t){X(this,"dome");X(this,"cubeRT");X(this,"cubeCam");X(this,"capScene",new Wo);X(this,"pmrem");X(this,"envRT",null);this.renderer=t;const e=new _1(1,3);this.dome=new We(e,u1(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const a=new We(e,u1(!1,!1));a.frustumCulled=!1,this.capScene.add(a),this.cubeRT=new Sn(128,{type:so,generateMipmaps:!1}),this.cubeCam=new Mn(.1,10,this.cubeRT),this.pmrem=new kn(t)}refreshEnvironment(t){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,t.environment=e.texture}follow(t){this.dome.position.copy(t.position),this.dome.scale.setScalar(100)}}function Aa(){const o=e1.shadowmap_pars_fragment;if(o.includes("PILOT_PCSS"))return;const t=`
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
float getShadowOrig(`;e1.shadowmap_pars_fragment=o.replace("float getShadow(",t)}function Ca(o,t,e,a){const n=a??M0,r=a??Zn,s=new ee((n.x0+n.x1)/2,2,(n.z0+n.z1)/2);o.target.position.copy(s),o.target.updateMatrixWorld();const u=s.clone().addScaledVector(t,200);o.position.copy(u),o.updateMatrixWorld();const c=o.shadow.camera;c.position.copy(u),c.lookAt(s),c.updateMatrixWorld(!0);const i=c.matrixWorldInverse.copy(c.matrixWorld).invert(),l=[n.x0-3,n.x1+3],f=[n.z0-3,n.z1+3];let h=1/0,p=-1/0,d=1/0,v=-1/0;const g=new ee;for(const O of l)for(const N of f)for(const U of[a?-4:-.5,8])g.set(O,U,N).applyMatrix4(i),h=Math.min(h,g.x),p=Math.max(p,g.x),d=Math.min(d,g.y),v=Math.max(v,g.y);let m=1/0,S=-1/0;for(const O of[r.x0,r.x1])for(const N of[r.z0,r.z1])for(const U of[a?-4:-1,14])g.set(O,U,N).applyMatrix4(i),m=Math.min(m,-g.z),S=Math.max(S,-g.z);c.left=h,c.right=p,c.bottom=d,c.top=v,c.near=Math.max(.5,m-5),c.far=S+5,c.updateProjectionMatrix();const b=p-h,k=v-d,P=e/Math.max(b,k),y=Math.min(e,Math.max(256,Math.ceil(b*P/64)*64)),T=Math.min(e,Math.max(256,Math.ceil(k*P/64)*64));o.shadow.mapSize.set(y,T),o.shadow.map&&(o.shadow.map.dispose(),o.shadow.map=null);const A=c.far-c.near,ce=Math.max(b,k)/e;return o.shadow.bias=-.05/A,o.shadow.normalBias=ce*2.6,o.shadow.radius=1,we.uPcss.value.set(A,ce,2*Math.tan(.265*Math.PI/180),14),{range:A,texelM:ce}}const f1="villacana-pilot-settings-v2";class h1{constructor(t={}){X(this,"value");X(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(f1)??"{}")}catch{}this.value={...i1,...e,...t},this.value.quality in o0||(this.value.quality=i1.quality)}set(t,e){if(this.value[t]!==e){this.value[t]=e;try{localStorage.setItem(f1,JSON.stringify(this.value))}catch{}for(const a of this.listeners)a(this.value,t)}}on(t){this.listeners.push(t)}static defaultQuality(t){return t?"performance":"balanced"}}const Nt=.5,e0=Ct.steps.end+.65;function Ea(o,t){const e=[],a=([he,te],se)=>[he,se,te],n=(he,te,se)=>a(re(o,he,te),se),r=(he,te,se)=>a(re(t,he,te),se),s=Ct.steps.width/2,u=Ct.steps.risers[0],c=Ct.steps.end,i=d0.planter.ring,l=a(i[5],0),f=a(i[4],0),h=a(i[3],0),p=n(u,-s,0),d=n(c,-s,Nt),v=n(e0,-s,Nt),g=n(e0,s,Nt),m=r(qe.end,qe.across[1],Nt),S=r(qe.end,1.05,Nt),b=[-139.4,Nt,99.8],k=[-141.1,0,99.8],P=n(e0+1.6,-s,0),y=(he,te,se,ke)=>e.push([he,te,se],[he,se,ke]);y(p,d,b,l),e.push([l,b,f],[f,b,h]),e.push([h,b,S]),y(d,v,k,b),e.push([v,P,k],[k,S,b]);const T=a(K0(Qe,-1),Fe(Qe)),A=34.18,ce=a(K0(A,-1),Fe(A)),O=a(K0(A,-1.45),0);e.push([k,T,S],[k,O,T],[T,O,ce]),y(h,S,m,r(.62,qe.across[1],0));const N=n(c,s,Nt),U=n(e0,1.6,0);y(d,N,g,v),y(v,g,n(e0+1.6,s,0),P),y(N,g,U,n(u,s,0)),e.push([g,U,n(e0+1.6,s,0)]);const pe=e.map(([he,te,se])=>{const ke=te[0]-he[0],De=te[2]-he[2],xe=se[0]-he[0],Se=se[2]-he[2],C=ke*Se-De*xe,Q=te[1]-he[1],me=se[1]-he[1],ve=(De*me-Q*Se)/C,oe=(Q*xe-ke*me)/C,M=Math.hypot(ve,1,oe),I=[ve/M,1/M,oe/M];return{a:he,b:te,c:se,dx:ke,dz:De,ex:xe,ez:Se,det:C,normal:I}});return{height(he,te){if(!(he<-146||he>-135||te<87||te>102))for(const{a:se,b:ke,c:De,dx:xe,dz:Se,ex:C,ez:Q,det:me}of pe){const ve=((he-se[0])*Q-(te-se[2])*C)/me,oe=((te-se[2])*xe-(he-se[0])*Se)/me;if(ve>=-1e-8&&oe>=-1e-8&&ve+oe<=1+1e-8)return(1-ve-oe)*se[1]+ve*ke[1]+oe*De[1]}},draw(he){for(const{a:te,b:se,c:ke,det:De,normal:xe}of pe){const Se=C=>he.vertex(C,xe,C[0],C[2]);he.tri(Se(te),Se(De<0?se:ke),Se(De<0?ke:se))}}}}function k0(o,t,e,a){const n=t.map(([r,s,u])=>[r,a??s-e,u]);if(n.some((r,s)=>!(r[1]<t[s][1])))throw Error("Slab needs positive thickness");o.quad(...t),o.quad(n[3],n[2],n[1],n[0]);for(let r=0;r<4;r++){const s=(r+1)%4;o.quad(n[r],n[s],t[s],t[r])}}function eo(o,t){if(t.length<2)throw Error("Sweep needs at least two sections");const e=t.length-1;for(let f=1;f<=e;f++){const h=t[f-1],p=t[f];for(let d=0;d<4;d++){const v=(d+1)%4;o.quad(h[d],h[v],p[v],p[d])}}const[a,n,r,s]=t[0];o.quad(s,r,n,a);const[u,c,i,l]=t[e];o.quad(u,c,i,l)}function d1(o,t){eo(o,t.map(({left:e,right:a,base:n,top:r})=>{if(!(r>n)||e[0]===a[0]&&e[1]===a[1])throw Error("Wall needs positive height and width");return[[e[0],n,e[1]],[e[0],r,e[1]],[a[0],r,a[1]],[a[0],n,a[1]]]}))}function Po(o,t,e,a,n,r=[]){if(!(a>e))throw Error("Wall needs positive thickness");const s=[n,...r].map((f,h)=>{const p=f[0],d=f.at(-1);d&&p[0]===d[0]&&p[1]===d[1]&&(f=f.slice(0,-1));const v=X0(f);if(!v)throw Error("Empty wall contour");return v>0==(h===0)?f:[...f].reverse()}),u=([f,h],p)=>{const[d,v]=re(t,f,p);return[d,h,v]},c=s.map(f=>f.map(([h,p])=>new et(h,p))),i=L1.triangulateShape(c[0],c.slice(1)),l=s.flat();for(const f of[-1,1]){const h=o.vertexCount,p=[t.cx*f,0,t.cz*f];for(const d of l)o.vertex(u(d,f<0?e:a),p,...d);for(const[d,v,g]of i)f>0?o.tri(h+d,h+v,h+g):o.tri(h+d,h+g,h+v)}for(const f of s)f.forEach((h,p)=>{const d=f[(p+1)%f.length];o.quad(u(h,e),u(d,e),u(d,a),u(h,a))})}class Ge{constructor(){X(this,"pos",[]);X(this,"nor",[]);X(this,"uv",[]);X(this,"idx",[]);X(this,"seeds",[]);X(this,"seed",0);X(this,"extra",{});X(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(t,e){this.extra[t]||(this.extra[t]=new Array(this.vertexCount*e).fill(0),this.extraSize[t]=e)}vertex(t,e,a,n,r){const s=this.vertexCount;this.pos.push(t[0],t[1],t[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(a,n),this.seeds.push(this.seed);for(const u of Object.keys(this.extra)){const c=this.extraSize[u],i=r&&r[u]?r[u]:new Array(c).fill(0);for(let l=0;l<c;l++)this.extra[u].push(i[l])}return s}tri(t,e,a){this.idx.push(t,e,a)}quad(t,e,a,n,r=0,s=0,u){const c=p1(t,e,n),i=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),l=Math.hypot(n[0]-t[0],n[1]-t[1],n[2]-t[2]),f=this.vertex(t,c,r,s,u),h=this.vertex(e,c,r+i,s,u),p=this.vertex(a,c,r+i,s+l,u),d=this.vertex(n,c,r,s+l,u);this.tri(f,h,p),this.tri(f,p,d)}quadUV(t,e,a,n,r,s,u,c){const i=p1(t,e,n),l=this.vertex(t,i,r[0],r[1]),f=this.vertex(e,i,s[0],s[1]),h=this.vertex(a,i,u[0],u[1]),p=this.vertex(n,i,c[0],c[1]);this.tri(l,f,h),this.tri(l,h,p)}box(t,e,a,n,r,s){this.quad([t,e,s],[n,e,s],[n,r,s],[t,r,s],t,e),this.quad([n,e,a],[t,e,a],[t,r,a],[n,r,a],-n,e),this.quad([n,e,s],[n,e,a],[n,r,a],[n,r,s],s,e),this.quad([t,e,a],[t,e,s],[t,r,s],[t,r,a],-a,e),this.quad([t,r,s],[n,r,s],[n,r,a],[t,r,a],t,-s),this.quad([t,e,a],[n,e,a],[n,e,s],[t,e,s],t,a)}obox(t,e,a,n,r,s,u,c){const i=-n,l=a,f=r/2,h=s/2,p=(b,k)=>[t+a*b+i*k,e+n*b+l*k],d=p(-f,-h),v=p(f,-h),g=p(f,h),m=p(-f,h),S=(b,k)=>this.quad([b[0],u,b[1]],[k[0],u,k[1]],[k[0],c,k[1]],[b[0],c,b[1]],0,u);S(v,d),S(g,v),S(m,g),S(d,m),this.quad([d[0],c,d[1]],[m[0],c,m[1]],[g[0],c,g[1]],[v[0],c,v[1]],0,0)}horizontal(t,e,a=!0,n,r=[]){const s=[...t];for(const h of r)s.push(...h);const u=t.map(h=>new et(h[0],h[1])),c=r.map(h=>h.map(p=>new et(p[0],p[1]))),i=L1.triangulateShape(u,c),l=a?[0,1,0]:[0,-1,0],f=this.vertexCount;for(const h of s){const p=n?n(h[0],h[1]):[h[0],h[1]];this.vertex([h[0],e,h[1]],l,p[0],p[1])}for(const h of i){const p=s[h[0]],d=s[h[1]],v=s[h[2]];(d[0]-p[0])*(v[1]-p[1])-(d[1]-p[1])*(v[0]-p[0])<0===a?this.tri(f+h[0],f+h[1],f+h[2]):this.tri(f+h[0],f+h[2],f+h[1])}}merge(t){const e=this.vertexCount;this.pos.push(...t.pos),this.nor.push(...t.nor),this.uv.push(...t.uv),this.seeds.push(...t.seeds);for(const a of t.idx)this.idx.push(a+e)}build(){const t=new Gt;t.setAttribute("position",new He(this.pos,3)),t.setAttribute("normal",new He(this.nor,3)),t.setAttribute("uv",new He(this.uv,2)),t.setAttribute("aSeed",new He(this.seeds,1));for(const e of Object.keys(this.extra))t.setAttribute(e,new He(this.extra[e],this.extraSize[e]));return t.setIndex(this.vertexCount>65535?new F1(this.idx,1):new j1(this.idx,1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}}function p1(o,t,e){const a=t[0]-o[0],n=t[1]-o[1],r=t[2]-o[2],s=e[0]-o[0],u=e[1]-o[1],c=e[2]-o[2];let i=n*c-r*u,l=r*s-a*c,f=a*u-n*s;const h=Math.hypot(i,l,f)||1;return i/=h,l/=h,f/=h,[i,l,f]}const Ra=`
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
`,qa=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,Ga=`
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
`;function je(o){const t={color:16777215,roughness:1,metalness:0,...o.params??{}},e=o.physical?new Pn({...t,clearcoat:1}):new Tn(t);return e.shadowSide=s0,e.onBeforeCompile=a=>{if(a.uniforms.uTime=we.uTime,a.uniforms.uWind=we.uWind,a.uniforms.uSunDir=we.uSunDir,a.uniforms.uSunColor=we.uSunColor,a.uniforms.uBounce=we.uBounce,a.uniforms.uProbeOn=we.uProbeOn,a.uniforms.uProbeA=we.uProbeA,a.uniforms.uProbeB=we.uProbeB,a.uniforms.uProbeC=we.uProbeC,a.uniforms.uProbeD=we.uProbeD,a.uniforms.uProbeOrigin=we.uProbeOrigin,a.uniforms.uProbeSize=we.uProbeSize,a.uniforms.uPcss=we.uPcss,a.uniforms.uFlash=we.uFlash,a.uniforms.uCoverA=we.uCoverA,a.uniforms.uCoverB=we.uCoverB,a.uniforms.uGroundBounce=we.uGroundBounce,a.uniforms.uSkyWarm=we.uSkyWarm,o.uniforms)for(const r of Object.keys(o.uniforms))a.uniforms[r]=o.uniforms[r];a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${qa}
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
 #endif`);let n=a.fragmentShader;n=n.replace("#include <common>",`#include <common>
${Ra}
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
      #endif`),n=n.replace("#include <lights_fragment_maps>",Ga),n=n.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${o.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${o.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),n=n.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${o.translucency||o.key==="foliagecore"?" + 2.0":""}, ${o.transparent?"0.0":"g_sunVis"});`),a.fragmentShader=n},e.customProgramCacheKey=()=>o.key,e}function nt(o){let t=o>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function u0(o){let t=2166136261;for(let e=0;e<o.length;e++)t^=o.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function D(o,t,e){return t+(e-t)*o()}const n0=tt(dt.axis.origin,dt.axis.along),r0=(o,t)=>Ne(n0,o,t),z0=(o,t)=>re(n0,o,t),$1=30,Ia=tt(yt.foot,[yt.toward[0]-yt.foot[0],yt.toward[1]-yt.foot[1]]),Y1=o=>re(Ia,$1,-o),ro=r0(...Y1(0))[0],g0=[[2,.85],[6.4,.95],[dt.slot,.57],[dt.crossing,.57],[ro,.6]];function v0(o){for(let t=1;t<g0.length;t++){const[e,a]=g0[t-1],[n,r]=g0[t];if(o<=n)return a+(r-a)*Math.max(0,(o-e)/(n-e))}return .6}function _a(o,t){const[e,a]=r0(o,t);return e>=2&&e<ro&&Math.abs(a)<1.15?v0(e):void 0}function La(o,t){const[e,a]=r0(o,t);return e>=2.2&&e<ro+.35&&Math.abs(a)<(e<=11.45?.78:.69)}function To(o,t){const[e,a]=r0(o,t);return e<25.6&&Math.abs(a)<2.3}function Fa(o,t){const[e,a]=r0(o,t);return e>14&&e<25.7&&a>0&&a<2.25}function ja(o,t){const[e,a]=r0(o,t);return a>0&&a<1.25&&(Math.abs(e-17.48)<.93&&a>.67||Math.abs(e-22.83)<.86&&a>.54)}function Do(o){const t=o.map(e=>e.length);return()=>o.forEach((e,a)=>{e.length=t[a]})}function Ce(o,t,e){const[a,n]=z0(o,t);return new ee(a,e,n)}const gt=o=>[o.x,o.y,o.z];function Oe(o,t,e,a,n=a,r=6){const s=e.clone().sub(t).normalize(),u=s.clone().cross(Math.abs(s.y)>.9?new ee(1,0,0):new ee(0,1,0)).normalize(),c=s.clone().cross(u),i=l=>u.clone().multiplyScalar(Math.cos(l*2*Math.PI/r)).addScaledVector(c,Math.sin(l*2*Math.PI/r));for(let l=0;l<r;l++){const f=i(l),h=i(l+1);if(r>=6&&a>=.01)for(const[p,d,v]of[[t,a,-1],[e,n,1]]){const g=gt(s.clone().multiplyScalar(v)),m=o.vertex(gt(p),g,0,0),S=b=>o.vertex(gt(p.clone().addScaledVector(b,d)),g,b.dot(u)*d,b.dot(c)*d);o.tri(m,S(v>0?f:h),S(v>0?h:f))}o.quad(gt(t.clone().addScaledVector(f,a)),gt(t.clone().addScaledVector(h,a)),gt(e.clone().addScaledVector(h,n)),gt(e.clone().addScaledVector(f,n)))}}const v1=new ee(0,1,0),wt=(o,t,e)=>new ee(t*Math.cos(o),e,t*Math.sin(o));function Na(o,t){const e=nt(3090),a=new Ge,n=t("bark");function r(d,v,g,m,S,b,k,P=2){const y=wt(v+Math.PI/2,1,0),T=wt(v,g,S);a.seed=k;const A=y.clone().multiplyScalar(8e-4);let ce=[d.clone().sub(A),d,d.clone().add(A)];for(let O=1;O<=P;O++){const N=O/P,U=d.clone().addScaledVector(T,N).addScaledVector(v1,-b*N*N),pe=m*(.035+.965*Math.sin(N*Math.PI)**.64),he=U.clone().addScaledVector(v1,-.24*pe),te=[he.clone().addScaledVector(y,-pe),U,he.clone().addScaledVector(y,pe)];for(let se=0;se<2;se++)a.quadUV(gt(ce[se]),gt(te[se]),gt(te[se+1]),gt(ce[se+1]),[se/2,(O-1)/P],[se/2,N],[(se+1)/2,N],[(se+1)/2,(O-1)/P]);ce=te}}function s(d,v,g){Oe(n,d,v,.005,.0015,3);const m=e()*.5;for(let S=0;S<11;S++){const b=S*2.4+v.x*.9;r(d.clone().lerp(v,S/10),b,.06+e()*.085,.023+e()*.025,.035+e()*.086,.045+e()*.075,m+.18*e())}if(g&&e()<.34)for(let S=0;S<6;S++)r(v,S*1.047,.044,.03,.055+e()*.029,.025,g)}function u(d,v,g,m,S,b=0){const k=Ce(d,v,g);for(let P=0;P<8;P++){const y=P*2.4+d,T=k.clone().add(wt(y,S*.58,m*(.34+e()*.31)));Oe(n,k,T,.017,.006,5);for(let A=0;A<5;A++){const ce=y+A*.91-1.82,O=T.clone().add(wt(ce,S*(.34+e()*.45),m*(.08+e()*.35)));s(T,O,b)}}}for(let d=11.82;d<25.6;d+=.245+e()*.1)u(d,-1.245,.678,.48+.22*e(),.235);for(const[d,v,g]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const m=Ce(d,-1.76,.67);for(let S=-2;S<=2;S++){const b=m.clone().lerp(Ce(d+S*.38,-1.68,.69+v),.62),k=Ce(d+S*.43,-1.63+e()*.21,.67+v+e()*.37);Oe(n,m,b,.026,.017),Oe(n,b,k,.018,.009);for(let P=0;P<8;P++){const y=k.clone().lerp(b,e()**2),T=y.clone().add(wt(2.4*P,.19+e()*.24,e()*.45-.12));Oe(n,y,T,.009,.004,4);for(let A=0;A<4;A++)s(T,T.clone().add(wt(A*1.57,.12+e()*.15,e()*.43-.22)),g)}}}for(const d of[19.13,23.93,24.33]){const v=Ce(d,-1.36,1.43+e()*.35);Oe(n,Ce(d+.09,-1.39,.67),v,.038,.023);for(let g=0;g<23;g++)r(v,g*2.4,.3+e()*.25,.058,.26+e()*.48,.14+g*.04,.735,8)}for(const[d,v]of[[18.92,3.74],[19.5,3.24],[20.24,3.12]]){const g=Ce(d,-2.25,v);Oe(t("palmBark"),Ce(d-.19,-2.53,0),g,.17,.099,10);for(let m=0;m<10;m++){const S=m*2.4+d,b=g.clone().add(wt(S,.46,.76-m*.059));Oe(t("palmBark"),g,b,.045,.022),r(b,S,1.18+e()*1.02,.27+e()*.13,1.42-m*.091,.77+e()*.64,.44+e()*.18,14)}}const c=Ce(7.5,-1.83,2.36);Oe(t("palmBark"),Ce(7.26,-1.85,1.37),c,.165,.121,9);for(let d=0;d<17;d++){const v=d*2.4,g=c.clone().add(wt(v,.48,.71-d*.056));Oe(n,c,g,.026,.015);for(let m=-8;m<=8;m++)r(g,v+m*.123,.69-.003*m*m,.047,.75-d*.044,.25+e()*.31,.33+e()*.29,4)}for(let d=6.57;d<8.82;d+=.31)u(d,-1.3,1.38,.19,.24,.81);const i=Ce(11.84,-1.54,1.31);Oe(t("palmBark"),Ce(11.82,-1.54,.684),i,.14,.109,9);for(let d=0;d<19;d++){const v=d*2.4,g=.63+.15*e(),m=.95-.032*d;let S=i;for(let b=1;b<=20;b++){const k=b/20,P=i.clone().add(wt(v,g*k,m*k-.38*k*k));if(Oe(n,S,P,.009,.007,3),b>=3)for(const y of[-1,1])r(P,v+y*1.12,.176*Math.sin(k*2.99),.011,.088,.045,.24);S=P}}for(const d of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])u(d,-1.45,.68,.9+.47*e(),.42,d<13?.81:.91);const l=Ce(13.43,2.26,2.57);Oe(n,Ce(13.75,2.33,0),l,.133,.085,9);const f=[Ce(13.04,2.37,3.15),Ce(13.79,2.13,2.96),Ce(13.39,1.76,3.34)];for(const d of f)Oe(n,l,d,.078,.051,9);for(let d=0;d<13;d++){const v=f[d%3],g=v.clone().add(wt(d*2.4,.23+e()*.23,.04+e()*.2)),m=g.clone().add(wt(d*2.4+.38,.39+e()*.64,.11+e()*.84));Oe(n,v,g,.042,.03),Oe(n,g,m,.03,.013);for(let S=0;S<12;S++){const b=m.clone().add(wt(S*2.4,.52,e()*.83-.31));Oe(n,m,b,.014,.004,4);for(let k=0;k<6;k++)s(b,b.clone().add(wt(k,.28,e()*.55-.26)),0)}}const h=je({key:"W1-garden",translucency:!0,surface:`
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
}`});h.side=s0;const p=new We(a.build(),h);p.name="W1-garden",p.castShadow=p.receiveShadow=!0,o.add(p)}const m1=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],Wa=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],X1=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],Ho=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],$o=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],Yo=Wa;function io(o){const[t,e,a,n]=Bn(o);return(r,s,u=0)=>{if(r<t-u||r>a+u||s<e-u||s>n+u)return!1;if(Ut(r,s,o))return!0;if(u>0){for(let c=0,i=o.length-1;c<o.length;i=c++)if(B1(r,s,...o[i],...o[c])<u)return!0}return!1}}const Ua=io(Yo),Va=io(Ho),Ba=io(X1),Oa=io($o);function Ao(o,t){return Ba(o,t)||Oa(o,t)}function Ha(){const o=document.createElement("canvas");o.width=2048,o.height=1024;const t=o.getContext("2d");t.fillStyle="black",t.fillRect(0,0,2048,1024);const e=1024/24;function a(s,u){t.beginPath();for(const[c,i]of s)t.lineTo(c,i);t.closePath(),t.fillStyle=u,t.fill()}function n(s,u){t.strokeStyle=u,t.lineWidth=s,t.stroke()}for(const[s,u,c,i,l]of[[0,-189,8,Yo,X1],[1024,-141,80,Ho,$o]]){if(t.save(),t.beginPath(),t.rect(s,0,1024,1024),t.clip(),t.setTransform(e,0,0,e,s-u*e,-c*e),t.lineJoin="round",!s){const f=Qo.surfaces.find(h=>h.id==="north-pool-lawn");a(f.outline,"#004000");for(const h of Qo.surfaces)if(h.finish==="crazy-paving"){h.outline&&a(h.outline,"#400000");for(const p of h.lines??[]){t.beginPath();for(const[d,v]of p)t.lineTo(d,v);n(h.width,"#400000")}}}a(l,"#00ff00"),n(.1,"rgba(0,255,115,0.42)"),a(i,"#ffff00"),n(.055,"#00ff00"),t.globalCompositeOperation="lighter";for(let f=0;f<8;f++)n(.72+f*.03,"#00000e");t.restore()}const r=new Vo(o);return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=G0,r}const[ho,g1]=Wt.gateway.points,P0=tt(Wt.lane.from,[Wt.lane.to[0]-Wt.lane.from[0],Wt.lane.to[1]-Wt.lane.from[1]]),E0=tt(ho,[g1[0]-ho[0],g1[1]-ho[1]]),K1=-Ne(E0,P0.ox,P0.oz)[1]/(E0.cx*P0.ax+E0.cz*P0.az),Xe=tt(re(P0,K1,0),[E0.cx,E0.cz]),Ke=tt(yt.foot,[yt.toward[0]-yt.foot[0],yt.toward[1]-yt.foot[1]]),Te=.6,it=yt.end,Yt=yt.risers,{foot:po,toward:w1}=Ct.steps,_0=tt(po,[w1[0]-po[0],w1[1]-po[1]]),bt=tt(q0.axis.origin,q0.axis.along),Xo={id:"elena-south",name:"Calle Elena (south)",pts:[q0.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},Lt=tt(qe.foot,[qe.toward[0]-qe.foot[0],qe.toward[1]-qe.foot[1]]),Z1=Ea(_0,Lt),Ko=15.8,w0=[-154.45,99.4],to=re(Lt,Ko,0),Be=tt(w0,[to[0]-w0[0],to[1]-w0[1]]),pt=Math.hypot(to[0]-w0[0],to[1]-w0[1]),Q1={id:"eva-west",name:"Calle Eva",pts:[Xo.pts[3],qe.foot,re(Lt,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},St=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[Wt.lane.from,Wt.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},Xo,{id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],w0],hw:.85,front:2.3,walk:[0,99],kind:2},Q1],Ie=tt(vt.frame.origin,vt.frame.along),ht=vt.frame.length,Pe=vt.frame.halfWidth,ze=vt.level.rise,R0=ze+2.65,Z0=.087,oo=.94,x0=.94,Zo=vt.doors.map(o=>{const t=Math.max(o.along,vt.level.rampLength+x0+.26+o.width/2),e=o.width/2+.26+x0/2;return{...o,along:t,bays:[t-e,t+e]}});function Co(o,t,e=0){return Math.abs(t)<=Pe+oo-e&&Zo.some(a=>a.side*t>0&&a.bays.some(n=>Math.abs(n-o)<x0/2-e))}const U0=Jt.points.map(([o,t])=>Ne(Ie,o,t)),Ye={a0:ht,a1:(U0[0][0]+U0[1][0])/2,hw:Math.abs(U0[0][1]-U0[1][1])/2},$a={a0:-1.6},at={a0:Ye.a1,a1:Ye.a1+5,hw:1.7,path:.95},$e=tt([-170.75,68.45],[.3,.954]),xt=1.15,rt=7.4,Le=1.45,Pt=Te+2.85,Eo=[-176.66,20.09],Ro=[-128.57,91.95],Ya=-.16,Me={x0:-185,x1:-168.3,z0:10.6,z1:29.4},st=[{id:"walk-apron",f:Ie,a0:$a.a0,a1:.02,c0:-Pe,c1:Pe,kind:1,y:0},{id:"walkway",f:Ie,a0:0,a1:ht,c0:-Pe,c1:Pe,kind:2,y:ze},{id:"walk-court",f:Ie,a0:Ye.a0,a1:Ye.a1,c0:-Ye.hw,c1:Ye.hw,kind:2,y:ze},{id:"miguel",f:$e,a0:0,a1:rt,c0:-Le,c1:Le,kind:2,y:Te},{id:"junction",f:tt([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:Ie,a0:at.a0,a1:at.a1-.5,c0:-.95,c1:at.path,kind:1,y:ze},{id:"miguel-return",f:Be,a0:-.25,a1:pt,c0:-1.27,c1:1.27,kind:2,y:Te}];function Xa(o,t){if(o<0)return 0;const{rampAcross:e,rampLength:a,risers:n}=vt.level;return t>e[0]?Math.min(1,o/a)*ze:ze*n.filter(r=>o>=r).length/n.length}function Ka(o,t){return o<0?0:o>=qe.end?.5+(Te-.5)*Math.min(1,(o-qe.end)/(Ko-qe.end)):t>=qe.across[0]&&t<=qe.across[1]?.5*qe.risers.filter(e=>o>=e).length/qe.risers.length:.5*o/qe.end}function J1(o,t){const e=_a(o,t);if(e!==void 0)return e;const a=On(o,t);if(a!==void 0)return a;const[n,r]=Ne(Ie,o,t);if(n>=0&&n<=ht&&Math.abs(r)<=Pe)return Xa(n,r);if(Co(n,r))return ze+Z0;if(n>ht&&n<=Ye.a1&&Math.abs(r)<=Ye.hw||n>Ye.a1&&n<=at.a1+.3&&Math.abs(r)<=at.hw+.3)return ze;const[s,u]=Ne(_0,o,t);if(s>=0&&s<=Ct.steps.end&&Math.abs(u)<=Ct.steps.width/2)return Nt*Ct.steps.risers.filter(m=>s>=m).length/Ct.steps.count;const c=Z1.height(o,t);if(c!==void 0)return c;const[i,l]=Ne(Ke,o,t);if(i>0&&Math.abs(l)<2.2)return i>=it?Te:l>=yt.across[0]?Te*Yt.filter(m=>i>=m).length/Yt.length:Te*i/it;const[f,h]=Ne(Lt,o,t);if(f>=0&&f<Ko+1.1&&Math.abs(h)<1.1)return Ka(f,h);const[p,d]=Ne(Be,o,t);if(p>-.5&&p<=pt&&Math.abs(d)<1.4)return Te;const[v,g]=Ne($e,o,t);return v>-1&&v<rt+1&&Math.abs(g)<2||Xt(St[4],o,t).d<2?Te:0}function Xt(o,t,e){let a={d:1/0,s:0,side:0},n=0;for(let r=0;r+1<o.pts.length;r++){const s=o.pts[r],u=o.pts[r+1],c=u[0]-s[0],i=u[1]-s[1],l=Math.hypot(c,i);let f=((t-s[0])*c+(e-s[1])*i)/(l*l);f=Math.max(0,Math.min(1,f));const h=s[0]+c*f,p=s[1]+i*f,d=Math.hypot(t-h,e-p);d<a.d&&(a={d,s:n+f*l,side:Math.sign(c*(e-s[1])-i*(t-s[0]))}),n+=l}return a}function ft(o,t,e,a=0){const[n,r]=Ne(o.f,t,e);return n>=o.a0-a&&n<=o.a1+a&&r>=o.c0-a&&r<=o.c1+a}function At(o,t,e,a,n){return[re(o,t,a),re(o,e,a),re(o,e,n),re(o,t,n)]}function Za(o,t){const e=[];for(let a=0;a+1<o.pts.length;a++){const n=o.pts[a],r=o.pts[a+1],s=r[0]-n[0],u=r[1]-n[1],c=Math.hypot(s,u),i=s/c,l=u/c,f=-l*t,h=i*t,p=.02;if(e.push([[n[0]-i*p+f,n[1]-l*p+h],[r[0]+i*p+f,r[1]+l*p+h],[r[0]+i*p-f,r[1]+l*p-h],[n[0]-i*p-f,n[1]-l*p-h]]),a>0){const d=[];for(let v=0;v<16;v++){const g=v/16*Math.PI*2;d.push([n[0]+Math.cos(g)*t,n[1]+Math.sin(g)*t])}e.push(d)}}return e}const Qa=new Tt(Ie.ox,Ie.oz,Ie.ax,Ie.az),en=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function x1(o=new ge(1,1,1),t="stucco"){return je({key:t,uniforms:{uTint:{value:o},uWalkF:{value:Qa},uStains:we.uStains},surface:en+`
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
}`})}function Ja(){return je({key:"painted",surface:en+`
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
}`})}const tn=`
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
`;function es(o){return je({key:"ground",physical:!0,uniforms:{...o,uPoolPlan:{value:Ha()}},surface:tn+jn+Un+`
uniform vec4 uLaneA[16]; uniform vec4 uLaneB[16];
uniform vec4 uGateway, uEva, uSouth;
uniform vec4 uRectA[8]; uniform vec4 uRectB[8]; uniform vec4 uRectC[8];
uniform vec4 uMatA[4];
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
  vec2 laneAxis = normalize(uLaneA[1].zw - uLaneA[1].xy);
  vec2 delta = p - uLaneA[1].xy;
  vec2 grid = vec2(dot(delta,laneAxis), dot(delta,vec2(-laneAxis.y,laneAxis.x)));
  float clayEdge = 10.0;
  float apronEdge = 10.0;
  float best = 9.0;
  for (int i = 0; i < 16; i++) {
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
  for (int i = 0; i < 8; i++) {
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
  vec2 riseStart = p-uLaneA[4].xy;
  vec2 uphill = normalize(uLaneA[4].zw-uLaneA[4].xy);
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
    kind=eva.x<${Ae(Ee.ramp.end)} && eva.y>=${Ae(Ee.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${Ae(Ee.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${Ae(dt.miguelInset)};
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
    float pitch = upperEva ? ${Ae(Ee.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${Ae(dt.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${Ae(dt.aggregate)} : 0.115;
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
  for (int i = 0; i < 4; i++) {
    if (uMatA[i].z <= 0.0) continue;
    vec2 q = p - uMatA[i].xy;
    float ca = cos(uMatA[i].w), sa = sin(uMatA[i].w);
    vec2 m = vec2(ca * q.x + sa * q.y, -sa * q.x + ca * q.y);
    vec2 hlf = vec2(uMatA[i].z, i == 0 ? 0.6 : uMatA[i].z * 0.86);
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
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function ts(o="terracotta"){return je({key:o,surface:tn+`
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
}`})}function os(){return je({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function ns(){return je({key:"roof",surface:`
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
}`})}function V0(o=new ge(.28,.14,.07),t="timber"){return je({key:t,physical:!0,uniforms:{uTone:{value:o}},surface:`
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
}`})}function qo(o,t){return je({key:t,uniforms:{uIron:{value:o}},surface:`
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
}`})}function as(){return je({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function ss(){const o=je({key:"awning",surface:`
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
}`});return o.side=s0,o}function vo(o="leaves",t=.55){const e=je({key:o,translucency:!0,uniforms:{uLeafRough:{value:t}},vertexBegin:`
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
}`});return e.side=s0,e}function b1(o=new ge(.2,.15,.11),t="bark"){return je({key:t,uniforms:{uBark:{value:o}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function rs(){return je({key:"pot",surface:`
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
}`})}function no(o=null,t=new ge(.78,.78,.74),e="ceramic"){return je({key:e,physical:!0,params:o?{map:o}:{},uniforms:{uCer:{value:t}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function is(){return je({key:"coping",surface:`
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
}`})}function cs(){return je({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function ls(){return je({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function us(){return je({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function fs(){return je({key:"water",physical:!0,surface:`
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
}`})}function hs(){return je({key:"pooltile",physical:!0,surface:`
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
}`})}function y1(o=6){return je({key:"lanternglass",uniforms:{uGlow:{value:o}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function ds(){const o=je({key:"lanternpane",transparent:!0,surface:`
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
}`});return o.transparent=!0,o.depthWrite=!1,o.side=s0,o}function f0(o,t){return je({key:t,uniforms:{uCloth:{value:o}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function ps(){return je({key:"coir",surface:`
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
}`})}function vs(){return je({key:"soilmound",surface:`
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
}`})}const Go=.026,on=46,$t=on*Go/2;function ms(o,t){const e=document.createElement("canvas");e.width=1536,e.height=192;const a=e.getContext("2d");a.fillStyle="#151814",a.fillRect(0,0,1536,192),a.fillStyle="#fff4db",a.textAlign="center",a.font="156px serif";const n=new Vo(e);n.colorSpace=N1;const r=no(n,new ge(.95,.94,.89),"W1-letters"),s=[],u=[],c=[];let i=13.21,l=0;for(const p of"CALLE DE MIGUEL"){if(p===" "){i-=.09;continue}a.fillText(p,(l+.5)*116,149,88),t("ironBlack",i-.04,i+.04,.97,.991,1.976,2.15);for(const[v,g]of[[0,1],[1,1],[0,0],[1,0]])s.push(...gt(Ce(i+(.5-v)*.079,.968,2.063+(g-.5)*.167))),u.push((l+v)*116/1536,g);const d=l*4;c.push(d,d+2,d+1,d+2,d+3,d+1),i-=.085,l++}const f=new Gt;f.setAttribute("position",new He(s,3)),f.setAttribute("uv",new He(u,2)),f.setAttribute("aSeed",new He(new Array(s.length/3).fill(0),1)),f.setIndex(c),f.computeVertexNormals(),r.side=s0;const h=new We(f,r);h.name="W1-sign",h.receiveShadow=!0,o.add(h)}function gs(o,t,e,a){const n=e("ironBlack"),r=e("ironGreen");function s(i,l,f,h){const p=h/2;t("lanternPane",i-p*.82,i+p*.82,l-p*.82,l+p*.82,f,f+h*1.32);for(const v of[-1,1])for(const g of[-1,1]){const m=Ce(i+v*p*.78,l+g*p*.78,f),S=Ce(i+v*p,l+g*p,f+h*1.35);Oe(n,m,S,.01),Oe(n,S,Ce(i,l,f+h*1.87),.018)}t("ironBlack",i-p*.86,i+p*.86,l-p*.86,l+p*.86,f-.014,f+.014),t("ironBlack",i-p*1.15,i+p*1.15,l-p*1.15,l+p*1.15,f+h*1.31,f+h*1.36);const d=(v,g,m)=>gt(Ce(i+(v===0||v===3?-g:g),l+(v<2?-g:g),f+h*m));for(let v=0;v<4;v++){const g=(v+1)%4;n.quad(d(g,p*1.15,1.36),d(v,p*1.15,1.36),d(v,.018,1.86),d(g,.018,1.86))}Oe(n,Ce(i,l,f+h*1.72),Ce(i,l,f+h*2.07),.035,.012)}function u(i,l,f,h,p){const d=i-f/2,v=i+f/2;t("painted",d-.055,v+.055,l-.19,l+.08,h-.19,h),t("terracotta",d-.05,v+.05,l-.205,l+.12,h,h+.032),t("painted",d-.07,v+.07,l-.18,l+.08,p,p+.085),t("painted",d-.105,v+.105,l-.21,l+.04,p+.085,p+.14);const g=Math.round(f/.109);for(let m=0;m<=g;m++){const S=d+m*f/g;t("ironGreen",S-.009,S+.009,l-.169,l-.15,h+.03,p)}for(const m of[h+.08,h+.48,h+.56,p-.55,p-.47,p-.04]){t("ironGreen",d-.012,v+.012,l-.178,l-.153,m,m+.021);for(const S of[d,v])t("ironGreen",S-.011,S+.011,l-.16,l+.06,m,m+.021)}}a.forEach(({s:i,face:l,width:f,sill:h,head:p},d)=>{if(d)for(const g of[-1,1]){const m=i+g*f*.25;t("timberBench",m-f*.245,m+f*.245,l+.077,l+.122,h,p);for(const S of[-1,1]){const b=m+S*(f*.25-.032);t("timberDark",b-.029,b+.029,l+.047,l+.079,h,p)}for(let S=h+.09;S<p-.05;S+=.055)t("timberDark",m-f*.25+.061,m+f*.25-.061,l+.064,l+.08,S,S+.043)}if(!d){t("timberBench",i-.405,i+.405,l+.092,l+.122,h,p),t("timber",i-.322,i+.322,l+.07,l+.092,h+.092,p-.1),t("timberBench",i-.295,i+.295,l+.062,l+.07,h+.123,p-.128);for(const m of[-1,1]){const S=i+m*.37;t("timberDark",S-.036,S+.036,l+.035,l+.1,h,p)}for(let m=0;m<48;m++){const S=i-.48+m*.02;t("painted",S,S+.02,l-.064,l+.014,h-.15-.045*Math.sin(Math.PI*(m%12)/12),h)}t("terracotta",i-.5,i+.5,l-.052,l+.119,h-.044,h+.011);for(const m of[-1,1]){const S=i+m*(f/2+.055);t("painted",S-.055,S+.055,l-.047,l+.02,h-.14,p+.043)}const g=[[i-$t,p]];for(let m=0;m<on;m++){const S=m*Go-$t,b=i+((m+1)*Go-$t),k=2.59+.122*Math.cos(5.1*S);g.push([i+S,k],[b,k]),t("painted",i+S,b,.804,1.32,k-.006,k+.065),t("coping",i+S,b,.846,.99,k-.043,k-.005)}g.push([i+$t,p]),Po(e("stucco"),n0,.985,1.26,g);return}t("stucco",i-f/2,i+f/2,l,l+.047,h,h+.49),t("stucco",i-f/2,i+f/2,l,l+.047,p-.23,p),t("terracotta",i-f/2,i+f/2,l-.02,l+.06,h+.49,h+.515),t("stucco",i-f/2-.035,i+f/2+.035,l-.148,l+.005,0,h-.19),t("painted",i-f/2-.05,i+f/2+.05,l-.175,l-.14,0,.756),u(i,l,f,h,p),t("timberDark",i-.48,i+.48,l-.011,l+.025,4.18,5.54),u(i,l,.96,4.18,5.54);const v=i+.99;t("ironBlack",v-.05,v+.05,l-.045,l+.02,2.42,2.86),Oe(n,Ce(v,l,2.56),Ce(v,l-.45,2.56),.017);for(let g=0;g<22;g++){const m=S=>Ce(v,l-.22+.17*Math.cos(S),2.44+.12*Math.sin(S));Oe(n,m(g*.237),m((g+1)*.237),.008)}for(const g of[.093,.303]){const m=S=>Ce(v,l-g+.072*Math.cos(S)*(1-S/10),2.485+.067*Math.sin(S)*(1-S/10));for(let S=0;S<20;S++)Oe(n,m(.3*S),m(.3*(S+1)),.006)}s(v,l-.44,2.565,.225)}),ms(o,t);for(const[i,l,f]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){t("painted",i,l,f-.032,f,3.52,3.6),t("stucco",i,l,f-.12,1.93,6.23,6.36),t("coping",i,l,f-.19,f-.12,6.29,6.36);const h=Math.ceil((l-i)/.166);for(let p=0;p<h;p++){const d=i+(p+.5)*(l-i)/h;Oe(e("roof"),Ce(d,f-.2,6.39),Ce(d,1.95,6.54),.083,.071,10)}}Oe(e("painted"),Ce(19.63,1.046,.59),Ce(19.63,1.046,6.28),.044);for(const i of[.84,3.48,5.92])t("ironGreen",19.6,19.66,1.05,1.15,i,i+.029),Oe(r,Ce(19.63,1.046,i),Ce(19.63,1.046,i+.029),.05,.05,10);for(let i=0;i<30;i++){const l=-1.93+i*.031,f=2.02+.14*Math.sin(i*Math.PI/30);t("stucco",8.84,9.16,l,l+.031,1.97,f),t("painted",8.8,9.2,l,l+.031,f-.01,f+.042)}t("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),t("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),t("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),t("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),Oe(r,Ce(9.58,-1.88,1.05),Ce(9.58,-1.88,3.58),.057,.034,10),Oe(r,Ce(9.58,-1.88,1.05),Ce(9.58,-1.88,1.37),.14,.07,10),s(9.58,-1.88,3.57,.29);for(let i=0;i<=30;i++){const l=-.905+i*.0314;t("steel",10.046,10.152,l,l+.006,.577,.581)}for(let i=0;i<3;i++)for(let l=0;l<2;l++)t("ironBlack",10.11+i*.06,10.14+i*.06,-1.26+.11*l,-1.17+.11*l,.578,.581);function c(i,l,f,h,p,d){const v=(S,b)=>gt(Ce(S,b,v0(S)+d)),g=[v(l,h),v(l,p),v(f,p),v(f,h)];e(i).quad(g[0],g[1],g[2],g[3]);const m=d<=.005?d+.001:d-.0049;for(let S=0;S<4;S++){const b=g[S],k=g[(S+1)%4];e(i).quad([b[0],b[1]-m,b[2]],[k[0],k[1]-m,k[2]],k,b)}}c("ironBlack",8.51,8.89,-.514,-.124,.003),c("pot",8.52,8.88,-.503,-.137,.005);for(let i=0;i<19;i++)c("terracotta",8.535+.018*i,8.539+.018*i,-.49,-.15,.006);c("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[i,l,f,h]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const p=l-h/2,d=l+h/2,v=i-f/2,g=i+f/2;if(c("ironBlack",v,g,p,d,.003),c(i<15?"coping":"ironGreen",v+.012,g-.012,p+.012,d-.012,.005),i>15){for(let m=p+.025;m<d-.018;m+=.016)c("ironBlack",v+.018,g-.018,m,m+.005,.0065);if(i<29)for(let m=v+.025;m<g-.018;m+=.022)c("ironBlack",m,m+.004,p+.018,d-.018,.0075);for(const m of[-.019,.019])c("ironBlack",i-.01,i+.01,l+m-.015,l+m+.015,.009)}else c("ironBlack",i-.013,i+.013,l-.011,l+.011,.007)}}const S1=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function ws(o,t){const e=new Kt;e.name="W1";const a=new Map;function n(p){return a.has(p)||a.set(p,new Ge),a.get(p)}const r=(p,d,v)=>{const[g,m]=p===ro?Y1(d):z0(p,d);return[g,v,m]},s=(p,d,v,g,m,S,b)=>{if(p==="coping"){k0(n(p),[r(d,g,b),r(d,m,b),r(v,m,b),r(v,g,b)],b-S);return}const[k,P]=z0((d+v)/2,(g+m)/2);S>0&&n(p).quad(r(d,g,S),r(v,g,S),r(v,m,S),r(d,m,S)),n(p).obox(k,P,n0.ax,n0.az,v-d,m-g,S,b)};function u(p,d,v,g=!0){const m=new We(d.build(),v);m.name=p,m.receiveShadow=!0,m.castShadow=g,e.add(m)}const c=new Ge;for(let p=1;p<g0.length;p++){const[d,v]=g0[p-1],[g,m]=g0[p],S=p===4?1.12:1.03;c.quad(r(d,-S,v),r(d,S,v),r(g,S,m),r(g,-S,m));for(const b of[-1,1]){if(b<0&&d===10.1)continue;const k=S*b,P=[r(d,k,0),r(g,k,0),r(g,k,m),r(d,k,v)];b<0&&P.reverse(),n("stucco").quad(P[0],P[1],P[2],P[3])}}const i=n("stucco");c.quad(r(10.1,-1.5,.57),r(10.1,-1.03,.57),r(11.5,-1.03,.57),r(11.5,-1.5,.57)),i.quad(r(11.5,-1.5,0),r(10.1,-1.5,0),r(10.1,-1.5,.57),r(11.5,-1.5,.57));function l(p,d,v,g){i.quad(r(p,d,0),r(p,v,0),r(p,v,g),r(p,d,g))}l(2,-1.03,1.03,.85),l(11.5,-1.12,-1.5,.57),l(11.5,1.03,1.12,.57),u("W1-paving",c,t,!1),s("stucco",6.4,10.09,1,1.1,0,.98),s("lawn",6.4,9.99,1.1,2.22,0,.938),s("painted",9.99,10.09,1.1,2.22,0,.98),s("stucco",6.4,9.12,-2.38,-1.01,0,1.05),s("stucco",9.12,10.1,-1.11,-1.01,0,1.055),s("stucco",10,10.1,-2.38,-1.11,0,1.055),s("lawn",9.12,10,-2.38,-1.11,0,1.018),s("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),s("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),s("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),s("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),s("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const p of[-1,1]){const d=p<0?-1.08:.99,v=d+.09,g=n("painted"),m=v0(2)+.023,S=v0(6.4)+.023;g.quad(r(2,d,m),r(2,v,m),r(6.4,v,S),r(6.4,d,S));for(const[b,k,P]of[[2,6.4,v],[6.4,2,d]])g.quad(r(b,P,0),r(k,P,0),r(k,P,v0(k)+.023),r(b,P,v0(b)+.023));g.quad(r(2,d,0),r(2,v,0),r(2,v,m),r(2,d,m)),g.quad(r(6.4,v,0),r(6.4,d,0),r(6.4,d,S),r(6.4,v,S))}s("ironBlack",10.045,10.155,-.91,.045,.565,.578),s("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),s("stucco",11.5,13.5,-2.11,-1.89,0,2.3),s("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const f=(p,d,v,g)=>({left:z0(p,d),right:z0(p,v),base:0,top:g});d1(n("painted"),[f(11.5,-.99,-.91,.707),f(24.95,-.99,-.91,.707),f(25.78,-.878,-.758,.8)]),d1(n("soil"),[f(11.5,-1.9,-.94,.69),f(24.95,-1.9,-.94,.69),f(25.78,-1.9,-.82,.69),f(29.65,-1.9,-.82,.69)]),s("painted",11.49,11.6,-1.89,-.99,0,.707),s("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),s("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),s("coping",11.49,11.75,.96,3.31,2.49,2.535),s("coping",11.75,13.652,.96,1.29,2.49,2.535),s("coping",14.848,15.42,.96,1.29,2.49,2.535);function h(p,d,v,g){const{s:m,face:S,width:b,sill:k,head:P}=S1[p],y=m-b/2,T=m+b/2,A=p===0?1.26:1.91;p===0?Po(n("stucco"),n0,S,A,[[d,0],[v,0],[v,g],[m+$t,g],[m+$t,P],[T,P],[T,k],[y,k],[y,P],[m-$t,P],[m-$t,g],[d,g]]):Po(n("stucco"),n0,S,A,[[d,0],[v,0],[v,g],[d,g]],[[[y,k],[T,k],[T,P],[y,P]]]),s("timberDark",y,T,S+.12,S+.18,k,P),p&&s("painted",d,v,S-.05,S,0,.81)}h(0,11.52,15.42,2.49),h(1,15.42,19.72,6.26),h(2,19.72,25.65,6.26),s("stucco",11.52,11.72,1.26,3.28,0,2.49),Na(e,n),gs(e,s,n,S1),e.userData.dispose=()=>{e.removeFromParent(),e.traverse(p=>{var d;p instanceof We&&(p.geometry.dispose(),(p.name==="W1-garden"||p.name==="W1-sign")&&((d=p.material.map)==null||d.dispose(),p.material.dispose()))})};for(const[p,d]of a)u("W1-"+p,d,o[p]);return e}function xs(o,t,e){const a=nt(2708),n=o(je({key:"eva-leaf",params:{side:s0},translucency:!0,surface:`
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
}`})),r=o(t.bark),s=new ee(0,1,0),u=y=>y.toArray();function c(y,T,A,ce=A*.65){const O=T.clone().sub(y).normalize(),N=O.clone().cross(Math.abs(O.y)>.96?new ee(1,0,0):s).normalize(),U=O.clone().cross(N),pe=A>.036?8:3;let he=y.clone().addScaledVector(N,A),te=T.clone().addScaledVector(N,ce);for(let se=1;se<=pe;se++){const ke=Math.PI*2*se/pe,De=N.clone().multiplyScalar(Math.cos(ke)).addScaledVector(U,Math.sin(ke)),xe=y.clone().addScaledVector(De,A),Se=T.clone().addScaledVector(De,ce);r.quad(u(he),u(xe),u(Se),u(te)),A>.024&&(r.quad(u(y),u(xe),u(xe),u(he)),r.quad(u(T),u(te),u(te),u(Se))),he=xe,te=Se}}function i(y,T,A,ce,O,N=0){if(A<.001)return;const U=Math.cos(T),pe=Math.sin(T),he=y.clone().add(new ee(U*A,ce,pe*A)),te=y.clone().lerp(he,.49);te.y+=A*.21,n.seed=N+a();for(const se of[-1,1]){const ke=te.clone().add(new ee(pe*O*se,-O*.38,-U*O*se)),De=y.clone().lerp(he,.81).add(new ee(pe*O*se*.66,A*.08,-U*O*se*.66));n.quadUV(u(y),u(ke),u(De),u(he),[.5,0],[.5+se*.5,.48],[.5+se*.33,.81],[.5,1])}}function l(y,T,A,ce=0){const O=a()*6;for(let N=0;N<A;N++){const U=T*(.51+.6*a());i(y,O+N*2.4,U,U*(a()*1.9-.96),U*(ce?.43:.24),ce)}}function f(y,T,A,ce,O=0){for(let N=0;N<ce*(.55+e*.45);N++){const U=N*2.4,pe=A*Math.sqrt(a()),he=y.clone().add(new ee(Math.cos(U)*pe,T*(.5+a()*.51),Math.sin(U)*pe));c(y,he,.009,.003);for(let te=1;te<=3;te++)l(y.clone().lerp(he,te/3),.067+A*.13,6);O&&a()<.23&&l(he,.048,7,O)}}for(const[y,T]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let A=y;A<T;A+=.14)f(new ee(A,Fe(A)+.05,1.31),.24+a()*.092,.111,9);for(let A=y+.51;A<T;A+=1.26+a()*.75)f(new ee(A,Fe(A)+.05,2.1+a()*.49),.4+a()*.48,.31,18,1)}for(const[y,T]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let A=y;A<T;A+=.26)f(new ee(A,y>32?.66:Fe(y)+.26,y>32?-2.067:-1.26),.33+a()*.43,.17,14,a()<.5?2:1);function h(y,T,A,ce,O){const N=y.clone().add(new ee(Math.cos(T)*A,A*(.31+a()),Math.sin(T)*A));if(y.x<22?N.z=Math.max(-1.14,N.z):N.z=Math.max(-3.19,Math.min(-2.28,N.z)),O>.035){const U=y.clone().lerp(N,.43);U.y-=.09*A,U.x+=.11*A*Math.sin(T),c(y,U,O,O*.83),c(U,N,O*.83,O*.64)}else c(y,N,O,O*.64);if(ce)for(let U=0;U<3;U++)h(N,T+U*2.1+a(),A*.66,ce-1,O*.56);else for(let U=0;U<4;U++)l(y.clone().lerp(N,.25*(U+1)),.263,9)}const p=new ee(31.47,.82,-3.05),d=o(t.pot);for(let y=0;y<20;y++){const T=(A,ce,O)=>[p.x+Math.cos(A*Math.PI/10)*ce,O,p.z+Math.sin(A*Math.PI/10)*ce];d.quad(T(y,.18,.82),T(y,.265,1.24),T(y+1,.265,1.24),T(y+1,.18,.82)),d.quad(T(y,.27,1.19),T(y,.27,1.26),T(y+1,.27,1.26),T(y+1,.27,1.19)),o(t.soil).quad(T(y,0,1.24),T(y+1,.27,1.24),T(y+1,.27,1.24),T(y,.27,1.24))}const v=new ee(31.31,2.14,-2.91);c(p,v,.042);for(let y=0;y<8;y++)h(v,y*2.4,.23+.03*y,1,.018);f(new ee(31.47,1.21,-3.05),.32,.21,14);const g=new ee(17.34,.87,-1.31),m=new ee(17.21,2.62,-1.21),S=new ee(17.43,1.63,-1.26),b=[[g,.135],[g.clone().lerp(S,.68),.111],[S,.11],[S.clone().lerp(m,.22),.099],[m,.078]];for(let y=0;y<12;y++){let T=function(A,ce){const[O,N]=b[A],U=ce*Math.PI/6;return u(O.clone().add(new ee(Math.cos(U)*N,0,Math.sin(U)*N)))};for(let A=1;A<b.length;A++)r.quad(T(A-1,y),T(A,y),T(A,y+1),T(A-1,y+1));r.quad(u(m),T(4,y+1),T(4,y+1),T(4,y))}for(const y of[-1,1]){const T=S.clone().lerp(m,y<0?.39:.68),A=T.clone().add(new ee(y*.24,.32,.055)),ce=A.clone().add(new ee(y*.46,.43,.19));c(T,A,.069,.054),c(A,ce,.057,.039),h(ce,y<0?2.7:.31,.58,2,.039)}for(let y=0;y<12;y++)h(m,y*2.4,.32+a()*.2,2,.028);for(let y=0;y<6;y++)h(m,y*1.04,.73+a()*.36,3,.081);for(let y=0;y<5;y++){const T=new ee(8.97+a()*.77,.83,-2.98+a()*.5),A=T.clone().add(new ee(a()*.48-.24,1.1+a(),a()*.54-.27));c(T,A,.094,.063);for(let ce=0;ce<9;ce++){const O=.5+y*.82+ce*Math.PI+.24*a(),N=A.clone().add(new ee(Math.cos(O)*a()*.83,.32+a()*.76,Math.sin(O)*a()*.87));c(A,N,.03,.015);const U=.29+a()*.73,pe=.53+a()*.91,he=.213+a()*.14;n.seed=.18+a()*.77;const te=Math.cos(O),se=Math.sin(O);for(const ke of[-1,1]){let De=N,xe=N.clone().add(new ee(se*.005*ke,0,-te*.005*ke));for(let Se=1;Se<=9;Se++){const C=Se/9,Q=he*Math.pow(Math.sin(Math.PI*C),.56),me=.24*Math.sin(C*Math.PI),ve=N.clone().add(new ee(te*U*C,pe*C+me,se*U*C)),oe=ve.clone().add(new ee(se*Q*ke,-Q*(.35+.27*Math.sin(C*11+y)),-te*Q*ke)),M=(Se-1)/9;if(Se===1||Se===9||(ce+3*y+Se*2+ke)%13!==0)n.quadUV(u(De),u(ve),u(oe),u(xe),[.5,M],[.5,C],[.5+.5*ke,C],[.5+.5*ke,M]);else{const I=xe.clone().lerp(oe,.8);n.quadUV(u(De),u(ve),u(I),u(xe),[.5,M],[.5,C],[.5+.5*ke,C],[.5+.5*ke,M])}De=ve,xe=oe}}}}function k(y,T,A,ce){const O=y.clone().lerp(T,.68);y.x>33&&O.set(34.25,2.86,-2.02),O.x-=.16,c(y,O,.032),c(O,T,.024);for(let N=0;N<6;N++){const U=.28+.12*N,pe=y.clone().lerp(O,U),he=N%2?1:-1,te=pe.clone().add(new ee((.09+a()*.21)*he,.21+a()*.19,y.z>0?-.06:.06));for(let se=1;se<=3;se++){const ke=pe.clone().lerp(te,se/4),De=ke.clone().add(new ee(he*(.06+.17*a()),a()*.29-.095,(y.z>0?-1:1)*.085));c(ke,De,.005,.002),l(De,.114,6),ce&&N>2&&a()<.42&&l(De,.065,6,ce)}c(pe,te,.009),l(te,.14,9),l(pe,.09,6)}for(const N of[-1,1]){let U=T;for(let pe=1;pe<=12;pe++){const he=T.clone().addScaledVector(A,pe*N/12);he.y+=.13*Math.sin(pe*.75)+.16*Math.sin(pe*.49+y.x)-.095*a(),c(U,he,.014);for(let te=0;te<6;te++){const se=he.clone().add(new ee(a()*.38-.19,a()*.66-.36,a()*.36-.18));c(he,se,.004),l(se,.134,8),l(he.clone().lerp(se,.49),.113,5),ce&&a()<.71&&l(se,.099,9,ce)}U=he}}}for(const[y,T,A]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1],[27.6,.925,1]])k(new ee(y,Fe(y),T),new ee(y,Fe(y)+2.06,T-.04),new ee(y>27?.81:y===16.63?1.34:y===22?1.02:1.81,0,0),A);k(new ee(28.87,.86,-1.22),new ee(28.68,3.68,-1.19),new ee(1.49,0,0),1),k(new ee(33.73,.66,-2.05),new ee(34.33,2.96,-.89),new ee(0,0,1.32),1),k(new ee(11.27,.77,-5.43),new ee(11.24,2.67,-4.58),new ee(0,0,1.68),1),k(new ee(24.05,.63,1.69),new ee(24.09,2.74,2.16),new ee(0,0,1.23),1);for(let y=32.2;y<34.1;y+=.13){const T=new ee(y,.68,-2.03);for(let A=0;A<13;A++)i(T,A*2.4,.18+a()*.21,.08+a()*.36,.019)}for(let y=16.58;y<20.63;y+=.3){const T=new ee(y,Fe(16.3)+.295,-1.13);for(let A=0;A<9;A++)i(T,A*2.4,.088+a()*.15,.15+a()*.21,.012)}for(const y of[18.52,20.86]){const T=new ee(y,.65,4.1);c(T,T.clone().addScaledVector(s,2.54),.048);for(let A=0;A<10;A++)f(T.clone().addScaledVector(s,.236*A),.36,A>7?.12:.23,13)}const P=new ee(17.86,3.17,3.82);c(new ee(18,.65,3.82),P,.103,.082);for(let y=0;y<14;y++){const T=y*2.4,A=Math.cos(T),ce=Math.sin(T);let O=P;for(let N=1;N<=17;N++){const U=N/17,pe=P.clone().add(new ee(A*U*1.43,2.37*U-(1.1+y*.128)*U*U,ce*U*1.43));c(O,pe,.013*(1-U*.8));for(const he of[-1,1])i(pe,T+he*1.24,.38*Math.sin(Math.PI*U)+.04,-.215*U,.032);O=pe}}for(const y of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])f(new ee(y,Fe(16.3)+.28,-1.25),.57+a()*.32,.146,18);for(const y of[5.81,7.19,18.76,20.64])for(let T=0;T<5;T++)f(new ee(y,Fe(y)+.05,1.47+T*.125),.25+a()*.13,.092,7)}function bs(o,t,e){const a=o.painted,n=o.ironBlack,r=o.timberDark;e(o.ironGreen,33.11,33.44,.203,.41,1.53,1.89),e(n,33.15,33.4,.193,.21,1.76,1.8),e(o.ironGreen,33.09,33.46,.182,.42,1.883,1.92),e(o.brass,33.24,33.29,.193,.21,1.615,1.65),eo(t(a),Array.from({length:25},(c,i)=>{const l=-5.22+i*.052,f=2.98-.4*(l+4.6)**2;return[[11.72,2.69,l],[11.72,f,l],[11.36,f,l],[11.36,2.69,l]]}));for(let c=0;c<12;c++){const i=-5.074+c*.079;e(r,11.51,11.55,i,i+.075,.805,2.73)}e(o.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const c of[-5.66,-3.39]){e(a,11.65,11.78,c-.63,c+.63,4,5.92),e(r,11.63,11.66,c-.5,c+.5,4.1,5.72);for(let i=0;i<24;i++)e(r,11.592,11.633,c-.48,c+.48,4.11+i*.066,4.161+i*.066);e(a,11.55,11.79,c-.66,c+.66,5.73,5.85)}function s(c,i,l,f,h,p,d){const v=c-l/2,g=c+l/2,m=(k,P,y,T,A,ce,O)=>e(k,P,y,i+(p>0?T:-A),i+(p>0?A:-T),f+ce,f+O),S=d==="gate";S||m(o.glass,v,g,0,.035,0,h);for(const k of[v-.06,g])m(a,k,k+.06,-.012,S?.11:.122,-.04,h+.065);if(m(a,v-.09,g+.09,0,.11,h,h+.085),m(o.terracotta,v-.08,g+.08,0,.14,-.04,0),d==="grille"){for(let k=v;k<=g;k+=.106)m(n,k,k+.016,.118,.134,0,h);for(const k of[0,.19,h*.53,h-.18,h-.025])m(n,v,g,.104,.126,k,k+.024);for(const k of[v,g-.032])m(n,k,k+.032,.035,.14,0,h);m(r,c-.024,c+.024,.034,.06,0,h);return}const b=Math.ceil(l/.088);for(let k=0;k<b;k++){const P=v+k*l/b;m(k%5===1?o.timberBench:r,P,P+l/b-.003,.034,.063,.01,h)}for(const k of[v,c-.024,g-.048])m(r,k,k+.048,.06,.081,0,h);if(S){for(const k of[.01,h-.13])m(r,v,g,.064,.085,k,k+.112);m(o.brass,g-.14,g-.084,.064,.108,.89,1.04),m(o.steel,g-.22,g-.085,.106,.135,.96,.985)}else for(let k=.07;k<h-.06;k+=.06)m(r,v+.04,g-.04,.061,.09,k,k+.039)}s(12.43,-1.96,.89,.78,2.1,1,"gate"),s(6.5,3.58,.94,.77,1.92,-1,"gate"),s(19.7,4.54,1.54,.65,2,-1,"gate"),s(25.515,1.14,1,.57,2.1,-1,"gate"),s(29.245,1.92,1.05,.87,2.09,-1,"gate"),s(32.49,.61,.83,.57,2.1,-1,"gate");for(const[c,i,l]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])s(c,i,l,1.58,1.55,1,"grille");for(const[c,i,l]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])s(c,i,l,4.19,1.56,1,"shutter");for(const[c,i]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])s(c,i,1.38,4.05,1.63,-1,"shutter");for(const[c,i,l]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])e(a,c,i,l-.22,l+.108,6.18,6.36),e(a,c,i,l-.16,l+.045,6.36,6.47);e(a,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const c of[11.87,12.91])e(r,c,c+.078,-1.8,-1.38,2.89,2.99);e(o.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),e(o.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const c of[29.55,31.97]){e(a,c,c+.17,-1.86,-1.67,.59,3.2);for(const i of[.62,1.55,2.89])e(a,c>31&&i<1?32:c-.03,c+.2,-1.9,-1.64,i,i+.08)}eo(t(a),Array.from({length:43},(c,i)=>{const l=Math.cos(Math.PI*(1-i/42)),f=30.845+1.155*l,h=3.12-.63*(1-Math.sqrt(1-l*l));return[[f,h,-2.08],[f,3.15,-2.08],[f,3.15,-1.765],[f,h,-1.765]]})),e(o.soil,27.25,27.94,.875,1.035,.82,.961),e(a,27.19,28,.832,.875,.42,.998);for(const c of[27.19,27.94])e(a,c,c+.06,.875,1.035,.42,.998);for(const[c,i]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])e(a,c,i,.947,1.08,.41,.91),e(a,c,i,.932,1.08,.91,.938);e(a,31.41,31.91,-3.501,-3.48,1.04,1.42),e(o.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),e(n,31.95,32.02,-1.88,-1.21,2.95,3.006),e(n,31.85,32.09,-1.46,-1.2,2.86,2.95),e(o.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),e(n,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const c of[31.86,32.056])for(const i of[-1.44,-1.226])e(n,c,c+.02,i,i+.02,2.58,2.89);const u=qo(new ge(.19,.082,.054),"eva-oxide");u.name="oxidised-iron";for(let c=0;c<48;c++){let i=function(d,v,g){const m=29.99+Math.cos(d)*v;return[m,Fe(m)+g,-.63+Math.sin(d)*v]},l=function(d,v,g,m){const S=t(u);S.quad(i(f,d,g),i(h,d,g),i(h,v,g),i(f,v,g)),S.quad(i(f,v,m),i(f,v,g),i(h,v,g),i(h,v,m)),d>0&&S.quad(i(h,d,m),i(h,d,g),i(f,d,g),i(f,d,m))};const f=c*Math.PI/24,h=(c+1)*Math.PI/24,p=t(u);p.quad(i(f,0,.003),i(h,.192,.003),i(h,.192,.003),i(f,.192,.003)),p.quad(i(f,.192,-.01),i(f,.192,.003),i(h,.192,.003),i(h,.192,-.01));for(const d of[.033,.073,.113,.146,.181])l(d,d+.008,.007,.003);if(c%3===0){const[d,v,g]=i(f,.166,.003);e(o.steel,d-.005,d+.005,g-.005,g+.005,v-.001,v+.003)}}for(let c=-7;c<=7;c++){const i=29.99+c*.017,l=Math.sqrt(.138**2-(i-29.99)**2);e(u,i-.0025,i+.0025,-.63-l,-.63+l,Fe(i)+.002,Fe(i)+.0055)}for(const[c,i,l]of[[0,9.79,-1.06],[0,5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let f=c;f<i;f+=.54){const h=Math.min(i,f+.54);e(a,f,h,l-.06,l+.06,.21,Fe(f)+.114),e(a,f,h,l-.049,l+.049,Fe(f)+.112,Fe(f)+.124)}for(const c of[.45,26.08]){const i=Fe(c);for(let l=0;l<57;l++)e(u,c-.055,c+.055,-1+l*.035,-.982+l*.035,i-.004,i+.007);for(const l of[c-.066,c+.055])e(u,l,l+.011,-1,1,i-.008,i+.008)}for(const[c,i,l]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const f=Fe(c)+(c<4?.075:.007);e(u,c-l/2,c+l/2,i-l*.42,i+l*.42,f-.03,f),e(u,c-l*.46,c+l*.46,i-l*.38,i+l*.38,f,f+.004);for(let h=-5;h<=5;h++){const p=c+h*l*.075;e(u,p-.004,p+.004,i-l*.34,i+l*.34,f+.004,f+.006)}}for(const[c,i]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const l=Fe(c),f=c===1.8?2.83:.61;if(e(o.ironGreen,c-.065,c+.065,i-.065,i+.065,l,l+f),e(o.lanternPane,c-.11,c+.11,i-.11,i+.11,l+f-.16,l+f+.042),e(n,c-.133,c+.133,i-.133,i+.133,l+f+.04,l+f+.086),f>1){for(let h=0;h<9;h++){const p=.18-.017*h;e(n,c-p,c+p,i-p,i+p,l+f+.086+h*.02,l+f+.106+h*.02)}e(o.steel,c-.16,c+.16,i-.02,i+.086,l+2.28,l+2.39)}}}const ys=()=>je({key:"eva-pressed-clay",surface:Wn+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${Ae(Ee.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${Ae(Ee.face.porch)};
  bool tread=face==${Ae(Ee.face.tread)};
  float approach=smoothstep(${Ae(Ee.blendStart)},${Ae(Ee.end)},uv.x);
  float pitch=(porch||tread)?${Ae(Ee.porch.pitch)}:${Ae(Ee.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${Ae(Ee.porch.halfJoint)}:mix(${Ae(Ee.clay.halfJoint)},${Ae(Ee.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${Ae(Ee.clay.halfBand)} && abs(uv.y)<=1.){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),nn=()=>je({key:"eva-lime",surface:`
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
}`}),Ss=()=>je({key:"eva-earth",surface:`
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
}`});function Ms(o,t=1){const e=new Kt;e.name="W2",e.position.set(ot.ox,0,ot.oz),e.rotation.y=Math.atan2(-ot.az,ot.ax);const a=ys(),n=nn(),r=Ss(),s=new Map;function u(b){return s.has(b)||s.set(b,new Ge),s.get(b)}function c(b,k,P,y,T,A,ce){u(b).box(k,A,y,P,ce,T)}function i(b,k,P,y,T,A=0,ce=!1){const O=[k,...S0.filter(U=>U>k&&U<P),P];function N(U,pe){return[U,Fe(U)+A,pe+(ce?lt(U):0)]}for(let U=1;U<O.length;U++){const pe=O[U-1],he=O[U];u(b).quadUV(N(pe,y),N(pe,T),N(he,T),N(he,y),[pe,y],[pe,T],[he,T],[he,y])}}let l=0;for(const b of Ee.drains)i(a,l,b-Ee.drainHalfWidth,-1,1),i(o.ironBlack,b-Ee.drainHalfWidth,b+Ee.drainHalfWidth,-1,1),l=b+Ee.drainHalfWidth;i(a,l,Qe,-1,1,0,!0);const f=b=>{const[k,P]=Ne(ot,...re(Lt,Ee.ramp.end,-b));return[k,.5,P]};u(a).quadUV([Qe,Fe(Qe),lt(Qe)-1],[Qe,Fe(Qe),lt(Qe)+1],f(1.05),f(-1.05),[Qe,-1],[Qe,1],[Qe+Ee.gate-Ee.ramp.end,1.05],[Qe+Ee.gate-Ee.ramp.end,-1.05]),i(o.lawn,0,9.9,-6,-1,.07);for(const[b,k,P]of[[0,5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])i(r,b,k,1,P,.06);for(const[b,k,P]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){i(a,b,k,1,P);for(const y of[b-.11,k])c(n,y,y+.11,1.1,P,.25,Fe(y)+.115)}i(a,20.78,23.61,-1.5,-1),i(a,11.45,16.3,-1.82,-1),i(a,9.9,11.45,-5.15,-1),c(n,9.79,9.9,-6,-1,.26,Fe(9.9)+.12),i(r,9.9,11.45,-6,-5.15,.06),c(n,9.9,11.45,-5.25,-5.15,.26,.918),i(a,24.24,29.5,1,1.24),c(n,24.32,28.55,1.21,3.24,.3,.67);function h(b,k,P,y,T=2){c(n,b,k,P,y,0,Fe((b+k)/2)+T)}h(2.9,3.12,3.6,10.1);for(const b of[6.5,10.84,15.19])h(b,b+.19,3.71,10.4,1.86);h(2.9,6.025,3.49,3.71),h(6.975,15.19,3.49,3.71),h(15.19,15.41,3.6,4.72),h(15.19,18.9,4.51,4.73),h(20.5,24.25,4.51,4.73),c(o.timber,6.025,6.975,3.58,3.67,.73,2.69),c(o.timber,18.9,20.5,4.54,4.65,.6,2.68),h(11.66,11.86,-6.35,-1.801,5.7),h(11.45,11.69,-6.2,-5.075),h(11.45,11.69,-4.125,-1.78),c(o.timber,11.54,11.64,-5.075,-4.125,.8,2.75),h(11.69,11.92,-3.52,-1.8,5.68),h(12.94,16.3,-3.52,-1.8,5.68),c(o.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),c(n,11.92,12.94,-3.52,-1.8,2.91,6.45),c(o.terracotta,11.92,12.94,-2,-1.77,.56,.78),h(16.3,20.78,-3.51,-1.5,5.65),h(23.61,29.54,-3.51,-1.49,5.72),c(n,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[b,k]of[[16.3,20.78],[23.61,29.54]]){c(o.painted,b,k,-1.5,-1,0,Fe(b)+.29);const y=Fe(b)+.29;c(r,b+.066,k-.066,-1.5+.01,-1.078,y,y+.022),c(n,b,k,-1.078,-.992,y,y+.067);for(const T of[b,k-.066])c(n,T,T+.066,-1.5,-1.078,y,y+.067)}h(29.54,29.68,-3.51,-1.8,5.77),h(32,34.2,-3.51,-2.27,5.77),c(n,29.68,32,-3.51,-1.8,3.13,6.31);function p(b,k,P,y,T,A,ce=Ee.face.tread){const O=u(o.terracotta),N=[[b,A,P],[b,A,y],[k,A,y],[k,A,P]],U=N.map(([he,,te])=>[he,T,te]);O.quad(U[3],U[2],U[1],U[0]);for(let he=0;he<4;he++){const te=(he+1)%4;O.quad(U[he],U[te],N[te],N[he])}const pe=u(a);pe.seed=ce,pe.quadUV([b,A,P],[b,A,y],[k,A,y],[k,A,P],[b,P],[b,y],[k,y],[k,P]),pe.seed=Ee.face.lane}p(29.68,32,-3.51,-1.8,.3,.82,Ee.face.porch),c(o.painted,29.68,30.82,-1.8,-1.25,.3,.68),c(o.painted,29.68,30.82,-1.8,-1.57,.68,.804),p(29.68,30.82,-1.58,-1.235,.68,.696),p(29.68,30.82,-1.8,-1.56,.804,.82),k0(u(o.rubber),[[30.82,.82,-1.8],[30.82,Fe(30.82),lt(30.82)-1],[32,Fe(32),lt(32)-1],[32,.82,-1.8]],0,.32);for(const[b,k,P]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const y=(A,ce)=>[A,Fe(A),ce],T=A=>lt(A)-1;u(a).quadUV(y(b,P),y(b,T(b)),y(k,T(k)),y(k,P),[b,P-lt(b)],[b,-1],[k,-1],[k,P-lt(k)])}function d(b,k,P,y,T,A){const ce=(O,N)=>[O,Fe(O)+T,N];k0(u(A),[ce(b,y),ce(b,lt(b)-1-P),ce(k,lt(k)-1-P),ce(k,y)],0,.25)}const v=34.18,g=(b,k)=>[b,Fe(b)+.19,k];d(32.08,v-.08,0,-2.27,.17,n),k0(u(r),[g(32.08,-2.27),g(32.08,lt(32.08)-1.081),g(v-.08,lt(v-.08)-1.081),g(v-.08,-2.27)],.02);for(const b of[32,v-.08])d(b,b+.08,0,-2.27,.24,n);const m=(b,k)=>[b,Fe(b)+.24,lt(b)-1-k];k0(u(n),[m(32.08,.081),m(32.08,0),m(v-.08,0),m(v-.08,.081)],.07),d(v,Qe,0,-1.96,.17,n),h(34.18,Qe,-2.32,-1.91,2.27);const S=Qe-32.94;u(n).obox(32.94+S/2,.85,.985,-.1724,S*1.024,1,0,2.78),i(a,29.5,Qe,1,1.5,0,!0),h(24.24,25.01,1.04,1.23,2.08),h(26.02,28.65,1.04,1.23,2.08),h(24.24,24.44,1.23,3.43,2.08),h(24.24,28.65,3.14,3.43,5.68),c(o.timberDark,25.01,26.02,1.14,1.24,.5,2.68),eo(u(o.painted),Array.from({length:31},(b,k)=>{const P=24.82+k*.047,y=2.91-.31*(P-25.5)**2;return[[P,2.66,.98],[P,y,.98],[P,y,1.32],[P,2.66,1.32]]}));for(const b of[24.9,26.02])c(n,b,b+.11,.986,1.31,.32,2.69);for(const[b,k]of[[24.24,24.9],[26.13,28.42]])c(n,b,k,1.006,1.262,2.61,2.716);c(n,24.207,24.47,1.262,3.19,2.61,2.716),h(29.84,32.04,.99,3.43,5.68),c(n,28.65,29.84,1.04,3.42,3.01,6.26),c(o.timberDark,28.65,29.84,1.92,3.42,.45,3.01),c(o.painted,28.65,29.84,.93,1.96,.45,.71),c(o.painted,28.65,29.84,1.22,1.96,.71,.87),c(n,28.42,28.65,1.04,3.43,.42,6.26),c(o.timberDark,32.04,32.94,.61,3.42,.45,2.7),c(n,32.04,32.94,.46,3.42,2.7,6.26),c(o.terracotta,32.04,32.94,.43,.66,.4,.57),c(n,31.91,32.04,.46,1.02,.31,6.26),c(n,32.94,33.05,.44,1.03,.31,6.26),p(28.65,29.84,.918,1.23,.71,.725),p(28.65,29.84,1.216,1.96,.87,.885),bs(o,u,c),xs(u,o,t);for(const[b,k]of s){const P=new We(k.build(),b);P.name=b===a?"W2-clay":b===n?"W2-lime":b===r?"W2-earth":"W2-"+(Object.keys(o).find(y=>o[y]===b)??(b.name||"leaves")),P.castShadow=P.receiveShadow=!0,e.add(P)}return e}const ao=yo.regions.filter(o=>o.kind==="lawn").map(o=>o.ring),ks="elena-south-lawn-west-wall",t0=(o,t)=>tt(o,[t[0]-o[0],t[1]-o[1]]),Q0=(o,t)=>Math.hypot(t[0]-o[0],t[1]-o[1]);function Ot(o){return(t,e,a,n,r,s,u)=>{const[c,i]=re(o,(e+a)/2,(n+r)/2);t.obox(c,i,o.ax,o.az,Math.abs(a-e),Math.abs(r-n),s,u)}}function mo(o,t,e,a){for(let n=1;n<t.length;n++){const r=t[n-1],s=t[n];Ot(t0(r,s))(o,-.012,Q0(r,s)+.012,-e/2,e/2,0,a)}}function go(o,t,e,a,n=!1,r=!1){const s=e/2,u=Math.min(.02,s*.68),c=t.map(([h,p])=>new et(h,p)),i=[],l=(h,p,d=0)=>{const v=[],g=(m,S,b,k)=>v.push(o.vertex([h.x-p.y*m,S>0?S+d:0,h.y+p.x*m],[-p.y*b,k,p.x*b],m,S));g(-s,0,-1,0);for(const m of[-1,1])for(let S=0;S<=5;S++){const b=(m<0?S:5-S)*Math.PI/10;g(m*(s-u+u*Math.cos(b)),a-u+u*Math.sin(b),m*Math.cos(b),Math.sin(b))}g(s,0,1,0),i.push(v)},f=c.length;c.forEach((h,p)=>{const d=h.clone().sub(c[(p+f-1)%f]).normalize(),v=c[(p+1)%f].clone().sub(h).normalize();if(!n&&(p===0||p===f-1)){if(l(h,p===0?v:d,r&&p===0?Te:0),r&&p===0){const k=Ne(Ke,h.x,h.y)[0],P=v.x*Ke.ax+v.y*Ke.az;l(h.clone().addScaledVector(v,(it-k)/P),v,Te)}return}const g=Math.atan2(d.cross(v),d.dot(v));if(Math.abs(g)<.001){l(h,v);return}const m=s+.006,S=h.clone().addScaledVector(d,-m*Math.tan(Math.abs(g)/2)),b=S.clone().addScaledVector(new et(-d.y,d.x),Math.sign(g)*m);for(let k=0;k<=10;k++){const P=g*k/10,y=S.clone().rotateAround(b,P),T=r&&p===1?Te*Ne(Ke,y.x,y.y)[0]/it:0;l(y,new et(Math.cos(d.angle()+P),Math.sin(d.angle()+P)),T)}}),n&&i.push(i[0]);for(let h=1;h<i.length;h++){const p=i[h-1],d=i[h];for(let v=1;v<p.length;v++)o.tri(p[v-1],p[v],d[v]),o.tri(p[v-1],d[v],d[v-1])}if(!n)for(const h of[i[0].slice().reverse(),i[i.length-1]]){const p=h.map(g=>o.pos.slice(g*3,g*3+3)),d=new ee().subVectors(new ee(...p[1]),new ee(...p[0])).cross(new ee().subVectors(new ee(...p[p.length-1]),new ee(...p[0]))).normalize(),v=p.map(g=>o.vertex(g,[d.x,d.y,d.z],0,g[1]));for(let g=2;g<v.length;g++)o.tri(v[0],v[g-1],v[g])}}function zs(o,t,e,a,n){const r=new Ge;for(const q of ao)r.horizontal(q,.098);const s=new We(r.build(),t.lawn);s.name="elena-junction-lawns",s.receiveShadow=!0,e.add(s);const u=new Ge;for(const q of yo.borders){const F=q.id==="cervantes-elena-lawn-1-curb",Y=F?[ao[0][3],...q.points]:q.points;go(u,Y,.106,.145,!1,F)}const c=yo.regions.find(q=>q.id==="cervantes-lawn-door-path");o.terra.horizontal(c.ring,.006);for(const q of q0.planters)go(u,q.ring,q.wall,q.height,!0);go(u,[[5.02,.85],[0,.85],[-1.045,.85],[-1.045,1.17]].map(([q,F])=>re(Ke,q,F)),.14,.235,!1,!0);const l=new We(u.build(),t.lawnLime);l.name="elena-lawn-lime",l.receiveShadow=l.castShadow=!0,e.add(l);const f=(q,F,Y,le,w)=>{const x=Ot(q),R=F-Y/2,G=F+Y/2,E=Math.sign(w);for(let L=0;L<10;L++){const J=R+Y*L/10;x(o.timberDark,J,J+Y/10-.004,w,w+E*.033,.07,le)}for(const L of[R-.09,G])x(o.painted,L,L+.09,w,w+E*.085,0,le+.12);x(o.painted,R-.1,G+.1,w,w+E*.12,le,le+.12),x(o.terra,R-.04,G+.04,w,w+E*.2,0,.1),x(o.ironB,G-.17,G-.08,w+E*.03,w+E*.094,1,1.046)};for(const q of So.walls.filter(F=>F.id.startsWith("elena-south-")))for(let F=1;F<q.points.length;F++){const Y=q.points[F-1],le=q.points[F],w=t0(Y,le),x=Q0(Y,le),R=q.thickness/2,G=Ot(w);G(o.painted,0,x,-R,R,0,q.height),G(o.painted,-.025,x+.025,-R-.03,R+.03,q.height,q.height+.065);for(const E of q.doors){const[L]=Ne(w,E.at[0],E.at[1]);L>0&&L<x&&f(w,L,E.width,E.height,-R)}for(const E of Bt.climbers.filter(L=>L.wall===q.id&&L.segment===F-1)){const L=E.side==="west"?1:-1;n.push({p:re(w,E.from,L*R),q:re(w,E.to,L*R),n:[L*w.cx,L*w.cz],top:E.height+.24,base:E.height*.46})}if(q.id===ks&&F===1){const E=Bt.sign;E.plaques.forEach((L,J)=>{const[j,B]=re(w,E.from+E.plaqueWidth/2+J*(E.plaqueWidth+E.gap),-R);a.push({x:j,z:B,y:E.y,nx:-w.cx,nz:-w.cz,text:L,w:E.plaqueWidth})})}}for(const q of Bt.facade){const F=Ot(t0(q.face[0],q.face[1]));for(const Y of q.boxes)F(o.painted,Y.along[0],Y.along[1],-Y.out[1],-Y.out[0],Y.y[0],Y.y[1])}const[h,p]=re(bt,Bt.lamp.s,Bt.lamp.o);for(const[q,F,Y]of[[.14,0,.24],[.063,.24,2.11],[.22,2.11,2.16],[.28,2.45,2.49],[.2,2.49,2.55],[.08,2.55,2.61]])o.ironB.obox(h,p,bt.ax,bt.az,q,q,F,Y);o.lantern.obox(h,p,bt.ax,bt.az,.17,.17,2.16,2.45);for(const q of[-.09,.09])for(const F of[-.09,.09]){const[Y,le]=re(bt,Bt.lamp.s+q,Bt.lamp.o+F);o.ironB.obox(Y,le,bt.ax,bt.az,.015,.015,2.16,2.46)}const{wall:d,pergola:v,steps:g}=Ct,[m,S]=d.points,b=t0(m,S);mo(o.painted,d.points,d.thickness,d.height),mo(o.painted,d.points,d.thickness+.05,.14),f(b,d.door.along,d.door.width,d.door.height,d.thickness/2);const[k,P]=v.points,y=t0(k,P),T=Q0(k,P),A=Ot(y),ce=v.depth/2,O=v.width/2;for(const q of[0,T])A(o.ironG,q-O/2,q+O/2,-.05,.05,0,v.height),A(o.ironG,q-O,q+O,-.08,.08,0,.18),A(o.painted,q-O,q+O,-ce,ce,v.height-.1,v.height+.04);const N=new D0;N.moveTo(-.1,0),N.quadraticCurveTo(T/2,.36,T+.1,0),N.lineTo(T+.1,.13),N.quadraticCurveTo(T/2,.49,-.1,.13),N.closePath();const U=new A0(N,{depth:.094,bevelEnabled:!1,curveSegments:24});U.rotateY(-Math.atan2(y.az,y.ax));for(const q of[-ce,0,ce-.094]){const F=new We(U,t.painted),[Y,le]=re(y,0,q);F.position.set(Y,v.height,le),F.castShadow=F.receiveShadow=!0,e.add(F)}for(let q=0;q<=12;q++){const F=q/12,Y=v.height+.105+.18*(1-(2*F-1)**2);A(o.timberDark,F*T-.022,F*T+.022,-ce-.06,ce+.06,Y,Y+.05)}const pe=d0.planter,he=Io;mo(o.painted,[...he,he[0]],pe.wall,pe.height),o.coir.horizontal(he,pe.height-.025);const te=Ot(_0);te(o.painted,0,g.risers[0],-.41,.41,-.04,.005),g.risers.forEach((q,F)=>{const Y=g.risers[F+1]??g.end,le=Nt*(F+1)/g.count;te(o.painted,q,Y,-.41,.41,0,le),te(o.terra,q+.065,Y,-.39,.39,le,le+.004)});const se=Ot(Lt);qe.risers.forEach((q,F)=>{const Y=.5*(F+1)/qe.risers.length;se(o.painted,q,qe.risers[F+1]??qe.end,qe.across[0],qe.across[1],0,Y-.005),se(o.painted,q-.015,q+.04,qe.across[0],qe.across[1],Y-.045,Y+.006)});const ke=jt.gatewayAlong,De=jt.opening/2,xe=.51+jt.height;for(const q of[-1,1]){se(o.painted,ke-.15,ke+.15,q*De,q*(De+jt.pierWidth),0,xe);for(let F=0;F<=9;F++){const Y=ke-.95+F*.09;se(o.ironG,Y-.01,Y+.01,q*.816,q*.842,.54,xe-.08)}for(const F of[.54,.73,1.52,xe-.3,xe-.1])se(o.ironG,ke-.97,ke-.12,q*.807,q*.85,F,F+.03)}se(o.painted,ke-.15,ke+.15,-De-jt.pierWidth,De+jt.pierWidth,xe,xe+jt.headHeight),se(o.painted,ke-.2,ke+.2,-De-.33,De+.33,xe+jt.headHeight,xe+jt.headHeight+.07);const Se=d0.gateway,[C,Q]=Se.points,me=t0(C,Q),ve=Ot(me),oe=t0(d0.lane.from,d0.lane.to),M=-Ne(oe,...C)[1]/(me.ax*oe.cx+me.az*oe.cz),[I,H]=Se.opening.map(q=>M+q),$=Se.pier;ve(o.painted,0,I,-.125,.125,0,Se.height),ve(o.painted,H,Q0(C,Q),-.125,.125,0,Se.height);for(const q of[I-$.width,H])ve(o.painted,q,q+$.width,-.37/2,$.depth/2,0,$.height);ve(o.painted,I,H,-.125,.125,Se.height,$.height),ve(o.painted,I-.46,H+.46,-.23,.23,$.height,$.height+.1);for(let q=0;q<14;q++)ve(o.ironB,H-.042,H,.11+q*.106,.126+q*.106,.05,1.95);for(const q of[.05,.88,1.92])ve(o.ironB,H-.046,H,.11,1.51,q,q+.04)}const Io=[...d0.planter.ring,...Ct.cap.ring.slice(1,-1).reverse()];class zt{constructor(t,e,a=!0){X(this,"mats",[]);X(this,"cols",[]);this.geo=t,this.mat=e,this.cast=a}add(t,e){this.mats.push(t.clone()),this.cols.push(e.clone())}build(t){if(!this.mats.length)return null;const e=new Dn(this.geo,this.mat,this.mats.length);for(let a=0;a<this.mats.length;a++)e.setMatrixAt(a,this.mats[a]),e.setColorAt(a,this.cols[a]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=t,e.computeBoundingSphere(),e}}function B0(o=.42){const t=[[0,0],[o*.45,.25],[o*.5,.5],[o*.32,.78],[0,1],[-o*.32,.78],[-o*.5,.5],[-o*.45,.25]],e=[],a=[],n=[];for(const[u,c]of t)e.push(u,c,-Math.abs(u)*.35),a.push(u/o+.5,c),n.push(0,0,1);const r=[];for(let u=1;u<t.length-1;u++)r.push(0,u,u+1);const s=new Gt;return s.setAttribute("position",new He(e,3)),s.setAttribute("normal",new He(n,3)),s.setAttribute("uv",new He(a,2)),s.setIndex(r),s.computeVertexNormals(),s}function wo(o=.16,t=.5){const e=[[0,0],[o*.5,.12],[o*.48,.45],[o*.28,.78],[0,1],[-o*.28,.78],[-o*.48,.45],[-o*.5,.12]],a=[],n=[];for(const[u,c]of e)a.push(u,c,-Math.abs(u)*t-c*c*.12),n.push(u/o+.5,c);const r=[];for(let u=1;u<e.length-1;u++)r.push(0,u,u+1);const s=new Gt;return s.setAttribute("position",new He(a,3)),s.setAttribute("uv",new He(n,2)),s.setIndex(r),s.computeVertexNormals(),s}function xo(o=3){const t=[],e=[],a=[];for(let r=0;r<o;r++){const s=r/o*Math.PI*2,u=t.length/3,c=[[0,0,0]];for(let i=0;i<=6;i++){const l=(i/6-.5)*1.6,f=1-Math.abs(l)*.3,h=s+l*.55;c.push([Math.cos(h)*f,Math.sin(h)*f,.25+Math.abs(l)*.1])}for(const i of c)t.push(i[0],i[2],i[1]),e.push(.5+i[0]*.5,.5+i[1]*.5);for(let i=1;i<c.length-1;i++)a.push(u,u+i,u+i+1)}const n=new Gt;return n.setAttribute("position",new He(t,3)),n.setAttribute("uv",new He(e,2)),n.setIndex(a),n.computeVertexNormals(),n}function Ps(o=22,t=.75){const e=[],a=[],n=[],s=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),a.push(.45,0,.55,0,.55,.3,.45,.3),n.push(s,s+1,s+2,s,s+2,s+3);for(let c=0;c<o;c++){const i=(c/(o-1)-.5)*Math.PI*1.25,l=Math.sin(i),f=Math.cos(i),h=.028,p=e.length/3,d=g=>-g*g*.18*(.6+Math.abs(i)),v=4;for(let g=0;g<=v;g++){const m=g/v,S=m*t,b=h*(1-m*.6),k=l*S,P=.55+f*S,y=d(m)+Math.abs(l)*.05*m;e.push(k-f*b,P+l*b,y,k+f*b,P-l*b,y-.01),a.push(0,m,1,m)}for(let g=0;g<v;g++){const m=p+g*2;n.push(m,m+1,m+3,m,m+3,m+2)}}const u=new Gt;return u.setAttribute("position",new He(e,3)),u.setAttribute("uv",new He(a,2)),u.setIndex(n),u.computeVertexNormals(),u}function Ts(o=2.6,t=34){const e=[],a=[],n=[],r=i=>new ee(0,o*(.42*Math.sin(i*Math.PI*.62)-.3*i*i),-i*o),s=i=>r(Math.min(1,i+.01)).sub(r(Math.max(0,i-.01))).normalize();{const l=e.length/3;for(let f=0;f<=14;f++){const h=f/14,p=r(h),d=.035*(1-h*.8);e.push(p.x-d,p.y+.01,p.z,p.x+d,p.y+.01,p.z),a.push(.45,h,.55,h)}for(let f=0;f<14;f++){const h=l+f*2;n.push(h,h+1,h+3,h,h+3,h+2)}}const u=new ee(0,1,0);for(let i=0;i<t;i++){const l=.1+i/t*.88,f=r(l),h=s(l);for(const p of[-1,1]){const d=(.7*Math.sin(Math.min(1,l*1.05+.08)*Math.PI)+.14)*(.9+.2*((i*7+(p>0?3:0))%5)/5),v=new ee(p*.78,.3-l*.35,0).addScaledVector(h,.5).normalize(),g=e.length/3,m=3;for(let S=0;S<=m;S++){const b=S/m,k=f.clone().addScaledVector(v,d*b).addScaledVector(u,-.22*d*b*b),P=.042*(1-b*.75);e.push(k.x-h.x*P,k.y-h.y*P,k.z-h.z*P,k.x+h.x*P,k.y+h.y*P+.004,k.z+h.z*P),a.push(0,b,1,b)}for(let S=0;S<m;S++){const b=g+S*2;n.push(b,b+1,b+3,b,b+3,b+2)}}}const c=new Gt;return c.setAttribute("position",new He(e,3)),c.setAttribute("uv",new He(a,2)),c.setIndex(n),c.computeVertexNormals(),c}const M1=new Et,k1=new W1,z1=new An,P1=new ee,T1=new ee;function Ve(o,t,e,a,n,r,s,u,c){z1.set(n,r,s,"YXZ"),k1.setFromEuler(z1),P1.set(t,e,a),T1.set(u,u,u),M1.compose(P1,k1,T1),o.add(M1,c)}function ct(o,t=0){return t===1?new ge(D(o,.04,.075),D(o,.12,.2),D(o,.03,.055)):t===2?new ge(D(o,.09,.15),D(o,.18,.27),D(o,.045,.08)):new ge(D(o,.05,.11),D(o,.15,.27),D(o,.03,.065))}function O0(o){return new ge(D(o,.55,.78),D(o,.015,.05),D(o,.2,.36))}function Ds(o,t,e,a,n=[]){const r=new Kt;r.name="foliage";const s=nt(20261212),u=new zt(B0(),o.leaves),c=new zt(B0(.55),o.leaves),i=new zt(B0(.7),o.leaves),l=new zt(xo(3),o.bracts),f=new zt(xo(5),o.bracts,!1),h=new zt(Ps(),o.fronds),p=new zt(Ts(),o.fronds),d=new zt(wo(.16),o.fronds),v=new zt(wo(.05,.2),o.leaves,!1),g=[],m=[],S=new zt(xo(3),o.bracts,!1),b=new zt(B0(.5),o.bark,!1),k=new zt(wo(.035,.15),o.leaves,!0),P=nt(4242),y=new Ge,T=[],A=[],ce=[],O=[],N=[],U=Math.max(.3,e),pe=(w,x,R,G,E,L,J,j,B=T)=>{const V=Math.hypot(G-w,E-x,L-R),ue=new Dt(j,J,V,7,1,!0);ue.translate(0,V/2,0);const W=new ee(G-w,E-x,L-R).normalize();ue.applyQuaternion(new W1().setFromUnitVectors(new ee(0,1,0),W)),ue.translate(w,x,R),B.push(ue)},he=(w,x,R,G,E)=>{const L=new _1(G,G>.3?2:1),J=L.getAttribute("position");for(let j=0;j<J.count;j++){const B=new ee().fromBufferAttribute(J,j),V=1+.055*Math.sin(18*B.x+13*B.y+22*B.z+w);J.setXYZ(j,B.x*V,B.y*V*E,B.z*V)}L.translate(w,x,R),g.push(L)},te=(w,x,R,G,E,L,J=u,j=.09,B,V=s)=>{he(w,x,R,G*.94,.85);const ue=Math.round(E*U);for(let W=0;W<ue;W++){const Z=V()*2-1,ie=V()*Math.PI*2,ne=G*(.79+.14*Math.cbrt(V())),ae=Math.sqrt(1-Z*Z)*Math.cos(ie),z=Math.sqrt(1-Z*Z)*Math.sin(ie),_=w+ae*ne,K=x+Z*ne*.85,fe=R+z*ne;if(!(K<.02))if(B&&V()<B.frac)Ve(B.sc,_,K,fe,V()*6,V()*6,V()*6,B.size*D(V,.7,1.3),B.col());else{const de=Math.atan2(ae,z);Ve(J,_,K,fe,Math.acos(Math.max(-1,Math.min(1,Z)))+D(V,-.5,.5),de+D(V,-.6,.6),D(V,-.6,.6),j*D(V,.75,1.25),ct(V,L))}}};for(const w of n)te(w.x,w.y,w.z,w.r,Math.round(w.n*1.6),1,u,.092,w.flower==="red"?{col:()=>new ge(.72,D(s,.01,.05),.03),frac:.14,sc:f,size:.032}:void 0);const se=nt(2202),[ke,De]=re(Ie,9.66,-.94);pe(ke,ze,De,ke,2.43,De,.055,.034);for(let w=0;w<58;w++){const x=D(se,.18,1.95);Ve(d,ke,2.43,De,-x,w*2.4,0,D(se,.48,.83),ct(se,2))}for(let w=0;w<16;w++){const[x,R]=re(Ie,D(se,10,12.8),D(se,-1,1));te(x,D(se,3.12,3.54),R,D(se,.36,.67),280,2,u,.12,void 0,se)}const xe=nt(3164);for(let w=0;w<7;w++){const x=1.45+w*.64,R=-145.1-.5036*x-1.32,G=52.7-.864*x+.77,E=D(xe,.39,.7);pe(R,0,G,R,E,G,.095,.073);for(let L=0;L<19;L++)Ve(h,R,E,G,-D(xe,.2,1.32),2.4*L+w,0,D(xe,.51,.86),ct(xe,2))}for(const w of[-1,1])for(const x of[1.3,2.2,4.7,5.6,6.5,7.4]){const[R,G]=re(Xe,x,w*.97);for(const E of[-.23,0,.23])for(let L=0;L<32;L++)Ve(d,R+E*Xe.ax,.313,G+E*Xe.az,-D(xe,.18,1.35),2.4*L,0,D(xe,.25,.49),ct(xe,2).multiplyScalar(L%4?1:2.4))}const Se=o1.trees[0],[C,Q]=Se.point;pe(C,0,Q,C,1.55,Q,.068,.044),te(C,1.65,Q,.65,820,1,u,.08),O.push({x:C,z:Q,r:.14});const me=()=>Do([...[u,c,i,l,f,h,p,d,v,S,b,k].flatMap(w=>[w.mats,w.cols]),O,N,g,m,T,A,ce,y.idx]),ve=t.beds;for(let w=0;w<ve.length;w++){const x=ve[w];if(x.width<.3)continue;const[R,G]=Ne(bt,x.x,x.z),E=R>.7&&R<2.2&&G<0&&G>-1.55,L=x.lane==="cervantes"&&(E||To(x.x,x.z))?me():void 0,J=ve[w-1];J&&J.lane===x.lane&&Math.hypot(J.x-x.x,J.z-x.z)<.9;const j=Math.floor(x.s/6.5)+(x.nx>0?100:0),B=nt(j*7919+x.lane.length*31)(),V=x.width;{const ue=Math.min(.42,V*.55),W=[new ge(.85,.8,.72),new ge(.75,.22,.42),new ge(.45,.3,.75),new ge(.9,.55,.08)][Math.floor(nt(j*31+7)()*4)];V>.8&&w%3===1&&te(x.x,.45,x.z,Math.min(.5,V*.4),180,0,u,.08),te(x.x,.18,x.z,ue,150,0,u,.07,{col:()=>W.clone().multiplyScalar(D(s,.8,1.1)),frac:.16,sc:f,size:.026})}{const ue=x.lane==="garden"?ze:0,W=-x.nz,Z=x.nx;if(w%2===0&&V>.35){const ne=new ko(1,12,6,0,Math.PI*2,0,Math.PI/2);ne.scale(Math.min(.6,V*.6),.2+.06*P(),.45),ne.rotateY(Math.atan2(x.nx,x.nz)),ne.translate(x.x,ue+.08,x.z),m.push(ne);const ae=nt(w*977+j)();if(ae<.5){const z=Math.min(.62,V*.5)*D(P,.85,1.15);te(x.x,ue+.14+z*.75,x.z,z,560,0,u,.095,P()<.35?{col:()=>new ge(.9,.86,.8),frac:.06,sc:f,size:.02}:void 0,P)}else if(ae<.72){const z=ae>.56,_=Math.round(120*U);for(let K=0;K<_;K++){const fe=P()*Math.PI*2,de=Math.sqrt(P())*Math.min(.32,V*.4),Re=x.x+Math.cos(fe)*de,be=x.z+Math.sin(fe)*de,Ue=D(P,.5,.9)*(1-de*.8),Je=new ge(D(P,.12,.2),D(P,.2,.28),D(P,.12,.18));Ve(k,Re,ue+.1,be,D(P,-.35,.35)+(de>.2?.2:0),P()*6.3,D(P,-.3,.3),Ue,Je),z&&P()<.45&&Ve(f,Re+D(P,-.03,.03),ue+.1+Ue*.95,be+D(P,-.03,.03),P()*6,P()*6,P()*6,.022,new ge(D(P,.32,.42),D(P,.2,.26),D(P,.62,.78)))}}else{for(let _=0;_<16;_++){const K=_/16*Math.PI*2+P()*.3,fe=_<5?D(P,.15,.4):D(P,.6,1.15),de=new ge(D(P,.17,.22),D(P,.26,.32),D(P,.22,.27));Ve(d,x.x,ue+.16,x.z,-fe,K,0,D(P,.75,1),de)}O.push({x:x.x,z:x.z,r:.3})}}const ie=Math.round(D(P,2,6)*U);for(let ne=0;ne<ie;ne++){const ae=V/2+.16+Math.pow(P(),2)*.4,z=D(P,-.35,.35),_=x.x-x.nx*ae+W*z,K=x.z-x.nz*ae+Z*z;P()<.7?Ve(S,_,ue+.004,K,-Math.PI/2+D(P,-.2,.2),P()*6.3,0,D(P,.025,.04),O0(P)):Ve(b,_,ue+.006,K,-Math.PI/2+D(P,-.25,.25),P()*6.3,0,D(P,.05,.08),new ge(D(P,.45,.6),D(P,.3,.4),D(P,.12,.18)))}}if(B<.2){const ue=.75+.35*nt(j*13)(),W=new C0(.62,ue,Math.min(V,.95)*.9);W.lookAt(new ee(x.nx,0,x.nz)),W.translate(x.x,ue/2,x.z),g.push(W);const Z=340;for(let ie=0;ie<Z*U;ie++){const ne=s(),ae=D(s,-.3,.3),z=Math.min(V,.95)*.45,_=ne<.35?D(s,-z,z):(ne<.7?-1:1)*(z-.002),K=x.x-x.nz*ae+x.nx*_,fe=x.z+x.nx*ae+x.nz*_,de=ne<.35?ue-.002:D(s,.05,ue);Ve(c,K,de,fe,D(s,-1.5,1.5),s()*6.3,D(s,-1,1),.065*D(s,.8,1.2),ct(s,1))}}else if(B<.62){if(w%2===0){const ue=Math.min(.55,V*.55),W=B<.52;te(x.x,ue*.95,x.z,ue,160,0,u,.07,W?{col:()=>new ge(D(s,.3,.4),D(s,.45,.55),D(s,.75,.9)),frac:.22,sc:f,size:.018}:{col:()=>new ge(.75,D(s,.02,.06),.04),frac:.08,sc:f,size:.025})}}else if(B<.8){if(w%2===0){const ue=Math.round(16*U);for(let W=0;W<ue;W++){const Z=s()*Math.PI*2,ie=D(s,.3,1.1);Ve(i,x.x+D(s,-.2,.2),D(s,.05,.3),x.z+D(s,-.2,.2),-ie,Z,0,D(s,.22,.38),ct(s,0))}}}else if(B<.88&&w%6===0&&V>.6){for(let ue=0;ue<3;ue++){const W=ue/3*Math.PI*2+s(),Z=D(s,.38,.5);te(x.x+Math.cos(W)*.22,Z*.95+D(s,0,.25),x.z+Math.sin(W)*.22,Z,200,0,u,.075,{col:()=>new ge(.9,.86,.78),frac:.05,sc:f,size:.02})}O.push({x:x.x,z:x.z,r:.35})}else te(x.x,.18,x.z,.3,90,0,u,.07);L==null||L()}{((G,E,L,J,j)=>{for(let B=0;B<j*U;B++){const V=P()*E,W=(P()<.5?-1:1)*(L-.03-Math.pow(P(),3)*.4),Z=G.ox+G.ax*V+G.cx*W,ie=G.oz+G.az*V+G.cz*W;P()<.62?Ve(S,Z,J+.006,ie,-Math.PI/2+D(P,-.45,.45),P()*6.3,D(P,-.3,.3),D(P,.04,.065),O0(P).multiplyScalar(D(P,.85,1.25))):Ve(b,Z,J+.012,ie,-Math.PI/2+D(P,-.6,.6),P()*6.3,D(P,-.6,.6),D(P,.07,.11),new ge(D(P,.42,.58),D(P,.28,.38),D(P,.1,.16)))}})($e,rt,Le,Te,64);const x=nt(60613);((G,E,L,J,j,B)=>{for(let V=0;V<B;V++){const ue=D(x,E,L),Z=(V%2===0?-1:1)*(J-D(x,.28,.8)),ie=Math.round(D(x,7,15));for(let ne=0;ne<ie;ne++){const ae=Math.pow(x(),.7)*D(x,.16,.32),z=x()*Math.PI*2,_=ue+Math.cos(z)*ae*1.6,K=Math.max(-J+.22,Math.min(J-.22,Z+Math.sin(z)*ae)),fe=G.ox+G.ax*_+G.cx*K,de=G.oz+G.az*_+G.cz*K;if(x()<.72)Ve(S,fe,j+.006+ne*4e-4,de,-Math.PI/2+D(x,-.3,.3),x()*6.3,D(x,-.25,.25),D(x,.075,.11),O0(x).multiplyScalar(D(x,1,1.3)));else{const be=x()<.5?new ge(D(x,.5,.62),D(x,.33,.42),D(x,.1,.15)):new ge(D(x,.32,.42),D(x,.2,.26),D(x,.08,.12));Ve(b,fe,j+.02,de,-Math.PI/2+D(x,-.7,.7),x()*6.3,D(x,-.9,.9),D(x,.11,.16),be)}}}})($e,1,rt-.3,Le,Te,3)}for(const w of t.climbers){const x=w.q[0]-w.p[0],R=w.q[1]-w.p[1],G=Math.hypot(x,R);if(G<1)continue;const E=x/G,L=R/G,[J,j]=r0(...w.p),B=J>8&&J<26.1&&Math.abs(j)<2.3?me():void 0,V=Math.max(1,Math.floor(G/3.2));for(let ue=0;ue<V;ue++){if(s()>.8&&w.base===void 0)continue;const W=(ue+.5)*(G/V)+(w.base===void 0?D(s,-.6,.6):0),Z=w.base===void 0?D(s,1.4,2.6):G,ie=w.p[0]+E*(w.stemAt??W)+w.n[0]*.12,ne=w.p[1]+L*(w.stemAt??W)+w.n[1]*.12;if(a(ie,ne,.05))continue;const ae=0;pe(ie-w.n[0]*.06,ae,ne-w.n[1]*.06,ie-w.n[0]*.04,w.top*.7,ne-w.n[1]*.04,.045,.028);for(let _=0;_<2;_++){const K=D(s,-.5,.5);s(),pe(ie-w.n[0]*.04,w.top*.45,ne-w.n[1]*.04,ie+E*K-w.n[0]*.03,w.top-D(s,.3,.6),ne+L*K-w.n[1]*.03,.018,.01)}const z=Math.round(Z*62*U);for(let _=0;_<z;_++){const K=D(s,-.5,.5)*Z,fe=Math.pow(s(),.7),de=w.top+.2-fe*(w.base===void 0?Math.min(2.4,w.top*.85):w.top-w.base)*(.55+.45*Math.cos(K*1.4));if(de<.25)continue;const Re=.08+D(s,0,.3)*(1-fe*.6)+(de>w.top-.25?D(s,-.35,.05):0),be=D(s,.14,.26),Ue=s(),Je=Math.round(D(s,14,26)),Ze=O0(s);Ue<.25&&Ze.setRGB(D(s,.42,.55),D(s,.01,.03),D(s,.08,.14));for(let Mt=0;Mt<Je+14;Mt++){const It=D(s,-1,1)*be,Zt=D(s,-1,.6)*be,c0=D(s,-.4,1)*be,l0=w.p[0]+E*(W+K+It)+w.n[0]*(Re+c0),L0=de+Zt,co=w.p[1]+L*(W+K+It)+w.n[1]*(Re+c0);if(!(L0<.15)&&!(a(l0,co,-.05)&&L0<2))if(Mt<Je){const cn=Ze.clone().multiplyScalar(D(s,.8,1.15));Ve(l,l0,L0,co,s()*6,s()*6,s()*6,D(s,.045,.07),cn)}else Ve(u,l0,L0,co,s()*6,s()*6,s()*6,D(s,.08,.12),ct(s,1))}}for(const _ of[1.2,2,2.8]){if(w.base!==void 0||_>w.top-.15||_<ae+.3)continue;const K=w.p[0]+E*W+w.n[0]*.035,fe=w.p[1]+L*W+w.n[1]*.035;y.obox(K,fe,E,L,Z+.4,.008,_-.004,_+.004)}N.push({x:ie,z:ne,kind:"cicada"})}B==null||B()}const oe=(w,x,R,G,E)=>{if(a(w,x,.3))return;const L=nt(Math.round(w*1009+x*1709)),J=nt(Math.round(x*1777+w*379)),j=new ee(w+D(L,-.14,.14),R*.49,x+D(L,-.14,.14));pe(w,0,x,j.x,j.y,j.z,.16,.11);const B=E?6:5;for(let V=0;V<=B;V++){const ue=V*2*Math.PI/B+D(L,-.25,.25),W=V===B?0:G*D(L,.36,.52),Z=new ee(w+Math.cos(ue)*W,R*(V===B?.87:D(L,.65,.78)),x+Math.sin(ue)*W);pe(j.x,j.y,j.z,Z.x,Z.y,Z.z,.084,.043);for(let ie=0;ie<6;ie++){const ne=ue+ie*2.4,ae=G*D(L,.11,.27),z=Z.clone().add(new ee(ae*Math.cos(ne),G*D(L,-.025,.21),ae*Math.sin(ne)));pe(Z.x,Z.y,Z.z,z.x,z.y,z.z,.034,.012);const _=G*D(L,.14,.21);he(z.x,z.y,z.z,_*.82,.84);for(let K=0;K<18;K++){const fe=K*2.4+ne,de=(K+.5)/9-1,Re=Math.sqrt(1-de*de),be=new ee(Math.cos(fe)*Re,de*.84,Math.sin(fe)*Re).multiplyScalar(_),Ue=z.clone().addScaledVector(be,.53),Je=z.clone().add(be);pe(Ue.x,Ue.y,Ue.z,Je.x,Je.y,Je.z,.011,.004);for(let Ze=0;Ze<Math.ceil(6+6*U);Ze++){const Mt=Je.clone().lerp(Ue,J()*.42);Ve(u,Mt.x,Mt.y,Mt.z,D(J,.55,2.25),Math.PI/2-fe+D(J,-1.35,1.35),D(J,-.75,.75),D(J,.1,.18),ct(J,ie%3===0?2:0))}}}}O.push({x:w,z:x,r:.3}),N.push({x:w,z:x,kind:"cicada"})},M=(w,x,R)=>{const G=w+D(s,-.4,.4),E=x+D(s,-.4,.4);pe(w,0,x,G,R,E,.26,.2,A),pe(G,R-.6,E,G,R+.15,E,.3,.34,A);const L=26;for(let J=0;J<L;J++){const j=J%3===0,B=j?D(s,.35,.75):D(s,-.45,.1),V=J*2.399+s()*.25;Ve(p,G,R+(j?.12:0),E,B,V,D(s,-.15,.15),(j?.75:1)*D(s,.9,1.15),ct(s,2))}O.push({x:w,z:x,r:.35})},I=(w,x,R)=>{pe(w,0,x,w,R*.3,x,.12,.1);const G=new Dt(.06,.5,R-.7,10,6),E=G.getAttribute("position");for(let J=0;J<E.count;J++){const j=E.getY(J)/(R-.7)+.5,B=Math.sin(Math.min(1,(1-j)*1.25)*Math.PI*.5)*.5+.04,V=Math.atan2(E.getZ(J),E.getX(J)),ue=B*(.9+.15*Math.sin(V*5+j*9));E.setXYZ(J,Math.cos(V)*ue,E.getY(J),Math.sin(V)*ue)}G.computeVertexNormals(),G.translate(w,.7+(R-.7)/2,x),g.push(G);const L=Math.round(1700*U);for(let J=0;J<L;J++){const j=s(),B=.6+j*(R-.6),V=.55*Math.sin(Math.min(1,(1-j)*1.25)*Math.PI*.5)*(.85+.25*s())+.05,ue=s()*Math.PI*2;Ve(c,w+Math.cos(ue)*V,B,x+Math.sin(ue)*V,D(s,-1.2,0),ue+Math.PI/2,D(s,-.5,.5),D(s,.13,.18),ct(s,1))}};oe(-149.3,37,4.6,2.6,!0),oe(-147.2,42.8,4.2,2.4,!0),oe(-168.46,11.7,6,3.4,!1),oe(-163,15.9,5.2,3,!1),oe(-175.35,7,4.4,3,!0),oe(-157.2,61.8,4,2.2,!0),oe(-139,47,5,3,!1),oe(-166.5,79.7,4.2,2.4,!0);const H=me();M(-188.4,75.6,9),H();for(const[w,x,R]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])M(w,x,R);for(const[w,x,R]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])I(w,x,R);const $=(w,x,R)=>{for(let E=0;E<34;E++){const L=E/34,J=.15+L*1.15,j=new ge(D(s,.1,.14),D(s,.2,.25),D(s,.15,.19));Ve(d,w,.04,x,-J,E*2.399+s()*.2,0,R*(1.05-L*.45)*D(s,.9,1.1),j)}O.push({x:w,z:x,r:.35*R+.2})},q=(w,x,R=1)=>{for(let G=0;G<12;G++){const E=s()*6.3,L=D(s,.1,.6);pe(w,0,x,w+Math.sin(E)*Math.sin(L)*.5*R,Math.cos(L)*.5*R,x+Math.cos(E)*Math.sin(L)*.5*R,.012*R,.01*R),Ve(d,w+Math.sin(E)*Math.sin(L)*.5*R,Math.cos(L)*.5*R,x+Math.cos(E)*Math.sin(L)*.5*R,-L-.2,E,D(s,-.3,.3),D(s,.5,.75)*R,ct(s,0))}for(let G=0;G<4;G++)Ve(f,w+D(s,-.25,.25),D(s,.85,1.1)*R,x+D(s,-.25,.25),0,s()*6,1.4,.06,new ge(.8,.28,.03));O.push({x:w,z:x,r:.4})};M(-169.9,11.6,5.4),M(-169.7,28.4,4.3),q(-178.87,26.5,2.4),q(-178.15,26.19,2.1),q(-172.2,28.4),$(-178,28.1,.75),$(-183.1,12.5,.9),$(-169.4,12.2,.7);const F=(w,x,R,G,E,L)=>{const J=Math.hypot(R-w,G-x),j=(R-w)/J,B=(G-x)/J,V=new C0(J,E-.08,L-.1);V.rotateY(-Math.atan2(B,j)),V.translate((w+R)/2,(E-.08)/2,(x+G)/2),g.push(V);const ue=Math.round(J*L*260*U);for(let W=0;W<ue;W++){const Z=D(s,0,J),ie=s();let ne=D(s,-.5,.5)*L,ae=D(s,.05,E);ie<.4?ae=E+D(s,-.04,.02):ne=(ie<.7?-.5:.5)*L+D(s,-.03,.03),Ve(c,w+j*Z-B*ne,ae,x+B*Z+j*ne,D(s,-1.5,1.5),s()*6.3,D(s,-1,1),.07*D(s,.8,1.2),ct(s,1))}for(let W=.3;W<J;W+=.6)O.push({x:w+j*W,z:x+B*W,r:L*.5+.05})};for(const[w,x,R]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){F(...re(Ke,w,1.23),...re(Ke,x,1.23),R,.59);for(let G=w+.28;G<x;G+=.47){const[E,L]=re(Ke,G,1.11);te(E,R-.1,L,.24,95,0,u,.072,{col:()=>new ge(.36,.45,.84),frac:.24,sc:f,size:.043})}}for(const w of[-1,1]){const x=re(Xe,-.3,w*1.6),R=re(Xe,-3.7,w*1.6);F(...x,...R,w>0?1.1:.74,.68)}F(Me.x0+.6,Me.z1-.55,Me.x1-2.2,Me.z1-.55,.85,.7),F(Me.x0+.5,Me.z0+.8,Me.x0+.5,Me.z1-2.6,.95,.7),F(Me.x0+1.2,Me.z0+.5,Me.x1-3,Me.z0+.5,.8,.6);{const w=Math.round(9e3*U);for(let x=0;x<w;x++){const R=D(s,Me.x0+.9,Me.x1-.3),G=D(s,Me.z0+.9,Me.z1-1);if(Ao(R,G))continue;const E=new ge(D(s,.05,.1),D(s,.12,.2),D(s,.025,.045));Ve(v,R,0,G,D(s,-.35,.35),s()*6.3,D(s,-.3,.3),D(s,.06,.11),E)}}for(const w of o1.trees.slice(1)){const[x,R]=w.point;pe(x,0,R,x,w.trunk+.54,R,.065,.04),te(x,w.trunk+w.crownHeight/2,R,w.crown/2,960,1,u,.076),O.push({x,z:R,r:.15})}for(const w of Bt.cypresses)I(w.at[0],w.at[1],w.height);for(const w of q0.planters){const x=(w.o[0]+w.o[1])/2;F(...re(bt,w.s[0],x),...re(bt,w.s[1],x),w.planting.height,.34);for(let R=w.s[0]+.2;R<w.s[1];R+=.37){const[G,E]=re(bt,R,x);te(G,D(xe,1.14,1.38),E,.245,126,0,u,.068,{col:()=>new ge(.85,.15,.025),frac:.12,sc:f,size:.044})}}for(const w of ao){const[x,R,G,E]=w;for(let L=0;L<3800*U;L++){const J=s(),j=s(),B=V=>(1-j)*(x[V]+(R[V]-x[V])*J)+j*(E[V]+(G[V]-E[V])*J);Ve(v,B(0),.098,B(1),D(s,-.38,.38),s()*6.28,0,D(s,.035,.076),ct(s,2))}}for(const w of[-1,1]){const[x,R]=re(Be,-1.55,w*1.34);for(let L=0;L<24;L++)Ve(i,x,Te+.08,R,-D(xe,.14,.83),L*2.4,0,D(xe,.65,1.42),ct(xe,0));const[G,E]=re(Be,pt-1.65,w*.83);y.obox(G,E,1,0,.013,.013,2.82,3.46),te(G,2.78,E,.36,325,1,u,.075);for(let L=0;L<6;L++){const J=L*2.39;for(let j=0;j<11;j++)Ve(u,G+Math.cos(J)*.22,2.73-j*.05,E+Math.sin(J)*.22,2.1,J+j,0,.135,ct(xe,0))}}M(-122.57,81.95,7.1),oe(-138.07,82.45,4.3,2.2,!0),oe(-142.07,86.45,5.7,3.4,!1),oe(-139.07,98.45,5.5,2.6,!1),oe(-126.07,103.95,5.8,3.45,!1);for(const[w,x]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])q(w,x,2.6);F(-138.64,90.42,-134.84,98.71,1.44,.8);for(let w=0;w<32;w++){const x=w/32,R=-138.39+x*3.68,G=90.36+x*8.22;te(R,D(xe,1.27,1.48),G,D(xe,.21,.32),90,1,u,.085,{col:()=>new ge(.71,.024,.04),frac:.085,sc:f,size:.057})}F(-134.96,98.59,-136.61,99.59,1.42,.66);for(let w=0;w<9;w++)te(-134.95-w*.2,1.37,98.66+w*.12,.235,80,1,u,.08,{col:()=>new ge(.71,.024,.04),frac:.09,sc:f,size:.055});F(-135.95,83.3,-125,82.1,1.15,.65),F(-124.9,82.1,-118.3,83.5,1.14,.69),F(-118.2,86.22,-117.1,93.57,1.04,.85),F(-118.6,94.7,-127.7,100.67,.87,.62);for(const[w,x]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])q(w,x,2.38);oe(-112.4,84.9,5.7,3.3,!1),M(-111.8,89.3,8.7),I(-115.2,86.8,5.4);const Y=[u.build("leaves"),c.build("hedge-leaves"),i.build("big-leaves"),l.build("bougainvillea"),f.build("flowers"),h.build("fan-palms"),p.build("feather-palms"),d.build("blades"),v.build("lawn-tufts"),S.build("fallen-petals"),b.build("dry-leaves"),k.build("herbs")];if(y.vertexCount){const w=new We(y.build(),o.ironBlack);w.castShadow=!0,w.receiveShadow=!0,r.add(w)}for(const w of Y)w&&r.add(w);const le=(w,x,R)=>{if(!w.length)return;const G=a0(w),E=new We(G,x);E.castShadow=!0,E.receiveShadow=!0,E.name=R,r.add(E)};return le(T,o.bark,"trunks"),le(A,o.palmBark,"palm-trunks"),le(ce,o.foliageCore,"hedge-cores"),le(g,o.foliageCore,"foliage-cores"),le(m,o.soilMound,"soil-mounds"),{group:r,obstacles:O,emitters:N}}function a0(o){const t=[],e=[],a=[],n=[];for(const s of o){const u=(s.index,s),c=t.length/3,i=u.getAttribute("position"),l=u.getAttribute("normal"),f=u.getAttribute("uv");for(let h=0;h<i.count;h++)t.push(i.getX(h),i.getY(h),i.getZ(h)),l?e.push(l.getX(h),l.getY(h),l.getZ(h)):e.push(0,1,0),f?a.push(f.getX(h),f.getY(h)):a.push(0,0);if(u.index)for(let h=0;h<u.index.count;h++)n.push(u.index.getX(h)+c);else for(let h=0;h<i.count;h++)n.push(c+h);s.dispose()}const r=new Gt;return r.setAttribute("position",new He(t,3)),r.setAttribute("normal",new He(e,3)),r.setAttribute("uv",new He(a,2)),r.setIndex(t.length/3>65535?new F1(n,1):new j1(n,1)),r.computeBoundingSphere(),r}let m0=[],T0=[];function D1(o,t,e,a,n=28){const r=new U1(o.map(([s,u])=>new et(s,u)),n);return r.translate(t,e,a),r}function _o(o,t,e=0){for(const a of St)if(Xt(a,o,t).d<=a.hw+e)return!0;for(const a of st)if(ft(a,o,t,e))return!0;return o>Me.x0-e&&o<Me.x1+e&&t>Me.z0-e&&t<Me.z1+e}function As(){const o=[];for(const e of St)for(const a of Za(e,e.front))o.push([ut(a)]);o.push([ut(At(Ie,-2.6,ht+.01,-Pe-.3,Pe+.3))]);for(const{side:e,bays:a}of Zo)for(const n of a)o.push([ut(At(Ie,n-x0/2-.04,n+x0/2+.04,e*(Pe+.25),e*(Pe+oo+.12)))]);o.push([ut(At(Ie,Ye.a0,Ye.a1,-Ye.hw,Ye.hw))]),o.push([ut(At(Ie,at.a0-.01,at.a1+.3,-1.7-.32,at.hw+.32))]),o.push([ut(At($e,-1,rt+1.05,-Le-.3,Le+.3))]),o.push([ut([[Me.x0,Me.z0],[Me.x1,Me.z0],[Me.x1,Me.z1],[Me.x0,Me.z1]])]);for(const e of ao)o.push([ut(e)]);o.push([ut($o)]),o.push([ut(At(_0,-.4,4.55,-.6,.6))]),o.push([ut(At(Be,-1.2,pt+1.3,-1.65,1.65))]);const t=[];for(let e=0;e<20;e++)t.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return o.push([ut(t)]),o}function ut(o){const t=o.map(n=>[n[0],n[1]]),e=t[0],a=t[t.length-1];return(e[0]!==a[0]||e[1]!==a[1])&&t.push([e[0],e[1]]),t}function A1(o,t,e){for(const a of o){if(!Ut(t,e,a[0]))continue;let n=!1;for(let r=1;r<a.length;r++)Ut(t,e,a[r])&&(n=!0);if(!n)return!0}return!1}function i0(o){return(t,e,a,n,r,s,u)=>{const c=(e+a)/2,i=(n+r)/2,l=o.p[0]+o.d[0]*c+o.n[0]*i,f=o.p[1]+o.d[1]*c+o.n[1]*i;t.obox(l,f,o.d[0],o.d[1],Math.abs(a-e),Math.abs(r-n),s,u)}}function Cs(o,t,e,a,n,r){const s=(p,d)=>[t.p[0]+t.d[0]*p+t.n[0]*d,t.p[1]+t.d[1]*p+t.n[1]*d],u=s(e,.02),c=s(a,.02),i=s(a,r),l=s(e,r),f=n-r*.38;o.awning.quad([u[0],n,u[1]],[l[0],f,l[1]],[i[0],f,i[1]],[c[0],n,c[1]]),o.awning.quad([l[0],f,l[1]],[l[0],f-.2,l[1]],[i[0],f-.2,i[1]],[i[0],f,i[1]]);const h=i0(t);for(const p of[e+.05,a-.05])h(o.ironB,p-.01,p+.01,0,r,f-.02,f)}function Es(o,t,e,a,n){const r=i0(t),s=n/2;Vt(o,r,e,.85,a+.1,a+2.15),r(o.timberDark,e-s,e+s,0,.95,a-.12,a);for(const d of[e-s+.1,e,e+s-.1])r(o.timberDark,d-.05,d+.05,0,.85,a-.3,a-.12);r(o.timber,e-s,e+s,.88,.95,a+.95,a+1);for(let d=e-s+.04;d<=e+s-.03;d+=.12)r(o.ironB,d-.009,d+.009,.9,.92,a,a+.95);for(const d of[-1,1]){r(o.timber,e+d*s-.035,e+d*s+.035,0,.95,a+.95,a+1);for(let v=.08;v<.9;v+=.12)r(o.ironB,e+d*s-.009,e+d*s+.009,v-.009,v+.009,a,a+.95)}const u=(d,v)=>[t.p[0]+t.d[0]*d+t.n[0]*v,t.p[1]+t.d[1]*d+t.n[1]*v],c=a+2.55,i=u(e-s-.15,0),l=u(e+s+.15,0),f=u(e+s+.15,1.15),h=u(e-s-.15,1.15),p=Math.hypot(1.15,.42);o.roof.quadUV([h[0],c-.42,h[1]],[f[0],c-.42,f[1]],[l[0],c,l[1]],[i[0],c,i[1]],[0,0],[n+.3,0],[n+.3,p],[0,p]),o.soffit.quad([i[0],c-.05,i[1]],[l[0],c-.05,l[1]],[f[0],c-.46,f[1]],[h[0],c-.46,h[1]]),r(o.terra,e-s-.15,e+s+.15,1.08,1.15,c-.5,c-.42);for(const d of[-1,1])r(o.timberDark,e+d*(s+.05)-.05,e+d*(s+.05)+.05,0,1.05,c-.5,c-.42),r(o.timberDark,e+d*(s+.05)-.04,e+d*(s+.05)+.04,0,.08,c-1.1,c-.42)}function bo(o,t,e,a){const n=a-.51,[r,s]=re(t,e,0);for(const u of[-.077,.077])for(const c of[-.077,.077])ye(o.ironB,t,e+u-.006,e+u+.006,c-.006,c+.006,n,n+.245);ye(o.pane,t,e-.074,e+.074,-.074,.074,n,n+.245),ye(o.ironB,t,e-.09,e+.09,-.09,.09,n-.012,n+.01),m0.push(D1([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],r,n+.245,s)),m0.push(D1([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],r,n-.07,s))}function C1(o,t,e,a,n,r,s,u){const c=[t.d[0]*Math.cos(s)*u+t.n[0]*Math.sin(s),t.d[1]*Math.cos(s)*u+t.n[1]*Math.sin(s)],i=t.p[0]+t.d[0]*e+t.n[0]*.03,l=t.p[1]+t.d[1]*e+t.n[1]*.03,f=i+c[0]*(a/2),h=l+c[1]*(a/2),p=[c[0]*u,c[1]*u];o.timber.obox(f,h,p[0],p[1],a,.035,n,n+.06),o.timber.obox(f,h,p[0],p[1],a,.035,r-.06,r);for(const d of[-1,1])o.timber.obox(f+c[0]*d*(a/2-.025),h+c[1]*d*(a/2-.025),p[0],p[1],.05,.035,n,r);for(let d=n+.08;d<r-.08;d+=.055)o.timber.obox(f,h,p[0],p[1],a-.08,.026,d,d+.035)}function mt(o,t,e,a,n,r,s,u=o.timber){t(u,e,e+.05,s,s+.035,n,r),t(u,a-.05,a,s,s+.035,n,r),t(u,e,a,s,s+.035,n,n+.06),t(u,e,a,s,s+.035,r-.06,r);for(let i=n+.08;i<r-.08;i+=.055)t(u,e+.04,a-.04,s+.005,s+.035-.004,i,i+.035)}function Lo(o,t,e,a,n,r,s){const u=a/2+.06,c=.016;for(let i=e-u+.05;i<=e+u-.04;i+=.105)t(o.ironG,i-c/2,i+c/2,s-c,s,n-.02,r+.02);for(const i of[n+.05,(n+r)/2,r-.05])t(o.ironG,e-u,e+u,s-c*1.4,s+.004,i-.012,i+.012),t(o.ironG,e-u-.01,e-u+.01,.01,s,i-.01,i+.01),t(o.ironG,e+u-.01,e+u+.01,.01,s,i-.01,i+.01);for(let i=n+.2;i<r-.1;i+=.3)t(o.ironG,e-u-.008,e-u+.008,.02,s,i-.008,i+.008),t(o.ironG,e+u-.008,e+u+.008,.02,s,i-.008,i+.008);t(o.painted,e-u-.08,e+u+.08,0,s+.07,r+.03,r+.1),t(o.painted,e-u-.04,e+u+.04,0,s+.04,r+.1,r+.15),t(o.terra,e-u-.05,e+u+.05,0,s+.05,n-.1,n-.03)}let J0=[];function an(o,t,e,a){o({obox:(r,s,u,c,i,l,f)=>J0.push([r,s,f,a])},t-.01,t+.01,0,.002,e,e+.01)}function Vt(o,t,e,a,n,r){const s=a/2;an(t,e,n-.11,s+.08);const u=.17;t(o.glass,e-s,e+s,-.02,.006,n,r),t(o.painted,e-s-.12,e-s,0,u,n-.02,r+.12),t(o.painted,e+s,e+s+.12,0,u,n-.02,r+.12),t(o.painted,e-s-.12,e+s+.12,0,u,r,r+.12),t(o.painted,e-s-.17,e+s+.17,0,u-.03,r+.12,r+.17),t(o.timberDark,e-.02,e+.02,0,.02,n,r),t(o.timberDark,e-s,e+s,0,.02,n+(r-n)*.62,n+(r-n)*.62+.04),t(o.terra,e-s-.14,e+s+.14,0,u+.07,n-.06,n),t(o.painted,e-s-.1,e+s+.1,0,u-.02,n-.11,n-.06)}function Rs(o,t,e,a,n){const r=a/2,s=2.12,u=n()<.7?o.timber:o.timberDark;t(u,e-r,e+r,-.04,0,0,s);const c=a>1.15?2:1,i=a/c;for(let l=0;l<c;l++){const f=e-r+l*i;for(let h=0;h<3;h++){const p=.18+h*.64;t(u,f+.09,f+i-.09,0,.022,p,p+.52)}t(o.ironB,f+i*(l===0?.85:.15)-.015,f+i*(l===0?.85:.15)+.015,0,.06,1,1.06)}t(o.timberDark,e-r-.09,e-r,-.04,.1,0,s+.09),t(o.timberDark,e+r,e+r+.09,-.04,.1,0,s+.09),t(o.timberDark,e-r-.09,e+r+.09,-.04,.1,s,s+.09),t(o.painted,e-r-.24,e-r-.09,0,.2,0,s+.24),t(o.painted,e+r+.09,e+r+.24,0,.2,0,s+.24),t(o.painted,e-r-.24,e+r+.24,0,.2,s+.09,s+.24),t(o.terra,e-r-.05,e+r+.05,0,.34,0,.11),t(o.ceramic,e+r+.32,e+r+.54,0,.015,1.55,1.72),t(o.coir,e-r+.08,e+r-.08,.36,.86,0,.018),t(o.timberDark,e-r+.06,e+r-.06,.34,.36,0,.02),t(o.painted,e-r-.4,e-r-.32,0,.025,1.18,1.28),t(o.painted,e-r-.385,e-r-.335,0,.012,1.28,2.2),n()<.55&&(t(o.ironG,e+r+.3,e+r+.58,0,.1,1,1.32),an(t,e+r+.44,1,.13),t(o.ironB,e+r+.34,e+r+.54,.1,.106,1.24,1.26))}function sn(o,t,e,a){t(o.painted,e-.13,e+.13,0,.03,a-.08,a+.08);for(let n=-2;n<=2;n++)t(o.ironB,e-.1,e+.1,0,.035,a+n*.028-.006,a+n*.028+.006)}function Fo(o,t,e,a){t(o.painted,e-.045,e+.045,.04,.13,.12,a-.15);for(let n=.6;n<a-.3;n+=1.2)t(o.ironB,e-.06,e+.06,0,.05,n,n+.03);t(o.painted,e-.05,e+.12,.04,.16,0,.14),t(o.painted,e-.11,e+.11,0,.2,a-.22,a-.12),t(o.painted,e+.16,e+.42,0,.09,.55,.88)}function qs(o,t,e){const a=i0(t),n=t.len;if(n<2.4)return;const r=Math.max(1,Math.floor((n-.6)/2.7)),s=n/r,u=t.H>4.5;for(let c=0;c<r;c++){const i=s*(c+.5),l=e();l<.62?(Vt(o,a,i,.8,1,2),e()<.55?(mt(o,a,i-.41,i-.01,1.01,1.99,.03,o.shutterG),mt(o,a,i+.01,i+.41,1.01,1.99,.03,o.shutterG)):(mt(o,a,i-.98,i-.56,1.01,1.99,0,o.shutterG),mt(o,a,i+.56,i+.98,1.01,1.99,0,o.shutterG))):l<.8&&(Vt(o,a,i,.5,1.45,1.95),Lo(o,a,i,.5,1.45,1.95,.1)),u&&e()<.85&&(Vt(o,a,i,.8,3.55,4.75),e()<.5?(mt(o,a,i-.98,i-.56,3.56,4.74,0,o.shutterG),mt(o,a,i+.56,i+.98,3.56,4.74,0,o.shutterG)):(mt(o,a,i-.41,i-.01,3.56,4.74,.03,o.timber),mt(o,a,i+.01,i+.41,3.56,4.74,.03,o.timber))),e()<.3&&sn(o,a,i+.9,.3)}n>3&&e()<.6&&Fo(o,a,n-.25,t.H)}function Gs(o,t,e,a,n){o.stucco.obox(t,e,1,0,.6,.48,a,a+n),o.painted.obox(t,e,1,0,.7,.58,a+n,a+n+.06);for(const r of[-1,1])o.painted.obox(t+r*.24,e,1,0,.1,.4,a+n+.06,a+n+.3);o.terra.obox(t,e,1,0,.8,.66,a+n+.3,a+n+.36),o.roof.obox(t,e,1,0,.74,.6,a+n+.36,a+n+.44)}function Is(o,t,e,a){Vt(o,t,e,.85,a+.1,a+2.15),t(o.painted,e-.85,e+.85,0,.55,a-.1,a),t(o.ironB,e-.85,e+.85,.5,.54,a+.92,a+.96);for(let n=e-.82;n<=e+.83;n+=.11)t(o.ironB,n-.007,n+.007,.515,.53,a,a+.93);t(o.ironB,e-.86,e-.84,0,.54,a+.92,a+.96),t(o.ironB,e+.84,e+.86,0,.54,a+.92,a+.96)}function rn(o,t,e,a,n,r){t(o.ironB,e-.015,e+.015,0,.26,a+.33,a+.36),t(o.ironB,e-.04,e+.04,0,.02,a+.2,a+.42),t(o.lantern,e-.07,e+.07,.17,.31,a,a+.28),t(o.ironB,e-.095,e+.095,.145,.335,a+.28,a+.33),t(o.ironB,e-.05,e+.05,.19,.29,a+.33,a+.38),t(o.ironB,e-.08,e+.08,.16,.32,a-.04,a);const s=r.p[0]+r.d[0]*e+r.n[0]*.24,u=r.p[1]+r.d[1]*e+r.n[1]*.24;n.push({x:s,y:a+.14,z:u,hanging:!1})}function _s(o,t,e,a){const n=i0(t),r=t.len;if(r<1.4)return;const s=Math.max(1,Math.floor((r-.6)/2.5)),u=r/s,c=t.H>4.5;for(let i=0;i<s;i++){const l=u*(i+.5),f=e();if(f<.42?(Vt(o,n,l,.95,.85,1.95),e()<.6&&(mt(o,n,l-.46,l-.01,.86,1.94,.008),mt(o,n,l+.01,l+.46,.86,1.94,.008)),Lo(o,n,l,.95,.85,1.95,.26),e()<.5&&sn(o,n,l+.85,.32)):f<.62?Rs(o,n,l,e()<.5?1:1.4,e):f<.78&&(Vt(o,n,l,.6,1.25,1.85),Lo(o,n,l,.6,1.25,1.85,.12)),t.kind==="pool"&&f<.78&&e()<.6&&Cs(o,t,l-Math.min(1,u*.42),l+Math.min(1,u*.42),2.45,1.15),c&&t.kind==="pool"&&e()<.5)Es(o,t,l,3.3,Math.min(1.9,u*.8));else if(c){const h=e();if(h<.55){Vt(o,n,l,.9,3.55,4.85);const p=E1(e)*1.3+.15,d=E1(e)*1.3+.15;C1(o,t,l-.58,.46,3.55,4.85,Math.PI-p,1),C1(o,t,l+.58,.46,3.55,4.85,d,1)}else h<.75?Is(o,n,l,3.3):h<.85&&(Vt(o,n,l,.9,3.55,4.85),mt(o,n,l-.46,l-.01,3.56,4.84,.06),mt(o,n,l+.01,l+.46,3.56,4.84,.06))}i%3===1&&e()<.7&&rn(o,n,Math.min(r-.3,l+u*.5),2.25,a,t)}r>3&&e()<.75&&Fo(o,n,.25,t.H),r>7&&e()<.5&&Fo(o,n,r-.25,t.H)}function E1(o){return o()}function Ls(o,t){const e=i0(t);e(o.stucco,-.02,t.len+.02,-.22,0,t.H,t.H+.55),e(o.painted,-.04,t.len+.04,-.25,.04,t.H+.55,t.H+.62)}function H0(o,t,e=1){const n=Math.max(.7,Math.min(2.2,e)),r=(.55+n)*.4,s=t.H-.06,u=(d,v)=>[t.p[0]+t.d[0]*d+t.n[0]*v,t.p[1]+t.d[1]*d+t.n[1]*v],c=u(-.05,.55),i=u(t.len+.05,.55),l=u(t.len+.05,-n),f=u(-.05,-n),h=Math.hypot(.55+n,r);o.roof.quadUV([c[0],s,c[1]],[i[0],s,i[1]],[l[0],s+r,l[1]],[f[0],s+r,f[1]],[0,0],[t.len+.1,0],[t.len+.1,h],[0,h]),o.soffit.quad([i[0],s-.05,i[1]],[c[0],s-.05,c[1]],[f[0],s+r-.05,f[1]],[l[0],s+r-.05,l[1]]),o.soffit.quad([c[0],s-.05,c[1]],[i[0],s-.05,i[1]],[l[0],s+r-.05,l[1]],[f[0],s+r-.05,f[1]]);const p=i0(t);for(let d=.18;d<t.len-.1;d+=.5)p(o.timberDark,d-.04,d+.04,0,.55-.12,s-.13,s-.05);p(o.timberDark,-.05,t.len+.05,.55-.08,.55-.02,s-.12,s-.02),p(o.eaveClay,-.05,t.len+.05,.55-.05,.55+.035,s-.025,s+.06);{const[d,v]=[t.p[0]+t.n[0]*.5800000000000001,t.p[1]+t.n[1]*.5800000000000001];for(let g=.1;g<0;g+=.21){const m=new Dt(.036,.04,.05,12,1,!1);m.rotateX(Math.PI/2),m.rotateY(Math.atan2(t.n[0],t.n[1])),m.translate(d+t.d[0]*g-t.n[0]*.028,s+.018,v+t.d[1]*g-t.n[1]*.028),T0.push(m)}}p(o.stucco,-.05,t.len+.05,-n-.14,-n+.02,t.H-.1,s+r),p(o.terra,-.06,t.len+.06,-n-.12,-n+.1,s+r-.02,s+r+.07),p(o.terra,-.06,t.len+.06,-n-.08,-n+.06,s+r+.07,s+r+.12);for(const d of[-.05,t.len+.05]){const v=u(d,.55),g=u(d,-n);o.stucco.quad([v[0],s-.05,v[1]],[g[0],s-.05,g[1]],[g[0],s+r-.03,g[1]],[v[0],s-.03,v[1]]),o.stucco.quad([v[0],s-.03,v[1]],[g[0],s+r-.03,g[1]],[g[0],s-.05,g[1]],[v[0],s-.05,v[1]])}}function h0(o,t,e,a,n,r,s,u){const c=new D0;c.moveTo(-e,a),c.lineTo(-r,a),c.lineTo(-r,s),c.absarc(0,s,r,Math.PI,0,!0),c.lineTo(r,a),c.lineTo(e,a),c.lineTo(e,n),c.lineTo(-e,n),c.lineTo(-e,a);const i=new A0(c,{depth:u,bevelEnabled:!1,curveSegments:28}),[l,f]=re(o,t,0),h=new Et().makeBasis(new ee(o.az,0,-o.ax),new ee(0,1,0),new ee(o.ax,0,o.az));return h.setPosition(l,0,f),i.applyMatrix4(h),i}function ye(o,t,e,a,n,r,s,u){const[c,i]=re(t,(e+a)/2,(n+r)/2);o.obox(c,i,t.ax,t.az,a-e,r-n,s,u)}function Fs(o){const t=new Ge,e=new Kt;e.name="architecture";const a=new Ge,n={stucco:new Ge,painted:new Ge,glass:new Ge,timber:new Ge,timberDark:new Ge,ironG:new Ge,ironB:new Ge,terra:new Ge,eaveClay:new Ge,roof:new Ge,lantern:new Ge,ceramic:new Ge,rubber:new Ge,soffit:new Ge,pane:new Ge,awning:new Ge,shutterG:new Ge,coir:new Ge,hose:new Ge},r=[],s=[],u=[],c=[],i=tt(kt.origin,kt.along),l=[];m0=[],T0=[],J0=[];const f=As();for(const M of $n)f.push([ut(M)]);const h=m1.filter(M=>!M.passage||M.passage==="Calle Elena covered walkway").map(M=>[ut(M.ring),...M.holes.map(ut)]);let p=[];try{p=Jo.difference(Jo.union(h[0],...h.slice(1)),...f)}catch(M){console.warn("pilot: clipping failed",M),p=h.map(I=>I)}const d=(M,I)=>{for(const H of m1)if(Ut(M,I,H.ring)){const $=u0(H.id)/4294967296;return H.floors>=2?5.75+$*.5:H.floors===1?3.15+$*.3:2.6}return 5.9};for(const M of p){const I=M[0];if(Math.abs(X0(I))<1.5)continue;let H=0,$=0;for(const le of I)H+=le[0],$+=le[1];H/=I.length,$/=I.length;let q=d(H,$);if(!Ut(H,$,I)){const le=I[0],w=I[1];q=d((le[0]+w[0])/2+.01,(le[1]+w[1])/2+.01)}n.stucco.seed=u0(String(H.toFixed(1)))%997/997;const F=nt(u0(H.toFixed(1)+"/"+$.toFixed(1)))()<.62,Y=M.map((le,w)=>{const x=le.slice(0,-1),R=X0(x);return(w===0?R>0:R<0)?x:x.slice().reverse()});for(const le of Y)for(let w=0;w<le.length;w++){const x=le[w],R=le[(w+1)%le.length],G=R[0]-x[0],E=R[1]-x[1],L=Math.hypot(G,E);if(L<.05)continue;const J=[G/L,E/L],j=[J[1],-J[0]],[B,V]=Ne(ot,(x[0]+R[0])/2,(x[1]+R[1])/2);(B>-2&&B<32&&Math.abs(V)<12?a:n.stucco).quad([R[0],-.02,R[1]],[x[0],-.02,x[1]],[x[0],q,x[1]],[R[0],q,R[1]],0,-.02);const W=(x[0]+R[0])/2+j[0]*.5,Z=(x[1]+R[1])/2+j[1]*.5;if(Yn(W,Z))continue;let ie="back";for(const fe of St)Xt(fe,W,Z).d<fe.front+.6&&(ie="lane");W>Me.x0&&W<Me.x1&&Z>Me.z0&&Z<Me.z1&&(ie="pool");{const fe=Z>68?Ro:Eo,de=fe[0]-W,Re=fe[1]-Z,be=Math.hypot(de,Re);ie==="back"&&be<30&&(de*j[0]+Re*j[1])/be>.55&&L>2.5&&(ie="pool")}const ne=ft(st[0],W,Z,.6)||ft(st[1],W,Z,.8)||ft(st[3],W,Z,.8);ne&&(ie="back");const z=Fa(W,Z)?Do([...Object.values(n).map(fe=>fe.idx),m0,T0,s,J0]):void 0,_={p:x,d:J,n:j,len:L,H:q,kind:ie};let K=.2;{const fe=(x[0]+R[0])/2,de=(x[1]+R[1])/2;for(;K<8&&Ut(fe-j[0]*K,de-j[1]*K,I);)K+=.2}if(ie==="back"&&!ne&&le===Y[0]&&L>2.4){const fe=(x[0]+R[0])/2+j[0]*1.6,de=(x[1]+R[1])/2+j[1]*1.6;let be=fe>M0.x0-12&&fe<M0.x1+12&&de>M0.z0-12&&de<M0.z1+12&&!A1(p,fe,de);for(const Ue of st)ft(Ue,fe,de,.6)&&(be=!1);be&&qs(n,_,nt(u0("b"+x[0].toFixed(2)+","+x[1].toFixed(2))))}if(ie==="lane"||ie==="pool"){const fe=nt(u0(x[0].toFixed(2)+","+x[1].toFixed(2)));_s(n,_,fe,s),fe()<.35&&L>2&&u.push({p:x,q:R,n:j,top:Math.min(q,3.2)})}w<0||le!==Y[0]||(F||ie==="lane"||ie==="pool"?L>.8&&H0(n,_,K/2-.05):L>.3&&Ls(n,_)),z==null||z()}if(F&&Math.abs(X0(I))>28&&Ut(H,$,I)){const le=nt(u0("ch"+H.toFixed(1))),w=H+(le()-.5)*1.5,x=$+(le()-.5)*1.5;Ut(w,x,I)&&Gs(n,w,x,q-.1,1.7+le()*.5)}try{n.painted.horizontal(Y[0],q,!0,void 0,Y.slice(1))}catch{}}const v=Ie,g=6.15,m=ht;n.painted.horizontal(At(v,0,m,-Pe-.26,Pe+.26),R0,!1),ye(n.stucco,v,0,m,-Pe-.3,Pe+.3,R0,g);const{risers:S,rampLength:b,rampAcross:k}=vt.level;ye(n.terra,v,S[2]+.04,m,-Pe,k[0],0,ze-.001),ye(n.terra,v,vt.level.rampLength,m,k[0],Pe,0,ze-.001),ye(n.terra,v,Ye.a0,Ye.a1,-Ye.hw,Ye.hw,0,ze-.001);const P=ze/S.length;for(let M=0;M<2;M++){const I=S[M];ye(n.painted,v,I,S[M+1],-Pe,k[0],0,(M+1)*P-.03),ye(n.terra,v,I+.04,S[M+1],-Pe,k[0],(M+1)*P-.03,(M+1)*P),ye(n.painted,v,I,I+.04,-Pe,k[0],(M+1)*P-.03,(M+1)*P+.004)}ye(n.painted,v,S[2],S[2]+.04,-Pe,k[0],0,ze+.004);{const M=k[0],I=Pe,H=re(v,0,M),$=re(v,0,I),q=re(v,b,M),F=re(v,b,I);n.rubber.quad([H[0],.005,H[1]],[$[0],.005,$[1]],[F[0],ze,F[1]],[q[0],ze,q[1]]),n.painted.quad([H[0],0,H[1]],[q[0],0,q[1]],[q[0],ze,q[1]],[H[0],.005,H[1]])}const y=[];y.push(h0(v,-.3,Pe+.3,0,g,Pe-.05,1.72,.3)),y.push(h0(v,m-.3,Pe+.3,ze-.01,g,1.15,ze+1.42,.32));for(const[M,I]of[[m-.36,m-.3],[m+.02,m+.08]])for(const H of[-1,1])ye(n.painted,v,M,I,H*1.15,H*Pe,ze+1.37,ze+1.45);for(const M of[-1,1])ye(n.painted,v,m-.36,m+.08,M*1.15-.04,M*1.15+.04,ze+1.37,ze+1.45);for(const M of[-1,1])ye(n.painted,v,-.36,-.28,M*(Pe-.05),M*(Pe+.3),1.67,1.75);const T=Ye;ye(n.stucco,v,T.a0,T.a1+.3,-T.hw-.3,-T.hw,0,3.4),ye(n.stucco,v,T.a0,T.a1+.3,T.hw,T.hw+.3,0,3.4);const A=Jt.opening/2+Jt.pierWidth/2,ce=ze+Jt.height,O=T.a1;for(const M of[-A,0,A]){const I=Jt.pierWidth/2;ye(n.painted,v,O-.13,O+.13,M-I,M+I,ze,ce),ye(n.painted,v,O-.17,O+.17,M-I-.04,M+I+.04,ce-.12,ce)}ye(n.painted,v,O-.14,O+.14,-T.hw,T.hw,ce,ce+Jt.headHeight);for(const M of[-1,1]){const I=M*A/2,H=(A-Jt.pierWidth)/2;for(let $=-4;$<=4;$++){const q=I+$*(H-.02)/4;ye(n.ironG,v,O-.02,O+.02,q-.011,q+.011,ze+.04,ce-.08)}for(const $ of[.05,.95,1.84,2.05])ye(n.ironG,v,O-.034,O+.034,I-H,I+H,ze+$,ze+$+.045)}const N=at,U=ze+2.25;for(const M of[-1,1]){ye(n.stucco,v,N.a0,N.a1+.3,M*N.hw,M*(N.hw+.3),0,U),ye(n.painted,v,N.a0,N.a1+.3,M*(N.hw-.04),M*(N.hw+.34),U,U+.07),ye(n.painted,v,N.a0+.3,N.a1-.3,M*N.path,M*(N.path+.1),ze,ze+.16);const I=re(v,M>0?N.a0+.4:N.a1-.4,M*N.hw),H=re(v,M>0?N.a1-.4:N.a0+.4,M*N.hw);u.push({p:I,q:H,n:[-v.cx*M,-v.cz*M],top:U+.05});for(let $=N.a0+.6;$<N.a1-.4;$+=.6){const[q,F]=re(v,$,M*(N.path+N.hw)/2+M*.05);c.push({x:q,z:F,nx:v.cx*M,nz:v.cz*M,width:N.hw-N.path-.12,lane:"garden",s:$})}}ye(n.terra,v,N.a0,N.a1+.3,-1.7,N.hw,0,ze-.001),ye(n.painted,v,N.a1,N.a1+.2,-1.7,N.hw,ze,U),u.push({p:re(v,T.a0+.2,T.hw),q:re(v,T.a1-.2,T.hw),n:[-v.cx,-v.cz],top:3.4}),u.push({p:re(v,T.a1-.2,-T.hw),q:re(v,T.a0+.2,-T.hw),n:[v.cx,v.cz],top:3.4});const pe=[],he=(M,I,H,$)=>{const[q,F]=re(v,M,I);pe.push(new ko($,14,10).translate(q,ze+H,F))};for(const{side:M,along:I,width:H,height:$,bays:q}of Zo){const F=(E,L,J,j,B,V,ue)=>ye(E,v,L,J,M*Pe-Math.max(M*j,M*B),M*Pe-Math.min(M*j,M*B),ze+V,ze+ue),Y=I-H/2,le=I+H/2,w=6.55,x=x0/2,R=q[0]-x,G=q[1]+x;for(const[E,L]of[[0,R],[q[0]+x,Y-.1],[le+.1,q[1]-x],[G,w-.44],[w+.44,m]])F(n.painted,E,L,-oo-.06,0,-ze,2.65);F(n.painted,R,G,-.025,.016,-.04,Z0),F(n.painted,Y-.1,le+.1,-.3,0,$+.08,2.65),n.painted.horizontal(At(v,Y-.1,le+.1,M*Pe,M*(Pe+.27)),ze+$+.08,!1),F(n.terra,Y-.1,le+.1,-.26,-.025,0,Z0);for(const E of q){const L=E-x,J=E+x,j=oo,B=Z0;F(n.terra,L,J,-j-.04,-.025,0,B);const V=new D0;V.moveTo(-x,2.1),V.quadraticCurveTo(0,2.32,x,2.1),V.lineTo(x,2.65),V.lineTo(-x,2.65),V.closePath();const ue=new A0(V,{depth:j+.05,bevelEnabled:!1,curveSegments:18}),[W,Z]=re(v,E,M*Pe+Math.min(M,0)*(j+.05));ue.applyMatrix4(new Et().makeBasis(new ee(v.ax,0,v.az),new ee(0,1,0),new ee(v.cx,0,v.cz)).setPosition(W,ze,Z));const ie=new We(ue,o.painted);ie.castShadow=ie.receiveShadow=!0,e.add(ie);const ne=(ae,z,_,K,fe,de,Re)=>F(ae,E+z,E+_,K-j,fe-j,B+de,B+Re);ne(n.timberDark,-x,x,-.07,-.015,0,2.14),ne(n.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const ae of[-1,1])ne(n.timberDark,ae*.438-.023,ae*.438+.023,-.016,.036,0,2.045),ne(n.timber,ae*.373-.036,ae*.373+.036,.007,.026,.02,1.98);for(const ae of[.02,.82,1.9])ne(n.timber,-.34,.34,.007,.026,ae,ae+.08);for(let ae=0;ae<6;ae++){const z=-.33+ae*.11;ne(n.timberDark,z,z+.106,.008,.017,.1,1.9)}ne(n.glass,-.117,.117,.017,.02,1.23,1.49);for(const ae of[-.11,0,.11])ne(n.ironG,ae-.01,ae+.01,.021,.047,1.18,1.54),ne(n.ironG,-.18,.18,.04,.059,1.35+ae,1.37+ae);he(E-.32,M*(Pe+j-.05),B+.86,.034),F(n.painted,E-.37,E+.37,-.82,-.14,B,B+.004);for(let ae=0;ae<9;ae++){const z=E-.32+.08*ae;F(n.ceramic,z-.026,z+.026,-.207,-.155,B+.004,B+.006)}for(const ae of[-1,1])for(let z=0;z<7;z++){const _=E+ae*.327,K=-.28-z*.08;F(n.ceramic,_-.026,_+.026,K,K+.05,B+.004,B+.006)}F(n.coir,E-.29,E+.29,-.81,-.22,B+.004,B+.019),F(n.painted,L,L+.022,-.46,-.38,1.16,1.25)}F(n.timberDark,Y-.1,le+.1,-.25,-.19,0,$+.08);for(const E of[Y,I]){const L=E+H/2;F(n.timberDark,E+.004,L-.004,-.19,-.16,.02,$);for(const[J,j]of[[.12,.79],[.9,$-.1]]){for(const[B,V]of[[0,.134],[.017,.126]]){const ue=E+.06+B,W=L-.06-B,Z=J+B,ie=j-B;for(const ne of[ue,W-.017])F(n.timberDark,ne,ne+.017,-.16,-V,Z,ie);for(const ne of[Z,ie-.017])F(n.timberDark,ue+.017,W-.017,-.16,-V,ne,ne+.017)}F(n.timber,E+.1,L-.1,-.151,-.144,J+.04,j-.04)}}for(const E of[-.055,.055])he(I+E,M*(Pe+.132),.85,.03);F(n.painted,w-.44,w+.44,-.3,0,0,.97),F(n.painted,w-.44,w+.44,-.3,0,2.08,2.65),F(n.terra,w-.46,w+.46,-.25,.065,.96,1),F(n.timberDark,w-.44,w+.44,-.25,-.17,1,2.08),mt(n,F,w-.44,w,1,2.08,-.16),mt(n,F,w,w+.44,1,2.08,-.16),F(n.ceramic,Y-.245,Y-.115,0,.016,1.53,1.66),F(n.painted,5.58,5.9,0,.012,.17,.38);for(let E=0;E<5;E++)F(n.painted,5.62,5.86,.012,.025,.21+E*.03,.223+E*.03)}const te=new We(a0(pe),o.brass);te.name="elena-brass-knobs",e.add(te);const se=vt.signs[0],[ke,De]=re(v,Math.min(se.along,b-se.width/2-.05),Pe);l.push({x:ke,z:De,y:ze+se.up,nx:-v.cx,nz:-v.cz,text:se.text.join(" "),w:se.width});const xe=vt.hatch;ye(n.painted,v,xe.along-xe.width/2,xe.along+xe.width/2,Pe-.025,Pe,xe.up-xe.height/2,xe.up+xe.height/2);for(const M of[vt.lantern.along,6.95])bo(n,v,M,R0);{const M=re(v,-.3,Pe+.3),I=re(v,-.3,-Pe-.3),H=I[0]-M[0],$=I[1]-M[1],q=Math.hypot(H,$),F=[H/q,$/q];H0(n,{p:M,d:F,n:[F[1],-F[0]],len:q,H:g})}{const M=Wt.gateway,I=M.opening[1],H=M.thickness/2,$=new D0;$.moveTo(-I-.16,0),$.lineTo(-I,0),$.lineTo(-I,M.archSpring),$.absellipse(0,M.archSpring,I,M.archCrown-M.archSpring,Math.PI,0,!0,0),$.lineTo(I,0),$.lineTo(I+.16,0),$.lineTo(I+.16,M.top-.13),$.quadraticCurveTo(0,M.top+.13,-I-.16,M.top-.13);const q=new A0($,{depth:M.thickness,bevelEnabled:!1,curveSegments:24});q.rotateY(Math.atan2(Xe.ax,Xe.az));const[F,Y]=re(Xe,-H,0);q.translate(F,0,Y),y.push(q);const le=new D0,w=M.top-.13;le.moveTo(-.98,w-.02),le.quadraticCurveTo(0,w+.27,.98,w-.02),le.lineTo(.98,w+.065),le.quadraticCurveTo(0,w+.355,-.98,w+.065);const x=new A0(le,{depth:.42,bevelEnabled:!1,curveSegments:24}),[R,G]=re(Xe,-.21,0);x.rotateY(Math.atan2(Xe.ax,Xe.az)).translate(R,0,G),y.push(x);for(const[W,Z,ie]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const ne=ie/2;ye(n.ironB,Xe,W-ne,W+ne,Z-ne,Z+ne,0,.004),ye(n.rubber,Xe,W-ne+.011,W+ne-.011,Z-ne+.011,Z+ne-.011,.004,.007),ye(n.ironB,Xe,W-.016,W+.016,Z-.04,Z+.04,.007,.009)}for(const W of M.points){const Z=Ne(Xe,W[0],W[1])[1],ie=Math.sign(Z),ne=(be,Ue,Je,Ze,Mt,It,Zt)=>ye(be,Xe,Ue,Je,Math.min(Ze*ie,Mt*ie),Math.max(Ze*ie,Mt*ie),It,Zt);ne(n.stucco,-H,H,I+.15,Math.abs(Z),0,M.height),ne(n.painted,-H-.025,H+.025,I+.14,Math.abs(Z),1.99,2.06);for(let be=0;be<=8;be++){const Ue=-.9+.091*be,Je=be===0||be===8?.018:.009;ne(n.ironG,Ue-Je,Ue+Je,I-.044,I-.016,.045,1.99)}for(const be of[.045,.26,1.01,1.78,1.96])ne(n.ironG,-.92,-.15,I-.05,I,be,be+.032);for(const be of[.23,1.54])ne(n.ironB,-.22,-.1,I-.06,I+.04,be,be+.07);const ae=ie>0?1.36:1.15;ne(n.painted,.13,8.75,ae,ae+.18,0,ie>0?2.78:1.88),ne(n.painted,.13,8.75,ae-.025,ae+.205,1.87,1.94);const z=ie>0?2.55:1.02,_=ie>0?1.62:1.07;ne(n.timberDark,z,z+_,ae-.03,ae,.62,2.02);for(let be=0;be<28;be++)ne(n.timber,z,z+_,ae-.045,ae-.03,.63+be*.049,.67+be*.049);ne(n.painted,z-.065,z+_+.065,ae-.22,ae,.51,.6),ne(n.terra,z-.08,z+_+.08,ae-.24,ae,.6,.635);for(let be=0;be<=12;be++){const Ue=z+_*be/12;ne(n.ironG,Ue-.011,Ue+.011,ae-.212,ae-.19,.63,2.07)}for(const be of[.7,1.46,2.04]){ne(n.ironG,z,z+_,ae-.22,ae-.18,be,be+.028);for(const Ue of[z,z+_])ne(n.ironG,Ue-.012,Ue+.012,ae-.2,ae,be,be+.028)}for(const be of[1.3,2.2,4.7,5.6,6.5,7.4])ne(n.painted,be-.4,be+.4,.79,ae,0,.31),ne(n.coir,be-.36,be+.36,.84,ae-.05,.31,.32);const[K,fe]=re(Xe,.16,ie*1.01),[de,Re]=re(Xe,.16,ie*2.38);u.push({p:[K,fe],q:[de,Re],n:[-Xe.ax,-Xe.az],top:2.42,base:1.65})}const E=So.walls.find(W=>W.id==="elena-north-corner-patio-wall");for(let W=0;W<2;W++){const Z=E.points[W],ie=E.points[W+1],ne=Math.hypot(ie[0]-Z[0],ie[1]-Z[1]),ae=[(ie[0]-Z[0])/ne,(ie[1]-Z[1])/ne],z=[ae[1],-ae[0]],_={p:Z,d:ae,n:z,H:E.height},K=i0(_);K(n.stucco,W===1?.012:-.12,ne,-E.thickness,0,0,E.height),K(n.painted,-.14,ne+.14,-E.thickness-.03,.04,E.height,E.height+.065);const fe=(de,Re=0)=>[Z[0]+de*ae[0]+Re*z[0],Z[1]+de*ae[1]+Re*z[1]];if(W)rn(n,K,j0.lamp.at,j0.lamp.y-.33,s,_);else{const{centre:de,y:Re,tileW:be,words:Ue,gap:Je}=j0.sign,[Ze,Mt]=fe(de-.04);l.push({x:Ze,z:Mt,y:Re,nx:z[0],nz:z[1],text:Ue.join(" "),w:Ue.join("").length*be+2*Je});const It=E.doors[0],Zt=Math.hypot(It.at[0]-Z[0],It.at[1]-Z[1]);for(let c0=0;c0<10;c0++){const l0=Zt+It.width*(c0/10-.5);K(n.timberDark,l0,l0+It.width/10-.003,0,.046,0,It.height)}K(n.ironB,Zt-.07,Zt-.035,.04,.1,1.07,1.14)}for(const de of j0.climbers.filter(Re=>Re.segment===W))u.push({p:fe(de.from),q:fe(de.to),n:z,top:de.base+de.height-.17,base:de.base,stemAt:W===0?.36:void 0})}const L=kt.doorWidth/2;ye(n.painted,i,-2.5/2,kt.wallWidth/2,-.09,.09,0,kt.wallHeight+kt.rise);for(const W of kt.steps){ye(n.painted,i,-W.width/2,W.width/2,W.front,W.back,0,W.top-.02);for(let Z=0;Z<6;Z++){const ie=W.width*(Z/6-.5);ye(n.terra,i,ie,ie+W.width/6-.004,W.front,W.back-.004,W.top-.02,W.top)}}for(let W=0;W<9;W++){const Z=L*(2*W/9-1);ye(n.timberDark,i,Z,Z+2*L/9-.003,-.115,-.086,kt.rise,kt.rise+kt.doorHeight)}for(const W of[-L-kt.frame.width,L])ye(n.painted,i,W,W+kt.frame.width,-.15,.1,0,2.36);ye(n.painted,i,-.55,.55,-.19,.14,2.35,2.425),ye(n.ironB,i,.21,.27,-.165,-.11,1.31,1.37);const J=So.walls.find(W=>W.id==="cervantes-north-garden-wall-west"),[j,B]=J.points,V=tt(B,[j[0]-B[0],j[1]-B[1]]),ue=Math.hypot(j[0]-B[0],j[1]-B[1]);ye(n.painted,V,0,ue,-.11,.11,0,J.height+Te),ye(n.painted,V,0,ue,-.14,.14,J.height+Te,J.height+Te+.065);for(const W of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])u.push({p:re(V,W,-.13),q:re(V,W+2.12,-.13),n:[-V.cx,-V.cz],top:2.75,base:1.25});for(const W of[-.535,-.175])ye(n.ironB,Ke,-1.015,-.665,W-.175,W+.175,0,.004),ye(t,Ke,-1.004,-.676,W-.164,W+.164,.004,.006);Yt.forEach((W,Z)=>{const ie=Te*(Z+1)/Yt.length;ye(n.painted,Ke,W,Yt[Z+1]??it,.02,.78,0,ie-.005),ye(t,Ke,W-.016,W+.095,.01,.78,ie-.043,ie+.004)})}zs(n,o,e,l,u);const Se=$e,C=6.05;ye(n.stucco,Se,xt,rt,-Le-.3,-Le,0,C),ye(n.stucco,Se,xt,rt,Le,Le+.3,0,C),ye(n.painted,Se,xt,rt,-Le,Le,Pt,Pt+.25),ye(n.stucco,Se,xt,rt,-Le-.3,Le+.3,C-.2,C),n.soffit.horizontal(At(Se,xt,rt,-Le,Le),Pt,!1),y.push(h0(Se,xt-.3,Le+.3,0,C,Le-.1,Te+1.48,.3)),y.push(h0(Se,rt-.3,Le+.3,0,C,1.1,Te+1.73,.3));{const[M,I]=re(Se,3.4,0);bo(n,Se,3.4,Pt),r.push({x:M,y:Pt-.39,z:I}),s.push({x:M,y:Pt-.39,z:I,hanging:!0});const H=re(Se,xt-.3,-Le-.3),$=re(Se,xt-.3,Le+.3),q=$[0]-H[0],F=$[1]-H[1],Y=Math.hypot(q,F),le=[q/Y,F/Y];H0(n,{p:H,d:le,n:[le[1],-le[0]],len:Y,H:C});const w=re(Se,1.68,Le-.01);l.push({x:w[0],y:Te+1.74,z:w[1],nx:-Se.cx,nz:-Se.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const x of[-1,1]){const R=(G,E,L,J,j,B,V)=>ye(G,Se,E,L,x*Le-Math.max(x*J,x*j),x*Le-Math.min(x*J,x*j),Te+B,Te+V);R(n.painted,xt,7.1,0,.045,0,.14),R(n.timberDark,2.24,3.96,0,.084,0,2.3),R(n.painted,2.18,4.02,0,.26,0,.095),R(n.terra,2.23,3.97,.08,.24,.095,.11);for(const G of[2.33,3.11]){R(n.timber,G,G+.76,.084,.11,.11,2.22);for(const[E,L]of[[.2,.86],[.97,2.13]])R(n.timberDark,G+.08,G+.68,.11,.132,E,L),R(n.timber,G+.11,G+.65,.132,.145,E+.035,L-.035)}for(const G of[3.02,3.16])R(n.ironB,G,G+.034,.11,.19,.92,.98);R(n.timberDark,5.13,5.91,0,.035,1,2.08);for(let G=0;G<18;G++)R(n.timber,5.16,5.88,.035,.056,1.04+.055*G,1.08+.055*G);R(n.terra,5.08,5.96,0,.13,.96,1)}}{const M=St.find(G=>G.id==="miguel-inner"),I=M.pts[M.pts.length-2],H=M.pts[M.pts.length-1],$=tt(I,[H[0]-I[0],H[1]-I[1]]),q=Math.hypot(H[0]-I[0],H[1]-I[1]);y.push(h0($,q-.6,2.6,0,3.6,.85,Te+2,.35));for(const G of[-1,1]){const E=(j,B,V,ue,W,Z,ie)=>ye(j,Be,B,V,G>0?ue:-W,G>0?W:-ue,Te+Z,Te+ie);E(n.painted,-.36,pt-.94,1.27,1.55,0,3.4),E(n.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const j of[1.14,1.85]){for(const[B,V]of[[.12,.84],[.95,2.15]])E(n.timber,j,j+.65,1.18,1.2,B,V);E(n.ironB,j+.53,j+.58,1.13,1.19,.89,.95)}E(n.painted,1.03,2.63,1.03,1.265,0,.08);const L=re(Be,pt-1,G*.54),J=re(Be,pt-1,G*1.7);u.push({p:L,q:J,n:[-Be.ax,-Be.az],top:3.28,base:2.48})}n.soffit.horizontal(At(Be,-.35,pt,-1.27,1.27),Pt,!1),ye(n.painted,Be,-.35,pt,-1.4,1.4,Pt,Pt+.24);for(const G of[2.55,7.35])bo(n,Be,G,Pt);for(const G of[-1,1]){const E=1.27*G,L=Math.min(E,E-G*.05),J=Math.max(E,E-G*.05);ye(n.timberDark,Be,6.35,7.26,L,J,Te,Te+2.14);for(let j=0;j<3;j++)ye(n.timber,Be,6.43,7.18,L-.02,J+.02,Te+.16+j*.63,Te+.71+j*.63)}y.push(h0(Be,pt-1.18,1.55,0,4,1.05,Te+1.68,.24));const F=re($,q-.6,2.6),Y=re($,q-.6,-2.6),le=Y[0]-F[0],w=Y[1]-F[1],x=Math.hypot(le,w),R=[le/x,w/x];H0(n,{p:F,d:R,n:[R[1],-R[0]],len:x,H:3.6})}const Q=(M,I)=>{const[H,$]=Ne(Ke,M,I);return H>-.95&&H<4.3&&$<0},me=(M,I)=>A1(p,M,I),ve=(M,I)=>ft(st[1],M,I,.35)||ft(st[2],M,I,.35)||ft(st[3],M,I,.35)||ft(st[0],M,I,.1);for(const M of St){let I=0;for(let H=0;H+1<M.pts.length;H++){const $=M.pts[H],q=M.pts[H+1],F=Math.hypot(q[0]-$[0],q[1]-$[1]),Y=[(q[0]-$[0])/F,(q[1]-$[1])/F];for(const le of[-1,1]){const w=[-Y[1]*le,Y[0]*le],x=.3;let R=null,G=null;const E=J=>{if(R===null)return;const j=R,B=J,V=$[0]+Y[0]*((j+B)/2)+w[0]*(M.hw+.06),ue=$[1]+Y[1]*((j+B)/2)+w[1]*(M.hw+.06),W=J1(V,ue);if(M.id==="cervantes"&&le>0&&(H===2||H===1&&j>F-1.3)){R=null;return}if(M.id==="cervantes"&&H===2){const Z=(ne,ae,z)=>[$[0]+Y[0]*ne+w[0]*ae,z,$[1]+Y[1]*ne+w[1]*ae],ie=[j,...j<it&&B>it?[it]:[],B];for(let ne=1;ne<ie.length;ne++){const ae=ie[ne-1],z=ie[ne],_=.18+Te*Math.min(1,ae/it),K=.18+Te*Math.min(1,z/it),fe=le>0?.75:.87,de=1.62-fe;n.painted.quad(Z(ae,fe,_),Z(ae,de,_),Z(z,de,K),Z(z,fe,K)),n.painted.quad(Z(ae,fe,0),Z(ae,fe,_),Z(z,fe,K),Z(z,fe,0)),n.painted.quad(Z(z,de,0),Z(z,de,K),Z(ae,de,_),Z(ae,de,0))}R=null;return}n.painted.obox(V,ue,Y[0],Y[1],B-j,.12,0,W+.2),R=null},L=J=>{if(G===null)return;const j=G,B=J;if(B-j>.5){const V=M.front+.13,ue=$[0]+Y[0]*((j+B)/2)+w[0]*V,W=$[1]+Y[1]*((j+B)/2)+w[1]*V,Z=M.id==="cervantes"&&To(ue,W)?Do([n.stucco.idx,n.painted.idx]):void 0,ie=1.85;n.stucco.obox(ue,W,Y[0],Y[1],B-j,.26,-.02,ie),n.painted.obox(ue,W,Y[0],Y[1],B-j+.02,.32,ie,ie+.06),n.painted.obox(ue,W,Y[0],Y[1],B-j,.2,ie+.06,ie+.12),Z==null||Z();const ne=[$[0]+Y[0]*j+w[0]*M.front,$[1]+Y[1]*j+w[1]*M.front],ae=[$[0]+Y[0]*B+w[0]*M.front,$[1]+Y[1]*B+w[1]*M.front];u.push({p:ne,q:ae,n:[-w[0],-w[1]],top:ie+.1})}G=null};for(let J=0;J<F;J+=x){const j=J+x/2,B=$[0]+Y[0]*j+w[0]*(M.hw+.06),V=$[1]+Y[1]*j+w[1]*(M.hw+.06);let ue=!me(B,V)&&!ve(B,V);for(const Ze of St)Ze!==M&&Xt(Ze,B,V).d<Ze.hw+.1&&(ue=!1);for(const Ze of st)ft(Ze,B,V,.05)&&(ue=!1);B>Me.x0&&B<Me.x1&&V>Me.z0&&V<Me.z1&&(ue=!1);const W=M.id==="pool-link"||M.id==="elena-north"&&j<K1+8.8,Z=M.id==="cervantes"&&le>0&&Math.abs(Ne(i,B,V)[0])<.72,ie=M===Q1||M===Xo&&(H>0||j>29.6||j<(le>0?18.6:10)),ne=M.id==="cervantes"&&le<0&&Q(B,V);(Z||W||ie||ne)&&(ue=!1);const ae=M.id==="cervantes"&&To(B,V);ue&&!ae&&R===null&&(R=J),(!ue||ae)&&E(J);const z=$[0]+Y[0]*j+w[0]*(M.front+.15),_=$[1]+Y[1]*j+w[1]*(M.front+.15);let K=!me(z,_)&&!ve(z,_)&&!_o(z,_,.3);for(const Ze of St)Ze!==M&&Xt(Ze,z,_).d<Ze.front+.05&&(K=!1);Math.hypot(z+145.08,_-52.69)<3.3&&(K=!1),(ie||ne||W||M.id==="elena-north"&&le>0&&j>33||M.id==="cervantes"&&le>0&&I+j>12.5)&&(K=!1),K&&G===null&&(G=J),K||L(J);const fe=(M.hw+.15+M.front)/2,de=$[0]+Y[0]*j+w[0]*fe,Re=$[1]+Y[1]*j+w[1]*fe,[be,Ue]=Ne(Ke,de,Re);!(be>-.8&&be<4.2&&Ue<-.7&&Ue>-3)&&ue&&!me(de,Re)&&!_o(de,Re,.1)&&Math.round(j/x)%2===0&&c.push({x:de,z:Re,nx:w[0],nz:w[1],width:M.front-M.hw-.2,lane:M.id,s:I+j})}E(F),L(F)}I+=F}}n.painted.obox((Me.x0+Me.x1)/2,Me.z1+.1,1,0,Me.x1-Me.x0,.2,0,.5);const oe=(M,I,H=!0,$="")=>{if(!M.vertexCount)return;const q=new We(M.build(),I);q.castShadow=H,q.receiveShadow=!0,q.name=$,e.add(q)};oe(a,nn(),!0,"eva-whitewash"),oe(n.stucco,o.stucco,!0,"stucco"),oe(n.painted,o.painted,!0,"painted"),oe(n.glass,o.glass,!1,"glass"),oe(n.timber,o.timber,!0,"timber"),oe(n.timberDark,o.timberDark,!0,"timberDark"),oe(n.ironG,o.ironGreen,!0,"ironG"),oe(n.ironB,o.ironBlack,!0,"ironB"),oe(n.terra,o.terracotta,!0,"terra"),oe(n.eaveClay,o.pot,!0,"eave-course"),oe(n.roof,o.roof,!0,"roof"),oe(n.soffit,o.painted,!1,"soffit"),oe(n.lantern,o.lanternPane,!1,"lantern"),oe(n.pane,o.lanternPane,!1,"lantern-panes");{const M=new ko(.032,12,8);for(const I of r){const H=new We(M,o.bulb);H.position.set(I.x,I.y,I.z),H.scale.set(1,1.35,1),e.add(H)}}if(m0.length){const M=new We(a0(m0),o.ironBlack);M.castShadow=!0,M.receiveShadow=!0,M.name="lantern-iron",e.add(M)}if(T0.length){const M=new We(a0(T0),o.terracotta);M.castShadow=!0,M.receiveShadow=!0,M.name="tile-mouths",e.add(M)}oe(t,o.junctionStone,!0,"elena-inserts"),oe(n.ceramic,o.ceramicBlue,!1,"ceramic"),oe(n.awning,o.awning,!0,"awnings"),oe(n.shutterG,o.timberGreen,!0,"shutters-green"),oe(n.coir,o.coir,!1,"doormats"),oe(n.hose,o.hose,!0,"hose"),oe(n.rubber,o.rubber,!1,"rubber");for(const[M,I]of y.entries()){const H=new We(I,M<2?o.painted:o.stucco);H.castShadow=!0,H.receiveShadow=!0,e.add(H)}{const[M,I]=re(Ie,ht/2,0),[H,$]=re($e,rt/2,0),q=Y=>Math.min(Math.hypot(Y[0]-M,Y[1]-I),Math.hypot(Y[0]-H,Y[1]-$)),F=J0.slice().sort((Y,le)=>q(Y)-q(le)).slice(0,24);we.uStains.value.forEach((Y,le)=>F[le]?Y.set(F[le][0],F[le][1],F[le][2],F[le][3]):Y.set(0,0,0,0))}return{group:e,masses:p,lanterns:s,climbers:u,beds:c,signs:l,bulbs:r}}function js(){return{stucco:x1(),stuccoWarm:x1(new ge(1,.97,.92),"stuccoWarm"),painted:Ja(),glass:as(),timber:V0(new ge(.3,.15,.07),"timber"),timberDark:V0(new ge(.16,.085,.045),"timberDark"),timberBench:V0(new ge(.11,.07,.045),"timberBench"),ironGreen:qo(new ge(.035,.085,.055),"ironGreen"),ironBlack:qo(new ge(.018,.018,.02),"ironBlack"),terracotta:ts(),rubber:os(),roof:ns(),leaves:vo("leaves",.72),bracts:vo("bracts",.6),fronds:vo("fronds",.5),bark:b1(),palmBark:b1(new ge(.24,.19,.13),"palmbark"),pot:rs(),ceramicBlue:no(null,new ge(.55,.62,.78),"ceramicBlue"),ceramicWhite:no(null,new ge(.8,.8,.76),"ceramicWhite"),coping:is(),steel:us(),water:fs(),poolTile:hs(),awning:ss(),lantern:y1(7),lanternPane:ds(),bulb:y1(55),foliageCore:ls(),brass:cs(),lawnLime:je({key:"elena-rim",surface:`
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
}`}),junctionStone:je({key:"elena-aggregate",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise(wp*410.);
  float stone = smoothstep(.20,.66,vnoise(wp*295.));
  s.albedo = mix(vec3(.138,.127,.11),vec3(.66,.64,.58),stone)*(.82+.40*grit);
  s.rough=.94;
  s.height=.001*(grit+stone);
  return s;
}`}),lawn:je({key:"elena-turf",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise2(wp.xz * 138.);
  float dry = smoothstep(0.36,0.77,fbm2(wp.xz*1.24)+0.15*(grain-0.52));
  s.albedo = mix(vec3(0.095,0.175,0.042),vec3(0.30,0.235,0.087),dry)*(0.68+0.58*grain);
  s.rough=0.94;
  s.height=grain*0.003;
  return s;
}`}),cushion:f0(new ge(.72,.68,.6),"cushion"),lounger:f0(new ge(.75,.74,.72),"loungerframe"),lifeRing:f0(new ge(.75,.12,.06),"lifering"),lifeRingWhite:f0(new ge(.8,.8,.78),"liferingw"),soil:f0(new ge(.12,.08,.05),"soil"),timberGreen:V0(new ge(.035,.11,.06),"timberGreen"),coir:ps(),hose:f0(new ge(.03,.22,.06),"hose"),soilMound:vs()}}function R1(o,t,e,a){const n=new Ge,r=new Ge,s=new Ge;s.horizontal(t,Ya);const u=t.map(([i,l],f)=>{const[h,p]=t[(f+t.length-1)%t.length],[d,v]=t[(f+1)%t.length],g=Math.hypot(v-p,d-h);return(m,S)=>[i+(v-p)*m/g,S,l-(d-h)*m/g]});let c=0;for(let i=0;i<t.length;i++){const l=(i+1)%t.length,f=u[i],h=u[l],p=c+Math.hypot(t[i][0]-t[l][0],t[i][1]-t[l][1]);r.quadUV(f(0,-.4),h(0,-.4),h(0,0),f(0,0),[c,-.4],[p,-.4],[p,0],[c,0]);const d=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let v=1;v<d.length;v++){const g=d[v-1],m=d[v];n.quadUV(f(...g),h(...g),h(...m),f(...m),[c,0],[p,0],[p,.03],[c,.03])}c=p}for(const[i,l,f]of[[r,e.poolTile,"mosaic"],[n,e.coping,"coping"],[s,e.water,"water"]]){const h=new We(i.build(),l);h.name=a+"-"+f,h.receiveShadow=!0,h.castShadow=f==="coping",o.add(h)}}function Ns(o){const t=new Kt;t.name="pool-gardens";const e=[];R1(t,Yo,o,"north"),R1(t,Ho,o,"middle");const a=[],n=(m,S=.022)=>{const b=new Cn(m.map(k=>new ee(...k)));a.push(new En(b,m.length*7,S,10,!1))},r=(m,S)=>{a.push(new Dt(.055,.07,.028,16).translate(m,.014,S))};function s(m,S,b){const[k,P]=b,y=S[0]-m[0],T=S[1]-m[1],A=Math.hypot(y,T);for(const ce of[-1,1]){const[O,N]=ce<0?m:S,U=k+y*ce/2,pe=P+T*ce/2;r(O,N),n([[O,0,N],[O,.59,N],[(O+U)/2,.79,(N+pe)/2],[U,.56,pe],[U,-.96,pe]]),e.push({x:O,z:N,r:.09})}for(const ce of[-.12,-.44,-.76])a.push(new C0(A,.028,.1).rotateY(-Math.atan2(T,y)).translate(k,ce,P))}s([-178.11,23.3],[-177.61,23.28],[-177.88,22.37]),s([-172.45,17.46],[-172,17.43],[-172.72,16.35]),s([-134.86,92.71],[-134.94,92.21],[-134.17,92.55]);for(const[m,S,b,k]of[[-179.26,17.59,.44,.898],[-125.17,87.38,.25,.968]])for(const P of[-.35,.35]){const y=(A,ce)=>[m+A*b-P*k,ce,S+A*k+P*b],T=y(-.35,0);r(T[0],T[2]),n([T,y(-.35,.68),y(-.21,.86),y(.12,.8),y(.95,.39),y(1.11,.21),y(1.11,-.74)]),e.push({x:T[0],z:T[2],r:.08})}for(const m of[90.21,90.59])r(-121.7,m),n([[-121.7,0,m],[-121.7,1.8,m],[-121.7-.03,1.99,m],[-121.7-.19,2.13,m],[-121.7-.33,2.13,m],[-121.7-.36,2.09,m]],.024),a.push(new Dt(.031,.068,.046,20).translate(-121.7-.36,2.07,m)),a.push(new Dt(.027,.03,.07,16).rotateZ(Math.PI/2).translate(-121.7-.041,1.04,m)),e.push({x:-121.7,z:m,r:.07});const u=new Ge;u.box(-136.69,0,92.81,-136.31,.006,93.19);const c=new Dt(.14,.14,.008,48).translate(-135.1,.004,93.7),i=new We(a0([u.build(),c]),o.coping);i.receiveShadow=!0,t.add(i);const l=new Dt(.15,.15,.006,48).translate(-136.5,.009,93),f=new Dt(.012,.012,.003,12).translate(-135.02,.009,93.7),h=new We(a0([l,f]),o.ironBlack);h.receiveShadow=!0,t.add(h);for(const m of[.054,.079,.104,.129])a.push(new F0(m,.004,6,48).rotateX(Math.PI/2).translate(-136.5,.013,93));for(let m=0;m<4;m++)a.push(new C0(.27,.005,.008).rotateY(m*Math.PI/4).translate(-136.5,.014,93));a.push(new Dt(.042,.042,.01,24).translate(-136.5,.015,93));const p=[],d=[];for(const[m,S]of[[-181.36,16],[-170.94,16.86],[-178.35,24.68],[-121.37,89.15],[-135.77,95.35]]){const b=Math.atan2((S>80?-128.57:-176.66)-m,(S>80?91.95:20.09)-S);r(m,S),a.push(new Dt(.025,.031,1.23,12).translate(m,.615,S));const k=P=>P.translate(0,0,.104).rotateY(b).translate(m,.92,S);a.push(new C0(.042,.04,.21).rotateY(b).translate(m+.08*Math.sin(b),1.135,S+.08*Math.cos(b))),p.push(k(new F0(.287,.064,14,56)));for(let P=0;P<4;P++)d.push(k(new F0(.287,.066,14,6,.32).rotateZ(P*Math.PI/2-.16))),d.push(k(new F0(.351,.006,6,16,Math.PI/2).rotateZ(P*Math.PI/2)));e.push({x:m,z:S,r:.13})}for(const[m,S]of[[a,o.steel],[p,o.lifeRing],[d,o.lifeRingWhite]]){const b=new We(a0(m),S);b.castShadow=b.receiveShadow=!0,t.add(b)}const v=new Ge,g=new Ge;v.box(-.55,0,-.45,.55,.51,.45),v.box(-.575,.51,-.475,.575,.57,.475);for(const m of[-1,1]){const S=m*.265;g.box(S-.235,.048,.45,S+.235,.477,.454);for(let b=0;b<10;b++)v.box(S-.228,.062+.04*b,.454,S+.228,.09+.04*b,.472);g.box(S-.02,.38,.471,S+.02,.42,.485)}for(const[m,S]of[[v,o.painted],[g,o.ironBlack]]){const b=new We(m.build(),S);b.position.set(-171.28,0,19.6),b.rotation.y=40.1*Math.PI/180,b.castShadow=b.receiveShadow=!0,t.add(b)}return e.push({x:-171.28,z:19.6,r:.72}),{group:t,obstacles:e}}function Ws(o,t){const a=Math.max(96,Math.round(512/t*.22)),n=document.createElement("canvas");n.width=512,n.height=a;const r=n.getContext("2d");r.fillStyle="#e9e6dc",r.fillRect(0,0,512,a);const s=Math.max(1,Math.round(t/.15));r.strokeStyle="rgba(120,120,110,0.55)",r.lineWidth=2;for(let c=1;c<s;c++)r.beginPath(),r.moveTo(c/s*512,0),r.lineTo(c/s*512,a),r.stroke();if(r.strokeStyle="#1d3f8f",r.lineWidth=a*.06,r.strokeRect(a*.07,a*.07,512-a*.14,a-a*.14),r.fillStyle="#1d3f8f",r.font="600 "+Math.round(a*.5)+"px Georgia, 'Times New Roman', serif",r.textAlign="center",r.textBaseline="middle",r.fillText(o,512/2,a*.54,512*.86),o==="CALLE ELENA 18 36"){r.clearRect(0,0,512,a);let c=0;for(const i of o.split(" ")){const l=i.length*34;r.fillStyle="#14181e",r.fillRect(c,15,l,66),r.fillStyle="#faf9ed",r.font="bold 44px Georgia, serif",r.fillText(i,c+l/2,50,l-6),c+=l+12}}if(o==="CALLE DE ELENA"||o==="CALLE MIGUEL 1 19"){const c=o.includes("MIGUEL"),i=512/o.length;r.clearRect(0,0,512,a),r.font="bold "+Math.round(a*.81)+"px Georgia, serif",[...o].forEach((l,f)=>{l!==" "&&(r.fillStyle=c?"#181923":"#fffced",r.fillRect(f*i+1,0,i-2,a),r.fillStyle=c?"#fffced":"#171827",r.fillText(l,(f+.5)*i,a*.54,i-5))})}const u=new Vo(n);return u.colorSpace=N1,u.anisotropy=4,u}function $0(o,t=18){return new U1(o.map(([e,a])=>new et(e,a)),t)}function Us(o,t){const e=new Kt;e.name="props";const a=[],n=[];for(const l of t.signs){const f=l.text.length<=3?.18:.22,h=new V1(l.w,f),p=no(Ws(l.text,l.w),new ge(.8,.8,.76),"sign-"+l.text.replace(/\s/g,"")),d=new We(h,p);d.position.set(l.x+l.nx*.012,l.y,l.z+l.nz*.012),d.lookAt(l.x+l.nx,l.y,l.z+l.nz),e.add(d)}const r=$0([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),s=$0([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),u=$0([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),c=$0([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),i=(l,f,h,p,d="none",v=!1)=>{const g=new We(v?u:p?r:s,v?o.ceramicBlue:o.pot);g.position.set(l,f+.03,h);const m=new We(c,o.pot);m.position.set(l,f,h),m.scale.setScalar(p?1:.7),m.receiveShadow=!0,e.add(m),g.rotation.y=l*3.1,g.castShadow=!0,g.receiveShadow=!0,e.add(g);const S=p?.5:v?.55:.31;a.push({x:l,y:f+S+(p?.45:.26),z:h,r:p?.48:.28,n:p?520:180,flower:d}),n.push({x:l,z:h,r:p?.38:.25})};for(const l of[-1,1]){const[f,h]=re(Ie,8.25,l);i(f,ze,h,!0)}for(const[l,f]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[h,p]=re(Ie,l,f);i(h,ze,p,!1);for(let d=0;d<3;d++){const[v,g]=re(Ie,l+.24*d,f);a.push({x:v,y:ze+.81+d*.23+(f>0?.12:0),z:g,r:.34+.03*d,n:235})}}for(const[l,f,h]of[[1.78,-Le+.35,!0],[1.68,Le-.35,!0],[5.6,-Le+.3,!1]]){const[p,d]=re($e,l,f);i(p,Te,d,h,"none",!h)}for(const l of[-1,1]){const[f,h]=re(Be,pt-1.72,l*.86);i(f,Te,h,!1,"red")}for(const[l,f]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])i(l,0,f,!1,"red");{const l=new Ge,[f,h]=re($e,5.75,Le-.28),p=$e.ax,d=$e.az;for(let g=-2;g<=2;g++)l.obox(f+$e.cx*g*.082,h+$e.cz*g*.082,p,d,1.5,.074,.42,.46);for(const g of[.55,.67,.79])l.obox(f+$e.cx*.17,h+$e.cz*.17,p,d,1.5,.045,g,g+.105);for(const g of[-.65,.65])l.obox(f+p*g,h+d*g,p,d,.06,.4,0,.42),l.obox(f+p*g+$e.cx*.17,h+d*g+$e.cz*.17,p,d,.05,.05,.42,.9);const v=new We(l.build().translate(0,Te,0),o.timberBench);v.castShadow=!0,v.receiveShadow=!0,e.add(v),n.push({x:f+p*.5,z:h+d*.5,r:.35},{x:f-p*.5,z:h-d*.5,r:.35})}return{group:e,balls:a,obstacles:n}}const Vs=`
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
}`,Bs=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function Os(o){const t=new Kt;t.name="motes";const e=[];for(const n of o){const r=new Float32Array(n.n*3),s=new Float32Array(n.n*4);for(let d=0;d<n.n;d++)s[d*4]=Math.random(),s[d*4+1]=Math.random(),s[d*4+2]=Math.random(),s[d*4+3]=Math.random();const u=new Gt;u.setAttribute("position",new t1(r,3)),u.setAttribute("aSeed",new t1(s,4));const c=n.a1-n.a0,i=n.c1-n.c0,l=new Uo({vertexShader:Vs,fragmentShader:Bs,uniforms:{uTime:we.uTime,uSunColor:we.uSunColor,tShadow:{value:null},uShadowMat:{value:new Et},uBoxMin:{value:new ee(0,n.y0,0)},uBoxSize:{value:new ee(c,n.y1-n.y0,i)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:Rn,depthWrite:!1,transparent:!0}),f=new qn(u,l);f.frustumCulled=!1;const[h,p]=re(n.f,n.a0,n.c0);f.matrixAutoUpdate=!1,f.matrix.makeBasis(new ee(n.f.ax,0,n.f.az),new ee(0,1,0),new ee(n.f.cx,0,n.f.cz)),f.matrix.setPosition(h,0,p),f.renderOrder=20,t.add(f),e.push(l)}return{group:t,bind:(n,r)=>{const s=n.shadow.map;for(const u of e)u.uniforms.tShadow.value=s?s.texture:null,u.uniforms.uShadowMat.value.copy(n.shadow.matrix),u.uniforms.uPx.value=r,u.uniforms.uBias.value=Math.abs(n.shadow.bias)*1.5+3e-4,u.visible=!!s}}}const Qt=[];async function Hs(o,t,e){const a=new Kt;a.name="world";const n=js(),r=()=>new Promise(C=>setTimeout(C,0));t(.05,"Laying the terracotta");const s=()=>new Tt,u=C=>({value:new Tt(C.ox,C.oz,C.ax,C.az)}),c={uEva:u(Lt),uSouth:u(bt),uGateway:{value:new Tt(Xe.ox,Xe.oz,Xe.ax,Xe.az)},uLaneA:{value:Array.from({length:16},s)},uLaneB:{value:Array.from({length:16},s)},uRectA:{value:Array.from({length:8},s)},uRectB:{value:Array.from({length:8},s)},uRectC:{value:Array.from({length:8},s)},uMatA:{value:Array.from({length:4},s)},uDeck:{value:new Tt(Me.x0,Me.x1,Me.z0,Me.z1)}};let i=0;for(const C of St){let Q=0;for(let me=0;me+1<C.pts.length&&i<c.uLaneA.value.length;me++){const ve=C.pts[me],oe=C.pts[me+1];c.uLaneA.value[i].set(ve[0],ve[1],oe[0],oe[1]),c.uLaneB.value[i].set(C.hw,C.front,Q,C.kind),Q+=Math.hypot(oe[0]-ve[0],oe[1]-ve[1]),i++}}st.forEach((C,Q)=>{c.uRectA.value[Q].set(C.f.ox,C.f.oz,C.f.ax,C.f.az),c.uRectB.value[Q].set(C.a0,C.a1,C.c0,C.c1),c.uRectC.value[Q].set(C.kind,C.y,0,0)}),Qt.length=0;{const{along:C,across:Q}=vt.pebbleMat,[me,ve]=re(Ie,(C[0]+C[1])/2,(Q[0]+Q[1])/2);Qt.push([me,ve,(C[1]-C[0])/2,Math.atan2(Ie.az,Ie.ax)]);const[oe,M]=re(Be,4.85,0);Qt.push([oe,M,.76,Math.atan2(Be.az,Be.ax)]);const[I,H]=re($e,4.9,0);Qt.push([I,H,.8,Math.atan2($e.az,$e.ax)])}Qt.forEach((C,Q)=>c.uMatA.value[Q].set(C[0],C[1],C[2],C[3]));const l=es(c),f=new We(new V1(170,170).rotateX(-Math.PI/2),l);f.position.set(-160,0,50),f.receiveShadow=!0,f.name="ground",a.add(f);{const C=new Gt,Q=[[1,ht,-Pe,.12],[vt.level.rampLength,ht,.12,Pe],[ht,Ye.a1,-Ye.hw,Ye.hw],[at.a0,at.a1+.3,-1.7,at.hw]],me=[],ve=[];for(const[I,H,$,q]of Q){const F=me.length/3;for(const[Y,le]of[[I,$],[H,$],[H,q],[I,q]]){const[w,x]=re(Ie,Y,le);me.push(w,ze,x)}ve.push(F,F+2,F+1,F,F+3,F+2)}if(C.setAttribute("position",new He(me,3)),C.setAttribute("normal",new He(me.map((I,H)=>H%3===1?1:0),3)),C.setAttribute("uv",new He(new Array(me.length/3*2).fill(0),2)),C.setIndex(ve),C.computeVertexNormals(),C.getAttribute("normal").getY(0)<0){for(let I=0;I<ve.length;I+=3)[ve[I+1],ve[I+2]]=[ve[I+2],ve[I+1]];C.setIndex(ve),C.computeVertexNormals()}const M=new We(C,l);M.receiveShadow=!0,a.add(M)}await r();const h=new Ge,p=(C,Q,me,ve,oe,M,I=M)=>{const H=($,q,F)=>{const[Y,le]=re(C,$,q);return[Y,F,le]};h.quad(H(Q,ve,M),H(Q,oe,M),H(me,oe,I),H(me,ve,I))},d=-1.075;p(Ke,0,it,d,.02,0,Te);const[v,g]=re(Ke,0,d),[m,S]=re(Ke,it,d),b=[-Ke.cx,0,-Ke.cz];h.tri(h.vertex([v,0,g],b,0,0),h.vertex([m,Te,S],b,it,Te),h.vertex([m,0,S],b,it,0)),Yt.forEach((C,Q)=>p(Ke,C,Yt[Q+1]??it,.02,.77,Te*(Q+1)/Yt.length)),a.add(ws(n,l)),p(Ke,it,$1,-1.12,1.12,Te);const k=(C,Q=!1)=>{const me=I=>Ne(Ke,...re($e,I,C))[1],ve=Q?rt:(-1.12-me(0))/(me(1)-me(0)),[oe,M]=re($e,ve,C);return[oe,Te+(Q?.001:0),M]};h.quad(k(-Le),k(Le),k(Le,!0),k(-Le,!0)),p(Lt,0,qe.end,-.64,qe.across[0],0,.5),qe.risers.forEach((C,Q)=>p(Lt,C,qe.risers[Q+1]??qe.end,qe.across[0],qe.across[1],.5*(Q+1)/qe.risers.length));const P=St.find(C=>C.id==="miguel-inner");for(let C=1;C<P.pts.length;C++){const[Q,me]=P.pts[C-1],[ve,oe]=P.pts[C],M=tt([Q,me],[ve-Q,oe-me]);p(M,-.07,Math.hypot(ve-Q,oe-me)+.07,-1.15,1.15,Te+5e-4*C)}const y=(C,Q)=>{const[me,ve]=re(Be,-.35,C);if(Q)return[me,Te+.002,ve];const M=(-1.5-Ne(ot,me,ve)[1])/(Be.ax*ot.cx+Be.az*ot.cz);return[me+Be.ax*M,Te,ve+Be.az*M]};h.quad(y(-1.27,!0),y(1.27,!0),y(1.27,!1),y(-1.27,!1)),Z1.draw(h);const T=new We(h.build(),l);T.receiveShadow=!0,T.name="cervantes-upper-lane",a.add(T),t(.2,"Raising the walls");const A=Fs(n);A.signs.push(...Kn),a.add(A.group),a.add(Ms(n,e.foliageDensity)),await r(),t(.45,"Filling the pools");const ce=Ns(n);a.add(ce.group);const O=Us(n,A);a.add(O.group),await r();const N=[...ce.obstacles,...O.obstacles],U=(C,Q)=>{const[me,ve]=Ne(Ie,C,Q);if(me>=Ye.a1-.34&&me<=at.a1&&Math.abs(ve)<at.hw)return!1;const oe=me>ht-.55?1.15:Pe;let M=me>=-1.38&&me<Ye.a1-.34&&Math.abs(ve)<oe-.22;if(Co(me,ve,.22)&&(M=!0),me>=0&&me<Ye.a1&&Math.abs(ve)<Pe&&!M)return!1;for(const G of St){const E=Xt(G,C,Q);E.d<=G.hw-.05&&E.s>=G.walk[0]&&E.s<=G.walk[1]&&(M=!0)}if(!M)for(const G of st)ft(G,C,Q,-.22)&&(M=!0);!M&&C>Me.x0+.25&&C<Me.x1&&Q>Me.z0+.25&&Q<Me.z1-.25&&(M=!0),!M&&C>-137.65&&C<-119.7&&Q>85.8&&Q<99.3&&(M=Ao(C,Q)||C>-137.58+Math.max(0,Q-89.43)*.45&&C<-121&&Q>86.3&&Q<98);const[I,H]=Ne(_0,C,Q);I>=-.56&&I<e0-.22&&Math.abs(H)<.31&&(M=!0);const[$,q]=Ne(Lt,C,Q);if($>=0&&$<qe.end&&(q<-.6||q>qe.across[1])&&Math.abs(q)<1.4||$>2.4&&$<3.7&&Math.abs(q)>.61&&Math.abs(q)<1.4||(M=Hn(C,Q)??M,ja(C,Q)||!M&&!La(C,Q))||Q>89&&Q<101&&C<-134&&C>-140&&(Ut(C,Q,Io)||Vn(C,Q,Io)<.22))return!1;const[F,Y]=Ne(Be,C,Q);if(F>pt-1.39&&F<pt-.78&&Math.abs(Y)>.8&&Math.abs(Y)<1.8||F>-.78&&F<.1&&Math.abs(Y)>.63&&Math.abs(Y)<1.9)return!1;const[le,w]=Ne(Xe,C,Q);if(le>-1&&le<.4&&Math.abs(w)>.51&&Math.abs(w)<3.9)return!1;const[x,R]=Ne($e,C,Q);if(Math.abs(x-rt+.15)<.36&&Math.abs(R)>.9&&Math.abs(R)<Le+.3||x>xt-.48&&x<xt+.15&&Math.abs(R)>1.14&&Math.abs(R)<1.94||Va(C,Q,.38)||Ua(C,Q,.38))return!1;for(const G of N)if(Math.hypot(C-G.x,Q-G.z)<G.r+.2)return!1;return!0};t(.6,"Training the bougainvillea");const pe=Ds(n,A,e.foliageDensity,(C,Q,me)=>_o(C,Q,me),O.balls);a.add(pe.group);for(const C of pe.obstacles)N.push(C);await r();const he=[];for(const C of A.lanterns.filter(Q=>Q.hanging)){const Q=new Gn(16761993,1.3,6.5,2);Q.position.set(C.x,C.y-.9,C.z),Q.castShadow=!1,a.add(Q),he.push(Q)}const te=[];{const[C,Q]=re(Ie,ht/2,0);te.push([C,Q,Ie.ax,Ie.az,ht/2,Pe,R0,2.4]);const[me,ve]=re($e,(rt+xt)/2,0),[oe,M]=re(Be,pt/2,0);te.push([oe,M,Be.ax,Be.az,pt/2,1.27,Pt,1.5]),te.push([me,ve,$e.ax,$e.az,(rt-xt)/2,Le,Pt,2.2])}te.forEach((C,Q)=>{we.uCoverA.value[Q].set(C[0],C[1],C[2],C[3]),we.uCoverB.value[Q].set(C[4],C[5],C[6],C[7])});const se=te.map(C=>({cx:C[0],cz:C[1],ax:C[2],az:C[3],halfLen:C[4]+1.2,halfWidth:C[5]+.2,height:C[6]+.2,density:.2}));{const C=Ye.a0,Q=at.a1,[me,ve]=re(Ie,(C+Q)/2,0);se.push({cx:me,cz:ve,ax:Ie.ax,az:Ie.az,halfLen:(Q-C)/2,halfWidth:Ye.hw+.2,height:3.6,density:.18})}const ke=(C,Q)=>{for(const me of te){const ve=C-me[0],oe=Q-me[1],M=ve*me[2]+oe*me[3],I=-ve*me[3]+oe*me[2];if(Math.abs(M)<me[4]&&Math.abs(I)<me[5]+.1)return Math.min(1,(me[4]-Math.abs(M))/2)}return 0},De=(C,Q)=>{for(const oe of Qt){const M=C-oe[0],I=Q-oe[1],H=Math.cos(oe[3]),$=Math.sin(oe[3]);if(Math.abs(H*M+$*I)<oe[2]&&Math.abs(-$*M+H*I)<(oe===Qt[0]?.6:oe[2]*.86))return"pebble"}const[me,ve]=Ne(Ie,C,Q);if(Co(me,ve)&&Math.abs(ve)>Pe)return"tile";if(me>0&&me<1.65&&ve>.12&&ve<Pe)return"rubber";for(const oe of st)if(ft(oe,C,Q)&&oe.kind===2)return"glaze";if(Ao(C,Q)||Q>85&&C>-139)return"deck";for(const oe of St)if(Xt(oe,C,Q).d<oe.hw&&oe.kind===2)return"glaze";return"tile"},xe=Os([{f:Ie,a0:.2,a1:ht,c0:-Pe+.05,c1:Pe-.05,y0:ze+.1,y1:R0-.1,n:1400},{f:Ie,a0:ht,a1:at.a1,c0:-1.7,c1:at.hw,y0:ze+.1,y1:3.3,n:1600}]);a.add(xe.group),o.add(a),t(1,"Ready");const Se=[...pe.emitters,{x:Ro[0],z:Ro[1],kind:"pool"},{x:Eo[0],z:Eo[1],kind:"pool"}];return{group:a,mats:n,arch:A,walkable:U,groundY:J1,surfaceAt:De,coverAt:ke,airs:se,lights:he,emitters:Se,motes:xe}}class $s{constructor(t){X(this,"x",0);X(this,"z",0);X(this,"yaw",0);X(this,"pitch",0);X(this,"eye",1.62);X(this,"y",0);X(this,"vx",0);X(this,"vz",0);X(this,"phase",0);X(this,"crouchT",0);X(this,"yawVel",0);X(this,"dip",0);X(this,"lastGround",0);X(this,"onStep",null);X(this,"speed",0);this.env=t}teleport(t,e,a,n,r){this.x=t,this.z=e,this.yaw=a*Math.PI/180,this.pitch=n*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(t,e),this.y=r!==void 0?r-this.eye:this.lastGround}update(t,e,a){var b;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(t,.001)*.15;const n=e.crouch?1:0;this.crouchT+=(n-this.crouchT)*Math.min(1,t*8);const r=e.crouch?.75:e.run?2.7:1.4,s=Math.sin(this.yaw),u=-Math.cos(this.yaw),c=Math.cos(this.yaw),i=Math.sin(this.yaw);let l=s*e.move.y+c*e.move.x,f=u*e.move.y+i*e.move.x;const h=Math.hypot(l,f);h>1&&(l/=h,f/=h);const p=l*r,d=f*r,v=h>.01?7:9;this.vx+=(p-this.vx)*Math.min(1,t*v),this.vz+=(d-this.vz)*Math.min(1,t*v);const g=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*t/.08));for(let k=0;k<g;k++){const P=this.vx*t/g,y=this.vz*t/g,T=this.x+P,A=this.z+y;this.env.walkable(T,A)?(this.x=T,this.z=A):this.env.walkable(T,this.z)?(this.x=T,this.vz*=.5):this.env.walkable(this.x,A)?(this.z=A,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}this.speed=Math.hypot(this.vx,this.vz);const m=this.env.groundY(this.x,this.z);Math.abs(m-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=m,this.y+=(m-this.y)*Math.min(1,t*10),this.dip*=Math.exp(-t*7);const S=this.phase;this.phase+=this.speed*t*(e.run?2.15:2.6),Math.floor(S/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((b=this.onStep)==null||b.call(this,this.speed))}apply(t,e,a){const n=this.eye-(this.eye-1.05)*this.crouchT,r=e,s=Math.min(1,this.speed/2.7),u=Math.abs(Math.sin(this.phase))*(.022+.03*s)*r*Math.min(1,this.speed/.6),c=Math.sin(this.phase)*.012*r*Math.min(1,this.speed/.6),i=Math.sin(a*1.6)*.004*r,l=Math.cos(this.yaw),f=Math.sin(this.yaw);t.position.set(this.x+l*c,this.y+n+u+i-this.dip*r,this.z+f*c),t.rotation.order="YXZ";const h=In.clamp(-this.yawVel*.012,-.05,.05)*r+Math.sin(this.phase*.5)*.004*r*s;t.rotation.set(this.pitch+Math.sin(a*.9)*.002*r,-this.yaw,h)}}function q1(o,t,e=!1){const a=Math.floor(o.sampleRate*t),n=o.createBuffer(2,a,o.sampleRate);for(let r=0;r<2;r++){const s=n.getChannelData(r);let u=0,c=0,i=0;for(let l=0;l<a;l++){const f=Math.random()*2-1;e?(u=.99765*u+f*.099,c=.963*c+f*.2965,i=.57*i+f*1.0526,s[l]=(u+c+i+f*.1848)*.18):s[l]=f}}return n}function G1(o,t,e){const a=Math.floor(o.sampleRate*t),n=o.createBuffer(2,a,o.sampleRate);for(let r=0;r<2;r++){const s=n.getChannelData(r);for(let u=0;u<a;u++){const c=u/o.sampleRate;s[u]=(Math.random()*2-1)*Math.pow(1-c/t,3)*.5}for(const u of e){const c=Math.floor((u+r*.0031)*o.sampleRate);c<a&&(s[c]+=.6*(1-u/t))}}return n}class Ys{constructor(t){X(this,"ctx",null);X(this,"master");X(this,"dry");X(this,"wetIn");X(this,"wetOut");X(this,"passageSend");X(this,"courtSend");X(this,"noise");X(this,"pink");X(this,"cicadas",[]);X(this,"pools");X(this,"poolGain");X(this,"poolPanner");X(this,"outside");X(this,"nextSong",0);X(this,"nextVoice",0);X(this,"birds");X(this,"whistle");X(this,"enabled",!0);this.pools=t.filter(e=>e.kind==="pool"),this.birds=t.filter(e=>e.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e,e.resume(),this.noise=q1(e,3),this.pink=q1(e,6,!0);const a=e.createBiquadFilter();a.type="highpass",a.frequency.value=36;const n=e.createDynamicsCompressor();n.threshold.value=-18,n.ratio.value=3,this.master=e.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,e.currentTime,.18),this.master.connect(a).connect(n).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.outside=e.createGain(),this.outside.connect(this.dry),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const r=e.createConvolver();r.buffer=G1(e,.75,[.009,.018,.027,.041,.055]);const s=e.createConvolver();s.buffer=G1(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(r).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(s).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(t){t&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=t,this.ctx&&this.master.gain.setTargetAtTime(t?.9:0,this.ctx.currentTime,.1)}loop(t,e=1){const a=this.ctx.createBufferSource();return a.buffer=t,a.loop=!0,a.playbackRate.value=e,a.loopStart=Math.random()*.5,a.start(0,Math.random()*t.duration),a}panner(t,e,a,n=3,r=1.2){const s=this.ctx.createPanner();return s.panningModel="HRTF",s.distanceModel="inverse",s.refDistance=n,s.rolloffFactor=r,s.positionX.value=t,s.positionY.value=e,s.positionZ.value=a,s}beds(){const t=this.ctx;{const n=this.loop(this.pink,1),r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.4;const s=t.createGain();s.gain.value=.016;const u=t.createOscillator();u.frequency.value=.07;const c=t.createGain();c.gain.value=.009,u.connect(c).connect(s.gain),u.start(),n.connect(r).connect(s).connect(this.outside)}for(const[n,r,s]of[[-214,8.3,.67],[-75,11.8,.84]]){const u=t.createBiquadFilter();u.type="lowpass",u.frequency.value=750,u.Q.value=-3;const c=t.createGain();c.gain.value=.037;const i=t.createOscillator();i.frequency.value=1/r;const l=t.createGain();l.gain.value=.022,i.connect(l).connect(c.gain);const f=t.createGain();f.gain.value=420,i.connect(f).connect(u.frequency),i.start(),this.loop(this.pink,s).connect(u).connect(c).connect(this.panner(n,0,250,85,.35)).connect(this.outside)}const e=this.birds,a=[];for(const n of e)a.every(r=>Math.hypot(r.x-n.x,r.z-n.z)>12)&&a.push(n);for(const n of a.slice(0,7)){const r=this.loop(this.noise,1),s=t.createBiquadFilter();s.type="bandpass",s.frequency.value=4200+Math.random()*2500,s.Q.value=6;const u=t.createGain();u.gain.value=0;const c=t.createOscillator();c.type="square",c.frequency.value=55+Math.random()*60;const i=t.createGain();i.gain.value=.5,c.connect(i).connect(u.gain),c.start();const l=t.createGain();l.gain.value=0;const f=this.panner(n.x,3.5,n.z,2.5,1.4);r.connect(s).connect(u).connect(l).connect(f),f.connect(this.dry),f.connect(this.wetIn),this.cicadas.push({g:l,p:f,x:n.x,z:n.z})}{const n=this.loop(this.noise,.5),r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=600,r.Q.value=3,this.poolGain=t.createGain(),this.poolGain.gain.value=0;const s=t.createOscillator();s.frequency.value=.6;const u=t.createGain();u.gain.value=300,s.connect(u).connect(r.frequency),s.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),n.connect(r).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=t.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=t.currentTime+.65}song(t,e){const a=this.ctx,n=this.nextVoice;this.nextVoice=1-n;const r=this.birds.filter(f=>{const h=Math.hypot(t-f.x,e-f.z);return h>5&&h<17}),s=r[Math.floor(Math.random()*r.length)]??this.birds[0];if(!s){this.nextSong=1/0;return}const u=this.panner(s.x,4.4,s.z,8,.65);u.connect(this.outside);const c=.91+Math.random()*.18;let i=a.currentTime+.04;const l=(f,h,p,d,v)=>{const g=a.createOscillator();g.setPeriodicWave(this.whistle);const m=f*(.9+Math.random()*.2);g.frequency.setValueAtTime(h*c,i),g.frequency.exponentialRampToValueAtTime(p*c,i+m*.32),g.frequency.exponentialRampToValueAtTime(d*c,i+m*.86),g.frequency.exponentialRampToValueAtTime(d*c*.92,i+m);const S=a.createGain();S.gain.setValueAtTime(0,i);const b=v*(2+Math.random()*.5);S.gain.linearRampToValueAtTime(b,i+.012),S.gain.exponentialRampToValueAtTime(b*.65,i+m*.62),S.gain.linearRampToValueAtTime(0,i+m),g.connect(S).connect(u),g.start(i),g.stop(i+m),i+=m+.008+Math.random()*.014};if(!n)l(.19,1740,2310,2100,.021),l(.1,2040,1790,1590,.016),i+=.08+Math.random()*.12,l(.13,1470,1690,2590,.019),Math.random()<.7&&l(.15,2610,2490,1780,.014);else{l(.095,2980,3550,2460,.012),i+=.1;const f=3+Math.floor(Math.random()*4);for(let h=0;h<f;h++){const p=3420-h*95;l(.062,p,p*1.15,p*.75,.012-h*.001)}}this.nextSong=i+2.2+Math.random()*4.8}step(t,e,a){if(!this.ctx||!this.enabled)return;const n=this.ctx,r=n.currentTime,s=n.createBufferSource();s.buffer=this.noise;const u=n.createBiquadFilter(),c=n.createBiquadFilter(),i=n.createGain(),l=(a?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);let f=.06;switch(t){case"glaze":u.type="bandpass",u.frequency.value=3200,u.Q.value=1.5,f=.09;break;case"pebble":u.type="bandpass",u.frequency.value=2200,u.Q.value=.6,f=.12;break;case"rubber":u.type="lowpass",u.frequency.value=320,u.Q.value=.7,f=.08;break;case"deck":u.type="bandpass",u.frequency.value=1500,u.Q.value=1,f=.05;break;default:u.type="bandpass",u.frequency.value=2400,u.Q.value=1.1,f=.06}if(c.type="peaking",c.frequency.value=350,c.gain.value=8,i.gain.setValueAtTime(0,r),i.gain.linearRampToValueAtTime(.32*l,r+.004),i.gain.exponentialRampToValueAtTime(.001,r+f),s.playbackRate.value=.94+Math.random()*.12,s.connect(u).connect(c).connect(i),i.connect(this.dry),i.connect(this.wetIn),s.start(r,Math.random()*2,f+.02),t==="pebble")for(let h=1;h<3;h++){const p=n.createBufferSource();p.buffer=this.noise;const d=n.createGain();d.gain.setValueAtTime(0,r+h*.025),d.gain.linearRampToValueAtTime(.12*l,r+h*.025+.003),d.gain.exponentialRampToValueAtTime(.001,r+h*.025+.04),p.connect(u),p.connect(d).connect(this.dry),p.start(r+h*.025,Math.random()*2,.05)}}update(t,e,a,n,r,s){if(!this.ctx)return;const u=this.ctx,c=u.listener,i=u.currentTime;c.positionX&&(c.positionX.setTargetAtTime(t,i,.05),c.positionY.setTargetAtTime(e,i,.05),c.positionZ.setTargetAtTime(a,i,.05),c.forwardX.setTargetAtTime(Math.sin(n),i,.05),c.forwardY.value=0,c.forwardZ.setTargetAtTime(-Math.cos(n),i,.05),c.upX.value=0,c.upY.value=1,c.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*r,i,.3),this.courtSend.gain.setTargetAtTime(.25*(1-r),i,.3),this.cicadas.forEach((h,p)=>{const d=Math.max(0,Math.sin(s*(.09+p*.013)+p*2.1));h.g.gain.setTargetAtTime(.019*d*d*(1-.6*r),i,.5)});let l=1/0,f;for(const h of this.pools){const p=Math.hypot(t-h.x,a-h.z);p<l&&(l=p,f=h)}f&&(this.poolPanner.positionX.value=f.x,this.poolPanner.positionZ.value=f.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-l/14),i,.4),this.outside.gain.setTargetAtTime(1-r*.59,i,.32),this.enabled&&i>=this.nextSong&&this.song(t,a)}}const Xs={x0:-130,x1:34,z0:90,z1:245},Y0=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"}],_e=o=>document.getElementById(o);function y0(o,t){_e("loader-bar").style.width=Math.round(o*100)+"%",_e("loader-text").textContent=t}function jo(o){const t=_e("fatal");t.hidden=!1,t.innerHTML="<div><h2>The pilot cannot start</h2><p>"+o+"</p></div>",_e("loader").hidden=!0}const Ks=()=>new Promise(o=>requestAnimationFrame(()=>o()));function Zs(o,t){if(ft(st[1],o,t)||ft(st[2],o,t))return"Calle Elena · covered walkway";if(ft(st[3],o,t))return"Calle Miguel · covered passage";if(o>-139&&o<-118&&t>85.2)return"Middle pool";if(o>Me.x0&&o<Me.x1&&t>Me.z0&&t<Me.z1)return"North pool";let e="",a=9;for(const n of St){const r=Xt(n,o,t).d;r<a&&(a=r,e=n.name)}return e}async function Qs(){const o=ta(),t=Y0.find(z=>{var _;return z.id===((_=o.cam)==null?void 0:_.toUpperCase())}),e=t?Y0[0]:zo[0];t||Aa();{const z=new URLSearchParams(location.search);z.get("el")&&(p0.el=Number(z.get("el"))),z.get("az")&&(p0.az=Number(z.get("az")))}b0&&document.body.classList.add("touch"),o.hud||document.body.classList.add("nohud");const a=_e("view"),n=new h1(o.time?{time:o.time}:{});o.quality?n.value.quality=o.quality:b0&&!localStorage.getItem("villacana-pilot-settings-v2")&&(n.value.quality=h1.defaultQuality(!0)),(o.cam||!o.hud)&&(n.value.flashlight=!1);let r;try{r=new ya(a,()=>n.value)}catch(z){jo("WebGL 2 is required. "+z.message);return}if(!r.caps.webgl2||!r.caps.halfFloat){jo("This browser lacks WebGL 2 with half-float render targets.");return}r.debug=o.debug;const s=r.renderer,u=new Wo,c=new _n(62,16/9,.05,400);u.add(c),y0(.05,"Lighting the sky");const i=new Da(s);u.add(i.dome);const l=new Ln(16777215,1);l.castShadow=!0,u.add(l,l.target),r.sun=l;const f=new Fn(16773596,0,22,.42,.55,1.6);f.position.set(.12,-.18,0),f.target.position.set(0,-.3,-4),c.add(f,f.target);let h=e.shafts??1;r.viewEV=e.ev??0;let p=c1(n.value.time);const d=()=>{p=c1(n.value.time),l.color.copy(p.colour),l.intensity=we.uSunIntensity.value,r.sunColor.copy(p.colour).multiplyScalar(we.uSunIntensity.value/7),r.shaftGain=(n.value.time==="golden"?3.45:1)*h,r.flare=n.value.time==="midday"?.5:1,Ca(l,p.dir,o0[n.value.quality].shadowSize,t&&Xs),s.shadowMap.needsUpdate=!0,i.refreshEnvironment(u);const z=Math.max(.1,Math.sin(p.sun.elevation*Math.PI/180)),_=we.uSunIntensity.value*Math.pow(z,.6)*.42*(1+.9*we.uSkyWarm.value);we.uGroundBounce.value.setRGB(p.colour.r*.4*_,p.colour.g*.26*_,p.colour.b*.17*_)},v=o0[n.value.quality];r.setQuality(v);const g=()=>Math.min(window.devicePixelRatio||1,2),m=()=>o.w&&o.h?[o.w,o.h]:[window.innerWidth,window.innerHeight],S=()=>{const[z,_]=m();r.fit(z,_,o.w?1:g()),c.aspect=z/_,c.fov=z<_?78:62,c.updateProjectionMatrix()};S(),d(),y0(.15,t?"Building the Paseo":"Building Calle Elena"),await Ks();const b=t?await(await hn(async()=>{const{buildCoast:z}=await import("./index-BeP6HU_e.js");return{buildCoast:z}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildCoast(u):await Hs(u,(z,_)=>y0(.15+.7*z,_),v);r.setAirBoxes(b.airs),s.shadowMap.needsUpdate=!0;const k=new $s({walkable:b.walkable,groundY:b.groundY}),P=new Ys(b.emitters);P.setEnabled(n.value.sound);const y=t??ea(o.cam),T=(z,_=!0)=>{k.teleport(z.x,z.z,z.yaw,z.pitch,z.y);const K=z.time??"golden";_&&(r.viewEV=z.ev??0);const fe=z.sunEl??NaN,de=z.sunAz??NaN,Re=_?z.warm??0:we.uSkyWarm.value,be=!(Object.is(Ht.el,fe)&&Object.is(Ht.az,de))||Re!==we.uSkyWarm.value;if(we.uSkyWarm.value=Re,_&&(h=z.shafts??1,r.shaftGain=(n.value.time==="golden"?3.45:1)*h,Ht.el=fe,Ht.az=de),_&&(!o.time&&n.value.time!==K||be)){o.time||(n.value.time=K),d();const Je=document.getElementById("s-time");Je&&(Je.value=K)}if(r.glareWorld=null,r.glareAmt=0,_&&z.glare){k.apply(c,0,0),c.updateMatrixWorld();const Ze=new ee(z.glare[0]*2-1,z.glare[1]*2-1,.5).unproject(c).sub(c.position).normalize();r.glareWorld=c.position.clone().addScaledVector(Ze,11),r.glareAmt=z.glare[2]}const Ue=_e("compare");Ue.src="photos-ref/"+z.photo+".jpg"};T(y??e,!!y),k.apply(c,0,0),y0(.92,"Compiling shaders"),await s.compileAsync(u,c),y0(1,"Ready"),_e("loader").hidden=!0;let A=o.autostart||!o.hud?"play":"title",O=!!y&&(!o.hud||o.autostart)&&!o.hud;const N=new Set,U={move:new et,run:!1,crouch:!1,lookDX:0,lookDY:0};let pe=!1,he=!1;const te={id:-1,x:0,y:0,cx:0,cy:0},se={id:-1,x:0,y:0};let ke=!1,De=0,xe=0;const Se=.0022,C=_e("hud"),Q=_e("panel"),me=_e("title"),ve=z=>{const _=_e("toast");_.textContent=z,_.classList.add("show"),clearTimeout(ve.h),ve.h=window.setTimeout(()=>_.classList.remove("show"),1800)},oe=z=>{A=z,me.hidden=z!=="title",C.hidden=z==="title"||!o.hud,Q.hidden=z!=="pause",z!=="play"&&document.pointerLockElement&&document.exitPointerLock()};oe(A);const M=()=>{A==="play"&&n.value.sound&&P.start()};window.addEventListener("click",M),window.addEventListener("pointerdown",M),window.addEventListener("touchend",M,{passive:!0});const I=()=>{if(!(b0||!o.hud))try{const z=a.requestPointerLock();z&&typeof z.catch=="function"&&z.catch(()=>{})}catch{}};_e("explore").addEventListener("click",()=>{O=!1,oe("play"),I()});const H=()=>oe("pause");_e("title-gear").addEventListener("click",H),_e("btn-pause").addEventListener("click",H),_e("panel-close").addEventListener("click",()=>oe(me.hidden||A!=="title"?"play":"title")),_e("btn-resume").addEventListener("click",()=>{oe("play"),I()}),_e("btn-restart").addEventListener("click",()=>{T(e),oe("play"),I(),ve(t?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&A==="play"&&!b0&&oe("pause")}),a.addEventListener("click",()=>{A==="play"&&!document.pointerLockElement&&I()}),window.addEventListener("keydown",z=>{var _,K;z.repeat||M(),N.add(z.code),z.code==="Escape"&&(A==="pause"?(oe("play"),I()):A==="play"&&oe("pause")),A==="play"&&(z.code==="KeyF"&&!z.shiftKey&&(n.set("flashlight",!n.value.flashlight),ve(n.value.flashlight?"Torch on":"Torch off")),z.code==="KeyF"&&z.shiftKey&&((K=(_=document.documentElement).requestFullscreen)==null||K.call(_)),z.code==="KeyG"&&(n.set("bounce",!n.value.bounce),ve(n.value.bounce?"Bounced light on":"Bounced light off")),z.code==="KeyC"&&(pe=!pe),z.code==="KeyP"&&J())}),window.addEventListener("keyup",z=>N.delete(z.code)),window.addEventListener("blur",()=>N.clear()),document.addEventListener("mousemove",z=>{A==="play"&&(document.pointerLockElement===a?(U.lookDX+=z.movementX*Se,U.lookDY+=z.movementY*Se):ke&&(U.lookDX+=(z.clientX-De)*Se*1.4,U.lookDY+=(z.clientY-xe)*Se*1.4,De=z.clientX,xe=z.clientY))}),a.addEventListener("mousedown",z=>{ke=!0,De=z.clientX,xe=z.clientY}),window.addEventListener("mouseup",()=>ke=!1);const $=_e("stick"),q=$.querySelector("i");$.addEventListener("touchstart",z=>{const _=z.changedTouches[0],K=$.getBoundingClientRect();te.id=_.identifier,te.cx=K.left+K.width/2,te.cy=K.top+K.height/2,te.x=(_.clientX-te.cx)/(K.width/2),te.y=(_.clientY-te.cy)/(K.height/2),z.preventDefault()},{passive:!1});const F=z=>{for(const _ of Array.from(z.changedTouches))if(_.identifier===te.id){const K=$.getBoundingClientRect();let fe=(_.clientX-te.cx)/(K.width/2),de=(_.clientY-te.cy)/(K.height/2);const Re=Math.hypot(fe,de);Re>1&&(fe/=Re,de/=Re),te.x=fe,te.y=de,q.style.transform="translate("+fe*34+"px,"+de*34+"px)"}else _.identifier===se.id&&(U.lookDX+=(_.clientX-se.x)*.0048,U.lookDY+=(_.clientY-se.y)*.0048,se.x=_.clientX,se.y=_.clientY);z.preventDefault()},Y=z=>{for(const _ of Array.from(z.changedTouches))_.identifier===te.id&&(te.id=-1,te.x=te.y=0,q.style.transform=""),_.identifier===se.id&&(se.id=-1)};a.addEventListener("touchstart",z=>{if(A!=="play")return;const _=z.changedTouches[0];se.id<0&&(se.id=_.identifier,se.x=_.clientX,se.y=_.clientY),z.preventDefault()},{passive:!1}),window.addEventListener("touchmove",F,{passive:!1}),window.addEventListener("touchend",Y),window.addEventListener("touchcancel",Y),_e("btn-crouch").addEventListener("click",()=>pe=!pe),_e("btn-run").addEventListener("click",()=>{he=!he,_e("btn-run").classList.toggle("on",he)}),_e("btn-torch").addEventListener("click",()=>n.set("flashlight",!n.value.flashlight));const le=[["exposure",z=>(z>=0?"+":"")+z.toFixed(1)+" EV"],["bodycam",z=>Math.round(z*100)+"%"],["motion",z=>Math.round(z*100)+"%"],["sharpness",z=>Math.round(z*100)+"%"]];for(const[z,_]of le){const K=_e("s-"+z),fe=_e("o-"+z);K.value=String(n.value[z]),fe.textContent=_(Number(K.value)),K.addEventListener("input",()=>{n.set(z,Number(K.value)),fe.textContent=_(Number(K.value))})}const w=_e("s-quality"),x=()=>w.querySelectorAll("button").forEach(z=>z.classList.toggle("on",z.dataset.q===n.value.quality));x(),w.querySelectorAll("button").forEach(z=>z.addEventListener("click",()=>{const _=z.dataset.q;n.set("quality",_),r.setQuality(o0[_]),S(),d(),x(),ve(o0[_].label)}));const R=_e("s-time");R.value=n.value.time,R.addEventListener("change",()=>{n.set("time",R.value),d()});const G=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[z,_]of G){const K=_e(z);K.checked=!!n.value[_],K.addEventListener("change",()=>n.set(_,K.checked))}n.on((z,_)=>{for(const[K,fe]of G)fe===_&&(_e(K).checked=!!z[fe]);_==="sound"&&(P.setEnabled(z.sound),z.sound&&P.start())});const E=_e("photo-views");for(const z of[...zo,...Y0]){const _=document.createElement("button");_.innerHTML="<b>"+z.id+"</b>"+z.label,_.title=z.note+" ("+z.photo+")",_.addEventListener("click",()=>{if(Y0.includes(z)!==!!t){const K=new URL(location.href);K.searchParams.set("cam",z.id),location.assign(K);return}T(z),oe("play"),I()}),E.appendChild(_)}const L=_e("t-compare");L.addEventListener("change",()=>_e("compare").hidden=!L.checked);const J=()=>{r.render(u,c,{time:performance.now()/1e3,dt:1/60});const z=a.toDataURL("image/jpeg",.92),_=document.createElement("a"),K=new Date,fe=de=>String(de).padStart(2,"0");_.download="villacana-"+K.getFullYear()+"-"+fe(K.getMonth()+1)+"-"+fe(K.getDate())+"T"+fe(K.getHours())+"-"+fe(K.getMinutes())+"-"+fe(K.getSeconds())+".jpg",_.href=z,_.click(),ve("Still saved")};_e("btn-save").addEventListener("click",J),window.addEventListener("resize",S);let j=performance.now(),B=0,V=0,ue=0,W=0,Z="",ie=0;const ne={camera:c,pipeline:r,scene:u,store:n,world:b,player:k,frames:0,fps:0,openPanel:H,goHero:T};window.__pilot=ne;const ae=z=>{const _=Math.min(.1,(z-j)/1e3);j=z;const K=z/1e3;we.uTime.value=K;const fe=n.value;if(we.uBounce.value+=((fe.bounce?1:0)-we.uBounce.value)*Math.min(1,_*6),f.intensity=fe.flashlight?14:0,A==="play"&&!O){const de=Re=>N.has(Re)?1:0;U.move.set(de("KeyD")-de("KeyA")+te.x,de("KeyW")+de("ArrowUp")-de("KeyS")-de("ArrowDown")-te.y),U.lookDX+=(de("ArrowRight")-de("ArrowLeft"))*_*1.8,U.run=N.has("ShiftLeft")||N.has("ShiftRight")||he||Math.hypot(te.x,te.y)>.95,U.crouch=pe,k.update(_,U,fe.motion)}else A==="title"&&(U.lookDX=Math.sin(K*.15)*6e-4,U.lookDY=0,U.move.set(0,0),k.update(_,U,fe.motion));if(U.lookDX=0,U.lookDY=0,k.apply(c,O?0:fe.motion,K),i.follow(c),P.update(c.position.x,c.position.y,c.position.z,k.yaw,b.coverAt(k.x,k.z),K),A==="play"&&o.hud){const de=t?"Paseo · provisional":Zs(k.x,k.z);de!==Z&&(Z=de,ie=K,_e("place").textContent=de),_e("place").style.opacity=K-ie<3.5?"1":"0"}b.motes.group.visible=fe.shafts,b.motes.bind(l,r.height/(2*Math.tan(c.fov*Math.PI/360))),r.render(u,c,{time:K,dt:_}),B++,W++,ue+=_,ue>1&&(V=W/ue,W=0,ue=0),ne.frames=B,ne.fps=Math.round(V),requestAnimationFrame(ae)};k.onStep=z=>P.step(b.surfaceAt(k.x,k.z),z,U.crouch),requestAnimationFrame(ae)}Qs().catch(o=>jo(String(o&&o.message?o.message:o)));export{Os as b};
