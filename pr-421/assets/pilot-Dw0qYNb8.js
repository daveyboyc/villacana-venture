const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-CJNGzFWn.js","./three.module-BLjEnBqK.js","./materials-4Vkl-gqF.js","./seafront-fence-BTt9ixBI.js","./lowered-lanes-DLxMHGkP.js","./modulepreload-polyfill-B5Qt9EMX.js","./middle_pool-DuSWlGYa.js","./junction_lawns-BcPXuVK7.js"])))=>i.map(i=>d[i]);
var O1=Object.defineProperty;var B1=(o,t,e)=>t in o?O1(o,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[t]=e;var Z=(o,t,e)=>B1(o,typeof t!="symbol"?t+"":t,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as Wo,g as Uo,n as I0,a as K0,c as kt,d as _e,w as h0,e as Y0,f as lo,m as pt,h as uo,i as G0,j as y0,k as Vo,_ as H1}from"./middle_pool-DuSWlGYa.js";import{V as k0,C as ge,a as ee,D as Y1,R as Do,H as Xt,B as C0,F as Oe,O as X1,S as Co,M as Fe,b as qo,W as b1,L as zt,c as e0,d as T0,U as fo,e as K1,f as Z1,N as $1,g as Q1,P as J1,h as en,i as tn,I as y1,j as on,k as nn,l as an,m as sn,n as Oo,o as rn,p as S1,q as M1,r as cn,s as ln,t as Q0,u as Eo,v as k1,G as O0,w as xt,E as bt,x as ho,y as yt,z as un,A as z0,Q as z1,J as fn,K as P1,T as At,X as hn,Y as dn,Z as T1,_ as Bo,$ as pn,a0 as vn,a1 as mn,a2 as gn,a3 as wn,a4 as xn,a5 as bn}from"./three.module-BLjEnBqK.js";import{c as w0,d as j0,l as Ho,a as Dt}from"./junction_lawns-BcPXuVK7.js";function Jt(o){let t=0;for(let e=0;e<o.length;e++){const a=o[e],n=o[(e+1)%o.length];t+=a[0]*n[1]-n[0]*a[1]}return t/2}function _0(o,t,e){let a=!1;for(let n=0,r=e.length-1;n<e.length;r=n++){const s=e[n][0],u=e[n][1],c=e[r][0],i=e[r][1];u>t!=i>t&&o<(c-s)*(t-u)/(i-u)+s&&(a=!a)}return a}function A1(o,t,e,a,n,r){const s=n-e,u=r-a,c=s*s+u*u;let i=c>0?((o-e)*s+(t-a)*u)/c:0;return i=Math.max(0,Math.min(1,i)),Math.hypot(o-(e+i*s),t-(a+i*u))}function yn(o,t,e){let a=1/0;for(let n=0;n+1<e.length;n++)a=Math.min(a,A1(o,t,e[n][0],e[n][1],e[n+1][0],e[n+1][1]));return a}function Sn(o){let t=1/0,e=1/0,a=-1/0,n=-1/0;for(const r of o)t=Math.min(t,r[0]),e=Math.min(e,r[1]),a=Math.max(a,r[0]),n=Math.max(n,r[1]);return[t,e,a,n]}function Qe(o,t){const e=Math.hypot(t[0],t[1]),a=t[0]/e,n=t[1]/e;return{ox:o[0],oz:o[1],ax:a,az:n,cx:-n,cz:a}}function Le(o,t,e){const a=t-o.ox,n=e-o.oz;return[a*o.ax+n*o.az,a*o.cx+n*o.cz]}function ie(o,t,e){return[o.ox+o.ax*t+o.cx*e,o.oz+o.az*t+o.cz*e]}const Je=Qe([-167.692,120.859],[28.143,-17.024]),$e=34.56219260415519,vt=[0,10,18,20.78,22.212226,23.61,29.5,$e],i0=o=>-.88552083*Math.max(0,(o-29.5)/($e-29.5)),Mn=(o,t=0)=>ie(Je,o,t+i0(o)),eo=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(3.45-2.6)/13.2];function Ie(o){const t=Math.max(1,vt.findIndex(e=>e>=o));return eo[t-1]+(eo[t]-eo[t-1])*(o-vt[t-1])/(vt[t]-vt[t-1])}function D1(o,t){const[e,a]=Le(Je,o,t);return[e,a-i0(e)]}function kn(o,t){const[e,a]=D1(o,t);if(Math.abs(e-22.212226)<.77&&a>=-2.1&&a<-1)return .6;if(e>=-1e-7&&e<=$e&&Math.abs(a)<=1)return Ie(e)}function zn(o,t){const[e,a]=D1(o,t);if(!(e<-.5||e>$e||Math.abs(a)>1.5))return Math.abs(e-22.212226)<.77&&a<-.74?!0:e>=-1e-7&&Math.abs(a)<(e>$e-.45?.61:.77)}const Pn=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([o,t,e,a])=>[[o,e],[t,e],[t,a],[o,a]].map(([n,r])=>ie(Je,n,r)));function Tn(o,t){const[e,a]=Le(Je,o,t);return e>11&&e<34.6&&a>-4.2&&a<5.4}const An=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([o,t,e,a,n])=>{const[r,s]=Mn(Number(t));return{id:"W2-"+o,label:String(n),photo:"IMG_"+o,x:r,z:s,yaw:Number(e),pitch:Number(a),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),Dn=[{s:11.45,c:-2.34,y:2.29,nx:-Je.ax,nz:-Je.az},{s:26.68,c:1.04,y:2.03,nx:-Je.cx,nz:-Je.cz}].map(({s:o,c:t,y:e,nx:a,nz:n})=>{const[r,s]=ie(Je,o,t);return{x:r,y:e,z:s,nx:a,nz:n,w:.69,text:"CALLE EVA"}}),mt={x0:-186,x1:-117,z0:10,z1:126},Cn={x0:-250,x1:-100,z0:-20,z1:140},qn=36.4552,En=-5.05,po=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},...An];function Rn(o){if(!o)return null;const t=o.toUpperCase();return po.find(e=>e.id===t)??null}const Z0={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},Ct={grain:.019,halo:.032,fringe:0,distort:.103},Yo={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function Gn(){const o=new URLSearchParams(location.search),t=o.get("q"),e=o.get("t"),a=n=>{const r=o.get(n);return r?Number(r):null};return{cam:o.get("cam"),hud:o.get("hud")!=="0",quality:t&&t in Z0?t:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:o.get("autostart")==="1"||o.has("cam"),w:a("w"),h:a("h"),debug:o.get("debug")}}const ht=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function qt(){const o=new Y1(new Uint16Array(4),1,1,1);return o.format=Do,o.type=Xt,o.needsUpdate=!0,o}const we={uTime:{value:0},uSunDir:{value:new ee(0,1,0)},uSunColor:{value:new ge(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new ge(.8,.6,.4)},uSkyZenith:{value:new ge(.1,.2,.4)},uSkyMid:{value:new ge(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new ge(1,.5,.2)},uSkyGround:{value:new ge(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:qt()},uProbeB:{value:qt()},uProbeC:{value:qt()},uProbeD:{value:qt()},uProbeOrigin:{value:new ee(0,0,0)},uProbeSize:{value:new ee(1,1,1)},uProbeOn:{value:0},uPcss:{value:new k0(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new k0(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new k0(0,0,-100,1))},uGroundBounce:{value:new ge(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new k0(0,0,0,0))},uSkyWarm:{value:0}},Ro=new C0;Ro.setAttribute("position",new Oe([-1,-1,0,3,-1,0,-1,3,0],3));Ro.setAttribute("uv",new Oe([0,0,2,0,0,2],2));const In="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Pt=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,_n=new X1(-1,1,1,-1,0,1),C1=new Co,Go=new Fe(Ro,void 0);Go.frustumCulled=!1;C1.add(Go);function A0(o,t,e={}){return new qo({vertexShader:In,fragmentShader:o,uniforms:t,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function D0(o,t,e){Go.material=t,o.setRenderTarget(e),o.render(C1,_n)}function R0(o,t,e={}){return new b1(Math.max(1,Math.floor(o)),Math.max(1,Math.floor(t)),{type:Xt,format:Do,minFilter:zt,magFilter:zt,depthBuffer:!1,generateMipmaps:!1,...e})}const Ln=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${Pt}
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
}`,Fn=`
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
}`;class jn{constructor(t,e){Z(this,"rt");Z(this,"tmp");Z(this,"gtao");Z(this,"blur");Z(this,"frame",0);this.rt=R0(t,e,{type:fo}),this.tmp=R0(t,e,{type:fo}),this.gtao=A0(Ln,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new T0},uProj:{value:new T0},uRes:{value:new e0(t,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=A0(Fn,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new e0(1/t,1/e)},uProjInv:{value:new T0}})}resize(t,e){this.rt.setSize(t,e),this.tmp.setSize(t,e),this.gtao.uniforms.uRes.value.set(t,e),this.blur.uniforms.uTexel.value.set(1/t,1/e)}render(t,e,a,n){const r=this.gtao.uniforms;r.tDepth.value=a,r.tG.value=n,r.uProjInv.value.copy(e.projectionMatrixInverse),r.uProj.value.copy(e.projectionMatrix),r.uFrame.value=this.frame++%16,D0(t,this.gtao,this.tmp);const s=this.blur.uniforms;s.tAO.value=this.tmp.texture,s.tDepth.value=a,s.uProjInv.value.copy(e.projectionMatrixInverse),D0(t,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const Nn=`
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
}`,Wn=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class Un{constructor(t,e){Z(this,"down",[]);Z(this,"up",[]);Z(this,"downMat");Z(this,"upMat");Z(this,"levels",5);this.downMat=A0(Nn,{tSrc:{value:null},uTexel:{value:new e0},uClamp:{value:40}}),this.upMat=A0(Wn,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new e0},uMix:{value:.9}}),this.build(t,e)}build(t,e){for(const a of[...this.down,...this.up])a.dispose();this.down=[],this.up=[];for(let a=0;a<this.levels;a++){const n=Math.pow(2,a+1);this.down.push(R0(t/n,e/n)),this.up.push(R0(t/n,e/n))}}resize(t,e){this.build(t,e)}get output(){return this.up[0].texture}render(t,e,a,n){let r=e,s=a,u=n;for(let f=0;f<this.levels;f++)this.downMat.uniforms.tSrc.value=r,this.downMat.uniforms.uTexel.value.set(1/s,1/u),D0(t,this.downMat,this.down[f]),r=this.down[f].texture,s=this.down[f].width,u=this.down[f].height;let c=this.down[this.levels-1].texture,i=this.down[this.levels-1].width,l=this.down[this.levels-1].height;for(let f=this.levels-1;f>=0;f--)this.upMat.uniforms.tLow.value=c,this.upMat.uniforms.tHigh.value=this.down[f].texture,this.upMat.uniforms.uTexel.value.set(1/i,1/l),this.upMat.uniforms.uMix.value=f===this.levels-1?0:.85,D0(t,this.upMat,this.up[f]),c=this.up[f].texture,i=this.up[f].width,l=this.up[f].height}dispose(){for(const t of[...this.down,...this.up])t.dispose()}}const Vn=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${Pt}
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
}`,On=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${Pt}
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
}`,Bn=`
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
}`;class Hn{constructor(t,e){Z(this,"merged");Z(this,"ldr");Z(this,"fxaa");Z(this,"merge");Z(this,"comp");this.merged=R0(t,e,{generateMipmaps:!0,minFilter:K1}),this.ldr=R0(t,e,{type:fo}),this.fxaa=A0(Bn,{tSrc:{value:null},uRes:{value:new e0(t,e)}}),this.merge=A0(Vn,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new e0(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new k0(0,0,0,0)},uGRes:{value:new e0(t,e)}}),this.comp=A0(On,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new e0(t,e)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:Ct.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:Ct.halo},uFringe:{value:Ct.fringe},uDistort:{value:Ct.distort},uAutoExp:{value:1},uSunUV:{value:new ee},uSunCol:{value:new ge},uFlare:{value:1},uGlare:{value:new ee},uWarm:we.uSkyWarm})}resize(t,e){this.merged.setSize(t,e),this.ldr.setSize(t,e),this.comp.uniforms.uRes.value.set(t,e),this.fxaa.uniforms.uRes.value.set(t,e),this.merge.uniforms.uGRes.value.set(t,e)}setHaze(t,e,a,n){this.merge.uniforms.uHazeCol.value.set(t,e,a,n)}mergeInputs(t,e,a,n,r,s,u,c,i){const l=this.merge.uniforms;l.tDepth.value=u??null,c&&(l.uNear.value=c.near,l.uFar.value=c.far),i&&l.uShaftRes.value.copy(i),l.tColor.value=e,l.tG.value=a,l.tAO.value=n,l.tShaft.value=r,l.tSSR.value=s,l.uAO.value=n?1:0,l.uShaft.value=r?1:0,l.uSSR.value=s?1:0,D0(t,this.merge,this.merged)}finish(t,e,a,n,r){const s=this.comp.uniforms;s.uSunUV.value.copy(r.sunUV),s.uSunCol.value.copy(r.sunCol),s.uFlare.value=r.flare,r.glare?s.uGlare.value.copy(r.glare):s.uGlare.value.set(0,0,0),s.tHdr.value=e,s.tBloom.value=a,s.tExp.value=n,s.tG.value=r.gbuf,s.uEV.value=r.ev,s.uBodycam.value=r.bodycam,s.uSharp.value=r.sharp,s.uGrain.value=r.grain,s.uTime.value=r.time,s.uTone.value=r.tone,s.uAutoExp.value=r.auto?1:0,D0(t,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,D0(t,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const Yn=`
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
}`;class Xn{constructor(){Z(this,"a",R0(1,1));Z(this,"b",R0(1,1));Z(this,"mat");Z(this,"first",1);this.mat=A0(Yn,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new e0(1,1)}})}get texture(){return this.a.texture}render(t,e,a,n,r,s){const u=this.mat.uniforms;u.tColor.value=e,u.tG.value=s,u.tPrev.value=this.a.texture,u.uDt.value=Math.min(r,.1),u.uFirst.value=this.first,u.uSize.value.set(a,n),this.first=0,D0(t,this.mat,this.b);const c=this.a;this.a=this.b,this.b=c}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const Kn=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[4]; uniform vec4 uAirB[4]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${Pt}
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
}`;class Zn{constructor(t,e,a,n){Z(this,"rt");Z(this,"mat");Z(this,"frame",0);Z(this,"invVP",new T0);this.rt=R0(t,e);const r=[0,1,2,3].map(()=>new k0),s=[0,1,2,3].map(()=>new k0);n.slice(0,4).forEach((u,c)=>{r[c].set(u.cx,u.cz,u.halfLen,u.halfWidth),s[c].set(u.ax,u.az,u.density,u.height)}),this.mat=A0(Kn,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new T0},uCam:{value:new ee},uSunDir:{value:new ee},uSunColor:{value:new ge},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:r},uAirB:{value:s}},{STEPS:String(a)})}setSteps(t){this.mat.defines.STEPS=String(t),this.mat.needsUpdate=!0}resize(t,e){this.rt.setSize(t,e)}render(t,e,a,n,r,s){const u=n.shadow.map;if(!u)return!1;const c=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),c.tDepth.value=a,c.tShadow.value=u.texture,c.uShadowMat.value.copy(n.shadow.matrix),c.uCam.value.copy(e.position),c.uSunDir.value.copy(n.position).sub(n.target.position).normalize(),c.uSunColor.value.copy(r),c.uFrame.value=this.frame++%32,c.uTime.value=performance.now()/1e3,c.uNear.value=e.near,c.uFar.value=e.far,c.uGain.value=s,c.uBias.value=Math.abs(n.shadow.bias)*1.5+2e-4,D0(t,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const $n=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${Pt}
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
}`;class Qn{constructor(t,e,a){Z(this,"rt");Z(this,"mat");Z(this,"frame",0);this.rt=R0(t,e),this.mat=A0($n,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new T0},uProjInv:{value:new T0},uFrame:{value:0}},{SSR_STEPS:String(a)})}resize(t,e){this.rt.setSize(t,e)}render(t,e,a,n,r){const s=this.mat.uniforms;s.tColor.value=a,s.tDepth.value=n,s.tG.value=r,s.uProj.value.copy(e.projectionMatrix),s.uProjInv.value.copy(e.projectionMatrixInverse),s.uFrame.value=this.frame++%16,D0(t,this.mat,this.rt)}dispose(){this.rt.dispose()}}const Jn=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class ea{constructor(t,e){Z(this,"renderer");Z(this,"sceneRT");Z(this,"width",2);Z(this,"height",2);Z(this,"preset",Z0.balanced);Z(this,"caps");Z(this,"ao",null);Z(this,"shafts",null);Z(this,"ssr",null);Z(this,"bloom");Z(this,"exposure",new Xn);Z(this,"comp");Z(this,"debugMat",A0(Jn,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));Z(this,"airs",[]);Z(this,"sun",null);Z(this,"sunColor",new ge(1,1,1));Z(this,"shaftGain",1);Z(this,"flare",1);Z(this,"glareWorld",null);Z(this,"glareAmt",0);Z(this,"glareV",new ee);Z(this,"hazeDensity",.03);Z(this,"hazeScale",1.1);Z(this,"preRender",[]);Z(this,"debug",null);Z(this,"fixedExposure",null);Z(this,"viewEV",0);Z(this,"sunUV",new ee);Z(this,"sunTmp",new ee);Z(this,"camera",null);Z(this,"shaftResV",new e0(1,1));this.settings=e;const a=new Z1({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=a,a.toneMapping=$1,a.outputColorSpace=Q1,a.shadowMap.enabled=!0,a.shadowMap.type=J1,a.shadowMap.autoUpdate=!1,a.autoClear=!0,a.setClearColor(0,1);const n=a.getContext(),r=typeof WebGL2RenderingContext<"u"&&n instanceof WebGL2RenderingContext;this.caps={webgl2:r,halfFloat:!!n.getExtension("EXT_color_buffer_half_float")||!!n.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:r?n.getParameter(n.MAX_SAMPLES):0}}setMergeHaze(){const t=we.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,t>0?this.hazeDensity*t:0)}setQuality(t){this.preset=t,this.build()}fit(t,e,a,n=1){let r=t*a,s=e*a;const u=this.preset.maxPixels,c=Math.min(1,Math.sqrt(u/(r*s)))*n;r=Math.max(2,Math.round(r*c)),s=Math.max(2,Math.round(s*c)),!(r===this.width&&s===this.height&&this.sceneRT)&&(this.width=r,this.height=s,this.renderer.setPixelRatio(1),this.renderer.setSize(r,s,!1),this.build())}build(){var i,l,f,h;const t=this.width,e=this.height,a=this.preset,n=Math.min(a.msaa,this.caps.maxSamples);this.caps.msaa=n,(i=this.sceneRT)==null||i.dispose();const r=new en(t,e);r.type=tn,this.sceneRT=new b1(t,e,{type:Xt,format:Do,count:2,samples:n,minFilter:zt,magFilter:zt,depthBuffer:!0,depthTexture:r,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const s=p=>[Math.max(2,Math.round(t*p)),Math.max(2,Math.round(e*p))];if((l=this.ao)==null||l.dispose(),this.ao=null,a.gtao!=="off"){const[p,d]=s(a.gtao==="half"?.5:1);this.ao=new jn(p,d)}(f=this.shafts)==null||f.dispose();const[u,c]=s(a.rayScale);if(this.shafts=new Zn(u,c,a.steps,this.airs),(h=this.ssr)==null||h.dispose(),this.ssr=null,a.ssr!=="off"){const[p,d]=s(a.ssr==="half"?.5:1);this.ssr=new Qn(p,d,a.ssr==="full"?40:28)}this.bloom?this.bloom.resize(t,e):this.bloom=new Un(t,e),this.comp?this.comp.resize(t,e):this.comp=new Hn(t,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(t){this.airs=t,this.sceneRT&&this.build()}render(t,e,a){const n=this.renderer,r=this.settings();for(const h of this.preRender)h(n,t,e);this.camera=e,we.uExpTex.value=this.exposure.texture,n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(t,e);const s=this.sceneRT.depthTexture,u=this.sceneRT.textures[0],c=this.sceneRT.textures[1];let i=null;this.ao&&r.ao&&(this.ao.render(n,e,s,c),i=this.ao.rt.texture);let l=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(n,e,s,this.sun,this.sunColor,this.shaftGain)&&(l=this.shafts.rt.texture);let f=null;this.ssr&&r.reflections&&(this.ssr.render(n,e,u,s,c),f=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,u,c,i,l,f,s,e,this.shaftRes()),this.finishFrom(this.comp.merged.texture,a,r),n.setRenderTarget(null)}finishFrom(t,e,a){const n=this.renderer;if(this.bloom.render(n,t,this.width,this.height),this.exposure.render(n,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const r=this.debugMat.uniforms;let s=t;r.uMode.value=0,this.debug==="ao"&&this.ao?(s=this.ao.rt.texture,r.uMode.value=0):this.debug==="shafts"&&this.shafts?(s=this.shafts.rt.texture,r.uMode.value=2,r.uScale.value=1):this.debug==="g"?(s=this.sceneRT.textures[1],r.uMode.value=2,r.uScale.value=1):this.debug==="depth"?(s=this.sceneRT.depthTexture,r.uMode.value=1):this.debug==="ssr"&&this.ssr?(s=this.ssr.rt.texture,r.uMode.value=2):this.debug==="bloom"?(s=this.bloom.output,r.uMode.value=2,r.uScale.value=1):this.debug==="hdr"&&(s=this.sceneRT.textures[0],r.uMode.value=2,r.uScale.value=.3),r.tSrc.value=s,D0(n,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const r=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),s=r.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new ee(0,0,-1).applyQuaternion(this.camera.quaternion).dot(r)>0&&Math.abs(s.x)<.98&&Math.abs(s.y)<.98&&this.sunUV.set(s.x*.5+.5,s.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const r=this.glareWorld.clone().project(this.camera),s=this.glareWorld.clone().sub(this.camera.position),u=new ee(0,0,-1).applyQuaternion(this.camera.quaternion);s.dot(u)>0&&Math.abs(r.x)<.95&&Math.abs(r.y)<.95&&this.glareV.set(r.x*.5+.5,r.y*.5+.5,this.glareAmt)}this.comp.finish(n,t,this.bloom.output,this.exposure.texture,{glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:a.exposure+this.viewEV,bodycam:a.bodycam,sharp:a.sharpness,grain:a.grain?.019:0,time:e.time,tone:a.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(t,e){const a=this.renderer,n=this.settings();for(const f of this.preRender)f(a,t,e);a.setRenderTarget(this.sceneRT),a.setClearColor(0,1),a.clear(!0,!0,!0),a.render(t,e);const r=this.sceneRT.depthTexture,s=this.sceneRT.textures[0],u=this.sceneRT.textures[1];let c=null;this.ao&&n.ao&&(this.ao.render(a,e,r,u),c=this.ao.rt.texture);let i=null;this.shafts&&n.shafts&&this.sun&&this.shafts.render(a,e,r,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let l=null;return this.ssr&&n.reflections&&(this.ssr.render(a,e,s,r,u),l=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(a,s,u,c,i,l,r,e,this.shaftRes()),this.comp.merged.texture}}const E0=Math.PI/180;function ta(o,t,e){const n=o.getTime()/864e5+24405875e-1-2451545,r=(280.46+.9856474*n)%360,s=(357.528+.9856003*n)%360*E0,u=(r+1.915*Math.sin(s)+.02*Math.sin(2*s))*E0,c=(23.439-4e-7*n)*E0,i=Math.asin(Math.sin(c)*Math.sin(u)),l=Math.atan2(Math.cos(c)*Math.sin(u),Math.cos(u)),h=((280.46061837+360.98564736629*n)%360+e)*E0-l,p=t*E0,d=Math.sin(p)*Math.sin(i)+Math.cos(p)*Math.cos(i)*Math.cos(h),v=Math.asin(d),w=Math.atan2(Math.sin(h),Math.cos(h)*Math.sin(p)-Math.tan(i)*Math.cos(p))+Math.PI;return{elevation:v/E0,azimuth:(w/E0%360+360)%360}}function oa(o){const t=o.elevation*E0,e=o.azimuth*E0;return[Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t)]}function na(o){const t=Math.max(o,1.5),e=1/(Math.sin(t*E0)+.15*Math.pow(t+3.885,-1.253)),n=[.115,.17,.27].map(s=>Math.exp(-s*e)),r=Math.max(...n);return[n[0]/r,n[1]/r,n[2]/r]}const aa={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},rt={el:NaN,az:NaN},W0={el:NaN,az:NaN};function Xo(o){const t=aa[o],e=ta(new Date(t.when),qn,En);t.el!==void 0&&t.az!==void 0&&(e.elevation=t.el,e.azimuth=t.az),o==="golden"&&Number.isFinite(W0.el)&&Number.isFinite(W0.az)&&(e.elevation=W0.el,e.azimuth=W0.az),Number.isFinite(rt.el)&&(e.elevation=rt.el),Number.isFinite(rt.az)&&(e.azimuth=rt.az);const a=oa(e),n=new ee(a[0],a[1],a[2]).normalize(),r=na(o==="golden"?Math.min(e.elevation,we.uSkyWarm.value>0?5.5:8.5):e.elevation),s=new ge(r[0],r[1],r[2]);return we.uSunDir.value.copy(n),we.uSunColor.value.copy(s),we.uSunIntensity.value=t.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),we.uSkyHorizon.value.setRGB(...t.horizon),we.uSkyMid.value.setRGB(...t.mid),we.uSkyZenith.value.setRGB(...t.zenith),we.uSkyGlow.value.setRGB(...t.glow),we.uSkyGround.value.setRGB(...t.ground),{preset:o,sun:e,dir:n,colour:s}}const sa=`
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
}`,ra=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,Ko=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${sa}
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
}`;function Zo(o,t){const e={};o?e.MRT="1":e.ENVCOOL="1",t&&(e.DISC="1",e.MOUNTAINS="1");const a=o?Ko:Ko.replace("layout(location = 1) out highp vec4 gNormal;","");return new qo({vertexShader:ra,fragmentShader:a,defines:e,uniforms:{uSunDir:we.uSunDir,uSunColor:we.uSunColor,uSkyHorizon:we.uSkyHorizon,uSkyMid:we.uSkyMid,uSkyGain:o?we.uSkyGain:{value:1},uExpTex:we.uExpTex,uSkyZenith:we.uSkyZenith,uSkyGlow:we.uSkyGlow,uSkyGround:we.uSkyGround,uSkyWarm:we.uSkyWarm,uDisc:{value:60}},side:sn,depthWrite:!1,depthTest:!1,toneMapped:!1})}class ia{constructor(t){Z(this,"dome");Z(this,"cubeRT");Z(this,"cubeCam");Z(this,"capScene",new Co);Z(this,"pmrem");Z(this,"envRT",null);this.renderer=t;const e=new y1(1,3);this.dome=new Fe(e,Zo(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const a=new Fe(e,Zo(!1,!1));a.frustumCulled=!1,this.capScene.add(a),this.cubeRT=new on(128,{type:Xt,generateMipmaps:!1}),this.cubeCam=new nn(.1,10,this.cubeRT),this.pmrem=new an(t)}refreshEnvironment(t){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,t.environment=e.texture}follow(t){this.dome.position.copy(t.position),this.dome.scale.setScalar(100)}}function ca(){const o=Oo.shadowmap_pars_fragment;if(o.includes("PILOT_PCSS"))return;const t=`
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
float getShadowOrig(`;Oo.shadowmap_pars_fragment=o.replace("float getShadow(",t)}function la(o,t,e,a){const n=a??mt,r=a??Cn,s=new ee((n.x0+n.x1)/2,2,(n.z0+n.z1)/2);o.target.position.copy(s),o.target.updateMatrixWorld();const u=s.clone().addScaledVector(t,200);o.position.copy(u),o.updateMatrixWorld();const c=o.shadow.camera;c.position.copy(u),c.lookAt(s),c.updateMatrixWorld(!0);const i=c.matrixWorldInverse.copy(c.matrixWorld).invert(),l=[n.x0-3,n.x1+3],f=[n.z0-3,n.z1+3];let h=1/0,p=-1/0,d=1/0,v=-1/0;const w=new ee;for(const N of l)for(const R of f)for(const W of[a?-4:-.5,8])w.set(N,W,R).applyMatrix4(i),h=Math.min(h,w.x),p=Math.max(p,w.x),d=Math.min(d,w.y),v=Math.max(v,w.y);let x=1/0,P=-1/0;for(const N of[r.x0,r.x1])for(const R of[r.z0,r.z1])for(const W of[a?-4:-1,14])w.set(N,W,R).applyMatrix4(i),x=Math.min(x,-w.z),P=Math.max(P,-w.z);c.left=h,c.right=p,c.bottom=d,c.top=v,c.near=Math.max(.5,x-5),c.far=P+5,c.updateProjectionMatrix();const S=p-h,z=v-d,A=e/Math.max(S,z),g=Math.min(e,Math.max(256,Math.ceil(S*A/64)*64)),k=Math.min(e,Math.max(256,Math.ceil(z*A/64)*64));o.shadow.mapSize.set(g,k),o.shadow.map&&(o.shadow.map.dispose(),o.shadow.map=null);const T=c.far-c.near,H=Math.max(S,z)/e;return o.shadow.bias=-.05/T,o.shadow.normalBias=H*2.6,o.shadow.radius=1,we.uPcss.value.set(T,H,2*Math.tan(.265*Math.PI/180),14),{range:T,texelM:H}}const $o="villacana-pilot-settings-v2";class Qo{constructor(t={}){Z(this,"value");Z(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem($o)??"{}")}catch{}this.value={...Yo,...e,...t},this.value.quality in Z0||(this.value.quality=Yo.quality)}set(t,e){if(this.value[t]!==e){this.value[t]=e;try{localStorage.setItem($o,JSON.stringify(this.value))}catch{}for(const a of this.listeners)a(this.value,t)}}on(t){this.listeners.push(t)}static defaultQuality(t){return t?"performance":"balanced"}}class Ce{constructor(){Z(this,"pos",[]);Z(this,"nor",[]);Z(this,"uv",[]);Z(this,"idx",[]);Z(this,"seeds",[]);Z(this,"seed",0);Z(this,"extra",{});Z(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(t,e){this.extra[t]||(this.extra[t]=new Array(this.vertexCount*e).fill(0),this.extraSize[t]=e)}vertex(t,e,a,n,r){const s=this.vertexCount;this.pos.push(t[0],t[1],t[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(a,n),this.seeds.push(this.seed);for(const u of Object.keys(this.extra)){const c=this.extraSize[u],i=r&&r[u]?r[u]:new Array(c).fill(0);for(let l=0;l<c;l++)this.extra[u].push(i[l])}return s}tri(t,e,a){this.idx.push(t,e,a)}quad(t,e,a,n,r=0,s=0,u){const c=Jo(t,e,n),i=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),l=Math.hypot(n[0]-t[0],n[1]-t[1],n[2]-t[2]),f=this.vertex(t,c,r,s,u),h=this.vertex(e,c,r+i,s,u),p=this.vertex(a,c,r+i,s+l,u),d=this.vertex(n,c,r,s+l,u);this.tri(f,h,p),this.tri(f,p,d)}quadUV(t,e,a,n,r,s,u,c){const i=Jo(t,e,n),l=this.vertex(t,i,r[0],r[1]),f=this.vertex(e,i,s[0],s[1]),h=this.vertex(a,i,u[0],u[1]),p=this.vertex(n,i,c[0],c[1]);this.tri(l,f,h),this.tri(l,h,p)}box(t,e,a,n,r,s){this.quad([t,e,s],[n,e,s],[n,r,s],[t,r,s],t,e),this.quad([n,e,a],[t,e,a],[t,r,a],[n,r,a],-n,e),this.quad([n,e,s],[n,e,a],[n,r,a],[n,r,s],s,e),this.quad([t,e,a],[t,e,s],[t,r,s],[t,r,a],-a,e),this.quad([t,r,s],[n,r,s],[n,r,a],[t,r,a],t,-s),this.quad([t,e,a],[n,e,a],[n,e,s],[t,e,s],t,a)}obox(t,e,a,n,r,s,u,c){const i=-n,l=a,f=r/2,h=s/2,p=(S,z)=>[t+a*S+i*z,e+n*S+l*z],d=p(-f,-h),v=p(f,-h),w=p(f,h),x=p(-f,h),P=(S,z)=>this.quad([S[0],u,S[1]],[z[0],u,z[1]],[z[0],c,z[1]],[S[0],c,S[1]],0,u);P(v,d),P(w,v),P(x,w),P(d,x),this.quad([d[0],c,d[1]],[x[0],c,x[1]],[w[0],c,w[1]],[v[0],c,v[1]],0,0)}horizontal(t,e,a=!0,n,r=[]){const s=[...t];for(const h of r)s.push(...h);const u=t.map(h=>new e0(h[0],h[1])),c=r.map(h=>h.map(p=>new e0(p[0],p[1]))),i=rn.triangulateShape(u,c),l=a?[0,1,0]:[0,-1,0],f=this.vertexCount;for(const h of s){const p=n?n(h[0],h[1]):[h[0],h[1]];this.vertex([h[0],e,h[1]],l,p[0],p[1])}for(const h of i){const p=s[h[0]],d=s[h[1]],v=s[h[2]];(d[0]-p[0])*(v[1]-p[1])-(d[1]-p[1])*(v[0]-p[0])<0===a?this.tri(f+h[0],f+h[1],f+h[2]):this.tri(f+h[0],f+h[2],f+h[1])}}merge(t){const e=this.vertexCount;this.pos.push(...t.pos),this.nor.push(...t.nor),this.uv.push(...t.uv),this.seeds.push(...t.seeds);for(const a of t.idx)this.idx.push(a+e)}build(){const t=new C0;t.setAttribute("position",new Oe(this.pos,3)),t.setAttribute("normal",new Oe(this.nor,3)),t.setAttribute("uv",new Oe(this.uv,2)),t.setAttribute("aSeed",new Oe(this.seeds,1));for(const e of Object.keys(this.extra))t.setAttribute(e,new Oe(this.extra[e],this.extraSize[e]));return t.setIndex(this.vertexCount>65535?new S1(this.idx,1):new M1(this.idx,1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}}function Jo(o,t,e){const a=t[0]-o[0],n=t[1]-o[1],r=t[2]-o[2],s=e[0]-o[0],u=e[1]-o[1],c=e[2]-o[2];let i=n*c-r*u,l=r*s-a*c,f=a*u-n*s;const h=Math.hypot(i,l,f)||1;return i/=h,l/=h,f/=h,[i,l,f]}const ua=`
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
`,fa=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,ha=`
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
  // White walls across the narrow W1 bed return light into deep shade.
  vec2 wAxis=normalize(vec2(.859,-.512));
  vec2 wRel=vPWorld.xz-vec2(-194.62,82.22);
  float ws=dot(wRel,wAxis);
  float wo=abs(dot(wRel,vec2(-wAxis.y,wAxis.x)));
  float wSky=smoothstep(5.,12.,ws)*(1.-smoothstep(24.,29.,ws));
  wSky*= (1.-smoothstep(1.9,3.,wo))*(1.-smoothstep(2.6,5.4,vPWorld.y));
  iblIrradiance+=vec3(2.9,2.86,2.70)*wSky*uBounce*(1.-.5*uSkyWarm);
  // W2: broad skylight reflected by the white garden walls. Fade before B0.
  vec2 evaRel = vPWorld.xz - vec2(-167.692,120.859);
  float evaS = dot(evaRel,vec2(.855634,-.517582));
  float evaC = dot(evaRel,vec2(.517582,.855634));
  float evaFill = smoothstep(-1.,2.,evaS)*(1.-smoothstep(33.8,35.3,evaS));
  evaFill *= 1.-smoothstep(3.7,5.,abs(evaC));
  iblIrradiance += vec3(1.,.985,.954)*evaFill*(.65+.35*nWorld.y)
    * (1.35+2.9*max(uSunDir.y,0.))*uBounce;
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
`;function Ge(o){const t={color:16777215,roughness:1,metalness:0,...o.params??{}},e=o.physical?new cn({...t,clearcoat:1}):new ln(t);return e.shadowSide=Q0,e.onBeforeCompile=a=>{if(a.uniforms.uTime=we.uTime,a.uniforms.uWind=we.uWind,a.uniforms.uSunDir=we.uSunDir,a.uniforms.uSunColor=we.uSunColor,a.uniforms.uBounce=we.uBounce,a.uniforms.uProbeOn=we.uProbeOn,a.uniforms.uProbeA=we.uProbeA,a.uniforms.uProbeB=we.uProbeB,a.uniforms.uProbeC=we.uProbeC,a.uniforms.uProbeD=we.uProbeD,a.uniforms.uProbeOrigin=we.uProbeOrigin,a.uniforms.uProbeSize=we.uProbeSize,a.uniforms.uPcss=we.uPcss,a.uniforms.uFlash=we.uFlash,a.uniforms.uCoverA=we.uCoverA,a.uniforms.uCoverB=we.uCoverB,a.uniforms.uGroundBounce=we.uGroundBounce,a.uniforms.uSkyWarm=we.uSkyWarm,o.uniforms)for(const r of Object.keys(o.uniforms))a.uniforms[r]=o.uniforms[r];a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${fa}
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
 #endif`);let n=a.fragmentShader;n=n.replace("#include <common>",`#include <common>
${ua}
${o.surface}`),n=n.replace("#include <map_fragment>",`PS ps = pilotSurface(vPWorld, vPUv, normalize(vPNormal));
       #ifdef USE_MAP
         { vec4 mc = texture2D(map, vMapUv); ps.albedo = mix(ps.albedo, mc.rgb, mc.a); }
       #endif
       diffuseColor.rgb = ps.albedo; diffuseColor.a *= ps.alpha;
       ${o.alphaTest?`if (diffuseColor.a < ${o.alphaTest.toFixed(3)}) discard;`:""}`),n=n.replace("#include <roughnessmap_fragment>","float roughnessFactor = ps.rough;"),n=n.replace("#include <metalnessmap_fragment>","float metalnessFactor = ps.metal;"),n=n.replace("#include <normal_fragment_maps>","normal = pilotBump( normal, ps.height, ps.bump );"),n=n.replace("#include <emissivemap_fragment>","totalEmissiveRadiance += ps.emissive;"),n=n.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      { vec3 dn = dFdx(normal); vec3 dm = dFdy(normal); float var = 0.25 * (dot(dn, dn) + dot(dm, dm));
        material.roughness = clamp(sqrt(material.roughness * material.roughness + min(2.0 * var, 0.18)), 0.04, 1.0); }
      #ifdef USE_CLEARCOAT
        { vec3 dn2 = dFdx(normal); vec3 dm2 = dFdy(normal); float var2 = 0.25 * (dot(dn2, dn2) + dot(dm2, dm2));
          float nv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
          float cr = ps.ccRough + 0.08 * pow(1.0 - nv, 4.0);
          material.clearcoat = ps.clear; material.clearcoatRoughness = clamp(sqrt(cr * cr + min(3.0 * var2, 0.25)), 0.03, 1.0); }
      #endif`),n=n.replace("#include <lights_fragment_maps>",ha),n=n.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${o.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${o.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),n=n.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${o.translucency||o.key==="foliagecore"?" + 2.0":""}, ${o.transparent?"0.0":"g_sunVis"});`),a.fragmentShader=n},e.customProgramCacheKey=()=>o.key,e}function t0(o){let t=o>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function nt(o){let t=2166136261;for(let e=0;e<o.length;e++)t^=o.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function D(o,t,e){return t+(e-t)*o()}const Vt=Qe(Wo.axis.origin,Wo.axis.along),J0=(o,t)=>Le(Vt,o,t),vo=(o,t)=>ie(Vt,o,t),q1=30,da=Qe(w0.foot,[w0.toward[0]-w0.foot[0],w0.toward[1]-w0.foot[1]]),E1=o=>ie(da,q1,-o),Kt=J0(...E1(0))[0],lt=[[2,.85],[6.4,.95],[10.1,.57],[11.5,.57],[Kt,.6]];function it(o){for(let t=1;t<lt.length;t++){const[e,a]=lt[t-1],[n,r]=lt[t];if(o<=n)return a+(r-a)*Math.max(0,(o-e)/(n-e))}return .6}function pa(o,t){const[e,a]=J0(o,t);return e>=2&&e<Kt&&Math.abs(a)<1.15?it(e):void 0}function va(o,t){const[e,a]=J0(o,t);return e>=2.2&&e<Kt+.35&&Math.abs(a)<(e<=11.45?.78:.69)}function mo(o,t){const[e,a]=J0(o,t);return e<25.6&&Math.abs(a)<2.3}function ma(o,t){const[e,a]=J0(o,t);return e>14&&e<25.7&&a>0&&a<2.25}function ga(o,t){const[e,a]=J0(o,t);return a>0&&a<1.25&&(Math.abs(e-17.48)<.93&&a>.67||Math.abs(e-22.83)<.86&&a>.54)}function go(o){const t=o.map(e=>e.length);return()=>o.forEach((e,a)=>{e.length=t[a]})}function Ae(o,t,e){const[a,n]=vo(o,t);return new ee(a,e,n)}const p0=o=>[o.x,o.y,o.z];function Ve(o,t,e,a,n=a,r=6){const s=e.clone().sub(t).normalize(),u=s.clone().cross(Math.abs(s.y)>.9?new ee(1,0,0):new ee(0,1,0)).normalize(),c=s.clone().cross(u),i=l=>u.clone().multiplyScalar(Math.cos(l*2*Math.PI/r)).addScaledVector(c,Math.sin(l*2*Math.PI/r));for(let l=0;l<r;l++){const f=i(l),h=i(l+1);if(r>=6&&a>=.01)for(const[p,d,v]of[[t,a,-1],[e,n,1]]){const w=p0(s.clone().multiplyScalar(v)),x=o.vertex(p0(p),w,0,0),P=S=>o.vertex(p0(p.clone().addScaledVector(S,d)),w,S.dot(u)*d,S.dot(c)*d);o.tri(x,P(v>0?f:h),P(v>0?h:f))}o.quad(p0(t.clone().addScaledVector(f,a)),p0(t.clone().addScaledVector(h,a)),p0(e.clone().addScaledVector(h,n)),p0(e.clone().addScaledVector(f,n)))}}const e1=new ee(0,1,0),v0=(o,t,e)=>new ee(t*Math.cos(o),e,t*Math.sin(o));function wa(o,t){const e=t0(3090),a=new Ce,n=t("bark");function r(d,v,w,x,P,S,z,A=2){const g=v0(v+Math.PI/2,1,0),k=v0(v,w,P);a.seed=z;const T=g.clone().multiplyScalar(8e-4);let H=[d.clone().sub(T),d,d.clone().add(T)];for(let N=1;N<=A;N++){const R=N/A,W=d.clone().addScaledVector(k,R).addScaledVector(e1,-S*R*R),re=x*(.035+.965*Math.sin(R*Math.PI)**.64),pe=W.clone().addScaledVector(e1,-.24*re),ce=[pe.clone().addScaledVector(g,-re),W,pe.clone().addScaledVector(g,re)];for(let de=0;de<2;de++)a.quadUV(p0(H[de]),p0(ce[de]),p0(ce[de+1]),p0(H[de+1]),[de/2,(N-1)/A],[de/2,R],[(de+1)/2,R],[(de+1)/2,(N-1)/A]);H=ce}}function s(d,v,w){Ve(n,d,v,.005,.0015,3);const x=e()*.5;for(let P=0;P<11;P++){const S=P*2.4+v.x*.9;r(d.clone().lerp(v,P/10),S,.06+e()*.085,.023+e()*.025,.035+e()*.086,.045+e()*.075,x+.18*e())}if(w&&e()<.34)for(let P=0;P<6;P++)r(v,P*1.047,.044,.03,.055+e()*.029,.025,w)}function u(d,v,w,x,P,S=0){const z=Ae(d,v,w);for(let A=0;A<8;A++){const g=A*2.4+d,k=z.clone().add(v0(g,P*.58,x*(.34+e()*.31)));Ve(n,z,k,.017,.006,5);for(let T=0;T<5;T++){const H=g+T*.91-1.82,N=k.clone().add(v0(H,P*(.34+e()*.45),x*(.08+e()*.35)));s(k,N,S)}}}for(let d=11.82;d<25.6;d+=.245+e()*.1)u(d,-1.245,.678,.48+.22*e(),.235);for(const[d,v,w]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const x=Ae(d,-1.76,.67);for(let P=-2;P<=2;P++){const S=x.clone().lerp(Ae(d+P*.38,-1.68,.69+v),.62),z=Ae(d+P*.43,-1.63+e()*.21,.67+v+e()*.37);Ve(n,x,S,.026,.017),Ve(n,S,z,.018,.009);for(let A=0;A<8;A++){const g=z.clone().lerp(S,e()**2),k=g.clone().add(v0(2.4*A,.19+e()*.24,e()*.45-.12));Ve(n,g,k,.009,.004,4);for(let T=0;T<4;T++)s(k,k.clone().add(v0(T*1.57,.12+e()*.15,e()*.43-.22)),w)}}}for(const d of[19.13,23.93,24.33]){const v=Ae(d,-1.36,1.43+e()*.35);Ve(n,Ae(d+.09,-1.39,.67),v,.038,.023);for(let w=0;w<23;w++)r(v,w*2.4,.3+e()*.25,.058,.26+e()*.48,.14+w*.04,.735,8)}for(const[d,v]of[[18.92,3.74],[19.5,3.24],[20.24,3.12]]){const w=Ae(d,-2.25,v);Ve(t("palmBark"),Ae(d-.19,-2.53,0),w,.17,.099,10);for(let x=0;x<10;x++){const P=x*2.4+d,S=w.clone().add(v0(P,.46,.76-x*.059));Ve(t("palmBark"),w,S,.045,.022),r(S,P,1.18+e()*1.02,.27+e()*.13,1.42-x*.091,.77+e()*.64,.44+e()*.18,14)}}const c=Ae(7.5,-1.83,2.36);Ve(t("palmBark"),Ae(7.26,-1.85,1.37),c,.165,.121,9);for(let d=0;d<17;d++){const v=d*2.4,w=c.clone().add(v0(v,.48,.71-d*.056));Ve(n,c,w,.026,.015);for(let x=-8;x<=8;x++)r(w,v+x*.123,.69-.003*x*x,.047,.75-d*.044,.25+e()*.31,.33+e()*.29,4)}for(let d=6.57;d<8.82;d+=.31)u(d,-1.3,1.38,.19,.24,.81);const i=Ae(11.84,-1.54,1.31);Ve(t("palmBark"),Ae(11.82,-1.54,.684),i,.14,.109,9);for(let d=0;d<19;d++){const v=d*2.4,w=.63+.15*e(),x=.95-.032*d;let P=i;for(let S=1;S<=20;S++){const z=S/20,A=i.clone().add(v0(v,w*z,x*z-.38*z*z));if(Ve(n,P,A,.009,.007,3),S>=3)for(const g of[-1,1])r(A,v+g*1.12,.176*Math.sin(z*2.99),.011,.088,.045,.24);P=A}}for(const d of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])u(d,-1.45,.68,.9+.47*e(),.42,d<13?.81:.91);const l=Ae(13.43,2.26,2.57);Ve(n,Ae(13.75,2.33,0),l,.133,.085,9);const f=[Ae(13.04,2.37,3.15),Ae(13.79,2.13,2.96),Ae(13.39,1.76,3.34)];for(const d of f)Ve(n,l,d,.078,.051,9);for(let d=0;d<13;d++){const v=f[d%3],w=v.clone().add(v0(d*2.4,.23+e()*.23,.04+e()*.2)),x=w.clone().add(v0(d*2.4+.38,.39+e()*.64,.11+e()*.84));Ve(n,v,w,.042,.03),Ve(n,w,x,.03,.013);for(let P=0;P<12;P++){const S=x.clone().add(v0(P*2.4,.52,e()*.83-.31));Ve(n,x,S,.014,.004,4);for(let z=0;z<6;z++)s(S,S.clone().add(v0(z,.28,e()*.55-.26)),0)}}const h=Ge({key:"W1-garden",translucency:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  float t=vPSeed;
  vec3 c=mix(vec3(.033,.105,.018),vec3(.26,.43,.095),t);
  if(t>.7) c=mix(vec3(.034,.11,.047),vec3(.54,.55,.25),smoothstep(.24,.36,abs(uv.x-.5)));
  if(t>.77) c=t>.86?vec3(.59,.026,.16):vec3(.32,.29,.64);
  float vein=1.-smoothstep(.0,.028,abs(uv.x-.5));
  s.albedo=c*(.61+.39*uv.y+.19*vein+.20*vnoise(wp*51.));
  s.trans=.62; s.rough=.62; s.height=.00055*vein;
  return s;
}`});h.side=Q0;const p=new Fe(a.build(),h);p.name="W1-garden",p.castShadow=p.receiveShadow=!0,o.add(p)}const t1=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],xa=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],R1=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],Io=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],_o=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],Lo=xa;function Zt(o){const[t,e,a,n]=Sn(o);return(r,s,u=0)=>{if(r<t-u||r>a+u||s<e-u||s>n+u)return!1;if(_0(r,s,o))return!0;if(u>0){for(let c=0,i=o.length-1;c<o.length;i=c++)if(A1(r,s,...o[i],...o[c])<u)return!0}return!1}}const ba=Zt(Lo),ya=Zt(Io),Sa=Zt(R1),Ma=Zt(_o);function wo(o,t){return Sa(o,t)||Ma(o,t)}function ka(){const o=document.createElement("canvas");o.width=2048,o.height=1024;const t=o.getContext("2d");t.fillStyle="black",t.fillRect(0,0,2048,1024);const e=1024/24;function a(s,u){t.beginPath();for(const[c,i]of s)t.lineTo(c,i);t.closePath(),t.fillStyle=u,t.fill()}function n(s,u){t.strokeStyle=u,t.lineWidth=s,t.stroke()}for(const[s,u,c,i,l]of[[0,-189,8,Lo,R1],[1024,-141,80,Io,_o]]){if(t.save(),t.beginPath(),t.rect(s,0,1024,1024),t.clip(),t.setTransform(e,0,0,e,s-u*e,-c*e),t.lineJoin="round",!s){const f=Uo.surfaces.find(h=>h.id==="north-pool-lawn");a(f.outline,"#004000");for(const h of Uo.surfaces)if(h.finish==="crazy-paving"){h.outline&&a(h.outline,"#400000");for(const p of h.lines??[]){t.beginPath();for(const[d,v]of p)t.lineTo(d,v);n(h.width,"#400000")}}}a(l,"#00ff00"),n(.1,"rgba(0,255,115,0.42)"),a(i,"#ffff00"),n(.055,"#00ff00"),t.globalCompositeOperation="lighter";for(let f=0;f<8;f++)n(.72+f*.03,"#00000e");t.restore()}const r=new Eo(o);return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=zt,r}const[to,o1]=I0.gateway.points,gt=Qe(I0.lane.from,[I0.lane.to[0]-I0.lane.from[0],I0.lane.to[1]-I0.lane.from[1]]),St=Qe(to,[o1[0]-to[0],o1[1]-to[1]]),G1=-Le(St,gt.ox,gt.oz)[1]/(St.cx*gt.ax+St.cz*gt.az),Ye=Qe(ie(gt,G1,0),[St.cx,St.cz]),Xe=Qe(w0.foot,[w0.toward[0]-w0.foot[0],w0.toward[1]-w0.foot[1]]),ze=.6,s0=w0.end,U0=w0.risers,{foot:oo,toward:n1}=K0.steps,$t=Qe(oo,[n1[0]-oo[0],n1[1]-oo[1]]),g0=Qe(kt.axis.origin,kt.axis.along),Fo={id:"elena-south",name:"Calle Elena (south)",pts:[kt.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},L0=Qe(_e.foot,[_e.toward[0]-_e.foot[0],_e.toward[1]-_e.foot[1]]),jo=15.8,ut=[-154.45,99.4],Ot=ie(L0,jo,0),Ue=Qe(ut,[Ot[0]-ut[0],Ot[1]-ut[1]]),f0=Math.hypot(Ot[0]-ut[0],Ot[1]-ut[1]),I1={id:"eva-west",name:"Calle Eva",pts:[Fo.pts[3],_e.foot,ie(L0,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},x0=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[I0.lane.from,I0.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},Fo,{id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],ut],hw:.85,front:2.3,walk:[0,99],kind:2},I1],qe=Qe(h0.frame.origin,h0.frame.along),u0=h0.frame.length,ke=h0.frame.halfWidth,Me=h0.level.rise,Mt=Me+2.65,Nt=.087,Bt=.94,ft=.94,No=h0.doors.map(o=>{const t=Math.max(o.along,h0.level.rampLength+ft+.26+o.width/2),e=o.width/2+.26+ft/2;return{...o,along:t,bays:[t-e,t+e]}});function xo(o,t,e=0){return Math.abs(t)<=ke+Bt-e&&No.some(a=>a.side*t>0&&a.bays.some(n=>Math.abs(n-o)<ft/2-e))}const Et=Y0.points.map(([o,t])=>Le(qe,o,t)),He={a0:u0,a1:(Et[0][0]+Et[1][0])/2,hw:Math.abs(Et[0][1]-Et[1][1])/2},za={a0:-1.6},o0={a0:He.a1,a1:He.a1+5,hw:1.7,path:.95},Be=Qe([-170.75,68.45],[.3,.954]),m0=1.15,a0=7.4,Re=1.45,M0=ze+2.85,bo=[-176.66,20.09],yo=[-128.57,91.95],Pa=-.16,ye={x0:-185,x1:-168.3,z0:10.6,z1:29.4},n0=[{id:"walk-apron",f:qe,a0:za.a0,a1:.02,c0:-ke,c1:ke,kind:1,y:0},{id:"walkway",f:qe,a0:0,a1:u0,c0:-ke,c1:ke,kind:2,y:Me},{id:"walk-court",f:qe,a0:He.a0,a1:He.a1,c0:-He.hw,c1:He.hw,kind:2,y:Me},{id:"miguel",f:Be,a0:0,a1:a0,c0:-Re,c1:Re,kind:2,y:ze},{id:"junction",f:Qe([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:qe,a0:o0.a0,a1:o0.a1-.5,c0:-.95,c1:o0.path,kind:1,y:Me},{id:"miguel-return",f:Ue,a0:-.25,a1:f0,c0:-1.27,c1:1.27,kind:2,y:ze}];function Ta(o,t){if(o<0)return 0;const{rampAcross:e,rampLength:a,risers:n}=h0.level;return t>e[0]?Math.min(1,o/a)*Me:Me*n.filter(r=>o>=r).length/n.length}function Aa(o,t){return o<0?0:o>=_e.end?.5+(ze-.5)*Math.min(1,(o-_e.end)/(jo-_e.end)):t>=_e.across[0]&&t<=_e.across[1]?.5*_e.risers.filter(e=>o>=e).length/_e.risers.length:.5*o/_e.end}function _1(o,t){const e=pa(o,t);if(e!==void 0)return e;const a=kn(o,t);if(a!==void 0)return a;const[n,r]=Le(qe,o,t);if(n>=0&&n<=u0&&Math.abs(r)<=ke)return Ta(n,r);if(xo(n,r))return Me+Nt;if(n>u0&&n<=He.a1&&Math.abs(r)<=He.hw||n>He.a1&&n<=o0.a1+.3&&Math.abs(r)<=o0.hw+.3)return Me;const[s,u]=Le($t,o,t);if(s>=0&&s<=K0.steps.end&&Math.abs(u)<=K0.steps.width/2)return .5*K0.steps.risers.filter(w=>s>=w).length/K0.steps.count;const[c,i]=Le(Xe,o,t);if(c>0&&Math.abs(i)<2.2)return c>=s0?ze:i>=w0.across[0]?ze*U0.filter(w=>c>=w).length/U0.length:ze*c/s0;const[l,f]=Le(L0,o,t);if(l>=0&&l<jo+1.1&&Math.abs(f)<1.1)return Aa(l,f);const[h,p]=Le(Ue,o,t);if(h>-.5&&h<=f0&&Math.abs(p)<1.4)return ze;const[d,v]=Le(Be,o,t);return d>-1&&d<a0+1&&Math.abs(v)<2||V0(x0[4],o,t).d<2?ze:0}function V0(o,t,e){let a={d:1/0,s:0,side:0},n=0;for(let r=0;r+1<o.pts.length;r++){const s=o.pts[r],u=o.pts[r+1],c=u[0]-s[0],i=u[1]-s[1],l=Math.hypot(c,i);let f=((t-s[0])*c+(e-s[1])*i)/(l*l);f=Math.max(0,Math.min(1,f));const h=s[0]+c*f,p=s[1]+i*f,d=Math.hypot(t-h,e-p);d<a.d&&(a={d,s:n+f*l,side:Math.sign(c*(e-s[1])-i*(t-s[0]))}),n+=l}return a}function l0(o,t,e,a=0){const[n,r]=Le(o.f,t,e);return n>=o.a0-a&&n<=o.a1+a&&r>=o.c0-a&&r<=o.c1+a}function P0(o,t,e,a,n){return[ie(o,t,a),ie(o,e,a),ie(o,e,n),ie(o,t,n)]}function Da(o,t){const e=[];for(let a=0;a+1<o.pts.length;a++){const n=o.pts[a],r=o.pts[a+1],s=r[0]-n[0],u=r[1]-n[1],c=Math.hypot(s,u),i=s/c,l=u/c,f=-l*t,h=i*t,p=.02;if(e.push([[n[0]-i*p+f,n[1]-l*p+h],[r[0]+i*p+f,r[1]+l*p+h],[r[0]+i*p-f,r[1]+l*p-h],[n[0]-i*p-f,n[1]-l*p-h]]),a>0){const d=[];for(let v=0;v<16;v++){const w=v/16*Math.PI*2;d.push([n[0]+Math.cos(w)*t,n[1]+Math.sin(w)*t])}e.push(d)}}return e}const Ca=new k0(qe.ox,qe.oz,qe.ax,qe.az),L1=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function a1(o=new ge(1,1,1),t="stucco"){return Ge({key:t,uniforms:{uTint:{value:o},uWalkF:{value:Ca},uStains:we.uStains},surface:L1+`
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
  vec2 westRel=wp.xz-vec2(-194.62,82.22);
  vec2 westDir=normalize(vec2(.859,-.512));
  float ws=dot(westRel,westDir);
  float wo=dot(westRel,vec2(-westDir.y,westDir.x));
  // Include the whole terminal return, otherwise the floor datum jumps
  // halfway along its exposed west face.
  bool returnWall=ws>11.45 && ws<11.76 && ((wo>.78 && wo<3.31) || (wo< -1.85 && wo> -3.16));
  bool planterWall=ws>6.38 && ws<10.12 && wo< -.99 && wo> -2.4;
  bool westWall=returnWall || planterWall || (ws>11.45 && ws<25.66 && wo>.78 && wo<1.92);
  if(westWall) yf=wp.y-(planterWall ? mix(.95,.57,clamp((ws-6.4)/3.7,0.,1.)) : .59);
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
  if(westWall){ foot*=.15; tide*=.12; }
  float footMott = 0.75 + 0.5 * fbm2(q * vec2(4.0, 9.0) + 2.0);
  base = mix(base, base * vec3(0.36, 0.3, 0.22) * footMott, foot * vert);
  base = mix(base, vec3(0.4, 0.3, 0.18), tide * 0.7 * vert);
  // a pale salt bloom just above the tide line: the contrast that makes the damp band read at a distance
  float salt = (1.0 - smoothstep(0.0, 0.035 + tw, abs(yf - tideY - 0.045))) * (0.6 + 0.4 * vnoise2(vec2(q.x * 6.0, 1.0)));
  base = mix(base, vec3(0.96, 0.95, 0.91) * uTint, salt * (westWall?.09:.45) * vert);
  float splash = (1.0 - smoothstep(0.0, 0.12, yf)) * vert;
  base = mix(base, base * vec3(0.55, 0.5, 0.43), splash * (westWall?.27:.7));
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
  // W1: no hard-edged generic sill marks across a solid patio wall.
  if(westWall) {
    float fromCap=(ws<15.42?2.49:6.26)-wp.y;
    drip=run*(1.-smoothstep(0.,.62,fromCap))*.46*vert;
    if(ws<15.42) base*=1.-.21*exp(-abs(fromCap)*8.);
  }
  // streaks running down from the copings and lantern brackets (top of the ground floor)
  float topRun = smoothstep(0.55, 0.85, vnoise2(vec2(q.x * 5.0, 3.0 + vPSeed * 7.0))) * smoothstep(1.4, 2.6, yf) * (1.0 - smoothstep(2.6, 3.2, yf));
  topRun *= 0.5 + 0.5 * vnoise2(vec2(q.x * 9.0, q.y * 1.2));
  if(!westWall) drip = max(drip, topRun * vert);
  base = mix(base, base * vec3(0.5, 0.43, 0.32), drip * 0.95);
  // patches where the limewash has flaked off: crisp-edged, slightly sunken, greyer render beneath
  float flakeN = fbm2(q * 2.4 + vPSeed * 11.0 + 31.0);
  float flake = smoothstep(0.785, 0.8, flakeN) * vert;
  if(westWall) flake*=.27;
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
}`})}function qa(){return Ge({key:"painted",surface:L1+`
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
}`})}const F1=`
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
// Sun-bleached cotto, lime joints and dark pinholes at the lawn (IMG_2342).
vec3 junctionClay(vec2 p, float pitch, out float rough, out float h) {
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id+4.27);
  vec2 local=t.local+id*19.;
  float fine=resolved(.018);
  float grain=(vnoise2(local*137.)-.5)*fine;
  float pits=smoothstep(.80,.94,grain+.5);
  float wear=fbm2(local*9.);
  // Broad worn faces with broken patches of pale slip, as in IMG_2342.
  float wash=smoothstep(.47,.65,wear+grain*.17);
  float dark=smoothstep(.58,.7,1.-wear+.09*grain);
  vec3 clay=mix(vec3(.372,.185,.15),vec3(.56,.288,.202),id);
  clay=mix(clay,vec3(.69,.51,.38),.08+.36*wash);
  clay*=(.8+.4*wear+.18*grain)*(1.-.65*pits-.21*dark);
  float edge=t.edge+.003*grain+.004*(vnoise2(p*47.)-.5);
  float aa=max(.001,g_fw*.55);
  float joint=(1.-smoothstep(.008-aa,.011+aa,edge))*resolved(.052);
  float lip=1.-smoothstep(.009,.022,edge);
  vec3 lime=vec3(.49,.45,.395)*(.75+.37*wear+.58*grain);
  rough=mix(.73+.15*wear,.95,joint);
  h=(.00032*grain-.0007*pits-.0011*lip-.0016*joint)*resolved(.021);
  return mix(clay*(1.-.23*lip),lime,joint);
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
`;function Ea(o){return Ge({key:"ground",physical:!0,uniforms:{...o,uPoolPlan:{value:ka()}},surface:F1+`
uniform vec4 uLaneA[16]; uniform vec4 uLaneB[16];
uniform vec4 uGateway, uEva, uSouth;
uniform vec4 uRectA[8]; uniform vec4 uRectB[8]; uniform vec4 uRectC[8];
uniform vec4 uMatA[4];
uniform sampler2D uPoolPlan;
uniform vec4 uDeck;

vec3 lawn(vec2 p, out float rough, out float h){
  float n = fbm2(p * 0.8);
  float blades = mix(0.3, vnoise2(p * vec2(160.0, 40.0)) * vnoise2(p * vec2(40.0, 170.0)), resolved(0.02));
  float stripe = step(0.5, fract(p.x / 1.4 + 0.08 * sin(p.y * 0.3)));
  vec3 c = mix(vec3(0.08, 0.17, 0.035), vec3(0.16, 0.29, 0.06), n);
  c *= 0.94 + 0.065 * stripe;
  c *= 0.75 + 0.5 * blades;
  float dry = smoothstep(0.37, 0.73, fbm2(p * 0.55 + 6.0) + 0.22 * (blades-0.25));
  c = mix(c, vec3(0.29, 0.235, 0.096), dry * (p.y<32.0 ? 0.7 : 0.32));
  rough = 0.92;
  h = blades * 0.004 + n * 0.002;
  return c;
}
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 p = wp.xz;
  g_fw = pfwidth(p);
  bool middle = p.y > 82.0;
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  vec3 plan = vec3(0.0);
  if (max(abs(local.x-0.5),abs(local.y-0.5)) < 0.5) {
    plan = texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
    if (wp.y < 0.05 && plan.r > 0.5) discard;
  }
  float kind = 0.0; vec2 lp = vec2(0.0); float edgeD = 9.0; float hw = 1.0;
  bool elena = false;
  // One physical paving grid for the northern exterior paths, including
  // the apron and the junction. Rectangle boundaries only select coverage.
  vec2 laneAxis = normalize(uLaneA[1].zw - uLaneA[1].xy);
  vec2 delta = p - uLaneA[1].xy;
  vec2 grid = vec2(dot(delta,laneAxis), dot(delta,vec2(-laneAxis.y,laneAxis.x)));
  float clayEdge = 10.0;
  float apronEdge = 10.0;
  float best = 9.0;
  for (int i = 0; i < 16; i++) {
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
    kind = 4.0;
  }
  vec2 ds = p-uSouth.xy;
  vec2 south = uSouth.zw;
  vec2 sg = vec2(dot(ds,south)-1.0,dot(ds,vec2(-south.y,south.x)));
  // The pergola threshold follows a whole row of clay tiles.
  bool threshold = abs(sg.y)<0.76 && sg.x>29.0 && sg.x<31.5;
  if (p.x > -139.0 && p.x < -118.0 && p.y > 84.0 && p.y < 100.0) {
    if (kind < 0.5) kind = 4.0;
    if (!threshold && kind == 1.0 && p.x < -130.0) kind = 5.0;
  }
  // IMG_2331: limestone forks around a triangular grass island.
  vec2 fork = p-vec2(-136.86,84.98);
  vec2 forkEnd = vec2(6.72,1.31);
  float toFork=length(fork-forkEnd*clamp(dot(fork,forkEnd)/dot(forkEnd,forkEnd),0.0,1.0));
  if(toFork<0.69 && p.y>=84.96 && !threshold) kind=5.0;
  vec2 east = p-vec2(-118.05,84.87);
  vec2 axis = normalize(vec2(62.67,-36.73));
  if(dot(east,axis)>-0.5 && abs(dot(east,vec2(-axis.y,axis.x)))<0.72) {
    kind=1.0;
    grid=vec2(dot(east,axis),dot(east,vec2(-axis.y,axis.x)));
    clayEdge=abs(grid.y)-0.72;
  }
  // Beyond the gate the lane becomes a band of broken limestone in lawn.
  vec2 gDelta = p-uGateway.xy;
  float garden = dot(gDelta,uGateway.zw);
  if (garden < -0.14 && p.y > 9.4 && p.x < -156.0 && p.x > -170.6) {
    float link = length(p-vec2(-165.05,clamp(p.y,9.4,19.0)));
    kind = (clayEdge < 0.36 || link < 0.66 || (p.x > -165.0 && p.y < 16.0)) ? 5.0 : 4.0;
    edgeD = max(0.0,0.36-clayEdge);
  }
  if (!middle && plan.g > 0.12 && kind < 0.5) kind = 4.0;
  if (!middle && plan.r > 0.12 && plan.r < 0.45) kind = 5.0;
  if (plan.g > 0.5) kind = 3.0;
  vec2 riseStart = p-uLaneA[4].xy;
  vec2 uphill = normalize(uLaneA[4].zw-uLaneA[4].xy);
  vec2 verge = vec2(dot(riseStart,uphill),dot(riseStart,vec2(-uphill.y,uphill.x)));
  if(kind==0.0 && verge.x > -0.8 && verge.x < 4.2 && verge.y < -0.7 && verge.y > -3.0) kind=4.0;
  // Same frame as the ramp mesh. Fill the shoulder up to the white return.
  bool foot=verge.x>-.16 && verge.x<3.01 && verge.y> -1.079 && verge.y<.78;
  // The tile apron continues to the planted edge on the east side.
  bool mouth = sg.x>-.35 && sg.x<9.97 && sg.y>-.99 && sg.y<.71;
  bool entry=verge.x> -2.65 && verge.x<0. && verge.y> -1.08 && verge.y<1.02;
  if(foot || mouth || entry) kind=1.;
  vec2 evaAxis = uEva.zw;
  vec2 eve = p-uEva.xy;
  vec2 eva = vec2(dot(eve,evaAxis),dot(eve,vec2(-evaAxis.y,evaAxis.x)));
  bool upperEva = eva.x>=0.0 && eva.x<=16.8 && abs(eva.y)<1.01;
  if(upperEva && kind!=2.0) {
    kind=eva.x<2.6 && eva.y>=0.02 ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,0.19);
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1Axis=normalize(vec2(.859,-.512));
  vec2 w1p=p-vec2(-194.62,82.22);
  vec2 w1=vec2(dot(w1p,w1Axis),dot(w1p,vec2(-w1Axis.y,w1Axis.x)));
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>.84;
  // IMG_2264 / 3094: continue the same four columns past the Miguel
  // jamb to the physical break at the top of the existing Elena ramp.
  bool west=wp.y>.53 && w1.x>1.99 && w1.x<44.14 && w1.y> -1.51 && w1.y<1.15 && !inlaid;
  if(west) kind=1.0;
  float rough = 0.9, h = 0.0, glaze = 0.0;
  vec3 c;
  if (kind > 0.5 && kind < 1.5) {
    // IMG_2201: three full columns and a narrow aggregate margin.
    // The margin ends where the paving widens, with a flush mortar joint.
    edgeD = max(0.0,-clayEdge);
    // Keep the normal south grid beyond the lawn.
    bool branch = abs(sg.y) < 0.76 && sg.x<31.5;
    if (branch && sg.x >= 0.0) grid = sg;
    float pitch = 0.42;
    if(west) {
      bool apron=w1.x<11.50;
      pitch=apron?.40:.36;
      grid=vec2(w1.x-(apron?10.10:11.50),w1.y+(apron?.92:.72)-1.5*pitch);
      edgeD=(apron?1.035:.835)-abs(w1.y);
      apronEdge=1.;
    }
    // IMG_2328 and 2263: the landing turns into Elena without an
    // aggregate cross-strip. Count courses from the two flush lids.
    vec2 seedOffset=vec2(0.);
    vec2 tileP=grid+vec2(0.,1.5*pitch);
    float localFinish=1.-smoothstep(3.,6.,length(verge));
    if(mouth) localFinish=max(localFinish,1.-smoothstep(6.,9.96,sg.x));
    bool incline=foot && verge.x>=0.;
    if(incline) {
      // IMG_2262: two full squares and a cut beside the white divider.
      // The step nosings hide the reset at the start of each new tread.
      pitch=.397;
      float across=verge.y+.965;
      float row=(verge.x-.12)*pitch/.41;
      if(verge.y>=.02) {
        across=verge.y+.176;
        float start=verge.x>=1.45 ? 1.545 : (verge.x>=.92 ? 1.015 : (verge.x>=.4 ? .495 : .11));
        row=verge.x-start;
      }
      tileP=vec2(row,across);
      edgeD=min(min(1.082+verge.y,.793-verge.y),min(verge.x+.008,3.07-verge.x));
      apronEdge=1.;
    } else if(verge.x<0. && verge.x> -5. && verge.y<1.03 && verge.y> -11.1) {
      // Same grout lines on both arms. Ease the surveyed angle difference
      // into the lane, preserving its old grid outside the junction.
      vec2 phase=vec2(.725-verge.y,verge.x+.30)/.36;
      float elbow=smoothstep(.2,2.,sg.x);
      phase=mix(phase,vec2(sg.x+1.725,sg.y-.233)/.36,elbow);
      // Integer cycle offsets align grout with the remote grids. Offset
      // only the legacy shader's seed, never the colour across the elbow.
      bool downLane=sg.x>1.;
      float blend=downLane ? smoothstep(5.,9.96,sg.x) : smoothstep(2.45,5.,-verge.x);
      vec2 origin=downLane ? vec2(-8.,2.) : vec2(91.,27.);
      if(downLane && mouth) tileP=sg+vec2(0.,1.5*pitch);
      seedOffset=origin*pitch;
      tileP=mix(phase*pitch+seedOffset,tileP,blend);
      if(mouth || entry) {
        float approach=min(1.19+verge.y,.84-verge.y);
        // Keep the pebbled margin over the outside grout line.
        float lane=min(sg.y+.955,.67-sg.y);
        edgeD=max(approach,lane);
        apronEdge=1.;
      }
    }
    c=terracottaTile(tileP,pitch,0.,rough,h);
    if(localFinish>0.) {
      float jr,jh;
      vec3 jc=junctionClay(tileP-seedOffset,pitch,jr,jh);
      c=mix(c,jc,localFinish);
      rough=mix(rough,jr,localFinish);
      h=mix(h,jh,localFinish);
      if(foot && abs(verge.x)<.11) edgeD=0.;
    }
    if(west) {
      c*=vec3(.84,.90,.99);
      Tile cell=tileLattice(grid+vec2(0.,1.5*pitch),vec2(pitch),0.);
      float joint=.005+.003*vnoise2(p*27.);
      float mortar=1.-smoothstep(joint,joint+.005+g_fw,cell.edge);
      float scale=fbm2(p*8.+hash21(cell.id)*13.);
      c*=.84+.32*scale;
      bool ramp=w1.x<10.10;
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(abs(w1.x-10.10)<.082 || abs(w1.x-11.50)<.056 || w1.x>44.08 || w1.x<2.10) edgeD=0.;
    }
    float edge = 1.0 - smoothstep(0.115 - g_fw, 0.12 + g_fw, edgeD);
    float border = edge * smoothstep(-0.01,0.025,apronEdge);
    float grit = mix(0.5, vnoise2(p * 165.0),resolved(0.013));
    if(west) {
      float stone=mix(.5,vnoise2(p*96.),resolved(.019));
      grit=.62*stone+.38*grit;
      c=mix(c,vec3(.39,.365,.33)*(.48+1.04*grit),border);
    } else c = mix(c, vec3(0.295,0.282,0.255) * (0.7 + 0.6 * grit),border);
    h = mix(h, (grit - 0.5) * 0.003,border);
    rough = mix(rough - 0.08,0.94,border);
    float damp = (1.0 - smoothstep(0.0, 0.16, edgeD)) * smoothstep(0.35, 0.65, fbm2(p * 1.5));
    c *= 1.0 - 0.3 * damp;
    rough -= 0.25 * damp;
    // IMG_2262/2355 show a single iron channel at the stair foot.
    // Keep its frame and slots on the same surface as the sloping paving.
    if(foot && abs(verge.x)<.074 && verge.y> -1.055 && verge.y<.75) {
      float rib=abs(fract(verge.y/.031)-.5);
      float slot=(1.-smoothstep(.23,.34,rib))*(1.-smoothstep(.048,.057,abs(verge.x)));
      slot=mix(.42,slot,resolved(.04));
      float rim=smoothstep(.056,.061,abs(verge.x))*(1.-smoothstep(.065,.072,abs(verge.x)));
      float seam=1.-smoothstep(.001,.004,abs(fract(verge.y/.465)-.5)*.465);
      c=vec3(.17,.102,.074)*(.68+.55*grit+.65*rim)*(1.-.94*slot)*(1.-.8*seam);
      float stud=length(vec2(abs(verge.x)-.061,mod(verge.y+.2325,.465)-.2325));
      c+=vec3(.16,.135,.1)*(1.-smoothstep(.004,.008,stud))*resolved(.018);
      rough=.74;
      h=-.001-.002*slot;
    }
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
  // The continuous pale apron follows the traced waterline, including
  // the concave corners at the ladder pockets.
  float rim = smoothstep(0.33,0.42,plan.b);
  c = mix(c,vec3(0.81,0.731,0.595)*(0.91+0.15*vnoise2(p*36.0)),rim);
  h = mix(h,0.0008*vnoise2(p*36.0),rim);
  float rimAO = 1.0 - 0.34*plan.b*(1.0-rim);
  c *= rimAO;
  s.ao = min(s.ao,rimAO);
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
}`})}function Ra(o="terracotta"){return Ge({key:o,surface:F1+`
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
}`})}function Ga(){return Ge({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function Ia(){return Ge({key:"roof",surface:`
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
}`})}function Rt(o=new ge(.28,.14,.07),t="timber"){return Ge({key:t,physical:!0,uniforms:{uTone:{value:o}},surface:`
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
}`})}function So(o,t){return Ge({key:t,uniforms:{uIron:{value:o}},surface:`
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
}`})}function _a(){return Ge({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function La(){const o=Ge({key:"awning",surface:`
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
}`});return o.side=Q0,o}function no(o="leaves",t=.55){const e=Ge({key:o,translucency:!0,uniforms:{uLeafRough:{value:t}},vertexBegin:`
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
}`});return e.side=Q0,e}function s1(o=new ge(.2,.15,.11),t="bark"){return Ge({key:t,uniforms:{uBark:{value:o}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function Fa(){return Ge({key:"pot",surface:`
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
}`})}function Ht(o=null,t=new ge(.78,.78,.74),e="ceramic"){return Ge({key:e,physical:!0,params:o?{map:o}:{},uniforms:{uCer:{value:t}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function ja(){return Ge({key:"coping",surface:`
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
}`})}function Na(){return Ge({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function Wa(){return Ge({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function Ua(){return Ge({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function Va(){return Ge({key:"water",physical:!0,surface:`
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
  bool middle = p.y > 82.0;
  float dc = length(p - (middle ? vec2(-128.57,91.95) : vec2(-176.66,20.09)));
  // deep end around the centre of the clover, shallow toward the rim and the north steps
  float depth = 1.78 - 0.88 * smoothstep(0.5, 5.5, dc);
  vec2 fp = p + R.xz / max(-R.y, 0.25) * depth;
  float fw = pfwidth(fp);
  Tile tt = tileLattice(fp, vec2(0.05), 0.0);
  float tres = 1.0 - smoothstep(0.012, 0.03, fw);
  vec3 tile = mix(vec3(0.4, 0.86, 0.88), vec3(0.54, 0.93, 0.94), mix(0.5, hash21(tt.id), tres));
  float gr = (1.0 - smoothstep(0.0015, 0.003 + fw, tt.edge)) * tres;
  tile = mix(tile, vec3(0.86, 0.92, 0.92), gr * 0.25);
  // IMG_2195 shows curved treads in the NE lobe. IMG_2204 shows
  // a straight flight across the north pool's narrow western shoulder.
  vec2 flight = fp - vec2(-179.26,17.59);
  vec2 bend = fp - vec2(-124.56,89.45);
  float run = middle ? 2.14-length(bend) : dot(flight,vec2(0.44,0.898));
  float span = middle ? step(-0.63,bend.x)*step(bend.y,0.17)
                      : 1.0-smoothstep(0.89,0.92,abs(dot(flight,vec2(0.898,-0.44))));
  float steps = span * step(-0.12,run) * step(run,1.14);
  float tread = clamp(floor(run / 0.38),0.0,2.0);
  float nose = 1.0 - smoothstep(0.012,0.032+fw,abs(mod(run+0.19,0.38)-0.19));
  tile = mix(tile,vec3(0.56,0.91,0.95)-nose*vec3(0.43,0.42,0.24),steps);
  depth = mix(depth,0.21+0.23*tread,steps);
  float cs = causticOrganic(fp * 1.6, t, fw * 1.6);
  // turquoise over the shallows, rich teal-blue in the deep: red goes first, then green
  vec3 absorb = exp(-vec3(1.42, 0.42, 0.14) * depth * 1.7);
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
}`})}function Oa(){return Ge({key:"pooltile",physical:!0,surface:`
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
}`})}function r1(o=6){return Ge({key:"lanternglass",uniforms:{uGlow:{value:o}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function Ba(){const o=Ge({key:"lanternpane",transparent:!0,surface:`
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
}`});return o.transparent=!0,o.depthWrite=!1,o.side=Q0,o}function at(o,t){return Ge({key:t,uniforms:{uCloth:{value:o}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function Ha(){return Ge({key:"coir",surface:`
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
}`})}function Ya(){return Ge({key:"soilmound",surface:`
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
}`})}function Xa(o,t){const e=document.createElement("canvas");e.width=1536,e.height=192;const a=e.getContext("2d");a.fillStyle="#151814",a.fillRect(0,0,1536,192),a.fillStyle="#fff4db",a.textAlign="center",a.font="156px serif";const n=new Eo(e);n.colorSpace=k1;const r=Ht(n,new ge(.95,.94,.89),"W1-letters"),s=[],u=[],c=[];let i=13.21,l=0;for(const p of"CALLE DE MIGUEL"){if(p===" "){i-=.09;continue}a.fillText(p,(l+.5)*116,149,88),t("ironBlack",i-.04,i+.04,.97,.991,1.976,2.15);for(const[v,w]of[[0,1],[1,1],[0,0],[1,0]])s.push(...p0(Ae(i+(.5-v)*.079,.968,2.063+(w-.5)*.167))),u.push((l+v)*116/1536,w);const d=l*4;c.push(d,d+2,d+1,d+2,d+3,d+1),i-=.085,l++}const f=new C0;f.setAttribute("position",new Oe(s,3)),f.setAttribute("uv",new Oe(u,2)),f.setAttribute("aSeed",new Oe(new Array(s.length/3).fill(0),1)),f.setIndex(c),f.computeVertexNormals(),r.side=Q0;const h=new Fe(f,r);h.name="W1-sign",h.receiveShadow=!0,o.add(h)}function Ka(o,t,e,a){const n=e("ironBlack"),r=e("ironGreen");function s(i,l,f,h){const p=h/2;t("lanternPane",i-p*.82,i+p*.82,l-p*.82,l+p*.82,f,f+h*1.32);for(const v of[-1,1])for(const w of[-1,1]){const x=Ae(i+v*p*.78,l+w*p*.78,f),P=Ae(i+v*p,l+w*p,f+h*1.35);Ve(n,x,P,.01),Ve(n,P,Ae(i,l,f+h*1.87),.018)}t("ironBlack",i-p*.86,i+p*.86,l-p*.86,l+p*.86,f-.014,f+.014),t("ironBlack",i-p*1.15,i+p*1.15,l-p*1.15,l+p*1.15,f+h*1.31,f+h*1.36);const d=(v,w,x)=>p0(Ae(i+(v===0||v===3?-w:w),l+(v<2?-w:w),f+h*x));for(let v=0;v<4;v++){const w=(v+1)%4;n.quad(d(w,p*1.15,1.36),d(v,p*1.15,1.36),d(v,.018,1.86),d(w,.018,1.86))}Ve(n,Ae(i,l,f+h*1.72),Ae(i,l,f+h*2.07),.035,.012)}function u(i,l,f,h,p){const d=i-f/2,v=i+f/2;t("painted",d-.055,v+.055,l-.19,l+.08,h-.19,h),t("terracotta",d-.05,v+.05,l-.205,l+.12,h,h+.032),t("painted",d-.07,v+.07,l-.18,l+.08,p,p+.085),t("painted",d-.105,v+.105,l-.21,l+.04,p+.085,p+.14);const w=Math.round(f/.109);for(let x=0;x<=w;x++){const P=d+x*f/w;t("ironGreen",P-.009,P+.009,l-.169,l-.15,h+.03,p)}for(const x of[h+.08,h+.48,h+.56,p-.55,p-.47,p-.04]){t("ironGreen",d-.012,v+.012,l-.178,l-.153,x,x+.021);for(const P of[d,v])t("ironGreen",P-.011,P+.011,l-.16,l+.06,x,x+.021)}}a.forEach(({s:i,face:l,width:f,sill:h,head:p},d)=>{if(d)for(const w of[-1,1]){const x=i+w*f*.25;t("timberBench",x-f*.245,x+f*.245,l+.077,l+.122,h,p);for(const P of[-1,1]){const S=x+P*(f*.25-.032);t("timberDark",S-.029,S+.029,l+.047,l+.079,h,p)}for(let P=h+.09;P<p-.05;P+=.055)t("timberDark",x-f*.25+.061,x+f*.25-.061,l+.064,l+.08,P,P+.043)}if(!d){t("timberBench",i-.405,i+.405,l+.092,l+.122,h,p),t("timber",i-.322,i+.322,l+.07,l+.092,h+.092,p-.1),t("timberBench",i-.295,i+.295,l+.062,l+.07,h+.123,p-.128);for(const w of[-1,1]){const x=i+w*.37;t("timberDark",x-.036,x+.036,l+.035,l+.1,h,p)}for(let w=0;w<48;w++){const x=i-.48+w*.02;t("painted",x,x+.02,l-.064,l+.014,h-.15-.045*Math.sin(Math.PI*(w%12)/12),h)}t("terracotta",i-.5,i+.5,l-.052,l+.119,h-.044,h+.011);for(const w of[-1,1]){const x=i+w*(f/2+.055);t("painted",x-.055,x+.055,l-.047,l+.02,h-.14,p+.043)}for(let w=0;w<46;w++){const x=(w-23)*.026,P=2.59+.122*Math.cos(5.1*x);t("stucco",i+x,i+x+.026,.985,1.26,2.46,P),t("painted",i+x,i+x+.026,.804,1.32,P-.006,P+.065),t("coping",i+x,i+x+.026,.846,.99,P-.043,P-.005)}return}t("stucco",i-f/2,i+f/2,l,l+.047,h,h+.49),t("stucco",i-f/2,i+f/2,l,l+.047,p-.23,p),t("terracotta",i-f/2,i+f/2,l-.02,l+.06,h+.49,h+.515),t("stucco",i-f/2-.035,i+f/2+.035,l-.148,l+.005,0,h-.19),t("painted",i-f/2-.05,i+f/2+.05,l-.175,l-.14,0,.756),u(i,l,f,h,p),t("timberDark",i-.48,i+.48,l-.011,l+.025,4.18,5.54),u(i,l,.96,4.18,5.54);const v=i+.99;t("ironBlack",v-.05,v+.05,l-.045,l+.02,2.42,2.86),Ve(n,Ae(v,l,2.56),Ae(v,l-.45,2.56),.017);for(let w=0;w<22;w++){const x=P=>Ae(v,l-.22+.17*Math.cos(P),2.44+.12*Math.sin(P));Ve(n,x(w*.237),x((w+1)*.237),.008)}for(const w of[.093,.303]){const x=P=>Ae(v,l-w+.072*Math.cos(P)*(1-P/10),2.485+.067*Math.sin(P)*(1-P/10));for(let P=0;P<20;P++)Ve(n,x(.3*P),x(.3*(P+1)),.006)}s(v,l-.44,2.565,.225)}),Xa(o,t);for(const[i,l,f]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){t("painted",i,l,f-.032,f,3.52,3.6),t("stucco",i,l,f-.12,1.93,6.23,6.36),t("coping",i,l,f-.19,f-.12,6.29,6.36);const h=Math.ceil((l-i)/.166);for(let p=0;p<h;p++){const d=i+(p+.5)*(l-i)/h;Ve(e("roof"),Ae(d,f-.2,6.39),Ae(d,1.95,6.54),.083,.071,10)}}Ve(e("painted"),Ae(19.63,1.046,.59),Ae(19.63,1.046,6.28),.044);for(const i of[.84,3.48,5.92])t("ironGreen",19.6,19.66,1.05,1.15,i,i+.029),Ve(r,Ae(19.63,1.046,i),Ae(19.63,1.046,i+.029),.05,.05,10);for(let i=0;i<30;i++){const l=-1.93+i*.031,f=2.02+.14*Math.sin(i*Math.PI/30);t("stucco",8.84,9.16,l,l+.031,1.97,f),t("painted",8.8,9.2,l,l+.031,f-.01,f+.042)}t("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),t("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),t("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),t("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),Ve(r,Ae(9.58,-1.88,1.05),Ae(9.58,-1.88,3.58),.057,.034,10),Ve(r,Ae(9.58,-1.88,1.05),Ae(9.58,-1.88,1.37),.14,.07,10),s(9.58,-1.88,3.57,.29);for(let i=0;i<=30;i++){const l=-.905+i*.0314;t("steel",10.046,10.152,l,l+.006,.577,.581)}for(let i=0;i<3;i++)for(let l=0;l<2;l++)t("ironBlack",10.11+i*.06,10.14+i*.06,-1.26+.11*l,-1.17+.11*l,.578,.581);function c(i,l,f,h,p,d){const v=(P,S)=>p0(Ae(P,S,it(P)+d)),w=[v(l,h),v(l,p),v(f,p),v(f,h)];e(i).quad(w[0],w[1],w[2],w[3]);const x=d<=.005?d+.001:d-.0049;for(let P=0;P<4;P++){const S=w[P],z=w[(P+1)%4];e(i).quad([S[0],S[1]-x,S[2]],[z[0],z[1]-x,z[2]],z,S)}}c("ironBlack",8.51,8.89,-.514,-.124,.003),c("pot",8.52,8.88,-.503,-.137,.005);for(let i=0;i<19;i++)c("terracotta",8.535+.018*i,8.539+.018*i,-.49,-.15,.006);c("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[i,l,f,h]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const p=l-h/2,d=l+h/2,v=i-f/2,w=i+f/2;if(c("ironBlack",v,w,p,d,.003),c(i<15?"coping":"ironGreen",v+.012,w-.012,p+.012,d-.012,.005),i>15){for(let x=p+.025;x<d-.018;x+=.016)c("ironBlack",v+.018,w-.018,x,x+.005,.0065);if(i<29)for(let x=v+.025;x<w-.018;x+=.022)c("ironBlack",x,x+.004,p+.018,d-.018,.0075);for(const x of[-.019,.019])c("ironBlack",i-.01,i+.01,l+x-.015,l+x+.015,.009)}else c("ironBlack",i-.013,i+.013,l-.011,l+.011,.007)}}const i1=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function Za(o,t){const e=new O0;e.name="W1";const a=new Map;function n(g){return a.has(g)||a.set(g,new Ce),a.get(g)}const r=(g,k,T)=>{const[H,N]=g===Kt?E1(k):vo(g,k);return[H,T,N]},s=(g,k,T,H,N,R,W)=>{const[re,pe]=vo((k+T)/2,(H+N)/2);R>0&&n(g).quad(r(k,H,R),r(T,H,R),r(T,N,R),r(k,N,R)),n(g).obox(re,pe,Vt.ax,Vt.az,T-k,N-H,R,W)};function u(g,k,T,H=!0){const N=new Fe(k.build(),T);N.name=g,N.receiveShadow=!0,N.castShadow=H,e.add(N)}const c=new Ce;for(let g=1;g<lt.length;g++){const[k,T]=lt[g-1],[H,N]=lt[g],R=g===4?1.12:1.03;c.quad(r(k,-R,T),r(k,R,T),r(H,R,N),r(H,-R,N));for(const W of[-1,1]){if(W<0&&k===10.1)continue;const re=R*W,pe=[r(k,re,0),r(H,re,0),r(H,re,N),r(k,re,T)];W<0&&pe.reverse(),n("stucco").quad(pe[0],pe[1],pe[2],pe[3])}}const i=n("stucco");c.quad(r(10.1,-1.5,.57),r(10.1,-1.03,.57),r(11.5,-1.03,.57),r(11.5,-1.5,.57)),i.quad(r(11.5,-1.5,0),r(10.1,-1.5,0),r(10.1,-1.5,.57),r(11.5,-1.5,.57));function l(g,k,T,H){i.quad(r(g,k,0),r(g,T,0),r(g,T,H),r(g,k,H))}l(2,-1.03,1.03,.85),l(11.5,-1.12,-1.5,.57),l(11.5,1.03,1.12,.57),u("W1-paving",c,t,!1),s("stucco",6.4,10.09,1,1.1,0,.98),s("lawn",6.4,9.99,1.1,2.22,0,.938),s("painted",9.99,10.09,1.1,2.22,0,.98),s("stucco",6.4,9.12,-2.38,-1.01,0,1.05),s("stucco",9.12,10.1,-1.11,-1.01,0,1.055),s("stucco",10,10.1,-2.38,-1.11,0,1.055),s("lawn",9.12,10,-2.38,-1.11,0,1.018),s("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),s("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),s("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),s("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),s("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const g of[-1,1]){const k=g<0?-1.08:.99,T=k+.09,H=n("painted"),N=it(2)+.023,R=it(6.4)+.023;H.quad(r(2,k,N),r(2,T,N),r(6.4,T,R),r(6.4,k,R));for(const[W,re,pe]of[[2,6.4,T],[6.4,2,k]])H.quad(r(W,pe,0),r(re,pe,0),r(re,pe,it(re)+.023),r(W,pe,it(W)+.023));H.quad(r(2,k,0),r(2,T,0),r(2,T,N),r(2,k,N)),H.quad(r(6.4,T,0),r(6.4,k,0),r(6.4,k,R),r(6.4,T,R))}s("ironBlack",10.045,10.155,-.91,.045,.565,.578),s("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),s("stucco",11.5,13.5,-2.11,-1.89,0,2.3),s("stucco",11.5,11.7,-3.12,-2.11,0,2.3),s("soil",11.5,24.95,-1.9,-.94,0,.69),s("painted",11.5,24.95,-.99,-.91,0,.707);const f=n("painted"),h=r(24.95,-.91,.707),p=r(24.95,-.99,.707),d=r(25.78,-.758,.8),v=r(25.78,-.878,.8);f.quad(p,h,d,v),f.quad(h,r(24.95,-.91,0),r(25.78,-.758,0),d),f.quad(p,v,r(25.78,-.878,0),r(24.95,-.99,0));const w=n("soil"),x=r(24.95,-1.9,.69),P=r(24.95,-.94,.69),S=r(25.78,-1.9,.69),z=r(25.78,-.82,.69);w.quad(x,P,z,S),w.quad(x,S,r(25.78,-1.9,0),r(24.95,-1.9,0)),w.quad(P,r(24.95,-.94,0),r(25.78,-.82,0),z),s("soil",25.78,29.65,-1.9,-.82,0,.69),f.quad(r(25.78,-.758,0),r(25.78,-.878,0),v,d),s("painted",11.49,11.6,-1.89,-.99,0,.707),s("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),s("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),s("coping",11.49,11.75,.96,3.31,2.49,2.535),s("coping",11.75,13.652,.96,1.29,2.49,2.535),s("coping",14.848,15.42,.96,1.29,2.49,2.535);function A(g,k,T,H){const{s:N,face:R,width:W,sill:re,head:pe}=i1[g],ce=N-W/2,de=N+W/2,Pe=g===0?1.26:1.91;s("stucco",k,ce,R,Pe,0,H),s("stucco",de,T,R,Pe,0,H),s("stucco",ce,de,R,Pe,0,re),s("stucco",ce,de,R,Pe,pe,H),s("timberDark",ce,de,R+.12,R+.18,re,pe),g&&s("painted",k,T,R-.05,R,0,.81)}A(0,11.52,15.42,2.49),A(1,15.42,19.72,6.26),A(2,19.72,25.65,6.26),s("stucco",11.52,11.72,1.26,3.28,0,2.49),wa(e,n),Ka(e,s,n,i1),e.userData.dispose=()=>{e.removeFromParent(),e.traverse(g=>{var k;g instanceof Fe&&(g.geometry.dispose(),(g.name==="W1-garden"||g.name==="W1-sign")&&((k=g.material.map)==null||k.dispose(),g.material.dispose()))})};for(const[g,k]of a)u("W1-"+g,k,o[g]);return e}function Gt(o,t,e,a){const n=t.map(([r,s,u])=>[r,a??s-e,u]);o.quad(...t),o.quad(n[3],n[2],n[1],n[0]);for(let r=0;r<4;r++){const s=(r+1)%4;o.quad(n[r],n[s],t[s],t[r])}}function Mo(o,t){const e=t.length-1;for(let f=1;f<=e;f++){const h=t[f-1],p=t[f];for(let d=0;d<4;d++){const v=(d+1)%4;o.quad(h[d],h[v],p[v],p[d])}}const[a,n,r,s]=t[0];o.quad(s,r,n,a);const[u,c,i,l]=t[e];o.quad(u,c,i,l)}function $a(o,t,e){const a=t0(2708),n=o(Ge({key:"eva-leaf",params:{side:Q0},translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  float f=vPSeed;
  vec3 col=mix(vec3(.019,.063,.009),vec3(.155,.283,.046),fract(f));
  if(f>1.)col=mix(vec3(.54,.009,.123),vec3(.94,.075,.39),fract(f));
  if(f>2.)col=vec3(.93,.83,.62);
  s.albedo=col*(.65+.37*uv.y+.12*vnoise2(wp.xz*175.));
  s.trans=.32;s.rough=.61;
  s.height=.0005*(1.-smoothstep(.0,.08,abs(uv.x-.5)));
  return s;
}`})),r=o(t.bark),s=new ee(0,1,0),u=g=>g.toArray();function c(g,k,T,H=T*.65){const N=k.clone().sub(g).normalize(),R=N.clone().cross(Math.abs(N.y)>.96?new ee(1,0,0):s).normalize(),W=N.clone().cross(R),re=T>.036?8:3;let pe=g.clone().addScaledVector(R,T),ce=k.clone().addScaledVector(R,H);for(let de=1;de<=re;de++){const Pe=Math.PI*2*de/re,je=R.clone().multiplyScalar(Math.cos(Pe)).addScaledVector(W,Math.sin(Pe)),Se=g.clone().addScaledVector(je,T),Te=k.clone().addScaledVector(je,H);r.quad(u(pe),u(Se),u(Te),u(ce)),T>.024&&(r.quad(u(g),u(Se),u(Se),u(pe)),r.quad(u(k),u(ce),u(ce),u(Te))),pe=Se,ce=Te}}function i(g,k,T,H,N,R=0){if(T<.001)return;const W=Math.cos(k),re=Math.sin(k),pe=g.clone().add(new ee(W*T,H,re*T)),ce=g.clone().lerp(pe,.49);ce.y+=T*.21,n.seed=R+a();for(const de of[-1,1]){const Pe=ce.clone().add(new ee(re*N*de,-N*.38,-W*N*de)),je=g.clone().lerp(pe,.81).add(new ee(re*N*de*.66,T*.08,-W*N*de*.66));n.quadUV(u(g),u(Pe),u(je),u(pe),[.5,0],[.5+de*.5,.48],[.5+de*.33,.81],[.5,1])}}function l(g,k,T,H=0){const N=a()*6;for(let R=0;R<T;R++){const W=k*(.51+.6*a());i(g,N+R*2.4,W,W*(a()*1.9-.96),W*(H?.43:.24),H)}}function f(g,k,T,H,N=0){for(let R=0;R<H*(.55+e*.45);R++){const W=R*2.4,re=T*Math.sqrt(a()),pe=g.clone().add(new ee(Math.cos(W)*re,k*(.5+a()*.51),Math.sin(W)*re));c(g,pe,.009,.003);for(let ce=1;ce<=3;ce++)l(g.clone().lerp(pe,ce/3),.067+T*.13,6);N&&a()<.23&&l(pe,.048,7,N)}}for(const[g,k]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let T=g;T<k;T+=.14)f(new ee(T,Ie(T)+.05,1.31),.24+a()*.092,.111,9);for(let T=g+.51;T<k;T+=1.26+a()*.75)f(new ee(T,Ie(T)+.05,2.1+a()*.49),.4+a()*.48,.31,18,1)}for(const[g,k]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let T=g;T<k;T+=.26)f(new ee(T,g>32?.66:Ie(g)+.26,g>32?-2.067:-1.26),.33+a()*.43,.17,14,a()<.5?2:1);function h(g,k,T,H,N){const R=g.clone().add(new ee(Math.cos(k)*T,T*(.31+a()),Math.sin(k)*T));if(g.x<22?R.z=Math.max(-1.14,R.z):R.z=Math.max(-3.19,Math.min(-2.28,R.z)),N>.035){const W=g.clone().lerp(R,.43);W.y-=.09*T,W.x+=.11*T*Math.sin(k),c(g,W,N,N*.83),c(W,R,N*.83,N*.64)}else c(g,R,N,N*.64);if(H)for(let W=0;W<3;W++)h(R,k+W*2.1+a(),T*.66,H-1,N*.56);else for(let W=0;W<4;W++)l(g.clone().lerp(R,.25*(W+1)),.263,9)}const p=new ee(31.47,.82,-3.05),d=o(t.pot);for(let g=0;g<20;g++){const k=(T,H,N)=>[p.x+Math.cos(T*Math.PI/10)*H,N,p.z+Math.sin(T*Math.PI/10)*H];d.quad(k(g,.18,.82),k(g,.265,1.24),k(g+1,.265,1.24),k(g+1,.18,.82)),d.quad(k(g,.27,1.19),k(g,.27,1.26),k(g+1,.27,1.26),k(g+1,.27,1.19)),o(t.soil).quad(k(g,0,1.24),k(g+1,.27,1.24),k(g+1,.27,1.24),k(g,.27,1.24))}const v=new ee(31.31,2.14,-2.91);c(p,v,.042);for(let g=0;g<8;g++)h(v,g*2.4,.23+.03*g,1,.018);f(new ee(31.47,1.21,-3.05),.32,.21,14);const w=new ee(17.34,.87,-1.31),x=new ee(17.21,2.62,-1.21),P=new ee(17.43,1.63,-1.26),S=[[w,.135],[w.clone().lerp(P,.68),.111],[P,.11],[P.clone().lerp(x,.22),.099],[x,.078]];for(let g=0;g<12;g++){let k=function(T,H){const[N,R]=S[T],W=H*Math.PI/6;return u(N.clone().add(new ee(Math.cos(W)*R,0,Math.sin(W)*R)))};for(let T=1;T<S.length;T++)r.quad(k(T-1,g),k(T,g),k(T,g+1),k(T-1,g+1));r.quad(u(x),k(4,g+1),k(4,g+1),k(4,g))}for(const g of[-1,1]){const k=P.clone().lerp(x,g<0?.39:.68),T=k.clone().add(new ee(g*.24,.32,.055)),H=T.clone().add(new ee(g*.46,.43,.19));c(k,T,.069,.054),c(T,H,.057,.039),h(H,g<0?2.7:.31,.58,2,.039)}for(let g=0;g<12;g++)h(x,g*2.4,.32+a()*.2,2,.028);for(let g=0;g<6;g++)h(x,g*1.04,.73+a()*.36,3,.081);for(let g=0;g<5;g++){const k=new ee(8.97+a()*.77,.83,-2.98+a()*.5),T=k.clone().add(new ee(a()*.48-.24,1.1+a(),a()*.54-.27));c(k,T,.094,.063);for(let H=0;H<9;H++){const N=.5+g*.82+H*Math.PI+.24*a(),R=T.clone().add(new ee(Math.cos(N)*a()*.83,.32+a()*.76,Math.sin(N)*a()*.87));c(T,R,.03,.015);const W=.29+a()*.73,re=.53+a()*.91,pe=.213+a()*.14;n.seed=.18+a()*.77;const ce=Math.cos(N),de=Math.sin(N);for(const Pe of[-1,1]){let je=R,Se=R.clone().add(new ee(de*.005*Pe,0,-ce*.005*Pe));for(let Te=1;Te<=9;Te++){const q=Te/9,oe=pe*Math.pow(Math.sin(Math.PI*q),.56),ve=.24*Math.sin(q*Math.PI),me=R.clone().add(new ee(ce*W*q,re*q+ve,de*W*q)),ae=me.clone().add(new ee(de*oe*Pe,-oe*(.35+.27*Math.sin(q*11+g)),-ce*oe*Pe)),y=(Te-1)/9;if(Te===1||Te===9||(H+3*g+Te*2+Pe)%13!==0)n.quadUV(u(je),u(me),u(ae),u(Se),[.5,y],[.5,q],[.5+.5*Pe,q],[.5+.5*Pe,y]);else{const _=Se.clone().lerp(ae,.8);n.quadUV(u(je),u(me),u(_),u(Se),[.5,y],[.5,q],[.5+.5*Pe,q],[.5+.5*Pe,y])}je=me,Se=ae}}}}function z(g,k,T,H){const N=g.clone().lerp(k,.68);g.x>33&&N.set(34.25,2.86,-2.02),N.x-=.16,c(g,N,.032),c(N,k,.024);for(let R=0;R<6;R++){const W=.28+.12*R,re=g.clone().lerp(N,W),pe=R%2?1:-1,ce=re.clone().add(new ee((.09+a()*.21)*pe,.21+a()*.19,g.z>0?-.06:.06));for(let de=1;de<=3;de++){const Pe=re.clone().lerp(ce,de/4),je=Pe.clone().add(new ee(pe*(.06+.17*a()),a()*.29-.095,(g.z>0?-1:1)*.085));c(Pe,je,.005,.002),l(je,.114,6),H&&R>2&&a()<.42&&l(je,.065,6,H)}c(re,ce,.009),l(ce,.14,9),l(re,.09,6)}for(const R of[-1,1]){let W=k;for(let re=1;re<=12;re++){const pe=k.clone().addScaledVector(T,re*R/12);pe.y+=.13*Math.sin(re*.75)+.16*Math.sin(re*.49+g.x)-.095*a(),c(W,pe,.014);for(let ce=0;ce<6;ce++){const de=pe.clone().add(new ee(a()*.38-.19,a()*.66-.36,a()*.36-.18));c(pe,de,.004),l(de,.134,8),l(pe.clone().lerp(de,.49),.113,5),H&&a()<.71&&l(de,.099,9,H)}W=pe}}}for(const[g,k,T]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1],[27.6,.925,1]])z(new ee(g,Ie(g),k),new ee(g,Ie(g)+2.06,k-.04),new ee(g>27?.81:g===16.63?1.34:g===22?1.02:1.81,0,0),T);z(new ee(28.87,.86,-1.22),new ee(28.68,3.68,-1.19),new ee(1.49,0,0),1),z(new ee(33.73,.66,-2.05),new ee(34.33,2.96,-.89),new ee(0,0,1.32),1),z(new ee(11.27,.77,-5.43),new ee(11.24,2.67,-4.58),new ee(0,0,1.68),1),z(new ee(24.05,.63,1.69),new ee(24.09,2.74,2.16),new ee(0,0,1.23),1);for(let g=32.2;g<34.1;g+=.13){const k=new ee(g,.68,-2.03);for(let T=0;T<13;T++)i(k,T*2.4,.18+a()*.21,.08+a()*.36,.019)}for(let g=16.58;g<20.63;g+=.3){const k=new ee(g,Ie(16.3)+.295,-1.13);for(let T=0;T<9;T++)i(k,T*2.4,.088+a()*.15,.15+a()*.21,.012)}for(const g of[18.52,20.86]){const k=new ee(g,.65,4.1);c(k,k.clone().addScaledVector(s,2.54),.048);for(let T=0;T<10;T++)f(k.clone().addScaledVector(s,.236*T),.36,T>7?.12:.23,13)}const A=new ee(17.86,3.17,3.82);c(new ee(18,.65,3.82),A,.103,.082);for(let g=0;g<14;g++){const k=g*2.4,T=Math.cos(k),H=Math.sin(k);let N=A;for(let R=1;R<=17;R++){const W=R/17,re=A.clone().add(new ee(T*W*1.43,2.37*W-(1.1+g*.128)*W*W,H*W*1.43));c(N,re,.013*(1-W*.8));for(const pe of[-1,1])i(re,k+pe*1.24,.38*Math.sin(Math.PI*W)+.04,-.215*W,.032);N=re}}for(const g of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])f(new ee(g,Ie(16.3)+.28,-1.25),.57+a()*.32,.146,18);for(const g of[5.81,7.19,18.76,20.64])for(let k=0;k<5;k++)f(new ee(g,Ie(g)+.05,1.47+k*.125),.25+a()*.13,.092,7)}function Qa(o,t,e){const a=o.painted,n=o.ironBlack,r=o.timberDark;e(o.ironGreen,33.11,33.44,.203,.41,1.53,1.89),e(n,33.15,33.4,.193,.21,1.76,1.8),e(o.ironGreen,33.09,33.46,.182,.42,1.883,1.92),e(o.brass,33.24,33.29,.193,.21,1.615,1.65),Mo(t(a),Array.from({length:25},(c,i)=>{const l=-5.22+i*.052,f=2.98-.4*(l+4.6)**2;return[[11.72,2.69,l],[11.72,f,l],[11.36,f,l],[11.36,2.69,l]]}));for(let c=0;c<12;c++){const i=-5.074+c*.079;e(r,11.51,11.55,i,i+.075,.805,2.73)}e(o.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const c of[-5.66,-3.39]){e(a,11.65,11.78,c-.63,c+.63,4,5.92),e(r,11.63,11.66,c-.5,c+.5,4.1,5.72);for(let i=0;i<24;i++)e(r,11.592,11.633,c-.48,c+.48,4.11+i*.066,4.161+i*.066);e(a,11.55,11.79,c-.66,c+.66,5.73,5.85)}function s(c,i,l,f,h,p,d){const v=c-l/2,w=c+l/2,x=(z,A,g,k,T,H,N)=>e(z,A,g,i+(p>0?k:-T),i+(p>0?T:-k),f+H,f+N),P=d==="gate";P||x(o.glass,v,w,0,.035,0,h);for(const z of[v-.06,w])x(a,z,z+.06,-.012,P?.11:.122,-.04,h+.065);if(x(a,v-.09,w+.09,0,.11,h,h+.085),x(o.terracotta,v-.08,w+.08,0,.14,-.04,0),d==="grille"){for(let z=v;z<=w;z+=.106)x(n,z,z+.016,.118,.134,0,h);for(const z of[0,.19,h*.53,h-.18,h-.025])x(n,v,w,.104,.126,z,z+.024);for(const z of[v,w-.032])x(n,z,z+.032,.035,.14,0,h);x(r,c-.024,c+.024,.034,.06,0,h);return}const S=Math.ceil(l/.088);for(let z=0;z<S;z++){const A=v+z*l/S;x(z%5===1?o.timberBench:r,A,A+l/S-.003,.034,.063,.01,h)}for(const z of[v,c-.024,w-.048])x(r,z,z+.048,.06,.081,0,h);if(P){for(const z of[.01,h-.13])x(r,v,w,.064,.085,z,z+.112);x(o.brass,w-.14,w-.084,.064,.108,.89,1.04),x(o.steel,w-.22,w-.085,.106,.135,.96,.985)}else for(let z=.07;z<h-.06;z+=.06)x(r,v+.04,w-.04,.061,.09,z,z+.039)}s(12.43,-1.96,.89,.78,2.1,1,"gate"),s(6.5,3.58,.94,.77,1.92,-1,"gate"),s(19.7,4.54,1.54,.65,2,-1,"gate"),s(25.515,1.14,1,.57,2.1,-1,"gate"),s(29.245,1.92,1.05,.87,2.09,-1,"gate"),s(32.49,.61,.83,.57,2.1,-1,"gate");for(const[c,i,l]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])s(c,i,l,1.58,1.55,1,"grille");for(const[c,i,l]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])s(c,i,l,4.19,1.56,1,"shutter");for(const[c,i]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])s(c,i,1.38,4.05,1.63,-1,"shutter");for(const[c,i,l]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])e(a,c,i,l-.22,l+.108,6.18,6.36),e(a,c,i,l-.16,l+.045,6.36,6.47);e(a,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const c of[11.87,12.91])e(r,c,c+.078,-1.8,-1.38,2.89,2.99);e(o.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),e(o.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const c of[29.55,31.97]){e(a,c,c+.17,-1.86,-1.67,.59,3.2);for(const i of[.62,1.55,2.89])e(a,c>31&&i<1?32:c-.03,c+.2,-1.9,-1.64,i,i+.08)}Mo(t(a),Array.from({length:43},(c,i)=>{const l=Math.cos(Math.PI*(1-i/42)),f=30.845+1.155*l,h=3.12-.63*(1-Math.sqrt(1-l*l));return[[f,h,-2.08],[f,3.15,-2.08],[f,3.15,-1.765],[f,h,-1.765]]})),e(o.soil,27.25,27.94,.875,1.035,.82,.961),e(a,27.19,28,.832,.875,.42,.998);for(const c of[27.19,27.94])e(a,c,c+.06,.875,1.035,.42,.998);for(const[c,i]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])e(a,c,i,.947,1.08,.41,.91),e(a,c,i,.932,1.08,.91,.938);e(a,31.41,31.91,-3.501,-3.48,1.04,1.42),e(o.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),e(n,31.95,32.02,-1.88,-1.21,2.95,3.006),e(n,31.85,32.09,-1.46,-1.2,2.86,2.95),e(o.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),e(n,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const c of[31.86,32.056])for(const i of[-1.44,-1.226])e(n,c,c+.02,i,i+.02,2.58,2.89);const u=So(new ge(.19,.082,.054),"eva-oxide");u.name="oxidised-iron";for(let c=0;c<48;c++){let i=function(d,v,w){const x=29.99+Math.cos(d)*v;return[x,Ie(x)+w,-.63+Math.sin(d)*v]},l=function(d,v,w,x){const P=t(u);P.quad(i(f,d,w),i(h,d,w),i(h,v,w),i(f,v,w)),P.quad(i(f,v,x),i(f,v,w),i(h,v,w),i(h,v,x)),d>0&&P.quad(i(h,d,x),i(h,d,w),i(f,d,w),i(f,d,x))};const f=c*Math.PI/24,h=(c+1)*Math.PI/24,p=t(u);p.quad(i(f,0,.003),i(h,.192,.003),i(h,.192,.003),i(f,.192,.003)),p.quad(i(f,.192,-.01),i(f,.192,.003),i(h,.192,.003),i(h,.192,-.01));for(const d of[.033,.073,.113,.146,.181])l(d,d+.008,.007,.003);if(c%3===0){const[d,v,w]=i(f,.166,.003);e(o.steel,d-.005,d+.005,w-.005,w+.005,v-.001,v+.003)}}for(let c=-7;c<=7;c++){const i=29.99+c*.017,l=Math.sqrt(.138**2-(i-29.99)**2);e(u,i-.0025,i+.0025,-.63-l,-.63+l,Ie(i)+.002,Ie(i)+.0055)}for(const[c,i,l]of[[0,9.79,-1.06],[0,5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let f=c;f<i;f+=.54){const h=Math.min(i,f+.54);e(a,f,h,l-.06,l+.06,.21,Ie(f)+.114),e(a,f,h,l-.049,l+.049,Ie(f)+.112,Ie(f)+.124)}for(const c of[.45,26.08]){const i=Ie(c);for(let l=0;l<57;l++)e(u,c-.055,c+.055,-1+l*.035,-.982+l*.035,i-.004,i+.007);for(const l of[c-.066,c+.055])e(u,l,l+.011,-1,1,i-.008,i+.008)}for(const[c,i,l]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const f=Ie(c)+(c<4?.075:.007);e(u,c-l/2,c+l/2,i-l*.42,i+l*.42,f-.03,f),e(u,c-l*.46,c+l*.46,i-l*.38,i+l*.38,f,f+.004);for(let h=-5;h<=5;h++){const p=c+h*l*.075;e(u,p-.004,p+.004,i-l*.34,i+l*.34,f+.004,f+.006)}}for(const[c,i]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const l=Ie(c),f=c===1.8?2.83:.61;if(e(o.ironGreen,c-.065,c+.065,i-.065,i+.065,l,l+f),e(o.lanternPane,c-.11,c+.11,i-.11,i+.11,l+f-.16,l+f+.042),e(n,c-.133,c+.133,i-.133,i+.133,l+f+.04,l+f+.086),f>1){for(let h=0;h<9;h++){const p=.18-.017*h;e(n,c-p,c+p,i-p,i+p,l+f+.086+h*.02,l+f+.106+h*.02)}e(o.steel,c-.16,c+.16,i-.02,i+.086,l+2.28,l+2.39)}}}const Ja=()=>Ge({key:"eva-pressed-clay",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(34.56219,0.);
  float fw=max(.0004,pfwidth(p));
  bool porch=vPSeed>.5&&vPSeed<1.5;
  bool tread=vPSeed>1.5;
  float approach=smoothstep(32.,34.56,uv.x);
  float pitch=(porch||tread)?.225:.43;
  // Match B0's 420 mm grid and phase on the landing (EVA along 3.45 to 2.60).
  if(!porch&&!tread){
    p.x=mix(p.x-.08,(p.x-.09)*(.43/.42),approach);
    p.y=mix(p.y,(p.y+.02)*(.43/.42),approach);
  }
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?.004:mix(.014,.0045,approach);
  float chips=smoothstep(.68,.84,vnoise2(p*39.))*(1.-smoothstep(.004,.019,fw));
  float edge=t.edge+(fine-.5)*.004-.009*chips;
  float clay=smoothstep(joint-.65*fw,joint+.65*fw+.002,edge);
  float lip=smoothstep(.011,.026,edge);
  vec3 col=mix(vec3(.42,.164,.095),vec3(.61,.295,.182),id);
  col*=.79+.37*mottle+.09*fine;
  if(uv.x<5.){
    float crack=abs(p.y-.34*sin(uv.x*2.6)-.056*vnoise2(p*15.)-.11);
    col*=1.-.68*(1.-smoothstep(.001,.003+fw*.42,crack))*(1.-smoothstep(1.3,2.2,uv.x));
  }
  float pits=smoothstep(.78,.91,fine)*(1.-smoothstep(.003,.012,fw));
  float wear=fbm2(p*2.6+4.);
  col=mix(col,vec3(.7,.47,.32),(.14+.28*chips)*(1.-lip));
  col*=1.-.29*smoothstep(.60,.78,fbm2(p*7.+id*8.));
  col*=1.-.48*pits-.28*smoothstep(.61,.79,wear);
  vec3 mortar=vec3(.37,.348,.305)*(.75+fine*.44);
  mortar=mix(mortar,vec3(.17,.14,.11),approach);
  col*=mix(vec3(1.),vec3(.93,.89,.81),approach);
  s.albedo=mix(mortar,col,clay);
  s.height=clay*(.002+.002*lip-.001*pits)+.0007*fine;
  if(porch){
    vec2 q=.1125-abs(t.local);
    float r=max(q.x,q.y);
    if(r<.034){
      float motif=1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
      float blue=max(motif,step(.022,r)*(1.-step(.027,r)));
      s.albedo=mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
    }
  }else if(!tread && abs(uv.y)>.86 && abs(uv.y)<=1.){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),j1=()=>Ge({key:"eva-lime",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n) {
  PS s=newPS();
  vec2 q=abs(n.y)>.8?wp.xz:vec2(dot(wp.xz,vec2(-n.z,n.x)),wp.y);
  float along=dot(wp.xz-vec2(-167.692,120.859),vec2(.855634,-.517582));
  float y=wp.y-(.81-.2*smoothstep(10.,18.,along)-.1*smoothstep(18.,35.,along));
  float grain=vnoise2(q*108.);
  float drag=fbm2(q*vec2(16.,2.4));
  float wash=fbm2(q*2.35);
  float dirt=(1.-smoothstep(.01,.22+drag*.19,y))*step(abs(n.y),.6);
  s.albedo=vec3(.921,.907,.86)*(.934+.091*wash+.042*grain);
  s.albedo*=1.-dirt*(.15+drag*.24);
  s.ao=1.-.48*exp(-max(0.,y)*10.);
  s.height=.0021*wash+.0007*grain+.0008*drag;
  s.rough=.86+.08*wash;
  return s;
}`}),es=()=>Ge({key:"eva-earth",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  float dry=fbm2(wp.xz*3.7);
  float grit=vnoise2(wp.xz*132.);
  float grit2=vnoise2(wp.xz*53.);
  s.albedo=mix(vec3(.056,.028,.016),vec3(.28,.183,.09),dry)*(.49+.82*grit+.2*grit2);
  s.albedo+=.11*smoothstep(.75,.88,grit2);
  s.rough=.965;
  s.height=.004*grit+.008*grit2+.013*dry;
  return s;
}`});function ts(o,t=1){const e=new O0;e.name="W2",e.position.set(Je.ox,0,Je.oz),e.rotation.y=Math.atan2(-Je.az,Je.ax);const a=Ja(),n=j1(),r=es(),s=new Map;function u(S){return s.has(S)||s.set(S,new Ce),s.get(S)}function c(S,z,A,g,k,T,H){u(S).box(z,T,g,A,H,k)}function i(S,z,A,g,k,T=0,H=!1){const N=[z,...vt.filter(W=>W>z&&W<A),A];function R(W,re){return[W,Ie(W)+T,re+(H?i0(W):0)]}for(let W=1;W<N.length;W++){const re=N[W-1],pe=N[W];u(S).quadUV(R(re,g),R(re,k),R(pe,k),R(pe,g),[re,g],[re,k],[pe,k],[pe,g])}}let l=0;for(const S of[.45,26.08])i(a,l,S-.066,-1,1),i(o.ironBlack,S-.066,S+.066,-1,1),l=S+.066;i(a,l,$e,-1,1,0,!0);const f=S=>{const[z,A]=Le(Je,...ie(L0,2.6,-S));return[z,.5,A]};u(a).quadUV([$e,Ie($e),i0($e)-1],[$e,Ie($e),i0($e)+1],f(1.05),f(-1.05),[$e,-1],[$e,1],[$e+.85,1.05],[$e+.85,-1.05]),i(o.lawn,0,9.9,-6,-1,.07);for(const[S,z,A]of[[0,5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])i(r,S,z,1,A,.06);for(const[S,z,A]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){i(a,S,z,1,A);for(const g of[S-.11,z])c(n,g,g+.11,1.1,A,.25,Ie(g)+.115)}i(a,20.78,23.61,-1.5,-1),i(a,11.45,16.3,-1.82,-1),i(a,9.9,11.45,-5.15,-1),c(n,9.79,9.9,-6,-1,.26,Ie(9.9)+.12),i(r,9.9,11.45,-6,-5.15,.06),c(n,9.9,11.45,-5.25,-5.15,.26,.918),i(a,24.24,29.5,1,1.24),c(n,24.32,28.55,1.21,3.24,.3,.67);function h(S,z,A,g,k=2){c(n,S,z,A,g,0,Ie((S+z)/2)+k)}h(2.9,3.12,3.6,10.1);for(const S of[6.5,10.84,15.19])h(S,S+.19,3.71,10.4,1.86);h(2.9,6.025,3.49,3.71),h(6.975,15.19,3.49,3.71),h(15.19,15.41,3.6,4.72),h(15.19,18.9,4.51,4.73),h(20.5,24.25,4.51,4.73),c(o.timber,6.025,6.975,3.58,3.67,.73,2.69),c(o.timber,18.9,20.5,4.54,4.65,.6,2.68),h(11.66,11.86,-6.35,-1.801,5.7),h(11.45,11.69,-6.2,-5.075),h(11.45,11.69,-4.125,-1.78),c(o.timber,11.54,11.64,-5.075,-4.125,.8,2.75),h(11.69,11.92,-3.52,-1.8,5.68),h(12.94,16.3,-3.52,-1.8,5.68),c(o.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),c(n,11.92,12.94,-3.52,-1.8,2.91,6.45),c(o.terracotta,11.92,12.94,-2,-1.77,.56,.78),h(16.3,20.78,-3.51,-1.5,5.65),h(23.61,29.54,-3.51,-1.49,5.72),c(n,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[S,z]of[[16.3,20.78],[23.61,29.54]]){c(o.painted,S,z,-1.5,-1,0,Ie(S)+.29);const g=Ie(S)+.29;c(r,S+.066,z-.066,-1.5+.01,-1.078,g,g+.022),c(n,S,z,-1.078,-.992,g,g+.067);for(const k of[S,z-.066])c(n,k,k+.066,-1.5,-1.078,g,g+.067)}h(29.54,29.68,-3.51,-1.8,5.77),h(32,34.2,-3.51,-2.27,5.77),c(n,29.68,32,-3.51,-1.8,3.13,6.31);function p(S,z,A,g,k,T,H=2){const N=u(o.terracotta),R=[[S,T,A],[S,T,g],[z,T,g],[z,T,A]],W=R.map(([pe,,ce])=>[pe,k,ce]);N.quad(W[3],W[2],W[1],W[0]);for(let pe=0;pe<4;pe++){const ce=(pe+1)%4;N.quad(W[pe],W[ce],R[ce],R[pe])}const re=u(a);re.seed=H,re.quadUV([S,T,A],[S,T,g],[z,T,g],[z,T,A],[S,A],[S,g],[z,g],[z,A]),re.seed=0}p(29.68,32,-3.51,-1.8,.3,.82,1),c(o.painted,29.68,30.82,-1.8,-1.25,.3,.68),c(o.painted,29.68,30.82,-1.8,-1.57,.68,.804),p(29.68,30.82,-1.58,-1.235,.68,.696),p(29.68,30.82,-1.8,-1.56,.804,.82),Gt(u(o.rubber),[[30.82,.82,-1.8],[30.82,Ie(30.82),i0(30.82)-1],[32,Ie(32),i0(32)-1],[32,.82,-1.8]],0,.32);for(const[S,z,A]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const g=(T,H)=>[T,Ie(T),H],k=T=>i0(T)-1;u(a).quadUV(g(S,A),g(S,k(S)),g(z,k(z)),g(z,A),[S,A-i0(S)],[S,-1],[z,-1],[z,A-i0(z)])}function d(S,z,A,g,k,T){const H=(N,R)=>[N,Ie(N)+k,R];Gt(u(T),[H(S,g),H(S,i0(S)-1-A),H(z,i0(z)-1-A),H(z,g)],0,.25)}const v=34.18,w=(S,z)=>[S,Ie(S)+.19,z];d(32.08,v-.08,0,-2.27,.17,n),Gt(u(r),[w(32.08,-2.27),w(32.08,i0(32.08)-1.081),w(v-.08,i0(v-.08)-1.081),w(v-.08,-2.27)],.02);for(const S of[32,v-.08])d(S,S+.08,0,-2.27,.24,n);const x=(S,z)=>[S,Ie(S)+.24,i0(S)-1-z];Gt(u(n),[x(32.08,.081),x(32.08,0),x(v-.08,0),x(v-.08,.081)],.07),d(v,$e,0,-1.96,.17,n),h(34.18,$e,-2.32,-1.91,2.27);const P=$e-32.94;u(n).obox(32.94+P/2,.85,.985,-.1724,P*1.024,1,0,2.78),i(a,29.5,$e,1,1.5,0,!0),h(24.24,25.01,1.04,1.23,2.08),h(26.02,28.65,1.04,1.23,2.08),h(24.24,24.44,1.23,3.43,2.08),h(24.24,28.65,3.14,3.43,5.68),c(o.timberDark,25.01,26.02,1.14,1.24,.5,2.68),Mo(u(o.painted),Array.from({length:31},(S,z)=>{const A=24.82+z*.047,g=2.91-.31*(A-25.5)**2;return[[A,2.66,.98],[A,g,.98],[A,g,1.32],[A,2.66,1.32]]}));for(const S of[24.9,26.02])c(n,S,S+.11,.986,1.31,.32,2.69);for(const[S,z]of[[24.24,24.9],[26.13,28.42]])c(n,S,z,1.006,1.262,2.61,2.716);c(n,24.207,24.47,1.262,3.19,2.61,2.716),h(29.84,32.04,.99,3.43,5.68),c(n,28.65,29.84,1.04,3.42,3.01,6.26),c(o.timberDark,28.65,29.84,1.92,3.42,.45,3.01),c(o.painted,28.65,29.84,.93,1.96,.45,.71),c(o.painted,28.65,29.84,1.22,1.96,.71,.87),c(n,28.42,28.65,1.04,3.43,.42,6.26),c(o.timberDark,32.04,32.94,.61,3.42,.45,2.7),c(n,32.04,32.94,.46,3.42,2.7,6.26),c(o.terracotta,32.04,32.94,.43,.66,.4,.57),c(n,31.91,32.04,.46,1.02,.31,6.26),c(n,32.94,33.05,.44,1.03,.31,6.26),p(28.65,29.84,.918,1.23,.71,.725),p(28.65,29.84,1.216,1.96,.87,.885),Qa(o,u,c),$a(u,o,t);for(const[S,z]of s){const A=new Fe(z.build(),S);A.name=S===a?"W2-clay":S===n?"W2-lime":S===r?"W2-earth":"W2-"+(Object.keys(o).find(g=>o[g]===S)??(S.name||"leaves")),A.castShadow=A.receiveShadow=!0,e.add(A)}return e}const Yt=lo.regions.filter(o=>o.kind==="lawn").map(o=>o.ring),os="elena-south-lawn-west-wall",X0=(o,t)=>Qe(o,[t[0]-o[0],t[1]-o[1]]),Wt=(o,t)=>Math.hypot(t[0]-o[0],t[1]-o[1]);function N0(o){return(t,e,a,n,r,s,u)=>{const[c,i]=ie(o,(e+a)/2,(n+r)/2);t.obox(c,i,o.ax,o.az,Math.abs(a-e),Math.abs(r-n),s,u)}}function ao(o,t,e,a){for(let n=1;n<t.length;n++){const r=t[n-1],s=t[n];N0(X0(r,s))(o,-.012,Wt(r,s)+.012,-e/2,e/2,0,a)}}function so(o,t,e,a,n=!1,r=!1){const s=e/2,u=Math.min(.02,s*.68),c=t.map(([h,p])=>new e0(h,p)),i=[],l=(h,p,d=0)=>{const v=[],w=(x,P,S,z)=>v.push(o.vertex([h.x-p.y*x,P>0?P+d:0,h.y+p.x*x],[-p.y*S,z,p.x*S],x,P));w(-s,0,-1,0);for(const x of[-1,1])for(let P=0;P<=5;P++){const S=(x<0?P:5-P)*Math.PI/10;w(x*(s-u+u*Math.cos(S)),a-u+u*Math.sin(S),x*Math.cos(S),Math.sin(S))}w(s,0,1,0),i.push(v)},f=c.length;c.forEach((h,p)=>{const d=h.clone().sub(c[(p+f-1)%f]).normalize(),v=c[(p+1)%f].clone().sub(h).normalize();if(!n&&(p===0||p===f-1)){if(l(h,p===0?v:d,r&&p===0?ze:0),r&&p===0){const z=Le(Xe,h.x,h.y)[0],A=v.x*Xe.ax+v.y*Xe.az;l(h.clone().addScaledVector(v,(s0-z)/A),v,ze)}return}const w=Math.atan2(d.cross(v),d.dot(v));if(Math.abs(w)<.001){l(h,v);return}const x=s+.006,P=h.clone().addScaledVector(d,-x*Math.tan(Math.abs(w)/2)),S=P.clone().addScaledVector(new e0(-d.y,d.x),Math.sign(w)*x);for(let z=0;z<=10;z++){const A=w*z/10,g=P.clone().rotateAround(S,A),k=r&&p===1?ze*Le(Xe,g.x,g.y)[0]/s0:0;l(g,new e0(Math.cos(d.angle()+A),Math.sin(d.angle()+A)),k)}}),n&&i.push(i[0]);for(let h=1;h<i.length;h++){const p=i[h-1],d=i[h];for(let v=1;v<p.length;v++)o.tri(p[v-1],p[v],d[v]),o.tri(p[v-1],d[v],d[v-1])}if(!n)for(const h of[i[0].slice().reverse(),i[i.length-1]]){const p=h.map(w=>o.pos.slice(w*3,w*3+3)),d=new ee().subVectors(new ee(...p[1]),new ee(...p[0])).cross(new ee().subVectors(new ee(...p[p.length-1]),new ee(...p[0]))).normalize(),v=p.map(w=>o.vertex(w,[d.x,d.y,d.z],0,w[1]));for(let w=2;w<v.length;w++)o.tri(v[0],v[w-1],v[w])}}function ns(o,t,e,a,n){const r=new Ce;for(const G of Yt)r.horizontal(G,.098);const s=new Fe(r.build(),t.lawn);s.name="elena-junction-lawns",s.receiveShadow=!0,e.add(s);const u=new Ce;for(const G of lo.borders){const j=G.id==="cervantes-elena-lawn-1-curb",K=j?[Yt[0][3],...G.points]:G.points;so(u,K,.106,.145,!1,j)}const c=lo.regions.find(G=>G.id==="cervantes-lawn-door-path");o.terra.horizontal(c.ring,.006);for(const G of kt.planters)so(u,G.ring,G.wall,G.height,!0);so(u,[[5.02,.85],[0,.85],[-1.045,.85],[-1.045,1.17]].map(([G,j])=>ie(Xe,G,j)),.14,.235,!1,!0);const l=new Fe(u.build(),t.lawnLime);l.name="elena-lawn-lime",l.receiveShadow=l.castShadow=!0,e.add(l);const f=(G,j,K,le,m)=>{const b=N0(G),E=j-K/2,I=j+K/2,C=Math.sign(m);for(let F=0;F<10;F++){const J=E+K*F/10;b(o.timberDark,J,J+K/10-.004,m,m+C*.033,.07,le)}for(const F of[E-.09,I])b(o.painted,F,F+.09,m,m+C*.085,0,le+.12);b(o.painted,E-.1,I+.1,m,m+C*.12,le,le+.12),b(o.terra,E-.04,I+.04,m,m+C*.2,0,.1),b(o.ironB,I-.17,I-.08,m+C*.03,m+C*.094,1,1.046)};for(const G of uo.walls.filter(j=>j.id.startsWith("elena-south-")))for(let j=1;j<G.points.length;j++){const K=G.points[j-1],le=G.points[j],m=X0(K,le),b=Wt(K,le),E=G.thickness/2,I=N0(m);I(o.painted,0,b,-E,E,0,G.height),I(o.painted,-.025,b+.025,-E-.03,E+.03,G.height,G.height+.065);for(const C of G.doors){const[F]=Le(m,C.at[0],C.at[1]);F>0&&F<b&&f(m,F,C.width,C.height,-E)}for(const C of j0.climbers.filter(F=>F.wall===G.id&&F.segment===j-1)){const F=C.side==="west"?1:-1;n.push({p:ie(m,C.from,F*E),q:ie(m,C.to,F*E),n:[F*m.cx,F*m.cz],top:C.height+.24,base:C.height*.46})}if(G.id===os&&j===1){const C=j0.sign;C.plaques.forEach((F,J)=>{const[U,B]=ie(m,C.from+C.plaqueWidth/2+J*(C.plaqueWidth+C.gap),-E);a.push({x:U,z:B,y:C.y,nx:-m.cx,nz:-m.cz,text:F,w:C.plaqueWidth})})}}for(const G of j0.facade){const j=N0(X0(G.face[0],G.face[1]));for(const K of G.boxes)j(o.painted,K.along[0],K.along[1],-K.out[1],-K.out[0],K.y[0],K.y[1])}const[h,p]=ie(g0,j0.lamp.s,j0.lamp.o);for(const[G,j,K]of[[.14,0,.24],[.063,.24,2.11],[.22,2.11,2.16],[.28,2.45,2.49],[.2,2.49,2.55],[.08,2.55,2.61]])o.ironB.obox(h,p,g0.ax,g0.az,G,G,j,K);o.lantern.obox(h,p,g0.ax,g0.az,.17,.17,2.16,2.45);for(const G of[-.09,.09])for(const j of[-.09,.09]){const[K,le]=ie(g0,j0.lamp.s+G,j0.lamp.o+j);o.ironB.obox(K,le,g0.ax,g0.az,.015,.015,2.16,2.46)}const{wall:d,pergola:v,steps:w}=K0,[x,P]=d.points,S=X0(x,P);ao(o.painted,d.points,d.thickness,d.height),ao(o.painted,d.points,d.thickness+.05,.14),f(S,d.door.along,d.door.width,d.door.height,d.thickness/2);const[z,A]=v.points,g=X0(z,A),k=Wt(z,A),T=N0(g),H=v.depth/2,N=v.width/2;for(const G of[0,k])T(o.ironG,G-N/2,G+N/2,-.05,.05,0,v.height),T(o.ironG,G-N,G+N,-.08,.08,0,.18),T(o.painted,G-N,G+N,-H,H,v.height-.1,v.height+.04);const R=new xt;R.moveTo(-.1,0),R.quadraticCurveTo(k/2,.36,k+.1,0),R.lineTo(k+.1,.13),R.quadraticCurveTo(k/2,.49,-.1,.13),R.closePath();const W=new bt(R,{depth:.094,bevelEnabled:!1,curveSegments:24});W.rotateY(-Math.atan2(g.az,g.ax));for(const G of[-H,0,H-.094]){const j=new Fe(W,t.painted),[K,le]=ie(g,0,G);j.position.set(K,v.height,le),j.castShadow=j.receiveShadow=!0,e.add(j)}for(let G=0;G<=12;G++){const j=G/12,K=v.height+.105+.18*(1-(2*j-1)**2);T(o.timberDark,j*k-.022,j*k+.022,-H-.06,H+.06,K,K+.05)}const re=pt.planter,pe=ko;ao(o.painted,[...pe,pe[0]],re.wall,re.height),o.coir.horizontal(pe,re.height-.025);const ce=N0($t);ce(o.painted,0,w.risers[0],-.41,.41,-.04,.005),w.risers.forEach((G,j)=>{const K=w.risers[j+1]??w.end,le=.5*(j+1)/w.count;ce(o.painted,G,K,-.41,.41,0,le),ce(o.terra,G+.065,K,-.39,.39,le,le+.004)});const de=N0(L0);_e.risers.forEach((G,j)=>{const K=.5*(j+1)/_e.risers.length;de(o.painted,G,_e.risers[j+1]??_e.end,_e.across[0],_e.across[1],0,K-.005),de(o.painted,G-.015,G+.04,_e.across[0],_e.across[1],K-.045,K+.006)});const Pe=G0.gatewayAlong,je=G0.opening/2,Se=.51+G0.height;for(const G of[-1,1]){de(o.painted,Pe-.15,Pe+.15,G*je,G*(je+G0.pierWidth),0,Se);for(let j=0;j<=9;j++){const K=Pe-.95+j*.09;de(o.ironG,K-.01,K+.01,G*.816,G*.842,.54,Se-.08)}for(const j of[.54,.73,1.52,Se-.3,Se-.1])de(o.ironG,Pe-.97,Pe-.12,G*.807,G*.85,j,j+.03)}de(o.painted,Pe-.15,Pe+.15,-je-G0.pierWidth,je+G0.pierWidth,Se,Se+G0.headHeight),de(o.painted,Pe-.2,Pe+.2,-je-.33,je+.33,Se+G0.headHeight,Se+G0.headHeight+.07);const Te=pt.gateway,[q,oe]=Te.points,ve=X0(q,oe),me=N0(ve),ae=X0(pt.lane.from,pt.lane.to),y=-Le(ae,...q)[1]/(ve.ax*ae.cx+ve.az*ae.cz),[_,Y]=Te.opening.map(G=>y+G),X=Te.pier;me(o.painted,0,_,-.125,.125,0,Te.height),me(o.painted,Y,Wt(q,oe),-.125,.125,0,Te.height);for(const G of[_-X.width,Y])me(o.painted,G,G+X.width,-.37/2,X.depth/2,0,X.height);me(o.painted,_,Y,-.125,.125,Te.height,X.height),me(o.painted,_-.46,Y+.46,-.23,.23,X.height,X.height+.1);for(let G=0;G<14;G++)me(o.ironB,Y-.042,Y,.11+G*.106,.126+G*.106,.05,1.95);for(const G of[.05,.88,1.92])me(o.ironB,Y-.046,Y,.11,1.51,G,G+.04)}const ko=[...pt.planter.ring,...K0.cap.ring.slice(1,-1).reverse()];class S0{constructor(t,e,a=!0){Z(this,"mats",[]);Z(this,"cols",[]);this.geo=t,this.mat=e,this.cast=a}add(t,e){this.mats.push(t.clone()),this.cols.push(e.clone())}build(t){if(!this.mats.length)return null;const e=new un(this.geo,this.mat,this.mats.length);for(let a=0;a<this.mats.length;a++)e.setMatrixAt(a,this.mats[a]),e.setColorAt(a,this.cols[a]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=t,e.computeBoundingSphere(),e}}function It(o=.42){const t=[[0,0],[o*.45,.25],[o*.5,.5],[o*.32,.78],[0,1],[-o*.32,.78],[-o*.5,.5],[-o*.45,.25]],e=[],a=[],n=[];for(const[u,c]of t)e.push(u,c,-Math.abs(u)*.35),a.push(u/o+.5,c),n.push(0,0,1);const r=[];for(let u=1;u<t.length-1;u++)r.push(0,u,u+1);const s=new C0;return s.setAttribute("position",new Oe(e,3)),s.setAttribute("normal",new Oe(n,3)),s.setAttribute("uv",new Oe(a,2)),s.setIndex(r),s.computeVertexNormals(),s}function ro(o=.16,t=.5){const e=[[0,0],[o*.5,.12],[o*.48,.45],[o*.28,.78],[0,1],[-o*.28,.78],[-o*.48,.45],[-o*.5,.12]],a=[],n=[];for(const[u,c]of e)a.push(u,c,-Math.abs(u)*t-c*c*.12),n.push(u/o+.5,c);const r=[];for(let u=1;u<e.length-1;u++)r.push(0,u,u+1);const s=new C0;return s.setAttribute("position",new Oe(a,3)),s.setAttribute("uv",new Oe(n,2)),s.setIndex(r),s.computeVertexNormals(),s}function io(o=3){const t=[],e=[],a=[];for(let r=0;r<o;r++){const s=r/o*Math.PI*2,u=t.length/3,c=[[0,0,0]];for(let i=0;i<=6;i++){const l=(i/6-.5)*1.6,f=1-Math.abs(l)*.3,h=s+l*.55;c.push([Math.cos(h)*f,Math.sin(h)*f,.25+Math.abs(l)*.1])}for(const i of c)t.push(i[0],i[2],i[1]),e.push(.5+i[0]*.5,.5+i[1]*.5);for(let i=1;i<c.length-1;i++)a.push(u,u+i,u+i+1)}const n=new C0;return n.setAttribute("position",new Oe(t,3)),n.setAttribute("uv",new Oe(e,2)),n.setIndex(a),n.computeVertexNormals(),n}function as(o=22,t=.75){const e=[],a=[],n=[],s=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),a.push(.45,0,.55,0,.55,.3,.45,.3),n.push(s,s+1,s+2,s,s+2,s+3);for(let c=0;c<o;c++){const i=(c/(o-1)-.5)*Math.PI*1.25,l=Math.sin(i),f=Math.cos(i),h=.028,p=e.length/3,d=w=>-w*w*.18*(.6+Math.abs(i)),v=4;for(let w=0;w<=v;w++){const x=w/v,P=x*t,S=h*(1-x*.6),z=l*P,A=.55+f*P,g=d(x)+Math.abs(l)*.05*x;e.push(z-f*S,A+l*S,g,z+f*S,A-l*S,g-.01),a.push(0,x,1,x)}for(let w=0;w<v;w++){const x=p+w*2;n.push(x,x+1,x+3,x,x+3,x+2)}}const u=new C0;return u.setAttribute("position",new Oe(e,3)),u.setAttribute("uv",new Oe(a,2)),u.setIndex(n),u.computeVertexNormals(),u}function ss(o=2.6,t=34){const e=[],a=[],n=[],r=i=>new ee(0,o*(.42*Math.sin(i*Math.PI*.62)-.3*i*i),-i*o),s=i=>r(Math.min(1,i+.01)).sub(r(Math.max(0,i-.01))).normalize();{const l=e.length/3;for(let f=0;f<=14;f++){const h=f/14,p=r(h),d=.035*(1-h*.8);e.push(p.x-d,p.y+.01,p.z,p.x+d,p.y+.01,p.z),a.push(.45,h,.55,h)}for(let f=0;f<14;f++){const h=l+f*2;n.push(h,h+1,h+3,h,h+3,h+2)}}const u=new ee(0,1,0);for(let i=0;i<t;i++){const l=.1+i/t*.88,f=r(l),h=s(l);for(const p of[-1,1]){const d=(.7*Math.sin(Math.min(1,l*1.05+.08)*Math.PI)+.14)*(.9+.2*((i*7+(p>0?3:0))%5)/5),v=new ee(p*.78,.3-l*.35,0).addScaledVector(h,.5).normalize(),w=e.length/3,x=3;for(let P=0;P<=x;P++){const S=P/x,z=f.clone().addScaledVector(v,d*S).addScaledVector(u,-.22*d*S*S),A=.042*(1-S*.75);e.push(z.x-h.x*A,z.y-h.y*A,z.z-h.z*A,z.x+h.x*A,z.y+h.y*A+.004,z.z+h.z*A),a.push(0,S,1,S)}for(let P=0;P<x;P++){const S=w+P*2;n.push(S,S+1,S+3,S,S+3,S+2)}}}const c=new C0;return c.setAttribute("position",new Oe(e,3)),c.setAttribute("uv",new Oe(a,2)),c.setIndex(n),c.computeVertexNormals(),c}const c1=new T0,l1=new z1,u1=new fn,f1=new ee,h1=new ee;function We(o,t,e,a,n,r,s,u,c){u1.set(n,r,s,"YXZ"),l1.setFromEuler(u1),f1.set(t,e,a),h1.set(u,u,u),c1.compose(f1,l1,h1),o.add(c1,c)}function r0(o,t=0){return t===1?new ge(D(o,.04,.075),D(o,.12,.2),D(o,.03,.055)):t===2?new ge(D(o,.09,.15),D(o,.18,.27),D(o,.045,.08)):new ge(D(o,.05,.11),D(o,.15,.27),D(o,.03,.065))}function _t(o){return new ge(D(o,.55,.78),D(o,.015,.05),D(o,.2,.36))}function rs(o,t,e,a,n=[]){const r=new O0;r.name="foliage";const s=t0(20261212),u=new S0(It(),o.leaves),c=new S0(It(.55),o.leaves),i=new S0(It(.7),o.leaves),l=new S0(io(3),o.bracts),f=new S0(io(5),o.bracts,!1),h=new S0(as(),o.fronds),p=new S0(ss(),o.fronds),d=new S0(ro(.16),o.fronds),v=new S0(ro(.05,.2),o.leaves,!1),w=[],x=[],P=new S0(io(3),o.bracts,!1),S=new S0(It(.5),o.bark,!1),z=new S0(ro(.035,.15),o.leaves,!0),A=t0(4242),g=new Ce,k=[],T=[],H=[],N=[],R=[],W=Math.max(.3,e),re=(m,b,E,I,C,F,J,U,B=k)=>{const O=Math.hypot(I-m,C-b,F-E),ue=new z0(U,J,O,7,1,!0);ue.translate(0,O/2,0);const V=new ee(I-m,C-b,F-E).normalize();ue.applyQuaternion(new z1().setFromUnitVectors(new ee(0,1,0),V)),ue.translate(m,b,E),B.push(ue)},pe=(m,b,E,I,C)=>{const F=new y1(I,I>.3?2:1),J=F.getAttribute("position");for(let U=0;U<J.count;U++){const B=new ee().fromBufferAttribute(J,U),O=1+.055*Math.sin(18*B.x+13*B.y+22*B.z+m);J.setXYZ(U,B.x*O,B.y*O*C,B.z*O)}F.translate(m,b,E),w.push(F)},ce=(m,b,E,I,C,F,J=u,U=.09,B,O=s)=>{pe(m,b,E,I*.94,.85);const ue=Math.round(C*W);for(let V=0;V<ue;V++){const Q=O()*2-1,se=O()*Math.PI*2,te=I*(.79+.14*Math.cbrt(O())),ne=Math.sqrt(1-Q*Q)*Math.cos(se),M=Math.sqrt(1-Q*Q)*Math.sin(se),L=m+ne*te,$=b+Q*te*.85,fe=E+M*te;if(!($<.02))if(B&&O()<B.frac)We(B.sc,L,$,fe,O()*6,O()*6,O()*6,B.size*D(O,.7,1.3),B.col());else{const he=Math.atan2(ne,M);We(J,L,$,fe,Math.acos(Math.max(-1,Math.min(1,Q)))+D(O,-.5,.5),he+D(O,-.6,.6),D(O,-.6,.6),U*D(O,.75,1.25),r0(O,F))}}};for(const m of n)ce(m.x,m.y,m.z,m.r,Math.round(m.n*1.6),1,u,.092,m.flower==="red"?{col:()=>new ge(.72,D(s,.01,.05),.03),frac:.14,sc:f,size:.032}:void 0);const de=t0(2202),[Pe,je]=ie(qe,9.66,-.94);re(Pe,Me,je,Pe,2.43,je,.055,.034);for(let m=0;m<58;m++){const b=D(de,.18,1.95);We(d,Pe,2.43,je,-b,m*2.4,0,D(de,.48,.83),r0(de,2))}for(let m=0;m<16;m++){const[b,E]=ie(qe,D(de,10,12.8),D(de,-1,1));ce(b,D(de,3.12,3.54),E,D(de,.36,.67),280,2,u,.12,void 0,de)}const Se=t0(3164);for(let m=0;m<7;m++){const b=1.45+m*.64,E=-145.1-.5036*b-1.32,I=52.7-.864*b+.77,C=D(Se,.39,.7);re(E,0,I,E,C,I,.095,.073);for(let F=0;F<19;F++)We(h,E,C,I,-D(Se,.2,1.32),2.4*F+m,0,D(Se,.51,.86),r0(Se,2))}for(const m of[-1,1])for(const b of[1.3,2.2,4.7,5.6,6.5,7.4]){const[E,I]=ie(Ye,b,m*.97);for(const C of[-.23,0,.23])for(let F=0;F<32;F++)We(d,E+C*Ye.ax,.313,I+C*Ye.az,-D(Se,.18,1.35),2.4*F,0,D(Se,.25,.49),r0(Se,2).multiplyScalar(F%4?1:2.4))}const Te=Ho.trees[0],[q,oe]=Te.point;re(q,0,oe,q,1.55,oe,.068,.044),ce(q,1.65,oe,.65,820,1,u,.08),N.push({x:q,z:oe,r:.14});const ve=()=>go([...[u,c,i,l,f,h,p,d,v,P,S,z].flatMap(m=>[m.mats,m.cols]),N,R,w,x,k,T,H,g.idx]),me=t.beds;for(let m=0;m<me.length;m++){const b=me[m];if(b.width<.3)continue;const[E,I]=Le(g0,b.x,b.z),C=E>.7&&E<2.2&&I<0&&I>-1.55,F=b.lane==="cervantes"&&(C||mo(b.x,b.z))?ve():void 0,J=me[m-1];J&&J.lane===b.lane&&Math.hypot(J.x-b.x,J.z-b.z)<.9;const U=Math.floor(b.s/6.5)+(b.nx>0?100:0),B=t0(U*7919+b.lane.length*31)(),O=b.width;{const ue=Math.min(.42,O*.55),V=[new ge(.85,.8,.72),new ge(.75,.22,.42),new ge(.45,.3,.75),new ge(.9,.55,.08)][Math.floor(t0(U*31+7)()*4)];O>.8&&m%3===1&&ce(b.x,.45,b.z,Math.min(.5,O*.4),180,0,u,.08),ce(b.x,.18,b.z,ue,150,0,u,.07,{col:()=>V.clone().multiplyScalar(D(s,.8,1.1)),frac:.16,sc:f,size:.026})}{const ue=b.lane==="garden"?Me:0,V=-b.nz,Q=b.nx;if(m%2===0&&O>.35){const te=new ho(1,12,6,0,Math.PI*2,0,Math.PI/2);te.scale(Math.min(.6,O*.6),.2+.06*A(),.45),te.rotateY(Math.atan2(b.nx,b.nz)),te.translate(b.x,ue+.08,b.z),x.push(te);const ne=t0(m*977+U)();if(ne<.5){const M=Math.min(.62,O*.5)*D(A,.85,1.15);ce(b.x,ue+.14+M*.75,b.z,M,560,0,u,.095,A()<.35?{col:()=>new ge(.9,.86,.8),frac:.06,sc:f,size:.02}:void 0,A)}else if(ne<.72){const M=ne>.56,L=Math.round(120*W);for(let $=0;$<L;$++){const fe=A()*Math.PI*2,he=Math.sqrt(A())*Math.min(.32,O*.4),De=b.x+Math.cos(fe)*he,xe=b.z+Math.sin(fe)*he,Ne=D(A,.5,.9)*(1-he*.8),Ze=new ge(D(A,.12,.2),D(A,.2,.28),D(A,.12,.18));We(z,De,ue+.1,xe,D(A,-.35,.35)+(he>.2?.2:0),A()*6.3,D(A,-.3,.3),Ne,Ze),M&&A()<.45&&We(f,De+D(A,-.03,.03),ue+.1+Ne*.95,xe+D(A,-.03,.03),A()*6,A()*6,A()*6,.022,new ge(D(A,.32,.42),D(A,.2,.26),D(A,.62,.78)))}}else{for(let L=0;L<16;L++){const $=L/16*Math.PI*2+A()*.3,fe=L<5?D(A,.15,.4):D(A,.6,1.15),he=new ge(D(A,.17,.22),D(A,.26,.32),D(A,.22,.27));We(d,b.x,ue+.16,b.z,-fe,$,0,D(A,.75,1),he)}N.push({x:b.x,z:b.z,r:.3})}}const se=Math.round(D(A,2,6)*W);for(let te=0;te<se;te++){const ne=O/2+.16+Math.pow(A(),2)*.4,M=D(A,-.35,.35),L=b.x-b.nx*ne+V*M,$=b.z-b.nz*ne+Q*M;A()<.7?We(P,L,ue+.004,$,-Math.PI/2+D(A,-.2,.2),A()*6.3,0,D(A,.025,.04),_t(A)):We(S,L,ue+.006,$,-Math.PI/2+D(A,-.25,.25),A()*6.3,0,D(A,.05,.08),new ge(D(A,.45,.6),D(A,.3,.4),D(A,.12,.18)))}}if(B<.2){const ue=.75+.35*t0(U*13)(),V=new yt(.62,ue,Math.min(O,.95)*.9);V.lookAt(new ee(b.nx,0,b.nz)),V.translate(b.x,ue/2,b.z),w.push(V);const Q=340;for(let se=0;se<Q*W;se++){const te=s(),ne=D(s,-.3,.3),M=Math.min(O,.95)*.45,L=te<.35?D(s,-M,M):(te<.7?-1:1)*(M-.002),$=b.x-b.nz*ne+b.nx*L,fe=b.z+b.nx*ne+b.nz*L,he=te<.35?ue-.002:D(s,.05,ue);We(c,$,he,fe,D(s,-1.5,1.5),s()*6.3,D(s,-1,1),.065*D(s,.8,1.2),r0(s,1))}}else if(B<.62){if(m%2===0){const ue=Math.min(.55,O*.55),V=B<.52;ce(b.x,ue*.95,b.z,ue,160,0,u,.07,V?{col:()=>new ge(D(s,.3,.4),D(s,.45,.55),D(s,.75,.9)),frac:.22,sc:f,size:.018}:{col:()=>new ge(.75,D(s,.02,.06),.04),frac:.08,sc:f,size:.025})}}else if(B<.8){if(m%2===0){const ue=Math.round(16*W);for(let V=0;V<ue;V++){const Q=s()*Math.PI*2,se=D(s,.3,1.1);We(i,b.x+D(s,-.2,.2),D(s,.05,.3),b.z+D(s,-.2,.2),-se,Q,0,D(s,.22,.38),r0(s,0))}}}else if(B<.88&&m%6===0&&O>.6){for(let ue=0;ue<3;ue++){const V=ue/3*Math.PI*2+s(),Q=D(s,.38,.5);ce(b.x+Math.cos(V)*.22,Q*.95+D(s,0,.25),b.z+Math.sin(V)*.22,Q,200,0,u,.075,{col:()=>new ge(.9,.86,.78),frac:.05,sc:f,size:.02})}N.push({x:b.x,z:b.z,r:.35})}else ce(b.x,.18,b.z,.3,90,0,u,.07);F==null||F()}{((I,C,F,J,U)=>{for(let B=0;B<U*W;B++){const O=A()*C,V=(A()<.5?-1:1)*(F-.03-Math.pow(A(),3)*.4),Q=I.ox+I.ax*O+I.cx*V,se=I.oz+I.az*O+I.cz*V;A()<.62?We(P,Q,J+.006,se,-Math.PI/2+D(A,-.45,.45),A()*6.3,D(A,-.3,.3),D(A,.04,.065),_t(A).multiplyScalar(D(A,.85,1.25))):We(S,Q,J+.012,se,-Math.PI/2+D(A,-.6,.6),A()*6.3,D(A,-.6,.6),D(A,.07,.11),new ge(D(A,.42,.58),D(A,.28,.38),D(A,.1,.16)))}})(Be,a0,Re,ze,64);const b=t0(60613);((I,C,F,J,U,B)=>{for(let O=0;O<B;O++){const ue=D(b,C,F),Q=(O%2===0?-1:1)*(J-D(b,.28,.8)),se=Math.round(D(b,7,15));for(let te=0;te<se;te++){const ne=Math.pow(b(),.7)*D(b,.16,.32),M=b()*Math.PI*2,L=ue+Math.cos(M)*ne*1.6,$=Math.max(-J+.22,Math.min(J-.22,Q+Math.sin(M)*ne)),fe=I.ox+I.ax*L+I.cx*$,he=I.oz+I.az*L+I.cz*$;if(b()<.72)We(P,fe,U+.006+te*4e-4,he,-Math.PI/2+D(b,-.3,.3),b()*6.3,D(b,-.25,.25),D(b,.075,.11),_t(b).multiplyScalar(D(b,1,1.3)));else{const xe=b()<.5?new ge(D(b,.5,.62),D(b,.33,.42),D(b,.1,.15)):new ge(D(b,.32,.42),D(b,.2,.26),D(b,.08,.12));We(S,fe,U+.02,he,-Math.PI/2+D(b,-.7,.7),b()*6.3,D(b,-.9,.9),D(b,.11,.16),xe)}}}})(Be,1,a0-.3,Re,ze,3)}for(const m of t.climbers){const b=m.q[0]-m.p[0],E=m.q[1]-m.p[1],I=Math.hypot(b,E);if(I<1)continue;const C=b/I,F=E/I,[J,U]=J0(...m.p),B=J>8&&J<26.1&&Math.abs(U)<2.3?ve():void 0,O=Math.max(1,Math.floor(I/3.2));for(let ue=0;ue<O;ue++){if(s()>.8&&m.base===void 0)continue;const V=(ue+.5)*(I/O)+(m.base===void 0?D(s,-.6,.6):0),Q=m.base===void 0?D(s,1.4,2.6):I,se=m.p[0]+C*(m.stemAt??V)+m.n[0]*.12,te=m.p[1]+F*(m.stemAt??V)+m.n[1]*.12;if(a(se,te,.05))continue;const ne=0;re(se-m.n[0]*.06,ne,te-m.n[1]*.06,se-m.n[0]*.04,m.top*.7,te-m.n[1]*.04,.045,.028);for(let L=0;L<2;L++){const $=D(s,-.5,.5);s(),re(se-m.n[0]*.04,m.top*.45,te-m.n[1]*.04,se+C*$-m.n[0]*.03,m.top-D(s,.3,.6),te+F*$-m.n[1]*.03,.018,.01)}const M=Math.round(Q*62*W);for(let L=0;L<M;L++){const $=D(s,-.5,.5)*Q,fe=Math.pow(s(),.7),he=m.top+.2-fe*(m.base===void 0?Math.min(2.4,m.top*.85):m.top-m.base)*(.55+.45*Math.cos($*1.4));if(he<.25)continue;const De=.08+D(s,0,.3)*(1-fe*.6)+(he>m.top-.25?D(s,-.35,.05):0),xe=D(s,.14,.26),Ne=s(),Ze=Math.round(D(s,14,26)),Ke=_t(s);Ne<.25&&Ke.setRGB(D(s,.42,.55),D(s,.01,.03),D(s,.08,.14));for(let b0=0;b0<Ze+14;b0++){const q0=D(s,-1,1)*xe,B0=D(s,-1,.6)*xe,tt=D(s,-.4,1)*xe,ot=m.p[0]+C*(V+$+q0)+m.n[0]*(De+tt),Tt=he+B0,Qt=m.p[1]+F*(V+$+q0)+m.n[1]*(De+tt);if(!(Tt<.15)&&!(a(ot,Qt,-.05)&&Tt<2))if(b0<Ze){const V1=Ke.clone().multiplyScalar(D(s,.8,1.15));We(l,ot,Tt,Qt,s()*6,s()*6,s()*6,D(s,.045,.07),V1)}else We(u,ot,Tt,Qt,s()*6,s()*6,s()*6,D(s,.08,.12),r0(s,1))}}for(const L of[1.2,2,2.8]){if(m.base!==void 0||L>m.top-.15||L<ne+.3)continue;const $=m.p[0]+C*V+m.n[0]*.035,fe=m.p[1]+F*V+m.n[1]*.035;g.obox($,fe,C,F,Q+.4,.008,L-.004,L+.004)}R.push({x:se,z:te,kind:"cicada"})}B==null||B()}const ae=(m,b,E,I,C)=>{if(a(m,b,.3))return;const F=t0(Math.round(m*1009+b*1709)),J=t0(Math.round(b*1777+m*379)),U=new ee(m+D(F,-.14,.14),E*.49,b+D(F,-.14,.14));re(m,0,b,U.x,U.y,U.z,.16,.11);const B=C?6:5;for(let O=0;O<=B;O++){const ue=O*2*Math.PI/B+D(F,-.25,.25),V=O===B?0:I*D(F,.36,.52),Q=new ee(m+Math.cos(ue)*V,E*(O===B?.87:D(F,.65,.78)),b+Math.sin(ue)*V);re(U.x,U.y,U.z,Q.x,Q.y,Q.z,.084,.043);for(let se=0;se<6;se++){const te=ue+se*2.4,ne=I*D(F,.11,.27),M=Q.clone().add(new ee(ne*Math.cos(te),I*D(F,-.025,.21),ne*Math.sin(te)));re(Q.x,Q.y,Q.z,M.x,M.y,M.z,.034,.012);const L=I*D(F,.14,.21);pe(M.x,M.y,M.z,L*.82,.84);for(let $=0;$<18;$++){const fe=$*2.4+te,he=($+.5)/9-1,De=Math.sqrt(1-he*he),xe=new ee(Math.cos(fe)*De,he*.84,Math.sin(fe)*De).multiplyScalar(L),Ne=M.clone().addScaledVector(xe,.53),Ze=M.clone().add(xe);re(Ne.x,Ne.y,Ne.z,Ze.x,Ze.y,Ze.z,.011,.004);for(let Ke=0;Ke<Math.ceil(6+6*W);Ke++){const b0=Ze.clone().lerp(Ne,J()*.42);We(u,b0.x,b0.y,b0.z,D(J,.55,2.25),Math.PI/2-fe+D(J,-1.35,1.35),D(J,-.75,.75),D(J,.1,.18),r0(J,se%3===0?2:0))}}}}N.push({x:m,z:b,r:.3}),R.push({x:m,z:b,kind:"cicada"})},y=(m,b,E)=>{const I=m+D(s,-.4,.4),C=b+D(s,-.4,.4);re(m,0,b,I,E,C,.26,.2,T),re(I,E-.6,C,I,E+.15,C,.3,.34,T);const F=26;for(let J=0;J<F;J++){const U=J%3===0,B=U?D(s,.35,.75):D(s,-.45,.1),O=J*2.399+s()*.25;We(p,I,E+(U?.12:0),C,B,O,D(s,-.15,.15),(U?.75:1)*D(s,.9,1.15),r0(s,2))}N.push({x:m,z:b,r:.35})},_=(m,b,E)=>{re(m,0,b,m,E*.3,b,.12,.1);const I=new z0(.06,.5,E-.7,10,6),C=I.getAttribute("position");for(let J=0;J<C.count;J++){const U=C.getY(J)/(E-.7)+.5,B=Math.sin(Math.min(1,(1-U)*1.25)*Math.PI*.5)*.5+.04,O=Math.atan2(C.getZ(J),C.getX(J)),ue=B*(.9+.15*Math.sin(O*5+U*9));C.setXYZ(J,Math.cos(O)*ue,C.getY(J),Math.sin(O)*ue)}I.computeVertexNormals(),I.translate(m,.7+(E-.7)/2,b),w.push(I);const F=Math.round(1700*W);for(let J=0;J<F;J++){const U=s(),B=.6+U*(E-.6),O=.55*Math.sin(Math.min(1,(1-U)*1.25)*Math.PI*.5)*(.85+.25*s())+.05,ue=s()*Math.PI*2;We(c,m+Math.cos(ue)*O,B,b+Math.sin(ue)*O,D(s,-1.2,0),ue+Math.PI/2,D(s,-.5,.5),D(s,.13,.18),r0(s,1))}};ae(-149.3,37,4.6,2.6,!0),ae(-147.2,42.8,4.2,2.4,!0),ae(-168.46,11.7,6,3.4,!1),ae(-163,15.9,5.2,3,!1),ae(-175.35,7,4.4,3,!0),ae(-157.2,61.8,4,2.2,!0),ae(-139,47,5,3,!1),ae(-166.5,79.7,4.2,2.4,!0);const Y=ve();y(-188.4,75.6,9),Y();for(const[m,b,E]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])y(m,b,E);for(const[m,b,E]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])_(m,b,E);const X=(m,b,E)=>{for(let C=0;C<34;C++){const F=C/34,J=.15+F*1.15,U=new ge(D(s,.1,.14),D(s,.2,.25),D(s,.15,.19));We(d,m,.04,b,-J,C*2.399+s()*.2,0,E*(1.05-F*.45)*D(s,.9,1.1),U)}N.push({x:m,z:b,r:.35*E+.2})},G=(m,b,E=1)=>{for(let I=0;I<12;I++){const C=s()*6.3,F=D(s,.1,.6);re(m,0,b,m+Math.sin(C)*Math.sin(F)*.5*E,Math.cos(F)*.5*E,b+Math.cos(C)*Math.sin(F)*.5*E,.012*E,.01*E),We(d,m+Math.sin(C)*Math.sin(F)*.5*E,Math.cos(F)*.5*E,b+Math.cos(C)*Math.sin(F)*.5*E,-F-.2,C,D(s,-.3,.3),D(s,.5,.75)*E,r0(s,0))}for(let I=0;I<4;I++)We(f,m+D(s,-.25,.25),D(s,.85,1.1)*E,b+D(s,-.25,.25),0,s()*6,1.4,.06,new ge(.8,.28,.03));N.push({x:m,z:b,r:.4})};y(-169.9,11.6,5.4),y(-169.7,28.4,4.3),G(-178.87,26.5,2.4),G(-178.15,26.19,2.1),G(-172.2,28.4),X(-178,28.1,.75),X(-183.1,12.5,.9),X(-169.4,12.2,.7);const j=(m,b,E,I,C,F)=>{const J=Math.hypot(E-m,I-b),U=(E-m)/J,B=(I-b)/J,O=new yt(J,C-.08,F-.1);O.rotateY(-Math.atan2(B,U)),O.translate((m+E)/2,(C-.08)/2,(b+I)/2),w.push(O);const ue=Math.round(J*F*260*W);for(let V=0;V<ue;V++){const Q=D(s,0,J),se=s();let te=D(s,-.5,.5)*F,ne=D(s,.05,C);se<.4?ne=C+D(s,-.04,.02):te=(se<.7?-.5:.5)*F+D(s,-.03,.03),We(c,m+U*Q-B*te,ne,b+B*Q+U*te,D(s,-1.5,1.5),s()*6.3,D(s,-1,1),.07*D(s,.8,1.2),r0(s,1))}for(let V=.3;V<J;V+=.6)N.push({x:m+U*V,z:b+B*V,r:F*.5+.05})};for(const[m,b,E]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){j(...ie(Xe,m,1.23),...ie(Xe,b,1.23),E,.59);for(let I=m+.28;I<b;I+=.47){const[C,F]=ie(Xe,I,1.11);ce(C,E-.1,F,.24,95,0,u,.072,{col:()=>new ge(.36,.45,.84),frac:.24,sc:f,size:.043})}}for(const m of[-1,1]){const b=ie(Ye,-.3,m*1.6),E=ie(Ye,-3.7,m*1.6);j(...b,...E,m>0?1.1:.74,.68)}j(ye.x0+.6,ye.z1-.55,ye.x1-2.2,ye.z1-.55,.85,.7),j(ye.x0+.5,ye.z0+.8,ye.x0+.5,ye.z1-2.6,.95,.7),j(ye.x0+1.2,ye.z0+.5,ye.x1-3,ye.z0+.5,.8,.6);{const m=Math.round(9e3*W);for(let b=0;b<m;b++){const E=D(s,ye.x0+.9,ye.x1-.3),I=D(s,ye.z0+.9,ye.z1-1);if(wo(E,I))continue;const C=new ge(D(s,.05,.1),D(s,.12,.2),D(s,.025,.045));We(v,E,0,I,D(s,-.35,.35),s()*6.3,D(s,-.3,.3),D(s,.06,.11),C)}}for(const m of Ho.trees.slice(1)){const[b,E]=m.point;re(b,0,E,b,m.trunk+.54,E,.065,.04),ce(b,m.trunk+m.crownHeight/2,E,m.crown/2,960,1,u,.076),N.push({x:b,z:E,r:.15})}for(const m of j0.cypresses)_(m.at[0],m.at[1],m.height);for(const m of kt.planters){const b=(m.o[0]+m.o[1])/2;j(...ie(g0,m.s[0],b),...ie(g0,m.s[1],b),m.planting.height,.34);for(let E=m.s[0]+.2;E<m.s[1];E+=.37){const[I,C]=ie(g0,E,b);ce(I,D(Se,1.14,1.38),C,.245,126,0,u,.068,{col:()=>new ge(.85,.15,.025),frac:.12,sc:f,size:.044})}}for(const m of Yt){const[b,E,I,C]=m;for(let F=0;F<3800*W;F++){const J=s(),U=s(),B=O=>(1-U)*(b[O]+(E[O]-b[O])*J)+U*(C[O]+(I[O]-C[O])*J);We(v,B(0),.098,B(1),D(s,-.38,.38),s()*6.28,0,D(s,.035,.076),r0(s,2))}}for(const m of[-1,1]){const[b,E]=ie(Ue,-1.55,m*1.34);for(let F=0;F<24;F++)We(i,b,ze+.08,E,-D(Se,.14,.83),F*2.4,0,D(Se,.65,1.42),r0(Se,0));const[I,C]=ie(Ue,f0-1.65,m*.83);g.obox(I,C,1,0,.013,.013,2.82,3.46),ce(I,2.78,C,.36,325,1,u,.075);for(let F=0;F<6;F++){const J=F*2.39;for(let U=0;U<11;U++)We(u,I+Math.cos(J)*.22,2.73-U*.05,C+Math.sin(J)*.22,2.1,J+U,0,.135,r0(Se,0))}}y(-122.57,81.95,7.1),ae(-138.07,82.45,4.3,2.2,!0),ae(-142.07,86.45,5.7,3.4,!1),ae(-139.07,98.45,5.5,2.6,!1),ae(-126.07,103.95,5.8,3.45,!1);for(const[m,b]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])G(m,b,2.6);j(-138.64,90.42,-134.84,98.71,1.44,.8);for(let m=0;m<32;m++){const b=m/32,E=-138.39+b*3.68,I=90.36+b*8.22;ce(E,D(Se,1.27,1.48),I,D(Se,.21,.32),90,1,u,.085,{col:()=>new ge(.71,.024,.04),frac:.085,sc:f,size:.057})}j(-134.96,98.59,-136.61,99.59,1.42,.66);for(let m=0;m<9;m++)ce(-134.95-m*.2,1.37,98.66+m*.12,.235,80,1,u,.08,{col:()=>new ge(.71,.024,.04),frac:.09,sc:f,size:.055});j(-135.95,83.3,-125,82.1,1.15,.65),j(-124.9,82.1,-118.3,83.5,1.14,.69),j(-118.2,86.22,-117.1,93.57,1.04,.85),j(-118.6,94.7,-127.7,100.67,.87,.62);for(const[m,b]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])G(m,b,2.38);ae(-112.4,84.9,5.7,3.3,!1),y(-111.8,89.3,8.7),_(-115.2,86.8,5.4);const K=[u.build("leaves"),c.build("hedge-leaves"),i.build("big-leaves"),l.build("bougainvillea"),f.build("flowers"),h.build("fan-palms"),p.build("feather-palms"),d.build("blades"),v.build("lawn-tufts"),P.build("fallen-petals"),S.build("dry-leaves"),z.build("herbs")];if(g.vertexCount){const m=new Fe(g.build(),o.ironBlack);m.castShadow=!0,m.receiveShadow=!0,r.add(m)}for(const m of K)m&&r.add(m);const le=(m,b,E)=>{if(!m.length)return;const I=$0(m),C=new Fe(I,b);C.castShadow=!0,C.receiveShadow=!0,C.name=E,r.add(C)};return le(k,o.bark,"trunks"),le(T,o.palmBark,"palm-trunks"),le(H,o.foliageCore,"hedge-cores"),le(w,o.foliageCore,"foliage-cores"),le(x,o.soilMound,"soil-mounds"),{group:r,obstacles:N,emitters:R}}function $0(o){const t=[],e=[],a=[],n=[];for(const s of o){const u=(s.index,s),c=t.length/3,i=u.getAttribute("position"),l=u.getAttribute("normal"),f=u.getAttribute("uv");for(let h=0;h<i.count;h++)t.push(i.getX(h),i.getY(h),i.getZ(h)),l?e.push(l.getX(h),l.getY(h),l.getZ(h)):e.push(0,1,0),f?a.push(f.getX(h),f.getY(h)):a.push(0,0);if(u.index)for(let h=0;h<u.index.count;h++)n.push(u.index.getX(h)+c);else for(let h=0;h<i.count;h++)n.push(c+h);s.dispose()}const r=new C0;return r.setAttribute("position",new Oe(t,3)),r.setAttribute("normal",new Oe(e,3)),r.setAttribute("uv",new Oe(a,2)),r.setIndex(t.length/3>65535?new S1(n,1):new M1(n,1)),r.computeBoundingSphere(),r}let ct=[],wt=[];function d1(o,t,e,a,n=28){const r=new P1(o.map(([s,u])=>new e0(s,u)),n);return r.translate(t,e,a),r}function zo(o,t,e=0){for(const a of x0)if(V0(a,o,t).d<=a.hw+e)return!0;for(const a of n0)if(l0(a,o,t,e))return!0;return o>ye.x0-e&&o<ye.x1+e&&t>ye.z0-e&&t<ye.z1+e}function is(){const o=[];for(const e of x0)for(const a of Da(e,e.front))o.push([c0(a)]);o.push([c0(P0(qe,-2.6,u0+.01,-ke-.3,ke+.3))]);for(const{side:e,bays:a}of No)for(const n of a)o.push([c0(P0(qe,n-ft/2-.04,n+ft/2+.04,e*(ke+.25),e*(ke+Bt+.12)))]);o.push([c0(P0(qe,He.a0,He.a1,-He.hw,He.hw))]),o.push([c0(P0(qe,o0.a0-.01,o0.a1+.3,-1.7-.32,o0.hw+.32))]),o.push([c0(P0(Be,-1,a0+1.05,-Re-.3,Re+.3))]),o.push([c0([[ye.x0,ye.z0],[ye.x1,ye.z0],[ye.x1,ye.z1],[ye.x0,ye.z1]])]);for(const e of Yt)o.push([c0(e)]);o.push([c0(_o)]),o.push([c0(P0($t,-.4,4.55,-.6,.6))]),o.push([c0(P0(Ue,-1.2,f0+1.3,-1.65,1.65))]);const t=[];for(let e=0;e<20;e++)t.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return o.push([c0(t)]),o}function c0(o){const t=o.map(n=>[n[0],n[1]]),e=t[0],a=t[t.length-1];return(e[0]!==a[0]||e[1]!==a[1])&&t.push([e[0],e[1]]),t}function p1(o,t,e){for(const a of o){if(!_0(t,e,a[0]))continue;let n=!1;for(let r=1;r<a.length;r++)_0(t,e,a[r])&&(n=!0);if(!n)return!0}return!1}function et(o){return(t,e,a,n,r,s,u)=>{const c=(e+a)/2,i=(n+r)/2,l=o.p[0]+o.d[0]*c+o.n[0]*i,f=o.p[1]+o.d[1]*c+o.n[1]*i;t.obox(l,f,o.d[0],o.d[1],Math.abs(a-e),Math.abs(r-n),s,u)}}function cs(o,t,e,a,n,r){const s=(p,d)=>[t.p[0]+t.d[0]*p+t.n[0]*d,t.p[1]+t.d[1]*p+t.n[1]*d],u=s(e,.02),c=s(a,.02),i=s(a,r),l=s(e,r),f=n-r*.38;o.awning.quad([u[0],n,u[1]],[l[0],f,l[1]],[i[0],f,i[1]],[c[0],n,c[1]]),o.awning.quad([l[0],f,l[1]],[l[0],f-.2,l[1]],[i[0],f-.2,i[1]],[i[0],f,i[1]]);const h=et(t);for(const p of[e+.05,a-.05])h(o.ironB,p-.01,p+.01,0,r,f-.02,f)}function ls(o,t,e,a,n){const r=et(t),s=n/2;F0(o,r,e,.85,a+.1,a+2.15),r(o.timberDark,e-s,e+s,0,.95,a-.12,a);for(const d of[e-s+.1,e,e+s-.1])r(o.timberDark,d-.05,d+.05,0,.85,a-.3,a-.12);r(o.timber,e-s,e+s,.88,.95,a+.95,a+1);for(let d=e-s+.04;d<=e+s-.03;d+=.12)r(o.ironB,d-.009,d+.009,.9,.92,a,a+.95);for(const d of[-1,1]){r(o.timber,e+d*s-.035,e+d*s+.035,0,.95,a+.95,a+1);for(let v=.08;v<.9;v+=.12)r(o.ironB,e+d*s-.009,e+d*s+.009,v-.009,v+.009,a,a+.95)}const u=(d,v)=>[t.p[0]+t.d[0]*d+t.n[0]*v,t.p[1]+t.d[1]*d+t.n[1]*v],c=a+2.55,i=u(e-s-.15,0),l=u(e+s+.15,0),f=u(e+s+.15,1.15),h=u(e-s-.15,1.15),p=Math.hypot(1.15,.42);o.roof.quadUV([h[0],c-.42,h[1]],[f[0],c-.42,f[1]],[l[0],c,l[1]],[i[0],c,i[1]],[0,0],[n+.3,0],[n+.3,p],[0,p]),o.soffit.quad([i[0],c-.05,i[1]],[l[0],c-.05,l[1]],[f[0],c-.46,f[1]],[h[0],c-.46,h[1]]),r(o.terra,e-s-.15,e+s+.15,1.08,1.15,c-.5,c-.42);for(const d of[-1,1])r(o.timberDark,e+d*(s+.05)-.05,e+d*(s+.05)+.05,0,1.05,c-.5,c-.42),r(o.timberDark,e+d*(s+.05)-.04,e+d*(s+.05)+.04,0,.08,c-1.1,c-.42)}function co(o,t,e,a){const n=a-.51,[r,s]=ie(t,e,0);for(const u of[-.077,.077])for(const c of[-.077,.077])be(o.ironB,t,e+u-.006,e+u+.006,c-.006,c+.006,n,n+.245);be(o.pane,t,e-.074,e+.074,-.074,.074,n,n+.245),be(o.ironB,t,e-.09,e+.09,-.09,.09,n-.012,n+.01),ct.push(d1([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],r,n+.245,s)),ct.push(d1([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],r,n-.07,s))}function v1(o,t,e,a,n,r,s,u){const c=[t.d[0]*Math.cos(s)*u+t.n[0]*Math.sin(s),t.d[1]*Math.cos(s)*u+t.n[1]*Math.sin(s)],i=t.p[0]+t.d[0]*e+t.n[0]*.03,l=t.p[1]+t.d[1]*e+t.n[1]*.03,f=i+c[0]*(a/2),h=l+c[1]*(a/2),p=[c[0]*u,c[1]*u];o.timber.obox(f,h,p[0],p[1],a,.035,n,n+.06),o.timber.obox(f,h,p[0],p[1],a,.035,r-.06,r);for(const d of[-1,1])o.timber.obox(f+c[0]*d*(a/2-.025),h+c[1]*d*(a/2-.025),p[0],p[1],.05,.035,n,r);for(let d=n+.08;d<r-.08;d+=.055)o.timber.obox(f,h,p[0],p[1],a-.08,.026,d,d+.035)}function d0(o,t,e,a,n,r,s,u=o.timber){t(u,e,e+.05,s,s+.035,n,r),t(u,a-.05,a,s,s+.035,n,r),t(u,e,a,s,s+.035,n,n+.06),t(u,e,a,s,s+.035,r-.06,r);for(let i=n+.08;i<r-.08;i+=.055)t(u,e+.04,a-.04,s+.005,s+.035-.004,i,i+.035)}function Po(o,t,e,a,n,r,s){const u=a/2+.06,c=.016;for(let i=e-u+.05;i<=e+u-.04;i+=.105)t(o.ironG,i-c/2,i+c/2,s-c,s,n-.02,r+.02);for(const i of[n+.05,(n+r)/2,r-.05])t(o.ironG,e-u,e+u,s-c*1.4,s+.004,i-.012,i+.012),t(o.ironG,e-u-.01,e-u+.01,.01,s,i-.01,i+.01),t(o.ironG,e+u-.01,e+u+.01,.01,s,i-.01,i+.01);for(let i=n+.2;i<r-.1;i+=.3)t(o.ironG,e-u-.008,e-u+.008,.02,s,i-.008,i+.008),t(o.ironG,e+u-.008,e+u+.008,.02,s,i-.008,i+.008);t(o.painted,e-u-.08,e+u+.08,0,s+.07,r+.03,r+.1),t(o.painted,e-u-.04,e+u+.04,0,s+.04,r+.1,r+.15),t(o.terra,e-u-.05,e+u+.05,0,s+.05,n-.1,n-.03)}let Ut=[];function N1(o,t,e,a){o({obox:(r,s,u,c,i,l,f)=>Ut.push([r,s,f,a])},t-.01,t+.01,0,.002,e,e+.01)}function F0(o,t,e,a,n,r){const s=a/2;N1(t,e,n-.11,s+.08);const u=.17;t(o.glass,e-s,e+s,-.02,.006,n,r),t(o.painted,e-s-.12,e-s,0,u,n-.02,r+.12),t(o.painted,e+s,e+s+.12,0,u,n-.02,r+.12),t(o.painted,e-s-.12,e+s+.12,0,u,r,r+.12),t(o.painted,e-s-.17,e+s+.17,0,u-.03,r+.12,r+.17),t(o.timberDark,e-.02,e+.02,0,.02,n,r),t(o.timberDark,e-s,e+s,0,.02,n+(r-n)*.62,n+(r-n)*.62+.04),t(o.terra,e-s-.14,e+s+.14,0,u+.07,n-.06,n),t(o.painted,e-s-.1,e+s+.1,0,u-.02,n-.11,n-.06)}function us(o,t,e,a,n){const r=a/2,s=2.12,u=n()<.7?o.timber:o.timberDark;t(u,e-r,e+r,-.04,0,0,s);const c=a>1.15?2:1,i=a/c;for(let l=0;l<c;l++){const f=e-r+l*i;for(let h=0;h<3;h++){const p=.18+h*.64;t(u,f+.09,f+i-.09,0,.022,p,p+.52)}t(o.ironB,f+i*(l===0?.85:.15)-.015,f+i*(l===0?.85:.15)+.015,0,.06,1,1.06)}t(o.timberDark,e-r-.09,e-r,-.04,.1,0,s+.09),t(o.timberDark,e+r,e+r+.09,-.04,.1,0,s+.09),t(o.timberDark,e-r-.09,e+r+.09,-.04,.1,s,s+.09),t(o.painted,e-r-.24,e-r-.09,0,.2,0,s+.24),t(o.painted,e+r+.09,e+r+.24,0,.2,0,s+.24),t(o.painted,e-r-.24,e+r+.24,0,.2,s+.09,s+.24),t(o.terra,e-r-.05,e+r+.05,0,.34,0,.11),t(o.ceramic,e+r+.32,e+r+.54,0,.015,1.55,1.72),t(o.coir,e-r+.08,e+r-.08,.36,.86,0,.018),t(o.timberDark,e-r+.06,e+r-.06,.34,.36,0,.02),t(o.painted,e-r-.4,e-r-.32,0,.025,1.18,1.28),t(o.painted,e-r-.385,e-r-.335,0,.012,1.28,2.2),n()<.55&&(t(o.ironG,e+r+.3,e+r+.58,0,.1,1,1.32),N1(t,e+r+.44,1,.13),t(o.ironB,e+r+.34,e+r+.54,.1,.106,1.24,1.26))}function W1(o,t,e,a){t(o.painted,e-.13,e+.13,0,.03,a-.08,a+.08);for(let n=-2;n<=2;n++)t(o.ironB,e-.1,e+.1,0,.035,a+n*.028-.006,a+n*.028+.006)}function To(o,t,e,a){t(o.painted,e-.045,e+.045,.04,.13,.12,a-.15);for(let n=.6;n<a-.3;n+=1.2)t(o.ironB,e-.06,e+.06,0,.05,n,n+.03);t(o.painted,e-.05,e+.12,.04,.16,0,.14),t(o.painted,e-.11,e+.11,0,.2,a-.22,a-.12),t(o.painted,e+.16,e+.42,0,.09,.55,.88)}function fs(o,t,e){const a=et(t),n=t.len;if(n<2.4)return;const r=Math.max(1,Math.floor((n-.6)/2.7)),s=n/r,u=t.H>4.5;for(let c=0;c<r;c++){const i=s*(c+.5),l=e();l<.62?(F0(o,a,i,.8,1,2),e()<.55?(d0(o,a,i-.41,i-.01,1.01,1.99,.03,o.shutterG),d0(o,a,i+.01,i+.41,1.01,1.99,.03,o.shutterG)):(d0(o,a,i-.98,i-.56,1.01,1.99,0,o.shutterG),d0(o,a,i+.56,i+.98,1.01,1.99,0,o.shutterG))):l<.8&&(F0(o,a,i,.5,1.45,1.95),Po(o,a,i,.5,1.45,1.95,.1)),u&&e()<.85&&(F0(o,a,i,.8,3.55,4.75),e()<.5?(d0(o,a,i-.98,i-.56,3.56,4.74,0,o.shutterG),d0(o,a,i+.56,i+.98,3.56,4.74,0,o.shutterG)):(d0(o,a,i-.41,i-.01,3.56,4.74,.03,o.timber),d0(o,a,i+.01,i+.41,3.56,4.74,.03,o.timber))),e()<.3&&W1(o,a,i+.9,.3)}n>3&&e()<.6&&To(o,a,n-.25,t.H)}function hs(o,t,e,a,n){o.stucco.obox(t,e,1,0,.6,.48,a,a+n),o.painted.obox(t,e,1,0,.7,.58,a+n,a+n+.06);for(const r of[-1,1])o.painted.obox(t+r*.24,e,1,0,.1,.4,a+n+.06,a+n+.3);o.terra.obox(t,e,1,0,.8,.66,a+n+.3,a+n+.36),o.roof.obox(t,e,1,0,.74,.6,a+n+.36,a+n+.44)}function ds(o,t,e,a){F0(o,t,e,.85,a+.1,a+2.15),t(o.painted,e-.85,e+.85,0,.55,a-.1,a),t(o.ironB,e-.85,e+.85,.5,.54,a+.92,a+.96);for(let n=e-.82;n<=e+.83;n+=.11)t(o.ironB,n-.007,n+.007,.515,.53,a,a+.93);t(o.ironB,e-.86,e-.84,0,.54,a+.92,a+.96),t(o.ironB,e+.84,e+.86,0,.54,a+.92,a+.96)}function U1(o,t,e,a,n,r){t(o.ironB,e-.015,e+.015,0,.26,a+.33,a+.36),t(o.ironB,e-.04,e+.04,0,.02,a+.2,a+.42),t(o.lantern,e-.07,e+.07,.17,.31,a,a+.28),t(o.ironB,e-.095,e+.095,.145,.335,a+.28,a+.33),t(o.ironB,e-.05,e+.05,.19,.29,a+.33,a+.38),t(o.ironB,e-.08,e+.08,.16,.32,a-.04,a);const s=r.p[0]+r.d[0]*e+r.n[0]*.24,u=r.p[1]+r.d[1]*e+r.n[1]*.24;n.push({x:s,y:a+.14,z:u,hanging:!1})}function ps(o,t,e,a){const n=et(t),r=t.len;if(r<1.4)return;const s=Math.max(1,Math.floor((r-.6)/2.5)),u=r/s,c=t.H>4.5;for(let i=0;i<s;i++){const l=u*(i+.5),f=e();if(f<.42?(F0(o,n,l,.95,.85,1.95),e()<.6&&(d0(o,n,l-.46,l-.01,.86,1.94,.008),d0(o,n,l+.01,l+.46,.86,1.94,.008)),Po(o,n,l,.95,.85,1.95,.26),e()<.5&&W1(o,n,l+.85,.32)):f<.62?us(o,n,l,e()<.5?1:1.4,e):f<.78&&(F0(o,n,l,.6,1.25,1.85),Po(o,n,l,.6,1.25,1.85,.12)),t.kind==="pool"&&f<.78&&e()<.6&&cs(o,t,l-Math.min(1,u*.42),l+Math.min(1,u*.42),2.45,1.15),c&&t.kind==="pool"&&e()<.5)ls(o,t,l,3.3,Math.min(1.9,u*.8));else if(c){const h=e();if(h<.55){F0(o,n,l,.9,3.55,4.85);const p=m1(e)*1.3+.15,d=m1(e)*1.3+.15;v1(o,t,l-.58,.46,3.55,4.85,Math.PI-p,1),v1(o,t,l+.58,.46,3.55,4.85,d,1)}else h<.75?ds(o,n,l,3.3):h<.85&&(F0(o,n,l,.9,3.55,4.85),d0(o,n,l-.46,l-.01,3.56,4.84,.06),d0(o,n,l+.01,l+.46,3.56,4.84,.06))}i%3===1&&e()<.7&&U1(o,n,Math.min(r-.3,l+u*.5),2.25,a,t)}r>3&&e()<.75&&To(o,n,.25,t.H),r>7&&e()<.5&&To(o,n,r-.25,t.H)}function m1(o){return o()}function vs(o,t){const e=et(t);e(o.stucco,-.02,t.len+.02,-.22,0,t.H,t.H+.55),e(o.painted,-.04,t.len+.04,-.25,.04,t.H+.55,t.H+.62)}function Lt(o,t,e=1){const n=Math.max(.7,Math.min(2.2,e)),r=(.55+n)*.4,s=t.H-.06,u=(d,v)=>[t.p[0]+t.d[0]*d+t.n[0]*v,t.p[1]+t.d[1]*d+t.n[1]*v],c=u(-.05,.55),i=u(t.len+.05,.55),l=u(t.len+.05,-n),f=u(-.05,-n),h=Math.hypot(.55+n,r);o.roof.quadUV([c[0],s,c[1]],[i[0],s,i[1]],[l[0],s+r,l[1]],[f[0],s+r,f[1]],[0,0],[t.len+.1,0],[t.len+.1,h],[0,h]),o.soffit.quad([i[0],s-.05,i[1]],[c[0],s-.05,c[1]],[f[0],s+r-.05,f[1]],[l[0],s+r-.05,l[1]]),o.soffit.quad([c[0],s-.05,c[1]],[i[0],s-.05,i[1]],[l[0],s+r-.05,l[1]],[f[0],s+r-.05,f[1]]);const p=et(t);for(let d=.18;d<t.len-.1;d+=.5)p(o.timberDark,d-.04,d+.04,0,.55-.12,s-.13,s-.05);p(o.timberDark,-.05,t.len+.05,.55-.08,.55-.02,s-.12,s-.02),p(o.eaveClay,-.05,t.len+.05,.55-.05,.55+.035,s-.025,s+.06);{const[d,v]=[t.p[0]+t.n[0]*.5800000000000001,t.p[1]+t.n[1]*.5800000000000001];for(let w=.1;w<0;w+=.21){const x=new z0(.036,.04,.05,12,1,!1);x.rotateX(Math.PI/2),x.rotateY(Math.atan2(t.n[0],t.n[1])),x.translate(d+t.d[0]*w-t.n[0]*.028,s+.018,v+t.d[1]*w-t.n[1]*.028),wt.push(x)}}p(o.stucco,-.05,t.len+.05,-n-.14,-n+.02,t.H-.1,s+r),p(o.terra,-.06,t.len+.06,-n-.12,-n+.1,s+r-.02,s+r+.07),p(o.terra,-.06,t.len+.06,-n-.08,-n+.06,s+r+.07,s+r+.12);for(const d of[-.05,t.len+.05]){const v=u(d,.55),w=u(d,-n);o.stucco.quad([v[0],s-.05,v[1]],[w[0],s-.05,w[1]],[w[0],s+r-.03,w[1]],[v[0],s-.03,v[1]]),o.stucco.quad([v[0],s-.03,v[1]],[w[0],s+r-.03,w[1]],[w[0],s-.05,w[1]],[v[0],s-.05,v[1]])}}function st(o,t,e,a,n,r,s,u){const c=new xt;c.moveTo(-e,a),c.lineTo(-r,a),c.lineTo(-r,s),c.absarc(0,s,r,Math.PI,0,!0),c.lineTo(r,a),c.lineTo(e,a),c.lineTo(e,n),c.lineTo(-e,n),c.lineTo(-e,a);const i=new bt(c,{depth:u,bevelEnabled:!1,curveSegments:28}),[l,f]=ie(o,t,0),h=new T0().makeBasis(new ee(o.az,0,-o.ax),new ee(0,1,0),new ee(o.ax,0,o.az));return h.setPosition(l,0,f),i.applyMatrix4(h),i}function be(o,t,e,a,n,r,s,u){const[c,i]=ie(t,(e+a)/2,(n+r)/2);o.obox(c,i,t.ax,t.az,a-e,r-n,s,u)}function ms(o){const t=new Ce,e=new O0;e.name="architecture";const a=new Ce,n={stucco:new Ce,painted:new Ce,glass:new Ce,timber:new Ce,timberDark:new Ce,ironG:new Ce,ironB:new Ce,terra:new Ce,eaveClay:new Ce,roof:new Ce,lantern:new Ce,ceramic:new Ce,rubber:new Ce,soffit:new Ce,pane:new Ce,awning:new Ce,shutterG:new Ce,coir:new Ce,hose:new Ce},r=[],s=[],u=[],c=[],i=Qe(y0.origin,y0.along),l=[];ct=[],wt=[],Ut=[];const f=is();for(const y of Pn)f.push([c0(y)]);const h=t1.filter(y=>!y.passage||y.passage==="Calle Elena covered walkway").map(y=>[c0(y.ring),...y.holes.map(c0)]);let p=[];try{p=Vo.difference(Vo.union(h[0],...h.slice(1)),...f)}catch(y){console.warn("pilot: clipping failed",y),p=h.map(_=>_)}const d=(y,_)=>{for(const Y of t1)if(_0(y,_,Y.ring)){const X=nt(Y.id)/4294967296;return Y.floors>=2?5.75+X*.5:Y.floors===1?3.15+X*.3:2.6}return 5.9};for(const y of p){const _=y[0];if(Math.abs(Jt(_))<1.5)continue;let Y=0,X=0;for(const le of _)Y+=le[0],X+=le[1];Y/=_.length,X/=_.length;let G=d(Y,X);if(!_0(Y,X,_)){const le=_[0],m=_[1];G=d((le[0]+m[0])/2+.01,(le[1]+m[1])/2+.01)}n.stucco.seed=nt(String(Y.toFixed(1)))%997/997;const j=t0(nt(Y.toFixed(1)+"/"+X.toFixed(1)))()<.62,K=y.map((le,m)=>{const b=le.slice(0,-1),E=Jt(b);return(m===0?E>0:E<0)?b:b.slice().reverse()});for(const le of K)for(let m=0;m<le.length;m++){const b=le[m],E=le[(m+1)%le.length],I=E[0]-b[0],C=E[1]-b[1],F=Math.hypot(I,C);if(F<.05)continue;const J=[I/F,C/F],U=[J[1],-J[0]],[B,O]=Le(Je,(b[0]+E[0])/2,(b[1]+E[1])/2);(B>-2&&B<32&&Math.abs(O)<12?a:n.stucco).quad([E[0],-.02,E[1]],[b[0],-.02,b[1]],[b[0],G,b[1]],[E[0],G,E[1]],0,-.02);const V=(b[0]+E[0])/2+U[0]*.5,Q=(b[1]+E[1])/2+U[1]*.5;if(Tn(V,Q))continue;let se="back";for(const fe of x0)V0(fe,V,Q).d<fe.front+.6&&(se="lane");V>ye.x0&&V<ye.x1&&Q>ye.z0&&Q<ye.z1&&(se="pool");{const fe=Q>68?yo:bo,he=fe[0]-V,De=fe[1]-Q,xe=Math.hypot(he,De);se==="back"&&xe<30&&(he*U[0]+De*U[1])/xe>.55&&F>2.5&&(se="pool")}const te=l0(n0[0],V,Q,.6)||l0(n0[1],V,Q,.8)||l0(n0[3],V,Q,.8);te&&(se="back");const M=ma(V,Q)?go([...Object.values(n).map(fe=>fe.idx),ct,wt,s,Ut]):void 0,L={p:b,d:J,n:U,len:F,H:G,kind:se};let $=.2;{const fe=(b[0]+E[0])/2,he=(b[1]+E[1])/2;for(;$<8&&_0(fe-U[0]*$,he-U[1]*$,_);)$+=.2}if(se==="back"&&!te&&le===K[0]&&F>2.4){const fe=(b[0]+E[0])/2+U[0]*1.6,he=(b[1]+E[1])/2+U[1]*1.6;let xe=fe>mt.x0-12&&fe<mt.x1+12&&he>mt.z0-12&&he<mt.z1+12&&!p1(p,fe,he);for(const Ne of n0)l0(Ne,fe,he,.6)&&(xe=!1);xe&&fs(n,L,t0(nt("b"+b[0].toFixed(2)+","+b[1].toFixed(2))))}if(se==="lane"||se==="pool"){const fe=t0(nt(b[0].toFixed(2)+","+b[1].toFixed(2)));ps(n,L,fe,s),fe()<.35&&F>2&&u.push({p:b,q:E,n:U,top:Math.min(G,3.2)})}m<0||le!==K[0]||(j||se==="lane"||se==="pool"?F>.8&&Lt(n,L,$/2-.05):F>.3&&vs(n,L)),M==null||M()}if(j&&Math.abs(Jt(_))>28&&_0(Y,X,_)){const le=t0(nt("ch"+Y.toFixed(1))),m=Y+(le()-.5)*1.5,b=X+(le()-.5)*1.5;_0(m,b,_)&&hs(n,m,b,G-.1,1.7+le()*.5)}try{n.painted.horizontal(K[0],G,!0,void 0,K.slice(1))}catch{}}const v=qe,w=6.15,x=u0;n.painted.horizontal(P0(v,0,x,-ke-.26,ke+.26),Mt,!1),be(n.stucco,v,0,x,-ke-.3,ke+.3,Mt,w);const{risers:P,rampLength:S,rampAcross:z}=h0.level;be(n.terra,v,P[2]+.04,x,-ke,z[0],0,Me-.001),be(n.terra,v,h0.level.rampLength,x,z[0],ke,0,Me-.001),be(n.terra,v,He.a0,He.a1,-He.hw,He.hw,0,Me-.001);const A=Me/P.length;for(let y=0;y<2;y++){const _=P[y];be(n.painted,v,_,P[y+1],-ke,z[0],0,(y+1)*A-.03),be(n.terra,v,_+.04,P[y+1],-ke,z[0],(y+1)*A-.03,(y+1)*A),be(n.painted,v,_,_+.04,-ke,z[0],(y+1)*A-.03,(y+1)*A+.004)}be(n.painted,v,P[2],P[2]+.04,-ke,z[0],0,Me+.004);{const y=z[0],_=ke,Y=ie(v,0,y),X=ie(v,0,_),G=ie(v,S,y),j=ie(v,S,_);n.rubber.quad([Y[0],.005,Y[1]],[X[0],.005,X[1]],[j[0],Me,j[1]],[G[0],Me,G[1]]),n.painted.quad([Y[0],0,Y[1]],[G[0],0,G[1]],[G[0],Me,G[1]],[Y[0],.005,Y[1]])}const g=[];g.push(st(v,-.3,ke+.3,0,w,ke-.05,1.72,.3)),g.push(st(v,x-.3,ke+.3,Me-.01,w,1.15,Me+1.42,.32));for(const[y,_]of[[x-.36,x-.3],[x+.02,x+.08]])for(const Y of[-1,1])be(n.painted,v,y,_,Y*1.15,Y*ke,Me+1.37,Me+1.45);for(const y of[-1,1])be(n.painted,v,x-.36,x+.08,y*1.15-.04,y*1.15+.04,Me+1.37,Me+1.45);for(const y of[-1,1])be(n.painted,v,-.36,-.28,y*(ke-.05),y*(ke+.3),1.67,1.75);const k=He;be(n.stucco,v,k.a0,k.a1+.3,-k.hw-.3,-k.hw,0,3.4),be(n.stucco,v,k.a0,k.a1+.3,k.hw,k.hw+.3,0,3.4);const T=Y0.opening/2+Y0.pierWidth/2,H=Me+Y0.height,N=k.a1;for(const y of[-T,0,T]){const _=Y0.pierWidth/2;be(n.painted,v,N-.13,N+.13,y-_,y+_,Me,H),be(n.painted,v,N-.17,N+.17,y-_-.04,y+_+.04,H-.12,H)}be(n.painted,v,N-.14,N+.14,-k.hw,k.hw,H,H+Y0.headHeight);for(const y of[-1,1]){const _=y*T/2,Y=(T-Y0.pierWidth)/2;for(let X=-4;X<=4;X++){const G=_+X*(Y-.02)/4;be(n.ironG,v,N-.02,N+.02,G-.011,G+.011,Me+.04,H-.08)}for(const X of[.05,.95,1.84,2.05])be(n.ironG,v,N-.034,N+.034,_-Y,_+Y,Me+X,Me+X+.045)}const R=o0,W=Me+2.25;for(const y of[-1,1]){be(n.stucco,v,R.a0,R.a1+.3,y*R.hw,y*(R.hw+.3),0,W),be(n.painted,v,R.a0,R.a1+.3,y*(R.hw-.04),y*(R.hw+.34),W,W+.07),be(n.painted,v,R.a0+.3,R.a1-.3,y*R.path,y*(R.path+.1),Me,Me+.16);const _=ie(v,y>0?R.a0+.4:R.a1-.4,y*R.hw),Y=ie(v,y>0?R.a1-.4:R.a0+.4,y*R.hw);u.push({p:_,q:Y,n:[-v.cx*y,-v.cz*y],top:W+.05});for(let X=R.a0+.6;X<R.a1-.4;X+=.6){const[G,j]=ie(v,X,y*(R.path+R.hw)/2+y*.05);c.push({x:G,z:j,nx:v.cx*y,nz:v.cz*y,width:R.hw-R.path-.12,lane:"garden",s:X})}}be(n.terra,v,R.a0,R.a1+.3,-1.7,R.hw,0,Me-.001),be(n.painted,v,R.a1,R.a1+.2,-1.7,R.hw,Me,W),u.push({p:ie(v,k.a0+.2,k.hw),q:ie(v,k.a1-.2,k.hw),n:[-v.cx,-v.cz],top:3.4}),u.push({p:ie(v,k.a1-.2,-k.hw),q:ie(v,k.a0+.2,-k.hw),n:[v.cx,v.cz],top:3.4});const re=[],pe=(y,_,Y,X)=>{const[G,j]=ie(v,y,_);re.push(new ho(X,14,10).translate(G,Me+Y,j))};for(const{side:y,along:_,width:Y,height:X,bays:G}of No){const j=(C,F,J,U,B,O,ue)=>be(C,v,F,J,y*ke-Math.max(y*U,y*B),y*ke-Math.min(y*U,y*B),Me+O,Me+ue),K=_-Y/2,le=_+Y/2,m=6.55,b=ft/2,E=G[0]-b,I=G[1]+b;for(const[C,F]of[[0,E],[G[0]+b,K-.1],[le+.1,G[1]-b],[I,m-.44],[m+.44,x]])j(n.painted,C,F,-Bt-.06,0,-Me,2.65);j(n.painted,E,I,-.025,.016,-.04,Nt),j(n.painted,K-.1,le+.1,-.3,0,X+.08,2.65),n.painted.horizontal(P0(v,K-.1,le+.1,y*ke,y*(ke+.27)),Me+X+.08,!1),j(n.terra,K-.1,le+.1,-.26,-.025,0,Nt);for(const C of G){const F=C-b,J=C+b,U=Bt,B=Nt;j(n.terra,F,J,-U-.04,-.025,0,B);const O=new xt;O.moveTo(-b,2.1),O.quadraticCurveTo(0,2.32,b,2.1),O.lineTo(b,2.65),O.lineTo(-b,2.65),O.closePath();const ue=new bt(O,{depth:U+.05,bevelEnabled:!1,curveSegments:18}),[V,Q]=ie(v,C,y*ke+Math.min(y,0)*(U+.05));ue.applyMatrix4(new T0().makeBasis(new ee(v.ax,0,v.az),new ee(0,1,0),new ee(v.cx,0,v.cz)).setPosition(V,Me,Q));const se=new Fe(ue,o.painted);se.castShadow=se.receiveShadow=!0,e.add(se);const te=(ne,M,L,$,fe,he,De)=>j(ne,C+M,C+L,$-U,fe-U,B+he,B+De);te(n.timberDark,-b,b,-.07,-.015,0,2.14),te(n.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const ne of[-1,1])te(n.timberDark,ne*.438-.023,ne*.438+.023,-.016,.036,0,2.045),te(n.timber,ne*.373-.036,ne*.373+.036,.007,.026,.02,1.98);for(const ne of[.02,.82,1.9])te(n.timber,-.34,.34,.007,.026,ne,ne+.08);for(let ne=0;ne<6;ne++){const M=-.33+ne*.11;te(n.timberDark,M,M+.106,.008,.017,.1,1.9)}te(n.glass,-.117,.117,.017,.02,1.23,1.49);for(const ne of[-.11,0,.11])te(n.ironG,ne-.01,ne+.01,.021,.047,1.18,1.54),te(n.ironG,-.18,.18,.04,.059,1.35+ne,1.37+ne);pe(C-.32,y*(ke+U-.05),B+.86,.034),j(n.painted,C-.37,C+.37,-.82,-.14,B,B+.004);for(let ne=0;ne<9;ne++){const M=C-.32+.08*ne;j(n.ceramic,M-.026,M+.026,-.207,-.155,B+.004,B+.006)}for(const ne of[-1,1])for(let M=0;M<7;M++){const L=C+ne*.327,$=-.28-M*.08;j(n.ceramic,L-.026,L+.026,$,$+.05,B+.004,B+.006)}j(n.coir,C-.29,C+.29,-.81,-.22,B+.004,B+.019),j(n.painted,F,F+.022,-.46,-.38,1.16,1.25)}j(n.timberDark,K-.1,le+.1,-.25,-.19,0,X+.08);for(const C of[K,_]){const F=C+Y/2;j(n.timberDark,C+.004,F-.004,-.19,-.16,.02,X);for(const[J,U]of[[.12,.79],[.9,X-.1]]){for(const[B,O]of[[0,.134],[.017,.126]]){const ue=C+.06+B,V=F-.06-B,Q=J+B,se=U-B;for(const te of[ue,V-.017])j(n.timberDark,te,te+.017,-.16,-O,Q,se);for(const te of[Q,se-.017])j(n.timberDark,ue+.017,V-.017,-.16,-O,te,te+.017)}j(n.timber,C+.1,F-.1,-.151,-.144,J+.04,U-.04)}}for(const C of[-.055,.055])pe(_+C,y*(ke+.132),.85,.03);j(n.painted,m-.44,m+.44,-.3,0,0,.97),j(n.painted,m-.44,m+.44,-.3,0,2.08,2.65),j(n.terra,m-.46,m+.46,-.25,.065,.96,1),j(n.timberDark,m-.44,m+.44,-.25,-.17,1,2.08),d0(n,j,m-.44,m,1,2.08,-.16),d0(n,j,m,m+.44,1,2.08,-.16),j(n.ceramic,K-.245,K-.115,0,.016,1.53,1.66),j(n.painted,5.58,5.9,0,.012,.17,.38);for(let C=0;C<5;C++)j(n.painted,5.62,5.86,.012,.025,.21+C*.03,.223+C*.03)}const ce=new Fe($0(re),o.brass);ce.name="elena-brass-knobs",e.add(ce);const de=h0.signs[0],[Pe,je]=ie(v,Math.min(de.along,S-de.width/2-.05),ke);l.push({x:Pe,z:je,y:Me+de.up,nx:-v.cx,nz:-v.cz,text:de.text.join(" "),w:de.width});const Se=h0.hatch;be(n.painted,v,Se.along-Se.width/2,Se.along+Se.width/2,ke-.025,ke,Se.up-Se.height/2,Se.up+Se.height/2);for(const y of[h0.lantern.along,6.95])co(n,v,y,Mt);{const y=ie(v,-.3,ke+.3),_=ie(v,-.3,-ke-.3),Y=_[0]-y[0],X=_[1]-y[1],G=Math.hypot(Y,X),j=[Y/G,X/G];Lt(n,{p:y,d:j,n:[j[1],-j[0]],len:G,H:w})}{const y=I0.gateway,_=y.opening[1],Y=y.thickness/2,X=new xt;X.moveTo(-_-.16,0),X.lineTo(-_,0),X.lineTo(-_,y.archSpring),X.absellipse(0,y.archSpring,_,y.archCrown-y.archSpring,Math.PI,0,!0,0),X.lineTo(_,0),X.lineTo(_+.16,0),X.lineTo(_+.16,y.top-.13),X.quadraticCurveTo(0,y.top+.13,-_-.16,y.top-.13);const G=new bt(X,{depth:y.thickness,bevelEnabled:!1,curveSegments:24});G.rotateY(Math.atan2(Ye.ax,Ye.az));const[j,K]=ie(Ye,-Y,0);G.translate(j,0,K),g.push(G);const le=new xt,m=y.top-.13;le.moveTo(-.98,m-.02),le.quadraticCurveTo(0,m+.27,.98,m-.02),le.lineTo(.98,m+.065),le.quadraticCurveTo(0,m+.355,-.98,m+.065);const b=new bt(le,{depth:.42,bevelEnabled:!1,curveSegments:24}),[E,I]=ie(Ye,-.21,0);b.rotateY(Math.atan2(Ye.ax,Ye.az)).translate(E,0,I),g.push(b);for(const[V,Q,se]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const te=se/2;be(n.ironB,Ye,V-te,V+te,Q-te,Q+te,0,.004),be(n.rubber,Ye,V-te+.011,V+te-.011,Q-te+.011,Q+te-.011,.004,.007),be(n.ironB,Ye,V-.016,V+.016,Q-.04,Q+.04,.007,.009)}for(const V of y.points){const Q=Le(Ye,V[0],V[1])[1],se=Math.sign(Q),te=(xe,Ne,Ze,Ke,b0,q0,B0)=>be(xe,Ye,Ne,Ze,Math.min(Ke*se,b0*se),Math.max(Ke*se,b0*se),q0,B0);te(n.stucco,-Y,Y,_+.15,Math.abs(Q),0,y.height),te(n.painted,-Y-.025,Y+.025,_+.14,Math.abs(Q),1.99,2.06);for(let xe=0;xe<=8;xe++){const Ne=-.9+.091*xe,Ze=xe===0||xe===8?.018:.009;te(n.ironG,Ne-Ze,Ne+Ze,_-.044,_-.016,.045,1.99)}for(const xe of[.045,.26,1.01,1.78,1.96])te(n.ironG,-.92,-.15,_-.05,_,xe,xe+.032);for(const xe of[.23,1.54])te(n.ironB,-.22,-.1,_-.06,_+.04,xe,xe+.07);const ne=se>0?1.36:1.15;te(n.painted,.13,8.75,ne,ne+.18,0,se>0?2.78:1.88),te(n.painted,.13,8.75,ne-.025,ne+.205,1.87,1.94);const M=se>0?2.55:1.02,L=se>0?1.62:1.07;te(n.timberDark,M,M+L,ne-.03,ne,.62,2.02);for(let xe=0;xe<28;xe++)te(n.timber,M,M+L,ne-.045,ne-.03,.63+xe*.049,.67+xe*.049);te(n.painted,M-.065,M+L+.065,ne-.22,ne,.51,.6),te(n.terra,M-.08,M+L+.08,ne-.24,ne,.6,.635);for(let xe=0;xe<=12;xe++){const Ne=M+L*xe/12;te(n.ironG,Ne-.011,Ne+.011,ne-.212,ne-.19,.63,2.07)}for(const xe of[.7,1.46,2.04]){te(n.ironG,M,M+L,ne-.22,ne-.18,xe,xe+.028);for(const Ne of[M,M+L])te(n.ironG,Ne-.012,Ne+.012,ne-.2,ne,xe,xe+.028)}for(const xe of[1.3,2.2,4.7,5.6,6.5,7.4])te(n.painted,xe-.4,xe+.4,.79,ne,0,.31),te(n.coir,xe-.36,xe+.36,.84,ne-.05,.31,.32);const[$,fe]=ie(Ye,.16,se*1.01),[he,De]=ie(Ye,.16,se*2.38);u.push({p:[$,fe],q:[he,De],n:[-Ye.ax,-Ye.az],top:2.42,base:1.65})}const C=uo.walls.find(V=>V.id==="elena-north-corner-patio-wall");for(let V=0;V<2;V++){const Q=C.points[V],se=C.points[V+1],te=Math.hypot(se[0]-Q[0],se[1]-Q[1]),ne=[(se[0]-Q[0])/te,(se[1]-Q[1])/te],M=[ne[1],-ne[0]],L={p:Q,d:ne,n:M,H:C.height},$=et(L);$(n.stucco,V===1?.012:-.12,te,-C.thickness,0,0,C.height),$(n.painted,-.14,te+.14,-C.thickness-.03,.04,C.height,C.height+.065);const fe=(he,De=0)=>[Q[0]+he*ne[0]+De*M[0],Q[1]+he*ne[1]+De*M[1]];if(V)U1(n,$,Dt.lamp.at,Dt.lamp.y-.33,s,L);else{const{centre:he,y:De,tileW:xe,words:Ne,gap:Ze}=Dt.sign,[Ke,b0]=fe(he-.04);l.push({x:Ke,z:b0,y:De,nx:M[0],nz:M[1],text:Ne.join(" "),w:Ne.join("").length*xe+2*Ze});const q0=C.doors[0],B0=Math.hypot(q0.at[0]-Q[0],q0.at[1]-Q[1]);for(let tt=0;tt<10;tt++){const ot=B0+q0.width*(tt/10-.5);$(n.timberDark,ot,ot+q0.width/10-.003,0,.046,0,q0.height)}$(n.ironB,B0-.07,B0-.035,.04,.1,1.07,1.14)}for(const he of Dt.climbers.filter(De=>De.segment===V))u.push({p:fe(he.from),q:fe(he.to),n:M,top:he.base+he.height-.17,base:he.base,stemAt:V===0?.36:void 0})}const F=y0.doorWidth/2;be(n.painted,i,-2.5/2,y0.wallWidth/2,-.09,.09,0,y0.wallHeight+y0.rise);for(const V of y0.steps){be(n.painted,i,-V.width/2,V.width/2,V.front,V.back,0,V.top-.02);for(let Q=0;Q<6;Q++){const se=V.width*(Q/6-.5);be(n.terra,i,se,se+V.width/6-.004,V.front,V.back-.004,V.top-.02,V.top)}}for(let V=0;V<9;V++){const Q=F*(2*V/9-1);be(n.timberDark,i,Q,Q+2*F/9-.003,-.115,-.086,y0.rise,y0.rise+y0.doorHeight)}for(const V of[-F-y0.frame.width,F])be(n.painted,i,V,V+y0.frame.width,-.15,.1,0,2.36);be(n.painted,i,-.55,.55,-.19,.14,2.35,2.425),be(n.ironB,i,.21,.27,-.165,-.11,1.31,1.37);const J=uo.walls.find(V=>V.id==="cervantes-north-garden-wall-west"),[U,B]=J.points,O=Qe(B,[U[0]-B[0],U[1]-B[1]]),ue=Math.hypot(U[0]-B[0],U[1]-B[1]);be(n.painted,O,0,ue,-.11,.11,0,J.height+ze),be(n.painted,O,0,ue,-.14,.14,J.height+ze,J.height+ze+.065);for(const V of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])u.push({p:ie(O,V,-.13),q:ie(O,V+2.12,-.13),n:[-O.cx,-O.cz],top:2.75,base:1.25});for(const V of[-.535,-.175])be(n.ironB,Xe,-1.015,-.665,V-.175,V+.175,0,.004),be(t,Xe,-1.004,-.676,V-.164,V+.164,.004,.006);U0.forEach((V,Q)=>{const se=ze*(Q+1)/U0.length;be(n.painted,Xe,V,U0[Q+1]??s0,.02,.78,0,se-.005),be(t,Xe,V-.016,V+.095,.01,.78,se-.043,se+.004)})}ns(n,o,e,l,u);const Te=Be,q=6.05;be(n.stucco,Te,m0,a0,-Re-.3,-Re,0,q),be(n.stucco,Te,m0,a0,Re,Re+.3,0,q),be(n.painted,Te,m0,a0,-Re,Re,M0,M0+.25),be(n.stucco,Te,m0,a0,-Re-.3,Re+.3,q-.2,q),n.soffit.horizontal(P0(Te,m0,a0,-Re,Re),M0,!1),g.push(st(Te,m0-.3,Re+.3,0,q,Re-.1,ze+1.48,.3)),g.push(st(Te,a0-.3,Re+.3,0,q,1.1,ze+1.73,.3));{const[y,_]=ie(Te,3.4,0);co(n,Te,3.4,M0),r.push({x:y,y:M0-.39,z:_}),s.push({x:y,y:M0-.39,z:_,hanging:!0});const Y=ie(Te,m0-.3,-Re-.3),X=ie(Te,m0-.3,Re+.3),G=X[0]-Y[0],j=X[1]-Y[1],K=Math.hypot(G,j),le=[G/K,j/K];Lt(n,{p:Y,d:le,n:[le[1],-le[0]],len:K,H:q});const m=ie(Te,1.68,Re-.01);l.push({x:m[0],y:ze+1.74,z:m[1],nx:-Te.cx,nz:-Te.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const b of[-1,1]){const E=(I,C,F,J,U,B,O)=>be(I,Te,C,F,b*Re-Math.max(b*J,b*U),b*Re-Math.min(b*J,b*U),ze+B,ze+O);E(n.painted,m0,7.1,0,.045,0,.14),E(n.timberDark,2.24,3.96,0,.084,0,2.3),E(n.painted,2.18,4.02,0,.26,0,.095),E(n.terra,2.23,3.97,.08,.24,.095,.11);for(const I of[2.33,3.11]){E(n.timber,I,I+.76,.084,.11,.11,2.22);for(const[C,F]of[[.2,.86],[.97,2.13]])E(n.timberDark,I+.08,I+.68,.11,.132,C,F),E(n.timber,I+.11,I+.65,.132,.145,C+.035,F-.035)}for(const I of[3.02,3.16])E(n.ironB,I,I+.034,.11,.19,.92,.98);E(n.timberDark,5.13,5.91,0,.035,1,2.08);for(let I=0;I<18;I++)E(n.timber,5.16,5.88,.035,.056,1.04+.055*I,1.08+.055*I);E(n.terra,5.08,5.96,0,.13,.96,1)}}{const y=x0.find(I=>I.id==="miguel-inner"),_=y.pts[y.pts.length-2],Y=y.pts[y.pts.length-1],X=Qe(_,[Y[0]-_[0],Y[1]-_[1]]),G=Math.hypot(Y[0]-_[0],Y[1]-_[1]);g.push(st(X,G-.6,2.6,0,3.6,.85,ze+2,.35));for(const I of[-1,1]){const C=(U,B,O,ue,V,Q,se)=>be(U,Ue,B,O,I>0?ue:-V,I>0?V:-ue,ze+Q,ze+se);C(n.painted,-.36,f0-.94,1.27,1.55,0,3.4),C(n.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const U of[1.14,1.85]){for(const[B,O]of[[.12,.84],[.95,2.15]])C(n.timber,U,U+.65,1.18,1.2,B,O);C(n.ironB,U+.53,U+.58,1.13,1.19,.89,.95)}C(n.painted,1.03,2.63,1.03,1.265,0,.08);const F=ie(Ue,f0-1,I*.54),J=ie(Ue,f0-1,I*1.7);u.push({p:F,q:J,n:[-Ue.ax,-Ue.az],top:3.28,base:2.48})}n.soffit.horizontal(P0(Ue,-.35,f0,-1.27,1.27),M0,!1),be(n.painted,Ue,-.35,f0,-1.4,1.4,M0,M0+.24);for(const I of[2.55,7.35])co(n,Ue,I,M0);for(const I of[-1,1]){const C=1.27*I,F=Math.min(C,C-I*.05),J=Math.max(C,C-I*.05);be(n.timberDark,Ue,6.35,7.26,F,J,ze,ze+2.14);for(let U=0;U<3;U++)be(n.timber,Ue,6.43,7.18,F-.02,J+.02,ze+.16+U*.63,ze+.71+U*.63)}g.push(st(Ue,f0-1.18,1.55,0,4,1.05,ze+1.68,.24));const j=ie(X,G-.6,2.6),K=ie(X,G-.6,-2.6),le=K[0]-j[0],m=K[1]-j[1],b=Math.hypot(le,m),E=[le/b,m/b];Lt(n,{p:j,d:E,n:[E[1],-E[0]],len:b,H:3.6})}const oe=(y,_)=>{const[Y,X]=Le(Xe,y,_);return Y>-.95&&Y<4.3&&X<0},ve=(y,_)=>p1(p,y,_),me=(y,_)=>l0(n0[1],y,_,.35)||l0(n0[2],y,_,.35)||l0(n0[3],y,_,.35)||l0(n0[0],y,_,.1);for(const y of x0){let _=0;for(let Y=0;Y+1<y.pts.length;Y++){const X=y.pts[Y],G=y.pts[Y+1],j=Math.hypot(G[0]-X[0],G[1]-X[1]),K=[(G[0]-X[0])/j,(G[1]-X[1])/j];for(const le of[-1,1]){const m=[-K[1]*le,K[0]*le],b=.3;let E=null,I=null;const C=J=>{if(E===null)return;const U=E,B=J,O=X[0]+K[0]*((U+B)/2)+m[0]*(y.hw+.06),ue=X[1]+K[1]*((U+B)/2)+m[1]*(y.hw+.06),V=_1(O,ue);if(y.id==="cervantes"&&le>0&&(Y===2||Y===1&&U>j-1.3)){E=null;return}if(y.id==="cervantes"&&Y===2){const Q=(te,ne,M)=>[X[0]+K[0]*te+m[0]*ne,M,X[1]+K[1]*te+m[1]*ne],se=[U,...U<s0&&B>s0?[s0]:[],B];for(let te=1;te<se.length;te++){const ne=se[te-1],M=se[te],L=.18+ze*Math.min(1,ne/s0),$=.18+ze*Math.min(1,M/s0),fe=le>0?.75:.87,he=1.62-fe;n.painted.quad(Q(ne,fe,L),Q(ne,he,L),Q(M,he,$),Q(M,fe,$)),n.painted.quad(Q(ne,fe,0),Q(ne,fe,L),Q(M,fe,$),Q(M,fe,0)),n.painted.quad(Q(M,he,0),Q(M,he,$),Q(ne,he,L),Q(ne,he,0))}E=null;return}n.painted.obox(O,ue,K[0],K[1],B-U,.12,0,V+.2),E=null},F=J=>{if(I===null)return;const U=I,B=J;if(B-U>.5){const O=y.front+.13,ue=X[0]+K[0]*((U+B)/2)+m[0]*O,V=X[1]+K[1]*((U+B)/2)+m[1]*O,Q=y.id==="cervantes"&&mo(ue,V)?go([n.stucco.idx,n.painted.idx]):void 0,se=1.85;n.stucco.obox(ue,V,K[0],K[1],B-U,.26,-.02,se),n.painted.obox(ue,V,K[0],K[1],B-U+.02,.32,se,se+.06),n.painted.obox(ue,V,K[0],K[1],B-U,.2,se+.06,se+.12),Q==null||Q();const te=[X[0]+K[0]*U+m[0]*y.front,X[1]+K[1]*U+m[1]*y.front],ne=[X[0]+K[0]*B+m[0]*y.front,X[1]+K[1]*B+m[1]*y.front];u.push({p:te,q:ne,n:[-m[0],-m[1]],top:se+.1})}I=null};for(let J=0;J<j;J+=b){const U=J+b/2,B=X[0]+K[0]*U+m[0]*(y.hw+.06),O=X[1]+K[1]*U+m[1]*(y.hw+.06);let ue=!ve(B,O)&&!me(B,O);for(const Ke of x0)Ke!==y&&V0(Ke,B,O).d<Ke.hw+.1&&(ue=!1);for(const Ke of n0)l0(Ke,B,O,.05)&&(ue=!1);B>ye.x0&&B<ye.x1&&O>ye.z0&&O<ye.z1&&(ue=!1);const V=y.id==="pool-link"||y.id==="elena-north"&&U<G1+8.8,Q=y.id==="cervantes"&&le>0&&Math.abs(Le(i,B,O)[0])<.72,se=y===I1||y===Fo&&(Y>0||U>29.6||U<(le>0?18.6:10)),te=y.id==="cervantes"&&le<0&&oe(B,O);(Q||V||se||te)&&(ue=!1);const ne=y.id==="cervantes"&&mo(B,O);ue&&!ne&&E===null&&(E=J),(!ue||ne)&&C(J);const M=X[0]+K[0]*U+m[0]*(y.front+.15),L=X[1]+K[1]*U+m[1]*(y.front+.15);let $=!ve(M,L)&&!me(M,L)&&!zo(M,L,.3);for(const Ke of x0)Ke!==y&&V0(Ke,M,L).d<Ke.front+.05&&($=!1);Math.hypot(M+145.08,L-52.69)<3.3&&($=!1),(se||te||V||y.id==="elena-north"&&le>0&&U>33||y.id==="cervantes"&&le>0&&_+U>12.5)&&($=!1),$&&I===null&&(I=J),$||F(J);const fe=(y.hw+.15+y.front)/2,he=X[0]+K[0]*U+m[0]*fe,De=X[1]+K[1]*U+m[1]*fe,[xe,Ne]=Le(Xe,he,De);!(xe>-.8&&xe<4.2&&Ne<-.7&&Ne>-3)&&ue&&!ve(he,De)&&!zo(he,De,.1)&&Math.round(U/b)%2===0&&c.push({x:he,z:De,nx:m[0],nz:m[1],width:y.front-y.hw-.2,lane:y.id,s:_+U})}C(j),F(j)}_+=j}}n.painted.obox((ye.x0+ye.x1)/2,ye.z1+.1,1,0,ye.x1-ye.x0,.2,0,.5);const ae=(y,_,Y=!0,X="")=>{if(!y.vertexCount)return;const G=new Fe(y.build(),_);G.castShadow=Y,G.receiveShadow=!0,G.name=X,e.add(G)};ae(a,j1(),!0,"eva-whitewash"),ae(n.stucco,o.stucco,!0,"stucco"),ae(n.painted,o.painted,!0,"painted"),ae(n.glass,o.glass,!1,"glass"),ae(n.timber,o.timber,!0,"timber"),ae(n.timberDark,o.timberDark,!0,"timberDark"),ae(n.ironG,o.ironGreen,!0,"ironG"),ae(n.ironB,o.ironBlack,!0,"ironB"),ae(n.terra,o.terracotta,!0,"terra"),ae(n.eaveClay,o.pot,!0,"eave-course"),ae(n.roof,o.roof,!0,"roof"),ae(n.soffit,o.painted,!1,"soffit"),ae(n.lantern,o.lanternPane,!1,"lantern"),ae(n.pane,o.lanternPane,!1,"lantern-panes");{const y=new ho(.032,12,8);for(const _ of r){const Y=new Fe(y,o.bulb);Y.position.set(_.x,_.y,_.z),Y.scale.set(1,1.35,1),e.add(Y)}}if(ct.length){const y=new Fe($0(ct),o.ironBlack);y.castShadow=!0,y.receiveShadow=!0,y.name="lantern-iron",e.add(y)}if(wt.length){const y=new Fe($0(wt),o.terracotta);y.castShadow=!0,y.receiveShadow=!0,y.name="tile-mouths",e.add(y)}ae(t,o.junctionStone,!0,"elena-inserts"),ae(n.ceramic,o.ceramicBlue,!1,"ceramic"),ae(n.awning,o.awning,!0,"awnings"),ae(n.shutterG,o.timberGreen,!0,"shutters-green"),ae(n.coir,o.coir,!1,"doormats"),ae(n.hose,o.hose,!0,"hose"),ae(n.rubber,o.rubber,!1,"rubber");for(const[y,_]of g.entries()){const Y=new Fe(_,y<2?o.painted:o.stucco);Y.castShadow=!0,Y.receiveShadow=!0,e.add(Y)}{const[y,_]=ie(qe,u0/2,0),[Y,X]=ie(Be,a0/2,0),G=K=>Math.min(Math.hypot(K[0]-y,K[1]-_),Math.hypot(K[0]-Y,K[1]-X)),j=Ut.slice().sort((K,le)=>G(K)-G(le)).slice(0,24);we.uStains.value.forEach((K,le)=>j[le]?K.set(j[le][0],j[le][1],j[le][2],j[le][3]):K.set(0,0,0,0))}return{group:e,masses:p,lanterns:s,climbers:u,beds:c,signs:l,bulbs:r}}function gs(){return{stucco:a1(),stuccoWarm:a1(new ge(1,.97,.92),"stuccoWarm"),painted:qa(),glass:_a(),timber:Rt(new ge(.3,.15,.07),"timber"),timberDark:Rt(new ge(.16,.085,.045),"timberDark"),timberBench:Rt(new ge(.11,.07,.045),"timberBench"),ironGreen:So(new ge(.035,.085,.055),"ironGreen"),ironBlack:So(new ge(.018,.018,.02),"ironBlack"),terracotta:Ra(),rubber:Ga(),roof:Ia(),leaves:no("leaves",.72),bracts:no("bracts",.6),fronds:no("fronds",.5),bark:s1(),palmBark:s1(new ge(.24,.19,.13),"palmbark"),pot:Fa(),ceramicBlue:Ht(null,new ge(.55,.62,.78),"ceramicBlue"),ceramicWhite:Ht(null,new ge(.8,.8,.76),"ceramicWhite"),coping:ja(),steel:Ua(),water:Va(),poolTile:Oa(),awning:La(),lantern:r1(7),lanternPane:Ba(),bulb:r1(55),foliageCore:Wa(),brass:Na(),lawnLime:Ge({key:"elena-rim",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise(wp*185.);
  float mottling = fbm2(wp.xz*13.+wp.y*5.);
  float stain = (1.-smoothstep(.015,.095,uv.y+.025*(mottling-.5)))*(1.-max(0.,wn.y));
  float chips = smoothstep(.65,.83,.7*grain+.3*mottling);
  float dirt = smoothstep(.49,.73,mottling+.24*(grain-.5))*(1.-smoothstep(.02,.082,uv.y));
  s.albedo = mix(vec3(.88,.835,.75),vec3(.32,.265,.19),min(1.,.78*stain+chips*.38+.54*dirt))
             *(.8+.22*mottling+.14*grain);
  s.rough=.91;
  s.height=.00075*grain+.0011*mottling-.001*chips;
  return s;
}`}),junctionStone:Ge({key:"elena-aggregate",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise(wp*410.);
  float stone = smoothstep(.20,.66,vnoise(wp*295.));
  s.albedo = mix(vec3(.138,.127,.11),vec3(.66,.64,.58),stone)*(.82+.40*grit);
  s.rough=.94;
  s.height=.001*(grit+stone);
  return s;
}`}),lawn:Ge({key:"elena-turf",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise2(wp.xz * 138.);
  float dry = smoothstep(0.36,0.77,fbm2(wp.xz*1.24)+0.15*(grain-0.52));
  s.albedo = mix(vec3(0.095,0.175,0.042),vec3(0.30,0.235,0.087),dry)*(0.68+0.58*grain);
  s.rough=0.94;
  s.height=grain*0.003;
  return s;
}`}),cushion:at(new ge(.72,.68,.6),"cushion"),lounger:at(new ge(.75,.74,.72),"loungerframe"),lifeRing:at(new ge(.75,.12,.06),"lifering"),lifeRingWhite:at(new ge(.8,.8,.78),"liferingw"),soil:at(new ge(.12,.08,.05),"soil"),timberGreen:Rt(new ge(.035,.11,.06),"timberGreen"),coir:Ha(),hose:at(new ge(.03,.22,.06),"hose"),soilMound:Ya()}}function g1(o,t,e,a){const n=new Ce,r=new Ce,s=new Ce;s.horizontal(t,Pa);const u=t.map(([i,l],f)=>{const[h,p]=t[(f+t.length-1)%t.length],[d,v]=t[(f+1)%t.length],w=Math.hypot(v-p,d-h);return(x,P)=>[i+(v-p)*x/w,P,l-(d-h)*x/w]});let c=0;for(let i=0;i<t.length;i++){const l=(i+1)%t.length,f=u[i],h=u[l],p=c+Math.hypot(t[i][0]-t[l][0],t[i][1]-t[l][1]);r.quadUV(f(0,-.4),h(0,-.4),h(0,0),f(0,0),[c,-.4],[p,-.4],[p,0],[c,0]);const d=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let v=1;v<d.length;v++){const w=d[v-1],x=d[v];n.quadUV(f(...w),h(...w),h(...x),f(...x),[c,0],[p,0],[p,.03],[c,.03])}c=p}for(const[i,l,f]of[[r,e.poolTile,"mosaic"],[n,e.coping,"coping"],[s,e.water,"water"]]){const h=new Fe(i.build(),l);h.name=a+"-"+f,h.receiveShadow=!0,h.castShadow=f==="coping",o.add(h)}}function ws(o){const t=new O0;t.name="pool-gardens";const e=[];g1(t,Lo,o,"north"),g1(t,Io,o,"middle");const a=[],n=(x,P=.022)=>{const S=new hn(x.map(z=>new ee(...z)));a.push(new dn(S,x.length*7,P,10,!1))},r=(x,P)=>{a.push(new z0(.055,.07,.028,16).translate(x,.014,P))};function s(x,P,S){const[z,A]=S,g=P[0]-x[0],k=P[1]-x[1],T=Math.hypot(g,k);for(const H of[-1,1]){const[N,R]=H<0?x:P,W=z+g*H/2,re=A+k*H/2;r(N,R),n([[N,0,R],[N,.59,R],[(N+W)/2,.79,(R+re)/2],[W,.56,re],[W,-.96,re]]),e.push({x:N,z:R,r:.09})}for(const H of[-.12,-.44,-.76])a.push(new yt(T,.028,.1).rotateY(-Math.atan2(k,g)).translate(z,H,A))}s([-178.11,23.3],[-177.61,23.28],[-177.88,22.37]),s([-172.45,17.46],[-172,17.43],[-172.72,16.35]),s([-134.86,92.71],[-134.94,92.21],[-134.17,92.55]);for(const[x,P,S,z]of[[-179.26,17.59,.44,.898],[-125.17,87.38,.25,.968]])for(const A of[-.35,.35]){const g=(T,H)=>[x+T*S-A*z,H,P+T*z+A*S],k=g(-.35,0);r(k[0],k[2]),n([k,g(-.35,.68),g(-.21,.86),g(.12,.8),g(.95,.39),g(1.11,.21),g(1.11,-.74)]),e.push({x:k[0],z:k[2],r:.08})}for(const x of[90.21,90.59])r(-121.7,x),n([[-121.7,0,x],[-121.7,1.8,x],[-121.7-.03,1.99,x],[-121.7-.19,2.13,x],[-121.7-.33,2.13,x],[-121.7-.36,2.09,x]],.024),a.push(new z0(.031,.068,.046,20).translate(-121.7-.36,2.07,x)),a.push(new z0(.027,.03,.07,16).rotateZ(Math.PI/2).translate(-121.7-.041,1.04,x)),e.push({x:-121.7,z:x,r:.07});const u=new Ce;u.box(-136.69,0,92.81,-136.31,.006,93.19);const c=new z0(.14,.14,.008,48).translate(-135.1,.004,93.7),i=new Fe($0([u.build(),c]),o.coping);i.receiveShadow=!0,t.add(i);const l=new z0(.15,.15,.006,48).translate(-136.5,.009,93),f=new z0(.012,.012,.003,12).translate(-135.02,.009,93.7),h=new Fe($0([l,f]),o.ironBlack);h.receiveShadow=!0,t.add(h);for(const x of[.054,.079,.104,.129])a.push(new At(x,.004,6,48).rotateX(Math.PI/2).translate(-136.5,.013,93));for(let x=0;x<4;x++)a.push(new yt(.27,.005,.008).rotateY(x*Math.PI/4).translate(-136.5,.014,93));a.push(new z0(.042,.042,.01,24).translate(-136.5,.015,93));const p=[],d=[];for(const[x,P]of[[-181.36,16],[-170.94,16.86],[-178.35,24.68],[-121.37,89.15],[-135.77,95.35]]){const S=Math.atan2((P>80?-128.57:-176.66)-x,(P>80?91.95:20.09)-P);r(x,P),a.push(new z0(.025,.031,1.23,12).translate(x,.615,P));const z=A=>A.translate(0,0,.104).rotateY(S).translate(x,.92,P);a.push(new yt(.042,.04,.21).rotateY(S).translate(x+.08*Math.sin(S),1.135,P+.08*Math.cos(S))),p.push(z(new At(.287,.064,14,56)));for(let A=0;A<4;A++)d.push(z(new At(.287,.066,14,6,.32).rotateZ(A*Math.PI/2-.16))),d.push(z(new At(.351,.006,6,16,Math.PI/2).rotateZ(A*Math.PI/2)));e.push({x,z:P,r:.13})}for(const[x,P]of[[a,o.steel],[p,o.lifeRing],[d,o.lifeRingWhite]]){const S=new Fe($0(x),P);S.castShadow=S.receiveShadow=!0,t.add(S)}const v=new Ce,w=new Ce;v.box(-.55,0,-.45,.55,.51,.45),v.box(-.575,.51,-.475,.575,.57,.475);for(const x of[-1,1]){const P=x*.265;w.box(P-.235,.048,.45,P+.235,.477,.454);for(let S=0;S<10;S++)v.box(P-.228,.062+.04*S,.454,P+.228,.09+.04*S,.472);w.box(P-.02,.38,.471,P+.02,.42,.485)}for(const[x,P]of[[v,o.painted],[w,o.ironBlack]]){const S=new Fe(x.build(),P);S.position.set(-171.28,0,19.6),S.rotation.y=40.1*Math.PI/180,S.castShadow=S.receiveShadow=!0,t.add(S)}return e.push({x:-171.28,z:19.6,r:.72}),{group:t,obstacles:e}}function xs(o,t){const a=Math.max(96,Math.round(512/t*.22)),n=document.createElement("canvas");n.width=512,n.height=a;const r=n.getContext("2d");r.fillStyle="#e9e6dc",r.fillRect(0,0,512,a);const s=Math.max(1,Math.round(t/.15));r.strokeStyle="rgba(120,120,110,0.55)",r.lineWidth=2;for(let c=1;c<s;c++)r.beginPath(),r.moveTo(c/s*512,0),r.lineTo(c/s*512,a),r.stroke();if(r.strokeStyle="#1d3f8f",r.lineWidth=a*.06,r.strokeRect(a*.07,a*.07,512-a*.14,a-a*.14),r.fillStyle="#1d3f8f",r.font="600 "+Math.round(a*.5)+"px Georgia, 'Times New Roman', serif",r.textAlign="center",r.textBaseline="middle",r.fillText(o,512/2,a*.54,512*.86),o==="CALLE ELENA 18 36"){r.clearRect(0,0,512,a);let c=0;for(const i of o.split(" ")){const l=i.length*34;r.fillStyle="#14181e",r.fillRect(c,15,l,66),r.fillStyle="#faf9ed",r.font="bold 44px Georgia, serif",r.fillText(i,c+l/2,50,l-6),c+=l+12}}if(o==="CALLE DE ELENA"||o==="CALLE MIGUEL 1 19"){const c=o.includes("MIGUEL"),i=512/o.length;r.clearRect(0,0,512,a),r.font="bold "+Math.round(a*.81)+"px Georgia, serif",[...o].forEach((l,f)=>{l!==" "&&(r.fillStyle=c?"#181923":"#fffced",r.fillRect(f*i+1,0,i-2,a),r.fillStyle=c?"#fffced":"#171827",r.fillText(l,(f+.5)*i,a*.54,i-5))})}const u=new Eo(n);return u.colorSpace=k1,u.anisotropy=4,u}function Ft(o,t=18){return new P1(o.map(([e,a])=>new e0(e,a)),t)}function bs(o,t){const e=new O0;e.name="props";const a=[],n=[];for(const l of t.signs){const f=l.text.length<=3?.18:.22,h=new T1(l.w,f),p=Ht(xs(l.text,l.w),new ge(.8,.8,.76),"sign-"+l.text.replace(/\s/g,"")),d=new Fe(h,p);d.position.set(l.x+l.nx*.012,l.y,l.z+l.nz*.012),d.lookAt(l.x+l.nx,l.y,l.z+l.nz),e.add(d)}const r=Ft([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),s=Ft([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),u=Ft([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),c=Ft([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),i=(l,f,h,p,d="none",v=!1)=>{const w=new Fe(v?u:p?r:s,v?o.ceramicBlue:o.pot);w.position.set(l,f+.03,h);const x=new Fe(c,o.pot);x.position.set(l,f,h),x.scale.setScalar(p?1:.7),x.receiveShadow=!0,e.add(x),w.rotation.y=l*3.1,w.castShadow=!0,w.receiveShadow=!0,e.add(w);const P=p?.5:v?.55:.31;a.push({x:l,y:f+P+(p?.45:.26),z:h,r:p?.48:.28,n:p?520:180,flower:d}),n.push({x:l,z:h,r:p?.38:.25})};for(const l of[-1,1]){const[f,h]=ie(qe,8.25,l);i(f,Me,h,!0)}for(const[l,f]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[h,p]=ie(qe,l,f);i(h,Me,p,!1);for(let d=0;d<3;d++){const[v,w]=ie(qe,l+.24*d,f);a.push({x:v,y:Me+.81+d*.23+(f>0?.12:0),z:w,r:.34+.03*d,n:235})}}for(const[l,f,h]of[[1.78,-Re+.35,!0],[1.68,Re-.35,!0],[5.6,-Re+.3,!1]]){const[p,d]=ie(Be,l,f);i(p,ze,d,h,"none",!h)}for(const l of[-1,1]){const[f,h]=ie(Ue,f0-1.72,l*.86);i(f,ze,h,!1,"red")}for(const[l,f]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])i(l,0,f,!1,"red");{const l=new Ce,[f,h]=ie(Be,5.75,Re-.28),p=Be.ax,d=Be.az;for(let w=-2;w<=2;w++)l.obox(f+Be.cx*w*.082,h+Be.cz*w*.082,p,d,1.5,.074,.42,.46);for(const w of[.55,.67,.79])l.obox(f+Be.cx*.17,h+Be.cz*.17,p,d,1.5,.045,w,w+.105);for(const w of[-.65,.65])l.obox(f+p*w,h+d*w,p,d,.06,.4,0,.42),l.obox(f+p*w+Be.cx*.17,h+d*w+Be.cz*.17,p,d,.05,.05,.42,.9);const v=new Fe(l.build().translate(0,ze,0),o.timberBench);v.castShadow=!0,v.receiveShadow=!0,e.add(v),n.push({x:f+p*.5,z:h+d*.5,r:.35},{x:f-p*.5,z:h-d*.5,r:.35})}return{group:e,balls:a,obstacles:n}}const ys=`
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
}`,Ss=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function Ms(o){const t=new O0;t.name="motes";const e=[];for(const n of o){const r=new Float32Array(n.n*3),s=new Float32Array(n.n*4);for(let d=0;d<n.n;d++)s[d*4]=Math.random(),s[d*4+1]=Math.random(),s[d*4+2]=Math.random(),s[d*4+3]=Math.random();const u=new C0;u.setAttribute("position",new Bo(r,3)),u.setAttribute("aSeed",new Bo(s,4));const c=n.a1-n.a0,i=n.c1-n.c0,l=new qo({vertexShader:ys,fragmentShader:Ss,uniforms:{uTime:we.uTime,uSunColor:we.uSunColor,tShadow:{value:null},uShadowMat:{value:new T0},uBoxMin:{value:new ee(0,n.y0,0)},uBoxSize:{value:new ee(c,n.y1-n.y0,i)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:pn,depthWrite:!1,transparent:!0}),f=new vn(u,l);f.frustumCulled=!1;const[h,p]=ie(n.f,n.a0,n.c0);f.matrixAutoUpdate=!1,f.matrix.makeBasis(new ee(n.f.ax,0,n.f.az),new ee(0,1,0),new ee(n.f.cx,0,n.f.cz)),f.matrix.setPosition(h,0,p),f.renderOrder=20,t.add(f),e.push(l)}return{group:t,bind:(n,r)=>{const s=n.shadow.map;for(const u of e)u.uniforms.tShadow.value=s?s.texture:null,u.uniforms.uShadowMat.value.copy(n.shadow.matrix),u.uniforms.uPx.value=r,u.uniforms.uBias.value=Math.abs(n.shadow.bias)*1.5+3e-4,u.visible=!!s}}}const H0=[];async function ks(o,t,e){const a=new O0;a.name="world";const n=gs(),r=()=>new Promise(q=>setTimeout(q,0));t(.05,"Laying the terracotta");const s=()=>new k0,u=q=>({value:new k0(q.ox,q.oz,q.ax,q.az)}),c={uEva:u(L0),uSouth:u(g0),uGateway:{value:new k0(Ye.ox,Ye.oz,Ye.ax,Ye.az)},uLaneA:{value:Array.from({length:16},s)},uLaneB:{value:Array.from({length:16},s)},uRectA:{value:Array.from({length:8},s)},uRectB:{value:Array.from({length:8},s)},uRectC:{value:Array.from({length:8},s)},uMatA:{value:Array.from({length:4},s)},uDeck:{value:new k0(ye.x0,ye.x1,ye.z0,ye.z1)}};let i=0;for(const q of x0){let oe=0;for(let ve=0;ve+1<q.pts.length&&i<c.uLaneA.value.length;ve++){const me=q.pts[ve],ae=q.pts[ve+1];c.uLaneA.value[i].set(me[0],me[1],ae[0],ae[1]),c.uLaneB.value[i].set(q.hw,q.front,oe,q.kind),oe+=Math.hypot(ae[0]-me[0],ae[1]-me[1]),i++}}n0.forEach((q,oe)=>{c.uRectA.value[oe].set(q.f.ox,q.f.oz,q.f.ax,q.f.az),c.uRectB.value[oe].set(q.a0,q.a1,q.c0,q.c1),c.uRectC.value[oe].set(q.kind,q.y,0,0)}),H0.length=0;{const{along:q,across:oe}=h0.pebbleMat,[ve,me]=ie(qe,(q[0]+q[1])/2,(oe[0]+oe[1])/2);H0.push([ve,me,(q[1]-q[0])/2,Math.atan2(qe.az,qe.ax)]);const[ae,y]=ie(Ue,4.85,0);H0.push([ae,y,.76,Math.atan2(Ue.az,Ue.ax)]);const[_,Y]=ie(Be,4.9,0);H0.push([_,Y,.8,Math.atan2(Be.az,Be.ax)])}H0.forEach((q,oe)=>c.uMatA.value[oe].set(q[0],q[1],q[2],q[3]));const l=Ea(c),f=new Fe(new T1(170,170).rotateX(-Math.PI/2),l);f.position.set(-160,0,50),f.receiveShadow=!0,f.name="ground",a.add(f);{const q=new C0,oe=[[1,u0,-ke,.12],[h0.level.rampLength,u0,.12,ke],[u0,He.a1,-He.hw,He.hw],[o0.a0,o0.a1+.3,-1.7,o0.hw]],ve=[],me=[];for(const[_,Y,X,G]of oe){const j=ve.length/3;for(const[K,le]of[[_,X],[Y,X],[Y,G],[_,G]]){const[m,b]=ie(qe,K,le);ve.push(m,Me,b)}me.push(j,j+2,j+1,j,j+3,j+2)}if(q.setAttribute("position",new Oe(ve,3)),q.setAttribute("normal",new Oe(ve.map((_,Y)=>Y%3===1?1:0),3)),q.setAttribute("uv",new Oe(new Array(ve.length/3*2).fill(0),2)),q.setIndex(me),q.computeVertexNormals(),q.getAttribute("normal").getY(0)<0){for(let _=0;_<me.length;_+=3)[me[_+1],me[_+2]]=[me[_+2],me[_+1]];q.setIndex(me),q.computeVertexNormals()}const y=new Fe(q,l);y.receiveShadow=!0,a.add(y)}await r();const h=new Ce,p=(q,oe,ve,me,ae,y,_=y)=>{const Y=(X,G,j)=>{const[K,le]=ie(q,X,G);return[K,j,le]};h.quad(Y(oe,me,y),Y(oe,ae,y),Y(ve,ae,_),Y(ve,me,_))},d=-1.075;p(Xe,0,s0,d,.02,0,ze);const[v,w]=ie(Xe,0,d),[x,P]=ie(Xe,s0,d),S=[-Xe.cx,0,-Xe.cz];h.tri(h.vertex([v,0,w],S,0,0),h.vertex([x,ze,P],S,s0,ze),h.vertex([x,0,P],S,s0,0)),U0.forEach((q,oe)=>p(Xe,q,U0[oe+1]??s0,.02,.77,ze*(oe+1)/U0.length)),a.add(Za(n,l)),p(Xe,s0,q1,-1.12,1.12,ze);const z=(q,oe=!1)=>{const ve=_=>Le(Xe,...ie(Be,_,q))[1],me=oe?a0:(-1.12-ve(0))/(ve(1)-ve(0)),[ae,y]=ie(Be,me,q);return[ae,ze+(oe?.001:0),y]};h.quad(z(-Re),z(Re),z(Re,!0),z(-Re,!0)),p(L0,0,_e.end,-.64,_e.across[0],0,.5),_e.risers.forEach((q,oe)=>p(L0,q,_e.risers[oe+1]??_e.end,_e.across[0],_e.across[1],.5*(oe+1)/_e.risers.length));const A=x0.find(q=>q.id==="miguel-inner");for(let q=1;q<A.pts.length;q++){const[oe,ve]=A.pts[q-1],[me,ae]=A.pts[q],y=Qe([oe,ve],[me-oe,ae-ve]);p(y,-.07,Math.hypot(me-oe,ae-ve)+.07,-1.15,1.15,ze+5e-4*q)}const g=(q,oe)=>{const[ve,me]=ie(Ue,-.35,q);if(oe)return[ve,ze+.002,me];const y=(-1.5-Le(Je,ve,me)[1])/(Ue.ax*Je.cx+Ue.az*Je.cz);return[ve+Ue.ax*y,ze,me+Ue.az*y]};h.quad(g(-1.27,!0),g(1.27,!0),g(1.27,!1),g(-1.27,!1));const k=new Fe(h.build(),l);k.receiveShadow=!0,k.name="cervantes-upper-lane",a.add(k),t(.2,"Raising the walls");const T=ms(n);T.signs.push(...Dn),a.add(T.group),a.add(ts(n,e.foliageDensity)),await r(),t(.45,"Filling the pools");const H=ws(n);a.add(H.group);const N=bs(n,T);a.add(N.group),await r();const R=[...H.obstacles,...N.obstacles],W=(q,oe)=>{const[ve,me]=Le(qe,q,oe);if(ve>=He.a1-.34&&ve<=o0.a1&&Math.abs(me)<o0.hw)return!1;const ae=ve>u0-.55?1.15:ke;let y=ve>=-1.38&&ve<He.a1-.34&&Math.abs(me)<ae-.22;if(xo(ve,me,.22)&&(y=!0),ve>=0&&ve<He.a1&&Math.abs(me)<ke&&!y)return!1;for(const I of x0){const C=V0(I,q,oe);C.d<=I.hw-.05&&C.s>=I.walk[0]&&C.s<=I.walk[1]&&(y=!0)}if(!y)for(const I of n0)l0(I,q,oe,-.22)&&(y=!0);!y&&q>ye.x0+.25&&q<ye.x1&&oe>ye.z0+.25&&oe<ye.z1-.25&&(y=!0),!y&&q>-137.65&&q<-119.7&&oe>85.8&&oe<99.3&&(y=wo(q,oe)||q>-137.58+Math.max(0,oe-89.43)*.45&&q<-121&&oe>86.3&&oe<98);const[_,Y]=Le($t,q,oe);_>=-.56&&_<4.28&&Math.abs(Y)<.31&&(y=!0);const[X,G]=Le(L0,q,oe);if(X>=0&&X<_e.end&&(G<-.6||G>_e.across[1])&&Math.abs(G)<1.4||X>2.4&&X<3.7&&Math.abs(G)>.61&&Math.abs(G)<1.4||(y=zn(q,oe)??y,ga(q,oe)||!y&&!va(q,oe))||oe>89&&oe<101&&q<-134&&q>-140&&(_0(q,oe,ko)||yn(q,oe,ko)<.22))return!1;const[j,K]=Le(Ue,q,oe);if(j>f0-1.39&&j<f0-.78&&Math.abs(K)>.8&&Math.abs(K)<1.8||j>-.78&&j<.1&&Math.abs(K)>.63&&Math.abs(K)<1.9)return!1;const[le,m]=Le(Ye,q,oe);if(le>-1&&le<.4&&Math.abs(m)>.51&&Math.abs(m)<3.9)return!1;const[b,E]=Le(Be,q,oe);if(Math.abs(b-a0+.15)<.36&&Math.abs(E)>.9&&Math.abs(E)<Re+.3||b>m0-.48&&b<m0+.15&&Math.abs(E)>1.14&&Math.abs(E)<1.94||ya(q,oe,.38)||ba(q,oe,.38))return!1;for(const I of R)if(Math.hypot(q-I.x,oe-I.z)<I.r+.2)return!1;return!0};t(.6,"Training the bougainvillea");const re=rs(n,T,e.foliageDensity,(q,oe,ve)=>zo(q,oe,ve),N.balls);a.add(re.group);for(const q of re.obstacles)R.push(q);await r();const pe=[];for(const q of T.lanterns.filter(oe=>oe.hanging)){const oe=new mn(16761993,1.3,6.5,2);oe.position.set(q.x,q.y-.9,q.z),oe.castShadow=!1,a.add(oe),pe.push(oe)}const ce=[];{const[q,oe]=ie(qe,u0/2,0);ce.push([q,oe,qe.ax,qe.az,u0/2,ke,Mt,2.4]);const[ve,me]=ie(Be,(a0+m0)/2,0),[ae,y]=ie(Ue,f0/2,0);ce.push([ae,y,Ue.ax,Ue.az,f0/2,1.27,M0,1.5]),ce.push([ve,me,Be.ax,Be.az,(a0-m0)/2,Re,M0,2.2])}ce.forEach((q,oe)=>{we.uCoverA.value[oe].set(q[0],q[1],q[2],q[3]),we.uCoverB.value[oe].set(q[4],q[5],q[6],q[7])});const de=ce.map(q=>({cx:q[0],cz:q[1],ax:q[2],az:q[3],halfLen:q[4]+1.2,halfWidth:q[5]+.2,height:q[6]+.2,density:.2}));{const q=He.a0,oe=o0.a1,[ve,me]=ie(qe,(q+oe)/2,0);de.push({cx:ve,cz:me,ax:qe.ax,az:qe.az,halfLen:(oe-q)/2,halfWidth:He.hw+.2,height:3.6,density:.18})}const Pe=(q,oe)=>{for(const ve of ce){const me=q-ve[0],ae=oe-ve[1],y=me*ve[2]+ae*ve[3],_=-me*ve[3]+ae*ve[2];if(Math.abs(y)<ve[4]&&Math.abs(_)<ve[5]+.1)return Math.min(1,(ve[4]-Math.abs(y))/2)}return 0},je=(q,oe)=>{for(const ae of H0){const y=q-ae[0],_=oe-ae[1],Y=Math.cos(ae[3]),X=Math.sin(ae[3]);if(Math.abs(Y*y+X*_)<ae[2]&&Math.abs(-X*y+Y*_)<(ae===H0[0]?.6:ae[2]*.86))return"pebble"}const[ve,me]=Le(qe,q,oe);if(xo(ve,me)&&Math.abs(me)>ke)return"tile";if(ve>0&&ve<1.65&&me>.12&&me<ke)return"rubber";for(const ae of n0)if(l0(ae,q,oe)&&ae.kind===2)return"glaze";if(wo(q,oe)||oe>85&&q>-139)return"deck";for(const ae of x0)if(V0(ae,q,oe).d<ae.hw&&ae.kind===2)return"glaze";return"tile"},Se=Ms([{f:qe,a0:.2,a1:u0,c0:-ke+.05,c1:ke-.05,y0:Me+.1,y1:Mt-.1,n:1400},{f:qe,a0:u0,a1:o0.a1,c0:-1.7,c1:o0.hw,y0:Me+.1,y1:3.3,n:1600}]);a.add(Se.group),o.add(a),t(1,"Ready");const Te=[...re.emitters,{x:yo[0],z:yo[1],kind:"pool"},{x:bo[0],z:bo[1],kind:"pool"}];return{group:a,mats:n,arch:T,walkable:W,groundY:_1,surfaceAt:je,coverAt:Pe,airs:de,lights:pe,emitters:Te,motes:Se}}class zs{constructor(t){Z(this,"x",0);Z(this,"z",0);Z(this,"yaw",0);Z(this,"pitch",0);Z(this,"eye",1.62);Z(this,"y",0);Z(this,"vx",0);Z(this,"vz",0);Z(this,"phase",0);Z(this,"crouchT",0);Z(this,"yawVel",0);Z(this,"dip",0);Z(this,"lastGround",0);Z(this,"onStep",null);Z(this,"speed",0);this.env=t}teleport(t,e,a,n,r){this.x=t,this.z=e,this.yaw=a*Math.PI/180,this.pitch=n*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(t,e),this.y=r!==void 0?r-this.eye:this.lastGround}update(t,e,a){var S;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(t,.001)*.15;const n=e.crouch?1:0;this.crouchT+=(n-this.crouchT)*Math.min(1,t*8);const r=e.crouch?.75:e.run?2.7:1.4,s=Math.sin(this.yaw),u=-Math.cos(this.yaw),c=Math.cos(this.yaw),i=Math.sin(this.yaw);let l=s*e.move.y+c*e.move.x,f=u*e.move.y+i*e.move.x;const h=Math.hypot(l,f);h>1&&(l/=h,f/=h);const p=l*r,d=f*r,v=h>.01?7:9;this.vx+=(p-this.vx)*Math.min(1,t*v),this.vz+=(d-this.vz)*Math.min(1,t*v);const w=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*t/.08));for(let z=0;z<w;z++){const A=this.vx*t/w,g=this.vz*t/w,k=this.x+A,T=this.z+g;this.env.walkable(k,T)?(this.x=k,this.z=T):this.env.walkable(k,this.z)?(this.x=k,this.vz*=.5):this.env.walkable(this.x,T)?(this.z=T,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}this.speed=Math.hypot(this.vx,this.vz);const x=this.env.groundY(this.x,this.z);Math.abs(x-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=x,this.y+=(x-this.y)*Math.min(1,t*10),this.dip*=Math.exp(-t*7);const P=this.phase;this.phase+=this.speed*t*(e.run?2.15:2.6),Math.floor(P/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((S=this.onStep)==null||S.call(this,this.speed))}apply(t,e,a){const n=this.eye-(this.eye-1.05)*this.crouchT,r=e,s=Math.min(1,this.speed/2.7),u=Math.abs(Math.sin(this.phase))*(.022+.03*s)*r*Math.min(1,this.speed/.6),c=Math.sin(this.phase)*.012*r*Math.min(1,this.speed/.6),i=Math.sin(a*1.6)*.004*r,l=Math.cos(this.yaw),f=Math.sin(this.yaw);t.position.set(this.x+l*c,this.y+n+u+i-this.dip*r,this.z+f*c),t.rotation.order="YXZ";const h=gn.clamp(-this.yawVel*.012,-.05,.05)*r+Math.sin(this.phase*.5)*.004*r*s;t.rotation.set(this.pitch+Math.sin(a*.9)*.002*r,-this.yaw,h)}}function w1(o,t,e=!1){const a=Math.floor(o.sampleRate*t),n=o.createBuffer(2,a,o.sampleRate);for(let r=0;r<2;r++){const s=n.getChannelData(r);let u=0,c=0,i=0;for(let l=0;l<a;l++){const f=Math.random()*2-1;e?(u=.99765*u+f*.099,c=.963*c+f*.2965,i=.57*i+f*1.0526,s[l]=(u+c+i+f*.1848)*.18):s[l]=f}}return n}function x1(o,t,e){const a=Math.floor(o.sampleRate*t),n=o.createBuffer(2,a,o.sampleRate);for(let r=0;r<2;r++){const s=n.getChannelData(r);for(let u=0;u<a;u++){const c=u/o.sampleRate;s[u]=(Math.random()*2-1)*Math.pow(1-c/t,3)*.5}for(const u of e){const c=Math.floor((u+r*.0031)*o.sampleRate);c<a&&(s[c]+=.6*(1-u/t))}}return n}class Ps{constructor(t){Z(this,"ctx",null);Z(this,"master");Z(this,"dry");Z(this,"wetIn");Z(this,"wetOut");Z(this,"passageSend");Z(this,"courtSend");Z(this,"noise");Z(this,"pink");Z(this,"cicadas",[]);Z(this,"pools");Z(this,"poolGain");Z(this,"poolPanner");Z(this,"outside");Z(this,"nextSong",0);Z(this,"nextVoice",0);Z(this,"birds");Z(this,"whistle");Z(this,"enabled",!0);this.pools=t.filter(e=>e.kind==="pool"),this.birds=t.filter(e=>e.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e,e.resume(),this.noise=w1(e,3),this.pink=w1(e,6,!0);const a=e.createBiquadFilter();a.type="highpass",a.frequency.value=36;const n=e.createDynamicsCompressor();n.threshold.value=-18,n.ratio.value=3,this.master=e.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,e.currentTime,.18),this.master.connect(a).connect(n).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.outside=e.createGain(),this.outside.connect(this.dry),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const r=e.createConvolver();r.buffer=x1(e,.75,[.009,.018,.027,.041,.055]);const s=e.createConvolver();s.buffer=x1(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(r).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(s).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(t){t&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=t,this.ctx&&this.master.gain.setTargetAtTime(t?.9:0,this.ctx.currentTime,.1)}loop(t,e=1){const a=this.ctx.createBufferSource();return a.buffer=t,a.loop=!0,a.playbackRate.value=e,a.loopStart=Math.random()*.5,a.start(0,Math.random()*t.duration),a}panner(t,e,a,n=3,r=1.2){const s=this.ctx.createPanner();return s.panningModel="HRTF",s.distanceModel="inverse",s.refDistance=n,s.rolloffFactor=r,s.positionX.value=t,s.positionY.value=e,s.positionZ.value=a,s}beds(){const t=this.ctx;{const n=this.loop(this.pink,1),r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.4;const s=t.createGain();s.gain.value=.016;const u=t.createOscillator();u.frequency.value=.07;const c=t.createGain();c.gain.value=.009,u.connect(c).connect(s.gain),u.start(),n.connect(r).connect(s).connect(this.outside)}for(const[n,r,s]of[[-214,8.3,.67],[-75,11.8,.84]]){const u=t.createBiquadFilter();u.type="lowpass",u.frequency.value=750,u.Q.value=-3;const c=t.createGain();c.gain.value=.037;const i=t.createOscillator();i.frequency.value=1/r;const l=t.createGain();l.gain.value=.022,i.connect(l).connect(c.gain);const f=t.createGain();f.gain.value=420,i.connect(f).connect(u.frequency),i.start(),this.loop(this.pink,s).connect(u).connect(c).connect(this.panner(n,0,250,85,.35)).connect(this.outside)}const e=this.birds,a=[];for(const n of e)a.every(r=>Math.hypot(r.x-n.x,r.z-n.z)>12)&&a.push(n);for(const n of a.slice(0,7)){const r=this.loop(this.noise,1),s=t.createBiquadFilter();s.type="bandpass",s.frequency.value=4200+Math.random()*2500,s.Q.value=6;const u=t.createGain();u.gain.value=0;const c=t.createOscillator();c.type="square",c.frequency.value=55+Math.random()*60;const i=t.createGain();i.gain.value=.5,c.connect(i).connect(u.gain),c.start();const l=t.createGain();l.gain.value=0;const f=this.panner(n.x,3.5,n.z,2.5,1.4);r.connect(s).connect(u).connect(l).connect(f),f.connect(this.dry),f.connect(this.wetIn),this.cicadas.push({g:l,p:f,x:n.x,z:n.z})}{const n=this.loop(this.noise,.5),r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=600,r.Q.value=3,this.poolGain=t.createGain(),this.poolGain.gain.value=0;const s=t.createOscillator();s.frequency.value=.6;const u=t.createGain();u.gain.value=300,s.connect(u).connect(r.frequency),s.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),n.connect(r).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=t.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=t.currentTime+.65}song(t,e){const a=this.ctx,n=this.nextVoice;this.nextVoice=1-n;const r=this.birds.filter(f=>{const h=Math.hypot(t-f.x,e-f.z);return h>5&&h<17}),s=r[Math.floor(Math.random()*r.length)]??this.birds[0];if(!s){this.nextSong=1/0;return}const u=this.panner(s.x,4.4,s.z,8,.65);u.connect(this.outside);const c=.91+Math.random()*.18;let i=a.currentTime+.04;const l=(f,h,p,d,v)=>{const w=a.createOscillator();w.setPeriodicWave(this.whistle);const x=f*(.9+Math.random()*.2);w.frequency.setValueAtTime(h*c,i),w.frequency.exponentialRampToValueAtTime(p*c,i+x*.32),w.frequency.exponentialRampToValueAtTime(d*c,i+x*.86),w.frequency.exponentialRampToValueAtTime(d*c*.92,i+x);const P=a.createGain();P.gain.setValueAtTime(0,i);const S=v*(2+Math.random()*.5);P.gain.linearRampToValueAtTime(S,i+.012),P.gain.exponentialRampToValueAtTime(S*.65,i+x*.62),P.gain.linearRampToValueAtTime(0,i+x),w.connect(P).connect(u),w.start(i),w.stop(i+x),i+=x+.008+Math.random()*.014};if(!n)l(.19,1740,2310,2100,.021),l(.1,2040,1790,1590,.016),i+=.08+Math.random()*.12,l(.13,1470,1690,2590,.019),Math.random()<.7&&l(.15,2610,2490,1780,.014);else{l(.095,2980,3550,2460,.012),i+=.1;const f=3+Math.floor(Math.random()*4);for(let h=0;h<f;h++){const p=3420-h*95;l(.062,p,p*1.15,p*.75,.012-h*.001)}}this.nextSong=i+2.2+Math.random()*4.8}step(t,e,a){if(!this.ctx||!this.enabled)return;const n=this.ctx,r=n.currentTime,s=n.createBufferSource();s.buffer=this.noise;const u=n.createBiquadFilter(),c=n.createBiquadFilter(),i=n.createGain(),l=(a?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);let f=.06;switch(t){case"glaze":u.type="bandpass",u.frequency.value=3200,u.Q.value=1.5,f=.09;break;case"pebble":u.type="bandpass",u.frequency.value=2200,u.Q.value=.6,f=.12;break;case"rubber":u.type="lowpass",u.frequency.value=320,u.Q.value=.7,f=.08;break;case"deck":u.type="bandpass",u.frequency.value=1500,u.Q.value=1,f=.05;break;default:u.type="bandpass",u.frequency.value=2400,u.Q.value=1.1,f=.06}if(c.type="peaking",c.frequency.value=350,c.gain.value=8,i.gain.setValueAtTime(0,r),i.gain.linearRampToValueAtTime(.32*l,r+.004),i.gain.exponentialRampToValueAtTime(.001,r+f),s.playbackRate.value=.94+Math.random()*.12,s.connect(u).connect(c).connect(i),i.connect(this.dry),i.connect(this.wetIn),s.start(r,Math.random()*2,f+.02),t==="pebble")for(let h=1;h<3;h++){const p=n.createBufferSource();p.buffer=this.noise;const d=n.createGain();d.gain.setValueAtTime(0,r+h*.025),d.gain.linearRampToValueAtTime(.12*l,r+h*.025+.003),d.gain.exponentialRampToValueAtTime(.001,r+h*.025+.04),p.connect(u),p.connect(d).connect(this.dry),p.start(r+h*.025,Math.random()*2,.05)}}update(t,e,a,n,r,s){if(!this.ctx)return;const u=this.ctx,c=u.listener,i=u.currentTime;c.positionX&&(c.positionX.setTargetAtTime(t,i,.05),c.positionY.setTargetAtTime(e,i,.05),c.positionZ.setTargetAtTime(a,i,.05),c.forwardX.setTargetAtTime(Math.sin(n),i,.05),c.forwardY.value=0,c.forwardZ.setTargetAtTime(-Math.cos(n),i,.05),c.upX.value=0,c.upY.value=1,c.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*r,i,.3),this.courtSend.gain.setTargetAtTime(.25*(1-r),i,.3),this.cicadas.forEach((h,p)=>{const d=Math.max(0,Math.sin(s*(.09+p*.013)+p*2.1));h.g.gain.setTargetAtTime(.019*d*d*(1-.6*r),i,.5)});let l=1/0,f;for(const h of this.pools){const p=Math.hypot(t-h.x,a-h.z);p<l&&(l=p,f=h)}f&&(this.poolPanner.positionX.value=f.x,this.poolPanner.positionZ.value=f.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-l/14),i,.4),this.outside.gain.setTargetAtTime(1-r*.59,i,.32),this.enabled&&i>=this.nextSong&&this.song(t,a)}}const Ts={x0:-130,x1:34,z0:90,z1:245},jt=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-85.83+1,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-3.4,z:135,yaw:314,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-8,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.1,z:96.9,yaw:314,pitch:-21,fov:62,note:"Grate at the lane handoff"}],Ee=o=>document.getElementById(o);function dt(o,t){Ee("loader-bar").style.width=Math.round(o*100)+"%",Ee("loader-text").textContent=t}function Ao(o){const t=Ee("fatal");t.hidden=!1,t.innerHTML="<div><h2>The pilot cannot start</h2><p>"+o+"</p></div>",Ee("loader").hidden=!0}const As=()=>new Promise(o=>requestAnimationFrame(()=>o()));function Ds(o,t){if(l0(n0[1],o,t)||l0(n0[2],o,t))return"Calle Elena · covered walkway";if(l0(n0[3],o,t))return"Calle Miguel · covered passage";if(o>-139&&o<-118&&t>85.2)return"Middle pool";if(o>ye.x0&&o<ye.x1&&t>ye.z0&&t<ye.z1)return"North pool";let e="",a=9;for(const n of x0){const r=V0(n,o,t).d;r<a&&(a=r,e=n.name)}return e}async function Cs(){const o=Gn(),t=jt.find(M=>{var L;return M.id===((L=o.cam)==null?void 0:L.toUpperCase())}),e=t?jt[0]:po[0];t||ca();{const M=new URLSearchParams(location.search);M.get("el")&&(rt.el=Number(M.get("el"))),M.get("az")&&(rt.az=Number(M.get("az")))}ht&&document.body.classList.add("touch"),o.hud||document.body.classList.add("nohud");const a=Ee("view"),n=new Qo(o.time?{time:o.time}:{});o.quality?n.value.quality=o.quality:ht&&!localStorage.getItem("villacana-pilot-settings-v2")&&(n.value.quality=Qo.defaultQuality(!0)),(o.cam||!o.hud)&&(n.value.flashlight=!1);let r;try{r=new ea(a,()=>n.value)}catch(M){Ao("WebGL 2 is required. "+M.message);return}if(!r.caps.webgl2||!r.caps.halfFloat){Ao("This browser lacks WebGL 2 with half-float render targets.");return}r.debug=o.debug;const s=r.renderer,u=new Co,c=new wn(62,16/9,.05,400);u.add(c),dt(.05,"Lighting the sky");const i=new ia(s);u.add(i.dome);const l=new xn(16777215,1);l.castShadow=!0,u.add(l,l.target),r.sun=l;const f=new bn(16773596,0,22,.42,.55,1.6);f.position.set(.12,-.18,0),f.target.position.set(0,-.3,-4),c.add(f,f.target);let h=e.shafts??1;r.viewEV=e.ev??0;let p=Xo(n.value.time);const d=()=>{p=Xo(n.value.time),l.color.copy(p.colour),l.intensity=we.uSunIntensity.value,r.sunColor.copy(p.colour).multiplyScalar(we.uSunIntensity.value/7),r.shaftGain=(n.value.time==="golden"?3.45:1)*h,r.flare=n.value.time==="midday"?.5:1,la(l,p.dir,Z0[n.value.quality].shadowSize,t&&Ts),s.shadowMap.needsUpdate=!0,i.refreshEnvironment(u);const M=Math.max(.1,Math.sin(p.sun.elevation*Math.PI/180)),L=we.uSunIntensity.value*Math.pow(M,.6)*.42*(1+.9*we.uSkyWarm.value);we.uGroundBounce.value.setRGB(p.colour.r*.4*L,p.colour.g*.26*L,p.colour.b*.17*L)},v=Z0[n.value.quality];r.setQuality(v);const w=()=>Math.min(window.devicePixelRatio||1,2),x=()=>o.w&&o.h?[o.w,o.h]:[window.innerWidth,window.innerHeight],P=()=>{const[M,L]=x();r.fit(M,L,o.w?1:w()),c.aspect=M/L,c.fov=M<L?78:62,c.updateProjectionMatrix()};P(),d(),dt(.15,t?"Building the Paseo":"Building Calle Elena"),await As();const S=t?await(await H1(async()=>{const{buildCoast:M}=await import("./index-CJNGzFWn.js");return{buildCoast:M}},__vite__mapDeps([0,1,2,3,4,5,6,7]),import.meta.url)).buildCoast(u):await ks(u,(M,L)=>dt(.15+.7*M,L),v);r.setAirBoxes(S.airs),s.shadowMap.needsUpdate=!0;const z=new zs({walkable:S.walkable,groundY:S.groundY}),A=new Ps(S.emitters);A.setEnabled(n.value.sound);const g=t??Rn(o.cam),k=(M,L=!0)=>{z.teleport(M.x,M.z,M.yaw,M.pitch,M.y);const $=M.time??"golden";L&&(r.viewEV=M.ev??0);const fe=M.sunEl??NaN,he=M.sunAz??NaN,De=L?M.warm??0:we.uSkyWarm.value,xe=!(Object.is(W0.el,fe)&&Object.is(W0.az,he))||De!==we.uSkyWarm.value;if(we.uSkyWarm.value=De,L&&(h=M.shafts??1,r.shaftGain=(n.value.time==="golden"?3.45:1)*h,W0.el=fe,W0.az=he),L&&(!o.time&&n.value.time!==$||xe)){o.time||(n.value.time=$),d();const Ze=document.getElementById("s-time");Ze&&(Ze.value=$)}if(r.glareWorld=null,r.glareAmt=0,L&&M.glare){z.apply(c,0,0),c.updateMatrixWorld();const Ke=new ee(M.glare[0]*2-1,M.glare[1]*2-1,.5).unproject(c).sub(c.position).normalize();r.glareWorld=c.position.clone().addScaledVector(Ke,11),r.glareAmt=M.glare[2]}const Ne=Ee("compare");Ne.src="photos-ref/"+M.photo+".jpg"};k(g??e,!!g),z.apply(c,0,0),dt(.92,"Compiling shaders"),await s.compileAsync(u,c),dt(1,"Ready"),Ee("loader").hidden=!0;let T=o.autostart||!o.hud?"play":"title",N=!!g&&(!o.hud||o.autostart)&&!o.hud;const R=new Set,W={move:new e0,run:!1,crouch:!1,lookDX:0,lookDY:0};let re=!1,pe=!1;const ce={id:-1,x:0,y:0,cx:0,cy:0},de={id:-1,x:0,y:0};let Pe=!1,je=0,Se=0;const Te=.0022,q=Ee("hud"),oe=Ee("panel"),ve=Ee("title"),me=M=>{const L=Ee("toast");L.textContent=M,L.classList.add("show"),clearTimeout(me.h),me.h=window.setTimeout(()=>L.classList.remove("show"),1800)},ae=M=>{T=M,ve.hidden=M!=="title",q.hidden=M==="title"||!o.hud,oe.hidden=M!=="pause",M!=="play"&&document.pointerLockElement&&document.exitPointerLock()};ae(T);const y=()=>{T==="play"&&n.value.sound&&A.start()};window.addEventListener("click",y),window.addEventListener("pointerdown",y),window.addEventListener("touchend",y,{passive:!0});const _=()=>{if(!(ht||!o.hud))try{const M=a.requestPointerLock();M&&typeof M.catch=="function"&&M.catch(()=>{})}catch{}};Ee("explore").addEventListener("click",()=>{N=!1,ae("play"),_()});const Y=()=>ae("pause");Ee("title-gear").addEventListener("click",Y),Ee("btn-pause").addEventListener("click",Y),Ee("panel-close").addEventListener("click",()=>ae(ve.hidden||T!=="title"?"play":"title")),Ee("btn-resume").addEventListener("click",()=>{ae("play"),_()}),Ee("btn-restart").addEventListener("click",()=>{k(e),ae("play"),_(),me(t?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&T==="play"&&!ht&&ae("pause")}),a.addEventListener("click",()=>{T==="play"&&!document.pointerLockElement&&_()}),window.addEventListener("keydown",M=>{var L,$;M.repeat||y(),R.add(M.code),M.code==="Escape"&&(T==="pause"?(ae("play"),_()):T==="play"&&ae("pause")),T==="play"&&(M.code==="KeyF"&&!M.shiftKey&&(n.set("flashlight",!n.value.flashlight),me(n.value.flashlight?"Torch on":"Torch off")),M.code==="KeyF"&&M.shiftKey&&(($=(L=document.documentElement).requestFullscreen)==null||$.call(L)),M.code==="KeyG"&&(n.set("bounce",!n.value.bounce),me(n.value.bounce?"Bounced light on":"Bounced light off")),M.code==="KeyC"&&(re=!re),M.code==="KeyP"&&J())}),window.addEventListener("keyup",M=>R.delete(M.code)),window.addEventListener("blur",()=>R.clear()),document.addEventListener("mousemove",M=>{T==="play"&&(document.pointerLockElement===a?(W.lookDX+=M.movementX*Te,W.lookDY+=M.movementY*Te):Pe&&(W.lookDX+=(M.clientX-je)*Te*1.4,W.lookDY+=(M.clientY-Se)*Te*1.4,je=M.clientX,Se=M.clientY))}),a.addEventListener("mousedown",M=>{Pe=!0,je=M.clientX,Se=M.clientY}),window.addEventListener("mouseup",()=>Pe=!1);const X=Ee("stick"),G=X.querySelector("i");X.addEventListener("touchstart",M=>{const L=M.changedTouches[0],$=X.getBoundingClientRect();ce.id=L.identifier,ce.cx=$.left+$.width/2,ce.cy=$.top+$.height/2,ce.x=(L.clientX-ce.cx)/($.width/2),ce.y=(L.clientY-ce.cy)/($.height/2),M.preventDefault()},{passive:!1});const j=M=>{for(const L of Array.from(M.changedTouches))if(L.identifier===ce.id){const $=X.getBoundingClientRect();let fe=(L.clientX-ce.cx)/($.width/2),he=(L.clientY-ce.cy)/($.height/2);const De=Math.hypot(fe,he);De>1&&(fe/=De,he/=De),ce.x=fe,ce.y=he,G.style.transform="translate("+fe*34+"px,"+he*34+"px)"}else L.identifier===de.id&&(W.lookDX+=(L.clientX-de.x)*.0048,W.lookDY+=(L.clientY-de.y)*.0048,de.x=L.clientX,de.y=L.clientY);M.preventDefault()},K=M=>{for(const L of Array.from(M.changedTouches))L.identifier===ce.id&&(ce.id=-1,ce.x=ce.y=0,G.style.transform=""),L.identifier===de.id&&(de.id=-1)};a.addEventListener("touchstart",M=>{if(T!=="play")return;const L=M.changedTouches[0];de.id<0&&(de.id=L.identifier,de.x=L.clientX,de.y=L.clientY),M.preventDefault()},{passive:!1}),window.addEventListener("touchmove",j,{passive:!1}),window.addEventListener("touchend",K),window.addEventListener("touchcancel",K),Ee("btn-crouch").addEventListener("click",()=>re=!re),Ee("btn-run").addEventListener("click",()=>{pe=!pe,Ee("btn-run").classList.toggle("on",pe)}),Ee("btn-torch").addEventListener("click",()=>n.set("flashlight",!n.value.flashlight));const le=[["exposure",M=>(M>=0?"+":"")+M.toFixed(1)+" EV"],["bodycam",M=>Math.round(M*100)+"%"],["motion",M=>Math.round(M*100)+"%"],["sharpness",M=>Math.round(M*100)+"%"]];for(const[M,L]of le){const $=Ee("s-"+M),fe=Ee("o-"+M);$.value=String(n.value[M]),fe.textContent=L(Number($.value)),$.addEventListener("input",()=>{n.set(M,Number($.value)),fe.textContent=L(Number($.value))})}const m=Ee("s-quality"),b=()=>m.querySelectorAll("button").forEach(M=>M.classList.toggle("on",M.dataset.q===n.value.quality));b(),m.querySelectorAll("button").forEach(M=>M.addEventListener("click",()=>{const L=M.dataset.q;n.set("quality",L),r.setQuality(Z0[L]),P(),d(),b(),me(Z0[L].label)}));const E=Ee("s-time");E.value=n.value.time,E.addEventListener("change",()=>{n.set("time",E.value),d()});const I=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[M,L]of I){const $=Ee(M);$.checked=!!n.value[L],$.addEventListener("change",()=>n.set(L,$.checked))}n.on((M,L)=>{for(const[$,fe]of I)fe===L&&(Ee($).checked=!!M[fe]);L==="sound"&&(A.setEnabled(M.sound),M.sound&&A.start())});const C=Ee("photo-views");for(const M of[...po,...jt]){const L=document.createElement("button");L.innerHTML="<b>"+M.id+"</b>"+M.label,L.title=M.note+" ("+M.photo+")",L.addEventListener("click",()=>{if(jt.includes(M)!==!!t){const $=new URL(location.href);$.searchParams.set("cam",M.id),location.assign($);return}k(M),ae("play"),_()}),C.appendChild(L)}const F=Ee("t-compare");F.addEventListener("change",()=>Ee("compare").hidden=!F.checked);const J=()=>{r.render(u,c,{time:performance.now()/1e3,dt:1/60});const M=a.toDataURL("image/jpeg",.92),L=document.createElement("a"),$=new Date,fe=he=>String(he).padStart(2,"0");L.download="villacana-"+$.getFullYear()+"-"+fe($.getMonth()+1)+"-"+fe($.getDate())+"T"+fe($.getHours())+"-"+fe($.getMinutes())+"-"+fe($.getSeconds())+".jpg",L.href=M,L.click(),me("Still saved")};Ee("btn-save").addEventListener("click",J),window.addEventListener("resize",P);let U=performance.now(),B=0,O=0,ue=0,V=0,Q="",se=0;const te={camera:c,pipeline:r,scene:u,store:n,world:S,player:z,frames:0,fps:0,openPanel:Y,goHero:k};window.__pilot=te;const ne=M=>{const L=Math.min(.1,(M-U)/1e3);U=M;const $=M/1e3;we.uTime.value=$;const fe=n.value;if(we.uBounce.value+=((fe.bounce?1:0)-we.uBounce.value)*Math.min(1,L*6),f.intensity=fe.flashlight?14:0,T==="play"&&!N){const he=De=>R.has(De)?1:0;W.move.set(he("KeyD")-he("KeyA")+ce.x,he("KeyW")+he("ArrowUp")-he("KeyS")-he("ArrowDown")-ce.y),W.lookDX+=(he("ArrowRight")-he("ArrowLeft"))*L*1.8,W.run=R.has("ShiftLeft")||R.has("ShiftRight")||pe||Math.hypot(ce.x,ce.y)>.95,W.crouch=re,z.update(L,W,fe.motion)}else T==="title"&&(W.lookDX=Math.sin($*.15)*6e-4,W.lookDY=0,W.move.set(0,0),z.update(L,W,fe.motion));if(W.lookDX=0,W.lookDY=0,z.apply(c,N?0:fe.motion,$),i.follow(c),A.update(c.position.x,c.position.y,c.position.z,z.yaw,S.coverAt(z.x,z.z),$),T==="play"&&o.hud){const he=t?"Paseo · provisional":Ds(z.x,z.z);he!==Q&&(Q=he,se=$,Ee("place").textContent=he),Ee("place").style.opacity=$-se<3.5?"1":"0"}S.motes.group.visible=fe.shafts,S.motes.bind(l,r.height/(2*Math.tan(c.fov*Math.PI/360))),r.render(u,c,{time:$,dt:L}),B++,V++,ue+=L,ue>1&&(O=V/ue,V=0,ue=0),te.frames=B,te.fps=Math.round(O),requestAnimationFrame(ne)};z.onStep=M=>A.step(S.surfaceAt(z.x,z.z),M,W.crouch),requestAnimationFrame(ne)}Cs().catch(o=>Ao(String(o&&o.message?o.message:o)));export{Ms as b};
