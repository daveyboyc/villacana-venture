var ko=Object.defineProperty;var Po=(o,e,t)=>e in o?ko(o,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[e]=t;var P=(o,e,t)=>Po(o,typeof e!="symbol"?e+"":e,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{C as Z,V as At,a as ct,D as To,R as ye,H as ie,B as Lt,F as at,O as Co,S as Se,M as st,b as ho,W as fo,L as se,c as Pt,d as Dt,U as Be,e as Ao,f as Do,N as Ro,g as Lo,P as Eo,h as Go,i as _o,I as qo,j as Fo,k as Io,l as Bo,m as Uo,n as Ue,o as No,p as Vo,q as Me,r as Oo,s as po,t as vo,G as Zt,u as jo,E as Wo,v as mo,w as Ho,x as Yo,Q as go,y as wo,z as Xo,T as Ko,A as Qo,J as xo,K as Zo,X as $o,Y as Jo,Z as t0,_ as e0,$ as o0,a0 as n0,a1 as s0}from"./three.module-B5jcfK_p.js";import{i as Ne}from"./polygon-clipping.esm-B4HvDXQ4.js";const Et={x0:-186,x1:-130,z0:14,z1:88},te={x0:-250,x1:-100,z0:-20,z1:140},a0=36.4552,r0=-5.05,ze=[{id:"H1",label:"Into the sun",photo:"IMG_2520",x:-155.81,z:39.66,yaw:241,pitch:1,fov:62,note:"Covered walkway from the top of the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240,pitch:-13,fov:62,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.51,z:69.21,yaw:162,pitch:3,fov:62,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-150.3,z:44,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-169.7,z:27.9,yaw:308,pitch:-10,fov:62,note:"North pool deck, clover pool and glass fence"}];function i0(o){if(!o)return null;const e=o.toUpperCase();return ze.find(t=>t.id===e)??null}const Bt={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:0,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:36,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:48,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:72,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},ee={grain:.019,halo:.032,fringe:62e-5,distort:.103},Ve={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"neutral"};function c0(){const o=new URLSearchParams(location.search),e=o.get("q"),t=o.get("t"),s=r=>{const a=o.get(r);return a?Number(a):null};return{cam:o.get("cam"),hud:o.get("hud")!=="0",quality:e&&e in Bt?e:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:o.get("autostart")==="1"||o.has("cam"),w:s("w"),h:s("h"),debug:o.get("debug")}}const Yt=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function oe(){const o=new To(new Uint16Array(4),1,1,1);return o.format=ye,o.type=ie,o.needsUpdate=!0,o}const Y={uTime:{value:0},uSunDir:{value:new ct(0,1,0)},uSunColor:{value:new Z(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new Z(.8,.6,.4)},uSkyZenith:{value:new Z(.1,.2,.4)},uSkyGlow:{value:new Z(1,.5,.2)},uSkyGround:{value:new Z(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:oe()},uProbeB:{value:oe()},uProbeC:{value:oe()},uProbeD:{value:oe()},uProbeOrigin:{value:new ct(0,0,0)},uProbeSize:{value:new ct(1,1,1)},uProbeOn:{value:0},uPcss:{value:new At(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new At(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new At(0,0,-100,1))},uGroundBounce:{value:new Z(.25,.14,.08)}},ke=new Lt;ke.setAttribute("position",new at([-1,-1,0,3,-1,0,-1,3,0],3));ke.setAttribute("uv",new at([0,0,2,0,0,2],2));const l0="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",$t=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,u0=new Co(-1,1,1,-1,0,1),bo=new Se,Pe=new st(ke,void 0);Pe.frustumCulled=!1;bo.add(Pe);function Tt(o,e,t={}){return new ho({vertexShader:l0,fragmentShader:o,uniforms:e,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Ct(o,e,t){Pe.material=e,o.setRenderTarget(t),o.render(bo,u0)}function Rt(o,e,t={}){return new fo(Math.max(1,Math.floor(o)),Math.max(1,Math.floor(e)),{type:ie,format:ye,minFilter:se,magFilter:se,depthBuffer:!1,generateMipmaps:!1,...t})}const h0=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${$t}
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
}`,f0=`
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
}`;class p0{constructor(e,t){P(this,"rt");P(this,"tmp");P(this,"gtao");P(this,"blur");P(this,"frame",0);this.rt=Rt(e,t,{type:Be}),this.tmp=Rt(e,t,{type:Be}),this.gtao=Tt(h0,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Dt},uProj:{value:new Dt},uRes:{value:new Pt(e,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Tt(f0,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new Pt(1/e,1/t)},uProjInv:{value:new Dt}})}resize(e,t){this.rt.setSize(e,t),this.tmp.setSize(e,t),this.gtao.uniforms.uRes.value.set(e,t),this.blur.uniforms.uTexel.value.set(1/e,1/t)}render(e,t,s,r){const a=this.gtao.uniforms;a.tDepth.value=s,a.tG.value=r,a.uProjInv.value.copy(t.projectionMatrixInverse),a.uProj.value.copy(t.projectionMatrix),a.uFrame.value=this.frame++%16,Ct(e,this.gtao,this.tmp);const n=this.blur.uniforms;n.tAO.value=this.tmp.texture,n.tDepth.value=s,n.uProjInv.value.copy(t.projectionMatrixInverse),Ct(e,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const d0=`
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
}`,v0=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class m0{constructor(e,t){P(this,"down",[]);P(this,"up",[]);P(this,"downMat");P(this,"upMat");P(this,"levels",5);this.downMat=Tt(d0,{tSrc:{value:null},uTexel:{value:new Pt},uClamp:{value:40}}),this.upMat=Tt(v0,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new Pt},uMix:{value:.9}}),this.build(e,t)}build(e,t){for(const s of[...this.down,...this.up])s.dispose();this.down=[],this.up=[];for(let s=0;s<this.levels;s++){const r=Math.pow(2,s+1);this.down.push(Rt(e/r,t/r)),this.up.push(Rt(e/r,t/r))}}resize(e,t){this.build(e,t)}get output(){return this.up[0].texture}render(e,t,s,r){let a=t,n=s,i=r;for(let l=0;l<this.levels;l++)this.downMat.uniforms.tSrc.value=a,this.downMat.uniforms.uTexel.value.set(1/n,1/i),Ct(e,this.downMat,this.down[l]),a=this.down[l].texture,n=this.down[l].width,i=this.down[l].height;let u=this.down[this.levels-1].texture,c=this.down[this.levels-1].width,h=this.down[this.levels-1].height;for(let l=this.levels-1;l>=0;l--)this.upMat.uniforms.tLow.value=u,this.upMat.uniforms.tHigh.value=this.down[l].texture,this.upMat.uniforms.uTexel.value.set(1/c,1/h),this.upMat.uniforms.uMix.value=l===this.levels-1?0:.85,Ct(e,this.upMat,this.up[l]),u=this.up[l].texture,c=this.up[l].width,h=this.up[l].height}dispose(){for(const e of[...this.down,...this.up])e.dispose()}}const g0=`
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
varying vec2 vUv;
${$t}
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
}`,w0=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
varying vec2 vUv;
${$t}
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
vec3 filmic(vec3 x){
  x *= 0.62;
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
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
  vec2 q = p * (1.0 + k * r2);
  vec2 uv = q * 0.5 + 0.5;
  float e = texture2D(tExp, vec2(0.5)).r * exp2(uEV);
  if (uAutoExp < 0.5) e = exp2(uEV) * 1.0;
  float fr = uFringe * uBodycam * r2 * 22.0;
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
  // white balance cooled at the low end to keep the amber of the sun
  float lm = luma(col);
  col *= mix(vec3(0.95, 0.985, 1.07), vec3(1.0), smoothstep(0.0, 0.18, lm));
  vec3 mapped = uTone < 0.5 ? neutral(col) : filmic(col);
  vec3 outc = oetf(clamp(mapped, 0.0, 1.0));
  // bodycam housing: soft falloff plus rounded-rectangle mask
  vec2 a = abs(p);
  float sup = pow(a.x, 5.0) + pow(a.y, 5.0);
  float housing = 1.0 - smoothstep(0.96, 1.02, pow(sup, 0.2)) * uBodycam;
  float fall = 1.0 - uBodycam * 0.28 * smoothstep(0.35, 1.5, r2 * 1.8);
  outc *= housing * fall;
  // grain, animated; dither
  float gn = ign(gl_FragCoord.xy + floor(uTime * 24.0) * 11.3) - 0.5;
  outc += gn * uGrain * (0.35 + 0.65 * (1.0 - lm / (lm + 0.5)));
  outc += (ign(gl_FragCoord.xy * 1.7 + 3.0) - 0.5) / 255.0;
  gl_FragColor = vec4(outc, 1.0);
}`;class x0{constructor(e,t){P(this,"merged");P(this,"merge");P(this,"comp");this.merged=Rt(e,t,{generateMipmaps:!0,minFilter:Ao}),this.merge=Tt(g0,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},uAO:{value:1},uShaft:{value:1},uSSR:{value:1}}),this.comp=Tt(w0,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},uRes:{value:new Pt(e,t)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:ee.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:ee.halo},uFringe:{value:ee.fringe},uDistort:{value:ee.distort},uAutoExp:{value:1}})}resize(e,t){this.merged.setSize(e,t),this.comp.uniforms.uRes.value.set(e,t)}mergeInputs(e,t,s,r,a,n){const i=this.merge.uniforms;i.tColor.value=t,i.tG.value=s,i.tAO.value=r,i.tShaft.value=a,i.tSSR.value=n,i.uAO.value=r?1:0,i.uShaft.value=a?1:0,i.uSSR.value=n?1:0,Ct(e,this.merge,this.merged)}finish(e,t,s,r,a){const n=this.comp.uniforms;n.tHdr.value=t,n.tBloom.value=s,n.tExp.value=r,n.uEV.value=a.ev,n.uBodycam.value=a.bodycam,n.uSharp.value=a.sharp,n.uGrain.value=a.grain,n.uTime.value=a.time,n.uTone.value=a.tone,n.uAutoExp.value=a.auto?1:0,Ct(e,this.comp,null)}dispose(){this.merged.dispose()}}const b0=`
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
    float hw = 1.0 + 0.6 * smoothstep(0.8, 3.0, l);
    sum += log2(l + 0.01) * w * hw; wsum += w * hw;
  }
  float avg = exp2(sum / wsum);
  float target = clamp(uKey / max(avg, 1e-3), 0.12, 7.0);
  float prev = texture2D(tPrev, vec2(0.5)).r;
  float tau = target < prev ? 0.35 : 0.9; // iris closes faster than it opens
  float e = uFirst > 0.5 ? target : mix(prev, target, 1.0 - exp(-uDt / tau));
  gl_FragColor = vec4(e, 0.0, 0.0, 1.0);
}`;class y0{constructor(){P(this,"a",Rt(1,1));P(this,"b",Rt(1,1));P(this,"mat");P(this,"first",1);this.mat=Tt(b0,{tColor:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.22},uSize:{value:new Pt(1,1)}})}get texture(){return this.a.texture}render(e,t,s,r,a){const n=this.mat.uniforms;n.tColor.value=t,n.tPrev.value=this.a.texture,n.uDt.value=Math.min(a,.1),n.uFirst.value=this.first,n.uSize.value.set(s,r),this.first=0,Ct(e,this.mat,this.b);const i=this.a;this.a=this.b,this.b=i}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const S0=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias;
uniform vec4 uAirA[2]; uniform vec4 uAirB[2];
varying vec2 vUv;
${$t}
float airDensity(vec3 p){
  float d = 0.0;
  for (int i = 0; i < 2; i++) {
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
  float len = min(length(w.xyz - uCam), 45.0);
  if (dep >= 0.99999) len = 45.0;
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
    float dens = 0.0032 * exp(-max(p.y, 0.0) * 0.28) + airDensity(p);
    sum += lit * dens * stepLen;
  }
  vec3 col = uSunColor * sum * phase * uGain;
  gl_FragColor = vec4(col, 1.0);
}`;class M0{constructor(e,t,s,r){P(this,"rt");P(this,"mat");P(this,"frame",0);P(this,"invVP",new Dt);this.rt=Rt(e,t);const a=[new At,new At],n=[new At,new At];r.slice(0,2).forEach((i,u)=>{a[u].set(i.cx,i.cz,i.halfLen,i.halfWidth),n[u].set(i.ax,i.az,i.density,i.height)}),this.mat=Tt(S0,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Dt},uCam:{value:new ct},uSunDir:{value:new ct},uSunColor:{value:new Z},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uAirA:{value:a},uAirB:{value:n}},{STEPS:String(s)})}setSteps(e){this.mat.defines.STEPS=String(e),this.mat.needsUpdate=!0}resize(e,t){this.rt.setSize(e,t)}render(e,t,s,r,a,n){const i=r.shadow.map;if(!i)return!1;const u=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),u.tDepth.value=s,u.tShadow.value=i.texture,u.uShadowMat.value.copy(r.shadow.matrix),u.uCam.value.copy(t.position),u.uSunDir.value.copy(r.position).sub(r.target.position).normalize(),u.uSunColor.value.copy(a),u.uFrame.value=this.frame++%32,u.uGain.value=n,u.uBias.value=Math.abs(r.shadow.bias)*1.5+2e-4,Ct(e,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const z0=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${$t}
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
}`;class k0{constructor(e,t,s){P(this,"rt");P(this,"mat");P(this,"frame",0);this.rt=Rt(e,t),this.mat=Tt(z0,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Dt},uProjInv:{value:new Dt},uFrame:{value:0}},{SSR_STEPS:String(s)})}resize(e,t){this.rt.setSize(e,t)}render(e,t,s,r,a){const n=this.mat.uniforms;n.tColor.value=s,n.tDepth.value=r,n.tG.value=a,n.uProj.value.copy(t.projectionMatrix),n.uProjInv.value.copy(t.projectionMatrixInverse),n.uFrame.value=this.frame++%16,Ct(e,this.mat,this.rt)}dispose(){this.rt.dispose()}}const P0=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class T0{constructor(e,t){P(this,"renderer");P(this,"sceneRT");P(this,"width",2);P(this,"height",2);P(this,"preset",Bt.balanced);P(this,"caps");P(this,"ao",null);P(this,"shafts",null);P(this,"ssr",null);P(this,"bloom");P(this,"exposure",new y0);P(this,"comp");P(this,"debugMat",Tt(P0,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));P(this,"airs",[]);P(this,"sun",null);P(this,"sunColor",new Z(1,1,1));P(this,"shaftGain",1);P(this,"preRender",[]);P(this,"debug",null);P(this,"fixedExposure",null);this.settings=t;const s=new Do({canvas:e,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=s,s.toneMapping=Ro,s.outputColorSpace=Lo,s.shadowMap.enabled=!0,s.shadowMap.type=Eo,s.shadowMap.autoUpdate=!1,s.autoClear=!0,s.setClearColor(0,1);const r=s.getContext(),a=typeof WebGL2RenderingContext<"u"&&r instanceof WebGL2RenderingContext;this.caps={webgl2:a,halfFloat:!!r.getExtension("EXT_color_buffer_half_float")||!!r.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:a?r.getParameter(r.MAX_SAMPLES):0}}setQuality(e){this.preset=e,this.build()}fit(e,t,s,r=1){let a=e*s,n=t*s;const i=this.preset.maxPixels,u=Math.min(1,Math.sqrt(i/(a*n)))*r;a=Math.max(2,Math.round(a*u)),n=Math.max(2,Math.round(n*u)),!(a===this.width&&n===this.height&&this.sceneRT)&&(this.width=a,this.height=n,this.renderer.setPixelRatio(1),this.renderer.setSize(a,n,!1),this.build())}build(){var c,h,l,d;const e=this.width,t=this.height,s=this.preset,r=Math.min(s.msaa,this.caps.maxSamples);this.caps.msaa=r,(c=this.sceneRT)==null||c.dispose();const a=new Go(e,t);a.type=_o,this.sceneRT=new fo(e,t,{type:ie,format:ye,count:2,samples:r,minFilter:se,magFilter:se,depthBuffer:!0,depthTexture:a,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const n=g=>[Math.max(2,Math.round(e*g)),Math.max(2,Math.round(t*g))];if((h=this.ao)==null||h.dispose(),this.ao=null,s.gtao!=="off"){const[g,R]=n(s.gtao==="half"?.5:1);this.ao=new p0(g,R)}(l=this.shafts)==null||l.dispose();const[i,u]=n(s.rayScale);if(this.shafts=new M0(i,u,s.steps,this.airs),(d=this.ssr)==null||d.dispose(),this.ssr=null,s.ssr!=="off"){const[g,R]=n(s.ssr==="half"?.5:1);this.ssr=new k0(g,R,s.ssr==="full"?40:28)}this.bloom?this.bloom.resize(e,t):this.bloom=new m0(e,t),this.comp?this.comp.resize(e,t):this.comp=new x0(e,t),this.exposure.reset()}setAirBoxes(e){this.airs=e,this.sceneRT&&this.build()}render(e,t,s){const r=this.renderer,a=this.settings();for(const d of this.preRender)d(r,e,t);r.setRenderTarget(this.sceneRT),r.setClearColor(0,1),r.clear(!0,!0,!0),r.render(e,t);const n=this.sceneRT.depthTexture,i=this.sceneRT.textures[0],u=this.sceneRT.textures[1];let c=null;this.ao&&a.ao&&(this.ao.render(r,t,n,u),c=this.ao.rt.texture);let h=null;this.shafts&&a.shafts&&this.sun&&this.shafts.render(r,t,n,this.sun,this.sunColor,this.shaftGain)&&(h=this.shafts.rt.texture);let l=null;this.ssr&&a.reflections&&(this.ssr.render(r,t,i,n,u),l=this.ssr.rt.texture),this.comp.mergeInputs(r,i,u,c,h,l),this.finishFrom(this.comp.merged.texture,s,a),r.setRenderTarget(null)}finishFrom(e,t,s){const r=this.renderer;if(this.bloom.render(r,e,this.width,this.height),this.exposure.render(r,this.comp.merged.texture,this.width,this.height,t.dt),this.debug){const a=this.debugMat.uniforms;let n=e;a.uMode.value=0,this.debug==="ao"&&this.ao?(n=this.ao.rt.texture,a.uMode.value=0):this.debug==="shafts"&&this.shafts?(n=this.shafts.rt.texture,a.uMode.value=2,a.uScale.value=1):this.debug==="g"?(n=this.sceneRT.textures[1],a.uMode.value=2,a.uScale.value=1):this.debug==="depth"?(n=this.sceneRT.depthTexture,a.uMode.value=1):this.debug==="ssr"&&this.ssr?(n=this.ssr.rt.texture,a.uMode.value=2):this.debug==="bloom"?(n=this.bloom.output,a.uMode.value=2,a.uScale.value=1):this.debug==="hdr"&&(n=this.sceneRT.textures[0],a.uMode.value=2,a.uScale.value=.3),a.tSrc.value=n,Ct(r,this.debugMat,null);return}this.comp.finish(r,e,this.bloom.output,this.exposure.texture,{ev:s.exposure,bodycam:s.bodycam,sharp:s.sharpness,grain:s.grain?.019:0,time:t.time,tone:s.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(e,t){const s=this.renderer,r=this.settings();for(const l of this.preRender)l(s,e,t);s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(e,t);const a=this.sceneRT.depthTexture,n=this.sceneRT.textures[0],i=this.sceneRT.textures[1];let u=null;this.ao&&r.ao&&(this.ao.render(s,t,a,i),u=this.ao.rt.texture);let c=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(s,t,a,this.sun,this.sunColor,this.shaftGain)&&(c=this.shafts.rt.texture);let h=null;return this.ssr&&r.reflections&&(this.ssr.render(s,t,n,a,i),h=this.ssr.rt.texture),this.comp.mergeInputs(s,n,i,u,c,h),this.comp.merged.texture}}const kt=Math.PI/180;function C0(o,e,t){const r=o.getTime()/864e5+24405875e-1-2451545,a=(280.46+.9856474*r)%360,n=(357.528+.9856003*r)%360*kt,i=(a+1.915*Math.sin(n)+.02*Math.sin(2*n))*kt,u=(23.439-4e-7*r)*kt,c=Math.asin(Math.sin(u)*Math.sin(i)),h=Math.atan2(Math.cos(u)*Math.sin(i),Math.cos(i)),d=((280.46061837+360.98564736629*r)%360+t)*kt-h,g=e*kt,R=Math.sin(g)*Math.sin(c)+Math.cos(g)*Math.cos(c)*Math.cos(d),G=Math.asin(R),A=Math.atan2(Math.sin(d),Math.cos(d)*Math.sin(g)-Math.tan(c)*Math.cos(g))+Math.PI;return{elevation:G/kt,azimuth:(A/kt%360+360)%360}}function A0(o){const e=o.elevation*kt,t=o.azimuth*kt;return[Math.sin(t)*Math.cos(e),Math.sin(e),-Math.cos(t)*Math.cos(e)]}function D0(o){const e=Math.max(o,1.5),t=1/(Math.sin(e*kt)+.15*Math.pow(e+3.885,-1.253)),r=[.115,.17,.27].map(n=>Math.exp(-n*t)),a=Math.max(...r);return[r[0]/a,r[1]/a,r[2]/a]}const R0={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.62,.38],zenith:[.1,.2,.46],glow:[1,.5,.18],ground:[.22,.15,.11],sunPower:7},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.88,.74,.58],zenith:[.16,.32,.7],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.7,.82,.98],zenith:[.2,.4,.86],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}};function Oe(o){const e=R0[o],t=C0(new Date(e.when),a0,r0),s=A0(t),r=new ct(s[0],s[1],s[2]).normalize(),a=D0(t.elevation),n=new Z(a[0],a[1],a[2]);return Y.uSunDir.value.copy(r),Y.uSunColor.value.copy(n),Y.uSunIntensity.value=e.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),Y.uSkyHorizon.value.setRGB(...e.horizon),Y.uSkyZenith.value.setRGB(...e.zenith),Y.uSkyGlow.value.setRGB(...e.glow),Y.uSkyGround.value.setRGB(...e.ground),{preset:o,sun:t,dir:r,colour:n}}const L0=`
uniform vec3 uSunDir; uniform vec3 uSkyHorizon; uniform vec3 uSkyZenith; uniform vec3 uSkyGlow; uniform vec3 uSkyGround;
vec3 skyRad(vec3 d) {
  float mu = max(dot(d, uSunDir), 0.0);
  float up = clamp(d.y, 0.0, 1.0);
  vec3 col = mix(uSkyHorizon, uSkyZenith, pow(up, 0.42));
  float lowSky = 1.0 - 0.55 * clamp(d.y * 2.5, 0.0, 1.0);
  col += uSkyGlow * (pow(mu, 5.0) * 0.32 + pow(mu, 32.0) * 1.1) * lowSky;
  col = mix(col, uSkyGround, smoothstep(0.0, -0.1, d.y));
  return col;
}`,E0=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,je=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc;
${L0}
float h1(float x){ return fract(sin(x*127.1)*43758.5453); }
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
}`;function We(o,e){const t={};o&&(t.MRT="1"),e&&(t.DISC="1",t.MOUNTAINS="1");const s=o?je:je.replace("layout(location = 1) out highp vec4 gNormal;","");return new ho({vertexShader:E0,fragmentShader:s,defines:t,uniforms:{uSunDir:Y.uSunDir,uSunColor:Y.uSunColor,uSkyHorizon:Y.uSkyHorizon,uSkyZenith:Y.uSkyZenith,uSkyGlow:Y.uSkyGlow,uSkyGround:Y.uSkyGround,uDisc:{value:60}},side:Uo,depthWrite:!1,depthTest:!1,toneMapped:!1})}class G0{constructor(e){P(this,"dome");P(this,"cubeRT");P(this,"cubeCam");P(this,"capScene",new Se);P(this,"pmrem");P(this,"envRT",null);this.renderer=e;const t=new qo(1,3);this.dome=new st(t,We(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const s=new st(t,We(!1,!1));s.frustumCulled=!1,this.capScene.add(s),this.cubeRT=new Fo(128,{type:ie,generateMipmaps:!1}),this.cubeCam=new Io(.1,10,this.cubeRT),this.pmrem=new Bo(e)}refreshEnvironment(e){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,e.environment=t.texture}follow(e){this.dome.position.copy(e.position),this.dome.scale.setScalar(100)}}function _0(){const o=Ue.shadowmap_pars_fragment;if(o.includes("PILOT_PCSS"))return;const e=`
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
float getShadowOrig(`;Ue.shadowmap_pars_fragment=o.replace("float getShadow(",e)}function q0(o,e,t){const s=new ct((Et.x0+Et.x1)/2,2,(Et.z0+Et.z1)/2);o.target.position.copy(s),o.target.updateMatrixWorld();const r=s.clone().addScaledVector(e,200);o.position.copy(r),o.updateMatrixWorld();const a=o.shadow.camera;a.position.copy(r),a.lookAt(s),a.updateMatrixWorld(!0);const n=a.matrixWorldInverse.copy(a.matrixWorld).invert(),i=[Et.x0-3,Et.x1+3],u=[Et.z0-3,Et.z1+3];let c=1/0,h=-1/0,l=1/0,d=-1/0;const g=new ct;for(const f of i)for(const y of u)for(const b of[-.5,8])g.set(f,b,y).applyMatrix4(n),c=Math.min(c,g.x),h=Math.max(h,g.x),l=Math.min(l,g.y),d=Math.max(d,g.y);let R=1/0,G=-1/0;for(const f of[te.x0,te.x1])for(const y of[te.z0,te.z1])for(const b of[-1,14])g.set(f,b,y).applyMatrix4(n),R=Math.min(R,-g.z),G=Math.max(G,-g.z);a.left=c,a.right=h,a.bottom=l,a.top=d,a.near=Math.max(.5,R-5),a.far=G+5,a.updateProjectionMatrix();const A=h-c,S=d-l,N=t/Math.max(A,S),O=Math.min(t,Math.max(256,Math.ceil(A*N/64)*64)),V=Math.min(t,Math.max(256,Math.ceil(S*N/64)*64));o.shadow.mapSize.set(O,V),o.shadow.map&&(o.shadow.map.dispose(),o.shadow.map=null);const U=a.far-a.near,x=Math.max(A,S)/t;return o.shadow.bias=-.03/U,o.shadow.normalBias=x*1.6,o.shadow.radius=1,Y.uPcss.value.set(U,x,2*Math.tan(.265*Math.PI/180),14),{range:U,texelM:x}}const He="villacana-pilot-settings-v1";class Ye{constructor(e={}){P(this,"value");P(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem(He)??"{}")}catch{}this.value={...Ve,...t,...e},this.value.quality in Bt||(this.value.quality=Ve.quality)}set(e,t){if(this.value[e]!==t){this.value[e]=t;try{localStorage.setItem(He,JSON.stringify(this.value))}catch{}for(const s of this.listeners)s(this.value,e)}}on(e){this.listeners.push(e)}static defaultQuality(e){return e?"performance":"balanced"}}const F0=`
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
`,I0=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,B0=`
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
  vec3 pEnvD = pEnv * 0.9 * ( 1.0 - 0.86 * pCov );
  // warm bounce off the sunlit terracotta: from below in the open, from floor and walls inside the passages
  vec3 pBounce = uGroundBounce * uBounce * ( ( 0.55 - 0.45 * nWorld.y ) * ( 1.0 - 0.5 * pCov ) + pCov * ( 0.75 - 0.35 * nWorld.y ) );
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
`;function ft(o){const e={color:16777215,roughness:1,metalness:0,...o.params??{}},t=o.physical?new No({...e,clearcoat:1}):new Vo(e);return t.shadowSide=Me,t.onBeforeCompile=s=>{if(s.uniforms.uTime=Y.uTime,s.uniforms.uWind=Y.uWind,s.uniforms.uSunDir=Y.uSunDir,s.uniforms.uSunColor=Y.uSunColor,s.uniforms.uBounce=Y.uBounce,s.uniforms.uProbeOn=Y.uProbeOn,s.uniforms.uProbeA=Y.uProbeA,s.uniforms.uProbeB=Y.uProbeB,s.uniforms.uProbeC=Y.uProbeC,s.uniforms.uProbeD=Y.uProbeD,s.uniforms.uProbeOrigin=Y.uProbeOrigin,s.uniforms.uProbeSize=Y.uProbeSize,s.uniforms.uPcss=Y.uPcss,s.uniforms.uFlash=Y.uFlash,s.uniforms.uCoverA=Y.uCoverA,s.uniforms.uCoverB=Y.uCoverB,s.uniforms.uGroundBounce=Y.uGroundBounce,o.uniforms)for(const a of Object.keys(o.uniforms))s.uniforms[a]=o.uniforms[a];s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${I0}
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
 #endif`);let r=s.fragmentShader;r=r.replace("#include <common>",`#include <common>
${F0}
${o.surface}`),r=r.replace("#include <map_fragment>",`PS ps = pilotSurface(vPWorld, vPUv, normalize(vPNormal));
       #ifdef USE_MAP
         { vec4 mc = texture2D(map, vMapUv); ps.albedo = mix(ps.albedo, mc.rgb, mc.a); }
       #endif
       diffuseColor.rgb = ps.albedo; diffuseColor.a *= ps.alpha;
       ${o.alphaTest?`if (diffuseColor.a < ${o.alphaTest.toFixed(3)}) discard;`:""}`),r=r.replace("#include <roughnessmap_fragment>","float roughnessFactor = ps.rough;"),r=r.replace("#include <metalnessmap_fragment>","float metalnessFactor = ps.metal;"),r=r.replace("#include <normal_fragment_maps>","normal = pilotBump( normal, ps.height, ps.bump );"),r=r.replace("#include <emissivemap_fragment>","totalEmissiveRadiance += ps.emissive;"),r=r.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      { vec3 dn = dFdx(normal); vec3 dm = dFdy(normal); float var = 0.25 * (dot(dn, dn) + dot(dm, dm));
        material.roughness = clamp(sqrt(material.roughness * material.roughness + min(2.0 * var, 0.18)), 0.04, 1.0); }
      #ifdef USE_CLEARCOAT
        material.clearcoat = ps.clear; material.clearcoatRoughness = clamp(ps.ccRough, 0.03, 1.0);
      #endif`),r=r.replace("#include <lights_fragment_maps>",B0),r=r.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${o.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.25 + 0.75 * pow(back, 3.0)) * g_sunVis; reflectedLight.directDiffuse += diffuseColor.rgb * uSunColor * 0.9 * thru; }":""}`),r=r.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness, ${o.transparent?"0.0":"g_sunVis"});`),s.fragmentShader=r},t.customProgramCacheKey=()=>o.key,t}const yo=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function Xe(o=new Z(1,1,1),e="stucco"){return ft({key:e,uniforms:{uTint:{value:o}},surface:yo+`
uniform vec3 uTint;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = wallUV(wp, wn);
  float big = fbm2(q * 0.33 + vPSeed * 17.0);
  float mid = fbm2(q * 2.1 + 5.0);
  float fine = vnoise2(q * 41.0);
  vec3 base = vec3(0.80, 0.775, 0.735) * uTint;
  base *= 0.955 + 0.07 * big;
  float patchy = smoothstep(0.56, 0.6, fbm2(q * 0.55 + 3.1 + vPSeed * 3.0));
  base *= mix(1.0, 1.03, patchy);
  float footN = fbm2(vec2(q.x * 1.3, 0.0) + 9.0);
  float foot = 1.0 - smoothstep(0.02, 0.32 + 0.22 * footN, wp.y);
  base = mix(base, base * vec3(0.66, 0.62, 0.57), foot * 0.6 * step(abs(wn.y), 0.7));
  float streak = smoothstep(0.66, 0.95, vnoise2(vec2(q.x * 3.3, q.y * 0.22 + vPSeed))) * smoothstep(0.6, 3.2, wp.y) * 0.1;
  base *= 1.0 - streak * step(abs(wn.y), 0.7);
  float crack = smoothstep(0.012, 0.0, abs(fbm2(q * 1.7 + 2.0) - 0.5)) * smoothstep(0.62, 0.72, fbm2(q * 0.8 + 7.0));
  base *= 1.0 - crack * 0.25;
  s.albedo = base;
  s.rough = 0.86 - 0.05 * patchy;
  s.height = mid * 0.0035 + fine * 0.0006 + fbm2(q * 9.0) * 0.0012 - crack * 0.0012;
  return s;
}`})}function U0(){return ft({key:"painted",surface:yo+`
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
}`})}const So=`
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
  vec3 gc = vec3(0.43, 0.40, 0.36) * (0.85 + 0.2 * vnoise2(p * 40.0));
  c = mix(c, c * 0.75, chip);
  c = mix(c, gc, grout);
  rough = mix(0.58 + 0.25 * mott, 0.95, grout);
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
  vec3 gc = vec3(0.45, 0.41, 0.36);
  c = mix(c, gc, grout);
  float wear = fbm2(p * 1.3);
  rough = mix(0.32 + 0.25 * wear, 0.95, grout);
  glaze = (1.0 - grout) * (0.55 + 0.45 * smoothstep(0.7, 0.3, wear));
  h = -grout * 0.003 + (1.0 - grout) * 0.0014 * smoothstep(0.0, 0.02, de);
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
`;function N0(o){return ft({key:"ground",physical:!0,uniforms:o,surface:So+`
uniform vec4 uLaneA[8]; uniform vec4 uLaneB[8];
uniform vec4 uRectA[8]; uniform vec4 uRectB[8]; uniform vec4 uRectC[8];
uniform vec4 uMatA[4];
uniform vec4 uPool[5];
uniform vec4 uDeck;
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
  if (p.x > uDeck.x && p.x < uDeck.y && p.y > uDeck.z && p.y < uDeck.w && kind < 0.5) kind = 3.0;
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
  } else if (kind > 2.5 && kind < 3.5) {
    Tile t = tileLattice(p, vec2(0.6, 0.4), 0.5);
    float id = hash21(t.id + 4.0);
    c = vec3(0.74, 0.67, 0.54) * (0.88 + 0.18 * id) * (0.9 + 0.2 * fbm2(p * 3.0));
    float pit = smoothstep(0.72, 0.8, vnoise2(p * 60.0));
    c *= 1.0 - pit * 0.25;
    float grout = 1.0 - smoothstep(0.003, 0.006, t.edge);
    c = mix(c, vec3(0.6, 0.56, 0.5), grout);
    rough = mix(0.62, 0.9, grout);
    h = -grout * 0.003 - pit * 0.0008 + vnoise2(p * 25.0) * 0.0008;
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
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function V0(o="terracotta"){return ft({key:o,surface:So+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float r, h;
  vec2 q = abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, vec2(-wn.z, wn.x)), wp.y);
  s.albedo = terracottaTile(q, 0.24, 3.0, r, h);
  s.rough = r; s.height = h;
  return s;
}`})}function O0(){return ft({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.36, 0.06, 0.05), vec3(0.42, 0.25, 0.2), (1.0 - stud) * dust * 0.5);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function j0(){return ft({key:"roof",surface:`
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
}`})}function he(o=new Z(.28,.14,.07),e="timber"){return ft({key:e,physical:!0,uniforms:{uTone:{value:o}},surface:`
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
}`})}function Ke(o,e){return ft({key:e,uniforms:{uIron:{value:o}},surface:`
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
}`})}function W0(){return ft({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function H0(){const o=ft({key:"fenceglass",transparent:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 V = normalize(cameraPosition - wp);
  float f = pow(1.0 - abs(dot(V, wn)), 4.0);
  s.albedo = vec3(0.55, 0.7, 0.66);
  s.alpha = 0.06 + 0.5 * f;
  s.rough = 0.05;
  return s;
}`});return o.transparent=!0,o.depthWrite=!1,o.side=Me,o}function fe(o="leaves",e=.55){const t=ft({key:o,translucency:!0,uniforms:{uLeafRough:{value:e}},vertexBegin:`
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
}`});return t.side=Me,t}function Qe(o=new Z(.2,.15,.11),e="bark"){return ft({key:e,uniforms:{uBark:{value:o}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function Y0(){return ft({key:"pot",surface:`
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
}`})}function ge(o=null,e=new Z(.78,.78,.74),t="ceramic"){return ft({key:t,physical:!0,params:o?{map:o}:{},uniforms:{uCer:{value:e}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function X0(){return ft({key:"coping",surface:`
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
}`})}function K0(){return ft({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.72, 0.72, 0.7);
  s.metal = 1.0;
  s.rough = 0.18 + 0.08 * vnoise(wp * 40.0);
  return s;
}`})}function Q0(){return ft({key:"water",physical:!0,surface:`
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
  float cs = caustic(fp * 1.6, t);
  vec3 absorb = exp(-vec3(0.55, 0.10, 0.07) * depth * 1.6);
  s.albedo = tile * absorb * (0.65 + 1.1 * cs);
  s.rough = 0.035;
  s.height = h;
  return s;
}`})}function Z0(){return ft({key:"pooltile",physical:!0,surface:`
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
}`})}function $0(o=6){return ft({key:"lanternglass",uniforms:{uGlow:{value:o}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function Xt(o,e){return ft({key:e,uniforms:{uCloth:{value:o}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function Ze(o){let e=0;for(let t=0;t<o.length;t++){const s=o[t],r=o[(t+1)%o.length];e+=s[0]*r[1]-r[0]*s[1]}return e/2}function ae(o,e,t){let s=!1;for(let r=0,a=t.length-1;r<t.length;a=r++){const n=t[r][0],i=t[r][1],u=t[a][0],c=t[a][1];i>e!=c>e&&o<(u-n)*(e-i)/(c-i)+n&&(s=!s)}return s}function Te(o,e){const t=Math.hypot(e[0],e[1]),s=e[0]/t,r=e[1]/t;return{ox:o[0],oz:o[1],ax:s,az:r,cx:-r,cz:s}}function Ce(o,e,t){const s=e-o.ox,r=t-o.oz;return[s*o.ax+r*o.az,s*o.cx+r*o.cz]}function K(o,e,t){return[o.ox+o.ax*e+o.cx*t,o.oz+o.az*e+o.cz*t]}const $e=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}];class nt{constructor(){P(this,"pos",[]);P(this,"nor",[]);P(this,"uv",[]);P(this,"idx",[]);P(this,"seeds",[]);P(this,"seed",0);P(this,"extra",{});P(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(e,t){this.extra[e]||(this.extra[e]=new Array(this.vertexCount*t).fill(0),this.extraSize[e]=t)}vertex(e,t,s,r,a){const n=this.vertexCount;this.pos.push(e[0],e[1],e[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(s,r),this.seeds.push(this.seed);for(const i of Object.keys(this.extra)){const u=this.extraSize[i],c=a&&a[i]?a[i]:new Array(u).fill(0);for(let h=0;h<u;h++)this.extra[i].push(c[h])}return n}tri(e,t,s){this.idx.push(e,t,s)}quad(e,t,s,r,a=0,n=0,i){const u=Je(e,t,r),c=Math.hypot(t[0]-e[0],t[1]-e[1],t[2]-e[2]),h=Math.hypot(r[0]-e[0],r[1]-e[1],r[2]-e[2]),l=this.vertex(e,u,a,n,i),d=this.vertex(t,u,a+c,n,i),g=this.vertex(s,u,a+c,n+h,i),R=this.vertex(r,u,a,n+h,i);this.tri(l,d,g),this.tri(l,g,R)}quadUV(e,t,s,r,a,n,i,u){const c=Je(e,t,r),h=this.vertex(e,c,a[0],a[1]),l=this.vertex(t,c,n[0],n[1]),d=this.vertex(s,c,i[0],i[1]),g=this.vertex(r,c,u[0],u[1]);this.tri(h,l,d),this.tri(h,d,g)}box(e,t,s,r,a,n){this.quad([e,t,n],[r,t,n],[r,a,n],[e,a,n],e,t),this.quad([r,t,s],[e,t,s],[e,a,s],[r,a,s],-r,t),this.quad([r,t,n],[r,t,s],[r,a,s],[r,a,n],n,t),this.quad([e,t,s],[e,t,n],[e,a,n],[e,a,s],-s,t),this.quad([e,a,n],[r,a,n],[r,a,s],[e,a,s],e,-n),this.quad([e,t,s],[r,t,s],[r,t,n],[e,t,n],e,s)}obox(e,t,s,r,a,n,i,u){const c=-r,h=s,l=a/2,d=n/2,g=(O,V)=>[e+s*O+c*V,t+r*O+h*V],R=g(-l,-d),G=g(l,-d),A=g(l,d),S=g(-l,d),N=(O,V)=>this.quad([O[0],i,O[1]],[V[0],i,V[1]],[V[0],u,V[1]],[O[0],u,O[1]],0,i);N(G,R),N(A,G),N(S,A),N(R,S),this.quad([R[0],u,R[1]],[S[0],u,S[1]],[A[0],u,A[1]],[G[0],u,G[1]],0,0)}horizontal(e,t,s=!0,r,a=[]){const n=[...e];for(const d of a)n.push(...d);const i=e.map(d=>new Pt(d[0],d[1])),u=a.map(d=>d.map(g=>new Pt(g[0],g[1]))),c=Oo.triangulateShape(i,u),h=s?[0,1,0]:[0,-1,0],l=this.vertexCount;for(const d of n){const g=r?r(d[0],d[1]):[d[0],d[1]];this.vertex([d[0],t,d[1]],h,g[0],g[1])}for(const d of c){const g=n[d[0]],R=n[d[1]],G=n[d[2]];(R[0]-g[0])*(G[1]-g[1])-(R[1]-g[1])*(G[0]-g[0])<0===s?this.tri(l+d[0],l+d[1],l+d[2]):this.tri(l+d[0],l+d[2],l+d[1])}}merge(e){const t=this.vertexCount;this.pos.push(...e.pos),this.nor.push(...e.nor),this.uv.push(...e.uv),this.seeds.push(...e.seeds);for(const s of e.idx)this.idx.push(s+t)}build(){const e=new Lt;e.setAttribute("position",new at(this.pos,3)),e.setAttribute("normal",new at(this.nor,3)),e.setAttribute("uv",new at(this.uv,2)),e.setAttribute("aSeed",new at(this.seeds,1));for(const t of Object.keys(this.extra))e.setAttribute(t,new at(this.extra[t],this.extraSize[t]));return e.setIndex(this.vertexCount>65535?new po(this.idx,1):new vo(this.idx,1)),e.computeBoundingSphere(),e.computeBoundingBox(),e}}function Je(o,e,t){const s=e[0]-o[0],r=e[1]-o[1],a=e[2]-o[2],n=t[0]-o[0],i=t[1]-o[1],u=t[2]-o[2];let c=r*u-a*i,h=a*n-s*u,l=s*i-r*n;const d=Math.hypot(c,h,l)||1;return c/=d,h/=d,l/=d,[c,h,l]}function Wt(o){let e=o>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function pe(o){let e=2166136261;for(let t=0;t<o.length;t++)e^=o.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function q(o,e,t){return e+(t-e)*o()}const zt=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[[-164.75,18.93],[-145.08,52.69]],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},{id:"elena-south",name:"Calle Elena (south)",pts:[[-153.67,57.81],[-149,65.4]],hw:.75,front:1.9,walk:[0,2.3],kind:1},{id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.35,75.7],[-163.6,83.7],[-162.4,86.6]],hw:.85,front:2.3,walk:[0,9.6],kind:2}],ht=Te([-154.925,38.585],[-.8685,.4956]),Nt=9.05,H=1.65,tt=.4,mt=3.05,ut={a0:Nt,a1:Nt+3.6,hw:2.3},J0={a0:-1.6},gt=Te([-170.75,68.45],[.3,.954]),St=7.4,ot=1.45,bt=2.85,Ft=[-177.4,20.15],Ae=[[0,0,3.55],[-2.45,0,2.6],[2.45,0,2.6],[0,-2.45,2.6],[0,2.45,2.6]],Vt=-.16,j={x0:-185,x1:-168.3,z0:10.6,z1:29.4},tn={x0:-183.7,x1:-171,z0:13.6,z1:26.7,gate:[18.9,21.3]};function to(o){const e=Math.cos(o),t=Math.sin(o);let s=0;for(const[r,a,n]of Ae){const i=r*e+a*t,u=r*r+a*a-n*n,c=i*i-u;c>=0&&(s=Math.max(s,i+Math.sqrt(c)))}return s}function en(o,e,t=0){const s=o-Ft[0],r=e-Ft[1];for(const[a,n,i]of Ae)if((s-a)**2+(r-n)**2<(i+t)**2)return!0;return!1}const xt=[{id:"walk-apron",f:ht,a0:J0.a0,a1:.02,c0:-H,c1:H,kind:1,y:0},{id:"walkway",f:ht,a0:0,a1:Nt,c0:-H,c1:H,kind:2,y:tt},{id:"walk-court",f:ht,a0:ut.a0,a1:ut.a1,c0:-2.3,c1:ut.hw,kind:2,y:tt},{id:"miguel",f:gt,a0:-.6,a1:St,c0:-ot,c1:ot,kind:2,y:0},{id:"junction",f:Te([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0}];function on(o,e){return o<0?0:o>=1?tt:e>.12?Math.min(tt,o/1.65*tt):o<.5?tt/3:2*tt/3}function nn(o,e){const[t,s]=Ce(ht,o,e);return t>=0&&t<=ut.a1+.2&&Math.abs(s)<=ut.hw+.3?on(t,s):0}function Ut(o,e,t){let s={d:1/0,s:0,side:0},r=0;for(let a=0;a+1<o.pts.length;a++){const n=o.pts[a],i=o.pts[a+1],u=i[0]-n[0],c=i[1]-n[1],h=Math.hypot(u,c);let l=((e-n[0])*u+(t-n[1])*c)/(h*h);l=Math.max(0,Math.min(1,l));const d=n[0]+u*l,g=n[1]+c*l,R=Math.hypot(e-d,t-g);R<s.d&&(s={d:R,s:r+l*h,side:Math.sign(u*(t-n[1])-c*(e-n[0]))}),r+=h}return s}function yt(o,e,t,s=0){const[r,a]=Ce(o.f,e,t);return r>=o.a0-s&&r<=o.a1+s&&a>=o.c0-s&&a<=o.c1+s}function de(o,e,t,s,r){return[K(o,e,s),K(o,t,s),K(o,t,r),K(o,e,r)]}function sn(o,e){const t=[];for(let s=0;s+1<o.pts.length;s++){const r=o.pts[s],a=o.pts[s+1],n=a[0]-r[0],i=a[1]-r[1],u=Math.hypot(n,i),c=n/u,h=i/u,l=-h*e,d=c*e,g=.02;if(t.push([[r[0]-c*g+l,r[1]-h*g+d],[a[0]+c*g+l,a[1]+h*g+d],[a[0]+c*g-l,a[1]+h*g-d],[r[0]-c*g-l,r[1]-h*g-d]]),s>0){const R=[];for(let G=0;G<16;G++){const A=G/16*Math.PI*2;R.push([r[0]+Math.cos(A)*e,r[1]+Math.sin(A)*e])}t.push(R)}}return t}function we(o,e,t=0){for(const s of zt)if(Ut(s,o,e).d<=s.hw+t)return!0;for(const s of xt)if(yt(s,o,e,t))return!0;return o>j.x0-t&&o<j.x1+t&&e>j.z0-t&&e<j.z1+t}function an(){const o=[];for(const t of zt)for(const s of sn(t,t.front))o.push([_t(s)]);o.push([_t(de(ht,-2.6,Nt+.01,-H-.3,H+.3))]),o.push([_t(de(ht,ut.a0,ut.a1,-2.3,ut.hw))]),o.push([_t(de(gt,-1,St+.01,-ot-.3,ot+.3))]),o.push([_t([[j.x0,j.z0],[j.x1,j.z0],[j.x1,j.z1],[j.x0,j.z1]])]);const e=[];for(let t=0;t<20;t++)e.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return o.push([_t(e)]),o}function _t(o){const e=o.map(r=>[r[0],r[1]]),t=e[0],s=e[e.length-1];return(t[0]!==s[0]||t[1]!==s[1])&&e.push([t[0],t[1]]),e}function rn(o,e,t){for(const s of o){if(!ae(e,t,s[0]))continue;let r=!1;for(let a=1;a<s.length;a++)ae(e,t,s[a])&&(r=!0);if(!r)return!0}return!1}function re(o){return(e,t,s,r,a,n,i)=>{const u=(t+s)/2,c=(r+a)/2,h=o.p[0]+o.d[0]*u+o.n[0]*c,l=o.p[1]+o.d[1]*u+o.n[1]*c;e.obox(h,l,o.d[0],o.d[1],Math.abs(s-t),Math.abs(a-r),n,i)}}function qt(o,e,t,s,r,a,n){e(o.timber,t,t+.05,n,n+.035,r,a),e(o.timber,s-.05,s,n,n+.035,r,a),e(o.timber,t,s,n,n+.035,r,r+.06),e(o.timber,t,s,n,n+.035,a-.06,a);for(let u=r+.08;u<a-.08;u+=.055)e(o.timber,t+.04,s-.04,n+.005,n+.035-.004,u,u+.035)}function eo(o,e,t,s,r,a,n){const i=s/2+.06,u=.016;for(let c=t-i+.05;c<=t+i-.04;c+=.105)e(o.ironG,c-u/2,c+u/2,n-u,n,r-.02,a+.02);for(const c of[r+.05,(r+a)/2,a-.05])e(o.ironG,t-i,t+i,n-u*1.4,n+.004,c-.012,c+.012),e(o.ironG,t-i-.01,t-i+.01,.01,n,c-.01,c+.01),e(o.ironG,t+i-.01,t+i+.01,.01,n,c-.01,c+.01);for(let c=r+.2;c<a-.1;c+=.3)e(o.ironG,t-i-.008,t-i+.008,.02,n,c-.008,c+.008),e(o.ironG,t+i-.008,t+i+.008,.02,n,c-.008,c+.008);e(o.painted,t-i-.08,t+i+.08,0,n+.07,a+.03,a+.1),e(o.painted,t-i-.04,t+i+.04,0,n+.04,a+.1,a+.15),e(o.terra,t-i-.05,t+i+.05,0,n+.05,r-.1,r-.03)}function jt(o,e,t,s,r,a){const n=s/2;e(o.glass,t-n,t+n,-.02,.006,r,a),e(o.painted,t-n-.1,t-n,0,.05,r-.02,a+.1),e(o.painted,t+n,t+n+.1,0,.05,r-.02,a+.1),e(o.painted,t-n-.1,t+n+.1,0,.05,a,a+.1),e(o.timberDark,t-.02,t+.02,0,.02,r,a),e(o.timberDark,t-n,t+n,0,.02,r+(a-r)*.62,r+(a-r)*.62+.04),e(o.terra,t-n-.12,t+n+.12,0,.09,r-.06,r)}function xe(o,e,t,s,r){const a=s/2,n=2.12,i=r()<.7?o.timber:o.timberDark;e(i,t-a,t+a,-.04,0,0,n);const u=s>1.15?2:1,c=s/u;for(let h=0;h<u;h++){const l=t-a+h*c;for(let d=0;d<3;d++){const g=.18+d*.64;e(i,l+.09,l+c-.09,0,.022,g,g+.52)}e(o.ironB,l+c*(h===0?.85:.15)-.015,l+c*(h===0?.85:.15)+.015,0,.06,1,1.06)}e(o.painted,t-a-.12,t-a,0,.06,0,n+.12),e(o.painted,t+a,t+a+.12,0,.06,0,n+.12),e(o.painted,t-a-.12,t+a+.12,0,.06,n,n+.12),e(o.terra,t-a-.05,t+a+.05,0,.34,0,.11),e(o.ceramic,t+a+.2,t+a+.44,0,.015,1.55,1.73)}function cn(o,e,t,s){jt(o,e,t,.85,s+.1,s+2.15),e(o.painted,t-.85,t+.85,0,.55,s-.1,s),e(o.ironB,t-.85,t+.85,.5,.54,s+.92,s+.96);for(let r=t-.82;r<=t+.83;r+=.11)e(o.ironB,r-.007,r+.007,.515,.53,s,s+.93);e(o.ironB,t-.86,t-.84,0,.54,s+.92,s+.96),e(o.ironB,t+.84,t+.86,0,.54,s+.92,s+.96)}function ln(o,e,t,s,r,a){e(o.ironB,t-.015,t+.015,0,.26,s+.33,s+.36),e(o.ironB,t-.04,t+.04,0,.02,s+.2,s+.42),e(o.lantern,t-.07,t+.07,.17,.31,s,s+.28),e(o.ironB,t-.095,t+.095,.145,.335,s+.28,s+.33),e(o.ironB,t-.05,t+.05,.19,.29,s+.33,s+.38),e(o.ironB,t-.08,t+.08,.16,.32,s-.04,s);const n=a.p[0]+a.d[0]*t+a.n[0]*.24,i=a.p[1]+a.d[1]*t+a.n[1]*.24;r.push({x:n,y:s+.14,z:i,hanging:!1})}function un(o,e,t,s){const r=re(e),a=e.len;if(a<1.4)return;const n=Math.max(1,Math.floor((a-.6)/2.5)),i=a/n,u=e.H>4.5;for(let c=0;c<n;c++){const h=i*(c+.5),l=t();if(l<.42?(jt(o,r,h,.95,.85,1.95),t()<.6&&(qt(o,r,h-.46,h-.01,.86,1.94,.008),qt(o,r,h+.01,h+.46,.86,1.94,.008)),eo(o,r,h,.95,.85,1.95,.2)):l<.62?xe(o,r,h,t()<.5?1:1.4,t):l<.78&&(jt(o,r,h,.6,1.25,1.85),eo(o,r,h,.6,1.25,1.85,.12)),u){const d=t();d<.55?(jt(o,r,h,.9,3.55,4.85),qt(o,r,h-.98,h-.52,3.55,4.85,.01),qt(o,r,h+.52,h+.98,3.55,4.85,.01)):d<.75?cn(o,r,h,3.3):d<.85&&(jt(o,r,h,.9,3.55,4.85),qt(o,r,h-.46,h-.01,3.56,4.84,.06),qt(o,r,h+.01,h+.46,3.56,4.84,.06))}c%3===1&&t()<.7&&ln(o,r,Math.min(a-.3,h+i*.5),2.25,s,e)}t()<.4&&r(o.painted,.12,.2,.02,.1,0,e.H-.1)}function ne(o,e){const a=e.H-.06,n=(g,R)=>[e.p[0]+e.d[0]*g+e.n[0]*R,e.p[1]+e.d[1]*g+e.n[1]*R],i=n(-.05,.42),u=n(e.len+.05,.42),c=n(e.len+.05,-1.7),h=n(-.05,-1.7),l=Math.hypot(.42+1.7,.75);o.roof.quadUV([i[0],a,i[1]],[u[0],a,u[1]],[c[0],a+.75,c[1]],[h[0],a+.75,h[1]],[0,0],[e.len+.1,0],[e.len+.1,l],[0,l]),o.soffit.quad([u[0],a-.04,u[1]],[i[0],a-.04,i[1]],[h[0],a+.75-.04,h[1]],[c[0],a+.75-.04,c[1]]),re(e)(o.terra,-.05,e.len+.05,.42-.06,.42,a-.12,a)}function Ot(o,e,t,s,r,a,n,i){const u=new jo;u.moveTo(-t,s),u.lineTo(-a,s),u.lineTo(-a,n),u.absarc(0,n,a,Math.PI,0,!0),u.lineTo(a,s),u.lineTo(t,s),u.lineTo(t,r),u.lineTo(-t,r),u.lineTo(-t,s);const c=new Wo(u,{depth:i,bevelEnabled:!1,curveSegments:28}),[h,l]=K(o,e,0),d=new Dt().makeBasis(new ct(o.az,0,-o.ax),new ct(0,1,0),new ct(o.ax,0,o.az));return d.setPosition(h,0,l),c.applyMatrix4(d),c}function et(o,e,t,s,r,a,n,i){const[u,c]=K(e,(t+s)/2,(r+a)/2);o.obox(u,c,e.ax,e.az,s-t,a-r,n,i)}function hn(o){const e=new Zt;e.name="architecture";const t={stucco:new nt,painted:new nt,glass:new nt,timber:new nt,timberDark:new nt,ironG:new nt,ironB:new nt,terra:new nt,roof:new nt,lantern:new nt,ceramic:new nt,rubber:new nt,soffit:new nt},s=[],r=[],a=[],n=[],i=an(),u=$e.filter(x=>!x.passage||x.passage==="Calle Elena covered walkway").map(x=>[_t(x.ring),...x.holes.map(_t)]);let c=[];try{c=Ne.difference(Ne.union(u[0],...u.slice(1)),...i)}catch(x){console.warn("pilot: clipping failed",x),c=u.map(f=>f)}const h=(x,f)=>{for(const y of $e)if(ae(x,f,y.ring)){const b=pe(y.id)/4294967296;return y.floors>=2?5.75+b*.5:y.floors===1?3.15+b*.3:2.6}return 5.9};for(const x of c){const f=x[0];if(Math.abs(Ze(f))<1.5)continue;let y=0,b=0;for(const p of f)y+=p[0],b+=p[1];y/=f.length,b/=f.length;let w=h(y,b);if(!ae(y,b,f)){const p=f[0],v=f[1];w=h((p[0]+v[0])/2+.01,(p[1]+v[1])/2+.01)}t.stucco.seed=pe(String(y.toFixed(1)))%997/997;const M=x.map((p,v)=>{const m=p.slice(0,-1),k=Ze(m);return(v===0?k>0:k<0)?m:m.slice().reverse()});for(const p of M)for(let v=0;v<p.length;v++){const m=p[v],k=p[(v+1)%p.length],T=k[0]-m[0],L=k[1]-m[1],B=Math.hypot(T,L);if(B<.05)continue;const I=[T/B,L/B],E=[I[1],-I[0]];t.stucco.quad([k[0],-.02,k[1]],[m[0],-.02,m[1]],[m[0],w,m[1]],[k[0],w,k[1]],0,-.02);const C=(m[0]+k[0])/2+E[0]*.5,D=(m[1]+k[1])/2+E[1]*.5;let F="back";for(const W of zt)Ut(W,C,D).d<W.front+.6&&(F="lane");C>j.x0&&C<j.x1&&D>j.z0&&D<j.z1&&(F="pool"),(yt(xt[0],C,D,.6)||yt(xt[1],C,D,.8)||yt(xt[3],C,D,.8))&&(F="back");const Q={p:m,d:I,n:E,len:B,H:w};if(F==="lane"||F==="pool"){const W=Wt(pe(m[0].toFixed(2)+","+m[1].toFixed(2)));un(t,Q,W,s),B>.8&&ne(t,Q),W()<.35&&B>2&&r.push({p:m,q:k,n:E,top:Math.min(w,3.2)})}}try{t.painted.horizontal(M[0],w,!0,void 0,M.slice(1))}catch{}}const l=ht,d=6.15,g=Nt;et(t.stucco,l,0,g,-H-.3,-H,0,d),et(t.stucco,l,0,g,H,H+.3,0,d),et(t.painted,l,0,g,-H,H,mt,mt+.25),et(t.stucco,l,0,g,-H-.3,H+.3,d-.2,d);for(const x of[-H,H-.07])et(t.painted,l,0,g,x,x+.07,mt-.08,mt);for(let x=1.5;x<g;x+=2.2)et(t.timberDark,l,x,x+.14,-H,H,mt-.16,mt);et(t.terra,l,1,ut.a1,-H,.12,0,tt-.001),et(t.terra,l,1.65,ut.a1,.12,H,0,tt-.001),et(t.terra,l,ut.a0,ut.a1,-2.3,ut.hw,0,tt-.001);const R=tt/3;for(let x=0;x<2;x++){const f=x*.5;et(t.painted,l,f,f+.5,-H,.12,0,(x+1)*R-.03),et(t.terra,l,f+.04,f+.5,-H,.12,(x+1)*R-.03,(x+1)*R),et(t.painted,l,f,f+.04,-H,.12,(x+1)*R-.03,(x+1)*R+.004)}et(t.painted,l,1,1.04,-H,.12,tt-.03,tt+.004);{const f=H,y=K(l,0,.12),b=K(l,0,f),w=K(l,1.65,.12),M=K(l,1.65,f);t.rubber.quad([y[0],.005,y[1]],[b[0],.005,b[1]],[M[0],tt,M[1]],[w[0],tt,w[1]]),t.painted.quad([y[0],0,y[1]],[w[0],0,w[1]],[w[0],tt,w[1]],[y[0],.005,y[1]])}const G=[];G.push(Ot(l,-.3,H+.3,0,d,H-.05,2.25,.3)),G.push(Ot(l,g-.3,H+.3,tt-.01,d,1.15,tt+1.95,.32));const A=ut;et(t.stucco,l,A.a0,A.a1+.3,-2.3-.3,-2.3,0,3.4),et(t.stucco,l,A.a0,A.a1+.3,A.hw,A.hw+.3,0,3.4),G.push(Ot(l,A.a1,A.hw+.3,0,3.4,1e-4,0,.3));for(const[x,f]of[[-1.05,"36"],[1.05,"34"]]){et(t.timberDark,l,A.a1-.03,A.a1,x-.55,x+.55,tt,tt+1.95);for(let b=-.5;b<=.51;b+=.1)et(t.ironB,l,A.a1-.07,A.a1-.05,x+b-.008,x+b+.008,tt,tt+1.95);et(t.ironB,l,A.a1-.08,A.a1-.04,x-.55,x+.55,tt+1.9,tt+1.96),et(t.ironB,l,A.a1-.08,A.a1-.04,x-.55,x+.55,tt+.95,tt+.99);const y=K(l,A.a1-.02,x);n.push({x:y[0],y:tt+2.15,z:y[1],nx:-l.ax,nz:-l.az,text:f,w:.26})}r.push({p:K(l,A.a0+.2,A.hw),q:K(l,A.a1-.2,A.hw),n:[-l.cx,-l.cz],top:3.4}),r.push({p:K(l,A.a1-.2,-2.3),q:K(l,A.a0+.2,-2.3),n:[l.cx,l.cz],top:3.4});for(const x of[-1,1]){const f=x*H,y=K(l,0,f),b=K(l,g,f),w=x>0,M=w?[l.ax,l.az]:[-l.ax,-l.az],p={p:w?y:b,d:M,n:[M[1],-M[0]]},v=re(p),m=tt,k=Wt(x>0?11:23);(x>0?[2.4,5,7.6]:[1.8,4.6,7.2]).forEach((L,B)=>{const I=L;(B+(x>0?0:1))%2===0?xe(t,(C,D,F,Q,W,J,rt)=>v(C,D,F,Q,W,J+m,rt+m),I,1.3,k):(jt(t,((E,C,D,F,Q,W,J)=>v(E,C,D,F,Q,W,J)),I,.8,m+1,m+2.1),qt(t,v,I-.4,I-.01,m+1,m+2.1,.01),qt(t,v,I+.01,I+.4,m+1,m+2.1,.01))})}for(const x of[3,7]){const[f,y]=K(l,x,0);t.ironB.obox(f,y,l.ax,l.az,.012,.012,mt-.55,mt),t.lantern.obox(f,y,l.ax,l.az,.2,.2,mt-.88,mt-.6),t.ironB.obox(f,y,l.ax,l.az,.26,.26,mt-.6,mt-.55),t.ironB.obox(f,y,l.ax,l.az,.24,.24,mt-.92,mt-.88),s.push({x:f,y:mt-.75,z:y,hanging:!0})}{const x=K(l,-.3,H+.3),f=K(l,-.3,-H-.3),y=f[0]-x[0],b=f[1]-x[1],w=Math.hypot(y,b),M=[y/w,b/w];ne(t,{p:x,d:M,n:[M[1],-M[0]],len:w,H:d});const p=K(l,-.32,-H+.1);n.push({x:p[0],y:2.55,z:p[1],nx:-l.ax,nz:-l.az,text:"CALLE ELENA",w:.9})}const S=gt,N=6.05;et(t.stucco,S,0,St,-ot-.3,-ot,0,N),et(t.stucco,S,0,St,ot,ot+.3,0,N),et(t.painted,S,0,St,-ot,ot,bt,bt+.25),et(t.stucco,S,0,St,-ot-.3,ot+.3,N-.2,N);for(let x=1.2;x<St;x+=1.9)et(t.timberDark,S,x,x+.14,-ot,ot,bt-.16,bt);G.push(Ot(S,-.3,ot+.3,0,N,ot-.1,2.05,.3)),G.push(Ot(S,St-.3,ot+.3,0,N,1.1,1.85,.3));{const[x,f]=K(S,3.4,0);t.ironB.obox(x,f,S.ax,S.az,.012,.012,bt-.5,bt),t.lantern.obox(x,f,S.ax,S.az,.2,.2,bt-.83,bt-.55),t.ironB.obox(x,f,S.ax,S.az,.26,.26,bt-.55,bt-.5),t.ironB.obox(x,f,S.ax,S.az,.24,.24,bt-.87,bt-.83),s.push({x,y:bt-.7,z:f,hanging:!0});const y=K(S,-.3,-ot-.3),b=K(S,-.3,ot+.3),w=b[0]-y[0],M=b[1]-y[1],p=Math.hypot(w,M),v=[w/p,M/p];ne(t,{p:y,d:v,n:[v[1],-v[0]],len:p,H:N});const m=K(S,1.6,ot-.01);n.push({x:m[0],y:1.95,z:m[1],nx:-S.cx,nz:-S.cz,text:"CALLE MIGUEL",w:.8});for(const[k,T]of[[2.4,-ot],[5.6,ot]]){const L=Math.sign(T),B=K(S,0,T),I=K(S,St,T),E=L>0,C=E?[S.ax,S.az]:[-S.ax,-S.az],D={p:E?B:I,d:C,n:[C[1],-C[0]]};xe(t,re(D),E?k:St-k,1,Wt(Math.round(k*10)))}}{const x=zt.find(L=>L.id==="miguel-inner"),f=x.pts[x.pts.length-2],y=x.pts[x.pts.length-1],b={ox:f[0],oz:f[1],ax:(y[0]-f[0])/Math.hypot(y[0]-f[0],y[1]-f[1]),az:(y[1]-f[1])/Math.hypot(y[0]-f[0],y[1]-f[1]),cx:0,cz:0};b.cx=-b.az,b.cz=b.ax;const w=Math.hypot(y[0]-f[0],y[1]-f[1]);G.push(Ot(b,w-.6,2.6,0,3.6,.85,2,.35)),et(t.timberDark,b,w+.4,w+.45,-1,1,0,3),et(t.stucco,b,w-.25,w+.45,-1,-.85,0,3),et(t.stucco,b,w-.25,w+.45,.85,1,0,3);const M=K(b,w-.6,2.6),p=K(b,w-.6,-2.6),v=p[0]-M[0],m=p[1]-M[1],k=Math.hypot(v,m),T=[v/k,m/k];ne(t,{p:M,d:T,n:[T[1],-T[0]],len:k,H:3.6})}const O=(x,f)=>rn(c,x,f),V=(x,f)=>yt(xt[1],x,f,.35)||yt(xt[2],x,f,.35)||yt(xt[3],x,f,.35)||yt(xt[0],x,f,.1);for(const x of zt){let f=0;for(let y=0;y+1<x.pts.length;y++){const b=x.pts[y],w=x.pts[y+1],M=Math.hypot(w[0]-b[0],w[1]-b[1]),p=[(w[0]-b[0])/M,(w[1]-b[1])/M];for(const v of[-1,1]){const m=[-p[1]*v,p[0]*v],k=.3;let T=null,L=null;const B=E=>{if(T===null)return;const C=T,D=E,F=b[0]+p[0]*((C+D)/2)+m[0]*(x.hw+.06),Q=b[1]+p[1]*((C+D)/2)+m[1]*(x.hw+.06);t.painted.obox(F,Q,p[0],p[1],D-C,.12,0,.2),T=null},I=E=>{if(L===null)return;const C=L,D=E;if(D-C>.5){const F=x.front+.13,Q=b[0]+p[0]*((C+D)/2)+m[0]*F,W=b[1]+p[1]*((C+D)/2)+m[1]*F,J=1.85;t.stucco.obox(Q,W,p[0],p[1],D-C,.26,-.02,J),t.painted.obox(Q,W,p[0],p[1],D-C+.02,.32,J,J+.06),t.painted.obox(Q,W,p[0],p[1],D-C,.2,J+.06,J+.12);const rt=[b[0]+p[0]*C+m[0]*x.front,b[1]+p[1]*C+m[1]*x.front],pt=[b[0]+p[0]*D+m[0]*x.front,b[1]+p[1]*D+m[1]*x.front];r.push({p:rt,q:pt,n:[-m[0],-m[1]],top:J+.1})}L=null};for(let E=0;E<M;E+=k){const C=E+k/2,D=b[0]+p[0]*C+m[0]*(x.hw+.06),F=b[1]+p[1]*C+m[1]*(x.hw+.06);let Q=!O(D,F)&&!V(D,F);for(const lt of zt)lt!==x&&Ut(lt,D,F).d<lt.hw+.1&&(Q=!1);for(const lt of xt)yt(lt,D,F,.05)&&(Q=!1);D>j.x0&&D<j.x1&&F>j.z0&&F<j.z1&&(Q=!1),Q&&T===null&&(T=E),Q||B(E);const W=b[0]+p[0]*C+m[0]*(x.front+.15),J=b[1]+p[1]*C+m[1]*(x.front+.15);let rt=!O(W,J)&&!V(W,J)&&!we(W,J,.3);for(const lt of zt)lt!==x&&Ut(lt,W,J).d<lt.front+.05&&(rt=!1);Math.hypot(W+145.08,J-52.69)<3.3&&(rt=!1),rt&&L===null&&(L=E),rt||I(E);const pt=(x.hw+.15+x.front)/2,wt=b[0]+p[0]*C+m[0]*pt,vt=b[1]+p[1]*C+m[1]*pt;Q&&!O(wt,vt)&&!we(wt,vt,.1)&&Math.round(C/k)%2===0&&a.push({x:wt,z:vt,nx:m[0],nz:m[1],width:x.front-x.hw-.2,lane:x.id,s:f+C})}B(M),I(M)}f+=M}}t.painted.obox((j.x0+j.x1)/2,j.z1+.1,1,0,j.x1-j.x0,.2,0,.5);const U=(x,f,y=!0,b="")=>{if(!x.vertexCount)return;const w=new st(x.build(),f);w.castShadow=y,w.receiveShadow=!0,w.name=b,e.add(w)};U(t.stucco,o.stucco,!0,"stucco"),U(t.painted,o.painted,!0,"painted"),U(t.glass,o.glass,!1,"glass"),U(t.timber,o.timber,!0,"timber"),U(t.timberDark,o.timberDark,!0,"timberDark"),U(t.ironG,o.ironGreen,!0,"ironG"),U(t.ironB,o.ironBlack,!0,"ironB"),U(t.terra,o.terracotta,!0,"terra"),U(t.roof,o.roof,!0,"roof"),U(t.soffit,o.painted,!1,"soffit"),U(t.lantern,o.lantern,!1,"lantern"),U(t.ceramic,o.ceramicBlue,!1,"ceramic"),U(t.rubber,o.rubber,!1,"rubber");for(const x of G){const f=new st(x,o.stucco);f.castShadow=!0,f.receiveShadow=!0,e.add(f)}return{group:e,masses:c,lanterns:s,climbers:r,beds:a,signs:n}}class It{constructor(e,t,s=!0){P(this,"mats",[]);P(this,"cols",[]);this.geo=e,this.mat=t,this.cast=s}add(e,t){this.mats.push(e.clone()),this.cols.push(t.clone())}build(e){if(!this.mats.length)return null;const t=new Ho(this.geo,this.mat,this.mats.length);for(let s=0;s<this.mats.length;s++)t.setMatrixAt(s,this.mats[s]),t.setColorAt(s,this.cols[s]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=e,t.computeBoundingSphere(),t}}function ve(o=.42){const e=[[0,0],[o*.45,.25],[o*.5,.5],[o*.32,.78],[0,1],[-o*.32,.78],[-o*.5,.5],[-o*.45,.25]],t=[],s=[],r=[];for(const[i,u]of e)t.push(i,u,-Math.abs(i)*.35),s.push(i/o+.5,u),r.push(0,0,1);const a=[];for(let i=1;i<e.length-1;i++)a.push(0,i,i+1);const n=new Lt;return n.setAttribute("position",new at(t,3)),n.setAttribute("normal",new at(r,3)),n.setAttribute("uv",new at(s,2)),n.setIndex(a),n.computeVertexNormals(),n}function oo(o=3){const e=[],t=[],s=[];for(let a=0;a<o;a++){const n=a/o*Math.PI*2,i=e.length/3,u=[[0,0,0]];for(let c=0;c<=6;c++){const h=(c/6-.5)*1.6,l=1-Math.abs(h)*.3,d=n+h*.55;u.push([Math.cos(d)*l,Math.sin(d)*l,.25+Math.abs(h)*.1])}for(const c of u)e.push(c[0],c[2],c[1]),t.push(.5+c[0]*.5,.5+c[1]*.5);for(let c=1;c<u.length-1;c++)s.push(i,i+c,i+c+1)}const r=new Lt;return r.setAttribute("position",new at(e,3)),r.setAttribute("uv",new at(t,2)),r.setIndex(s),r.computeVertexNormals(),r}function fn(o=22,e=.75){const t=[],s=[],r=[],n=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),s.push(.45,0,.55,0,.55,.3,.45,.3),r.push(n,n+1,n+2,n,n+2,n+3);for(let u=0;u<o;u++){const c=(u/(o-1)-.5)*Math.PI*1.25,h=Math.sin(c),l=Math.cos(c),d=.028,g=t.length/3,R=A=>-A*A*.18*(.6+Math.abs(c)),G=4;for(let A=0;A<=G;A++){const S=A/G,N=S*e,O=d*(1-S*.6),V=h*N,U=.55+l*N,x=R(S)+Math.abs(h)*.05*S;t.push(V-l*O,U+h*O,x,V+l*O,U-h*O,x-.01),s.push(0,S,1,S)}for(let A=0;A<G;A++){const S=g+A*2;r.push(S,S+1,S+3,S,S+3,S+2)}}const i=new Lt;return i.setAttribute("position",new at(t,3)),i.setAttribute("uv",new at(s,2)),i.setIndex(r),i.computeVertexNormals(),i}function pn(o=2.4,e=26){const t=[],s=[],r=[],a=i=>[0,Math.sin(i*1.7)*o*.55,-i*o*.15-i*i*o*.55];for(let i=0;i<e;i++){const u=.15+i/e*.85,[c,h,l]=a(u);for(const d of[-1,1]){const g=.5*Math.sin(u*Math.PI)+.12,R=t.length/3,G=c+d*g,A=h-g*.35,S=l+g*.1;t.push(c,h,l,c,h+.04,l,G,A,S),s.push(.5,0,.5,.1,d>0?1:0,1),r.push(R,R+1,R+2)}}const n=new Lt;return n.setAttribute("position",new at(t,3)),n.setAttribute("uv",new at(s,2)),n.setIndex(r),n.computeVertexNormals(),n}const no=new Dt,so=new go,ao=new Yo,ro=new ct,io=new ct;function Mt(o,e,t,s,r,a,n,i,u){ao.set(r,a,n,"YXZ"),so.setFromEuler(ao),ro.set(e,t,s),io.set(i,i,i),no.compose(ro,so,io),o.add(no,u)}function Gt(o,e=0){return e===1?new Z(q(o,.02,.04),q(o,.07,.11),q(o,.02,.035)):e===2?new Z(q(o,.08,.14),q(o,.16,.24),q(o,.04,.07)):new Z(q(o,.035,.08),q(o,.1,.19),q(o,.025,.05))}function dn(o){return new Z(q(o,.55,.78),q(o,.015,.05),q(o,.2,.36))}function vn(o,e,t,s,r=[]){const a=new Zt;a.name="foliage";const n=Wt(20261212),i=new It(ve(),o.leaves),u=new It(ve(.55),o.leaves),c=new It(ve(.7),o.leaves),h=new It(oo(3),o.bracts),l=new It(oo(5),o.bracts,!1),d=new It(fn(),o.fronds),g=new It(pn(),o.fronds),R=[],G=[],A=[],S=[],N=[],O=Math.max(.3,t),V=(p,v,m,k,T,L,B,I,E=R)=>{const C=Math.hypot(k-p,T-v,L-m),D=new wo(I,B,C,7,1,!0);D.translate(0,C/2,0);const F=new ct(k-p,T-v,L-m).normalize();D.applyQuaternion(new go().setFromUnitVectors(new ct(0,1,0),F)),D.translate(p,v,m),E.push(D)},U=(p,v,m,k,T,L,B=i,I=.09,E)=>{const C=Math.round(T*O);for(let D=0;D<C;D++){const F=n()*2-1,Q=n()*Math.PI*2,W=k*(.75+.25*Math.cbrt(n())),J=Math.sqrt(1-F*F)*Math.cos(Q),rt=Math.sqrt(1-F*F)*Math.sin(Q),pt=p+J*W,wt=v+F*W*.85,vt=m+rt*W;if(!(wt<.02))if(E&&n()<E.frac)Mt(E.sc,pt,wt,vt,n()*6,n()*6,n()*6,E.size*q(n,.7,1.3),E.col());else{const lt=Math.atan2(J,rt);Mt(B,pt,wt,vt,-Math.acos(Math.max(-1,Math.min(1,F)))+q(n,-.5,.5),lt+q(n,-.6,.6),q(n,-.6,.6),I*q(n,.75,1.25),Gt(n,L))}}};for(const p of r)U(p.x,p.y,p.z,p.r,p.n,0,i,.075,p.flower==="red"?{col:()=>new Z(.72,q(n,.01,.05),.03),frac:.18,sc:l,size:.03}:void 0);const x=e.beds;for(let p=0;p<x.length;p++){const v=x[p];if(v.width<.3)continue;const m=x[p-1];m&&m.lane===v.lane&&Math.hypot(m.x-v.x,m.z-v.z)<.9;const k=Math.floor(v.s/6.5)+(v.nx>0?100:0),T=Wt(k*7919+v.lane.length*31)(),L=v.width;if(T<.42){const B=.75+.35*Wt(k*13)(),I=new mo(.62,B,Math.min(L,.95)*.9);I.lookAt(new ct(v.nx,0,v.nz)),I.translate(v.x,B/2,v.z),A.push(I);const E=70;for(let C=0;C<E*O;C++){const D=n();let F=v.x+q(n,-.33,.33)*-v.nz+q(n,-.45,.45)*Math.min(L,.95)*v.nx,Q=v.z+q(n,-.33,.33)*v.nx+q(n,-.45,.45)*Math.min(L,.95)*v.nz,W=q(n,.05,B);D<.35?W=B+q(n,-.02,.04):(F-=v.nx*Math.min(L,.95)*.45*(D<.7?1:0),Q-=v.nz*Math.min(L,.95)*.45*(D<.7?1:0)),Mt(u,F,W,Q,q(n,-1.5,1.5),n()*6.3,q(n,-1,1),.06*q(n,.8,1.2),Gt(n,1))}}else if(T<.62){if(p%2===0){const B=Math.min(.55,L*.55),I=T<.52;U(v.x,B*.95,v.z,B,160,0,i,.07,I?{col:()=>new Z(q(n,.3,.4),q(n,.45,.55),q(n,.75,.9)),frac:.22,sc:l,size:.018}:{col:()=>new Z(.75,q(n,.02,.06),.04),frac:.08,sc:l,size:.025})}}else if(T<.8){if(p%2===0){const B=Math.round(9*O);for(let I=0;I<B;I++){const E=n()*Math.PI*2,C=q(n,.3,1.1);Mt(c,v.x+q(n,-.2,.2),q(n,.05,.35),v.z+q(n,-.2,.2),-C,E,0,q(n,.35,.6),Gt(n,0))}}}else if(T<.88&&p%6===0&&L>.6){const B=q(n,.5,1.2);V(v.x,0,v.z,v.x,B,v.z,.09,.07,G);const I=16;for(let E=0;E<I;E++){const C=E/I*Math.PI*2+n()*.3,D=q(n,.15,1.2);Mt(d,v.x,B,v.z,-D,C,q(n,-.2,.2),q(n,.8,1.1),Gt(n,2))}S.push({x:v.x,z:v.z,r:.2})}else U(v.x,.12,v.z,.22,26,0,i,.06)}for(const p of e.climbers){const v=p.q[0]-p.p[0],m=p.q[1]-p.p[1],k=Math.hypot(v,m);if(k<1)continue;const T=v/k,L=m/k,B=Math.max(1,Math.floor(k/3.2));for(let I=0;I<B;I++){if(n()>.8)continue;const E=(I+.5)*(k/B)+q(n,-.6,.6),C=q(n,1.4,2.6),D=p.p[0]+T*E+p.n[0]*.12,F=p.p[1]+L*E+p.n[1]*.12;if(s(D,F,.05))continue;V(D,0,F,D+p.n[0]*.05,p.top*.8,F+p.n[1]*.05,.05,.03);const Q=Math.round(C*420*O);for(let W=0;W<Q;W++){const J=q(n,-.5,.5)*C,rt=Math.pow(n(),.6),pt=p.top+.25-rt*(p.top*.9)*(.6+.4*Math.cos(J*1.6));if(pt<.15)continue;const wt=.05+q(n,0,.35)*(1-rt*.5)+(pt>p.top-.2?q(n,-.3,.1):0),vt=p.p[0]+T*(E+J)+p.n[0]*wt,lt=p.p[1]+L*(E+J)+p.n[1]*wt;s(vt,lt,-.05)&&pt<2||(n()<.62?Mt(h,vt,pt,lt,n()*6,n()*6,n()*6,q(n,.03,.045),dn(n)):Mt(i,vt,pt,lt,n()*6,n()*6,n()*6,q(n,.06,.09),Gt(n,0)))}N.push({x:D,z:F,kind:"cicada"})}}const f=(p,v,m,k,T)=>{if(s(p,v,.3))return;V(p,0,v,p+q(n,-.2,.2),m*.55,v+q(n,-.2,.2),.16,.1);const L=T?5:4;for(let B=0;B<L;B++){const I=B/L*Math.PI*2+n(),E=k*.5,C=p+Math.cos(I)*E,D=v+Math.sin(I)*E,F=m*.72+q(n,-.3,.4);V(p,m*.5,v,C,F,D,.08,.04),U(C,F+.2,D,k*.45,260,0,i,.11)}U(p,m*.85,v,k*.5,240,0,i,.11),S.push({x:p,z:v,r:.3}),N.push({x:p,z:v,kind:"cicada"})},y=(p,v,m)=>{V(p,0,v,p+q(n,-.4,.4),m,v+q(n,-.4,.4),.26,.2,G);const k=18;for(let T=0;T<k;T++)Mt(g,p,m,v,q(n,-.2,.5),T/k*Math.PI*2+n()*.3,0,q(n,.9,1.2),Gt(n,2));S.push({x:p,z:v,r:.35})},b=(p,v,m)=>{V(p,0,v,p,m*.3,v,.12,.1);const k=Math.round(900*O);for(let T=0;T<k;T++){const L=n(),B=.6+L*(m-.6),I=.55*Math.sin(Math.min(1,(1-L)*1.25)*Math.PI*.5)*(.8+.4*n())+.05,E=n()*Math.PI*2;Mt(u,p+Math.cos(E)*I,B,v+Math.sin(E)*I,q(n,-1,.2),E+Math.PI/2,q(n,-.5,.5),.12,Gt(n,1))}};f(-149.3,37,4.6,2.6,!0),f(-147.2,42.8,4.2,2.4,!0),f(-168.46,11.2,6,3.4,!1),f(-163,15.9,5.2,3,!1),f(-175.35,7,4.4,3,!0),f(-157.2,61.8,4,2.2,!0),f(-139,47,5,3,!1),f(-166.5,79.7,4.2,2.4,!0);for(const[p,v,m]of[[-188.4,75.6,9],[-197.6,59.5,12],[-186,31,11.5],[-160,9,13],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])y(p,v,m);for(const[p,v,m]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])b(p,v,m);for(const[p,v]of[[-178.87,27.6],[-178.15,27.9],[-172.2,28.4],[-184.2,12]]){for(let m=0;m<10*O;m++)Mt(c,p+q(n,-.2,.2),.1,v+q(n,-.2,.2),q(n,-.6,-.2),n()*6.3,0,q(n,.7,1.1),Gt(n,2));for(let m=0;m<4;m++)Mt(l,p+q(n,-.25,.25),q(n,.9,1.2),v+q(n,-.25,.25),0,n()*6,1.4,.06,new Z(.8,.28,.03))}const w=[i.build("leaves"),u.build("hedge-leaves"),c.build("big-leaves"),h.build("bougainvillea"),l.build("flowers"),d.build("fan-palms"),g.build("feather-palms")];for(const p of w)p&&a.add(p);const M=(p,v,m)=>{if(!p.length)return;const k=Mo(p),T=new st(k,v);T.castShadow=!0,T.receiveShadow=!0,T.name=m,a.add(T)};return M(R,o.bark,"trunks"),M(G,o.palmBark,"palm-trunks"),M(A,o.soil,"hedge-cores"),{group:a,obstacles:S,emitters:N}}function Mo(o){const e=[],t=[],s=[],r=[];for(const n of o){const i=(n.index,n),u=e.length/3,c=i.getAttribute("position"),h=i.getAttribute("normal"),l=i.getAttribute("uv");for(let d=0;d<c.count;d++)e.push(c.getX(d),c.getY(d),c.getZ(d)),h?t.push(h.getX(d),h.getY(d),h.getZ(d)):t.push(0,1,0),l?s.push(l.getX(d),l.getY(d)):s.push(0,0);if(i.index)for(let d=0;d<i.index.count;d++)r.push(i.index.getX(d)+u);else for(let d=0;d<c.count;d++)r.push(u+d);n.dispose()}const a=new Lt;return a.setAttribute("position",new at(e,3)),a.setAttribute("normal",new at(t,3)),a.setAttribute("uv",new at(s,2)),a.setIndex(e.length/3>65535?new po(r,1):new vo(r,1)),a.computeBoundingSphere(),a}function mn(){return{stucco:Xe(),stuccoWarm:Xe(new Z(1,.97,.92),"stuccoWarm"),painted:U0(),glass:W0(),timber:he(new Z(.3,.15,.07),"timber"),timberDark:he(new Z(.16,.085,.045),"timberDark"),timberBench:he(new Z(.11,.07,.045),"timberBench"),ironGreen:Ke(new Z(.035,.085,.055),"ironGreen"),ironBlack:Ke(new Z(.018,.018,.02),"ironBlack"),terracotta:V0(),rubber:O0(),roof:j0(),leaves:fe("leaves",.55),bracts:fe("bracts",.6),fronds:fe("fronds",.5),bark:Qe(),palmBark:Qe(new Z(.24,.19,.13),"palmbark"),pot:Y0(),ceramicBlue:ge(null,new Z(.55,.62,.78),"ceramicBlue"),ceramicWhite:ge(null,new Z(.8,.8,.76),"ceramicWhite"),coping:X0(),steel:K0(),water:Q0(),poolTile:Z0(),fenceGlass:H0(),lantern:$0(7),cushion:Xt(new Z(.72,.68,.6),"cushion"),lounger:Xt(new Z(.75,.74,.72),"loungerframe"),lifeRing:Xt(new Z(.75,.12,.06),"lifering"),lifeRingWhite:Xt(new Z(.8,.8,.78),"liferingw"),soil:Xt(new Z(.12,.08,.05),"soil")}}function gn(o){const e=new Zt;e.name="north-pool";const t=160,s=new nt,r=new nt,[a,n]=Ft,i=[];for(let w=0;w<=t;w++){const M=w/t*Math.PI*2,p=to(M);i.push({x:Math.cos(M),z:Math.sin(M),nx:Math.cos(M),nz:Math.sin(M),r:p})}let u=0;const c=.065,h=-.04;for(let w=0;w<t;w++){const M=i[w],p=i[w+1],v=a+M.x*M.r,m=n+M.z*M.r,k=a+p.x*p.r,T=n+p.z*p.r,L=Math.hypot(k-v,T-m),B=(T-m)/L,I=-(k-v)/L,E=B*M.x+I*M.z>0?1:-1,C=B*E,D=I*E,F=.38,Q=[v+C*h,c,m+D*h],W=[k+C*h,c,T+D*h],J=[v+C*F,c,m+D*F],rt=[k+C*F,c,T+D*F];s.quadUV(Q,J,rt,W,[u,0],[u,F],[u+L,F],[u+L,0]),s.quad([rt[0],0,rt[2]],[J[0],0,J[2]],[J[0],c,J[2]],[rt[0],c,rt[2]]);const pt=[v+C*(h+.02),c-.05,m+D*(h+.02)],wt=[k+C*(h+.02),c-.05,T+D*(h+.02)];s.quad(pt,wt,W,Q);const vt=[v,c-.06,m],lt=[k,c-.06,T];s.quad(vt,lt,wt,pt),r.quadUV([v,Vt-.4,m],[k,Vt-.4,T],lt,vt,[u,Vt-.4],[u+L,Vt-.4],[u+L,c-.06],[u,c-.06]),u+=L}const l=new st(s.build(),o.coping);l.receiveShadow=!0,l.castShadow=!0,e.add(l);const d=new st(r.build(),o.poolTile);d.receiveShadow=!0,e.add(d);{const w=[a,Vt,n],M=[0,0],p=[];for(let T=0;T<=t;T++){const L=i[T];w.push(a+L.x*(L.r+.01),Vt,n+L.z*(L.r+.01)),M.push(L.x,L.z)}for(let T=1;T<=t;T++)p.push(0,T+1,T);const v=new Lt;v.setAttribute("position",new at(w,3)),v.setAttribute("uv",new at(M,2)),v.setIndex(p),v.computeVertexNormals();const m=v.getAttribute("normal");for(let T=0;T<m.count;T++)m.setXYZ(T,0,1,0);const k=new st(v,o.water);k.receiveShadow=!0,k.name="water",e.add(k)}const g=[];for(const[w,M]of[[-177.88,22.53],[-172.62,16.88]]){const p=Math.atan2(M-n,w-a),v=to(p),m=Math.cos(p),k=Math.sin(p),T=a+m*v,L=n+k*v,B=-k,I=m;for(const E of[-.25,.25]){const C=T+B*E,D=L+I*E,F=new Xo([new ct(C+m*.42,.06,D+k*.42),new ct(C+m*.4,.75,D+k*.4),new ct(C+m*.18,.95,D+k*.18),new ct(C-m*.08,.7,D-k*.08),new ct(C-m*.14,-.1,D-k*.14),new ct(C-m*.14,-1,D-k*.14)]);g.push(new Ko(F,40,.021,8,!1))}for(const E of[-.45,-.75]){const C=new mo(.5,.025,.08);C.rotateY(-Math.atan2(I,B)),C.translate(T-m*.16,E,L-k*.16),g.push(C)}}const R=[],G=new nt,A=[],S=tn,N=[[S.x0,S.z0,S.x1,S.z0],[S.x1,S.z0,S.x1,S.gate[0]],[S.x1,S.gate[1],S.x1,S.z1],[S.x1,S.z1,S.x0,S.z1],[S.x0,S.z1,S.x0,S.z0]];for(const[w,M,p,v]of N){R.push([w,M,p,v]);const m=Math.hypot(p-w,v-M),k=Math.max(1,Math.round(m/1.2));for(let T=0;T<k;T++){const L=T/k+.006,B=(T+1)/k-.006,I=w+(p-w)*L,E=M+(v-M)*L,C=w+(p-w)*B,D=M+(v-M)*B;G.quad([I,.06,E],[C,.06,D],[C,1.08,D],[I,1.08,E]);for(const[F,Q]of[[I,E],[C,D]]){const W=new wo(.025,.03,.22,8);W.translate(F,.11,Q),A.push(W)}}}const O=new st(G.build(),o.fenceGlass);O.renderOrder=10,e.add(O);const V=new st(Mo([...g,...A]),o.steel);V.castShadow=!0,V.receiveShadow=!0,e.add(V);const U=[],x=new nt,f=new nt;for(const w of[-183,-180.6,-178.2,-175.8]){for(const[k,T]of[[-.3,-.9],[.3,-.9],[-.3,.9],[.3,.9]])x.box(w+k-.02,0,28+T-.02,w+k+.02,.3,28+T+.02);x.box(w-.34,.3,28-.95,w+.34,.34,28+.95),f.box(w-.31,.34,28-.35,w+.31,.4,28+.92);const p=new nt;p.box(-.31,0,-.03,.31,.62,.03);const v=p.build();v.rotateX(-.75),v.translate(w,.36,28-.4);const m=new st(v,o.cushion);m.castShadow=!0,m.receiveShadow=!0,e.add(m),U.push({x:w,z:28-.5,r:.45},{x:w,z:28+.5,r:.45})}const y=new st(x.build(),o.lounger);y.castShadow=!0,y.receiveShadow=!0,e.add(y);const b=new st(f.build(),o.cushion);b.castShadow=!0,b.receiveShadow=!0,e.add(b);for(const[w,M,p]of[[-181.36,S.z0-.04,0],[S.x1+.04,16.4,Math.PI/2],[-178.35,S.z1+.04,0]])for(let v=0;v<8;v++){const m=new Qo(.28,.055,8,8,Math.PI/4);m.rotateZ(v*Math.PI/4),m.rotateY(p),m.translate(w,.78,M);const k=new st(m,v%2?o.lifeRing:o.lifeRingWhite);k.castShadow=!0,e.add(k)}{const w=new nt;w.box(-184.55,0,27.2,-184.05,.55,27.9);const M=new st(w.build(),o.painted);M.castShadow=!0,M.receiveShadow=!0,e.add(M),U.push({x:-184.3,z:27.55,r:.45})}return{group:e,fence:R,obstacles:U}}function wn(o,e){const s=Math.max(96,Math.round(512/e*.22)),r=document.createElement("canvas");r.width=512,r.height=s;const a=r.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,s);const n=Math.max(1,Math.round(e/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let u=1;u<n;u++)a.beginPath(),a.moveTo(u/n*512,0),a.lineTo(u/n*512,s),a.stroke();a.strokeStyle="#1d3f8f",a.lineWidth=s*.06,a.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(o,512/2,s*.54,512*.86);const i=new Zo(r);return i.colorSpace=$o,i.anisotropy=4,i}function me(o,e=18){return new Jo(o.map(([t,s])=>new Pt(t,s)),e)}function xn(o,e){const t=new Zt;t.name="props";const s=[],r=[];for(const c of e.signs){const h=c.text.length<=3?.18:.22,l=new xo(c.w,h),d=ge(wn(c.text,c.w),new Z(.8,.8,.76),"sign-"+c.text.replace(/\s/g,"")),g=new st(l,d);g.position.set(c.x+c.nx*.012,c.y,c.z+c.nz*.012),g.lookAt(c.x+c.nx,c.y,c.z+c.nz),t.add(g)}const a=me([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),n=me([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),i=me([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),u=(c,h,l,d,g="none",R=!1)=>{const G=new st(R?i:d?a:n,R?o.ceramicBlue:o.pot);G.position.set(c,h,l),G.rotation.y=c*3.1,G.castShadow=!0,G.receiveShadow=!0,t.add(G);const A=d?.5:R?.55:.31;s.push({x:c,y:h+A+(d?.45:.26),z:l,r:d?.48:.28,n:d?520:180,flower:g}),r.push({x:c,z:l,r:d?.38:.25})};for(const c of[-1,1]){const[h,l]=K(ht,8.25,c);u(h,tt,l,!0)}{const[c,h]=K(ht,4.6,-H+.3);u(c,tt,h,!1,"red")}for(const[c,h,l]of[[1,-ot+.35,!0],[6.4,ot-.35,!0],[5.6,-ot+.3,!1]]){const[d,g]=K(gt,c,h);u(d,0,g,l,"none",!l)}for(const[c,h]of[[-153.15,60.55],[-151.45,59.49],[-150.6,46.7],[-158.6,26.6],[-146,47.6]])u(c,0,h,!1,"red");{const c=new nt,[h,l]=K(gt,3.9,ot-.28),d=gt.ax,g=gt.az;c.obox(h,l,d,g,1.5,.42,.42,.46),c.obox(h-gt.cx*0,l,d,g,1.5,.05,.75,.88);for(const G of[-.65,.65])c.obox(h+d*G,l+g*G,d,g,.06,.4,0,.42),c.obox(h+d*G+gt.cx*.17,l+g*G+gt.cz*.17,d,g,.05,.05,.42,.9);const R=new st(c.build(),o.timberBench);R.castShadow=!0,R.receiveShadow=!0,t.add(R),r.push({x:h+d*.5,z:l+g*.5,r:.35},{x:h-d*.5,z:l-g*.5,r:.35})}{const c=new nt;c.obox(-149.6,54.9,.859,-.512,1,.14,-.01,.006),c.obox(-143.4,51.7,.859,-.512,.7,.12,-.01,.006);const h=new st(c.build(),o.rubber);h.receiveShadow=!0,t.add(h);const l=new nt,[d,g]=K(ht,-.33,H-.45);l.obox(d,g,ht.cx,ht.cz,.4,.04,.5,.95);const R=new st(l.build(),o.painted);R.castShadow=!0,t.add(R)}{const c=new nt,h=new nt,l=-153.67,d=57.81,g=.526,R=.85;for(let S=0;S<4;S++){const N=2.4+S*.36,O=S===3?7.5:N+.36,V=(S+1)*.15,U=l+g*((N+O)/2),x=d+R*((N+O)/2);c.obox(U,x,g,R,O-N,1.5,0,V-.02),h.obox(U+g*.02,x+R*.02,g,R,O-N-.04,1.5,V-.02,V),c.obox(l+g*(N+.02),d+R*(N+.02),g,R,.04,1.5,V-.03,V+.003)}const G=new st(c.build(),o.painted);G.castShadow=!0,G.receiveShadow=!0,t.add(G);const A=new st(h.build(),o.terracotta);A.castShadow=!0,A.receiveShadow=!0,t.add(A)}return{group:t,balls:s,obstacles:r}}const Kt=[];async function bn(o,e,t){const s=new Zt;s.name="world";const r=mn(),a=()=>new Promise(f=>setTimeout(f,0));e(.05,"Laying the terracotta");const n=()=>new At,i={uLaneA:{value:Array.from({length:8},n)},uLaneB:{value:Array.from({length:8},n)},uRectA:{value:Array.from({length:8},n)},uRectB:{value:Array.from({length:8},n)},uRectC:{value:Array.from({length:8},n)},uMatA:{value:Array.from({length:4},n)},uPool:{value:Array.from({length:5},n)},uDeck:{value:new At(j.x0,j.x1,j.z0,j.z1)}};let u=0;for(const f of zt){let y=0;for(let b=0;b+1<f.pts.length&&u<8;b++){const w=f.pts[b],M=f.pts[b+1];i.uLaneA.value[u].set(w[0],w[1],M[0],M[1]),i.uLaneB.value[u].set(f.hw,f.front,y,f.kind),y+=Math.hypot(M[0]-w[0],M[1]-w[1]),u++}}xt.forEach((f,y)=>{i.uRectA.value[y].set(f.f.ox,f.f.oz,f.f.ax,f.f.az),i.uRectB.value[y].set(f.a0,f.a1,f.c0,f.c1),i.uRectC.value[y].set(f.kind,f.y,0,0)}),Kt.length=0;{const[f,y]=K(ht,6.1,0);Kt.push([f,y,.95,Math.atan2(ht.az,ht.ax)]);const[b,w]=K(gt,4.9,0);Kt.push([b,w,.8,Math.atan2(gt.az,gt.ax)])}Kt.forEach((f,y)=>i.uMatA.value[y].set(f[0],f[1],f[2],f[3])),Ae.forEach(([f,y,b],w)=>i.uPool.value[w].set(Ft[0]+f,Ft[1]+y,b,0));const c=N0(i),h=new st(new xo(170,170).rotateX(-Math.PI/2),c);h.position.set(-160,0,50),h.receiveShadow=!0,h.name="ground",s.add(h);{const f=new Lt,y=[[1,ut.a1,-H,.12],[1.65,ut.a1,.12,H],[ut.a0,ut.a1,-2.3,-H],[ut.a0,ut.a1,H,ut.hw]],b=[],w=[];for(const[v,m,k,T]of y){const L=b.length/3;for(const[B,I]of[[v,k],[m,k],[m,T],[v,T]]){const[E,C]=K(ht,B,I);b.push(E,.4,C)}w.push(L,L+2,L+1,L,L+3,L+2)}if(f.setAttribute("position",new at(b,3)),f.setAttribute("normal",new at(b.map((v,m)=>m%3===1?1:0),3)),f.setAttribute("uv",new at(new Array(b.length/3*2).fill(0),2)),f.setIndex(w),f.computeVertexNormals(),f.getAttribute("normal").getY(0)<0){for(let v=0;v<w.length;v+=3)[w[v+1],w[v+2]]=[w[v+2],w[v+1]];f.setIndex(w),f.computeVertexNormals()}const p=new st(f,c);p.receiveShadow=!0,s.add(p)}await a(),e(.2,"Raising the walls");const l=hn(r);s.add(l.group),await a(),e(.45,"Filling the north pool");const d=gn(r);s.add(d.group);const g=xn(r,l);s.add(g.group),await a();const R=[...d.obstacles,...g.obstacles],G=(f,y)=>{let b=!1;for(const w of zt){const M=Ut(w,f,y);M.d<=w.hw-.05&&M.s>=w.walk[0]&&M.s<=w.walk[1]&&(b=!0)}if(!b)for(const w of xt)yt(w,f,y,-.22)&&(b=!0);if(!b&&f>j.x0+.25&&f<j.x1&&y>j.z0+.25&&y<j.z1-.25&&(b=!0),!b||en(f,y,.45))return!1;for(const w of R)if(Math.hypot(f-w.x,y-w.z)<w.r+.2)return!1;for(const[w,M,p,v]of d.fence){const m=p-w,k=v-M,T=m*m+k*k,L=Math.max(0,Math.min(1,((f-w)*m+(y-M)*k)/T));if(Math.hypot(f-(w+m*L),y-(M+k*L))<.28)return!1}return!0};e(.6,"Training the bougainvillea");const A=vn(r,l,t.foliageDensity,(f,y,b)=>we(f,y,b),g.balls);s.add(A.group);for(const f of A.obstacles)R.push(f);await a();const S=[];for(const f of l.lanterns.filter(y=>y.hanging)){const y=new t0(16757865,2.2,7.5,2);y.position.set(f.x,f.y-.05,f.z),y.castShadow=!1,s.add(y),S.push(y)}const N=[];{const[f,y]=K(ht,Nt/2,0);N.push([f,y,ht.ax,ht.az,Nt/2,H,mt,2.4]);const[b,w]=K(gt,St/2,0);N.push([b,w,gt.ax,gt.az,St/2,ot,bt,2.2])}N.forEach((f,y)=>{Y.uCoverA.value[y].set(f[0],f[1],f[2],f[3]),Y.uCoverB.value[y].set(f[4],f[5],f[6],f[7])});const O=N.map(f=>({cx:f[0],cz:f[1],ax:f[2],az:f[3],halfLen:f[4]+1.2,halfWidth:f[5]+.2,height:f[6]+.2,density:.022})),V=(f,y)=>{for(const b of N){const w=f-b[0],M=y-b[1],p=w*b[2]+M*b[3],v=-w*b[3]+M*b[2];if(Math.abs(p)<b[4]&&Math.abs(v)<b[5]+.1)return Math.min(1,(b[4]-Math.abs(p))/2)}return 0},U=(f,y)=>{for(const M of Kt){const p=f-M[0],v=y-M[1],m=Math.cos(M[3]),k=Math.sin(M[3]);if(Math.abs(m*p+k*v)<M[2]&&Math.abs(-k*p+m*v)<M[2]*.68)return"pebble"}const[b,w]=Ce(ht,f,y);if(b>0&&b<1.65&&w>.12&&w<H)return"rubber";for(const M of xt)if(yt(M,f,y)&&M.kind===2)return"glaze";if(f>j.x0&&f<j.x1&&y>j.z0&&y<j.z1)return"deck";for(const M of zt)if(Ut(M,f,y).d<M.hw&&M.kind===2)return"glaze";return"tile"};o.add(s),e(1,"Ready");const x=[...A.emitters,{x:Ft[0],z:Ft[1],kind:"pool"}];return{group:s,mats:r,arch:l,walkable:G,groundY:nn,surfaceAt:U,coverAt:V,airs:O,lights:S,emitters:x,poolCentre:Ft}}class yn{constructor(e){P(this,"x",0);P(this,"z",0);P(this,"yaw",0);P(this,"pitch",0);P(this,"eye",1.62);P(this,"y",0);P(this,"vx",0);P(this,"vz",0);P(this,"phase",0);P(this,"crouchT",0);P(this,"yawVel",0);P(this,"dip",0);P(this,"lastGround",0);P(this,"onStep",null);P(this,"speed",0);this.env=e}teleport(e,t,s,r,a){this.x=e,this.z=t,this.yaw=s*Math.PI/180,this.pitch=r*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(e,t),this.y=a!==void 0?a-this.eye:this.lastGround}update(e,t,s){var O;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(e,.001)*.15;const r=t.crouch?1:0;this.crouchT+=(r-this.crouchT)*Math.min(1,e*8);const a=t.crouch?.75:t.run?2.7:1.4,n=Math.sin(this.yaw),i=-Math.cos(this.yaw),u=Math.cos(this.yaw),c=Math.sin(this.yaw);let h=n*t.move.y+u*t.move.x,l=i*t.move.y+c*t.move.x;const d=Math.hypot(h,l);d>1&&(h/=d,l/=d);const g=h*a,R=l*a,G=d>.01?7:9;this.vx+=(g-this.vx)*Math.min(1,e*G),this.vz+=(R-this.vz)*Math.min(1,e*G);const A=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*e/.08));for(let V=0;V<A;V++){const U=this.vx*e/A,x=this.vz*e/A,f=this.x+U,y=this.z+x;this.env.walkable(f,y)?(this.x=f,this.z=y):this.env.walkable(f,this.z)?(this.x=f,this.vz*=.5):this.env.walkable(this.x,y)?(this.z=y,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}this.speed=Math.hypot(this.vx,this.vz);const S=this.env.groundY(this.x,this.z);Math.abs(S-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=S,this.y+=(S-this.y)*Math.min(1,e*10),this.dip*=Math.exp(-e*7);const N=this.phase;this.phase+=this.speed*e*(t.run?2.15:2.6),Math.floor(N/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((O=this.onStep)==null||O.call(this,this.speed))}apply(e,t,s){const r=this.eye-(this.eye-1.05)*this.crouchT,a=t,n=Math.min(1,this.speed/2.7),i=Math.abs(Math.sin(this.phase))*(.022+.03*n)*a*Math.min(1,this.speed/.6),u=Math.sin(this.phase)*.012*a*Math.min(1,this.speed/.6),c=Math.sin(s*1.6)*.004*a,h=Math.cos(this.yaw),l=Math.sin(this.yaw);e.position.set(this.x+h*u,this.y+r+i+c-this.dip*a,this.z+l*u),e.rotation.order="YXZ";const d=e0.clamp(-this.yawVel*.012,-.05,.05)*a+Math.sin(this.phase*.5)*.004*a*n;e.rotation.set(this.pitch+Math.sin(s*.9)*.002*a,-this.yaw,d)}}function co(o,e,t=!1){const s=Math.floor(o.sampleRate*e),r=o.createBuffer(2,s,o.sampleRate);for(let a=0;a<2;a++){const n=r.getChannelData(a);let i=0,u=0,c=0;for(let h=0;h<s;h++){const l=Math.random()*2-1;t?(i=.99765*i+l*.099,u=.963*u+l*.2965,c=.57*c+l*1.0526,n[h]=(i+u+c+l*.1848)*.18):n[h]=l}}return r}function lo(o,e,t){const s=Math.floor(o.sampleRate*e),r=o.createBuffer(2,s,o.sampleRate);for(let a=0;a<2;a++){const n=r.getChannelData(a);for(let i=0;i<s;i++){const u=i/o.sampleRate;n[i]=(Math.random()*2-1)*Math.pow(1-u/e,3)*.5}for(const i of t){const u=Math.floor((i+a*.0031)*o.sampleRate);u<s&&(n[u]+=.6*(1-i/e))}}return r}class Sn{constructor(e,t){P(this,"ctx",null);P(this,"master");P(this,"dry");P(this,"wetIn");P(this,"wetOut");P(this,"passageSend");P(this,"courtSend");P(this,"noise");P(this,"pink");P(this,"cicadas",[]);P(this,"poolGain");P(this,"poolPanner");P(this,"nextSwift",0);P(this,"enabled",!0);this.emitters=e,this.pool=t}start(){if(this.ctx){this.ctx.resume();return}const e=window.AudioContext||window.webkitAudioContext;if(!e)return;const t=new e;this.ctx=t,this.noise=co(t,3),this.pink=co(t,6,!0);const s=t.createBiquadFilter();s.type="highpass",s.frequency.value=36;const r=t.createDynamicsCompressor();r.threshold.value=-18,r.ratio.value=3,this.master=t.createGain(),this.master.gain.value=this.enabled?.9:0,this.master.connect(s).connect(r).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const a=t.createConvolver();a.buffer=lo(t,.75,[.009,.018,.027,.041,.055]);const n=t.createConvolver();n.buffer=lo(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(a).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(n).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(e){this.enabled=e,this.ctx&&this.master.gain.setTargetAtTime(e?.9:0,this.ctx.currentTime,.1)}loop(e,t=1){const s=this.ctx.createBufferSource();return s.buffer=e,s.loop=!0,s.playbackRate.value=t,s.loopStart=Math.random()*.5,s.start(0,Math.random()*e.duration),s}panner(e,t,s,r=3,a=1.2){const n=this.ctx.createPanner();return n.panningModel="HRTF",n.distanceModel="inverse",n.refDistance=r,n.rolloffFactor=a,n.positionX.value=e,n.positionY.value=t,n.positionZ.value=s,n}beds(){const e=this.ctx;{const r=this.loop(this.pink,1),a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=1400,a.Q.value=.4;const n=e.createGain();n.gain.value=.05;const i=e.createOscillator();i.frequency.value=.07;const u=e.createGain();u.gain.value=.035,i.connect(u).connect(n.gain),i.start(),r.connect(a).connect(n).connect(this.dry)}{const r=this.loop(this.pink,.6),a=e.createBiquadFilter();a.type="lowpass",a.frequency.value=420;const n=e.createGain();n.gain.value=.05;const i=e.createOscillator();i.frequency.value=.11;const u=e.createGain();u.gain.value=.03,i.connect(u).connect(n.gain),i.start();const c=this.panner(-150,0,260,60,.3);r.connect(a).connect(n).connect(c).connect(this.dry)}const t=this.emitters.filter(r=>r.kind==="cicada"),s=[];for(const r of t)s.every(a=>Math.hypot(a.x-r.x,a.z-r.z)>12)&&s.push(r);for(const r of s.slice(0,7)){const a=this.loop(this.noise,1),n=e.createBiquadFilter();n.type="bandpass",n.frequency.value=4200+Math.random()*2500,n.Q.value=6;const i=e.createGain();i.gain.value=0;const u=e.createOscillator();u.type="square",u.frequency.value=55+Math.random()*60;const c=e.createGain();c.gain.value=.5,u.connect(c).connect(i.gain),u.start();const h=e.createGain();h.gain.value=0;const l=this.panner(r.x,3.5,r.z,2.5,1.4);a.connect(n).connect(i).connect(h).connect(l),l.connect(this.dry),l.connect(this.wetIn),this.cicadas.push({g:h,p:l,x:r.x,z:r.z})}{const r=this.loop(this.noise,.5),a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=600,a.Q.value=3,this.poolGain=e.createGain(),this.poolGain.gain.value=0;const n=e.createOscillator();n.frequency.value=.6;const i=e.createGain();i.gain.value=300,n.connect(i).connect(a.frequency),n.start(),this.poolPanner=this.panner(this.pool[0],0,this.pool[1],3,1.5),r.connect(a).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.nextSwift=e.currentTime+3}swifts(e,t){const s=this.ctx,r=3+Math.floor(Math.random()*5),a=s.currentTime,n=Math.random()*Math.PI*2;for(let i=0;i<r;i++){const u=1.2+Math.random()*1.2,c=a+Math.random()*1.2,h=this.panner(e+Math.cos(n)*30,14+Math.random()*6,t+Math.sin(n)*30,6,1);h.positionX.linearRampToValueAtTime(e-Math.cos(n)*30,c+u),h.positionZ.linearRampToValueAtTime(t-Math.sin(n)*30,c+u);for(let l=0;l<6;l++){const d=c+l*(u/6)+Math.random()*.05,g=s.createOscillator(),R=3600+Math.random()*2400;g.frequency.setValueAtTime(R,d),g.frequency.exponentialRampToValueAtTime(R*1.35,d+.07);const G=s.createOscillator();G.frequency.value=70+Math.random()*40;const A=s.createGain();A.gain.value=600,G.connect(A).connect(g.frequency);const S=s.createGain();S.gain.setValueAtTime(0,d),S.gain.linearRampToValueAtTime(.03,d+.01),S.gain.exponentialRampToValueAtTime(5e-4,d+.09),g.connect(S).connect(h),g.start(d),G.start(d),g.stop(d+.1),G.stop(d+.1)}h.connect(this.dry),h.connect(this.wetIn)}}step(e,t,s){if(!this.ctx||!this.enabled)return;const r=this.ctx,a=r.currentTime,n=r.createBufferSource();n.buffer=this.noise;const i=r.createBiquadFilter(),u=r.createBiquadFilter(),c=r.createGain(),h=(s?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let l=.06;switch(e){case"glaze":i.type="bandpass",i.frequency.value=3200,i.Q.value=1.5,l=.09;break;case"pebble":i.type="bandpass",i.frequency.value=2200,i.Q.value=.6,l=.12;break;case"rubber":i.type="lowpass",i.frequency.value=320,i.Q.value=.7,l=.08;break;case"deck":i.type="bandpass",i.frequency.value=1500,i.Q.value=1,l=.05;break;default:i.type="bandpass",i.frequency.value=2400,i.Q.value=1.1,l=.06}if(u.type="peaking",u.frequency.value=350,u.gain.value=8,c.gain.setValueAtTime(0,a),c.gain.linearRampToValueAtTime(.32*h,a+.004),c.gain.exponentialRampToValueAtTime(.001,a+l),n.playbackRate.value=.94+Math.random()*.12,n.connect(i).connect(u).connect(c),c.connect(this.dry),c.connect(this.wetIn),n.start(a,Math.random()*2,l+.02),e==="pebble")for(let d=1;d<3;d++){const g=r.createBufferSource();g.buffer=this.noise;const R=r.createGain();R.gain.setValueAtTime(0,a+d*.025),R.gain.linearRampToValueAtTime(.12*h,a+d*.025+.003),R.gain.exponentialRampToValueAtTime(.001,a+d*.025+.04),g.connect(i),g.connect(R).connect(this.dry),g.start(a+d*.025,Math.random()*2,.05)}}update(e,t,s,r,a,n){if(!this.ctx)return;const i=this.ctx,u=i.listener,c=i.currentTime;u.positionX&&(u.positionX.setTargetAtTime(e,c,.05),u.positionY.setTargetAtTime(t,c,.05),u.positionZ.setTargetAtTime(s,c,.05),u.forwardX.setTargetAtTime(Math.sin(r),c,.05),u.forwardY.value=0,u.forwardZ.setTargetAtTime(-Math.cos(r),c,.05),u.upX.value=0,u.upY.value=1,u.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*a,c,.3),this.courtSend.gain.setTargetAtTime(.25*(1-a),c,.3),this.cicadas.forEach((l,d)=>{const g=Math.max(0,Math.sin(n*(.09+d*.013)+d*2.1));l.g.gain.setTargetAtTime(.05*g*g*(1-.6*a),c,.5)});const h=Math.hypot(e-this.pool[0],s-this.pool[1]);this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-h/14),c,.4),c>this.nextSwift&&(a<.5&&this.swifts(e,s),this.nextSwift=c+10+Math.random()*20)}}_0();const $=o=>document.getElementById(o);function Qt(o,e){$("loader-bar").style.width=Math.round(o*100)+"%",$("loader-text").textContent=e}function be(o){const e=$("fatal");e.hidden=!1,e.innerHTML="<div><h2>The pilot cannot start</h2><p>"+o+"</p></div>",$("loader").hidden=!0}const Mn=()=>new Promise(o=>requestAnimationFrame(()=>o())),uo=ze[0];function zn(o,e){if(yt(xt[1],o,e)||yt(xt[2],o,e))return"Calle Elena · covered walkway";if(yt(xt[3],o,e))return"Calle Miguel · covered passage";if(o>j.x0&&o<j.x1&&e>j.z0&&e<j.z1)return"North pool";let t="",s=9;for(const r of zt){const a=Ut(r,o,e).d;a<s&&(s=a,t=r.name)}return t}async function kn(){const o=c0();Yt&&document.body.classList.add("touch"),o.hud||document.body.classList.add("nohud");const e=$("view"),t=new Ye(o.time?{time:o.time}:{});o.quality?t.value.quality=o.quality:Yt&&!localStorage.getItem("villacana-pilot-settings-v1")&&(t.value.quality=Ye.defaultQuality(!0)),(o.cam||!o.hud)&&(t.value.flashlight=!1);let s;try{s=new T0(e,()=>t.value)}catch(z){be("WebGL 2 is required. "+z.message);return}if(!s.caps.webgl2||!s.caps.halfFloat){be("This browser lacks WebGL 2 with half-float render targets.");return}s.debug=o.debug;const r=s.renderer,a=new Se,n=new o0(62,16/9,.05,400);a.add(n),Qt(.05,"Lighting the sky");const i=new G0(r);a.add(i.dome);const u=new n0(16777215,1);u.castShadow=!0,a.add(u,u.target),s.sun=u;const c=new s0(16773596,0,22,.42,.55,1.6);c.position.set(.12,-.18,0),c.target.position.set(0,-.3,-4),n.add(c,c.target);let h=Oe(t.value.time);const l=()=>{h=Oe(t.value.time),u.color.copy(h.colour),u.intensity=Y.uSunIntensity.value,s.sunColor.copy(h.colour).multiplyScalar(Y.uSunIntensity.value/7),s.shaftGain=t.value.time==="golden"?1.25:.7,q0(u,h.dir,Bt[t.value.quality].shadowSize),r.shadowMap.needsUpdate=!0,i.refreshEnvironment(a);const z=Math.max(.1,Math.sin(h.sun.elevation*Math.PI/180)),_=Y.uSunIntensity.value*Math.pow(z,.6)*.42;Y.uGroundBounce.value.setRGB(h.colour.r*.48*_,h.colour.g*.25*_,h.colour.b*.14*_)},d=Bt[t.value.quality];s.setQuality(d);const g=()=>Math.min(window.devicePixelRatio||1,2),R=()=>o.w&&o.h?[o.w,o.h]:[window.innerWidth,window.innerHeight],G=()=>{const[z,_]=R();s.fit(z,_,o.w?1:g()),n.aspect=z/_,n.fov=z<_?78:62,n.updateProjectionMatrix()};G(),l(),Qt(.15,"Building Calle Elena"),await Mn();const A=await bn(a,(z,_)=>Qt(.15+.7*z,_),d);s.setAirBoxes(A.airs),r.shadowMap.needsUpdate=!0;const S=new yn({walkable:A.walkable,groundY:A.groundY}),N=new Sn(A.emitters,A.poolCentre),O=i0(o.cam),V=z=>{S.teleport(z.x,z.z,z.yaw,z.pitch,z.y);const _=$("compare");_.src="photos-ref/"+z.photo+".jpg"};V(O??uo),S.apply(n,0,0),Qt(.92,"Compiling shaders"),await r.compileAsync(a,n),Qt(1,"Ready"),$("loader").hidden=!0;let U=o.autostart||!o.hud?"play":"title",f=!!O&&(!o.hud||o.autostart)&&!o.hud;const y=new Set,b={move:new Pt,run:!1,crouch:!1,lookDX:0,lookDY:0};let w=!1,M=!1;const p={id:-1,x:0,y:0,cx:0,cy:0},v={id:-1,x:0,y:0};let m=!1,k=0,T=0;const L=.0022,B=$("hud"),I=$("panel"),E=$("title"),C=z=>{const _=$("toast");_.textContent=z,_.classList.add("show"),clearTimeout(C.h),C.h=window.setTimeout(()=>_.classList.remove("show"),1800)},D=z=>{U=z,E.hidden=z!=="title",B.hidden=z==="title"||!o.hud,I.hidden=z!=="pause",z!=="play"&&document.pointerLockElement&&document.exitPointerLock()};D(U);const F=()=>{if(!(Yt||!o.hud))try{const z=e.requestPointerLock();z&&typeof z.catch=="function"&&z.catch(()=>{})}catch{}};$("explore").addEventListener("click",()=>{N.start(),N.setEnabled(t.value.sound),f=!1,D("play"),F()});const Q=()=>D("pause");$("title-gear").addEventListener("click",Q),$("btn-pause").addEventListener("click",Q),$("panel-close").addEventListener("click",()=>D(E.hidden||U!=="title"?"play":"title")),$("btn-resume").addEventListener("click",()=>{N.start(),D("play"),F()}),$("btn-restart").addEventListener("click",()=>{V(uo),D("play"),F(),C("Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&U==="play"&&!Yt&&D("pause")}),e.addEventListener("click",()=>{U==="play"&&!document.pointerLockElement&&F()}),window.addEventListener("keydown",z=>{var _,X;y.add(z.code),z.code==="Escape"&&(U==="pause"?(D("play"),F()):U==="play"&&D("pause")),U==="play"&&(z.code==="KeyF"&&!z.shiftKey&&(t.set("flashlight",!t.value.flashlight),C(t.value.flashlight?"Torch on":"Torch off")),z.code==="KeyF"&&z.shiftKey&&((X=(_=document.documentElement).requestFullscreen)==null||X.call(_)),z.code==="KeyG"&&(t.set("bounce",!t.value.bounce),C(t.value.bounce?"Bounced light on":"Bounced light off")),z.code==="KeyC"&&(w=!w),z.code==="KeyP"&&Le())}),window.addEventListener("keyup",z=>y.delete(z.code)),window.addEventListener("blur",()=>y.clear()),document.addEventListener("mousemove",z=>{U==="play"&&(document.pointerLockElement===e?(b.lookDX+=z.movementX*L,b.lookDY+=z.movementY*L):m&&(b.lookDX+=(z.clientX-k)*L*1.4,b.lookDY+=(z.clientY-T)*L*1.4,k=z.clientX,T=z.clientY))}),e.addEventListener("mousedown",z=>{m=!0,k=z.clientX,T=z.clientY}),window.addEventListener("mouseup",()=>m=!1);const W=$("stick"),J=W.querySelector("i");W.addEventListener("touchstart",z=>{const _=z.changedTouches[0],X=W.getBoundingClientRect();p.id=_.identifier,p.cx=X.left+X.width/2,p.cy=X.top+X.height/2,p.x=(_.clientX-p.cx)/(X.width/2),p.y=(_.clientY-p.cy)/(X.height/2),z.preventDefault()},{passive:!1});const rt=z=>{for(const _ of Array.from(z.changedTouches))if(_.identifier===p.id){const X=W.getBoundingClientRect();let it=(_.clientX-p.cx)/(X.width/2),dt=(_.clientY-p.cy)/(X.height/2);const Ht=Math.hypot(it,dt);Ht>1&&(it/=Ht,dt/=Ht),p.x=it,p.y=dt,J.style.transform="translate("+it*34+"px,"+dt*34+"px)"}else _.identifier===v.id&&(b.lookDX+=(_.clientX-v.x)*.0048,b.lookDY+=(_.clientY-v.y)*.0048,v.x=_.clientX,v.y=_.clientY);z.preventDefault()},pt=z=>{for(const _ of Array.from(z.changedTouches))_.identifier===p.id&&(p.id=-1,p.x=p.y=0,J.style.transform=""),_.identifier===v.id&&(v.id=-1)};e.addEventListener("touchstart",z=>{if(U!=="play")return;const _=z.changedTouches[0];v.id<0&&(v.id=_.identifier,v.x=_.clientX,v.y=_.clientY),z.preventDefault()},{passive:!1}),window.addEventListener("touchmove",rt,{passive:!1}),window.addEventListener("touchend",pt),window.addEventListener("touchcancel",pt),$("btn-crouch").addEventListener("click",()=>w=!w),$("btn-run").addEventListener("click",()=>{M=!M,$("btn-run").classList.toggle("on",M)}),$("btn-torch").addEventListener("click",()=>t.set("flashlight",!t.value.flashlight));const wt=[["exposure",z=>(z>=0?"+":"")+z.toFixed(1)+" EV"],["bodycam",z=>Math.round(z*100)+"%"],["motion",z=>Math.round(z*100)+"%"],["sharpness",z=>Math.round(z*100)+"%"]];for(const[z,_]of wt){const X=$("s-"+z),it=$("o-"+z);X.value=String(t.value[z]),it.textContent=_(Number(X.value)),X.addEventListener("input",()=>{t.set(z,Number(X.value)),it.textContent=_(Number(X.value))})}const vt=$("s-quality"),lt=()=>vt.querySelectorAll("button").forEach(z=>z.classList.toggle("on",z.dataset.q===t.value.quality));lt(),vt.querySelectorAll("button").forEach(z=>z.addEventListener("click",()=>{const _=z.dataset.q;t.set("quality",_),s.setQuality(Bt[_]),G(),l(),lt(),C(Bt[_].label)}));const ce=$("s-time");ce.value=t.value.time,ce.addEventListener("change",()=>{t.set("time",ce.value),l()});const De=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[z,_]of De){const X=$(z);X.checked=!!t.value[_],X.addEventListener("change",()=>t.set(_,X.checked))}t.on((z,_)=>{for(const[X,it]of De)it===_&&($(X).checked=!!z[it]);_==="sound"&&N.setEnabled(z.sound)});const zo=$("photo-views");for(const z of ze){const _=document.createElement("button");_.innerHTML="<b>"+z.id+"</b>"+z.label,_.title=z.note+" ("+z.photo+")",_.addEventListener("click",()=>{V(z),D("play"),F()}),zo.appendChild(_)}const Re=$("t-compare");Re.addEventListener("change",()=>$("compare").hidden=!Re.checked);const Le=()=>{s.render(a,n,{time:performance.now()/1e3,dt:1/60});const z=e.toDataURL("image/jpeg",.92),_=document.createElement("a"),X=new Date,it=dt=>String(dt).padStart(2,"0");_.download="villacana-"+X.getFullYear()+"-"+it(X.getMonth()+1)+"-"+it(X.getDate())+"T"+it(X.getHours())+"-"+it(X.getMinutes())+"-"+it(X.getSeconds())+".jpg",_.href=z,_.click(),C("Still saved")};$("btn-save").addEventListener("click",Le),window.addEventListener("resize",G);let Ee=performance.now(),Ge=0,_e=0,Jt=0,le=0,qe="",Fe=0;const ue={camera:n,pipeline:s,scene:a,store:t,world:A,player:S,frames:0,fps:0,openPanel:Q,goHero:V};window.__pilot=ue;const Ie=z=>{const _=Math.min(.1,(z-Ee)/1e3);Ee=z;const X=z/1e3;Y.uTime.value=X;const it=t.value;if(Y.uBounce.value+=((it.bounce?1:0)-Y.uBounce.value)*Math.min(1,_*6),c.intensity=it.flashlight?14:0,U==="play"&&!f){const dt=Ht=>y.has(Ht)?1:0;b.move.set(dt("KeyD")-dt("KeyA")+p.x,dt("KeyW")+dt("ArrowUp")-dt("KeyS")-dt("ArrowDown")-p.y),b.lookDX+=(dt("ArrowRight")-dt("ArrowLeft"))*_*1.8,b.run=y.has("ShiftLeft")||y.has("ShiftRight")||M||Math.hypot(p.x,p.y)>.95,b.crouch=w,S.update(_,b,it.motion)}else U==="title"&&(b.lookDX=Math.sin(X*.15)*6e-4,b.lookDY=0,b.move.set(0,0),S.update(_,b,it.motion));if(b.lookDX=0,b.lookDY=0,S.apply(n,f?0:it.motion,X),i.follow(n),N.update(n.position.x,n.position.y,n.position.z,S.yaw,A.coverAt(S.x,S.z),X),U==="play"&&o.hud){const dt=zn(S.x,S.z);dt!==qe&&(qe=dt,Fe=X,$("place").textContent=dt),$("place").style.opacity=X-Fe<3.5?"1":"0"}s.render(a,n,{time:X,dt:_}),Ge++,le++,Jt+=_,Jt>1&&(_e=le/Jt,le=0,Jt=0),ue.frames=Ge,ue.fps=Math.round(_e),requestAnimationFrame(Ie)};S.onStep=z=>N.step(A.surfaceAt(S.x,S.z),z,b.crouch),requestAnimationFrame(Ie)}kn().catch(o=>be(String(o&&o.message?o.message:o)));
