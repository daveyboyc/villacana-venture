var Y0=Object.defineProperty;var X0=(o,t,e)=>t in o?Y0(o,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[t]=e;var q=(o,t,e)=>X0(o,typeof t!="symbol"?t+"":t,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{C as $,V as ot,a as me,D as K0,R as Zt,H as _t,B as Be,F as Se,O as Z0,S as Qt,M as ue,b as $t,W as F0,L as Ft,c as Oe,d as Ze,U as r0,e as Q0,f as $0,N as J0,g as eo,P as to,h as oo,i as so,I as E0,j as no,k as ao,l as ro,m as io,n as i0,o as co,p as lo,q as bt,r as uo,s as _0,t as I0,G as ft,u as Jt,v as xt,w as ho,E as fo,Q as N0,x as He,y as po,z as vo,T as Et,A as U0,J as mo,K as go,X as wo,Y as V0,Z as xo,_ as bo,$ as c0,a0 as yo,a1 as So,a2 as Mo,a3 as zo,a4 as ko,a5 as Po,a6 as Ao}from"./three.module-Bra5MgJu.js";import{i as l0}from"./polygon-clipping.esm-B4HvDXQ4.js";const _e={x0:-186,x1:-130,z0:14,z1:88},Tt={x0:-250,x1:-100,z0:-20,z1:140},Co=36.4552,To=-5.05,e0=[{id:"H1",label:"Into the sun",photo:"IMG_2520",x:-155.81,z:39.66,yaw:241,pitch:1,fov:62,sunEl:20,sunAz:233,note:"Covered walkway from the top of the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240,pitch:-13,fov:62,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.51,z:69.21,yaw:162,pitch:3,fov:62,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:36,sunAz:14,ev:.25,note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:27,sunAz:250,note:"North pool from the west deck: clover pool, glass fence, sunlit houses beyond"}];function Do(o){if(!o)return null;const t=o.toUpperCase();return e0.find(e=>e.id===t)??null}const ut={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:0,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},Dt={grain:.019,halo:.032,fringe:62e-5,distort:.103},u0={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function Ro(){const o=new URLSearchParams(location.search),t=o.get("q"),e=o.get("t"),n=r=>{const a=o.get(r);return a?Number(a):null};return{cam:o.get("cam"),hud:o.get("hud")!=="0",quality:t&&t in ut?t:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:o.get("autostart")==="1"||o.has("cam"),w:n("w"),h:n("h"),debug:o.get("debug")}}const St=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function Rt(){const o=new K0(new Uint16Array(4),1,1,1);return o.format=Zt,o.type=_t,o.needsUpdate=!0,o}const ae={uTime:{value:0},uSunDir:{value:new me(0,1,0)},uSunColor:{value:new $(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new $(.8,.6,.4)},uSkyZenith:{value:new $(.1,.2,.4)},uSkyMid:{value:new $(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new $(1,.5,.2)},uSkyGround:{value:new $(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:Rt()},uProbeB:{value:Rt()},uProbeC:{value:Rt()},uProbeD:{value:Rt()},uProbeOrigin:{value:new me(0,0,0)},uProbeSize:{value:new me(1,1,1)},uProbeOn:{value:0},uPcss:{value:new ot(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new ot(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new ot(0,0,-100,1))},uGroundBounce:{value:new $(.25,.14,.08)}},t0=new Be;t0.setAttribute("position",new Se([-1,-1,0,3,-1,0,-1,3,0],3));t0.setAttribute("uv",new Se([0,0,2,0,0,2],2));const qo="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Ct=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,Go=new Z0(-1,1,1,-1,0,1),O0=new Qt,o0=new ue(t0,void 0);o0.frustumCulled=!1;O0.add(o0);function Qe(o,t,e={}){return new $t({vertexShader:qo,fragmentShader:o,uniforms:t,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function $e(o,t,e){o0.material=t,o.setRenderTarget(e),o.render(O0,Go)}function st(o,t,e={}){return new F0(Math.max(1,Math.floor(o)),Math.max(1,Math.floor(t)),{type:_t,format:Zt,minFilter:Ft,magFilter:Ft,depthBuffer:!1,generateMipmaps:!1,...e})}const Lo=`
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
}`,Fo=`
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
}`;class Eo{constructor(t,e){q(this,"rt");q(this,"tmp");q(this,"gtao");q(this,"blur");q(this,"frame",0);this.rt=st(t,e,{type:r0}),this.tmp=st(t,e,{type:r0}),this.gtao=Qe(Lo,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Ze},uProj:{value:new Ze},uRes:{value:new Oe(t,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Qe(Fo,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new Oe(1/t,1/e)},uProjInv:{value:new Ze}})}resize(t,e){this.rt.setSize(t,e),this.tmp.setSize(t,e),this.gtao.uniforms.uRes.value.set(t,e),this.blur.uniforms.uTexel.value.set(1/t,1/e)}render(t,e,n,r){const a=this.gtao.uniforms;a.tDepth.value=n,a.tG.value=r,a.uProjInv.value.copy(e.projectionMatrixInverse),a.uProj.value.copy(e.projectionMatrix),a.uFrame.value=this.frame++%16,$e(t,this.gtao,this.tmp);const s=this.blur.uniforms;s.tAO.value=this.tmp.texture,s.tDepth.value=n,s.uProjInv.value.copy(e.projectionMatrixInverse),$e(t,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const _o=`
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
}`,Io=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class No{constructor(t,e){q(this,"down",[]);q(this,"up",[]);q(this,"downMat");q(this,"upMat");q(this,"levels",5);this.downMat=Qe(_o,{tSrc:{value:null},uTexel:{value:new Oe},uClamp:{value:40}}),this.upMat=Qe(Io,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new Oe},uMix:{value:.9}}),this.build(t,e)}build(t,e){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const r=Math.pow(2,n+1);this.down.push(st(t/r,e/r)),this.up.push(st(t/r,e/r))}}resize(t,e){this.build(t,e)}get output(){return this.up[0].texture}render(t,e,n,r){let a=e,s=n,i=r;for(let p=0;p<this.levels;p++)this.downMat.uniforms.tSrc.value=a,this.downMat.uniforms.uTexel.value.set(1/s,1/i),$e(t,this.downMat,this.down[p]),a=this.down[p].texture,s=this.down[p].width,i=this.down[p].height;let l=this.down[this.levels-1].texture,u=this.down[this.levels-1].width,f=this.down[this.levels-1].height;for(let p=this.levels-1;p>=0;p--)this.upMat.uniforms.tLow.value=l,this.upMat.uniforms.tHigh.value=this.down[p].texture,this.upMat.uniforms.uTexel.value.set(1/u,1/f),this.upMat.uniforms.uMix.value=p===this.levels-1?0:.85,$e(t,this.upMat,this.up[p]),l=this.up[p].texture,u=this.up[p].width,f=this.up[p].height}dispose(){for(const t of[...this.down,...this.up])t.dispose()}}const Uo=`
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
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
    c += s.rgb * s.a * mix(0.55, 0.12, smoothstep(0.1, 0.45, r)) * (F * 4.0) * uSSR;
  }
  if (uShaft > 0.0) c += texture2D(tShaft, vUv).rgb * uShaft;
  gl_FragColor = vec4(c, 1.0);
}`,Vo=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare;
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
  // lateral colour only toward the frame edges, a quarter of the old strength
  float fr = uFringe * 0.25 * uBodycam * smoothstep(0.38, 1.0, r2) * 22.0;
  vec3 col;
  col.r = fetch(uv + p * fr, e).r;
  col.g = fetch(uv, e).g;
  col.b = fetch(uv - p * fr, e).b;
  // sharpen on luminance (CAS-like)
  vec2 t = 1.0 / uRes;
  vec3 n1 = fetch(uv + vec2(t.x, 0.0), e), n2 = fetch(uv - vec2(t.x, 0.0), e), n3 = fetch(uv + vec2(0.0, t.y), e), n4 = fetch(uv - vec2(0.0, t.y), e);
  vec3 avg = (n1 + n2 + n3 + n4) * 0.25;
  float lc = luma(min(col, vec3(4.0))); float la = luma(min(avg, vec3(4.0)));
  float amt = uSharp * 0.55 * (1.0 - smoothstep(0.5, 2.5, lc));
  col += (lc - la) * amt * vec3(1.0);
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
        float ring = smoothstep(size, size * 0.6, gr) * (0.35 + 0.65 * smoothstep(size * 0.4, size, gr));
        vec3 tint = mix(vec3(1.0, 0.55, 0.25), vec3(0.4, 0.7, 1.0), fract(fk * 0.61));
        f += tint * ring * 0.05;
      }
      col += f * vis * uFlare * e * 0.6;
    }
  }
  // white balance cooled at the low end to keep the amber of the sun
  float lm = luma(col);
  vec3 skyIn = col;
  // split tone (same for every view): cool, deep shadows; warm golden highlights
  float scene = 1.0 - skyW;
  col *= mix(vec3(1.0), mix(vec3(0.88, 0.96, 1.1), vec3(1.0), smoothstep(0.0, 0.18, lm)), scene);
  col *= mix(vec3(1.0), mix(vec3(1.0), vec3(1.08, 1.0, 0.86), smoothstep(0.25, 2.2, lm)), scene);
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
}`;class Oo{constructor(t,e){q(this,"merged");q(this,"merge");q(this,"comp");this.merged=st(t,e,{generateMipmaps:!0,minFilter:Q0}),this.merge=Qe(Uo,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},uAO:{value:1},uShaft:{value:1},uSSR:{value:1}}),this.comp=Qe(Vo,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new Oe(t,e)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:Dt.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:Dt.halo},uFringe:{value:Dt.fringe},uDistort:{value:Dt.distort},uAutoExp:{value:1},uSunUV:{value:new me},uSunCol:{value:new $},uFlare:{value:1}})}resize(t,e){this.merged.setSize(t,e),this.comp.uniforms.uRes.value.set(t,e)}mergeInputs(t,e,n,r,a,s){const i=this.merge.uniforms;i.tColor.value=e,i.tG.value=n,i.tAO.value=r,i.tShaft.value=a,i.tSSR.value=s,i.uAO.value=r?1:0,i.uShaft.value=a?1:0,i.uSSR.value=s?1:0,$e(t,this.merge,this.merged)}finish(t,e,n,r,a){const s=this.comp.uniforms;s.uSunUV.value.copy(a.sunUV),s.uSunCol.value.copy(a.sunCol),s.uFlare.value=a.flare,s.tHdr.value=e,s.tBloom.value=n,s.tExp.value=r,s.tG.value=a.gbuf,s.uEV.value=a.ev,s.uBodycam.value=a.bodycam,s.uSharp.value=a.sharp,s.uGrain.value=a.grain,s.uTime.value=a.time,s.uTone.value=a.tone,s.uAutoExp.value=a.auto?1:0,$e(t,this.comp,null)}dispose(){this.merged.dispose()}}const Bo=`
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
}`;class jo{constructor(){q(this,"a",st(1,1));q(this,"b",st(1,1));q(this,"mat");q(this,"first",1);this.mat=Qe(Bo,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new Oe(1,1)}})}get texture(){return this.a.texture}render(t,e,n,r,a,s){const i=this.mat.uniforms;i.tColor.value=e,i.tG.value=s,i.tPrev.value=this.a.texture,i.uDt.value=Math.min(a,.1),i.uFirst.value=this.first,i.uSize.value.set(n,r),this.first=0,$e(t,this.mat,this.b);const l=this.a;this.a=this.b,this.b=l}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const Wo=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[4]; uniform vec4 uAirB[4];
varying vec2 vUv;
${Ct}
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
      sum += sunLit(p) * (airDensity(p) + uHaze * exp(-max(p.y, 0.0) * 0.22)) * sl;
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
  gl_FragColor = vec4(col, 1.0);
}`;class Ho{constructor(t,e,n,r){q(this,"rt");q(this,"mat");q(this,"frame",0);q(this,"invVP",new Ze);this.rt=st(t,e);const a=[0,1,2,3].map(()=>new ot),s=[0,1,2,3].map(()=>new ot);r.slice(0,4).forEach((i,l)=>{a[l].set(i.cx,i.cz,i.halfLen,i.halfWidth),s[l].set(i.ax,i.az,i.density,i.height)}),this.mat=Qe(Wo,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Ze},uCam:{value:new me},uSunDir:{value:new me},uSunColor:{value:new $},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:6e-4},uAirA:{value:a},uAirB:{value:s}},{STEPS:String(n)})}setSteps(t){this.mat.defines.STEPS=String(t),this.mat.needsUpdate=!0}resize(t,e){this.rt.setSize(t,e)}render(t,e,n,r,a,s){const i=r.shadow.map;if(!i)return!1;const l=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),l.tDepth.value=n,l.tShadow.value=i.texture,l.uShadowMat.value.copy(r.shadow.matrix),l.uCam.value.copy(e.position),l.uSunDir.value.copy(r.position).sub(r.target.position).normalize(),l.uSunColor.value.copy(a),l.uFrame.value=this.frame++%32,l.uGain.value=s,l.uBias.value=Math.abs(r.shadow.bias)*1.5+2e-4,$e(t,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const Yo=`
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
}`;class Xo{constructor(t,e,n){q(this,"rt");q(this,"mat");q(this,"frame",0);this.rt=st(t,e),this.mat=Qe(Yo,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Ze},uProjInv:{value:new Ze},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(t,e){this.rt.setSize(t,e)}render(t,e,n,r,a){const s=this.mat.uniforms;s.tColor.value=n,s.tDepth.value=r,s.tG.value=a,s.uProj.value.copy(e.projectionMatrix),s.uProjInv.value.copy(e.projectionMatrixInverse),s.uFrame.value=this.frame++%16,$e(t,this.mat,this.rt)}dispose(){this.rt.dispose()}}const Ko=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class Zo{constructor(t,e){q(this,"renderer");q(this,"sceneRT");q(this,"width",2);q(this,"height",2);q(this,"preset",ut.balanced);q(this,"caps");q(this,"ao",null);q(this,"shafts",null);q(this,"ssr",null);q(this,"bloom");q(this,"exposure",new jo);q(this,"comp");q(this,"debugMat",Qe(Ko,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));q(this,"airs",[]);q(this,"sun",null);q(this,"sunColor",new $(1,1,1));q(this,"shaftGain",1);q(this,"flare",1);q(this,"preRender",[]);q(this,"debug",null);q(this,"fixedExposure",null);q(this,"viewEV",0);q(this,"sunUV",new me);q(this,"sunTmp",new me);q(this,"camera",null);this.settings=e;const n=new $0({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=J0,n.outputColorSpace=eo,n.shadowMap.enabled=!0,n.shadowMap.type=to,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const r=n.getContext(),a=typeof WebGL2RenderingContext<"u"&&r instanceof WebGL2RenderingContext;this.caps={webgl2:a,halfFloat:!!r.getExtension("EXT_color_buffer_half_float")||!!r.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:a?r.getParameter(r.MAX_SAMPLES):0}}setQuality(t){this.preset=t,this.build()}fit(t,e,n,r=1){let a=t*n,s=e*n;const i=this.preset.maxPixels,l=Math.min(1,Math.sqrt(i/(a*s)))*r;a=Math.max(2,Math.round(a*l)),s=Math.max(2,Math.round(s*l)),!(a===this.width&&s===this.height&&this.sceneRT)&&(this.width=a,this.height=s,this.renderer.setPixelRatio(1),this.renderer.setSize(a,s,!1),this.build())}build(){var u,f,p,c;const t=this.width,e=this.height,n=this.preset,r=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=r,(u=this.sceneRT)==null||u.dispose();const a=new oo(t,e);a.type=so,this.sceneRT=new F0(t,e,{type:_t,format:Zt,count:2,samples:r,minFilter:Ft,magFilter:Ft,depthBuffer:!0,depthTexture:a,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const s=v=>[Math.max(2,Math.round(t*v)),Math.max(2,Math.round(e*v))];if((f=this.ao)==null||f.dispose(),this.ao=null,n.gtao!=="off"){const[v,m]=s(n.gtao==="half"?.5:1);this.ao=new Eo(v,m)}(p=this.shafts)==null||p.dispose();const[i,l]=s(n.rayScale);if(this.shafts=new Ho(i,l,n.steps,this.airs),(c=this.ssr)==null||c.dispose(),this.ssr=null,n.ssr!=="off"){const[v,m]=s(n.ssr==="half"?.5:1);this.ssr=new Xo(v,m,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(t,e):this.bloom=new No(t,e),this.comp?this.comp.resize(t,e):this.comp=new Oo(t,e),this.exposure.reset()}setAirBoxes(t){this.airs=t,this.sceneRT&&this.build()}render(t,e,n){const r=this.renderer,a=this.settings();for(const c of this.preRender)c(r,t,e);this.camera=e,ae.uExpTex.value=this.exposure.texture,r.setRenderTarget(this.sceneRT),r.setClearColor(0,1),r.clear(!0,!0,!0),r.render(t,e);const s=this.sceneRT.depthTexture,i=this.sceneRT.textures[0],l=this.sceneRT.textures[1];let u=null;this.ao&&a.ao&&(this.ao.render(r,e,s,l),u=this.ao.rt.texture);let f=null;this.shafts&&a.shafts&&this.sun&&this.shafts.render(r,e,s,this.sun,this.sunColor,this.shaftGain)&&(f=this.shafts.rt.texture);let p=null;this.ssr&&a.reflections&&(this.ssr.render(r,e,i,s,l),p=this.ssr.rt.texture),this.comp.mergeInputs(r,i,l,u,f,p),this.finishFrom(this.comp.merged.texture,n,a),r.setRenderTarget(null)}finishFrom(t,e,n){const r=this.renderer;if(this.bloom.render(r,t,this.width,this.height),this.exposure.render(r,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const a=this.debugMat.uniforms;let s=t;a.uMode.value=0,this.debug==="ao"&&this.ao?(s=this.ao.rt.texture,a.uMode.value=0):this.debug==="shafts"&&this.shafts?(s=this.shafts.rt.texture,a.uMode.value=2,a.uScale.value=1):this.debug==="g"?(s=this.sceneRT.textures[1],a.uMode.value=2,a.uScale.value=1):this.debug==="depth"?(s=this.sceneRT.depthTexture,a.uMode.value=1):this.debug==="ssr"&&this.ssr?(s=this.ssr.rt.texture,a.uMode.value=2):this.debug==="bloom"?(s=this.bloom.output,a.uMode.value=2,a.uScale.value=1):this.debug==="hdr"&&(s=this.sceneRT.textures[0],a.uMode.value=2,a.uScale.value=.3),a.tSrc.value=s,$e(r,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const a=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),s=a.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new me(0,0,-1).applyQuaternion(this.camera.quaternion).dot(a)>0&&Math.abs(s.x)<.98&&Math.abs(s.y)<.98&&this.sunUV.set(s.x*.5+.5,s.y*.5+.5,1)}this.comp.finish(r,t,this.bloom.output,this.exposure.texture,{gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:e.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(t,e){const n=this.renderer,r=this.settings();for(const p of this.preRender)p(n,t,e);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(t,e);const a=this.sceneRT.depthTexture,s=this.sceneRT.textures[0],i=this.sceneRT.textures[1];let l=null;this.ao&&r.ao&&(this.ao.render(n,e,a,i),l=this.ao.rt.texture);let u=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(n,e,a,this.sun,this.sunColor,this.shaftGain)&&(u=this.shafts.rt.texture);let f=null;return this.ssr&&r.reflections&&(this.ssr.render(n,e,s,a,i),f=this.ssr.rt.texture),this.comp.mergeInputs(n,s,i,l,u,f),this.comp.merged.texture}}const We=Math.PI/180;function Qo(o,t,e){const r=o.getTime()/864e5+24405875e-1-2451545,a=(280.46+.9856474*r)%360,s=(357.528+.9856003*r)%360*We,i=(a+1.915*Math.sin(s)+.02*Math.sin(2*s))*We,l=(23.439-4e-7*r)*We,u=Math.asin(Math.sin(l)*Math.sin(i)),f=Math.atan2(Math.cos(l)*Math.sin(i),Math.cos(i)),c=((280.46061837+360.98564736629*r)%360+e)*We-f,v=t*We,m=Math.sin(v)*Math.sin(u)+Math.cos(v)*Math.cos(u)*Math.cos(c),R=Math.asin(m),T=Math.atan2(Math.sin(c),Math.cos(c)*Math.sin(v)-Math.tan(u)*Math.cos(v))+Math.PI;return{elevation:R/We,azimuth:(T/We%360+360)%360}}function $o(o){const t=o.elevation*We,e=o.azimuth*We;return[Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t)]}function Jo(o){const t=Math.max(o,1.5),e=1/(Math.sin(t*We)+.15*Math.pow(t+3.885,-1.253)),r=[.115,.17,.27].map(s=>Math.exp(-s*e)),a=Math.max(...r);return[r[0]/a,r[1]/a,r[2]/a]}const es={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},wt={el:NaN,az:NaN},it={el:NaN,az:NaN};function h0(o){const t=es[o],e=Qo(new Date(t.when),Co,To);t.el!==void 0&&t.az!==void 0&&(e.elevation=t.el,e.azimuth=t.az),o==="golden"&&Number.isFinite(it.el)&&Number.isFinite(it.az)&&(e.elevation=it.el,e.azimuth=it.az),Number.isFinite(wt.el)&&(e.elevation=wt.el),Number.isFinite(wt.az)&&(e.azimuth=wt.az);const n=$o(e),r=new me(n[0],n[1],n[2]).normalize(),a=Jo(o==="golden"?Math.min(e.elevation,8.5):e.elevation),s=new $(a[0],a[1],a[2]);return ae.uSunDir.value.copy(r),ae.uSunColor.value.copy(s),ae.uSunIntensity.value=t.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),ae.uSkyHorizon.value.setRGB(...t.horizon),ae.uSkyMid.value.setRGB(...t.mid),ae.uSkyZenith.value.setRGB(...t.zenith),ae.uSkyGlow.value.setRGB(...t.glow),ae.uSkyGround.value.setRGB(...t.ground),{preset:o,sun:e,dir:r,colour:s}}const ts=`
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
  // pale gold band just above the horizon: orange -> gold -> cyan-azure passes through no grey/lavender blend
  vec3 gold = mix(hor, vec3(1.0, 0.9, 0.62) * max(max(hor.r, hor.g), 0.6), 0.55);
  vec3 col = mix(hor, gold, smoothstep(0.0, 0.06, up));
  col = mix(col, uSkyMid, smoothstep(0.04, 0.3, up));
  col = mix(col, uSkyZenith, smoothstep(0.22, 0.9, up));
  float lowSky = 1.0 - 0.55 * clamp(d.y * 2.5, 0.0, 1.0);
  col += uSkyGlow * (pow(mu, 4.0) * 0.45 + pow(mu, 32.0) * 1.4 + pow(mu, 400.0) * 4.0) * lowSky;
  col = mix(col, uSkyGround, smoothstep(0.0, -0.1, d.y));
  return col;
}`,os=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,f0=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${ts}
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
    col = mix(col, vec3(el0) * vec3(0.82, 0.95, 1.2), 0.55);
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
}`;function p0(o,t){const e={};o?e.MRT="1":e.ENVCOOL="1",t&&(e.DISC="1",e.MOUNTAINS="1");const n=o?f0:f0.replace("layout(location = 1) out highp vec4 gNormal;","");return new $t({vertexShader:os,fragmentShader:n,defines:e,uniforms:{uSunDir:ae.uSunDir,uSunColor:ae.uSunColor,uSkyHorizon:ae.uSkyHorizon,uSkyMid:ae.uSkyMid,uSkyGain:o?ae.uSkyGain:{value:1},uExpTex:ae.uExpTex,uSkyZenith:ae.uSkyZenith,uSkyGlow:ae.uSkyGlow,uSkyGround:ae.uSkyGround,uDisc:{value:60}},side:io,depthWrite:!1,depthTest:!1,toneMapped:!1})}class ss{constructor(t){q(this,"dome");q(this,"cubeRT");q(this,"cubeCam");q(this,"capScene",new Qt);q(this,"pmrem");q(this,"envRT",null);this.renderer=t;const e=new E0(1,3);this.dome=new ue(e,p0(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new ue(e,p0(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new no(128,{type:_t,generateMipmaps:!1}),this.cubeCam=new ao(.1,10,this.cubeRT),this.pmrem=new ro(t)}refreshEnvironment(t){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,t.environment=e.texture}follow(t){this.dome.position.copy(t.position),this.dome.scale.setScalar(100)}}function ns(){const o=i0.shadowmap_pars_fragment;if(o.includes("PILOT_PCSS"))return;const t=`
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
float getShadowOrig(`;i0.shadowmap_pars_fragment=o.replace("float getShadow(",t)}function as(o,t,e){const n=new me((_e.x0+_e.x1)/2,2,(_e.z0+_e.z1)/2);o.target.position.copy(n),o.target.updateMatrixWorld();const r=n.clone().addScaledVector(t,200);o.position.copy(r),o.updateMatrixWorld();const a=o.shadow.camera;a.position.copy(r),a.lookAt(n),a.updateMatrixWorld(!0);const s=a.matrixWorldInverse.copy(a.matrixWorld).invert(),i=[_e.x0-3,_e.x1+3],l=[_e.z0-3,_e.z1+3];let u=1/0,f=-1/0,p=1/0,c=-1/0;const v=new me;for(const fe of i)for(const z of l)for(const _ of[-.5,8])v.set(fe,_,z).applyMatrix4(s),u=Math.min(u,v.x),f=Math.max(f,v.x),p=Math.min(p,v.y),c=Math.max(c,v.y);let m=1/0,R=-1/0;for(const fe of[Tt.x0,Tt.x1])for(const z of[Tt.z0,Tt.z1])for(const _ of[-1,14])v.set(fe,_,z).applyMatrix4(s),m=Math.min(m,-v.z),R=Math.max(R,-v.z);a.left=u,a.right=f,a.bottom=p,a.top=c,a.near=Math.max(.5,m-5),a.far=R+5,a.updateProjectionMatrix();const T=f-u,y=c-p,D=e/Math.max(T,y),Z=Math.min(e,Math.max(256,Math.ceil(T*D/64)*64)),te=Math.min(e,Math.max(256,Math.ceil(y*D/64)*64));o.shadow.mapSize.set(Z,te),o.shadow.map&&(o.shadow.map.dispose(),o.shadow.map=null);const P=a.far-a.near,J=Math.max(T,y)/e;return o.shadow.bias=-.05/P,o.shadow.normalBias=J*2.6,o.shadow.radius=1,ae.uPcss.value.set(P,J,2*Math.tan(.265*Math.PI/180),14),{range:P,texelM:J}}const d0="villacana-pilot-settings-v2";class v0{constructor(t={}){q(this,"value");q(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(d0)??"{}")}catch{}this.value={...u0,...e,...t},this.value.quality in ut||(this.value.quality=u0.quality)}set(t,e){if(this.value[t]!==e){this.value[t]=e;try{localStorage.setItem(d0,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,t)}}on(t){this.listeners.push(t)}static defaultQuality(t){return t?"performance":"balanced"}}const rs=`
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
`,is=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,cs=`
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
  // warm bounce off the sunlit terracotta: from below in the open, weaker and floor-led inside the passages
  vec3 pBounce = uGroundBounce * uBounce * ( ( 0.3 - 0.25 * nWorld.y ) * ( 1.0 - 0.6 * pCov ) + pCov * ( 0.2 - 0.14 * nWorld.y ) );
  iblIrradiance += mix( pEnvD + pBounce, mix( flatAmb, pIrr, uBounce ), pInside );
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
`;function ze(o){const t={color:16777215,roughness:1,metalness:0,...o.params??{}},e=o.physical?new co({...t,clearcoat:1}):new lo(t);return e.shadowSide=bt,e.onBeforeCompile=n=>{if(n.uniforms.uTime=ae.uTime,n.uniforms.uWind=ae.uWind,n.uniforms.uSunDir=ae.uSunDir,n.uniforms.uSunColor=ae.uSunColor,n.uniforms.uBounce=ae.uBounce,n.uniforms.uProbeOn=ae.uProbeOn,n.uniforms.uProbeA=ae.uProbeA,n.uniforms.uProbeB=ae.uProbeB,n.uniforms.uProbeC=ae.uProbeC,n.uniforms.uProbeD=ae.uProbeD,n.uniforms.uProbeOrigin=ae.uProbeOrigin,n.uniforms.uProbeSize=ae.uProbeSize,n.uniforms.uPcss=ae.uPcss,n.uniforms.uFlash=ae.uFlash,n.uniforms.uCoverA=ae.uCoverA,n.uniforms.uCoverB=ae.uCoverB,n.uniforms.uGroundBounce=ae.uGroundBounce,o.uniforms)for(const a of Object.keys(o.uniforms))n.uniforms[a]=o.uniforms[a];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${is}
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
 #endif`);let r=n.fragmentShader;r=r.replace("#include <common>",`#include <common>
${rs}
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
      #endif`),r=r.replace("#include <lights_fragment_maps>",cs),r=r.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${o.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.25 + 0.75 * pow(back, 3.0)) * g_sunVis; reflectedLight.directDiffuse += diffuseColor.rgb * uSunColor * 0.9 * thru; }":""}`),r=r.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness, ${o.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=r},e.customProgramCacheKey=()=>o.key,e}function It(o){let t=0;for(let e=0;e<o.length;e++){const n=o[e],r=o[(e+1)%o.length];t+=n[0]*r[1]-r[0]*n[1]}return t/2}function lt(o,t,e){let n=!1;for(let r=0,a=e.length-1;r<e.length;a=r++){const s=e[r][0],i=e[r][1],l=e[a][0],u=e[a][1];i>t!=u>t&&o<(l-s)*(t-i)/(u-i)+s&&(n=!n)}return n}function s0(o,t){const e=Math.hypot(t[0],t[1]),n=t[0]/e,r=t[1]/e;return{ox:o[0],oz:o[1],ax:n,az:r,cx:-r,cz:n}}function n0(o,t,e){const n=t-o.ox,r=e-o.oz;return[n*o.ax+r*o.az,n*o.cx+r*o.cz]}function se(o,t,e){return[o.ox+o.ax*t+o.cx*e,o.oz+o.az*t+o.cz*e]}const Ve=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[[-164.75,18.93],[-145.08,52.69]],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},{id:"elena-south",name:"Calle Elena (south)",pts:[[-153.67,57.81],[-149,65.4]],hw:.75,front:1.9,walk:[0,2.3],kind:1},{id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.35,75.7],[-163.6,83.7],[-162.4,86.6]],hw:.85,front:2.3,walk:[0,9.6],kind:2}],ne=s0([-154.925,38.585],[-.8685,.4956]),Xe=9.05,oe=1.65,Y=.4,Ue=3.05,ye={a0:Xe,a1:Xe+3.6,hw:2.3},ls={a0:-1.6},Ce={a0:ye.a1,a1:ye.a1+19,hw:1.7,path:.95},Pe=s0([-170.75,68.45],[.3,.954]),Ge=7.4,we=1.45,rt=2.85,Ye=[-177.4,20.15],a0=[[0,0,3.55],[-2.45,0,2.6],[2.45,0,2.6],[0,-2.45,2.6],[0,2.45,2.6]],vt=-.16,K={x0:-185,x1:-168.3,z0:10.6,z1:29.4},tt={x0:-183.7,x1:-171,z0:13.6,z1:26.7,gate:[18.9,21.3]};function m0(o){const t=Math.cos(o),e=Math.sin(o);let n=0;for(const[r,a,s]of a0){const i=r*t+a*e,l=r*r+a*a-s*s,u=i*i-l;u>=0&&(n=Math.max(n,i+Math.sqrt(u)))}return n}function us(o,t,e=0){const n=o-Ye[0],r=t-Ye[1];for(const[a,s,i]of a0)if((n-a)**2+(r-s)**2<(i+e)**2)return!0;return!1}const Te=[{id:"walk-apron",f:ne,a0:ls.a0,a1:.02,c0:-oe,c1:oe,kind:1,y:0},{id:"walkway",f:ne,a0:0,a1:Xe,c0:-oe,c1:oe,kind:2,y:Y},{id:"walk-court",f:ne,a0:ye.a0,a1:ye.a1,c0:-2.3,c1:ye.hw,kind:2,y:Y},{id:"miguel",f:Pe,a0:-.6,a1:Ge,c0:-we,c1:we,kind:2,y:0},{id:"junction",f:s0([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:ne,a0:Ce.a0,a1:Ce.a1-.5,c0:-.95,c1:Ce.path,kind:1,y:Y}];function hs(o,t){return o<0?0:o>=1?Y:t>.12?Math.min(Y,o/1.65*Y):o<.5?Y/3:2*Y/3}function fs(o,t){const[e,n]=n0(ne,o,t);return e>=0&&e<=ye.a1+.2&&Math.abs(n)<=ye.hw+.3?hs(e,n):e>ye.a1&&e<=Ce.a1+.3&&Math.abs(n)<=Ce.hw+.3?Y:0}function ht(o,t,e){let n={d:1/0,s:0,side:0},r=0;for(let a=0;a+1<o.pts.length;a++){const s=o.pts[a],i=o.pts[a+1],l=i[0]-s[0],u=i[1]-s[1],f=Math.hypot(l,u);let p=((t-s[0])*l+(e-s[1])*u)/(f*f);p=Math.max(0,Math.min(1,p));const c=s[0]+l*p,v=s[1]+u*p,m=Math.hypot(t-c,e-v);m<n.d&&(n={d:m,s:r+p*f,side:Math.sign(l*(e-s[1])-u*(t-s[0]))}),r+=f}return n}function De(o,t,e,n=0){const[r,a]=n0(o.f,t,e);return r>=o.a0-n&&r<=o.a1+n&&a>=o.c0-n&&a<=o.c1+n}function Mt(o,t,e,n,r){return[se(o,t,n),se(o,e,n),se(o,e,r),se(o,t,r)]}function ps(o,t){const e=[];for(let n=0;n+1<o.pts.length;n++){const r=o.pts[n],a=o.pts[n+1],s=a[0]-r[0],i=a[1]-r[1],l=Math.hypot(s,i),u=s/l,f=i/l,p=-f*t,c=u*t,v=.02;if(e.push([[r[0]-u*v+p,r[1]-f*v+c],[a[0]+u*v+p,a[1]+f*v+c],[a[0]+u*v-p,a[1]+f*v-c],[r[0]-u*v-p,r[1]-f*v-c]]),n>0){const m=[];for(let R=0;R<16;R++){const T=R/16*Math.PI*2;m.push([r[0]+Math.cos(T)*t,r[1]+Math.sin(T)*t])}e.push(m)}}return e}const ds=new ot(ne.ox,ne.oz,ne.ax,ne.az),B0=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function g0(o=new $(1,1,1),t="stucco"){return ze({key:t,uniforms:{uTint:{value:o},uWalkF:{value:ds}},surface:B0+`
uniform vec3 uTint;
uniform vec4 uWalkF;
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
  base *= 0.93 + 0.1 * big;
  base = mix(base, base * vec3(0.95, 0.93, 0.88), smoothstep(0.45, 0.75, blot) * 0.6);
  base = mix(base, base * 1.04, patchy * 0.7);
  // trowel relief: overlapping fan-shaped strokes about a hand wide, read in raking light
  vec2 tq = vec2(q.x * 1.7 + sin(q.y * 2.1 + q.x * 0.7) * 0.35, q.y * 2.6 + sin(q.x * 1.9) * 0.3);
  float trowel = fbm2(tq + 2.0);
  float stroke = smoothstep(0.35, 0.75, fbm2(vec2(q.x * 3.2 + q.y * 1.1, q.y * 5.5 - q.x * 0.8) + 9.0));
  float mid = fbm2(q * 7.0 + 5.0);
  float fine = vnoise2(q * 48.0);
  // rising damp: ochre tide mark at the foot with a darker splash band
  float footN = fbm2(vec2(q.x * 1.3, 0.0) + 9.0);
  float tideY = 0.3 + 0.12 * footN;
  float foot = 1.0 - smoothstep(0.0, tideY, yf);
  float tide = smoothstep(0.06, 0.0, abs(yf - tideY)) * 0.6;
  base = mix(base, vec3(0.6, 0.47, 0.3), (foot * 0.55 + tide * 0.45) * vert);
  float splash = (1.0 - smoothstep(0.0, 0.16, yf)) * vert;
  base = mix(base, base * vec3(0.62, 0.56, 0.48), splash * 0.65);
  // drip stains: vertical ochre-grey runs below the window sills and from the copings
  float col = vnoise2(vec2(q.x * 7.0, vPSeed * 13.0));
  float run = smoothstep(0.62, 0.9, col) * vnoise2(vec2(q.x * 3.0, q.y * 0.4 + 1.0));
  float sill1 = (1.0 - smoothstep(0.0, 0.9, 0.82 - yf)) * step(yf, 0.82);
  float sill2 = (1.0 - smoothstep(0.0, 1.4, 3.5 - yf)) * step(yf, 3.5) * step(1.8, yf);
  float drip = run * max(sill1, sill2) * vert;
  // streaks running down from the copings and lantern brackets (top of the ground floor)
  float topRun = smoothstep(0.55, 0.85, vnoise2(vec2(q.x * 5.0, 3.0 + vPSeed * 7.0))) * smoothstep(1.4, 2.6, yf) * (1.0 - smoothstep(2.6, 3.2, yf));
  topRun *= 0.5 + 0.5 * vnoise2(vec2(q.x * 9.0, q.y * 1.2));
  drip = max(drip, topRun * vert);
  base = mix(base, base * vec3(0.72, 0.66, 0.55), drip * 0.7);
  // patches where the limewash has flaked off: crisp-edged, slightly sunken, greyer render beneath
  float flakeN = fbm2(q * 2.4 + vPSeed * 11.0 + 31.0);
  float flake = smoothstep(0.785, 0.8, flakeN) * vert;
  base = mix(base, vec3(0.66, 0.62, 0.55) * uTint, flake * 0.85);
  float grime = smoothstep(0.7, 0.95, vnoise2(vec2(q.x * 2.2, q.y * 0.18) + 4.0)) * smoothstep(0.6, 3.0, yf) * vert;
  base = mix(base, base * vec3(0.86, 0.83, 0.76), grime * 0.35);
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
}`})}function vs(){return ze({key:"painted",surface:B0+`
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
}`})}const j0=`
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
  vec3 gc = vec3(0.16, 0.13, 0.1);
  c = mix(c, gc, grout);
  float wear = fbm2(p * 1.3);
  float sheen = smoothstep(0.45, 0.75, fbm2(p * 0.7 + 4.0));
  // the glaze goes satin with distance (Toksvig-style): broad coherent sheen, no point sparkles
  float far = 1.0 - resolved(0.02);
  rough = mix(mix(0.26 + 0.2 * wear, 0.16, sheen) + far * 0.14, 0.95, grout * (1.0 - far));
  // worn satin glaze: only the unworn patches keep a clear coat, so the floor reads deep red, not a milky mirror
  glaze = (1.0 - grout) * (0.22 + 0.18 * smoothstep(0.7, 0.3, wear)) * (1.0 - 0.6 * far);
  h = (-grout * 0.0022 + (1.0 - grout) * 0.0008 * smoothstep(0.0, 0.03, de)) * resolved(0.012);
  return c;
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
  float rr = length(lp);
  // smooth ring bands (river-pebble rosette, IMG_2520): grey-blue and pale pebbles, never black-and-white static
  float rp = rr * 4.5 + 0.15 * sin(atan(lp.y, lp.x) * 8.0);
  float rw = max(fwidth(rp), 0.02);
  float ring = smoothstep(0.5 - rw, 0.5 + rw, fract(rp)) * (1.0 - smoothstep(1.0 - rw, 1.0, fract(rp)));
  float res = resolved(0.028);
  float hv = mix(0.5, hash21(mid), res);
  vec3 dark = vec3(0.17, 0.18, 0.2) * (0.85 + 0.3 * hv);
  vec3 pale = vec3(0.5, 0.49, 0.45) * (0.88 + 0.2 * hv);
  vec3 c = mix(dark, pale, ring);
  float mortar = (1.0 - smoothstep(0.05, 0.22, edge)) * res;
  vec3 mc = vec3(0.34, 0.32, 0.29);
  c = mix(c, mc, mortar);
  c = mix(mix(c, mc, 0.2), c, res);
  rough = 0.9;
  h = (1.0 - mortar) * 0.003 * sqrt(clamp(edge, 0.0, 1.0)) * res;
  return c;
}
`;function ms(o){return ze({key:"ground",physical:!0,uniforms:o,surface:j0+`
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
    c = octagonDot(lp, rough, h, glaze);
    if (edgeD < 0.26 && hw > 1.5) {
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
    vec2 hlf = vec2(uMatA[i].z, uMatA[i].z * 0.68);
    if (abs(m.x) < hlf.x && abs(m.y) < hlf.y && wp.y > -0.05) {
      float pr, ph; vec3 pc = pebbles(p, m / hlf.y, pr, ph);
      float frame = step(min(hlf.x - abs(m.x), hlf.y - abs(m.y)), 0.06);
      c = mix(pc, vec3(0.70, 0.66, 0.58), frame); rough = mix(pr, 0.8, frame); h = ph; glaze = 0.0;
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
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function gs(o="terracotta"){return ze({key:o,surface:j0+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float r, h;
  vec2 q = abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, vec2(-wn.z, wn.x)), wp.y);
  g_fw = pfwidth(q);
  s.albedo = terracottaTile(q, 0.24, 3.0, r, h);
  s.rough = r; s.height = h;
  return s;
}`})}function ws(){return ze({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function xs(){return ze({key:"roof",surface:`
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
}`})}function qt(o=new $(.28,.14,.07),t="timber"){return ze({key:t,physical:!0,uniforms:{uTone:{value:o}},surface:`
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
}`})}function w0(o,t){return ze({key:t,uniforms:{uIron:{value:o}},surface:`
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
}`})}function bs(){return ze({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function ys(){const o=ze({key:"fenceglass",transparent:!0,surface:`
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
}`});return o.transparent=!0,o.depthWrite=!1,o.side=bt,o}function Ss(){const o=ze({key:"awning",surface:`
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
}`});return o.side=bt,o}function Nt(o="leaves",t=.55){const e=ze({key:o,translucency:!0,uniforms:{uLeafRough:{value:t}},vertexBegin:`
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
}`});return e.side=bt,e}function x0(o=new $(.2,.15,.11),t="bark"){return ze({key:t,uniforms:{uBark:{value:o}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function Ms(){return ze({key:"pot",surface:`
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
}`})}function jt(o=null,t=new $(.78,.78,.74),e="ceramic"){return ze({key:e,physical:!0,params:o?{map:o}:{},uniforms:{uCer:{value:t}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function zs(){return ze({key:"coping",surface:`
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
}`})}function ks(){return ze({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function Ps(){return ze({key:"water",physical:!0,surface:`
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
  vec3 tile = mix(vec3(0.55, 0.88, 0.9), vec3(0.66, 0.94, 0.95), mix(0.5, hash21(tt.id), tres));
  float gr = (1.0 - smoothstep(0.0015, 0.003 + fw, tt.edge)) * tres;
  tile = mix(tile, vec3(0.86, 0.92, 0.92), gr * 0.25);
  vec2 lobe = vec2(-177.4, 20.15 - 2.45);
  float lr = length(fp - lobe);
  float inLobe = step(fp.y, lobe.y + 0.4);
  float step1 = inLobe * step(lr, 2.6) * step(1.95, lr);
  float step2 = inLobe * step(lr, 1.95) * step(1.35, lr);
  float sedge = inLobe * (smoothstep(0.05, 0.0, abs(lr - 1.95)) + smoothstep(0.05, 0.0, abs(lr - 1.35))) * step(lr, 2.6);
  tile = mix(tile, vec3(0.86, 0.85, 0.8), max(step1, step2) * 0.85);
  tile = mix(tile, vec3(0.95), sedge);
  depth = mix(depth, 0.3, step1);
  depth = mix(depth, 0.6, step2);
  float cs = causticOrganic(fp * 1.6, t, fw * 1.6);
  // turquoise over the shallows, rich teal-blue in the deep: red goes first, then green
  vec3 absorb = exp(-vec3(0.95, 0.19, 0.11) * depth * 1.5);
  s.albedo = tile * absorb * (0.78 + 0.7 * cs * g_sunVisPool(wp));
  s.emissive = tile * absorb * vec3(0.04, 0.14, 0.19) * 0.6;
  s.rough = 0.02;
  s.clear = 1.0; s.ccRough = 0.02;
  s.height = h * (1.0 - smoothstep(0.02, 0.1, pfwidth(p)) * 0.5);
  return s;
}`})}function As(){return ze({key:"pooltile",physical:!0,surface:`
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
}`})}function b0(o=6){return ze({key:"lanternglass",uniforms:{uGlow:{value:o}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function Cs(){const o=ze({key:"lanternpane",transparent:!0,surface:`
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
}`});return o.transparent=!0,o.depthWrite=!1,o.side=bt,o}function nt(o,t){return ze({key:t,uniforms:{uCloth:{value:o}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function Ts(){return ze({key:"coir",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = wp.xz;
  float f = vnoise2(q * vec2(260.0, 70.0)) * vnoise2(q * vec2(70.0, 260.0));
  float n = fbm2(q * 6.0);
  vec3 c = vec3(0.34, 0.22, 0.1) * (0.65 + 0.7 * f) * (0.85 + 0.3 * n);
  c = mix(c, c * vec3(0.7, 0.66, 0.6), smoothstep(0.45, 0.8, fbm2(q * 2.0 + 3.0)) * 0.5);
  s.albedo = c;
  s.rough = 0.98;
  s.height = f * 0.004;
  return s;
}`})}function Ds(){return ze({key:"soilmound",surface:`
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
}`})}const y0=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}];class ve{constructor(){q(this,"pos",[]);q(this,"nor",[]);q(this,"uv",[]);q(this,"idx",[]);q(this,"seeds",[]);q(this,"seed",0);q(this,"extra",{});q(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(t,e){this.extra[t]||(this.extra[t]=new Array(this.vertexCount*e).fill(0),this.extraSize[t]=e)}vertex(t,e,n,r,a){const s=this.vertexCount;this.pos.push(t[0],t[1],t[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(n,r),this.seeds.push(this.seed);for(const i of Object.keys(this.extra)){const l=this.extraSize[i],u=a&&a[i]?a[i]:new Array(l).fill(0);for(let f=0;f<l;f++)this.extra[i].push(u[f])}return s}tri(t,e,n){this.idx.push(t,e,n)}quad(t,e,n,r,a=0,s=0,i){const l=S0(t,e,r),u=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),f=Math.hypot(r[0]-t[0],r[1]-t[1],r[2]-t[2]),p=this.vertex(t,l,a,s,i),c=this.vertex(e,l,a+u,s,i),v=this.vertex(n,l,a+u,s+f,i),m=this.vertex(r,l,a,s+f,i);this.tri(p,c,v),this.tri(p,v,m)}quadUV(t,e,n,r,a,s,i,l){const u=S0(t,e,r),f=this.vertex(t,u,a[0],a[1]),p=this.vertex(e,u,s[0],s[1]),c=this.vertex(n,u,i[0],i[1]),v=this.vertex(r,u,l[0],l[1]);this.tri(f,p,c),this.tri(f,c,v)}box(t,e,n,r,a,s){this.quad([t,e,s],[r,e,s],[r,a,s],[t,a,s],t,e),this.quad([r,e,n],[t,e,n],[t,a,n],[r,a,n],-r,e),this.quad([r,e,s],[r,e,n],[r,a,n],[r,a,s],s,e),this.quad([t,e,n],[t,e,s],[t,a,s],[t,a,n],-n,e),this.quad([t,a,s],[r,a,s],[r,a,n],[t,a,n],t,-s),this.quad([t,e,n],[r,e,n],[r,e,s],[t,e,s],t,n)}obox(t,e,n,r,a,s,i,l){const u=-r,f=n,p=a/2,c=s/2,v=(Z,te)=>[t+n*Z+u*te,e+r*Z+f*te],m=v(-p,-c),R=v(p,-c),T=v(p,c),y=v(-p,c),D=(Z,te)=>this.quad([Z[0],i,Z[1]],[te[0],i,te[1]],[te[0],l,te[1]],[Z[0],l,Z[1]],0,i);D(R,m),D(T,R),D(y,T),D(m,y),this.quad([m[0],l,m[1]],[y[0],l,y[1]],[T[0],l,T[1]],[R[0],l,R[1]],0,0)}horizontal(t,e,n=!0,r,a=[]){const s=[...t];for(const c of a)s.push(...c);const i=t.map(c=>new Oe(c[0],c[1])),l=a.map(c=>c.map(v=>new Oe(v[0],v[1]))),u=uo.triangulateShape(i,l),f=n?[0,1,0]:[0,-1,0],p=this.vertexCount;for(const c of s){const v=r?r(c[0],c[1]):[c[0],c[1]];this.vertex([c[0],e,c[1]],f,v[0],v[1])}for(const c of u){const v=s[c[0]],m=s[c[1]],R=s[c[2]];(m[0]-v[0])*(R[1]-v[1])-(m[1]-v[1])*(R[0]-v[0])<0===n?this.tri(p+c[0],p+c[1],p+c[2]):this.tri(p+c[0],p+c[2],p+c[1])}}merge(t){const e=this.vertexCount;this.pos.push(...t.pos),this.nor.push(...t.nor),this.uv.push(...t.uv),this.seeds.push(...t.seeds);for(const n of t.idx)this.idx.push(n+e)}build(){const t=new Be;t.setAttribute("position",new Se(this.pos,3)),t.setAttribute("normal",new Se(this.nor,3)),t.setAttribute("uv",new Se(this.uv,2)),t.setAttribute("aSeed",new Se(this.seeds,1));for(const e of Object.keys(this.extra))t.setAttribute(e,new Se(this.extra[e],this.extraSize[e]));return t.setIndex(this.vertexCount>65535?new _0(this.idx,1):new I0(this.idx,1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}}function S0(o,t,e){const n=t[0]-o[0],r=t[1]-o[1],a=t[2]-o[2],s=e[0]-o[0],i=e[1]-o[1],l=e[2]-o[2];let u=r*l-a*i,f=a*s-n*l,p=n*i-r*s;const c=Math.hypot(u,f,p)||1;return u/=c,f/=c,p/=c,[u,f,p]}function Ie(o){let t=o>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function mt(o){let t=2166136261;for(let e=0;e<o.length;e++)t^=o.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function S(o,t,e){return t+(e-t)*o()}class Ee{constructor(t,e,n=!0){q(this,"mats",[]);q(this,"cols",[]);this.geo=t,this.mat=e,this.cast=n}add(t,e){this.mats.push(t.clone()),this.cols.push(e.clone())}build(t){if(!this.mats.length)return null;const e=new ho(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)e.setMatrixAt(n,this.mats[n]),e.setColorAt(n,this.cols[n]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=t,e.computeBoundingSphere(),e}}function Gt(o=.42){const t=[[0,0],[o*.45,.25],[o*.5,.5],[o*.32,.78],[0,1],[-o*.32,.78],[-o*.5,.5],[-o*.45,.25]],e=[],n=[],r=[];for(const[i,l]of t)e.push(i,l,-Math.abs(i)*.35),n.push(i/o+.5,l),r.push(0,0,1);const a=[];for(let i=1;i<t.length-1;i++)a.push(0,i,i+1);const s=new Be;return s.setAttribute("position",new Se(e,3)),s.setAttribute("normal",new Se(r,3)),s.setAttribute("uv",new Se(n,2)),s.setIndex(a),s.computeVertexNormals(),s}function Ut(o=.16,t=.5){const e=[[0,0],[o*.5,.12],[o*.48,.45],[o*.28,.78],[0,1],[-o*.28,.78],[-o*.48,.45],[-o*.5,.12]],n=[],r=[];for(const[i,l]of e)n.push(i,l,-Math.abs(i)*t-l*l*.12),r.push(i/o+.5,l);const a=[];for(let i=1;i<e.length-1;i++)a.push(0,i,i+1);const s=new Be;return s.setAttribute("position",new Se(n,3)),s.setAttribute("uv",new Se(r,2)),s.setIndex(a),s.computeVertexNormals(),s}function Vt(o=3){const t=[],e=[],n=[];for(let a=0;a<o;a++){const s=a/o*Math.PI*2,i=t.length/3,l=[[0,0,0]];for(let u=0;u<=6;u++){const f=(u/6-.5)*1.6,p=1-Math.abs(f)*.3,c=s+f*.55;l.push([Math.cos(c)*p,Math.sin(c)*p,.25+Math.abs(f)*.1])}for(const u of l)t.push(u[0],u[2],u[1]),e.push(.5+u[0]*.5,.5+u[1]*.5);for(let u=1;u<l.length-1;u++)n.push(i,i+u,i+u+1)}const r=new Be;return r.setAttribute("position",new Se(t,3)),r.setAttribute("uv",new Se(e,2)),r.setIndex(n),r.computeVertexNormals(),r}function Rs(o=22,t=.75){const e=[],n=[],r=[],s=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),r.push(s,s+1,s+2,s,s+2,s+3);for(let l=0;l<o;l++){const u=(l/(o-1)-.5)*Math.PI*1.25,f=Math.sin(u),p=Math.cos(u),c=.028,v=e.length/3,m=T=>-T*T*.18*(.6+Math.abs(u)),R=4;for(let T=0;T<=R;T++){const y=T/R,D=y*t,Z=c*(1-y*.6),te=f*D,P=.55+p*D,J=m(y)+Math.abs(f)*.05*y;e.push(te-p*Z,P+f*Z,J,te+p*Z,P-f*Z,J-.01),n.push(0,y,1,y)}for(let T=0;T<R;T++){const y=v+T*2;r.push(y,y+1,y+3,y,y+3,y+2)}}const i=new Be;return i.setAttribute("position",new Se(e,3)),i.setAttribute("uv",new Se(n,2)),i.setIndex(r),i.computeVertexNormals(),i}function qs(o=2.4,t=26){const e=[],n=[],r=[],a=i=>[0,Math.sin(i*1.7)*o*.55,-i*o*.15-i*i*o*.55];for(let i=0;i<t;i++){const l=.15+i/t*.85,[u,f,p]=a(l);for(const c of[-1,1]){const v=.5*Math.sin(l*Math.PI)+.12,m=e.length/3,R=u+c*v,T=f-v*.35,y=p+v*.1;e.push(u,f,p,u,f+.04,p,R,T,y),n.push(.5,0,.5,.1,c>0?1:0,1),r.push(m,m+1,m+2)}}const s=new Be;return s.setAttribute("position",new Se(e,3)),s.setAttribute("uv",new Se(n,2)),s.setIndex(r),s.computeVertexNormals(),s}const M0=new Ze,z0=new N0,k0=new fo,P0=new me,A0=new me;function Ae(o,t,e,n,r,a,s,i,l){k0.set(r,a,s,"YXZ"),z0.setFromEuler(k0),P0.set(t,e,n),A0.set(i,i,i),M0.compose(P0,z0,A0),o.add(M0,l)}function at(o,t=0){return t===1?new $(S(o,.04,.075),S(o,.12,.2),S(o,.03,.055)):t===2?new $(S(o,.09,.15),S(o,.18,.27),S(o,.045,.08)):new $(S(o,.05,.11),S(o,.15,.27),S(o,.03,.065))}function Ot(o){return new $(S(o,.55,.78),S(o,.015,.05),S(o,.2,.36))}function Gs(o,t,e,n,r=[]){const a=new ft;a.name="foliage";const s=Ie(20261212),i=new Ee(Gt(),o.leaves),l=new Ee(Gt(.55),o.leaves),u=new Ee(Gt(.7),o.leaves),f=new Ee(Vt(3),o.bracts),p=new Ee(Vt(5),o.bracts,!1),c=new Ee(Rs(),o.fronds),v=new Ee(qs(),o.fronds),m=new Ee(Ut(.16),o.fronds),R=new Ee(Ut(.05,.2),o.leaves,!1),T=[],y=[],D=new Ee(Vt(3),o.bracts,!1),Z=new Ee(Gt(.5),o.bark,!1),te=new Ee(Ut(.035,.15),o.leaves,!0),P=Ie(4242),J=new ve,fe=[],z=[],_=[],M=[],h=[],d=Math.max(.3,e),b=(x,g,C,G,F,N,E,U,Q=fe)=>{const j=Math.hypot(G-x,F-g,N-C),X=new He(U,E,j,7,1,!0);X.translate(0,j/2,0);const re=new me(G-x,F-g,N-C).normalize();X.applyQuaternion(new N0().setFromUnitVectors(new me(0,1,0),re)),X.translate(x,g,C),Q.push(X)},w=(x,g,C,G,F,N,E=i,U=.09,Q,j=s)=>{const X=Math.round(F*d);for(let re=0;re<X;re++){const ce=j()*2-1,ge=j()*Math.PI*2,pe=G*(.75+.25*Math.cbrt(j())),be=Math.sqrt(1-ce*ce)*Math.cos(ge),ke=Math.sqrt(1-ce*ce)*Math.sin(ge),qe=x+be*pe,Le=g+ce*pe*.85,Fe=C+ke*pe;if(!(Le<.02))if(Q&&j()<Q.frac)Ae(Q.sc,qe,Le,Fe,j()*6,j()*6,j()*6,Q.size*S(j,.7,1.3),Q.col());else{const Je=Math.atan2(be,ke);Ae(E,qe,Le,Fe,-Math.acos(Math.max(-1,Math.min(1,ce)))+S(j,-.5,.5),Je+S(j,-.6,.6),S(j,-.6,.6),U*S(j,.75,1.25),at(j,N))}}};for(const x of r)w(x.x,x.y,x.z,x.r,x.n,0,i,.075,x.flower==="red"?{col:()=>new $(.72,S(s,.01,.05),.03),frac:.18,sc:p,size:.03}:void 0);const A=t.beds;for(let x=0;x<A.length;x++){const g=A[x];if(g.width<.3)continue;const C=A[x-1];C&&C.lane===g.lane&&Math.hypot(C.x-g.x,C.z-g.z)<.9;const G=Math.floor(g.s/6.5)+(g.nx>0?100:0),F=Ie(G*7919+g.lane.length*31)(),N=g.width;{const E=Math.min(.42,N*.55),U=[new $(.85,.8,.72),new $(.75,.22,.42),new $(.45,.3,.75),new $(.9,.55,.08)][Math.floor(Ie(G*31+7)()*4)];N>.8&&x%3===1&&w(g.x,.45,g.z,Math.min(.5,N*.4),180,0,i,.08),w(g.x,.18,g.z,E,150,0,i,.07,{col:()=>U.clone().multiplyScalar(S(s,.8,1.1)),frac:.16,sc:p,size:.026})}{const E=g.lane==="garden"?Y:0,U=-g.nz,Q=g.nx;if(x%2===0&&N>.35){const X=new Jt(1,12,6,0,Math.PI*2,0,Math.PI/2);X.scale(Math.min(.6,N*.6),.2+.06*P(),.45),X.rotateY(Math.atan2(g.nx,g.nz)),X.translate(g.x,E+.08,g.z),y.push(X);const re=Ie(x*977+G)();if(re<.5){const ce=Math.min(.62,N*.5)*S(P,.85,1.15),ge=new E0(ce*.78,1),pe=ge.attributes.position;for(let be=0;be<pe.count;be++){const ke=.85+.3*P();pe.setXYZ(be,pe.getX(be)*ke,pe.getY(be)*ke*.85,pe.getZ(be)*ke)}ge.computeVertexNormals(),ge.translate(g.x,E+.12+ce*.7,g.z),T.push(ge),w(g.x,E+.14+ce*.75,g.z,ce,560,0,i,.095,P()<.35?{col:()=>new $(.9,.86,.8),frac:.06,sc:p,size:.02}:void 0,P)}else if(re<.72){const ce=re>.56,ge=Math.round(120*d);for(let pe=0;pe<ge;pe++){const be=P()*Math.PI*2,ke=Math.sqrt(P())*Math.min(.32,N*.4),qe=g.x+Math.cos(be)*ke,Le=g.z+Math.sin(be)*ke,Fe=S(P,.5,.9)*(1-ke*.8),Je=new $(S(P,.12,.2),S(P,.2,.28),S(P,.12,.18));Ae(te,qe,E+.1,Le,S(P,-.35,.35)+(ke>.2?.2:0),P()*6.3,S(P,-.3,.3),Fe,Je),ce&&P()<.45&&Ae(p,qe+S(P,-.03,.03),E+.1+Fe*.95,Le+S(P,-.03,.03),P()*6,P()*6,P()*6,.022,new $(S(P,.32,.42),S(P,.2,.26),S(P,.62,.78)))}}else{for(let ge=0;ge<16;ge++){const pe=ge/16*Math.PI*2+P()*.3,be=ge<5?S(P,.15,.4):S(P,.6,1.15),ke=new $(S(P,.17,.22),S(P,.26,.32),S(P,.22,.27));Ae(m,g.x,E+.16,g.z,-be,pe,0,S(P,.75,1),ke)}M.push({x:g.x,z:g.z,r:.3})}}const j=Math.round(S(P,2,6)*d);for(let X=0;X<j;X++){const re=N/2+.16+Math.pow(P(),2)*.4,ce=S(P,-.35,.35),ge=g.x-g.nx*re+U*ce,pe=g.z-g.nz*re+Q*ce;P()<.7?Ae(D,ge,E+.004,pe,-Math.PI/2+S(P,-.2,.2),P()*6.3,0,S(P,.025,.04),Ot(P)):Ae(Z,ge,E+.006,pe,-Math.PI/2+S(P,-.25,.25),P()*6.3,0,S(P,.05,.08),new $(S(P,.45,.6),S(P,.3,.4),S(P,.12,.18)))}}if(F<.2){const E=.75+.35*Ie(G*13)(),U=new xt(.62,E,Math.min(N,.95)*.9);U.lookAt(new me(g.nx,0,g.nz)),U.translate(g.x,E/2,g.z),T.push(U);const Q=340;for(let j=0;j<Q*d;j++){const X=s();let re=g.x+S(s,-.33,.33)*-g.nz+S(s,-.45,.45)*Math.min(N,.95)*g.nx,ce=g.z+S(s,-.33,.33)*g.nx+S(s,-.45,.45)*Math.min(N,.95)*g.nz,ge=S(s,.05,E);X<.35?ge=E+S(s,-.02,.04):(re-=g.nx*Math.min(N,.95)*.45*(X<.7?1:0),ce-=g.nz*Math.min(N,.95)*.45*(X<.7?1:0)),Ae(l,re,ge,ce,S(s,-1.5,1.5),s()*6.3,S(s,-1,1),.065*S(s,.8,1.2),at(s,1))}}else if(F<.62){if(x%2===0){const E=Math.min(.55,N*.55),U=F<.52;w(g.x,E*.95,g.z,E,160,0,i,.07,U?{col:()=>new $(S(s,.3,.4),S(s,.45,.55),S(s,.75,.9)),frac:.22,sc:p,size:.018}:{col:()=>new $(.75,S(s,.02,.06),.04),frac:.08,sc:p,size:.025})}}else if(F<.8){if(x%2===0){const E=Math.round(16*d);for(let U=0;U<E;U++){const Q=s()*Math.PI*2,j=S(s,.3,1.1);Ae(u,g.x+S(s,-.2,.2),S(s,.05,.3),g.z+S(s,-.2,.2),-j,Q,0,S(s,.22,.38),at(s,0))}}}else if(F<.88&&x%6===0&&N>.6){for(let E=0;E<3;E++){const U=E/3*Math.PI*2+s(),Q=S(s,.38,.5);w(g.x+Math.cos(U)*.22,Q*.95+S(s,0,.25),g.z+Math.sin(U)*.22,Q,200,0,i,.075,{col:()=>new $(.9,.86,.78),frac:.05,sc:p,size:.02})}M.push({x:g.x,z:g.z,r:.35})}else w(g.x,.18,g.z,.3,90,0,i,.07)}{const x=(g,C,G,F,N)=>{for(let E=0;E<N*d;E++){const U=P()*C,j=(P()<.5?-1:1)*(G-.03-Math.pow(P(),2.5)*.35),X=g.ox+g.ax*U+g.cx*j,re=g.oz+g.az*U+g.cz*j;P()<.6?Ae(D,X,F+.004,re,-Math.PI/2+S(P,-.3,.3),P()*6.3,0,S(P,.025,.04),Ot(P)):Ae(Z,X,F+.006,re,-Math.PI/2+S(P,-.3,.3),P()*6.3,0,S(P,.05,.085),new $(S(P,.42,.58),S(P,.28,.38),S(P,.1,.16)))}};x(ne,Xe,oe,Y,110),x(Pe,Ge,we,0,70)}for(const x of t.climbers){const g=x.q[0]-x.p[0],C=x.q[1]-x.p[1],G=Math.hypot(g,C);if(G<1)continue;const F=g/G,N=C/G,E=Math.max(1,Math.floor(G/3.2));for(let U=0;U<E;U++){if(s()>.8)continue;const Q=(U+.5)*(G/E)+S(s,-.6,.6),j=S(s,1.4,2.6),X=x.p[0]+F*Q+x.n[0]*.12,re=x.p[1]+N*Q+x.n[1]*.12;if(n(X,re,.05))continue;const ce=Math.max(0,x.top-2.6);b(X,ce,re,X+x.n[0]*.05,x.top*.8,re+x.n[1]*.05,.05,.03);for(let pe=0;pe<3;pe++)b(X,ce+.3,re,X+F*S(s,-.9,.9)+x.n[0]*.08,x.top-S(s,.1,.6),re+N*S(s,-.9,.9)+x.n[1]*.08,.025,.012);const ge=Math.round(j*34*d);for(let pe=0;pe<ge;pe++){const be=S(s,-.5,.5)*j,ke=Math.pow(s(),.7),qe=x.top+.2-ke*Math.min(2.4,x.top*.85)*(.55+.45*Math.cos(be*1.4));if(qe<.25)continue;const Le=.08+S(s,0,.3)*(1-ke*.6)+(qe>x.top-.25?S(s,-.35,.05):0),Fe=S(s,.1,.2),Je=s(),yt=Math.round(S(s,8,18)),k=Ot(s);Je<.25&&k.setRGB(S(s,.42,.55),S(s,.01,.03),S(s,.08,.14));for(let O=0;O<yt+8;O++){const ie=S(s,-1,1)*Fe,xe=S(s,-1,.6)*Fe,Me=S(s,-.4,1)*Fe,Ne=x.p[0]+F*(Q+be+ie)+x.n[0]*(Le+Me),pt=qe+xe,dt=x.p[1]+N*(Q+be+ie)+x.n[1]*(Le+Me);if(!(pt<.15)&&!(n(Ne,dt,-.05)&&pt<2))if(O<yt){const H0=k.clone().multiplyScalar(S(s,.8,1.15));Ae(f,Ne,pt,dt,s()*6,s()*6,s()*6,S(s,.035,.055),H0)}else Ae(i,Ne,pt,dt,s()*6,s()*6,s()*6,S(s,.08,.12),at(s,1))}}for(const pe of[1.2,2,2.8]){if(pe>x.top-.15||pe<ce+.3)continue;const be=x.p[0]+F*Q+x.n[0]*.035,ke=x.p[1]+N*Q+x.n[1]*.035;J.obox(be,ke,F,N,j+.4,.008,pe-.004,pe+.004)}h.push({x:X,z:re,kind:"cicada"})}}const L=(x,g,C,G,F)=>{if(n(x,g,.3))return;b(x,0,g,x+S(s,-.2,.2),C*.55,g+S(s,-.2,.2),.16,.1);const N=F?5:4;for(let E=0;E<N;E++){const U=E/N*Math.PI*2+s(),Q=G*.5,j=x+Math.cos(U)*Q,X=g+Math.sin(U)*Q,re=C*.72+S(s,-.3,.4);b(x,C*.5,g,j,re,X,.08,.04),w(j,re+.2,X,G*.45,260,0,i,.11)}w(x,C*.85,g,G*.5,240,0,i,.11),M.push({x,z:g,r:.3}),h.push({x,z:g,kind:"cicada"})},I=(x,g,C)=>{b(x,0,g,x+S(s,-.4,.4),C,g+S(s,-.4,.4),.26,.2,z);const G=18;for(let F=0;F<G;F++)Ae(v,x,C,g,S(s,-.2,.5),F/G*Math.PI*2+s()*.3,0,S(s,.9,1.2),at(s,2));M.push({x,z:g,r:.35})},H=(x,g,C)=>{b(x,0,g,x,C*.3,g,.12,.1);const G=new He(.06,.5,C-.7,10,6),F=G.getAttribute("position");for(let E=0;E<F.count;E++){const U=F.getY(E)/(C-.7)+.5,Q=Math.sin(Math.min(1,(1-U)*1.25)*Math.PI*.5)*.5+.04,j=Math.atan2(F.getZ(E),F.getX(E)),X=Q*(.9+.15*Math.sin(j*5+U*9));F.setXYZ(E,Math.cos(j)*X,F.getY(E),Math.sin(j)*X)}G.computeVertexNormals(),G.translate(x,.7+(C-.7)/2,g),T.push(G);const N=Math.round(1700*d);for(let E=0;E<N;E++){const U=s(),Q=.6+U*(C-.6),j=.55*Math.sin(Math.min(1,(1-U)*1.25)*Math.PI*.5)*(.85+.25*s())+.05,X=s()*Math.PI*2;Ae(l,x+Math.cos(X)*j,Q,g+Math.sin(X)*j,S(s,-1.2,0),X+Math.PI/2,S(s,-.5,.5),S(s,.13,.18),at(s,1))}};L(-149.3,37,4.6,2.6,!0),L(-147.2,42.8,4.2,2.4,!0),L(-168.46,11.2,6,3.4,!1),L(-163,15.9,5.2,3,!1),L(-175.35,7,4.4,3,!0),L(-157.2,61.8,4,2.2,!0),L(-139,47,5,3,!1),L(-166.5,79.7,4.2,2.4,!0);for(const[x,g,C]of[[-188.4,75.6,9],[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])I(x,g,C);for(const[x,g,C]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])H(x,g,C);const B=(x,g,C)=>{for(let F=0;F<34;F++){const N=F/34,E=.15+N*1.15,U=new $(S(s,.1,.14),S(s,.2,.25),S(s,.15,.19));Ae(m,x,.04,g,-E,F*2.399+s()*.2,0,C*(1.05-N*.45)*S(s,.9,1.1),U)}M.push({x,z:g,r:.35*C+.2})},W=(x,g)=>{for(let C=0;C<12;C++){const G=s()*6.3,F=S(s,.1,.6);b(x,0,g,x+Math.sin(G)*Math.sin(F)*.5,Math.cos(F)*.5,g+Math.cos(G)*Math.sin(F)*.5,.012,.01),Ae(m,x+Math.sin(G)*Math.sin(F)*.5,Math.cos(F)*.5,g+Math.cos(G)*Math.sin(F)*.5,-F-.2,G,S(s,-.3,.3),S(s,.5,.75),at(s,0))}for(let C=0;C<4;C++)Ae(p,x+S(s,-.25,.25),S(s,.85,1.1),g+S(s,-.25,.25),0,s()*6,1.4,.06,new $(.8,.28,.03));M.push({x,z:g,r:.4})};I(-169.9,11.6,5.4),I(-169.7,28.4,4.3),W(-178.87,27.6),W(-172.2,28.4),B(-178,28.1,.75),B(-183.1,12.5,.9),B(-169.4,12.2,.7);const V=(x,g,C,G,F,N)=>{const E=Math.hypot(C-x,G-g),U=(C-x)/E,Q=(G-g)/E,j=new xt(E,F-.08,N-.1);j.rotateY(-Math.atan2(Q,U)),j.translate((x+C)/2,(F-.08)/2,(g+G)/2),T.push(j);const X=Math.round(E*N*260*d);for(let re=0;re<X;re++){const ce=S(s,0,E),ge=s();let pe=S(s,-.5,.5)*N,be=S(s,.05,F);ge<.4?be=F+S(s,-.04,.02):pe=(ge<.7?-.5:.5)*N+S(s,-.03,.03),Ae(l,x+U*ce-Q*pe,be,g+Q*ce+U*pe,S(s,-1.5,1.5),s()*6.3,S(s,-1,1),.07*S(s,.8,1.2),at(s,1))}for(let re=.3;re<E;re+=.6)M.push({x:x+U*re,z:g+Q*re,r:N*.5+.05})};V(K.x0+.6,K.z1-.55,K.x1-2.2,K.z1-.55,.85,.7),V(K.x0+.5,K.z0+.8,K.x0+.5,K.z1-2.6,.95,.7),V(K.x0+1.2,K.z0+.5,K.x1-3,K.z0+.5,.8,.6);{const x=Math.round(9e3*d);for(let g=0;g<x;g++){const C=S(s,K.x0+.9,K.x1-.3),G=S(s,K.z0+.9,K.z1-1);if(C>tt.x0-.9&&C<tt.x1+.9&&G>tt.z0-.9&&G<tt.z1+.9)continue;const F=new $(S(s,.05,.1),S(s,.12,.2),S(s,.025,.045));Ae(R,C,0,G,S(s,-.35,.35),s()*6.3,S(s,-.3,.3),S(s,.06,.11),F)}}const ee=[i.build("leaves"),l.build("hedge-leaves"),u.build("big-leaves"),f.build("bougainvillea"),p.build("flowers"),c.build("fan-palms"),v.build("feather-palms"),m.build("blades"),R.build("lawn-tufts"),D.build("fallen-petals"),Z.build("dry-leaves"),te.build("herbs")];if(J.vertexCount){const x=new ue(J.build(),o.ironBlack);x.castShadow=!0,x.receiveShadow=!0,a.add(x)}for(const x of ee)x&&a.add(x);const he=(x,g,C)=>{if(!x.length)return;const G=At(x),F=new ue(G,g);F.castShadow=!0,F.receiveShadow=!0,F.name=C,a.add(F)};return he(fe,o.bark,"trunks"),he(z,o.palmBark,"palm-trunks"),he(_,o.foliageCore,"hedge-cores"),he(T,o.foliageCore,"foliage-cores"),he(y,o.soilMound,"soil-mounds"),{group:a,obstacles:M,emitters:h}}function At(o){const t=[],e=[],n=[],r=[];for(const s of o){const i=(s.index,s),l=t.length/3,u=i.getAttribute("position"),f=i.getAttribute("normal"),p=i.getAttribute("uv");for(let c=0;c<u.count;c++)t.push(u.getX(c),u.getY(c),u.getZ(c)),f?e.push(f.getX(c),f.getY(c),f.getZ(c)):e.push(0,1,0),p?n.push(p.getX(c),p.getY(c)):n.push(0,0);if(i.index)for(let c=0;c<i.index.count;c++)r.push(i.index.getX(c)+l);else for(let c=0;c<u.count;c++)r.push(l+c);s.dispose()}const a=new Be;return a.setAttribute("position",new Se(t,3)),a.setAttribute("normal",new Se(e,3)),a.setAttribute("uv",new Se(n,2)),a.setIndex(t.length/3>65535?new _0(r,1):new I0(r,1)),a.computeBoundingSphere(),a}let et=[];function Bt(o,t,e,n,r=28){const a=new U0(o.map(([s,i])=>new Oe(s,i)),r);return a.translate(t,e,n),a}function Wt(o,t,e=0){for(const n of Ve)if(ht(n,o,t).d<=n.hw+e)return!0;for(const n of Te)if(De(n,o,t,e))return!0;return o>K.x0-e&&o<K.x1+e&&t>K.z0-e&&t<K.z1+e}function Ls(){const o=[];for(const e of Ve)for(const n of ps(e,e.front))o.push([je(n)]);o.push([je(Mt(ne,-2.6,Xe+.01,-oe-.3,oe+.3))]),o.push([je(Mt(ne,ye.a0,ye.a1,-2.3,ye.hw))]),o.push([je(Mt(ne,Ce.a0-.01,Ce.a1+.3,-1.7-.32,Ce.hw+.32))]),o.push([je(Mt(ne,Ce.a1+.3,Ce.a1+16,-3.2,3.2))]),o.push([je(Mt(Pe,-1,Ge+.01,-we-.3,we+.3))]),o.push([je([[K.x0,K.z0],[K.x1,K.z0],[K.x1,K.z1],[K.x0,K.z1]])]);const t=[];for(let e=0;e<20;e++)t.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return o.push([je(t)]),o}function je(o){const t=o.map(r=>[r[0],r[1]]),e=t[0],n=t[t.length-1];return(e[0]!==n[0]||e[1]!==n[1])&&t.push([e[0],e[1]]),t}function C0(o,t,e){for(const n of o){if(!lt(t,e,n[0]))continue;let r=!1;for(let a=1;a<n.length;a++)lt(t,e,n[a])&&(r=!0);if(!r)return!0}return!1}function ct(o){return(t,e,n,r,a,s,i)=>{const l=(e+n)/2,u=(r+a)/2,f=o.p[0]+o.d[0]*l+o.n[0]*u,p=o.p[1]+o.d[1]*l+o.n[1]*u;t.obox(f,p,o.d[0],o.d[1],Math.abs(n-e),Math.abs(a-r),s,i)}}function Fs(o,t,e,n,r,a){const s=(v,m)=>[t.p[0]+t.d[0]*v+t.n[0]*m,t.p[1]+t.d[1]*v+t.n[1]*m],i=s(e,.02),l=s(n,.02),u=s(n,a),f=s(e,a),p=r-a*.38;o.awning.quad([i[0],r,i[1]],[f[0],p,f[1]],[u[0],p,u[1]],[l[0],r,l[1]]),o.awning.quad([f[0],p,f[1]],[f[0],p-.2,f[1]],[u[0],p-.2,u[1]],[u[0],p,u[1]]);const c=ct(t);for(const v of[e+.05,n-.05])c(o.ironB,v-.01,v+.01,0,a,p-.02,p)}function Es(o,t,e,n,r){const a=ct(t),s=r/2;Ke(o,a,e,.85,n+.1,n+2.15),a(o.timberDark,e-s,e+s,0,.95,n-.12,n);for(const m of[e-s+.1,e,e+s-.1])a(o.timberDark,m-.05,m+.05,0,.85,n-.3,n-.12);a(o.timber,e-s,e+s,.88,.95,n+.95,n+1);for(let m=e-s+.04;m<=e+s-.03;m+=.12)a(o.ironB,m-.009,m+.009,.9,.92,n,n+.95);for(const m of[-1,1]){a(o.timber,e+m*s-.035,e+m*s+.035,0,.95,n+.95,n+1);for(let R=.08;R<.9;R+=.12)a(o.ironB,e+m*s-.009,e+m*s+.009,R-.009,R+.009,n,n+.95)}const i=(m,R)=>[t.p[0]+t.d[0]*m+t.n[0]*R,t.p[1]+t.d[1]*m+t.n[1]*R],l=n+2.55,u=i(e-s-.15,0),f=i(e+s+.15,0),p=i(e+s+.15,1.15),c=i(e-s-.15,1.15),v=Math.hypot(1.15,.42);o.roof.quadUV([c[0],l-.42,c[1]],[p[0],l-.42,p[1]],[f[0],l,f[1]],[u[0],l,u[1]],[0,0],[r+.3,0],[r+.3,v],[0,v]),o.soffit.quad([u[0],l-.05,u[1]],[f[0],l-.05,f[1]],[p[0],l-.46,p[1]],[c[0],l-.46,c[1]]),a(o.terra,e-s-.15,e+s+.15,1.08,1.15,l-.5,l-.42);for(const m of[-1,1])a(o.timberDark,e+m*(s+.05)-.05,e+m*(s+.05)+.05,0,1.05,l-.5,l-.42),a(o.timberDark,e+m*(s+.05)-.04,e+m*(s+.05)+.04,0,.08,l-1.1,l-.42)}function T0(o,t,e,n,r,a,s,i){const l=-r,u=n,f=(y,D)=>[t+n*y+l*D,e+r*y+u*D],p=.5,c=.13;for(const[y,D]of[[-c,-c],[c,-c],[c,c],[-c,c]]){const[Z,te]=f(y,D);o.ironB.obox(Z,te,n,r,.022,.022,a,a+p)}o.ironB.obox(t,e,n,r,.29,.29,a-.012,a+.012),o.ironB.obox(t,e,n,r,.29,.29,a+p-.012,a+p+.012);const v=a+p+.012;et.push(Bt([[0,0],[.205,0],[.212,.012],[.2,.026],[.165,.05],[.12,.085],[.082,.122],[.055,.155],[.04,.18],[.034,.2],[.042,.215],[.046,.23],[.036,.245],[0,.25]],t,v,e));const m=new Jt(.03,16,12);m.translate(t,v+.275,e),et.push(m);const R=new Et(.028,.006,8,20);R.rotateY(Math.atan2(r,n)),R.translate(t,v+.33,e),et.push(R);let T=0;for(let y=v+.37;y<s-.07;y+=.042){const D=new Et(.019,.0045,6,14);D.scale(.7,1.25,1),D.rotateY(T++%2?Math.atan2(r,n):Math.atan2(r,n)+Math.PI/2),D.translate(t,y,e),et.push(D)}et.push(Bt([[0,-.06],[.03,-.058],[.055,-.045],[.075,-.02],[.085,0],[0,0]],t,s,e)),et.push(Bt([[0,-.11],[.012,-.1],[.022,-.075],[.06,-.045],[.15,-.015],[.19,-.005],[.19,0],[0,0]],t,a-.012,e));for(const y of[a+p*.5])for(const D of[-1,1]){const[Z,te]=f(D*c,0);o.ironB.obox(Z,te,n,r,.012,c*2,y-.006,y+.006);const[P,J]=f(0,D*c);o.ironB.obox(P,J,n,r,c*2,.012,y-.006,y+.006)}o.pane.obox(t,e,n,r,c*2-.01,c*2-.01,a+.005,a+p-.005),o.ironB.obox(t,e,n,r,.035,.035,a+p*.62,a+p-.01),i.push({x:t,y:a+p*.52,z:e})}function D0(o,t,e,n,r,a,s,i){const l=[t.d[0]*Math.cos(s)*i+t.n[0]*Math.sin(s),t.d[1]*Math.cos(s)*i+t.n[1]*Math.sin(s)],u=t.p[0]+t.d[0]*e+t.n[0]*.03,f=t.p[1]+t.d[1]*e+t.n[1]*.03,p=u+l[0]*(n/2),c=f+l[1]*(n/2),v=[l[0]*i,l[1]*i];o.timber.obox(p,c,v[0],v[1],n,.035,r,r+.06),o.timber.obox(p,c,v[0],v[1],n,.035,a-.06,a);for(const m of[-1,1])o.timber.obox(p+l[0]*m*(n/2-.025),c+l[1]*m*(n/2-.025),v[0],v[1],.05,.035,r,a);for(let m=r+.08;m<a-.08;m+=.055)o.timber.obox(p,c,v[0],v[1],n-.08,.026,m,m+.035)}function Re(o,t,e,n,r,a,s,i=o.timber){t(i,e,e+.05,s,s+.035,r,a),t(i,n-.05,n,s,s+.035,r,a),t(i,e,n,s,s+.035,r,r+.06),t(i,e,n,s,s+.035,a-.06,a);for(let u=r+.08;u<a-.08;u+=.055)t(i,e+.04,n-.04,s+.005,s+.035-.004,u,u+.035)}function Ht(o,t,e,n,r,a,s){const i=n/2+.06,l=.016;for(let u=e-i+.05;u<=e+i-.04;u+=.105)t(o.ironG,u-l/2,u+l/2,s-l,s,r-.02,a+.02);for(const u of[r+.05,(r+a)/2,a-.05])t(o.ironG,e-i,e+i,s-l*1.4,s+.004,u-.012,u+.012),t(o.ironG,e-i-.01,e-i+.01,.01,s,u-.01,u+.01),t(o.ironG,e+i-.01,e+i+.01,.01,s,u-.01,u+.01);for(let u=r+.2;u<a-.1;u+=.3)t(o.ironG,e-i-.008,e-i+.008,.02,s,u-.008,u+.008),t(o.ironG,e+i-.008,e+i+.008,.02,s,u-.008,u+.008);t(o.painted,e-i-.08,e+i+.08,0,s+.07,a+.03,a+.1),t(o.painted,e-i-.04,e+i+.04,0,s+.04,a+.1,a+.15),t(o.terra,e-i-.05,e+i+.05,0,s+.05,r-.1,r-.03)}function Ke(o,t,e,n,r,a){const s=n/2,i=.17;t(o.glass,e-s,e+s,-.02,.006,r,a),t(o.painted,e-s-.12,e-s,0,i,r-.02,a+.12),t(o.painted,e+s,e+s+.12,0,i,r-.02,a+.12),t(o.painted,e-s-.12,e+s+.12,0,i,a,a+.12),t(o.painted,e-s-.17,e+s+.17,0,i-.03,a+.12,a+.17),t(o.timberDark,e-.02,e+.02,0,.02,r,a),t(o.timberDark,e-s,e+s,0,.02,r+(a-r)*.62,r+(a-r)*.62+.04),t(o.terra,e-s-.14,e+s+.14,0,i+.07,r-.06,r),t(o.painted,e-s-.1,e+s+.1,0,i-.02,r-.11,r-.06)}function Yt(o,t,e,n,r){const a=n/2,s=2.12,i=r()<.7?o.timber:o.timberDark;t(i,e-a,e+a,-.04,0,0,s);const l=n>1.15?2:1,u=n/l;for(let f=0;f<l;f++){const p=e-a+f*u;for(let c=0;c<3;c++){const v=.18+c*.64;t(i,p+.09,p+u-.09,0,.022,v,v+.52)}t(o.ironB,p+u*(f===0?.85:.15)-.015,p+u*(f===0?.85:.15)+.015,0,.06,1,1.06)}t(o.timberDark,e-a-.09,e-a,-.04,.1,0,s+.09),t(o.timberDark,e+a,e+a+.09,-.04,.1,0,s+.09),t(o.timberDark,e-a-.09,e+a+.09,-.04,.1,s,s+.09),t(o.painted,e-a-.24,e-a-.09,0,.2,0,s+.24),t(o.painted,e+a+.09,e+a+.24,0,.2,0,s+.24),t(o.painted,e-a-.24,e+a+.24,0,.2,s+.09,s+.24),t(o.terra,e-a-.05,e+a+.05,0,.34,0,.11),t(o.ceramic,e+a+.32,e+a+.54,0,.015,1.55,1.72),t(o.coir,e-a+.08,e+a-.08,.36,.86,0,.018),t(o.timberDark,e-a+.06,e+a-.06,.34,.36,0,.02),t(o.painted,e-a-.4,e-a-.32,0,.025,1.18,1.28),t(o.painted,e-a-.385,e-a-.335,0,.012,1.28,2.2),r()<.55&&(t(o.ironG,e+a+.3,e+a+.58,0,.1,1,1.32),t(o.ironB,e+a+.34,e+a+.54,.1,.106,1.24,1.26))}function W0(o,t,e,n){t(o.painted,e-.13,e+.13,0,.03,n-.08,n+.08);for(let r=-2;r<=2;r++)t(o.ironB,e-.1,e+.1,0,.035,n+r*.028-.006,n+r*.028+.006)}function Xt(o,t,e,n){t(o.painted,e-.045,e+.045,.04,.13,.12,n-.15);for(let r=.6;r<n-.3;r+=1.2)t(o.ironB,e-.06,e+.06,0,.05,r,r+.03);t(o.painted,e-.05,e+.12,.04,.16,0,.14),t(o.painted,e-.11,e+.11,0,.2,n-.22,n-.12),t(o.painted,e+.16,e+.42,0,.09,.55,.88)}function _s(o,t,e){const n=ct(t),r=t.len;if(r<2.4)return;const a=Math.max(1,Math.floor((r-.6)/2.7)),s=r/a,i=t.H>4.5;for(let l=0;l<a;l++){const u=s*(l+.5),f=e();f<.62?(Ke(o,n,u,.8,1,2),e()<.55?(Re(o,n,u-.41,u-.01,1.01,1.99,.03,o.shutterG),Re(o,n,u+.01,u+.41,1.01,1.99,.03,o.shutterG)):(Re(o,n,u-.98,u-.56,1.01,1.99,0,o.shutterG),Re(o,n,u+.56,u+.98,1.01,1.99,0,o.shutterG))):f<.8&&(Ke(o,n,u,.5,1.45,1.95),Ht(o,n,u,.5,1.45,1.95,.1)),i&&e()<.85&&(Ke(o,n,u,.8,3.55,4.75),e()<.5?(Re(o,n,u-.98,u-.56,3.56,4.74,0,o.shutterG),Re(o,n,u+.56,u+.98,3.56,4.74,0,o.shutterG)):(Re(o,n,u-.41,u-.01,3.56,4.74,.03,o.timber),Re(o,n,u+.01,u+.41,3.56,4.74,.03,o.timber))),e()<.3&&W0(o,n,u+.9,.3)}r>3&&e()<.6&&Xt(o,n,r-.25,t.H)}function Is(o,t,e,n,r){o.stucco.obox(t,e,1,0,.6,.48,n,n+r),o.painted.obox(t,e,1,0,.7,.58,n+r,n+r+.06);for(const a of[-1,1])o.painted.obox(t+a*.24,e,1,0,.1,.4,n+r+.06,n+r+.3);o.terra.obox(t,e,1,0,.8,.66,n+r+.3,n+r+.36),o.roof.obox(t,e,1,0,.74,.6,n+r+.36,n+r+.44)}function Ns(o,t,e,n){Ke(o,t,e,.85,n+.1,n+2.15),t(o.painted,e-.85,e+.85,0,.55,n-.1,n),t(o.ironB,e-.85,e+.85,.5,.54,n+.92,n+.96);for(let r=e-.82;r<=e+.83;r+=.11)t(o.ironB,r-.007,r+.007,.515,.53,n,n+.93);t(o.ironB,e-.86,e-.84,0,.54,n+.92,n+.96),t(o.ironB,e+.84,e+.86,0,.54,n+.92,n+.96)}function Us(o,t,e,n,r,a){t(o.ironB,e-.015,e+.015,0,.26,n+.33,n+.36),t(o.ironB,e-.04,e+.04,0,.02,n+.2,n+.42),t(o.lantern,e-.07,e+.07,.17,.31,n,n+.28),t(o.ironB,e-.095,e+.095,.145,.335,n+.28,n+.33),t(o.ironB,e-.05,e+.05,.19,.29,n+.33,n+.38),t(o.ironB,e-.08,e+.08,.16,.32,n-.04,n);const s=a.p[0]+a.d[0]*e+a.n[0]*.24,i=a.p[1]+a.d[1]*e+a.n[1]*.24;r.push({x:s,y:n+.14,z:i,hanging:!1})}function Vs(o,t,e,n){const r=ct(t),a=t.len;if(a<1.4)return;const s=Math.max(1,Math.floor((a-.6)/2.5)),i=a/s,l=t.H>4.5;for(let u=0;u<s;u++){const f=i*(u+.5),p=e();if(p<.42?(Ke(o,r,f,.95,.85,1.95),e()<.6&&(Re(o,r,f-.46,f-.01,.86,1.94,.008),Re(o,r,f+.01,f+.46,.86,1.94,.008)),Ht(o,r,f,.95,.85,1.95,.26),e()<.5&&W0(o,r,f+.85,.32)):p<.62?Yt(o,r,f,e()<.5?1:1.4,e):p<.78&&(Ke(o,r,f,.6,1.25,1.85),Ht(o,r,f,.6,1.25,1.85,.12)),t.kind==="pool"&&p<.78&&e()<.6&&Fs(o,t,f-Math.min(1,i*.42),f+Math.min(1,i*.42),2.45,1.15),l&&t.kind==="pool"&&e()<.5)Es(o,t,f,3.3,Math.min(1.9,i*.8));else if(l){const c=e();if(c<.55){Ke(o,r,f,.9,3.55,4.85);const v=R0(e)*1.3+.15,m=R0(e)*1.3+.15;D0(o,t,f-.58,.46,3.55,4.85,Math.PI-v,1),D0(o,t,f+.58,.46,3.55,4.85,m,1)}else c<.75?Ns(o,r,f,3.3):c<.85&&(Ke(o,r,f,.9,3.55,4.85),Re(o,r,f-.46,f-.01,3.56,4.84,.06),Re(o,r,f+.01,f+.46,3.56,4.84,.06))}u%3===1&&e()<.7&&Us(o,r,Math.min(a-.3,f+i*.5),2.25,n,t)}a>3&&e()<.75&&Xt(o,r,.25,t.H),a>7&&e()<.5&&Xt(o,r,a-.25,t.H)}function R0(o){return o()}function Os(o,t){const e=ct(t);e(o.stucco,-.02,t.len+.02,-.22,0,t.H,t.H+.55),e(o.painted,-.04,t.len+.04,-.25,.04,t.H+.55,t.H+.62)}function Lt(o,t,e=1){const r=Math.max(.7,Math.min(2.2,e)),a=(.55+r)*.4,s=t.H-.06,i=(m,R)=>[t.p[0]+t.d[0]*m+t.n[0]*R,t.p[1]+t.d[1]*m+t.n[1]*R],l=i(-.05,.55),u=i(t.len+.05,.55),f=i(t.len+.05,-r),p=i(-.05,-r),c=Math.hypot(.55+r,a);o.roof.quadUV([l[0],s,l[1]],[u[0],s,u[1]],[f[0],s+a,f[1]],[p[0],s+a,p[1]],[0,0],[t.len+.1,0],[t.len+.1,c],[0,c]),o.soffit.quad([u[0],s-.05,u[1]],[l[0],s-.05,l[1]],[p[0],s+a-.05,p[1]],[f[0],s+a-.05,f[1]]);const v=ct(t);for(let m=.18;m<t.len-.1;m+=.5)v(o.timberDark,m-.045,m+.045,0,.55-.05,s-.17,s-.05);v(o.timberDark,-.05,t.len+.05,.55-.06,.55-.02,s-.12,s-.02);for(let m=0;m<t.len;m+=.21)v(o.terra,m+.02,m+.19,.55-.03,.55+.04,s-.02,s+.05),v(o.terra,m+.05,m+.16,.55-.03,.55+.04,s+.05,s+.09);v(o.stucco,-.05,t.len+.05,-r-.14,-r+.02,t.H-.1,s+a),v(o.terra,-.06,t.len+.06,-r-.12,-r+.1,s+a-.02,s+a+.07),v(o.terra,-.06,t.len+.06,-r-.08,-r+.06,s+a+.07,s+a+.12);for(const m of[-.05,t.len+.05]){const R=i(m,.55),T=i(m,-r);o.stucco.quad([R[0],s-.05,R[1]],[T[0],s-.05,T[1]],[T[0],s+a-.03,T[1]],[R[0],s-.03,R[1]]),o.stucco.quad([R[0],s-.03,R[1]],[T[0],s+a-.03,T[1]],[T[0],s-.05,T[1]],[R[0],s-.05,R[1]])}}function gt(o,t,e,n,r,a,s,i){const l=new po;l.moveTo(-e,n),l.lineTo(-a,n),l.lineTo(-a,s),l.absarc(0,s,a,Math.PI,0,!0),l.lineTo(a,n),l.lineTo(e,n),l.lineTo(e,r),l.lineTo(-e,r),l.lineTo(-e,n);const u=new vo(l,{depth:i,bevelEnabled:!1,curveSegments:28}),[f,p]=se(o,t,0),c=new Ze().makeBasis(new me(o.az,0,-o.ax),new me(0,1,0),new me(o.ax,0,o.az));return c.setPosition(f,0,p),u.applyMatrix4(c),u}function le(o,t,e,n,r,a,s,i){const[l,u]=se(t,(e+n)/2,(r+a)/2);o.obox(l,u,t.ax,t.az,n-e,a-r,s,i)}function Bs(o){const t=new ft;t.name="architecture";const e={stucco:new ve,painted:new ve,glass:new ve,timber:new ve,timberDark:new ve,ironG:new ve,ironB:new ve,terra:new ve,roof:new ve,lantern:new ve,ceramic:new ve,rubber:new ve,soffit:new ve,pane:new ve,awning:new ve,shutterG:new ve,coir:new ve,hose:new ve},n=[],r=[],a=[],s=[],i=[];et=[];const l=Ls(),u=y0.filter(h=>!h.passage||h.passage==="Calle Elena covered walkway").map(h=>[je(h.ring),...h.holes.map(je)]);let f=[];try{f=l0.difference(l0.union(u[0],...u.slice(1)),...l)}catch(h){console.warn("pilot: clipping failed",h),f=u.map(d=>d)}const p=(h,d)=>{for(const b of y0)if(lt(h,d,b.ring)){const w=mt(b.id)/4294967296;return b.floors>=2?5.75+w*.5:b.floors===1?3.15+w*.3:2.6}return 5.9};for(const h of f){const d=h[0];if(Math.abs(It(d))<1.5)continue;let b=0,w=0;for(const H of d)b+=H[0],w+=H[1];b/=d.length,w/=d.length;let A=p(b,w);if(!lt(b,w,d)){const H=d[0],B=d[1];A=p((H[0]+B[0])/2+.01,(H[1]+B[1])/2+.01)}e.stucco.seed=mt(String(b.toFixed(1)))%997/997;const L=Ie(mt(b.toFixed(1)+"/"+w.toFixed(1)))()<.62,I=h.map((H,B)=>{const W=H.slice(0,-1),V=It(W);return(B===0?V>0:V<0)?W:W.slice().reverse()});for(const H of I)for(let B=0;B<H.length;B++){const W=H[B],V=H[(B+1)%H.length],ee=V[0]-W[0],he=V[1]-W[1],x=Math.hypot(ee,he);if(x<.05)continue;const g=[ee/x,he/x],C=[g[1],-g[0]];e.stucco.quad([V[0],-.02,V[1]],[W[0],-.02,W[1]],[W[0],A,W[1]],[V[0],A,V[1]],0,-.02);const G=(W[0]+V[0])/2+C[0]*.5,F=(W[1]+V[1])/2+C[1]*.5;let N="back";for(const j of Ve)ht(j,G,F).d<j.front+.6&&(N="lane");G>K.x0&&G<K.x1&&F>K.z0&&F<K.z1&&(N="pool");{const j=Ye[0]-G,X=Ye[1]-F,re=Math.hypot(j,X);N==="back"&&re<30&&(j*C[0]+X*C[1])/re>.55&&x>2.5&&(N="pool")}const E=De(Te[0],G,F,.6)||De(Te[1],G,F,.8)||De(Te[3],G,F,.8);E&&(N="back");const U={p:W,d:g,n:C,len:x,H:A,kind:N};let Q=.2;{const j=(W[0]+V[0])/2,X=(W[1]+V[1])/2;for(;Q<8&&lt(j-C[0]*Q,X-C[1]*Q,d);)Q+=.2}if(N==="back"&&!E&&H===I[0]&&x>2.4){const j=(W[0]+V[0])/2+C[0]*1.6,X=(W[1]+V[1])/2+C[1]*1.6;let ce=j>_e.x0-12&&j<_e.x1+12&&X>_e.z0-12&&X<_e.z1+12&&!C0(f,j,X);for(const ge of Te)De(ge,j,X,.6)&&(ce=!1);ce&&_s(e,U,Ie(mt("b"+W[0].toFixed(2)+","+W[1].toFixed(2))))}if(N==="lane"||N==="pool"){const j=Ie(mt(W[0].toFixed(2)+","+W[1].toFixed(2)));Vs(e,U,j,r),j()<.35&&x>2&&a.push({p:W,q:V,n:C,top:Math.min(A,3.2)})}B<0||H!==I[0]||(L||N==="lane"||N==="pool"?x>.8&&Lt(e,U,Q/2-.05):x>.3&&Os(e,U))}if(L&&Math.abs(It(d))>28&&lt(b,w,d)){const H=Ie(mt("ch"+b.toFixed(1))),B=b+(H()-.5)*1.5,W=w+(H()-.5)*1.5;lt(B,W,d)&&Is(e,B,W,A-.1,1.7+H()*.5)}try{e.painted.horizontal(I[0],A,!0,void 0,I.slice(1))}catch{}}const c=ne,v=6.15,m=Xe;le(e.stucco,c,0,m,-oe-.3,-oe,0,v),le(e.stucco,c,0,m,oe,oe+.3,0,v),le(e.painted,c,0,m,-oe,oe,Ue,Ue+.25),le(e.stucco,c,0,m,-oe-.3,oe+.3,v-.2,v);for(const h of[-oe,oe-.07])le(e.painted,c,0,m,h,h+.07,Ue-.08,Ue);for(let h=1.5;h<m;h+=2.2)le(e.timberDark,c,h,h+.14,-oe,oe,Ue-.16,Ue);le(e.terra,c,1,ye.a1,-oe,.12,0,Y-.001),le(e.terra,c,1.65,ye.a1,.12,oe,0,Y-.001),le(e.terra,c,ye.a0,ye.a1,-2.3,ye.hw,0,Y-.001);const R=Y/3;for(let h=0;h<2;h++){const d=h*.5;le(e.painted,c,d,d+.5,-oe,.12,0,(h+1)*R-.03),le(e.terra,c,d+.04,d+.5,-oe,.12,(h+1)*R-.03,(h+1)*R),le(e.painted,c,d,d+.04,-oe,.12,(h+1)*R-.03,(h+1)*R+.004)}le(e.painted,c,1,1.04,-oe,.12,Y-.03,Y+.004);{const d=oe,b=se(c,0,.12),w=se(c,0,d),A=se(c,1.65,.12),L=se(c,1.65,d);e.rubber.quad([b[0],.005,b[1]],[w[0],.005,w[1]],[L[0],Y,L[1]],[A[0],Y,A[1]]),e.painted.quad([b[0],0,b[1]],[A[0],0,A[1]],[A[0],Y,A[1]],[b[0],.005,b[1]])}const T=[];T.push(gt(c,-.3,oe+.3,0,v,oe-.05,2.25,.3)),T.push(gt(c,m-.3,oe+.3,Y-.01,v,1.15,Y+1.95,.32));for(const[h,d]of[[m-.36,m-.3],[m+.02,m+.08]])for(const b of[-1,1])le(e.painted,c,h,d,b*1.15,b*oe,Y+1.88,Y+1.98);for(const h of[-1,1])le(e.painted,c,m-.36,m+.08,h*1.15-.04,h*1.15+.04,Y+1.88,Y+1.98);for(const h of[-1,1])le(e.painted,c,-.36,-.28,h*(oe-.05),h*(oe+.3),2.18,2.28);const y=ye;le(e.stucco,c,y.a0,y.a1+.3,-2.3-.3,-2.3,0,3.4),le(e.stucco,c,y.a0,y.a1+.3,y.hw,y.hw+.3,0,3.4);for(const[h,d]of[[-2.3,"36"],[y.hw,"34"]]){const b=Math.sign(h),w=(y.a0+y.a1)/2+.2;le(e.timberDark,c,w-.55,w+.55,h-b*.03,h,Y,Y+1.95);for(let L=-.5;L<=.51;L+=.1)le(e.ironB,c,w+L-.008,w+L+.008,h-b*.075,h-b*.055,Y,Y+1.95);le(e.ironB,c,w-.55,w+.55,h-b*.085,h-b*.045,Y+1.9,Y+1.96),le(e.ironB,c,w-.55,w+.55,h-b*.085,h-b*.045,Y+.95,Y+.99),le(e.painted,c,w-.72,w+.72,h-b*.12,h,Y+1.95,Y+2.1);const A=se(c,w+.75,h-b*.02);i.push({x:A[0],y:Y+1.6,z:A[1],nx:-c.cx*b,nz:-c.cz*b,text:d,w:.2})}const D=Ce,Z=Y+2.25;for(const h of[-1,1]){le(e.stucco,c,D.a0,D.a1+.3,h*D.hw,h*(D.hw+.3),0,Z),le(e.painted,c,D.a0,D.a1+.3,h*(D.hw-.04),h*(D.hw+.34),Z,Z+.07),le(e.painted,c,D.a0+.3,D.a1-.3,h*D.path,h*(D.path+.1),Y,Y+.16);const d=se(c,h>0?D.a0+.4:D.a1-.4,h*D.hw),b=se(c,h>0?D.a1-.4:D.a0+.4,h*D.hw);a.push({p:d,q:b,n:[-c.cx*h,-c.cz*h],top:Z+.05});for(let w=D.a0+.6;w<D.a1-.4;w+=.6){const[A,L]=se(c,w,h*(D.path+D.hw)/2+h*.05);s.push({x:A,z:L,nx:c.cx*h,nz:c.cz*h,width:D.hw-D.path-.12,lane:"garden",s:w})}}le(e.terra,c,D.a0,D.a1+.3,-1.7,D.hw,0,Y-.001),T.push(gt(c,D.a1+.3,D.hw+.3,0,Z+.35,.62,Y+1.75,.3)),le(e.timberDark,c,D.a1+.42,D.a1+.47,-.65,.65,Y,Y+2.4),le(e.painted,c,D.a1+.27,D.a1+.64,-1.7-.34,D.hw+.34,Z+.35,Z+.42);const te=Y+2.55,P=D.a1-1;for(let h=D.a0+.9;h<=P;h+=2.6)for(const d of[-1,1])le(e.timberDark,c,h-.06,h+.06,d*(D.hw-.12)-.06,d*(D.hw-.12)+.06,Y,te);for(const h of[-1,1])le(e.timberDark,c,D.a0+.6,P+.2,h*(D.hw-.12)-.07,h*(D.hw-.12)+.07,te,te+.16);for(let h=D.a0+.7;h<=P;h+=1)le(e.timberDark,c,h-.06,h+.06,-1.7-.15,D.hw+.15,te+.16,te+.21);a.push({p:se(c,y.a0+.2,y.hw),q:se(c,y.a1-.2,y.hw),n:[-c.cx,-c.cz],top:3.4}),a.push({p:se(c,y.a1-.2,-2.3),q:se(c,y.a0+.2,-2.3),n:[c.cx,c.cz],top:3.4});for(const h of[-1,1]){const d=h*oe,b=se(c,0,d),w=se(c,m,d),A=h>0,L=A?[c.ax,c.az]:[-c.ax,-c.az],I={p:A?b:w,d:L,n:[L[1],-L[0]]},H=ct(I),B=Y,W=Ie(h>0?11:23);(h>0?[2.4,5,7.6]:[1.8,4.6,7.2]).forEach((ee,he)=>{const x=ee;(he+(h>0?0:1))%2===0?Yt(e,(C,G,F,N,E,U,Q)=>H(C,G,F,N,E,U+B,Q+B),x,1.3,W):(Ke(e,((g,C,G,F,N,E,U)=>H(g,C,G,F,N,E,U)),x,.8,B+1,B+2.1),Re(e,H,x-.4,x-.01,B+1,B+2.1,.01),Re(e,H,x+.01,x+.4,B+1,B+2.1,.01))})}for(const h of[3,7]){const[d,b]=se(c,h,0);T0(e,d,b,c.ax,c.az,Ue-1,Ue,n),r.push({x:d,y:Ue-.74,z:b,hanging:!0})}{const h=se(c,-.3,oe+.3),d=se(c,-.3,-oe-.3),b=d[0]-h[0],w=d[1]-h[1],A=Math.hypot(b,w),L=[b/A,w/A];Lt(e,{p:h,d:L,n:[L[1],-L[0]],len:A,H:v});const I=se(c,-.32,-oe+.1);i.push({x:I[0],y:2.55,z:I[1],nx:-c.ax,nz:-c.az,text:"CALLE ELENA",w:.9})}const J=Pe,fe=6.05;le(e.stucco,J,0,Ge,-we-.3,-we,0,fe),le(e.stucco,J,0,Ge,we,we+.3,0,fe),le(e.painted,J,0,Ge,-we,we,rt,rt+.25),le(e.stucco,J,0,Ge,-we-.3,we+.3,fe-.2,fe);for(let h=1.2;h<Ge;h+=1.9)le(e.timberDark,J,h,h+.14,-we,we,rt-.16,rt);T.push(gt(J,-.3,we+.3,0,fe,we-.1,2.05,.3)),T.push(gt(J,Ge-.3,we+.3,0,fe,1.1,1.85,.3));{const[h,d]=se(J,3.4,0);T0(e,h,d,J.ax,J.az,rt-.98,rt,n),r.push({x:h,y:rt-.72,z:d,hanging:!0});const b=se(J,-.3,-we-.3),w=se(J,-.3,we+.3),A=w[0]-b[0],L=w[1]-b[1],I=Math.hypot(A,L),H=[A/I,L/I];Lt(e,{p:b,d:H,n:[H[1],-H[0]],len:I,H:fe});const B=se(J,1.6,we-.01);i.push({x:B[0],y:1.95,z:B[1],nx:-J.cx,nz:-J.cz,text:"CALLE MIGUEL",w:.8});for(const[W,V]of[[2.4,-we],[5.6,we]]){const ee=Math.sign(V),he=se(J,0,V),x=se(J,Ge,V),g=ee>0,C=g?[J.ax,J.az]:[-J.ax,-J.az],G={p:g?he:x,d:C,n:[C[1],-C[0]]};Yt(e,ct(G),g?W:Ge-W,1,Ie(Math.round(W*10)))}}{const h=Ve.find(ee=>ee.id==="miguel-inner"),d=h.pts[h.pts.length-2],b=h.pts[h.pts.length-1],w={ox:d[0],oz:d[1],ax:(b[0]-d[0])/Math.hypot(b[0]-d[0],b[1]-d[1]),az:(b[1]-d[1])/Math.hypot(b[0]-d[0],b[1]-d[1]),cx:0,cz:0};w.cx=-w.az,w.cz=w.ax;const A=Math.hypot(b[0]-d[0],b[1]-d[1]);T.push(gt(w,A-.6,2.6,0,3.6,.85,2,.35)),le(e.timberDark,w,A+.4,A+.45,-1,1,0,3),le(e.stucco,w,A-.25,A+.45,-1,-.85,0,3),le(e.stucco,w,A-.25,A+.45,.85,1,0,3);const L=se(w,A-.6,2.6),I=se(w,A-.6,-2.6),H=I[0]-L[0],B=I[1]-L[1],W=Math.hypot(H,B),V=[H/W,B/W];Lt(e,{p:L,d:V,n:[V[1],-V[0]],len:W,H:3.6})}const z=(h,d)=>C0(f,h,d),_=(h,d)=>De(Te[1],h,d,.35)||De(Te[2],h,d,.35)||De(Te[3],h,d,.35)||De(Te[0],h,d,.1);for(const h of Ve){let d=0;for(let b=0;b+1<h.pts.length;b++){const w=h.pts[b],A=h.pts[b+1],L=Math.hypot(A[0]-w[0],A[1]-w[1]),I=[(A[0]-w[0])/L,(A[1]-w[1])/L];for(const H of[-1,1]){const B=[-I[1]*H,I[0]*H],W=.3;let V=null,ee=null;const he=g=>{if(V===null)return;const C=V,G=g,F=w[0]+I[0]*((C+G)/2)+B[0]*(h.hw+.06),N=w[1]+I[1]*((C+G)/2)+B[1]*(h.hw+.06);e.painted.obox(F,N,I[0],I[1],G-C,.12,0,.2),V=null},x=g=>{if(ee===null)return;const C=ee,G=g;if(G-C>.5){const F=h.front+.13,N=w[0]+I[0]*((C+G)/2)+B[0]*F,E=w[1]+I[1]*((C+G)/2)+B[1]*F,U=1.85;e.stucco.obox(N,E,I[0],I[1],G-C,.26,-.02,U),e.painted.obox(N,E,I[0],I[1],G-C+.02,.32,U,U+.06),e.painted.obox(N,E,I[0],I[1],G-C,.2,U+.06,U+.12);const Q=[w[0]+I[0]*C+B[0]*h.front,w[1]+I[1]*C+B[1]*h.front],j=[w[0]+I[0]*G+B[0]*h.front,w[1]+I[1]*G+B[1]*h.front];a.push({p:Q,q:j,n:[-B[0],-B[1]],top:U+.1})}ee=null};for(let g=0;g<L;g+=W){const C=g+W/2,G=w[0]+I[0]*C+B[0]*(h.hw+.06),F=w[1]+I[1]*C+B[1]*(h.hw+.06);let N=!z(G,F)&&!_(G,F);for(const ce of Ve)ce!==h&&ht(ce,G,F).d<ce.hw+.1&&(N=!1);for(const ce of Te)De(ce,G,F,.05)&&(N=!1);G>K.x0&&G<K.x1&&F>K.z0&&F<K.z1&&(N=!1),N&&V===null&&(V=g),N||he(g);const E=w[0]+I[0]*C+B[0]*(h.front+.15),U=w[1]+I[1]*C+B[1]*(h.front+.15);let Q=!z(E,U)&&!_(E,U)&&!Wt(E,U,.3);for(const ce of Ve)ce!==h&&ht(ce,E,U).d<ce.front+.05&&(Q=!1);Math.hypot(E+145.08,U-52.69)<3.3&&(Q=!1),Q&&ee===null&&(ee=g),Q||x(g);const j=(h.hw+.15+h.front)/2,X=w[0]+I[0]*C+B[0]*j,re=w[1]+I[1]*C+B[1]*j;N&&!z(X,re)&&!Wt(X,re,.1)&&Math.round(C/W)%2===0&&s.push({x:X,z:re,nx:B[0],nz:B[1],width:h.front-h.hw-.2,lane:h.id,s:d+C})}he(L),x(L)}d+=L}}e.painted.obox((K.x0+K.x1)/2,K.z1+.1,1,0,K.x1-K.x0,.2,0,.5);const M=(h,d,b=!0,w="")=>{if(!h.vertexCount)return;const A=new ue(h.build(),d);A.castShadow=b,A.receiveShadow=!0,A.name=w,t.add(A)};M(e.stucco,o.stucco,!0,"stucco"),M(e.painted,o.painted,!0,"painted"),M(e.glass,o.glass,!1,"glass"),M(e.timber,o.timber,!0,"timber"),M(e.timberDark,o.timberDark,!0,"timberDark"),M(e.ironG,o.ironGreen,!0,"ironG"),M(e.ironB,o.ironBlack,!0,"ironB"),M(e.terra,o.terracotta,!0,"terra"),M(e.roof,o.roof,!0,"roof"),M(e.soffit,o.painted,!1,"soffit"),M(e.lantern,o.lanternPane,!1,"lantern"),M(e.pane,o.lanternPane,!1,"lantern-panes");{const h=new Jt(.032,12,8);for(const d of n){const b=new ue(h,o.bulb);b.position.set(d.x,d.y,d.z),b.scale.set(1,1.35,1),t.add(b)}}if(et.length){const h=new ue(At(et),o.ironBlack);h.castShadow=!0,h.receiveShadow=!0,h.name="lantern-iron",t.add(h)}M(e.ceramic,o.ceramicBlue,!1,"ceramic"),M(e.awning,o.awning,!0,"awnings"),M(e.shutterG,o.timberGreen,!0,"shutters-green"),M(e.coir,o.coir,!1,"doormats"),M(e.hose,o.hose,!0,"hose"),M(e.rubber,o.rubber,!1,"rubber");for(const h of T){const d=new ue(h,o.stucco);d.castShadow=!0,d.receiveShadow=!0,t.add(d)}return{group:t,masses:f,lanterns:r,climbers:a,beds:s,signs:i,bulbs:n}}function js(){return{stucco:g0(),stuccoWarm:g0(new $(1,.97,.92),"stuccoWarm"),painted:vs(),glass:bs(),timber:qt(new $(.3,.15,.07),"timber"),timberDark:qt(new $(.16,.085,.045),"timberDark"),timberBench:qt(new $(.11,.07,.045),"timberBench"),ironGreen:w0(new $(.035,.085,.055),"ironGreen"),ironBlack:w0(new $(.018,.018,.02),"ironBlack"),terracotta:gs(),rubber:ws(),roof:xs(),leaves:Nt("leaves",.55),bracts:Nt("bracts",.6),fronds:Nt("fronds",.5),bark:x0(),palmBark:x0(new $(.24,.19,.13),"palmbark"),pot:Ms(),ceramicBlue:jt(null,new $(.55,.62,.78),"ceramicBlue"),ceramicWhite:jt(null,new $(.8,.8,.76),"ceramicWhite"),coping:zs(),steel:ks(),water:Ps(),poolTile:As(),fenceGlass:ys(),awning:Ss(),lantern:b0(7),lanternPane:Cs(),bulb:b0(55),foliageCore:nt(new $(.045,.1,.035),"foliagecore"),lawn:nt(new $(.05,.11,.03),"lawncolour"),cushion:nt(new $(.72,.68,.6),"cushion"),lounger:nt(new $(.75,.74,.72),"loungerframe"),lifeRing:nt(new $(.75,.12,.06),"lifering"),lifeRingWhite:nt(new $(.8,.8,.78),"liferingw"),soil:nt(new $(.12,.08,.05),"soil"),timberGreen:qt(new $(.035,.11,.06),"timberGreen"),coir:Ts(),hose:nt(new $(.03,.22,.06),"hose"),soilMound:Ds()}}function Ws(o){const t=new ft;t.name="north-pool";const e=160,n=new ve,r=new ve,[a,s]=Ye,i=[];for(let M=0;M<=e;M++){const h=M/e*Math.PI*2,d=m0(h);i.push({x:Math.cos(h),z:Math.sin(h),nx:Math.cos(h),nz:Math.sin(h),r:d})}let l=0;const u=.065,f=-.04;for(let M=0;M<e;M++){const h=i[M],d=i[M+1],b=a+h.x*h.r,w=s+h.z*h.r,A=a+d.x*d.r,L=s+d.z*d.r,I=Math.hypot(A-b,L-w),H=(L-w)/I,B=-(A-b)/I,W=H*h.x+B*h.z>0?1:-1,V=H*W,ee=B*W,he=.38,x=[b+V*f,u,w+ee*f],g=[A+V*f,u,L+ee*f],C=[b+V*he,u,w+ee*he],G=[A+V*he,u,L+ee*he];n.quadUV(x,C,G,g,[l,0],[l,he],[l+I,he],[l+I,0]),n.quad([G[0],0,G[2]],[C[0],0,C[2]],[C[0],u,C[2]],[G[0],u,G[2]]);const F=[b+V*(f+.02),u-.05,w+ee*(f+.02)],N=[A+V*(f+.02),u-.05,L+ee*(f+.02)];n.quad(F,N,g,x);const E=[b,u-.06,w],U=[A,u-.06,L];n.quad(E,U,N,F),r.quadUV([b,vt-.4,w],[A,vt-.4,L],U,E,[l,vt-.4],[l+I,vt-.4],[l+I,u-.06],[l,u-.06]),l+=I}const p=new ue(n.build(),o.coping);p.receiveShadow=!0,p.castShadow=!0,t.add(p);const c=new ue(r.build(),o.poolTile);c.receiveShadow=!0,t.add(c);{const M=[a,vt,s],h=[0,0],d=[];for(let L=0;L<=e;L++){const I=i[L];M.push(a+I.x*(I.r+.01),vt,s+I.z*(I.r+.01)),h.push(I.x,I.z)}for(let L=1;L<=e;L++)d.push(0,L+1,L);const b=new Be;b.setAttribute("position",new Se(M,3)),b.setAttribute("uv",new Se(h,2)),b.setIndex(d),b.computeVertexNormals();const w=b.getAttribute("normal");for(let L=0;L<w.count;L++)w.setXYZ(L,0,1,0);const A=new ue(b,o.water);A.receiveShadow=!0,A.name="water",t.add(A)}const v=[];for(const[M,h]of[[-177.88,22.53],[-172.62,16.88]]){const d=Math.atan2(h-s,M-a),b=m0(d),w=Math.cos(d),A=Math.sin(d),L=a+w*b,I=s+A*b,H=-A,B=w;for(const W of[-.25,.25]){const V=L+H*W,ee=I+B*W,he=new mo([new me(V+w*.42,.06,ee+A*.42),new me(V+w*.4,.75,ee+A*.4),new me(V+w*.18,.95,ee+A*.18),new me(V-w*.08,.7,ee-A*.08),new me(V-w*.14,-.1,ee-A*.14),new me(V-w*.14,-1,ee-A*.14)]);v.push(new go(he,40,.021,8,!1))}for(const W of[-.45,-.75]){const V=new xt(.5,.025,.08);V.rotateY(-Math.atan2(B,H)),V.translate(L-w*.16,W,I-A*.16),v.push(V)}}const m=[],R=new ve,T=[],y=tt,D=[[y.x0,y.z0,y.x1,y.z0],[y.x1,y.z0,y.x1,y.gate[0]],[y.x1,y.gate[1],y.x1,y.z1],[y.x1,y.z1,y.x0,y.z1],[y.x0,y.z1,y.x0,y.z0]];for(const[M,h,d,b]of D){m.push([M,h,d,b]);const w=Math.hypot(d-M,b-h),A=Math.max(1,Math.round(w/1.2));for(let L=0;L<A;L++){const I=L/A+.006,H=(L+1)/A-.006,B=M+(d-M)*I,W=h+(b-h)*I,V=M+(d-M)*H,ee=h+(b-h)*H;R.quadUV([B,.06,W],[V,.06,ee],[V,1.08,ee],[B,1.08,W],[0,0],[1,0],[1,1],[0,1]);const he=(V-B)/Math.hypot(V-B,ee-W),x=(ee-W)/Math.hypot(V-B,ee-W);for(const[g,C,G]of[[B,W,-1],[V,ee,1]]){const F=new He(.022,.026,1.12,10);F.translate(g+he*G*.012,.56,C+x*G*.012),T.push(F);const N=new He(.045,.05,.03,12);N.translate(g+he*G*.012,.015,C+x*G*.012),T.push(N);for(const E of[.25,.85]){const U=new xt(.06,.07,.035);U.rotateY(-Math.atan2(x,he)),U.translate(g-he*G*.01,E,C-x*G*.01),T.push(U)}}}}const Z=new ue(R.build(),o.fenceGlass);Z.renderOrder=10,t.add(Z);const te=new ue(At([...v,...T]),o.steel);te.castShadow=!0,te.receiveShadow=!0,t.add(te);const P=[],J=new ve,fe=new ve;for(const M of[-183,-180.6,-178.2,-175.8]){for(const[A,L]of[[-.3,-.9],[.3,-.9],[-.3,.9],[.3,.9]])J.box(M+A-.02,0,27.35+L-.02,M+A+.02,.3,27.35+L+.02);J.box(M-.34,.3,27.35-.95,M+.34,.34,27.35+.95),fe.box(M-.31,.34,27.35-.35,M+.31,.4,27.35+.92);const d=new ve;d.box(-.31,0,-.03,.31,.62,.03);const b=d.build();b.rotateX(-.75),b.translate(M,.36,27.35-.4);const w=new ue(b,o.cushion);w.castShadow=!0,w.receiveShadow=!0,t.add(w),P.push({x:M,z:27.35-.5,r:.45},{x:M,z:27.35+.5,r:.45})}const z=new ue(J.build(),o.lounger);z.castShadow=!0,z.receiveShadow=!0,t.add(z);const _=new ue(fe.build(),o.cushion);_.castShadow=!0,_.receiveShadow=!0,t.add(_);for(const[M,h,d]of[[-181.36,y.z0-.04,0],[y.x1+.04,16.4,Math.PI/2],[-178.35,y.z1+.04,0]])for(let b=0;b<8;b++){const w=new Et(.28,.055,8,8,Math.PI/4);w.rotateZ(b*Math.PI/4),w.rotateY(d),w.translate(M,.78,h);const A=new ue(w,b%2?o.lifeRing:o.lifeRingWhite);A.castShadow=!0,t.add(A)}{const M=[],h=[];for(const[w,A,L]of[[-169.4,14.2,1.25],[-169.2,24.6,1.35]]){const I=new wo(L,.42,8,1,!0);I.translate(w,2.38,A),M.push(I);const H=new He(L*.98,L,.12,8,1,!0);H.translate(w,2.12,A),M.push(H);const B=new He(.025,.025,2.6,8);B.translate(w,1.3,A),h.push(B);const W=new He(.42,.42,.04,20);W.translate(w,.72,A),h.push(W);const V=new He(.035,.05,.7,8);V.translate(w,.35,A),h.push(V),P.push({x:w,z:A,r:.5})}const d=new ue(At(M),o.cushion);d.material.side=bt,d.castShadow=!0,d.receiveShadow=!0,t.add(d);const b=new ue(At(h),o.lounger);b.castShadow=!0,b.receiveShadow=!0,t.add(b)}{const M=new ve;M.box(-184.55,0,27.2,-184.05,.55,27.9);const h=new ue(M.build(),o.painted);h.castShadow=!0,h.receiveShadow=!0,t.add(h),P.push({x:-184.3,z:27.55,r:.45})}return{group:t,fence:m,obstacles:P}}function Hs(o,t){const n=Math.max(96,Math.round(512/t*.22)),r=document.createElement("canvas");r.width=512,r.height=n;const a=r.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,n);const s=Math.max(1,Math.round(t/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let l=1;l<s;l++)a.beginPath(),a.moveTo(l/s*512,0),a.lineTo(l/s*512,n),a.stroke();a.strokeStyle="#1d3f8f",a.lineWidth=n*.06,a.strokeRect(n*.07,n*.07,512-n*.14,n-n*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(n*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(o,512/2,n*.54,512*.86);const i=new xo(r);return i.colorSpace=bo,i.anisotropy=4,i}function zt(o,t=18){return new U0(o.map(([e,n])=>new Oe(e,n)),t)}function Ys(o,t){const e=new ft;e.name="props";const n=[],r=[];for(const f of t.signs){const p=f.text.length<=3?.18:.22,c=new V0(f.w,p),v=jt(Hs(f.text,f.w),new $(.8,.8,.76),"sign-"+f.text.replace(/\s/g,"")),m=new ue(c,v);m.position.set(f.x+f.nx*.012,f.y,f.z+f.nz*.012),m.lookAt(f.x+f.nx,f.y,f.z+f.nz),e.add(m)}const a=zt([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),s=zt([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),i=zt([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),l=zt([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),u=(f,p,c,v,m="none",R=!1)=>{const T=new ue(R?i:v?a:s,R?o.ceramicBlue:o.pot);T.position.set(f,p+.03,c);const y=new ue(l,o.pot);y.position.set(f,p,c),y.scale.setScalar(v?1:.7),y.receiveShadow=!0,e.add(y),T.rotation.y=f*3.1,T.castShadow=!0,T.receiveShadow=!0,e.add(T);const D=v?.5:R?.55:.31;n.push({x:f,y:p+D+(v?.45:.26),z:c,r:v?.48:.28,n:v?520:180,flower:m}),r.push({x:f,z:c,r:v?.38:.25})};for(const f of[-1,1]){const[p,c]=se(ne,8.25,f);u(p,Y,c,!0)}{const[f,p]=se(ne,4.6,-oe+.3);u(f,Y,p,!1,"red")}for(const[f,p,c]of[[1,-we+.35,!0],[6.4,we-.35,!0],[5.6,-we+.3,!1]]){const[v,m]=se(Pe,f,p);u(v,0,m,c,"none",!c)}for(const[f,p]of[[-153.15,60.55],[-151.45,59.49],[-150.6,46.7],[-158.6,26.6],[-146,47.6]])u(f,0,p,!1,"red");{const f=new ve,[p,c]=se(Pe,3.9,we-.28),v=Pe.ax,m=Pe.az;f.obox(p,c,v,m,1.5,.42,.42,.46),f.obox(p-Pe.cx*0,c,v,m,1.5,.05,.75,.88);for(const T of[-.65,.65])f.obox(p+v*T,c+m*T,v,m,.06,.4,0,.42),f.obox(p+v*T+Pe.cx*.17,c+m*T+Pe.cz*.17,v,m,.05,.05,.42,.9);const R=new ue(f.build(),o.timberBench);R.castShadow=!0,R.receiveShadow=!0,e.add(R),r.push({x:p+v*.5,z:c+m*.5,r:.35},{x:p-v*.5,z:c-m*.5,r:.35})}{const f=new ve;f.obox(-149.6,54.9,.859,-.512,1,.14,-.01,.006),f.obox(-143.4,51.7,.859,-.512,.7,.12,-.01,.006);const p=new ue(f.build(),o.rubber);p.receiveShadow=!0,e.add(p);const c=new ve,[v,m]=se(ne,-.33,oe-.45);c.obox(v,m,ne.cx,ne.cz,.4,.04,.5,.95);const R=new ue(c.build(),o.painted);R.castShadow=!0,e.add(R)}{const f=new ve,p=new ve,c=-153.67,v=57.81,m=.526,R=.85;for(let D=0;D<4;D++){const Z=2.4+D*.36,te=D===3?7.5:Z+.36,P=(D+1)*.15,J=c+m*((Z+te)/2),fe=v+R*((Z+te)/2);f.obox(J,fe,m,R,te-Z,1.5,0,P-.02),p.obox(J+m*.02,fe+R*.02,m,R,te-Z-.04,1.5,P-.02,P),f.obox(c+m*(Z+.02),v+R*(Z+.02),m,R,.04,1.5,P-.03,P+.003)}const T=new ue(f.build(),o.painted);T.castShadow=!0,T.receiveShadow=!0,e.add(T);const y=new ue(p.build(),o.terracotta);y.castShadow=!0,y.receiveShadow=!0,e.add(y)}{const f=(p,c,v,m,R,T)=>{const y=new ft,D=new ue(new He(.012,.012,1.3,8),o.timber);D.position.y=.75;const Z=new ue(new xt(.32,.05,.05),o.timberDark);Z.position.y=.12;const te=new ue(new xt(.3,.1,.045),o.coir);te.position.y=.05,y.add(D,Z,te),y.position.set(p-m*.18,v,c-R*.18),y.rotation.set(0,T,0,"YXZ"),y.rotateX(-.2),y.traverse(P=>{P.castShadow=!0,P.receiveShadow=!0}),e.add(y)};{const[p,c]=se(ne,5.75,-oe+.32);for(let P=0;P<5;P++){const J=new Et(.2-P*.012,.012,6,36);J.rotateX(Math.PI/2),J.translate(.01*P,.012+P*.016,-.008*P);const fe=new ue(J,o.hose);fe.position.set(p,Y,c),fe.castShadow=!0,e.add(fe)}const[v,m]=se(ne,5.75,-oe+.02),R=new ve;R.obox(v,m,ne.ax,ne.az,.05,.08,Y+.55,Y+.6),R.obox(v+ne.cx*.04,m+ne.cz*.04,ne.ax,ne.az,.03,.03,Y+.48,Y+.58);const T=new ue(R.build(),o.steel);T.castShadow=!0,e.add(T);const y=new He(.012,.012,.5,6),D=new ue(y,o.hose);D.position.set(v+ne.cx*.06,Y+.25,m+ne.cz*.06),e.add(D);const[Z,te]=se(ne,8.75,oe-.02);f(Z,te,Y,-ne.cx,-ne.cz,Math.atan2(ne.ax,ne.az))}{const[p,c]=se(Pe,6.95,-we+.02);f(p,c,0,Pe.cx,Pe.cz,Math.atan2(Pe.ax,Pe.az));const v=zt([[0,0],[.16,0],[.2,.03],[.19,.035],[.15,.01],[0,.01]],20),[m,R]=se(Pe,2.9,we-.25);for(let T=0;T<4;T++){const y=new ue(v,o.pot);y.position.set(m,T*.022,R),y.castShadow=!0,e.add(y)}}}return{group:e,balls:n,obstacles:r}}const Xs=`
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
}`,Ks=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function Zs(o){const t=new ft;t.name="motes";const e=[];for(const r of o){const a=new Float32Array(r.n*3),s=new Float32Array(r.n*4);for(let m=0;m<r.n;m++)s[m*4]=Math.random(),s[m*4+1]=Math.random(),s[m*4+2]=Math.random(),s[m*4+3]=Math.random();const i=new Be;i.setAttribute("position",new c0(a,3)),i.setAttribute("aSeed",new c0(s,4));const l=r.a1-r.a0,u=r.c1-r.c0,f=new $t({vertexShader:Xs,fragmentShader:Ks,uniforms:{uTime:ae.uTime,uSunColor:ae.uSunColor,tShadow:{value:null},uShadowMat:{value:new Ze},uBoxMin:{value:new me(0,r.y0,0)},uBoxSize:{value:new me(l,r.y1-r.y0,u)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:yo,depthWrite:!1,transparent:!0}),p=new So(i,f);p.frustumCulled=!1;const[c,v]=se(r.f,r.a0,r.c0);p.matrixAutoUpdate=!1,p.matrix.makeBasis(new me(r.f.ax,0,r.f.az),new me(0,1,0),new me(r.f.cx,0,r.f.cz)),p.matrix.setPosition(c,0,v),p.renderOrder=20,t.add(p),e.push(f)}return{group:t,bind:(r,a)=>{const s=r.shadow.map;for(const i of e)i.uniforms.tShadow.value=s?s.texture:null,i.uniforms.uShadowMat.value.copy(r.shadow.matrix),i.uniforms.uPx.value=a,i.uniforms.uBias.value=Math.abs(r.shadow.bias)*1.5+3e-4,i.visible=!!s}}}const kt=[];async function Qs(o,t,e){const n=new ft;n.name="world";const r=js(),a=()=>new Promise(z=>setTimeout(z,0));t(.05,"Laying the terracotta");const s=()=>new ot,i={uLaneA:{value:Array.from({length:8},s)},uLaneB:{value:Array.from({length:8},s)},uRectA:{value:Array.from({length:8},s)},uRectB:{value:Array.from({length:8},s)},uRectC:{value:Array.from({length:8},s)},uMatA:{value:Array.from({length:4},s)},uPool:{value:Array.from({length:5},s)},uDeck:{value:new ot(K.x0,K.x1,K.z0,K.z1)},uFence:{value:new ot(tt.x0,tt.x1,tt.z0,tt.z1)}};let l=0;for(const z of Ve){let _=0;for(let M=0;M+1<z.pts.length&&l<8;M++){const h=z.pts[M],d=z.pts[M+1];i.uLaneA.value[l].set(h[0],h[1],d[0],d[1]),i.uLaneB.value[l].set(z.hw,z.front,_,z.kind),_+=Math.hypot(d[0]-h[0],d[1]-h[1]),l++}}Te.forEach((z,_)=>{i.uRectA.value[_].set(z.f.ox,z.f.oz,z.f.ax,z.f.az),i.uRectB.value[_].set(z.a0,z.a1,z.c0,z.c1),i.uRectC.value[_].set(z.kind,z.y,0,0)}),kt.length=0;{const[z,_]=se(ne,6.1,0);kt.push([z,_,.95,Math.atan2(ne.az,ne.ax)]);const[M,h]=se(Pe,4.9,0);kt.push([M,h,.8,Math.atan2(Pe.az,Pe.ax)])}kt.forEach((z,_)=>i.uMatA.value[_].set(z[0],z[1],z[2],z[3])),a0.forEach(([z,_,M],h)=>i.uPool.value[h].set(Ye[0]+z,Ye[1]+_,M,0));const u=ms(i),f=new ue(new V0(170,170).rotateX(-Math.PI/2),u);f.position.set(-160,0,50),f.receiveShadow=!0,f.name="ground",n.add(f);{const z=new Be,_=[[1,ye.a1,-oe,.12],[1.65,ye.a1,.12,oe],[ye.a0,ye.a1,-2.3,-oe],[ye.a0,ye.a1,oe,ye.hw],[Ce.a0,Ce.a1+.3,-1.7,Ce.hw]],M=[],h=[];for(const[w,A,L,I]of _){const H=M.length/3;for(const[B,W]of[[w,L],[A,L],[A,I],[w,I]]){const[V,ee]=se(ne,B,W);M.push(V,.4,ee)}h.push(H,H+2,H+1,H,H+3,H+2)}if(z.setAttribute("position",new Se(M,3)),z.setAttribute("normal",new Se(M.map((w,A)=>A%3===1?1:0),3)),z.setAttribute("uv",new Se(new Array(M.length/3*2).fill(0),2)),z.setIndex(h),z.computeVertexNormals(),z.getAttribute("normal").getY(0)<0){for(let w=0;w<h.length;w+=3)[h[w+1],h[w+2]]=[h[w+2],h[w+1]];z.setIndex(h),z.computeVertexNormals()}const b=new ue(z,u);b.receiveShadow=!0,n.add(b)}await a(),t(.2,"Raising the walls");const p=Bs(r);n.add(p.group),await a(),t(.45,"Filling the north pool");const c=Ws(r);n.add(c.group);const v=Ys(r,p);n.add(v.group),await a();const m=[...c.obstacles,...v.obstacles],R=(z,_)=>{let M=!1;for(const h of Ve){const d=ht(h,z,_);d.d<=h.hw-.05&&d.s>=h.walk[0]&&d.s<=h.walk[1]&&(M=!0)}if(!M)for(const h of Te)De(h,z,_,-.22)&&(M=!0);if(!M&&z>K.x0+.25&&z<K.x1&&_>K.z0+.25&&_<K.z1-.25&&(M=!0),!M||us(z,_,.45))return!1;for(const h of m)if(Math.hypot(z-h.x,_-h.z)<h.r+.2)return!1;for(const[h,d,b,w]of c.fence){const A=b-h,L=w-d,I=A*A+L*L,H=Math.max(0,Math.min(1,((z-h)*A+(_-d)*L)/I));if(Math.hypot(z-(h+A*H),_-(d+L*H))<.28)return!1}return!0};t(.6,"Training the bougainvillea");const T=Gs(r,p,e.foliageDensity,(z,_,M)=>Wt(z,_,M),v.balls);n.add(T.group);for(const z of T.obstacles)m.push(z);await a();const y=[];for(const z of p.lanterns.filter(_=>_.hanging)){const _=new Mo(16761993,1.3,6.5,2);_.position.set(z.x,z.y-.05,z.z),_.castShadow=!1,n.add(_),y.push(_)}const D=[];{const[z,_]=se(ne,Xe/2,0);D.push([z,_,ne.ax,ne.az,Xe/2,oe,Ue,2.4]);const[M,h]=se(Pe,Ge/2,0);D.push([M,h,Pe.ax,Pe.az,Ge/2,we,rt,2.2])}D.forEach((z,_)=>{ae.uCoverA.value[_].set(z[0],z[1],z[2],z[3]),ae.uCoverB.value[_].set(z[4],z[5],z[6],z[7])});const Z=D.map(z=>({cx:z[0],cz:z[1],ax:z[2],az:z[3],halfLen:z[4]+1.2,halfWidth:z[5]+.2,height:z[6]+.2,density:.34}));{const z=ye.a0,_=Ce.a0+12,[M,h]=se(ne,(z+_)/2,0);Z.push({cx:M,cz:h,ax:ne.ax,az:ne.az,halfLen:(_-z)/2,halfWidth:ye.hw+.2,height:3.6,density:.18})}const te=(z,_)=>{for(const M of D){const h=z-M[0],d=_-M[1],b=h*M[2]+d*M[3],w=-h*M[3]+d*M[2];if(Math.abs(b)<M[4]&&Math.abs(w)<M[5]+.1)return Math.min(1,(M[4]-Math.abs(b))/2)}return 0},P=(z,_)=>{for(const d of kt){const b=z-d[0],w=_-d[1],A=Math.cos(d[3]),L=Math.sin(d[3]);if(Math.abs(A*b+L*w)<d[2]&&Math.abs(-L*b+A*w)<d[2]*.68)return"pebble"}const[M,h]=n0(ne,z,_);if(M>0&&M<1.65&&h>.12&&h<oe)return"rubber";for(const d of Te)if(De(d,z,_)&&d.kind===2)return"glaze";if(z>K.x0&&z<K.x1&&_>K.z0&&_<K.z1)return"deck";for(const d of Ve)if(ht(d,z,_).d<d.hw&&d.kind===2)return"glaze";return"tile"},J=Zs([{f:ne,a0:.2,a1:Xe,c0:-oe+.05,c1:oe-.05,y0:Y+.1,y1:Ue-.1,n:1400},{f:ne,a0:Xe,a1:Ce.a0+10,c0:-1.7,c1:Ce.hw,y0:Y+.1,y1:3.3,n:1600}]);n.add(J.group),o.add(n),t(1,"Ready");const fe=[...T.emitters,{x:Ye[0],z:Ye[1],kind:"pool"}];return{group:n,mats:r,arch:p,walkable:R,groundY:fs,surfaceAt:P,coverAt:te,airs:Z,lights:y,emitters:fe,poolCentre:Ye,motes:J}}class $s{constructor(t){q(this,"x",0);q(this,"z",0);q(this,"yaw",0);q(this,"pitch",0);q(this,"eye",1.62);q(this,"y",0);q(this,"vx",0);q(this,"vz",0);q(this,"phase",0);q(this,"crouchT",0);q(this,"yawVel",0);q(this,"dip",0);q(this,"lastGround",0);q(this,"onStep",null);q(this,"speed",0);this.env=t}teleport(t,e,n,r,a){this.x=t,this.z=e,this.yaw=n*Math.PI/180,this.pitch=r*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(t,e),this.y=a!==void 0?a-this.eye:this.lastGround}update(t,e,n){var Z;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(t,.001)*.15;const r=e.crouch?1:0;this.crouchT+=(r-this.crouchT)*Math.min(1,t*8);const a=e.crouch?.75:e.run?2.7:1.4,s=Math.sin(this.yaw),i=-Math.cos(this.yaw),l=Math.cos(this.yaw),u=Math.sin(this.yaw);let f=s*e.move.y+l*e.move.x,p=i*e.move.y+u*e.move.x;const c=Math.hypot(f,p);c>1&&(f/=c,p/=c);const v=f*a,m=p*a,R=c>.01?7:9;this.vx+=(v-this.vx)*Math.min(1,t*R),this.vz+=(m-this.vz)*Math.min(1,t*R);const T=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*t/.08));for(let te=0;te<T;te++){const P=this.vx*t/T,J=this.vz*t/T,fe=this.x+P,z=this.z+J;this.env.walkable(fe,z)?(this.x=fe,this.z=z):this.env.walkable(fe,this.z)?(this.x=fe,this.vz*=.5):this.env.walkable(this.x,z)?(this.z=z,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}this.speed=Math.hypot(this.vx,this.vz);const y=this.env.groundY(this.x,this.z);Math.abs(y-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=y,this.y+=(y-this.y)*Math.min(1,t*10),this.dip*=Math.exp(-t*7);const D=this.phase;this.phase+=this.speed*t*(e.run?2.15:2.6),Math.floor(D/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((Z=this.onStep)==null||Z.call(this,this.speed))}apply(t,e,n){const r=this.eye-(this.eye-1.05)*this.crouchT,a=e,s=Math.min(1,this.speed/2.7),i=Math.abs(Math.sin(this.phase))*(.022+.03*s)*a*Math.min(1,this.speed/.6),l=Math.sin(this.phase)*.012*a*Math.min(1,this.speed/.6),u=Math.sin(n*1.6)*.004*a,f=Math.cos(this.yaw),p=Math.sin(this.yaw);t.position.set(this.x+f*l,this.y+r+i+u-this.dip*a,this.z+p*l),t.rotation.order="YXZ";const c=zo.clamp(-this.yawVel*.012,-.05,.05)*a+Math.sin(this.phase*.5)*.004*a*s;t.rotation.set(this.pitch+Math.sin(n*.9)*.002*a,-this.yaw,c)}}function q0(o,t,e=!1){const n=Math.floor(o.sampleRate*t),r=o.createBuffer(2,n,o.sampleRate);for(let a=0;a<2;a++){const s=r.getChannelData(a);let i=0,l=0,u=0;for(let f=0;f<n;f++){const p=Math.random()*2-1;e?(i=.99765*i+p*.099,l=.963*l+p*.2965,u=.57*u+p*1.0526,s[f]=(i+l+u+p*.1848)*.18):s[f]=p}}return r}function G0(o,t,e){const n=Math.floor(o.sampleRate*t),r=o.createBuffer(2,n,o.sampleRate);for(let a=0;a<2;a++){const s=r.getChannelData(a);for(let i=0;i<n;i++){const l=i/o.sampleRate;s[i]=(Math.random()*2-1)*Math.pow(1-l/t,3)*.5}for(const i of e){const l=Math.floor((i+a*.0031)*o.sampleRate);l<n&&(s[l]+=.6*(1-i/t))}}return r}class Js{constructor(t,e){q(this,"ctx",null);q(this,"master");q(this,"dry");q(this,"wetIn");q(this,"wetOut");q(this,"passageSend");q(this,"courtSend");q(this,"noise");q(this,"pink");q(this,"cicadas",[]);q(this,"poolGain");q(this,"poolPanner");q(this,"nextSwift",0);q(this,"enabled",!0);this.emitters=t,this.pool=e}start(){if(this.ctx){this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e,this.noise=q0(e,3),this.pink=q0(e,6,!0);const n=e.createBiquadFilter();n.type="highpass",n.frequency.value=36;const r=e.createDynamicsCompressor();r.threshold.value=-18,r.ratio.value=3,this.master=e.createGain(),this.master.gain.value=this.enabled?.9:0,this.master.connect(n).connect(r).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const a=e.createConvolver();a.buffer=G0(e,.75,[.009,.018,.027,.041,.055]);const s=e.createConvolver();s.buffer=G0(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(a).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(s).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(t){this.enabled=t,this.ctx&&this.master.gain.setTargetAtTime(t?.9:0,this.ctx.currentTime,.1)}loop(t,e=1){const n=this.ctx.createBufferSource();return n.buffer=t,n.loop=!0,n.playbackRate.value=e,n.loopStart=Math.random()*.5,n.start(0,Math.random()*t.duration),n}panner(t,e,n,r=3,a=1.2){const s=this.ctx.createPanner();return s.panningModel="HRTF",s.distanceModel="inverse",s.refDistance=r,s.rolloffFactor=a,s.positionX.value=t,s.positionY.value=e,s.positionZ.value=n,s}beds(){const t=this.ctx;{const r=this.loop(this.pink,1),a=t.createBiquadFilter();a.type="bandpass",a.frequency.value=1400,a.Q.value=.4;const s=t.createGain();s.gain.value=.05;const i=t.createOscillator();i.frequency.value=.07;const l=t.createGain();l.gain.value=.035,i.connect(l).connect(s.gain),i.start(),r.connect(a).connect(s).connect(this.dry)}{const r=this.loop(this.pink,.6),a=t.createBiquadFilter();a.type="lowpass",a.frequency.value=420;const s=t.createGain();s.gain.value=.05;const i=t.createOscillator();i.frequency.value=.11;const l=t.createGain();l.gain.value=.03,i.connect(l).connect(s.gain),i.start();const u=this.panner(-150,0,260,60,.3);r.connect(a).connect(s).connect(u).connect(this.dry)}const e=this.emitters.filter(r=>r.kind==="cicada"),n=[];for(const r of e)n.every(a=>Math.hypot(a.x-r.x,a.z-r.z)>12)&&n.push(r);for(const r of n.slice(0,7)){const a=this.loop(this.noise,1),s=t.createBiquadFilter();s.type="bandpass",s.frequency.value=4200+Math.random()*2500,s.Q.value=6;const i=t.createGain();i.gain.value=0;const l=t.createOscillator();l.type="square",l.frequency.value=55+Math.random()*60;const u=t.createGain();u.gain.value=.5,l.connect(u).connect(i.gain),l.start();const f=t.createGain();f.gain.value=0;const p=this.panner(r.x,3.5,r.z,2.5,1.4);a.connect(s).connect(i).connect(f).connect(p),p.connect(this.dry),p.connect(this.wetIn),this.cicadas.push({g:f,p,x:r.x,z:r.z})}{const r=this.loop(this.noise,.5),a=t.createBiquadFilter();a.type="bandpass",a.frequency.value=600,a.Q.value=3,this.poolGain=t.createGain(),this.poolGain.gain.value=0;const s=t.createOscillator();s.frequency.value=.6;const i=t.createGain();i.gain.value=300,s.connect(i).connect(a.frequency),s.start(),this.poolPanner=this.panner(this.pool[0],0,this.pool[1],3,1.5),r.connect(a).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.nextSwift=t.currentTime+3}swifts(t,e){const n=this.ctx,r=3+Math.floor(Math.random()*5),a=n.currentTime,s=Math.random()*Math.PI*2;for(let i=0;i<r;i++){const l=1.2+Math.random()*1.2,u=a+Math.random()*1.2,f=this.panner(t+Math.cos(s)*30,14+Math.random()*6,e+Math.sin(s)*30,6,1);f.positionX.linearRampToValueAtTime(t-Math.cos(s)*30,u+l),f.positionZ.linearRampToValueAtTime(e-Math.sin(s)*30,u+l);for(let p=0;p<6;p++){const c=u+p*(l/6)+Math.random()*.05,v=n.createOscillator(),m=3600+Math.random()*2400;v.frequency.setValueAtTime(m,c),v.frequency.exponentialRampToValueAtTime(m*1.35,c+.07);const R=n.createOscillator();R.frequency.value=70+Math.random()*40;const T=n.createGain();T.gain.value=600,R.connect(T).connect(v.frequency);const y=n.createGain();y.gain.setValueAtTime(0,c),y.gain.linearRampToValueAtTime(.03,c+.01),y.gain.exponentialRampToValueAtTime(5e-4,c+.09),v.connect(y).connect(f),v.start(c),R.start(c),v.stop(c+.1),R.stop(c+.1)}f.connect(this.dry),f.connect(this.wetIn)}}step(t,e,n){if(!this.ctx||!this.enabled)return;const r=this.ctx,a=r.currentTime,s=r.createBufferSource();s.buffer=this.noise;const i=r.createBiquadFilter(),l=r.createBiquadFilter(),u=r.createGain(),f=(n?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);let p=.06;switch(t){case"glaze":i.type="bandpass",i.frequency.value=3200,i.Q.value=1.5,p=.09;break;case"pebble":i.type="bandpass",i.frequency.value=2200,i.Q.value=.6,p=.12;break;case"rubber":i.type="lowpass",i.frequency.value=320,i.Q.value=.7,p=.08;break;case"deck":i.type="bandpass",i.frequency.value=1500,i.Q.value=1,p=.05;break;default:i.type="bandpass",i.frequency.value=2400,i.Q.value=1.1,p=.06}if(l.type="peaking",l.frequency.value=350,l.gain.value=8,u.gain.setValueAtTime(0,a),u.gain.linearRampToValueAtTime(.32*f,a+.004),u.gain.exponentialRampToValueAtTime(.001,a+p),s.playbackRate.value=.94+Math.random()*.12,s.connect(i).connect(l).connect(u),u.connect(this.dry),u.connect(this.wetIn),s.start(a,Math.random()*2,p+.02),t==="pebble")for(let c=1;c<3;c++){const v=r.createBufferSource();v.buffer=this.noise;const m=r.createGain();m.gain.setValueAtTime(0,a+c*.025),m.gain.linearRampToValueAtTime(.12*f,a+c*.025+.003),m.gain.exponentialRampToValueAtTime(.001,a+c*.025+.04),v.connect(i),v.connect(m).connect(this.dry),v.start(a+c*.025,Math.random()*2,.05)}}update(t,e,n,r,a,s){if(!this.ctx)return;const i=this.ctx,l=i.listener,u=i.currentTime;l.positionX&&(l.positionX.setTargetAtTime(t,u,.05),l.positionY.setTargetAtTime(e,u,.05),l.positionZ.setTargetAtTime(n,u,.05),l.forwardX.setTargetAtTime(Math.sin(r),u,.05),l.forwardY.value=0,l.forwardZ.setTargetAtTime(-Math.cos(r),u,.05),l.upX.value=0,l.upY.value=1,l.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*a,u,.3),this.courtSend.gain.setTargetAtTime(.25*(1-a),u,.3),this.cicadas.forEach((p,c)=>{const v=Math.max(0,Math.sin(s*(.09+c*.013)+c*2.1));p.g.gain.setTargetAtTime(.05*v*v*(1-.6*a),u,.5)});const f=Math.hypot(t-this.pool[0],n-this.pool[1]);this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-f/14),u,.4),u>this.nextSwift&&(a<.5&&this.swifts(t,n),this.nextSwift=u+10+Math.random()*20)}}ns();const de=o=>document.getElementById(o);function Pt(o,t){de("loader-bar").style.width=Math.round(o*100)+"%",de("loader-text").textContent=t}function Kt(o){const t=de("fatal");t.hidden=!1,t.innerHTML="<div><h2>The pilot cannot start</h2><p>"+o+"</p></div>",de("loader").hidden=!0}const en=()=>new Promise(o=>requestAnimationFrame(()=>o())),L0=e0[0];function tn(o,t){if(De(Te[1],o,t)||De(Te[2],o,t))return"Calle Elena · covered walkway";if(De(Te[3],o,t))return"Calle Miguel · covered passage";if(o>K.x0&&o<K.x1&&t>K.z0&&t<K.z1)return"North pool";let e="",n=9;for(const r of Ve){const a=ht(r,o,t).d;a<n&&(n=a,e=r.name)}return e}async function on(){const o=Ro();{const k=new URLSearchParams(location.search);k.get("el")&&(wt.el=Number(k.get("el"))),k.get("az")&&(wt.az=Number(k.get("az")))}St&&document.body.classList.add("touch"),o.hud||document.body.classList.add("nohud");const t=de("view"),e=new v0(o.time?{time:o.time}:{});o.quality?e.value.quality=o.quality:St&&!localStorage.getItem("villacana-pilot-settings-v2")&&(e.value.quality=v0.defaultQuality(!0)),(o.cam||!o.hud)&&(e.value.flashlight=!1);let n;try{n=new Zo(t,()=>e.value)}catch(k){Kt("WebGL 2 is required. "+k.message);return}if(!n.caps.webgl2||!n.caps.halfFloat){Kt("This browser lacks WebGL 2 with half-float render targets.");return}n.debug=o.debug;const r=n.renderer,a=new Qt,s=new ko(62,16/9,.05,400);a.add(s),Pt(.05,"Lighting the sky");const i=new ss(r);a.add(i.dome);const l=new Po(16777215,1);l.castShadow=!0,a.add(l,l.target),n.sun=l;const u=new Ao(16773596,0,22,.42,.55,1.6);u.position.set(.12,-.18,0),u.target.position.set(0,-.3,-4),s.add(u,u.target);let f=h0(e.value.time);const p=()=>{f=h0(e.value.time),l.color.copy(f.colour),l.intensity=ae.uSunIntensity.value,n.sunColor.copy(f.colour).multiplyScalar(ae.uSunIntensity.value/7),n.shaftGain=e.value.time==="golden"?2.6:1,n.flare=e.value.time==="midday"?.5:1,as(l,f.dir,ut[e.value.quality].shadowSize),r.shadowMap.needsUpdate=!0,i.refreshEnvironment(a);const k=Math.max(.1,Math.sin(f.sun.elevation*Math.PI/180)),O=ae.uSunIntensity.value*Math.pow(k,.6)*.42;ae.uGroundBounce.value.setRGB(f.colour.r*.4*O,f.colour.g*.26*O,f.colour.b*.17*O)},c=ut[e.value.quality];n.setQuality(c);const v=()=>Math.min(window.devicePixelRatio||1,2),m=()=>o.w&&o.h?[o.w,o.h]:[window.innerWidth,window.innerHeight],R=()=>{const[k,O]=m();n.fit(k,O,o.w?1:v()),s.aspect=k/O,s.fov=k<O?78:62,s.updateProjectionMatrix()};R(),p(),Pt(.15,"Building Calle Elena"),await en();const T=await Qs(a,(k,O)=>Pt(.15+.7*k,O),c);n.setAirBoxes(T.airs),r.shadowMap.needsUpdate=!0;const y=new $s({walkable:T.walkable,groundY:T.groundY}),D=new Js(T.emitters,T.poolCentre),Z=Do(o.cam),te=(k,O=!0)=>{y.teleport(k.x,k.z,k.yaw,k.pitch,k.y);const ie=k.time??"golden";O&&(n.viewEV=k.ev??0);const xe=k.sunEl??NaN,Me=k.sunAz??NaN,Ne=!(Object.is(it.el,xe)&&Object.is(it.az,Me));if(O&&(it.el=xe,it.az=Me),O&&(!o.time&&e.value.time!==ie||Ne)){o.time||(e.value.time=ie),p();const dt=document.getElementById("s-time");dt&&(dt.value=ie)}const pt=de("compare");pt.src="photos-ref/"+k.photo+".jpg"};te(Z??L0,!!Z),y.apply(s,0,0),Pt(.92,"Compiling shaders"),await r.compileAsync(a,s),Pt(1,"Ready"),de("loader").hidden=!0;let P=o.autostart||!o.hud?"play":"title",fe=!!Z&&(!o.hud||o.autostart)&&!o.hud;const z=new Set,_={move:new Oe,run:!1,crouch:!1,lookDX:0,lookDY:0};let M=!1,h=!1;const d={id:-1,x:0,y:0,cx:0,cy:0},b={id:-1,x:0,y:0};let w=!1,A=0,L=0;const I=.0022,H=de("hud"),B=de("panel"),W=de("title"),V=k=>{const O=de("toast");O.textContent=k,O.classList.add("show"),clearTimeout(V.h),V.h=window.setTimeout(()=>O.classList.remove("show"),1800)},ee=k=>{P=k,W.hidden=k!=="title",H.hidden=k==="title"||!o.hud,B.hidden=k!=="pause",k!=="play"&&document.pointerLockElement&&document.exitPointerLock()};ee(P);const he=()=>{if(!(St||!o.hud))try{const k=t.requestPointerLock();k&&typeof k.catch=="function"&&k.catch(()=>{})}catch{}};de("explore").addEventListener("click",()=>{D.start(),D.setEnabled(e.value.sound),fe=!1,ee("play"),he()});const x=()=>ee("pause");de("title-gear").addEventListener("click",x),de("btn-pause").addEventListener("click",x),de("panel-close").addEventListener("click",()=>ee(W.hidden||P!=="title"?"play":"title")),de("btn-resume").addEventListener("click",()=>{D.start(),ee("play"),he()}),de("btn-restart").addEventListener("click",()=>{te(L0),ee("play"),he(),V("Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&P==="play"&&!St&&ee("pause")}),t.addEventListener("click",()=>{P==="play"&&!document.pointerLockElement&&he()}),window.addEventListener("keydown",k=>{var O,ie;z.add(k.code),k.code==="Escape"&&(P==="pause"?(ee("play"),he()):P==="play"&&ee("pause")),P==="play"&&(k.code==="KeyF"&&!k.shiftKey&&(e.set("flashlight",!e.value.flashlight),V(e.value.flashlight?"Torch on":"Torch off")),k.code==="KeyF"&&k.shiftKey&&((ie=(O=document.documentElement).requestFullscreen)==null||ie.call(O)),k.code==="KeyG"&&(e.set("bounce",!e.value.bounce),V(e.value.bounce?"Bounced light on":"Bounced light off")),k.code==="KeyC"&&(M=!M),k.code==="KeyP"&&ce())}),window.addEventListener("keyup",k=>z.delete(k.code)),window.addEventListener("blur",()=>z.clear()),document.addEventListener("mousemove",k=>{P==="play"&&(document.pointerLockElement===t?(_.lookDX+=k.movementX*I,_.lookDY+=k.movementY*I):w&&(_.lookDX+=(k.clientX-A)*I*1.4,_.lookDY+=(k.clientY-L)*I*1.4,A=k.clientX,L=k.clientY))}),t.addEventListener("mousedown",k=>{w=!0,A=k.clientX,L=k.clientY}),window.addEventListener("mouseup",()=>w=!1);const g=de("stick"),C=g.querySelector("i");g.addEventListener("touchstart",k=>{const O=k.changedTouches[0],ie=g.getBoundingClientRect();d.id=O.identifier,d.cx=ie.left+ie.width/2,d.cy=ie.top+ie.height/2,d.x=(O.clientX-d.cx)/(ie.width/2),d.y=(O.clientY-d.cy)/(ie.height/2),k.preventDefault()},{passive:!1});const G=k=>{for(const O of Array.from(k.changedTouches))if(O.identifier===d.id){const ie=g.getBoundingClientRect();let xe=(O.clientX-d.cx)/(ie.width/2),Me=(O.clientY-d.cy)/(ie.height/2);const Ne=Math.hypot(xe,Me);Ne>1&&(xe/=Ne,Me/=Ne),d.x=xe,d.y=Me,C.style.transform="translate("+xe*34+"px,"+Me*34+"px)"}else O.identifier===b.id&&(_.lookDX+=(O.clientX-b.x)*.0048,_.lookDY+=(O.clientY-b.y)*.0048,b.x=O.clientX,b.y=O.clientY);k.preventDefault()},F=k=>{for(const O of Array.from(k.changedTouches))O.identifier===d.id&&(d.id=-1,d.x=d.y=0,C.style.transform=""),O.identifier===b.id&&(b.id=-1)};t.addEventListener("touchstart",k=>{if(P!=="play")return;const O=k.changedTouches[0];b.id<0&&(b.id=O.identifier,b.x=O.clientX,b.y=O.clientY),k.preventDefault()},{passive:!1}),window.addEventListener("touchmove",G,{passive:!1}),window.addEventListener("touchend",F),window.addEventListener("touchcancel",F),de("btn-crouch").addEventListener("click",()=>M=!M),de("btn-run").addEventListener("click",()=>{h=!h,de("btn-run").classList.toggle("on",h)}),de("btn-torch").addEventListener("click",()=>e.set("flashlight",!e.value.flashlight));const N=[["exposure",k=>(k>=0?"+":"")+k.toFixed(1)+" EV"],["bodycam",k=>Math.round(k*100)+"%"],["motion",k=>Math.round(k*100)+"%"],["sharpness",k=>Math.round(k*100)+"%"]];for(const[k,O]of N){const ie=de("s-"+k),xe=de("o-"+k);ie.value=String(e.value[k]),xe.textContent=O(Number(ie.value)),ie.addEventListener("input",()=>{e.set(k,Number(ie.value)),xe.textContent=O(Number(ie.value))})}const E=de("s-quality"),U=()=>E.querySelectorAll("button").forEach(k=>k.classList.toggle("on",k.dataset.q===e.value.quality));U(),E.querySelectorAll("button").forEach(k=>k.addEventListener("click",()=>{const O=k.dataset.q;e.set("quality",O),n.setQuality(ut[O]),R(),p(),U(),V(ut[O].label)}));const Q=de("s-time");Q.value=e.value.time,Q.addEventListener("change",()=>{e.set("time",Q.value),p()});const j=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[k,O]of j){const ie=de(k);ie.checked=!!e.value[O],ie.addEventListener("change",()=>e.set(O,ie.checked))}e.on((k,O)=>{for(const[ie,xe]of j)xe===O&&(de(ie).checked=!!k[xe]);O==="sound"&&D.setEnabled(k.sound)});const X=de("photo-views");for(const k of e0){const O=document.createElement("button");O.innerHTML="<b>"+k.id+"</b>"+k.label,O.title=k.note+" ("+k.photo+")",O.addEventListener("click",()=>{te(k),ee("play"),he()}),X.appendChild(O)}const re=de("t-compare");re.addEventListener("change",()=>de("compare").hidden=!re.checked);const ce=()=>{n.render(a,s,{time:performance.now()/1e3,dt:1/60});const k=t.toDataURL("image/jpeg",.92),O=document.createElement("a"),ie=new Date,xe=Me=>String(Me).padStart(2,"0");O.download="villacana-"+ie.getFullYear()+"-"+xe(ie.getMonth()+1)+"-"+xe(ie.getDate())+"T"+xe(ie.getHours())+"-"+xe(ie.getMinutes())+"-"+xe(ie.getSeconds())+".jpg",O.href=k,O.click(),V("Still saved")};de("btn-save").addEventListener("click",ce),window.addEventListener("resize",R);let ge=performance.now(),pe=0,be=0,ke=0,qe=0,Le="",Fe=0;const Je={camera:s,pipeline:n,scene:a,store:e,world:T,player:y,frames:0,fps:0,openPanel:x,goHero:te};window.__pilot=Je;const yt=k=>{const O=Math.min(.1,(k-ge)/1e3);ge=k;const ie=k/1e3;ae.uTime.value=ie;const xe=e.value;if(ae.uBounce.value+=((xe.bounce?1:0)-ae.uBounce.value)*Math.min(1,O*6),u.intensity=xe.flashlight?14:0,P==="play"&&!fe){const Me=Ne=>z.has(Ne)?1:0;_.move.set(Me("KeyD")-Me("KeyA")+d.x,Me("KeyW")+Me("ArrowUp")-Me("KeyS")-Me("ArrowDown")-d.y),_.lookDX+=(Me("ArrowRight")-Me("ArrowLeft"))*O*1.8,_.run=z.has("ShiftLeft")||z.has("ShiftRight")||h||Math.hypot(d.x,d.y)>.95,_.crouch=M,y.update(O,_,xe.motion)}else P==="title"&&(_.lookDX=Math.sin(ie*.15)*6e-4,_.lookDY=0,_.move.set(0,0),y.update(O,_,xe.motion));if(_.lookDX=0,_.lookDY=0,y.apply(s,fe?0:xe.motion,ie),i.follow(s),D.update(s.position.x,s.position.y,s.position.z,y.yaw,T.coverAt(y.x,y.z),ie),P==="play"&&o.hud){const Me=tn(y.x,y.z);Me!==Le&&(Le=Me,Fe=ie,de("place").textContent=Me),de("place").style.opacity=ie-Fe<3.5?"1":"0"}T.motes.group.visible=xe.shafts,T.motes.bind(l,n.height/(2*Math.tan(s.fov*Math.PI/360))),n.render(a,s,{time:ie,dt:O}),pe++,qe++,ke+=O,ke>1&&(be=qe/ke,qe=0,ke=0),Je.frames=pe,Je.fps=Math.round(be),requestAnimationFrame(yt)};y.onStep=k=>D.step(T.surfaceAt(y.x,y.z),k,_.crouch),requestAnimationFrame(yt)}on().catch(o=>Kt(String(o&&o.message?o.message:o)));
