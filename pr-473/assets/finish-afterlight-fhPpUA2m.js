var Y=Object.defineProperty;var J=(i,e,t)=>e in i?Y(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var r=(i,e,t)=>J(i,typeof e!="symbol"?e+"":e,t);import{ar as j,an as P,aL as Q,ay as R,z as W,a as M,l as H,ax as ee,$ as te,r as $,K as d,h as A,aM as k,m as z,V as w,ah as oe,a6 as ae,bK as se,bL as re,aV as ie,ai as ne,T as D,N as le,M as ue,bM as ce,aH as ve,bN as he}from"./analytics-C8IhhQYE.js";import"./asset-DmZE65Zp.js";const E=new te;E.setAttribute("position",new $([-1,-1,0,3,-1,0,-1,3,0],3));E.setAttribute("uv",new $([0,0,2,0,0,2],2));const me="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",K=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,fe=new ee(-1,1,1,-1,0,1),q=new H,N=new M(E,void 0);N.frustumCulled=!1;q.add(N);function f(i,e,t={}){return new W({vertexShader:me,fragmentShader:i,uniforms:e,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function p(i,e,t){N.material=e,i.setRenderTarget(t),i.render(q,fe)}function g(i,e,t={}){return new j(Math.max(1,Math.floor(i)),Math.max(1,Math.floor(e)),{type:R,format:Q,minFilter:P,magFilter:P,depthBuffer:!1,generateMipmaps:!1,...t})}const pe=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${K}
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
}`,de=`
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
}`;class ge{constructor(e,t){r(this,"rt");r(this,"tmp");r(this,"gtao");r(this,"blur");r(this,"frame",0);this.rt=g(e,t,{type:k}),this.tmp=g(e,t,{type:k}),this.gtao=f(pe,{tDepth:{value:null},tG:{value:null},uProj:{value:new A},uRes:{value:new d(e,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=f(de,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new d(1/e,1/t)},uProjInv:{value:new A}})}resize(e,t){this.rt.setSize(e,t),this.tmp.setSize(e,t),this.gtao.uniforms.uRes.value.set(e,t),this.blur.uniforms.uTexel.value.set(1/e,1/t)}render(e,t,o,a,s){const u=this.gtao.uniforms;u.tDepth.value=o,u.tG.value=a,u.uRadius.value=s,u.uProj.value.copy(t.projectionMatrix),u.uFrame.value=this.frame++%16,p(e,this.gtao,this.tmp);const n=this.blur.uniforms;n.tAO.value=this.tmp.texture,n.tDepth.value=o,n.uProjInv.value.copy(t.projectionMatrixInverse),p(e,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const xe=`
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
}`,we=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class ye{constructor(e,t){r(this,"down",[]);r(this,"up",[]);r(this,"downMat");r(this,"upMat");r(this,"levels",5);this.downMat=f(xe,{tSrc:{value:null},uTexel:{value:new d},uClamp:{value:40}}),this.upMat=f(we,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new d},uMix:{value:.9}}),this.build(e,t)}build(e,t){for(const o of[...this.down,...this.up])o.dispose();this.down=[],this.up=[];for(let o=0;o<this.levels;o++){const a=Math.pow(2,o+1);this.down.push(g(e/a,t/a)),this.up.push(g(e/a,t/a))}}resize(e,t){this.build(e,t)}get output(){return this.up[0].texture}render(e,t,o,a){let s=t,u=o,n=a;for(let v=0;v<this.levels;v++)this.downMat.uniforms.tSrc.value=s,this.downMat.uniforms.uTexel.value.set(1/u,1/n),p(e,this.downMat,this.down[v]),s=this.down[v].texture,u=this.down[v].width,n=this.down[v].height;let l=this.down[this.levels-1].texture,c=this.down[this.levels-1].width,h=this.down[this.levels-1].height;for(let v=this.levels-1;v>=0;v--)this.upMat.uniforms.tLow.value=l,this.upMat.uniforms.tHigh.value=this.down[v].texture,this.upMat.uniforms.uTexel.value.set(1/c,1/h),this.upMat.uniforms.uMix.value=v===this.levels-1?0:.85,p(e,this.upMat,this.up[v]),l=this.up[v].texture,c=this.up[v].width,h=this.up[v].height}dispose(){for(const e of[...this.down,...this.up])e.dispose()}}const be=`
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
}`,Se=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uVignette; uniform float uSharp;
uniform float uBloomAmt; uniform float uHalo;
uniform vec3 uSunUV; uniform vec3 uSunCol; 
varying vec2 vUv;
${K}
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
}`,De=`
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
}`;class Me{constructor(e,t){r(this,"merged");r(this,"ldr");r(this,"merge",f(be,{tColor:{value:null},tG:{value:null},tAO:{value:null},uAO:{value:1}}));r(this,"comp");r(this,"fxaa");this.merged=g(e,t,{generateMipmaps:!0,minFilter:oe}),this.ldr=g(e,t,{type:k}),this.fxaa=f(De,{tSrc:{value:null},uRes:{value:new d(e,t)}}),this.comp=f(Se,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new d(e,t)},uEV:{value:.3},uVignette:{value:.35},uSharp:{value:.95},uBloomAmt:{value:.04},uHalo:{value:.032},uSunUV:{value:new w},uSunCol:{value:new z}})}resize(e,t){this.merged.setSize(e,t),this.ldr.setSize(e,t),this.comp.uniforms.uRes.value.set(e,t),this.fxaa.uniforms.uRes.value.set(e,t)}mergeInputs(e,t,o,a){const s=this.merge.uniforms;s.tColor.value=t,s.tG.value=o,s.tAO.value=a,s.uAO.value=a?1:0,p(e,this.merge,this.merged)}finish(e,t,o,a,s,u,n){const l=this.comp.uniforms;l.uEV.value=n,l.tHdr.value=this.merged.texture,l.tBloom.value=t,l.tExp.value=o,l.tG.value=a,l.uSunUV.value.copy(s),l.uSunCol.value.copy(u),p(e,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,p(e,this.fxaa,null)}}const ke=`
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
}`;class Ce{constructor(){r(this,"a",g(1,1));r(this,"b",g(1,1));r(this,"mat");r(this,"first",1);this.mat=f(ke,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new d(1,1)}})}get texture(){return this.a.texture}render(e,t,o,a,s,u){const n=this.mat.uniforms;n.tColor.value=t,n.tG.value=u,n.tPrev.value=this.a.texture,n.uDt.value=Math.min(s,.1),n.uFirst.value=this.first,n.uSize.value.set(o,a),this.first=0,p(e,this.mat,this.b);const l=this.a;this.a=this.b,this.b=l}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const X=D.degToRad,F=X(241),y=X(16),S=new w(Math.sin(F)*Math.cos(y),Math.sin(y),-Math.cos(F)*Math.cos(y)),x=new z(1,.671,.324),C=8.5*(.55+.45*Math.min(1,Math.sin(y)*3)),Ue=(()=>{const i=C*Math.sin(y)**.6*.42;return new z().setRGB(x.r*.4*i,x.g*.26*i,x.b*.17*i)})(),Re=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,ze=`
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
}`;class Ee{constructor(e){r(this,"dome");r(this,"environment");r(this,"exposure",{value:null});const t=new ae(1,3),o=l=>new W({vertexShader:Re,fragmentShader:ze,defines:l?{VISIBLE:"1"}:{},uniforms:{uSunDir:{value:S},uSunColor:{value:x},uExpTex:this.exposure},side:ne,depthWrite:!1,depthTest:!1,toneMapped:!1});this.dome=new M(t,o(!0)),this.dome.name="afterlight-sky",this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1,this.dome.raycast=()=>{};const a=new H,s=new M(t,o(!1));s.frustumCulled=!1,a.add(s);const u=new se(128,{type:R,generateMipmaps:!1});new re(.1,10,u).update(e,a);const n=new ie(e);this.environment=n.fromCubemap(u.texture).texture,n.dispose(),u.dispose()}follow(e){this.dome.position.copy(e.position),this.dome.scale.setScalar(100)}}const G=(i,e)=>{const t=i.lastIndexOf("}");return`${i.slice(0,t)}${e}
}${i.slice(t+1)}`};class Ne{constructor(e,t){r(this,"undo",new Map);this.tag=e,this.patchFor=t}apply(e){e.traverse(t=>{const o=t.material;o&&(Array.isArray(o)?o.forEach(a=>this.coat(a)):this.coat(o))})}remove(){for(const e of this.undo.values())e();this.undo.clear()}coat(e){if(this.undo.has(e))return;const t=this.patchFor(e);if(!t){this.undo.set(e,()=>{});return}const o={compile:Object.hasOwn(e,"onBeforeCompile"),key:Object.hasOwn(e,"customProgramCacheKey")},a=e.onBeforeCompile,s=e.customProgramCacheKey,u=s.call(e);e.onBeforeCompile=(n,l)=>{a.call(e,n,l),t(n)},e.customProgramCacheKey=()=>`${this.tag}|${e.transparent}|${u}`,e.needsUpdate=!0,this.undo.set(e,()=>{o.compile?e.onBeforeCompile=a:delete e.onBeforeCompile,o.key?e.customProgramCacheKey=s:delete e.customProgramCacheKey,e.needsUpdate=!0})}}const U={value:new le(419,.02,2*Math.tan(D.degToRad(.265)),14)},L=`layout(location = 1) out highp vec4 gNormal;
`,Te=`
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
float getShadowOrig(`,_e=`
#if defined( RE_IndirectDiffuse )
  #if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
    iblIrradiance += getIBLIrradiance( geometryNormal ) * 0.55;
  #endif
  iblIrradiance += uGroundBounce * ( 0.3 - 0.25 * inverseTransformDirection( geometryNormal, viewMatrix ).y );
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
  radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
#endif
`,Oe=`
float g_sunVis = 1.0;
vec2 octEnc(vec3 n){
  n /= (abs(n.x) + abs(n.y) + abs(n.z));
  return n.z >= 0.0 ? n.xy : (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0);
}
`,Ve=i=>{var e;if((e=i.fragmentShader)!=null&&e.includes("gNormal"))return null;if(!(i instanceof ue)){const t=i.transparent?"vec4(0.0)":"vec4(0.0, 0.0, 1.0, 0.0)";return o=>{o.fragmentShader=G(L+o.fragmentShader,`gNormal = ${t};`)}}return t=>{t.uniforms.uShadowShape=U,t.uniforms.uGroundBounce={value:Ue},t.fragmentShader=G(t.fragmentShader.replace("#include <common>",`#include <common>
${L}uniform vec3 uGroundBounce;${Oe}`).replace("#include <shadowmap_pars_fragment>",ce.shadowmap_pars_fragment.replace("float getShadow(",Te)).replace("#include <lights_fragment_maps>",_e),`gNormal = vec4(octEnc(normal), material.roughness, ${i.transparent?"0.0":"g_sunVis"});`)}},Ae=i=>i.extensions.has("EXT_color_buffer_float")||i.extensions.has("EXT_color_buffer_half_float");class Fe{constructor(e,t,o,a,s){r(this,"coat",new Ne("afterlight",Ve));r(this,"sky");r(this,"target");r(this,"ao",null);r(this,"bloom");r(this,"composite");r(this,"exposure",new Ce);r(this,"size",new d);r(this,"width",0);r(this,"height",0);r(this,"frame",0);r(this,"last",performance.now());r(this,"sunUV",new w);r(this,"flare",x.clone().multiplyScalar(C/7));this.renderer=e,this.scene=t,this.sun=o,this.fill=a,this.phone=s,this.sky=new Ee(e),this.sky.dome.visible=!1,t.add(this.sky.dome)}fit(){var s,u,n,l;this.renderer.getDrawingBufferSize(this.size);const e=Math.min(1,Math.sqrt((this.phone?975e3:37e5)/(this.size.x*this.size.y))),t=Math.max(2,Math.round(this.size.x*e)),o=Math.max(2,Math.round(this.size.y*e));if(t===this.width&&o===this.height)return;this.width=t,this.height=o,(u=(s=this.target)==null?void 0:s.depthTexture)==null||u.dispose(),(n=this.target)==null||n.dispose();const a=new ve(t,o);a.type=he,this.target=new j(t,o,{type:R,count:2,samples:this.phone?2:4,depthTexture:a,generateMipmaps:!1}),(l=this.ao)==null||l.dispose(),this.ao=this.phone?null:new ge(Math.round(t/2),Math.round(o/2)),this.bloom?(this.bloom.resize(t,o),this.composite.resize(t,o)):(this.bloom=new ye(t,o),this.composite=new Me(t,o)),this.exposure.reset()}render(e,t){var V;const{renderer:o,scene:a,sun:s,fill:u}=this,n=s.shadow,l=n.camera;this.fit(),this.frame++%10===0&&this.coat.apply(a);const c={position:s.position.clone(),target:s.target.position.clone(),colour:s.color.clone(),power:s.intensity,bias:n.bias,normalBias:n.normalBias,span:l.right,near:l.near,far:l.far,fill:u.intensity,fog:a.fog,background:a.background,environment:a.environment,strength:a.environmentIntensity},h=a.getObjectByName("sky-dome"),v=(h==null?void 0:h.visible)??!1,T=m=>{Object.assign(l,{left:-m,right:m,top:m,bottom:-m}),l.updateProjectionMatrix()},_=Math.min(260,c.span*1.15),O=2*_/n.mapSize.x;s.position.copy(s.target.position).addScaledVector(S,400),s.color.copy(x),s.intensity=C,l.near=1,l.far=800,T(_),n.bias=-.05/799,n.normalBias=O*2.6,U.value.x=799,U.value.y=O,u.intensity=0,a.fog=null,a.background=null,a.environment=this.sky.environment,a.environmentIntensity=1,h&&(h.visible=!1),this.sky.dome.visible=!0,this.sky.follow(e),this.sky.exposure.value=this.exposure.texture;try{o.setRenderTarget(this.target),o.clear(!0,!0,!0),t.call(o,a,e);const m=this.target.textures[1],B=performance.now();this.ao&&this.ao.render(o,e,this.target.depthTexture,m,D.clamp(e.position.distanceTo(c.target)*.025,1.1,4)),this.composite.mergeInputs(o,this.target.textures[0],m,((V=this.ao)==null?void 0:V.rt.texture)??null);const I=this.composite.merged.texture;this.bloom.render(o,I,this.width,this.height),this.exposure.render(o,I,this.width,this.height,Math.min(.5,(B-this.last)/1e3),m),this.last=B;const b=S.clone().multiplyScalar(300).add(e.position).project(e);this.sunUV.set(b.x*.5+.5,b.y*.5+.5,e.getWorldDirection(new w).dot(S)>0&&Math.abs(b.x)<.98&&Math.abs(b.y)<.98?1:0);const Z=D.smoothstep(-e.getWorldDirection(new w).y,.25,.8);this.composite.finish(o,this.bloom.output,this.exposure.texture,m,this.sunUV,this.flare,.3+.9*Z)}finally{o.setRenderTarget(null),s.position.copy(c.position),s.target.position.copy(c.target),s.color.copy(c.colour),s.intensity=c.power,n.bias=c.bias,n.normalBias=c.normalBias,l.near=c.near,l.far=c.far,T(c.span),u.intensity=c.fill,a.fog=c.fog,a.background=c.background,a.environment=c.environment,a.environmentIntensity=c.strength,h&&(h.visible=v),this.sky.dome.visible=!1}}leave(){this.coat.remove(),this.frame=0}}export{Fe as Afterlight,Ae as canAfterlight};
