var Do=Object.defineProperty;var Ro=(o,t,e)=>t in o?Do(o,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[t]=e;var G=(o,t,e)=>Ro(o,typeof t!="symbol"?t+"":t,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{V as at,C as le,a as ye,D as qo,R as C0,H as p0,B as lt,F as Ge,O as Eo,S as D0,M as Te,b as R0,W as po,L as h0,c as Xe,d as rt,U as b0,e as Go,f as Lo,N as Fo,g as _o,P as No,h as Io,i as Uo,I as vo,j as Vo,k as Wo,l as jo,m as Bo,n as _0,o as Oo,p as Ho,q as Ut,r as Yo,s as mo,t as go,G as Vt,u as y0,v as f0,w as Xo,x as mt,Q as wo,E as Ko,y as i0,z as c0,A as xo,J as Zo,T as Qo,K as $o,X as Jo,Y as bo,Z as es,_ as ts,$ as N0,a0 as os,a1 as ss,a2 as as,a3 as ns,a4 as rs,a5 as is,a6 as cs}from"./three.module-DPlpHfPv.js";import{n as gt,w as Ye,g as At,a as et,i as I0,b as U0}from"./elena_north-Wqf1o5Ac.js";import{c as St,l as ls,d as Zt}from"./junction_lawns-CoxFJAfb.js";const st={x0:-186,x1:-130,z0:14,z1:88},Qt={x0:-250,x1:-100,z0:-20,z1:140},us=36.4552,hs=-5.05,q0=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.51,z:69.21,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: clover pool, glass fence, sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"}];function fs(o){if(!o)return null;const t=o.toUpperCase();return q0.find(e=>e.id===t)??null}const Rt={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},$t={grain:.019,halo:.032,fringe:0,distort:.103},V0={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function ds(){const o=new URLSearchParams(location.search),t=o.get("q"),e=o.get("t"),a=r=>{const n=o.get(r);return n?Number(n):null};return{cam:o.get("cam"),hud:o.get("hud")!=="0",quality:t&&t in Rt?t:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:o.get("autostart")==="1"||o.has("cam"),w:a("w"),h:a("h"),debug:o.get("debug")}}const Wt=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function Jt(){const o=new qo(new Uint16Array(4),1,1,1);return o.format=C0,o.type=p0,o.needsUpdate=!0,o}const ie={uTime:{value:0},uSunDir:{value:new ye(0,1,0)},uSunColor:{value:new le(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new le(.8,.6,.4)},uSkyZenith:{value:new le(.1,.2,.4)},uSkyMid:{value:new le(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new le(1,.5,.2)},uSkyGround:{value:new le(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:Jt()},uProbeB:{value:Jt()},uProbeC:{value:Jt()},uProbeD:{value:Jt()},uProbeOrigin:{value:new ye(0,0,0)},uProbeSize:{value:new ye(1,1,1)},uProbeOn:{value:0},uPcss:{value:new at(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new at(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new at(0,0,-100,1))},uGroundBounce:{value:new le(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new at(0,0,0,0))},uSkyWarm:{value:0}},E0=new lt;E0.setAttribute("position",new Ge([-1,-1,0,3,-1,0,-1,3,0],3));E0.setAttribute("uv",new Ge([0,0,2,0,0,2],2));const ps="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Kt=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,vs=new Eo(-1,1,1,-1,0,1),yo=new D0,G0=new Te(E0,void 0);G0.frustumCulled=!1;yo.add(G0);function it(o,t,e={}){return new R0({vertexShader:ps,fragmentShader:o,uniforms:t,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function ct(o,t,e){G0.material=t,o.setRenderTarget(e),o.render(yo,vs)}function dt(o,t,e={}){return new po(Math.max(1,Math.floor(o)),Math.max(1,Math.floor(t)),{type:p0,format:C0,minFilter:h0,magFilter:h0,depthBuffer:!1,generateMipmaps:!1,...e})}const ms=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${Kt}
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
}`,gs=`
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
}`;class ws{constructor(t,e){G(this,"rt");G(this,"tmp");G(this,"gtao");G(this,"blur");G(this,"frame",0);this.rt=dt(t,e,{type:b0}),this.tmp=dt(t,e,{type:b0}),this.gtao=it(ms,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new rt},uProj:{value:new rt},uRes:{value:new Xe(t,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=it(gs,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new Xe(1/t,1/e)},uProjInv:{value:new rt}})}resize(t,e){this.rt.setSize(t,e),this.tmp.setSize(t,e),this.gtao.uniforms.uRes.value.set(t,e),this.blur.uniforms.uTexel.value.set(1/t,1/e)}render(t,e,a,r){const n=this.gtao.uniforms;n.tDepth.value=a,n.tG.value=r,n.uProjInv.value.copy(e.projectionMatrixInverse),n.uProj.value.copy(e.projectionMatrix),n.uFrame.value=this.frame++%16,ct(t,this.gtao,this.tmp);const s=this.blur.uniforms;s.tAO.value=this.tmp.texture,s.tDepth.value=a,s.uProjInv.value.copy(e.projectionMatrixInverse),ct(t,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const xs=`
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
}`,bs=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class ys{constructor(t,e){G(this,"down",[]);G(this,"up",[]);G(this,"downMat");G(this,"upMat");G(this,"levels",5);this.downMat=it(xs,{tSrc:{value:null},uTexel:{value:new Xe},uClamp:{value:40}}),this.upMat=it(bs,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new Xe},uMix:{value:.9}}),this.build(t,e)}build(t,e){for(const a of[...this.down,...this.up])a.dispose();this.down=[],this.up=[];for(let a=0;a<this.levels;a++){const r=Math.pow(2,a+1);this.down.push(dt(t/r,e/r)),this.up.push(dt(t/r,e/r))}}resize(t,e){this.build(t,e)}get output(){return this.up[0].texture}render(t,e,a,r){let n=e,s=a,i=r;for(let h=0;h<this.levels;h++)this.downMat.uniforms.tSrc.value=n,this.downMat.uniforms.uTexel.value.set(1/s,1/i),ct(t,this.downMat,this.down[h]),n=this.down[h].texture,s=this.down[h].width,i=this.down[h].height;let c=this.down[this.levels-1].texture,l=this.down[this.levels-1].width,u=this.down[this.levels-1].height;for(let h=this.levels-1;h>=0;h--)this.upMat.uniforms.tLow.value=c,this.upMat.uniforms.tHigh.value=this.down[h].texture,this.upMat.uniforms.uTexel.value.set(1/l,1/u),this.upMat.uniforms.uMix.value=h===this.levels-1?0:.85,ct(t,this.upMat,this.up[h]),c=this.up[h].texture,l=this.up[h].width,u=this.up[h].height}dispose(){for(const t of[...this.down,...this.up])t.dispose()}}const Ss=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${Kt}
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
}`,zs=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${Kt}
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
}`,Ms=`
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
}`;class ks{constructor(t,e){G(this,"merged");G(this,"ldr");G(this,"fxaa");G(this,"merge");G(this,"comp");this.merged=dt(t,e,{generateMipmaps:!0,minFilter:Go}),this.ldr=dt(t,e,{type:b0}),this.fxaa=it(Ms,{tSrc:{value:null},uRes:{value:new Xe(t,e)}}),this.merge=it(Ss,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new Xe(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new at(0,0,0,0)},uGRes:{value:new Xe(t,e)}}),this.comp=it(zs,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new Xe(t,e)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:$t.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:$t.halo},uFringe:{value:$t.fringe},uDistort:{value:$t.distort},uAutoExp:{value:1},uSunUV:{value:new ye},uSunCol:{value:new le},uFlare:{value:1},uGlare:{value:new ye},uWarm:ie.uSkyWarm})}resize(t,e){this.merged.setSize(t,e),this.ldr.setSize(t,e),this.comp.uniforms.uRes.value.set(t,e),this.fxaa.uniforms.uRes.value.set(t,e),this.merge.uniforms.uGRes.value.set(t,e)}setHaze(t,e,a,r){this.merge.uniforms.uHazeCol.value.set(t,e,a,r)}mergeInputs(t,e,a,r,n,s,i,c,l){const u=this.merge.uniforms;u.tDepth.value=i??null,c&&(u.uNear.value=c.near,u.uFar.value=c.far),l&&u.uShaftRes.value.copy(l),u.tColor.value=e,u.tG.value=a,u.tAO.value=r,u.tShaft.value=n,u.tSSR.value=s,u.uAO.value=r?1:0,u.uShaft.value=n?1:0,u.uSSR.value=s?1:0,ct(t,this.merge,this.merged)}finish(t,e,a,r,n){const s=this.comp.uniforms;s.uSunUV.value.copy(n.sunUV),s.uSunCol.value.copy(n.sunCol),s.uFlare.value=n.flare,n.glare?s.uGlare.value.copy(n.glare):s.uGlare.value.set(0,0,0),s.tHdr.value=e,s.tBloom.value=a,s.tExp.value=r,s.tG.value=n.gbuf,s.uEV.value=n.ev,s.uBodycam.value=n.bodycam,s.uSharp.value=n.sharp,s.uGrain.value=n.grain,s.uTime.value=n.time,s.uTone.value=n.tone,s.uAutoExp.value=n.auto?1:0,ct(t,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,ct(t,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const Ps=`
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
}`;class Ts{constructor(){G(this,"a",dt(1,1));G(this,"b",dt(1,1));G(this,"mat");G(this,"first",1);this.mat=it(Ps,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new Xe(1,1)}})}get texture(){return this.a.texture}render(t,e,a,r,n,s){const i=this.mat.uniforms;i.tColor.value=e,i.tG.value=s,i.tPrev.value=this.a.texture,i.uDt.value=Math.min(n,.1),i.uFirst.value=this.first,i.uSize.value.set(a,r),this.first=0,ct(t,this.mat,this.b);const c=this.a;this.a=this.b,this.b=c}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const As=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[4]; uniform vec4 uAirB[4]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${Kt}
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
}`;class Cs{constructor(t,e,a,r){G(this,"rt");G(this,"mat");G(this,"frame",0);G(this,"invVP",new rt);this.rt=dt(t,e);const n=[0,1,2,3].map(()=>new at),s=[0,1,2,3].map(()=>new at);r.slice(0,4).forEach((i,c)=>{n[c].set(i.cx,i.cz,i.halfLen,i.halfWidth),s[c].set(i.ax,i.az,i.density,i.height)}),this.mat=it(As,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new rt},uCam:{value:new ye},uSunDir:{value:new ye},uSunColor:{value:new le},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:n},uAirB:{value:s}},{STEPS:String(a)})}setSteps(t){this.mat.defines.STEPS=String(t),this.mat.needsUpdate=!0}resize(t,e){this.rt.setSize(t,e)}render(t,e,a,r,n,s){const i=r.shadow.map;if(!i)return!1;const c=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),c.tDepth.value=a,c.tShadow.value=i.texture,c.uShadowMat.value.copy(r.shadow.matrix),c.uCam.value.copy(e.position),c.uSunDir.value.copy(r.position).sub(r.target.position).normalize(),c.uSunColor.value.copy(n),c.uFrame.value=this.frame++%32,c.uTime.value=performance.now()/1e3,c.uNear.value=e.near,c.uFar.value=e.far,c.uGain.value=s,c.uBias.value=Math.abs(r.shadow.bias)*1.5+2e-4,ct(t,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const Ds=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${Kt}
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
}`;class Rs{constructor(t,e,a){G(this,"rt");G(this,"mat");G(this,"frame",0);this.rt=dt(t,e),this.mat=it(Ds,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new rt},uProjInv:{value:new rt},uFrame:{value:0}},{SSR_STEPS:String(a)})}resize(t,e){this.rt.setSize(t,e)}render(t,e,a,r,n){const s=this.mat.uniforms;s.tColor.value=a,s.tDepth.value=r,s.tG.value=n,s.uProj.value.copy(e.projectionMatrix),s.uProjInv.value.copy(e.projectionMatrixInverse),s.uFrame.value=this.frame++%16,ct(t,this.mat,this.rt)}dispose(){this.rt.dispose()}}const qs=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class Es{constructor(t,e){G(this,"renderer");G(this,"sceneRT");G(this,"width",2);G(this,"height",2);G(this,"preset",Rt.balanced);G(this,"caps");G(this,"ao",null);G(this,"shafts",null);G(this,"ssr",null);G(this,"bloom");G(this,"exposure",new Ts);G(this,"comp");G(this,"debugMat",it(qs,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));G(this,"airs",[]);G(this,"sun",null);G(this,"sunColor",new le(1,1,1));G(this,"shaftGain",1);G(this,"flare",1);G(this,"glareWorld",null);G(this,"glareAmt",0);G(this,"glareV",new ye);G(this,"hazeDensity",.03);G(this,"hazeScale",1.1);G(this,"preRender",[]);G(this,"debug",null);G(this,"fixedExposure",null);G(this,"viewEV",0);G(this,"sunUV",new ye);G(this,"sunTmp",new ye);G(this,"camera",null);G(this,"shaftResV",new Xe(1,1));this.settings=e;const a=new Lo({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=a,a.toneMapping=Fo,a.outputColorSpace=_o,a.shadowMap.enabled=!0,a.shadowMap.type=No,a.shadowMap.autoUpdate=!1,a.autoClear=!0,a.setClearColor(0,1);const r=a.getContext(),n=typeof WebGL2RenderingContext<"u"&&r instanceof WebGL2RenderingContext;this.caps={webgl2:n,halfFloat:!!r.getExtension("EXT_color_buffer_half_float")||!!r.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:n?r.getParameter(r.MAX_SAMPLES):0}}setMergeHaze(){const t=ie.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,t>0?this.hazeDensity*t:0)}setQuality(t){this.preset=t,this.build()}fit(t,e,a,r=1){let n=t*a,s=e*a;const i=this.preset.maxPixels,c=Math.min(1,Math.sqrt(i/(n*s)))*r;n=Math.max(2,Math.round(n*c)),s=Math.max(2,Math.round(s*c)),!(n===this.width&&s===this.height&&this.sceneRT)&&(this.width=n,this.height=s,this.renderer.setPixelRatio(1),this.renderer.setSize(n,s,!1),this.build())}build(){var l,u,h,d;const t=this.width,e=this.height,a=this.preset,r=Math.min(a.msaa,this.caps.maxSamples);this.caps.msaa=r,(l=this.sceneRT)==null||l.dispose();const n=new Io(t,e);n.type=Uo,this.sceneRT=new po(t,e,{type:p0,format:C0,count:2,samples:r,minFilter:h0,magFilter:h0,depthBuffer:!0,depthTexture:n,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const s=f=>[Math.max(2,Math.round(t*f)),Math.max(2,Math.round(e*f))];if((u=this.ao)==null||u.dispose(),this.ao=null,a.gtao!=="off"){const[f,b]=s(a.gtao==="half"?.5:1);this.ao=new ws(f,b)}(h=this.shafts)==null||h.dispose();const[i,c]=s(a.rayScale);if(this.shafts=new Cs(i,c,a.steps,this.airs),(d=this.ssr)==null||d.dispose(),this.ssr=null,a.ssr!=="off"){const[f,b]=s(a.ssr==="half"?.5:1);this.ssr=new Rs(f,b,a.ssr==="full"?40:28)}this.bloom?this.bloom.resize(t,e):this.bloom=new ys(t,e),this.comp?this.comp.resize(t,e):this.comp=new ks(t,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(t){this.airs=t,this.sceneRT&&this.build()}render(t,e,a){const r=this.renderer,n=this.settings();for(const d of this.preRender)d(r,t,e);this.camera=e,ie.uExpTex.value=this.exposure.texture,r.setRenderTarget(this.sceneRT),r.setClearColor(0,1),r.clear(!0,!0,!0),r.render(t,e);const s=this.sceneRT.depthTexture,i=this.sceneRT.textures[0],c=this.sceneRT.textures[1];let l=null;this.ao&&n.ao&&(this.ao.render(r,e,s,c),l=this.ao.rt.texture);let u=null;this.shafts&&n.shafts&&this.sun&&this.shafts.render(r,e,s,this.sun,this.sunColor,this.shaftGain)&&(u=this.shafts.rt.texture);let h=null;this.ssr&&n.reflections&&(this.ssr.render(r,e,i,s,c),h=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(r,i,c,l,u,h,s,e,this.shaftRes()),this.finishFrom(this.comp.merged.texture,a,n),r.setRenderTarget(null)}finishFrom(t,e,a){const r=this.renderer;if(this.bloom.render(r,t,this.width,this.height),this.exposure.render(r,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const n=this.debugMat.uniforms;let s=t;n.uMode.value=0,this.debug==="ao"&&this.ao?(s=this.ao.rt.texture,n.uMode.value=0):this.debug==="shafts"&&this.shafts?(s=this.shafts.rt.texture,n.uMode.value=2,n.uScale.value=1):this.debug==="g"?(s=this.sceneRT.textures[1],n.uMode.value=2,n.uScale.value=1):this.debug==="depth"?(s=this.sceneRT.depthTexture,n.uMode.value=1):this.debug==="ssr"&&this.ssr?(s=this.ssr.rt.texture,n.uMode.value=2):this.debug==="bloom"?(s=this.bloom.output,n.uMode.value=2,n.uScale.value=1):this.debug==="hdr"&&(s=this.sceneRT.textures[0],n.uMode.value=2,n.uScale.value=.3),n.tSrc.value=s,ct(r,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const n=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),s=n.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new ye(0,0,-1).applyQuaternion(this.camera.quaternion).dot(n)>0&&Math.abs(s.x)<.98&&Math.abs(s.y)<.98&&this.sunUV.set(s.x*.5+.5,s.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const n=this.glareWorld.clone().project(this.camera),s=this.glareWorld.clone().sub(this.camera.position),i=new ye(0,0,-1).applyQuaternion(this.camera.quaternion);s.dot(i)>0&&Math.abs(n.x)<.95&&Math.abs(n.y)<.95&&this.glareV.set(n.x*.5+.5,n.y*.5+.5,this.glareAmt)}this.comp.finish(r,t,this.bloom.output,this.exposure.texture,{glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:a.exposure+this.viewEV,bodycam:a.bodycam,sharp:a.sharpness,grain:a.grain?.019:0,time:e.time,tone:a.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(t,e){const a=this.renderer,r=this.settings();for(const h of this.preRender)h(a,t,e);a.setRenderTarget(this.sceneRT),a.setClearColor(0,1),a.clear(!0,!0,!0),a.render(t,e);const n=this.sceneRT.depthTexture,s=this.sceneRT.textures[0],i=this.sceneRT.textures[1];let c=null;this.ao&&r.ao&&(this.ao.render(a,e,n,i),c=this.ao.rt.texture);let l=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(a,e,n,this.sun,this.sunColor,this.shaftGain)&&(l=this.shafts.rt.texture);let u=null;return this.ssr&&r.reflections&&(this.ssr.render(a,e,s,n,i),u=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(a,s,i,c,l,u,n,e,this.shaftRes()),this.comp.merged.texture}}const ht=Math.PI/180;function Gs(o,t,e){const r=o.getTime()/864e5+24405875e-1-2451545,n=(280.46+.9856474*r)%360,s=(357.528+.9856003*r)%360*ht,i=(n+1.915*Math.sin(s)+.02*Math.sin(2*s))*ht,c=(23.439-4e-7*r)*ht,l=Math.asin(Math.sin(c)*Math.sin(i)),u=Math.atan2(Math.cos(c)*Math.sin(i),Math.cos(i)),d=((280.46061837+360.98564736629*r)%360+e)*ht-u,f=t*ht,b=Math.sin(f)*Math.sin(l)+Math.cos(f)*Math.cos(l)*Math.cos(d),j=Math.asin(b),_=Math.atan2(Math.sin(d),Math.cos(d)*Math.sin(f)-Math.tan(l)*Math.cos(f))+Math.PI;return{elevation:j/ht,azimuth:(_/ht%360+360)%360}}function Ls(o){const t=o.elevation*ht,e=o.azimuth*ht;return[Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t)]}function Fs(o){const t=Math.max(o,1.5),e=1/(Math.sin(t*ht)+.15*Math.pow(t+3.885,-1.253)),r=[.115,.17,.27].map(s=>Math.exp(-s*e)),n=Math.max(...r);return[r[0]/n,r[1]/n,r[2]/n]}const _s={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},Nt={el:NaN,az:NaN},Mt={el:NaN,az:NaN};function W0(o){const t=_s[o],e=Gs(new Date(t.when),us,hs);t.el!==void 0&&t.az!==void 0&&(e.elevation=t.el,e.azimuth=t.az),o==="golden"&&Number.isFinite(Mt.el)&&Number.isFinite(Mt.az)&&(e.elevation=Mt.el,e.azimuth=Mt.az),Number.isFinite(Nt.el)&&(e.elevation=Nt.el),Number.isFinite(Nt.az)&&(e.azimuth=Nt.az);const a=Ls(e),r=new ye(a[0],a[1],a[2]).normalize(),n=Fs(o==="golden"?Math.min(e.elevation,ie.uSkyWarm.value>0?5.5:8.5):e.elevation),s=new le(n[0],n[1],n[2]);return ie.uSunDir.value.copy(r),ie.uSunColor.value.copy(s),ie.uSunIntensity.value=t.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),ie.uSkyHorizon.value.setRGB(...t.horizon),ie.uSkyMid.value.setRGB(...t.mid),ie.uSkyZenith.value.setRGB(...t.zenith),ie.uSkyGlow.value.setRGB(...t.glow),ie.uSkyGround.value.setRGB(...t.ground),{preset:o,sun:e,dir:r,colour:s}}const Ns=`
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
}`,Is=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,j0=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${Ns}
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
}`;function B0(o,t){const e={};o?e.MRT="1":e.ENVCOOL="1",t&&(e.DISC="1",e.MOUNTAINS="1");const a=o?j0:j0.replace("layout(location = 1) out highp vec4 gNormal;","");return new R0({vertexShader:Is,fragmentShader:a,defines:e,uniforms:{uSunDir:ie.uSunDir,uSunColor:ie.uSunColor,uSkyHorizon:ie.uSkyHorizon,uSkyMid:ie.uSkyMid,uSkyGain:o?ie.uSkyGain:{value:1},uExpTex:ie.uExpTex,uSkyZenith:ie.uSkyZenith,uSkyGlow:ie.uSkyGlow,uSkyGround:ie.uSkyGround,uSkyWarm:ie.uSkyWarm,uDisc:{value:60}},side:Bo,depthWrite:!1,depthTest:!1,toneMapped:!1})}class Us{constructor(t){G(this,"dome");G(this,"cubeRT");G(this,"cubeCam");G(this,"capScene",new D0);G(this,"pmrem");G(this,"envRT",null);this.renderer=t;const e=new vo(1,3);this.dome=new Te(e,B0(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const a=new Te(e,B0(!1,!1));a.frustumCulled=!1,this.capScene.add(a),this.cubeRT=new Vo(128,{type:p0,generateMipmaps:!1}),this.cubeCam=new Wo(.1,10,this.cubeRT),this.pmrem=new jo(t)}refreshEnvironment(t){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,t.environment=e.texture}follow(t){this.dome.position.copy(t.position),this.dome.scale.setScalar(100)}}function Vs(){const o=_0.shadowmap_pars_fragment;if(o.includes("PILOT_PCSS"))return;const t=`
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
float getShadowOrig(`;_0.shadowmap_pars_fragment=o.replace("float getShadow(",t)}function Ws(o,t,e){const a=new ye((st.x0+st.x1)/2,2,(st.z0+st.z1)/2);o.target.position.copy(a),o.target.updateMatrixWorld();const r=a.clone().addScaledVector(t,200);o.position.copy(r),o.updateMatrixWorld();const n=o.shadow.camera;n.position.copy(r),n.lookAt(a),n.updateMatrixWorld(!0);const s=n.matrixWorldInverse.copy(n.matrixWorld).invert(),i=[st.x0-3,st.x1+3],c=[st.z0-3,st.z1+3];let l=1/0,u=-1/0,h=1/0,d=-1/0;const f=new ye;for(const De of i)for(const ze of c)for(const ge of[-.5,8])f.set(De,ge,ze).applyMatrix4(s),l=Math.min(l,f.x),u=Math.max(u,f.x),h=Math.min(h,f.y),d=Math.max(d,f.y);let b=1/0,j=-1/0;for(const De of[Qt.x0,Qt.x1])for(const ze of[Qt.z0,Qt.z1])for(const ge of[-1,14])f.set(De,ge,ze).applyMatrix4(s),b=Math.min(b,-f.z),j=Math.max(j,-f.z);n.left=l,n.right=u,n.bottom=h,n.top=d,n.near=Math.max(.5,b-5),n.far=j+5,n.updateProjectionMatrix();const _=u-l,I=d-h,oe=e/Math.max(_,I),ee=Math.min(e,Math.max(256,Math.ceil(_*oe/64)*64)),me=Math.min(e,Math.max(256,Math.ceil(I*oe/64)*64));o.shadow.mapSize.set(ee,me),o.shadow.map&&(o.shadow.map.dispose(),o.shadow.map=null);const C=n.far-n.near,Se=Math.max(_,I)/e;return o.shadow.bias=-.05/C,o.shadow.normalBias=Se*2.6,o.shadow.radius=1,ie.uPcss.value.set(C,Se,2*Math.tan(.265*Math.PI/180),14),{range:C,texelM:Se}}const O0="villacana-pilot-settings-v2";class H0{constructor(t={}){G(this,"value");G(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(O0)??"{}")}catch{}this.value={...V0,...e,...t},this.value.quality in Rt||(this.value.quality=V0.quality)}set(t,e){if(this.value[t]!==e){this.value[t]=e;try{localStorage.setItem(O0,JSON.stringify(this.value))}catch{}for(const a of this.listeners)a(this.value,t)}}on(t){this.listeners.push(t)}static defaultQuality(t){return t?"performance":"balanced"}}const js=`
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
`,Bs=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,Os=`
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
`;function Le(o){const t={color:16777215,roughness:1,metalness:0,...o.params??{}},e=o.physical?new Oo({...t,clearcoat:1}):new Ho(t);return e.shadowSide=Ut,e.onBeforeCompile=a=>{if(a.uniforms.uTime=ie.uTime,a.uniforms.uWind=ie.uWind,a.uniforms.uSunDir=ie.uSunDir,a.uniforms.uSunColor=ie.uSunColor,a.uniforms.uBounce=ie.uBounce,a.uniforms.uProbeOn=ie.uProbeOn,a.uniforms.uProbeA=ie.uProbeA,a.uniforms.uProbeB=ie.uProbeB,a.uniforms.uProbeC=ie.uProbeC,a.uniforms.uProbeD=ie.uProbeD,a.uniforms.uProbeOrigin=ie.uProbeOrigin,a.uniforms.uProbeSize=ie.uProbeSize,a.uniforms.uPcss=ie.uPcss,a.uniforms.uFlash=ie.uFlash,a.uniforms.uCoverA=ie.uCoverA,a.uniforms.uCoverB=ie.uCoverB,a.uniforms.uGroundBounce=ie.uGroundBounce,a.uniforms.uSkyWarm=ie.uSkyWarm,o.uniforms)for(const n of Object.keys(o.uniforms))a.uniforms[n]=o.uniforms[n];a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${Bs}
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
${js}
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
      #endif`),r=r.replace("#include <lights_fragment_maps>",Os),r=r.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${o.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${o.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),r=r.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${o.translucency||o.key==="foliagecore"?" + 2.0":""}, ${o.transparent?"0.0":"g_sunVis"});`),a.fragmentShader=r},e.customProgramCacheKey=()=>o.key,e}function v0(o){let t=0;for(let e=0;e<o.length;e++){const a=o[e],r=o[(e+1)%o.length];t+=a[0]*r[1]-r[0]*a[1]}return t/2}function Dt(o,t,e){let a=!1;for(let r=0,n=e.length-1;r<e.length;n=r++){const s=e[r][0],i=e[r][1],c=e[n][0],l=e[n][1];i>t!=l>t&&o<(c-s)*(t-i)/(l-i)+s&&(a=!a)}return a}function bt(o,t){const e=Math.hypot(t[0],t[1]),a=t[0]/e,r=t[1]/e;return{ox:o[0],oz:o[1],ax:a,az:r,cx:-r,cz:a}}function Je(o,t,e){const a=t-o.ox,r=e-o.oz;return[a*o.ax+r*o.az,a*o.cx+r*o.cz]}function re(o,t,e){return[o.ox+o.ax*t+o.cx*e,o.oz+o.az*t+o.cz*e]}const[m0,Y0]=gt.gateway.points,Ot=bt(gt.lane.from,[gt.lane.to[0]-gt.lane.from[0],gt.lane.to[1]-gt.lane.from[1]]),Ht=bt(m0,[Y0[0]-m0[0],Y0[1]-m0[1]]),So=-Je(Ht,Ot.ox,Ot.oz)[1]/(Ht.cx*Ot.ax+Ht.cz*Ot.az),Fe=bt(re(Ot,So,0),[Ht.cx,Ht.cz]),Oe=bt(St.foot,[St.toward[0]-St.foot[0],St.toward[1]-St.foot[1]]),Re=.6,nt=St.end,kt=St.risers,$e=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[gt.lane.from,gt.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},{id:"elena-south",name:"Calle Elena (south)",pts:[[-153.67,57.81],[-149,65.4]],hw:.75,front:1.9,walk:[0,2.3],kind:1},{id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],[-162.4,86.6]],hw:.85,front:2.3,walk:[0,9.6],kind:2}],Me=bt(Ye.frame.origin,Ye.frame.along),He=Ye.frame.length,xe=Ye.frame.halfWidth,we=Ye.level.rise,Yt=we+2.65,l0=.087,d0=.94,It=.94,L0=Ye.doors.map(o=>{const t=Math.max(o.along,Ye.level.rampLength+It+.26+o.width/2),e=o.width/2+.26+It/2;return{...o,along:t,bays:[t-e,t+e]}});function S0(o,t,e=0){return Math.abs(t)<=xe+d0-e&&L0.some(a=>a.side*t>0&&a.bays.some(r=>Math.abs(r-o)<It/2-e))}const e0=At.points.map(([o,t])=>Je(Me,o,t)),Ee={a0:He,a1:(e0[0][0]+e0[1][0])/2,hw:Math.abs(e0[0][1]-e0[1][1])/2},Hs={a0:-1.6},Ue={a0:Ee.a1,a1:Ee.a1+5,hw:1.7,path:.95},_e=bt([-170.75,68.45],[.3,.954]),We=7.4,Ae=1.45,Ct=Re+2.85,ft=[-177.4,20.15],F0=[[0,0,3.55],[-2.45,0,2.6],[2.45,0,2.6],[0,-2.45,2.6],[0,2.45,2.6]],Lt=-.16,ue={x0:-185,x1:-168.3,z0:10.6,z1:29.4},wt={x0:-183.7,x1:-171,z0:13.6,z1:26.7,gate:[18.9,21.3]};function X0(o){const t=Math.cos(o),e=Math.sin(o);let a=0;for(const[r,n,s]of F0){const i=r*t+n*e,c=r*r+n*n-s*s,l=i*i-c;l>=0&&(a=Math.max(a,i+Math.sqrt(l)))}return a}function Ys(o,t,e=0){const a=o-ft[0],r=t-ft[1];for(const[n,s,i]of F0)if((a-n)**2+(r-s)**2<(i+e)**2)return!0;return!1}const Ve=[{id:"walk-apron",f:Me,a0:Hs.a0,a1:.02,c0:-xe,c1:xe,kind:1,y:0},{id:"walkway",f:Me,a0:0,a1:He,c0:-xe,c1:xe,kind:2,y:we},{id:"walk-court",f:Me,a0:Ee.a0,a1:Ee.a1,c0:-Ee.hw,c1:Ee.hw,kind:2,y:we},{id:"miguel",f:_e,a0:-.6,a1:We,c0:-Ae,c1:Ae,kind:2,y:Re},{id:"junction",f:bt([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:Me,a0:Ue.a0,a1:Ue.a1-.5,c0:-.95,c1:Ue.path,kind:1,y:we}];function Xs(o,t){if(o<0)return 0;const{rampAcross:e,rampLength:a,risers:r}=Ye.level;return t>e[0]?Math.min(1,o/a)*we:we*r.filter(n=>o>=n).length/r.length}function zo(o,t){const[e,a]=Je(Me,o,t);if(e>=0&&e<=He&&Math.abs(a)<=xe)return Xs(e,a);if(S0(e,a))return we+l0;if(e>He&&e<=Ee.a1&&Math.abs(a)<=Ee.hw||e>Ee.a1&&e<=Ue.a1+.3&&Math.abs(a)<=Ue.hw+.3)return we;const[r,n]=Je(Oe,o,t);if(r>0&&Math.abs(n)<2.2)return r>=nt?Re:n>=St.across[0]?Re*kt.filter(c=>r>=c).length/kt.length:Re*r/nt;const[s,i]=Je(_e,o,t);return s>-1&&s<We+1&&Math.abs(i)<2||Pt($e[4],o,t).d<2?Re:0}function Pt(o,t,e){let a={d:1/0,s:0,side:0},r=0;for(let n=0;n+1<o.pts.length;n++){const s=o.pts[n],i=o.pts[n+1],c=i[0]-s[0],l=i[1]-s[1],u=Math.hypot(c,l);let h=((t-s[0])*c+(e-s[1])*l)/(u*u);h=Math.max(0,Math.min(1,h));const d=s[0]+c*h,f=s[1]+l*h,b=Math.hypot(t-d,e-f);b<a.d&&(a={d:b,s:r+h*u,side:Math.sign(c*(e-s[1])-l*(t-s[0]))}),r+=u}return a}function Be(o,t,e,a=0){const[r,n]=Je(o.f,t,e);return r>=o.a0-a&&r<=o.a1+a&&n>=o.c0-a&&n<=o.c1+a}function zt(o,t,e,a,r){return[re(o,t,a),re(o,e,a),re(o,e,r),re(o,t,r)]}function Ks(o,t){const e=[];for(let a=0;a+1<o.pts.length;a++){const r=o.pts[a],n=o.pts[a+1],s=n[0]-r[0],i=n[1]-r[1],c=Math.hypot(s,i),l=s/c,u=i/c,h=-u*t,d=l*t,f=.02;if(e.push([[r[0]-l*f+h,r[1]-u*f+d],[n[0]+l*f+h,n[1]+u*f+d],[n[0]+l*f-h,n[1]+u*f-d],[r[0]-l*f-h,r[1]-u*f-d]]),a>0){const b=[];for(let j=0;j<16;j++){const _=j/16*Math.PI*2;b.push([r[0]+Math.cos(_)*t,r[1]+Math.sin(_)*t])}e.push(b)}}return e}const Zs=new at(Me.ox,Me.oz,Me.ax,Me.az),Mo=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function K0(o=new le(1,1,1),t="stucco"){return Le({key:t,uniforms:{uTint:{value:o},uWalkF:{value:Zs},uStains:ie.uStains},surface:Mo+`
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
}`})}function Qs(){return Le({key:"painted",surface:Mo+`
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
}`})}const ko=`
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
`;function $s(o){return Le({key:"ground",physical:!0,uniforms:o,surface:ko+`
uniform vec4 uLaneA[12]; uniform vec4 uLaneB[12];
uniform vec4 uGateway;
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
  for (int i = 0; i < 12; i++) {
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
  // Beyond the gate the lane becomes a band of broken limestone in lawn.
  vec2 gDelta = p-uGateway.xy;
  float garden = dot(gDelta,uGateway.zw);
  if (garden < -0.14 && p.y > 9.4 && p.x < -156.0 && p.x > uFence.y+0.8) {
    float link = length(p-vec2(-165.05,clamp(p.y,9.4,19.0)));
    kind = (clayEdge < 0.36 || link < 0.66 || (p.x > -165.0 && p.y < 16.0)) ? 5.0 : 4.0;
    edgeD = max(0.0,0.36-clayEdge);
  }
  vec2 riseStart = p-uLaneA[4].xy;
  vec2 uphill = normalize(uLaneA[4].zw-uLaneA[4].xy);
  vec2 verge = vec2(dot(riseStart,uphill),dot(riseStart,vec2(-uphill.y,uphill.x)));
  if(kind==0.0 && verge.x > -0.8 && verge.x < 4.2 && verge.y < -0.7 && verge.y > -3.0) kind=4.0;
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
}`})}function Js(o="terracotta"){return Le({key:o,surface:ko+`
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
}`})}function ea(){return Le({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function ta(){return Le({key:"roof",surface:`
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
}`})}function t0(o=new le(.28,.14,.07),t="timber"){return Le({key:t,physical:!0,uniforms:{uTone:{value:o}},surface:`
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
}`})}function Z0(o,t){return Le({key:t,uniforms:{uIron:{value:o}},surface:`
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
}`})}function oa(){return Le({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function sa(){const o=Le({key:"fenceglass",transparent:!0,surface:`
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
}`});return o.transparent=!0,o.depthWrite=!1,o.side=Ut,o}function aa(){const o=Le({key:"awning",surface:`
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
}`});return o.side=Ut,o}function g0(o="leaves",t=.55){const e=Le({key:o,translucency:!0,uniforms:{uLeafRough:{value:t}},vertexBegin:`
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
}`});return e.side=Ut,e}function Q0(o=new le(.2,.15,.11),t="bark"){return Le({key:t,uniforms:{uBark:{value:o}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function na(){return Le({key:"pot",surface:`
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
}`})}function z0(o=null,t=new le(.78,.78,.74),e="ceramic"){return Le({key:e,physical:!0,params:o?{map:o}:{},uniforms:{uCer:{value:t}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function ra(){return Le({key:"coping",surface:`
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
}`})}function ia(){return Le({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function ca(){return Le({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function la(){return Le({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function ua(){return Le({key:"water",physical:!0,surface:`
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
}`})}function ha(){return Le({key:"pooltile",physical:!0,surface:`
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
}`})}function $0(o=6){return Le({key:"lanternglass",uniforms:{uGlow:{value:o}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function fa(){const o=Le({key:"lanternpane",transparent:!0,surface:`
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
}`});return o.transparent=!0,o.depthWrite=!1,o.side=Ut,o}function Tt(o,t){return Le({key:t,uniforms:{uCloth:{value:o}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function da(){return Le({key:"coir",surface:`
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
}`})}function pa(){return Le({key:"soilmound",surface:`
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
}`})}class Ce{constructor(){G(this,"pos",[]);G(this,"nor",[]);G(this,"uv",[]);G(this,"idx",[]);G(this,"seeds",[]);G(this,"seed",0);G(this,"extra",{});G(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(t,e){this.extra[t]||(this.extra[t]=new Array(this.vertexCount*e).fill(0),this.extraSize[t]=e)}vertex(t,e,a,r,n){const s=this.vertexCount;this.pos.push(t[0],t[1],t[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(a,r),this.seeds.push(this.seed);for(const i of Object.keys(this.extra)){const c=this.extraSize[i],l=n&&n[i]?n[i]:new Array(c).fill(0);for(let u=0;u<c;u++)this.extra[i].push(l[u])}return s}tri(t,e,a){this.idx.push(t,e,a)}quad(t,e,a,r,n=0,s=0,i){const c=J0(t,e,r),l=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),u=Math.hypot(r[0]-t[0],r[1]-t[1],r[2]-t[2]),h=this.vertex(t,c,n,s,i),d=this.vertex(e,c,n+l,s,i),f=this.vertex(a,c,n+l,s+u,i),b=this.vertex(r,c,n,s+u,i);this.tri(h,d,f),this.tri(h,f,b)}quadUV(t,e,a,r,n,s,i,c){const l=J0(t,e,r),u=this.vertex(t,l,n[0],n[1]),h=this.vertex(e,l,s[0],s[1]),d=this.vertex(a,l,i[0],i[1]),f=this.vertex(r,l,c[0],c[1]);this.tri(u,h,d),this.tri(u,d,f)}box(t,e,a,r,n,s){this.quad([t,e,s],[r,e,s],[r,n,s],[t,n,s],t,e),this.quad([r,e,a],[t,e,a],[t,n,a],[r,n,a],-r,e),this.quad([r,e,s],[r,e,a],[r,n,a],[r,n,s],s,e),this.quad([t,e,a],[t,e,s],[t,n,s],[t,n,a],-a,e),this.quad([t,n,s],[r,n,s],[r,n,a],[t,n,a],t,-s),this.quad([t,e,a],[r,e,a],[r,e,s],[t,e,s],t,a)}obox(t,e,a,r,n,s,i,c){const l=-r,u=a,h=n/2,d=s/2,f=(ee,me)=>[t+a*ee+l*me,e+r*ee+u*me],b=f(-h,-d),j=f(h,-d),_=f(h,d),I=f(-h,d),oe=(ee,me)=>this.quad([ee[0],i,ee[1]],[me[0],i,me[1]],[me[0],c,me[1]],[ee[0],c,ee[1]],0,i);oe(j,b),oe(_,j),oe(I,_),oe(b,I),this.quad([b[0],c,b[1]],[I[0],c,I[1]],[_[0],c,_[1]],[j[0],c,j[1]],0,0)}horizontal(t,e,a=!0,r,n=[]){const s=[...t];for(const d of n)s.push(...d);const i=t.map(d=>new Xe(d[0],d[1])),c=n.map(d=>d.map(f=>new Xe(f[0],f[1]))),l=Yo.triangulateShape(i,c),u=a?[0,1,0]:[0,-1,0],h=this.vertexCount;for(const d of s){const f=r?r(d[0],d[1]):[d[0],d[1]];this.vertex([d[0],e,d[1]],u,f[0],f[1])}for(const d of l){const f=s[d[0]],b=s[d[1]],j=s[d[2]];(b[0]-f[0])*(j[1]-f[1])-(b[1]-f[1])*(j[0]-f[0])<0===a?this.tri(h+d[0],h+d[1],h+d[2]):this.tri(h+d[0],h+d[2],h+d[1])}}merge(t){const e=this.vertexCount;this.pos.push(...t.pos),this.nor.push(...t.nor),this.uv.push(...t.uv),this.seeds.push(...t.seeds);for(const a of t.idx)this.idx.push(a+e)}build(){const t=new lt;t.setAttribute("position",new Ge(this.pos,3)),t.setAttribute("normal",new Ge(this.nor,3)),t.setAttribute("uv",new Ge(this.uv,2)),t.setAttribute("aSeed",new Ge(this.seeds,1));for(const e of Object.keys(this.extra))t.setAttribute(e,new Ge(this.extra[e],this.extraSize[e]));return t.setIndex(this.vertexCount>65535?new mo(this.idx,1):new go(this.idx,1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}}function J0(o,t,e){const a=t[0]-o[0],r=t[1]-o[1],n=t[2]-o[2],s=e[0]-o[0],i=e[1]-o[1],c=e[2]-o[2];let l=r*c-n*i,u=n*s-a*c,h=a*i-r*s;const d=Math.hypot(l,u,h)||1;return l/=d,u/=d,h/=d,[l,u,h]}const eo=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}];function je(o){let t=o>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Ft(o){let t=2166136261;for(let e=0;e<o.length;e++)t^=o.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function w(o,t,e){return t+(e-t)*o()}class tt{constructor(t,e,a=!0){G(this,"mats",[]);G(this,"cols",[]);this.geo=t,this.mat=e,this.cast=a}add(t,e){this.mats.push(t.clone()),this.cols.push(e.clone())}build(t){if(!this.mats.length)return null;const e=new Xo(this.geo,this.mat,this.mats.length);for(let a=0;a<this.mats.length;a++)e.setMatrixAt(a,this.mats[a]),e.setColorAt(a,this.cols[a]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=t,e.computeBoundingSphere(),e}}function o0(o=.42){const t=[[0,0],[o*.45,.25],[o*.5,.5],[o*.32,.78],[0,1],[-o*.32,.78],[-o*.5,.5],[-o*.45,.25]],e=[],a=[],r=[];for(const[i,c]of t)e.push(i,c,-Math.abs(i)*.35),a.push(i/o+.5,c),r.push(0,0,1);const n=[];for(let i=1;i<t.length-1;i++)n.push(0,i,i+1);const s=new lt;return s.setAttribute("position",new Ge(e,3)),s.setAttribute("normal",new Ge(r,3)),s.setAttribute("uv",new Ge(a,2)),s.setIndex(n),s.computeVertexNormals(),s}function w0(o=.16,t=.5){const e=[[0,0],[o*.5,.12],[o*.48,.45],[o*.28,.78],[0,1],[-o*.28,.78],[-o*.48,.45],[-o*.5,.12]],a=[],r=[];for(const[i,c]of e)a.push(i,c,-Math.abs(i)*t-c*c*.12),r.push(i/o+.5,c);const n=[];for(let i=1;i<e.length-1;i++)n.push(0,i,i+1);const s=new lt;return s.setAttribute("position",new Ge(a,3)),s.setAttribute("uv",new Ge(r,2)),s.setIndex(n),s.computeVertexNormals(),s}function x0(o=3){const t=[],e=[],a=[];for(let n=0;n<o;n++){const s=n/o*Math.PI*2,i=t.length/3,c=[[0,0,0]];for(let l=0;l<=6;l++){const u=(l/6-.5)*1.6,h=1-Math.abs(u)*.3,d=s+u*.55;c.push([Math.cos(d)*h,Math.sin(d)*h,.25+Math.abs(u)*.1])}for(const l of c)t.push(l[0],l[2],l[1]),e.push(.5+l[0]*.5,.5+l[1]*.5);for(let l=1;l<c.length-1;l++)a.push(i,i+l,i+l+1)}const r=new lt;return r.setAttribute("position",new Ge(t,3)),r.setAttribute("uv",new Ge(e,2)),r.setIndex(a),r.computeVertexNormals(),r}function va(o=22,t=.75){const e=[],a=[],r=[],s=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),a.push(.45,0,.55,0,.55,.3,.45,.3),r.push(s,s+1,s+2,s,s+2,s+3);for(let c=0;c<o;c++){const l=(c/(o-1)-.5)*Math.PI*1.25,u=Math.sin(l),h=Math.cos(l),d=.028,f=e.length/3,b=_=>-_*_*.18*(.6+Math.abs(l)),j=4;for(let _=0;_<=j;_++){const I=_/j,oe=I*t,ee=d*(1-I*.6),me=u*oe,C=.55+h*oe,Se=b(I)+Math.abs(u)*.05*I;e.push(me-h*ee,C+u*ee,Se,me+h*ee,C-u*ee,Se-.01),a.push(0,I,1,I)}for(let _=0;_<j;_++){const I=f+_*2;r.push(I,I+1,I+3,I,I+3,I+2)}}const i=new lt;return i.setAttribute("position",new Ge(e,3)),i.setAttribute("uv",new Ge(a,2)),i.setIndex(r),i.computeVertexNormals(),i}function ma(o=2.6,t=34){const e=[],a=[],r=[],n=l=>new ye(0,o*(.42*Math.sin(l*Math.PI*.62)-.3*l*l),-l*o),s=l=>n(Math.min(1,l+.01)).sub(n(Math.max(0,l-.01))).normalize();{const u=e.length/3;for(let h=0;h<=14;h++){const d=h/14,f=n(d),b=.035*(1-d*.8);e.push(f.x-b,f.y+.01,f.z,f.x+b,f.y+.01,f.z),a.push(.45,d,.55,d)}for(let h=0;h<14;h++){const d=u+h*2;r.push(d,d+1,d+3,d,d+3,d+2)}}const i=new ye(0,1,0);for(let l=0;l<t;l++){const u=.1+l/t*.88,h=n(u),d=s(u);for(const f of[-1,1]){const b=(.7*Math.sin(Math.min(1,u*1.05+.08)*Math.PI)+.14)*(.9+.2*((l*7+(f>0?3:0))%5)/5),j=new ye(f*.78,.3-u*.35,0).addScaledVector(d,.5).normalize(),_=e.length/3,I=3;for(let oe=0;oe<=I;oe++){const ee=oe/I,me=h.clone().addScaledVector(j,b*ee).addScaledVector(i,-.22*b*ee*ee),C=.042*(1-ee*.75);e.push(me.x-d.x*C,me.y-d.y*C,me.z-d.z*C,me.x+d.x*C,me.y+d.y*C+.004,me.z+d.z*C),a.push(0,ee,1,ee)}for(let oe=0;oe<I;oe++){const ee=_+oe*2;r.push(ee,ee+1,ee+3,ee,ee+3,ee+2)}}}const c=new lt;return c.setAttribute("position",new Ge(e,3)),c.setAttribute("uv",new Ge(a,2)),c.setIndex(r),c.computeVertexNormals(),c}const to=new rt,oo=new wo,so=new Ko,ao=new ye,no=new ye;function qe(o,t,e,a,r,n,s,i,c){so.set(r,n,s,"YXZ"),oo.setFromEuler(so),ao.set(t,e,a),no.set(i,i,i),to.compose(ao,oo,no),o.add(to,c)}function ot(o,t=0){return t===1?new le(w(o,.04,.075),w(o,.12,.2),w(o,.03,.055)):t===2?new le(w(o,.09,.15),w(o,.18,.27),w(o,.045,.08)):new le(w(o,.05,.11),w(o,.15,.27),w(o,.03,.065))}function s0(o){return new le(w(o,.55,.78),w(o,.015,.05),w(o,.2,.36))}function ga(o,t,e,a,r=[]){const n=new Vt;n.name="foliage";const s=je(20261212),i=new tt(o0(),o.leaves),c=new tt(o0(.55),o.leaves),l=new tt(o0(.7),o.leaves),u=new tt(x0(3),o.bracts),h=new tt(x0(5),o.bracts,!1),d=new tt(va(),o.fronds),f=new tt(ma(),o.fronds),b=new tt(w0(.16),o.fronds),j=new tt(w0(.05,.2),o.leaves,!1),_=[],I=[],oe=new tt(x0(3),o.bracts,!1),ee=new tt(o0(.5),o.bark,!1),me=new tt(w0(.035,.15),o.leaves,!0),C=je(4242),Se=new Ce,De=[],ze=[],ge=[],Q=[],pe=[],ve=Math.max(.3,e),$=(p,v,L,M,q,U,S,P,W=De)=>{const N=Math.hypot(M-p,q-v,U-L),k=new mt(P,S,N,7,1,!0);k.translate(0,N/2,0);const E=new ye(M-p,q-v,U-L).normalize();k.applyQuaternion(new wo().setFromUnitVectors(new ye(0,1,0),E)),k.translate(p,v,L),W.push(k)},x=(p,v,L,M,q)=>{const U=new vo(M,M>.3?2:1),S=U.getAttribute("position");for(let P=0;P<S.count;P++){const W=new ye().fromBufferAttribute(S,P),N=1+.055*Math.sin(18*W.x+13*W.y+22*W.z+p);S.setXYZ(P,W.x*N,W.y*N*q,W.z*N)}U.translate(p,v,L),_.push(U)},A=(p,v,L,M,q,U,S=i,P=.09,W,N=s)=>{x(p,v,L,M*.94,.85);const k=Math.round(q*ve);for(let E=0;E<k;E++){const B=N()*2-1,D=N()*Math.PI*2,T=M*(.79+.14*Math.cbrt(N())),m=Math.sqrt(1-B*B)*Math.cos(D),z=Math.sqrt(1-B*B)*Math.sin(D),H=p+m*T,ne=v+B*T*.85,te=L+z*T;if(!(ne<.02))if(W&&N()<W.frac)qe(W.sc,H,ne,te,N()*6,N()*6,N()*6,W.size*w(N,.7,1.3),W.col());else{const Pe=Math.atan2(m,z);qe(S,H,ne,te,Math.acos(Math.max(-1,Math.min(1,B)))+w(N,-.5,.5),Pe+w(N,-.6,.6),w(N,-.6,.6),P*w(N,.75,1.25),ot(N,U))}}};for(const p of r)A(p.x,p.y,p.z,p.r,Math.round(p.n*1.6),1,i,.092,p.flower==="red"?{col:()=>new le(.72,w(s,.01,.05),.03),frac:.14,sc:h,size:.032}:void 0);const V=je(2202),[Z,J]=re(Me,9.66,-.94);$(Z,we,J,Z,2.43,J,.055,.034);for(let p=0;p<58;p++){const v=w(V,.18,1.95);qe(b,Z,2.43,J,-v,p*2.4,0,w(V,.48,.83),ot(V,2))}for(let p=0;p<16;p++){const[v,L]=re(Me,w(V,10,12.8),w(V,-1,1));A(v,w(V,3.12,3.54),L,w(V,.36,.67),280,2,i,.12,void 0,V)}const ce=je(3164);for(let p=0;p<7;p++){const v=1.45+p*.64,L=-145.1-.5036*v-1.32,M=52.7-.864*v+.77,q=w(ce,.39,.7);$(L,0,M,L,q,M,.095,.073);for(let U=0;U<19;U++)qe(d,L,q,M,-w(ce,.2,1.32),2.4*U+p,0,w(ce,.51,.86),ot(ce,2))}for(const p of[-1,1])for(const v of[1.3,2.2,4.7,5.6,6.5,7.4]){const[L,M]=re(Fe,v,p*.97);for(const q of[-.23,0,.23])for(let U=0;U<32;U++)qe(b,L+q*Fe.ax,.313,M+q*Fe.az,-w(ce,.18,1.35),2.4*U,0,w(ce,.25,.49),ot(ce,2).multiplyScalar(U%4?1:2.4))}const be=ls.trees[0],[fe,se]=be.point;$(fe,0,se,fe,1.55,se,.068,.044),A(fe,1.65,se,.65,820,1,i,.08),Q.push({x:fe,z:se,r:.14});const g=t.beds;for(let p=0;p<g.length;p++){const v=g[p];if(v.width<.3)continue;const L=g[p-1];L&&L.lane===v.lane&&Math.hypot(L.x-v.x,L.z-v.z)<.9;const M=Math.floor(v.s/6.5)+(v.nx>0?100:0),q=je(M*7919+v.lane.length*31)(),U=v.width;{const S=Math.min(.42,U*.55),P=[new le(.85,.8,.72),new le(.75,.22,.42),new le(.45,.3,.75),new le(.9,.55,.08)][Math.floor(je(M*31+7)()*4)];U>.8&&p%3===1&&A(v.x,.45,v.z,Math.min(.5,U*.4),180,0,i,.08),A(v.x,.18,v.z,S,150,0,i,.07,{col:()=>P.clone().multiplyScalar(w(s,.8,1.1)),frac:.16,sc:h,size:.026})}{const S=v.lane==="garden"?we:0,P=-v.nz,W=v.nx;if(p%2===0&&U>.35){const k=new y0(1,12,6,0,Math.PI*2,0,Math.PI/2);k.scale(Math.min(.6,U*.6),.2+.06*C(),.45),k.rotateY(Math.atan2(v.nx,v.nz)),k.translate(v.x,S+.08,v.z),I.push(k);const E=je(p*977+M)();if(E<.5){const B=Math.min(.62,U*.5)*w(C,.85,1.15);A(v.x,S+.14+B*.75,v.z,B,560,0,i,.095,C()<.35?{col:()=>new le(.9,.86,.8),frac:.06,sc:h,size:.02}:void 0,C)}else if(E<.72){const B=E>.56,D=Math.round(120*ve);for(let T=0;T<D;T++){const m=C()*Math.PI*2,z=Math.sqrt(C())*Math.min(.32,U*.4),H=v.x+Math.cos(m)*z,ne=v.z+Math.sin(m)*z,te=w(C,.5,.9)*(1-z*.8),Pe=new le(w(C,.12,.2),w(C,.2,.28),w(C,.12,.18));qe(me,H,S+.1,ne,w(C,-.35,.35)+(z>.2?.2:0),C()*6.3,w(C,-.3,.3),te,Pe),B&&C()<.45&&qe(h,H+w(C,-.03,.03),S+.1+te*.95,ne+w(C,-.03,.03),C()*6,C()*6,C()*6,.022,new le(w(C,.32,.42),w(C,.2,.26),w(C,.62,.78)))}}else{for(let D=0;D<16;D++){const T=D/16*Math.PI*2+C()*.3,m=D<5?w(C,.15,.4):w(C,.6,1.15),z=new le(w(C,.17,.22),w(C,.26,.32),w(C,.22,.27));qe(b,v.x,S+.16,v.z,-m,T,0,w(C,.75,1),z)}Q.push({x:v.x,z:v.z,r:.3})}}const N=Math.round(w(C,2,6)*ve);for(let k=0;k<N;k++){const E=U/2+.16+Math.pow(C(),2)*.4,B=w(C,-.35,.35),D=v.x-v.nx*E+P*B,T=v.z-v.nz*E+W*B;C()<.7?qe(oe,D,S+.004,T,-Math.PI/2+w(C,-.2,.2),C()*6.3,0,w(C,.025,.04),s0(C)):qe(ee,D,S+.006,T,-Math.PI/2+w(C,-.25,.25),C()*6.3,0,w(C,.05,.08),new le(w(C,.45,.6),w(C,.3,.4),w(C,.12,.18)))}}if(q<.2){const S=.75+.35*je(M*13)(),P=new f0(.62,S,Math.min(U,.95)*.9);P.lookAt(new ye(v.nx,0,v.nz)),P.translate(v.x,S/2,v.z),_.push(P);const W=340;for(let N=0;N<W*ve;N++){const k=s(),E=w(s,-.3,.3),B=Math.min(U,.95)*.45,D=k<.35?w(s,-B,B):(k<.7?-1:1)*(B-.002),T=v.x-v.nz*E+v.nx*D,m=v.z+v.nx*E+v.nz*D,z=k<.35?S-.002:w(s,.05,S);qe(c,T,z,m,w(s,-1.5,1.5),s()*6.3,w(s,-1,1),.065*w(s,.8,1.2),ot(s,1))}}else if(q<.62){if(p%2===0){const S=Math.min(.55,U*.55),P=q<.52;A(v.x,S*.95,v.z,S,160,0,i,.07,P?{col:()=>new le(w(s,.3,.4),w(s,.45,.55),w(s,.75,.9)),frac:.22,sc:h,size:.018}:{col:()=>new le(.75,w(s,.02,.06),.04),frac:.08,sc:h,size:.025})}}else if(q<.8){if(p%2===0){const S=Math.round(16*ve);for(let P=0;P<S;P++){const W=s()*Math.PI*2,N=w(s,.3,1.1);qe(l,v.x+w(s,-.2,.2),w(s,.05,.3),v.z+w(s,-.2,.2),-N,W,0,w(s,.22,.38),ot(s,0))}}}else if(q<.88&&p%6===0&&U>.6){for(let S=0;S<3;S++){const P=S/3*Math.PI*2+s(),W=w(s,.38,.5);A(v.x+Math.cos(P)*.22,W*.95+w(s,0,.25),v.z+Math.sin(P)*.22,W,200,0,i,.075,{col:()=>new le(.9,.86,.78),frac:.05,sc:h,size:.02})}Q.push({x:v.x,z:v.z,r:.35})}else A(v.x,.18,v.z,.3,90,0,i,.07)}{((M,q,U,S,P)=>{for(let W=0;W<P*ve;W++){const N=C()*q,E=(C()<.5?-1:1)*(U-.03-Math.pow(C(),3)*.4),B=M.ox+M.ax*N+M.cx*E,D=M.oz+M.az*N+M.cz*E;C()<.62?qe(oe,B,S+.006,D,-Math.PI/2+w(C,-.45,.45),C()*6.3,w(C,-.3,.3),w(C,.04,.065),s0(C).multiplyScalar(w(C,.85,1.25))):qe(ee,B,S+.012,D,-Math.PI/2+w(C,-.6,.6),C()*6.3,w(C,-.6,.6),w(C,.07,.11),new le(w(C,.42,.58),w(C,.28,.38),w(C,.1,.16)))}})(_e,We,Ae,Re,64);const v=je(60613);((M,q,U,S,P,W)=>{for(let N=0;N<W;N++){const k=w(v,q,U),B=(N%2===0?-1:1)*(S-w(v,.28,.8)),D=Math.round(w(v,7,15));for(let T=0;T<D;T++){const m=Math.pow(v(),.7)*w(v,.16,.32),z=v()*Math.PI*2,H=k+Math.cos(z)*m*1.6,ne=Math.max(-S+.22,Math.min(S-.22,B+Math.sin(z)*m)),te=M.ox+M.ax*H+M.cx*ne,Pe=M.oz+M.az*H+M.cz*ne;if(v()<.72)qe(oe,te,P+.006+T*4e-4,Pe,-Math.PI/2+w(v,-.3,.3),v()*6.3,w(v,-.25,.25),w(v,.075,.11),s0(v).multiplyScalar(w(v,1,1.3)));else{const Ne=v()<.5?new le(w(v,.5,.62),w(v,.33,.42),w(v,.1,.15)):new le(w(v,.32,.42),w(v,.2,.26),w(v,.08,.12));qe(ee,te,P+.02,Pe,-Math.PI/2+w(v,-.7,.7),v()*6.3,w(v,-.9,.9),w(v,.11,.16),Ne)}}}})(_e,1,We-.3,Ae,Re,3)}for(const p of t.climbers){const v=p.q[0]-p.p[0],L=p.q[1]-p.p[1],M=Math.hypot(v,L);if(M<1)continue;const q=v/M,U=L/M,S=Math.max(1,Math.floor(M/3.2));for(let P=0;P<S;P++){if(s()>.8&&p.base===void 0)continue;const W=(P+.5)*(M/S)+(p.base===void 0?w(s,-.6,.6):0),N=p.base===void 0?w(s,1.4,2.6):M,k=p.p[0]+q*(p.stemAt??W)+p.n[0]*.12,E=p.p[1]+U*(p.stemAt??W)+p.n[1]*.12;if(a(k,E,.05))continue;const B=0;$(k-p.n[0]*.06,B,E-p.n[1]*.06,k-p.n[0]*.04,p.top*.7,E-p.n[1]*.04,.045,.028);for(let T=0;T<2;T++){const m=w(s,-.5,.5);s(),$(k-p.n[0]*.04,p.top*.45,E-p.n[1]*.04,k+q*m-p.n[0]*.03,p.top-w(s,.3,.6),E+U*m-p.n[1]*.03,.018,.01)}const D=Math.round(N*62*ve);for(let T=0;T<D;T++){const m=w(s,-.5,.5)*N,z=Math.pow(s(),.7),H=p.top+.2-z*(p.base===void 0?Math.min(2.4,p.top*.85):p.top-p.base)*(.55+.45*Math.cos(m*1.4));if(H<.25)continue;const ne=.08+w(s,0,.3)*(1-z*.6)+(H>p.top-.25?w(s,-.35,.05):0),te=w(s,.14,.26),Pe=s(),de=Math.round(w(s,14,26)),Ne=s0(s);Pe<.25&&Ne.setRGB(w(s,.42,.55),w(s,.01,.03),w(s,.08,.14));for(let Ie=0;Ie<de+14;Ie++){const Ke=w(s,-1,1)*te,pt=w(s,-1,.6)*te,Ze=w(s,-.4,1)*te,vt=p.p[0]+q*(W+m+Ke)+p.n[0]*(ne+Ze),yt=H+pt,Gt=p.p[1]+U*(W+m+Ke)+p.n[1]*(ne+Ze);if(!(yt<.15)&&!(a(vt,Gt,-.05)&&yt<2))if(Ie<de){const Co=Ne.clone().multiplyScalar(w(s,.8,1.15));qe(u,vt,yt,Gt,s()*6,s()*6,s()*6,w(s,.045,.07),Co)}else qe(i,vt,yt,Gt,s()*6,s()*6,s()*6,w(s,.08,.12),ot(s,1))}}for(const T of[1.2,2,2.8]){if(p.base!==void 0||T>p.top-.15||T<B+.3)continue;const m=p.p[0]+q*W+p.n[0]*.035,z=p.p[1]+U*W+p.n[1]*.035;Se.obox(m,z,q,U,N+.4,.008,T-.004,T+.004)}pe.push({x:k,z:E,kind:"cicada"})}}const y=(p,v,L,M,q)=>{if(a(p,v,.3))return;const U=je(Math.round(p*1009+v*1709)),S=je(Math.round(v*1777+p*379)),P=new ye(p+w(U,-.14,.14),L*.49,v+w(U,-.14,.14));$(p,0,v,P.x,P.y,P.z,.16,.11);const W=q?6:5;for(let N=0;N<=W;N++){const k=N*2*Math.PI/W+w(U,-.25,.25),E=N===W?0:M*w(U,.36,.52),B=new ye(p+Math.cos(k)*E,L*(N===W?.87:w(U,.65,.78)),v+Math.sin(k)*E);$(P.x,P.y,P.z,B.x,B.y,B.z,.084,.043);for(let D=0;D<6;D++){const T=k+D*2.4,m=M*w(U,.11,.27),z=B.clone().add(new ye(m*Math.cos(T),M*w(U,-.025,.21),m*Math.sin(T)));$(B.x,B.y,B.z,z.x,z.y,z.z,.034,.012);const H=M*w(U,.14,.21);x(z.x,z.y,z.z,H*.82,.84);for(let ne=0;ne<18;ne++){const te=ne*2.4+T,Pe=(ne+.5)/9-1,de=Math.sqrt(1-Pe*Pe),Ne=new ye(Math.cos(te)*de,Pe*.84,Math.sin(te)*de).multiplyScalar(H),Ie=z.clone().addScaledVector(Ne,.53),Ke=z.clone().add(Ne);$(Ie.x,Ie.y,Ie.z,Ke.x,Ke.y,Ke.z,.011,.004);for(let pt=0;pt<Math.ceil(6+6*ve);pt++){const Ze=Ke.clone().lerp(Ie,S()*.42);qe(i,Ze.x,Ze.y,Ze.z,w(S,.55,2.25),Math.PI/2-te+w(S,-1.35,1.35),w(S,-.75,.75),w(S,.1,.18),ot(S,D%3===0?2:0))}}}}Q.push({x:p,z:v,r:.3}),pe.push({x:p,z:v,kind:"cicada"})},F=(p,v,L)=>{const M=p+w(s,-.4,.4),q=v+w(s,-.4,.4);$(p,0,v,M,L,q,.26,.2,ze),$(M,L-.6,q,M,L+.15,q,.3,.34,ze);const U=26;for(let S=0;S<U;S++){const P=S%3===0,W=P?w(s,.35,.75):w(s,-.45,.1),N=S*2.399+s()*.25;qe(f,M,L+(P?.12:0),q,W,N,w(s,-.15,.15),(P?.75:1)*w(s,.9,1.15),ot(s,2))}Q.push({x:p,z:v,r:.35})},R=(p,v,L)=>{$(p,0,v,p,L*.3,v,.12,.1);const M=new mt(.06,.5,L-.7,10,6),q=M.getAttribute("position");for(let S=0;S<q.count;S++){const P=q.getY(S)/(L-.7)+.5,W=Math.sin(Math.min(1,(1-P)*1.25)*Math.PI*.5)*.5+.04,N=Math.atan2(q.getZ(S),q.getX(S)),k=W*(.9+.15*Math.sin(N*5+P*9));q.setXYZ(S,Math.cos(N)*k,q.getY(S),Math.sin(N)*k)}M.computeVertexNormals(),M.translate(p,.7+(L-.7)/2,v),_.push(M);const U=Math.round(1700*ve);for(let S=0;S<U;S++){const P=s(),W=.6+P*(L-.6),N=.55*Math.sin(Math.min(1,(1-P)*1.25)*Math.PI*.5)*(.85+.25*s())+.05,k=s()*Math.PI*2;qe(c,p+Math.cos(k)*N,W,v+Math.sin(k)*N,w(s,-1.2,0),k+Math.PI/2,w(s,-.5,.5),w(s,.13,.18),ot(s,1))}};y(-149.3,37,4.6,2.6,!0),y(-147.2,42.8,4.2,2.4,!0),y(-168.46,11.2,6,3.4,!1),y(-163,15.9,5.2,3,!1),y(-175.35,7,4.4,3,!0),y(-157.2,61.8,4,2.2,!0),y(-139,47,5,3,!1),y(-166.5,79.7,4.2,2.4,!0);for(const[p,v,L]of[[-188.4,75.6,9],[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])F(p,v,L);for(const[p,v,L]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])R(p,v,L);const O=(p,v,L)=>{for(let q=0;q<34;q++){const U=q/34,S=.15+U*1.15,P=new le(w(s,.1,.14),w(s,.2,.25),w(s,.15,.19));qe(b,p,.04,v,-S,q*2.399+s()*.2,0,L*(1.05-U*.45)*w(s,.9,1.1),P)}Q.push({x:p,z:v,r:.35*L+.2})},K=(p,v)=>{for(let L=0;L<12;L++){const M=s()*6.3,q=w(s,.1,.6);$(p,0,v,p+Math.sin(M)*Math.sin(q)*.5,Math.cos(q)*.5,v+Math.cos(M)*Math.sin(q)*.5,.012,.01),qe(b,p+Math.sin(M)*Math.sin(q)*.5,Math.cos(q)*.5,v+Math.cos(M)*Math.sin(q)*.5,-q-.2,M,w(s,-.3,.3),w(s,.5,.75),ot(s,0))}for(let L=0;L<4;L++)qe(h,p+w(s,-.25,.25),w(s,.85,1.1),v+w(s,-.25,.25),0,s()*6,1.4,.06,new le(.8,.28,.03));Q.push({x:p,z:v,r:.4})};F(-169.9,11.6,5.4),F(-169.7,28.4,4.3),K(-178.87,27.6),K(-172.2,28.4),O(-178,28.1,.75),O(-183.1,12.5,.9),O(-169.4,12.2,.7);const X=(p,v,L,M,q,U)=>{const S=Math.hypot(L-p,M-v),P=(L-p)/S,W=(M-v)/S,N=new f0(S,q-.08,U-.1);N.rotateY(-Math.atan2(W,P)),N.translate((p+L)/2,(q-.08)/2,(v+M)/2),_.push(N);const k=Math.round(S*U*260*ve);for(let E=0;E<k;E++){const B=w(s,0,S),D=s();let T=w(s,-.5,.5)*U,m=w(s,.05,q);D<.4?m=q+w(s,-.04,.02):T=(D<.7?-.5:.5)*U+w(s,-.03,.03),qe(c,p+P*B-W*T,m,v+W*B+P*T,w(s,-1.5,1.5),s()*6.3,w(s,-1,1),.07*w(s,.8,1.2),ot(s,1))}for(let E=.3;E<S;E+=.6)Q.push({x:p+P*E,z:v+W*E,r:U*.5+.05})};for(const[p,v,L]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){X(...re(Oe,p,1.23),...re(Oe,v,1.23),L,.59);for(let M=p+.28;M<v;M+=.47){const[q,U]=re(Oe,M,1.11);A(q,L-.1,U,.24,95,0,i,.072,{col:()=>new le(.36,.45,.84),frac:.24,sc:h,size:.043})}}for(const p of[-1,1]){const v=re(Fe,-.3,p*1.6),L=re(Fe,-3.7,p*1.6);X(...v,...L,p>0?1.1:.74,.68)}X(ue.x0+.6,ue.z1-.55,ue.x1-2.2,ue.z1-.55,.85,.7),X(ue.x0+.5,ue.z0+.8,ue.x0+.5,ue.z1-2.6,.95,.7),X(ue.x0+1.2,ue.z0+.5,ue.x1-3,ue.z0+.5,.8,.6);{const p=Math.round(9e3*ve);for(let v=0;v<p;v++){const L=w(s,ue.x0+.9,ue.x1-.3),M=w(s,ue.z0+.9,ue.z1-1);if(L>wt.x0-.9&&L<wt.x1+.9&&M>wt.z0-.9&&M<wt.z1+.9)continue;const q=new le(w(s,.05,.1),w(s,.12,.2),w(s,.025,.045));qe(j,L,0,M,w(s,-.35,.35),s()*6.3,w(s,-.3,.3),w(s,.06,.11),q)}}const ae=[i.build("leaves"),c.build("hedge-leaves"),l.build("big-leaves"),u.build("bougainvillea"),h.build("flowers"),d.build("fan-palms"),f.build("feather-palms"),b.build("blades"),j.build("lawn-tufts"),oe.build("fallen-petals"),ee.build("dry-leaves"),me.build("herbs")];if(Se.vertexCount){const p=new Te(Se.build(),o.ironBlack);p.castShadow=!0,p.receiveShadow=!0,n.add(p)}for(const p of ae)p&&n.add(p);const Y=(p,v,L)=>{if(!p.length)return;const M=qt(p),q=new Te(M,v);q.castShadow=!0,q.receiveShadow=!0,q.name=L,n.add(q)};return Y(De,o.bark,"trunks"),Y(ze,o.palmBark,"palm-trunks"),Y(ge,o.foliageCore,"hedge-cores"),Y(_,o.foliageCore,"foliage-cores"),Y(I,o.soilMound,"soil-mounds"),{group:n,obstacles:Q,emitters:pe}}function qt(o){const t=[],e=[],a=[],r=[];for(const s of o){const i=(s.index,s),c=t.length/3,l=i.getAttribute("position"),u=i.getAttribute("normal"),h=i.getAttribute("uv");for(let d=0;d<l.count;d++)t.push(l.getX(d),l.getY(d),l.getZ(d)),u?e.push(u.getX(d),u.getY(d),u.getZ(d)):e.push(0,1,0),h?a.push(h.getX(d),h.getY(d)):a.push(0,0);if(i.index)for(let d=0;d<i.index.count;d++)r.push(i.index.getX(d)+c);else for(let d=0;d<l.count;d++)r.push(c+d);s.dispose()}const n=new lt;return n.setAttribute("position",new Ge(t,3)),n.setAttribute("normal",new Ge(e,3)),n.setAttribute("uv",new Ge(a,2)),n.setIndex(t.length/3>65535?new mo(r,1):new go(r,1)),n.computeBoundingSphere(),n}let Xt=[],u0=[];function ro(o,t,e,a,r=28){const n=new xo(o.map(([s,i])=>new Xe(s,i)),r);return n.translate(t,e,a),n}function M0(o,t,e=0){for(const a of $e)if(Pt(a,o,t).d<=a.hw+e)return!0;for(const a of Ve)if(Be(a,o,t,e))return!0;return o>ue.x0-e&&o<ue.x1+e&&t>ue.z0-e&&t<ue.z1+e}function wa(){const o=[];for(const e of $e)for(const a of Ks(e,e.front))o.push([ut(a)]);o.push([ut(zt(Me,-2.6,He+.01,-xe-.3,xe+.3))]);for(const{side:e,bays:a}of L0)for(const r of a)o.push([ut(zt(Me,r-It/2-.04,r+It/2+.04,e*(xe+.25),e*(xe+d0+.12)))]);o.push([ut(zt(Me,Ee.a0,Ee.a1,-Ee.hw,Ee.hw))]),o.push([ut(zt(Me,Ue.a0-.01,Ue.a1+.3,-1.7-.32,Ue.hw+.32))]),o.push([ut(zt(_e,-1,We+1.05,-Ae-.3,Ae+.3))]),o.push([ut([[ue.x0,ue.z0],[ue.x1,ue.z0],[ue.x1,ue.z1],[ue.x0,ue.z1]])]);const t=[];for(let e=0;e<20;e++)t.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return o.push([ut(t)]),o}function ut(o){const t=o.map(r=>[r[0],r[1]]),e=t[0],a=t[t.length-1];return(e[0]!==a[0]||e[1]!==a[1])&&t.push([e[0],e[1]]),t}function io(o,t,e){for(const a of o){if(!Dt(t,e,a[0]))continue;let r=!1;for(let n=1;n<a.length;n++)Dt(t,e,a[n])&&(r=!0);if(!r)return!0}return!1}function Et(o){return(t,e,a,r,n,s,i)=>{const c=(e+a)/2,l=(r+n)/2,u=o.p[0]+o.d[0]*c+o.n[0]*l,h=o.p[1]+o.d[1]*c+o.n[1]*l;t.obox(u,h,o.d[0],o.d[1],Math.abs(a-e),Math.abs(n-r),s,i)}}function xa(o,t,e,a,r,n){const s=(f,b)=>[t.p[0]+t.d[0]*f+t.n[0]*b,t.p[1]+t.d[1]*f+t.n[1]*b],i=s(e,.02),c=s(a,.02),l=s(a,n),u=s(e,n),h=r-n*.38;o.awning.quad([i[0],r,i[1]],[u[0],h,u[1]],[l[0],h,l[1]],[c[0],r,c[1]]),o.awning.quad([u[0],h,u[1]],[u[0],h-.2,u[1]],[l[0],h-.2,l[1]],[l[0],h,l[1]]);const d=Et(t);for(const f of[e+.05,a-.05])d(o.ironB,f-.01,f+.01,0,n,h-.02,h)}function ba(o,t,e,a,r){const n=Et(t),s=r/2;xt(o,n,e,.85,a+.1,a+2.15),n(o.timberDark,e-s,e+s,0,.95,a-.12,a);for(const b of[e-s+.1,e,e+s-.1])n(o.timberDark,b-.05,b+.05,0,.85,a-.3,a-.12);n(o.timber,e-s,e+s,.88,.95,a+.95,a+1);for(let b=e-s+.04;b<=e+s-.03;b+=.12)n(o.ironB,b-.009,b+.009,.9,.92,a,a+.95);for(const b of[-1,1]){n(o.timber,e+b*s-.035,e+b*s+.035,0,.95,a+.95,a+1);for(let j=.08;j<.9;j+=.12)n(o.ironB,e+b*s-.009,e+b*s+.009,j-.009,j+.009,a,a+.95)}const i=(b,j)=>[t.p[0]+t.d[0]*b+t.n[0]*j,t.p[1]+t.d[1]*b+t.n[1]*j],c=a+2.55,l=i(e-s-.15,0),u=i(e+s+.15,0),h=i(e+s+.15,1.15),d=i(e-s-.15,1.15),f=Math.hypot(1.15,.42);o.roof.quadUV([d[0],c-.42,d[1]],[h[0],c-.42,h[1]],[u[0],c,u[1]],[l[0],c,l[1]],[0,0],[r+.3,0],[r+.3,f],[0,f]),o.soffit.quad([l[0],c-.05,l[1]],[u[0],c-.05,u[1]],[h[0],c-.46,h[1]],[d[0],c-.46,d[1]]),n(o.terra,e-s-.15,e+s+.15,1.08,1.15,c-.5,c-.42);for(const b of[-1,1])n(o.timberDark,e+b*(s+.05)-.05,e+b*(s+.05)+.05,0,1.05,c-.5,c-.42),n(o.timberDark,e+b*(s+.05)-.04,e+b*(s+.05)+.04,0,.08,c-1.1,c-.42)}function co(o,t,e,a){const r=a-.51,[n,s]=re(t,e,0);for(const i of[-.077,.077])for(const c of[-.077,.077])he(o.ironB,t,e+i-.006,e+i+.006,c-.006,c+.006,r,r+.245);he(o.pane,t,e-.074,e+.074,-.074,.074,r,r+.245),he(o.ironB,t,e-.09,e+.09,-.09,.09,r-.012,r+.01),Xt.push(ro([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],n,r+.245,s)),Xt.push(ro([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],n,r-.07,s))}function lo(o,t,e,a,r,n,s,i){const c=[t.d[0]*Math.cos(s)*i+t.n[0]*Math.sin(s),t.d[1]*Math.cos(s)*i+t.n[1]*Math.sin(s)],l=t.p[0]+t.d[0]*e+t.n[0]*.03,u=t.p[1]+t.d[1]*e+t.n[1]*.03,h=l+c[0]*(a/2),d=u+c[1]*(a/2),f=[c[0]*i,c[1]*i];o.timber.obox(h,d,f[0],f[1],a,.035,r,r+.06),o.timber.obox(h,d,f[0],f[1],a,.035,n-.06,n);for(const b of[-1,1])o.timber.obox(h+c[0]*b*(a/2-.025),d+c[1]*b*(a/2-.025),f[0],f[1],.05,.035,r,n);for(let b=r+.08;b<n-.08;b+=.055)o.timber.obox(h,d,f[0],f[1],a-.08,.026,b,b+.035)}function Qe(o,t,e,a,r,n,s,i=o.timber){t(i,e,e+.05,s,s+.035,r,n),t(i,a-.05,a,s,s+.035,r,n),t(i,e,a,s,s+.035,r,r+.06),t(i,e,a,s,s+.035,n-.06,n);for(let l=r+.08;l<n-.08;l+=.055)t(i,e+.04,a-.04,s+.005,s+.035-.004,l,l+.035)}function k0(o,t,e,a,r,n,s){const i=a/2+.06,c=.016;for(let l=e-i+.05;l<=e+i-.04;l+=.105)t(o.ironG,l-c/2,l+c/2,s-c,s,r-.02,n+.02);for(const l of[r+.05,(r+n)/2,n-.05])t(o.ironG,e-i,e+i,s-c*1.4,s+.004,l-.012,l+.012),t(o.ironG,e-i-.01,e-i+.01,.01,s,l-.01,l+.01),t(o.ironG,e+i-.01,e+i+.01,.01,s,l-.01,l+.01);for(let l=r+.2;l<n-.1;l+=.3)t(o.ironG,e-i-.008,e-i+.008,.02,s,l-.008,l+.008),t(o.ironG,e+i-.008,e+i+.008,.02,s,l-.008,l+.008);t(o.painted,e-i-.08,e+i+.08,0,s+.07,n+.03,n+.1),t(o.painted,e-i-.04,e+i+.04,0,s+.04,n+.1,n+.15),t(o.terra,e-i-.05,e+i+.05,0,s+.05,r-.1,r-.03)}let P0=[];function Po(o,t,e,a){o({obox:(n,s,i,c,l,u,h)=>P0.push([n,s,h,a])},t-.01,t+.01,0,.002,e,e+.01)}function xt(o,t,e,a,r,n){const s=a/2;Po(t,e,r-.11,s+.08);const i=.17;t(o.glass,e-s,e+s,-.02,.006,r,n),t(o.painted,e-s-.12,e-s,0,i,r-.02,n+.12),t(o.painted,e+s,e+s+.12,0,i,r-.02,n+.12),t(o.painted,e-s-.12,e+s+.12,0,i,n,n+.12),t(o.painted,e-s-.17,e+s+.17,0,i-.03,n+.12,n+.17),t(o.timberDark,e-.02,e+.02,0,.02,r,n),t(o.timberDark,e-s,e+s,0,.02,r+(n-r)*.62,r+(n-r)*.62+.04),t(o.terra,e-s-.14,e+s+.14,0,i+.07,r-.06,r),t(o.painted,e-s-.1,e+s+.1,0,i-.02,r-.11,r-.06)}function ya(o,t,e,a,r){const n=a/2,s=2.12,i=r()<.7?o.timber:o.timberDark;t(i,e-n,e+n,-.04,0,0,s);const c=a>1.15?2:1,l=a/c;for(let u=0;u<c;u++){const h=e-n+u*l;for(let d=0;d<3;d++){const f=.18+d*.64;t(i,h+.09,h+l-.09,0,.022,f,f+.52)}t(o.ironB,h+l*(u===0?.85:.15)-.015,h+l*(u===0?.85:.15)+.015,0,.06,1,1.06)}t(o.timberDark,e-n-.09,e-n,-.04,.1,0,s+.09),t(o.timberDark,e+n,e+n+.09,-.04,.1,0,s+.09),t(o.timberDark,e-n-.09,e+n+.09,-.04,.1,s,s+.09),t(o.painted,e-n-.24,e-n-.09,0,.2,0,s+.24),t(o.painted,e+n+.09,e+n+.24,0,.2,0,s+.24),t(o.painted,e-n-.24,e+n+.24,0,.2,s+.09,s+.24),t(o.terra,e-n-.05,e+n+.05,0,.34,0,.11),t(o.ceramic,e+n+.32,e+n+.54,0,.015,1.55,1.72),t(o.coir,e-n+.08,e+n-.08,.36,.86,0,.018),t(o.timberDark,e-n+.06,e+n-.06,.34,.36,0,.02),t(o.painted,e-n-.4,e-n-.32,0,.025,1.18,1.28),t(o.painted,e-n-.385,e-n-.335,0,.012,1.28,2.2),r()<.55&&(t(o.ironG,e+n+.3,e+n+.58,0,.1,1,1.32),Po(t,e+n+.44,1,.13),t(o.ironB,e+n+.34,e+n+.54,.1,.106,1.24,1.26))}function To(o,t,e,a){t(o.painted,e-.13,e+.13,0,.03,a-.08,a+.08);for(let r=-2;r<=2;r++)t(o.ironB,e-.1,e+.1,0,.035,a+r*.028-.006,a+r*.028+.006)}function T0(o,t,e,a){t(o.painted,e-.045,e+.045,.04,.13,.12,a-.15);for(let r=.6;r<a-.3;r+=1.2)t(o.ironB,e-.06,e+.06,0,.05,r,r+.03);t(o.painted,e-.05,e+.12,.04,.16,0,.14),t(o.painted,e-.11,e+.11,0,.2,a-.22,a-.12),t(o.painted,e+.16,e+.42,0,.09,.55,.88)}function Sa(o,t,e){const a=Et(t),r=t.len;if(r<2.4)return;const n=Math.max(1,Math.floor((r-.6)/2.7)),s=r/n,i=t.H>4.5;for(let c=0;c<n;c++){const l=s*(c+.5),u=e();u<.62?(xt(o,a,l,.8,1,2),e()<.55?(Qe(o,a,l-.41,l-.01,1.01,1.99,.03,o.shutterG),Qe(o,a,l+.01,l+.41,1.01,1.99,.03,o.shutterG)):(Qe(o,a,l-.98,l-.56,1.01,1.99,0,o.shutterG),Qe(o,a,l+.56,l+.98,1.01,1.99,0,o.shutterG))):u<.8&&(xt(o,a,l,.5,1.45,1.95),k0(o,a,l,.5,1.45,1.95,.1)),i&&e()<.85&&(xt(o,a,l,.8,3.55,4.75),e()<.5?(Qe(o,a,l-.98,l-.56,3.56,4.74,0,o.shutterG),Qe(o,a,l+.56,l+.98,3.56,4.74,0,o.shutterG)):(Qe(o,a,l-.41,l-.01,3.56,4.74,.03,o.timber),Qe(o,a,l+.01,l+.41,3.56,4.74,.03,o.timber))),e()<.3&&To(o,a,l+.9,.3)}r>3&&e()<.6&&T0(o,a,r-.25,t.H)}function za(o,t,e,a,r){o.stucco.obox(t,e,1,0,.6,.48,a,a+r),o.painted.obox(t,e,1,0,.7,.58,a+r,a+r+.06);for(const n of[-1,1])o.painted.obox(t+n*.24,e,1,0,.1,.4,a+r+.06,a+r+.3);o.terra.obox(t,e,1,0,.8,.66,a+r+.3,a+r+.36),o.roof.obox(t,e,1,0,.74,.6,a+r+.36,a+r+.44)}function Ma(o,t,e,a){xt(o,t,e,.85,a+.1,a+2.15),t(o.painted,e-.85,e+.85,0,.55,a-.1,a),t(o.ironB,e-.85,e+.85,.5,.54,a+.92,a+.96);for(let r=e-.82;r<=e+.83;r+=.11)t(o.ironB,r-.007,r+.007,.515,.53,a,a+.93);t(o.ironB,e-.86,e-.84,0,.54,a+.92,a+.96),t(o.ironB,e+.84,e+.86,0,.54,a+.92,a+.96)}function Ao(o,t,e,a,r,n){t(o.ironB,e-.015,e+.015,0,.26,a+.33,a+.36),t(o.ironB,e-.04,e+.04,0,.02,a+.2,a+.42),t(o.lantern,e-.07,e+.07,.17,.31,a,a+.28),t(o.ironB,e-.095,e+.095,.145,.335,a+.28,a+.33),t(o.ironB,e-.05,e+.05,.19,.29,a+.33,a+.38),t(o.ironB,e-.08,e+.08,.16,.32,a-.04,a);const s=n.p[0]+n.d[0]*e+n.n[0]*.24,i=n.p[1]+n.d[1]*e+n.n[1]*.24;r.push({x:s,y:a+.14,z:i,hanging:!1})}function ka(o,t,e,a){const r=Et(t),n=t.len;if(n<1.4)return;const s=Math.max(1,Math.floor((n-.6)/2.5)),i=n/s,c=t.H>4.5;for(let l=0;l<s;l++){const u=i*(l+.5),h=e();if(h<.42?(xt(o,r,u,.95,.85,1.95),e()<.6&&(Qe(o,r,u-.46,u-.01,.86,1.94,.008),Qe(o,r,u+.01,u+.46,.86,1.94,.008)),k0(o,r,u,.95,.85,1.95,.26),e()<.5&&To(o,r,u+.85,.32)):h<.62?ya(o,r,u,e()<.5?1:1.4,e):h<.78&&(xt(o,r,u,.6,1.25,1.85),k0(o,r,u,.6,1.25,1.85,.12)),t.kind==="pool"&&h<.78&&e()<.6&&xa(o,t,u-Math.min(1,i*.42),u+Math.min(1,i*.42),2.45,1.15),c&&t.kind==="pool"&&e()<.5)ba(o,t,u,3.3,Math.min(1.9,i*.8));else if(c){const d=e();if(d<.55){xt(o,r,u,.9,3.55,4.85);const f=uo(e)*1.3+.15,b=uo(e)*1.3+.15;lo(o,t,u-.58,.46,3.55,4.85,Math.PI-f,1),lo(o,t,u+.58,.46,3.55,4.85,b,1)}else d<.75?Ma(o,r,u,3.3):d<.85&&(xt(o,r,u,.9,3.55,4.85),Qe(o,r,u-.46,u-.01,3.56,4.84,.06),Qe(o,r,u+.01,u+.46,3.56,4.84,.06))}l%3===1&&e()<.7&&Ao(o,r,Math.min(n-.3,u+i*.5),2.25,a,t)}n>3&&e()<.75&&T0(o,r,.25,t.H),n>7&&e()<.5&&T0(o,r,n-.25,t.H)}function uo(o){return o()}function Pa(o,t){const e=Et(t);e(o.stucco,-.02,t.len+.02,-.22,0,t.H,t.H+.55),e(o.painted,-.04,t.len+.04,-.25,.04,t.H+.55,t.H+.62)}function a0(o,t,e=1){const r=Math.max(.7,Math.min(2.2,e)),n=(.55+r)*.4,s=t.H-.06,i=(b,j)=>[t.p[0]+t.d[0]*b+t.n[0]*j,t.p[1]+t.d[1]*b+t.n[1]*j],c=i(-.05,.55),l=i(t.len+.05,.55),u=i(t.len+.05,-r),h=i(-.05,-r),d=Math.hypot(.55+r,n);o.roof.quadUV([c[0],s,c[1]],[l[0],s,l[1]],[u[0],s+n,u[1]],[h[0],s+n,h[1]],[0,0],[t.len+.1,0],[t.len+.1,d],[0,d]),o.soffit.quad([l[0],s-.05,l[1]],[c[0],s-.05,c[1]],[h[0],s+n-.05,h[1]],[u[0],s+n-.05,u[1]]),o.soffit.quad([c[0],s-.05,c[1]],[l[0],s-.05,l[1]],[u[0],s+n-.05,u[1]],[h[0],s+n-.05,h[1]]);const f=Et(t);for(let b=.18;b<t.len-.1;b+=.5)f(o.timberDark,b-.04,b+.04,0,.55-.12,s-.13,s-.05);f(o.timberDark,-.05,t.len+.05,.55-.08,.55-.02,s-.12,s-.02),f(o.eaveClay,-.05,t.len+.05,.55-.05,.55+.035,s-.025,s+.06);{const[b,j]=[t.p[0]+t.n[0]*.5800000000000001,t.p[1]+t.n[1]*.5800000000000001];for(let _=.1;_<0;_+=.21){const I=new mt(.036,.04,.05,12,1,!1);I.rotateX(Math.PI/2),I.rotateY(Math.atan2(t.n[0],t.n[1])),I.translate(b+t.d[0]*_-t.n[0]*.028,s+.018,j+t.d[1]*_-t.n[1]*.028),u0.push(I)}}f(o.stucco,-.05,t.len+.05,-r-.14,-r+.02,t.H-.1,s+n),f(o.terra,-.06,t.len+.06,-r-.12,-r+.1,s+n-.02,s+n+.07),f(o.terra,-.06,t.len+.06,-r-.08,-r+.06,s+n+.07,s+n+.12);for(const b of[-.05,t.len+.05]){const j=i(b,.55),_=i(b,-r);o.stucco.quad([j[0],s-.05,j[1]],[_[0],s-.05,_[1]],[_[0],s+n-.03,_[1]],[j[0],s-.03,j[1]]),o.stucco.quad([j[0],s-.03,j[1]],[_[0],s+n-.03,_[1]],[_[0],s-.05,_[1]],[j[0],s-.05,j[1]])}}function jt(o,t,e,a,r,n,s,i){const c=new i0;c.moveTo(-e,a),c.lineTo(-n,a),c.lineTo(-n,s),c.absarc(0,s,n,Math.PI,0,!0),c.lineTo(n,a),c.lineTo(e,a),c.lineTo(e,r),c.lineTo(-e,r),c.lineTo(-e,a);const l=new c0(c,{depth:i,bevelEnabled:!1,curveSegments:28}),[u,h]=re(o,t,0),d=new rt().makeBasis(new ye(o.az,0,-o.ax),new ye(0,1,0),new ye(o.ax,0,o.az));return d.setPosition(u,0,h),l.applyMatrix4(d),l}function he(o,t,e,a,r,n,s,i){const[c,l]=re(t,(e+a)/2,(r+n)/2);o.obox(c,l,t.ax,t.az,a-e,n-r,s,i)}function Ta(o){const t=new Vt;t.name="architecture";const e={stucco:new Ce,painted:new Ce,glass:new Ce,timber:new Ce,timberDark:new Ce,ironG:new Ce,ironB:new Ce,terra:new Ce,eaveClay:new Ce,roof:new Ce,lantern:new Ce,ceramic:new Ce,rubber:new Ce,soffit:new Ce,pane:new Ce,awning:new Ce,shutterG:new Ce,coir:new Ce,hose:new Ce},a=[],r=[],n=[],s=[],i=bt(et.origin,et.along),c=[];Xt=[],u0=[],P0=[];const l=wa(),u=eo.filter(g=>!g.passage||g.passage==="Calle Elena covered walkway").map(g=>[ut(g.ring),...g.holes.map(ut)]);let h=[];try{h=I0.difference(I0.union(u[0],...u.slice(1)),...l)}catch(g){console.warn("pilot: clipping failed",g),h=u.map(y=>y)}const d=(g,y)=>{for(const F of eo)if(Dt(g,y,F.ring)){const R=Ft(F.id)/4294967296;return F.floors>=2?5.75+R*.5:F.floors===1?3.15+R*.3:2.6}return 5.9};for(const g of h){const y=g[0];if(Math.abs(v0(y))<1.5)continue;let F=0,R=0;for(const ae of y)F+=ae[0],R+=ae[1];F/=y.length,R/=y.length;let O=d(F,R);if(!Dt(F,R,y)){const ae=y[0],Y=y[1];O=d((ae[0]+Y[0])/2+.01,(ae[1]+Y[1])/2+.01)}e.stucco.seed=Ft(String(F.toFixed(1)))%997/997;const K=je(Ft(F.toFixed(1)+"/"+R.toFixed(1)))()<.62,X=g.map((ae,Y)=>{const p=ae.slice(0,-1),v=v0(p);return(Y===0?v>0:v<0)?p:p.slice().reverse()});for(const ae of X)for(let Y=0;Y<ae.length;Y++){const p=ae[Y],v=ae[(Y+1)%ae.length],L=v[0]-p[0],M=v[1]-p[1],q=Math.hypot(L,M);if(q<.05)continue;const U=[L/q,M/q],S=[U[1],-U[0]];e.stucco.quad([v[0],-.02,v[1]],[p[0],-.02,p[1]],[p[0],O,p[1]],[v[0],O,v[1]],0,-.02);const P=(p[0]+v[0])/2+S[0]*.5,W=(p[1]+v[1])/2+S[1]*.5;let N="back";for(const D of $e)Pt(D,P,W).d<D.front+.6&&(N="lane");P>ue.x0&&P<ue.x1&&W>ue.z0&&W<ue.z1&&(N="pool");{const D=ft[0]-P,T=ft[1]-W,m=Math.hypot(D,T);N==="back"&&m<30&&(D*S[0]+T*S[1])/m>.55&&q>2.5&&(N="pool")}const k=Be(Ve[0],P,W,.6)||Be(Ve[1],P,W,.8)||Be(Ve[3],P,W,.8);k&&(N="back");const E={p,d:U,n:S,len:q,H:O,kind:N};let B=.2;{const D=(p[0]+v[0])/2,T=(p[1]+v[1])/2;for(;B<8&&Dt(D-S[0]*B,T-S[1]*B,y);)B+=.2}if(N==="back"&&!k&&ae===X[0]&&q>2.4){const D=(p[0]+v[0])/2+S[0]*1.6,T=(p[1]+v[1])/2+S[1]*1.6;let z=D>st.x0-12&&D<st.x1+12&&T>st.z0-12&&T<st.z1+12&&!io(h,D,T);for(const H of Ve)Be(H,D,T,.6)&&(z=!1);z&&Sa(e,E,je(Ft("b"+p[0].toFixed(2)+","+p[1].toFixed(2))))}if(N==="lane"||N==="pool"){const D=je(Ft(p[0].toFixed(2)+","+p[1].toFixed(2)));ka(e,E,D,r),D()<.35&&q>2&&n.push({p,q:v,n:S,top:Math.min(O,3.2)})}Y<0||ae!==X[0]||(K||N==="lane"||N==="pool"?q>.8&&a0(e,E,B/2-.05):q>.3&&Pa(e,E))}if(K&&Math.abs(v0(y))>28&&Dt(F,R,y)){const ae=je(Ft("ch"+F.toFixed(1))),Y=F+(ae()-.5)*1.5,p=R+(ae()-.5)*1.5;Dt(Y,p,y)&&za(e,Y,p,O-.1,1.7+ae()*.5)}try{e.painted.horizontal(X[0],O,!0,void 0,X.slice(1))}catch{}}const f=Me,b=6.15,j=He;e.painted.horizontal(zt(f,0,j,-xe-.26,xe+.26),Yt,!1),he(e.stucco,f,0,j,-xe-.3,xe+.3,Yt,b);const{risers:_,rampLength:I,rampAcross:oe}=Ye.level;he(e.terra,f,_[2]+.04,j,-xe,oe[0],0,we-.001),he(e.terra,f,Ye.level.rampLength,j,oe[0],xe,0,we-.001),he(e.terra,f,Ee.a0,Ee.a1,-Ee.hw,Ee.hw,0,we-.001);const ee=we/_.length;for(let g=0;g<2;g++){const y=_[g];he(e.painted,f,y,_[g+1],-xe,oe[0],0,(g+1)*ee-.03),he(e.terra,f,y+.04,_[g+1],-xe,oe[0],(g+1)*ee-.03,(g+1)*ee),he(e.painted,f,y,y+.04,-xe,oe[0],(g+1)*ee-.03,(g+1)*ee+.004)}he(e.painted,f,_[2],_[2]+.04,-xe,oe[0],0,we+.004);{const g=oe[0],y=xe,F=re(f,0,g),R=re(f,0,y),O=re(f,I,g),K=re(f,I,y);e.rubber.quad([F[0],.005,F[1]],[R[0],.005,R[1]],[K[0],we,K[1]],[O[0],we,O[1]]),e.painted.quad([F[0],0,F[1]],[O[0],0,O[1]],[O[0],we,O[1]],[F[0],.005,F[1]])}const me=[];me.push(jt(f,-.3,xe+.3,0,b,xe-.05,1.72,.3)),me.push(jt(f,j-.3,xe+.3,we-.01,b,1.15,we+1.42,.32));for(const[g,y]of[[j-.36,j-.3],[j+.02,j+.08]])for(const F of[-1,1])he(e.painted,f,g,y,F*1.15,F*xe,we+1.37,we+1.45);for(const g of[-1,1])he(e.painted,f,j-.36,j+.08,g*1.15-.04,g*1.15+.04,we+1.37,we+1.45);for(const g of[-1,1])he(e.painted,f,-.36,-.28,g*(xe-.05),g*(xe+.3),1.67,1.75);const C=Ee;he(e.stucco,f,C.a0,C.a1+.3,-C.hw-.3,-C.hw,0,3.4),he(e.stucco,f,C.a0,C.a1+.3,C.hw,C.hw+.3,0,3.4);const Se=At.opening/2+At.pierWidth/2,De=we+At.height,ze=C.a1;for(const g of[-Se,0,Se]){const y=At.pierWidth/2;he(e.painted,f,ze-.13,ze+.13,g-y,g+y,we,De),he(e.painted,f,ze-.17,ze+.17,g-y-.04,g+y+.04,De-.12,De)}he(e.painted,f,ze-.14,ze+.14,-C.hw,C.hw,De,De+At.headHeight);for(const g of[-1,1]){const y=g*Se/2,F=(Se-At.pierWidth)/2;for(let R=-4;R<=4;R++){const O=y+R*(F-.02)/4;he(e.ironG,f,ze-.02,ze+.02,O-.011,O+.011,we+.04,De-.08)}for(const R of[.05,.95,1.84,2.05])he(e.ironG,f,ze-.034,ze+.034,y-F,y+F,we+R,we+R+.045)}const ge=Ue,Q=we+2.25;for(const g of[-1,1]){he(e.stucco,f,ge.a0,ge.a1+.3,g*ge.hw,g*(ge.hw+.3),0,Q),he(e.painted,f,ge.a0,ge.a1+.3,g*(ge.hw-.04),g*(ge.hw+.34),Q,Q+.07),he(e.painted,f,ge.a0+.3,ge.a1-.3,g*ge.path,g*(ge.path+.1),we,we+.16);const y=re(f,g>0?ge.a0+.4:ge.a1-.4,g*ge.hw),F=re(f,g>0?ge.a1-.4:ge.a0+.4,g*ge.hw);n.push({p:y,q:F,n:[-f.cx*g,-f.cz*g],top:Q+.05});for(let R=ge.a0+.6;R<ge.a1-.4;R+=.6){const[O,K]=re(f,R,g*(ge.path+ge.hw)/2+g*.05);s.push({x:O,z:K,nx:f.cx*g,nz:f.cz*g,width:ge.hw-ge.path-.12,lane:"garden",s:R})}}he(e.terra,f,ge.a0,ge.a1+.3,-1.7,ge.hw,0,we-.001),he(e.painted,f,ge.a1,ge.a1+.2,-1.7,ge.hw,we,Q),n.push({p:re(f,C.a0+.2,C.hw),q:re(f,C.a1-.2,C.hw),n:[-f.cx,-f.cz],top:3.4}),n.push({p:re(f,C.a1-.2,-C.hw),q:re(f,C.a0+.2,-C.hw),n:[f.cx,f.cz],top:3.4});const pe=[],ve=(g,y,F,R)=>{const[O,K]=re(f,g,y);pe.push(new y0(R,14,10).translate(O,we+F,K))};for(const{side:g,along:y,width:F,height:R,bays:O}of L0){const K=(M,q,U,S,P,W,N)=>he(M,f,q,U,g*xe-Math.max(g*S,g*P),g*xe-Math.min(g*S,g*P),we+W,we+N),X=y-F/2,ae=y+F/2,Y=6.55,p=It/2,v=O[0]-p,L=O[1]+p;for(const[M,q]of[[0,v],[O[0]+p,X-.1],[ae+.1,O[1]-p],[L,Y-.44],[Y+.44,j]])K(e.painted,M,q,-d0-.06,0,-we,2.65);K(e.painted,v,L,-.025,.016,-.04,l0),K(e.painted,X-.1,ae+.1,-.3,0,R+.08,2.65),e.painted.horizontal(zt(f,X-.1,ae+.1,g*xe,g*(xe+.27)),we+R+.08,!1),K(e.terra,X-.1,ae+.1,-.26,-.025,0,l0);for(const M of O){const q=M-p,U=M+p,S=d0,P=l0;K(e.terra,q,U,-S-.04,-.025,0,P);const W=new i0;W.moveTo(-p,2.1),W.quadraticCurveTo(0,2.32,p,2.1),W.lineTo(p,2.65),W.lineTo(-p,2.65),W.closePath();const N=new c0(W,{depth:S+.05,bevelEnabled:!1,curveSegments:18}),[k,E]=re(f,M,g*xe+Math.min(g,0)*(S+.05));N.applyMatrix4(new rt().makeBasis(new ye(f.ax,0,f.az),new ye(0,1,0),new ye(f.cx,0,f.cz)).setPosition(k,we,E));const B=new Te(N,o.painted);B.castShadow=B.receiveShadow=!0,t.add(B);const D=(T,m,z,H,ne,te,Pe)=>K(T,M+m,M+z,H-S,ne-S,P+te,P+Pe);D(e.timberDark,-p,p,-.07,-.015,0,2.14),D(e.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const T of[-1,1])D(e.timberDark,T*.438-.023,T*.438+.023,-.016,.036,0,2.045),D(e.timber,T*.373-.036,T*.373+.036,.007,.026,.02,1.98);for(const T of[.02,.82,1.9])D(e.timber,-.34,.34,.007,.026,T,T+.08);for(let T=0;T<6;T++){const m=-.33+T*.11;D(e.timberDark,m,m+.106,.008,.017,.1,1.9)}D(e.glass,-.117,.117,.017,.02,1.23,1.49);for(const T of[-.11,0,.11])D(e.ironG,T-.01,T+.01,.021,.047,1.18,1.54),D(e.ironG,-.18,.18,.04,.059,1.35+T,1.37+T);ve(M-.32,g*(xe+S-.05),P+.86,.034),K(e.painted,M-.37,M+.37,-.82,-.14,P,P+.004);for(let T=0;T<9;T++){const m=M-.32+.08*T;K(e.ceramic,m-.026,m+.026,-.207,-.155,P+.004,P+.006)}for(const T of[-1,1])for(let m=0;m<7;m++){const z=M+T*.327,H=-.28-m*.08;K(e.ceramic,z-.026,z+.026,H,H+.05,P+.004,P+.006)}K(e.coir,M-.29,M+.29,-.81,-.22,P+.004,P+.019),K(e.painted,q,q+.022,-.46,-.38,1.16,1.25)}K(e.timberDark,X-.1,ae+.1,-.25,-.19,0,R+.08);for(const M of[X,y]){const q=M+F/2;K(e.timberDark,M+.004,q-.004,-.19,-.16,.02,R);for(const[U,S]of[[.12,.79],[.9,R-.1]]){for(const[P,W]of[[0,.134],[.017,.126]]){const N=M+.06+P,k=q-.06-P,E=U+P,B=S-P;for(const D of[N,k-.017])K(e.timberDark,D,D+.017,-.16,-W,E,B);for(const D of[E,B-.017])K(e.timberDark,N+.017,k-.017,-.16,-W,D,D+.017)}K(e.timber,M+.1,q-.1,-.151,-.144,U+.04,S-.04)}}for(const M of[-.055,.055])ve(y+M,g*(xe+.132),.85,.03);K(e.painted,Y-.44,Y+.44,-.3,0,0,.97),K(e.painted,Y-.44,Y+.44,-.3,0,2.08,2.65),K(e.terra,Y-.46,Y+.46,-.25,.065,.96,1),K(e.timberDark,Y-.44,Y+.44,-.25,-.17,1,2.08),Qe(e,K,Y-.44,Y,1,2.08,-.16),Qe(e,K,Y,Y+.44,1,2.08,-.16),K(e.ceramic,X-.245,X-.115,0,.016,1.53,1.66),K(e.painted,5.58,5.9,0,.012,.17,.38);for(let M=0;M<5;M++)K(e.painted,5.62,5.86,.012,.025,.21+M*.03,.223+M*.03)}const $=new Te(qt(pe),o.brass);$.name="elena-brass-knobs",t.add($);const x=Ye.signs[0],[A,V]=re(f,Math.min(x.along,I-x.width/2-.05),xe);c.push({x:A,z:V,y:we+x.up,nx:-f.cx,nz:-f.cz,text:x.text.join(" "),w:x.width});const Z=Ye.hatch;he(e.painted,f,Z.along-Z.width/2,Z.along+Z.width/2,xe-.025,xe,Z.up-Z.height/2,Z.up+Z.height/2);for(const g of[Ye.lantern.along,6.95])co(e,f,g,Yt);{const g=re(f,-.3,xe+.3),y=re(f,-.3,-xe-.3),F=y[0]-g[0],R=y[1]-g[1],O=Math.hypot(F,R),K=[F/O,R/O];a0(e,{p:g,d:K,n:[K[1],-K[0]],len:O,H:b})}{const g=gt.gateway,y=g.opening[1],F=g.thickness/2,R=new i0;R.moveTo(-y-.16,0),R.lineTo(-y,0),R.lineTo(-y,g.archSpring),R.absellipse(0,g.archSpring,y,g.archCrown-g.archSpring,Math.PI,0,!0,0),R.lineTo(y,0),R.lineTo(y+.16,0),R.lineTo(y+.16,g.top-.13),R.quadraticCurveTo(0,g.top+.13,-y-.16,g.top-.13);const O=new c0(R,{depth:g.thickness,bevelEnabled:!1,curveSegments:24});O.rotateY(Math.atan2(Fe.ax,Fe.az));const[K,X]=re(Fe,-F,0);O.translate(K,0,X),me.push(O);const ae=new i0,Y=g.top-.13;ae.moveTo(-.98,Y-.02),ae.quadraticCurveTo(0,Y+.27,.98,Y-.02),ae.lineTo(.98,Y+.065),ae.quadraticCurveTo(0,Y+.355,-.98,Y+.065);const p=new c0(ae,{depth:.42,bevelEnabled:!1,curveSegments:24}),[v,L]=re(Fe,-.21,0);p.rotateY(Math.atan2(Fe.ax,Fe.az)).translate(v,0,L),me.push(p);for(const[k,E,B]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const D=B/2;he(e.ironB,Fe,k-D,k+D,E-D,E+D,0,.004),he(e.rubber,Fe,k-D+.011,k+D-.011,E-D+.011,E+D-.011,.004,.007),he(e.ironB,Fe,k-.016,k+.016,E-.04,E+.04,.007,.009)}for(const k of g.points){const E=Je(Fe,k[0],k[1])[1],B=Math.sign(E),D=(de,Ne,Ie,Ke,pt,Ze,vt)=>he(de,Fe,Ne,Ie,Math.min(Ke*B,pt*B),Math.max(Ke*B,pt*B),Ze,vt);D(e.stucco,-F,F,y+.15,Math.abs(E),0,g.height),D(e.painted,-F-.025,F+.025,y+.14,Math.abs(E),1.99,2.06);for(let de=0;de<=8;de++){const Ne=-.9+.091*de,Ie=de===0||de===8?.018:.009;D(e.ironG,Ne-Ie,Ne+Ie,y-.044,y-.016,.045,1.99)}for(const de of[.045,.26,1.01,1.78,1.96])D(e.ironG,-.92,-.15,y-.05,y,de,de+.032);for(const de of[.23,1.54])D(e.ironB,-.22,-.1,y-.06,y+.04,de,de+.07);const T=B>0?1.36:1.15;D(e.painted,.13,8.75,T,T+.18,0,B>0?2.78:1.88),D(e.painted,.13,8.75,T-.025,T+.205,1.87,1.94);const m=B>0?2.55:1.02,z=B>0?1.62:1.07;D(e.timberDark,m,m+z,T-.03,T,.62,2.02);for(let de=0;de<28;de++)D(e.timber,m,m+z,T-.045,T-.03,.63+de*.049,.67+de*.049);D(e.painted,m-.065,m+z+.065,T-.22,T,.51,.6),D(e.terra,m-.08,m+z+.08,T-.24,T,.6,.635);for(let de=0;de<=12;de++){const Ne=m+z*de/12;D(e.ironG,Ne-.011,Ne+.011,T-.212,T-.19,.63,2.07)}for(const de of[.7,1.46,2.04]){D(e.ironG,m,m+z,T-.22,T-.18,de,de+.028);for(const Ne of[m,m+z])D(e.ironG,Ne-.012,Ne+.012,T-.2,T,de,de+.028)}for(const de of[1.3,2.2,4.7,5.6,6.5,7.4])D(e.painted,de-.4,de+.4,.79,T,0,.31),D(e.coir,de-.36,de+.36,.84,T-.05,.31,.32);const[H,ne]=re(Fe,.16,B*1.01),[te,Pe]=re(Fe,.16,B*2.38);n.push({p:[H,ne],q:[te,Pe],n:[-Fe.ax,-Fe.az],top:2.42,base:1.65})}const M=U0.walls.find(k=>k.id==="elena-north-corner-patio-wall");for(let k=0;k<2;k++){const E=M.points[k],B=M.points[k+1],D=Math.hypot(B[0]-E[0],B[1]-E[1]),T=[(B[0]-E[0])/D,(B[1]-E[1])/D],m=[T[1],-T[0]],z={p:E,d:T,n:m,H:M.height},H=Et(z);H(e.stucco,k===1?.012:-.12,D,-M.thickness,0,0,M.height),H(e.painted,-.14,D+.14,-M.thickness-.03,.04,M.height,M.height+.065);const ne=(te,Pe=0)=>[E[0]+te*T[0]+Pe*m[0],E[1]+te*T[1]+Pe*m[1]];if(k)Ao(e,H,Zt.lamp.at,Zt.lamp.y-.33,r,z);else{const{centre:te,y:Pe,tileW:de,words:Ne,gap:Ie}=Zt.sign,[Ke,pt]=ne(te-.04);c.push({x:Ke,z:pt,y:Pe,nx:m[0],nz:m[1],text:Ne.join(" "),w:Ne.join("").length*de+2*Ie});const Ze=M.doors[0],vt=Math.hypot(Ze.at[0]-E[0],Ze.at[1]-E[1]);for(let yt=0;yt<10;yt++){const Gt=vt+Ze.width*(yt/10-.5);H(e.timberDark,Gt,Gt+Ze.width/10-.003,0,.046,0,Ze.height)}H(e.ironB,vt-.07,vt-.035,.04,.1,1.07,1.14)}for(const te of Zt.climbers.filter(Pe=>Pe.segment===k))n.push({p:ne(te.from),q:ne(te.to),n:m,top:te.base+te.height-.17,base:te.base,stemAt:k===0?.36:void 0})}const q=et.doorWidth/2;he(e.painted,i,-2.5/2,et.wallWidth/2,-.09,.09,0,et.wallHeight+et.rise);for(const k of et.steps){he(e.painted,i,-k.width/2,k.width/2,k.front,k.back,0,k.top-.02);for(let E=0;E<6;E++){const B=k.width*(E/6-.5);he(e.terra,i,B,B+k.width/6-.004,k.front,k.back-.004,k.top-.02,k.top)}}for(let k=0;k<9;k++){const E=q*(2*k/9-1);he(e.timberDark,i,E,E+2*q/9-.003,-.115,-.086,et.rise,et.rise+et.doorHeight)}for(const k of[-q-et.frame.width,q])he(e.painted,i,k,k+et.frame.width,-.15,.1,0,2.36);he(e.painted,i,-.55,.55,-.19,.14,2.35,2.425),he(e.ironB,i,.21,.27,-.165,-.11,1.31,1.37);const U=U0.walls.find(k=>k.id==="cervantes-north-garden-wall-west"),[S,P]=U.points,W=bt(P,[S[0]-P[0],S[1]-P[1]]),N=Math.hypot(S[0]-P[0],S[1]-P[1]);he(e.painted,W,0,N,-.11,.11,0,U.height+Re),he(e.painted,W,0,N,-.14,.14,U.height+Re,U.height+Re+.065);for(const k of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])n.push({p:re(W,k,-.13),q:re(W,k+2.12,-.13),n:[-W.cx,-W.cz],top:2.75,base:1.25});he(e.ironB,Oe,-.075,.075,-.75,.75,0,.005);for(let k=-24;k<=24;k++)he(e.rubber,Oe,-.069,.069,k*.03-.006,k*.03+.006,.005,.009);for(const k of[-.21,.21]){he(e.ironB,Oe,-1.66,-1.26,k-.19,k+.19,0,.005),he(e.painted,Oe,-1.645,-1.275,k-.175,k+.175,.005,.008);for(let E=0;E<7;E++)he(e.ironB,Oe,-1.62,-1.3,k+E*.046-.14,k+E*.046-.137,.008,.01)}kt.forEach((k,E)=>{const B=Re*(E+1)/kt.length;he(e.painted,Oe,k,kt[E+1]??nt,.02,.78,0,B-.005),he(e.painted,Oe,k-.016,k+.095,.01,.78,B-.043,B+.004)})}const J=_e,ce=6.05;he(e.stucco,J,0,We,-Ae-.3,-Ae,0,ce),he(e.stucco,J,0,We,Ae,Ae+.3,0,ce),he(e.painted,J,0,We,-Ae,Ae,Ct,Ct+.25),he(e.stucco,J,0,We,-Ae-.3,Ae+.3,ce-.2,ce),e.soffit.horizontal(zt(J,0,We,-Ae,Ae),Ct,!1),me.push(jt(J,-.3,Ae+.3,0,ce,Ae-.1,Re+1.48,.3)),me.push(jt(J,We-.3,Ae+.3,0,ce,1.1,Re+1.73,.3));{const[g,y]=re(J,3.4,0);co(e,J,3.4,Ct),a.push({x:g,y:Ct-.39,z:y}),r.push({x:g,y:Ct-.39,z:y,hanging:!0});const F=re(J,-.3,-Ae-.3),R=re(J,-.3,Ae+.3),O=R[0]-F[0],K=R[1]-F[1],X=Math.hypot(O,K),ae=[O/X,K/X];a0(e,{p:F,d:ae,n:[ae[1],-ae[0]],len:X,H:ce});const Y=re(J,1.18,Ae-.01);c.push({x:Y[0],y:Re+1.74,z:Y[1],nx:-J.cx,nz:-J.cz,text:"CALLE MIGUEL 1 19",w:1.23});for(const p of[-1,1]){const v=(L,M,q,U,S,P,W)=>he(L,J,M,q,p*Ae-Math.max(p*U,p*S),p*Ae-Math.min(p*U,p*S),Re+P,Re+W);v(e.painted,0,7.1,0,.045,0,.14),v(e.timberDark,2.24,3.96,0,.084,0,2.3),v(e.painted,2.18,4.02,0,.26,0,.095),v(e.terra,2.23,3.97,.08,.24,.095,.11);for(const L of[2.33,3.11]){v(e.timber,L,L+.76,.084,.11,.11,2.22);for(const[M,q]of[[.2,.86],[.97,2.13]])v(e.timberDark,L+.08,L+.68,.11,.132,M,q),v(e.timber,L+.11,L+.65,.132,.145,M+.035,q-.035)}for(const L of[3.02,3.16])v(e.ironB,L,L+.034,.11,.19,.92,.98);v(e.timberDark,5.13,5.91,0,.035,1,2.08);for(let L=0;L<18;L++)v(e.timber,5.16,5.88,.035,.056,1.04+.055*L,1.08+.055*L);v(e.terra,5.08,5.96,0,.13,.96,1)}}{const g=$e.find(L=>L.id==="miguel-inner"),y=g.pts[g.pts.length-2],F=g.pts[g.pts.length-1],R={ox:y[0],oz:y[1],ax:(F[0]-y[0])/Math.hypot(F[0]-y[0],F[1]-y[1]),az:(F[1]-y[1])/Math.hypot(F[0]-y[0],F[1]-y[1]),cx:0,cz:0};R.cx=-R.az,R.cz=R.ax;const O=Math.hypot(F[0]-y[0],F[1]-y[1]);me.push(jt(R,O-.6,2.6,0,3.6,.85,Re+2,.35)),he(e.timberDark,R,O+.4,O+.45,-1,1,0,3),he(e.stucco,R,O-.25,O+.45,-1,-.85,0,3),he(e.stucco,R,O-.25,O+.45,.85,1,0,3);const K=re(R,O-.6,2.6),X=re(R,O-.6,-2.6),ae=X[0]-K[0],Y=X[1]-K[1],p=Math.hypot(ae,Y),v=[ae/p,Y/p];a0(e,{p:K,d:v,n:[v[1],-v[0]],len:p,H:3.6})}const be=(g,y)=>io(h,g,y),fe=(g,y)=>Be(Ve[1],g,y,.35)||Be(Ve[2],g,y,.35)||Be(Ve[3],g,y,.35)||Be(Ve[0],g,y,.1);for(const g of $e){let y=0;for(let F=0;F+1<g.pts.length;F++){const R=g.pts[F],O=g.pts[F+1],K=Math.hypot(O[0]-R[0],O[1]-R[1]),X=[(O[0]-R[0])/K,(O[1]-R[1])/K];for(const ae of[-1,1]){const Y=[-X[1]*ae,X[0]*ae],p=.3;let v=null,L=null;const M=U=>{if(v===null)return;const S=v,P=U,W=R[0]+X[0]*((S+P)/2)+Y[0]*(g.hw+.06),N=R[1]+X[1]*((S+P)/2)+Y[1]*(g.hw+.06),k=zo(W,N);if(g.id==="cervantes"&&F===2){const E=(D,T,m)=>[R[0]+X[0]*D+Y[0]*T,m,R[1]+X[1]*D+Y[1]*T],B=[S,...S<nt&&P>nt?[nt]:[],P];for(let D=1;D<B.length;D++){const T=B[D-1],m=B[D],z=.18+Re*Math.min(1,T/nt),H=.18+Re*Math.min(1,m/nt),ne=ae>0?.75:.87,te=1.62-ne;e.painted.quad(E(T,ne,z),E(T,te,z),E(m,te,H),E(m,ne,H)),e.painted.quad(E(T,ne,0),E(T,ne,z),E(m,ne,H),E(m,ne,0)),e.painted.quad(E(m,te,0),E(m,te,H),E(T,te,z),E(T,te,0))}v=null;return}e.painted.obox(W,N,X[0],X[1],P-S,.12,0,k+.2),v=null},q=U=>{if(L===null)return;const S=L,P=U;if(P-S>.5){const W=g.front+.13,N=R[0]+X[0]*((S+P)/2)+Y[0]*W,k=R[1]+X[1]*((S+P)/2)+Y[1]*W,E=1.85;e.stucco.obox(N,k,X[0],X[1],P-S,.26,-.02,E),e.painted.obox(N,k,X[0],X[1],P-S+.02,.32,E,E+.06),e.painted.obox(N,k,X[0],X[1],P-S,.2,E+.06,E+.12);const B=[R[0]+X[0]*S+Y[0]*g.front,R[1]+X[1]*S+Y[1]*g.front],D=[R[0]+X[0]*P+Y[0]*g.front,R[1]+X[1]*P+Y[1]*g.front];n.push({p:B,q:D,n:[-Y[0],-Y[1]],top:E+.1})}L=null};for(let U=0;U<K;U+=p){const S=U+p/2,P=R[0]+X[0]*S+Y[0]*(g.hw+.06),W=R[1]+X[1]*S+Y[1]*(g.hw+.06);let N=!be(P,W)&&!fe(P,W);for(const de of $e)de!==g&&Pt(de,P,W).d<de.hw+.1&&(N=!1);for(const de of Ve)Be(de,P,W,.05)&&(N=!1);P>ue.x0&&P<ue.x1&&W>ue.z0&&W<ue.z1&&(N=!1);const k=g.id==="pool-link"||g.id==="elena-north"&&S<So+8.8;(g.id==="cervantes"&&ae>0&&Math.abs(Je(i,P,W)[0])<.72||k)&&(N=!1),N&&v===null&&(v=U),N||M(U);const B=R[0]+X[0]*S+Y[0]*(g.front+.15),D=R[1]+X[1]*S+Y[1]*(g.front+.15);let T=!be(B,D)&&!fe(B,D)&&!M0(B,D,.3);for(const de of $e)de!==g&&Pt(de,B,D).d<de.front+.05&&(T=!1);Math.hypot(B+145.08,D-52.69)<3.3&&(T=!1),(k||g.id==="elena-north"&&ae>0&&S>33||g.id==="cervantes"&&ae>0&&y+S>12.5)&&(T=!1),T&&L===null&&(L=U),T||q(U);const m=(g.hw+.15+g.front)/2,z=R[0]+X[0]*S+Y[0]*m,H=R[1]+X[1]*S+Y[1]*m,[ne,te]=Je(Oe,z,H);!(ne>-.8&&ne<4.2&&te<-.7&&te>-3)&&N&&!be(z,H)&&!M0(z,H,.1)&&Math.round(S/p)%2===0&&s.push({x:z,z:H,nx:Y[0],nz:Y[1],width:g.front-g.hw-.2,lane:g.id,s:y+S})}M(K),q(K)}y+=K}}e.painted.obox((ue.x0+ue.x1)/2,ue.z1+.1,1,0,ue.x1-ue.x0,.2,0,.5);const se=(g,y,F=!0,R="")=>{if(!g.vertexCount)return;const O=new Te(g.build(),y);O.castShadow=F,O.receiveShadow=!0,O.name=R,t.add(O)};se(e.stucco,o.stucco,!0,"stucco"),se(e.painted,o.painted,!0,"painted"),se(e.glass,o.glass,!1,"glass"),se(e.timber,o.timber,!0,"timber"),se(e.timberDark,o.timberDark,!0,"timberDark"),se(e.ironG,o.ironGreen,!0,"ironG"),se(e.ironB,o.ironBlack,!0,"ironB"),se(e.terra,o.terracotta,!0,"terra"),se(e.eaveClay,o.pot,!0,"eave-course"),se(e.roof,o.roof,!0,"roof"),se(e.soffit,o.painted,!1,"soffit"),se(e.lantern,o.lanternPane,!1,"lantern"),se(e.pane,o.lanternPane,!1,"lantern-panes");{const g=new y0(.032,12,8);for(const y of a){const F=new Te(g,o.bulb);F.position.set(y.x,y.y,y.z),F.scale.set(1,1.35,1),t.add(F)}}if(Xt.length){const g=new Te(qt(Xt),o.ironBlack);g.castShadow=!0,g.receiveShadow=!0,g.name="lantern-iron",t.add(g)}if(u0.length){const g=new Te(qt(u0),o.terracotta);g.castShadow=!0,g.receiveShadow=!0,g.name="tile-mouths",t.add(g)}se(e.ceramic,o.ceramicBlue,!1,"ceramic"),se(e.awning,o.awning,!0,"awnings"),se(e.shutterG,o.timberGreen,!0,"shutters-green"),se(e.coir,o.coir,!1,"doormats"),se(e.hose,o.hose,!0,"hose"),se(e.rubber,o.rubber,!1,"rubber");for(const[g,y]of me.entries()){const F=new Te(y,g<2?o.painted:o.stucco);F.castShadow=!0,F.receiveShadow=!0,t.add(F)}{const[g,y]=re(Me,He/2,0),[F,R]=re(_e,We/2,0),O=X=>Math.min(Math.hypot(X[0]-g,X[1]-y),Math.hypot(X[0]-F,X[1]-R)),K=P0.slice().sort((X,ae)=>O(X)-O(ae)).slice(0,24);ie.uStains.value.forEach((X,ae)=>K[ae]?X.set(K[ae][0],K[ae][1],K[ae][2],K[ae][3]):X.set(0,0,0,0))}return{group:t,masses:h,lanterns:r,climbers:n,beds:s,signs:c,bulbs:a}}function Aa(){return{stucco:K0(),stuccoWarm:K0(new le(1,.97,.92),"stuccoWarm"),painted:Qs(),glass:oa(),timber:t0(new le(.3,.15,.07),"timber"),timberDark:t0(new le(.16,.085,.045),"timberDark"),timberBench:t0(new le(.11,.07,.045),"timberBench"),ironGreen:Z0(new le(.035,.085,.055),"ironGreen"),ironBlack:Z0(new le(.018,.018,.02),"ironBlack"),terracotta:Js(),rubber:ea(),roof:ta(),leaves:g0("leaves",.72),bracts:g0("bracts",.6),fronds:g0("fronds",.5),bark:Q0(),palmBark:Q0(new le(.24,.19,.13),"palmbark"),pot:na(),ceramicBlue:z0(null,new le(.55,.62,.78),"ceramicBlue"),ceramicWhite:z0(null,new le(.8,.8,.76),"ceramicWhite"),coping:ra(),steel:la(),water:ua(),poolTile:ha(),fenceGlass:sa(),awning:aa(),lantern:$0(7),lanternPane:fa(),bulb:$0(55),foliageCore:ca(),brass:ia(),lawn:Tt(new le(.05,.11,.03),"lawncolour"),cushion:Tt(new le(.72,.68,.6),"cushion"),lounger:Tt(new le(.75,.74,.72),"loungerframe"),lifeRing:Tt(new le(.75,.12,.06),"lifering"),lifeRingWhite:Tt(new le(.8,.8,.78),"liferingw"),soil:Tt(new le(.12,.08,.05),"soil"),timberGreen:t0(new le(.035,.11,.06),"timberGreen"),coir:da(),hose:Tt(new le(.03,.22,.06),"hose"),soilMound:pa()}}function Ca(o){const t=new Vt;t.name="north-pool";const e=160,a=new Ce,r=new Ce,[n,s]=ft,i=[];for(let Q=0;Q<=e;Q++){const pe=Q/e*Math.PI*2,ve=X0(pe);i.push({x:Math.cos(pe),z:Math.sin(pe),nx:Math.cos(pe),nz:Math.sin(pe),r:ve})}let c=0;const l=.065,u=-.04;for(let Q=0;Q<e;Q++){const pe=i[Q],ve=i[Q+1],$=n+pe.x*pe.r,x=s+pe.z*pe.r,A=n+ve.x*ve.r,V=s+ve.z*ve.r,Z=Math.hypot(A-$,V-x),J=(V-x)/Z,ce=-(A-$)/Z,be=J*pe.x+ce*pe.z>0?1:-1,fe=J*be,se=ce*be,g=.38,y=[$+fe*u,l,x+se*u],F=[A+fe*u,l,V+se*u],R=[$+fe*g,l,x+se*g],O=[A+fe*g,l,V+se*g];a.quadUV(y,R,O,F,[c,0],[c,g],[c+Z,g],[c+Z,0]),a.quad([O[0],0,O[2]],[R[0],0,R[2]],[R[0],l,R[2]],[O[0],l,O[2]]);const K=[$+fe*(u+.02),l-.05,x+se*(u+.02)],X=[A+fe*(u+.02),l-.05,V+se*(u+.02)];a.quad(K,X,F,y);const ae=[$,l-.06,x],Y=[A,l-.06,V];a.quad(ae,Y,X,K),r.quadUV([$,Lt-.4,x],[A,Lt-.4,V],Y,ae,[c,Lt-.4],[c+Z,Lt-.4],[c+Z,l-.06],[c,l-.06]),c+=Z}const h=new Te(a.build(),o.coping);h.receiveShadow=!0,h.castShadow=!0,t.add(h);const d=new Te(r.build(),o.poolTile);d.receiveShadow=!0,t.add(d);{const Q=[n,Lt,s],pe=[0,0],ve=[];for(let V=0;V<=e;V++){const Z=i[V];Q.push(n+Z.x*(Z.r+.01),Lt,s+Z.z*(Z.r+.01)),pe.push(Z.x,Z.z)}for(let V=1;V<=e;V++)ve.push(0,V+1,V);const $=new lt;$.setAttribute("position",new Ge(Q,3)),$.setAttribute("uv",new Ge(pe,2)),$.setIndex(ve),$.computeVertexNormals();const x=$.getAttribute("normal");for(let V=0;V<x.count;V++)x.setXYZ(V,0,1,0);const A=new Te($,o.water);A.receiveShadow=!0,A.name="water",t.add(A)}const f=[];for(const[Q,pe]of[[-177.88,22.53],[-172.62,16.88]]){const ve=Math.atan2(pe-s,Q-n),$=X0(ve),x=Math.cos(ve),A=Math.sin(ve),V=n+x*$,Z=s+A*$,J=-A,ce=x;for(const be of[-.25,.25]){const fe=V+J*be,se=Z+ce*be,g=new Zo([new ye(fe+x*.42,.06,se+A*.42),new ye(fe+x*.4,.75,se+A*.4),new ye(fe+x*.18,.95,se+A*.18),new ye(fe-x*.08,.7,se-A*.08),new ye(fe-x*.14,-.1,se-A*.14),new ye(fe-x*.14,-1,se-A*.14)]);f.push(new Qo(g,40,.021,8,!1))}for(const be of[-.45,-.75]){const fe=new f0(.5,.025,.08);fe.rotateY(-Math.atan2(ce,J)),fe.translate(V-x*.16,be,Z-A*.16),f.push(fe)}}const b=[],j=new Ce,_=[],I=wt,oe=[[I.x0,I.z0,I.x1,I.z0],[I.x1,I.z0,I.x1,I.gate[0]],[I.x1,I.gate[1],I.x1,I.z1],[I.x1,I.z1,I.x0,I.z1],[I.x0,I.z1,I.x0,I.z0]];for(const[Q,pe,ve,$]of oe){b.push([Q,pe,ve,$]);const x=Math.hypot(ve-Q,$-pe),A=Math.max(1,Math.round(x/1.2));for(let V=0;V<A;V++){const Z=V/A+.006,J=(V+1)/A-.006,ce=Q+(ve-Q)*Z,be=pe+($-pe)*Z,fe=Q+(ve-Q)*J,se=pe+($-pe)*J;j.quadUV([ce,.06,be],[fe,.06,se],[fe,1.08,se],[ce,1.08,be],[0,0],[1,0],[1,1],[0,1]);const g=(fe-ce)/Math.hypot(fe-ce,se-be),y=(se-be)/Math.hypot(fe-ce,se-be);for(const[F,R,O]of[[ce,be,-1],[fe,se,1]]){const K=new mt(.022,.026,1.12,10);K.translate(F+g*O*.012,.56,R+y*O*.012),_.push(K);const X=new mt(.045,.05,.03,12);X.translate(F+g*O*.012,.015,R+y*O*.012),_.push(X);for(const ae of[.25,.85]){const Y=new f0(.06,.07,.035);Y.rotateY(-Math.atan2(y,g)),Y.translate(F-g*O*.01,ae,R-y*O*.01),_.push(Y)}}}}const ee=new Te(j.build(),o.fenceGlass);ee.renderOrder=10,t.add(ee);const me=new Te(qt([...f,..._]),o.steel);me.castShadow=!0,me.receiveShadow=!0,t.add(me);const C=[],Se=new Ce,De=new Ce;for(const Q of[-183,-180.6,-178.2,-175.8]){for(const[A,V]of[[-.3,-.9],[.3,-.9],[-.3,.9],[.3,.9]])Se.box(Q+A-.02,0,27.35+V-.02,Q+A+.02,.3,27.35+V+.02);Se.box(Q-.34,.3,27.35-.95,Q+.34,.34,27.35+.95),De.box(Q-.31,.34,27.35-.35,Q+.31,.4,27.35+.92);const ve=new Ce;ve.box(-.31,0,-.03,.31,.62,.03);const $=ve.build();$.rotateX(-.75),$.translate(Q,.36,27.35-.4);const x=new Te($,o.cushion);x.castShadow=!0,x.receiveShadow=!0,t.add(x),C.push({x:Q,z:27.35-.5,r:.45},{x:Q,z:27.35+.5,r:.45})}const ze=new Te(Se.build(),o.lounger);ze.castShadow=!0,ze.receiveShadow=!0,t.add(ze);const ge=new Te(De.build(),o.cushion);ge.castShadow=!0,ge.receiveShadow=!0,t.add(ge);for(const[Q,pe,ve]of[[-181.36,I.z0-.04,0],[I.x1+.04,16.4,Math.PI/2],[-178.35,I.z1+.04,0]])for(let $=0;$<8;$++){const x=new $o(.28,.055,8,8,Math.PI/4);x.rotateZ($*Math.PI/4),x.rotateY(ve),x.translate(Q,.78,pe);const A=new Te(x,$%2?o.lifeRing:o.lifeRingWhite);A.castShadow=!0,t.add(A)}{const Q=[],pe=[];for(const[x,A,V]of[[-169.4,14.2,1.25],[-169.2,24.6,1.35]]){const Z=new Jo(V,.42,8,1,!0);Z.translate(x,2.38,A),Q.push(Z);const J=new mt(V*.98,V,.12,8,1,!0);J.translate(x,2.12,A),Q.push(J);const ce=new mt(.025,.025,2.6,8);ce.translate(x,1.3,A),pe.push(ce);const be=new mt(.42,.42,.04,20);be.translate(x,.72,A),pe.push(be);const fe=new mt(.035,.05,.7,8);fe.translate(x,.35,A),pe.push(fe),C.push({x,z:A,r:.5})}const ve=new Te(qt(Q),o.cushion);ve.material.side=Ut,ve.castShadow=!0,ve.receiveShadow=!0,t.add(ve);const $=new Te(qt(pe),o.lounger);$.castShadow=!0,$.receiveShadow=!0,t.add($)}{const Q=new Ce;Q.box(-184.55,0,27.2,-184.05,.55,27.9);const pe=new Te(Q.build(),o.painted);pe.castShadow=!0,pe.receiveShadow=!0,t.add(pe),C.push({x:-184.3,z:27.55,r:.45})}return{group:t,fence:b,obstacles:C}}function Da(o,t){const a=Math.max(96,Math.round(512/t*.22)),r=document.createElement("canvas");r.width=512,r.height=a;const n=r.getContext("2d");n.fillStyle="#e9e6dc",n.fillRect(0,0,512,a);const s=Math.max(1,Math.round(t/.15));n.strokeStyle="rgba(120,120,110,0.55)",n.lineWidth=2;for(let c=1;c<s;c++)n.beginPath(),n.moveTo(c/s*512,0),n.lineTo(c/s*512,a),n.stroke();if(n.strokeStyle="#1d3f8f",n.lineWidth=a*.06,n.strokeRect(a*.07,a*.07,512-a*.14,a-a*.14),n.fillStyle="#1d3f8f",n.font="600 "+Math.round(a*.5)+"px Georgia, 'Times New Roman', serif",n.textAlign="center",n.textBaseline="middle",n.fillText(o,512/2,a*.54,512*.86),o==="CALLE ELENA 18 36"){n.clearRect(0,0,512,a);let c=0;for(const l of o.split(" ")){const u=l.length*34;n.fillStyle="#14181e",n.fillRect(c,15,u,66),n.fillStyle="#faf9ed",n.font="bold 44px Georgia, serif",n.fillText(l,c+u/2,50,u-6),c+=u+12}}if(o==="CALLE DE ELENA"||o==="CALLE MIGUEL 1 19"){const c=o.includes("MIGUEL"),l=512/o.length;n.clearRect(0,0,512,a),n.font="bold "+Math.round(a*.81)+"px Georgia, serif",[...o].forEach((u,h)=>{u!==" "&&(n.fillStyle=c?"#181923":"#fffced",n.fillRect(h*l+1,0,l-2,a),n.fillStyle=c?"#fffced":"#171827",n.fillText(u,(h+.5)*l,a*.54,l-5))})}const i=new es(r);return i.colorSpace=ts,i.anisotropy=4,i}function n0(o,t=18){return new xo(o.map(([e,a])=>new Xe(e,a)),t)}function Ra(o,t){const e=new Vt;e.name="props";const a=[],r=[];for(const u of t.signs){const h=u.text.length<=3?.18:.22,d=new bo(u.w,h),f=z0(Da(u.text,u.w),new le(.8,.8,.76),"sign-"+u.text.replace(/\s/g,"")),b=new Te(d,f);b.position.set(u.x+u.nx*.012,u.y,u.z+u.nz*.012),b.lookAt(u.x+u.nx,u.y,u.z+u.nz),e.add(b)}const n=n0([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),s=n0([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),i=n0([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),c=n0([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),l=(u,h,d,f,b="none",j=!1)=>{const _=new Te(j?i:f?n:s,j?o.ceramicBlue:o.pot);_.position.set(u,h+.03,d);const I=new Te(c,o.pot);I.position.set(u,h,d),I.scale.setScalar(f?1:.7),I.receiveShadow=!0,e.add(I),_.rotation.y=u*3.1,_.castShadow=!0,_.receiveShadow=!0,e.add(_);const oe=f?.5:j?.55:.31;a.push({x:u,y:h+oe+(f?.45:.26),z:d,r:f?.48:.28,n:f?520:180,flower:b}),r.push({x:u,z:d,r:f?.38:.25})};for(const u of[-1,1]){const[h,d]=re(Me,8.25,u);l(h,we,d,!0)}for(const[u,h]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[d,f]=re(Me,u,h);l(d,we,f,!1);for(let b=0;b<3;b++){const[j,_]=re(Me,u+.24*b,h);a.push({x:j,y:we+.81+b*.23+(h>0?.12:0),z:_,r:.34+.03*b,n:235})}}for(const[u,h,d]of[[1,-Ae+.35,!0],[.85,Ae-.35,!0],[5.6,-Ae+.3,!1]]){const[f,b]=re(_e,u,h);l(f,Re,b,d,"none",!d)}for(const[u,h]of[[-153.15,60.55],[-151.45,59.49],[-150.6,46.7],[-158.6,26.6],[-146,47.6]])l(u,0,h,!1,"red");{const u=new Ce,[h,d]=re(_e,5.75,Ae-.28),f=_e.ax,b=_e.az;for(let _=-2;_<=2;_++)u.obox(h+_e.cx*_*.082,d+_e.cz*_*.082,f,b,1.5,.074,.42,.46);for(const _ of[.55,.67,.79])u.obox(h+_e.cx*.17,d+_e.cz*.17,f,b,1.5,.045,_,_+.105);for(const _ of[-.65,.65])u.obox(h+f*_,d+b*_,f,b,.06,.4,0,.42),u.obox(h+f*_+_e.cx*.17,d+b*_+_e.cz*.17,f,b,.05,.05,.42,.9);const j=new Te(u.build().translate(0,Re,0),o.timberBench);j.castShadow=!0,j.receiveShadow=!0,e.add(j),r.push({x:h+f*.5,z:d+b*.5,r:.35},{x:h-f*.5,z:d-b*.5,r:.35})}{const u=new Ce,h=new Ce,d=-153.67,f=57.81,b=.526,j=.85;for(let oe=0;oe<4;oe++){const ee=2.4+oe*.36,me=oe===3?7.5:ee+.36,C=(oe+1)*.15,Se=d+b*((ee+me)/2),De=f+j*((ee+me)/2);u.obox(Se,De,b,j,me-ee,1.5,0,C-.02),h.obox(Se+b*.02,De+j*.02,b,j,me-ee-.04,1.5,C-.02,C),u.obox(d+b*(ee+.02),f+j*(ee+.02),b,j,.04,1.5,C-.03,C+.003)}const _=new Te(u.build(),o.painted);_.castShadow=!0,_.receiveShadow=!0,e.add(_);const I=new Te(h.build(),o.terracotta);I.castShadow=!0,I.receiveShadow=!0,e.add(I)}return{group:e,balls:a,obstacles:r}}const qa=`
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
}`,Ea=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function Ga(o){const t=new Vt;t.name="motes";const e=[];for(const r of o){const n=new Float32Array(r.n*3),s=new Float32Array(r.n*4);for(let b=0;b<r.n;b++)s[b*4]=Math.random(),s[b*4+1]=Math.random(),s[b*4+2]=Math.random(),s[b*4+3]=Math.random();const i=new lt;i.setAttribute("position",new N0(n,3)),i.setAttribute("aSeed",new N0(s,4));const c=r.a1-r.a0,l=r.c1-r.c0,u=new R0({vertexShader:qa,fragmentShader:Ea,uniforms:{uTime:ie.uTime,uSunColor:ie.uSunColor,tShadow:{value:null},uShadowMat:{value:new rt},uBoxMin:{value:new ye(0,r.y0,0)},uBoxSize:{value:new ye(c,r.y1-r.y0,l)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:os,depthWrite:!1,transparent:!0}),h=new ss(i,u);h.frustumCulled=!1;const[d,f]=re(r.f,r.a0,r.c0);h.matrixAutoUpdate=!1,h.matrix.makeBasis(new ye(r.f.ax,0,r.f.az),new ye(0,1,0),new ye(r.f.cx,0,r.f.cz)),h.matrix.setPosition(d,0,f),h.renderOrder=20,t.add(h),e.push(u)}return{group:t,bind:(r,n)=>{const s=r.shadow.map;for(const i of e)i.uniforms.tShadow.value=s?s.texture:null,i.uniforms.uShadowMat.value.copy(r.shadow.matrix),i.uniforms.uPx.value=n,i.uniforms.uBias.value=Math.abs(r.shadow.bias)*1.5+3e-4,i.visible=!!s}}}const _t=[];async function La(o,t,e){const a=new Vt;a.name="world";const r=Aa(),n=()=>new Promise(x=>setTimeout(x,0));t(.05,"Laying the terracotta");const s=()=>new at,i={uGateway:{value:new at(Fe.ox,Fe.oz,Fe.ax,Fe.az)},uLaneA:{value:Array.from({length:12},s)},uLaneB:{value:Array.from({length:12},s)},uRectA:{value:Array.from({length:8},s)},uRectB:{value:Array.from({length:8},s)},uRectC:{value:Array.from({length:8},s)},uMatA:{value:Array.from({length:4},s)},uPool:{value:Array.from({length:5},s)},uDeck:{value:new at(ue.x0,ue.x1,ue.z0,ue.z1)},uFence:{value:new at(wt.x0,wt.x1,wt.z0,wt.z1)}};let c=0;for(const x of $e){let A=0;for(let V=0;V+1<x.pts.length&&c<i.uLaneA.value.length;V++){const Z=x.pts[V],J=x.pts[V+1];i.uLaneA.value[c].set(Z[0],Z[1],J[0],J[1]),i.uLaneB.value[c].set(x.hw,x.front,A,x.kind),A+=Math.hypot(J[0]-Z[0],J[1]-Z[1]),c++}}Ve.forEach((x,A)=>{i.uRectA.value[A].set(x.f.ox,x.f.oz,x.f.ax,x.f.az),i.uRectB.value[A].set(x.a0,x.a1,x.c0,x.c1),i.uRectC.value[A].set(x.kind,x.y,0,0)}),_t.length=0;{const{along:x,across:A}=Ye.pebbleMat,[V,Z]=re(Me,(x[0]+x[1])/2,(A[0]+A[1])/2);_t.push([V,Z,(x[1]-x[0])/2,Math.atan2(Me.az,Me.ax)]);const[J,ce]=re(_e,4.9,0);_t.push([J,ce,.8,Math.atan2(_e.az,_e.ax)])}_t.forEach((x,A)=>i.uMatA.value[A].set(x[0],x[1],x[2],x[3])),F0.forEach(([x,A,V],Z)=>i.uPool.value[Z].set(ft[0]+x,ft[1]+A,V,0));const l=$s(i),u=new Te(new bo(170,170).rotateX(-Math.PI/2),l);u.position.set(-160,0,50),u.receiveShadow=!0,u.name="ground",a.add(u);{const x=new lt,A=[[1,He,-xe,.12],[Ye.level.rampLength,He,.12,xe],[He,Ee.a1,-Ee.hw,Ee.hw],[Ue.a0,Ue.a1+.3,-1.7,Ue.hw]],V=[],Z=[];for(const[be,fe,se,g]of A){const y=V.length/3;for(const[F,R]of[[be,se],[fe,se],[fe,g],[be,g]]){const[O,K]=re(Me,F,R);V.push(O,we,K)}Z.push(y,y+2,y+1,y,y+3,y+2)}if(x.setAttribute("position",new Ge(V,3)),x.setAttribute("normal",new Ge(V.map((be,fe)=>fe%3===1?1:0),3)),x.setAttribute("uv",new Ge(new Array(V.length/3*2).fill(0),2)),x.setIndex(Z),x.computeVertexNormals(),x.getAttribute("normal").getY(0)<0){for(let be=0;be<Z.length;be+=3)[Z[be+1],Z[be+2]]=[Z[be+2],Z[be+1]];x.setIndex(Z),x.computeVertexNormals()}const ce=new Te(x,l);ce.receiveShadow=!0,a.add(ce)}await n();const h=new Ce,d=(x,A,V,Z,J,ce,be=ce)=>{const fe=(se,g,y)=>{const[F,R]=re(x,se,g);return[F,y,R]};h.quad(fe(A,Z,ce),fe(A,J,ce),fe(V,J,be),fe(V,Z,be))};d(Oe,0,nt,-.77,.02,0,Re),kt.forEach((x,A)=>d(Oe,x,kt[A+1]??nt,.02,.77,Re*(A+1)/kt.length)),d(Oe,nt,39.4,-1.12,1.12,Re),d(_e,-.9,We,-Ae,Ae,Re+.001);const f=$e.find(x=>x.id==="miguel-inner"),[b,j]=[f.pts[0],f.pts[2]];h.box(b[0]-1.8,0,b[1]-.65,j[0]+1.8,Re,j[1]+1);const _=new Te(h.build(),l);_.receiveShadow=!0,_.name="cervantes-upper-lane",a.add(_),t(.2,"Raising the walls");const I=Ta(r);a.add(I.group),await n(),t(.45,"Filling the north pool");const oe=Ca(r);a.add(oe.group);const ee=Ra(r,I);a.add(ee.group),await n();const me=[...oe.obstacles,...ee.obstacles],C=(x,A)=>{const[V,Z]=Je(Me,x,A);if(V>=Ee.a1-.34&&V<=Ue.a1&&Math.abs(Z)<Ue.hw)return!1;const J=V>He-.55?1.15:xe;let ce=V>=-1.38&&V<Ee.a1-.34&&Math.abs(Z)<J-.22;if(S0(V,Z,.22)&&(ce=!0),V>=0&&V<Ee.a1&&Math.abs(Z)<xe&&!ce)return!1;for(const y of $e){const F=Pt(y,x,A);F.d<=y.hw-.05&&F.s>=y.walk[0]&&F.s<=y.walk[1]&&(ce=!0)}if(!ce)for(const y of Ve)Be(y,x,A,-.22)&&(ce=!0);if(!ce&&x>ue.x0+.25&&x<ue.x1&&A>ue.z0+.25&&A<ue.z1-.25&&(ce=!0),!ce)return!1;const[be,fe]=Je(Fe,x,A);if(be>-1&&be<.4&&Math.abs(fe)>.51&&Math.abs(fe)<3.9)return!1;const[se,g]=Je(_e,x,A);if(Math.abs(se-We+.15)<.36&&Math.abs(g)>.9&&Math.abs(g)<Ae+.3||Ys(x,A,.45))return!1;for(const y of me)if(Math.hypot(x-y.x,A-y.z)<y.r+.2)return!1;for(const[y,F,R,O]of oe.fence){const K=R-y,X=O-F,ae=K*K+X*X,Y=Math.max(0,Math.min(1,((x-y)*K+(A-F)*X)/ae));if(Math.hypot(x-(y+K*Y),A-(F+X*Y))<.28)return!1}return!0};t(.6,"Training the bougainvillea");const Se=ga(r,I,e.foliageDensity,(x,A,V)=>M0(x,A,V),ee.balls);a.add(Se.group);for(const x of Se.obstacles)me.push(x);await n();const De=[];for(const x of I.lanterns.filter(A=>A.hanging)){const A=new as(16761993,1.3,6.5,2);A.position.set(x.x,x.y-.9,x.z),A.castShadow=!1,a.add(A),De.push(A)}const ze=[];{const[x,A]=re(Me,He/2,0);ze.push([x,A,Me.ax,Me.az,He/2,xe,Yt,2.4]);const[V,Z]=re(_e,We/2,0);ze.push([V,Z,_e.ax,_e.az,We/2,Ae,Ct,2.2])}ze.forEach((x,A)=>{ie.uCoverA.value[A].set(x[0],x[1],x[2],x[3]),ie.uCoverB.value[A].set(x[4],x[5],x[6],x[7])});const ge=ze.map(x=>({cx:x[0],cz:x[1],ax:x[2],az:x[3],halfLen:x[4]+1.2,halfWidth:x[5]+.2,height:x[6]+.2,density:.2}));{const x=Ee.a0,A=Ue.a1,[V,Z]=re(Me,(x+A)/2,0);ge.push({cx:V,cz:Z,ax:Me.ax,az:Me.az,halfLen:(A-x)/2,halfWidth:Ee.hw+.2,height:3.6,density:.18})}const Q=(x,A)=>{for(const V of ze){const Z=x-V[0],J=A-V[1],ce=Z*V[2]+J*V[3],be=-Z*V[3]+J*V[2];if(Math.abs(ce)<V[4]&&Math.abs(be)<V[5]+.1)return Math.min(1,(V[4]-Math.abs(ce))/2)}return 0},pe=(x,A)=>{for(const J of _t){const ce=x-J[0],be=A-J[1],fe=Math.cos(J[3]),se=Math.sin(J[3]);if(Math.abs(fe*ce+se*be)<J[2]&&Math.abs(-se*ce+fe*be)<(J===_t[0]?.6:J[2]*.86))return"pebble"}const[V,Z]=Je(Me,x,A);if(S0(V,Z)&&Math.abs(Z)>xe)return"tile";if(V>0&&V<1.65&&Z>.12&&Z<xe)return"rubber";for(const J of Ve)if(Be(J,x,A)&&J.kind===2)return"glaze";if(x>ue.x0&&x<ue.x1&&A>ue.z0&&A<ue.z1)return"deck";for(const J of $e)if(Pt(J,x,A).d<J.hw&&J.kind===2)return"glaze";return"tile"},ve=Ga([{f:Me,a0:.2,a1:He,c0:-xe+.05,c1:xe-.05,y0:we+.1,y1:Yt-.1,n:1400},{f:Me,a0:He,a1:Ue.a1,c0:-1.7,c1:Ue.hw,y0:we+.1,y1:3.3,n:1600}]);a.add(ve.group),o.add(a),t(1,"Ready");const $=[...Se.emitters,{x:ft[0],z:ft[1],kind:"pool"}];return{group:a,mats:r,arch:I,walkable:C,groundY:zo,surfaceAt:pe,coverAt:Q,airs:ge,lights:De,emitters:$,poolCentre:ft,motes:ve}}class Fa{constructor(t){G(this,"x",0);G(this,"z",0);G(this,"yaw",0);G(this,"pitch",0);G(this,"eye",1.62);G(this,"y",0);G(this,"vx",0);G(this,"vz",0);G(this,"phase",0);G(this,"crouchT",0);G(this,"yawVel",0);G(this,"dip",0);G(this,"lastGround",0);G(this,"onStep",null);G(this,"speed",0);this.env=t}teleport(t,e,a,r,n){this.x=t,this.z=e,this.yaw=a*Math.PI/180,this.pitch=r*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(t,e),this.y=n!==void 0?n-this.eye:this.lastGround}update(t,e,a){var ee;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(t,.001)*.15;const r=e.crouch?1:0;this.crouchT+=(r-this.crouchT)*Math.min(1,t*8);const n=e.crouch?.75:e.run?2.7:1.4,s=Math.sin(this.yaw),i=-Math.cos(this.yaw),c=Math.cos(this.yaw),l=Math.sin(this.yaw);let u=s*e.move.y+c*e.move.x,h=i*e.move.y+l*e.move.x;const d=Math.hypot(u,h);d>1&&(u/=d,h/=d);const f=u*n,b=h*n,j=d>.01?7:9;this.vx+=(f-this.vx)*Math.min(1,t*j),this.vz+=(b-this.vz)*Math.min(1,t*j);const _=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*t/.08));for(let me=0;me<_;me++){const C=this.vx*t/_,Se=this.vz*t/_,De=this.x+C,ze=this.z+Se;this.env.walkable(De,ze)?(this.x=De,this.z=ze):this.env.walkable(De,this.z)?(this.x=De,this.vz*=.5):this.env.walkable(this.x,ze)?(this.z=ze,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}this.speed=Math.hypot(this.vx,this.vz);const I=this.env.groundY(this.x,this.z);Math.abs(I-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=I,this.y+=(I-this.y)*Math.min(1,t*10),this.dip*=Math.exp(-t*7);const oe=this.phase;this.phase+=this.speed*t*(e.run?2.15:2.6),Math.floor(oe/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((ee=this.onStep)==null||ee.call(this,this.speed))}apply(t,e,a){const r=this.eye-(this.eye-1.05)*this.crouchT,n=e,s=Math.min(1,this.speed/2.7),i=Math.abs(Math.sin(this.phase))*(.022+.03*s)*n*Math.min(1,this.speed/.6),c=Math.sin(this.phase)*.012*n*Math.min(1,this.speed/.6),l=Math.sin(a*1.6)*.004*n,u=Math.cos(this.yaw),h=Math.sin(this.yaw);t.position.set(this.x+u*c,this.y+r+i+l-this.dip*n,this.z+h*c),t.rotation.order="YXZ";const d=ns.clamp(-this.yawVel*.012,-.05,.05)*n+Math.sin(this.phase*.5)*.004*n*s;t.rotation.set(this.pitch+Math.sin(a*.9)*.002*n,-this.yaw,d)}}function ho(o,t,e=!1){const a=Math.floor(o.sampleRate*t),r=o.createBuffer(2,a,o.sampleRate);for(let n=0;n<2;n++){const s=r.getChannelData(n);let i=0,c=0,l=0;for(let u=0;u<a;u++){const h=Math.random()*2-1;e?(i=.99765*i+h*.099,c=.963*c+h*.2965,l=.57*l+h*1.0526,s[u]=(i+c+l+h*.1848)*.18):s[u]=h}}return r}function fo(o,t,e){const a=Math.floor(o.sampleRate*t),r=o.createBuffer(2,a,o.sampleRate);for(let n=0;n<2;n++){const s=r.getChannelData(n);for(let i=0;i<a;i++){const c=i/o.sampleRate;s[i]=(Math.random()*2-1)*Math.pow(1-c/t,3)*.5}for(const i of e){const c=Math.floor((i+n*.0031)*o.sampleRate);c<a&&(s[c]+=.6*(1-i/t))}}return r}class _a{constructor(t,e){G(this,"ctx",null);G(this,"master");G(this,"dry");G(this,"wetIn");G(this,"wetOut");G(this,"passageSend");G(this,"courtSend");G(this,"noise");G(this,"pink");G(this,"cicadas",[]);G(this,"poolGain");G(this,"poolPanner");G(this,"nextSwift",0);G(this,"enabled",!0);this.emitters=t,this.pool=e}start(){if(this.ctx){this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e,this.noise=ho(e,3),this.pink=ho(e,6,!0);const a=e.createBiquadFilter();a.type="highpass",a.frequency.value=36;const r=e.createDynamicsCompressor();r.threshold.value=-18,r.ratio.value=3,this.master=e.createGain(),this.master.gain.value=this.enabled?.9:0,this.master.connect(a).connect(r).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const n=e.createConvolver();n.buffer=fo(e,.75,[.009,.018,.027,.041,.055]);const s=e.createConvolver();s.buffer=fo(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(n).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(s).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(t){this.enabled=t,this.ctx&&this.master.gain.setTargetAtTime(t?.9:0,this.ctx.currentTime,.1)}loop(t,e=1){const a=this.ctx.createBufferSource();return a.buffer=t,a.loop=!0,a.playbackRate.value=e,a.loopStart=Math.random()*.5,a.start(0,Math.random()*t.duration),a}panner(t,e,a,r=3,n=1.2){const s=this.ctx.createPanner();return s.panningModel="HRTF",s.distanceModel="inverse",s.refDistance=r,s.rolloffFactor=n,s.positionX.value=t,s.positionY.value=e,s.positionZ.value=a,s}beds(){const t=this.ctx;{const r=this.loop(this.pink,1),n=t.createBiquadFilter();n.type="bandpass",n.frequency.value=1400,n.Q.value=.4;const s=t.createGain();s.gain.value=.05;const i=t.createOscillator();i.frequency.value=.07;const c=t.createGain();c.gain.value=.035,i.connect(c).connect(s.gain),i.start(),r.connect(n).connect(s).connect(this.dry)}{const r=this.loop(this.pink,.6),n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=420;const s=t.createGain();s.gain.value=.05;const i=t.createOscillator();i.frequency.value=.11;const c=t.createGain();c.gain.value=.03,i.connect(c).connect(s.gain),i.start();const l=this.panner(-150,0,260,60,.3);r.connect(n).connect(s).connect(l).connect(this.dry)}const e=this.emitters.filter(r=>r.kind==="cicada"),a=[];for(const r of e)a.every(n=>Math.hypot(n.x-r.x,n.z-r.z)>12)&&a.push(r);for(const r of a.slice(0,7)){const n=this.loop(this.noise,1),s=t.createBiquadFilter();s.type="bandpass",s.frequency.value=4200+Math.random()*2500,s.Q.value=6;const i=t.createGain();i.gain.value=0;const c=t.createOscillator();c.type="square",c.frequency.value=55+Math.random()*60;const l=t.createGain();l.gain.value=.5,c.connect(l).connect(i.gain),c.start();const u=t.createGain();u.gain.value=0;const h=this.panner(r.x,3.5,r.z,2.5,1.4);n.connect(s).connect(i).connect(u).connect(h),h.connect(this.dry),h.connect(this.wetIn),this.cicadas.push({g:u,p:h,x:r.x,z:r.z})}{const r=this.loop(this.noise,.5),n=t.createBiquadFilter();n.type="bandpass",n.frequency.value=600,n.Q.value=3,this.poolGain=t.createGain(),this.poolGain.gain.value=0;const s=t.createOscillator();s.frequency.value=.6;const i=t.createGain();i.gain.value=300,s.connect(i).connect(n.frequency),s.start(),this.poolPanner=this.panner(this.pool[0],0,this.pool[1],3,1.5),r.connect(n).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.nextSwift=t.currentTime+3}swifts(t,e){const a=this.ctx,r=3+Math.floor(Math.random()*5),n=a.currentTime,s=Math.random()*Math.PI*2;for(let i=0;i<r;i++){const c=1.2+Math.random()*1.2,l=n+Math.random()*1.2,u=this.panner(t+Math.cos(s)*30,14+Math.random()*6,e+Math.sin(s)*30,6,1);u.positionX.linearRampToValueAtTime(t-Math.cos(s)*30,l+c),u.positionZ.linearRampToValueAtTime(e-Math.sin(s)*30,l+c);for(let h=0;h<6;h++){const d=l+h*(c/6)+Math.random()*.05,f=a.createOscillator(),b=3600+Math.random()*2400;f.frequency.setValueAtTime(b,d),f.frequency.exponentialRampToValueAtTime(b*1.35,d+.07);const j=a.createOscillator();j.frequency.value=70+Math.random()*40;const _=a.createGain();_.gain.value=600,j.connect(_).connect(f.frequency);const I=a.createGain();I.gain.setValueAtTime(0,d),I.gain.linearRampToValueAtTime(.03,d+.01),I.gain.exponentialRampToValueAtTime(5e-4,d+.09),f.connect(I).connect(u),f.start(d),j.start(d),f.stop(d+.1),j.stop(d+.1)}u.connect(this.dry),u.connect(this.wetIn)}}step(t,e,a){if(!this.ctx||!this.enabled)return;const r=this.ctx,n=r.currentTime,s=r.createBufferSource();s.buffer=this.noise;const i=r.createBiquadFilter(),c=r.createBiquadFilter(),l=r.createGain(),u=(a?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);let h=.06;switch(t){case"glaze":i.type="bandpass",i.frequency.value=3200,i.Q.value=1.5,h=.09;break;case"pebble":i.type="bandpass",i.frequency.value=2200,i.Q.value=.6,h=.12;break;case"rubber":i.type="lowpass",i.frequency.value=320,i.Q.value=.7,h=.08;break;case"deck":i.type="bandpass",i.frequency.value=1500,i.Q.value=1,h=.05;break;default:i.type="bandpass",i.frequency.value=2400,i.Q.value=1.1,h=.06}if(c.type="peaking",c.frequency.value=350,c.gain.value=8,l.gain.setValueAtTime(0,n),l.gain.linearRampToValueAtTime(.32*u,n+.004),l.gain.exponentialRampToValueAtTime(.001,n+h),s.playbackRate.value=.94+Math.random()*.12,s.connect(i).connect(c).connect(l),l.connect(this.dry),l.connect(this.wetIn),s.start(n,Math.random()*2,h+.02),t==="pebble")for(let d=1;d<3;d++){const f=r.createBufferSource();f.buffer=this.noise;const b=r.createGain();b.gain.setValueAtTime(0,n+d*.025),b.gain.linearRampToValueAtTime(.12*u,n+d*.025+.003),b.gain.exponentialRampToValueAtTime(.001,n+d*.025+.04),f.connect(i),f.connect(b).connect(this.dry),f.start(n+d*.025,Math.random()*2,.05)}}update(t,e,a,r,n,s){if(!this.ctx)return;const i=this.ctx,c=i.listener,l=i.currentTime;c.positionX&&(c.positionX.setTargetAtTime(t,l,.05),c.positionY.setTargetAtTime(e,l,.05),c.positionZ.setTargetAtTime(a,l,.05),c.forwardX.setTargetAtTime(Math.sin(r),l,.05),c.forwardY.value=0,c.forwardZ.setTargetAtTime(-Math.cos(r),l,.05),c.upX.value=0,c.upY.value=1,c.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*n,l,.3),this.courtSend.gain.setTargetAtTime(.25*(1-n),l,.3),this.cicadas.forEach((h,d)=>{const f=Math.max(0,Math.sin(s*(.09+d*.013)+d*2.1));h.g.gain.setTargetAtTime(.05*f*f*(1-.6*n),l,.5)});const u=Math.hypot(t-this.pool[0],a-this.pool[1]);this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-u/14),l,.4),l>this.nextSwift&&(n<.5&&this.swifts(t,a),this.nextSwift=l+10+Math.random()*20)}}Vs();const ke=o=>document.getElementById(o);function Bt(o,t){ke("loader-bar").style.width=Math.round(o*100)+"%",ke("loader-text").textContent=t}function A0(o){const t=ke("fatal");t.hidden=!1,t.innerHTML="<div><h2>The pilot cannot start</h2><p>"+o+"</p></div>",ke("loader").hidden=!0}const Na=()=>new Promise(o=>requestAnimationFrame(()=>o())),r0=q0[0];function Ia(o,t){if(Be(Ve[1],o,t)||Be(Ve[2],o,t))return"Calle Elena · covered walkway";if(Be(Ve[3],o,t))return"Calle Miguel · covered passage";if(o>ue.x0&&o<ue.x1&&t>ue.z0&&t<ue.z1)return"North pool";let e="",a=9;for(const r of $e){const n=Pt(r,o,t).d;n<a&&(a=n,e=r.name)}return e}async function Ua(){const o=ds();{const m=new URLSearchParams(location.search);m.get("el")&&(Nt.el=Number(m.get("el"))),m.get("az")&&(Nt.az=Number(m.get("az")))}Wt&&document.body.classList.add("touch"),o.hud||document.body.classList.add("nohud");const t=ke("view"),e=new H0(o.time?{time:o.time}:{});o.quality?e.value.quality=o.quality:Wt&&!localStorage.getItem("villacana-pilot-settings-v2")&&(e.value.quality=H0.defaultQuality(!0)),(o.cam||!o.hud)&&(e.value.flashlight=!1);let a;try{a=new Es(t,()=>e.value)}catch(m){A0("WebGL 2 is required. "+m.message);return}if(!a.caps.webgl2||!a.caps.halfFloat){A0("This browser lacks WebGL 2 with half-float render targets.");return}a.debug=o.debug;const r=a.renderer,n=new D0,s=new rs(62,16/9,.05,400);n.add(s),Bt(.05,"Lighting the sky");const i=new Us(r);n.add(i.dome);const c=new is(16777215,1);c.castShadow=!0,n.add(c,c.target),a.sun=c;const l=new cs(16773596,0,22,.42,.55,1.6);l.position.set(.12,-.18,0),l.target.position.set(0,-.3,-4),s.add(l,l.target);let u=r0.shafts??1;a.viewEV=r0.ev??0;let h=W0(e.value.time);const d=()=>{h=W0(e.value.time),c.color.copy(h.colour),c.intensity=ie.uSunIntensity.value,a.sunColor.copy(h.colour).multiplyScalar(ie.uSunIntensity.value/7),a.shaftGain=(e.value.time==="golden"?3.45:1)*u,a.flare=e.value.time==="midday"?.5:1,Ws(c,h.dir,Rt[e.value.quality].shadowSize),r.shadowMap.needsUpdate=!0,i.refreshEnvironment(n);const m=Math.max(.1,Math.sin(h.sun.elevation*Math.PI/180)),z=ie.uSunIntensity.value*Math.pow(m,.6)*.42*(1+.9*ie.uSkyWarm.value);ie.uGroundBounce.value.setRGB(h.colour.r*.4*z,h.colour.g*.26*z,h.colour.b*.17*z)},f=Rt[e.value.quality];a.setQuality(f);const b=()=>Math.min(window.devicePixelRatio||1,2),j=()=>o.w&&o.h?[o.w,o.h]:[window.innerWidth,window.innerHeight],_=()=>{const[m,z]=j();a.fit(m,z,o.w?1:b()),s.aspect=m/z,s.fov=m<z?78:62,s.updateProjectionMatrix()};_(),d(),Bt(.15,"Building Calle Elena"),await Na();const I=await La(n,(m,z)=>Bt(.15+.7*m,z),f);a.setAirBoxes(I.airs),r.shadowMap.needsUpdate=!0;const oe=new Fa({walkable:I.walkable,groundY:I.groundY}),ee=new _a(I.emitters,I.poolCentre),me=fs(o.cam),C=(m,z=!0)=>{oe.teleport(m.x,m.z,m.yaw,m.pitch,m.y);const H=m.time??"golden";z&&(a.viewEV=m.ev??0);const ne=m.sunEl??NaN,te=m.sunAz??NaN,Pe=z?m.warm??0:ie.uSkyWarm.value,de=!(Object.is(Mt.el,ne)&&Object.is(Mt.az,te))||Pe!==ie.uSkyWarm.value;if(ie.uSkyWarm.value=Pe,z&&(u=m.shafts??1,a.shaftGain=(e.value.time==="golden"?3.45:1)*u,Mt.el=ne,Mt.az=te),z&&(!o.time&&e.value.time!==H||de)){o.time||(e.value.time=H),d();const Ie=document.getElementById("s-time");Ie&&(Ie.value=H)}if(a.glareWorld=null,a.glareAmt=0,z&&m.glare){oe.apply(s,0,0),s.updateMatrixWorld();const Ke=new ye(m.glare[0]*2-1,m.glare[1]*2-1,.5).unproject(s).sub(s.position).normalize();a.glareWorld=s.position.clone().addScaledVector(Ke,11),a.glareAmt=m.glare[2]}const Ne=ke("compare");Ne.src="photos-ref/"+m.photo+".jpg"};C(me??r0,!!me),oe.apply(s,0,0),Bt(.92,"Compiling shaders"),await r.compileAsync(n,s),Bt(1,"Ready"),ke("loader").hidden=!0;let Se=o.autostart||!o.hud?"play":"title",ze=!!me&&(!o.hud||o.autostart)&&!o.hud;const ge=new Set,Q={move:new Xe,run:!1,crouch:!1,lookDX:0,lookDY:0};let pe=!1,ve=!1;const $={id:-1,x:0,y:0,cx:0,cy:0},x={id:-1,x:0,y:0};let A=!1,V=0,Z=0;const J=.0022,ce=ke("hud"),be=ke("panel"),fe=ke("title"),se=m=>{const z=ke("toast");z.textContent=m,z.classList.add("show"),clearTimeout(se.h),se.h=window.setTimeout(()=>z.classList.remove("show"),1800)},g=m=>{Se=m,fe.hidden=m!=="title",ce.hidden=m==="title"||!o.hud,be.hidden=m!=="pause",m!=="play"&&document.pointerLockElement&&document.exitPointerLock()};g(Se);const y=()=>{if(!(Wt||!o.hud))try{const m=t.requestPointerLock();m&&typeof m.catch=="function"&&m.catch(()=>{})}catch{}};ke("explore").addEventListener("click",()=>{ee.start(),ee.setEnabled(e.value.sound),ze=!1,g("play"),y()});const F=()=>g("pause");ke("title-gear").addEventListener("click",F),ke("btn-pause").addEventListener("click",F),ke("panel-close").addEventListener("click",()=>g(fe.hidden||Se!=="title"?"play":"title")),ke("btn-resume").addEventListener("click",()=>{ee.start(),g("play"),y()}),ke("btn-restart").addEventListener("click",()=>{C(r0),g("play"),y(),se("Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&Se==="play"&&!Wt&&g("pause")}),t.addEventListener("click",()=>{Se==="play"&&!document.pointerLockElement&&y()}),window.addEventListener("keydown",m=>{var z,H;ge.add(m.code),m.code==="Escape"&&(Se==="pause"?(g("play"),y()):Se==="play"&&g("pause")),Se==="play"&&(m.code==="KeyF"&&!m.shiftKey&&(e.set("flashlight",!e.value.flashlight),se(e.value.flashlight?"Torch on":"Torch off")),m.code==="KeyF"&&m.shiftKey&&((H=(z=document.documentElement).requestFullscreen)==null||H.call(z)),m.code==="KeyG"&&(e.set("bounce",!e.value.bounce),se(e.value.bounce?"Bounced light on":"Bounced light off")),m.code==="KeyC"&&(pe=!pe),m.code==="KeyP"&&U())}),window.addEventListener("keyup",m=>ge.delete(m.code)),window.addEventListener("blur",()=>ge.clear()),document.addEventListener("mousemove",m=>{Se==="play"&&(document.pointerLockElement===t?(Q.lookDX+=m.movementX*J,Q.lookDY+=m.movementY*J):A&&(Q.lookDX+=(m.clientX-V)*J*1.4,Q.lookDY+=(m.clientY-Z)*J*1.4,V=m.clientX,Z=m.clientY))}),t.addEventListener("mousedown",m=>{A=!0,V=m.clientX,Z=m.clientY}),window.addEventListener("mouseup",()=>A=!1);const R=ke("stick"),O=R.querySelector("i");R.addEventListener("touchstart",m=>{const z=m.changedTouches[0],H=R.getBoundingClientRect();$.id=z.identifier,$.cx=H.left+H.width/2,$.cy=H.top+H.height/2,$.x=(z.clientX-$.cx)/(H.width/2),$.y=(z.clientY-$.cy)/(H.height/2),m.preventDefault()},{passive:!1});const K=m=>{for(const z of Array.from(m.changedTouches))if(z.identifier===$.id){const H=R.getBoundingClientRect();let ne=(z.clientX-$.cx)/(H.width/2),te=(z.clientY-$.cy)/(H.height/2);const Pe=Math.hypot(ne,te);Pe>1&&(ne/=Pe,te/=Pe),$.x=ne,$.y=te,O.style.transform="translate("+ne*34+"px,"+te*34+"px)"}else z.identifier===x.id&&(Q.lookDX+=(z.clientX-x.x)*.0048,Q.lookDY+=(z.clientY-x.y)*.0048,x.x=z.clientX,x.y=z.clientY);m.preventDefault()},X=m=>{for(const z of Array.from(m.changedTouches))z.identifier===$.id&&($.id=-1,$.x=$.y=0,O.style.transform=""),z.identifier===x.id&&(x.id=-1)};t.addEventListener("touchstart",m=>{if(Se!=="play")return;const z=m.changedTouches[0];x.id<0&&(x.id=z.identifier,x.x=z.clientX,x.y=z.clientY),m.preventDefault()},{passive:!1}),window.addEventListener("touchmove",K,{passive:!1}),window.addEventListener("touchend",X),window.addEventListener("touchcancel",X),ke("btn-crouch").addEventListener("click",()=>pe=!pe),ke("btn-run").addEventListener("click",()=>{ve=!ve,ke("btn-run").classList.toggle("on",ve)}),ke("btn-torch").addEventListener("click",()=>e.set("flashlight",!e.value.flashlight));const ae=[["exposure",m=>(m>=0?"+":"")+m.toFixed(1)+" EV"],["bodycam",m=>Math.round(m*100)+"%"],["motion",m=>Math.round(m*100)+"%"],["sharpness",m=>Math.round(m*100)+"%"]];for(const[m,z]of ae){const H=ke("s-"+m),ne=ke("o-"+m);H.value=String(e.value[m]),ne.textContent=z(Number(H.value)),H.addEventListener("input",()=>{e.set(m,Number(H.value)),ne.textContent=z(Number(H.value))})}const Y=ke("s-quality"),p=()=>Y.querySelectorAll("button").forEach(m=>m.classList.toggle("on",m.dataset.q===e.value.quality));p(),Y.querySelectorAll("button").forEach(m=>m.addEventListener("click",()=>{const z=m.dataset.q;e.set("quality",z),a.setQuality(Rt[z]),_(),d(),p(),se(Rt[z].label)}));const v=ke("s-time");v.value=e.value.time,v.addEventListener("change",()=>{e.set("time",v.value),d()});const L=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[m,z]of L){const H=ke(m);H.checked=!!e.value[z],H.addEventListener("change",()=>e.set(z,H.checked))}e.on((m,z)=>{for(const[H,ne]of L)ne===z&&(ke(H).checked=!!m[ne]);z==="sound"&&ee.setEnabled(m.sound)});const M=ke("photo-views");for(const m of q0){const z=document.createElement("button");z.innerHTML="<b>"+m.id+"</b>"+m.label,z.title=m.note+" ("+m.photo+")",z.addEventListener("click",()=>{C(m),g("play"),y()}),M.appendChild(z)}const q=ke("t-compare");q.addEventListener("change",()=>ke("compare").hidden=!q.checked);const U=()=>{a.render(n,s,{time:performance.now()/1e3,dt:1/60});const m=t.toDataURL("image/jpeg",.92),z=document.createElement("a"),H=new Date,ne=te=>String(te).padStart(2,"0");z.download="villacana-"+H.getFullYear()+"-"+ne(H.getMonth()+1)+"-"+ne(H.getDate())+"T"+ne(H.getHours())+"-"+ne(H.getMinutes())+"-"+ne(H.getSeconds())+".jpg",z.href=m,z.click(),se("Still saved")};ke("btn-save").addEventListener("click",U),window.addEventListener("resize",_);let S=performance.now(),P=0,W=0,N=0,k=0,E="",B=0;const D={camera:s,pipeline:a,scene:n,store:e,world:I,player:oe,frames:0,fps:0,openPanel:F,goHero:C};window.__pilot=D;const T=m=>{const z=Math.min(.1,(m-S)/1e3);S=m;const H=m/1e3;ie.uTime.value=H;const ne=e.value;if(ie.uBounce.value+=((ne.bounce?1:0)-ie.uBounce.value)*Math.min(1,z*6),l.intensity=ne.flashlight?14:0,Se==="play"&&!ze){const te=Pe=>ge.has(Pe)?1:0;Q.move.set(te("KeyD")-te("KeyA")+$.x,te("KeyW")+te("ArrowUp")-te("KeyS")-te("ArrowDown")-$.y),Q.lookDX+=(te("ArrowRight")-te("ArrowLeft"))*z*1.8,Q.run=ge.has("ShiftLeft")||ge.has("ShiftRight")||ve||Math.hypot($.x,$.y)>.95,Q.crouch=pe,oe.update(z,Q,ne.motion)}else Se==="title"&&(Q.lookDX=Math.sin(H*.15)*6e-4,Q.lookDY=0,Q.move.set(0,0),oe.update(z,Q,ne.motion));if(Q.lookDX=0,Q.lookDY=0,oe.apply(s,ze?0:ne.motion,H),i.follow(s),ee.update(s.position.x,s.position.y,s.position.z,oe.yaw,I.coverAt(oe.x,oe.z),H),Se==="play"&&o.hud){const te=Ia(oe.x,oe.z);te!==E&&(E=te,B=H,ke("place").textContent=te),ke("place").style.opacity=H-B<3.5?"1":"0"}I.motes.group.visible=ne.shafts,I.motes.bind(c,a.height/(2*Math.tan(s.fov*Math.PI/360))),a.render(n,s,{time:H,dt:z}),P++,k++,N+=z,N>1&&(W=k/N,k=0,N=0),D.frames=P,D.fps=Math.round(W),requestAnimationFrame(T)};oe.onStep=m=>ee.step(I.surfaceAt(oe.x,oe.z),m,Q.crouch),requestAnimationFrame(T)}Ua().catch(o=>A0(String(o&&o.message?o.message:o)));
