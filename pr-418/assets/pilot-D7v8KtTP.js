var B1=Object.defineProperty;var H1=(n,t,e)=>t in n?B1(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var Z=(n,t,e)=>H1(n,typeof t!="symbol"?t+"":t,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{V as k0,C as me,a as ee,D as Y1,R as Ao,H as Xt,B as C0,F as Ve,O as X1,S as Do,M as Le,b as Co,W as y1,L as Mt,c as Je,d as T0,U as lo,e as K1,f as Z1,N as $1,g as Q1,P as J1,h as en,i as tn,I as S1,j as on,k as nn,l as an,m as sn,n as Wo,o as rn,p as M1,q as k1,r as cn,s as ln,t as Q0,u as qo,v as z1,G as B0,w as wt,E as xt,x as uo,y as bt,z as un,A as z0,Q as P1,J as fn,K as T1,T as Tt,X as hn,Y as dn,Z as A1,_ as Uo,$ as pn,a0 as vn,a1 as mn,a2 as gn,a3 as wn,a4 as xn,a5 as bn}from"./three.module-DhlhHGYc.js";import{b as Vo,g as Oo,n as I0,a as K0,c as kt,d as Ie,w as h0,e as Y0,f as fo,m as pt,h as ho,i as G0,j as b0,k as Bo}from"./middle_pool-CM9aSFlS.js";import{c as w0,d as j0,l as Ho,a as At}from"./junction_lawns-BcPXuVK7.js";function eo(n){let t=0;for(let e=0;e<n.length;e++){const o=n[e],r=n[(e+1)%n.length];t+=o[0]*r[1]-r[0]*o[1]}return t/2}function _0(n,t,e){let o=!1;for(let r=0,s=e.length-1;r<e.length;s=r++){const a=e[r][0],f=e[r][1],c=e[s][0],i=e[s][1];f>t!=i>t&&n<(c-a)*(t-f)/(i-f)+a&&(o=!o)}return o}function D1(n,t,e,o,r,s){const a=r-e,f=s-o,c=a*a+f*f;let i=c>0?((n-e)*a+(t-o)*f)/c:0;return i=Math.max(0,Math.min(1,i)),Math.hypot(n-(e+i*a),t-(o+i*f))}function yn(n,t,e){let o=1/0;for(let r=0;r+1<e.length;r++)o=Math.min(o,D1(n,t,e[r][0],e[r][1],e[r+1][0],e[r+1][1]));return o}function Sn(n){let t=1/0,e=1/0,o=-1/0,r=-1/0;for(const s of n)t=Math.min(t,s[0]),e=Math.min(e,s[1]),o=Math.max(o,s[0]),r=Math.max(r,s[1]);return[t,e,o,r]}function $e(n,t){const e=Math.hypot(t[0],t[1]),o=t[0]/e,r=t[1]/e;return{ox:n[0],oz:n[1],ax:o,az:r,cx:-r,cz:o}}function _e(n,t,e){const o=t-n.ox,r=e-n.oz;return[o*n.ax+r*n.az,o*n.cx+r*n.cz]}function ce(n,t,e){return[n.ox+n.ax*t+n.cx*e,n.oz+n.az*t+n.cz*e]}const Qe=$e([-167.692,120.859],[28.143,-17.024]),Ke=34.56219260415519,vt=[0,10,18,20.78,22.212226,23.61,29.5,Ke],i0=n=>-.88552083*Math.max(0,(n-29.5)/(Ke-29.5)),Mn=(n,t=0)=>ce(Qe,n,t+i0(n)),to=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(3.45-2.6)/13.2];function Ge(n){const t=Math.max(1,vt.findIndex(e=>e>=n));return to[t-1]+(to[t]-to[t-1])*(n-vt[t-1])/(vt[t]-vt[t-1])}function C1(n,t){const[e,o]=_e(Qe,n,t);return[e,o-i0(e)]}function kn(n,t){const[e,o]=C1(n,t);if(Math.abs(e-22.212226)<.77&&o>=-2.1&&o<-1)return .6;if(e>=-1e-7&&e<=Ke&&Math.abs(o)<=1)return Ge(e)}function zn(n,t){const[e,o]=C1(n,t);if(!(e<-.5||e>Ke||Math.abs(o)>1.5))return Math.abs(e-22.212226)<.77&&o<-.74?!0:e>=-1e-7&&Math.abs(o)<(e>Ke-.45?.61:.77)}const Pn=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([n,t,e,o])=>[[n,e],[t,e],[t,o],[n,o]].map(([r,s])=>ce(Qe,r,s)));function Tn(n,t){const[e,o]=_e(Qe,n,t);return e>11&&e<34.6&&o>-4.2&&o<5.4}const An=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([n,t,e,o,r])=>{const[s,a]=Mn(Number(t));return{id:"W2-"+n,label:String(r),photo:"IMG_"+n,x:s,z:a,yaw:Number(e),pitch:Number(o),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),Dn=[{s:11.45,c:-2.34,y:2.29,nx:-Qe.ax,nz:-Qe.az},{s:26.68,c:1.04,y:2.03,nx:-Qe.cx,nz:-Qe.cz}].map(({s:n,c:t,y:e,nx:o,nz:r})=>{const[s,a]=ce(Qe,n,t);return{x:s,y:e,z:a,nx:o,nz:r,w:.69,text:"CALLE EVA"}}),M0={x0:-186,x1:-117,z0:10,z1:126},Dt={x0:-250,x1:-100,z0:-20,z1:140},Cn=36.4552,qn=-5.05,Ro=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},...An];function Rn(n){if(!n)return null;const t=n.toUpperCase();return Ro.find(e=>e.id===t)??null}const Z0={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},Ct={grain:.019,halo:.032,fringe:0,distort:.103},Yo={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function En(){const n=new URLSearchParams(location.search),t=n.get("q"),e=n.get("t"),o=r=>{const s=n.get(r);return s?Number(s):null};return{cam:n.get("cam"),hud:n.get("hud")!=="0",quality:t&&t in Z0?t:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:n.get("autostart")==="1"||n.has("cam"),w:o("w"),h:o("h"),debug:n.get("debug")}}const ht=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function qt(){const n=new Y1(new Uint16Array(4),1,1,1);return n.format=Ao,n.type=Xt,n.needsUpdate=!0,n}const ge={uTime:{value:0},uSunDir:{value:new ee(0,1,0)},uSunColor:{value:new me(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new me(.8,.6,.4)},uSkyZenith:{value:new me(.1,.2,.4)},uSkyMid:{value:new me(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new me(1,.5,.2)},uSkyGround:{value:new me(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:qt()},uProbeB:{value:qt()},uProbeC:{value:qt()},uProbeD:{value:qt()},uProbeOrigin:{value:new ee(0,0,0)},uProbeSize:{value:new ee(1,1,1)},uProbeOn:{value:0},uPcss:{value:new k0(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new k0(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new k0(0,0,-100,1))},uGroundBounce:{value:new me(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new k0(0,0,0,0))},uSkyWarm:{value:0}},Eo=new C0;Eo.setAttribute("position",new Ve([-1,-1,0,3,-1,0,-1,3,0],3));Eo.setAttribute("uv",new Ve([0,0,2,0,0,2],2));const Gn="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",zt=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,In=new X1(-1,1,1,-1,0,1),q1=new Do,Go=new Le(Eo,void 0);Go.frustumCulled=!1;q1.add(Go);function A0(n,t,e={}){return new Co({vertexShader:Gn,fragmentShader:n,uniforms:t,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function D0(n,t,e){Go.material=t,n.setRenderTarget(e),n.render(q1,In)}function E0(n,t,e={}){return new y1(Math.max(1,Math.floor(n)),Math.max(1,Math.floor(t)),{type:Xt,format:Ao,minFilter:Mt,magFilter:Mt,depthBuffer:!1,generateMipmaps:!1,...e})}const _n=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${zt}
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
}`,Ln=`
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
}`;class Fn{constructor(t,e){Z(this,"rt");Z(this,"tmp");Z(this,"gtao");Z(this,"blur");Z(this,"frame",0);this.rt=E0(t,e,{type:lo}),this.tmp=E0(t,e,{type:lo}),this.gtao=A0(_n,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new T0},uProj:{value:new T0},uRes:{value:new Je(t,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=A0(Ln,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new Je(1/t,1/e)},uProjInv:{value:new T0}})}resize(t,e){this.rt.setSize(t,e),this.tmp.setSize(t,e),this.gtao.uniforms.uRes.value.set(t,e),this.blur.uniforms.uTexel.value.set(1/t,1/e)}render(t,e,o,r){const s=this.gtao.uniforms;s.tDepth.value=o,s.tG.value=r,s.uProjInv.value.copy(e.projectionMatrixInverse),s.uProj.value.copy(e.projectionMatrix),s.uFrame.value=this.frame++%16,D0(t,this.gtao,this.tmp);const a=this.blur.uniforms;a.tAO.value=this.tmp.texture,a.tDepth.value=o,a.uProjInv.value.copy(e.projectionMatrixInverse),D0(t,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const Nn=`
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
}`,jn=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class Wn{constructor(t,e){Z(this,"down",[]);Z(this,"up",[]);Z(this,"downMat");Z(this,"upMat");Z(this,"levels",5);this.downMat=A0(Nn,{tSrc:{value:null},uTexel:{value:new Je},uClamp:{value:40}}),this.upMat=A0(jn,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new Je},uMix:{value:.9}}),this.build(t,e)}build(t,e){for(const o of[...this.down,...this.up])o.dispose();this.down=[],this.up=[];for(let o=0;o<this.levels;o++){const r=Math.pow(2,o+1);this.down.push(E0(t/r,e/r)),this.up.push(E0(t/r,e/r))}}resize(t,e){this.build(t,e)}get output(){return this.up[0].texture}render(t,e,o,r){let s=e,a=o,f=r;for(let u=0;u<this.levels;u++)this.downMat.uniforms.tSrc.value=s,this.downMat.uniforms.uTexel.value.set(1/a,1/f),D0(t,this.downMat,this.down[u]),s=this.down[u].texture,a=this.down[u].width,f=this.down[u].height;let c=this.down[this.levels-1].texture,i=this.down[this.levels-1].width,l=this.down[this.levels-1].height;for(let u=this.levels-1;u>=0;u--)this.upMat.uniforms.tLow.value=c,this.upMat.uniforms.tHigh.value=this.down[u].texture,this.upMat.uniforms.uTexel.value.set(1/i,1/l),this.upMat.uniforms.uMix.value=u===this.levels-1?0:.85,D0(t,this.upMat,this.up[u]),c=this.up[u].texture,i=this.up[u].width,l=this.up[u].height}dispose(){for(const t of[...this.down,...this.up])t.dispose()}}const Un=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${zt}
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
}`,Vn=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${zt}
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
}`,On=`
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
}`;class Bn{constructor(t,e){Z(this,"merged");Z(this,"ldr");Z(this,"fxaa");Z(this,"merge");Z(this,"comp");this.merged=E0(t,e,{generateMipmaps:!0,minFilter:K1}),this.ldr=E0(t,e,{type:lo}),this.fxaa=A0(On,{tSrc:{value:null},uRes:{value:new Je(t,e)}}),this.merge=A0(Un,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new Je(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new k0(0,0,0,0)},uGRes:{value:new Je(t,e)}}),this.comp=A0(Vn,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new Je(t,e)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:Ct.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:Ct.halo},uFringe:{value:Ct.fringe},uDistort:{value:Ct.distort},uAutoExp:{value:1},uSunUV:{value:new ee},uSunCol:{value:new me},uFlare:{value:1},uGlare:{value:new ee},uWarm:ge.uSkyWarm})}resize(t,e){this.merged.setSize(t,e),this.ldr.setSize(t,e),this.comp.uniforms.uRes.value.set(t,e),this.fxaa.uniforms.uRes.value.set(t,e),this.merge.uniforms.uGRes.value.set(t,e)}setHaze(t,e,o,r){this.merge.uniforms.uHazeCol.value.set(t,e,o,r)}mergeInputs(t,e,o,r,s,a,f,c,i){const l=this.merge.uniforms;l.tDepth.value=f??null,c&&(l.uNear.value=c.near,l.uFar.value=c.far),i&&l.uShaftRes.value.copy(i),l.tColor.value=e,l.tG.value=o,l.tAO.value=r,l.tShaft.value=s,l.tSSR.value=a,l.uAO.value=r?1:0,l.uShaft.value=s?1:0,l.uSSR.value=a?1:0,D0(t,this.merge,this.merged)}finish(t,e,o,r,s){const a=this.comp.uniforms;a.uSunUV.value.copy(s.sunUV),a.uSunCol.value.copy(s.sunCol),a.uFlare.value=s.flare,s.glare?a.uGlare.value.copy(s.glare):a.uGlare.value.set(0,0,0),a.tHdr.value=e,a.tBloom.value=o,a.tExp.value=r,a.tG.value=s.gbuf,a.uEV.value=s.ev,a.uBodycam.value=s.bodycam,a.uSharp.value=s.sharp,a.uGrain.value=s.grain,a.uTime.value=s.time,a.uTone.value=s.tone,a.uAutoExp.value=s.auto?1:0,D0(t,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,D0(t,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const Hn=`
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
}`;class Yn{constructor(){Z(this,"a",E0(1,1));Z(this,"b",E0(1,1));Z(this,"mat");Z(this,"first",1);this.mat=A0(Hn,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new Je(1,1)}})}get texture(){return this.a.texture}render(t,e,o,r,s,a){const f=this.mat.uniforms;f.tColor.value=e,f.tG.value=a,f.tPrev.value=this.a.texture,f.uDt.value=Math.min(s,.1),f.uFirst.value=this.first,f.uSize.value.set(o,r),this.first=0,D0(t,this.mat,this.b);const c=this.a;this.a=this.b,this.b=c}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const Xn=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[4]; uniform vec4 uAirB[4]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${zt}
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
}`;class Kn{constructor(t,e,o,r){Z(this,"rt");Z(this,"mat");Z(this,"frame",0);Z(this,"invVP",new T0);this.rt=E0(t,e);const s=[0,1,2,3].map(()=>new k0),a=[0,1,2,3].map(()=>new k0);r.slice(0,4).forEach((f,c)=>{s[c].set(f.cx,f.cz,f.halfLen,f.halfWidth),a[c].set(f.ax,f.az,f.density,f.height)}),this.mat=A0(Xn,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new T0},uCam:{value:new ee},uSunDir:{value:new ee},uSunColor:{value:new me},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:s},uAirB:{value:a}},{STEPS:String(o)})}setSteps(t){this.mat.defines.STEPS=String(t),this.mat.needsUpdate=!0}resize(t,e){this.rt.setSize(t,e)}render(t,e,o,r,s,a){const f=r.shadow.map;if(!f)return!1;const c=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),c.tDepth.value=o,c.tShadow.value=f.texture,c.uShadowMat.value.copy(r.shadow.matrix),c.uCam.value.copy(e.position),c.uSunDir.value.copy(r.position).sub(r.target.position).normalize(),c.uSunColor.value.copy(s),c.uFrame.value=this.frame++%32,c.uTime.value=performance.now()/1e3,c.uNear.value=e.near,c.uFar.value=e.far,c.uGain.value=a,c.uBias.value=Math.abs(r.shadow.bias)*1.5+2e-4,D0(t,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const Zn=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${zt}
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
}`;class $n{constructor(t,e,o){Z(this,"rt");Z(this,"mat");Z(this,"frame",0);this.rt=E0(t,e),this.mat=A0(Zn,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new T0},uProjInv:{value:new T0},uFrame:{value:0}},{SSR_STEPS:String(o)})}resize(t,e){this.rt.setSize(t,e)}render(t,e,o,r,s){const a=this.mat.uniforms;a.tColor.value=o,a.tDepth.value=r,a.tG.value=s,a.uProj.value.copy(e.projectionMatrix),a.uProjInv.value.copy(e.projectionMatrixInverse),a.uFrame.value=this.frame++%16,D0(t,this.mat,this.rt)}dispose(){this.rt.dispose()}}const Qn=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class Jn{constructor(t,e){Z(this,"renderer");Z(this,"sceneRT");Z(this,"width",2);Z(this,"height",2);Z(this,"preset",Z0.balanced);Z(this,"caps");Z(this,"ao",null);Z(this,"shafts",null);Z(this,"ssr",null);Z(this,"bloom");Z(this,"exposure",new Yn);Z(this,"comp");Z(this,"debugMat",A0(Qn,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));Z(this,"airs",[]);Z(this,"sun",null);Z(this,"sunColor",new me(1,1,1));Z(this,"shaftGain",1);Z(this,"flare",1);Z(this,"glareWorld",null);Z(this,"glareAmt",0);Z(this,"glareV",new ee);Z(this,"hazeDensity",.03);Z(this,"hazeScale",1.1);Z(this,"preRender",[]);Z(this,"debug",null);Z(this,"fixedExposure",null);Z(this,"viewEV",0);Z(this,"sunUV",new ee);Z(this,"sunTmp",new ee);Z(this,"camera",null);Z(this,"shaftResV",new Je(1,1));this.settings=e;const o=new Z1({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=o,o.toneMapping=$1,o.outputColorSpace=Q1,o.shadowMap.enabled=!0,o.shadowMap.type=J1,o.shadowMap.autoUpdate=!1,o.autoClear=!0,o.setClearColor(0,1);const r=o.getContext(),s=typeof WebGL2RenderingContext<"u"&&r instanceof WebGL2RenderingContext;this.caps={webgl2:s,halfFloat:!!r.getExtension("EXT_color_buffer_half_float")||!!r.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:s?r.getParameter(r.MAX_SAMPLES):0}}setMergeHaze(){const t=ge.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,t>0?this.hazeDensity*t:0)}setQuality(t){this.preset=t,this.build()}fit(t,e,o,r=1){let s=t*o,a=e*o;const f=this.preset.maxPixels,c=Math.min(1,Math.sqrt(f/(s*a)))*r;s=Math.max(2,Math.round(s*c)),a=Math.max(2,Math.round(a*c)),!(s===this.width&&a===this.height&&this.sceneRT)&&(this.width=s,this.height=a,this.renderer.setPixelRatio(1),this.renderer.setSize(s,a,!1),this.build())}build(){var i,l,u,h;const t=this.width,e=this.height,o=this.preset,r=Math.min(o.msaa,this.caps.maxSamples);this.caps.msaa=r,(i=this.sceneRT)==null||i.dispose();const s=new en(t,e);s.type=tn,this.sceneRT=new y1(t,e,{type:Xt,format:Ao,count:2,samples:r,minFilter:Mt,magFilter:Mt,depthBuffer:!0,depthTexture:s,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const a=p=>[Math.max(2,Math.round(t*p)),Math.max(2,Math.round(e*p))];if((l=this.ao)==null||l.dispose(),this.ao=null,o.gtao!=="off"){const[p,d]=a(o.gtao==="half"?.5:1);this.ao=new Fn(p,d)}(u=this.shafts)==null||u.dispose();const[f,c]=a(o.rayScale);if(this.shafts=new Kn(f,c,o.steps,this.airs),(h=this.ssr)==null||h.dispose(),this.ssr=null,o.ssr!=="off"){const[p,d]=a(o.ssr==="half"?.5:1);this.ssr=new $n(p,d,o.ssr==="full"?40:28)}this.bloom?this.bloom.resize(t,e):this.bloom=new Wn(t,e),this.comp?this.comp.resize(t,e):this.comp=new Bn(t,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(t){this.airs=t,this.sceneRT&&this.build()}render(t,e,o){const r=this.renderer,s=this.settings();for(const h of this.preRender)h(r,t,e);this.camera=e,ge.uExpTex.value=this.exposure.texture,r.setRenderTarget(this.sceneRT),r.setClearColor(0,1),r.clear(!0,!0,!0),r.render(t,e);const a=this.sceneRT.depthTexture,f=this.sceneRT.textures[0],c=this.sceneRT.textures[1];let i=null;this.ao&&s.ao&&(this.ao.render(r,e,a,c),i=this.ao.rt.texture);let l=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(r,e,a,this.sun,this.sunColor,this.shaftGain)&&(l=this.shafts.rt.texture);let u=null;this.ssr&&s.reflections&&(this.ssr.render(r,e,f,a,c),u=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(r,f,c,i,l,u,a,e,this.shaftRes()),this.finishFrom(this.comp.merged.texture,o,s),r.setRenderTarget(null)}finishFrom(t,e,o){const r=this.renderer;if(this.bloom.render(r,t,this.width,this.height),this.exposure.render(r,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const s=this.debugMat.uniforms;let a=t;s.uMode.value=0,this.debug==="ao"&&this.ao?(a=this.ao.rt.texture,s.uMode.value=0):this.debug==="shafts"&&this.shafts?(a=this.shafts.rt.texture,s.uMode.value=2,s.uScale.value=1):this.debug==="g"?(a=this.sceneRT.textures[1],s.uMode.value=2,s.uScale.value=1):this.debug==="depth"?(a=this.sceneRT.depthTexture,s.uMode.value=1):this.debug==="ssr"&&this.ssr?(a=this.ssr.rt.texture,s.uMode.value=2):this.debug==="bloom"?(a=this.bloom.output,s.uMode.value=2,s.uScale.value=1):this.debug==="hdr"&&(a=this.sceneRT.textures[0],s.uMode.value=2,s.uScale.value=.3),s.tSrc.value=a,D0(r,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const s=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),a=s.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new ee(0,0,-1).applyQuaternion(this.camera.quaternion).dot(s)>0&&Math.abs(a.x)<.98&&Math.abs(a.y)<.98&&this.sunUV.set(a.x*.5+.5,a.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const s=this.glareWorld.clone().project(this.camera),a=this.glareWorld.clone().sub(this.camera.position),f=new ee(0,0,-1).applyQuaternion(this.camera.quaternion);a.dot(f)>0&&Math.abs(s.x)<.95&&Math.abs(s.y)<.95&&this.glareV.set(s.x*.5+.5,s.y*.5+.5,this.glareAmt)}this.comp.finish(r,t,this.bloom.output,this.exposure.texture,{glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:o.exposure+this.viewEV,bodycam:o.bodycam,sharp:o.sharpness,grain:o.grain?.019:0,time:e.time,tone:o.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(t,e){const o=this.renderer,r=this.settings();for(const u of this.preRender)u(o,t,e);o.setRenderTarget(this.sceneRT),o.setClearColor(0,1),o.clear(!0,!0,!0),o.render(t,e);const s=this.sceneRT.depthTexture,a=this.sceneRT.textures[0],f=this.sceneRT.textures[1];let c=null;this.ao&&r.ao&&(this.ao.render(o,e,s,f),c=this.ao.rt.texture);let i=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(o,e,s,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let l=null;return this.ssr&&r.reflections&&(this.ssr.render(o,e,a,s,f),l=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(o,a,f,c,i,l,s,e,this.shaftRes()),this.comp.merged.texture}}const R0=Math.PI/180;function ea(n,t,e){const r=n.getTime()/864e5+24405875e-1-2451545,s=(280.46+.9856474*r)%360,a=(357.528+.9856003*r)%360*R0,f=(s+1.915*Math.sin(a)+.02*Math.sin(2*a))*R0,c=(23.439-4e-7*r)*R0,i=Math.asin(Math.sin(c)*Math.sin(f)),l=Math.atan2(Math.cos(c)*Math.sin(f),Math.cos(f)),h=((280.46061837+360.98564736629*r)%360+e)*R0-l,p=t*R0,d=Math.sin(p)*Math.sin(i)+Math.cos(p)*Math.cos(i)*Math.cos(h),y=Math.asin(d),g=Math.atan2(Math.sin(h),Math.cos(h)*Math.sin(p)-Math.tan(i)*Math.cos(p))+Math.PI;return{elevation:y/R0,azimuth:(g/R0%360+360)%360}}function ta(n){const t=n.elevation*R0,e=n.azimuth*R0;return[Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t)]}function oa(n){const t=Math.max(n,1.5),e=1/(Math.sin(t*R0)+.15*Math.pow(t+3.885,-1.253)),r=[.115,.17,.27].map(a=>Math.exp(-a*e)),s=Math.max(...r);return[r[0]/s,r[1]/s,r[2]/s]}const na={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},at={el:NaN,az:NaN},U0={el:NaN,az:NaN};function Xo(n){const t=na[n],e=ea(new Date(t.when),Cn,qn);t.el!==void 0&&t.az!==void 0&&(e.elevation=t.el,e.azimuth=t.az),n==="golden"&&Number.isFinite(U0.el)&&Number.isFinite(U0.az)&&(e.elevation=U0.el,e.azimuth=U0.az),Number.isFinite(at.el)&&(e.elevation=at.el),Number.isFinite(at.az)&&(e.azimuth=at.az);const o=ta(e),r=new ee(o[0],o[1],o[2]).normalize(),s=oa(n==="golden"?Math.min(e.elevation,ge.uSkyWarm.value>0?5.5:8.5):e.elevation),a=new me(s[0],s[1],s[2]);return ge.uSunDir.value.copy(r),ge.uSunColor.value.copy(a),ge.uSunIntensity.value=t.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),ge.uSkyHorizon.value.setRGB(...t.horizon),ge.uSkyMid.value.setRGB(...t.mid),ge.uSkyZenith.value.setRGB(...t.zenith),ge.uSkyGlow.value.setRGB(...t.glow),ge.uSkyGround.value.setRGB(...t.ground),{preset:n,sun:e,dir:r,colour:a}}const aa=`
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
}`,sa=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,Ko=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${aa}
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
}`;function Zo(n,t){const e={};n?e.MRT="1":e.ENVCOOL="1",t&&(e.DISC="1",e.MOUNTAINS="1");const o=n?Ko:Ko.replace("layout(location = 1) out highp vec4 gNormal;","");return new Co({vertexShader:sa,fragmentShader:o,defines:e,uniforms:{uSunDir:ge.uSunDir,uSunColor:ge.uSunColor,uSkyHorizon:ge.uSkyHorizon,uSkyMid:ge.uSkyMid,uSkyGain:n?ge.uSkyGain:{value:1},uExpTex:ge.uExpTex,uSkyZenith:ge.uSkyZenith,uSkyGlow:ge.uSkyGlow,uSkyGround:ge.uSkyGround,uSkyWarm:ge.uSkyWarm,uDisc:{value:60}},side:sn,depthWrite:!1,depthTest:!1,toneMapped:!1})}class ra{constructor(t){Z(this,"dome");Z(this,"cubeRT");Z(this,"cubeCam");Z(this,"capScene",new Do);Z(this,"pmrem");Z(this,"envRT",null);this.renderer=t;const e=new S1(1,3);this.dome=new Le(e,Zo(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const o=new Le(e,Zo(!1,!1));o.frustumCulled=!1,this.capScene.add(o),this.cubeRT=new on(128,{type:Xt,generateMipmaps:!1}),this.cubeCam=new nn(.1,10,this.cubeRT),this.pmrem=new an(t)}refreshEnvironment(t){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,t.environment=e.texture}follow(t){this.dome.position.copy(t.position),this.dome.scale.setScalar(100)}}function ia(){const n=Wo.shadowmap_pars_fragment;if(n.includes("PILOT_PCSS"))return;const t=`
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
float getShadowOrig(`;Wo.shadowmap_pars_fragment=n.replace("float getShadow(",t)}function ca(n,t,e){const o=new ee((M0.x0+M0.x1)/2,2,(M0.z0+M0.z1)/2);n.target.position.copy(o),n.target.updateMatrixWorld();const r=o.clone().addScaledVector(t,200);n.position.copy(r),n.updateMatrixWorld();const s=n.shadow.camera;s.position.copy(r),s.lookAt(o),s.updateMatrixWorld(!0);const a=s.matrixWorldInverse.copy(s.matrixWorld).invert(),f=[M0.x0-3,M0.x1+3],c=[M0.z0-3,M0.z1+3];let i=1/0,l=-1/0,u=1/0,h=-1/0;const p=new ee;for(const T of f)for(const D of c)for(const U of[-.5,8])p.set(T,U,D).applyMatrix4(a),i=Math.min(i,p.x),l=Math.max(l,p.x),u=Math.min(u,p.y),h=Math.max(h,p.y);let d=1/0,y=-1/0;for(const T of[Dt.x0,Dt.x1])for(const D of[Dt.z0,Dt.z1])for(const U of[-1,14])p.set(T,U,D).applyMatrix4(a),d=Math.min(d,-p.z),y=Math.max(y,-p.z);s.left=i,s.right=l,s.bottom=u,s.top=h,s.near=Math.max(.5,d-5),s.far=y+5,s.updateProjectionMatrix();const g=l-i,m=h-u,k=e/Math.max(g,m),S=Math.min(e,Math.max(256,Math.ceil(g*k/64)*64)),A=Math.min(e,Math.max(256,Math.ceil(m*k/64)*64));n.shadow.mapSize.set(S,A),n.shadow.map&&(n.shadow.map.dispose(),n.shadow.map=null);const z=s.far-s.near,v=Math.max(g,m)/e;return n.shadow.bias=-.05/z,n.shadow.normalBias=v*2.6,n.shadow.radius=1,ge.uPcss.value.set(z,v,2*Math.tan(.265*Math.PI/180),14),{range:z,texelM:v}}const $o="villacana-pilot-settings-v2";class Qo{constructor(t={}){Z(this,"value");Z(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem($o)??"{}")}catch{}this.value={...Yo,...e,...t},this.value.quality in Z0||(this.value.quality=Yo.quality)}set(t,e){if(this.value[t]!==e){this.value[t]=e;try{localStorage.setItem($o,JSON.stringify(this.value))}catch{}for(const o of this.listeners)o(this.value,t)}}on(t){this.listeners.push(t)}static defaultQuality(t){return t?"performance":"balanced"}}class Re{constructor(){Z(this,"pos",[]);Z(this,"nor",[]);Z(this,"uv",[]);Z(this,"idx",[]);Z(this,"seeds",[]);Z(this,"seed",0);Z(this,"extra",{});Z(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(t,e){this.extra[t]||(this.extra[t]=new Array(this.vertexCount*e).fill(0),this.extraSize[t]=e)}vertex(t,e,o,r,s){const a=this.vertexCount;this.pos.push(t[0],t[1],t[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(o,r),this.seeds.push(this.seed);for(const f of Object.keys(this.extra)){const c=this.extraSize[f],i=s&&s[f]?s[f]:new Array(c).fill(0);for(let l=0;l<c;l++)this.extra[f].push(i[l])}return a}tri(t,e,o){this.idx.push(t,e,o)}quad(t,e,o,r,s=0,a=0,f){const c=Jo(t,e,r),i=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),l=Math.hypot(r[0]-t[0],r[1]-t[1],r[2]-t[2]),u=this.vertex(t,c,s,a,f),h=this.vertex(e,c,s+i,a,f),p=this.vertex(o,c,s+i,a+l,f),d=this.vertex(r,c,s,a+l,f);this.tri(u,h,p),this.tri(u,p,d)}quadUV(t,e,o,r,s,a,f,c){const i=Jo(t,e,r),l=this.vertex(t,i,s[0],s[1]),u=this.vertex(e,i,a[0],a[1]),h=this.vertex(o,i,f[0],f[1]),p=this.vertex(r,i,c[0],c[1]);this.tri(l,u,h),this.tri(l,h,p)}box(t,e,o,r,s,a){this.quad([t,e,a],[r,e,a],[r,s,a],[t,s,a],t,e),this.quad([r,e,o],[t,e,o],[t,s,o],[r,s,o],-r,e),this.quad([r,e,a],[r,e,o],[r,s,o],[r,s,a],a,e),this.quad([t,e,o],[t,e,a],[t,s,a],[t,s,o],-o,e),this.quad([t,s,a],[r,s,a],[r,s,o],[t,s,o],t,-a),this.quad([t,e,o],[r,e,o],[r,e,a],[t,e,a],t,o)}obox(t,e,o,r,s,a,f,c){const i=-r,l=o,u=s/2,h=a/2,p=(S,A)=>[t+o*S+i*A,e+r*S+l*A],d=p(-u,-h),y=p(u,-h),g=p(u,h),m=p(-u,h),k=(S,A)=>this.quad([S[0],f,S[1]],[A[0],f,A[1]],[A[0],c,A[1]],[S[0],c,S[1]],0,f);k(y,d),k(g,y),k(m,g),k(d,m),this.quad([d[0],c,d[1]],[m[0],c,m[1]],[g[0],c,g[1]],[y[0],c,y[1]],0,0)}horizontal(t,e,o=!0,r,s=[]){const a=[...t];for(const h of s)a.push(...h);const f=t.map(h=>new Je(h[0],h[1])),c=s.map(h=>h.map(p=>new Je(p[0],p[1]))),i=rn.triangulateShape(f,c),l=o?[0,1,0]:[0,-1,0],u=this.vertexCount;for(const h of a){const p=r?r(h[0],h[1]):[h[0],h[1]];this.vertex([h[0],e,h[1]],l,p[0],p[1])}for(const h of i){const p=a[h[0]],d=a[h[1]],y=a[h[2]];(d[0]-p[0])*(y[1]-p[1])-(d[1]-p[1])*(y[0]-p[0])<0===o?this.tri(u+h[0],u+h[1],u+h[2]):this.tri(u+h[0],u+h[2],u+h[1])}}merge(t){const e=this.vertexCount;this.pos.push(...t.pos),this.nor.push(...t.nor),this.uv.push(...t.uv),this.seeds.push(...t.seeds);for(const o of t.idx)this.idx.push(o+e)}build(){const t=new C0;t.setAttribute("position",new Ve(this.pos,3)),t.setAttribute("normal",new Ve(this.nor,3)),t.setAttribute("uv",new Ve(this.uv,2)),t.setAttribute("aSeed",new Ve(this.seeds,1));for(const e of Object.keys(this.extra))t.setAttribute(e,new Ve(this.extra[e],this.extraSize[e]));return t.setIndex(this.vertexCount>65535?new M1(this.idx,1):new k1(this.idx,1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}}function Jo(n,t,e){const o=t[0]-n[0],r=t[1]-n[1],s=t[2]-n[2],a=e[0]-n[0],f=e[1]-n[1],c=e[2]-n[2];let i=r*c-s*f,l=s*a-o*c,u=o*f-r*a;const h=Math.hypot(i,l,u)||1;return i/=h,l/=h,u/=h,[i,l,u]}const la=`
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
`,ua=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,fa=`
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
`;function Fe(n){const t={color:16777215,roughness:1,metalness:0,...n.params??{}},e=n.physical?new cn({...t,clearcoat:1}):new ln(t);return e.shadowSide=Q0,e.onBeforeCompile=o=>{if(o.uniforms.uTime=ge.uTime,o.uniforms.uWind=ge.uWind,o.uniforms.uSunDir=ge.uSunDir,o.uniforms.uSunColor=ge.uSunColor,o.uniforms.uBounce=ge.uBounce,o.uniforms.uProbeOn=ge.uProbeOn,o.uniforms.uProbeA=ge.uProbeA,o.uniforms.uProbeB=ge.uProbeB,o.uniforms.uProbeC=ge.uProbeC,o.uniforms.uProbeD=ge.uProbeD,o.uniforms.uProbeOrigin=ge.uProbeOrigin,o.uniforms.uProbeSize=ge.uProbeSize,o.uniforms.uPcss=ge.uPcss,o.uniforms.uFlash=ge.uFlash,o.uniforms.uCoverA=ge.uCoverA,o.uniforms.uCoverB=ge.uCoverB,o.uniforms.uGroundBounce=ge.uGroundBounce,o.uniforms.uSkyWarm=ge.uSkyWarm,n.uniforms)for(const s of Object.keys(n.uniforms))o.uniforms[s]=n.uniforms[s];o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
${ua}
${n.vertexPars??""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${n.vertexBegin??"vPSway = 0.0;"}`).replace("#include <project_vertex>",`#include <project_vertex>
 { vec4 pw = vec4(transformed, 1.0); vec3 pn = objectNormal;
   #ifdef USE_INSTANCING
     pw = instanceMatrix * pw; pn = mat3(instanceMatrix) * pn;
   #endif
   vPWorld = (modelMatrix * pw).xyz; vPNormal = normalize(mat3(modelMatrix) * pn); }
 vPUv = uv; vPSeed = aSeed;
 #ifdef USE_INSTANCING
   vPSeed = fract(float(gl_InstanceID) * 0.6180339 + aSeed);
 #endif`);let r=o.fragmentShader;r=r.replace("#include <common>",`#include <common>
${la}
${n.surface}`),r=r.replace("#include <map_fragment>",`PS ps = pilotSurface(vPWorld, vPUv, normalize(vPNormal));
       #ifdef USE_MAP
         { vec4 mc = texture2D(map, vMapUv); ps.albedo = mix(ps.albedo, mc.rgb, mc.a); }
       #endif
       diffuseColor.rgb = ps.albedo; diffuseColor.a *= ps.alpha;
       ${n.alphaTest?`if (diffuseColor.a < ${n.alphaTest.toFixed(3)}) discard;`:""}`),r=r.replace("#include <roughnessmap_fragment>","float roughnessFactor = ps.rough;"),r=r.replace("#include <metalnessmap_fragment>","float metalnessFactor = ps.metal;"),r=r.replace("#include <normal_fragment_maps>","normal = pilotBump( normal, ps.height, ps.bump );"),r=r.replace("#include <emissivemap_fragment>","totalEmissiveRadiance += ps.emissive;"),r=r.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      { vec3 dn = dFdx(normal); vec3 dm = dFdy(normal); float var = 0.25 * (dot(dn, dn) + dot(dm, dm));
        material.roughness = clamp(sqrt(material.roughness * material.roughness + min(2.0 * var, 0.18)), 0.04, 1.0); }
      #ifdef USE_CLEARCOAT
        { vec3 dn2 = dFdx(normal); vec3 dm2 = dFdy(normal); float var2 = 0.25 * (dot(dn2, dn2) + dot(dm2, dm2));
          float nv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
          float cr = ps.ccRough + 0.08 * pow(1.0 - nv, 4.0);
          material.clearcoat = ps.clear; material.clearcoatRoughness = clamp(sqrt(cr * cr + min(3.0 * var2, 0.25)), 0.03, 1.0); }
      #endif`),r=r.replace("#include <lights_fragment_maps>",fa),r=r.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${n.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${n.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),r=r.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${n.translucency||n.key==="foliagecore"?" + 2.0":""}, ${n.transparent?"0.0":"g_sunVis"});`),o.fragmentShader=r},e.customProgramCacheKey=()=>n.key,e}function e0(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function tt(n){let t=2166136261;for(let e=0;e<n.length;e++)t^=n.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function C(n,t,e){return t+(e-t)*n()}const Vt=$e(Vo.axis.origin,Vo.axis.along),J0=(n,t)=>_e(Vt,n,t),po=(n,t)=>ce(Vt,n,t),R1=30,ha=$e(w0.foot,[w0.toward[0]-w0.foot[0],w0.toward[1]-w0.foot[1]]),E1=n=>ce(ha,R1,-n),Kt=J0(...E1(0))[0],it=[[2,.85],[6.4,.95],[10.1,.57],[11.5,.57],[Kt,.6]];function st(n){for(let t=1;t<it.length;t++){const[e,o]=it[t-1],[r,s]=it[t];if(n<=r)return o+(s-o)*Math.max(0,(n-e)/(r-e))}return .6}function da(n,t){const[e,o]=J0(n,t);return e>=2&&e<Kt&&Math.abs(o)<1.15?st(e):void 0}function pa(n,t){const[e,o]=J0(n,t);return e>=2.2&&e<Kt+.35&&Math.abs(o)<(e<=11.45?.78:.69)}function vo(n,t){const[e,o]=J0(n,t);return e<25.6&&Math.abs(o)<2.3}function va(n,t){const[e,o]=J0(n,t);return e>14&&e<25.7&&o>0&&o<2.25}function ma(n,t){const[e,o]=J0(n,t);return o>0&&o<1.25&&(Math.abs(e-17.48)<.93&&o>.67||Math.abs(e-22.83)<.86&&o>.54)}function mo(n){const t=n.map(e=>e.length);return()=>n.forEach((e,o)=>{e.length=t[o]})}function Te(n,t,e){const[o,r]=po(n,t);return new ee(o,e,r)}const p0=n=>[n.x,n.y,n.z];function Ue(n,t,e,o,r=o,s=6){const a=e.clone().sub(t).normalize(),f=a.clone().cross(Math.abs(a.y)>.9?new ee(1,0,0):new ee(0,1,0)).normalize(),c=a.clone().cross(f),i=l=>f.clone().multiplyScalar(Math.cos(l*2*Math.PI/s)).addScaledVector(c,Math.sin(l*2*Math.PI/s));for(let l=0;l<s;l++){const u=i(l),h=i(l+1);if(s>=6&&o>=.01)for(const[p,d,y]of[[t,o,-1],[e,r,1]]){const g=p0(a.clone().multiplyScalar(y)),m=n.vertex(p0(p),g,0,0),k=S=>n.vertex(p0(p.clone().addScaledVector(S,d)),g,S.dot(f)*d,S.dot(c)*d);n.tri(m,k(y>0?u:h),k(y>0?h:u))}n.quad(p0(t.clone().addScaledVector(u,o)),p0(t.clone().addScaledVector(h,o)),p0(e.clone().addScaledVector(h,r)),p0(e.clone().addScaledVector(u,r)))}}const e1=new ee(0,1,0),v0=(n,t,e)=>new ee(t*Math.cos(n),e,t*Math.sin(n));function ga(n,t){const e=e0(3090),o=new Re,r=t("bark");function s(d,y,g,m,k,S,A,z=2){const v=v0(y+Math.PI/2,1,0),T=v0(y,g,k);o.seed=A;const D=v.clone().multiplyScalar(8e-4);let U=[d.clone().sub(D),d,d.clone().add(D)];for(let R=1;R<=z;R++){const W=R/z,Y=d.clone().addScaledVector(T,W).addScaledVector(e1,-S*W*W),X=m*(.035+.965*Math.sin(W*Math.PI)**.64),le=Y.clone().addScaledVector(e1,-.24*X),de=[le.clone().addScaledVector(v,-X),Y,le.clone().addScaledVector(v,X)];for(let ve=0;ve<2;ve++)o.quadUV(p0(U[ve]),p0(de[ve]),p0(de[ve+1]),p0(U[ve+1]),[ve/2,(R-1)/z],[ve/2,W],[(ve+1)/2,W],[(ve+1)/2,(R-1)/z]);U=de}}function a(d,y,g){Ue(r,d,y,.005,.0015,3);const m=e()*.5;for(let k=0;k<11;k++){const S=k*2.4+y.x*.9;s(d.clone().lerp(y,k/10),S,.06+e()*.085,.023+e()*.025,.035+e()*.086,.045+e()*.075,m+.18*e())}if(g&&e()<.34)for(let k=0;k<6;k++)s(y,k*1.047,.044,.03,.055+e()*.029,.025,g)}function f(d,y,g,m,k,S=0){const A=Te(d,y,g);for(let z=0;z<8;z++){const v=z*2.4+d,T=A.clone().add(v0(v,k*.58,m*(.34+e()*.31)));Ue(r,A,T,.017,.006,5);for(let D=0;D<5;D++){const U=v+D*.91-1.82,R=T.clone().add(v0(U,k*(.34+e()*.45),m*(.08+e()*.35)));a(T,R,S)}}}for(let d=11.82;d<25.6;d+=.245+e()*.1)f(d,-1.245,.678,.48+.22*e(),.235);for(const[d,y,g]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const m=Te(d,-1.76,.67);for(let k=-2;k<=2;k++){const S=m.clone().lerp(Te(d+k*.38,-1.68,.69+y),.62),A=Te(d+k*.43,-1.63+e()*.21,.67+y+e()*.37);Ue(r,m,S,.026,.017),Ue(r,S,A,.018,.009);for(let z=0;z<8;z++){const v=A.clone().lerp(S,e()**2),T=v.clone().add(v0(2.4*z,.19+e()*.24,e()*.45-.12));Ue(r,v,T,.009,.004,4);for(let D=0;D<4;D++)a(T,T.clone().add(v0(D*1.57,.12+e()*.15,e()*.43-.22)),g)}}}for(const d of[19.13,23.93,24.33]){const y=Te(d,-1.36,1.43+e()*.35);Ue(r,Te(d+.09,-1.39,.67),y,.038,.023);for(let g=0;g<23;g++)s(y,g*2.4,.3+e()*.25,.058,.26+e()*.48,.14+g*.04,.735,8)}for(const[d,y]of[[18.92,3.74],[19.5,3.24],[20.24,3.12]]){const g=Te(d,-2.25,y);Ue(t("palmBark"),Te(d-.19,-2.53,0),g,.17,.099,10);for(let m=0;m<10;m++){const k=m*2.4+d,S=g.clone().add(v0(k,.46,.76-m*.059));Ue(t("palmBark"),g,S,.045,.022),s(S,k,1.18+e()*1.02,.27+e()*.13,1.42-m*.091,.77+e()*.64,.44+e()*.18,14)}}const c=Te(7.5,-1.83,2.36);Ue(t("palmBark"),Te(7.26,-1.85,1.37),c,.165,.121,9);for(let d=0;d<17;d++){const y=d*2.4,g=c.clone().add(v0(y,.48,.71-d*.056));Ue(r,c,g,.026,.015);for(let m=-8;m<=8;m++)s(g,y+m*.123,.69-.003*m*m,.047,.75-d*.044,.25+e()*.31,.33+e()*.29,4)}for(let d=6.57;d<8.82;d+=.31)f(d,-1.3,1.38,.19,.24,.81);const i=Te(11.84,-1.54,1.31);Ue(t("palmBark"),Te(11.82,-1.54,.684),i,.14,.109,9);for(let d=0;d<19;d++){const y=d*2.4,g=.63+.15*e(),m=.95-.032*d;let k=i;for(let S=1;S<=20;S++){const A=S/20,z=i.clone().add(v0(y,g*A,m*A-.38*A*A));if(Ue(r,k,z,.009,.007,3),S>=3)for(const v of[-1,1])s(z,y+v*1.12,.176*Math.sin(A*2.99),.011,.088,.045,.24);k=z}}for(const d of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])f(d,-1.45,.68,.9+.47*e(),.42,d<13?.81:.91);const l=Te(13.43,2.26,2.57);Ue(r,Te(13.75,2.33,0),l,.133,.085,9);const u=[Te(13.04,2.37,3.15),Te(13.79,2.13,2.96),Te(13.39,1.76,3.34)];for(const d of u)Ue(r,l,d,.078,.051,9);for(let d=0;d<13;d++){const y=u[d%3],g=y.clone().add(v0(d*2.4,.23+e()*.23,.04+e()*.2)),m=g.clone().add(v0(d*2.4+.38,.39+e()*.64,.11+e()*.84));Ue(r,y,g,.042,.03),Ue(r,g,m,.03,.013);for(let k=0;k<12;k++){const S=m.clone().add(v0(k*2.4,.52,e()*.83-.31));Ue(r,m,S,.014,.004,4);for(let A=0;A<6;A++)a(S,S.clone().add(v0(A,.28,e()*.55-.26)),0)}}const h=Fe({key:"W1-garden",translucency:!0,surface:`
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
}`});h.side=Q0;const p=new Le(o.build(),h);p.name="W1-garden",p.castShadow=p.receiveShadow=!0,n.add(p)}const t1=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],wa=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],G1=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],Io=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],_o=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],Lo=wa;function Zt(n){const[t,e,o,r]=Sn(n);return(s,a,f=0)=>{if(s<t-f||s>o+f||a<e-f||a>r+f)return!1;if(_0(s,a,n))return!0;if(f>0){for(let c=0,i=n.length-1;c<n.length;i=c++)if(D1(s,a,...n[i],...n[c])<f)return!0}return!1}}const xa=Zt(Lo),ba=Zt(Io),ya=Zt(G1),Sa=Zt(_o);function go(n,t){return ya(n,t)||Sa(n,t)}function Ma(){const n=document.createElement("canvas");n.width=2048,n.height=1024;const t=n.getContext("2d");t.fillStyle="black",t.fillRect(0,0,2048,1024);const e=1024/24;function o(a,f){t.beginPath();for(const[c,i]of a)t.lineTo(c,i);t.closePath(),t.fillStyle=f,t.fill()}function r(a,f){t.strokeStyle=f,t.lineWidth=a,t.stroke()}for(const[a,f,c,i,l]of[[0,-189,8,Lo,G1],[1024,-141,80,Io,_o]]){if(t.save(),t.beginPath(),t.rect(a,0,1024,1024),t.clip(),t.setTransform(e,0,0,e,a-f*e,-c*e),t.lineJoin="round",!a){const u=Oo.surfaces.find(h=>h.id==="north-pool-lawn");o(u.outline,"#004000");for(const h of Oo.surfaces)if(h.finish==="crazy-paving"){h.outline&&o(h.outline,"#400000");for(const p of h.lines??[]){t.beginPath();for(const[d,y]of p)t.lineTo(d,y);r(h.width,"#400000")}}}o(l,"#00ff00"),r(.1,"rgba(0,255,115,0.42)"),o(i,"#ffff00"),r(.055,"#00ff00"),t.globalCompositeOperation="lighter";for(let u=0;u<8;u++)r(.72+u*.03,"#00000e");t.restore()}const s=new qo(n);return s.flipY=!1,s.generateMipmaps=!1,s.minFilter=Mt,s}const[oo,o1]=I0.gateway.points,mt=$e(I0.lane.from,[I0.lane.to[0]-I0.lane.from[0],I0.lane.to[1]-I0.lane.from[1]]),yt=$e(oo,[o1[0]-oo[0],o1[1]-oo[1]]),I1=-_e(yt,mt.ox,mt.oz)[1]/(yt.cx*mt.ax+yt.cz*mt.az),He=$e(ce(mt,I1,0),[yt.cx,yt.cz]),Xe=$e(w0.foot,[w0.toward[0]-w0.foot[0],w0.toward[1]-w0.foot[1]]),ke=.6,a0=w0.end,V0=w0.risers,{foot:no,toward:n1}=K0.steps,$t=$e(no,[n1[0]-no[0],n1[1]-no[1]]),g0=$e(kt.axis.origin,kt.axis.along),Fo={id:"elena-south",name:"Calle Elena (south)",pts:[kt.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},L0=$e(Ie.foot,[Ie.toward[0]-Ie.foot[0],Ie.toward[1]-Ie.foot[1]]),No=15.8,ct=[-154.45,99.4],Ot=ce(L0,No,0),We=$e(ct,[Ot[0]-ct[0],Ot[1]-ct[1]]),f0=Math.hypot(Ot[0]-ct[0],Ot[1]-ct[1]),_1={id:"eva-west",name:"Calle Eva",pts:[Fo.pts[3],Ie.foot,ce(L0,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},x0=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[I0.lane.from,I0.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},Fo,{id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],ct],hw:.85,front:2.3,walk:[0,99],kind:2},_1],De=$e(h0.frame.origin,h0.frame.along),u0=h0.frame.length,Me=h0.frame.halfWidth,Se=h0.level.rise,St=Se+2.65,jt=.087,Bt=.94,lt=.94,jo=h0.doors.map(n=>{const t=Math.max(n.along,h0.level.rampLength+lt+.26+n.width/2),e=n.width/2+.26+lt/2;return{...n,along:t,bays:[t-e,t+e]}});function wo(n,t,e=0){return Math.abs(t)<=Me+Bt-e&&jo.some(o=>o.side*t>0&&o.bays.some(r=>Math.abs(r-n)<lt/2-e))}const Rt=Y0.points.map(([n,t])=>_e(De,n,t)),Be={a0:u0,a1:(Rt[0][0]+Rt[1][0])/2,hw:Math.abs(Rt[0][1]-Rt[1][1])/2},ka={a0:-1.6},t0={a0:Be.a1,a1:Be.a1+5,hw:1.7,path:.95},Oe=$e([-170.75,68.45],[.3,.954]),m0=1.15,n0=7.4,Ee=1.45,S0=ke+2.85,xo=[-176.66,20.09],bo=[-128.57,91.95],za=-.16,be={x0:-185,x1:-168.3,z0:10.6,z1:29.4},o0=[{id:"walk-apron",f:De,a0:ka.a0,a1:.02,c0:-Me,c1:Me,kind:1,y:0},{id:"walkway",f:De,a0:0,a1:u0,c0:-Me,c1:Me,kind:2,y:Se},{id:"walk-court",f:De,a0:Be.a0,a1:Be.a1,c0:-Be.hw,c1:Be.hw,kind:2,y:Se},{id:"miguel",f:Oe,a0:0,a1:n0,c0:-Ee,c1:Ee,kind:2,y:ke},{id:"junction",f:$e([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:De,a0:t0.a0,a1:t0.a1-.5,c0:-.95,c1:t0.path,kind:1,y:Se},{id:"miguel-return",f:We,a0:-.25,a1:f0,c0:-1.27,c1:1.27,kind:2,y:ke}];function Pa(n,t){if(n<0)return 0;const{rampAcross:e,rampLength:o,risers:r}=h0.level;return t>e[0]?Math.min(1,n/o)*Se:Se*r.filter(s=>n>=s).length/r.length}function Ta(n,t){return n<0?0:n>=Ie.end?.5+(ke-.5)*Math.min(1,(n-Ie.end)/(No-Ie.end)):t>=Ie.across[0]&&t<=Ie.across[1]?.5*Ie.risers.filter(e=>n>=e).length/Ie.risers.length:.5*n/Ie.end}function L1(n,t){const e=da(n,t);if(e!==void 0)return e;const o=kn(n,t);if(o!==void 0)return o;const[r,s]=_e(De,n,t);if(r>=0&&r<=u0&&Math.abs(s)<=Me)return Pa(r,s);if(wo(r,s))return Se+jt;if(r>u0&&r<=Be.a1&&Math.abs(s)<=Be.hw||r>Be.a1&&r<=t0.a1+.3&&Math.abs(s)<=t0.hw+.3)return Se;const[a,f]=_e($t,n,t);if(a>=0&&a<=K0.steps.end&&Math.abs(f)<=K0.steps.width/2)return .5*K0.steps.risers.filter(g=>a>=g).length/K0.steps.count;const[c,i]=_e(Xe,n,t);if(c>0&&Math.abs(i)<2.2)return c>=a0?ke:i>=w0.across[0]?ke*V0.filter(g=>c>=g).length/V0.length:ke*c/a0;const[l,u]=_e(L0,n,t);if(l>=0&&l<No+1.1&&Math.abs(u)<1.1)return Ta(l,u);const[h,p]=_e(We,n,t);if(h>-.5&&h<=f0&&Math.abs(p)<1.4)return ke;const[d,y]=_e(Oe,n,t);return d>-1&&d<n0+1&&Math.abs(y)<2||O0(x0[4],n,t).d<2?ke:0}function O0(n,t,e){let o={d:1/0,s:0,side:0},r=0;for(let s=0;s+1<n.pts.length;s++){const a=n.pts[s],f=n.pts[s+1],c=f[0]-a[0],i=f[1]-a[1],l=Math.hypot(c,i);let u=((t-a[0])*c+(e-a[1])*i)/(l*l);u=Math.max(0,Math.min(1,u));const h=a[0]+c*u,p=a[1]+i*u,d=Math.hypot(t-h,e-p);d<o.d&&(o={d,s:r+u*l,side:Math.sign(c*(e-a[1])-i*(t-a[0]))}),r+=l}return o}function l0(n,t,e,o=0){const[r,s]=_e(n.f,t,e);return r>=n.a0-o&&r<=n.a1+o&&s>=n.c0-o&&s<=n.c1+o}function P0(n,t,e,o,r){return[ce(n,t,o),ce(n,e,o),ce(n,e,r),ce(n,t,r)]}function Aa(n,t){const e=[];for(let o=0;o+1<n.pts.length;o++){const r=n.pts[o],s=n.pts[o+1],a=s[0]-r[0],f=s[1]-r[1],c=Math.hypot(a,f),i=a/c,l=f/c,u=-l*t,h=i*t,p=.02;if(e.push([[r[0]-i*p+u,r[1]-l*p+h],[s[0]+i*p+u,s[1]+l*p+h],[s[0]+i*p-u,s[1]+l*p-h],[r[0]-i*p-u,r[1]-l*p-h]]),o>0){const d=[];for(let y=0;y<16;y++){const g=y/16*Math.PI*2;d.push([r[0]+Math.cos(g)*t,r[1]+Math.sin(g)*t])}e.push(d)}}return e}const Da=new k0(De.ox,De.oz,De.ax,De.az),F1=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function a1(n=new me(1,1,1),t="stucco"){return Fe({key:t,uniforms:{uTint:{value:n},uWalkF:{value:Da},uStains:ge.uStains},surface:F1+`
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
}`})}function Ca(){return Fe({key:"painted",surface:F1+`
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
}`})}const N1=`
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
  float wash=smoothstep(.49,.73,wear+grain*.15);
  vec3 clay=mix(vec3(.35,.145,.102),vec3(.59,.295,.18),id);
  clay=mix(clay,vec3(.68,.49,.34),.10+.45*wash);
  clay*=(.78+.42*wear+.18*grain)*(1.-.7*pits);
  float edge=t.edge+.003*grain+.004*(vnoise2(p*47.)-.5);
  float aa=max(.001,g_fw*.55);
  float joint=(1.-smoothstep(.008-aa,.011+aa,edge))*resolved(.052);
  float lip=1.-smoothstep(.009,.022,edge);
  vec3 lime=vec3(.43,.37,.295)*(.78+.37*wear+.42*grain);
  rough=mix(.67+.16*wear,.95,joint);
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
`;function qa(n){return Fe({key:"ground",physical:!0,uniforms:{...n,uPoolPlan:{value:Ma()}},surface:N1+`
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
  bool foot=verge.x>-.16 && verge.x<3.01 && verge.y> -1.06 && verge.y<.78;
  if(foot) kind=1.;
  vec2 evaAxis = uEva.zw;
  vec2 eve = p-uEva.xy;
  vec2 eva = vec2(dot(eve,evaAxis),dot(eve,vec2(-evaAxis.y,evaAxis.x)));
  bool upperEva = eva.x>=0.0 && eva.x<=16.8 && abs(eva.y)<1.01;
  if(upperEva && kind!=2.0) {
    kind=eva.x<2.6 && eva.y>=0.02 ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,0.19);
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1Axis=normalize(vec2(.859,-.512));
  vec2 w1p=p-vec2(-194.62,82.22);
  vec2 w1=vec2(dot(w1p,w1Axis),dot(w1p,vec2(-w1Axis.y,w1Axis.x)));
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>.84;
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
    // South branch starts at a flush cross-joint beside the lawn.
    bool branch = abs(sg.y) < 0.76 && sg.x<31.5;
    if (branch && sg.x >= 0.0) grid = sg;
    float pitch = 0.42;
    if(west) {
      bool apron=w1.x<11.50;
      pitch=apron?.40:.36;
      grid=vec2(w1.x-(apron?10.10:11.50),w1.y+(apron?.92:.72)-1.5*pitch);
      edgeD=(apron?1.035:.835)-abs(w1.y);
      apronEdge=1.;
    }
    // Four columns up the incline, three along Elena. Keep the existing
    // Elena grid origin, including where the local clay finish fades out.
    bool southRun=branch && sg.x>=0.;
    if(foot && verge.x>=0. && !southRun) {
      pitch=.36;
      // Two wider ramp tiles meet the narrower step pair at the divider.
      float across=verge.y-.02;
      grid=vec2(verge.x-.12,across*(across<0. ? pitch/.47 : 1.)-1.5*pitch);
      edgeD=min(min(1.035+verge.y,.855-verge.y),min(verge.x+.01,3.06-verge.x));
      apronEdge=1.;
    }
    vec2 tileP=grid+vec2(0.,1.5*pitch);
    float localFinish=1.-smoothstep(3.,6.,length(verge));
    c=terracottaTile(tileP,pitch,0.,rough,h);
    if(localFinish>0.) {
      float jr,jh;
      vec3 jc=junctionClay(tileP,pitch,jr,jh);
      c=mix(c,jc,localFinish);
      rough=mix(rough,jr,localFinish);
      h=mix(h,jh,localFinish);
      if(branch && abs(sg.x)<.045) edgeD=0.;
      if(foot && abs(verge.x)<.11) edgeD=0.;
    }
    if(west) {
      c*=vec3(.84,.90,.99);
      Tile cell=tileLattice(grid+vec2(0.,1.5*pitch),vec2(pitch),0.);
      float joint=.005+.003*vnoise2(p*27.);
      float mortar=1.-smoothstep(joint,joint+.005+g_fw,cell.edge);
      float scale=fbm2(p*8.+hash21(cell.id)*13.);
      c*=.84+.32*scale;
      bool ramp=w1.x<10.10;
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(abs(w1.x-10.10)<.082 || abs(w1.x-11.50)<.056 || w1.x>44.08 || w1.x<2.10) edgeD=0.;
    }
    float edge = 1.0 - smoothstep(0.115 - g_fw, 0.12 + g_fw, edgeD);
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
    if(foot && abs(verge.x)<.074 && verge.y> -1.02 && verge.y<.75) {
      float rib=abs(fract(verge.y/.031)-.5);
      float slot=(1.-smoothstep(.23,.34,rib))*(1.-smoothstep(.048,.057,abs(verge.x)));
      slot=mix(.42,slot,resolved(.04));
      c=vec3(.152,.087,.062)*(.8+.4*grit)*(1.-.94*slot);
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
    vec2 q = p*vec2(2.5,3.1) + 0.045*vec2(fbm2(p*9.0),fbm2(p*9.0+3.8));
    float d1=9.0,d2=9.0,tone=0.0;
    for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){
      vec2 cell=floor(q)+vec2(float(i),float(j));
      vec2 r=cell+hash22(cell)*0.78+0.11-q;
      float d=dot(r,r);
      if(d<d1){d2=d1;d1=d;tone=hash21(cell+8.0);} else d2=min(d,d2);
    }
    float joint=1.0-smoothstep(0.016,0.045+g_fw*2.7,sqrt(d2)-sqrt(d1));
    float grain=fbm2(p*8.0)+0.22*vnoise2(p*145.0);
    c=mix(vec3(0.45,0.335,0.245),vec3(0.77,0.67,0.51),tone)*(0.76+0.39*grain);
    c=mix(c,vec3(0.33,0.30,0.26),joint);
    rough=0.86+0.09*joint;
    h=0.004*grain+tone*0.002-joint*0.006;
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
}`})}function Ra(n="terracotta"){return Fe({key:n,surface:N1+`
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
}`})}function Ea(){return Fe({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function Ga(){return Fe({key:"roof",surface:`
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
}`})}function Et(n=new me(.28,.14,.07),t="timber"){return Fe({key:t,physical:!0,uniforms:{uTone:{value:n}},surface:`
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
}`})}function yo(n,t){return Fe({key:t,uniforms:{uIron:{value:n}},surface:`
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
}`})}function Ia(){return Fe({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function _a(){const n=Fe({key:"awning",surface:`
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
}`});return n.side=Q0,n}function ao(n="leaves",t=.55){const e=Fe({key:n,translucency:!0,uniforms:{uLeafRough:{value:t}},vertexBegin:`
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
}`});return e.side=Q0,e}function s1(n=new me(.2,.15,.11),t="bark"){return Fe({key:t,uniforms:{uBark:{value:n}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function La(){return Fe({key:"pot",surface:`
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
}`})}function Ht(n=null,t=new me(.78,.78,.74),e="ceramic"){return Fe({key:e,physical:!0,params:n?{map:n}:{},uniforms:{uCer:{value:t}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function Fa(){return Fe({key:"coping",surface:`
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
}`})}function Na(){return Fe({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function ja(){return Fe({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function Wa(){return Fe({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function Ua(){return Fe({key:"water",physical:!0,surface:`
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
}`})}function Va(){return Fe({key:"pooltile",physical:!0,surface:`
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
}`})}function r1(n=6){return Fe({key:"lanternglass",uniforms:{uGlow:{value:n}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function Oa(){const n=Fe({key:"lanternpane",transparent:!0,surface:`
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
}`});return n.transparent=!0,n.depthWrite=!1,n.side=Q0,n}function ot(n,t){return Fe({key:t,uniforms:{uCloth:{value:n}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function Ba(){return Fe({key:"coir",surface:`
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
}`})}function Ha(){return Fe({key:"soilmound",surface:`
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
}`})}function Ya(n,t){const e=document.createElement("canvas");e.width=1536,e.height=192;const o=e.getContext("2d");o.fillStyle="#151814",o.fillRect(0,0,1536,192),o.fillStyle="#fff4db",o.textAlign="center",o.font="156px serif";const r=new qo(e);r.colorSpace=z1;const s=Ht(r,new me(.95,.94,.89),"W1-letters"),a=[],f=[],c=[];let i=13.21,l=0;for(const p of"CALLE DE MIGUEL"){if(p===" "){i-=.09;continue}o.fillText(p,(l+.5)*116,149,88),t("ironBlack",i-.04,i+.04,.97,.991,1.976,2.15);for(const[y,g]of[[0,1],[1,1],[0,0],[1,0]])a.push(...p0(Te(i+(.5-y)*.079,.968,2.063+(g-.5)*.167))),f.push((l+y)*116/1536,g);const d=l*4;c.push(d,d+2,d+1,d+2,d+3,d+1),i-=.085,l++}const u=new C0;u.setAttribute("position",new Ve(a,3)),u.setAttribute("uv",new Ve(f,2)),u.setAttribute("aSeed",new Ve(new Array(a.length/3).fill(0),1)),u.setIndex(c),u.computeVertexNormals(),s.side=Q0;const h=new Le(u,s);h.name="W1-sign",h.receiveShadow=!0,n.add(h)}function Xa(n,t,e,o){const r=e("ironBlack"),s=e("ironGreen");function a(i,l,u,h){const p=h/2;t("lanternPane",i-p*.82,i+p*.82,l-p*.82,l+p*.82,u,u+h*1.32);for(const y of[-1,1])for(const g of[-1,1]){const m=Te(i+y*p*.78,l+g*p*.78,u),k=Te(i+y*p,l+g*p,u+h*1.35);Ue(r,m,k,.01),Ue(r,k,Te(i,l,u+h*1.87),.018)}t("ironBlack",i-p*.86,i+p*.86,l-p*.86,l+p*.86,u-.014,u+.014),t("ironBlack",i-p*1.15,i+p*1.15,l-p*1.15,l+p*1.15,u+h*1.31,u+h*1.36);const d=(y,g,m)=>p0(Te(i+(y===0||y===3?-g:g),l+(y<2?-g:g),u+h*m));for(let y=0;y<4;y++){const g=(y+1)%4;r.quad(d(g,p*1.15,1.36),d(y,p*1.15,1.36),d(y,.018,1.86),d(g,.018,1.86))}Ue(r,Te(i,l,u+h*1.72),Te(i,l,u+h*2.07),.035,.012)}function f(i,l,u,h,p){const d=i-u/2,y=i+u/2;t("painted",d-.055,y+.055,l-.19,l+.08,h-.19,h),t("terracotta",d-.05,y+.05,l-.205,l+.12,h,h+.032),t("painted",d-.07,y+.07,l-.18,l+.08,p,p+.085),t("painted",d-.105,y+.105,l-.21,l+.04,p+.085,p+.14);const g=Math.round(u/.109);for(let m=0;m<=g;m++){const k=d+m*u/g;t("ironGreen",k-.009,k+.009,l-.169,l-.15,h+.03,p)}for(const m of[h+.08,h+.48,h+.56,p-.55,p-.47,p-.04]){t("ironGreen",d-.012,y+.012,l-.178,l-.153,m,m+.021);for(const k of[d,y])t("ironGreen",k-.011,k+.011,l-.16,l+.06,m,m+.021)}}o.forEach(({s:i,face:l,width:u,sill:h,head:p},d)=>{if(d)for(const g of[-1,1]){const m=i+g*u*.25;t("timberBench",m-u*.245,m+u*.245,l+.077,l+.122,h,p);for(const k of[-1,1]){const S=m+k*(u*.25-.032);t("timberDark",S-.029,S+.029,l+.047,l+.079,h,p)}for(let k=h+.09;k<p-.05;k+=.055)t("timberDark",m-u*.25+.061,m+u*.25-.061,l+.064,l+.08,k,k+.043)}if(!d){t("timberBench",i-.405,i+.405,l+.092,l+.122,h,p),t("timber",i-.322,i+.322,l+.07,l+.092,h+.092,p-.1),t("timberBench",i-.295,i+.295,l+.062,l+.07,h+.123,p-.128);for(const g of[-1,1]){const m=i+g*.37;t("timberDark",m-.036,m+.036,l+.035,l+.1,h,p)}for(let g=0;g<48;g++){const m=i-.48+g*.02;t("painted",m,m+.02,l-.064,l+.014,h-.15-.045*Math.sin(Math.PI*(g%12)/12),h)}t("terracotta",i-.5,i+.5,l-.052,l+.119,h-.044,h+.011);for(const g of[-1,1]){const m=i+g*(u/2+.055);t("painted",m-.055,m+.055,l-.047,l+.02,h-.14,p+.043)}for(let g=0;g<46;g++){const m=(g-23)*.026,k=2.59+.122*Math.cos(5.1*m);t("stucco",i+m,i+m+.026,.985,1.26,2.46,k),t("painted",i+m,i+m+.026,.804,1.32,k-.006,k+.065),t("coping",i+m,i+m+.026,.846,.99,k-.043,k-.005)}return}t("stucco",i-u/2,i+u/2,l,l+.047,h,h+.49),t("stucco",i-u/2,i+u/2,l,l+.047,p-.23,p),t("terracotta",i-u/2,i+u/2,l-.02,l+.06,h+.49,h+.515),t("stucco",i-u/2-.035,i+u/2+.035,l-.148,l+.005,0,h-.19),t("painted",i-u/2-.05,i+u/2+.05,l-.175,l-.14,0,.756),f(i,l,u,h,p),t("timberDark",i-.48,i+.48,l-.011,l+.025,4.18,5.54),f(i,l,.96,4.18,5.54);const y=i+.99;t("ironBlack",y-.05,y+.05,l-.045,l+.02,2.42,2.86),Ue(r,Te(y,l,2.56),Te(y,l-.45,2.56),.017);for(let g=0;g<22;g++){const m=k=>Te(y,l-.22+.17*Math.cos(k),2.44+.12*Math.sin(k));Ue(r,m(g*.237),m((g+1)*.237),.008)}for(const g of[.093,.303]){const m=k=>Te(y,l-g+.072*Math.cos(k)*(1-k/10),2.485+.067*Math.sin(k)*(1-k/10));for(let k=0;k<20;k++)Ue(r,m(.3*k),m(.3*(k+1)),.006)}a(y,l-.44,2.565,.225)}),Ya(n,t);for(const[i,l,u]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){t("painted",i,l,u-.032,u,3.52,3.6),t("stucco",i,l,u-.12,1.93,6.23,6.36),t("coping",i,l,u-.19,u-.12,6.29,6.36);const h=Math.ceil((l-i)/.166);for(let p=0;p<h;p++){const d=i+(p+.5)*(l-i)/h;Ue(e("roof"),Te(d,u-.2,6.39),Te(d,1.95,6.54),.083,.071,10)}}Ue(e("painted"),Te(19.63,1.046,.59),Te(19.63,1.046,6.28),.044);for(const i of[.84,3.48,5.92])t("ironGreen",19.6,19.66,1.05,1.15,i,i+.029),Ue(s,Te(19.63,1.046,i),Te(19.63,1.046,i+.029),.05,.05,10);for(let i=0;i<30;i++){const l=-1.93+i*.031,u=2.02+.14*Math.sin(i*Math.PI/30);t("stucco",8.84,9.16,l,l+.031,1.97,u),t("painted",8.8,9.2,l,l+.031,u-.01,u+.042)}t("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),t("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),t("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),t("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),Ue(s,Te(9.58,-1.88,1.05),Te(9.58,-1.88,3.58),.057,.034,10),Ue(s,Te(9.58,-1.88,1.05),Te(9.58,-1.88,1.37),.14,.07,10),a(9.58,-1.88,3.57,.29);for(let i=0;i<=30;i++){const l=-.905+i*.0314;t("steel",10.046,10.152,l,l+.006,.577,.581)}for(let i=0;i<3;i++)for(let l=0;l<2;l++)t("ironBlack",10.11+i*.06,10.14+i*.06,-1.26+.11*l,-1.17+.11*l,.578,.581);function c(i,l,u,h,p,d){const y=(k,S)=>p0(Te(k,S,st(k)+d)),g=[y(l,h),y(l,p),y(u,p),y(u,h)];e(i).quad(g[0],g[1],g[2],g[3]);const m=d<=.005?d+.001:d-.0049;for(let k=0;k<4;k++){const S=g[k],A=g[(k+1)%4];e(i).quad([S[0],S[1]-m,S[2]],[A[0],A[1]-m,A[2]],A,S)}}c("ironBlack",8.51,8.89,-.514,-.124,.003),c("pot",8.52,8.88,-.503,-.137,.005);for(let i=0;i<19;i++)c("terracotta",8.535+.018*i,8.539+.018*i,-.49,-.15,.006);c("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[i,l,u,h]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const p=l-h/2,d=l+h/2,y=i-u/2,g=i+u/2;if(c("ironBlack",y,g,p,d,.003),c(i<15?"coping":"ironGreen",y+.012,g-.012,p+.012,d-.012,.005),i>15){for(let m=p+.025;m<d-.018;m+=.016)c("ironBlack",y+.018,g-.018,m,m+.005,.0065);if(i<29)for(let m=y+.025;m<g-.018;m+=.022)c("ironBlack",m,m+.004,p+.018,d-.018,.0075);for(const m of[-.019,.019])c("ironBlack",i-.01,i+.01,l+m-.015,l+m+.015,.009)}else c("ironBlack",i-.013,i+.013,l-.011,l+.011,.007)}}const i1=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function Ka(n,t){const e=new B0;e.name="W1";const o=new Map;function r(v){return o.has(v)||o.set(v,new Re),o.get(v)}const s=(v,T,D)=>{const[U,R]=v===Kt?E1(T):po(v,T);return[U,D,R]},a=(v,T,D,U,R,W,Y)=>{const[X,le]=po((T+D)/2,(U+R)/2);W>0&&r(v).quad(s(T,U,W),s(D,U,W),s(D,R,W),s(T,R,W)),r(v).obox(X,le,Vt.ax,Vt.az,D-T,R-U,W,Y)};function f(v,T,D,U=!0){const R=new Le(T.build(),D);R.name=v,R.receiveShadow=!0,R.castShadow=U,e.add(R)}const c=new Re;for(let v=1;v<it.length;v++){const[T,D]=it[v-1],[U,R]=it[v],W=v===4?1.12:1.03;c.quad(s(T,-W,D),s(T,W,D),s(U,W,R),s(U,-W,R));for(const Y of[-1,1]){if(Y<0&&T===10.1)continue;const X=W*Y,le=[s(T,X,0),s(U,X,0),s(U,X,R),s(T,X,D)];Y<0&&le.reverse(),r("stucco").quad(le[0],le[1],le[2],le[3])}}const i=r("stucco");c.quad(s(10.1,-1.5,.57),s(10.1,-1.03,.57),s(11.5,-1.03,.57),s(11.5,-1.5,.57)),i.quad(s(11.5,-1.5,0),s(10.1,-1.5,0),s(10.1,-1.5,.57),s(11.5,-1.5,.57));function l(v,T,D,U){i.quad(s(v,T,0),s(v,D,0),s(v,D,U),s(v,T,U))}l(2,-1.03,1.03,.85),l(11.5,-1.12,-1.5,.57),l(11.5,1.03,1.12,.57),f("W1-paving",c,t,!1),a("stucco",6.4,10.09,1,1.1,0,.98),a("lawn",6.4,9.99,1.1,2.22,0,.938),a("painted",9.99,10.09,1.1,2.22,0,.98),a("stucco",6.4,9.12,-2.38,-1.01,0,1.05),a("stucco",9.12,10.1,-1.11,-1.01,0,1.055),a("stucco",10,10.1,-2.38,-1.11,0,1.055),a("lawn",9.12,10,-2.38,-1.11,0,1.018),a("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),a("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),a("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),a("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),a("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const v of[-1,1]){const T=v<0?-1.08:.99,D=T+.09,U=r("painted"),R=st(2)+.023,W=st(6.4)+.023;U.quad(s(2,T,R),s(2,D,R),s(6.4,D,W),s(6.4,T,W));for(const[Y,X,le]of[[2,6.4,D],[6.4,2,T]])U.quad(s(Y,le,0),s(X,le,0),s(X,le,st(X)+.023),s(Y,le,st(Y)+.023));U.quad(s(2,T,0),s(2,D,0),s(2,D,R),s(2,T,R)),U.quad(s(6.4,D,0),s(6.4,T,0),s(6.4,T,W),s(6.4,D,W))}a("ironBlack",10.045,10.155,-.91,.045,.565,.578),a("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),a("stucco",11.5,13.5,-2.11,-1.89,0,2.3),a("stucco",11.5,11.7,-3.12,-2.11,0,2.3),a("soil",11.5,24.95,-1.9,-.94,0,.69),a("painted",11.5,24.95,-.99,-.91,0,.707);const u=r("painted"),h=s(24.95,-.91,.707),p=s(24.95,-.99,.707),d=s(25.78,-.758,.8),y=s(25.78,-.878,.8);u.quad(p,h,d,y),u.quad(h,s(24.95,-.91,0),s(25.78,-.758,0),d),u.quad(p,y,s(25.78,-.878,0),s(24.95,-.99,0));const g=r("soil"),m=s(24.95,-1.9,.69),k=s(24.95,-.94,.69),S=s(25.78,-1.9,.69),A=s(25.78,-.82,.69);g.quad(m,k,A,S),g.quad(m,S,s(25.78,-1.9,0),s(24.95,-1.9,0)),g.quad(k,s(24.95,-.94,0),s(25.78,-.82,0),A),a("soil",25.78,29.65,-1.9,-.82,0,.69),u.quad(s(25.78,-.758,0),s(25.78,-.878,0),y,d),a("painted",11.49,11.6,-1.89,-.99,0,.707),a("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),a("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),a("coping",11.49,11.75,.96,3.31,2.49,2.535),a("coping",11.75,13.652,.96,1.29,2.49,2.535),a("coping",14.848,15.42,.96,1.29,2.49,2.535);function z(v,T,D,U){const{s:R,face:W,width:Y,sill:X,head:le}=i1[v],de=R-Y/2,ve=R+Y/2,Pe=v===0?1.26:1.91;a("stucco",T,de,W,Pe,0,U),a("stucco",ve,D,W,Pe,0,U),a("stucco",de,ve,W,Pe,0,X),a("stucco",de,ve,W,Pe,le,U),a("timberDark",de,ve,W+.12,W+.18,X,le),v&&a("painted",T,D,W-.05,W,0,.81)}z(0,11.52,15.42,2.49),z(1,15.42,19.72,6.26),z(2,19.72,25.65,6.26),a("stucco",11.52,11.72,1.26,3.28,0,2.49),ga(e,r),Xa(e,a,r,i1),e.userData.dispose=()=>{e.removeFromParent(),e.traverse(v=>{var T;v instanceof Le&&(v.geometry.dispose(),(v.name==="W1-garden"||v.name==="W1-sign")&&((T=v.material.map)==null||T.dispose(),v.material.dispose()))})};for(const[v,T]of o)f("W1-"+v,T,n[v]);return e}function Gt(n,t,e,o){const r=t.map(([s,a,f])=>[s,o??a-e,f]);n.quad(...t),n.quad(r[3],r[2],r[1],r[0]);for(let s=0;s<4;s++){const a=(s+1)%4;n.quad(r[s],r[a],t[a],t[s])}}function So(n,t){const e=t.length-1;for(let u=1;u<=e;u++){const h=t[u-1],p=t[u];for(let d=0;d<4;d++){const y=(d+1)%4;n.quad(h[d],h[y],p[y],p[d])}}const[o,r,s,a]=t[0];n.quad(a,s,r,o);const[f,c,i,l]=t[e];n.quad(f,c,i,l)}function Za(n,t,e){const o=e0(2708),r=n(Fe({key:"eva-leaf",params:{side:Q0},translucency:!0,surface:`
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
}`})),s=n(t.bark),a=new ee(0,1,0),f=v=>v.toArray();function c(v,T,D,U=D*.65){const R=T.clone().sub(v).normalize(),W=R.clone().cross(Math.abs(R.y)>.96?new ee(1,0,0):a).normalize(),Y=R.clone().cross(W),X=D>.036?8:3;let le=v.clone().addScaledVector(W,D),de=T.clone().addScaledVector(W,U);for(let ve=1;ve<=X;ve++){const Pe=Math.PI*2*ve/X,Ae=W.clone().multiplyScalar(Math.cos(Pe)).addScaledVector(Y,Math.sin(Pe)),ye=v.clone().addScaledVector(Ae,D),Ne=T.clone().addScaledVector(Ae,U);s.quad(f(le),f(ye),f(Ne),f(de)),D>.024&&(s.quad(f(v),f(ye),f(ye),f(le)),s.quad(f(T),f(de),f(de),f(Ne))),le=ye,de=Ne}}function i(v,T,D,U,R,W=0){if(D<.001)return;const Y=Math.cos(T),X=Math.sin(T),le=v.clone().add(new ee(Y*D,U,X*D)),de=v.clone().lerp(le,.49);de.y+=D*.21,r.seed=W+o();for(const ve of[-1,1]){const Pe=de.clone().add(new ee(X*R*ve,-R*.38,-Y*R*ve)),Ae=v.clone().lerp(le,.81).add(new ee(X*R*ve*.66,D*.08,-Y*R*ve*.66));r.quadUV(f(v),f(Pe),f(Ae),f(le),[.5,0],[.5+ve*.5,.48],[.5+ve*.33,.81],[.5,1])}}function l(v,T,D,U=0){const R=o()*6;for(let W=0;W<D;W++){const Y=T*(.51+.6*o());i(v,R+W*2.4,Y,Y*(o()*1.9-.96),Y*(U?.43:.24),U)}}function u(v,T,D,U,R=0){for(let W=0;W<U*(.55+e*.45);W++){const Y=W*2.4,X=D*Math.sqrt(o()),le=v.clone().add(new ee(Math.cos(Y)*X,T*(.5+o()*.51),Math.sin(Y)*X));c(v,le,.009,.003);for(let de=1;de<=3;de++)l(v.clone().lerp(le,de/3),.067+D*.13,6);R&&o()<.23&&l(le,.048,7,R)}}for(const[v,T]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let D=v;D<T;D+=.14)u(new ee(D,Ge(D)+.05,1.31),.24+o()*.092,.111,9);for(let D=v+.51;D<T;D+=1.26+o()*.75)u(new ee(D,Ge(D)+.05,2.1+o()*.49),.4+o()*.48,.31,18,1)}for(const[v,T]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let D=v;D<T;D+=.26)u(new ee(D,v>32?.66:Ge(v)+.26,v>32?-2.067:-1.26),.33+o()*.43,.17,14,o()<.5?2:1);function h(v,T,D,U,R){const W=v.clone().add(new ee(Math.cos(T)*D,D*(.31+o()),Math.sin(T)*D));if(v.x<22?W.z=Math.max(-1.14,W.z):W.z=Math.max(-3.19,Math.min(-2.28,W.z)),R>.035){const Y=v.clone().lerp(W,.43);Y.y-=.09*D,Y.x+=.11*D*Math.sin(T),c(v,Y,R,R*.83),c(Y,W,R*.83,R*.64)}else c(v,W,R,R*.64);if(U)for(let Y=0;Y<3;Y++)h(W,T+Y*2.1+o(),D*.66,U-1,R*.56);else for(let Y=0;Y<4;Y++)l(v.clone().lerp(W,.25*(Y+1)),.263,9)}const p=new ee(31.47,.82,-3.05),d=n(t.pot);for(let v=0;v<20;v++){const T=(D,U,R)=>[p.x+Math.cos(D*Math.PI/10)*U,R,p.z+Math.sin(D*Math.PI/10)*U];d.quad(T(v,.18,.82),T(v,.265,1.24),T(v+1,.265,1.24),T(v+1,.18,.82)),d.quad(T(v,.27,1.19),T(v,.27,1.26),T(v+1,.27,1.26),T(v+1,.27,1.19)),n(t.soil).quad(T(v,0,1.24),T(v+1,.27,1.24),T(v+1,.27,1.24),T(v,.27,1.24))}const y=new ee(31.31,2.14,-2.91);c(p,y,.042);for(let v=0;v<8;v++)h(y,v*2.4,.23+.03*v,1,.018);u(new ee(31.47,1.21,-3.05),.32,.21,14);const g=new ee(17.34,.87,-1.31),m=new ee(17.21,2.62,-1.21),k=new ee(17.43,1.63,-1.26),S=[[g,.135],[g.clone().lerp(k,.68),.111],[k,.11],[k.clone().lerp(m,.22),.099],[m,.078]];for(let v=0;v<12;v++){let T=function(D,U){const[R,W]=S[D],Y=U*Math.PI/6;return f(R.clone().add(new ee(Math.cos(Y)*W,0,Math.sin(Y)*W)))};for(let D=1;D<S.length;D++)s.quad(T(D-1,v),T(D,v),T(D,v+1),T(D-1,v+1));s.quad(f(m),T(4,v+1),T(4,v+1),T(4,v))}for(const v of[-1,1]){const T=k.clone().lerp(m,v<0?.39:.68),D=T.clone().add(new ee(v*.24,.32,.055)),U=D.clone().add(new ee(v*.46,.43,.19));c(T,D,.069,.054),c(D,U,.057,.039),h(U,v<0?2.7:.31,.58,2,.039)}for(let v=0;v<12;v++)h(m,v*2.4,.32+o()*.2,2,.028);for(let v=0;v<6;v++)h(m,v*1.04,.73+o()*.36,3,.081);for(let v=0;v<5;v++){const T=new ee(8.97+o()*.77,.83,-2.98+o()*.5),D=T.clone().add(new ee(o()*.48-.24,1.1+o(),o()*.54-.27));c(T,D,.094,.063);for(let U=0;U<9;U++){const R=.5+v*.82+U*Math.PI+.24*o(),W=D.clone().add(new ee(Math.cos(R)*o()*.83,.32+o()*.76,Math.sin(R)*o()*.87));c(D,W,.03,.015);const Y=.29+o()*.73,X=.53+o()*.91,le=.213+o()*.14;r.seed=.18+o()*.77;const de=Math.cos(R),ve=Math.sin(R);for(const Pe of[-1,1]){let Ae=W,ye=W.clone().add(new ee(ve*.005*Pe,0,-de*.005*Pe));for(let Ne=1;Ne<=9;Ne++){const E=Ne/9,$=le*Math.pow(Math.sin(Math.PI*E),.56),fe=.24*Math.sin(E*Math.PI),ue=W.clone().add(new ee(de*Y*E,X*E+fe,ve*Y*E)),b=ue.clone().add(new ee(ve*$*Pe,-$*(.35+.27*Math.sin(E*11+v)),-de*$*Pe)),G=(Ne-1)/9;if(Ne===1||Ne===9||(U+3*v+Ne*2+Pe)%13!==0)r.quadUV(f(Ae),f(ue),f(b),f(ye),[.5,G],[.5,E],[.5+.5*Pe,E],[.5+.5*Pe,G]);else{const P=ye.clone().lerp(b,.8);r.quadUV(f(Ae),f(ue),f(P),f(ye),[.5,G],[.5,E],[.5+.5*Pe,E],[.5+.5*Pe,G])}Ae=ue,ye=b}}}}function A(v,T,D,U){const R=v.clone().lerp(T,.68);v.x>33&&R.set(34.25,2.86,-2.02),R.x-=.16,c(v,R,.032),c(R,T,.024);for(let W=0;W<6;W++){const Y=.28+.12*W,X=v.clone().lerp(R,Y),le=W%2?1:-1,de=X.clone().add(new ee((.09+o()*.21)*le,.21+o()*.19,v.z>0?-.06:.06));for(let ve=1;ve<=3;ve++){const Pe=X.clone().lerp(de,ve/4),Ae=Pe.clone().add(new ee(le*(.06+.17*o()),o()*.29-.095,(v.z>0?-1:1)*.085));c(Pe,Ae,.005,.002),l(Ae,.114,6),U&&W>2&&o()<.42&&l(Ae,.065,6,U)}c(X,de,.009),l(de,.14,9),l(X,.09,6)}for(const W of[-1,1]){let Y=T;for(let X=1;X<=12;X++){const le=T.clone().addScaledVector(D,X*W/12);le.y+=.13*Math.sin(X*.75)+.16*Math.sin(X*.49+v.x)-.095*o(),c(Y,le,.014);for(let de=0;de<6;de++){const ve=le.clone().add(new ee(o()*.38-.19,o()*.66-.36,o()*.36-.18));c(le,ve,.004),l(ve,.134,8),l(le.clone().lerp(ve,.49),.113,5),U&&o()<.71&&l(ve,.099,9,U)}Y=le}}}for(const[v,T,D]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1],[27.6,.925,1]])A(new ee(v,Ge(v),T),new ee(v,Ge(v)+2.06,T-.04),new ee(v>27?.81:v===16.63?1.34:v===22?1.02:1.81,0,0),D);A(new ee(28.87,.86,-1.22),new ee(28.68,3.68,-1.19),new ee(1.49,0,0),1),A(new ee(33.73,.66,-2.05),new ee(34.33,2.96,-.89),new ee(0,0,1.32),1),A(new ee(11.27,.77,-5.43),new ee(11.24,2.67,-4.58),new ee(0,0,1.68),1),A(new ee(24.05,.63,1.69),new ee(24.09,2.74,2.16),new ee(0,0,1.23),1);for(let v=32.2;v<34.1;v+=.13){const T=new ee(v,.68,-2.03);for(let D=0;D<13;D++)i(T,D*2.4,.18+o()*.21,.08+o()*.36,.019)}for(let v=16.58;v<20.63;v+=.3){const T=new ee(v,Ge(16.3)+.295,-1.13);for(let D=0;D<9;D++)i(T,D*2.4,.088+o()*.15,.15+o()*.21,.012)}for(const v of[18.52,20.86]){const T=new ee(v,.65,4.1);c(T,T.clone().addScaledVector(a,2.54),.048);for(let D=0;D<10;D++)u(T.clone().addScaledVector(a,.236*D),.36,D>7?.12:.23,13)}const z=new ee(17.86,3.17,3.82);c(new ee(18,.65,3.82),z,.103,.082);for(let v=0;v<14;v++){const T=v*2.4,D=Math.cos(T),U=Math.sin(T);let R=z;for(let W=1;W<=17;W++){const Y=W/17,X=z.clone().add(new ee(D*Y*1.43,2.37*Y-(1.1+v*.128)*Y*Y,U*Y*1.43));c(R,X,.013*(1-Y*.8));for(const le of[-1,1])i(X,T+le*1.24,.38*Math.sin(Math.PI*Y)+.04,-.215*Y,.032);R=X}}for(const v of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])u(new ee(v,Ge(16.3)+.28,-1.25),.57+o()*.32,.146,18);for(const v of[5.81,7.19,18.76,20.64])for(let T=0;T<5;T++)u(new ee(v,Ge(v)+.05,1.47+T*.125),.25+o()*.13,.092,7)}function $a(n,t,e){const o=n.painted,r=n.ironBlack,s=n.timberDark;e(n.ironGreen,33.11,33.44,.203,.41,1.53,1.89),e(r,33.15,33.4,.193,.21,1.76,1.8),e(n.ironGreen,33.09,33.46,.182,.42,1.883,1.92),e(n.brass,33.24,33.29,.193,.21,1.615,1.65),So(t(o),Array.from({length:25},(c,i)=>{const l=-5.22+i*.052,u=2.98-.4*(l+4.6)**2;return[[11.72,2.69,l],[11.72,u,l],[11.36,u,l],[11.36,2.69,l]]}));for(let c=0;c<12;c++){const i=-5.074+c*.079;e(s,11.51,11.55,i,i+.075,.805,2.73)}e(n.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const c of[-5.66,-3.39]){e(o,11.65,11.78,c-.63,c+.63,4,5.92),e(s,11.63,11.66,c-.5,c+.5,4.1,5.72);for(let i=0;i<24;i++)e(s,11.592,11.633,c-.48,c+.48,4.11+i*.066,4.161+i*.066);e(o,11.55,11.79,c-.66,c+.66,5.73,5.85)}function a(c,i,l,u,h,p,d){const y=c-l/2,g=c+l/2,m=(A,z,v,T,D,U,R)=>e(A,z,v,i+(p>0?T:-D),i+(p>0?D:-T),u+U,u+R),k=d==="gate";k||m(n.glass,y,g,0,.035,0,h);for(const A of[y-.06,g])m(o,A,A+.06,-.012,k?.11:.122,-.04,h+.065);if(m(o,y-.09,g+.09,0,.11,h,h+.085),m(n.terracotta,y-.08,g+.08,0,.14,-.04,0),d==="grille"){for(let A=y;A<=g;A+=.106)m(r,A,A+.016,.118,.134,0,h);for(const A of[0,.19,h*.53,h-.18,h-.025])m(r,y,g,.104,.126,A,A+.024);for(const A of[y,g-.032])m(r,A,A+.032,.035,.14,0,h);m(s,c-.024,c+.024,.034,.06,0,h);return}const S=Math.ceil(l/.088);for(let A=0;A<S;A++){const z=y+A*l/S;m(A%5===1?n.timberBench:s,z,z+l/S-.003,.034,.063,.01,h)}for(const A of[y,c-.024,g-.048])m(s,A,A+.048,.06,.081,0,h);if(k){for(const A of[.01,h-.13])m(s,y,g,.064,.085,A,A+.112);m(n.brass,g-.14,g-.084,.064,.108,.89,1.04),m(n.steel,g-.22,g-.085,.106,.135,.96,.985)}else for(let A=.07;A<h-.06;A+=.06)m(s,y+.04,g-.04,.061,.09,A,A+.039)}a(12.43,-1.96,.89,.78,2.1,1,"gate"),a(6.5,3.58,.94,.77,1.92,-1,"gate"),a(19.7,4.54,1.54,.65,2,-1,"gate"),a(25.515,1.14,1,.57,2.1,-1,"gate"),a(29.245,1.92,1.05,.87,2.09,-1,"gate"),a(32.49,.61,.83,.57,2.1,-1,"gate");for(const[c,i,l]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])a(c,i,l,1.58,1.55,1,"grille");for(const[c,i,l]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])a(c,i,l,4.19,1.56,1,"shutter");for(const[c,i]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])a(c,i,1.38,4.05,1.63,-1,"shutter");for(const[c,i,l]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])e(o,c,i,l-.22,l+.108,6.18,6.36),e(o,c,i,l-.16,l+.045,6.36,6.47);e(o,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const c of[11.87,12.91])e(s,c,c+.078,-1.8,-1.38,2.89,2.99);e(n.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),e(n.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const c of[29.55,31.97]){e(o,c,c+.17,-1.86,-1.67,.59,3.2);for(const i of[.62,1.55,2.89])e(o,c>31&&i<1?32:c-.03,c+.2,-1.9,-1.64,i,i+.08)}So(t(o),Array.from({length:43},(c,i)=>{const l=Math.cos(Math.PI*(1-i/42)),u=30.845+1.155*l,h=3.12-.63*(1-Math.sqrt(1-l*l));return[[u,h,-2.08],[u,3.15,-2.08],[u,3.15,-1.765],[u,h,-1.765]]})),e(n.soil,27.25,27.94,.875,1.035,.82,.961),e(o,27.19,28,.832,.875,.42,.998);for(const c of[27.19,27.94])e(o,c,c+.06,.875,1.035,.42,.998);for(const[c,i]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])e(o,c,i,.947,1.08,.41,.91),e(o,c,i,.932,1.08,.91,.938);e(o,31.41,31.91,-3.501,-3.48,1.04,1.42),e(n.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),e(r,31.95,32.02,-1.88,-1.21,2.95,3.006),e(r,31.85,32.09,-1.46,-1.2,2.86,2.95),e(n.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),e(r,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const c of[31.86,32.056])for(const i of[-1.44,-1.226])e(r,c,c+.02,i,i+.02,2.58,2.89);const f=yo(new me(.19,.082,.054),"eva-oxide");f.name="oxidised-iron";for(let c=0;c<48;c++){let i=function(d,y,g){const m=29.99+Math.cos(d)*y;return[m,Ge(m)+g,-.63+Math.sin(d)*y]},l=function(d,y,g,m){const k=t(f);k.quad(i(u,d,g),i(h,d,g),i(h,y,g),i(u,y,g)),k.quad(i(u,y,m),i(u,y,g),i(h,y,g),i(h,y,m)),d>0&&k.quad(i(h,d,m),i(h,d,g),i(u,d,g),i(u,d,m))};const u=c*Math.PI/24,h=(c+1)*Math.PI/24,p=t(f);p.quad(i(u,0,.003),i(h,.192,.003),i(h,.192,.003),i(u,.192,.003)),p.quad(i(u,.192,-.01),i(u,.192,.003),i(h,.192,.003),i(h,.192,-.01));for(const d of[.033,.073,.113,.146,.181])l(d,d+.008,.007,.003);if(c%3===0){const[d,y,g]=i(u,.166,.003);e(n.steel,d-.005,d+.005,g-.005,g+.005,y-.001,y+.003)}}for(let c=-7;c<=7;c++){const i=29.99+c*.017,l=Math.sqrt(.138**2-(i-29.99)**2);e(f,i-.0025,i+.0025,-.63-l,-.63+l,Ge(i)+.002,Ge(i)+.0055)}for(const[c,i,l]of[[0,9.79,-1.06],[0,5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let u=c;u<i;u+=.54){const h=Math.min(i,u+.54);e(o,u,h,l-.06,l+.06,.21,Ge(u)+.114),e(o,u,h,l-.049,l+.049,Ge(u)+.112,Ge(u)+.124)}for(const c of[.45,26.08]){const i=Ge(c);for(let l=0;l<57;l++)e(f,c-.055,c+.055,-1+l*.035,-.982+l*.035,i-.004,i+.007);for(const l of[c-.066,c+.055])e(f,l,l+.011,-1,1,i-.008,i+.008)}for(const[c,i,l]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const u=Ge(c)+(c<4?.075:.007);e(f,c-l/2,c+l/2,i-l*.42,i+l*.42,u-.03,u),e(f,c-l*.46,c+l*.46,i-l*.38,i+l*.38,u,u+.004);for(let h=-5;h<=5;h++){const p=c+h*l*.075;e(f,p-.004,p+.004,i-l*.34,i+l*.34,u+.004,u+.006)}}for(const[c,i]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const l=Ge(c),u=c===1.8?2.83:.61;if(e(n.ironGreen,c-.065,c+.065,i-.065,i+.065,l,l+u),e(n.lanternPane,c-.11,c+.11,i-.11,i+.11,l+u-.16,l+u+.042),e(r,c-.133,c+.133,i-.133,i+.133,l+u+.04,l+u+.086),u>1){for(let h=0;h<9;h++){const p=.18-.017*h;e(r,c-p,c+p,i-p,i+p,l+u+.086+h*.02,l+u+.106+h*.02)}e(n.steel,c-.16,c+.16,i-.02,i+.086,l+2.28,l+2.39)}}}const Qa=()=>Fe({key:"eva-pressed-clay",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(34.56219,0.);
  float fw=max(.0004,pfwidth(p));
  bool porch=vPSeed>.5&&vPSeed<1.5;
  bool tread=vPSeed>1.5;
  float approach=smoothstep(32.,34.56,uv.x);
  float pitch=(porch||tread)?.225:.43;
  // Match B0's 420 mm grid and phase on the landing (EVA along 3.45 to 2.60).
  if(!porch&&!tread){
    p.x=mix(p.x-.08,(p.x-.09)*(.43/.42),approach);
    p.y=mix(p.y,(p.y+.02)*(.43/.42),approach);
  }
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?.004:mix(.014,.0045,approach);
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
    vec2 q=.1125-abs(t.local);
    float r=max(q.x,q.y);
    if(r<.034){
      float motif=1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
      float blue=max(motif,step(.022,r)*(1.-step(.027,r)));
      s.albedo=mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
    }
  }else if(!tread && abs(uv.y)>.86 && abs(uv.y)<=1.){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),j1=()=>Fe({key:"eva-lime",surface:`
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
}`}),Ja=()=>Fe({key:"eva-earth",surface:`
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
}`});function es(n,t=1){const e=new B0;e.name="W2",e.position.set(Qe.ox,0,Qe.oz),e.rotation.y=Math.atan2(-Qe.az,Qe.ax);const o=Qa(),r=j1(),s=Ja(),a=new Map;function f(S){return a.has(S)||a.set(S,new Re),a.get(S)}function c(S,A,z,v,T,D,U){f(S).box(A,D,v,z,U,T)}function i(S,A,z,v,T,D=0,U=!1){const R=[A,...vt.filter(Y=>Y>A&&Y<z),z];function W(Y,X){return[Y,Ge(Y)+D,X+(U?i0(Y):0)]}for(let Y=1;Y<R.length;Y++){const X=R[Y-1],le=R[Y];f(S).quadUV(W(X,v),W(X,T),W(le,T),W(le,v),[X,v],[X,T],[le,T],[le,v])}}let l=0;for(const S of[.45,26.08])i(o,l,S-.066,-1,1),i(n.ironBlack,S-.066,S+.066,-1,1),l=S+.066;i(o,l,Ke,-1,1,0,!0);const u=S=>{const[A,z]=_e(Qe,...ce(L0,2.6,-S));return[A,.5,z]};f(o).quadUV([Ke,Ge(Ke),i0(Ke)-1],[Ke,Ge(Ke),i0(Ke)+1],u(1.05),u(-1.05),[Ke,-1],[Ke,1],[Ke+.85,1.05],[Ke+.85,-1.05]),i(n.lawn,0,9.9,-6,-1,.07);for(const[S,A,z]of[[0,5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])i(s,S,A,1,z,.06);for(const[S,A,z]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){i(o,S,A,1,z);for(const v of[S-.11,A])c(r,v,v+.11,1.1,z,.25,Ge(v)+.115)}i(o,20.78,23.61,-1.5,-1),i(o,11.45,16.3,-1.82,-1),i(o,9.9,11.45,-5.15,-1),c(r,9.79,9.9,-6,-1,.26,Ge(9.9)+.12),i(s,9.9,11.45,-6,-5.15,.06),c(r,9.9,11.45,-5.25,-5.15,.26,.918),i(o,24.24,29.5,1,1.24),c(r,24.32,28.55,1.21,3.24,.3,.67);function h(S,A,z,v,T=2){c(r,S,A,z,v,0,Ge((S+A)/2)+T)}h(2.9,3.12,3.6,10.1);for(const S of[6.5,10.84,15.19])h(S,S+.19,3.71,10.4,1.86);h(2.9,6.025,3.49,3.71),h(6.975,15.19,3.49,3.71),h(15.19,15.41,3.6,4.72),h(15.19,18.9,4.51,4.73),h(20.5,24.25,4.51,4.73),c(n.timber,6.025,6.975,3.58,3.67,.73,2.69),c(n.timber,18.9,20.5,4.54,4.65,.6,2.68),h(11.66,11.86,-6.35,-1.801,5.7),h(11.45,11.69,-6.2,-5.075),h(11.45,11.69,-4.125,-1.78),c(n.timber,11.54,11.64,-5.075,-4.125,.8,2.75),h(11.69,11.92,-3.52,-1.8,5.68),h(12.94,16.3,-3.52,-1.8,5.68),c(n.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),c(r,11.92,12.94,-3.52,-1.8,2.91,6.45),c(n.terracotta,11.92,12.94,-2,-1.77,.56,.78),h(16.3,20.78,-3.51,-1.5,5.65),h(23.61,29.54,-3.51,-1.49,5.72),c(r,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[S,A]of[[16.3,20.78],[23.61,29.54]]){c(n.painted,S,A,-1.5,-1,0,Ge(S)+.29);const v=Ge(S)+.29;c(s,S+.066,A-.066,-1.5+.01,-1.078,v,v+.022),c(r,S,A,-1.078,-.992,v,v+.067);for(const T of[S,A-.066])c(r,T,T+.066,-1.5,-1.078,v,v+.067)}h(29.54,29.68,-3.51,-1.8,5.77),h(32,34.2,-3.51,-2.27,5.77),c(r,29.68,32,-3.51,-1.8,3.13,6.31);function p(S,A,z,v,T,D,U=2){const R=f(n.terracotta),W=[[S,D,z],[S,D,v],[A,D,v],[A,D,z]],Y=W.map(([le,,de])=>[le,T,de]);R.quad(Y[3],Y[2],Y[1],Y[0]);for(let le=0;le<4;le++){const de=(le+1)%4;R.quad(Y[le],Y[de],W[de],W[le])}const X=f(o);X.seed=U,X.quadUV([S,D,z],[S,D,v],[A,D,v],[A,D,z],[S,z],[S,v],[A,v],[A,z]),X.seed=0}p(29.68,32,-3.51,-1.8,.3,.82,1),c(n.painted,29.68,30.82,-1.8,-1.25,.3,.68),c(n.painted,29.68,30.82,-1.8,-1.57,.68,.804),p(29.68,30.82,-1.58,-1.235,.68,.696),p(29.68,30.82,-1.8,-1.56,.804,.82),Gt(f(n.rubber),[[30.82,.82,-1.8],[30.82,Ge(30.82),i0(30.82)-1],[32,Ge(32),i0(32)-1],[32,.82,-1.8]],0,.32);for(const[S,A,z]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const v=(D,U)=>[D,Ge(D),U],T=D=>i0(D)-1;f(o).quadUV(v(S,z),v(S,T(S)),v(A,T(A)),v(A,z),[S,z-i0(S)],[S,-1],[A,-1],[A,z-i0(A)])}function d(S,A,z,v,T,D){const U=(R,W)=>[R,Ge(R)+T,W];Gt(f(D),[U(S,v),U(S,i0(S)-1-z),U(A,i0(A)-1-z),U(A,v)],0,.25)}const y=34.18,g=(S,A)=>[S,Ge(S)+.19,A];d(32.08,y-.08,0,-2.27,.17,r),Gt(f(s),[g(32.08,-2.27),g(32.08,i0(32.08)-1.081),g(y-.08,i0(y-.08)-1.081),g(y-.08,-2.27)],.02);for(const S of[32,y-.08])d(S,S+.08,0,-2.27,.24,r);const m=(S,A)=>[S,Ge(S)+.24,i0(S)-1-A];Gt(f(r),[m(32.08,.081),m(32.08,0),m(y-.08,0),m(y-.08,.081)],.07),d(y,Ke,0,-1.96,.17,r),h(34.18,Ke,-2.32,-1.91,2.27);const k=Ke-32.94;f(r).obox(32.94+k/2,.85,.985,-.1724,k*1.024,1,0,2.78),i(o,29.5,Ke,1,1.5,0,!0),h(24.24,25.01,1.04,1.23,2.08),h(26.02,28.65,1.04,1.23,2.08),h(24.24,24.44,1.23,3.43,2.08),h(24.24,28.65,3.14,3.43,5.68),c(n.timberDark,25.01,26.02,1.14,1.24,.5,2.68),So(f(n.painted),Array.from({length:31},(S,A)=>{const z=24.82+A*.047,v=2.91-.31*(z-25.5)**2;return[[z,2.66,.98],[z,v,.98],[z,v,1.32],[z,2.66,1.32]]}));for(const S of[24.9,26.02])c(r,S,S+.11,.986,1.31,.32,2.69);for(const[S,A]of[[24.24,24.9],[26.13,28.42]])c(r,S,A,1.006,1.262,2.61,2.716);c(r,24.207,24.47,1.262,3.19,2.61,2.716),h(29.84,32.04,.99,3.43,5.68),c(r,28.65,29.84,1.04,3.42,3.01,6.26),c(n.timberDark,28.65,29.84,1.92,3.42,.45,3.01),c(n.painted,28.65,29.84,.93,1.96,.45,.71),c(n.painted,28.65,29.84,1.22,1.96,.71,.87),c(r,28.42,28.65,1.04,3.43,.42,6.26),c(n.timberDark,32.04,32.94,.61,3.42,.45,2.7),c(r,32.04,32.94,.46,3.42,2.7,6.26),c(n.terracotta,32.04,32.94,.43,.66,.4,.57),c(r,31.91,32.04,.46,1.02,.31,6.26),c(r,32.94,33.05,.44,1.03,.31,6.26),p(28.65,29.84,.918,1.23,.71,.725),p(28.65,29.84,1.216,1.96,.87,.885),$a(n,f,c),Za(f,n,t);for(const[S,A]of a){const z=new Le(A.build(),S);z.name=S===o?"W2-clay":S===r?"W2-lime":S===s?"W2-earth":"W2-"+(Object.keys(n).find(v=>n[v]===S)??(S.name||"leaves")),z.castShadow=z.receiveShadow=!0,e.add(z)}return e}const Yt=fo.regions.filter(n=>n.kind==="lawn").map(n=>n.ring),ts="elena-south-lawn-west-wall",X0=(n,t)=>$e(n,[t[0]-n[0],t[1]-n[1]]),Wt=(n,t)=>Math.hypot(t[0]-n[0],t[1]-n[1]);function W0(n){return(t,e,o,r,s,a,f)=>{const[c,i]=ce(n,(e+o)/2,(r+s)/2);t.obox(c,i,n.ax,n.az,Math.abs(o-e),Math.abs(s-r),a,f)}}function so(n,t,e,o){for(let r=1;r<t.length;r++){const s=t[r-1],a=t[r];W0(X0(s,a))(n,-.012,Wt(s,a)+.012,-e/2,e/2,0,o)}}function c1(n,t,e,o,r=!1,s=!1){const a=e/2,f=Math.min(.026,a*.68),c=t.map(([h,p])=>new Je(h,p)),i=[],l=(h,p,d=0)=>{const y=[],g=(m,k,S,A)=>y.push(n.vertex([h.x-p.y*m,k>0?k+d:0,h.y+p.x*m],[-p.y*S,A,p.x*S],m,k));g(-a,0,-1,0);for(const m of[-1,1])for(let k=0;k<=5;k++){const S=(m<0?k:5-k)*Math.PI/10;g(m*(a-f+f*Math.cos(S)),o-f+f*Math.sin(S),m*Math.cos(S),Math.sin(S))}g(a,0,1,0),i.push(y)},u=c.length;c.forEach((h,p)=>{const d=h.clone().sub(c[(p+u-1)%u]).normalize(),y=c[(p+1)%u].clone().sub(h).normalize();if(!r&&(p===0||p===u-1)){if(l(h,p===0?y:d,s&&p===0?ke:0),s&&p===0){const A=_e(Xe,h.x,h.y)[0],z=y.x*Xe.ax+y.y*Xe.az;l(h.clone().addScaledVector(y,(a0-A)/z),y,ke)}return}const g=Math.atan2(d.cross(y),d.dot(y)),m=a+.022,k=h.clone().addScaledVector(d,-m*Math.tan(Math.abs(g)/2)),S=k.clone().addScaledVector(new Je(-d.y,d.x),Math.sign(g)*m);for(let A=0;A<=10;A++){const z=g*A/10,v=k.clone().rotateAround(S,z),T=s&&p===1?ke*_e(Xe,v.x,v.y)[0]/a0:0;l(v,new Je(Math.cos(d.angle()+z),Math.sin(d.angle()+z)),T)}}),r&&i.push(i[0]);for(let h=1;h<i.length;h++){const p=i[h-1],d=i[h];for(let y=1;y<p.length;y++)n.tri(p[y-1],p[y],d[y]),n.tri(p[y-1],d[y],d[y-1])}if(!r)for(const h of[i[0].slice().reverse(),i[i.length-1]]){const p=h.map(g=>n.pos.slice(g*3,g*3+3)),d=new ee().subVectors(new ee(...p[1]),new ee(...p[0])).cross(new ee().subVectors(new ee(...p[p.length-1]),new ee(...p[0]))).normalize(),y=p.map(g=>n.vertex(g,[d.x,d.y,d.z],0,g[1]));for(let g=2;g<y.length;g++)n.tri(y[0],y[g-1],y[g])}}function os(n,t,e,o,r){const s=new Re;for(const P of Yt)s.horizontal(P,.098);const a=new Le(s.build(),t.lawn);a.name="elena-junction-lawns",a.receiveShadow=!0,e.add(a);for(const P of fo.borders){const L=P.id==="cervantes-elena-lawn-1-curb",K=L?[Yt[0][3],...P.points]:P.points;c1(n.painted,K,P.width,P.height,!1,L)}const f=fo.regions.find(P=>P.id==="cervantes-lawn-door-path");n.terra.horizontal(f.ring,.006);for(const P of kt.planters)c1(n.painted,P.ring,P.wall,P.height,!0);const c=(P,L,K,oe,H)=>{const he=W0(P),se=L-K/2,w=L+K/2,x=Math.sign(H);for(let I=0;I<10;I++){const q=se+K*I/10;he(n.timberDark,q,q+K/10-.004,H,H+x*.033,.07,oe)}for(const I of[se-.09,w])he(n.painted,I,I+.09,H,H+x*.085,0,oe+.12);he(n.painted,se-.1,w+.1,H,H+x*.12,oe,oe+.12),he(n.terra,se-.04,w+.04,H,H+x*.2,0,.1),he(n.ironB,w-.17,w-.08,H+x*.03,H+x*.094,1,1.046)};for(const P of ho.walls.filter(L=>L.id.startsWith("elena-south-")))for(let L=1;L<P.points.length;L++){const K=P.points[L-1],oe=P.points[L],H=X0(K,oe),he=Wt(K,oe),se=P.thickness/2,w=W0(H);w(n.painted,0,he,-se,se,0,P.height),w(n.painted,-.025,he+.025,-se-.03,se+.03,P.height,P.height+.065);for(const x of P.doors){const[I]=_e(H,x.at[0],x.at[1]);I>0&&I<he&&c(H,I,x.width,x.height,-se)}for(const x of j0.climbers.filter(I=>I.wall===P.id&&I.segment===L-1)){const I=x.side==="west"?1:-1;r.push({p:ce(H,x.from,I*se),q:ce(H,x.to,I*se),n:[I*H.cx,I*H.cz],top:x.height+.24,base:x.height*.46})}if(P.id===ts&&L===1){const x=j0.sign;x.plaques.forEach((I,q)=>{const[j,B]=ce(H,x.from+x.plaqueWidth/2+q*(x.plaqueWidth+x.gap),-se);o.push({x:j,z:B,y:x.y,nx:-H.cx,nz:-H.cz,text:I,w:x.plaqueWidth})})}}for(const P of j0.facade){const L=W0(X0(P.face[0],P.face[1]));for(const K of P.boxes)L(n.painted,K.along[0],K.along[1],-K.out[1],-K.out[0],K.y[0],K.y[1])}const[i,l]=ce(g0,j0.lamp.s,j0.lamp.o);for(const[P,L,K]of[[.14,0,.24],[.063,.24,2.11],[.22,2.11,2.16],[.28,2.45,2.49],[.2,2.49,2.55],[.08,2.55,2.61]])n.ironB.obox(i,l,g0.ax,g0.az,P,P,L,K);n.lantern.obox(i,l,g0.ax,g0.az,.17,.17,2.16,2.45);for(const P of[-.09,.09])for(const L of[-.09,.09]){const[K,oe]=ce(g0,j0.lamp.s+P,j0.lamp.o+L);n.ironB.obox(K,oe,g0.ax,g0.az,.015,.015,2.16,2.46)}const{wall:u,pergola:h,steps:p}=K0,[d,y]=u.points,g=X0(d,y);so(n.painted,u.points,u.thickness,u.height),so(n.painted,u.points,u.thickness+.05,.14),c(g,u.door.along,u.door.width,u.door.height,u.thickness/2);const[m,k]=h.points,S=X0(m,k),A=Wt(m,k),z=W0(S),v=h.depth/2,T=h.width/2;for(const P of[0,A])z(n.ironG,P-T/2,P+T/2,-.05,.05,0,h.height),z(n.ironG,P-T,P+T,-.08,.08,0,.18),z(n.painted,P-T,P+T,-v,v,h.height-.1,h.height+.04);const D=new wt;D.moveTo(-.1,0),D.quadraticCurveTo(A/2,.36,A+.1,0),D.lineTo(A+.1,.13),D.quadraticCurveTo(A/2,.49,-.1,.13),D.closePath();const U=new xt(D,{depth:.094,bevelEnabled:!1,curveSegments:24});U.rotateY(-Math.atan2(S.az,S.ax));for(const P of[-v,0,v-.094]){const L=new Le(U,t.painted),[K,oe]=ce(S,0,P);L.position.set(K,h.height,oe),L.castShadow=L.receiveShadow=!0,e.add(L)}for(let P=0;P<=12;P++){const L=P/12,K=h.height+.105+.18*(1-(2*L-1)**2);z(n.timberDark,L*A-.022,L*A+.022,-v-.06,v+.06,K,K+.05)}const R=pt.planter,W=Mo;so(n.painted,[...W,W[0]],R.wall,R.height),n.coir.horizontal(W,R.height-.025);const Y=W0($t);Y(n.painted,0,p.risers[0],-.41,.41,-.04,.005),p.risers.forEach((P,L)=>{const K=p.risers[L+1]??p.end,oe=.5*(L+1)/p.count;Y(n.painted,P,K,-.41,.41,0,oe),Y(n.terra,P+.065,K,-.39,.39,oe,oe+.004)});const X=W0(L0);Ie.risers.forEach((P,L)=>{const K=.5*(L+1)/Ie.risers.length;X(n.painted,P,Ie.risers[L+1]??Ie.end,Ie.across[0],Ie.across[1],0,K-.005),X(n.painted,P-.015,P+.04,Ie.across[0],Ie.across[1],K-.045,K+.006)});const le=G0.gatewayAlong,de=G0.opening/2,ve=.51+G0.height;for(const P of[-1,1]){X(n.painted,le-.15,le+.15,P*de,P*(de+G0.pierWidth),0,ve);for(let L=0;L<=9;L++){const K=le-.95+L*.09;X(n.ironG,K-.01,K+.01,P*.816,P*.842,.54,ve-.08)}for(const L of[.54,.73,1.52,ve-.3,ve-.1])X(n.ironG,le-.97,le-.12,P*.807,P*.85,L,L+.03)}X(n.painted,le-.15,le+.15,-de-G0.pierWidth,de+G0.pierWidth,ve,ve+G0.headHeight),X(n.painted,le-.2,le+.2,-de-.33,de+.33,ve+G0.headHeight,ve+G0.headHeight+.07);const Pe=pt.gateway,[Ae,ye]=Pe.points,Ne=X0(Ae,ye),E=W0(Ne),$=X0(pt.lane.from,pt.lane.to),fe=-_e($,...Ae)[1]/(Ne.ax*$.cx+Ne.az*$.cz),[ue,b]=Pe.opening.map(P=>fe+P),G=Pe.pier;E(n.painted,0,ue,-.125,.125,0,Pe.height),E(n.painted,b,Wt(Ae,ye),-.125,.125,0,Pe.height);for(const P of[ue-G.width,b])E(n.painted,P,P+G.width,-.37/2,G.depth/2,0,G.height);E(n.painted,ue,b,-.125,.125,Pe.height,G.height),E(n.painted,ue-.46,b+.46,-.23,.23,G.height,G.height+.1);for(let P=0;P<14;P++)E(n.ironB,b-.042,b,.11+P*.106,.126+P*.106,.05,1.95);for(const P of[.05,.88,1.92])E(n.ironB,b-.046,b,.11,1.51,P,P+.04)}const Mo=[...pt.planter.ring,...K0.cap.ring.slice(1,-1).reverse()];class y0{constructor(t,e,o=!0){Z(this,"mats",[]);Z(this,"cols",[]);this.geo=t,this.mat=e,this.cast=o}add(t,e){this.mats.push(t.clone()),this.cols.push(e.clone())}build(t){if(!this.mats.length)return null;const e=new un(this.geo,this.mat,this.mats.length);for(let o=0;o<this.mats.length;o++)e.setMatrixAt(o,this.mats[o]),e.setColorAt(o,this.cols[o]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=t,e.computeBoundingSphere(),e}}function It(n=.42){const t=[[0,0],[n*.45,.25],[n*.5,.5],[n*.32,.78],[0,1],[-n*.32,.78],[-n*.5,.5],[-n*.45,.25]],e=[],o=[],r=[];for(const[f,c]of t)e.push(f,c,-Math.abs(f)*.35),o.push(f/n+.5,c),r.push(0,0,1);const s=[];for(let f=1;f<t.length-1;f++)s.push(0,f,f+1);const a=new C0;return a.setAttribute("position",new Ve(e,3)),a.setAttribute("normal",new Ve(r,3)),a.setAttribute("uv",new Ve(o,2)),a.setIndex(s),a.computeVertexNormals(),a}function ro(n=.16,t=.5){const e=[[0,0],[n*.5,.12],[n*.48,.45],[n*.28,.78],[0,1],[-n*.28,.78],[-n*.48,.45],[-n*.5,.12]],o=[],r=[];for(const[f,c]of e)o.push(f,c,-Math.abs(f)*t-c*c*.12),r.push(f/n+.5,c);const s=[];for(let f=1;f<e.length-1;f++)s.push(0,f,f+1);const a=new C0;return a.setAttribute("position",new Ve(o,3)),a.setAttribute("uv",new Ve(r,2)),a.setIndex(s),a.computeVertexNormals(),a}function io(n=3){const t=[],e=[],o=[];for(let s=0;s<n;s++){const a=s/n*Math.PI*2,f=t.length/3,c=[[0,0,0]];for(let i=0;i<=6;i++){const l=(i/6-.5)*1.6,u=1-Math.abs(l)*.3,h=a+l*.55;c.push([Math.cos(h)*u,Math.sin(h)*u,.25+Math.abs(l)*.1])}for(const i of c)t.push(i[0],i[2],i[1]),e.push(.5+i[0]*.5,.5+i[1]*.5);for(let i=1;i<c.length-1;i++)o.push(f,f+i,f+i+1)}const r=new C0;return r.setAttribute("position",new Ve(t,3)),r.setAttribute("uv",new Ve(e,2)),r.setIndex(o),r.computeVertexNormals(),r}function ns(n=22,t=.75){const e=[],o=[],r=[],a=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),o.push(.45,0,.55,0,.55,.3,.45,.3),r.push(a,a+1,a+2,a,a+2,a+3);for(let c=0;c<n;c++){const i=(c/(n-1)-.5)*Math.PI*1.25,l=Math.sin(i),u=Math.cos(i),h=.028,p=e.length/3,d=g=>-g*g*.18*(.6+Math.abs(i)),y=4;for(let g=0;g<=y;g++){const m=g/y,k=m*t,S=h*(1-m*.6),A=l*k,z=.55+u*k,v=d(m)+Math.abs(l)*.05*m;e.push(A-u*S,z+l*S,v,A+u*S,z-l*S,v-.01),o.push(0,m,1,m)}for(let g=0;g<y;g++){const m=p+g*2;r.push(m,m+1,m+3,m,m+3,m+2)}}const f=new C0;return f.setAttribute("position",new Ve(e,3)),f.setAttribute("uv",new Ve(o,2)),f.setIndex(r),f.computeVertexNormals(),f}function as(n=2.6,t=34){const e=[],o=[],r=[],s=i=>new ee(0,n*(.42*Math.sin(i*Math.PI*.62)-.3*i*i),-i*n),a=i=>s(Math.min(1,i+.01)).sub(s(Math.max(0,i-.01))).normalize();{const l=e.length/3;for(let u=0;u<=14;u++){const h=u/14,p=s(h),d=.035*(1-h*.8);e.push(p.x-d,p.y+.01,p.z,p.x+d,p.y+.01,p.z),o.push(.45,h,.55,h)}for(let u=0;u<14;u++){const h=l+u*2;r.push(h,h+1,h+3,h,h+3,h+2)}}const f=new ee(0,1,0);for(let i=0;i<t;i++){const l=.1+i/t*.88,u=s(l),h=a(l);for(const p of[-1,1]){const d=(.7*Math.sin(Math.min(1,l*1.05+.08)*Math.PI)+.14)*(.9+.2*((i*7+(p>0?3:0))%5)/5),y=new ee(p*.78,.3-l*.35,0).addScaledVector(h,.5).normalize(),g=e.length/3,m=3;for(let k=0;k<=m;k++){const S=k/m,A=u.clone().addScaledVector(y,d*S).addScaledVector(f,-.22*d*S*S),z=.042*(1-S*.75);e.push(A.x-h.x*z,A.y-h.y*z,A.z-h.z*z,A.x+h.x*z,A.y+h.y*z+.004,A.z+h.z*z),o.push(0,S,1,S)}for(let k=0;k<m;k++){const S=g+k*2;r.push(S,S+1,S+3,S,S+3,S+2)}}}const c=new C0;return c.setAttribute("position",new Ve(e,3)),c.setAttribute("uv",new Ve(o,2)),c.setIndex(r),c.computeVertexNormals(),c}const l1=new T0,u1=new P1,f1=new fn,h1=new ee,d1=new ee;function je(n,t,e,o,r,s,a,f,c){f1.set(r,s,a,"YXZ"),u1.setFromEuler(f1),h1.set(t,e,o),d1.set(f,f,f),l1.compose(h1,u1,d1),n.add(l1,c)}function r0(n,t=0){return t===1?new me(C(n,.04,.075),C(n,.12,.2),C(n,.03,.055)):t===2?new me(C(n,.09,.15),C(n,.18,.27),C(n,.045,.08)):new me(C(n,.05,.11),C(n,.15,.27),C(n,.03,.065))}function _t(n){return new me(C(n,.55,.78),C(n,.015,.05),C(n,.2,.36))}function ss(n,t,e,o,r=[]){const s=new B0;s.name="foliage";const a=e0(20261212),f=new y0(It(),n.leaves),c=new y0(It(.55),n.leaves),i=new y0(It(.7),n.leaves),l=new y0(io(3),n.bracts),u=new y0(io(5),n.bracts,!1),h=new y0(ns(),n.fronds),p=new y0(as(),n.fronds),d=new y0(ro(.16),n.fronds),y=new y0(ro(.05,.2),n.leaves,!1),g=[],m=[],k=new y0(io(3),n.bracts,!1),S=new y0(It(.5),n.bark,!1),A=new y0(ro(.035,.15),n.leaves,!0),z=e0(4242),v=new Re,T=[],D=[],U=[],R=[],W=[],Y=Math.max(.3,e),X=(w,x,I,q,j,B,F,O,ne=T)=>{const J=Math.hypot(q-w,j-x,B-I),N=new z0(O,F,J,7,1,!0);N.translate(0,J/2,0);const V=new ee(q-w,j-x,B-I).normalize();N.applyQuaternion(new P1().setFromUnitVectors(new ee(0,1,0),V)),N.translate(w,x,I),ne.push(N)},le=(w,x,I,q,j)=>{const B=new S1(q,q>.3?2:1),F=B.getAttribute("position");for(let O=0;O<F.count;O++){const ne=new ee().fromBufferAttribute(F,O),J=1+.055*Math.sin(18*ne.x+13*ne.y+22*ne.z+w);F.setXYZ(O,ne.x*J,ne.y*J*j,ne.z*J)}B.translate(w,x,I),g.push(B)},de=(w,x,I,q,j,B,F=f,O=.09,ne,J=a)=>{le(w,x,I,q*.94,.85);const N=Math.round(j*Y);for(let V=0;V<N;V++){const te=J()*2-1,ae=J()*Math.PI*2,M=q*(.79+.14*Math.cbrt(J())),_=Math.sqrt(1-te*te)*Math.cos(ae),Q=Math.sqrt(1-te*te)*Math.sin(ae),ie=w+_*M,re=x+te*M*.85,pe=I+Q*M;if(!(re<.02))if(ne&&J()<ne.frac)je(ne.sc,ie,re,pe,J()*6,J()*6,J()*6,ne.size*C(J,.7,1.3),ne.col());else{const ze=Math.atan2(_,Q);je(F,ie,re,pe,Math.acos(Math.max(-1,Math.min(1,te)))+C(J,-.5,.5),ze+C(J,-.6,.6),C(J,-.6,.6),O*C(J,.75,1.25),r0(J,B))}}};for(const w of r)de(w.x,w.y,w.z,w.r,Math.round(w.n*1.6),1,f,.092,w.flower==="red"?{col:()=>new me(.72,C(a,.01,.05),.03),frac:.14,sc:u,size:.032}:void 0);const ve=e0(2202),[Pe,Ae]=ce(De,9.66,-.94);X(Pe,Se,Ae,Pe,2.43,Ae,.055,.034);for(let w=0;w<58;w++){const x=C(ve,.18,1.95);je(d,Pe,2.43,Ae,-x,w*2.4,0,C(ve,.48,.83),r0(ve,2))}for(let w=0;w<16;w++){const[x,I]=ce(De,C(ve,10,12.8),C(ve,-1,1));de(x,C(ve,3.12,3.54),I,C(ve,.36,.67),280,2,f,.12,void 0,ve)}const ye=e0(3164);for(let w=0;w<7;w++){const x=1.45+w*.64,I=-145.1-.5036*x-1.32,q=52.7-.864*x+.77,j=C(ye,.39,.7);X(I,0,q,I,j,q,.095,.073);for(let B=0;B<19;B++)je(h,I,j,q,-C(ye,.2,1.32),2.4*B+w,0,C(ye,.51,.86),r0(ye,2))}for(const w of[-1,1])for(const x of[1.3,2.2,4.7,5.6,6.5,7.4]){const[I,q]=ce(He,x,w*.97);for(const j of[-.23,0,.23])for(let B=0;B<32;B++)je(d,I+j*He.ax,.313,q+j*He.az,-C(ye,.18,1.35),2.4*B,0,C(ye,.25,.49),r0(ye,2).multiplyScalar(B%4?1:2.4))}const Ne=Ho.trees[0],[E,$]=Ne.point;X(E,0,$,E,1.55,$,.068,.044),de(E,1.65,$,.65,820,1,f,.08),R.push({x:E,z:$,r:.14});const fe=()=>mo([...[f,c,i,l,u,h,p,d,y,k,S,A].flatMap(w=>[w.mats,w.cols]),R,W,g,m,T,D,U,v.idx]),ue=t.beds;for(let w=0;w<ue.length;w++){const x=ue[w];if(x.width<.3)continue;const[I,q]=_e(g0,x.x,x.z),j=I>.7&&I<2.2&&q<0&&q>-1.55,B=x.lane==="cervantes"&&(j||vo(x.x,x.z))?fe():void 0,F=ue[w-1];F&&F.lane===x.lane&&Math.hypot(F.x-x.x,F.z-x.z)<.9;const O=Math.floor(x.s/6.5)+(x.nx>0?100:0),ne=e0(O*7919+x.lane.length*31)(),J=x.width;{const N=Math.min(.42,J*.55),V=[new me(.85,.8,.72),new me(.75,.22,.42),new me(.45,.3,.75),new me(.9,.55,.08)][Math.floor(e0(O*31+7)()*4)];J>.8&&w%3===1&&de(x.x,.45,x.z,Math.min(.5,J*.4),180,0,f,.08),de(x.x,.18,x.z,N,150,0,f,.07,{col:()=>V.clone().multiplyScalar(C(a,.8,1.1)),frac:.16,sc:u,size:.026})}{const N=x.lane==="garden"?Se:0,V=-x.nz,te=x.nx;if(w%2===0&&J>.35){const M=new uo(1,12,6,0,Math.PI*2,0,Math.PI/2);M.scale(Math.min(.6,J*.6),.2+.06*z(),.45),M.rotateY(Math.atan2(x.nx,x.nz)),M.translate(x.x,N+.08,x.z),m.push(M);const _=e0(w*977+O)();if(_<.5){const Q=Math.min(.62,J*.5)*C(z,.85,1.15);de(x.x,N+.14+Q*.75,x.z,Q,560,0,f,.095,z()<.35?{col:()=>new me(.9,.86,.8),frac:.06,sc:u,size:.02}:void 0,z)}else if(_<.72){const Q=_>.56,ie=Math.round(120*Y);for(let re=0;re<ie;re++){const pe=z()*Math.PI*2,ze=Math.sqrt(z())*Math.min(.32,J*.4),we=x.x+Math.cos(pe)*ze,Ce=x.z+Math.sin(pe)*ze,Ze=C(z,.5,.9)*(1-ze*.8),Ye=new me(C(z,.12,.2),C(z,.2,.28),C(z,.12,.18));je(A,we,N+.1,Ce,C(z,-.35,.35)+(ze>.2?.2:0),z()*6.3,C(z,-.3,.3),Ze,Ye),Q&&z()<.45&&je(u,we+C(z,-.03,.03),N+.1+Ze*.95,Ce+C(z,-.03,.03),z()*6,z()*6,z()*6,.022,new me(C(z,.32,.42),C(z,.2,.26),C(z,.62,.78)))}}else{for(let ie=0;ie<16;ie++){const re=ie/16*Math.PI*2+z()*.3,pe=ie<5?C(z,.15,.4):C(z,.6,1.15),ze=new me(C(z,.17,.22),C(z,.26,.32),C(z,.22,.27));je(d,x.x,N+.16,x.z,-pe,re,0,C(z,.75,1),ze)}R.push({x:x.x,z:x.z,r:.3})}}const ae=Math.round(C(z,2,6)*Y);for(let M=0;M<ae;M++){const _=J/2+.16+Math.pow(z(),2)*.4,Q=C(z,-.35,.35),ie=x.x-x.nx*_+V*Q,re=x.z-x.nz*_+te*Q;z()<.7?je(k,ie,N+.004,re,-Math.PI/2+C(z,-.2,.2),z()*6.3,0,C(z,.025,.04),_t(z)):je(S,ie,N+.006,re,-Math.PI/2+C(z,-.25,.25),z()*6.3,0,C(z,.05,.08),new me(C(z,.45,.6),C(z,.3,.4),C(z,.12,.18)))}}if(ne<.2){const N=.75+.35*e0(O*13)(),V=new bt(.62,N,Math.min(J,.95)*.9);V.lookAt(new ee(x.nx,0,x.nz)),V.translate(x.x,N/2,x.z),g.push(V);const te=340;for(let ae=0;ae<te*Y;ae++){const M=a(),_=C(a,-.3,.3),Q=Math.min(J,.95)*.45,ie=M<.35?C(a,-Q,Q):(M<.7?-1:1)*(Q-.002),re=x.x-x.nz*_+x.nx*ie,pe=x.z+x.nx*_+x.nz*ie,ze=M<.35?N-.002:C(a,.05,N);je(c,re,ze,pe,C(a,-1.5,1.5),a()*6.3,C(a,-1,1),.065*C(a,.8,1.2),r0(a,1))}}else if(ne<.62){if(w%2===0){const N=Math.min(.55,J*.55),V=ne<.52;de(x.x,N*.95,x.z,N,160,0,f,.07,V?{col:()=>new me(C(a,.3,.4),C(a,.45,.55),C(a,.75,.9)),frac:.22,sc:u,size:.018}:{col:()=>new me(.75,C(a,.02,.06),.04),frac:.08,sc:u,size:.025})}}else if(ne<.8){if(w%2===0){const N=Math.round(16*Y);for(let V=0;V<N;V++){const te=a()*Math.PI*2,ae=C(a,.3,1.1);je(i,x.x+C(a,-.2,.2),C(a,.05,.3),x.z+C(a,-.2,.2),-ae,te,0,C(a,.22,.38),r0(a,0))}}}else if(ne<.88&&w%6===0&&J>.6){for(let N=0;N<3;N++){const V=N/3*Math.PI*2+a(),te=C(a,.38,.5);de(x.x+Math.cos(V)*.22,te*.95+C(a,0,.25),x.z+Math.sin(V)*.22,te,200,0,f,.075,{col:()=>new me(.9,.86,.78),frac:.05,sc:u,size:.02})}R.push({x:x.x,z:x.z,r:.35})}else de(x.x,.18,x.z,.3,90,0,f,.07);B==null||B()}{((q,j,B,F,O)=>{for(let ne=0;ne<O*Y;ne++){const J=z()*j,V=(z()<.5?-1:1)*(B-.03-Math.pow(z(),3)*.4),te=q.ox+q.ax*J+q.cx*V,ae=q.oz+q.az*J+q.cz*V;z()<.62?je(k,te,F+.006,ae,-Math.PI/2+C(z,-.45,.45),z()*6.3,C(z,-.3,.3),C(z,.04,.065),_t(z).multiplyScalar(C(z,.85,1.25))):je(S,te,F+.012,ae,-Math.PI/2+C(z,-.6,.6),z()*6.3,C(z,-.6,.6),C(z,.07,.11),new me(C(z,.42,.58),C(z,.28,.38),C(z,.1,.16)))}})(Oe,n0,Ee,ke,64);const x=e0(60613);((q,j,B,F,O,ne)=>{for(let J=0;J<ne;J++){const N=C(x,j,B),te=(J%2===0?-1:1)*(F-C(x,.28,.8)),ae=Math.round(C(x,7,15));for(let M=0;M<ae;M++){const _=Math.pow(x(),.7)*C(x,.16,.32),Q=x()*Math.PI*2,ie=N+Math.cos(Q)*_*1.6,re=Math.max(-F+.22,Math.min(F-.22,te+Math.sin(Q)*_)),pe=q.ox+q.ax*ie+q.cx*re,ze=q.oz+q.az*ie+q.cz*re;if(x()<.72)je(k,pe,O+.006+M*4e-4,ze,-Math.PI/2+C(x,-.3,.3),x()*6.3,C(x,-.25,.25),C(x,.075,.11),_t(x).multiplyScalar(C(x,1,1.3)));else{const Ce=x()<.5?new me(C(x,.5,.62),C(x,.33,.42),C(x,.1,.15)):new me(C(x,.32,.42),C(x,.2,.26),C(x,.08,.12));je(S,pe,O+.02,ze,-Math.PI/2+C(x,-.7,.7),x()*6.3,C(x,-.9,.9),C(x,.11,.16),Ce)}}}})(Oe,1,n0-.3,Ee,ke,3)}for(const w of t.climbers){const x=w.q[0]-w.p[0],I=w.q[1]-w.p[1],q=Math.hypot(x,I);if(q<1)continue;const j=x/q,B=I/q,[F,O]=J0(...w.p),ne=F>8&&F<26.1&&Math.abs(O)<2.3?fe():void 0,J=Math.max(1,Math.floor(q/3.2));for(let N=0;N<J;N++){if(a()>.8&&w.base===void 0)continue;const V=(N+.5)*(q/J)+(w.base===void 0?C(a,-.6,.6):0),te=w.base===void 0?C(a,1.4,2.6):q,ae=w.p[0]+j*(w.stemAt??V)+w.n[0]*.12,M=w.p[1]+B*(w.stemAt??V)+w.n[1]*.12;if(o(ae,M,.05))continue;const _=0;X(ae-w.n[0]*.06,_,M-w.n[1]*.06,ae-w.n[0]*.04,w.top*.7,M-w.n[1]*.04,.045,.028);for(let ie=0;ie<2;ie++){const re=C(a,-.5,.5);a(),X(ae-w.n[0]*.04,w.top*.45,M-w.n[1]*.04,ae+j*re-w.n[0]*.03,w.top-C(a,.3,.6),M+B*re-w.n[1]*.03,.018,.01)}const Q=Math.round(te*62*Y);for(let ie=0;ie<Q;ie++){const re=C(a,-.5,.5)*te,pe=Math.pow(a(),.7),ze=w.top+.2-pe*(w.base===void 0?Math.min(2.4,w.top*.85):w.top-w.base)*(.55+.45*Math.cos(re*1.4));if(ze<.25)continue;const we=.08+C(a,0,.3)*(1-pe*.6)+(ze>w.top-.25?C(a,-.35,.05):0),Ce=C(a,.14,.26),Ze=a(),Ye=Math.round(C(a,14,26)),q0=_t(a);Ze<.25&&q0.setRGB(C(a,.42,.55),C(a,.01,.03),C(a,.08,.14));for(let s0=0;s0<Ye+14;s0++){const N0=C(a,-1,1)*Ce,ut=C(a,-1,.6)*Ce,ft=C(a,-.4,1)*Ce,Qt=w.p[0]+j*(V+re+N0)+w.n[0]*(we+ft),Pt=ze+ut,Jt=w.p[1]+B*(V+re+N0)+w.n[1]*(we+ft);if(!(Pt<.15)&&!(o(Qt,Jt,-.05)&&Pt<2))if(s0<Ye){const O1=q0.clone().multiplyScalar(C(a,.8,1.15));je(l,Qt,Pt,Jt,a()*6,a()*6,a()*6,C(a,.045,.07),O1)}else je(f,Qt,Pt,Jt,a()*6,a()*6,a()*6,C(a,.08,.12),r0(a,1))}}for(const ie of[1.2,2,2.8]){if(w.base!==void 0||ie>w.top-.15||ie<_+.3)continue;const re=w.p[0]+j*V+w.n[0]*.035,pe=w.p[1]+B*V+w.n[1]*.035;v.obox(re,pe,j,B,te+.4,.008,ie-.004,ie+.004)}W.push({x:ae,z:M,kind:"cicada"})}ne==null||ne()}const b=(w,x,I,q,j)=>{if(o(w,x,.3))return;const B=e0(Math.round(w*1009+x*1709)),F=e0(Math.round(x*1777+w*379)),O=new ee(w+C(B,-.14,.14),I*.49,x+C(B,-.14,.14));X(w,0,x,O.x,O.y,O.z,.16,.11);const ne=j?6:5;for(let J=0;J<=ne;J++){const N=J*2*Math.PI/ne+C(B,-.25,.25),V=J===ne?0:q*C(B,.36,.52),te=new ee(w+Math.cos(N)*V,I*(J===ne?.87:C(B,.65,.78)),x+Math.sin(N)*V);X(O.x,O.y,O.z,te.x,te.y,te.z,.084,.043);for(let ae=0;ae<6;ae++){const M=N+ae*2.4,_=q*C(B,.11,.27),Q=te.clone().add(new ee(_*Math.cos(M),q*C(B,-.025,.21),_*Math.sin(M)));X(te.x,te.y,te.z,Q.x,Q.y,Q.z,.034,.012);const ie=q*C(B,.14,.21);le(Q.x,Q.y,Q.z,ie*.82,.84);for(let re=0;re<18;re++){const pe=re*2.4+M,ze=(re+.5)/9-1,we=Math.sqrt(1-ze*ze),Ce=new ee(Math.cos(pe)*we,ze*.84,Math.sin(pe)*we).multiplyScalar(ie),Ze=Q.clone().addScaledVector(Ce,.53),Ye=Q.clone().add(Ce);X(Ze.x,Ze.y,Ze.z,Ye.x,Ye.y,Ye.z,.011,.004);for(let q0=0;q0<Math.ceil(6+6*Y);q0++){const s0=Ye.clone().lerp(Ze,F()*.42);je(f,s0.x,s0.y,s0.z,C(F,.55,2.25),Math.PI/2-pe+C(F,-1.35,1.35),C(F,-.75,.75),C(F,.1,.18),r0(F,ae%3===0?2:0))}}}}R.push({x:w,z:x,r:.3}),W.push({x:w,z:x,kind:"cicada"})},G=(w,x,I)=>{const q=w+C(a,-.4,.4),j=x+C(a,-.4,.4);X(w,0,x,q,I,j,.26,.2,D),X(q,I-.6,j,q,I+.15,j,.3,.34,D);const B=26;for(let F=0;F<B;F++){const O=F%3===0,ne=O?C(a,.35,.75):C(a,-.45,.1),J=F*2.399+a()*.25;je(p,q,I+(O?.12:0),j,ne,J,C(a,-.15,.15),(O?.75:1)*C(a,.9,1.15),r0(a,2))}R.push({x:w,z:x,r:.35})},P=(w,x,I)=>{X(w,0,x,w,I*.3,x,.12,.1);const q=new z0(.06,.5,I-.7,10,6),j=q.getAttribute("position");for(let F=0;F<j.count;F++){const O=j.getY(F)/(I-.7)+.5,ne=Math.sin(Math.min(1,(1-O)*1.25)*Math.PI*.5)*.5+.04,J=Math.atan2(j.getZ(F),j.getX(F)),N=ne*(.9+.15*Math.sin(J*5+O*9));j.setXYZ(F,Math.cos(J)*N,j.getY(F),Math.sin(J)*N)}q.computeVertexNormals(),q.translate(w,.7+(I-.7)/2,x),g.push(q);const B=Math.round(1700*Y);for(let F=0;F<B;F++){const O=a(),ne=.6+O*(I-.6),J=.55*Math.sin(Math.min(1,(1-O)*1.25)*Math.PI*.5)*(.85+.25*a())+.05,N=a()*Math.PI*2;je(c,w+Math.cos(N)*J,ne,x+Math.sin(N)*J,C(a,-1.2,0),N+Math.PI/2,C(a,-.5,.5),C(a,.13,.18),r0(a,1))}};b(-149.3,37,4.6,2.6,!0),b(-147.2,42.8,4.2,2.4,!0),b(-168.46,11.7,6,3.4,!1),b(-163,15.9,5.2,3,!1),b(-175.35,7,4.4,3,!0),b(-157.2,61.8,4,2.2,!0),b(-139,47,5,3,!1),b(-166.5,79.7,4.2,2.4,!0);const L=fe();G(-188.4,75.6,9),L();for(const[w,x,I]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])G(w,x,I);for(const[w,x,I]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])P(w,x,I);const K=(w,x,I)=>{for(let j=0;j<34;j++){const B=j/34,F=.15+B*1.15,O=new me(C(a,.1,.14),C(a,.2,.25),C(a,.15,.19));je(d,w,.04,x,-F,j*2.399+a()*.2,0,I*(1.05-B*.45)*C(a,.9,1.1),O)}R.push({x:w,z:x,r:.35*I+.2})},oe=(w,x,I=1)=>{for(let q=0;q<12;q++){const j=a()*6.3,B=C(a,.1,.6);X(w,0,x,w+Math.sin(j)*Math.sin(B)*.5*I,Math.cos(B)*.5*I,x+Math.cos(j)*Math.sin(B)*.5*I,.012*I,.01*I),je(d,w+Math.sin(j)*Math.sin(B)*.5*I,Math.cos(B)*.5*I,x+Math.cos(j)*Math.sin(B)*.5*I,-B-.2,j,C(a,-.3,.3),C(a,.5,.75)*I,r0(a,0))}for(let q=0;q<4;q++)je(u,w+C(a,-.25,.25),C(a,.85,1.1)*I,x+C(a,-.25,.25),0,a()*6,1.4,.06,new me(.8,.28,.03));R.push({x:w,z:x,r:.4})};G(-169.9,11.6,5.4),G(-169.7,28.4,4.3),oe(-178.87,26.5,2.4),oe(-178.15,26.19,2.1),oe(-172.2,28.4),K(-178,28.1,.75),K(-183.1,12.5,.9),K(-169.4,12.2,.7);const H=(w,x,I,q,j,B)=>{const F=Math.hypot(I-w,q-x),O=(I-w)/F,ne=(q-x)/F,J=new bt(F,j-.08,B-.1);J.rotateY(-Math.atan2(ne,O)),J.translate((w+I)/2,(j-.08)/2,(x+q)/2),g.push(J);const N=Math.round(F*B*260*Y);for(let V=0;V<N;V++){const te=C(a,0,F),ae=a();let M=C(a,-.5,.5)*B,_=C(a,.05,j);ae<.4?_=j+C(a,-.04,.02):M=(ae<.7?-.5:.5)*B+C(a,-.03,.03),je(c,w+O*te-ne*M,_,x+ne*te+O*M,C(a,-1.5,1.5),a()*6.3,C(a,-1,1),.07*C(a,.8,1.2),r0(a,1))}for(let V=.3;V<F;V+=.6)R.push({x:w+O*V,z:x+ne*V,r:B*.5+.05})};for(const[w,x,I]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){H(...ce(Xe,w,1.23),...ce(Xe,x,1.23),I,.59);for(let q=w+.28;q<x;q+=.47){const[j,B]=ce(Xe,q,1.11);de(j,I-.1,B,.24,95,0,f,.072,{col:()=>new me(.36,.45,.84),frac:.24,sc:u,size:.043})}}for(const w of[-1,1]){const x=ce(He,-.3,w*1.6),I=ce(He,-3.7,w*1.6);H(...x,...I,w>0?1.1:.74,.68)}H(be.x0+.6,be.z1-.55,be.x1-2.2,be.z1-.55,.85,.7),H(be.x0+.5,be.z0+.8,be.x0+.5,be.z1-2.6,.95,.7),H(be.x0+1.2,be.z0+.5,be.x1-3,be.z0+.5,.8,.6);{const w=Math.round(9e3*Y);for(let x=0;x<w;x++){const I=C(a,be.x0+.9,be.x1-.3),q=C(a,be.z0+.9,be.z1-1);if(go(I,q))continue;const j=new me(C(a,.05,.1),C(a,.12,.2),C(a,.025,.045));je(y,I,0,q,C(a,-.35,.35),a()*6.3,C(a,-.3,.3),C(a,.06,.11),j)}}for(const w of Ho.trees.slice(1)){const[x,I]=w.point;X(x,0,I,x,w.trunk+.54,I,.065,.04),de(x,w.trunk+w.crownHeight/2,I,w.crown/2,960,1,f,.076),R.push({x,z:I,r:.15})}for(const w of j0.cypresses)P(w.at[0],w.at[1],w.height);for(const w of kt.planters){const x=(w.o[0]+w.o[1])/2;H(...ce(g0,w.s[0],x),...ce(g0,w.s[1],x),w.planting.height,.34);for(let I=w.s[0]+.2;I<w.s[1];I+=.37){const[q,j]=ce(g0,I,x);de(q,C(ye,1.14,1.38),j,.245,126,0,f,.068,{col:()=>new me(.85,.15,.025),frac:.12,sc:u,size:.044})}}for(const w of Yt){const[x,I,q,j]=w;for(let B=0;B<3800*Y;B++){const F=a(),O=a(),ne=J=>(1-O)*(x[J]+(I[J]-x[J])*F)+O*(j[J]+(q[J]-j[J])*F);je(y,ne(0),.098,ne(1),C(a,-.38,.38),a()*6.28,0,C(a,.035,.076),r0(a,2))}}for(const w of[-1,1]){const[x,I]=ce(We,-1.55,w*1.34);for(let B=0;B<24;B++)je(i,x,ke+.08,I,-C(ye,.14,.83),B*2.4,0,C(ye,.65,1.42),r0(ye,0));const[q,j]=ce(We,f0-1.65,w*.83);v.obox(q,j,1,0,.013,.013,2.82,3.46),de(q,2.78,j,.36,325,1,f,.075);for(let B=0;B<6;B++){const F=B*2.39;for(let O=0;O<11;O++)je(f,q+Math.cos(F)*.22,2.73-O*.05,j+Math.sin(F)*.22,2.1,F+O,0,.135,r0(ye,0))}}G(-122.57,81.95,7.1),b(-138.07,82.45,4.3,2.2,!0),b(-142.07,86.45,5.7,3.4,!1),b(-139.07,98.45,5.5,2.6,!1),b(-126.07,103.95,5.8,3.45,!1);for(const[w,x]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])oe(w,x,2.6);H(-138.64,90.42,-134.84,98.71,1.44,.8);for(let w=0;w<32;w++){const x=w/32,I=-138.39+x*3.68,q=90.36+x*8.22;de(I,C(ye,1.27,1.48),q,C(ye,.21,.32),90,1,f,.085,{col:()=>new me(.71,.024,.04),frac:.085,sc:u,size:.057})}H(-134.96,98.59,-136.61,99.59,1.42,.66);for(let w=0;w<9;w++)de(-134.95-w*.2,1.37,98.66+w*.12,.235,80,1,f,.08,{col:()=>new me(.71,.024,.04),frac:.09,sc:u,size:.055});H(-135.95,83.3,-125,82.1,1.15,.65),H(-124.9,82.1,-118.3,83.5,1.14,.69),H(-118.2,86.22,-117.1,93.57,1.04,.85),H(-118.6,94.7,-127.7,100.67,.87,.62);for(const[w,x]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])oe(w,x,2.38);b(-112.4,84.9,5.7,3.3,!1),G(-111.8,89.3,8.7),P(-115.2,86.8,5.4);const he=[f.build("leaves"),c.build("hedge-leaves"),i.build("big-leaves"),l.build("bougainvillea"),u.build("flowers"),h.build("fan-palms"),p.build("feather-palms"),d.build("blades"),y.build("lawn-tufts"),k.build("fallen-petals"),S.build("dry-leaves"),A.build("herbs")];if(v.vertexCount){const w=new Le(v.build(),n.ironBlack);w.castShadow=!0,w.receiveShadow=!0,s.add(w)}for(const w of he)w&&s.add(w);const se=(w,x,I)=>{if(!w.length)return;const q=$0(w),j=new Le(q,x);j.castShadow=!0,j.receiveShadow=!0,j.name=I,s.add(j)};return se(T,n.bark,"trunks"),se(D,n.palmBark,"palm-trunks"),se(U,n.foliageCore,"hedge-cores"),se(g,n.foliageCore,"foliage-cores"),se(m,n.soilMound,"soil-mounds"),{group:s,obstacles:R,emitters:W}}function $0(n){const t=[],e=[],o=[],r=[];for(const a of n){const f=(a.index,a),c=t.length/3,i=f.getAttribute("position"),l=f.getAttribute("normal"),u=f.getAttribute("uv");for(let h=0;h<i.count;h++)t.push(i.getX(h),i.getY(h),i.getZ(h)),l?e.push(l.getX(h),l.getY(h),l.getZ(h)):e.push(0,1,0),u?o.push(u.getX(h),u.getY(h)):o.push(0,0);if(f.index)for(let h=0;h<f.index.count;h++)r.push(f.index.getX(h)+c);else for(let h=0;h<i.count;h++)r.push(c+h);a.dispose()}const s=new C0;return s.setAttribute("position",new Ve(t,3)),s.setAttribute("normal",new Ve(e,3)),s.setAttribute("uv",new Ve(o,2)),s.setIndex(t.length/3>65535?new M1(r,1):new k1(r,1)),s.computeBoundingSphere(),s}let rt=[],gt=[];function p1(n,t,e,o,r=28){const s=new T1(n.map(([a,f])=>new Je(a,f)),r);return s.translate(t,e,o),s}function ko(n,t,e=0){for(const o of x0)if(O0(o,n,t).d<=o.hw+e)return!0;for(const o of o0)if(l0(o,n,t,e))return!0;return n>be.x0-e&&n<be.x1+e&&t>be.z0-e&&t<be.z1+e}function rs(){const n=[];for(const e of x0)for(const o of Aa(e,e.front))n.push([c0(o)]);n.push([c0(P0(De,-2.6,u0+.01,-Me-.3,Me+.3))]);for(const{side:e,bays:o}of jo)for(const r of o)n.push([c0(P0(De,r-lt/2-.04,r+lt/2+.04,e*(Me+.25),e*(Me+Bt+.12)))]);n.push([c0(P0(De,Be.a0,Be.a1,-Be.hw,Be.hw))]),n.push([c0(P0(De,t0.a0-.01,t0.a1+.3,-1.7-.32,t0.hw+.32))]),n.push([c0(P0(Oe,-1,n0+1.05,-Ee-.3,Ee+.3))]),n.push([c0([[be.x0,be.z0],[be.x1,be.z0],[be.x1,be.z1],[be.x0,be.z1]])]);for(const e of Yt)n.push([c0(e)]);n.push([c0(_o)]),n.push([c0(P0($t,-.4,4.55,-.6,.6))]),n.push([c0(P0(We,-1.2,f0+1.3,-1.65,1.65))]);const t=[];for(let e=0;e<20;e++)t.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return n.push([c0(t)]),n}function c0(n){const t=n.map(r=>[r[0],r[1]]),e=t[0],o=t[t.length-1];return(e[0]!==o[0]||e[1]!==o[1])&&t.push([e[0],e[1]]),t}function v1(n,t,e){for(const o of n){if(!_0(t,e,o[0]))continue;let r=!1;for(let s=1;s<o.length;s++)_0(t,e,o[s])&&(r=!0);if(!r)return!0}return!1}function et(n){return(t,e,o,r,s,a,f)=>{const c=(e+o)/2,i=(r+s)/2,l=n.p[0]+n.d[0]*c+n.n[0]*i,u=n.p[1]+n.d[1]*c+n.n[1]*i;t.obox(l,u,n.d[0],n.d[1],Math.abs(o-e),Math.abs(s-r),a,f)}}function is(n,t,e,o,r,s){const a=(p,d)=>[t.p[0]+t.d[0]*p+t.n[0]*d,t.p[1]+t.d[1]*p+t.n[1]*d],f=a(e,.02),c=a(o,.02),i=a(o,s),l=a(e,s),u=r-s*.38;n.awning.quad([f[0],r,f[1]],[l[0],u,l[1]],[i[0],u,i[1]],[c[0],r,c[1]]),n.awning.quad([l[0],u,l[1]],[l[0],u-.2,l[1]],[i[0],u-.2,i[1]],[i[0],u,i[1]]);const h=et(t);for(const p of[e+.05,o-.05])h(n.ironB,p-.01,p+.01,0,s,u-.02,u)}function cs(n,t,e,o,r){const s=et(t),a=r/2;F0(n,s,e,.85,o+.1,o+2.15),s(n.timberDark,e-a,e+a,0,.95,o-.12,o);for(const d of[e-a+.1,e,e+a-.1])s(n.timberDark,d-.05,d+.05,0,.85,o-.3,o-.12);s(n.timber,e-a,e+a,.88,.95,o+.95,o+1);for(let d=e-a+.04;d<=e+a-.03;d+=.12)s(n.ironB,d-.009,d+.009,.9,.92,o,o+.95);for(const d of[-1,1]){s(n.timber,e+d*a-.035,e+d*a+.035,0,.95,o+.95,o+1);for(let y=.08;y<.9;y+=.12)s(n.ironB,e+d*a-.009,e+d*a+.009,y-.009,y+.009,o,o+.95)}const f=(d,y)=>[t.p[0]+t.d[0]*d+t.n[0]*y,t.p[1]+t.d[1]*d+t.n[1]*y],c=o+2.55,i=f(e-a-.15,0),l=f(e+a+.15,0),u=f(e+a+.15,1.15),h=f(e-a-.15,1.15),p=Math.hypot(1.15,.42);n.roof.quadUV([h[0],c-.42,h[1]],[u[0],c-.42,u[1]],[l[0],c,l[1]],[i[0],c,i[1]],[0,0],[r+.3,0],[r+.3,p],[0,p]),n.soffit.quad([i[0],c-.05,i[1]],[l[0],c-.05,l[1]],[u[0],c-.46,u[1]],[h[0],c-.46,h[1]]),s(n.terra,e-a-.15,e+a+.15,1.08,1.15,c-.5,c-.42);for(const d of[-1,1])s(n.timberDark,e+d*(a+.05)-.05,e+d*(a+.05)+.05,0,1.05,c-.5,c-.42),s(n.timberDark,e+d*(a+.05)-.04,e+d*(a+.05)+.04,0,.08,c-1.1,c-.42)}function co(n,t,e,o){const r=o-.51,[s,a]=ce(t,e,0);for(const f of[-.077,.077])for(const c of[-.077,.077])xe(n.ironB,t,e+f-.006,e+f+.006,c-.006,c+.006,r,r+.245);xe(n.pane,t,e-.074,e+.074,-.074,.074,r,r+.245),xe(n.ironB,t,e-.09,e+.09,-.09,.09,r-.012,r+.01),rt.push(p1([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],s,r+.245,a)),rt.push(p1([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],s,r-.07,a))}function m1(n,t,e,o,r,s,a,f){const c=[t.d[0]*Math.cos(a)*f+t.n[0]*Math.sin(a),t.d[1]*Math.cos(a)*f+t.n[1]*Math.sin(a)],i=t.p[0]+t.d[0]*e+t.n[0]*.03,l=t.p[1]+t.d[1]*e+t.n[1]*.03,u=i+c[0]*(o/2),h=l+c[1]*(o/2),p=[c[0]*f,c[1]*f];n.timber.obox(u,h,p[0],p[1],o,.035,r,r+.06),n.timber.obox(u,h,p[0],p[1],o,.035,s-.06,s);for(const d of[-1,1])n.timber.obox(u+c[0]*d*(o/2-.025),h+c[1]*d*(o/2-.025),p[0],p[1],.05,.035,r,s);for(let d=r+.08;d<s-.08;d+=.055)n.timber.obox(u,h,p[0],p[1],o-.08,.026,d,d+.035)}function d0(n,t,e,o,r,s,a,f=n.timber){t(f,e,e+.05,a,a+.035,r,s),t(f,o-.05,o,a,a+.035,r,s),t(f,e,o,a,a+.035,r,r+.06),t(f,e,o,a,a+.035,s-.06,s);for(let i=r+.08;i<s-.08;i+=.055)t(f,e+.04,o-.04,a+.005,a+.035-.004,i,i+.035)}function zo(n,t,e,o,r,s,a){const f=o/2+.06,c=.016;for(let i=e-f+.05;i<=e+f-.04;i+=.105)t(n.ironG,i-c/2,i+c/2,a-c,a,r-.02,s+.02);for(const i of[r+.05,(r+s)/2,s-.05])t(n.ironG,e-f,e+f,a-c*1.4,a+.004,i-.012,i+.012),t(n.ironG,e-f-.01,e-f+.01,.01,a,i-.01,i+.01),t(n.ironG,e+f-.01,e+f+.01,.01,a,i-.01,i+.01);for(let i=r+.2;i<s-.1;i+=.3)t(n.ironG,e-f-.008,e-f+.008,.02,a,i-.008,i+.008),t(n.ironG,e+f-.008,e+f+.008,.02,a,i-.008,i+.008);t(n.painted,e-f-.08,e+f+.08,0,a+.07,s+.03,s+.1),t(n.painted,e-f-.04,e+f+.04,0,a+.04,s+.1,s+.15),t(n.terra,e-f-.05,e+f+.05,0,a+.05,r-.1,r-.03)}let Ut=[];function W1(n,t,e,o){n({obox:(s,a,f,c,i,l,u)=>Ut.push([s,a,u,o])},t-.01,t+.01,0,.002,e,e+.01)}function F0(n,t,e,o,r,s){const a=o/2;W1(t,e,r-.11,a+.08);const f=.17;t(n.glass,e-a,e+a,-.02,.006,r,s),t(n.painted,e-a-.12,e-a,0,f,r-.02,s+.12),t(n.painted,e+a,e+a+.12,0,f,r-.02,s+.12),t(n.painted,e-a-.12,e+a+.12,0,f,s,s+.12),t(n.painted,e-a-.17,e+a+.17,0,f-.03,s+.12,s+.17),t(n.timberDark,e-.02,e+.02,0,.02,r,s),t(n.timberDark,e-a,e+a,0,.02,r+(s-r)*.62,r+(s-r)*.62+.04),t(n.terra,e-a-.14,e+a+.14,0,f+.07,r-.06,r),t(n.painted,e-a-.1,e+a+.1,0,f-.02,r-.11,r-.06)}function ls(n,t,e,o,r){const s=o/2,a=2.12,f=r()<.7?n.timber:n.timberDark;t(f,e-s,e+s,-.04,0,0,a);const c=o>1.15?2:1,i=o/c;for(let l=0;l<c;l++){const u=e-s+l*i;for(let h=0;h<3;h++){const p=.18+h*.64;t(f,u+.09,u+i-.09,0,.022,p,p+.52)}t(n.ironB,u+i*(l===0?.85:.15)-.015,u+i*(l===0?.85:.15)+.015,0,.06,1,1.06)}t(n.timberDark,e-s-.09,e-s,-.04,.1,0,a+.09),t(n.timberDark,e+s,e+s+.09,-.04,.1,0,a+.09),t(n.timberDark,e-s-.09,e+s+.09,-.04,.1,a,a+.09),t(n.painted,e-s-.24,e-s-.09,0,.2,0,a+.24),t(n.painted,e+s+.09,e+s+.24,0,.2,0,a+.24),t(n.painted,e-s-.24,e+s+.24,0,.2,a+.09,a+.24),t(n.terra,e-s-.05,e+s+.05,0,.34,0,.11),t(n.ceramic,e+s+.32,e+s+.54,0,.015,1.55,1.72),t(n.coir,e-s+.08,e+s-.08,.36,.86,0,.018),t(n.timberDark,e-s+.06,e+s-.06,.34,.36,0,.02),t(n.painted,e-s-.4,e-s-.32,0,.025,1.18,1.28),t(n.painted,e-s-.385,e-s-.335,0,.012,1.28,2.2),r()<.55&&(t(n.ironG,e+s+.3,e+s+.58,0,.1,1,1.32),W1(t,e+s+.44,1,.13),t(n.ironB,e+s+.34,e+s+.54,.1,.106,1.24,1.26))}function U1(n,t,e,o){t(n.painted,e-.13,e+.13,0,.03,o-.08,o+.08);for(let r=-2;r<=2;r++)t(n.ironB,e-.1,e+.1,0,.035,o+r*.028-.006,o+r*.028+.006)}function Po(n,t,e,o){t(n.painted,e-.045,e+.045,.04,.13,.12,o-.15);for(let r=.6;r<o-.3;r+=1.2)t(n.ironB,e-.06,e+.06,0,.05,r,r+.03);t(n.painted,e-.05,e+.12,.04,.16,0,.14),t(n.painted,e-.11,e+.11,0,.2,o-.22,o-.12),t(n.painted,e+.16,e+.42,0,.09,.55,.88)}function us(n,t,e){const o=et(t),r=t.len;if(r<2.4)return;const s=Math.max(1,Math.floor((r-.6)/2.7)),a=r/s,f=t.H>4.5;for(let c=0;c<s;c++){const i=a*(c+.5),l=e();l<.62?(F0(n,o,i,.8,1,2),e()<.55?(d0(n,o,i-.41,i-.01,1.01,1.99,.03,n.shutterG),d0(n,o,i+.01,i+.41,1.01,1.99,.03,n.shutterG)):(d0(n,o,i-.98,i-.56,1.01,1.99,0,n.shutterG),d0(n,o,i+.56,i+.98,1.01,1.99,0,n.shutterG))):l<.8&&(F0(n,o,i,.5,1.45,1.95),zo(n,o,i,.5,1.45,1.95,.1)),f&&e()<.85&&(F0(n,o,i,.8,3.55,4.75),e()<.5?(d0(n,o,i-.98,i-.56,3.56,4.74,0,n.shutterG),d0(n,o,i+.56,i+.98,3.56,4.74,0,n.shutterG)):(d0(n,o,i-.41,i-.01,3.56,4.74,.03,n.timber),d0(n,o,i+.01,i+.41,3.56,4.74,.03,n.timber))),e()<.3&&U1(n,o,i+.9,.3)}r>3&&e()<.6&&Po(n,o,r-.25,t.H)}function fs(n,t,e,o,r){n.stucco.obox(t,e,1,0,.6,.48,o,o+r),n.painted.obox(t,e,1,0,.7,.58,o+r,o+r+.06);for(const s of[-1,1])n.painted.obox(t+s*.24,e,1,0,.1,.4,o+r+.06,o+r+.3);n.terra.obox(t,e,1,0,.8,.66,o+r+.3,o+r+.36),n.roof.obox(t,e,1,0,.74,.6,o+r+.36,o+r+.44)}function hs(n,t,e,o){F0(n,t,e,.85,o+.1,o+2.15),t(n.painted,e-.85,e+.85,0,.55,o-.1,o),t(n.ironB,e-.85,e+.85,.5,.54,o+.92,o+.96);for(let r=e-.82;r<=e+.83;r+=.11)t(n.ironB,r-.007,r+.007,.515,.53,o,o+.93);t(n.ironB,e-.86,e-.84,0,.54,o+.92,o+.96),t(n.ironB,e+.84,e+.86,0,.54,o+.92,o+.96)}function V1(n,t,e,o,r,s){t(n.ironB,e-.015,e+.015,0,.26,o+.33,o+.36),t(n.ironB,e-.04,e+.04,0,.02,o+.2,o+.42),t(n.lantern,e-.07,e+.07,.17,.31,o,o+.28),t(n.ironB,e-.095,e+.095,.145,.335,o+.28,o+.33),t(n.ironB,e-.05,e+.05,.19,.29,o+.33,o+.38),t(n.ironB,e-.08,e+.08,.16,.32,o-.04,o);const a=s.p[0]+s.d[0]*e+s.n[0]*.24,f=s.p[1]+s.d[1]*e+s.n[1]*.24;r.push({x:a,y:o+.14,z:f,hanging:!1})}function ds(n,t,e,o){const r=et(t),s=t.len;if(s<1.4)return;const a=Math.max(1,Math.floor((s-.6)/2.5)),f=s/a,c=t.H>4.5;for(let i=0;i<a;i++){const l=f*(i+.5),u=e();if(u<.42?(F0(n,r,l,.95,.85,1.95),e()<.6&&(d0(n,r,l-.46,l-.01,.86,1.94,.008),d0(n,r,l+.01,l+.46,.86,1.94,.008)),zo(n,r,l,.95,.85,1.95,.26),e()<.5&&U1(n,r,l+.85,.32)):u<.62?ls(n,r,l,e()<.5?1:1.4,e):u<.78&&(F0(n,r,l,.6,1.25,1.85),zo(n,r,l,.6,1.25,1.85,.12)),t.kind==="pool"&&u<.78&&e()<.6&&is(n,t,l-Math.min(1,f*.42),l+Math.min(1,f*.42),2.45,1.15),c&&t.kind==="pool"&&e()<.5)cs(n,t,l,3.3,Math.min(1.9,f*.8));else if(c){const h=e();if(h<.55){F0(n,r,l,.9,3.55,4.85);const p=g1(e)*1.3+.15,d=g1(e)*1.3+.15;m1(n,t,l-.58,.46,3.55,4.85,Math.PI-p,1),m1(n,t,l+.58,.46,3.55,4.85,d,1)}else h<.75?hs(n,r,l,3.3):h<.85&&(F0(n,r,l,.9,3.55,4.85),d0(n,r,l-.46,l-.01,3.56,4.84,.06),d0(n,r,l+.01,l+.46,3.56,4.84,.06))}i%3===1&&e()<.7&&V1(n,r,Math.min(s-.3,l+f*.5),2.25,o,t)}s>3&&e()<.75&&Po(n,r,.25,t.H),s>7&&e()<.5&&Po(n,r,s-.25,t.H)}function g1(n){return n()}function ps(n,t){const e=et(t);e(n.stucco,-.02,t.len+.02,-.22,0,t.H,t.H+.55),e(n.painted,-.04,t.len+.04,-.25,.04,t.H+.55,t.H+.62)}function Lt(n,t,e=1){const r=Math.max(.7,Math.min(2.2,e)),s=(.55+r)*.4,a=t.H-.06,f=(d,y)=>[t.p[0]+t.d[0]*d+t.n[0]*y,t.p[1]+t.d[1]*d+t.n[1]*y],c=f(-.05,.55),i=f(t.len+.05,.55),l=f(t.len+.05,-r),u=f(-.05,-r),h=Math.hypot(.55+r,s);n.roof.quadUV([c[0],a,c[1]],[i[0],a,i[1]],[l[0],a+s,l[1]],[u[0],a+s,u[1]],[0,0],[t.len+.1,0],[t.len+.1,h],[0,h]),n.soffit.quad([i[0],a-.05,i[1]],[c[0],a-.05,c[1]],[u[0],a+s-.05,u[1]],[l[0],a+s-.05,l[1]]),n.soffit.quad([c[0],a-.05,c[1]],[i[0],a-.05,i[1]],[l[0],a+s-.05,l[1]],[u[0],a+s-.05,u[1]]);const p=et(t);for(let d=.18;d<t.len-.1;d+=.5)p(n.timberDark,d-.04,d+.04,0,.55-.12,a-.13,a-.05);p(n.timberDark,-.05,t.len+.05,.55-.08,.55-.02,a-.12,a-.02),p(n.eaveClay,-.05,t.len+.05,.55-.05,.55+.035,a-.025,a+.06);{const[d,y]=[t.p[0]+t.n[0]*.5800000000000001,t.p[1]+t.n[1]*.5800000000000001];for(let g=.1;g<0;g+=.21){const m=new z0(.036,.04,.05,12,1,!1);m.rotateX(Math.PI/2),m.rotateY(Math.atan2(t.n[0],t.n[1])),m.translate(d+t.d[0]*g-t.n[0]*.028,a+.018,y+t.d[1]*g-t.n[1]*.028),gt.push(m)}}p(n.stucco,-.05,t.len+.05,-r-.14,-r+.02,t.H-.1,a+s),p(n.terra,-.06,t.len+.06,-r-.12,-r+.1,a+s-.02,a+s+.07),p(n.terra,-.06,t.len+.06,-r-.08,-r+.06,a+s+.07,a+s+.12);for(const d of[-.05,t.len+.05]){const y=f(d,.55),g=f(d,-r);n.stucco.quad([y[0],a-.05,y[1]],[g[0],a-.05,g[1]],[g[0],a+s-.03,g[1]],[y[0],a-.03,y[1]]),n.stucco.quad([y[0],a-.03,y[1]],[g[0],a+s-.03,g[1]],[g[0],a-.05,g[1]],[y[0],a-.05,y[1]])}}function nt(n,t,e,o,r,s,a,f){const c=new wt;c.moveTo(-e,o),c.lineTo(-s,o),c.lineTo(-s,a),c.absarc(0,a,s,Math.PI,0,!0),c.lineTo(s,o),c.lineTo(e,o),c.lineTo(e,r),c.lineTo(-e,r),c.lineTo(-e,o);const i=new xt(c,{depth:f,bevelEnabled:!1,curveSegments:28}),[l,u]=ce(n,t,0),h=new T0().makeBasis(new ee(n.az,0,-n.ax),new ee(0,1,0),new ee(n.ax,0,n.az));return h.setPosition(l,0,u),i.applyMatrix4(h),i}function xe(n,t,e,o,r,s,a,f){const[c,i]=ce(t,(e+o)/2,(r+s)/2);n.obox(c,i,t.ax,t.az,o-e,s-r,a,f)}function vs(n){const t=new B0;t.name="architecture";const e=new Re,o={stucco:new Re,painted:new Re,glass:new Re,timber:new Re,timberDark:new Re,ironG:new Re,ironB:new Re,terra:new Re,eaveClay:new Re,roof:new Re,lantern:new Re,ceramic:new Re,rubber:new Re,soffit:new Re,pane:new Re,awning:new Re,shutterG:new Re,coir:new Re,hose:new Re},r=[],s=[],a=[],f=[],c=$e(b0.origin,b0.along),i=[];rt=[],gt=[],Ut=[];const l=rs();for(const b of Pn)l.push([c0(b)]);const u=t1.filter(b=>!b.passage||b.passage==="Calle Elena covered walkway").map(b=>[c0(b.ring),...b.holes.map(c0)]);let h=[];try{h=Bo.difference(Bo.union(u[0],...u.slice(1)),...l)}catch(b){console.warn("pilot: clipping failed",b),h=u.map(G=>G)}const p=(b,G)=>{for(const P of t1)if(_0(b,G,P.ring)){const L=tt(P.id)/4294967296;return P.floors>=2?5.75+L*.5:P.floors===1?3.15+L*.3:2.6}return 5.9};for(const b of h){const G=b[0];if(Math.abs(eo(G))<1.5)continue;let P=0,L=0;for(const he of G)P+=he[0],L+=he[1];P/=G.length,L/=G.length;let K=p(P,L);if(!_0(P,L,G)){const he=G[0],se=G[1];K=p((he[0]+se[0])/2+.01,(he[1]+se[1])/2+.01)}o.stucco.seed=tt(String(P.toFixed(1)))%997/997;const oe=e0(tt(P.toFixed(1)+"/"+L.toFixed(1)))()<.62,H=b.map((he,se)=>{const w=he.slice(0,-1),x=eo(w);return(se===0?x>0:x<0)?w:w.slice().reverse()});for(const he of H)for(let se=0;se<he.length;se++){const w=he[se],x=he[(se+1)%he.length],I=x[0]-w[0],q=x[1]-w[1],j=Math.hypot(I,q);if(j<.05)continue;const B=[I/j,q/j],F=[B[1],-B[0]],[O,ne]=_e(Qe,(w[0]+x[0])/2,(w[1]+x[1])/2);(O>-2&&O<32&&Math.abs(ne)<12?e:o.stucco).quad([x[0],-.02,x[1]],[w[0],-.02,w[1]],[w[0],K,w[1]],[x[0],K,x[1]],0,-.02);const N=(w[0]+x[0])/2+F[0]*.5,V=(w[1]+x[1])/2+F[1]*.5;if(Tn(N,V))continue;let te="back";for(const re of x0)O0(re,N,V).d<re.front+.6&&(te="lane");N>be.x0&&N<be.x1&&V>be.z0&&V<be.z1&&(te="pool");{const re=V>68?bo:xo,pe=re[0]-N,ze=re[1]-V,we=Math.hypot(pe,ze);te==="back"&&we<30&&(pe*F[0]+ze*F[1])/we>.55&&j>2.5&&(te="pool")}const ae=l0(o0[0],N,V,.6)||l0(o0[1],N,V,.8)||l0(o0[3],N,V,.8);ae&&(te="back");const _=va(N,V)?mo([...Object.values(o).map(re=>re.idx),rt,gt,s,Ut]):void 0,Q={p:w,d:B,n:F,len:j,H:K,kind:te};let ie=.2;{const re=(w[0]+x[0])/2,pe=(w[1]+x[1])/2;for(;ie<8&&_0(re-F[0]*ie,pe-F[1]*ie,G);)ie+=.2}if(te==="back"&&!ae&&he===H[0]&&j>2.4){const re=(w[0]+x[0])/2+F[0]*1.6,pe=(w[1]+x[1])/2+F[1]*1.6;let we=re>M0.x0-12&&re<M0.x1+12&&pe>M0.z0-12&&pe<M0.z1+12&&!v1(h,re,pe);for(const Ce of o0)l0(Ce,re,pe,.6)&&(we=!1);we&&us(o,Q,e0(tt("b"+w[0].toFixed(2)+","+w[1].toFixed(2))))}if(te==="lane"||te==="pool"){const re=e0(tt(w[0].toFixed(2)+","+w[1].toFixed(2)));ds(o,Q,re,s),re()<.35&&j>2&&a.push({p:w,q:x,n:F,top:Math.min(K,3.2)})}se<0||he!==H[0]||(oe||te==="lane"||te==="pool"?j>.8&&Lt(o,Q,ie/2-.05):j>.3&&ps(o,Q)),_==null||_()}if(oe&&Math.abs(eo(G))>28&&_0(P,L,G)){const he=e0(tt("ch"+P.toFixed(1))),se=P+(he()-.5)*1.5,w=L+(he()-.5)*1.5;_0(se,w,G)&&fs(o,se,w,K-.1,1.7+he()*.5)}try{o.painted.horizontal(H[0],K,!0,void 0,H.slice(1))}catch{}}const d=De,y=6.15,g=u0;o.painted.horizontal(P0(d,0,g,-Me-.26,Me+.26),St,!1),xe(o.stucco,d,0,g,-Me-.3,Me+.3,St,y);const{risers:m,rampLength:k,rampAcross:S}=h0.level;xe(o.terra,d,m[2]+.04,g,-Me,S[0],0,Se-.001),xe(o.terra,d,h0.level.rampLength,g,S[0],Me,0,Se-.001),xe(o.terra,d,Be.a0,Be.a1,-Be.hw,Be.hw,0,Se-.001);const A=Se/m.length;for(let b=0;b<2;b++){const G=m[b];xe(o.painted,d,G,m[b+1],-Me,S[0],0,(b+1)*A-.03),xe(o.terra,d,G+.04,m[b+1],-Me,S[0],(b+1)*A-.03,(b+1)*A),xe(o.painted,d,G,G+.04,-Me,S[0],(b+1)*A-.03,(b+1)*A+.004)}xe(o.painted,d,m[2],m[2]+.04,-Me,S[0],0,Se+.004);{const b=S[0],G=Me,P=ce(d,0,b),L=ce(d,0,G),K=ce(d,k,b),oe=ce(d,k,G);o.rubber.quad([P[0],.005,P[1]],[L[0],.005,L[1]],[oe[0],Se,oe[1]],[K[0],Se,K[1]]),o.painted.quad([P[0],0,P[1]],[K[0],0,K[1]],[K[0],Se,K[1]],[P[0],.005,P[1]])}const z=[];z.push(nt(d,-.3,Me+.3,0,y,Me-.05,1.72,.3)),z.push(nt(d,g-.3,Me+.3,Se-.01,y,1.15,Se+1.42,.32));for(const[b,G]of[[g-.36,g-.3],[g+.02,g+.08]])for(const P of[-1,1])xe(o.painted,d,b,G,P*1.15,P*Me,Se+1.37,Se+1.45);for(const b of[-1,1])xe(o.painted,d,g-.36,g+.08,b*1.15-.04,b*1.15+.04,Se+1.37,Se+1.45);for(const b of[-1,1])xe(o.painted,d,-.36,-.28,b*(Me-.05),b*(Me+.3),1.67,1.75);const v=Be;xe(o.stucco,d,v.a0,v.a1+.3,-v.hw-.3,-v.hw,0,3.4),xe(o.stucco,d,v.a0,v.a1+.3,v.hw,v.hw+.3,0,3.4);const T=Y0.opening/2+Y0.pierWidth/2,D=Se+Y0.height,U=v.a1;for(const b of[-T,0,T]){const G=Y0.pierWidth/2;xe(o.painted,d,U-.13,U+.13,b-G,b+G,Se,D),xe(o.painted,d,U-.17,U+.17,b-G-.04,b+G+.04,D-.12,D)}xe(o.painted,d,U-.14,U+.14,-v.hw,v.hw,D,D+Y0.headHeight);for(const b of[-1,1]){const G=b*T/2,P=(T-Y0.pierWidth)/2;for(let L=-4;L<=4;L++){const K=G+L*(P-.02)/4;xe(o.ironG,d,U-.02,U+.02,K-.011,K+.011,Se+.04,D-.08)}for(const L of[.05,.95,1.84,2.05])xe(o.ironG,d,U-.034,U+.034,G-P,G+P,Se+L,Se+L+.045)}const R=t0,W=Se+2.25;for(const b of[-1,1]){xe(o.stucco,d,R.a0,R.a1+.3,b*R.hw,b*(R.hw+.3),0,W),xe(o.painted,d,R.a0,R.a1+.3,b*(R.hw-.04),b*(R.hw+.34),W,W+.07),xe(o.painted,d,R.a0+.3,R.a1-.3,b*R.path,b*(R.path+.1),Se,Se+.16);const G=ce(d,b>0?R.a0+.4:R.a1-.4,b*R.hw),P=ce(d,b>0?R.a1-.4:R.a0+.4,b*R.hw);a.push({p:G,q:P,n:[-d.cx*b,-d.cz*b],top:W+.05});for(let L=R.a0+.6;L<R.a1-.4;L+=.6){const[K,oe]=ce(d,L,b*(R.path+R.hw)/2+b*.05);f.push({x:K,z:oe,nx:d.cx*b,nz:d.cz*b,width:R.hw-R.path-.12,lane:"garden",s:L})}}xe(o.terra,d,R.a0,R.a1+.3,-1.7,R.hw,0,Se-.001),xe(o.painted,d,R.a1,R.a1+.2,-1.7,R.hw,Se,W),a.push({p:ce(d,v.a0+.2,v.hw),q:ce(d,v.a1-.2,v.hw),n:[-d.cx,-d.cz],top:3.4}),a.push({p:ce(d,v.a1-.2,-v.hw),q:ce(d,v.a0+.2,-v.hw),n:[d.cx,d.cz],top:3.4});const Y=[],X=(b,G,P,L)=>{const[K,oe]=ce(d,b,G);Y.push(new uo(L,14,10).translate(K,Se+P,oe))};for(const{side:b,along:G,width:P,height:L,bays:K}of jo){const oe=(q,j,B,F,O,ne,J)=>xe(q,d,j,B,b*Me-Math.max(b*F,b*O),b*Me-Math.min(b*F,b*O),Se+ne,Se+J),H=G-P/2,he=G+P/2,se=6.55,w=lt/2,x=K[0]-w,I=K[1]+w;for(const[q,j]of[[0,x],[K[0]+w,H-.1],[he+.1,K[1]-w],[I,se-.44],[se+.44,g]])oe(o.painted,q,j,-Bt-.06,0,-Se,2.65);oe(o.painted,x,I,-.025,.016,-.04,jt),oe(o.painted,H-.1,he+.1,-.3,0,L+.08,2.65),o.painted.horizontal(P0(d,H-.1,he+.1,b*Me,b*(Me+.27)),Se+L+.08,!1),oe(o.terra,H-.1,he+.1,-.26,-.025,0,jt);for(const q of K){const j=q-w,B=q+w,F=Bt,O=jt;oe(o.terra,j,B,-F-.04,-.025,0,O);const ne=new wt;ne.moveTo(-w,2.1),ne.quadraticCurveTo(0,2.32,w,2.1),ne.lineTo(w,2.65),ne.lineTo(-w,2.65),ne.closePath();const J=new xt(ne,{depth:F+.05,bevelEnabled:!1,curveSegments:18}),[N,V]=ce(d,q,b*Me+Math.min(b,0)*(F+.05));J.applyMatrix4(new T0().makeBasis(new ee(d.ax,0,d.az),new ee(0,1,0),new ee(d.cx,0,d.cz)).setPosition(N,Se,V));const te=new Le(J,n.painted);te.castShadow=te.receiveShadow=!0,t.add(te);const ae=(M,_,Q,ie,re,pe,ze)=>oe(M,q+_,q+Q,ie-F,re-F,O+pe,O+ze);ae(o.timberDark,-w,w,-.07,-.015,0,2.14),ae(o.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const M of[-1,1])ae(o.timberDark,M*.438-.023,M*.438+.023,-.016,.036,0,2.045),ae(o.timber,M*.373-.036,M*.373+.036,.007,.026,.02,1.98);for(const M of[.02,.82,1.9])ae(o.timber,-.34,.34,.007,.026,M,M+.08);for(let M=0;M<6;M++){const _=-.33+M*.11;ae(o.timberDark,_,_+.106,.008,.017,.1,1.9)}ae(o.glass,-.117,.117,.017,.02,1.23,1.49);for(const M of[-.11,0,.11])ae(o.ironG,M-.01,M+.01,.021,.047,1.18,1.54),ae(o.ironG,-.18,.18,.04,.059,1.35+M,1.37+M);X(q-.32,b*(Me+F-.05),O+.86,.034),oe(o.painted,q-.37,q+.37,-.82,-.14,O,O+.004);for(let M=0;M<9;M++){const _=q-.32+.08*M;oe(o.ceramic,_-.026,_+.026,-.207,-.155,O+.004,O+.006)}for(const M of[-1,1])for(let _=0;_<7;_++){const Q=q+M*.327,ie=-.28-_*.08;oe(o.ceramic,Q-.026,Q+.026,ie,ie+.05,O+.004,O+.006)}oe(o.coir,q-.29,q+.29,-.81,-.22,O+.004,O+.019),oe(o.painted,j,j+.022,-.46,-.38,1.16,1.25)}oe(o.timberDark,H-.1,he+.1,-.25,-.19,0,L+.08);for(const q of[H,G]){const j=q+P/2;oe(o.timberDark,q+.004,j-.004,-.19,-.16,.02,L);for(const[B,F]of[[.12,.79],[.9,L-.1]]){for(const[O,ne]of[[0,.134],[.017,.126]]){const J=q+.06+O,N=j-.06-O,V=B+O,te=F-O;for(const ae of[J,N-.017])oe(o.timberDark,ae,ae+.017,-.16,-ne,V,te);for(const ae of[V,te-.017])oe(o.timberDark,J+.017,N-.017,-.16,-ne,ae,ae+.017)}oe(o.timber,q+.1,j-.1,-.151,-.144,B+.04,F-.04)}}for(const q of[-.055,.055])X(G+q,b*(Me+.132),.85,.03);oe(o.painted,se-.44,se+.44,-.3,0,0,.97),oe(o.painted,se-.44,se+.44,-.3,0,2.08,2.65),oe(o.terra,se-.46,se+.46,-.25,.065,.96,1),oe(o.timberDark,se-.44,se+.44,-.25,-.17,1,2.08),d0(o,oe,se-.44,se,1,2.08,-.16),d0(o,oe,se,se+.44,1,2.08,-.16),oe(o.ceramic,H-.245,H-.115,0,.016,1.53,1.66),oe(o.painted,5.58,5.9,0,.012,.17,.38);for(let q=0;q<5;q++)oe(o.painted,5.62,5.86,.012,.025,.21+q*.03,.223+q*.03)}const le=new Le($0(Y),n.brass);le.name="elena-brass-knobs",t.add(le);const de=h0.signs[0],[ve,Pe]=ce(d,Math.min(de.along,k-de.width/2-.05),Me);i.push({x:ve,z:Pe,y:Se+de.up,nx:-d.cx,nz:-d.cz,text:de.text.join(" "),w:de.width});const Ae=h0.hatch;xe(o.painted,d,Ae.along-Ae.width/2,Ae.along+Ae.width/2,Me-.025,Me,Ae.up-Ae.height/2,Ae.up+Ae.height/2);for(const b of[h0.lantern.along,6.95])co(o,d,b,St);{const b=ce(d,-.3,Me+.3),G=ce(d,-.3,-Me-.3),P=G[0]-b[0],L=G[1]-b[1],K=Math.hypot(P,L),oe=[P/K,L/K];Lt(o,{p:b,d:oe,n:[oe[1],-oe[0]],len:K,H:y})}{const b=I0.gateway,G=b.opening[1],P=b.thickness/2,L=new wt;L.moveTo(-G-.16,0),L.lineTo(-G,0),L.lineTo(-G,b.archSpring),L.absellipse(0,b.archSpring,G,b.archCrown-b.archSpring,Math.PI,0,!0,0),L.lineTo(G,0),L.lineTo(G+.16,0),L.lineTo(G+.16,b.top-.13),L.quadraticCurveTo(0,b.top+.13,-G-.16,b.top-.13);const K=new xt(L,{depth:b.thickness,bevelEnabled:!1,curveSegments:24});K.rotateY(Math.atan2(He.ax,He.az));const[oe,H]=ce(He,-P,0);K.translate(oe,0,H),z.push(K);const he=new wt,se=b.top-.13;he.moveTo(-.98,se-.02),he.quadraticCurveTo(0,se+.27,.98,se-.02),he.lineTo(.98,se+.065),he.quadraticCurveTo(0,se+.355,-.98,se+.065);const w=new xt(he,{depth:.42,bevelEnabled:!1,curveSegments:24}),[x,I]=ce(He,-.21,0);w.rotateY(Math.atan2(He.ax,He.az)).translate(x,0,I),z.push(w);for(const[N,V,te]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const ae=te/2;xe(o.ironB,He,N-ae,N+ae,V-ae,V+ae,0,.004),xe(o.rubber,He,N-ae+.011,N+ae-.011,V-ae+.011,V+ae-.011,.004,.007),xe(o.ironB,He,N-.016,N+.016,V-.04,V+.04,.007,.009)}for(const N of b.points){const V=_e(He,N[0],N[1])[1],te=Math.sign(V),ae=(we,Ce,Ze,Ye,q0,s0,N0)=>xe(we,He,Ce,Ze,Math.min(Ye*te,q0*te),Math.max(Ye*te,q0*te),s0,N0);ae(o.stucco,-P,P,G+.15,Math.abs(V),0,b.height),ae(o.painted,-P-.025,P+.025,G+.14,Math.abs(V),1.99,2.06);for(let we=0;we<=8;we++){const Ce=-.9+.091*we,Ze=we===0||we===8?.018:.009;ae(o.ironG,Ce-Ze,Ce+Ze,G-.044,G-.016,.045,1.99)}for(const we of[.045,.26,1.01,1.78,1.96])ae(o.ironG,-.92,-.15,G-.05,G,we,we+.032);for(const we of[.23,1.54])ae(o.ironB,-.22,-.1,G-.06,G+.04,we,we+.07);const M=te>0?1.36:1.15;ae(o.painted,.13,8.75,M,M+.18,0,te>0?2.78:1.88),ae(o.painted,.13,8.75,M-.025,M+.205,1.87,1.94);const _=te>0?2.55:1.02,Q=te>0?1.62:1.07;ae(o.timberDark,_,_+Q,M-.03,M,.62,2.02);for(let we=0;we<28;we++)ae(o.timber,_,_+Q,M-.045,M-.03,.63+we*.049,.67+we*.049);ae(o.painted,_-.065,_+Q+.065,M-.22,M,.51,.6),ae(o.terra,_-.08,_+Q+.08,M-.24,M,.6,.635);for(let we=0;we<=12;we++){const Ce=_+Q*we/12;ae(o.ironG,Ce-.011,Ce+.011,M-.212,M-.19,.63,2.07)}for(const we of[.7,1.46,2.04]){ae(o.ironG,_,_+Q,M-.22,M-.18,we,we+.028);for(const Ce of[_,_+Q])ae(o.ironG,Ce-.012,Ce+.012,M-.2,M,we,we+.028)}for(const we of[1.3,2.2,4.7,5.6,6.5,7.4])ae(o.painted,we-.4,we+.4,.79,M,0,.31),ae(o.coir,we-.36,we+.36,.84,M-.05,.31,.32);const[ie,re]=ce(He,.16,te*1.01),[pe,ze]=ce(He,.16,te*2.38);a.push({p:[ie,re],q:[pe,ze],n:[-He.ax,-He.az],top:2.42,base:1.65})}const q=ho.walls.find(N=>N.id==="elena-north-corner-patio-wall");for(let N=0;N<2;N++){const V=q.points[N],te=q.points[N+1],ae=Math.hypot(te[0]-V[0],te[1]-V[1]),M=[(te[0]-V[0])/ae,(te[1]-V[1])/ae],_=[M[1],-M[0]],Q={p:V,d:M,n:_,H:q.height},ie=et(Q);ie(o.stucco,N===1?.012:-.12,ae,-q.thickness,0,0,q.height),ie(o.painted,-.14,ae+.14,-q.thickness-.03,.04,q.height,q.height+.065);const re=(pe,ze=0)=>[V[0]+pe*M[0]+ze*_[0],V[1]+pe*M[1]+ze*_[1]];if(N)V1(o,ie,At.lamp.at,At.lamp.y-.33,s,Q);else{const{centre:pe,y:ze,tileW:we,words:Ce,gap:Ze}=At.sign,[Ye,q0]=re(pe-.04);i.push({x:Ye,z:q0,y:ze,nx:_[0],nz:_[1],text:Ce.join(" "),w:Ce.join("").length*we+2*Ze});const s0=q.doors[0],N0=Math.hypot(s0.at[0]-V[0],s0.at[1]-V[1]);for(let ut=0;ut<10;ut++){const ft=N0+s0.width*(ut/10-.5);ie(o.timberDark,ft,ft+s0.width/10-.003,0,.046,0,s0.height)}ie(o.ironB,N0-.07,N0-.035,.04,.1,1.07,1.14)}for(const pe of At.climbers.filter(ze=>ze.segment===N))a.push({p:re(pe.from),q:re(pe.to),n:_,top:pe.base+pe.height-.17,base:pe.base,stemAt:N===0?.36:void 0})}const j=b0.doorWidth/2;xe(o.painted,c,-2.5/2,b0.wallWidth/2,-.09,.09,0,b0.wallHeight+b0.rise);for(const N of b0.steps){xe(o.painted,c,-N.width/2,N.width/2,N.front,N.back,0,N.top-.02);for(let V=0;V<6;V++){const te=N.width*(V/6-.5);xe(o.terra,c,te,te+N.width/6-.004,N.front,N.back-.004,N.top-.02,N.top)}}for(let N=0;N<9;N++){const V=j*(2*N/9-1);xe(o.timberDark,c,V,V+2*j/9-.003,-.115,-.086,b0.rise,b0.rise+b0.doorHeight)}for(const N of[-j-b0.frame.width,j])xe(o.painted,c,N,N+b0.frame.width,-.15,.1,0,2.36);xe(o.painted,c,-.55,.55,-.19,.14,2.35,2.425),xe(o.ironB,c,.21,.27,-.165,-.11,1.31,1.37);const B=ho.walls.find(N=>N.id==="cervantes-north-garden-wall-west"),[F,O]=B.points,ne=$e(O,[F[0]-O[0],F[1]-O[1]]),J=Math.hypot(F[0]-O[0],F[1]-O[1]);xe(o.painted,ne,0,J,-.11,.11,0,B.height+ke),xe(o.painted,ne,0,J,-.14,.14,B.height+ke,B.height+ke+.065);for(const N of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])a.push({p:ce(ne,N,-.13),q:ce(ne,N+2.12,-.13),n:[-ne.cx,-ne.cz],top:2.75,base:1.25});for(const N of[-.21,.21]){xe(o.ironB,Xe,-1.66,-1.26,N-.19,N+.19,0,.005),xe(o.painted,Xe,-1.645,-1.275,N-.175,N+.175,.005,.008);for(let V=0;V<7;V++)xe(o.ironB,Xe,-1.62,-1.3,N+V*.046-.14,N+V*.046-.137,.008,.01)}V0.forEach((N,V)=>{const te=ke*(V+1)/V0.length;xe(o.painted,Xe,N,V0[V+1]??a0,.02,.78,0,te-.005),xe(o.painted,Xe,N-.016,N+.095,.01,.78,te-.043,te+.004)})}os(o,n,t,i,a);const ye=Oe,Ne=6.05;xe(o.stucco,ye,m0,n0,-Ee-.3,-Ee,0,Ne),xe(o.stucco,ye,m0,n0,Ee,Ee+.3,0,Ne),xe(o.painted,ye,m0,n0,-Ee,Ee,S0,S0+.25),xe(o.stucco,ye,m0,n0,-Ee-.3,Ee+.3,Ne-.2,Ne),o.soffit.horizontal(P0(ye,m0,n0,-Ee,Ee),S0,!1),z.push(nt(ye,m0-.3,Ee+.3,0,Ne,Ee-.1,ke+1.48,.3)),z.push(nt(ye,n0-.3,Ee+.3,0,Ne,1.1,ke+1.73,.3));{const[b,G]=ce(ye,3.4,0);co(o,ye,3.4,S0),r.push({x:b,y:S0-.39,z:G}),s.push({x:b,y:S0-.39,z:G,hanging:!0});const P=ce(ye,m0-.3,-Ee-.3),L=ce(ye,m0-.3,Ee+.3),K=L[0]-P[0],oe=L[1]-P[1],H=Math.hypot(K,oe),he=[K/H,oe/H];Lt(o,{p:P,d:he,n:[he[1],-he[0]],len:H,H:Ne});const se=ce(ye,1.68,Ee-.01);i.push({x:se[0],y:ke+1.74,z:se[1],nx:-ye.cx,nz:-ye.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const w of[-1,1]){const x=(I,q,j,B,F,O,ne)=>xe(I,ye,q,j,w*Ee-Math.max(w*B,w*F),w*Ee-Math.min(w*B,w*F),ke+O,ke+ne);x(o.painted,m0,7.1,0,.045,0,.14),x(o.timberDark,2.24,3.96,0,.084,0,2.3),x(o.painted,2.18,4.02,0,.26,0,.095),x(o.terra,2.23,3.97,.08,.24,.095,.11);for(const I of[2.33,3.11]){x(o.timber,I,I+.76,.084,.11,.11,2.22);for(const[q,j]of[[.2,.86],[.97,2.13]])x(o.timberDark,I+.08,I+.68,.11,.132,q,j),x(o.timber,I+.11,I+.65,.132,.145,q+.035,j-.035)}for(const I of[3.02,3.16])x(o.ironB,I,I+.034,.11,.19,.92,.98);x(o.timberDark,5.13,5.91,0,.035,1,2.08);for(let I=0;I<18;I++)x(o.timber,5.16,5.88,.035,.056,1.04+.055*I,1.08+.055*I);x(o.terra,5.08,5.96,0,.13,.96,1)}}{const b=x0.find(I=>I.id==="miguel-inner"),G=b.pts[b.pts.length-2],P=b.pts[b.pts.length-1],L=$e(G,[P[0]-G[0],P[1]-G[1]]),K=Math.hypot(P[0]-G[0],P[1]-G[1]);z.push(nt(L,K-.6,2.6,0,3.6,.85,ke+2,.35));for(const I of[-1,1]){const q=(F,O,ne,J,N,V,te)=>xe(F,We,O,ne,I>0?J:-N,I>0?N:-J,ke+V,ke+te);q(o.painted,-.36,f0-.94,1.27,1.55,0,3.4),q(o.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const F of[1.14,1.85]){for(const[O,ne]of[[.12,.84],[.95,2.15]])q(o.timber,F,F+.65,1.18,1.2,O,ne);q(o.ironB,F+.53,F+.58,1.13,1.19,.89,.95)}q(o.painted,1.03,2.63,1.03,1.265,0,.08);const j=ce(We,f0-1,I*.54),B=ce(We,f0-1,I*1.7);a.push({p:j,q:B,n:[-We.ax,-We.az],top:3.28,base:2.48})}o.soffit.horizontal(P0(We,-.35,f0,-1.27,1.27),S0,!1),xe(o.painted,We,-.35,f0,-1.4,1.4,S0,S0+.24);for(const I of[2.55,7.35])co(o,We,I,S0);for(const I of[-1,1]){const q=1.27*I,j=Math.min(q,q-I*.05),B=Math.max(q,q-I*.05);xe(o.timberDark,We,6.35,7.26,j,B,ke,ke+2.14);for(let F=0;F<3;F++)xe(o.timber,We,6.43,7.18,j-.02,B+.02,ke+.16+F*.63,ke+.71+F*.63)}z.push(nt(We,f0-1.18,1.55,0,4,1.05,ke+1.68,.24));const oe=ce(L,K-.6,2.6),H=ce(L,K-.6,-2.6),he=H[0]-oe[0],se=H[1]-oe[1],w=Math.hypot(he,se),x=[he/w,se/w];Lt(o,{p:oe,d:x,n:[x[1],-x[0]],len:w,H:3.6})}const E=(b,G)=>{const[P,L]=_e(Xe,b,G);return P>-.95&&P<4.3&&L<0},$=(b,G)=>v1(h,b,G),fe=(b,G)=>l0(o0[1],b,G,.35)||l0(o0[2],b,G,.35)||l0(o0[3],b,G,.35)||l0(o0[0],b,G,.1);for(const b of x0){let G=0;for(let P=0;P+1<b.pts.length;P++){const L=b.pts[P],K=b.pts[P+1],oe=Math.hypot(K[0]-L[0],K[1]-L[1]),H=[(K[0]-L[0])/oe,(K[1]-L[1])/oe];for(const he of[-1,1]){const se=[-H[1]*he,H[0]*he],w=.3;let x=null,I=null;const q=B=>{if(x===null)return;const F=x,O=B,ne=L[0]+H[0]*((F+O)/2)+se[0]*(b.hw+.06),J=L[1]+H[1]*((F+O)/2)+se[1]*(b.hw+.06),N=L1(ne,J);if(b.id==="cervantes"&&P===2){const V=(ae,M,_)=>[L[0]+H[0]*ae+se[0]*M,_,L[1]+H[1]*ae+se[1]*M],te=[F,...F<a0&&O>a0?[a0]:[],O];for(let ae=1;ae<te.length;ae++){const M=te[ae-1],_=te[ae],Q=.18+ke*Math.min(1,M/a0),ie=.18+ke*Math.min(1,_/a0),re=he>0?.75:.87,pe=1.62-re;o.painted.quad(V(M,re,Q),V(M,pe,Q),V(_,pe,ie),V(_,re,ie)),o.painted.quad(V(M,re,0),V(M,re,Q),V(_,re,ie),V(_,re,0)),o.painted.quad(V(_,pe,0),V(_,pe,ie),V(M,pe,Q),V(M,pe,0))}x=null;return}o.painted.obox(ne,J,H[0],H[1],O-F,.12,0,N+.2),x=null},j=B=>{if(I===null)return;const F=I,O=B;if(O-F>.5){const ne=b.front+.13,J=L[0]+H[0]*((F+O)/2)+se[0]*ne,N=L[1]+H[1]*((F+O)/2)+se[1]*ne,V=b.id==="cervantes"&&vo(J,N)?mo([o.stucco.idx,o.painted.idx]):void 0,te=1.85;o.stucco.obox(J,N,H[0],H[1],O-F,.26,-.02,te),o.painted.obox(J,N,H[0],H[1],O-F+.02,.32,te,te+.06),o.painted.obox(J,N,H[0],H[1],O-F,.2,te+.06,te+.12),V==null||V();const ae=[L[0]+H[0]*F+se[0]*b.front,L[1]+H[1]*F+se[1]*b.front],M=[L[0]+H[0]*O+se[0]*b.front,L[1]+H[1]*O+se[1]*b.front];a.push({p:ae,q:M,n:[-se[0],-se[1]],top:te+.1})}I=null};for(let B=0;B<oe;B+=w){const F=B+w/2,O=L[0]+H[0]*F+se[0]*(b.hw+.06),ne=L[1]+H[1]*F+se[1]*(b.hw+.06);let J=!$(O,ne)&&!fe(O,ne);for(const Ye of x0)Ye!==b&&O0(Ye,O,ne).d<Ye.hw+.1&&(J=!1);for(const Ye of o0)l0(Ye,O,ne,.05)&&(J=!1);O>be.x0&&O<be.x1&&ne>be.z0&&ne<be.z1&&(J=!1);const N=b.id==="pool-link"||b.id==="elena-north"&&F<I1+8.8,V=b.id==="cervantes"&&he>0&&Math.abs(_e(c,O,ne)[0])<.72,te=b===_1||b===Fo&&(P>0||F>29.6||F<(he>0?18.6:10)),ae=b.id==="cervantes"&&he<0&&E(O,ne);(V||N||te||ae)&&(J=!1);const M=b.id==="cervantes"&&vo(O,ne);J&&!M&&x===null&&(x=B),(!J||M)&&q(B);const _=L[0]+H[0]*F+se[0]*(b.front+.15),Q=L[1]+H[1]*F+se[1]*(b.front+.15);let ie=!$(_,Q)&&!fe(_,Q)&&!ko(_,Q,.3);for(const Ye of x0)Ye!==b&&O0(Ye,_,Q).d<Ye.front+.05&&(ie=!1);Math.hypot(_+145.08,Q-52.69)<3.3&&(ie=!1),(te||ae||N||b.id==="elena-north"&&he>0&&F>33||b.id==="cervantes"&&he>0&&G+F>12.5)&&(ie=!1),ie&&I===null&&(I=B),ie||j(B);const re=(b.hw+.15+b.front)/2,pe=L[0]+H[0]*F+se[0]*re,ze=L[1]+H[1]*F+se[1]*re,[we,Ce]=_e(Xe,pe,ze);!(we>-.8&&we<4.2&&Ce<-.7&&Ce>-3)&&J&&!$(pe,ze)&&!ko(pe,ze,.1)&&Math.round(F/w)%2===0&&f.push({x:pe,z:ze,nx:se[0],nz:se[1],width:b.front-b.hw-.2,lane:b.id,s:G+F})}q(oe),j(oe)}G+=oe}}o.painted.obox((be.x0+be.x1)/2,be.z1+.1,1,0,be.x1-be.x0,.2,0,.5);const ue=(b,G,P=!0,L="")=>{if(!b.vertexCount)return;const K=new Le(b.build(),G);K.castShadow=P,K.receiveShadow=!0,K.name=L,t.add(K)};ue(e,j1(),!0,"eva-whitewash"),ue(o.stucco,n.stucco,!0,"stucco"),ue(o.painted,n.painted,!0,"painted"),ue(o.glass,n.glass,!1,"glass"),ue(o.timber,n.timber,!0,"timber"),ue(o.timberDark,n.timberDark,!0,"timberDark"),ue(o.ironG,n.ironGreen,!0,"ironG"),ue(o.ironB,n.ironBlack,!0,"ironB"),ue(o.terra,n.terracotta,!0,"terra"),ue(o.eaveClay,n.pot,!0,"eave-course"),ue(o.roof,n.roof,!0,"roof"),ue(o.soffit,n.painted,!1,"soffit"),ue(o.lantern,n.lanternPane,!1,"lantern"),ue(o.pane,n.lanternPane,!1,"lantern-panes");{const b=new uo(.032,12,8);for(const G of r){const P=new Le(b,n.bulb);P.position.set(G.x,G.y,G.z),P.scale.set(1,1.35,1),t.add(P)}}if(rt.length){const b=new Le($0(rt),n.ironBlack);b.castShadow=!0,b.receiveShadow=!0,b.name="lantern-iron",t.add(b)}if(gt.length){const b=new Le($0(gt),n.terracotta);b.castShadow=!0,b.receiveShadow=!0,b.name="tile-mouths",t.add(b)}ue(o.ceramic,n.ceramicBlue,!1,"ceramic"),ue(o.awning,n.awning,!0,"awnings"),ue(o.shutterG,n.timberGreen,!0,"shutters-green"),ue(o.coir,n.coir,!1,"doormats"),ue(o.hose,n.hose,!0,"hose"),ue(o.rubber,n.rubber,!1,"rubber");for(const[b,G]of z.entries()){const P=new Le(G,b<2?n.painted:n.stucco);P.castShadow=!0,P.receiveShadow=!0,t.add(P)}{const[b,G]=ce(De,u0/2,0),[P,L]=ce(Oe,n0/2,0),K=H=>Math.min(Math.hypot(H[0]-b,H[1]-G),Math.hypot(H[0]-P,H[1]-L)),oe=Ut.slice().sort((H,he)=>K(H)-K(he)).slice(0,24);ge.uStains.value.forEach((H,he)=>oe[he]?H.set(oe[he][0],oe[he][1],oe[he][2],oe[he][3]):H.set(0,0,0,0))}return{group:t,masses:h,lanterns:s,climbers:a,beds:f,signs:i,bulbs:r}}function ms(){return{stucco:a1(),stuccoWarm:a1(new me(1,.97,.92),"stuccoWarm"),painted:Ca(),glass:Ia(),timber:Et(new me(.3,.15,.07),"timber"),timberDark:Et(new me(.16,.085,.045),"timberDark"),timberBench:Et(new me(.11,.07,.045),"timberBench"),ironGreen:yo(new me(.035,.085,.055),"ironGreen"),ironBlack:yo(new me(.018,.018,.02),"ironBlack"),terracotta:Ra(),rubber:Ea(),roof:Ga(),leaves:ao("leaves",.72),bracts:ao("bracts",.6),fronds:ao("fronds",.5),bark:s1(),palmBark:s1(new me(.24,.19,.13),"palmbark"),pot:La(),ceramicBlue:Ht(null,new me(.55,.62,.78),"ceramicBlue"),ceramicWhite:Ht(null,new me(.8,.8,.76),"ceramicWhite"),coping:Fa(),steel:Wa(),water:Ua(),poolTile:Va(),awning:_a(),lantern:r1(7),lanternPane:Oa(),bulb:r1(55),foliageCore:ja(),brass:Na(),lawn:Fe({key:"elena-turf",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise2(wp.xz * 138.);
  float dry = smoothstep(0.36,0.77,fbm2(wp.xz*1.24)+0.15*(grain-0.52));
  s.albedo = mix(vec3(0.095,0.175,0.042),vec3(0.30,0.235,0.087),dry)*(0.68+0.58*grain);
  s.rough=0.94;
  s.height=grain*0.003;
  return s;
}`}),cushion:ot(new me(.72,.68,.6),"cushion"),lounger:ot(new me(.75,.74,.72),"loungerframe"),lifeRing:ot(new me(.75,.12,.06),"lifering"),lifeRingWhite:ot(new me(.8,.8,.78),"liferingw"),soil:ot(new me(.12,.08,.05),"soil"),timberGreen:Et(new me(.035,.11,.06),"timberGreen"),coir:Ba(),hose:ot(new me(.03,.22,.06),"hose"),soilMound:Ha()}}function w1(n,t,e,o){const r=new Re,s=new Re,a=new Re;a.horizontal(t,za);const f=t.map(([i,l],u)=>{const[h,p]=t[(u+t.length-1)%t.length],[d,y]=t[(u+1)%t.length],g=Math.hypot(y-p,d-h);return(m,k)=>[i+(y-p)*m/g,k,l-(d-h)*m/g]});let c=0;for(let i=0;i<t.length;i++){const l=(i+1)%t.length,u=f[i],h=f[l],p=c+Math.hypot(t[i][0]-t[l][0],t[i][1]-t[l][1]);s.quadUV(u(0,-.4),h(0,-.4),h(0,0),u(0,0),[c,-.4],[p,-.4],[p,0],[c,0]);const d=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let y=1;y<d.length;y++){const g=d[y-1],m=d[y];r.quadUV(u(...g),h(...g),h(...m),u(...m),[c,0],[p,0],[p,.03],[c,.03])}c=p}for(const[i,l,u]of[[s,e.poolTile,"mosaic"],[r,e.coping,"coping"],[a,e.water,"water"]]){const h=new Le(i.build(),l);h.name=o+"-"+u,h.receiveShadow=!0,h.castShadow=u==="coping",n.add(h)}}function gs(n){const t=new B0;t.name="pool-gardens";const e=[];w1(t,Lo,n,"north"),w1(t,Io,n,"middle");const o=[],r=(m,k=.022)=>{const S=new hn(m.map(A=>new ee(...A)));o.push(new dn(S,m.length*7,k,10,!1))},s=(m,k)=>{o.push(new z0(.055,.07,.028,16).translate(m,.014,k))};function a(m,k,S){const[A,z]=S,v=k[0]-m[0],T=k[1]-m[1],D=Math.hypot(v,T);for(const U of[-1,1]){const[R,W]=U<0?m:k,Y=A+v*U/2,X=z+T*U/2;s(R,W),r([[R,0,W],[R,.59,W],[(R+Y)/2,.79,(W+X)/2],[Y,.56,X],[Y,-.96,X]]),e.push({x:R,z:W,r:.09})}for(const U of[-.12,-.44,-.76])o.push(new bt(D,.028,.1).rotateY(-Math.atan2(T,v)).translate(A,U,z))}a([-178.11,23.3],[-177.61,23.28],[-177.88,22.37]),a([-172.45,17.46],[-172,17.43],[-172.72,16.35]),a([-134.86,92.71],[-134.94,92.21],[-134.17,92.55]);for(const[m,k,S,A]of[[-179.26,17.59,.44,.898],[-125.17,87.38,.25,.968]])for(const z of[-.35,.35]){const v=(D,U)=>[m+D*S-z*A,U,k+D*A+z*S],T=v(-.35,0);s(T[0],T[2]),r([T,v(-.35,.68),v(-.21,.86),v(.12,.8),v(.95,.39),v(1.11,.21),v(1.11,-.74)]),e.push({x:T[0],z:T[2],r:.08})}for(const m of[90.21,90.59])s(-121.7,m),r([[-121.7,0,m],[-121.7,1.8,m],[-121.7-.03,1.99,m],[-121.7-.19,2.13,m],[-121.7-.33,2.13,m],[-121.7-.36,2.09,m]],.024),o.push(new z0(.031,.068,.046,20).translate(-121.7-.36,2.07,m)),o.push(new z0(.027,.03,.07,16).rotateZ(Math.PI/2).translate(-121.7-.041,1.04,m)),e.push({x:-121.7,z:m,r:.07});const f=new Re;f.box(-136.69,0,92.81,-136.31,.006,93.19);const c=new z0(.14,.14,.008,48).translate(-135.1,.004,93.7),i=new Le($0([f.build(),c]),n.coping);i.receiveShadow=!0,t.add(i);const l=new z0(.15,.15,.006,48).translate(-136.5,.009,93),u=new z0(.012,.012,.003,12).translate(-135.02,.009,93.7),h=new Le($0([l,u]),n.ironBlack);h.receiveShadow=!0,t.add(h);for(const m of[.054,.079,.104,.129])o.push(new Tt(m,.004,6,48).rotateX(Math.PI/2).translate(-136.5,.013,93));for(let m=0;m<4;m++)o.push(new bt(.27,.005,.008).rotateY(m*Math.PI/4).translate(-136.5,.014,93));o.push(new z0(.042,.042,.01,24).translate(-136.5,.015,93));const p=[],d=[];for(const[m,k]of[[-181.36,16],[-170.94,16.86],[-178.35,24.68],[-121.37,89.15],[-135.77,95.35]]){const S=Math.atan2((k>80?-128.57:-176.66)-m,(k>80?91.95:20.09)-k);s(m,k),o.push(new z0(.025,.031,1.23,12).translate(m,.615,k));const A=z=>z.translate(0,0,.104).rotateY(S).translate(m,.92,k);o.push(new bt(.042,.04,.21).rotateY(S).translate(m+.08*Math.sin(S),1.135,k+.08*Math.cos(S))),p.push(A(new Tt(.287,.064,14,56)));for(let z=0;z<4;z++)d.push(A(new Tt(.287,.066,14,6,.32).rotateZ(z*Math.PI/2-.16))),d.push(A(new Tt(.351,.006,6,16,Math.PI/2).rotateZ(z*Math.PI/2)));e.push({x:m,z:k,r:.13})}for(const[m,k]of[[o,n.steel],[p,n.lifeRing],[d,n.lifeRingWhite]]){const S=new Le($0(m),k);S.castShadow=S.receiveShadow=!0,t.add(S)}const y=new Re,g=new Re;y.box(-.55,0,-.45,.55,.51,.45),y.box(-.575,.51,-.475,.575,.57,.475);for(const m of[-1,1]){const k=m*.265;g.box(k-.235,.048,.45,k+.235,.477,.454);for(let S=0;S<10;S++)y.box(k-.228,.062+.04*S,.454,k+.228,.09+.04*S,.472);g.box(k-.02,.38,.471,k+.02,.42,.485)}for(const[m,k]of[[y,n.painted],[g,n.ironBlack]]){const S=new Le(m.build(),k);S.position.set(-171.28,0,19.6),S.rotation.y=40.1*Math.PI/180,S.castShadow=S.receiveShadow=!0,t.add(S)}return e.push({x:-171.28,z:19.6,r:.72}),{group:t,obstacles:e}}function ws(n,t){const o=Math.max(96,Math.round(512/t*.22)),r=document.createElement("canvas");r.width=512,r.height=o;const s=r.getContext("2d");s.fillStyle="#e9e6dc",s.fillRect(0,0,512,o);const a=Math.max(1,Math.round(t/.15));s.strokeStyle="rgba(120,120,110,0.55)",s.lineWidth=2;for(let c=1;c<a;c++)s.beginPath(),s.moveTo(c/a*512,0),s.lineTo(c/a*512,o),s.stroke();if(s.strokeStyle="#1d3f8f",s.lineWidth=o*.06,s.strokeRect(o*.07,o*.07,512-o*.14,o-o*.14),s.fillStyle="#1d3f8f",s.font="600 "+Math.round(o*.5)+"px Georgia, 'Times New Roman', serif",s.textAlign="center",s.textBaseline="middle",s.fillText(n,512/2,o*.54,512*.86),n==="CALLE ELENA 18 36"){s.clearRect(0,0,512,o);let c=0;for(const i of n.split(" ")){const l=i.length*34;s.fillStyle="#14181e",s.fillRect(c,15,l,66),s.fillStyle="#faf9ed",s.font="bold 44px Georgia, serif",s.fillText(i,c+l/2,50,l-6),c+=l+12}}if(n==="CALLE DE ELENA"||n==="CALLE MIGUEL 1 19"){const c=n.includes("MIGUEL"),i=512/n.length;s.clearRect(0,0,512,o),s.font="bold "+Math.round(o*.81)+"px Georgia, serif",[...n].forEach((l,u)=>{l!==" "&&(s.fillStyle=c?"#181923":"#fffced",s.fillRect(u*i+1,0,i-2,o),s.fillStyle=c?"#fffced":"#171827",s.fillText(l,(u+.5)*i,o*.54,i-5))})}const f=new qo(r);return f.colorSpace=z1,f.anisotropy=4,f}function Ft(n,t=18){return new T1(n.map(([e,o])=>new Je(e,o)),t)}function xs(n,t){const e=new B0;e.name="props";const o=[],r=[];for(const l of t.signs){const u=l.text.length<=3?.18:.22,h=new A1(l.w,u),p=Ht(ws(l.text,l.w),new me(.8,.8,.76),"sign-"+l.text.replace(/\s/g,"")),d=new Le(h,p);d.position.set(l.x+l.nx*.012,l.y,l.z+l.nz*.012),d.lookAt(l.x+l.nx,l.y,l.z+l.nz),e.add(d)}const s=Ft([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),a=Ft([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),f=Ft([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),c=Ft([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),i=(l,u,h,p,d="none",y=!1)=>{const g=new Le(y?f:p?s:a,y?n.ceramicBlue:n.pot);g.position.set(l,u+.03,h);const m=new Le(c,n.pot);m.position.set(l,u,h),m.scale.setScalar(p?1:.7),m.receiveShadow=!0,e.add(m),g.rotation.y=l*3.1,g.castShadow=!0,g.receiveShadow=!0,e.add(g);const k=p?.5:y?.55:.31;o.push({x:l,y:u+k+(p?.45:.26),z:h,r:p?.48:.28,n:p?520:180,flower:d}),r.push({x:l,z:h,r:p?.38:.25})};for(const l of[-1,1]){const[u,h]=ce(De,8.25,l);i(u,Se,h,!0)}for(const[l,u]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[h,p]=ce(De,l,u);i(h,Se,p,!1);for(let d=0;d<3;d++){const[y,g]=ce(De,l+.24*d,u);o.push({x:y,y:Se+.81+d*.23+(u>0?.12:0),z:g,r:.34+.03*d,n:235})}}for(const[l,u,h]of[[1.78,-Ee+.35,!0],[1.68,Ee-.35,!0],[5.6,-Ee+.3,!1]]){const[p,d]=ce(Oe,l,u);i(p,ke,d,h,"none",!h)}for(const l of[-1,1]){const[u,h]=ce(We,f0-1.72,l*.86);i(u,ke,h,!1,"red")}for(const[l,u]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])i(l,0,u,!1,"red");{const l=new Re,[u,h]=ce(Oe,5.75,Ee-.28),p=Oe.ax,d=Oe.az;for(let g=-2;g<=2;g++)l.obox(u+Oe.cx*g*.082,h+Oe.cz*g*.082,p,d,1.5,.074,.42,.46);for(const g of[.55,.67,.79])l.obox(u+Oe.cx*.17,h+Oe.cz*.17,p,d,1.5,.045,g,g+.105);for(const g of[-.65,.65])l.obox(u+p*g,h+d*g,p,d,.06,.4,0,.42),l.obox(u+p*g+Oe.cx*.17,h+d*g+Oe.cz*.17,p,d,.05,.05,.42,.9);const y=new Le(l.build().translate(0,ke,0),n.timberBench);y.castShadow=!0,y.receiveShadow=!0,e.add(y),r.push({x:u+p*.5,z:h+d*.5,r:.35},{x:u-p*.5,z:h-d*.5,r:.35})}return{group:e,balls:o,obstacles:r}}const bs=`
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
}`,ys=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function Ss(n){const t=new B0;t.name="motes";const e=[];for(const r of n){const s=new Float32Array(r.n*3),a=new Float32Array(r.n*4);for(let d=0;d<r.n;d++)a[d*4]=Math.random(),a[d*4+1]=Math.random(),a[d*4+2]=Math.random(),a[d*4+3]=Math.random();const f=new C0;f.setAttribute("position",new Uo(s,3)),f.setAttribute("aSeed",new Uo(a,4));const c=r.a1-r.a0,i=r.c1-r.c0,l=new Co({vertexShader:bs,fragmentShader:ys,uniforms:{uTime:ge.uTime,uSunColor:ge.uSunColor,tShadow:{value:null},uShadowMat:{value:new T0},uBoxMin:{value:new ee(0,r.y0,0)},uBoxSize:{value:new ee(c,r.y1-r.y0,i)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:pn,depthWrite:!1,transparent:!0}),u=new vn(f,l);u.frustumCulled=!1;const[h,p]=ce(r.f,r.a0,r.c0);u.matrixAutoUpdate=!1,u.matrix.makeBasis(new ee(r.f.ax,0,r.f.az),new ee(0,1,0),new ee(r.f.cx,0,r.f.cz)),u.matrix.setPosition(h,0,p),u.renderOrder=20,t.add(u),e.push(l)}return{group:t,bind:(r,s)=>{const a=r.shadow.map;for(const f of e)f.uniforms.tShadow.value=a?a.texture:null,f.uniforms.uShadowMat.value.copy(r.shadow.matrix),f.uniforms.uPx.value=s,f.uniforms.uBias.value=Math.abs(r.shadow.bias)*1.5+3e-4,f.visible=!!a}}}const H0=[];async function Ms(n,t,e){const o=new B0;o.name="world";const r=ms(),s=()=>new Promise(E=>setTimeout(E,0));t(.05,"Laying the terracotta");const a=()=>new k0,f=E=>({value:new k0(E.ox,E.oz,E.ax,E.az)}),c={uEva:f(L0),uSouth:f(g0),uGateway:{value:new k0(He.ox,He.oz,He.ax,He.az)},uLaneA:{value:Array.from({length:16},a)},uLaneB:{value:Array.from({length:16},a)},uRectA:{value:Array.from({length:8},a)},uRectB:{value:Array.from({length:8},a)},uRectC:{value:Array.from({length:8},a)},uMatA:{value:Array.from({length:4},a)},uDeck:{value:new k0(be.x0,be.x1,be.z0,be.z1)}};let i=0;for(const E of x0){let $=0;for(let fe=0;fe+1<E.pts.length&&i<c.uLaneA.value.length;fe++){const ue=E.pts[fe],b=E.pts[fe+1];c.uLaneA.value[i].set(ue[0],ue[1],b[0],b[1]),c.uLaneB.value[i].set(E.hw,E.front,$,E.kind),$+=Math.hypot(b[0]-ue[0],b[1]-ue[1]),i++}}o0.forEach((E,$)=>{c.uRectA.value[$].set(E.f.ox,E.f.oz,E.f.ax,E.f.az),c.uRectB.value[$].set(E.a0,E.a1,E.c0,E.c1),c.uRectC.value[$].set(E.kind,E.y,0,0)}),H0.length=0;{const{along:E,across:$}=h0.pebbleMat,[fe,ue]=ce(De,(E[0]+E[1])/2,($[0]+$[1])/2);H0.push([fe,ue,(E[1]-E[0])/2,Math.atan2(De.az,De.ax)]);const[b,G]=ce(We,4.85,0);H0.push([b,G,.76,Math.atan2(We.az,We.ax)]);const[P,L]=ce(Oe,4.9,0);H0.push([P,L,.8,Math.atan2(Oe.az,Oe.ax)])}H0.forEach((E,$)=>c.uMatA.value[$].set(E[0],E[1],E[2],E[3]));const l=qa(c),u=new Le(new A1(170,170).rotateX(-Math.PI/2),l);u.position.set(-160,0,50),u.receiveShadow=!0,u.name="ground",o.add(u);{const E=new C0,$=[[1,u0,-Me,.12],[h0.level.rampLength,u0,.12,Me],[u0,Be.a1,-Be.hw,Be.hw],[t0.a0,t0.a1+.3,-1.7,t0.hw]],fe=[],ue=[];for(const[P,L,K,oe]of $){const H=fe.length/3;for(const[he,se]of[[P,K],[L,K],[L,oe],[P,oe]]){const[w,x]=ce(De,he,se);fe.push(w,Se,x)}ue.push(H,H+2,H+1,H,H+3,H+2)}if(E.setAttribute("position",new Ve(fe,3)),E.setAttribute("normal",new Ve(fe.map((P,L)=>L%3===1?1:0),3)),E.setAttribute("uv",new Ve(new Array(fe.length/3*2).fill(0),2)),E.setIndex(ue),E.computeVertexNormals(),E.getAttribute("normal").getY(0)<0){for(let P=0;P<ue.length;P+=3)[ue[P+1],ue[P+2]]=[ue[P+2],ue[P+1]];E.setIndex(ue),E.computeVertexNormals()}const G=new Le(E,l);G.receiveShadow=!0,o.add(G)}await s();const h=new Re,p=(E,$,fe,ue,b,G,P=G)=>{const L=(K,oe,H)=>{const[he,se]=ce(E,K,oe);return[he,H,se]};h.quad(L($,ue,G),L($,b,G),L(fe,b,P),L(fe,ue,P))},d=-1.046;p(Xe,0,a0,d,.02,0,ke);const[y,g]=ce(Xe,0,d),[m,k]=ce(Xe,a0,d),S=[-Xe.cx,0,-Xe.cz];h.tri(h.vertex([y,0,g],S,0,0),h.vertex([m,ke,k],S,a0,ke),h.vertex([m,0,k],S,a0,0)),V0.forEach((E,$)=>p(Xe,E,V0[$+1]??a0,.02,.77,ke*($+1)/V0.length)),o.add(Ka(r,l)),p(Xe,a0,R1,-1.12,1.12,ke);const A=(E,$=!1)=>{const fe=P=>_e(Xe,...ce(Oe,P,E))[1],ue=$?n0:(-1.12-fe(0))/(fe(1)-fe(0)),[b,G]=ce(Oe,ue,E);return[b,ke+($?.001:0),G]};h.quad(A(-Ee),A(Ee),A(Ee,!0),A(-Ee,!0)),p(L0,0,Ie.end,-.64,Ie.across[0],0,.5),Ie.risers.forEach((E,$)=>p(L0,E,Ie.risers[$+1]??Ie.end,Ie.across[0],Ie.across[1],.5*($+1)/Ie.risers.length));const z=x0.find(E=>E.id==="miguel-inner");for(let E=1;E<z.pts.length;E++){const[$,fe]=z.pts[E-1],[ue,b]=z.pts[E],G=$e([$,fe],[ue-$,b-fe]);p(G,-.07,Math.hypot(ue-$,b-fe)+.07,-1.15,1.15,ke+5e-4*E)}const v=(E,$)=>{const[fe,ue]=ce(We,-.35,E);if($)return[fe,ke+.002,ue];const G=(-1.5-_e(Qe,fe,ue)[1])/(We.ax*Qe.cx+We.az*Qe.cz);return[fe+We.ax*G,ke,ue+We.az*G]};h.quad(v(-1.27,!0),v(1.27,!0),v(1.27,!1),v(-1.27,!1));const T=new Le(h.build(),l);T.receiveShadow=!0,T.name="cervantes-upper-lane",o.add(T),t(.2,"Raising the walls");const D=vs(r);D.signs.push(...Dn),o.add(D.group),o.add(es(r,e.foliageDensity)),await s(),t(.45,"Filling the pools");const U=gs(r);o.add(U.group);const R=xs(r,D);o.add(R.group),await s();const W=[...U.obstacles,...R.obstacles],Y=(E,$)=>{const[fe,ue]=_e(De,E,$);if(fe>=Be.a1-.34&&fe<=t0.a1&&Math.abs(ue)<t0.hw)return!1;const b=fe>u0-.55?1.15:Me;let G=fe>=-1.38&&fe<Be.a1-.34&&Math.abs(ue)<b-.22;if(wo(fe,ue,.22)&&(G=!0),fe>=0&&fe<Be.a1&&Math.abs(ue)<Me&&!G)return!1;for(const q of x0){const j=O0(q,E,$);j.d<=q.hw-.05&&j.s>=q.walk[0]&&j.s<=q.walk[1]&&(G=!0)}if(!G)for(const q of o0)l0(q,E,$,-.22)&&(G=!0);!G&&E>be.x0+.25&&E<be.x1&&$>be.z0+.25&&$<be.z1-.25&&(G=!0),!G&&E>-137.65&&E<-119.7&&$>85.8&&$<99.3&&(G=go(E,$)||E>-137.58+Math.max(0,$-89.43)*.45&&E<-121&&$>86.3&&$<98);const[P,L]=_e($t,E,$);P>=-.56&&P<4.28&&Math.abs(L)<.31&&(G=!0);const[K,oe]=_e(L0,E,$);if(K>=0&&K<Ie.end&&(oe<-.6||oe>Ie.across[1])&&Math.abs(oe)<1.4||K>2.4&&K<3.7&&Math.abs(oe)>.61&&Math.abs(oe)<1.4||(G=zn(E,$)??G,ma(E,$)||!G&&!pa(E,$))||$>89&&$<101&&E<-134&&E>-140&&(_0(E,$,Mo)||yn(E,$,Mo)<.22))return!1;const[H,he]=_e(We,E,$);if(H>f0-1.39&&H<f0-.78&&Math.abs(he)>.8&&Math.abs(he)<1.8||H>-.78&&H<.1&&Math.abs(he)>.63&&Math.abs(he)<1.9)return!1;const[se,w]=_e(He,E,$);if(se>-1&&se<.4&&Math.abs(w)>.51&&Math.abs(w)<3.9)return!1;const[x,I]=_e(Oe,E,$);if(Math.abs(x-n0+.15)<.36&&Math.abs(I)>.9&&Math.abs(I)<Ee+.3||x>m0-.48&&x<m0+.15&&Math.abs(I)>1.14&&Math.abs(I)<1.94||ba(E,$,.38)||xa(E,$,.38))return!1;for(const q of W)if(Math.hypot(E-q.x,$-q.z)<q.r+.2)return!1;return!0};t(.6,"Training the bougainvillea");const X=ss(r,D,e.foliageDensity,(E,$,fe)=>ko(E,$,fe),R.balls);o.add(X.group);for(const E of X.obstacles)W.push(E);await s();const le=[];for(const E of D.lanterns.filter($=>$.hanging)){const $=new mn(16761993,1.3,6.5,2);$.position.set(E.x,E.y-.9,E.z),$.castShadow=!1,o.add($),le.push($)}const de=[];{const[E,$]=ce(De,u0/2,0);de.push([E,$,De.ax,De.az,u0/2,Me,St,2.4]);const[fe,ue]=ce(Oe,(n0+m0)/2,0),[b,G]=ce(We,f0/2,0);de.push([b,G,We.ax,We.az,f0/2,1.27,S0,1.5]),de.push([fe,ue,Oe.ax,Oe.az,(n0-m0)/2,Ee,S0,2.2])}de.forEach((E,$)=>{ge.uCoverA.value[$].set(E[0],E[1],E[2],E[3]),ge.uCoverB.value[$].set(E[4],E[5],E[6],E[7])});const ve=de.map(E=>({cx:E[0],cz:E[1],ax:E[2],az:E[3],halfLen:E[4]+1.2,halfWidth:E[5]+.2,height:E[6]+.2,density:.2}));{const E=Be.a0,$=t0.a1,[fe,ue]=ce(De,(E+$)/2,0);ve.push({cx:fe,cz:ue,ax:De.ax,az:De.az,halfLen:($-E)/2,halfWidth:Be.hw+.2,height:3.6,density:.18})}const Pe=(E,$)=>{for(const fe of de){const ue=E-fe[0],b=$-fe[1],G=ue*fe[2]+b*fe[3],P=-ue*fe[3]+b*fe[2];if(Math.abs(G)<fe[4]&&Math.abs(P)<fe[5]+.1)return Math.min(1,(fe[4]-Math.abs(G))/2)}return 0},Ae=(E,$)=>{for(const b of H0){const G=E-b[0],P=$-b[1],L=Math.cos(b[3]),K=Math.sin(b[3]);if(Math.abs(L*G+K*P)<b[2]&&Math.abs(-K*G+L*P)<(b===H0[0]?.6:b[2]*.86))return"pebble"}const[fe,ue]=_e(De,E,$);if(wo(fe,ue)&&Math.abs(ue)>Me)return"tile";if(fe>0&&fe<1.65&&ue>.12&&ue<Me)return"rubber";for(const b of o0)if(l0(b,E,$)&&b.kind===2)return"glaze";if(go(E,$)||$>85&&E>-139)return"deck";for(const b of x0)if(O0(b,E,$).d<b.hw&&b.kind===2)return"glaze";return"tile"},ye=Ss([{f:De,a0:.2,a1:u0,c0:-Me+.05,c1:Me-.05,y0:Se+.1,y1:St-.1,n:1400},{f:De,a0:u0,a1:t0.a1,c0:-1.7,c1:t0.hw,y0:Se+.1,y1:3.3,n:1600}]);o.add(ye.group),n.add(o),t(1,"Ready");const Ne=[...X.emitters,{x:bo[0],z:bo[1],kind:"pool"},{x:xo[0],z:xo[1],kind:"pool"}];return{group:o,mats:r,arch:D,walkable:Y,groundY:L1,surfaceAt:Ae,coverAt:Pe,airs:ve,lights:le,emitters:Ne,motes:ye}}class ks{constructor(t){Z(this,"x",0);Z(this,"z",0);Z(this,"yaw",0);Z(this,"pitch",0);Z(this,"eye",1.62);Z(this,"y",0);Z(this,"vx",0);Z(this,"vz",0);Z(this,"phase",0);Z(this,"crouchT",0);Z(this,"yawVel",0);Z(this,"dip",0);Z(this,"lastGround",0);Z(this,"onStep",null);Z(this,"speed",0);this.env=t}teleport(t,e,o,r,s){this.x=t,this.z=e,this.yaw=o*Math.PI/180,this.pitch=r*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(t,e),this.y=s!==void 0?s-this.eye:this.lastGround}update(t,e,o){var S;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(t,.001)*.15;const r=e.crouch?1:0;this.crouchT+=(r-this.crouchT)*Math.min(1,t*8);const s=e.crouch?.75:e.run?2.7:1.4,a=Math.sin(this.yaw),f=-Math.cos(this.yaw),c=Math.cos(this.yaw),i=Math.sin(this.yaw);let l=a*e.move.y+c*e.move.x,u=f*e.move.y+i*e.move.x;const h=Math.hypot(l,u);h>1&&(l/=h,u/=h);const p=l*s,d=u*s,y=h>.01?7:9;this.vx+=(p-this.vx)*Math.min(1,t*y),this.vz+=(d-this.vz)*Math.min(1,t*y);const g=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*t/.08));for(let A=0;A<g;A++){const z=this.vx*t/g,v=this.vz*t/g,T=this.x+z,D=this.z+v;this.env.walkable(T,D)?(this.x=T,this.z=D):this.env.walkable(T,this.z)?(this.x=T,this.vz*=.5):this.env.walkable(this.x,D)?(this.z=D,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}this.speed=Math.hypot(this.vx,this.vz);const m=this.env.groundY(this.x,this.z);Math.abs(m-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=m,this.y+=(m-this.y)*Math.min(1,t*10),this.dip*=Math.exp(-t*7);const k=this.phase;this.phase+=this.speed*t*(e.run?2.15:2.6),Math.floor(k/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((S=this.onStep)==null||S.call(this,this.speed))}apply(t,e,o){const r=this.eye-(this.eye-1.05)*this.crouchT,s=e,a=Math.min(1,this.speed/2.7),f=Math.abs(Math.sin(this.phase))*(.022+.03*a)*s*Math.min(1,this.speed/.6),c=Math.sin(this.phase)*.012*s*Math.min(1,this.speed/.6),i=Math.sin(o*1.6)*.004*s,l=Math.cos(this.yaw),u=Math.sin(this.yaw);t.position.set(this.x+l*c,this.y+r+f+i-this.dip*s,this.z+u*c),t.rotation.order="YXZ";const h=gn.clamp(-this.yawVel*.012,-.05,.05)*s+Math.sin(this.phase*.5)*.004*s*a;t.rotation.set(this.pitch+Math.sin(o*.9)*.002*s,-this.yaw,h)}}function x1(n,t,e=!1){const o=Math.floor(n.sampleRate*t),r=n.createBuffer(2,o,n.sampleRate);for(let s=0;s<2;s++){const a=r.getChannelData(s);let f=0,c=0,i=0;for(let l=0;l<o;l++){const u=Math.random()*2-1;e?(f=.99765*f+u*.099,c=.963*c+u*.2965,i=.57*i+u*1.0526,a[l]=(f+c+i+u*.1848)*.18):a[l]=u}}return r}function b1(n,t,e){const o=Math.floor(n.sampleRate*t),r=n.createBuffer(2,o,n.sampleRate);for(let s=0;s<2;s++){const a=r.getChannelData(s);for(let f=0;f<o;f++){const c=f/n.sampleRate;a[f]=(Math.random()*2-1)*Math.pow(1-c/t,3)*.5}for(const f of e){const c=Math.floor((f+s*.0031)*n.sampleRate);c<o&&(a[c]+=.6*(1-f/t))}}return r}class zs{constructor(t){Z(this,"ctx",null);Z(this,"master");Z(this,"dry");Z(this,"wetIn");Z(this,"wetOut");Z(this,"passageSend");Z(this,"courtSend");Z(this,"noise");Z(this,"pink");Z(this,"cicadas",[]);Z(this,"pools");Z(this,"poolGain");Z(this,"poolPanner");Z(this,"outside");Z(this,"nextSong",0);Z(this,"nextVoice",0);Z(this,"birds");Z(this,"whistle");Z(this,"enabled",!0);this.pools=t.filter(e=>e.kind==="pool"),this.birds=t.filter(e=>e.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e,e.resume(),this.noise=x1(e,3),this.pink=x1(e,6,!0);const o=e.createBiquadFilter();o.type="highpass",o.frequency.value=36;const r=e.createDynamicsCompressor();r.threshold.value=-18,r.ratio.value=3,this.master=e.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,e.currentTime,.18),this.master.connect(o).connect(r).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.outside=e.createGain(),this.outside.connect(this.dry),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const s=e.createConvolver();s.buffer=b1(e,.75,[.009,.018,.027,.041,.055]);const a=e.createConvolver();a.buffer=b1(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(s).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(a).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(t){t&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=t,this.ctx&&this.master.gain.setTargetAtTime(t?.9:0,this.ctx.currentTime,.1)}loop(t,e=1){const o=this.ctx.createBufferSource();return o.buffer=t,o.loop=!0,o.playbackRate.value=e,o.loopStart=Math.random()*.5,o.start(0,Math.random()*t.duration),o}panner(t,e,o,r=3,s=1.2){const a=this.ctx.createPanner();return a.panningModel="HRTF",a.distanceModel="inverse",a.refDistance=r,a.rolloffFactor=s,a.positionX.value=t,a.positionY.value=e,a.positionZ.value=o,a}beds(){const t=this.ctx;{const r=this.loop(this.pink,1),s=t.createBiquadFilter();s.type="bandpass",s.frequency.value=1400,s.Q.value=.4;const a=t.createGain();a.gain.value=.016;const f=t.createOscillator();f.frequency.value=.07;const c=t.createGain();c.gain.value=.009,f.connect(c).connect(a.gain),f.start(),r.connect(s).connect(a).connect(this.outside)}for(const[r,s,a]of[[-214,8.3,.67],[-75,11.8,.84]]){const f=t.createBiquadFilter();f.type="lowpass",f.frequency.value=750,f.Q.value=-3;const c=t.createGain();c.gain.value=.037;const i=t.createOscillator();i.frequency.value=1/s;const l=t.createGain();l.gain.value=.022,i.connect(l).connect(c.gain);const u=t.createGain();u.gain.value=420,i.connect(u).connect(f.frequency),i.start(),this.loop(this.pink,a).connect(f).connect(c).connect(this.panner(r,0,250,85,.35)).connect(this.outside)}const e=this.birds,o=[];for(const r of e)o.every(s=>Math.hypot(s.x-r.x,s.z-r.z)>12)&&o.push(r);for(const r of o.slice(0,7)){const s=this.loop(this.noise,1),a=t.createBiquadFilter();a.type="bandpass",a.frequency.value=4200+Math.random()*2500,a.Q.value=6;const f=t.createGain();f.gain.value=0;const c=t.createOscillator();c.type="square",c.frequency.value=55+Math.random()*60;const i=t.createGain();i.gain.value=.5,c.connect(i).connect(f.gain),c.start();const l=t.createGain();l.gain.value=0;const u=this.panner(r.x,3.5,r.z,2.5,1.4);s.connect(a).connect(f).connect(l).connect(u),u.connect(this.dry),u.connect(this.wetIn),this.cicadas.push({g:l,p:u,x:r.x,z:r.z})}{const r=this.loop(this.noise,.5),s=t.createBiquadFilter();s.type="bandpass",s.frequency.value=600,s.Q.value=3,this.poolGain=t.createGain(),this.poolGain.gain.value=0;const a=t.createOscillator();a.frequency.value=.6;const f=t.createGain();f.gain.value=300,a.connect(f).connect(s.frequency),a.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),r.connect(s).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=t.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=t.currentTime+.65}song(t,e){const o=this.ctx,r=this.nextVoice;this.nextVoice=1-r;const s=this.birds.filter(u=>{const h=Math.hypot(t-u.x,e-u.z);return h>5&&h<17}),a=s[Math.floor(Math.random()*s.length)]??this.birds[0];if(!a){this.nextSong=1/0;return}const f=this.panner(a.x,4.4,a.z,8,.65);f.connect(this.outside);const c=.91+Math.random()*.18;let i=o.currentTime+.04;const l=(u,h,p,d,y)=>{const g=o.createOscillator();g.setPeriodicWave(this.whistle);const m=u*(.9+Math.random()*.2);g.frequency.setValueAtTime(h*c,i),g.frequency.exponentialRampToValueAtTime(p*c,i+m*.32),g.frequency.exponentialRampToValueAtTime(d*c,i+m*.86),g.frequency.exponentialRampToValueAtTime(d*c*.92,i+m);const k=o.createGain();k.gain.setValueAtTime(0,i);const S=y*(2+Math.random()*.5);k.gain.linearRampToValueAtTime(S,i+.012),k.gain.exponentialRampToValueAtTime(S*.65,i+m*.62),k.gain.linearRampToValueAtTime(0,i+m),g.connect(k).connect(f),g.start(i),g.stop(i+m),i+=m+.008+Math.random()*.014};if(!r)l(.19,1740,2310,2100,.021),l(.1,2040,1790,1590,.016),i+=.08+Math.random()*.12,l(.13,1470,1690,2590,.019),Math.random()<.7&&l(.15,2610,2490,1780,.014);else{l(.095,2980,3550,2460,.012),i+=.1;const u=3+Math.floor(Math.random()*4);for(let h=0;h<u;h++){const p=3420-h*95;l(.062,p,p*1.15,p*.75,.012-h*.001)}}this.nextSong=i+2.2+Math.random()*4.8}step(t,e,o){if(!this.ctx||!this.enabled)return;const r=this.ctx,s=r.currentTime,a=r.createBufferSource();a.buffer=this.noise;const f=r.createBiquadFilter(),c=r.createBiquadFilter(),i=r.createGain(),l=(o?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);let u=.06;switch(t){case"glaze":f.type="bandpass",f.frequency.value=3200,f.Q.value=1.5,u=.09;break;case"pebble":f.type="bandpass",f.frequency.value=2200,f.Q.value=.6,u=.12;break;case"rubber":f.type="lowpass",f.frequency.value=320,f.Q.value=.7,u=.08;break;case"deck":f.type="bandpass",f.frequency.value=1500,f.Q.value=1,u=.05;break;default:f.type="bandpass",f.frequency.value=2400,f.Q.value=1.1,u=.06}if(c.type="peaking",c.frequency.value=350,c.gain.value=8,i.gain.setValueAtTime(0,s),i.gain.linearRampToValueAtTime(.32*l,s+.004),i.gain.exponentialRampToValueAtTime(.001,s+u),a.playbackRate.value=.94+Math.random()*.12,a.connect(f).connect(c).connect(i),i.connect(this.dry),i.connect(this.wetIn),a.start(s,Math.random()*2,u+.02),t==="pebble")for(let h=1;h<3;h++){const p=r.createBufferSource();p.buffer=this.noise;const d=r.createGain();d.gain.setValueAtTime(0,s+h*.025),d.gain.linearRampToValueAtTime(.12*l,s+h*.025+.003),d.gain.exponentialRampToValueAtTime(.001,s+h*.025+.04),p.connect(f),p.connect(d).connect(this.dry),p.start(s+h*.025,Math.random()*2,.05)}}update(t,e,o,r,s,a){if(!this.ctx)return;const f=this.ctx,c=f.listener,i=f.currentTime;c.positionX&&(c.positionX.setTargetAtTime(t,i,.05),c.positionY.setTargetAtTime(e,i,.05),c.positionZ.setTargetAtTime(o,i,.05),c.forwardX.setTargetAtTime(Math.sin(r),i,.05),c.forwardY.value=0,c.forwardZ.setTargetAtTime(-Math.cos(r),i,.05),c.upX.value=0,c.upY.value=1,c.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*s,i,.3),this.courtSend.gain.setTargetAtTime(.25*(1-s),i,.3),this.cicadas.forEach((h,p)=>{const d=Math.max(0,Math.sin(a*(.09+p*.013)+p*2.1));h.g.gain.setTargetAtTime(.019*d*d*(1-.6*s),i,.5)});let l=1/0,u;for(const h of this.pools){const p=Math.hypot(t-h.x,o-h.z);p<l&&(l=p,u=h)}u&&(this.poolPanner.positionX.value=u.x,this.poolPanner.positionZ.value=u.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-l/14),i,.4),this.outside.gain.setTargetAtTime(1-s*.59,i,.32),this.enabled&&i>=this.nextSong&&this.song(t,o)}}ia();const qe=n=>document.getElementById(n);function dt(n,t){qe("loader-bar").style.width=Math.round(n*100)+"%",qe("loader-text").textContent=t}function To(n){const t=qe("fatal");t.hidden=!1,t.innerHTML="<div><h2>The pilot cannot start</h2><p>"+n+"</p></div>",qe("loader").hidden=!0}const Ps=()=>new Promise(n=>requestAnimationFrame(()=>n())),Nt=Ro[0];function Ts(n,t){if(l0(o0[1],n,t)||l0(o0[2],n,t))return"Calle Elena · covered walkway";if(l0(o0[3],n,t))return"Calle Miguel · covered passage";if(n>-139&&n<-118&&t>85.2)return"Middle pool";if(n>be.x0&&n<be.x1&&t>be.z0&&t<be.z1)return"North pool";let e="",o=9;for(const r of x0){const s=O0(r,n,t).d;s<o&&(o=s,e=r.name)}return e}async function As(){const n=En();{const M=new URLSearchParams(location.search);M.get("el")&&(at.el=Number(M.get("el"))),M.get("az")&&(at.az=Number(M.get("az")))}ht&&document.body.classList.add("touch"),n.hud||document.body.classList.add("nohud");const t=qe("view"),e=new Qo(n.time?{time:n.time}:{});n.quality?e.value.quality=n.quality:ht&&!localStorage.getItem("villacana-pilot-settings-v2")&&(e.value.quality=Qo.defaultQuality(!0)),(n.cam||!n.hud)&&(e.value.flashlight=!1);let o;try{o=new Jn(t,()=>e.value)}catch(M){To("WebGL 2 is required. "+M.message);return}if(!o.caps.webgl2||!o.caps.halfFloat){To("This browser lacks WebGL 2 with half-float render targets.");return}o.debug=n.debug;const r=o.renderer,s=new Do,a=new wn(62,16/9,.05,400);s.add(a),dt(.05,"Lighting the sky");const f=new ra(r);s.add(f.dome);const c=new xn(16777215,1);c.castShadow=!0,s.add(c,c.target),o.sun=c;const i=new bn(16773596,0,22,.42,.55,1.6);i.position.set(.12,-.18,0),i.target.position.set(0,-.3,-4),a.add(i,i.target);let l=Nt.shafts??1;o.viewEV=Nt.ev??0;let u=Xo(e.value.time);const h=()=>{u=Xo(e.value.time),c.color.copy(u.colour),c.intensity=ge.uSunIntensity.value,o.sunColor.copy(u.colour).multiplyScalar(ge.uSunIntensity.value/7),o.shaftGain=(e.value.time==="golden"?3.45:1)*l,o.flare=e.value.time==="midday"?.5:1,ca(c,u.dir,Z0[e.value.quality].shadowSize),r.shadowMap.needsUpdate=!0,f.refreshEnvironment(s);const M=Math.max(.1,Math.sin(u.sun.elevation*Math.PI/180)),_=ge.uSunIntensity.value*Math.pow(M,.6)*.42*(1+.9*ge.uSkyWarm.value);ge.uGroundBounce.value.setRGB(u.colour.r*.4*_,u.colour.g*.26*_,u.colour.b*.17*_)},p=Z0[e.value.quality];o.setQuality(p);const d=()=>Math.min(window.devicePixelRatio||1,2),y=()=>n.w&&n.h?[n.w,n.h]:[window.innerWidth,window.innerHeight],g=()=>{const[M,_]=y();o.fit(M,_,n.w?1:d()),a.aspect=M/_,a.fov=M<_?78:62,a.updateProjectionMatrix()};g(),h(),dt(.15,"Building Calle Elena"),await Ps();const m=await Ms(s,(M,_)=>dt(.15+.7*M,_),p);o.setAirBoxes(m.airs),r.shadowMap.needsUpdate=!0;const k=new ks({walkable:m.walkable,groundY:m.groundY}),S=new zs(m.emitters);S.setEnabled(e.value.sound);const A=Rn(n.cam),z=(M,_=!0)=>{k.teleport(M.x,M.z,M.yaw,M.pitch,M.y);const Q=M.time??"golden";_&&(o.viewEV=M.ev??0);const ie=M.sunEl??NaN,re=M.sunAz??NaN,pe=_?M.warm??0:ge.uSkyWarm.value,ze=!(Object.is(U0.el,ie)&&Object.is(U0.az,re))||pe!==ge.uSkyWarm.value;if(ge.uSkyWarm.value=pe,_&&(l=M.shafts??1,o.shaftGain=(e.value.time==="golden"?3.45:1)*l,U0.el=ie,U0.az=re),_&&(!n.time&&e.value.time!==Q||ze)){n.time||(e.value.time=Q),h();const Ce=document.getElementById("s-time");Ce&&(Ce.value=Q)}if(o.glareWorld=null,o.glareAmt=0,_&&M.glare){k.apply(a,0,0),a.updateMatrixWorld();const Ze=new ee(M.glare[0]*2-1,M.glare[1]*2-1,.5).unproject(a).sub(a.position).normalize();o.glareWorld=a.position.clone().addScaledVector(Ze,11),o.glareAmt=M.glare[2]}const we=qe("compare");we.src="photos-ref/"+M.photo+".jpg"};z(A??Nt,!!A),k.apply(a,0,0),dt(.92,"Compiling shaders"),await r.compileAsync(s,a),dt(1,"Ready"),qe("loader").hidden=!0;let v=n.autostart||!n.hud?"play":"title",D=!!A&&(!n.hud||n.autostart)&&!n.hud;const U=new Set,R={move:new Je,run:!1,crouch:!1,lookDX:0,lookDY:0};let W=!1,Y=!1;const X={id:-1,x:0,y:0,cx:0,cy:0},le={id:-1,x:0,y:0};let de=!1,ve=0,Pe=0;const Ae=.0022,ye=qe("hud"),Ne=qe("panel"),E=qe("title"),$=M=>{const _=qe("toast");_.textContent=M,_.classList.add("show"),clearTimeout($.h),$.h=window.setTimeout(()=>_.classList.remove("show"),1800)},fe=M=>{v=M,E.hidden=M!=="title",ye.hidden=M==="title"||!n.hud,Ne.hidden=M!=="pause",M!=="play"&&document.pointerLockElement&&document.exitPointerLock()};fe(v);const ue=()=>{v==="play"&&e.value.sound&&S.start()};window.addEventListener("click",ue),window.addEventListener("pointerdown",ue),window.addEventListener("touchend",ue,{passive:!0});const b=()=>{if(!(ht||!n.hud))try{const M=t.requestPointerLock();M&&typeof M.catch=="function"&&M.catch(()=>{})}catch{}};qe("explore").addEventListener("click",()=>{D=!1,fe("play"),b()});const G=()=>fe("pause");qe("title-gear").addEventListener("click",G),qe("btn-pause").addEventListener("click",G),qe("panel-close").addEventListener("click",()=>fe(E.hidden||v!=="title"?"play":"title")),qe("btn-resume").addEventListener("click",()=>{fe("play"),b()}),qe("btn-restart").addEventListener("click",()=>{z(Nt),fe("play"),b(),$("Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&v==="play"&&!ht&&fe("pause")}),t.addEventListener("click",()=>{v==="play"&&!document.pointerLockElement&&b()}),window.addEventListener("keydown",M=>{var _,Q;M.repeat||ue(),U.add(M.code),M.code==="Escape"&&(v==="pause"?(fe("play"),b()):v==="play"&&fe("pause")),v==="play"&&(M.code==="KeyF"&&!M.shiftKey&&(e.set("flashlight",!e.value.flashlight),$(e.value.flashlight?"Torch on":"Torch off")),M.code==="KeyF"&&M.shiftKey&&((Q=(_=document.documentElement).requestFullscreen)==null||Q.call(_)),M.code==="KeyG"&&(e.set("bounce",!e.value.bounce),$(e.value.bounce?"Bounced light on":"Bounced light off")),M.code==="KeyC"&&(W=!W),M.code==="KeyP"&&j())}),window.addEventListener("keyup",M=>U.delete(M.code)),window.addEventListener("blur",()=>U.clear()),document.addEventListener("mousemove",M=>{v==="play"&&(document.pointerLockElement===t?(R.lookDX+=M.movementX*Ae,R.lookDY+=M.movementY*Ae):de&&(R.lookDX+=(M.clientX-ve)*Ae*1.4,R.lookDY+=(M.clientY-Pe)*Ae*1.4,ve=M.clientX,Pe=M.clientY))}),t.addEventListener("mousedown",M=>{de=!0,ve=M.clientX,Pe=M.clientY}),window.addEventListener("mouseup",()=>de=!1);const P=qe("stick"),L=P.querySelector("i");P.addEventListener("touchstart",M=>{const _=M.changedTouches[0],Q=P.getBoundingClientRect();X.id=_.identifier,X.cx=Q.left+Q.width/2,X.cy=Q.top+Q.height/2,X.x=(_.clientX-X.cx)/(Q.width/2),X.y=(_.clientY-X.cy)/(Q.height/2),M.preventDefault()},{passive:!1});const K=M=>{for(const _ of Array.from(M.changedTouches))if(_.identifier===X.id){const Q=P.getBoundingClientRect();let ie=(_.clientX-X.cx)/(Q.width/2),re=(_.clientY-X.cy)/(Q.height/2);const pe=Math.hypot(ie,re);pe>1&&(ie/=pe,re/=pe),X.x=ie,X.y=re,L.style.transform="translate("+ie*34+"px,"+re*34+"px)"}else _.identifier===le.id&&(R.lookDX+=(_.clientX-le.x)*.0048,R.lookDY+=(_.clientY-le.y)*.0048,le.x=_.clientX,le.y=_.clientY);M.preventDefault()},oe=M=>{for(const _ of Array.from(M.changedTouches))_.identifier===X.id&&(X.id=-1,X.x=X.y=0,L.style.transform=""),_.identifier===le.id&&(le.id=-1)};t.addEventListener("touchstart",M=>{if(v!=="play")return;const _=M.changedTouches[0];le.id<0&&(le.id=_.identifier,le.x=_.clientX,le.y=_.clientY),M.preventDefault()},{passive:!1}),window.addEventListener("touchmove",K,{passive:!1}),window.addEventListener("touchend",oe),window.addEventListener("touchcancel",oe),qe("btn-crouch").addEventListener("click",()=>W=!W),qe("btn-run").addEventListener("click",()=>{Y=!Y,qe("btn-run").classList.toggle("on",Y)}),qe("btn-torch").addEventListener("click",()=>e.set("flashlight",!e.value.flashlight));const H=[["exposure",M=>(M>=0?"+":"")+M.toFixed(1)+" EV"],["bodycam",M=>Math.round(M*100)+"%"],["motion",M=>Math.round(M*100)+"%"],["sharpness",M=>Math.round(M*100)+"%"]];for(const[M,_]of H){const Q=qe("s-"+M),ie=qe("o-"+M);Q.value=String(e.value[M]),ie.textContent=_(Number(Q.value)),Q.addEventListener("input",()=>{e.set(M,Number(Q.value)),ie.textContent=_(Number(Q.value))})}const he=qe("s-quality"),se=()=>he.querySelectorAll("button").forEach(M=>M.classList.toggle("on",M.dataset.q===e.value.quality));se(),he.querySelectorAll("button").forEach(M=>M.addEventListener("click",()=>{const _=M.dataset.q;e.set("quality",_),o.setQuality(Z0[_]),g(),h(),se(),$(Z0[_].label)}));const w=qe("s-time");w.value=e.value.time,w.addEventListener("change",()=>{e.set("time",w.value),h()});const x=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[M,_]of x){const Q=qe(M);Q.checked=!!e.value[_],Q.addEventListener("change",()=>e.set(_,Q.checked))}e.on((M,_)=>{for(const[Q,ie]of x)ie===_&&(qe(Q).checked=!!M[ie]);_==="sound"&&(S.setEnabled(M.sound),M.sound&&S.start())});const I=qe("photo-views");for(const M of Ro){const _=document.createElement("button");_.innerHTML="<b>"+M.id+"</b>"+M.label,_.title=M.note+" ("+M.photo+")",_.addEventListener("click",()=>{z(M),fe("play"),b()}),I.appendChild(_)}const q=qe("t-compare");q.addEventListener("change",()=>qe("compare").hidden=!q.checked);const j=()=>{o.render(s,a,{time:performance.now()/1e3,dt:1/60});const M=t.toDataURL("image/jpeg",.92),_=document.createElement("a"),Q=new Date,ie=re=>String(re).padStart(2,"0");_.download="villacana-"+Q.getFullYear()+"-"+ie(Q.getMonth()+1)+"-"+ie(Q.getDate())+"T"+ie(Q.getHours())+"-"+ie(Q.getMinutes())+"-"+ie(Q.getSeconds())+".jpg",_.href=M,_.click(),$("Still saved")};qe("btn-save").addEventListener("click",j),window.addEventListener("resize",g);let B=performance.now(),F=0,O=0,ne=0,J=0,N="",V=0;const te={camera:a,pipeline:o,scene:s,store:e,world:m,player:k,frames:0,fps:0,openPanel:G,goHero:z};window.__pilot=te;const ae=M=>{const _=Math.min(.1,(M-B)/1e3);B=M;const Q=M/1e3;ge.uTime.value=Q;const ie=e.value;if(ge.uBounce.value+=((ie.bounce?1:0)-ge.uBounce.value)*Math.min(1,_*6),i.intensity=ie.flashlight?14:0,v==="play"&&!D){const re=pe=>U.has(pe)?1:0;R.move.set(re("KeyD")-re("KeyA")+X.x,re("KeyW")+re("ArrowUp")-re("KeyS")-re("ArrowDown")-X.y),R.lookDX+=(re("ArrowRight")-re("ArrowLeft"))*_*1.8,R.run=U.has("ShiftLeft")||U.has("ShiftRight")||Y||Math.hypot(X.x,X.y)>.95,R.crouch=W,k.update(_,R,ie.motion)}else v==="title"&&(R.lookDX=Math.sin(Q*.15)*6e-4,R.lookDY=0,R.move.set(0,0),k.update(_,R,ie.motion));if(R.lookDX=0,R.lookDY=0,k.apply(a,D?0:ie.motion,Q),f.follow(a),S.update(a.position.x,a.position.y,a.position.z,k.yaw,m.coverAt(k.x,k.z),Q),v==="play"&&n.hud){const re=Ts(k.x,k.z);re!==N&&(N=re,V=Q,qe("place").textContent=re),qe("place").style.opacity=Q-V<3.5?"1":"0"}m.motes.group.visible=ie.shafts,m.motes.bind(c,o.height/(2*Math.tan(a.fov*Math.PI/360))),o.render(s,a,{time:Q,dt:_}),F++,J++,ne+=_,ne>1&&(O=J/ne,J=0,ne=0),te.frames=F,te.fps=Math.round(O),requestAnimationFrame(ae)};k.onStep=M=>S.step(m.surfaceAt(k.x,k.z),M,R.crouch),requestAnimationFrame(ae)}As().catch(n=>To(String(n&&n.message?n.message:n)));
