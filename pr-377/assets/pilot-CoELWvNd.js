var to=Object.defineProperty;var oo=(o,t,e)=>t in o?to(o,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[t]=e;var D=(o,t,e)=>oo(o,typeof t!="symbol"?t+"":t,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{V as Ye,C as te,a as ve,D as so,R as i0,H as Yt,B as Ke,F as Ce,O as ao,S as c0,M as ge,b as l0,W as W0,L as Ht,c as _e,d as tt,U as $t,e as no,f as ro,N as io,g as co,P as lo,h as uo,i as ho,I as Jt,j as fo,k as po,l as vo,m as mo,n as m0,o as go,p as wo,q as zt,r as xo,s as j0,t as B0,G as vt,u as u0,v as St,w as bo,x as Je,Q as O0,E as yo,y as So,z as zo,A as H0,T as e0,J as Mo,K as ko,X as Po,Y as Y0,Z as Co,_ as To,$ as g0,a0 as Do,a1 as Ao,a2 as Ro,a3 as qo,a4 as Go,a5 as Fo,a6 as Eo}from"./three.module-Bra5MgJu.js";import{g as ht,w as Ue,i as w0}from"./elena_walkway-WbBYrLO8.js";const Be={x0:-186,x1:-130,z0:14,z1:88},Lt={x0:-250,x1:-100,z0:-20,z1:140},Lo=36.4552,No=-5.05,h0=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.51,z:69.21,yaw:162,pitch:3,fov:62,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:1,ev:-.3,note:"North pool from the west deck: clover pool, glass fence, sunlit houses beyond"}];function _o(o){if(!o)return null;const t=o.toUpperCase();return h0.find(e=>e.id===t)??null}const pt={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},Nt={grain:.019,halo:.032,fringe:0,distort:.103},x0={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function Io(){const o=new URLSearchParams(location.search),t=o.get("q"),e=o.get("t"),a=r=>{const n=o.get(r);return n?Number(n):null};return{cam:o.get("cam"),hud:o.get("hud")!=="0",quality:t&&t in pt?t:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:o.get("autostart")==="1"||o.has("cam"),w:a("w"),h:a("h"),debug:o.get("debug")}}const Pt=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function _t(){const o=new so(new Uint16Array(4),1,1,1);return o.format=i0,o.type=Yt,o.needsUpdate=!0,o}const ee={uTime:{value:0},uSunDir:{value:new ve(0,1,0)},uSunColor:{value:new te(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new te(.8,.6,.4)},uSkyZenith:{value:new te(.1,.2,.4)},uSkyMid:{value:new te(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new te(1,.5,.2)},uSkyGround:{value:new te(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:_t()},uProbeB:{value:_t()},uProbeC:{value:_t()},uProbeD:{value:_t()},uProbeOrigin:{value:new ve(0,0,0)},uProbeSize:{value:new ve(1,1,1)},uProbeOn:{value:0},uPcss:{value:new Ye(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new Ye(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new Ye(0,0,-100,1))},uGroundBounce:{value:new te(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new Ye(0,0,0,0))},uSkyWarm:{value:0}},f0=new Ke;f0.setAttribute("position",new Ce([-1,-1,0,3,-1,0,-1,3,0],3));f0.setAttribute("uv",new Ce([0,0,2,0,0,2],2));const Uo="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Ft=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,Vo=new ao(-1,1,1,-1,0,1),X0=new c0,p0=new ge(f0,void 0);p0.frustumCulled=!1;X0.add(p0);function Xe(o,t,e={}){return new l0({vertexShader:Uo,fragmentShader:o,uniforms:t,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Ze(o,t,e){p0.material=t,o.setRenderTarget(e),o.render(X0,Vo)}function ot(o,t,e={}){return new W0(Math.max(1,Math.floor(o)),Math.max(1,Math.floor(t)),{type:Yt,format:i0,minFilter:Ht,magFilter:Ht,depthBuffer:!1,generateMipmaps:!1,...e})}const Wo=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${Ft}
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
}`,jo=`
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
}`;class Bo{constructor(t,e){D(this,"rt");D(this,"tmp");D(this,"gtao");D(this,"blur");D(this,"frame",0);this.rt=ot(t,e,{type:$t}),this.tmp=ot(t,e,{type:$t}),this.gtao=Xe(Wo,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new tt},uProj:{value:new tt},uRes:{value:new _e(t,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Xe(jo,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new _e(1/t,1/e)},uProjInv:{value:new tt}})}resize(t,e){this.rt.setSize(t,e),this.tmp.setSize(t,e),this.gtao.uniforms.uRes.value.set(t,e),this.blur.uniforms.uTexel.value.set(1/t,1/e)}render(t,e,a,r){const n=this.gtao.uniforms;n.tDepth.value=a,n.tG.value=r,n.uProjInv.value.copy(e.projectionMatrixInverse),n.uProj.value.copy(e.projectionMatrix),n.uFrame.value=this.frame++%16,Ze(t,this.gtao,this.tmp);const s=this.blur.uniforms;s.tAO.value=this.tmp.texture,s.tDepth.value=a,s.uProjInv.value.copy(e.projectionMatrixInverse),Ze(t,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const Oo=`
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
}`,Ho=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class Yo{constructor(t,e){D(this,"down",[]);D(this,"up",[]);D(this,"downMat");D(this,"upMat");D(this,"levels",5);this.downMat=Xe(Oo,{tSrc:{value:null},uTexel:{value:new _e},uClamp:{value:40}}),this.upMat=Xe(Ho,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new _e},uMix:{value:.9}}),this.build(t,e)}build(t,e){for(const a of[...this.down,...this.up])a.dispose();this.down=[],this.up=[];for(let a=0;a<this.levels;a++){const r=Math.pow(2,a+1);this.down.push(ot(t/r,e/r)),this.up.push(ot(t/r,e/r))}}resize(t,e){this.build(t,e)}get output(){return this.up[0].texture}render(t,e,a,r){let n=e,s=a,i=r;for(let f=0;f<this.levels;f++)this.downMat.uniforms.tSrc.value=n,this.downMat.uniforms.uTexel.value.set(1/s,1/i),Ze(t,this.downMat,this.down[f]),n=this.down[f].texture,s=this.down[f].width,i=this.down[f].height;let u=this.down[this.levels-1].texture,l=this.down[this.levels-1].width,h=this.down[this.levels-1].height;for(let f=this.levels-1;f>=0;f--)this.upMat.uniforms.tLow.value=u,this.upMat.uniforms.tHigh.value=this.down[f].texture,this.upMat.uniforms.uTexel.value.set(1/l,1/h),this.upMat.uniforms.uMix.value=f===this.levels-1?0:.85,Ze(t,this.upMat,this.up[f]),u=this.up[f].texture,l=this.up[f].width,h=this.up[f].height}dispose(){for(const t of[...this.down,...this.up])t.dispose()}}const Xo=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${Ft}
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
}`,Zo=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${Ft}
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
}`,Ko=`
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
}`;class Qo{constructor(t,e){D(this,"merged");D(this,"ldr");D(this,"fxaa");D(this,"merge");D(this,"comp");this.merged=ot(t,e,{generateMipmaps:!0,minFilter:no}),this.ldr=ot(t,e,{type:$t}),this.fxaa=Xe(Ko,{tSrc:{value:null},uRes:{value:new _e(t,e)}}),this.merge=Xe(Xo,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new _e(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new Ye(0,0,0,0)},uGRes:{value:new _e(t,e)}}),this.comp=Xe(Zo,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new _e(t,e)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:Nt.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:Nt.halo},uFringe:{value:Nt.fringe},uDistort:{value:Nt.distort},uAutoExp:{value:1},uSunUV:{value:new ve},uSunCol:{value:new te},uFlare:{value:1},uGlare:{value:new ve},uWarm:ee.uSkyWarm})}resize(t,e){this.merged.setSize(t,e),this.ldr.setSize(t,e),this.comp.uniforms.uRes.value.set(t,e),this.fxaa.uniforms.uRes.value.set(t,e),this.merge.uniforms.uGRes.value.set(t,e)}setHaze(t,e,a,r){this.merge.uniforms.uHazeCol.value.set(t,e,a,r)}mergeInputs(t,e,a,r,n,s,i,u,l){const h=this.merge.uniforms;h.tDepth.value=i??null,u&&(h.uNear.value=u.near,h.uFar.value=u.far),l&&h.uShaftRes.value.copy(l),h.tColor.value=e,h.tG.value=a,h.tAO.value=r,h.tShaft.value=n,h.tSSR.value=s,h.uAO.value=r?1:0,h.uShaft.value=n?1:0,h.uSSR.value=s?1:0,Ze(t,this.merge,this.merged)}finish(t,e,a,r,n){const s=this.comp.uniforms;s.uSunUV.value.copy(n.sunUV),s.uSunCol.value.copy(n.sunCol),s.uFlare.value=n.flare,n.glare?s.uGlare.value.copy(n.glare):s.uGlare.value.set(0,0,0),s.tHdr.value=e,s.tBloom.value=a,s.tExp.value=r,s.tG.value=n.gbuf,s.uEV.value=n.ev,s.uBodycam.value=n.bodycam,s.uSharp.value=n.sharp,s.uGrain.value=n.grain,s.uTime.value=n.time,s.uTone.value=n.tone,s.uAutoExp.value=n.auto?1:0,Ze(t,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Ze(t,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const $o=`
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
}`;class Jo{constructor(){D(this,"a",ot(1,1));D(this,"b",ot(1,1));D(this,"mat");D(this,"first",1);this.mat=Xe($o,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new _e(1,1)}})}get texture(){return this.a.texture}render(t,e,a,r,n,s){const i=this.mat.uniforms;i.tColor.value=e,i.tG.value=s,i.tPrev.value=this.a.texture,i.uDt.value=Math.min(n,.1),i.uFirst.value=this.first,i.uSize.value.set(a,r),this.first=0,Ze(t,this.mat,this.b);const u=this.a;this.a=this.b,this.b=u}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const es=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[4]; uniform vec4 uAirB[4]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${Ft}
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
}`;class ts{constructor(t,e,a,r){D(this,"rt");D(this,"mat");D(this,"frame",0);D(this,"invVP",new tt);this.rt=ot(t,e);const n=[0,1,2,3].map(()=>new Ye),s=[0,1,2,3].map(()=>new Ye);r.slice(0,4).forEach((i,u)=>{n[u].set(i.cx,i.cz,i.halfLen,i.halfWidth),s[u].set(i.ax,i.az,i.density,i.height)}),this.mat=Xe(es,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new tt},uCam:{value:new ve},uSunDir:{value:new ve},uSunColor:{value:new te},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:n},uAirB:{value:s}},{STEPS:String(a)})}setSteps(t){this.mat.defines.STEPS=String(t),this.mat.needsUpdate=!0}resize(t,e){this.rt.setSize(t,e)}render(t,e,a,r,n,s){const i=r.shadow.map;if(!i)return!1;const u=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),u.tDepth.value=a,u.tShadow.value=i.texture,u.uShadowMat.value.copy(r.shadow.matrix),u.uCam.value.copy(e.position),u.uSunDir.value.copy(r.position).sub(r.target.position).normalize(),u.uSunColor.value.copy(n),u.uFrame.value=this.frame++%32,u.uTime.value=performance.now()/1e3,u.uNear.value=e.near,u.uFar.value=e.far,u.uGain.value=s,u.uBias.value=Math.abs(r.shadow.bias)*1.5+2e-4,Ze(t,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const os=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${Ft}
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
}`;class ss{constructor(t,e,a){D(this,"rt");D(this,"mat");D(this,"frame",0);this.rt=ot(t,e),this.mat=Xe(os,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new tt},uProjInv:{value:new tt},uFrame:{value:0}},{SSR_STEPS:String(a)})}resize(t,e){this.rt.setSize(t,e)}render(t,e,a,r,n){const s=this.mat.uniforms;s.tColor.value=a,s.tDepth.value=r,s.tG.value=n,s.uProj.value.copy(e.projectionMatrix),s.uProjInv.value.copy(e.projectionMatrixInverse),s.uFrame.value=this.frame++%16,Ze(t,this.mat,this.rt)}dispose(){this.rt.dispose()}}const as=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class ns{constructor(t,e){D(this,"renderer");D(this,"sceneRT");D(this,"width",2);D(this,"height",2);D(this,"preset",pt.balanced);D(this,"caps");D(this,"ao",null);D(this,"shafts",null);D(this,"ssr",null);D(this,"bloom");D(this,"exposure",new Jo);D(this,"comp");D(this,"debugMat",Xe(as,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));D(this,"airs",[]);D(this,"sun",null);D(this,"sunColor",new te(1,1,1));D(this,"shaftGain",1);D(this,"flare",1);D(this,"glareWorld",null);D(this,"glareAmt",0);D(this,"glareV",new ve);D(this,"hazeDensity",.03);D(this,"hazeScale",1.1);D(this,"preRender",[]);D(this,"debug",null);D(this,"fixedExposure",null);D(this,"viewEV",0);D(this,"sunUV",new ve);D(this,"sunTmp",new ve);D(this,"camera",null);D(this,"shaftResV",new _e(1,1));this.settings=e;const a=new ro({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=a,a.toneMapping=io,a.outputColorSpace=co,a.shadowMap.enabled=!0,a.shadowMap.type=lo,a.shadowMap.autoUpdate=!1,a.autoClear=!0,a.setClearColor(0,1);const r=a.getContext(),n=typeof WebGL2RenderingContext<"u"&&r instanceof WebGL2RenderingContext;this.caps={webgl2:n,halfFloat:!!r.getExtension("EXT_color_buffer_half_float")||!!r.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:n?r.getParameter(r.MAX_SAMPLES):0}}setMergeHaze(){const t=ee.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,t>0?this.hazeDensity*t:0)}setQuality(t){this.preset=t,this.build()}fit(t,e,a,r=1){let n=t*a,s=e*a;const i=this.preset.maxPixels,u=Math.min(1,Math.sqrt(i/(n*s)))*r;n=Math.max(2,Math.round(n*u)),s=Math.max(2,Math.round(s*u)),!(n===this.width&&s===this.height&&this.sceneRT)&&(this.width=n,this.height=s,this.renderer.setPixelRatio(1),this.renderer.setSize(n,s,!1),this.build())}build(){var l,h,f,c;const t=this.width,e=this.height,a=this.preset,r=Math.min(a.msaa,this.caps.maxSamples);this.caps.msaa=r,(l=this.sceneRT)==null||l.dispose();const n=new uo(t,e);n.type=ho,this.sceneRT=new W0(t,e,{type:Yt,format:i0,count:2,samples:r,minFilter:Ht,magFilter:Ht,depthBuffer:!0,depthTexture:n,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const s=m=>[Math.max(2,Math.round(t*m)),Math.max(2,Math.round(e*m))];if((h=this.ao)==null||h.dispose(),this.ao=null,a.gtao!=="off"){const[m,g]=s(a.gtao==="half"?.5:1);this.ao=new Bo(m,g)}(f=this.shafts)==null||f.dispose();const[i,u]=s(a.rayScale);if(this.shafts=new ts(i,u,a.steps,this.airs),(c=this.ssr)==null||c.dispose(),this.ssr=null,a.ssr!=="off"){const[m,g]=s(a.ssr==="half"?.5:1);this.ssr=new ss(m,g,a.ssr==="full"?40:28)}this.bloom?this.bloom.resize(t,e):this.bloom=new Yo(t,e),this.comp?this.comp.resize(t,e):this.comp=new Qo(t,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(t){this.airs=t,this.sceneRT&&this.build()}render(t,e,a){const r=this.renderer,n=this.settings();for(const c of this.preRender)c(r,t,e);this.camera=e,ee.uExpTex.value=this.exposure.texture,r.setRenderTarget(this.sceneRT),r.setClearColor(0,1),r.clear(!0,!0,!0),r.render(t,e);const s=this.sceneRT.depthTexture,i=this.sceneRT.textures[0],u=this.sceneRT.textures[1];let l=null;this.ao&&n.ao&&(this.ao.render(r,e,s,u),l=this.ao.rt.texture);let h=null;this.shafts&&n.shafts&&this.sun&&this.shafts.render(r,e,s,this.sun,this.sunColor,this.shaftGain)&&(h=this.shafts.rt.texture);let f=null;this.ssr&&n.reflections&&(this.ssr.render(r,e,i,s,u),f=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(r,i,u,l,h,f,s,e,this.shaftRes()),this.finishFrom(this.comp.merged.texture,a,n),r.setRenderTarget(null)}finishFrom(t,e,a){const r=this.renderer;if(this.bloom.render(r,t,this.width,this.height),this.exposure.render(r,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const n=this.debugMat.uniforms;let s=t;n.uMode.value=0,this.debug==="ao"&&this.ao?(s=this.ao.rt.texture,n.uMode.value=0):this.debug==="shafts"&&this.shafts?(s=this.shafts.rt.texture,n.uMode.value=2,n.uScale.value=1):this.debug==="g"?(s=this.sceneRT.textures[1],n.uMode.value=2,n.uScale.value=1):this.debug==="depth"?(s=this.sceneRT.depthTexture,n.uMode.value=1):this.debug==="ssr"&&this.ssr?(s=this.ssr.rt.texture,n.uMode.value=2):this.debug==="bloom"?(s=this.bloom.output,n.uMode.value=2,n.uScale.value=1):this.debug==="hdr"&&(s=this.sceneRT.textures[0],n.uMode.value=2,n.uScale.value=.3),n.tSrc.value=s,Ze(r,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const n=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),s=n.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new ve(0,0,-1).applyQuaternion(this.camera.quaternion).dot(n)>0&&Math.abs(s.x)<.98&&Math.abs(s.y)<.98&&this.sunUV.set(s.x*.5+.5,s.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const n=this.glareWorld.clone().project(this.camera),s=this.glareWorld.clone().sub(this.camera.position),i=new ve(0,0,-1).applyQuaternion(this.camera.quaternion);s.dot(i)>0&&Math.abs(n.x)<.95&&Math.abs(n.y)<.95&&this.glareV.set(n.x*.5+.5,n.y*.5+.5,this.glareAmt)}this.comp.finish(r,t,this.bloom.output,this.exposure.texture,{glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:a.exposure+this.viewEV,bodycam:a.bodycam,sharp:a.sharpness,grain:a.grain?.019:0,time:e.time,tone:a.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(t,e){const a=this.renderer,r=this.settings();for(const f of this.preRender)f(a,t,e);a.setRenderTarget(this.sceneRT),a.setClearColor(0,1),a.clear(!0,!0,!0),a.render(t,e);const n=this.sceneRT.depthTexture,s=this.sceneRT.textures[0],i=this.sceneRT.textures[1];let u=null;this.ao&&r.ao&&(this.ao.render(a,e,n,i),u=this.ao.rt.texture);let l=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(a,e,n,this.sun,this.sunColor,this.shaftGain)&&(l=this.shafts.rt.texture);let h=null;return this.ssr&&r.reflections&&(this.ssr.render(a,e,s,n,i),h=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(a,s,i,u,l,h,n,e,this.shaftRes()),this.comp.merged.texture}}const $e=Math.PI/180;function rs(o,t,e){const r=o.getTime()/864e5+24405875e-1-2451545,n=(280.46+.9856474*r)%360,s=(357.528+.9856003*r)%360*$e,i=(n+1.915*Math.sin(s)+.02*Math.sin(2*s))*$e,u=(23.439-4e-7*r)*$e,l=Math.asin(Math.sin(u)*Math.sin(i)),h=Math.atan2(Math.cos(u)*Math.sin(i),Math.cos(i)),c=((280.46061837+360.98564736629*r)%360+e)*$e-h,m=t*$e,g=Math.sin(m)*Math.sin(l)+Math.cos(m)*Math.cos(l)*Math.cos(c),R=Math.asin(g),q=Math.atan2(Math.sin(c),Math.cos(c)*Math.sin(m)-Math.tan(l)*Math.cos(m))+Math.PI;return{elevation:R/$e,azimuth:(q/$e%360+360)%360}}function is(o){const t=o.elevation*$e,e=o.azimuth*$e;return[Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t)]}function cs(o){const t=Math.max(o,1.5),e=1/(Math.sin(t*$e)+.15*Math.pow(t+3.885,-1.253)),r=[.115,.17,.27].map(s=>Math.exp(-s*e)),n=Math.max(...r);return[r[0]/n,r[1]/n,r[2]/n]}const ls={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},bt={el:NaN,az:NaN},ut={el:NaN,az:NaN};function b0(o){const t=ls[o],e=rs(new Date(t.when),Lo,No);t.el!==void 0&&t.az!==void 0&&(e.elevation=t.el,e.azimuth=t.az),o==="golden"&&Number.isFinite(ut.el)&&Number.isFinite(ut.az)&&(e.elevation=ut.el,e.azimuth=ut.az),Number.isFinite(bt.el)&&(e.elevation=bt.el),Number.isFinite(bt.az)&&(e.azimuth=bt.az);const a=is(e),r=new ve(a[0],a[1],a[2]).normalize(),n=cs(o==="golden"?Math.min(e.elevation,ee.uSkyWarm.value>0?5.5:8.5):e.elevation),s=new te(n[0],n[1],n[2]);return ee.uSunDir.value.copy(r),ee.uSunColor.value.copy(s),ee.uSunIntensity.value=t.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),ee.uSkyHorizon.value.setRGB(...t.horizon),ee.uSkyMid.value.setRGB(...t.mid),ee.uSkyZenith.value.setRGB(...t.zenith),ee.uSkyGlow.value.setRGB(...t.glow),ee.uSkyGround.value.setRGB(...t.ground),{preset:o,sun:e,dir:r,colour:s}}const us=`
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
}`,hs=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,y0=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${us}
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
}`;function S0(o,t){const e={};o?e.MRT="1":e.ENVCOOL="1",t&&(e.DISC="1",e.MOUNTAINS="1");const a=o?y0:y0.replace("layout(location = 1) out highp vec4 gNormal;","");return new l0({vertexShader:hs,fragmentShader:a,defines:e,uniforms:{uSunDir:ee.uSunDir,uSunColor:ee.uSunColor,uSkyHorizon:ee.uSkyHorizon,uSkyMid:ee.uSkyMid,uSkyGain:o?ee.uSkyGain:{value:1},uExpTex:ee.uExpTex,uSkyZenith:ee.uSkyZenith,uSkyGlow:ee.uSkyGlow,uSkyGround:ee.uSkyGround,uSkyWarm:ee.uSkyWarm,uDisc:{value:60}},side:mo,depthWrite:!1,depthTest:!1,toneMapped:!1})}class fs{constructor(t){D(this,"dome");D(this,"cubeRT");D(this,"cubeCam");D(this,"capScene",new c0);D(this,"pmrem");D(this,"envRT",null);this.renderer=t;const e=new Jt(1,3);this.dome=new ge(e,S0(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const a=new ge(e,S0(!1,!1));a.frustumCulled=!1,this.capScene.add(a),this.cubeRT=new fo(128,{type:Yt,generateMipmaps:!1}),this.cubeCam=new po(.1,10,this.cubeRT),this.pmrem=new vo(t)}refreshEnvironment(t){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,t.environment=e.texture}follow(t){this.dome.position.copy(t.position),this.dome.scale.setScalar(100)}}function ps(){const o=m0.shadowmap_pars_fragment;if(o.includes("PILOT_PCSS"))return;const t=`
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
float getShadowOrig(`;m0.shadowmap_pars_fragment=o.replace("float getShadow(",t)}function ds(o,t,e){const a=new ve((Be.x0+Be.x1)/2,2,(Be.z0+Be.z1)/2);o.target.position.copy(a),o.target.updateMatrixWorld();const r=a.clone().addScaledVector(t,200);o.position.copy(r),o.updateMatrixWorld();const n=o.shadow.camera;n.position.copy(r),n.lookAt(a),n.updateMatrixWorld(!0);const s=n.matrixWorldInverse.copy(n.matrixWorld).invert(),i=[Be.x0-3,Be.x1+3],u=[Be.z0-3,Be.z1+3];let l=1/0,h=-1/0,f=1/0,c=-1/0;const m=new ve;for(const ye of i)for(const x of u)for(const W of[-.5,8])m.set(ye,W,x).applyMatrix4(s),l=Math.min(l,m.x),h=Math.max(h,m.x),f=Math.min(f,m.y),c=Math.max(c,m.y);let g=1/0,R=-1/0;for(const ye of[Lt.x0,Lt.x1])for(const x of[Lt.z0,Lt.z1])for(const W of[-1,14])m.set(ye,W,x).applyMatrix4(s),g=Math.min(g,-m.z),R=Math.max(R,-m.z);n.left=l,n.right=h,n.bottom=f,n.top=c,n.near=Math.max(.5,g-5),n.far=R+5,n.updateProjectionMatrix();const q=h-l,b=c-f,I=e/Math.max(q,b),Y=Math.min(e,Math.max(256,Math.ceil(q*I/64)*64)),K=Math.min(e,Math.max(256,Math.ceil(b*I/64)*64));o.shadow.mapSize.set(Y,K),o.shadow.map&&(o.shadow.map.dispose(),o.shadow.map=null);const C=n.far-n.near,he=Math.max(q,b)/e;return o.shadow.bias=-.05/C,o.shadow.normalBias=he*2.6,o.shadow.radius=1,ee.uPcss.value.set(C,he,2*Math.tan(.265*Math.PI/180),14),{range:C,texelM:he}}const z0="villacana-pilot-settings-v2";class M0{constructor(t={}){D(this,"value");D(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(z0)??"{}")}catch{}this.value={...x0,...e,...t},this.value.quality in pt||(this.value.quality=x0.quality)}set(t,e){if(this.value[t]!==e){this.value[t]=e;try{localStorage.setItem(z0,JSON.stringify(this.value))}catch{}for(const a of this.listeners)a(this.value,t)}}on(t){this.listeners.push(t)}static defaultQuality(t){return t?"performance":"balanced"}}const vs=`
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
`,ms=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,gs=`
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
  float inside = smoothstep(-0.36,-0.18,edge) * smoothstep(-0.1,0.0,ceiling) * smoothstep(-0.2,0.5,ends);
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
`;function Ae(o){const t={color:16777215,roughness:1,metalness:0,...o.params??{}},e=o.physical?new go({...t,clearcoat:1}):new wo(t);return e.shadowSide=zt,e.onBeforeCompile=a=>{if(a.uniforms.uTime=ee.uTime,a.uniforms.uWind=ee.uWind,a.uniforms.uSunDir=ee.uSunDir,a.uniforms.uSunColor=ee.uSunColor,a.uniforms.uBounce=ee.uBounce,a.uniforms.uProbeOn=ee.uProbeOn,a.uniforms.uProbeA=ee.uProbeA,a.uniforms.uProbeB=ee.uProbeB,a.uniforms.uProbeC=ee.uProbeC,a.uniforms.uProbeD=ee.uProbeD,a.uniforms.uProbeOrigin=ee.uProbeOrigin,a.uniforms.uProbeSize=ee.uProbeSize,a.uniforms.uPcss=ee.uPcss,a.uniforms.uFlash=ee.uFlash,a.uniforms.uCoverA=ee.uCoverA,a.uniforms.uCoverB=ee.uCoverB,a.uniforms.uGroundBounce=ee.uGroundBounce,a.uniforms.uSkyWarm=ee.uSkyWarm,o.uniforms)for(const n of Object.keys(o.uniforms))a.uniforms[n]=o.uniforms[n];a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${ms}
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
${vs}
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
      #endif`),r=r.replace("#include <lights_fragment_maps>",gs),r=r.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${o.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${o.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),r=r.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${o.translucency||o.key==="foliagecore"?" + 2.0":""}, ${o.transparent?"0.0":"g_sunVis"});`),a.fragmentShader=r},e.customProgramCacheKey=()=>o.key,e}function Xt(o){let t=0;for(let e=0;e<o.length;e++){const a=o[e],r=o[(e+1)%o.length];t+=a[0]*r[1]-r[0]*a[1]}return t/2}function ft(o,t,e){let a=!1;for(let r=0,n=e.length-1;r<e.length;n=r++){const s=e[r][0],i=e[r][1],u=e[n][0],l=e[n][1];i>t!=l>t&&o<(u-s)*(t-i)/(l-i)+s&&(a=!a)}return a}function d0(o,t){const e=Math.hypot(t[0],t[1]),a=t[0]/e,r=t[1]/e;return{ox:o[0],oz:o[1],ax:a,az:r,cx:-r,cz:a}}function Gt(o,t,e){const a=t-o.ox,r=e-o.oz;return[a*o.ax+r*o.az,a*o.cx+r*o.cz]}function le(o,t,e){return[o.ox+o.ax*t+o.cx*e,o.oz+o.az*t+o.cz*e]}const He=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[[-164.75,18.93],[-145.08,52.69]],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},{id:"elena-south",name:"Calle Elena (south)",pts:[[-153.67,57.81],[-149,65.4]],hw:.75,front:1.9,walk:[0,2.3],kind:1},{id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.35,75.7],[-163.6,83.7],[-162.4,86.6]],hw:.85,front:2.3,walk:[0,9.6],kind:2}],xe=d0(Ue.frame.origin,Ue.frame.along),Ve=Ue.frame.length,de=Ue.frame.halfWidth,fe=Ue.level.rise,Rt=fe+2.65,It=ht.points.map(([o,t])=>Gt(xe,o,t)),Pe={a0:Ve,a1:(It[0][0]+It[1][0])/2,hw:Math.abs(It[0][1]-It[1][1])/2},ws={a0:-1.6},Ge={a0:Pe.a1,a1:Pe.a1+5,hw:1.7,path:.95},De=d0([-170.75,68.45],[.3,.954]),Le=7.4,ze=1.45,lt=2.85,et=[-177.4,20.15],v0=[[0,0,3.55],[-2.45,0,2.6],[2.45,0,2.6],[0,-2.45,2.6],[0,2.45,2.6]],gt=-.16,oe={x0:-185,x1:-168.3,z0:10.6,z1:29.4},nt={x0:-183.7,x1:-171,z0:13.6,z1:26.7,gate:[18.9,21.3]};function k0(o){const t=Math.cos(o),e=Math.sin(o);let a=0;for(const[r,n,s]of v0){const i=r*t+n*e,u=r*r+n*n-s*s,l=i*i-u;l>=0&&(a=Math.max(a,i+Math.sqrt(l)))}return a}function xs(o,t,e=0){const a=o-et[0],r=t-et[1];for(const[n,s,i]of v0)if((a-n)**2+(r-s)**2<(i+e)**2)return!0;return!1}const Fe=[{id:"walk-apron",f:xe,a0:ws.a0,a1:.02,c0:-de,c1:de,kind:1,y:0},{id:"walkway",f:xe,a0:0,a1:Ve,c0:-de,c1:de,kind:2,y:fe},{id:"walk-court",f:xe,a0:Pe.a0,a1:Pe.a1,c0:-Pe.hw,c1:Pe.hw,kind:2,y:fe},{id:"miguel",f:De,a0:-.6,a1:Le,c0:-ze,c1:ze,kind:2,y:0},{id:"junction",f:d0([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:xe,a0:Ge.a0,a1:Ge.a1-.5,c0:-.95,c1:Ge.path,kind:1,y:fe}];function bs(o,t){if(o<0)return 0;const{rampAcross:e,rampLength:a,risers:r}=Ue.level;return t>e[0]?Math.min(1,o/a)*fe:fe*r.filter(n=>o>=n).length/r.length}function ys(o,t){const[e,a]=Gt(xe,o,t);return e>=0&&e<=Pe.a1+.2&&Math.abs(a)<=Pe.hw+.3?bs(e,a):e>Pe.a1&&e<=Ge.a1+.3&&Math.abs(a)<=Ge.hw+.3?fe:0}function dt(o,t,e){let a={d:1/0,s:0,side:0},r=0;for(let n=0;n+1<o.pts.length;n++){const s=o.pts[n],i=o.pts[n+1],u=i[0]-s[0],l=i[1]-s[1],h=Math.hypot(u,l);let f=((t-s[0])*u+(e-s[1])*l)/(h*h);f=Math.max(0,Math.min(1,f));const c=s[0]+u*f,m=s[1]+l*f,g=Math.hypot(t-c,e-m);g<a.d&&(a={d:g,s:r+f*h,side:Math.sign(u*(e-s[1])-l*(t-s[0]))}),r+=h}return a}function Ne(o,t,e,a=0){const[r,n]=Gt(o.f,t,e);return r>=o.a0-a&&r<=o.a1+a&&n>=o.c0-a&&n<=o.c1+a}function At(o,t,e,a,r){return[le(o,t,a),le(o,e,a),le(o,e,r),le(o,t,r)]}function Ss(o,t){const e=[];for(let a=0;a+1<o.pts.length;a++){const r=o.pts[a],n=o.pts[a+1],s=n[0]-r[0],i=n[1]-r[1],u=Math.hypot(s,i),l=s/u,h=i/u,f=-h*t,c=l*t,m=.02;if(e.push([[r[0]-l*m+f,r[1]-h*m+c],[n[0]+l*m+f,n[1]+h*m+c],[n[0]+l*m-f,n[1]+h*m-c],[r[0]-l*m-f,r[1]-h*m-c]]),a>0){const g=[];for(let R=0;R<16;R++){const q=R/16*Math.PI*2;g.push([r[0]+Math.cos(q)*t,r[1]+Math.sin(q)*t])}e.push(g)}}return e}const zs=new Ye(xe.ox,xe.oz,xe.ax,xe.az),Z0=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function P0(o=new te(1,1,1),t="stucco"){return Ae({key:t,uniforms:{uTint:{value:o},uWalkF:{value:zs},uStains:ee.uStains},surface:Z0+`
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
}`})}function Ms(){return Ae({key:"painted",surface:Z0+`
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
}`})}const K0=`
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
`;function ks(o){return Ae({key:"ground",physical:!0,uniforms:o,surface:K0+`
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
  float best = 9.0;
  for (int i = 0; i < 8; i++) {
    if (uLaneB[i].x <= 0.0) continue;
    vec2 a = uLaneA[i].xy, b = uLaneA[i].zw;
    vec2 ab = b - a; float L = length(ab); vec2 d = ab / L;
    float t = clamp(dot(p - a, d), 0.0, L);
    vec2 cp = a + d * t;
    float dist = length(p - cp);
    float m = dist - uLaneB[i].x;
    if (m < best) { best = m; hw = uLaneB[i].x; float side = sign(d.x * (p.y - a.y) - d.y * (p.x - a.x)); lp = vec2(dot(p - a, d) + uLaneB[i].z, side * dist); kind = uLaneB[i].w; edgeD = -m; }
  }
  if (best > 0.0) kind = 0.0;
  for (int i = 0; i < 8; i++) {
    if (uRectC[i].x <= 0.0) continue;
    vec2 q = p - uRectA[i].xy;
    float a = dot(q, uRectA[i].zw);
    float c = dot(q, vec2(-uRectA[i].w, uRectA[i].z));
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
    c = terracottaTile(lp, 0.33, 0.0, rough, h);
    float wl = 1.0 - smoothstep(0.1, hw * 0.8, abs(lp.y));
    c *= mix(0.86, 1.06, wl);
    rough -= 0.12 * wl;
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
}`})}function Ps(o="terracotta"){return Ae({key:o,surface:K0+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float r, h;
  vec2 q = abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, vec2(-wn.z, wn.x)), wp.y);
  vec2 axis = uCoverA[0].zw;
  vec2 rel = wp.xz - uCoverA[0].xy;
  vec2 local = vec2(dot(rel,axis) + uCoverB[0].x, dot(rel,vec2(-axis.y,axis.x)));
  bool tread = abs(wn.y) > 0.7 && local.x >= 0.0 && local.x <= 1.01 && abs(local.y) <= uCoverB[0].y;
  if (tread) q = local * vec2(0.96,1.0);
  g_fw = pfwidth(q);
  s.albedo = terracottaTile(q, 0.24, 3.0, r, h);
  if (tread) s.albedo *= vec3(0.78,0.58,0.54);
  s.rough = r; s.height = h;
  return s;
}`})}function Cs(){return Ae({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function Ts(){return Ae({key:"roof",surface:`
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
}`})}function Ut(o=new te(.28,.14,.07),t="timber"){return Ae({key:t,physical:!0,uniforms:{uTone:{value:o}},surface:`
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
}`})}function C0(o,t){return Ae({key:t,uniforms:{uIron:{value:o}},surface:`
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
}`})}function Ds(){return Ae({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function As(){const o=Ae({key:"fenceglass",transparent:!0,surface:`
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
}`});return o.transparent=!0,o.depthWrite=!1,o.side=zt,o}function Rs(){const o=Ae({key:"awning",surface:`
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
}`});return o.side=zt,o}function Zt(o="leaves",t=.55){const e=Ae({key:o,translucency:!0,uniforms:{uLeafRough:{value:t}},vertexBegin:`
      vPSway = 0.0;
      {
        vec3 ip = vec3(0.0);
        #ifdef USE_INSTANCING
          ip = instanceMatrix[3].xyz;
        #endif
        float ph = dot(ip, vec3(0.7, 0.3, 0.5));
        float gust = 0.6 + 0.4 * sin(uTime * 0.45 + ip.x * 0.05);
        transformed += vec3(sin(uTime * 1.9 + ph * 3.0), sin(uTime * 2.7 + ph * 5.0) * 0.6, cos(uTime * 1.6 + ph * 2.0)) * 0.03 * uWind * gust * (0.3 + abs(position.y) * 2.0);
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
}`});return e.side=zt,e}function T0(o=new te(.2,.15,.11),t="bark"){return Ae({key:t,uniforms:{uBark:{value:o}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function qs(){return Ae({key:"pot",surface:`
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
}`})}function t0(o=null,t=new te(.78,.78,.74),e="ceramic"){return Ae({key:e,physical:!0,params:o?{map:o}:{},uniforms:{uCer:{value:t}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function Gs(){return Ae({key:"coping",surface:`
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
}`})}function Fs(){return Ae({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function Es(){return Ae({key:"water",physical:!0,surface:`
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
}`})}function Ls(){return Ae({key:"pooltile",physical:!0,surface:`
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
}`})}function D0(o=6){return Ae({key:"lanternglass",uniforms:{uGlow:{value:o}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function Ns(){const o=Ae({key:"lanternpane",transparent:!0,surface:`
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
}`});return o.transparent=!0,o.depthWrite=!1,o.side=zt,o}function ct(o,t){return Ae({key:t,uniforms:{uCloth:{value:o}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function _s(){return Ae({key:"coir",surface:`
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
}`})}function Is(){return Ae({key:"soilmound",surface:`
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
}`})}const A0=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}];class Se{constructor(){D(this,"pos",[]);D(this,"nor",[]);D(this,"uv",[]);D(this,"idx",[]);D(this,"seeds",[]);D(this,"seed",0);D(this,"extra",{});D(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(t,e){this.extra[t]||(this.extra[t]=new Array(this.vertexCount*e).fill(0),this.extraSize[t]=e)}vertex(t,e,a,r,n){const s=this.vertexCount;this.pos.push(t[0],t[1],t[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(a,r),this.seeds.push(this.seed);for(const i of Object.keys(this.extra)){const u=this.extraSize[i],l=n&&n[i]?n[i]:new Array(u).fill(0);for(let h=0;h<u;h++)this.extra[i].push(l[h])}return s}tri(t,e,a){this.idx.push(t,e,a)}quad(t,e,a,r,n=0,s=0,i){const u=R0(t,e,r),l=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),h=Math.hypot(r[0]-t[0],r[1]-t[1],r[2]-t[2]),f=this.vertex(t,u,n,s,i),c=this.vertex(e,u,n+l,s,i),m=this.vertex(a,u,n+l,s+h,i),g=this.vertex(r,u,n,s+h,i);this.tri(f,c,m),this.tri(f,m,g)}quadUV(t,e,a,r,n,s,i,u){const l=R0(t,e,r),h=this.vertex(t,l,n[0],n[1]),f=this.vertex(e,l,s[0],s[1]),c=this.vertex(a,l,i[0],i[1]),m=this.vertex(r,l,u[0],u[1]);this.tri(h,f,c),this.tri(h,c,m)}box(t,e,a,r,n,s){this.quad([t,e,s],[r,e,s],[r,n,s],[t,n,s],t,e),this.quad([r,e,a],[t,e,a],[t,n,a],[r,n,a],-r,e),this.quad([r,e,s],[r,e,a],[r,n,a],[r,n,s],s,e),this.quad([t,e,a],[t,e,s],[t,n,s],[t,n,a],-a,e),this.quad([t,n,s],[r,n,s],[r,n,a],[t,n,a],t,-s),this.quad([t,e,a],[r,e,a],[r,e,s],[t,e,s],t,a)}obox(t,e,a,r,n,s,i,u){const l=-r,h=a,f=n/2,c=s/2,m=(Y,K)=>[t+a*Y+l*K,e+r*Y+h*K],g=m(-f,-c),R=m(f,-c),q=m(f,c),b=m(-f,c),I=(Y,K)=>this.quad([Y[0],i,Y[1]],[K[0],i,K[1]],[K[0],u,K[1]],[Y[0],u,Y[1]],0,i);I(R,g),I(q,R),I(b,q),I(g,b),this.quad([g[0],u,g[1]],[b[0],u,b[1]],[q[0],u,q[1]],[R[0],u,R[1]],0,0)}horizontal(t,e,a=!0,r,n=[]){const s=[...t];for(const c of n)s.push(...c);const i=t.map(c=>new _e(c[0],c[1])),u=n.map(c=>c.map(m=>new _e(m[0],m[1]))),l=xo.triangulateShape(i,u),h=a?[0,1,0]:[0,-1,0],f=this.vertexCount;for(const c of s){const m=r?r(c[0],c[1]):[c[0],c[1]];this.vertex([c[0],e,c[1]],h,m[0],m[1])}for(const c of l){const m=s[c[0]],g=s[c[1]],R=s[c[2]];(g[0]-m[0])*(R[1]-m[1])-(g[1]-m[1])*(R[0]-m[0])<0===a?this.tri(f+c[0],f+c[1],f+c[2]):this.tri(f+c[0],f+c[2],f+c[1])}}merge(t){const e=this.vertexCount;this.pos.push(...t.pos),this.nor.push(...t.nor),this.uv.push(...t.uv),this.seeds.push(...t.seeds);for(const a of t.idx)this.idx.push(a+e)}build(){const t=new Ke;t.setAttribute("position",new Ce(this.pos,3)),t.setAttribute("normal",new Ce(this.nor,3)),t.setAttribute("uv",new Ce(this.uv,2)),t.setAttribute("aSeed",new Ce(this.seeds,1));for(const e of Object.keys(this.extra))t.setAttribute(e,new Ce(this.extra[e],this.extraSize[e]));return t.setIndex(this.vertexCount>65535?new j0(this.idx,1):new B0(this.idx,1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}}function R0(o,t,e){const a=t[0]-o[0],r=t[1]-o[1],n=t[2]-o[2],s=e[0]-o[0],i=e[1]-o[1],u=e[2]-o[2];let l=r*u-n*i,h=n*s-a*u,f=a*i-r*s;const c=Math.hypot(l,h,f)||1;return l/=c,h/=c,f/=c,[l,h,f]}function We(o){let t=o>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function wt(o){let t=2166136261;for(let e=0;e<o.length;e++)t^=o.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function w(o,t,e){return t+(e-t)*o()}class je{constructor(t,e,a=!0){D(this,"mats",[]);D(this,"cols",[]);this.geo=t,this.mat=e,this.cast=a}add(t,e){this.mats.push(t.clone()),this.cols.push(e.clone())}build(t){if(!this.mats.length)return null;const e=new bo(this.geo,this.mat,this.mats.length);for(let a=0;a<this.mats.length;a++)e.setMatrixAt(a,this.mats[a]),e.setColorAt(a,this.cols[a]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=t,e.computeBoundingSphere(),e}}function Vt(o=.42){const t=[[0,0],[o*.45,.25],[o*.5,.5],[o*.32,.78],[0,1],[-o*.32,.78],[-o*.5,.5],[-o*.45,.25]],e=[],a=[],r=[];for(const[i,u]of t)e.push(i,u,-Math.abs(i)*.35),a.push(i/o+.5,u),r.push(0,0,1);const n=[];for(let i=1;i<t.length-1;i++)n.push(0,i,i+1);const s=new Ke;return s.setAttribute("position",new Ce(e,3)),s.setAttribute("normal",new Ce(r,3)),s.setAttribute("uv",new Ce(a,2)),s.setIndex(n),s.computeVertexNormals(),s}function Kt(o=.16,t=.5){const e=[[0,0],[o*.5,.12],[o*.48,.45],[o*.28,.78],[0,1],[-o*.28,.78],[-o*.48,.45],[-o*.5,.12]],a=[],r=[];for(const[i,u]of e)a.push(i,u,-Math.abs(i)*t-u*u*.12),r.push(i/o+.5,u);const n=[];for(let i=1;i<e.length-1;i++)n.push(0,i,i+1);const s=new Ke;return s.setAttribute("position",new Ce(a,3)),s.setAttribute("uv",new Ce(r,2)),s.setIndex(n),s.computeVertexNormals(),s}function Qt(o=3){const t=[],e=[],a=[];for(let n=0;n<o;n++){const s=n/o*Math.PI*2,i=t.length/3,u=[[0,0,0]];for(let l=0;l<=6;l++){const h=(l/6-.5)*1.6,f=1-Math.abs(h)*.3,c=s+h*.55;u.push([Math.cos(c)*f,Math.sin(c)*f,.25+Math.abs(h)*.1])}for(const l of u)t.push(l[0],l[2],l[1]),e.push(.5+l[0]*.5,.5+l[1]*.5);for(let l=1;l<u.length-1;l++)a.push(i,i+l,i+l+1)}const r=new Ke;return r.setAttribute("position",new Ce(t,3)),r.setAttribute("uv",new Ce(e,2)),r.setIndex(a),r.computeVertexNormals(),r}function Us(o=22,t=.75){const e=[],a=[],r=[],s=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),a.push(.45,0,.55,0,.55,.3,.45,.3),r.push(s,s+1,s+2,s,s+2,s+3);for(let u=0;u<o;u++){const l=(u/(o-1)-.5)*Math.PI*1.25,h=Math.sin(l),f=Math.cos(l),c=.028,m=e.length/3,g=q=>-q*q*.18*(.6+Math.abs(l)),R=4;for(let q=0;q<=R;q++){const b=q/R,I=b*t,Y=c*(1-b*.6),K=h*I,C=.55+f*I,he=g(b)+Math.abs(h)*.05*b;e.push(K-f*Y,C+h*Y,he,K+f*Y,C-h*Y,he-.01),a.push(0,b,1,b)}for(let q=0;q<R;q++){const b=m+q*2;r.push(b,b+1,b+3,b,b+3,b+2)}}const i=new Ke;return i.setAttribute("position",new Ce(e,3)),i.setAttribute("uv",new Ce(a,2)),i.setIndex(r),i.computeVertexNormals(),i}function Vs(o=2.6,t=34){const e=[],a=[],r=[],n=l=>new ve(0,o*(.42*Math.sin(l*Math.PI*.62)-.3*l*l),-l*o),s=l=>n(Math.min(1,l+.01)).sub(n(Math.max(0,l-.01))).normalize();{const h=e.length/3;for(let f=0;f<=14;f++){const c=f/14,m=n(c),g=.035*(1-c*.8);e.push(m.x-g,m.y+.01,m.z,m.x+g,m.y+.01,m.z),a.push(.45,c,.55,c)}for(let f=0;f<14;f++){const c=h+f*2;r.push(c,c+1,c+3,c,c+3,c+2)}}const i=new ve(0,1,0);for(let l=0;l<t;l++){const h=.1+l/t*.88,f=n(h),c=s(h);for(const m of[-1,1]){const g=(.7*Math.sin(Math.min(1,h*1.05+.08)*Math.PI)+.14)*(.9+.2*((l*7+(m>0?3:0))%5)/5),R=new ve(m*.78,.3-h*.35,0).addScaledVector(c,.5).normalize(),q=e.length/3,b=3;for(let I=0;I<=b;I++){const Y=I/b,K=f.clone().addScaledVector(R,g*Y).addScaledVector(i,-.22*g*Y*Y),C=.042*(1-Y*.75);e.push(K.x-c.x*C,K.y-c.y*C,K.z-c.z*C,K.x+c.x*C,K.y+c.y*C+.004,K.z+c.z*C),a.push(0,Y,1,Y)}for(let I=0;I<b;I++){const Y=q+I*2;r.push(Y,Y+1,Y+3,Y,Y+3,Y+2)}}}const u=new Ke;return u.setAttribute("position",new Ce(e,3)),u.setAttribute("uv",new Ce(a,2)),u.setIndex(r),u.computeVertexNormals(),u}const q0=new tt,G0=new O0,F0=new yo,E0=new ve,L0=new ve;function Re(o,t,e,a,r,n,s,i,u){F0.set(r,n,s,"YXZ"),G0.setFromEuler(F0),E0.set(t,e,a),L0.set(i,i,i),q0.compose(E0,G0,L0),o.add(q0,u)}function st(o,t=0){return t===1?new te(w(o,.04,.075),w(o,.12,.2),w(o,.03,.055)):t===2?new te(w(o,.09,.15),w(o,.18,.27),w(o,.045,.08)):new te(w(o,.05,.11),w(o,.15,.27),w(o,.03,.065))}function Wt(o){return new te(w(o,.55,.78),w(o,.015,.05),w(o,.2,.36))}function Ws(o,t,e,a,r=[]){const n=new vt;n.name="foliage";const s=We(20261212),i=new je(Vt(),o.leaves),u=new je(Vt(.55),o.leaves),l=new je(Vt(.7),o.leaves),h=new je(Qt(3),o.bracts),f=new je(Qt(5),o.bracts,!1),c=new je(Us(),o.fronds),m=new je(Vs(),o.fronds),g=new je(Kt(.16),o.fronds),R=new je(Kt(.05,.2),o.leaves,!1),q=[],b=[],I=new je(Qt(3),o.bracts,!1),Y=new je(Vt(.5),o.bark,!1),K=new je(Kt(.035,.15),o.leaves,!0),C=We(4242),he=new Se,ye=[],x=[],W=[],z=[],_=[],j=Math.max(.3,e),G=(d,p,T,F,L,X,E,N,B=ye)=>{const O=Math.hypot(F-d,L-p,X-T),Z=new Je(N,E,O,7,1,!0);Z.translate(0,O/2,0);const ne=new ve(F-d,L-p,X-T).normalize();Z.applyQuaternion(new O0().setFromUnitVectors(new ve(0,1,0),ne)),Z.translate(d,p,T),B.push(Z)},S=(d,p,T,F,L,X,E=i,N=.09,B,O=s)=>{const Z=Math.round(L*j);for(let ne=0;ne<Z;ne++){const re=O()*2-1,ue=O()*Math.PI*2,J=F*(.75+.25*Math.cbrt(O())),ie=Math.sqrt(1-re*re)*Math.cos(ue),be=Math.sqrt(1-re*re)*Math.sin(ue),ke=d+ie*J,qe=p+re*J*.85,Ee=T+be*J;if(!(qe<.02))if(B&&O()<B.frac)Re(B.sc,ke,qe,Ee,O()*6,O()*6,O()*6,B.size*w(O,.7,1.3),B.col());else{const y=Math.atan2(ie,be);Re(E,ke,qe,Ee,-Math.acos(Math.max(-1,Math.min(1,re)))+w(O,-.5,.5),y+w(O,-.6,.6),w(O,-.6,.6),N*w(O,.75,1.25),st(O,X))}}};for(const d of r){const p=new Jt(d.r*.8,2),T=p.attributes.position;for(let F=0;F<T.count;F++){const L=.88+.22*C();T.setXYZ(F,T.getX(F)*L,T.getY(F)*L*.92,T.getZ(F)*L)}p.computeVertexNormals(),p.translate(d.x,d.y,d.z),q.push(p),S(d.x,d.y,d.z,d.r*.86,Math.round(d.n*.8),1,i,.08,void 0,C),S(d.x,d.y,d.z,d.r,Math.round(d.n*1.6),1,i,.092,d.flower==="red"?{col:()=>new te(.72,w(s,.01,.05),.03),frac:.14,sc:f,size:.032}:void 0)}const U=We(2202),[se,pe]=le(xe,9.66,-.94);G(se,fe,pe,se,2.43,pe,.055,.034);for(let d=0;d<58;d++){const p=w(U,.18,1.95);Re(g,se,2.43,pe,-p,d*2.4,0,w(U,.48,.83),st(U,2))}for(let d=0;d<16;d++){const[p,T]=le(xe,w(U,10,12.8),w(U,-1,1));S(p,w(U,3.12,3.54),T,w(U,.36,.67),280,2,i,.12,void 0,U)}const ae=t.beds;for(let d=0;d<ae.length;d++){const p=ae[d];if(p.width<.3)continue;const T=ae[d-1];T&&T.lane===p.lane&&Math.hypot(T.x-p.x,T.z-p.z)<.9;const F=Math.floor(p.s/6.5)+(p.nx>0?100:0),L=We(F*7919+p.lane.length*31)(),X=p.width;{const E=Math.min(.42,X*.55),N=[new te(.85,.8,.72),new te(.75,.22,.42),new te(.45,.3,.75),new te(.9,.55,.08)][Math.floor(We(F*31+7)()*4)];X>.8&&d%3===1&&S(p.x,.45,p.z,Math.min(.5,X*.4),180,0,i,.08),S(p.x,.18,p.z,E,150,0,i,.07,{col:()=>N.clone().multiplyScalar(w(s,.8,1.1)),frac:.16,sc:f,size:.026})}{const E=p.lane==="garden"?fe:0,N=-p.nz,B=p.nx;if(d%2===0&&X>.35){const Z=new u0(1,12,6,0,Math.PI*2,0,Math.PI/2);Z.scale(Math.min(.6,X*.6),.2+.06*C(),.45),Z.rotateY(Math.atan2(p.nx,p.nz)),Z.translate(p.x,E+.08,p.z),b.push(Z);const ne=We(d*977+F)();if(ne<.5){const re=Math.min(.62,X*.5)*w(C,.85,1.15),ue=new Jt(re*.78,1),J=ue.attributes.position;for(let ie=0;ie<J.count;ie++){const be=.85+.3*C();J.setXYZ(ie,J.getX(ie)*be,J.getY(ie)*be*.85,J.getZ(ie)*be)}ue.computeVertexNormals(),ue.translate(p.x,E+.12+re*.7,p.z),q.push(ue),S(p.x,E+.14+re*.75,p.z,re,560,0,i,.095,C()<.35?{col:()=>new te(.9,.86,.8),frac:.06,sc:f,size:.02}:void 0,C)}else if(ne<.72){const re=ne>.56,ue=Math.round(120*j);for(let J=0;J<ue;J++){const ie=C()*Math.PI*2,be=Math.sqrt(C())*Math.min(.32,X*.4),ke=p.x+Math.cos(ie)*be,qe=p.z+Math.sin(ie)*be,Ee=w(C,.5,.9)*(1-be*.8),y=new te(w(C,.12,.2),w(C,.2,.28),w(C,.12,.18));Re(K,ke,E+.1,qe,w(C,-.35,.35)+(be>.2?.2:0),C()*6.3,w(C,-.3,.3),Ee,y),re&&C()<.45&&Re(f,ke+w(C,-.03,.03),E+.1+Ee*.95,qe+w(C,-.03,.03),C()*6,C()*6,C()*6,.022,new te(w(C,.32,.42),w(C,.2,.26),w(C,.62,.78)))}}else{for(let ue=0;ue<16;ue++){const J=ue/16*Math.PI*2+C()*.3,ie=ue<5?w(C,.15,.4):w(C,.6,1.15),be=new te(w(C,.17,.22),w(C,.26,.32),w(C,.22,.27));Re(g,p.x,E+.16,p.z,-ie,J,0,w(C,.75,1),be)}z.push({x:p.x,z:p.z,r:.3})}}const O=Math.round(w(C,2,6)*j);for(let Z=0;Z<O;Z++){const ne=X/2+.16+Math.pow(C(),2)*.4,re=w(C,-.35,.35),ue=p.x-p.nx*ne+N*re,J=p.z-p.nz*ne+B*re;C()<.7?Re(I,ue,E+.004,J,-Math.PI/2+w(C,-.2,.2),C()*6.3,0,w(C,.025,.04),Wt(C)):Re(Y,ue,E+.006,J,-Math.PI/2+w(C,-.25,.25),C()*6.3,0,w(C,.05,.08),new te(w(C,.45,.6),w(C,.3,.4),w(C,.12,.18)))}}if(L<.2){const E=.75+.35*We(F*13)(),N=new St(.62,E,Math.min(X,.95)*.9);N.lookAt(new ve(p.nx,0,p.nz)),N.translate(p.x,E/2,p.z),q.push(N);const B=340;for(let O=0;O<B*j;O++){const Z=s();let ne=p.x+w(s,-.33,.33)*-p.nz+w(s,-.45,.45)*Math.min(X,.95)*p.nx,re=p.z+w(s,-.33,.33)*p.nx+w(s,-.45,.45)*Math.min(X,.95)*p.nz,ue=w(s,.05,E);Z<.35?ue=E+w(s,-.02,.04):(ne-=p.nx*Math.min(X,.95)*.45*(Z<.7?1:0),re-=p.nz*Math.min(X,.95)*.45*(Z<.7?1:0)),Re(u,ne,ue,re,w(s,-1.5,1.5),s()*6.3,w(s,-1,1),.065*w(s,.8,1.2),st(s,1))}}else if(L<.62){if(d%2===0){const E=Math.min(.55,X*.55),N=L<.52;S(p.x,E*.95,p.z,E,160,0,i,.07,N?{col:()=>new te(w(s,.3,.4),w(s,.45,.55),w(s,.75,.9)),frac:.22,sc:f,size:.018}:{col:()=>new te(.75,w(s,.02,.06),.04),frac:.08,sc:f,size:.025})}}else if(L<.8){if(d%2===0){const E=Math.round(16*j);for(let N=0;N<E;N++){const B=s()*Math.PI*2,O=w(s,.3,1.1);Re(l,p.x+w(s,-.2,.2),w(s,.05,.3),p.z+w(s,-.2,.2),-O,B,0,w(s,.22,.38),st(s,0))}}}else if(L<.88&&d%6===0&&X>.6){for(let E=0;E<3;E++){const N=E/3*Math.PI*2+s(),B=w(s,.38,.5);S(p.x+Math.cos(N)*.22,B*.95+w(s,0,.25),p.z+Math.sin(N)*.22,B,200,0,i,.075,{col:()=>new te(.9,.86,.78),frac:.05,sc:f,size:.02})}z.push({x:p.x,z:p.z,r:.35})}else S(p.x,.18,p.z,.3,90,0,i,.07)}{((F,L,X,E,N)=>{for(let B=0;B<N*j;B++){const O=C()*L,ne=(C()<.5?-1:1)*(X-.03-Math.pow(C(),3)*.4),re=F.ox+F.ax*O+F.cx*ne,ue=F.oz+F.az*O+F.cz*ne;C()<.62?Re(I,re,E+.006,ue,-Math.PI/2+w(C,-.45,.45),C()*6.3,w(C,-.3,.3),w(C,.04,.065),Wt(C).multiplyScalar(w(C,.85,1.25))):Re(Y,re,E+.012,ue,-Math.PI/2+w(C,-.6,.6),C()*6.3,w(C,-.6,.6),w(C,.07,.11),new te(w(C,.42,.58),w(C,.28,.38),w(C,.1,.16)))}})(De,Le,ze,0,220);const p=We(60613);((F,L,X,E,N,B)=>{for(let O=0;O<B;O++){const Z=w(p,L,X),re=(O%2===0?-1:1)*(E-w(p,.28,.8)),ue=Math.round(w(p,7,15));for(let J=0;J<ue;J++){const ie=Math.pow(p(),.7)*w(p,.16,.32),be=p()*Math.PI*2,ke=Z+Math.cos(be)*ie*1.6,qe=Math.max(-E+.22,Math.min(E-.22,re+Math.sin(be)*ie)),Ee=F.ox+F.ax*ke+F.cx*qe,y=F.oz+F.az*ke+F.cz*qe;if(p()<.72)Re(I,Ee,N+.006+J*4e-4,y,-Math.PI/2+w(p,-.3,.3),p()*6.3,w(p,-.25,.25),w(p,.075,.11),Wt(p).multiplyScalar(w(p,1,1.3)));else{const ce=p()<.5?new te(w(p,.5,.62),w(p,.33,.42),w(p,.1,.15)):new te(w(p,.32,.42),w(p,.2,.26),w(p,.08,.12));Re(Y,Ee,N+.02,y,-Math.PI/2+w(p,-.7,.7),p()*6.3,w(p,-.9,.9),w(p,.11,.16),ce)}}}})(De,1,Le-.3,ze,0,9)}for(const d of t.climbers){const p=d.q[0]-d.p[0],T=d.q[1]-d.p[1],F=Math.hypot(p,T);if(F<1)continue;const L=p/F,X=T/F,E=Math.max(1,Math.floor(F/3.2));for(let N=0;N<E;N++){if(s()>.8)continue;const B=(N+.5)*(F/E)+w(s,-.6,.6),O=w(s,1.4,2.6),Z=d.p[0]+L*B+d.n[0]*.12,ne=d.p[1]+X*B+d.n[1]*.12;if(a(Z,ne,.05))continue;const re=Math.max(0,d.top-2.6);G(Z-d.n[0]*.06,re,ne-d.n[1]*.06,Z-d.n[0]*.04,d.top*.7,ne-d.n[1]*.04,.045,.028);for(let J=0;J<2;J++){const ie=w(s,-.5,.5);s(),G(Z-d.n[0]*.04,d.top*.45,ne-d.n[1]*.04,Z+L*ie-d.n[0]*.03,d.top-w(s,.3,.6),ne+X*ie-d.n[1]*.03,.018,.01)}const ue=Math.round(O*62*j);for(let J=0;J<ue;J++){const ie=w(s,-.5,.5)*O,be=Math.pow(s(),.7),ke=d.top+.2-be*Math.min(2.4,d.top*.85)*(.55+.45*Math.cos(ie*1.4));if(ke<.25)continue;const qe=.08+w(s,0,.3)*(1-be*.6)+(ke>d.top-.25?w(s,-.35,.05):0),Ee=w(s,.14,.26),y=s(),V=Math.round(w(s,14,26)),ce=Wt(s);y<.25&&ce.setRGB(w(s,.42,.55),w(s,.01,.03),w(s,.08,.14));for(let Me=0;Me<V+14;Me++){const Te=w(s,-1,1)*Ee,Qe=w(s,-1,.6)*Ee,Et=w(s,-.4,1)*Ee,Mt=d.p[0]+L*(B+ie+Te)+d.n[0]*(qe+Et),it=ke+Qe,kt=d.p[1]+X*(B+ie+Te)+d.n[1]*(qe+Et);if(!(it<.15)&&!(a(Mt,kt,-.05)&&it<2))if(Me<V){const eo=ce.clone().multiplyScalar(w(s,.8,1.15));Re(h,Mt,it,kt,s()*6,s()*6,s()*6,w(s,.045,.07),eo)}else Re(i,Mt,it,kt,s()*6,s()*6,s()*6,w(s,.08,.12),st(s,1))}}for(const J of[1.2,2,2.8]){if(J>d.top-.15||J<re+.3)continue;const ie=d.p[0]+L*B+d.n[0]*.035,be=d.p[1]+X*B+d.n[1]*.035;he.obox(ie,be,L,X,O+.4,.008,J-.004,J+.004)}_.push({x:Z,z:ne,kind:"cicada"})}}const v=(d,p,T,F,L)=>{if(a(d,p,.3))return;G(d,0,p,d+w(s,-.2,.2),T*.55,p+w(s,-.2,.2),.16,.1);const X=L?5:4;for(let E=0;E<X;E++){const N=E/X*Math.PI*2+s(),B=F*.5,O=d+Math.cos(N)*B,Z=p+Math.sin(N)*B,ne=T*.72+w(s,-.3,.4);G(d,T*.5,p,O,ne,Z,.08,.04),S(O,ne+.2,Z,F*.45,260,0,i,.11)}S(d,T*.85,p,F*.5,240,0,i,.11),z.push({x:d,z:p,r:.3}),_.push({x:d,z:p,kind:"cicada"})},M=(d,p,T)=>{const F=d+w(s,-.4,.4),L=p+w(s,-.4,.4);G(d,0,p,F,T,L,.26,.2,x),G(F,T-.6,L,F,T+.15,L,.3,.34,x);const X=26;for(let E=0;E<X;E++){const N=E%3===0,B=N?w(s,.35,.75):w(s,-.45,.1),O=E*2.399+s()*.25;Re(m,F,T+(N?.12:0),L,B,O,w(s,-.15,.15),(N?.75:1)*w(s,.9,1.15),st(s,2))}z.push({x:d,z:p,r:.35})},k=(d,p,T)=>{G(d,0,p,d,T*.3,p,.12,.1);const F=new Je(.06,.5,T-.7,10,6),L=F.getAttribute("position");for(let E=0;E<L.count;E++){const N=L.getY(E)/(T-.7)+.5,B=Math.sin(Math.min(1,(1-N)*1.25)*Math.PI*.5)*.5+.04,O=Math.atan2(L.getZ(E),L.getX(E)),Z=B*(.9+.15*Math.sin(O*5+N*9));L.setXYZ(E,Math.cos(O)*Z,L.getY(E),Math.sin(O)*Z)}F.computeVertexNormals(),F.translate(d,.7+(T-.7)/2,p),q.push(F);const X=Math.round(1700*j);for(let E=0;E<X;E++){const N=s(),B=.6+N*(T-.6),O=.55*Math.sin(Math.min(1,(1-N)*1.25)*Math.PI*.5)*(.85+.25*s())+.05,Z=s()*Math.PI*2;Re(u,d+Math.cos(Z)*O,B,p+Math.sin(Z)*O,w(s,-1.2,0),Z+Math.PI/2,w(s,-.5,.5),w(s,.13,.18),st(s,1))}};v(-149.3,37,4.6,2.6,!0),v(-147.2,42.8,4.2,2.4,!0),v(-168.46,11.2,6,3.4,!1),v(-163,15.9,5.2,3,!1),v(-175.35,7,4.4,3,!0),v(-157.2,61.8,4,2.2,!0),v(-139,47,5,3,!1),v(-166.5,79.7,4.2,2.4,!0);for(const[d,p,T]of[[-188.4,75.6,9],[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])M(d,p,T);for(const[d,p,T]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])k(d,p,T);const P=(d,p,T)=>{for(let L=0;L<34;L++){const X=L/34,E=.15+X*1.15,N=new te(w(s,.1,.14),w(s,.2,.25),w(s,.15,.19));Re(g,d,.04,p,-E,L*2.399+s()*.2,0,T*(1.05-X*.45)*w(s,.9,1.1),N)}z.push({x:d,z:p,r:.35*T+.2})},A=(d,p)=>{for(let T=0;T<12;T++){const F=s()*6.3,L=w(s,.1,.6);G(d,0,p,d+Math.sin(F)*Math.sin(L)*.5,Math.cos(L)*.5,p+Math.cos(F)*Math.sin(L)*.5,.012,.01),Re(g,d+Math.sin(F)*Math.sin(L)*.5,Math.cos(L)*.5,p+Math.cos(F)*Math.sin(L)*.5,-L-.2,F,w(s,-.3,.3),w(s,.5,.75),st(s,0))}for(let T=0;T<4;T++)Re(f,d+w(s,-.25,.25),w(s,.85,1.1),p+w(s,-.25,.25),0,s()*6,1.4,.06,new te(.8,.28,.03));z.push({x:d,z:p,r:.4})};M(-169.9,11.6,5.4),M(-169.7,28.4,4.3),A(-178.87,27.6),A(-172.2,28.4),P(-178,28.1,.75),P(-183.1,12.5,.9),P(-169.4,12.2,.7);const $=(d,p,T,F,L,X)=>{const E=Math.hypot(T-d,F-p),N=(T-d)/E,B=(F-p)/E,O=new St(E,L-.08,X-.1);O.rotateY(-Math.atan2(B,N)),O.translate((d+T)/2,(L-.08)/2,(p+F)/2),q.push(O);const Z=Math.round(E*X*260*j);for(let ne=0;ne<Z;ne++){const re=w(s,0,E),ue=s();let J=w(s,-.5,.5)*X,ie=w(s,.05,L);ue<.4?ie=L+w(s,-.04,.02):J=(ue<.7?-.5:.5)*X+w(s,-.03,.03),Re(u,d+N*re-B*J,ie,p+B*re+N*J,w(s,-1.5,1.5),s()*6.3,w(s,-1,1),.07*w(s,.8,1.2),st(s,1))}for(let ne=.3;ne<E;ne+=.6)z.push({x:d+N*ne,z:p+B*ne,r:X*.5+.05})};$(oe.x0+.6,oe.z1-.55,oe.x1-2.2,oe.z1-.55,.85,.7),$(oe.x0+.5,oe.z0+.8,oe.x0+.5,oe.z1-2.6,.95,.7),$(oe.x0+1.2,oe.z0+.5,oe.x1-3,oe.z0+.5,.8,.6);{const d=Math.round(9e3*j);for(let p=0;p<d;p++){const T=w(s,oe.x0+.9,oe.x1-.3),F=w(s,oe.z0+.9,oe.z1-1);if(T>nt.x0-.9&&T<nt.x1+.9&&F>nt.z0-.9&&F<nt.z1+.9)continue;const L=new te(w(s,.05,.1),w(s,.12,.2),w(s,.025,.045));Re(R,T,0,F,w(s,-.35,.35),s()*6.3,w(s,-.3,.3),w(s,.06,.11),L)}}const Q=[i.build("leaves"),u.build("hedge-leaves"),l.build("big-leaves"),h.build("bougainvillea"),f.build("flowers"),c.build("fan-palms"),m.build("feather-palms"),g.build("blades"),R.build("lawn-tufts"),I.build("fallen-petals"),Y.build("dry-leaves"),K.build("herbs")];if(he.vertexCount){const d=new ge(he.build(),o.ironBlack);d.castShadow=!0,d.receiveShadow=!0,n.add(d)}for(const d of Q)d&&n.add(d);const H=(d,p,T)=>{if(!d.length)return;const F=yt(d),L=new ge(F,p);L.castShadow=!0,L.receiveShadow=!0,L.name=T,n.add(L)};return H(ye,o.bark,"trunks"),H(x,o.palmBark,"palm-trunks"),H(W,o.foliageCore,"hedge-cores"),H(q,o.foliageCore,"foliage-cores"),H(b,o.soilMound,"soil-mounds"),{group:n,obstacles:z,emitters:_}}function yt(o){const t=[],e=[],a=[],r=[];for(const s of o){const i=(s.index,s),u=t.length/3,l=i.getAttribute("position"),h=i.getAttribute("normal"),f=i.getAttribute("uv");for(let c=0;c<l.count;c++)t.push(l.getX(c),l.getY(c),l.getZ(c)),h?e.push(h.getX(c),h.getY(c),h.getZ(c)):e.push(0,1,0),f?a.push(f.getX(c),f.getY(c)):a.push(0,0);if(i.index)for(let c=0;c<i.index.count;c++)r.push(i.index.getX(c)+u);else for(let c=0;c<l.count;c++)r.push(u+c);s.dispose()}const n=new Ke;return n.setAttribute("position",new Ce(t,3)),n.setAttribute("normal",new Ce(e,3)),n.setAttribute("uv",new Ce(a,2)),n.setIndex(t.length/3>65535?new j0(r,1):new B0(r,1)),n.computeBoundingSphere(),n}let Oe=[],Ot=[];function qt(o,t,e,a,r=28){const n=new H0(o.map(([s,i])=>new _e(s,i)),r);return n.translate(t,e,a),n}function o0(o,t,e=0){for(const a of He)if(dt(a,o,t).d<=a.hw+e)return!0;for(const a of Fe)if(Ne(a,o,t,e))return!0;return o>oe.x0-e&&o<oe.x1+e&&t>oe.z0-e&&t<oe.z1+e}function js(){const o=[];for(const e of He)for(const a of Ss(e,e.front))o.push([at(a)]);o.push([at(At(xe,-2.6,Ve+.01,-de-.3,de+.3))]),o.push([at(At(xe,Pe.a0,Pe.a1,-Pe.hw,Pe.hw))]),o.push([at(At(xe,Ge.a0-.01,Ge.a1+.3,-1.7-.32,Ge.hw+.32))]),o.push([at(At(De,-1,Le+.01,-ze-.3,ze+.3))]),o.push([at([[oe.x0,oe.z0],[oe.x1,oe.z0],[oe.x1,oe.z1],[oe.x0,oe.z1]])]);const t=[];for(let e=0;e<20;e++)t.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return o.push([at(t)]),o}function at(o){const t=o.map(r=>[r[0],r[1]]),e=t[0],a=t[t.length-1];return(e[0]!==a[0]||e[1]!==a[1])&&t.push([e[0],e[1]]),t}function N0(o,t,e){for(const a of o){if(!ft(t,e,a[0]))continue;let r=!1;for(let n=1;n<a.length;n++)ft(t,e,a[n])&&(r=!0);if(!r)return!0}return!1}function mt(o){return(t,e,a,r,n,s,i)=>{const u=(e+a)/2,l=(r+n)/2,h=o.p[0]+o.d[0]*u+o.n[0]*l,f=o.p[1]+o.d[1]*u+o.n[1]*l;t.obox(h,f,o.d[0],o.d[1],Math.abs(a-e),Math.abs(n-r),s,i)}}function Bs(o,t,e,a,r,n){const s=(m,g)=>[t.p[0]+t.d[0]*m+t.n[0]*g,t.p[1]+t.d[1]*m+t.n[1]*g],i=s(e,.02),u=s(a,.02),l=s(a,n),h=s(e,n),f=r-n*.38;o.awning.quad([i[0],r,i[1]],[h[0],f,h[1]],[l[0],f,l[1]],[u[0],r,u[1]]),o.awning.quad([h[0],f,h[1]],[h[0],f-.2,h[1]],[l[0],f-.2,l[1]],[l[0],f,l[1]]);const c=mt(t);for(const m of[e+.05,a-.05])c(o.ironB,m-.01,m+.01,0,n,f-.02,f)}function Os(o,t,e,a,r){const n=mt(t),s=r/2;rt(o,n,e,.85,a+.1,a+2.15),n(o.timberDark,e-s,e+s,0,.95,a-.12,a);for(const g of[e-s+.1,e,e+s-.1])n(o.timberDark,g-.05,g+.05,0,.85,a-.3,a-.12);n(o.timber,e-s,e+s,.88,.95,a+.95,a+1);for(let g=e-s+.04;g<=e+s-.03;g+=.12)n(o.ironB,g-.009,g+.009,.9,.92,a,a+.95);for(const g of[-1,1]){n(o.timber,e+g*s-.035,e+g*s+.035,0,.95,a+.95,a+1);for(let R=.08;R<.9;R+=.12)n(o.ironB,e+g*s-.009,e+g*s+.009,R-.009,R+.009,a,a+.95)}const i=(g,R)=>[t.p[0]+t.d[0]*g+t.n[0]*R,t.p[1]+t.d[1]*g+t.n[1]*R],u=a+2.55,l=i(e-s-.15,0),h=i(e+s+.15,0),f=i(e+s+.15,1.15),c=i(e-s-.15,1.15),m=Math.hypot(1.15,.42);o.roof.quadUV([c[0],u-.42,c[1]],[f[0],u-.42,f[1]],[h[0],u,h[1]],[l[0],u,l[1]],[0,0],[r+.3,0],[r+.3,m],[0,m]),o.soffit.quad([l[0],u-.05,l[1]],[h[0],u-.05,h[1]],[f[0],u-.46,f[1]],[c[0],u-.46,c[1]]),n(o.terra,e-s-.15,e+s+.15,1.08,1.15,u-.5,u-.42);for(const g of[-1,1])n(o.timberDark,e+g*(s+.05)-.05,e+g*(s+.05)+.05,0,1.05,u-.5,u-.42),n(o.timberDark,e+g*(s+.05)-.04,e+g*(s+.05)+.04,0,.08,u-1.1,u-.42)}function Hs(o,t,e,a,r,n,s,i){const u=-r,l=a,h=(b,I)=>[t+a*b+u*I,e+r*b+l*I],f=.5,c=.13;for(const[b,I]of[[-c,-c],[c,-c],[c,c],[-c,c]]){const[Y,K]=h(b,I);o.ironB.obox(Y,K,a,r,.022,.022,n,n+f)}o.ironB.obox(t,e,a,r,.29,.29,n-.012,n+.012),o.ironB.obox(t,e,a,r,.29,.29,n+f-.012,n+f+.012);const m=n+f+.012;Oe.push(qt([[0,0],[.205,0],[.212,.012],[.2,.026],[.165,.05],[.12,.085],[.082,.122],[.055,.155],[.04,.18],[.034,.2],[.042,.215],[.046,.23],[.036,.245],[0,.25]],t,m,e));const g=new u0(.03,16,12);g.translate(t,m+.275,e),Oe.push(g);const R=new e0(.028,.006,8,20);R.rotateY(Math.atan2(r,a)),R.translate(t,m+.33,e),Oe.push(R);let q=0;for(let b=m+.37;b<s-.07;b+=.042){const I=new e0(.019,.0045,6,14);I.scale(.7,1.25,1),I.rotateY(q++%2?Math.atan2(r,a):Math.atan2(r,a)+Math.PI/2),I.translate(t,b,e),Oe.push(I)}Oe.push(qt([[0,-.06],[.03,-.058],[.055,-.045],[.075,-.02],[.085,0],[0,0]],t,s,e)),Oe.push(qt([[0,-.11],[.012,-.1],[.022,-.075],[.06,-.045],[.15,-.015],[.19,-.005],[.19,0],[0,0]],t,n-.012,e));for(const b of[n+f*.5])for(const I of[-1,1]){const[Y,K]=h(I*c,0);o.ironB.obox(Y,K,a,r,.012,c*2,b-.006,b+.006);const[C,he]=h(0,I*c);o.ironB.obox(C,he,a,r,c*2,.012,b-.006,b+.006)}o.pane.obox(t,e,a,r,c*2-.01,c*2-.01,n+.005,n+f-.005),o.ironB.obox(t,e,a,r,.035,.035,n+f*.62,n+f-.01),i.push({x:t,y:n+f*.52,z:e})}function _0(o,t,e,a,r,n,s,i){const u=[t.d[0]*Math.cos(s)*i+t.n[0]*Math.sin(s),t.d[1]*Math.cos(s)*i+t.n[1]*Math.sin(s)],l=t.p[0]+t.d[0]*e+t.n[0]*.03,h=t.p[1]+t.d[1]*e+t.n[1]*.03,f=l+u[0]*(a/2),c=h+u[1]*(a/2),m=[u[0]*i,u[1]*i];o.timber.obox(f,c,m[0],m[1],a,.035,r,r+.06),o.timber.obox(f,c,m[0],m[1],a,.035,n-.06,n);for(const g of[-1,1])o.timber.obox(f+u[0]*g*(a/2-.025),c+u[1]*g*(a/2-.025),m[0],m[1],.05,.035,r,n);for(let g=r+.08;g<n-.08;g+=.055)o.timber.obox(f,c,m[0],m[1],a-.08,.026,g,g+.035)}function Ie(o,t,e,a,r,n,s,i=o.timber){t(i,e,e+.05,s,s+.035,r,n),t(i,a-.05,a,s,s+.035,r,n),t(i,e,a,s,s+.035,r,r+.06),t(i,e,a,s,s+.035,n-.06,n);for(let l=r+.08;l<n-.08;l+=.055)t(i,e+.04,a-.04,s+.005,s+.035-.004,l,l+.035)}function s0(o,t,e,a,r,n,s){const i=a/2+.06,u=.016;for(let l=e-i+.05;l<=e+i-.04;l+=.105)t(o.ironG,l-u/2,l+u/2,s-u,s,r-.02,n+.02);for(const l of[r+.05,(r+n)/2,n-.05])t(o.ironG,e-i,e+i,s-u*1.4,s+.004,l-.012,l+.012),t(o.ironG,e-i-.01,e-i+.01,.01,s,l-.01,l+.01),t(o.ironG,e+i-.01,e+i+.01,.01,s,l-.01,l+.01);for(let l=r+.2;l<n-.1;l+=.3)t(o.ironG,e-i-.008,e-i+.008,.02,s,l-.008,l+.008),t(o.ironG,e+i-.008,e+i+.008,.02,s,l-.008,l+.008);t(o.painted,e-i-.08,e+i+.08,0,s+.07,n+.03,n+.1),t(o.painted,e-i-.04,e+i+.04,0,s+.04,n+.1,n+.15),t(o.terra,e-i-.05,e+i+.05,0,s+.05,r-.1,r-.03)}let a0=[];function Q0(o,t,e,a){o({obox:(n,s,i,u,l,h,f)=>a0.push([n,s,f,a])},t-.01,t+.01,0,.002,e,e+.01)}function rt(o,t,e,a,r,n){const s=a/2;Q0(t,e,r-.11,s+.08);const i=.17;t(o.glass,e-s,e+s,-.02,.006,r,n),t(o.painted,e-s-.12,e-s,0,i,r-.02,n+.12),t(o.painted,e+s,e+s+.12,0,i,r-.02,n+.12),t(o.painted,e-s-.12,e+s+.12,0,i,n,n+.12),t(o.painted,e-s-.17,e+s+.17,0,i-.03,n+.12,n+.17),t(o.timberDark,e-.02,e+.02,0,.02,r,n),t(o.timberDark,e-s,e+s,0,.02,r+(n-r)*.62,r+(n-r)*.62+.04),t(o.terra,e-s-.14,e+s+.14,0,i+.07,r-.06,r),t(o.painted,e-s-.1,e+s+.1,0,i-.02,r-.11,r-.06)}function $0(o,t,e,a,r){const n=a/2,s=2.12,i=r()<.7?o.timber:o.timberDark;t(i,e-n,e+n,-.04,0,0,s);const u=a>1.15?2:1,l=a/u;for(let h=0;h<u;h++){const f=e-n+h*l;for(let c=0;c<3;c++){const m=.18+c*.64;t(i,f+.09,f+l-.09,0,.022,m,m+.52)}t(o.ironB,f+l*(h===0?.85:.15)-.015,f+l*(h===0?.85:.15)+.015,0,.06,1,1.06)}t(o.timberDark,e-n-.09,e-n,-.04,.1,0,s+.09),t(o.timberDark,e+n,e+n+.09,-.04,.1,0,s+.09),t(o.timberDark,e-n-.09,e+n+.09,-.04,.1,s,s+.09),t(o.painted,e-n-.24,e-n-.09,0,.2,0,s+.24),t(o.painted,e+n+.09,e+n+.24,0,.2,0,s+.24),t(o.painted,e-n-.24,e+n+.24,0,.2,s+.09,s+.24),t(o.terra,e-n-.05,e+n+.05,0,.34,0,.11),t(o.ceramic,e+n+.32,e+n+.54,0,.015,1.55,1.72),t(o.coir,e-n+.08,e+n-.08,.36,.86,0,.018),t(o.timberDark,e-n+.06,e+n-.06,.34,.36,0,.02),t(o.painted,e-n-.4,e-n-.32,0,.025,1.18,1.28),t(o.painted,e-n-.385,e-n-.335,0,.012,1.28,2.2),r()<.55&&(t(o.ironG,e+n+.3,e+n+.58,0,.1,1,1.32),Q0(t,e+n+.44,1,.13),t(o.ironB,e+n+.34,e+n+.54,.1,.106,1.24,1.26))}function J0(o,t,e,a){t(o.painted,e-.13,e+.13,0,.03,a-.08,a+.08);for(let r=-2;r<=2;r++)t(o.ironB,e-.1,e+.1,0,.035,a+r*.028-.006,a+r*.028+.006)}function n0(o,t,e,a){t(o.painted,e-.045,e+.045,.04,.13,.12,a-.15);for(let r=.6;r<a-.3;r+=1.2)t(o.ironB,e-.06,e+.06,0,.05,r,r+.03);t(o.painted,e-.05,e+.12,.04,.16,0,.14),t(o.painted,e-.11,e+.11,0,.2,a-.22,a-.12),t(o.painted,e+.16,e+.42,0,.09,.55,.88)}function Ys(o,t,e){const a=mt(t),r=t.len;if(r<2.4)return;const n=Math.max(1,Math.floor((r-.6)/2.7)),s=r/n,i=t.H>4.5;for(let u=0;u<n;u++){const l=s*(u+.5),h=e();h<.62?(rt(o,a,l,.8,1,2),e()<.55?(Ie(o,a,l-.41,l-.01,1.01,1.99,.03,o.shutterG),Ie(o,a,l+.01,l+.41,1.01,1.99,.03,o.shutterG)):(Ie(o,a,l-.98,l-.56,1.01,1.99,0,o.shutterG),Ie(o,a,l+.56,l+.98,1.01,1.99,0,o.shutterG))):h<.8&&(rt(o,a,l,.5,1.45,1.95),s0(o,a,l,.5,1.45,1.95,.1)),i&&e()<.85&&(rt(o,a,l,.8,3.55,4.75),e()<.5?(Ie(o,a,l-.98,l-.56,3.56,4.74,0,o.shutterG),Ie(o,a,l+.56,l+.98,3.56,4.74,0,o.shutterG)):(Ie(o,a,l-.41,l-.01,3.56,4.74,.03,o.timber),Ie(o,a,l+.01,l+.41,3.56,4.74,.03,o.timber))),e()<.3&&J0(o,a,l+.9,.3)}r>3&&e()<.6&&n0(o,a,r-.25,t.H)}function Xs(o,t,e,a,r){o.stucco.obox(t,e,1,0,.6,.48,a,a+r),o.painted.obox(t,e,1,0,.7,.58,a+r,a+r+.06);for(const n of[-1,1])o.painted.obox(t+n*.24,e,1,0,.1,.4,a+r+.06,a+r+.3);o.terra.obox(t,e,1,0,.8,.66,a+r+.3,a+r+.36),o.roof.obox(t,e,1,0,.74,.6,a+r+.36,a+r+.44)}function Zs(o,t,e,a){rt(o,t,e,.85,a+.1,a+2.15),t(o.painted,e-.85,e+.85,0,.55,a-.1,a),t(o.ironB,e-.85,e+.85,.5,.54,a+.92,a+.96);for(let r=e-.82;r<=e+.83;r+=.11)t(o.ironB,r-.007,r+.007,.515,.53,a,a+.93);t(o.ironB,e-.86,e-.84,0,.54,a+.92,a+.96),t(o.ironB,e+.84,e+.86,0,.54,a+.92,a+.96)}function Ks(o,t,e,a,r,n){t(o.ironB,e-.015,e+.015,0,.26,a+.33,a+.36),t(o.ironB,e-.04,e+.04,0,.02,a+.2,a+.42),t(o.lantern,e-.07,e+.07,.17,.31,a,a+.28),t(o.ironB,e-.095,e+.095,.145,.335,a+.28,a+.33),t(o.ironB,e-.05,e+.05,.19,.29,a+.33,a+.38),t(o.ironB,e-.08,e+.08,.16,.32,a-.04,a);const s=n.p[0]+n.d[0]*e+n.n[0]*.24,i=n.p[1]+n.d[1]*e+n.n[1]*.24;r.push({x:s,y:a+.14,z:i,hanging:!1})}function Qs(o,t,e,a){const r=mt(t),n=t.len;if(n<1.4)return;const s=Math.max(1,Math.floor((n-.6)/2.5)),i=n/s,u=t.H>4.5;for(let l=0;l<s;l++){const h=i*(l+.5),f=e();if(f<.42?(rt(o,r,h,.95,.85,1.95),e()<.6&&(Ie(o,r,h-.46,h-.01,.86,1.94,.008),Ie(o,r,h+.01,h+.46,.86,1.94,.008)),s0(o,r,h,.95,.85,1.95,.26),e()<.5&&J0(o,r,h+.85,.32)):f<.62?$0(o,r,h,e()<.5?1:1.4,e):f<.78&&(rt(o,r,h,.6,1.25,1.85),s0(o,r,h,.6,1.25,1.85,.12)),t.kind==="pool"&&f<.78&&e()<.6&&Bs(o,t,h-Math.min(1,i*.42),h+Math.min(1,i*.42),2.45,1.15),u&&t.kind==="pool"&&e()<.5)Os(o,t,h,3.3,Math.min(1.9,i*.8));else if(u){const c=e();if(c<.55){rt(o,r,h,.9,3.55,4.85);const m=I0(e)*1.3+.15,g=I0(e)*1.3+.15;_0(o,t,h-.58,.46,3.55,4.85,Math.PI-m,1),_0(o,t,h+.58,.46,3.55,4.85,g,1)}else c<.75?Zs(o,r,h,3.3):c<.85&&(rt(o,r,h,.9,3.55,4.85),Ie(o,r,h-.46,h-.01,3.56,4.84,.06),Ie(o,r,h+.01,h+.46,3.56,4.84,.06))}l%3===1&&e()<.7&&Ks(o,r,Math.min(n-.3,h+i*.5),2.25,a,t)}n>3&&e()<.75&&n0(o,r,.25,t.H),n>7&&e()<.5&&n0(o,r,n-.25,t.H)}function I0(o){return o()}function $s(o,t){const e=mt(t);e(o.stucco,-.02,t.len+.02,-.22,0,t.H,t.H+.55),e(o.painted,-.04,t.len+.04,-.25,.04,t.H+.55,t.H+.62)}function jt(o,t,e=1){const r=Math.max(.7,Math.min(2.2,e)),n=(.55+r)*.4,s=t.H-.06,i=(g,R)=>[t.p[0]+t.d[0]*g+t.n[0]*R,t.p[1]+t.d[1]*g+t.n[1]*R],u=i(-.05,.55),l=i(t.len+.05,.55),h=i(t.len+.05,-r),f=i(-.05,-r),c=Math.hypot(.55+r,n);o.roof.quadUV([u[0],s,u[1]],[l[0],s,l[1]],[h[0],s+n,h[1]],[f[0],s+n,f[1]],[0,0],[t.len+.1,0],[t.len+.1,c],[0,c]),o.soffit.quad([l[0],s-.05,l[1]],[u[0],s-.05,u[1]],[f[0],s+n-.05,f[1]],[h[0],s+n-.05,h[1]]),o.soffit.quad([u[0],s-.05,u[1]],[l[0],s-.05,l[1]],[h[0],s+n-.05,h[1]],[f[0],s+n-.05,f[1]]);const m=mt(t);for(let g=.18;g<t.len-.1;g+=.5)m(o.timberDark,g-.04,g+.04,0,.55-.12,s-.13,s-.05);m(o.timberDark,-.05,t.len+.05,.55-.08,.55-.02,s-.12,s-.02),m(o.eaveClay,-.05,t.len+.05,.55-.05,.55+.035,s-.025,s+.06);{const[g,R]=[t.p[0]+t.n[0]*.5800000000000001,t.p[1]+t.n[1]*.5800000000000001];for(let q=.1;q<0;q+=.21){const b=new Je(.036,.04,.05,12,1,!1);b.rotateX(Math.PI/2),b.rotateY(Math.atan2(t.n[0],t.n[1])),b.translate(g+t.d[0]*q-t.n[0]*.028,s+.018,R+t.d[1]*q-t.n[1]*.028),Ot.push(b)}}m(o.stucco,-.05,t.len+.05,-r-.14,-r+.02,t.H-.1,s+n),m(o.terra,-.06,t.len+.06,-r-.12,-r+.1,s+n-.02,s+n+.07),m(o.terra,-.06,t.len+.06,-r-.08,-r+.06,s+n+.07,s+n+.12);for(const g of[-.05,t.len+.05]){const R=i(g,.55),q=i(g,-r);o.stucco.quad([R[0],s-.05,R[1]],[q[0],s-.05,q[1]],[q[0],s+n-.03,q[1]],[R[0],s-.03,R[1]]),o.stucco.quad([R[0],s-.03,R[1]],[q[0],s+n-.03,q[1]],[q[0],s-.05,q[1]],[R[0],s-.05,R[1]])}}function Ct(o,t,e,a,r,n,s,i){const u=new So;u.moveTo(-e,a),u.lineTo(-n,a),u.lineTo(-n,s),u.absarc(0,s,n,Math.PI,0,!0),u.lineTo(n,a),u.lineTo(e,a),u.lineTo(e,r),u.lineTo(-e,r),u.lineTo(-e,a);const l=new zo(u,{depth:i,bevelEnabled:!1,curveSegments:28}),[h,f]=le(o,t,0),c=new tt().makeBasis(new ve(o.az,0,-o.ax),new ve(0,1,0),new ve(o.ax,0,o.az));return c.setPosition(h,0,f),l.applyMatrix4(c),l}function me(o,t,e,a,r,n,s,i){const[u,l]=le(t,(e+a)/2,(r+n)/2);o.obox(u,l,t.ax,t.az,a-e,n-r,s,i)}function Js(o){const t=new vt;t.name="architecture";const e={stucco:new Se,painted:new Se,glass:new Se,timber:new Se,timberDark:new Se,ironG:new Se,ironB:new Se,terra:new Se,eaveClay:new Se,roof:new Se,lantern:new Se,ceramic:new Se,rubber:new Se,soffit:new Se,pane:new Se,awning:new Se,shutterG:new Se,coir:new Se,hose:new Se},a=[],r=[],n=[],s=[],i=[];Oe=[],Ot=[],a0=[];const u=js(),l=A0.filter(v=>!v.passage||v.passage==="Calle Elena covered walkway").map(v=>[at(v.ring),...v.holes.map(at)]);let h=[];try{h=w0.difference(w0.union(l[0],...l.slice(1)),...u)}catch(v){console.warn("pilot: clipping failed",v),h=l.map(M=>M)}const f=(v,M)=>{for(const k of A0)if(ft(v,M,k.ring)){const P=wt(k.id)/4294967296;return k.floors>=2?5.75+P*.5:k.floors===1?3.15+P*.3:2.6}return 5.9};for(const v of h){const M=v[0];if(Math.abs(Xt(M))<1.5)continue;let k=0,P=0;for(const H of M)k+=H[0],P+=H[1];k/=M.length,P/=M.length;let A=f(k,P);if(!ft(k,P,M)){const H=M[0],d=M[1];A=f((H[0]+d[0])/2+.01,(H[1]+d[1])/2+.01)}e.stucco.seed=wt(String(k.toFixed(1)))%997/997;const $=We(wt(k.toFixed(1)+"/"+P.toFixed(1)))()<.62,Q=v.map((H,d)=>{const p=H.slice(0,-1),T=Xt(p);return(d===0?T>0:T<0)?p:p.slice().reverse()});for(const H of Q)for(let d=0;d<H.length;d++){const p=H[d],T=H[(d+1)%H.length],F=T[0]-p[0],L=T[1]-p[1],X=Math.hypot(F,L);if(X<.05)continue;const E=[F/X,L/X],N=[E[1],-E[0]];e.stucco.quad([T[0],-.02,T[1]],[p[0],-.02,p[1]],[p[0],A,p[1]],[T[0],A,T[1]],0,-.02);const B=(p[0]+T[0])/2+N[0]*.5,O=(p[1]+T[1])/2+N[1]*.5;let Z="back";for(const J of He)dt(J,B,O).d<J.front+.6&&(Z="lane");B>oe.x0&&B<oe.x1&&O>oe.z0&&O<oe.z1&&(Z="pool");{const J=et[0]-B,ie=et[1]-O,be=Math.hypot(J,ie);Z==="back"&&be<30&&(J*N[0]+ie*N[1])/be>.55&&X>2.5&&(Z="pool")}const ne=Ne(Fe[0],B,O,.6)||Ne(Fe[1],B,O,.8)||Ne(Fe[3],B,O,.8);ne&&(Z="back");const re={p,d:E,n:N,len:X,H:A,kind:Z};let ue=.2;{const J=(p[0]+T[0])/2,ie=(p[1]+T[1])/2;for(;ue<8&&ft(J-N[0]*ue,ie-N[1]*ue,M);)ue+=.2}if(Z==="back"&&!ne&&H===Q[0]&&X>2.4){const J=(p[0]+T[0])/2+N[0]*1.6,ie=(p[1]+T[1])/2+N[1]*1.6;let ke=J>Be.x0-12&&J<Be.x1+12&&ie>Be.z0-12&&ie<Be.z1+12&&!N0(h,J,ie);for(const qe of Fe)Ne(qe,J,ie,.6)&&(ke=!1);ke&&Ys(e,re,We(wt("b"+p[0].toFixed(2)+","+p[1].toFixed(2))))}if(Z==="lane"||Z==="pool"){const J=We(wt(p[0].toFixed(2)+","+p[1].toFixed(2)));Qs(e,re,J,r),J()<.35&&X>2&&n.push({p,q:T,n:N,top:Math.min(A,3.2)})}d<0||H!==Q[0]||($||Z==="lane"||Z==="pool"?X>.8&&jt(e,re,ue/2-.05):X>.3&&$s(e,re))}if($&&Math.abs(Xt(M))>28&&ft(k,P,M)){const H=We(wt("ch"+k.toFixed(1))),d=k+(H()-.5)*1.5,p=P+(H()-.5)*1.5;ft(d,p,M)&&Xs(e,d,p,A-.1,1.7+H()*.5)}try{e.painted.horizontal(Q[0],A,!0,void 0,Q.slice(1))}catch{}}const c=xe,m=6.15,g=Ve;e.painted.horizontal(At(c,0,g,-de-.26,de+.26),Rt,!1),me(e.stucco,c,0,g,-de-.3,de+.3,Rt,m);const{risers:R,rampLength:q,rampAcross:b}=Ue.level;me(e.terra,c,R[2]+.04,g,-de,b[0],0,fe-.001),me(e.terra,c,Ue.level.rampLength,g,b[0],de,0,fe-.001),me(e.terra,c,Pe.a0,Pe.a1,-Pe.hw,Pe.hw,0,fe-.001);const I=fe/R.length;for(let v=0;v<2;v++){const M=R[v];me(e.painted,c,M,R[v+1],-de,b[0],0,(v+1)*I-.03),me(e.terra,c,M+.04,R[v+1],-de,b[0],(v+1)*I-.03,(v+1)*I),me(e.painted,c,M,M+.04,-de,b[0],(v+1)*I-.03,(v+1)*I+.004)}me(e.painted,c,R[2],R[2]+.04,-de,b[0],0,fe+.004);{const v=b[0],M=de,k=le(c,0,v),P=le(c,0,M),A=le(c,q,v),$=le(c,q,M);e.rubber.quad([k[0],.005,k[1]],[P[0],.005,P[1]],[$[0],fe,$[1]],[A[0],fe,A[1]]),e.painted.quad([k[0],0,k[1]],[A[0],0,A[1]],[A[0],fe,A[1]],[k[0],.005,k[1]])}const Y=[];Y.push(Ct(c,-.3,de+.3,0,m,de-.05,1.72,.3)),Y.push(Ct(c,g-.3,de+.3,fe-.01,m,1.15,fe+1.42,.32));for(const[v,M]of[[g-.36,g-.3],[g+.02,g+.08]])for(const k of[-1,1])me(e.painted,c,v,M,k*1.15,k*de,fe+1.37,fe+1.45);for(const v of[-1,1])me(e.painted,c,g-.36,g+.08,v*1.15-.04,v*1.15+.04,fe+1.37,fe+1.45);for(const v of[-1,1])me(e.painted,c,-.36,-.28,v*(de-.05),v*(de+.3),1.67,1.75);const K=Pe;me(e.stucco,c,K.a0,K.a1+.3,-K.hw-.3,-K.hw,0,3.4),me(e.stucco,c,K.a0,K.a1+.3,K.hw,K.hw+.3,0,3.4);const C=ht.opening/2+ht.pierWidth/2,he=fe+ht.height,ye=K.a1;for(const v of[-C,0,C]){const M=ht.pierWidth/2;me(e.painted,c,ye-.13,ye+.13,v-M,v+M,fe,he),me(e.painted,c,ye-.17,ye+.17,v-M-.04,v+M+.04,he-.12,he)}me(e.painted,c,ye-.14,ye+.14,-K.hw,K.hw,he,he+ht.headHeight);for(const v of[-1,1]){const M=v*C/2,k=(C-ht.pierWidth)/2;for(let P=-4;P<=4;P++){const A=M+P*(k-.02)/4;me(e.ironG,c,ye-.02,ye+.02,A-.011,A+.011,fe+.04,he-.08)}for(const P of[.05,.95,1.84,2.05])me(e.ironG,c,ye-.034,ye+.034,M-k,M+k,fe+P,fe+P+.045)}const x=Ge,W=fe+2.25;for(const v of[-1,1]){me(e.stucco,c,x.a0,x.a1+.3,v*x.hw,v*(x.hw+.3),0,W),me(e.painted,c,x.a0,x.a1+.3,v*(x.hw-.04),v*(x.hw+.34),W,W+.07),me(e.painted,c,x.a0+.3,x.a1-.3,v*x.path,v*(x.path+.1),fe,fe+.16);const M=le(c,v>0?x.a0+.4:x.a1-.4,v*x.hw),k=le(c,v>0?x.a1-.4:x.a0+.4,v*x.hw);n.push({p:M,q:k,n:[-c.cx*v,-c.cz*v],top:W+.05});for(let P=x.a0+.6;P<x.a1-.4;P+=.6){const[A,$]=le(c,P,v*(x.path+x.hw)/2+v*.05);s.push({x:A,z:$,nx:c.cx*v,nz:c.cz*v,width:x.hw-x.path-.12,lane:"garden",s:P})}}me(e.terra,c,x.a0,x.a1+.3,-1.7,x.hw,0,fe-.001),me(e.painted,c,x.a1,x.a1+.2,-1.7,x.hw,fe,W),n.push({p:le(c,K.a0+.2,K.hw),q:le(c,K.a1-.2,K.hw),n:[-c.cx,-c.cz],top:3.4}),n.push({p:le(c,K.a1-.2,-K.hw),q:le(c,K.a0+.2,-K.hw),n:[c.cx,c.cz],top:3.4});for(const{side:v,along:M,width:k,height:P}of Ue.doors){const A=(d,p,T,F,L,X,E)=>me(d,c,p,T,v*de-Math.max(v*F,v*L),v*de-Math.min(v*F,v*L),fe+X,fe+E),$=M-k/2,Q=M+k/2,H=6.55;for(const[d,p]of[[0,$-.1],[Q+.1,H-.44],[H+.44,g]])A(e.painted,d,p,-.3,0,-fe,2.65),A(e.painted,Math.max(d,1.16),p,0,.026,0,.1);A(e.painted,$-.1,Q+.1,-.3,0,P+.08,2.65),A(e.terra,$-.1,Q+.1,-.26,.01,-.04,.008),A(e.timberDark,$-.1,Q+.1,-.25,-.19,0,P+.08);for(const d of[$,M]){const p=d+k/2;A(e.timberDark,d+.004,p-.004,-.19,-.16,.02,P);for(const[T,F]of[[.12,.79],[.9,P-.1]]){for(const[L,X]of[[0,.145],[.015,.135],[.036,.15]])A(e.timberDark,d+.06+L,p-.06-L,-.163,-X,T+L,F-L);A(e.timber,d+.1,p-.1,-.151,-.144,T+.04,F-.04)}}A(e.ironB,$+.015,$+.052,-.16,-.09,.82,.87),A(e.painted,H-.44,H+.44,-.3,0,0,.97),A(e.painted,H-.44,H+.44,-.3,0,2.08,2.65),A(e.terra,H-.46,H+.46,-.25,.065,.96,1),A(e.timberDark,H-.44,H+.44,-.25,-.17,1,2.08),Ie(e,A,H-.44,H,1,2.08,-.16),Ie(e,A,H,H+.44,1,2.08,-.16),A(e.ceramic,$-.42,$-.18,0,.016,1.53,1.66)}const z=Ue.signs[0],[_,j]=le(c,z.along,de);i.push({x:_,z:j,y:fe+z.up,nx:-c.cx,nz:-c.cz,text:z.text.join(" "),w:z.width});const G=Ue.hatch;me(e.painted,c,G.along-G.width/2,G.along+G.width/2,de-.025,de,G.up-G.height/2,G.up+G.height/2);for(const v of[Ue.lantern.along,6.95]){const M=Rt-.51,[k,P]=le(c,v,0);for(const A of[-.077,.077])for(const $ of[-.077,.077])me(e.ironB,c,v+A-.006,v+A+.006,$-.006,$+.006,M,M+.245);me(e.pane,c,v-.074,v+.074,-.074,.074,M,M+.245),me(e.ironB,c,v-.09,v+.09,-.09,.09,M-.012,M+.01),Oe.push(qt([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],k,M+.245,P)),Oe.push(qt([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],k,M-.07,P))}{const v=le(c,-.3,de+.3),M=le(c,-.3,-de-.3),k=M[0]-v[0],P=M[1]-v[1],A=Math.hypot(k,P),$=[k/A,P/A];jt(e,{p:v,d:$,n:[$[1],-$[0]],len:A,H:m})}const S=De,U=6.05;me(e.stucco,S,0,Le,-ze-.3,-ze,0,U),me(e.stucco,S,0,Le,ze,ze+.3,0,U),me(e.painted,S,0,Le,-ze,ze,lt,lt+.25),me(e.stucco,S,0,Le,-ze-.3,ze+.3,U-.2,U);for(let v=1.2;v<Le;v+=1.9)me(e.timberDark,S,v,v+.14,-ze,ze,lt-.16,lt);Y.push(Ct(S,-.3,ze+.3,0,U,ze-.1,2.05,.3)),Y.push(Ct(S,Le-.3,ze+.3,0,U,1.1,1.85,.3));{const[v,M]=le(S,3.4,0);Hs(e,v,M,S.ax,S.az,lt-.98,lt,a),r.push({x:v,y:lt-.72,z:M,hanging:!0});const k=le(S,-.3,-ze-.3),P=le(S,-.3,ze+.3),A=P[0]-k[0],$=P[1]-k[1],Q=Math.hypot(A,$),H=[A/Q,$/Q];jt(e,{p:k,d:H,n:[H[1],-H[0]],len:Q,H:U});const d=le(S,1.6,ze-.01);i.push({x:d[0],y:1.95,z:d[1],nx:-S.cx,nz:-S.cz,text:"CALLE MIGUEL",w:.8});for(const[p,T]of[[2.4,-ze],[5.6,ze]]){const F=Math.sign(T),L=le(S,0,T),X=le(S,Le,T),E=F>0,N=E?[S.ax,S.az]:[-S.ax,-S.az],B={p:E?L:X,d:N,n:[N[1],-N[0]]};$0(e,mt(B),E?p:Le-p,1,We(Math.round(p*10)))}}{const v=He.find(F=>F.id==="miguel-inner"),M=v.pts[v.pts.length-2],k=v.pts[v.pts.length-1],P={ox:M[0],oz:M[1],ax:(k[0]-M[0])/Math.hypot(k[0]-M[0],k[1]-M[1]),az:(k[1]-M[1])/Math.hypot(k[0]-M[0],k[1]-M[1]),cx:0,cz:0};P.cx=-P.az,P.cz=P.ax;const A=Math.hypot(k[0]-M[0],k[1]-M[1]);Y.push(Ct(P,A-.6,2.6,0,3.6,.85,2,.35)),me(e.timberDark,P,A+.4,A+.45,-1,1,0,3),me(e.stucco,P,A-.25,A+.45,-1,-.85,0,3),me(e.stucco,P,A-.25,A+.45,.85,1,0,3);const $=le(P,A-.6,2.6),Q=le(P,A-.6,-2.6),H=Q[0]-$[0],d=Q[1]-$[1],p=Math.hypot(H,d),T=[H/p,d/p];jt(e,{p:$,d:T,n:[T[1],-T[0]],len:p,H:3.6})}const se=(v,M)=>N0(h,v,M),pe=(v,M)=>Ne(Fe[1],v,M,.35)||Ne(Fe[2],v,M,.35)||Ne(Fe[3],v,M,.35)||Ne(Fe[0],v,M,.1);for(const v of He){let M=0;for(let k=0;k+1<v.pts.length;k++){const P=v.pts[k],A=v.pts[k+1],$=Math.hypot(A[0]-P[0],A[1]-P[1]),Q=[(A[0]-P[0])/$,(A[1]-P[1])/$];for(const H of[-1,1]){const d=[-Q[1]*H,Q[0]*H],p=.3;let T=null,F=null;const L=E=>{if(T===null)return;const N=T,B=E,O=P[0]+Q[0]*((N+B)/2)+d[0]*(v.hw+.06),Z=P[1]+Q[1]*((N+B)/2)+d[1]*(v.hw+.06);e.painted.obox(O,Z,Q[0],Q[1],B-N,.12,0,.2),T=null},X=E=>{if(F===null)return;const N=F,B=E;if(B-N>.5){const O=v.front+.13,Z=P[0]+Q[0]*((N+B)/2)+d[0]*O,ne=P[1]+Q[1]*((N+B)/2)+d[1]*O,re=1.85;e.stucco.obox(Z,ne,Q[0],Q[1],B-N,.26,-.02,re),e.painted.obox(Z,ne,Q[0],Q[1],B-N+.02,.32,re,re+.06),e.painted.obox(Z,ne,Q[0],Q[1],B-N,.2,re+.06,re+.12);const ue=[P[0]+Q[0]*N+d[0]*v.front,P[1]+Q[1]*N+d[1]*v.front],J=[P[0]+Q[0]*B+d[0]*v.front,P[1]+Q[1]*B+d[1]*v.front];n.push({p:ue,q:J,n:[-d[0],-d[1]],top:re+.1})}F=null};for(let E=0;E<$;E+=p){const N=E+p/2,B=P[0]+Q[0]*N+d[0]*(v.hw+.06),O=P[1]+Q[1]*N+d[1]*(v.hw+.06);let Z=!se(B,O)&&!pe(B,O);for(const ke of He)ke!==v&&dt(ke,B,O).d<ke.hw+.1&&(Z=!1);for(const ke of Fe)Ne(ke,B,O,.05)&&(Z=!1);B>oe.x0&&B<oe.x1&&O>oe.z0&&O<oe.z1&&(Z=!1),Z&&T===null&&(T=E),Z||L(E);const ne=P[0]+Q[0]*N+d[0]*(v.front+.15),re=P[1]+Q[1]*N+d[1]*(v.front+.15);let ue=!se(ne,re)&&!pe(ne,re)&&!o0(ne,re,.3);for(const ke of He)ke!==v&&dt(ke,ne,re).d<ke.front+.05&&(ue=!1);Math.hypot(ne+145.08,re-52.69)<3.3&&(ue=!1),ue&&F===null&&(F=E),ue||X(E);const J=(v.hw+.15+v.front)/2,ie=P[0]+Q[0]*N+d[0]*J,be=P[1]+Q[1]*N+d[1]*J;Z&&!se(ie,be)&&!o0(ie,be,.1)&&Math.round(N/p)%2===0&&s.push({x:ie,z:be,nx:d[0],nz:d[1],width:v.front-v.hw-.2,lane:v.id,s:M+N})}L($),X($)}M+=$}}e.painted.obox((oe.x0+oe.x1)/2,oe.z1+.1,1,0,oe.x1-oe.x0,.2,0,.5);const ae=(v,M,k=!0,P="")=>{if(!v.vertexCount)return;const A=new ge(v.build(),M);A.castShadow=k,A.receiveShadow=!0,A.name=P,t.add(A)};ae(e.stucco,o.stucco,!0,"stucco"),ae(e.painted,o.painted,!0,"painted"),ae(e.glass,o.glass,!1,"glass"),ae(e.timber,o.timber,!0,"timber"),ae(e.timberDark,o.timberDark,!0,"timberDark"),ae(e.ironG,o.ironGreen,!0,"ironG"),ae(e.ironB,o.ironBlack,!0,"ironB"),ae(e.terra,o.terracotta,!0,"terra"),ae(e.eaveClay,o.pot,!0,"eave-course"),ae(e.roof,o.roof,!0,"roof"),ae(e.soffit,o.painted,!1,"soffit"),ae(e.lantern,o.lanternPane,!1,"lantern"),ae(e.pane,o.lanternPane,!1,"lantern-panes");{const v=new u0(.032,12,8);for(const M of a){const k=new ge(v,o.bulb);k.position.set(M.x,M.y,M.z),k.scale.set(1,1.35,1),t.add(k)}}if(Oe.length){const v=new ge(yt(Oe),o.ironBlack);v.castShadow=!0,v.receiveShadow=!0,v.name="lantern-iron",t.add(v)}if(Ot.length){const v=new ge(yt(Ot),o.terracotta);v.castShadow=!0,v.receiveShadow=!0,v.name="tile-mouths",t.add(v)}ae(e.ceramic,o.ceramicBlue,!1,"ceramic"),ae(e.awning,o.awning,!0,"awnings"),ae(e.shutterG,o.timberGreen,!0,"shutters-green"),ae(e.coir,o.coir,!1,"doormats"),ae(e.hose,o.hose,!0,"hose"),ae(e.rubber,o.rubber,!1,"rubber");for(const[v,M]of Y.entries()){const k=new ge(M,v<2?o.painted:o.stucco);k.castShadow=!0,k.receiveShadow=!0,t.add(k)}{const[v,M]=le(xe,Ve/2,0),[k,P]=le(De,Le/2,0),A=Q=>Math.min(Math.hypot(Q[0]-v,Q[1]-M),Math.hypot(Q[0]-k,Q[1]-P)),$=a0.slice().sort((Q,H)=>A(Q)-A(H)).slice(0,24);ee.uStains.value.forEach((Q,H)=>$[H]?Q.set($[H][0],$[H][1],$[H][2],$[H][3]):Q.set(0,0,0,0))}return{group:t,masses:h,lanterns:r,climbers:n,beds:s,signs:i,bulbs:a}}function ea(){return{stucco:P0(),stuccoWarm:P0(new te(1,.97,.92),"stuccoWarm"),painted:Ms(),glass:Ds(),timber:Ut(new te(.3,.15,.07),"timber"),timberDark:Ut(new te(.16,.085,.045),"timberDark"),timberBench:Ut(new te(.11,.07,.045),"timberBench"),ironGreen:C0(new te(.035,.085,.055),"ironGreen"),ironBlack:C0(new te(.018,.018,.02),"ironBlack"),terracotta:Ps(),rubber:Cs(),roof:Ts(),leaves:Zt("leaves",.72),bracts:Zt("bracts",.6),fronds:Zt("fronds",.5),bark:T0(),palmBark:T0(new te(.24,.19,.13),"palmbark"),pot:qs(),ceramicBlue:t0(null,new te(.55,.62,.78),"ceramicBlue"),ceramicWhite:t0(null,new te(.8,.8,.76),"ceramicWhite"),coping:Gs(),steel:Fs(),water:Es(),poolTile:Ls(),fenceGlass:As(),awning:Rs(),lantern:D0(7),lanternPane:Ns(),bulb:D0(55),foliageCore:ct(new te(.045,.1,.035),"foliagecore"),lawn:ct(new te(.05,.11,.03),"lawncolour"),cushion:ct(new te(.72,.68,.6),"cushion"),lounger:ct(new te(.75,.74,.72),"loungerframe"),lifeRing:ct(new te(.75,.12,.06),"lifering"),lifeRingWhite:ct(new te(.8,.8,.78),"liferingw"),soil:ct(new te(.12,.08,.05),"soil"),timberGreen:Ut(new te(.035,.11,.06),"timberGreen"),coir:_s(),hose:ct(new te(.03,.22,.06),"hose"),soilMound:Is()}}function ta(o){const t=new vt;t.name="north-pool";const e=160,a=new Se,r=new Se,[n,s]=et,i=[];for(let z=0;z<=e;z++){const _=z/e*Math.PI*2,j=k0(_);i.push({x:Math.cos(_),z:Math.sin(_),nx:Math.cos(_),nz:Math.sin(_),r:j})}let u=0;const l=.065,h=-.04;for(let z=0;z<e;z++){const _=i[z],j=i[z+1],G=n+_.x*_.r,S=s+_.z*_.r,U=n+j.x*j.r,se=s+j.z*j.r,pe=Math.hypot(U-G,se-S),ae=(se-S)/pe,v=-(U-G)/pe,M=ae*_.x+v*_.z>0?1:-1,k=ae*M,P=v*M,A=.38,$=[G+k*h,l,S+P*h],Q=[U+k*h,l,se+P*h],H=[G+k*A,l,S+P*A],d=[U+k*A,l,se+P*A];a.quadUV($,H,d,Q,[u,0],[u,A],[u+pe,A],[u+pe,0]),a.quad([d[0],0,d[2]],[H[0],0,H[2]],[H[0],l,H[2]],[d[0],l,d[2]]);const p=[G+k*(h+.02),l-.05,S+P*(h+.02)],T=[U+k*(h+.02),l-.05,se+P*(h+.02)];a.quad(p,T,Q,$);const F=[G,l-.06,S],L=[U,l-.06,se];a.quad(F,L,T,p),r.quadUV([G,gt-.4,S],[U,gt-.4,se],L,F,[u,gt-.4],[u+pe,gt-.4],[u+pe,l-.06],[u,l-.06]),u+=pe}const f=new ge(a.build(),o.coping);f.receiveShadow=!0,f.castShadow=!0,t.add(f);const c=new ge(r.build(),o.poolTile);c.receiveShadow=!0,t.add(c);{const z=[n,gt,s],_=[0,0],j=[];for(let se=0;se<=e;se++){const pe=i[se];z.push(n+pe.x*(pe.r+.01),gt,s+pe.z*(pe.r+.01)),_.push(pe.x,pe.z)}for(let se=1;se<=e;se++)j.push(0,se+1,se);const G=new Ke;G.setAttribute("position",new Ce(z,3)),G.setAttribute("uv",new Ce(_,2)),G.setIndex(j),G.computeVertexNormals();const S=G.getAttribute("normal");for(let se=0;se<S.count;se++)S.setXYZ(se,0,1,0);const U=new ge(G,o.water);U.receiveShadow=!0,U.name="water",t.add(U)}const m=[];for(const[z,_]of[[-177.88,22.53],[-172.62,16.88]]){const j=Math.atan2(_-s,z-n),G=k0(j),S=Math.cos(j),U=Math.sin(j),se=n+S*G,pe=s+U*G,ae=-U,v=S;for(const M of[-.25,.25]){const k=se+ae*M,P=pe+v*M,A=new Mo([new ve(k+S*.42,.06,P+U*.42),new ve(k+S*.4,.75,P+U*.4),new ve(k+S*.18,.95,P+U*.18),new ve(k-S*.08,.7,P-U*.08),new ve(k-S*.14,-.1,P-U*.14),new ve(k-S*.14,-1,P-U*.14)]);m.push(new ko(A,40,.021,8,!1))}for(const M of[-.45,-.75]){const k=new St(.5,.025,.08);k.rotateY(-Math.atan2(v,ae)),k.translate(se-S*.16,M,pe-U*.16),m.push(k)}}const g=[],R=new Se,q=[],b=nt,I=[[b.x0,b.z0,b.x1,b.z0],[b.x1,b.z0,b.x1,b.gate[0]],[b.x1,b.gate[1],b.x1,b.z1],[b.x1,b.z1,b.x0,b.z1],[b.x0,b.z1,b.x0,b.z0]];for(const[z,_,j,G]of I){g.push([z,_,j,G]);const S=Math.hypot(j-z,G-_),U=Math.max(1,Math.round(S/1.2));for(let se=0;se<U;se++){const pe=se/U+.006,ae=(se+1)/U-.006,v=z+(j-z)*pe,M=_+(G-_)*pe,k=z+(j-z)*ae,P=_+(G-_)*ae;R.quadUV([v,.06,M],[k,.06,P],[k,1.08,P],[v,1.08,M],[0,0],[1,0],[1,1],[0,1]);const A=(k-v)/Math.hypot(k-v,P-M),$=(P-M)/Math.hypot(k-v,P-M);for(const[Q,H,d]of[[v,M,-1],[k,P,1]]){const p=new Je(.022,.026,1.12,10);p.translate(Q+A*d*.012,.56,H+$*d*.012),q.push(p);const T=new Je(.045,.05,.03,12);T.translate(Q+A*d*.012,.015,H+$*d*.012),q.push(T);for(const F of[.25,.85]){const L=new St(.06,.07,.035);L.rotateY(-Math.atan2($,A)),L.translate(Q-A*d*.01,F,H-$*d*.01),q.push(L)}}}}const Y=new ge(R.build(),o.fenceGlass);Y.renderOrder=10,t.add(Y);const K=new ge(yt([...m,...q]),o.steel);K.castShadow=!0,K.receiveShadow=!0,t.add(K);const C=[],he=new Se,ye=new Se;for(const z of[-183,-180.6,-178.2,-175.8]){for(const[U,se]of[[-.3,-.9],[.3,-.9],[-.3,.9],[.3,.9]])he.box(z+U-.02,0,27.35+se-.02,z+U+.02,.3,27.35+se+.02);he.box(z-.34,.3,27.35-.95,z+.34,.34,27.35+.95),ye.box(z-.31,.34,27.35-.35,z+.31,.4,27.35+.92);const j=new Se;j.box(-.31,0,-.03,.31,.62,.03);const G=j.build();G.rotateX(-.75),G.translate(z,.36,27.35-.4);const S=new ge(G,o.cushion);S.castShadow=!0,S.receiveShadow=!0,t.add(S),C.push({x:z,z:27.35-.5,r:.45},{x:z,z:27.35+.5,r:.45})}const x=new ge(he.build(),o.lounger);x.castShadow=!0,x.receiveShadow=!0,t.add(x);const W=new ge(ye.build(),o.cushion);W.castShadow=!0,W.receiveShadow=!0,t.add(W);for(const[z,_,j]of[[-181.36,b.z0-.04,0],[b.x1+.04,16.4,Math.PI/2],[-178.35,b.z1+.04,0]])for(let G=0;G<8;G++){const S=new e0(.28,.055,8,8,Math.PI/4);S.rotateZ(G*Math.PI/4),S.rotateY(j),S.translate(z,.78,_);const U=new ge(S,G%2?o.lifeRing:o.lifeRingWhite);U.castShadow=!0,t.add(U)}{const z=[],_=[];for(const[S,U,se]of[[-169.4,14.2,1.25],[-169.2,24.6,1.35]]){const pe=new Po(se,.42,8,1,!0);pe.translate(S,2.38,U),z.push(pe);const ae=new Je(se*.98,se,.12,8,1,!0);ae.translate(S,2.12,U),z.push(ae);const v=new Je(.025,.025,2.6,8);v.translate(S,1.3,U),_.push(v);const M=new Je(.42,.42,.04,20);M.translate(S,.72,U),_.push(M);const k=new Je(.035,.05,.7,8);k.translate(S,.35,U),_.push(k),C.push({x:S,z:U,r:.5})}const j=new ge(yt(z),o.cushion);j.material.side=zt,j.castShadow=!0,j.receiveShadow=!0,t.add(j);const G=new ge(yt(_),o.lounger);G.castShadow=!0,G.receiveShadow=!0,t.add(G)}{const z=new Se;z.box(-184.55,0,27.2,-184.05,.55,27.9);const _=new ge(z.build(),o.painted);_.castShadow=!0,_.receiveShadow=!0,t.add(_),C.push({x:-184.3,z:27.55,r:.45})}return{group:t,fence:g,obstacles:C}}function oa(o,t){const a=Math.max(96,Math.round(512/t*.22)),r=document.createElement("canvas");r.width=512,r.height=a;const n=r.getContext("2d");n.fillStyle="#e9e6dc",n.fillRect(0,0,512,a);const s=Math.max(1,Math.round(t/.15));n.strokeStyle="rgba(120,120,110,0.55)",n.lineWidth=2;for(let u=1;u<s;u++)n.beginPath(),n.moveTo(u/s*512,0),n.lineTo(u/s*512,a),n.stroke();if(n.strokeStyle="#1d3f8f",n.lineWidth=a*.06,n.strokeRect(a*.07,a*.07,512-a*.14,a-a*.14),n.fillStyle="#1d3f8f",n.font="600 "+Math.round(a*.5)+"px Georgia, 'Times New Roman', serif",n.textAlign="center",n.textBaseline="middle",n.fillText(o,512/2,a*.54,512*.86),o==="CALLE ELENA 18 36"){n.clearRect(0,0,512,a);let u=0;for(const l of o.split(" ")){const h=l.length*34;n.fillStyle="#14181e",n.fillRect(u,15,h,66),n.fillStyle="#faf9ed",n.font="bold 44px Georgia, serif",n.fillText(l,u+h/2,50,h-6),u+=h+12}}const i=new Co(r);return i.colorSpace=To,i.anisotropy=4,i}function Tt(o,t=18){return new H0(o.map(([e,a])=>new _e(e,a)),t)}function sa(o,t){const e=new vt;e.name="props";const a=[],r=[];for(const h of t.signs){const f=h.text.length<=3?.18:.22,c=new Y0(h.w,f),m=t0(oa(h.text,h.w),new te(.8,.8,.76),"sign-"+h.text.replace(/\s/g,"")),g=new ge(c,m);g.position.set(h.x+h.nx*.012,h.y,h.z+h.nz*.012),g.lookAt(h.x+h.nx,h.y,h.z+h.nz),e.add(g)}const n=Tt([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),s=Tt([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),i=Tt([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),u=Tt([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),l=(h,f,c,m,g="none",R=!1)=>{const q=new ge(R?i:m?n:s,R?o.ceramicBlue:o.pot);q.position.set(h,f+.03,c);const b=new ge(u,o.pot);b.position.set(h,f,c),b.scale.setScalar(m?1:.7),b.receiveShadow=!0,e.add(b),q.rotation.y=h*3.1,q.castShadow=!0,q.receiveShadow=!0,e.add(q);const I=m?.5:R?.55:.31;a.push({x:h,y:f+I+(m?.45:.26),z:c,r:m?.48:.28,n:m?520:180,flower:g}),r.push({x:h,z:c,r:m?.38:.25})};for(const h of[-1,1]){const[f,c]=le(xe,8.25,h);l(f,fe,c,!0)}for(const[h,f]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[c,m]=le(xe,h,f);l(c,fe,m,!1);for(let g=0;g<3;g++){const[R,q]=le(xe,h+.24*g,f);a.push({x:R,y:fe+.81+g*.23+(f>0?.12:0),z:q,r:.34+.03*g,n:235})}}for(const[h,f,c]of[[1,-ze+.35,!0],[6.4,ze-.35,!0],[5.6,-ze+.3,!1]]){const[m,g]=le(De,h,f);l(m,0,g,c,"none",!c)}for(const[h,f]of[[-153.15,60.55],[-151.45,59.49],[-150.6,46.7],[-158.6,26.6],[-146,47.6]])l(h,0,f,!1,"red");{const h=new Se,[f,c]=le(De,3.9,ze-.28),m=De.ax,g=De.az;h.obox(f,c,m,g,1.5,.42,.42,.46),h.obox(f-De.cx*0,c,m,g,1.5,.05,.75,.88);for(const q of[-.65,.65])h.obox(f+m*q,c+g*q,m,g,.06,.4,0,.42),h.obox(f+m*q+De.cx*.17,c+g*q+De.cz*.17,m,g,.05,.05,.42,.9);const R=new ge(h.build(),o.timberBench);R.castShadow=!0,R.receiveShadow=!0,e.add(R),r.push({x:f+m*.5,z:c+g*.5,r:.35},{x:f-m*.5,z:c-g*.5,r:.35})}{const h=new Se;h.obox(-149.6,54.9,.859,-.512,1,.14,-.01,.006),h.obox(-143.4,51.7,.859,-.512,.7,.12,-.01,.006);const f=new ge(h.build(),o.rubber);f.receiveShadow=!0,e.add(f)}{const h=new Se,f=new Se,c=-153.67,m=57.81,g=.526,R=.85;for(let I=0;I<4;I++){const Y=2.4+I*.36,K=I===3?7.5:Y+.36,C=(I+1)*.15,he=c+g*((Y+K)/2),ye=m+R*((Y+K)/2);h.obox(he,ye,g,R,K-Y,1.5,0,C-.02),f.obox(he+g*.02,ye+R*.02,g,R,K-Y-.04,1.5,C-.02,C),h.obox(c+g*(Y+.02),m+R*(Y+.02),g,R,.04,1.5,C-.03,C+.003)}const q=new ge(h.build(),o.painted);q.castShadow=!0,q.receiveShadow=!0,e.add(q);const b=new ge(f.build(),o.terracotta);b.castShadow=!0,b.receiveShadow=!0,e.add(b)}{const h=(f,c,m,g,R,q)=>{const b=new vt,I=new ge(new Je(.012,.012,1.3,8),o.timber);I.position.y=.75;const Y=new ge(new St(.32,.05,.05),o.timberDark);Y.position.y=.12;const K=new ge(new St(.3,.1,.045),o.coir);K.position.y=.05,b.add(I,Y,K),b.position.set(f-g*.18,m,c-R*.18),b.rotation.set(0,q,0,"YXZ"),b.rotateX(-.2),b.traverse(C=>{C.castShadow=!0,C.receiveShadow=!0}),e.add(b)};{const[f,c]=le(De,6.95,-ze+.02);h(f,c,0,De.cx,De.cz,Math.atan2(De.ax,De.az));const m=Tt([[0,0],[.16,0],[.2,.03],[.19,.035],[.15,.01],[0,.01]],20),[g,R]=le(De,2.9,ze-.25);for(let q=0;q<4;q++){const b=new ge(m,o.pot);b.position.set(g,q*.022,R),b.castShadow=!0,e.add(b)}}}return{group:e,balls:a,obstacles:r}}const aa=`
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
}`,na=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function ra(o){const t=new vt;t.name="motes";const e=[];for(const r of o){const n=new Float32Array(r.n*3),s=new Float32Array(r.n*4);for(let g=0;g<r.n;g++)s[g*4]=Math.random(),s[g*4+1]=Math.random(),s[g*4+2]=Math.random(),s[g*4+3]=Math.random();const i=new Ke;i.setAttribute("position",new g0(n,3)),i.setAttribute("aSeed",new g0(s,4));const u=r.a1-r.a0,l=r.c1-r.c0,h=new l0({vertexShader:aa,fragmentShader:na,uniforms:{uTime:ee.uTime,uSunColor:ee.uSunColor,tShadow:{value:null},uShadowMat:{value:new tt},uBoxMin:{value:new ve(0,r.y0,0)},uBoxSize:{value:new ve(u,r.y1-r.y0,l)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:Do,depthWrite:!1,transparent:!0}),f=new Ao(i,h);f.frustumCulled=!1;const[c,m]=le(r.f,r.a0,r.c0);f.matrixAutoUpdate=!1,f.matrix.makeBasis(new ve(r.f.ax,0,r.f.az),new ve(0,1,0),new ve(r.f.cx,0,r.f.cz)),f.matrix.setPosition(c,0,m),f.renderOrder=20,t.add(f),e.push(h)}return{group:t,bind:(r,n)=>{const s=r.shadow.map;for(const i of e)i.uniforms.tShadow.value=s?s.texture:null,i.uniforms.uShadowMat.value.copy(r.shadow.matrix),i.uniforms.uPx.value=n,i.uniforms.uBias.value=Math.abs(r.shadow.bias)*1.5+3e-4,i.visible=!!s}}}const xt=[];async function ia(o,t,e){const a=new vt;a.name="world";const r=ea(),n=()=>new Promise(x=>setTimeout(x,0));t(.05,"Laying the terracotta");const s=()=>new Ye,i={uLaneA:{value:Array.from({length:8},s)},uLaneB:{value:Array.from({length:8},s)},uRectA:{value:Array.from({length:8},s)},uRectB:{value:Array.from({length:8},s)},uRectC:{value:Array.from({length:8},s)},uMatA:{value:Array.from({length:4},s)},uPool:{value:Array.from({length:5},s)},uDeck:{value:new Ye(oe.x0,oe.x1,oe.z0,oe.z1)},uFence:{value:new Ye(nt.x0,nt.x1,nt.z0,nt.z1)}};let u=0;for(const x of He){let W=0;for(let z=0;z+1<x.pts.length&&u<8;z++){const _=x.pts[z],j=x.pts[z+1];i.uLaneA.value[u].set(_[0],_[1],j[0],j[1]),i.uLaneB.value[u].set(x.hw,x.front,W,x.kind),W+=Math.hypot(j[0]-_[0],j[1]-_[1]),u++}}Fe.forEach((x,W)=>{i.uRectA.value[W].set(x.f.ox,x.f.oz,x.f.ax,x.f.az),i.uRectB.value[W].set(x.a0,x.a1,x.c0,x.c1),i.uRectC.value[W].set(x.kind,x.y,0,0)}),xt.length=0;{const{along:x,across:W}=Ue.pebbleMat,[z,_]=le(xe,(x[0]+x[1])/2,(W[0]+W[1])/2);xt.push([z,_,(x[1]-x[0])/2,Math.atan2(xe.az,xe.ax)]);const[j,G]=le(De,4.9,0);xt.push([j,G,.8,Math.atan2(De.az,De.ax)])}xt.forEach((x,W)=>i.uMatA.value[W].set(x[0],x[1],x[2],x[3])),v0.forEach(([x,W,z],_)=>i.uPool.value[_].set(et[0]+x,et[1]+W,z,0));const l=ks(i),h=new ge(new Y0(170,170).rotateX(-Math.PI/2),l);h.position.set(-160,0,50),h.receiveShadow=!0,h.name="ground",a.add(h);{const x=new Ke,W=[[1,Ve,-de,.12],[Ue.level.rampLength,Ve,.12,de],[Ve,Pe.a1,-Pe.hw,Pe.hw],[Ge.a0,Ge.a1+.3,-1.7,Ge.hw]],z=[],_=[];for(const[S,U,se,pe]of W){const ae=z.length/3;for(const[v,M]of[[S,se],[U,se],[U,pe],[S,pe]]){const[k,P]=le(xe,v,M);z.push(k,fe,P)}_.push(ae,ae+2,ae+1,ae,ae+3,ae+2)}if(x.setAttribute("position",new Ce(z,3)),x.setAttribute("normal",new Ce(z.map((S,U)=>U%3===1?1:0),3)),x.setAttribute("uv",new Ce(new Array(z.length/3*2).fill(0),2)),x.setIndex(_),x.computeVertexNormals(),x.getAttribute("normal").getY(0)<0){for(let S=0;S<_.length;S+=3)[_[S+1],_[S+2]]=[_[S+2],_[S+1]];x.setIndex(_),x.computeVertexNormals()}const G=new ge(x,l);G.receiveShadow=!0,a.add(G)}await n(),t(.2,"Raising the walls");const f=Js(r);a.add(f.group),await n(),t(.45,"Filling the north pool");const c=ta(r);a.add(c.group);const m=sa(r,f);a.add(m.group),await n();const g=[...c.obstacles,...m.obstacles],R=(x,W)=>{const[z,_]=Gt(xe,x,W);if(z>=Pe.a1-.34&&z<=Ge.a1&&Math.abs(_)<Ge.hw)return!1;const j=z>Ve-.55?1.15:de;let G=z>=-1.38&&z<Pe.a1-.34&&Math.abs(_)<j-.22;if(z>=0&&z<Pe.a1&&Math.abs(_)<de&&!G)return!1;for(const S of He){const U=dt(S,x,W);U.d<=S.hw-.05&&U.s>=S.walk[0]&&U.s<=S.walk[1]&&(G=!0)}if(!G)for(const S of Fe)Ne(S,x,W,-.22)&&(G=!0);if(!G&&x>oe.x0+.25&&x<oe.x1&&W>oe.z0+.25&&W<oe.z1-.25&&(G=!0),!G||xs(x,W,.45))return!1;for(const S of g)if(Math.hypot(x-S.x,W-S.z)<S.r+.2)return!1;for(const[S,U,se,pe]of c.fence){const ae=se-S,v=pe-U,M=ae*ae+v*v,k=Math.max(0,Math.min(1,((x-S)*ae+(W-U)*v)/M));if(Math.hypot(x-(S+ae*k),W-(U+v*k))<.28)return!1}return!0};t(.6,"Training the bougainvillea");const q=Ws(r,f,e.foliageDensity,(x,W,z)=>o0(x,W,z),m.balls);a.add(q.group);for(const x of q.obstacles)g.push(x);await n();const b=[];for(const x of f.lanterns.filter(W=>W.hanging)){const W=new Ro(16761993,1.3,6.5,2);W.position.set(x.x,x.y-.9,x.z),W.castShadow=!1,a.add(W),b.push(W)}const I=[];{const[x,W]=le(xe,Ve/2,0);I.push([x,W,xe.ax,xe.az,Ve/2,de,Rt,2.4]);const[z,_]=le(De,Le/2,0);I.push([z,_,De.ax,De.az,Le/2,ze,lt,2.2])}I.forEach((x,W)=>{ee.uCoverA.value[W].set(x[0],x[1],x[2],x[3]),ee.uCoverB.value[W].set(x[4],x[5],x[6],x[7])});const Y=I.map(x=>({cx:x[0],cz:x[1],ax:x[2],az:x[3],halfLen:x[4]+1.2,halfWidth:x[5]+.2,height:x[6]+.2,density:.2}));{const x=Pe.a0,W=Ge.a1,[z,_]=le(xe,(x+W)/2,0);Y.push({cx:z,cz:_,ax:xe.ax,az:xe.az,halfLen:(W-x)/2,halfWidth:Pe.hw+.2,height:3.6,density:.18})}const K=(x,W)=>{for(const z of I){const _=x-z[0],j=W-z[1],G=_*z[2]+j*z[3],S=-_*z[3]+j*z[2];if(Math.abs(G)<z[4]&&Math.abs(S)<z[5]+.1)return Math.min(1,(z[4]-Math.abs(G))/2)}return 0},C=(x,W)=>{for(const j of xt){const G=x-j[0],S=W-j[1],U=Math.cos(j[3]),se=Math.sin(j[3]);if(Math.abs(U*G+se*S)<j[2]&&Math.abs(-se*G+U*S)<(j===xt[0]?.6:j[2]*.86))return"pebble"}const[z,_]=Gt(xe,x,W);if(z>0&&z<1.65&&_>.12&&_<de)return"rubber";for(const j of Fe)if(Ne(j,x,W)&&j.kind===2)return"glaze";if(x>oe.x0&&x<oe.x1&&W>oe.z0&&W<oe.z1)return"deck";for(const j of He)if(dt(j,x,W).d<j.hw&&j.kind===2)return"glaze";return"tile"},he=ra([{f:xe,a0:.2,a1:Ve,c0:-de+.05,c1:de-.05,y0:fe+.1,y1:Rt-.1,n:1400},{f:xe,a0:Ve,a1:Ge.a1,c0:-1.7,c1:Ge.hw,y0:fe+.1,y1:3.3,n:1600}]);a.add(he.group),o.add(a),t(1,"Ready");const ye=[...q.emitters,{x:et[0],z:et[1],kind:"pool"}];return{group:a,mats:r,arch:f,walkable:R,groundY:ys,surfaceAt:C,coverAt:K,airs:Y,lights:b,emitters:ye,poolCentre:et,motes:he}}class ca{constructor(t){D(this,"x",0);D(this,"z",0);D(this,"yaw",0);D(this,"pitch",0);D(this,"eye",1.62);D(this,"y",0);D(this,"vx",0);D(this,"vz",0);D(this,"phase",0);D(this,"crouchT",0);D(this,"yawVel",0);D(this,"dip",0);D(this,"lastGround",0);D(this,"onStep",null);D(this,"speed",0);this.env=t}teleport(t,e,a,r,n){this.x=t,this.z=e,this.yaw=a*Math.PI/180,this.pitch=r*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(t,e),this.y=n!==void 0?n-this.eye:this.lastGround}update(t,e,a){var Y;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(t,.001)*.15;const r=e.crouch?1:0;this.crouchT+=(r-this.crouchT)*Math.min(1,t*8);const n=e.crouch?.75:e.run?2.7:1.4,s=Math.sin(this.yaw),i=-Math.cos(this.yaw),u=Math.cos(this.yaw),l=Math.sin(this.yaw);let h=s*e.move.y+u*e.move.x,f=i*e.move.y+l*e.move.x;const c=Math.hypot(h,f);c>1&&(h/=c,f/=c);const m=h*n,g=f*n,R=c>.01?7:9;this.vx+=(m-this.vx)*Math.min(1,t*R),this.vz+=(g-this.vz)*Math.min(1,t*R);const q=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*t/.08));for(let K=0;K<q;K++){const C=this.vx*t/q,he=this.vz*t/q,ye=this.x+C,x=this.z+he;this.env.walkable(ye,x)?(this.x=ye,this.z=x):this.env.walkable(ye,this.z)?(this.x=ye,this.vz*=.5):this.env.walkable(this.x,x)?(this.z=x,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}this.speed=Math.hypot(this.vx,this.vz);const b=this.env.groundY(this.x,this.z);Math.abs(b-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=b,this.y+=(b-this.y)*Math.min(1,t*10),this.dip*=Math.exp(-t*7);const I=this.phase;this.phase+=this.speed*t*(e.run?2.15:2.6),Math.floor(I/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((Y=this.onStep)==null||Y.call(this,this.speed))}apply(t,e,a){const r=this.eye-(this.eye-1.05)*this.crouchT,n=e,s=Math.min(1,this.speed/2.7),i=Math.abs(Math.sin(this.phase))*(.022+.03*s)*n*Math.min(1,this.speed/.6),u=Math.sin(this.phase)*.012*n*Math.min(1,this.speed/.6),l=Math.sin(a*1.6)*.004*n,h=Math.cos(this.yaw),f=Math.sin(this.yaw);t.position.set(this.x+h*u,this.y+r+i+l-this.dip*n,this.z+f*u),t.rotation.order="YXZ";const c=qo.clamp(-this.yawVel*.012,-.05,.05)*n+Math.sin(this.phase*.5)*.004*n*s;t.rotation.set(this.pitch+Math.sin(a*.9)*.002*n,-this.yaw,c)}}function U0(o,t,e=!1){const a=Math.floor(o.sampleRate*t),r=o.createBuffer(2,a,o.sampleRate);for(let n=0;n<2;n++){const s=r.getChannelData(n);let i=0,u=0,l=0;for(let h=0;h<a;h++){const f=Math.random()*2-1;e?(i=.99765*i+f*.099,u=.963*u+f*.2965,l=.57*l+f*1.0526,s[h]=(i+u+l+f*.1848)*.18):s[h]=f}}return r}function V0(o,t,e){const a=Math.floor(o.sampleRate*t),r=o.createBuffer(2,a,o.sampleRate);for(let n=0;n<2;n++){const s=r.getChannelData(n);for(let i=0;i<a;i++){const u=i/o.sampleRate;s[i]=(Math.random()*2-1)*Math.pow(1-u/t,3)*.5}for(const i of e){const u=Math.floor((i+n*.0031)*o.sampleRate);u<a&&(s[u]+=.6*(1-i/t))}}return r}class la{constructor(t,e){D(this,"ctx",null);D(this,"master");D(this,"dry");D(this,"wetIn");D(this,"wetOut");D(this,"passageSend");D(this,"courtSend");D(this,"noise");D(this,"pink");D(this,"cicadas",[]);D(this,"poolGain");D(this,"poolPanner");D(this,"nextSwift",0);D(this,"enabled",!0);this.emitters=t,this.pool=e}start(){if(this.ctx){this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e,this.noise=U0(e,3),this.pink=U0(e,6,!0);const a=e.createBiquadFilter();a.type="highpass",a.frequency.value=36;const r=e.createDynamicsCompressor();r.threshold.value=-18,r.ratio.value=3,this.master=e.createGain(),this.master.gain.value=this.enabled?.9:0,this.master.connect(a).connect(r).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const n=e.createConvolver();n.buffer=V0(e,.75,[.009,.018,.027,.041,.055]);const s=e.createConvolver();s.buffer=V0(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(n).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(s).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(t){this.enabled=t,this.ctx&&this.master.gain.setTargetAtTime(t?.9:0,this.ctx.currentTime,.1)}loop(t,e=1){const a=this.ctx.createBufferSource();return a.buffer=t,a.loop=!0,a.playbackRate.value=e,a.loopStart=Math.random()*.5,a.start(0,Math.random()*t.duration),a}panner(t,e,a,r=3,n=1.2){const s=this.ctx.createPanner();return s.panningModel="HRTF",s.distanceModel="inverse",s.refDistance=r,s.rolloffFactor=n,s.positionX.value=t,s.positionY.value=e,s.positionZ.value=a,s}beds(){const t=this.ctx;{const r=this.loop(this.pink,1),n=t.createBiquadFilter();n.type="bandpass",n.frequency.value=1400,n.Q.value=.4;const s=t.createGain();s.gain.value=.05;const i=t.createOscillator();i.frequency.value=.07;const u=t.createGain();u.gain.value=.035,i.connect(u).connect(s.gain),i.start(),r.connect(n).connect(s).connect(this.dry)}{const r=this.loop(this.pink,.6),n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=420;const s=t.createGain();s.gain.value=.05;const i=t.createOscillator();i.frequency.value=.11;const u=t.createGain();u.gain.value=.03,i.connect(u).connect(s.gain),i.start();const l=this.panner(-150,0,260,60,.3);r.connect(n).connect(s).connect(l).connect(this.dry)}const e=this.emitters.filter(r=>r.kind==="cicada"),a=[];for(const r of e)a.every(n=>Math.hypot(n.x-r.x,n.z-r.z)>12)&&a.push(r);for(const r of a.slice(0,7)){const n=this.loop(this.noise,1),s=t.createBiquadFilter();s.type="bandpass",s.frequency.value=4200+Math.random()*2500,s.Q.value=6;const i=t.createGain();i.gain.value=0;const u=t.createOscillator();u.type="square",u.frequency.value=55+Math.random()*60;const l=t.createGain();l.gain.value=.5,u.connect(l).connect(i.gain),u.start();const h=t.createGain();h.gain.value=0;const f=this.panner(r.x,3.5,r.z,2.5,1.4);n.connect(s).connect(i).connect(h).connect(f),f.connect(this.dry),f.connect(this.wetIn),this.cicadas.push({g:h,p:f,x:r.x,z:r.z})}{const r=this.loop(this.noise,.5),n=t.createBiquadFilter();n.type="bandpass",n.frequency.value=600,n.Q.value=3,this.poolGain=t.createGain(),this.poolGain.gain.value=0;const s=t.createOscillator();s.frequency.value=.6;const i=t.createGain();i.gain.value=300,s.connect(i).connect(n.frequency),s.start(),this.poolPanner=this.panner(this.pool[0],0,this.pool[1],3,1.5),r.connect(n).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.nextSwift=t.currentTime+3}swifts(t,e){const a=this.ctx,r=3+Math.floor(Math.random()*5),n=a.currentTime,s=Math.random()*Math.PI*2;for(let i=0;i<r;i++){const u=1.2+Math.random()*1.2,l=n+Math.random()*1.2,h=this.panner(t+Math.cos(s)*30,14+Math.random()*6,e+Math.sin(s)*30,6,1);h.positionX.linearRampToValueAtTime(t-Math.cos(s)*30,l+u),h.positionZ.linearRampToValueAtTime(e-Math.sin(s)*30,l+u);for(let f=0;f<6;f++){const c=l+f*(u/6)+Math.random()*.05,m=a.createOscillator(),g=3600+Math.random()*2400;m.frequency.setValueAtTime(g,c),m.frequency.exponentialRampToValueAtTime(g*1.35,c+.07);const R=a.createOscillator();R.frequency.value=70+Math.random()*40;const q=a.createGain();q.gain.value=600,R.connect(q).connect(m.frequency);const b=a.createGain();b.gain.setValueAtTime(0,c),b.gain.linearRampToValueAtTime(.03,c+.01),b.gain.exponentialRampToValueAtTime(5e-4,c+.09),m.connect(b).connect(h),m.start(c),R.start(c),m.stop(c+.1),R.stop(c+.1)}h.connect(this.dry),h.connect(this.wetIn)}}step(t,e,a){if(!this.ctx||!this.enabled)return;const r=this.ctx,n=r.currentTime,s=r.createBufferSource();s.buffer=this.noise;const i=r.createBiquadFilter(),u=r.createBiquadFilter(),l=r.createGain(),h=(a?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);let f=.06;switch(t){case"glaze":i.type="bandpass",i.frequency.value=3200,i.Q.value=1.5,f=.09;break;case"pebble":i.type="bandpass",i.frequency.value=2200,i.Q.value=.6,f=.12;break;case"rubber":i.type="lowpass",i.frequency.value=320,i.Q.value=.7,f=.08;break;case"deck":i.type="bandpass",i.frequency.value=1500,i.Q.value=1,f=.05;break;default:i.type="bandpass",i.frequency.value=2400,i.Q.value=1.1,f=.06}if(u.type="peaking",u.frequency.value=350,u.gain.value=8,l.gain.setValueAtTime(0,n),l.gain.linearRampToValueAtTime(.32*h,n+.004),l.gain.exponentialRampToValueAtTime(.001,n+f),s.playbackRate.value=.94+Math.random()*.12,s.connect(i).connect(u).connect(l),l.connect(this.dry),l.connect(this.wetIn),s.start(n,Math.random()*2,f+.02),t==="pebble")for(let c=1;c<3;c++){const m=r.createBufferSource();m.buffer=this.noise;const g=r.createGain();g.gain.setValueAtTime(0,n+c*.025),g.gain.linearRampToValueAtTime(.12*h,n+c*.025+.003),g.gain.exponentialRampToValueAtTime(.001,n+c*.025+.04),m.connect(i),m.connect(g).connect(this.dry),m.start(n+c*.025,Math.random()*2,.05)}}update(t,e,a,r,n,s){if(!this.ctx)return;const i=this.ctx,u=i.listener,l=i.currentTime;u.positionX&&(u.positionX.setTargetAtTime(t,l,.05),u.positionY.setTargetAtTime(e,l,.05),u.positionZ.setTargetAtTime(a,l,.05),u.forwardX.setTargetAtTime(Math.sin(r),l,.05),u.forwardY.value=0,u.forwardZ.setTargetAtTime(-Math.cos(r),l,.05),u.upX.value=0,u.upY.value=1,u.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*n,l,.3),this.courtSend.gain.setTargetAtTime(.25*(1-n),l,.3),this.cicadas.forEach((f,c)=>{const m=Math.max(0,Math.sin(s*(.09+c*.013)+c*2.1));f.g.gain.setTargetAtTime(.05*m*m*(1-.6*n),l,.5)});const h=Math.hypot(t-this.pool[0],a-this.pool[1]);this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-h/14),l,.4),l>this.nextSwift&&(n<.5&&this.swifts(t,a),this.nextSwift=l+10+Math.random()*20)}}ps();const we=o=>document.getElementById(o);function Dt(o,t){we("loader-bar").style.width=Math.round(o*100)+"%",we("loader-text").textContent=t}function r0(o){const t=we("fatal");t.hidden=!1,t.innerHTML="<div><h2>The pilot cannot start</h2><p>"+o+"</p></div>",we("loader").hidden=!0}const ua=()=>new Promise(o=>requestAnimationFrame(()=>o())),Bt=h0[0];function ha(o,t){if(Ne(Fe[1],o,t)||Ne(Fe[2],o,t))return"Calle Elena · covered walkway";if(Ne(Fe[3],o,t))return"Calle Miguel · covered passage";if(o>oe.x0&&o<oe.x1&&t>oe.z0&&t<oe.z1)return"North pool";let e="",a=9;for(const r of He){const n=dt(r,o,t).d;n<a&&(a=n,e=r.name)}return e}async function fa(){const o=Io();{const y=new URLSearchParams(location.search);y.get("el")&&(bt.el=Number(y.get("el"))),y.get("az")&&(bt.az=Number(y.get("az")))}Pt&&document.body.classList.add("touch"),o.hud||document.body.classList.add("nohud");const t=we("view"),e=new M0(o.time?{time:o.time}:{});o.quality?e.value.quality=o.quality:Pt&&!localStorage.getItem("villacana-pilot-settings-v2")&&(e.value.quality=M0.defaultQuality(!0)),(o.cam||!o.hud)&&(e.value.flashlight=!1);let a;try{a=new ns(t,()=>e.value)}catch(y){r0("WebGL 2 is required. "+y.message);return}if(!a.caps.webgl2||!a.caps.halfFloat){r0("This browser lacks WebGL 2 with half-float render targets.");return}a.debug=o.debug;const r=a.renderer,n=new c0,s=new Go(62,16/9,.05,400);n.add(s),Dt(.05,"Lighting the sky");const i=new fs(r);n.add(i.dome);const u=new Fo(16777215,1);u.castShadow=!0,n.add(u,u.target),a.sun=u;const l=new Eo(16773596,0,22,.42,.55,1.6);l.position.set(.12,-.18,0),l.target.position.set(0,-.3,-4),s.add(l,l.target);let h=Bt.shafts??1;a.viewEV=Bt.ev??0;let f=b0(e.value.time);const c=()=>{f=b0(e.value.time),u.color.copy(f.colour),u.intensity=ee.uSunIntensity.value,a.sunColor.copy(f.colour).multiplyScalar(ee.uSunIntensity.value/7),a.shaftGain=(e.value.time==="golden"?3.45:1)*h,a.flare=e.value.time==="midday"?.5:1,ds(u,f.dir,pt[e.value.quality].shadowSize),r.shadowMap.needsUpdate=!0,i.refreshEnvironment(n);const y=Math.max(.1,Math.sin(f.sun.elevation*Math.PI/180)),V=ee.uSunIntensity.value*Math.pow(y,.6)*.42*(1+.9*ee.uSkyWarm.value);ee.uGroundBounce.value.setRGB(f.colour.r*.4*V,f.colour.g*.26*V,f.colour.b*.17*V)},m=pt[e.value.quality];a.setQuality(m);const g=()=>Math.min(window.devicePixelRatio||1,2),R=()=>o.w&&o.h?[o.w,o.h]:[window.innerWidth,window.innerHeight],q=()=>{const[y,V]=R();a.fit(y,V,o.w?1:g()),s.aspect=y/V,s.fov=y<V?78:62,s.updateProjectionMatrix()};q(),c(),Dt(.15,"Building Calle Elena"),await ua();const b=await ia(n,(y,V)=>Dt(.15+.7*y,V),m);a.setAirBoxes(b.airs),r.shadowMap.needsUpdate=!0;const I=new ca({walkable:b.walkable,groundY:b.groundY}),Y=new la(b.emitters,b.poolCentre),K=_o(o.cam),C=(y,V=!0)=>{I.teleport(y.x,y.z,y.yaw,y.pitch,y.y);const ce=y.time??"golden";V&&(a.viewEV=y.ev??0);const Me=y.sunEl??NaN,Te=y.sunAz??NaN,Qe=V?y.warm??0:ee.uSkyWarm.value,Et=!(Object.is(ut.el,Me)&&Object.is(ut.az,Te))||Qe!==ee.uSkyWarm.value;if(ee.uSkyWarm.value=Qe,V&&(h=y.shafts??1,a.shaftGain=(e.value.time==="golden"?3.45:1)*h,ut.el=Me,ut.az=Te),V&&(!o.time&&e.value.time!==ce||Et)){o.time||(e.value.time=ce),c();const it=document.getElementById("s-time");it&&(it.value=ce)}if(a.glareWorld=null,a.glareAmt=0,V&&y.glare){I.apply(s,0,0),s.updateMatrixWorld();const kt=new ve(y.glare[0]*2-1,y.glare[1]*2-1,.5).unproject(s).sub(s.position).normalize();a.glareWorld=s.position.clone().addScaledVector(kt,11),a.glareAmt=y.glare[2]}const Mt=we("compare");Mt.src="photos-ref/"+y.photo+".jpg"};C(K??Bt,!!K),I.apply(s,0,0),Dt(.92,"Compiling shaders"),await r.compileAsync(n,s),Dt(1,"Ready"),we("loader").hidden=!0;let he=o.autostart||!o.hud?"play":"title",x=!!K&&(!o.hud||o.autostart)&&!o.hud;const W=new Set,z={move:new _e,run:!1,crouch:!1,lookDX:0,lookDY:0};let _=!1,j=!1;const G={id:-1,x:0,y:0,cx:0,cy:0},S={id:-1,x:0,y:0};let U=!1,se=0,pe=0;const ae=.0022,v=we("hud"),M=we("panel"),k=we("title"),P=y=>{const V=we("toast");V.textContent=y,V.classList.add("show"),clearTimeout(P.h),P.h=window.setTimeout(()=>V.classList.remove("show"),1800)},A=y=>{he=y,k.hidden=y!=="title",v.hidden=y==="title"||!o.hud,M.hidden=y!=="pause",y!=="play"&&document.pointerLockElement&&document.exitPointerLock()};A(he);const $=()=>{if(!(Pt||!o.hud))try{const y=t.requestPointerLock();y&&typeof y.catch=="function"&&y.catch(()=>{})}catch{}};we("explore").addEventListener("click",()=>{Y.start(),Y.setEnabled(e.value.sound),x=!1,A("play"),$()});const Q=()=>A("pause");we("title-gear").addEventListener("click",Q),we("btn-pause").addEventListener("click",Q),we("panel-close").addEventListener("click",()=>A(k.hidden||he!=="title"?"play":"title")),we("btn-resume").addEventListener("click",()=>{Y.start(),A("play"),$()}),we("btn-restart").addEventListener("click",()=>{C(Bt),A("play"),$(),P("Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&he==="play"&&!Pt&&A("pause")}),t.addEventListener("click",()=>{he==="play"&&!document.pointerLockElement&&$()}),window.addEventListener("keydown",y=>{var V,ce;W.add(y.code),y.code==="Escape"&&(he==="pause"?(A("play"),$()):he==="play"&&A("pause")),he==="play"&&(y.code==="KeyF"&&!y.shiftKey&&(e.set("flashlight",!e.value.flashlight),P(e.value.flashlight?"Torch on":"Torch off")),y.code==="KeyF"&&y.shiftKey&&((ce=(V=document.documentElement).requestFullscreen)==null||ce.call(V)),y.code==="KeyG"&&(e.set("bounce",!e.value.bounce),P(e.value.bounce?"Bounced light on":"Bounced light off")),y.code==="KeyC"&&(_=!_),y.code==="KeyP"&&Z())}),window.addEventListener("keyup",y=>W.delete(y.code)),window.addEventListener("blur",()=>W.clear()),document.addEventListener("mousemove",y=>{he==="play"&&(document.pointerLockElement===t?(z.lookDX+=y.movementX*ae,z.lookDY+=y.movementY*ae):U&&(z.lookDX+=(y.clientX-se)*ae*1.4,z.lookDY+=(y.clientY-pe)*ae*1.4,se=y.clientX,pe=y.clientY))}),t.addEventListener("mousedown",y=>{U=!0,se=y.clientX,pe=y.clientY}),window.addEventListener("mouseup",()=>U=!1);const H=we("stick"),d=H.querySelector("i");H.addEventListener("touchstart",y=>{const V=y.changedTouches[0],ce=H.getBoundingClientRect();G.id=V.identifier,G.cx=ce.left+ce.width/2,G.cy=ce.top+ce.height/2,G.x=(V.clientX-G.cx)/(ce.width/2),G.y=(V.clientY-G.cy)/(ce.height/2),y.preventDefault()},{passive:!1});const p=y=>{for(const V of Array.from(y.changedTouches))if(V.identifier===G.id){const ce=H.getBoundingClientRect();let Me=(V.clientX-G.cx)/(ce.width/2),Te=(V.clientY-G.cy)/(ce.height/2);const Qe=Math.hypot(Me,Te);Qe>1&&(Me/=Qe,Te/=Qe),G.x=Me,G.y=Te,d.style.transform="translate("+Me*34+"px,"+Te*34+"px)"}else V.identifier===S.id&&(z.lookDX+=(V.clientX-S.x)*.0048,z.lookDY+=(V.clientY-S.y)*.0048,S.x=V.clientX,S.y=V.clientY);y.preventDefault()},T=y=>{for(const V of Array.from(y.changedTouches))V.identifier===G.id&&(G.id=-1,G.x=G.y=0,d.style.transform=""),V.identifier===S.id&&(S.id=-1)};t.addEventListener("touchstart",y=>{if(he!=="play")return;const V=y.changedTouches[0];S.id<0&&(S.id=V.identifier,S.x=V.clientX,S.y=V.clientY),y.preventDefault()},{passive:!1}),window.addEventListener("touchmove",p,{passive:!1}),window.addEventListener("touchend",T),window.addEventListener("touchcancel",T),we("btn-crouch").addEventListener("click",()=>_=!_),we("btn-run").addEventListener("click",()=>{j=!j,we("btn-run").classList.toggle("on",j)}),we("btn-torch").addEventListener("click",()=>e.set("flashlight",!e.value.flashlight));const F=[["exposure",y=>(y>=0?"+":"")+y.toFixed(1)+" EV"],["bodycam",y=>Math.round(y*100)+"%"],["motion",y=>Math.round(y*100)+"%"],["sharpness",y=>Math.round(y*100)+"%"]];for(const[y,V]of F){const ce=we("s-"+y),Me=we("o-"+y);ce.value=String(e.value[y]),Me.textContent=V(Number(ce.value)),ce.addEventListener("input",()=>{e.set(y,Number(ce.value)),Me.textContent=V(Number(ce.value))})}const L=we("s-quality"),X=()=>L.querySelectorAll("button").forEach(y=>y.classList.toggle("on",y.dataset.q===e.value.quality));X(),L.querySelectorAll("button").forEach(y=>y.addEventListener("click",()=>{const V=y.dataset.q;e.set("quality",V),a.setQuality(pt[V]),q(),c(),X(),P(pt[V].label)}));const E=we("s-time");E.value=e.value.time,E.addEventListener("change",()=>{e.set("time",E.value),c()});const N=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[y,V]of N){const ce=we(y);ce.checked=!!e.value[V],ce.addEventListener("change",()=>e.set(V,ce.checked))}e.on((y,V)=>{for(const[ce,Me]of N)Me===V&&(we(ce).checked=!!y[Me]);V==="sound"&&Y.setEnabled(y.sound)});const B=we("photo-views");for(const y of h0){const V=document.createElement("button");V.innerHTML="<b>"+y.id+"</b>"+y.label,V.title=y.note+" ("+y.photo+")",V.addEventListener("click",()=>{C(y),A("play"),$()}),B.appendChild(V)}const O=we("t-compare");O.addEventListener("change",()=>we("compare").hidden=!O.checked);const Z=()=>{a.render(n,s,{time:performance.now()/1e3,dt:1/60});const y=t.toDataURL("image/jpeg",.92),V=document.createElement("a"),ce=new Date,Me=Te=>String(Te).padStart(2,"0");V.download="villacana-"+ce.getFullYear()+"-"+Me(ce.getMonth()+1)+"-"+Me(ce.getDate())+"T"+Me(ce.getHours())+"-"+Me(ce.getMinutes())+"-"+Me(ce.getSeconds())+".jpg",V.href=y,V.click(),P("Still saved")};we("btn-save").addEventListener("click",Z),window.addEventListener("resize",q);let ne=performance.now(),re=0,ue=0,J=0,ie=0,be="",ke=0;const qe={camera:s,pipeline:a,scene:n,store:e,world:b,player:I,frames:0,fps:0,openPanel:Q,goHero:C};window.__pilot=qe;const Ee=y=>{const V=Math.min(.1,(y-ne)/1e3);ne=y;const ce=y/1e3;ee.uTime.value=ce;const Me=e.value;if(ee.uBounce.value+=((Me.bounce?1:0)-ee.uBounce.value)*Math.min(1,V*6),l.intensity=Me.flashlight?14:0,he==="play"&&!x){const Te=Qe=>W.has(Qe)?1:0;z.move.set(Te("KeyD")-Te("KeyA")+G.x,Te("KeyW")+Te("ArrowUp")-Te("KeyS")-Te("ArrowDown")-G.y),z.lookDX+=(Te("ArrowRight")-Te("ArrowLeft"))*V*1.8,z.run=W.has("ShiftLeft")||W.has("ShiftRight")||j||Math.hypot(G.x,G.y)>.95,z.crouch=_,I.update(V,z,Me.motion)}else he==="title"&&(z.lookDX=Math.sin(ce*.15)*6e-4,z.lookDY=0,z.move.set(0,0),I.update(V,z,Me.motion));if(z.lookDX=0,z.lookDY=0,I.apply(s,x?0:Me.motion,ce),i.follow(s),Y.update(s.position.x,s.position.y,s.position.z,I.yaw,b.coverAt(I.x,I.z),ce),he==="play"&&o.hud){const Te=ha(I.x,I.z);Te!==be&&(be=Te,ke=ce,we("place").textContent=Te),we("place").style.opacity=ce-ke<3.5?"1":"0"}b.motes.group.visible=Me.shafts,b.motes.bind(u,a.height/(2*Math.tan(s.fov*Math.PI/360))),a.render(n,s,{time:ce,dt:V}),re++,ie++,J+=V,J>1&&(ue=ie/J,ie=0,J=0),qe.frames=re,qe.fps=Math.round(ue),requestAnimationFrame(Ee)};I.onStep=y=>Y.step(b.surfaceAt(I.x,I.z),y,z.crouch),requestAnimationFrame(Ee)}fa().catch(o=>r0(String(o&&o.message?o.message:o)));
