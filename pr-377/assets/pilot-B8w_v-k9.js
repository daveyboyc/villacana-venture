var Q0=Object.defineProperty;var $0=(o,t,e)=>t in o?Q0(o,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[t]=e;var E=(o,t,e)=>$0(o,typeof t!="symbol"?t+"":t,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{V as Be,C as te,a as de,D as J0,R as t0,H as Nt,B as Xe,F as ze,O as eo,S as o0,M as he,b as s0,W as U0,L as Lt,c as Fe,d as Je,U as Ht,e as to,f as oo,N as so,g as no,P as ao,h as ro,i as io,I as Yt,j as co,k as lo,l as uo,m as ho,n as f0,o as fo,p as po,q as bt,r as vo,s as V0,t as W0,G as ft,u as n0,v as xt,w as mo,E as wo,Q as O0,x as We,y as go,z as xo,T as _t,A as B0,J as bo,K as yo,X as So,Y as j0,Z as zo,_ as Mo,$ as p0,a0 as ko,a1 as Po,a2 as To,a3 as Ao,a4 as Do,a5 as Co,a6 as Ro}from"./three.module-Bra5MgJu.js";import{i as d0}from"./polygon-clipping.esm-B4HvDXQ4.js";const Ie={x0:-186,x1:-130,z0:14,z1:88},Dt={x0:-250,x1:-100,z0:-20,z1:140},qo=36.4552,Eo=-5.05,a0=[{id:"H1",label:"Into the sun",photo:"IMG_2520",x:-155.81,z:39.66,yaw:241,pitch:1,fov:62,sunEl:20,sunAz:233,shafts:1,note:"Covered walkway from the top of the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240,pitch:-13,fov:62,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.51,z:69.21,yaw:162,pitch:3,fov:62,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:1,ev:-.3,note:"North pool from the west deck: clover pool, glass fence, sunlit houses beyond"}];function Fo(o){if(!o)return null;const t=o.toUpperCase();return a0.find(e=>e.id===t)??null}const ut={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:0,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},Ct={grain:.019,halo:.032,fringe:0,distort:.103},v0={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function Go(){const o=new URLSearchParams(location.search),t=o.get("q"),e=o.get("t"),n=r=>{const a=o.get(r);return a?Number(a):null};return{cam:o.get("cam"),hud:o.get("hud")!=="0",quality:t&&t in ut?t:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:o.get("autostart")==="1"||o.has("cam"),w:n("w"),h:n("h"),debug:o.get("debug")}}const zt=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function Rt(){const o=new J0(new Uint16Array(4),1,1,1);return o.format=t0,o.type=Nt,o.needsUpdate=!0,o}const Q={uTime:{value:0},uSunDir:{value:new de(0,1,0)},uSunColor:{value:new te(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new te(.8,.6,.4)},uSkyZenith:{value:new te(.1,.2,.4)},uSkyMid:{value:new te(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new te(1,.5,.2)},uSkyGround:{value:new te(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:Rt()},uProbeB:{value:Rt()},uProbeC:{value:Rt()},uProbeD:{value:Rt()},uProbeOrigin:{value:new de(0,0,0)},uProbeSize:{value:new de(1,1,1)},uProbeOn:{value:0},uPcss:{value:new Be(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new Be(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new Be(0,0,-100,1))},uGroundBounce:{value:new te(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new Be(0,0,0,0))},uSkyWarm:{value:0}},r0=new Xe;r0.setAttribute("position",new ze([-1,-1,0,3,-1,0,-1,3,0],3));r0.setAttribute("uv",new ze([0,0,2,0,0,2],2));const Lo="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",At=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,_o=new eo(-1,1,1,-1,0,1),H0=new o0,i0=new he(r0,void 0);i0.frustumCulled=!1;H0.add(i0);function He(o,t,e={}){return new s0({vertexShader:Lo,fragmentShader:o,uniforms:t,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Ye(o,t,e){i0.material=t,o.setRenderTarget(e),o.render(H0,_o)}function et(o,t,e={}){return new U0(Math.max(1,Math.floor(o)),Math.max(1,Math.floor(t)),{type:Nt,format:t0,minFilter:Lt,magFilter:Lt,depthBuffer:!1,generateMipmaps:!1,...e})}const No=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${At}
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
}`,Io=`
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
}`;class Uo{constructor(t,e){E(this,"rt");E(this,"tmp");E(this,"gtao");E(this,"blur");E(this,"frame",0);this.rt=et(t,e,{type:Ht}),this.tmp=et(t,e,{type:Ht}),this.gtao=He(No,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Je},uProj:{value:new Je},uRes:{value:new Fe(t,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=He(Io,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new Fe(1/t,1/e)},uProjInv:{value:new Je}})}resize(t,e){this.rt.setSize(t,e),this.tmp.setSize(t,e),this.gtao.uniforms.uRes.value.set(t,e),this.blur.uniforms.uTexel.value.set(1/t,1/e)}render(t,e,n,r){const a=this.gtao.uniforms;a.tDepth.value=n,a.tG.value=r,a.uProjInv.value.copy(e.projectionMatrixInverse),a.uProj.value.copy(e.projectionMatrix),a.uFrame.value=this.frame++%16,Ye(t,this.gtao,this.tmp);const s=this.blur.uniforms;s.tAO.value=this.tmp.texture,s.tDepth.value=n,s.uProjInv.value.copy(e.projectionMatrixInverse),Ye(t,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const Vo=`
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
}`,Wo=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class Oo{constructor(t,e){E(this,"down",[]);E(this,"up",[]);E(this,"downMat");E(this,"upMat");E(this,"levels",5);this.downMat=He(Vo,{tSrc:{value:null},uTexel:{value:new Fe},uClamp:{value:40}}),this.upMat=He(Wo,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new Fe},uMix:{value:.9}}),this.build(t,e)}build(t,e){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const r=Math.pow(2,n+1);this.down.push(et(t/r,e/r)),this.up.push(et(t/r,e/r))}}resize(t,e){this.build(t,e)}get output(){return this.up[0].texture}render(t,e,n,r){let a=e,s=n,i=r;for(let p=0;p<this.levels;p++)this.downMat.uniforms.tSrc.value=a,this.downMat.uniforms.uTexel.value.set(1/s,1/i),Ye(t,this.downMat,this.down[p]),a=this.down[p].texture,s=this.down[p].width,i=this.down[p].height;let u=this.down[this.levels-1].texture,l=this.down[this.levels-1].width,h=this.down[this.levels-1].height;for(let p=this.levels-1;p>=0;p--)this.upMat.uniforms.tLow.value=u,this.upMat.uniforms.tHigh.value=this.down[p].texture,this.upMat.uniforms.uTexel.value.set(1/l,1/h),this.upMat.uniforms.uMix.value=p===this.levels-1?0:.85,Ye(t,this.upMat,this.up[p]),u=this.up[p].texture,l=this.up[p].width,h=this.up[p].height}dispose(){for(const t of[...this.down,...this.up])t.dispose()}}const Bo=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
varying vec2 vUv;
${At}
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
    c += sh * uShaft;
  }
  gl_FragColor = vec4(c, 1.0);
}`,jo=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm;
varying vec2 vUv;
${At}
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
  // (a golden-hour open view keeps its shade warm-brown with only a hint of sky blue)
  vec3 shadeTint = mix(vec3(0.88, 0.96, 1.1), vec3(1.04, 0.97, 0.9), uWarm);
  col *= mix(vec3(1.0), mix(shadeTint, vec3(1.0), smoothstep(0.0, 0.18, lm)), scene);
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
}`,Ho=`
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
}`;class Yo{constructor(t,e){E(this,"merged");E(this,"ldr");E(this,"fxaa");E(this,"merge");E(this,"comp");this.merged=et(t,e,{generateMipmaps:!0,minFilter:to}),this.ldr=et(t,e,{type:Ht}),this.fxaa=He(Ho,{tSrc:{value:null},uRes:{value:new Fe(t,e)}}),this.merge=He(Bo,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new Fe(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1}}),this.comp=He(jo,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new Fe(t,e)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:Ct.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:Ct.halo},uFringe:{value:Ct.fringe},uDistort:{value:Ct.distort},uAutoExp:{value:1},uSunUV:{value:new de},uSunCol:{value:new te},uFlare:{value:1},uWarm:Q.uSkyWarm})}resize(t,e){this.merged.setSize(t,e),this.ldr.setSize(t,e),this.comp.uniforms.uRes.value.set(t,e),this.fxaa.uniforms.uRes.value.set(t,e)}mergeInputs(t,e,n,r,a,s,i,u,l){const h=this.merge.uniforms;h.tDepth.value=i??null,u&&(h.uNear.value=u.near,h.uFar.value=u.far),l&&h.uShaftRes.value.copy(l),h.tColor.value=e,h.tG.value=n,h.tAO.value=r,h.tShaft.value=a,h.tSSR.value=s,h.uAO.value=r?1:0,h.uShaft.value=a?1:0,h.uSSR.value=s?1:0,Ye(t,this.merge,this.merged)}finish(t,e,n,r,a){const s=this.comp.uniforms;s.uSunUV.value.copy(a.sunUV),s.uSunCol.value.copy(a.sunCol),s.uFlare.value=a.flare,s.tHdr.value=e,s.tBloom.value=n,s.tExp.value=r,s.tG.value=a.gbuf,s.uEV.value=a.ev,s.uBodycam.value=a.bodycam,s.uSharp.value=a.sharp,s.uGrain.value=a.grain,s.uTime.value=a.time,s.uTone.value=a.tone,s.uAutoExp.value=a.auto?1:0,Ye(t,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Ye(t,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const Xo=`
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
}`;class Zo{constructor(){E(this,"a",et(1,1));E(this,"b",et(1,1));E(this,"mat");E(this,"first",1);this.mat=He(Xo,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new Fe(1,1)}})}get texture(){return this.a.texture}render(t,e,n,r,a,s){const i=this.mat.uniforms;i.tColor.value=e,i.tG.value=s,i.tPrev.value=this.a.texture,i.uDt.value=Math.min(a,.1),i.uFirst.value=this.first,i.uSize.value.set(n,r),this.first=0,Ye(t,this.mat,this.b);const u=this.a;this.a=this.b,this.b=u}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const Ko=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[4]; uniform vec4 uAirB[4]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${At}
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
  return 0.01 + 4.4 * smoothstep(0.55, 0.78, n);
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
      if (lit > 0.0) sum += lit * (airDensity(p) * streaks(p) + uHaze * exp(-max(p.y, 0.0) * 0.22)) * sl;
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
}`;class Qo{constructor(t,e,n,r){E(this,"rt");E(this,"mat");E(this,"frame",0);E(this,"invVP",new Je);this.rt=et(t,e);const a=[0,1,2,3].map(()=>new Be),s=[0,1,2,3].map(()=>new Be);r.slice(0,4).forEach((i,u)=>{a[u].set(i.cx,i.cz,i.halfLen,i.halfWidth),s[u].set(i.ax,i.az,i.density,i.height)}),this.mat=He(Ko,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Je},uCam:{value:new de},uSunDir:{value:new de},uSunColor:{value:new te},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:a},uAirB:{value:s}},{STEPS:String(n)})}setSteps(t){this.mat.defines.STEPS=String(t),this.mat.needsUpdate=!0}resize(t,e){this.rt.setSize(t,e)}render(t,e,n,r,a,s){const i=r.shadow.map;if(!i)return!1;const u=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),u.tDepth.value=n,u.tShadow.value=i.texture,u.uShadowMat.value.copy(r.shadow.matrix),u.uCam.value.copy(e.position),u.uSunDir.value.copy(r.position).sub(r.target.position).normalize(),u.uSunColor.value.copy(a),u.uFrame.value=this.frame++%32,u.uTime.value=performance.now()/1e3,u.uNear.value=e.near,u.uFar.value=e.far,u.uGain.value=s,u.uBias.value=Math.abs(r.shadow.bias)*1.5+2e-4,Ye(t,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const $o=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${At}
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
}`;class Jo{constructor(t,e,n){E(this,"rt");E(this,"mat");E(this,"frame",0);this.rt=et(t,e),this.mat=He($o,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Je},uProjInv:{value:new Je},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(t,e){this.rt.setSize(t,e)}render(t,e,n,r,a){const s=this.mat.uniforms;s.tColor.value=n,s.tDepth.value=r,s.tG.value=a,s.uProj.value.copy(e.projectionMatrix),s.uProjInv.value.copy(e.projectionMatrixInverse),s.uFrame.value=this.frame++%16,Ye(t,this.mat,this.rt)}dispose(){this.rt.dispose()}}const es=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class ts{constructor(t,e){E(this,"renderer");E(this,"sceneRT");E(this,"width",2);E(this,"height",2);E(this,"preset",ut.balanced);E(this,"caps");E(this,"ao",null);E(this,"shafts",null);E(this,"ssr",null);E(this,"bloom");E(this,"exposure",new Zo);E(this,"comp");E(this,"debugMat",He(es,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));E(this,"airs",[]);E(this,"sun",null);E(this,"sunColor",new te(1,1,1));E(this,"shaftGain",1);E(this,"flare",1);E(this,"preRender",[]);E(this,"debug",null);E(this,"fixedExposure",null);E(this,"viewEV",0);E(this,"sunUV",new de);E(this,"sunTmp",new de);E(this,"camera",null);E(this,"shaftResV",new Fe(1,1));this.settings=e;const n=new oo({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=so,n.outputColorSpace=no,n.shadowMap.enabled=!0,n.shadowMap.type=ao,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const r=n.getContext(),a=typeof WebGL2RenderingContext<"u"&&r instanceof WebGL2RenderingContext;this.caps={webgl2:a,halfFloat:!!r.getExtension("EXT_color_buffer_half_float")||!!r.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:a?r.getParameter(r.MAX_SAMPLES):0}}setQuality(t){this.preset=t,this.build()}fit(t,e,n,r=1){let a=t*n,s=e*n;const i=this.preset.maxPixels,u=Math.min(1,Math.sqrt(i/(a*s)))*r;a=Math.max(2,Math.round(a*u)),s=Math.max(2,Math.round(s*u)),!(a===this.width&&s===this.height&&this.sceneRT)&&(this.width=a,this.height=s,this.renderer.setPixelRatio(1),this.renderer.setSize(a,s,!1),this.build())}build(){var l,h,p,c;const t=this.width,e=this.height,n=this.preset,r=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=r,(l=this.sceneRT)==null||l.dispose();const a=new ro(t,e);a.type=io,this.sceneRT=new U0(t,e,{type:Nt,format:t0,count:2,samples:r,minFilter:Lt,magFilter:Lt,depthBuffer:!0,depthTexture:a,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const s=d=>[Math.max(2,Math.round(t*d)),Math.max(2,Math.round(e*d))];if((h=this.ao)==null||h.dispose(),this.ao=null,n.gtao!=="off"){const[d,v]=s(n.gtao==="half"?.5:1);this.ao=new Uo(d,v)}(p=this.shafts)==null||p.dispose();const[i,u]=s(n.rayScale);if(this.shafts=new Qo(i,u,n.steps,this.airs),(c=this.ssr)==null||c.dispose(),this.ssr=null,n.ssr!=="off"){const[d,v]=s(n.ssr==="half"?.5:1);this.ssr=new Jo(d,v,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(t,e):this.bloom=new Oo(t,e),this.comp?this.comp.resize(t,e):this.comp=new Yo(t,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(t){this.airs=t,this.sceneRT&&this.build()}render(t,e,n){const r=this.renderer,a=this.settings();for(const c of this.preRender)c(r,t,e);this.camera=e,Q.uExpTex.value=this.exposure.texture,r.setRenderTarget(this.sceneRT),r.setClearColor(0,1),r.clear(!0,!0,!0),r.render(t,e);const s=this.sceneRT.depthTexture,i=this.sceneRT.textures[0],u=this.sceneRT.textures[1];let l=null;this.ao&&a.ao&&(this.ao.render(r,e,s,u),l=this.ao.rt.texture);let h=null;this.shafts&&a.shafts&&this.sun&&this.shafts.render(r,e,s,this.sun,this.sunColor,this.shaftGain)&&(h=this.shafts.rt.texture);let p=null;this.ssr&&a.reflections&&(this.ssr.render(r,e,i,s,u),p=this.ssr.rt.texture),this.comp.mergeInputs(r,i,u,l,h,p,s,e,this.shaftRes()),this.finishFrom(this.comp.merged.texture,n,a),r.setRenderTarget(null)}finishFrom(t,e,n){const r=this.renderer;if(this.bloom.render(r,t,this.width,this.height),this.exposure.render(r,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const a=this.debugMat.uniforms;let s=t;a.uMode.value=0,this.debug==="ao"&&this.ao?(s=this.ao.rt.texture,a.uMode.value=0):this.debug==="shafts"&&this.shafts?(s=this.shafts.rt.texture,a.uMode.value=2,a.uScale.value=1):this.debug==="g"?(s=this.sceneRT.textures[1],a.uMode.value=2,a.uScale.value=1):this.debug==="depth"?(s=this.sceneRT.depthTexture,a.uMode.value=1):this.debug==="ssr"&&this.ssr?(s=this.ssr.rt.texture,a.uMode.value=2):this.debug==="bloom"?(s=this.bloom.output,a.uMode.value=2,a.uScale.value=1):this.debug==="hdr"&&(s=this.sceneRT.textures[0],a.uMode.value=2,a.uScale.value=.3),a.tSrc.value=s,Ye(r,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const a=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),s=a.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new de(0,0,-1).applyQuaternion(this.camera.quaternion).dot(a)>0&&Math.abs(s.x)<.98&&Math.abs(s.y)<.98&&this.sunUV.set(s.x*.5+.5,s.y*.5+.5,1)}this.comp.finish(r,t,this.bloom.output,this.exposure.texture,{gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:e.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(t,e){const n=this.renderer,r=this.settings();for(const p of this.preRender)p(n,t,e);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(t,e);const a=this.sceneRT.depthTexture,s=this.sceneRT.textures[0],i=this.sceneRT.textures[1];let u=null;this.ao&&r.ao&&(this.ao.render(n,e,a,i),u=this.ao.rt.texture);let l=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(n,e,a,this.sun,this.sunColor,this.shaftGain)&&(l=this.shafts.rt.texture);let h=null;return this.ssr&&r.reflections&&(this.ssr.render(n,e,s,a,i),h=this.ssr.rt.texture),this.comp.mergeInputs(n,s,i,u,l,h,a,e,this.shaftRes()),this.comp.merged.texture}}const Ke=Math.PI/180;function os(o,t,e){const r=o.getTime()/864e5+24405875e-1-2451545,a=(280.46+.9856474*r)%360,s=(357.528+.9856003*r)%360*Ke,i=(a+1.915*Math.sin(s)+.02*Math.sin(2*s))*Ke,u=(23.439-4e-7*r)*Ke,l=Math.asin(Math.sin(u)*Math.sin(i)),h=Math.atan2(Math.cos(u)*Math.sin(i),Math.cos(i)),c=((280.46061837+360.98564736629*r)%360+e)*Ke-h,d=t*Ke,v=Math.sin(d)*Math.sin(l)+Math.cos(d)*Math.cos(l)*Math.cos(c),F=Math.asin(v),R=Math.atan2(Math.sin(c),Math.cos(c)*Math.sin(d)-Math.tan(l)*Math.cos(d))+Math.PI;return{elevation:F/Ke,azimuth:(R/Ke%360+360)%360}}function ss(o){const t=o.elevation*Ke,e=o.azimuth*Ke;return[Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t)]}function ns(o){const t=Math.max(o,1.5),e=1/(Math.sin(t*Ke)+.15*Math.pow(t+3.885,-1.253)),r=[.115,.17,.27].map(s=>Math.exp(-s*e)),a=Math.max(...r);return[r[0]/a,r[1]/a,r[2]/a]}const as={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},wt={el:NaN,az:NaN},it={el:NaN,az:NaN};function m0(o){const t=as[o],e=os(new Date(t.when),qo,Eo);t.el!==void 0&&t.az!==void 0&&(e.elevation=t.el,e.azimuth=t.az),o==="golden"&&Number.isFinite(it.el)&&Number.isFinite(it.az)&&(e.elevation=it.el,e.azimuth=it.az),Number.isFinite(wt.el)&&(e.elevation=wt.el),Number.isFinite(wt.az)&&(e.azimuth=wt.az);const n=ss(e),r=new de(n[0],n[1],n[2]).normalize(),a=ns(o==="golden"?Math.min(e.elevation,Q.uSkyWarm.value>0?5.5:8.5):e.elevation),s=new te(a[0],a[1],a[2]);return Q.uSunDir.value.copy(r),Q.uSunColor.value.copy(s),Q.uSunIntensity.value=t.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),Q.uSkyHorizon.value.setRGB(...t.horizon),Q.uSkyMid.value.setRGB(...t.mid),Q.uSkyZenith.value.setRGB(...t.zenith),Q.uSkyGlow.value.setRGB(...t.glow),Q.uSkyGround.value.setRGB(...t.ground),{preset:o,sun:e,dir:r,colour:s}}const rs=`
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
}`,is=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,w0=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${rs}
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
}`;function g0(o,t){const e={};o?e.MRT="1":e.ENVCOOL="1",t&&(e.DISC="1",e.MOUNTAINS="1");const n=o?w0:w0.replace("layout(location = 1) out highp vec4 gNormal;","");return new s0({vertexShader:is,fragmentShader:n,defines:e,uniforms:{uSunDir:Q.uSunDir,uSunColor:Q.uSunColor,uSkyHorizon:Q.uSkyHorizon,uSkyMid:Q.uSkyMid,uSkyGain:o?Q.uSkyGain:{value:1},uExpTex:Q.uExpTex,uSkyZenith:Q.uSkyZenith,uSkyGlow:Q.uSkyGlow,uSkyGround:Q.uSkyGround,uSkyWarm:Q.uSkyWarm,uDisc:{value:60}},side:ho,depthWrite:!1,depthTest:!1,toneMapped:!1})}class cs{constructor(t){E(this,"dome");E(this,"cubeRT");E(this,"cubeCam");E(this,"capScene",new o0);E(this,"pmrem");E(this,"envRT",null);this.renderer=t;const e=new Yt(1,3);this.dome=new he(e,g0(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new he(e,g0(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new co(128,{type:Nt,generateMipmaps:!1}),this.cubeCam=new lo(.1,10,this.cubeRT),this.pmrem=new uo(t)}refreshEnvironment(t){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,t.environment=e.texture}follow(t){this.dome.position.copy(t.position),this.dome.scale.setScalar(100)}}function ls(){const o=f0.shadowmap_pars_fragment;if(o.includes("PILOT_PCSS"))return;const t=`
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
float getShadowOrig(`;f0.shadowmap_pars_fragment=o.replace("float getShadow(",t)}function us(o,t,e){const n=new de((Ie.x0+Ie.x1)/2,2,(Ie.z0+Ie.z1)/2);o.target.position.copy(n),o.target.updateMatrixWorld();const r=n.clone().addScaledVector(t,200);o.position.copy(r),o.updateMatrixWorld();const a=o.shadow.camera;a.position.copy(r),a.lookAt(n),a.updateMatrixWorld(!0);const s=a.matrixWorldInverse.copy(a.matrixWorld).invert(),i=[Ie.x0-3,Ie.x1+3],u=[Ie.z0-3,Ie.z1+3];let l=1/0,h=-1/0,p=1/0,c=-1/0;const d=new de;for(const ve of i)for(const A of u)for(const W of[-.5,8])d.set(ve,W,A).applyMatrix4(s),l=Math.min(l,d.x),h=Math.max(h,d.x),p=Math.min(p,d.y),c=Math.max(c,d.y);let v=1/0,F=-1/0;for(const ve of[Dt.x0,Dt.x1])for(const A of[Dt.z0,Dt.z1])for(const W of[-1,14])d.set(ve,W,A).applyMatrix4(s),v=Math.min(v,-d.z),F=Math.max(F,-d.z);a.left=l,a.right=h,a.bottom=p,a.top=c,a.near=Math.max(.5,v-5),a.far=F+5,a.updateProjectionMatrix();const R=h-l,y=c-p,M=e/Math.max(R,y),V=Math.min(e,Math.max(256,Math.ceil(R*M/64)*64)),ee=Math.min(e,Math.max(256,Math.ceil(y*M/64)*64));o.shadow.mapSize.set(V,ee),o.shadow.map&&(o.shadow.map.dispose(),o.shadow.map=null);const T=a.far-a.near,Y=Math.max(R,y)/e;return o.shadow.bias=-.05/T,o.shadow.normalBias=Y*2.6,o.shadow.radius=1,Q.uPcss.value.set(T,Y,2*Math.tan(.265*Math.PI/180),14),{range:T,texelM:Y}}const x0="villacana-pilot-settings-v2";class b0{constructor(t={}){E(this,"value");E(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(x0)??"{}")}catch{}this.value={...v0,...e,...t},this.value.quality in ut||(this.value.quality=v0.quality)}set(t,e){if(this.value[t]!==e){this.value[t]=e;try{localStorage.setItem(x0,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,t)}}on(t){this.listeners.push(t)}static defaultQuality(t){return t?"performance":"balanced"}}const hs=`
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
`,fs=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,ps=`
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
`;function ke(o){const t={color:16777215,roughness:1,metalness:0,...o.params??{}},e=o.physical?new fo({...t,clearcoat:1}):new po(t);return e.shadowSide=bt,e.onBeforeCompile=n=>{if(n.uniforms.uTime=Q.uTime,n.uniforms.uWind=Q.uWind,n.uniforms.uSunDir=Q.uSunDir,n.uniforms.uSunColor=Q.uSunColor,n.uniforms.uBounce=Q.uBounce,n.uniforms.uProbeOn=Q.uProbeOn,n.uniforms.uProbeA=Q.uProbeA,n.uniforms.uProbeB=Q.uProbeB,n.uniforms.uProbeC=Q.uProbeC,n.uniforms.uProbeD=Q.uProbeD,n.uniforms.uProbeOrigin=Q.uProbeOrigin,n.uniforms.uProbeSize=Q.uProbeSize,n.uniforms.uPcss=Q.uPcss,n.uniforms.uFlash=Q.uFlash,n.uniforms.uCoverA=Q.uCoverA,n.uniforms.uCoverB=Q.uCoverB,n.uniforms.uGroundBounce=Q.uGroundBounce,n.uniforms.uSkyWarm=Q.uSkyWarm,o.uniforms)for(const a of Object.keys(o.uniforms))n.uniforms[a]=o.uniforms[a];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${fs}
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
${hs}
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
      #endif`),r=r.replace("#include <lights_fragment_maps>",ps),r=r.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${o.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.25 + 0.75 * pow(back, 3.0)) * g_sunVis; reflectedLight.directDiffuse += diffuseColor.rgb * uSunColor * 0.9 * thru; }":""}`),r=r.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness, ${o.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=r},e.customProgramCacheKey=()=>o.key,e}function Ut(o){let t=0;for(let e=0;e<o.length;e++){const n=o[e],r=o[(e+1)%o.length];t+=n[0]*r[1]-r[0]*n[1]}return t/2}function lt(o,t,e){let n=!1;for(let r=0,a=e.length-1;r<e.length;a=r++){const s=e[r][0],i=e[r][1],u=e[a][0],l=e[a][1];i>t!=l>t&&o<(u-s)*(t-i)/(l-i)+s&&(n=!n)}return n}function c0(o,t){const e=Math.hypot(t[0],t[1]),n=t[0]/e,r=t[1]/e;return{ox:o[0],oz:o[1],ax:n,az:r,cx:-r,cz:n}}function l0(o,t,e){const n=t-o.ox,r=e-o.oz;return[n*o.ax+r*o.az,n*o.cx+r*o.cz]}function oe(o,t,e){return[o.ox+o.ax*t+o.cx*e,o.oz+o.az*t+o.cz*e]}const Oe=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[[-164.75,18.93],[-145.08,52.69]],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},{id:"elena-south",name:"Calle Elena (south)",pts:[[-153.67,57.81],[-149,65.4]],hw:.75,front:1.9,walk:[0,2.3],kind:1},{id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.35,75.7],[-163.6,83.7],[-162.4,86.6]],hw:.85,front:2.3,walk:[0,9.6],kind:2}],ne=c0([-154.925,38.585],[-.8685,.4956]),je=9.05,se=1.65,Z=.4,Ve=3.05,Se={a0:je,a1:je+3.6,hw:2.3},ds={a0:-1.6},Ae={a0:Se.a1,a1:Se.a1+19,hw:1.7,path:.95},Me=c0([-170.75,68.45],[.3,.954]),qe=7.4,ge=1.45,rt=2.85,Qe=[-177.4,20.15],u0=[[0,0,3.55],[-2.45,0,2.6],[2.45,0,2.6],[0,-2.45,2.6],[0,2.45,2.6]],dt=-.16,$={x0:-185,x1:-168.3,z0:10.6,z1:29.4},ot={x0:-183.7,x1:-171,z0:13.6,z1:26.7,gate:[18.9,21.3]};function y0(o){const t=Math.cos(o),e=Math.sin(o);let n=0;for(const[r,a,s]of u0){const i=r*t+a*e,u=r*r+a*a-s*s,l=i*i-u;l>=0&&(n=Math.max(n,i+Math.sqrt(l)))}return n}function vs(o,t,e=0){const n=o-Qe[0],r=t-Qe[1];for(const[a,s,i]of u0)if((n-a)**2+(r-s)**2<(i+e)**2)return!0;return!1}const De=[{id:"walk-apron",f:ne,a0:ds.a0,a1:.02,c0:-se,c1:se,kind:1,y:0},{id:"walkway",f:ne,a0:0,a1:je,c0:-se,c1:se,kind:2,y:Z},{id:"walk-court",f:ne,a0:Se.a0,a1:Se.a1,c0:-2.3,c1:Se.hw,kind:2,y:Z},{id:"miguel",f:Me,a0:-.6,a1:qe,c0:-ge,c1:ge,kind:2,y:0},{id:"junction",f:c0([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:ne,a0:Ae.a0,a1:Ae.a1-.5,c0:-.95,c1:Ae.path,kind:1,y:Z}];function ms(o,t){return o<0?0:o>=1?Z:t>.12?Math.min(Z,o/1.65*Z):o<.5?Z/3:2*Z/3}function ws(o,t){const[e,n]=l0(ne,o,t);return e>=0&&e<=Se.a1+.2&&Math.abs(n)<=Se.hw+.3?ms(e,n):e>Se.a1&&e<=Ae.a1+.3&&Math.abs(n)<=Ae.hw+.3?Z:0}function ht(o,t,e){let n={d:1/0,s:0,side:0},r=0;for(let a=0;a+1<o.pts.length;a++){const s=o.pts[a],i=o.pts[a+1],u=i[0]-s[0],l=i[1]-s[1],h=Math.hypot(u,l);let p=((t-s[0])*u+(e-s[1])*l)/(h*h);p=Math.max(0,Math.min(1,p));const c=s[0]+u*p,d=s[1]+l*p,v=Math.hypot(t-c,e-d);v<n.d&&(n={d:v,s:r+p*h,side:Math.sign(u*(e-s[1])-l*(t-s[0]))}),r+=h}return n}function Ce(o,t,e,n=0){const[r,a]=l0(o.f,t,e);return r>=o.a0-n&&r<=o.a1+n&&a>=o.c0-n&&a<=o.c1+n}function Mt(o,t,e,n,r){return[oe(o,t,n),oe(o,e,n),oe(o,e,r),oe(o,t,r)]}function gs(o,t){const e=[];for(let n=0;n+1<o.pts.length;n++){const r=o.pts[n],a=o.pts[n+1],s=a[0]-r[0],i=a[1]-r[1],u=Math.hypot(s,i),l=s/u,h=i/u,p=-h*t,c=l*t,d=.02;if(e.push([[r[0]-l*d+p,r[1]-h*d+c],[a[0]+l*d+p,a[1]+h*d+c],[a[0]+l*d-p,a[1]+h*d-c],[r[0]-l*d-p,r[1]-h*d-c]]),n>0){const v=[];for(let F=0;F<16;F++){const R=F/16*Math.PI*2;v.push([r[0]+Math.cos(R)*t,r[1]+Math.sin(R)*t])}e.push(v)}}return e}const xs=new Be(ne.ox,ne.oz,ne.ax,ne.az),Y0=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function S0(o=new te(1,1,1),t="stucco"){return ke({key:t,uniforms:{uTint:{value:o},uWalkF:{value:xs},uStains:Q.uStains},surface:Y0+`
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
  base *= 0.93 + 0.1 * big;
  base = mix(base, base * vec3(0.95, 0.93, 0.88), smoothstep(0.45, 0.75, blot) * 0.6);
  base = mix(base, base * 1.04, patchy * 0.7);
  // trowel relief: overlapping fan-shaped strokes about a hand wide, read in raking light
  vec2 tq = vec2(q.x * 1.7 + sin(q.y * 2.1 + q.x * 0.7) * 0.35, q.y * 2.6 + sin(q.x * 1.9) * 0.3);
  float trowel = fbm2(tq + 2.0);
  float stroke = smoothstep(0.35, 0.75, fbm2(vec2(q.x * 3.2 + q.y * 1.1, q.y * 5.5 - q.x * 0.8) + 9.0));
  float mid = fbm2(q * 7.0 + 5.0);
  float fine = vnoise2(q * 48.0);
  // rising damp: a clearly visible darker band along the bottom ~30 cm with a wavy ochre tide line, mottled inside,
  // and a dark splash band right at the floor
  float footN = fbm2(vec2(q.x * 1.6, 0.0) + 9.0);
  float tideY = 0.24 + 0.14 * footN + 0.03 * sin(q.x * 3.7);
  float tw = max(fw * 1.5, 0.012);
  float foot = 1.0 - smoothstep(tideY - tw, tideY + tw, yf);
  float tide = (1.0 - smoothstep(0.0, 0.035 + tw, abs(yf - tideY))) * 0.7;
  float footMott = 0.75 + 0.5 * fbm2(q * vec2(4.0, 9.0) + 2.0);
  base = mix(base, base * vec3(0.56, 0.5, 0.41) * footMott, foot * 0.9 * vert);
  base = mix(base, vec3(0.5, 0.39, 0.25), tide * 0.55 * vert);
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
      float across = 1.0 - smoothstep(st.w * 0.7, st.w + 0.05, dxz);
      float runs = smoothstep(0.3, 0.7, vnoise2(vec2(q.x * 16.0, st.x * 3.1))) * (0.6 + 0.4 * vnoise2(vec2(q.x * 40.0, q.y * 2.0)));
      float len = 0.55 + 0.9 * vnoise2(vec2(q.x * 7.0, st.z + 4.0));
      float fade = 1.0 - smoothstep(0.0, len, below);
      float head = (1.0 - smoothstep(0.0, 0.12, below)) * 0.5;
      stain = max(stain, (runs * fade + head) * across);
    }
    stain = clamp(stain, 0.0, 1.0);
    base = mix(base, base * vec3(0.5, 0.45, 0.37), stain * 0.85);
  }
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
}`})}function bs(){return ke({key:"painted",surface:Y0+`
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
}`})}const X0=`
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
  vec3 c = mix(dark, pale, smoothstep(0.35, 0.65, lines));
  float mortar = (1.0 - smoothstep(0.05, 0.22, edge)) * res;
  vec3 mc = vec3(0.3, 0.28, 0.25);
  c = mix(c, mc, mortar);
  c = mix(mix(c, mc, 0.2), c, res);
  // matte stone: no clear coat, no glitter
  rough = 0.93;
  h = (1.0 - mortar) * 0.003 * sqrt(clamp(edge, 0.0, 1.0)) * res;
  return c;
}
`;function ys(o){return ke({key:"ground",physical:!0,uniforms:o,surface:X0+`
uniform vec4 uLaneA[8]; uniform vec4 uLaneB[8];
uniform vec4 uRectA[8]; uniform vec4 uRectB[8]; uniform vec4 uRectC[8];
uniform vec4 uMatA[4];
uniform vec4 uPool[5];
uniform vec4 uDeck;
uniform vec4 uFence;
uniform vec4 uWet;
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
    vec2 hlf = vec2(uMatA[i].z, uMatA[i].z * 0.86);
    if (abs(m.x) < hlf.x && abs(m.y) < hlf.y && wp.y > -0.05) {
      uMatHalf = vec2(hlf.x / hlf.y, 1.0);
      float pr, ph; vec3 pc = pebbles(p, m / hlf.y, pr, ph);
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
  // a damp patch on the tiles by the hose and the potted geranium: darker, with a glossy wet film
  if (uWet.z > 0.0) {
    vec2 wq = (p - uWet.xy) / uWet.z;
    float wd = length(wq * vec2(1.0, 1.5)) + 0.45 * (fbm2(p * 3.0 + 2.0) - 0.5);
    float wet = (1.0 - smoothstep(0.6, 0.95, wd)) * step(abs(wp.y - uWet.w), 0.1);
    c *= 1.0 - 0.3 * wet;
    rough = mix(rough, 0.06, wet);
    glaze = mix(glaze, 0.85, wet);
    h *= 1.0 - 0.7 * wet;
  }
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function Ss(o="terracotta"){return ke({key:o,surface:X0+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float r, h;
  vec2 q = abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, vec2(-wn.z, wn.x)), wp.y);
  g_fw = pfwidth(q);
  s.albedo = terracottaTile(q, 0.24, 3.0, r, h);
  s.rough = r; s.height = h;
  return s;
}`})}function zs(){return ke({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function Ms(){return ke({key:"roof",surface:`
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
}`})}function qt(o=new te(.28,.14,.07),t="timber"){return ke({key:t,physical:!0,uniforms:{uTone:{value:o}},surface:`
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
}`})}function z0(o,t){return ke({key:t,uniforms:{uIron:{value:o}},surface:`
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
}`})}function ks(){return ke({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function Ps(){const o=ke({key:"fenceglass",transparent:!0,surface:`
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
}`});return o.transparent=!0,o.depthWrite=!1,o.side=bt,o}function Ts(){const o=ke({key:"awning",surface:`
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
}`});return o.side=bt,o}function Vt(o="leaves",t=.55){const e=ke({key:o,translucency:!0,uniforms:{uLeafRough:{value:t}},vertexBegin:`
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
}`});return e.side=bt,e}function M0(o=new te(.2,.15,.11),t="bark"){return ke({key:t,uniforms:{uBark:{value:o}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function As(){return ke({key:"pot",surface:`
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
}`})}function Xt(o=null,t=new te(.78,.78,.74),e="ceramic"){return ke({key:e,physical:!0,params:o?{map:o}:{},uniforms:{uCer:{value:t}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function Ds(){return ke({key:"coping",surface:`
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
}`})}function Cs(){return ke({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function Rs(){return ke({key:"water",physical:!0,surface:`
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
  // golden sun glints dancing on the ripple crests (stronger toward grazing view)
  float gl = vnoise2(p * 11.0 + vec2(t * 0.7, -t * 0.5)) * vnoise2(p * 17.0 - vec2(t * 0.4, t * 0.6));
  float gl2 = vnoise2(p * 31.0 + vec2(-t * 0.9, t * 0.8));
  float glint = smoothstep(0.62, 0.82, gl) * smoothstep(0.6, 0.85, gl2) * (1.0 - smoothstep(0.01, 0.05, pfwidth(p)));
  float graze = 1.0 - abs(V.y);
  s.emissive += uSunColor * vec3(1.0, 0.78, 0.45) * glint * (0.4 + 1.6 * graze * graze) * 0.8;
  s.rough = 0.02;
  s.clear = 1.0; s.ccRough = 0.02;
  s.height = h * (1.0 - smoothstep(0.02, 0.1, pfwidth(p)) * 0.5);
  return s;
}`})}function qs(){return ke({key:"pooltile",physical:!0,surface:`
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
}`})}function k0(o=6){return ke({key:"lanternglass",uniforms:{uGlow:{value:o}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function Es(){const o=ke({key:"lanternpane",transparent:!0,surface:`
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
}`});return o.transparent=!0,o.depthWrite=!1,o.side=bt,o}function nt(o,t){return ke({key:t,uniforms:{uCloth:{value:o}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function Fs(){return ke({key:"coir",surface:`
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
}`})}function Gs(){return ke({key:"soilmound",surface:`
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
}`})}const P0=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}];class me{constructor(){E(this,"pos",[]);E(this,"nor",[]);E(this,"uv",[]);E(this,"idx",[]);E(this,"seeds",[]);E(this,"seed",0);E(this,"extra",{});E(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(t,e){this.extra[t]||(this.extra[t]=new Array(this.vertexCount*e).fill(0),this.extraSize[t]=e)}vertex(t,e,n,r,a){const s=this.vertexCount;this.pos.push(t[0],t[1],t[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(n,r),this.seeds.push(this.seed);for(const i of Object.keys(this.extra)){const u=this.extraSize[i],l=a&&a[i]?a[i]:new Array(u).fill(0);for(let h=0;h<u;h++)this.extra[i].push(l[h])}return s}tri(t,e,n){this.idx.push(t,e,n)}quad(t,e,n,r,a=0,s=0,i){const u=T0(t,e,r),l=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),h=Math.hypot(r[0]-t[0],r[1]-t[1],r[2]-t[2]),p=this.vertex(t,u,a,s,i),c=this.vertex(e,u,a+l,s,i),d=this.vertex(n,u,a+l,s+h,i),v=this.vertex(r,u,a,s+h,i);this.tri(p,c,d),this.tri(p,d,v)}quadUV(t,e,n,r,a,s,i,u){const l=T0(t,e,r),h=this.vertex(t,l,a[0],a[1]),p=this.vertex(e,l,s[0],s[1]),c=this.vertex(n,l,i[0],i[1]),d=this.vertex(r,l,u[0],u[1]);this.tri(h,p,c),this.tri(h,c,d)}box(t,e,n,r,a,s){this.quad([t,e,s],[r,e,s],[r,a,s],[t,a,s],t,e),this.quad([r,e,n],[t,e,n],[t,a,n],[r,a,n],-r,e),this.quad([r,e,s],[r,e,n],[r,a,n],[r,a,s],s,e),this.quad([t,e,n],[t,e,s],[t,a,s],[t,a,n],-n,e),this.quad([t,a,s],[r,a,s],[r,a,n],[t,a,n],t,-s),this.quad([t,e,n],[r,e,n],[r,e,s],[t,e,s],t,n)}obox(t,e,n,r,a,s,i,u){const l=-r,h=n,p=a/2,c=s/2,d=(V,ee)=>[t+n*V+l*ee,e+r*V+h*ee],v=d(-p,-c),F=d(p,-c),R=d(p,c),y=d(-p,c),M=(V,ee)=>this.quad([V[0],i,V[1]],[ee[0],i,ee[1]],[ee[0],u,ee[1]],[V[0],u,V[1]],0,i);M(F,v),M(R,F),M(y,R),M(v,y),this.quad([v[0],u,v[1]],[y[0],u,y[1]],[R[0],u,R[1]],[F[0],u,F[1]],0,0)}horizontal(t,e,n=!0,r,a=[]){const s=[...t];for(const c of a)s.push(...c);const i=t.map(c=>new Fe(c[0],c[1])),u=a.map(c=>c.map(d=>new Fe(d[0],d[1]))),l=vo.triangulateShape(i,u),h=n?[0,1,0]:[0,-1,0],p=this.vertexCount;for(const c of s){const d=r?r(c[0],c[1]):[c[0],c[1]];this.vertex([c[0],e,c[1]],h,d[0],d[1])}for(const c of l){const d=s[c[0]],v=s[c[1]],F=s[c[2]];(v[0]-d[0])*(F[1]-d[1])-(v[1]-d[1])*(F[0]-d[0])<0===n?this.tri(p+c[0],p+c[1],p+c[2]):this.tri(p+c[0],p+c[2],p+c[1])}}merge(t){const e=this.vertexCount;this.pos.push(...t.pos),this.nor.push(...t.nor),this.uv.push(...t.uv),this.seeds.push(...t.seeds);for(const n of t.idx)this.idx.push(n+e)}build(){const t=new Xe;t.setAttribute("position",new ze(this.pos,3)),t.setAttribute("normal",new ze(this.nor,3)),t.setAttribute("uv",new ze(this.uv,2)),t.setAttribute("aSeed",new ze(this.seeds,1));for(const e of Object.keys(this.extra))t.setAttribute(e,new ze(this.extra[e],this.extraSize[e]));return t.setIndex(this.vertexCount>65535?new V0(this.idx,1):new W0(this.idx,1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}}function T0(o,t,e){const n=t[0]-o[0],r=t[1]-o[1],a=t[2]-o[2],s=e[0]-o[0],i=e[1]-o[1],u=e[2]-o[2];let l=r*u-a*i,h=a*s-n*u,p=n*i-r*s;const c=Math.hypot(l,h,p)||1;return l/=c,h/=c,p/=c,[l,h,p]}function Ue(o){let t=o>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function vt(o){let t=2166136261;for(let e=0;e<o.length;e++)t^=o.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function S(o,t,e){return t+(e-t)*o()}class Ne{constructor(t,e,n=!0){E(this,"mats",[]);E(this,"cols",[]);this.geo=t,this.mat=e,this.cast=n}add(t,e){this.mats.push(t.clone()),this.cols.push(e.clone())}build(t){if(!this.mats.length)return null;const e=new mo(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)e.setMatrixAt(n,this.mats[n]),e.setColorAt(n,this.cols[n]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=t,e.computeBoundingSphere(),e}}function Et(o=.42){const t=[[0,0],[o*.45,.25],[o*.5,.5],[o*.32,.78],[0,1],[-o*.32,.78],[-o*.5,.5],[-o*.45,.25]],e=[],n=[],r=[];for(const[i,u]of t)e.push(i,u,-Math.abs(i)*.35),n.push(i/o+.5,u),r.push(0,0,1);const a=[];for(let i=1;i<t.length-1;i++)a.push(0,i,i+1);const s=new Xe;return s.setAttribute("position",new ze(e,3)),s.setAttribute("normal",new ze(r,3)),s.setAttribute("uv",new ze(n,2)),s.setIndex(a),s.computeVertexNormals(),s}function Wt(o=.16,t=.5){const e=[[0,0],[o*.5,.12],[o*.48,.45],[o*.28,.78],[0,1],[-o*.28,.78],[-o*.48,.45],[-o*.5,.12]],n=[],r=[];for(const[i,u]of e)n.push(i,u,-Math.abs(i)*t-u*u*.12),r.push(i/o+.5,u);const a=[];for(let i=1;i<e.length-1;i++)a.push(0,i,i+1);const s=new Xe;return s.setAttribute("position",new ze(n,3)),s.setAttribute("uv",new ze(r,2)),s.setIndex(a),s.computeVertexNormals(),s}function Ot(o=3){const t=[],e=[],n=[];for(let a=0;a<o;a++){const s=a/o*Math.PI*2,i=t.length/3,u=[[0,0,0]];for(let l=0;l<=6;l++){const h=(l/6-.5)*1.6,p=1-Math.abs(h)*.3,c=s+h*.55;u.push([Math.cos(c)*p,Math.sin(c)*p,.25+Math.abs(h)*.1])}for(const l of u)t.push(l[0],l[2],l[1]),e.push(.5+l[0]*.5,.5+l[1]*.5);for(let l=1;l<u.length-1;l++)n.push(i,i+l,i+l+1)}const r=new Xe;return r.setAttribute("position",new ze(t,3)),r.setAttribute("uv",new ze(e,2)),r.setIndex(n),r.computeVertexNormals(),r}function Ls(o=22,t=.75){const e=[],n=[],r=[],s=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),r.push(s,s+1,s+2,s,s+2,s+3);for(let u=0;u<o;u++){const l=(u/(o-1)-.5)*Math.PI*1.25,h=Math.sin(l),p=Math.cos(l),c=.028,d=e.length/3,v=R=>-R*R*.18*(.6+Math.abs(l)),F=4;for(let R=0;R<=F;R++){const y=R/F,M=y*t,V=c*(1-y*.6),ee=h*M,T=.55+p*M,Y=v(y)+Math.abs(h)*.05*y;e.push(ee-p*V,T+h*V,Y,ee+p*V,T-h*V,Y-.01),n.push(0,y,1,y)}for(let R=0;R<F;R++){const y=d+R*2;r.push(y,y+1,y+3,y,y+3,y+2)}}const i=new Xe;return i.setAttribute("position",new ze(e,3)),i.setAttribute("uv",new ze(n,2)),i.setIndex(r),i.computeVertexNormals(),i}function _s(o=2.6,t=34){const e=[],n=[],r=[],a=l=>new de(0,o*(.42*Math.sin(l*Math.PI*.62)-.3*l*l),-l*o),s=l=>a(Math.min(1,l+.01)).sub(a(Math.max(0,l-.01))).normalize();{const h=e.length/3;for(let p=0;p<=14;p++){const c=p/14,d=a(c),v=.035*(1-c*.8);e.push(d.x-v,d.y+.01,d.z,d.x+v,d.y+.01,d.z),n.push(.45,c,.55,c)}for(let p=0;p<14;p++){const c=h+p*2;r.push(c,c+1,c+3,c,c+3,c+2)}}const i=new de(0,1,0);for(let l=0;l<t;l++){const h=.1+l/t*.88,p=a(h),c=s(h);for(const d of[-1,1]){const v=(.7*Math.sin(Math.min(1,h*1.05+.08)*Math.PI)+.14)*(.9+.2*((l*7+(d>0?3:0))%5)/5),F=new de(d*.78,.3-h*.35,0).addScaledVector(c,.5).normalize(),R=e.length/3,y=3;for(let M=0;M<=y;M++){const V=M/y,ee=p.clone().addScaledVector(F,v*V).addScaledVector(i,-.22*v*V*V),T=.042*(1-V*.75);e.push(ee.x-c.x*T,ee.y-c.y*T,ee.z-c.z*T,ee.x+c.x*T,ee.y+c.y*T+.004,ee.z+c.z*T),n.push(0,V,1,V)}for(let M=0;M<y;M++){const V=R+M*2;r.push(V,V+1,V+3,V,V+3,V+2)}}}const u=new Xe;return u.setAttribute("position",new ze(e,3)),u.setAttribute("uv",new ze(n,2)),u.setIndex(r),u.computeVertexNormals(),u}const A0=new Je,D0=new O0,C0=new wo,R0=new de,q0=new de;function Te(o,t,e,n,r,a,s,i,u){C0.set(r,a,s,"YXZ"),D0.setFromEuler(C0),R0.set(t,e,n),q0.set(i,i,i),A0.compose(R0,D0,q0),o.add(A0,u)}function at(o,t=0){return t===1?new te(S(o,.04,.075),S(o,.12,.2),S(o,.03,.055)):t===2?new te(S(o,.09,.15),S(o,.18,.27),S(o,.045,.08)):new te(S(o,.05,.11),S(o,.15,.27),S(o,.03,.065))}function Bt(o){return new te(S(o,.55,.78),S(o,.015,.05),S(o,.2,.36))}function Ns(o,t,e,n,r=[]){const a=new ft;a.name="foliage";const s=Ue(20261212),i=new Ne(Et(),o.leaves),u=new Ne(Et(.55),o.leaves),l=new Ne(Et(.7),o.leaves),h=new Ne(Ot(3),o.bracts),p=new Ne(Ot(5),o.bracts,!1),c=new Ne(Ls(),o.fronds),d=new Ne(_s(),o.fronds),v=new Ne(Wt(.16),o.fronds),F=new Ne(Wt(.05,.2),o.leaves,!1),R=[],y=[],M=new Ne(Ot(3),o.bracts,!1),V=new Ne(Et(.5),o.bark,!1),ee=new Ne(Wt(.035,.15),o.leaves,!0),T=Ue(4242),Y=new me,ve=[],A=[],W=[],z=[],f=[],m=Math.max(.3,e),b=(w,x,k,C,G,N,_,I,J=ve)=>{const B=Math.hypot(C-w,G-x,N-k),K=new We(I,_,B,7,1,!0);K.translate(0,B/2,0);const re=new de(C-w,G-x,N-k).normalize();K.applyQuaternion(new O0().setFromUnitVectors(new de(0,1,0),re)),K.translate(w,x,k),J.push(K)},g=(w,x,k,C,G,N,_=i,I=.09,J,B=s)=>{const K=Math.round(G*m);for(let re=0;re<K;re++){const ce=B()*2-1,we=B()*Math.PI*2,fe=C*(.75+.25*Math.cbrt(B())),xe=Math.sqrt(1-ce*ce)*Math.cos(we),Pe=Math.sqrt(1-ce*ce)*Math.sin(we),Re=w+xe*fe,Ge=x+ce*fe*.85,_e=k+Pe*fe;if(!(Ge<.02))if(J&&B()<J.frac)Te(J.sc,Re,Ge,_e,B()*6,B()*6,B()*6,J.size*S(B,.7,1.3),J.col());else{const st=Math.atan2(xe,Pe);Te(_,Re,Ge,_e,-Math.acos(Math.max(-1,Math.min(1,ce)))+S(B,-.5,.5),st+S(B,-.6,.6),S(B,-.6,.6),I*S(B,.75,1.25),at(B,N))}}};for(const w of r){const x=new Yt(w.r*.8,2),k=x.attributes.position;for(let C=0;C<k.count;C++){const G=.88+.22*T();k.setXYZ(C,k.getX(C)*G,k.getY(C)*G*.92,k.getZ(C)*G)}x.computeVertexNormals(),x.translate(w.x,w.y,w.z),R.push(x),g(w.x,w.y,w.z,w.r*.86,Math.round(w.n*.8),1,i,.08,void 0,T),g(w.x,w.y,w.z,w.r,Math.round(w.n*1.6),1,i,.092,w.flower==="red"?{col:()=>new te(.72,S(s,.01,.05),.03),frac:.14,sc:p,size:.032}:void 0)}const D=t.beds;for(let w=0;w<D.length;w++){const x=D[w];if(x.width<.3)continue;const k=D[w-1];k&&k.lane===x.lane&&Math.hypot(k.x-x.x,k.z-x.z)<.9;const C=Math.floor(x.s/6.5)+(x.nx>0?100:0),G=Ue(C*7919+x.lane.length*31)(),N=x.width;{const _=Math.min(.42,N*.55),I=[new te(.85,.8,.72),new te(.75,.22,.42),new te(.45,.3,.75),new te(.9,.55,.08)][Math.floor(Ue(C*31+7)()*4)];N>.8&&w%3===1&&g(x.x,.45,x.z,Math.min(.5,N*.4),180,0,i,.08),g(x.x,.18,x.z,_,150,0,i,.07,{col:()=>I.clone().multiplyScalar(S(s,.8,1.1)),frac:.16,sc:p,size:.026})}{const _=x.lane==="garden"?Z:0,I=-x.nz,J=x.nx;if(w%2===0&&N>.35){const K=new n0(1,12,6,0,Math.PI*2,0,Math.PI/2);K.scale(Math.min(.6,N*.6),.2+.06*T(),.45),K.rotateY(Math.atan2(x.nx,x.nz)),K.translate(x.x,_+.08,x.z),y.push(K);const re=Ue(w*977+C)();if(re<.5){const ce=Math.min(.62,N*.5)*S(T,.85,1.15),we=new Yt(ce*.78,1),fe=we.attributes.position;for(let xe=0;xe<fe.count;xe++){const Pe=.85+.3*T();fe.setXYZ(xe,fe.getX(xe)*Pe,fe.getY(xe)*Pe*.85,fe.getZ(xe)*Pe)}we.computeVertexNormals(),we.translate(x.x,_+.12+ce*.7,x.z),R.push(we),g(x.x,_+.14+ce*.75,x.z,ce,560,0,i,.095,T()<.35?{col:()=>new te(.9,.86,.8),frac:.06,sc:p,size:.02}:void 0,T)}else if(re<.72){const ce=re>.56,we=Math.round(120*m);for(let fe=0;fe<we;fe++){const xe=T()*Math.PI*2,Pe=Math.sqrt(T())*Math.min(.32,N*.4),Re=x.x+Math.cos(xe)*Pe,Ge=x.z+Math.sin(xe)*Pe,_e=S(T,.5,.9)*(1-Pe*.8),st=new te(S(T,.12,.2),S(T,.2,.28),S(T,.12,.18));Te(ee,Re,_+.1,Ge,S(T,-.35,.35)+(Pe>.2?.2:0),T()*6.3,S(T,-.3,.3),_e,st),ce&&T()<.45&&Te(p,Re+S(T,-.03,.03),_+.1+_e*.95,Ge+S(T,-.03,.03),T()*6,T()*6,T()*6,.022,new te(S(T,.32,.42),S(T,.2,.26),S(T,.62,.78)))}}else{for(let we=0;we<16;we++){const fe=we/16*Math.PI*2+T()*.3,xe=we<5?S(T,.15,.4):S(T,.6,1.15),Pe=new te(S(T,.17,.22),S(T,.26,.32),S(T,.22,.27));Te(v,x.x,_+.16,x.z,-xe,fe,0,S(T,.75,1),Pe)}z.push({x:x.x,z:x.z,r:.3})}}const B=Math.round(S(T,2,6)*m);for(let K=0;K<B;K++){const re=N/2+.16+Math.pow(T(),2)*.4,ce=S(T,-.35,.35),we=x.x-x.nx*re+I*ce,fe=x.z-x.nz*re+J*ce;T()<.7?Te(M,we,_+.004,fe,-Math.PI/2+S(T,-.2,.2),T()*6.3,0,S(T,.025,.04),Bt(T)):Te(V,we,_+.006,fe,-Math.PI/2+S(T,-.25,.25),T()*6.3,0,S(T,.05,.08),new te(S(T,.45,.6),S(T,.3,.4),S(T,.12,.18)))}}if(G<.2){const _=.75+.35*Ue(C*13)(),I=new xt(.62,_,Math.min(N,.95)*.9);I.lookAt(new de(x.nx,0,x.nz)),I.translate(x.x,_/2,x.z),R.push(I);const J=340;for(let B=0;B<J*m;B++){const K=s();let re=x.x+S(s,-.33,.33)*-x.nz+S(s,-.45,.45)*Math.min(N,.95)*x.nx,ce=x.z+S(s,-.33,.33)*x.nx+S(s,-.45,.45)*Math.min(N,.95)*x.nz,we=S(s,.05,_);K<.35?we=_+S(s,-.02,.04):(re-=x.nx*Math.min(N,.95)*.45*(K<.7?1:0),ce-=x.nz*Math.min(N,.95)*.45*(K<.7?1:0)),Te(u,re,we,ce,S(s,-1.5,1.5),s()*6.3,S(s,-1,1),.065*S(s,.8,1.2),at(s,1))}}else if(G<.62){if(w%2===0){const _=Math.min(.55,N*.55),I=G<.52;g(x.x,_*.95,x.z,_,160,0,i,.07,I?{col:()=>new te(S(s,.3,.4),S(s,.45,.55),S(s,.75,.9)),frac:.22,sc:p,size:.018}:{col:()=>new te(.75,S(s,.02,.06),.04),frac:.08,sc:p,size:.025})}}else if(G<.8){if(w%2===0){const _=Math.round(16*m);for(let I=0;I<_;I++){const J=s()*Math.PI*2,B=S(s,.3,1.1);Te(l,x.x+S(s,-.2,.2),S(s,.05,.3),x.z+S(s,-.2,.2),-B,J,0,S(s,.22,.38),at(s,0))}}}else if(G<.88&&w%6===0&&N>.6){for(let _=0;_<3;_++){const I=_/3*Math.PI*2+s(),J=S(s,.38,.5);g(x.x+Math.cos(I)*.22,J*.95+S(s,0,.25),x.z+Math.sin(I)*.22,J,200,0,i,.075,{col:()=>new te(.9,.86,.78),frac:.05,sc:p,size:.02})}z.push({x:x.x,z:x.z,r:.35})}else g(x.x,.18,x.z,.3,90,0,i,.07)}{const w=(x,k,C,G,N)=>{for(let _=0;_<N*m;_++){const I=T()*k,B=(T()<.5?-1:1)*(C-.03-Math.pow(T(),3)*.4),K=x.ox+x.ax*I+x.cx*B,re=x.oz+x.az*I+x.cz*B;T()<.62?Te(M,K,G+.006,re,-Math.PI/2+S(T,-.45,.45),T()*6.3,S(T,-.3,.3),S(T,.04,.065),Bt(T).multiplyScalar(S(T,.85,1.25))):Te(V,K,G+.012,re,-Math.PI/2+S(T,-.6,.6),T()*6.3,S(T,-.6,.6),S(T,.07,.11),new te(S(T,.42,.58),S(T,.28,.38),S(T,.1,.16)))}};w(ne,je,se,Z,320),w(Me,qe,ge,0,220)}for(const w of t.climbers){const x=w.q[0]-w.p[0],k=w.q[1]-w.p[1],C=Math.hypot(x,k);if(C<1)continue;const G=x/C,N=k/C,_=Math.max(1,Math.floor(C/3.2));for(let I=0;I<_;I++){if(s()>.8)continue;const J=(I+.5)*(C/_)+S(s,-.6,.6),B=S(s,1.4,2.6),K=w.p[0]+G*J+w.n[0]*.12,re=w.p[1]+N*J+w.n[1]*.12;if(n(K,re,.05))continue;const ce=Math.max(0,w.top-2.6);b(K-w.n[0]*.06,ce,re-w.n[1]*.06,K-w.n[0]*.04,w.top*.7,re-w.n[1]*.04,.045,.028);for(let fe=0;fe<2;fe++){const xe=S(s,-.5,.5);s(),b(K-w.n[0]*.04,w.top*.45,re-w.n[1]*.04,K+G*xe-w.n[0]*.03,w.top-S(s,.3,.6),re+N*xe-w.n[1]*.03,.018,.01)}const we=Math.round(B*62*m);for(let fe=0;fe<we;fe++){const xe=S(s,-.5,.5)*B,Pe=Math.pow(s(),.7),Re=w.top+.2-Pe*Math.min(2.4,w.top*.85)*(.55+.45*Math.cos(xe*1.4));if(Re<.25)continue;const Ge=.08+S(s,0,.3)*(1-Pe*.6)+(Re>w.top-.25?S(s,-.35,.05):0),_e=S(s,.14,.26),st=s(),pt=Math.round(S(s,14,26)),yt=Bt(s);st<.25&&yt.setRGB(S(s,.42,.55),S(s,.01,.03),S(s,.08,.14));for(let P=0;P<pt+14;P++){const U=S(s,-1,1)*_e,ie=S(s,-1,.6)*_e,be=S(s,-.4,1)*_e,ye=w.p[0]+G*(J+xe+U)+w.n[0]*(Ge+be),Le=Re+ie,St=w.p[1]+N*(J+xe+U)+w.n[1]*(Ge+be);if(!(Le<.15)&&!(n(ye,St,-.05)&&Le<2))if(P<pt){const It=yt.clone().multiplyScalar(S(s,.8,1.15));Te(h,ye,Le,St,s()*6,s()*6,s()*6,S(s,.045,.07),It)}else Te(i,ye,Le,St,s()*6,s()*6,s()*6,S(s,.08,.12),at(s,1))}}for(const fe of[1.2,2,2.8]){if(fe>w.top-.15||fe<ce+.3)continue;const xe=w.p[0]+G*J+w.n[0]*.035,Pe=w.p[1]+N*J+w.n[1]*.035;Y.obox(xe,Pe,G,N,B+.4,.008,fe-.004,fe+.004)}f.push({x:K,z:re,kind:"cicada"})}}const q=(w,x,k,C,G)=>{if(n(w,x,.3))return;b(w,0,x,w+S(s,-.2,.2),k*.55,x+S(s,-.2,.2),.16,.1);const N=G?5:4;for(let _=0;_<N;_++){const I=_/N*Math.PI*2+s(),J=C*.5,B=w+Math.cos(I)*J,K=x+Math.sin(I)*J,re=k*.72+S(s,-.3,.4);b(w,k*.5,x,B,re,K,.08,.04),g(B,re+.2,K,C*.45,260,0,i,.11)}g(w,k*.85,x,C*.5,240,0,i,.11),z.push({x:w,z:x,r:.3}),f.push({x:w,z:x,kind:"cicada"})},L=(w,x,k)=>{const C=w+S(s,-.4,.4),G=x+S(s,-.4,.4);b(w,0,x,C,k,G,.26,.2,A),b(C,k-.6,G,C,k+.15,G,.3,.34,A);const N=26;for(let _=0;_<N;_++){const I=_%3===0,J=I?S(s,.35,.75):S(s,-.45,.1),B=_*2.399+s()*.25;Te(d,C,k+(I?.12:0),G,J,B,S(s,-.15,.15),(I?.75:1)*S(s,.9,1.15),at(s,2))}z.push({x:w,z:x,r:.35})},j=(w,x,k)=>{b(w,0,x,w,k*.3,x,.12,.1);const C=new We(.06,.5,k-.7,10,6),G=C.getAttribute("position");for(let _=0;_<G.count;_++){const I=G.getY(_)/(k-.7)+.5,J=Math.sin(Math.min(1,(1-I)*1.25)*Math.PI*.5)*.5+.04,B=Math.atan2(G.getZ(_),G.getX(_)),K=J*(.9+.15*Math.sin(B*5+I*9));G.setXYZ(_,Math.cos(B)*K,G.getY(_),Math.sin(B)*K)}C.computeVertexNormals(),C.translate(w,.7+(k-.7)/2,x),R.push(C);const N=Math.round(1700*m);for(let _=0;_<N;_++){const I=s(),J=.6+I*(k-.6),B=.55*Math.sin(Math.min(1,(1-I)*1.25)*Math.PI*.5)*(.85+.25*s())+.05,K=s()*Math.PI*2;Te(u,w+Math.cos(K)*B,J,x+Math.sin(K)*B,S(s,-1.2,0),K+Math.PI/2,S(s,-.5,.5),S(s,.13,.18),at(s,1))}};q(-149.3,37,4.6,2.6,!0),q(-147.2,42.8,4.2,2.4,!0),q(-168.46,11.2,6,3.4,!1),q(-163,15.9,5.2,3,!1),q(-175.35,7,4.4,3,!0),q(-157.2,61.8,4,2.2,!0),q(-139,47,5,3,!1),q(-166.5,79.7,4.2,2.4,!0);for(const[w,x,k]of[[-188.4,75.6,9],[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])L(w,x,k);for(const[w,x,k]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])j(w,x,k);const O=(w,x,k)=>{for(let G=0;G<34;G++){const N=G/34,_=.15+N*1.15,I=new te(S(s,.1,.14),S(s,.2,.25),S(s,.15,.19));Te(v,w,.04,x,-_,G*2.399+s()*.2,0,k*(1.05-N*.45)*S(s,.9,1.1),I)}z.push({x:w,z:x,r:.35*k+.2})},X=(w,x)=>{for(let k=0;k<12;k++){const C=s()*6.3,G=S(s,.1,.6);b(w,0,x,w+Math.sin(C)*Math.sin(G)*.5,Math.cos(G)*.5,x+Math.cos(C)*Math.sin(G)*.5,.012,.01),Te(v,w+Math.sin(C)*Math.sin(G)*.5,Math.cos(G)*.5,x+Math.cos(C)*Math.sin(G)*.5,-G-.2,C,S(s,-.3,.3),S(s,.5,.75),at(s,0))}for(let k=0;k<4;k++)Te(p,w+S(s,-.25,.25),S(s,.85,1.1),x+S(s,-.25,.25),0,s()*6,1.4,.06,new te(.8,.28,.03));z.push({x:w,z:x,r:.4})};L(-169.9,11.6,5.4),L(-169.7,28.4,4.3),X(-178.87,27.6),X(-172.2,28.4),O(-178,28.1,.75),O(-183.1,12.5,.9),O(-169.4,12.2,.7);const H=(w,x,k,C,G,N)=>{const _=Math.hypot(k-w,C-x),I=(k-w)/_,J=(C-x)/_,B=new xt(_,G-.08,N-.1);B.rotateY(-Math.atan2(J,I)),B.translate((w+k)/2,(G-.08)/2,(x+C)/2),R.push(B);const K=Math.round(_*N*260*m);for(let re=0;re<K;re++){const ce=S(s,0,_),we=s();let fe=S(s,-.5,.5)*N,xe=S(s,.05,G);we<.4?xe=G+S(s,-.04,.02):fe=(we<.7?-.5:.5)*N+S(s,-.03,.03),Te(u,w+I*ce-J*fe,xe,x+J*ce+I*fe,S(s,-1.5,1.5),s()*6.3,S(s,-1,1),.07*S(s,.8,1.2),at(s,1))}for(let re=.3;re<_;re+=.6)z.push({x:w+I*re,z:x+J*re,r:N*.5+.05})};H($.x0+.6,$.z1-.55,$.x1-2.2,$.z1-.55,.85,.7),H($.x0+.5,$.z0+.8,$.x0+.5,$.z1-2.6,.95,.7),H($.x0+1.2,$.z0+.5,$.x1-3,$.z0+.5,.8,.6);{const w=Math.round(9e3*m);for(let x=0;x<w;x++){const k=S(s,$.x0+.9,$.x1-.3),C=S(s,$.z0+.9,$.z1-1);if(k>ot.x0-.9&&k<ot.x1+.9&&C>ot.z0-.9&&C<ot.z1+.9)continue;const G=new te(S(s,.05,.1),S(s,.12,.2),S(s,.025,.045));Te(F,k,0,C,S(s,-.35,.35),s()*6.3,S(s,-.3,.3),S(s,.06,.11),G)}}const ae=[i.build("leaves"),u.build("hedge-leaves"),l.build("big-leaves"),h.build("bougainvillea"),p.build("flowers"),c.build("fan-palms"),d.build("feather-palms"),v.build("blades"),F.build("lawn-tufts"),M.build("fallen-petals"),V.build("dry-leaves"),ee.build("herbs")];if(Y.vertexCount){const w=new he(Y.build(),o.ironBlack);w.castShadow=!0,w.receiveShadow=!0,a.add(w)}for(const w of ae)w&&a.add(w);const le=(w,x,k)=>{if(!w.length)return;const C=gt(w),G=new he(C,x);G.castShadow=!0,G.receiveShadow=!0,G.name=k,a.add(G)};return le(ve,o.bark,"trunks"),le(A,o.palmBark,"palm-trunks"),le(W,o.foliageCore,"hedge-cores"),le(R,o.foliageCore,"foliage-cores"),le(y,o.soilMound,"soil-mounds"),{group:a,obstacles:z,emitters:f}}function gt(o){const t=[],e=[],n=[],r=[];for(const s of o){const i=(s.index,s),u=t.length/3,l=i.getAttribute("position"),h=i.getAttribute("normal"),p=i.getAttribute("uv");for(let c=0;c<l.count;c++)t.push(l.getX(c),l.getY(c),l.getZ(c)),h?e.push(h.getX(c),h.getY(c),h.getZ(c)):e.push(0,1,0),p?n.push(p.getX(c),p.getY(c)):n.push(0,0);if(i.index)for(let c=0;c<i.index.count;c++)r.push(i.index.getX(c)+u);else for(let c=0;c<l.count;c++)r.push(u+c);s.dispose()}const a=new Xe;return a.setAttribute("position",new ze(t,3)),a.setAttribute("normal",new ze(e,3)),a.setAttribute("uv",new ze(n,2)),a.setIndex(t.length/3>65535?new V0(r,1):new W0(r,1)),a.computeBoundingSphere(),a}let tt=[],Gt=[];function jt(o,t,e,n,r=28){const a=new B0(o.map(([s,i])=>new Fe(s,i)),r);return a.translate(t,e,n),a}function Zt(o,t,e=0){for(const n of Oe)if(ht(n,o,t).d<=n.hw+e)return!0;for(const n of De)if(Ce(n,o,t,e))return!0;return o>$.x0-e&&o<$.x1+e&&t>$.z0-e&&t<$.z1+e}function Is(){const o=[];for(const e of Oe)for(const n of gs(e,e.front))o.push([Ze(n)]);o.push([Ze(Mt(ne,-2.6,je+.01,-se-.3,se+.3))]),o.push([Ze(Mt(ne,Se.a0,Se.a1,-2.3,Se.hw))]),o.push([Ze(Mt(ne,Ae.a0-.01,Ae.a1+.3,-1.7-.32,Ae.hw+.32))]),o.push([Ze(Mt(ne,Ae.a1+.3,Ae.a1+16,-3.2,3.2))]),o.push([Ze(Mt(Me,-1,qe+.01,-ge-.3,ge+.3))]),o.push([Ze([[$.x0,$.z0],[$.x1,$.z0],[$.x1,$.z1],[$.x0,$.z1]])]);const t=[];for(let e=0;e<20;e++)t.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return o.push([Ze(t)]),o}function Ze(o){const t=o.map(r=>[r[0],r[1]]),e=t[0],n=t[t.length-1];return(e[0]!==n[0]||e[1]!==n[1])&&t.push([e[0],e[1]]),t}function E0(o,t,e){for(const n of o){if(!lt(t,e,n[0]))continue;let r=!1;for(let a=1;a<n.length;a++)lt(t,e,n[a])&&(r=!0);if(!r)return!0}return!1}function ct(o){return(t,e,n,r,a,s,i)=>{const u=(e+n)/2,l=(r+a)/2,h=o.p[0]+o.d[0]*u+o.n[0]*l,p=o.p[1]+o.d[1]*u+o.n[1]*l;t.obox(h,p,o.d[0],o.d[1],Math.abs(n-e),Math.abs(a-r),s,i)}}function Us(o,t,e,n,r,a){const s=(d,v)=>[t.p[0]+t.d[0]*d+t.n[0]*v,t.p[1]+t.d[1]*d+t.n[1]*v],i=s(e,.02),u=s(n,.02),l=s(n,a),h=s(e,a),p=r-a*.38;o.awning.quad([i[0],r,i[1]],[h[0],p,h[1]],[l[0],p,l[1]],[u[0],r,u[1]]),o.awning.quad([h[0],p,h[1]],[h[0],p-.2,h[1]],[l[0],p-.2,l[1]],[l[0],p,l[1]]);const c=ct(t);for(const d of[e+.05,n-.05])c(o.ironB,d-.01,d+.01,0,a,p-.02,p)}function Vs(o,t,e,n,r){const a=ct(t),s=r/2;$e(o,a,e,.85,n+.1,n+2.15),a(o.timberDark,e-s,e+s,0,.95,n-.12,n);for(const v of[e-s+.1,e,e+s-.1])a(o.timberDark,v-.05,v+.05,0,.85,n-.3,n-.12);a(o.timber,e-s,e+s,.88,.95,n+.95,n+1);for(let v=e-s+.04;v<=e+s-.03;v+=.12)a(o.ironB,v-.009,v+.009,.9,.92,n,n+.95);for(const v of[-1,1]){a(o.timber,e+v*s-.035,e+v*s+.035,0,.95,n+.95,n+1);for(let F=.08;F<.9;F+=.12)a(o.ironB,e+v*s-.009,e+v*s+.009,F-.009,F+.009,n,n+.95)}const i=(v,F)=>[t.p[0]+t.d[0]*v+t.n[0]*F,t.p[1]+t.d[1]*v+t.n[1]*F],u=n+2.55,l=i(e-s-.15,0),h=i(e+s+.15,0),p=i(e+s+.15,1.15),c=i(e-s-.15,1.15),d=Math.hypot(1.15,.42);o.roof.quadUV([c[0],u-.42,c[1]],[p[0],u-.42,p[1]],[h[0],u,h[1]],[l[0],u,l[1]],[0,0],[r+.3,0],[r+.3,d],[0,d]),o.soffit.quad([l[0],u-.05,l[1]],[h[0],u-.05,h[1]],[p[0],u-.46,p[1]],[c[0],u-.46,c[1]]),a(o.terra,e-s-.15,e+s+.15,1.08,1.15,u-.5,u-.42);for(const v of[-1,1])a(o.timberDark,e+v*(s+.05)-.05,e+v*(s+.05)+.05,0,1.05,u-.5,u-.42),a(o.timberDark,e+v*(s+.05)-.04,e+v*(s+.05)+.04,0,.08,u-1.1,u-.42)}function F0(o,t,e,n,r,a,s,i){const u=-r,l=n,h=(y,M)=>[t+n*y+u*M,e+r*y+l*M],p=.5,c=.13;for(const[y,M]of[[-c,-c],[c,-c],[c,c],[-c,c]]){const[V,ee]=h(y,M);o.ironB.obox(V,ee,n,r,.022,.022,a,a+p)}o.ironB.obox(t,e,n,r,.29,.29,a-.012,a+.012),o.ironB.obox(t,e,n,r,.29,.29,a+p-.012,a+p+.012);const d=a+p+.012;tt.push(jt([[0,0],[.205,0],[.212,.012],[.2,.026],[.165,.05],[.12,.085],[.082,.122],[.055,.155],[.04,.18],[.034,.2],[.042,.215],[.046,.23],[.036,.245],[0,.25]],t,d,e));const v=new n0(.03,16,12);v.translate(t,d+.275,e),tt.push(v);const F=new _t(.028,.006,8,20);F.rotateY(Math.atan2(r,n)),F.translate(t,d+.33,e),tt.push(F);let R=0;for(let y=d+.37;y<s-.07;y+=.042){const M=new _t(.019,.0045,6,14);M.scale(.7,1.25,1),M.rotateY(R++%2?Math.atan2(r,n):Math.atan2(r,n)+Math.PI/2),M.translate(t,y,e),tt.push(M)}tt.push(jt([[0,-.06],[.03,-.058],[.055,-.045],[.075,-.02],[.085,0],[0,0]],t,s,e)),tt.push(jt([[0,-.11],[.012,-.1],[.022,-.075],[.06,-.045],[.15,-.015],[.19,-.005],[.19,0],[0,0]],t,a-.012,e));for(const y of[a+p*.5])for(const M of[-1,1]){const[V,ee]=h(M*c,0);o.ironB.obox(V,ee,n,r,.012,c*2,y-.006,y+.006);const[T,Y]=h(0,M*c);o.ironB.obox(T,Y,n,r,c*2,.012,y-.006,y+.006)}o.pane.obox(t,e,n,r,c*2-.01,c*2-.01,a+.005,a+p-.005),o.ironB.obox(t,e,n,r,.035,.035,a+p*.62,a+p-.01),i.push({x:t,y:a+p*.52,z:e})}function G0(o,t,e,n,r,a,s,i){const u=[t.d[0]*Math.cos(s)*i+t.n[0]*Math.sin(s),t.d[1]*Math.cos(s)*i+t.n[1]*Math.sin(s)],l=t.p[0]+t.d[0]*e+t.n[0]*.03,h=t.p[1]+t.d[1]*e+t.n[1]*.03,p=l+u[0]*(n/2),c=h+u[1]*(n/2),d=[u[0]*i,u[1]*i];o.timber.obox(p,c,d[0],d[1],n,.035,r,r+.06),o.timber.obox(p,c,d[0],d[1],n,.035,a-.06,a);for(const v of[-1,1])o.timber.obox(p+u[0]*v*(n/2-.025),c+u[1]*v*(n/2-.025),d[0],d[1],.05,.035,r,a);for(let v=r+.08;v<a-.08;v+=.055)o.timber.obox(p,c,d[0],d[1],n-.08,.026,v,v+.035)}function Ee(o,t,e,n,r,a,s,i=o.timber){t(i,e,e+.05,s,s+.035,r,a),t(i,n-.05,n,s,s+.035,r,a),t(i,e,n,s,s+.035,r,r+.06),t(i,e,n,s,s+.035,a-.06,a);for(let l=r+.08;l<a-.08;l+=.055)t(i,e+.04,n-.04,s+.005,s+.035-.004,l,l+.035)}function Kt(o,t,e,n,r,a,s){const i=n/2+.06,u=.016;for(let l=e-i+.05;l<=e+i-.04;l+=.105)t(o.ironG,l-u/2,l+u/2,s-u,s,r-.02,a+.02);for(const l of[r+.05,(r+a)/2,a-.05])t(o.ironG,e-i,e+i,s-u*1.4,s+.004,l-.012,l+.012),t(o.ironG,e-i-.01,e-i+.01,.01,s,l-.01,l+.01),t(o.ironG,e+i-.01,e+i+.01,.01,s,l-.01,l+.01);for(let l=r+.2;l<a-.1;l+=.3)t(o.ironG,e-i-.008,e-i+.008,.02,s,l-.008,l+.008),t(o.ironG,e+i-.008,e+i+.008,.02,s,l-.008,l+.008);t(o.painted,e-i-.08,e+i+.08,0,s+.07,a+.03,a+.1),t(o.painted,e-i-.04,e+i+.04,0,s+.04,a+.1,a+.15),t(o.terra,e-i-.05,e+i+.05,0,s+.05,r-.1,r-.03)}let Qt=[];function Z0(o,t,e,n){o({obox:(a,s,i,u,l,h,p)=>Qt.push([a,s,p,n])},t-.01,t+.01,0,.002,e,e+.01)}function $e(o,t,e,n,r,a){const s=n/2;Z0(t,e,r-.11,s+.08);const i=.17;t(o.glass,e-s,e+s,-.02,.006,r,a),t(o.painted,e-s-.12,e-s,0,i,r-.02,a+.12),t(o.painted,e+s,e+s+.12,0,i,r-.02,a+.12),t(o.painted,e-s-.12,e+s+.12,0,i,a,a+.12),t(o.painted,e-s-.17,e+s+.17,0,i-.03,a+.12,a+.17),t(o.timberDark,e-.02,e+.02,0,.02,r,a),t(o.timberDark,e-s,e+s,0,.02,r+(a-r)*.62,r+(a-r)*.62+.04),t(o.terra,e-s-.14,e+s+.14,0,i+.07,r-.06,r),t(o.painted,e-s-.1,e+s+.1,0,i-.02,r-.11,r-.06)}function $t(o,t,e,n,r){const a=n/2,s=2.12,i=r()<.7?o.timber:o.timberDark;t(i,e-a,e+a,-.04,0,0,s);const u=n>1.15?2:1,l=n/u;for(let h=0;h<u;h++){const p=e-a+h*l;for(let c=0;c<3;c++){const d=.18+c*.64;t(i,p+.09,p+l-.09,0,.022,d,d+.52)}t(o.ironB,p+l*(h===0?.85:.15)-.015,p+l*(h===0?.85:.15)+.015,0,.06,1,1.06)}t(o.timberDark,e-a-.09,e-a,-.04,.1,0,s+.09),t(o.timberDark,e+a,e+a+.09,-.04,.1,0,s+.09),t(o.timberDark,e-a-.09,e+a+.09,-.04,.1,s,s+.09),t(o.painted,e-a-.24,e-a-.09,0,.2,0,s+.24),t(o.painted,e+a+.09,e+a+.24,0,.2,0,s+.24),t(o.painted,e-a-.24,e+a+.24,0,.2,s+.09,s+.24),t(o.terra,e-a-.05,e+a+.05,0,.34,0,.11),t(o.ceramic,e+a+.32,e+a+.54,0,.015,1.55,1.72),t(o.coir,e-a+.08,e+a-.08,.36,.86,0,.018),t(o.timberDark,e-a+.06,e+a-.06,.34,.36,0,.02),t(o.painted,e-a-.4,e-a-.32,0,.025,1.18,1.28),t(o.painted,e-a-.385,e-a-.335,0,.012,1.28,2.2),r()<.55&&(t(o.ironG,e+a+.3,e+a+.58,0,.1,1,1.32),Z0(t,e+a+.44,1,.13),t(o.ironB,e+a+.34,e+a+.54,.1,.106,1.24,1.26))}function K0(o,t,e,n){t(o.painted,e-.13,e+.13,0,.03,n-.08,n+.08);for(let r=-2;r<=2;r++)t(o.ironB,e-.1,e+.1,0,.035,n+r*.028-.006,n+r*.028+.006)}function Jt(o,t,e,n){t(o.painted,e-.045,e+.045,.04,.13,.12,n-.15);for(let r=.6;r<n-.3;r+=1.2)t(o.ironB,e-.06,e+.06,0,.05,r,r+.03);t(o.painted,e-.05,e+.12,.04,.16,0,.14),t(o.painted,e-.11,e+.11,0,.2,n-.22,n-.12),t(o.painted,e+.16,e+.42,0,.09,.55,.88)}function Ws(o,t,e){const n=ct(t),r=t.len;if(r<2.4)return;const a=Math.max(1,Math.floor((r-.6)/2.7)),s=r/a,i=t.H>4.5;for(let u=0;u<a;u++){const l=s*(u+.5),h=e();h<.62?($e(o,n,l,.8,1,2),e()<.55?(Ee(o,n,l-.41,l-.01,1.01,1.99,.03,o.shutterG),Ee(o,n,l+.01,l+.41,1.01,1.99,.03,o.shutterG)):(Ee(o,n,l-.98,l-.56,1.01,1.99,0,o.shutterG),Ee(o,n,l+.56,l+.98,1.01,1.99,0,o.shutterG))):h<.8&&($e(o,n,l,.5,1.45,1.95),Kt(o,n,l,.5,1.45,1.95,.1)),i&&e()<.85&&($e(o,n,l,.8,3.55,4.75),e()<.5?(Ee(o,n,l-.98,l-.56,3.56,4.74,0,o.shutterG),Ee(o,n,l+.56,l+.98,3.56,4.74,0,o.shutterG)):(Ee(o,n,l-.41,l-.01,3.56,4.74,.03,o.timber),Ee(o,n,l+.01,l+.41,3.56,4.74,.03,o.timber))),e()<.3&&K0(o,n,l+.9,.3)}r>3&&e()<.6&&Jt(o,n,r-.25,t.H)}function Os(o,t,e,n,r){o.stucco.obox(t,e,1,0,.6,.48,n,n+r),o.painted.obox(t,e,1,0,.7,.58,n+r,n+r+.06);for(const a of[-1,1])o.painted.obox(t+a*.24,e,1,0,.1,.4,n+r+.06,n+r+.3);o.terra.obox(t,e,1,0,.8,.66,n+r+.3,n+r+.36),o.roof.obox(t,e,1,0,.74,.6,n+r+.36,n+r+.44)}function Bs(o,t,e,n){$e(o,t,e,.85,n+.1,n+2.15),t(o.painted,e-.85,e+.85,0,.55,n-.1,n),t(o.ironB,e-.85,e+.85,.5,.54,n+.92,n+.96);for(let r=e-.82;r<=e+.83;r+=.11)t(o.ironB,r-.007,r+.007,.515,.53,n,n+.93);t(o.ironB,e-.86,e-.84,0,.54,n+.92,n+.96),t(o.ironB,e+.84,e+.86,0,.54,n+.92,n+.96)}function js(o,t,e,n,r,a){t(o.ironB,e-.015,e+.015,0,.26,n+.33,n+.36),t(o.ironB,e-.04,e+.04,0,.02,n+.2,n+.42),t(o.lantern,e-.07,e+.07,.17,.31,n,n+.28),t(o.ironB,e-.095,e+.095,.145,.335,n+.28,n+.33),t(o.ironB,e-.05,e+.05,.19,.29,n+.33,n+.38),t(o.ironB,e-.08,e+.08,.16,.32,n-.04,n);const s=a.p[0]+a.d[0]*e+a.n[0]*.24,i=a.p[1]+a.d[1]*e+a.n[1]*.24;r.push({x:s,y:n+.14,z:i,hanging:!1})}function Hs(o,t,e,n){const r=ct(t),a=t.len;if(a<1.4)return;const s=Math.max(1,Math.floor((a-.6)/2.5)),i=a/s,u=t.H>4.5;for(let l=0;l<s;l++){const h=i*(l+.5),p=e();if(p<.42?($e(o,r,h,.95,.85,1.95),e()<.6&&(Ee(o,r,h-.46,h-.01,.86,1.94,.008),Ee(o,r,h+.01,h+.46,.86,1.94,.008)),Kt(o,r,h,.95,.85,1.95,.26),e()<.5&&K0(o,r,h+.85,.32)):p<.62?$t(o,r,h,e()<.5?1:1.4,e):p<.78&&($e(o,r,h,.6,1.25,1.85),Kt(o,r,h,.6,1.25,1.85,.12)),t.kind==="pool"&&p<.78&&e()<.6&&Us(o,t,h-Math.min(1,i*.42),h+Math.min(1,i*.42),2.45,1.15),u&&t.kind==="pool"&&e()<.5)Vs(o,t,h,3.3,Math.min(1.9,i*.8));else if(u){const c=e();if(c<.55){$e(o,r,h,.9,3.55,4.85);const d=L0(e)*1.3+.15,v=L0(e)*1.3+.15;G0(o,t,h-.58,.46,3.55,4.85,Math.PI-d,1),G0(o,t,h+.58,.46,3.55,4.85,v,1)}else c<.75?Bs(o,r,h,3.3):c<.85&&($e(o,r,h,.9,3.55,4.85),Ee(o,r,h-.46,h-.01,3.56,4.84,.06),Ee(o,r,h+.01,h+.46,3.56,4.84,.06))}l%3===1&&e()<.7&&js(o,r,Math.min(a-.3,h+i*.5),2.25,n,t)}a>3&&e()<.75&&Jt(o,r,.25,t.H),a>7&&e()<.5&&Jt(o,r,a-.25,t.H)}function L0(o){return o()}function Ys(o,t){const e=ct(t);e(o.stucco,-.02,t.len+.02,-.22,0,t.H,t.H+.55),e(o.painted,-.04,t.len+.04,-.25,.04,t.H+.55,t.H+.62)}function Ft(o,t,e=1){const r=Math.max(.7,Math.min(2.2,e)),a=(.55+r)*.4,s=t.H-.06,i=(v,F)=>[t.p[0]+t.d[0]*v+t.n[0]*F,t.p[1]+t.d[1]*v+t.n[1]*F],u=i(-.05,.55),l=i(t.len+.05,.55),h=i(t.len+.05,-r),p=i(-.05,-r),c=Math.hypot(.55+r,a);o.roof.quadUV([u[0],s,u[1]],[l[0],s,l[1]],[h[0],s+a,h[1]],[p[0],s+a,p[1]],[0,0],[t.len+.1,0],[t.len+.1,c],[0,c]),o.soffit.quad([l[0],s-.05,l[1]],[u[0],s-.05,u[1]],[p[0],s+a-.05,p[1]],[h[0],s+a-.05,h[1]]);const d=ct(t);for(let v=.18;v<t.len-.1;v+=.5)d(o.timberDark,v-.04,v+.04,0,.55-.12,s-.13,s-.05);d(o.timberDark,-.05,t.len+.05,.55-.08,.55-.02,s-.12,s-.02),d(o.terra,-.05,t.len+.05,.55-.05,.55+.035,s-.025,s+.06);{const[v,F]=[t.p[0]+t.n[0]*.5800000000000001,t.p[1]+t.n[1]*.5800000000000001];for(let R=.1;R<t.len;R+=.21){const y=new We(.055,.06,.06,10,1,!1);y.rotateX(Math.PI/2),y.rotateY(Math.atan2(t.n[0],t.n[1])),y.translate(v+t.d[0]*R,s+.045,F+t.d[1]*R),Gt.push(y)}}d(o.stucco,-.05,t.len+.05,-r-.14,-r+.02,t.H-.1,s+a),d(o.terra,-.06,t.len+.06,-r-.12,-r+.1,s+a-.02,s+a+.07),d(o.terra,-.06,t.len+.06,-r-.08,-r+.06,s+a+.07,s+a+.12);for(const v of[-.05,t.len+.05]){const F=i(v,.55),R=i(v,-r);o.stucco.quad([F[0],s-.05,F[1]],[R[0],s-.05,R[1]],[R[0],s+a-.03,R[1]],[F[0],s-.03,F[1]]),o.stucco.quad([F[0],s-.03,F[1]],[R[0],s+a-.03,R[1]],[R[0],s-.05,R[1]],[F[0],s-.05,F[1]])}}function mt(o,t,e,n,r,a,s,i){const u=new go;u.moveTo(-e,n),u.lineTo(-a,n),u.lineTo(-a,s),u.absarc(0,s,a,Math.PI,0,!0),u.lineTo(a,n),u.lineTo(e,n),u.lineTo(e,r),u.lineTo(-e,r),u.lineTo(-e,n);const l=new xo(u,{depth:i,bevelEnabled:!1,curveSegments:28}),[h,p]=oe(o,t,0),c=new Je().makeBasis(new de(o.az,0,-o.ax),new de(0,1,0),new de(o.ax,0,o.az));return c.setPosition(h,0,p),l.applyMatrix4(c),l}function ue(o,t,e,n,r,a,s,i){const[u,l]=oe(t,(e+n)/2,(r+a)/2);o.obox(u,l,t.ax,t.az,n-e,a-r,s,i)}function Xs(o){const t=new ft;t.name="architecture";const e={stucco:new me,painted:new me,glass:new me,timber:new me,timberDark:new me,ironG:new me,ironB:new me,terra:new me,roof:new me,lantern:new me,ceramic:new me,rubber:new me,soffit:new me,pane:new me,awning:new me,shutterG:new me,coir:new me,hose:new me},n=[],r=[],a=[],s=[],i=[];tt=[],Gt=[],Qt=[];const u=Is(),l=P0.filter(f=>!f.passage||f.passage==="Calle Elena covered walkway").map(f=>[Ze(f.ring),...f.holes.map(Ze)]);let h=[];try{h=d0.difference(d0.union(l[0],...l.slice(1)),...u)}catch(f){console.warn("pilot: clipping failed",f),h=l.map(m=>m)}const p=(f,m)=>{for(const b of P0)if(lt(f,m,b.ring)){const g=vt(b.id)/4294967296;return b.floors>=2?5.75+g*.5:b.floors===1?3.15+g*.3:2.6}return 5.9};for(const f of h){const m=f[0];if(Math.abs(Ut(m))<1.5)continue;let b=0,g=0;for(const j of m)b+=j[0],g+=j[1];b/=m.length,g/=m.length;let D=p(b,g);if(!lt(b,g,m)){const j=m[0],O=m[1];D=p((j[0]+O[0])/2+.01,(j[1]+O[1])/2+.01)}e.stucco.seed=vt(String(b.toFixed(1)))%997/997;const q=Ue(vt(b.toFixed(1)+"/"+g.toFixed(1)))()<.62,L=f.map((j,O)=>{const X=j.slice(0,-1),H=Ut(X);return(O===0?H>0:H<0)?X:X.slice().reverse()});for(const j of L)for(let O=0;O<j.length;O++){const X=j[O],H=j[(O+1)%j.length],ae=H[0]-X[0],le=H[1]-X[1],w=Math.hypot(ae,le);if(w<.05)continue;const x=[ae/w,le/w],k=[x[1],-x[0]];e.stucco.quad([H[0],-.02,H[1]],[X[0],-.02,X[1]],[X[0],D,X[1]],[H[0],D,H[1]],0,-.02);const C=(X[0]+H[0])/2+k[0]*.5,G=(X[1]+H[1])/2+k[1]*.5;let N="back";for(const B of Oe)ht(B,C,G).d<B.front+.6&&(N="lane");C>$.x0&&C<$.x1&&G>$.z0&&G<$.z1&&(N="pool");{const B=Qe[0]-C,K=Qe[1]-G,re=Math.hypot(B,K);N==="back"&&re<30&&(B*k[0]+K*k[1])/re>.55&&w>2.5&&(N="pool")}const _=Ce(De[0],C,G,.6)||Ce(De[1],C,G,.8)||Ce(De[3],C,G,.8);_&&(N="back");const I={p:X,d:x,n:k,len:w,H:D,kind:N};let J=.2;{const B=(X[0]+H[0])/2,K=(X[1]+H[1])/2;for(;J<8&&lt(B-k[0]*J,K-k[1]*J,m);)J+=.2}if(N==="back"&&!_&&j===L[0]&&w>2.4){const B=(X[0]+H[0])/2+k[0]*1.6,K=(X[1]+H[1])/2+k[1]*1.6;let ce=B>Ie.x0-12&&B<Ie.x1+12&&K>Ie.z0-12&&K<Ie.z1+12&&!E0(h,B,K);for(const we of De)Ce(we,B,K,.6)&&(ce=!1);ce&&Ws(e,I,Ue(vt("b"+X[0].toFixed(2)+","+X[1].toFixed(2))))}if(N==="lane"||N==="pool"){const B=Ue(vt(X[0].toFixed(2)+","+X[1].toFixed(2)));Hs(e,I,B,r),B()<.35&&w>2&&a.push({p:X,q:H,n:k,top:Math.min(D,3.2)})}O<0||j!==L[0]||(q||N==="lane"||N==="pool"?w>.8&&Ft(e,I,J/2-.05):w>.3&&Ys(e,I))}if(q&&Math.abs(Ut(m))>28&&lt(b,g,m)){const j=Ue(vt("ch"+b.toFixed(1))),O=b+(j()-.5)*1.5,X=g+(j()-.5)*1.5;lt(O,X,m)&&Os(e,O,X,D-.1,1.7+j()*.5)}try{e.painted.horizontal(L[0],D,!0,void 0,L.slice(1))}catch{}}const c=ne,d=6.15,v=je;ue(e.stucco,c,0,v,-se-.3,-se,0,d),ue(e.stucco,c,0,v,se,se+.3,0,d),ue(e.painted,c,0,v,-se,se,Ve,Ve+.25),ue(e.stucco,c,0,v,-se-.3,se+.3,d-.2,d);for(const f of[-se,se-.07])ue(e.painted,c,0,v,f,f+.07,Ve-.08,Ve);for(let f=1.5;f<v;f+=2.2)ue(e.timberDark,c,f,f+.14,-se,se,Ve-.16,Ve);ue(e.terra,c,1,Se.a1,-se,.12,0,Z-.001),ue(e.terra,c,1.65,Se.a1,.12,se,0,Z-.001),ue(e.terra,c,Se.a0,Se.a1,-2.3,Se.hw,0,Z-.001);const F=Z/3;for(let f=0;f<2;f++){const m=f*.5;ue(e.painted,c,m,m+.5,-se,.12,0,(f+1)*F-.03),ue(e.terra,c,m+.04,m+.5,-se,.12,(f+1)*F-.03,(f+1)*F),ue(e.painted,c,m,m+.04,-se,.12,(f+1)*F-.03,(f+1)*F+.004)}ue(e.painted,c,1,1.04,-se,.12,Z-.03,Z+.004);{const m=se,b=oe(c,0,.12),g=oe(c,0,m),D=oe(c,1.65,.12),q=oe(c,1.65,m);e.rubber.quad([b[0],.005,b[1]],[g[0],.005,g[1]],[q[0],Z,q[1]],[D[0],Z,D[1]]),e.painted.quad([b[0],0,b[1]],[D[0],0,D[1]],[D[0],Z,D[1]],[b[0],.005,b[1]])}const R=[];R.push(mt(c,-.3,se+.3,0,d,se-.05,2.25,.3)),R.push(mt(c,v-.3,se+.3,Z-.01,d,1.15,Z+1.95,.32));for(const[f,m]of[[v-.36,v-.3],[v+.02,v+.08]])for(const b of[-1,1])ue(e.painted,c,f,m,b*1.15,b*se,Z+1.88,Z+1.98);for(const f of[-1,1])ue(e.painted,c,v-.36,v+.08,f*1.15-.04,f*1.15+.04,Z+1.88,Z+1.98);for(const f of[-1,1])ue(e.painted,c,-.36,-.28,f*(se-.05),f*(se+.3),2.18,2.28);const y=Se;ue(e.stucco,c,y.a0,y.a1+.3,-2.3-.3,-2.3,0,3.4),ue(e.stucco,c,y.a0,y.a1+.3,y.hw,y.hw+.3,0,3.4);for(const[f,m]of[[-2.3,"36"],[y.hw,"34"]]){const b=Math.sign(f),g=(y.a0+y.a1)/2+.2;ue(e.timberDark,c,g-.55,g+.55,f-b*.03,f,Z,Z+1.95);for(let q=-.5;q<=.51;q+=.1)ue(e.ironB,c,g+q-.008,g+q+.008,f-b*.075,f-b*.055,Z,Z+1.95);ue(e.ironB,c,g-.55,g+.55,f-b*.085,f-b*.045,Z+1.9,Z+1.96),ue(e.ironB,c,g-.55,g+.55,f-b*.085,f-b*.045,Z+.95,Z+.99),ue(e.painted,c,g-.72,g+.72,f-b*.12,f,Z+1.95,Z+2.1);const D=oe(c,g+.75,f-b*.02);i.push({x:D[0],y:Z+1.6,z:D[1],nx:-c.cx*b,nz:-c.cz*b,text:m,w:.2})}const M=Ae,V=Z+2.25;for(const f of[-1,1]){ue(e.stucco,c,M.a0,M.a1+.3,f*M.hw,f*(M.hw+.3),0,V),ue(e.painted,c,M.a0,M.a1+.3,f*(M.hw-.04),f*(M.hw+.34),V,V+.07),ue(e.painted,c,M.a0+.3,M.a1-.3,f*M.path,f*(M.path+.1),Z,Z+.16);const m=oe(c,f>0?M.a0+.4:M.a1-.4,f*M.hw),b=oe(c,f>0?M.a1-.4:M.a0+.4,f*M.hw);a.push({p:m,q:b,n:[-c.cx*f,-c.cz*f],top:V+.05});for(let g=M.a0+.6;g<M.a1-.4;g+=.6){const[D,q]=oe(c,g,f*(M.path+M.hw)/2+f*.05);s.push({x:D,z:q,nx:c.cx*f,nz:c.cz*f,width:M.hw-M.path-.12,lane:"garden",s:g})}}ue(e.terra,c,M.a0,M.a1+.3,-1.7,M.hw,0,Z-.001),R.push(mt(c,M.a1+.3,M.hw+.3,0,V+.35,.62,Z+1.75,.3)),ue(e.timberDark,c,M.a1+.42,M.a1+.47,-.65,.65,Z,Z+2.4),ue(e.painted,c,M.a1+.27,M.a1+.64,-1.7-.34,M.hw+.34,V+.35,V+.42);const ee=Z+2.55,T=M.a1-1;for(let f=M.a0+.9;f<=T;f+=2.6)for(const m of[-1,1])ue(e.timberDark,c,f-.06,f+.06,m*(M.hw-.12)-.06,m*(M.hw-.12)+.06,Z,ee);for(const f of[-1,1])ue(e.timberDark,c,M.a0+.6,T+.2,f*(M.hw-.12)-.07,f*(M.hw-.12)+.07,ee,ee+.16);for(let f=M.a0+.7;f<=T;f+=1)ue(e.timberDark,c,f-.06,f+.06,-1.7-.15,M.hw+.15,ee+.16,ee+.21);a.push({p:oe(c,y.a0+.2,y.hw),q:oe(c,y.a1-.2,y.hw),n:[-c.cx,-c.cz],top:3.4}),a.push({p:oe(c,y.a1-.2,-2.3),q:oe(c,y.a0+.2,-2.3),n:[c.cx,c.cz],top:3.4});for(const f of[-1,1]){const m=f*se,b=oe(c,0,m),g=oe(c,v,m),D=f>0,q=D?[c.ax,c.az]:[-c.ax,-c.az],L={p:D?b:g,d:q,n:[q[1],-q[0]]},j=ct(L),O=Z,X=Ue(f>0?11:23);(f>0?[2.4,5,7.6]:[1.8,4.6,7.2]).forEach((ae,le)=>{const w=ae;(le+(f>0?0:1))%2===0?$t(e,(k,C,G,N,_,I,J)=>j(k,C,G,N,_,I+O,J+O),w,1.3,X):($e(e,((x,k,C,G,N,_,I)=>j(x,k,C,G,N,_,I)),w,.8,O+1,O+2.1),Ee(e,j,w-.4,w-.01,O+1,O+2.1,.01),Ee(e,j,w+.01,w+.4,O+1,O+2.1,.01))})}for(const f of[3,7]){const[m,b]=oe(c,f,0);F0(e,m,b,c.ax,c.az,Ve-1,Ve,n),r.push({x:m,y:Ve-.74,z:b,hanging:!0})}{const f=oe(c,-.3,se+.3),m=oe(c,-.3,-se-.3),b=m[0]-f[0],g=m[1]-f[1],D=Math.hypot(b,g),q=[b/D,g/D];Ft(e,{p:f,d:q,n:[q[1],-q[0]],len:D,H:d});const L=oe(c,-.32,-se+.1);i.push({x:L[0],y:2.55,z:L[1],nx:-c.ax,nz:-c.az,text:"CALLE ELENA",w:.9})}const Y=Me,ve=6.05;ue(e.stucco,Y,0,qe,-ge-.3,-ge,0,ve),ue(e.stucco,Y,0,qe,ge,ge+.3,0,ve),ue(e.painted,Y,0,qe,-ge,ge,rt,rt+.25),ue(e.stucco,Y,0,qe,-ge-.3,ge+.3,ve-.2,ve);for(let f=1.2;f<qe;f+=1.9)ue(e.timberDark,Y,f,f+.14,-ge,ge,rt-.16,rt);R.push(mt(Y,-.3,ge+.3,0,ve,ge-.1,2.05,.3)),R.push(mt(Y,qe-.3,ge+.3,0,ve,1.1,1.85,.3));{const[f,m]=oe(Y,3.4,0);F0(e,f,m,Y.ax,Y.az,rt-.98,rt,n),r.push({x:f,y:rt-.72,z:m,hanging:!0});const b=oe(Y,-.3,-ge-.3),g=oe(Y,-.3,ge+.3),D=g[0]-b[0],q=g[1]-b[1],L=Math.hypot(D,q),j=[D/L,q/L];Ft(e,{p:b,d:j,n:[j[1],-j[0]],len:L,H:ve});const O=oe(Y,1.6,ge-.01);i.push({x:O[0],y:1.95,z:O[1],nx:-Y.cx,nz:-Y.cz,text:"CALLE MIGUEL",w:.8});for(const[X,H]of[[2.4,-ge],[5.6,ge]]){const ae=Math.sign(H),le=oe(Y,0,H),w=oe(Y,qe,H),x=ae>0,k=x?[Y.ax,Y.az]:[-Y.ax,-Y.az],C={p:x?le:w,d:k,n:[k[1],-k[0]]};$t(e,ct(C),x?X:qe-X,1,Ue(Math.round(X*10)))}}{const f=Oe.find(ae=>ae.id==="miguel-inner"),m=f.pts[f.pts.length-2],b=f.pts[f.pts.length-1],g={ox:m[0],oz:m[1],ax:(b[0]-m[0])/Math.hypot(b[0]-m[0],b[1]-m[1]),az:(b[1]-m[1])/Math.hypot(b[0]-m[0],b[1]-m[1]),cx:0,cz:0};g.cx=-g.az,g.cz=g.ax;const D=Math.hypot(b[0]-m[0],b[1]-m[1]);R.push(mt(g,D-.6,2.6,0,3.6,.85,2,.35)),ue(e.timberDark,g,D+.4,D+.45,-1,1,0,3),ue(e.stucco,g,D-.25,D+.45,-1,-.85,0,3),ue(e.stucco,g,D-.25,D+.45,.85,1,0,3);const q=oe(g,D-.6,2.6),L=oe(g,D-.6,-2.6),j=L[0]-q[0],O=L[1]-q[1],X=Math.hypot(j,O),H=[j/X,O/X];Ft(e,{p:q,d:H,n:[H[1],-H[0]],len:X,H:3.6})}const A=(f,m)=>E0(h,f,m),W=(f,m)=>Ce(De[1],f,m,.35)||Ce(De[2],f,m,.35)||Ce(De[3],f,m,.35)||Ce(De[0],f,m,.1);for(const f of Oe){let m=0;for(let b=0;b+1<f.pts.length;b++){const g=f.pts[b],D=f.pts[b+1],q=Math.hypot(D[0]-g[0],D[1]-g[1]),L=[(D[0]-g[0])/q,(D[1]-g[1])/q];for(const j of[-1,1]){const O=[-L[1]*j,L[0]*j],X=.3;let H=null,ae=null;const le=x=>{if(H===null)return;const k=H,C=x,G=g[0]+L[0]*((k+C)/2)+O[0]*(f.hw+.06),N=g[1]+L[1]*((k+C)/2)+O[1]*(f.hw+.06);e.painted.obox(G,N,L[0],L[1],C-k,.12,0,.2),H=null},w=x=>{if(ae===null)return;const k=ae,C=x;if(C-k>.5){const G=f.front+.13,N=g[0]+L[0]*((k+C)/2)+O[0]*G,_=g[1]+L[1]*((k+C)/2)+O[1]*G,I=1.85;e.stucco.obox(N,_,L[0],L[1],C-k,.26,-.02,I),e.painted.obox(N,_,L[0],L[1],C-k+.02,.32,I,I+.06),e.painted.obox(N,_,L[0],L[1],C-k,.2,I+.06,I+.12);const J=[g[0]+L[0]*k+O[0]*f.front,g[1]+L[1]*k+O[1]*f.front],B=[g[0]+L[0]*C+O[0]*f.front,g[1]+L[1]*C+O[1]*f.front];a.push({p:J,q:B,n:[-O[0],-O[1]],top:I+.1})}ae=null};for(let x=0;x<q;x+=X){const k=x+X/2,C=g[0]+L[0]*k+O[0]*(f.hw+.06),G=g[1]+L[1]*k+O[1]*(f.hw+.06);let N=!A(C,G)&&!W(C,G);for(const ce of Oe)ce!==f&&ht(ce,C,G).d<ce.hw+.1&&(N=!1);for(const ce of De)Ce(ce,C,G,.05)&&(N=!1);C>$.x0&&C<$.x1&&G>$.z0&&G<$.z1&&(N=!1),N&&H===null&&(H=x),N||le(x);const _=g[0]+L[0]*k+O[0]*(f.front+.15),I=g[1]+L[1]*k+O[1]*(f.front+.15);let J=!A(_,I)&&!W(_,I)&&!Zt(_,I,.3);for(const ce of Oe)ce!==f&&ht(ce,_,I).d<ce.front+.05&&(J=!1);Math.hypot(_+145.08,I-52.69)<3.3&&(J=!1),J&&ae===null&&(ae=x),J||w(x);const B=(f.hw+.15+f.front)/2,K=g[0]+L[0]*k+O[0]*B,re=g[1]+L[1]*k+O[1]*B;N&&!A(K,re)&&!Zt(K,re,.1)&&Math.round(k/X)%2===0&&s.push({x:K,z:re,nx:O[0],nz:O[1],width:f.front-f.hw-.2,lane:f.id,s:m+k})}le(q),w(q)}m+=q}}e.painted.obox(($.x0+$.x1)/2,$.z1+.1,1,0,$.x1-$.x0,.2,0,.5);const z=(f,m,b=!0,g="")=>{if(!f.vertexCount)return;const D=new he(f.build(),m);D.castShadow=b,D.receiveShadow=!0,D.name=g,t.add(D)};z(e.stucco,o.stucco,!0,"stucco"),z(e.painted,o.painted,!0,"painted"),z(e.glass,o.glass,!1,"glass"),z(e.timber,o.timber,!0,"timber"),z(e.timberDark,o.timberDark,!0,"timberDark"),z(e.ironG,o.ironGreen,!0,"ironG"),z(e.ironB,o.ironBlack,!0,"ironB"),z(e.terra,o.terracotta,!0,"terra"),z(e.roof,o.roof,!0,"roof"),z(e.soffit,o.painted,!1,"soffit"),z(e.lantern,o.lanternPane,!1,"lantern"),z(e.pane,o.lanternPane,!1,"lantern-panes");{const f=new n0(.032,12,8);for(const m of n){const b=new he(f,o.bulb);b.position.set(m.x,m.y,m.z),b.scale.set(1,1.35,1),t.add(b)}}if(tt.length){const f=new he(gt(tt),o.ironBlack);f.castShadow=!0,f.receiveShadow=!0,f.name="lantern-iron",t.add(f)}if(Gt.length){const f=new he(gt(Gt),o.terracotta);f.castShadow=!0,f.receiveShadow=!0,f.name="tile-mouths",t.add(f)}z(e.ceramic,o.ceramicBlue,!1,"ceramic"),z(e.awning,o.awning,!0,"awnings"),z(e.shutterG,o.timberGreen,!0,"shutters-green"),z(e.coir,o.coir,!1,"doormats"),z(e.hose,o.hose,!0,"hose"),z(e.rubber,o.rubber,!1,"rubber");for(const f of R){const m=new he(f,o.stucco);m.castShadow=!0,m.receiveShadow=!0,t.add(m)}{const[f,m]=oe(ne,je/2,0),[b,g]=oe(Me,qe/2,0),D=L=>Math.min(Math.hypot(L[0]-f,L[1]-m),Math.hypot(L[0]-b,L[1]-g)),q=Qt.slice().sort((L,j)=>D(L)-D(j)).slice(0,24);Q.uStains.value.forEach((L,j)=>q[j]?L.set(q[j][0],q[j][1],q[j][2],q[j][3]):L.set(0,0,0,0))}return{group:t,masses:h,lanterns:r,climbers:a,beds:s,signs:i,bulbs:n}}function Zs(){return{stucco:S0(),stuccoWarm:S0(new te(1,.97,.92),"stuccoWarm"),painted:bs(),glass:ks(),timber:qt(new te(.3,.15,.07),"timber"),timberDark:qt(new te(.16,.085,.045),"timberDark"),timberBench:qt(new te(.11,.07,.045),"timberBench"),ironGreen:z0(new te(.035,.085,.055),"ironGreen"),ironBlack:z0(new te(.018,.018,.02),"ironBlack"),terracotta:Ss(),rubber:zs(),roof:Ms(),leaves:Vt("leaves",.55),bracts:Vt("bracts",.6),fronds:Vt("fronds",.5),bark:M0(),palmBark:M0(new te(.24,.19,.13),"palmbark"),pot:As(),ceramicBlue:Xt(null,new te(.55,.62,.78),"ceramicBlue"),ceramicWhite:Xt(null,new te(.8,.8,.76),"ceramicWhite"),coping:Ds(),steel:Cs(),water:Rs(),poolTile:qs(),fenceGlass:Ps(),awning:Ts(),lantern:k0(7),lanternPane:Es(),bulb:k0(55),foliageCore:nt(new te(.045,.1,.035),"foliagecore"),lawn:nt(new te(.05,.11,.03),"lawncolour"),cushion:nt(new te(.72,.68,.6),"cushion"),lounger:nt(new te(.75,.74,.72),"loungerframe"),lifeRing:nt(new te(.75,.12,.06),"lifering"),lifeRingWhite:nt(new te(.8,.8,.78),"liferingw"),soil:nt(new te(.12,.08,.05),"soil"),timberGreen:qt(new te(.035,.11,.06),"timberGreen"),coir:Fs(),hose:nt(new te(.03,.22,.06),"hose"),soilMound:Gs()}}function Ks(o){const t=new ft;t.name="north-pool";const e=160,n=new me,r=new me,[a,s]=Qe,i=[];for(let z=0;z<=e;z++){const f=z/e*Math.PI*2,m=y0(f);i.push({x:Math.cos(f),z:Math.sin(f),nx:Math.cos(f),nz:Math.sin(f),r:m})}let u=0;const l=.065,h=-.04;for(let z=0;z<e;z++){const f=i[z],m=i[z+1],b=a+f.x*f.r,g=s+f.z*f.r,D=a+m.x*m.r,q=s+m.z*m.r,L=Math.hypot(D-b,q-g),j=(q-g)/L,O=-(D-b)/L,X=j*f.x+O*f.z>0?1:-1,H=j*X,ae=O*X,le=.38,w=[b+H*h,l,g+ae*h],x=[D+H*h,l,q+ae*h],k=[b+H*le,l,g+ae*le],C=[D+H*le,l,q+ae*le];n.quadUV(w,k,C,x,[u,0],[u,le],[u+L,le],[u+L,0]),n.quad([C[0],0,C[2]],[k[0],0,k[2]],[k[0],l,k[2]],[C[0],l,C[2]]);const G=[b+H*(h+.02),l-.05,g+ae*(h+.02)],N=[D+H*(h+.02),l-.05,q+ae*(h+.02)];n.quad(G,N,x,w);const _=[b,l-.06,g],I=[D,l-.06,q];n.quad(_,I,N,G),r.quadUV([b,dt-.4,g],[D,dt-.4,q],I,_,[u,dt-.4],[u+L,dt-.4],[u+L,l-.06],[u,l-.06]),u+=L}const p=new he(n.build(),o.coping);p.receiveShadow=!0,p.castShadow=!0,t.add(p);const c=new he(r.build(),o.poolTile);c.receiveShadow=!0,t.add(c);{const z=[a,dt,s],f=[0,0],m=[];for(let q=0;q<=e;q++){const L=i[q];z.push(a+L.x*(L.r+.01),dt,s+L.z*(L.r+.01)),f.push(L.x,L.z)}for(let q=1;q<=e;q++)m.push(0,q+1,q);const b=new Xe;b.setAttribute("position",new ze(z,3)),b.setAttribute("uv",new ze(f,2)),b.setIndex(m),b.computeVertexNormals();const g=b.getAttribute("normal");for(let q=0;q<g.count;q++)g.setXYZ(q,0,1,0);const D=new he(b,o.water);D.receiveShadow=!0,D.name="water",t.add(D)}const d=[];for(const[z,f]of[[-177.88,22.53],[-172.62,16.88]]){const m=Math.atan2(f-s,z-a),b=y0(m),g=Math.cos(m),D=Math.sin(m),q=a+g*b,L=s+D*b,j=-D,O=g;for(const X of[-.25,.25]){const H=q+j*X,ae=L+O*X,le=new bo([new de(H+g*.42,.06,ae+D*.42),new de(H+g*.4,.75,ae+D*.4),new de(H+g*.18,.95,ae+D*.18),new de(H-g*.08,.7,ae-D*.08),new de(H-g*.14,-.1,ae-D*.14),new de(H-g*.14,-1,ae-D*.14)]);d.push(new yo(le,40,.021,8,!1))}for(const X of[-.45,-.75]){const H=new xt(.5,.025,.08);H.rotateY(-Math.atan2(O,j)),H.translate(q-g*.16,X,L-D*.16),d.push(H)}}const v=[],F=new me,R=[],y=ot,M=[[y.x0,y.z0,y.x1,y.z0],[y.x1,y.z0,y.x1,y.gate[0]],[y.x1,y.gate[1],y.x1,y.z1],[y.x1,y.z1,y.x0,y.z1],[y.x0,y.z1,y.x0,y.z0]];for(const[z,f,m,b]of M){v.push([z,f,m,b]);const g=Math.hypot(m-z,b-f),D=Math.max(1,Math.round(g/1.2));for(let q=0;q<D;q++){const L=q/D+.006,j=(q+1)/D-.006,O=z+(m-z)*L,X=f+(b-f)*L,H=z+(m-z)*j,ae=f+(b-f)*j;F.quadUV([O,.06,X],[H,.06,ae],[H,1.08,ae],[O,1.08,X],[0,0],[1,0],[1,1],[0,1]);const le=(H-O)/Math.hypot(H-O,ae-X),w=(ae-X)/Math.hypot(H-O,ae-X);for(const[x,k,C]of[[O,X,-1],[H,ae,1]]){const G=new We(.022,.026,1.12,10);G.translate(x+le*C*.012,.56,k+w*C*.012),R.push(G);const N=new We(.045,.05,.03,12);N.translate(x+le*C*.012,.015,k+w*C*.012),R.push(N);for(const _ of[.25,.85]){const I=new xt(.06,.07,.035);I.rotateY(-Math.atan2(w,le)),I.translate(x-le*C*.01,_,k-w*C*.01),R.push(I)}}}}const V=new he(F.build(),o.fenceGlass);V.renderOrder=10,t.add(V);const ee=new he(gt([...d,...R]),o.steel);ee.castShadow=!0,ee.receiveShadow=!0,t.add(ee);const T=[],Y=new me,ve=new me;for(const z of[-183,-180.6,-178.2,-175.8]){for(const[D,q]of[[-.3,-.9],[.3,-.9],[-.3,.9],[.3,.9]])Y.box(z+D-.02,0,27.35+q-.02,z+D+.02,.3,27.35+q+.02);Y.box(z-.34,.3,27.35-.95,z+.34,.34,27.35+.95),ve.box(z-.31,.34,27.35-.35,z+.31,.4,27.35+.92);const m=new me;m.box(-.31,0,-.03,.31,.62,.03);const b=m.build();b.rotateX(-.75),b.translate(z,.36,27.35-.4);const g=new he(b,o.cushion);g.castShadow=!0,g.receiveShadow=!0,t.add(g),T.push({x:z,z:27.35-.5,r:.45},{x:z,z:27.35+.5,r:.45})}const A=new he(Y.build(),o.lounger);A.castShadow=!0,A.receiveShadow=!0,t.add(A);const W=new he(ve.build(),o.cushion);W.castShadow=!0,W.receiveShadow=!0,t.add(W);for(const[z,f,m]of[[-181.36,y.z0-.04,0],[y.x1+.04,16.4,Math.PI/2],[-178.35,y.z1+.04,0]])for(let b=0;b<8;b++){const g=new _t(.28,.055,8,8,Math.PI/4);g.rotateZ(b*Math.PI/4),g.rotateY(m),g.translate(z,.78,f);const D=new he(g,b%2?o.lifeRing:o.lifeRingWhite);D.castShadow=!0,t.add(D)}{const z=[],f=[];for(const[g,D,q]of[[-169.4,14.2,1.25],[-169.2,24.6,1.35]]){const L=new So(q,.42,8,1,!0);L.translate(g,2.38,D),z.push(L);const j=new We(q*.98,q,.12,8,1,!0);j.translate(g,2.12,D),z.push(j);const O=new We(.025,.025,2.6,8);O.translate(g,1.3,D),f.push(O);const X=new We(.42,.42,.04,20);X.translate(g,.72,D),f.push(X);const H=new We(.035,.05,.7,8);H.translate(g,.35,D),f.push(H),T.push({x:g,z:D,r:.5})}const m=new he(gt(z),o.cushion);m.material.side=bt,m.castShadow=!0,m.receiveShadow=!0,t.add(m);const b=new he(gt(f),o.lounger);b.castShadow=!0,b.receiveShadow=!0,t.add(b)}{const z=new me;z.box(-184.55,0,27.2,-184.05,.55,27.9);const f=new he(z.build(),o.painted);f.castShadow=!0,f.receiveShadow=!0,t.add(f),T.push({x:-184.3,z:27.55,r:.45})}return{group:t,fence:v,obstacles:T}}function Qs(o,t){const n=Math.max(96,Math.round(512/t*.22)),r=document.createElement("canvas");r.width=512,r.height=n;const a=r.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,n);const s=Math.max(1,Math.round(t/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let u=1;u<s;u++)a.beginPath(),a.moveTo(u/s*512,0),a.lineTo(u/s*512,n),a.stroke();a.strokeStyle="#1d3f8f",a.lineWidth=n*.06,a.strokeRect(n*.07,n*.07,512-n*.14,n-n*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(n*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(o,512/2,n*.54,512*.86);const i=new zo(r);return i.colorSpace=Mo,i.anisotropy=4,i}function kt(o,t=18){return new B0(o.map(([e,n])=>new Fe(e,n)),t)}function $s(o,t){const e=new ft;e.name="props";const n=[],r=[];for(const h of t.signs){const p=h.text.length<=3?.18:.22,c=new j0(h.w,p),d=Xt(Qs(h.text,h.w),new te(.8,.8,.76),"sign-"+h.text.replace(/\s/g,"")),v=new he(c,d);v.position.set(h.x+h.nx*.012,h.y,h.z+h.nz*.012),v.lookAt(h.x+h.nx,h.y,h.z+h.nz),e.add(v)}const a=kt([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),s=kt([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),i=kt([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),u=kt([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),l=(h,p,c,d,v="none",F=!1)=>{const R=new he(F?i:d?a:s,F?o.ceramicBlue:o.pot);R.position.set(h,p+.03,c);const y=new he(u,o.pot);y.position.set(h,p,c),y.scale.setScalar(d?1:.7),y.receiveShadow=!0,e.add(y),R.rotation.y=h*3.1,R.castShadow=!0,R.receiveShadow=!0,e.add(R);const M=d?.5:F?.55:.31;n.push({x:h,y:p+M+(d?.45:.26),z:c,r:d?.48:.28,n:d?520:180,flower:v}),r.push({x:h,z:c,r:d?.38:.25})};for(const h of[-1,1]){const[p,c]=oe(ne,8.25,h);l(p,Z,c,!0)}{const[h,p]=oe(ne,4.6,-se+.3);l(h,Z,p,!1,"red")}for(const[h,p,c]of[[1,-ge+.35,!0],[6.4,ge-.35,!0],[5.6,-ge+.3,!1]]){const[d,v]=oe(Me,h,p);l(d,0,v,c,"none",!c)}for(const[h,p]of[[-153.15,60.55],[-151.45,59.49],[-150.6,46.7],[-158.6,26.6],[-146,47.6]])l(h,0,p,!1,"red");{const h=new me,[p,c]=oe(Me,3.9,ge-.28),d=Me.ax,v=Me.az;h.obox(p,c,d,v,1.5,.42,.42,.46),h.obox(p-Me.cx*0,c,d,v,1.5,.05,.75,.88);for(const R of[-.65,.65])h.obox(p+d*R,c+v*R,d,v,.06,.4,0,.42),h.obox(p+d*R+Me.cx*.17,c+v*R+Me.cz*.17,d,v,.05,.05,.42,.9);const F=new he(h.build(),o.timberBench);F.castShadow=!0,F.receiveShadow=!0,e.add(F),r.push({x:p+d*.5,z:c+v*.5,r:.35},{x:p-d*.5,z:c-v*.5,r:.35})}{const h=new me;h.obox(-149.6,54.9,.859,-.512,1,.14,-.01,.006),h.obox(-143.4,51.7,.859,-.512,.7,.12,-.01,.006);const p=new he(h.build(),o.rubber);p.receiveShadow=!0,e.add(p);const c=new me,[d,v]=oe(ne,-.33,se-.45);c.obox(d,v,ne.cx,ne.cz,.4,.04,.5,.95);const F=new he(c.build(),o.painted);F.castShadow=!0,e.add(F)}{const h=new me,p=new me,c=-153.67,d=57.81,v=.526,F=.85;for(let M=0;M<4;M++){const V=2.4+M*.36,ee=M===3?7.5:V+.36,T=(M+1)*.15,Y=c+v*((V+ee)/2),ve=d+F*((V+ee)/2);h.obox(Y,ve,v,F,ee-V,1.5,0,T-.02),p.obox(Y+v*.02,ve+F*.02,v,F,ee-V-.04,1.5,T-.02,T),h.obox(c+v*(V+.02),d+F*(V+.02),v,F,.04,1.5,T-.03,T+.003)}const R=new he(h.build(),o.painted);R.castShadow=!0,R.receiveShadow=!0,e.add(R);const y=new he(p.build(),o.terracotta);y.castShadow=!0,y.receiveShadow=!0,e.add(y)}{const h=(p,c,d,v,F,R)=>{const y=new ft,M=new he(new We(.012,.012,1.3,8),o.timber);M.position.y=.75;const V=new he(new xt(.32,.05,.05),o.timberDark);V.position.y=.12;const ee=new he(new xt(.3,.1,.045),o.coir);ee.position.y=.05,y.add(M,V,ee),y.position.set(p-v*.18,d,c-F*.18),y.rotation.set(0,R,0,"YXZ"),y.rotateX(-.2),y.traverse(T=>{T.castShadow=!0,T.receiveShadow=!0}),e.add(y)};{const[p,c]=oe(ne,5.75,-se+.32);for(let T=0;T<5;T++){const Y=new _t(.2-T*.012,.012,6,36);Y.rotateX(Math.PI/2),Y.translate(.01*T,.012+T*.016,-.008*T);const ve=new he(Y,o.hose);ve.position.set(p,Z,c),ve.castShadow=!0,e.add(ve)}const[d,v]=oe(ne,5.75,-se+.02),F=new me;F.obox(d,v,ne.ax,ne.az,.05,.08,Z+.55,Z+.6),F.obox(d+ne.cx*.04,v+ne.cz*.04,ne.ax,ne.az,.03,.03,Z+.48,Z+.58);const R=new he(F.build(),o.steel);R.castShadow=!0,e.add(R);const y=new We(.012,.012,.5,6),M=new he(y,o.hose);M.position.set(d+ne.cx*.06,Z+.25,v+ne.cz*.06),e.add(M);const[V,ee]=oe(ne,8.75,se-.02);h(V,ee,Z,-ne.cx,-ne.cz,Math.atan2(ne.ax,ne.az))}{const[p,c]=oe(Me,6.95,-ge+.02);h(p,c,0,Me.cx,Me.cz,Math.atan2(Me.ax,Me.az));const d=kt([[0,0],[.16,0],[.2,.03],[.19,.035],[.15,.01],[0,.01]],20),[v,F]=oe(Me,2.9,ge-.25);for(let R=0;R<4;R++){const y=new he(d,o.pot);y.position.set(v,R*.022,F),y.castShadow=!0,e.add(y)}}}return{group:e,balls:n,obstacles:r}}const Js=`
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
}`,en=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function tn(o){const t=new ft;t.name="motes";const e=[];for(const r of o){const a=new Float32Array(r.n*3),s=new Float32Array(r.n*4);for(let v=0;v<r.n;v++)s[v*4]=Math.random(),s[v*4+1]=Math.random(),s[v*4+2]=Math.random(),s[v*4+3]=Math.random();const i=new Xe;i.setAttribute("position",new p0(a,3)),i.setAttribute("aSeed",new p0(s,4));const u=r.a1-r.a0,l=r.c1-r.c0,h=new s0({vertexShader:Js,fragmentShader:en,uniforms:{uTime:Q.uTime,uSunColor:Q.uSunColor,tShadow:{value:null},uShadowMat:{value:new Je},uBoxMin:{value:new de(0,r.y0,0)},uBoxSize:{value:new de(u,r.y1-r.y0,l)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:ko,depthWrite:!1,transparent:!0}),p=new Po(i,h);p.frustumCulled=!1;const[c,d]=oe(r.f,r.a0,r.c0);p.matrixAutoUpdate=!1,p.matrix.makeBasis(new de(r.f.ax,0,r.f.az),new de(0,1,0),new de(r.f.cx,0,r.f.cz)),p.matrix.setPosition(c,0,d),p.renderOrder=20,t.add(p),e.push(h)}return{group:t,bind:(r,a)=>{const s=r.shadow.map;for(const i of e)i.uniforms.tShadow.value=s?s.texture:null,i.uniforms.uShadowMat.value.copy(r.shadow.matrix),i.uniforms.uPx.value=a,i.uniforms.uBias.value=Math.abs(r.shadow.bias)*1.5+3e-4,i.visible=!!s}}}const Pt=[];async function on(o,t,e){const n=new ft;n.name="world";const r=Zs(),a=()=>new Promise(A=>setTimeout(A,0));t(.05,"Laying the terracotta");const s=()=>new Be,i={uLaneA:{value:Array.from({length:8},s)},uLaneB:{value:Array.from({length:8},s)},uRectA:{value:Array.from({length:8},s)},uRectB:{value:Array.from({length:8},s)},uRectC:{value:Array.from({length:8},s)},uMatA:{value:Array.from({length:4},s)},uPool:{value:Array.from({length:5},s)},uDeck:{value:new Be($.x0,$.x1,$.z0,$.z1)},uFence:{value:new Be(ot.x0,ot.x1,ot.z0,ot.z1)},uWet:{value:new Be(0,0,0,0)}};{const[A,W]=oe(ne,5.2,-se+.55);i.uWet.value.set(A,W,.75,Z)}let u=0;for(const A of Oe){let W=0;for(let z=0;z+1<A.pts.length&&u<8;z++){const f=A.pts[z],m=A.pts[z+1];i.uLaneA.value[u].set(f[0],f[1],m[0],m[1]),i.uLaneB.value[u].set(A.hw,A.front,W,A.kind),W+=Math.hypot(m[0]-f[0],m[1]-f[1]),u++}}De.forEach((A,W)=>{i.uRectA.value[W].set(A.f.ox,A.f.oz,A.f.ax,A.f.az),i.uRectB.value[W].set(A.a0,A.a1,A.c0,A.c1),i.uRectC.value[W].set(A.kind,A.y,0,0)}),Pt.length=0;{const[A,W]=oe(ne,6.1,0);Pt.push([A,W,.95,Math.atan2(ne.az,ne.ax)]);const[z,f]=oe(Me,4.9,0);Pt.push([z,f,.8,Math.atan2(Me.az,Me.ax)])}Pt.forEach((A,W)=>i.uMatA.value[W].set(A[0],A[1],A[2],A[3])),u0.forEach(([A,W,z],f)=>i.uPool.value[f].set(Qe[0]+A,Qe[1]+W,z,0));const l=ys(i),h=new he(new j0(170,170).rotateX(-Math.PI/2),l);h.position.set(-160,0,50),h.receiveShadow=!0,h.name="ground",n.add(h);{const A=new Xe,W=[[1,Se.a1,-se,.12],[1.65,Se.a1,.12,se],[Se.a0,Se.a1,-2.3,-se],[Se.a0,Se.a1,se,Se.hw],[Ae.a0,Ae.a1+.3,-1.7,Ae.hw]],z=[],f=[];for(const[g,D,q,L]of W){const j=z.length/3;for(const[O,X]of[[g,q],[D,q],[D,L],[g,L]]){const[H,ae]=oe(ne,O,X);z.push(H,.4,ae)}f.push(j,j+2,j+1,j,j+3,j+2)}if(A.setAttribute("position",new ze(z,3)),A.setAttribute("normal",new ze(z.map((g,D)=>D%3===1?1:0),3)),A.setAttribute("uv",new ze(new Array(z.length/3*2).fill(0),2)),A.setIndex(f),A.computeVertexNormals(),A.getAttribute("normal").getY(0)<0){for(let g=0;g<f.length;g+=3)[f[g+1],f[g+2]]=[f[g+2],f[g+1]];A.setIndex(f),A.computeVertexNormals()}const b=new he(A,l);b.receiveShadow=!0,n.add(b)}await a(),t(.2,"Raising the walls");const p=Xs(r);n.add(p.group),await a(),t(.45,"Filling the north pool");const c=Ks(r);n.add(c.group);const d=$s(r,p);n.add(d.group),await a();const v=[...c.obstacles,...d.obstacles],F=(A,W)=>{let z=!1;for(const f of Oe){const m=ht(f,A,W);m.d<=f.hw-.05&&m.s>=f.walk[0]&&m.s<=f.walk[1]&&(z=!0)}if(!z)for(const f of De)Ce(f,A,W,-.22)&&(z=!0);if(!z&&A>$.x0+.25&&A<$.x1&&W>$.z0+.25&&W<$.z1-.25&&(z=!0),!z||vs(A,W,.45))return!1;for(const f of v)if(Math.hypot(A-f.x,W-f.z)<f.r+.2)return!1;for(const[f,m,b,g]of c.fence){const D=b-f,q=g-m,L=D*D+q*q,j=Math.max(0,Math.min(1,((A-f)*D+(W-m)*q)/L));if(Math.hypot(A-(f+D*j),W-(m+q*j))<.28)return!1}return!0};t(.6,"Training the bougainvillea");const R=Ns(r,p,e.foliageDensity,(A,W,z)=>Zt(A,W,z),d.balls);n.add(R.group);for(const A of R.obstacles)v.push(A);await a();const y=[];for(const A of p.lanterns.filter(W=>W.hanging)){const W=new To(16761993,1.3,6.5,2);W.position.set(A.x,A.y-.9,A.z),W.castShadow=!1,n.add(W),y.push(W)}const M=[];{const[A,W]=oe(ne,je/2,0);M.push([A,W,ne.ax,ne.az,je/2,se,Ve,2.4]);const[z,f]=oe(Me,qe/2,0);M.push([z,f,Me.ax,Me.az,qe/2,ge,rt,2.2])}M.forEach((A,W)=>{Q.uCoverA.value[W].set(A[0],A[1],A[2],A[3]),Q.uCoverB.value[W].set(A[4],A[5],A[6],A[7])});const V=M.map(A=>({cx:A[0],cz:A[1],ax:A[2],az:A[3],halfLen:A[4]+1.2,halfWidth:A[5]+.2,height:A[6]+.2,density:.2}));{const A=Se.a0,W=Ae.a0+12,[z,f]=oe(ne,(A+W)/2,0);V.push({cx:z,cz:f,ax:ne.ax,az:ne.az,halfLen:(W-A)/2,halfWidth:Se.hw+.2,height:3.6,density:.18})}const ee=(A,W)=>{for(const z of M){const f=A-z[0],m=W-z[1],b=f*z[2]+m*z[3],g=-f*z[3]+m*z[2];if(Math.abs(b)<z[4]&&Math.abs(g)<z[5]+.1)return Math.min(1,(z[4]-Math.abs(b))/2)}return 0},T=(A,W)=>{for(const m of Pt){const b=A-m[0],g=W-m[1],D=Math.cos(m[3]),q=Math.sin(m[3]);if(Math.abs(D*b+q*g)<m[2]&&Math.abs(-q*b+D*g)<m[2]*.86)return"pebble"}const[z,f]=l0(ne,A,W);if(z>0&&z<1.65&&f>.12&&f<se)return"rubber";for(const m of De)if(Ce(m,A,W)&&m.kind===2)return"glaze";if(A>$.x0&&A<$.x1&&W>$.z0&&W<$.z1)return"deck";for(const m of Oe)if(ht(m,A,W).d<m.hw&&m.kind===2)return"glaze";return"tile"},Y=tn([{f:ne,a0:.2,a1:je,c0:-se+.05,c1:se-.05,y0:Z+.1,y1:Ve-.1,n:1400},{f:ne,a0:je,a1:Ae.a0+10,c0:-1.7,c1:Ae.hw,y0:Z+.1,y1:3.3,n:1600}]);n.add(Y.group),o.add(n),t(1,"Ready");const ve=[...R.emitters,{x:Qe[0],z:Qe[1],kind:"pool"}];return{group:n,mats:r,arch:p,walkable:F,groundY:ws,surfaceAt:T,coverAt:ee,airs:V,lights:y,emitters:ve,poolCentre:Qe,motes:Y}}class sn{constructor(t){E(this,"x",0);E(this,"z",0);E(this,"yaw",0);E(this,"pitch",0);E(this,"eye",1.62);E(this,"y",0);E(this,"vx",0);E(this,"vz",0);E(this,"phase",0);E(this,"crouchT",0);E(this,"yawVel",0);E(this,"dip",0);E(this,"lastGround",0);E(this,"onStep",null);E(this,"speed",0);this.env=t}teleport(t,e,n,r,a){this.x=t,this.z=e,this.yaw=n*Math.PI/180,this.pitch=r*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(t,e),this.y=a!==void 0?a-this.eye:this.lastGround}update(t,e,n){var V;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(t,.001)*.15;const r=e.crouch?1:0;this.crouchT+=(r-this.crouchT)*Math.min(1,t*8);const a=e.crouch?.75:e.run?2.7:1.4,s=Math.sin(this.yaw),i=-Math.cos(this.yaw),u=Math.cos(this.yaw),l=Math.sin(this.yaw);let h=s*e.move.y+u*e.move.x,p=i*e.move.y+l*e.move.x;const c=Math.hypot(h,p);c>1&&(h/=c,p/=c);const d=h*a,v=p*a,F=c>.01?7:9;this.vx+=(d-this.vx)*Math.min(1,t*F),this.vz+=(v-this.vz)*Math.min(1,t*F);const R=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*t/.08));for(let ee=0;ee<R;ee++){const T=this.vx*t/R,Y=this.vz*t/R,ve=this.x+T,A=this.z+Y;this.env.walkable(ve,A)?(this.x=ve,this.z=A):this.env.walkable(ve,this.z)?(this.x=ve,this.vz*=.5):this.env.walkable(this.x,A)?(this.z=A,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}this.speed=Math.hypot(this.vx,this.vz);const y=this.env.groundY(this.x,this.z);Math.abs(y-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=y,this.y+=(y-this.y)*Math.min(1,t*10),this.dip*=Math.exp(-t*7);const M=this.phase;this.phase+=this.speed*t*(e.run?2.15:2.6),Math.floor(M/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((V=this.onStep)==null||V.call(this,this.speed))}apply(t,e,n){const r=this.eye-(this.eye-1.05)*this.crouchT,a=e,s=Math.min(1,this.speed/2.7),i=Math.abs(Math.sin(this.phase))*(.022+.03*s)*a*Math.min(1,this.speed/.6),u=Math.sin(this.phase)*.012*a*Math.min(1,this.speed/.6),l=Math.sin(n*1.6)*.004*a,h=Math.cos(this.yaw),p=Math.sin(this.yaw);t.position.set(this.x+h*u,this.y+r+i+l-this.dip*a,this.z+p*u),t.rotation.order="YXZ";const c=Ao.clamp(-this.yawVel*.012,-.05,.05)*a+Math.sin(this.phase*.5)*.004*a*s;t.rotation.set(this.pitch+Math.sin(n*.9)*.002*a,-this.yaw,c)}}function _0(o,t,e=!1){const n=Math.floor(o.sampleRate*t),r=o.createBuffer(2,n,o.sampleRate);for(let a=0;a<2;a++){const s=r.getChannelData(a);let i=0,u=0,l=0;for(let h=0;h<n;h++){const p=Math.random()*2-1;e?(i=.99765*i+p*.099,u=.963*u+p*.2965,l=.57*l+p*1.0526,s[h]=(i+u+l+p*.1848)*.18):s[h]=p}}return r}function N0(o,t,e){const n=Math.floor(o.sampleRate*t),r=o.createBuffer(2,n,o.sampleRate);for(let a=0;a<2;a++){const s=r.getChannelData(a);for(let i=0;i<n;i++){const u=i/o.sampleRate;s[i]=(Math.random()*2-1)*Math.pow(1-u/t,3)*.5}for(const i of e){const u=Math.floor((i+a*.0031)*o.sampleRate);u<n&&(s[u]+=.6*(1-i/t))}}return r}class nn{constructor(t,e){E(this,"ctx",null);E(this,"master");E(this,"dry");E(this,"wetIn");E(this,"wetOut");E(this,"passageSend");E(this,"courtSend");E(this,"noise");E(this,"pink");E(this,"cicadas",[]);E(this,"poolGain");E(this,"poolPanner");E(this,"nextSwift",0);E(this,"enabled",!0);this.emitters=t,this.pool=e}start(){if(this.ctx){this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e,this.noise=_0(e,3),this.pink=_0(e,6,!0);const n=e.createBiquadFilter();n.type="highpass",n.frequency.value=36;const r=e.createDynamicsCompressor();r.threshold.value=-18,r.ratio.value=3,this.master=e.createGain(),this.master.gain.value=this.enabled?.9:0,this.master.connect(n).connect(r).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const a=e.createConvolver();a.buffer=N0(e,.75,[.009,.018,.027,.041,.055]);const s=e.createConvolver();s.buffer=N0(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(a).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(s).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(t){this.enabled=t,this.ctx&&this.master.gain.setTargetAtTime(t?.9:0,this.ctx.currentTime,.1)}loop(t,e=1){const n=this.ctx.createBufferSource();return n.buffer=t,n.loop=!0,n.playbackRate.value=e,n.loopStart=Math.random()*.5,n.start(0,Math.random()*t.duration),n}panner(t,e,n,r=3,a=1.2){const s=this.ctx.createPanner();return s.panningModel="HRTF",s.distanceModel="inverse",s.refDistance=r,s.rolloffFactor=a,s.positionX.value=t,s.positionY.value=e,s.positionZ.value=n,s}beds(){const t=this.ctx;{const r=this.loop(this.pink,1),a=t.createBiquadFilter();a.type="bandpass",a.frequency.value=1400,a.Q.value=.4;const s=t.createGain();s.gain.value=.05;const i=t.createOscillator();i.frequency.value=.07;const u=t.createGain();u.gain.value=.035,i.connect(u).connect(s.gain),i.start(),r.connect(a).connect(s).connect(this.dry)}{const r=this.loop(this.pink,.6),a=t.createBiquadFilter();a.type="lowpass",a.frequency.value=420;const s=t.createGain();s.gain.value=.05;const i=t.createOscillator();i.frequency.value=.11;const u=t.createGain();u.gain.value=.03,i.connect(u).connect(s.gain),i.start();const l=this.panner(-150,0,260,60,.3);r.connect(a).connect(s).connect(l).connect(this.dry)}const e=this.emitters.filter(r=>r.kind==="cicada"),n=[];for(const r of e)n.every(a=>Math.hypot(a.x-r.x,a.z-r.z)>12)&&n.push(r);for(const r of n.slice(0,7)){const a=this.loop(this.noise,1),s=t.createBiquadFilter();s.type="bandpass",s.frequency.value=4200+Math.random()*2500,s.Q.value=6;const i=t.createGain();i.gain.value=0;const u=t.createOscillator();u.type="square",u.frequency.value=55+Math.random()*60;const l=t.createGain();l.gain.value=.5,u.connect(l).connect(i.gain),u.start();const h=t.createGain();h.gain.value=0;const p=this.panner(r.x,3.5,r.z,2.5,1.4);a.connect(s).connect(i).connect(h).connect(p),p.connect(this.dry),p.connect(this.wetIn),this.cicadas.push({g:h,p,x:r.x,z:r.z})}{const r=this.loop(this.noise,.5),a=t.createBiquadFilter();a.type="bandpass",a.frequency.value=600,a.Q.value=3,this.poolGain=t.createGain(),this.poolGain.gain.value=0;const s=t.createOscillator();s.frequency.value=.6;const i=t.createGain();i.gain.value=300,s.connect(i).connect(a.frequency),s.start(),this.poolPanner=this.panner(this.pool[0],0,this.pool[1],3,1.5),r.connect(a).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.nextSwift=t.currentTime+3}swifts(t,e){const n=this.ctx,r=3+Math.floor(Math.random()*5),a=n.currentTime,s=Math.random()*Math.PI*2;for(let i=0;i<r;i++){const u=1.2+Math.random()*1.2,l=a+Math.random()*1.2,h=this.panner(t+Math.cos(s)*30,14+Math.random()*6,e+Math.sin(s)*30,6,1);h.positionX.linearRampToValueAtTime(t-Math.cos(s)*30,l+u),h.positionZ.linearRampToValueAtTime(e-Math.sin(s)*30,l+u);for(let p=0;p<6;p++){const c=l+p*(u/6)+Math.random()*.05,d=n.createOscillator(),v=3600+Math.random()*2400;d.frequency.setValueAtTime(v,c),d.frequency.exponentialRampToValueAtTime(v*1.35,c+.07);const F=n.createOscillator();F.frequency.value=70+Math.random()*40;const R=n.createGain();R.gain.value=600,F.connect(R).connect(d.frequency);const y=n.createGain();y.gain.setValueAtTime(0,c),y.gain.linearRampToValueAtTime(.03,c+.01),y.gain.exponentialRampToValueAtTime(5e-4,c+.09),d.connect(y).connect(h),d.start(c),F.start(c),d.stop(c+.1),F.stop(c+.1)}h.connect(this.dry),h.connect(this.wetIn)}}step(t,e,n){if(!this.ctx||!this.enabled)return;const r=this.ctx,a=r.currentTime,s=r.createBufferSource();s.buffer=this.noise;const i=r.createBiquadFilter(),u=r.createBiquadFilter(),l=r.createGain(),h=(n?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);let p=.06;switch(t){case"glaze":i.type="bandpass",i.frequency.value=3200,i.Q.value=1.5,p=.09;break;case"pebble":i.type="bandpass",i.frequency.value=2200,i.Q.value=.6,p=.12;break;case"rubber":i.type="lowpass",i.frequency.value=320,i.Q.value=.7,p=.08;break;case"deck":i.type="bandpass",i.frequency.value=1500,i.Q.value=1,p=.05;break;default:i.type="bandpass",i.frequency.value=2400,i.Q.value=1.1,p=.06}if(u.type="peaking",u.frequency.value=350,u.gain.value=8,l.gain.setValueAtTime(0,a),l.gain.linearRampToValueAtTime(.32*h,a+.004),l.gain.exponentialRampToValueAtTime(.001,a+p),s.playbackRate.value=.94+Math.random()*.12,s.connect(i).connect(u).connect(l),l.connect(this.dry),l.connect(this.wetIn),s.start(a,Math.random()*2,p+.02),t==="pebble")for(let c=1;c<3;c++){const d=r.createBufferSource();d.buffer=this.noise;const v=r.createGain();v.gain.setValueAtTime(0,a+c*.025),v.gain.linearRampToValueAtTime(.12*h,a+c*.025+.003),v.gain.exponentialRampToValueAtTime(.001,a+c*.025+.04),d.connect(i),d.connect(v).connect(this.dry),d.start(a+c*.025,Math.random()*2,.05)}}update(t,e,n,r,a,s){if(!this.ctx)return;const i=this.ctx,u=i.listener,l=i.currentTime;u.positionX&&(u.positionX.setTargetAtTime(t,l,.05),u.positionY.setTargetAtTime(e,l,.05),u.positionZ.setTargetAtTime(n,l,.05),u.forwardX.setTargetAtTime(Math.sin(r),l,.05),u.forwardY.value=0,u.forwardZ.setTargetAtTime(-Math.cos(r),l,.05),u.upX.value=0,u.upY.value=1,u.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*a,l,.3),this.courtSend.gain.setTargetAtTime(.25*(1-a),l,.3),this.cicadas.forEach((p,c)=>{const d=Math.max(0,Math.sin(s*(.09+c*.013)+c*2.1));p.g.gain.setTargetAtTime(.05*d*d*(1-.6*a),l,.5)});const h=Math.hypot(t-this.pool[0],n-this.pool[1]);this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-h/14),l,.4),l>this.nextSwift&&(a<.5&&this.swifts(t,n),this.nextSwift=l+10+Math.random()*20)}}ls();const pe=o=>document.getElementById(o);function Tt(o,t){pe("loader-bar").style.width=Math.round(o*100)+"%",pe("loader-text").textContent=t}function e0(o){const t=pe("fatal");t.hidden=!1,t.innerHTML="<div><h2>The pilot cannot start</h2><p>"+o+"</p></div>",pe("loader").hidden=!0}const an=()=>new Promise(o=>requestAnimationFrame(()=>o())),I0=a0[0];function rn(o,t){if(Ce(De[1],o,t)||Ce(De[2],o,t))return"Calle Elena · covered walkway";if(Ce(De[3],o,t))return"Calle Miguel · covered passage";if(o>$.x0&&o<$.x1&&t>$.z0&&t<$.z1)return"North pool";let e="",n=9;for(const r of Oe){const a=ht(r,o,t).d;a<n&&(n=a,e=r.name)}return e}async function cn(){const o=Go();{const P=new URLSearchParams(location.search);P.get("el")&&(wt.el=Number(P.get("el"))),P.get("az")&&(wt.az=Number(P.get("az")))}zt&&document.body.classList.add("touch"),o.hud||document.body.classList.add("nohud");const t=pe("view"),e=new b0(o.time?{time:o.time}:{});o.quality?e.value.quality=o.quality:zt&&!localStorage.getItem("villacana-pilot-settings-v2")&&(e.value.quality=b0.defaultQuality(!0)),(o.cam||!o.hud)&&(e.value.flashlight=!1);let n;try{n=new ts(t,()=>e.value)}catch(P){e0("WebGL 2 is required. "+P.message);return}if(!n.caps.webgl2||!n.caps.halfFloat){e0("This browser lacks WebGL 2 with half-float render targets.");return}n.debug=o.debug;const r=n.renderer,a=new o0,s=new Do(62,16/9,.05,400);a.add(s),Tt(.05,"Lighting the sky");const i=new cs(r);a.add(i.dome);const u=new Co(16777215,1);u.castShadow=!0,a.add(u,u.target),n.sun=u;const l=new Ro(16773596,0,22,.42,.55,1.6);l.position.set(.12,-.18,0),l.target.position.set(0,-.3,-4),s.add(l,l.target);let h=1,p=m0(e.value.time);const c=()=>{p=m0(e.value.time),u.color.copy(p.colour),u.intensity=Q.uSunIntensity.value,n.sunColor.copy(p.colour).multiplyScalar(Q.uSunIntensity.value/7),n.shaftGain=(e.value.time==="golden"?2.6:1)*h,n.flare=e.value.time==="midday"?.5:1,us(u,p.dir,ut[e.value.quality].shadowSize),r.shadowMap.needsUpdate=!0,i.refreshEnvironment(a);const P=Math.max(.1,Math.sin(p.sun.elevation*Math.PI/180)),U=Q.uSunIntensity.value*Math.pow(P,.6)*.42*(1+.9*Q.uSkyWarm.value);Q.uGroundBounce.value.setRGB(p.colour.r*.4*U,p.colour.g*.26*U,p.colour.b*.17*U)},d=ut[e.value.quality];n.setQuality(d);const v=()=>Math.min(window.devicePixelRatio||1,2),F=()=>o.w&&o.h?[o.w,o.h]:[window.innerWidth,window.innerHeight],R=()=>{const[P,U]=F();n.fit(P,U,o.w?1:v()),s.aspect=P/U,s.fov=P<U?78:62,s.updateProjectionMatrix()};R(),c(),Tt(.15,"Building Calle Elena"),await an();const y=await on(a,(P,U)=>Tt(.15+.7*P,U),d);n.setAirBoxes(y.airs),r.shadowMap.needsUpdate=!0;const M=new sn({walkable:y.walkable,groundY:y.groundY}),V=new nn(y.emitters,y.poolCentre),ee=Fo(o.cam),T=(P,U=!0)=>{M.teleport(P.x,P.z,P.yaw,P.pitch,P.y);const ie=P.time??"golden";U&&(n.viewEV=P.ev??0);const be=P.sunEl??NaN,ye=P.sunAz??NaN,Le=U?P.warm??0:Q.uSkyWarm.value,St=!(Object.is(it.el,be)&&Object.is(it.az,ye))||Le!==Q.uSkyWarm.value;if(Q.uSkyWarm.value=Le,U&&(h=P.shafts??1),U&&(it.el=be,it.az=ye),U&&(!o.time&&e.value.time!==ie||St)){o.time||(e.value.time=ie),c();const h0=document.getElementById("s-time");h0&&(h0.value=ie)}const It=pe("compare");It.src="photos-ref/"+P.photo+".jpg"};T(ee??I0,!!ee),M.apply(s,0,0),Tt(.92,"Compiling shaders"),await r.compileAsync(a,s),Tt(1,"Ready"),pe("loader").hidden=!0;let Y=o.autostart||!o.hud?"play":"title",A=!!ee&&(!o.hud||o.autostart)&&!o.hud;const W=new Set,z={move:new Fe,run:!1,crouch:!1,lookDX:0,lookDY:0};let f=!1,m=!1;const b={id:-1,x:0,y:0,cx:0,cy:0},g={id:-1,x:0,y:0};let D=!1,q=0,L=0;const j=.0022,O=pe("hud"),X=pe("panel"),H=pe("title"),ae=P=>{const U=pe("toast");U.textContent=P,U.classList.add("show"),clearTimeout(ae.h),ae.h=window.setTimeout(()=>U.classList.remove("show"),1800)},le=P=>{Y=P,H.hidden=P!=="title",O.hidden=P==="title"||!o.hud,X.hidden=P!=="pause",P!=="play"&&document.pointerLockElement&&document.exitPointerLock()};le(Y);const w=()=>{if(!(zt||!o.hud))try{const P=t.requestPointerLock();P&&typeof P.catch=="function"&&P.catch(()=>{})}catch{}};pe("explore").addEventListener("click",()=>{V.start(),V.setEnabled(e.value.sound),A=!1,le("play"),w()});const x=()=>le("pause");pe("title-gear").addEventListener("click",x),pe("btn-pause").addEventListener("click",x),pe("panel-close").addEventListener("click",()=>le(H.hidden||Y!=="title"?"play":"title")),pe("btn-resume").addEventListener("click",()=>{V.start(),le("play"),w()}),pe("btn-restart").addEventListener("click",()=>{T(I0),le("play"),w(),ae("Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&Y==="play"&&!zt&&le("pause")}),t.addEventListener("click",()=>{Y==="play"&&!document.pointerLockElement&&w()}),window.addEventListener("keydown",P=>{var U,ie;W.add(P.code),P.code==="Escape"&&(Y==="pause"?(le("play"),w()):Y==="play"&&le("pause")),Y==="play"&&(P.code==="KeyF"&&!P.shiftKey&&(e.set("flashlight",!e.value.flashlight),ae(e.value.flashlight?"Torch on":"Torch off")),P.code==="KeyF"&&P.shiftKey&&((ie=(U=document.documentElement).requestFullscreen)==null||ie.call(U)),P.code==="KeyG"&&(e.set("bounce",!e.value.bounce),ae(e.value.bounce?"Bounced light on":"Bounced light off")),P.code==="KeyC"&&(f=!f),P.code==="KeyP"&&we())}),window.addEventListener("keyup",P=>W.delete(P.code)),window.addEventListener("blur",()=>W.clear()),document.addEventListener("mousemove",P=>{Y==="play"&&(document.pointerLockElement===t?(z.lookDX+=P.movementX*j,z.lookDY+=P.movementY*j):D&&(z.lookDX+=(P.clientX-q)*j*1.4,z.lookDY+=(P.clientY-L)*j*1.4,q=P.clientX,L=P.clientY))}),t.addEventListener("mousedown",P=>{D=!0,q=P.clientX,L=P.clientY}),window.addEventListener("mouseup",()=>D=!1);const k=pe("stick"),C=k.querySelector("i");k.addEventListener("touchstart",P=>{const U=P.changedTouches[0],ie=k.getBoundingClientRect();b.id=U.identifier,b.cx=ie.left+ie.width/2,b.cy=ie.top+ie.height/2,b.x=(U.clientX-b.cx)/(ie.width/2),b.y=(U.clientY-b.cy)/(ie.height/2),P.preventDefault()},{passive:!1});const G=P=>{for(const U of Array.from(P.changedTouches))if(U.identifier===b.id){const ie=k.getBoundingClientRect();let be=(U.clientX-b.cx)/(ie.width/2),ye=(U.clientY-b.cy)/(ie.height/2);const Le=Math.hypot(be,ye);Le>1&&(be/=Le,ye/=Le),b.x=be,b.y=ye,C.style.transform="translate("+be*34+"px,"+ye*34+"px)"}else U.identifier===g.id&&(z.lookDX+=(U.clientX-g.x)*.0048,z.lookDY+=(U.clientY-g.y)*.0048,g.x=U.clientX,g.y=U.clientY);P.preventDefault()},N=P=>{for(const U of Array.from(P.changedTouches))U.identifier===b.id&&(b.id=-1,b.x=b.y=0,C.style.transform=""),U.identifier===g.id&&(g.id=-1)};t.addEventListener("touchstart",P=>{if(Y!=="play")return;const U=P.changedTouches[0];g.id<0&&(g.id=U.identifier,g.x=U.clientX,g.y=U.clientY),P.preventDefault()},{passive:!1}),window.addEventListener("touchmove",G,{passive:!1}),window.addEventListener("touchend",N),window.addEventListener("touchcancel",N),pe("btn-crouch").addEventListener("click",()=>f=!f),pe("btn-run").addEventListener("click",()=>{m=!m,pe("btn-run").classList.toggle("on",m)}),pe("btn-torch").addEventListener("click",()=>e.set("flashlight",!e.value.flashlight));const _=[["exposure",P=>(P>=0?"+":"")+P.toFixed(1)+" EV"],["bodycam",P=>Math.round(P*100)+"%"],["motion",P=>Math.round(P*100)+"%"],["sharpness",P=>Math.round(P*100)+"%"]];for(const[P,U]of _){const ie=pe("s-"+P),be=pe("o-"+P);ie.value=String(e.value[P]),be.textContent=U(Number(ie.value)),ie.addEventListener("input",()=>{e.set(P,Number(ie.value)),be.textContent=U(Number(ie.value))})}const I=pe("s-quality"),J=()=>I.querySelectorAll("button").forEach(P=>P.classList.toggle("on",P.dataset.q===e.value.quality));J(),I.querySelectorAll("button").forEach(P=>P.addEventListener("click",()=>{const U=P.dataset.q;e.set("quality",U),n.setQuality(ut[U]),R(),c(),J(),ae(ut[U].label)}));const B=pe("s-time");B.value=e.value.time,B.addEventListener("change",()=>{e.set("time",B.value),c()});const K=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[P,U]of K){const ie=pe(P);ie.checked=!!e.value[U],ie.addEventListener("change",()=>e.set(U,ie.checked))}e.on((P,U)=>{for(const[ie,be]of K)be===U&&(pe(ie).checked=!!P[be]);U==="sound"&&V.setEnabled(P.sound)});const re=pe("photo-views");for(const P of a0){const U=document.createElement("button");U.innerHTML="<b>"+P.id+"</b>"+P.label,U.title=P.note+" ("+P.photo+")",U.addEventListener("click",()=>{T(P),le("play"),w()}),re.appendChild(U)}const ce=pe("t-compare");ce.addEventListener("change",()=>pe("compare").hidden=!ce.checked);const we=()=>{n.render(a,s,{time:performance.now()/1e3,dt:1/60});const P=t.toDataURL("image/jpeg",.92),U=document.createElement("a"),ie=new Date,be=ye=>String(ye).padStart(2,"0");U.download="villacana-"+ie.getFullYear()+"-"+be(ie.getMonth()+1)+"-"+be(ie.getDate())+"T"+be(ie.getHours())+"-"+be(ie.getMinutes())+"-"+be(ie.getSeconds())+".jpg",U.href=P,U.click(),ae("Still saved")};pe("btn-save").addEventListener("click",we),window.addEventListener("resize",R);let fe=performance.now(),xe=0,Pe=0,Re=0,Ge=0,_e="",st=0;const pt={camera:s,pipeline:n,scene:a,store:e,world:y,player:M,frames:0,fps:0,openPanel:x,goHero:T};window.__pilot=pt;const yt=P=>{const U=Math.min(.1,(P-fe)/1e3);fe=P;const ie=P/1e3;Q.uTime.value=ie;const be=e.value;if(Q.uBounce.value+=((be.bounce?1:0)-Q.uBounce.value)*Math.min(1,U*6),l.intensity=be.flashlight?14:0,Y==="play"&&!A){const ye=Le=>W.has(Le)?1:0;z.move.set(ye("KeyD")-ye("KeyA")+b.x,ye("KeyW")+ye("ArrowUp")-ye("KeyS")-ye("ArrowDown")-b.y),z.lookDX+=(ye("ArrowRight")-ye("ArrowLeft"))*U*1.8,z.run=W.has("ShiftLeft")||W.has("ShiftRight")||m||Math.hypot(b.x,b.y)>.95,z.crouch=f,M.update(U,z,be.motion)}else Y==="title"&&(z.lookDX=Math.sin(ie*.15)*6e-4,z.lookDY=0,z.move.set(0,0),M.update(U,z,be.motion));if(z.lookDX=0,z.lookDY=0,M.apply(s,A?0:be.motion,ie),i.follow(s),V.update(s.position.x,s.position.y,s.position.z,M.yaw,y.coverAt(M.x,M.z),ie),Y==="play"&&o.hud){const ye=rn(M.x,M.z);ye!==_e&&(_e=ye,st=ie,pe("place").textContent=ye),pe("place").style.opacity=ie-st<3.5?"1":"0"}y.motes.group.visible=be.shafts,y.motes.bind(u,n.height/(2*Math.tan(s.fov*Math.PI/360))),n.render(a,s,{time:ie,dt:U}),xe++,Ge++,Re+=U,Re>1&&(Pe=Ge/Re,Ge=0,Re=0),pt.frames=xe,pt.fps=Math.round(Pe),requestAnimationFrame(yt)};M.onStep=P=>V.step(y.surfaceAt(M.x,M.z),P,z.crouch),requestAnimationFrame(yt)}cn().catch(o=>e0(String(o&&o.message?o.message:o)));
