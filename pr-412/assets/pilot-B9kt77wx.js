var O1=Object.defineProperty;var H1=(n,t,e)=>t in n?O1(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var H=(n,t,e)=>H1(n,typeof t!="symbol"?t+"":t,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{V as T0,C as pe,a as Q,D as Y1,R as Do,H as $t,B as G0,F as He,O as X1,S as Co,M as We,b as qo,W as S1,L as At,c as p0,d as q0,U as uo,e as K1,f as Z1,N as $1,g as Q1,P as J1,h as en,i as tn,I as M1,j as on,k as nn,l as an,m as sn,n as Vo,o as rn,p as k1,q as z1,r as cn,s as ln,t as nt,u as Ro,v as P1,G as Z0,w as Mt,E as kt,x as fo,y as zt,z as un,A as A0,Q as T1,J as fn,K as A1,T as qt,X as hn,Y as dn,Z as D1,_ as Bo,$ as pn,a0 as vn,a1 as mn,a2 as gn,a3 as wn,a4 as xn,a5 as bn}from"./three.module-DhlhHGYc.js";import{b as Oo,g as Ho,n as W0,a as et,c as Dt,d as Ne,w as d0,e as Q0,f as ho,m as xt,h as po,i as N0,j as S0,k as Yo}from"./middle_pool-CM9aSFlS.js";import{c as x0,d as O0,l as Xo,a as Rt}from"./junction_lawns-BcPXuVK7.js";function oo(n){let t=0;for(let e=0;e<n.length;e++){const o=n[e],r=n[(e+1)%n.length];t+=o[0]*r[1]-r[0]*o[1]}return t/2}function j0(n,t,e){let o=!1;for(let r=0,s=e.length-1;r<e.length;s=r++){const a=e[r][0],f=e[r][1],c=e[s][0],i=e[s][1];f>t!=i>t&&n<(c-a)*(t-f)/(i-f)+a&&(o=!o)}return o}function C1(n,t,e,o,r,s){const a=r-e,f=s-o,c=a*a+f*f;let i=c>0?((n-e)*a+(t-o)*f)/c:0;return i=Math.max(0,Math.min(1,i)),Math.hypot(n-(e+i*a),t-(o+i*f))}function yn(n,t,e){let o=1/0;for(let r=0;r+1<e.length;r++)o=Math.min(o,C1(n,t,e[r][0],e[r][1],e[r+1][0],e[r+1][1]));return o}function Sn(n){let t=1/0,e=1/0,o=-1/0,r=-1/0;for(const s of n)t=Math.min(t,s[0]),e=Math.min(e,s[1]),o=Math.max(o,s[0]),r=Math.max(r,s[1]);return[t,e,o,r]}function Je(n,t){const e=Math.hypot(t[0],t[1]),o=t[0]/e,r=t[1]/e;return{ox:n[0],oz:n[1],ax:o,az:r,cx:-r,cz:o}}function Be(n,t,e){const o=t-n.ox,r=e-n.oz;return[o*n.ax+r*n.az,o*n.cx+r*n.cz]}function se(n,t,e){return[n.ox+n.ax*t+n.cx*e,n.oz+n.az*t+n.cz*e]}const e0=Je([-167.692,120.859],[28.143,-17.024]),Qe=34.56219260415519,bt=[0,10,18,20.78,22.212226,23.61,29.5,Qe],c0=n=>-.88552083*Math.max(0,(n-29.5)/(Qe-29.5)),Mn=(n,t=0)=>se(e0,n,t+c0(n)),no=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(3.45-2.6)/13.2];function Fe(n){const t=Math.max(1,bt.findIndex(e=>e>=n));return no[t-1]+(no[t]-no[t-1])*(n-bt[t-1])/(bt[t]-bt[t-1])}function q1(n,t){const[e,o]=Be(e0,n,t);return[e,o-c0(e)]}function kn(n,t){const[e,o]=q1(n,t);if(Math.abs(e-22.212226)<.77&&o>=-2.1&&o<-1)return .6;if(e>=-1e-7&&e<=Qe&&Math.abs(o)<=1)return Fe(e)}function zn(n,t){const[e,o]=q1(n,t);if(!(e<-.5||e>Qe||Math.abs(o)>1.5))return Math.abs(e-22.212226)<.77&&o<-.74?!0:e>=-1e-7&&Math.abs(o)<(e>Qe-.45?.61:.77)}const Pn=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([n,t,e,o])=>[[n,e],[t,e],[t,o],[n,o]].map(([r,s])=>se(e0,r,s)));function Tn(n,t){const[e,o]=Be(e0,n,t);return e>11&&e<34.6&&o>-4.2&&o<5.4}const An=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([n,t,e,o,r])=>{const[s,a]=Mn(Number(t));return{id:"W2-"+n,label:String(r),photo:"IMG_"+n,x:s,z:a,yaw:Number(e),pitch:Number(o),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),Dn=[{s:11.45,c:-2.34,y:2.29,nx:-e0.ax,nz:-e0.az},{s:26.68,c:1.04,y:2.03,nx:-e0.cx,nz:-e0.cz}].map(({s:n,c:t,y:e,nx:o,nz:r})=>{const[s,a]=se(e0,n,t);return{x:s,y:e,z:a,nx:o,nz:r,w:.69,text:"CALLE EVA"}}),z0={x0:-186,x1:-117,z0:10,z1:126},Et={x0:-250,x1:-100,z0:-20,z1:140},Cn=36.4552,qn=-5.05,Eo=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},...An];function Rn(n){if(!n)return null;const t=n.toUpperCase();return Eo.find(e=>e.id===t)??null}const tt={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},Gt={grain:.019,halo:.032,fringe:0,distort:.103},Ko={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function En(){const n=new URLSearchParams(location.search),t=n.get("q"),e=n.get("t"),o=r=>{const s=n.get(r);return s?Number(s):null};return{cam:n.get("cam"),hud:n.get("hud")!=="0",quality:t&&t in tt?t:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:n.get("autostart")==="1"||n.has("cam"),w:o("w"),h:o("h"),debug:n.get("debug")}}const mt=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function It(){const n=new Y1(new Uint16Array(4),1,1,1);return n.format=Do,n.type=$t,n.needsUpdate=!0,n}const ve={uTime:{value:0},uSunDir:{value:new Q(0,1,0)},uSunColor:{value:new pe(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new pe(.8,.6,.4)},uSkyZenith:{value:new pe(.1,.2,.4)},uSkyMid:{value:new pe(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new pe(1,.5,.2)},uSkyGround:{value:new pe(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:It()},uProbeB:{value:It()},uProbeC:{value:It()},uProbeD:{value:It()},uProbeOrigin:{value:new Q(0,0,0)},uProbeSize:{value:new Q(1,1,1)},uProbeOn:{value:0},uPcss:{value:new T0(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new T0(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new T0(0,0,-100,1))},uGroundBounce:{value:new pe(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new T0(0,0,0,0))},uSkyWarm:{value:0}},Go=new G0;Go.setAttribute("position",new He([-1,-1,0,3,-1,0,-1,3,0],3));Go.setAttribute("uv",new He([0,0,2,0,0,2],2));const Gn="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Ct=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,In=new X1(-1,1,1,-1,0,1),R1=new Co,Io=new We(Go,void 0);Io.frustumCulled=!1;R1.add(Io);function R0(n,t,e={}){return new qo({vertexShader:Gn,fragmentShader:n,uniforms:t,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function E0(n,t,e){Io.material=t,n.setRenderTarget(e),n.render(R1,In)}function _0(n,t,e={}){return new S1(Math.max(1,Math.floor(n)),Math.max(1,Math.floor(t)),{type:$t,format:Do,minFilter:At,magFilter:At,depthBuffer:!1,generateMipmaps:!1,...e})}const _n=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${Ct}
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
}`;class Fn{constructor(t,e){H(this,"rt");H(this,"tmp");H(this,"gtao");H(this,"blur");H(this,"frame",0);this.rt=_0(t,e,{type:uo}),this.tmp=_0(t,e,{type:uo}),this.gtao=R0(_n,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new q0},uProj:{value:new q0},uRes:{value:new p0(t,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=R0(Ln,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new p0(1/t,1/e)},uProjInv:{value:new q0}})}resize(t,e){this.rt.setSize(t,e),this.tmp.setSize(t,e),this.gtao.uniforms.uRes.value.set(t,e),this.blur.uniforms.uTexel.value.set(1/t,1/e)}render(t,e,o,r){const s=this.gtao.uniforms;s.tDepth.value=o,s.tG.value=r,s.uProjInv.value.copy(e.projectionMatrixInverse),s.uProj.value.copy(e.projectionMatrix),s.uFrame.value=this.frame++%16,E0(t,this.gtao,this.tmp);const a=this.blur.uniforms;a.tAO.value=this.tmp.texture,a.tDepth.value=o,a.uProjInv.value.copy(e.projectionMatrixInverse),E0(t,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const Nn=`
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
}`,Wn=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class jn{constructor(t,e){H(this,"down",[]);H(this,"up",[]);H(this,"downMat");H(this,"upMat");H(this,"levels",5);this.downMat=R0(Nn,{tSrc:{value:null},uTexel:{value:new p0},uClamp:{value:40}}),this.upMat=R0(Wn,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new p0},uMix:{value:.9}}),this.build(t,e)}build(t,e){for(const o of[...this.down,...this.up])o.dispose();this.down=[],this.up=[];for(let o=0;o<this.levels;o++){const r=Math.pow(2,o+1);this.down.push(_0(t/r,e/r)),this.up.push(_0(t/r,e/r))}}resize(t,e){this.build(t,e)}get output(){return this.up[0].texture}render(t,e,o,r){let s=e,a=o,f=r;for(let u=0;u<this.levels;u++)this.downMat.uniforms.tSrc.value=s,this.downMat.uniforms.uTexel.value.set(1/a,1/f),E0(t,this.downMat,this.down[u]),s=this.down[u].texture,a=this.down[u].width,f=this.down[u].height;let c=this.down[this.levels-1].texture,i=this.down[this.levels-1].width,l=this.down[this.levels-1].height;for(let u=this.levels-1;u>=0;u--)this.upMat.uniforms.tLow.value=c,this.upMat.uniforms.tHigh.value=this.down[u].texture,this.upMat.uniforms.uTexel.value.set(1/i,1/l),this.upMat.uniforms.uMix.value=u===this.levels-1?0:.85,E0(t,this.upMat,this.up[u]),c=this.up[u].texture,i=this.up[u].width,l=this.up[u].height}dispose(){for(const t of[...this.down,...this.up])t.dispose()}}const Un=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${Ct}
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
${Ct}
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
}`,Bn=`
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
}`;class On{constructor(t,e){H(this,"merged");H(this,"ldr");H(this,"fxaa");H(this,"merge");H(this,"comp");this.merged=_0(t,e,{generateMipmaps:!0,minFilter:K1}),this.ldr=_0(t,e,{type:uo}),this.fxaa=R0(Bn,{tSrc:{value:null},uRes:{value:new p0(t,e)}}),this.merge=R0(Un,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new p0(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new T0(0,0,0,0)},uGRes:{value:new p0(t,e)}}),this.comp=R0(Vn,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new p0(t,e)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:Gt.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:Gt.halo},uFringe:{value:Gt.fringe},uDistort:{value:Gt.distort},uAutoExp:{value:1},uSunUV:{value:new Q},uSunCol:{value:new pe},uFlare:{value:1},uGlare:{value:new Q},uWarm:ve.uSkyWarm})}resize(t,e){this.merged.setSize(t,e),this.ldr.setSize(t,e),this.comp.uniforms.uRes.value.set(t,e),this.fxaa.uniforms.uRes.value.set(t,e),this.merge.uniforms.uGRes.value.set(t,e)}setHaze(t,e,o,r){this.merge.uniforms.uHazeCol.value.set(t,e,o,r)}mergeInputs(t,e,o,r,s,a,f,c,i){const l=this.merge.uniforms;l.tDepth.value=f??null,c&&(l.uNear.value=c.near,l.uFar.value=c.far),i&&l.uShaftRes.value.copy(i),l.tColor.value=e,l.tG.value=o,l.tAO.value=r,l.tShaft.value=s,l.tSSR.value=a,l.uAO.value=r?1:0,l.uShaft.value=s?1:0,l.uSSR.value=a?1:0,E0(t,this.merge,this.merged)}finish(t,e,o,r,s){const a=this.comp.uniforms;a.uSunUV.value.copy(s.sunUV),a.uSunCol.value.copy(s.sunCol),a.uFlare.value=s.flare,s.glare?a.uGlare.value.copy(s.glare):a.uGlare.value.set(0,0,0),a.tHdr.value=e,a.tBloom.value=o,a.tExp.value=r,a.tG.value=s.gbuf,a.uEV.value=s.ev,a.uBodycam.value=s.bodycam,a.uSharp.value=s.sharp,a.uGrain.value=s.grain,a.uTime.value=s.time,a.uTone.value=s.tone,a.uAutoExp.value=s.auto?1:0,E0(t,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,E0(t,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const Hn=`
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
}`;class Yn{constructor(){H(this,"a",_0(1,1));H(this,"b",_0(1,1));H(this,"mat");H(this,"first",1);this.mat=R0(Hn,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new p0(1,1)}})}get texture(){return this.a.texture}render(t,e,o,r,s,a){const f=this.mat.uniforms;f.tColor.value=e,f.tG.value=a,f.tPrev.value=this.a.texture,f.uDt.value=Math.min(s,.1),f.uFirst.value=this.first,f.uSize.value.set(o,r),this.first=0,E0(t,this.mat,this.b);const c=this.a;this.a=this.b,this.b=c}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const Xn=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[4]; uniform vec4 uAirB[4]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${Ct}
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
}`;class Kn{constructor(t,e,o,r){H(this,"rt");H(this,"mat");H(this,"frame",0);H(this,"invVP",new q0);this.rt=_0(t,e);const s=[0,1,2,3].map(()=>new T0),a=[0,1,2,3].map(()=>new T0);r.slice(0,4).forEach((f,c)=>{s[c].set(f.cx,f.cz,f.halfLen,f.halfWidth),a[c].set(f.ax,f.az,f.density,f.height)}),this.mat=R0(Xn,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new q0},uCam:{value:new Q},uSunDir:{value:new Q},uSunColor:{value:new pe},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:s},uAirB:{value:a}},{STEPS:String(o)})}setSteps(t){this.mat.defines.STEPS=String(t),this.mat.needsUpdate=!0}resize(t,e){this.rt.setSize(t,e)}render(t,e,o,r,s,a){const f=r.shadow.map;if(!f)return!1;const c=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),c.tDepth.value=o,c.tShadow.value=f.texture,c.uShadowMat.value.copy(r.shadow.matrix),c.uCam.value.copy(e.position),c.uSunDir.value.copy(r.position).sub(r.target.position).normalize(),c.uSunColor.value.copy(s),c.uFrame.value=this.frame++%32,c.uTime.value=performance.now()/1e3,c.uNear.value=e.near,c.uFar.value=e.far,c.uGain.value=a,c.uBias.value=Math.abs(r.shadow.bias)*1.5+2e-4,E0(t,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const Zn=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${Ct}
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
}`;class $n{constructor(t,e,o){H(this,"rt");H(this,"mat");H(this,"frame",0);this.rt=_0(t,e),this.mat=R0(Zn,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new q0},uProjInv:{value:new q0},uFrame:{value:0}},{SSR_STEPS:String(o)})}resize(t,e){this.rt.setSize(t,e)}render(t,e,o,r,s){const a=this.mat.uniforms;a.tColor.value=o,a.tDepth.value=r,a.tG.value=s,a.uProj.value.copy(e.projectionMatrix),a.uProjInv.value.copy(e.projectionMatrixInverse),a.uFrame.value=this.frame++%16,E0(t,this.mat,this.rt)}dispose(){this.rt.dispose()}}const Qn=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class Jn{constructor(t,e){H(this,"renderer");H(this,"sceneRT");H(this,"width",2);H(this,"height",2);H(this,"preset",tt.balanced);H(this,"caps");H(this,"ao",null);H(this,"shafts",null);H(this,"ssr",null);H(this,"bloom");H(this,"exposure",new Yn);H(this,"comp");H(this,"debugMat",R0(Qn,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));H(this,"airs",[]);H(this,"sun",null);H(this,"sunColor",new pe(1,1,1));H(this,"shaftGain",1);H(this,"flare",1);H(this,"glareWorld",null);H(this,"glareAmt",0);H(this,"glareV",new Q);H(this,"hazeDensity",.03);H(this,"hazeScale",1.1);H(this,"preRender",[]);H(this,"debug",null);H(this,"fixedExposure",null);H(this,"viewEV",0);H(this,"sunUV",new Q);H(this,"sunTmp",new Q);H(this,"camera",null);H(this,"shaftResV",new p0(1,1));this.settings=e;const o=new Z1({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=o,o.toneMapping=$1,o.outputColorSpace=Q1,o.shadowMap.enabled=!0,o.shadowMap.type=J1,o.shadowMap.autoUpdate=!1,o.autoClear=!0,o.setClearColor(0,1);const r=o.getContext(),s=typeof WebGL2RenderingContext<"u"&&r instanceof WebGL2RenderingContext;this.caps={webgl2:s,halfFloat:!!r.getExtension("EXT_color_buffer_half_float")||!!r.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:s?r.getParameter(r.MAX_SAMPLES):0}}setMergeHaze(){const t=ve.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,t>0?this.hazeDensity*t:0)}setQuality(t){this.preset=t,this.build()}fit(t,e,o,r=1){let s=t*o,a=e*o;const f=this.preset.maxPixels,c=Math.min(1,Math.sqrt(f/(s*a)))*r;s=Math.max(2,Math.round(s*c)),a=Math.max(2,Math.round(a*c)),!(s===this.width&&a===this.height&&this.sceneRT)&&(this.width=s,this.height=a,this.renderer.setPixelRatio(1),this.renderer.setSize(s,a,!1),this.build())}build(){var i,l,u,h;const t=this.width,e=this.height,o=this.preset,r=Math.min(o.msaa,this.caps.maxSamples);this.caps.msaa=r,(i=this.sceneRT)==null||i.dispose();const s=new en(t,e);s.type=tn,this.sceneRT=new S1(t,e,{type:$t,format:Do,count:2,samples:r,minFilter:At,magFilter:At,depthBuffer:!0,depthTexture:s,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const a=v=>[Math.max(2,Math.round(t*v)),Math.max(2,Math.round(e*v))];if((l=this.ao)==null||l.dispose(),this.ao=null,o.gtao!=="off"){const[v,d]=a(o.gtao==="half"?.5:1);this.ao=new Fn(v,d)}(u=this.shafts)==null||u.dispose();const[f,c]=a(o.rayScale);if(this.shafts=new Kn(f,c,o.steps,this.airs),(h=this.ssr)==null||h.dispose(),this.ssr=null,o.ssr!=="off"){const[v,d]=a(o.ssr==="half"?.5:1);this.ssr=new $n(v,d,o.ssr==="full"?40:28)}this.bloom?this.bloom.resize(t,e):this.bloom=new jn(t,e),this.comp?this.comp.resize(t,e):this.comp=new On(t,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(t){this.airs=t,this.sceneRT&&this.build()}render(t,e,o){const r=this.renderer,s=this.settings();for(const h of this.preRender)h(r,t,e);this.camera=e,ve.uExpTex.value=this.exposure.texture,r.setRenderTarget(this.sceneRT),r.setClearColor(0,1),r.clear(!0,!0,!0),r.render(t,e);const a=this.sceneRT.depthTexture,f=this.sceneRT.textures[0],c=this.sceneRT.textures[1];let i=null;this.ao&&s.ao&&(this.ao.render(r,e,a,c),i=this.ao.rt.texture);let l=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(r,e,a,this.sun,this.sunColor,this.shaftGain)&&(l=this.shafts.rt.texture);let u=null;this.ssr&&s.reflections&&(this.ssr.render(r,e,f,a,c),u=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(r,f,c,i,l,u,a,e,this.shaftRes()),this.finishFrom(this.comp.merged.texture,o,s),r.setRenderTarget(null)}finishFrom(t,e,o){const r=this.renderer;if(this.bloom.render(r,t,this.width,this.height),this.exposure.render(r,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const s=this.debugMat.uniforms;let a=t;s.uMode.value=0,this.debug==="ao"&&this.ao?(a=this.ao.rt.texture,s.uMode.value=0):this.debug==="shafts"&&this.shafts?(a=this.shafts.rt.texture,s.uMode.value=2,s.uScale.value=1):this.debug==="g"?(a=this.sceneRT.textures[1],s.uMode.value=2,s.uScale.value=1):this.debug==="depth"?(a=this.sceneRT.depthTexture,s.uMode.value=1):this.debug==="ssr"&&this.ssr?(a=this.ssr.rt.texture,s.uMode.value=2):this.debug==="bloom"?(a=this.bloom.output,s.uMode.value=2,s.uScale.value=1):this.debug==="hdr"&&(a=this.sceneRT.textures[0],s.uMode.value=2,s.uScale.value=.3),s.tSrc.value=a,E0(r,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const s=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),a=s.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new Q(0,0,-1).applyQuaternion(this.camera.quaternion).dot(s)>0&&Math.abs(a.x)<.98&&Math.abs(a.y)<.98&&this.sunUV.set(a.x*.5+.5,a.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const s=this.glareWorld.clone().project(this.camera),a=this.glareWorld.clone().sub(this.camera.position),f=new Q(0,0,-1).applyQuaternion(this.camera.quaternion);a.dot(f)>0&&Math.abs(s.x)<.95&&Math.abs(s.y)<.95&&this.glareV.set(s.x*.5+.5,s.y*.5+.5,this.glareAmt)}this.comp.finish(r,t,this.bloom.output,this.exposure.texture,{glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:o.exposure+this.viewEV,bodycam:o.bodycam,sharp:o.sharpness,grain:o.grain?.019:0,time:e.time,tone:o.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(t,e){const o=this.renderer,r=this.settings();for(const u of this.preRender)u(o,t,e);o.setRenderTarget(this.sceneRT),o.setClearColor(0,1),o.clear(!0,!0,!0),o.render(t,e);const s=this.sceneRT.depthTexture,a=this.sceneRT.textures[0],f=this.sceneRT.textures[1];let c=null;this.ao&&r.ao&&(this.ao.render(o,e,s,f),c=this.ao.rt.texture);let i=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(o,e,s,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let l=null;return this.ssr&&r.reflections&&(this.ssr.render(o,e,a,s,f),l=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(o,a,f,c,i,l,s,e,this.shaftRes()),this.comp.merged.texture}}const I0=Math.PI/180;function ea(n,t,e){const r=n.getTime()/864e5+24405875e-1-2451545,s=(280.46+.9856474*r)%360,a=(357.528+.9856003*r)%360*I0,f=(s+1.915*Math.sin(a)+.02*Math.sin(2*a))*I0,c=(23.439-4e-7*r)*I0,i=Math.asin(Math.sin(c)*Math.sin(f)),l=Math.atan2(Math.cos(c)*Math.sin(f),Math.cos(f)),h=((280.46061837+360.98564736629*r)%360+e)*I0-l,v=t*I0,d=Math.sin(v)*Math.sin(i)+Math.cos(v)*Math.cos(i)*Math.cos(h),S=Math.asin(d),x=Math.atan2(Math.sin(h),Math.cos(h)*Math.sin(v)-Math.tan(i)*Math.cos(v))+Math.PI;return{elevation:S/I0,azimuth:(x/I0%360+360)%360}}function ta(n){const t=n.elevation*I0,e=n.azimuth*I0;return[Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t)]}function oa(n){const t=Math.max(n,1.5),e=1/(Math.sin(t*I0)+.15*Math.pow(t+3.885,-1.253)),r=[.115,.17,.27].map(a=>Math.exp(-a*e)),s=Math.max(...r);return[r[0]/s,r[1]/s,r[2]/s]}const na={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},lt={el:NaN,az:NaN},Y0={el:NaN,az:NaN};function Zo(n){const t=na[n],e=ea(new Date(t.when),Cn,qn);t.el!==void 0&&t.az!==void 0&&(e.elevation=t.el,e.azimuth=t.az),n==="golden"&&Number.isFinite(Y0.el)&&Number.isFinite(Y0.az)&&(e.elevation=Y0.el,e.azimuth=Y0.az),Number.isFinite(lt.el)&&(e.elevation=lt.el),Number.isFinite(lt.az)&&(e.azimuth=lt.az);const o=ta(e),r=new Q(o[0],o[1],o[2]).normalize(),s=oa(n==="golden"?Math.min(e.elevation,ve.uSkyWarm.value>0?5.5:8.5):e.elevation),a=new pe(s[0],s[1],s[2]);return ve.uSunDir.value.copy(r),ve.uSunColor.value.copy(a),ve.uSunIntensity.value=t.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),ve.uSkyHorizon.value.setRGB(...t.horizon),ve.uSkyMid.value.setRGB(...t.mid),ve.uSkyZenith.value.setRGB(...t.zenith),ve.uSkyGlow.value.setRGB(...t.glow),ve.uSkyGround.value.setRGB(...t.ground),{preset:n,sun:e,dir:r,colour:a}}const aa=`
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
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,$o=`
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
}`;function Qo(n,t){const e={};n?e.MRT="1":e.ENVCOOL="1",t&&(e.DISC="1",e.MOUNTAINS="1");const o=n?$o:$o.replace("layout(location = 1) out highp vec4 gNormal;","");return new qo({vertexShader:sa,fragmentShader:o,defines:e,uniforms:{uSunDir:ve.uSunDir,uSunColor:ve.uSunColor,uSkyHorizon:ve.uSkyHorizon,uSkyMid:ve.uSkyMid,uSkyGain:n?ve.uSkyGain:{value:1},uExpTex:ve.uExpTex,uSkyZenith:ve.uSkyZenith,uSkyGlow:ve.uSkyGlow,uSkyGround:ve.uSkyGround,uSkyWarm:ve.uSkyWarm,uDisc:{value:60}},side:sn,depthWrite:!1,depthTest:!1,toneMapped:!1})}class ra{constructor(t){H(this,"dome");H(this,"cubeRT");H(this,"cubeCam");H(this,"capScene",new Co);H(this,"pmrem");H(this,"envRT",null);this.renderer=t;const e=new M1(1,3);this.dome=new We(e,Qo(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const o=new We(e,Qo(!1,!1));o.frustumCulled=!1,this.capScene.add(o),this.cubeRT=new on(128,{type:$t,generateMipmaps:!1}),this.cubeCam=new nn(.1,10,this.cubeRT),this.pmrem=new an(t)}refreshEnvironment(t){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,t.environment=e.texture}follow(t){this.dome.position.copy(t.position),this.dome.scale.setScalar(100)}}function ia(){const n=Vo.shadowmap_pars_fragment;if(n.includes("PILOT_PCSS"))return;const t=`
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
float getShadowOrig(`;Vo.shadowmap_pars_fragment=n.replace("float getShadow(",t)}function ca(n,t,e){const o=new Q((z0.x0+z0.x1)/2,2,(z0.z0+z0.z1)/2);n.target.position.copy(o),n.target.updateMatrixWorld();const r=o.clone().addScaledVector(t,200);n.position.copy(r),n.updateMatrixWorld();const s=n.shadow.camera;s.position.copy(r),s.lookAt(o),s.updateMatrixWorld(!0);const a=s.matrixWorldInverse.copy(s.matrixWorld).invert(),f=[z0.x0-3,z0.x1+3],c=[z0.z0-3,z0.z1+3];let i=1/0,l=-1/0,u=1/0,h=-1/0;const v=new Q;for(const R of f)for(const q of c)for(const O of[-.5,8])v.set(R,O,q).applyMatrix4(a),i=Math.min(i,v.x),l=Math.max(l,v.x),u=Math.min(u,v.y),h=Math.max(h,v.y);let d=1/0,S=-1/0;for(const R of[Et.x0,Et.x1])for(const q of[Et.z0,Et.z1])for(const O of[-1,14])v.set(R,O,q).applyMatrix4(a),d=Math.min(d,-v.z),S=Math.max(S,-v.z);s.left=i,s.right=l,s.bottom=u,s.top=h,s.near=Math.max(.5,d-5),s.far=S+5,s.updateProjectionMatrix();const x=l-i,p=h-u,y=e/Math.max(x,p),b=Math.min(e,Math.max(256,Math.ceil(x*y/64)*64)),k=Math.min(e,Math.max(256,Math.ceil(p*y/64)*64));n.shadow.mapSize.set(b,k),n.shadow.map&&(n.shadow.map.dispose(),n.shadow.map=null);const M=s.far-s.near,m=Math.max(x,p)/e;return n.shadow.bias=-.05/M,n.shadow.normalBias=m*2.6,n.shadow.radius=1,ve.uPcss.value.set(M,m,2*Math.tan(.265*Math.PI/180),14),{range:M,texelM:m}}const Jo="villacana-pilot-settings-v2";class e1{constructor(t={}){H(this,"value");H(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(Jo)??"{}")}catch{}this.value={...Ko,...e,...t},this.value.quality in tt||(this.value.quality=Ko.quality)}set(t,e){if(this.value[t]!==e){this.value[t]=e;try{localStorage.setItem(Jo,JSON.stringify(this.value))}catch{}for(const o of this.listeners)o(this.value,t)}}on(t){this.listeners.push(t)}static defaultQuality(t){return t?"performance":"balanced"}}class _e{constructor(){H(this,"pos",[]);H(this,"nor",[]);H(this,"uv",[]);H(this,"idx",[]);H(this,"seeds",[]);H(this,"seed",0);H(this,"extra",{});H(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(t,e){this.extra[t]||(this.extra[t]=new Array(this.vertexCount*e).fill(0),this.extraSize[t]=e)}vertex(t,e,o,r,s){const a=this.vertexCount;this.pos.push(t[0],t[1],t[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(o,r),this.seeds.push(this.seed);for(const f of Object.keys(this.extra)){const c=this.extraSize[f],i=s&&s[f]?s[f]:new Array(c).fill(0);for(let l=0;l<c;l++)this.extra[f].push(i[l])}return a}tri(t,e,o){this.idx.push(t,e,o)}quad(t,e,o,r,s=0,a=0,f){const c=t1(t,e,r),i=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),l=Math.hypot(r[0]-t[0],r[1]-t[1],r[2]-t[2]),u=this.vertex(t,c,s,a,f),h=this.vertex(e,c,s+i,a,f),v=this.vertex(o,c,s+i,a+l,f),d=this.vertex(r,c,s,a+l,f);this.tri(u,h,v),this.tri(u,v,d)}quadUV(t,e,o,r,s,a,f,c){const i=t1(t,e,r),l=this.vertex(t,i,s[0],s[1]),u=this.vertex(e,i,a[0],a[1]),h=this.vertex(o,i,f[0],f[1]),v=this.vertex(r,i,c[0],c[1]);this.tri(l,u,h),this.tri(l,h,v)}box(t,e,o,r,s,a){this.quad([t,e,a],[r,e,a],[r,s,a],[t,s,a],t,e),this.quad([r,e,o],[t,e,o],[t,s,o],[r,s,o],-r,e),this.quad([r,e,a],[r,e,o],[r,s,o],[r,s,a],a,e),this.quad([t,e,o],[t,e,a],[t,s,a],[t,s,o],-o,e),this.quad([t,s,a],[r,s,a],[r,s,o],[t,s,o],t,-a),this.quad([t,e,o],[r,e,o],[r,e,a],[t,e,a],t,o)}obox(t,e,o,r,s,a,f,c){const i=-r,l=o,u=s/2,h=a/2,v=(b,k)=>[t+o*b+i*k,e+r*b+l*k],d=v(-u,-h),S=v(u,-h),x=v(u,h),p=v(-u,h),y=(b,k)=>this.quad([b[0],f,b[1]],[k[0],f,k[1]],[k[0],c,k[1]],[b[0],c,b[1]],0,f);y(S,d),y(x,S),y(p,x),y(d,p),this.quad([d[0],c,d[1]],[p[0],c,p[1]],[x[0],c,x[1]],[S[0],c,S[1]],0,0)}horizontal(t,e,o=!0,r,s=[]){const a=[...t];for(const h of s)a.push(...h);const f=t.map(h=>new p0(h[0],h[1])),c=s.map(h=>h.map(v=>new p0(v[0],v[1]))),i=rn.triangulateShape(f,c),l=o?[0,1,0]:[0,-1,0],u=this.vertexCount;for(const h of a){const v=r?r(h[0],h[1]):[h[0],h[1]];this.vertex([h[0],e,h[1]],l,v[0],v[1])}for(const h of i){const v=a[h[0]],d=a[h[1]],S=a[h[2]];(d[0]-v[0])*(S[1]-v[1])-(d[1]-v[1])*(S[0]-v[0])<0===o?this.tri(u+h[0],u+h[1],u+h[2]):this.tri(u+h[0],u+h[2],u+h[1])}}merge(t){const e=this.vertexCount;this.pos.push(...t.pos),this.nor.push(...t.nor),this.uv.push(...t.uv),this.seeds.push(...t.seeds);for(const o of t.idx)this.idx.push(o+e)}build(){const t=new G0;t.setAttribute("position",new He(this.pos,3)),t.setAttribute("normal",new He(this.nor,3)),t.setAttribute("uv",new He(this.uv,2)),t.setAttribute("aSeed",new He(this.seeds,1));for(const e of Object.keys(this.extra))t.setAttribute(e,new He(this.extra[e],this.extraSize[e]));return t.setIndex(this.vertexCount>65535?new k1(this.idx,1):new z1(this.idx,1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}}function t1(n,t,e){const o=t[0]-n[0],r=t[1]-n[1],s=t[2]-n[2],a=e[0]-n[0],f=e[1]-n[1],c=e[2]-n[2];let i=r*c-s*f,l=s*a-o*c,u=o*f-r*a;const h=Math.hypot(i,l,u)||1;return i/=h,l/=h,u/=h,[i,l,u]}const la=`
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
`;function je(n){const t={color:16777215,roughness:1,metalness:0,...n.params??{}},e=n.physical?new cn({...t,clearcoat:1}):new ln(t);return e.shadowSide=nt,e.onBeforeCompile=o=>{if(o.uniforms.uTime=ve.uTime,o.uniforms.uWind=ve.uWind,o.uniforms.uSunDir=ve.uSunDir,o.uniforms.uSunColor=ve.uSunColor,o.uniforms.uBounce=ve.uBounce,o.uniforms.uProbeOn=ve.uProbeOn,o.uniforms.uProbeA=ve.uProbeA,o.uniforms.uProbeB=ve.uProbeB,o.uniforms.uProbeC=ve.uProbeC,o.uniforms.uProbeD=ve.uProbeD,o.uniforms.uProbeOrigin=ve.uProbeOrigin,o.uniforms.uProbeSize=ve.uProbeSize,o.uniforms.uPcss=ve.uPcss,o.uniforms.uFlash=ve.uFlash,o.uniforms.uCoverA=ve.uCoverA,o.uniforms.uCoverB=ve.uCoverB,o.uniforms.uGroundBounce=ve.uGroundBounce,o.uniforms.uSkyWarm=ve.uSkyWarm,n.uniforms)for(const s of Object.keys(n.uniforms))o.uniforms[s]=n.uniforms[s];o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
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
       gNormal = vec4(octEnc(normal), material.roughness${n.translucency||n.key==="foliagecore"?" + 2.0":""}, ${n.transparent?"0.0":"g_sunVis"});`),o.fragmentShader=r},e.customProgramCacheKey=()=>n.key,e}function o0(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function rt(n){let t=2166136261;for(let e=0;e<n.length;e++)t^=n.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function D(n,t,e){return t+(e-t)*n()}const Yt=Je(Oo.axis.origin,Oo.axis.along),at=(n,t)=>Be(Yt,n,t),vo=(n,t)=>se(Yt,n,t),E1=30,ha=Je(x0.foot,[x0.toward[0]-x0.foot[0],x0.toward[1]-x0.foot[1]]),G1=n=>se(ha,E1,-n),Qt=at(...G1(0))[0],ht=[[2,.85],[6.4,.95],[10.1,.57],[11.5,.57],[Qt,.6]];function ut(n){for(let t=1;t<ht.length;t++){const[e,o]=ht[t-1],[r,s]=ht[t];if(n<=r)return o+(s-o)*Math.max(0,(n-e)/(r-e))}return .6}function da(n,t){const[e,o]=at(n,t);return e>=2&&e<Qt&&Math.abs(o)<1.15?ut(e):void 0}function pa(n,t){const[e,o]=at(n,t);return e>=2.2&&e<Qt+.35&&Math.abs(o)<(e<=11.45?.78:.69)}function mo(n,t){const[e,o]=at(n,t);return e<25.6&&Math.abs(o)<2.3}function va(n,t){const[e,o]=at(n,t);return e>14&&e<25.7&&o>0&&o<2.25}function ma(n,t){const[e,o]=at(n,t);return o>0&&o<1.25&&(Math.abs(e-17.48)<.93&&o>.67||Math.abs(e-22.83)<.86&&o>.54)}function go(n){const t=n.map(e=>e.length);return()=>n.forEach((e,o)=>{e.length=t[o]})}function Ce(n,t,e){const[o,r]=vo(n,t);return new Q(o,e,r)}const m0=n=>[n.x,n.y,n.z];function Oe(n,t,e,o,r=o,s=6){const a=e.clone().sub(t).normalize(),f=a.clone().cross(Math.abs(a.y)>.9?new Q(1,0,0):new Q(0,1,0)).normalize(),c=a.clone().cross(f),i=l=>f.clone().multiplyScalar(Math.cos(l*2*Math.PI/s)).addScaledVector(c,Math.sin(l*2*Math.PI/s));for(let l=0;l<s;l++){const u=i(l),h=i(l+1);if(s>=6&&o>=.01)for(const[v,d,S]of[[t,o,-1],[e,r,1]]){const x=m0(a.clone().multiplyScalar(S)),p=n.vertex(m0(v),x,0,0),y=b=>n.vertex(m0(v.clone().addScaledVector(b,d)),x,b.dot(f)*d,b.dot(c)*d);n.tri(p,y(S>0?u:h),y(S>0?h:u))}n.quad(m0(t.clone().addScaledVector(u,o)),m0(t.clone().addScaledVector(h,o)),m0(e.clone().addScaledVector(h,r)),m0(e.clone().addScaledVector(u,r)))}}const o1=new Q(0,1,0),g0=(n,t,e)=>new Q(t*Math.cos(n),e,t*Math.sin(n));function ga(n,t){const e=o0(3090),o=new _e,r=t("bark");function s(d,S,x,p,y,b,k,M=2){const m=g0(S+Math.PI/2,1,0),R=g0(S,x,y);o.seed=k;const q=m.clone().multiplyScalar(8e-4);let O=[d.clone().sub(q),d,d.clone().add(q)];for(let L=1;L<=M;L++){const J=L/M,K=d.clone().addScaledVector(R,J).addScaledVector(o1,-b*J*J),ee=p*(.035+.965*Math.sin(J*Math.PI)**.64),ue=K.clone().addScaledVector(o1,-.24*ee),P=[ue.clone().addScaledVector(m,-ee),K,ue.clone().addScaledVector(m,ee)];for(let I=0;I<2;I++)o.quadUV(m0(O[I]),m0(P[I]),m0(P[I+1]),m0(O[I+1]),[I/2,(L-1)/M],[I/2,J],[(I+1)/2,J],[(I+1)/2,(L-1)/M]);O=P}}function a(d,S,x){Oe(r,d,S,.005,.0015,3);const p=e()*.5;for(let y=0;y<11;y++){const b=y*2.4+S.x*.9;s(d.clone().lerp(S,y/10),b,.06+e()*.085,.023+e()*.025,.035+e()*.086,.045+e()*.075,p+.18*e())}if(x&&e()<.34)for(let y=0;y<6;y++)s(S,y*1.047,.044,.03,.055+e()*.029,.025,x)}function f(d,S,x,p,y,b=0){const k=Ce(d,S,x);for(let M=0;M<8;M++){const m=M*2.4+d,R=k.clone().add(g0(m,y*.58,p*(.34+e()*.31)));Oe(r,k,R,.017,.006,5);for(let q=0;q<5;q++){const O=m+q*.91-1.82,L=R.clone().add(g0(O,y*(.34+e()*.45),p*(.08+e()*.35)));a(R,L,b)}}}for(let d=11.82;d<25.6;d+=.245+e()*.1)f(d,-1.245,.678,.48+.22*e(),.235);for(const[d,S,x]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const p=Ce(d,-1.76,.67);for(let y=-2;y<=2;y++){const b=p.clone().lerp(Ce(d+y*.38,-1.68,.69+S),.62),k=Ce(d+y*.43,-1.63+e()*.21,.67+S+e()*.37);Oe(r,p,b,.026,.017),Oe(r,b,k,.018,.009);for(let M=0;M<8;M++){const m=k.clone().lerp(b,e()**2),R=m.clone().add(g0(2.4*M,.19+e()*.24,e()*.45-.12));Oe(r,m,R,.009,.004,4);for(let q=0;q<4;q++)a(R,R.clone().add(g0(q*1.57,.12+e()*.15,e()*.43-.22)),x)}}}for(const d of[19.13,23.93,24.33]){const S=Ce(d,-1.36,1.43+e()*.35);Oe(r,Ce(d+.09,-1.39,.67),S,.038,.023);for(let x=0;x<23;x++)s(S,x*2.4,.3+e()*.25,.058,.26+e()*.48,.14+x*.04,.735,8)}for(const[d,S]of[[18.92,3.74],[19.5,3.24],[20.24,3.12]]){const x=Ce(d,-2.25,S);Oe(t("palmBark"),Ce(d-.19,-2.53,0),x,.17,.099,10);for(let p=0;p<10;p++){const y=p*2.4+d,b=x.clone().add(g0(y,.46,.76-p*.059));Oe(t("palmBark"),x,b,.045,.022),s(b,y,1.18+e()*1.02,.27+e()*.13,1.42-p*.091,.77+e()*.64,.44+e()*.18,14)}}const c=Ce(7.5,-1.83,2.36);Oe(t("palmBark"),Ce(7.26,-1.85,1.37),c,.165,.121,9);for(let d=0;d<17;d++){const S=d*2.4,x=c.clone().add(g0(S,.48,.71-d*.056));Oe(r,c,x,.026,.015);for(let p=-8;p<=8;p++)s(x,S+p*.123,.69-.003*p*p,.047,.75-d*.044,.25+e()*.31,.33+e()*.29,4)}for(let d=6.57;d<8.82;d+=.31)f(d,-1.3,1.38,.19,.24,.81);const i=Ce(11.84,-1.54,1.31);Oe(t("palmBark"),Ce(11.82,-1.54,.684),i,.14,.109,9);for(let d=0;d<19;d++){const S=d*2.4,x=.63+.15*e(),p=.95-.032*d;let y=i;for(let b=1;b<=20;b++){const k=b/20,M=i.clone().add(g0(S,x*k,p*k-.38*k*k));if(Oe(r,y,M,.009,.007,3),b>=3)for(const m of[-1,1])s(M,S+m*1.12,.176*Math.sin(k*2.99),.011,.088,.045,.24);y=M}}for(const d of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])f(d,-1.45,.68,.9+.47*e(),.42,d<13?.81:.91);const l=Ce(13.43,2.26,2.57);Oe(r,Ce(13.75,2.33,0),l,.133,.085,9);const u=[Ce(13.04,2.37,3.15),Ce(13.79,2.13,2.96),Ce(13.39,1.76,3.34)];for(const d of u)Oe(r,l,d,.078,.051,9);for(let d=0;d<13;d++){const S=u[d%3],x=S.clone().add(g0(d*2.4,.23+e()*.23,.04+e()*.2)),p=x.clone().add(g0(d*2.4+.38,.39+e()*.64,.11+e()*.84));Oe(r,S,x,.042,.03),Oe(r,x,p,.03,.013);for(let y=0;y<12;y++){const b=p.clone().add(g0(y*2.4,.52,e()*.83-.31));Oe(r,p,b,.014,.004,4);for(let k=0;k<6;k++)a(b,b.clone().add(g0(k,.28,e()*.55-.26)),0)}}const h=je({key:"W1-garden",translucency:!0,surface:`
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
}`});h.side=nt;const v=new We(o.build(),h);v.name="W1-garden",v.castShadow=v.receiveShadow=!0,n.add(v)}const n1=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],wa=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],I1=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],_o=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],Lo=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],Fo=wa;function Jt(n){const[t,e,o,r]=Sn(n);return(s,a,f=0)=>{if(s<t-f||s>o+f||a<e-f||a>r+f)return!1;if(j0(s,a,n))return!0;if(f>0){for(let c=0,i=n.length-1;c<n.length;i=c++)if(C1(s,a,...n[i],...n[c])<f)return!0}return!1}}const xa=Jt(Fo),ba=Jt(_o),ya=Jt(I1),Sa=Jt(Lo);function wo(n,t){return ya(n,t)||Sa(n,t)}function Ma(){const n=document.createElement("canvas");n.width=2048,n.height=1024;const t=n.getContext("2d");t.fillStyle="black",t.fillRect(0,0,2048,1024);const e=1024/24;function o(a,f){t.beginPath();for(const[c,i]of a)t.lineTo(c,i);t.closePath(),t.fillStyle=f,t.fill()}function r(a,f){t.strokeStyle=f,t.lineWidth=a,t.stroke()}for(const[a,f,c,i,l]of[[0,-189,8,Fo,I1],[1024,-141,80,_o,Lo]]){if(t.save(),t.beginPath(),t.rect(a,0,1024,1024),t.clip(),t.setTransform(e,0,0,e,a-f*e,-c*e),t.lineJoin="round",!a){const u=Ho.surfaces.find(h=>h.id==="north-pool-lawn");o(u.outline,"#004000");for(const h of Ho.surfaces)if(h.finish==="crazy-paving"){h.outline&&o(h.outline,"#400000");for(const v of h.lines??[]){t.beginPath();for(const[d,S]of v)t.lineTo(d,S);r(h.width,"#400000")}}}o(l,"#00ff00"),r(.1,"rgba(0,255,115,0.42)"),o(i,"#ffff00"),r(.055,"#00ff00"),t.globalCompositeOperation="lighter";for(let u=0;u<8;u++)r(.72+u*.03,"#00000e");t.restore()}const s=new Ro(n);return s.flipY=!1,s.generateMipmaps=!1,s.minFilter=At,s}const[ao,a1]=W0.gateway.points,yt=Je(W0.lane.from,[W0.lane.to[0]-W0.lane.from[0],W0.lane.to[1]-W0.lane.from[1]]),Pt=Je(ao,[a1[0]-ao[0],a1[1]-ao[1]]),_1=-Be(Pt,yt.ox,yt.oz)[1]/(Pt.cx*yt.ax+Pt.cz*yt.az),Ze=Je(se(yt,_1,0),[Pt.cx,Pt.cz]),n0=Je(x0.foot,[x0.toward[0]-x0.foot[0],x0.toward[1]-x0.foot[1]]),De=.6,C0=x0.end,X0=x0.risers,{foot:so,toward:s1}=et.steps,eo=Je(so,[s1[0]-so[0],s1[1]-so[1]]),P0=Je(Dt.axis.origin,Dt.axis.along),No={id:"elena-south",name:"Calle Elena (south)",pts:[Dt.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},U0=Je(Ne.foot,[Ne.toward[0]-Ne.foot[0],Ne.toward[1]-Ne.foot[1]]),Wo=15.8,dt=[-154.45,99.4],Xt=se(U0,Wo,0),Ve=Je(dt,[Xt[0]-dt[0],Xt[1]-dt[1]]),h0=Math.hypot(Xt[0]-dt[0],Xt[1]-dt[1]),L1={id:"eva-west",name:"Calle Eva",pts:[No.pts[3],Ne.foot,se(U0,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},b0=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[W0.lane.from,W0.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},No,{id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],dt],hw:.85,front:2.3,walk:[0,99],kind:2},L1],Re=Je(d0.frame.origin,d0.frame.along),f0=d0.frame.length,Me=d0.frame.halfWidth,Se=d0.level.rise,Tt=Se+2.65,Bt=.087,Kt=.94,pt=.94,jo=d0.doors.map(n=>{const t=Math.max(n.along,d0.level.rampLength+pt+.26+n.width/2),e=n.width/2+.26+pt/2;return{...n,along:t,bays:[t-e,t+e]}});function xo(n,t,e=0){return Math.abs(t)<=Me+Kt-e&&jo.some(o=>o.side*t>0&&o.bays.some(r=>Math.abs(r-n)<pt/2-e))}const _t=Q0.points.map(([n,t])=>Be(Re,n,t)),Xe={a0:f0,a1:(_t[0][0]+_t[1][0])/2,hw:Math.abs(_t[0][1]-_t[1][1])/2},ka={a0:-1.6},a0={a0:Xe.a1,a1:Xe.a1+5,hw:1.7,path:.95},Ye=Je([-170.75,68.45],[.3,.954]),w0=1.15,r0=7.4,Le=1.45,k0=De+2.85,bo=[-176.66,20.09],yo=[-128.57,91.95],za=-.16,xe={x0:-185,x1:-168.3,z0:10.6,z1:29.4},s0=[{id:"walk-apron",f:Re,a0:ka.a0,a1:.02,c0:-Me,c1:Me,kind:1,y:0},{id:"walkway",f:Re,a0:0,a1:f0,c0:-Me,c1:Me,kind:2,y:Se},{id:"walk-court",f:Re,a0:Xe.a0,a1:Xe.a1,c0:-Xe.hw,c1:Xe.hw,kind:2,y:Se},{id:"miguel",f:Ye,a0:0,a1:r0,c0:-Le,c1:Le,kind:2,y:De},{id:"junction",f:Je([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:Re,a0:a0.a0,a1:a0.a1-.5,c0:-.95,c1:a0.path,kind:1,y:Se},{id:"miguel-return",f:Ve,a0:-.25,a1:h0,c0:-1.27,c1:1.27,kind:2,y:De}];function Pa(n,t){if(n<0)return 0;const{rampAcross:e,rampLength:o,risers:r}=d0.level;return t>e[0]?Math.min(1,n/o)*Se:Se*r.filter(s=>n>=s).length/r.length}function Ta(n,t){return n<0?0:n>=Ne.end?.5+(De-.5)*Math.min(1,(n-Ne.end)/(Wo-Ne.end)):t>=Ne.across[0]&&t<=Ne.across[1]?.5*Ne.risers.filter(e=>n>=e).length/Ne.risers.length:.5*n/Ne.end}function F1(n,t){const e=da(n,t);if(e!==void 0)return e;const o=kn(n,t);if(o!==void 0)return o;const[r,s]=Be(Re,n,t);if(r>=0&&r<=f0&&Math.abs(s)<=Me)return Pa(r,s);if(xo(r,s))return Se+Bt;if(r>f0&&r<=Xe.a1&&Math.abs(s)<=Xe.hw||r>Xe.a1&&r<=a0.a1+.3&&Math.abs(s)<=a0.hw+.3)return Se;const[a,f]=Be(eo,n,t);if(a>=0&&a<=et.steps.end&&Math.abs(f)<=et.steps.width/2)return .5*et.steps.risers.filter(x=>a>=x).length/et.steps.count;const[c,i]=Be(n0,n,t);if(c>0&&Math.abs(i)<2.2)return c>=C0?De:i>=x0.across[0]?De*X0.filter(x=>c>=x).length/X0.length:De*c/C0;const[l,u]=Be(U0,n,t);if(l>=0&&l<Wo+1.1&&Math.abs(u)<1.1)return Ta(l,u);const[h,v]=Be(Ve,n,t);if(h>-.5&&h<=h0&&Math.abs(v)<1.4)return De;const[d,S]=Be(Ye,n,t);return d>-1&&d<r0+1&&Math.abs(S)<2||K0(b0[4],n,t).d<2?De:0}function K0(n,t,e){let o={d:1/0,s:0,side:0},r=0;for(let s=0;s+1<n.pts.length;s++){const a=n.pts[s],f=n.pts[s+1],c=f[0]-a[0],i=f[1]-a[1],l=Math.hypot(c,i);let u=((t-a[0])*c+(e-a[1])*i)/(l*l);u=Math.max(0,Math.min(1,u));const h=a[0]+c*u,v=a[1]+i*u,d=Math.hypot(t-h,e-v);d<o.d&&(o={d,s:r+u*l,side:Math.sign(c*(e-a[1])-i*(t-a[0]))}),r+=l}return o}function u0(n,t,e,o=0){const[r,s]=Be(n.f,t,e);return r>=n.a0-o&&r<=n.a1+o&&s>=n.c0-o&&s<=n.c1+o}function D0(n,t,e,o,r){return[se(n,t,o),se(n,e,o),se(n,e,r),se(n,t,r)]}function Aa(n,t){const e=[];for(let o=0;o+1<n.pts.length;o++){const r=n.pts[o],s=n.pts[o+1],a=s[0]-r[0],f=s[1]-r[1],c=Math.hypot(a,f),i=a/c,l=f/c,u=-l*t,h=i*t,v=.02;if(e.push([[r[0]-i*v+u,r[1]-l*v+h],[s[0]+i*v+u,s[1]+l*v+h],[s[0]+i*v-u,s[1]+l*v-h],[r[0]-i*v-u,r[1]-l*v-h]]),o>0){const d=[];for(let S=0;S<16;S++){const x=S/16*Math.PI*2;d.push([r[0]+Math.cos(x)*t,r[1]+Math.sin(x)*t])}e.push(d)}}return e}const Da=new T0(Re.ox,Re.oz,Re.ax,Re.az),N1=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function r1(n=new pe(1,1,1),t="stucco"){return je({key:t,uniforms:{uTint:{value:n},uWalkF:{value:Da},uStains:ve.uStains},surface:N1+`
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
}`})}function Ca(){return je({key:"painted",surface:N1+`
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
}`})}const W1=`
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
`;function qa(n){return je({key:"ground",physical:!0,uniforms:{...n,uPoolPlan:{value:Ma()}},surface:W1+`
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
    // Reset grout only under the transverse drain on the south branch.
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
    c = terracottaTile(grid + vec2(0.0,1.5 * pitch), pitch, 0.0, rough, h);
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
    if (branch && abs(sg.x)<0.048) {
      float slot = step(abs(sg.x),0.035)*smoothstep(0.22,0.3,abs(fract(sg.y*38.0)-0.5))*resolved(0.03);
      c = vec3(0.13,0.08,0.055)*(1.0-0.82*slot);
      rough=0.67;
      h=-0.002-0.006*slot;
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
}`})}function Ra(n="terracotta"){return je({key:n,surface:W1+`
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
}`})}function Ea(){return je({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function Ga(){return je({key:"roof",surface:`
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
}`})}function Lt(n=new pe(.28,.14,.07),t="timber"){return je({key:t,physical:!0,uniforms:{uTone:{value:n}},surface:`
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
}`})}function So(n,t){return je({key:t,uniforms:{uIron:{value:n}},surface:`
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
}`})}function Ia(){return je({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function _a(){const n=je({key:"awning",surface:`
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
}`});return n.side=nt,n}function ro(n="leaves",t=.55){const e=je({key:n,translucency:!0,uniforms:{uLeafRough:{value:t}},vertexBegin:`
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
}`});return e.side=nt,e}function i1(n=new pe(.2,.15,.11),t="bark"){return je({key:t,uniforms:{uBark:{value:n}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function La(){return je({key:"pot",surface:`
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
}`})}function Zt(n=null,t=new pe(.78,.78,.74),e="ceramic"){return je({key:e,physical:!0,params:n?{map:n}:{},uniforms:{uCer:{value:t}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function Fa(){return je({key:"coping",surface:`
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
}`})}function Na(){return je({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function Wa(){return je({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function ja(){return je({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function Ua(){return je({key:"water",physical:!0,surface:`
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
}`})}function Va(){return je({key:"pooltile",physical:!0,surface:`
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
}`})}function c1(n=6){return je({key:"lanternglass",uniforms:{uGlow:{value:n}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function Ba(){const n=je({key:"lanternpane",transparent:!0,surface:`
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
}`});return n.transparent=!0,n.depthWrite=!1,n.side=nt,n}function it(n,t){return je({key:t,uniforms:{uCloth:{value:n}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function Oa(){return je({key:"coir",surface:`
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
}`})}function Ha(){return je({key:"soilmound",surface:`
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
}`})}function Ya(n,t){const e=document.createElement("canvas");e.width=1536,e.height=192;const o=e.getContext("2d");o.fillStyle="#151814",o.fillRect(0,0,1536,192),o.fillStyle="#fff4db",o.textAlign="center",o.font="156px serif";const r=new Ro(e);r.colorSpace=P1;const s=Zt(r,new pe(.95,.94,.89),"W1-letters"),a=[],f=[],c=[];let i=13.21,l=0;for(const v of"CALLE DE MIGUEL"){if(v===" "){i-=.09;continue}o.fillText(v,(l+.5)*116,149,88),t("ironBlack",i-.04,i+.04,.97,.991,1.976,2.15);for(const[S,x]of[[0,1],[1,1],[0,0],[1,0]])a.push(...m0(Ce(i+(.5-S)*.079,.968,2.063+(x-.5)*.167))),f.push((l+S)*116/1536,x);const d=l*4;c.push(d,d+2,d+1,d+2,d+3,d+1),i-=.085,l++}const u=new G0;u.setAttribute("position",new He(a,3)),u.setAttribute("uv",new He(f,2)),u.setAttribute("aSeed",new He(new Array(a.length/3).fill(0),1)),u.setIndex(c),u.computeVertexNormals(),s.side=nt;const h=new We(u,s);h.name="W1-sign",h.receiveShadow=!0,n.add(h)}function Xa(n,t,e,o){const r=e("ironBlack"),s=e("ironGreen");function a(i,l,u,h){const v=h/2;t("lanternPane",i-v*.82,i+v*.82,l-v*.82,l+v*.82,u,u+h*1.32);for(const S of[-1,1])for(const x of[-1,1]){const p=Ce(i+S*v*.78,l+x*v*.78,u),y=Ce(i+S*v,l+x*v,u+h*1.35);Oe(r,p,y,.01),Oe(r,y,Ce(i,l,u+h*1.87),.018)}t("ironBlack",i-v*.86,i+v*.86,l-v*.86,l+v*.86,u-.014,u+.014),t("ironBlack",i-v*1.15,i+v*1.15,l-v*1.15,l+v*1.15,u+h*1.31,u+h*1.36);const d=(S,x,p)=>m0(Ce(i+(S===0||S===3?-x:x),l+(S<2?-x:x),u+h*p));for(let S=0;S<4;S++){const x=(S+1)%4;r.quad(d(x,v*1.15,1.36),d(S,v*1.15,1.36),d(S,.018,1.86),d(x,.018,1.86))}Oe(r,Ce(i,l,u+h*1.72),Ce(i,l,u+h*2.07),.035,.012)}function f(i,l,u,h,v){const d=i-u/2,S=i+u/2;t("painted",d-.055,S+.055,l-.19,l+.08,h-.19,h),t("terracotta",d-.05,S+.05,l-.205,l+.12,h,h+.032),t("painted",d-.07,S+.07,l-.18,l+.08,v,v+.085),t("painted",d-.105,S+.105,l-.21,l+.04,v+.085,v+.14);const x=Math.round(u/.109);for(let p=0;p<=x;p++){const y=d+p*u/x;t("ironGreen",y-.009,y+.009,l-.169,l-.15,h+.03,v)}for(const p of[h+.08,h+.48,h+.56,v-.55,v-.47,v-.04]){t("ironGreen",d-.012,S+.012,l-.178,l-.153,p,p+.021);for(const y of[d,S])t("ironGreen",y-.011,y+.011,l-.16,l+.06,p,p+.021)}}o.forEach(({s:i,face:l,width:u,sill:h,head:v},d)=>{if(d)for(const x of[-1,1]){const p=i+x*u*.25;t("timberBench",p-u*.245,p+u*.245,l+.077,l+.122,h,v);for(const y of[-1,1]){const b=p+y*(u*.25-.032);t("timberDark",b-.029,b+.029,l+.047,l+.079,h,v)}for(let y=h+.09;y<v-.05;y+=.055)t("timberDark",p-u*.25+.061,p+u*.25-.061,l+.064,l+.08,y,y+.043)}if(!d){t("timberBench",i-.405,i+.405,l+.092,l+.122,h,v),t("timber",i-.322,i+.322,l+.07,l+.092,h+.092,v-.1),t("timberBench",i-.295,i+.295,l+.062,l+.07,h+.123,v-.128);for(const x of[-1,1]){const p=i+x*.37;t("timberDark",p-.036,p+.036,l+.035,l+.1,h,v)}for(let x=0;x<48;x++){const p=i-.48+x*.02;t("painted",p,p+.02,l-.064,l+.014,h-.15-.045*Math.sin(Math.PI*(x%12)/12),h)}t("terracotta",i-.5,i+.5,l-.052,l+.119,h-.044,h+.011);for(const x of[-1,1]){const p=i+x*(u/2+.055);t("painted",p-.055,p+.055,l-.047,l+.02,h-.14,v+.043)}for(let x=0;x<46;x++){const p=(x-23)*.026,y=2.59+.122*Math.cos(5.1*p);t("stucco",i+p,i+p+.026,.985,1.26,2.46,y),t("painted",i+p,i+p+.026,.804,1.32,y-.006,y+.065),t("coping",i+p,i+p+.026,.846,.99,y-.043,y-.005)}return}t("stucco",i-u/2,i+u/2,l,l+.047,h,h+.49),t("stucco",i-u/2,i+u/2,l,l+.047,v-.23,v),t("terracotta",i-u/2,i+u/2,l-.02,l+.06,h+.49,h+.515),t("stucco",i-u/2-.035,i+u/2+.035,l-.148,l+.005,0,h-.19),t("painted",i-u/2-.05,i+u/2+.05,l-.175,l-.14,0,.756),f(i,l,u,h,v),t("timberDark",i-.48,i+.48,l-.011,l+.025,4.18,5.54),f(i,l,.96,4.18,5.54);const S=i+.99;t("ironBlack",S-.05,S+.05,l-.045,l+.02,2.42,2.86),Oe(r,Ce(S,l,2.56),Ce(S,l-.45,2.56),.017);for(let x=0;x<22;x++){const p=y=>Ce(S,l-.22+.17*Math.cos(y),2.44+.12*Math.sin(y));Oe(r,p(x*.237),p((x+1)*.237),.008)}for(const x of[.093,.303]){const p=y=>Ce(S,l-x+.072*Math.cos(y)*(1-y/10),2.485+.067*Math.sin(y)*(1-y/10));for(let y=0;y<20;y++)Oe(r,p(.3*y),p(.3*(y+1)),.006)}a(S,l-.44,2.565,.225)}),Ya(n,t);for(const[i,l,u]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){t("painted",i,l,u-.032,u,3.52,3.6),t("stucco",i,l,u-.12,1.93,6.23,6.36),t("coping",i,l,u-.19,u-.12,6.29,6.36);const h=Math.ceil((l-i)/.166);for(let v=0;v<h;v++){const d=i+(v+.5)*(l-i)/h;Oe(e("roof"),Ce(d,u-.2,6.39),Ce(d,1.95,6.54),.083,.071,10)}}Oe(e("painted"),Ce(19.63,1.046,.59),Ce(19.63,1.046,6.28),.044);for(const i of[.84,3.48,5.92])t("ironGreen",19.6,19.66,1.05,1.15,i,i+.029),Oe(s,Ce(19.63,1.046,i),Ce(19.63,1.046,i+.029),.05,.05,10);for(let i=0;i<30;i++){const l=-1.93+i*.031,u=2.02+.14*Math.sin(i*Math.PI/30);t("stucco",8.84,9.16,l,l+.031,1.97,u),t("painted",8.8,9.2,l,l+.031,u-.01,u+.042)}t("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),t("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),t("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),t("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),Oe(s,Ce(9.58,-1.88,1.05),Ce(9.58,-1.88,3.58),.057,.034,10),Oe(s,Ce(9.58,-1.88,1.05),Ce(9.58,-1.88,1.37),.14,.07,10),a(9.58,-1.88,3.57,.29);for(let i=0;i<=30;i++){const l=-.905+i*.0314;t("steel",10.046,10.152,l,l+.006,.577,.581)}for(let i=0;i<3;i++)for(let l=0;l<2;l++)t("ironBlack",10.11+i*.06,10.14+i*.06,-1.26+.11*l,-1.17+.11*l,.578,.581);function c(i,l,u,h,v,d){const S=(y,b)=>m0(Ce(y,b,ut(y)+d)),x=[S(l,h),S(l,v),S(u,v),S(u,h)];e(i).quad(x[0],x[1],x[2],x[3]);const p=d<=.005?d+.001:d-.0049;for(let y=0;y<4;y++){const b=x[y],k=x[(y+1)%4];e(i).quad([b[0],b[1]-p,b[2]],[k[0],k[1]-p,k[2]],k,b)}}c("ironBlack",8.51,8.89,-.514,-.124,.003),c("pot",8.52,8.88,-.503,-.137,.005);for(let i=0;i<19;i++)c("terracotta",8.535+.018*i,8.539+.018*i,-.49,-.15,.006);c("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[i,l,u,h]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const v=l-h/2,d=l+h/2,S=i-u/2,x=i+u/2;if(c("ironBlack",S,x,v,d,.003),c(i<15?"coping":"ironGreen",S+.012,x-.012,v+.012,d-.012,.005),i>15){for(let p=v+.025;p<d-.018;p+=.016)c("ironBlack",S+.018,x-.018,p,p+.005,.0065);if(i<29)for(let p=S+.025;p<x-.018;p+=.022)c("ironBlack",p,p+.004,v+.018,d-.018,.0075);for(const p of[-.019,.019])c("ironBlack",i-.01,i+.01,l+p-.015,l+p+.015,.009)}else c("ironBlack",i-.013,i+.013,l-.011,l+.011,.007)}}const l1=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function Ka(n,t){const e=new Z0;e.name="W1";const o=new Map;function r(p){return o.has(p)||o.set(p,new _e),o.get(p)}const s=(p,y,b)=>{const[k,M]=p===Qt?G1(y):vo(p,y);return[k,b,M]},a=(p,y,b,k,M,m,R)=>{const[q,O]=vo((y+b)/2,(k+M)/2);m>0&&r(p).quad(s(y,k,m),s(b,k,m),s(b,M,m),s(y,M,m)),r(p).obox(q,O,Yt.ax,Yt.az,b-y,M-k,m,R)};function f(p,y,b,k=!0){const M=new We(y.build(),b);M.name=p,M.receiveShadow=!0,M.castShadow=k,e.add(M)}const c=new _e;for(let p=1;p<ht.length;p++){const[y,b]=ht[p-1],[k,M]=ht[p],m=p===4?1.12:1.03;c.quad(s(y,-m,b),s(y,m,b),s(k,m,M),s(k,-m,M));for(const R of[-1,1]){if(R<0&&y===10.1)continue;const q=m*R,O=[s(y,q,0),s(k,q,0),s(k,q,M),s(y,q,b)];R<0&&O.reverse(),r("stucco").quad(O[0],O[1],O[2],O[3])}}const i=r("stucco");c.quad(s(10.1,-1.5,.57),s(10.1,-1.03,.57),s(11.5,-1.03,.57),s(11.5,-1.5,.57)),i.quad(s(11.5,-1.5,0),s(10.1,-1.5,0),s(10.1,-1.5,.57),s(11.5,-1.5,.57));function l(p,y,b,k){i.quad(s(p,y,0),s(p,b,0),s(p,b,k),s(p,y,k))}l(2,-1.03,1.03,.85),l(11.5,-1.12,-1.5,.57),l(11.5,1.03,1.12,.57),f("W1-paving",c,t,!1),a("stucco",6.4,10.09,1,1.1,0,.98),a("lawn",6.4,9.99,1.1,2.22,0,.938),a("painted",9.99,10.09,1.1,2.22,0,.98),a("stucco",6.4,9.12,-2.38,-1.01,0,1.05),a("stucco",9.12,10.1,-1.11,-1.01,0,1.055),a("stucco",10,10.1,-2.38,-1.11,0,1.055),a("lawn",9.12,10,-2.38,-1.11,0,1.018),a("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),a("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),a("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),a("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),a("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const p of[-1,1]){const y=p<0?-1.08:.99,b=y+.09,k=r("painted"),M=ut(2)+.023,m=ut(6.4)+.023;k.quad(s(2,y,M),s(2,b,M),s(6.4,b,m),s(6.4,y,m));for(const[R,q,O]of[[2,6.4,b],[6.4,2,y]])k.quad(s(R,O,0),s(q,O,0),s(q,O,ut(q)+.023),s(R,O,ut(R)+.023));k.quad(s(2,y,0),s(2,b,0),s(2,b,M),s(2,y,M)),k.quad(s(6.4,b,0),s(6.4,y,0),s(6.4,y,m),s(6.4,b,m))}a("ironBlack",10.045,10.155,-.91,.045,.565,.578),a("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),a("stucco",11.5,13.5,-2.11,-1.89,0,2.3),a("stucco",11.5,11.7,-3.12,-2.11,0,2.3),a("soil",11.5,24.95,-1.9,-.94,0,.69),a("painted",11.5,24.95,-.99,-.91,0,.707);const u=r("painted"),h=s(24.95,-.91,.707),v=s(24.95,-.99,.707),d=s(25.78,-.758,.8),S=s(25.78,-.878,.8);u.quad(v,h,d,S),u.quad(h,s(24.95,-.91,0),s(25.78,-.758,0),d),u.quad(v,S,s(25.78,-.878,0),s(24.95,-.99,0)),r("soil").quad(s(24.95,-1.9,.69),s(24.95,-.94,.69),s(25.78,-.82,.69),s(25.78,-1.9,.69)),u.quad(s(25.78,-.758,0),s(25.78,-.878,0),S,d),a("painted",11.49,11.6,-1.89,-.99,0,.707),a("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),a("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),a("coping",11.49,11.75,.96,3.31,2.49,2.535),a("coping",11.75,13.652,.96,1.29,2.49,2.535),a("coping",14.848,15.42,.96,1.29,2.49,2.535);function x(p,y,b,k){const{s:M,face:m,width:R,sill:q,head:O}=l1[p],L=M-R/2,J=M+R/2,K=p===0?1.26:1.91;a("stucco",y,L,m,K,0,k),a("stucco",J,b,m,K,0,k),a("stucco",L,J,m,K,0,q),a("stucco",L,J,m,K,O,k),a("timberDark",L,J,m+.12,m+.18,q,O),p&&a("painted",y,b,m-.05,m,0,.81)}x(0,11.52,15.42,2.49),x(1,15.42,19.72,6.26),x(2,19.72,25.65,6.26),a("stucco",11.52,11.72,1.26,3.28,0,2.49),ga(e,r),Xa(e,a,r,l1),e.userData.dispose=()=>{e.removeFromParent(),e.traverse(p=>{var y;p instanceof We&&(p.geometry.dispose(),(p.name==="W1-garden"||p.name==="W1-sign")&&((y=p.material.map)==null||y.dispose(),p.material.dispose()))})};for(const[p,y]of o)f("W1-"+p,y,n[p]);return e}function Ft(n,t,e,o){const r=t.map(([s,a,f])=>[s,o??a-e,f]);n.quad(...t),n.quad(r[3],r[2],r[1],r[0]);for(let s=0;s<4;s++){const a=(s+1)%4;n.quad(r[s],r[a],t[a],t[s])}}function Mo(n,t){const e=t.length-1;for(let u=1;u<=e;u++){const h=t[u-1],v=t[u];for(let d=0;d<4;d++){const S=(d+1)%4;n.quad(h[d],h[S],v[S],v[d])}}const[o,r,s,a]=t[0];n.quad(a,s,r,o);const[f,c,i,l]=t[e];n.quad(f,c,i,l)}function Za(n,t,e){const o=o0(2708),r=n(je({key:"eva-leaf",params:{side:nt},translucency:!0,surface:`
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
}`})),s=n(t.bark),a=new Q(0,1,0),f=m=>m.toArray();function c(m,R,q,O=q*.65){const L=R.clone().sub(m).normalize(),J=L.clone().cross(Math.abs(L.y)>.96?new Q(1,0,0):a).normalize(),K=L.clone().cross(J),ee=q>.036?8:3;let ue=m.clone().addScaledVector(J,q),P=R.clone().addScaledVector(J,O);for(let I=1;I<=ee;I++){const ae=Math.PI*2*I/ee,ce=J.clone().multiplyScalar(Math.cos(ae)).addScaledVector(K,Math.sin(ae)),re=m.clone().addScaledVector(ce,q),de=R.clone().addScaledVector(ce,O);s.quad(f(ue),f(re),f(de),f(P)),q>.024&&(s.quad(f(m),f(re),f(re),f(ue)),s.quad(f(R),f(P),f(P),f(de))),ue=re,P=de}}function i(m,R,q,O,L,J=0){if(q<.001)return;const K=Math.cos(R),ee=Math.sin(R),ue=m.clone().add(new Q(K*q,O,ee*q)),P=m.clone().lerp(ue,.49);P.y+=q*.21,r.seed=J+o();for(const I of[-1,1]){const ae=P.clone().add(new Q(ee*L*I,-L*.38,-K*L*I)),ce=m.clone().lerp(ue,.81).add(new Q(ee*L*I*.66,q*.08,-K*L*I*.66));r.quadUV(f(m),f(ae),f(ce),f(ue),[.5,0],[.5+I*.5,.48],[.5+I*.33,.81],[.5,1])}}function l(m,R,q,O=0){const L=o()*6;for(let J=0;J<q;J++){const K=R*(.51+.6*o());i(m,L+J*2.4,K,K*(o()*1.9-.96),K*(O?.43:.24),O)}}function u(m,R,q,O,L=0){for(let J=0;J<O*(.55+e*.45);J++){const K=J*2.4,ee=q*Math.sqrt(o()),ue=m.clone().add(new Q(Math.cos(K)*ee,R*(.5+o()*.51),Math.sin(K)*ee));c(m,ue,.009,.003);for(let P=1;P<=3;P++)l(m.clone().lerp(ue,P/3),.067+q*.13,6);L&&o()<.23&&l(ue,.048,7,L)}}for(const[m,R]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let q=m;q<R;q+=.14)u(new Q(q,Fe(q)+.05,1.31),.24+o()*.092,.111,9);for(let q=m+.51;q<R;q+=1.26+o()*.75)u(new Q(q,Fe(q)+.05,2.1+o()*.49),.4+o()*.48,.31,18,1)}for(const[m,R]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let q=m;q<R;q+=.26)u(new Q(q,m>32?.66:Fe(m)+.26,m>32?-2.067:-1.26),.33+o()*.43,.17,14,o()<.5?2:1);function h(m,R,q,O,L){const J=m.clone().add(new Q(Math.cos(R)*q,q*(.31+o()),Math.sin(R)*q));if(m.x<22?J.z=Math.max(-1.14,J.z):J.z=Math.max(-3.19,Math.min(-2.28,J.z)),L>.035){const K=m.clone().lerp(J,.43);K.y-=.09*q,K.x+=.11*q*Math.sin(R),c(m,K,L,L*.83),c(K,J,L*.83,L*.64)}else c(m,J,L,L*.64);if(O)for(let K=0;K<3;K++)h(J,R+K*2.1+o(),q*.66,O-1,L*.56);else for(let K=0;K<4;K++)l(m.clone().lerp(J,.25*(K+1)),.263,9)}const v=new Q(31.47,.82,-3.05),d=n(t.pot);for(let m=0;m<20;m++){const R=(q,O,L)=>[v.x+Math.cos(q*Math.PI/10)*O,L,v.z+Math.sin(q*Math.PI/10)*O];d.quad(R(m,.18,.82),R(m,.265,1.24),R(m+1,.265,1.24),R(m+1,.18,.82)),d.quad(R(m,.27,1.19),R(m,.27,1.26),R(m+1,.27,1.26),R(m+1,.27,1.19)),n(t.soil).quad(R(m,0,1.24),R(m+1,.27,1.24),R(m+1,.27,1.24),R(m,.27,1.24))}const S=new Q(31.31,2.14,-2.91);c(v,S,.042);for(let m=0;m<8;m++)h(S,m*2.4,.23+.03*m,1,.018);u(new Q(31.47,1.21,-3.05),.32,.21,14);const x=new Q(17.34,.87,-1.31),p=new Q(17.21,2.62,-1.21),y=new Q(17.43,1.63,-1.26),b=[[x,.135],[x.clone().lerp(y,.68),.111],[y,.11],[y.clone().lerp(p,.22),.099],[p,.078]];for(let m=0;m<12;m++){let R=function(q,O){const[L,J]=b[q],K=O*Math.PI/6;return f(L.clone().add(new Q(Math.cos(K)*J,0,Math.sin(K)*J)))};for(let q=1;q<b.length;q++)s.quad(R(q-1,m),R(q,m),R(q,m+1),R(q-1,m+1));s.quad(f(p),R(4,m+1),R(4,m+1),R(4,m))}for(const m of[-1,1]){const R=y.clone().lerp(p,m<0?.39:.68),q=R.clone().add(new Q(m*.24,.32,.055)),O=q.clone().add(new Q(m*.46,.43,.19));c(R,q,.069,.054),c(q,O,.057,.039),h(O,m<0?2.7:.31,.58,2,.039)}for(let m=0;m<12;m++)h(p,m*2.4,.32+o()*.2,2,.028);for(let m=0;m<6;m++)h(p,m*1.04,.73+o()*.36,3,.081);for(let m=0;m<5;m++){const R=new Q(8.97+o()*.77,.83,-2.98+o()*.5),q=R.clone().add(new Q(o()*.48-.24,1.1+o(),o()*.54-.27));c(R,q,.094,.063);for(let O=0;O<9;O++){const L=.5+m*.82+O*Math.PI+.24*o(),J=q.clone().add(new Q(Math.cos(L)*o()*.83,.32+o()*.76,Math.sin(L)*o()*.87));c(q,J,.03,.015);const K=.29+o()*.73,ee=.53+o()*.91,ue=.213+o()*.14;r.seed=.18+o()*.77;const P=Math.cos(L),I=Math.sin(L);for(const ae of[-1,1]){let ce=J,re=J.clone().add(new Q(I*.005*ae,0,-P*.005*ae));for(let de=1;de<=9;de++){const ge=de/9,Ae=ue*Math.pow(Math.sin(Math.PI*ge),.56),Ee=.24*Math.sin(ge*Math.PI),Ge=J.clone().add(new Q(P*K*ge,ee*ge+Ee,I*K*ge)),be=Ge.clone().add(new Q(I*Ae*ae,-Ae*(.35+.27*Math.sin(ge*11+m)),-P*Ae*ae)),qe=(de-1)/9;if(de===1||de===9||(O+3*m+de*2+ae)%13!==0)r.quadUV(f(ce),f(Ge),f(be),f(re),[.5,qe],[.5,ge],[.5+.5*ae,ge],[.5+.5*ae,qe]);else{const te=re.clone().lerp(be,.8);r.quadUV(f(ce),f(Ge),f(te),f(re),[.5,qe],[.5,ge],[.5+.5*ae,ge],[.5+.5*ae,qe])}ce=Ge,re=be}}}}function k(m,R,q,O){const L=m.clone().lerp(R,.68);m.x>33&&L.set(34.25,2.86,-2.02),L.x-=.16,c(m,L,.032),c(L,R,.024);for(let J=0;J<6;J++){const K=.28+.12*J,ee=m.clone().lerp(L,K),ue=J%2?1:-1,P=ee.clone().add(new Q((.09+o()*.21)*ue,.21+o()*.19,m.z>0?-.06:.06));for(let I=1;I<=3;I++){const ae=ee.clone().lerp(P,I/4),ce=ae.clone().add(new Q(ue*(.06+.17*o()),o()*.29-.095,(m.z>0?-1:1)*.085));c(ae,ce,.005,.002),l(ce,.114,6),O&&J>2&&o()<.42&&l(ce,.065,6,O)}c(ee,P,.009),l(P,.14,9),l(ee,.09,6)}for(const J of[-1,1]){let K=R;for(let ee=1;ee<=12;ee++){const ue=R.clone().addScaledVector(q,ee*J/12);ue.y+=.13*Math.sin(ee*.75)+.16*Math.sin(ee*.49+m.x)-.095*o(),c(K,ue,.014);for(let P=0;P<6;P++){const I=ue.clone().add(new Q(o()*.38-.19,o()*.66-.36,o()*.36-.18));c(ue,I,.004),l(I,.134,8),l(ue.clone().lerp(I,.49),.113,5),O&&o()<.71&&l(I,.099,9,O)}K=ue}}}for(const[m,R,q]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1],[27.6,.925,1]])k(new Q(m,Fe(m),R),new Q(m,Fe(m)+2.06,R-.04),new Q(m>27?.81:m===16.63?1.34:m===22?1.02:1.81,0,0),q);k(new Q(28.87,.86,-1.22),new Q(28.68,3.68,-1.19),new Q(1.49,0,0),1),k(new Q(33.73,.66,-2.05),new Q(34.33,2.96,-.89),new Q(0,0,1.32),1),k(new Q(11.27,.77,-5.43),new Q(11.24,2.67,-4.58),new Q(0,0,1.68),1),k(new Q(24.05,.63,1.69),new Q(24.09,2.74,2.16),new Q(0,0,1.23),1);for(let m=32.2;m<34.1;m+=.13){const R=new Q(m,.68,-2.03);for(let q=0;q<13;q++)i(R,q*2.4,.18+o()*.21,.08+o()*.36,.019)}for(let m=16.58;m<20.63;m+=.3){const R=new Q(m,Fe(16.3)+.295,-1.13);for(let q=0;q<9;q++)i(R,q*2.4,.088+o()*.15,.15+o()*.21,.012)}for(const m of[18.52,20.86]){const R=new Q(m,.65,4.1);c(R,R.clone().addScaledVector(a,2.54),.048);for(let q=0;q<10;q++)u(R.clone().addScaledVector(a,.236*q),.36,q>7?.12:.23,13)}const M=new Q(17.86,3.17,3.82);c(new Q(18,.65,3.82),M,.103,.082);for(let m=0;m<14;m++){const R=m*2.4,q=Math.cos(R),O=Math.sin(R);let L=M;for(let J=1;J<=17;J++){const K=J/17,ee=M.clone().add(new Q(q*K*1.43,2.37*K-(1.1+m*.128)*K*K,O*K*1.43));c(L,ee,.013*(1-K*.8));for(const ue of[-1,1])i(ee,R+ue*1.24,.38*Math.sin(Math.PI*K)+.04,-.215*K,.032);L=ee}}for(const m of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])u(new Q(m,Fe(16.3)+.28,-1.25),.57+o()*.32,.146,18);for(const m of[5.81,7.19,18.76,20.64])for(let R=0;R<5;R++)u(new Q(m,Fe(m)+.05,1.47+R*.125),.25+o()*.13,.092,7)}function $a(n,t,e){const o=n.painted,r=n.ironBlack,s=n.timberDark;e(n.ironGreen,33.11,33.44,.203,.41,1.53,1.89),e(r,33.15,33.4,.193,.21,1.76,1.8),e(n.ironGreen,33.09,33.46,.182,.42,1.883,1.92),e(n.brass,33.24,33.29,.193,.21,1.615,1.65),Mo(t(o),Array.from({length:25},(c,i)=>{const l=-5.22+i*.052,u=2.98-.4*(l+4.6)**2;return[[11.72,2.69,l],[11.72,u,l],[11.36,u,l],[11.36,2.69,l]]}));for(let c=0;c<12;c++){const i=-5.074+c*.079;e(s,11.51,11.55,i,i+.075,.805,2.73)}e(n.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const c of[-5.66,-3.39]){e(o,11.65,11.78,c-.63,c+.63,4,5.92),e(s,11.63,11.66,c-.5,c+.5,4.1,5.72);for(let i=0;i<24;i++)e(s,11.592,11.633,c-.48,c+.48,4.11+i*.066,4.161+i*.066);e(o,11.55,11.79,c-.66,c+.66,5.73,5.85)}function a(c,i,l,u,h,v,d){const S=c-l/2,x=c+l/2,p=(k,M,m,R,q,O,L)=>e(k,M,m,i+(v>0?R:-q),i+(v>0?q:-R),u+O,u+L),y=d==="gate";y||p(n.glass,S,x,0,.035,0,h);for(const k of[S-.06,x])p(o,k,k+.06,-.012,y?.11:.122,-.04,h+.065);if(p(o,S-.09,x+.09,0,.11,h,h+.085),p(n.terracotta,S-.08,x+.08,0,.14,-.04,0),d==="grille"){for(let k=S;k<=x;k+=.106)p(r,k,k+.016,.118,.134,0,h);for(const k of[0,.19,h*.53,h-.18,h-.025])p(r,S,x,.104,.126,k,k+.024);for(const k of[S,x-.032])p(r,k,k+.032,.035,.14,0,h);p(s,c-.024,c+.024,.034,.06,0,h);return}const b=Math.ceil(l/.088);for(let k=0;k<b;k++){const M=S+k*l/b;p(k%5===1?n.timberBench:s,M,M+l/b-.003,.034,.063,.01,h)}for(const k of[S,c-.024,x-.048])p(s,k,k+.048,.06,.081,0,h);if(y){for(const k of[.01,h-.13])p(s,S,x,.064,.085,k,k+.112);p(n.brass,x-.14,x-.084,.064,.108,.89,1.04),p(n.steel,x-.22,x-.085,.106,.135,.96,.985)}else for(let k=.07;k<h-.06;k+=.06)p(s,S+.04,x-.04,.061,.09,k,k+.039)}a(12.43,-1.96,.89,.78,2.1,1,"gate"),a(6.5,3.58,.94,.77,1.92,-1,"gate"),a(19.7,4.54,1.54,.65,2,-1,"gate"),a(25.515,1.14,1,.57,2.1,-1,"gate"),a(29.245,1.92,1.05,.87,2.09,-1,"gate"),a(32.49,.61,.83,.57,2.1,-1,"gate");for(const[c,i,l]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])a(c,i,l,1.58,1.55,1,"grille");for(const[c,i,l]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])a(c,i,l,4.19,1.56,1,"shutter");for(const[c,i]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])a(c,i,1.38,4.05,1.63,-1,"shutter");for(const[c,i,l]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])e(o,c,i,l-.22,l+.108,6.18,6.36),e(o,c,i,l-.16,l+.045,6.36,6.47);e(o,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const c of[11.87,12.91])e(s,c,c+.078,-1.8,-1.38,2.89,2.99);e(n.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),e(n.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const c of[29.55,31.97]){e(o,c,c+.17,-1.86,-1.67,.59,3.2);for(const i of[.62,1.55,2.89])e(o,c>31&&i<1?32:c-.03,c+.2,-1.9,-1.64,i,i+.08)}Mo(t(o),Array.from({length:43},(c,i)=>{const l=Math.cos(Math.PI*(1-i/42)),u=30.845+1.155*l,h=3.12-.63*(1-Math.sqrt(1-l*l));return[[u,h,-2.08],[u,3.15,-2.08],[u,3.15,-1.765],[u,h,-1.765]]})),e(n.soil,27.25,27.94,.875,1.035,.82,.961),e(o,27.19,28,.832,.875,.42,.998);for(const c of[27.19,27.94])e(o,c,c+.06,.875,1.035,.42,.998);for(const[c,i]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])e(o,c,i,.947,1.08,.41,.91),e(o,c,i,.932,1.08,.91,.938);e(o,31.41,31.91,-3.501,-3.48,1.04,1.42),e(n.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),e(r,31.95,32.02,-1.88,-1.21,2.95,3.006),e(r,31.85,32.09,-1.46,-1.2,2.86,2.95),e(n.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),e(r,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const c of[31.86,32.056])for(const i of[-1.44,-1.226])e(r,c,c+.02,i,i+.02,2.58,2.89);const f=So(new pe(.19,.082,.054),"eva-oxide");f.name="oxidised-iron";for(let c=0;c<48;c++){let i=function(d,S,x){const p=29.99+Math.cos(d)*S;return[p,Fe(p)+x,-.63+Math.sin(d)*S]},l=function(d,S,x,p){const y=t(f);y.quad(i(u,d,x),i(h,d,x),i(h,S,x),i(u,S,x)),y.quad(i(u,S,p),i(u,S,x),i(h,S,x),i(h,S,p)),d>0&&y.quad(i(h,d,p),i(h,d,x),i(u,d,x),i(u,d,p))};const u=c*Math.PI/24,h=(c+1)*Math.PI/24,v=t(f);v.quad(i(u,0,.003),i(h,.192,.003),i(h,.192,.003),i(u,.192,.003)),v.quad(i(u,.192,-.01),i(u,.192,.003),i(h,.192,.003),i(h,.192,-.01));for(const d of[.033,.073,.113,.146,.181])l(d,d+.008,.007,.003);if(c%3===0){const[d,S,x]=i(u,.166,.003);e(n.steel,d-.005,d+.005,x-.005,x+.005,S-.001,S+.003)}}for(let c=-7;c<=7;c++){const i=29.99+c*.017,l=Math.sqrt(.138**2-(i-29.99)**2);e(f,i-.0025,i+.0025,-.63-l,-.63+l,Fe(i)+.002,Fe(i)+.0055)}for(const[c,i,l]of[[0,9.79,-1.06],[0,5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let u=c;u<i;u+=.54){const h=Math.min(i,u+.54);e(o,u,h,l-.06,l+.06,.21,Fe(u)+.114),e(o,u,h,l-.049,l+.049,Fe(u)+.112,Fe(u)+.124)}for(const c of[.45,26.08]){const i=Fe(c);for(let l=0;l<57;l++)e(f,c-.055,c+.055,-1+l*.035,-.982+l*.035,i-.004,i+.007);for(const l of[c-.066,c+.055])e(f,l,l+.011,-1,1,i-.008,i+.008)}for(const[c,i,l]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const u=Fe(c)+(c<4?.075:.007);e(f,c-l/2,c+l/2,i-l*.42,i+l*.42,u-.03,u),e(f,c-l*.46,c+l*.46,i-l*.38,i+l*.38,u,u+.004);for(let h=-5;h<=5;h++){const v=c+h*l*.075;e(f,v-.004,v+.004,i-l*.34,i+l*.34,u+.004,u+.006)}}for(const[c,i]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const l=Fe(c),u=c===1.8?2.83:.61;if(e(n.ironGreen,c-.065,c+.065,i-.065,i+.065,l,l+u),e(n.lanternPane,c-.11,c+.11,i-.11,i+.11,l+u-.16,l+u+.042),e(r,c-.133,c+.133,i-.133,i+.133,l+u+.04,l+u+.086),u>1){for(let h=0;h<9;h++){const v=.18-.017*h;e(r,c-v,c+v,i-v,i+v,l+u+.086+h*.02,l+u+.106+h*.02)}e(n.steel,c-.16,c+.16,i-.02,i+.086,l+2.28,l+2.39)}}}const Qa=()=>je({key:"eva-pressed-clay",surface:`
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
}`}),j1=()=>je({key:"eva-lime",surface:`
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
}`}),Ja=()=>je({key:"eva-earth",surface:`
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
}`});function es(n,t=1){const e=new Z0;e.name="W2",e.position.set(e0.ox,0,e0.oz),e.rotation.y=Math.atan2(-e0.az,e0.ax);const o=Qa(),r=j1(),s=Ja(),a=new Map;function f(b){return a.has(b)||a.set(b,new _e),a.get(b)}function c(b,k,M,m,R,q,O){f(b).box(k,q,m,M,O,R)}function i(b,k,M,m,R,q=0,O=!1){const L=[k,...bt.filter(K=>K>k&&K<M),M];function J(K,ee){return[K,Fe(K)+q,ee+(O?c0(K):0)]}for(let K=1;K<L.length;K++){const ee=L[K-1],ue=L[K];f(b).quadUV(J(ee,m),J(ee,R),J(ue,R),J(ue,m),[ee,m],[ee,R],[ue,R],[ue,m])}}let l=0;for(const b of[.45,26.08])i(o,l,b-.066,-1,1),i(n.ironBlack,b-.066,b+.066,-1,1),l=b+.066;i(o,l,Qe,-1,1,0,!0);const u=b=>{const[k,M]=Be(e0,...se(U0,2.6,-b));return[k,.5,M]};f(o).quadUV([Qe,Fe(Qe),c0(Qe)-1],[Qe,Fe(Qe),c0(Qe)+1],u(1.05),u(-1.05),[Qe,-1],[Qe,1],[Qe+.85,1.05],[Qe+.85,-1.05]),i(n.lawn,0,9.9,-6,-1,.07);for(const[b,k,M]of[[0,5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])i(s,b,k,1,M,.06);for(const[b,k,M]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){i(o,b,k,1,M);for(const m of[b-.11,k])c(r,m,m+.11,1.1,M,.25,Fe(m)+.115)}i(o,20.78,23.61,-1.5,-1),i(o,11.45,16.3,-1.82,-1),i(o,9.9,11.45,-5.15,-1),c(r,9.79,9.9,-6,-1,.26,Fe(9.9)+.12),i(s,9.9,11.45,-6,-5.15,.06),c(r,9.9,11.45,-5.25,-5.15,.26,.918),i(o,24.24,29.5,1,1.24),c(r,24.32,28.55,1.21,3.24,.3,.67);function h(b,k,M,m,R=2){c(r,b,k,M,m,0,Fe((b+k)/2)+R)}h(2.9,3.12,3.6,10.1);for(const b of[6.5,10.84,15.19])h(b,b+.19,3.71,10.4,1.86);h(2.9,6.025,3.49,3.71),h(6.975,15.19,3.49,3.71),h(15.19,15.41,3.6,4.72),h(15.19,18.9,4.51,4.73),h(20.5,24.25,4.51,4.73),c(n.timber,6.025,6.975,3.58,3.67,.73,2.69),c(n.timber,18.9,20.5,4.54,4.65,.6,2.68),h(11.66,11.86,-6.35,-1.801,5.7),h(11.45,11.69,-6.2,-5.075),h(11.45,11.69,-4.125,-1.78),c(n.timber,11.54,11.64,-5.075,-4.125,.8,2.75),h(11.69,11.92,-3.52,-1.8,5.68),h(12.94,16.3,-3.52,-1.8,5.68),c(n.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),c(r,11.92,12.94,-3.52,-1.8,2.91,6.45),c(n.terracotta,11.92,12.94,-2,-1.77,.56,.78),h(16.3,20.78,-3.51,-1.5,5.65),h(23.61,29.54,-3.51,-1.49,5.72),c(r,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[b,k]of[[16.3,20.78],[23.61,29.54]]){c(n.painted,b,k,-1.5,-1,0,Fe(b)+.29);const m=Fe(b)+.29;c(s,b+.066,k-.066,-1.5+.01,-1.078,m,m+.022),c(r,b,k,-1.078,-.992,m,m+.067);for(const R of[b,k-.066])c(r,R,R+.066,-1.5,-1.078,m,m+.067)}h(29.54,29.68,-3.51,-1.8,5.77),h(32,34.2,-3.51,-2.27,5.77),c(r,29.68,32,-3.51,-1.8,3.13,6.31);function v(b,k,M,m,R,q,O=2){const L=f(n.terracotta),J=[[b,q,M],[b,q,m],[k,q,m],[k,q,M]],K=J.map(([ue,,P])=>[ue,R,P]);L.quad(K[3],K[2],K[1],K[0]);for(let ue=0;ue<4;ue++){const P=(ue+1)%4;L.quad(K[ue],K[P],J[P],J[ue])}const ee=f(o);ee.seed=O,ee.quadUV([b,q,M],[b,q,m],[k,q,m],[k,q,M],[b,M],[b,m],[k,m],[k,M]),ee.seed=0}v(29.68,32,-3.51,-1.8,.3,.82,1),c(n.painted,29.68,30.82,-1.8,-1.25,.3,.68),c(n.painted,29.68,30.82,-1.8,-1.57,.68,.804),v(29.68,30.82,-1.58,-1.235,.68,.696),v(29.68,30.82,-1.8,-1.56,.804,.82),Ft(f(n.rubber),[[30.82,.82,-1.8],[30.82,Fe(30.82),c0(30.82)-1],[32,Fe(32),c0(32)-1],[32,.82,-1.8]],0,.32);for(const[b,k,M]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const m=(q,O)=>[q,Fe(q),O],R=q=>c0(q)-1;f(o).quadUV(m(b,M),m(b,R(b)),m(k,R(k)),m(k,M),[b,M-c0(b)],[b,-1],[k,-1],[k,M-c0(k)])}function d(b,k,M,m,R,q){const O=(L,J)=>[L,Fe(L)+R,J];Ft(f(q),[O(b,m),O(b,c0(b)-1-M),O(k,c0(k)-1-M),O(k,m)],0,.25)}const S=34.18,x=(b,k)=>[b,Fe(b)+.19,k];d(32.08,S-.08,0,-2.27,.17,r),Ft(f(s),[x(32.08,-2.27),x(32.08,c0(32.08)-1.081),x(S-.08,c0(S-.08)-1.081),x(S-.08,-2.27)],.02);for(const b of[32,S-.08])d(b,b+.08,0,-2.27,.24,r);const p=(b,k)=>[b,Fe(b)+.24,c0(b)-1-k];Ft(f(r),[p(32.08,.081),p(32.08,0),p(S-.08,0),p(S-.08,.081)],.07),d(S,Qe,0,-1.96,.17,r),h(34.18,Qe,-2.32,-1.91,2.27);const y=Qe-32.94;f(r).obox(32.94+y/2,.85,.985,-.1724,y*1.024,1,0,2.78),i(o,29.5,Qe,1,1.5,0,!0),h(24.24,25.01,1.04,1.23,2.08),h(26.02,28.65,1.04,1.23,2.08),h(24.24,24.44,1.23,3.43,2.08),h(24.24,28.65,3.14,3.43,5.68),c(n.timberDark,25.01,26.02,1.14,1.24,.5,2.68),Mo(f(n.painted),Array.from({length:31},(b,k)=>{const M=24.82+k*.047,m=2.91-.31*(M-25.5)**2;return[[M,2.66,.98],[M,m,.98],[M,m,1.32],[M,2.66,1.32]]}));for(const b of[24.9,26.02])c(r,b,b+.11,.986,1.31,.32,2.69);for(const[b,k]of[[24.24,24.9],[26.13,28.42]])c(r,b,k,1.006,1.262,2.61,2.716);c(r,24.207,24.47,1.262,3.19,2.61,2.716),h(29.84,32.04,.99,3.43,5.68),c(r,28.65,29.84,1.04,3.42,3.01,6.26),c(n.timberDark,28.65,29.84,1.92,3.42,.45,3.01),c(n.painted,28.65,29.84,.93,1.96,.45,.71),c(n.painted,28.65,29.84,1.22,1.96,.71,.87),c(r,28.42,28.65,1.04,3.43,.42,6.26),c(n.timberDark,32.04,32.94,.61,3.42,.45,2.7),c(r,32.04,32.94,.46,3.42,2.7,6.26),c(n.terracotta,32.04,32.94,.43,.66,.4,.57),c(r,31.91,32.04,.46,1.02,.31,6.26),c(r,32.94,33.05,.44,1.03,.31,6.26),v(28.65,29.84,.918,1.23,.71,.725),v(28.65,29.84,1.216,1.96,.87,.885),$a(n,f,c),Za(f,n,t);for(const[b,k]of a){const M=new We(k.build(),b);M.name=b===o?"W2-clay":b===r?"W2-lime":b===s?"W2-earth":"W2-"+(Object.keys(n).find(m=>n[m]===b)??(b.name||"leaves")),M.castShadow=M.receiveShadow=!0,e.add(M)}return e}const to=ho.regions.filter(n=>n.kind==="lawn").map(n=>n.ring),ts="elena-south-lawn-west-wall",J0=(n,t)=>Je(n,[t[0]-n[0],t[1]-n[1]]),Ot=(n,t)=>Math.hypot(t[0]-n[0],t[1]-n[1]);function H0(n){return(t,e,o,r,s,a,f)=>{const[c,i]=se(n,(e+o)/2,(r+s)/2);t.obox(c,i,n.ax,n.az,Math.abs(o-e),Math.abs(s-r),a,f)}}function gt(n,t,e,o){for(let r=1;r<t.length;r++){const s=t[r-1],a=t[r];H0(J0(s,a))(n,-.012,Ot(s,a)+.012,-e/2,e/2,0,o)}}function os(n,t,e,o,r){const s=new _e;for(const te of to)s.horizontal(te,.098);const a=new We(s.build(),t.lawn);a.name="elena-junction-lawns",a.receiveShadow=!0,e.add(a);for(const te of ho.borders)gt(n.painted,te.points,te.width,te.height);const f=ho.regions.find(te=>te.id==="cervantes-lawn-door-path");n.terra.horizontal(f.ring,.006);for(const te of Dt.planters)gt(n.painted,[...te.ring,te.ring[0]],te.wall,te.height);const c=(te,we,he,z,G)=>{const oe=H0(te),Z=we-he/2,w=we+he/2,g=Math.sign(G);for(let C=0;C<10;C++){const E=Z+he*C/10;oe(n.timberDark,E,E+he/10-.004,G,G+g*.033,.07,z)}for(const C of[Z-.09,w])oe(n.painted,C,C+.09,G,G+g*.085,0,z+.12);oe(n.painted,Z-.1,w+.1,G,G+g*.12,z,z+.12),oe(n.terra,Z-.04,w+.04,G,G+g*.2,0,.1),oe(n.ironB,w-.17,w-.08,G+g*.03,G+g*.094,1,1.046)};for(const te of po.walls.filter(we=>we.id.startsWith("elena-south-")))for(let we=1;we<te.points.length;we++){const he=te.points[we-1],z=te.points[we],G=J0(he,z),oe=Ot(he,z),Z=te.thickness/2,w=H0(G);w(n.painted,0,oe,-Z,Z,0,te.height),w(n.painted,-.025,oe+.025,-Z-.03,Z+.03,te.height,te.height+.065);for(const g of te.doors){const[C]=Be(G,g.at[0],g.at[1]);C>0&&C<oe&&c(G,C,g.width,g.height,-Z)}for(const g of O0.climbers.filter(C=>C.wall===te.id&&C.segment===we-1)){const C=g.side==="west"?1:-1;r.push({p:se(G,g.from,C*Z),q:se(G,g.to,C*Z),n:[C*G.cx,C*G.cz],top:g.height+.24,base:g.height*.46})}if(te.id===ts&&we===1){const g=O0.sign;g.plaques.forEach((C,E)=>{const[_,F]=se(G,g.from+g.plaqueWidth/2+E*(g.plaqueWidth+g.gap),-Z);o.push({x:_,z:F,y:g.y,nx:-G.cx,nz:-G.cz,text:C,w:g.plaqueWidth})})}}for(const te of O0.facade){const we=H0(J0(te.face[0],te.face[1]));for(const he of te.boxes)we(n.painted,he.along[0],he.along[1],-he.out[1],-he.out[0],he.y[0],he.y[1])}const[i,l]=se(P0,O0.lamp.s,O0.lamp.o);for(const[te,we,he]of[[.14,0,.24],[.063,.24,2.11],[.22,2.11,2.16],[.28,2.45,2.49],[.2,2.49,2.55],[.08,2.55,2.61]])n.ironB.obox(i,l,P0.ax,P0.az,te,te,we,he);n.lantern.obox(i,l,P0.ax,P0.az,.17,.17,2.16,2.45);for(const te of[-.09,.09])for(const we of[-.09,.09]){const[he,z]=se(P0,O0.lamp.s+te,O0.lamp.o+we);n.ironB.obox(he,z,P0.ax,P0.az,.015,.015,2.16,2.46)}const{wall:u,pergola:h,steps:v}=et,[d,S]=u.points,x=J0(d,S);gt(n.painted,u.points,u.thickness,u.height),gt(n.painted,u.points,u.thickness+.05,.14),c(x,u.door.along,u.door.width,u.door.height,u.thickness/2);const[p,y]=h.points,b=J0(p,y),k=Ot(p,y),M=H0(b),m=h.depth/2,R=h.width/2;for(const te of[0,k])M(n.ironG,te-R/2,te+R/2,-.05,.05,0,h.height),M(n.ironG,te-R,te+R,-.08,.08,0,.18),M(n.painted,te-R,te+R,-m,m,h.height-.1,h.height+.04);const q=new Mt;q.moveTo(-.1,0),q.quadraticCurveTo(k/2,.36,k+.1,0),q.lineTo(k+.1,.13),q.quadraticCurveTo(k/2,.49,-.1,.13),q.closePath();const O=new kt(q,{depth:.094,bevelEnabled:!1,curveSegments:24});O.rotateY(-Math.atan2(b.az,b.ax));for(const te of[-m,0,m-.094]){const we=new We(O,t.painted),[he,z]=se(b,0,te);we.position.set(he,h.height,z),we.castShadow=we.receiveShadow=!0,e.add(we)}for(let te=0;te<=12;te++){const we=te/12,he=h.height+.105+.18*(1-(2*we-1)**2);M(n.timberDark,we*k-.022,we*k+.022,-m-.06,m+.06,he,he+.05)}const L=xt.planter,J=ko;gt(n.painted,[...J,J[0]],L.wall,L.height),n.coir.horizontal(J,L.height-.025);const K=H0(eo);K(n.painted,0,v.risers[0],-.41,.41,-.04,.005),v.risers.forEach((te,we)=>{const he=v.risers[we+1]??v.end,z=.5*(we+1)/v.count;K(n.painted,te,he,-.41,.41,0,z),K(n.terra,te+.065,he,-.39,.39,z,z+.004)});const ee=H0(U0);Ne.risers.forEach((te,we)=>{const he=.5*(we+1)/Ne.risers.length;ee(n.painted,te,Ne.risers[we+1]??Ne.end,Ne.across[0],Ne.across[1],0,he-.005),ee(n.painted,te-.015,te+.04,Ne.across[0],Ne.across[1],he-.045,he+.006)});const ue=N0.gatewayAlong,P=N0.opening/2,I=.51+N0.height;for(const te of[-1,1]){ee(n.painted,ue-.15,ue+.15,te*P,te*(P+N0.pierWidth),0,I);for(let we=0;we<=9;we++){const he=ue-.95+we*.09;ee(n.ironG,he-.01,he+.01,te*.816,te*.842,.54,I-.08)}for(const we of[.54,.73,1.52,I-.3,I-.1])ee(n.ironG,ue-.97,ue-.12,te*.807,te*.85,we,we+.03)}ee(n.painted,ue-.15,ue+.15,-P-N0.pierWidth,P+N0.pierWidth,I,I+N0.headHeight),ee(n.painted,ue-.2,ue+.2,-P-.33,P+.33,I+N0.headHeight,I+N0.headHeight+.07);const ae=xt.gateway,[ce,re]=ae.points,de=J0(ce,re),ge=H0(de),Ae=J0(xt.lane.from,xt.lane.to),Ee=-Be(Ae,...ce)[1]/(de.ax*Ae.cx+de.az*Ae.cz),[Ge,be]=ae.opening.map(te=>Ee+te),qe=ae.pier;ge(n.painted,0,Ge,-.125,.125,0,ae.height),ge(n.painted,be,Ot(ce,re),-.125,.125,0,ae.height);for(const te of[Ge-qe.width,be])ge(n.painted,te,te+qe.width,-.37/2,qe.depth/2,0,qe.height);ge(n.painted,Ge,be,-.125,.125,ae.height,qe.height),ge(n.painted,Ge-.46,be+.46,-.23,.23,qe.height,qe.height+.1);for(let te=0;te<14;te++)ge(n.ironB,be-.042,be,.11+te*.106,.126+te*.106,.05,1.95);for(const te of[.05,.88,1.92])ge(n.ironB,be-.046,be,.11,1.51,te,te+.04)}const ko=[...xt.planter.ring,...et.cap.ring.slice(1,-1).reverse()];class M0{constructor(t,e,o=!0){H(this,"mats",[]);H(this,"cols",[]);this.geo=t,this.mat=e,this.cast=o}add(t,e){this.mats.push(t.clone()),this.cols.push(e.clone())}build(t){if(!this.mats.length)return null;const e=new un(this.geo,this.mat,this.mats.length);for(let o=0;o<this.mats.length;o++)e.setMatrixAt(o,this.mats[o]),e.setColorAt(o,this.cols[o]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=t,e.computeBoundingSphere(),e}}function Nt(n=.42){const t=[[0,0],[n*.45,.25],[n*.5,.5],[n*.32,.78],[0,1],[-n*.32,.78],[-n*.5,.5],[-n*.45,.25]],e=[],o=[],r=[];for(const[f,c]of t)e.push(f,c,-Math.abs(f)*.35),o.push(f/n+.5,c),r.push(0,0,1);const s=[];for(let f=1;f<t.length-1;f++)s.push(0,f,f+1);const a=new G0;return a.setAttribute("position",new He(e,3)),a.setAttribute("normal",new He(r,3)),a.setAttribute("uv",new He(o,2)),a.setIndex(s),a.computeVertexNormals(),a}function io(n=.16,t=.5){const e=[[0,0],[n*.5,.12],[n*.48,.45],[n*.28,.78],[0,1],[-n*.28,.78],[-n*.48,.45],[-n*.5,.12]],o=[],r=[];for(const[f,c]of e)o.push(f,c,-Math.abs(f)*t-c*c*.12),r.push(f/n+.5,c);const s=[];for(let f=1;f<e.length-1;f++)s.push(0,f,f+1);const a=new G0;return a.setAttribute("position",new He(o,3)),a.setAttribute("uv",new He(r,2)),a.setIndex(s),a.computeVertexNormals(),a}function co(n=3){const t=[],e=[],o=[];for(let s=0;s<n;s++){const a=s/n*Math.PI*2,f=t.length/3,c=[[0,0,0]];for(let i=0;i<=6;i++){const l=(i/6-.5)*1.6,u=1-Math.abs(l)*.3,h=a+l*.55;c.push([Math.cos(h)*u,Math.sin(h)*u,.25+Math.abs(l)*.1])}for(const i of c)t.push(i[0],i[2],i[1]),e.push(.5+i[0]*.5,.5+i[1]*.5);for(let i=1;i<c.length-1;i++)o.push(f,f+i,f+i+1)}const r=new G0;return r.setAttribute("position",new He(t,3)),r.setAttribute("uv",new He(e,2)),r.setIndex(o),r.computeVertexNormals(),r}function ns(n=22,t=.75){const e=[],o=[],r=[],a=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),o.push(.45,0,.55,0,.55,.3,.45,.3),r.push(a,a+1,a+2,a,a+2,a+3);for(let c=0;c<n;c++){const i=(c/(n-1)-.5)*Math.PI*1.25,l=Math.sin(i),u=Math.cos(i),h=.028,v=e.length/3,d=x=>-x*x*.18*(.6+Math.abs(i)),S=4;for(let x=0;x<=S;x++){const p=x/S,y=p*t,b=h*(1-p*.6),k=l*y,M=.55+u*y,m=d(p)+Math.abs(l)*.05*p;e.push(k-u*b,M+l*b,m,k+u*b,M-l*b,m-.01),o.push(0,p,1,p)}for(let x=0;x<S;x++){const p=v+x*2;r.push(p,p+1,p+3,p,p+3,p+2)}}const f=new G0;return f.setAttribute("position",new He(e,3)),f.setAttribute("uv",new He(o,2)),f.setIndex(r),f.computeVertexNormals(),f}function as(n=2.6,t=34){const e=[],o=[],r=[],s=i=>new Q(0,n*(.42*Math.sin(i*Math.PI*.62)-.3*i*i),-i*n),a=i=>s(Math.min(1,i+.01)).sub(s(Math.max(0,i-.01))).normalize();{const l=e.length/3;for(let u=0;u<=14;u++){const h=u/14,v=s(h),d=.035*(1-h*.8);e.push(v.x-d,v.y+.01,v.z,v.x+d,v.y+.01,v.z),o.push(.45,h,.55,h)}for(let u=0;u<14;u++){const h=l+u*2;r.push(h,h+1,h+3,h,h+3,h+2)}}const f=new Q(0,1,0);for(let i=0;i<t;i++){const l=.1+i/t*.88,u=s(l),h=a(l);for(const v of[-1,1]){const d=(.7*Math.sin(Math.min(1,l*1.05+.08)*Math.PI)+.14)*(.9+.2*((i*7+(v>0?3:0))%5)/5),S=new Q(v*.78,.3-l*.35,0).addScaledVector(h,.5).normalize(),x=e.length/3,p=3;for(let y=0;y<=p;y++){const b=y/p,k=u.clone().addScaledVector(S,d*b).addScaledVector(f,-.22*d*b*b),M=.042*(1-b*.75);e.push(k.x-h.x*M,k.y-h.y*M,k.z-h.z*M,k.x+h.x*M,k.y+h.y*M+.004,k.z+h.z*M),o.push(0,b,1,b)}for(let y=0;y<p;y++){const b=x+y*2;r.push(b,b+1,b+3,b,b+3,b+2)}}}const c=new G0;return c.setAttribute("position",new He(e,3)),c.setAttribute("uv",new He(o,2)),c.setIndex(r),c.computeVertexNormals(),c}const u1=new q0,f1=new T1,h1=new fn,d1=new Q,p1=new Q;function Ue(n,t,e,o,r,s,a,f,c){h1.set(r,s,a,"YXZ"),f1.setFromEuler(h1),d1.set(t,e,o),p1.set(f,f,f),u1.compose(d1,f1,p1),n.add(u1,c)}function i0(n,t=0){return t===1?new pe(D(n,.04,.075),D(n,.12,.2),D(n,.03,.055)):t===2?new pe(D(n,.09,.15),D(n,.18,.27),D(n,.045,.08)):new pe(D(n,.05,.11),D(n,.15,.27),D(n,.03,.065))}function Wt(n){return new pe(D(n,.55,.78),D(n,.015,.05),D(n,.2,.36))}function ss(n,t,e,o,r=[]){const s=new Z0;s.name="foliage";const a=o0(20261212),f=new M0(Nt(),n.leaves),c=new M0(Nt(.55),n.leaves),i=new M0(Nt(.7),n.leaves),l=new M0(co(3),n.bracts),u=new M0(co(5),n.bracts,!1),h=new M0(ns(),n.fronds),v=new M0(as(),n.fronds),d=new M0(io(.16),n.fronds),S=new M0(io(.05,.2),n.leaves,!1),x=[],p=[],y=new M0(co(3),n.bracts,!1),b=new M0(Nt(.5),n.bark,!1),k=new M0(io(.035,.15),n.leaves,!0),M=o0(4242),m=new _e,R=[],q=[],O=[],L=[],J=[],K=Math.max(.3,e),ee=(w,g,C,E,_,F,j,U,W=R)=>{const Y=Math.hypot(E-w,_-g,F-C),le=new A0(U,j,Y,7,1,!0);le.translate(0,Y/2,0);const B=new Q(E-w,_-g,F-C).normalize();le.applyQuaternion(new T1().setFromUnitVectors(new Q(0,1,0),B)),le.translate(w,g,C),W.push(le)},ue=(w,g,C,E,_)=>{const F=new M1(E,E>.3?2:1),j=F.getAttribute("position");for(let U=0;U<j.count;U++){const W=new Q().fromBufferAttribute(j,U),Y=1+.055*Math.sin(18*W.x+13*W.y+22*W.z+w);j.setXYZ(U,W.x*Y,W.y*Y*_,W.z*Y)}F.translate(w,g,C),x.push(F)},P=(w,g,C,E,_,F,j=f,U=.09,W,Y=a)=>{ue(w,g,C,E*.94,.85);const le=Math.round(_*K);for(let B=0;B<le;B++){const $=Y()*2-1,ie=Y()*Math.PI*2,A=E*(.79+.14*Math.cbrt(Y())),T=Math.sqrt(1-$*$)*Math.cos(ie),N=Math.sqrt(1-$*$)*Math.sin(ie),V=w+T*A,X=g+$*A*.85,ne=C+N*A;if(!(X<.02))if(W&&Y()<W.frac)Ue(W.sc,V,X,ne,Y()*6,Y()*6,Y()*6,W.size*D(Y,.7,1.3),W.col());else{const fe=Math.atan2(T,N);Ue(j,V,X,ne,Math.acos(Math.max(-1,Math.min(1,$)))+D(Y,-.5,.5),fe+D(Y,-.6,.6),D(Y,-.6,.6),U*D(Y,.75,1.25),i0(Y,F))}}};for(const w of r)P(w.x,w.y,w.z,w.r,Math.round(w.n*1.6),1,f,.092,w.flower==="red"?{col:()=>new pe(.72,D(a,.01,.05),.03),frac:.14,sc:u,size:.032}:void 0);const I=o0(2202),[ae,ce]=se(Re,9.66,-.94);ee(ae,Se,ce,ae,2.43,ce,.055,.034);for(let w=0;w<58;w++){const g=D(I,.18,1.95);Ue(d,ae,2.43,ce,-g,w*2.4,0,D(I,.48,.83),i0(I,2))}for(let w=0;w<16;w++){const[g,C]=se(Re,D(I,10,12.8),D(I,-1,1));P(g,D(I,3.12,3.54),C,D(I,.36,.67),280,2,f,.12,void 0,I)}const re=o0(3164);for(let w=0;w<7;w++){const g=1.45+w*.64,C=-145.1-.5036*g-1.32,E=52.7-.864*g+.77,_=D(re,.39,.7);ee(C,0,E,C,_,E,.095,.073);for(let F=0;F<19;F++)Ue(h,C,_,E,-D(re,.2,1.32),2.4*F+w,0,D(re,.51,.86),i0(re,2))}for(const w of[-1,1])for(const g of[1.3,2.2,4.7,5.6,6.5,7.4]){const[C,E]=se(Ze,g,w*.97);for(const _ of[-.23,0,.23])for(let F=0;F<32;F++)Ue(d,C+_*Ze.ax,.313,E+_*Ze.az,-D(re,.18,1.35),2.4*F,0,D(re,.25,.49),i0(re,2).multiplyScalar(F%4?1:2.4))}const de=Xo.trees[0],[ge,Ae]=de.point;ee(ge,0,Ae,ge,1.55,Ae,.068,.044),P(ge,1.65,Ae,.65,820,1,f,.08),L.push({x:ge,z:Ae,r:.14});const Ee=()=>go([...[f,c,i,l,u,h,v,d,S,y,b,k].flatMap(w=>[w.mats,w.cols]),L,J,x,p,R,q,O,m.idx]),Ge=t.beds;for(let w=0;w<Ge.length;w++){const g=Ge[w];if(g.width<.3)continue;const C=g.lane==="cervantes"&&mo(g.x,g.z)?Ee():void 0,E=Ge[w-1];E&&E.lane===g.lane&&Math.hypot(E.x-g.x,E.z-g.z)<.9;const _=Math.floor(g.s/6.5)+(g.nx>0?100:0),F=o0(_*7919+g.lane.length*31)(),j=g.width;{const U=Math.min(.42,j*.55),W=[new pe(.85,.8,.72),new pe(.75,.22,.42),new pe(.45,.3,.75),new pe(.9,.55,.08)][Math.floor(o0(_*31+7)()*4)];j>.8&&w%3===1&&P(g.x,.45,g.z,Math.min(.5,j*.4),180,0,f,.08),P(g.x,.18,g.z,U,150,0,f,.07,{col:()=>W.clone().multiplyScalar(D(a,.8,1.1)),frac:.16,sc:u,size:.026})}{const U=g.lane==="garden"?Se:0,W=-g.nz,Y=g.nx;if(w%2===0&&j>.35){const B=new fo(1,12,6,0,Math.PI*2,0,Math.PI/2);B.scale(Math.min(.6,j*.6),.2+.06*M(),.45),B.rotateY(Math.atan2(g.nx,g.nz)),B.translate(g.x,U+.08,g.z),p.push(B);const $=o0(w*977+_)();if($<.5){const ie=Math.min(.62,j*.5)*D(M,.85,1.15);P(g.x,U+.14+ie*.75,g.z,ie,560,0,f,.095,M()<.35?{col:()=>new pe(.9,.86,.8),frac:.06,sc:u,size:.02}:void 0,M)}else if($<.72){const ie=$>.56,A=Math.round(120*K);for(let T=0;T<A;T++){const N=M()*Math.PI*2,V=Math.sqrt(M())*Math.min(.32,j*.4),X=g.x+Math.cos(N)*V,ne=g.z+Math.sin(N)*V,fe=D(M,.5,.9)*(1-V*.8),Pe=new pe(D(M,.12,.2),D(M,.2,.28),D(M,.12,.18));Ue(k,X,U+.1,ne,D(M,-.35,.35)+(V>.2?.2:0),M()*6.3,D(M,-.3,.3),fe,Pe),ie&&M()<.45&&Ue(u,X+D(M,-.03,.03),U+.1+fe*.95,ne+D(M,-.03,.03),M()*6,M()*6,M()*6,.022,new pe(D(M,.32,.42),D(M,.2,.26),D(M,.62,.78)))}}else{for(let A=0;A<16;A++){const T=A/16*Math.PI*2+M()*.3,N=A<5?D(M,.15,.4):D(M,.6,1.15),V=new pe(D(M,.17,.22),D(M,.26,.32),D(M,.22,.27));Ue(d,g.x,U+.16,g.z,-N,T,0,D(M,.75,1),V)}L.push({x:g.x,z:g.z,r:.3})}}const le=Math.round(D(M,2,6)*K);for(let B=0;B<le;B++){const $=j/2+.16+Math.pow(M(),2)*.4,ie=D(M,-.35,.35),A=g.x-g.nx*$+W*ie,T=g.z-g.nz*$+Y*ie;M()<.7?Ue(y,A,U+.004,T,-Math.PI/2+D(M,-.2,.2),M()*6.3,0,D(M,.025,.04),Wt(M)):Ue(b,A,U+.006,T,-Math.PI/2+D(M,-.25,.25),M()*6.3,0,D(M,.05,.08),new pe(D(M,.45,.6),D(M,.3,.4),D(M,.12,.18)))}}if(F<.2){const U=.75+.35*o0(_*13)(),W=new zt(.62,U,Math.min(j,.95)*.9);W.lookAt(new Q(g.nx,0,g.nz)),W.translate(g.x,U/2,g.z),x.push(W);const Y=340;for(let le=0;le<Y*K;le++){const B=a(),$=D(a,-.3,.3),ie=Math.min(j,.95)*.45,A=B<.35?D(a,-ie,ie):(B<.7?-1:1)*(ie-.002),T=g.x-g.nz*$+g.nx*A,N=g.z+g.nx*$+g.nz*A,V=B<.35?U-.002:D(a,.05,U);Ue(c,T,V,N,D(a,-1.5,1.5),a()*6.3,D(a,-1,1),.065*D(a,.8,1.2),i0(a,1))}}else if(F<.62){if(w%2===0){const U=Math.min(.55,j*.55),W=F<.52;P(g.x,U*.95,g.z,U,160,0,f,.07,W?{col:()=>new pe(D(a,.3,.4),D(a,.45,.55),D(a,.75,.9)),frac:.22,sc:u,size:.018}:{col:()=>new pe(.75,D(a,.02,.06),.04),frac:.08,sc:u,size:.025})}}else if(F<.8){if(w%2===0){const U=Math.round(16*K);for(let W=0;W<U;W++){const Y=a()*Math.PI*2,le=D(a,.3,1.1);Ue(i,g.x+D(a,-.2,.2),D(a,.05,.3),g.z+D(a,-.2,.2),-le,Y,0,D(a,.22,.38),i0(a,0))}}}else if(F<.88&&w%6===0&&j>.6){for(let U=0;U<3;U++){const W=U/3*Math.PI*2+a(),Y=D(a,.38,.5);P(g.x+Math.cos(W)*.22,Y*.95+D(a,0,.25),g.z+Math.sin(W)*.22,Y,200,0,f,.075,{col:()=>new pe(.9,.86,.78),frac:.05,sc:u,size:.02})}L.push({x:g.x,z:g.z,r:.35})}else P(g.x,.18,g.z,.3,90,0,f,.07);C==null||C()}{((E,_,F,j,U)=>{for(let W=0;W<U*K;W++){const Y=M()*_,B=(M()<.5?-1:1)*(F-.03-Math.pow(M(),3)*.4),$=E.ox+E.ax*Y+E.cx*B,ie=E.oz+E.az*Y+E.cz*B;M()<.62?Ue(y,$,j+.006,ie,-Math.PI/2+D(M,-.45,.45),M()*6.3,D(M,-.3,.3),D(M,.04,.065),Wt(M).multiplyScalar(D(M,.85,1.25))):Ue(b,$,j+.012,ie,-Math.PI/2+D(M,-.6,.6),M()*6.3,D(M,-.6,.6),D(M,.07,.11),new pe(D(M,.42,.58),D(M,.28,.38),D(M,.1,.16)))}})(Ye,r0,Le,De,64);const g=o0(60613);((E,_,F,j,U,W)=>{for(let Y=0;Y<W;Y++){const le=D(g,_,F),$=(Y%2===0?-1:1)*(j-D(g,.28,.8)),ie=Math.round(D(g,7,15));for(let A=0;A<ie;A++){const T=Math.pow(g(),.7)*D(g,.16,.32),N=g()*Math.PI*2,V=le+Math.cos(N)*T*1.6,X=Math.max(-j+.22,Math.min(j-.22,$+Math.sin(N)*T)),ne=E.ox+E.ax*V+E.cx*X,fe=E.oz+E.az*V+E.cz*X;if(g()<.72)Ue(y,ne,U+.006+A*4e-4,fe,-Math.PI/2+D(g,-.3,.3),g()*6.3,D(g,-.25,.25),D(g,.075,.11),Wt(g).multiplyScalar(D(g,1,1.3)));else{const Te=g()<.5?new pe(D(g,.5,.62),D(g,.33,.42),D(g,.1,.15)):new pe(D(g,.32,.42),D(g,.2,.26),D(g,.08,.12));Ue(b,ne,U+.02,fe,-Math.PI/2+D(g,-.7,.7),g()*6.3,D(g,-.9,.9),D(g,.11,.16),Te)}}}})(Ye,1,r0-.3,Le,De,3)}for(const w of t.climbers){const g=w.q[0]-w.p[0],C=w.q[1]-w.p[1],E=Math.hypot(g,C);if(E<1)continue;const _=g/E,F=C/E,[j,U]=at(...w.p),W=j>8&&j<26.1&&Math.abs(U)<2.3?Ee():void 0,Y=Math.max(1,Math.floor(E/3.2));for(let le=0;le<Y;le++){if(a()>.8&&w.base===void 0)continue;const B=(le+.5)*(E/Y)+(w.base===void 0?D(a,-.6,.6):0),$=w.base===void 0?D(a,1.4,2.6):E,ie=w.p[0]+_*(w.stemAt??B)+w.n[0]*.12,A=w.p[1]+F*(w.stemAt??B)+w.n[1]*.12;if(o(ie,A,.05))continue;const T=0;ee(ie-w.n[0]*.06,T,A-w.n[1]*.06,ie-w.n[0]*.04,w.top*.7,A-w.n[1]*.04,.045,.028);for(let V=0;V<2;V++){const X=D(a,-.5,.5);a(),ee(ie-w.n[0]*.04,w.top*.45,A-w.n[1]*.04,ie+_*X-w.n[0]*.03,w.top-D(a,.3,.6),A+F*X-w.n[1]*.03,.018,.01)}const N=Math.round($*62*K);for(let V=0;V<N;V++){const X=D(a,-.5,.5)*$,ne=Math.pow(a(),.7),fe=w.top+.2-ne*(w.base===void 0?Math.min(2.4,w.top*.85):w.top-w.base)*(.55+.45*Math.cos(X*1.4));if(fe<.25)continue;const Pe=.08+D(a,0,.3)*(1-ne*.6)+(fe>w.top-.25?D(a,-.35,.05):0),Te=D(a,.14,.26),ke=a(),ze=Math.round(D(a,14,26)),Ke=Wt(a);ke<.25&&Ke.setRGB(D(a,.42,.55),D(a,.01,.03),D(a,.08,.14));for(let ye=0;ye<ze+14;ye++){const $e=D(a,-1,1)*Te,L0=D(a,-1,.6)*Te,t0=D(a,-.4,1)*Te,B0=w.p[0]+_*(B+X+$e)+w.n[0]*(Pe+t0),y0=fe+L0,F0=w.p[1]+F*(B+X+$e)+w.n[1]*(Pe+t0);if(!(y0<.15)&&!(o(B0,F0,-.05)&&y0<2))if(ye<ze){const vt=Ke.clone().multiplyScalar(D(a,.8,1.15));Ue(l,B0,y0,F0,a()*6,a()*6,a()*6,D(a,.045,.07),vt)}else Ue(f,B0,y0,F0,a()*6,a()*6,a()*6,D(a,.08,.12),i0(a,1))}}for(const V of[1.2,2,2.8]){if(w.base!==void 0||V>w.top-.15||V<T+.3)continue;const X=w.p[0]+_*B+w.n[0]*.035,ne=w.p[1]+F*B+w.n[1]*.035;m.obox(X,ne,_,F,$+.4,.008,V-.004,V+.004)}J.push({x:ie,z:A,kind:"cicada"})}W==null||W()}const be=(w,g,C,E,_)=>{if(o(w,g,.3))return;const F=o0(Math.round(w*1009+g*1709)),j=o0(Math.round(g*1777+w*379)),U=new Q(w+D(F,-.14,.14),C*.49,g+D(F,-.14,.14));ee(w,0,g,U.x,U.y,U.z,.16,.11);const W=_?6:5;for(let Y=0;Y<=W;Y++){const le=Y*2*Math.PI/W+D(F,-.25,.25),B=Y===W?0:E*D(F,.36,.52),$=new Q(w+Math.cos(le)*B,C*(Y===W?.87:D(F,.65,.78)),g+Math.sin(le)*B);ee(U.x,U.y,U.z,$.x,$.y,$.z,.084,.043);for(let ie=0;ie<6;ie++){const A=le+ie*2.4,T=E*D(F,.11,.27),N=$.clone().add(new Q(T*Math.cos(A),E*D(F,-.025,.21),T*Math.sin(A)));ee($.x,$.y,$.z,N.x,N.y,N.z,.034,.012);const V=E*D(F,.14,.21);ue(N.x,N.y,N.z,V*.82,.84);for(let X=0;X<18;X++){const ne=X*2.4+A,fe=(X+.5)/9-1,Pe=Math.sqrt(1-fe*fe),Te=new Q(Math.cos(ne)*Pe,fe*.84,Math.sin(ne)*Pe).multiplyScalar(V),ke=N.clone().addScaledVector(Te,.53),ze=N.clone().add(Te);ee(ke.x,ke.y,ke.z,ze.x,ze.y,ze.z,.011,.004);for(let Ke=0;Ke<Math.ceil(6+6*K);Ke++){const ye=ze.clone().lerp(ke,j()*.42);Ue(f,ye.x,ye.y,ye.z,D(j,.55,2.25),Math.PI/2-ne+D(j,-1.35,1.35),D(j,-.75,.75),D(j,.1,.18),i0(j,ie%3===0?2:0))}}}}L.push({x:w,z:g,r:.3}),J.push({x:w,z:g,kind:"cicada"})},qe=(w,g,C)=>{const E=w+D(a,-.4,.4),_=g+D(a,-.4,.4);ee(w,0,g,E,C,_,.26,.2,q),ee(E,C-.6,_,E,C+.15,_,.3,.34,q);const F=26;for(let j=0;j<F;j++){const U=j%3===0,W=U?D(a,.35,.75):D(a,-.45,.1),Y=j*2.399+a()*.25;Ue(v,E,C+(U?.12:0),_,W,Y,D(a,-.15,.15),(U?.75:1)*D(a,.9,1.15),i0(a,2))}L.push({x:w,z:g,r:.35})},te=(w,g,C)=>{ee(w,0,g,w,C*.3,g,.12,.1);const E=new A0(.06,.5,C-.7,10,6),_=E.getAttribute("position");for(let j=0;j<_.count;j++){const U=_.getY(j)/(C-.7)+.5,W=Math.sin(Math.min(1,(1-U)*1.25)*Math.PI*.5)*.5+.04,Y=Math.atan2(_.getZ(j),_.getX(j)),le=W*(.9+.15*Math.sin(Y*5+U*9));_.setXYZ(j,Math.cos(Y)*le,_.getY(j),Math.sin(Y)*le)}E.computeVertexNormals(),E.translate(w,.7+(C-.7)/2,g),x.push(E);const F=Math.round(1700*K);for(let j=0;j<F;j++){const U=a(),W=.6+U*(C-.6),Y=.55*Math.sin(Math.min(1,(1-U)*1.25)*Math.PI*.5)*(.85+.25*a())+.05,le=a()*Math.PI*2;Ue(c,w+Math.cos(le)*Y,W,g+Math.sin(le)*Y,D(a,-1.2,0),le+Math.PI/2,D(a,-.5,.5),D(a,.13,.18),i0(a,1))}};be(-149.3,37,4.6,2.6,!0),be(-147.2,42.8,4.2,2.4,!0),be(-168.46,11.7,6,3.4,!1),be(-163,15.9,5.2,3,!1),be(-175.35,7,4.4,3,!0),be(-157.2,61.8,4,2.2,!0),be(-139,47,5,3,!1),be(-166.5,79.7,4.2,2.4,!0);const we=Ee();qe(-188.4,75.6,9),we();for(const[w,g,C]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])qe(w,g,C);for(const[w,g,C]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])te(w,g,C);const he=(w,g,C)=>{for(let _=0;_<34;_++){const F=_/34,j=.15+F*1.15,U=new pe(D(a,.1,.14),D(a,.2,.25),D(a,.15,.19));Ue(d,w,.04,g,-j,_*2.399+a()*.2,0,C*(1.05-F*.45)*D(a,.9,1.1),U)}L.push({x:w,z:g,r:.35*C+.2})},z=(w,g,C=1)=>{for(let E=0;E<12;E++){const _=a()*6.3,F=D(a,.1,.6);ee(w,0,g,w+Math.sin(_)*Math.sin(F)*.5*C,Math.cos(F)*.5*C,g+Math.cos(_)*Math.sin(F)*.5*C,.012*C,.01*C),Ue(d,w+Math.sin(_)*Math.sin(F)*.5*C,Math.cos(F)*.5*C,g+Math.cos(_)*Math.sin(F)*.5*C,-F-.2,_,D(a,-.3,.3),D(a,.5,.75)*C,i0(a,0))}for(let E=0;E<4;E++)Ue(u,w+D(a,-.25,.25),D(a,.85,1.1)*C,g+D(a,-.25,.25),0,a()*6,1.4,.06,new pe(.8,.28,.03));L.push({x:w,z:g,r:.4})};qe(-169.9,11.6,5.4),qe(-169.7,28.4,4.3),z(-178.87,26.5,2.4),z(-178.15,26.19,2.1),z(-172.2,28.4),he(-178,28.1,.75),he(-183.1,12.5,.9),he(-169.4,12.2,.7);const G=(w,g,C,E,_,F)=>{const j=Math.hypot(C-w,E-g),U=(C-w)/j,W=(E-g)/j,Y=new zt(j,_-.08,F-.1);Y.rotateY(-Math.atan2(W,U)),Y.translate((w+C)/2,(_-.08)/2,(g+E)/2),x.push(Y);const le=Math.round(j*F*260*K);for(let B=0;B<le;B++){const $=D(a,0,j),ie=a();let A=D(a,-.5,.5)*F,T=D(a,.05,_);ie<.4?T=_+D(a,-.04,.02):A=(ie<.7?-.5:.5)*F+D(a,-.03,.03),Ue(c,w+U*$-W*A,T,g+W*$+U*A,D(a,-1.5,1.5),a()*6.3,D(a,-1,1),.07*D(a,.8,1.2),i0(a,1))}for(let B=.3;B<j;B+=.6)L.push({x:w+U*B,z:g+W*B,r:F*.5+.05})};for(const[w,g,C]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){G(...se(n0,w,1.23),...se(n0,g,1.23),C,.59);for(let E=w+.28;E<g;E+=.47){const[_,F]=se(n0,E,1.11);P(_,C-.1,F,.24,95,0,f,.072,{col:()=>new pe(.36,.45,.84),frac:.24,sc:u,size:.043})}}for(const w of[-1,1]){const g=se(Ze,-.3,w*1.6),C=se(Ze,-3.7,w*1.6);G(...g,...C,w>0?1.1:.74,.68)}G(xe.x0+.6,xe.z1-.55,xe.x1-2.2,xe.z1-.55,.85,.7),G(xe.x0+.5,xe.z0+.8,xe.x0+.5,xe.z1-2.6,.95,.7),G(xe.x0+1.2,xe.z0+.5,xe.x1-3,xe.z0+.5,.8,.6);{const w=Math.round(9e3*K);for(let g=0;g<w;g++){const C=D(a,xe.x0+.9,xe.x1-.3),E=D(a,xe.z0+.9,xe.z1-1);if(wo(C,E))continue;const _=new pe(D(a,.05,.1),D(a,.12,.2),D(a,.025,.045));Ue(S,C,0,E,D(a,-.35,.35),a()*6.3,D(a,-.3,.3),D(a,.06,.11),_)}}for(const w of Xo.trees.slice(1)){const[g,C]=w.point;ee(g,0,C,g,w.trunk+.54,C,.065,.04),P(g,w.trunk+w.crownHeight/2,C,w.crown/2,960,1,f,.076),L.push({x:g,z:C,r:.15})}for(const w of O0.cypresses)te(w.at[0],w.at[1],w.height);for(const w of Dt.planters){const g=(w.o[0]+w.o[1])/2;G(...se(P0,w.s[0],g),...se(P0,w.s[1],g),w.planting.height,.34);for(let C=w.s[0]+.2;C<w.s[1];C+=.37){const[E,_]=se(P0,C,g);P(E,D(re,1.14,1.38),_,.245,126,0,f,.068,{col:()=>new pe(.85,.15,.025),frac:.12,sc:u,size:.044})}}for(const w of to){const[g,C,E,_]=w;for(let F=0;F<3800*K;F++){const j=a(),U=a(),W=Y=>(1-U)*(g[Y]+(C[Y]-g[Y])*j)+U*(_[Y]+(E[Y]-_[Y])*j);Ue(S,W(0),.098,W(1),D(a,-.38,.38),a()*6.28,0,D(a,.035,.076),i0(a,2))}}for(const w of[-1,1]){const[g,C]=se(Ve,-1.55,w*1.34);for(let F=0;F<24;F++)Ue(i,g,De+.08,C,-D(re,.14,.83),F*2.4,0,D(re,.65,1.42),i0(re,0));const[E,_]=se(Ve,h0-1.65,w*.83);m.obox(E,_,1,0,.013,.013,2.82,3.46),P(E,2.78,_,.36,325,1,f,.075);for(let F=0;F<6;F++){const j=F*2.39;for(let U=0;U<11;U++)Ue(f,E+Math.cos(j)*.22,2.73-U*.05,_+Math.sin(j)*.22,2.1,j+U,0,.135,i0(re,0))}}qe(-122.57,81.95,7.1),be(-138.07,82.45,4.3,2.2,!0),be(-142.07,86.45,5.7,3.4,!1),be(-139.07,98.45,5.5,2.6,!1),be(-126.07,103.95,5.8,3.45,!1);for(const[w,g]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])z(w,g,2.6);G(-138.64,90.42,-134.84,98.71,1.44,.8);for(let w=0;w<32;w++){const g=w/32,C=-138.39+g*3.68,E=90.36+g*8.22;P(C,D(re,1.27,1.48),E,D(re,.21,.32),90,1,f,.085,{col:()=>new pe(.71,.024,.04),frac:.085,sc:u,size:.057})}G(-134.96,98.59,-136.61,99.59,1.42,.66);for(let w=0;w<9;w++)P(-134.95-w*.2,1.37,98.66+w*.12,.235,80,1,f,.08,{col:()=>new pe(.71,.024,.04),frac:.09,sc:u,size:.055});G(-135.95,83.3,-125,82.1,1.15,.65),G(-124.9,82.1,-118.3,83.5,1.14,.69),G(-118.2,86.22,-117.1,93.57,1.04,.85),G(-118.6,94.7,-127.7,100.67,.87,.62);for(const[w,g]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])z(w,g,2.38);be(-112.4,84.9,5.7,3.3,!1),qe(-111.8,89.3,8.7),te(-115.2,86.8,5.4);const oe=[f.build("leaves"),c.build("hedge-leaves"),i.build("big-leaves"),l.build("bougainvillea"),u.build("flowers"),h.build("fan-palms"),v.build("feather-palms"),d.build("blades"),S.build("lawn-tufts"),y.build("fallen-petals"),b.build("dry-leaves"),k.build("herbs")];if(m.vertexCount){const w=new We(m.build(),n.ironBlack);w.castShadow=!0,w.receiveShadow=!0,s.add(w)}for(const w of oe)w&&s.add(w);const Z=(w,g,C)=>{if(!w.length)return;const E=ot(w),_=new We(E,g);_.castShadow=!0,_.receiveShadow=!0,_.name=C,s.add(_)};return Z(R,n.bark,"trunks"),Z(q,n.palmBark,"palm-trunks"),Z(O,n.foliageCore,"hedge-cores"),Z(x,n.foliageCore,"foliage-cores"),Z(p,n.soilMound,"soil-mounds"),{group:s,obstacles:L,emitters:J}}function ot(n){const t=[],e=[],o=[],r=[];for(const a of n){const f=(a.index,a),c=t.length/3,i=f.getAttribute("position"),l=f.getAttribute("normal"),u=f.getAttribute("uv");for(let h=0;h<i.count;h++)t.push(i.getX(h),i.getY(h),i.getZ(h)),l?e.push(l.getX(h),l.getY(h),l.getZ(h)):e.push(0,1,0),u?o.push(u.getX(h),u.getY(h)):o.push(0,0);if(f.index)for(let h=0;h<f.index.count;h++)r.push(f.index.getX(h)+c);else for(let h=0;h<i.count;h++)r.push(c+h);a.dispose()}const s=new G0;return s.setAttribute("position",new He(t,3)),s.setAttribute("normal",new He(e,3)),s.setAttribute("uv",new He(o,2)),s.setIndex(t.length/3>65535?new k1(r,1):new z1(r,1)),s.computeBoundingSphere(),s}let ft=[],St=[];function v1(n,t,e,o,r=28){const s=new A1(n.map(([a,f])=>new p0(a,f)),r);return s.translate(t,e,o),s}function zo(n,t,e=0){for(const o of b0)if(K0(o,n,t).d<=o.hw+e)return!0;for(const o of s0)if(u0(o,n,t,e))return!0;return n>xe.x0-e&&n<xe.x1+e&&t>xe.z0-e&&t<xe.z1+e}function rs(){const n=[];for(const e of b0)for(const o of Aa(e,e.front))n.push([l0(o)]);n.push([l0(D0(Re,-2.6,f0+.01,-Me-.3,Me+.3))]);for(const{side:e,bays:o}of jo)for(const r of o)n.push([l0(D0(Re,r-pt/2-.04,r+pt/2+.04,e*(Me+.25),e*(Me+Kt+.12)))]);n.push([l0(D0(Re,Xe.a0,Xe.a1,-Xe.hw,Xe.hw))]),n.push([l0(D0(Re,a0.a0-.01,a0.a1+.3,-1.7-.32,a0.hw+.32))]),n.push([l0(D0(Ye,-1,r0+1.05,-Le-.3,Le+.3))]),n.push([l0([[xe.x0,xe.z0],[xe.x1,xe.z0],[xe.x1,xe.z1],[xe.x0,xe.z1]])]);for(const e of to)n.push([l0(e)]);n.push([l0(Lo)]),n.push([l0(D0(eo,-.4,4.55,-.6,.6))]),n.push([l0(D0(Ve,-1.2,h0+1.3,-1.65,1.65))]);const t=[];for(let e=0;e<20;e++)t.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return n.push([l0(t)]),n}function l0(n){const t=n.map(r=>[r[0],r[1]]),e=t[0],o=t[t.length-1];return(e[0]!==o[0]||e[1]!==o[1])&&t.push([e[0],e[1]]),t}function m1(n,t,e){for(const o of n){if(!j0(t,e,o[0]))continue;let r=!1;for(let s=1;s<o.length;s++)j0(t,e,o[s])&&(r=!0);if(!r)return!0}return!1}function st(n){return(t,e,o,r,s,a,f)=>{const c=(e+o)/2,i=(r+s)/2,l=n.p[0]+n.d[0]*c+n.n[0]*i,u=n.p[1]+n.d[1]*c+n.n[1]*i;t.obox(l,u,n.d[0],n.d[1],Math.abs(o-e),Math.abs(s-r),a,f)}}function is(n,t,e,o,r,s){const a=(v,d)=>[t.p[0]+t.d[0]*v+t.n[0]*d,t.p[1]+t.d[1]*v+t.n[1]*d],f=a(e,.02),c=a(o,.02),i=a(o,s),l=a(e,s),u=r-s*.38;n.awning.quad([f[0],r,f[1]],[l[0],u,l[1]],[i[0],u,i[1]],[c[0],r,c[1]]),n.awning.quad([l[0],u,l[1]],[l[0],u-.2,l[1]],[i[0],u-.2,i[1]],[i[0],u,i[1]]);const h=st(t);for(const v of[e+.05,o-.05])h(n.ironB,v-.01,v+.01,0,s,u-.02,u)}function cs(n,t,e,o,r){const s=st(t),a=r/2;V0(n,s,e,.85,o+.1,o+2.15),s(n.timberDark,e-a,e+a,0,.95,o-.12,o);for(const d of[e-a+.1,e,e+a-.1])s(n.timberDark,d-.05,d+.05,0,.85,o-.3,o-.12);s(n.timber,e-a,e+a,.88,.95,o+.95,o+1);for(let d=e-a+.04;d<=e+a-.03;d+=.12)s(n.ironB,d-.009,d+.009,.9,.92,o,o+.95);for(const d of[-1,1]){s(n.timber,e+d*a-.035,e+d*a+.035,0,.95,o+.95,o+1);for(let S=.08;S<.9;S+=.12)s(n.ironB,e+d*a-.009,e+d*a+.009,S-.009,S+.009,o,o+.95)}const f=(d,S)=>[t.p[0]+t.d[0]*d+t.n[0]*S,t.p[1]+t.d[1]*d+t.n[1]*S],c=o+2.55,i=f(e-a-.15,0),l=f(e+a+.15,0),u=f(e+a+.15,1.15),h=f(e-a-.15,1.15),v=Math.hypot(1.15,.42);n.roof.quadUV([h[0],c-.42,h[1]],[u[0],c-.42,u[1]],[l[0],c,l[1]],[i[0],c,i[1]],[0,0],[r+.3,0],[r+.3,v],[0,v]),n.soffit.quad([i[0],c-.05,i[1]],[l[0],c-.05,l[1]],[u[0],c-.46,u[1]],[h[0],c-.46,h[1]]),s(n.terra,e-a-.15,e+a+.15,1.08,1.15,c-.5,c-.42);for(const d of[-1,1])s(n.timberDark,e+d*(a+.05)-.05,e+d*(a+.05)+.05,0,1.05,c-.5,c-.42),s(n.timberDark,e+d*(a+.05)-.04,e+d*(a+.05)+.04,0,.08,c-1.1,c-.42)}function lo(n,t,e,o){const r=o-.51,[s,a]=se(t,e,0);for(const f of[-.077,.077])for(const c of[-.077,.077])me(n.ironB,t,e+f-.006,e+f+.006,c-.006,c+.006,r,r+.245);me(n.pane,t,e-.074,e+.074,-.074,.074,r,r+.245),me(n.ironB,t,e-.09,e+.09,-.09,.09,r-.012,r+.01),ft.push(v1([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],s,r+.245,a)),ft.push(v1([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],s,r-.07,a))}function g1(n,t,e,o,r,s,a,f){const c=[t.d[0]*Math.cos(a)*f+t.n[0]*Math.sin(a),t.d[1]*Math.cos(a)*f+t.n[1]*Math.sin(a)],i=t.p[0]+t.d[0]*e+t.n[0]*.03,l=t.p[1]+t.d[1]*e+t.n[1]*.03,u=i+c[0]*(o/2),h=l+c[1]*(o/2),v=[c[0]*f,c[1]*f];n.timber.obox(u,h,v[0],v[1],o,.035,r,r+.06),n.timber.obox(u,h,v[0],v[1],o,.035,s-.06,s);for(const d of[-1,1])n.timber.obox(u+c[0]*d*(o/2-.025),h+c[1]*d*(o/2-.025),v[0],v[1],.05,.035,r,s);for(let d=r+.08;d<s-.08;d+=.055)n.timber.obox(u,h,v[0],v[1],o-.08,.026,d,d+.035)}function v0(n,t,e,o,r,s,a,f=n.timber){t(f,e,e+.05,a,a+.035,r,s),t(f,o-.05,o,a,a+.035,r,s),t(f,e,o,a,a+.035,r,r+.06),t(f,e,o,a,a+.035,s-.06,s);for(let i=r+.08;i<s-.08;i+=.055)t(f,e+.04,o-.04,a+.005,a+.035-.004,i,i+.035)}function Po(n,t,e,o,r,s,a){const f=o/2+.06,c=.016;for(let i=e-f+.05;i<=e+f-.04;i+=.105)t(n.ironG,i-c/2,i+c/2,a-c,a,r-.02,s+.02);for(const i of[r+.05,(r+s)/2,s-.05])t(n.ironG,e-f,e+f,a-c*1.4,a+.004,i-.012,i+.012),t(n.ironG,e-f-.01,e-f+.01,.01,a,i-.01,i+.01),t(n.ironG,e+f-.01,e+f+.01,.01,a,i-.01,i+.01);for(let i=r+.2;i<s-.1;i+=.3)t(n.ironG,e-f-.008,e-f+.008,.02,a,i-.008,i+.008),t(n.ironG,e+f-.008,e+f+.008,.02,a,i-.008,i+.008);t(n.painted,e-f-.08,e+f+.08,0,a+.07,s+.03,s+.1),t(n.painted,e-f-.04,e+f+.04,0,a+.04,s+.1,s+.15),t(n.terra,e-f-.05,e+f+.05,0,a+.05,r-.1,r-.03)}let Ht=[];function U1(n,t,e,o){n({obox:(s,a,f,c,i,l,u)=>Ht.push([s,a,u,o])},t-.01,t+.01,0,.002,e,e+.01)}function V0(n,t,e,o,r,s){const a=o/2;U1(t,e,r-.11,a+.08);const f=.17;t(n.glass,e-a,e+a,-.02,.006,r,s),t(n.painted,e-a-.12,e-a,0,f,r-.02,s+.12),t(n.painted,e+a,e+a+.12,0,f,r-.02,s+.12),t(n.painted,e-a-.12,e+a+.12,0,f,s,s+.12),t(n.painted,e-a-.17,e+a+.17,0,f-.03,s+.12,s+.17),t(n.timberDark,e-.02,e+.02,0,.02,r,s),t(n.timberDark,e-a,e+a,0,.02,r+(s-r)*.62,r+(s-r)*.62+.04),t(n.terra,e-a-.14,e+a+.14,0,f+.07,r-.06,r),t(n.painted,e-a-.1,e+a+.1,0,f-.02,r-.11,r-.06)}function ls(n,t,e,o,r){const s=o/2,a=2.12,f=r()<.7?n.timber:n.timberDark;t(f,e-s,e+s,-.04,0,0,a);const c=o>1.15?2:1,i=o/c;for(let l=0;l<c;l++){const u=e-s+l*i;for(let h=0;h<3;h++){const v=.18+h*.64;t(f,u+.09,u+i-.09,0,.022,v,v+.52)}t(n.ironB,u+i*(l===0?.85:.15)-.015,u+i*(l===0?.85:.15)+.015,0,.06,1,1.06)}t(n.timberDark,e-s-.09,e-s,-.04,.1,0,a+.09),t(n.timberDark,e+s,e+s+.09,-.04,.1,0,a+.09),t(n.timberDark,e-s-.09,e+s+.09,-.04,.1,a,a+.09),t(n.painted,e-s-.24,e-s-.09,0,.2,0,a+.24),t(n.painted,e+s+.09,e+s+.24,0,.2,0,a+.24),t(n.painted,e-s-.24,e+s+.24,0,.2,a+.09,a+.24),t(n.terra,e-s-.05,e+s+.05,0,.34,0,.11),t(n.ceramic,e+s+.32,e+s+.54,0,.015,1.55,1.72),t(n.coir,e-s+.08,e+s-.08,.36,.86,0,.018),t(n.timberDark,e-s+.06,e+s-.06,.34,.36,0,.02),t(n.painted,e-s-.4,e-s-.32,0,.025,1.18,1.28),t(n.painted,e-s-.385,e-s-.335,0,.012,1.28,2.2),r()<.55&&(t(n.ironG,e+s+.3,e+s+.58,0,.1,1,1.32),U1(t,e+s+.44,1,.13),t(n.ironB,e+s+.34,e+s+.54,.1,.106,1.24,1.26))}function V1(n,t,e,o){t(n.painted,e-.13,e+.13,0,.03,o-.08,o+.08);for(let r=-2;r<=2;r++)t(n.ironB,e-.1,e+.1,0,.035,o+r*.028-.006,o+r*.028+.006)}function To(n,t,e,o){t(n.painted,e-.045,e+.045,.04,.13,.12,o-.15);for(let r=.6;r<o-.3;r+=1.2)t(n.ironB,e-.06,e+.06,0,.05,r,r+.03);t(n.painted,e-.05,e+.12,.04,.16,0,.14),t(n.painted,e-.11,e+.11,0,.2,o-.22,o-.12),t(n.painted,e+.16,e+.42,0,.09,.55,.88)}function us(n,t,e){const o=st(t),r=t.len;if(r<2.4)return;const s=Math.max(1,Math.floor((r-.6)/2.7)),a=r/s,f=t.H>4.5;for(let c=0;c<s;c++){const i=a*(c+.5),l=e();l<.62?(V0(n,o,i,.8,1,2),e()<.55?(v0(n,o,i-.41,i-.01,1.01,1.99,.03,n.shutterG),v0(n,o,i+.01,i+.41,1.01,1.99,.03,n.shutterG)):(v0(n,o,i-.98,i-.56,1.01,1.99,0,n.shutterG),v0(n,o,i+.56,i+.98,1.01,1.99,0,n.shutterG))):l<.8&&(V0(n,o,i,.5,1.45,1.95),Po(n,o,i,.5,1.45,1.95,.1)),f&&e()<.85&&(V0(n,o,i,.8,3.55,4.75),e()<.5?(v0(n,o,i-.98,i-.56,3.56,4.74,0,n.shutterG),v0(n,o,i+.56,i+.98,3.56,4.74,0,n.shutterG)):(v0(n,o,i-.41,i-.01,3.56,4.74,.03,n.timber),v0(n,o,i+.01,i+.41,3.56,4.74,.03,n.timber))),e()<.3&&V1(n,o,i+.9,.3)}r>3&&e()<.6&&To(n,o,r-.25,t.H)}function fs(n,t,e,o,r){n.stucco.obox(t,e,1,0,.6,.48,o,o+r),n.painted.obox(t,e,1,0,.7,.58,o+r,o+r+.06);for(const s of[-1,1])n.painted.obox(t+s*.24,e,1,0,.1,.4,o+r+.06,o+r+.3);n.terra.obox(t,e,1,0,.8,.66,o+r+.3,o+r+.36),n.roof.obox(t,e,1,0,.74,.6,o+r+.36,o+r+.44)}function hs(n,t,e,o){V0(n,t,e,.85,o+.1,o+2.15),t(n.painted,e-.85,e+.85,0,.55,o-.1,o),t(n.ironB,e-.85,e+.85,.5,.54,o+.92,o+.96);for(let r=e-.82;r<=e+.83;r+=.11)t(n.ironB,r-.007,r+.007,.515,.53,o,o+.93);t(n.ironB,e-.86,e-.84,0,.54,o+.92,o+.96),t(n.ironB,e+.84,e+.86,0,.54,o+.92,o+.96)}function B1(n,t,e,o,r,s){t(n.ironB,e-.015,e+.015,0,.26,o+.33,o+.36),t(n.ironB,e-.04,e+.04,0,.02,o+.2,o+.42),t(n.lantern,e-.07,e+.07,.17,.31,o,o+.28),t(n.ironB,e-.095,e+.095,.145,.335,o+.28,o+.33),t(n.ironB,e-.05,e+.05,.19,.29,o+.33,o+.38),t(n.ironB,e-.08,e+.08,.16,.32,o-.04,o);const a=s.p[0]+s.d[0]*e+s.n[0]*.24,f=s.p[1]+s.d[1]*e+s.n[1]*.24;r.push({x:a,y:o+.14,z:f,hanging:!1})}function ds(n,t,e,o){const r=st(t),s=t.len;if(s<1.4)return;const a=Math.max(1,Math.floor((s-.6)/2.5)),f=s/a,c=t.H>4.5;for(let i=0;i<a;i++){const l=f*(i+.5),u=e();if(u<.42?(V0(n,r,l,.95,.85,1.95),e()<.6&&(v0(n,r,l-.46,l-.01,.86,1.94,.008),v0(n,r,l+.01,l+.46,.86,1.94,.008)),Po(n,r,l,.95,.85,1.95,.26),e()<.5&&V1(n,r,l+.85,.32)):u<.62?ls(n,r,l,e()<.5?1:1.4,e):u<.78&&(V0(n,r,l,.6,1.25,1.85),Po(n,r,l,.6,1.25,1.85,.12)),t.kind==="pool"&&u<.78&&e()<.6&&is(n,t,l-Math.min(1,f*.42),l+Math.min(1,f*.42),2.45,1.15),c&&t.kind==="pool"&&e()<.5)cs(n,t,l,3.3,Math.min(1.9,f*.8));else if(c){const h=e();if(h<.55){V0(n,r,l,.9,3.55,4.85);const v=w1(e)*1.3+.15,d=w1(e)*1.3+.15;g1(n,t,l-.58,.46,3.55,4.85,Math.PI-v,1),g1(n,t,l+.58,.46,3.55,4.85,d,1)}else h<.75?hs(n,r,l,3.3):h<.85&&(V0(n,r,l,.9,3.55,4.85),v0(n,r,l-.46,l-.01,3.56,4.84,.06),v0(n,r,l+.01,l+.46,3.56,4.84,.06))}i%3===1&&e()<.7&&B1(n,r,Math.min(s-.3,l+f*.5),2.25,o,t)}s>3&&e()<.75&&To(n,r,.25,t.H),s>7&&e()<.5&&To(n,r,s-.25,t.H)}function w1(n){return n()}function ps(n,t){const e=st(t);e(n.stucco,-.02,t.len+.02,-.22,0,t.H,t.H+.55),e(n.painted,-.04,t.len+.04,-.25,.04,t.H+.55,t.H+.62)}function jt(n,t,e=1){const r=Math.max(.7,Math.min(2.2,e)),s=(.55+r)*.4,a=t.H-.06,f=(d,S)=>[t.p[0]+t.d[0]*d+t.n[0]*S,t.p[1]+t.d[1]*d+t.n[1]*S],c=f(-.05,.55),i=f(t.len+.05,.55),l=f(t.len+.05,-r),u=f(-.05,-r),h=Math.hypot(.55+r,s);n.roof.quadUV([c[0],a,c[1]],[i[0],a,i[1]],[l[0],a+s,l[1]],[u[0],a+s,u[1]],[0,0],[t.len+.1,0],[t.len+.1,h],[0,h]),n.soffit.quad([i[0],a-.05,i[1]],[c[0],a-.05,c[1]],[u[0],a+s-.05,u[1]],[l[0],a+s-.05,l[1]]),n.soffit.quad([c[0],a-.05,c[1]],[i[0],a-.05,i[1]],[l[0],a+s-.05,l[1]],[u[0],a+s-.05,u[1]]);const v=st(t);for(let d=.18;d<t.len-.1;d+=.5)v(n.timberDark,d-.04,d+.04,0,.55-.12,a-.13,a-.05);v(n.timberDark,-.05,t.len+.05,.55-.08,.55-.02,a-.12,a-.02),v(n.eaveClay,-.05,t.len+.05,.55-.05,.55+.035,a-.025,a+.06);{const[d,S]=[t.p[0]+t.n[0]*.5800000000000001,t.p[1]+t.n[1]*.5800000000000001];for(let x=.1;x<0;x+=.21){const p=new A0(.036,.04,.05,12,1,!1);p.rotateX(Math.PI/2),p.rotateY(Math.atan2(t.n[0],t.n[1])),p.translate(d+t.d[0]*x-t.n[0]*.028,a+.018,S+t.d[1]*x-t.n[1]*.028),St.push(p)}}v(n.stucco,-.05,t.len+.05,-r-.14,-r+.02,t.H-.1,a+s),v(n.terra,-.06,t.len+.06,-r-.12,-r+.1,a+s-.02,a+s+.07),v(n.terra,-.06,t.len+.06,-r-.08,-r+.06,a+s+.07,a+s+.12);for(const d of[-.05,t.len+.05]){const S=f(d,.55),x=f(d,-r);n.stucco.quad([S[0],a-.05,S[1]],[x[0],a-.05,x[1]],[x[0],a+s-.03,x[1]],[S[0],a-.03,S[1]]),n.stucco.quad([S[0],a-.03,S[1]],[x[0],a+s-.03,x[1]],[x[0],a-.05,x[1]],[S[0],a-.05,S[1]])}}function ct(n,t,e,o,r,s,a,f){const c=new Mt;c.moveTo(-e,o),c.lineTo(-s,o),c.lineTo(-s,a),c.absarc(0,a,s,Math.PI,0,!0),c.lineTo(s,o),c.lineTo(e,o),c.lineTo(e,r),c.lineTo(-e,r),c.lineTo(-e,o);const i=new kt(c,{depth:f,bevelEnabled:!1,curveSegments:28}),[l,u]=se(n,t,0),h=new q0().makeBasis(new Q(n.az,0,-n.ax),new Q(0,1,0),new Q(n.ax,0,n.az));return h.setPosition(l,0,u),i.applyMatrix4(h),i}function me(n,t,e,o,r,s,a,f){const[c,i]=se(t,(e+o)/2,(r+s)/2);n.obox(c,i,t.ax,t.az,o-e,s-r,a,f)}function vs(n){const t=new Z0;t.name="architecture";const e=new _e,o={stucco:new _e,painted:new _e,glass:new _e,timber:new _e,timberDark:new _e,ironG:new _e,ironB:new _e,terra:new _e,eaveClay:new _e,roof:new _e,lantern:new _e,ceramic:new _e,rubber:new _e,soffit:new _e,pane:new _e,awning:new _e,shutterG:new _e,coir:new _e,hose:new _e},r=[],s=[],a=[],f=[],c=Je(S0.origin,S0.along),i=[];ft=[],St=[],Ht=[];const l=rs();for(const z of Pn)l.push([l0(z)]);const u=n1.filter(z=>!z.passage||z.passage==="Calle Elena covered walkway").map(z=>[l0(z.ring),...z.holes.map(l0)]);let h=[];try{h=Yo.difference(Yo.union(u[0],...u.slice(1)),...l)}catch(z){console.warn("pilot: clipping failed",z),h=u.map(G=>G)}const v=(z,G)=>{for(const oe of n1)if(j0(z,G,oe.ring)){const Z=rt(oe.id)/4294967296;return oe.floors>=2?5.75+Z*.5:oe.floors===1?3.15+Z*.3:2.6}return 5.9};for(const z of h){const G=z[0];if(Math.abs(oo(G))<1.5)continue;let oe=0,Z=0;for(const E of G)oe+=E[0],Z+=E[1];oe/=G.length,Z/=G.length;let w=v(oe,Z);if(!j0(oe,Z,G)){const E=G[0],_=G[1];w=v((E[0]+_[0])/2+.01,(E[1]+_[1])/2+.01)}o.stucco.seed=rt(String(oe.toFixed(1)))%997/997;const g=o0(rt(oe.toFixed(1)+"/"+Z.toFixed(1)))()<.62,C=z.map((E,_)=>{const F=E.slice(0,-1),j=oo(F);return(_===0?j>0:j<0)?F:F.slice().reverse()});for(const E of C)for(let _=0;_<E.length;_++){const F=E[_],j=E[(_+1)%E.length],U=j[0]-F[0],W=j[1]-F[1],Y=Math.hypot(U,W);if(Y<.05)continue;const le=[U/Y,W/Y],B=[le[1],-le[0]],[$,ie]=Be(e0,(F[0]+j[0])/2,(F[1]+j[1])/2);($>-2&&$<32&&Math.abs(ie)<12?e:o.stucco).quad([j[0],-.02,j[1]],[F[0],-.02,F[1]],[F[0],w,F[1]],[j[0],w,j[1]],0,-.02);const T=(F[0]+j[0])/2+B[0]*.5,N=(F[1]+j[1])/2+B[1]*.5;if(Tn(T,N))continue;let V="back";for(const ke of b0)K0(ke,T,N).d<ke.front+.6&&(V="lane");T>xe.x0&&T<xe.x1&&N>xe.z0&&N<xe.z1&&(V="pool");{const ke=N>68?yo:bo,ze=ke[0]-T,Ke=ke[1]-N,ye=Math.hypot(ze,Ke);V==="back"&&ye<30&&(ze*B[0]+Ke*B[1])/ye>.55&&Y>2.5&&(V="pool")}const X=u0(s0[0],T,N,.6)||u0(s0[1],T,N,.8)||u0(s0[3],T,N,.8);X&&(V="back");const fe=va(T,N)?go([...Object.values(o).map(ke=>ke.idx),ft,St,s,Ht]):void 0,Pe={p:F,d:le,n:B,len:Y,H:w,kind:V};let Te=.2;{const ke=(F[0]+j[0])/2,ze=(F[1]+j[1])/2;for(;Te<8&&j0(ke-B[0]*Te,ze-B[1]*Te,G);)Te+=.2}if(V==="back"&&!X&&E===C[0]&&Y>2.4){const ke=(F[0]+j[0])/2+B[0]*1.6,ze=(F[1]+j[1])/2+B[1]*1.6;let ye=ke>z0.x0-12&&ke<z0.x1+12&&ze>z0.z0-12&&ze<z0.z1+12&&!m1(h,ke,ze);for(const $e of s0)u0($e,ke,ze,.6)&&(ye=!1);ye&&us(o,Pe,o0(rt("b"+F[0].toFixed(2)+","+F[1].toFixed(2))))}if(V==="lane"||V==="pool"){const ke=o0(rt(F[0].toFixed(2)+","+F[1].toFixed(2)));ds(o,Pe,ke,s),ke()<.35&&Y>2&&a.push({p:F,q:j,n:B,top:Math.min(w,3.2)})}_<0||E!==C[0]||(g||V==="lane"||V==="pool"?Y>.8&&jt(o,Pe,Te/2-.05):Y>.3&&ps(o,Pe)),fe==null||fe()}if(g&&Math.abs(oo(G))>28&&j0(oe,Z,G)){const E=o0(rt("ch"+oe.toFixed(1))),_=oe+(E()-.5)*1.5,F=Z+(E()-.5)*1.5;j0(_,F,G)&&fs(o,_,F,w-.1,1.7+E()*.5)}try{o.painted.horizontal(C[0],w,!0,void 0,C.slice(1))}catch{}}const d=Re,S=6.15,x=f0;o.painted.horizontal(D0(d,0,x,-Me-.26,Me+.26),Tt,!1),me(o.stucco,d,0,x,-Me-.3,Me+.3,Tt,S);const{risers:p,rampLength:y,rampAcross:b}=d0.level;me(o.terra,d,p[2]+.04,x,-Me,b[0],0,Se-.001),me(o.terra,d,d0.level.rampLength,x,b[0],Me,0,Se-.001),me(o.terra,d,Xe.a0,Xe.a1,-Xe.hw,Xe.hw,0,Se-.001);const k=Se/p.length;for(let z=0;z<2;z++){const G=p[z];me(o.painted,d,G,p[z+1],-Me,b[0],0,(z+1)*k-.03),me(o.terra,d,G+.04,p[z+1],-Me,b[0],(z+1)*k-.03,(z+1)*k),me(o.painted,d,G,G+.04,-Me,b[0],(z+1)*k-.03,(z+1)*k+.004)}me(o.painted,d,p[2],p[2]+.04,-Me,b[0],0,Se+.004);{const z=b[0],G=Me,oe=se(d,0,z),Z=se(d,0,G),w=se(d,y,z),g=se(d,y,G);o.rubber.quad([oe[0],.005,oe[1]],[Z[0],.005,Z[1]],[g[0],Se,g[1]],[w[0],Se,w[1]]),o.painted.quad([oe[0],0,oe[1]],[w[0],0,w[1]],[w[0],Se,w[1]],[oe[0],.005,oe[1]])}const M=[];M.push(ct(d,-.3,Me+.3,0,S,Me-.05,1.72,.3)),M.push(ct(d,x-.3,Me+.3,Se-.01,S,1.15,Se+1.42,.32));for(const[z,G]of[[x-.36,x-.3],[x+.02,x+.08]])for(const oe of[-1,1])me(o.painted,d,z,G,oe*1.15,oe*Me,Se+1.37,Se+1.45);for(const z of[-1,1])me(o.painted,d,x-.36,x+.08,z*1.15-.04,z*1.15+.04,Se+1.37,Se+1.45);for(const z of[-1,1])me(o.painted,d,-.36,-.28,z*(Me-.05),z*(Me+.3),1.67,1.75);const m=Xe;me(o.stucco,d,m.a0,m.a1+.3,-m.hw-.3,-m.hw,0,3.4),me(o.stucco,d,m.a0,m.a1+.3,m.hw,m.hw+.3,0,3.4);const R=Q0.opening/2+Q0.pierWidth/2,q=Se+Q0.height,O=m.a1;for(const z of[-R,0,R]){const G=Q0.pierWidth/2;me(o.painted,d,O-.13,O+.13,z-G,z+G,Se,q),me(o.painted,d,O-.17,O+.17,z-G-.04,z+G+.04,q-.12,q)}me(o.painted,d,O-.14,O+.14,-m.hw,m.hw,q,q+Q0.headHeight);for(const z of[-1,1]){const G=z*R/2,oe=(R-Q0.pierWidth)/2;for(let Z=-4;Z<=4;Z++){const w=G+Z*(oe-.02)/4;me(o.ironG,d,O-.02,O+.02,w-.011,w+.011,Se+.04,q-.08)}for(const Z of[.05,.95,1.84,2.05])me(o.ironG,d,O-.034,O+.034,G-oe,G+oe,Se+Z,Se+Z+.045)}const L=a0,J=Se+2.25;for(const z of[-1,1]){me(o.stucco,d,L.a0,L.a1+.3,z*L.hw,z*(L.hw+.3),0,J),me(o.painted,d,L.a0,L.a1+.3,z*(L.hw-.04),z*(L.hw+.34),J,J+.07),me(o.painted,d,L.a0+.3,L.a1-.3,z*L.path,z*(L.path+.1),Se,Se+.16);const G=se(d,z>0?L.a0+.4:L.a1-.4,z*L.hw),oe=se(d,z>0?L.a1-.4:L.a0+.4,z*L.hw);a.push({p:G,q:oe,n:[-d.cx*z,-d.cz*z],top:J+.05});for(let Z=L.a0+.6;Z<L.a1-.4;Z+=.6){const[w,g]=se(d,Z,z*(L.path+L.hw)/2+z*.05);f.push({x:w,z:g,nx:d.cx*z,nz:d.cz*z,width:L.hw-L.path-.12,lane:"garden",s:Z})}}me(o.terra,d,L.a0,L.a1+.3,-1.7,L.hw,0,Se-.001),me(o.painted,d,L.a1,L.a1+.2,-1.7,L.hw,Se,J),a.push({p:se(d,m.a0+.2,m.hw),q:se(d,m.a1-.2,m.hw),n:[-d.cx,-d.cz],top:3.4}),a.push({p:se(d,m.a1-.2,-m.hw),q:se(d,m.a0+.2,-m.hw),n:[d.cx,d.cz],top:3.4});const K=[],ee=(z,G,oe,Z)=>{const[w,g]=se(d,z,G);K.push(new fo(Z,14,10).translate(w,Se+oe,g))};for(const{side:z,along:G,width:oe,height:Z,bays:w}of jo){const g=(W,Y,le,B,$,ie,A)=>me(W,d,Y,le,z*Me-Math.max(z*B,z*$),z*Me-Math.min(z*B,z*$),Se+ie,Se+A),C=G-oe/2,E=G+oe/2,_=6.55,F=pt/2,j=w[0]-F,U=w[1]+F;for(const[W,Y]of[[0,j],[w[0]+F,C-.1],[E+.1,w[1]-F],[U,_-.44],[_+.44,x]])g(o.painted,W,Y,-Kt-.06,0,-Se,2.65);g(o.painted,j,U,-.025,.016,-.04,Bt),g(o.painted,C-.1,E+.1,-.3,0,Z+.08,2.65),o.painted.horizontal(D0(d,C-.1,E+.1,z*Me,z*(Me+.27)),Se+Z+.08,!1),g(o.terra,C-.1,E+.1,-.26,-.025,0,Bt);for(const W of w){const Y=W-F,le=W+F,B=Kt,$=Bt;g(o.terra,Y,le,-B-.04,-.025,0,$);const ie=new Mt;ie.moveTo(-F,2.1),ie.quadraticCurveTo(0,2.32,F,2.1),ie.lineTo(F,2.65),ie.lineTo(-F,2.65),ie.closePath();const A=new kt(ie,{depth:B+.05,bevelEnabled:!1,curveSegments:18}),[T,N]=se(d,W,z*Me+Math.min(z,0)*(B+.05));A.applyMatrix4(new q0().makeBasis(new Q(d.ax,0,d.az),new Q(0,1,0),new Q(d.cx,0,d.cz)).setPosition(T,Se,N));const V=new We(A,n.painted);V.castShadow=V.receiveShadow=!0,t.add(V);const X=(ne,fe,Pe,Te,ke,ze,Ke)=>g(ne,W+fe,W+Pe,Te-B,ke-B,$+ze,$+Ke);X(o.timberDark,-F,F,-.07,-.015,0,2.14),X(o.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const ne of[-1,1])X(o.timberDark,ne*.438-.023,ne*.438+.023,-.016,.036,0,2.045),X(o.timber,ne*.373-.036,ne*.373+.036,.007,.026,.02,1.98);for(const ne of[.02,.82,1.9])X(o.timber,-.34,.34,.007,.026,ne,ne+.08);for(let ne=0;ne<6;ne++){const fe=-.33+ne*.11;X(o.timberDark,fe,fe+.106,.008,.017,.1,1.9)}X(o.glass,-.117,.117,.017,.02,1.23,1.49);for(const ne of[-.11,0,.11])X(o.ironG,ne-.01,ne+.01,.021,.047,1.18,1.54),X(o.ironG,-.18,.18,.04,.059,1.35+ne,1.37+ne);ee(W-.32,z*(Me+B-.05),$+.86,.034),g(o.painted,W-.37,W+.37,-.82,-.14,$,$+.004);for(let ne=0;ne<9;ne++){const fe=W-.32+.08*ne;g(o.ceramic,fe-.026,fe+.026,-.207,-.155,$+.004,$+.006)}for(const ne of[-1,1])for(let fe=0;fe<7;fe++){const Pe=W+ne*.327,Te=-.28-fe*.08;g(o.ceramic,Pe-.026,Pe+.026,Te,Te+.05,$+.004,$+.006)}g(o.coir,W-.29,W+.29,-.81,-.22,$+.004,$+.019),g(o.painted,Y,Y+.022,-.46,-.38,1.16,1.25)}g(o.timberDark,C-.1,E+.1,-.25,-.19,0,Z+.08);for(const W of[C,G]){const Y=W+oe/2;g(o.timberDark,W+.004,Y-.004,-.19,-.16,.02,Z);for(const[le,B]of[[.12,.79],[.9,Z-.1]]){for(const[$,ie]of[[0,.134],[.017,.126]]){const A=W+.06+$,T=Y-.06-$,N=le+$,V=B-$;for(const X of[A,T-.017])g(o.timberDark,X,X+.017,-.16,-ie,N,V);for(const X of[N,V-.017])g(o.timberDark,A+.017,T-.017,-.16,-ie,X,X+.017)}g(o.timber,W+.1,Y-.1,-.151,-.144,le+.04,B-.04)}}for(const W of[-.055,.055])ee(G+W,z*(Me+.132),.85,.03);g(o.painted,_-.44,_+.44,-.3,0,0,.97),g(o.painted,_-.44,_+.44,-.3,0,2.08,2.65),g(o.terra,_-.46,_+.46,-.25,.065,.96,1),g(o.timberDark,_-.44,_+.44,-.25,-.17,1,2.08),v0(o,g,_-.44,_,1,2.08,-.16),v0(o,g,_,_+.44,1,2.08,-.16),g(o.ceramic,C-.245,C-.115,0,.016,1.53,1.66),g(o.painted,5.58,5.9,0,.012,.17,.38);for(let W=0;W<5;W++)g(o.painted,5.62,5.86,.012,.025,.21+W*.03,.223+W*.03)}const ue=new We(ot(K),n.brass);ue.name="elena-brass-knobs",t.add(ue);const P=d0.signs[0],[I,ae]=se(d,Math.min(P.along,y-P.width/2-.05),Me);i.push({x:I,z:ae,y:Se+P.up,nx:-d.cx,nz:-d.cz,text:P.text.join(" "),w:P.width});const ce=d0.hatch;me(o.painted,d,ce.along-ce.width/2,ce.along+ce.width/2,Me-.025,Me,ce.up-ce.height/2,ce.up+ce.height/2);for(const z of[d0.lantern.along,6.95])lo(o,d,z,Tt);{const z=se(d,-.3,Me+.3),G=se(d,-.3,-Me-.3),oe=G[0]-z[0],Z=G[1]-z[1],w=Math.hypot(oe,Z),g=[oe/w,Z/w];jt(o,{p:z,d:g,n:[g[1],-g[0]],len:w,H:S})}{const z=W0.gateway,G=z.opening[1],oe=z.thickness/2,Z=new Mt;Z.moveTo(-G-.16,0),Z.lineTo(-G,0),Z.lineTo(-G,z.archSpring),Z.absellipse(0,z.archSpring,G,z.archCrown-z.archSpring,Math.PI,0,!0,0),Z.lineTo(G,0),Z.lineTo(G+.16,0),Z.lineTo(G+.16,z.top-.13),Z.quadraticCurveTo(0,z.top+.13,-G-.16,z.top-.13);const w=new kt(Z,{depth:z.thickness,bevelEnabled:!1,curveSegments:24});w.rotateY(Math.atan2(Ze.ax,Ze.az));const[g,C]=se(Ze,-oe,0);w.translate(g,0,C),M.push(w);const E=new Mt,_=z.top-.13;E.moveTo(-.98,_-.02),E.quadraticCurveTo(0,_+.27,.98,_-.02),E.lineTo(.98,_+.065),E.quadraticCurveTo(0,_+.355,-.98,_+.065);const F=new kt(E,{depth:.42,bevelEnabled:!1,curveSegments:24}),[j,U]=se(Ze,-.21,0);F.rotateY(Math.atan2(Ze.ax,Ze.az)).translate(j,0,U),M.push(F);for(const[T,N,V]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const X=V/2;me(o.ironB,Ze,T-X,T+X,N-X,N+X,0,.004),me(o.rubber,Ze,T-X+.011,T+X-.011,N-X+.011,N+X-.011,.004,.007),me(o.ironB,Ze,T-.016,T+.016,N-.04,N+.04,.007,.009)}for(const T of z.points){const N=Be(Ze,T[0],T[1])[1],V=Math.sign(N),X=(ye,$e,L0,t0,B0,y0,F0)=>me(ye,Ze,$e,L0,Math.min(t0*V,B0*V),Math.max(t0*V,B0*V),y0,F0);X(o.stucco,-oe,oe,G+.15,Math.abs(N),0,z.height),X(o.painted,-oe-.025,oe+.025,G+.14,Math.abs(N),1.99,2.06);for(let ye=0;ye<=8;ye++){const $e=-.9+.091*ye,L0=ye===0||ye===8?.018:.009;X(o.ironG,$e-L0,$e+L0,G-.044,G-.016,.045,1.99)}for(const ye of[.045,.26,1.01,1.78,1.96])X(o.ironG,-.92,-.15,G-.05,G,ye,ye+.032);for(const ye of[.23,1.54])X(o.ironB,-.22,-.1,G-.06,G+.04,ye,ye+.07);const ne=V>0?1.36:1.15;X(o.painted,.13,8.75,ne,ne+.18,0,V>0?2.78:1.88),X(o.painted,.13,8.75,ne-.025,ne+.205,1.87,1.94);const fe=V>0?2.55:1.02,Pe=V>0?1.62:1.07;X(o.timberDark,fe,fe+Pe,ne-.03,ne,.62,2.02);for(let ye=0;ye<28;ye++)X(o.timber,fe,fe+Pe,ne-.045,ne-.03,.63+ye*.049,.67+ye*.049);X(o.painted,fe-.065,fe+Pe+.065,ne-.22,ne,.51,.6),X(o.terra,fe-.08,fe+Pe+.08,ne-.24,ne,.6,.635);for(let ye=0;ye<=12;ye++){const $e=fe+Pe*ye/12;X(o.ironG,$e-.011,$e+.011,ne-.212,ne-.19,.63,2.07)}for(const ye of[.7,1.46,2.04]){X(o.ironG,fe,fe+Pe,ne-.22,ne-.18,ye,ye+.028);for(const $e of[fe,fe+Pe])X(o.ironG,$e-.012,$e+.012,ne-.2,ne,ye,ye+.028)}for(const ye of[1.3,2.2,4.7,5.6,6.5,7.4])X(o.painted,ye-.4,ye+.4,.79,ne,0,.31),X(o.coir,ye-.36,ye+.36,.84,ne-.05,.31,.32);const[Te,ke]=se(Ze,.16,V*1.01),[ze,Ke]=se(Ze,.16,V*2.38);a.push({p:[Te,ke],q:[ze,Ke],n:[-Ze.ax,-Ze.az],top:2.42,base:1.65})}const W=po.walls.find(T=>T.id==="elena-north-corner-patio-wall");for(let T=0;T<2;T++){const N=W.points[T],V=W.points[T+1],X=Math.hypot(V[0]-N[0],V[1]-N[1]),ne=[(V[0]-N[0])/X,(V[1]-N[1])/X],fe=[ne[1],-ne[0]],Pe={p:N,d:ne,n:fe,H:W.height},Te=st(Pe);Te(o.stucco,T===1?.012:-.12,X,-W.thickness,0,0,W.height),Te(o.painted,-.14,X+.14,-W.thickness-.03,.04,W.height,W.height+.065);const ke=(ze,Ke=0)=>[N[0]+ze*ne[0]+Ke*fe[0],N[1]+ze*ne[1]+Ke*fe[1]];if(T)B1(o,Te,Rt.lamp.at,Rt.lamp.y-.33,s,Pe);else{const{centre:ze,y:Ke,tileW:ye,words:$e,gap:L0}=Rt.sign,[t0,B0]=ke(ze-.04);i.push({x:t0,z:B0,y:Ke,nx:fe[0],nz:fe[1],text:$e.join(" "),w:$e.join("").length*ye+2*L0});const y0=W.doors[0],F0=Math.hypot(y0.at[0]-N[0],y0.at[1]-N[1]);for(let vt=0;vt<10;vt++){const Uo=F0+y0.width*(vt/10-.5);Te(o.timberDark,Uo,Uo+y0.width/10-.003,0,.046,0,y0.height)}Te(o.ironB,F0-.07,F0-.035,.04,.1,1.07,1.14)}for(const ze of Rt.climbers.filter(Ke=>Ke.segment===T))a.push({p:ke(ze.from),q:ke(ze.to),n:fe,top:ze.base+ze.height-.17,base:ze.base,stemAt:T===0?.36:void 0})}const Y=S0.doorWidth/2;me(o.painted,c,-2.5/2,S0.wallWidth/2,-.09,.09,0,S0.wallHeight+S0.rise);for(const T of S0.steps){me(o.painted,c,-T.width/2,T.width/2,T.front,T.back,0,T.top-.02);for(let N=0;N<6;N++){const V=T.width*(N/6-.5);me(o.terra,c,V,V+T.width/6-.004,T.front,T.back-.004,T.top-.02,T.top)}}for(let T=0;T<9;T++){const N=Y*(2*T/9-1);me(o.timberDark,c,N,N+2*Y/9-.003,-.115,-.086,S0.rise,S0.rise+S0.doorHeight)}for(const T of[-Y-S0.frame.width,Y])me(o.painted,c,T,T+S0.frame.width,-.15,.1,0,2.36);me(o.painted,c,-.55,.55,-.19,.14,2.35,2.425),me(o.ironB,c,.21,.27,-.165,-.11,1.31,1.37);const le=po.walls.find(T=>T.id==="cervantes-north-garden-wall-west"),[B,$]=le.points,ie=Je($,[B[0]-$[0],B[1]-$[1]]),A=Math.hypot(B[0]-$[0],B[1]-$[1]);me(o.painted,ie,0,A,-.11,.11,0,le.height+De),me(o.painted,ie,0,A,-.14,.14,le.height+De,le.height+De+.065);for(const T of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])a.push({p:se(ie,T,-.13),q:se(ie,T+2.12,-.13),n:[-ie.cx,-ie.cz],top:2.75,base:1.25});me(o.ironB,n0,-.075,.075,-.75,.75,0,.005);for(let T=-24;T<=24;T++)me(o.rubber,n0,-.069,.069,T*.03-.006,T*.03+.006,.005,.009);for(const T of[-.21,.21]){me(o.ironB,n0,-1.66,-1.26,T-.19,T+.19,0,.005),me(o.painted,n0,-1.645,-1.275,T-.175,T+.175,.005,.008);for(let N=0;N<7;N++)me(o.ironB,n0,-1.62,-1.3,T+N*.046-.14,T+N*.046-.137,.008,.01)}X0.forEach((T,N)=>{const V=De*(N+1)/X0.length;me(o.painted,n0,T,X0[N+1]??C0,.02,.78,0,V-.005),me(o.painted,n0,T-.016,T+.095,.01,.78,V-.043,V+.004)})}os(o,n,t,i,a);const re=Ye,de=6.05;me(o.stucco,re,w0,r0,-Le-.3,-Le,0,de),me(o.stucco,re,w0,r0,Le,Le+.3,0,de),me(o.painted,re,w0,r0,-Le,Le,k0,k0+.25),me(o.stucco,re,w0,r0,-Le-.3,Le+.3,de-.2,de),o.soffit.horizontal(D0(re,w0,r0,-Le,Le),k0,!1),M.push(ct(re,w0-.3,Le+.3,0,de,Le-.1,De+1.48,.3)),M.push(ct(re,r0-.3,Le+.3,0,de,1.1,De+1.73,.3));{const[z,G]=se(re,3.4,0);lo(o,re,3.4,k0),r.push({x:z,y:k0-.39,z:G}),s.push({x:z,y:k0-.39,z:G,hanging:!0});const oe=se(re,w0-.3,-Le-.3),Z=se(re,w0-.3,Le+.3),w=Z[0]-oe[0],g=Z[1]-oe[1],C=Math.hypot(w,g),E=[w/C,g/C];jt(o,{p:oe,d:E,n:[E[1],-E[0]],len:C,H:de});const _=se(re,1.68,Le-.01);i.push({x:_[0],y:De+1.74,z:_[1],nx:-re.cx,nz:-re.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const F of[-1,1]){const j=(U,W,Y,le,B,$,ie)=>me(U,re,W,Y,F*Le-Math.max(F*le,F*B),F*Le-Math.min(F*le,F*B),De+$,De+ie);j(o.painted,w0,7.1,0,.045,0,.14),j(o.timberDark,2.24,3.96,0,.084,0,2.3),j(o.painted,2.18,4.02,0,.26,0,.095),j(o.terra,2.23,3.97,.08,.24,.095,.11);for(const U of[2.33,3.11]){j(o.timber,U,U+.76,.084,.11,.11,2.22);for(const[W,Y]of[[.2,.86],[.97,2.13]])j(o.timberDark,U+.08,U+.68,.11,.132,W,Y),j(o.timber,U+.11,U+.65,.132,.145,W+.035,Y-.035)}for(const U of[3.02,3.16])j(o.ironB,U,U+.034,.11,.19,.92,.98);j(o.timberDark,5.13,5.91,0,.035,1,2.08);for(let U=0;U<18;U++)j(o.timber,5.16,5.88,.035,.056,1.04+.055*U,1.08+.055*U);j(o.terra,5.08,5.96,0,.13,.96,1)}}{const z=b0.find(U=>U.id==="miguel-inner"),G=z.pts[z.pts.length-2],oe=z.pts[z.pts.length-1],Z=Je(G,[oe[0]-G[0],oe[1]-G[1]]),w=Math.hypot(oe[0]-G[0],oe[1]-G[1]);M.push(ct(Z,w-.6,2.6,0,3.6,.85,De+2,.35));for(const U of[-1,1]){const W=(B,$,ie,A,T,N,V)=>me(B,Ve,$,ie,U>0?A:-T,U>0?T:-A,De+N,De+V);W(o.painted,-.36,h0-.94,1.27,1.55,0,3.4),W(o.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const B of[1.14,1.85]){for(const[$,ie]of[[.12,.84],[.95,2.15]])W(o.timber,B,B+.65,1.18,1.2,$,ie);W(o.ironB,B+.53,B+.58,1.13,1.19,.89,.95)}W(o.painted,1.03,2.63,1.03,1.265,0,.08);const Y=se(Ve,h0-1,U*.54),le=se(Ve,h0-1,U*1.7);a.push({p:Y,q:le,n:[-Ve.ax,-Ve.az],top:3.28,base:2.48})}o.soffit.horizontal(D0(Ve,-.35,h0,-1.27,1.27),k0,!1),me(o.painted,Ve,-.35,h0,-1.4,1.4,k0,k0+.24);for(const U of[2.55,7.35])lo(o,Ve,U,k0);for(const U of[-1,1]){const W=1.27*U,Y=Math.min(W,W-U*.05),le=Math.max(W,W-U*.05);me(o.timberDark,Ve,6.35,7.26,Y,le,De,De+2.14);for(let B=0;B<3;B++)me(o.timber,Ve,6.43,7.18,Y-.02,le+.02,De+.16+B*.63,De+.71+B*.63)}M.push(ct(Ve,h0-1.18,1.55,0,4,1.05,De+1.68,.24));const g=se(Z,w-.6,2.6),C=se(Z,w-.6,-2.6),E=C[0]-g[0],_=C[1]-g[1],F=Math.hypot(E,_),j=[E/F,_/F];jt(o,{p:g,d:j,n:[j[1],-j[0]],len:F,H:3.6})}const ge=(z,G)=>{const[oe,Z]=Be(n0,z,G);return oe>-.95&&oe<4.3&&Z<0},Ae=(z,G)=>m1(h,z,G),Ee=(z,G)=>u0(s0[1],z,G,.35)||u0(s0[2],z,G,.35)||u0(s0[3],z,G,.35)||u0(s0[0],z,G,.1);for(const z of b0){let G=0;for(let oe=0;oe+1<z.pts.length;oe++){const Z=z.pts[oe],w=z.pts[oe+1],g=Math.hypot(w[0]-Z[0],w[1]-Z[1]),C=[(w[0]-Z[0])/g,(w[1]-Z[1])/g];for(const E of[-1,1]){const _=[-C[1]*E,C[0]*E],F=.3;let j=null,U=null;const W=le=>{if(j===null)return;const B=j,$=le,ie=Z[0]+C[0]*((B+$)/2)+_[0]*(z.hw+.06),A=Z[1]+C[1]*((B+$)/2)+_[1]*(z.hw+.06),T=F1(ie,A);if(z.id==="cervantes"&&oe===2){const N=(X,ne,fe)=>[Z[0]+C[0]*X+_[0]*ne,fe,Z[1]+C[1]*X+_[1]*ne],V=[B,...B<C0&&$>C0?[C0]:[],$];for(let X=1;X<V.length;X++){const ne=V[X-1],fe=V[X],Pe=.18+De*Math.min(1,ne/C0),Te=.18+De*Math.min(1,fe/C0),ke=E>0?.75:.87,ze=1.62-ke;o.painted.quad(N(ne,ke,Pe),N(ne,ze,Pe),N(fe,ze,Te),N(fe,ke,Te)),o.painted.quad(N(ne,ke,0),N(ne,ke,Pe),N(fe,ke,Te),N(fe,ke,0)),o.painted.quad(N(fe,ze,0),N(fe,ze,Te),N(ne,ze,Pe),N(ne,ze,0))}j=null;return}o.painted.obox(ie,A,C[0],C[1],$-B,.12,0,T+.2),j=null},Y=le=>{if(U===null)return;const B=U,$=le;if($-B>.5){const ie=z.front+.13,A=Z[0]+C[0]*((B+$)/2)+_[0]*ie,T=Z[1]+C[1]*((B+$)/2)+_[1]*ie,N=z.id==="cervantes"&&mo(A,T)?go([o.stucco.idx,o.painted.idx]):void 0,V=1.85;o.stucco.obox(A,T,C[0],C[1],$-B,.26,-.02,V),o.painted.obox(A,T,C[0],C[1],$-B+.02,.32,V,V+.06),o.painted.obox(A,T,C[0],C[1],$-B,.2,V+.06,V+.12),N==null||N();const X=[Z[0]+C[0]*B+_[0]*z.front,Z[1]+C[1]*B+_[1]*z.front],ne=[Z[0]+C[0]*$+_[0]*z.front,Z[1]+C[1]*$+_[1]*z.front];a.push({p:X,q:ne,n:[-_[0],-_[1]],top:V+.1})}U=null};for(let le=0;le<g;le+=F){const B=le+F/2,$=Z[0]+C[0]*B+_[0]*(z.hw+.06),ie=Z[1]+C[1]*B+_[1]*(z.hw+.06);let A=!Ae($,ie)&&!Ee($,ie);for(const t0 of b0)t0!==z&&K0(t0,$,ie).d<t0.hw+.1&&(A=!1);for(const t0 of s0)u0(t0,$,ie,.05)&&(A=!1);$>xe.x0&&$<xe.x1&&ie>xe.z0&&ie<xe.z1&&(A=!1);const T=z.id==="pool-link"||z.id==="elena-north"&&B<_1+8.8,N=z.id==="cervantes"&&E>0&&Math.abs(Be(c,$,ie)[0])<.72,V=z===L1||z===No&&(oe>0||B>29.6||B<(E>0?18.6:10)),X=z.id==="cervantes"&&E<0&&ge($,ie);(N||T||V||X)&&(A=!1);const ne=z.id==="cervantes"&&mo($,ie);A&&!ne&&j===null&&(j=le),(!A||ne)&&W(le);const fe=Z[0]+C[0]*B+_[0]*(z.front+.15),Pe=Z[1]+C[1]*B+_[1]*(z.front+.15);let Te=!Ae(fe,Pe)&&!Ee(fe,Pe)&&!zo(fe,Pe,.3);for(const t0 of b0)t0!==z&&K0(t0,fe,Pe).d<t0.front+.05&&(Te=!1);Math.hypot(fe+145.08,Pe-52.69)<3.3&&(Te=!1),(V||X||T||z.id==="elena-north"&&E>0&&B>33||z.id==="cervantes"&&E>0&&G+B>12.5)&&(Te=!1),Te&&U===null&&(U=le),Te||Y(le);const ke=(z.hw+.15+z.front)/2,ze=Z[0]+C[0]*B+_[0]*ke,Ke=Z[1]+C[1]*B+_[1]*ke,[ye,$e]=Be(n0,ze,Ke);!(ye>-.8&&ye<4.2&&$e<-.7&&$e>-3)&&A&&!Ae(ze,Ke)&&!zo(ze,Ke,.1)&&Math.round(B/F)%2===0&&f.push({x:ze,z:Ke,nx:_[0],nz:_[1],width:z.front-z.hw-.2,lane:z.id,s:G+B})}W(g),Y(g)}G+=g}}const[Ge,,,be]=to[0],qe=be[0]-Ge[0],te=be[1]-Ge[1],we=Math.hypot(qe,te);o.painted.obox((Ge[0]+be[0])/2,(Ge[1]+be[1])/2,qe/we,te/we,we,.12,0,.18),o.painted.obox((xe.x0+xe.x1)/2,xe.z1+.1,1,0,xe.x1-xe.x0,.2,0,.5);const he=(z,G,oe=!0,Z="")=>{if(!z.vertexCount)return;const w=new We(z.build(),G);w.castShadow=oe,w.receiveShadow=!0,w.name=Z,t.add(w)};he(e,j1(),!0,"eva-whitewash"),he(o.stucco,n.stucco,!0,"stucco"),he(o.painted,n.painted,!0,"painted"),he(o.glass,n.glass,!1,"glass"),he(o.timber,n.timber,!0,"timber"),he(o.timberDark,n.timberDark,!0,"timberDark"),he(o.ironG,n.ironGreen,!0,"ironG"),he(o.ironB,n.ironBlack,!0,"ironB"),he(o.terra,n.terracotta,!0,"terra"),he(o.eaveClay,n.pot,!0,"eave-course"),he(o.roof,n.roof,!0,"roof"),he(o.soffit,n.painted,!1,"soffit"),he(o.lantern,n.lanternPane,!1,"lantern"),he(o.pane,n.lanternPane,!1,"lantern-panes");{const z=new fo(.032,12,8);for(const G of r){const oe=new We(z,n.bulb);oe.position.set(G.x,G.y,G.z),oe.scale.set(1,1.35,1),t.add(oe)}}if(ft.length){const z=new We(ot(ft),n.ironBlack);z.castShadow=!0,z.receiveShadow=!0,z.name="lantern-iron",t.add(z)}if(St.length){const z=new We(ot(St),n.terracotta);z.castShadow=!0,z.receiveShadow=!0,z.name="tile-mouths",t.add(z)}he(o.ceramic,n.ceramicBlue,!1,"ceramic"),he(o.awning,n.awning,!0,"awnings"),he(o.shutterG,n.timberGreen,!0,"shutters-green"),he(o.coir,n.coir,!1,"doormats"),he(o.hose,n.hose,!0,"hose"),he(o.rubber,n.rubber,!1,"rubber");for(const[z,G]of M.entries()){const oe=new We(G,z<2?n.painted:n.stucco);oe.castShadow=!0,oe.receiveShadow=!0,t.add(oe)}{const[z,G]=se(Re,f0/2,0),[oe,Z]=se(Ye,r0/2,0),w=C=>Math.min(Math.hypot(C[0]-z,C[1]-G),Math.hypot(C[0]-oe,C[1]-Z)),g=Ht.slice().sort((C,E)=>w(C)-w(E)).slice(0,24);ve.uStains.value.forEach((C,E)=>g[E]?C.set(g[E][0],g[E][1],g[E][2],g[E][3]):C.set(0,0,0,0))}return{group:t,masses:h,lanterns:s,climbers:a,beds:f,signs:i,bulbs:r}}function ms(){return{stucco:r1(),stuccoWarm:r1(new pe(1,.97,.92),"stuccoWarm"),painted:Ca(),glass:Ia(),timber:Lt(new pe(.3,.15,.07),"timber"),timberDark:Lt(new pe(.16,.085,.045),"timberDark"),timberBench:Lt(new pe(.11,.07,.045),"timberBench"),ironGreen:So(new pe(.035,.085,.055),"ironGreen"),ironBlack:So(new pe(.018,.018,.02),"ironBlack"),terracotta:Ra(),rubber:Ea(),roof:Ga(),leaves:ro("leaves",.72),bracts:ro("bracts",.6),fronds:ro("fronds",.5),bark:i1(),palmBark:i1(new pe(.24,.19,.13),"palmbark"),pot:La(),ceramicBlue:Zt(null,new pe(.55,.62,.78),"ceramicBlue"),ceramicWhite:Zt(null,new pe(.8,.8,.76),"ceramicWhite"),coping:Fa(),steel:ja(),water:Ua(),poolTile:Va(),awning:_a(),lantern:c1(7),lanternPane:Ba(),bulb:c1(55),foliageCore:Wa(),brass:Na(),lawn:je({key:"elena-turf",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise2(wp.xz * 138.);
  float dry = smoothstep(0.36,0.77,fbm2(wp.xz*1.24)+0.15*(grain-0.52));
  s.albedo = mix(vec3(0.095,0.175,0.042),vec3(0.30,0.235,0.087),dry)*(0.68+0.58*grain);
  s.rough=0.94;
  s.height=grain*0.003;
  return s;
}`}),cushion:it(new pe(.72,.68,.6),"cushion"),lounger:it(new pe(.75,.74,.72),"loungerframe"),lifeRing:it(new pe(.75,.12,.06),"lifering"),lifeRingWhite:it(new pe(.8,.8,.78),"liferingw"),soil:it(new pe(.12,.08,.05),"soil"),timberGreen:Lt(new pe(.035,.11,.06),"timberGreen"),coir:Oa(),hose:it(new pe(.03,.22,.06),"hose"),soilMound:Ha()}}function x1(n,t,e,o){const r=new _e,s=new _e,a=new _e;a.horizontal(t,za);const f=t.map(([i,l],u)=>{const[h,v]=t[(u+t.length-1)%t.length],[d,S]=t[(u+1)%t.length],x=Math.hypot(S-v,d-h);return(p,y)=>[i+(S-v)*p/x,y,l-(d-h)*p/x]});let c=0;for(let i=0;i<t.length;i++){const l=(i+1)%t.length,u=f[i],h=f[l],v=c+Math.hypot(t[i][0]-t[l][0],t[i][1]-t[l][1]);s.quadUV(u(0,-.4),h(0,-.4),h(0,0),u(0,0),[c,-.4],[v,-.4],[v,0],[c,0]);const d=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let S=1;S<d.length;S++){const x=d[S-1],p=d[S];r.quadUV(u(...x),h(...x),h(...p),u(...p),[c,0],[v,0],[v,.03],[c,.03])}c=v}for(const[i,l,u]of[[s,e.poolTile,"mosaic"],[r,e.coping,"coping"],[a,e.water,"water"]]){const h=new We(i.build(),l);h.name=o+"-"+u,h.receiveShadow=!0,h.castShadow=u==="coping",n.add(h)}}function gs(n){const t=new Z0;t.name="pool-gardens";const e=[];x1(t,Fo,n,"north"),x1(t,_o,n,"middle");const o=[],r=(p,y=.022)=>{const b=new hn(p.map(k=>new Q(...k)));o.push(new dn(b,p.length*7,y,10,!1))},s=(p,y)=>{o.push(new A0(.055,.07,.028,16).translate(p,.014,y))};function a(p,y,b){const[k,M]=b,m=y[0]-p[0],R=y[1]-p[1],q=Math.hypot(m,R);for(const O of[-1,1]){const[L,J]=O<0?p:y,K=k+m*O/2,ee=M+R*O/2;s(L,J),r([[L,0,J],[L,.59,J],[(L+K)/2,.79,(J+ee)/2],[K,.56,ee],[K,-.96,ee]]),e.push({x:L,z:J,r:.09})}for(const O of[-.12,-.44,-.76])o.push(new zt(q,.028,.1).rotateY(-Math.atan2(R,m)).translate(k,O,M))}a([-178.11,23.3],[-177.61,23.28],[-177.88,22.37]),a([-172.45,17.46],[-172,17.43],[-172.72,16.35]),a([-134.86,92.71],[-134.94,92.21],[-134.17,92.55]);for(const[p,y,b,k]of[[-179.26,17.59,.44,.898],[-125.17,87.38,.25,.968]])for(const M of[-.35,.35]){const m=(q,O)=>[p+q*b-M*k,O,y+q*k+M*b],R=m(-.35,0);s(R[0],R[2]),r([R,m(-.35,.68),m(-.21,.86),m(.12,.8),m(.95,.39),m(1.11,.21),m(1.11,-.74)]),e.push({x:R[0],z:R[2],r:.08})}for(const p of[90.21,90.59])s(-121.7,p),r([[-121.7,0,p],[-121.7,1.8,p],[-121.7-.03,1.99,p],[-121.7-.19,2.13,p],[-121.7-.33,2.13,p],[-121.7-.36,2.09,p]],.024),o.push(new A0(.031,.068,.046,20).translate(-121.7-.36,2.07,p)),o.push(new A0(.027,.03,.07,16).rotateZ(Math.PI/2).translate(-121.7-.041,1.04,p)),e.push({x:-121.7,z:p,r:.07});const f=new _e;f.box(-136.69,0,92.81,-136.31,.006,93.19);const c=new A0(.14,.14,.008,48).translate(-135.1,.004,93.7),i=new We(ot([f.build(),c]),n.coping);i.receiveShadow=!0,t.add(i);const l=new A0(.15,.15,.006,48).translate(-136.5,.009,93),u=new A0(.012,.012,.003,12).translate(-135.02,.009,93.7),h=new We(ot([l,u]),n.ironBlack);h.receiveShadow=!0,t.add(h);for(const p of[.054,.079,.104,.129])o.push(new qt(p,.004,6,48).rotateX(Math.PI/2).translate(-136.5,.013,93));for(let p=0;p<4;p++)o.push(new zt(.27,.005,.008).rotateY(p*Math.PI/4).translate(-136.5,.014,93));o.push(new A0(.042,.042,.01,24).translate(-136.5,.015,93));const v=[],d=[];for(const[p,y]of[[-181.36,16],[-170.94,16.86],[-178.35,24.68],[-121.37,89.15],[-135.77,95.35]]){const b=Math.atan2((y>80?-128.57:-176.66)-p,(y>80?91.95:20.09)-y);s(p,y),o.push(new A0(.025,.031,1.23,12).translate(p,.615,y));const k=M=>M.translate(0,0,.104).rotateY(b).translate(p,.92,y);o.push(new zt(.042,.04,.21).rotateY(b).translate(p+.08*Math.sin(b),1.135,y+.08*Math.cos(b))),v.push(k(new qt(.287,.064,14,56)));for(let M=0;M<4;M++)d.push(k(new qt(.287,.066,14,6,.32).rotateZ(M*Math.PI/2-.16))),d.push(k(new qt(.351,.006,6,16,Math.PI/2).rotateZ(M*Math.PI/2)));e.push({x:p,z:y,r:.13})}for(const[p,y]of[[o,n.steel],[v,n.lifeRing],[d,n.lifeRingWhite]]){const b=new We(ot(p),y);b.castShadow=b.receiveShadow=!0,t.add(b)}const S=new _e,x=new _e;S.box(-.55,0,-.45,.55,.51,.45),S.box(-.575,.51,-.475,.575,.57,.475);for(const p of[-1,1]){const y=p*.265;x.box(y-.235,.048,.45,y+.235,.477,.454);for(let b=0;b<10;b++)S.box(y-.228,.062+.04*b,.454,y+.228,.09+.04*b,.472);x.box(y-.02,.38,.471,y+.02,.42,.485)}for(const[p,y]of[[S,n.painted],[x,n.ironBlack]]){const b=new We(p.build(),y);b.position.set(-171.28,0,19.6),b.rotation.y=40.1*Math.PI/180,b.castShadow=b.receiveShadow=!0,t.add(b)}return e.push({x:-171.28,z:19.6,r:.72}),{group:t,obstacles:e}}function ws(n,t){const o=Math.max(96,Math.round(512/t*.22)),r=document.createElement("canvas");r.width=512,r.height=o;const s=r.getContext("2d");s.fillStyle="#e9e6dc",s.fillRect(0,0,512,o);const a=Math.max(1,Math.round(t/.15));s.strokeStyle="rgba(120,120,110,0.55)",s.lineWidth=2;for(let c=1;c<a;c++)s.beginPath(),s.moveTo(c/a*512,0),s.lineTo(c/a*512,o),s.stroke();if(s.strokeStyle="#1d3f8f",s.lineWidth=o*.06,s.strokeRect(o*.07,o*.07,512-o*.14,o-o*.14),s.fillStyle="#1d3f8f",s.font="600 "+Math.round(o*.5)+"px Georgia, 'Times New Roman', serif",s.textAlign="center",s.textBaseline="middle",s.fillText(n,512/2,o*.54,512*.86),n==="CALLE ELENA 18 36"){s.clearRect(0,0,512,o);let c=0;for(const i of n.split(" ")){const l=i.length*34;s.fillStyle="#14181e",s.fillRect(c,15,l,66),s.fillStyle="#faf9ed",s.font="bold 44px Georgia, serif",s.fillText(i,c+l/2,50,l-6),c+=l+12}}if(n==="CALLE DE ELENA"||n==="CALLE MIGUEL 1 19"){const c=n.includes("MIGUEL"),i=512/n.length;s.clearRect(0,0,512,o),s.font="bold "+Math.round(o*.81)+"px Georgia, serif",[...n].forEach((l,u)=>{l!==" "&&(s.fillStyle=c?"#181923":"#fffced",s.fillRect(u*i+1,0,i-2,o),s.fillStyle=c?"#fffced":"#171827",s.fillText(l,(u+.5)*i,o*.54,i-5))})}const f=new Ro(r);return f.colorSpace=P1,f.anisotropy=4,f}function Ut(n,t=18){return new A1(n.map(([e,o])=>new p0(e,o)),t)}function xs(n,t){const e=new Z0;e.name="props";const o=[],r=[];for(const l of t.signs){const u=l.text.length<=3?.18:.22,h=new D1(l.w,u),v=Zt(ws(l.text,l.w),new pe(.8,.8,.76),"sign-"+l.text.replace(/\s/g,"")),d=new We(h,v);d.position.set(l.x+l.nx*.012,l.y,l.z+l.nz*.012),d.lookAt(l.x+l.nx,l.y,l.z+l.nz),e.add(d)}const s=Ut([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),a=Ut([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),f=Ut([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),c=Ut([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),i=(l,u,h,v,d="none",S=!1)=>{const x=new We(S?f:v?s:a,S?n.ceramicBlue:n.pot);x.position.set(l,u+.03,h);const p=new We(c,n.pot);p.position.set(l,u,h),p.scale.setScalar(v?1:.7),p.receiveShadow=!0,e.add(p),x.rotation.y=l*3.1,x.castShadow=!0,x.receiveShadow=!0,e.add(x);const y=v?.5:S?.55:.31;o.push({x:l,y:u+y+(v?.45:.26),z:h,r:v?.48:.28,n:v?520:180,flower:d}),r.push({x:l,z:h,r:v?.38:.25})};for(const l of[-1,1]){const[u,h]=se(Re,8.25,l);i(u,Se,h,!0)}for(const[l,u]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[h,v]=se(Re,l,u);i(h,Se,v,!1);for(let d=0;d<3;d++){const[S,x]=se(Re,l+.24*d,u);o.push({x:S,y:Se+.81+d*.23+(u>0?.12:0),z:x,r:.34+.03*d,n:235})}}for(const[l,u,h]of[[1.78,-Le+.35,!0],[1.68,Le-.35,!0],[5.6,-Le+.3,!1]]){const[v,d]=se(Ye,l,u);i(v,De,d,h,"none",!h)}for(const l of[-1,1]){const[u,h]=se(Ve,h0-1.72,l*.86);i(u,De,h,!1,"red")}for(const[l,u]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])i(l,0,u,!1,"red");{const l=new _e,[u,h]=se(Ye,5.75,Le-.28),v=Ye.ax,d=Ye.az;for(let x=-2;x<=2;x++)l.obox(u+Ye.cx*x*.082,h+Ye.cz*x*.082,v,d,1.5,.074,.42,.46);for(const x of[.55,.67,.79])l.obox(u+Ye.cx*.17,h+Ye.cz*.17,v,d,1.5,.045,x,x+.105);for(const x of[-.65,.65])l.obox(u+v*x,h+d*x,v,d,.06,.4,0,.42),l.obox(u+v*x+Ye.cx*.17,h+d*x+Ye.cz*.17,v,d,.05,.05,.42,.9);const S=new We(l.build().translate(0,De,0),n.timberBench);S.castShadow=!0,S.receiveShadow=!0,e.add(S),r.push({x:u+v*.5,z:h+d*.5,r:.35},{x:u-v*.5,z:h-d*.5,r:.35})}return{group:e,balls:o,obstacles:r}}const bs=`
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
}`;function Ss(n){const t=new Z0;t.name="motes";const e=[];for(const r of n){const s=new Float32Array(r.n*3),a=new Float32Array(r.n*4);for(let d=0;d<r.n;d++)a[d*4]=Math.random(),a[d*4+1]=Math.random(),a[d*4+2]=Math.random(),a[d*4+3]=Math.random();const f=new G0;f.setAttribute("position",new Bo(s,3)),f.setAttribute("aSeed",new Bo(a,4));const c=r.a1-r.a0,i=r.c1-r.c0,l=new qo({vertexShader:bs,fragmentShader:ys,uniforms:{uTime:ve.uTime,uSunColor:ve.uSunColor,tShadow:{value:null},uShadowMat:{value:new q0},uBoxMin:{value:new Q(0,r.y0,0)},uBoxSize:{value:new Q(c,r.y1-r.y0,i)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:pn,depthWrite:!1,transparent:!0}),u=new vn(f,l);u.frustumCulled=!1;const[h,v]=se(r.f,r.a0,r.c0);u.matrixAutoUpdate=!1,u.matrix.makeBasis(new Q(r.f.ax,0,r.f.az),new Q(0,1,0),new Q(r.f.cx,0,r.f.cz)),u.matrix.setPosition(h,0,v),u.renderOrder=20,t.add(u),e.push(l)}return{group:t,bind:(r,s)=>{const a=r.shadow.map;for(const f of e)f.uniforms.tShadow.value=a?a.texture:null,f.uniforms.uShadowMat.value.copy(r.shadow.matrix),f.uniforms.uPx.value=s,f.uniforms.uBias.value=Math.abs(r.shadow.bias)*1.5+3e-4,f.visible=!!a}}}const $0=[];async function Ms(n,t,e){const o=new Z0;o.name="world";const r=ms(),s=()=>new Promise(P=>setTimeout(P,0));t(.05,"Laying the terracotta");const a=()=>new T0,f=P=>({value:new T0(P.ox,P.oz,P.ax,P.az)}),c={uEva:f(U0),uSouth:f(P0),uGateway:{value:new T0(Ze.ox,Ze.oz,Ze.ax,Ze.az)},uLaneA:{value:Array.from({length:16},a)},uLaneB:{value:Array.from({length:16},a)},uRectA:{value:Array.from({length:8},a)},uRectB:{value:Array.from({length:8},a)},uRectC:{value:Array.from({length:8},a)},uMatA:{value:Array.from({length:4},a)},uDeck:{value:new T0(xe.x0,xe.x1,xe.z0,xe.z1)}};let i=0;for(const P of b0){let I=0;for(let ae=0;ae+1<P.pts.length&&i<c.uLaneA.value.length;ae++){const ce=P.pts[ae],re=P.pts[ae+1];c.uLaneA.value[i].set(ce[0],ce[1],re[0],re[1]),c.uLaneB.value[i].set(P.hw,P.front,I,P.kind),I+=Math.hypot(re[0]-ce[0],re[1]-ce[1]),i++}}s0.forEach((P,I)=>{c.uRectA.value[I].set(P.f.ox,P.f.oz,P.f.ax,P.f.az),c.uRectB.value[I].set(P.a0,P.a1,P.c0,P.c1),c.uRectC.value[I].set(P.kind,P.y,0,0)}),$0.length=0;{const{along:P,across:I}=d0.pebbleMat,[ae,ce]=se(Re,(P[0]+P[1])/2,(I[0]+I[1])/2);$0.push([ae,ce,(P[1]-P[0])/2,Math.atan2(Re.az,Re.ax)]);const[re,de]=se(Ve,4.85,0);$0.push([re,de,.76,Math.atan2(Ve.az,Ve.ax)]);const[ge,Ae]=se(Ye,4.9,0);$0.push([ge,Ae,.8,Math.atan2(Ye.az,Ye.ax)])}$0.forEach((P,I)=>c.uMatA.value[I].set(P[0],P[1],P[2],P[3]));const l=qa(c),u=new We(new D1(170,170).rotateX(-Math.PI/2),l);u.position.set(-160,0,50),u.receiveShadow=!0,u.name="ground",o.add(u);{const P=new G0,I=[[1,f0,-Me,.12],[d0.level.rampLength,f0,.12,Me],[f0,Xe.a1,-Xe.hw,Xe.hw],[a0.a0,a0.a1+.3,-1.7,a0.hw]],ae=[],ce=[];for(const[ge,Ae,Ee,Ge]of I){const be=ae.length/3;for(const[qe,te]of[[ge,Ee],[Ae,Ee],[Ae,Ge],[ge,Ge]]){const[we,he]=se(Re,qe,te);ae.push(we,Se,he)}ce.push(be,be+2,be+1,be,be+3,be+2)}if(P.setAttribute("position",new He(ae,3)),P.setAttribute("normal",new He(ae.map((ge,Ae)=>Ae%3===1?1:0),3)),P.setAttribute("uv",new He(new Array(ae.length/3*2).fill(0),2)),P.setIndex(ce),P.computeVertexNormals(),P.getAttribute("normal").getY(0)<0){for(let ge=0;ge<ce.length;ge+=3)[ce[ge+1],ce[ge+2]]=[ce[ge+2],ce[ge+1]];P.setIndex(ce),P.computeVertexNormals()}const de=new We(P,l);de.receiveShadow=!0,o.add(de)}await s();const h=new _e,v=(P,I,ae,ce,re,de,ge=de)=>{const Ae=(Ee,Ge,be)=>{const[qe,te]=se(P,Ee,Ge);return[qe,be,te]};h.quad(Ae(I,ce,de),Ae(I,re,de),Ae(ae,re,ge),Ae(ae,ce,ge))};v(n0,0,C0,-.77,.02,0,De),X0.forEach((P,I)=>v(n0,P,X0[I+1]??C0,.02,.77,De*(I+1)/X0.length)),o.add(Ka(r,l)),v(n0,C0,E1,-1.12,1.12,De);const d=(P,I=!1)=>{const ae=ge=>Be(n0,...se(Ye,ge,P))[1],ce=I?r0:(-1.12-ae(0))/(ae(1)-ae(0)),[re,de]=se(Ye,ce,P);return[re,De+(I?.001:0),de]};h.quad(d(-Le),d(Le),d(Le,!0),d(-Le,!0)),v(U0,0,Ne.end,-.64,Ne.across[0],0,.5),Ne.risers.forEach((P,I)=>v(U0,P,Ne.risers[I+1]??Ne.end,Ne.across[0],Ne.across[1],.5*(I+1)/Ne.risers.length));const S=b0.find(P=>P.id==="miguel-inner");for(let P=1;P<S.pts.length;P++){const[I,ae]=S.pts[P-1],[ce,re]=S.pts[P],de=Je([I,ae],[ce-I,re-ae]);v(de,-.07,Math.hypot(ce-I,re-ae)+.07,-1.15,1.15,De+5e-4*P)}const x=(P,I)=>{const[ae,ce]=se(Ve,-.35,P);if(I)return[ae,De+.002,ce];const de=(-1.5-Be(e0,ae,ce)[1])/(Ve.ax*e0.cx+Ve.az*e0.cz);return[ae+Ve.ax*de,De,ce+Ve.az*de]};h.quad(x(-1.27,!0),x(1.27,!0),x(1.27,!1),x(-1.27,!1));const p=new We(h.build(),l);p.receiveShadow=!0,p.name="cervantes-upper-lane",o.add(p),t(.2,"Raising the walls");const y=vs(r);y.signs.push(...Dn),o.add(y.group),o.add(es(r,e.foliageDensity)),await s(),t(.45,"Filling the pools");const b=gs(r);o.add(b.group);const k=xs(r,y);o.add(k.group),await s();const M=[...b.obstacles,...k.obstacles],m=(P,I)=>{const[ae,ce]=Be(Re,P,I);if(ae>=Xe.a1-.34&&ae<=a0.a1&&Math.abs(ce)<a0.hw)return!1;const re=ae>f0-.55?1.15:Me;let de=ae>=-1.38&&ae<Xe.a1-.34&&Math.abs(ce)<re-.22;if(xo(ae,ce,.22)&&(de=!0),ae>=0&&ae<Xe.a1&&Math.abs(ce)<Me&&!de)return!1;for(const G of b0){const oe=K0(G,P,I);oe.d<=G.hw-.05&&oe.s>=G.walk[0]&&oe.s<=G.walk[1]&&(de=!0)}if(!de)for(const G of s0)u0(G,P,I,-.22)&&(de=!0);!de&&P>xe.x0+.25&&P<xe.x1&&I>xe.z0+.25&&I<xe.z1-.25&&(de=!0),!de&&P>-137.65&&P<-119.7&&I>85.8&&I<99.3&&(de=wo(P,I)||P>-137.58+Math.max(0,I-89.43)*.45&&P<-121&&I>86.3&&I<98);const[ge,Ae]=Be(eo,P,I);ge>=-.56&&ge<4.28&&Math.abs(Ae)<.31&&(de=!0);const[Ee,Ge]=Be(U0,P,I);if(Ee>=0&&Ee<Ne.end&&(Ge<-.6||Ge>Ne.across[1])&&Math.abs(Ge)<1.4||Ee>2.4&&Ee<3.7&&Math.abs(Ge)>.61&&Math.abs(Ge)<1.4||(de=zn(P,I)??de,ma(P,I)||!de&&!pa(P,I))||I>89&&I<101&&P<-134&&P>-140&&(j0(P,I,ko)||yn(P,I,ko)<.22))return!1;const[be,qe]=Be(Ve,P,I);if(be>h0-1.39&&be<h0-.78&&Math.abs(qe)>.8&&Math.abs(qe)<1.8||be>-.78&&be<.1&&Math.abs(qe)>.63&&Math.abs(qe)<1.9)return!1;const[te,we]=Be(Ze,P,I);if(te>-1&&te<.4&&Math.abs(we)>.51&&Math.abs(we)<3.9)return!1;const[he,z]=Be(Ye,P,I);if(Math.abs(he-r0+.15)<.36&&Math.abs(z)>.9&&Math.abs(z)<Le+.3||he>w0-.48&&he<w0+.15&&Math.abs(z)>1.14&&Math.abs(z)<1.94||ba(P,I,.38)||xa(P,I,.38))return!1;for(const G of M)if(Math.hypot(P-G.x,I-G.z)<G.r+.2)return!1;return!0};t(.6,"Training the bougainvillea");const R=ss(r,y,e.foliageDensity,(P,I,ae)=>zo(P,I,ae),k.balls);o.add(R.group);for(const P of R.obstacles)M.push(P);await s();const q=[];for(const P of y.lanterns.filter(I=>I.hanging)){const I=new mn(16761993,1.3,6.5,2);I.position.set(P.x,P.y-.9,P.z),I.castShadow=!1,o.add(I),q.push(I)}const O=[];{const[P,I]=se(Re,f0/2,0);O.push([P,I,Re.ax,Re.az,f0/2,Me,Tt,2.4]);const[ae,ce]=se(Ye,(r0+w0)/2,0),[re,de]=se(Ve,h0/2,0);O.push([re,de,Ve.ax,Ve.az,h0/2,1.27,k0,1.5]),O.push([ae,ce,Ye.ax,Ye.az,(r0-w0)/2,Le,k0,2.2])}O.forEach((P,I)=>{ve.uCoverA.value[I].set(P[0],P[1],P[2],P[3]),ve.uCoverB.value[I].set(P[4],P[5],P[6],P[7])});const L=O.map(P=>({cx:P[0],cz:P[1],ax:P[2],az:P[3],halfLen:P[4]+1.2,halfWidth:P[5]+.2,height:P[6]+.2,density:.2}));{const P=Xe.a0,I=a0.a1,[ae,ce]=se(Re,(P+I)/2,0);L.push({cx:ae,cz:ce,ax:Re.ax,az:Re.az,halfLen:(I-P)/2,halfWidth:Xe.hw+.2,height:3.6,density:.18})}const J=(P,I)=>{for(const ae of O){const ce=P-ae[0],re=I-ae[1],de=ce*ae[2]+re*ae[3],ge=-ce*ae[3]+re*ae[2];if(Math.abs(de)<ae[4]&&Math.abs(ge)<ae[5]+.1)return Math.min(1,(ae[4]-Math.abs(de))/2)}return 0},K=(P,I)=>{for(const re of $0){const de=P-re[0],ge=I-re[1],Ae=Math.cos(re[3]),Ee=Math.sin(re[3]);if(Math.abs(Ae*de+Ee*ge)<re[2]&&Math.abs(-Ee*de+Ae*ge)<(re===$0[0]?.6:re[2]*.86))return"pebble"}const[ae,ce]=Be(Re,P,I);if(xo(ae,ce)&&Math.abs(ce)>Me)return"tile";if(ae>0&&ae<1.65&&ce>.12&&ce<Me)return"rubber";for(const re of s0)if(u0(re,P,I)&&re.kind===2)return"glaze";if(wo(P,I)||I>85&&P>-139)return"deck";for(const re of b0)if(K0(re,P,I).d<re.hw&&re.kind===2)return"glaze";return"tile"},ee=Ss([{f:Re,a0:.2,a1:f0,c0:-Me+.05,c1:Me-.05,y0:Se+.1,y1:Tt-.1,n:1400},{f:Re,a0:f0,a1:a0.a1,c0:-1.7,c1:a0.hw,y0:Se+.1,y1:3.3,n:1600}]);o.add(ee.group),n.add(o),t(1,"Ready");const ue=[...R.emitters,{x:yo[0],z:yo[1],kind:"pool"},{x:bo[0],z:bo[1],kind:"pool"}];return{group:o,mats:r,arch:y,walkable:m,groundY:F1,surfaceAt:K,coverAt:J,airs:L,lights:q,emitters:ue,motes:ee}}class ks{constructor(t){H(this,"x",0);H(this,"z",0);H(this,"yaw",0);H(this,"pitch",0);H(this,"eye",1.62);H(this,"y",0);H(this,"vx",0);H(this,"vz",0);H(this,"phase",0);H(this,"crouchT",0);H(this,"yawVel",0);H(this,"dip",0);H(this,"lastGround",0);H(this,"onStep",null);H(this,"speed",0);this.env=t}teleport(t,e,o,r,s){this.x=t,this.z=e,this.yaw=o*Math.PI/180,this.pitch=r*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(t,e),this.y=s!==void 0?s-this.eye:this.lastGround}update(t,e,o){var b;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(t,.001)*.15;const r=e.crouch?1:0;this.crouchT+=(r-this.crouchT)*Math.min(1,t*8);const s=e.crouch?.75:e.run?2.7:1.4,a=Math.sin(this.yaw),f=-Math.cos(this.yaw),c=Math.cos(this.yaw),i=Math.sin(this.yaw);let l=a*e.move.y+c*e.move.x,u=f*e.move.y+i*e.move.x;const h=Math.hypot(l,u);h>1&&(l/=h,u/=h);const v=l*s,d=u*s,S=h>.01?7:9;this.vx+=(v-this.vx)*Math.min(1,t*S),this.vz+=(d-this.vz)*Math.min(1,t*S);const x=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*t/.08));for(let k=0;k<x;k++){const M=this.vx*t/x,m=this.vz*t/x,R=this.x+M,q=this.z+m;this.env.walkable(R,q)?(this.x=R,this.z=q):this.env.walkable(R,this.z)?(this.x=R,this.vz*=.5):this.env.walkable(this.x,q)?(this.z=q,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}this.speed=Math.hypot(this.vx,this.vz);const p=this.env.groundY(this.x,this.z);Math.abs(p-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=p,this.y+=(p-this.y)*Math.min(1,t*10),this.dip*=Math.exp(-t*7);const y=this.phase;this.phase+=this.speed*t*(e.run?2.15:2.6),Math.floor(y/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((b=this.onStep)==null||b.call(this,this.speed))}apply(t,e,o){const r=this.eye-(this.eye-1.05)*this.crouchT,s=e,a=Math.min(1,this.speed/2.7),f=Math.abs(Math.sin(this.phase))*(.022+.03*a)*s*Math.min(1,this.speed/.6),c=Math.sin(this.phase)*.012*s*Math.min(1,this.speed/.6),i=Math.sin(o*1.6)*.004*s,l=Math.cos(this.yaw),u=Math.sin(this.yaw);t.position.set(this.x+l*c,this.y+r+f+i-this.dip*s,this.z+u*c),t.rotation.order="YXZ";const h=gn.clamp(-this.yawVel*.012,-.05,.05)*s+Math.sin(this.phase*.5)*.004*s*a;t.rotation.set(this.pitch+Math.sin(o*.9)*.002*s,-this.yaw,h)}}function b1(n,t,e=!1){const o=Math.floor(n.sampleRate*t),r=n.createBuffer(2,o,n.sampleRate);for(let s=0;s<2;s++){const a=r.getChannelData(s);let f=0,c=0,i=0;for(let l=0;l<o;l++){const u=Math.random()*2-1;e?(f=.99765*f+u*.099,c=.963*c+u*.2965,i=.57*i+u*1.0526,a[l]=(f+c+i+u*.1848)*.18):a[l]=u}}return r}function y1(n,t,e){const o=Math.floor(n.sampleRate*t),r=n.createBuffer(2,o,n.sampleRate);for(let s=0;s<2;s++){const a=r.getChannelData(s);for(let f=0;f<o;f++){const c=f/n.sampleRate;a[f]=(Math.random()*2-1)*Math.pow(1-c/t,3)*.5}for(const f of e){const c=Math.floor((f+s*.0031)*n.sampleRate);c<o&&(a[c]+=.6*(1-f/t))}}return r}class zs{constructor(t){H(this,"ctx",null);H(this,"master");H(this,"dry");H(this,"wetIn");H(this,"wetOut");H(this,"passageSend");H(this,"courtSend");H(this,"noise");H(this,"pink");H(this,"cicadas",[]);H(this,"pools");H(this,"poolGain");H(this,"poolPanner");H(this,"outside");H(this,"nextSong",0);H(this,"nextVoice",0);H(this,"birds");H(this,"whistle");H(this,"enabled",!0);this.pools=t.filter(e=>e.kind==="pool"),this.birds=t.filter(e=>e.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e,e.resume(),this.noise=b1(e,3),this.pink=b1(e,6,!0);const o=e.createBiquadFilter();o.type="highpass",o.frequency.value=36;const r=e.createDynamicsCompressor();r.threshold.value=-18,r.ratio.value=3,this.master=e.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,e.currentTime,.18),this.master.connect(o).connect(r).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.outside=e.createGain(),this.outside.connect(this.dry),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const s=e.createConvolver();s.buffer=y1(e,.75,[.009,.018,.027,.041,.055]);const a=e.createConvolver();a.buffer=y1(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(s).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(a).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(t){t&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=t,this.ctx&&this.master.gain.setTargetAtTime(t?.9:0,this.ctx.currentTime,.1)}loop(t,e=1){const o=this.ctx.createBufferSource();return o.buffer=t,o.loop=!0,o.playbackRate.value=e,o.loopStart=Math.random()*.5,o.start(0,Math.random()*t.duration),o}panner(t,e,o,r=3,s=1.2){const a=this.ctx.createPanner();return a.panningModel="HRTF",a.distanceModel="inverse",a.refDistance=r,a.rolloffFactor=s,a.positionX.value=t,a.positionY.value=e,a.positionZ.value=o,a}beds(){const t=this.ctx;{const r=this.loop(this.pink,1),s=t.createBiquadFilter();s.type="bandpass",s.frequency.value=1400,s.Q.value=.4;const a=t.createGain();a.gain.value=.016;const f=t.createOscillator();f.frequency.value=.07;const c=t.createGain();c.gain.value=.009,f.connect(c).connect(a.gain),f.start(),r.connect(s).connect(a).connect(this.outside)}for(const[r,s,a]of[[-214,8.3,.67],[-75,11.8,.84]]){const f=t.createBiquadFilter();f.type="lowpass",f.frequency.value=750,f.Q.value=-3;const c=t.createGain();c.gain.value=.037;const i=t.createOscillator();i.frequency.value=1/s;const l=t.createGain();l.gain.value=.022,i.connect(l).connect(c.gain);const u=t.createGain();u.gain.value=420,i.connect(u).connect(f.frequency),i.start(),this.loop(this.pink,a).connect(f).connect(c).connect(this.panner(r,0,250,85,.35)).connect(this.outside)}const e=this.birds,o=[];for(const r of e)o.every(s=>Math.hypot(s.x-r.x,s.z-r.z)>12)&&o.push(r);for(const r of o.slice(0,7)){const s=this.loop(this.noise,1),a=t.createBiquadFilter();a.type="bandpass",a.frequency.value=4200+Math.random()*2500,a.Q.value=6;const f=t.createGain();f.gain.value=0;const c=t.createOscillator();c.type="square",c.frequency.value=55+Math.random()*60;const i=t.createGain();i.gain.value=.5,c.connect(i).connect(f.gain),c.start();const l=t.createGain();l.gain.value=0;const u=this.panner(r.x,3.5,r.z,2.5,1.4);s.connect(a).connect(f).connect(l).connect(u),u.connect(this.dry),u.connect(this.wetIn),this.cicadas.push({g:l,p:u,x:r.x,z:r.z})}{const r=this.loop(this.noise,.5),s=t.createBiquadFilter();s.type="bandpass",s.frequency.value=600,s.Q.value=3,this.poolGain=t.createGain(),this.poolGain.gain.value=0;const a=t.createOscillator();a.frequency.value=.6;const f=t.createGain();f.gain.value=300,a.connect(f).connect(s.frequency),a.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),r.connect(s).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=t.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=t.currentTime+.65}song(t,e){const o=this.ctx,r=this.nextVoice;this.nextVoice=1-r;const s=this.birds.filter(u=>{const h=Math.hypot(t-u.x,e-u.z);return h>5&&h<17}),a=s[Math.floor(Math.random()*s.length)]??this.birds[0];if(!a){this.nextSong=1/0;return}const f=this.panner(a.x,4.4,a.z,8,.65);f.connect(this.outside);const c=.91+Math.random()*.18;let i=o.currentTime+.04;const l=(u,h,v,d,S)=>{const x=o.createOscillator();x.setPeriodicWave(this.whistle);const p=u*(.9+Math.random()*.2);x.frequency.setValueAtTime(h*c,i),x.frequency.exponentialRampToValueAtTime(v*c,i+p*.32),x.frequency.exponentialRampToValueAtTime(d*c,i+p*.86),x.frequency.exponentialRampToValueAtTime(d*c*.92,i+p);const y=o.createGain();y.gain.setValueAtTime(0,i);const b=S*(2+Math.random()*.5);y.gain.linearRampToValueAtTime(b,i+.012),y.gain.exponentialRampToValueAtTime(b*.65,i+p*.62),y.gain.linearRampToValueAtTime(0,i+p),x.connect(y).connect(f),x.start(i),x.stop(i+p),i+=p+.008+Math.random()*.014};if(!r)l(.19,1740,2310,2100,.021),l(.1,2040,1790,1590,.016),i+=.08+Math.random()*.12,l(.13,1470,1690,2590,.019),Math.random()<.7&&l(.15,2610,2490,1780,.014);else{l(.095,2980,3550,2460,.012),i+=.1;const u=3+Math.floor(Math.random()*4);for(let h=0;h<u;h++){const v=3420-h*95;l(.062,v,v*1.15,v*.75,.012-h*.001)}}this.nextSong=i+2.2+Math.random()*4.8}step(t,e,o){if(!this.ctx||!this.enabled)return;const r=this.ctx,s=r.currentTime,a=r.createBufferSource();a.buffer=this.noise;const f=r.createBiquadFilter(),c=r.createBiquadFilter(),i=r.createGain(),l=(o?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);let u=.06;switch(t){case"glaze":f.type="bandpass",f.frequency.value=3200,f.Q.value=1.5,u=.09;break;case"pebble":f.type="bandpass",f.frequency.value=2200,f.Q.value=.6,u=.12;break;case"rubber":f.type="lowpass",f.frequency.value=320,f.Q.value=.7,u=.08;break;case"deck":f.type="bandpass",f.frequency.value=1500,f.Q.value=1,u=.05;break;default:f.type="bandpass",f.frequency.value=2400,f.Q.value=1.1,u=.06}if(c.type="peaking",c.frequency.value=350,c.gain.value=8,i.gain.setValueAtTime(0,s),i.gain.linearRampToValueAtTime(.32*l,s+.004),i.gain.exponentialRampToValueAtTime(.001,s+u),a.playbackRate.value=.94+Math.random()*.12,a.connect(f).connect(c).connect(i),i.connect(this.dry),i.connect(this.wetIn),a.start(s,Math.random()*2,u+.02),t==="pebble")for(let h=1;h<3;h++){const v=r.createBufferSource();v.buffer=this.noise;const d=r.createGain();d.gain.setValueAtTime(0,s+h*.025),d.gain.linearRampToValueAtTime(.12*l,s+h*.025+.003),d.gain.exponentialRampToValueAtTime(.001,s+h*.025+.04),v.connect(f),v.connect(d).connect(this.dry),v.start(s+h*.025,Math.random()*2,.05)}}update(t,e,o,r,s,a){if(!this.ctx)return;const f=this.ctx,c=f.listener,i=f.currentTime;c.positionX&&(c.positionX.setTargetAtTime(t,i,.05),c.positionY.setTargetAtTime(e,i,.05),c.positionZ.setTargetAtTime(o,i,.05),c.forwardX.setTargetAtTime(Math.sin(r),i,.05),c.forwardY.value=0,c.forwardZ.setTargetAtTime(-Math.cos(r),i,.05),c.upX.value=0,c.upY.value=1,c.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*s,i,.3),this.courtSend.gain.setTargetAtTime(.25*(1-s),i,.3),this.cicadas.forEach((h,v)=>{const d=Math.max(0,Math.sin(a*(.09+v*.013)+v*2.1));h.g.gain.setTargetAtTime(.019*d*d*(1-.6*s),i,.5)});let l=1/0,u;for(const h of this.pools){const v=Math.hypot(t-h.x,o-h.z);v<l&&(l=v,u=h)}u&&(this.poolPanner.positionX.value=u.x,this.poolPanner.positionZ.value=u.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-l/14),i,.4),this.outside.gain.setTargetAtTime(1-s*.59,i,.32),this.enabled&&i>=this.nextSong&&this.song(t,o)}}ia();const Ie=n=>document.getElementById(n);function wt(n,t){Ie("loader-bar").style.width=Math.round(n*100)+"%",Ie("loader-text").textContent=t}function Ao(n){const t=Ie("fatal");t.hidden=!1,t.innerHTML="<div><h2>The pilot cannot start</h2><p>"+n+"</p></div>",Ie("loader").hidden=!0}const Ps=()=>new Promise(n=>requestAnimationFrame(()=>n())),Vt=Eo[0];function Ts(n,t){if(u0(s0[1],n,t)||u0(s0[2],n,t))return"Calle Elena · covered walkway";if(u0(s0[3],n,t))return"Calle Miguel · covered passage";if(n>-139&&n<-118&&t>85.2)return"Middle pool";if(n>xe.x0&&n<xe.x1&&t>xe.z0&&t<xe.z1)return"North pool";let e="",o=9;for(const r of b0){const s=K0(r,n,t).d;s<o&&(o=s,e=r.name)}return e}async function As(){const n=En();{const A=new URLSearchParams(location.search);A.get("el")&&(lt.el=Number(A.get("el"))),A.get("az")&&(lt.az=Number(A.get("az")))}mt&&document.body.classList.add("touch"),n.hud||document.body.classList.add("nohud");const t=Ie("view"),e=new e1(n.time?{time:n.time}:{});n.quality?e.value.quality=n.quality:mt&&!localStorage.getItem("villacana-pilot-settings-v2")&&(e.value.quality=e1.defaultQuality(!0)),(n.cam||!n.hud)&&(e.value.flashlight=!1);let o;try{o=new Jn(t,()=>e.value)}catch(A){Ao("WebGL 2 is required. "+A.message);return}if(!o.caps.webgl2||!o.caps.halfFloat){Ao("This browser lacks WebGL 2 with half-float render targets.");return}o.debug=n.debug;const r=o.renderer,s=new Co,a=new wn(62,16/9,.05,400);s.add(a),wt(.05,"Lighting the sky");const f=new ra(r);s.add(f.dome);const c=new xn(16777215,1);c.castShadow=!0,s.add(c,c.target),o.sun=c;const i=new bn(16773596,0,22,.42,.55,1.6);i.position.set(.12,-.18,0),i.target.position.set(0,-.3,-4),a.add(i,i.target);let l=Vt.shafts??1;o.viewEV=Vt.ev??0;let u=Zo(e.value.time);const h=()=>{u=Zo(e.value.time),c.color.copy(u.colour),c.intensity=ve.uSunIntensity.value,o.sunColor.copy(u.colour).multiplyScalar(ve.uSunIntensity.value/7),o.shaftGain=(e.value.time==="golden"?3.45:1)*l,o.flare=e.value.time==="midday"?.5:1,ca(c,u.dir,tt[e.value.quality].shadowSize),r.shadowMap.needsUpdate=!0,f.refreshEnvironment(s);const A=Math.max(.1,Math.sin(u.sun.elevation*Math.PI/180)),T=ve.uSunIntensity.value*Math.pow(A,.6)*.42*(1+.9*ve.uSkyWarm.value);ve.uGroundBounce.value.setRGB(u.colour.r*.4*T,u.colour.g*.26*T,u.colour.b*.17*T)},v=tt[e.value.quality];o.setQuality(v);const d=()=>Math.min(window.devicePixelRatio||1,2),S=()=>n.w&&n.h?[n.w,n.h]:[window.innerWidth,window.innerHeight],x=()=>{const[A,T]=S();o.fit(A,T,n.w?1:d()),a.aspect=A/T,a.fov=A<T?78:62,a.updateProjectionMatrix()};x(),h(),wt(.15,"Building Calle Elena"),await Ps();const p=await Ms(s,(A,T)=>wt(.15+.7*A,T),v);o.setAirBoxes(p.airs),r.shadowMap.needsUpdate=!0;const y=new ks({walkable:p.walkable,groundY:p.groundY}),b=new zs(p.emitters);b.setEnabled(e.value.sound);const k=Rn(n.cam),M=(A,T=!0)=>{y.teleport(A.x,A.z,A.yaw,A.pitch,A.y);const N=A.time??"golden";T&&(o.viewEV=A.ev??0);const V=A.sunEl??NaN,X=A.sunAz??NaN,ne=T?A.warm??0:ve.uSkyWarm.value,fe=!(Object.is(Y0.el,V)&&Object.is(Y0.az,X))||ne!==ve.uSkyWarm.value;if(ve.uSkyWarm.value=ne,T&&(l=A.shafts??1,o.shaftGain=(e.value.time==="golden"?3.45:1)*l,Y0.el=V,Y0.az=X),T&&(!n.time&&e.value.time!==N||fe)){n.time||(e.value.time=N),h();const Te=document.getElementById("s-time");Te&&(Te.value=N)}if(o.glareWorld=null,o.glareAmt=0,T&&A.glare){y.apply(a,0,0),a.updateMatrixWorld();const ke=new Q(A.glare[0]*2-1,A.glare[1]*2-1,.5).unproject(a).sub(a.position).normalize();o.glareWorld=a.position.clone().addScaledVector(ke,11),o.glareAmt=A.glare[2]}const Pe=Ie("compare");Pe.src="photos-ref/"+A.photo+".jpg"};M(k??Vt,!!k),y.apply(a,0,0),wt(.92,"Compiling shaders"),await r.compileAsync(s,a),wt(1,"Ready"),Ie("loader").hidden=!0;let m=n.autostart||!n.hud?"play":"title",q=!!k&&(!n.hud||n.autostart)&&!n.hud;const O=new Set,L={move:new p0,run:!1,crouch:!1,lookDX:0,lookDY:0};let J=!1,K=!1;const ee={id:-1,x:0,y:0,cx:0,cy:0},ue={id:-1,x:0,y:0};let P=!1,I=0,ae=0;const ce=.0022,re=Ie("hud"),de=Ie("panel"),ge=Ie("title"),Ae=A=>{const T=Ie("toast");T.textContent=A,T.classList.add("show"),clearTimeout(Ae.h),Ae.h=window.setTimeout(()=>T.classList.remove("show"),1800)},Ee=A=>{m=A,ge.hidden=A!=="title",re.hidden=A==="title"||!n.hud,de.hidden=A!=="pause",A!=="play"&&document.pointerLockElement&&document.exitPointerLock()};Ee(m);const Ge=()=>{m==="play"&&e.value.sound&&b.start()};window.addEventListener("click",Ge),window.addEventListener("pointerdown",Ge),window.addEventListener("touchend",Ge,{passive:!0});const be=()=>{if(!(mt||!n.hud))try{const A=t.requestPointerLock();A&&typeof A.catch=="function"&&A.catch(()=>{})}catch{}};Ie("explore").addEventListener("click",()=>{q=!1,Ee("play"),be()});const qe=()=>Ee("pause");Ie("title-gear").addEventListener("click",qe),Ie("btn-pause").addEventListener("click",qe),Ie("panel-close").addEventListener("click",()=>Ee(ge.hidden||m!=="title"?"play":"title")),Ie("btn-resume").addEventListener("click",()=>{Ee("play"),be()}),Ie("btn-restart").addEventListener("click",()=>{M(Vt),Ee("play"),be(),Ae("Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&m==="play"&&!mt&&Ee("pause")}),t.addEventListener("click",()=>{m==="play"&&!document.pointerLockElement&&be()}),window.addEventListener("keydown",A=>{var T,N;A.repeat||Ge(),O.add(A.code),A.code==="Escape"&&(m==="pause"?(Ee("play"),be()):m==="play"&&Ee("pause")),m==="play"&&(A.code==="KeyF"&&!A.shiftKey&&(e.set("flashlight",!e.value.flashlight),Ae(e.value.flashlight?"Torch on":"Torch off")),A.code==="KeyF"&&A.shiftKey&&((N=(T=document.documentElement).requestFullscreen)==null||N.call(T)),A.code==="KeyG"&&(e.set("bounce",!e.value.bounce),Ae(e.value.bounce?"Bounced light on":"Bounced light off")),A.code==="KeyC"&&(J=!J),A.code==="KeyP"&&_())}),window.addEventListener("keyup",A=>O.delete(A.code)),window.addEventListener("blur",()=>O.clear()),document.addEventListener("mousemove",A=>{m==="play"&&(document.pointerLockElement===t?(L.lookDX+=A.movementX*ce,L.lookDY+=A.movementY*ce):P&&(L.lookDX+=(A.clientX-I)*ce*1.4,L.lookDY+=(A.clientY-ae)*ce*1.4,I=A.clientX,ae=A.clientY))}),t.addEventListener("mousedown",A=>{P=!0,I=A.clientX,ae=A.clientY}),window.addEventListener("mouseup",()=>P=!1);const te=Ie("stick"),we=te.querySelector("i");te.addEventListener("touchstart",A=>{const T=A.changedTouches[0],N=te.getBoundingClientRect();ee.id=T.identifier,ee.cx=N.left+N.width/2,ee.cy=N.top+N.height/2,ee.x=(T.clientX-ee.cx)/(N.width/2),ee.y=(T.clientY-ee.cy)/(N.height/2),A.preventDefault()},{passive:!1});const he=A=>{for(const T of Array.from(A.changedTouches))if(T.identifier===ee.id){const N=te.getBoundingClientRect();let V=(T.clientX-ee.cx)/(N.width/2),X=(T.clientY-ee.cy)/(N.height/2);const ne=Math.hypot(V,X);ne>1&&(V/=ne,X/=ne),ee.x=V,ee.y=X,we.style.transform="translate("+V*34+"px,"+X*34+"px)"}else T.identifier===ue.id&&(L.lookDX+=(T.clientX-ue.x)*.0048,L.lookDY+=(T.clientY-ue.y)*.0048,ue.x=T.clientX,ue.y=T.clientY);A.preventDefault()},z=A=>{for(const T of Array.from(A.changedTouches))T.identifier===ee.id&&(ee.id=-1,ee.x=ee.y=0,we.style.transform=""),T.identifier===ue.id&&(ue.id=-1)};t.addEventListener("touchstart",A=>{if(m!=="play")return;const T=A.changedTouches[0];ue.id<0&&(ue.id=T.identifier,ue.x=T.clientX,ue.y=T.clientY),A.preventDefault()},{passive:!1}),window.addEventListener("touchmove",he,{passive:!1}),window.addEventListener("touchend",z),window.addEventListener("touchcancel",z),Ie("btn-crouch").addEventListener("click",()=>J=!J),Ie("btn-run").addEventListener("click",()=>{K=!K,Ie("btn-run").classList.toggle("on",K)}),Ie("btn-torch").addEventListener("click",()=>e.set("flashlight",!e.value.flashlight));const G=[["exposure",A=>(A>=0?"+":"")+A.toFixed(1)+" EV"],["bodycam",A=>Math.round(A*100)+"%"],["motion",A=>Math.round(A*100)+"%"],["sharpness",A=>Math.round(A*100)+"%"]];for(const[A,T]of G){const N=Ie("s-"+A),V=Ie("o-"+A);N.value=String(e.value[A]),V.textContent=T(Number(N.value)),N.addEventListener("input",()=>{e.set(A,Number(N.value)),V.textContent=T(Number(N.value))})}const oe=Ie("s-quality"),Z=()=>oe.querySelectorAll("button").forEach(A=>A.classList.toggle("on",A.dataset.q===e.value.quality));Z(),oe.querySelectorAll("button").forEach(A=>A.addEventListener("click",()=>{const T=A.dataset.q;e.set("quality",T),o.setQuality(tt[T]),x(),h(),Z(),Ae(tt[T].label)}));const w=Ie("s-time");w.value=e.value.time,w.addEventListener("change",()=>{e.set("time",w.value),h()});const g=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[A,T]of g){const N=Ie(A);N.checked=!!e.value[T],N.addEventListener("change",()=>e.set(T,N.checked))}e.on((A,T)=>{for(const[N,V]of g)V===T&&(Ie(N).checked=!!A[V]);T==="sound"&&(b.setEnabled(A.sound),A.sound&&b.start())});const C=Ie("photo-views");for(const A of Eo){const T=document.createElement("button");T.innerHTML="<b>"+A.id+"</b>"+A.label,T.title=A.note+" ("+A.photo+")",T.addEventListener("click",()=>{M(A),Ee("play"),be()}),C.appendChild(T)}const E=Ie("t-compare");E.addEventListener("change",()=>Ie("compare").hidden=!E.checked);const _=()=>{o.render(s,a,{time:performance.now()/1e3,dt:1/60});const A=t.toDataURL("image/jpeg",.92),T=document.createElement("a"),N=new Date,V=X=>String(X).padStart(2,"0");T.download="villacana-"+N.getFullYear()+"-"+V(N.getMonth()+1)+"-"+V(N.getDate())+"T"+V(N.getHours())+"-"+V(N.getMinutes())+"-"+V(N.getSeconds())+".jpg",T.href=A,T.click(),Ae("Still saved")};Ie("btn-save").addEventListener("click",_),window.addEventListener("resize",x);let F=performance.now(),j=0,U=0,W=0,Y=0,le="",B=0;const $={camera:a,pipeline:o,scene:s,store:e,world:p,player:y,frames:0,fps:0,openPanel:qe,goHero:M};window.__pilot=$;const ie=A=>{const T=Math.min(.1,(A-F)/1e3);F=A;const N=A/1e3;ve.uTime.value=N;const V=e.value;if(ve.uBounce.value+=((V.bounce?1:0)-ve.uBounce.value)*Math.min(1,T*6),i.intensity=V.flashlight?14:0,m==="play"&&!q){const X=ne=>O.has(ne)?1:0;L.move.set(X("KeyD")-X("KeyA")+ee.x,X("KeyW")+X("ArrowUp")-X("KeyS")-X("ArrowDown")-ee.y),L.lookDX+=(X("ArrowRight")-X("ArrowLeft"))*T*1.8,L.run=O.has("ShiftLeft")||O.has("ShiftRight")||K||Math.hypot(ee.x,ee.y)>.95,L.crouch=J,y.update(T,L,V.motion)}else m==="title"&&(L.lookDX=Math.sin(N*.15)*6e-4,L.lookDY=0,L.move.set(0,0),y.update(T,L,V.motion));if(L.lookDX=0,L.lookDY=0,y.apply(a,q?0:V.motion,N),f.follow(a),b.update(a.position.x,a.position.y,a.position.z,y.yaw,p.coverAt(y.x,y.z),N),m==="play"&&n.hud){const X=Ts(y.x,y.z);X!==le&&(le=X,B=N,Ie("place").textContent=X),Ie("place").style.opacity=N-B<3.5?"1":"0"}p.motes.group.visible=V.shafts,p.motes.bind(c,o.height/(2*Math.tan(a.fov*Math.PI/360))),o.render(s,a,{time:N,dt:T}),j++,Y++,W+=T,W>1&&(U=Y/W,Y=0,W=0),$.frames=j,$.fps=Math.round(U),requestAnimationFrame(ie)};y.onStep=A=>b.step(p.surfaceAt(y.x,y.z),A,L.crouch),requestAnimationFrame(ie)}As().catch(n=>Ao(String(n&&n.message?n.message:n)));
