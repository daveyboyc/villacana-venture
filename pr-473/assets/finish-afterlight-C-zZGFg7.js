var B=Object.defineProperty;var L=(n,e,t)=>e in n?B(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var a=(n,e,t)=>L(n,typeof e!="symbol"?e+"":e,t);import{ar as _,an as C,aL as I,ay as P,z as H,a as X,l as q,ax as K,$,r as V,K as g,h as F,aM as w,m as Y,V as b,ah as J,aH as Q,bN as Z,T as N}from"./analytics-dzsFdFH9.js";import{G as ee,C as te,a as oe,S as E,b as A,c as y,d as O}from"./slice-Y2PD4uSt.js";import"./asset-DmZE65Zp.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./play-notes-store-uQj5QJGY.js";import"./geom-D4LPiKKG.js";import"./RGBELoader-CQbZ5VND.js";const S=new $;S.setAttribute("position",new V([-1,-1,0,3,-1,0,-1,3,0],3));S.setAttribute("uv",new V([0,0,2,0,0,2],2));const se="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",j=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,ae=new K(-1,1,1,-1,0,1),G=new q,D=new X(S,void 0);D.frustumCulled=!1;G.add(D);function p(n,e,t={}){return new H({vertexShader:se,fragmentShader:n,uniforms:e,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function f(n,e,t){D.material=e,n.setRenderTarget(t),n.render(G,ae)}function x(n,e,t={}){return new _(Math.max(1,Math.floor(n)),Math.max(1,Math.floor(e)),{type:P,format:I,minFilter:C,magFilter:C,depthBuffer:!1,generateMipmaps:!1,...t})}const ie=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${j}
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
}`,re=`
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
}`;class le{constructor(e,t){a(this,"rt");a(this,"tmp");a(this,"gtao");a(this,"blur");a(this,"frame",0);this.rt=x(e,t,{type:w}),this.tmp=x(e,t,{type:w}),this.gtao=p(ie,{tDepth:{value:null},tG:{value:null},uProj:{value:new F},uRes:{value:new g(e,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=p(re,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new g(1/e,1/t)},uProjInv:{value:new F}})}resize(e,t){this.rt.setSize(e,t),this.tmp.setSize(e,t),this.gtao.uniforms.uRes.value.set(e,t),this.blur.uniforms.uTexel.value.set(1/e,1/t)}render(e,t,o,s,i){const u=this.gtao.uniforms;u.tDepth.value=o,u.tG.value=s,u.uRadius.value=i,u.uProj.value.copy(t.projectionMatrix),u.uFrame.value=this.frame++%16,f(e,this.gtao,this.tmp);const r=this.blur.uniforms;r.tAO.value=this.tmp.texture,r.tDepth.value=o,r.uProjInv.value.copy(t.projectionMatrixInverse),f(e,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const ne=`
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
}`,ue=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class ce{constructor(e,t){a(this,"down",[]);a(this,"up",[]);a(this,"downMat");a(this,"upMat");a(this,"levels",5);this.downMat=p(ne,{tSrc:{value:null},uTexel:{value:new g},uClamp:{value:40}}),this.upMat=p(ue,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new g},uMix:{value:.9}}),this.build(e,t)}build(e,t){for(const o of[...this.down,...this.up])o.dispose();this.down=[],this.up=[];for(let o=0;o<this.levels;o++){const s=Math.pow(2,o+1);this.down.push(x(e/s,t/s)),this.up.push(x(e/s,t/s))}}resize(e,t){this.build(e,t)}get output(){return this.up[0].texture}render(e,t,o,s){let i=t,u=o,r=s;for(let v=0;v<this.levels;v++)this.downMat.uniforms.tSrc.value=i,this.downMat.uniforms.uTexel.value.set(1/u,1/r),f(e,this.downMat,this.down[v]),i=this.down[v].texture,u=this.down[v].width,r=this.down[v].height;let l=this.down[this.levels-1].texture,c=this.down[this.levels-1].width,m=this.down[this.levels-1].height;for(let v=this.levels-1;v>=0;v--)this.upMat.uniforms.tLow.value=l,this.upMat.uniforms.tHigh.value=this.down[v].texture,this.upMat.uniforms.uTexel.value.set(1/c,1/m),this.upMat.uniforms.uMix.value=v===this.levels-1?0:.85,f(e,this.upMat,this.up[v]),l=this.up[v].texture,c=this.up[v].width,m=this.up[v].height}dispose(){for(const e of[...this.down,...this.up])e.dispose()}}const ve=`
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
}`,me=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uVignette; uniform float uSharp;
uniform float uBloomAmt; uniform float uHalo;
uniform vec3 uSunUV; uniform vec3 uSunCol; 
varying vec2 vUv;
${j}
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
}`,he=`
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
}`;class pe{constructor(e,t){a(this,"merged");a(this,"ldr");a(this,"merge",p(ve,{tColor:{value:null},tG:{value:null},tAO:{value:null},uAO:{value:1}}));a(this,"comp");a(this,"fxaa");this.merged=x(e,t,{generateMipmaps:!0,minFilter:J}),this.ldr=x(e,t,{type:w}),this.fxaa=p(he,{tSrc:{value:null},uRes:{value:new g(e,t)}}),this.comp=p(me,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new g(e,t)},uEV:{value:.3},uVignette:{value:.35},uSharp:{value:.95},uBloomAmt:{value:.04},uHalo:{value:.032},uSunUV:{value:new b},uSunCol:{value:new Y}})}resize(e,t){this.merged.setSize(e,t),this.ldr.setSize(e,t),this.comp.uniforms.uRes.value.set(e,t),this.fxaa.uniforms.uRes.value.set(e,t)}mergeInputs(e,t,o,s){const i=this.merge.uniforms;i.tColor.value=t,i.tG.value=o,i.tAO.value=s,i.uAO.value=s?1:0,f(e,this.merge,this.merged)}finish(e,t,o,s,i,u,r){const l=this.comp.uniforms;l.uEV.value=r,l.tHdr.value=this.merged.texture,l.tBloom.value=t,l.tExp.value=o,l.tG.value=s,l.uSunUV.value.copy(i),l.uSunCol.value.copy(u),f(e,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,f(e,this.fxaa,null)}}const fe=`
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
}`;class ge{constructor(){a(this,"a",x(1,1));a(this,"b",x(1,1));a(this,"mat");a(this,"first",1);this.mat=p(fe,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new g(1,1)}})}get texture(){return this.a.texture}render(e,t,o,s,i,u){const r=this.mat.uniforms;r.tColor.value=t,r.tG.value=u,r.tPrev.value=this.a.texture,r.uDt.value=Math.min(i,.1),r.uFirst.value=this.first,r.uSize.value.set(o,s),this.first=0,f(e,this.mat,this.b);const l=this.a;this.a=this.b,this.b=l}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const Me=n=>n.extensions.has("EXT_color_buffer_float")||n.extensions.has("EXT_color_buffer_half_float");class Ue{constructor(e,t,o,s,i){a(this,"coat",new te("afterlight",oe));a(this,"sky");a(this,"target");a(this,"ao",null);a(this,"bloom");a(this,"composite");a(this,"exposure",new ge);a(this,"size",new g);a(this,"width",0);a(this,"height",0);a(this,"frame",0);a(this,"last",performance.now());a(this,"sunUV",new b);a(this,"flare",E.clone().multiplyScalar(A/7));this.renderer=e,this.scene=t,this.sun=o,this.fill=s,this.phone=i,this.sky=new ee(e),this.sky.dome.visible=!1,t.add(this.sky.dome)}fit(){var i,u,r,l;this.renderer.getDrawingBufferSize(this.size);const e=Math.min(1,Math.sqrt((this.phone?975e3:37e5)/(this.size.x*this.size.y))),t=Math.max(2,Math.round(this.size.x*e)),o=Math.max(2,Math.round(this.size.y*e));if(t===this.width&&o===this.height)return;this.width=t,this.height=o,(u=(i=this.target)==null?void 0:i.depthTexture)==null||u.dispose(),(r=this.target)==null||r.dispose();const s=new Q(t,o);s.type=Z,this.target=new _(t,o,{type:P,count:2,samples:this.phone?2:4,depthTexture:s,generateMipmaps:!1}),(l=this.ao)==null||l.dispose(),this.ao=this.phone?null:new le(Math.round(t/2),Math.round(o/2)),this.bloom?(this.bloom.resize(t,o),this.composite.resize(t,o)):(this.bloom=new ce(t,o),this.composite=new pe(t,o)),this.exposure.reset()}render(e,t){var R;const{renderer:o,scene:s,sun:i,fill:u}=this,r=i.shadow,l=r.camera;this.fit(),this.frame++%10===0&&this.coat.apply(s);const c={position:i.position.clone(),target:i.target.position.clone(),colour:i.color.clone(),power:i.intensity,bias:r.bias,normalBias:r.normalBias,span:l.right,near:l.near,far:l.far,fill:u.intensity,fog:s.fog,background:s.background,environment:s.environment,strength:s.environmentIntensity},m=s.getObjectByName("sky-dome"),v=(m==null?void 0:m.visible)??!1,k=h=>{Object.assign(l,{left:-h,right:h,top:h,bottom:-h}),l.updateProjectionMatrix()},M=Math.min(260,c.span*1.15),U=2*M/r.mapSize.x;i.position.copy(i.target.position).addScaledVector(y,400),i.color.copy(E),i.intensity=A,l.near=1,l.far=800,k(M),r.bias=-.05/799,r.normalBias=U*2.6,O.value.x=799,O.value.y=U,u.intensity=0,s.fog=null,s.background=null,s.environment=this.sky.environment,s.environmentIntensity=1,m&&(m.visible=!1),this.sky.dome.visible=!0,this.sky.follow(e),this.sky.exposure.value=this.exposure.texture;try{o.setRenderTarget(this.target),o.clear(!0,!0,!0),t.call(o,s,e);const h=this.target.textures[1],z=performance.now();this.ao&&this.ao.render(o,e,this.target.depthTexture,h,N.clamp(e.position.distanceTo(c.target)*.025,1.1,4)),this.composite.mergeInputs(o,this.target.textures[0],h,((R=this.ao)==null?void 0:R.rt.texture)??null);const T=this.composite.merged.texture;this.bloom.render(o,T,this.width,this.height),this.exposure.render(o,T,this.width,this.height,Math.min(.5,(z-this.last)/1e3),h),this.last=z;const d=y.clone().multiplyScalar(300).add(e.position).project(e);this.sunUV.set(d.x*.5+.5,d.y*.5+.5,e.getWorldDirection(new b).dot(y)>0&&Math.abs(d.x)<.98&&Math.abs(d.y)<.98?1:0);const W=N.smoothstep(-e.getWorldDirection(new b).y,.25,.8);this.composite.finish(o,this.bloom.output,this.exposure.texture,h,this.sunUV,this.flare,.3+.9*W)}finally{o.setRenderTarget(null),i.position.copy(c.position),i.target.position.copy(c.target),i.color.copy(c.colour),i.intensity=c.power,r.bias=c.bias,r.normalBias=c.normalBias,l.near=c.near,l.far=c.far,k(c.span),u.intensity=c.fill,s.fog=c.fog,s.background=c.background,s.environment=c.environment,s.environmentIntensity=c.strength,m&&(m.visible=v),this.sky.dome.visible=!1}}leave(){this.coat.remove(),this.frame=0}}export{Ue as Afterlight,Me as canAfterlight};
