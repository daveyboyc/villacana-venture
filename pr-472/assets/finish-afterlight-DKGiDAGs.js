var Re=Object.defineProperty;var _e=(s,e,t)=>e in s?Re(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var l=(s,e,t)=>_e(s,typeof e!="symbol"?e+"":e,t);import{ar as ye,an as pe,aL as Ae,ay as ie,z as be,a as te,l as Se,ax as Ee,$ as Me,r as F,K as k,h as H,aM as oe,m as X,V as p,ah as Ne,a6 as Te,bK as Oe,bL as Fe,aV as Ve,ai as Pe,T as K,N as Ie,M as ne,bM as Be,G as Ge,Z as Le,I as je,a0 as We,aH as $e,bN as qe}from"./analytics-C8IhhQYE.js";import"./asset-DmZE65Zp.js";const le=new Me;le.setAttribute("position",new F([-1,-1,0,3,-1,0,-1,3,0],3));le.setAttribute("uv",new F([0,0,2,0,0,2],2));const He="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",De=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,Ke=new Ee(-1,1,1,-1,0,1),Ce=new Se,ce=new te(le,void 0);ce.frustumCulled=!1;Ce.add(ce);function D(s,e,t={}){return new be({vertexShader:He,fragmentShader:s,uniforms:e,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function C(s,e,t){ce.material=e,s.setRenderTarget(t),s.render(Ce,Ke)}function z(s,e,t={}){return new ye(Math.max(1,Math.floor(s)),Math.max(1,Math.floor(e)),{type:ie,format:Ae,minFilter:pe,magFilter:pe,depthBuffer:!1,generateMipmaps:!1,...t})}const Xe=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${De}
vec3 vp(vec2 uv){ float z = -uProj[3][2] / (2.0 * (1.0 - texture2D(tDepth, uv).r) - (1.0 + uProj[2][2])); return vec3((uv * 2.0 - 1.0) * z / vec2(uProj[0][0], uProj[1][1]), -z); }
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
      rr = max(rr * rr, 2.0 / (radiusUv * uRes.y));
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
}`,Ze=`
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
}`;class Ye{constructor(e,t){l(this,"rt");l(this,"tmp");l(this,"gtao");l(this,"blur");l(this,"frame",0);this.rt=z(e,t,{type:oe}),this.tmp=z(e,t,{type:oe}),this.gtao=D(Xe,{tDepth:{value:null},tG:{value:null},uProj:{value:new H},uRes:{value:new k(e,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=D(Ze,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new k(1/e,1/t)},uProjInv:{value:new H}})}resize(e,t){this.rt.setSize(e,t),this.tmp.setSize(e,t),this.gtao.uniforms.uRes.value.set(e,t),this.blur.uniforms.uTexel.value.set(1/e,1/t)}render(e,t,r,o,a){const u=this.gtao.uniforms;u.tDepth.value=r,u.tG.value=o,u.uRadius.value=a,u.uProj.value.copy(t.projectionMatrix),u.uFrame.value=this.frame++%16,C(e,this.gtao,this.tmp);const c=this.blur.uniforms;c.tAO.value=this.tmp.texture,c.tDepth.value=r,c.uProjInv.value.copy(t.projectionMatrixInverse),C(e,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const Je=`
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
}`,Qe=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class et{constructor(e,t){l(this,"down",[]);l(this,"up",[]);l(this,"downMat");l(this,"upMat");l(this,"levels",5);this.downMat=D(Je,{tSrc:{value:null},uTexel:{value:new k},uClamp:{value:40}}),this.upMat=D(Qe,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new k},uMix:{value:.9}}),this.build(e,t)}build(e,t){for(const r of[...this.down,...this.up])r.dispose();this.down=[],this.up=[];for(let r=0;r<this.levels;r++){const o=Math.pow(2,r+1);this.down.push(z(e/o,t/o)),this.up.push(z(e/o,t/o))}}resize(e,t){this.build(e,t)}get output(){return this.up[0].texture}render(e,t,r,o){let a=t,u=r,c=o;for(let f=0;f<this.levels;f++)this.downMat.uniforms.tSrc.value=a,this.downMat.uniforms.uTexel.value.set(1/u,1/c),C(e,this.downMat,this.down[f]),a=this.down[f].texture,u=this.down[f].width,c=this.down[f].height;let n=this.down[this.levels-1].texture,i=this.down[this.levels-1].width,v=this.down[this.levels-1].height;for(let f=this.levels-1;f>=0;f--)this.upMat.uniforms.tLow.value=n,this.upMat.uniforms.tHigh.value=this.down[f].texture,this.upMat.uniforms.uTexel.value.set(1/i,1/v),this.upMat.uniforms.uMix.value=f===this.levels-1?0:.85,C(e,this.upMat,this.up[f]),n=this.up[f].texture,i=this.up[f].width,v=this.up[f].height}dispose(){for(const e of[...this.down,...this.up])e.dispose()}}const tt=`
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform float uAO;
varying vec2 vUv;
void main(){
  vec3 c = texture2D(tColor, vUv).rgb;
  vec4 g = texture2D(tG, vUv);
  // the sky writes no roughness: occlusion must never darken it
  if (uAO > 0.0 && g.b > 0.01) {
    // sunlit pixels keep their direct light; occlusion bites into the shade
    c *= mix(1.0, mix(texture2D(tAO, vUv).r, 1.0, clamp(g.a, 0.0, 1.0) * 0.8), uAO);
  }
  // one broken pixel would otherwise be smeared by the bloom into a white disc
  if (!(dot(c, vec3(1.0)) < 3.0e4) || any(isnan(c))) c = vec3(0.0);
  gl_FragColor = vec4(max(c, vec3(0.0)), 1.0);
}`,ot=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uVignette; uniform float uSharp;
uniform float uBloomAmt; uniform float uHalo;
uniform vec3 uSunUV; uniform vec3 uSunCol; 
varying vec2 vUv;
${De}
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
  // no lens distortion: labels and picking in Inspect must stay on what they point at
  vec2 uv = vUv;
  float e = texture2D(tExp, vec2(0.5)).r * exp2(uEV);
  vec3 raw = texture2D(tHdr, uv).rgb;
  vec3 blm = texture2D(tBloom, uv).rgb * BLOOM_NORM * e;
  vec3 col = raw * e + blm * uBloomAmt;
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
  vec3 knee = max(blm - vec3(0.85), vec3(0.0));
  col += knee * uHalo * 9.0;
  col = max(col, vec3(0.0));
  // open sky: no sharpening halo, no bloom veil, no fringing; just the exposed sky radiance plus the sun's own glow
  float skyW = 1.0 - smoothstep(0.0, 0.03, texture2D(tG, uv).b);
  if (skyW > 0.0) {
    vec3 rawSky = raw * e + knee * uHalo * 9.0;
    col = mix(col, rawSky, skyW);
  }
  // sun disc occlusion test on the HDR (the disc is far brighter than anything else), then glow, starburst and ghosts
  if (uSunUV.z > 0.5) {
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
      col += f * vis * e * 0.6;
    }
  }
  // optical vignette: smooth cos^4-like falloff, no hard housing edge
  float vr = r2 * 1.35;
  float fall = mix(1.0, 1.0 / ((1.0 + vr * 0.55) * (1.0 + vr * 0.55)), 0.6 * uVignette);
  // white balance cooled at the low end to keep the amber of the sun
  float lm = luma(col);
  vec3 skyIn = col;
  // split tone (same for every view): cool, deep shadows; warm golden highlights
  float scene = 1.0 - skyW;
  vec3 shadeTint = vec3(0.88, 0.96, 1.1);
  col *= mix(vec3(1.0), mix(shadeTint, vec3(1.0), smoothstep(0.0, 0.18, lm)), scene);
  col *= mix(vec3(1.0), mix(vec3(1.0), vec3(1.08, 1.0, 0.86), smoothstep(0.25, 2.2, lm)), scene);
  vec3 mapped = filmic(col);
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
  outc *= fall;
  // dither
  outc += (ign(gl_FragCoord.xy * 1.7 + 3.0) - 0.5) / 255.0;
  gl_FragColor = vec4(outc, 1.0);
}`,at=`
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
}`;class rt{constructor(e,t){l(this,"merged");l(this,"ldr");l(this,"merge",D(tt,{tColor:{value:null},tG:{value:null},tAO:{value:null},uAO:{value:1}}));l(this,"comp");l(this,"fxaa");this.merged=z(e,t,{generateMipmaps:!0,minFilter:Ne}),this.ldr=z(e,t,{type:oe}),this.fxaa=D(at,{tSrc:{value:null},uRes:{value:new k(e,t)}}),this.comp=D(ot,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new k(e,t)},uEV:{value:.3},uVignette:{value:.35},uSharp:{value:.95},uBloomAmt:{value:.04},uHalo:{value:.032},uSunUV:{value:new p},uSunCol:{value:new X}})}resize(e,t){this.merged.setSize(e,t),this.ldr.setSize(e,t),this.comp.uniforms.uRes.value.set(e,t),this.fxaa.uniforms.uRes.value.set(e,t)}mergeInputs(e,t,r,o){const a=this.merge.uniforms;a.tColor.value=t,a.tG.value=r,a.tAO.value=o,a.uAO.value=o?1:0,C(e,this.merge,this.merged)}finish(e,t,r,o,a,u,c){const n=this.comp.uniforms;n.uEV.value=c,n.tHdr.value=this.merged.texture,n.tBloom.value=t,n.tExp.value=r,n.tG.value=o,n.uSunUV.value.copy(a),n.uSunCol.value.copy(u),C(e,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,C(e,this.fxaa,null)}}const st=`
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
}`;class it{constructor(){l(this,"a",z(1,1));l(this,"b",z(1,1));l(this,"mat");l(this,"first",1);this.mat=D(st,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new k(1,1)}})}get texture(){return this.a.texture}render(e,t,r,o,a,u){const c=this.mat.uniforms;c.tColor.value=t,c.tG.value=u,c.tPrev.value=this.a.texture,c.uDt.value=Math.min(a,.1),c.uFirst.value=this.first,c.uSize.value.set(r,o),this.first=0,C(e,this.mat,this.b);const n=this.a;this.a=this.b,this.b=n}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const ke=K.degToRad,ge=ke(241),L=ke(16),q=new p(Math.sin(ge)*Math.cos(L),Math.sin(L),-Math.cos(ge)*Math.cos(L)),V=new X(1,.671,.324),ae=8.5*(.55+.45*Math.min(1,Math.sin(L)*3)),nt=(()=>{const s=ae*Math.sin(L)**.6*.42;return new X().setRGB(V.r*.4*s,V.g*.26*s,V.b*.17*s)})(),lt=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,ct=`
#ifdef VISIBLE
layout(location = 1) out highp vec4 gNormal;
uniform sampler2D uExpTex;
#endif
varying vec3 vDir;
uniform vec3 uSunDir; uniform vec3 uSunColor;
const vec3 HORIZON = vec3(1.0, 0.6, 0.3); const vec3 MID = vec3(0.36, 0.66, 1.0); const vec3 ZENITH = vec3(0.05, 0.3, 0.92);
const vec3 GLOW = vec3(1.0, 0.52, 0.2); const vec3 GROUND = vec3(0.22, 0.15, 0.11);
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
void main(){
  vec3 d = normalize(vDir);
  float mu = max(dot(d, uSunDir), 0.0), up = clamp(d.y, 0.0, 1.0);
  float toward = dot(normalize(uSunDir.xz), normalize(d.xz + 1e-4)) * 0.5 + 0.5;
  // amber horizon, a pale gold band, then clear azure
  vec3 hor = mix(HORIZON * vec3(1.05, 1.08, 1.0), HORIZON * 1.12, toward);
  vec3 gold = mix(hor, vec3(1.0, 0.9, 0.62) * max(max(hor.r, hor.g), 0.6), 0.55);
  vec3 col = mix(hor, gold, smoothstep(0.0, 0.06, up));
  col = mix(col, MID, smoothstep(0.04, 0.3, up));
  col = mix(col, ZENITH, smoothstep(0.22, 0.9, up));
  col += GLOW * (pow(mu, 4.0) * 0.45 + pow(mu, 32.0) * 1.4 + pow(mu, 400.0) * 4.0) * (1.0 - 0.55 * clamp(d.y * 2.5, 0.0, 1.0));
  col = mix(col, GROUND, smoothstep(0.0, -0.1, d.y));
  #ifdef VISIBLE
    // the visible sky stays luminous however hard the exposure closes for a sunlit floor
    col *= 2.2;
    col *= clamp(0.42 / (max(texture2D(uExpTex, vec2(0.5)).r, 1e-3) * luma(ZENITH * 2.2)), 0.85, 1.35);
    col += uSunColor * (smoothstep(0.99996, 0.999985, mu) * 60.0 + pow(mu, 900.0) * 3.0);
    gNormal = vec4(0.0);
  #else
    // the light that fills the shade comes mostly from the open blue sky
    col = mix(col, vec3(luma(col)) * vec3(0.82, 0.95, 1.2), 0.55);
  #endif
  gl_FragColor = vec4(col, 1.0);
}`;class ut{constructor(e){l(this,"dome");l(this,"environment");l(this,"exposure",{value:null});const t=new Te(1,3),r=n=>new be({vertexShader:lt,fragmentShader:ct,defines:n?{VISIBLE:"1"}:{},uniforms:{uSunDir:{value:q},uSunColor:{value:V},uExpTex:this.exposure},side:Pe,depthWrite:!1,depthTest:!1,toneMapped:!1});this.dome=new te(t,r(!0)),this.dome.name="afterlight-sky",this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1,this.dome.raycast=()=>{};const o=new Se,a=new te(t,r(!1));a.frustumCulled=!1,o.add(a);const u=new Oe(128,{type:ie,generateMipmaps:!1});new Fe(.1,10,u).update(e,o);const c=new Ve(e);this.environment=c.fromCubemap(u.texture).texture,c.dispose(),u.dispose()}follow(e){this.dome.position.copy(e.position),this.dome.scale.setScalar(100)}}const xe=(s,e)=>{const t=s.lastIndexOf("}");return`${s.slice(0,t)}${e}
}${s.slice(t+1)}`},x="afterlight";class ht{constructor(e,t){l(this,"undo",new Map);l(this,"tags",new Map);this.tagFor=e,this.patchFor=t}apply(e){e.traverse(t=>{const r=t.material;r&&(Array.isArray(r)?r.forEach(o=>this.coat(o,t)):this.coat(r,t))})}remove(){for(const e of this.undo.values())e();this.undo.clear(),this.tags.clear()}coat(e,t){var v;const r=this.tags.get(e);if(r!==void 0&&(r!==x||this.tagFor(e,t)===x))return;(v=this.undo.get(e))==null||v();const o=this.tagFor(e,t),a=this.patchFor(e,o);if(this.tags.set(e,o),!a){this.undo.set(e,()=>{});return}const u={compile:Object.hasOwn(e,"onBeforeCompile"),key:Object.hasOwn(e,"customProgramCacheKey")},c=e.onBeforeCompile,n=e.customProgramCacheKey,i=n.call(e);e.onBeforeCompile=(f,g)=>{c.call(e,f,g),a(f)},e.customProgramCacheKey=()=>`${o}|${e.transparent}|${i}`,e.needsUpdate=!0,this.undo.set(e,()=>{u.compile?e.onBeforeCompile=c:delete e.onBeforeCompile,u.key?e.customProgramCacheKey=n:delete e.customProgramCacheKey,e.needsUpdate=!0})}}const re={value:new Ie(419,.02,2*Math.tan(K.degToRad(.265)),14)},we=`layout(location = 1) out highp vec4 gNormal;
`,vt=`
uniform vec4 uShadowShape;
float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
  shadowCoord.xyz /= shadowCoord.w;
  shadowCoord.z += shadowBias;
  if (shadowCoord.x < 0.0 || shadowCoord.x > 1.0 || shadowCoord.y < 0.0 || shadowCoord.y > 1.0 || shadowCoord.z > 1.0) return 1.0;
  vec2 texel = 1.0 / shadowMapSize;
  float turn = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.2831853;
  mat2 rot = mat2(cos(turn), sin(turn), -sin(turn), cos(turn));
  float depth = 0.0, found = 0.0;
  for (int i = 0; i < 12; i++) {
    float f = float(i) + 0.5, th = f * 2.39996323;
    float d = unpackRGBAToDepth(texture2D(shadowMap, shadowCoord.xy + rot * vec2(cos(th), sin(th)) * sqrt(f / 12.0) * uShadowShape.w * texel));
    if (d < shadowCoord.z) { depth += d; found += 1.0; }
  }
  if (found < 0.5) return 1.0;
  float spread = clamp((shadowCoord.z - depth / found) * uShadowShape.x * uShadowShape.z * 0.5 / uShadowShape.y, 0.75, uShadowShape.w);
  float lit = 0.0;
  for (int i = 0; i < 20; i++) {
    float f = float(i) + 0.5, th = f * 2.39996323;
    lit += step(shadowCoord.z, unpackRGBAToDepth(texture2D(shadowMap, shadowCoord.xy + rot * vec2(cos(th), sin(th)) * sqrt(f / 20.0) * spread * texel)));
  }
  g_sunVis = lit / 20.0;
  return mix(1.0, g_sunVis, shadowIntensity);
}
float getShadowOrig(`,ft=`
#if defined( RE_IndirectDiffuse )
  #if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
    iblIrradiance += getIBLIrradiance( geometryNormal ) * 0.55;
  #endif
  iblIrradiance += uGroundBounce * ( 0.3 - 0.25 * inverseTransformDirection( geometryNormal, viewMatrix ).y );
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
  radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
#endif
`,mt=`
float g_sunVis = 1.0;
vec2 octEnc(vec3 n){
  n /= (abs(n.x) + abs(n.y) + abs(n.z));
  return n.z >= 0.0 ? n.xy : (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0);
}
`,dt=(s,e)=>{var o,a;if(!(s instanceof ne)||s.transparent)return x;if(e.userData.afterlightLeaves)return`${x}:grown`;if(e.userData.spriteKind||/leaves|leaf|frond|foliage/.test(`${e.name} ${s.name}`)||/^(hedge|broadleaf|feathery|pollard(-light)?$|sprout|strelitzia(-light)?$|yucca$|pine-needles|norfolk(-light)?$|eucalyptus(-light)?$)/.test(s.name))return`${x}:leaf`;const t=((a=(o=s.map)==null?void 0:o.image)==null?void 0:a.src)??"";if(t.includes("/terracotta"))return`${x}:clay`;if(t.includes("/plaster"))return`${x}:lime`;if(t.includes("/roof-tiles"))return`${x}:roof`;if(Object.hasOwn(s,"customProgramCacheKey")&&s.customProgramCacheKey().includes("mapped-turf-detail"))return`${x}:ground`;const r=s.color;return!s.map&&!s.metalness&&s.roughness>=.85&&Math.min(r.r,r.g,r.b)>.68&&e.isMesh&&!e.isInstancedMesh?`${x}:lime`:x},pt=`
float hash21(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float vnoise2(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm2(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * vnoise2(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
// the same, leaving out each octave as it gets finer than the screen can show (w = pixels, in p's units)
float fbmSeen(vec2 p, float w){
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { s += a * mix(vnoise2(p), 0.5, smoothstep(0.12, 0.4, w)); p = p * 2.03 + 7.1; w *= 2.03; a *= 0.5; }
  return s;
}
float pixelMetres(vec2 p){ return max(length(dFdx(p)), length(dFdy(p))); }
vec3 reliefNormal(vec3 n, float h){
  vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), r1 = cross(sy, n), r2 = cross(n, sx);
  float det = dot(sx, r1);
  return normalize(abs(det) * n - sign(det) * (dFdx(h) * r1 + dFdy(h) * r2));
}
// p in metres on the paving picture: nine tiles to 3.2 m.
void firedClay(vec2 p, float w, inout vec3 c, inout float rough, inout float h){
  float pitch = 3.2 / 9.0, fw = pixelMetres(p), near = 1.0 - smoothstep(0.006, 0.02, fw), mid = 1.0 - smoothstep(0.03, 0.12, fw);
  vec2 q = p / pitch, id = floor(q), e = min(fract(q), 1.0 - fract(q)) * pitch;
  float edge = min(e.x, e.y), kiln = hash21(id), mott = fbm2(p * 5.5 + kiln * 10.0);
  float joint = (1.0 - smoothstep(0.004, 0.011 + fw, edge)) * mid;
  float worn = (1.0 - smoothstep(0.004, 0.03, edge)) * smoothstep(0.45, 0.8, vnoise2(p * 30.0 + kiln * 3.0)) * near * (1.0 - joint);
  vec3 tile = c * mix(vec3(0.78, 0.7, 0.66), vec3(1.16, 1.1, 1.04), kiln) * (0.8 + 0.4 * mott);
  tile = mix(tile, vec3(0.62, 0.42, 0.29), 0.3 * worn);
  tile = mix(tile, vec3(0.2, 0.165, 0.135), joint * 0.6);
  c = mix(c, tile, w);
  // glazed by feet and washing in the middle, dull at the joints
  rough = mix(rough, mix(0.42 + 0.3 * mott, 0.95, joint), w);
  h += w * (0.0014 * smoothstep(0.0, 0.025, edge) * mid - 0.0025 * joint * near + 0.0009 * vnoise2(p * 95.0) * near);
}
void limewash(vec3 wp, vec3 wn, inout vec3 c, inout float rough, inout float h){
  float wall = step(abs(wn.y), 0.7);
  vec2 q = wall > 0.5 ? vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y) : wp.xz;
  float fw = pixelMetres(q), fine = 1.0 - smoothstep(0.003, 0.01, fw);
  float big = fbm2(q * 0.33 + 5.0), blot = fbm2(q * 0.9 + 3.7), trowel = fbmSeen(vec2(q.x * 1.7 + sin(q.y * 2.1 + q.x * 0.7) * 0.35, q.y * 2.6 + sin(q.x * 1.9) * 0.3) + 2.0, fw * 2.6);
  float stroke = smoothstep(0.35, 0.75, fbmSeen(vec2(q.x * 3.2 + q.y * 1.1, q.y * 5.5 - q.x * 0.8) + 9.0, fw * 5.5));
  float fresh = smoothstep(0.5, 0.56, fbm2(q * 0.21 + 1.7)), pits = smoothstep(0.78, 0.9, vnoise2(q * 55.0 + 7.0)) * fine;
  c *= 0.93 + 0.12 * big;
  c = mix(c, c * vec3(0.94, 0.91, 0.86), smoothstep(0.42, 0.72, blot) * 0.7);
  c *= 1.0 + 0.04 * fresh;
  c *= 1.0 - 0.1 * pits;
  rough = clamp(0.97 - 0.16 * stroke - 0.08 * trowel + 0.06 * pits, 0.55, 1.0);
  h += 0.4 * (fbmSeen(q * 2.2 + 13.0, fw * 2.2) * 0.03 + trowel * 0.026 + stroke * 0.008) + fine * vnoise2(q * 48.0) * 0.0005 - pits * 0.0008;
}
void roofClay(vec3 wp, inout vec3 c, inout float rough){
  float tone = fbm2(wp.xz * 5.0 + wp.y * 3.0), lichen = smoothstep(0.52, 0.72, fbm2(wp.xz * 2.2 + wp.y));
  c *= 0.78 + 0.42 * tone;
  c = mix(c, vec3(0.42, 0.40, 0.30) * (0.6 + 0.6 * dot(c, vec3(0.6))), lichen * 0.35);
  rough = 0.74;
}
`,gt="vec3 wp = (vec4(-vViewPosition, 0.0) * viewMatrix).xyz + cameraPosition; vec3 wn = inverseTransformDirection(normal, viewMatrix); float relief = 0.0;",se={clay:"firedClay(vMapUv * 3.2, 1.0, diffuseColor.rgb, roughnessFactor, relief);",ground:"firedClay(turned, surfaces.g, diffuseColor.rgb, roughnessFactor, relief); roughnessFactor = mix(roughnessFactor, 0.62 + 0.25 * vnoise2(m * 3.0), surfaces.r);",lime:"limewash(wp, wn, diffuseColor.rgb, roughnessFactor, relief);",roof:"roofClay(wp, diffuseColor.rgb, roughnessFactor);",leaf:"float green = smoothstep(1.0, 1.25, diffuseColor.g / max(max(diffuseColor.r, diffuseColor.b), 1e-3)); diffuseColor.rgb *= mix(vec3(1.0), mix(vec3(0.78, 0.86, 0.8), vec3(1.2, 1.12, 0.9), vnoise2(wp.xz * 2.7 + wp.y * 1.9)), green);"};se.grown=se.leaf;const xt=`
#if NUM_DIR_LIGHTS > 0
  reflectedLight.directDiffuse += green * diffuseColor.rgb * vec3(1.05, 1.15, 0.55) * directionalLights[0].color * g_sunVis * max(dot(-normal, directionalLights[0].direction), 0.0) * 0.75 * RECIPROCAL_PI;
#endif
`,wt=(s,e=x)=>{var o;if((o=s.fragmentShader)!=null&&o.includes("gNormal"))return null;if(!(s instanceof ne)){const a=s.transparent?"vec4(0.0)":"vec4(0.0, 0.0, 1.0, 0.0)";return u=>{u.fragmentShader=xe(we+u.fragmentShader,`gNormal = ${a};`)}}const t=e.split(":")[1],r=t==="leaf"||t==="grown";return a=>{t&&(a.fragmentShader=a.fragmentShader.replace("void main() {",`${pt}
void main() {`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${gt}
${se[t]}
${r||t==="roof"?"":"normal = reliefNormal(normal, relief);"}`),t==="leaf"&&(a.vertexShader=a.vertexShader.replace("void main() {",`attribute float aCard;
varying float vCard;
void main() {
  vCard = aCard;`),a.fragmentShader=a.fragmentShader.replace("void main() {",`varying float vCard;
void main() {
  if (length(vViewPosition) < vCard) discard;`)),r&&(a.fragmentShader=a.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
${xt}`)),t==="grown"&&(a.fragmentShader=a.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal *= faceDirection;`))),a.uniforms.uShadowShape=re,a.uniforms.uGroundBounce={value:nt},a.fragmentShader=xe(a.fragmentShader.replace("#include <common>",`#include <common>
${we}uniform vec3 uGroundBounce;${mt}`).replace("#include <shadowmap_pars_fragment>",Be.shadowmap_pars_fragment.replace("float getShadow(",vt)).replace("#include <lights_fragment_maps>",ft),`gNormal = vec4(octEnc(normal), material.roughness, ${s.transparent?"0.0":"g_sunVis"});`)}},yt=[[/^hedge/,{size:.075,perMetre:420,reach:32,most:60}],[/^(pollard|sprout)/,{size:.13,perMetre:170,reach:45,most:12}],[/^(broadleaf|feathery)/,{size:.17,perMetre:135,reach:65,most:12}]],bt=/bark|trunk|stem|dark-wood|hibiscus|bract/,St=s=>()=>{s=s+1831565813|0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};function Mt(s,e,t,r){const o=s.attributes.position,a=s.attributes.normal,u=s.index;if(!a)return null;const c=(u?u.count:o.count)/3,n=(h,m)=>u?u.getX(h*3+m):h*3+m,i=new p,v=new p,f=new p,g=new p,A=[];let U=0;const E=new Map,d=[],S=new Uint32Array(o.count);for(let h=0;h<o.count;h++){const m=`${Math.round(o.getX(h)*500)},${Math.round(o.getY(h)*500)},${Math.round(o.getZ(h)*500)}`;E.has(m)||(E.set(m,d.length),d.push(d.length)),S[h]=E.get(m)}const R=h=>{for(;d[h]!==h;)h=d[h]=d[d[h]];return h};for(let h=0;h<c;h++)for(let m=1;m<3;m++)d[R(S[n(h,m)])]=R(S[n(h,0)]);const M=new Map;for(let h=0;h<c;h++){const m=R(S[n(h,0)]);M.set(m,(M.get(m)??0)+1)}const j=new Float32Array(o.count);for(let h=0;h<c;h++){const m=[n(h,0),n(h,1),n(h,2)];i.fromBufferAttribute(o,m[0]),v.fromBufferAttribute(o,m[1]),f.fromBufferAttribute(o,m[2]);const b=M.get(R(S[m[0]]))>12;if(!b)for(const I of m)j[I]=t.reach*.8;U+=b?v.clone().sub(i).cross(f.clone().sub(i)).length()/2:0,A.push(U)}const Z=Math.min(18e3,Math.round(U*r*r*t.perMetre));if(s.setAttribute("aCard",new We(j,1)),Z<20)return null;const w=St(Z),Y=[],ue=[],he=[],ve=[],fe=[],J=new p,W=new p,N=new p,$=new p,P=new X;for(let h=0;h<Z;h++){const m=w()*U;let b=0,I=A.length-1;for(;b<I;){const y=b+I>>1;A[y]<m?b=y+1:I=y}let B=w(),G=w();B+G>1&&(B=1-B,G=1-G);const ze=1-B-G,Q=[n(b,0),n(b,1),n(b,2)];J.set(0,0,0),g.set(0,0,0);for(const[y,_]of[[Q[0],ze],[Q[1],B],[Q[2],G]])J.addScaledVector(i.fromBufferAttribute(o,y),_),g.addScaledVector(v.fromBufferAttribute(a,y),_);g.normalize(),W.set(w()-.5,w()-.35,w()-.5).normalize().addScaledVector(g,.75).normalize(),N.crossVectors(W,g),N.lengthSq()<1e-4&&N.set(1,0,0),N.normalize();const me=t.size/r*(.7+.6*w()),de=me*.27,O=Y.length/3,Ue=.72+.62*w();P.copy(e[Math.floor(w()*e.length)]).multiplyScalar(Ue),P.r*=.85+.5*w();for(const[y,_]of[[0,0],[.45,1],[.45,-1],[1,0]]){$.copy(J).addScaledVector(W,y*me).addScaledVector(N,_*de).addScaledVector(g,-Math.abs(_)*de*.4),Y.push($.x,$.y,$.z),i.copy(g).addScaledVector(N,_*.35).addScaledVector(W,.25).normalize(),ue.push(i.x,i.y,i.z);const ee=.8+.3*y;he.push(P.r*ee,P.g*ee,P.b*ee),ve.push(_*.5+.5,y)}fe.push(O,O+1,O+2,O+1,O+3,O+2)}const T=new Me;return T.setAttribute("position",new F(Y,3)),T.setAttribute("normal",new F(ue,3)),T.setAttribute("color",new F(he,3)),T.setAttribute("uv",new F(ve,2)),T.setIndex(fe),T}class Dt{constructor(e){l(this,"group",new Ge);l(this,"patches",[]);l(this,"seen",new WeakSet);l(this,"grown",new Map);l(this,"material",new ne({vertexColors:!0,side:Le,roughness:.68}));l(this,"last",new p(1/0,0,0));this.phone=e,this.group.name="afterlight-leaves",this.group.visible=!1}gather(e){if(this.phone)return;const t=[];e.traverse(o=>{o.isInstancedMesh&&o.name.startsWith("plant:")&&!this.seen.has(o)&&t.push(o)});const r=o=>{var u;const{name:a}=o.material;return bt.test(a)||(u=yt.find(([c])=>c.test(a)))==null?void 0:u[1]};for(const o of t){this.seen.add(o);const a=r(o);if(!a)continue;const u=t.filter(v=>v.name===o.name&&r(v)).map(v=>v.material).filter(v=>!v.name.endsWith("-dark")).map(v=>v.color),c=new H;o.getMatrixAt(0,c),this.grown.has(o.geometry)||this.grown.set(o.geometry,Mt(o.geometry,u,a,c.getMaxScaleOnAxis()));const n=this.grown.get(o.geometry);if(!n)continue;o.geometry.boundingSphere||o.geometry.computeBoundingSphere();const i=new je(n,this.material,Math.min(a.most,o.count));i.count=0,i.name="afterlight-leaves",i.castShadow=i.receiveShadow=!0,i.frustumCulled=!1,i.userData.afterlightLeaves=!0,i.raycast=()=>{},this.group.add(i),this.patches.push({leaves:i,plants:o,centre:o.geometry.boundingSphere.center,crop:a}),this.last.x=1/0}}follow(e){if(!this.patches.length||this.last.distanceToSquared(e.position)<4)return;this.last.copy(e.position);const t=new H,r=new p;for(const{leaves:o,plants:a,centre:u,crop:c}of this.patches){const n=[];for(let i=0;i<a.count;i++){a.getMatrixAt(i,t),t.premultiply(a.matrixWorld);const v=r.copy(u).applyMatrix4(t).distanceTo(e.position);v<c.reach&&n.push([v,t.clone()])}n.sort((i,v)=>i[0]-v[0]),o.count=Math.min(o.instanceMatrix.count,n.length);for(let i=0;i<o.count;i++)o.setMatrixAt(i,n[i][1]);o.instanceMatrix.needsUpdate=!0}}}const Ut=s=>s.extensions.has("EXT_color_buffer_float")||s.extensions.has("EXT_color_buffer_half_float");class Rt{constructor(e,t,r,o,a){l(this,"coat",new ht(dt,wt));l(this,"sky");l(this,"leaves");l(this,"target");l(this,"ao",null);l(this,"bloom");l(this,"composite");l(this,"exposure",new it);l(this,"size",new k);l(this,"width",0);l(this,"height",0);l(this,"frame",0);l(this,"last",performance.now());l(this,"sunUV",new p);l(this,"flare",V.clone().multiplyScalar(ae/7));this.renderer=e,this.scene=t,this.sun=r,this.fill=o,this.phone=a,this.sky=new ut(e),this.sky.dome.visible=!1,t.add(this.sky.dome),this.leaves=new Dt(a),t.add(this.leaves.group)}fit(){var a,u,c,n;this.renderer.getDrawingBufferSize(this.size);const e=Math.min(1,Math.sqrt((this.phone?975e3:37e5)/(this.size.x*this.size.y))),t=Math.max(2,Math.round(this.size.x*e)),r=Math.max(2,Math.round(this.size.y*e));if(t===this.width&&r===this.height)return;this.width=t,this.height=r,(u=(a=this.target)==null?void 0:a.depthTexture)==null||u.dispose(),(c=this.target)==null||c.dispose();const o=new $e(t,r);o.type=qe,this.target=new ye(t,r,{type:ie,count:2,samples:this.phone?2:4,depthTexture:o,generateMipmaps:!1}),(n=this.ao)==null||n.dispose(),this.ao=this.phone?null:new Ye(Math.round(t/2),Math.round(r/2)),this.bloom?(this.bloom.resize(t,r),this.composite.resize(t,r)):(this.bloom=new et(t,r),this.composite=new rt(t,r)),this.exposure.reset()}render(e,t){var E;const{renderer:r,scene:o,sun:a,fill:u}=this,c=a.shadow,n=c.camera;this.fit(),this.frame++%10===0&&(this.leaves.gather(o),this.coat.apply(o)),this.leaves.follow(e);const i={position:a.position.clone(),target:a.target.position.clone(),colour:a.color.clone(),power:a.intensity,bias:c.bias,normalBias:c.normalBias,span:n.right,near:n.near,far:n.far,fill:u.intensity,fog:o.fog,background:o.background,environment:o.environment,strength:o.environmentIntensity},v=o.getObjectByName("sky-dome"),f=(v==null?void 0:v.visible)??!1,g=d=>{Object.assign(n,{left:-d,right:d,top:d,bottom:-d}),n.updateProjectionMatrix()},A=Math.min(260,i.span*1.15),U=2*A/c.mapSize.x;a.position.copy(a.target.position).addScaledVector(q,400),a.color.copy(V),a.intensity=ae,n.near=1,n.far=800,g(A),c.bias=-.05/799,c.normalBias=U*2.6,re.value.x=799,re.value.y=U,u.intensity=0,o.fog=null,o.background=null,o.environment=this.sky.environment,o.environmentIntensity=1,v&&(v.visible=!1),this.sky.dome.visible=!0,this.leaves.group.visible=!0,this.sky.follow(e),this.sky.exposure.value=this.exposure.texture;try{r.setRenderTarget(this.target),r.clear(!0,!0,!0),t.call(r,o,e);const d=this.target.textures[1],S=performance.now();this.ao&&this.ao.render(r,e,this.target.depthTexture,d,K.clamp(e.position.distanceTo(i.target)*.025,1.1,4)),this.composite.mergeInputs(r,this.target.textures[0],d,((E=this.ao)==null?void 0:E.rt.texture)??null);const R=this.composite.merged.texture;this.bloom.render(r,R,this.width,this.height),this.exposure.render(r,R,this.width,this.height,Math.min(.5,(S-this.last)/1e3),d),this.last=S;const M=q.clone().multiplyScalar(300).add(e.position).project(e);this.sunUV.set(M.x*.5+.5,M.y*.5+.5,e.getWorldDirection(new p).dot(q)>0&&Math.abs(M.x)<.98&&Math.abs(M.y)<.98?1:0);const j=K.smoothstep(-e.getWorldDirection(new p).y,.25,.8);this.composite.finish(r,this.bloom.output,this.exposure.texture,d,this.sunUV,this.flare,.3+.9*j)}finally{r.setRenderTarget(null),a.position.copy(i.position),a.target.position.copy(i.target),a.color.copy(i.colour),a.intensity=i.power,c.bias=i.bias,c.normalBias=i.normalBias,n.near=i.near,n.far=i.far,g(i.span),u.intensity=i.fill,o.fog=i.fog,o.background=i.background,o.environment=i.environment,o.environmentIntensity=i.strength,v&&(v.visible=f),this.sky.dome.visible=!1,this.leaves.group.visible=!1}}leave(){this.coat.remove(),this.frame=0}}export{Rt as Afterlight,Ut as canAfterlight};
