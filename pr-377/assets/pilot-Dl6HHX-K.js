var m1=Object.defineProperty;var g1=(o,t,e)=>t in o?m1(o,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[t]=e;var F=(o,t,e)=>g1(o,typeof t!="symbol"?t+"":t,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{V as mt,C as ae,a as xe,D as w1,R as io,H as q0,B as Pt,F as Ve,O as x1,S as co,M as Fe,b as lo,W as Qo,L as f0,c as rt,d as yt,U as B0,e as b1,f as y1,N as S1,g as M1,P as k1,h as z1,i as P1,I as $o,j as T1,k as A1,l as D1,m as C1,n as bo,o as Jo,p as R1,q as E1,r as G0,s as q1,t as e1,u as t1,v as r0,E as i0,G as Jt,w as Y0,x as c0,y as G1,z as gt,Q as o1,A as _1,J as s1,T as g0,K as L1,X as F1,Y as a1,Z as I1,_ as yo,$ as N1,a0 as U1,a1 as W1,a2 as j1,a3 as V1,a4 as O1,a5 as H1}from"./three.module-x8x3qXxn.js";import{g as So,n as At,b as d0,w as nt,a as Nt,c as Pe,d as Wt,f as X0,m as a0,e as K0,h as Tt,i as ht,j as Mo}from"./middle_pool-CzDK5p4a.js";import{c as qt,d as Rt,l as ko,a as w0}from"./junction_lawns-BcPXuVK7.js";const pt={x0:-186,x1:-117,z0:10,z1:110},x0={x0:-250,x1:-100,z0:-20,z1:140},B1=36.4552,Y1=-5.05,uo=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"}];function X1(o){if(!o)return null;const t=o.toUpperCase();return uo.find(e=>e.id===t)??null}const jt={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},b0={grain:.019,halo:.032,fringe:0,distort:.103},zo={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function K1(){const o=new URLSearchParams(location.search),t=o.get("q"),e=o.get("t"),a=r=>{const n=o.get(r);return n?Number(n):null};return{cam:o.get("cam"),hud:o.get("hud")!=="0",quality:t&&t in jt?t:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:o.get("autostart")==="1"||o.has("cam"),w:a("w"),h:a("h"),debug:o.get("debug")}}const t0=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function y0(){const o=new w1(new Uint16Array(4),1,1,1);return o.format=io,o.type=q0,o.needsUpdate=!0,o}const ne={uTime:{value:0},uSunDir:{value:new xe(0,1,0)},uSunColor:{value:new ae(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new ae(.8,.6,.4)},uSkyZenith:{value:new ae(.1,.2,.4)},uSkyMid:{value:new ae(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new ae(1,.5,.2)},uSkyGround:{value:new ae(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:y0()},uProbeB:{value:y0()},uProbeC:{value:y0()},uProbeD:{value:y0()},uProbeOrigin:{value:new xe(0,0,0)},uProbeSize:{value:new xe(1,1,1)},uProbeOn:{value:0},uPcss:{value:new mt(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new mt(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new mt(0,0,-100,1))},uGroundBounce:{value:new ae(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new mt(0,0,0,0))},uSkyWarm:{value:0}},ho=new Pt;ho.setAttribute("position",new Ve([-1,-1,0,3,-1,0,-1,3,0],3));ho.setAttribute("uv",new Ve([0,0,2,0,0,2],2));const Z1="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",v0=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,Q1=new x1(-1,1,1,-1,0,1),n1=new co,fo=new Fe(ho,void 0);fo.frustumCulled=!1;n1.add(fo);function St(o,t,e={}){return new lo({vertexShader:Z1,fragmentShader:o,uniforms:t,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Mt(o,t,e){fo.material=t,o.setRenderTarget(e),o.render(n1,Q1)}function zt(o,t,e={}){return new Qo(Math.max(1,Math.floor(o)),Math.max(1,Math.floor(t)),{type:q0,format:io,minFilter:f0,magFilter:f0,depthBuffer:!1,generateMipmaps:!1,...e})}const $1=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${v0}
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
}`,J1=`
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
}`;class es{constructor(t,e){F(this,"rt");F(this,"tmp");F(this,"gtao");F(this,"blur");F(this,"frame",0);this.rt=zt(t,e,{type:B0}),this.tmp=zt(t,e,{type:B0}),this.gtao=St($1,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new yt},uProj:{value:new yt},uRes:{value:new rt(t,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=St(J1,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new rt(1/t,1/e)},uProjInv:{value:new yt}})}resize(t,e){this.rt.setSize(t,e),this.tmp.setSize(t,e),this.gtao.uniforms.uRes.value.set(t,e),this.blur.uniforms.uTexel.value.set(1/t,1/e)}render(t,e,a,r){const n=this.gtao.uniforms;n.tDepth.value=a,n.tG.value=r,n.uProjInv.value.copy(e.projectionMatrixInverse),n.uProj.value.copy(e.projectionMatrix),n.uFrame.value=this.frame++%16,Mt(t,this.gtao,this.tmp);const s=this.blur.uniforms;s.tAO.value=this.tmp.texture,s.tDepth.value=a,s.uProjInv.value.copy(e.projectionMatrixInverse),Mt(t,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const ts=`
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
}`,os=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class ss{constructor(t,e){F(this,"down",[]);F(this,"up",[]);F(this,"downMat");F(this,"upMat");F(this,"levels",5);this.downMat=St(ts,{tSrc:{value:null},uTexel:{value:new rt},uClamp:{value:40}}),this.upMat=St(os,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new rt},uMix:{value:.9}}),this.build(t,e)}build(t,e){for(const a of[...this.down,...this.up])a.dispose();this.down=[],this.up=[];for(let a=0;a<this.levels;a++){const r=Math.pow(2,a+1);this.down.push(zt(t/r,e/r)),this.up.push(zt(t/r,e/r))}}resize(t,e){this.build(t,e)}get output(){return this.up[0].texture}render(t,e,a,r){let n=e,s=a,i=r;for(let h=0;h<this.levels;h++)this.downMat.uniforms.tSrc.value=n,this.downMat.uniforms.uTexel.value.set(1/s,1/i),Mt(t,this.downMat,this.down[h]),n=this.down[h].texture,s=this.down[h].width,i=this.down[h].height;let l=this.down[this.levels-1].texture,c=this.down[this.levels-1].width,f=this.down[this.levels-1].height;for(let h=this.levels-1;h>=0;h--)this.upMat.uniforms.tLow.value=l,this.upMat.uniforms.tHigh.value=this.down[h].texture,this.upMat.uniforms.uTexel.value.set(1/c,1/f),this.upMat.uniforms.uMix.value=h===this.levels-1?0:.85,Mt(t,this.upMat,this.up[h]),l=this.up[h].texture,c=this.up[h].width,f=this.up[h].height}dispose(){for(const t of[...this.down,...this.up])t.dispose()}}const as=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${v0}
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
}`,ns=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${v0}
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
}`,rs=`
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
}`;class is{constructor(t,e){F(this,"merged");F(this,"ldr");F(this,"fxaa");F(this,"merge");F(this,"comp");this.merged=zt(t,e,{generateMipmaps:!0,minFilter:b1}),this.ldr=zt(t,e,{type:B0}),this.fxaa=St(rs,{tSrc:{value:null},uRes:{value:new rt(t,e)}}),this.merge=St(as,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new rt(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new mt(0,0,0,0)},uGRes:{value:new rt(t,e)}}),this.comp=St(ns,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new rt(t,e)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:b0.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:b0.halo},uFringe:{value:b0.fringe},uDistort:{value:b0.distort},uAutoExp:{value:1},uSunUV:{value:new xe},uSunCol:{value:new ae},uFlare:{value:1},uGlare:{value:new xe},uWarm:ne.uSkyWarm})}resize(t,e){this.merged.setSize(t,e),this.ldr.setSize(t,e),this.comp.uniforms.uRes.value.set(t,e),this.fxaa.uniforms.uRes.value.set(t,e),this.merge.uniforms.uGRes.value.set(t,e)}setHaze(t,e,a,r){this.merge.uniforms.uHazeCol.value.set(t,e,a,r)}mergeInputs(t,e,a,r,n,s,i,l,c){const f=this.merge.uniforms;f.tDepth.value=i??null,l&&(f.uNear.value=l.near,f.uFar.value=l.far),c&&f.uShaftRes.value.copy(c),f.tColor.value=e,f.tG.value=a,f.tAO.value=r,f.tShaft.value=n,f.tSSR.value=s,f.uAO.value=r?1:0,f.uShaft.value=n?1:0,f.uSSR.value=s?1:0,Mt(t,this.merge,this.merged)}finish(t,e,a,r,n){const s=this.comp.uniforms;s.uSunUV.value.copy(n.sunUV),s.uSunCol.value.copy(n.sunCol),s.uFlare.value=n.flare,n.glare?s.uGlare.value.copy(n.glare):s.uGlare.value.set(0,0,0),s.tHdr.value=e,s.tBloom.value=a,s.tExp.value=r,s.tG.value=n.gbuf,s.uEV.value=n.ev,s.uBodycam.value=n.bodycam,s.uSharp.value=n.sharp,s.uGrain.value=n.grain,s.uTime.value=n.time,s.uTone.value=n.tone,s.uAutoExp.value=n.auto?1:0,Mt(t,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Mt(t,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const cs=`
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
}`;class ls{constructor(){F(this,"a",zt(1,1));F(this,"b",zt(1,1));F(this,"mat");F(this,"first",1);this.mat=St(cs,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new rt(1,1)}})}get texture(){return this.a.texture}render(t,e,a,r,n,s){const i=this.mat.uniforms;i.tColor.value=e,i.tG.value=s,i.tPrev.value=this.a.texture,i.uDt.value=Math.min(n,.1),i.uFirst.value=this.first,i.uSize.value.set(a,r),this.first=0,Mt(t,this.mat,this.b);const l=this.a;this.a=this.b,this.b=l}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const us=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[4]; uniform vec4 uAirB[4]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${v0}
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
}`;class hs{constructor(t,e,a,r){F(this,"rt");F(this,"mat");F(this,"frame",0);F(this,"invVP",new yt);this.rt=zt(t,e);const n=[0,1,2,3].map(()=>new mt),s=[0,1,2,3].map(()=>new mt);r.slice(0,4).forEach((i,l)=>{n[l].set(i.cx,i.cz,i.halfLen,i.halfWidth),s[l].set(i.ax,i.az,i.density,i.height)}),this.mat=St(us,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new yt},uCam:{value:new xe},uSunDir:{value:new xe},uSunColor:{value:new ae},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:n},uAirB:{value:s}},{STEPS:String(a)})}setSteps(t){this.mat.defines.STEPS=String(t),this.mat.needsUpdate=!0}resize(t,e){this.rt.setSize(t,e)}render(t,e,a,r,n,s){const i=r.shadow.map;if(!i)return!1;const l=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),l.tDepth.value=a,l.tShadow.value=i.texture,l.uShadowMat.value.copy(r.shadow.matrix),l.uCam.value.copy(e.position),l.uSunDir.value.copy(r.position).sub(r.target.position).normalize(),l.uSunColor.value.copy(n),l.uFrame.value=this.frame++%32,l.uTime.value=performance.now()/1e3,l.uNear.value=e.near,l.uFar.value=e.far,l.uGain.value=s,l.uBias.value=Math.abs(r.shadow.bias)*1.5+2e-4,Mt(t,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const fs=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${v0}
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
}`;class ds{constructor(t,e,a){F(this,"rt");F(this,"mat");F(this,"frame",0);this.rt=zt(t,e),this.mat=St(fs,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new yt},uProjInv:{value:new yt},uFrame:{value:0}},{SSR_STEPS:String(a)})}resize(t,e){this.rt.setSize(t,e)}render(t,e,a,r,n){const s=this.mat.uniforms;s.tColor.value=a,s.tDepth.value=r,s.tG.value=n,s.uProj.value.copy(e.projectionMatrix),s.uProjInv.value.copy(e.projectionMatrixInverse),s.uFrame.value=this.frame++%16,Mt(t,this.mat,this.rt)}dispose(){this.rt.dispose()}}const ps=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class vs{constructor(t,e){F(this,"renderer");F(this,"sceneRT");F(this,"width",2);F(this,"height",2);F(this,"preset",jt.balanced);F(this,"caps");F(this,"ao",null);F(this,"shafts",null);F(this,"ssr",null);F(this,"bloom");F(this,"exposure",new ls);F(this,"comp");F(this,"debugMat",St(ps,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));F(this,"airs",[]);F(this,"sun",null);F(this,"sunColor",new ae(1,1,1));F(this,"shaftGain",1);F(this,"flare",1);F(this,"glareWorld",null);F(this,"glareAmt",0);F(this,"glareV",new xe);F(this,"hazeDensity",.03);F(this,"hazeScale",1.1);F(this,"preRender",[]);F(this,"debug",null);F(this,"fixedExposure",null);F(this,"viewEV",0);F(this,"sunUV",new xe);F(this,"sunTmp",new xe);F(this,"camera",null);F(this,"shaftResV",new rt(1,1));this.settings=e;const a=new y1({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=a,a.toneMapping=S1,a.outputColorSpace=M1,a.shadowMap.enabled=!0,a.shadowMap.type=k1,a.shadowMap.autoUpdate=!1,a.autoClear=!0,a.setClearColor(0,1);const r=a.getContext(),n=typeof WebGL2RenderingContext<"u"&&r instanceof WebGL2RenderingContext;this.caps={webgl2:n,halfFloat:!!r.getExtension("EXT_color_buffer_half_float")||!!r.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:n?r.getParameter(r.MAX_SAMPLES):0}}setMergeHaze(){const t=ne.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,t>0?this.hazeDensity*t:0)}setQuality(t){this.preset=t,this.build()}fit(t,e,a,r=1){let n=t*a,s=e*a;const i=this.preset.maxPixels,l=Math.min(1,Math.sqrt(i/(n*s)))*r;n=Math.max(2,Math.round(n*l)),s=Math.max(2,Math.round(s*l)),!(n===this.width&&s===this.height&&this.sceneRT)&&(this.width=n,this.height=s,this.renderer.setPixelRatio(1),this.renderer.setSize(n,s,!1),this.build())}build(){var c,f,h,v;const t=this.width,e=this.height,a=this.preset,r=Math.min(a.msaa,this.caps.maxSamples);this.caps.msaa=r,(c=this.sceneRT)==null||c.dispose();const n=new z1(t,e);n.type=P1,this.sceneRT=new Qo(t,e,{type:q0,format:io,count:2,samples:r,minFilter:f0,magFilter:f0,depthBuffer:!0,depthTexture:n,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const s=d=>[Math.max(2,Math.round(t*d)),Math.max(2,Math.round(e*d))];if((f=this.ao)==null||f.dispose(),this.ao=null,a.gtao!=="off"){const[d,S]=s(a.gtao==="half"?.5:1);this.ao=new es(d,S)}(h=this.shafts)==null||h.dispose();const[i,l]=s(a.rayScale);if(this.shafts=new hs(i,l,a.steps,this.airs),(v=this.ssr)==null||v.dispose(),this.ssr=null,a.ssr!=="off"){const[d,S]=s(a.ssr==="half"?.5:1);this.ssr=new ds(d,S,a.ssr==="full"?40:28)}this.bloom?this.bloom.resize(t,e):this.bloom=new ss(t,e),this.comp?this.comp.resize(t,e):this.comp=new is(t,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(t){this.airs=t,this.sceneRT&&this.build()}render(t,e,a){const r=this.renderer,n=this.settings();for(const v of this.preRender)v(r,t,e);this.camera=e,ne.uExpTex.value=this.exposure.texture,r.setRenderTarget(this.sceneRT),r.setClearColor(0,1),r.clear(!0,!0,!0),r.render(t,e);const s=this.sceneRT.depthTexture,i=this.sceneRT.textures[0],l=this.sceneRT.textures[1];let c=null;this.ao&&n.ao&&(this.ao.render(r,e,s,l),c=this.ao.rt.texture);let f=null;this.shafts&&n.shafts&&this.sun&&this.shafts.render(r,e,s,this.sun,this.sunColor,this.shaftGain)&&(f=this.shafts.rt.texture);let h=null;this.ssr&&n.reflections&&(this.ssr.render(r,e,i,s,l),h=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(r,i,l,c,f,h,s,e,this.shaftRes()),this.finishFrom(this.comp.merged.texture,a,n),r.setRenderTarget(null)}finishFrom(t,e,a){const r=this.renderer;if(this.bloom.render(r,t,this.width,this.height),this.exposure.render(r,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const n=this.debugMat.uniforms;let s=t;n.uMode.value=0,this.debug==="ao"&&this.ao?(s=this.ao.rt.texture,n.uMode.value=0):this.debug==="shafts"&&this.shafts?(s=this.shafts.rt.texture,n.uMode.value=2,n.uScale.value=1):this.debug==="g"?(s=this.sceneRT.textures[1],n.uMode.value=2,n.uScale.value=1):this.debug==="depth"?(s=this.sceneRT.depthTexture,n.uMode.value=1):this.debug==="ssr"&&this.ssr?(s=this.ssr.rt.texture,n.uMode.value=2):this.debug==="bloom"?(s=this.bloom.output,n.uMode.value=2,n.uScale.value=1):this.debug==="hdr"&&(s=this.sceneRT.textures[0],n.uMode.value=2,n.uScale.value=.3),n.tSrc.value=s,Mt(r,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const n=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),s=n.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new xe(0,0,-1).applyQuaternion(this.camera.quaternion).dot(n)>0&&Math.abs(s.x)<.98&&Math.abs(s.y)<.98&&this.sunUV.set(s.x*.5+.5,s.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const n=this.glareWorld.clone().project(this.camera),s=this.glareWorld.clone().sub(this.camera.position),i=new xe(0,0,-1).applyQuaternion(this.camera.quaternion);s.dot(i)>0&&Math.abs(n.x)<.95&&Math.abs(n.y)<.95&&this.glareV.set(n.x*.5+.5,n.y*.5+.5,this.glareAmt)}this.comp.finish(r,t,this.bloom.output,this.exposure.texture,{glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:a.exposure+this.viewEV,bodycam:a.bodycam,sharp:a.sharpness,grain:a.grain?.019:0,time:e.time,tone:a.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(t,e){const a=this.renderer,r=this.settings();for(const h of this.preRender)h(a,t,e);a.setRenderTarget(this.sceneRT),a.setClearColor(0,1),a.clear(!0,!0,!0),a.render(t,e);const n=this.sceneRT.depthTexture,s=this.sceneRT.textures[0],i=this.sceneRT.textures[1];let l=null;this.ao&&r.ao&&(this.ao.render(a,e,n,i),l=this.ao.rt.texture);let c=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(a,e,n,this.sun,this.sunColor,this.shaftGain)&&(c=this.shafts.rt.texture);let f=null;return this.ssr&&r.reflections&&(this.ssr.render(a,e,s,n,i),f=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(a,s,i,l,c,f,n,e,this.shaftRes()),this.comp.merged.texture}}const kt=Math.PI/180;function ms(o,t,e){const r=o.getTime()/864e5+24405875e-1-2451545,n=(280.46+.9856474*r)%360,s=(357.528+.9856003*r)%360*kt,i=(n+1.915*Math.sin(s)+.02*Math.sin(2*s))*kt,l=(23.439-4e-7*r)*kt,c=Math.asin(Math.sin(l)*Math.sin(i)),f=Math.atan2(Math.cos(l)*Math.sin(i),Math.cos(i)),v=((280.46061837+360.98564736629*r)%360+e)*kt-f,d=t*kt,S=Math.sin(d)*Math.sin(c)+Math.cos(d)*Math.cos(c)*Math.cos(v),W=Math.asin(S),_=Math.atan2(Math.sin(v),Math.cos(v)*Math.sin(d)-Math.tan(c)*Math.cos(d))+Math.PI;return{elevation:W/kt,azimuth:(_/kt%360+360)%360}}function gs(o){const t=o.elevation*kt,e=o.azimuth*kt;return[Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t)]}function ws(o){const t=Math.max(o,1.5),e=1/(Math.sin(t*kt)+.15*Math.pow(t+3.885,-1.253)),r=[.115,.17,.27].map(s=>Math.exp(-s*e)),n=Math.max(...r);return[r[0]/n,r[1]/n,r[2]/n]}const xs={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},Kt={el:NaN,az:NaN},Gt={el:NaN,az:NaN};function Po(o){const t=xs[o],e=ms(new Date(t.when),B1,Y1);t.el!==void 0&&t.az!==void 0&&(e.elevation=t.el,e.azimuth=t.az),o==="golden"&&Number.isFinite(Gt.el)&&Number.isFinite(Gt.az)&&(e.elevation=Gt.el,e.azimuth=Gt.az),Number.isFinite(Kt.el)&&(e.elevation=Kt.el),Number.isFinite(Kt.az)&&(e.azimuth=Kt.az);const a=gs(e),r=new xe(a[0],a[1],a[2]).normalize(),n=ws(o==="golden"?Math.min(e.elevation,ne.uSkyWarm.value>0?5.5:8.5):e.elevation),s=new ae(n[0],n[1],n[2]);return ne.uSunDir.value.copy(r),ne.uSunColor.value.copy(s),ne.uSunIntensity.value=t.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),ne.uSkyHorizon.value.setRGB(...t.horizon),ne.uSkyMid.value.setRGB(...t.mid),ne.uSkyZenith.value.setRGB(...t.zenith),ne.uSkyGlow.value.setRGB(...t.glow),ne.uSkyGround.value.setRGB(...t.ground),{preset:o,sun:e,dir:r,colour:s}}const bs=`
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
}`,ys=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,To=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${bs}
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
}`;function Ao(o,t){const e={};o?e.MRT="1":e.ENVCOOL="1",t&&(e.DISC="1",e.MOUNTAINS="1");const a=o?To:To.replace("layout(location = 1) out highp vec4 gNormal;","");return new lo({vertexShader:ys,fragmentShader:a,defines:e,uniforms:{uSunDir:ne.uSunDir,uSunColor:ne.uSunColor,uSkyHorizon:ne.uSkyHorizon,uSkyMid:ne.uSkyMid,uSkyGain:o?ne.uSkyGain:{value:1},uExpTex:ne.uExpTex,uSkyZenith:ne.uSkyZenith,uSkyGlow:ne.uSkyGlow,uSkyGround:ne.uSkyGround,uSkyWarm:ne.uSkyWarm,uDisc:{value:60}},side:C1,depthWrite:!1,depthTest:!1,toneMapped:!1})}class Ss{constructor(t){F(this,"dome");F(this,"cubeRT");F(this,"cubeCam");F(this,"capScene",new co);F(this,"pmrem");F(this,"envRT",null);this.renderer=t;const e=new $o(1,3);this.dome=new Fe(e,Ao(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const a=new Fe(e,Ao(!1,!1));a.frustumCulled=!1,this.capScene.add(a),this.cubeRT=new T1(128,{type:q0,generateMipmaps:!1}),this.cubeCam=new A1(.1,10,this.cubeRT),this.pmrem=new D1(t)}refreshEnvironment(t){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,t.environment=e.texture}follow(t){this.dome.position.copy(t.position),this.dome.scale.setScalar(100)}}function Ms(){const o=bo.shadowmap_pars_fragment;if(o.includes("PILOT_PCSS"))return;const t=`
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
float getShadowOrig(`;bo.shadowmap_pars_fragment=o.replace("float getShadow(",t)}function ks(o,t,e){const a=new xe((pt.x0+pt.x1)/2,2,(pt.z0+pt.z1)/2);o.target.position.copy(a),o.target.updateMatrixWorld();const r=a.clone().addScaledVector(t,200);o.position.copy(r),o.updateMatrixWorld();const n=o.shadow.camera;n.position.copy(r),n.lookAt(a),n.updateMatrixWorld(!0);const s=n.matrixWorldInverse.copy(n.matrixWorld).invert(),i=[pt.x0-3,pt.x1+3],l=[pt.z0-3,pt.z1+3];let c=1/0,f=-1/0,h=1/0,v=-1/0;const d=new xe;for(const pe of i)for(const ve of l)for(const ie of[-.5,8])d.set(pe,ie,ve).applyMatrix4(s),c=Math.min(c,d.x),f=Math.max(f,d.x),h=Math.min(h,d.y),v=Math.max(v,d.y);let S=1/0,W=-1/0;for(const pe of[x0.x0,x0.x1])for(const ve of[x0.z0,x0.z1])for(const ie of[-1,14])d.set(pe,ie,ve).applyMatrix4(s),S=Math.min(S,-d.z),W=Math.max(W,-d.z);n.left=c,n.right=f,n.bottom=h,n.top=v,n.near=Math.max(.5,S-5),n.far=W+5,n.updateProjectionMatrix();const _=f-c,C=v-h,V=e/Math.max(_,C),B=Math.min(e,Math.max(256,Math.ceil(_*V/64)*64)),te=Math.min(e,Math.max(256,Math.ceil(C*V/64)*64));o.shadow.mapSize.set(B,te),o.shadow.map&&(o.shadow.map.dispose(),o.shadow.map=null);const A=n.far-n.near,ce=Math.max(_,C)/e;return o.shadow.bias=-.05/A,o.shadow.normalBias=ce*2.6,o.shadow.radius=1,ne.uPcss.value.set(A,ce,2*Math.tan(.265*Math.PI/180),14),{range:A,texelM:ce}}const Do="villacana-pilot-settings-v2";class Co{constructor(t={}){F(this,"value");F(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(Do)??"{}")}catch{}this.value={...zo,...e,...t},this.value.quality in jt||(this.value.quality=zo.quality)}set(t,e){if(this.value[t]!==e){this.value[t]=e;try{localStorage.setItem(Do,JSON.stringify(this.value))}catch{}for(const a of this.listeners)a(this.value,t)}}on(t){this.listeners.push(t)}static defaultQuality(t){return t?"performance":"balanced"}}const Ro=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],zs=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]];function N0(o){let t=0;for(let e=0;e<o.length;e++){const a=o[e],r=o[(e+1)%o.length];t+=a[0]*r[1]-r[0]*a[1]}return t/2}function Dt(o,t,e){let a=!1;for(let r=0,n=e.length-1;r<e.length;n=r++){const s=e[r][0],i=e[r][1],l=e[n][0],c=e[n][1];i>t!=c>t&&o<(l-s)*(t-i)/(c-i)+s&&(a=!a)}return a}function r1(o,t,e,a,r,n){const s=r-e,i=n-a,l=s*s+i*i;let c=l>0?((o-e)*s+(t-a)*i)/l:0;return c=Math.max(0,Math.min(1,c)),Math.hypot(o-(e+c*s),t-(a+c*i))}function Ps(o,t,e){let a=1/0;for(let r=0;r+1<e.length;r++)a=Math.min(a,r1(o,t,e[r][0],e[r][1],e[r+1][0],e[r+1][1]));return a}function Ts(o){let t=1/0,e=1/0,a=-1/0,r=-1/0;for(const n of o)t=Math.min(t,n[0]),e=Math.min(e,n[1]),a=Math.max(a,n[0]),r=Math.max(r,n[1]);return[t,e,a,r]}function et(o,t){const e=Math.hypot(t[0],t[1]),a=t[0]/e,r=t[1]/e;return{ox:o[0],oz:o[1],ax:a,az:r,cx:-r,cz:a}}function He(o,t,e){const a=t-o.ox,r=e-o.oz;return[a*o.ax+r*o.az,a*o.cx+r*o.cz]}function X(o,t,e){return[o.ox+o.ax*t+o.cx*e,o.oz+o.az*t+o.cz*e]}const i1=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],po=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],vo=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],mo=zs;function _0(o){const[t,e,a,r]=Ts(o);return(n,s,i=0)=>{if(n<t-i||n>a+i||s<e-i||s>r+i)return!1;if(Dt(n,s,o))return!0;if(i>0){for(let l=0,c=o.length-1;l<o.length;c=l++)if(r1(n,s,...o[c],...o[l])<i)return!0}return!1}}const As=_0(mo),Ds=_0(po),Cs=_0(i1),Rs=_0(vo);function Z0(o,t){return Cs(o,t)||Rs(o,t)}function Es(){const o=document.createElement("canvas");o.width=2048,o.height=1024;const t=o.getContext("2d");t.fillStyle="black",t.fillRect(0,0,2048,1024);const e=1024/24;function a(s,i){t.beginPath();for(const[l,c]of s)t.lineTo(l,c);t.closePath(),t.fillStyle=i,t.fill()}function r(s,i){t.strokeStyle=i,t.lineWidth=s,t.stroke()}for(const[s,i,l,c,f]of[[0,-189,8,mo,i1],[1024,-141,80,po,vo]]){if(t.save(),t.beginPath(),t.rect(s,0,1024,1024),t.clip(),t.setTransform(e,0,0,e,s-i*e,-l*e),t.lineJoin="round",!s){const h=So.surfaces.find(v=>v.id==="north-pool-lawn");a(h.outline,"#004000");for(const v of So.surfaces)if(v.finish==="crazy-paving"){v.outline&&a(v.outline,"#400000");for(const d of v.lines??[]){t.beginPath();for(const[S,W]of d)t.lineTo(S,W);r(v.width,"#400000")}}}a(f,"#00ff00"),r(.1,"rgba(0,255,115,0.42)"),a(c,"#ffff00"),r(.055,"#00ff00"),t.globalCompositeOperation="lighter";for(let h=0;h<8;h++)r(.72+h*.03,"#00000e");t.restore()}const n=new Jo(o);return n.flipY=!1,n.generateMipmaps=!1,n.minFilter=f0,n}const qs=`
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
`,Gs=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,_s=`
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
`;function Ie(o){const t={color:16777215,roughness:1,metalness:0,...o.params??{}},e=o.physical?new R1({...t,clearcoat:1}):new E1(t);return e.shadowSide=G0,e.onBeforeCompile=a=>{if(a.uniforms.uTime=ne.uTime,a.uniforms.uWind=ne.uWind,a.uniforms.uSunDir=ne.uSunDir,a.uniforms.uSunColor=ne.uSunColor,a.uniforms.uBounce=ne.uBounce,a.uniforms.uProbeOn=ne.uProbeOn,a.uniforms.uProbeA=ne.uProbeA,a.uniforms.uProbeB=ne.uProbeB,a.uniforms.uProbeC=ne.uProbeC,a.uniforms.uProbeD=ne.uProbeD,a.uniforms.uProbeOrigin=ne.uProbeOrigin,a.uniforms.uProbeSize=ne.uProbeSize,a.uniforms.uPcss=ne.uPcss,a.uniforms.uFlash=ne.uFlash,a.uniforms.uCoverA=ne.uCoverA,a.uniforms.uCoverB=ne.uCoverB,a.uniforms.uGroundBounce=ne.uGroundBounce,a.uniforms.uSkyWarm=ne.uSkyWarm,o.uniforms)for(const n of Object.keys(o.uniforms))a.uniforms[n]=o.uniforms[n];a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${Gs}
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
 #endif`);let r=a.fragmentShader;r=r.replace("#include <common>",`#include <common>
${qs}
${o.surface}`),r=r.replace("#include <map_fragment>",`PS ps = pilotSurface(vPWorld, vPUv, normalize(vPNormal));
       #ifdef USE_MAP
         { vec4 mc = texture2D(map, vMapUv); ps.albedo = mix(ps.albedo, mc.rgb, mc.a); }
       #endif
       diffuseColor.rgb = ps.albedo; diffuseColor.a *= ps.alpha;
       ${o.alphaTest?`if (diffuseColor.a < ${o.alphaTest.toFixed(3)}) discard;`:""}`),r=r.replace("#include <roughnessmap_fragment>","float roughnessFactor = ps.rough;"),r=r.replace("#include <metalnessmap_fragment>","float metalnessFactor = ps.metal;"),r=r.replace("#include <normal_fragment_maps>","normal = pilotBump( normal, ps.height, ps.bump );"),r=r.replace("#include <emissivemap_fragment>","totalEmissiveRadiance += ps.emissive;"),r=r.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      { vec3 dn = dFdx(normal); vec3 dm = dFdy(normal); float var = 0.25 * (dot(dn, dn) + dot(dm, dm));
        material.roughness = clamp(sqrt(material.roughness * material.roughness + min(2.0 * var, 0.18)), 0.04, 1.0); }
      #ifdef USE_CLEARCOAT
        { vec3 dn2 = dFdx(normal); vec3 dm2 = dFdy(normal); float var2 = 0.25 * (dot(dn2, dn2) + dot(dm2, dm2));
          float nv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
          float cr = ps.ccRough + 0.08 * pow(1.0 - nv, 4.0);
          material.clearcoat = ps.clear; material.clearcoatRoughness = clamp(sqrt(cr * cr + min(3.0 * var2, 0.25)), 0.03, 1.0); }
      #endif`),r=r.replace("#include <lights_fragment_maps>",_s),r=r.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${o.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${o.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),r=r.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${o.translucency||o.key==="foliagecore"?" + 2.0":""}, ${o.transparent?"0.0":"g_sunVis"});`),a.fragmentShader=r},e.customProgramCacheKey=()=>o.key,e}const[U0,Eo]=At.gateway.points,n0=et(At.lane.from,[At.lane.to[0]-At.lane.from[0],At.lane.to[1]-At.lane.from[1]]),l0=et(U0,[Eo[0]-U0[0],Eo[1]-U0[1]]),c1=-He(l0,n0.ox,n0.oz)[1]/(l0.cx*n0.ax+l0.cz*n0.az),Ue=et(X(n0,c1,0),[l0.cx,l0.cz]),Ze=et(qt.foot,[qt.toward[0]-qt.foot[0],qt.toward[1]-qt.foot[1]]),ge=.6,xt=qt.end,_t=qt.risers,{foot:W0,toward:qo}=Wt.steps,L0=et(W0,[qo[0]-W0[0],qo[1]-W0[1]]),vt=et(d0.axis.origin,d0.axis.along),go={id:"elena-south",name:"Calle Elena (south)",pts:[d0.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},bt=et(Pe.foot,[Pe.toward[0]-Pe.foot[0],Pe.toward[1]-Pe.foot[1]]),Zt=15.8,Qt=[-154.45,99.4],p0=X(bt,Zt,0),We=et(Qt,[p0[0]-Qt[0],p0[1]-Qt[1]]),Je=Math.hypot(p0[0]-Qt[0],p0[1]-Qt[1]),l1={id:"eva-west",name:"Calle Eva",pts:[go.pts[3],Pe.foot,p0],hw:1,front:1.8,walk:[0,99],kind:1},ut=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[At.lane.from,At.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},go,{id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],Qt],hw:.85,front:2.3,walk:[0,99],kind:2},l1],Se=et(nt.frame.origin,nt.frame.along),at=nt.frame.length,fe=nt.frame.halfWidth,he=nt.level.rise,u0=he+2.65,D0=.087,E0=.94,$t=.94,wo=nt.doors.map(o=>{const t=Math.max(o.along,nt.level.rampLength+$t+.26+o.width/2),e=o.width/2+.26+$t/2;return{...o,along:t,bays:[t-e,t+e]}});function Q0(o,t,e=0){return Math.abs(t)<=fe+E0-e&&wo.some(a=>a.side*t>0&&a.bays.some(r=>Math.abs(r-o)<$t/2-e))}const S0=Nt.points.map(([o,t])=>He(Se,o,t)),Le={a0:at,a1:(S0[0][0]+S0[1][0])/2,hw:Math.abs(S0[0][1]-S0[1][1])/2},Ls={a0:-1.6},Ke={a0:Le.a1,a1:Le.a1+5,hw:1.7,path:.95},je=et([-170.75,68.45],[.3,.954]),lt=1.15,$e=7.4,De=1.45,dt=ge+2.85,$0=[-176.66,20.09],J0=[-128.57,91.95],Fs=-.16,le={x0:-185,x1:-168.3,z0:10.6,z1:29.4},Qe=[{id:"walk-apron",f:Se,a0:Ls.a0,a1:.02,c0:-fe,c1:fe,kind:1,y:0},{id:"walkway",f:Se,a0:0,a1:at,c0:-fe,c1:fe,kind:2,y:he},{id:"walk-court",f:Se,a0:Le.a0,a1:Le.a1,c0:-Le.hw,c1:Le.hw,kind:2,y:he},{id:"miguel",f:je,a0:0,a1:$e,c0:-De,c1:De,kind:2,y:ge},{id:"junction",f:et([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:Se,a0:Ke.a0,a1:Ke.a1-.5,c0:-.95,c1:Ke.path,kind:1,y:he},{id:"miguel-return",f:We,a0:-.25,a1:Je,c0:-1.27,c1:1.27,kind:2,y:ge}];function Is(o,t){if(o<0)return 0;const{rampAcross:e,rampLength:a,risers:r}=nt.level;return t>e[0]?Math.min(1,o/a)*he:he*r.filter(n=>o>=n).length/r.length}function Ns(o,t){return o<0?0:o>=Pe.end?.5+(ge-.5)*Math.min(1,(o-Pe.end)/(Zt-Pe.end)):t>=Pe.across[0]&&t<=Pe.across[1]?.5*Pe.risers.filter(e=>o>=e).length/Pe.risers.length:.5*o/Pe.end}function u1(o,t){const[e,a]=He(Se,o,t);if(e>=0&&e<=at&&Math.abs(a)<=fe)return Is(e,a);if(Q0(e,a))return he+D0;if(e>at&&e<=Le.a1&&Math.abs(a)<=Le.hw||e>Le.a1&&e<=Ke.a1+.3&&Math.abs(a)<=Ke.hw+.3)return he;const[r,n]=He(L0,o,t);if(r>=0&&r<=Wt.steps.end&&Math.abs(n)<=Wt.steps.width/2)return .5*Wt.steps.risers.filter(S=>r>=S).length/Wt.steps.count;const[s,i]=He(Ze,o,t);if(s>0&&Math.abs(i)<2.2)return s>=xt?ge:i>=qt.across[0]?ge*_t.filter(S=>s>=S).length/_t.length:ge*s/xt;const[l,c]=He(bt,o,t);if(l>=0&&l<Zt+1.1&&Math.abs(c)<1.1)return Ns(l,c);const[f,h]=He(We,o,t);if(f>-.5&&f<=Je&&Math.abs(h)<1.4)return ge;const[v,d]=He(je,o,t);return v>-1&&v<$e+1&&Math.abs(d)<2||Lt(ut[4],o,t).d<2?ge:0}function Lt(o,t,e){let a={d:1/0,s:0,side:0},r=0;for(let n=0;n+1<o.pts.length;n++){const s=o.pts[n],i=o.pts[n+1],l=i[0]-s[0],c=i[1]-s[1],f=Math.hypot(l,c);let h=((t-s[0])*l+(e-s[1])*c)/(f*f);h=Math.max(0,Math.min(1,h));const v=s[0]+l*h,d=s[1]+c*h,S=Math.hypot(t-v,e-d);S<a.d&&(a={d:S,s:r+h*f,side:Math.sign(l*(e-s[1])-c*(t-s[0]))}),r+=f}return a}function st(o,t,e,a=0){const[r,n]=He(o.f,t,e);return r>=o.a0-a&&r<=o.a1+a&&n>=o.c0-a&&n<=o.c1+a}function wt(o,t,e,a,r){return[X(o,t,a),X(o,e,a),X(o,e,r),X(o,t,r)]}function Us(o,t){const e=[];for(let a=0;a+1<o.pts.length;a++){const r=o.pts[a],n=o.pts[a+1],s=n[0]-r[0],i=n[1]-r[1],l=Math.hypot(s,i),c=s/l,f=i/l,h=-f*t,v=c*t,d=.02;if(e.push([[r[0]-c*d+h,r[1]-f*d+v],[n[0]+c*d+h,n[1]+f*d+v],[n[0]+c*d-h,n[1]+f*d-v],[r[0]-c*d-h,r[1]-f*d-v]]),a>0){const S=[];for(let W=0;W<16;W++){const _=W/16*Math.PI*2;S.push([r[0]+Math.cos(_)*t,r[1]+Math.sin(_)*t])}e.push(S)}}return e}const Ws=new mt(Se.ox,Se.oz,Se.ax,Se.az),h1=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function Go(o=new ae(1,1,1),t="stucco"){return Ie({key:t,uniforms:{uTint:{value:o},uWalkF:{value:Ws},uStains:ne.uStains},surface:h1+`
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
  float footMott = 0.75 + 0.5 * fbm2(q * vec2(4.0, 9.0) + 2.0);
  base = mix(base, base * vec3(0.36, 0.3, 0.22) * footMott, foot * vert);
  base = mix(base, vec3(0.4, 0.3, 0.18), tide * 0.7 * vert);
  // a pale salt bloom just above the tide line: the contrast that makes the damp band read at a distance
  float salt = (1.0 - smoothstep(0.0, 0.035 + tw, abs(yf - tideY - 0.045))) * (0.6 + 0.4 * vnoise2(vec2(q.x * 6.0, 1.0)));
  base = mix(base, vec3(0.96, 0.95, 0.91) * uTint, salt * 0.45 * vert);
  float splash = (1.0 - smoothstep(0.0, 0.12, yf)) * vert;
  base = mix(base, base * vec3(0.55, 0.5, 0.43), splash * 0.7);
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
  // streaks running down from the copings and lantern brackets (top of the ground floor)
  float topRun = smoothstep(0.55, 0.85, vnoise2(vec2(q.x * 5.0, 3.0 + vPSeed * 7.0))) * smoothstep(1.4, 2.6, yf) * (1.0 - smoothstep(2.6, 3.2, yf));
  topRun *= 0.5 + 0.5 * vnoise2(vec2(q.x * 9.0, q.y * 1.2));
  drip = max(drip, topRun * vert);
  base = mix(base, base * vec3(0.5, 0.43, 0.32), drip * 0.95);
  // patches where the limewash has flaked off: crisp-edged, slightly sunken, greyer render beneath
  float flakeN = fbm2(q * 2.4 + vPSeed * 11.0 + 31.0);
  float flake = smoothstep(0.785, 0.8, flakeN) * vert;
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
}`})}function js(){return Ie({key:"painted",surface:h1+`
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
}`})}const f1=`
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
`;function Vs(o){return Ie({key:"ground",physical:!0,uniforms:{...o,uPoolPlan:{value:Es()}},surface:f1+`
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
    c = terracottaTile(grid + vec2(0.0,1.5 * pitch), pitch, 0.0, rough, h);
    float edge = 1.0 - smoothstep(0.115 - g_fw, 0.12 + g_fw, edgeD);
    float border = edge * smoothstep(-0.01,0.025,apronEdge);
    float grit = mix(0.5, vnoise2(p * 165.0),resolved(0.013));
    c = mix(c, vec3(0.295,0.282,0.255) * (0.7 + 0.6 * grit),border);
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
}`})}function Os(o="terracotta"){return Ie({key:o,surface:f1+`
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
}`})}function Hs(){return Ie({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function Bs(){return Ie({key:"roof",surface:`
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
}`})}function M0(o=new ae(.28,.14,.07),t="timber"){return Ie({key:t,physical:!0,uniforms:{uTone:{value:o}},surface:`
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
}`})}function _o(o,t){return Ie({key:t,uniforms:{uIron:{value:o}},surface:`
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
}`})}function Ys(){return Ie({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function Xs(){const o=Ie({key:"awning",surface:`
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
}`});return o.side=G0,o}function j0(o="leaves",t=.55){const e=Ie({key:o,translucency:!0,uniforms:{uLeafRough:{value:t}},vertexBegin:`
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
}`});return e.side=G0,e}function Lo(o=new ae(.2,.15,.11),t="bark"){return Ie({key:t,uniforms:{uBark:{value:o}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function Ks(){return Ie({key:"pot",surface:`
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
}`})}function eo(o=null,t=new ae(.78,.78,.74),e="ceramic"){return Ie({key:e,physical:!0,params:o?{map:o}:{},uniforms:{uCer:{value:t}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function Zs(){return Ie({key:"coping",surface:`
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
}`})}function Qs(){return Ie({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function $s(){return Ie({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function Js(){return Ie({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function ea(){return Ie({key:"water",physical:!0,surface:`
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
}`})}function ta(){return Ie({key:"pooltile",physical:!0,surface:`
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
}`})}function Fo(o=6){return Ie({key:"lanternglass",uniforms:{uGlow:{value:o}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function oa(){const o=Ie({key:"lanternpane",transparent:!0,surface:`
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
}`});return o.transparent=!0,o.depthWrite=!1,o.side=G0,o}function Bt(o,t){return Ie({key:t,uniforms:{uCloth:{value:o}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function sa(){return Ie({key:"coir",surface:`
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
}`})}function aa(){return Ie({key:"soilmound",surface:`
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
}`})}class Ge{constructor(){F(this,"pos",[]);F(this,"nor",[]);F(this,"uv",[]);F(this,"idx",[]);F(this,"seeds",[]);F(this,"seed",0);F(this,"extra",{});F(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(t,e){this.extra[t]||(this.extra[t]=new Array(this.vertexCount*e).fill(0),this.extraSize[t]=e)}vertex(t,e,a,r,n){const s=this.vertexCount;this.pos.push(t[0],t[1],t[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(a,r),this.seeds.push(this.seed);for(const i of Object.keys(this.extra)){const l=this.extraSize[i],c=n&&n[i]?n[i]:new Array(l).fill(0);for(let f=0;f<l;f++)this.extra[i].push(c[f])}return s}tri(t,e,a){this.idx.push(t,e,a)}quad(t,e,a,r,n=0,s=0,i){const l=Io(t,e,r),c=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),f=Math.hypot(r[0]-t[0],r[1]-t[1],r[2]-t[2]),h=this.vertex(t,l,n,s,i),v=this.vertex(e,l,n+c,s,i),d=this.vertex(a,l,n+c,s+f,i),S=this.vertex(r,l,n,s+f,i);this.tri(h,v,d),this.tri(h,d,S)}quadUV(t,e,a,r,n,s,i,l){const c=Io(t,e,r),f=this.vertex(t,c,n[0],n[1]),h=this.vertex(e,c,s[0],s[1]),v=this.vertex(a,c,i[0],i[1]),d=this.vertex(r,c,l[0],l[1]);this.tri(f,h,v),this.tri(f,v,d)}box(t,e,a,r,n,s){this.quad([t,e,s],[r,e,s],[r,n,s],[t,n,s],t,e),this.quad([r,e,a],[t,e,a],[t,n,a],[r,n,a],-r,e),this.quad([r,e,s],[r,e,a],[r,n,a],[r,n,s],s,e),this.quad([t,e,a],[t,e,s],[t,n,s],[t,n,a],-a,e),this.quad([t,n,s],[r,n,s],[r,n,a],[t,n,a],t,-s),this.quad([t,e,a],[r,e,a],[r,e,s],[t,e,s],t,a)}obox(t,e,a,r,n,s,i,l){const c=-r,f=a,h=n/2,v=s/2,d=(B,te)=>[t+a*B+c*te,e+r*B+f*te],S=d(-h,-v),W=d(h,-v),_=d(h,v),C=d(-h,v),V=(B,te)=>this.quad([B[0],i,B[1]],[te[0],i,te[1]],[te[0],l,te[1]],[B[0],l,B[1]],0,i);V(W,S),V(_,W),V(C,_),V(S,C),this.quad([S[0],l,S[1]],[C[0],l,C[1]],[_[0],l,_[1]],[W[0],l,W[1]],0,0)}horizontal(t,e,a=!0,r,n=[]){const s=[...t];for(const v of n)s.push(...v);const i=t.map(v=>new rt(v[0],v[1])),l=n.map(v=>v.map(d=>new rt(d[0],d[1]))),c=q1.triangulateShape(i,l),f=a?[0,1,0]:[0,-1,0],h=this.vertexCount;for(const v of s){const d=r?r(v[0],v[1]):[v[0],v[1]];this.vertex([v[0],e,v[1]],f,d[0],d[1])}for(const v of c){const d=s[v[0]],S=s[v[1]],W=s[v[2]];(S[0]-d[0])*(W[1]-d[1])-(S[1]-d[1])*(W[0]-d[0])<0===a?this.tri(h+v[0],h+v[1],h+v[2]):this.tri(h+v[0],h+v[2],h+v[1])}}merge(t){const e=this.vertexCount;this.pos.push(...t.pos),this.nor.push(...t.nor),this.uv.push(...t.uv),this.seeds.push(...t.seeds);for(const a of t.idx)this.idx.push(a+e)}build(){const t=new Pt;t.setAttribute("position",new Ve(this.pos,3)),t.setAttribute("normal",new Ve(this.nor,3)),t.setAttribute("uv",new Ve(this.uv,2)),t.setAttribute("aSeed",new Ve(this.seeds,1));for(const e of Object.keys(this.extra))t.setAttribute(e,new Ve(this.extra[e],this.extraSize[e]));return t.setIndex(this.vertexCount>65535?new e1(this.idx,1):new t1(this.idx,1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}}function Io(o,t,e){const a=t[0]-o[0],r=t[1]-o[1],n=t[2]-o[2],s=e[0]-o[0],i=e[1]-o[1],l=e[2]-o[2];let c=r*l-n*i,f=n*s-a*l,h=a*i-r*s;const v=Math.hypot(c,f,h)||1;return c/=v,f/=v,h/=v,[c,f,h]}const F0=X0.regions.filter(o=>o.kind==="lawn").map(o=>o.ring),na="elena-south-lawn-west-wall",Ut=(o,t)=>et(o,[t[0]-o[0],t[1]-o[1]]),C0=(o,t)=>Math.hypot(t[0]-o[0],t[1]-o[1]);function Et(o){return(t,e,a,r,n,s,i)=>{const[l,c]=X(o,(e+a)/2,(r+n)/2);t.obox(l,c,o.ax,o.az,Math.abs(a-e),Math.abs(n-r),s,i)}}function o0(o,t,e,a){for(let r=1;r<t.length;r++){const n=t[r-1],s=t[r];Et(Ut(n,s))(o,-.012,C0(n,s)+.012,-e/2,e/2,0,a)}}function ra(o,t,e,a,r){const n=new Ge;for(const O of F0)n.horizontal(O,.098);const s=new Fe(n.build(),t.lawn);s.name="elena-junction-lawns",s.receiveShadow=!0,e.add(s);for(const O of X0.borders)o0(o.painted,O.points,O.width,O.height);const i=X0.regions.find(O=>O.id==="cervantes-lawn-door-path");o.terra.horizontal(i.ring,.006);for(const O of d0.planters)o0(o.painted,[...O.ring,O.ring[0]],O.wall,O.height);const l=(O,Q,g,D,N)=>{const u=Et(O),p=Q-g/2,y=Q+g/2,w=Math.sign(N);for(let k=0;k<10;k++){const z=p+g*k/10;u(o.timberDark,z,z+g/10-.004,N,N+w*.033,.07,D)}for(const k of[p-.09,y])u(o.painted,k,k+.09,N,N+w*.085,0,D+.12);u(o.painted,p-.1,y+.1,N,N+w*.12,D,D+.12),u(o.terra,p-.04,y+.04,N,N+w*.2,0,.1),u(o.ironB,y-.17,y-.08,N+w*.03,N+w*.094,1,1.046)};for(const O of K0.walls.filter(Q=>Q.id.startsWith("elena-south-")))for(let Q=1;Q<O.points.length;Q++){const g=O.points[Q-1],D=O.points[Q],N=Ut(g,D),u=C0(g,D),p=O.thickness/2,y=Et(N);y(o.painted,0,u,-p,p,0,O.height),y(o.painted,-.025,u+.025,-p-.03,p+.03,O.height,O.height+.065);for(const w of O.doors){const[k]=He(N,w.at[0],w.at[1]);k>0&&k<u&&l(N,k,w.width,w.height,-p)}for(const w of Rt.climbers.filter(k=>k.wall===O.id&&k.segment===Q-1)){const k=w.side==="west"?1:-1;r.push({p:X(N,w.from,k*p),q:X(N,w.to,k*p),n:[k*N.cx,k*N.cz],top:w.height+.24,base:w.height*.46})}if(O.id===na&&Q===1){const w=Rt.sign;w.plaques.forEach((k,z)=>{const[P,E]=X(N,w.from+w.plaqueWidth/2+z*(w.plaqueWidth+w.gap),-p);a.push({x:P,z:E,y:w.y,nx:-N.cx,nz:-N.cz,text:k,w:w.plaqueWidth})})}}for(const O of Rt.facade){const Q=Et(Ut(O.face[0],O.face[1]));for(const g of O.boxes)Q(o.painted,g.along[0],g.along[1],-g.out[1],-g.out[0],g.y[0],g.y[1])}const[c,f]=X(vt,Rt.lamp.s,Rt.lamp.o);for(const[O,Q,g]of[[.14,0,.24],[.063,.24,2.11],[.22,2.11,2.16],[.28,2.45,2.49],[.2,2.49,2.55],[.08,2.55,2.61]])o.ironB.obox(c,f,vt.ax,vt.az,O,O,Q,g);o.lantern.obox(c,f,vt.ax,vt.az,.17,.17,2.16,2.45);for(const O of[-.09,.09])for(const Q of[-.09,.09]){const[g,D]=X(vt,Rt.lamp.s+O,Rt.lamp.o+Q);o.ironB.obox(g,D,vt.ax,vt.az,.015,.015,2.16,2.46)}const{wall:h,pergola:v,steps:d}=Wt,[S,W]=h.points,_=Ut(S,W);o0(o.painted,h.points,h.thickness,h.height),o0(o.painted,h.points,h.thickness+.05,.14),l(_,h.door.along,h.door.width,h.door.height,h.thickness/2);const[C,V]=v.points,B=Ut(C,V),te=C0(C,V),A=Et(B),ce=v.depth/2,pe=v.width/2;for(const O of[0,te])A(o.ironG,O-pe/2,O+pe/2,-.05,.05,0,v.height),A(o.ironG,O-pe,O+pe,-.08,.08,0,.18),A(o.painted,O-pe,O+pe,-ce,ce,v.height-.1,v.height+.04);const ve=new r0;ve.moveTo(-.1,0),ve.quadraticCurveTo(te/2,.36,te+.1,0),ve.lineTo(te+.1,.13),ve.quadraticCurveTo(te/2,.49,-.1,.13),ve.closePath();const ie=new i0(ve,{depth:.094,bevelEnabled:!1,curveSegments:24});ie.rotateY(-Math.atan2(B.az,B.ax));for(const O of[-ce,0,ce-.094]){const Q=new Fe(ie,t.painted),[g,D]=X(B,0,O);Q.position.set(g,v.height,D),Q.castShadow=Q.receiveShadow=!0,e.add(Q)}for(let O=0;O<=12;O++){const Q=O/12,g=v.height+.105+.18*(1-(2*Q-1)**2);A(o.timberDark,Q*te-.022,Q*te+.022,-ce-.06,ce+.06,g,g+.05)}const de=a0.planter,Ne=to;o0(o.painted,[...Ne,Ne[0]],de.wall,de.height),o.coir.horizontal(Ne,de.height-.025);const Re=Et(L0);Re(o.painted,0,d.risers[0],-.41,.41,-.04,.005),d.risers.forEach((O,Q)=>{const g=d.risers[Q+1]??d.end,D=.5*(Q+1)/d.count;Re(o.painted,O,g,-.41,.41,0,D),Re(o.terra,O+.065,g,-.39,.39,D,D+.004)});const b=Et(bt);Pe.risers.forEach((O,Q)=>{const g=.5*(Q+1)/Pe.risers.length;b(o.painted,O,Pe.risers[Q+1]??Pe.end,Pe.across[0],Pe.across[1],0,g-.005),b(o.painted,O-.015,O+.04,Pe.across[0],Pe.across[1],g-.045,g+.006)});const I=Tt.gatewayAlong,K=Tt.opening/2,ee=.51+Tt.height;for(const O of[-1,1]){b(o.painted,I-.15,I+.15,O*K,O*(K+Tt.pierWidth),0,ee);for(let Q=0;Q<=9;Q++){const g=I-.95+Q*.09;b(o.ironG,g-.01,g+.01,O*.816,O*.842,.54,ee-.08)}for(const Q of[.54,.73,1.52,ee-.3,ee-.1])b(o.ironG,I-.97,I-.12,O*.807,O*.85,Q,Q+.03);b(o.painted,I+.15,15,O*1.03,O*1.15,0,.7)}b(o.painted,I-.15,I+.15,-K-Tt.pierWidth,K+Tt.pierWidth,ee,ee+Tt.headHeight),b(o.painted,I-.2,I+.2,-K-.33,K+.33,ee+Tt.headHeight,ee+Tt.headHeight+.07);const oe=a0.gateway,[se,ue]=oe.points,_e=Ut(se,ue),Te=Et(_e),Ee=Ut(a0.lane.from,a0.lane.to),ye=-He(Ee,...se)[1]/(_e.ax*Ee.cx+_e.az*Ee.cz),[be,Ce]=oe.opening.map(O=>ye+O),Oe=oe.pier;Te(o.painted,0,be,-.125,.125,0,oe.height),Te(o.painted,Ce,C0(se,ue),-.125,.125,0,oe.height);for(const O of[be-Oe.width,Ce])Te(o.painted,O,O+Oe.width,-.37/2,Oe.depth/2,0,Oe.height);Te(o.painted,be,Ce,-.125,.125,oe.height,Oe.height),Te(o.painted,be-.46,Ce+.46,-.23,.23,Oe.height,Oe.height+.1);for(let O=0;O<14;O++)Te(o.ironB,Ce-.042,Ce,.11+O*.106,.126+O*.106,.05,1.95);for(const O of[.05,.88,1.92])Te(o.ironB,Ce-.046,Ce,.11,1.51,O,O+.04)}const to=[...a0.planter.ring,...Wt.cap.ring.slice(1,-1).reverse()];function ot(o){let t=o>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Yt(o){let t=2166136261;for(let e=0;e<o.length;e++)t^=o.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function x(o,t,e){return t+(e-t)*o()}class ft{constructor(t,e,a=!0){F(this,"mats",[]);F(this,"cols",[]);this.geo=t,this.mat=e,this.cast=a}add(t,e){this.mats.push(t.clone()),this.cols.push(e.clone())}build(t){if(!this.mats.length)return null;const e=new G1(this.geo,this.mat,this.mats.length);for(let a=0;a<this.mats.length;a++)e.setMatrixAt(a,this.mats[a]),e.setColorAt(a,this.cols[a]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=t,e.computeBoundingSphere(),e}}function k0(o=.42){const t=[[0,0],[o*.45,.25],[o*.5,.5],[o*.32,.78],[0,1],[-o*.32,.78],[-o*.5,.5],[-o*.45,.25]],e=[],a=[],r=[];for(const[i,l]of t)e.push(i,l,-Math.abs(i)*.35),a.push(i/o+.5,l),r.push(0,0,1);const n=[];for(let i=1;i<t.length-1;i++)n.push(0,i,i+1);const s=new Pt;return s.setAttribute("position",new Ve(e,3)),s.setAttribute("normal",new Ve(r,3)),s.setAttribute("uv",new Ve(a,2)),s.setIndex(n),s.computeVertexNormals(),s}function V0(o=.16,t=.5){const e=[[0,0],[o*.5,.12],[o*.48,.45],[o*.28,.78],[0,1],[-o*.28,.78],[-o*.48,.45],[-o*.5,.12]],a=[],r=[];for(const[i,l]of e)a.push(i,l,-Math.abs(i)*t-l*l*.12),r.push(i/o+.5,l);const n=[];for(let i=1;i<e.length-1;i++)n.push(0,i,i+1);const s=new Pt;return s.setAttribute("position",new Ve(a,3)),s.setAttribute("uv",new Ve(r,2)),s.setIndex(n),s.computeVertexNormals(),s}function O0(o=3){const t=[],e=[],a=[];for(let n=0;n<o;n++){const s=n/o*Math.PI*2,i=t.length/3,l=[[0,0,0]];for(let c=0;c<=6;c++){const f=(c/6-.5)*1.6,h=1-Math.abs(f)*.3,v=s+f*.55;l.push([Math.cos(v)*h,Math.sin(v)*h,.25+Math.abs(f)*.1])}for(const c of l)t.push(c[0],c[2],c[1]),e.push(.5+c[0]*.5,.5+c[1]*.5);for(let c=1;c<l.length-1;c++)a.push(i,i+c,i+c+1)}const r=new Pt;return r.setAttribute("position",new Ve(t,3)),r.setAttribute("uv",new Ve(e,2)),r.setIndex(a),r.computeVertexNormals(),r}function ia(o=22,t=.75){const e=[],a=[],r=[],s=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),a.push(.45,0,.55,0,.55,.3,.45,.3),r.push(s,s+1,s+2,s,s+2,s+3);for(let l=0;l<o;l++){const c=(l/(o-1)-.5)*Math.PI*1.25,f=Math.sin(c),h=Math.cos(c),v=.028,d=e.length/3,S=_=>-_*_*.18*(.6+Math.abs(c)),W=4;for(let _=0;_<=W;_++){const C=_/W,V=C*t,B=v*(1-C*.6),te=f*V,A=.55+h*V,ce=S(C)+Math.abs(f)*.05*C;e.push(te-h*B,A+f*B,ce,te+h*B,A-f*B,ce-.01),a.push(0,C,1,C)}for(let _=0;_<W;_++){const C=d+_*2;r.push(C,C+1,C+3,C,C+3,C+2)}}const i=new Pt;return i.setAttribute("position",new Ve(e,3)),i.setAttribute("uv",new Ve(a,2)),i.setIndex(r),i.computeVertexNormals(),i}function ca(o=2.6,t=34){const e=[],a=[],r=[],n=c=>new xe(0,o*(.42*Math.sin(c*Math.PI*.62)-.3*c*c),-c*o),s=c=>n(Math.min(1,c+.01)).sub(n(Math.max(0,c-.01))).normalize();{const f=e.length/3;for(let h=0;h<=14;h++){const v=h/14,d=n(v),S=.035*(1-v*.8);e.push(d.x-S,d.y+.01,d.z,d.x+S,d.y+.01,d.z),a.push(.45,v,.55,v)}for(let h=0;h<14;h++){const v=f+h*2;r.push(v,v+1,v+3,v,v+3,v+2)}}const i=new xe(0,1,0);for(let c=0;c<t;c++){const f=.1+c/t*.88,h=n(f),v=s(f);for(const d of[-1,1]){const S=(.7*Math.sin(Math.min(1,f*1.05+.08)*Math.PI)+.14)*(.9+.2*((c*7+(d>0?3:0))%5)/5),W=new xe(d*.78,.3-f*.35,0).addScaledVector(v,.5).normalize(),_=e.length/3,C=3;for(let V=0;V<=C;V++){const B=V/C,te=h.clone().addScaledVector(W,S*B).addScaledVector(i,-.22*S*B*B),A=.042*(1-B*.75);e.push(te.x-v.x*A,te.y-v.y*A,te.z-v.z*A,te.x+v.x*A,te.y+v.y*A+.004,te.z+v.z*A),a.push(0,B,1,B)}for(let V=0;V<C;V++){const B=_+V*2;r.push(B,B+1,B+3,B,B+3,B+2)}}}const l=new Pt;return l.setAttribute("position",new Ve(e,3)),l.setAttribute("uv",new Ve(a,2)),l.setIndex(r),l.computeVertexNormals(),l}const No=new yt,Uo=new o1,Wo=new _1,jo=new xe,Vo=new xe;function qe(o,t,e,a,r,n,s,i,l){Wo.set(r,n,s,"YXZ"),Uo.setFromEuler(Wo),jo.set(t,e,a),Vo.set(i,i,i),No.compose(jo,Uo,Vo),o.add(No,l)}function tt(o,t=0){return t===1?new ae(x(o,.04,.075),x(o,.12,.2),x(o,.03,.055)):t===2?new ae(x(o,.09,.15),x(o,.18,.27),x(o,.045,.08)):new ae(x(o,.05,.11),x(o,.15,.27),x(o,.03,.065))}function z0(o){return new ae(x(o,.55,.78),x(o,.015,.05),x(o,.2,.36))}function la(o,t,e,a,r=[]){const n=new Jt;n.name="foliage";const s=ot(20261212),i=new ft(k0(),o.leaves),l=new ft(k0(.55),o.leaves),c=new ft(k0(.7),o.leaves),f=new ft(O0(3),o.bracts),h=new ft(O0(5),o.bracts,!1),v=new ft(ia(),o.fronds),d=new ft(ca(),o.fronds),S=new ft(V0(.16),o.fronds),W=new ft(V0(.05,.2),o.leaves,!1),_=[],C=[],V=new ft(O0(3),o.bracts,!1),B=new ft(k0(.5),o.bark,!1),te=new ft(V0(.035,.15),o.leaves,!0),A=ot(4242),ce=new Ge,pe=[],ve=[],ie=[],de=[],Ne=[],Re=Math.max(.3,e),b=(u,p,y,w,k,z,P,E,U=pe)=>{const T=Math.hypot(w-u,k-p,z-y),Y=new gt(E,P,T,7,1,!0);Y.translate(0,T/2,0);const Z=new xe(w-u,k-p,z-y).normalize();Y.applyQuaternion(new o1().setFromUnitVectors(new xe(0,1,0),Z)),Y.translate(u,p,y),U.push(Y)},I=(u,p,y,w,k)=>{const z=new $o(w,w>.3?2:1),P=z.getAttribute("position");for(let E=0;E<P.count;E++){const U=new xe().fromBufferAttribute(P,E),T=1+.055*Math.sin(18*U.x+13*U.y+22*U.z+u);P.setXYZ(E,U.x*T,U.y*T*k,U.z*T)}z.translate(u,p,y),_.push(z)},K=(u,p,y,w,k,z,P=i,E=.09,U,T=s)=>{I(u,p,y,w*.94,.85);const Y=Math.round(k*Re);for(let Z=0;Z<Y;Z++){const G=T()*2-1,j=T()*Math.PI*2,H=w*(.79+.14*Math.cbrt(T())),$=Math.sqrt(1-G*G)*Math.cos(j),m=Math.sqrt(1-G*G)*Math.sin(j),M=u+$*H,L=p+G*H*.85,R=y+m*H;if(!(L<.02))if(U&&T()<U.frac)qe(U.sc,M,L,R,T()*6,T()*6,T()*6,U.size*x(T,.7,1.3),U.col());else{const q=Math.atan2($,m);qe(P,M,L,R,Math.acos(Math.max(-1,Math.min(1,G)))+x(T,-.5,.5),q+x(T,-.6,.6),x(T,-.6,.6),E*x(T,.75,1.25),tt(T,z))}}};for(const u of r)K(u.x,u.y,u.z,u.r,Math.round(u.n*1.6),1,i,.092,u.flower==="red"?{col:()=>new ae(.72,x(s,.01,.05),.03),frac:.14,sc:h,size:.032}:void 0);const ee=ot(2202),[oe,se]=X(Se,9.66,-.94);b(oe,he,se,oe,2.43,se,.055,.034);for(let u=0;u<58;u++){const p=x(ee,.18,1.95);qe(S,oe,2.43,se,-p,u*2.4,0,x(ee,.48,.83),tt(ee,2))}for(let u=0;u<16;u++){const[p,y]=X(Se,x(ee,10,12.8),x(ee,-1,1));K(p,x(ee,3.12,3.54),y,x(ee,.36,.67),280,2,i,.12,void 0,ee)}const ue=ot(3164);for(let u=0;u<7;u++){const p=1.45+u*.64,y=-145.1-.5036*p-1.32,w=52.7-.864*p+.77,k=x(ue,.39,.7);b(y,0,w,y,k,w,.095,.073);for(let z=0;z<19;z++)qe(v,y,k,w,-x(ue,.2,1.32),2.4*z+u,0,x(ue,.51,.86),tt(ue,2))}for(const u of[-1,1])for(const p of[1.3,2.2,4.7,5.6,6.5,7.4]){const[y,w]=X(Ue,p,u*.97);for(const k of[-.23,0,.23])for(let z=0;z<32;z++)qe(S,y+k*Ue.ax,.313,w+k*Ue.az,-x(ue,.18,1.35),2.4*z,0,x(ue,.25,.49),tt(ue,2).multiplyScalar(z%4?1:2.4))}const _e=ko.trees[0],[Te,Ee]=_e.point;b(Te,0,Ee,Te,1.55,Ee,.068,.044),K(Te,1.65,Ee,.65,820,1,i,.08),de.push({x:Te,z:Ee,r:.14});const ye=t.beds;for(let u=0;u<ye.length;u++){const p=ye[u];if(p.width<.3)continue;const y=ye[u-1];y&&y.lane===p.lane&&Math.hypot(y.x-p.x,y.z-p.z)<.9;const w=Math.floor(p.s/6.5)+(p.nx>0?100:0),k=ot(w*7919+p.lane.length*31)(),z=p.width;{const P=Math.min(.42,z*.55),E=[new ae(.85,.8,.72),new ae(.75,.22,.42),new ae(.45,.3,.75),new ae(.9,.55,.08)][Math.floor(ot(w*31+7)()*4)];z>.8&&u%3===1&&K(p.x,.45,p.z,Math.min(.5,z*.4),180,0,i,.08),K(p.x,.18,p.z,P,150,0,i,.07,{col:()=>E.clone().multiplyScalar(x(s,.8,1.1)),frac:.16,sc:h,size:.026})}{const P=p.lane==="garden"?he:0,E=-p.nz,U=p.nx;if(u%2===0&&z>.35){const Y=new Y0(1,12,6,0,Math.PI*2,0,Math.PI/2);Y.scale(Math.min(.6,z*.6),.2+.06*A(),.45),Y.rotateY(Math.atan2(p.nx,p.nz)),Y.translate(p.x,P+.08,p.z),C.push(Y);const Z=ot(u*977+w)();if(Z<.5){const G=Math.min(.62,z*.5)*x(A,.85,1.15);K(p.x,P+.14+G*.75,p.z,G,560,0,i,.095,A()<.35?{col:()=>new ae(.9,.86,.8),frac:.06,sc:h,size:.02}:void 0,A)}else if(Z<.72){const G=Z>.56,j=Math.round(120*Re);for(let H=0;H<j;H++){const $=A()*Math.PI*2,m=Math.sqrt(A())*Math.min(.32,z*.4),M=p.x+Math.cos($)*m,L=p.z+Math.sin($)*m,R=x(A,.5,.9)*(1-m*.8),q=new ae(x(A,.12,.2),x(A,.2,.28),x(A,.12,.18));qe(te,M,P+.1,L,x(A,-.35,.35)+(m>.2?.2:0),A()*6.3,x(A,-.3,.3),R,q),G&&A()<.45&&qe(h,M+x(A,-.03,.03),P+.1+R*.95,L+x(A,-.03,.03),A()*6,A()*6,A()*6,.022,new ae(x(A,.32,.42),x(A,.2,.26),x(A,.62,.78)))}}else{for(let j=0;j<16;j++){const H=j/16*Math.PI*2+A()*.3,$=j<5?x(A,.15,.4):x(A,.6,1.15),m=new ae(x(A,.17,.22),x(A,.26,.32),x(A,.22,.27));qe(S,p.x,P+.16,p.z,-$,H,0,x(A,.75,1),m)}de.push({x:p.x,z:p.z,r:.3})}}const T=Math.round(x(A,2,6)*Re);for(let Y=0;Y<T;Y++){const Z=z/2+.16+Math.pow(A(),2)*.4,G=x(A,-.35,.35),j=p.x-p.nx*Z+E*G,H=p.z-p.nz*Z+U*G;A()<.7?qe(V,j,P+.004,H,-Math.PI/2+x(A,-.2,.2),A()*6.3,0,x(A,.025,.04),z0(A)):qe(B,j,P+.006,H,-Math.PI/2+x(A,-.25,.25),A()*6.3,0,x(A,.05,.08),new ae(x(A,.45,.6),x(A,.3,.4),x(A,.12,.18)))}}if(k<.2){const P=.75+.35*ot(w*13)(),E=new c0(.62,P,Math.min(z,.95)*.9);E.lookAt(new xe(p.nx,0,p.nz)),E.translate(p.x,P/2,p.z),_.push(E);const U=340;for(let T=0;T<U*Re;T++){const Y=s(),Z=x(s,-.3,.3),G=Math.min(z,.95)*.45,j=Y<.35?x(s,-G,G):(Y<.7?-1:1)*(G-.002),H=p.x-p.nz*Z+p.nx*j,$=p.z+p.nx*Z+p.nz*j,m=Y<.35?P-.002:x(s,.05,P);qe(l,H,m,$,x(s,-1.5,1.5),s()*6.3,x(s,-1,1),.065*x(s,.8,1.2),tt(s,1))}}else if(k<.62){if(u%2===0){const P=Math.min(.55,z*.55),E=k<.52;K(p.x,P*.95,p.z,P,160,0,i,.07,E?{col:()=>new ae(x(s,.3,.4),x(s,.45,.55),x(s,.75,.9)),frac:.22,sc:h,size:.018}:{col:()=>new ae(.75,x(s,.02,.06),.04),frac:.08,sc:h,size:.025})}}else if(k<.8){if(u%2===0){const P=Math.round(16*Re);for(let E=0;E<P;E++){const U=s()*Math.PI*2,T=x(s,.3,1.1);qe(c,p.x+x(s,-.2,.2),x(s,.05,.3),p.z+x(s,-.2,.2),-T,U,0,x(s,.22,.38),tt(s,0))}}}else if(k<.88&&u%6===0&&z>.6){for(let P=0;P<3;P++){const E=P/3*Math.PI*2+s(),U=x(s,.38,.5);K(p.x+Math.cos(E)*.22,U*.95+x(s,0,.25),p.z+Math.sin(E)*.22,U,200,0,i,.075,{col:()=>new ae(.9,.86,.78),frac:.05,sc:h,size:.02})}de.push({x:p.x,z:p.z,r:.35})}else K(p.x,.18,p.z,.3,90,0,i,.07)}{((w,k,z,P,E)=>{for(let U=0;U<E*Re;U++){const T=A()*k,Z=(A()<.5?-1:1)*(z-.03-Math.pow(A(),3)*.4),G=w.ox+w.ax*T+w.cx*Z,j=w.oz+w.az*T+w.cz*Z;A()<.62?qe(V,G,P+.006,j,-Math.PI/2+x(A,-.45,.45),A()*6.3,x(A,-.3,.3),x(A,.04,.065),z0(A).multiplyScalar(x(A,.85,1.25))):qe(B,G,P+.012,j,-Math.PI/2+x(A,-.6,.6),A()*6.3,x(A,-.6,.6),x(A,.07,.11),new ae(x(A,.42,.58),x(A,.28,.38),x(A,.1,.16)))}})(je,$e,De,ge,64);const p=ot(60613);((w,k,z,P,E,U)=>{for(let T=0;T<U;T++){const Y=x(p,k,z),G=(T%2===0?-1:1)*(P-x(p,.28,.8)),j=Math.round(x(p,7,15));for(let H=0;H<j;H++){const $=Math.pow(p(),.7)*x(p,.16,.32),m=p()*Math.PI*2,M=Y+Math.cos(m)*$*1.6,L=Math.max(-P+.22,Math.min(P-.22,G+Math.sin(m)*$)),R=w.ox+w.ax*M+w.cx*L,q=w.oz+w.az*M+w.cz*L;if(p()<.72)qe(V,R,E+.006+H*4e-4,q,-Math.PI/2+x(p,-.3,.3),p()*6.3,x(p,-.25,.25),x(p,.075,.11),z0(p).multiplyScalar(x(p,1,1.3)));else{const me=p()<.5?new ae(x(p,.5,.62),x(p,.33,.42),x(p,.1,.15)):new ae(x(p,.32,.42),x(p,.2,.26),x(p,.08,.12));qe(B,R,E+.02,q,-Math.PI/2+x(p,-.7,.7),p()*6.3,x(p,-.9,.9),x(p,.11,.16),me)}}}})(je,1,$e-.3,De,ge,3)}for(const u of t.climbers){const p=u.q[0]-u.p[0],y=u.q[1]-u.p[1],w=Math.hypot(p,y);if(w<1)continue;const k=p/w,z=y/w,P=Math.max(1,Math.floor(w/3.2));for(let E=0;E<P;E++){if(s()>.8&&u.base===void 0)continue;const U=(E+.5)*(w/P)+(u.base===void 0?x(s,-.6,.6):0),T=u.base===void 0?x(s,1.4,2.6):w,Y=u.p[0]+k*(u.stemAt??U)+u.n[0]*.12,Z=u.p[1]+z*(u.stemAt??U)+u.n[1]*.12;if(a(Y,Z,.05))continue;const G=0;b(Y-u.n[0]*.06,G,Z-u.n[1]*.06,Y-u.n[0]*.04,u.top*.7,Z-u.n[1]*.04,.045,.028);for(let H=0;H<2;H++){const $=x(s,-.5,.5);s(),b(Y-u.n[0]*.04,u.top*.45,Z-u.n[1]*.04,Y+k*$-u.n[0]*.03,u.top-x(s,.3,.6),Z+z*$-u.n[1]*.03,.018,.01)}const j=Math.round(T*62*Re);for(let H=0;H<j;H++){const $=x(s,-.5,.5)*T,m=Math.pow(s(),.7),M=u.top+.2-m*(u.base===void 0?Math.min(2.4,u.top*.85):u.top-u.base)*(.55+.45*Math.cos($*1.4));if(M<.25)continue;const L=.08+x(s,0,.3)*(1-m*.6)+(M>u.top-.25?x(s,-.35,.05):0),R=x(s,.14,.26),q=s(),J=Math.round(x(s,14,26)),me=z0(s);q<.25&&me.setRGB(x(s,.42,.55),x(s,.01,.03),x(s,.08,.14));for(let ke=0;ke<J+14;ke++){const Ae=x(s,-1,1)*R,ze=x(s,-1,.6)*R,Be=x(s,-.4,1)*R,we=u.p[0]+k*(U+$+Ae)+u.n[0]*(L+Be),Xe=M+ze,Ye=u.p[1]+z*(U+$+Ae)+u.n[1]*(L+Be);if(!(Xe<.15)&&!(a(we,Ye,-.05)&&Xe<2))if(ke<J){const Ht=me.clone().multiplyScalar(x(s,.8,1.15));qe(f,we,Xe,Ye,s()*6,s()*6,s()*6,x(s,.045,.07),Ht)}else qe(i,we,Xe,Ye,s()*6,s()*6,s()*6,x(s,.08,.12),tt(s,1))}}for(const H of[1.2,2,2.8]){if(u.base!==void 0||H>u.top-.15||H<G+.3)continue;const $=u.p[0]+k*U+u.n[0]*.035,m=u.p[1]+z*U+u.n[1]*.035;ce.obox($,m,k,z,T+.4,.008,H-.004,H+.004)}Ne.push({x:Y,z:Z,kind:"cicada"})}}const be=(u,p,y,w,k)=>{if(a(u,p,.3))return;const z=ot(Math.round(u*1009+p*1709)),P=ot(Math.round(p*1777+u*379)),E=new xe(u+x(z,-.14,.14),y*.49,p+x(z,-.14,.14));b(u,0,p,E.x,E.y,E.z,.16,.11);const U=k?6:5;for(let T=0;T<=U;T++){const Y=T*2*Math.PI/U+x(z,-.25,.25),Z=T===U?0:w*x(z,.36,.52),G=new xe(u+Math.cos(Y)*Z,y*(T===U?.87:x(z,.65,.78)),p+Math.sin(Y)*Z);b(E.x,E.y,E.z,G.x,G.y,G.z,.084,.043);for(let j=0;j<6;j++){const H=Y+j*2.4,$=w*x(z,.11,.27),m=G.clone().add(new xe($*Math.cos(H),w*x(z,-.025,.21),$*Math.sin(H)));b(G.x,G.y,G.z,m.x,m.y,m.z,.034,.012);const M=w*x(z,.14,.21);I(m.x,m.y,m.z,M*.82,.84);for(let L=0;L<18;L++){const R=L*2.4+H,q=(L+.5)/9-1,J=Math.sqrt(1-q*q),me=new xe(Math.cos(R)*J,q*.84,Math.sin(R)*J).multiplyScalar(M),ke=m.clone().addScaledVector(me,.53),Ae=m.clone().add(me);b(ke.x,ke.y,ke.z,Ae.x,Ae.y,Ae.z,.011,.004);for(let ze=0;ze<Math.ceil(6+6*Re);ze++){const Be=Ae.clone().lerp(ke,P()*.42);qe(i,Be.x,Be.y,Be.z,x(P,.55,2.25),Math.PI/2-R+x(P,-1.35,1.35),x(P,-.75,.75),x(P,.1,.18),tt(P,j%3===0?2:0))}}}}de.push({x:u,z:p,r:.3}),Ne.push({x:u,z:p,kind:"cicada"})},Ce=(u,p,y)=>{const w=u+x(s,-.4,.4),k=p+x(s,-.4,.4);b(u,0,p,w,y,k,.26,.2,ve),b(w,y-.6,k,w,y+.15,k,.3,.34,ve);const z=26;for(let P=0;P<z;P++){const E=P%3===0,U=E?x(s,.35,.75):x(s,-.45,.1),T=P*2.399+s()*.25;qe(d,w,y+(E?.12:0),k,U,T,x(s,-.15,.15),(E?.75:1)*x(s,.9,1.15),tt(s,2))}de.push({x:u,z:p,r:.35})},Oe=(u,p,y)=>{b(u,0,p,u,y*.3,p,.12,.1);const w=new gt(.06,.5,y-.7,10,6),k=w.getAttribute("position");for(let P=0;P<k.count;P++){const E=k.getY(P)/(y-.7)+.5,U=Math.sin(Math.min(1,(1-E)*1.25)*Math.PI*.5)*.5+.04,T=Math.atan2(k.getZ(P),k.getX(P)),Y=U*(.9+.15*Math.sin(T*5+E*9));k.setXYZ(P,Math.cos(T)*Y,k.getY(P),Math.sin(T)*Y)}w.computeVertexNormals(),w.translate(u,.7+(y-.7)/2,p),_.push(w);const z=Math.round(1700*Re);for(let P=0;P<z;P++){const E=s(),U=.6+E*(y-.6),T=.55*Math.sin(Math.min(1,(1-E)*1.25)*Math.PI*.5)*(.85+.25*s())+.05,Y=s()*Math.PI*2;qe(l,u+Math.cos(Y)*T,U,p+Math.sin(Y)*T,x(s,-1.2,0),Y+Math.PI/2,x(s,-.5,.5),x(s,.13,.18),tt(s,1))}};be(-149.3,37,4.6,2.6,!0),be(-147.2,42.8,4.2,2.4,!0),be(-168.46,11.7,6,3.4,!1),be(-163,15.9,5.2,3,!1),be(-175.35,7,4.4,3,!0),be(-157.2,61.8,4,2.2,!0),be(-139,47,5,3,!1),be(-166.5,79.7,4.2,2.4,!0);for(const[u,p,y]of[[-188.4,75.6,9],[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])Ce(u,p,y);for(const[u,p,y]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])Oe(u,p,y);const O=(u,p,y)=>{for(let k=0;k<34;k++){const z=k/34,P=.15+z*1.15,E=new ae(x(s,.1,.14),x(s,.2,.25),x(s,.15,.19));qe(S,u,.04,p,-P,k*2.399+s()*.2,0,y*(1.05-z*.45)*x(s,.9,1.1),E)}de.push({x:u,z:p,r:.35*y+.2})},Q=(u,p,y=1)=>{for(let w=0;w<12;w++){const k=s()*6.3,z=x(s,.1,.6);b(u,0,p,u+Math.sin(k)*Math.sin(z)*.5*y,Math.cos(z)*.5*y,p+Math.cos(k)*Math.sin(z)*.5*y,.012*y,.01*y),qe(S,u+Math.sin(k)*Math.sin(z)*.5*y,Math.cos(z)*.5*y,p+Math.cos(k)*Math.sin(z)*.5*y,-z-.2,k,x(s,-.3,.3),x(s,.5,.75)*y,tt(s,0))}for(let w=0;w<4;w++)qe(h,u+x(s,-.25,.25),x(s,.85,1.1)*y,p+x(s,-.25,.25),0,s()*6,1.4,.06,new ae(.8,.28,.03));de.push({x:u,z:p,r:.4})};Ce(-169.9,11.6,5.4),Ce(-169.7,28.4,4.3),Q(-178.87,26.5,2.4),Q(-178.15,26.19,2.1),Q(-172.2,28.4),O(-178,28.1,.75),O(-183.1,12.5,.9),O(-169.4,12.2,.7);const g=(u,p,y,w,k,z)=>{const P=Math.hypot(y-u,w-p),E=(y-u)/P,U=(w-p)/P,T=new c0(P,k-.08,z-.1);T.rotateY(-Math.atan2(U,E)),T.translate((u+y)/2,(k-.08)/2,(p+w)/2),_.push(T);const Y=Math.round(P*z*260*Re);for(let Z=0;Z<Y;Z++){const G=x(s,0,P),j=s();let H=x(s,-.5,.5)*z,$=x(s,.05,k);j<.4?$=k+x(s,-.04,.02):H=(j<.7?-.5:.5)*z+x(s,-.03,.03),qe(l,u+E*G-U*H,$,p+U*G+E*H,x(s,-1.5,1.5),s()*6.3,x(s,-1,1),.07*x(s,.8,1.2),tt(s,1))}for(let Z=.3;Z<P;Z+=.6)de.push({x:u+E*Z,z:p+U*Z,r:z*.5+.05})};for(const[u,p,y]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){g(...X(Ze,u,1.23),...X(Ze,p,1.23),y,.59);for(let w=u+.28;w<p;w+=.47){const[k,z]=X(Ze,w,1.11);K(k,y-.1,z,.24,95,0,i,.072,{col:()=>new ae(.36,.45,.84),frac:.24,sc:h,size:.043})}}for(const u of[-1,1]){const p=X(Ue,-.3,u*1.6),y=X(Ue,-3.7,u*1.6);g(...p,...y,u>0?1.1:.74,.68)}g(le.x0+.6,le.z1-.55,le.x1-2.2,le.z1-.55,.85,.7),g(le.x0+.5,le.z0+.8,le.x0+.5,le.z1-2.6,.95,.7),g(le.x0+1.2,le.z0+.5,le.x1-3,le.z0+.5,.8,.6);{const u=Math.round(9e3*Re);for(let p=0;p<u;p++){const y=x(s,le.x0+.9,le.x1-.3),w=x(s,le.z0+.9,le.z1-1);if(Z0(y,w))continue;const k=new ae(x(s,.05,.1),x(s,.12,.2),x(s,.025,.045));qe(W,y,0,w,x(s,-.35,.35),s()*6.3,x(s,-.3,.3),x(s,.06,.11),k)}}for(const u of ko.trees.slice(1)){const[p,y]=u.point;b(p,0,y,p,u.trunk+.54,y,.065,.04),K(p,u.trunk+u.crownHeight/2,y,u.crown/2,960,1,i,.076),de.push({x:p,z:y,r:.15})}for(const u of Rt.cypresses)Oe(u.at[0],u.at[1],u.height);for(const u of d0.planters){const p=(u.o[0]+u.o[1])/2;g(...X(vt,u.s[0],p),...X(vt,u.s[1],p),u.planting.height,.34);for(let y=u.s[0]+.2;y<u.s[1];y+=.37){const[w,k]=X(vt,y,p);K(w,x(ue,1.14,1.38),k,.245,126,0,i,.068,{col:()=>new ae(.85,.15,.025),frac:.12,sc:h,size:.044})}}for(const u of F0){const[p,y,w,k]=u;for(let z=0;z<3800*Re;z++){const P=s(),E=s(),U=T=>(1-E)*(p[T]+(y[T]-p[T])*P)+E*(k[T]+(w[T]-k[T])*P);qe(W,U(0),.098,U(1),x(s,-.38,.38),s()*6.28,0,x(s,.035,.076),tt(s,2))}}for(const u of[-1,1]){const[p,y]=X(We,-1.55,u*1.34);for(let z=0;z<24;z++)qe(c,p,ge+.08,y,-x(ue,.14,.83),z*2.4,0,x(ue,.65,1.42),tt(ue,0));const[w,k]=X(We,Je-1.65,u*.83);ce.obox(w,k,1,0,.013,.013,2.82,3.46),K(w,2.78,k,.36,325,1,i,.075);for(let z=0;z<6;z++){const P=z*2.39;for(let E=0;E<11;E++)qe(i,w+Math.cos(P)*.22,2.73-E*.05,k+Math.sin(P)*.22,2.1,P+E,0,.135,tt(ue,0))}}for(const u of[-1,1])g(...X(bt,3.78,1.4*u),...X(bt,13.52,1.4*u),u>0?1.73:1.31,.53);Ce(-122.57,81.95,7.1),be(-138.07,82.45,4.3,2.2,!0),be(-142.07,86.45,5.7,3.4,!1),be(-139.07,98.45,5.5,2.6,!1),be(-126.07,103.95,5.8,3.45,!1);for(const[u,p]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])Q(u,p,2.6);g(-138.64,90.42,-134.84,98.71,1.44,.8);for(let u=0;u<32;u++){const p=u/32,y=-138.39+p*3.68,w=90.36+p*8.22;K(y,x(ue,1.27,1.48),w,x(ue,.21,.32),90,1,i,.085,{col:()=>new ae(.71,.024,.04),frac:.085,sc:h,size:.057})}g(-134.96,98.59,-136.61,99.59,1.42,.66);for(let u=0;u<9;u++)K(-134.95-u*.2,1.37,98.66+u*.12,.235,80,1,i,.08,{col:()=>new ae(.71,.024,.04),frac:.09,sc:h,size:.055});g(-135.95,83.3,-125,82.1,1.15,.65),g(-124.9,82.1,-118.3,83.5,1.14,.69),g(-118.2,86.22,-117.1,93.57,1.04,.85),g(-118.6,94.7,-127.7,100.67,.87,.62);for(const[u,p]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])Q(u,p,2.38);be(-112.4,84.9,5.7,3.3,!1),Ce(-111.8,89.3,8.7),Oe(-115.2,86.8,5.4),be(-153.9,112.1,5.7,3.1,!1),g(-156.2,114.4,-149.4,113.6,1.6,.88);const D=[i.build("leaves"),l.build("hedge-leaves"),c.build("big-leaves"),f.build("bougainvillea"),h.build("flowers"),v.build("fan-palms"),d.build("feather-palms"),S.build("blades"),W.build("lawn-tufts"),V.build("fallen-petals"),B.build("dry-leaves"),te.build("herbs")];if(ce.vertexCount){const u=new Fe(ce.build(),o.ironBlack);u.castShadow=!0,u.receiveShadow=!0,n.add(u)}for(const u of D)u&&n.add(u);const N=(u,p,y)=>{if(!u.length)return;const w=Vt(u),k=new Fe(w,p);k.castShadow=!0,k.receiveShadow=!0,k.name=y,n.add(k)};return N(pe,o.bark,"trunks"),N(ve,o.palmBark,"palm-trunks"),N(ie,o.foliageCore,"hedge-cores"),N(_,o.foliageCore,"foliage-cores"),N(C,o.soilMound,"soil-mounds"),{group:n,obstacles:de,emitters:Ne}}function Vt(o){const t=[],e=[],a=[],r=[];for(const s of o){const i=(s.index,s),l=t.length/3,c=i.getAttribute("position"),f=i.getAttribute("normal"),h=i.getAttribute("uv");for(let v=0;v<c.count;v++)t.push(c.getX(v),c.getY(v),c.getZ(v)),f?e.push(f.getX(v),f.getY(v),f.getZ(v)):e.push(0,1,0),h?a.push(h.getX(v),h.getY(v)):a.push(0,0);if(i.index)for(let v=0;v<i.index.count;v++)r.push(i.index.getX(v)+l);else for(let v=0;v<c.count;v++)r.push(l+v);s.dispose()}const n=new Pt;return n.setAttribute("position",new Ve(t,3)),n.setAttribute("normal",new Ve(e,3)),n.setAttribute("uv",new Ve(a,2)),n.setIndex(t.length/3>65535?new e1(r,1):new t1(r,1)),n.computeBoundingSphere(),n}let h0=[],R0=[];function Oo(o,t,e,a,r=28){const n=new s1(o.map(([s,i])=>new rt(s,i)),r);return n.translate(t,e,a),n}function oo(o,t,e=0){for(const a of ut)if(Lt(a,o,t).d<=a.hw+e)return!0;for(const a of Qe)if(st(a,o,t,e))return!0;return o>le.x0-e&&o<le.x1+e&&t>le.z0-e&&t<le.z1+e}function ua(){const o=[];for(const e of ut)for(const a of Us(e,e.front))o.push([it(a)]);o.push([it(wt(Se,-2.6,at+.01,-fe-.3,fe+.3))]);for(const{side:e,bays:a}of wo)for(const r of a)o.push([it(wt(Se,r-$t/2-.04,r+$t/2+.04,e*(fe+.25),e*(fe+E0+.12)))]);o.push([it(wt(Se,Le.a0,Le.a1,-Le.hw,Le.hw))]),o.push([it(wt(Se,Ke.a0-.01,Ke.a1+.3,-1.7-.32,Ke.hw+.32))]),o.push([it(wt(je,-1,$e+1.05,-De-.3,De+.3))]),o.push([it([[le.x0,le.z0],[le.x1,le.z0],[le.x1,le.z1],[le.x0,le.z1]])]);for(const e of F0)o.push([it(e)]);o.push([it(vo)]),o.push([it(wt(L0,-.4,4.55,-.6,.6))]),o.push([it(wt(We,-1.2,Je+1.3,-1.65,1.65))]);const t=[];for(let e=0;e<20;e++)t.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return o.push([it(t)]),o}function it(o){const t=o.map(r=>[r[0],r[1]]),e=t[0],a=t[t.length-1];return(e[0]!==a[0]||e[1]!==a[1])&&t.push([e[0],e[1]]),t}function Ho(o,t,e){for(const a of o){if(!Dt(t,e,a[0]))continue;let r=!1;for(let n=1;n<a.length;n++)Dt(t,e,a[n])&&(r=!0);if(!r)return!0}return!1}function Ot(o){return(t,e,a,r,n,s,i)=>{const l=(e+a)/2,c=(r+n)/2,f=o.p[0]+o.d[0]*l+o.n[0]*c,h=o.p[1]+o.d[1]*l+o.n[1]*c;t.obox(f,h,o.d[0],o.d[1],Math.abs(a-e),Math.abs(n-r),s,i)}}function ha(o,t,e,a,r,n){const s=(d,S)=>[t.p[0]+t.d[0]*d+t.n[0]*S,t.p[1]+t.d[1]*d+t.n[1]*S],i=s(e,.02),l=s(a,.02),c=s(a,n),f=s(e,n),h=r-n*.38;o.awning.quad([i[0],r,i[1]],[f[0],h,f[1]],[c[0],h,c[1]],[l[0],r,l[1]]),o.awning.quad([f[0],h,f[1]],[f[0],h-.2,f[1]],[c[0],h-.2,c[1]],[c[0],h,c[1]]);const v=Ot(t);for(const d of[e+.05,a-.05])v(o.ironB,d-.01,d+.01,0,n,h-.02,h)}function fa(o,t,e,a,r){const n=Ot(t),s=r/2;Ct(o,n,e,.85,a+.1,a+2.15),n(o.timberDark,e-s,e+s,0,.95,a-.12,a);for(const S of[e-s+.1,e,e+s-.1])n(o.timberDark,S-.05,S+.05,0,.85,a-.3,a-.12);n(o.timber,e-s,e+s,.88,.95,a+.95,a+1);for(let S=e-s+.04;S<=e+s-.03;S+=.12)n(o.ironB,S-.009,S+.009,.9,.92,a,a+.95);for(const S of[-1,1]){n(o.timber,e+S*s-.035,e+S*s+.035,0,.95,a+.95,a+1);for(let W=.08;W<.9;W+=.12)n(o.ironB,e+S*s-.009,e+S*s+.009,W-.009,W+.009,a,a+.95)}const i=(S,W)=>[t.p[0]+t.d[0]*S+t.n[0]*W,t.p[1]+t.d[1]*S+t.n[1]*W],l=a+2.55,c=i(e-s-.15,0),f=i(e+s+.15,0),h=i(e+s+.15,1.15),v=i(e-s-.15,1.15),d=Math.hypot(1.15,.42);o.roof.quadUV([v[0],l-.42,v[1]],[h[0],l-.42,h[1]],[f[0],l,f[1]],[c[0],l,c[1]],[0,0],[r+.3,0],[r+.3,d],[0,d]),o.soffit.quad([c[0],l-.05,c[1]],[f[0],l-.05,f[1]],[h[0],l-.46,h[1]],[v[0],l-.46,v[1]]),n(o.terra,e-s-.15,e+s+.15,1.08,1.15,l-.5,l-.42);for(const S of[-1,1])n(o.timberDark,e+S*(s+.05)-.05,e+S*(s+.05)+.05,0,1.05,l-.5,l-.42),n(o.timberDark,e+S*(s+.05)-.04,e+S*(s+.05)+.04,0,.08,l-1.1,l-.42)}function H0(o,t,e,a){const r=a-.51,[n,s]=X(t,e,0);for(const i of[-.077,.077])for(const l of[-.077,.077])re(o.ironB,t,e+i-.006,e+i+.006,l-.006,l+.006,r,r+.245);re(o.pane,t,e-.074,e+.074,-.074,.074,r,r+.245),re(o.ironB,t,e-.09,e+.09,-.09,.09,r-.012,r+.01),h0.push(Oo([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],n,r+.245,s)),h0.push(Oo([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],n,r-.07,s))}function Bo(o,t,e,a,r,n,s,i){const l=[t.d[0]*Math.cos(s)*i+t.n[0]*Math.sin(s),t.d[1]*Math.cos(s)*i+t.n[1]*Math.sin(s)],c=t.p[0]+t.d[0]*e+t.n[0]*.03,f=t.p[1]+t.d[1]*e+t.n[1]*.03,h=c+l[0]*(a/2),v=f+l[1]*(a/2),d=[l[0]*i,l[1]*i];o.timber.obox(h,v,d[0],d[1],a,.035,r,r+.06),o.timber.obox(h,v,d[0],d[1],a,.035,n-.06,n);for(const S of[-1,1])o.timber.obox(h+l[0]*S*(a/2-.025),v+l[1]*S*(a/2-.025),d[0],d[1],.05,.035,r,n);for(let S=r+.08;S<n-.08;S+=.055)o.timber.obox(h,v,d[0],d[1],a-.08,.026,S,S+.035)}function ct(o,t,e,a,r,n,s,i=o.timber){t(i,e,e+.05,s,s+.035,r,n),t(i,a-.05,a,s,s+.035,r,n),t(i,e,a,s,s+.035,r,r+.06),t(i,e,a,s,s+.035,n-.06,n);for(let c=r+.08;c<n-.08;c+=.055)t(i,e+.04,a-.04,s+.005,s+.035-.004,c,c+.035)}function so(o,t,e,a,r,n,s){const i=a/2+.06,l=.016;for(let c=e-i+.05;c<=e+i-.04;c+=.105)t(o.ironG,c-l/2,c+l/2,s-l,s,r-.02,n+.02);for(const c of[r+.05,(r+n)/2,n-.05])t(o.ironG,e-i,e+i,s-l*1.4,s+.004,c-.012,c+.012),t(o.ironG,e-i-.01,e-i+.01,.01,s,c-.01,c+.01),t(o.ironG,e+i-.01,e+i+.01,.01,s,c-.01,c+.01);for(let c=r+.2;c<n-.1;c+=.3)t(o.ironG,e-i-.008,e-i+.008,.02,s,c-.008,c+.008),t(o.ironG,e+i-.008,e+i+.008,.02,s,c-.008,c+.008);t(o.painted,e-i-.08,e+i+.08,0,s+.07,n+.03,n+.1),t(o.painted,e-i-.04,e+i+.04,0,s+.04,n+.1,n+.15),t(o.terra,e-i-.05,e+i+.05,0,s+.05,r-.1,r-.03)}let ao=[];function d1(o,t,e,a){o({obox:(n,s,i,l,c,f,h)=>ao.push([n,s,h,a])},t-.01,t+.01,0,.002,e,e+.01)}function Ct(o,t,e,a,r,n){const s=a/2;d1(t,e,r-.11,s+.08);const i=.17;t(o.glass,e-s,e+s,-.02,.006,r,n),t(o.painted,e-s-.12,e-s,0,i,r-.02,n+.12),t(o.painted,e+s,e+s+.12,0,i,r-.02,n+.12),t(o.painted,e-s-.12,e+s+.12,0,i,n,n+.12),t(o.painted,e-s-.17,e+s+.17,0,i-.03,n+.12,n+.17),t(o.timberDark,e-.02,e+.02,0,.02,r,n),t(o.timberDark,e-s,e+s,0,.02,r+(n-r)*.62,r+(n-r)*.62+.04),t(o.terra,e-s-.14,e+s+.14,0,i+.07,r-.06,r),t(o.painted,e-s-.1,e+s+.1,0,i-.02,r-.11,r-.06)}function da(o,t,e,a,r){const n=a/2,s=2.12,i=r()<.7?o.timber:o.timberDark;t(i,e-n,e+n,-.04,0,0,s);const l=a>1.15?2:1,c=a/l;for(let f=0;f<l;f++){const h=e-n+f*c;for(let v=0;v<3;v++){const d=.18+v*.64;t(i,h+.09,h+c-.09,0,.022,d,d+.52)}t(o.ironB,h+c*(f===0?.85:.15)-.015,h+c*(f===0?.85:.15)+.015,0,.06,1,1.06)}t(o.timberDark,e-n-.09,e-n,-.04,.1,0,s+.09),t(o.timberDark,e+n,e+n+.09,-.04,.1,0,s+.09),t(o.timberDark,e-n-.09,e+n+.09,-.04,.1,s,s+.09),t(o.painted,e-n-.24,e-n-.09,0,.2,0,s+.24),t(o.painted,e+n+.09,e+n+.24,0,.2,0,s+.24),t(o.painted,e-n-.24,e+n+.24,0,.2,s+.09,s+.24),t(o.terra,e-n-.05,e+n+.05,0,.34,0,.11),t(o.ceramic,e+n+.32,e+n+.54,0,.015,1.55,1.72),t(o.coir,e-n+.08,e+n-.08,.36,.86,0,.018),t(o.timberDark,e-n+.06,e+n-.06,.34,.36,0,.02),t(o.painted,e-n-.4,e-n-.32,0,.025,1.18,1.28),t(o.painted,e-n-.385,e-n-.335,0,.012,1.28,2.2),r()<.55&&(t(o.ironG,e+n+.3,e+n+.58,0,.1,1,1.32),d1(t,e+n+.44,1,.13),t(o.ironB,e+n+.34,e+n+.54,.1,.106,1.24,1.26))}function p1(o,t,e,a){t(o.painted,e-.13,e+.13,0,.03,a-.08,a+.08);for(let r=-2;r<=2;r++)t(o.ironB,e-.1,e+.1,0,.035,a+r*.028-.006,a+r*.028+.006)}function no(o,t,e,a){t(o.painted,e-.045,e+.045,.04,.13,.12,a-.15);for(let r=.6;r<a-.3;r+=1.2)t(o.ironB,e-.06,e+.06,0,.05,r,r+.03);t(o.painted,e-.05,e+.12,.04,.16,0,.14),t(o.painted,e-.11,e+.11,0,.2,a-.22,a-.12),t(o.painted,e+.16,e+.42,0,.09,.55,.88)}function pa(o,t,e){const a=Ot(t),r=t.len;if(r<2.4)return;const n=Math.max(1,Math.floor((r-.6)/2.7)),s=r/n,i=t.H>4.5;for(let l=0;l<n;l++){const c=s*(l+.5),f=e();f<.62?(Ct(o,a,c,.8,1,2),e()<.55?(ct(o,a,c-.41,c-.01,1.01,1.99,.03,o.shutterG),ct(o,a,c+.01,c+.41,1.01,1.99,.03,o.shutterG)):(ct(o,a,c-.98,c-.56,1.01,1.99,0,o.shutterG),ct(o,a,c+.56,c+.98,1.01,1.99,0,o.shutterG))):f<.8&&(Ct(o,a,c,.5,1.45,1.95),so(o,a,c,.5,1.45,1.95,.1)),i&&e()<.85&&(Ct(o,a,c,.8,3.55,4.75),e()<.5?(ct(o,a,c-.98,c-.56,3.56,4.74,0,o.shutterG),ct(o,a,c+.56,c+.98,3.56,4.74,0,o.shutterG)):(ct(o,a,c-.41,c-.01,3.56,4.74,.03,o.timber),ct(o,a,c+.01,c+.41,3.56,4.74,.03,o.timber))),e()<.3&&p1(o,a,c+.9,.3)}r>3&&e()<.6&&no(o,a,r-.25,t.H)}function va(o,t,e,a,r){o.stucco.obox(t,e,1,0,.6,.48,a,a+r),o.painted.obox(t,e,1,0,.7,.58,a+r,a+r+.06);for(const n of[-1,1])o.painted.obox(t+n*.24,e,1,0,.1,.4,a+r+.06,a+r+.3);o.terra.obox(t,e,1,0,.8,.66,a+r+.3,a+r+.36),o.roof.obox(t,e,1,0,.74,.6,a+r+.36,a+r+.44)}function ma(o,t,e,a){Ct(o,t,e,.85,a+.1,a+2.15),t(o.painted,e-.85,e+.85,0,.55,a-.1,a),t(o.ironB,e-.85,e+.85,.5,.54,a+.92,a+.96);for(let r=e-.82;r<=e+.83;r+=.11)t(o.ironB,r-.007,r+.007,.515,.53,a,a+.93);t(o.ironB,e-.86,e-.84,0,.54,a+.92,a+.96),t(o.ironB,e+.84,e+.86,0,.54,a+.92,a+.96)}function v1(o,t,e,a,r,n){t(o.ironB,e-.015,e+.015,0,.26,a+.33,a+.36),t(o.ironB,e-.04,e+.04,0,.02,a+.2,a+.42),t(o.lantern,e-.07,e+.07,.17,.31,a,a+.28),t(o.ironB,e-.095,e+.095,.145,.335,a+.28,a+.33),t(o.ironB,e-.05,e+.05,.19,.29,a+.33,a+.38),t(o.ironB,e-.08,e+.08,.16,.32,a-.04,a);const s=n.p[0]+n.d[0]*e+n.n[0]*.24,i=n.p[1]+n.d[1]*e+n.n[1]*.24;r.push({x:s,y:a+.14,z:i,hanging:!1})}function ga(o,t,e,a){const r=Ot(t),n=t.len;if(n<1.4)return;const s=Math.max(1,Math.floor((n-.6)/2.5)),i=n/s,l=t.H>4.5;for(let c=0;c<s;c++){const f=i*(c+.5),h=e();if(h<.42?(Ct(o,r,f,.95,.85,1.95),e()<.6&&(ct(o,r,f-.46,f-.01,.86,1.94,.008),ct(o,r,f+.01,f+.46,.86,1.94,.008)),so(o,r,f,.95,.85,1.95,.26),e()<.5&&p1(o,r,f+.85,.32)):h<.62?da(o,r,f,e()<.5?1:1.4,e):h<.78&&(Ct(o,r,f,.6,1.25,1.85),so(o,r,f,.6,1.25,1.85,.12)),t.kind==="pool"&&h<.78&&e()<.6&&ha(o,t,f-Math.min(1,i*.42),f+Math.min(1,i*.42),2.45,1.15),l&&t.kind==="pool"&&e()<.5)fa(o,t,f,3.3,Math.min(1.9,i*.8));else if(l){const v=e();if(v<.55){Ct(o,r,f,.9,3.55,4.85);const d=Yo(e)*1.3+.15,S=Yo(e)*1.3+.15;Bo(o,t,f-.58,.46,3.55,4.85,Math.PI-d,1),Bo(o,t,f+.58,.46,3.55,4.85,S,1)}else v<.75?ma(o,r,f,3.3):v<.85&&(Ct(o,r,f,.9,3.55,4.85),ct(o,r,f-.46,f-.01,3.56,4.84,.06),ct(o,r,f+.01,f+.46,3.56,4.84,.06))}c%3===1&&e()<.7&&v1(o,r,Math.min(n-.3,f+i*.5),2.25,a,t)}n>3&&e()<.75&&no(o,r,.25,t.H),n>7&&e()<.5&&no(o,r,n-.25,t.H)}function Yo(o){return o()}function wa(o,t){const e=Ot(t);e(o.stucco,-.02,t.len+.02,-.22,0,t.H,t.H+.55),e(o.painted,-.04,t.len+.04,-.25,.04,t.H+.55,t.H+.62)}function P0(o,t,e=1){const r=Math.max(.7,Math.min(2.2,e)),n=(.55+r)*.4,s=t.H-.06,i=(S,W)=>[t.p[0]+t.d[0]*S+t.n[0]*W,t.p[1]+t.d[1]*S+t.n[1]*W],l=i(-.05,.55),c=i(t.len+.05,.55),f=i(t.len+.05,-r),h=i(-.05,-r),v=Math.hypot(.55+r,n);o.roof.quadUV([l[0],s,l[1]],[c[0],s,c[1]],[f[0],s+n,f[1]],[h[0],s+n,h[1]],[0,0],[t.len+.1,0],[t.len+.1,v],[0,v]),o.soffit.quad([c[0],s-.05,c[1]],[l[0],s-.05,l[1]],[h[0],s+n-.05,h[1]],[f[0],s+n-.05,f[1]]),o.soffit.quad([l[0],s-.05,l[1]],[c[0],s-.05,c[1]],[f[0],s+n-.05,f[1]],[h[0],s+n-.05,h[1]]);const d=Ot(t);for(let S=.18;S<t.len-.1;S+=.5)d(o.timberDark,S-.04,S+.04,0,.55-.12,s-.13,s-.05);d(o.timberDark,-.05,t.len+.05,.55-.08,.55-.02,s-.12,s-.02),d(o.eaveClay,-.05,t.len+.05,.55-.05,.55+.035,s-.025,s+.06);{const[S,W]=[t.p[0]+t.n[0]*.5800000000000001,t.p[1]+t.n[1]*.5800000000000001];for(let _=.1;_<0;_+=.21){const C=new gt(.036,.04,.05,12,1,!1);C.rotateX(Math.PI/2),C.rotateY(Math.atan2(t.n[0],t.n[1])),C.translate(S+t.d[0]*_-t.n[0]*.028,s+.018,W+t.d[1]*_-t.n[1]*.028),R0.push(C)}}d(o.stucco,-.05,t.len+.05,-r-.14,-r+.02,t.H-.1,s+n),d(o.terra,-.06,t.len+.06,-r-.12,-r+.1,s+n-.02,s+n+.07),d(o.terra,-.06,t.len+.06,-r-.08,-r+.06,s+n+.07,s+n+.12);for(const S of[-.05,t.len+.05]){const W=i(S,.55),_=i(S,-r);o.stucco.quad([W[0],s-.05,W[1]],[_[0],s-.05,_[1]],[_[0],s+n-.03,_[1]],[W[0],s-.03,W[1]]),o.stucco.quad([W[0],s-.03,W[1]],[_[0],s+n-.03,_[1]],[_[0],s-.05,_[1]],[W[0],s-.05,W[1]])}}function Xt(o,t,e,a,r,n,s,i){const l=new r0;l.moveTo(-e,a),l.lineTo(-n,a),l.lineTo(-n,s),l.absarc(0,s,n,Math.PI,0,!0),l.lineTo(n,a),l.lineTo(e,a),l.lineTo(e,r),l.lineTo(-e,r),l.lineTo(-e,a);const c=new i0(l,{depth:i,bevelEnabled:!1,curveSegments:28}),[f,h]=X(o,t,0),v=new yt().makeBasis(new xe(o.az,0,-o.ax),new xe(0,1,0),new xe(o.ax,0,o.az));return v.setPosition(f,0,h),c.applyMatrix4(v),c}function re(o,t,e,a,r,n,s,i){const[l,c]=X(t,(e+a)/2,(r+n)/2);o.obox(l,c,t.ax,t.az,a-e,n-r,s,i)}function xa(o){const t=new Jt;t.name="architecture";const e={stucco:new Ge,painted:new Ge,glass:new Ge,timber:new Ge,timberDark:new Ge,ironG:new Ge,ironB:new Ge,terra:new Ge,eaveClay:new Ge,roof:new Ge,lantern:new Ge,ceramic:new Ge,rubber:new Ge,soffit:new Ge,pane:new Ge,awning:new Ge,shutterG:new Ge,coir:new Ge,hose:new Ge},a=[],r=[],n=[],s=[],i=et(ht.origin,ht.along),l=[];h0=[],R0=[],ao=[];const c=ua(),f=Ro.filter(g=>!g.passage||g.passage==="Calle Elena covered walkway").map(g=>[it(g.ring),...g.holes.map(it)]);let h=[];try{h=Mo.difference(Mo.union(f[0],...f.slice(1)),...c)}catch(g){console.warn("pilot: clipping failed",g),h=f.map(D=>D)}const v=(g,D)=>{for(const N of Ro)if(Dt(g,D,N.ring)){const u=Yt(N.id)/4294967296;return N.floors>=2?5.75+u*.5:N.floors===1?3.15+u*.3:2.6}return 5.9};for(const g of h){const D=g[0];if(Math.abs(N0(D))<1.5)continue;let N=0,u=0;for(const k of D)N+=k[0],u+=k[1];N/=D.length,u/=D.length;let p=v(N,u);if(!Dt(N,u,D)){const k=D[0],z=D[1];p=v((k[0]+z[0])/2+.01,(k[1]+z[1])/2+.01)}e.stucco.seed=Yt(String(N.toFixed(1)))%997/997;const y=ot(Yt(N.toFixed(1)+"/"+u.toFixed(1)))()<.62,w=g.map((k,z)=>{const P=k.slice(0,-1),E=N0(P);return(z===0?E>0:E<0)?P:P.slice().reverse()});for(const k of w)for(let z=0;z<k.length;z++){const P=k[z],E=k[(z+1)%k.length],U=E[0]-P[0],T=E[1]-P[1],Y=Math.hypot(U,T);if(Y<.05)continue;const Z=[U/Y,T/Y],G=[Z[1],-Z[0]];e.stucco.quad([E[0],-.02,E[1]],[P[0],-.02,P[1]],[P[0],p,P[1]],[E[0],p,E[1]],0,-.02);const j=(P[0]+E[0])/2+G[0]*.5,H=(P[1]+E[1])/2+G[1]*.5;let $="back";for(const R of ut)Lt(R,j,H).d<R.front+.6&&($="lane");j>le.x0&&j<le.x1&&H>le.z0&&H<le.z1&&($="pool");{const R=H>68?J0:$0,q=R[0]-j,J=R[1]-H,me=Math.hypot(q,J);$==="back"&&me<30&&(q*G[0]+J*G[1])/me>.55&&Y>2.5&&($="pool")}const m=st(Qe[0],j,H,.6)||st(Qe[1],j,H,.8)||st(Qe[3],j,H,.8);m&&($="back");const M={p:P,d:Z,n:G,len:Y,H:p,kind:$};let L=.2;{const R=(P[0]+E[0])/2,q=(P[1]+E[1])/2;for(;L<8&&Dt(R-G[0]*L,q-G[1]*L,D);)L+=.2}if($==="back"&&!m&&k===w[0]&&Y>2.4){const R=(P[0]+E[0])/2+G[0]*1.6,q=(P[1]+E[1])/2+G[1]*1.6;let me=R>pt.x0-12&&R<pt.x1+12&&q>pt.z0-12&&q<pt.z1+12&&!Ho(h,R,q);for(const ke of Qe)st(ke,R,q,.6)&&(me=!1);me&&pa(e,M,ot(Yt("b"+P[0].toFixed(2)+","+P[1].toFixed(2))))}if($==="lane"||$==="pool"){const R=ot(Yt(P[0].toFixed(2)+","+P[1].toFixed(2)));ga(e,M,R,r),R()<.35&&Y>2&&n.push({p:P,q:E,n:G,top:Math.min(p,3.2)})}z<0||k!==w[0]||(y||$==="lane"||$==="pool"?Y>.8&&P0(e,M,L/2-.05):Y>.3&&wa(e,M))}if(y&&Math.abs(N0(D))>28&&Dt(N,u,D)){const k=ot(Yt("ch"+N.toFixed(1))),z=N+(k()-.5)*1.5,P=u+(k()-.5)*1.5;Dt(z,P,D)&&va(e,z,P,p-.1,1.7+k()*.5)}try{e.painted.horizontal(w[0],p,!0,void 0,w.slice(1))}catch{}}const d=Se,S=6.15,W=at;e.painted.horizontal(wt(d,0,W,-fe-.26,fe+.26),u0,!1),re(e.stucco,d,0,W,-fe-.3,fe+.3,u0,S);const{risers:_,rampLength:C,rampAcross:V}=nt.level;re(e.terra,d,_[2]+.04,W,-fe,V[0],0,he-.001),re(e.terra,d,nt.level.rampLength,W,V[0],fe,0,he-.001),re(e.terra,d,Le.a0,Le.a1,-Le.hw,Le.hw,0,he-.001);const B=he/_.length;for(let g=0;g<2;g++){const D=_[g];re(e.painted,d,D,_[g+1],-fe,V[0],0,(g+1)*B-.03),re(e.terra,d,D+.04,_[g+1],-fe,V[0],(g+1)*B-.03,(g+1)*B),re(e.painted,d,D,D+.04,-fe,V[0],(g+1)*B-.03,(g+1)*B+.004)}re(e.painted,d,_[2],_[2]+.04,-fe,V[0],0,he+.004);{const g=V[0],D=fe,N=X(d,0,g),u=X(d,0,D),p=X(d,C,g),y=X(d,C,D);e.rubber.quad([N[0],.005,N[1]],[u[0],.005,u[1]],[y[0],he,y[1]],[p[0],he,p[1]]),e.painted.quad([N[0],0,N[1]],[p[0],0,p[1]],[p[0],he,p[1]],[N[0],.005,N[1]])}const te=[];te.push(Xt(d,-.3,fe+.3,0,S,fe-.05,1.72,.3)),te.push(Xt(d,W-.3,fe+.3,he-.01,S,1.15,he+1.42,.32));for(const[g,D]of[[W-.36,W-.3],[W+.02,W+.08]])for(const N of[-1,1])re(e.painted,d,g,D,N*1.15,N*fe,he+1.37,he+1.45);for(const g of[-1,1])re(e.painted,d,W-.36,W+.08,g*1.15-.04,g*1.15+.04,he+1.37,he+1.45);for(const g of[-1,1])re(e.painted,d,-.36,-.28,g*(fe-.05),g*(fe+.3),1.67,1.75);const A=Le;re(e.stucco,d,A.a0,A.a1+.3,-A.hw-.3,-A.hw,0,3.4),re(e.stucco,d,A.a0,A.a1+.3,A.hw,A.hw+.3,0,3.4);const ce=Nt.opening/2+Nt.pierWidth/2,pe=he+Nt.height,ve=A.a1;for(const g of[-ce,0,ce]){const D=Nt.pierWidth/2;re(e.painted,d,ve-.13,ve+.13,g-D,g+D,he,pe),re(e.painted,d,ve-.17,ve+.17,g-D-.04,g+D+.04,pe-.12,pe)}re(e.painted,d,ve-.14,ve+.14,-A.hw,A.hw,pe,pe+Nt.headHeight);for(const g of[-1,1]){const D=g*ce/2,N=(ce-Nt.pierWidth)/2;for(let u=-4;u<=4;u++){const p=D+u*(N-.02)/4;re(e.ironG,d,ve-.02,ve+.02,p-.011,p+.011,he+.04,pe-.08)}for(const u of[.05,.95,1.84,2.05])re(e.ironG,d,ve-.034,ve+.034,D-N,D+N,he+u,he+u+.045)}const ie=Ke,de=he+2.25;for(const g of[-1,1]){re(e.stucco,d,ie.a0,ie.a1+.3,g*ie.hw,g*(ie.hw+.3),0,de),re(e.painted,d,ie.a0,ie.a1+.3,g*(ie.hw-.04),g*(ie.hw+.34),de,de+.07),re(e.painted,d,ie.a0+.3,ie.a1-.3,g*ie.path,g*(ie.path+.1),he,he+.16);const D=X(d,g>0?ie.a0+.4:ie.a1-.4,g*ie.hw),N=X(d,g>0?ie.a1-.4:ie.a0+.4,g*ie.hw);n.push({p:D,q:N,n:[-d.cx*g,-d.cz*g],top:de+.05});for(let u=ie.a0+.6;u<ie.a1-.4;u+=.6){const[p,y]=X(d,u,g*(ie.path+ie.hw)/2+g*.05);s.push({x:p,z:y,nx:d.cx*g,nz:d.cz*g,width:ie.hw-ie.path-.12,lane:"garden",s:u})}}re(e.terra,d,ie.a0,ie.a1+.3,-1.7,ie.hw,0,he-.001),re(e.painted,d,ie.a1,ie.a1+.2,-1.7,ie.hw,he,de),n.push({p:X(d,A.a0+.2,A.hw),q:X(d,A.a1-.2,A.hw),n:[-d.cx,-d.cz],top:3.4}),n.push({p:X(d,A.a1-.2,-A.hw),q:X(d,A.a0+.2,-A.hw),n:[d.cx,d.cz],top:3.4});const Ne=[],Re=(g,D,N,u)=>{const[p,y]=X(d,g,D);Ne.push(new Y0(u,14,10).translate(p,he+N,y))};for(const{side:g,along:D,width:N,height:u,bays:p}of wo){const y=(T,Y,Z,G,j,H,$)=>re(T,d,Y,Z,g*fe-Math.max(g*G,g*j),g*fe-Math.min(g*G,g*j),he+H,he+$),w=D-N/2,k=D+N/2,z=6.55,P=$t/2,E=p[0]-P,U=p[1]+P;for(const[T,Y]of[[0,E],[p[0]+P,w-.1],[k+.1,p[1]-P],[U,z-.44],[z+.44,W]])y(e.painted,T,Y,-E0-.06,0,-he,2.65);y(e.painted,E,U,-.025,.016,-.04,D0),y(e.painted,w-.1,k+.1,-.3,0,u+.08,2.65),e.painted.horizontal(wt(d,w-.1,k+.1,g*fe,g*(fe+.27)),he+u+.08,!1),y(e.terra,w-.1,k+.1,-.26,-.025,0,D0);for(const T of p){const Y=T-P,Z=T+P,G=E0,j=D0;y(e.terra,Y,Z,-G-.04,-.025,0,j);const H=new r0;H.moveTo(-P,2.1),H.quadraticCurveTo(0,2.32,P,2.1),H.lineTo(P,2.65),H.lineTo(-P,2.65),H.closePath();const $=new i0(H,{depth:G+.05,bevelEnabled:!1,curveSegments:18}),[m,M]=X(d,T,g*fe+Math.min(g,0)*(G+.05));$.applyMatrix4(new yt().makeBasis(new xe(d.ax,0,d.az),new xe(0,1,0),new xe(d.cx,0,d.cz)).setPosition(m,he,M));const L=new Fe($,o.painted);L.castShadow=L.receiveShadow=!0,t.add(L);const R=(q,J,me,ke,Ae,ze,Be)=>y(q,T+J,T+me,ke-G,Ae-G,j+ze,j+Be);R(e.timberDark,-P,P,-.07,-.015,0,2.14),R(e.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const q of[-1,1])R(e.timberDark,q*.438-.023,q*.438+.023,-.016,.036,0,2.045),R(e.timber,q*.373-.036,q*.373+.036,.007,.026,.02,1.98);for(const q of[.02,.82,1.9])R(e.timber,-.34,.34,.007,.026,q,q+.08);for(let q=0;q<6;q++){const J=-.33+q*.11;R(e.timberDark,J,J+.106,.008,.017,.1,1.9)}R(e.glass,-.117,.117,.017,.02,1.23,1.49);for(const q of[-.11,0,.11])R(e.ironG,q-.01,q+.01,.021,.047,1.18,1.54),R(e.ironG,-.18,.18,.04,.059,1.35+q,1.37+q);Re(T-.32,g*(fe+G-.05),j+.86,.034),y(e.painted,T-.37,T+.37,-.82,-.14,j,j+.004);for(let q=0;q<9;q++){const J=T-.32+.08*q;y(e.ceramic,J-.026,J+.026,-.207,-.155,j+.004,j+.006)}for(const q of[-1,1])for(let J=0;J<7;J++){const me=T+q*.327,ke=-.28-J*.08;y(e.ceramic,me-.026,me+.026,ke,ke+.05,j+.004,j+.006)}y(e.coir,T-.29,T+.29,-.81,-.22,j+.004,j+.019),y(e.painted,Y,Y+.022,-.46,-.38,1.16,1.25)}y(e.timberDark,w-.1,k+.1,-.25,-.19,0,u+.08);for(const T of[w,D]){const Y=T+N/2;y(e.timberDark,T+.004,Y-.004,-.19,-.16,.02,u);for(const[Z,G]of[[.12,.79],[.9,u-.1]]){for(const[j,H]of[[0,.134],[.017,.126]]){const $=T+.06+j,m=Y-.06-j,M=Z+j,L=G-j;for(const R of[$,m-.017])y(e.timberDark,R,R+.017,-.16,-H,M,L);for(const R of[M,L-.017])y(e.timberDark,$+.017,m-.017,-.16,-H,R,R+.017)}y(e.timber,T+.1,Y-.1,-.151,-.144,Z+.04,G-.04)}}for(const T of[-.055,.055])Re(D+T,g*(fe+.132),.85,.03);y(e.painted,z-.44,z+.44,-.3,0,0,.97),y(e.painted,z-.44,z+.44,-.3,0,2.08,2.65),y(e.terra,z-.46,z+.46,-.25,.065,.96,1),y(e.timberDark,z-.44,z+.44,-.25,-.17,1,2.08),ct(e,y,z-.44,z,1,2.08,-.16),ct(e,y,z,z+.44,1,2.08,-.16),y(e.ceramic,w-.245,w-.115,0,.016,1.53,1.66),y(e.painted,5.58,5.9,0,.012,.17,.38);for(let T=0;T<5;T++)y(e.painted,5.62,5.86,.012,.025,.21+T*.03,.223+T*.03)}const b=new Fe(Vt(Ne),o.brass);b.name="elena-brass-knobs",t.add(b);const I=nt.signs[0],[K,ee]=X(d,Math.min(I.along,C-I.width/2-.05),fe);l.push({x:K,z:ee,y:he+I.up,nx:-d.cx,nz:-d.cz,text:I.text.join(" "),w:I.width});const oe=nt.hatch;re(e.painted,d,oe.along-oe.width/2,oe.along+oe.width/2,fe-.025,fe,oe.up-oe.height/2,oe.up+oe.height/2);for(const g of[nt.lantern.along,6.95])H0(e,d,g,u0);{const g=X(d,-.3,fe+.3),D=X(d,-.3,-fe-.3),N=D[0]-g[0],u=D[1]-g[1],p=Math.hypot(N,u),y=[N/p,u/p];P0(e,{p:g,d:y,n:[y[1],-y[0]],len:p,H:S})}{const g=At.gateway,D=g.opening[1],N=g.thickness/2,u=new r0;u.moveTo(-D-.16,0),u.lineTo(-D,0),u.lineTo(-D,g.archSpring),u.absellipse(0,g.archSpring,D,g.archCrown-g.archSpring,Math.PI,0,!0,0),u.lineTo(D,0),u.lineTo(D+.16,0),u.lineTo(D+.16,g.top-.13),u.quadraticCurveTo(0,g.top+.13,-D-.16,g.top-.13);const p=new i0(u,{depth:g.thickness,bevelEnabled:!1,curveSegments:24});p.rotateY(Math.atan2(Ue.ax,Ue.az));const[y,w]=X(Ue,-N,0);p.translate(y,0,w),te.push(p);const k=new r0,z=g.top-.13;k.moveTo(-.98,z-.02),k.quadraticCurveTo(0,z+.27,.98,z-.02),k.lineTo(.98,z+.065),k.quadraticCurveTo(0,z+.355,-.98,z+.065);const P=new i0(k,{depth:.42,bevelEnabled:!1,curveSegments:24}),[E,U]=X(Ue,-.21,0);P.rotateY(Math.atan2(Ue.ax,Ue.az)).translate(E,0,U),te.push(P);for(const[m,M,L]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const R=L/2;re(e.ironB,Ue,m-R,m+R,M-R,M+R,0,.004),re(e.rubber,Ue,m-R+.011,m+R-.011,M-R+.011,M+R-.011,.004,.007),re(e.ironB,Ue,m-.016,m+.016,M-.04,M+.04,.007,.009)}for(const m of g.points){const M=He(Ue,m[0],m[1])[1],L=Math.sign(M),R=(we,Xe,Ye,Ht,m0,Ft,e0)=>re(we,Ue,Xe,Ye,Math.min(Ht*L,m0*L),Math.max(Ht*L,m0*L),Ft,e0);R(e.stucco,-N,N,D+.15,Math.abs(M),0,g.height),R(e.painted,-N-.025,N+.025,D+.14,Math.abs(M),1.99,2.06);for(let we=0;we<=8;we++){const Xe=-.9+.091*we,Ye=we===0||we===8?.018:.009;R(e.ironG,Xe-Ye,Xe+Ye,D-.044,D-.016,.045,1.99)}for(const we of[.045,.26,1.01,1.78,1.96])R(e.ironG,-.92,-.15,D-.05,D,we,we+.032);for(const we of[.23,1.54])R(e.ironB,-.22,-.1,D-.06,D+.04,we,we+.07);const q=L>0?1.36:1.15;R(e.painted,.13,8.75,q,q+.18,0,L>0?2.78:1.88),R(e.painted,.13,8.75,q-.025,q+.205,1.87,1.94);const J=L>0?2.55:1.02,me=L>0?1.62:1.07;R(e.timberDark,J,J+me,q-.03,q,.62,2.02);for(let we=0;we<28;we++)R(e.timber,J,J+me,q-.045,q-.03,.63+we*.049,.67+we*.049);R(e.painted,J-.065,J+me+.065,q-.22,q,.51,.6),R(e.terra,J-.08,J+me+.08,q-.24,q,.6,.635);for(let we=0;we<=12;we++){const Xe=J+me*we/12;R(e.ironG,Xe-.011,Xe+.011,q-.212,q-.19,.63,2.07)}for(const we of[.7,1.46,2.04]){R(e.ironG,J,J+me,q-.22,q-.18,we,we+.028);for(const Xe of[J,J+me])R(e.ironG,Xe-.012,Xe+.012,q-.2,q,we,we+.028)}for(const we of[1.3,2.2,4.7,5.6,6.5,7.4])R(e.painted,we-.4,we+.4,.79,q,0,.31),R(e.coir,we-.36,we+.36,.84,q-.05,.31,.32);const[ke,Ae]=X(Ue,.16,L*1.01),[ze,Be]=X(Ue,.16,L*2.38);n.push({p:[ke,Ae],q:[ze,Be],n:[-Ue.ax,-Ue.az],top:2.42,base:1.65})}const T=K0.walls.find(m=>m.id==="elena-north-corner-patio-wall");for(let m=0;m<2;m++){const M=T.points[m],L=T.points[m+1],R=Math.hypot(L[0]-M[0],L[1]-M[1]),q=[(L[0]-M[0])/R,(L[1]-M[1])/R],J=[q[1],-q[0]],me={p:M,d:q,n:J,H:T.height},ke=Ot(me);ke(e.stucco,m===1?.012:-.12,R,-T.thickness,0,0,T.height),ke(e.painted,-.14,R+.14,-T.thickness-.03,.04,T.height,T.height+.065);const Ae=(ze,Be=0)=>[M[0]+ze*q[0]+Be*J[0],M[1]+ze*q[1]+Be*J[1]];if(m)v1(e,ke,w0.lamp.at,w0.lamp.y-.33,r,me);else{const{centre:ze,y:Be,tileW:we,words:Xe,gap:Ye}=w0.sign,[Ht,m0]=Ae(ze-.04);l.push({x:Ht,z:m0,y:Be,nx:J[0],nz:J[1],text:Xe.join(" "),w:Xe.join("").length*we+2*Ye});const Ft=T.doors[0],e0=Math.hypot(Ft.at[0]-M[0],Ft.at[1]-M[1]);for(let I0=0;I0<10;I0++){const xo=e0+Ft.width*(I0/10-.5);ke(e.timberDark,xo,xo+Ft.width/10-.003,0,.046,0,Ft.height)}ke(e.ironB,e0-.07,e0-.035,.04,.1,1.07,1.14)}for(const ze of w0.climbers.filter(Be=>Be.segment===m))n.push({p:Ae(ze.from),q:Ae(ze.to),n:J,top:ze.base+ze.height-.17,base:ze.base,stemAt:m===0?.36:void 0})}const Y=ht.doorWidth/2;re(e.painted,i,-2.5/2,ht.wallWidth/2,-.09,.09,0,ht.wallHeight+ht.rise);for(const m of ht.steps){re(e.painted,i,-m.width/2,m.width/2,m.front,m.back,0,m.top-.02);for(let M=0;M<6;M++){const L=m.width*(M/6-.5);re(e.terra,i,L,L+m.width/6-.004,m.front,m.back-.004,m.top-.02,m.top)}}for(let m=0;m<9;m++){const M=Y*(2*m/9-1);re(e.timberDark,i,M,M+2*Y/9-.003,-.115,-.086,ht.rise,ht.rise+ht.doorHeight)}for(const m of[-Y-ht.frame.width,Y])re(e.painted,i,m,m+ht.frame.width,-.15,.1,0,2.36);re(e.painted,i,-.55,.55,-.19,.14,2.35,2.425),re(e.ironB,i,.21,.27,-.165,-.11,1.31,1.37);const Z=K0.walls.find(m=>m.id==="cervantes-north-garden-wall-west"),[G,j]=Z.points,H=et(j,[G[0]-j[0],G[1]-j[1]]),$=Math.hypot(G[0]-j[0],G[1]-j[1]);re(e.painted,H,0,$,-.11,.11,0,Z.height+ge),re(e.painted,H,0,$,-.14,.14,Z.height+ge,Z.height+ge+.065);for(const m of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])n.push({p:X(H,m,-.13),q:X(H,m+2.12,-.13),n:[-H.cx,-H.cz],top:2.75,base:1.25});re(e.ironB,Ze,-.075,.075,-.75,.75,0,.005);for(let m=-24;m<=24;m++)re(e.rubber,Ze,-.069,.069,m*.03-.006,m*.03+.006,.005,.009);for(const m of[-.21,.21]){re(e.ironB,Ze,-1.66,-1.26,m-.19,m+.19,0,.005),re(e.painted,Ze,-1.645,-1.275,m-.175,m+.175,.005,.008);for(let M=0;M<7;M++)re(e.ironB,Ze,-1.62,-1.3,m+M*.046-.14,m+M*.046-.137,.008,.01)}_t.forEach((m,M)=>{const L=ge*(M+1)/_t.length;re(e.painted,Ze,m,_t[M+1]??xt,.02,.78,0,L-.005),re(e.painted,Ze,m-.016,m+.095,.01,.78,L-.043,L+.004)})}ra(e,o,t,l,n);const se=je,ue=6.05;re(e.stucco,se,lt,$e,-De-.3,-De,0,ue),re(e.stucco,se,lt,$e,De,De+.3,0,ue),re(e.painted,se,lt,$e,-De,De,dt,dt+.25),re(e.stucco,se,lt,$e,-De-.3,De+.3,ue-.2,ue),e.soffit.horizontal(wt(se,lt,$e,-De,De),dt,!1),te.push(Xt(se,lt-.3,De+.3,0,ue,De-.1,ge+1.48,.3)),te.push(Xt(se,$e-.3,De+.3,0,ue,1.1,ge+1.73,.3));{const[g,D]=X(se,3.4,0);H0(e,se,3.4,dt),a.push({x:g,y:dt-.39,z:D}),r.push({x:g,y:dt-.39,z:D,hanging:!0});const N=X(se,lt-.3,-De-.3),u=X(se,lt-.3,De+.3),p=u[0]-N[0],y=u[1]-N[1],w=Math.hypot(p,y),k=[p/w,y/w];P0(e,{p:N,d:k,n:[k[1],-k[0]],len:w,H:ue});const z=X(se,1.68,De-.01);l.push({x:z[0],y:ge+1.74,z:z[1],nx:-se.cx,nz:-se.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const P of[-1,1]){const E=(U,T,Y,Z,G,j,H)=>re(U,se,T,Y,P*De-Math.max(P*Z,P*G),P*De-Math.min(P*Z,P*G),ge+j,ge+H);E(e.painted,lt,7.1,0,.045,0,.14),E(e.timberDark,2.24,3.96,0,.084,0,2.3),E(e.painted,2.18,4.02,0,.26,0,.095),E(e.terra,2.23,3.97,.08,.24,.095,.11);for(const U of[2.33,3.11]){E(e.timber,U,U+.76,.084,.11,.11,2.22);for(const[T,Y]of[[.2,.86],[.97,2.13]])E(e.timberDark,U+.08,U+.68,.11,.132,T,Y),E(e.timber,U+.11,U+.65,.132,.145,T+.035,Y-.035)}for(const U of[3.02,3.16])E(e.ironB,U,U+.034,.11,.19,.92,.98);E(e.timberDark,5.13,5.91,0,.035,1,2.08);for(let U=0;U<18;U++)E(e.timber,5.16,5.88,.035,.056,1.04+.055*U,1.08+.055*U);E(e.terra,5.08,5.96,0,.13,.96,1)}}{const g=ut.find(U=>U.id==="miguel-inner"),D=g.pts[g.pts.length-2],N=g.pts[g.pts.length-1],u=et(D,[N[0]-D[0],N[1]-D[1]]),p=Math.hypot(N[0]-D[0],N[1]-D[1]);te.push(Xt(u,p-.6,2.6,0,3.6,.85,ge+2,.35));for(const U of[-1,1]){const T=(G,j,H,$,m,M,L)=>re(G,We,j,H,U>0?$:-m,U>0?m:-$,ge+M,ge+L);T(e.painted,-.36,Je-.94,1.27,1.55,0,3.4),T(e.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const G of[1.14,1.85]){for(const[j,H]of[[.12,.84],[.95,2.15]])T(e.timber,G,G+.65,1.18,1.2,j,H);T(e.ironB,G+.53,G+.58,1.13,1.19,.89,.95)}T(e.painted,1.03,2.63,1.03,1.265,0,.08);const Y=X(We,Je-1,U*.54),Z=X(We,Je-1,U*1.7);n.push({p:Y,q:Z,n:[-We.ax,-We.az],top:3.28,base:2.48})}e.soffit.horizontal(wt(We,-.35,Je,-1.27,1.27),dt,!1),re(e.painted,We,-.35,Je,-1.4,1.4,dt,dt+.24);for(const U of[2.55,7.35])H0(e,We,U,dt);for(const U of[-1,1]){const T=1.27*U,Y=Math.min(T,T-U*.05),Z=Math.max(T,T-U*.05);re(e.timberDark,We,6.35,7.26,Y,Z,ge,ge+2.14);for(let G=0;G<3;G++)re(e.timber,We,6.43,7.18,Y-.02,Z+.02,ge+.16+G*.63,ge+.71+G*.63)}te.push(Xt(We,Je-1.18,1.55,0,4,1.05,ge+1.68,.24));const y=X(u,p-.6,2.6),w=X(u,p-.6,-2.6),k=w[0]-y[0],z=w[1]-y[1],P=Math.hypot(k,z),E=[k/P,z/P];P0(e,{p:y,d:E,n:[E[1],-E[0]],len:P,H:3.6})}const _e=(g,D)=>{const[N,u]=He(Ze,g,D);return N>-.95&&N<4.3&&u<0},Te=(g,D)=>Ho(h,g,D),Ee=(g,D)=>st(Qe[1],g,D,.35)||st(Qe[2],g,D,.35)||st(Qe[3],g,D,.35)||st(Qe[0],g,D,.1);for(const g of ut){let D=0;for(let N=0;N+1<g.pts.length;N++){const u=g.pts[N],p=g.pts[N+1],y=Math.hypot(p[0]-u[0],p[1]-u[1]),w=[(p[0]-u[0])/y,(p[1]-u[1])/y];for(const k of[-1,1]){const z=[-w[1]*k,w[0]*k],P=.3;let E=null,U=null;const T=Z=>{if(E===null)return;const G=E,j=Z,H=u[0]+w[0]*((G+j)/2)+z[0]*(g.hw+.06),$=u[1]+w[1]*((G+j)/2)+z[1]*(g.hw+.06),m=u1(H,$);if(g.id==="cervantes"&&N===2){const M=(R,q,J)=>[u[0]+w[0]*R+z[0]*q,J,u[1]+w[1]*R+z[1]*q],L=[G,...G<xt&&j>xt?[xt]:[],j];for(let R=1;R<L.length;R++){const q=L[R-1],J=L[R],me=.18+ge*Math.min(1,q/xt),ke=.18+ge*Math.min(1,J/xt),Ae=k>0?.75:.87,ze=1.62-Ae;e.painted.quad(M(q,Ae,me),M(q,ze,me),M(J,ze,ke),M(J,Ae,ke)),e.painted.quad(M(q,Ae,0),M(q,Ae,me),M(J,Ae,ke),M(J,Ae,0)),e.painted.quad(M(J,ze,0),M(J,ze,ke),M(q,ze,me),M(q,ze,0))}E=null;return}e.painted.obox(H,$,w[0],w[1],j-G,.12,0,m+.2),E=null},Y=Z=>{if(U===null)return;const G=U,j=Z;if(j-G>.5){const H=g.front+.13,$=u[0]+w[0]*((G+j)/2)+z[0]*H,m=u[1]+w[1]*((G+j)/2)+z[1]*H,M=1.85;e.stucco.obox($,m,w[0],w[1],j-G,.26,-.02,M),e.painted.obox($,m,w[0],w[1],j-G+.02,.32,M,M+.06),e.painted.obox($,m,w[0],w[1],j-G,.2,M+.06,M+.12);const L=[u[0]+w[0]*G+z[0]*g.front,u[1]+w[1]*G+z[1]*g.front],R=[u[0]+w[0]*j+z[0]*g.front,u[1]+w[1]*j+z[1]*g.front];n.push({p:L,q:R,n:[-z[0],-z[1]],top:M+.1})}U=null};for(let Z=0;Z<y;Z+=P){const G=Z+P/2,j=u[0]+w[0]*G+z[0]*(g.hw+.06),H=u[1]+w[1]*G+z[1]*(g.hw+.06);let $=!Te(j,H)&&!Ee(j,H);for(const Ye of ut)Ye!==g&&Lt(Ye,j,H).d<Ye.hw+.1&&($=!1);for(const Ye of Qe)st(Ye,j,H,.05)&&($=!1);j>le.x0&&j<le.x1&&H>le.z0&&H<le.z1&&($=!1);const m=g.id==="pool-link"||g.id==="elena-north"&&G<c1+8.8,M=g.id==="cervantes"&&k>0&&Math.abs(He(i,j,H)[0])<.72,L=g===l1||g===go&&(N>0||G>29.6||G<(k>0?18.6:10)),R=g.id==="cervantes"&&k<0&&_e(j,H);(M||m||L||R)&&($=!1),$&&E===null&&(E=Z),$||T(Z);const q=u[0]+w[0]*G+z[0]*(g.front+.15),J=u[1]+w[1]*G+z[1]*(g.front+.15);let me=!Te(q,J)&&!Ee(q,J)&&!oo(q,J,.3);for(const Ye of ut)Ye!==g&&Lt(Ye,q,J).d<Ye.front+.05&&(me=!1);Math.hypot(q+145.08,J-52.69)<3.3&&(me=!1),(L||R||m||g.id==="elena-north"&&k>0&&G>33||g.id==="cervantes"&&k>0&&D+G>12.5)&&(me=!1),me&&U===null&&(U=Z),me||Y(Z);const ke=(g.hw+.15+g.front)/2,Ae=u[0]+w[0]*G+z[0]*ke,ze=u[1]+w[1]*G+z[1]*ke,[Be,we]=He(Ze,Ae,ze);!(Be>-.8&&Be<4.2&&we<-.7&&we>-3)&&$&&!Te(Ae,ze)&&!oo(Ae,ze,.1)&&Math.round(G/P)%2===0&&s.push({x:Ae,z:ze,nx:z[0],nz:z[1],width:g.front-g.hw-.2,lane:g.id,s:D+G})}T(y),Y(y)}D+=y}}const[ye,,,be]=F0[0],Ce=be[0]-ye[0],Oe=be[1]-ye[1],O=Math.hypot(Ce,Oe);e.painted.obox((ye[0]+be[0])/2,(ye[1]+be[1])/2,Ce/O,Oe/O,O,.12,0,.18),e.painted.obox((le.x0+le.x1)/2,le.z1+.1,1,0,le.x1-le.x0,.2,0,.5);const Q=(g,D,N=!0,u="")=>{if(!g.vertexCount)return;const p=new Fe(g.build(),D);p.castShadow=N,p.receiveShadow=!0,p.name=u,t.add(p)};Q(e.stucco,o.stucco,!0,"stucco"),Q(e.painted,o.painted,!0,"painted"),Q(e.glass,o.glass,!1,"glass"),Q(e.timber,o.timber,!0,"timber"),Q(e.timberDark,o.timberDark,!0,"timberDark"),Q(e.ironG,o.ironGreen,!0,"ironG"),Q(e.ironB,o.ironBlack,!0,"ironB"),Q(e.terra,o.terracotta,!0,"terra"),Q(e.eaveClay,o.pot,!0,"eave-course"),Q(e.roof,o.roof,!0,"roof"),Q(e.soffit,o.painted,!1,"soffit"),Q(e.lantern,o.lanternPane,!1,"lantern"),Q(e.pane,o.lanternPane,!1,"lantern-panes");{const g=new Y0(.032,12,8);for(const D of a){const N=new Fe(g,o.bulb);N.position.set(D.x,D.y,D.z),N.scale.set(1,1.35,1),t.add(N)}}if(h0.length){const g=new Fe(Vt(h0),o.ironBlack);g.castShadow=!0,g.receiveShadow=!0,g.name="lantern-iron",t.add(g)}if(R0.length){const g=new Fe(Vt(R0),o.terracotta);g.castShadow=!0,g.receiveShadow=!0,g.name="tile-mouths",t.add(g)}Q(e.ceramic,o.ceramicBlue,!1,"ceramic"),Q(e.awning,o.awning,!0,"awnings"),Q(e.shutterG,o.timberGreen,!0,"shutters-green"),Q(e.coir,o.coir,!1,"doormats"),Q(e.hose,o.hose,!0,"hose"),Q(e.rubber,o.rubber,!1,"rubber");for(const[g,D]of te.entries()){const N=new Fe(D,g<2?o.painted:o.stucco);N.castShadow=!0,N.receiveShadow=!0,t.add(N)}{const[g,D]=X(Se,at/2,0),[N,u]=X(je,$e/2,0),p=w=>Math.min(Math.hypot(w[0]-g,w[1]-D),Math.hypot(w[0]-N,w[1]-u)),y=ao.slice().sort((w,k)=>p(w)-p(k)).slice(0,24);ne.uStains.value.forEach((w,k)=>y[k]?w.set(y[k][0],y[k][1],y[k][2],y[k][3]):w.set(0,0,0,0))}return{group:t,masses:h,lanterns:r,climbers:n,beds:s,signs:l,bulbs:a}}function ba(){return{stucco:Go(),stuccoWarm:Go(new ae(1,.97,.92),"stuccoWarm"),painted:js(),glass:Ys(),timber:M0(new ae(.3,.15,.07),"timber"),timberDark:M0(new ae(.16,.085,.045),"timberDark"),timberBench:M0(new ae(.11,.07,.045),"timberBench"),ironGreen:_o(new ae(.035,.085,.055),"ironGreen"),ironBlack:_o(new ae(.018,.018,.02),"ironBlack"),terracotta:Os(),rubber:Hs(),roof:Bs(),leaves:j0("leaves",.72),bracts:j0("bracts",.6),fronds:j0("fronds",.5),bark:Lo(),palmBark:Lo(new ae(.24,.19,.13),"palmbark"),pot:Ks(),ceramicBlue:eo(null,new ae(.55,.62,.78),"ceramicBlue"),ceramicWhite:eo(null,new ae(.8,.8,.76),"ceramicWhite"),coping:Zs(),steel:Js(),water:ea(),poolTile:ta(),awning:Xs(),lantern:Fo(7),lanternPane:oa(),bulb:Fo(55),foliageCore:$s(),brass:Qs(),lawn:Ie({key:"elena-turf",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise2(wp.xz * 138.);
  float dry = smoothstep(0.36,0.77,fbm2(wp.xz*1.24)+0.15*(grain-0.52));
  s.albedo = mix(vec3(0.095,0.175,0.042),vec3(0.30,0.235,0.087),dry)*(0.68+0.58*grain);
  s.rough=0.94;
  s.height=grain*0.003;
  return s;
}`}),cushion:Bt(new ae(.72,.68,.6),"cushion"),lounger:Bt(new ae(.75,.74,.72),"loungerframe"),lifeRing:Bt(new ae(.75,.12,.06),"lifering"),lifeRingWhite:Bt(new ae(.8,.8,.78),"liferingw"),soil:Bt(new ae(.12,.08,.05),"soil"),timberGreen:M0(new ae(.035,.11,.06),"timberGreen"),coir:sa(),hose:Bt(new ae(.03,.22,.06),"hose"),soilMound:aa()}}function Xo(o,t,e,a){const r=new Ge,n=new Ge,s=new Ge;s.horizontal(t,Fs);const i=t.map(([c,f],h)=>{const[v,d]=t[(h+t.length-1)%t.length],[S,W]=t[(h+1)%t.length],_=Math.hypot(W-d,S-v);return(C,V)=>[c+(W-d)*C/_,V,f-(S-v)*C/_]});let l=0;for(let c=0;c<t.length;c++){const f=(c+1)%t.length,h=i[c],v=i[f],d=l+Math.hypot(t[c][0]-t[f][0],t[c][1]-t[f][1]);n.quadUV(h(0,-.4),v(0,-.4),v(0,0),h(0,0),[l,-.4],[d,-.4],[d,0],[l,0]);const S=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let W=1;W<S.length;W++){const _=S[W-1],C=S[W];r.quadUV(h(..._),v(..._),v(...C),h(...C),[l,0],[d,0],[d,.03],[l,.03])}l=d}for(const[c,f,h]of[[n,e.poolTile,"mosaic"],[r,e.coping,"coping"],[s,e.water,"water"]]){const v=new Fe(c.build(),f);v.name=a+"-"+h,v.receiveShadow=!0,v.castShadow=h==="coping",o.add(v)}}function ya(o){const t=new Jt;t.name="pool-gardens";const e=[];Xo(t,mo,o,"north"),Xo(t,po,o,"middle");const a=[],r=(C,V=.022)=>{const B=new L1(C.map(te=>new xe(...te)));a.push(new F1(B,C.length*7,V,10,!1))},n=(C,V)=>{a.push(new gt(.055,.07,.028,16).translate(C,.014,V))};function s(C,V,B){const[te,A]=B,ce=V[0]-C[0],pe=V[1]-C[1],ve=Math.hypot(ce,pe);for(const ie of[-1,1]){const[de,Ne]=ie<0?C:V,Re=te+ce*ie/2,b=A+pe*ie/2;n(de,Ne),r([[de,0,Ne],[de,.59,Ne],[(de+Re)/2,.79,(Ne+b)/2],[Re,.56,b],[Re,-.96,b]]),e.push({x:de,z:Ne,r:.09})}for(const ie of[-.12,-.44,-.76])a.push(new c0(ve,.028,.1).rotateY(-Math.atan2(pe,ce)).translate(te,ie,A))}s([-178.11,23.3],[-177.61,23.28],[-177.88,22.37]),s([-172.45,17.46],[-172,17.43],[-172.72,16.35]),s([-134.86,92.71],[-134.94,92.21],[-134.17,92.55]);for(const[C,V,B,te]of[[-179.26,17.59,.44,.898],[-125.17,87.38,.25,.968]])for(const A of[-.35,.35]){const ce=(ve,ie)=>[C+ve*B-A*te,ie,V+ve*te+A*B],pe=ce(-.35,0);n(pe[0],pe[2]),r([pe,ce(-.35,.68),ce(-.21,.86),ce(.12,.8),ce(.95,.39),ce(1.11,.21),ce(1.11,-.74)]),e.push({x:pe[0],z:pe[2],r:.08})}for(const C of[90.21,90.59])n(-121.7,C),r([[-121.7,0,C],[-121.7,1.8,C],[-121.7-.03,1.99,C],[-121.7-.19,2.13,C],[-121.7-.33,2.13,C],[-121.7-.36,2.09,C]],.024),a.push(new gt(.031,.068,.046,20).translate(-121.7-.36,2.07,C)),a.push(new gt(.027,.03,.07,16).rotateZ(Math.PI/2).translate(-121.7-.041,1.04,C)),e.push({x:-121.7,z:C,r:.07});const i=new Ge;i.box(-136.69,0,92.81,-136.31,.006,93.19);const l=new gt(.14,.14,.008,48).translate(-135.1,.004,93.7),c=new Fe(Vt([i.build(),l]),o.coping);c.receiveShadow=!0,t.add(c);const f=new gt(.15,.15,.006,48).translate(-136.5,.009,93),h=new gt(.012,.012,.003,12).translate(-135.02,.009,93.7),v=new Fe(Vt([f,h]),o.ironBlack);v.receiveShadow=!0,t.add(v);for(const C of[.054,.079,.104,.129])a.push(new g0(C,.004,6,48).rotateX(Math.PI/2).translate(-136.5,.013,93));for(let C=0;C<4;C++)a.push(new c0(.27,.005,.008).rotateY(C*Math.PI/4).translate(-136.5,.014,93));a.push(new gt(.042,.042,.01,24).translate(-136.5,.015,93));const d=[],S=[];for(const[C,V]of[[-181.36,16],[-170.94,16.86],[-178.35,24.68],[-121.37,89.15],[-135.77,95.35]]){const B=Math.atan2((V>80?-128.57:-176.66)-C,(V>80?91.95:20.09)-V);n(C,V),a.push(new gt(.025,.031,1.23,12).translate(C,.615,V));const te=A=>A.translate(0,0,.104).rotateY(B).translate(C,.92,V);a.push(new c0(.042,.04,.21).rotateY(B).translate(C+.08*Math.sin(B),1.135,V+.08*Math.cos(B))),d.push(te(new g0(.287,.064,14,56)));for(let A=0;A<4;A++)S.push(te(new g0(.287,.066,14,6,.32).rotateZ(A*Math.PI/2-.16))),S.push(te(new g0(.351,.006,6,16,Math.PI/2).rotateZ(A*Math.PI/2)));e.push({x:C,z:V,r:.13})}for(const[C,V]of[[a,o.steel],[d,o.lifeRing],[S,o.lifeRingWhite]]){const B=new Fe(Vt(C),V);B.castShadow=B.receiveShadow=!0,t.add(B)}const W=new Ge,_=new Ge;W.box(-.55,0,-.45,.55,.51,.45),W.box(-.575,.51,-.475,.575,.57,.475);for(const C of[-1,1]){const V=C*.265;_.box(V-.235,.048,.45,V+.235,.477,.454);for(let B=0;B<10;B++)W.box(V-.228,.062+.04*B,.454,V+.228,.09+.04*B,.472);_.box(V-.02,.38,.471,V+.02,.42,.485)}for(const[C,V]of[[W,o.painted],[_,o.ironBlack]]){const B=new Fe(C.build(),V);B.position.set(-171.28,0,19.6),B.rotation.y=40.1*Math.PI/180,B.castShadow=B.receiveShadow=!0,t.add(B)}return e.push({x:-171.28,z:19.6,r:.72}),{group:t,obstacles:e}}function Sa(o,t){const a=Math.max(96,Math.round(512/t*.22)),r=document.createElement("canvas");r.width=512,r.height=a;const n=r.getContext("2d");n.fillStyle="#e9e6dc",n.fillRect(0,0,512,a);const s=Math.max(1,Math.round(t/.15));n.strokeStyle="rgba(120,120,110,0.55)",n.lineWidth=2;for(let l=1;l<s;l++)n.beginPath(),n.moveTo(l/s*512,0),n.lineTo(l/s*512,a),n.stroke();if(n.strokeStyle="#1d3f8f",n.lineWidth=a*.06,n.strokeRect(a*.07,a*.07,512-a*.14,a-a*.14),n.fillStyle="#1d3f8f",n.font="600 "+Math.round(a*.5)+"px Georgia, 'Times New Roman', serif",n.textAlign="center",n.textBaseline="middle",n.fillText(o,512/2,a*.54,512*.86),o==="CALLE ELENA 18 36"){n.clearRect(0,0,512,a);let l=0;for(const c of o.split(" ")){const f=c.length*34;n.fillStyle="#14181e",n.fillRect(l,15,f,66),n.fillStyle="#faf9ed",n.font="bold 44px Georgia, serif",n.fillText(c,l+f/2,50,f-6),l+=f+12}}if(o==="CALLE DE ELENA"||o==="CALLE MIGUEL 1 19"){const l=o.includes("MIGUEL"),c=512/o.length;n.clearRect(0,0,512,a),n.font="bold "+Math.round(a*.81)+"px Georgia, serif",[...o].forEach((f,h)=>{f!==" "&&(n.fillStyle=l?"#181923":"#fffced",n.fillRect(h*c+1,0,c-2,a),n.fillStyle=l?"#fffced":"#171827",n.fillText(f,(h+.5)*c,a*.54,c-5))})}const i=new Jo(r);return i.colorSpace=I1,i.anisotropy=4,i}function T0(o,t=18){return new s1(o.map(([e,a])=>new rt(e,a)),t)}function Ma(o,t){const e=new Jt;e.name="props";const a=[],r=[];for(const f of t.signs){const h=f.text.length<=3?.18:.22,v=new a1(f.w,h),d=eo(Sa(f.text,f.w),new ae(.8,.8,.76),"sign-"+f.text.replace(/\s/g,"")),S=new Fe(v,d);S.position.set(f.x+f.nx*.012,f.y,f.z+f.nz*.012),S.lookAt(f.x+f.nx,f.y,f.z+f.nz),e.add(S)}const n=T0([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),s=T0([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),i=T0([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),l=T0([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),c=(f,h,v,d,S="none",W=!1)=>{const _=new Fe(W?i:d?n:s,W?o.ceramicBlue:o.pot);_.position.set(f,h+.03,v);const C=new Fe(l,o.pot);C.position.set(f,h,v),C.scale.setScalar(d?1:.7),C.receiveShadow=!0,e.add(C),_.rotation.y=f*3.1,_.castShadow=!0,_.receiveShadow=!0,e.add(_);const V=d?.5:W?.55:.31;a.push({x:f,y:h+V+(d?.45:.26),z:v,r:d?.48:.28,n:d?520:180,flower:S}),r.push({x:f,z:v,r:d?.38:.25})};for(const f of[-1,1]){const[h,v]=X(Se,8.25,f);c(h,he,v,!0)}for(const[f,h]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[v,d]=X(Se,f,h);c(v,he,d,!1);for(let S=0;S<3;S++){const[W,_]=X(Se,f+.24*S,h);a.push({x:W,y:he+.81+S*.23+(h>0?.12:0),z:_,r:.34+.03*S,n:235})}}for(const[f,h,v]of[[1.78,-De+.35,!0],[1.68,De-.35,!0],[5.6,-De+.3,!1]]){const[d,S]=X(je,f,h);c(d,ge,S,v,"none",!v)}for(const f of[-1,1]){const[h,v]=X(We,Je-1.72,f*.86);c(h,ge,v,!1,"red")}for(const[f,h]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])c(f,0,h,!1,"red");{const f=new Ge,[h,v]=X(je,5.75,De-.28),d=je.ax,S=je.az;for(let _=-2;_<=2;_++)f.obox(h+je.cx*_*.082,v+je.cz*_*.082,d,S,1.5,.074,.42,.46);for(const _ of[.55,.67,.79])f.obox(h+je.cx*.17,v+je.cz*.17,d,S,1.5,.045,_,_+.105);for(const _ of[-.65,.65])f.obox(h+d*_,v+S*_,d,S,.06,.4,0,.42),f.obox(h+d*_+je.cx*.17,v+S*_+je.cz*.17,d,S,.05,.05,.42,.9);const W=new Fe(f.build().translate(0,ge,0),o.timberBench);W.castShadow=!0,W.receiveShadow=!0,e.add(W),r.push({x:h+d*.5,z:v+S*.5,r:.35},{x:h-d*.5,z:v-S*.5,r:.35})}return{group:e,balls:a,obstacles:r}}const ka=`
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
}`,za=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function Pa(o){const t=new Jt;t.name="motes";const e=[];for(const r of o){const n=new Float32Array(r.n*3),s=new Float32Array(r.n*4);for(let S=0;S<r.n;S++)s[S*4]=Math.random(),s[S*4+1]=Math.random(),s[S*4+2]=Math.random(),s[S*4+3]=Math.random();const i=new Pt;i.setAttribute("position",new yo(n,3)),i.setAttribute("aSeed",new yo(s,4));const l=r.a1-r.a0,c=r.c1-r.c0,f=new lo({vertexShader:ka,fragmentShader:za,uniforms:{uTime:ne.uTime,uSunColor:ne.uSunColor,tShadow:{value:null},uShadowMat:{value:new yt},uBoxMin:{value:new xe(0,r.y0,0)},uBoxSize:{value:new xe(l,r.y1-r.y0,c)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:N1,depthWrite:!1,transparent:!0}),h=new U1(i,f);h.frustumCulled=!1;const[v,d]=X(r.f,r.a0,r.c0);h.matrixAutoUpdate=!1,h.matrix.makeBasis(new xe(r.f.ax,0,r.f.az),new xe(0,1,0),new xe(r.f.cx,0,r.f.cz)),h.matrix.setPosition(v,0,d),h.renderOrder=20,t.add(h),e.push(f)}return{group:t,bind:(r,n)=>{const s=r.shadow.map;for(const i of e)i.uniforms.tShadow.value=s?s.texture:null,i.uniforms.uShadowMat.value.copy(r.shadow.matrix),i.uniforms.uPx.value=n,i.uniforms.uBias.value=Math.abs(r.shadow.bias)*1.5+3e-4,i.visible=!!s}}}const It=[];async function Ta(o,t,e){const a=new Jt;a.name="world";const r=ba(),n=()=>new Promise(b=>setTimeout(b,0));t(.05,"Laying the terracotta");const s=()=>new mt,i=b=>({value:new mt(b.ox,b.oz,b.ax,b.az)}),l={uEva:i(bt),uSouth:i(vt),uGateway:{value:new mt(Ue.ox,Ue.oz,Ue.ax,Ue.az)},uLaneA:{value:Array.from({length:16},s)},uLaneB:{value:Array.from({length:16},s)},uRectA:{value:Array.from({length:8},s)},uRectB:{value:Array.from({length:8},s)},uRectC:{value:Array.from({length:8},s)},uMatA:{value:Array.from({length:4},s)},uDeck:{value:new mt(le.x0,le.x1,le.z0,le.z1)}};let c=0;for(const b of ut){let I=0;for(let K=0;K+1<b.pts.length&&c<l.uLaneA.value.length;K++){const ee=b.pts[K],oe=b.pts[K+1];l.uLaneA.value[c].set(ee[0],ee[1],oe[0],oe[1]),l.uLaneB.value[c].set(b.hw,b.front,I,b.kind),I+=Math.hypot(oe[0]-ee[0],oe[1]-ee[1]),c++}}Qe.forEach((b,I)=>{l.uRectA.value[I].set(b.f.ox,b.f.oz,b.f.ax,b.f.az),l.uRectB.value[I].set(b.a0,b.a1,b.c0,b.c1),l.uRectC.value[I].set(b.kind,b.y,0,0)}),It.length=0;{const{along:b,across:I}=nt.pebbleMat,[K,ee]=X(Se,(b[0]+b[1])/2,(I[0]+I[1])/2);It.push([K,ee,(b[1]-b[0])/2,Math.atan2(Se.az,Se.ax)]);const[oe,se]=X(We,4.85,0);It.push([oe,se,.76,Math.atan2(We.az,We.ax)]);const[ue,_e]=X(je,4.9,0);It.push([ue,_e,.8,Math.atan2(je.az,je.ax)])}It.forEach((b,I)=>l.uMatA.value[I].set(b[0],b[1],b[2],b[3]));const f=Vs(l),h=new Fe(new a1(170,170).rotateX(-Math.PI/2),f);h.position.set(-160,0,50),h.receiveShadow=!0,h.name="ground",a.add(h);{const b=new Pt,I=[[1,at,-fe,.12],[nt.level.rampLength,at,.12,fe],[at,Le.a1,-Le.hw,Le.hw],[Ke.a0,Ke.a1+.3,-1.7,Ke.hw]],K=[],ee=[];for(const[ue,_e,Te,Ee]of I){const ye=K.length/3;for(const[be,Ce]of[[ue,Te],[_e,Te],[_e,Ee],[ue,Ee]]){const[Oe,O]=X(Se,be,Ce);K.push(Oe,he,O)}ee.push(ye,ye+2,ye+1,ye,ye+3,ye+2)}if(b.setAttribute("position",new Ve(K,3)),b.setAttribute("normal",new Ve(K.map((ue,_e)=>_e%3===1?1:0),3)),b.setAttribute("uv",new Ve(new Array(K.length/3*2).fill(0),2)),b.setIndex(ee),b.computeVertexNormals(),b.getAttribute("normal").getY(0)<0){for(let ue=0;ue<ee.length;ue+=3)[ee[ue+1],ee[ue+2]]=[ee[ue+2],ee[ue+1]];b.setIndex(ee),b.computeVertexNormals()}const se=new Fe(b,f);se.receiveShadow=!0,a.add(se)}await n();const v=new Ge,d=(b,I,K,ee,oe,se,ue=se)=>{const _e=(Te,Ee,ye)=>{const[be,Ce]=X(b,Te,Ee);return[be,ye,Ce]};v.quad(_e(I,ee,se),_e(I,oe,se),_e(K,oe,ue),_e(K,ee,ue))};d(Ze,0,xt,-.77,.02,0,ge),_t.forEach((b,I)=>d(Ze,b,_t[I+1]??xt,.02,.77,ge*(I+1)/_t.length)),d(Ze,xt,39.4,-1.12,1.12,ge),d(je,-.9,$e,-De,De,ge+.001),d(bt,0,Pe.end,-.64,Pe.across[0],0,.5),Pe.risers.forEach((b,I)=>d(bt,b,Pe.risers[I+1]??Pe.end,Pe.across[0],Pe.across[1],.5*(I+1)/Pe.risers.length)),d(bt,Pe.end,Zt,-1.05,1.05,.5,ge),d(bt,Zt,Zt+1,-1.05,1.05,ge);const S=ut.find(b=>b.id==="miguel-inner");for(let b=1;b<S.pts.length;b++){const[I,K]=S.pts[b-1],[ee,oe]=S.pts[b],se=et([I,K],[ee-I,oe-K]);d(se,-.07,Math.hypot(ee-I,oe-K)+.07,-1.15,1.15,ge+5e-4*b)}d(We,-.35,Je,-1.27,1.27,ge+.002);const W=new Fe(v.build(),f);W.receiveShadow=!0,W.name="cervantes-upper-lane",a.add(W),t(.2,"Raising the walls");const _=xa(r);a.add(_.group),await n(),t(.45,"Filling the pools");const C=ya(r);a.add(C.group);const V=Ma(r,_);a.add(V.group),await n();const B=[...C.obstacles,...V.obstacles],te=(b,I)=>{const[K,ee]=He(Se,b,I);if(K>=Le.a1-.34&&K<=Ke.a1&&Math.abs(ee)<Ke.hw)return!1;const oe=K>at-.55?1.15:fe;let se=K>=-1.38&&K<Le.a1-.34&&Math.abs(ee)<oe-.22;if(Q0(K,ee,.22)&&(se=!0),K>=0&&K<Le.a1&&Math.abs(ee)<fe&&!se)return!1;for(const g of ut){const D=Lt(g,b,I);D.d<=g.hw-.05&&D.s>=g.walk[0]&&D.s<=g.walk[1]&&(se=!0)}if(!se)for(const g of Qe)st(g,b,I,-.22)&&(se=!0);!se&&b>le.x0+.25&&b<le.x1&&I>le.z0+.25&&I<le.z1-.25&&(se=!0),!se&&b>-137.65&&b<-119.7&&I>85.8&&I<99.3&&(se=Z0(b,I)||b>-137.58+Math.max(0,I-89.43)*.45&&b<-121&&I>86.3&&I<98);const[ue,_e]=He(L0,b,I);ue>=-.56&&ue<4.28&&Math.abs(_e)<.31&&(se=!0);const[Te,Ee]=He(bt,b,I);if(Te>=0&&Te<Pe.end&&(Ee<-.6||Ee>Pe.across[1])&&Math.abs(Ee)<1.4||Te>2.4&&Te<3.7&&Math.abs(Ee)>.61&&Math.abs(Ee)<1.4||!se||I>89&&I<101&&b<-134&&b>-140&&(Dt(b,I,to)||Ps(b,I,to)<.22))return!1;const[ye,be]=He(We,b,I);if(ye>Je-1.39&&ye<Je-.78&&Math.abs(be)>.8&&Math.abs(be)<1.8||ye>-.78&&ye<.1&&Math.abs(be)>.63&&Math.abs(be)<1.9)return!1;const[Ce,Oe]=He(Ue,b,I);if(Ce>-1&&Ce<.4&&Math.abs(Oe)>.51&&Math.abs(Oe)<3.9)return!1;const[O,Q]=He(je,b,I);if(Math.abs(O-$e+.15)<.36&&Math.abs(Q)>.9&&Math.abs(Q)<De+.3||O>lt-.48&&O<lt+.15&&Math.abs(Q)>1.14&&Math.abs(Q)<1.94||Ds(b,I,.38)||As(b,I,.38))return!1;for(const g of B)if(Math.hypot(b-g.x,I-g.z)<g.r+.2)return!1;return!0};t(.6,"Training the bougainvillea");const A=la(r,_,e.foliageDensity,(b,I,K)=>oo(b,I,K),V.balls);a.add(A.group);for(const b of A.obstacles)B.push(b);await n();const ce=[];for(const b of _.lanterns.filter(I=>I.hanging)){const I=new W1(16761993,1.3,6.5,2);I.position.set(b.x,b.y-.9,b.z),I.castShadow=!1,a.add(I),ce.push(I)}const pe=[];{const[b,I]=X(Se,at/2,0);pe.push([b,I,Se.ax,Se.az,at/2,fe,u0,2.4]);const[K,ee]=X(je,($e+lt)/2,0),[oe,se]=X(We,Je/2,0);pe.push([oe,se,We.ax,We.az,Je/2,1.27,dt,1.5]),pe.push([K,ee,je.ax,je.az,($e-lt)/2,De,dt,2.2])}pe.forEach((b,I)=>{ne.uCoverA.value[I].set(b[0],b[1],b[2],b[3]),ne.uCoverB.value[I].set(b[4],b[5],b[6],b[7])});const ve=pe.map(b=>({cx:b[0],cz:b[1],ax:b[2],az:b[3],halfLen:b[4]+1.2,halfWidth:b[5]+.2,height:b[6]+.2,density:.2}));{const b=Le.a0,I=Ke.a1,[K,ee]=X(Se,(b+I)/2,0);ve.push({cx:K,cz:ee,ax:Se.ax,az:Se.az,halfLen:(I-b)/2,halfWidth:Le.hw+.2,height:3.6,density:.18})}const ie=(b,I)=>{for(const K of pe){const ee=b-K[0],oe=I-K[1],se=ee*K[2]+oe*K[3],ue=-ee*K[3]+oe*K[2];if(Math.abs(se)<K[4]&&Math.abs(ue)<K[5]+.1)return Math.min(1,(K[4]-Math.abs(se))/2)}return 0},de=(b,I)=>{for(const oe of It){const se=b-oe[0],ue=I-oe[1],_e=Math.cos(oe[3]),Te=Math.sin(oe[3]);if(Math.abs(_e*se+Te*ue)<oe[2]&&Math.abs(-Te*se+_e*ue)<(oe===It[0]?.6:oe[2]*.86))return"pebble"}const[K,ee]=He(Se,b,I);if(Q0(K,ee)&&Math.abs(ee)>fe)return"tile";if(K>0&&K<1.65&&ee>.12&&ee<fe)return"rubber";for(const oe of Qe)if(st(oe,b,I)&&oe.kind===2)return"glaze";if(Z0(b,I)||I>85&&b>-139)return"deck";for(const oe of ut)if(Lt(oe,b,I).d<oe.hw&&oe.kind===2)return"glaze";return"tile"},Ne=Pa([{f:Se,a0:.2,a1:at,c0:-fe+.05,c1:fe-.05,y0:he+.1,y1:u0-.1,n:1400},{f:Se,a0:at,a1:Ke.a1,c0:-1.7,c1:Ke.hw,y0:he+.1,y1:3.3,n:1600}]);a.add(Ne.group),o.add(a),t(1,"Ready");const Re=[...A.emitters,{x:J0[0],z:J0[1],kind:"pool"},{x:$0[0],z:$0[1],kind:"pool"}];return{group:a,mats:r,arch:_,walkable:te,groundY:u1,surfaceAt:de,coverAt:ie,airs:ve,lights:ce,emitters:Re,motes:Ne}}class Aa{constructor(t){F(this,"x",0);F(this,"z",0);F(this,"yaw",0);F(this,"pitch",0);F(this,"eye",1.62);F(this,"y",0);F(this,"vx",0);F(this,"vz",0);F(this,"phase",0);F(this,"crouchT",0);F(this,"yawVel",0);F(this,"dip",0);F(this,"lastGround",0);F(this,"onStep",null);F(this,"speed",0);this.env=t}teleport(t,e,a,r,n){this.x=t,this.z=e,this.yaw=a*Math.PI/180,this.pitch=r*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(t,e),this.y=n!==void 0?n-this.eye:this.lastGround}update(t,e,a){var B;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(t,.001)*.15;const r=e.crouch?1:0;this.crouchT+=(r-this.crouchT)*Math.min(1,t*8);const n=e.crouch?.75:e.run?2.7:1.4,s=Math.sin(this.yaw),i=-Math.cos(this.yaw),l=Math.cos(this.yaw),c=Math.sin(this.yaw);let f=s*e.move.y+l*e.move.x,h=i*e.move.y+c*e.move.x;const v=Math.hypot(f,h);v>1&&(f/=v,h/=v);const d=f*n,S=h*n,W=v>.01?7:9;this.vx+=(d-this.vx)*Math.min(1,t*W),this.vz+=(S-this.vz)*Math.min(1,t*W);const _=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*t/.08));for(let te=0;te<_;te++){const A=this.vx*t/_,ce=this.vz*t/_,pe=this.x+A,ve=this.z+ce;this.env.walkable(pe,ve)?(this.x=pe,this.z=ve):this.env.walkable(pe,this.z)?(this.x=pe,this.vz*=.5):this.env.walkable(this.x,ve)?(this.z=ve,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}this.speed=Math.hypot(this.vx,this.vz);const C=this.env.groundY(this.x,this.z);Math.abs(C-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=C,this.y+=(C-this.y)*Math.min(1,t*10),this.dip*=Math.exp(-t*7);const V=this.phase;this.phase+=this.speed*t*(e.run?2.15:2.6),Math.floor(V/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((B=this.onStep)==null||B.call(this,this.speed))}apply(t,e,a){const r=this.eye-(this.eye-1.05)*this.crouchT,n=e,s=Math.min(1,this.speed/2.7),i=Math.abs(Math.sin(this.phase))*(.022+.03*s)*n*Math.min(1,this.speed/.6),l=Math.sin(this.phase)*.012*n*Math.min(1,this.speed/.6),c=Math.sin(a*1.6)*.004*n,f=Math.cos(this.yaw),h=Math.sin(this.yaw);t.position.set(this.x+f*l,this.y+r+i+c-this.dip*n,this.z+h*l),t.rotation.order="YXZ";const v=j1.clamp(-this.yawVel*.012,-.05,.05)*n+Math.sin(this.phase*.5)*.004*n*s;t.rotation.set(this.pitch+Math.sin(a*.9)*.002*n,-this.yaw,v)}}function Ko(o,t,e=!1){const a=Math.floor(o.sampleRate*t),r=o.createBuffer(2,a,o.sampleRate);for(let n=0;n<2;n++){const s=r.getChannelData(n);let i=0,l=0,c=0;for(let f=0;f<a;f++){const h=Math.random()*2-1;e?(i=.99765*i+h*.099,l=.963*l+h*.2965,c=.57*c+h*1.0526,s[f]=(i+l+c+h*.1848)*.18):s[f]=h}}return r}function Zo(o,t,e){const a=Math.floor(o.sampleRate*t),r=o.createBuffer(2,a,o.sampleRate);for(let n=0;n<2;n++){const s=r.getChannelData(n);for(let i=0;i<a;i++){const l=i/o.sampleRate;s[i]=(Math.random()*2-1)*Math.pow(1-l/t,3)*.5}for(const i of e){const l=Math.floor((i+n*.0031)*o.sampleRate);l<a&&(s[l]+=.6*(1-i/t))}}return r}class Da{constructor(t){F(this,"ctx",null);F(this,"master");F(this,"dry");F(this,"wetIn");F(this,"wetOut");F(this,"passageSend");F(this,"courtSend");F(this,"noise");F(this,"pink");F(this,"cicadas",[]);F(this,"pools");F(this,"poolGain");F(this,"poolPanner");F(this,"outside");F(this,"nextSong",0);F(this,"nextVoice",0);F(this,"birds");F(this,"whistle");F(this,"enabled",!0);this.pools=t.filter(e=>e.kind==="pool"),this.birds=t.filter(e=>e.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e,e.resume(),this.noise=Ko(e,3),this.pink=Ko(e,6,!0);const a=e.createBiquadFilter();a.type="highpass",a.frequency.value=36;const r=e.createDynamicsCompressor();r.threshold.value=-18,r.ratio.value=3,this.master=e.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,e.currentTime,.18),this.master.connect(a).connect(r).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.outside=e.createGain(),this.outside.connect(this.dry),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const n=e.createConvolver();n.buffer=Zo(e,.75,[.009,.018,.027,.041,.055]);const s=e.createConvolver();s.buffer=Zo(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(n).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(s).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(t){t&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=t,this.ctx&&this.master.gain.setTargetAtTime(t?.9:0,this.ctx.currentTime,.1)}loop(t,e=1){const a=this.ctx.createBufferSource();return a.buffer=t,a.loop=!0,a.playbackRate.value=e,a.loopStart=Math.random()*.5,a.start(0,Math.random()*t.duration),a}panner(t,e,a,r=3,n=1.2){const s=this.ctx.createPanner();return s.panningModel="HRTF",s.distanceModel="inverse",s.refDistance=r,s.rolloffFactor=n,s.positionX.value=t,s.positionY.value=e,s.positionZ.value=a,s}beds(){const t=this.ctx;{const r=this.loop(this.pink,1),n=t.createBiquadFilter();n.type="bandpass",n.frequency.value=1400,n.Q.value=.4;const s=t.createGain();s.gain.value=.016;const i=t.createOscillator();i.frequency.value=.07;const l=t.createGain();l.gain.value=.009,i.connect(l).connect(s.gain),i.start(),r.connect(n).connect(s).connect(this.outside)}for(const[r,n,s]of[[-214,8.3,.67],[-75,11.8,.84]]){const i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=750,i.Q.value=-3;const l=t.createGain();l.gain.value=.037;const c=t.createOscillator();c.frequency.value=1/n;const f=t.createGain();f.gain.value=.022,c.connect(f).connect(l.gain);const h=t.createGain();h.gain.value=420,c.connect(h).connect(i.frequency),c.start(),this.loop(this.pink,s).connect(i).connect(l).connect(this.panner(r,0,250,85,.35)).connect(this.outside)}const e=this.birds,a=[];for(const r of e)a.every(n=>Math.hypot(n.x-r.x,n.z-r.z)>12)&&a.push(r);for(const r of a.slice(0,7)){const n=this.loop(this.noise,1),s=t.createBiquadFilter();s.type="bandpass",s.frequency.value=4200+Math.random()*2500,s.Q.value=6;const i=t.createGain();i.gain.value=0;const l=t.createOscillator();l.type="square",l.frequency.value=55+Math.random()*60;const c=t.createGain();c.gain.value=.5,l.connect(c).connect(i.gain),l.start();const f=t.createGain();f.gain.value=0;const h=this.panner(r.x,3.5,r.z,2.5,1.4);n.connect(s).connect(i).connect(f).connect(h),h.connect(this.dry),h.connect(this.wetIn),this.cicadas.push({g:f,p:h,x:r.x,z:r.z})}{const r=this.loop(this.noise,.5),n=t.createBiquadFilter();n.type="bandpass",n.frequency.value=600,n.Q.value=3,this.poolGain=t.createGain(),this.poolGain.gain.value=0;const s=t.createOscillator();s.frequency.value=.6;const i=t.createGain();i.gain.value=300,s.connect(i).connect(n.frequency),s.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),r.connect(n).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=t.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=t.currentTime+.65}song(t,e){const a=this.ctx,r=this.nextVoice;this.nextVoice=1-r;const n=this.birds.filter(h=>{const v=Math.hypot(t-h.x,e-h.z);return v>5&&v<17}),s=n[Math.floor(Math.random()*n.length)]??this.birds[0];if(!s){this.nextSong=1/0;return}const i=this.panner(s.x,4.4,s.z,8,.65);i.connect(this.outside);const l=.91+Math.random()*.18;let c=a.currentTime+.04;const f=(h,v,d,S,W)=>{const _=a.createOscillator();_.setPeriodicWave(this.whistle);const C=h*(.9+Math.random()*.2);_.frequency.setValueAtTime(v*l,c),_.frequency.exponentialRampToValueAtTime(d*l,c+C*.32),_.frequency.exponentialRampToValueAtTime(S*l,c+C*.86),_.frequency.exponentialRampToValueAtTime(S*l*.92,c+C);const V=a.createGain();V.gain.setValueAtTime(0,c);const B=W*(2+Math.random()*.5);V.gain.linearRampToValueAtTime(B,c+.012),V.gain.exponentialRampToValueAtTime(B*.65,c+C*.62),V.gain.linearRampToValueAtTime(0,c+C),_.connect(V).connect(i),_.start(c),_.stop(c+C),c+=C+.008+Math.random()*.014};if(!r)f(.19,1740,2310,2100,.021),f(.1,2040,1790,1590,.016),c+=.08+Math.random()*.12,f(.13,1470,1690,2590,.019),Math.random()<.7&&f(.15,2610,2490,1780,.014);else{f(.095,2980,3550,2460,.012),c+=.1;const h=3+Math.floor(Math.random()*4);for(let v=0;v<h;v++){const d=3420-v*95;f(.062,d,d*1.15,d*.75,.012-v*.001)}}this.nextSong=c+2.2+Math.random()*4.8}step(t,e,a){if(!this.ctx||!this.enabled)return;const r=this.ctx,n=r.currentTime,s=r.createBufferSource();s.buffer=this.noise;const i=r.createBiquadFilter(),l=r.createBiquadFilter(),c=r.createGain(),f=(a?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);let h=.06;switch(t){case"glaze":i.type="bandpass",i.frequency.value=3200,i.Q.value=1.5,h=.09;break;case"pebble":i.type="bandpass",i.frequency.value=2200,i.Q.value=.6,h=.12;break;case"rubber":i.type="lowpass",i.frequency.value=320,i.Q.value=.7,h=.08;break;case"deck":i.type="bandpass",i.frequency.value=1500,i.Q.value=1,h=.05;break;default:i.type="bandpass",i.frequency.value=2400,i.Q.value=1.1,h=.06}if(l.type="peaking",l.frequency.value=350,l.gain.value=8,c.gain.setValueAtTime(0,n),c.gain.linearRampToValueAtTime(.32*f,n+.004),c.gain.exponentialRampToValueAtTime(.001,n+h),s.playbackRate.value=.94+Math.random()*.12,s.connect(i).connect(l).connect(c),c.connect(this.dry),c.connect(this.wetIn),s.start(n,Math.random()*2,h+.02),t==="pebble")for(let v=1;v<3;v++){const d=r.createBufferSource();d.buffer=this.noise;const S=r.createGain();S.gain.setValueAtTime(0,n+v*.025),S.gain.linearRampToValueAtTime(.12*f,n+v*.025+.003),S.gain.exponentialRampToValueAtTime(.001,n+v*.025+.04),d.connect(i),d.connect(S).connect(this.dry),d.start(n+v*.025,Math.random()*2,.05)}}update(t,e,a,r,n,s){if(!this.ctx)return;const i=this.ctx,l=i.listener,c=i.currentTime;l.positionX&&(l.positionX.setTargetAtTime(t,c,.05),l.positionY.setTargetAtTime(e,c,.05),l.positionZ.setTargetAtTime(a,c,.05),l.forwardX.setTargetAtTime(Math.sin(r),c,.05),l.forwardY.value=0,l.forwardZ.setTargetAtTime(-Math.cos(r),c,.05),l.upX.value=0,l.upY.value=1,l.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*n,c,.3),this.courtSend.gain.setTargetAtTime(.25*(1-n),c,.3),this.cicadas.forEach((v,d)=>{const S=Math.max(0,Math.sin(s*(.09+d*.013)+d*2.1));v.g.gain.setTargetAtTime(.019*S*S*(1-.6*n),c,.5)});let f=1/0,h;for(const v of this.pools){const d=Math.hypot(t-v.x,a-v.z);d<f&&(f=d,h=v)}h&&(this.poolPanner.positionX.value=h.x,this.poolPanner.positionZ.value=h.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-f/14),c,.4),this.outside.gain.setTargetAtTime(1-n*.59,c,.32),this.enabled&&c>=this.nextSong&&this.song(t,a)}}Ms();const Me=o=>document.getElementById(o);function s0(o,t){Me("loader-bar").style.width=Math.round(o*100)+"%",Me("loader-text").textContent=t}function ro(o){const t=Me("fatal");t.hidden=!1,t.innerHTML="<div><h2>The pilot cannot start</h2><p>"+o+"</p></div>",Me("loader").hidden=!0}const Ca=()=>new Promise(o=>requestAnimationFrame(()=>o())),A0=uo[0];function Ra(o,t){if(st(Qe[1],o,t)||st(Qe[2],o,t))return"Calle Elena · covered walkway";if(st(Qe[3],o,t))return"Calle Miguel · covered passage";if(o>-139&&o<-118&&t>85.2)return"Middle pool";if(o>le.x0&&o<le.x1&&t>le.z0&&t<le.z1)return"North pool";let e="",a=9;for(const r of ut){const n=Lt(r,o,t).d;n<a&&(a=n,e=r.name)}return e}async function Ea(){const o=K1();{const m=new URLSearchParams(location.search);m.get("el")&&(Kt.el=Number(m.get("el"))),m.get("az")&&(Kt.az=Number(m.get("az")))}t0&&document.body.classList.add("touch"),o.hud||document.body.classList.add("nohud");const t=Me("view"),e=new Co(o.time?{time:o.time}:{});o.quality?e.value.quality=o.quality:t0&&!localStorage.getItem("villacana-pilot-settings-v2")&&(e.value.quality=Co.defaultQuality(!0)),(o.cam||!o.hud)&&(e.value.flashlight=!1);let a;try{a=new vs(t,()=>e.value)}catch(m){ro("WebGL 2 is required. "+m.message);return}if(!a.caps.webgl2||!a.caps.halfFloat){ro("This browser lacks WebGL 2 with half-float render targets.");return}a.debug=o.debug;const r=a.renderer,n=new co,s=new V1(62,16/9,.05,400);n.add(s),s0(.05,"Lighting the sky");const i=new Ss(r);n.add(i.dome);const l=new O1(16777215,1);l.castShadow=!0,n.add(l,l.target),a.sun=l;const c=new H1(16773596,0,22,.42,.55,1.6);c.position.set(.12,-.18,0),c.target.position.set(0,-.3,-4),s.add(c,c.target);let f=A0.shafts??1;a.viewEV=A0.ev??0;let h=Po(e.value.time);const v=()=>{h=Po(e.value.time),l.color.copy(h.colour),l.intensity=ne.uSunIntensity.value,a.sunColor.copy(h.colour).multiplyScalar(ne.uSunIntensity.value/7),a.shaftGain=(e.value.time==="golden"?3.45:1)*f,a.flare=e.value.time==="midday"?.5:1,ks(l,h.dir,jt[e.value.quality].shadowSize),r.shadowMap.needsUpdate=!0,i.refreshEnvironment(n);const m=Math.max(.1,Math.sin(h.sun.elevation*Math.PI/180)),M=ne.uSunIntensity.value*Math.pow(m,.6)*.42*(1+.9*ne.uSkyWarm.value);ne.uGroundBounce.value.setRGB(h.colour.r*.4*M,h.colour.g*.26*M,h.colour.b*.17*M)},d=jt[e.value.quality];a.setQuality(d);const S=()=>Math.min(window.devicePixelRatio||1,2),W=()=>o.w&&o.h?[o.w,o.h]:[window.innerWidth,window.innerHeight],_=()=>{const[m,M]=W();a.fit(m,M,o.w?1:S()),s.aspect=m/M,s.fov=m<M?78:62,s.updateProjectionMatrix()};_(),v(),s0(.15,"Building Calle Elena"),await Ca();const C=await Ta(n,(m,M)=>s0(.15+.7*m,M),d);a.setAirBoxes(C.airs),r.shadowMap.needsUpdate=!0;const V=new Aa({walkable:C.walkable,groundY:C.groundY}),B=new Da(C.emitters);B.setEnabled(e.value.sound);const te=X1(o.cam),A=(m,M=!0)=>{V.teleport(m.x,m.z,m.yaw,m.pitch,m.y);const L=m.time??"golden";M&&(a.viewEV=m.ev??0);const R=m.sunEl??NaN,q=m.sunAz??NaN,J=M?m.warm??0:ne.uSkyWarm.value,me=!(Object.is(Gt.el,R)&&Object.is(Gt.az,q))||J!==ne.uSkyWarm.value;if(ne.uSkyWarm.value=J,M&&(f=m.shafts??1,a.shaftGain=(e.value.time==="golden"?3.45:1)*f,Gt.el=R,Gt.az=q),M&&(!o.time&&e.value.time!==L||me)){o.time||(e.value.time=L),v();const Ae=document.getElementById("s-time");Ae&&(Ae.value=L)}if(a.glareWorld=null,a.glareAmt=0,M&&m.glare){V.apply(s,0,0),s.updateMatrixWorld();const ze=new xe(m.glare[0]*2-1,m.glare[1]*2-1,.5).unproject(s).sub(s.position).normalize();a.glareWorld=s.position.clone().addScaledVector(ze,11),a.glareAmt=m.glare[2]}const ke=Me("compare");ke.src="photos-ref/"+m.photo+".jpg"};A(te??A0,!!te),V.apply(s,0,0),s0(.92,"Compiling shaders"),await r.compileAsync(n,s),s0(1,"Ready"),Me("loader").hidden=!0;let ce=o.autostart||!o.hud?"play":"title",ve=!!te&&(!o.hud||o.autostart)&&!o.hud;const ie=new Set,de={move:new rt,run:!1,crouch:!1,lookDX:0,lookDY:0};let Ne=!1,Re=!1;const b={id:-1,x:0,y:0,cx:0,cy:0},I={id:-1,x:0,y:0};let K=!1,ee=0,oe=0;const se=.0022,ue=Me("hud"),_e=Me("panel"),Te=Me("title"),Ee=m=>{const M=Me("toast");M.textContent=m,M.classList.add("show"),clearTimeout(Ee.h),Ee.h=window.setTimeout(()=>M.classList.remove("show"),1800)},ye=m=>{ce=m,Te.hidden=m!=="title",ue.hidden=m==="title"||!o.hud,_e.hidden=m!=="pause",m!=="play"&&document.pointerLockElement&&document.exitPointerLock()};ye(ce);const be=()=>{ce==="play"&&e.value.sound&&B.start()};window.addEventListener("click",be),window.addEventListener("pointerdown",be),window.addEventListener("touchend",be,{passive:!0});const Ce=()=>{if(!(t0||!o.hud))try{const m=t.requestPointerLock();m&&typeof m.catch=="function"&&m.catch(()=>{})}catch{}};Me("explore").addEventListener("click",()=>{ve=!1,ye("play"),Ce()});const Oe=()=>ye("pause");Me("title-gear").addEventListener("click",Oe),Me("btn-pause").addEventListener("click",Oe),Me("panel-close").addEventListener("click",()=>ye(Te.hidden||ce!=="title"?"play":"title")),Me("btn-resume").addEventListener("click",()=>{ye("play"),Ce()}),Me("btn-restart").addEventListener("click",()=>{A(A0),ye("play"),Ce(),Ee("Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&ce==="play"&&!t0&&ye("pause")}),t.addEventListener("click",()=>{ce==="play"&&!document.pointerLockElement&&Ce()}),window.addEventListener("keydown",m=>{var M,L;m.repeat||be(),ie.add(m.code),m.code==="Escape"&&(ce==="pause"?(ye("play"),Ce()):ce==="play"&&ye("pause")),ce==="play"&&(m.code==="KeyF"&&!m.shiftKey&&(e.set("flashlight",!e.value.flashlight),Ee(e.value.flashlight?"Torch on":"Torch off")),m.code==="KeyF"&&m.shiftKey&&((L=(M=document.documentElement).requestFullscreen)==null||L.call(M)),m.code==="KeyG"&&(e.set("bounce",!e.value.bounce),Ee(e.value.bounce?"Bounced light on":"Bounced light off")),m.code==="KeyC"&&(Ne=!Ne),m.code==="KeyP"&&P())}),window.addEventListener("keyup",m=>ie.delete(m.code)),window.addEventListener("blur",()=>ie.clear()),document.addEventListener("mousemove",m=>{ce==="play"&&(document.pointerLockElement===t?(de.lookDX+=m.movementX*se,de.lookDY+=m.movementY*se):K&&(de.lookDX+=(m.clientX-ee)*se*1.4,de.lookDY+=(m.clientY-oe)*se*1.4,ee=m.clientX,oe=m.clientY))}),t.addEventListener("mousedown",m=>{K=!0,ee=m.clientX,oe=m.clientY}),window.addEventListener("mouseup",()=>K=!1);const O=Me("stick"),Q=O.querySelector("i");O.addEventListener("touchstart",m=>{const M=m.changedTouches[0],L=O.getBoundingClientRect();b.id=M.identifier,b.cx=L.left+L.width/2,b.cy=L.top+L.height/2,b.x=(M.clientX-b.cx)/(L.width/2),b.y=(M.clientY-b.cy)/(L.height/2),m.preventDefault()},{passive:!1});const g=m=>{for(const M of Array.from(m.changedTouches))if(M.identifier===b.id){const L=O.getBoundingClientRect();let R=(M.clientX-b.cx)/(L.width/2),q=(M.clientY-b.cy)/(L.height/2);const J=Math.hypot(R,q);J>1&&(R/=J,q/=J),b.x=R,b.y=q,Q.style.transform="translate("+R*34+"px,"+q*34+"px)"}else M.identifier===I.id&&(de.lookDX+=(M.clientX-I.x)*.0048,de.lookDY+=(M.clientY-I.y)*.0048,I.x=M.clientX,I.y=M.clientY);m.preventDefault()},D=m=>{for(const M of Array.from(m.changedTouches))M.identifier===b.id&&(b.id=-1,b.x=b.y=0,Q.style.transform=""),M.identifier===I.id&&(I.id=-1)};t.addEventListener("touchstart",m=>{if(ce!=="play")return;const M=m.changedTouches[0];I.id<0&&(I.id=M.identifier,I.x=M.clientX,I.y=M.clientY),m.preventDefault()},{passive:!1}),window.addEventListener("touchmove",g,{passive:!1}),window.addEventListener("touchend",D),window.addEventListener("touchcancel",D),Me("btn-crouch").addEventListener("click",()=>Ne=!Ne),Me("btn-run").addEventListener("click",()=>{Re=!Re,Me("btn-run").classList.toggle("on",Re)}),Me("btn-torch").addEventListener("click",()=>e.set("flashlight",!e.value.flashlight));const N=[["exposure",m=>(m>=0?"+":"")+m.toFixed(1)+" EV"],["bodycam",m=>Math.round(m*100)+"%"],["motion",m=>Math.round(m*100)+"%"],["sharpness",m=>Math.round(m*100)+"%"]];for(const[m,M]of N){const L=Me("s-"+m),R=Me("o-"+m);L.value=String(e.value[m]),R.textContent=M(Number(L.value)),L.addEventListener("input",()=>{e.set(m,Number(L.value)),R.textContent=M(Number(L.value))})}const u=Me("s-quality"),p=()=>u.querySelectorAll("button").forEach(m=>m.classList.toggle("on",m.dataset.q===e.value.quality));p(),u.querySelectorAll("button").forEach(m=>m.addEventListener("click",()=>{const M=m.dataset.q;e.set("quality",M),a.setQuality(jt[M]),_(),v(),p(),Ee(jt[M].label)}));const y=Me("s-time");y.value=e.value.time,y.addEventListener("change",()=>{e.set("time",y.value),v()});const w=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[m,M]of w){const L=Me(m);L.checked=!!e.value[M],L.addEventListener("change",()=>e.set(M,L.checked))}e.on((m,M)=>{for(const[L,R]of w)R===M&&(Me(L).checked=!!m[R]);M==="sound"&&(B.setEnabled(m.sound),m.sound&&B.start())});const k=Me("photo-views");for(const m of uo){const M=document.createElement("button");M.innerHTML="<b>"+m.id+"</b>"+m.label,M.title=m.note+" ("+m.photo+")",M.addEventListener("click",()=>{A(m),ye("play"),Ce()}),k.appendChild(M)}const z=Me("t-compare");z.addEventListener("change",()=>Me("compare").hidden=!z.checked);const P=()=>{a.render(n,s,{time:performance.now()/1e3,dt:1/60});const m=t.toDataURL("image/jpeg",.92),M=document.createElement("a"),L=new Date,R=q=>String(q).padStart(2,"0");M.download="villacana-"+L.getFullYear()+"-"+R(L.getMonth()+1)+"-"+R(L.getDate())+"T"+R(L.getHours())+"-"+R(L.getMinutes())+"-"+R(L.getSeconds())+".jpg",M.href=m,M.click(),Ee("Still saved")};Me("btn-save").addEventListener("click",P),window.addEventListener("resize",_);let E=performance.now(),U=0,T=0,Y=0,Z=0,G="",j=0;const H={camera:s,pipeline:a,scene:n,store:e,world:C,player:V,frames:0,fps:0,openPanel:Oe,goHero:A};window.__pilot=H;const $=m=>{const M=Math.min(.1,(m-E)/1e3);E=m;const L=m/1e3;ne.uTime.value=L;const R=e.value;if(ne.uBounce.value+=((R.bounce?1:0)-ne.uBounce.value)*Math.min(1,M*6),c.intensity=R.flashlight?14:0,ce==="play"&&!ve){const q=J=>ie.has(J)?1:0;de.move.set(q("KeyD")-q("KeyA")+b.x,q("KeyW")+q("ArrowUp")-q("KeyS")-q("ArrowDown")-b.y),de.lookDX+=(q("ArrowRight")-q("ArrowLeft"))*M*1.8,de.run=ie.has("ShiftLeft")||ie.has("ShiftRight")||Re||Math.hypot(b.x,b.y)>.95,de.crouch=Ne,V.update(M,de,R.motion)}else ce==="title"&&(de.lookDX=Math.sin(L*.15)*6e-4,de.lookDY=0,de.move.set(0,0),V.update(M,de,R.motion));if(de.lookDX=0,de.lookDY=0,V.apply(s,ve?0:R.motion,L),i.follow(s),B.update(s.position.x,s.position.y,s.position.z,V.yaw,C.coverAt(V.x,V.z),L),ce==="play"&&o.hud){const q=Ra(V.x,V.z);q!==G&&(G=q,j=L,Me("place").textContent=q),Me("place").style.opacity=L-j<3.5?"1":"0"}C.motes.group.visible=R.shafts,C.motes.bind(l,a.height/(2*Math.tan(s.fov*Math.PI/360))),a.render(n,s,{time:L,dt:M}),U++,Z++,Y+=M,Y>1&&(T=Z/Y,Z=0,Y=0),H.frames=U,H.fps=Math.round(T),requestAnimationFrame($)};V.onStep=m=>B.step(C.surfaceAt(V.x,V.z),m,de.crouch),requestAnimationFrame($)}Ea().catch(o=>ro(String(o&&o.message?o.message:o)));
