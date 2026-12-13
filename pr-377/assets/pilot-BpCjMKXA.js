var V0=Object.defineProperty;var O0=(o,e,t)=>e in o?V0(o,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[e]=t;var C=(o,e,t)=>O0(o,typeof e!="symbol"?e+"":e,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{C as J,V as Vt,a as ct,D as j0,R as Ve,H as Re,B as Rt,F as mt,O as W0,S as Oe,M as lt,b as je,W as R0,L as Ae,c as Dt,d as Gt,U as $e,e as H0,f as Y0,N as X0,g as K0,P as Z0,h as Q0,i as $0,I as J0,j as to,k as eo,l as oo,m as so,n as Je,o as no,p as ao,q as he,r as io,s as F0,t as L0,G as fe,u as Te,v as ro,E as co,Q as E0,w as Kt,x as G0,y as lo,z as uo,T as _e,A as q0,J as ho,K as fo,X as po,Y as _0,Z as vo,_ as mo,$ as t0,a0 as go,a1 as wo,a2 as xo,a3 as bo,a4 as yo,a5 as So,a6 as Mo}from"./three.module-BB9Z8NO6.js";import{i as e0}from"./polygon-clipping.esm-B4HvDXQ4.js";const Ht={x0:-186,x1:-130,z0:14,z1:88},Me={x0:-250,x1:-100,z0:-20,z1:140},zo=36.4552,ko=-5.05,We=[{id:"H1",label:"Into the sun",photo:"IMG_2520",x:-155.81,z:39.66,yaw:241,pitch:1,fov:62,sunEl:19,sunAz:246,note:"Covered walkway from the top of the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240,pitch:-13,fov:62,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.51,z:69.21,yaw:162,pitch:3,fov:62,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:36,sunAz:14,ev:.25,note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:27,sunAz:250,note:"North pool from the west deck: clover pool, glass fence, sunlit houses beyond"}];function Po(o){if(!o)return null;const e=o.toUpperCase();return We.find(t=>t.id===e)??null}const oe={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:0,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},ze={grain:.019,halo:.032,fringe:62e-5,distort:.103},o0={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function Co(){const o=new URLSearchParams(location.search),e=o.get("q"),t=o.get("t"),n=i=>{const a=o.get(i);return a?Number(a):null};return{cam:o.get("cam"),hud:o.get("hud")!=="0",quality:e&&e in oe?e:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:o.get("autostart")==="1"||o.has("cam"),w:n("w"),h:n("h"),debug:o.get("debug")}}const me=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function ke(){const o=new j0(new Uint16Array(4),1,1,1);return o.format=Ve,o.type=Re,o.needsUpdate=!0,o}const $={uTime:{value:0},uSunDir:{value:new ct(0,1,0)},uSunColor:{value:new J(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new J(.8,.6,.4)},uSkyZenith:{value:new J(.1,.2,.4)},uSkyMid:{value:new J(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new J(1,.5,.2)},uSkyGround:{value:new J(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:ke()},uProbeB:{value:ke()},uProbeC:{value:ke()},uProbeD:{value:ke()},uProbeOrigin:{value:new ct(0,0,0)},uProbeSize:{value:new ct(1,1,1)},uProbeOn:{value:0},uPcss:{value:new Vt(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new Vt(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new Vt(0,0,-100,1))},uGroundBounce:{value:new J(.25,.14,.08)}},He=new Rt;He.setAttribute("position",new mt([-1,-1,0,3,-1,0,-1,3,0],3));He.setAttribute("uv",new mt([0,0,2,0,0,2],2));const Ao="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",ye=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,To=new W0(-1,1,1,-1,0,1),U0=new Oe,Ye=new lt(He,void 0);Ye.frustumCulled=!1;U0.add(Ye);function qt(o,e,t={}){return new je({vertexShader:Ao,fragmentShader:o,uniforms:e,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function _t(o,e,t){Ye.material=e,o.setRenderTarget(t),o.render(U0,To)}function Ot(o,e,t={}){return new R0(Math.max(1,Math.floor(o)),Math.max(1,Math.floor(e)),{type:Re,format:Ve,minFilter:Ae,magFilter:Ae,depthBuffer:!1,generateMipmaps:!1,...t})}const Do=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${ye}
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
}`,Ro=`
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
}`;class Fo{constructor(e,t){C(this,"rt");C(this,"tmp");C(this,"gtao");C(this,"blur");C(this,"frame",0);this.rt=Ot(e,t,{type:$e}),this.tmp=Ot(e,t,{type:$e}),this.gtao=qt(Do,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Gt},uProj:{value:new Gt},uRes:{value:new Dt(e,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=qt(Ro,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new Dt(1/e,1/t)},uProjInv:{value:new Gt}})}resize(e,t){this.rt.setSize(e,t),this.tmp.setSize(e,t),this.gtao.uniforms.uRes.value.set(e,t),this.blur.uniforms.uTexel.value.set(1/e,1/t)}render(e,t,n,i){const a=this.gtao.uniforms;a.tDepth.value=n,a.tG.value=i,a.uProjInv.value.copy(t.projectionMatrixInverse),a.uProj.value.copy(t.projectionMatrix),a.uFrame.value=this.frame++%16,_t(e,this.gtao,this.tmp);const s=this.blur.uniforms;s.tAO.value=this.tmp.texture,s.tDepth.value=n,s.uProjInv.value.copy(t.projectionMatrixInverse),_t(e,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const Lo=`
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
}`,Eo=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class Go{constructor(e,t){C(this,"down",[]);C(this,"up",[]);C(this,"downMat");C(this,"upMat");C(this,"levels",5);this.downMat=qt(Lo,{tSrc:{value:null},uTexel:{value:new Dt},uClamp:{value:40}}),this.upMat=qt(Eo,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new Dt},uMix:{value:.9}}),this.build(e,t)}build(e,t){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const i=Math.pow(2,n+1);this.down.push(Ot(e/i,t/i)),this.up.push(Ot(e/i,t/i))}}resize(e,t){this.build(e,t)}get output(){return this.up[0].texture}render(e,t,n,i){let a=t,s=n,r=i;for(let f=0;f<this.levels;f++)this.downMat.uniforms.tSrc.value=a,this.downMat.uniforms.uTexel.value.set(1/s,1/r),_t(e,this.downMat,this.down[f]),a=this.down[f].texture,s=this.down[f].width,r=this.down[f].height;let u=this.down[this.levels-1].texture,l=this.down[this.levels-1].width,p=this.down[this.levels-1].height;for(let f=this.levels-1;f>=0;f--)this.upMat.uniforms.tLow.value=u,this.upMat.uniforms.tHigh.value=this.down[f].texture,this.upMat.uniforms.uTexel.value.set(1/l,1/p),this.upMat.uniforms.uMix.value=f===this.levels-1?0:.85,_t(e,this.upMat,this.up[f]),u=this.up[f].texture,l=this.up[f].width,p=this.up[f].height}dispose(){for(const e of[...this.down,...this.up])e.dispose()}}const qo=`
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
varying vec2 vUv;
${ye}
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
}`,_o=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare;
varying vec2 vUv;
${ye}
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
vec3 fetch(vec2 uv, float e){
  vec3 c = texture2D(tHdr, uv).rgb;
  vec3 b = texture2D(tBloom, uv).rgb;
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
  // veiling glare around bright areas
  col += texture2D(tBloom, uv).rgb * e * uHalo * 1.6;
  col = max(col, vec3(0.0));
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
  // split tone: cool, deep shadows; warm golden highlights
  col *= mix(vec3(0.9, 0.97, 1.1), vec3(1.0), smoothstep(0.0, 0.16, lm));
  col *= mix(vec3(1.0), vec3(1.07, 1.0, 0.88), smoothstep(0.3, 2.5, lm));
  vec3 mapped = uTone < 0.5 ? neutral(col) : filmic(col);
  // the open sky is tone-mapped hue-preserving, so it stays a clear azure / amber instead of greying out
  float skyW = 1.0 - smoothstep(0.0, 0.03, texture2D(tG, uv).b);
  if (skyW > 0.0) {
    float m = max(col.r, max(col.g, col.b));
    float mm = 1.0 - exp(-m * 1.15);
    vec3 sk = col * (mm / max(m, 1e-4));
    sk = mix(sk, vec3(mm), smoothstep(2.0, 9.0, m) * 0.55);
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
}`;class Uo{constructor(e,t){C(this,"merged");C(this,"merge");C(this,"comp");this.merged=Ot(e,t,{generateMipmaps:!0,minFilter:H0}),this.merge=qt(qo,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},uAO:{value:1},uShaft:{value:1},uSSR:{value:1}}),this.comp=qt(_o,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new Dt(e,t)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:ze.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:ze.halo},uFringe:{value:ze.fringe},uDistort:{value:ze.distort},uAutoExp:{value:1},uSunUV:{value:new ct},uSunCol:{value:new J},uFlare:{value:1}})}resize(e,t){this.merged.setSize(e,t),this.comp.uniforms.uRes.value.set(e,t)}mergeInputs(e,t,n,i,a,s){const r=this.merge.uniforms;r.tColor.value=t,r.tG.value=n,r.tAO.value=i,r.tShaft.value=a,r.tSSR.value=s,r.uAO.value=i?1:0,r.uShaft.value=a?1:0,r.uSSR.value=s?1:0,_t(e,this.merge,this.merged)}finish(e,t,n,i,a){const s=this.comp.uniforms;s.uSunUV.value.copy(a.sunUV),s.uSunCol.value.copy(a.sunCol),s.uFlare.value=a.flare,s.tHdr.value=t,s.tBloom.value=n,s.tExp.value=i,s.tG.value=a.gbuf,s.uEV.value=a.ev,s.uBodycam.value=a.bodycam,s.uSharp.value=a.sharp,s.uGrain.value=a.grain,s.uTime.value=a.time,s.uTone.value=a.tone,s.uAutoExp.value=a.auto?1:0,_t(e,this.comp,null)}dispose(){this.merged.dispose()}}const Io=`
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
}`;class No{constructor(){C(this,"a",Ot(1,1));C(this,"b",Ot(1,1));C(this,"mat");C(this,"first",1);this.mat=qt(Io,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new Dt(1,1)}})}get texture(){return this.a.texture}render(e,t,n,i,a,s){const r=this.mat.uniforms;r.tColor.value=t,r.tG.value=s,r.tPrev.value=this.a.texture,r.uDt.value=Math.min(a,.1),r.uFirst.value=this.first,r.uSize.value.set(n,i),this.first=0,_t(e,this.mat,this.b);const u=this.a;this.a=this.b,this.b=u}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const Bo=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[4]; uniform vec4 uAirB[4];
varying vec2 vUv;
${ye}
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
}`;class Vo{constructor(e,t,n,i){C(this,"rt");C(this,"mat");C(this,"frame",0);C(this,"invVP",new Gt);this.rt=Ot(e,t);const a=[0,1,2,3].map(()=>new Vt),s=[0,1,2,3].map(()=>new Vt);i.slice(0,4).forEach((r,u)=>{a[u].set(r.cx,r.cz,r.halfLen,r.halfWidth),s[u].set(r.ax,r.az,r.density,r.height)}),this.mat=qt(Bo,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Gt},uCam:{value:new ct},uSunDir:{value:new ct},uSunColor:{value:new J},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:.0016},uAirA:{value:a},uAirB:{value:s}},{STEPS:String(n)})}setSteps(e){this.mat.defines.STEPS=String(e),this.mat.needsUpdate=!0}resize(e,t){this.rt.setSize(e,t)}render(e,t,n,i,a,s){const r=i.shadow.map;if(!r)return!1;const u=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),u.tDepth.value=n,u.tShadow.value=r.texture,u.uShadowMat.value.copy(i.shadow.matrix),u.uCam.value.copy(t.position),u.uSunDir.value.copy(i.position).sub(i.target.position).normalize(),u.uSunColor.value.copy(a),u.uFrame.value=this.frame++%32,u.uGain.value=s,u.uBias.value=Math.abs(i.shadow.bias)*1.5+2e-4,_t(e,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const Oo=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${ye}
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
}`;class jo{constructor(e,t,n){C(this,"rt");C(this,"mat");C(this,"frame",0);this.rt=Ot(e,t),this.mat=qt(Oo,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Gt},uProjInv:{value:new Gt},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(e,t){this.rt.setSize(e,t)}render(e,t,n,i,a){const s=this.mat.uniforms;s.tColor.value=n,s.tDepth.value=i,s.tG.value=a,s.uProj.value.copy(t.projectionMatrix),s.uProjInv.value.copy(t.projectionMatrixInverse),s.uFrame.value=this.frame++%16,_t(e,this.mat,this.rt)}dispose(){this.rt.dispose()}}const Wo=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class Ho{constructor(e,t){C(this,"renderer");C(this,"sceneRT");C(this,"width",2);C(this,"height",2);C(this,"preset",oe.balanced);C(this,"caps");C(this,"ao",null);C(this,"shafts",null);C(this,"ssr",null);C(this,"bloom");C(this,"exposure",new No);C(this,"comp");C(this,"debugMat",qt(Wo,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));C(this,"airs",[]);C(this,"sun",null);C(this,"sunColor",new J(1,1,1));C(this,"shaftGain",1);C(this,"flare",1);C(this,"preRender",[]);C(this,"debug",null);C(this,"fixedExposure",null);C(this,"viewEV",0);C(this,"sunUV",new ct);C(this,"sunTmp",new ct);C(this,"camera",null);this.settings=t;const n=new Y0({canvas:e,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=X0,n.outputColorSpace=K0,n.shadowMap.enabled=!0,n.shadowMap.type=Z0,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const i=n.getContext(),a=typeof WebGL2RenderingContext<"u"&&i instanceof WebGL2RenderingContext;this.caps={webgl2:a,halfFloat:!!i.getExtension("EXT_color_buffer_half_float")||!!i.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:a?i.getParameter(i.MAX_SAMPLES):0}}setQuality(e){this.preset=e,this.build()}fit(e,t,n,i=1){let a=e*n,s=t*n;const r=this.preset.maxPixels,u=Math.min(1,Math.sqrt(r/(a*s)))*i;a=Math.max(2,Math.round(a*u)),s=Math.max(2,Math.round(s*u)),!(a===this.width&&s===this.height&&this.sceneRT)&&(this.width=a,this.height=s,this.renderer.setPixelRatio(1),this.renderer.setSize(a,s,!1),this.build())}build(){var l,p,f,c;const e=this.width,t=this.height,n=this.preset,i=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=i,(l=this.sceneRT)==null||l.dispose();const a=new Q0(e,t);a.type=$0,this.sceneRT=new R0(e,t,{type:Re,format:Ve,count:2,samples:i,minFilter:Ae,magFilter:Ae,depthBuffer:!0,depthTexture:a,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const s=v=>[Math.max(2,Math.round(e*v)),Math.max(2,Math.round(t*v))];if((p=this.ao)==null||p.dispose(),this.ao=null,n.gtao!=="off"){const[v,w]=s(n.gtao==="half"?.5:1);this.ao=new Fo(v,w)}(f=this.shafts)==null||f.dispose();const[r,u]=s(n.rayScale);if(this.shafts=new Vo(r,u,n.steps,this.airs),(c=this.ssr)==null||c.dispose(),this.ssr=null,n.ssr!=="off"){const[v,w]=s(n.ssr==="half"?.5:1);this.ssr=new jo(v,w,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(e,t):this.bloom=new Go(e,t),this.comp?this.comp.resize(e,t):this.comp=new Uo(e,t),this.exposure.reset()}setAirBoxes(e){this.airs=e,this.sceneRT&&this.build()}render(e,t,n){const i=this.renderer,a=this.settings();for(const c of this.preRender)c(i,e,t);this.camera=t,$.uExpTex.value=this.exposure.texture,i.setRenderTarget(this.sceneRT),i.setClearColor(0,1),i.clear(!0,!0,!0),i.render(e,t);const s=this.sceneRT.depthTexture,r=this.sceneRT.textures[0],u=this.sceneRT.textures[1];let l=null;this.ao&&a.ao&&(this.ao.render(i,t,s,u),l=this.ao.rt.texture);let p=null;this.shafts&&a.shafts&&this.sun&&this.shafts.render(i,t,s,this.sun,this.sunColor,this.shaftGain)&&(p=this.shafts.rt.texture);let f=null;this.ssr&&a.reflections&&(this.ssr.render(i,t,r,s,u),f=this.ssr.rt.texture),this.comp.mergeInputs(i,r,u,l,p,f),this.finishFrom(this.comp.merged.texture,n,a),i.setRenderTarget(null)}finishFrom(e,t,n){const i=this.renderer;if(this.bloom.render(i,e,this.width,this.height),this.exposure.render(i,this.comp.merged.texture,this.width,this.height,t.dt,this.sceneRT.textures[1]),this.debug){const a=this.debugMat.uniforms;let s=e;a.uMode.value=0,this.debug==="ao"&&this.ao?(s=this.ao.rt.texture,a.uMode.value=0):this.debug==="shafts"&&this.shafts?(s=this.shafts.rt.texture,a.uMode.value=2,a.uScale.value=1):this.debug==="g"?(s=this.sceneRT.textures[1],a.uMode.value=2,a.uScale.value=1):this.debug==="depth"?(s=this.sceneRT.depthTexture,a.uMode.value=1):this.debug==="ssr"&&this.ssr?(s=this.ssr.rt.texture,a.uMode.value=2):this.debug==="bloom"?(s=this.bloom.output,a.uMode.value=2,a.uScale.value=1):this.debug==="hdr"&&(s=this.sceneRT.textures[0],a.uMode.value=2,a.uScale.value=.3),a.tSrc.value=s,_t(i,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const a=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),s=a.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new ct(0,0,-1).applyQuaternion(this.camera.quaternion).dot(a)>0&&Math.abs(s.x)<.98&&Math.abs(s.y)<.98&&this.sunUV.set(s.x*.5+.5,s.y*.5+.5,1)}this.comp.finish(i,e,this.bloom.output,this.exposure.texture,{gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:t.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(e,t){const n=this.renderer,i=this.settings();for(const f of this.preRender)f(n,e,t);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(e,t);const a=this.sceneRT.depthTexture,s=this.sceneRT.textures[0],r=this.sceneRT.textures[1];let u=null;this.ao&&i.ao&&(this.ao.render(n,t,a,r),u=this.ao.rt.texture);let l=null;this.shafts&&i.shafts&&this.sun&&this.shafts.render(n,t,a,this.sun,this.sunColor,this.shaftGain)&&(l=this.shafts.rt.texture);let p=null;return this.ssr&&i.reflections&&(this.ssr.render(n,t,s,a,r),p=this.ssr.rt.texture),this.comp.mergeInputs(n,s,r,u,l,p),this.comp.merged.texture}}const Lt=Math.PI/180;function Yo(o,e,t){const i=o.getTime()/864e5+24405875e-1-2451545,a=(280.46+.9856474*i)%360,s=(357.528+.9856003*i)%360*Lt,r=(a+1.915*Math.sin(s)+.02*Math.sin(2*s))*Lt,u=(23.439-4e-7*i)*Lt,l=Math.asin(Math.sin(u)*Math.sin(r)),p=Math.atan2(Math.cos(u)*Math.sin(r),Math.cos(r)),c=((280.46061837+360.98564736629*i)%360+t)*Lt-p,v=e*Lt,w=Math.sin(v)*Math.sin(l)+Math.cos(v)*Math.cos(l)*Math.cos(c),E=Math.asin(w),q=Math.atan2(Math.sin(c),Math.cos(c)*Math.sin(v)-Math.tan(l)*Math.cos(v))+Math.PI;return{elevation:E/Lt,azimuth:(q/Lt%360+360)%360}}function Xo(o){const e=o.elevation*Lt,t=o.azimuth*Lt;return[Math.sin(t)*Math.cos(e),Math.sin(e),-Math.cos(t)*Math.cos(e)]}function Ko(o){const e=Math.max(o,1.5),t=1/(Math.sin(e*Lt)+.15*Math.pow(e+3.885,-1.253)),i=[.115,.17,.27].map(s=>Math.exp(-s*t)),a=Math.max(...i);return[i[0]/a,i[1]/a,i[2]/a]}const Zo={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.62,.34],mid:[.52,.7,1],zenith:[.09,.32,1],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},le={el:NaN,az:NaN},Zt={el:NaN,az:NaN};function s0(o){const e=Zo[o],t=Yo(new Date(e.when),zo,ko);e.el!==void 0&&e.az!==void 0&&(t.elevation=e.el,t.azimuth=e.az),o==="golden"&&Number.isFinite(Zt.el)&&Number.isFinite(Zt.az)&&(t.elevation=Zt.el,t.azimuth=Zt.az),Number.isFinite(le.el)&&(t.elevation=le.el),Number.isFinite(le.az)&&(t.azimuth=le.az);const n=Xo(t),i=new ct(n[0],n[1],n[2]).normalize(),a=Ko(o==="golden"?Math.min(t.elevation,8.5):t.elevation),s=new J(a[0],a[1],a[2]);return $.uSunDir.value.copy(i),$.uSunColor.value.copy(s),$.uSunIntensity.value=e.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),$.uSkyHorizon.value.setRGB(...e.horizon),$.uSkyMid.value.setRGB(...e.mid),$.uSkyZenith.value.setRGB(...e.zenith),$.uSkyGlow.value.setRGB(...e.glow),$.uSkyGround.value.setRGB(...e.ground),{preset:o,sun:t,dir:i,colour:s}}const Qo=`
uniform vec3 uSunDir; uniform vec3 uSkyHorizon; uniform vec3 uSkyMid; uniform vec3 uSkyZenith; uniform vec3 uSkyGlow; uniform vec3 uSkyGround;
vec3 skyRad(vec3 d) {
  float mu = max(dot(d, uSunDir), 0.0);
  float up = clamp(d.y, 0.0, 1.0);
  // three stops so the amber horizon passes through a luminous pale band into clear azure (never a grey-purple blend)
  vec2 sxz = normalize(uSunDir.xz + 1e-4);
  vec2 dxz = normalize(d.xz + 1e-4);
  float toward = dot(sxz, dxz) * 0.5 + 0.5;
  vec3 hor = mix(uSkyHorizon * vec3(0.92, 0.98, 1.12) + vec3(0.0, 0.04, 0.12), uSkyHorizon * 1.08, toward);
  vec3 col = mix(hor, uSkyMid, smoothstep(0.0, 0.3, up));
  col = mix(col, uSkyZenith, smoothstep(0.18, 0.85, up));
  float lowSky = 1.0 - 0.55 * clamp(d.y * 2.5, 0.0, 1.0);
  col += uSkyGlow * (pow(mu, 4.0) * 0.45 + pow(mu, 32.0) * 1.4 + pow(mu, 400.0) * 4.0) * lowSky;
  col = mix(col, uSkyGround, smoothstep(0.0, -0.1, d.y));
  return col;
}`,$o=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,n0=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${Qo}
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
}`;function a0(o,e){const t={};o?t.MRT="1":t.ENVCOOL="1",e&&(t.DISC="1",t.MOUNTAINS="1");const n=o?n0:n0.replace("layout(location = 1) out highp vec4 gNormal;","");return new je({vertexShader:$o,fragmentShader:n,defines:t,uniforms:{uSunDir:$.uSunDir,uSunColor:$.uSunColor,uSkyHorizon:$.uSkyHorizon,uSkyMid:$.uSkyMid,uSkyGain:o?$.uSkyGain:{value:1},uExpTex:$.uExpTex,uSkyZenith:$.uSkyZenith,uSkyGlow:$.uSkyGlow,uSkyGround:$.uSkyGround,uDisc:{value:60}},side:so,depthWrite:!1,depthTest:!1,toneMapped:!1})}class Jo{constructor(e){C(this,"dome");C(this,"cubeRT");C(this,"cubeCam");C(this,"capScene",new Oe);C(this,"pmrem");C(this,"envRT",null);this.renderer=e;const t=new J0(1,3);this.dome=new lt(t,a0(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new lt(t,a0(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new to(128,{type:Re,generateMipmaps:!1}),this.cubeCam=new eo(.1,10,this.cubeRT),this.pmrem=new oo(e)}refreshEnvironment(e){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,e.environment=t.texture}follow(e){this.dome.position.copy(e.position),this.dome.scale.setScalar(100)}}function ts(){const o=Je.shadowmap_pars_fragment;if(o.includes("PILOT_PCSS"))return;const e=`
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
float getShadowOrig(`;Je.shadowmap_pars_fragment=o.replace("float getShadow(",e)}function es(o,e,t){const n=new ct((Ht.x0+Ht.x1)/2,2,(Ht.z0+Ht.z1)/2);o.target.position.copy(n),o.target.updateMatrixWorld();const i=n.clone().addScaledVector(e,200);o.position.copy(i),o.updateMatrixWorld();const a=o.shadow.camera;a.position.copy(i),a.lookAt(n),a.updateMatrixWorld(!0);const s=a.matrixWorldInverse.copy(a.matrixWorld).invert(),r=[Ht.x0-3,Ht.x1+3],u=[Ht.z0-3,Ht.z1+3];let l=1/0,p=-1/0,f=1/0,c=-1/0;const v=new ct;for(const it of r)for(const y of u)for(const R of[-.5,8])v.set(it,R,y).applyMatrix4(s),l=Math.min(l,v.x),p=Math.max(p,v.x),f=Math.min(f,v.y),c=Math.max(c,v.y);let w=1/0,E=-1/0;for(const it of[Me.x0,Me.x1])for(const y of[Me.z0,Me.z1])for(const R of[-1,14])v.set(it,R,y).applyMatrix4(s),w=Math.min(w,-v.z),E=Math.max(E,-v.z);a.left=l,a.right=p,a.bottom=f,a.top=c,a.near=Math.max(.5,w-5),a.far=E+5,a.updateProjectionMatrix();const q=p-l,S=c-f,A=t/Math.max(q,S),K=Math.min(t,Math.max(256,Math.ceil(q*A/64)*64)),ot=Math.min(t,Math.max(256,Math.ceil(S*A/64)*64));o.shadow.mapSize.set(K,ot),o.shadow.map&&(o.shadow.map.dispose(),o.shadow.map=null);const tt=a.far-a.near,Z=Math.max(q,S)/t;return o.shadow.bias=-.05/tt,o.shadow.normalBias=Z*2.6,o.shadow.radius=1,$.uPcss.value.set(tt,Z,2*Math.tan(.265*Math.PI/180),14),{range:tt,texelM:Z}}const i0="villacana-pilot-settings-v2";class r0{constructor(e={}){C(this,"value");C(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem(i0)??"{}")}catch{}this.value={...o0,...t,...e},this.value.quality in oe||(this.value.quality=o0.quality)}set(e,t){if(this.value[e]!==t){this.value[e]=t;try{localStorage.setItem(i0,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,e)}}on(e){this.listeners.push(e)}static defaultQuality(e){return e?"performance":"balanced"}}const os=`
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
`,ss=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,ns=`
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
`;function wt(o){const e={color:16777215,roughness:1,metalness:0,...o.params??{}},t=o.physical?new no({...e,clearcoat:1}):new ao(e);return t.shadowSide=he,t.onBeforeCompile=n=>{if(n.uniforms.uTime=$.uTime,n.uniforms.uWind=$.uWind,n.uniforms.uSunDir=$.uSunDir,n.uniforms.uSunColor=$.uSunColor,n.uniforms.uBounce=$.uBounce,n.uniforms.uProbeOn=$.uProbeOn,n.uniforms.uProbeA=$.uProbeA,n.uniforms.uProbeB=$.uProbeB,n.uniforms.uProbeC=$.uProbeC,n.uniforms.uProbeD=$.uProbeD,n.uniforms.uProbeOrigin=$.uProbeOrigin,n.uniforms.uProbeSize=$.uProbeSize,n.uniforms.uPcss=$.uPcss,n.uniforms.uFlash=$.uFlash,n.uniforms.uCoverA=$.uCoverA,n.uniforms.uCoverB=$.uCoverB,n.uniforms.uGroundBounce=$.uGroundBounce,o.uniforms)for(const a of Object.keys(o.uniforms))n.uniforms[a]=o.uniforms[a];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${ss}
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
 #endif`);let i=n.fragmentShader;i=i.replace("#include <common>",`#include <common>
${os}
${o.surface}`),i=i.replace("#include <map_fragment>",`PS ps = pilotSurface(vPWorld, vPUv, normalize(vPNormal));
       #ifdef USE_MAP
         { vec4 mc = texture2D(map, vMapUv); ps.albedo = mix(ps.albedo, mc.rgb, mc.a); }
       #endif
       diffuseColor.rgb = ps.albedo; diffuseColor.a *= ps.alpha;
       ${o.alphaTest?`if (diffuseColor.a < ${o.alphaTest.toFixed(3)}) discard;`:""}`),i=i.replace("#include <roughnessmap_fragment>","float roughnessFactor = ps.rough;"),i=i.replace("#include <metalnessmap_fragment>","float metalnessFactor = ps.metal;"),i=i.replace("#include <normal_fragment_maps>","normal = pilotBump( normal, ps.height, ps.bump );"),i=i.replace("#include <emissivemap_fragment>","totalEmissiveRadiance += ps.emissive;"),i=i.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      { vec3 dn = dFdx(normal); vec3 dm = dFdy(normal); float var = 0.25 * (dot(dn, dn) + dot(dm, dm));
        material.roughness = clamp(sqrt(material.roughness * material.roughness + min(2.0 * var, 0.18)), 0.04, 1.0); }
      #ifdef USE_CLEARCOAT
        { vec3 dn2 = dFdx(normal); vec3 dm2 = dFdy(normal); float var2 = 0.25 * (dot(dn2, dn2) + dot(dm2, dm2));
          float nv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
          float cr = ps.ccRough + 0.08 * pow(1.0 - nv, 4.0);
          material.clearcoat = ps.clear; material.clearcoatRoughness = clamp(sqrt(cr * cr + min(3.0 * var2, 0.25)), 0.03, 1.0); }
      #endif`),i=i.replace("#include <lights_fragment_maps>",ns),i=i.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${o.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.25 + 0.75 * pow(back, 3.0)) * g_sunVis; reflectedLight.directDiffuse += diffuseColor.rgb * uSunColor * 0.9 * thru; }":""}`),i=i.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness, ${o.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=i},t.customProgramCacheKey=()=>o.key,t}function c0(o){let e=0;for(let t=0;t<o.length;t++){const n=o[t],i=o[(t+1)%o.length];e+=n[0]*i[1]-i[0]*n[1]}return e/2}function De(o,e,t){let n=!1;for(let i=0,a=t.length-1;i<t.length;a=i++){const s=t[i][0],r=t[i][1],u=t[a][0],l=t[a][1];r>e!=l>e&&o<(u-s)*(e-r)/(l-r)+s&&(n=!n)}return n}function Xe(o,e){const t=Math.hypot(e[0],e[1]),n=e[0]/t,i=e[1]/t;return{ox:o[0],oz:o[1],ax:n,az:i,cx:-i,cz:n}}function Ke(o,e,t){const n=e-o.ox,i=t-o.oz;return[n*o.ax+i*o.az,n*o.cx+i*o.cz]}function st(o,e,t){return[o.ox+o.ax*e+o.cx*t,o.oz+o.az*e+o.cz*t]}const Tt=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[[-164.75,18.93],[-145.08,52.69]],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},{id:"elena-south",name:"Calle Elena (south)",pts:[[-153.67,57.81],[-149,65.4]],hw:.75,front:1.9,walk:[0,2.3],kind:1},{id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.35,75.7],[-163.6,83.7],[-162.4,86.6]],hw:.85,front:2.3,walk:[0,9.6],kind:2}],rt=Xe([-154.925,38.585],[-.8685,.4956]),Nt=9.05,et=1.65,Y=.4,At=3.05,vt={a0:Nt,a1:Nt+3.6,hw:2.3},as={a0:-1.6},yt={a0:vt.a1,a1:vt.a1+19,hw:1.7,path:.95},St=Xe([-170.75,68.45],[.3,.954]),Ct=7.4,dt=1.45,Xt=2.85,Et=[-177.4,20.15],Ze=[[0,0,3.55],[-2.45,0,2.6],[2.45,0,2.6],[0,-2.45,2.6],[0,2.45,2.6]],re=-.16,W={x0:-185,x1:-168.3,z0:10.6,z1:29.4},Bt={x0:-183.7,x1:-171,z0:13.6,z1:26.7,gate:[18.9,21.3]};function l0(o){const e=Math.cos(o),t=Math.sin(o);let n=0;for(const[i,a,s]of Ze){const r=i*e+a*t,u=i*i+a*a-s*s,l=r*r-u;l>=0&&(n=Math.max(n,r+Math.sqrt(l)))}return n}function is(o,e,t=0){const n=o-Et[0],i=e-Et[1];for(const[a,s,r]of Ze)if((n-a)**2+(i-s)**2<(r+t)**2)return!0;return!1}const Mt=[{id:"walk-apron",f:rt,a0:as.a0,a1:.02,c0:-et,c1:et,kind:1,y:0},{id:"walkway",f:rt,a0:0,a1:Nt,c0:-et,c1:et,kind:2,y:Y},{id:"walk-court",f:rt,a0:vt.a0,a1:vt.a1,c0:-2.3,c1:vt.hw,kind:2,y:Y},{id:"miguel",f:St,a0:-.6,a1:Ct,c0:-dt,c1:dt,kind:2,y:0},{id:"junction",f:Xe([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:rt,a0:yt.a0,a1:yt.a1-.5,c0:-.95,c1:yt.path,kind:1,y:Y}];function rs(o,e){return o<0?0:o>=1?Y:e>.12?Math.min(Y,o/1.65*Y):o<.5?Y/3:2*Y/3}function cs(o,e){const[t,n]=Ke(rt,o,e);return t>=0&&t<=vt.a1+.2&&Math.abs(n)<=vt.hw+.3?rs(t,n):t>vt.a1&&t<=yt.a1+.3&&Math.abs(n)<=yt.hw+.3?Y:0}function ne(o,e,t){let n={d:1/0,s:0,side:0},i=0;for(let a=0;a+1<o.pts.length;a++){const s=o.pts[a],r=o.pts[a+1],u=r[0]-s[0],l=r[1]-s[1],p=Math.hypot(u,l);let f=((e-s[0])*u+(t-s[1])*l)/(p*p);f=Math.max(0,Math.min(1,f));const c=s[0]+u*f,v=s[1]+l*f,w=Math.hypot(e-c,t-v);w<n.d&&(n={d:w,s:i+f*p,side:Math.sign(u*(t-s[1])-l*(e-s[0]))}),i+=p}return n}function kt(o,e,t,n=0){const[i,a]=Ke(o.f,e,t);return i>=o.a0-n&&i<=o.a1+n&&a>=o.c0-n&&a<=o.c1+n}function ge(o,e,t,n,i){return[st(o,e,n),st(o,t,n),st(o,t,i),st(o,e,i)]}function ls(o,e){const t=[];for(let n=0;n+1<o.pts.length;n++){const i=o.pts[n],a=o.pts[n+1],s=a[0]-i[0],r=a[1]-i[1],u=Math.hypot(s,r),l=s/u,p=r/u,f=-p*e,c=l*e,v=.02;if(t.push([[i[0]-l*v+f,i[1]-p*v+c],[a[0]+l*v+f,a[1]+p*v+c],[a[0]+l*v-f,a[1]+p*v-c],[i[0]-l*v-f,i[1]-p*v-c]]),n>0){const w=[];for(let E=0;E<16;E++){const q=E/16*Math.PI*2;w.push([i[0]+Math.cos(q)*e,i[1]+Math.sin(q)*e])}t.push(w)}}return t}const us=new Vt(rt.ox,rt.oz,rt.ax,rt.az),I0=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function u0(o=new J(1,1,1),e="stucco"){return wt({key:e,uniforms:{uTint:{value:o},uWalkF:{value:us}},surface:I0+`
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
  float tideY = 0.32 + 0.3 * footN;
  float foot = 1.0 - smoothstep(0.0, tideY, yf);
  float tide = smoothstep(0.06, 0.0, abs(yf - tideY)) * 0.6;
  base = mix(base, vec3(0.62, 0.5, 0.33), (foot * 0.42 + tide * 0.3) * vert);
  float splash = (1.0 - smoothstep(0.0, 0.16, yf)) * vert;
  base = mix(base, base * vec3(0.62, 0.56, 0.48), splash * 0.65);
  // drip stains: vertical ochre-grey runs below the window sills and from the copings
  float col = vnoise2(vec2(q.x * 7.0, vPSeed * 13.0));
  float run = smoothstep(0.62, 0.9, col) * vnoise2(vec2(q.x * 3.0, q.y * 0.4 + 1.0));
  float sill1 = (1.0 - smoothstep(0.0, 0.9, 0.82 - yf)) * step(yf, 0.82);
  float sill2 = (1.0 - smoothstep(0.0, 1.4, 3.5 - yf)) * step(yf, 3.5) * step(1.8, yf);
  float drip = run * max(sill1, sill2) * vert;
  base = mix(base, base * vec3(0.8, 0.74, 0.62), drip * 0.55);
  float grime = smoothstep(0.7, 0.95, vnoise2(vec2(q.x * 2.2, q.y * 0.18) + 4.0)) * smoothstep(0.6, 3.0, yf) * vert;
  base = mix(base, base * vec3(0.86, 0.83, 0.76), grime * 0.35);
  // crevice: soft occlusion where the wall meets the floor
  float crev = (1.0 - smoothstep(0.0, 0.35, yf)) * vert;
  base *= 1.0 - 0.18 * crev;
  s.albedo = base;
  s.ao = 1.0 - 0.45 * crev * crev;
  s.rough = 0.9 - 0.06 * patchy - 0.05 * stroke;
  s.height = trowel * 0.011 + stroke * 0.004 + (mid * 0.0028) * rMid + (fine * 0.0007) * rFine + fbm2(q * 18.0) * 0.0012 * rFine - foot * 0.0012 * fine * rFine;
  return s;
}`})}function hs(){return wt({key:"painted",surface:I0+`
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
}`})}const N0=`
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
  glaze = (1.0 - grout) * (0.55 + 0.3 * smoothstep(0.7, 0.3, wear)) * (1.0 - 0.4 * far);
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
`;function fs(o){return wt({key:"ground",physical:!0,uniforms:o,surface:N0+`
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
        glaze = 1.0 - g2;
        h = -g2 * 0.003;
      } else {
        float r2, h2; c = terracottaTile(bp * 2.0, 0.2, 9.0, r2, h2) * 0.8; rough = r2; h = h2; glaze = 0.3;
      }
    }
  } else if (kind > 2.5 && kind < 3.5) {
    Tile t = tileLattice(p, vec2(0.6, 0.6), 0.5);
    float id = hash21(t.id + 4.0);
    float vein = smoothstep(0.03, 0.0, abs(fbm2(vec2(p.x * 3.0 + id * 7.0, p.y * 0.6)) - 0.5));
    c = vec3(0.9, 0.84, 0.72) * (0.94 + 0.08 * id) * (0.95 + 0.08 * fbm2(p * 3.0 + id * 5.0));
    c = mix(c, vec3(0.8, 0.7, 0.55), vein * 0.25 * resolved(0.03));
    float pit = smoothstep(0.76, 0.82, vnoise2(p * 40.0)) * resolved(0.025);
    c *= 1.0 - pit * 0.12;
    float gw = max(g_fw, 0.001);
    float grout = (1.0 - smoothstep(0.0025 - gw * 0.5, 0.005 + gw, t.edge)) * mix(0.35, 1.0, resolved(0.01));
    c = mix(c, vec3(0.62, 0.57, 0.5), grout);
    rough = mix(0.62 - 0.08 * id, 0.9, grout);
    h = (-grout * 0.0025 - pit * 0.0005) * resolved(0.01) + fbm2(p * 6.0) * 0.0008;
  } else if (kind > 3.5) {
    c = lawn(p, rough, h);
  } else {
    float n = fbm2(p * 3.5);
    // bark-mulched bed with low green moss and fallen leaves, never a black void
    c = vec3(0.26, 0.17, 0.1) * (0.75 + 0.5 * n);
    float moss = smoothstep(0.45, 0.7, fbm2(p * 2.2 + 5.0));
    c = mix(c, vec3(0.09, 0.17, 0.05), moss * 0.7);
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
}`})}function ps(o="terracotta"){return wt({key:o,surface:N0+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float r, h;
  vec2 q = abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, vec2(-wn.z, wn.x)), wp.y);
  g_fw = pfwidth(q);
  s.albedo = terracottaTile(q, 0.24, 3.0, r, h);
  s.rough = r; s.height = h;
  return s;
}`})}function ds(){return wt({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function vs(){return wt({key:"roof",surface:`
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
}`})}function Fe(o=new J(.28,.14,.07),e="timber"){return wt({key:e,physical:!0,uniforms:{uTone:{value:o}},surface:`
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
}`})}function h0(o,e){return wt({key:e,uniforms:{uIron:{value:o}},surface:`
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
}`})}function ms(){return wt({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function gs(){const o=wt({key:"fenceglass",transparent:!0,surface:`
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
}`});return o.transparent=!0,o.depthWrite=!1,o.side=he,o}function ws(){const o=wt({key:"awning",surface:`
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
}`});return o.side=he,o}function Le(o="leaves",e=.55){const t=wt({key:o,translucency:!0,uniforms:{uLeafRough:{value:e}},vertexBegin:`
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
}`});return t.side=he,t}function f0(o=new J(.2,.15,.11),e="bark"){return wt({key:e,uniforms:{uBark:{value:o}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function xs(){return wt({key:"pot",surface:`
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
}`})}function Ue(o=null,e=new J(.78,.78,.74),t="ceramic"){return wt({key:t,physical:!0,params:o?{map:o}:{},uniforms:{uCer:{value:e}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function bs(){return wt({key:"coping",surface:`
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
}`})}function ys(){return wt({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function Ss(){return wt({key:"water",physical:!0,surface:`
/** Caustic network: animated cellular edges (F2 - F1), two octaves, widened with the pixel footprint. */
float causticCells(vec2 p, float t, float fw){
  vec2 i = floor(p); vec2 f = fract(p);
  float d1 = 9.0, d2 = 9.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y));
    vec2 h = hash22(i + g);
    vec2 o = 0.5 + 0.38 * sin(t * (0.6 + 0.5 * h) + 6.2831 * h);
    float d = length(g + o - f);
    if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d;
  }
  float e = d2 - d1;
  float w = 0.045 + fw * 1.5;
  return (1.0 - smoothstep(0.0, w, e)) * (0.35 / (1.0 + fw * 12.0) + 0.65 * (1.0 - smoothstep(0.0, 0.4, fw)));
}
float caustic(vec2 p, float t, float fw){
  vec2 w = vec2(sin(p.y * 0.9 + t * 0.5), cos(p.x * 0.8 - t * 0.4)) * 0.25;
  return causticCells(p * 1.3 + w, t * 0.8, fw * 1.3) * 1.0 + causticCells(p * 2.6 - w * 1.7 + 3.1, t * 1.1, fw * 2.6) * 0.55;
}
float g_sunVisPool(vec3 wp){ return 1.0; }
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 p = wp.xz;
  float t = uTime;
  float h = 0.0;
  h += sin(dot(p, vec2(1.3, 0.7)) * 3.1 + t * 1.4) * 0.0035;
  h += sin(dot(p, vec2(-0.6, 1.1)) * 4.7 + t * 1.9) * 0.0025;
  h += sin(dot(p, vec2(0.2, -1.3)) * 8.3 + t * 2.6) * 0.0012;
  h += (fbm2(p * 2.5 + vec2(t * 0.22, t * 0.17)) - 0.5) * 0.012;
  vec3 V = normalize(wp - cameraPosition);
  vec3 R = refract(V, vec3(0.0, 1.0, 0.0), 1.0 / 1.33);
  float depth = 1.05 + 0.55 * smoothstep(3.5, 0.0, length(p - vec2(-177.4, 20.15)));
  vec2 fp = p + R.xz / max(-R.y, 0.25) * depth;
  float fw = pfwidth(fp);
  // pale aqua mosaic floor; the tiny tiles and their grout average out before they can speckle
  Tile tt = tileLattice(fp, vec2(0.05), 0.0);
  float tres = 1.0 - smoothstep(0.012, 0.03, fw);
  vec3 tile = mix(vec3(0.5, 0.86, 0.9), vec3(0.62, 0.93, 0.95), mix(0.5, hash21(tt.id), tres));
  float gr = (1.0 - smoothstep(0.0015, 0.003 + fw, tt.edge)) * tres;
  tile = mix(tile, vec3(0.86, 0.92, 0.92), gr * 0.3);
  // stepped entry in the north lobe: two white-edged travertine steps, much shallower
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
  float cs = caustic(fp * 2.4, t, fw * 2.4) * 0.8;
  // turquoise: red is absorbed first, a touch of green next
  vec3 absorb = exp(-vec3(0.8, 0.13, 0.085) * depth * 1.5);
  s.albedo = tile * absorb * (0.8 + 1.5 * cs * g_sunVisPool(wp));
  s.emissive = tile * absorb * vec3(0.05, 0.16, 0.2) * 0.6;
  s.rough = 0.03;
  s.height = h * (1.0 - smoothstep(0.02, 0.08, pfwidth(p)) * 0.6);
  return s;
}`})}function Ms(){return wt({key:"pooltile",physical:!0,surface:`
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
}`})}function p0(o=6){return wt({key:"lanternglass",uniforms:{uGlow:{value:o}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function zs(){const o=wt({key:"lanternpane",transparent:!0,surface:`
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
}`});return o.transparent=!0,o.depthWrite=!1,o.side=he,o}function ee(o,e){return wt({key:e,uniforms:{uCloth:{value:o}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}const d0=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}];class pt{constructor(){C(this,"pos",[]);C(this,"nor",[]);C(this,"uv",[]);C(this,"idx",[]);C(this,"seeds",[]);C(this,"seed",0);C(this,"extra",{});C(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(e,t){this.extra[e]||(this.extra[e]=new Array(this.vertexCount*t).fill(0),this.extraSize[e]=t)}vertex(e,t,n,i,a){const s=this.vertexCount;this.pos.push(e[0],e[1],e[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(n,i),this.seeds.push(this.seed);for(const r of Object.keys(this.extra)){const u=this.extraSize[r],l=a&&a[r]?a[r]:new Array(u).fill(0);for(let p=0;p<u;p++)this.extra[r].push(l[p])}return s}tri(e,t,n){this.idx.push(e,t,n)}quad(e,t,n,i,a=0,s=0,r){const u=v0(e,t,i),l=Math.hypot(t[0]-e[0],t[1]-e[1],t[2]-e[2]),p=Math.hypot(i[0]-e[0],i[1]-e[1],i[2]-e[2]),f=this.vertex(e,u,a,s,r),c=this.vertex(t,u,a+l,s,r),v=this.vertex(n,u,a+l,s+p,r),w=this.vertex(i,u,a,s+p,r);this.tri(f,c,v),this.tri(f,v,w)}quadUV(e,t,n,i,a,s,r,u){const l=v0(e,t,i),p=this.vertex(e,l,a[0],a[1]),f=this.vertex(t,l,s[0],s[1]),c=this.vertex(n,l,r[0],r[1]),v=this.vertex(i,l,u[0],u[1]);this.tri(p,f,c),this.tri(p,c,v)}box(e,t,n,i,a,s){this.quad([e,t,s],[i,t,s],[i,a,s],[e,a,s],e,t),this.quad([i,t,n],[e,t,n],[e,a,n],[i,a,n],-i,t),this.quad([i,t,s],[i,t,n],[i,a,n],[i,a,s],s,t),this.quad([e,t,n],[e,t,s],[e,a,s],[e,a,n],-n,t),this.quad([e,a,s],[i,a,s],[i,a,n],[e,a,n],e,-s),this.quad([e,t,n],[i,t,n],[i,t,s],[e,t,s],e,n)}obox(e,t,n,i,a,s,r,u){const l=-i,p=n,f=a/2,c=s/2,v=(K,ot)=>[e+n*K+l*ot,t+i*K+p*ot],w=v(-f,-c),E=v(f,-c),q=v(f,c),S=v(-f,c),A=(K,ot)=>this.quad([K[0],r,K[1]],[ot[0],r,ot[1]],[ot[0],u,ot[1]],[K[0],u,K[1]],0,r);A(E,w),A(q,E),A(S,q),A(w,S),this.quad([w[0],u,w[1]],[S[0],u,S[1]],[q[0],u,q[1]],[E[0],u,E[1]],0,0)}horizontal(e,t,n=!0,i,a=[]){const s=[...e];for(const c of a)s.push(...c);const r=e.map(c=>new Dt(c[0],c[1])),u=a.map(c=>c.map(v=>new Dt(v[0],v[1]))),l=io.triangulateShape(r,u),p=n?[0,1,0]:[0,-1,0],f=this.vertexCount;for(const c of s){const v=i?i(c[0],c[1]):[c[0],c[1]];this.vertex([c[0],t,c[1]],p,v[0],v[1])}for(const c of l){const v=s[c[0]],w=s[c[1]],E=s[c[2]];(w[0]-v[0])*(E[1]-v[1])-(w[1]-v[1])*(E[0]-v[0])<0===n?this.tri(f+c[0],f+c[1],f+c[2]):this.tri(f+c[0],f+c[2],f+c[1])}}merge(e){const t=this.vertexCount;this.pos.push(...e.pos),this.nor.push(...e.nor),this.uv.push(...e.uv),this.seeds.push(...e.seeds);for(const n of e.idx)this.idx.push(n+t)}build(){const e=new Rt;e.setAttribute("position",new mt(this.pos,3)),e.setAttribute("normal",new mt(this.nor,3)),e.setAttribute("uv",new mt(this.uv,2)),e.setAttribute("aSeed",new mt(this.seeds,1));for(const t of Object.keys(this.extra))e.setAttribute(t,new mt(this.extra[t],this.extraSize[t]));return e.setIndex(this.vertexCount>65535?new F0(this.idx,1):new L0(this.idx,1)),e.computeBoundingSphere(),e.computeBoundingBox(),e}}function v0(o,e,t){const n=e[0]-o[0],i=e[1]-o[1],a=e[2]-o[2],s=t[0]-o[0],r=t[1]-o[1],u=t[2]-o[2];let l=i*u-a*r,p=a*s-n*u,f=n*r-i*s;const c=Math.hypot(l,p,f)||1;return l/=c,p/=c,f/=c,[l,p,f]}function Qt(o){let e=o>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Pe(o){let e=2166136261;for(let t=0;t<o.length;t++)e^=o.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function T(o,e,t){return e+(t-e)*o()}class Ut{constructor(e,t,n=!0){C(this,"mats",[]);C(this,"cols",[]);this.geo=e,this.mat=t,this.cast=n}add(e,t){this.mats.push(e.clone()),this.cols.push(t.clone())}build(e){if(!this.mats.length)return null;const t=new ro(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)t.setMatrixAt(n,this.mats[n]),t.setColorAt(n,this.cols[n]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=e,t.computeBoundingSphere(),t}}function Ee(o=.42){const e=[[0,0],[o*.45,.25],[o*.5,.5],[o*.32,.78],[0,1],[-o*.32,.78],[-o*.5,.5],[-o*.45,.25]],t=[],n=[],i=[];for(const[r,u]of e)t.push(r,u,-Math.abs(r)*.35),n.push(r/o+.5,u),i.push(0,0,1);const a=[];for(let r=1;r<e.length-1;r++)a.push(0,r,r+1);const s=new Rt;return s.setAttribute("position",new mt(t,3)),s.setAttribute("normal",new mt(i,3)),s.setAttribute("uv",new mt(n,2)),s.setIndex(a),s.computeVertexNormals(),s}function m0(o=.16,e=.5){const t=[[0,0],[o*.5,.12],[o*.48,.45],[o*.28,.78],[0,1],[-o*.28,.78],[-o*.48,.45],[-o*.5,.12]],n=[],i=[];for(const[r,u]of t)n.push(r,u,-Math.abs(r)*e-u*u*.12),i.push(r/o+.5,u);const a=[];for(let r=1;r<t.length-1;r++)a.push(0,r,r+1);const s=new Rt;return s.setAttribute("position",new mt(n,3)),s.setAttribute("uv",new mt(i,2)),s.setIndex(a),s.computeVertexNormals(),s}function g0(o=3){const e=[],t=[],n=[];for(let a=0;a<o;a++){const s=a/o*Math.PI*2,r=e.length/3,u=[[0,0,0]];for(let l=0;l<=6;l++){const p=(l/6-.5)*1.6,f=1-Math.abs(p)*.3,c=s+p*.55;u.push([Math.cos(c)*f,Math.sin(c)*f,.25+Math.abs(p)*.1])}for(const l of u)e.push(l[0],l[2],l[1]),t.push(.5+l[0]*.5,.5+l[1]*.5);for(let l=1;l<u.length-1;l++)n.push(r,r+l,r+l+1)}const i=new Rt;return i.setAttribute("position",new mt(e,3)),i.setAttribute("uv",new mt(t,2)),i.setIndex(n),i.computeVertexNormals(),i}function ks(o=22,e=.75){const t=[],n=[],i=[],s=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),i.push(s,s+1,s+2,s,s+2,s+3);for(let u=0;u<o;u++){const l=(u/(o-1)-.5)*Math.PI*1.25,p=Math.sin(l),f=Math.cos(l),c=.028,v=t.length/3,w=q=>-q*q*.18*(.6+Math.abs(l)),E=4;for(let q=0;q<=E;q++){const S=q/E,A=S*e,K=c*(1-S*.6),ot=p*A,tt=.55+f*A,Z=w(S)+Math.abs(p)*.05*S;t.push(ot-f*K,tt+p*K,Z,ot+f*K,tt-p*K,Z-.01),n.push(0,S,1,S)}for(let q=0;q<E;q++){const S=v+q*2;i.push(S,S+1,S+3,S,S+3,S+2)}}const r=new Rt;return r.setAttribute("position",new mt(t,3)),r.setAttribute("uv",new mt(n,2)),r.setIndex(i),r.computeVertexNormals(),r}function Ps(o=2.4,e=26){const t=[],n=[],i=[],a=r=>[0,Math.sin(r*1.7)*o*.55,-r*o*.15-r*r*o*.55];for(let r=0;r<e;r++){const u=.15+r/e*.85,[l,p,f]=a(u);for(const c of[-1,1]){const v=.5*Math.sin(u*Math.PI)+.12,w=t.length/3,E=l+c*v,q=p-v*.35,S=f+v*.1;t.push(l,p,f,l,p+.04,f,E,q,S),n.push(.5,0,.5,.1,c>0?1:0,1),i.push(w,w+1,w+2)}}const s=new Rt;return s.setAttribute("position",new mt(t,3)),s.setAttribute("uv",new mt(n,2)),s.setIndex(i),s.computeVertexNormals(),s}const w0=new Gt,x0=new E0,b0=new co,y0=new ct,S0=new ct;function Pt(o,e,t,n,i,a,s,r,u){b0.set(i,a,s,"YXZ"),x0.setFromEuler(b0),y0.set(e,t,n),S0.set(r,r,r),w0.compose(y0,x0,S0),o.add(w0,u)}function Yt(o,e=0){return e===1?new J(T(o,.04,.075),T(o,.12,.2),T(o,.03,.055)):e===2?new J(T(o,.09,.15),T(o,.18,.27),T(o,.045,.08)):new J(T(o,.05,.11),T(o,.15,.27),T(o,.03,.065))}function Cs(o){return new J(T(o,.55,.78),T(o,.015,.05),T(o,.2,.36))}function As(o,e,t,n,i=[]){const a=new fe;a.name="foliage";const s=Qt(20261212),r=new Ut(Ee(),o.leaves),u=new Ut(Ee(.55),o.leaves),l=new Ut(Ee(.7),o.leaves),p=new Ut(g0(3),o.bracts),f=new Ut(g0(5),o.bracts,!1),c=new Ut(ks(),o.fronds),v=new Ut(Ps(),o.fronds),w=new Ut(m0(.16),o.fronds),E=new Ut(m0(.05,.2),o.leaves,!1),q=[],S=new pt,A=[],K=[],ot=[],tt=[],Z=[],it=Math.max(.3,t),y=(d,g,M,D,G,B,U,L,_=A)=>{const O=Math.hypot(D-d,G-g,B-M),V=new Kt(L,U,O,7,1,!0);V.translate(0,O/2,0);const H=new ct(D-d,G-g,B-M).normalize();V.applyQuaternion(new E0().setFromUnitVectors(new ct(0,1,0),H)),V.translate(d,g,M),_.push(V)},R=(d,g,M,D,G,B,U=r,L=.09,_)=>{const O=Math.round(G*it);for(let V=0;V<O;V++){const H=s()*2-1,X=s()*Math.PI*2,ut=D*(.75+.25*Math.cbrt(s())),ht=Math.sqrt(1-H*H)*Math.cos(X),bt=Math.sqrt(1-H*H)*Math.sin(X),zt=d+ht*ut,xt=g+H*ut*.85,jt=M+bt*ut;if(!(xt<.02))if(_&&s()<_.frac)Pt(_.sc,zt,xt,jt,s()*6,s()*6,s()*6,_.size*T(s,.7,1.3),_.col());else{const Wt=Math.atan2(ht,bt);Pt(U,zt,xt,jt,-Math.acos(Math.max(-1,Math.min(1,H)))+T(s,-.5,.5),Wt+T(s,-.6,.6),T(s,-.6,.6),L*T(s,.75,1.25),Yt(s,B))}}};for(const d of i)R(d.x,d.y,d.z,d.r,d.n,0,r,.075,d.flower==="red"?{col:()=>new J(.72,T(s,.01,.05),.03),frac:.18,sc:f,size:.03}:void 0);const P=e.beds;for(let d=0;d<P.length;d++){const g=P[d];if(g.width<.3)continue;const M=P[d-1];M&&M.lane===g.lane&&Math.hypot(M.x-g.x,M.z-g.z)<.9;const D=Math.floor(g.s/6.5)+(g.nx>0?100:0),G=Qt(D*7919+g.lane.length*31)(),B=g.width;{const U=Math.min(.42,B*.55),L=[new J(.85,.8,.72),new J(.75,.22,.42),new J(.45,.3,.75),new J(.9,.55,.08)][Math.floor(Qt(D*31+7)()*4)];B>.8&&d%3===1&&R(g.x,.45,g.z,Math.min(.5,B*.4),180,0,r,.08),R(g.x,.18,g.z,U,150,0,r,.07,{col:()=>L.clone().multiplyScalar(T(s,.8,1.1)),frac:.16,sc:f,size:.026})}if(G<.42){const U=.75+.35*Qt(D*13)(),L=new Te(.62,U,Math.min(B,.95)*.9);L.lookAt(new ct(g.nx,0,g.nz)),L.translate(g.x,U/2,g.z),q.push(L);const _=340;for(let O=0;O<_*it;O++){const V=s();let H=g.x+T(s,-.33,.33)*-g.nz+T(s,-.45,.45)*Math.min(B,.95)*g.nx,X=g.z+T(s,-.33,.33)*g.nx+T(s,-.45,.45)*Math.min(B,.95)*g.nz,ut=T(s,.05,U);V<.35?ut=U+T(s,-.02,.04):(H-=g.nx*Math.min(B,.95)*.45*(V<.7?1:0),X-=g.nz*Math.min(B,.95)*.45*(V<.7?1:0)),Pt(u,H,ut,X,T(s,-1.5,1.5),s()*6.3,T(s,-1,1),.065*T(s,.8,1.2),Yt(s,1))}}else if(G<.62){if(d%2===0){const U=Math.min(.55,B*.55),L=G<.52;R(g.x,U*.95,g.z,U,160,0,r,.07,L?{col:()=>new J(T(s,.3,.4),T(s,.45,.55),T(s,.75,.9)),frac:.22,sc:f,size:.018}:{col:()=>new J(.75,T(s,.02,.06),.04),frac:.08,sc:f,size:.025})}}else if(G<.8){if(d%2===0){const U=Math.round(16*it);for(let L=0;L<U;L++){const _=s()*Math.PI*2,O=T(s,.3,1.1);Pt(l,g.x+T(s,-.2,.2),T(s,.05,.3),g.z+T(s,-.2,.2),-O,_,0,T(s,.22,.38),Yt(s,0))}}}else if(G<.88&&d%6===0&&B>.6){for(let U=0;U<3;U++){const L=U/3*Math.PI*2+s(),_=T(s,.38,.5);R(g.x+Math.cos(L)*.22,_*.95+T(s,0,.25),g.z+Math.sin(L)*.22,_,200,0,r,.075,{col:()=>new J(.9,.86,.78),frac:.05,sc:f,size:.02})}tt.push({x:g.x,z:g.z,r:.35})}else R(g.x,.18,g.z,.3,90,0,r,.07)}for(const d of e.climbers){const g=d.q[0]-d.p[0],M=d.q[1]-d.p[1],D=Math.hypot(g,M);if(D<1)continue;const G=g/D,B=M/D,U=Math.max(1,Math.floor(D/3.2));for(let L=0;L<U;L++){if(s()>.8)continue;const _=(L+.5)*(D/U)+T(s,-.6,.6),O=T(s,1.4,2.6),V=d.p[0]+G*_+d.n[0]*.12,H=d.p[1]+B*_+d.n[1]*.12;if(n(V,H,.05))continue;const X=Math.max(0,d.top-2.6);y(V,X,H,V+d.n[0]*.05,d.top*.8,H+d.n[1]*.05,.05,.03);for(let ht=0;ht<3;ht++)y(V,X+.3,H,V+G*T(s,-.9,.9)+d.n[0]*.08,d.top-T(s,.1,.6),H+B*T(s,-.9,.9)+d.n[1]*.08,.025,.012);const ut=Math.round(O*34*it);for(let ht=0;ht<ut;ht++){const bt=T(s,-.5,.5)*O,zt=Math.pow(s(),.7),xt=d.top+.2-zt*Math.min(2.4,d.top*.85)*(.55+.45*Math.cos(bt*1.4));if(xt<.25)continue;const jt=.08+T(s,0,.3)*(1-zt*.6)+(xt>d.top-.25?T(s,-.35,.05):0),Wt=T(s,.1,.2),Se=s(),Jt=Math.round(T(s,8,18)),ae=Cs(s);Se<.25&&ae.setRGB(T(s,.42,.55),T(s,.01,.03),T(s,.08,.14));for(let ie=0;ie<Jt+8;ie++){const pe=T(s,-1,1)*Wt,de=T(s,-1,.6)*Wt,ve=T(s,-.4,1)*Wt,z=d.p[0]+G*(_+bt+pe)+d.n[0]*(jt+ve),N=xt+de,Q=d.p[1]+B*(_+bt+pe)+d.n[1]*(jt+ve);if(!(N<.15)&&!(n(z,Q,-.05)&&N<2))if(ie<Jt){const ft=ae.clone().multiplyScalar(T(s,.8,1.15));Pt(p,z,N,Q,s()*6,s()*6,s()*6,T(s,.035,.055),ft)}else Pt(r,z,N,Q,s()*6,s()*6,s()*6,T(s,.08,.12),Yt(s,1))}}for(const ht of[1.2,2,2.8]){if(ht>d.top-.15||ht<X+.3)continue;const bt=d.p[0]+G*_+d.n[0]*.035,zt=d.p[1]+B*_+d.n[1]*.035;S.obox(bt,zt,G,B,O+.4,.008,ht-.004,ht+.004)}Z.push({x:V,z:H,kind:"cicada"})}}const h=(d,g,M,D,G)=>{if(n(d,g,.3))return;y(d,0,g,d+T(s,-.2,.2),M*.55,g+T(s,-.2,.2),.16,.1);const B=G?5:4;for(let U=0;U<B;U++){const L=U/B*Math.PI*2+s(),_=D*.5,O=d+Math.cos(L)*_,V=g+Math.sin(L)*_,H=M*.72+T(s,-.3,.4);y(d,M*.5,g,O,H,V,.08,.04),R(O,H+.2,V,D*.45,260,0,r,.11)}R(d,M*.85,g,D*.5,240,0,r,.11),tt.push({x:d,z:g,r:.3}),Z.push({x:d,z:g,kind:"cicada"})},m=(d,g,M)=>{y(d,0,g,d+T(s,-.4,.4),M,g+T(s,-.4,.4),.26,.2,K);const D=18;for(let G=0;G<D;G++)Pt(v,d,M,g,T(s,-.2,.5),G/D*Math.PI*2+s()*.3,0,T(s,.9,1.2),Yt(s,2));tt.push({x:d,z:g,r:.35})},b=(d,g,M)=>{y(d,0,g,d,M*.3,g,.12,.1);const D=new Kt(.06,.5,M-.7,10,6),G=D.getAttribute("position");for(let U=0;U<G.count;U++){const L=G.getY(U)/(M-.7)+.5,_=Math.sin(Math.min(1,(1-L)*1.25)*Math.PI*.5)*.5+.04,O=Math.atan2(G.getZ(U),G.getX(U)),V=_*(.9+.15*Math.sin(O*5+L*9));G.setXYZ(U,Math.cos(O)*V,G.getY(U),Math.sin(O)*V)}D.computeVertexNormals(),D.translate(d,.7+(M-.7)/2,g),q.push(D);const B=Math.round(1700*it);for(let U=0;U<B;U++){const L=s(),_=.6+L*(M-.6),O=.55*Math.sin(Math.min(1,(1-L)*1.25)*Math.PI*.5)*(.85+.25*s())+.05,V=s()*Math.PI*2;Pt(u,d+Math.cos(V)*O,_,g+Math.sin(V)*O,T(s,-1.2,0),V+Math.PI/2,T(s,-.5,.5),T(s,.13,.18),Yt(s,1))}};h(-149.3,37,4.6,2.6,!0),h(-147.2,42.8,4.2,2.4,!0),h(-168.46,11.2,6,3.4,!1),h(-163,15.9,5.2,3,!1),h(-175.35,7,4.4,3,!0),h(-157.2,61.8,4,2.2,!0),h(-139,47,5,3,!1),h(-166.5,79.7,4.2,2.4,!0);for(const[d,g,M]of[[-188.4,75.6,9],[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])m(d,g,M);for(const[d,g,M]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])b(d,g,M);const x=(d,g,M)=>{for(let G=0;G<34;G++){const B=G/34,U=.15+B*1.15,L=new J(T(s,.1,.14),T(s,.2,.25),T(s,.15,.19));Pt(w,d,.04,g,-U,G*2.399+s()*.2,0,M*(1.05-B*.45)*T(s,.9,1.1),L)}tt.push({x:d,z:g,r:.35*M+.2})},k=(d,g)=>{for(let M=0;M<12;M++){const D=s()*6.3,G=T(s,.1,.6);y(d,0,g,d+Math.sin(D)*Math.sin(G)*.5,Math.cos(G)*.5,g+Math.cos(D)*Math.sin(G)*.5,.012,.01),Pt(w,d+Math.sin(D)*Math.sin(G)*.5,Math.cos(G)*.5,g+Math.cos(D)*Math.sin(G)*.5,-G-.2,D,T(s,-.3,.3),T(s,.5,.75),Yt(s,0))}for(let M=0;M<4;M++)Pt(f,d+T(s,-.25,.25),T(s,.85,1.1),g+T(s,-.25,.25),0,s()*6,1.4,.06,new J(.8,.28,.03));tt.push({x:d,z:g,r:.4})};m(-169.9,11.6,5.4),m(-169.7,28.4,4.3),k(-178.87,27.6),k(-172.2,28.4),x(-178,28.1,.75),x(-183.1,12.5,.9),x(-169.4,12.2,.7);const F=(d,g,M,D,G,B)=>{const U=Math.hypot(M-d,D-g),L=(M-d)/U,_=(D-g)/U,O=new Te(U,G-.08,B-.1);O.rotateY(-Math.atan2(_,L)),O.translate((d+M)/2,(G-.08)/2,(g+D)/2),q.push(O);const V=Math.round(U*B*260*it);for(let H=0;H<V;H++){const X=T(s,0,U),ut=s();let ht=T(s,-.5,.5)*B,bt=T(s,.05,G);ut<.4?bt=G+T(s,-.04,.02):ht=(ut<.7?-.5:.5)*B+T(s,-.03,.03),Pt(u,d+L*X-_*ht,bt,g+_*X+L*ht,T(s,-1.5,1.5),s()*6.3,T(s,-1,1),.07*T(s,.8,1.2),Yt(s,1))}for(let H=.3;H<U;H+=.6)tt.push({x:d+L*H,z:g+_*H,r:B*.5+.05})};F(W.x0+.6,W.z1-.55,W.x1-2.2,W.z1-.55,.85,.7),F(W.x0+.5,W.z0+.8,W.x0+.5,W.z1-2.6,.95,.7),F(W.x0+1.2,W.z0+.5,W.x1-3,W.z0+.5,.8,.6);{const d=Math.round(9e3*it);for(let g=0;g<d;g++){const M=T(s,W.x0+.9,W.x1-.3),D=T(s,W.z0+.9,W.z1-1);if(M>Bt.x0-.9&&M<Bt.x1+.9&&D>Bt.z0-.9&&D<Bt.z1+.9)continue;const G=new J(T(s,.05,.1),T(s,.12,.2),T(s,.025,.045));Pt(E,M,0,D,T(s,-.35,.35),s()*6.3,T(s,-.3,.3),T(s,.06,.11),G)}}const I=[r.build("leaves"),u.build("hedge-leaves"),l.build("big-leaves"),p.build("bougainvillea"),f.build("flowers"),c.build("fan-palms"),v.build("feather-palms"),w.build("blades"),E.build("lawn-tufts")];if(S.vertexCount){const d=new lt(S.build(),o.ironBlack);d.castShadow=!0,d.receiveShadow=!0,a.add(d)}for(const d of I)d&&a.add(d);const j=(d,g,M)=>{if(!d.length)return;const D=be(d),G=new lt(D,g);G.castShadow=!0,G.receiveShadow=!0,G.name=M,a.add(G)};return j(A,o.bark,"trunks"),j(K,o.palmBark,"palm-trunks"),j(ot,o.foliageCore,"hedge-cores"),j(q,o.foliageCore,"foliage-cores"),{group:a,obstacles:tt,emitters:Z}}function be(o){const e=[],t=[],n=[],i=[];for(const s of o){const r=(s.index,s),u=e.length/3,l=r.getAttribute("position"),p=r.getAttribute("normal"),f=r.getAttribute("uv");for(let c=0;c<l.count;c++)e.push(l.getX(c),l.getY(c),l.getZ(c)),p?t.push(p.getX(c),p.getY(c),p.getZ(c)):t.push(0,1,0),f?n.push(f.getX(c),f.getY(c)):n.push(0,0);if(r.index)for(let c=0;c<r.index.count;c++)i.push(r.index.getX(c)+u);else for(let c=0;c<l.count;c++)i.push(u+c);s.dispose()}const a=new Rt;return a.setAttribute("position",new mt(e,3)),a.setAttribute("normal",new mt(t,3)),a.setAttribute("uv",new mt(n,2)),a.setIndex(e.length/3>65535?new F0(i,1):new L0(i,1)),a.computeBoundingSphere(),a}let It=[];function Ge(o,e,t,n,i=28){const a=new q0(o.map(([s,r])=>new Dt(s,r)),i);return a.translate(e,t,n),a}function Ie(o,e,t=0){for(const n of Tt)if(ne(n,o,e).d<=n.hw+t)return!0;for(const n of Mt)if(kt(n,o,e,t))return!0;return o>W.x0-t&&o<W.x1+t&&e>W.z0-t&&e<W.z1+t}function Ts(){const o=[];for(const t of Tt)for(const n of ls(t,t.front))o.push([Ft(n)]);o.push([Ft(ge(rt,-2.6,Nt+.01,-et-.3,et+.3))]),o.push([Ft(ge(rt,vt.a0,vt.a1,-2.3,vt.hw))]),o.push([Ft(ge(rt,yt.a0-.01,yt.a1+.3,-1.7-.32,yt.hw+.32))]),o.push([Ft(ge(rt,yt.a1+.3,yt.a1+16,-3.2,3.2))]),o.push([Ft(ge(St,-1,Ct+.01,-dt-.3,dt+.3))]),o.push([Ft([[W.x0,W.z0],[W.x1,W.z0],[W.x1,W.z1],[W.x0,W.z1]])]);const e=[];for(let t=0;t<20;t++)e.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return o.push([Ft(e)]),o}function Ft(o){const e=o.map(i=>[i[0],i[1]]),t=e[0],n=e[e.length-1];return(t[0]!==n[0]||t[1]!==n[1])&&e.push([t[0],t[1]]),e}function Ds(o,e,t){for(const n of o){if(!De(e,t,n[0]))continue;let i=!1;for(let a=1;a<n.length;a++)De(e,t,n[a])&&(i=!0);if(!i)return!0}return!1}function $t(o){return(e,t,n,i,a,s,r)=>{const u=(t+n)/2,l=(i+a)/2,p=o.p[0]+o.d[0]*u+o.n[0]*l,f=o.p[1]+o.d[1]*u+o.n[1]*l;e.obox(p,f,o.d[0],o.d[1],Math.abs(n-t),Math.abs(a-i),s,r)}}function Rs(o,e,t,n,i,a){const s=(v,w)=>[e.p[0]+e.d[0]*v+e.n[0]*w,e.p[1]+e.d[1]*v+e.n[1]*w],r=s(t,.02),u=s(n,.02),l=s(n,a),p=s(t,a),f=i-a*.38;o.awning.quad([r[0],i,r[1]],[p[0],f,p[1]],[l[0],f,l[1]],[u[0],i,u[1]]),o.awning.quad([p[0],f,p[1]],[p[0],f-.2,p[1]],[l[0],f-.2,l[1]],[l[0],f,l[1]]);const c=$t(e);for(const v of[t+.05,n-.05])c(o.ironB,v-.01,v+.01,0,a,f-.02,f)}function Fs(o,e,t,n,i){const a=$t(e),s=i/2;se(o,a,t,.85,n+.1,n+2.15),a(o.timberDark,t-s,t+s,0,.95,n-.12,n);for(const w of[t-s+.1,t,t+s-.1])a(o.timberDark,w-.05,w+.05,0,.85,n-.3,n-.12);a(o.timber,t-s,t+s,.88,.95,n+.95,n+1);for(let w=t-s+.04;w<=t+s-.03;w+=.12)a(o.ironB,w-.009,w+.009,.9,.92,n,n+.95);for(const w of[-1,1]){a(o.timber,t+w*s-.035,t+w*s+.035,0,.95,n+.95,n+1);for(let E=.08;E<.9;E+=.12)a(o.ironB,t+w*s-.009,t+w*s+.009,E-.009,E+.009,n,n+.95)}const r=(w,E)=>[e.p[0]+e.d[0]*w+e.n[0]*E,e.p[1]+e.d[1]*w+e.n[1]*E],u=n+2.55,l=r(t-s-.15,0),p=r(t+s+.15,0),f=r(t+s+.15,1.15),c=r(t-s-.15,1.15),v=Math.hypot(1.15,.42);o.roof.quadUV([c[0],u-.42,c[1]],[f[0],u-.42,f[1]],[p[0],u,p[1]],[l[0],u,l[1]],[0,0],[i+.3,0],[i+.3,v],[0,v]),o.soffit.quad([l[0],u-.05,l[1]],[p[0],u-.05,p[1]],[f[0],u-.46,f[1]],[c[0],u-.46,c[1]]),a(o.terra,t-s-.15,t+s+.15,1.08,1.15,u-.5,u-.42);for(const w of[-1,1])a(o.timberDark,t+w*(s+.05)-.05,t+w*(s+.05)+.05,0,1.05,u-.5,u-.42),a(o.timberDark,t+w*(s+.05)-.04,t+w*(s+.05)+.04,0,.08,u-1.1,u-.42)}function M0(o,e,t,n,i,a,s,r){const u=-i,l=n,p=(S,A)=>[e+n*S+u*A,t+i*S+l*A],f=.5,c=.13;for(const[S,A]of[[-c,-c],[c,-c],[c,c],[-c,c]]){const[K,ot]=p(S,A);o.ironB.obox(K,ot,n,i,.022,.022,a,a+f)}o.ironB.obox(e,t,n,i,.29,.29,a-.012,a+.012),o.ironB.obox(e,t,n,i,.29,.29,a+f-.012,a+f+.012);const v=a+f+.012;It.push(Ge([[0,0],[.205,0],[.212,.012],[.2,.026],[.165,.05],[.12,.085],[.082,.122],[.055,.155],[.04,.18],[.034,.2],[.042,.215],[.046,.23],[.036,.245],[0,.25]],e,v,t));const w=new G0(.03,16,12);w.translate(e,v+.275,t),It.push(w);const E=new _e(.028,.006,8,20);E.rotateY(Math.atan2(i,n)),E.translate(e,v+.33,t),It.push(E);let q=0;for(let S=v+.37;S<s-.07;S+=.042){const A=new _e(.019,.0045,6,14);A.scale(.7,1.25,1),A.rotateY(q++%2?Math.atan2(i,n):Math.atan2(i,n)+Math.PI/2),A.translate(e,S,t),It.push(A)}It.push(Ge([[0,-.06],[.03,-.058],[.055,-.045],[.075,-.02],[.085,0],[0,0]],e,s,t)),It.push(Ge([[0,-.11],[.012,-.1],[.022,-.075],[.06,-.045],[.15,-.015],[.19,-.005],[.19,0],[0,0]],e,a-.012,t));for(const S of[a+f*.5])for(const A of[-1,1]){const[K,ot]=p(A*c,0);o.ironB.obox(K,ot,n,i,.012,c*2,S-.006,S+.006);const[tt,Z]=p(0,A*c);o.ironB.obox(tt,Z,n,i,c*2,.012,S-.006,S+.006)}o.pane.obox(e,t,n,i,c*2-.01,c*2-.01,a+.005,a+f-.005),o.ironB.obox(e,t,n,i,.035,.035,a+f*.62,a+f-.01),r.push({x:e,y:a+f*.52,z:t})}function z0(o,e,t,n,i,a,s,r){const u=[e.d[0]*Math.cos(s)*r+e.n[0]*Math.sin(s),e.d[1]*Math.cos(s)*r+e.n[1]*Math.sin(s)],l=e.p[0]+e.d[0]*t+e.n[0]*.03,p=e.p[1]+e.d[1]*t+e.n[1]*.03,f=l+u[0]*(n/2),c=p+u[1]*(n/2),v=[u[0]*r,u[1]*r];o.timber.obox(f,c,v[0],v[1],n,.035,i,i+.06),o.timber.obox(f,c,v[0],v[1],n,.035,a-.06,a);for(const w of[-1,1])o.timber.obox(f+u[0]*w*(n/2-.025),c+u[1]*w*(n/2-.025),v[0],v[1],.05,.035,i,a);for(let w=i+.08;w<a-.08;w+=.055)o.timber.obox(f,c,v[0],v[1],n-.08,.026,w,w+.035)}function ue(o,e,t,n,i,a,s){e(o.timber,t,t+.05,s,s+.035,i,a),e(o.timber,n-.05,n,s,s+.035,i,a),e(o.timber,t,n,s,s+.035,i,i+.06),e(o.timber,t,n,s,s+.035,a-.06,a);for(let u=i+.08;u<a-.08;u+=.055)e(o.timber,t+.04,n-.04,s+.005,s+.035-.004,u,u+.035)}function k0(o,e,t,n,i,a,s){const r=n/2+.06,u=.016;for(let l=t-r+.05;l<=t+r-.04;l+=.105)e(o.ironG,l-u/2,l+u/2,s-u,s,i-.02,a+.02);for(const l of[i+.05,(i+a)/2,a-.05])e(o.ironG,t-r,t+r,s-u*1.4,s+.004,l-.012,l+.012),e(o.ironG,t-r-.01,t-r+.01,.01,s,l-.01,l+.01),e(o.ironG,t+r-.01,t+r+.01,.01,s,l-.01,l+.01);for(let l=i+.2;l<a-.1;l+=.3)e(o.ironG,t-r-.008,t-r+.008,.02,s,l-.008,l+.008),e(o.ironG,t+r-.008,t+r+.008,.02,s,l-.008,l+.008);e(o.painted,t-r-.08,t+r+.08,0,s+.07,a+.03,a+.1),e(o.painted,t-r-.04,t+r+.04,0,s+.04,a+.1,a+.15),e(o.terra,t-r-.05,t+r+.05,0,s+.05,i-.1,i-.03)}function se(o,e,t,n,i,a){const s=n/2,r=.17;e(o.glass,t-s,t+s,-.02,.006,i,a),e(o.painted,t-s-.12,t-s,0,r,i-.02,a+.12),e(o.painted,t+s,t+s+.12,0,r,i-.02,a+.12),e(o.painted,t-s-.12,t+s+.12,0,r,a,a+.12),e(o.painted,t-s-.17,t+s+.17,0,r-.03,a+.12,a+.17),e(o.timberDark,t-.02,t+.02,0,.02,i,a),e(o.timberDark,t-s,t+s,0,.02,i+(a-i)*.62,i+(a-i)*.62+.04),e(o.terra,t-s-.14,t+s+.14,0,r+.07,i-.06,i),e(o.painted,t-s-.1,t+s+.1,0,r-.02,i-.11,i-.06)}function Ne(o,e,t,n,i){const a=n/2,s=2.12,r=i()<.7?o.timber:o.timberDark;e(r,t-a,t+a,-.04,0,0,s);const u=n>1.15?2:1,l=n/u;for(let p=0;p<u;p++){const f=t-a+p*l;for(let c=0;c<3;c++){const v=.18+c*.64;e(r,f+.09,f+l-.09,0,.022,v,v+.52)}e(o.ironB,f+l*(p===0?.85:.15)-.015,f+l*(p===0?.85:.15)+.015,0,.06,1,1.06)}e(o.timberDark,t-a-.09,t-a,-.04,.1,0,s+.09),e(o.timberDark,t+a,t+a+.09,-.04,.1,0,s+.09),e(o.timberDark,t-a-.09,t+a+.09,-.04,.1,s,s+.09),e(o.painted,t-a-.24,t-a-.09,0,.2,0,s+.24),e(o.painted,t+a+.09,t+a+.24,0,.2,0,s+.24),e(o.painted,t-a-.24,t+a+.24,0,.2,s+.09,s+.24),e(o.terra,t-a-.05,t+a+.05,0,.34,0,.11),e(o.ceramic,t+a+.32,t+a+.54,0,.015,1.55,1.72)}function Ls(o,e,t,n){e(o.painted,t-.13,t+.13,0,.03,n-.08,n+.08);for(let i=-2;i<=2;i++)e(o.ironB,t-.1,t+.1,0,.035,n+i*.028-.006,n+i*.028+.006)}function P0(o,e,t,n){e(o.painted,t-.045,t+.045,.04,.13,.12,n-.15);for(let i=.6;i<n-.3;i+=1.2)e(o.ironB,t-.06,t+.06,0,.05,i,i+.03);e(o.painted,t-.05,t+.12,.04,.16,0,.14),e(o.painted,t-.11,t+.11,0,.2,n-.22,n-.12)}function Es(o,e,t,n){se(o,e,t,.85,n+.1,n+2.15),e(o.painted,t-.85,t+.85,0,.55,n-.1,n),e(o.ironB,t-.85,t+.85,.5,.54,n+.92,n+.96);for(let i=t-.82;i<=t+.83;i+=.11)e(o.ironB,i-.007,i+.007,.515,.53,n,n+.93);e(o.ironB,t-.86,t-.84,0,.54,n+.92,n+.96),e(o.ironB,t+.84,t+.86,0,.54,n+.92,n+.96)}function Gs(o,e,t,n,i,a){e(o.ironB,t-.015,t+.015,0,.26,n+.33,n+.36),e(o.ironB,t-.04,t+.04,0,.02,n+.2,n+.42),e(o.lantern,t-.07,t+.07,.17,.31,n,n+.28),e(o.ironB,t-.095,t+.095,.145,.335,n+.28,n+.33),e(o.ironB,t-.05,t+.05,.19,.29,n+.33,n+.38),e(o.ironB,t-.08,t+.08,.16,.32,n-.04,n);const s=a.p[0]+a.d[0]*t+a.n[0]*.24,r=a.p[1]+a.d[1]*t+a.n[1]*.24;i.push({x:s,y:n+.14,z:r,hanging:!1})}function qs(o,e,t,n){const i=$t(e),a=e.len;if(a<1.4)return;const s=Math.max(1,Math.floor((a-.6)/2.5)),r=a/s,u=e.H>4.5;for(let l=0;l<s;l++){const p=r*(l+.5),f=t();if(f<.42?(se(o,i,p,.95,.85,1.95),t()<.6&&(ue(o,i,p-.46,p-.01,.86,1.94,.008),ue(o,i,p+.01,p+.46,.86,1.94,.008)),k0(o,i,p,.95,.85,1.95,.26),t()<.5&&Ls(o,i,p+.85,.32)):f<.62?Ne(o,i,p,t()<.5?1:1.4,t):f<.78&&(se(o,i,p,.6,1.25,1.85),k0(o,i,p,.6,1.25,1.85,.12)),e.kind==="pool"&&f<.78&&t()<.6&&Rs(o,e,p-Math.min(1,r*.42),p+Math.min(1,r*.42),2.45,1.15),u&&e.kind==="pool"&&t()<.5)Fs(o,e,p,3.3,Math.min(1.9,r*.8));else if(u){const c=t();if(c<.55){se(o,i,p,.9,3.55,4.85);const v=C0(t)*1.3+.15,w=C0(t)*1.3+.15;z0(o,e,p-.58,.46,3.55,4.85,Math.PI-v,1),z0(o,e,p+.58,.46,3.55,4.85,w,1)}else c<.75?Es(o,i,p,3.3):c<.85&&(se(o,i,p,.9,3.55,4.85),ue(o,i,p-.46,p-.01,3.56,4.84,.06),ue(o,i,p+.01,p+.46,3.56,4.84,.06))}l%3===1&&t()<.7&&Gs(o,i,Math.min(a-.3,p+r*.5),2.25,n,e)}a>3&&t()<.75&&P0(o,i,.25,e.H),a>7&&t()<.5&&P0(o,i,a-.25,e.H)}function C0(o){return o()}function _s(o,e){const t=$t(e);t(o.stucco,-.02,e.len+.02,-.22,0,e.H,e.H+.55),t(o.painted,-.04,e.len+.04,-.25,.04,e.H+.55,e.H+.62)}function Ce(o,e){const a=e.H-.06,s=(v,w)=>[e.p[0]+e.d[0]*v+e.n[0]*w,e.p[1]+e.d[1]*v+e.n[1]*w],r=s(-.05,.45),u=s(e.len+.05,.45),l=s(e.len+.05,-.95),p=s(-.05,-.95),f=Math.hypot(.45+.95,.36);o.roof.quadUV([r[0],a,r[1]],[u[0],a,u[1]],[l[0],a+.36,l[1]],[p[0],a+.36,p[1]],[0,0],[e.len+.1,0],[e.len+.1,f],[0,f]),o.soffit.quad([u[0],a-.04,u[1]],[r[0],a-.04,r[1]],[p[0],a+.36-.04,p[1]],[l[0],a+.36-.04,l[1]]);{const v=$t(e);v(o.stucco,-.05,e.len+.05,-.95-.16,-.95+.02,e.H-.1,a+.36+.06),v(o.painted,-.07,e.len+.07,-.95-.2,-.95+.06,a+.36+.06,a+.36+.12);for(const w of[-.05,e.len+.05]){const E=s(w,.45),q=s(w,-.95);o.stucco.quad([E[0],a-.04,E[1]],[q[0],a-.04,q[1]],[q[0],a+.36-.03,q[1]],[E[0],a-.03,E[1]]),o.stucco.quad([E[0],a-.03,E[1]],[q[0],a+.36-.03,q[1]],[q[0],a-.04,q[1]],[E[0],a-.04,E[1]])}}$t(e)(o.terra,-.05,e.len+.05,.45-.06,.45,a-.12,a)}function ce(o,e,t,n,i,a,s,r){const u=new lo;u.moveTo(-t,n),u.lineTo(-a,n),u.lineTo(-a,s),u.absarc(0,s,a,Math.PI,0,!0),u.lineTo(a,n),u.lineTo(t,n),u.lineTo(t,i),u.lineTo(-t,i),u.lineTo(-t,n);const l=new uo(u,{depth:r,bevelEnabled:!1,curveSegments:28}),[p,f]=st(o,e,0),c=new Gt().makeBasis(new ct(o.az,0,-o.ax),new ct(0,1,0),new ct(o.ax,0,o.az));return c.setPosition(p,0,f),l.applyMatrix4(c),l}function nt(o,e,t,n,i,a,s,r){const[u,l]=st(e,(t+n)/2,(i+a)/2);o.obox(u,l,e.ax,e.az,n-t,a-i,s,r)}function Us(o){const e=new fe;e.name="architecture";const t={stucco:new pt,painted:new pt,glass:new pt,timber:new pt,timberDark:new pt,ironG:new pt,ironB:new pt,terra:new pt,roof:new pt,lantern:new pt,ceramic:new pt,rubber:new pt,soffit:new pt,pane:new pt,awning:new pt},n=[],i=[],a=[],s=[],r=[];It=[];const u=Ts(),l=d0.filter(h=>!h.passage||h.passage==="Calle Elena covered walkway").map(h=>[Ft(h.ring),...h.holes.map(Ft)]);let p=[];try{p=e0.difference(e0.union(l[0],...l.slice(1)),...u)}catch(h){console.warn("pilot: clipping failed",h),p=l.map(m=>m)}const f=(h,m)=>{for(const b of d0)if(De(h,m,b.ring)){const x=Pe(b.id)/4294967296;return b.floors>=2?5.75+x*.5:b.floors===1?3.15+x*.3:2.6}return 5.9};for(const h of p){const m=h[0];if(Math.abs(c0(m))<1.5)continue;let b=0,x=0;for(const j of m)b+=j[0],x+=j[1];b/=m.length,x/=m.length;let k=f(b,x);if(!De(b,x,m)){const j=m[0],d=m[1];k=f((j[0]+d[0])/2+.01,(j[1]+d[1])/2+.01)}t.stucco.seed=Pe(String(b.toFixed(1)))%997/997;const F=Qt(Pe(b.toFixed(1)+"/"+x.toFixed(1)))()<.62,I=h.map((j,d)=>{const g=j.slice(0,-1),M=c0(g);return(d===0?M>0:M<0)?g:g.slice().reverse()});for(const j of I)for(let d=0;d<j.length;d++){const g=j[d],M=j[(d+1)%j.length],D=M[0]-g[0],G=M[1]-g[1],B=Math.hypot(D,G);if(B<.05)continue;const U=[D/B,G/B],L=[U[1],-U[0]];t.stucco.quad([M[0],-.02,M[1]],[g[0],-.02,g[1]],[g[0],k,g[1]],[M[0],k,M[1]],0,-.02);const _=(g[0]+M[0])/2+L[0]*.5,O=(g[1]+M[1])/2+L[1]*.5;let V="back";for(const X of Tt)ne(X,_,O).d<X.front+.6&&(V="lane");_>W.x0&&_<W.x1&&O>W.z0&&O<W.z1&&(V="pool");{const X=Et[0]-_,ut=Et[1]-O,ht=Math.hypot(X,ut);V==="back"&&ht<30&&(X*L[0]+ut*L[1])/ht>.55&&B>2.5&&(V="pool")}(kt(Mt[0],_,O,.6)||kt(Mt[1],_,O,.8)||kt(Mt[3],_,O,.8))&&(V="back");const H={p:g,d:U,n:L,len:B,H:k,kind:V};if(V==="lane"||V==="pool"){const X=Qt(Pe(g[0].toFixed(2)+","+g[1].toFixed(2)));qs(t,H,X,i),X()<.35&&B>2&&a.push({p:g,q:M,n:L,top:Math.min(k,3.2)})}d<0||j!==I[0]||(F||V==="lane"||V==="pool"?B>.8&&Ce(t,H):B>.3&&_s(t,H))}try{t.painted.horizontal(I[0],k,!0,void 0,I.slice(1))}catch{}}const c=rt,v=6.15,w=Nt;nt(t.stucco,c,0,w,-et-.3,-et,0,v),nt(t.stucco,c,0,w,et,et+.3,0,v),nt(t.painted,c,0,w,-et,et,At,At+.25),nt(t.stucco,c,0,w,-et-.3,et+.3,v-.2,v);for(const h of[-et,et-.07])nt(t.painted,c,0,w,h,h+.07,At-.08,At);for(let h=1.5;h<w;h+=2.2)nt(t.timberDark,c,h,h+.14,-et,et,At-.16,At);nt(t.terra,c,1,vt.a1,-et,.12,0,Y-.001),nt(t.terra,c,1.65,vt.a1,.12,et,0,Y-.001),nt(t.terra,c,vt.a0,vt.a1,-2.3,vt.hw,0,Y-.001);const E=Y/3;for(let h=0;h<2;h++){const m=h*.5;nt(t.painted,c,m,m+.5,-et,.12,0,(h+1)*E-.03),nt(t.terra,c,m+.04,m+.5,-et,.12,(h+1)*E-.03,(h+1)*E),nt(t.painted,c,m,m+.04,-et,.12,(h+1)*E-.03,(h+1)*E+.004)}nt(t.painted,c,1,1.04,-et,.12,Y-.03,Y+.004);{const m=et,b=st(c,0,.12),x=st(c,0,m),k=st(c,1.65,.12),F=st(c,1.65,m);t.rubber.quad([b[0],.005,b[1]],[x[0],.005,x[1]],[F[0],Y,F[1]],[k[0],Y,k[1]]),t.painted.quad([b[0],0,b[1]],[k[0],0,k[1]],[k[0],Y,k[1]],[b[0],.005,b[1]])}const q=[];q.push(ce(c,-.3,et+.3,0,v,et-.05,2.25,.3)),q.push(ce(c,w-.3,et+.3,Y-.01,v,1.15,Y+1.95,.32));for(const[h,m]of[[w-.36,w-.3],[w+.02,w+.08]])for(const b of[-1,1])nt(t.painted,c,h,m,b*1.15,b*et,Y+1.88,Y+1.98);for(const h of[-1,1])nt(t.painted,c,w-.36,w+.08,h*1.15-.04,h*1.15+.04,Y+1.88,Y+1.98);for(const h of[-1,1])nt(t.painted,c,-.36,-.28,h*(et-.05),h*(et+.3),2.18,2.28);const S=vt;nt(t.stucco,c,S.a0,S.a1+.3,-2.3-.3,-2.3,0,3.4),nt(t.stucco,c,S.a0,S.a1+.3,S.hw,S.hw+.3,0,3.4);for(const[h,m]of[[-2.3,"36"],[S.hw,"34"]]){const b=Math.sign(h),x=(S.a0+S.a1)/2+.2;nt(t.timberDark,c,x-.55,x+.55,h-b*.03,h,Y,Y+1.95);for(let F=-.5;F<=.51;F+=.1)nt(t.ironB,c,x+F-.008,x+F+.008,h-b*.075,h-b*.055,Y,Y+1.95);nt(t.ironB,c,x-.55,x+.55,h-b*.085,h-b*.045,Y+1.9,Y+1.96),nt(t.ironB,c,x-.55,x+.55,h-b*.085,h-b*.045,Y+.95,Y+.99),nt(t.painted,c,x-.72,x+.72,h-b*.12,h,Y+1.95,Y+2.1);const k=st(c,x+.75,h-b*.02);r.push({x:k[0],y:Y+1.6,z:k[1],nx:-c.cx*b,nz:-c.cz*b,text:m,w:.2})}const A=yt,K=Y+2.25;for(const h of[-1,1]){nt(t.stucco,c,A.a0,A.a1+.3,h*A.hw,h*(A.hw+.3),0,K),nt(t.painted,c,A.a0,A.a1+.3,h*(A.hw-.04),h*(A.hw+.34),K,K+.07),nt(t.painted,c,A.a0+.3,A.a1-.3,h*A.path,h*(A.path+.1),Y,Y+.16);const m=st(c,h>0?A.a0+.4:A.a1-.4,h*A.hw),b=st(c,h>0?A.a1-.4:A.a0+.4,h*A.hw);a.push({p:m,q:b,n:[-c.cx*h,-c.cz*h],top:K+.05});for(let x=A.a0+.6;x<A.a1-.4;x+=.6){const[k,F]=st(c,x,h*(A.path+A.hw)/2+h*.05);s.push({x:k,z:F,nx:c.cx*h,nz:c.cz*h,width:A.hw-A.path-.12,lane:"garden",s:x})}}nt(t.terra,c,A.a0,A.a1+.3,-1.7,A.hw,0,Y-.001),q.push(ce(c,A.a1+.3,A.hw+.3,0,K+.35,.62,Y+1.75,.3)),nt(t.timberDark,c,A.a1+.42,A.a1+.47,-.65,.65,Y,Y+2.4),nt(t.painted,c,A.a1+.27,A.a1+.64,-1.7-.34,A.hw+.34,K+.35,K+.42);const ot=Y+2.55,tt=A.a1-1;for(let h=A.a0+.9;h<=tt;h+=2.6)for(const m of[-1,1])nt(t.timberDark,c,h-.06,h+.06,m*(A.hw-.12)-.06,m*(A.hw-.12)+.06,Y,ot);for(const h of[-1,1])nt(t.timberDark,c,A.a0+.6,tt+.2,h*(A.hw-.12)-.07,h*(A.hw-.12)+.07,ot,ot+.16);for(let h=A.a0+.7;h<=tt;h+=1)nt(t.timberDark,c,h-.06,h+.06,-1.7-.15,A.hw+.15,ot+.16,ot+.21);a.push({p:st(c,S.a0+.2,S.hw),q:st(c,S.a1-.2,S.hw),n:[-c.cx,-c.cz],top:3.4}),a.push({p:st(c,S.a1-.2,-2.3),q:st(c,S.a0+.2,-2.3),n:[c.cx,c.cz],top:3.4});for(const h of[-1,1]){const m=h*et,b=st(c,0,m),x=st(c,w,m),k=h>0,F=k?[c.ax,c.az]:[-c.ax,-c.az],I={p:k?b:x,d:F,n:[F[1],-F[0]]},j=$t(I),d=Y,g=Qt(h>0?11:23);(h>0?[2.4,5,7.6]:[1.8,4.6,7.2]).forEach((D,G)=>{const B=D;(G+(h>0?0:1))%2===0?Ne(t,(L,_,O,V,H,X,ut)=>j(L,_,O,V,H,X+d,ut+d),B,1.3,g):(se(t,((U,L,_,O,V,H,X)=>j(U,L,_,O,V,H,X)),B,.8,d+1,d+2.1),ue(t,j,B-.4,B-.01,d+1,d+2.1,.01),ue(t,j,B+.01,B+.4,d+1,d+2.1,.01))})}for(const h of[3,7]){const[m,b]=st(c,h,0);M0(t,m,b,c.ax,c.az,At-1,At,n),i.push({x:m,y:At-.74,z:b,hanging:!0})}{const h=st(c,-.3,et+.3),m=st(c,-.3,-et-.3),b=m[0]-h[0],x=m[1]-h[1],k=Math.hypot(b,x),F=[b/k,x/k];Ce(t,{p:h,d:F,n:[F[1],-F[0]],len:k,H:v});const I=st(c,-.32,-et+.1);r.push({x:I[0],y:2.55,z:I[1],nx:-c.ax,nz:-c.az,text:"CALLE ELENA",w:.9})}const Z=St,it=6.05;nt(t.stucco,Z,0,Ct,-dt-.3,-dt,0,it),nt(t.stucco,Z,0,Ct,dt,dt+.3,0,it),nt(t.painted,Z,0,Ct,-dt,dt,Xt,Xt+.25),nt(t.stucco,Z,0,Ct,-dt-.3,dt+.3,it-.2,it);for(let h=1.2;h<Ct;h+=1.9)nt(t.timberDark,Z,h,h+.14,-dt,dt,Xt-.16,Xt);q.push(ce(Z,-.3,dt+.3,0,it,dt-.1,2.05,.3)),q.push(ce(Z,Ct-.3,dt+.3,0,it,1.1,1.85,.3));{const[h,m]=st(Z,3.4,0);M0(t,h,m,Z.ax,Z.az,Xt-.98,Xt,n),i.push({x:h,y:Xt-.72,z:m,hanging:!0});const b=st(Z,-.3,-dt-.3),x=st(Z,-.3,dt+.3),k=x[0]-b[0],F=x[1]-b[1],I=Math.hypot(k,F),j=[k/I,F/I];Ce(t,{p:b,d:j,n:[j[1],-j[0]],len:I,H:it});const d=st(Z,1.6,dt-.01);r.push({x:d[0],y:1.95,z:d[1],nx:-Z.cx,nz:-Z.cz,text:"CALLE MIGUEL",w:.8});for(const[g,M]of[[2.4,-dt],[5.6,dt]]){const D=Math.sign(M),G=st(Z,0,M),B=st(Z,Ct,M),U=D>0,L=U?[Z.ax,Z.az]:[-Z.ax,-Z.az],_={p:U?G:B,d:L,n:[L[1],-L[0]]};Ne(t,$t(_),U?g:Ct-g,1,Qt(Math.round(g*10)))}}{const h=Tt.find(D=>D.id==="miguel-inner"),m=h.pts[h.pts.length-2],b=h.pts[h.pts.length-1],x={ox:m[0],oz:m[1],ax:(b[0]-m[0])/Math.hypot(b[0]-m[0],b[1]-m[1]),az:(b[1]-m[1])/Math.hypot(b[0]-m[0],b[1]-m[1]),cx:0,cz:0};x.cx=-x.az,x.cz=x.ax;const k=Math.hypot(b[0]-m[0],b[1]-m[1]);q.push(ce(x,k-.6,2.6,0,3.6,.85,2,.35)),nt(t.timberDark,x,k+.4,k+.45,-1,1,0,3),nt(t.stucco,x,k-.25,k+.45,-1,-.85,0,3),nt(t.stucco,x,k-.25,k+.45,.85,1,0,3);const F=st(x,k-.6,2.6),I=st(x,k-.6,-2.6),j=I[0]-F[0],d=I[1]-F[1],g=Math.hypot(j,d),M=[j/g,d/g];Ce(t,{p:F,d:M,n:[M[1],-M[0]],len:g,H:3.6})}const y=(h,m)=>Ds(p,h,m),R=(h,m)=>kt(Mt[1],h,m,.35)||kt(Mt[2],h,m,.35)||kt(Mt[3],h,m,.35)||kt(Mt[0],h,m,.1);for(const h of Tt){let m=0;for(let b=0;b+1<h.pts.length;b++){const x=h.pts[b],k=h.pts[b+1],F=Math.hypot(k[0]-x[0],k[1]-x[1]),I=[(k[0]-x[0])/F,(k[1]-x[1])/F];for(const j of[-1,1]){const d=[-I[1]*j,I[0]*j],g=.3;let M=null,D=null;const G=U=>{if(M===null)return;const L=M,_=U,O=x[0]+I[0]*((L+_)/2)+d[0]*(h.hw+.06),V=x[1]+I[1]*((L+_)/2)+d[1]*(h.hw+.06);t.painted.obox(O,V,I[0],I[1],_-L,.12,0,.2),M=null},B=U=>{if(D===null)return;const L=D,_=U;if(_-L>.5){const O=h.front+.13,V=x[0]+I[0]*((L+_)/2)+d[0]*O,H=x[1]+I[1]*((L+_)/2)+d[1]*O,X=1.85;t.stucco.obox(V,H,I[0],I[1],_-L,.26,-.02,X),t.painted.obox(V,H,I[0],I[1],_-L+.02,.32,X,X+.06),t.painted.obox(V,H,I[0],I[1],_-L,.2,X+.06,X+.12);const ut=[x[0]+I[0]*L+d[0]*h.front,x[1]+I[1]*L+d[1]*h.front],ht=[x[0]+I[0]*_+d[0]*h.front,x[1]+I[1]*_+d[1]*h.front];a.push({p:ut,q:ht,n:[-d[0],-d[1]],top:X+.1})}D=null};for(let U=0;U<F;U+=g){const L=U+g/2,_=x[0]+I[0]*L+d[0]*(h.hw+.06),O=x[1]+I[1]*L+d[1]*(h.hw+.06);let V=!y(_,O)&&!R(_,O);for(const xt of Tt)xt!==h&&ne(xt,_,O).d<xt.hw+.1&&(V=!1);for(const xt of Mt)kt(xt,_,O,.05)&&(V=!1);_>W.x0&&_<W.x1&&O>W.z0&&O<W.z1&&(V=!1),V&&M===null&&(M=U),V||G(U);const H=x[0]+I[0]*L+d[0]*(h.front+.15),X=x[1]+I[1]*L+d[1]*(h.front+.15);let ut=!y(H,X)&&!R(H,X)&&!Ie(H,X,.3);for(const xt of Tt)xt!==h&&ne(xt,H,X).d<xt.front+.05&&(ut=!1);Math.hypot(H+145.08,X-52.69)<3.3&&(ut=!1),ut&&D===null&&(D=U),ut||B(U);const ht=(h.hw+.15+h.front)/2,bt=x[0]+I[0]*L+d[0]*ht,zt=x[1]+I[1]*L+d[1]*ht;V&&!y(bt,zt)&&!Ie(bt,zt,.1)&&Math.round(L/g)%2===0&&s.push({x:bt,z:zt,nx:d[0],nz:d[1],width:h.front-h.hw-.2,lane:h.id,s:m+L})}G(F),B(F)}m+=F}}t.painted.obox((W.x0+W.x1)/2,W.z1+.1,1,0,W.x1-W.x0,.2,0,.5);const P=(h,m,b=!0,x="")=>{if(!h.vertexCount)return;const k=new lt(h.build(),m);k.castShadow=b,k.receiveShadow=!0,k.name=x,e.add(k)};P(t.stucco,o.stucco,!0,"stucco"),P(t.painted,o.painted,!0,"painted"),P(t.glass,o.glass,!1,"glass"),P(t.timber,o.timber,!0,"timber"),P(t.timberDark,o.timberDark,!0,"timberDark"),P(t.ironG,o.ironGreen,!0,"ironG"),P(t.ironB,o.ironBlack,!0,"ironB"),P(t.terra,o.terracotta,!0,"terra"),P(t.roof,o.roof,!0,"roof"),P(t.soffit,o.painted,!1,"soffit"),P(t.lantern,o.lanternPane,!1,"lantern"),P(t.pane,o.lanternPane,!1,"lantern-panes");{const h=new G0(.032,12,8);for(const m of n){const b=new lt(h,o.bulb);b.position.set(m.x,m.y,m.z),b.scale.set(1,1.35,1),e.add(b)}}if(It.length){const h=new lt(be(It),o.ironBlack);h.castShadow=!0,h.receiveShadow=!0,h.name="lantern-iron",e.add(h)}P(t.ceramic,o.ceramicBlue,!1,"ceramic"),P(t.awning,o.awning,!0,"awnings"),P(t.rubber,o.rubber,!1,"rubber");for(const h of q){const m=new lt(h,o.stucco);m.castShadow=!0,m.receiveShadow=!0,e.add(m)}return{group:e,masses:p,lanterns:i,climbers:a,beds:s,signs:r,bulbs:n}}function Is(){return{stucco:u0(),stuccoWarm:u0(new J(1,.97,.92),"stuccoWarm"),painted:hs(),glass:ms(),timber:Fe(new J(.3,.15,.07),"timber"),timberDark:Fe(new J(.16,.085,.045),"timberDark"),timberBench:Fe(new J(.11,.07,.045),"timberBench"),ironGreen:h0(new J(.035,.085,.055),"ironGreen"),ironBlack:h0(new J(.018,.018,.02),"ironBlack"),terracotta:ps(),rubber:ds(),roof:vs(),leaves:Le("leaves",.55),bracts:Le("bracts",.6),fronds:Le("fronds",.5),bark:f0(),palmBark:f0(new J(.24,.19,.13),"palmbark"),pot:xs(),ceramicBlue:Ue(null,new J(.55,.62,.78),"ceramicBlue"),ceramicWhite:Ue(null,new J(.8,.8,.76),"ceramicWhite"),coping:bs(),steel:ys(),water:Ss(),poolTile:Ms(),fenceGlass:gs(),awning:ws(),lantern:p0(7),lanternPane:zs(),bulb:p0(55),foliageCore:ee(new J(.045,.1,.035),"foliagecore"),lawn:ee(new J(.05,.11,.03),"lawncolour"),cushion:ee(new J(.72,.68,.6),"cushion"),lounger:ee(new J(.75,.74,.72),"loungerframe"),lifeRing:ee(new J(.75,.12,.06),"lifering"),lifeRingWhite:ee(new J(.8,.8,.78),"liferingw"),soil:ee(new J(.12,.08,.05),"soil")}}function Ns(o){const e=new fe;e.name="north-pool";const t=160,n=new pt,i=new pt,[a,s]=Et,r=[];for(let P=0;P<=t;P++){const h=P/t*Math.PI*2,m=l0(h);r.push({x:Math.cos(h),z:Math.sin(h),nx:Math.cos(h),nz:Math.sin(h),r:m})}let u=0;const l=.065,p=-.04;for(let P=0;P<t;P++){const h=r[P],m=r[P+1],b=a+h.x*h.r,x=s+h.z*h.r,k=a+m.x*m.r,F=s+m.z*m.r,I=Math.hypot(k-b,F-x),j=(F-x)/I,d=-(k-b)/I,g=j*h.x+d*h.z>0?1:-1,M=j*g,D=d*g,G=.38,B=[b+M*p,l,x+D*p],U=[k+M*p,l,F+D*p],L=[b+M*G,l,x+D*G],_=[k+M*G,l,F+D*G];n.quadUV(B,L,_,U,[u,0],[u,G],[u+I,G],[u+I,0]),n.quad([_[0],0,_[2]],[L[0],0,L[2]],[L[0],l,L[2]],[_[0],l,_[2]]);const O=[b+M*(p+.02),l-.05,x+D*(p+.02)],V=[k+M*(p+.02),l-.05,F+D*(p+.02)];n.quad(O,V,U,B);const H=[b,l-.06,x],X=[k,l-.06,F];n.quad(H,X,V,O),i.quadUV([b,re-.4,x],[k,re-.4,F],X,H,[u,re-.4],[u+I,re-.4],[u+I,l-.06],[u,l-.06]),u+=I}const f=new lt(n.build(),o.coping);f.receiveShadow=!0,f.castShadow=!0,e.add(f);const c=new lt(i.build(),o.poolTile);c.receiveShadow=!0,e.add(c);{const P=[a,re,s],h=[0,0],m=[];for(let F=0;F<=t;F++){const I=r[F];P.push(a+I.x*(I.r+.01),re,s+I.z*(I.r+.01)),h.push(I.x,I.z)}for(let F=1;F<=t;F++)m.push(0,F+1,F);const b=new Rt;b.setAttribute("position",new mt(P,3)),b.setAttribute("uv",new mt(h,2)),b.setIndex(m),b.computeVertexNormals();const x=b.getAttribute("normal");for(let F=0;F<x.count;F++)x.setXYZ(F,0,1,0);const k=new lt(b,o.water);k.receiveShadow=!0,k.name="water",e.add(k)}const v=[];for(const[P,h]of[[-177.88,22.53],[-172.62,16.88]]){const m=Math.atan2(h-s,P-a),b=l0(m),x=Math.cos(m),k=Math.sin(m),F=a+x*b,I=s+k*b,j=-k,d=x;for(const g of[-.25,.25]){const M=F+j*g,D=I+d*g,G=new ho([new ct(M+x*.42,.06,D+k*.42),new ct(M+x*.4,.75,D+k*.4),new ct(M+x*.18,.95,D+k*.18),new ct(M-x*.08,.7,D-k*.08),new ct(M-x*.14,-.1,D-k*.14),new ct(M-x*.14,-1,D-k*.14)]);v.push(new fo(G,40,.021,8,!1))}for(const g of[-.45,-.75]){const M=new Te(.5,.025,.08);M.rotateY(-Math.atan2(d,j)),M.translate(F-x*.16,g,I-k*.16),v.push(M)}}const w=[],E=new pt,q=[],S=Bt,A=[[S.x0,S.z0,S.x1,S.z0],[S.x1,S.z0,S.x1,S.gate[0]],[S.x1,S.gate[1],S.x1,S.z1],[S.x1,S.z1,S.x0,S.z1],[S.x0,S.z1,S.x0,S.z0]];for(const[P,h,m,b]of A){w.push([P,h,m,b]);const x=Math.hypot(m-P,b-h),k=Math.max(1,Math.round(x/1.2));for(let F=0;F<k;F++){const I=F/k+.006,j=(F+1)/k-.006,d=P+(m-P)*I,g=h+(b-h)*I,M=P+(m-P)*j,D=h+(b-h)*j;E.quadUV([d,.06,g],[M,.06,D],[M,1.08,D],[d,1.08,g],[0,0],[1,0],[1,1],[0,1]);const G=(M-d)/Math.hypot(M-d,D-g),B=(D-g)/Math.hypot(M-d,D-g);for(const[U,L,_]of[[d,g,-1],[M,D,1]]){const O=new Kt(.022,.026,1.12,10);O.translate(U+G*_*.012,.56,L+B*_*.012),q.push(O);const V=new Kt(.045,.05,.03,12);V.translate(U+G*_*.012,.015,L+B*_*.012),q.push(V);for(const H of[.25,.85]){const X=new Te(.06,.07,.035);X.rotateY(-Math.atan2(B,G)),X.translate(U-G*_*.01,H,L-B*_*.01),q.push(X)}}}}const K=new lt(E.build(),o.fenceGlass);K.renderOrder=10,e.add(K);const ot=new lt(be([...v,...q]),o.steel);ot.castShadow=!0,ot.receiveShadow=!0,e.add(ot);const tt=[],Z=new pt,it=new pt;for(const P of[-183,-180.6,-178.2,-175.8]){for(const[k,F]of[[-.3,-.9],[.3,-.9],[-.3,.9],[.3,.9]])Z.box(P+k-.02,0,27.35+F-.02,P+k+.02,.3,27.35+F+.02);Z.box(P-.34,.3,27.35-.95,P+.34,.34,27.35+.95),it.box(P-.31,.34,27.35-.35,P+.31,.4,27.35+.92);const m=new pt;m.box(-.31,0,-.03,.31,.62,.03);const b=m.build();b.rotateX(-.75),b.translate(P,.36,27.35-.4);const x=new lt(b,o.cushion);x.castShadow=!0,x.receiveShadow=!0,e.add(x),tt.push({x:P,z:27.35-.5,r:.45},{x:P,z:27.35+.5,r:.45})}const y=new lt(Z.build(),o.lounger);y.castShadow=!0,y.receiveShadow=!0,e.add(y);const R=new lt(it.build(),o.cushion);R.castShadow=!0,R.receiveShadow=!0,e.add(R);for(const[P,h,m]of[[-181.36,S.z0-.04,0],[S.x1+.04,16.4,Math.PI/2],[-178.35,S.z1+.04,0]])for(let b=0;b<8;b++){const x=new _e(.28,.055,8,8,Math.PI/4);x.rotateZ(b*Math.PI/4),x.rotateY(m),x.translate(P,.78,h);const k=new lt(x,b%2?o.lifeRing:o.lifeRingWhite);k.castShadow=!0,e.add(k)}{const P=[],h=[];for(const[x,k,F]of[[-169.4,14.2,1.25],[-169.2,24.6,1.35]]){const I=new po(F,.42,8,1,!0);I.translate(x,2.38,k),P.push(I);const j=new Kt(F*.98,F,.12,8,1,!0);j.translate(x,2.12,k),P.push(j);const d=new Kt(.025,.025,2.6,8);d.translate(x,1.3,k),h.push(d);const g=new Kt(.42,.42,.04,20);g.translate(x,.72,k),h.push(g);const M=new Kt(.035,.05,.7,8);M.translate(x,.35,k),h.push(M),tt.push({x,z:k,r:.5})}const m=new lt(be(P),o.cushion);m.material.side=he,m.castShadow=!0,m.receiveShadow=!0,e.add(m);const b=new lt(be(h),o.lounger);b.castShadow=!0,b.receiveShadow=!0,e.add(b)}{const P=new pt;P.box(-184.55,0,27.2,-184.05,.55,27.9);const h=new lt(P.build(),o.painted);h.castShadow=!0,h.receiveShadow=!0,e.add(h),tt.push({x:-184.3,z:27.55,r:.45})}return{group:e,fence:w,obstacles:tt}}function Bs(o,e){const n=Math.max(96,Math.round(512/e*.22)),i=document.createElement("canvas");i.width=512,i.height=n;const a=i.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,n);const s=Math.max(1,Math.round(e/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let u=1;u<s;u++)a.beginPath(),a.moveTo(u/s*512,0),a.lineTo(u/s*512,n),a.stroke();a.strokeStyle="#1d3f8f",a.lineWidth=n*.06,a.strokeRect(n*.07,n*.07,512-n*.14,n-n*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(n*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(o,512/2,n*.54,512*.86);const r=new vo(i);return r.colorSpace=mo,r.anisotropy=4,r}function qe(o,e=18){return new q0(o.map(([t,n])=>new Dt(t,n)),e)}function Vs(o,e){const t=new fe;t.name="props";const n=[],i=[];for(const l of e.signs){const p=l.text.length<=3?.18:.22,f=new _0(l.w,p),c=Ue(Bs(l.text,l.w),new J(.8,.8,.76),"sign-"+l.text.replace(/\s/g,"")),v=new lt(f,c);v.position.set(l.x+l.nx*.012,l.y,l.z+l.nz*.012),v.lookAt(l.x+l.nx,l.y,l.z+l.nz),t.add(v)}const a=qe([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),s=qe([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),r=qe([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),u=(l,p,f,c,v="none",w=!1)=>{const E=new lt(w?r:c?a:s,w?o.ceramicBlue:o.pot);E.position.set(l,p,f),E.rotation.y=l*3.1,E.castShadow=!0,E.receiveShadow=!0,t.add(E);const q=c?.5:w?.55:.31;n.push({x:l,y:p+q+(c?.45:.26),z:f,r:c?.48:.28,n:c?520:180,flower:v}),i.push({x:l,z:f,r:c?.38:.25})};for(const l of[-1,1]){const[p,f]=st(rt,8.25,l);u(p,Y,f,!0)}{const[l,p]=st(rt,4.6,-et+.3);u(l,Y,p,!1,"red")}for(const[l,p,f]of[[1,-dt+.35,!0],[6.4,dt-.35,!0],[5.6,-dt+.3,!1]]){const[c,v]=st(St,l,p);u(c,0,v,f,"none",!f)}for(const[l,p]of[[-153.15,60.55],[-151.45,59.49],[-150.6,46.7],[-158.6,26.6],[-146,47.6]])u(l,0,p,!1,"red");{const l=new pt,[p,f]=st(St,3.9,dt-.28),c=St.ax,v=St.az;l.obox(p,f,c,v,1.5,.42,.42,.46),l.obox(p-St.cx*0,f,c,v,1.5,.05,.75,.88);for(const E of[-.65,.65])l.obox(p+c*E,f+v*E,c,v,.06,.4,0,.42),l.obox(p+c*E+St.cx*.17,f+v*E+St.cz*.17,c,v,.05,.05,.42,.9);const w=new lt(l.build(),o.timberBench);w.castShadow=!0,w.receiveShadow=!0,t.add(w),i.push({x:p+c*.5,z:f+v*.5,r:.35},{x:p-c*.5,z:f-v*.5,r:.35})}{const l=new pt;l.obox(-149.6,54.9,.859,-.512,1,.14,-.01,.006),l.obox(-143.4,51.7,.859,-.512,.7,.12,-.01,.006);const p=new lt(l.build(),o.rubber);p.receiveShadow=!0,t.add(p);const f=new pt,[c,v]=st(rt,-.33,et-.45);f.obox(c,v,rt.cx,rt.cz,.4,.04,.5,.95);const w=new lt(f.build(),o.painted);w.castShadow=!0,t.add(w)}{const l=new pt,p=new pt,f=-153.67,c=57.81,v=.526,w=.85;for(let S=0;S<4;S++){const A=2.4+S*.36,K=S===3?7.5:A+.36,ot=(S+1)*.15,tt=f+v*((A+K)/2),Z=c+w*((A+K)/2);l.obox(tt,Z,v,w,K-A,1.5,0,ot-.02),p.obox(tt+v*.02,Z+w*.02,v,w,K-A-.04,1.5,ot-.02,ot),l.obox(f+v*(A+.02),c+w*(A+.02),v,w,.04,1.5,ot-.03,ot+.003)}const E=new lt(l.build(),o.painted);E.castShadow=!0,E.receiveShadow=!0,t.add(E);const q=new lt(p.build(),o.terracotta);q.castShadow=!0,q.receiveShadow=!0,t.add(q)}return{group:t,balls:n,obstacles:i}}const Os=`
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
}`,js=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function Ws(o){const e=new fe;e.name="motes";const t=[];for(const i of o){const a=new Float32Array(i.n*3),s=new Float32Array(i.n*4);for(let w=0;w<i.n;w++)s[w*4]=Math.random(),s[w*4+1]=Math.random(),s[w*4+2]=Math.random(),s[w*4+3]=Math.random();const r=new Rt;r.setAttribute("position",new t0(a,3)),r.setAttribute("aSeed",new t0(s,4));const u=i.a1-i.a0,l=i.c1-i.c0,p=new je({vertexShader:Os,fragmentShader:js,uniforms:{uTime:$.uTime,uSunColor:$.uSunColor,tShadow:{value:null},uShadowMat:{value:new Gt},uBoxMin:{value:new ct(0,i.y0,0)},uBoxSize:{value:new ct(u,i.y1-i.y0,l)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:go,depthWrite:!1,transparent:!0}),f=new wo(r,p);f.frustumCulled=!1;const[c,v]=st(i.f,i.a0,i.c0);f.matrixAutoUpdate=!1,f.matrix.makeBasis(new ct(i.f.ax,0,i.f.az),new ct(0,1,0),new ct(i.f.cx,0,i.f.cz)),f.matrix.setPosition(c,0,v),f.renderOrder=20,e.add(f),t.push(p)}return{group:e,bind:(i,a)=>{const s=i.shadow.map;for(const r of t)r.uniforms.tShadow.value=s?s.texture:null,r.uniforms.uShadowMat.value.copy(i.shadow.matrix),r.uniforms.uPx.value=a,r.uniforms.uBias.value=Math.abs(i.shadow.bias)*1.5+3e-4,r.visible=!!s}}}const we=[];async function Hs(o,e,t){const n=new fe;n.name="world";const i=Is(),a=()=>new Promise(y=>setTimeout(y,0));e(.05,"Laying the terracotta");const s=()=>new Vt,r={uLaneA:{value:Array.from({length:8},s)},uLaneB:{value:Array.from({length:8},s)},uRectA:{value:Array.from({length:8},s)},uRectB:{value:Array.from({length:8},s)},uRectC:{value:Array.from({length:8},s)},uMatA:{value:Array.from({length:4},s)},uPool:{value:Array.from({length:5},s)},uDeck:{value:new Vt(W.x0,W.x1,W.z0,W.z1)},uFence:{value:new Vt(Bt.x0,Bt.x1,Bt.z0,Bt.z1)}};let u=0;for(const y of Tt){let R=0;for(let P=0;P+1<y.pts.length&&u<8;P++){const h=y.pts[P],m=y.pts[P+1];r.uLaneA.value[u].set(h[0],h[1],m[0],m[1]),r.uLaneB.value[u].set(y.hw,y.front,R,y.kind),R+=Math.hypot(m[0]-h[0],m[1]-h[1]),u++}}Mt.forEach((y,R)=>{r.uRectA.value[R].set(y.f.ox,y.f.oz,y.f.ax,y.f.az),r.uRectB.value[R].set(y.a0,y.a1,y.c0,y.c1),r.uRectC.value[R].set(y.kind,y.y,0,0)}),we.length=0;{const[y,R]=st(rt,6.1,0);we.push([y,R,.95,Math.atan2(rt.az,rt.ax)]);const[P,h]=st(St,4.9,0);we.push([P,h,.8,Math.atan2(St.az,St.ax)])}we.forEach((y,R)=>r.uMatA.value[R].set(y[0],y[1],y[2],y[3])),Ze.forEach(([y,R,P],h)=>r.uPool.value[h].set(Et[0]+y,Et[1]+R,P,0));const l=fs(r),p=new lt(new _0(170,170).rotateX(-Math.PI/2),l);p.position.set(-160,0,50),p.receiveShadow=!0,p.name="ground",n.add(p);{const y=new Rt,R=[[1,vt.a1,-et,.12],[1.65,vt.a1,.12,et],[vt.a0,vt.a1,-2.3,-et],[vt.a0,vt.a1,et,vt.hw],[yt.a0,yt.a1+.3,-1.7,yt.hw]],P=[],h=[];for(const[x,k,F,I]of R){const j=P.length/3;for(const[d,g]of[[x,F],[k,F],[k,I],[x,I]]){const[M,D]=st(rt,d,g);P.push(M,.4,D)}h.push(j,j+2,j+1,j,j+3,j+2)}if(y.setAttribute("position",new mt(P,3)),y.setAttribute("normal",new mt(P.map((x,k)=>k%3===1?1:0),3)),y.setAttribute("uv",new mt(new Array(P.length/3*2).fill(0),2)),y.setIndex(h),y.computeVertexNormals(),y.getAttribute("normal").getY(0)<0){for(let x=0;x<h.length;x+=3)[h[x+1],h[x+2]]=[h[x+2],h[x+1]];y.setIndex(h),y.computeVertexNormals()}const b=new lt(y,l);b.receiveShadow=!0,n.add(b)}await a(),e(.2,"Raising the walls");const f=Us(i);n.add(f.group),await a(),e(.45,"Filling the north pool");const c=Ns(i);n.add(c.group);const v=Vs(i,f);n.add(v.group),await a();const w=[...c.obstacles,...v.obstacles],E=(y,R)=>{let P=!1;for(const h of Tt){const m=ne(h,y,R);m.d<=h.hw-.05&&m.s>=h.walk[0]&&m.s<=h.walk[1]&&(P=!0)}if(!P)for(const h of Mt)kt(h,y,R,-.22)&&(P=!0);if(!P&&y>W.x0+.25&&y<W.x1&&R>W.z0+.25&&R<W.z1-.25&&(P=!0),!P||is(y,R,.45))return!1;for(const h of w)if(Math.hypot(y-h.x,R-h.z)<h.r+.2)return!1;for(const[h,m,b,x]of c.fence){const k=b-h,F=x-m,I=k*k+F*F,j=Math.max(0,Math.min(1,((y-h)*k+(R-m)*F)/I));if(Math.hypot(y-(h+k*j),R-(m+F*j))<.28)return!1}return!0};e(.6,"Training the bougainvillea");const q=As(i,f,t.foliageDensity,(y,R,P)=>Ie(y,R,P),v.balls);n.add(q.group);for(const y of q.obstacles)w.push(y);await a();const S=[];for(const y of f.lanterns.filter(R=>R.hanging)){const R=new xo(16761993,1.3,6.5,2);R.position.set(y.x,y.y-.05,y.z),R.castShadow=!1,n.add(R),S.push(R)}const A=[];{const[y,R]=st(rt,Nt/2,0);A.push([y,R,rt.ax,rt.az,Nt/2,et,At,2.4]);const[P,h]=st(St,Ct/2,0);A.push([P,h,St.ax,St.az,Ct/2,dt,Xt,2.2])}A.forEach((y,R)=>{$.uCoverA.value[R].set(y[0],y[1],y[2],y[3]),$.uCoverB.value[R].set(y[4],y[5],y[6],y[7])});const K=A.map(y=>({cx:y[0],cz:y[1],ax:y[2],az:y[3],halfLen:y[4]+1.2,halfWidth:y[5]+.2,height:y[6]+.2,density:.32}));{const y=vt.a0,R=yt.a0+12,[P,h]=st(rt,(y+R)/2,0);K.push({cx:P,cz:h,ax:rt.ax,az:rt.az,halfLen:(R-y)/2,halfWidth:vt.hw+.2,height:3.6,density:.26})}const ot=(y,R)=>{for(const P of A){const h=y-P[0],m=R-P[1],b=h*P[2]+m*P[3],x=-h*P[3]+m*P[2];if(Math.abs(b)<P[4]&&Math.abs(x)<P[5]+.1)return Math.min(1,(P[4]-Math.abs(b))/2)}return 0},tt=(y,R)=>{for(const m of we){const b=y-m[0],x=R-m[1],k=Math.cos(m[3]),F=Math.sin(m[3]);if(Math.abs(k*b+F*x)<m[2]&&Math.abs(-F*b+k*x)<m[2]*.68)return"pebble"}const[P,h]=Ke(rt,y,R);if(P>0&&P<1.65&&h>.12&&h<et)return"rubber";for(const m of Mt)if(kt(m,y,R)&&m.kind===2)return"glaze";if(y>W.x0&&y<W.x1&&R>W.z0&&R<W.z1)return"deck";for(const m of Tt)if(ne(m,y,R).d<m.hw&&m.kind===2)return"glaze";return"tile"},Z=Ws([{f:rt,a0:.2,a1:Nt,c0:-et+.05,c1:et-.05,y0:Y+.1,y1:At-.1,n:1400},{f:rt,a0:Nt,a1:yt.a0+10,c0:-1.7,c1:yt.hw,y0:Y+.1,y1:3.3,n:1600}]);n.add(Z.group),o.add(n),e(1,"Ready");const it=[...q.emitters,{x:Et[0],z:Et[1],kind:"pool"}];return{group:n,mats:i,arch:f,walkable:E,groundY:cs,surfaceAt:tt,coverAt:ot,airs:K,lights:S,emitters:it,poolCentre:Et,motes:Z}}class Ys{constructor(e){C(this,"x",0);C(this,"z",0);C(this,"yaw",0);C(this,"pitch",0);C(this,"eye",1.62);C(this,"y",0);C(this,"vx",0);C(this,"vz",0);C(this,"phase",0);C(this,"crouchT",0);C(this,"yawVel",0);C(this,"dip",0);C(this,"lastGround",0);C(this,"onStep",null);C(this,"speed",0);this.env=e}teleport(e,t,n,i,a){this.x=e,this.z=t,this.yaw=n*Math.PI/180,this.pitch=i*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(e,t),this.y=a!==void 0?a-this.eye:this.lastGround}update(e,t,n){var K;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(e,.001)*.15;const i=t.crouch?1:0;this.crouchT+=(i-this.crouchT)*Math.min(1,e*8);const a=t.crouch?.75:t.run?2.7:1.4,s=Math.sin(this.yaw),r=-Math.cos(this.yaw),u=Math.cos(this.yaw),l=Math.sin(this.yaw);let p=s*t.move.y+u*t.move.x,f=r*t.move.y+l*t.move.x;const c=Math.hypot(p,f);c>1&&(p/=c,f/=c);const v=p*a,w=f*a,E=c>.01?7:9;this.vx+=(v-this.vx)*Math.min(1,e*E),this.vz+=(w-this.vz)*Math.min(1,e*E);const q=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*e/.08));for(let ot=0;ot<q;ot++){const tt=this.vx*e/q,Z=this.vz*e/q,it=this.x+tt,y=this.z+Z;this.env.walkable(it,y)?(this.x=it,this.z=y):this.env.walkable(it,this.z)?(this.x=it,this.vz*=.5):this.env.walkable(this.x,y)?(this.z=y,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}this.speed=Math.hypot(this.vx,this.vz);const S=this.env.groundY(this.x,this.z);Math.abs(S-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=S,this.y+=(S-this.y)*Math.min(1,e*10),this.dip*=Math.exp(-e*7);const A=this.phase;this.phase+=this.speed*e*(t.run?2.15:2.6),Math.floor(A/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((K=this.onStep)==null||K.call(this,this.speed))}apply(e,t,n){const i=this.eye-(this.eye-1.05)*this.crouchT,a=t,s=Math.min(1,this.speed/2.7),r=Math.abs(Math.sin(this.phase))*(.022+.03*s)*a*Math.min(1,this.speed/.6),u=Math.sin(this.phase)*.012*a*Math.min(1,this.speed/.6),l=Math.sin(n*1.6)*.004*a,p=Math.cos(this.yaw),f=Math.sin(this.yaw);e.position.set(this.x+p*u,this.y+i+r+l-this.dip*a,this.z+f*u),e.rotation.order="YXZ";const c=bo.clamp(-this.yawVel*.012,-.05,.05)*a+Math.sin(this.phase*.5)*.004*a*s;e.rotation.set(this.pitch+Math.sin(n*.9)*.002*a,-this.yaw,c)}}function A0(o,e,t=!1){const n=Math.floor(o.sampleRate*e),i=o.createBuffer(2,n,o.sampleRate);for(let a=0;a<2;a++){const s=i.getChannelData(a);let r=0,u=0,l=0;for(let p=0;p<n;p++){const f=Math.random()*2-1;t?(r=.99765*r+f*.099,u=.963*u+f*.2965,l=.57*l+f*1.0526,s[p]=(r+u+l+f*.1848)*.18):s[p]=f}}return i}function T0(o,e,t){const n=Math.floor(o.sampleRate*e),i=o.createBuffer(2,n,o.sampleRate);for(let a=0;a<2;a++){const s=i.getChannelData(a);for(let r=0;r<n;r++){const u=r/o.sampleRate;s[r]=(Math.random()*2-1)*Math.pow(1-u/e,3)*.5}for(const r of t){const u=Math.floor((r+a*.0031)*o.sampleRate);u<n&&(s[u]+=.6*(1-r/e))}}return i}class Xs{constructor(e,t){C(this,"ctx",null);C(this,"master");C(this,"dry");C(this,"wetIn");C(this,"wetOut");C(this,"passageSend");C(this,"courtSend");C(this,"noise");C(this,"pink");C(this,"cicadas",[]);C(this,"poolGain");C(this,"poolPanner");C(this,"nextSwift",0);C(this,"enabled",!0);this.emitters=e,this.pool=t}start(){if(this.ctx){this.ctx.resume();return}const e=window.AudioContext||window.webkitAudioContext;if(!e)return;const t=new e;this.ctx=t,this.noise=A0(t,3),this.pink=A0(t,6,!0);const n=t.createBiquadFilter();n.type="highpass",n.frequency.value=36;const i=t.createDynamicsCompressor();i.threshold.value=-18,i.ratio.value=3,this.master=t.createGain(),this.master.gain.value=this.enabled?.9:0,this.master.connect(n).connect(i).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const a=t.createConvolver();a.buffer=T0(t,.75,[.009,.018,.027,.041,.055]);const s=t.createConvolver();s.buffer=T0(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(a).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(s).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(e){this.enabled=e,this.ctx&&this.master.gain.setTargetAtTime(e?.9:0,this.ctx.currentTime,.1)}loop(e,t=1){const n=this.ctx.createBufferSource();return n.buffer=e,n.loop=!0,n.playbackRate.value=t,n.loopStart=Math.random()*.5,n.start(0,Math.random()*e.duration),n}panner(e,t,n,i=3,a=1.2){const s=this.ctx.createPanner();return s.panningModel="HRTF",s.distanceModel="inverse",s.refDistance=i,s.rolloffFactor=a,s.positionX.value=e,s.positionY.value=t,s.positionZ.value=n,s}beds(){const e=this.ctx;{const i=this.loop(this.pink,1),a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=1400,a.Q.value=.4;const s=e.createGain();s.gain.value=.05;const r=e.createOscillator();r.frequency.value=.07;const u=e.createGain();u.gain.value=.035,r.connect(u).connect(s.gain),r.start(),i.connect(a).connect(s).connect(this.dry)}{const i=this.loop(this.pink,.6),a=e.createBiquadFilter();a.type="lowpass",a.frequency.value=420;const s=e.createGain();s.gain.value=.05;const r=e.createOscillator();r.frequency.value=.11;const u=e.createGain();u.gain.value=.03,r.connect(u).connect(s.gain),r.start();const l=this.panner(-150,0,260,60,.3);i.connect(a).connect(s).connect(l).connect(this.dry)}const t=this.emitters.filter(i=>i.kind==="cicada"),n=[];for(const i of t)n.every(a=>Math.hypot(a.x-i.x,a.z-i.z)>12)&&n.push(i);for(const i of n.slice(0,7)){const a=this.loop(this.noise,1),s=e.createBiquadFilter();s.type="bandpass",s.frequency.value=4200+Math.random()*2500,s.Q.value=6;const r=e.createGain();r.gain.value=0;const u=e.createOscillator();u.type="square",u.frequency.value=55+Math.random()*60;const l=e.createGain();l.gain.value=.5,u.connect(l).connect(r.gain),u.start();const p=e.createGain();p.gain.value=0;const f=this.panner(i.x,3.5,i.z,2.5,1.4);a.connect(s).connect(r).connect(p).connect(f),f.connect(this.dry),f.connect(this.wetIn),this.cicadas.push({g:p,p:f,x:i.x,z:i.z})}{const i=this.loop(this.noise,.5),a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=600,a.Q.value=3,this.poolGain=e.createGain(),this.poolGain.gain.value=0;const s=e.createOscillator();s.frequency.value=.6;const r=e.createGain();r.gain.value=300,s.connect(r).connect(a.frequency),s.start(),this.poolPanner=this.panner(this.pool[0],0,this.pool[1],3,1.5),i.connect(a).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.nextSwift=e.currentTime+3}swifts(e,t){const n=this.ctx,i=3+Math.floor(Math.random()*5),a=n.currentTime,s=Math.random()*Math.PI*2;for(let r=0;r<i;r++){const u=1.2+Math.random()*1.2,l=a+Math.random()*1.2,p=this.panner(e+Math.cos(s)*30,14+Math.random()*6,t+Math.sin(s)*30,6,1);p.positionX.linearRampToValueAtTime(e-Math.cos(s)*30,l+u),p.positionZ.linearRampToValueAtTime(t-Math.sin(s)*30,l+u);for(let f=0;f<6;f++){const c=l+f*(u/6)+Math.random()*.05,v=n.createOscillator(),w=3600+Math.random()*2400;v.frequency.setValueAtTime(w,c),v.frequency.exponentialRampToValueAtTime(w*1.35,c+.07);const E=n.createOscillator();E.frequency.value=70+Math.random()*40;const q=n.createGain();q.gain.value=600,E.connect(q).connect(v.frequency);const S=n.createGain();S.gain.setValueAtTime(0,c),S.gain.linearRampToValueAtTime(.03,c+.01),S.gain.exponentialRampToValueAtTime(5e-4,c+.09),v.connect(S).connect(p),v.start(c),E.start(c),v.stop(c+.1),E.stop(c+.1)}p.connect(this.dry),p.connect(this.wetIn)}}step(e,t,n){if(!this.ctx||!this.enabled)return;const i=this.ctx,a=i.currentTime,s=i.createBufferSource();s.buffer=this.noise;const r=i.createBiquadFilter(),u=i.createBiquadFilter(),l=i.createGain(),p=(n?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let f=.06;switch(e){case"glaze":r.type="bandpass",r.frequency.value=3200,r.Q.value=1.5,f=.09;break;case"pebble":r.type="bandpass",r.frequency.value=2200,r.Q.value=.6,f=.12;break;case"rubber":r.type="lowpass",r.frequency.value=320,r.Q.value=.7,f=.08;break;case"deck":r.type="bandpass",r.frequency.value=1500,r.Q.value=1,f=.05;break;default:r.type="bandpass",r.frequency.value=2400,r.Q.value=1.1,f=.06}if(u.type="peaking",u.frequency.value=350,u.gain.value=8,l.gain.setValueAtTime(0,a),l.gain.linearRampToValueAtTime(.32*p,a+.004),l.gain.exponentialRampToValueAtTime(.001,a+f),s.playbackRate.value=.94+Math.random()*.12,s.connect(r).connect(u).connect(l),l.connect(this.dry),l.connect(this.wetIn),s.start(a,Math.random()*2,f+.02),e==="pebble")for(let c=1;c<3;c++){const v=i.createBufferSource();v.buffer=this.noise;const w=i.createGain();w.gain.setValueAtTime(0,a+c*.025),w.gain.linearRampToValueAtTime(.12*p,a+c*.025+.003),w.gain.exponentialRampToValueAtTime(.001,a+c*.025+.04),v.connect(r),v.connect(w).connect(this.dry),v.start(a+c*.025,Math.random()*2,.05)}}update(e,t,n,i,a,s){if(!this.ctx)return;const r=this.ctx,u=r.listener,l=r.currentTime;u.positionX&&(u.positionX.setTargetAtTime(e,l,.05),u.positionY.setTargetAtTime(t,l,.05),u.positionZ.setTargetAtTime(n,l,.05),u.forwardX.setTargetAtTime(Math.sin(i),l,.05),u.forwardY.value=0,u.forwardZ.setTargetAtTime(-Math.cos(i),l,.05),u.upX.value=0,u.upY.value=1,u.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*a,l,.3),this.courtSend.gain.setTargetAtTime(.25*(1-a),l,.3),this.cicadas.forEach((f,c)=>{const v=Math.max(0,Math.sin(s*(.09+c*.013)+c*2.1));f.g.gain.setTargetAtTime(.05*v*v*(1-.6*a),l,.5)});const p=Math.hypot(e-this.pool[0],n-this.pool[1]);this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-p/14),l,.4),l>this.nextSwift&&(a<.5&&this.swifts(e,n),this.nextSwift=l+10+Math.random()*20)}}ts();const at=o=>document.getElementById(o);function xe(o,e){at("loader-bar").style.width=Math.round(o*100)+"%",at("loader-text").textContent=e}function Be(o){const e=at("fatal");e.hidden=!1,e.innerHTML="<div><h2>The pilot cannot start</h2><p>"+o+"</p></div>",at("loader").hidden=!0}const Ks=()=>new Promise(o=>requestAnimationFrame(()=>o())),D0=We[0];function Zs(o,e){if(kt(Mt[1],o,e)||kt(Mt[2],o,e))return"Calle Elena · covered walkway";if(kt(Mt[3],o,e))return"Calle Miguel · covered passage";if(o>W.x0&&o<W.x1&&e>W.z0&&e<W.z1)return"North pool";let t="",n=9;for(const i of Tt){const a=ne(i,o,e).d;a<n&&(n=a,t=i.name)}return t}async function Qs(){const o=Co();{const z=new URLSearchParams(location.search);z.get("el")&&(le.el=Number(z.get("el"))),z.get("az")&&(le.az=Number(z.get("az")))}me&&document.body.classList.add("touch"),o.hud||document.body.classList.add("nohud");const e=at("view"),t=new r0(o.time?{time:o.time}:{});o.quality?t.value.quality=o.quality:me&&!localStorage.getItem("villacana-pilot-settings-v2")&&(t.value.quality=r0.defaultQuality(!0)),(o.cam||!o.hud)&&(t.value.flashlight=!1);let n;try{n=new Ho(e,()=>t.value)}catch(z){Be("WebGL 2 is required. "+z.message);return}if(!n.caps.webgl2||!n.caps.halfFloat){Be("This browser lacks WebGL 2 with half-float render targets.");return}n.debug=o.debug;const i=n.renderer,a=new Oe,s=new yo(62,16/9,.05,400);a.add(s),xe(.05,"Lighting the sky");const r=new Jo(i);a.add(r.dome);const u=new So(16777215,1);u.castShadow=!0,a.add(u,u.target),n.sun=u;const l=new Mo(16773596,0,22,.42,.55,1.6);l.position.set(.12,-.18,0),l.target.position.set(0,-.3,-4),s.add(l,l.target);let p=s0(t.value.time);const f=()=>{p=s0(t.value.time),u.color.copy(p.colour),u.intensity=$.uSunIntensity.value,n.sunColor.copy(p.colour).multiplyScalar($.uSunIntensity.value/7),n.shaftGain=t.value.time==="golden"?2.8:1,n.flare=t.value.time==="midday"?.5:1,es(u,p.dir,oe[t.value.quality].shadowSize),i.shadowMap.needsUpdate=!0,r.refreshEnvironment(a);const z=Math.max(.1,Math.sin(p.sun.elevation*Math.PI/180)),N=$.uSunIntensity.value*Math.pow(z,.6)*.42;$.uGroundBounce.value.setRGB(p.colour.r*.4*N,p.colour.g*.26*N,p.colour.b*.17*N)},c=oe[t.value.quality];n.setQuality(c);const v=()=>Math.min(window.devicePixelRatio||1,2),w=()=>o.w&&o.h?[o.w,o.h]:[window.innerWidth,window.innerHeight],E=()=>{const[z,N]=w();n.fit(z,N,o.w?1:v()),s.aspect=z/N,s.fov=z<N?78:62,s.updateProjectionMatrix()};E(),f(),xe(.15,"Building Calle Elena"),await Ks();const q=await Hs(a,(z,N)=>xe(.15+.7*z,N),c);n.setAirBoxes(q.airs),i.shadowMap.needsUpdate=!0;const S=new Ys({walkable:q.walkable,groundY:q.groundY}),A=new Xs(q.emitters,q.poolCentre),K=Po(o.cam),ot=(z,N=!0)=>{S.teleport(z.x,z.z,z.yaw,z.pitch,z.y);const Q=z.time??"golden";N&&(n.viewEV=z.ev??0);const ft=z.sunEl??NaN,gt=z.sunAz??NaN,te=!(Object.is(Zt.el,ft)&&Object.is(Zt.az,gt));if(N&&(Zt.el=ft,Zt.az=gt),N&&(!o.time&&t.value.time!==Q||te)){o.time||(t.value.time=Q),f();const Qe=document.getElementById("s-time");Qe&&(Qe.value=Q)}const B0=at("compare");B0.src="photos-ref/"+z.photo+".jpg"};ot(K??D0,!!K),S.apply(s,0,0),xe(.92,"Compiling shaders"),await i.compileAsync(a,s),xe(1,"Ready"),at("loader").hidden=!0;let tt=o.autostart||!o.hud?"play":"title",it=!!K&&(!o.hud||o.autostart)&&!o.hud;const y=new Set,R={move:new Dt,run:!1,crouch:!1,lookDX:0,lookDY:0};let P=!1,h=!1;const m={id:-1,x:0,y:0,cx:0,cy:0},b={id:-1,x:0,y:0};let x=!1,k=0,F=0;const I=.0022,j=at("hud"),d=at("panel"),g=at("title"),M=z=>{const N=at("toast");N.textContent=z,N.classList.add("show"),clearTimeout(M.h),M.h=window.setTimeout(()=>N.classList.remove("show"),1800)},D=z=>{tt=z,g.hidden=z!=="title",j.hidden=z==="title"||!o.hud,d.hidden=z!=="pause",z!=="play"&&document.pointerLockElement&&document.exitPointerLock()};D(tt);const G=()=>{if(!(me||!o.hud))try{const z=e.requestPointerLock();z&&typeof z.catch=="function"&&z.catch(()=>{})}catch{}};at("explore").addEventListener("click",()=>{A.start(),A.setEnabled(t.value.sound),it=!1,D("play"),G()});const B=()=>D("pause");at("title-gear").addEventListener("click",B),at("btn-pause").addEventListener("click",B),at("panel-close").addEventListener("click",()=>D(g.hidden||tt!=="title"?"play":"title")),at("btn-resume").addEventListener("click",()=>{A.start(),D("play"),G()}),at("btn-restart").addEventListener("click",()=>{ot(D0),D("play"),G(),M("Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&tt==="play"&&!me&&D("pause")}),e.addEventListener("click",()=>{tt==="play"&&!document.pointerLockElement&&G()}),window.addEventListener("keydown",z=>{var N,Q;y.add(z.code),z.code==="Escape"&&(tt==="pause"?(D("play"),G()):tt==="play"&&D("pause")),tt==="play"&&(z.code==="KeyF"&&!z.shiftKey&&(t.set("flashlight",!t.value.flashlight),M(t.value.flashlight?"Torch on":"Torch off")),z.code==="KeyF"&&z.shiftKey&&((Q=(N=document.documentElement).requestFullscreen)==null||Q.call(N)),z.code==="KeyG"&&(t.set("bounce",!t.value.bounce),M(t.value.bounce?"Bounced light on":"Bounced light off")),z.code==="KeyC"&&(P=!P),z.code==="KeyP"&&xt())}),window.addEventListener("keyup",z=>y.delete(z.code)),window.addEventListener("blur",()=>y.clear()),document.addEventListener("mousemove",z=>{tt==="play"&&(document.pointerLockElement===e?(R.lookDX+=z.movementX*I,R.lookDY+=z.movementY*I):x&&(R.lookDX+=(z.clientX-k)*I*1.4,R.lookDY+=(z.clientY-F)*I*1.4,k=z.clientX,F=z.clientY))}),e.addEventListener("mousedown",z=>{x=!0,k=z.clientX,F=z.clientY}),window.addEventListener("mouseup",()=>x=!1);const U=at("stick"),L=U.querySelector("i");U.addEventListener("touchstart",z=>{const N=z.changedTouches[0],Q=U.getBoundingClientRect();m.id=N.identifier,m.cx=Q.left+Q.width/2,m.cy=Q.top+Q.height/2,m.x=(N.clientX-m.cx)/(Q.width/2),m.y=(N.clientY-m.cy)/(Q.height/2),z.preventDefault()},{passive:!1});const _=z=>{for(const N of Array.from(z.changedTouches))if(N.identifier===m.id){const Q=U.getBoundingClientRect();let ft=(N.clientX-m.cx)/(Q.width/2),gt=(N.clientY-m.cy)/(Q.height/2);const te=Math.hypot(ft,gt);te>1&&(ft/=te,gt/=te),m.x=ft,m.y=gt,L.style.transform="translate("+ft*34+"px,"+gt*34+"px)"}else N.identifier===b.id&&(R.lookDX+=(N.clientX-b.x)*.0048,R.lookDY+=(N.clientY-b.y)*.0048,b.x=N.clientX,b.y=N.clientY);z.preventDefault()},O=z=>{for(const N of Array.from(z.changedTouches))N.identifier===m.id&&(m.id=-1,m.x=m.y=0,L.style.transform=""),N.identifier===b.id&&(b.id=-1)};e.addEventListener("touchstart",z=>{if(tt!=="play")return;const N=z.changedTouches[0];b.id<0&&(b.id=N.identifier,b.x=N.clientX,b.y=N.clientY),z.preventDefault()},{passive:!1}),window.addEventListener("touchmove",_,{passive:!1}),window.addEventListener("touchend",O),window.addEventListener("touchcancel",O),at("btn-crouch").addEventListener("click",()=>P=!P),at("btn-run").addEventListener("click",()=>{h=!h,at("btn-run").classList.toggle("on",h)}),at("btn-torch").addEventListener("click",()=>t.set("flashlight",!t.value.flashlight));const V=[["exposure",z=>(z>=0?"+":"")+z.toFixed(1)+" EV"],["bodycam",z=>Math.round(z*100)+"%"],["motion",z=>Math.round(z*100)+"%"],["sharpness",z=>Math.round(z*100)+"%"]];for(const[z,N]of V){const Q=at("s-"+z),ft=at("o-"+z);Q.value=String(t.value[z]),ft.textContent=N(Number(Q.value)),Q.addEventListener("input",()=>{t.set(z,Number(Q.value)),ft.textContent=N(Number(Q.value))})}const H=at("s-quality"),X=()=>H.querySelectorAll("button").forEach(z=>z.classList.toggle("on",z.dataset.q===t.value.quality));X(),H.querySelectorAll("button").forEach(z=>z.addEventListener("click",()=>{const N=z.dataset.q;t.set("quality",N),n.setQuality(oe[N]),E(),f(),X(),M(oe[N].label)}));const ut=at("s-time");ut.value=t.value.time,ut.addEventListener("change",()=>{t.set("time",ut.value),f()});const ht=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[z,N]of ht){const Q=at(z);Q.checked=!!t.value[N],Q.addEventListener("change",()=>t.set(N,Q.checked))}t.on((z,N)=>{for(const[Q,ft]of ht)ft===N&&(at(Q).checked=!!z[ft]);N==="sound"&&A.setEnabled(z.sound)});const bt=at("photo-views");for(const z of We){const N=document.createElement("button");N.innerHTML="<b>"+z.id+"</b>"+z.label,N.title=z.note+" ("+z.photo+")",N.addEventListener("click",()=>{ot(z),D("play"),G()}),bt.appendChild(N)}const zt=at("t-compare");zt.addEventListener("change",()=>at("compare").hidden=!zt.checked);const xt=()=>{n.render(a,s,{time:performance.now()/1e3,dt:1/60});const z=e.toDataURL("image/jpeg",.92),N=document.createElement("a"),Q=new Date,ft=gt=>String(gt).padStart(2,"0");N.download="villacana-"+Q.getFullYear()+"-"+ft(Q.getMonth()+1)+"-"+ft(Q.getDate())+"T"+ft(Q.getHours())+"-"+ft(Q.getMinutes())+"-"+ft(Q.getSeconds())+".jpg",N.href=z,N.click(),M("Still saved")};at("btn-save").addEventListener("click",xt),window.addEventListener("resize",E);let jt=performance.now(),Wt=0,Se=0,Jt=0,ae=0,ie="",pe=0;const de={camera:s,pipeline:n,scene:a,store:t,world:q,player:S,frames:0,fps:0,openPanel:B,goHero:ot};window.__pilot=de;const ve=z=>{const N=Math.min(.1,(z-jt)/1e3);jt=z;const Q=z/1e3;$.uTime.value=Q;const ft=t.value;if($.uBounce.value+=((ft.bounce?1:0)-$.uBounce.value)*Math.min(1,N*6),l.intensity=ft.flashlight?14:0,tt==="play"&&!it){const gt=te=>y.has(te)?1:0;R.move.set(gt("KeyD")-gt("KeyA")+m.x,gt("KeyW")+gt("ArrowUp")-gt("KeyS")-gt("ArrowDown")-m.y),R.lookDX+=(gt("ArrowRight")-gt("ArrowLeft"))*N*1.8,R.run=y.has("ShiftLeft")||y.has("ShiftRight")||h||Math.hypot(m.x,m.y)>.95,R.crouch=P,S.update(N,R,ft.motion)}else tt==="title"&&(R.lookDX=Math.sin(Q*.15)*6e-4,R.lookDY=0,R.move.set(0,0),S.update(N,R,ft.motion));if(R.lookDX=0,R.lookDY=0,S.apply(s,it?0:ft.motion,Q),r.follow(s),A.update(s.position.x,s.position.y,s.position.z,S.yaw,q.coverAt(S.x,S.z),Q),tt==="play"&&o.hud){const gt=Zs(S.x,S.z);gt!==ie&&(ie=gt,pe=Q,at("place").textContent=gt),at("place").style.opacity=Q-pe<3.5?"1":"0"}q.motes.group.visible=ft.shafts,q.motes.bind(u,n.height/(2*Math.tan(s.fov*Math.PI/360))),n.render(a,s,{time:Q,dt:N}),Wt++,ae++,Jt+=N,Jt>1&&(Se=ae/Jt,ae=0,Jt=0),de.frames=Wt,de.fps=Math.round(Se),requestAnimationFrame(ve)};S.onStep=z=>A.step(q.surfaceAt(S.x,S.z),z,R.crouch),requestAnimationFrame(ve)}Qs().catch(o=>Be(String(o&&o.message?o.message:o)));
