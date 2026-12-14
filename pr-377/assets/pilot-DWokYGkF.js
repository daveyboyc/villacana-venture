var lo=Object.defineProperty;var uo=(o,t,e)=>t in o?lo(o,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[t]=e;var D=(o,t,e)=>uo(o,typeof t!="symbol"?t+"":t,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{V as Xe,C as ie,a as pe,D as ho,R as f0,H as Qt,B as $e,F as Ae,O as fo,S as d0,M as we,b as p0,W as Y0,L as Xt,c as We,d as Ke,U as s0,e as po,f as vo,N as mo,g as go,P as wo,h as xo,i as bo,I as X0,j as yo,k as So,l as zo,m as Mo,n as y0,o as ko,p as Po,q as Dt,r as Co,s as K0,t as Z0,G as wt,u as Kt,v as Pt,w as Do,x as ot,Q as Q0,E as To,y as $0,z as J0,A as eo,T as a0,J as Ao,K as Ro,X as qo,Y as to,Z as Eo,_ as Go,$ as S0,a0 as Fo,a1 as Lo,a2 as _o,a3 as No,a4 as Io,a5 as Uo,a6 as Vo}from"./three.module-Bra5MgJu.js";import{w as Ve,g as ft,i as z0}from"./elena_walkway-WbBYrLO8.js";const Oe={x0:-186,x1:-130,z0:14,z1:88},_t={x0:-250,x1:-100,z0:-20,z1:140},Wo=36.4552,jo=-5.05,v0=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.51,z:69.21,yaw:162,pitch:3,fov:62,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:1,ev:-.3,note:"North pool from the west deck: clover pool, glass fence, sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"}];function Bo(o){if(!o)return null;const t=o.toUpperCase();return v0.find(e=>e.id===t)??null}const vt={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},Nt={grain:.019,halo:.032,fringe:0,distort:.103},M0={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function Oo(){const o=new URLSearchParams(location.search),t=o.get("q"),e=o.get("t"),a=r=>{const n=o.get(r);return n?Number(n):null};return{cam:o.get("cam"),hud:o.get("hud")!=="0",quality:t&&t in vt?t:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:o.get("autostart")==="1"||o.has("cam"),w:a("w"),h:a("h"),debug:o.get("debug")}}const Tt=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function It(){const o=new ho(new Uint16Array(4),1,1,1);return o.format=f0,o.type=Qt,o.needsUpdate=!0,o}const ne={uTime:{value:0},uSunDir:{value:new pe(0,1,0)},uSunColor:{value:new ie(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new ie(.8,.6,.4)},uSkyZenith:{value:new ie(.1,.2,.4)},uSkyMid:{value:new ie(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new ie(1,.5,.2)},uSkyGround:{value:new ie(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:It()},uProbeB:{value:It()},uProbeC:{value:It()},uProbeD:{value:It()},uProbeOrigin:{value:new pe(0,0,0)},uProbeSize:{value:new pe(1,1,1)},uProbeOn:{value:0},uPcss:{value:new Xe(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new Xe(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new Xe(0,0,-100,1))},uGroundBounce:{value:new ie(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new Xe(0,0,0,0))},uSkyWarm:{value:0}},m0=new $e;m0.setAttribute("position",new Ae([-1,-1,0,3,-1,0,-1,3,0],3));m0.setAttribute("uv",new Ae([0,0,2,0,0,2],2));const Ho="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Lt=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,Yo=new fo(-1,1,1,-1,0,1),oo=new d0,g0=new we(m0,void 0);g0.frustumCulled=!1;oo.add(g0);function Ze(o,t,e={}){return new p0({vertexShader:Ho,fragmentShader:o,uniforms:t,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Qe(o,t,e){g0.material=t,o.setRenderTarget(e),o.render(oo,Yo)}function at(o,t,e={}){return new Y0(Math.max(1,Math.floor(o)),Math.max(1,Math.floor(t)),{type:Qt,format:f0,minFilter:Xt,magFilter:Xt,depthBuffer:!1,generateMipmaps:!1,...e})}const Xo=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${Lt}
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
}`,Ko=`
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
}`;class Zo{constructor(t,e){D(this,"rt");D(this,"tmp");D(this,"gtao");D(this,"blur");D(this,"frame",0);this.rt=at(t,e,{type:s0}),this.tmp=at(t,e,{type:s0}),this.gtao=Ze(Xo,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Ke},uProj:{value:new Ke},uRes:{value:new We(t,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Ze(Ko,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new We(1/t,1/e)},uProjInv:{value:new Ke}})}resize(t,e){this.rt.setSize(t,e),this.tmp.setSize(t,e),this.gtao.uniforms.uRes.value.set(t,e),this.blur.uniforms.uTexel.value.set(1/t,1/e)}render(t,e,a,r){const n=this.gtao.uniforms;n.tDepth.value=a,n.tG.value=r,n.uProjInv.value.copy(e.projectionMatrixInverse),n.uProj.value.copy(e.projectionMatrix),n.uFrame.value=this.frame++%16,Qe(t,this.gtao,this.tmp);const s=this.blur.uniforms;s.tAO.value=this.tmp.texture,s.tDepth.value=a,s.uProjInv.value.copy(e.projectionMatrixInverse),Qe(t,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const Qo=`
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
}`,$o=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class Jo{constructor(t,e){D(this,"down",[]);D(this,"up",[]);D(this,"downMat");D(this,"upMat");D(this,"levels",5);this.downMat=Ze(Qo,{tSrc:{value:null},uTexel:{value:new We},uClamp:{value:40}}),this.upMat=Ze($o,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new We},uMix:{value:.9}}),this.build(t,e)}build(t,e){for(const a of[...this.down,...this.up])a.dispose();this.down=[],this.up=[];for(let a=0;a<this.levels;a++){const r=Math.pow(2,a+1);this.down.push(at(t/r,e/r)),this.up.push(at(t/r,e/r))}}resize(t,e){this.build(t,e)}get output(){return this.up[0].texture}render(t,e,a,r){let n=e,s=a,i=r;for(let f=0;f<this.levels;f++)this.downMat.uniforms.tSrc.value=n,this.downMat.uniforms.uTexel.value.set(1/s,1/i),Qe(t,this.downMat,this.down[f]),n=this.down[f].texture,s=this.down[f].width,i=this.down[f].height;let u=this.down[this.levels-1].texture,l=this.down[this.levels-1].width,h=this.down[this.levels-1].height;for(let f=this.levels-1;f>=0;f--)this.upMat.uniforms.tLow.value=u,this.upMat.uniforms.tHigh.value=this.down[f].texture,this.upMat.uniforms.uTexel.value.set(1/l,1/h),this.upMat.uniforms.uMix.value=f===this.levels-1?0:.85,Qe(t,this.upMat,this.up[f]),u=this.up[f].texture,l=this.up[f].width,h=this.up[f].height}dispose(){for(const t of[...this.down,...this.up])t.dispose()}}const es=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${Lt}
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
}`,ts=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${Lt}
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
}`,os=`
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
}`;class ss{constructor(t,e){D(this,"merged");D(this,"ldr");D(this,"fxaa");D(this,"merge");D(this,"comp");this.merged=at(t,e,{generateMipmaps:!0,minFilter:po}),this.ldr=at(t,e,{type:s0}),this.fxaa=Ze(os,{tSrc:{value:null},uRes:{value:new We(t,e)}}),this.merge=Ze(es,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new We(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new Xe(0,0,0,0)},uGRes:{value:new We(t,e)}}),this.comp=Ze(ts,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new We(t,e)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:Nt.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:Nt.halo},uFringe:{value:Nt.fringe},uDistort:{value:Nt.distort},uAutoExp:{value:1},uSunUV:{value:new pe},uSunCol:{value:new ie},uFlare:{value:1},uGlare:{value:new pe},uWarm:ne.uSkyWarm})}resize(t,e){this.merged.setSize(t,e),this.ldr.setSize(t,e),this.comp.uniforms.uRes.value.set(t,e),this.fxaa.uniforms.uRes.value.set(t,e),this.merge.uniforms.uGRes.value.set(t,e)}setHaze(t,e,a,r){this.merge.uniforms.uHazeCol.value.set(t,e,a,r)}mergeInputs(t,e,a,r,n,s,i,u,l){const h=this.merge.uniforms;h.tDepth.value=i??null,u&&(h.uNear.value=u.near,h.uFar.value=u.far),l&&h.uShaftRes.value.copy(l),h.tColor.value=e,h.tG.value=a,h.tAO.value=r,h.tShaft.value=n,h.tSSR.value=s,h.uAO.value=r?1:0,h.uShaft.value=n?1:0,h.uSSR.value=s?1:0,Qe(t,this.merge,this.merged)}finish(t,e,a,r,n){const s=this.comp.uniforms;s.uSunUV.value.copy(n.sunUV),s.uSunCol.value.copy(n.sunCol),s.uFlare.value=n.flare,n.glare?s.uGlare.value.copy(n.glare):s.uGlare.value.set(0,0,0),s.tHdr.value=e,s.tBloom.value=a,s.tExp.value=r,s.tG.value=n.gbuf,s.uEV.value=n.ev,s.uBodycam.value=n.bodycam,s.uSharp.value=n.sharp,s.uGrain.value=n.grain,s.uTime.value=n.time,s.uTone.value=n.tone,s.uAutoExp.value=n.auto?1:0,Qe(t,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Qe(t,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const as=`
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
}`;class ns{constructor(){D(this,"a",at(1,1));D(this,"b",at(1,1));D(this,"mat");D(this,"first",1);this.mat=Ze(as,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new We(1,1)}})}get texture(){return this.a.texture}render(t,e,a,r,n,s){const i=this.mat.uniforms;i.tColor.value=e,i.tG.value=s,i.tPrev.value=this.a.texture,i.uDt.value=Math.min(n,.1),i.uFirst.value=this.first,i.uSize.value.set(a,r),this.first=0,Qe(t,this.mat,this.b);const u=this.a;this.a=this.b,this.b=u}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const rs=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[4]; uniform vec4 uAirB[4]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${Lt}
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
}`;class is{constructor(t,e,a,r){D(this,"rt");D(this,"mat");D(this,"frame",0);D(this,"invVP",new Ke);this.rt=at(t,e);const n=[0,1,2,3].map(()=>new Xe),s=[0,1,2,3].map(()=>new Xe);r.slice(0,4).forEach((i,u)=>{n[u].set(i.cx,i.cz,i.halfLen,i.halfWidth),s[u].set(i.ax,i.az,i.density,i.height)}),this.mat=Ze(rs,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Ke},uCam:{value:new pe},uSunDir:{value:new pe},uSunColor:{value:new ie},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:n},uAirB:{value:s}},{STEPS:String(a)})}setSteps(t){this.mat.defines.STEPS=String(t),this.mat.needsUpdate=!0}resize(t,e){this.rt.setSize(t,e)}render(t,e,a,r,n,s){const i=r.shadow.map;if(!i)return!1;const u=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),u.tDepth.value=a,u.tShadow.value=i.texture,u.uShadowMat.value.copy(r.shadow.matrix),u.uCam.value.copy(e.position),u.uSunDir.value.copy(r.position).sub(r.target.position).normalize(),u.uSunColor.value.copy(n),u.uFrame.value=this.frame++%32,u.uTime.value=performance.now()/1e3,u.uNear.value=e.near,u.uFar.value=e.far,u.uGain.value=s,u.uBias.value=Math.abs(r.shadow.bias)*1.5+2e-4,Qe(t,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const cs=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${Lt}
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
}`;class ls{constructor(t,e,a){D(this,"rt");D(this,"mat");D(this,"frame",0);this.rt=at(t,e),this.mat=Ze(cs,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Ke},uProjInv:{value:new Ke},uFrame:{value:0}},{SSR_STEPS:String(a)})}resize(t,e){this.rt.setSize(t,e)}render(t,e,a,r,n){const s=this.mat.uniforms;s.tColor.value=a,s.tDepth.value=r,s.tG.value=n,s.uProj.value.copy(e.projectionMatrix),s.uProjInv.value.copy(e.projectionMatrixInverse),s.uFrame.value=this.frame++%16,Qe(t,this.mat,this.rt)}dispose(){this.rt.dispose()}}const us=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class hs{constructor(t,e){D(this,"renderer");D(this,"sceneRT");D(this,"width",2);D(this,"height",2);D(this,"preset",vt.balanced);D(this,"caps");D(this,"ao",null);D(this,"shafts",null);D(this,"ssr",null);D(this,"bloom");D(this,"exposure",new ns);D(this,"comp");D(this,"debugMat",Ze(us,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));D(this,"airs",[]);D(this,"sun",null);D(this,"sunColor",new ie(1,1,1));D(this,"shaftGain",1);D(this,"flare",1);D(this,"glareWorld",null);D(this,"glareAmt",0);D(this,"glareV",new pe);D(this,"hazeDensity",.03);D(this,"hazeScale",1.1);D(this,"preRender",[]);D(this,"debug",null);D(this,"fixedExposure",null);D(this,"viewEV",0);D(this,"sunUV",new pe);D(this,"sunTmp",new pe);D(this,"camera",null);D(this,"shaftResV",new We(1,1));this.settings=e;const a=new vo({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=a,a.toneMapping=mo,a.outputColorSpace=go,a.shadowMap.enabled=!0,a.shadowMap.type=wo,a.shadowMap.autoUpdate=!1,a.autoClear=!0,a.setClearColor(0,1);const r=a.getContext(),n=typeof WebGL2RenderingContext<"u"&&r instanceof WebGL2RenderingContext;this.caps={webgl2:n,halfFloat:!!r.getExtension("EXT_color_buffer_half_float")||!!r.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:n?r.getParameter(r.MAX_SAMPLES):0}}setMergeHaze(){const t=ne.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,t>0?this.hazeDensity*t:0)}setQuality(t){this.preset=t,this.build()}fit(t,e,a,r=1){let n=t*a,s=e*a;const i=this.preset.maxPixels,u=Math.min(1,Math.sqrt(i/(n*s)))*r;n=Math.max(2,Math.round(n*u)),s=Math.max(2,Math.round(s*u)),!(n===this.width&&s===this.height&&this.sceneRT)&&(this.width=n,this.height=s,this.renderer.setPixelRatio(1),this.renderer.setSize(n,s,!1),this.build())}build(){var l,h,f,c;const t=this.width,e=this.height,a=this.preset,r=Math.min(a.msaa,this.caps.maxSamples);this.caps.msaa=r,(l=this.sceneRT)==null||l.dispose();const n=new xo(t,e);n.type=bo,this.sceneRT=new Y0(t,e,{type:Qt,format:f0,count:2,samples:r,minFilter:Xt,magFilter:Xt,depthBuffer:!0,depthTexture:n,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const s=m=>[Math.max(2,Math.round(t*m)),Math.max(2,Math.round(e*m))];if((h=this.ao)==null||h.dispose(),this.ao=null,a.gtao!=="off"){const[m,g]=s(a.gtao==="half"?.5:1);this.ao=new Zo(m,g)}(f=this.shafts)==null||f.dispose();const[i,u]=s(a.rayScale);if(this.shafts=new is(i,u,a.steps,this.airs),(c=this.ssr)==null||c.dispose(),this.ssr=null,a.ssr!=="off"){const[m,g]=s(a.ssr==="half"?.5:1);this.ssr=new ls(m,g,a.ssr==="full"?40:28)}this.bloom?this.bloom.resize(t,e):this.bloom=new Jo(t,e),this.comp?this.comp.resize(t,e):this.comp=new ss(t,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(t){this.airs=t,this.sceneRT&&this.build()}render(t,e,a){const r=this.renderer,n=this.settings();for(const c of this.preRender)c(r,t,e);this.camera=e,ne.uExpTex.value=this.exposure.texture,r.setRenderTarget(this.sceneRT),r.setClearColor(0,1),r.clear(!0,!0,!0),r.render(t,e);const s=this.sceneRT.depthTexture,i=this.sceneRT.textures[0],u=this.sceneRT.textures[1];let l=null;this.ao&&n.ao&&(this.ao.render(r,e,s,u),l=this.ao.rt.texture);let h=null;this.shafts&&n.shafts&&this.sun&&this.shafts.render(r,e,s,this.sun,this.sunColor,this.shaftGain)&&(h=this.shafts.rt.texture);let f=null;this.ssr&&n.reflections&&(this.ssr.render(r,e,i,s,u),f=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(r,i,u,l,h,f,s,e,this.shaftRes()),this.finishFrom(this.comp.merged.texture,a,n),r.setRenderTarget(null)}finishFrom(t,e,a){const r=this.renderer;if(this.bloom.render(r,t,this.width,this.height),this.exposure.render(r,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const n=this.debugMat.uniforms;let s=t;n.uMode.value=0,this.debug==="ao"&&this.ao?(s=this.ao.rt.texture,n.uMode.value=0):this.debug==="shafts"&&this.shafts?(s=this.shafts.rt.texture,n.uMode.value=2,n.uScale.value=1):this.debug==="g"?(s=this.sceneRT.textures[1],n.uMode.value=2,n.uScale.value=1):this.debug==="depth"?(s=this.sceneRT.depthTexture,n.uMode.value=1):this.debug==="ssr"&&this.ssr?(s=this.ssr.rt.texture,n.uMode.value=2):this.debug==="bloom"?(s=this.bloom.output,n.uMode.value=2,n.uScale.value=1):this.debug==="hdr"&&(s=this.sceneRT.textures[0],n.uMode.value=2,n.uScale.value=.3),n.tSrc.value=s,Qe(r,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const n=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),s=n.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new pe(0,0,-1).applyQuaternion(this.camera.quaternion).dot(n)>0&&Math.abs(s.x)<.98&&Math.abs(s.y)<.98&&this.sunUV.set(s.x*.5+.5,s.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const n=this.glareWorld.clone().project(this.camera),s=this.glareWorld.clone().sub(this.camera.position),i=new pe(0,0,-1).applyQuaternion(this.camera.quaternion);s.dot(i)>0&&Math.abs(n.x)<.95&&Math.abs(n.y)<.95&&this.glareV.set(n.x*.5+.5,n.y*.5+.5,this.glareAmt)}this.comp.finish(r,t,this.bloom.output,this.exposure.texture,{glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:a.exposure+this.viewEV,bodycam:a.bodycam,sharp:a.sharpness,grain:a.grain?.019:0,time:e.time,tone:a.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(t,e){const a=this.renderer,r=this.settings();for(const f of this.preRender)f(a,t,e);a.setRenderTarget(this.sceneRT),a.setClearColor(0,1),a.clear(!0,!0,!0),a.render(t,e);const n=this.sceneRT.depthTexture,s=this.sceneRT.textures[0],i=this.sceneRT.textures[1];let u=null;this.ao&&r.ao&&(this.ao.render(a,e,n,i),u=this.ao.rt.texture);let l=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(a,e,n,this.sun,this.sunColor,this.shaftGain)&&(l=this.shafts.rt.texture);let h=null;return this.ssr&&r.reflections&&(this.ssr.render(a,e,s,n,i),h=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(a,s,i,u,l,h,n,e,this.shaftRes()),this.comp.merged.texture}}const tt=Math.PI/180;function fs(o,t,e){const r=o.getTime()/864e5+24405875e-1-2451545,n=(280.46+.9856474*r)%360,s=(357.528+.9856003*r)%360*tt,i=(n+1.915*Math.sin(s)+.02*Math.sin(2*s))*tt,u=(23.439-4e-7*r)*tt,l=Math.asin(Math.sin(u)*Math.sin(i)),h=Math.atan2(Math.cos(u)*Math.sin(i),Math.cos(i)),c=((280.46061837+360.98564736629*r)%360+e)*tt-h,m=t*tt,g=Math.sin(m)*Math.sin(l)+Math.cos(m)*Math.cos(l)*Math.cos(c),R=Math.asin(g),q=Math.atan2(Math.sin(c),Math.cos(c)*Math.sin(m)-Math.tan(l)*Math.cos(m))+Math.PI;return{elevation:R/tt,azimuth:(q/tt%360+360)%360}}function ds(o){const t=o.elevation*tt,e=o.azimuth*tt;return[Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t)]}function ps(o){const t=Math.max(o,1.5),e=1/(Math.sin(t*tt)+.15*Math.pow(t+3.885,-1.253)),r=[.115,.17,.27].map(s=>Math.exp(-s*e)),n=Math.max(...r);return[r[0]/n,r[1]/n,r[2]/n]}const vs={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},kt={el:NaN,az:NaN},lt={el:NaN,az:NaN};function k0(o){const t=vs[o],e=fs(new Date(t.when),Wo,jo);t.el!==void 0&&t.az!==void 0&&(e.elevation=t.el,e.azimuth=t.az),o==="golden"&&Number.isFinite(lt.el)&&Number.isFinite(lt.az)&&(e.elevation=lt.el,e.azimuth=lt.az),Number.isFinite(kt.el)&&(e.elevation=kt.el),Number.isFinite(kt.az)&&(e.azimuth=kt.az);const a=ds(e),r=new pe(a[0],a[1],a[2]).normalize(),n=ps(o==="golden"?Math.min(e.elevation,ne.uSkyWarm.value>0?5.5:8.5):e.elevation),s=new ie(n[0],n[1],n[2]);return ne.uSunDir.value.copy(r),ne.uSunColor.value.copy(s),ne.uSunIntensity.value=t.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),ne.uSkyHorizon.value.setRGB(...t.horizon),ne.uSkyMid.value.setRGB(...t.mid),ne.uSkyZenith.value.setRGB(...t.zenith),ne.uSkyGlow.value.setRGB(...t.glow),ne.uSkyGround.value.setRGB(...t.ground),{preset:o,sun:e,dir:r,colour:s}}const ms=`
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
}`,gs=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,P0=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${ms}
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
}`;function C0(o,t){const e={};o?e.MRT="1":e.ENVCOOL="1",t&&(e.DISC="1",e.MOUNTAINS="1");const a=o?P0:P0.replace("layout(location = 1) out highp vec4 gNormal;","");return new p0({vertexShader:gs,fragmentShader:a,defines:e,uniforms:{uSunDir:ne.uSunDir,uSunColor:ne.uSunColor,uSkyHorizon:ne.uSkyHorizon,uSkyMid:ne.uSkyMid,uSkyGain:o?ne.uSkyGain:{value:1},uExpTex:ne.uExpTex,uSkyZenith:ne.uSkyZenith,uSkyGlow:ne.uSkyGlow,uSkyGround:ne.uSkyGround,uSkyWarm:ne.uSkyWarm,uDisc:{value:60}},side:Mo,depthWrite:!1,depthTest:!1,toneMapped:!1})}class ws{constructor(t){D(this,"dome");D(this,"cubeRT");D(this,"cubeCam");D(this,"capScene",new d0);D(this,"pmrem");D(this,"envRT",null);this.renderer=t;const e=new X0(1,3);this.dome=new we(e,C0(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const a=new we(e,C0(!1,!1));a.frustumCulled=!1,this.capScene.add(a),this.cubeRT=new yo(128,{type:Qt,generateMipmaps:!1}),this.cubeCam=new So(.1,10,this.cubeRT),this.pmrem=new zo(t)}refreshEnvironment(t){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,t.environment=e.texture}follow(t){this.dome.position.copy(t.position),this.dome.scale.setScalar(100)}}function xs(){const o=y0.shadowmap_pars_fragment;if(o.includes("PILOT_PCSS"))return;const t=`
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
float getShadowOrig(`;y0.shadowmap_pars_fragment=o.replace("float getShadow(",t)}function bs(o,t,e){const a=new pe((Oe.x0+Oe.x1)/2,2,(Oe.z0+Oe.z1)/2);o.target.position.copy(a),o.target.updateMatrixWorld();const r=a.clone().addScaledVector(t,200);o.position.copy(r),o.updateMatrixWorld();const n=o.shadow.camera;n.position.copy(r),n.lookAt(a),n.updateMatrixWorld(!0);const s=n.matrixWorldInverse.copy(n.matrixWorld).invert(),i=[Oe.x0-3,Oe.x1+3],u=[Oe.z0-3,Oe.z1+3];let l=1/0,h=-1/0,f=1/0,c=-1/0;const m=new pe;for(const Pe of i)for(const b of u)for(const H of[-.5,8])m.set(Pe,H,b).applyMatrix4(s),l=Math.min(l,m.x),h=Math.max(h,m.x),f=Math.min(f,m.y),c=Math.max(c,m.y);let g=1/0,R=-1/0;for(const Pe of[_t.x0,_t.x1])for(const b of[_t.z0,_t.z1])for(const H of[-1,14])m.set(Pe,H,b).applyMatrix4(s),g=Math.min(g,-m.z),R=Math.max(R,-m.z);n.left=l,n.right=h,n.bottom=f,n.top=c,n.near=Math.max(.5,g-5),n.far=R+5,n.updateProjectionMatrix();const q=h-l,S=c-f,j=e/Math.max(q,S),K=Math.min(e,Math.max(256,Math.ceil(q*j/64)*64)),J=Math.min(e,Math.max(256,Math.ceil(S*j/64)*64));o.shadow.mapSize.set(K,J),o.shadow.map&&(o.shadow.map.dispose(),o.shadow.map=null);const T=n.far-n.near,ve=Math.max(q,S)/e;return o.shadow.bias=-.05/T,o.shadow.normalBias=ve*2.6,o.shadow.radius=1,ne.uPcss.value.set(T,ve,2*Math.tan(.265*Math.PI/180),14),{range:T,texelM:ve}}const D0="villacana-pilot-settings-v2";class T0{constructor(t={}){D(this,"value");D(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(D0)??"{}")}catch{}this.value={...M0,...e,...t},this.value.quality in vt||(this.value.quality=M0.quality)}set(t,e){if(this.value[t]!==e){this.value[t]=e;try{localStorage.setItem(D0,JSON.stringify(this.value))}catch{}for(const a of this.listeners)a(this.value,t)}}on(t){this.listeners.push(t)}static defaultQuality(t){return t?"performance":"balanced"}}const ys=`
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
`,Ss=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,zs=`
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
`;function Re(o){const t={color:16777215,roughness:1,metalness:0,...o.params??{}},e=o.physical?new ko({...t,clearcoat:1}):new Po(t);return e.shadowSide=Dt,e.onBeforeCompile=a=>{if(a.uniforms.uTime=ne.uTime,a.uniforms.uWind=ne.uWind,a.uniforms.uSunDir=ne.uSunDir,a.uniforms.uSunColor=ne.uSunColor,a.uniforms.uBounce=ne.uBounce,a.uniforms.uProbeOn=ne.uProbeOn,a.uniforms.uProbeA=ne.uProbeA,a.uniforms.uProbeB=ne.uProbeB,a.uniforms.uProbeC=ne.uProbeC,a.uniforms.uProbeD=ne.uProbeD,a.uniforms.uProbeOrigin=ne.uProbeOrigin,a.uniforms.uProbeSize=ne.uProbeSize,a.uniforms.uPcss=ne.uPcss,a.uniforms.uFlash=ne.uFlash,a.uniforms.uCoverA=ne.uCoverA,a.uniforms.uCoverB=ne.uCoverB,a.uniforms.uGroundBounce=ne.uGroundBounce,a.uniforms.uSkyWarm=ne.uSkyWarm,o.uniforms)for(const n of Object.keys(o.uniforms))a.uniforms[n]=o.uniforms[n];a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${Ss}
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
${ys}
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
      #endif`),r=r.replace("#include <lights_fragment_maps>",zs),r=r.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${o.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${o.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),r=r.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${o.translucency||o.key==="foliagecore"?" + 2.0":""}, ${o.transparent?"0.0":"g_sunVis"});`),a.fragmentShader=r},e.customProgramCacheKey=()=>o.key,e}function Jt(o){let t=0;for(let e=0;e<o.length;e++){const a=o[e],r=o[(e+1)%o.length];t+=a[0]*r[1]-r[0]*a[1]}return t/2}function dt(o,t,e){let a=!1;for(let r=0,n=e.length-1;r<e.length;n=r++){const s=e[r][0],i=e[r][1],u=e[n][0],l=e[n][1];i>t!=l>t&&o<(u-s)*(t-i)/(l-i)+s&&(a=!a)}return a}function w0(o,t){const e=Math.hypot(t[0],t[1]),a=t[0]/e,r=t[1]/e;return{ox:o[0],oz:o[1],ax:a,az:r,cx:-r,cz:a}}function Ft(o,t,e){const a=t-o.ox,r=e-o.oz;return[a*o.ax+r*o.az,a*o.cx+r*o.cz]}function he(o,t,e){return[o.ox+o.ax*t+o.cx*e,o.oz+o.az*t+o.cz*e]}const Ye=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[[-164.75,18.93],[-145.08,52.69]],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},{id:"elena-south",name:"Calle Elena (south)",pts:[[-153.67,57.81],[-149,65.4]],hw:.75,front:1.9,walk:[0,2.3],kind:1},{id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.35,75.7],[-163.6,83.7],[-162.4,86.6]],hw:.85,front:2.3,walk:[0,9.6],kind:2}],Se=w0(Ve.frame.origin,Ve.frame.along),Ue=Ve.frame.length,de=Ve.frame.halfWidth,fe=Ve.level.rise,Et=fe+2.65,Ht=.087,Zt=.94,Ct=.94,x0=Ve.doors.map(o=>{const t=Math.max(o.along,Ve.level.rampLength+Ct+.26+o.width/2),e=o.width/2+.26+Ct/2;return{...o,along:t,bays:[t-e,t+e]}});function n0(o,t,e=0){return Math.abs(t)<=de+Zt-e&&x0.some(a=>a.side*t>0&&a.bays.some(r=>Math.abs(r-o)<Ct/2-e))}const Ut=ft.points.map(([o,t])=>Ft(Se,o,t)),Te={a0:Ue,a1:(Ut[0][0]+Ut[1][0])/2,hw:Math.abs(Ut[0][1]-Ut[1][1])/2},Ms={a0:-1.6},Ge={a0:Te.a1,a1:Te.a1+5,hw:1.7,path:.95},qe=w0([-170.75,68.45],[.3,.954]),Ne=7.4,De=1.45,ct=2.85,st=[-177.4,20.15],b0=[[0,0,3.55],[-2.45,0,2.6],[2.45,0,2.6],[0,-2.45,2.6],[0,2.45,2.6]],St=-.16,re={x0:-185,x1:-168.3,z0:10.6,z1:29.4},nt={x0:-183.7,x1:-171,z0:13.6,z1:26.7,gate:[18.9,21.3]};function A0(o){const t=Math.cos(o),e=Math.sin(o);let a=0;for(const[r,n,s]of b0){const i=r*t+n*e,u=r*r+n*n-s*s,l=i*i-u;l>=0&&(a=Math.max(a,i+Math.sqrt(l)))}return a}function ks(o,t,e=0){const a=o-st[0],r=t-st[1];for(const[n,s,i]of b0)if((a-n)**2+(r-s)**2<(i+e)**2)return!0;return!1}const Le=[{id:"walk-apron",f:Se,a0:Ms.a0,a1:.02,c0:-de,c1:de,kind:1,y:0},{id:"walkway",f:Se,a0:0,a1:Ue,c0:-de,c1:de,kind:2,y:fe},{id:"walk-court",f:Se,a0:Te.a0,a1:Te.a1,c0:-Te.hw,c1:Te.hw,kind:2,y:fe},{id:"miguel",f:qe,a0:-.6,a1:Ne,c0:-De,c1:De,kind:2,y:0},{id:"junction",f:w0([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:Se,a0:Ge.a0,a1:Ge.a1-.5,c0:-.95,c1:Ge.path,kind:1,y:fe}];function Ps(o,t){if(o<0)return 0;const{rampAcross:e,rampLength:a,risers:r}=Ve.level;return t>e[0]?Math.min(1,o/a)*fe:fe*r.filter(n=>o>=n).length/r.length}function Cs(o,t){const[e,a]=Ft(Se,o,t);return e>=0&&e<=Ue&&Math.abs(a)<=de?Ps(e,a):n0(e,a)?fe+Ht:e>Ue&&e<=Te.a1&&Math.abs(a)<=Te.hw||e>Te.a1&&e<=Ge.a1+.3&&Math.abs(a)<=Ge.hw+.3?fe:0}function mt(o,t,e){let a={d:1/0,s:0,side:0},r=0;for(let n=0;n+1<o.pts.length;n++){const s=o.pts[n],i=o.pts[n+1],u=i[0]-s[0],l=i[1]-s[1],h=Math.hypot(u,l);let f=((t-s[0])*u+(e-s[1])*l)/(h*h);f=Math.max(0,Math.min(1,f));const c=s[0]+u*f,m=s[1]+l*f,g=Math.hypot(t-c,e-m);g<a.d&&(a={d:g,s:r+f*h,side:Math.sign(u*(e-s[1])-l*(t-s[0]))}),r+=h}return a}function Ie(o,t,e,a=0){const[r,n]=Ft(o.f,t,e);return r>=o.a0-a&&r<=o.a1+a&&n>=o.c0-a&&n<=o.c1+a}function pt(o,t,e,a,r){return[he(o,t,a),he(o,e,a),he(o,e,r),he(o,t,r)]}function Ds(o,t){const e=[];for(let a=0;a+1<o.pts.length;a++){const r=o.pts[a],n=o.pts[a+1],s=n[0]-r[0],i=n[1]-r[1],u=Math.hypot(s,i),l=s/u,h=i/u,f=-h*t,c=l*t,m=.02;if(e.push([[r[0]-l*m+f,r[1]-h*m+c],[n[0]+l*m+f,n[1]+h*m+c],[n[0]+l*m-f,n[1]+h*m-c],[r[0]-l*m-f,r[1]-h*m-c]]),a>0){const g=[];for(let R=0;R<16;R++){const q=R/16*Math.PI*2;g.push([r[0]+Math.cos(q)*t,r[1]+Math.sin(q)*t])}e.push(g)}}return e}const Ts=new Xe(Se.ox,Se.oz,Se.ax,Se.az),so=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function R0(o=new ie(1,1,1),t="stucco"){return Re({key:t,uniforms:{uTint:{value:o},uWalkF:{value:Ts},uStains:ne.uStains},surface:so+`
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
}`})}function As(){return Re({key:"painted",surface:so+`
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
}`})}const ao=`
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
`;function Rs(o){return Re({key:"ground",physical:!0,uniforms:o,surface:ao+`
uniform vec4 uLaneA[8]; uniform vec4 uLaneB[8];
uniform vec4 uRectA[8]; uniform vec4 uRectB[8]; uniform vec4 uRectC[8];
uniform vec4 uMatA[4];
uniform vec4 uPool[5];
uniform vec4 uDeck;
uniform vec4 uFence;
vec3 lawn(vec2 p, out float rough, out float h){
  float n = fbm2(p * 0.8);
  float blades = mix(0.3, vnoise2(p * vec2(160.0, 40.0)) * vnoise2(p * vec2(40.0, 170.0)), resolved(0.02));
  float stripe = step(0.5, fract(p.x / 1.4 + 0.08 * sin(p.y * 0.3)));
  vec3 c = mix(vec3(0.08, 0.17, 0.035), vec3(0.16, 0.29, 0.06), n);
  c *= 0.86 + 0.2 * stripe;
  c *= 0.75 + 0.5 * blades;
  float dry = smoothstep(0.62, 0.8, fbm2(p * 0.35 + 6.0));
  c = mix(c, vec3(0.2, 0.18, 0.07), dry * 0.4);
  rough = 0.92;
  h = blades * 0.004 + n * 0.002;
  return c;
}
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 p = wp.xz;
  g_fw = pfwidth(p);
  if (wp.y < 0.05) { for (int i = 0; i < 5; i++) { if (length(p - uPool[i].xy) < uPool[i].z - 0.04) discard; } }
  float kind = 0.0; vec2 lp = vec2(0.0); float edgeD = 9.0; float hw = 1.0;
  bool elena = false;
  // One physical paving grid for all the exterior clay paths, including
  // the apron and the junction. Rectangle boundaries only select coverage.
  vec2 laneAxis = normalize(uLaneA[1].zw - uLaneA[1].xy);
  vec2 delta = p - uLaneA[1].xy;
  vec2 grid = vec2(dot(delta,laneAxis), dot(delta,vec2(-laneAxis.y,laneAxis.x)));
  float clayEdge = 10.0;
  float apronEdge = 10.0;
  float best = 9.0;
  for (int i = 0; i < 8; i++) {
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
    // pale travertine inside the glass fence (plus a margin), manicured lawn beyond it
    bool inF = p.x > uFence.x - 0.9 && p.x < uFence.y + 0.9 && p.y > uFence.z - 0.9 && p.y < uFence.w + 0.9;
    kind = inF ? 3.0 : 4.0;
  }
  float rough = 0.9, h = 0.0, glaze = 0.0;
  vec3 c;
  if (kind > 0.5 && kind < 1.5) {
    // IMG_2201: three full columns and a narrow aggregate margin.
    // The margin ends where the paving widens, with a flush mortar joint.
    edgeD = max(0.0,-clayEdge);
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
  // crisp contact occlusion on the pool deck: at the foot of the coping and under each lounger's legs and body
  if (p.x > uDeck.x && p.x < uDeck.y && p.y > uDeck.z && p.y < uDeck.w) {
    float cao = 1.0;
    float dp = 9.0;
    for (int i = 0; i < 5; i++) { if (uPool[i].z > 0.0) dp = min(dp, length(p - uPool[i].xy) - uPool[i].z); }
    cao *= 1.0 - 0.42 * (1.0 - smoothstep(0.36, 0.5, dp)) * smoothstep(0.3, 0.36, dp);
    for (int k = 0; k < 4; k++) {
      vec2 q = p - vec2(-183.0 + 2.4 * float(k), 27.35);
      vec2 aq = abs(q) - vec2(0.3, 0.9);
      cao *= 1.0 - 0.7 * exp(-dot(aq, aq) / 0.0016);
      vec2 bq = max(abs(q) - vec2(0.28, 0.9), 0.0);
      cao *= 1.0 - 0.3 * exp(-dot(bq, bq) / 0.012);
    }
    c *= cao;
    s.ao = min(s.ao, cao);
  }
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
}`})}function qs(o="terracotta"){return Re({key:o,surface:ao+`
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
}`})}function Es(){return Re({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function Gs(){return Re({key:"roof",surface:`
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
}`})}function Vt(o=new ie(.28,.14,.07),t="timber"){return Re({key:t,physical:!0,uniforms:{uTone:{value:o}},surface:`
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
}`})}function q0(o,t){return Re({key:t,uniforms:{uIron:{value:o}},surface:`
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
}`})}function Fs(){return Re({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function Ls(){const o=Re({key:"fenceglass",transparent:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 V = normalize(cameraPosition - wp);
  float f = pow(1.0 - abs(dot(V, wn)), 4.0);
  // polished edges catch the light (the glass reads as panels, not air) and the faces carry a sky sheen
  vec2 ew = max(fwidth(uv), vec2(1e-4));
  vec2 ed = min(uv, 1.0 - uv) / ew;
  float edge = 1.0 - smoothstep(0.6, 2.2, min(ed.x, ed.y));
  float streak = smoothstep(0.55, 0.9, fbm2(vec2(uv.x * 3.0 + uv.y * 2.0, uv.y * 0.6) + wp.xz * 0.2)) * 0.5;
  s.albedo = mix(vec3(0.42, 0.62, 0.6), vec3(0.8, 0.95, 0.92), edge);
  s.alpha = clamp(0.1 + 0.5 * f + 0.05 * streak + 0.75 * edge, 0.0, 0.95);
  s.rough = 0.04;
  s.emissive = vec3(0.36, 0.5, 0.62) * (0.08 + 0.8 * f + 0.12 * streak) + vec3(0.6, 0.75, 0.72) * edge * 0.7;
  return s;
}`});return o.transparent=!0,o.depthWrite=!1,o.side=Dt,o}function _s(){const o=Re({key:"awning",surface:`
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
}`});return o.side=Dt,o}function e0(o="leaves",t=.55){const e=Re({key:o,translucency:!0,uniforms:{uLeafRough:{value:t}},vertexBegin:`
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
}`});return e.side=Dt,e}function E0(o=new ie(.2,.15,.11),t="bark"){return Re({key:t,uniforms:{uBark:{value:o}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function Ns(){return Re({key:"pot",surface:`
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
}`})}function r0(o=null,t=new ie(.78,.78,.74),e="ceramic"){return Re({key:e,physical:!0,params:o?{map:o}:{},uniforms:{uCer:{value:t}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function Is(){return Re({key:"coping",surface:`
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
}`})}function Us(){return Re({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function Vs(){return Re({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function Ws(){return Re({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function js(){return Re({key:"water",physical:!0,surface:`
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
  float dc = length(p - vec2(-177.4, 20.15));
  // deep end around the centre of the clover, shallow toward the rim and the north steps
  float depth = 0.9 + 0.9 * smoothstep(3.8, 0.5, dc);
  vec2 fp = p + R.xz / max(-R.y, 0.25) * depth;
  float fw = pfwidth(fp);
  Tile tt = tileLattice(fp, vec2(0.05), 0.0);
  float tres = 1.0 - smoothstep(0.012, 0.03, fw);
  vec3 tile = mix(vec3(0.4, 0.86, 0.88), vec3(0.54, 0.93, 0.94), mix(0.5, hash21(tt.id), tres));
  float gr = (1.0 - smoothstep(0.0015, 0.003 + fw, tt.edge)) * tres;
  tile = mix(tile, vec3(0.86, 0.92, 0.92), gr * 0.25);
  vec2 lobe = vec2(-177.4, 20.15 - 2.45);
  float lr = length(fp - lobe);
  float inLobe = step(fp.y, lobe.y + 0.4);
  float step1 = inLobe * step(lr, 2.6) * step(1.95, lr);
  float step2 = inLobe * step(lr, 1.95) * step(1.35, lr);
  float sedge = inLobe * (smoothstep(0.05, 0.0, abs(lr - 1.95)) + smoothstep(0.05, 0.0, abs(lr - 1.35))) * step(lr, 2.6);
  // the steps are pale aqua under the water (not white): bright turquoise over the shallows
  tile = mix(tile, vec3(0.7, 0.94, 0.93), max(step1, step2) * 0.85);
  tile = mix(tile, vec3(0.86, 0.96, 0.95), sedge * 0.8);
  depth = mix(depth, 0.3, step1);
  depth = mix(depth, 0.6, step2);
  float cs = causticOrganic(fp * 1.6, t, fw * 1.6);
  // turquoise over the shallows, rich teal-blue in the deep: red goes first, then green
  vec3 absorb = exp(-vec3(1.3, 0.26, 0.12) * depth * 1.7);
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
}`})}function Bs(){return Re({key:"pooltile",physical:!0,surface:`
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
}`})}function G0(o=6){return Re({key:"lanternglass",uniforms:{uGlow:{value:o}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function Os(){const o=Re({key:"lanternpane",transparent:!0,surface:`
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
}`});return o.transparent=!0,o.depthWrite=!1,o.side=Dt,o}function ht(o,t){return Re({key:t,uniforms:{uCloth:{value:o}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function Hs(){return Re({key:"coir",surface:`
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
}`})}function Ys(){return Re({key:"soilmound",surface:`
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
}`})}const F0=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}];class Ce{constructor(){D(this,"pos",[]);D(this,"nor",[]);D(this,"uv",[]);D(this,"idx",[]);D(this,"seeds",[]);D(this,"seed",0);D(this,"extra",{});D(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(t,e){this.extra[t]||(this.extra[t]=new Array(this.vertexCount*e).fill(0),this.extraSize[t]=e)}vertex(t,e,a,r,n){const s=this.vertexCount;this.pos.push(t[0],t[1],t[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(a,r),this.seeds.push(this.seed);for(const i of Object.keys(this.extra)){const u=this.extraSize[i],l=n&&n[i]?n[i]:new Array(u).fill(0);for(let h=0;h<u;h++)this.extra[i].push(l[h])}return s}tri(t,e,a){this.idx.push(t,e,a)}quad(t,e,a,r,n=0,s=0,i){const u=L0(t,e,r),l=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),h=Math.hypot(r[0]-t[0],r[1]-t[1],r[2]-t[2]),f=this.vertex(t,u,n,s,i),c=this.vertex(e,u,n+l,s,i),m=this.vertex(a,u,n+l,s+h,i),g=this.vertex(r,u,n,s+h,i);this.tri(f,c,m),this.tri(f,m,g)}quadUV(t,e,a,r,n,s,i,u){const l=L0(t,e,r),h=this.vertex(t,l,n[0],n[1]),f=this.vertex(e,l,s[0],s[1]),c=this.vertex(a,l,i[0],i[1]),m=this.vertex(r,l,u[0],u[1]);this.tri(h,f,c),this.tri(h,c,m)}box(t,e,a,r,n,s){this.quad([t,e,s],[r,e,s],[r,n,s],[t,n,s],t,e),this.quad([r,e,a],[t,e,a],[t,n,a],[r,n,a],-r,e),this.quad([r,e,s],[r,e,a],[r,n,a],[r,n,s],s,e),this.quad([t,e,a],[t,e,s],[t,n,s],[t,n,a],-a,e),this.quad([t,n,s],[r,n,s],[r,n,a],[t,n,a],t,-s),this.quad([t,e,a],[r,e,a],[r,e,s],[t,e,s],t,a)}obox(t,e,a,r,n,s,i,u){const l=-r,h=a,f=n/2,c=s/2,m=(K,J)=>[t+a*K+l*J,e+r*K+h*J],g=m(-f,-c),R=m(f,-c),q=m(f,c),S=m(-f,c),j=(K,J)=>this.quad([K[0],i,K[1]],[J[0],i,J[1]],[J[0],u,J[1]],[K[0],u,K[1]],0,i);j(R,g),j(q,R),j(S,q),j(g,S),this.quad([g[0],u,g[1]],[S[0],u,S[1]],[q[0],u,q[1]],[R[0],u,R[1]],0,0)}horizontal(t,e,a=!0,r,n=[]){const s=[...t];for(const c of n)s.push(...c);const i=t.map(c=>new We(c[0],c[1])),u=n.map(c=>c.map(m=>new We(m[0],m[1]))),l=Co.triangulateShape(i,u),h=a?[0,1,0]:[0,-1,0],f=this.vertexCount;for(const c of s){const m=r?r(c[0],c[1]):[c[0],c[1]];this.vertex([c[0],e,c[1]],h,m[0],m[1])}for(const c of l){const m=s[c[0]],g=s[c[1]],R=s[c[2]];(g[0]-m[0])*(R[1]-m[1])-(g[1]-m[1])*(R[0]-m[0])<0===a?this.tri(f+c[0],f+c[1],f+c[2]):this.tri(f+c[0],f+c[2],f+c[1])}}merge(t){const e=this.vertexCount;this.pos.push(...t.pos),this.nor.push(...t.nor),this.uv.push(...t.uv),this.seeds.push(...t.seeds);for(const a of t.idx)this.idx.push(a+e)}build(){const t=new $e;t.setAttribute("position",new Ae(this.pos,3)),t.setAttribute("normal",new Ae(this.nor,3)),t.setAttribute("uv",new Ae(this.uv,2)),t.setAttribute("aSeed",new Ae(this.seeds,1));for(const e of Object.keys(this.extra))t.setAttribute(e,new Ae(this.extra[e],this.extraSize[e]));return t.setIndex(this.vertexCount>65535?new K0(this.idx,1):new Z0(this.idx,1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}}function L0(o,t,e){const a=t[0]-o[0],r=t[1]-o[1],n=t[2]-o[2],s=e[0]-o[0],i=e[1]-o[1],u=e[2]-o[2];let l=r*u-n*i,h=n*s-a*u,f=a*i-r*s;const c=Math.hypot(l,h,f)||1;return l/=c,h/=c,f/=c,[l,h,f]}function _e(o){let t=o>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function zt(o){let t=2166136261;for(let e=0;e<o.length;e++)t^=o.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function w(o,t,e){return t+(e-t)*o()}class Be{constructor(t,e,a=!0){D(this,"mats",[]);D(this,"cols",[]);this.geo=t,this.mat=e,this.cast=a}add(t,e){this.mats.push(t.clone()),this.cols.push(e.clone())}build(t){if(!this.mats.length)return null;const e=new Do(this.geo,this.mat,this.mats.length);for(let a=0;a<this.mats.length;a++)e.setMatrixAt(a,this.mats[a]),e.setColorAt(a,this.cols[a]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=t,e.computeBoundingSphere(),e}}function Wt(o=.42){const t=[[0,0],[o*.45,.25],[o*.5,.5],[o*.32,.78],[0,1],[-o*.32,.78],[-o*.5,.5],[-o*.45,.25]],e=[],a=[],r=[];for(const[i,u]of t)e.push(i,u,-Math.abs(i)*.35),a.push(i/o+.5,u),r.push(0,0,1);const n=[];for(let i=1;i<t.length-1;i++)n.push(0,i,i+1);const s=new $e;return s.setAttribute("position",new Ae(e,3)),s.setAttribute("normal",new Ae(r,3)),s.setAttribute("uv",new Ae(a,2)),s.setIndex(n),s.computeVertexNormals(),s}function t0(o=.16,t=.5){const e=[[0,0],[o*.5,.12],[o*.48,.45],[o*.28,.78],[0,1],[-o*.28,.78],[-o*.48,.45],[-o*.5,.12]],a=[],r=[];for(const[i,u]of e)a.push(i,u,-Math.abs(i)*t-u*u*.12),r.push(i/o+.5,u);const n=[];for(let i=1;i<e.length-1;i++)n.push(0,i,i+1);const s=new $e;return s.setAttribute("position",new Ae(a,3)),s.setAttribute("uv",new Ae(r,2)),s.setIndex(n),s.computeVertexNormals(),s}function o0(o=3){const t=[],e=[],a=[];for(let n=0;n<o;n++){const s=n/o*Math.PI*2,i=t.length/3,u=[[0,0,0]];for(let l=0;l<=6;l++){const h=(l/6-.5)*1.6,f=1-Math.abs(h)*.3,c=s+h*.55;u.push([Math.cos(c)*f,Math.sin(c)*f,.25+Math.abs(h)*.1])}for(const l of u)t.push(l[0],l[2],l[1]),e.push(.5+l[0]*.5,.5+l[1]*.5);for(let l=1;l<u.length-1;l++)a.push(i,i+l,i+l+1)}const r=new $e;return r.setAttribute("position",new Ae(t,3)),r.setAttribute("uv",new Ae(e,2)),r.setIndex(a),r.computeVertexNormals(),r}function Xs(o=22,t=.75){const e=[],a=[],r=[],s=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),a.push(.45,0,.55,0,.55,.3,.45,.3),r.push(s,s+1,s+2,s,s+2,s+3);for(let u=0;u<o;u++){const l=(u/(o-1)-.5)*Math.PI*1.25,h=Math.sin(l),f=Math.cos(l),c=.028,m=e.length/3,g=q=>-q*q*.18*(.6+Math.abs(l)),R=4;for(let q=0;q<=R;q++){const S=q/R,j=S*t,K=c*(1-S*.6),J=h*j,T=.55+f*j,ve=g(S)+Math.abs(h)*.05*S;e.push(J-f*K,T+h*K,ve,J+f*K,T-h*K,ve-.01),a.push(0,S,1,S)}for(let q=0;q<R;q++){const S=m+q*2;r.push(S,S+1,S+3,S,S+3,S+2)}}const i=new $e;return i.setAttribute("position",new Ae(e,3)),i.setAttribute("uv",new Ae(a,2)),i.setIndex(r),i.computeVertexNormals(),i}function Ks(o=2.6,t=34){const e=[],a=[],r=[],n=l=>new pe(0,o*(.42*Math.sin(l*Math.PI*.62)-.3*l*l),-l*o),s=l=>n(Math.min(1,l+.01)).sub(n(Math.max(0,l-.01))).normalize();{const h=e.length/3;for(let f=0;f<=14;f++){const c=f/14,m=n(c),g=.035*(1-c*.8);e.push(m.x-g,m.y+.01,m.z,m.x+g,m.y+.01,m.z),a.push(.45,c,.55,c)}for(let f=0;f<14;f++){const c=h+f*2;r.push(c,c+1,c+3,c,c+3,c+2)}}const i=new pe(0,1,0);for(let l=0;l<t;l++){const h=.1+l/t*.88,f=n(h),c=s(h);for(const m of[-1,1]){const g=(.7*Math.sin(Math.min(1,h*1.05+.08)*Math.PI)+.14)*(.9+.2*((l*7+(m>0?3:0))%5)/5),R=new pe(m*.78,.3-h*.35,0).addScaledVector(c,.5).normalize(),q=e.length/3,S=3;for(let j=0;j<=S;j++){const K=j/S,J=f.clone().addScaledVector(R,g*K).addScaledVector(i,-.22*g*K*K),T=.042*(1-K*.75);e.push(J.x-c.x*T,J.y-c.y*T,J.z-c.z*T,J.x+c.x*T,J.y+c.y*T+.004,J.z+c.z*T),a.push(0,K,1,K)}for(let j=0;j<S;j++){const K=q+j*2;r.push(K,K+1,K+3,K,K+3,K+2)}}}const u=new $e;return u.setAttribute("position",new Ae(e,3)),u.setAttribute("uv",new Ae(a,2)),u.setIndex(r),u.computeVertexNormals(),u}const _0=new Ke,N0=new Q0,I0=new To,U0=new pe,V0=new pe;function Ee(o,t,e,a,r,n,s,i,u){I0.set(r,n,s,"YXZ"),N0.setFromEuler(I0),U0.set(t,e,a),V0.set(i,i,i),_0.compose(U0,N0,V0),o.add(_0,u)}function Je(o,t=0){return t===1?new ie(w(o,.04,.075),w(o,.12,.2),w(o,.03,.055)):t===2?new ie(w(o,.09,.15),w(o,.18,.27),w(o,.045,.08)):new ie(w(o,.05,.11),w(o,.15,.27),w(o,.03,.065))}function jt(o){return new ie(w(o,.55,.78),w(o,.015,.05),w(o,.2,.36))}function Zs(o,t,e,a,r=[]){const n=new wt;n.name="foliage";const s=_e(20261212),i=new Be(Wt(),o.leaves),u=new Be(Wt(.55),o.leaves),l=new Be(Wt(.7),o.leaves),h=new Be(o0(3),o.bracts),f=new Be(o0(5),o.bracts,!1),c=new Be(Xs(),o.fronds),m=new Be(Ks(),o.fronds),g=new Be(t0(.16),o.fronds),R=new Be(t0(.05,.2),o.leaves,!1),q=[],S=[],j=new Be(o0(3),o.bracts,!1),K=new Be(Wt(.5),o.bark,!1),J=new Be(t0(.035,.15),o.leaves,!0),T=_e(4242),ve=new Ce,Pe=[],b=[],H=[],k=[],U=[],O=Math.max(.3,e),G=(p,d,M,y,A,Y,P,I,W=Pe)=>{const C=Math.hypot(y-p,A-d,Y-M),E=new ot(I,P,C,7,1,!0);E.translate(0,C/2,0);const Z=new pe(y-p,A-d,Y-M).normalize();E.applyQuaternion(new Q0().setFromUnitVectors(new pe(0,1,0),Z)),E.translate(p,d,M),W.push(E)},N=(p,d,M,y,A)=>{const Y=new X0(y,y>.3?2:1),P=Y.getAttribute("position");for(let I=0;I<P.count;I++){const W=new pe().fromBufferAttribute(P,I),C=1+.055*Math.sin(18*W.x+13*W.y+22*W.z+p);P.setXYZ(I,W.x*C,W.y*C*A,W.z*C)}Y.translate(p,d,M),q.push(Y)},Q=(p,d,M,y,A,Y,P=i,I=.09,W,C=s)=>{N(p,d,M,y*.94,.85);const E=Math.round(A*O);for(let Z=0;Z<E;Z++){const X=C()*2-1,ce=C()*Math.PI*2,te=y*(.79+.14*Math.cbrt(C())),ue=Math.sqrt(1-X*X)*Math.cos(ce),$=Math.sqrt(1-X*X)*Math.sin(ce),se=p+ue*te,ge=d+X*te*.85,x=M+$*te;if(!(ge<.02))if(W&&C()<W.frac)Ee(W.sc,se,ge,x,C()*6,C()*6,C()*6,W.size*w(C,.7,1.3),W.col());else{const L=Math.atan2(ue,$);Ee(P,se,ge,x,Math.acos(Math.max(-1,Math.min(1,X)))+w(C,-.5,.5),L+w(C,-.6,.6),w(C,-.6,.6),I*w(C,.75,1.25),Je(C,Y))}}};for(const p of r)Q(p.x,p.y,p.z,p.r,Math.round(p.n*1.6),1,i,.092,p.flower==="red"?{col:()=>new ie(.72,w(s,.01,.05),.03),frac:.14,sc:f,size:.032}:void 0);const ee=_e(2202),[ae,me]=he(Se,9.66,-.94);G(ae,fe,me,ae,2.43,me,.055,.034);for(let p=0;p<58;p++){const d=w(ee,.18,1.95);Ee(g,ae,2.43,me,-d,p*2.4,0,w(ee,.48,.83),Je(ee,2))}for(let p=0;p<16;p++){const[d,M]=he(Se,w(ee,10,12.8),w(ee,-1,1));Q(d,w(ee,3.12,3.54),M,w(ee,.36,.67),280,2,i,.12,void 0,ee)}const ke=t.beds;for(let p=0;p<ke.length;p++){const d=ke[p];if(d.width<.3)continue;const M=ke[p-1];M&&M.lane===d.lane&&Math.hypot(M.x-d.x,M.z-d.z)<.9;const y=Math.floor(d.s/6.5)+(d.nx>0?100:0),A=_e(y*7919+d.lane.length*31)(),Y=d.width;{const P=Math.min(.42,Y*.55),I=[new ie(.85,.8,.72),new ie(.75,.22,.42),new ie(.45,.3,.75),new ie(.9,.55,.08)][Math.floor(_e(y*31+7)()*4)];Y>.8&&p%3===1&&Q(d.x,.45,d.z,Math.min(.5,Y*.4),180,0,i,.08),Q(d.x,.18,d.z,P,150,0,i,.07,{col:()=>I.clone().multiplyScalar(w(s,.8,1.1)),frac:.16,sc:f,size:.026})}{const P=d.lane==="garden"?fe:0,I=-d.nz,W=d.nx;if(p%2===0&&Y>.35){const E=new Kt(1,12,6,0,Math.PI*2,0,Math.PI/2);E.scale(Math.min(.6,Y*.6),.2+.06*T(),.45),E.rotateY(Math.atan2(d.nx,d.nz)),E.translate(d.x,P+.08,d.z),S.push(E);const Z=_e(p*977+y)();if(Z<.5){const X=Math.min(.62,Y*.5)*w(T,.85,1.15);Q(d.x,P+.14+X*.75,d.z,X,560,0,i,.095,T()<.35?{col:()=>new ie(.9,.86,.8),frac:.06,sc:f,size:.02}:void 0,T)}else if(Z<.72){const X=Z>.56,ce=Math.round(120*O);for(let te=0;te<ce;te++){const ue=T()*Math.PI*2,$=Math.sqrt(T())*Math.min(.32,Y*.4),se=d.x+Math.cos(ue)*$,ge=d.z+Math.sin(ue)*$,x=w(T,.5,.9)*(1-$*.8),L=new ie(w(T,.12,.2),w(T,.2,.28),w(T,.12,.18));Ee(J,se,P+.1,ge,w(T,-.35,.35)+($>.2?.2:0),T()*6.3,w(T,-.3,.3),x,L),X&&T()<.45&&Ee(f,se+w(T,-.03,.03),P+.1+x*.95,ge+w(T,-.03,.03),T()*6,T()*6,T()*6,.022,new ie(w(T,.32,.42),w(T,.2,.26),w(T,.62,.78)))}}else{for(let ce=0;ce<16;ce++){const te=ce/16*Math.PI*2+T()*.3,ue=ce<5?w(T,.15,.4):w(T,.6,1.15),$=new ie(w(T,.17,.22),w(T,.26,.32),w(T,.22,.27));Ee(g,d.x,P+.16,d.z,-ue,te,0,w(T,.75,1),$)}k.push({x:d.x,z:d.z,r:.3})}}const C=Math.round(w(T,2,6)*O);for(let E=0;E<C;E++){const Z=Y/2+.16+Math.pow(T(),2)*.4,X=w(T,-.35,.35),ce=d.x-d.nx*Z+I*X,te=d.z-d.nz*Z+W*X;T()<.7?Ee(j,ce,P+.004,te,-Math.PI/2+w(T,-.2,.2),T()*6.3,0,w(T,.025,.04),jt(T)):Ee(K,ce,P+.006,te,-Math.PI/2+w(T,-.25,.25),T()*6.3,0,w(T,.05,.08),new ie(w(T,.45,.6),w(T,.3,.4),w(T,.12,.18)))}}if(A<.2){const P=.75+.35*_e(y*13)(),I=new Pt(.62,P,Math.min(Y,.95)*.9);I.lookAt(new pe(d.nx,0,d.nz)),I.translate(d.x,P/2,d.z),q.push(I);const W=340;for(let C=0;C<W*O;C++){const E=s(),Z=w(s,-.3,.3),X=Math.min(Y,.95)*.45,ce=E<.35?w(s,-X,X):(E<.7?-1:1)*(X-.002),te=d.x-d.nz*Z+d.nx*ce,ue=d.z+d.nx*Z+d.nz*ce,$=E<.35?P-.002:w(s,.05,P);Ee(u,te,$,ue,w(s,-1.5,1.5),s()*6.3,w(s,-1,1),.065*w(s,.8,1.2),Je(s,1))}}else if(A<.62){if(p%2===0){const P=Math.min(.55,Y*.55),I=A<.52;Q(d.x,P*.95,d.z,P,160,0,i,.07,I?{col:()=>new ie(w(s,.3,.4),w(s,.45,.55),w(s,.75,.9)),frac:.22,sc:f,size:.018}:{col:()=>new ie(.75,w(s,.02,.06),.04),frac:.08,sc:f,size:.025})}}else if(A<.8){if(p%2===0){const P=Math.round(16*O);for(let I=0;I<P;I++){const W=s()*Math.PI*2,C=w(s,.3,1.1);Ee(l,d.x+w(s,-.2,.2),w(s,.05,.3),d.z+w(s,-.2,.2),-C,W,0,w(s,.22,.38),Je(s,0))}}}else if(A<.88&&p%6===0&&Y>.6){for(let P=0;P<3;P++){const I=P/3*Math.PI*2+s(),W=w(s,.38,.5);Q(d.x+Math.cos(I)*.22,W*.95+w(s,0,.25),d.z+Math.sin(I)*.22,W,200,0,i,.075,{col:()=>new ie(.9,.86,.78),frac:.05,sc:f,size:.02})}k.push({x:d.x,z:d.z,r:.35})}else Q(d.x,.18,d.z,.3,90,0,i,.07)}{((y,A,Y,P,I)=>{for(let W=0;W<I*O;W++){const C=T()*A,Z=(T()<.5?-1:1)*(Y-.03-Math.pow(T(),3)*.4),X=y.ox+y.ax*C+y.cx*Z,ce=y.oz+y.az*C+y.cz*Z;T()<.62?Ee(j,X,P+.006,ce,-Math.PI/2+w(T,-.45,.45),T()*6.3,w(T,-.3,.3),w(T,.04,.065),jt(T).multiplyScalar(w(T,.85,1.25))):Ee(K,X,P+.012,ce,-Math.PI/2+w(T,-.6,.6),T()*6.3,w(T,-.6,.6),w(T,.07,.11),new ie(w(T,.42,.58),w(T,.28,.38),w(T,.1,.16)))}})(qe,Ne,De,0,220);const d=_e(60613);((y,A,Y,P,I,W)=>{for(let C=0;C<W;C++){const E=w(d,A,Y),X=(C%2===0?-1:1)*(P-w(d,.28,.8)),ce=Math.round(w(d,7,15));for(let te=0;te<ce;te++){const ue=Math.pow(d(),.7)*w(d,.16,.32),$=d()*Math.PI*2,se=E+Math.cos($)*ue*1.6,ge=Math.max(-P+.22,Math.min(P-.22,X+Math.sin($)*ue)),x=y.ox+y.ax*se+y.cx*ge,L=y.oz+y.az*se+y.cz*ge;if(d()<.72)Ee(j,x,I+.006+te*4e-4,L,-Math.PI/2+w(d,-.3,.3),d()*6.3,w(d,-.25,.25),w(d,.075,.11),jt(d).multiplyScalar(w(d,1,1.3)));else{const xe=d()<.5?new ie(w(d,.5,.62),w(d,.33,.42),w(d,.1,.15)):new ie(w(d,.32,.42),w(d,.2,.26),w(d,.08,.12));Ee(K,x,I+.02,L,-Math.PI/2+w(d,-.7,.7),d()*6.3,w(d,-.9,.9),w(d,.11,.16),xe)}}}})(qe,1,Ne-.3,De,0,9)}for(const p of t.climbers){const d=p.q[0]-p.p[0],M=p.q[1]-p.p[1],y=Math.hypot(d,M);if(y<1)continue;const A=d/y,Y=M/y,P=Math.max(1,Math.floor(y/3.2));for(let I=0;I<P;I++){if(s()>.8)continue;const W=(I+.5)*(y/P)+w(s,-.6,.6),C=w(s,1.4,2.6),E=p.p[0]+A*W+p.n[0]*.12,Z=p.p[1]+Y*W+p.n[1]*.12;if(a(E,Z,.05))continue;const X=Math.max(0,p.top-2.6);G(E-p.n[0]*.06,X,Z-p.n[1]*.06,E-p.n[0]*.04,p.top*.7,Z-p.n[1]*.04,.045,.028);for(let te=0;te<2;te++){const ue=w(s,-.5,.5);s(),G(E-p.n[0]*.04,p.top*.45,Z-p.n[1]*.04,E+A*ue-p.n[0]*.03,p.top-w(s,.3,.6),Z+Y*ue-p.n[1]*.03,.018,.01)}const ce=Math.round(C*62*O);for(let te=0;te<ce;te++){const ue=w(s,-.5,.5)*C,$=Math.pow(s(),.7),se=p.top+.2-$*Math.min(2.4,p.top*.85)*(.55+.45*Math.cos(ue*1.4));if(se<.25)continue;const ge=.08+w(s,0,.3)*(1-$*.6)+(se>p.top-.25?w(s,-.35,.05):0),x=w(s,.14,.26),L=s(),le=Math.round(w(s,14,26)),xe=jt(s);L<.25&&xe.setRGB(w(s,.42,.55),w(s,.01,.03),w(s,.08,.14));for(let Me=0;Me<le+14;Me++){const Fe=w(s,-1,1)*x,bt=w(s,-1,.6)*x,it=w(s,-.4,1)*x,ut=p.p[0]+A*(W+ue+Fe)+p.n[0]*(ge+it),yt=se+bt,$t=p.p[1]+Y*(W+ue+Fe)+p.n[1]*(ge+it);if(!(yt<.15)&&!(a(ut,$t,-.05)&&yt<2))if(Me<le){const co=xe.clone().multiplyScalar(w(s,.8,1.15));Ee(h,ut,yt,$t,s()*6,s()*6,s()*6,w(s,.045,.07),co)}else Ee(i,ut,yt,$t,s()*6,s()*6,s()*6,w(s,.08,.12),Je(s,1))}}for(const te of[1.2,2,2.8]){if(te>p.top-.15||te<X+.3)continue;const ue=p.p[0]+A*W+p.n[0]*.035,$=p.p[1]+Y*W+p.n[1]*.035;ve.obox(ue,$,A,Y,C+.4,.008,te-.004,te+.004)}U.push({x:E,z:Z,kind:"cicada"})}}const ye=(p,d,M,y,A)=>{if(a(p,d,.3))return;const Y=_e(Math.round(p*1009+d*1709)),P=_e(Math.round(d*1777+p*379)),I=new pe(p+w(Y,-.14,.14),M*.49,d+w(Y,-.14,.14));G(p,0,d,I.x,I.y,I.z,.16,.11);const W=A?6:5;for(let C=0;C<=W;C++){const E=C*2*Math.PI/W+w(Y,-.25,.25),Z=C===W?0:y*w(Y,.36,.52),X=new pe(p+Math.cos(E)*Z,M*(C===W?.87:w(Y,.65,.78)),d+Math.sin(E)*Z);G(I.x,I.y,I.z,X.x,X.y,X.z,.084,.043);for(let ce=0;ce<6;ce++){const te=E+ce*2.4,ue=y*w(Y,.11,.27),$=X.clone().add(new pe(ue*Math.cos(te),y*w(Y,-.025,.21),ue*Math.sin(te)));G(X.x,X.y,X.z,$.x,$.y,$.z,.034,.012);const se=y*w(Y,.14,.21);N($.x,$.y,$.z,se*.82,.84);for(let ge=0;ge<18;ge++){const x=ge*2.4+te,L=(ge+.5)/9-1,le=Math.sqrt(1-L*L),xe=new pe(Math.cos(x)*le,L*.84,Math.sin(x)*le).multiplyScalar(se),Me=$.clone().addScaledVector(xe,.53),Fe=$.clone().add(xe);G(Me.x,Me.y,Me.z,Fe.x,Fe.y,Fe.z,.011,.004);for(let bt=0;bt<Math.ceil(6+6*O);bt++){const it=Fe.clone().lerp(Me,P()*.42);Ee(i,it.x,it.y,it.z,w(P,.55,2.25),Math.PI/2-x+w(P,-1.35,1.35),w(P,-.75,.75),w(P,.1,.18),Je(P,ce%3===0?2:0))}}}}k.push({x:p,z:d,r:.3}),U.push({x:p,z:d,kind:"cicada"})},oe=(p,d,M)=>{const y=p+w(s,-.4,.4),A=d+w(s,-.4,.4);G(p,0,d,y,M,A,.26,.2,b),G(y,M-.6,A,y,M+.15,A,.3,.34,b);const Y=26;for(let P=0;P<Y;P++){const I=P%3===0,W=I?w(s,.35,.75):w(s,-.45,.1),C=P*2.399+s()*.25;Ee(m,y,M+(I?.12:0),A,W,C,w(s,-.15,.15),(I?.75:1)*w(s,.9,1.15),Je(s,2))}k.push({x:p,z:d,r:.35})},v=(p,d,M)=>{G(p,0,d,p,M*.3,d,.12,.1);const y=new ot(.06,.5,M-.7,10,6),A=y.getAttribute("position");for(let P=0;P<A.count;P++){const I=A.getY(P)/(M-.7)+.5,W=Math.sin(Math.min(1,(1-I)*1.25)*Math.PI*.5)*.5+.04,C=Math.atan2(A.getZ(P),A.getX(P)),E=W*(.9+.15*Math.sin(C*5+I*9));A.setXYZ(P,Math.cos(C)*E,A.getY(P),Math.sin(C)*E)}y.computeVertexNormals(),y.translate(p,.7+(M-.7)/2,d),q.push(y);const Y=Math.round(1700*O);for(let P=0;P<Y;P++){const I=s(),W=.6+I*(M-.6),C=.55*Math.sin(Math.min(1,(1-I)*1.25)*Math.PI*.5)*(.85+.25*s())+.05,E=s()*Math.PI*2;Ee(u,p+Math.cos(E)*C,W,d+Math.sin(E)*C,w(s,-1.2,0),E+Math.PI/2,w(s,-.5,.5),w(s,.13,.18),Je(s,1))}};ye(-149.3,37,4.6,2.6,!0),ye(-147.2,42.8,4.2,2.4,!0),ye(-168.46,11.2,6,3.4,!1),ye(-163,15.9,5.2,3,!1),ye(-175.35,7,4.4,3,!0),ye(-157.2,61.8,4,2.2,!0),ye(-139,47,5,3,!1),ye(-166.5,79.7,4.2,2.4,!0);for(const[p,d,M]of[[-188.4,75.6,9],[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])oe(p,d,M);for(const[p,d,M]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])v(p,d,M);const z=(p,d,M)=>{for(let A=0;A<34;A++){const Y=A/34,P=.15+Y*1.15,I=new ie(w(s,.1,.14),w(s,.2,.25),w(s,.15,.19));Ee(g,p,.04,d,-P,A*2.399+s()*.2,0,M*(1.05-Y*.45)*w(s,.9,1.1),I)}k.push({x:p,z:d,r:.35*M+.2})},_=(p,d)=>{for(let M=0;M<12;M++){const y=s()*6.3,A=w(s,.1,.6);G(p,0,d,p+Math.sin(y)*Math.sin(A)*.5,Math.cos(A)*.5,d+Math.cos(y)*Math.sin(A)*.5,.012,.01),Ee(g,p+Math.sin(y)*Math.sin(A)*.5,Math.cos(A)*.5,d+Math.cos(y)*Math.sin(A)*.5,-A-.2,y,w(s,-.3,.3),w(s,.5,.75),Je(s,0))}for(let M=0;M<4;M++)Ee(f,p+w(s,-.25,.25),w(s,.85,1.1),d+w(s,-.25,.25),0,s()*6,1.4,.06,new ie(.8,.28,.03));k.push({x:p,z:d,r:.4})};oe(-169.9,11.6,5.4),oe(-169.7,28.4,4.3),_(-178.87,27.6),_(-172.2,28.4),z(-178,28.1,.75),z(-183.1,12.5,.9),z(-169.4,12.2,.7);const F=(p,d,M,y,A,Y)=>{const P=Math.hypot(M-p,y-d),I=(M-p)/P,W=(y-d)/P,C=new Pt(P,A-.08,Y-.1);C.rotateY(-Math.atan2(W,I)),C.translate((p+M)/2,(A-.08)/2,(d+y)/2),q.push(C);const E=Math.round(P*Y*260*O);for(let Z=0;Z<E;Z++){const X=w(s,0,P),ce=s();let te=w(s,-.5,.5)*Y,ue=w(s,.05,A);ce<.4?ue=A+w(s,-.04,.02):te=(ce<.7?-.5:.5)*Y+w(s,-.03,.03),Ee(u,p+I*X-W*te,ue,d+W*X+I*te,w(s,-1.5,1.5),s()*6.3,w(s,-1,1),.07*w(s,.8,1.2),Je(s,1))}for(let Z=.3;Z<P;Z+=.6)k.push({x:p+I*Z,z:d+W*Z,r:Y*.5+.05})};F(re.x0+.6,re.z1-.55,re.x1-2.2,re.z1-.55,.85,.7),F(re.x0+.5,re.z0+.8,re.x0+.5,re.z1-2.6,.95,.7),F(re.x0+1.2,re.z0+.5,re.x1-3,re.z0+.5,.8,.6);{const p=Math.round(9e3*O);for(let d=0;d<p;d++){const M=w(s,re.x0+.9,re.x1-.3),y=w(s,re.z0+.9,re.z1-1);if(M>nt.x0-.9&&M<nt.x1+.9&&y>nt.z0-.9&&y<nt.z1+.9)continue;const A=new ie(w(s,.05,.1),w(s,.12,.2),w(s,.025,.045));Ee(R,M,0,y,w(s,-.35,.35),s()*6.3,w(s,-.3,.3),w(s,.06,.11),A)}}const B=[i.build("leaves"),u.build("hedge-leaves"),l.build("big-leaves"),h.build("bougainvillea"),f.build("flowers"),c.build("fan-palms"),m.build("feather-palms"),g.build("blades"),R.build("lawn-tufts"),j.build("fallen-petals"),K.build("dry-leaves"),J.build("herbs")];if(ve.vertexCount){const p=new we(ve.build(),o.ironBlack);p.castShadow=!0,p.receiveShadow=!0,n.add(p)}for(const p of B)p&&n.add(p);const V=(p,d,M)=>{if(!p.length)return;const y=gt(p),A=new we(y,d);A.castShadow=!0,A.receiveShadow=!0,A.name=M,n.add(A)};return V(Pe,o.bark,"trunks"),V(b,o.palmBark,"palm-trunks"),V(H,o.foliageCore,"hedge-cores"),V(q,o.foliageCore,"foliage-cores"),V(S,o.soilMound,"soil-mounds"),{group:n,obstacles:k,emitters:U}}function gt(o){const t=[],e=[],a=[],r=[];for(const s of o){const i=(s.index,s),u=t.length/3,l=i.getAttribute("position"),h=i.getAttribute("normal"),f=i.getAttribute("uv");for(let c=0;c<l.count;c++)t.push(l.getX(c),l.getY(c),l.getZ(c)),h?e.push(h.getX(c),h.getY(c),h.getZ(c)):e.push(0,1,0),f?a.push(f.getX(c),f.getY(c)):a.push(0,0);if(i.index)for(let c=0;c<i.index.count;c++)r.push(i.index.getX(c)+u);else for(let c=0;c<l.count;c++)r.push(u+c);s.dispose()}const n=new $e;return n.setAttribute("position",new Ae(t,3)),n.setAttribute("normal",new Ae(e,3)),n.setAttribute("uv",new Ae(a,2)),n.setIndex(t.length/3>65535?new K0(r,1):new Z0(r,1)),n.computeBoundingSphere(),n}let He=[],Yt=[];function Gt(o,t,e,a,r=28){const n=new eo(o.map(([s,i])=>new We(s,i)),r);return n.translate(t,e,a),n}function i0(o,t,e=0){for(const a of Ye)if(mt(a,o,t).d<=a.hw+e)return!0;for(const a of Le)if(Ie(a,o,t,e))return!0;return o>re.x0-e&&o<re.x1+e&&t>re.z0-e&&t<re.z1+e}function Qs(){const o=[];for(const e of Ye)for(const a of Ds(e,e.front))o.push([et(a)]);o.push([et(pt(Se,-2.6,Ue+.01,-de-.3,de+.3))]);for(const{side:e,bays:a}of x0)for(const r of a)o.push([et(pt(Se,r-Ct/2-.04,r+Ct/2+.04,e*(de+.25),e*(de+Zt+.12)))]);o.push([et(pt(Se,Te.a0,Te.a1,-Te.hw,Te.hw))]),o.push([et(pt(Se,Ge.a0-.01,Ge.a1+.3,-1.7-.32,Ge.hw+.32))]),o.push([et(pt(qe,-1,Ne+.01,-De-.3,De+.3))]),o.push([et([[re.x0,re.z0],[re.x1,re.z0],[re.x1,re.z1],[re.x0,re.z1]])]);const t=[];for(let e=0;e<20;e++)t.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return o.push([et(t)]),o}function et(o){const t=o.map(r=>[r[0],r[1]]),e=t[0],a=t[t.length-1];return(e[0]!==a[0]||e[1]!==a[1])&&t.push([e[0],e[1]]),t}function W0(o,t,e){for(const a of o){if(!dt(t,e,a[0]))continue;let r=!1;for(let n=1;n<a.length;n++)dt(t,e,a[n])&&(r=!0);if(!r)return!0}return!1}function xt(o){return(t,e,a,r,n,s,i)=>{const u=(e+a)/2,l=(r+n)/2,h=o.p[0]+o.d[0]*u+o.n[0]*l,f=o.p[1]+o.d[1]*u+o.n[1]*l;t.obox(h,f,o.d[0],o.d[1],Math.abs(a-e),Math.abs(n-r),s,i)}}function $s(o,t,e,a,r,n){const s=(m,g)=>[t.p[0]+t.d[0]*m+t.n[0]*g,t.p[1]+t.d[1]*m+t.n[1]*g],i=s(e,.02),u=s(a,.02),l=s(a,n),h=s(e,n),f=r-n*.38;o.awning.quad([i[0],r,i[1]],[h[0],f,h[1]],[l[0],f,l[1]],[u[0],r,u[1]]),o.awning.quad([h[0],f,h[1]],[h[0],f-.2,h[1]],[l[0],f-.2,l[1]],[l[0],f,l[1]]);const c=xt(t);for(const m of[e+.05,a-.05])c(o.ironB,m-.01,m+.01,0,n,f-.02,f)}function Js(o,t,e,a,r){const n=xt(t),s=r/2;rt(o,n,e,.85,a+.1,a+2.15),n(o.timberDark,e-s,e+s,0,.95,a-.12,a);for(const g of[e-s+.1,e,e+s-.1])n(o.timberDark,g-.05,g+.05,0,.85,a-.3,a-.12);n(o.timber,e-s,e+s,.88,.95,a+.95,a+1);for(let g=e-s+.04;g<=e+s-.03;g+=.12)n(o.ironB,g-.009,g+.009,.9,.92,a,a+.95);for(const g of[-1,1]){n(o.timber,e+g*s-.035,e+g*s+.035,0,.95,a+.95,a+1);for(let R=.08;R<.9;R+=.12)n(o.ironB,e+g*s-.009,e+g*s+.009,R-.009,R+.009,a,a+.95)}const i=(g,R)=>[t.p[0]+t.d[0]*g+t.n[0]*R,t.p[1]+t.d[1]*g+t.n[1]*R],u=a+2.55,l=i(e-s-.15,0),h=i(e+s+.15,0),f=i(e+s+.15,1.15),c=i(e-s-.15,1.15),m=Math.hypot(1.15,.42);o.roof.quadUV([c[0],u-.42,c[1]],[f[0],u-.42,f[1]],[h[0],u,h[1]],[l[0],u,l[1]],[0,0],[r+.3,0],[r+.3,m],[0,m]),o.soffit.quad([l[0],u-.05,l[1]],[h[0],u-.05,h[1]],[f[0],u-.46,f[1]],[c[0],u-.46,c[1]]),n(o.terra,e-s-.15,e+s+.15,1.08,1.15,u-.5,u-.42);for(const g of[-1,1])n(o.timberDark,e+g*(s+.05)-.05,e+g*(s+.05)+.05,0,1.05,u-.5,u-.42),n(o.timberDark,e+g*(s+.05)-.04,e+g*(s+.05)+.04,0,.08,u-1.1,u-.42)}function ea(o,t,e,a,r,n,s,i){const u=-r,l=a,h=(S,j)=>[t+a*S+u*j,e+r*S+l*j],f=.5,c=.13;for(const[S,j]of[[-c,-c],[c,-c],[c,c],[-c,c]]){const[K,J]=h(S,j);o.ironB.obox(K,J,a,r,.022,.022,n,n+f)}o.ironB.obox(t,e,a,r,.29,.29,n-.012,n+.012),o.ironB.obox(t,e,a,r,.29,.29,n+f-.012,n+f+.012);const m=n+f+.012;He.push(Gt([[0,0],[.205,0],[.212,.012],[.2,.026],[.165,.05],[.12,.085],[.082,.122],[.055,.155],[.04,.18],[.034,.2],[.042,.215],[.046,.23],[.036,.245],[0,.25]],t,m,e));const g=new Kt(.03,16,12);g.translate(t,m+.275,e),He.push(g);const R=new a0(.028,.006,8,20);R.rotateY(Math.atan2(r,a)),R.translate(t,m+.33,e),He.push(R);let q=0;for(let S=m+.37;S<s-.07;S+=.042){const j=new a0(.019,.0045,6,14);j.scale(.7,1.25,1),j.rotateY(q++%2?Math.atan2(r,a):Math.atan2(r,a)+Math.PI/2),j.translate(t,S,e),He.push(j)}He.push(Gt([[0,-.06],[.03,-.058],[.055,-.045],[.075,-.02],[.085,0],[0,0]],t,s,e)),He.push(Gt([[0,-.11],[.012,-.1],[.022,-.075],[.06,-.045],[.15,-.015],[.19,-.005],[.19,0],[0,0]],t,n-.012,e));for(const S of[n+f*.5])for(const j of[-1,1]){const[K,J]=h(j*c,0);o.ironB.obox(K,J,a,r,.012,c*2,S-.006,S+.006);const[T,ve]=h(0,j*c);o.ironB.obox(T,ve,a,r,c*2,.012,S-.006,S+.006)}o.pane.obox(t,e,a,r,c*2-.01,c*2-.01,n+.005,n+f-.005),o.ironB.obox(t,e,a,r,.035,.035,n+f*.62,n+f-.01),i.push({x:t,y:n+f*.52,z:e})}function j0(o,t,e,a,r,n,s,i){const u=[t.d[0]*Math.cos(s)*i+t.n[0]*Math.sin(s),t.d[1]*Math.cos(s)*i+t.n[1]*Math.sin(s)],l=t.p[0]+t.d[0]*e+t.n[0]*.03,h=t.p[1]+t.d[1]*e+t.n[1]*.03,f=l+u[0]*(a/2),c=h+u[1]*(a/2),m=[u[0]*i,u[1]*i];o.timber.obox(f,c,m[0],m[1],a,.035,r,r+.06),o.timber.obox(f,c,m[0],m[1],a,.035,n-.06,n);for(const g of[-1,1])o.timber.obox(f+u[0]*g*(a/2-.025),c+u[1]*g*(a/2-.025),m[0],m[1],.05,.035,r,n);for(let g=r+.08;g<n-.08;g+=.055)o.timber.obox(f,c,m[0],m[1],a-.08,.026,g,g+.035)}function je(o,t,e,a,r,n,s,i=o.timber){t(i,e,e+.05,s,s+.035,r,n),t(i,a-.05,a,s,s+.035,r,n),t(i,e,a,s,s+.035,r,r+.06),t(i,e,a,s,s+.035,n-.06,n);for(let l=r+.08;l<n-.08;l+=.055)t(i,e+.04,a-.04,s+.005,s+.035-.004,l,l+.035)}function c0(o,t,e,a,r,n,s){const i=a/2+.06,u=.016;for(let l=e-i+.05;l<=e+i-.04;l+=.105)t(o.ironG,l-u/2,l+u/2,s-u,s,r-.02,n+.02);for(const l of[r+.05,(r+n)/2,n-.05])t(o.ironG,e-i,e+i,s-u*1.4,s+.004,l-.012,l+.012),t(o.ironG,e-i-.01,e-i+.01,.01,s,l-.01,l+.01),t(o.ironG,e+i-.01,e+i+.01,.01,s,l-.01,l+.01);for(let l=r+.2;l<n-.1;l+=.3)t(o.ironG,e-i-.008,e-i+.008,.02,s,l-.008,l+.008),t(o.ironG,e+i-.008,e+i+.008,.02,s,l-.008,l+.008);t(o.painted,e-i-.08,e+i+.08,0,s+.07,n+.03,n+.1),t(o.painted,e-i-.04,e+i+.04,0,s+.04,n+.1,n+.15),t(o.terra,e-i-.05,e+i+.05,0,s+.05,r-.1,r-.03)}let l0=[];function no(o,t,e,a){o({obox:(n,s,i,u,l,h,f)=>l0.push([n,s,f,a])},t-.01,t+.01,0,.002,e,e+.01)}function rt(o,t,e,a,r,n){const s=a/2;no(t,e,r-.11,s+.08);const i=.17;t(o.glass,e-s,e+s,-.02,.006,r,n),t(o.painted,e-s-.12,e-s,0,i,r-.02,n+.12),t(o.painted,e+s,e+s+.12,0,i,r-.02,n+.12),t(o.painted,e-s-.12,e+s+.12,0,i,n,n+.12),t(o.painted,e-s-.17,e+s+.17,0,i-.03,n+.12,n+.17),t(o.timberDark,e-.02,e+.02,0,.02,r,n),t(o.timberDark,e-s,e+s,0,.02,r+(n-r)*.62,r+(n-r)*.62+.04),t(o.terra,e-s-.14,e+s+.14,0,i+.07,r-.06,r),t(o.painted,e-s-.1,e+s+.1,0,i-.02,r-.11,r-.06)}function ro(o,t,e,a,r){const n=a/2,s=2.12,i=r()<.7?o.timber:o.timberDark;t(i,e-n,e+n,-.04,0,0,s);const u=a>1.15?2:1,l=a/u;for(let h=0;h<u;h++){const f=e-n+h*l;for(let c=0;c<3;c++){const m=.18+c*.64;t(i,f+.09,f+l-.09,0,.022,m,m+.52)}t(o.ironB,f+l*(h===0?.85:.15)-.015,f+l*(h===0?.85:.15)+.015,0,.06,1,1.06)}t(o.timberDark,e-n-.09,e-n,-.04,.1,0,s+.09),t(o.timberDark,e+n,e+n+.09,-.04,.1,0,s+.09),t(o.timberDark,e-n-.09,e+n+.09,-.04,.1,s,s+.09),t(o.painted,e-n-.24,e-n-.09,0,.2,0,s+.24),t(o.painted,e+n+.09,e+n+.24,0,.2,0,s+.24),t(o.painted,e-n-.24,e+n+.24,0,.2,s+.09,s+.24),t(o.terra,e-n-.05,e+n+.05,0,.34,0,.11),t(o.ceramic,e+n+.32,e+n+.54,0,.015,1.55,1.72),t(o.coir,e-n+.08,e+n-.08,.36,.86,0,.018),t(o.timberDark,e-n+.06,e+n-.06,.34,.36,0,.02),t(o.painted,e-n-.4,e-n-.32,0,.025,1.18,1.28),t(o.painted,e-n-.385,e-n-.335,0,.012,1.28,2.2),r()<.55&&(t(o.ironG,e+n+.3,e+n+.58,0,.1,1,1.32),no(t,e+n+.44,1,.13),t(o.ironB,e+n+.34,e+n+.54,.1,.106,1.24,1.26))}function io(o,t,e,a){t(o.painted,e-.13,e+.13,0,.03,a-.08,a+.08);for(let r=-2;r<=2;r++)t(o.ironB,e-.1,e+.1,0,.035,a+r*.028-.006,a+r*.028+.006)}function u0(o,t,e,a){t(o.painted,e-.045,e+.045,.04,.13,.12,a-.15);for(let r=.6;r<a-.3;r+=1.2)t(o.ironB,e-.06,e+.06,0,.05,r,r+.03);t(o.painted,e-.05,e+.12,.04,.16,0,.14),t(o.painted,e-.11,e+.11,0,.2,a-.22,a-.12),t(o.painted,e+.16,e+.42,0,.09,.55,.88)}function ta(o,t,e){const a=xt(t),r=t.len;if(r<2.4)return;const n=Math.max(1,Math.floor((r-.6)/2.7)),s=r/n,i=t.H>4.5;for(let u=0;u<n;u++){const l=s*(u+.5),h=e();h<.62?(rt(o,a,l,.8,1,2),e()<.55?(je(o,a,l-.41,l-.01,1.01,1.99,.03,o.shutterG),je(o,a,l+.01,l+.41,1.01,1.99,.03,o.shutterG)):(je(o,a,l-.98,l-.56,1.01,1.99,0,o.shutterG),je(o,a,l+.56,l+.98,1.01,1.99,0,o.shutterG))):h<.8&&(rt(o,a,l,.5,1.45,1.95),c0(o,a,l,.5,1.45,1.95,.1)),i&&e()<.85&&(rt(o,a,l,.8,3.55,4.75),e()<.5?(je(o,a,l-.98,l-.56,3.56,4.74,0,o.shutterG),je(o,a,l+.56,l+.98,3.56,4.74,0,o.shutterG)):(je(o,a,l-.41,l-.01,3.56,4.74,.03,o.timber),je(o,a,l+.01,l+.41,3.56,4.74,.03,o.timber))),e()<.3&&io(o,a,l+.9,.3)}r>3&&e()<.6&&u0(o,a,r-.25,t.H)}function oa(o,t,e,a,r){o.stucco.obox(t,e,1,0,.6,.48,a,a+r),o.painted.obox(t,e,1,0,.7,.58,a+r,a+r+.06);for(const n of[-1,1])o.painted.obox(t+n*.24,e,1,0,.1,.4,a+r+.06,a+r+.3);o.terra.obox(t,e,1,0,.8,.66,a+r+.3,a+r+.36),o.roof.obox(t,e,1,0,.74,.6,a+r+.36,a+r+.44)}function sa(o,t,e,a){rt(o,t,e,.85,a+.1,a+2.15),t(o.painted,e-.85,e+.85,0,.55,a-.1,a),t(o.ironB,e-.85,e+.85,.5,.54,a+.92,a+.96);for(let r=e-.82;r<=e+.83;r+=.11)t(o.ironB,r-.007,r+.007,.515,.53,a,a+.93);t(o.ironB,e-.86,e-.84,0,.54,a+.92,a+.96),t(o.ironB,e+.84,e+.86,0,.54,a+.92,a+.96)}function aa(o,t,e,a,r,n){t(o.ironB,e-.015,e+.015,0,.26,a+.33,a+.36),t(o.ironB,e-.04,e+.04,0,.02,a+.2,a+.42),t(o.lantern,e-.07,e+.07,.17,.31,a,a+.28),t(o.ironB,e-.095,e+.095,.145,.335,a+.28,a+.33),t(o.ironB,e-.05,e+.05,.19,.29,a+.33,a+.38),t(o.ironB,e-.08,e+.08,.16,.32,a-.04,a);const s=n.p[0]+n.d[0]*e+n.n[0]*.24,i=n.p[1]+n.d[1]*e+n.n[1]*.24;r.push({x:s,y:a+.14,z:i,hanging:!1})}function na(o,t,e,a){const r=xt(t),n=t.len;if(n<1.4)return;const s=Math.max(1,Math.floor((n-.6)/2.5)),i=n/s,u=t.H>4.5;for(let l=0;l<s;l++){const h=i*(l+.5),f=e();if(f<.42?(rt(o,r,h,.95,.85,1.95),e()<.6&&(je(o,r,h-.46,h-.01,.86,1.94,.008),je(o,r,h+.01,h+.46,.86,1.94,.008)),c0(o,r,h,.95,.85,1.95,.26),e()<.5&&io(o,r,h+.85,.32)):f<.62?ro(o,r,h,e()<.5?1:1.4,e):f<.78&&(rt(o,r,h,.6,1.25,1.85),c0(o,r,h,.6,1.25,1.85,.12)),t.kind==="pool"&&f<.78&&e()<.6&&$s(o,t,h-Math.min(1,i*.42),h+Math.min(1,i*.42),2.45,1.15),u&&t.kind==="pool"&&e()<.5)Js(o,t,h,3.3,Math.min(1.9,i*.8));else if(u){const c=e();if(c<.55){rt(o,r,h,.9,3.55,4.85);const m=B0(e)*1.3+.15,g=B0(e)*1.3+.15;j0(o,t,h-.58,.46,3.55,4.85,Math.PI-m,1),j0(o,t,h+.58,.46,3.55,4.85,g,1)}else c<.75?sa(o,r,h,3.3):c<.85&&(rt(o,r,h,.9,3.55,4.85),je(o,r,h-.46,h-.01,3.56,4.84,.06),je(o,r,h+.01,h+.46,3.56,4.84,.06))}l%3===1&&e()<.7&&aa(o,r,Math.min(n-.3,h+i*.5),2.25,a,t)}n>3&&e()<.75&&u0(o,r,.25,t.H),n>7&&e()<.5&&u0(o,r,n-.25,t.H)}function B0(o){return o()}function ra(o,t){const e=xt(t);e(o.stucco,-.02,t.len+.02,-.22,0,t.H,t.H+.55),e(o.painted,-.04,t.len+.04,-.25,.04,t.H+.55,t.H+.62)}function Bt(o,t,e=1){const r=Math.max(.7,Math.min(2.2,e)),n=(.55+r)*.4,s=t.H-.06,i=(g,R)=>[t.p[0]+t.d[0]*g+t.n[0]*R,t.p[1]+t.d[1]*g+t.n[1]*R],u=i(-.05,.55),l=i(t.len+.05,.55),h=i(t.len+.05,-r),f=i(-.05,-r),c=Math.hypot(.55+r,n);o.roof.quadUV([u[0],s,u[1]],[l[0],s,l[1]],[h[0],s+n,h[1]],[f[0],s+n,f[1]],[0,0],[t.len+.1,0],[t.len+.1,c],[0,c]),o.soffit.quad([l[0],s-.05,l[1]],[u[0],s-.05,u[1]],[f[0],s+n-.05,f[1]],[h[0],s+n-.05,h[1]]),o.soffit.quad([u[0],s-.05,u[1]],[l[0],s-.05,l[1]],[h[0],s+n-.05,h[1]],[f[0],s+n-.05,f[1]]);const m=xt(t);for(let g=.18;g<t.len-.1;g+=.5)m(o.timberDark,g-.04,g+.04,0,.55-.12,s-.13,s-.05);m(o.timberDark,-.05,t.len+.05,.55-.08,.55-.02,s-.12,s-.02),m(o.eaveClay,-.05,t.len+.05,.55-.05,.55+.035,s-.025,s+.06);{const[g,R]=[t.p[0]+t.n[0]*.5800000000000001,t.p[1]+t.n[1]*.5800000000000001];for(let q=.1;q<0;q+=.21){const S=new ot(.036,.04,.05,12,1,!1);S.rotateX(Math.PI/2),S.rotateY(Math.atan2(t.n[0],t.n[1])),S.translate(g+t.d[0]*q-t.n[0]*.028,s+.018,R+t.d[1]*q-t.n[1]*.028),Yt.push(S)}}m(o.stucco,-.05,t.len+.05,-r-.14,-r+.02,t.H-.1,s+n),m(o.terra,-.06,t.len+.06,-r-.12,-r+.1,s+n-.02,s+n+.07),m(o.terra,-.06,t.len+.06,-r-.08,-r+.06,s+n+.07,s+n+.12);for(const g of[-.05,t.len+.05]){const R=i(g,.55),q=i(g,-r);o.stucco.quad([R[0],s-.05,R[1]],[q[0],s-.05,q[1]],[q[0],s+n-.03,q[1]],[R[0],s-.03,R[1]]),o.stucco.quad([R[0],s-.03,R[1]],[q[0],s+n-.03,q[1]],[q[0],s-.05,q[1]],[R[0],s-.05,R[1]])}}function At(o,t,e,a,r,n,s,i){const u=new $0;u.moveTo(-e,a),u.lineTo(-n,a),u.lineTo(-n,s),u.absarc(0,s,n,Math.PI,0,!0),u.lineTo(n,a),u.lineTo(e,a),u.lineTo(e,r),u.lineTo(-e,r),u.lineTo(-e,a);const l=new J0(u,{depth:i,bevelEnabled:!1,curveSegments:28}),[h,f]=he(o,t,0),c=new Ke().makeBasis(new pe(o.az,0,-o.ax),new pe(0,1,0),new pe(o.ax,0,o.az));return c.setPosition(h,0,f),l.applyMatrix4(c),l}function be(o,t,e,a,r,n,s,i){const[u,l]=he(t,(e+a)/2,(r+n)/2);o.obox(u,l,t.ax,t.az,a-e,n-r,s,i)}function ia(o){const t=new wt;t.name="architecture";const e={stucco:new Ce,painted:new Ce,glass:new Ce,timber:new Ce,timberDark:new Ce,ironG:new Ce,ironB:new Ce,terra:new Ce,eaveClay:new Ce,roof:new Ce,lantern:new Ce,ceramic:new Ce,rubber:new Ce,soffit:new Ce,pane:new Ce,awning:new Ce,shutterG:new Ce,coir:new Ce,hose:new Ce},a=[],r=[],n=[],s=[],i=[];He=[],Yt=[],l0=[];const u=Qs(),l=F0.filter(v=>!v.passage||v.passage==="Calle Elena covered walkway").map(v=>[et(v.ring),...v.holes.map(et)]);let h=[];try{h=z0.difference(z0.union(l[0],...l.slice(1)),...u)}catch(v){console.warn("pilot: clipping failed",v),h=l.map(z=>z)}const f=(v,z)=>{for(const _ of F0)if(dt(v,z,_.ring)){const F=zt(_.id)/4294967296;return _.floors>=2?5.75+F*.5:_.floors===1?3.15+F*.3:2.6}return 5.9};for(const v of h){const z=v[0];if(Math.abs(Jt(z))<1.5)continue;let _=0,F=0;for(const d of z)_+=d[0],F+=d[1];_/=z.length,F/=z.length;let B=f(_,F);if(!dt(_,F,z)){const d=z[0],M=z[1];B=f((d[0]+M[0])/2+.01,(d[1]+M[1])/2+.01)}e.stucco.seed=zt(String(_.toFixed(1)))%997/997;const V=_e(zt(_.toFixed(1)+"/"+F.toFixed(1)))()<.62,p=v.map((d,M)=>{const y=d.slice(0,-1),A=Jt(y);return(M===0?A>0:A<0)?y:y.slice().reverse()});for(const d of p)for(let M=0;M<d.length;M++){const y=d[M],A=d[(M+1)%d.length],Y=A[0]-y[0],P=A[1]-y[1],I=Math.hypot(Y,P);if(I<.05)continue;const W=[Y/I,P/I],C=[W[1],-W[0]];e.stucco.quad([A[0],-.02,A[1]],[y[0],-.02,y[1]],[y[0],B,y[1]],[A[0],B,A[1]],0,-.02);const E=(y[0]+A[0])/2+C[0]*.5,Z=(y[1]+A[1])/2+C[1]*.5;let X="back";for(const $ of Ye)mt($,E,Z).d<$.front+.6&&(X="lane");E>re.x0&&E<re.x1&&Z>re.z0&&Z<re.z1&&(X="pool");{const $=st[0]-E,se=st[1]-Z,ge=Math.hypot($,se);X==="back"&&ge<30&&($*C[0]+se*C[1])/ge>.55&&I>2.5&&(X="pool")}const ce=Ie(Le[0],E,Z,.6)||Ie(Le[1],E,Z,.8)||Ie(Le[3],E,Z,.8);ce&&(X="back");const te={p:y,d:W,n:C,len:I,H:B,kind:X};let ue=.2;{const $=(y[0]+A[0])/2,se=(y[1]+A[1])/2;for(;ue<8&&dt($-C[0]*ue,se-C[1]*ue,z);)ue+=.2}if(X==="back"&&!ce&&d===p[0]&&I>2.4){const $=(y[0]+A[0])/2+C[0]*1.6,se=(y[1]+A[1])/2+C[1]*1.6;let x=$>Oe.x0-12&&$<Oe.x1+12&&se>Oe.z0-12&&se<Oe.z1+12&&!W0(h,$,se);for(const L of Le)Ie(L,$,se,.6)&&(x=!1);x&&ta(e,te,_e(zt("b"+y[0].toFixed(2)+","+y[1].toFixed(2))))}if(X==="lane"||X==="pool"){const $=_e(zt(y[0].toFixed(2)+","+y[1].toFixed(2)));na(e,te,$,r),$()<.35&&I>2&&n.push({p:y,q:A,n:C,top:Math.min(B,3.2)})}M<0||d!==p[0]||(V||X==="lane"||X==="pool"?I>.8&&Bt(e,te,ue/2-.05):I>.3&&ra(e,te))}if(V&&Math.abs(Jt(z))>28&&dt(_,F,z)){const d=_e(zt("ch"+_.toFixed(1))),M=_+(d()-.5)*1.5,y=F+(d()-.5)*1.5;dt(M,y,z)&&oa(e,M,y,B-.1,1.7+d()*.5)}try{e.painted.horizontal(p[0],B,!0,void 0,p.slice(1))}catch{}}const c=Se,m=6.15,g=Ue;e.painted.horizontal(pt(c,0,g,-de-.26,de+.26),Et,!1),be(e.stucco,c,0,g,-de-.3,de+.3,Et,m);const{risers:R,rampLength:q,rampAcross:S}=Ve.level;be(e.terra,c,R[2]+.04,g,-de,S[0],0,fe-.001),be(e.terra,c,Ve.level.rampLength,g,S[0],de,0,fe-.001),be(e.terra,c,Te.a0,Te.a1,-Te.hw,Te.hw,0,fe-.001);const j=fe/R.length;for(let v=0;v<2;v++){const z=R[v];be(e.painted,c,z,R[v+1],-de,S[0],0,(v+1)*j-.03),be(e.terra,c,z+.04,R[v+1],-de,S[0],(v+1)*j-.03,(v+1)*j),be(e.painted,c,z,z+.04,-de,S[0],(v+1)*j-.03,(v+1)*j+.004)}be(e.painted,c,R[2],R[2]+.04,-de,S[0],0,fe+.004);{const v=S[0],z=de,_=he(c,0,v),F=he(c,0,z),B=he(c,q,v),V=he(c,q,z);e.rubber.quad([_[0],.005,_[1]],[F[0],.005,F[1]],[V[0],fe,V[1]],[B[0],fe,B[1]]),e.painted.quad([_[0],0,_[1]],[B[0],0,B[1]],[B[0],fe,B[1]],[_[0],.005,_[1]])}const K=[];K.push(At(c,-.3,de+.3,0,m,de-.05,1.72,.3)),K.push(At(c,g-.3,de+.3,fe-.01,m,1.15,fe+1.42,.32));for(const[v,z]of[[g-.36,g-.3],[g+.02,g+.08]])for(const _ of[-1,1])be(e.painted,c,v,z,_*1.15,_*de,fe+1.37,fe+1.45);for(const v of[-1,1])be(e.painted,c,g-.36,g+.08,v*1.15-.04,v*1.15+.04,fe+1.37,fe+1.45);for(const v of[-1,1])be(e.painted,c,-.36,-.28,v*(de-.05),v*(de+.3),1.67,1.75);const J=Te;be(e.stucco,c,J.a0,J.a1+.3,-J.hw-.3,-J.hw,0,3.4),be(e.stucco,c,J.a0,J.a1+.3,J.hw,J.hw+.3,0,3.4);const T=ft.opening/2+ft.pierWidth/2,ve=fe+ft.height,Pe=J.a1;for(const v of[-T,0,T]){const z=ft.pierWidth/2;be(e.painted,c,Pe-.13,Pe+.13,v-z,v+z,fe,ve),be(e.painted,c,Pe-.17,Pe+.17,v-z-.04,v+z+.04,ve-.12,ve)}be(e.painted,c,Pe-.14,Pe+.14,-J.hw,J.hw,ve,ve+ft.headHeight);for(const v of[-1,1]){const z=v*T/2,_=(T-ft.pierWidth)/2;for(let F=-4;F<=4;F++){const B=z+F*(_-.02)/4;be(e.ironG,c,Pe-.02,Pe+.02,B-.011,B+.011,fe+.04,ve-.08)}for(const F of[.05,.95,1.84,2.05])be(e.ironG,c,Pe-.034,Pe+.034,z-_,z+_,fe+F,fe+F+.045)}const b=Ge,H=fe+2.25;for(const v of[-1,1]){be(e.stucco,c,b.a0,b.a1+.3,v*b.hw,v*(b.hw+.3),0,H),be(e.painted,c,b.a0,b.a1+.3,v*(b.hw-.04),v*(b.hw+.34),H,H+.07),be(e.painted,c,b.a0+.3,b.a1-.3,v*b.path,v*(b.path+.1),fe,fe+.16);const z=he(c,v>0?b.a0+.4:b.a1-.4,v*b.hw),_=he(c,v>0?b.a1-.4:b.a0+.4,v*b.hw);n.push({p:z,q:_,n:[-c.cx*v,-c.cz*v],top:H+.05});for(let F=b.a0+.6;F<b.a1-.4;F+=.6){const[B,V]=he(c,F,v*(b.path+b.hw)/2+v*.05);s.push({x:B,z:V,nx:c.cx*v,nz:c.cz*v,width:b.hw-b.path-.12,lane:"garden",s:F})}}be(e.terra,c,b.a0,b.a1+.3,-1.7,b.hw,0,fe-.001),be(e.painted,c,b.a1,b.a1+.2,-1.7,b.hw,fe,H),n.push({p:he(c,J.a0+.2,J.hw),q:he(c,J.a1-.2,J.hw),n:[-c.cx,-c.cz],top:3.4}),n.push({p:he(c,J.a1-.2,-J.hw),q:he(c,J.a0+.2,-J.hw),n:[c.cx,c.cz],top:3.4});const k=[],U=(v,z,_,F)=>{const[B,V]=he(c,v,z);k.push(new Kt(F,14,10).translate(B,fe+_,V))};for(const{side:v,along:z,width:_,height:F,bays:B}of x0){const V=(P,I,W,C,E,Z,X)=>be(P,c,I,W,v*de-Math.max(v*C,v*E),v*de-Math.min(v*C,v*E),fe+Z,fe+X),p=z-_/2,d=z+_/2,M=6.55,y=Ct/2,A=B[0]-y,Y=B[1]+y;for(const[P,I]of[[0,A],[B[0]+y,p-.1],[d+.1,B[1]-y],[Y,M-.44],[M+.44,g]])V(e.painted,P,I,-Zt-.06,0,-fe,2.65);V(e.painted,A,Y,-.025,.016,-.04,Ht),V(e.painted,p-.1,d+.1,-.3,0,F+.08,2.65),e.painted.horizontal(pt(c,p-.1,d+.1,v*de,v*(de+.27)),fe+F+.08,!1),V(e.terra,p-.1,d+.1,-.26,-.025,0,Ht);for(const P of B){const I=P-y,W=P+y,C=Zt,E=Ht;V(e.terra,I,W,-C-.04,-.025,0,E);const Z=new $0;Z.moveTo(-y,2.1),Z.quadraticCurveTo(0,2.32,y,2.1),Z.lineTo(y,2.65),Z.lineTo(-y,2.65),Z.closePath();const X=new J0(Z,{depth:C+.05,bevelEnabled:!1,curveSegments:18}),[ce,te]=he(c,P,v*de+Math.min(v,0)*(C+.05));X.applyMatrix4(new Ke().makeBasis(new pe(c.ax,0,c.az),new pe(0,1,0),new pe(c.cx,0,c.cz)).setPosition(ce,fe,te));const ue=new we(X,o.painted);ue.castShadow=ue.receiveShadow=!0,t.add(ue);const $=(se,ge,x,L,le,xe,Me)=>V(se,P+ge,P+x,L-C,le-C,E+xe,E+Me);$(e.timberDark,-y,y,-.07,-.015,0,2.14),$(e.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const se of[-1,1])$(e.timberDark,se*.438-.023,se*.438+.023,-.016,.036,0,2.045),$(e.timber,se*.373-.036,se*.373+.036,.007,.026,.02,1.98);for(const se of[.02,.82,1.9])$(e.timber,-.34,.34,.007,.026,se,se+.08);for(let se=0;se<6;se++){const ge=-.33+se*.11;$(e.timberDark,ge,ge+.106,.008,.017,.1,1.9)}$(e.glass,-.117,.117,.017,.02,1.23,1.49);for(const se of[-.11,0,.11])$(e.ironG,se-.01,se+.01,.021,.047,1.18,1.54),$(e.ironG,-.18,.18,.04,.059,1.35+se,1.37+se);U(P-.32,v*(de+C-.05),E+.86,.034),V(e.painted,P-.37,P+.37,-.82,-.14,E,E+.004);for(let se=0;se<9;se++){const ge=P-.32+.08*se;V(e.ceramic,ge-.026,ge+.026,-.207,-.155,E+.004,E+.006)}for(const se of[-1,1])for(let ge=0;ge<7;ge++){const x=P+se*.327,L=-.28-ge*.08;V(e.ceramic,x-.026,x+.026,L,L+.05,E+.004,E+.006)}V(e.coir,P-.29,P+.29,-.81,-.22,E+.004,E+.019),V(e.painted,I,I+.022,-.46,-.38,1.16,1.25)}V(e.timberDark,p-.1,d+.1,-.25,-.19,0,F+.08);for(const P of[p,z]){const I=P+_/2;V(e.timberDark,P+.004,I-.004,-.19,-.16,.02,F);for(const[W,C]of[[.12,.79],[.9,F-.1]]){for(const[E,Z]of[[0,.134],[.017,.126]]){const X=P+.06+E,ce=I-.06-E,te=W+E,ue=C-E;for(const $ of[X,ce-.017])V(e.timberDark,$,$+.017,-.16,-Z,te,ue);for(const $ of[te,ue-.017])V(e.timberDark,X+.017,ce-.017,-.16,-Z,$,$+.017)}V(e.timber,P+.1,I-.1,-.151,-.144,W+.04,C-.04)}}for(const P of[-.055,.055])U(z+P,v*(de+.132),.85,.03);V(e.painted,M-.44,M+.44,-.3,0,0,.97),V(e.painted,M-.44,M+.44,-.3,0,2.08,2.65),V(e.terra,M-.46,M+.46,-.25,.065,.96,1),V(e.timberDark,M-.44,M+.44,-.25,-.17,1,2.08),je(e,V,M-.44,M,1,2.08,-.16),je(e,V,M,M+.44,1,2.08,-.16),V(e.ceramic,p-.245,p-.115,0,.016,1.53,1.66),V(e.painted,5.58,5.9,0,.012,.17,.38);for(let P=0;P<5;P++)V(e.painted,5.62,5.86,.012,.025,.21+P*.03,.223+P*.03)}const O=new we(gt(k),o.brass);O.name="elena-brass-knobs",t.add(O);const G=Ve.signs[0],[N,Q]=he(c,Math.min(G.along,q-G.width/2-.05),de);i.push({x:N,z:Q,y:fe+G.up,nx:-c.cx,nz:-c.cz,text:G.text.join(" "),w:G.width});const ee=Ve.hatch;be(e.painted,c,ee.along-ee.width/2,ee.along+ee.width/2,de-.025,de,ee.up-ee.height/2,ee.up+ee.height/2);for(const v of[Ve.lantern.along,6.95]){const z=Et-.51,[_,F]=he(c,v,0);for(const B of[-.077,.077])for(const V of[-.077,.077])be(e.ironB,c,v+B-.006,v+B+.006,V-.006,V+.006,z,z+.245);be(e.pane,c,v-.074,v+.074,-.074,.074,z,z+.245),be(e.ironB,c,v-.09,v+.09,-.09,.09,z-.012,z+.01),He.push(Gt([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],_,z+.245,F)),He.push(Gt([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],_,z-.07,F))}{const v=he(c,-.3,de+.3),z=he(c,-.3,-de-.3),_=z[0]-v[0],F=z[1]-v[1],B=Math.hypot(_,F),V=[_/B,F/B];Bt(e,{p:v,d:V,n:[V[1],-V[0]],len:B,H:m})}const ae=qe,me=6.05;be(e.stucco,ae,0,Ne,-De-.3,-De,0,me),be(e.stucco,ae,0,Ne,De,De+.3,0,me),be(e.painted,ae,0,Ne,-De,De,ct,ct+.25),be(e.stucco,ae,0,Ne,-De-.3,De+.3,me-.2,me);for(let v=1.2;v<Ne;v+=1.9)be(e.timberDark,ae,v,v+.14,-De,De,ct-.16,ct);K.push(At(ae,-.3,De+.3,0,me,De-.1,2.05,.3)),K.push(At(ae,Ne-.3,De+.3,0,me,1.1,1.85,.3));{const[v,z]=he(ae,3.4,0);ea(e,v,z,ae.ax,ae.az,ct-.98,ct,a),r.push({x:v,y:ct-.72,z,hanging:!0});const _=he(ae,-.3,-De-.3),F=he(ae,-.3,De+.3),B=F[0]-_[0],V=F[1]-_[1],p=Math.hypot(B,V),d=[B/p,V/p];Bt(e,{p:_,d,n:[d[1],-d[0]],len:p,H:me});const M=he(ae,1.6,De-.01);i.push({x:M[0],y:1.95,z:M[1],nx:-ae.cx,nz:-ae.cz,text:"CALLE MIGUEL",w:.8});for(const[y,A]of[[2.4,-De],[5.6,De]]){const Y=Math.sign(A),P=he(ae,0,A),I=he(ae,Ne,A),W=Y>0,C=W?[ae.ax,ae.az]:[-ae.ax,-ae.az],E={p:W?P:I,d:C,n:[C[1],-C[0]]};ro(e,xt(E),W?y:Ne-y,1,_e(Math.round(y*10)))}}{const v=Ye.find(Y=>Y.id==="miguel-inner"),z=v.pts[v.pts.length-2],_=v.pts[v.pts.length-1],F={ox:z[0],oz:z[1],ax:(_[0]-z[0])/Math.hypot(_[0]-z[0],_[1]-z[1]),az:(_[1]-z[1])/Math.hypot(_[0]-z[0],_[1]-z[1]),cx:0,cz:0};F.cx=-F.az,F.cz=F.ax;const B=Math.hypot(_[0]-z[0],_[1]-z[1]);K.push(At(F,B-.6,2.6,0,3.6,.85,2,.35)),be(e.timberDark,F,B+.4,B+.45,-1,1,0,3),be(e.stucco,F,B-.25,B+.45,-1,-.85,0,3),be(e.stucco,F,B-.25,B+.45,.85,1,0,3);const V=he(F,B-.6,2.6),p=he(F,B-.6,-2.6),d=p[0]-V[0],M=p[1]-V[1],y=Math.hypot(d,M),A=[d/y,M/y];Bt(e,{p:V,d:A,n:[A[1],-A[0]],len:y,H:3.6})}const ke=(v,z)=>W0(h,v,z),ye=(v,z)=>Ie(Le[1],v,z,.35)||Ie(Le[2],v,z,.35)||Ie(Le[3],v,z,.35)||Ie(Le[0],v,z,.1);for(const v of Ye){let z=0;for(let _=0;_+1<v.pts.length;_++){const F=v.pts[_],B=v.pts[_+1],V=Math.hypot(B[0]-F[0],B[1]-F[1]),p=[(B[0]-F[0])/V,(B[1]-F[1])/V];for(const d of[-1,1]){const M=[-p[1]*d,p[0]*d],y=.3;let A=null,Y=null;const P=W=>{if(A===null)return;const C=A,E=W,Z=F[0]+p[0]*((C+E)/2)+M[0]*(v.hw+.06),X=F[1]+p[1]*((C+E)/2)+M[1]*(v.hw+.06);e.painted.obox(Z,X,p[0],p[1],E-C,.12,0,.2),A=null},I=W=>{if(Y===null)return;const C=Y,E=W;if(E-C>.5){const Z=v.front+.13,X=F[0]+p[0]*((C+E)/2)+M[0]*Z,ce=F[1]+p[1]*((C+E)/2)+M[1]*Z,te=1.85;e.stucco.obox(X,ce,p[0],p[1],E-C,.26,-.02,te),e.painted.obox(X,ce,p[0],p[1],E-C+.02,.32,te,te+.06),e.painted.obox(X,ce,p[0],p[1],E-C,.2,te+.06,te+.12);const ue=[F[0]+p[0]*C+M[0]*v.front,F[1]+p[1]*C+M[1]*v.front],$=[F[0]+p[0]*E+M[0]*v.front,F[1]+p[1]*E+M[1]*v.front];n.push({p:ue,q:$,n:[-M[0],-M[1]],top:te+.1})}Y=null};for(let W=0;W<V;W+=y){const C=W+y/2,E=F[0]+p[0]*C+M[0]*(v.hw+.06),Z=F[1]+p[1]*C+M[1]*(v.hw+.06);let X=!ke(E,Z)&&!ye(E,Z);for(const x of Ye)x!==v&&mt(x,E,Z).d<x.hw+.1&&(X=!1);for(const x of Le)Ie(x,E,Z,.05)&&(X=!1);E>re.x0&&E<re.x1&&Z>re.z0&&Z<re.z1&&(X=!1),X&&A===null&&(A=W),X||P(W);const ce=F[0]+p[0]*C+M[0]*(v.front+.15),te=F[1]+p[1]*C+M[1]*(v.front+.15);let ue=!ke(ce,te)&&!ye(ce,te)&&!i0(ce,te,.3);for(const x of Ye)x!==v&&mt(x,ce,te).d<x.front+.05&&(ue=!1);Math.hypot(ce+145.08,te-52.69)<3.3&&(ue=!1),ue&&Y===null&&(Y=W),ue||I(W);const $=(v.hw+.15+v.front)/2,se=F[0]+p[0]*C+M[0]*$,ge=F[1]+p[1]*C+M[1]*$;X&&!ke(se,ge)&&!i0(se,ge,.1)&&Math.round(C/y)%2===0&&s.push({x:se,z:ge,nx:M[0],nz:M[1],width:v.front-v.hw-.2,lane:v.id,s:z+C})}P(V),I(V)}z+=V}}e.painted.obox((re.x0+re.x1)/2,re.z1+.1,1,0,re.x1-re.x0,.2,0,.5);const oe=(v,z,_=!0,F="")=>{if(!v.vertexCount)return;const B=new we(v.build(),z);B.castShadow=_,B.receiveShadow=!0,B.name=F,t.add(B)};oe(e.stucco,o.stucco,!0,"stucco"),oe(e.painted,o.painted,!0,"painted"),oe(e.glass,o.glass,!1,"glass"),oe(e.timber,o.timber,!0,"timber"),oe(e.timberDark,o.timberDark,!0,"timberDark"),oe(e.ironG,o.ironGreen,!0,"ironG"),oe(e.ironB,o.ironBlack,!0,"ironB"),oe(e.terra,o.terracotta,!0,"terra"),oe(e.eaveClay,o.pot,!0,"eave-course"),oe(e.roof,o.roof,!0,"roof"),oe(e.soffit,o.painted,!1,"soffit"),oe(e.lantern,o.lanternPane,!1,"lantern"),oe(e.pane,o.lanternPane,!1,"lantern-panes");{const v=new Kt(.032,12,8);for(const z of a){const _=new we(v,o.bulb);_.position.set(z.x,z.y,z.z),_.scale.set(1,1.35,1),t.add(_)}}if(He.length){const v=new we(gt(He),o.ironBlack);v.castShadow=!0,v.receiveShadow=!0,v.name="lantern-iron",t.add(v)}if(Yt.length){const v=new we(gt(Yt),o.terracotta);v.castShadow=!0,v.receiveShadow=!0,v.name="tile-mouths",t.add(v)}oe(e.ceramic,o.ceramicBlue,!1,"ceramic"),oe(e.awning,o.awning,!0,"awnings"),oe(e.shutterG,o.timberGreen,!0,"shutters-green"),oe(e.coir,o.coir,!1,"doormats"),oe(e.hose,o.hose,!0,"hose"),oe(e.rubber,o.rubber,!1,"rubber");for(const[v,z]of K.entries()){const _=new we(z,v<2?o.painted:o.stucco);_.castShadow=!0,_.receiveShadow=!0,t.add(_)}{const[v,z]=he(Se,Ue/2,0),[_,F]=he(qe,Ne/2,0),B=p=>Math.min(Math.hypot(p[0]-v,p[1]-z),Math.hypot(p[0]-_,p[1]-F)),V=l0.slice().sort((p,d)=>B(p)-B(d)).slice(0,24);ne.uStains.value.forEach((p,d)=>V[d]?p.set(V[d][0],V[d][1],V[d][2],V[d][3]):p.set(0,0,0,0))}return{group:t,masses:h,lanterns:r,climbers:n,beds:s,signs:i,bulbs:a}}function ca(){return{stucco:R0(),stuccoWarm:R0(new ie(1,.97,.92),"stuccoWarm"),painted:As(),glass:Fs(),timber:Vt(new ie(.3,.15,.07),"timber"),timberDark:Vt(new ie(.16,.085,.045),"timberDark"),timberBench:Vt(new ie(.11,.07,.045),"timberBench"),ironGreen:q0(new ie(.035,.085,.055),"ironGreen"),ironBlack:q0(new ie(.018,.018,.02),"ironBlack"),terracotta:qs(),rubber:Es(),roof:Gs(),leaves:e0("leaves",.72),bracts:e0("bracts",.6),fronds:e0("fronds",.5),bark:E0(),palmBark:E0(new ie(.24,.19,.13),"palmbark"),pot:Ns(),ceramicBlue:r0(null,new ie(.55,.62,.78),"ceramicBlue"),ceramicWhite:r0(null,new ie(.8,.8,.76),"ceramicWhite"),coping:Is(),steel:Ws(),water:js(),poolTile:Bs(),fenceGlass:Ls(),awning:_s(),lantern:G0(7),lanternPane:Os(),bulb:G0(55),foliageCore:Vs(),brass:Us(),lawn:ht(new ie(.05,.11,.03),"lawncolour"),cushion:ht(new ie(.72,.68,.6),"cushion"),lounger:ht(new ie(.75,.74,.72),"loungerframe"),lifeRing:ht(new ie(.75,.12,.06),"lifering"),lifeRingWhite:ht(new ie(.8,.8,.78),"liferingw"),soil:ht(new ie(.12,.08,.05),"soil"),timberGreen:Vt(new ie(.035,.11,.06),"timberGreen"),coir:Hs(),hose:ht(new ie(.03,.22,.06),"hose"),soilMound:Ys()}}function la(o){const t=new wt;t.name="north-pool";const e=160,a=new Ce,r=new Ce,[n,s]=st,i=[];for(let k=0;k<=e;k++){const U=k/e*Math.PI*2,O=A0(U);i.push({x:Math.cos(U),z:Math.sin(U),nx:Math.cos(U),nz:Math.sin(U),r:O})}let u=0;const l=.065,h=-.04;for(let k=0;k<e;k++){const U=i[k],O=i[k+1],G=n+U.x*U.r,N=s+U.z*U.r,Q=n+O.x*O.r,ee=s+O.z*O.r,ae=Math.hypot(Q-G,ee-N),me=(ee-N)/ae,ke=-(Q-G)/ae,ye=me*U.x+ke*U.z>0?1:-1,oe=me*ye,v=ke*ye,z=.38,_=[G+oe*h,l,N+v*h],F=[Q+oe*h,l,ee+v*h],B=[G+oe*z,l,N+v*z],V=[Q+oe*z,l,ee+v*z];a.quadUV(_,B,V,F,[u,0],[u,z],[u+ae,z],[u+ae,0]),a.quad([V[0],0,V[2]],[B[0],0,B[2]],[B[0],l,B[2]],[V[0],l,V[2]]);const p=[G+oe*(h+.02),l-.05,N+v*(h+.02)],d=[Q+oe*(h+.02),l-.05,ee+v*(h+.02)];a.quad(p,d,F,_);const M=[G,l-.06,N],y=[Q,l-.06,ee];a.quad(M,y,d,p),r.quadUV([G,St-.4,N],[Q,St-.4,ee],y,M,[u,St-.4],[u+ae,St-.4],[u+ae,l-.06],[u,l-.06]),u+=ae}const f=new we(a.build(),o.coping);f.receiveShadow=!0,f.castShadow=!0,t.add(f);const c=new we(r.build(),o.poolTile);c.receiveShadow=!0,t.add(c);{const k=[n,St,s],U=[0,0],O=[];for(let ee=0;ee<=e;ee++){const ae=i[ee];k.push(n+ae.x*(ae.r+.01),St,s+ae.z*(ae.r+.01)),U.push(ae.x,ae.z)}for(let ee=1;ee<=e;ee++)O.push(0,ee+1,ee);const G=new $e;G.setAttribute("position",new Ae(k,3)),G.setAttribute("uv",new Ae(U,2)),G.setIndex(O),G.computeVertexNormals();const N=G.getAttribute("normal");for(let ee=0;ee<N.count;ee++)N.setXYZ(ee,0,1,0);const Q=new we(G,o.water);Q.receiveShadow=!0,Q.name="water",t.add(Q)}const m=[];for(const[k,U]of[[-177.88,22.53],[-172.62,16.88]]){const O=Math.atan2(U-s,k-n),G=A0(O),N=Math.cos(O),Q=Math.sin(O),ee=n+N*G,ae=s+Q*G,me=-Q,ke=N;for(const ye of[-.25,.25]){const oe=ee+me*ye,v=ae+ke*ye,z=new Ao([new pe(oe+N*.42,.06,v+Q*.42),new pe(oe+N*.4,.75,v+Q*.4),new pe(oe+N*.18,.95,v+Q*.18),new pe(oe-N*.08,.7,v-Q*.08),new pe(oe-N*.14,-.1,v-Q*.14),new pe(oe-N*.14,-1,v-Q*.14)]);m.push(new Ro(z,40,.021,8,!1))}for(const ye of[-.45,-.75]){const oe=new Pt(.5,.025,.08);oe.rotateY(-Math.atan2(ke,me)),oe.translate(ee-N*.16,ye,ae-Q*.16),m.push(oe)}}const g=[],R=new Ce,q=[],S=nt,j=[[S.x0,S.z0,S.x1,S.z0],[S.x1,S.z0,S.x1,S.gate[0]],[S.x1,S.gate[1],S.x1,S.z1],[S.x1,S.z1,S.x0,S.z1],[S.x0,S.z1,S.x0,S.z0]];for(const[k,U,O,G]of j){g.push([k,U,O,G]);const N=Math.hypot(O-k,G-U),Q=Math.max(1,Math.round(N/1.2));for(let ee=0;ee<Q;ee++){const ae=ee/Q+.006,me=(ee+1)/Q-.006,ke=k+(O-k)*ae,ye=U+(G-U)*ae,oe=k+(O-k)*me,v=U+(G-U)*me;R.quadUV([ke,.06,ye],[oe,.06,v],[oe,1.08,v],[ke,1.08,ye],[0,0],[1,0],[1,1],[0,1]);const z=(oe-ke)/Math.hypot(oe-ke,v-ye),_=(v-ye)/Math.hypot(oe-ke,v-ye);for(const[F,B,V]of[[ke,ye,-1],[oe,v,1]]){const p=new ot(.022,.026,1.12,10);p.translate(F+z*V*.012,.56,B+_*V*.012),q.push(p);const d=new ot(.045,.05,.03,12);d.translate(F+z*V*.012,.015,B+_*V*.012),q.push(d);for(const M of[.25,.85]){const y=new Pt(.06,.07,.035);y.rotateY(-Math.atan2(_,z)),y.translate(F-z*V*.01,M,B-_*V*.01),q.push(y)}}}}const K=new we(R.build(),o.fenceGlass);K.renderOrder=10,t.add(K);const J=new we(gt([...m,...q]),o.steel);J.castShadow=!0,J.receiveShadow=!0,t.add(J);const T=[],ve=new Ce,Pe=new Ce;for(const k of[-183,-180.6,-178.2,-175.8]){for(const[Q,ee]of[[-.3,-.9],[.3,-.9],[-.3,.9],[.3,.9]])ve.box(k+Q-.02,0,27.35+ee-.02,k+Q+.02,.3,27.35+ee+.02);ve.box(k-.34,.3,27.35-.95,k+.34,.34,27.35+.95),Pe.box(k-.31,.34,27.35-.35,k+.31,.4,27.35+.92);const O=new Ce;O.box(-.31,0,-.03,.31,.62,.03);const G=O.build();G.rotateX(-.75),G.translate(k,.36,27.35-.4);const N=new we(G,o.cushion);N.castShadow=!0,N.receiveShadow=!0,t.add(N),T.push({x:k,z:27.35-.5,r:.45},{x:k,z:27.35+.5,r:.45})}const b=new we(ve.build(),o.lounger);b.castShadow=!0,b.receiveShadow=!0,t.add(b);const H=new we(Pe.build(),o.cushion);H.castShadow=!0,H.receiveShadow=!0,t.add(H);for(const[k,U,O]of[[-181.36,S.z0-.04,0],[S.x1+.04,16.4,Math.PI/2],[-178.35,S.z1+.04,0]])for(let G=0;G<8;G++){const N=new a0(.28,.055,8,8,Math.PI/4);N.rotateZ(G*Math.PI/4),N.rotateY(O),N.translate(k,.78,U);const Q=new we(N,G%2?o.lifeRing:o.lifeRingWhite);Q.castShadow=!0,t.add(Q)}{const k=[],U=[];for(const[N,Q,ee]of[[-169.4,14.2,1.25],[-169.2,24.6,1.35]]){const ae=new qo(ee,.42,8,1,!0);ae.translate(N,2.38,Q),k.push(ae);const me=new ot(ee*.98,ee,.12,8,1,!0);me.translate(N,2.12,Q),k.push(me);const ke=new ot(.025,.025,2.6,8);ke.translate(N,1.3,Q),U.push(ke);const ye=new ot(.42,.42,.04,20);ye.translate(N,.72,Q),U.push(ye);const oe=new ot(.035,.05,.7,8);oe.translate(N,.35,Q),U.push(oe),T.push({x:N,z:Q,r:.5})}const O=new we(gt(k),o.cushion);O.material.side=Dt,O.castShadow=!0,O.receiveShadow=!0,t.add(O);const G=new we(gt(U),o.lounger);G.castShadow=!0,G.receiveShadow=!0,t.add(G)}{const k=new Ce;k.box(-184.55,0,27.2,-184.05,.55,27.9);const U=new we(k.build(),o.painted);U.castShadow=!0,U.receiveShadow=!0,t.add(U),T.push({x:-184.3,z:27.55,r:.45})}return{group:t,fence:g,obstacles:T}}function ua(o,t){const a=Math.max(96,Math.round(512/t*.22)),r=document.createElement("canvas");r.width=512,r.height=a;const n=r.getContext("2d");n.fillStyle="#e9e6dc",n.fillRect(0,0,512,a);const s=Math.max(1,Math.round(t/.15));n.strokeStyle="rgba(120,120,110,0.55)",n.lineWidth=2;for(let u=1;u<s;u++)n.beginPath(),n.moveTo(u/s*512,0),n.lineTo(u/s*512,a),n.stroke();if(n.strokeStyle="#1d3f8f",n.lineWidth=a*.06,n.strokeRect(a*.07,a*.07,512-a*.14,a-a*.14),n.fillStyle="#1d3f8f",n.font="600 "+Math.round(a*.5)+"px Georgia, 'Times New Roman', serif",n.textAlign="center",n.textBaseline="middle",n.fillText(o,512/2,a*.54,512*.86),o==="CALLE ELENA 18 36"){n.clearRect(0,0,512,a);let u=0;for(const l of o.split(" ")){const h=l.length*34;n.fillStyle="#14181e",n.fillRect(u,15,h,66),n.fillStyle="#faf9ed",n.font="bold 44px Georgia, serif",n.fillText(l,u+h/2,50,h-6),u+=h+12}}const i=new Eo(r);return i.colorSpace=Go,i.anisotropy=4,i}function Rt(o,t=18){return new eo(o.map(([e,a])=>new We(e,a)),t)}function ha(o,t){const e=new wt;e.name="props";const a=[],r=[];for(const h of t.signs){const f=h.text.length<=3?.18:.22,c=new to(h.w,f),m=r0(ua(h.text,h.w),new ie(.8,.8,.76),"sign-"+h.text.replace(/\s/g,"")),g=new we(c,m);g.position.set(h.x+h.nx*.012,h.y,h.z+h.nz*.012),g.lookAt(h.x+h.nx,h.y,h.z+h.nz),e.add(g)}const n=Rt([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),s=Rt([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),i=Rt([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),u=Rt([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),l=(h,f,c,m,g="none",R=!1)=>{const q=new we(R?i:m?n:s,R?o.ceramicBlue:o.pot);q.position.set(h,f+.03,c);const S=new we(u,o.pot);S.position.set(h,f,c),S.scale.setScalar(m?1:.7),S.receiveShadow=!0,e.add(S),q.rotation.y=h*3.1,q.castShadow=!0,q.receiveShadow=!0,e.add(q);const j=m?.5:R?.55:.31;a.push({x:h,y:f+j+(m?.45:.26),z:c,r:m?.48:.28,n:m?520:180,flower:g}),r.push({x:h,z:c,r:m?.38:.25})};for(const h of[-1,1]){const[f,c]=he(Se,8.25,h);l(f,fe,c,!0)}for(const[h,f]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[c,m]=he(Se,h,f);l(c,fe,m,!1);for(let g=0;g<3;g++){const[R,q]=he(Se,h+.24*g,f);a.push({x:R,y:fe+.81+g*.23+(f>0?.12:0),z:q,r:.34+.03*g,n:235})}}for(const[h,f,c]of[[1,-De+.35,!0],[6.4,De-.35,!0],[5.6,-De+.3,!1]]){const[m,g]=he(qe,h,f);l(m,0,g,c,"none",!c)}for(const[h,f]of[[-153.15,60.55],[-151.45,59.49],[-150.6,46.7],[-158.6,26.6],[-146,47.6]])l(h,0,f,!1,"red");{const h=new Ce,[f,c]=he(qe,3.9,De-.28),m=qe.ax,g=qe.az;h.obox(f,c,m,g,1.5,.42,.42,.46),h.obox(f-qe.cx*0,c,m,g,1.5,.05,.75,.88);for(const q of[-.65,.65])h.obox(f+m*q,c+g*q,m,g,.06,.4,0,.42),h.obox(f+m*q+qe.cx*.17,c+g*q+qe.cz*.17,m,g,.05,.05,.42,.9);const R=new we(h.build(),o.timberBench);R.castShadow=!0,R.receiveShadow=!0,e.add(R),r.push({x:f+m*.5,z:c+g*.5,r:.35},{x:f-m*.5,z:c-g*.5,r:.35})}{const h=new Ce;h.obox(-149.6,54.9,.859,-.512,1,.14,-.01,.006),h.obox(-143.4,51.7,.859,-.512,.7,.12,-.01,.006);const f=new we(h.build(),o.rubber);f.receiveShadow=!0,e.add(f)}{const h=new Ce,f=new Ce,c=-153.67,m=57.81,g=.526,R=.85;for(let j=0;j<4;j++){const K=2.4+j*.36,J=j===3?7.5:K+.36,T=(j+1)*.15,ve=c+g*((K+J)/2),Pe=m+R*((K+J)/2);h.obox(ve,Pe,g,R,J-K,1.5,0,T-.02),f.obox(ve+g*.02,Pe+R*.02,g,R,J-K-.04,1.5,T-.02,T),h.obox(c+g*(K+.02),m+R*(K+.02),g,R,.04,1.5,T-.03,T+.003)}const q=new we(h.build(),o.painted);q.castShadow=!0,q.receiveShadow=!0,e.add(q);const S=new we(f.build(),o.terracotta);S.castShadow=!0,S.receiveShadow=!0,e.add(S)}{const h=(f,c,m,g,R,q)=>{const S=new wt,j=new we(new ot(.012,.012,1.3,8),o.timber);j.position.y=.75;const K=new we(new Pt(.32,.05,.05),o.timberDark);K.position.y=.12;const J=new we(new Pt(.3,.1,.045),o.coir);J.position.y=.05,S.add(j,K,J),S.position.set(f-g*.18,m,c-R*.18),S.rotation.set(0,q,0,"YXZ"),S.rotateX(-.2),S.traverse(T=>{T.castShadow=!0,T.receiveShadow=!0}),e.add(S)};{const[f,c]=he(qe,6.95,-De+.02);h(f,c,0,qe.cx,qe.cz,Math.atan2(qe.ax,qe.az));const m=Rt([[0,0],[.16,0],[.2,.03],[.19,.035],[.15,.01],[0,.01]],20),[g,R]=he(qe,2.9,De-.25);for(let q=0;q<4;q++){const S=new we(m,o.pot);S.position.set(g,q*.022,R),S.castShadow=!0,e.add(S)}}}return{group:e,balls:a,obstacles:r}}const fa=`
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
}`,da=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function pa(o){const t=new wt;t.name="motes";const e=[];for(const r of o){const n=new Float32Array(r.n*3),s=new Float32Array(r.n*4);for(let g=0;g<r.n;g++)s[g*4]=Math.random(),s[g*4+1]=Math.random(),s[g*4+2]=Math.random(),s[g*4+3]=Math.random();const i=new $e;i.setAttribute("position",new S0(n,3)),i.setAttribute("aSeed",new S0(s,4));const u=r.a1-r.a0,l=r.c1-r.c0,h=new p0({vertexShader:fa,fragmentShader:da,uniforms:{uTime:ne.uTime,uSunColor:ne.uSunColor,tShadow:{value:null},uShadowMat:{value:new Ke},uBoxMin:{value:new pe(0,r.y0,0)},uBoxSize:{value:new pe(u,r.y1-r.y0,l)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:Fo,depthWrite:!1,transparent:!0}),f=new Lo(i,h);f.frustumCulled=!1;const[c,m]=he(r.f,r.a0,r.c0);f.matrixAutoUpdate=!1,f.matrix.makeBasis(new pe(r.f.ax,0,r.f.az),new pe(0,1,0),new pe(r.f.cx,0,r.f.cz)),f.matrix.setPosition(c,0,m),f.renderOrder=20,t.add(f),e.push(h)}return{group:t,bind:(r,n)=>{const s=r.shadow.map;for(const i of e)i.uniforms.tShadow.value=s?s.texture:null,i.uniforms.uShadowMat.value.copy(r.shadow.matrix),i.uniforms.uPx.value=n,i.uniforms.uBias.value=Math.abs(r.shadow.bias)*1.5+3e-4,i.visible=!!s}}}const Mt=[];async function va(o,t,e){const a=new wt;a.name="world";const r=ca(),n=()=>new Promise(b=>setTimeout(b,0));t(.05,"Laying the terracotta");const s=()=>new Xe,i={uLaneA:{value:Array.from({length:8},s)},uLaneB:{value:Array.from({length:8},s)},uRectA:{value:Array.from({length:8},s)},uRectB:{value:Array.from({length:8},s)},uRectC:{value:Array.from({length:8},s)},uMatA:{value:Array.from({length:4},s)},uPool:{value:Array.from({length:5},s)},uDeck:{value:new Xe(re.x0,re.x1,re.z0,re.z1)},uFence:{value:new Xe(nt.x0,nt.x1,nt.z0,nt.z1)}};let u=0;for(const b of Ye){let H=0;for(let k=0;k+1<b.pts.length&&u<8;k++){const U=b.pts[k],O=b.pts[k+1];i.uLaneA.value[u].set(U[0],U[1],O[0],O[1]),i.uLaneB.value[u].set(b.hw,b.front,H,b.kind),H+=Math.hypot(O[0]-U[0],O[1]-U[1]),u++}}Le.forEach((b,H)=>{i.uRectA.value[H].set(b.f.ox,b.f.oz,b.f.ax,b.f.az),i.uRectB.value[H].set(b.a0,b.a1,b.c0,b.c1),i.uRectC.value[H].set(b.kind,b.y,0,0)}),Mt.length=0;{const{along:b,across:H}=Ve.pebbleMat,[k,U]=he(Se,(b[0]+b[1])/2,(H[0]+H[1])/2);Mt.push([k,U,(b[1]-b[0])/2,Math.atan2(Se.az,Se.ax)]);const[O,G]=he(qe,4.9,0);Mt.push([O,G,.8,Math.atan2(qe.az,qe.ax)])}Mt.forEach((b,H)=>i.uMatA.value[H].set(b[0],b[1],b[2],b[3])),b0.forEach(([b,H,k],U)=>i.uPool.value[U].set(st[0]+b,st[1]+H,k,0));const l=Rs(i),h=new we(new to(170,170).rotateX(-Math.PI/2),l);h.position.set(-160,0,50),h.receiveShadow=!0,h.name="ground",a.add(h);{const b=new $e,H=[[1,Ue,-de,.12],[Ve.level.rampLength,Ue,.12,de],[Ue,Te.a1,-Te.hw,Te.hw],[Ge.a0,Ge.a1+.3,-1.7,Ge.hw]],k=[],U=[];for(const[N,Q,ee,ae]of H){const me=k.length/3;for(const[ke,ye]of[[N,ee],[Q,ee],[Q,ae],[N,ae]]){const[oe,v]=he(Se,ke,ye);k.push(oe,fe,v)}U.push(me,me+2,me+1,me,me+3,me+2)}if(b.setAttribute("position",new Ae(k,3)),b.setAttribute("normal",new Ae(k.map((N,Q)=>Q%3===1?1:0),3)),b.setAttribute("uv",new Ae(new Array(k.length/3*2).fill(0),2)),b.setIndex(U),b.computeVertexNormals(),b.getAttribute("normal").getY(0)<0){for(let N=0;N<U.length;N+=3)[U[N+1],U[N+2]]=[U[N+2],U[N+1]];b.setIndex(U),b.computeVertexNormals()}const G=new we(b,l);G.receiveShadow=!0,a.add(G)}await n(),t(.2,"Raising the walls");const f=ia(r);a.add(f.group),await n(),t(.45,"Filling the north pool");const c=la(r);a.add(c.group);const m=ha(r,f);a.add(m.group),await n();const g=[...c.obstacles,...m.obstacles],R=(b,H)=>{const[k,U]=Ft(Se,b,H);if(k>=Te.a1-.34&&k<=Ge.a1&&Math.abs(U)<Ge.hw)return!1;const O=k>Ue-.55?1.15:de;let G=k>=-1.38&&k<Te.a1-.34&&Math.abs(U)<O-.22;if(n0(k,U,.22)&&(G=!0),k>=0&&k<Te.a1&&Math.abs(U)<de&&!G)return!1;for(const N of Ye){const Q=mt(N,b,H);Q.d<=N.hw-.05&&Q.s>=N.walk[0]&&Q.s<=N.walk[1]&&(G=!0)}if(!G)for(const N of Le)Ie(N,b,H,-.22)&&(G=!0);if(!G&&b>re.x0+.25&&b<re.x1&&H>re.z0+.25&&H<re.z1-.25&&(G=!0),!G||ks(b,H,.45))return!1;for(const N of g)if(Math.hypot(b-N.x,H-N.z)<N.r+.2)return!1;for(const[N,Q,ee,ae]of c.fence){const me=ee-N,ke=ae-Q,ye=me*me+ke*ke,oe=Math.max(0,Math.min(1,((b-N)*me+(H-Q)*ke)/ye));if(Math.hypot(b-(N+me*oe),H-(Q+ke*oe))<.28)return!1}return!0};t(.6,"Training the bougainvillea");const q=Zs(r,f,e.foliageDensity,(b,H,k)=>i0(b,H,k),m.balls);a.add(q.group);for(const b of q.obstacles)g.push(b);await n();const S=[];for(const b of f.lanterns.filter(H=>H.hanging)){const H=new _o(16761993,1.3,6.5,2);H.position.set(b.x,b.y-.9,b.z),H.castShadow=!1,a.add(H),S.push(H)}const j=[];{const[b,H]=he(Se,Ue/2,0);j.push([b,H,Se.ax,Se.az,Ue/2,de,Et,2.4]);const[k,U]=he(qe,Ne/2,0);j.push([k,U,qe.ax,qe.az,Ne/2,De,ct,2.2])}j.forEach((b,H)=>{ne.uCoverA.value[H].set(b[0],b[1],b[2],b[3]),ne.uCoverB.value[H].set(b[4],b[5],b[6],b[7])});const K=j.map(b=>({cx:b[0],cz:b[1],ax:b[2],az:b[3],halfLen:b[4]+1.2,halfWidth:b[5]+.2,height:b[6]+.2,density:.2}));{const b=Te.a0,H=Ge.a1,[k,U]=he(Se,(b+H)/2,0);K.push({cx:k,cz:U,ax:Se.ax,az:Se.az,halfLen:(H-b)/2,halfWidth:Te.hw+.2,height:3.6,density:.18})}const J=(b,H)=>{for(const k of j){const U=b-k[0],O=H-k[1],G=U*k[2]+O*k[3],N=-U*k[3]+O*k[2];if(Math.abs(G)<k[4]&&Math.abs(N)<k[5]+.1)return Math.min(1,(k[4]-Math.abs(G))/2)}return 0},T=(b,H)=>{for(const O of Mt){const G=b-O[0],N=H-O[1],Q=Math.cos(O[3]),ee=Math.sin(O[3]);if(Math.abs(Q*G+ee*N)<O[2]&&Math.abs(-ee*G+Q*N)<(O===Mt[0]?.6:O[2]*.86))return"pebble"}const[k,U]=Ft(Se,b,H);if(n0(k,U)&&Math.abs(U)>de)return"tile";if(k>0&&k<1.65&&U>.12&&U<de)return"rubber";for(const O of Le)if(Ie(O,b,H)&&O.kind===2)return"glaze";if(b>re.x0&&b<re.x1&&H>re.z0&&H<re.z1)return"deck";for(const O of Ye)if(mt(O,b,H).d<O.hw&&O.kind===2)return"glaze";return"tile"},ve=pa([{f:Se,a0:.2,a1:Ue,c0:-de+.05,c1:de-.05,y0:fe+.1,y1:Et-.1,n:1400},{f:Se,a0:Ue,a1:Ge.a1,c0:-1.7,c1:Ge.hw,y0:fe+.1,y1:3.3,n:1600}]);a.add(ve.group),o.add(a),t(1,"Ready");const Pe=[...q.emitters,{x:st[0],z:st[1],kind:"pool"}];return{group:a,mats:r,arch:f,walkable:R,groundY:Cs,surfaceAt:T,coverAt:J,airs:K,lights:S,emitters:Pe,poolCentre:st,motes:ve}}class ma{constructor(t){D(this,"x",0);D(this,"z",0);D(this,"yaw",0);D(this,"pitch",0);D(this,"eye",1.62);D(this,"y",0);D(this,"vx",0);D(this,"vz",0);D(this,"phase",0);D(this,"crouchT",0);D(this,"yawVel",0);D(this,"dip",0);D(this,"lastGround",0);D(this,"onStep",null);D(this,"speed",0);this.env=t}teleport(t,e,a,r,n){this.x=t,this.z=e,this.yaw=a*Math.PI/180,this.pitch=r*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(t,e),this.y=n!==void 0?n-this.eye:this.lastGround}update(t,e,a){var K;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(t,.001)*.15;const r=e.crouch?1:0;this.crouchT+=(r-this.crouchT)*Math.min(1,t*8);const n=e.crouch?.75:e.run?2.7:1.4,s=Math.sin(this.yaw),i=-Math.cos(this.yaw),u=Math.cos(this.yaw),l=Math.sin(this.yaw);let h=s*e.move.y+u*e.move.x,f=i*e.move.y+l*e.move.x;const c=Math.hypot(h,f);c>1&&(h/=c,f/=c);const m=h*n,g=f*n,R=c>.01?7:9;this.vx+=(m-this.vx)*Math.min(1,t*R),this.vz+=(g-this.vz)*Math.min(1,t*R);const q=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*t/.08));for(let J=0;J<q;J++){const T=this.vx*t/q,ve=this.vz*t/q,Pe=this.x+T,b=this.z+ve;this.env.walkable(Pe,b)?(this.x=Pe,this.z=b):this.env.walkable(Pe,this.z)?(this.x=Pe,this.vz*=.5):this.env.walkable(this.x,b)?(this.z=b,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}this.speed=Math.hypot(this.vx,this.vz);const S=this.env.groundY(this.x,this.z);Math.abs(S-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=S,this.y+=(S-this.y)*Math.min(1,t*10),this.dip*=Math.exp(-t*7);const j=this.phase;this.phase+=this.speed*t*(e.run?2.15:2.6),Math.floor(j/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((K=this.onStep)==null||K.call(this,this.speed))}apply(t,e,a){const r=this.eye-(this.eye-1.05)*this.crouchT,n=e,s=Math.min(1,this.speed/2.7),i=Math.abs(Math.sin(this.phase))*(.022+.03*s)*n*Math.min(1,this.speed/.6),u=Math.sin(this.phase)*.012*n*Math.min(1,this.speed/.6),l=Math.sin(a*1.6)*.004*n,h=Math.cos(this.yaw),f=Math.sin(this.yaw);t.position.set(this.x+h*u,this.y+r+i+l-this.dip*n,this.z+f*u),t.rotation.order="YXZ";const c=No.clamp(-this.yawVel*.012,-.05,.05)*n+Math.sin(this.phase*.5)*.004*n*s;t.rotation.set(this.pitch+Math.sin(a*.9)*.002*n,-this.yaw,c)}}function O0(o,t,e=!1){const a=Math.floor(o.sampleRate*t),r=o.createBuffer(2,a,o.sampleRate);for(let n=0;n<2;n++){const s=r.getChannelData(n);let i=0,u=0,l=0;for(let h=0;h<a;h++){const f=Math.random()*2-1;e?(i=.99765*i+f*.099,u=.963*u+f*.2965,l=.57*l+f*1.0526,s[h]=(i+u+l+f*.1848)*.18):s[h]=f}}return r}function H0(o,t,e){const a=Math.floor(o.sampleRate*t),r=o.createBuffer(2,a,o.sampleRate);for(let n=0;n<2;n++){const s=r.getChannelData(n);for(let i=0;i<a;i++){const u=i/o.sampleRate;s[i]=(Math.random()*2-1)*Math.pow(1-u/t,3)*.5}for(const i of e){const u=Math.floor((i+n*.0031)*o.sampleRate);u<a&&(s[u]+=.6*(1-i/t))}}return r}class ga{constructor(t,e){D(this,"ctx",null);D(this,"master");D(this,"dry");D(this,"wetIn");D(this,"wetOut");D(this,"passageSend");D(this,"courtSend");D(this,"noise");D(this,"pink");D(this,"cicadas",[]);D(this,"poolGain");D(this,"poolPanner");D(this,"nextSwift",0);D(this,"enabled",!0);this.emitters=t,this.pool=e}start(){if(this.ctx){this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e,this.noise=O0(e,3),this.pink=O0(e,6,!0);const a=e.createBiquadFilter();a.type="highpass",a.frequency.value=36;const r=e.createDynamicsCompressor();r.threshold.value=-18,r.ratio.value=3,this.master=e.createGain(),this.master.gain.value=this.enabled?.9:0,this.master.connect(a).connect(r).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const n=e.createConvolver();n.buffer=H0(e,.75,[.009,.018,.027,.041,.055]);const s=e.createConvolver();s.buffer=H0(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(n).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(s).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(t){this.enabled=t,this.ctx&&this.master.gain.setTargetAtTime(t?.9:0,this.ctx.currentTime,.1)}loop(t,e=1){const a=this.ctx.createBufferSource();return a.buffer=t,a.loop=!0,a.playbackRate.value=e,a.loopStart=Math.random()*.5,a.start(0,Math.random()*t.duration),a}panner(t,e,a,r=3,n=1.2){const s=this.ctx.createPanner();return s.panningModel="HRTF",s.distanceModel="inverse",s.refDistance=r,s.rolloffFactor=n,s.positionX.value=t,s.positionY.value=e,s.positionZ.value=a,s}beds(){const t=this.ctx;{const r=this.loop(this.pink,1),n=t.createBiquadFilter();n.type="bandpass",n.frequency.value=1400,n.Q.value=.4;const s=t.createGain();s.gain.value=.05;const i=t.createOscillator();i.frequency.value=.07;const u=t.createGain();u.gain.value=.035,i.connect(u).connect(s.gain),i.start(),r.connect(n).connect(s).connect(this.dry)}{const r=this.loop(this.pink,.6),n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=420;const s=t.createGain();s.gain.value=.05;const i=t.createOscillator();i.frequency.value=.11;const u=t.createGain();u.gain.value=.03,i.connect(u).connect(s.gain),i.start();const l=this.panner(-150,0,260,60,.3);r.connect(n).connect(s).connect(l).connect(this.dry)}const e=this.emitters.filter(r=>r.kind==="cicada"),a=[];for(const r of e)a.every(n=>Math.hypot(n.x-r.x,n.z-r.z)>12)&&a.push(r);for(const r of a.slice(0,7)){const n=this.loop(this.noise,1),s=t.createBiquadFilter();s.type="bandpass",s.frequency.value=4200+Math.random()*2500,s.Q.value=6;const i=t.createGain();i.gain.value=0;const u=t.createOscillator();u.type="square",u.frequency.value=55+Math.random()*60;const l=t.createGain();l.gain.value=.5,u.connect(l).connect(i.gain),u.start();const h=t.createGain();h.gain.value=0;const f=this.panner(r.x,3.5,r.z,2.5,1.4);n.connect(s).connect(i).connect(h).connect(f),f.connect(this.dry),f.connect(this.wetIn),this.cicadas.push({g:h,p:f,x:r.x,z:r.z})}{const r=this.loop(this.noise,.5),n=t.createBiquadFilter();n.type="bandpass",n.frequency.value=600,n.Q.value=3,this.poolGain=t.createGain(),this.poolGain.gain.value=0;const s=t.createOscillator();s.frequency.value=.6;const i=t.createGain();i.gain.value=300,s.connect(i).connect(n.frequency),s.start(),this.poolPanner=this.panner(this.pool[0],0,this.pool[1],3,1.5),r.connect(n).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.nextSwift=t.currentTime+3}swifts(t,e){const a=this.ctx,r=3+Math.floor(Math.random()*5),n=a.currentTime,s=Math.random()*Math.PI*2;for(let i=0;i<r;i++){const u=1.2+Math.random()*1.2,l=n+Math.random()*1.2,h=this.panner(t+Math.cos(s)*30,14+Math.random()*6,e+Math.sin(s)*30,6,1);h.positionX.linearRampToValueAtTime(t-Math.cos(s)*30,l+u),h.positionZ.linearRampToValueAtTime(e-Math.sin(s)*30,l+u);for(let f=0;f<6;f++){const c=l+f*(u/6)+Math.random()*.05,m=a.createOscillator(),g=3600+Math.random()*2400;m.frequency.setValueAtTime(g,c),m.frequency.exponentialRampToValueAtTime(g*1.35,c+.07);const R=a.createOscillator();R.frequency.value=70+Math.random()*40;const q=a.createGain();q.gain.value=600,R.connect(q).connect(m.frequency);const S=a.createGain();S.gain.setValueAtTime(0,c),S.gain.linearRampToValueAtTime(.03,c+.01),S.gain.exponentialRampToValueAtTime(5e-4,c+.09),m.connect(S).connect(h),m.start(c),R.start(c),m.stop(c+.1),R.stop(c+.1)}h.connect(this.dry),h.connect(this.wetIn)}}step(t,e,a){if(!this.ctx||!this.enabled)return;const r=this.ctx,n=r.currentTime,s=r.createBufferSource();s.buffer=this.noise;const i=r.createBiquadFilter(),u=r.createBiquadFilter(),l=r.createGain(),h=(a?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);let f=.06;switch(t){case"glaze":i.type="bandpass",i.frequency.value=3200,i.Q.value=1.5,f=.09;break;case"pebble":i.type="bandpass",i.frequency.value=2200,i.Q.value=.6,f=.12;break;case"rubber":i.type="lowpass",i.frequency.value=320,i.Q.value=.7,f=.08;break;case"deck":i.type="bandpass",i.frequency.value=1500,i.Q.value=1,f=.05;break;default:i.type="bandpass",i.frequency.value=2400,i.Q.value=1.1,f=.06}if(u.type="peaking",u.frequency.value=350,u.gain.value=8,l.gain.setValueAtTime(0,n),l.gain.linearRampToValueAtTime(.32*h,n+.004),l.gain.exponentialRampToValueAtTime(.001,n+f),s.playbackRate.value=.94+Math.random()*.12,s.connect(i).connect(u).connect(l),l.connect(this.dry),l.connect(this.wetIn),s.start(n,Math.random()*2,f+.02),t==="pebble")for(let c=1;c<3;c++){const m=r.createBufferSource();m.buffer=this.noise;const g=r.createGain();g.gain.setValueAtTime(0,n+c*.025),g.gain.linearRampToValueAtTime(.12*h,n+c*.025+.003),g.gain.exponentialRampToValueAtTime(.001,n+c*.025+.04),m.connect(i),m.connect(g).connect(this.dry),m.start(n+c*.025,Math.random()*2,.05)}}update(t,e,a,r,n,s){if(!this.ctx)return;const i=this.ctx,u=i.listener,l=i.currentTime;u.positionX&&(u.positionX.setTargetAtTime(t,l,.05),u.positionY.setTargetAtTime(e,l,.05),u.positionZ.setTargetAtTime(a,l,.05),u.forwardX.setTargetAtTime(Math.sin(r),l,.05),u.forwardY.value=0,u.forwardZ.setTargetAtTime(-Math.cos(r),l,.05),u.upX.value=0,u.upY.value=1,u.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*n,l,.3),this.courtSend.gain.setTargetAtTime(.25*(1-n),l,.3),this.cicadas.forEach((f,c)=>{const m=Math.max(0,Math.sin(s*(.09+c*.013)+c*2.1));f.g.gain.setTargetAtTime(.05*m*m*(1-.6*n),l,.5)});const h=Math.hypot(t-this.pool[0],a-this.pool[1]);this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-h/14),l,.4),l>this.nextSwift&&(n<.5&&this.swifts(t,a),this.nextSwift=l+10+Math.random()*20)}}xs();const ze=o=>document.getElementById(o);function qt(o,t){ze("loader-bar").style.width=Math.round(o*100)+"%",ze("loader-text").textContent=t}function h0(o){const t=ze("fatal");t.hidden=!1,t.innerHTML="<div><h2>The pilot cannot start</h2><p>"+o+"</p></div>",ze("loader").hidden=!0}const wa=()=>new Promise(o=>requestAnimationFrame(()=>o())),Ot=v0[0];function xa(o,t){if(Ie(Le[1],o,t)||Ie(Le[2],o,t))return"Calle Elena · covered walkway";if(Ie(Le[3],o,t))return"Calle Miguel · covered passage";if(o>re.x0&&o<re.x1&&t>re.z0&&t<re.z1)return"North pool";let e="",a=9;for(const r of Ye){const n=mt(r,o,t).d;n<a&&(a=n,e=r.name)}return e}async function ba(){const o=Oo();{const x=new URLSearchParams(location.search);x.get("el")&&(kt.el=Number(x.get("el"))),x.get("az")&&(kt.az=Number(x.get("az")))}Tt&&document.body.classList.add("touch"),o.hud||document.body.classList.add("nohud");const t=ze("view"),e=new T0(o.time?{time:o.time}:{});o.quality?e.value.quality=o.quality:Tt&&!localStorage.getItem("villacana-pilot-settings-v2")&&(e.value.quality=T0.defaultQuality(!0)),(o.cam||!o.hud)&&(e.value.flashlight=!1);let a;try{a=new hs(t,()=>e.value)}catch(x){h0("WebGL 2 is required. "+x.message);return}if(!a.caps.webgl2||!a.caps.halfFloat){h0("This browser lacks WebGL 2 with half-float render targets.");return}a.debug=o.debug;const r=a.renderer,n=new d0,s=new Io(62,16/9,.05,400);n.add(s),qt(.05,"Lighting the sky");const i=new ws(r);n.add(i.dome);const u=new Uo(16777215,1);u.castShadow=!0,n.add(u,u.target),a.sun=u;const l=new Vo(16773596,0,22,.42,.55,1.6);l.position.set(.12,-.18,0),l.target.position.set(0,-.3,-4),s.add(l,l.target);let h=Ot.shafts??1;a.viewEV=Ot.ev??0;let f=k0(e.value.time);const c=()=>{f=k0(e.value.time),u.color.copy(f.colour),u.intensity=ne.uSunIntensity.value,a.sunColor.copy(f.colour).multiplyScalar(ne.uSunIntensity.value/7),a.shaftGain=(e.value.time==="golden"?3.45:1)*h,a.flare=e.value.time==="midday"?.5:1,bs(u,f.dir,vt[e.value.quality].shadowSize),r.shadowMap.needsUpdate=!0,i.refreshEnvironment(n);const x=Math.max(.1,Math.sin(f.sun.elevation*Math.PI/180)),L=ne.uSunIntensity.value*Math.pow(x,.6)*.42*(1+.9*ne.uSkyWarm.value);ne.uGroundBounce.value.setRGB(f.colour.r*.4*L,f.colour.g*.26*L,f.colour.b*.17*L)},m=vt[e.value.quality];a.setQuality(m);const g=()=>Math.min(window.devicePixelRatio||1,2),R=()=>o.w&&o.h?[o.w,o.h]:[window.innerWidth,window.innerHeight],q=()=>{const[x,L]=R();a.fit(x,L,o.w?1:g()),s.aspect=x/L,s.fov=x<L?78:62,s.updateProjectionMatrix()};q(),c(),qt(.15,"Building Calle Elena"),await wa();const S=await va(n,(x,L)=>qt(.15+.7*x,L),m);a.setAirBoxes(S.airs),r.shadowMap.needsUpdate=!0;const j=new ma({walkable:S.walkable,groundY:S.groundY}),K=new ga(S.emitters,S.poolCentre),J=Bo(o.cam),T=(x,L=!0)=>{j.teleport(x.x,x.z,x.yaw,x.pitch,x.y);const le=x.time??"golden";L&&(a.viewEV=x.ev??0);const xe=x.sunEl??NaN,Me=x.sunAz??NaN,Fe=L?x.warm??0:ne.uSkyWarm.value,bt=!(Object.is(lt.el,xe)&&Object.is(lt.az,Me))||Fe!==ne.uSkyWarm.value;if(ne.uSkyWarm.value=Fe,L&&(h=x.shafts??1,a.shaftGain=(e.value.time==="golden"?3.45:1)*h,lt.el=xe,lt.az=Me),L&&(!o.time&&e.value.time!==le||bt)){o.time||(e.value.time=le),c();const ut=document.getElementById("s-time");ut&&(ut.value=le)}if(a.glareWorld=null,a.glareAmt=0,L&&x.glare){j.apply(s,0,0),s.updateMatrixWorld();const yt=new pe(x.glare[0]*2-1,x.glare[1]*2-1,.5).unproject(s).sub(s.position).normalize();a.glareWorld=s.position.clone().addScaledVector(yt,11),a.glareAmt=x.glare[2]}const it=ze("compare");it.src="photos-ref/"+x.photo+".jpg"};T(J??Ot,!!J),j.apply(s,0,0),qt(.92,"Compiling shaders"),await r.compileAsync(n,s),qt(1,"Ready"),ze("loader").hidden=!0;let ve=o.autostart||!o.hud?"play":"title",b=!!J&&(!o.hud||o.autostart)&&!o.hud;const H=new Set,k={move:new We,run:!1,crouch:!1,lookDX:0,lookDY:0};let U=!1,O=!1;const G={id:-1,x:0,y:0,cx:0,cy:0},N={id:-1,x:0,y:0};let Q=!1,ee=0,ae=0;const me=.0022,ke=ze("hud"),ye=ze("panel"),oe=ze("title"),v=x=>{const L=ze("toast");L.textContent=x,L.classList.add("show"),clearTimeout(v.h),v.h=window.setTimeout(()=>L.classList.remove("show"),1800)},z=x=>{ve=x,oe.hidden=x!=="title",ke.hidden=x==="title"||!o.hud,ye.hidden=x!=="pause",x!=="play"&&document.pointerLockElement&&document.exitPointerLock()};z(ve);const _=()=>{if(!(Tt||!o.hud))try{const x=t.requestPointerLock();x&&typeof x.catch=="function"&&x.catch(()=>{})}catch{}};ze("explore").addEventListener("click",()=>{K.start(),K.setEnabled(e.value.sound),b=!1,z("play"),_()});const F=()=>z("pause");ze("title-gear").addEventListener("click",F),ze("btn-pause").addEventListener("click",F),ze("panel-close").addEventListener("click",()=>z(oe.hidden||ve!=="title"?"play":"title")),ze("btn-resume").addEventListener("click",()=>{K.start(),z("play"),_()}),ze("btn-restart").addEventListener("click",()=>{T(Ot),z("play"),_(),v("Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&ve==="play"&&!Tt&&z("pause")}),t.addEventListener("click",()=>{ve==="play"&&!document.pointerLockElement&&_()}),window.addEventListener("keydown",x=>{var L,le;H.add(x.code),x.code==="Escape"&&(ve==="pause"?(z("play"),_()):ve==="play"&&z("pause")),ve==="play"&&(x.code==="KeyF"&&!x.shiftKey&&(e.set("flashlight",!e.value.flashlight),v(e.value.flashlight?"Torch on":"Torch off")),x.code==="KeyF"&&x.shiftKey&&((le=(L=document.documentElement).requestFullscreen)==null||le.call(L)),x.code==="KeyG"&&(e.set("bounce",!e.value.bounce),v(e.value.bounce?"Bounced light on":"Bounced light off")),x.code==="KeyC"&&(U=!U),x.code==="KeyP"&&C())}),window.addEventListener("keyup",x=>H.delete(x.code)),window.addEventListener("blur",()=>H.clear()),document.addEventListener("mousemove",x=>{ve==="play"&&(document.pointerLockElement===t?(k.lookDX+=x.movementX*me,k.lookDY+=x.movementY*me):Q&&(k.lookDX+=(x.clientX-ee)*me*1.4,k.lookDY+=(x.clientY-ae)*me*1.4,ee=x.clientX,ae=x.clientY))}),t.addEventListener("mousedown",x=>{Q=!0,ee=x.clientX,ae=x.clientY}),window.addEventListener("mouseup",()=>Q=!1);const B=ze("stick"),V=B.querySelector("i");B.addEventListener("touchstart",x=>{const L=x.changedTouches[0],le=B.getBoundingClientRect();G.id=L.identifier,G.cx=le.left+le.width/2,G.cy=le.top+le.height/2,G.x=(L.clientX-G.cx)/(le.width/2),G.y=(L.clientY-G.cy)/(le.height/2),x.preventDefault()},{passive:!1});const p=x=>{for(const L of Array.from(x.changedTouches))if(L.identifier===G.id){const le=B.getBoundingClientRect();let xe=(L.clientX-G.cx)/(le.width/2),Me=(L.clientY-G.cy)/(le.height/2);const Fe=Math.hypot(xe,Me);Fe>1&&(xe/=Fe,Me/=Fe),G.x=xe,G.y=Me,V.style.transform="translate("+xe*34+"px,"+Me*34+"px)"}else L.identifier===N.id&&(k.lookDX+=(L.clientX-N.x)*.0048,k.lookDY+=(L.clientY-N.y)*.0048,N.x=L.clientX,N.y=L.clientY);x.preventDefault()},d=x=>{for(const L of Array.from(x.changedTouches))L.identifier===G.id&&(G.id=-1,G.x=G.y=0,V.style.transform=""),L.identifier===N.id&&(N.id=-1)};t.addEventListener("touchstart",x=>{if(ve!=="play")return;const L=x.changedTouches[0];N.id<0&&(N.id=L.identifier,N.x=L.clientX,N.y=L.clientY),x.preventDefault()},{passive:!1}),window.addEventListener("touchmove",p,{passive:!1}),window.addEventListener("touchend",d),window.addEventListener("touchcancel",d),ze("btn-crouch").addEventListener("click",()=>U=!U),ze("btn-run").addEventListener("click",()=>{O=!O,ze("btn-run").classList.toggle("on",O)}),ze("btn-torch").addEventListener("click",()=>e.set("flashlight",!e.value.flashlight));const M=[["exposure",x=>(x>=0?"+":"")+x.toFixed(1)+" EV"],["bodycam",x=>Math.round(x*100)+"%"],["motion",x=>Math.round(x*100)+"%"],["sharpness",x=>Math.round(x*100)+"%"]];for(const[x,L]of M){const le=ze("s-"+x),xe=ze("o-"+x);le.value=String(e.value[x]),xe.textContent=L(Number(le.value)),le.addEventListener("input",()=>{e.set(x,Number(le.value)),xe.textContent=L(Number(le.value))})}const y=ze("s-quality"),A=()=>y.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x.dataset.q===e.value.quality));A(),y.querySelectorAll("button").forEach(x=>x.addEventListener("click",()=>{const L=x.dataset.q;e.set("quality",L),a.setQuality(vt[L]),q(),c(),A(),v(vt[L].label)}));const Y=ze("s-time");Y.value=e.value.time,Y.addEventListener("change",()=>{e.set("time",Y.value),c()});const P=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[x,L]of P){const le=ze(x);le.checked=!!e.value[L],le.addEventListener("change",()=>e.set(L,le.checked))}e.on((x,L)=>{for(const[le,xe]of P)xe===L&&(ze(le).checked=!!x[xe]);L==="sound"&&K.setEnabled(x.sound)});const I=ze("photo-views");for(const x of v0){const L=document.createElement("button");L.innerHTML="<b>"+x.id+"</b>"+x.label,L.title=x.note+" ("+x.photo+")",L.addEventListener("click",()=>{T(x),z("play"),_()}),I.appendChild(L)}const W=ze("t-compare");W.addEventListener("change",()=>ze("compare").hidden=!W.checked);const C=()=>{a.render(n,s,{time:performance.now()/1e3,dt:1/60});const x=t.toDataURL("image/jpeg",.92),L=document.createElement("a"),le=new Date,xe=Me=>String(Me).padStart(2,"0");L.download="villacana-"+le.getFullYear()+"-"+xe(le.getMonth()+1)+"-"+xe(le.getDate())+"T"+xe(le.getHours())+"-"+xe(le.getMinutes())+"-"+xe(le.getSeconds())+".jpg",L.href=x,L.click(),v("Still saved")};ze("btn-save").addEventListener("click",C),window.addEventListener("resize",q);let E=performance.now(),Z=0,X=0,ce=0,te=0,ue="",$=0;const se={camera:s,pipeline:a,scene:n,store:e,world:S,player:j,frames:0,fps:0,openPanel:F,goHero:T};window.__pilot=se;const ge=x=>{const L=Math.min(.1,(x-E)/1e3);E=x;const le=x/1e3;ne.uTime.value=le;const xe=e.value;if(ne.uBounce.value+=((xe.bounce?1:0)-ne.uBounce.value)*Math.min(1,L*6),l.intensity=xe.flashlight?14:0,ve==="play"&&!b){const Me=Fe=>H.has(Fe)?1:0;k.move.set(Me("KeyD")-Me("KeyA")+G.x,Me("KeyW")+Me("ArrowUp")-Me("KeyS")-Me("ArrowDown")-G.y),k.lookDX+=(Me("ArrowRight")-Me("ArrowLeft"))*L*1.8,k.run=H.has("ShiftLeft")||H.has("ShiftRight")||O||Math.hypot(G.x,G.y)>.95,k.crouch=U,j.update(L,k,xe.motion)}else ve==="title"&&(k.lookDX=Math.sin(le*.15)*6e-4,k.lookDY=0,k.move.set(0,0),j.update(L,k,xe.motion));if(k.lookDX=0,k.lookDY=0,j.apply(s,b?0:xe.motion,le),i.follow(s),K.update(s.position.x,s.position.y,s.position.z,j.yaw,S.coverAt(j.x,j.z),le),ve==="play"&&o.hud){const Me=xa(j.x,j.z);Me!==ue&&(ue=Me,$=le,ze("place").textContent=Me),ze("place").style.opacity=le-$<3.5?"1":"0"}S.motes.group.visible=xe.shafts,S.motes.bind(u,a.height/(2*Math.tan(s.fov*Math.PI/360))),a.render(n,s,{time:le,dt:L}),Z++,te++,ce+=L,ce>1&&(X=te/ce,te=0,ce=0),se.frames=Z,se.fps=Math.round(X),requestAnimationFrame(ge)};j.onStep=x=>K.step(S.surfaceAt(j.x,j.z),x,k.crouch),requestAnimationFrame(ge)}ba().catch(o=>h0(String(o&&o.message?o.message:o)));
