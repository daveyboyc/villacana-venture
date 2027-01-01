var Te=Object.defineProperty;var Fe=(r,e,t)=>e in r?Te(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var c=(r,e,t)=>Fe(r,typeof e!="symbol"?e+"":e,t);import{W as Ce,L as ye,R as Ie,H as ne,b as le,M as re,S as ke,O as Ee,B as ze,F as V,c as R,d as O,U as ae,C as J,a as g,I as Ve,j as We,k as Be,l as Le,m as je,r as Q,e as Ge,V as $e,ak as He,o as ce,s as qe,G as Ke,p as Xe,y as Ze,z as Qe,av as Ye,h as Je,i as et}from"./three.module-PHyJqQFJ.js";import{f as tt}from"./silvia-paving-CNhO-KA8.js";import"./asset-DmZE65Zp.js";const ue=new ze;ue.setAttribute("position",new V([-1,-1,0,3,-1,0,-1,3,0],3));ue.setAttribute("uv",new V([0,0,2,0,0,2],2));const ot="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",ve=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,rt=new Ee(-1,1,1,-1,0,1),Re=new ke,he=new re(ue,void 0);he.frustumCulled=!1;Re.add(he);function M(r,e,t={}){return new le({vertexShader:ot,fragmentShader:r,uniforms:e,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function D(r,e,t){he.material=e,r.setRenderTarget(t),r.render(Re,rt)}function C(r,e,t={}){return new Ce(Math.max(1,Math.floor(r)),Math.max(1,Math.floor(e)),{type:ne,format:Ie,minFilter:ye,magFilter:ye,depthBuffer:!1,generateMipmaps:!1,...t})}const at=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${ve}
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
}`,st=`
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
}`;class it{constructor(e,t){c(this,"rt");c(this,"tmp");c(this,"gtao");c(this,"blur");c(this,"frame",0);this.rt=C(e,t,{type:ae}),this.tmp=C(e,t,{type:ae}),this.gtao=M(at,{tDepth:{value:null},tG:{value:null},uProj:{value:new O},uRes:{value:new R(e,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=M(st,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new R(1/e,1/t)},uProjInv:{value:new O}})}resize(e,t){this.rt.setSize(e,t),this.tmp.setSize(e,t),this.gtao.uniforms.uRes.value.set(e,t),this.blur.uniforms.uTexel.value.set(1/e,1/t)}render(e,t,a,o,s){const n=this.gtao.uniforms;n.tDepth.value=a,n.tG.value=o,n.uRadius.value=s,n.uProj.value.copy(t.projectionMatrix),n.uFrame.value=this.frame++%16,D(e,this.gtao,this.tmp);const l=this.blur.uniforms;l.tAO.value=this.tmp.texture,l.tDepth.value=a,l.uProjInv.value.copy(t.projectionMatrixInverse),D(e,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const nt=`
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
}`,lt=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class ct{constructor(e,t){c(this,"down",[]);c(this,"up",[]);c(this,"downMat");c(this,"upMat");c(this,"levels",5);this.downMat=M(nt,{tSrc:{value:null},uTexel:{value:new R},uClamp:{value:40}}),this.upMat=M(lt,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new R},uMix:{value:.9}}),this.build(e,t)}build(e,t){for(const a of[...this.down,...this.up])a.dispose();this.down=[],this.up=[];for(let a=0;a<this.levels;a++){const o=Math.pow(2,a+1);this.down.push(C(e/o,t/o)),this.up.push(C(e/o,t/o))}}resize(e,t){this.build(e,t)}get output(){return this.up[0].texture}render(e,t,a,o){let s=t,n=a,l=o;for(let f=0;f<this.levels;f++)this.downMat.uniforms.tSrc.value=s,this.downMat.uniforms.uTexel.value.set(1/n,1/l),D(e,this.downMat,this.down[f]),s=this.down[f].texture,n=this.down[f].width,l=this.down[f].height;let u=this.down[this.levels-1].texture,i=this.down[this.levels-1].width,h=this.down[this.levels-1].height;for(let f=this.levels-1;f>=0;f--)this.upMat.uniforms.tLow.value=u,this.upMat.uniforms.tHigh.value=this.down[f].texture,this.upMat.uniforms.uTexel.value.set(1/i,1/h),this.upMat.uniforms.uMix.value=f===this.levels-1?0:.85,D(e,this.upMat,this.up[f]),u=this.up[f].texture,i=this.up[f].width,h=this.up[f].height}dispose(){for(const e of[...this.down,...this.up])e.dispose()}}const Ue=Q.degToRad,be=Ue(241),q=Ue(15),K=new g(Math.sin(be)*Math.cos(q),Math.sin(q),-Math.cos(be)*Math.cos(q)),N=new J(1,.66,.32),fe=.2,Y=8.5*(.55+.45*Math.min(1,Math.sin(q)*3)),Ae=(()=>{const r=Y*Math.sin(q)**.6*.42*(1+.9*fe);return new J().setRGB(N.r*.4*r,N.g*.26*r,N.b*.17*r)})(),ut=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,vt=`
#ifdef VISIBLE
layout(location = 1) out highp vec4 gNormal;
uniform sampler2D uExpTex;
#endif
varying vec3 vDir;
uniform vec3 uSunDir; uniform vec3 uSunColor;
const float WARM = ${fe.toFixed(2)};
const vec3 HORIZON = vec3(1.0, 0.6, 0.3); const vec3 MID = vec3(0.36, 0.66, 1.0); const vec3 ZENITH = vec3(0.05, 0.3, 0.92);
const vec3 GLOW = vec3(1.0, 0.52, 0.2); const vec3 GROUND = vec3(0.22, 0.15, 0.11);
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
void main(){
  vec3 d = normalize(vDir);
  float mu = max(dot(d, uSunDir), 0.0), up = clamp(d.y, 0.0, 1.0);
  float toward = dot(normalize(uSunDir.xz), normalize(d.xz + 1e-4)) * 0.5 + 0.5;
  // amber horizon, a pale gold band, then clear azure
  vec3 hor = mix(HORIZON * vec3(1.05, 1.08, 1.0), HORIZON * 1.12, toward);
  hor = mix(hor, HORIZON * vec3(1.15, 0.98, 0.82), WARM * (1.0 - toward) * 0.8);
  vec3 gold = mix(hor, vec3(1.0, 0.9, 0.62) * max(max(hor.r, hor.g), 0.6), 0.55);
  vec3 col = mix(hor, gold, smoothstep(0.0, 0.06 + 0.07 * WARM, up) * (1.0 - 0.35 * WARM));
  col = mix(col, MID, smoothstep(0.04 + 0.1 * WARM, 0.3 + 0.12 * WARM, up));
  col = mix(col, ZENITH, smoothstep(0.22 - 0.04 * WARM, 0.9 - 0.25 * WARM, up));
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
    col = mix(col, vec3(luma(col)) * vec3(0.82, 0.95, 1.2), 0.55 * (1.0 - 0.75 * WARM));
    col *= mix(vec3(1.0), vec3(1.1, 0.98, 0.84), WARM);
  #endif
  gl_FragColor = vec4(col, 1.0);
}`;class ht{constructor(e){c(this,"dome");c(this,"environment");c(this,"exposure",{value:null});const t=new Ve(1,3),a=u=>new le({vertexShader:ut,fragmentShader:vt,defines:u?{VISIBLE:"1"}:{},uniforms:{uSunDir:{value:K},uSunColor:{value:N},uExpTex:this.exposure},side:je,depthWrite:!1,depthTest:!1,toneMapped:!1});this.dome=new re(t,a(!0)),this.dome.name="afterlight-sky",this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1,this.dome.raycast=()=>{};const o=new ke,s=new re(t,a(!1));s.frustumCulled=!1,o.add(s);const n=new We(128,{type:ne,generateMipmaps:!1});new Be(.1,10,n).update(e,o);const l=new Le(e);this.environment=l.fromCubemap(n.texture).texture,l.dispose(),n.dispose()}follow(e){this.dome.position.copy(e.position),this.dome.scale.setScalar(100)}}const ft=`
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform float uAO; uniform sampler2D tReflect;
varying vec2 vUv;
void main(){
  vec3 c = texture2D(tColor, vUv).rgb;
  vec4 g = texture2D(tG, vUv);
  // the sky writes no roughness: occlusion must never darken it
  if (uAO > 0.0 && g.b > 0.01) {
    // sunlit pixels keep their direct light; occlusion bites into the shade
    c *= mix(1.0, mix(texture2D(tAO, vUv).r, 1.0, clamp(g.a, 0.0, 1.0) * 0.8), uAO);
  }
  // pool water: the buildings and trees around it, where the ray found them (finish-reflect.ts)
  vec4 seen = vec4(0.0);
  if (g.b > 0.01 && g.b < 0.03) {
    vec2 px = 1.3 / vec2(textureSize(tReflect, 0));
    for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) {
      vec4 s = texture2D(tReflect, vUv + vec2(float(x), float(y)) * px);
      seen += vec4(s.rgb * s.a, s.a) * exp(-0.4 * float(x * x + y * y));
    }
    seen /= 5.9;
    seen.rgb /= max(seen.a, 1e-4);
    seen.a = min(seen.a, 1.0);
  }
  c = c * (1.0 - seen.a) + seen.rgb * seen.a;
  // one broken pixel would otherwise be smeared by the bloom into a white disc
  if (!(dot(c, vec3(1.0)) < 3.0e4) || any(isnan(c))) c = vec3(0.0);
  gl_FragColor = vec4(max(c, vec3(0.0)), 1.0);
}`,mt=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uVignette; uniform float uSharp;
uniform float uBloomAmt; uniform float uHalo;
uniform vec3 uSunUV; uniform vec3 uSunCol; 
varying vec2 vUv;
${ve}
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
const float WARM = ${fe.toFixed(2)};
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
  vec3 shadeTint = vec3(0.97, 1.0, 1.04);
  col *= mix(vec3(1.0), mix(shadeTint, vec3(1.0), smoothstep(0.0, mix(0.18, 0.3, WARM), lm)), scene);
  col *= mix(vec3(1.0), mix(vec3(1.0), vec3(1.05, 1.0, 0.92), smoothstep(0.25, 2.2, lm)), scene);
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
}`,pt=`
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
}`;class dt{constructor(e,t){c(this,"merged");c(this,"ldr");c(this,"merge",M(ft,{tColor:{value:null},tG:{value:null},tAO:{value:null},uAO:{value:1},tReflect:{value:null}}));c(this,"comp");c(this,"fxaa");this.merged=C(e,t,{generateMipmaps:!0,minFilter:Ge}),this.ldr=C(e,t,{type:ae}),this.fxaa=M(pt,{tSrc:{value:null},uRes:{value:new R(e,t)}}),this.comp=M(mt,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new R(e,t)},uEV:{value:.3},uVignette:{value:.2},uSharp:{value:.95},uBloomAmt:{value:.04},uHalo:{value:.032},uSunUV:{value:new g},uSunCol:{value:new J}})}resize(e,t){this.merged.setSize(e,t),this.ldr.setSize(e,t),this.comp.uniforms.uRes.value.set(e,t),this.fxaa.uniforms.uRes.value.set(e,t)}mergeInputs(e,t,a,o,s){const n=this.merge.uniforms;n.tColor.value=t,n.tG.value=a,n.tAO.value=o,n.uAO.value=o?1:0,n.tReflect.value=s,D(e,this.merge,this.merged)}finish(e,t,a,o,s,n,l){const u=this.comp.uniforms;u.uEV.value=l,u.tHdr.value=this.merged.texture,u.tBloom.value=t,u.tExp.value=a,u.tG.value=o,u.uSunUV.value.copy(s),u.uSunCol.value.copy(n),D(e,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,D(e,this.fxaa,null)}}const gt=`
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
    // the pilot let sunlit walls count more and close the iris; here
    // they count the same, so that a white wall in full sun comes out white, not grey
    float hw = 1.0;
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
}`;class xt{constructor(){c(this,"a",C(1,1));c(this,"b",C(1,1));c(this,"mat");c(this,"first",1);this.mat=M(gt,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new R(1,1)}})}get texture(){return this.a.texture}render(e,t,a,o,s,n){const l=this.mat.uniforms;l.tColor.value=t,l.tG.value=n,l.tPrev.value=this.a.texture,l.uDt.value=Math.min(s,.1),l.uFirst.value=this.first,l.uSize.value.set(a,o),this.first=0,D(e,this.mat,this.b);const u=this.a;this.a=this.b,this.b=u}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const _e=`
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
`,W={map:{value:null},matrix:{value:new O},on:{value:0}},Ne=r=>r instanceof le&&!!r.uniforms.uShade&&!!r.uniforms.uShallow,Se=r=>`vec3(${r.r.toFixed(4)}, ${r.g.toFixed(4)}, ${r.b.toFixed(4)})`,wt=`
${_e}
#include <packing>
uniform sampler2D uSunMap; uniform mat4 uSunMatrix; uniform float uSunOn;
const vec3 SUN = ${Se(N.clone().multiplyScalar(Y/Math.PI))};
const vec3 TO_SUN = vec3(${K.toArray().map(r=>r.toFixed(5)).join(", ")});
float ridge(vec2 p){ return 1.0 - abs(vnoise2(p) * 2.0 - 1.0); }
float caustic(vec2 p, float t){
  vec2 w = vec2(fbm2(p * 0.7 + vec2(t * 0.11, 0.0)), fbm2(p * 0.7 + vec2(3.7, t * 0.09))) * 1.6;
  return pow(ridge(p * 1.1 + w + t * 0.05), 5.0) * 0.65 + pow(ridge(p * 2.3 - w * 0.8 + 5.1 - t * 0.07), 6.0) * 0.35;
}
float ripple(vec2 p, float t, float w){
  return sin(dot(p, vec2(0.9, 0.45)) * 1.7 + t * 0.9) * 0.004
    + (fbmSeen(p * 1.3 + vec2(t * 0.16, t * 0.07), w * 1.3) - 0.5) * 0.02
    + (fbmSeen(p * 3.4 + vec2(-t * 0.25, t * 0.21), w * 3.4) - 0.5) * 0.009;
}
float sunOn(vec3 at){
  if (uSunOn < 0.5) return 1.0;
  vec4 c = uSunMatrix * vec4(at, 1.0); c.xyz /= c.w;
  if (any(lessThan(c.xyz, vec3(0.0))) || any(greaterThan(c.xyz, vec3(1.0)))) return 1.0;
  vec2 texel = 1.0 / vec2(textureSize(uSunMap, 0));
  float lit = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) lit += step(c.z - 0.0003, unpackRGBAToDepth(texture2D(uSunMap, c.xy + vec2(float(x), float(y)) * texel * 1.5)));
  return lit / 9.0;
}
vec2 octWater(vec3 n){
  n /= abs(n.x) + abs(n.y) + abs(n.z);
  return n.z >= 0.0 ? n.xy : (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0);
}
void main(){
  float shade = texture2D(uShade, vUv).r, t = uTime;
  vec2 p = vWorld.xz;
  float w = pixelMetres(p);
  vec3 v = normalize(vWorld - cameraPosition);
  float h = ripple(p, t, w), e = max(0.03, w);
  vec3 n = normalize(vec3(-(ripple(p + vec2(e, 0.0), t, w) - h) / e * 1.6, 1.0, -(ripple(p + vec2(0.0, e), t, w) - h) / e * 1.6));
  // look through the surface to the floor
  float depth = mix(0.35, 1.5, shade);
  vec3 r = refract(v, n, 1.0 / 1.33);
  vec2 q = p + r.xz / max(-r.y, 0.25) * depth;
  float lit = sunOn(vWorld), light = caustic(q * 1.6, t) * (1.0 - smoothstep(0.03, 0.2, w));
  vec3 body = mix(uShallow, uDeep, shade) * exp(-vec3(0.75, 0.2, 0.06) * depth);
  vec3 colour = body * (${Se(Ae)} * 0.25 + vec3(0.34, 0.42, 0.5) + SUN * lit * (0.16 + 0.75 * light) + 0.35 * light * vec3(0.4, 0.5, 0.6));
  // the sky on the ripples: amber low down, blue overhead
  vec3 back = reflect(v, n);
  float f = 0.02 + 0.98 * pow(1.0 - clamp(dot(-v, n), 0.0, 1.0), 5.0);
  vec3 sky = mix(vec3(1.0, 0.74, 0.5), vec3(0.3, 0.45, 0.75), smoothstep(0.02, 0.4, max(back.y, 0.0))) * 1.5;
  f = min(f, 0.42); // the photos show floor and steps through the reflections (IMG_2195)
  colour = mix(colour, sky, f);
  colour += SUN * lit * pow(max(dot(back, TO_SUN), 0.0), 900.0) * 14.0;
  // crisp sparkles on the crests
  float spark = smoothstep(0.6, 0.7, vnoise2(p * 6.0 + vec2(t * 0.7, -t * 0.5)) * vnoise2(p * 9.5 - vec2(t * 0.4, t * 0.6)))
    * smoothstep(0.66, 0.8, vnoise2(p * 17.0 + vec2(-t * 0.9, t * 0.8))) * (1.0 - smoothstep(0.03, 0.09, w));
  colour += SUN * lit * spark * 0.8;
  gl_FragColor = vec4(colour, mix(mix(0.5, 0.75, shade), 1.0, f));
  gNormal = vec4(octWater(normalize(mat3(viewMatrix) * n)), 0.02, 1.0);
}`,yt=r=>{Object.assign(r.uniforms,{uSunMap:W.map,uSunMatrix:W.matrix,uSunOn:W.on}),r.fragmentShader=`layout(location = 1) out highp vec4 gNormal;
uniform float uTime; uniform sampler2D uShade; uniform vec3 uShallow; uniform vec3 uDeep;
varying vec3 vWorld; varying vec2 vUv;
${wt}`},Me=(r,e)=>{const t=r.lastIndexOf("}");return`${r.slice(0,t)}${e}
}${r.slice(t+1)}`},p="afterlight";class bt{constructor(e,t){c(this,"undo",new Map);c(this,"tags",new Map);this.tagFor=e,this.patchFor=t}apply(e){e.traverse(t=>{const a=t.material;a&&(Array.isArray(a)?a.forEach(o=>this.coat(o,t)):this.coat(a,t))})}arrivals(e){e.traverse(t=>{const a=t.material;if(a){if(!Array.isArray(a)){this.tags.has(a)||this.coat(a,t);return}for(const o of a)this.tags.has(o)||this.coat(o,t)}})}remove(){for(const e of this.undo.values())e();this.undo.clear(),this.tags.clear()}coat(e,t){var f;const a=this.tags.get(e);if(a!==void 0&&(a!==p||this.tagFor(e,t)===p))return;(f=this.undo.get(e))==null||f();const o=this.tagFor(e,t),s=this.patchFor(e,o);if(this.tags.set(e,o),!s){this.undo.set(e,()=>{});return}const n={compile:Object.hasOwn(e,"onBeforeCompile"),key:Object.hasOwn(e,"customProgramCacheKey")},l=e.onBeforeCompile,u=e.customProgramCacheKey,i=u.call(e);e.onBeforeCompile=(w,k)=>{l.call(e,w,k),s(w)},e.customProgramCacheKey=()=>`${o}|${e.transparent}|${i}`,e.needsUpdate=!0;const h=e.depthWrite;Ne(e)&&(e.depthWrite=!0),this.undo.set(e,()=>{e.depthWrite=h,n.compile?e.onBeforeCompile=l:delete e.onBeforeCompile,n.key?e.customProgramCacheKey=u:delete e.customProgramCacheKey,e.needsUpdate=!0})}}const se={value:new $e(419,.02,2*Math.tan(Q.degToRad(.265)),14)},De=`layout(location = 1) out highp vec4 gNormal;
`,St=`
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
float getShadowOrig(`,Mt=`
#if defined( RE_IndirectDiffuse )
  #if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
    iblIrradiance += getIBLIrradiance( geometryNormal ) * 0.55;
  #endif
  iblIrradiance += uGroundBounce * ( 0.3 - 0.25 * inverseTransformDirection( geometryNormal, viewMatrix ).y );
  // Shade keeps a surface's own colour: cream decks and olive lawns must not turn slate and teal under the blue sky.
  iblIrradiance = mix( iblIrradiance, dot( iblIrradiance, vec3( 0.2126, 0.7152, 0.0722 ) ) * vec3( 1.05, 1.0, 0.92 ), 0.8 ) * 1.6;
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
  radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
#endif
`,Dt=`
float g_sunVis = 1.0;
vec2 octEnc(vec3 n){
  n /= (abs(n.x) + abs(n.y) + abs(n.z));
  return n.z >= 0.0 ? n.xy : (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0);
}
`,Ct=(r,e)=>{var o,s;if(Ne(r))return`${p}:water`;if(r instanceof He&&!r.transparent&&r.map===tt("mosaic"))return`${p}:basin`;if(!(r instanceof ce)||r.transparent)return p;if(e.userData.afterlightLeaves)return`${p}:grown`;if(e.userData.spriteKind==="grass")return`${p}:tuft`;if(e.userData.spriteKind||/leaves|leaf|frond|foliage/.test(`${e.name} ${r.name}`)||/^(hedge|broadleaf|feathery|pollard(-light)?$|sprout|strelitzia(-light)?$|yucca$|pine-needles|norfolk(-light)?$|eucalyptus(-light)?$)/.test(r.name))return`${p}:leaf`;const t=((s=(o=r.map)==null?void 0:o.image)==null?void 0:s.src)??"";if(t.includes("/terracotta"))return`${p}:clay`;if(t.includes("/plaster"))return`${p}:lime`;if(t.includes("/roof-tiles"))return`${p}:roof`;if(Object.hasOwn(r,"customProgramCacheKey")&&r.customProgramCacheKey().includes("mapped-turf-detail"))return`${p}:ground`;const a=r.color;return!r.map&&!r.metalness&&r.roughness>=.85&&Math.min(a.r,a.g,a.b)>.68&&e.isMesh&&!e.isInstancedMesh?`${p}:lime`:p},kt=`${_e}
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
  float big = fbm2(q * 0.33 + 5.0), trowel = fbmSeen(vec2(q.x * 1.7 + sin(q.y * 2.1 + q.x * 0.7) * 0.35, q.y * 2.6 + sin(q.x * 1.9) * 0.3) + 2.0, fw * 2.6);
  float stroke = smoothstep(0.35, 0.75, fbmSeen(vec2(q.x * 3.2 + q.y * 1.1, q.y * 5.5 - q.x * 0.8) + 9.0, fw * 5.5));
  float pits = smoothstep(0.78, 0.9, vnoise2(q * 55.0 + 7.0)) * fine;
  // The photographed walls are clean and white: relief only, no stains, wear or tint (Dave, 2026-12-24).
  c *= 0.98 + 0.04 * big;
  rough = clamp(0.97 - 0.16 * stroke - 0.08 * trowel + 0.06 * pits, 0.55, 1.0);
  h += 0.25 * (fbmSeen(q * 2.2 + 13.0, fw * 2.2) * 0.03 + trowel * 0.026 + stroke * 0.008) - pits * 0.0004;
}
void roofClay(vec3 wp, inout vec3 c, inout float rough){
  float tone = fbm2(wp.xz * 5.0 + wp.y * 3.0), lichen = smoothstep(0.52, 0.72, fbm2(wp.xz * 2.2 + wp.y));
  c *= 0.78 + 0.42 * tone;
  c = mix(c, vec3(0.42, 0.40, 0.30) * (0.6 + 0.6 * dot(c, vec3(0.6))), lichen * 0.35);
  rough = 0.74;
}
`,zt="vec3 wp = (vec4(-vViewPosition, 0.0) * viewMatrix).xyz + cameraPosition; vec3 wn = inverseTransformDirection(normal, viewMatrix); float relief = 0.0;",ie={clay:"firedClay(vMapUv * 3.2, 1.0, diffuseColor.rgb, roughnessFactor, relief);",ground:"firedClay(turned, surfaces.g, diffuseColor.rgb, roughnessFactor, relief); roughnessFactor = mix(roughnessFactor, 0.62 + 0.25 * vnoise2(m * 3.0), surfaces.r);",lime:"limewash(wp, wn, diffuseColor.rgb, roughnessFactor, relief);",tuft:"diffuseColor.rgb *= vec3(0.42, 0.4, 0.42); normal = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);",roof:"roofClay(wp, diffuseColor.rgb, roughnessFactor);",leaf:"float green = smoothstep(1.0, 1.25, diffuseColor.g / max(max(diffuseColor.r, diffuseColor.b), 1e-3)); diffuseColor.rgb *= mix(vec3(1.0), mix(vec3(0.78, 0.86, 0.8), vec3(1.2, 1.12, 0.9), vnoise2(wp.xz * 2.7 + wp.y * 1.9)), green);"};ie.grown=ie.leaf;const Rt=`
  const vec3 LUMA = vec3(0.2126, 0.7152, 0.0722);
  // only where the surface itself is pale: a cypress or cactus in the same plaster picture keeps its green
  float most = max(max(diffuseColor.r, diffuseColor.g), diffuseColor.b), least = min(min(diffuseColor.r, diffuseColor.g), diffuseColor.b);
  float pale = smoothstep(0.3, 0.5, most) * smoothstep(0.6, 0.75, least / max(most, 1e-3));
  reflectedLight.indirectDiffuse = mix(reflectedLight.indirectDiffuse, dot(reflectedLight.indirectDiffuse, LUMA) * vec3(0.97, 1.0, 1.05), 0.9 * pale) * (1.0 + 0.32 * pale);
  reflectedLight.directDiffuse = mix(reflectedLight.directDiffuse, dot(reflectedLight.directDiffuse, LUMA) * vec3(1.06, 1.0, 0.88), 0.65 * pale);
`,Ut=`
#if NUM_DIR_LIGHTS > 0
  reflectedLight.directDiffuse += green * diffuseColor.rgb * vec3(1.05, 1.15, 0.55) * directionalLights[0].color * g_sunVis * max(dot(-normal, directionalLights[0].direction), 0.0) * 0.75 * RECIPROCAL_PI;
#endif
`,At=(r,e=p)=>{var o;if((o=r.fragmentShader)!=null&&o.includes("gNormal"))return null;if(e===`${p}:water`)return yt;if(!(r instanceof ce)){const s=r.transparent?"vec4(0.0)":"vec4(0.0, 0.0, 1.0, 0.0)",n=e===`${p}:basin`?"gl_FragColor.rgb *= vec3(0.42, 0.44, 0.48);":"";return l=>{l.fragmentShader=Me(De+l.fragmentShader,`${n} gNormal = ${s};`)}}const t=e.split(":")[1],a=t==="leaf"||t==="grown";return s=>{t&&(s.fragmentShader=s.fragmentShader.replace("void main() {",`${kt}
void main() {`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${zt}
${ie[t]}
${a||t==="roof"||t==="tuft"?"":"normal = reliefNormal(normal, relief);"}`),t==="leaf"&&(s.vertexShader=s.vertexShader.replace("void main() {",`attribute float aCard;
varying float vCard;
void main() {
  vCard = aCard;`),s.fragmentShader=s.fragmentShader.replace("void main() {",`varying float vCard;
void main() {
  if (length(vViewPosition) < vCard) discard;`)),a&&(s.fragmentShader=s.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
${Ut}`)),t==="lime"&&(s.fragmentShader=s.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
${Rt}`)),t==="grown"&&(s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal *= faceDirection;`))),s.uniforms.uShadowShape=se,s.uniforms.uGroundBounce={value:Ae},s.fragmentShader=Me(s.fragmentShader.replace("#include <common>",`#include <common>
${De}uniform vec3 uGroundBounce;${Dt}`).replace("#include <shadowmap_pars_fragment>",qe.shadowmap_pars_fragment.replace("float getShadow(",St)).replace("#include <lights_fragment_maps>",Mt),`gNormal = vec4(octEnc(normal), material.roughness, ${r.transparent?"0.0":"g_sunVis"});`)}},_t=[[/^hedge/,{size:.075,perMetre:420,reach:32,most:60}],[/^(pollard|sprout)/,{size:.13,perMetre:170,reach:45,most:12}],[/^(broadleaf|feathery)/,{size:.17,perMetre:135,reach:65,most:12}]],Nt=/bark|trunk|stem|dark-wood|hibiscus|bract/,Ot=r=>()=>{r=r+1831565813|0;let e=Math.imul(r^r>>>15,1|r);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};function Pt(r,e,t,a){const o=r.attributes.position,s=r.attributes.normal,n=r.index;if(!s)return null;const l=(n?n.count:o.count)/3,u=(v,m)=>n?n.getX(v*3+m):v*3+m,i=new g,h=new g,f=new g,w=new g,k=[];let U=0;const P=new Map,y=[],z=new Uint32Array(o.count);for(let v=0;v<o.count;v++){const m=`${Math.round(o.getX(v)*500)},${Math.round(o.getY(v)*500)},${Math.round(o.getZ(v)*500)}`;P.has(m)||(P.set(m,y.length),y.push(y.length)),z[v]=P.get(m)}const A=v=>{for(;y[v]!==v;)v=y[v]=y[y[v]];return v};for(let v=0;v<l;v++)for(let m=1;m<3;m++)y[A(z[u(v,m)])]=A(z[u(v,0)]);const x=new Map;for(let v=0;v<l;v++){const m=A(z[u(v,0)]);x.set(m,(x.get(m)??0)+1)}const B=new Float32Array(o.count);for(let v=0;v<l;v++){const m=[u(v,0),u(v,1),u(v,2)];i.fromBufferAttribute(o,m[0]),h.fromBufferAttribute(o,m[1]),f.fromBufferAttribute(o,m[2]);const S=x.get(A(z[m[0]]))>12;if(!S)for(const G of m)B[G]=t.reach*.8;U+=S?h.clone().sub(i).cross(f.clone().sub(i)).length()/2:0,k.push(U)}const T=Math.min(18e3,Math.round(U*a*a*t.perMetre));if(r.setAttribute("aCard",new Qe(B,1)),T<20)return null;const d=Ot(T),L=[],me=[],pe=[],de=[],ge=[],ee=new g,X=new g,F=new g,Z=new g,j=new J;for(let v=0;v<T;v++){const m=d()*U;let S=0,G=k.length-1;for(;S<G;){const b=S+G>>1;k[b]<m?S=b+1:G=b}let $=d(),H=d();$+H>1&&($=1-$,H=1-H);const Oe=1-$-H,te=[u(S,0),u(S,1),u(S,2)];ee.set(0,0,0),w.set(0,0,0);for(const[b,_]of[[te[0],Oe],[te[1],$],[te[2],H]])ee.addScaledVector(i.fromBufferAttribute(o,b),_),w.addScaledVector(h.fromBufferAttribute(s,b),_);w.normalize(),X.set(d()-.5,d()-.35,d()-.5).normalize().addScaledVector(w,.75).normalize(),F.crossVectors(X,w),F.lengthSq()<1e-4&&F.set(1,0,0),F.normalize();const xe=t.size/a*(.7+.6*d()),we=xe*.27,E=L.length/3,Pe=.72+.62*d();j.copy(e[Math.floor(d()*e.length)]).multiplyScalar(Pe),j.r*=.85+.5*d();for(const[b,_]of[[0,0],[.45,1],[.45,-1],[1,0]]){Z.copy(ee).addScaledVector(X,b*xe).addScaledVector(F,_*we).addScaledVector(w,-Math.abs(_)*we*.4),L.push(Z.x,Z.y,Z.z),i.copy(w).addScaledVector(F,_*.35).addScaledVector(X,.25).normalize(),me.push(i.x,i.y,i.z);const oe=.8+.3*b;pe.push(j.r*oe,j.g*oe,j.b*oe),de.push(_*.5+.5,b)}ge.push(E,E+1,E+2,E+1,E+3,E+2)}const I=new ze;return I.setAttribute("position",new V(L,3)),I.setAttribute("normal",new V(me,3)),I.setAttribute("color",new V(pe,3)),I.setAttribute("uv",new V(de,2)),I.setIndex(ge),I}class Tt{constructor(e){c(this,"group",new Ke);c(this,"patches",[]);c(this,"seen",new WeakSet);c(this,"grown",new Map);c(this,"material",new ce({vertexColors:!0,side:Xe,roughness:.68}));c(this,"last",new g(1/0,0,0));this.phone=e,this.group.name="afterlight-leaves",this.group.visible=!1}gather(e){if(this.phone)return;const t=[];e.traverse(o=>{o.isInstancedMesh&&o.name.startsWith("plant:")&&!this.seen.has(o)&&t.push(o)});const a=o=>{var n;const{name:s}=o.material;return Nt.test(s)||(n=_t.find(([l])=>l.test(s)))==null?void 0:n[1]};for(const o of t){this.seen.add(o);const s=a(o);if(!s)continue;const n=t.filter(h=>h.name===o.name&&a(h)).map(h=>h.material).filter(h=>!h.name.endsWith("-dark")).map(h=>h.color),l=new O;o.getMatrixAt(0,l),this.grown.has(o.geometry)||this.grown.set(o.geometry,Pt(o.geometry,n,s,l.getMaxScaleOnAxis()));const u=this.grown.get(o.geometry);if(!u)continue;o.geometry.boundingSphere||o.geometry.computeBoundingSphere();const i=new Ze(u,this.material,Math.min(s.most,o.count));i.count=0,i.name="afterlight-leaves",i.castShadow=i.receiveShadow=!0,i.frustumCulled=!1,i.userData.afterlightLeaves=!0,i.raycast=()=>{},this.group.add(i),this.patches.push({leaves:i,plants:o,centre:o.geometry.boundingSphere.center,crop:s}),this.last.x=1/0}}follow(e){if(!this.patches.length||this.last.distanceToSquared(e.position)<4)return;this.last.copy(e.position);const t=new O,a=new g;for(const{leaves:o,plants:s,centre:n,crop:l}of this.patches){const u=[];for(let i=0;i<s.count;i++){s.getMatrixAt(i,t),t.premultiply(s.matrixWorld);const h=a.copy(n).applyMatrix4(t).distanceTo(e.position);h<l.reach&&u.push([h,t.clone()])}u.sort((i,h)=>i[0]-h[0]),o.count=Math.min(o.instanceMatrix.count,u.length);for(let i=0;i<o.count;i++)o.setMatrixAt(i,u[i][1]);o.instanceMatrix.needsUpdate=!0}}}const Ft=(()=>{const r=new Ye(new Uint8Array(4),1,1);return r.needsUpdate=!0,r})(),It=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv;
varying vec2 vUv;
${ve}
vec3 placeAt(vec2 uv){ vec4 v = uProjInv * vec4(uv * 2.0 - 1.0, texture2D(tDepth, uv).r * 2.0 - 1.0, 1.0); return v.xyz / v.w; }
vec2 onScreen(vec3 p){ vec4 c = uProj * vec4(p, 1.0); return c.xy / c.w * 0.5 + 0.5; }
void main(){
  gl_FragColor = vec4(0.0);
  vec4 g = texture2D(tG, vUv);
  if (g.b < 0.01 || g.b > 0.03 || g.a < 0.99) return;
  vec3 P = placeAt(vUv), N = octDec(g.xy), V = normalize(P), R = reflect(V, N);
  if (R.z > 0.2) return;
  float dist = 0.0, before = 0.0, stepL = max(0.12, -P.z * 0.008);
  for (int i = 0; i < 44; i++) {
    dist += stepL * 1.0;
    stepL *= 1.1;
    vec3 Q = P + R * dist;
    vec2 uv = onScreen(Q);
    if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0 || Q.z > -0.05) return;
    float behind = placeAt(uv).z - Q.z;
    if (texture2D(tDepth, uv).r < 0.99999 && texture2D(tG, uv).b != 0.02 && behind > 0.0 && behind < 0.25 + dist * 0.12) {
      float lo = before, hi = dist;
      for (int k = 0; k < 4; k++) { float mid = 0.5 * (lo + hi); vec3 M = P + R * mid; if (placeAt(onScreen(M)).z - M.z > 0.0) hi = mid; else lo = mid; }
      vec2 hit = onScreen(P + R * hi), edge = min(hit, 1.0 - hit);
      float f = min(0.02 + 0.98 * pow(1.0 - clamp(dot(-V, N), 0.0, 1.0), 5.0), 0.42);
      gl_FragColor = vec4(min(texture2D(tColor, hit).rgb, vec3(24.0)), f * smoothstep(0.0, 0.08, min(edge.x, edge.y)) * (1.0 - smoothstep(20.0, 60.0, hi)));
      return;
    }
    before = dist;
  }
}`;class Et{constructor(e,t){c(this,"rt");c(this,"mat",M(It,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new O},uProjInv:{value:new O}}));this.rt=C(e,t)}render(e,t,a,o,s){const n=this.mat.uniforms;n.tColor.value=a,n.tDepth.value=o,n.tG.value=s,n.uProj.value.copy(t.projectionMatrix),n.uProjInv.value.copy(t.projectionMatrixInverse),D(e,this.mat,this.rt)}dispose(){this.rt.dispose(),this.mat.dispose()}}const jt=r=>r.extensions.has("EXT_color_buffer_float")||r.extensions.has("EXT_color_buffer_half_float");class Gt{constructor(e,t,a,o,s){c(this,"coat",new bt(Ct,At));c(this,"sky");c(this,"leaves");c(this,"target");c(this,"ao",null);c(this,"reflect",null);c(this,"bloom");c(this,"composite");c(this,"exposure",new xt);c(this,"size",new R);c(this,"width",0);c(this,"height",0);c(this,"frame",0);c(this,"last",performance.now());c(this,"sunUV",new g);c(this,"flare",N.clone().multiplyScalar(Y/7));this.renderer=e,this.scene=t,this.sun=a,this.fill=o,this.phone=s,this.sky=new ht(e),this.sky.dome.visible=!1,t.add(this.sky.dome),this.leaves=new Tt(s),t.add(this.leaves.group)}fit(){var s,n,l,u,i;this.renderer.getDrawingBufferSize(this.size);const e=Math.min(1,Math.sqrt((this.phone?975e3:37e5)/(this.size.x*this.size.y))),t=Math.max(2,Math.round(this.size.x*e)),a=Math.max(2,Math.round(this.size.y*e));if(t===this.width&&a===this.height)return;this.width=t,this.height=a,(n=(s=this.target)==null?void 0:s.depthTexture)==null||n.dispose(),(l=this.target)==null||l.dispose();const o=new Je(t,a);o.type=et,this.target=new Ce(t,a,{type:ne,count:2,samples:this.phone?2:4,depthTexture:o,generateMipmaps:!1}),(u=this.ao)==null||u.dispose(),this.ao=this.phone?null:new it(Math.round(t/2),Math.round(a/2)),(i=this.reflect)==null||i.dispose(),this.reflect=this.phone?null:new Et(Math.round(t/2),Math.round(a/2)),this.bloom?(this.bloom.resize(t,a),this.composite.resize(t,a)):(this.bloom=new ct(t,a),this.composite=new dt(t,a)),this.exposure.reset()}render(e,t){var P,y,z,A;const{renderer:a,scene:o,sun:s,fill:n}=this,l=s.shadow,u=l.camera;this.fit(),this.frame++%10===0?(this.leaves.gather(o),this.coat.apply(o)):this.coat.arrivals(o),this.leaves.follow(e);const i={position:s.position.clone(),target:s.target.position.clone(),colour:s.color.clone(),power:s.intensity,bias:l.bias,normalBias:l.normalBias,span:u.right,near:u.near,far:u.far,fill:n.intensity,fog:o.fog,background:o.background,environment:o.environment,strength:o.environmentIntensity},h=o.getObjectByName("sky-dome"),f=(h==null?void 0:h.visible)??!1,w=x=>{Object.assign(u,{left:-x,right:x,top:x,bottom:-x}),u.updateProjectionMatrix()},k=Math.min(260,i.span*1.15),U=2*k/l.mapSize.x;s.position.copy(s.target.position).addScaledVector(K,400),s.color.copy(N),s.intensity=Y,u.near=1,u.far=800,w(k),l.bias=-.05/799,l.normalBias=U*2.6,se.value.x=799,se.value.y=U,n.intensity=0,W.map.value=((P=l.map)==null?void 0:P.texture)??null,W.on.value=l.map?1:0,W.matrix.value=l.matrix,o.fog=null,o.background=null,o.environment=this.sky.environment,o.environmentIntensity=1,h&&(h.visible=!1),this.sky.dome.visible=!0,this.leaves.group.visible=!0,this.sky.follow(e),this.sky.exposure.value=this.exposure.texture;try{a.setRenderTarget(this.target),a.clear(!0,!0,!0),t.call(a,o,e);const x=this.target.textures[1],B=performance.now();this.ao&&this.ao.render(a,e,this.target.depthTexture,x,Q.clamp(e.position.distanceTo(i.target)*.025,1.1,4)),(y=this.reflect)==null||y.render(a,e,this.target.textures[0],this.target.depthTexture,x),this.composite.mergeInputs(a,this.target.textures[0],x,((z=this.ao)==null?void 0:z.rt.texture)??null,((A=this.reflect)==null?void 0:A.rt.texture)??Ft);const T=this.composite.merged.texture;this.bloom.render(a,T,this.width,this.height),this.exposure.render(a,T,this.width,this.height,Math.min(.5,(B-this.last)/1e3),x),this.last=B;const d=K.clone().multiplyScalar(300).add(e.position).project(e);this.sunUV.set(d.x*.5+.5,d.y*.5+.5,e.getWorldDirection(new g).dot(K)>0&&Math.abs(d.x)<.98&&Math.abs(d.y)<.98?1:0);const L=Q.smoothstep(-e.getWorldDirection(new g).y,.25,.8);this.composite.finish(a,this.bloom.output,this.exposure.texture,x,this.sunUV,this.flare,.6+.4*L)}finally{a.setRenderTarget(null),s.position.copy(i.position),s.target.position.copy(i.target),s.color.copy(i.colour),s.intensity=i.power,l.bias=i.bias,l.normalBias=i.normalBias,u.near=i.near,u.far=i.far,w(i.span),n.intensity=i.fill,o.fog=i.fog,o.background=i.background,o.environment=i.environment,o.environmentIntensity=i.strength,h&&(h.visible=f),this.sky.dome.visible=!1,this.leaves.group.visible=!1}}leave(){this.coat.remove(),this.frame=0}}export{Gt as Afterlight,jt as canAfterlight};
