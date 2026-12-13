var F0=Object.defineProperty;var G0=(o,e,t)=>e in o?F0(o,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[e]=t;var C=(o,e,t)=>G0(o,typeof e!="symbol"?e+"":e,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{C as ot,V as Yt,a as rt,D as _0,R as qe,H as Ce,B as Dt,F as mt,O as q0,S as Ue,M as dt,b as Ie,W as k0,L as Me,c as Gt,d as Ft,U as He,e as U0,f as I0,N as B0,g as N0,P as V0,h as O0,i as j0,I as W0,j as H0,k as Y0,l as X0,m as K0,n as Ye,o as Z0,p as Q0,q as Te,r as $0,s as P0,t as C0,G as ie,u as J0,v as to,E as eo,w as ze,x as oo,y as no,Q as T0,z as ke,A as so,T as ao,J as io,K as A0,X as ro,Y as co,Z as lo,_ as Xe,$ as uo,a0 as ho,a1 as fo,a2 as po,a3 as vo,a4 as mo,a5 as go}from"./three.module-CyuFEPky.js";import{i as Ke}from"./polygon-clipping.esm-B4HvDXQ4.js";const Wt={x0:-186,x1:-130,z0:14,z1:88},we={x0:-250,x1:-100,z0:-20,z1:140},wo=36.4552,xo=-5.05,Be=[{id:"H1",label:"Into the sun",photo:"IMG_2520",x:-155.81,z:39.66,yaw:241,pitch:1,fov:62,note:"Covered walkway from the top of the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240,pitch:-13,fov:62,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.51,z:69.21,yaw:162,pitch:3,fov:62,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,time:"afternoon",note:"North pool from the west deck: clover pool, glass fence, sunlit houses beyond"}];function bo(o){if(!o)return null;const e=o.toUpperCase();return Be.find(t=>t.id===e)??null}const Zt={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:0,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:36,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:48,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:72,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},xe={grain:.019,halo:.032,fringe:62e-5,distort:.103},Ze={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function yo(){const o=new URLSearchParams(location.search),e=o.get("q"),t=o.get("t"),s=i=>{const a=o.get(i);return a?Number(a):null};return{cam:o.get("cam"),hud:o.get("hud")!=="0",quality:e&&e in Zt?e:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:o.get("autostart")==="1"||o.has("cam"),w:s("w"),h:s("h"),debug:o.get("debug")}}const he=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function be(){const o=new _0(new Uint16Array(4),1,1,1);return o.format=qe,o.type=Ce,o.needsUpdate=!0,o}const et={uTime:{value:0},uSunDir:{value:new rt(0,1,0)},uSunColor:{value:new ot(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new ot(.8,.6,.4)},uSkyZenith:{value:new ot(.1,.2,.4)},uSkyGlow:{value:new ot(1,.5,.2)},uSkyGround:{value:new ot(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:be()},uProbeB:{value:be()},uProbeC:{value:be()},uProbeD:{value:be()},uProbeOrigin:{value:new rt(0,0,0)},uProbeSize:{value:new rt(1,1,1)},uProbeOn:{value:0},uPcss:{value:new Yt(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new Yt(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new Yt(0,0,-100,1))},uGroundBounce:{value:new ot(.25,.14,.08)}},Ne=new Dt;Ne.setAttribute("position",new mt([-1,-1,0,3,-1,0,-1,3,0],3));Ne.setAttribute("uv",new mt([0,0,2,0,0,2],2));const So="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",me=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,Mo=new q0(-1,1,1,-1,0,1),D0=new Ue,Ve=new dt(Ne,void 0);Ve.frustumCulled=!1;D0.add(Ve);function _t(o,e,t={}){return new Ie({vertexShader:So,fragmentShader:o,uniforms:e,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function qt(o,e,t){Ve.material=e,o.setRenderTarget(t),o.render(D0,Mo)}function Vt(o,e,t={}){return new k0(Math.max(1,Math.floor(o)),Math.max(1,Math.floor(e)),{type:Ce,format:qe,minFilter:Me,magFilter:Me,depthBuffer:!1,generateMipmaps:!1,...t})}const zo=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${me}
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
}`,ko=`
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
}`;class Po{constructor(e,t){C(this,"rt");C(this,"tmp");C(this,"gtao");C(this,"blur");C(this,"frame",0);this.rt=Vt(e,t,{type:He}),this.tmp=Vt(e,t,{type:He}),this.gtao=_t(zo,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Ft},uProj:{value:new Ft},uRes:{value:new Gt(e,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=_t(ko,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new Gt(1/e,1/t)},uProjInv:{value:new Ft}})}resize(e,t){this.rt.setSize(e,t),this.tmp.setSize(e,t),this.gtao.uniforms.uRes.value.set(e,t),this.blur.uniforms.uTexel.value.set(1/e,1/t)}render(e,t,s,i){const a=this.gtao.uniforms;a.tDepth.value=s,a.tG.value=i,a.uProjInv.value.copy(t.projectionMatrixInverse),a.uProj.value.copy(t.projectionMatrix),a.uFrame.value=this.frame++%16,qt(e,this.gtao,this.tmp);const n=this.blur.uniforms;n.tAO.value=this.tmp.texture,n.tDepth.value=s,n.uProjInv.value.copy(t.projectionMatrixInverse),qt(e,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const Co=`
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
}`,To=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class Ao{constructor(e,t){C(this,"down",[]);C(this,"up",[]);C(this,"downMat");C(this,"upMat");C(this,"levels",5);this.downMat=_t(Co,{tSrc:{value:null},uTexel:{value:new Gt},uClamp:{value:40}}),this.upMat=_t(To,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new Gt},uMix:{value:.9}}),this.build(e,t)}build(e,t){for(const s of[...this.down,...this.up])s.dispose();this.down=[],this.up=[];for(let s=0;s<this.levels;s++){const i=Math.pow(2,s+1);this.down.push(Vt(e/i,t/i)),this.up.push(Vt(e/i,t/i))}}resize(e,t){this.build(e,t)}get output(){return this.up[0].texture}render(e,t,s,i){let a=t,n=s,r=i;for(let f=0;f<this.levels;f++)this.downMat.uniforms.tSrc.value=a,this.downMat.uniforms.uTexel.value.set(1/n,1/r),qt(e,this.downMat,this.down[f]),a=this.down[f].texture,n=this.down[f].width,r=this.down[f].height;let h=this.down[this.levels-1].texture,l=this.down[this.levels-1].width,p=this.down[this.levels-1].height;for(let f=this.levels-1;f>=0;f--)this.upMat.uniforms.tLow.value=h,this.upMat.uniforms.tHigh.value=this.down[f].texture,this.upMat.uniforms.uTexel.value.set(1/l,1/p),this.upMat.uniforms.uMix.value=f===this.levels-1?0:.85,qt(e,this.upMat,this.up[f]),h=this.up[f].texture,l=this.up[f].width,p=this.up[f].height}dispose(){for(const e of[...this.down,...this.up])e.dispose()}}const Do=`
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
varying vec2 vUv;
${me}
void main(){
  vec3 c = texture2D(tColor, vUv).rgb;
  vec4 g = texture2D(tG, vUv);
  if (uAO > 0.0) {
    float ao = texture2D(tAO, vUv).r;
    // sunlit pixels keep their direct light; AO bites into the indirect-lit ones
    float sun = clamp(g.a, 0.0, 1.0);
    ao = mix(ao, 1.0, sun * 0.8);
    c *= mix(1.0, ao, uAO);
  }
  if (uSSR > 0.0) {
    vec4 s = texture2D(tSSR, vUv);
    float r = g.b;
    float nv = 0.55;
    float F = 0.04 + 0.96 * pow(1.0 - nv, 5.0);
    c += s.rgb * s.a * mix(0.55, 0.12, smoothstep(0.1, 0.45, r)) * (F * 4.0) * uSSR;
  }
  if (uShaft > 0.0) c += texture2D(tShaft, vUv).rgb * uShaft;
  gl_FragColor = vec4(c, 1.0);
}`,Ro=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare;
varying vec2 vUv;
${me}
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
  color = pow(max(color, 0.0), vec3(1.32));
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
  vec3 outc = oetf(clamp(mapped, 0.0, 1.0));
  // optical vignette: smooth cos^4-like falloff, no hard housing edge
  float vr = r2 * 1.35;
  float fall = mix(1.0, 1.0 / ((1.0 + vr * 0.55) * (1.0 + vr * 0.55)), 0.8 * uBodycam);
  outc *= fall;
  // grain, animated; dither
  float gn = ign(gl_FragCoord.xy + floor(uTime * 24.0) * 11.3) - 0.5;
  outc += gn * uGrain * (0.35 + 0.65 * (1.0 - lm / (lm + 0.5)));
  outc += (ign(gl_FragCoord.xy * 1.7 + 3.0) - 0.5) / 255.0;
  gl_FragColor = vec4(outc, 1.0);
}`;class Lo{constructor(e,t){C(this,"merged");C(this,"merge");C(this,"comp");this.merged=Vt(e,t,{generateMipmaps:!0,minFilter:U0}),this.merge=_t(Do,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},uAO:{value:1},uShaft:{value:1},uSSR:{value:1}}),this.comp=_t(Ro,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},uRes:{value:new Gt(e,t)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:xe.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:xe.halo},uFringe:{value:xe.fringe},uDistort:{value:xe.distort},uAutoExp:{value:1},uSunUV:{value:new rt},uSunCol:{value:new ot},uFlare:{value:1}})}resize(e,t){this.merged.setSize(e,t),this.comp.uniforms.uRes.value.set(e,t)}mergeInputs(e,t,s,i,a,n){const r=this.merge.uniforms;r.tColor.value=t,r.tG.value=s,r.tAO.value=i,r.tShaft.value=a,r.tSSR.value=n,r.uAO.value=i?1:0,r.uShaft.value=a?1:0,r.uSSR.value=n?1:0,qt(e,this.merge,this.merged)}finish(e,t,s,i,a){const n=this.comp.uniforms;n.uSunUV.value.copy(a.sunUV),n.uSunCol.value.copy(a.sunCol),n.uFlare.value=a.flare,n.tHdr.value=t,n.tBloom.value=s,n.tExp.value=i,n.uEV.value=a.ev,n.uBodycam.value=a.bodycam,n.uSharp.value=a.sharp,n.uGrain.value=a.grain,n.uTime.value=a.time,n.uTone.value=a.tone,n.uAutoExp.value=a.auto?1:0,qt(e,this.comp,null)}dispose(){this.merged.dispose()}}const Eo=`
uniform sampler2D tColor; uniform sampler2D tPrev; uniform float uDt; uniform float uFirst; uniform float uKey; uniform vec2 uSize;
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
    sum += log2(l + 0.01) * w * hw; wsum += w * hw;
  }
  float avg = exp2(sum / wsum);
  float target = clamp(uKey / max(avg, 1e-3), 0.12, 7.0);
  float prev = texture2D(tPrev, vec2(0.5)).r;
  float tau = target < prev ? 0.35 : 0.9; // iris closes faster than it opens
  float e = uFirst > 0.5 ? target : mix(prev, target, 1.0 - exp(-uDt / tau));
  gl_FragColor = vec4(e, 0.0, 0.0, 1.0);
}`;class Fo{constructor(){C(this,"a",Vt(1,1));C(this,"b",Vt(1,1));C(this,"mat");C(this,"first",1);this.mat=_t(Eo,{tColor:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new Gt(1,1)}})}get texture(){return this.a.texture}render(e,t,s,i,a){const n=this.mat.uniforms;n.tColor.value=t,n.tPrev.value=this.a.texture,n.uDt.value=Math.min(a,.1),n.uFirst.value=this.first,n.uSize.value.set(s,i),this.first=0,qt(e,this.mat,this.b);const r=this.a;this.a=this.b,this.b=r}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const Go=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias;
uniform vec4 uAirA[4]; uniform vec4 uAirB[4];
varying vec2 vUv;
${me}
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
void main(){
  float dep = texture2D(tDepth, vUv).r;
  vec4 w = uInvViewProj * vec4(vUv * 2.0 - 1.0, dep * 2.0 - 1.0, 1.0);
  w /= w.w;
  vec4 wf = uInvViewProj * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
  wf /= wf.w;
  vec3 dir = normalize(wf.xyz - uCam);
  float len = min(length(w.xyz - uCam), 60.0);
  if (dep >= 0.99999) len = 60.0;
  float jit = ign(gl_FragCoord.xy + uFrame * 7.13);
  float cosT = dot(dir, uSunDir);
  float g = 0.7;
  float hg = (1.0 - g * g) / (4.0 * 3.14159265 * pow(1.0 + g * g - 2.0 * g * cosT, 1.5));
  float phase = mix(0.0796, hg, 0.8);
  float sum = 0.0;
  float stepLen = len / float(STEPS);
  for (int i = 0; i < STEPS; i++) {
    float t = (float(i) + jit) * stepLen;
    vec3 p = uCam + dir * t;
    vec4 sc = uShadowMat * vec4(p, 1.0);
    vec3 s = sc.xyz / sc.w;
    float lit = 1.0;
    if (s.x > 0.0 && s.x < 1.0 && s.y > 0.0 && s.y < 1.0 && s.z < 1.0) {
      lit = step(s.z - uBias, unpackRGBAToDepth(texture2D(tShadow, s.xy)));
    }
    float dens = 0.0075 * exp(-max(p.y, 0.0) * 0.22) + airDensity(p);
    sum += lit * dens * stepLen;
  }
  vec3 col = uSunColor * sum * phase * uGain;
  gl_FragColor = vec4(col, 1.0);
}`;class _o{constructor(e,t,s,i){C(this,"rt");C(this,"mat");C(this,"frame",0);C(this,"invVP",new Ft);this.rt=Vt(e,t);const a=[0,1,2,3].map(()=>new Yt),n=[0,1,2,3].map(()=>new Yt);i.slice(0,4).forEach((r,h)=>{a[h].set(r.cx,r.cz,r.halfLen,r.halfWidth),n[h].set(r.ax,r.az,r.density,r.height)}),this.mat=_t(Go,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Ft},uCam:{value:new rt},uSunDir:{value:new rt},uSunColor:{value:new ot},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uAirA:{value:a},uAirB:{value:n}},{STEPS:String(s)})}setSteps(e){this.mat.defines.STEPS=String(e),this.mat.needsUpdate=!0}resize(e,t){this.rt.setSize(e,t)}render(e,t,s,i,a,n){const r=i.shadow.map;if(!r)return!1;const h=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),h.tDepth.value=s,h.tShadow.value=r.texture,h.uShadowMat.value.copy(i.shadow.matrix),h.uCam.value.copy(t.position),h.uSunDir.value.copy(i.position).sub(i.target.position).normalize(),h.uSunColor.value.copy(a),h.uFrame.value=this.frame++%32,h.uGain.value=n,h.uBias.value=Math.abs(i.shadow.bias)*1.5+2e-4,qt(e,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const qo=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${me}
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
}`;class Uo{constructor(e,t,s){C(this,"rt");C(this,"mat");C(this,"frame",0);this.rt=Vt(e,t),this.mat=_t(qo,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Ft},uProjInv:{value:new Ft},uFrame:{value:0}},{SSR_STEPS:String(s)})}resize(e,t){this.rt.setSize(e,t)}render(e,t,s,i,a){const n=this.mat.uniforms;n.tColor.value=s,n.tDepth.value=i,n.tG.value=a,n.uProj.value.copy(t.projectionMatrix),n.uProjInv.value.copy(t.projectionMatrixInverse),n.uFrame.value=this.frame++%16,qt(e,this.mat,this.rt)}dispose(){this.rt.dispose()}}const Io=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class Bo{constructor(e,t){C(this,"renderer");C(this,"sceneRT");C(this,"width",2);C(this,"height",2);C(this,"preset",Zt.balanced);C(this,"caps");C(this,"ao",null);C(this,"shafts",null);C(this,"ssr",null);C(this,"bloom");C(this,"exposure",new Fo);C(this,"comp");C(this,"debugMat",_t(Io,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));C(this,"airs",[]);C(this,"sun",null);C(this,"sunColor",new ot(1,1,1));C(this,"shaftGain",1);C(this,"flare",1);C(this,"preRender",[]);C(this,"debug",null);C(this,"fixedExposure",null);C(this,"sunUV",new rt);C(this,"sunTmp",new rt);C(this,"camera",null);this.settings=t;const s=new I0({canvas:e,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=s,s.toneMapping=B0,s.outputColorSpace=N0,s.shadowMap.enabled=!0,s.shadowMap.type=V0,s.shadowMap.autoUpdate=!1,s.autoClear=!0,s.setClearColor(0,1);const i=s.getContext(),a=typeof WebGL2RenderingContext<"u"&&i instanceof WebGL2RenderingContext;this.caps={webgl2:a,halfFloat:!!i.getExtension("EXT_color_buffer_half_float")||!!i.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:a?i.getParameter(i.MAX_SAMPLES):0}}setQuality(e){this.preset=e,this.build()}fit(e,t,s,i=1){let a=e*s,n=t*s;const r=this.preset.maxPixels,h=Math.min(1,Math.sqrt(r/(a*n)))*i;a=Math.max(2,Math.round(a*h)),n=Math.max(2,Math.round(n*h)),!(a===this.width&&n===this.height&&this.sceneRT)&&(this.width=a,this.height=n,this.renderer.setPixelRatio(1),this.renderer.setSize(a,n,!1),this.build())}build(){var l,p,f,c;const e=this.width,t=this.height,s=this.preset,i=Math.min(s.msaa,this.caps.maxSamples);this.caps.msaa=i,(l=this.sceneRT)==null||l.dispose();const a=new O0(e,t);a.type=j0,this.sceneRT=new k0(e,t,{type:Ce,format:qe,count:2,samples:i,minFilter:Me,magFilter:Me,depthBuffer:!0,depthTexture:a,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const n=v=>[Math.max(2,Math.round(e*v)),Math.max(2,Math.round(t*v))];if((p=this.ao)==null||p.dispose(),this.ao=null,s.gtao!=="off"){const[v,y]=n(s.gtao==="half"?.5:1);this.ao=new Po(v,y)}(f=this.shafts)==null||f.dispose();const[r,h]=n(s.rayScale);if(this.shafts=new _o(r,h,s.steps,this.airs),(c=this.ssr)==null||c.dispose(),this.ssr=null,s.ssr!=="off"){const[v,y]=n(s.ssr==="half"?.5:1);this.ssr=new Uo(v,y,s.ssr==="full"?40:28)}this.bloom?this.bloom.resize(e,t):this.bloom=new Ao(e,t),this.comp?this.comp.resize(e,t):this.comp=new Lo(e,t),this.exposure.reset()}setAirBoxes(e){this.airs=e,this.sceneRT&&this.build()}render(e,t,s){const i=this.renderer,a=this.settings();for(const c of this.preRender)c(i,e,t);this.camera=t,i.setRenderTarget(this.sceneRT),i.setClearColor(0,1),i.clear(!0,!0,!0),i.render(e,t);const n=this.sceneRT.depthTexture,r=this.sceneRT.textures[0],h=this.sceneRT.textures[1];let l=null;this.ao&&a.ao&&(this.ao.render(i,t,n,h),l=this.ao.rt.texture);let p=null;this.shafts&&a.shafts&&this.sun&&this.shafts.render(i,t,n,this.sun,this.sunColor,this.shaftGain)&&(p=this.shafts.rt.texture);let f=null;this.ssr&&a.reflections&&(this.ssr.render(i,t,r,n,h),f=this.ssr.rt.texture),this.comp.mergeInputs(i,r,h,l,p,f),this.finishFrom(this.comp.merged.texture,s,a),i.setRenderTarget(null)}finishFrom(e,t,s){const i=this.renderer;if(this.bloom.render(i,e,this.width,this.height),this.exposure.render(i,this.comp.merged.texture,this.width,this.height,t.dt),this.debug){const a=this.debugMat.uniforms;let n=e;a.uMode.value=0,this.debug==="ao"&&this.ao?(n=this.ao.rt.texture,a.uMode.value=0):this.debug==="shafts"&&this.shafts?(n=this.shafts.rt.texture,a.uMode.value=2,a.uScale.value=1):this.debug==="g"?(n=this.sceneRT.textures[1],a.uMode.value=2,a.uScale.value=1):this.debug==="depth"?(n=this.sceneRT.depthTexture,a.uMode.value=1):this.debug==="ssr"&&this.ssr?(n=this.ssr.rt.texture,a.uMode.value=2):this.debug==="bloom"?(n=this.bloom.output,a.uMode.value=2,a.uScale.value=1):this.debug==="hdr"&&(n=this.sceneRT.textures[0],a.uMode.value=2,a.uScale.value=.3),a.tSrc.value=n,qt(i,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const a=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),n=a.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new rt(0,0,-1).applyQuaternion(this.camera.quaternion).dot(a)>0&&Math.abs(n.x)<1.3&&Math.abs(n.y)<1.3&&this.sunUV.set(n.x*.5+.5,n.y*.5+.5,1)}this.comp.finish(i,e,this.bloom.output,this.exposure.texture,{sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:s.exposure,bodycam:s.bodycam,sharp:s.sharpness,grain:s.grain?.019:0,time:t.time,tone:s.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(e,t){const s=this.renderer,i=this.settings();for(const f of this.preRender)f(s,e,t);s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(e,t);const a=this.sceneRT.depthTexture,n=this.sceneRT.textures[0],r=this.sceneRT.textures[1];let h=null;this.ao&&i.ao&&(this.ao.render(s,t,a,r),h=this.ao.rt.texture);let l=null;this.shafts&&i.shafts&&this.sun&&this.shafts.render(s,t,a,this.sun,this.sunColor,this.shaftGain)&&(l=this.shafts.rt.texture);let p=null;return this.ssr&&i.reflections&&(this.ssr.render(s,t,n,a,r),p=this.ssr.rt.texture),this.comp.mergeInputs(s,n,r,h,l,p),this.comp.merged.texture}}const Lt=Math.PI/180;function No(o,e,t){const i=o.getTime()/864e5+24405875e-1-2451545,a=(280.46+.9856474*i)%360,n=(357.528+.9856003*i)%360*Lt,r=(a+1.915*Math.sin(n)+.02*Math.sin(2*n))*Lt,h=(23.439-4e-7*i)*Lt,l=Math.asin(Math.sin(h)*Math.sin(r)),p=Math.atan2(Math.cos(h)*Math.sin(r),Math.cos(r)),c=((280.46061837+360.98564736629*i)%360+t)*Lt-p,v=e*Lt,y=Math.sin(v)*Math.sin(l)+Math.cos(v)*Math.cos(l)*Math.cos(c),B=Math.asin(y),q=Math.atan2(Math.sin(c),Math.cos(c)*Math.sin(v)-Math.tan(l)*Math.cos(v))+Math.PI;return{elevation:B/Lt,azimuth:(q/Lt%360+360)%360}}function Vo(o){const e=o.elevation*Lt,t=o.azimuth*Lt;return[Math.sin(t)*Math.cos(e),Math.sin(e),-Math.cos(t)*Math.cos(e)]}function Oo(o){const e=Math.max(o,1.5),t=1/(Math.sin(e*Lt)+.15*Math.pow(e+3.885,-1.253)),i=[.115,.17,.27].map(n=>Math.exp(-n*t)),a=Math.max(...i);return[i[0]/a,i[1]/a,i[2]/a]}const jo={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[.95,.72,.55],zenith:[.11,.23,.55],glow:[1,.5,.18],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.95,.86,.74],zenith:[.24,.44,.92],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.7,.82,.98],zenith:[.2,.4,.86],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},ne={el:NaN,az:NaN};function Qe(o){const e=jo[o],t=No(new Date(e.when),wo,xo);e.el!==void 0&&e.az!==void 0&&(t.elevation=e.el,t.azimuth=e.az),Number.isFinite(ne.el)&&(t.elevation=ne.el),Number.isFinite(ne.az)&&(t.azimuth=ne.az);const s=Vo(t),i=new rt(s[0],s[1],s[2]).normalize(),a=Oo(t.elevation),n=new ot(a[0],a[1],a[2]);return et.uSunDir.value.copy(i),et.uSunColor.value.copy(n),et.uSunIntensity.value=e.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),et.uSkyHorizon.value.setRGB(...e.horizon),et.uSkyZenith.value.setRGB(...e.zenith),et.uSkyGlow.value.setRGB(...e.glow),et.uSkyGround.value.setRGB(...e.ground),{preset:o,sun:t,dir:i,colour:n}}const Wo=`
uniform vec3 uSunDir; uniform vec3 uSkyHorizon; uniform vec3 uSkyZenith; uniform vec3 uSkyGlow; uniform vec3 uSkyGround;
vec3 skyRad(vec3 d) {
  float mu = max(dot(d, uSunDir), 0.0);
  float up = clamp(d.y, 0.0, 1.0);
  vec3 col = mix(uSkyHorizon, uSkyZenith, pow(up, 0.42));
  float lowSky = 1.0 - 0.55 * clamp(d.y * 2.5, 0.0, 1.0);
  col += uSkyGlow * (pow(mu, 4.0) * 0.45 + pow(mu, 32.0) * 1.4 + pow(mu, 400.0) * 4.0) * lowSky;
  col = mix(col, uSkyHorizon * 1.15, (1.0 - smoothstep(0.0, 0.22, d.y)) * 0.35);
  col = mix(col, uSkyGround, smoothstep(0.0, -0.1, d.y));
  return col;
}`,Ho=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,$e=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc;
${Wo}
float h1(float x){ return fract(sin(x*127.1)*43758.5453); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
float ridge(float a){
  float s = 0.0; float amp = 1.0;
  for(int i=0;i<4;i++){ float f = pow(2.0, float(i)) * 3.0; s += amp * (sin(a*f + h1(float(i))*6.28) * 0.5 + 0.5); amp *= 0.5; }
  return s;
}
void main(){
  vec3 d = normalize(vDir);
  vec3 col = skyRad(d);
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
}`;function Je(o,e){const t={};o?t.MRT="1":t.ENVCOOL="1",e&&(t.DISC="1",t.MOUNTAINS="1");const s=o?$e:$e.replace("layout(location = 1) out highp vec4 gNormal;","");return new Ie({vertexShader:Ho,fragmentShader:s,defines:t,uniforms:{uSunDir:et.uSunDir,uSunColor:et.uSunColor,uSkyHorizon:et.uSkyHorizon,uSkyZenith:et.uSkyZenith,uSkyGlow:et.uSkyGlow,uSkyGround:et.uSkyGround,uDisc:{value:60}},side:K0,depthWrite:!1,depthTest:!1,toneMapped:!1})}class Yo{constructor(e){C(this,"dome");C(this,"cubeRT");C(this,"cubeCam");C(this,"capScene",new Ue);C(this,"pmrem");C(this,"envRT",null);this.renderer=e;const t=new W0(1,3);this.dome=new dt(t,Je(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const s=new dt(t,Je(!1,!1));s.frustumCulled=!1,this.capScene.add(s),this.cubeRT=new H0(128,{type:Ce,generateMipmaps:!1}),this.cubeCam=new Y0(.1,10,this.cubeRT),this.pmrem=new X0(e)}refreshEnvironment(e){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,e.environment=t.texture}follow(e){this.dome.position.copy(e.position),this.dome.scale.setScalar(100)}}function Xo(){const o=Ye.shadowmap_pars_fragment;if(o.includes("PILOT_PCSS"))return;const e=`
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
float getShadowOrig(`;Ye.shadowmap_pars_fragment=o.replace("float getShadow(",e)}function Ko(o,e,t){const s=new rt((Wt.x0+Wt.x1)/2,2,(Wt.z0+Wt.z1)/2);o.target.position.copy(s),o.target.updateMatrixWorld();const i=s.clone().addScaledVector(e,200);o.position.copy(i),o.updateMatrixWorld();const a=o.shadow.camera;a.position.copy(i),a.lookAt(s),a.updateMatrixWorld(!0);const n=a.matrixWorldInverse.copy(a.matrixWorld).invert(),r=[Wt.x0-3,Wt.x1+3],h=[Wt.z0-3,Wt.z1+3];let l=1/0,p=-1/0,f=1/0,c=-1/0;const v=new rt;for(const it of r)for(const b of h)for(const D of[-.5,8])v.set(it,D,b).applyMatrix4(n),l=Math.min(l,v.x),p=Math.max(p,v.x),f=Math.min(f,v.y),c=Math.max(c,v.y);let y=1/0,B=-1/0;for(const it of[we.x0,we.x1])for(const b of[we.z0,we.z1])for(const D of[-1,14])v.set(it,D,b).applyMatrix4(n),y=Math.min(y,-v.z),B=Math.max(B,-v.z);a.left=l,a.right=p,a.bottom=f,a.top=c,a.near=Math.max(.5,y-5),a.far=B+5,a.updateProjectionMatrix();const q=p-l,z=c-f,E=t/Math.max(q,z),$=Math.min(t,Math.max(256,Math.ceil(q*E/64)*64)),nt=Math.min(t,Math.max(256,Math.ceil(z*E/64)*64));o.shadow.mapSize.set($,nt),o.shadow.map&&(o.shadow.map.dispose(),o.shadow.map=null);const tt=a.far-a.near,Z=Math.max(q,z)/t;return o.shadow.bias=-.05/tt,o.shadow.normalBias=Z*2.6,o.shadow.radius=1,et.uPcss.value.set(tt,Z,2*Math.tan(.265*Math.PI/180),14),{range:tt,texelM:Z}}const t0="villacana-pilot-settings-v2";class e0{constructor(e={}){C(this,"value");C(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem(t0)??"{}")}catch{}this.value={...Ze,...t,...e},this.value.quality in Zt||(this.value.quality=Ze.quality)}set(e,t){if(this.value[e]!==t){this.value[e]=t;try{localStorage.setItem(t0,JSON.stringify(this.value))}catch{}for(const s of this.listeners)s(this.value,e)}}on(e){this.listeners.push(e)}static defaultQuality(e){return e?"performance":"balanced"}}const Zo=`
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
`,Qo=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,$o=`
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
  vec3 pEnvD = pEnv * 0.36 * ( 1.0 - 0.72 * pCov );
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
`;function wt(o){const e={color:16777215,roughness:1,metalness:0,...o.params??{}},t=o.physical?new Z0({...e,clearcoat:1}):new Q0(e);return t.shadowSide=Te,t.onBeforeCompile=s=>{if(s.uniforms.uTime=et.uTime,s.uniforms.uWind=et.uWind,s.uniforms.uSunDir=et.uSunDir,s.uniforms.uSunColor=et.uSunColor,s.uniforms.uBounce=et.uBounce,s.uniforms.uProbeOn=et.uProbeOn,s.uniforms.uProbeA=et.uProbeA,s.uniforms.uProbeB=et.uProbeB,s.uniforms.uProbeC=et.uProbeC,s.uniforms.uProbeD=et.uProbeD,s.uniforms.uProbeOrigin=et.uProbeOrigin,s.uniforms.uProbeSize=et.uProbeSize,s.uniforms.uPcss=et.uPcss,s.uniforms.uFlash=et.uFlash,s.uniforms.uCoverA=et.uCoverA,s.uniforms.uCoverB=et.uCoverB,s.uniforms.uGroundBounce=et.uGroundBounce,o.uniforms)for(const a of Object.keys(o.uniforms))s.uniforms[a]=o.uniforms[a];s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${Qo}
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
 #endif`);let i=s.fragmentShader;i=i.replace("#include <common>",`#include <common>
${Zo}
${o.surface}`),i=i.replace("#include <map_fragment>",`PS ps = pilotSurface(vPWorld, vPUv, normalize(vPNormal));
       #ifdef USE_MAP
         { vec4 mc = texture2D(map, vMapUv); ps.albedo = mix(ps.albedo, mc.rgb, mc.a); }
       #endif
       diffuseColor.rgb = ps.albedo; diffuseColor.a *= ps.alpha;
       ${o.alphaTest?`if (diffuseColor.a < ${o.alphaTest.toFixed(3)}) discard;`:""}`),i=i.replace("#include <roughnessmap_fragment>","float roughnessFactor = ps.rough;"),i=i.replace("#include <metalnessmap_fragment>","float metalnessFactor = ps.metal;"),i=i.replace("#include <normal_fragment_maps>","normal = pilotBump( normal, ps.height, ps.bump );"),i=i.replace("#include <emissivemap_fragment>","totalEmissiveRadiance += ps.emissive;"),i=i.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      { vec3 dn = dFdx(normal); vec3 dm = dFdy(normal); float var = 0.25 * (dot(dn, dn) + dot(dm, dm));
        material.roughness = clamp(sqrt(material.roughness * material.roughness + min(2.0 * var, 0.18)), 0.04, 1.0); }
      #ifdef USE_CLEARCOAT
        material.clearcoat = ps.clear; material.clearcoatRoughness = clamp(ps.ccRough, 0.03, 1.0);
      #endif`),i=i.replace("#include <lights_fragment_maps>",$o),i=i.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${o.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.25 + 0.75 * pow(back, 3.0)) * g_sunVis; reflectedLight.directDiffuse += diffuseColor.rgb * uSunColor * 0.9 * thru; }":""}`),i=i.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness, ${o.transparent?"0.0":"g_sunVis"});`),s.fragmentShader=i},t.customProgramCacheKey=()=>o.key,t}const R0=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function o0(o=new ot(1,1,1),e="stucco"){return wt({key:e,uniforms:{uTint:{value:o}},surface:R0+`
uniform vec3 uTint;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = wallUV(wp, wn);
  float big = fbm2(q * 0.33 + vPSeed * 17.0);
  float mid = fbm2(q * 2.1 + 5.0);
  float fine = vnoise2(q * 41.0);
  float trowel = fbm2(vec2(q.x * 0.9 + q.y * 0.4, q.y * 1.6) + 2.0);
  vec3 base = vec3(0.885, 0.875, 0.85) * uTint;
  base *= 0.96 + 0.06 * big;
  float patchy = smoothstep(0.56, 0.6, fbm2(q * 0.55 + 3.1 + vPSeed * 3.0));
  base *= mix(1.0, 1.025, patchy);
  float vert = step(abs(wn.y), 0.7);
  // rising damp: warm ochre tide mark at the foot with a darker splash band
  float footN = fbm2(vec2(q.x * 1.3, 0.0) + 9.0);
  float foot = 1.0 - smoothstep(0.02, 0.38 + 0.3 * footN, wp.y);
  float tide = smoothstep(0.05, 0.0, abs(wp.y - (0.38 + 0.3 * footN))) * 0.5;
  base = mix(base, vec3(0.6, 0.48, 0.32), (foot * 0.5 + tide * 0.35) * vert);
  base = mix(base, base * 0.7, (1.0 - smoothstep(0.0, 0.1, wp.y)) * vert * 0.6);
  // run-off streaks (ochre) under sills and copings
  float streakN = vnoise2(vec2(q.x * 4.1, q.y * 0.25 + vPSeed * 3.0));
  float streak = smoothstep(0.7, 0.95, streakN) * smoothstep(0.5, 2.6, wp.y) * vert;
  base = mix(base, base * vec3(0.84, 0.76, 0.62), streak * 0.4);
  // hairline cracks
  float cn = fbm2(q * 1.4 + 2.0);
  float crack = smoothstep(0.006, 0.0, abs(cn - 0.5)) * smoothstep(0.6, 0.7, fbm2(q * 0.7 + 7.0));
  base *= 1.0 - crack * 0.5;
  s.albedo = base;
  s.rough = 0.88 - 0.08 * patchy - 0.05 * trowel;
  s.height = trowel * 0.006 + mid * 0.004 + fine * 0.0008 + fbm2(q * 9.0) * 0.0018 - crack * 0.0016 - foot * 0.001 * fine;
  return s;
}`})}function Jo(){return wt({key:"painted",surface:R0+`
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
}`})}const L0=`
vec3 terracottaTile(vec2 p, float tsz, float salt, out float rough, out float h){
  Tile t = tileLattice(p, vec2(tsz), 0.0);
  float id = hash21(t.id + salt);
  float id2 = hash21(t.id + 17.3 + salt);
  vec3 c = mix(vec3(0.40, 0.155, 0.08), vec3(0.56, 0.24, 0.12), id);
  c *= 0.86 + 0.22 * id2;
  float mott = fbm2(p * 5.5 + id * 10.0);
  c *= 0.82 + 0.34 * mott;
  float chip = smoothstep(0.75, 0.9, vnoise2(p * 30.0 + id * 3.0)) * (1.0 - smoothstep(0.0, 0.02, t.edge));
  float grout = 1.0 - smoothstep(0.0035, 0.0075, t.edge);
  vec3 gc = vec3(0.17, 0.14, 0.11) * (0.85 + 0.2 * vnoise2(p * 40.0));
  c = mix(c, c * 0.72, chip);
  c *= 0.9 + 0.22 * hash21(t.id + 41.0 + salt);
  c = mix(c, gc, grout);
  rough = mix(0.42 + 0.3 * mott, 0.95, grout);
  float pores = vnoise2(p * 95.0);
  h = -grout * 0.0035 + (1.0 - grout) * (0.0012 * pores + 0.0016 * smoothstep(0.0, 0.025, t.edge)) - chip * 0.001;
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
  float grout = 1.0 - smoothstep(0.003, 0.007, de);
  c = mix(c, dotc, isDot);
  vec3 gc = vec3(0.16, 0.13, 0.1);
  c = mix(c, gc, grout);
  float wear = fbm2(p * 1.3);
  float sheen = smoothstep(0.55, 0.7, fbm2(p * 0.7 + 4.0));
  rough = mix(mix(0.22 + 0.22 * wear, 0.12, sheen), 0.95, grout);
  glaze = (1.0 - grout) * (0.7 + 0.3 * smoothstep(0.7, 0.3, wear));
  h = -grout * 0.0022 + (1.0 - grout) * 0.0008 * smoothstep(0.0, 0.03, de);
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
  float ring = step(0.5, fract(rr * 4.5 + 0.15 * sin(atan(lp.y, lp.x) * 8.0)));
  float hv = hash21(mid);
  vec3 dark = vec3(0.06, 0.06, 0.065) * (0.8 + 0.4 * hv);
  vec3 pale = vec3(0.62, 0.6, 0.55) * (0.85 + 0.25 * hv);
  vec3 c = mix(dark, pale, ring);
  float mortar = 1.0 - smoothstep(0.05, 0.22, edge);
  c = mix(c, vec3(0.32, 0.30, 0.27), mortar);
  rough = mix(0.45, 0.9, mortar);
  h = (1.0 - mortar) * 0.004 * sqrt(clamp(edge, 0.0, 1.0));
  return c;
}
`;function tn(o){return wt({key:"ground",physical:!0,uniforms:o,surface:L0+`
uniform vec4 uLaneA[8]; uniform vec4 uLaneB[8];
uniform vec4 uRectA[8]; uniform vec4 uRectB[8]; uniform vec4 uRectC[8];
uniform vec4 uMatA[4];
uniform vec4 uPool[5];
uniform vec4 uDeck;
uniform vec4 uFence;
vec3 lawn(vec2 p, out float rough, out float h){
  float n = fbm2(p * 0.8);
  float blades = vnoise2(p * vec2(160.0, 40.0)) * vnoise2(p * vec2(40.0, 170.0));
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
    c = vec3(0.86, 0.8, 0.68) * (0.92 + 0.12 * id) * (0.93 + 0.12 * fbm2(p * 3.0 + id * 5.0));
    c = mix(c, vec3(0.72, 0.62, 0.48), vein * 0.35);
    float pit = smoothstep(0.74, 0.8, vnoise2(p * 60.0));
    c *= 1.0 - pit * 0.3;
    float grout = 1.0 - smoothstep(0.0025, 0.005, t.edge);
    c = mix(c, vec3(0.42, 0.38, 0.32), grout);
    rough = mix(0.55 - 0.1 * id, 0.9, grout);
    h = -grout * 0.0035 - pit * 0.0009 + vnoise2(p * 25.0) * 0.0006;
  } else if (kind > 3.5) {
    c = lawn(p, rough, h);
  } else {
    float n = fbm2(p * 3.5);
    c = vec3(0.15, 0.10, 0.065) * (0.7 + 0.6 * n);
    float leaf = smoothstep(0.7, 0.78, vnoise2(p * 13.0 + 3.0));
    c = mix(c, vec3(0.32, 0.22, 0.10), leaf * 0.6);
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
      float petal = smoothstep(0.2, 0.14, r);
      vec3 pcol = mix(vec3(0.55, 0.03, 0.22), vec3(0.42, 0.10, 0.06), step(0.8, hash11(hc * 3.0)));
      c = mix(c, pcol, petal); rough = mix(rough, 0.6, petal); glaze *= 1.0 - petal; h += petal * 0.0006;
    }
  }
  if (kind > 0.5 && kind < 3.5) {
    // grit and wear in the margins, the odd dry leaf
    float near2 = 1.0 - smoothstep(0.0, 0.3, edgeD);
    float grit = vnoise2(p * 70.0) * fbm2(p * 4.0);
    c = mix(c, c * vec3(0.72, 0.68, 0.62), near2 * smoothstep(0.15, 0.4, grit) * 0.6);
    rough = mix(rough, 0.9, near2 * 0.5);
    vec2 lc = floor(p / 0.23);
    float hl = hash21(lc + 13.1);
    if (hl > 0.985 - 0.05 * near2) {
      vec2 o = hash22(lc + 2.0) - 0.5;
      float ang = hl * 40.0;
      vec2 f = fract(p / 0.23) - 0.5 - o * 0.4;
      f = vec2(cos(ang) * f.x - sin(ang) * f.y, sin(ang) * f.x + cos(ang) * f.y);
      float leafm = smoothstep(0.05, 0.0, length(f * vec2(1.0, 2.6)) - 0.12);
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
}`})}function en(o="terracotta"){return wt({key:o,surface:L0+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float r, h;
  vec2 q = abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, vec2(-wn.z, wn.x)), wp.y);
  s.albedo = terracottaTile(q, 0.24, 3.0, r, h);
  s.rough = r; s.height = h;
  return s;
}`})}function on(){return wt({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function nn(){return wt({key:"roof",surface:`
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
}`})}function Ae(o=new ot(.28,.14,.07),e="timber"){return wt({key:e,physical:!0,uniforms:{uTone:{value:o}},surface:`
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
}`})}function n0(o,e){return wt({key:e,uniforms:{uIron:{value:o}},surface:`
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
}`})}function sn(){return wt({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function an(){const o=wt({key:"fenceglass",transparent:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 V = normalize(cameraPosition - wp);
  float f = pow(1.0 - abs(dot(V, wn)), 4.0);
  s.albedo = vec3(0.5, 0.68, 0.64);
  s.alpha = 0.14 + 0.55 * f;
  s.rough = 0.05;
  return s;
}`});return o.transparent=!0,o.depthWrite=!1,o.side=Te,o}function De(o="leaves",e=.55){const t=wt({key:o,translucency:!0,uniforms:{uLeafRough:{value:e}},vertexBegin:`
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
}`});return t.side=Te,t}function s0(o=new ot(.2,.15,.11),e="bark"){return wt({key:e,uniforms:{uBark:{value:o}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function rn(){return wt({key:"pot",surface:`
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
}`})}function Ee(o=null,e=new ot(.78,.78,.74),t="ceramic"){return wt({key:t,physical:!0,params:o?{map:o}:{},uniforms:{uCer:{value:e}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function cn(){return wt({key:"coping",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(wp * 3.0);
  float pit = smoothstep(0.72, 0.8, vnoise(wp * 70.0));
  float vein = smoothstep(0.02, 0.0, abs(fbm3(vec3(wp.x * 2.0, wp.y * 10.0, wp.z * 2.0)) - 0.5));
  vec3 c = vec3(0.78, 0.71, 0.58) * (0.9 + 0.15 * n);
  c *= 1.0 - pit * 0.25 - vein * 0.08;
  s.albedo = c;
  s.rough = 0.6 - 0.1 * n;
  s.height = -pit * 0.001 + n * 0.0015;
  return s;
}`})}function ln(){return wt({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function un(){return wt({key:"water",physical:!0,surface:`
float caustic(vec2 p, float t){
  vec2 q = p;
  float c = 0.0;
  for (int i = 0; i < 3; i++) {
    q += vec2(sin(q.y * 1.7 + t * 0.9 + float(i)), cos(q.x * 1.5 - t * 0.7 + float(i) * 1.3)) * 0.42;
    c += 0.09 / (0.05 + abs(sin(q.x * 2.1) + sin(q.y * 2.3)));
  }
  return clamp(c * 0.35 - 0.25, 0.0, 2.5);
}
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
  Tile tt = tileLattice(fp, vec2(0.025), 0.0);
  vec3 tile = mix(vec3(0.42, 0.74, 0.86), vec3(0.62, 0.88, 0.94), hash21(tt.id));
  tile = mix(tile, vec3(0.08, 0.2, 0.55), step(0.985, hash21(tt.id + 9.0)));
  float gr = 1.0 - smoothstep(0.0012, 0.0025, tt.edge);
  tile = mix(tile, vec3(0.8, 0.85, 0.85), gr * 0.35);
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
  float cs = caustic(fp * 1.6, t);
  vec3 absorb = exp(-vec3(0.55, 0.10, 0.07) * depth * 1.6);
  s.albedo = tile * absorb * (0.65 + 1.1 * cs);
  s.rough = 0.035;
  s.height = h;
  return s;
}`})}function hn(){return wt({key:"pooltile",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = vec2(uv.x, wp.y);
  Tile t = tileLattice(q, vec2(0.025), 0.0);
  vec3 c = mix(vec3(0.38, 0.66, 0.78), vec3(0.55, 0.82, 0.9), hash21(t.id));
  c = mix(c, vec3(0.06, 0.15, 0.45), step(-0.08, wp.y) * step(wp.y, -0.02));
  float gr = 1.0 - smoothstep(0.0012, 0.0024, t.edge);
  c = mix(c, vec3(0.75), gr * 0.5);
  s.albedo = c;
  s.rough = 0.25;
  s.clear = 1.0; s.ccRough = 0.05;
  s.height = -gr * 0.0008;
  return s;
}`})}function a0(o=6){return wt({key:"lanternglass",uniforms:{uGlow:{value:o}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function fn(){const o=wt({key:"lanternpane",transparent:!0,surface:`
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
}`});return o.transparent=!0,o.depthWrite=!1,o.side=Te,o}function Kt(o,e){return wt({key:e,uniforms:{uCloth:{value:o}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function i0(o){let e=0;for(let t=0;t<o.length;t++){const s=o[t],i=o[(t+1)%o.length];e+=s[0]*i[1]-i[0]*s[1]}return e/2}function Pe(o,e,t){let s=!1;for(let i=0,a=t.length-1;i<t.length;a=i++){const n=t[i][0],r=t[i][1],h=t[a][0],l=t[a][1];r>e!=l>e&&o<(h-n)*(e-r)/(l-r)+n&&(s=!s)}return s}function Oe(o,e){const t=Math.hypot(e[0],e[1]),s=e[0]/t,i=e[1]/t;return{ox:o[0],oz:o[1],ax:s,az:i,cx:-i,cz:s}}function je(o,e,t){const s=e-o.ox,i=t-o.oz;return[s*o.ax+i*o.az,s*o.cx+i*o.cz]}function J(o,e,t){return[o.ox+o.ax*e+o.cx*t,o.oz+o.az*e+o.cz*t]}const r0=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}];class pt{constructor(){C(this,"pos",[]);C(this,"nor",[]);C(this,"uv",[]);C(this,"idx",[]);C(this,"seeds",[]);C(this,"seed",0);C(this,"extra",{});C(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(e,t){this.extra[e]||(this.extra[e]=new Array(this.vertexCount*t).fill(0),this.extraSize[e]=t)}vertex(e,t,s,i,a){const n=this.vertexCount;this.pos.push(e[0],e[1],e[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(s,i),this.seeds.push(this.seed);for(const r of Object.keys(this.extra)){const h=this.extraSize[r],l=a&&a[r]?a[r]:new Array(h).fill(0);for(let p=0;p<h;p++)this.extra[r].push(l[p])}return n}tri(e,t,s){this.idx.push(e,t,s)}quad(e,t,s,i,a=0,n=0,r){const h=c0(e,t,i),l=Math.hypot(t[0]-e[0],t[1]-e[1],t[2]-e[2]),p=Math.hypot(i[0]-e[0],i[1]-e[1],i[2]-e[2]),f=this.vertex(e,h,a,n,r),c=this.vertex(t,h,a+l,n,r),v=this.vertex(s,h,a+l,n+p,r),y=this.vertex(i,h,a,n+p,r);this.tri(f,c,v),this.tri(f,v,y)}quadUV(e,t,s,i,a,n,r,h){const l=c0(e,t,i),p=this.vertex(e,l,a[0],a[1]),f=this.vertex(t,l,n[0],n[1]),c=this.vertex(s,l,r[0],r[1]),v=this.vertex(i,l,h[0],h[1]);this.tri(p,f,c),this.tri(p,c,v)}box(e,t,s,i,a,n){this.quad([e,t,n],[i,t,n],[i,a,n],[e,a,n],e,t),this.quad([i,t,s],[e,t,s],[e,a,s],[i,a,s],-i,t),this.quad([i,t,n],[i,t,s],[i,a,s],[i,a,n],n,t),this.quad([e,t,s],[e,t,n],[e,a,n],[e,a,s],-s,t),this.quad([e,a,n],[i,a,n],[i,a,s],[e,a,s],e,-n),this.quad([e,t,s],[i,t,s],[i,t,n],[e,t,n],e,s)}obox(e,t,s,i,a,n,r,h){const l=-i,p=s,f=a/2,c=n/2,v=($,nt)=>[e+s*$+l*nt,t+i*$+p*nt],y=v(-f,-c),B=v(f,-c),q=v(f,c),z=v(-f,c),E=($,nt)=>this.quad([$[0],r,$[1]],[nt[0],r,nt[1]],[nt[0],h,nt[1]],[$[0],h,$[1]],0,r);E(B,y),E(q,B),E(z,q),E(y,z),this.quad([y[0],h,y[1]],[z[0],h,z[1]],[q[0],h,q[1]],[B[0],h,B[1]],0,0)}horizontal(e,t,s=!0,i,a=[]){const n=[...e];for(const c of a)n.push(...c);const r=e.map(c=>new Gt(c[0],c[1])),h=a.map(c=>c.map(v=>new Gt(v[0],v[1]))),l=$0.triangulateShape(r,h),p=s?[0,1,0]:[0,-1,0],f=this.vertexCount;for(const c of n){const v=i?i(c[0],c[1]):[c[0],c[1]];this.vertex([c[0],t,c[1]],p,v[0],v[1])}for(const c of l){const v=n[c[0]],y=n[c[1]],B=n[c[2]];(y[0]-v[0])*(B[1]-v[1])-(y[1]-v[1])*(B[0]-v[0])<0===s?this.tri(f+c[0],f+c[1],f+c[2]):this.tri(f+c[0],f+c[2],f+c[1])}}merge(e){const t=this.vertexCount;this.pos.push(...e.pos),this.nor.push(...e.nor),this.uv.push(...e.uv),this.seeds.push(...e.seeds);for(const s of e.idx)this.idx.push(s+t)}build(){const e=new Dt;e.setAttribute("position",new mt(this.pos,3)),e.setAttribute("normal",new mt(this.nor,3)),e.setAttribute("uv",new mt(this.uv,2)),e.setAttribute("aSeed",new mt(this.seeds,1));for(const t of Object.keys(this.extra))e.setAttribute(t,new mt(this.extra[t],this.extraSize[t]));return e.setIndex(this.vertexCount>65535?new P0(this.idx,1):new C0(this.idx,1)),e.computeBoundingSphere(),e.computeBoundingBox(),e}}function c0(o,e,t){const s=e[0]-o[0],i=e[1]-o[1],a=e[2]-o[2],n=t[0]-o[0],r=t[1]-o[1],h=t[2]-o[2];let l=i*h-a*r,p=a*n-s*h,f=s*r-i*n;const c=Math.hypot(l,p,f)||1;return l/=c,p/=c,f/=c,[l,p,f]}function Qt(o){let e=o>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function ye(o){let e=2166136261;for(let t=0;t<o.length;t++)e^=o.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function T(o,e,t){return e+(t-e)*o()}const At=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[[-164.75,18.93],[-145.08,52.69]],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},{id:"elena-south",name:"Calle Elena (south)",pts:[[-153.67,57.81],[-149,65.4]],hw:.75,front:1.9,walk:[0,2.3],kind:1},{id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.35,75.7],[-163.6,83.7],[-162.4,86.6]],hw:.85,front:2.3,walk:[0,9.6],kind:2}],ut=Oe([-154.925,38.585],[-.8685,.4956]),Bt=9.05,Q=1.65,Y=.4,Tt=3.05,vt={a0:Bt,a1:Bt+3.6,hw:2.3},pn={a0:-1.6},yt={a0:vt.a1,a1:vt.a1+19,hw:1.7,path:.95},St=Oe([-170.75,68.45],[.3,.954]),Ct=7.4,ft=1.45,Ht=2.85,Et=[-177.4,20.15],We=[[0,0,3.55],[-2.45,0,2.6],[2.45,0,2.6],[0,-2.45,2.6],[0,2.45,2.6]],ee=-.16,j={x0:-185,x1:-168.3,z0:10.6,z1:29.4},Nt={x0:-183.7,x1:-171,z0:13.6,z1:26.7,gate:[18.9,21.3]};function l0(o){const e=Math.cos(o),t=Math.sin(o);let s=0;for(const[i,a,n]of We){const r=i*e+a*t,h=i*i+a*a-n*n,l=r*r-h;l>=0&&(s=Math.max(s,r+Math.sqrt(l)))}return s}function dn(o,e,t=0){const s=o-Et[0],i=e-Et[1];for(const[a,n,r]of We)if((s-a)**2+(i-n)**2<(r+t)**2)return!0;return!1}const Mt=[{id:"walk-apron",f:ut,a0:pn.a0,a1:.02,c0:-Q,c1:Q,kind:1,y:0},{id:"walkway",f:ut,a0:0,a1:Bt,c0:-Q,c1:Q,kind:2,y:Y},{id:"walk-court",f:ut,a0:vt.a0,a1:vt.a1,c0:-2.3,c1:vt.hw,kind:2,y:Y},{id:"miguel",f:St,a0:-.6,a1:Ct,c0:-ft,c1:ft,kind:2,y:0},{id:"junction",f:Oe([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:ut,a0:yt.a0,a1:yt.a1-.5,c0:-.95,c1:yt.path,kind:1,y:Y}];function vn(o,e){return o<0?0:o>=1?Y:e>.12?Math.min(Y,o/1.65*Y):o<.5?Y/3:2*Y/3}function mn(o,e){const[t,s]=je(ut,o,e);return t>=0&&t<=vt.a1+.2&&Math.abs(s)<=vt.hw+.3?vn(t,s):t>vt.a1&&t<=yt.a1+.3&&Math.abs(s)<=yt.hw+.3?Y:0}function $t(o,e,t){let s={d:1/0,s:0,side:0},i=0;for(let a=0;a+1<o.pts.length;a++){const n=o.pts[a],r=o.pts[a+1],h=r[0]-n[0],l=r[1]-n[1],p=Math.hypot(h,l);let f=((e-n[0])*h+(t-n[1])*l)/(p*p);f=Math.max(0,Math.min(1,f));const c=n[0]+h*f,v=n[1]+l*f,y=Math.hypot(e-c,t-v);y<s.d&&(s={d:y,s:i+f*p,side:Math.sign(h*(t-n[1])-l*(e-n[0]))}),i+=p}return s}function Pt(o,e,t,s=0){const[i,a]=je(o.f,e,t);return i>=o.a0-s&&i<=o.a1+s&&a>=o.c0-s&&a<=o.c1+s}function fe(o,e,t,s,i){return[J(o,e,s),J(o,t,s),J(o,t,i),J(o,e,i)]}function gn(o,e){const t=[];for(let s=0;s+1<o.pts.length;s++){const i=o.pts[s],a=o.pts[s+1],n=a[0]-i[0],r=a[1]-i[1],h=Math.hypot(n,r),l=n/h,p=r/h,f=-p*e,c=l*e,v=.02;if(t.push([[i[0]-l*v+f,i[1]-p*v+c],[a[0]+l*v+f,a[1]+p*v+c],[a[0]+l*v-f,a[1]+p*v-c],[i[0]-l*v-f,i[1]-p*v-c]]),s>0){const y=[];for(let B=0;B<16;B++){const q=B/16*Math.PI*2;y.push([i[0]+Math.cos(q)*e,i[1]+Math.sin(q)*e])}t.push(y)}}return t}function Fe(o,e,t=0){for(const s of At)if($t(s,o,e).d<=s.hw+t)return!0;for(const s of Mt)if(Pt(s,o,e,t))return!0;return o>j.x0-t&&o<j.x1+t&&e>j.z0-t&&e<j.z1+t}function wn(){const o=[];for(const t of At)for(const s of gn(t,t.front))o.push([Rt(s)]);o.push([Rt(fe(ut,-2.6,Bt+.01,-Q-.3,Q+.3))]),o.push([Rt(fe(ut,vt.a0,vt.a1,-2.3,vt.hw))]),o.push([Rt(fe(ut,yt.a0-.01,yt.a1+.3,-1.7-.32,yt.hw+.32))]),o.push([Rt(fe(ut,yt.a1+.3,yt.a1+16,-3.2,3.2))]),o.push([Rt(fe(St,-1,Ct+.01,-ft-.3,ft+.3))]),o.push([Rt([[j.x0,j.z0],[j.x1,j.z0],[j.x1,j.z1],[j.x0,j.z1]])]);const e=[];for(let t=0;t<20;t++)e.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return o.push([Rt(e)]),o}function Rt(o){const e=o.map(i=>[i[0],i[1]]),t=e[0],s=e[e.length-1];return(t[0]!==s[0]||t[1]!==s[1])&&e.push([t[0],t[1]]),e}function xn(o,e,t){for(const s of o){if(!Pe(e,t,s[0]))continue;let i=!1;for(let a=1;a<s.length;a++)Pe(e,t,s[a])&&(i=!0);if(!i)return!0}return!1}function ve(o){return(e,t,s,i,a,n,r)=>{const h=(t+s)/2,l=(i+a)/2,p=o.p[0]+o.d[0]*h+o.n[0]*l,f=o.p[1]+o.d[1]*h+o.n[1]*l;e.obox(p,f,o.d[0],o.d[1],Math.abs(s-t),Math.abs(a-i),n,r)}}function u0(o,e,t,s,i,a,n,r){const h=-i,l=s,p=(v,y)=>[e+s*v+h*y,t+i*v+l*y],f=.5,c=.13;o.ironB.obox(e,t,s,i,.014,.014,a+f+.2,n);for(let v=a+f+.24;v<n-.04;v+=.09)o.ironB.obox(e,t,s,i,.03,.008,v,v+.05);for(const[v,y]of[[-c,-c],[c,-c],[c,c],[-c,c]]){const[B,q]=p(v,y);o.ironB.obox(B,q,s,i,.022,.022,a,a+f)}o.ironB.obox(e,t,s,i,.3,.3,a-.035,a),o.ironB.obox(e,t,s,i,.16,.16,a-.09,a-.035),o.ironB.obox(e,t,s,i,.32,.32,a+f,a+f+.035),o.ironB.obox(e,t,s,i,.24,.24,a+f+.035,a+f+.08),o.ironB.obox(e,t,s,i,.15,.15,a+f+.08,a+f+.13),o.ironB.obox(e,t,s,i,.06,.06,a+f+.13,a+f+.21);for(const v of[a+f*.5])for(const y of[-1,1]){const[B,q]=p(y*c,0);o.ironB.obox(B,q,s,i,.012,c*2,v-.006,v+.006);const[z,E]=p(0,y*c);o.ironB.obox(z,E,s,i,c*2,.012,v-.006,v+.006)}o.pane.obox(e,t,s,i,c*2-.01,c*2-.01,a+.005,a+f-.005),o.ironB.obox(e,t,s,i,.035,.035,a+f*.62,a+f-.01),r.push({x:e,y:a+f*.52,z:t})}function h0(o,e,t,s,i,a,n,r){const h=[e.d[0]*Math.cos(n)*r+e.n[0]*Math.sin(n),e.d[1]*Math.cos(n)*r+e.n[1]*Math.sin(n)],l=e.p[0]+e.d[0]*t+e.n[0]*.03,p=e.p[1]+e.d[1]*t+e.n[1]*.03,f=l+h[0]*(s/2),c=p+h[1]*(s/2),v=[h[0]*r,h[1]*r];o.timber.obox(f,c,v[0],v[1],s,.035,i,i+.06),o.timber.obox(f,c,v[0],v[1],s,.035,a-.06,a);for(const y of[-1,1])o.timber.obox(f+h[0]*y*(s/2-.025),c+h[1]*y*(s/2-.025),v[0],v[1],.05,.035,i,a);for(let y=i+.08;y<a-.08;y+=.055)o.timber.obox(f,c,v[0],v[1],s-.08,.026,y,y+.035)}function se(o,e,t,s,i,a,n){e(o.timber,t,t+.05,n,n+.035,i,a),e(o.timber,s-.05,s,n,n+.035,i,a),e(o.timber,t,s,n,n+.035,i,i+.06),e(o.timber,t,s,n,n+.035,a-.06,a);for(let h=i+.08;h<a-.08;h+=.055)e(o.timber,t+.04,s-.04,n+.005,n+.035-.004,h,h+.035)}function f0(o,e,t,s,i,a,n){const r=s/2+.06,h=.016;for(let l=t-r+.05;l<=t+r-.04;l+=.105)e(o.ironG,l-h/2,l+h/2,n-h,n,i-.02,a+.02);for(const l of[i+.05,(i+a)/2,a-.05])e(o.ironG,t-r,t+r,n-h*1.4,n+.004,l-.012,l+.012),e(o.ironG,t-r-.01,t-r+.01,.01,n,l-.01,l+.01),e(o.ironG,t+r-.01,t+r+.01,.01,n,l-.01,l+.01);for(let l=i+.2;l<a-.1;l+=.3)e(o.ironG,t-r-.008,t-r+.008,.02,n,l-.008,l+.008),e(o.ironG,t+r-.008,t+r+.008,.02,n,l-.008,l+.008);e(o.painted,t-r-.08,t+r+.08,0,n+.07,a+.03,a+.1),e(o.painted,t-r-.04,t+r+.04,0,n+.04,a+.1,a+.15),e(o.terra,t-r-.05,t+r+.05,0,n+.05,i-.1,i-.03)}function ae(o,e,t,s,i,a){const n=s/2,r=.17;e(o.glass,t-n,t+n,-.02,.006,i,a),e(o.painted,t-n-.12,t-n,0,r,i-.02,a+.12),e(o.painted,t+n,t+n+.12,0,r,i-.02,a+.12),e(o.painted,t-n-.12,t+n+.12,0,r,a,a+.12),e(o.painted,t-n-.17,t+n+.17,0,r-.03,a+.12,a+.17),e(o.timberDark,t-.02,t+.02,0,.02,i,a),e(o.timberDark,t-n,t+n,0,.02,i+(a-i)*.62,i+(a-i)*.62+.04),e(o.terra,t-n-.14,t+n+.14,0,r+.07,i-.06,i),e(o.painted,t-n-.1,t+n+.1,0,r-.02,i-.11,i-.06)}function Ge(o,e,t,s,i){const a=s/2,n=2.12,r=i()<.7?o.timber:o.timberDark;e(r,t-a,t+a,-.04,0,0,n);const h=s>1.15?2:1,l=s/h;for(let p=0;p<h;p++){const f=t-a+p*l;for(let c=0;c<3;c++){const v=.18+c*.64;e(r,f+.09,f+l-.09,0,.022,v,v+.52)}e(o.ironB,f+l*(p===0?.85:.15)-.015,f+l*(p===0?.85:.15)+.015,0,.06,1,1.06)}e(o.timberDark,t-a-.09,t-a,-.04,.1,0,n+.09),e(o.timberDark,t+a,t+a+.09,-.04,.1,0,n+.09),e(o.timberDark,t-a-.09,t+a+.09,-.04,.1,n,n+.09),e(o.painted,t-a-.24,t-a-.09,0,.2,0,n+.24),e(o.painted,t+a+.09,t+a+.24,0,.2,0,n+.24),e(o.painted,t-a-.24,t+a+.24,0,.2,n+.09,n+.24),e(o.terra,t-a-.05,t+a+.05,0,.34,0,.11),e(o.ceramic,t+a+.32,t+a+.54,0,.015,1.55,1.72)}function bn(o,e,t,s){e(o.painted,t-.13,t+.13,0,.03,s-.08,s+.08);for(let i=-2;i<=2;i++)e(o.ironB,t-.1,t+.1,0,.035,s+i*.028-.006,s+i*.028+.006)}function p0(o,e,t,s){e(o.painted,t-.045,t+.045,.04,.13,.12,s-.15);for(let i=.6;i<s-.3;i+=1.2)e(o.ironB,t-.06,t+.06,0,.05,i,i+.03);e(o.painted,t-.05,t+.12,.04,.16,0,.14),e(o.painted,t-.11,t+.11,0,.2,s-.22,s-.12)}function yn(o,e,t,s){ae(o,e,t,.85,s+.1,s+2.15),e(o.painted,t-.85,t+.85,0,.55,s-.1,s),e(o.ironB,t-.85,t+.85,.5,.54,s+.92,s+.96);for(let i=t-.82;i<=t+.83;i+=.11)e(o.ironB,i-.007,i+.007,.515,.53,s,s+.93);e(o.ironB,t-.86,t-.84,0,.54,s+.92,s+.96),e(o.ironB,t+.84,t+.86,0,.54,s+.92,s+.96)}function Sn(o,e,t,s,i,a){e(o.ironB,t-.015,t+.015,0,.26,s+.33,s+.36),e(o.ironB,t-.04,t+.04,0,.02,s+.2,s+.42),e(o.lantern,t-.07,t+.07,.17,.31,s,s+.28),e(o.ironB,t-.095,t+.095,.145,.335,s+.28,s+.33),e(o.ironB,t-.05,t+.05,.19,.29,s+.33,s+.38),e(o.ironB,t-.08,t+.08,.16,.32,s-.04,s);const n=a.p[0]+a.d[0]*t+a.n[0]*.24,r=a.p[1]+a.d[1]*t+a.n[1]*.24;i.push({x:n,y:s+.14,z:r,hanging:!1})}function Mn(o,e,t,s){const i=ve(e),a=e.len;if(a<1.4)return;const n=Math.max(1,Math.floor((a-.6)/2.5)),r=a/n,h=e.H>4.5;for(let l=0;l<n;l++){const p=r*(l+.5),f=t();if(f<.42?(ae(o,i,p,.95,.85,1.95),t()<.6&&(se(o,i,p-.46,p-.01,.86,1.94,.008),se(o,i,p+.01,p+.46,.86,1.94,.008)),f0(o,i,p,.95,.85,1.95,.26),t()<.5&&bn(o,i,p+.85,.32)):f<.62?Ge(o,i,p,t()<.5?1:1.4,t):f<.78&&(ae(o,i,p,.6,1.25,1.85),f0(o,i,p,.6,1.25,1.85,.12)),h){const c=t();if(c<.55){ae(o,i,p,.9,3.55,4.85);const v=d0(t)*1.3+.15,y=d0(t)*1.3+.15;h0(o,e,p-.58,.46,3.55,4.85,Math.PI-v,1),h0(o,e,p+.58,.46,3.55,4.85,y,1)}else c<.75?yn(o,i,p,3.3):c<.85&&(ae(o,i,p,.9,3.55,4.85),se(o,i,p-.46,p-.01,3.56,4.84,.06),se(o,i,p+.01,p+.46,3.56,4.84,.06))}l%3===1&&t()<.7&&Sn(o,i,Math.min(a-.3,p+r*.5),2.25,s,e)}a>3&&t()<.75&&p0(o,i,.25,e.H),a>7&&t()<.5&&p0(o,i,a-.25,e.H)}function d0(o){return o()}function zn(o,e){const t=ve(e);t(o.stucco,-.02,e.len+.02,-.22,0,e.H,e.H+.55),t(o.painted,-.04,e.len+.04,-.25,.04,e.H+.55,e.H+.62)}function Se(o,e){const a=e.H-.06,n=(v,y)=>[e.p[0]+e.d[0]*v+e.n[0]*y,e.p[1]+e.d[1]*v+e.n[1]*y],r=n(-.05,.42),h=n(e.len+.05,.42),l=n(e.len+.05,-1.7),p=n(-.05,-1.7),f=Math.hypot(.42+1.7,.75);o.roof.quadUV([r[0],a,r[1]],[h[0],a,h[1]],[l[0],a+.75,l[1]],[p[0],a+.75,p[1]],[0,0],[e.len+.1,0],[e.len+.1,f],[0,f]),o.soffit.quad([h[0],a-.04,h[1]],[r[0],a-.04,r[1]],[p[0],a+.75-.04,p[1]],[l[0],a+.75-.04,l[1]]),ve(e)(o.terra,-.05,e.len+.05,.42-.06,.42,a-.12,a)}function oe(o,e,t,s,i,a,n,r){const h=new to;h.moveTo(-t,s),h.lineTo(-a,s),h.lineTo(-a,n),h.absarc(0,n,a,Math.PI,0,!0),h.lineTo(a,s),h.lineTo(t,s),h.lineTo(t,i),h.lineTo(-t,i),h.lineTo(-t,s);const l=new eo(h,{depth:r,bevelEnabled:!1,curveSegments:28}),[p,f]=J(o,e,0),c=new Ft().makeBasis(new rt(o.az,0,-o.ax),new rt(0,1,0),new rt(o.ax,0,o.az));return c.setPosition(p,0,f),l.applyMatrix4(c),l}function st(o,e,t,s,i,a,n,r){const[h,l]=J(e,(t+s)/2,(i+a)/2);o.obox(h,l,e.ax,e.az,s-t,a-i,n,r)}function kn(o){const e=new ie;e.name="architecture";const t={stucco:new pt,painted:new pt,glass:new pt,timber:new pt,timberDark:new pt,ironG:new pt,ironB:new pt,terra:new pt,roof:new pt,lantern:new pt,ceramic:new pt,rubber:new pt,soffit:new pt,pane:new pt},s=[],i=[],a=[],n=[],r=[],h=wn(),l=r0.filter(u=>!u.passage||u.passage==="Calle Elena covered walkway").map(u=>[Rt(u.ring),...u.holes.map(Rt)]);let p=[];try{p=Ke.difference(Ke.union(l[0],...l.slice(1)),...h)}catch(u){console.warn("pilot: clipping failed",u),p=l.map(m=>m)}const f=(u,m)=>{for(const x of r0)if(Pe(u,m,x.ring)){const w=ye(x.id)/4294967296;return x.floors>=2?5.75+w*.5:x.floors===1?3.15+w*.3:2.6}return 5.9};for(const u of p){const m=u[0];if(Math.abs(i0(m))<1.5)continue;let x=0,w=0;for(const H of m)x+=H[0],w+=H[1];x/=m.length,w/=m.length;let P=f(x,w);if(!Pe(x,w,m)){const H=m[0],d=m[1];P=f((H[0]+d[0])/2+.01,(H[1]+d[1])/2+.01)}t.stucco.seed=ye(String(x.toFixed(1)))%997/997;const F=Qt(ye(x.toFixed(1)+"/"+w.toFixed(1)))()<.62,U=u.map((H,d)=>{const g=H.slice(0,-1),S=i0(g);return(d===0?S>0:S<0)?g:g.slice().reverse()});for(const H of U)for(let d=0;d<H.length;d++){const g=H[d],S=H[(d+1)%H.length],A=S[0]-g[0],R=S[1]-g[1],V=Math.hypot(A,R);if(V<.05)continue;const _=[A/V,R/V],L=[_[1],-_[0]];t.stucco.quad([S[0],-.02,S[1]],[g[0],-.02,g[1]],[g[0],P,g[1]],[S[0],P,S[1]],0,-.02);const G=(g[0]+S[0])/2+L[0]*.5,O=(g[1]+S[1])/2+L[1]*.5;let N="back";for(const X of At)$t(X,G,O).d<X.front+.6&&(N="lane");G>j.x0&&G<j.x1&&O>j.z0&&O<j.z1&&(N="pool");{const X=Et[0]-G,ct=Et[1]-O,lt=Math.hypot(X,ct);N==="back"&&lt<30&&(X*L[0]+ct*L[1])/lt>.55&&V>2.5&&(N="pool")}(Pt(Mt[0],G,O,.6)||Pt(Mt[1],G,O,.8)||Pt(Mt[3],G,O,.8))&&(N="back");const W={p:g,d:_,n:L,len:V,H:P};if(N==="lane"||N==="pool"){const X=Qt(ye(g[0].toFixed(2)+","+g[1].toFixed(2)));Mn(t,W,X,i),X()<.35&&V>2&&a.push({p:g,q:S,n:L,top:Math.min(P,3.2)})}d<0||H!==U[0]||(F||N==="lane"?V>.8&&Se(t,W):V>.3&&zn(t,W))}try{t.painted.horizontal(U[0],P,!0,void 0,U.slice(1))}catch{}}const c=ut,v=6.15,y=Bt;st(t.stucco,c,0,y,-Q-.3,-Q,0,v),st(t.stucco,c,0,y,Q,Q+.3,0,v),st(t.painted,c,0,y,-Q,Q,Tt,Tt+.25),st(t.stucco,c,0,y,-Q-.3,Q+.3,v-.2,v);for(const u of[-Q,Q-.07])st(t.painted,c,0,y,u,u+.07,Tt-.08,Tt);for(let u=1.5;u<y;u+=2.2)st(t.timberDark,c,u,u+.14,-Q,Q,Tt-.16,Tt);st(t.terra,c,1,vt.a1,-Q,.12,0,Y-.001),st(t.terra,c,1.65,vt.a1,.12,Q,0,Y-.001),st(t.terra,c,vt.a0,vt.a1,-2.3,vt.hw,0,Y-.001);const B=Y/3;for(let u=0;u<2;u++){const m=u*.5;st(t.painted,c,m,m+.5,-Q,.12,0,(u+1)*B-.03),st(t.terra,c,m+.04,m+.5,-Q,.12,(u+1)*B-.03,(u+1)*B),st(t.painted,c,m,m+.04,-Q,.12,(u+1)*B-.03,(u+1)*B+.004)}st(t.painted,c,1,1.04,-Q,.12,Y-.03,Y+.004);{const m=Q,x=J(c,0,.12),w=J(c,0,m),P=J(c,1.65,.12),F=J(c,1.65,m);t.rubber.quad([x[0],.005,x[1]],[w[0],.005,w[1]],[F[0],Y,F[1]],[P[0],Y,P[1]]),t.painted.quad([x[0],0,x[1]],[P[0],0,P[1]],[P[0],Y,P[1]],[x[0],.005,x[1]])}const q=[];q.push(oe(c,-.3,Q+.3,0,v,Q-.05,2.25,.3)),q.push(oe(c,y-.3,Q+.3,Y-.01,v,1.15,Y+1.95,.32));for(const[u,m]of[[y-.36,y-.3],[y+.02,y+.08]])for(const x of[-1,1])st(t.painted,c,u,m,x*1.15,x*Q,Y+1.88,Y+1.98);for(const u of[-1,1])st(t.painted,c,y-.36,y+.08,u*1.15-.04,u*1.15+.04,Y+1.88,Y+1.98);for(const u of[-1,1])st(t.painted,c,-.36,-.28,u*(Q-.05),u*(Q+.3),2.18,2.28);const z=vt;st(t.stucco,c,z.a0,z.a1+.3,-2.3-.3,-2.3,0,3.4),st(t.stucco,c,z.a0,z.a1+.3,z.hw,z.hw+.3,0,3.4);for(const[u,m]of[[-2.3,"36"],[z.hw,"34"]]){const x=Math.sign(u),w=(z.a0+z.a1)/2+.2;st(t.timberDark,c,w-.55,w+.55,u-x*.03,u,Y,Y+1.95);for(let F=-.5;F<=.51;F+=.1)st(t.ironB,c,w+F-.008,w+F+.008,u-x*.075,u-x*.055,Y,Y+1.95);st(t.ironB,c,w-.55,w+.55,u-x*.085,u-x*.045,Y+1.9,Y+1.96),st(t.ironB,c,w-.55,w+.55,u-x*.085,u-x*.045,Y+.95,Y+.99),st(t.painted,c,w-.72,w+.72,u-x*.12,u,Y+1.95,Y+2.1);const P=J(c,w+.75,u-x*.02);r.push({x:P[0],y:Y+1.6,z:P[1],nx:-c.cx*x,nz:-c.cz*x,text:m,w:.2})}const E=yt,$=Y+2.25;for(const u of[-1,1]){st(t.stucco,c,E.a0,E.a1+.3,u*E.hw,u*(E.hw+.3),0,$),st(t.painted,c,E.a0,E.a1+.3,u*(E.hw-.04),u*(E.hw+.34),$,$+.07),st(t.painted,c,E.a0+.3,E.a1-.3,u*E.path,u*(E.path+.1),Y,Y+.16);const m=J(c,u>0?E.a0+.4:E.a1-.4,u*E.hw),x=J(c,u>0?E.a1-.4:E.a0+.4,u*E.hw);a.push({p:m,q:x,n:[-c.cx*u,-c.cz*u],top:$+.05});for(let w=E.a0+.6;w<E.a1-.4;w+=.6){const[P,F]=J(c,w,u*(E.path+E.hw)/2+u*.05);n.push({x:P,z:F,nx:c.cx*u,nz:c.cz*u,width:E.hw-E.path-.12,lane:"garden",s:w})}}st(t.terra,c,E.a0,E.a1+.3,-1.7,E.hw,0,Y-.001),q.push(oe(c,E.a1+.3,E.hw+.3,0,$+.35,.62,Y+1.75,.3)),st(t.timberDark,c,E.a1+.42,E.a1+.47,-.65,.65,Y,Y+2.4),st(t.painted,c,E.a1+.27,E.a1+.64,-1.7-.34,E.hw+.34,$+.35,$+.42);const nt=Y+2.55,tt=E.a1-1;for(let u=E.a0+.9;u<=tt;u+=2.6)for(const m of[-1,1])st(t.timberDark,c,u-.06,u+.06,m*(E.hw-.12)-.06,m*(E.hw-.12)+.06,Y,nt);for(const u of[-1,1])st(t.timberDark,c,E.a0+.6,tt+.2,u*(E.hw-.12)-.07,u*(E.hw-.12)+.07,nt,nt+.16);for(let u=E.a0+.7;u<=tt;u+=1)st(t.timberDark,c,u-.06,u+.06,-1.7-.15,E.hw+.15,nt+.16,nt+.21);a.push({p:J(c,z.a0+.2,z.hw),q:J(c,z.a1-.2,z.hw),n:[-c.cx,-c.cz],top:3.4}),a.push({p:J(c,z.a1-.2,-2.3),q:J(c,z.a0+.2,-2.3),n:[c.cx,c.cz],top:3.4});for(const u of[-1,1]){const m=u*Q,x=J(c,0,m),w=J(c,y,m),P=u>0,F=P?[c.ax,c.az]:[-c.ax,-c.az],U={p:P?x:w,d:F,n:[F[1],-F[0]]},H=ve(U),d=Y,g=Qt(u>0?11:23);(u>0?[2.4,5,7.6]:[1.8,4.6,7.2]).forEach((A,R)=>{const V=A;(R+(u>0?0:1))%2===0?Ge(t,(L,G,O,N,W,X,ct)=>H(L,G,O,N,W,X+d,ct+d),V,1.3,g):(ae(t,((_,L,G,O,N,W,X)=>H(_,L,G,O,N,W,X)),V,.8,d+1,d+2.1),se(t,H,V-.4,V-.01,d+1,d+2.1,.01),se(t,H,V+.01,V+.4,d+1,d+2.1,.01))})}for(const u of[3,7]){const[m,x]=J(c,u,0);u0(t,m,x,c.ax,c.az,Tt-1,Tt,s),i.push({x:m,y:Tt-.74,z:x,hanging:!0})}{const u=J(c,-.3,Q+.3),m=J(c,-.3,-Q-.3),x=m[0]-u[0],w=m[1]-u[1],P=Math.hypot(x,w),F=[x/P,w/P];Se(t,{p:u,d:F,n:[F[1],-F[0]],len:P,H:v});const U=J(c,-.32,-Q+.1);r.push({x:U[0],y:2.55,z:U[1],nx:-c.ax,nz:-c.az,text:"CALLE ELENA",w:.9})}const Z=St,it=6.05;st(t.stucco,Z,0,Ct,-ft-.3,-ft,0,it),st(t.stucco,Z,0,Ct,ft,ft+.3,0,it),st(t.painted,Z,0,Ct,-ft,ft,Ht,Ht+.25),st(t.stucco,Z,0,Ct,-ft-.3,ft+.3,it-.2,it);for(let u=1.2;u<Ct;u+=1.9)st(t.timberDark,Z,u,u+.14,-ft,ft,Ht-.16,Ht);q.push(oe(Z,-.3,ft+.3,0,it,ft-.1,2.05,.3)),q.push(oe(Z,Ct-.3,ft+.3,0,it,1.1,1.85,.3));{const[u,m]=J(Z,3.4,0);u0(t,u,m,Z.ax,Z.az,Ht-.98,Ht,s),i.push({x:u,y:Ht-.72,z:m,hanging:!0});const x=J(Z,-.3,-ft-.3),w=J(Z,-.3,ft+.3),P=w[0]-x[0],F=w[1]-x[1],U=Math.hypot(P,F),H=[P/U,F/U];Se(t,{p:x,d:H,n:[H[1],-H[0]],len:U,H:it});const d=J(Z,1.6,ft-.01);r.push({x:d[0],y:1.95,z:d[1],nx:-Z.cx,nz:-Z.cz,text:"CALLE MIGUEL",w:.8});for(const[g,S]of[[2.4,-ft],[5.6,ft]]){const A=Math.sign(S),R=J(Z,0,S),V=J(Z,Ct,S),_=A>0,L=_?[Z.ax,Z.az]:[-Z.ax,-Z.az],G={p:_?R:V,d:L,n:[L[1],-L[0]]};Ge(t,ve(G),_?g:Ct-g,1,Qt(Math.round(g*10)))}}{const u=At.find(A=>A.id==="miguel-inner"),m=u.pts[u.pts.length-2],x=u.pts[u.pts.length-1],w={ox:m[0],oz:m[1],ax:(x[0]-m[0])/Math.hypot(x[0]-m[0],x[1]-m[1]),az:(x[1]-m[1])/Math.hypot(x[0]-m[0],x[1]-m[1]),cx:0,cz:0};w.cx=-w.az,w.cz=w.ax;const P=Math.hypot(x[0]-m[0],x[1]-m[1]);q.push(oe(w,P-.6,2.6,0,3.6,.85,2,.35)),st(t.timberDark,w,P+.4,P+.45,-1,1,0,3),st(t.stucco,w,P-.25,P+.45,-1,-.85,0,3),st(t.stucco,w,P-.25,P+.45,.85,1,0,3);const F=J(w,P-.6,2.6),U=J(w,P-.6,-2.6),H=U[0]-F[0],d=U[1]-F[1],g=Math.hypot(H,d),S=[H/g,d/g];Se(t,{p:F,d:S,n:[S[1],-S[0]],len:g,H:3.6})}const b=(u,m)=>xn(p,u,m),D=(u,m)=>Pt(Mt[1],u,m,.35)||Pt(Mt[2],u,m,.35)||Pt(Mt[3],u,m,.35)||Pt(Mt[0],u,m,.1);for(const u of At){let m=0;for(let x=0;x+1<u.pts.length;x++){const w=u.pts[x],P=u.pts[x+1],F=Math.hypot(P[0]-w[0],P[1]-w[1]),U=[(P[0]-w[0])/F,(P[1]-w[1])/F];for(const H of[-1,1]){const d=[-U[1]*H,U[0]*H],g=.3;let S=null,A=null;const R=_=>{if(S===null)return;const L=S,G=_,O=w[0]+U[0]*((L+G)/2)+d[0]*(u.hw+.06),N=w[1]+U[1]*((L+G)/2)+d[1]*(u.hw+.06);t.painted.obox(O,N,U[0],U[1],G-L,.12,0,.2),S=null},V=_=>{if(A===null)return;const L=A,G=_;if(G-L>.5){const O=u.front+.13,N=w[0]+U[0]*((L+G)/2)+d[0]*O,W=w[1]+U[1]*((L+G)/2)+d[1]*O,X=1.85;t.stucco.obox(N,W,U[0],U[1],G-L,.26,-.02,X),t.painted.obox(N,W,U[0],U[1],G-L+.02,.32,X,X+.06),t.painted.obox(N,W,U[0],U[1],G-L,.2,X+.06,X+.12);const ct=[w[0]+U[0]*L+d[0]*u.front,w[1]+U[1]*L+d[1]*u.front],lt=[w[0]+U[0]*G+d[0]*u.front,w[1]+U[1]*G+d[1]*u.front];a.push({p:ct,q:lt,n:[-d[0],-d[1]],top:X+.1})}A=null};for(let _=0;_<F;_+=g){const L=_+g/2,G=w[0]+U[0]*L+d[0]*(u.hw+.06),O=w[1]+U[1]*L+d[1]*(u.hw+.06);let N=!b(G,O)&&!D(G,O);for(const xt of At)xt!==u&&$t(xt,G,O).d<xt.hw+.1&&(N=!1);for(const xt of Mt)Pt(xt,G,O,.05)&&(N=!1);G>j.x0&&G<j.x1&&O>j.z0&&O<j.z1&&(N=!1),N&&S===null&&(S=_),N||R(_);const W=w[0]+U[0]*L+d[0]*(u.front+.15),X=w[1]+U[1]*L+d[1]*(u.front+.15);let ct=!b(W,X)&&!D(W,X)&&!Fe(W,X,.3);for(const xt of At)xt!==u&&$t(xt,W,X).d<xt.front+.05&&(ct=!1);Math.hypot(W+145.08,X-52.69)<3.3&&(ct=!1),ct&&A===null&&(A=_),ct||V(_);const lt=(u.hw+.15+u.front)/2,bt=w[0]+U[0]*L+d[0]*lt,zt=w[1]+U[1]*L+d[1]*lt;N&&!b(bt,zt)&&!Fe(bt,zt,.1)&&Math.round(L/g)%2===0&&n.push({x:bt,z:zt,nx:d[0],nz:d[1],width:u.front-u.hw-.2,lane:u.id,s:m+L})}R(F),V(F)}m+=F}}t.painted.obox((j.x0+j.x1)/2,j.z1+.1,1,0,j.x1-j.x0,.2,0,.5);const k=(u,m,x=!0,w="")=>{if(!u.vertexCount)return;const P=new dt(u.build(),m);P.castShadow=x,P.receiveShadow=!0,P.name=w,e.add(P)};k(t.stucco,o.stucco,!0,"stucco"),k(t.painted,o.painted,!0,"painted"),k(t.glass,o.glass,!1,"glass"),k(t.timber,o.timber,!0,"timber"),k(t.timberDark,o.timberDark,!0,"timberDark"),k(t.ironG,o.ironGreen,!0,"ironG"),k(t.ironB,o.ironBlack,!0,"ironB"),k(t.terra,o.terracotta,!0,"terra"),k(t.roof,o.roof,!0,"roof"),k(t.soffit,o.painted,!1,"soffit"),k(t.lantern,o.lanternPane,!1,"lantern"),k(t.pane,o.lanternPane,!1,"lantern-panes");{const u=new J0(.032,12,8);for(const m of s){const x=new dt(u,o.bulb);x.position.set(m.x,m.y,m.z),x.scale.set(1,1.35,1),e.add(x)}}k(t.ceramic,o.ceramicBlue,!1,"ceramic"),k(t.rubber,o.rubber,!1,"rubber");for(const u of q){const m=new dt(u,o.stucco);m.castShadow=!0,m.receiveShadow=!0,e.add(m)}return{group:e,masses:p,lanterns:i,climbers:a,beds:n,signs:r,bulbs:s}}class Ut{constructor(e,t,s=!0){C(this,"mats",[]);C(this,"cols",[]);this.geo=e,this.mat=t,this.cast=s}add(e,t){this.mats.push(e.clone()),this.cols.push(t.clone())}build(e){if(!this.mats.length)return null;const t=new oo(this.geo,this.mat,this.mats.length);for(let s=0;s<this.mats.length;s++)t.setMatrixAt(s,this.mats[s]),t.setColorAt(s,this.cols[s]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=e,t.computeBoundingSphere(),t}}function Re(o=.42){const e=[[0,0],[o*.45,.25],[o*.5,.5],[o*.32,.78],[0,1],[-o*.32,.78],[-o*.5,.5],[-o*.45,.25]],t=[],s=[],i=[];for(const[r,h]of e)t.push(r,h,-Math.abs(r)*.35),s.push(r/o+.5,h),i.push(0,0,1);const a=[];for(let r=1;r<e.length-1;r++)a.push(0,r,r+1);const n=new Dt;return n.setAttribute("position",new mt(t,3)),n.setAttribute("normal",new mt(i,3)),n.setAttribute("uv",new mt(s,2)),n.setIndex(a),n.computeVertexNormals(),n}function v0(o=.16,e=.5){const t=[[0,0],[o*.5,.12],[o*.48,.45],[o*.28,.78],[0,1],[-o*.28,.78],[-o*.48,.45],[-o*.5,.12]],s=[],i=[];for(const[r,h]of t)s.push(r,h,-Math.abs(r)*e-h*h*.12),i.push(r/o+.5,h);const a=[];for(let r=1;r<t.length-1;r++)a.push(0,r,r+1);const n=new Dt;return n.setAttribute("position",new mt(s,3)),n.setAttribute("uv",new mt(i,2)),n.setIndex(a),n.computeVertexNormals(),n}function m0(o=3){const e=[],t=[],s=[];for(let a=0;a<o;a++){const n=a/o*Math.PI*2,r=e.length/3,h=[[0,0,0]];for(let l=0;l<=6;l++){const p=(l/6-.5)*1.6,f=1-Math.abs(p)*.3,c=n+p*.55;h.push([Math.cos(c)*f,Math.sin(c)*f,.25+Math.abs(p)*.1])}for(const l of h)e.push(l[0],l[2],l[1]),t.push(.5+l[0]*.5,.5+l[1]*.5);for(let l=1;l<h.length-1;l++)s.push(r,r+l,r+l+1)}const i=new Dt;return i.setAttribute("position",new mt(e,3)),i.setAttribute("uv",new mt(t,2)),i.setIndex(s),i.computeVertexNormals(),i}function Pn(o=22,e=.75){const t=[],s=[],i=[],n=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),s.push(.45,0,.55,0,.55,.3,.45,.3),i.push(n,n+1,n+2,n,n+2,n+3);for(let h=0;h<o;h++){const l=(h/(o-1)-.5)*Math.PI*1.25,p=Math.sin(l),f=Math.cos(l),c=.028,v=t.length/3,y=q=>-q*q*.18*(.6+Math.abs(l)),B=4;for(let q=0;q<=B;q++){const z=q/B,E=z*e,$=c*(1-z*.6),nt=p*E,tt=.55+f*E,Z=y(z)+Math.abs(p)*.05*z;t.push(nt-f*$,tt+p*$,Z,nt+f*$,tt-p*$,Z-.01),s.push(0,z,1,z)}for(let q=0;q<B;q++){const z=v+q*2;i.push(z,z+1,z+3,z,z+3,z+2)}}const r=new Dt;return r.setAttribute("position",new mt(t,3)),r.setAttribute("uv",new mt(s,2)),r.setIndex(i),r.computeVertexNormals(),r}function Cn(o=2.4,e=26){const t=[],s=[],i=[],a=r=>[0,Math.sin(r*1.7)*o*.55,-r*o*.15-r*r*o*.55];for(let r=0;r<e;r++){const h=.15+r/e*.85,[l,p,f]=a(h);for(const c of[-1,1]){const v=.5*Math.sin(h*Math.PI)+.12,y=t.length/3,B=l+c*v,q=p-v*.35,z=f+v*.1;t.push(l,p,f,l,p+.04,f,B,q,z),s.push(.5,0,.5,.1,c>0?1:0,1),i.push(y,y+1,y+2)}}const n=new Dt;return n.setAttribute("position",new mt(t,3)),n.setAttribute("uv",new mt(s,2)),n.setIndex(i),n.computeVertexNormals(),n}const g0=new Ft,w0=new T0,x0=new no,b0=new rt,y0=new rt;function kt(o,e,t,s,i,a,n,r,h){x0.set(i,a,n,"YXZ"),w0.setFromEuler(x0),b0.set(e,t,s),y0.set(r,r,r),g0.compose(b0,w0,y0),o.add(g0,h)}function It(o,e=0){return e===1?new ot(T(o,.03,.06),T(o,.09,.15),T(o,.025,.045)):e===2?new ot(T(o,.08,.14),T(o,.16,.24),T(o,.04,.07)):new ot(T(o,.035,.08),T(o,.1,.19),T(o,.025,.05))}function Tn(o){return new ot(T(o,.55,.78),T(o,.015,.05),T(o,.2,.36))}function An(o,e,t,s,i=[]){const a=new ie;a.name="foliage";const n=Qt(20261212),r=new Ut(Re(),o.leaves),h=new Ut(Re(.55),o.leaves),l=new Ut(Re(.7),o.leaves),p=new Ut(m0(3),o.bracts),f=new Ut(m0(5),o.bracts,!1),c=new Ut(Pn(),o.fronds),v=new Ut(Cn(),o.fronds),y=new Ut(v0(.16),o.fronds),B=new Ut(v0(.05,.2),o.leaves,!1),q=[],z=new pt,E=[],$=[],nt=[],tt=[],Z=[],it=Math.max(.3,t),b=(d,g,S,A,R,V,_,L,G=E)=>{const O=Math.hypot(A-d,R-g,V-S),N=new ke(L,_,O,7,1,!0);N.translate(0,O/2,0);const W=new rt(A-d,R-g,V-S).normalize();N.applyQuaternion(new T0().setFromUnitVectors(new rt(0,1,0),W)),N.translate(d,g,S),G.push(N)},D=(d,g,S,A,R,V,_=r,L=.09,G)=>{const O=Math.round(R*it);for(let N=0;N<O;N++){const W=n()*2-1,X=n()*Math.PI*2,ct=A*(.75+.25*Math.cbrt(n())),lt=Math.sqrt(1-W*W)*Math.cos(X),bt=Math.sqrt(1-W*W)*Math.sin(X),zt=d+lt*ct,xt=g+W*ct*.85,Ot=S+bt*ct;if(!(xt<.02))if(G&&n()<G.frac)kt(G.sc,zt,xt,Ot,n()*6,n()*6,n()*6,G.size*T(n,.7,1.3),G.col());else{const jt=Math.atan2(lt,bt);kt(_,zt,xt,Ot,-Math.acos(Math.max(-1,Math.min(1,W)))+T(n,-.5,.5),jt+T(n,-.6,.6),T(n,-.6,.6),L*T(n,.75,1.25),It(n,V))}}};for(const d of i)D(d.x,d.y,d.z,d.r,d.n,0,r,.075,d.flower==="red"?{col:()=>new ot(.72,T(n,.01,.05),.03),frac:.18,sc:f,size:.03}:void 0);const k=e.beds;for(let d=0;d<k.length;d++){const g=k[d];if(g.width<.3)continue;const S=k[d-1];S&&S.lane===g.lane&&Math.hypot(S.x-g.x,S.z-g.z)<.9;const A=Math.floor(g.s/6.5)+(g.nx>0?100:0),R=Qt(A*7919+g.lane.length*31)(),V=g.width;if(R<.42){const _=.75+.35*Qt(A*13)(),L=new ze(.62,_,Math.min(V,.95)*.9);L.lookAt(new rt(g.nx,0,g.nz)),L.translate(g.x,_/2,g.z),q.push(L);const G=210;for(let O=0;O<G*it;O++){const N=n();let W=g.x+T(n,-.33,.33)*-g.nz+T(n,-.45,.45)*Math.min(V,.95)*g.nx,X=g.z+T(n,-.33,.33)*g.nx+T(n,-.45,.45)*Math.min(V,.95)*g.nz,ct=T(n,.05,_);N<.35?ct=_+T(n,-.02,.04):(W-=g.nx*Math.min(V,.95)*.45*(N<.7?1:0),X-=g.nz*Math.min(V,.95)*.45*(N<.7?1:0)),kt(h,W,ct,X,T(n,-1.5,1.5),n()*6.3,T(n,-1,1),.065*T(n,.8,1.2),It(n,1))}}else if(R<.62){if(d%2===0){const _=Math.min(.55,V*.55),L=R<.52;D(g.x,_*.95,g.z,_,160,0,r,.07,L?{col:()=>new ot(T(n,.3,.4),T(n,.45,.55),T(n,.75,.9)),frac:.22,sc:f,size:.018}:{col:()=>new ot(.75,T(n,.02,.06),.04),frac:.08,sc:f,size:.025})}}else if(R<.8){if(d%2===0){const _=Math.round(16*it);for(let L=0;L<_;L++){const G=n()*Math.PI*2,O=T(n,.3,1.1);kt(l,g.x+T(n,-.2,.2),T(n,.05,.3),g.z+T(n,-.2,.2),-O,G,0,T(n,.22,.38),It(n,0))}}}else if(R<.88&&d%6===0&&V>.6){const _=T(n,.5,1.2);b(g.x,0,g.z,g.x,_,g.z,.09,.07,$);const L=16;for(let G=0;G<L;G++){const O=G/L*Math.PI*2+n()*.3,N=T(n,.15,1.2);kt(c,g.x,_,g.z,-N,O,T(n,-.2,.2),T(n,.8,1.1),It(n,2))}tt.push({x:g.x,z:g.z,r:.2})}else D(g.x,.12,g.z,.22,26,0,r,.06)}for(const d of e.climbers){const g=d.q[0]-d.p[0],S=d.q[1]-d.p[1],A=Math.hypot(g,S);if(A<1)continue;const R=g/A,V=S/A,_=Math.max(1,Math.floor(A/3.2));for(let L=0;L<_;L++){if(n()>.8)continue;const G=(L+.5)*(A/_)+T(n,-.6,.6),O=T(n,1.4,2.6),N=d.p[0]+R*G+d.n[0]*.12,W=d.p[1]+V*G+d.n[1]*.12;if(s(N,W,.05))continue;const X=Math.max(0,d.top-2.6);b(N,X,W,N+d.n[0]*.05,d.top*.8,W+d.n[1]*.05,.05,.03);for(let lt=0;lt<3;lt++)b(N,X+.3,W,N+R*T(n,-.9,.9)+d.n[0]*.08,d.top-T(n,.1,.6),W+V*T(n,-.9,.9)+d.n[1]*.08,.025,.012);const ct=Math.round(O*34*it);for(let lt=0;lt<ct;lt++){const bt=T(n,-.5,.5)*O,zt=Math.pow(n(),.7),xt=d.top+.2-zt*Math.min(2.4,d.top*.85)*(.55+.45*Math.cos(bt*1.4));if(xt<.25)continue;const Ot=.08+T(n,0,.3)*(1-zt*.6)+(xt>d.top-.25?T(n,-.35,.05):0),jt=T(n,.1,.2),ge=n(),Xt=Math.round(T(n,8,18)),Jt=Tn(n);ge<.25&&Jt.setRGB(T(n,.42,.55),T(n,.01,.03),T(n,.08,.14));for(let te=0;te<Xt+8;te++){const re=T(n,-1,1)*jt,ce=T(n,-1,.6)*jt,le=T(n,-.4,1)*jt,M=d.p[0]+R*(G+bt+re)+d.n[0]*(Ot+le),I=xt+ce,K=d.p[1]+V*(G+bt+re)+d.n[1]*(Ot+le);if(!(I<.15)&&!(s(M,K,-.05)&&I<2))if(te<Xt){const ht=Jt.clone().multiplyScalar(T(n,.8,1.15));kt(p,M,I,K,n()*6,n()*6,n()*6,T(n,.035,.055),ht)}else kt(r,M,I,K,n()*6,n()*6,n()*6,T(n,.08,.12),It(n,1))}}for(const lt of[1.2,2,2.8]){if(lt>d.top-.15||lt<X+.3)continue;const bt=d.p[0]+R*G+d.n[0]*.035,zt=d.p[1]+V*G+d.n[1]*.035;z.obox(bt,zt,R,V,O+.4,.008,lt-.004,lt+.004)}Z.push({x:N,z:W,kind:"cicada"})}}const u=(d,g,S,A,R)=>{if(s(d,g,.3))return;b(d,0,g,d+T(n,-.2,.2),S*.55,g+T(n,-.2,.2),.16,.1);const V=R?5:4;for(let _=0;_<V;_++){const L=_/V*Math.PI*2+n(),G=A*.5,O=d+Math.cos(L)*G,N=g+Math.sin(L)*G,W=S*.72+T(n,-.3,.4);b(d,S*.5,g,O,W,N,.08,.04),D(O,W+.2,N,A*.45,260,0,r,.11)}D(d,S*.85,g,A*.5,240,0,r,.11),tt.push({x:d,z:g,r:.3}),Z.push({x:d,z:g,kind:"cicada"})},m=(d,g,S)=>{b(d,0,g,d+T(n,-.4,.4),S,g+T(n,-.4,.4),.26,.2,$);const A=18;for(let R=0;R<A;R++)kt(v,d,S,g,T(n,-.2,.5),R/A*Math.PI*2+n()*.3,0,T(n,.9,1.2),It(n,2));tt.push({x:d,z:g,r:.35})},x=(d,g,S)=>{b(d,0,g,d,S*.3,g,.12,.1);const A=new ke(.06,.5,S-.7,10,6),R=A.getAttribute("position");for(let _=0;_<R.count;_++){const L=R.getY(_)/(S-.7)+.5,G=Math.sin(Math.min(1,(1-L)*1.25)*Math.PI*.5)*.5+.04,O=Math.atan2(R.getZ(_),R.getX(_)),N=G*(.9+.15*Math.sin(O*5+L*9));R.setXYZ(_,Math.cos(O)*N,R.getY(_),Math.sin(O)*N)}A.computeVertexNormals(),A.translate(d,.7+(S-.7)/2,g),q.push(A);const V=Math.round(1700*it);for(let _=0;_<V;_++){const L=n(),G=.6+L*(S-.6),O=.55*Math.sin(Math.min(1,(1-L)*1.25)*Math.PI*.5)*(.85+.25*n())+.05,N=n()*Math.PI*2;kt(h,d+Math.cos(N)*O,G,g+Math.sin(N)*O,T(n,-1.2,0),N+Math.PI/2,T(n,-.5,.5),T(n,.13,.18),It(n,1))}};u(-149.3,37,4.6,2.6,!0),u(-147.2,42.8,4.2,2.4,!0),u(-168.46,11.2,6,3.4,!1),u(-163,15.9,5.2,3,!1),u(-175.35,7,4.4,3,!0),u(-157.2,61.8,4,2.2,!0),u(-139,47,5,3,!1),u(-166.5,79.7,4.2,2.4,!0);for(const[d,g,S]of[[-188.4,75.6,9],[-197.6,59.5,12],[-186,31,11.5],[-160,9,13],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])m(d,g,S);for(const[d,g,S]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])x(d,g,S);const w=(d,g,S)=>{for(let R=0;R<34;R++){const V=R/34,_=.15+V*1.15,L=new ot(T(n,.1,.14),T(n,.2,.25),T(n,.15,.19));kt(y,d,.04,g,-_,R*2.399+n()*.2,0,S*(1.05-V*.45)*T(n,.9,1.1),L)}tt.push({x:d,z:g,r:.35*S+.2})},P=(d,g)=>{for(let S=0;S<12;S++){const A=n()*6.3,R=T(n,.1,.6);b(d,0,g,d+Math.sin(A)*Math.sin(R)*.5,Math.cos(R)*.5,g+Math.cos(A)*Math.sin(R)*.5,.012,.01),kt(y,d+Math.sin(A)*Math.sin(R)*.5,Math.cos(R)*.5,g+Math.cos(A)*Math.sin(R)*.5,-R-.2,A,T(n,-.3,.3),T(n,.5,.75),It(n,0))}for(let S=0;S<4;S++)kt(f,d+T(n,-.25,.25),T(n,.85,1.1),g+T(n,-.25,.25),0,n()*6,1.4,.06,new ot(.8,.28,.03));tt.push({x:d,z:g,r:.4})};P(-178.87,27.6),P(-172.2,28.4),w(-178,28.1,.75),w(-183.1,12.5,.9),w(-169.4,12.2,.7);const F=(d,g,S,A,R,V)=>{const _=Math.hypot(S-d,A-g),L=(S-d)/_,G=(A-g)/_,O=new ze(_,R-.08,V-.1);O.rotateY(-Math.atan2(G,L)),O.translate((d+S)/2,(R-.08)/2,(g+A)/2),q.push(O);const N=Math.round(_*V*260*it);for(let W=0;W<N;W++){const X=T(n,0,_),ct=n();let lt=T(n,-.5,.5)*V,bt=T(n,.05,R);ct<.4?bt=R+T(n,-.04,.02):lt=(ct<.7?-.5:.5)*V+T(n,-.03,.03),kt(h,d+L*X-G*lt,bt,g+G*X+L*lt,T(n,-1.5,1.5),n()*6.3,T(n,-1,1),.07*T(n,.8,1.2),It(n,1))}for(let W=.3;W<_;W+=.6)tt.push({x:d+L*W,z:g+G*W,r:V*.5+.05})};F(j.x0+.6,j.z1-.55,j.x1-2.2,j.z1-.55,.85,.7),F(j.x0+.5,j.z0+.8,j.x0+.5,j.z1-2.6,.95,.7),F(j.x0+1.2,j.z0+.5,j.x1-3,j.z0+.5,.8,.6);{const d=Math.round(9e3*it);for(let g=0;g<d;g++){const S=T(n,j.x0+.9,j.x1-.3),A=T(n,j.z0+.9,j.z1-1);if(S>Nt.x0-.9&&S<Nt.x1+.9&&A>Nt.z0-.9&&A<Nt.z1+.9)continue;const R=new ot(T(n,.05,.1),T(n,.12,.2),T(n,.025,.045));kt(B,S,0,A,T(n,-.35,.35),n()*6.3,T(n,-.3,.3),T(n,.06,.11),R)}}const U=[r.build("leaves"),h.build("hedge-leaves"),l.build("big-leaves"),p.build("bougainvillea"),f.build("flowers"),c.build("fan-palms"),v.build("feather-palms"),y.build("blades"),B.build("lawn-tufts")];if(z.vertexCount){const d=new dt(z.build(),o.ironBlack);d.castShadow=!0,d.receiveShadow=!0,a.add(d)}for(const d of U)d&&a.add(d);const H=(d,g,S)=>{if(!d.length)return;const A=E0(d),R=new dt(A,g);R.castShadow=!0,R.receiveShadow=!0,R.name=S,a.add(R)};return H(E,o.bark,"trunks"),H($,o.palmBark,"palm-trunks"),H(nt,o.foliageCore,"hedge-cores"),H(q,o.foliageCore,"foliage-cores"),{group:a,obstacles:tt,emitters:Z}}function E0(o){const e=[],t=[],s=[],i=[];for(const n of o){const r=(n.index,n),h=e.length/3,l=r.getAttribute("position"),p=r.getAttribute("normal"),f=r.getAttribute("uv");for(let c=0;c<l.count;c++)e.push(l.getX(c),l.getY(c),l.getZ(c)),p?t.push(p.getX(c),p.getY(c),p.getZ(c)):t.push(0,1,0),f?s.push(f.getX(c),f.getY(c)):s.push(0,0);if(r.index)for(let c=0;c<r.index.count;c++)i.push(r.index.getX(c)+h);else for(let c=0;c<l.count;c++)i.push(h+c);n.dispose()}const a=new Dt;return a.setAttribute("position",new mt(e,3)),a.setAttribute("normal",new mt(t,3)),a.setAttribute("uv",new mt(s,2)),a.setIndex(e.length/3>65535?new P0(i,1):new C0(i,1)),a.computeBoundingSphere(),a}function Dn(){return{stucco:o0(),stuccoWarm:o0(new ot(1,.97,.92),"stuccoWarm"),painted:Jo(),glass:sn(),timber:Ae(new ot(.3,.15,.07),"timber"),timberDark:Ae(new ot(.16,.085,.045),"timberDark"),timberBench:Ae(new ot(.11,.07,.045),"timberBench"),ironGreen:n0(new ot(.035,.085,.055),"ironGreen"),ironBlack:n0(new ot(.018,.018,.02),"ironBlack"),terracotta:en(),rubber:on(),roof:nn(),leaves:De("leaves",.55),bracts:De("bracts",.6),fronds:De("fronds",.5),bark:s0(),palmBark:s0(new ot(.24,.19,.13),"palmbark"),pot:rn(),ceramicBlue:Ee(null,new ot(.55,.62,.78),"ceramicBlue"),ceramicWhite:Ee(null,new ot(.8,.8,.76),"ceramicWhite"),coping:cn(),steel:ln(),water:un(),poolTile:hn(),fenceGlass:an(),lantern:a0(7),lanternPane:fn(),bulb:a0(55),foliageCore:Kt(new ot(.018,.045,.016),"foliagecore"),lawn:Kt(new ot(.05,.11,.03),"lawncolour"),cushion:Kt(new ot(.72,.68,.6),"cushion"),lounger:Kt(new ot(.75,.74,.72),"loungerframe"),lifeRing:Kt(new ot(.75,.12,.06),"lifering"),lifeRingWhite:Kt(new ot(.8,.8,.78),"liferingw"),soil:Kt(new ot(.12,.08,.05),"soil")}}function Rn(o){const e=new ie;e.name="north-pool";const t=160,s=new pt,i=new pt,[a,n]=Et,r=[];for(let k=0;k<=t;k++){const u=k/t*Math.PI*2,m=l0(u);r.push({x:Math.cos(u),z:Math.sin(u),nx:Math.cos(u),nz:Math.sin(u),r:m})}let h=0;const l=.065,p=-.04;for(let k=0;k<t;k++){const u=r[k],m=r[k+1],x=a+u.x*u.r,w=n+u.z*u.r,P=a+m.x*m.r,F=n+m.z*m.r,U=Math.hypot(P-x,F-w),H=(F-w)/U,d=-(P-x)/U,g=H*u.x+d*u.z>0?1:-1,S=H*g,A=d*g,R=.38,V=[x+S*p,l,w+A*p],_=[P+S*p,l,F+A*p],L=[x+S*R,l,w+A*R],G=[P+S*R,l,F+A*R];s.quadUV(V,L,G,_,[h,0],[h,R],[h+U,R],[h+U,0]),s.quad([G[0],0,G[2]],[L[0],0,L[2]],[L[0],l,L[2]],[G[0],l,G[2]]);const O=[x+S*(p+.02),l-.05,w+A*(p+.02)],N=[P+S*(p+.02),l-.05,F+A*(p+.02)];s.quad(O,N,_,V);const W=[x,l-.06,w],X=[P,l-.06,F];s.quad(W,X,N,O),i.quadUV([x,ee-.4,w],[P,ee-.4,F],X,W,[h,ee-.4],[h+U,ee-.4],[h+U,l-.06],[h,l-.06]),h+=U}const f=new dt(s.build(),o.coping);f.receiveShadow=!0,f.castShadow=!0,e.add(f);const c=new dt(i.build(),o.poolTile);c.receiveShadow=!0,e.add(c);{const k=[a,ee,n],u=[0,0],m=[];for(let F=0;F<=t;F++){const U=r[F];k.push(a+U.x*(U.r+.01),ee,n+U.z*(U.r+.01)),u.push(U.x,U.z)}for(let F=1;F<=t;F++)m.push(0,F+1,F);const x=new Dt;x.setAttribute("position",new mt(k,3)),x.setAttribute("uv",new mt(u,2)),x.setIndex(m),x.computeVertexNormals();const w=x.getAttribute("normal");for(let F=0;F<w.count;F++)w.setXYZ(F,0,1,0);const P=new dt(x,o.water);P.receiveShadow=!0,P.name="water",e.add(P)}const v=[];for(const[k,u]of[[-177.88,22.53],[-172.62,16.88]]){const m=Math.atan2(u-n,k-a),x=l0(m),w=Math.cos(m),P=Math.sin(m),F=a+w*x,U=n+P*x,H=-P,d=w;for(const g of[-.25,.25]){const S=F+H*g,A=U+d*g,R=new so([new rt(S+w*.42,.06,A+P*.42),new rt(S+w*.4,.75,A+P*.4),new rt(S+w*.18,.95,A+P*.18),new rt(S-w*.08,.7,A-P*.08),new rt(S-w*.14,-.1,A-P*.14),new rt(S-w*.14,-1,A-P*.14)]);v.push(new ao(R,40,.021,8,!1))}for(const g of[-.45,-.75]){const S=new ze(.5,.025,.08);S.rotateY(-Math.atan2(d,H)),S.translate(F-w*.16,g,U-P*.16),v.push(S)}}const y=[],B=new pt,q=[],z=Nt,E=[[z.x0,z.z0,z.x1,z.z0],[z.x1,z.z0,z.x1,z.gate[0]],[z.x1,z.gate[1],z.x1,z.z1],[z.x1,z.z1,z.x0,z.z1],[z.x0,z.z1,z.x0,z.z0]];for(const[k,u,m,x]of E){y.push([k,u,m,x]);const w=Math.hypot(m-k,x-u),P=Math.max(1,Math.round(w/1.2));for(let F=0;F<P;F++){const U=F/P+.006,H=(F+1)/P-.006,d=k+(m-k)*U,g=u+(x-u)*U,S=k+(m-k)*H,A=u+(x-u)*H;B.quad([d,.06,g],[S,.06,A],[S,1.08,A],[d,1.08,g]);const R=(S-d)/Math.hypot(S-d,A-g),V=(A-g)/Math.hypot(S-d,A-g);for(const[_,L,G]of[[d,g,-1],[S,A,1]]){const O=new ke(.022,.026,1.12,10);O.translate(_+R*G*.012,.56,L+V*G*.012),q.push(O);const N=new ke(.045,.05,.03,12);N.translate(_+R*G*.012,.015,L+V*G*.012),q.push(N);for(const W of[.25,.85]){const X=new ze(.06,.07,.035);X.rotateY(-Math.atan2(V,R)),X.translate(_-R*G*.01,W,L-V*G*.01),q.push(X)}}}}const $=new dt(B.build(),o.fenceGlass);$.renderOrder=10,e.add($);const nt=new dt(E0([...v,...q]),o.steel);nt.castShadow=!0,nt.receiveShadow=!0,e.add(nt);const tt=[],Z=new pt,it=new pt;for(const k of[-183,-180.6,-178.2,-175.8]){for(const[P,F]of[[-.3,-.9],[.3,-.9],[-.3,.9],[.3,.9]])Z.box(k+P-.02,0,27.35+F-.02,k+P+.02,.3,27.35+F+.02);Z.box(k-.34,.3,27.35-.95,k+.34,.34,27.35+.95),it.box(k-.31,.34,27.35-.35,k+.31,.4,27.35+.92);const m=new pt;m.box(-.31,0,-.03,.31,.62,.03);const x=m.build();x.rotateX(-.75),x.translate(k,.36,27.35-.4);const w=new dt(x,o.cushion);w.castShadow=!0,w.receiveShadow=!0,e.add(w),tt.push({x:k,z:27.35-.5,r:.45},{x:k,z:27.35+.5,r:.45})}const b=new dt(Z.build(),o.lounger);b.castShadow=!0,b.receiveShadow=!0,e.add(b);const D=new dt(it.build(),o.cushion);D.castShadow=!0,D.receiveShadow=!0,e.add(D);for(const[k,u,m]of[[-181.36,z.z0-.04,0],[z.x1+.04,16.4,Math.PI/2],[-178.35,z.z1+.04,0]])for(let x=0;x<8;x++){const w=new io(.28,.055,8,8,Math.PI/4);w.rotateZ(x*Math.PI/4),w.rotateY(m),w.translate(k,.78,u);const P=new dt(w,x%2?o.lifeRing:o.lifeRingWhite);P.castShadow=!0,e.add(P)}{const k=new pt;k.box(-184.55,0,27.2,-184.05,.55,27.9);const u=new dt(k.build(),o.painted);u.castShadow=!0,u.receiveShadow=!0,e.add(u),tt.push({x:-184.3,z:27.55,r:.45})}return{group:e,fence:y,obstacles:tt}}function Ln(o,e){const s=Math.max(96,Math.round(512/e*.22)),i=document.createElement("canvas");i.width=512,i.height=s;const a=i.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,s);const n=Math.max(1,Math.round(e/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let h=1;h<n;h++)a.beginPath(),a.moveTo(h/n*512,0),a.lineTo(h/n*512,s),a.stroke();a.strokeStyle="#1d3f8f",a.lineWidth=s*.06,a.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(o,512/2,s*.54,512*.86);const r=new ro(i);return r.colorSpace=co,r.anisotropy=4,r}function Le(o,e=18){return new lo(o.map(([t,s])=>new Gt(t,s)),e)}function En(o,e){const t=new ie;t.name="props";const s=[],i=[];for(const l of e.signs){const p=l.text.length<=3?.18:.22,f=new A0(l.w,p),c=Ee(Ln(l.text,l.w),new ot(.8,.8,.76),"sign-"+l.text.replace(/\s/g,"")),v=new dt(f,c);v.position.set(l.x+l.nx*.012,l.y,l.z+l.nz*.012),v.lookAt(l.x+l.nx,l.y,l.z+l.nz),t.add(v)}const a=Le([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),n=Le([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),r=Le([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),h=(l,p,f,c,v="none",y=!1)=>{const B=new dt(y?r:c?a:n,y?o.ceramicBlue:o.pot);B.position.set(l,p,f),B.rotation.y=l*3.1,B.castShadow=!0,B.receiveShadow=!0,t.add(B);const q=c?.5:y?.55:.31;s.push({x:l,y:p+q+(c?.45:.26),z:f,r:c?.48:.28,n:c?520:180,flower:v}),i.push({x:l,z:f,r:c?.38:.25})};for(const l of[-1,1]){const[p,f]=J(ut,8.25,l);h(p,Y,f,!0)}{const[l,p]=J(ut,4.6,-Q+.3);h(l,Y,p,!1,"red")}for(const[l,p,f]of[[1,-ft+.35,!0],[6.4,ft-.35,!0],[5.6,-ft+.3,!1]]){const[c,v]=J(St,l,p);h(c,0,v,f,"none",!f)}for(const[l,p]of[[-153.15,60.55],[-151.45,59.49],[-150.6,46.7],[-158.6,26.6],[-146,47.6]])h(l,0,p,!1,"red");{const l=new pt,[p,f]=J(St,3.9,ft-.28),c=St.ax,v=St.az;l.obox(p,f,c,v,1.5,.42,.42,.46),l.obox(p-St.cx*0,f,c,v,1.5,.05,.75,.88);for(const B of[-.65,.65])l.obox(p+c*B,f+v*B,c,v,.06,.4,0,.42),l.obox(p+c*B+St.cx*.17,f+v*B+St.cz*.17,c,v,.05,.05,.42,.9);const y=new dt(l.build(),o.timberBench);y.castShadow=!0,y.receiveShadow=!0,t.add(y),i.push({x:p+c*.5,z:f+v*.5,r:.35},{x:p-c*.5,z:f-v*.5,r:.35})}{const l=new pt;l.obox(-149.6,54.9,.859,-.512,1,.14,-.01,.006),l.obox(-143.4,51.7,.859,-.512,.7,.12,-.01,.006);const p=new dt(l.build(),o.rubber);p.receiveShadow=!0,t.add(p);const f=new pt,[c,v]=J(ut,-.33,Q-.45);f.obox(c,v,ut.cx,ut.cz,.4,.04,.5,.95);const y=new dt(f.build(),o.painted);y.castShadow=!0,t.add(y)}{const l=new pt,p=new pt,f=-153.67,c=57.81,v=.526,y=.85;for(let z=0;z<4;z++){const E=2.4+z*.36,$=z===3?7.5:E+.36,nt=(z+1)*.15,tt=f+v*((E+$)/2),Z=c+y*((E+$)/2);l.obox(tt,Z,v,y,$-E,1.5,0,nt-.02),p.obox(tt+v*.02,Z+y*.02,v,y,$-E-.04,1.5,nt-.02,nt),l.obox(f+v*(E+.02),c+y*(E+.02),v,y,.04,1.5,nt-.03,nt+.003)}const B=new dt(l.build(),o.painted);B.castShadow=!0,B.receiveShadow=!0,t.add(B);const q=new dt(p.build(),o.terracotta);q.castShadow=!0,q.receiveShadow=!0,t.add(q)}return{group:t,balls:s,obstacles:i}}const Fn=`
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
}`,Gn=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function _n(o){const e=new ie;e.name="motes";const t=[];for(const i of o){const a=new Float32Array(i.n*3),n=new Float32Array(i.n*4);for(let y=0;y<i.n;y++)n[y*4]=Math.random(),n[y*4+1]=Math.random(),n[y*4+2]=Math.random(),n[y*4+3]=Math.random();const r=new Dt;r.setAttribute("position",new Xe(a,3)),r.setAttribute("aSeed",new Xe(n,4));const h=i.a1-i.a0,l=i.c1-i.c0,p=new Ie({vertexShader:Fn,fragmentShader:Gn,uniforms:{uTime:et.uTime,uSunColor:et.uSunColor,tShadow:{value:null},uShadowMat:{value:new Ft},uBoxMin:{value:new rt(0,i.y0,0)},uBoxSize:{value:new rt(h,i.y1-i.y0,l)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:uo,depthWrite:!1,transparent:!0}),f=new ho(r,p);f.frustumCulled=!1;const[c,v]=J(i.f,i.a0,i.c0);f.matrixAutoUpdate=!1,f.matrix.makeBasis(new rt(i.f.ax,0,i.f.az),new rt(0,1,0),new rt(i.f.cx,0,i.f.cz)),f.matrix.setPosition(c,0,v),f.renderOrder=20,e.add(f),t.push(p)}return{group:e,bind:(i,a)=>{const n=i.shadow.map;for(const r of t)r.uniforms.tShadow.value=n?n.texture:null,r.uniforms.uShadowMat.value.copy(i.shadow.matrix),r.uniforms.uPx.value=a,r.uniforms.uBias.value=Math.abs(i.shadow.bias)*1.5+3e-4,r.visible=!!n}}}const pe=[];async function qn(o,e,t){const s=new ie;s.name="world";const i=Dn(),a=()=>new Promise(b=>setTimeout(b,0));e(.05,"Laying the terracotta");const n=()=>new Yt,r={uLaneA:{value:Array.from({length:8},n)},uLaneB:{value:Array.from({length:8},n)},uRectA:{value:Array.from({length:8},n)},uRectB:{value:Array.from({length:8},n)},uRectC:{value:Array.from({length:8},n)},uMatA:{value:Array.from({length:4},n)},uPool:{value:Array.from({length:5},n)},uDeck:{value:new Yt(j.x0,j.x1,j.z0,j.z1)},uFence:{value:new Yt(Nt.x0,Nt.x1,Nt.z0,Nt.z1)}};let h=0;for(const b of At){let D=0;for(let k=0;k+1<b.pts.length&&h<8;k++){const u=b.pts[k],m=b.pts[k+1];r.uLaneA.value[h].set(u[0],u[1],m[0],m[1]),r.uLaneB.value[h].set(b.hw,b.front,D,b.kind),D+=Math.hypot(m[0]-u[0],m[1]-u[1]),h++}}Mt.forEach((b,D)=>{r.uRectA.value[D].set(b.f.ox,b.f.oz,b.f.ax,b.f.az),r.uRectB.value[D].set(b.a0,b.a1,b.c0,b.c1),r.uRectC.value[D].set(b.kind,b.y,0,0)}),pe.length=0;{const[b,D]=J(ut,6.1,0);pe.push([b,D,.95,Math.atan2(ut.az,ut.ax)]);const[k,u]=J(St,4.9,0);pe.push([k,u,.8,Math.atan2(St.az,St.ax)])}pe.forEach((b,D)=>r.uMatA.value[D].set(b[0],b[1],b[2],b[3])),We.forEach(([b,D,k],u)=>r.uPool.value[u].set(Et[0]+b,Et[1]+D,k,0));const l=tn(r),p=new dt(new A0(170,170).rotateX(-Math.PI/2),l);p.position.set(-160,0,50),p.receiveShadow=!0,p.name="ground",s.add(p);{const b=new Dt,D=[[1,vt.a1,-Q,.12],[1.65,vt.a1,.12,Q],[vt.a0,vt.a1,-2.3,-Q],[vt.a0,vt.a1,Q,vt.hw],[yt.a0,yt.a1+.3,-1.7,yt.hw]],k=[],u=[];for(const[w,P,F,U]of D){const H=k.length/3;for(const[d,g]of[[w,F],[P,F],[P,U],[w,U]]){const[S,A]=J(ut,d,g);k.push(S,.4,A)}u.push(H,H+2,H+1,H,H+3,H+2)}if(b.setAttribute("position",new mt(k,3)),b.setAttribute("normal",new mt(k.map((w,P)=>P%3===1?1:0),3)),b.setAttribute("uv",new mt(new Array(k.length/3*2).fill(0),2)),b.setIndex(u),b.computeVertexNormals(),b.getAttribute("normal").getY(0)<0){for(let w=0;w<u.length;w+=3)[u[w+1],u[w+2]]=[u[w+2],u[w+1]];b.setIndex(u),b.computeVertexNormals()}const x=new dt(b,l);x.receiveShadow=!0,s.add(x)}await a(),e(.2,"Raising the walls");const f=kn(i);s.add(f.group),await a(),e(.45,"Filling the north pool");const c=Rn(i);s.add(c.group);const v=En(i,f);s.add(v.group),await a();const y=[...c.obstacles,...v.obstacles],B=(b,D)=>{let k=!1;for(const u of At){const m=$t(u,b,D);m.d<=u.hw-.05&&m.s>=u.walk[0]&&m.s<=u.walk[1]&&(k=!0)}if(!k)for(const u of Mt)Pt(u,b,D,-.22)&&(k=!0);if(!k&&b>j.x0+.25&&b<j.x1&&D>j.z0+.25&&D<j.z1-.25&&(k=!0),!k||dn(b,D,.45))return!1;for(const u of y)if(Math.hypot(b-u.x,D-u.z)<u.r+.2)return!1;for(const[u,m,x,w]of c.fence){const P=x-u,F=w-m,U=P*P+F*F,H=Math.max(0,Math.min(1,((b-u)*P+(D-m)*F)/U));if(Math.hypot(b-(u+P*H),D-(m+F*H))<.28)return!1}return!0};e(.6,"Training the bougainvillea");const q=An(i,f,t.foliageDensity,(b,D,k)=>Fe(b,D,k),v.balls);s.add(q.group);for(const b of q.obstacles)y.push(b);await a();const z=[];for(const b of f.lanterns.filter(D=>D.hanging)){const D=new fo(16761993,1.3,6.5,2);D.position.set(b.x,b.y-.05,b.z),D.castShadow=!1,s.add(D),z.push(D)}const E=[];{const[b,D]=J(ut,Bt/2,0);E.push([b,D,ut.ax,ut.az,Bt/2,Q,Tt,2.4]);const[k,u]=J(St,Ct/2,0);E.push([k,u,St.ax,St.az,Ct/2,ft,Ht,2.2])}E.forEach((b,D)=>{et.uCoverA.value[D].set(b[0],b[1],b[2],b[3]),et.uCoverB.value[D].set(b[4],b[5],b[6],b[7])});const $=E.map(b=>({cx:b[0],cz:b[1],ax:b[2],az:b[3],halfLen:b[4]+1.2,halfWidth:b[5]+.2,height:b[6]+.2,density:.045}));{const b=vt.a0,D=yt.a0+12,[k,u]=J(ut,(b+D)/2,0);$.push({cx:k,cz:u,ax:ut.ax,az:ut.az,halfLen:(D-b)/2,halfWidth:vt.hw+.2,height:3.6,density:.03})}const nt=(b,D)=>{for(const k of E){const u=b-k[0],m=D-k[1],x=u*k[2]+m*k[3],w=-u*k[3]+m*k[2];if(Math.abs(x)<k[4]&&Math.abs(w)<k[5]+.1)return Math.min(1,(k[4]-Math.abs(x))/2)}return 0},tt=(b,D)=>{for(const m of pe){const x=b-m[0],w=D-m[1],P=Math.cos(m[3]),F=Math.sin(m[3]);if(Math.abs(P*x+F*w)<m[2]&&Math.abs(-F*x+P*w)<m[2]*.68)return"pebble"}const[k,u]=je(ut,b,D);if(k>0&&k<1.65&&u>.12&&u<Q)return"rubber";for(const m of Mt)if(Pt(m,b,D)&&m.kind===2)return"glaze";if(b>j.x0&&b<j.x1&&D>j.z0&&D<j.z1)return"deck";for(const m of At)if($t(m,b,D).d<m.hw&&m.kind===2)return"glaze";return"tile"},Z=_n([{f:ut,a0:.2,a1:Bt,c0:-Q+.05,c1:Q-.05,y0:Y+.1,y1:Tt-.1,n:1400},{f:ut,a0:Bt,a1:yt.a0+10,c0:-1.7,c1:yt.hw,y0:Y+.1,y1:3.3,n:1600}]);s.add(Z.group),o.add(s),e(1,"Ready");const it=[...q.emitters,{x:Et[0],z:Et[1],kind:"pool"}];return{group:s,mats:i,arch:f,walkable:B,groundY:mn,surfaceAt:tt,coverAt:nt,airs:$,lights:z,emitters:it,poolCentre:Et,motes:Z}}class Un{constructor(e){C(this,"x",0);C(this,"z",0);C(this,"yaw",0);C(this,"pitch",0);C(this,"eye",1.62);C(this,"y",0);C(this,"vx",0);C(this,"vz",0);C(this,"phase",0);C(this,"crouchT",0);C(this,"yawVel",0);C(this,"dip",0);C(this,"lastGround",0);C(this,"onStep",null);C(this,"speed",0);this.env=e}teleport(e,t,s,i,a){this.x=e,this.z=t,this.yaw=s*Math.PI/180,this.pitch=i*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(e,t),this.y=a!==void 0?a-this.eye:this.lastGround}update(e,t,s){var $;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(e,.001)*.15;const i=t.crouch?1:0;this.crouchT+=(i-this.crouchT)*Math.min(1,e*8);const a=t.crouch?.75:t.run?2.7:1.4,n=Math.sin(this.yaw),r=-Math.cos(this.yaw),h=Math.cos(this.yaw),l=Math.sin(this.yaw);let p=n*t.move.y+h*t.move.x,f=r*t.move.y+l*t.move.x;const c=Math.hypot(p,f);c>1&&(p/=c,f/=c);const v=p*a,y=f*a,B=c>.01?7:9;this.vx+=(v-this.vx)*Math.min(1,e*B),this.vz+=(y-this.vz)*Math.min(1,e*B);const q=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*e/.08));for(let nt=0;nt<q;nt++){const tt=this.vx*e/q,Z=this.vz*e/q,it=this.x+tt,b=this.z+Z;this.env.walkable(it,b)?(this.x=it,this.z=b):this.env.walkable(it,this.z)?(this.x=it,this.vz*=.5):this.env.walkable(this.x,b)?(this.z=b,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}this.speed=Math.hypot(this.vx,this.vz);const z=this.env.groundY(this.x,this.z);Math.abs(z-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=z,this.y+=(z-this.y)*Math.min(1,e*10),this.dip*=Math.exp(-e*7);const E=this.phase;this.phase+=this.speed*e*(t.run?2.15:2.6),Math.floor(E/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&(($=this.onStep)==null||$.call(this,this.speed))}apply(e,t,s){const i=this.eye-(this.eye-1.05)*this.crouchT,a=t,n=Math.min(1,this.speed/2.7),r=Math.abs(Math.sin(this.phase))*(.022+.03*n)*a*Math.min(1,this.speed/.6),h=Math.sin(this.phase)*.012*a*Math.min(1,this.speed/.6),l=Math.sin(s*1.6)*.004*a,p=Math.cos(this.yaw),f=Math.sin(this.yaw);e.position.set(this.x+p*h,this.y+i+r+l-this.dip*a,this.z+f*h),e.rotation.order="YXZ";const c=po.clamp(-this.yawVel*.012,-.05,.05)*a+Math.sin(this.phase*.5)*.004*a*n;e.rotation.set(this.pitch+Math.sin(s*.9)*.002*a,-this.yaw,c)}}function S0(o,e,t=!1){const s=Math.floor(o.sampleRate*e),i=o.createBuffer(2,s,o.sampleRate);for(let a=0;a<2;a++){const n=i.getChannelData(a);let r=0,h=0,l=0;for(let p=0;p<s;p++){const f=Math.random()*2-1;t?(r=.99765*r+f*.099,h=.963*h+f*.2965,l=.57*l+f*1.0526,n[p]=(r+h+l+f*.1848)*.18):n[p]=f}}return i}function M0(o,e,t){const s=Math.floor(o.sampleRate*e),i=o.createBuffer(2,s,o.sampleRate);for(let a=0;a<2;a++){const n=i.getChannelData(a);for(let r=0;r<s;r++){const h=r/o.sampleRate;n[r]=(Math.random()*2-1)*Math.pow(1-h/e,3)*.5}for(const r of t){const h=Math.floor((r+a*.0031)*o.sampleRate);h<s&&(n[h]+=.6*(1-r/e))}}return i}class In{constructor(e,t){C(this,"ctx",null);C(this,"master");C(this,"dry");C(this,"wetIn");C(this,"wetOut");C(this,"passageSend");C(this,"courtSend");C(this,"noise");C(this,"pink");C(this,"cicadas",[]);C(this,"poolGain");C(this,"poolPanner");C(this,"nextSwift",0);C(this,"enabled",!0);this.emitters=e,this.pool=t}start(){if(this.ctx){this.ctx.resume();return}const e=window.AudioContext||window.webkitAudioContext;if(!e)return;const t=new e;this.ctx=t,this.noise=S0(t,3),this.pink=S0(t,6,!0);const s=t.createBiquadFilter();s.type="highpass",s.frequency.value=36;const i=t.createDynamicsCompressor();i.threshold.value=-18,i.ratio.value=3,this.master=t.createGain(),this.master.gain.value=this.enabled?.9:0,this.master.connect(s).connect(i).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const a=t.createConvolver();a.buffer=M0(t,.75,[.009,.018,.027,.041,.055]);const n=t.createConvolver();n.buffer=M0(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(a).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(n).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(e){this.enabled=e,this.ctx&&this.master.gain.setTargetAtTime(e?.9:0,this.ctx.currentTime,.1)}loop(e,t=1){const s=this.ctx.createBufferSource();return s.buffer=e,s.loop=!0,s.playbackRate.value=t,s.loopStart=Math.random()*.5,s.start(0,Math.random()*e.duration),s}panner(e,t,s,i=3,a=1.2){const n=this.ctx.createPanner();return n.panningModel="HRTF",n.distanceModel="inverse",n.refDistance=i,n.rolloffFactor=a,n.positionX.value=e,n.positionY.value=t,n.positionZ.value=s,n}beds(){const e=this.ctx;{const i=this.loop(this.pink,1),a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=1400,a.Q.value=.4;const n=e.createGain();n.gain.value=.05;const r=e.createOscillator();r.frequency.value=.07;const h=e.createGain();h.gain.value=.035,r.connect(h).connect(n.gain),r.start(),i.connect(a).connect(n).connect(this.dry)}{const i=this.loop(this.pink,.6),a=e.createBiquadFilter();a.type="lowpass",a.frequency.value=420;const n=e.createGain();n.gain.value=.05;const r=e.createOscillator();r.frequency.value=.11;const h=e.createGain();h.gain.value=.03,r.connect(h).connect(n.gain),r.start();const l=this.panner(-150,0,260,60,.3);i.connect(a).connect(n).connect(l).connect(this.dry)}const t=this.emitters.filter(i=>i.kind==="cicada"),s=[];for(const i of t)s.every(a=>Math.hypot(a.x-i.x,a.z-i.z)>12)&&s.push(i);for(const i of s.slice(0,7)){const a=this.loop(this.noise,1),n=e.createBiquadFilter();n.type="bandpass",n.frequency.value=4200+Math.random()*2500,n.Q.value=6;const r=e.createGain();r.gain.value=0;const h=e.createOscillator();h.type="square",h.frequency.value=55+Math.random()*60;const l=e.createGain();l.gain.value=.5,h.connect(l).connect(r.gain),h.start();const p=e.createGain();p.gain.value=0;const f=this.panner(i.x,3.5,i.z,2.5,1.4);a.connect(n).connect(r).connect(p).connect(f),f.connect(this.dry),f.connect(this.wetIn),this.cicadas.push({g:p,p:f,x:i.x,z:i.z})}{const i=this.loop(this.noise,.5),a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=600,a.Q.value=3,this.poolGain=e.createGain(),this.poolGain.gain.value=0;const n=e.createOscillator();n.frequency.value=.6;const r=e.createGain();r.gain.value=300,n.connect(r).connect(a.frequency),n.start(),this.poolPanner=this.panner(this.pool[0],0,this.pool[1],3,1.5),i.connect(a).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.nextSwift=e.currentTime+3}swifts(e,t){const s=this.ctx,i=3+Math.floor(Math.random()*5),a=s.currentTime,n=Math.random()*Math.PI*2;for(let r=0;r<i;r++){const h=1.2+Math.random()*1.2,l=a+Math.random()*1.2,p=this.panner(e+Math.cos(n)*30,14+Math.random()*6,t+Math.sin(n)*30,6,1);p.positionX.linearRampToValueAtTime(e-Math.cos(n)*30,l+h),p.positionZ.linearRampToValueAtTime(t-Math.sin(n)*30,l+h);for(let f=0;f<6;f++){const c=l+f*(h/6)+Math.random()*.05,v=s.createOscillator(),y=3600+Math.random()*2400;v.frequency.setValueAtTime(y,c),v.frequency.exponentialRampToValueAtTime(y*1.35,c+.07);const B=s.createOscillator();B.frequency.value=70+Math.random()*40;const q=s.createGain();q.gain.value=600,B.connect(q).connect(v.frequency);const z=s.createGain();z.gain.setValueAtTime(0,c),z.gain.linearRampToValueAtTime(.03,c+.01),z.gain.exponentialRampToValueAtTime(5e-4,c+.09),v.connect(z).connect(p),v.start(c),B.start(c),v.stop(c+.1),B.stop(c+.1)}p.connect(this.dry),p.connect(this.wetIn)}}step(e,t,s){if(!this.ctx||!this.enabled)return;const i=this.ctx,a=i.currentTime,n=i.createBufferSource();n.buffer=this.noise;const r=i.createBiquadFilter(),h=i.createBiquadFilter(),l=i.createGain(),p=(s?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let f=.06;switch(e){case"glaze":r.type="bandpass",r.frequency.value=3200,r.Q.value=1.5,f=.09;break;case"pebble":r.type="bandpass",r.frequency.value=2200,r.Q.value=.6,f=.12;break;case"rubber":r.type="lowpass",r.frequency.value=320,r.Q.value=.7,f=.08;break;case"deck":r.type="bandpass",r.frequency.value=1500,r.Q.value=1,f=.05;break;default:r.type="bandpass",r.frequency.value=2400,r.Q.value=1.1,f=.06}if(h.type="peaking",h.frequency.value=350,h.gain.value=8,l.gain.setValueAtTime(0,a),l.gain.linearRampToValueAtTime(.32*p,a+.004),l.gain.exponentialRampToValueAtTime(.001,a+f),n.playbackRate.value=.94+Math.random()*.12,n.connect(r).connect(h).connect(l),l.connect(this.dry),l.connect(this.wetIn),n.start(a,Math.random()*2,f+.02),e==="pebble")for(let c=1;c<3;c++){const v=i.createBufferSource();v.buffer=this.noise;const y=i.createGain();y.gain.setValueAtTime(0,a+c*.025),y.gain.linearRampToValueAtTime(.12*p,a+c*.025+.003),y.gain.exponentialRampToValueAtTime(.001,a+c*.025+.04),v.connect(r),v.connect(y).connect(this.dry),v.start(a+c*.025,Math.random()*2,.05)}}update(e,t,s,i,a,n){if(!this.ctx)return;const r=this.ctx,h=r.listener,l=r.currentTime;h.positionX&&(h.positionX.setTargetAtTime(e,l,.05),h.positionY.setTargetAtTime(t,l,.05),h.positionZ.setTargetAtTime(s,l,.05),h.forwardX.setTargetAtTime(Math.sin(i),l,.05),h.forwardY.value=0,h.forwardZ.setTargetAtTime(-Math.cos(i),l,.05),h.upX.value=0,h.upY.value=1,h.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*a,l,.3),this.courtSend.gain.setTargetAtTime(.25*(1-a),l,.3),this.cicadas.forEach((f,c)=>{const v=Math.max(0,Math.sin(n*(.09+c*.013)+c*2.1));f.g.gain.setTargetAtTime(.05*v*v*(1-.6*a),l,.5)});const p=Math.hypot(e-this.pool[0],s-this.pool[1]);this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-p/14),l,.4),l>this.nextSwift&&(a<.5&&this.swifts(e,s),this.nextSwift=l+10+Math.random()*20)}}Xo();const at=o=>document.getElementById(o);function de(o,e){at("loader-bar").style.width=Math.round(o*100)+"%",at("loader-text").textContent=e}function _e(o){const e=at("fatal");e.hidden=!1,e.innerHTML="<div><h2>The pilot cannot start</h2><p>"+o+"</p></div>",at("loader").hidden=!0}const Bn=()=>new Promise(o=>requestAnimationFrame(()=>o())),z0=Be[0];function Nn(o,e){if(Pt(Mt[1],o,e)||Pt(Mt[2],o,e))return"Calle Elena · covered walkway";if(Pt(Mt[3],o,e))return"Calle Miguel · covered passage";if(o>j.x0&&o<j.x1&&e>j.z0&&e<j.z1)return"North pool";let t="",s=9;for(const i of At){const a=$t(i,o,e).d;a<s&&(s=a,t=i.name)}return t}async function Vn(){const o=yo();{const M=new URLSearchParams(location.search);M.get("el")&&(ne.el=Number(M.get("el"))),M.get("az")&&(ne.az=Number(M.get("az")))}he&&document.body.classList.add("touch"),o.hud||document.body.classList.add("nohud");const e=at("view"),t=new e0(o.time?{time:o.time}:{});o.quality?t.value.quality=o.quality:he&&!localStorage.getItem("villacana-pilot-settings-v2")&&(t.value.quality=e0.defaultQuality(!0)),(o.cam||!o.hud)&&(t.value.flashlight=!1);let s;try{s=new Bo(e,()=>t.value)}catch(M){_e("WebGL 2 is required. "+M.message);return}if(!s.caps.webgl2||!s.caps.halfFloat){_e("This browser lacks WebGL 2 with half-float render targets.");return}s.debug=o.debug;const i=s.renderer,a=new Ue,n=new vo(62,16/9,.05,400);a.add(n),de(.05,"Lighting the sky");const r=new Yo(i);a.add(r.dome);const h=new mo(16777215,1);h.castShadow=!0,a.add(h,h.target),s.sun=h;const l=new go(16773596,0,22,.42,.55,1.6);l.position.set(.12,-.18,0),l.target.position.set(0,-.3,-4),n.add(l,l.target);let p=Qe(t.value.time);const f=()=>{p=Qe(t.value.time),h.color.copy(p.colour),h.intensity=et.uSunIntensity.value,s.sunColor.copy(p.colour).multiplyScalar(et.uSunIntensity.value/7),s.shaftGain=t.value.time==="golden"?2.1:1,s.flare=t.value.time==="midday"?.5:1,Ko(h,p.dir,Zt[t.value.quality].shadowSize),i.shadowMap.needsUpdate=!0,r.refreshEnvironment(a);const M=Math.max(.1,Math.sin(p.sun.elevation*Math.PI/180)),I=et.uSunIntensity.value*Math.pow(M,.6)*.42;et.uGroundBounce.value.setRGB(p.colour.r*.4*I,p.colour.g*.26*I,p.colour.b*.17*I)},c=Zt[t.value.quality];s.setQuality(c);const v=()=>Math.min(window.devicePixelRatio||1,2),y=()=>o.w&&o.h?[o.w,o.h]:[window.innerWidth,window.innerHeight],B=()=>{const[M,I]=y();s.fit(M,I,o.w?1:v()),n.aspect=M/I,n.fov=M<I?78:62,n.updateProjectionMatrix()};B(),f(),de(.15,"Building Calle Elena"),await Bn();const q=await qn(a,(M,I)=>de(.15+.7*M,I),c);s.setAirBoxes(q.airs),i.shadowMap.needsUpdate=!0;const z=new Un({walkable:q.walkable,groundY:q.groundY}),E=new In(q.emitters,q.poolCentre),$=bo(o.cam),nt=(M,I=!0)=>{z.teleport(M.x,M.z,M.yaw,M.pitch,M.y);const K=M.time??"golden";if(I&&!o.time&&t.value.time!==K){t.value.time=K,f();const gt=document.getElementById("s-time");gt&&(gt.value=K)}const ht=at("compare");ht.src="photos-ref/"+M.photo+".jpg"};nt($??z0,!!$),z.apply(n,0,0),de(.92,"Compiling shaders"),await i.compileAsync(a,n),de(1,"Ready"),at("loader").hidden=!0;let tt=o.autostart||!o.hud?"play":"title",it=!!$&&(!o.hud||o.autostart)&&!o.hud;const b=new Set,D={move:new Gt,run:!1,crouch:!1,lookDX:0,lookDY:0};let k=!1,u=!1;const m={id:-1,x:0,y:0,cx:0,cy:0},x={id:-1,x:0,y:0};let w=!1,P=0,F=0;const U=.0022,H=at("hud"),d=at("panel"),g=at("title"),S=M=>{const I=at("toast");I.textContent=M,I.classList.add("show"),clearTimeout(S.h),S.h=window.setTimeout(()=>I.classList.remove("show"),1800)},A=M=>{tt=M,g.hidden=M!=="title",H.hidden=M==="title"||!o.hud,d.hidden=M!=="pause",M!=="play"&&document.pointerLockElement&&document.exitPointerLock()};A(tt);const R=()=>{if(!(he||!o.hud))try{const M=e.requestPointerLock();M&&typeof M.catch=="function"&&M.catch(()=>{})}catch{}};at("explore").addEventListener("click",()=>{E.start(),E.setEnabled(t.value.sound),it=!1,A("play"),R()});const V=()=>A("pause");at("title-gear").addEventListener("click",V),at("btn-pause").addEventListener("click",V),at("panel-close").addEventListener("click",()=>A(g.hidden||tt!=="title"?"play":"title")),at("btn-resume").addEventListener("click",()=>{E.start(),A("play"),R()}),at("btn-restart").addEventListener("click",()=>{nt(z0),A("play"),R(),S("Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&tt==="play"&&!he&&A("pause")}),e.addEventListener("click",()=>{tt==="play"&&!document.pointerLockElement&&R()}),window.addEventListener("keydown",M=>{var I,K;b.add(M.code),M.code==="Escape"&&(tt==="pause"?(A("play"),R()):tt==="play"&&A("pause")),tt==="play"&&(M.code==="KeyF"&&!M.shiftKey&&(t.set("flashlight",!t.value.flashlight),S(t.value.flashlight?"Torch on":"Torch off")),M.code==="KeyF"&&M.shiftKey&&((K=(I=document.documentElement).requestFullscreen)==null||K.call(I)),M.code==="KeyG"&&(t.set("bounce",!t.value.bounce),S(t.value.bounce?"Bounced light on":"Bounced light off")),M.code==="KeyC"&&(k=!k),M.code==="KeyP"&&xt())}),window.addEventListener("keyup",M=>b.delete(M.code)),window.addEventListener("blur",()=>b.clear()),document.addEventListener("mousemove",M=>{tt==="play"&&(document.pointerLockElement===e?(D.lookDX+=M.movementX*U,D.lookDY+=M.movementY*U):w&&(D.lookDX+=(M.clientX-P)*U*1.4,D.lookDY+=(M.clientY-F)*U*1.4,P=M.clientX,F=M.clientY))}),e.addEventListener("mousedown",M=>{w=!0,P=M.clientX,F=M.clientY}),window.addEventListener("mouseup",()=>w=!1);const _=at("stick"),L=_.querySelector("i");_.addEventListener("touchstart",M=>{const I=M.changedTouches[0],K=_.getBoundingClientRect();m.id=I.identifier,m.cx=K.left+K.width/2,m.cy=K.top+K.height/2,m.x=(I.clientX-m.cx)/(K.width/2),m.y=(I.clientY-m.cy)/(K.height/2),M.preventDefault()},{passive:!1});const G=M=>{for(const I of Array.from(M.changedTouches))if(I.identifier===m.id){const K=_.getBoundingClientRect();let ht=(I.clientX-m.cx)/(K.width/2),gt=(I.clientY-m.cy)/(K.height/2);const ue=Math.hypot(ht,gt);ue>1&&(ht/=ue,gt/=ue),m.x=ht,m.y=gt,L.style.transform="translate("+ht*34+"px,"+gt*34+"px)"}else I.identifier===x.id&&(D.lookDX+=(I.clientX-x.x)*.0048,D.lookDY+=(I.clientY-x.y)*.0048,x.x=I.clientX,x.y=I.clientY);M.preventDefault()},O=M=>{for(const I of Array.from(M.changedTouches))I.identifier===m.id&&(m.id=-1,m.x=m.y=0,L.style.transform=""),I.identifier===x.id&&(x.id=-1)};e.addEventListener("touchstart",M=>{if(tt!=="play")return;const I=M.changedTouches[0];x.id<0&&(x.id=I.identifier,x.x=I.clientX,x.y=I.clientY),M.preventDefault()},{passive:!1}),window.addEventListener("touchmove",G,{passive:!1}),window.addEventListener("touchend",O),window.addEventListener("touchcancel",O),at("btn-crouch").addEventListener("click",()=>k=!k),at("btn-run").addEventListener("click",()=>{u=!u,at("btn-run").classList.toggle("on",u)}),at("btn-torch").addEventListener("click",()=>t.set("flashlight",!t.value.flashlight));const N=[["exposure",M=>(M>=0?"+":"")+M.toFixed(1)+" EV"],["bodycam",M=>Math.round(M*100)+"%"],["motion",M=>Math.round(M*100)+"%"],["sharpness",M=>Math.round(M*100)+"%"]];for(const[M,I]of N){const K=at("s-"+M),ht=at("o-"+M);K.value=String(t.value[M]),ht.textContent=I(Number(K.value)),K.addEventListener("input",()=>{t.set(M,Number(K.value)),ht.textContent=I(Number(K.value))})}const W=at("s-quality"),X=()=>W.querySelectorAll("button").forEach(M=>M.classList.toggle("on",M.dataset.q===t.value.quality));X(),W.querySelectorAll("button").forEach(M=>M.addEventListener("click",()=>{const I=M.dataset.q;t.set("quality",I),s.setQuality(Zt[I]),B(),f(),X(),S(Zt[I].label)}));const ct=at("s-time");ct.value=t.value.time,ct.addEventListener("change",()=>{t.set("time",ct.value),f()});const lt=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[M,I]of lt){const K=at(M);K.checked=!!t.value[I],K.addEventListener("change",()=>t.set(I,K.checked))}t.on((M,I)=>{for(const[K,ht]of lt)ht===I&&(at(K).checked=!!M[ht]);I==="sound"&&E.setEnabled(M.sound)});const bt=at("photo-views");for(const M of Be){const I=document.createElement("button");I.innerHTML="<b>"+M.id+"</b>"+M.label,I.title=M.note+" ("+M.photo+")",I.addEventListener("click",()=>{nt(M),A("play"),R()}),bt.appendChild(I)}const zt=at("t-compare");zt.addEventListener("change",()=>at("compare").hidden=!zt.checked);const xt=()=>{s.render(a,n,{time:performance.now()/1e3,dt:1/60});const M=e.toDataURL("image/jpeg",.92),I=document.createElement("a"),K=new Date,ht=gt=>String(gt).padStart(2,"0");I.download="villacana-"+K.getFullYear()+"-"+ht(K.getMonth()+1)+"-"+ht(K.getDate())+"T"+ht(K.getHours())+"-"+ht(K.getMinutes())+"-"+ht(K.getSeconds())+".jpg",I.href=M,I.click(),S("Still saved")};at("btn-save").addEventListener("click",xt),window.addEventListener("resize",B);let Ot=performance.now(),jt=0,ge=0,Xt=0,Jt=0,te="",re=0;const ce={camera:n,pipeline:s,scene:a,store:t,world:q,player:z,frames:0,fps:0,openPanel:V,goHero:nt};window.__pilot=ce;const le=M=>{const I=Math.min(.1,(M-Ot)/1e3);Ot=M;const K=M/1e3;et.uTime.value=K;const ht=t.value;if(et.uBounce.value+=((ht.bounce?1:0)-et.uBounce.value)*Math.min(1,I*6),l.intensity=ht.flashlight?14:0,tt==="play"&&!it){const gt=ue=>b.has(ue)?1:0;D.move.set(gt("KeyD")-gt("KeyA")+m.x,gt("KeyW")+gt("ArrowUp")-gt("KeyS")-gt("ArrowDown")-m.y),D.lookDX+=(gt("ArrowRight")-gt("ArrowLeft"))*I*1.8,D.run=b.has("ShiftLeft")||b.has("ShiftRight")||u||Math.hypot(m.x,m.y)>.95,D.crouch=k,z.update(I,D,ht.motion)}else tt==="title"&&(D.lookDX=Math.sin(K*.15)*6e-4,D.lookDY=0,D.move.set(0,0),z.update(I,D,ht.motion));if(D.lookDX=0,D.lookDY=0,z.apply(n,it?0:ht.motion,K),r.follow(n),E.update(n.position.x,n.position.y,n.position.z,z.yaw,q.coverAt(z.x,z.z),K),tt==="play"&&o.hud){const gt=Nn(z.x,z.z);gt!==te&&(te=gt,re=K,at("place").textContent=gt),at("place").style.opacity=K-re<3.5?"1":"0"}q.motes.group.visible=ht.shafts,q.motes.bind(h,s.height/(2*Math.tan(n.fov*Math.PI/360))),s.render(a,n,{time:K,dt:I}),jt++,Jt++,Xt+=I,Xt>1&&(ge=Jt/Xt,Jt=0,Xt=0),ce.frames=jt,ce.fps=Math.round(ge),requestAnimationFrame(le)};z.onStep=M=>E.step(q.surfaceAt(z.x,z.z),M,D.crouch),requestAnimationFrame(le)}Vn().catch(o=>_e(String(o&&o.message?o.message:o)));
