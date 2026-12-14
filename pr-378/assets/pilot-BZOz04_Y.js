var T1=Object.defineProperty;var A1=(s,o,e)=>o in s?T1(s,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[o]=e;var V=(s,o,e)=>A1(s,typeof o!="symbol"?o+"":o,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{V as y0,C as de,a as J,D as D1,R as go,H as Ut,B as C0,F as Ye,O as C1,S as wo,M as We,b as xo,W as r1,L as mt,c as h0,d as k0,U as Jt,e as q1,f as R1,N as E1,g as G1,P as _1,h as I1,i as L1,I as i1,j as F1,k as N1,l as U1,m as j1,n as Co,o as c1,p as V1,q as W1,r as wt,s as O1,t as l1,u as u1,G as K0,v as ut,E as ft,w as eo,x as ht,y as H1,z as S0,Q as f1,A as B1,J as h1,T as St,K as Y1,X as X1,Y as d1,Z as K1,_ as qo,$ as Z1,a0 as $1,a1 as Q1,a2 as J1,a3 as es,a4 as ts,a5 as os}from"./three.module-x8x3qXxn.js";import{g as Ro,n as R0,a as B0,b as gt,c as _e,w as f0,d as O0,f as to,m as it,e as oo,h as q0,i as m0,j as Eo}from"./middle_pool-CR3h-Nnp.js";import{c as F0,d as I0,l as Go,a as Mt}from"./junction_lawns-BcPXuVK7.js";function Ht(s){let o=0;for(let e=0;e<s.length;e++){const t=s[e],n=s[(e+1)%s.length];o+=t[0]*n[1]-n[0]*t[1]}return o/2}function E0(s,o,e){let t=!1;for(let n=0,r=e.length-1;n<e.length;r=n++){const a=e[n][0],l=e[n][1],i=e[r][0],c=e[r][1];l>o!=c>o&&s<(i-a)*(o-l)/(c-l)+a&&(t=!t)}return t}function p1(s,o,e,t,n,r){const a=n-e,l=r-t,i=a*a+l*l;let c=i>0?((s-e)*a+(o-t)*l)/i:0;return c=Math.max(0,Math.min(1,c)),Math.hypot(s-(e+c*a),o-(t+c*l))}function ss(s,o,e){let t=1/0;for(let n=0;n+1<e.length;n++)t=Math.min(t,p1(s,o,e[n][0],e[n][1],e[n+1][0],e[n+1][1]));return t}function as(s){let o=1/0,e=1/0,t=-1/0,n=-1/0;for(const r of s)o=Math.min(o,r[0]),e=Math.min(e,r[1]),t=Math.max(t,r[0]),n=Math.max(n,r[1]);return[o,e,t,n]}function e0(s,o){const e=Math.hypot(o[0],o[1]),t=o[0]/e,n=o[1]/e;return{ox:s[0],oz:s[1],ax:t,az:n,cx:-n,cz:t}}function Ve(s,o,e){const t=o-s.ox,n=e-s.oz;return[t*s.ax+n*s.az,t*s.cx+n*s.cz]}function ae(s,o,e){return[s.ox+s.ax*o+s.cx*e,s.oz+s.az*o+s.cz*e]}const Qe=e0([-167.692,120.859],[28.143,-17.024]),Xe=34.56219260415519,ct=[0,10,18,20.78,22.212226,23.61,29.5,Xe],r0=s=>-.88552083*Math.max(0,(s-29.5)/(Xe-29.5)),ns=(s,o=0)=>ae(Qe,s,o+r0(s)),Bt=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(3.45-2.6)/13.2];function Ge(s){const o=Math.max(1,ct.findIndex(e=>e>=s));return Bt[o-1]+(Bt[o]-Bt[o-1])*(s-ct[o-1])/(ct[o]-ct[o-1])}function v1(s,o){const[e,t]=Ve(Qe,s,o);return[e,t-r0(e)]}function rs(s,o){const[e,t]=v1(s,o);if(Math.abs(e-22.212226)<.77&&t>=-2.1&&t<-1)return .6;if(e>=-1e-7&&e<=Xe&&Math.abs(t)<=1)return Ge(e)}function is(s,o){const[e,t]=v1(s,o);if(!(e<-.5||e>Xe||Math.abs(t)>1.5))return Math.abs(e-22.212226)<.77&&t<-.74?!0:e>=-1e-7&&Math.abs(t)<(e>Xe-.45?.61:.77)}const cs=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([s,o,e,t])=>[[s,e],[o,e],[o,t],[s,t]].map(([n,r])=>ae(Qe,n,r)));function ls(s,o){const[e,t]=Ve(Qe,s,o);return e>11&&e<34.6&&t>-4.2&&t<5.4}const us=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([s,o,e,t,n])=>{const[r,a]=ns(Number(o));return{id:"W2-"+s,label:String(n),photo:"IMG_"+s,x:r,z:a,yaw:Number(e),pitch:Number(t),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),fs=[{s:11.45,c:-2.34,y:2.29,nx:-Qe.ax,nz:-Qe.az},{s:26.68,c:1.04,y:2.03,nx:-Qe.cx,nz:-Qe.cz}].map(({s,c:o,y:e,nx:t,nz:n})=>{const[r,a]=ae(Qe,s,o);return{x:r,y:e,z:a,nx:t,nz:n,w:.69,text:"CALLE EVA"}}),x0={x0:-186,x1:-117,z0:10,z1:126},zt={x0:-250,x1:-100,z0:-20,z1:140},hs=36.4552,ds=-5.05,bo=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},...us];function ps(s){if(!s)return null;const o=s.toUpperCase();return bo.find(e=>e.id===o)??null}const Y0={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},kt={grain:.019,halo:.032,fringe:0,distort:.103},_o={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function vs(){const s=new URLSearchParams(location.search),o=s.get("q"),e=s.get("t"),t=n=>{const r=s.get(n);return r?Number(r):null};return{cam:s.get("cam"),hud:s.get("hud")!=="0",quality:o&&o in Y0?o:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:s.get("autostart")==="1"||s.has("cam"),w:t("w"),h:t("h"),debug:s.get("debug")}}const at=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function Pt(){const s=new D1(new Uint16Array(4),1,1,1);return s.format=go,s.type=Ut,s.needsUpdate=!0,s}const ve={uTime:{value:0},uSunDir:{value:new J(0,1,0)},uSunColor:{value:new de(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new de(.8,.6,.4)},uSkyZenith:{value:new de(.1,.2,.4)},uSkyMid:{value:new de(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new de(1,.5,.2)},uSkyGround:{value:new de(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:Pt()},uProbeB:{value:Pt()},uProbeC:{value:Pt()},uProbeD:{value:Pt()},uProbeOrigin:{value:new J(0,0,0)},uProbeSize:{value:new J(1,1,1)},uProbeOn:{value:0},uPcss:{value:new y0(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new y0(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new y0(0,0,-100,1))},uGroundBounce:{value:new de(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new y0(0,0,0,0))},uSkyWarm:{value:0}},yo=new C0;yo.setAttribute("position",new Ye([-1,-1,0,3,-1,0,-1,3,0],3));yo.setAttribute("uv",new Ye([0,0,2,0,0,2],2));const ms="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",xt=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,gs=new C1(-1,1,1,-1,0,1),m1=new wo,So=new We(yo,void 0);So.frustumCulled=!1;m1.add(So);function P0(s,o,e={}){return new xo({vertexShader:ms,fragmentShader:s,uniforms:o,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function T0(s,o,e){So.material=o,s.setRenderTarget(e),s.render(m1,gs)}function D0(s,o,e={}){return new r1(Math.max(1,Math.floor(s)),Math.max(1,Math.floor(o)),{type:Ut,format:go,minFilter:mt,magFilter:mt,depthBuffer:!1,generateMipmaps:!1,...e})}const ws=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${xt}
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
}`,xs=`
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
}`;class bs{constructor(o,e){V(this,"rt");V(this,"tmp");V(this,"gtao");V(this,"blur");V(this,"frame",0);this.rt=D0(o,e,{type:Jt}),this.tmp=D0(o,e,{type:Jt}),this.gtao=P0(ws,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new k0},uProj:{value:new k0},uRes:{value:new h0(o,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=P0(xs,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new h0(1/o,1/e)},uProjInv:{value:new k0}})}resize(o,e){this.rt.setSize(o,e),this.tmp.setSize(o,e),this.gtao.uniforms.uRes.value.set(o,e),this.blur.uniforms.uTexel.value.set(1/o,1/e)}render(o,e,t,n){const r=this.gtao.uniforms;r.tDepth.value=t,r.tG.value=n,r.uProjInv.value.copy(e.projectionMatrixInverse),r.uProj.value.copy(e.projectionMatrix),r.uFrame.value=this.frame++%16,T0(o,this.gtao,this.tmp);const a=this.blur.uniforms;a.tAO.value=this.tmp.texture,a.tDepth.value=t,a.uProjInv.value.copy(e.projectionMatrixInverse),T0(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const ys=`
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
}`,Ss=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class Ms{constructor(o,e){V(this,"down",[]);V(this,"up",[]);V(this,"downMat");V(this,"upMat");V(this,"levels",5);this.downMat=P0(ys,{tSrc:{value:null},uTexel:{value:new h0},uClamp:{value:40}}),this.upMat=P0(Ss,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new h0},uMix:{value:.9}}),this.build(o,e)}build(o,e){for(const t of[...this.down,...this.up])t.dispose();this.down=[],this.up=[];for(let t=0;t<this.levels;t++){const n=Math.pow(2,t+1);this.down.push(D0(o/n,e/n)),this.up.push(D0(o/n,e/n))}}resize(o,e){this.build(o,e)}get output(){return this.up[0].texture}render(o,e,t,n){let r=e,a=t,l=n;for(let f=0;f<this.levels;f++)this.downMat.uniforms.tSrc.value=r,this.downMat.uniforms.uTexel.value.set(1/a,1/l),T0(o,this.downMat,this.down[f]),r=this.down[f].texture,a=this.down[f].width,l=this.down[f].height;let i=this.down[this.levels-1].texture,c=this.down[this.levels-1].width,u=this.down[this.levels-1].height;for(let f=this.levels-1;f>=0;f--)this.upMat.uniforms.tLow.value=i,this.upMat.uniforms.tHigh.value=this.down[f].texture,this.upMat.uniforms.uTexel.value.set(1/c,1/u),this.upMat.uniforms.uMix.value=f===this.levels-1?0:.85,T0(o,this.upMat,this.up[f]),i=this.up[f].texture,c=this.up[f].width,u=this.up[f].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const zs=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${xt}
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
}`,ks=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${xt}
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
}`,Ps=`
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
}`;class Ts{constructor(o,e){V(this,"merged");V(this,"ldr");V(this,"fxaa");V(this,"merge");V(this,"comp");this.merged=D0(o,e,{generateMipmaps:!0,minFilter:q1}),this.ldr=D0(o,e,{type:Jt}),this.fxaa=P0(Ps,{tSrc:{value:null},uRes:{value:new h0(o,e)}}),this.merge=P0(zs,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new h0(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new y0(0,0,0,0)},uGRes:{value:new h0(o,e)}}),this.comp=P0(ks,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new h0(o,e)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:kt.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:kt.halo},uFringe:{value:kt.fringe},uDistort:{value:kt.distort},uAutoExp:{value:1},uSunUV:{value:new J},uSunCol:{value:new de},uFlare:{value:1},uGlare:{value:new J},uWarm:ve.uSkyWarm})}resize(o,e){this.merged.setSize(o,e),this.ldr.setSize(o,e),this.comp.uniforms.uRes.value.set(o,e),this.fxaa.uniforms.uRes.value.set(o,e),this.merge.uniforms.uGRes.value.set(o,e)}setHaze(o,e,t,n){this.merge.uniforms.uHazeCol.value.set(o,e,t,n)}mergeInputs(o,e,t,n,r,a,l,i,c){const u=this.merge.uniforms;u.tDepth.value=l??null,i&&(u.uNear.value=i.near,u.uFar.value=i.far),c&&u.uShaftRes.value.copy(c),u.tColor.value=e,u.tG.value=t,u.tAO.value=n,u.tShaft.value=r,u.tSSR.value=a,u.uAO.value=n?1:0,u.uShaft.value=r?1:0,u.uSSR.value=a?1:0,T0(o,this.merge,this.merged)}finish(o,e,t,n,r){const a=this.comp.uniforms;a.uSunUV.value.copy(r.sunUV),a.uSunCol.value.copy(r.sunCol),a.uFlare.value=r.flare,r.glare?a.uGlare.value.copy(r.glare):a.uGlare.value.set(0,0,0),a.tHdr.value=e,a.tBloom.value=t,a.tExp.value=n,a.tG.value=r.gbuf,a.uEV.value=r.ev,a.uBodycam.value=r.bodycam,a.uSharp.value=r.sharp,a.uGrain.value=r.grain,a.uTime.value=r.time,a.uTone.value=r.tone,a.uAutoExp.value=r.auto?1:0,T0(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,T0(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const As=`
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
}`;class Ds{constructor(){V(this,"a",D0(1,1));V(this,"b",D0(1,1));V(this,"mat");V(this,"first",1);this.mat=P0(As,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new h0(1,1)}})}get texture(){return this.a.texture}render(o,e,t,n,r,a){const l=this.mat.uniforms;l.tColor.value=e,l.tG.value=a,l.tPrev.value=this.a.texture,l.uDt.value=Math.min(r,.1),l.uFirst.value=this.first,l.uSize.value.set(t,n),this.first=0,T0(o,this.mat,this.b);const i=this.a;this.a=this.b,this.b=i}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const Cs=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[4]; uniform vec4 uAirB[4]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${xt}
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
}`;class qs{constructor(o,e,t,n){V(this,"rt");V(this,"mat");V(this,"frame",0);V(this,"invVP",new k0);this.rt=D0(o,e);const r=[0,1,2,3].map(()=>new y0),a=[0,1,2,3].map(()=>new y0);n.slice(0,4).forEach((l,i)=>{r[i].set(l.cx,l.cz,l.halfLen,l.halfWidth),a[i].set(l.ax,l.az,l.density,l.height)}),this.mat=P0(Cs,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new k0},uCam:{value:new J},uSunDir:{value:new J},uSunColor:{value:new de},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:r},uAirB:{value:a}},{STEPS:String(t)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,e){this.rt.setSize(o,e)}render(o,e,t,n,r,a){const l=n.shadow.map;if(!l)return!1;const i=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),i.tDepth.value=t,i.tShadow.value=l.texture,i.uShadowMat.value.copy(n.shadow.matrix),i.uCam.value.copy(e.position),i.uSunDir.value.copy(n.position).sub(n.target.position).normalize(),i.uSunColor.value.copy(r),i.uFrame.value=this.frame++%32,i.uTime.value=performance.now()/1e3,i.uNear.value=e.near,i.uFar.value=e.far,i.uGain.value=a,i.uBias.value=Math.abs(n.shadow.bias)*1.5+2e-4,T0(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const Rs=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${xt}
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
}`;class Es{constructor(o,e,t){V(this,"rt");V(this,"mat");V(this,"frame",0);this.rt=D0(o,e),this.mat=P0(Rs,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new k0},uProjInv:{value:new k0},uFrame:{value:0}},{SSR_STEPS:String(t)})}resize(o,e){this.rt.setSize(o,e)}render(o,e,t,n,r){const a=this.mat.uniforms;a.tColor.value=t,a.tDepth.value=n,a.tG.value=r,a.uProj.value.copy(e.projectionMatrix),a.uProjInv.value.copy(e.projectionMatrixInverse),a.uFrame.value=this.frame++%16,T0(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const Gs=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class _s{constructor(o,e){V(this,"renderer");V(this,"sceneRT");V(this,"width",2);V(this,"height",2);V(this,"preset",Y0.balanced);V(this,"caps");V(this,"ao",null);V(this,"shafts",null);V(this,"ssr",null);V(this,"bloom");V(this,"exposure",new Ds);V(this,"comp");V(this,"debugMat",P0(Gs,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));V(this,"airs",[]);V(this,"sun",null);V(this,"sunColor",new de(1,1,1));V(this,"shaftGain",1);V(this,"flare",1);V(this,"glareWorld",null);V(this,"glareAmt",0);V(this,"glareV",new J);V(this,"hazeDensity",.03);V(this,"hazeScale",1.1);V(this,"preRender",[]);V(this,"debug",null);V(this,"fixedExposure",null);V(this,"viewEV",0);V(this,"sunUV",new J);V(this,"sunTmp",new J);V(this,"camera",null);V(this,"shaftResV",new h0(1,1));this.settings=e;const t=new R1({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=t,t.toneMapping=E1,t.outputColorSpace=G1,t.shadowMap.enabled=!0,t.shadowMap.type=_1,t.shadowMap.autoUpdate=!1,t.autoClear=!0,t.setClearColor(0,1);const n=t.getContext(),r=typeof WebGL2RenderingContext<"u"&&n instanceof WebGL2RenderingContext;this.caps={webgl2:r,halfFloat:!!n.getExtension("EXT_color_buffer_half_float")||!!n.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:r?n.getParameter(n.MAX_SAMPLES):0}}setMergeHaze(){const o=ve.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,e,t,n=1){let r=o*t,a=e*t;const l=this.preset.maxPixels,i=Math.min(1,Math.sqrt(l/(r*a)))*n;r=Math.max(2,Math.round(r*i)),a=Math.max(2,Math.round(a*i)),!(r===this.width&&a===this.height&&this.sceneRT)&&(this.width=r,this.height=a,this.renderer.setPixelRatio(1),this.renderer.setSize(r,a,!1),this.build())}build(){var c,u,f,h;const o=this.width,e=this.height,t=this.preset,n=Math.min(t.msaa,this.caps.maxSamples);this.caps.msaa=n,(c=this.sceneRT)==null||c.dispose();const r=new I1(o,e);r.type=L1,this.sceneRT=new r1(o,e,{type:Ut,format:go,count:2,samples:n,minFilter:mt,magFilter:mt,depthBuffer:!0,depthTexture:r,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const a=g=>[Math.max(2,Math.round(o*g)),Math.max(2,Math.round(e*g))];if((u=this.ao)==null||u.dispose(),this.ao=null,t.gtao!=="off"){const[g,v]=a(t.gtao==="half"?.5:1);this.ao=new bs(g,v)}(f=this.shafts)==null||f.dispose();const[l,i]=a(t.rayScale);if(this.shafts=new qs(l,i,t.steps,this.airs),(h=this.ssr)==null||h.dispose(),this.ssr=null,t.ssr!=="off"){const[g,v]=a(t.ssr==="half"?.5:1);this.ssr=new Es(g,v,t.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,e):this.bloom=new Ms(o,e),this.comp?this.comp.resize(o,e):this.comp=new Ts(o,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,e,t){const n=this.renderer,r=this.settings();for(const h of this.preRender)h(n,o,e);this.camera=e,ve.uExpTex.value=this.exposure.texture,n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,e);const a=this.sceneRT.depthTexture,l=this.sceneRT.textures[0],i=this.sceneRT.textures[1];let c=null;this.ao&&r.ao&&(this.ao.render(n,e,a,i),c=this.ao.rt.texture);let u=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(n,e,a,this.sun,this.sunColor,this.shaftGain)&&(u=this.shafts.rt.texture);let f=null;this.ssr&&r.reflections&&(this.ssr.render(n,e,l,a,i),f=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,l,i,c,u,f,a,e,this.shaftRes()),this.finishFrom(this.comp.merged.texture,t,r),n.setRenderTarget(null)}finishFrom(o,e,t){const n=this.renderer;if(this.bloom.render(n,o,this.width,this.height),this.exposure.render(n,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const r=this.debugMat.uniforms;let a=o;r.uMode.value=0,this.debug==="ao"&&this.ao?(a=this.ao.rt.texture,r.uMode.value=0):this.debug==="shafts"&&this.shafts?(a=this.shafts.rt.texture,r.uMode.value=2,r.uScale.value=1):this.debug==="g"?(a=this.sceneRT.textures[1],r.uMode.value=2,r.uScale.value=1):this.debug==="depth"?(a=this.sceneRT.depthTexture,r.uMode.value=1):this.debug==="ssr"&&this.ssr?(a=this.ssr.rt.texture,r.uMode.value=2):this.debug==="bloom"?(a=this.bloom.output,r.uMode.value=2,r.uScale.value=1):this.debug==="hdr"&&(a=this.sceneRT.textures[0],r.uMode.value=2,r.uScale.value=.3),r.tSrc.value=a,T0(n,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const r=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),a=r.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new J(0,0,-1).applyQuaternion(this.camera.quaternion).dot(r)>0&&Math.abs(a.x)<.98&&Math.abs(a.y)<.98&&this.sunUV.set(a.x*.5+.5,a.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const r=this.glareWorld.clone().project(this.camera),a=this.glareWorld.clone().sub(this.camera.position),l=new J(0,0,-1).applyQuaternion(this.camera.quaternion);a.dot(l)>0&&Math.abs(r.x)<.95&&Math.abs(r.y)<.95&&this.glareV.set(r.x*.5+.5,r.y*.5+.5,this.glareAmt)}this.comp.finish(n,o,this.bloom.output,this.exposure.texture,{glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:t.exposure+this.viewEV,bodycam:t.bodycam,sharp:t.sharpness,grain:t.grain?.019:0,time:e.time,tone:t.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,e){const t=this.renderer,n=this.settings();for(const f of this.preRender)f(t,o,e);t.setRenderTarget(this.sceneRT),t.setClearColor(0,1),t.clear(!0,!0,!0),t.render(o,e);const r=this.sceneRT.depthTexture,a=this.sceneRT.textures[0],l=this.sceneRT.textures[1];let i=null;this.ao&&n.ao&&(this.ao.render(t,e,r,l),i=this.ao.rt.texture);let c=null;this.shafts&&n.shafts&&this.sun&&this.shafts.render(t,e,r,this.sun,this.sunColor,this.shaftGain)&&(c=this.shafts.rt.texture);let u=null;return this.ssr&&n.reflections&&(this.ssr.render(t,e,a,r,l),u=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(t,a,l,i,c,u,r,e,this.shaftRes()),this.comp.merged.texture}}const A0=Math.PI/180;function Is(s,o,e){const n=s.getTime()/864e5+24405875e-1-2451545,r=(280.46+.9856474*n)%360,a=(357.528+.9856003*n)%360*A0,l=(r+1.915*Math.sin(a)+.02*Math.sin(2*a))*A0,i=(23.439-4e-7*n)*A0,c=Math.asin(Math.sin(i)*Math.sin(l)),u=Math.atan2(Math.cos(i)*Math.sin(l),Math.cos(l)),h=((280.46061837+360.98564736629*n)%360+e)*A0-u,g=o*A0,v=Math.sin(g)*Math.sin(c)+Math.cos(g)*Math.cos(c)*Math.cos(h),_=Math.asin(v),D=Math.atan2(Math.sin(h),Math.cos(h)*Math.sin(g)-Math.tan(c)*Math.cos(g))+Math.PI;return{elevation:_/A0,azimuth:(D/A0%360+360)%360}}function Ls(s){const o=s.elevation*A0,e=s.azimuth*A0;return[Math.sin(e)*Math.cos(o),Math.sin(o),-Math.cos(e)*Math.cos(o)]}function Fs(s){const o=Math.max(s,1.5),e=1/(Math.sin(o*A0)+.15*Math.pow(o+3.885,-1.253)),n=[.115,.17,.27].map(a=>Math.exp(-a*e)),r=Math.max(...n);return[n[0]/r,n[1]/r,n[2]/r]}const Ns={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},et={el:NaN,az:NaN},N0={el:NaN,az:NaN};function Io(s){const o=Ns[s],e=Is(new Date(o.when),hs,ds);o.el!==void 0&&o.az!==void 0&&(e.elevation=o.el,e.azimuth=o.az),s==="golden"&&Number.isFinite(N0.el)&&Number.isFinite(N0.az)&&(e.elevation=N0.el,e.azimuth=N0.az),Number.isFinite(et.el)&&(e.elevation=et.el),Number.isFinite(et.az)&&(e.azimuth=et.az);const t=Ls(e),n=new J(t[0],t[1],t[2]).normalize(),r=Fs(s==="golden"?Math.min(e.elevation,ve.uSkyWarm.value>0?5.5:8.5):e.elevation),a=new de(r[0],r[1],r[2]);return ve.uSunDir.value.copy(n),ve.uSunColor.value.copy(a),ve.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),ve.uSkyHorizon.value.setRGB(...o.horizon),ve.uSkyMid.value.setRGB(...o.mid),ve.uSkyZenith.value.setRGB(...o.zenith),ve.uSkyGlow.value.setRGB(...o.glow),ve.uSkyGround.value.setRGB(...o.ground),{preset:s,sun:e,dir:n,colour:a}}const Us=`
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
}`,js=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,Lo=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${Us}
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
}`;function Fo(s,o){const e={};s?e.MRT="1":e.ENVCOOL="1",o&&(e.DISC="1",e.MOUNTAINS="1");const t=s?Lo:Lo.replace("layout(location = 1) out highp vec4 gNormal;","");return new xo({vertexShader:js,fragmentShader:t,defines:e,uniforms:{uSunDir:ve.uSunDir,uSunColor:ve.uSunColor,uSkyHorizon:ve.uSkyHorizon,uSkyMid:ve.uSkyMid,uSkyGain:s?ve.uSkyGain:{value:1},uExpTex:ve.uExpTex,uSkyZenith:ve.uSkyZenith,uSkyGlow:ve.uSkyGlow,uSkyGround:ve.uSkyGround,uSkyWarm:ve.uSkyWarm,uDisc:{value:60}},side:j1,depthWrite:!1,depthTest:!1,toneMapped:!1})}class Vs{constructor(o){V(this,"dome");V(this,"cubeRT");V(this,"cubeCam");V(this,"capScene",new wo);V(this,"pmrem");V(this,"envRT",null);this.renderer=o;const e=new i1(1,3);this.dome=new We(e,Fo(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const t=new We(e,Fo(!1,!1));t.frustumCulled=!1,this.capScene.add(t),this.cubeRT=new F1(128,{type:Ut,generateMipmaps:!1}),this.cubeCam=new N1(.1,10,this.cubeRT),this.pmrem=new U1(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,o.environment=e.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}function Ws(){const s=Co.shadowmap_pars_fragment;if(s.includes("PILOT_PCSS"))return;const o=`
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
float getShadowOrig(`;Co.shadowmap_pars_fragment=s.replace("float getShadow(",o)}function Os(s,o,e){const t=new J((x0.x0+x0.x1)/2,2,(x0.z0+x0.z1)/2);s.target.position.copy(t),s.target.updateMatrixWorld();const n=t.clone().addScaledVector(o,200);s.position.copy(n),s.updateMatrixWorld();const r=s.shadow.camera;r.position.copy(n),r.lookAt(t),r.updateMatrixWorld(!0);const a=r.matrixWorldInverse.copy(r.matrixWorld).invert(),l=[x0.x0-3,x0.x1+3],i=[x0.z0-3,x0.z1+3];let c=1/0,u=-1/0,f=1/0,h=-1/0;const g=new J;for(const L of l)for(const E of i)for(const oe of[-.5,8])g.set(L,oe,E).applyMatrix4(a),c=Math.min(c,g.x),u=Math.max(u,g.x),f=Math.min(f,g.y),h=Math.max(h,g.y);let v=1/0,_=-1/0;for(const L of[zt.x0,zt.x1])for(const E of[zt.z0,zt.z1])for(const oe of[-1,14])g.set(L,oe,E).applyMatrix4(a),v=Math.min(v,-g.z),_=Math.max(_,-g.z);r.left=c,r.right=u,r.bottom=f,r.top=h,r.near=Math.max(.5,v-5),r.far=_+5,r.updateProjectionMatrix();const D=u-c,k=h-f,W=e/Math.max(D,k),z=Math.min(e,Math.max(256,Math.ceil(D*W/64)*64)),R=Math.min(e,Math.max(256,Math.ceil(k*W/64)*64));s.shadow.mapSize.set(z,R),s.shadow.map&&(s.shadow.map.dispose(),s.shadow.map=null);const P=r.far-r.near,m=Math.max(D,k)/e;return s.shadow.bias=-.05/P,s.shadow.normalBias=m*2.6,s.shadow.radius=1,ve.uPcss.value.set(P,m,2*Math.tan(.265*Math.PI/180),14),{range:P,texelM:m}}const No="villacana-pilot-settings-v2";class Uo{constructor(o={}){V(this,"value");V(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(No)??"{}")}catch{}this.value={..._o,...e,...o},this.value.quality in Y0||(this.value.quality=_o.quality)}set(o,e){if(this.value[o]!==e){this.value[o]=e;try{localStorage.setItem(No,JSON.stringify(this.value))}catch{}for(const t of this.listeners)t(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}const jo=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],Hs=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],g1=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],Mo=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],zo=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],ko=Hs;function jt(s){const[o,e,t,n]=as(s);return(r,a,l=0)=>{if(r<o-l||r>t+l||a<e-l||a>n+l)return!1;if(E0(r,a,s))return!0;if(l>0){for(let i=0,c=s.length-1;i<s.length;c=i++)if(p1(r,a,...s[c],...s[i])<l)return!0}return!1}}const Bs=jt(ko),Ys=jt(Mo),Xs=jt(g1),Ks=jt(zo);function so(s,o){return Xs(s,o)||Ks(s,o)}function Zs(){const s=document.createElement("canvas");s.width=2048,s.height=1024;const o=s.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const e=1024/24;function t(a,l){o.beginPath();for(const[i,c]of a)o.lineTo(i,c);o.closePath(),o.fillStyle=l,o.fill()}function n(a,l){o.strokeStyle=l,o.lineWidth=a,o.stroke()}for(const[a,l,i,c,u]of[[0,-189,8,ko,g1],[1024,-141,80,Mo,zo]]){if(o.save(),o.beginPath(),o.rect(a,0,1024,1024),o.clip(),o.setTransform(e,0,0,e,a-l*e,-i*e),o.lineJoin="round",!a){const f=Ro.surfaces.find(h=>h.id==="north-pool-lawn");t(f.outline,"#004000");for(const h of Ro.surfaces)if(h.finish==="crazy-paving"){h.outline&&t(h.outline,"#400000");for(const g of h.lines??[]){o.beginPath();for(const[v,_]of g)o.lineTo(v,_);n(h.width,"#400000")}}}t(u,"#00ff00"),n(.1,"rgba(0,255,115,0.42)"),t(c,"#ffff00"),n(.055,"#00ff00"),o.globalCompositeOperation="lighter";for(let f=0;f<8;f++)n(.72+f*.03,"#00000e");o.restore()}const r=new c1(s);return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=mt,r}const[Yt,Vo]=R0.gateway.points,lt=e0(R0.lane.from,[R0.lane.to[0]-R0.lane.from[0],R0.lane.to[1]-R0.lane.from[1]]),dt=e0(Yt,[Vo[0]-Yt[0],Vo[1]-Yt[1]]),w1=-Ve(dt,lt.ox,lt.oz)[1]/(dt.cx*lt.ax+dt.cz*lt.az),He=e0(ae(lt,w1,0),[dt.cx,dt.cz]),o0=e0(F0.foot,[F0.toward[0]-F0.foot[0],F0.toward[1]-F0.foot[1]]),Pe=.6,z0=F0.end,U0=F0.risers,{foot:Xt,toward:Wo}=B0.steps,Vt=e0(Xt,[Wo[0]-Xt[0],Wo[1]-Xt[1]]),b0=e0(gt.axis.origin,gt.axis.along),Po={id:"elena-south",name:"Calle Elena (south)",pts:[gt.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},G0=e0(_e.foot,[_e.toward[0]-_e.foot[0],_e.toward[1]-_e.foot[1]]),To=15.8,tt=[-154.45,99.4],Ft=ae(G0,To,0),je=e0(tt,[Ft[0]-tt[0],Ft[1]-tt[1]]),u0=Math.hypot(Ft[0]-tt[0],Ft[1]-tt[1]),x1={id:"eva-west",name:"Calle Eva",pts:[Po.pts[3],_e.foot,ae(G0,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},v0=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[R0.lane.from,R0.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},Po,{id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],tt],hw:.85,front:2.3,walk:[0,99],kind:2},x1],Ce=e0(f0.frame.origin,f0.frame.along),l0=f0.frame.length,ye=f0.frame.halfWidth,be=f0.level.rise,pt=be+2.65,_t=.087,Nt=.94,ot=.94,Ao=f0.doors.map(s=>{const o=Math.max(s.along,f0.level.rampLength+ot+.26+s.width/2),e=s.width/2+.26+ot/2;return{...s,along:o,bays:[o-e,o+e]}});function ao(s,o,e=0){return Math.abs(o)<=ye+Nt-e&&Ao.some(t=>t.side*o>0&&t.bays.some(n=>Math.abs(n-s)<ot/2-e))}const Tt=O0.points.map(([s,o])=>Ve(Ce,s,o)),Oe={a0:l0,a1:(Tt[0][0]+Tt[1][0])/2,hw:Math.abs(Tt[0][1]-Tt[1][1])/2},$s={a0:-1.6},Je={a0:Oe.a1,a1:Oe.a1+5,hw:1.7,path:.95},Be=e0([-170.75,68.45],[.3,.954]),p0=1.15,a0=7.4,Ee=1.45,w0=Pe+2.85,no=[-176.66,20.09],ro=[-128.57,91.95],Qs=-.16,we={x0:-185,x1:-168.3,z0:10.6,z1:29.4},s0=[{id:"walk-apron",f:Ce,a0:$s.a0,a1:.02,c0:-ye,c1:ye,kind:1,y:0},{id:"walkway",f:Ce,a0:0,a1:l0,c0:-ye,c1:ye,kind:2,y:be},{id:"walk-court",f:Ce,a0:Oe.a0,a1:Oe.a1,c0:-Oe.hw,c1:Oe.hw,kind:2,y:be},{id:"miguel",f:Be,a0:0,a1:a0,c0:-Ee,c1:Ee,kind:2,y:Pe},{id:"junction",f:e0([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:Ce,a0:Je.a0,a1:Je.a1-.5,c0:-.95,c1:Je.path,kind:1,y:be},{id:"miguel-return",f:je,a0:-.25,a1:u0,c0:-1.27,c1:1.27,kind:2,y:Pe}];function Js(s,o){if(s<0)return 0;const{rampAcross:e,rampLength:t,risers:n}=f0.level;return o>e[0]?Math.min(1,s/t)*be:be*n.filter(r=>s>=r).length/n.length}function ea(s,o){return s<0?0:s>=_e.end?.5+(Pe-.5)*Math.min(1,(s-_e.end)/(To-_e.end)):o>=_e.across[0]&&o<=_e.across[1]?.5*_e.risers.filter(e=>s>=e).length/_e.risers.length:.5*s/_e.end}function b1(s,o){const e=rs(s,o);if(e!==void 0)return e;const[t,n]=Ve(Ce,s,o);if(t>=0&&t<=l0&&Math.abs(n)<=ye)return Js(t,n);if(ao(t,n))return be+_t;if(t>l0&&t<=Oe.a1&&Math.abs(n)<=Oe.hw||t>Oe.a1&&t<=Je.a1+.3&&Math.abs(n)<=Je.hw+.3)return be;const[r,a]=Ve(Vt,s,o);if(r>=0&&r<=B0.steps.end&&Math.abs(a)<=B0.steps.width/2)return .5*B0.steps.risers.filter(_=>r>=_).length/B0.steps.count;const[l,i]=Ve(o0,s,o);if(l>0&&Math.abs(i)<2.2)return l>=z0?Pe:i>=F0.across[0]?Pe*U0.filter(_=>l>=_).length/U0.length:Pe*l/z0;const[c,u]=Ve(G0,s,o);if(c>=0&&c<To+1.1&&Math.abs(u)<1.1)return ea(c,u);const[f,h]=Ve(je,s,o);if(f>-.5&&f<=u0&&Math.abs(h)<1.4)return Pe;const[g,v]=Ve(Be,s,o);return g>-1&&g<a0+1&&Math.abs(v)<2||j0(v0[4],s,o).d<2?Pe:0}function j0(s,o,e){let t={d:1/0,s:0,side:0},n=0;for(let r=0;r+1<s.pts.length;r++){const a=s.pts[r],l=s.pts[r+1],i=l[0]-a[0],c=l[1]-a[1],u=Math.hypot(i,c);let f=((o-a[0])*i+(e-a[1])*c)/(u*u);f=Math.max(0,Math.min(1,f));const h=a[0]+i*f,g=a[1]+c*f,v=Math.hypot(o-h,e-g);v<t.d&&(t={d:v,s:n+f*u,side:Math.sign(i*(e-a[1])-c*(o-a[0]))}),n+=u}return t}function c0(s,o,e,t=0){const[n,r]=Ve(s.f,o,e);return n>=s.a0-t&&n<=s.a1+t&&r>=s.c0-t&&r<=s.c1+t}function M0(s,o,e,t,n){return[ae(s,o,t),ae(s,e,t),ae(s,e,n),ae(s,o,n)]}function ta(s,o){const e=[];for(let t=0;t+1<s.pts.length;t++){const n=s.pts[t],r=s.pts[t+1],a=r[0]-n[0],l=r[1]-n[1],i=Math.hypot(a,l),c=a/i,u=l/i,f=-u*o,h=c*o,g=.02;if(e.push([[n[0]-c*g+f,n[1]-u*g+h],[r[0]+c*g+f,r[1]+u*g+h],[r[0]+c*g-f,r[1]+u*g-h],[n[0]-c*g-f,n[1]-u*g-h]]),t>0){const v=[];for(let _=0;_<16;_++){const D=_/16*Math.PI*2;v.push([n[0]+Math.cos(D)*o,n[1]+Math.sin(D)*o])}e.push(v)}}return e}function At(s,o,e,t){const n=o.map(([r,a,l])=>[r,t??a-e,l]);s.quad(...o),s.quad(n[3],n[2],n[1],n[0]);for(let r=0;r<4;r++){const a=(r+1)%4;s.quad(n[r],n[a],o[a],o[r])}}function io(s,o){const e=o.length-1;for(let f=1;f<=e;f++){const h=o[f-1],g=o[f];for(let v=0;v<4;v++){const _=(v+1)%4;s.quad(h[v],h[_],g[_],g[v])}}const[t,n,r,a]=o[0];s.quad(a,r,n,t);const[l,i,c,u]=o[e];s.quad(l,i,c,u)}const oa=`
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
`,sa=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,aa=`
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
`;function Ne(s){const o={color:16777215,roughness:1,metalness:0,...s.params??{}},e=s.physical?new V1({...o,clearcoat:1}):new W1(o);return e.shadowSide=wt,e.onBeforeCompile=t=>{if(t.uniforms.uTime=ve.uTime,t.uniforms.uWind=ve.uWind,t.uniforms.uSunDir=ve.uSunDir,t.uniforms.uSunColor=ve.uSunColor,t.uniforms.uBounce=ve.uBounce,t.uniforms.uProbeOn=ve.uProbeOn,t.uniforms.uProbeA=ve.uProbeA,t.uniforms.uProbeB=ve.uProbeB,t.uniforms.uProbeC=ve.uProbeC,t.uniforms.uProbeD=ve.uProbeD,t.uniforms.uProbeOrigin=ve.uProbeOrigin,t.uniforms.uProbeSize=ve.uProbeSize,t.uniforms.uPcss=ve.uPcss,t.uniforms.uFlash=ve.uFlash,t.uniforms.uCoverA=ve.uCoverA,t.uniforms.uCoverB=ve.uCoverB,t.uniforms.uGroundBounce=ve.uGroundBounce,t.uniforms.uSkyWarm=ve.uSkyWarm,s.uniforms)for(const r of Object.keys(s.uniforms))t.uniforms[r]=s.uniforms[r];t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
${sa}
${s.vertexPars??""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${s.vertexBegin??"vPSway = 0.0;"}`).replace("#include <project_vertex>",`#include <project_vertex>
 { vec4 pw = vec4(transformed, 1.0); vec3 pn = objectNormal;
   #ifdef USE_INSTANCING
     pw = instanceMatrix * pw; pn = mat3(instanceMatrix) * pn;
   #endif
   vPWorld = (modelMatrix * pw).xyz; vPNormal = normalize(mat3(modelMatrix) * pn); }
 vPUv = uv; vPSeed = aSeed;
 #ifdef USE_INSTANCING
   vPSeed = fract(float(gl_InstanceID) * 0.6180339 + aSeed);
 #endif`);let n=t.fragmentShader;n=n.replace("#include <common>",`#include <common>
${oa}
${s.surface}`),n=n.replace("#include <map_fragment>",`PS ps = pilotSurface(vPWorld, vPUv, normalize(vPNormal));
       #ifdef USE_MAP
         { vec4 mc = texture2D(map, vMapUv); ps.albedo = mix(ps.albedo, mc.rgb, mc.a); }
       #endif
       diffuseColor.rgb = ps.albedo; diffuseColor.a *= ps.alpha;
       ${s.alphaTest?`if (diffuseColor.a < ${s.alphaTest.toFixed(3)}) discard;`:""}`),n=n.replace("#include <roughnessmap_fragment>","float roughnessFactor = ps.rough;"),n=n.replace("#include <metalnessmap_fragment>","float metalnessFactor = ps.metal;"),n=n.replace("#include <normal_fragment_maps>","normal = pilotBump( normal, ps.height, ps.bump );"),n=n.replace("#include <emissivemap_fragment>","totalEmissiveRadiance += ps.emissive;"),n=n.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      { vec3 dn = dFdx(normal); vec3 dm = dFdy(normal); float var = 0.25 * (dot(dn, dn) + dot(dm, dm));
        material.roughness = clamp(sqrt(material.roughness * material.roughness + min(2.0 * var, 0.18)), 0.04, 1.0); }
      #ifdef USE_CLEARCOAT
        { vec3 dn2 = dFdx(normal); vec3 dm2 = dFdy(normal); float var2 = 0.25 * (dot(dn2, dn2) + dot(dm2, dm2));
          float nv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
          float cr = ps.ccRough + 0.08 * pow(1.0 - nv, 4.0);
          material.clearcoat = ps.clear; material.clearcoatRoughness = clamp(sqrt(cr * cr + min(3.0 * var2, 0.25)), 0.03, 1.0); }
      #endif`),n=n.replace("#include <lights_fragment_maps>",aa),n=n.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${s.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${s.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),n=n.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${s.translucency||s.key==="foliagecore"?" + 2.0":""}, ${s.transparent?"0.0":"g_sunVis"});`),t.fragmentShader=n},e.customProgramCacheKey=()=>s.key,e}function t0(s){let o=s>>>0;return()=>{o=o+1831565813>>>0;let e=o;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function $0(s){let o=2166136261;for(let e=0;e<s.length;e++)o^=s.charCodeAt(e),o=Math.imul(o,16777619);return o>>>0}function M(s,o,e){return o+(e-o)*s()}function na(s,o,e){const t=t0(2708),n=s(Ne({key:"eva-leaf",params:{side:wt},translucency:!0,surface:`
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
}`})),r=s(o.bark),a=new J(0,1,0),l=m=>m.toArray();function i(m,L,E,oe=E*.65){const U=L.clone().sub(m).normalize(),se=U.clone().cross(Math.abs(U.y)>.96?new J(1,0,0):a).normalize(),$=U.clone().cross(se),ee=E>.036?8:3;let x=m.clone().addScaledVector(se,E),G=L.clone().addScaledVector(se,oe);for(let Y=1;Y<=ee;Y++){const ie=Math.PI*2*Y/ee,fe=se.clone().multiplyScalar(Math.cos(ie)).addScaledVector($,Math.sin(ie)),ne=m.clone().addScaledVector(fe,E),xe=L.clone().addScaledVector(fe,oe);r.quad(l(x),l(ne),l(xe),l(G)),E>.024&&(r.quad(l(m),l(ne),l(ne),l(x)),r.quad(l(L),l(G),l(G),l(xe))),x=ne,G=xe}}function c(m,L,E,oe,U,se=0){if(E<.001)return;const $=Math.cos(L),ee=Math.sin(L),x=m.clone().add(new J($*E,oe,ee*E)),G=m.clone().lerp(x,.49);G.y+=E*.21,n.seed=se+t();for(const Y of[-1,1]){const ie=G.clone().add(new J(ee*U*Y,-U*.38,-$*U*Y)),fe=m.clone().lerp(x,.81).add(new J(ee*U*Y*.66,E*.08,-$*U*Y*.66));n.quadUV(l(m),l(ie),l(fe),l(x),[.5,0],[.5+Y*.5,.48],[.5+Y*.33,.81],[.5,1])}}function u(m,L,E,oe=0){const U=t()*6;for(let se=0;se<E;se++){const $=L*(.51+.6*t());c(m,U+se*2.4,$,$*(t()*1.9-.96),$*(oe?.43:.24),oe)}}function f(m,L,E,oe,U=0){for(let se=0;se<oe*(.55+e*.45);se++){const $=se*2.4,ee=E*Math.sqrt(t()),x=m.clone().add(new J(Math.cos($)*ee,L*(.5+t()*.51),Math.sin($)*ee));i(m,x,.009,.003);for(let G=1;G<=3;G++)u(m.clone().lerp(x,G/3),.067+E*.13,6);U&&t()<.23&&u(x,.048,7,U)}}for(const[m,L]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let E=m;E<L;E+=.14)f(new J(E,Ge(E)+.05,1.31),.24+t()*.092,.111,9);for(let E=m+.51;E<L;E+=1.26+t()*.75)f(new J(E,Ge(E)+.05,2.1+t()*.49),.4+t()*.48,.31,18,1)}for(const[m,L]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let E=m;E<L;E+=.26)f(new J(E,m>32?.66:Ge(m)+.26,m>32?-2.067:-1.26),.33+t()*.43,.17,14,t()<.5?2:1);function h(m,L,E,oe,U){const se=m.clone().add(new J(Math.cos(L)*E,E*(.31+t()),Math.sin(L)*E));if(m.x<22?se.z=Math.max(-1.14,se.z):se.z=Math.max(-3.19,Math.min(-2.28,se.z)),U>.035){const $=m.clone().lerp(se,.43);$.y-=.09*E,$.x+=.11*E*Math.sin(L),i(m,$,U,U*.83),i($,se,U*.83,U*.64)}else i(m,se,U,U*.64);if(oe)for(let $=0;$<3;$++)h(se,L+$*2.1+t(),E*.66,oe-1,U*.56);else for(let $=0;$<4;$++)u(m.clone().lerp(se,.25*($+1)),.263,9)}const g=new J(31.47,.82,-3.05),v=s(o.pot);for(let m=0;m<20;m++){const L=(E,oe,U)=>[g.x+Math.cos(E*Math.PI/10)*oe,U,g.z+Math.sin(E*Math.PI/10)*oe];v.quad(L(m,.18,.82),L(m,.265,1.24),L(m+1,.265,1.24),L(m+1,.18,.82)),v.quad(L(m,.27,1.19),L(m,.27,1.26),L(m+1,.27,1.26),L(m+1,.27,1.19)),s(o.soil).quad(L(m,0,1.24),L(m+1,.27,1.24),L(m+1,.27,1.24),L(m,.27,1.24))}const _=new J(31.31,2.14,-2.91);i(g,_,.042);for(let m=0;m<8;m++)h(_,m*2.4,.23+.03*m,1,.018);f(new J(31.47,1.21,-3.05),.32,.21,14);const D=new J(17.34,.87,-1.31),k=new J(17.21,2.62,-1.21),W=new J(17.43,1.63,-1.26),z=[[D,.135],[D.clone().lerp(W,.68),.111],[W,.11],[W.clone().lerp(k,.22),.099],[k,.078]];for(let m=0;m<12;m++){let L=function(E,oe){const[U,se]=z[E],$=oe*Math.PI/6;return l(U.clone().add(new J(Math.cos($)*se,0,Math.sin($)*se)))};for(let E=1;E<z.length;E++)r.quad(L(E-1,m),L(E,m),L(E,m+1),L(E-1,m+1));r.quad(l(k),L(4,m+1),L(4,m+1),L(4,m))}for(const m of[-1,1]){const L=W.clone().lerp(k,m<0?.39:.68),E=L.clone().add(new J(m*.24,.32,.055)),oe=E.clone().add(new J(m*.46,.43,.19));i(L,E,.069,.054),i(E,oe,.057,.039),h(oe,m<0?2.7:.31,.58,2,.039)}for(let m=0;m<12;m++)h(k,m*2.4,.32+t()*.2,2,.028);for(let m=0;m<6;m++)h(k,m*1.04,.73+t()*.36,3,.081);for(let m=0;m<5;m++){const L=new J(8.97+t()*.77,.83,-2.98+t()*.5),E=L.clone().add(new J(t()*.48-.24,1.1+t(),t()*.54-.27));i(L,E,.094,.063);for(let oe=0;oe<9;oe++){const U=.5+m*.82+oe*Math.PI+.24*t(),se=E.clone().add(new J(Math.cos(U)*t()*.83,.32+t()*.76,Math.sin(U)*t()*.87));i(E,se,.03,.015);const $=.29+t()*.73,ee=.53+t()*.91,x=.213+t()*.14;n.seed=.18+t()*.77;const G=Math.cos(U),Y=Math.sin(U);for(const ie of[-1,1]){let fe=se,ne=se.clone().add(new J(Y*.005*ie,0,-G*.005*ie));for(let xe=1;xe<=9;xe++){const Me=xe/9,De=x*Math.pow(Math.sin(Math.PI*Me),.56),Re=.24*Math.sin(Me*Math.PI),Se=se.clone().add(new J(G*$*Me,ee*Me+Re,Y*$*Me)),Te=Se.clone().add(new J(Y*De*ie,-De*(.35+.27*Math.sin(Me*11+m)),-G*De*ie)),Fe=(xe-1)/9;if(xe===1||xe===9||(oe+3*m+xe*2+ie)%13!==0)n.quadUV(l(fe),l(Se),l(Te),l(ne),[.5,Fe],[.5,Me],[.5+.5*ie,Me],[.5+.5*ie,Fe]);else{const Q=ne.clone().lerp(Te,.8);n.quadUV(l(fe),l(Se),l(Q),l(ne),[.5,Fe],[.5,Me],[.5+.5*ie,Me],[.5+.5*ie,Fe])}fe=Se,ne=Te}}}}function R(m,L,E,oe){const U=m.clone().lerp(L,.68);m.x>33&&U.set(34.25,2.86,-2.02),U.x-=.16,i(m,U,.032),i(U,L,.024);for(let se=0;se<6;se++){const $=.28+.12*se,ee=m.clone().lerp(U,$),x=se%2?1:-1,G=ee.clone().add(new J((.09+t()*.21)*x,.21+t()*.19,m.z>0?-.06:.06));for(let Y=1;Y<=3;Y++){const ie=ee.clone().lerp(G,Y/4),fe=ie.clone().add(new J(x*(.06+.17*t()),t()*.29-.095,(m.z>0?-1:1)*.085));i(ie,fe,.005,.002),u(fe,.114,6),oe&&se>2&&t()<.42&&u(fe,.065,6,oe)}i(ee,G,.009),u(G,.14,9),u(ee,.09,6)}for(const se of[-1,1]){let $=L;for(let ee=1;ee<=12;ee++){const x=L.clone().addScaledVector(E,ee*se/12);x.y+=.13*Math.sin(ee*.75)+.16*Math.sin(ee*.49+m.x)-.095*t(),i($,x,.014);for(let G=0;G<6;G++){const Y=x.clone().add(new J(t()*.38-.19,t()*.66-.36,t()*.36-.18));i(x,Y,.004),u(Y,.134,8),u(x.clone().lerp(Y,.49),.113,5),oe&&t()<.71&&u(Y,.099,9,oe)}$=x}}}for(const[m,L,E]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1],[27.6,.925,1]])R(new J(m,Ge(m),L),new J(m,Ge(m)+2.06,L-.04),new J(m>27?.81:m===16.63?1.34:m===22?1.02:1.81,0,0),E);R(new J(28.87,.86,-1.22),new J(28.68,3.68,-1.19),new J(1.49,0,0),1),R(new J(33.73,.66,-2.05),new J(34.33,2.96,-.89),new J(0,0,1.32),1),R(new J(11.27,.77,-5.43),new J(11.24,2.67,-4.58),new J(0,0,1.68),1),R(new J(24.05,.63,1.69),new J(24.09,2.74,2.16),new J(0,0,1.23),1);for(let m=32.2;m<34.1;m+=.13){const L=new J(m,.68,-2.03);for(let E=0;E<13;E++)c(L,E*2.4,.18+t()*.21,.08+t()*.36,.019)}for(let m=16.58;m<20.63;m+=.3){const L=new J(m,Ge(16.3)+.295,-1.13);for(let E=0;E<9;E++)c(L,E*2.4,.088+t()*.15,.15+t()*.21,.012)}for(const m of[18.52,20.86]){const L=new J(m,.65,4.1);i(L,L.clone().addScaledVector(a,2.54),.048);for(let E=0;E<10;E++)f(L.clone().addScaledVector(a,.236*E),.36,E>7?.12:.23,13)}const P=new J(17.86,3.17,3.82);i(new J(18,.65,3.82),P,.103,.082);for(let m=0;m<14;m++){const L=m*2.4,E=Math.cos(L),oe=Math.sin(L);let U=P;for(let se=1;se<=17;se++){const $=se/17,ee=P.clone().add(new J(E*$*1.43,2.37*$-(1.1+m*.128)*$*$,oe*$*1.43));i(U,ee,.013*(1-$*.8));for(const x of[-1,1])c(ee,L+x*1.24,.38*Math.sin(Math.PI*$)+.04,-.215*$,.032);U=ee}}for(const m of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])f(new J(m,Ge(16.3)+.28,-1.25),.57+t()*.32,.146,18);for(const m of[5.81,7.19,18.76,20.64])for(let L=0;L<5;L++)f(new J(m,Ge(m)+.05,1.47+L*.125),.25+t()*.13,.092,7)}const ra=new y0(Ce.ox,Ce.oz,Ce.ax,Ce.az),y1=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function Oo(s=new de(1,1,1),o="stucco"){return Ne({key:o,uniforms:{uTint:{value:s},uWalkF:{value:ra},uStains:ve.uStains},surface:y1+`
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
}`})}function ia(){return Ne({key:"painted",surface:y1+`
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
}`})}const S1=`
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
`;function ca(s){return Ne({key:"ground",physical:!0,uniforms:{...s,uPoolPlan:{value:Zs()}},surface:S1+`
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
  float rough = 0.9, h = 0.0, glaze = 0.0;
  vec3 c;
  if (kind > 0.5 && kind < 1.5) {
    // IMG_2201: three full columns and a narrow aggregate margin.
    // The margin ends where the paving widens, with a flush mortar joint.
    edgeD = max(0.0,-clayEdge);
    // Reset grout only under the transverse drain on the south branch.
    bool branch = abs(sg.y) < 0.76 && sg.x<31.5;
    if (branch && sg.x >= 0.0) grid = sg;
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
    if (branch && abs(sg.x)<0.048) {
      float slot = step(abs(sg.x),0.035)*smoothstep(0.22,0.3,abs(fract(sg.y*38.0)-0.5))*resolved(0.03);
      c = vec3(0.13,0.08,0.055)*(1.0-0.82*slot);
      rough=0.67;
      h=-0.002-0.006*slot;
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
}`})}function la(s="terracotta"){return Ne({key:s,surface:S1+`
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
}`})}function ua(){return Ne({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function fa(){return Ne({key:"roof",surface:`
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
}`})}function Dt(s=new de(.28,.14,.07),o="timber"){return Ne({key:o,physical:!0,uniforms:{uTone:{value:s}},surface:`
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
}`})}function co(s,o){return Ne({key:o,uniforms:{uIron:{value:s}},surface:`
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
}`})}function ha(){return Ne({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function da(){const s=Ne({key:"awning",surface:`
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
}`});return s.side=wt,s}function Kt(s="leaves",o=.55){const e=Ne({key:s,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return e.side=wt,e}function Ho(s=new de(.2,.15,.11),o="bark"){return Ne({key:o,uniforms:{uBark:{value:s}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function pa(){return Ne({key:"pot",surface:`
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
}`})}function lo(s=null,o=new de(.78,.78,.74),e="ceramic"){return Ne({key:e,physical:!0,params:s?{map:s}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function va(){return Ne({key:"coping",surface:`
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
}`})}function ma(){return Ne({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function ga(){return Ne({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function wa(){return Ne({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function xa(){return Ne({key:"water",physical:!0,surface:`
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
}`})}function ba(){return Ne({key:"pooltile",physical:!0,surface:`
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
}`})}function Bo(s=6){return Ne({key:"lanternglass",uniforms:{uGlow:{value:s}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function ya(){const s=Ne({key:"lanternpane",transparent:!0,surface:`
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
}`});return s.transparent=!0,s.depthWrite=!1,s.side=wt,s}function Q0(s,o){return Ne({key:o,uniforms:{uCloth:{value:s}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function Sa(){return Ne({key:"coir",surface:`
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
}`})}function Ma(){return Ne({key:"soilmound",surface:`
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
}`})}function za(s,o,e){const t=s.painted,n=s.ironBlack,r=s.timberDark;e(s.ironGreen,33.11,33.44,.203,.41,1.53,1.89),e(n,33.15,33.4,.193,.21,1.76,1.8),e(s.ironGreen,33.09,33.46,.182,.42,1.883,1.92),e(s.brass,33.24,33.29,.193,.21,1.615,1.65),io(o(t),Array.from({length:25},(i,c)=>{const u=-5.22+c*.052,f=2.98-.4*(u+4.6)**2;return[[11.72,2.69,u],[11.72,f,u],[11.36,f,u],[11.36,2.69,u]]}));for(let i=0;i<12;i++){const c=-5.074+i*.079;e(r,11.51,11.55,c,c+.075,.805,2.73)}e(s.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const i of[-5.66,-3.39]){e(t,11.65,11.78,i-.63,i+.63,4,5.92),e(r,11.63,11.66,i-.5,i+.5,4.1,5.72);for(let c=0;c<24;c++)e(r,11.592,11.633,i-.48,i+.48,4.11+c*.066,4.161+c*.066);e(t,11.55,11.79,i-.66,i+.66,5.73,5.85)}function a(i,c,u,f,h,g,v){const _=i-u/2,D=i+u/2,k=(R,P,m,L,E,oe,U)=>e(R,P,m,c+(g>0?L:-E),c+(g>0?E:-L),f+oe,f+U),W=v==="gate";W||k(s.glass,_,D,0,.035,0,h);for(const R of[_-.06,D])k(t,R,R+.06,-.012,W?.11:.122,-.04,h+.065);if(k(t,_-.09,D+.09,0,.11,h,h+.085),k(s.terracotta,_-.08,D+.08,0,.14,-.04,0),v==="grille"){for(let R=_;R<=D;R+=.106)k(n,R,R+.016,.118,.134,0,h);for(const R of[0,.19,h*.53,h-.18,h-.025])k(n,_,D,.104,.126,R,R+.024);for(const R of[_,D-.032])k(n,R,R+.032,.035,.14,0,h);k(r,i-.024,i+.024,.034,.06,0,h);return}const z=Math.ceil(u/.088);for(let R=0;R<z;R++){const P=_+R*u/z;k(R%5===1?s.timberBench:r,P,P+u/z-.003,.034,.063,.01,h)}for(const R of[_,i-.024,D-.048])k(r,R,R+.048,.06,.081,0,h);if(W){for(const R of[.01,h-.13])k(r,_,D,.064,.085,R,R+.112);k(s.brass,D-.14,D-.084,.064,.108,.89,1.04),k(s.steel,D-.22,D-.085,.106,.135,.96,.985)}else for(let R=.07;R<h-.06;R+=.06)k(r,_+.04,D-.04,.061,.09,R,R+.039)}a(12.43,-1.96,.89,.78,2.1,1,"gate"),a(6.5,3.58,.94,.77,1.92,-1,"gate"),a(19.7,4.54,1.54,.65,2,-1,"gate"),a(25.515,1.14,1,.57,2.1,-1,"gate"),a(29.245,1.92,1.05,.87,2.09,-1,"gate"),a(32.49,.61,.83,.57,2.1,-1,"gate");for(const[i,c,u]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])a(i,c,u,1.58,1.55,1,"grille");for(const[i,c,u]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])a(i,c,u,4.19,1.56,1,"shutter");for(const[i,c]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])a(i,c,1.38,4.05,1.63,-1,"shutter");for(const[i,c,u]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])e(t,i,c,u-.22,u+.108,6.18,6.36),e(t,i,c,u-.16,u+.045,6.36,6.47);e(t,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const i of[11.87,12.91])e(r,i,i+.078,-1.8,-1.38,2.89,2.99);e(s.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),e(s.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const i of[29.55,31.97]){e(t,i,i+.17,-1.86,-1.67,.59,3.2);for(const c of[.62,1.55,2.89])e(t,i>31&&c<1?32:i-.03,i+.2,-1.9,-1.64,c,c+.08)}io(o(t),Array.from({length:43},(i,c)=>{const u=Math.cos(Math.PI*(1-c/42)),f=30.845+1.155*u,h=3.12-.63*(1-Math.sqrt(1-u*u));return[[f,h,-2.08],[f,3.15,-2.08],[f,3.15,-1.765],[f,h,-1.765]]})),e(s.soil,27.25,27.94,.875,1.035,.82,.961),e(t,27.19,28,.832,.875,.42,.998);for(const i of[27.19,27.94])e(t,i,i+.06,.875,1.035,.42,.998);for(const[i,c]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])e(t,i,c,.947,1.08,.41,.91),e(t,i,c,.932,1.08,.91,.938);e(t,31.41,31.91,-3.501,-3.48,1.04,1.42),e(s.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),e(n,31.95,32.02,-1.88,-1.21,2.95,3.006),e(n,31.85,32.09,-1.46,-1.2,2.86,2.95),e(s.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),e(n,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const i of[31.86,32.056])for(const c of[-1.44,-1.226])e(n,i,i+.02,c,c+.02,2.58,2.89);const l=co(new de(.19,.082,.054),"eva-oxide");l.name="oxidised-iron";for(let i=0;i<48;i++){let c=function(v,_,D){const k=29.99+Math.cos(v)*_;return[k,Ge(k)+D,-.63+Math.sin(v)*_]},u=function(v,_,D,k){const W=o(l);W.quad(c(f,v,D),c(h,v,D),c(h,_,D),c(f,_,D)),W.quad(c(f,_,k),c(f,_,D),c(h,_,D),c(h,_,k)),v>0&&W.quad(c(h,v,k),c(h,v,D),c(f,v,D),c(f,v,k))};const f=i*Math.PI/24,h=(i+1)*Math.PI/24,g=o(l);g.quad(c(f,0,.003),c(h,.192,.003),c(h,.192,.003),c(f,.192,.003)),g.quad(c(f,.192,-.01),c(f,.192,.003),c(h,.192,.003),c(h,.192,-.01));for(const v of[.033,.073,.113,.146,.181])u(v,v+.008,.007,.003);if(i%3===0){const[v,_,D]=c(f,.166,.003);e(s.steel,v-.005,v+.005,D-.005,D+.005,_-.001,_+.003)}}for(let i=-7;i<=7;i++){const c=29.99+i*.017,u=Math.sqrt(.138**2-(c-29.99)**2);e(l,c-.0025,c+.0025,-.63-u,-.63+u,Ge(c)+.002,Ge(c)+.0055)}for(const[i,c,u]of[[0,9.79,-1.06],[0,5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let f=i;f<c;f+=.54){const h=Math.min(c,f+.54);e(t,f,h,u-.06,u+.06,.21,Ge(f)+.114),e(t,f,h,u-.049,u+.049,Ge(f)+.112,Ge(f)+.124)}for(const i of[.45,26.08]){const c=Ge(i);for(let u=0;u<57;u++)e(l,i-.055,i+.055,-1+u*.035,-.982+u*.035,c-.004,c+.007);for(const u of[i-.066,i+.055])e(l,u,u+.011,-1,1,c-.008,c+.008)}for(const[i,c,u]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const f=Ge(i)+(i<4?.075:.007);e(l,i-u/2,i+u/2,c-u*.42,c+u*.42,f-.03,f),e(l,i-u*.46,i+u*.46,c-u*.38,c+u*.38,f,f+.004);for(let h=-5;h<=5;h++){const g=i+h*u*.075;e(l,g-.004,g+.004,c-u*.34,c+u*.34,f+.004,f+.006)}}for(const[i,c]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const u=Ge(i),f=i===1.8?2.83:.61;if(e(s.ironGreen,i-.065,i+.065,c-.065,c+.065,u,u+f),e(s.lanternPane,i-.11,i+.11,c-.11,c+.11,u+f-.16,u+f+.042),e(n,i-.133,i+.133,c-.133,c+.133,u+f+.04,u+f+.086),f>1){for(let h=0;h<9;h++){const g=.18-.017*h;e(n,i-g,i+g,c-g,c+g,u+f+.086+h*.02,u+f+.106+h*.02)}e(s.steel,i-.16,i+.16,c-.02,c+.086,u+2.28,u+2.39)}}}const ka=()=>Ne({key:"eva-pressed-clay",surface:`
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
}`}),M1=()=>Ne({key:"eva-lime",surface:`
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
}`}),Pa=()=>Ne({key:"eva-earth",surface:`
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
}`});class Le{constructor(){V(this,"pos",[]);V(this,"nor",[]);V(this,"uv",[]);V(this,"idx",[]);V(this,"seeds",[]);V(this,"seed",0);V(this,"extra",{});V(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,e){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*e).fill(0),this.extraSize[o]=e)}vertex(o,e,t,n,r){const a=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(t,n),this.seeds.push(this.seed);for(const l of Object.keys(this.extra)){const i=this.extraSize[l],c=r&&r[l]?r[l]:new Array(i).fill(0);for(let u=0;u<i;u++)this.extra[l].push(c[u])}return a}tri(o,e,t){this.idx.push(o,e,t)}quad(o,e,t,n,r=0,a=0,l){const i=Yo(o,e,n),c=Math.hypot(e[0]-o[0],e[1]-o[1],e[2]-o[2]),u=Math.hypot(n[0]-o[0],n[1]-o[1],n[2]-o[2]),f=this.vertex(o,i,r,a,l),h=this.vertex(e,i,r+c,a,l),g=this.vertex(t,i,r+c,a+u,l),v=this.vertex(n,i,r,a+u,l);this.tri(f,h,g),this.tri(f,g,v)}quadUV(o,e,t,n,r,a,l,i){const c=Yo(o,e,n),u=this.vertex(o,c,r[0],r[1]),f=this.vertex(e,c,a[0],a[1]),h=this.vertex(t,c,l[0],l[1]),g=this.vertex(n,c,i[0],i[1]);this.tri(u,f,h),this.tri(u,h,g)}box(o,e,t,n,r,a){this.quad([o,e,a],[n,e,a],[n,r,a],[o,r,a],o,e),this.quad([n,e,t],[o,e,t],[o,r,t],[n,r,t],-n,e),this.quad([n,e,a],[n,e,t],[n,r,t],[n,r,a],a,e),this.quad([o,e,t],[o,e,a],[o,r,a],[o,r,t],-t,e),this.quad([o,r,a],[n,r,a],[n,r,t],[o,r,t],o,-a),this.quad([o,e,t],[n,e,t],[n,e,a],[o,e,a],o,t)}obox(o,e,t,n,r,a,l,i){const c=-n,u=t,f=r/2,h=a/2,g=(z,R)=>[o+t*z+c*R,e+n*z+u*R],v=g(-f,-h),_=g(f,-h),D=g(f,h),k=g(-f,h),W=(z,R)=>this.quad([z[0],l,z[1]],[R[0],l,R[1]],[R[0],i,R[1]],[z[0],i,z[1]],0,l);W(_,v),W(D,_),W(k,D),W(v,k),this.quad([v[0],i,v[1]],[k[0],i,k[1]],[D[0],i,D[1]],[_[0],i,_[1]],0,0)}horizontal(o,e,t=!0,n,r=[]){const a=[...o];for(const h of r)a.push(...h);const l=o.map(h=>new h0(h[0],h[1])),i=r.map(h=>h.map(g=>new h0(g[0],g[1]))),c=O1.triangulateShape(l,i),u=t?[0,1,0]:[0,-1,0],f=this.vertexCount;for(const h of a){const g=n?n(h[0],h[1]):[h[0],h[1]];this.vertex([h[0],e,h[1]],u,g[0],g[1])}for(const h of c){const g=a[h[0]],v=a[h[1]],_=a[h[2]];(v[0]-g[0])*(_[1]-g[1])-(v[1]-g[1])*(_[0]-g[0])<0===t?this.tri(f+h[0],f+h[1],f+h[2]):this.tri(f+h[0],f+h[2],f+h[1])}}merge(o){const e=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const t of o.idx)this.idx.push(t+e)}build(){const o=new C0;o.setAttribute("position",new Ye(this.pos,3)),o.setAttribute("normal",new Ye(this.nor,3)),o.setAttribute("uv",new Ye(this.uv,2)),o.setAttribute("aSeed",new Ye(this.seeds,1));for(const e of Object.keys(this.extra))o.setAttribute(e,new Ye(this.extra[e],this.extraSize[e]));return o.setIndex(this.vertexCount>65535?new l1(this.idx,1):new u1(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function Yo(s,o,e){const t=o[0]-s[0],n=o[1]-s[1],r=o[2]-s[2],a=e[0]-s[0],l=e[1]-s[1],i=e[2]-s[2];let c=n*i-r*l,u=r*a-t*i,f=t*l-n*a;const h=Math.hypot(c,u,f)||1;return c/=h,u/=h,f/=h,[c,u,f]}function Ta(s,o=1){const e=new K0;e.name="W2",e.position.set(Qe.ox,0,Qe.oz),e.rotation.y=Math.atan2(-Qe.az,Qe.ax);const t=ka(),n=M1(),r=Pa(),a=new Map;function l(z){return a.has(z)||a.set(z,new Le),a.get(z)}function i(z,R,P,m,L,E,oe){l(z).box(R,E,m,P,oe,L)}function c(z,R,P,m,L,E=0,oe=!1){const U=[R,...ct.filter($=>$>R&&$<P),P];function se($,ee){return[$,Ge($)+E,ee+(oe?r0($):0)]}for(let $=1;$<U.length;$++){const ee=U[$-1],x=U[$];l(z).quadUV(se(ee,m),se(ee,L),se(x,L),se(x,m),[ee,m],[ee,L],[x,L],[x,m])}}let u=0;for(const z of[.45,26.08])c(t,u,z-.066,-1,1),c(s.ironBlack,z-.066,z+.066,-1,1),u=z+.066;c(t,u,Xe,-1,1,0,!0);const f=z=>{const[R,P]=Ve(Qe,...ae(G0,2.6,-z));return[R,.5,P]};l(t).quadUV([Xe,Ge(Xe),r0(Xe)-1],[Xe,Ge(Xe),r0(Xe)+1],f(1.05),f(-1.05),[Xe,-1],[Xe,1],[Xe+.85,1.05],[Xe+.85,-1.05]),c(s.lawn,0,9.9,-6,-1,.07);for(const[z,R,P]of[[0,5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])c(r,z,R,1,P,.06);for(const[z,R,P]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){c(t,z,R,1,P);for(const m of[z-.11,R])i(n,m,m+.11,1.1,P,.25,Ge(m)+.115)}c(t,20.78,23.61,-1.5,-1),c(t,11.45,16.3,-1.82,-1),c(t,9.9,11.45,-5.15,-1),i(n,9.79,9.9,-6,-1,.26,Ge(9.9)+.12),c(r,9.9,11.45,-6,-5.15,.06),i(n,9.9,11.45,-5.25,-5.15,.26,.918),c(t,24.24,29.5,1,1.24),i(n,24.32,28.55,1.21,3.24,.3,.67);function h(z,R,P,m,L=2){i(n,z,R,P,m,0,Ge((z+R)/2)+L)}h(2.9,3.12,3.6,10.1);for(const z of[6.5,10.84,15.19])h(z,z+.19,3.71,10.4,1.86);h(2.9,6.025,3.49,3.71),h(6.975,15.19,3.49,3.71),h(15.19,15.41,3.6,4.72),h(15.19,18.9,4.51,4.73),h(20.5,24.25,4.51,4.73),i(s.timber,6.025,6.975,3.58,3.67,.73,2.69),i(s.timber,18.9,20.5,4.54,4.65,.6,2.68),h(11.66,11.86,-6.35,-1.801,5.7),h(11.45,11.69,-6.2,-5.075),h(11.45,11.69,-4.125,-1.78),i(s.timber,11.54,11.64,-5.075,-4.125,.8,2.75),h(11.69,11.92,-3.52,-1.8,5.68),h(12.94,16.3,-3.52,-1.8,5.68),i(s.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),i(n,11.92,12.94,-3.52,-1.8,2.91,6.45),i(s.terracotta,11.92,12.94,-2,-1.77,.56,.78),h(16.3,20.78,-3.51,-1.5,5.65),h(23.61,29.54,-3.51,-1.49,5.72),i(n,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[z,R]of[[16.3,20.78],[23.61,29.54]]){i(s.painted,z,R,-1.5,-1,0,Ge(z)+.29);const m=Ge(z)+.29;i(r,z+.066,R-.066,-1.5+.01,-1.078,m,m+.022),i(n,z,R,-1.078,-.992,m,m+.067);for(const L of[z,R-.066])i(n,L,L+.066,-1.5,-1.078,m,m+.067)}h(29.54,29.68,-3.51,-1.8,5.77),h(32,34.2,-3.51,-2.27,5.77),i(n,29.68,32,-3.51,-1.8,3.13,6.31);function g(z,R,P,m,L,E,oe=2){const U=l(s.terracotta),se=[[z,E,P],[z,E,m],[R,E,m],[R,E,P]],$=se.map(([x,,G])=>[x,L,G]);U.quad($[3],$[2],$[1],$[0]);for(let x=0;x<4;x++){const G=(x+1)%4;U.quad($[x],$[G],se[G],se[x])}const ee=l(t);ee.seed=oe,ee.quadUV([z,E,P],[z,E,m],[R,E,m],[R,E,P],[z,P],[z,m],[R,m],[R,P]),ee.seed=0}g(29.68,32,-3.51,-1.8,.3,.82,1),i(s.painted,29.68,30.82,-1.8,-1.25,.3,.68),i(s.painted,29.68,30.82,-1.8,-1.57,.68,.804),g(29.68,30.82,-1.58,-1.235,.68,.696),g(29.68,30.82,-1.8,-1.56,.804,.82),At(l(s.rubber),[[30.82,.82,-1.8],[30.82,Ge(30.82),r0(30.82)-1],[32,Ge(32),r0(32)-1],[32,.82,-1.8]],0,.32);for(const[z,R,P]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const m=(E,oe)=>[E,Ge(E),oe],L=E=>r0(E)-1;l(t).quadUV(m(z,P),m(z,L(z)),m(R,L(R)),m(R,P),[z,P-r0(z)],[z,-1],[R,-1],[R,P-r0(R)])}function v(z,R,P,m,L,E){const oe=(U,se)=>[U,Ge(U)+L,se];At(l(E),[oe(z,m),oe(z,r0(z)-1-P),oe(R,r0(R)-1-P),oe(R,m)],0,.25)}const _=34.18,D=(z,R)=>[z,Ge(z)+.19,R];v(32.08,_-.08,0,-2.27,.17,n),At(l(r),[D(32.08,-2.27),D(32.08,r0(32.08)-1.081),D(_-.08,r0(_-.08)-1.081),D(_-.08,-2.27)],.02);for(const z of[32,_-.08])v(z,z+.08,0,-2.27,.24,n);const k=(z,R)=>[z,Ge(z)+.24,r0(z)-1-R];At(l(n),[k(32.08,.081),k(32.08,0),k(_-.08,0),k(_-.08,.081)],.07),v(_,Xe,0,-1.96,.17,n),h(34.18,Xe,-2.32,-1.91,2.27);const W=Xe-32.94;l(n).obox(32.94+W/2,.85,.985,-.1724,W*1.024,1,0,2.78),c(t,29.5,Xe,1,1.5,0,!0),h(24.24,25.01,1.04,1.23,2.08),h(26.02,28.65,1.04,1.23,2.08),h(24.24,24.44,1.23,3.43,2.08),h(24.24,28.65,3.14,3.43,5.68),i(s.timberDark,25.01,26.02,1.14,1.24,.5,2.68),io(l(s.painted),Array.from({length:31},(z,R)=>{const P=24.82+R*.047,m=2.91-.31*(P-25.5)**2;return[[P,2.66,.98],[P,m,.98],[P,m,1.32],[P,2.66,1.32]]}));for(const z of[24.9,26.02])i(n,z,z+.11,.986,1.31,.32,2.69);for(const[z,R]of[[24.24,24.9],[26.13,28.42]])i(n,z,R,1.006,1.262,2.61,2.716);i(n,24.207,24.47,1.262,3.19,2.61,2.716),h(29.84,32.04,.99,3.43,5.68),i(n,28.65,29.84,1.04,3.42,3.01,6.26),i(s.timberDark,28.65,29.84,1.92,3.42,.45,3.01),i(s.painted,28.65,29.84,.93,1.96,.45,.71),i(s.painted,28.65,29.84,1.22,1.96,.71,.87),i(n,28.42,28.65,1.04,3.43,.42,6.26),i(s.timberDark,32.04,32.94,.61,3.42,.45,2.7),i(n,32.04,32.94,.46,3.42,2.7,6.26),i(s.terracotta,32.04,32.94,.43,.66,.4,.57),i(n,31.91,32.04,.46,1.02,.31,6.26),i(n,32.94,33.05,.44,1.03,.31,6.26),g(28.65,29.84,.918,1.23,.71,.725),g(28.65,29.84,1.216,1.96,.87,.885),za(s,l,i),na(l,s,o);for(const[z,R]of a){const P=new We(R.build(),z);P.name=z===t?"W2-clay":z===n?"W2-lime":z===r?"W2-earth":"W2-"+(Object.keys(s).find(m=>s[m]===z)??(z.name||"leaves")),P.castShadow=P.receiveShadow=!0,e.add(P)}return e}const Wt=to.regions.filter(s=>s.kind==="lawn").map(s=>s.ring),Aa="elena-south-lawn-west-wall",H0=(s,o)=>e0(s,[o[0]-s[0],o[1]-s[1]]),It=(s,o)=>Math.hypot(o[0]-s[0],o[1]-s[1]);function L0(s){return(o,e,t,n,r,a,l)=>{const[i,c]=ae(s,(e+t)/2,(n+r)/2);o.obox(i,c,s.ax,s.az,Math.abs(t-e),Math.abs(r-n),a,l)}}function nt(s,o,e,t){for(let n=1;n<o.length;n++){const r=o[n-1],a=o[n];L0(H0(r,a))(s,-.012,It(r,a)+.012,-e/2,e/2,0,t)}}function Da(s,o,e,t,n){const r=new Le;for(const Q of Wt)r.horizontal(Q,.098);const a=new We(r.build(),o.lawn);a.name="elena-junction-lawns",a.receiveShadow=!0,e.add(a);for(const Q of to.borders)nt(s.painted,Q.points,Q.width,Q.height);const l=to.regions.find(Q=>Q.id==="cervantes-lawn-door-path");s.terra.horizontal(l.ring,.006);for(const Q of gt.planters)nt(s.painted,[...Q.ring,Q.ring[0]],Q.wall,Q.height);const i=(Q,pe,le,w,F)=>{const d=L0(Q),p=pe-le/2,A=pe+le/2,b=Math.sign(F);for(let T=0;T<10;T++){const q=p+le*T/10;d(s.timberDark,q,q+le/10-.004,F,F+b*.033,.07,w)}for(const T of[p-.09,A])d(s.painted,T,T+.09,F,F+b*.085,0,w+.12);d(s.painted,p-.1,A+.1,F,F+b*.12,w,w+.12),d(s.terra,p-.04,A+.04,F,F+b*.2,0,.1),d(s.ironB,A-.17,A-.08,F+b*.03,F+b*.094,1,1.046)};for(const Q of oo.walls.filter(pe=>pe.id.startsWith("elena-south-")))for(let pe=1;pe<Q.points.length;pe++){const le=Q.points[pe-1],w=Q.points[pe],F=H0(le,w),d=It(le,w),p=Q.thickness/2,A=L0(F);A(s.painted,0,d,-p,p,0,Q.height),A(s.painted,-.025,d+.025,-p-.03,p+.03,Q.height,Q.height+.065);for(const b of Q.doors){const[T]=Ve(F,b.at[0],b.at[1]);T>0&&T<d&&i(F,T,b.width,b.height,-p)}for(const b of I0.climbers.filter(T=>T.wall===Q.id&&T.segment===pe-1)){const T=b.side==="west"?1:-1;n.push({p:ae(F,b.from,T*p),q:ae(F,b.to,T*p),n:[T*F.cx,T*F.cz],top:b.height+.24,base:b.height*.46})}if(Q.id===Aa&&pe===1){const b=I0.sign;b.plaques.forEach((T,q)=>{const[C,N]=ae(F,b.from+b.plaqueWidth/2+q*(b.plaqueWidth+b.gap),-p);t.push({x:C,z:N,y:b.y,nx:-F.cx,nz:-F.cz,text:T,w:b.plaqueWidth})})}}for(const Q of I0.facade){const pe=L0(H0(Q.face[0],Q.face[1]));for(const le of Q.boxes)pe(s.painted,le.along[0],le.along[1],-le.out[1],-le.out[0],le.y[0],le.y[1])}const[c,u]=ae(b0,I0.lamp.s,I0.lamp.o);for(const[Q,pe,le]of[[.14,0,.24],[.063,.24,2.11],[.22,2.11,2.16],[.28,2.45,2.49],[.2,2.49,2.55],[.08,2.55,2.61]])s.ironB.obox(c,u,b0.ax,b0.az,Q,Q,pe,le);s.lantern.obox(c,u,b0.ax,b0.az,.17,.17,2.16,2.45);for(const Q of[-.09,.09])for(const pe of[-.09,.09]){const[le,w]=ae(b0,I0.lamp.s+Q,I0.lamp.o+pe);s.ironB.obox(le,w,b0.ax,b0.az,.015,.015,2.16,2.46)}const{wall:f,pergola:h,steps:g}=B0,[v,_]=f.points,D=H0(v,_);nt(s.painted,f.points,f.thickness,f.height),nt(s.painted,f.points,f.thickness+.05,.14),i(D,f.door.along,f.door.width,f.door.height,f.thickness/2);const[k,W]=h.points,z=H0(k,W),R=It(k,W),P=L0(z),m=h.depth/2,L=h.width/2;for(const Q of[0,R])P(s.ironG,Q-L/2,Q+L/2,-.05,.05,0,h.height),P(s.ironG,Q-L,Q+L,-.08,.08,0,.18),P(s.painted,Q-L,Q+L,-m,m,h.height-.1,h.height+.04);const E=new ut;E.moveTo(-.1,0),E.quadraticCurveTo(R/2,.36,R+.1,0),E.lineTo(R+.1,.13),E.quadraticCurveTo(R/2,.49,-.1,.13),E.closePath();const oe=new ft(E,{depth:.094,bevelEnabled:!1,curveSegments:24});oe.rotateY(-Math.atan2(z.az,z.ax));for(const Q of[-m,0,m-.094]){const pe=new We(oe,o.painted),[le,w]=ae(z,0,Q);pe.position.set(le,h.height,w),pe.castShadow=pe.receiveShadow=!0,e.add(pe)}for(let Q=0;Q<=12;Q++){const pe=Q/12,le=h.height+.105+.18*(1-(2*pe-1)**2);P(s.timberDark,pe*R-.022,pe*R+.022,-m-.06,m+.06,le,le+.05)}const U=it.planter,se=uo;nt(s.painted,[...se,se[0]],U.wall,U.height),s.coir.horizontal(se,U.height-.025);const $=L0(Vt);$(s.painted,0,g.risers[0],-.41,.41,-.04,.005),g.risers.forEach((Q,pe)=>{const le=g.risers[pe+1]??g.end,w=.5*(pe+1)/g.count;$(s.painted,Q,le,-.41,.41,0,w),$(s.terra,Q+.065,le,-.39,.39,w,w+.004)});const ee=L0(G0);_e.risers.forEach((Q,pe)=>{const le=.5*(pe+1)/_e.risers.length;ee(s.painted,Q,_e.risers[pe+1]??_e.end,_e.across[0],_e.across[1],0,le-.005),ee(s.painted,Q-.015,Q+.04,_e.across[0],_e.across[1],le-.045,le+.006)});const x=q0.gatewayAlong,G=q0.opening/2,Y=.51+q0.height;for(const Q of[-1,1]){ee(s.painted,x-.15,x+.15,Q*G,Q*(G+q0.pierWidth),0,Y);for(let pe=0;pe<=9;pe++){const le=x-.95+pe*.09;ee(s.ironG,le-.01,le+.01,Q*.816,Q*.842,.54,Y-.08)}for(const pe of[.54,.73,1.52,Y-.3,Y-.1])ee(s.ironG,x-.97,x-.12,Q*.807,Q*.85,pe,pe+.03)}ee(s.painted,x-.15,x+.15,-G-q0.pierWidth,G+q0.pierWidth,Y,Y+q0.headHeight),ee(s.painted,x-.2,x+.2,-G-.33,G+.33,Y+q0.headHeight,Y+q0.headHeight+.07);const ie=it.gateway,[fe,ne]=ie.points,xe=H0(fe,ne),Me=L0(xe),De=H0(it.lane.from,it.lane.to),Re=-Ve(De,...fe)[1]/(xe.ax*De.cx+xe.az*De.cz),[Se,Te]=ie.opening.map(Q=>Re+Q),Fe=ie.pier;Me(s.painted,0,Se,-.125,.125,0,ie.height),Me(s.painted,Te,It(fe,ne),-.125,.125,0,ie.height);for(const Q of[Se-Fe.width,Te])Me(s.painted,Q,Q+Fe.width,-.37/2,Fe.depth/2,0,Fe.height);Me(s.painted,Se,Te,-.125,.125,ie.height,Fe.height),Me(s.painted,Se-.46,Te+.46,-.23,.23,Fe.height,Fe.height+.1);for(let Q=0;Q<14;Q++)Me(s.ironB,Te-.042,Te,.11+Q*.106,.126+Q*.106,.05,1.95);for(const Q of[.05,.88,1.92])Me(s.ironB,Te-.046,Te,.11,1.51,Q,Q+.04)}const uo=[...it.planter.ring,...B0.cap.ring.slice(1,-1).reverse()];class g0{constructor(o,e,t=!0){V(this,"mats",[]);V(this,"cols",[]);this.geo=o,this.mat=e,this.cast=t}add(o,e){this.mats.push(o.clone()),this.cols.push(e.clone())}build(o){if(!this.mats.length)return null;const e=new H1(this.geo,this.mat,this.mats.length);for(let t=0;t<this.mats.length;t++)e.setMatrixAt(t,this.mats[t]),e.setColorAt(t,this.cols[t]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=o,e.computeBoundingSphere(),e}}function Ct(s=.42){const o=[[0,0],[s*.45,.25],[s*.5,.5],[s*.32,.78],[0,1],[-s*.32,.78],[-s*.5,.5],[-s*.45,.25]],e=[],t=[],n=[];for(const[l,i]of o)e.push(l,i,-Math.abs(l)*.35),t.push(l/s+.5,i),n.push(0,0,1);const r=[];for(let l=1;l<o.length-1;l++)r.push(0,l,l+1);const a=new C0;return a.setAttribute("position",new Ye(e,3)),a.setAttribute("normal",new Ye(n,3)),a.setAttribute("uv",new Ye(t,2)),a.setIndex(r),a.computeVertexNormals(),a}function Zt(s=.16,o=.5){const e=[[0,0],[s*.5,.12],[s*.48,.45],[s*.28,.78],[0,1],[-s*.28,.78],[-s*.48,.45],[-s*.5,.12]],t=[],n=[];for(const[l,i]of e)t.push(l,i,-Math.abs(l)*o-i*i*.12),n.push(l/s+.5,i);const r=[];for(let l=1;l<e.length-1;l++)r.push(0,l,l+1);const a=new C0;return a.setAttribute("position",new Ye(t,3)),a.setAttribute("uv",new Ye(n,2)),a.setIndex(r),a.computeVertexNormals(),a}function $t(s=3){const o=[],e=[],t=[];for(let r=0;r<s;r++){const a=r/s*Math.PI*2,l=o.length/3,i=[[0,0,0]];for(let c=0;c<=6;c++){const u=(c/6-.5)*1.6,f=1-Math.abs(u)*.3,h=a+u*.55;i.push([Math.cos(h)*f,Math.sin(h)*f,.25+Math.abs(u)*.1])}for(const c of i)o.push(c[0],c[2],c[1]),e.push(.5+c[0]*.5,.5+c[1]*.5);for(let c=1;c<i.length-1;c++)t.push(l,l+c,l+c+1)}const n=new C0;return n.setAttribute("position",new Ye(o,3)),n.setAttribute("uv",new Ye(e,2)),n.setIndex(t),n.computeVertexNormals(),n}function Ca(s=22,o=.75){const e=[],t=[],n=[],a=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),t.push(.45,0,.55,0,.55,.3,.45,.3),n.push(a,a+1,a+2,a,a+2,a+3);for(let i=0;i<s;i++){const c=(i/(s-1)-.5)*Math.PI*1.25,u=Math.sin(c),f=Math.cos(c),h=.028,g=e.length/3,v=D=>-D*D*.18*(.6+Math.abs(c)),_=4;for(let D=0;D<=_;D++){const k=D/_,W=k*o,z=h*(1-k*.6),R=u*W,P=.55+f*W,m=v(k)+Math.abs(u)*.05*k;e.push(R-f*z,P+u*z,m,R+f*z,P-u*z,m-.01),t.push(0,k,1,k)}for(let D=0;D<_;D++){const k=g+D*2;n.push(k,k+1,k+3,k,k+3,k+2)}}const l=new C0;return l.setAttribute("position",new Ye(e,3)),l.setAttribute("uv",new Ye(t,2)),l.setIndex(n),l.computeVertexNormals(),l}function qa(s=2.6,o=34){const e=[],t=[],n=[],r=c=>new J(0,s*(.42*Math.sin(c*Math.PI*.62)-.3*c*c),-c*s),a=c=>r(Math.min(1,c+.01)).sub(r(Math.max(0,c-.01))).normalize();{const u=e.length/3;for(let f=0;f<=14;f++){const h=f/14,g=r(h),v=.035*(1-h*.8);e.push(g.x-v,g.y+.01,g.z,g.x+v,g.y+.01,g.z),t.push(.45,h,.55,h)}for(let f=0;f<14;f++){const h=u+f*2;n.push(h,h+1,h+3,h,h+3,h+2)}}const l=new J(0,1,0);for(let c=0;c<o;c++){const u=.1+c/o*.88,f=r(u),h=a(u);for(const g of[-1,1]){const v=(.7*Math.sin(Math.min(1,u*1.05+.08)*Math.PI)+.14)*(.9+.2*((c*7+(g>0?3:0))%5)/5),_=new J(g*.78,.3-u*.35,0).addScaledVector(h,.5).normalize(),D=e.length/3,k=3;for(let W=0;W<=k;W++){const z=W/k,R=f.clone().addScaledVector(_,v*z).addScaledVector(l,-.22*v*z*z),P=.042*(1-z*.75);e.push(R.x-h.x*P,R.y-h.y*P,R.z-h.z*P,R.x+h.x*P,R.y+h.y*P+.004,R.z+h.z*P),t.push(0,z,1,z)}for(let W=0;W<k;W++){const z=D+W*2;n.push(z,z+1,z+3,z,z+3,z+2)}}}const i=new C0;return i.setAttribute("position",new Ye(e,3)),i.setAttribute("uv",new Ye(t,2)),i.setIndex(n),i.computeVertexNormals(),i}const Xo=new k0,Ko=new f1,Zo=new B1,$o=new J,Qo=new J;function Ue(s,o,e,t,n,r,a,l,i){Zo.set(n,r,a,"YXZ"),Ko.setFromEuler(Zo),$o.set(o,e,t),Qo.set(l,l,l),Xo.compose($o,Ko,Qo),s.add(Xo,i)}function n0(s,o=0){return o===1?new de(M(s,.04,.075),M(s,.12,.2),M(s,.03,.055)):o===2?new de(M(s,.09,.15),M(s,.18,.27),M(s,.045,.08)):new de(M(s,.05,.11),M(s,.15,.27),M(s,.03,.065))}function qt(s){return new de(M(s,.55,.78),M(s,.015,.05),M(s,.2,.36))}function Ra(s,o,e,t,n=[]){const r=new K0;r.name="foliage";const a=t0(20261212),l=new g0(Ct(),s.leaves),i=new g0(Ct(.55),s.leaves),c=new g0(Ct(.7),s.leaves),u=new g0($t(3),s.bracts),f=new g0($t(5),s.bracts,!1),h=new g0(Ca(),s.fronds),g=new g0(qa(),s.fronds),v=new g0(Zt(.16),s.fronds),_=new g0(Zt(.05,.2),s.leaves,!1),D=[],k=[],W=new g0($t(3),s.bracts,!1),z=new g0(Ct(.5),s.bark,!1),R=new g0(Zt(.035,.15),s.leaves,!0),P=t0(4242),m=new Le,L=[],E=[],oe=[],U=[],se=[],$=Math.max(.3,e),ee=(d,p,A,b,T,q,C,N,B=L)=>{const j=Math.hypot(b-d,T-p,q-A),O=new S0(N,C,j,7,1,!0);O.translate(0,j/2,0);const re=new J(b-d,T-p,q-A).normalize();O.applyQuaternion(new f1().setFromUnitVectors(new J(0,1,0),re)),O.translate(d,p,A),B.push(O)},x=(d,p,A,b,T)=>{const q=new i1(b,b>.3?2:1),C=q.getAttribute("position");for(let N=0;N<C.count;N++){const B=new J().fromBufferAttribute(C,N),j=1+.055*Math.sin(18*B.x+13*B.y+22*B.z+d);C.setXYZ(N,B.x*j,B.y*j*T,B.z*j)}q.translate(d,p,A),D.push(q)},G=(d,p,A,b,T,q,C=l,N=.09,B,j=a)=>{x(d,p,A,b*.94,.85);const O=Math.round(T*$);for(let re=0;re<O;re++){const ce=j()*2-1,H=j()*Math.PI*2,X=b*(.79+.14*Math.cbrt(j())),ue=Math.sqrt(1-ce*ce)*Math.cos(H),y=Math.sqrt(1-ce*ce)*Math.sin(H),S=d+ue*X,I=p+ce*X*.85,K=A+y*X;if(!(I<.02))if(B&&j()<B.frac)Ue(B.sc,S,I,K,j()*6,j()*6,j()*6,B.size*M(j,.7,1.3),B.col());else{const Z=Math.atan2(ue,y);Ue(C,S,I,K,Math.acos(Math.max(-1,Math.min(1,ce)))+M(j,-.5,.5),Z+M(j,-.6,.6),M(j,-.6,.6),N*M(j,.75,1.25),n0(j,q))}}};for(const d of n)G(d.x,d.y,d.z,d.r,Math.round(d.n*1.6),1,l,.092,d.flower==="red"?{col:()=>new de(.72,M(a,.01,.05),.03),frac:.14,sc:f,size:.032}:void 0);const Y=t0(2202),[ie,fe]=ae(Ce,9.66,-.94);ee(ie,be,fe,ie,2.43,fe,.055,.034);for(let d=0;d<58;d++){const p=M(Y,.18,1.95);Ue(v,ie,2.43,fe,-p,d*2.4,0,M(Y,.48,.83),n0(Y,2))}for(let d=0;d<16;d++){const[p,A]=ae(Ce,M(Y,10,12.8),M(Y,-1,1));G(p,M(Y,3.12,3.54),A,M(Y,.36,.67),280,2,l,.12,void 0,Y)}const ne=t0(3164);for(let d=0;d<7;d++){const p=1.45+d*.64,A=-145.1-.5036*p-1.32,b=52.7-.864*p+.77,T=M(ne,.39,.7);ee(A,0,b,A,T,b,.095,.073);for(let q=0;q<19;q++)Ue(h,A,T,b,-M(ne,.2,1.32),2.4*q+d,0,M(ne,.51,.86),n0(ne,2))}for(const d of[-1,1])for(const p of[1.3,2.2,4.7,5.6,6.5,7.4]){const[A,b]=ae(He,p,d*.97);for(const T of[-.23,0,.23])for(let q=0;q<32;q++)Ue(v,A+T*He.ax,.313,b+T*He.az,-M(ne,.18,1.35),2.4*q,0,M(ne,.25,.49),n0(ne,2).multiplyScalar(q%4?1:2.4))}const xe=Go.trees[0],[Me,De]=xe.point;ee(Me,0,De,Me,1.55,De,.068,.044),G(Me,1.65,De,.65,820,1,l,.08),U.push({x:Me,z:De,r:.14});const Re=o.beds;for(let d=0;d<Re.length;d++){const p=Re[d];if(p.width<.3)continue;const A=Re[d-1];A&&A.lane===p.lane&&Math.hypot(A.x-p.x,A.z-p.z)<.9;const b=Math.floor(p.s/6.5)+(p.nx>0?100:0),T=t0(b*7919+p.lane.length*31)(),q=p.width;{const C=Math.min(.42,q*.55),N=[new de(.85,.8,.72),new de(.75,.22,.42),new de(.45,.3,.75),new de(.9,.55,.08)][Math.floor(t0(b*31+7)()*4)];q>.8&&d%3===1&&G(p.x,.45,p.z,Math.min(.5,q*.4),180,0,l,.08),G(p.x,.18,p.z,C,150,0,l,.07,{col:()=>N.clone().multiplyScalar(M(a,.8,1.1)),frac:.16,sc:f,size:.026})}{const C=p.lane==="garden"?be:0,N=-p.nz,B=p.nx;if(d%2===0&&q>.35){const O=new eo(1,12,6,0,Math.PI*2,0,Math.PI/2);O.scale(Math.min(.6,q*.6),.2+.06*P(),.45),O.rotateY(Math.atan2(p.nx,p.nz)),O.translate(p.x,C+.08,p.z),k.push(O);const re=t0(d*977+b)();if(re<.5){const ce=Math.min(.62,q*.5)*M(P,.85,1.15);G(p.x,C+.14+ce*.75,p.z,ce,560,0,l,.095,P()<.35?{col:()=>new de(.9,.86,.8),frac:.06,sc:f,size:.02}:void 0,P)}else if(re<.72){const ce=re>.56,H=Math.round(120*$);for(let X=0;X<H;X++){const ue=P()*Math.PI*2,y=Math.sqrt(P())*Math.min(.32,q*.4),S=p.x+Math.cos(ue)*y,I=p.z+Math.sin(ue)*y,K=M(P,.5,.9)*(1-y*.8),Z=new de(M(P,.12,.2),M(P,.2,.28),M(P,.12,.18));Ue(R,S,C+.1,I,M(P,-.35,.35)+(y>.2?.2:0),P()*6.3,M(P,-.3,.3),K,Z),ce&&P()<.45&&Ue(f,S+M(P,-.03,.03),C+.1+K*.95,I+M(P,-.03,.03),P()*6,P()*6,P()*6,.022,new de(M(P,.32,.42),M(P,.2,.26),M(P,.62,.78)))}}else{for(let H=0;H<16;H++){const X=H/16*Math.PI*2+P()*.3,ue=H<5?M(P,.15,.4):M(P,.6,1.15),y=new de(M(P,.17,.22),M(P,.26,.32),M(P,.22,.27));Ue(v,p.x,C+.16,p.z,-ue,X,0,M(P,.75,1),y)}U.push({x:p.x,z:p.z,r:.3})}}const j=Math.round(M(P,2,6)*$);for(let O=0;O<j;O++){const re=q/2+.16+Math.pow(P(),2)*.4,ce=M(P,-.35,.35),H=p.x-p.nx*re+N*ce,X=p.z-p.nz*re+B*ce;P()<.7?Ue(W,H,C+.004,X,-Math.PI/2+M(P,-.2,.2),P()*6.3,0,M(P,.025,.04),qt(P)):Ue(z,H,C+.006,X,-Math.PI/2+M(P,-.25,.25),P()*6.3,0,M(P,.05,.08),new de(M(P,.45,.6),M(P,.3,.4),M(P,.12,.18)))}}if(T<.2){const C=.75+.35*t0(b*13)(),N=new ht(.62,C,Math.min(q,.95)*.9);N.lookAt(new J(p.nx,0,p.nz)),N.translate(p.x,C/2,p.z),D.push(N);const B=340;for(let j=0;j<B*$;j++){const O=a(),re=M(a,-.3,.3),ce=Math.min(q,.95)*.45,H=O<.35?M(a,-ce,ce):(O<.7?-1:1)*(ce-.002),X=p.x-p.nz*re+p.nx*H,ue=p.z+p.nx*re+p.nz*H,y=O<.35?C-.002:M(a,.05,C);Ue(i,X,y,ue,M(a,-1.5,1.5),a()*6.3,M(a,-1,1),.065*M(a,.8,1.2),n0(a,1))}}else if(T<.62){if(d%2===0){const C=Math.min(.55,q*.55),N=T<.52;G(p.x,C*.95,p.z,C,160,0,l,.07,N?{col:()=>new de(M(a,.3,.4),M(a,.45,.55),M(a,.75,.9)),frac:.22,sc:f,size:.018}:{col:()=>new de(.75,M(a,.02,.06),.04),frac:.08,sc:f,size:.025})}}else if(T<.8){if(d%2===0){const C=Math.round(16*$);for(let N=0;N<C;N++){const B=a()*Math.PI*2,j=M(a,.3,1.1);Ue(c,p.x+M(a,-.2,.2),M(a,.05,.3),p.z+M(a,-.2,.2),-j,B,0,M(a,.22,.38),n0(a,0))}}}else if(T<.88&&d%6===0&&q>.6){for(let C=0;C<3;C++){const N=C/3*Math.PI*2+a(),B=M(a,.38,.5);G(p.x+Math.cos(N)*.22,B*.95+M(a,0,.25),p.z+Math.sin(N)*.22,B,200,0,l,.075,{col:()=>new de(.9,.86,.78),frac:.05,sc:f,size:.02})}U.push({x:p.x,z:p.z,r:.35})}else G(p.x,.18,p.z,.3,90,0,l,.07)}{((b,T,q,C,N)=>{for(let B=0;B<N*$;B++){const j=P()*T,re=(P()<.5?-1:1)*(q-.03-Math.pow(P(),3)*.4),ce=b.ox+b.ax*j+b.cx*re,H=b.oz+b.az*j+b.cz*re;P()<.62?Ue(W,ce,C+.006,H,-Math.PI/2+M(P,-.45,.45),P()*6.3,M(P,-.3,.3),M(P,.04,.065),qt(P).multiplyScalar(M(P,.85,1.25))):Ue(z,ce,C+.012,H,-Math.PI/2+M(P,-.6,.6),P()*6.3,M(P,-.6,.6),M(P,.07,.11),new de(M(P,.42,.58),M(P,.28,.38),M(P,.1,.16)))}})(Be,a0,Ee,Pe,64);const p=t0(60613);((b,T,q,C,N,B)=>{for(let j=0;j<B;j++){const O=M(p,T,q),ce=(j%2===0?-1:1)*(C-M(p,.28,.8)),H=Math.round(M(p,7,15));for(let X=0;X<H;X++){const ue=Math.pow(p(),.7)*M(p,.16,.32),y=p()*Math.PI*2,S=O+Math.cos(y)*ue*1.6,I=Math.max(-C+.22,Math.min(C-.22,ce+Math.sin(y)*ue)),K=b.ox+b.ax*S+b.cx*I,Z=b.oz+b.az*S+b.cz*I;if(p()<.72)Ue(W,K,N+.006+X*4e-4,Z,-Math.PI/2+M(p,-.3,.3),p()*6.3,M(p,-.25,.25),M(p,.075,.11),qt(p).multiplyScalar(M(p,1,1.3)));else{const he=p()<.5?new de(M(p,.5,.62),M(p,.33,.42),M(p,.1,.15)):new de(M(p,.32,.42),M(p,.2,.26),M(p,.08,.12));Ue(z,K,N+.02,Z,-Math.PI/2+M(p,-.7,.7),p()*6.3,M(p,-.9,.9),M(p,.11,.16),he)}}}})(Be,1,a0-.3,Ee,Pe,3)}for(const d of o.climbers){const p=d.q[0]-d.p[0],A=d.q[1]-d.p[1],b=Math.hypot(p,A);if(b<1)continue;const T=p/b,q=A/b,C=Math.max(1,Math.floor(b/3.2));for(let N=0;N<C;N++){if(a()>.8&&d.base===void 0)continue;const B=(N+.5)*(b/C)+(d.base===void 0?M(a,-.6,.6):0),j=d.base===void 0?M(a,1.4,2.6):b,O=d.p[0]+T*(d.stemAt??B)+d.n[0]*.12,re=d.p[1]+q*(d.stemAt??B)+d.n[1]*.12;if(t(O,re,.05))continue;const ce=0;ee(O-d.n[0]*.06,ce,re-d.n[1]*.06,O-d.n[0]*.04,d.top*.7,re-d.n[1]*.04,.045,.028);for(let X=0;X<2;X++){const ue=M(a,-.5,.5);a(),ee(O-d.n[0]*.04,d.top*.45,re-d.n[1]*.04,O+T*ue-d.n[0]*.03,d.top-M(a,.3,.6),re+q*ue-d.n[1]*.03,.018,.01)}const H=Math.round(j*62*$);for(let X=0;X<H;X++){const ue=M(a,-.5,.5)*j,y=Math.pow(a(),.7),S=d.top+.2-y*(d.base===void 0?Math.min(2.4,d.top*.85):d.top-d.base)*(.55+.45*Math.cos(ue*1.4));if(S<.25)continue;const I=.08+M(a,0,.3)*(1-y*.6)+(S>d.top-.25?M(a,-.35,.05):0),K=M(a,.14,.26),Z=a(),te=Math.round(M(a,14,26)),he=qt(a);Z<.25&&he.setRGB(M(a,.42,.55),M(a,.01,.03),M(a,.08,.14));for(let ge=0;ge<te+14;ge++){const ze=M(a,-1,1)*K,Ie=M(a,-1,.6)*K,Ae=M(a,-.4,1)*K,Ke=d.p[0]+T*(B+ue+ze)+d.n[0]*(I+Ae),ke=S+Ie,Ze=d.p[1]+q*(B+ue+ze)+d.n[1]*(I+Ae);if(!(ke<.15)&&!(t(Ke,Ze,-.05)&&ke<2))if(ge<te){const $e=he.clone().multiplyScalar(M(a,.8,1.15));Ue(u,Ke,ke,Ze,a()*6,a()*6,a()*6,M(a,.045,.07),$e)}else Ue(l,Ke,ke,Ze,a()*6,a()*6,a()*6,M(a,.08,.12),n0(a,1))}}for(const X of[1.2,2,2.8]){if(d.base!==void 0||X>d.top-.15||X<ce+.3)continue;const ue=d.p[0]+T*B+d.n[0]*.035,y=d.p[1]+q*B+d.n[1]*.035;m.obox(ue,y,T,q,j+.4,.008,X-.004,X+.004)}se.push({x:O,z:re,kind:"cicada"})}}const Se=(d,p,A,b,T)=>{if(t(d,p,.3))return;const q=t0(Math.round(d*1009+p*1709)),C=t0(Math.round(p*1777+d*379)),N=new J(d+M(q,-.14,.14),A*.49,p+M(q,-.14,.14));ee(d,0,p,N.x,N.y,N.z,.16,.11);const B=T?6:5;for(let j=0;j<=B;j++){const O=j*2*Math.PI/B+M(q,-.25,.25),re=j===B?0:b*M(q,.36,.52),ce=new J(d+Math.cos(O)*re,A*(j===B?.87:M(q,.65,.78)),p+Math.sin(O)*re);ee(N.x,N.y,N.z,ce.x,ce.y,ce.z,.084,.043);for(let H=0;H<6;H++){const X=O+H*2.4,ue=b*M(q,.11,.27),y=ce.clone().add(new J(ue*Math.cos(X),b*M(q,-.025,.21),ue*Math.sin(X)));ee(ce.x,ce.y,ce.z,y.x,y.y,y.z,.034,.012);const S=b*M(q,.14,.21);x(y.x,y.y,y.z,S*.82,.84);for(let I=0;I<18;I++){const K=I*2.4+X,Z=(I+.5)/9-1,te=Math.sqrt(1-Z*Z),he=new J(Math.cos(K)*te,Z*.84,Math.sin(K)*te).multiplyScalar(S),ge=y.clone().addScaledVector(he,.53),ze=y.clone().add(he);ee(ge.x,ge.y,ge.z,ze.x,ze.y,ze.z,.011,.004);for(let Ie=0;Ie<Math.ceil(6+6*$);Ie++){const Ae=ze.clone().lerp(ge,C()*.42);Ue(l,Ae.x,Ae.y,Ae.z,M(C,.55,2.25),Math.PI/2-K+M(C,-1.35,1.35),M(C,-.75,.75),M(C,.1,.18),n0(C,H%3===0?2:0))}}}}U.push({x:d,z:p,r:.3}),se.push({x:d,z:p,kind:"cicada"})},Te=(d,p,A)=>{const b=d+M(a,-.4,.4),T=p+M(a,-.4,.4);ee(d,0,p,b,A,T,.26,.2,E),ee(b,A-.6,T,b,A+.15,T,.3,.34,E);const q=26;for(let C=0;C<q;C++){const N=C%3===0,B=N?M(a,.35,.75):M(a,-.45,.1),j=C*2.399+a()*.25;Ue(g,b,A+(N?.12:0),T,B,j,M(a,-.15,.15),(N?.75:1)*M(a,.9,1.15),n0(a,2))}U.push({x:d,z:p,r:.35})},Fe=(d,p,A)=>{ee(d,0,p,d,A*.3,p,.12,.1);const b=new S0(.06,.5,A-.7,10,6),T=b.getAttribute("position");for(let C=0;C<T.count;C++){const N=T.getY(C)/(A-.7)+.5,B=Math.sin(Math.min(1,(1-N)*1.25)*Math.PI*.5)*.5+.04,j=Math.atan2(T.getZ(C),T.getX(C)),O=B*(.9+.15*Math.sin(j*5+N*9));T.setXYZ(C,Math.cos(j)*O,T.getY(C),Math.sin(j)*O)}b.computeVertexNormals(),b.translate(d,.7+(A-.7)/2,p),D.push(b);const q=Math.round(1700*$);for(let C=0;C<q;C++){const N=a(),B=.6+N*(A-.6),j=.55*Math.sin(Math.min(1,(1-N)*1.25)*Math.PI*.5)*(.85+.25*a())+.05,O=a()*Math.PI*2;Ue(i,d+Math.cos(O)*j,B,p+Math.sin(O)*j,M(a,-1.2,0),O+Math.PI/2,M(a,-.5,.5),M(a,.13,.18),n0(a,1))}};Se(-149.3,37,4.6,2.6,!0),Se(-147.2,42.8,4.2,2.4,!0),Se(-168.46,11.7,6,3.4,!1),Se(-163,15.9,5.2,3,!1),Se(-175.35,7,4.4,3,!0),Se(-157.2,61.8,4,2.2,!0),Se(-139,47,5,3,!1),Se(-166.5,79.7,4.2,2.4,!0);for(const[d,p,A]of[[-188.4,75.6,9],[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])Te(d,p,A);for(const[d,p,A]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])Fe(d,p,A);const Q=(d,p,A)=>{for(let T=0;T<34;T++){const q=T/34,C=.15+q*1.15,N=new de(M(a,.1,.14),M(a,.2,.25),M(a,.15,.19));Ue(v,d,.04,p,-C,T*2.399+a()*.2,0,A*(1.05-q*.45)*M(a,.9,1.1),N)}U.push({x:d,z:p,r:.35*A+.2})},pe=(d,p,A=1)=>{for(let b=0;b<12;b++){const T=a()*6.3,q=M(a,.1,.6);ee(d,0,p,d+Math.sin(T)*Math.sin(q)*.5*A,Math.cos(q)*.5*A,p+Math.cos(T)*Math.sin(q)*.5*A,.012*A,.01*A),Ue(v,d+Math.sin(T)*Math.sin(q)*.5*A,Math.cos(q)*.5*A,p+Math.cos(T)*Math.sin(q)*.5*A,-q-.2,T,M(a,-.3,.3),M(a,.5,.75)*A,n0(a,0))}for(let b=0;b<4;b++)Ue(f,d+M(a,-.25,.25),M(a,.85,1.1)*A,p+M(a,-.25,.25),0,a()*6,1.4,.06,new de(.8,.28,.03));U.push({x:d,z:p,r:.4})};Te(-169.9,11.6,5.4),Te(-169.7,28.4,4.3),pe(-178.87,26.5,2.4),pe(-178.15,26.19,2.1),pe(-172.2,28.4),Q(-178,28.1,.75),Q(-183.1,12.5,.9),Q(-169.4,12.2,.7);const le=(d,p,A,b,T,q)=>{const C=Math.hypot(A-d,b-p),N=(A-d)/C,B=(b-p)/C,j=new ht(C,T-.08,q-.1);j.rotateY(-Math.atan2(B,N)),j.translate((d+A)/2,(T-.08)/2,(p+b)/2),D.push(j);const O=Math.round(C*q*260*$);for(let re=0;re<O;re++){const ce=M(a,0,C),H=a();let X=M(a,-.5,.5)*q,ue=M(a,.05,T);H<.4?ue=T+M(a,-.04,.02):X=(H<.7?-.5:.5)*q+M(a,-.03,.03),Ue(i,d+N*ce-B*X,ue,p+B*ce+N*X,M(a,-1.5,1.5),a()*6.3,M(a,-1,1),.07*M(a,.8,1.2),n0(a,1))}for(let re=.3;re<C;re+=.6)U.push({x:d+N*re,z:p+B*re,r:q*.5+.05})};for(const[d,p,A]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){le(...ae(o0,d,1.23),...ae(o0,p,1.23),A,.59);for(let b=d+.28;b<p;b+=.47){const[T,q]=ae(o0,b,1.11);G(T,A-.1,q,.24,95,0,l,.072,{col:()=>new de(.36,.45,.84),frac:.24,sc:f,size:.043})}}for(const d of[-1,1]){const p=ae(He,-.3,d*1.6),A=ae(He,-3.7,d*1.6);le(...p,...A,d>0?1.1:.74,.68)}le(we.x0+.6,we.z1-.55,we.x1-2.2,we.z1-.55,.85,.7),le(we.x0+.5,we.z0+.8,we.x0+.5,we.z1-2.6,.95,.7),le(we.x0+1.2,we.z0+.5,we.x1-3,we.z0+.5,.8,.6);{const d=Math.round(9e3*$);for(let p=0;p<d;p++){const A=M(a,we.x0+.9,we.x1-.3),b=M(a,we.z0+.9,we.z1-1);if(so(A,b))continue;const T=new de(M(a,.05,.1),M(a,.12,.2),M(a,.025,.045));Ue(_,A,0,b,M(a,-.35,.35),a()*6.3,M(a,-.3,.3),M(a,.06,.11),T)}}for(const d of Go.trees.slice(1)){const[p,A]=d.point;ee(p,0,A,p,d.trunk+.54,A,.065,.04),G(p,d.trunk+d.crownHeight/2,A,d.crown/2,960,1,l,.076),U.push({x:p,z:A,r:.15})}for(const d of I0.cypresses)Fe(d.at[0],d.at[1],d.height);for(const d of gt.planters){const p=(d.o[0]+d.o[1])/2;le(...ae(b0,d.s[0],p),...ae(b0,d.s[1],p),d.planting.height,.34);for(let A=d.s[0]+.2;A<d.s[1];A+=.37){const[b,T]=ae(b0,A,p);G(b,M(ne,1.14,1.38),T,.245,126,0,l,.068,{col:()=>new de(.85,.15,.025),frac:.12,sc:f,size:.044})}}for(const d of Wt){const[p,A,b,T]=d;for(let q=0;q<3800*$;q++){const C=a(),N=a(),B=j=>(1-N)*(p[j]+(A[j]-p[j])*C)+N*(T[j]+(b[j]-T[j])*C);Ue(_,B(0),.098,B(1),M(a,-.38,.38),a()*6.28,0,M(a,.035,.076),n0(a,2))}}for(const d of[-1,1]){const[p,A]=ae(je,-1.55,d*1.34);for(let q=0;q<24;q++)Ue(c,p,Pe+.08,A,-M(ne,.14,.83),q*2.4,0,M(ne,.65,1.42),n0(ne,0));const[b,T]=ae(je,u0-1.65,d*.83);m.obox(b,T,1,0,.013,.013,2.82,3.46),G(b,2.78,T,.36,325,1,l,.075);for(let q=0;q<6;q++){const C=q*2.39;for(let N=0;N<11;N++)Ue(l,b+Math.cos(C)*.22,2.73-N*.05,T+Math.sin(C)*.22,2.1,C+N,0,.135,n0(ne,0))}}Te(-122.57,81.95,7.1),Se(-138.07,82.45,4.3,2.2,!0),Se(-142.07,86.45,5.7,3.4,!1),Se(-139.07,98.45,5.5,2.6,!1),Se(-126.07,103.95,5.8,3.45,!1);for(const[d,p]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])pe(d,p,2.6);le(-138.64,90.42,-134.84,98.71,1.44,.8);for(let d=0;d<32;d++){const p=d/32,A=-138.39+p*3.68,b=90.36+p*8.22;G(A,M(ne,1.27,1.48),b,M(ne,.21,.32),90,1,l,.085,{col:()=>new de(.71,.024,.04),frac:.085,sc:f,size:.057})}le(-134.96,98.59,-136.61,99.59,1.42,.66);for(let d=0;d<9;d++)G(-134.95-d*.2,1.37,98.66+d*.12,.235,80,1,l,.08,{col:()=>new de(.71,.024,.04),frac:.09,sc:f,size:.055});le(-135.95,83.3,-125,82.1,1.15,.65),le(-124.9,82.1,-118.3,83.5,1.14,.69),le(-118.2,86.22,-117.1,93.57,1.04,.85),le(-118.6,94.7,-127.7,100.67,.87,.62);for(const[d,p]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])pe(d,p,2.38);Se(-112.4,84.9,5.7,3.3,!1),Te(-111.8,89.3,8.7),Fe(-115.2,86.8,5.4);const w=[l.build("leaves"),i.build("hedge-leaves"),c.build("big-leaves"),u.build("bougainvillea"),f.build("flowers"),h.build("fan-palms"),g.build("feather-palms"),v.build("blades"),_.build("lawn-tufts"),W.build("fallen-petals"),z.build("dry-leaves"),R.build("herbs")];if(m.vertexCount){const d=new We(m.build(),s.ironBlack);d.castShadow=!0,d.receiveShadow=!0,r.add(d)}for(const d of w)d&&r.add(d);const F=(d,p,A)=>{if(!d.length)return;const b=X0(d),T=new We(b,p);T.castShadow=!0,T.receiveShadow=!0,T.name=A,r.add(T)};return F(L,s.bark,"trunks"),F(E,s.palmBark,"palm-trunks"),F(oe,s.foliageCore,"hedge-cores"),F(D,s.foliageCore,"foliage-cores"),F(k,s.soilMound,"soil-mounds"),{group:r,obstacles:U,emitters:se}}function X0(s){const o=[],e=[],t=[],n=[];for(const a of s){const l=(a.index,a),i=o.length/3,c=l.getAttribute("position"),u=l.getAttribute("normal"),f=l.getAttribute("uv");for(let h=0;h<c.count;h++)o.push(c.getX(h),c.getY(h),c.getZ(h)),u?e.push(u.getX(h),u.getY(h),u.getZ(h)):e.push(0,1,0),f?t.push(f.getX(h),f.getY(h)):t.push(0,0);if(l.index)for(let h=0;h<l.index.count;h++)n.push(l.index.getX(h)+i);else for(let h=0;h<c.count;h++)n.push(i+h);a.dispose()}const r=new C0;return r.setAttribute("position",new Ye(o,3)),r.setAttribute("normal",new Ye(e,3)),r.setAttribute("uv",new Ye(t,2)),r.setIndex(o.length/3>65535?new l1(n,1):new u1(n,1)),r.computeBoundingSphere(),r}let vt=[],Lt=[];function Jo(s,o,e,t,n=28){const r=new h1(s.map(([a,l])=>new h0(a,l)),n);return r.translate(o,e,t),r}function fo(s,o,e=0){for(const t of v0)if(j0(t,s,o).d<=t.hw+e)return!0;for(const t of s0)if(c0(t,s,o,e))return!0;return s>we.x0-e&&s<we.x1+e&&o>we.z0-e&&o<we.z1+e}function Ea(){const s=[];for(const e of v0)for(const t of ta(e,e.front))s.push([i0(t)]);s.push([i0(M0(Ce,-2.6,l0+.01,-ye-.3,ye+.3))]);for(const{side:e,bays:t}of Ao)for(const n of t)s.push([i0(M0(Ce,n-ot/2-.04,n+ot/2+.04,e*(ye+.25),e*(ye+Nt+.12)))]);s.push([i0(M0(Ce,Oe.a0,Oe.a1,-Oe.hw,Oe.hw))]),s.push([i0(M0(Ce,Je.a0-.01,Je.a1+.3,-1.7-.32,Je.hw+.32))]),s.push([i0(M0(Be,-1,a0+1.05,-Ee-.3,Ee+.3))]),s.push([i0([[we.x0,we.z0],[we.x1,we.z0],[we.x1,we.z1],[we.x0,we.z1]])]);for(const e of Wt)s.push([i0(e)]);s.push([i0(zo)]),s.push([i0(M0(Vt,-.4,4.55,-.6,.6))]),s.push([i0(M0(je,-1.2,u0+1.3,-1.65,1.65))]);const o=[];for(let e=0;e<20;e++)o.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return s.push([i0(o)]),s}function i0(s){const o=s.map(n=>[n[0],n[1]]),e=o[0],t=o[o.length-1];return(e[0]!==t[0]||e[1]!==t[1])&&o.push([e[0],e[1]]),o}function e1(s,o,e){for(const t of s){if(!E0(o,e,t[0]))continue;let n=!1;for(let r=1;r<t.length;r++)E0(o,e,t[r])&&(n=!0);if(!n)return!0}return!1}function Z0(s){return(o,e,t,n,r,a,l)=>{const i=(e+t)/2,c=(n+r)/2,u=s.p[0]+s.d[0]*i+s.n[0]*c,f=s.p[1]+s.d[1]*i+s.n[1]*c;o.obox(u,f,s.d[0],s.d[1],Math.abs(t-e),Math.abs(r-n),a,l)}}function Ga(s,o,e,t,n,r){const a=(g,v)=>[o.p[0]+o.d[0]*g+o.n[0]*v,o.p[1]+o.d[1]*g+o.n[1]*v],l=a(e,.02),i=a(t,.02),c=a(t,r),u=a(e,r),f=n-r*.38;s.awning.quad([l[0],n,l[1]],[u[0],f,u[1]],[c[0],f,c[1]],[i[0],n,i[1]]),s.awning.quad([u[0],f,u[1]],[u[0],f-.2,u[1]],[c[0],f-.2,c[1]],[c[0],f,c[1]]);const h=Z0(o);for(const g of[e+.05,t-.05])h(s.ironB,g-.01,g+.01,0,r,f-.02,f)}function _a(s,o,e,t,n){const r=Z0(o),a=n/2;_0(s,r,e,.85,t+.1,t+2.15),r(s.timberDark,e-a,e+a,0,.95,t-.12,t);for(const v of[e-a+.1,e,e+a-.1])r(s.timberDark,v-.05,v+.05,0,.85,t-.3,t-.12);r(s.timber,e-a,e+a,.88,.95,t+.95,t+1);for(let v=e-a+.04;v<=e+a-.03;v+=.12)r(s.ironB,v-.009,v+.009,.9,.92,t,t+.95);for(const v of[-1,1]){r(s.timber,e+v*a-.035,e+v*a+.035,0,.95,t+.95,t+1);for(let _=.08;_<.9;_+=.12)r(s.ironB,e+v*a-.009,e+v*a+.009,_-.009,_+.009,t,t+.95)}const l=(v,_)=>[o.p[0]+o.d[0]*v+o.n[0]*_,o.p[1]+o.d[1]*v+o.n[1]*_],i=t+2.55,c=l(e-a-.15,0),u=l(e+a+.15,0),f=l(e+a+.15,1.15),h=l(e-a-.15,1.15),g=Math.hypot(1.15,.42);s.roof.quadUV([h[0],i-.42,h[1]],[f[0],i-.42,f[1]],[u[0],i,u[1]],[c[0],i,c[1]],[0,0],[n+.3,0],[n+.3,g],[0,g]),s.soffit.quad([c[0],i-.05,c[1]],[u[0],i-.05,u[1]],[f[0],i-.46,f[1]],[h[0],i-.46,h[1]]),r(s.terra,e-a-.15,e+a+.15,1.08,1.15,i-.5,i-.42);for(const v of[-1,1])r(s.timberDark,e+v*(a+.05)-.05,e+v*(a+.05)+.05,0,1.05,i-.5,i-.42),r(s.timberDark,e+v*(a+.05)-.04,e+v*(a+.05)+.04,0,.08,i-1.1,i-.42)}function Qt(s,o,e,t){const n=t-.51,[r,a]=ae(o,e,0);for(const l of[-.077,.077])for(const i of[-.077,.077])me(s.ironB,o,e+l-.006,e+l+.006,i-.006,i+.006,n,n+.245);me(s.pane,o,e-.074,e+.074,-.074,.074,n,n+.245),me(s.ironB,o,e-.09,e+.09,-.09,.09,n-.012,n+.01),vt.push(Jo([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],r,n+.245,a)),vt.push(Jo([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],r,n-.07,a))}function t1(s,o,e,t,n,r,a,l){const i=[o.d[0]*Math.cos(a)*l+o.n[0]*Math.sin(a),o.d[1]*Math.cos(a)*l+o.n[1]*Math.sin(a)],c=o.p[0]+o.d[0]*e+o.n[0]*.03,u=o.p[1]+o.d[1]*e+o.n[1]*.03,f=c+i[0]*(t/2),h=u+i[1]*(t/2),g=[i[0]*l,i[1]*l];s.timber.obox(f,h,g[0],g[1],t,.035,n,n+.06),s.timber.obox(f,h,g[0],g[1],t,.035,r-.06,r);for(const v of[-1,1])s.timber.obox(f+i[0]*v*(t/2-.025),h+i[1]*v*(t/2-.025),g[0],g[1],.05,.035,n,r);for(let v=n+.08;v<r-.08;v+=.055)s.timber.obox(f,h,g[0],g[1],t-.08,.026,v,v+.035)}function d0(s,o,e,t,n,r,a,l=s.timber){o(l,e,e+.05,a,a+.035,n,r),o(l,t-.05,t,a,a+.035,n,r),o(l,e,t,a,a+.035,n,n+.06),o(l,e,t,a,a+.035,r-.06,r);for(let c=n+.08;c<r-.08;c+=.055)o(l,e+.04,t-.04,a+.005,a+.035-.004,c,c+.035)}function ho(s,o,e,t,n,r,a){const l=t/2+.06,i=.016;for(let c=e-l+.05;c<=e+l-.04;c+=.105)o(s.ironG,c-i/2,c+i/2,a-i,a,n-.02,r+.02);for(const c of[n+.05,(n+r)/2,r-.05])o(s.ironG,e-l,e+l,a-i*1.4,a+.004,c-.012,c+.012),o(s.ironG,e-l-.01,e-l+.01,.01,a,c-.01,c+.01),o(s.ironG,e+l-.01,e+l+.01,.01,a,c-.01,c+.01);for(let c=n+.2;c<r-.1;c+=.3)o(s.ironG,e-l-.008,e-l+.008,.02,a,c-.008,c+.008),o(s.ironG,e+l-.008,e+l+.008,.02,a,c-.008,c+.008);o(s.painted,e-l-.08,e+l+.08,0,a+.07,r+.03,r+.1),o(s.painted,e-l-.04,e+l+.04,0,a+.04,r+.1,r+.15),o(s.terra,e-l-.05,e+l+.05,0,a+.05,n-.1,n-.03)}let po=[];function z1(s,o,e,t){s({obox:(r,a,l,i,c,u,f)=>po.push([r,a,f,t])},o-.01,o+.01,0,.002,e,e+.01)}function _0(s,o,e,t,n,r){const a=t/2;z1(o,e,n-.11,a+.08);const l=.17;o(s.glass,e-a,e+a,-.02,.006,n,r),o(s.painted,e-a-.12,e-a,0,l,n-.02,r+.12),o(s.painted,e+a,e+a+.12,0,l,n-.02,r+.12),o(s.painted,e-a-.12,e+a+.12,0,l,r,r+.12),o(s.painted,e-a-.17,e+a+.17,0,l-.03,r+.12,r+.17),o(s.timberDark,e-.02,e+.02,0,.02,n,r),o(s.timberDark,e-a,e+a,0,.02,n+(r-n)*.62,n+(r-n)*.62+.04),o(s.terra,e-a-.14,e+a+.14,0,l+.07,n-.06,n),o(s.painted,e-a-.1,e+a+.1,0,l-.02,n-.11,n-.06)}function Ia(s,o,e,t,n){const r=t/2,a=2.12,l=n()<.7?s.timber:s.timberDark;o(l,e-r,e+r,-.04,0,0,a);const i=t>1.15?2:1,c=t/i;for(let u=0;u<i;u++){const f=e-r+u*c;for(let h=0;h<3;h++){const g=.18+h*.64;o(l,f+.09,f+c-.09,0,.022,g,g+.52)}o(s.ironB,f+c*(u===0?.85:.15)-.015,f+c*(u===0?.85:.15)+.015,0,.06,1,1.06)}o(s.timberDark,e-r-.09,e-r,-.04,.1,0,a+.09),o(s.timberDark,e+r,e+r+.09,-.04,.1,0,a+.09),o(s.timberDark,e-r-.09,e+r+.09,-.04,.1,a,a+.09),o(s.painted,e-r-.24,e-r-.09,0,.2,0,a+.24),o(s.painted,e+r+.09,e+r+.24,0,.2,0,a+.24),o(s.painted,e-r-.24,e+r+.24,0,.2,a+.09,a+.24),o(s.terra,e-r-.05,e+r+.05,0,.34,0,.11),o(s.ceramic,e+r+.32,e+r+.54,0,.015,1.55,1.72),o(s.coir,e-r+.08,e+r-.08,.36,.86,0,.018),o(s.timberDark,e-r+.06,e+r-.06,.34,.36,0,.02),o(s.painted,e-r-.4,e-r-.32,0,.025,1.18,1.28),o(s.painted,e-r-.385,e-r-.335,0,.012,1.28,2.2),n()<.55&&(o(s.ironG,e+r+.3,e+r+.58,0,.1,1,1.32),z1(o,e+r+.44,1,.13),o(s.ironB,e+r+.34,e+r+.54,.1,.106,1.24,1.26))}function k1(s,o,e,t){o(s.painted,e-.13,e+.13,0,.03,t-.08,t+.08);for(let n=-2;n<=2;n++)o(s.ironB,e-.1,e+.1,0,.035,t+n*.028-.006,t+n*.028+.006)}function vo(s,o,e,t){o(s.painted,e-.045,e+.045,.04,.13,.12,t-.15);for(let n=.6;n<t-.3;n+=1.2)o(s.ironB,e-.06,e+.06,0,.05,n,n+.03);o(s.painted,e-.05,e+.12,.04,.16,0,.14),o(s.painted,e-.11,e+.11,0,.2,t-.22,t-.12),o(s.painted,e+.16,e+.42,0,.09,.55,.88)}function La(s,o,e){const t=Z0(o),n=o.len;if(n<2.4)return;const r=Math.max(1,Math.floor((n-.6)/2.7)),a=n/r,l=o.H>4.5;for(let i=0;i<r;i++){const c=a*(i+.5),u=e();u<.62?(_0(s,t,c,.8,1,2),e()<.55?(d0(s,t,c-.41,c-.01,1.01,1.99,.03,s.shutterG),d0(s,t,c+.01,c+.41,1.01,1.99,.03,s.shutterG)):(d0(s,t,c-.98,c-.56,1.01,1.99,0,s.shutterG),d0(s,t,c+.56,c+.98,1.01,1.99,0,s.shutterG))):u<.8&&(_0(s,t,c,.5,1.45,1.95),ho(s,t,c,.5,1.45,1.95,.1)),l&&e()<.85&&(_0(s,t,c,.8,3.55,4.75),e()<.5?(d0(s,t,c-.98,c-.56,3.56,4.74,0,s.shutterG),d0(s,t,c+.56,c+.98,3.56,4.74,0,s.shutterG)):(d0(s,t,c-.41,c-.01,3.56,4.74,.03,s.timber),d0(s,t,c+.01,c+.41,3.56,4.74,.03,s.timber))),e()<.3&&k1(s,t,c+.9,.3)}n>3&&e()<.6&&vo(s,t,n-.25,o.H)}function Fa(s,o,e,t,n){s.stucco.obox(o,e,1,0,.6,.48,t,t+n),s.painted.obox(o,e,1,0,.7,.58,t+n,t+n+.06);for(const r of[-1,1])s.painted.obox(o+r*.24,e,1,0,.1,.4,t+n+.06,t+n+.3);s.terra.obox(o,e,1,0,.8,.66,t+n+.3,t+n+.36),s.roof.obox(o,e,1,0,.74,.6,t+n+.36,t+n+.44)}function Na(s,o,e,t){_0(s,o,e,.85,t+.1,t+2.15),o(s.painted,e-.85,e+.85,0,.55,t-.1,t),o(s.ironB,e-.85,e+.85,.5,.54,t+.92,t+.96);for(let n=e-.82;n<=e+.83;n+=.11)o(s.ironB,n-.007,n+.007,.515,.53,t,t+.93);o(s.ironB,e-.86,e-.84,0,.54,t+.92,t+.96),o(s.ironB,e+.84,e+.86,0,.54,t+.92,t+.96)}function P1(s,o,e,t,n,r){o(s.ironB,e-.015,e+.015,0,.26,t+.33,t+.36),o(s.ironB,e-.04,e+.04,0,.02,t+.2,t+.42),o(s.lantern,e-.07,e+.07,.17,.31,t,t+.28),o(s.ironB,e-.095,e+.095,.145,.335,t+.28,t+.33),o(s.ironB,e-.05,e+.05,.19,.29,t+.33,t+.38),o(s.ironB,e-.08,e+.08,.16,.32,t-.04,t);const a=r.p[0]+r.d[0]*e+r.n[0]*.24,l=r.p[1]+r.d[1]*e+r.n[1]*.24;n.push({x:a,y:t+.14,z:l,hanging:!1})}function Ua(s,o,e,t){const n=Z0(o),r=o.len;if(r<1.4)return;const a=Math.max(1,Math.floor((r-.6)/2.5)),l=r/a,i=o.H>4.5;for(let c=0;c<a;c++){const u=l*(c+.5),f=e();if(f<.42?(_0(s,n,u,.95,.85,1.95),e()<.6&&(d0(s,n,u-.46,u-.01,.86,1.94,.008),d0(s,n,u+.01,u+.46,.86,1.94,.008)),ho(s,n,u,.95,.85,1.95,.26),e()<.5&&k1(s,n,u+.85,.32)):f<.62?Ia(s,n,u,e()<.5?1:1.4,e):f<.78&&(_0(s,n,u,.6,1.25,1.85),ho(s,n,u,.6,1.25,1.85,.12)),o.kind==="pool"&&f<.78&&e()<.6&&Ga(s,o,u-Math.min(1,l*.42),u+Math.min(1,l*.42),2.45,1.15),i&&o.kind==="pool"&&e()<.5)_a(s,o,u,3.3,Math.min(1.9,l*.8));else if(i){const h=e();if(h<.55){_0(s,n,u,.9,3.55,4.85);const g=o1(e)*1.3+.15,v=o1(e)*1.3+.15;t1(s,o,u-.58,.46,3.55,4.85,Math.PI-g,1),t1(s,o,u+.58,.46,3.55,4.85,v,1)}else h<.75?Na(s,n,u,3.3):h<.85&&(_0(s,n,u,.9,3.55,4.85),d0(s,n,u-.46,u-.01,3.56,4.84,.06),d0(s,n,u+.01,u+.46,3.56,4.84,.06))}c%3===1&&e()<.7&&P1(s,n,Math.min(r-.3,u+l*.5),2.25,t,o)}r>3&&e()<.75&&vo(s,n,.25,o.H),r>7&&e()<.5&&vo(s,n,r-.25,o.H)}function o1(s){return s()}function ja(s,o){const e=Z0(o);e(s.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),e(s.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function Rt(s,o,e=1){const n=Math.max(.7,Math.min(2.2,e)),r=(.55+n)*.4,a=o.H-.06,l=(v,_)=>[o.p[0]+o.d[0]*v+o.n[0]*_,o.p[1]+o.d[1]*v+o.n[1]*_],i=l(-.05,.55),c=l(o.len+.05,.55),u=l(o.len+.05,-n),f=l(-.05,-n),h=Math.hypot(.55+n,r);s.roof.quadUV([i[0],a,i[1]],[c[0],a,c[1]],[u[0],a+r,u[1]],[f[0],a+r,f[1]],[0,0],[o.len+.1,0],[o.len+.1,h],[0,h]),s.soffit.quad([c[0],a-.05,c[1]],[i[0],a-.05,i[1]],[f[0],a+r-.05,f[1]],[u[0],a+r-.05,u[1]]),s.soffit.quad([i[0],a-.05,i[1]],[c[0],a-.05,c[1]],[u[0],a+r-.05,u[1]],[f[0],a+r-.05,f[1]]);const g=Z0(o);for(let v=.18;v<o.len-.1;v+=.5)g(s.timberDark,v-.04,v+.04,0,.55-.12,a-.13,a-.05);g(s.timberDark,-.05,o.len+.05,.55-.08,.55-.02,a-.12,a-.02),g(s.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,a-.025,a+.06);{const[v,_]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let D=.1;D<0;D+=.21){const k=new S0(.036,.04,.05,12,1,!1);k.rotateX(Math.PI/2),k.rotateY(Math.atan2(o.n[0],o.n[1])),k.translate(v+o.d[0]*D-o.n[0]*.028,a+.018,_+o.d[1]*D-o.n[1]*.028),Lt.push(k)}}g(s.stucco,-.05,o.len+.05,-n-.14,-n+.02,o.H-.1,a+r),g(s.terra,-.06,o.len+.06,-n-.12,-n+.1,a+r-.02,a+r+.07),g(s.terra,-.06,o.len+.06,-n-.08,-n+.06,a+r+.07,a+r+.12);for(const v of[-.05,o.len+.05]){const _=l(v,.55),D=l(v,-n);s.stucco.quad([_[0],a-.05,_[1]],[D[0],a-.05,D[1]],[D[0],a+r-.03,D[1]],[_[0],a-.03,_[1]]),s.stucco.quad([_[0],a-.03,_[1]],[D[0],a+r-.03,D[1]],[D[0],a-.05,D[1]],[_[0],a-.05,_[1]])}}function J0(s,o,e,t,n,r,a,l){const i=new ut;i.moveTo(-e,t),i.lineTo(-r,t),i.lineTo(-r,a),i.absarc(0,a,r,Math.PI,0,!0),i.lineTo(r,t),i.lineTo(e,t),i.lineTo(e,n),i.lineTo(-e,n),i.lineTo(-e,t);const c=new ft(i,{depth:l,bevelEnabled:!1,curveSegments:28}),[u,f]=ae(s,o,0),h=new k0().makeBasis(new J(s.az,0,-s.ax),new J(0,1,0),new J(s.ax,0,s.az));return h.setPosition(u,0,f),c.applyMatrix4(h),c}function me(s,o,e,t,n,r,a,l){const[i,c]=ae(o,(e+t)/2,(n+r)/2);s.obox(i,c,o.ax,o.az,t-e,r-n,a,l)}function Va(s){const o=new K0;o.name="architecture";const e=new Le,t={stucco:new Le,painted:new Le,glass:new Le,timber:new Le,timberDark:new Le,ironG:new Le,ironB:new Le,terra:new Le,eaveClay:new Le,roof:new Le,lantern:new Le,ceramic:new Le,rubber:new Le,soffit:new Le,pane:new Le,awning:new Le,shutterG:new Le,coir:new Le,hose:new Le},n=[],r=[],a=[],l=[],i=e0(m0.origin,m0.along),c=[];vt=[],Lt=[],po=[];const u=Ea();for(const w of cs)u.push([i0(w)]);const f=jo.filter(w=>!w.passage||w.passage==="Calle Elena covered walkway").map(w=>[i0(w.ring),...w.holes.map(i0)]);let h=[];try{h=Eo.difference(Eo.union(f[0],...f.slice(1)),...u)}catch(w){console.warn("pilot: clipping failed",w),h=f.map(F=>F)}const g=(w,F)=>{for(const d of jo)if(E0(w,F,d.ring)){const p=$0(d.id)/4294967296;return d.floors>=2?5.75+p*.5:d.floors===1?3.15+p*.3:2.6}return 5.9};for(const w of h){const F=w[0];if(Math.abs(Ht(F))<1.5)continue;let d=0,p=0;for(const q of F)d+=q[0],p+=q[1];d/=F.length,p/=F.length;let A=g(d,p);if(!E0(d,p,F)){const q=F[0],C=F[1];A=g((q[0]+C[0])/2+.01,(q[1]+C[1])/2+.01)}t.stucco.seed=$0(String(d.toFixed(1)))%997/997;const b=t0($0(d.toFixed(1)+"/"+p.toFixed(1)))()<.62,T=w.map((q,C)=>{const N=q.slice(0,-1),B=Ht(N);return(C===0?B>0:B<0)?N:N.slice().reverse()});for(const q of T)for(let C=0;C<q.length;C++){const N=q[C],B=q[(C+1)%q.length],j=B[0]-N[0],O=B[1]-N[1],re=Math.hypot(j,O);if(re<.05)continue;const ce=[j/re,O/re],H=[ce[1],-ce[0]],[X,ue]=Ve(Qe,(N[0]+B[0])/2,(N[1]+B[1])/2);(X>-2&&X<32&&Math.abs(ue)<12?e:t.stucco).quad([B[0],-.02,B[1]],[N[0],-.02,N[1]],[N[0],A,N[1]],[B[0],A,B[1]],0,-.02);const S=(N[0]+B[0])/2+H[0]*.5,I=(N[1]+B[1])/2+H[1]*.5;if(ls(S,I))continue;let K="back";for(const ge of v0)j0(ge,S,I).d<ge.front+.6&&(K="lane");S>we.x0&&S<we.x1&&I>we.z0&&I<we.z1&&(K="pool");{const ge=I>68?ro:no,ze=ge[0]-S,Ie=ge[1]-I,Ae=Math.hypot(ze,Ie);K==="back"&&Ae<30&&(ze*H[0]+Ie*H[1])/Ae>.55&&re>2.5&&(K="pool")}const Z=c0(s0[0],S,I,.6)||c0(s0[1],S,I,.8)||c0(s0[3],S,I,.8);Z&&(K="back");const te={p:N,d:ce,n:H,len:re,H:A,kind:K};let he=.2;{const ge=(N[0]+B[0])/2,ze=(N[1]+B[1])/2;for(;he<8&&E0(ge-H[0]*he,ze-H[1]*he,F);)he+=.2}if(K==="back"&&!Z&&q===T[0]&&re>2.4){const ge=(N[0]+B[0])/2+H[0]*1.6,ze=(N[1]+B[1])/2+H[1]*1.6;let Ae=ge>x0.x0-12&&ge<x0.x1+12&&ze>x0.z0-12&&ze<x0.z1+12&&!e1(h,ge,ze);for(const Ke of s0)c0(Ke,ge,ze,.6)&&(Ae=!1);Ae&&La(t,te,t0($0("b"+N[0].toFixed(2)+","+N[1].toFixed(2))))}if(K==="lane"||K==="pool"){const ge=t0($0(N[0].toFixed(2)+","+N[1].toFixed(2)));Ua(t,te,ge,r),ge()<.35&&re>2&&a.push({p:N,q:B,n:H,top:Math.min(A,3.2)})}C<0||q!==T[0]||(b||K==="lane"||K==="pool"?re>.8&&Rt(t,te,he/2-.05):re>.3&&ja(t,te))}if(b&&Math.abs(Ht(F))>28&&E0(d,p,F)){const q=t0($0("ch"+d.toFixed(1))),C=d+(q()-.5)*1.5,N=p+(q()-.5)*1.5;E0(C,N,F)&&Fa(t,C,N,A-.1,1.7+q()*.5)}try{t.painted.horizontal(T[0],A,!0,void 0,T.slice(1))}catch{}}const v=Ce,_=6.15,D=l0;t.painted.horizontal(M0(v,0,D,-ye-.26,ye+.26),pt,!1),me(t.stucco,v,0,D,-ye-.3,ye+.3,pt,_);const{risers:k,rampLength:W,rampAcross:z}=f0.level;me(t.terra,v,k[2]+.04,D,-ye,z[0],0,be-.001),me(t.terra,v,f0.level.rampLength,D,z[0],ye,0,be-.001),me(t.terra,v,Oe.a0,Oe.a1,-Oe.hw,Oe.hw,0,be-.001);const R=be/k.length;for(let w=0;w<2;w++){const F=k[w];me(t.painted,v,F,k[w+1],-ye,z[0],0,(w+1)*R-.03),me(t.terra,v,F+.04,k[w+1],-ye,z[0],(w+1)*R-.03,(w+1)*R),me(t.painted,v,F,F+.04,-ye,z[0],(w+1)*R-.03,(w+1)*R+.004)}me(t.painted,v,k[2],k[2]+.04,-ye,z[0],0,be+.004);{const w=z[0],F=ye,d=ae(v,0,w),p=ae(v,0,F),A=ae(v,W,w),b=ae(v,W,F);t.rubber.quad([d[0],.005,d[1]],[p[0],.005,p[1]],[b[0],be,b[1]],[A[0],be,A[1]]),t.painted.quad([d[0],0,d[1]],[A[0],0,A[1]],[A[0],be,A[1]],[d[0],.005,d[1]])}const P=[];P.push(J0(v,-.3,ye+.3,0,_,ye-.05,1.72,.3)),P.push(J0(v,D-.3,ye+.3,be-.01,_,1.15,be+1.42,.32));for(const[w,F]of[[D-.36,D-.3],[D+.02,D+.08]])for(const d of[-1,1])me(t.painted,v,w,F,d*1.15,d*ye,be+1.37,be+1.45);for(const w of[-1,1])me(t.painted,v,D-.36,D+.08,w*1.15-.04,w*1.15+.04,be+1.37,be+1.45);for(const w of[-1,1])me(t.painted,v,-.36,-.28,w*(ye-.05),w*(ye+.3),1.67,1.75);const m=Oe;me(t.stucco,v,m.a0,m.a1+.3,-m.hw-.3,-m.hw,0,3.4),me(t.stucco,v,m.a0,m.a1+.3,m.hw,m.hw+.3,0,3.4);const L=O0.opening/2+O0.pierWidth/2,E=be+O0.height,oe=m.a1;for(const w of[-L,0,L]){const F=O0.pierWidth/2;me(t.painted,v,oe-.13,oe+.13,w-F,w+F,be,E),me(t.painted,v,oe-.17,oe+.17,w-F-.04,w+F+.04,E-.12,E)}me(t.painted,v,oe-.14,oe+.14,-m.hw,m.hw,E,E+O0.headHeight);for(const w of[-1,1]){const F=w*L/2,d=(L-O0.pierWidth)/2;for(let p=-4;p<=4;p++){const A=F+p*(d-.02)/4;me(t.ironG,v,oe-.02,oe+.02,A-.011,A+.011,be+.04,E-.08)}for(const p of[.05,.95,1.84,2.05])me(t.ironG,v,oe-.034,oe+.034,F-d,F+d,be+p,be+p+.045)}const U=Je,se=be+2.25;for(const w of[-1,1]){me(t.stucco,v,U.a0,U.a1+.3,w*U.hw,w*(U.hw+.3),0,se),me(t.painted,v,U.a0,U.a1+.3,w*(U.hw-.04),w*(U.hw+.34),se,se+.07),me(t.painted,v,U.a0+.3,U.a1-.3,w*U.path,w*(U.path+.1),be,be+.16);const F=ae(v,w>0?U.a0+.4:U.a1-.4,w*U.hw),d=ae(v,w>0?U.a1-.4:U.a0+.4,w*U.hw);a.push({p:F,q:d,n:[-v.cx*w,-v.cz*w],top:se+.05});for(let p=U.a0+.6;p<U.a1-.4;p+=.6){const[A,b]=ae(v,p,w*(U.path+U.hw)/2+w*.05);l.push({x:A,z:b,nx:v.cx*w,nz:v.cz*w,width:U.hw-U.path-.12,lane:"garden",s:p})}}me(t.terra,v,U.a0,U.a1+.3,-1.7,U.hw,0,be-.001),me(t.painted,v,U.a1,U.a1+.2,-1.7,U.hw,be,se),a.push({p:ae(v,m.a0+.2,m.hw),q:ae(v,m.a1-.2,m.hw),n:[-v.cx,-v.cz],top:3.4}),a.push({p:ae(v,m.a1-.2,-m.hw),q:ae(v,m.a0+.2,-m.hw),n:[v.cx,v.cz],top:3.4});const $=[],ee=(w,F,d,p)=>{const[A,b]=ae(v,w,F);$.push(new eo(p,14,10).translate(A,be+d,b))};for(const{side:w,along:F,width:d,height:p,bays:A}of Ao){const b=(O,re,ce,H,X,ue,y)=>me(O,v,re,ce,w*ye-Math.max(w*H,w*X),w*ye-Math.min(w*H,w*X),be+ue,be+y),T=F-d/2,q=F+d/2,C=6.55,N=ot/2,B=A[0]-N,j=A[1]+N;for(const[O,re]of[[0,B],[A[0]+N,T-.1],[q+.1,A[1]-N],[j,C-.44],[C+.44,D]])b(t.painted,O,re,-Nt-.06,0,-be,2.65);b(t.painted,B,j,-.025,.016,-.04,_t),b(t.painted,T-.1,q+.1,-.3,0,p+.08,2.65),t.painted.horizontal(M0(v,T-.1,q+.1,w*ye,w*(ye+.27)),be+p+.08,!1),b(t.terra,T-.1,q+.1,-.26,-.025,0,_t);for(const O of A){const re=O-N,ce=O+N,H=Nt,X=_t;b(t.terra,re,ce,-H-.04,-.025,0,X);const ue=new ut;ue.moveTo(-N,2.1),ue.quadraticCurveTo(0,2.32,N,2.1),ue.lineTo(N,2.65),ue.lineTo(-N,2.65),ue.closePath();const y=new ft(ue,{depth:H+.05,bevelEnabled:!1,curveSegments:18}),[S,I]=ae(v,O,w*ye+Math.min(w,0)*(H+.05));y.applyMatrix4(new k0().makeBasis(new J(v.ax,0,v.az),new J(0,1,0),new J(v.cx,0,v.cz)).setPosition(S,be,I));const K=new We(y,s.painted);K.castShadow=K.receiveShadow=!0,o.add(K);const Z=(te,he,ge,ze,Ie,Ae,Ke)=>b(te,O+he,O+ge,ze-H,Ie-H,X+Ae,X+Ke);Z(t.timberDark,-N,N,-.07,-.015,0,2.14),Z(t.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const te of[-1,1])Z(t.timberDark,te*.438-.023,te*.438+.023,-.016,.036,0,2.045),Z(t.timber,te*.373-.036,te*.373+.036,.007,.026,.02,1.98);for(const te of[.02,.82,1.9])Z(t.timber,-.34,.34,.007,.026,te,te+.08);for(let te=0;te<6;te++){const he=-.33+te*.11;Z(t.timberDark,he,he+.106,.008,.017,.1,1.9)}Z(t.glass,-.117,.117,.017,.02,1.23,1.49);for(const te of[-.11,0,.11])Z(t.ironG,te-.01,te+.01,.021,.047,1.18,1.54),Z(t.ironG,-.18,.18,.04,.059,1.35+te,1.37+te);ee(O-.32,w*(ye+H-.05),X+.86,.034),b(t.painted,O-.37,O+.37,-.82,-.14,X,X+.004);for(let te=0;te<9;te++){const he=O-.32+.08*te;b(t.ceramic,he-.026,he+.026,-.207,-.155,X+.004,X+.006)}for(const te of[-1,1])for(let he=0;he<7;he++){const ge=O+te*.327,ze=-.28-he*.08;b(t.ceramic,ge-.026,ge+.026,ze,ze+.05,X+.004,X+.006)}b(t.coir,O-.29,O+.29,-.81,-.22,X+.004,X+.019),b(t.painted,re,re+.022,-.46,-.38,1.16,1.25)}b(t.timberDark,T-.1,q+.1,-.25,-.19,0,p+.08);for(const O of[T,F]){const re=O+d/2;b(t.timberDark,O+.004,re-.004,-.19,-.16,.02,p);for(const[ce,H]of[[.12,.79],[.9,p-.1]]){for(const[X,ue]of[[0,.134],[.017,.126]]){const y=O+.06+X,S=re-.06-X,I=ce+X,K=H-X;for(const Z of[y,S-.017])b(t.timberDark,Z,Z+.017,-.16,-ue,I,K);for(const Z of[I,K-.017])b(t.timberDark,y+.017,S-.017,-.16,-ue,Z,Z+.017)}b(t.timber,O+.1,re-.1,-.151,-.144,ce+.04,H-.04)}}for(const O of[-.055,.055])ee(F+O,w*(ye+.132),.85,.03);b(t.painted,C-.44,C+.44,-.3,0,0,.97),b(t.painted,C-.44,C+.44,-.3,0,2.08,2.65),b(t.terra,C-.46,C+.46,-.25,.065,.96,1),b(t.timberDark,C-.44,C+.44,-.25,-.17,1,2.08),d0(t,b,C-.44,C,1,2.08,-.16),d0(t,b,C,C+.44,1,2.08,-.16),b(t.ceramic,T-.245,T-.115,0,.016,1.53,1.66),b(t.painted,5.58,5.9,0,.012,.17,.38);for(let O=0;O<5;O++)b(t.painted,5.62,5.86,.012,.025,.21+O*.03,.223+O*.03)}const x=new We(X0($),s.brass);x.name="elena-brass-knobs",o.add(x);const G=f0.signs[0],[Y,ie]=ae(v,Math.min(G.along,W-G.width/2-.05),ye);c.push({x:Y,z:ie,y:be+G.up,nx:-v.cx,nz:-v.cz,text:G.text.join(" "),w:G.width});const fe=f0.hatch;me(t.painted,v,fe.along-fe.width/2,fe.along+fe.width/2,ye-.025,ye,fe.up-fe.height/2,fe.up+fe.height/2);for(const w of[f0.lantern.along,6.95])Qt(t,v,w,pt);{const w=ae(v,-.3,ye+.3),F=ae(v,-.3,-ye-.3),d=F[0]-w[0],p=F[1]-w[1],A=Math.hypot(d,p),b=[d/A,p/A];Rt(t,{p:w,d:b,n:[b[1],-b[0]],len:A,H:_})}{const w=R0.gateway,F=w.opening[1],d=w.thickness/2,p=new ut;p.moveTo(-F-.16,0),p.lineTo(-F,0),p.lineTo(-F,w.archSpring),p.absellipse(0,w.archSpring,F,w.archCrown-w.archSpring,Math.PI,0,!0,0),p.lineTo(F,0),p.lineTo(F+.16,0),p.lineTo(F+.16,w.top-.13),p.quadraticCurveTo(0,w.top+.13,-F-.16,w.top-.13);const A=new ft(p,{depth:w.thickness,bevelEnabled:!1,curveSegments:24});A.rotateY(Math.atan2(He.ax,He.az));const[b,T]=ae(He,-d,0);A.translate(b,0,T),P.push(A);const q=new ut,C=w.top-.13;q.moveTo(-.98,C-.02),q.quadraticCurveTo(0,C+.27,.98,C-.02),q.lineTo(.98,C+.065),q.quadraticCurveTo(0,C+.355,-.98,C+.065);const N=new ft(q,{depth:.42,bevelEnabled:!1,curveSegments:24}),[B,j]=ae(He,-.21,0);N.rotateY(Math.atan2(He.ax,He.az)).translate(B,0,j),P.push(N);for(const[S,I,K]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const Z=K/2;me(t.ironB,He,S-Z,S+Z,I-Z,I+Z,0,.004),me(t.rubber,He,S-Z+.011,S+Z-.011,I-Z+.011,I+Z-.011,.004,.007),me(t.ironB,He,S-.016,S+.016,I-.04,I+.04,.007,.009)}for(const S of w.points){const I=Ve(He,S[0],S[1])[1],K=Math.sign(I),Z=(ke,Ze,$e,bt,yt,V0,st)=>me(ke,He,Ze,$e,Math.min(bt*K,yt*K),Math.max(bt*K,yt*K),V0,st);Z(t.stucco,-d,d,F+.15,Math.abs(I),0,w.height),Z(t.painted,-d-.025,d+.025,F+.14,Math.abs(I),1.99,2.06);for(let ke=0;ke<=8;ke++){const Ze=-.9+.091*ke,$e=ke===0||ke===8?.018:.009;Z(t.ironG,Ze-$e,Ze+$e,F-.044,F-.016,.045,1.99)}for(const ke of[.045,.26,1.01,1.78,1.96])Z(t.ironG,-.92,-.15,F-.05,F,ke,ke+.032);for(const ke of[.23,1.54])Z(t.ironB,-.22,-.1,F-.06,F+.04,ke,ke+.07);const te=K>0?1.36:1.15;Z(t.painted,.13,8.75,te,te+.18,0,K>0?2.78:1.88),Z(t.painted,.13,8.75,te-.025,te+.205,1.87,1.94);const he=K>0?2.55:1.02,ge=K>0?1.62:1.07;Z(t.timberDark,he,he+ge,te-.03,te,.62,2.02);for(let ke=0;ke<28;ke++)Z(t.timber,he,he+ge,te-.045,te-.03,.63+ke*.049,.67+ke*.049);Z(t.painted,he-.065,he+ge+.065,te-.22,te,.51,.6),Z(t.terra,he-.08,he+ge+.08,te-.24,te,.6,.635);for(let ke=0;ke<=12;ke++){const Ze=he+ge*ke/12;Z(t.ironG,Ze-.011,Ze+.011,te-.212,te-.19,.63,2.07)}for(const ke of[.7,1.46,2.04]){Z(t.ironG,he,he+ge,te-.22,te-.18,ke,ke+.028);for(const Ze of[he,he+ge])Z(t.ironG,Ze-.012,Ze+.012,te-.2,te,ke,ke+.028)}for(const ke of[1.3,2.2,4.7,5.6,6.5,7.4])Z(t.painted,ke-.4,ke+.4,.79,te,0,.31),Z(t.coir,ke-.36,ke+.36,.84,te-.05,.31,.32);const[ze,Ie]=ae(He,.16,K*1.01),[Ae,Ke]=ae(He,.16,K*2.38);a.push({p:[ze,Ie],q:[Ae,Ke],n:[-He.ax,-He.az],top:2.42,base:1.65})}const O=oo.walls.find(S=>S.id==="elena-north-corner-patio-wall");for(let S=0;S<2;S++){const I=O.points[S],K=O.points[S+1],Z=Math.hypot(K[0]-I[0],K[1]-I[1]),te=[(K[0]-I[0])/Z,(K[1]-I[1])/Z],he=[te[1],-te[0]],ge={p:I,d:te,n:he,H:O.height},ze=Z0(ge);ze(t.stucco,S===1?.012:-.12,Z,-O.thickness,0,0,O.height),ze(t.painted,-.14,Z+.14,-O.thickness-.03,.04,O.height,O.height+.065);const Ie=(Ae,Ke=0)=>[I[0]+Ae*te[0]+Ke*he[0],I[1]+Ae*te[1]+Ke*he[1]];if(S)P1(t,ze,Mt.lamp.at,Mt.lamp.y-.33,r,ge);else{const{centre:Ae,y:Ke,tileW:ke,words:Ze,gap:$e}=Mt.sign,[bt,yt]=Ie(Ae-.04);c.push({x:bt,z:yt,y:Ke,nx:he[0],nz:he[1],text:Ze.join(" "),w:Ze.join("").length*ke+2*$e});const V0=O.doors[0],st=Math.hypot(V0.at[0]-I[0],V0.at[1]-I[1]);for(let Ot=0;Ot<10;Ot++){const Do=st+V0.width*(Ot/10-.5);ze(t.timberDark,Do,Do+V0.width/10-.003,0,.046,0,V0.height)}ze(t.ironB,st-.07,st-.035,.04,.1,1.07,1.14)}for(const Ae of Mt.climbers.filter(Ke=>Ke.segment===S))a.push({p:Ie(Ae.from),q:Ie(Ae.to),n:he,top:Ae.base+Ae.height-.17,base:Ae.base,stemAt:S===0?.36:void 0})}const re=m0.doorWidth/2;me(t.painted,i,-2.5/2,m0.wallWidth/2,-.09,.09,0,m0.wallHeight+m0.rise);for(const S of m0.steps){me(t.painted,i,-S.width/2,S.width/2,S.front,S.back,0,S.top-.02);for(let I=0;I<6;I++){const K=S.width*(I/6-.5);me(t.terra,i,K,K+S.width/6-.004,S.front,S.back-.004,S.top-.02,S.top)}}for(let S=0;S<9;S++){const I=re*(2*S/9-1);me(t.timberDark,i,I,I+2*re/9-.003,-.115,-.086,m0.rise,m0.rise+m0.doorHeight)}for(const S of[-re-m0.frame.width,re])me(t.painted,i,S,S+m0.frame.width,-.15,.1,0,2.36);me(t.painted,i,-.55,.55,-.19,.14,2.35,2.425),me(t.ironB,i,.21,.27,-.165,-.11,1.31,1.37);const ce=oo.walls.find(S=>S.id==="cervantes-north-garden-wall-west"),[H,X]=ce.points,ue=e0(X,[H[0]-X[0],H[1]-X[1]]),y=Math.hypot(H[0]-X[0],H[1]-X[1]);me(t.painted,ue,0,y,-.11,.11,0,ce.height+Pe),me(t.painted,ue,0,y,-.14,.14,ce.height+Pe,ce.height+Pe+.065);for(const S of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])a.push({p:ae(ue,S,-.13),q:ae(ue,S+2.12,-.13),n:[-ue.cx,-ue.cz],top:2.75,base:1.25});me(t.ironB,o0,-.075,.075,-.75,.75,0,.005);for(let S=-24;S<=24;S++)me(t.rubber,o0,-.069,.069,S*.03-.006,S*.03+.006,.005,.009);for(const S of[-.21,.21]){me(t.ironB,o0,-1.66,-1.26,S-.19,S+.19,0,.005),me(t.painted,o0,-1.645,-1.275,S-.175,S+.175,.005,.008);for(let I=0;I<7;I++)me(t.ironB,o0,-1.62,-1.3,S+I*.046-.14,S+I*.046-.137,.008,.01)}U0.forEach((S,I)=>{const K=Pe*(I+1)/U0.length;me(t.painted,o0,S,U0[I+1]??z0,.02,.78,0,K-.005),me(t.painted,o0,S-.016,S+.095,.01,.78,K-.043,K+.004)})}Da(t,s,o,c,a);const ne=Be,xe=6.05;me(t.stucco,ne,p0,a0,-Ee-.3,-Ee,0,xe),me(t.stucco,ne,p0,a0,Ee,Ee+.3,0,xe),me(t.painted,ne,p0,a0,-Ee,Ee,w0,w0+.25),me(t.stucco,ne,p0,a0,-Ee-.3,Ee+.3,xe-.2,xe),t.soffit.horizontal(M0(ne,p0,a0,-Ee,Ee),w0,!1),P.push(J0(ne,p0-.3,Ee+.3,0,xe,Ee-.1,Pe+1.48,.3)),P.push(J0(ne,a0-.3,Ee+.3,0,xe,1.1,Pe+1.73,.3));{const[w,F]=ae(ne,3.4,0);Qt(t,ne,3.4,w0),n.push({x:w,y:w0-.39,z:F}),r.push({x:w,y:w0-.39,z:F,hanging:!0});const d=ae(ne,p0-.3,-Ee-.3),p=ae(ne,p0-.3,Ee+.3),A=p[0]-d[0],b=p[1]-d[1],T=Math.hypot(A,b),q=[A/T,b/T];Rt(t,{p:d,d:q,n:[q[1],-q[0]],len:T,H:xe});const C=ae(ne,1.68,Ee-.01);c.push({x:C[0],y:Pe+1.74,z:C[1],nx:-ne.cx,nz:-ne.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const N of[-1,1]){const B=(j,O,re,ce,H,X,ue)=>me(j,ne,O,re,N*Ee-Math.max(N*ce,N*H),N*Ee-Math.min(N*ce,N*H),Pe+X,Pe+ue);B(t.painted,p0,7.1,0,.045,0,.14),B(t.timberDark,2.24,3.96,0,.084,0,2.3),B(t.painted,2.18,4.02,0,.26,0,.095),B(t.terra,2.23,3.97,.08,.24,.095,.11);for(const j of[2.33,3.11]){B(t.timber,j,j+.76,.084,.11,.11,2.22);for(const[O,re]of[[.2,.86],[.97,2.13]])B(t.timberDark,j+.08,j+.68,.11,.132,O,re),B(t.timber,j+.11,j+.65,.132,.145,O+.035,re-.035)}for(const j of[3.02,3.16])B(t.ironB,j,j+.034,.11,.19,.92,.98);B(t.timberDark,5.13,5.91,0,.035,1,2.08);for(let j=0;j<18;j++)B(t.timber,5.16,5.88,.035,.056,1.04+.055*j,1.08+.055*j);B(t.terra,5.08,5.96,0,.13,.96,1)}}{const w=v0.find(j=>j.id==="miguel-inner"),F=w.pts[w.pts.length-2],d=w.pts[w.pts.length-1],p=e0(F,[d[0]-F[0],d[1]-F[1]]),A=Math.hypot(d[0]-F[0],d[1]-F[1]);P.push(J0(p,A-.6,2.6,0,3.6,.85,Pe+2,.35));for(const j of[-1,1]){const O=(H,X,ue,y,S,I,K)=>me(H,je,X,ue,j>0?y:-S,j>0?S:-y,Pe+I,Pe+K);O(t.painted,-.36,u0-.94,1.27,1.55,0,3.4),O(t.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const H of[1.14,1.85]){for(const[X,ue]of[[.12,.84],[.95,2.15]])O(t.timber,H,H+.65,1.18,1.2,X,ue);O(t.ironB,H+.53,H+.58,1.13,1.19,.89,.95)}O(t.painted,1.03,2.63,1.03,1.265,0,.08);const re=ae(je,u0-1,j*.54),ce=ae(je,u0-1,j*1.7);a.push({p:re,q:ce,n:[-je.ax,-je.az],top:3.28,base:2.48})}t.soffit.horizontal(M0(je,-.35,u0,-1.27,1.27),w0,!1),me(t.painted,je,-.35,u0,-1.4,1.4,w0,w0+.24);for(const j of[2.55,7.35])Qt(t,je,j,w0);for(const j of[-1,1]){const O=1.27*j,re=Math.min(O,O-j*.05),ce=Math.max(O,O-j*.05);me(t.timberDark,je,6.35,7.26,re,ce,Pe,Pe+2.14);for(let H=0;H<3;H++)me(t.timber,je,6.43,7.18,re-.02,ce+.02,Pe+.16+H*.63,Pe+.71+H*.63)}P.push(J0(je,u0-1.18,1.55,0,4,1.05,Pe+1.68,.24));const b=ae(p,A-.6,2.6),T=ae(p,A-.6,-2.6),q=T[0]-b[0],C=T[1]-b[1],N=Math.hypot(q,C),B=[q/N,C/N];Rt(t,{p:b,d:B,n:[B[1],-B[0]],len:N,H:3.6})}const Me=(w,F)=>{const[d,p]=Ve(o0,w,F);return d>-.95&&d<4.3&&p<0},De=(w,F)=>e1(h,w,F),Re=(w,F)=>c0(s0[1],w,F,.35)||c0(s0[2],w,F,.35)||c0(s0[3],w,F,.35)||c0(s0[0],w,F,.1);for(const w of v0){let F=0;for(let d=0;d+1<w.pts.length;d++){const p=w.pts[d],A=w.pts[d+1],b=Math.hypot(A[0]-p[0],A[1]-p[1]),T=[(A[0]-p[0])/b,(A[1]-p[1])/b];for(const q of[-1,1]){const C=[-T[1]*q,T[0]*q],N=.3;let B=null,j=null;const O=ce=>{if(B===null)return;const H=B,X=ce,ue=p[0]+T[0]*((H+X)/2)+C[0]*(w.hw+.06),y=p[1]+T[1]*((H+X)/2)+C[1]*(w.hw+.06),S=b1(ue,y);if(w.id==="cervantes"&&d===2){const I=(Z,te,he)=>[p[0]+T[0]*Z+C[0]*te,he,p[1]+T[1]*Z+C[1]*te],K=[H,...H<z0&&X>z0?[z0]:[],X];for(let Z=1;Z<K.length;Z++){const te=K[Z-1],he=K[Z],ge=.18+Pe*Math.min(1,te/z0),ze=.18+Pe*Math.min(1,he/z0),Ie=q>0?.75:.87,Ae=1.62-Ie;t.painted.quad(I(te,Ie,ge),I(te,Ae,ge),I(he,Ae,ze),I(he,Ie,ze)),t.painted.quad(I(te,Ie,0),I(te,Ie,ge),I(he,Ie,ze),I(he,Ie,0)),t.painted.quad(I(he,Ae,0),I(he,Ae,ze),I(te,Ae,ge),I(te,Ae,0))}B=null;return}t.painted.obox(ue,y,T[0],T[1],X-H,.12,0,S+.2),B=null},re=ce=>{if(j===null)return;const H=j,X=ce;if(X-H>.5){const ue=w.front+.13,y=p[0]+T[0]*((H+X)/2)+C[0]*ue,S=p[1]+T[1]*((H+X)/2)+C[1]*ue,I=1.85;t.stucco.obox(y,S,T[0],T[1],X-H,.26,-.02,I),t.painted.obox(y,S,T[0],T[1],X-H+.02,.32,I,I+.06),t.painted.obox(y,S,T[0],T[1],X-H,.2,I+.06,I+.12);const K=[p[0]+T[0]*H+C[0]*w.front,p[1]+T[1]*H+C[1]*w.front],Z=[p[0]+T[0]*X+C[0]*w.front,p[1]+T[1]*X+C[1]*w.front];a.push({p:K,q:Z,n:[-C[0],-C[1]],top:I+.1})}j=null};for(let ce=0;ce<b;ce+=N){const H=ce+N/2,X=p[0]+T[0]*H+C[0]*(w.hw+.06),ue=p[1]+T[1]*H+C[1]*(w.hw+.06);let y=!De(X,ue)&&!Re(X,ue);for(const $e of v0)$e!==w&&j0($e,X,ue).d<$e.hw+.1&&(y=!1);for(const $e of s0)c0($e,X,ue,.05)&&(y=!1);X>we.x0&&X<we.x1&&ue>we.z0&&ue<we.z1&&(y=!1);const S=w.id==="pool-link"||w.id==="elena-north"&&H<w1+8.8,I=w.id==="cervantes"&&q>0&&Math.abs(Ve(i,X,ue)[0])<.72,K=w===x1||w===Po&&(d>0||H>29.6||H<(q>0?18.6:10)),Z=w.id==="cervantes"&&q<0&&Me(X,ue);(I||S||K||Z)&&(y=!1),y&&B===null&&(B=ce),y||O(ce);const te=p[0]+T[0]*H+C[0]*(w.front+.15),he=p[1]+T[1]*H+C[1]*(w.front+.15);let ge=!De(te,he)&&!Re(te,he)&&!fo(te,he,.3);for(const $e of v0)$e!==w&&j0($e,te,he).d<$e.front+.05&&(ge=!1);Math.hypot(te+145.08,he-52.69)<3.3&&(ge=!1),(K||Z||S||w.id==="elena-north"&&q>0&&H>33||w.id==="cervantes"&&q>0&&F+H>12.5)&&(ge=!1),ge&&j===null&&(j=ce),ge||re(ce);const ze=(w.hw+.15+w.front)/2,Ie=p[0]+T[0]*H+C[0]*ze,Ae=p[1]+T[1]*H+C[1]*ze,[Ke,ke]=Ve(o0,Ie,Ae);!(Ke>-.8&&Ke<4.2&&ke<-.7&&ke>-3)&&y&&!De(Ie,Ae)&&!fo(Ie,Ae,.1)&&Math.round(H/N)%2===0&&l.push({x:Ie,z:Ae,nx:C[0],nz:C[1],width:w.front-w.hw-.2,lane:w.id,s:F+H})}O(b),re(b)}F+=b}}const[Se,,,Te]=Wt[0],Fe=Te[0]-Se[0],Q=Te[1]-Se[1],pe=Math.hypot(Fe,Q);t.painted.obox((Se[0]+Te[0])/2,(Se[1]+Te[1])/2,Fe/pe,Q/pe,pe,.12,0,.18),t.painted.obox((we.x0+we.x1)/2,we.z1+.1,1,0,we.x1-we.x0,.2,0,.5);const le=(w,F,d=!0,p="")=>{if(!w.vertexCount)return;const A=new We(w.build(),F);A.castShadow=d,A.receiveShadow=!0,A.name=p,o.add(A)};le(e,M1(),!0,"eva-whitewash"),le(t.stucco,s.stucco,!0,"stucco"),le(t.painted,s.painted,!0,"painted"),le(t.glass,s.glass,!1,"glass"),le(t.timber,s.timber,!0,"timber"),le(t.timberDark,s.timberDark,!0,"timberDark"),le(t.ironG,s.ironGreen,!0,"ironG"),le(t.ironB,s.ironBlack,!0,"ironB"),le(t.terra,s.terracotta,!0,"terra"),le(t.eaveClay,s.pot,!0,"eave-course"),le(t.roof,s.roof,!0,"roof"),le(t.soffit,s.painted,!1,"soffit"),le(t.lantern,s.lanternPane,!1,"lantern"),le(t.pane,s.lanternPane,!1,"lantern-panes");{const w=new eo(.032,12,8);for(const F of n){const d=new We(w,s.bulb);d.position.set(F.x,F.y,F.z),d.scale.set(1,1.35,1),o.add(d)}}if(vt.length){const w=new We(X0(vt),s.ironBlack);w.castShadow=!0,w.receiveShadow=!0,w.name="lantern-iron",o.add(w)}if(Lt.length){const w=new We(X0(Lt),s.terracotta);w.castShadow=!0,w.receiveShadow=!0,w.name="tile-mouths",o.add(w)}le(t.ceramic,s.ceramicBlue,!1,"ceramic"),le(t.awning,s.awning,!0,"awnings"),le(t.shutterG,s.timberGreen,!0,"shutters-green"),le(t.coir,s.coir,!1,"doormats"),le(t.hose,s.hose,!0,"hose"),le(t.rubber,s.rubber,!1,"rubber");for(const[w,F]of P.entries()){const d=new We(F,w<2?s.painted:s.stucco);d.castShadow=!0,d.receiveShadow=!0,o.add(d)}{const[w,F]=ae(Ce,l0/2,0),[d,p]=ae(Be,a0/2,0),A=T=>Math.min(Math.hypot(T[0]-w,T[1]-F),Math.hypot(T[0]-d,T[1]-p)),b=po.slice().sort((T,q)=>A(T)-A(q)).slice(0,24);ve.uStains.value.forEach((T,q)=>b[q]?T.set(b[q][0],b[q][1],b[q][2],b[q][3]):T.set(0,0,0,0))}return{group:o,masses:h,lanterns:r,climbers:a,beds:l,signs:c,bulbs:n}}function Wa(){return{stucco:Oo(),stuccoWarm:Oo(new de(1,.97,.92),"stuccoWarm"),painted:ia(),glass:ha(),timber:Dt(new de(.3,.15,.07),"timber"),timberDark:Dt(new de(.16,.085,.045),"timberDark"),timberBench:Dt(new de(.11,.07,.045),"timberBench"),ironGreen:co(new de(.035,.085,.055),"ironGreen"),ironBlack:co(new de(.018,.018,.02),"ironBlack"),terracotta:la(),rubber:ua(),roof:fa(),leaves:Kt("leaves",.72),bracts:Kt("bracts",.6),fronds:Kt("fronds",.5),bark:Ho(),palmBark:Ho(new de(.24,.19,.13),"palmbark"),pot:pa(),ceramicBlue:lo(null,new de(.55,.62,.78),"ceramicBlue"),ceramicWhite:lo(null,new de(.8,.8,.76),"ceramicWhite"),coping:va(),steel:wa(),water:xa(),poolTile:ba(),awning:da(),lantern:Bo(7),lanternPane:ya(),bulb:Bo(55),foliageCore:ga(),brass:ma(),lawn:Ne({key:"elena-turf",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise2(wp.xz * 138.);
  float dry = smoothstep(0.36,0.77,fbm2(wp.xz*1.24)+0.15*(grain-0.52));
  s.albedo = mix(vec3(0.095,0.175,0.042),vec3(0.30,0.235,0.087),dry)*(0.68+0.58*grain);
  s.rough=0.94;
  s.height=grain*0.003;
  return s;
}`}),cushion:Q0(new de(.72,.68,.6),"cushion"),lounger:Q0(new de(.75,.74,.72),"loungerframe"),lifeRing:Q0(new de(.75,.12,.06),"lifering"),lifeRingWhite:Q0(new de(.8,.8,.78),"liferingw"),soil:Q0(new de(.12,.08,.05),"soil"),timberGreen:Dt(new de(.035,.11,.06),"timberGreen"),coir:Sa(),hose:Q0(new de(.03,.22,.06),"hose"),soilMound:Ma()}}function s1(s,o,e,t){const n=new Le,r=new Le,a=new Le;a.horizontal(o,Qs);const l=o.map(([c,u],f)=>{const[h,g]=o[(f+o.length-1)%o.length],[v,_]=o[(f+1)%o.length],D=Math.hypot(_-g,v-h);return(k,W)=>[c+(_-g)*k/D,W,u-(v-h)*k/D]});let i=0;for(let c=0;c<o.length;c++){const u=(c+1)%o.length,f=l[c],h=l[u],g=i+Math.hypot(o[c][0]-o[u][0],o[c][1]-o[u][1]);r.quadUV(f(0,-.4),h(0,-.4),h(0,0),f(0,0),[i,-.4],[g,-.4],[g,0],[i,0]);const v=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let _=1;_<v.length;_++){const D=v[_-1],k=v[_];n.quadUV(f(...D),h(...D),h(...k),f(...k),[i,0],[g,0],[g,.03],[i,.03])}i=g}for(const[c,u,f]of[[r,e.poolTile,"mosaic"],[n,e.coping,"coping"],[a,e.water,"water"]]){const h=new We(c.build(),u);h.name=t+"-"+f,h.receiveShadow=!0,h.castShadow=f==="coping",s.add(h)}}function Oa(s){const o=new K0;o.name="pool-gardens";const e=[];s1(o,ko,s,"north"),s1(o,Mo,s,"middle");const t=[],n=(k,W=.022)=>{const z=new Y1(k.map(R=>new J(...R)));t.push(new X1(z,k.length*7,W,10,!1))},r=(k,W)=>{t.push(new S0(.055,.07,.028,16).translate(k,.014,W))};function a(k,W,z){const[R,P]=z,m=W[0]-k[0],L=W[1]-k[1],E=Math.hypot(m,L);for(const oe of[-1,1]){const[U,se]=oe<0?k:W,$=R+m*oe/2,ee=P+L*oe/2;r(U,se),n([[U,0,se],[U,.59,se],[(U+$)/2,.79,(se+ee)/2],[$,.56,ee],[$,-.96,ee]]),e.push({x:U,z:se,r:.09})}for(const oe of[-.12,-.44,-.76])t.push(new ht(E,.028,.1).rotateY(-Math.atan2(L,m)).translate(R,oe,P))}a([-178.11,23.3],[-177.61,23.28],[-177.88,22.37]),a([-172.45,17.46],[-172,17.43],[-172.72,16.35]),a([-134.86,92.71],[-134.94,92.21],[-134.17,92.55]);for(const[k,W,z,R]of[[-179.26,17.59,.44,.898],[-125.17,87.38,.25,.968]])for(const P of[-.35,.35]){const m=(E,oe)=>[k+E*z-P*R,oe,W+E*R+P*z],L=m(-.35,0);r(L[0],L[2]),n([L,m(-.35,.68),m(-.21,.86),m(.12,.8),m(.95,.39),m(1.11,.21),m(1.11,-.74)]),e.push({x:L[0],z:L[2],r:.08})}for(const k of[90.21,90.59])r(-121.7,k),n([[-121.7,0,k],[-121.7,1.8,k],[-121.7-.03,1.99,k],[-121.7-.19,2.13,k],[-121.7-.33,2.13,k],[-121.7-.36,2.09,k]],.024),t.push(new S0(.031,.068,.046,20).translate(-121.7-.36,2.07,k)),t.push(new S0(.027,.03,.07,16).rotateZ(Math.PI/2).translate(-121.7-.041,1.04,k)),e.push({x:-121.7,z:k,r:.07});const l=new Le;l.box(-136.69,0,92.81,-136.31,.006,93.19);const i=new S0(.14,.14,.008,48).translate(-135.1,.004,93.7),c=new We(X0([l.build(),i]),s.coping);c.receiveShadow=!0,o.add(c);const u=new S0(.15,.15,.006,48).translate(-136.5,.009,93),f=new S0(.012,.012,.003,12).translate(-135.02,.009,93.7),h=new We(X0([u,f]),s.ironBlack);h.receiveShadow=!0,o.add(h);for(const k of[.054,.079,.104,.129])t.push(new St(k,.004,6,48).rotateX(Math.PI/2).translate(-136.5,.013,93));for(let k=0;k<4;k++)t.push(new ht(.27,.005,.008).rotateY(k*Math.PI/4).translate(-136.5,.014,93));t.push(new S0(.042,.042,.01,24).translate(-136.5,.015,93));const g=[],v=[];for(const[k,W]of[[-181.36,16],[-170.94,16.86],[-178.35,24.68],[-121.37,89.15],[-135.77,95.35]]){const z=Math.atan2((W>80?-128.57:-176.66)-k,(W>80?91.95:20.09)-W);r(k,W),t.push(new S0(.025,.031,1.23,12).translate(k,.615,W));const R=P=>P.translate(0,0,.104).rotateY(z).translate(k,.92,W);t.push(new ht(.042,.04,.21).rotateY(z).translate(k+.08*Math.sin(z),1.135,W+.08*Math.cos(z))),g.push(R(new St(.287,.064,14,56)));for(let P=0;P<4;P++)v.push(R(new St(.287,.066,14,6,.32).rotateZ(P*Math.PI/2-.16))),v.push(R(new St(.351,.006,6,16,Math.PI/2).rotateZ(P*Math.PI/2)));e.push({x:k,z:W,r:.13})}for(const[k,W]of[[t,s.steel],[g,s.lifeRing],[v,s.lifeRingWhite]]){const z=new We(X0(k),W);z.castShadow=z.receiveShadow=!0,o.add(z)}const _=new Le,D=new Le;_.box(-.55,0,-.45,.55,.51,.45),_.box(-.575,.51,-.475,.575,.57,.475);for(const k of[-1,1]){const W=k*.265;D.box(W-.235,.048,.45,W+.235,.477,.454);for(let z=0;z<10;z++)_.box(W-.228,.062+.04*z,.454,W+.228,.09+.04*z,.472);D.box(W-.02,.38,.471,W+.02,.42,.485)}for(const[k,W]of[[_,s.painted],[D,s.ironBlack]]){const z=new We(k.build(),W);z.position.set(-171.28,0,19.6),z.rotation.y=40.1*Math.PI/180,z.castShadow=z.receiveShadow=!0,o.add(z)}return e.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:e}}function Ha(s,o){const t=Math.max(96,Math.round(512/o*.22)),n=document.createElement("canvas");n.width=512,n.height=t;const r=n.getContext("2d");r.fillStyle="#e9e6dc",r.fillRect(0,0,512,t);const a=Math.max(1,Math.round(o/.15));r.strokeStyle="rgba(120,120,110,0.55)",r.lineWidth=2;for(let i=1;i<a;i++)r.beginPath(),r.moveTo(i/a*512,0),r.lineTo(i/a*512,t),r.stroke();if(r.strokeStyle="#1d3f8f",r.lineWidth=t*.06,r.strokeRect(t*.07,t*.07,512-t*.14,t-t*.14),r.fillStyle="#1d3f8f",r.font="600 "+Math.round(t*.5)+"px Georgia, 'Times New Roman', serif",r.textAlign="center",r.textBaseline="middle",r.fillText(s,512/2,t*.54,512*.86),s==="CALLE ELENA 18 36"){r.clearRect(0,0,512,t);let i=0;for(const c of s.split(" ")){const u=c.length*34;r.fillStyle="#14181e",r.fillRect(i,15,u,66),r.fillStyle="#faf9ed",r.font="bold 44px Georgia, serif",r.fillText(c,i+u/2,50,u-6),i+=u+12}}if(s==="CALLE DE ELENA"||s==="CALLE MIGUEL 1 19"){const i=s.includes("MIGUEL"),c=512/s.length;r.clearRect(0,0,512,t),r.font="bold "+Math.round(t*.81)+"px Georgia, serif",[...s].forEach((u,f)=>{u!==" "&&(r.fillStyle=i?"#181923":"#fffced",r.fillRect(f*c+1,0,c-2,t),r.fillStyle=i?"#fffced":"#171827",r.fillText(u,(f+.5)*c,t*.54,c-5))})}const l=new c1(n);return l.colorSpace=K1,l.anisotropy=4,l}function Et(s,o=18){return new h1(s.map(([e,t])=>new h0(e,t)),o)}function Ba(s,o){const e=new K0;e.name="props";const t=[],n=[];for(const u of o.signs){const f=u.text.length<=3?.18:.22,h=new d1(u.w,f),g=lo(Ha(u.text,u.w),new de(.8,.8,.76),"sign-"+u.text.replace(/\s/g,"")),v=new We(h,g);v.position.set(u.x+u.nx*.012,u.y,u.z+u.nz*.012),v.lookAt(u.x+u.nx,u.y,u.z+u.nz),e.add(v)}const r=Et([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),a=Et([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),l=Et([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),i=Et([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),c=(u,f,h,g,v="none",_=!1)=>{const D=new We(_?l:g?r:a,_?s.ceramicBlue:s.pot);D.position.set(u,f+.03,h);const k=new We(i,s.pot);k.position.set(u,f,h),k.scale.setScalar(g?1:.7),k.receiveShadow=!0,e.add(k),D.rotation.y=u*3.1,D.castShadow=!0,D.receiveShadow=!0,e.add(D);const W=g?.5:_?.55:.31;t.push({x:u,y:f+W+(g?.45:.26),z:h,r:g?.48:.28,n:g?520:180,flower:v}),n.push({x:u,z:h,r:g?.38:.25})};for(const u of[-1,1]){const[f,h]=ae(Ce,8.25,u);c(f,be,h,!0)}for(const[u,f]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[h,g]=ae(Ce,u,f);c(h,be,g,!1);for(let v=0;v<3;v++){const[_,D]=ae(Ce,u+.24*v,f);t.push({x:_,y:be+.81+v*.23+(f>0?.12:0),z:D,r:.34+.03*v,n:235})}}for(const[u,f,h]of[[1.78,-Ee+.35,!0],[1.68,Ee-.35,!0],[5.6,-Ee+.3,!1]]){const[g,v]=ae(Be,u,f);c(g,Pe,v,h,"none",!h)}for(const u of[-1,1]){const[f,h]=ae(je,u0-1.72,u*.86);c(f,Pe,h,!1,"red")}for(const[u,f]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])c(u,0,f,!1,"red");{const u=new Le,[f,h]=ae(Be,5.75,Ee-.28),g=Be.ax,v=Be.az;for(let D=-2;D<=2;D++)u.obox(f+Be.cx*D*.082,h+Be.cz*D*.082,g,v,1.5,.074,.42,.46);for(const D of[.55,.67,.79])u.obox(f+Be.cx*.17,h+Be.cz*.17,g,v,1.5,.045,D,D+.105);for(const D of[-.65,.65])u.obox(f+g*D,h+v*D,g,v,.06,.4,0,.42),u.obox(f+g*D+Be.cx*.17,h+v*D+Be.cz*.17,g,v,.05,.05,.42,.9);const _=new We(u.build().translate(0,Pe,0),s.timberBench);_.castShadow=!0,_.receiveShadow=!0,e.add(_),n.push({x:f+g*.5,z:h+v*.5,r:.35},{x:f-g*.5,z:h-v*.5,r:.35})}return{group:e,balls:t,obstacles:n}}const Ya=`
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
}`,Xa=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function Ka(s){const o=new K0;o.name="motes";const e=[];for(const n of s){const r=new Float32Array(n.n*3),a=new Float32Array(n.n*4);for(let v=0;v<n.n;v++)a[v*4]=Math.random(),a[v*4+1]=Math.random(),a[v*4+2]=Math.random(),a[v*4+3]=Math.random();const l=new C0;l.setAttribute("position",new qo(r,3)),l.setAttribute("aSeed",new qo(a,4));const i=n.a1-n.a0,c=n.c1-n.c0,u=new xo({vertexShader:Ya,fragmentShader:Xa,uniforms:{uTime:ve.uTime,uSunColor:ve.uSunColor,tShadow:{value:null},uShadowMat:{value:new k0},uBoxMin:{value:new J(0,n.y0,0)},uBoxSize:{value:new J(i,n.y1-n.y0,c)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:Z1,depthWrite:!1,transparent:!0}),f=new $1(l,u);f.frustumCulled=!1;const[h,g]=ae(n.f,n.a0,n.c0);f.matrixAutoUpdate=!1,f.matrix.makeBasis(new J(n.f.ax,0,n.f.az),new J(0,1,0),new J(n.f.cx,0,n.f.cz)),f.matrix.setPosition(h,0,g),f.renderOrder=20,o.add(f),e.push(u)}return{group:o,bind:(n,r)=>{const a=n.shadow.map;for(const l of e)l.uniforms.tShadow.value=a?a.texture:null,l.uniforms.uShadowMat.value.copy(n.shadow.matrix),l.uniforms.uPx.value=r,l.uniforms.uBias.value=Math.abs(n.shadow.bias)*1.5+3e-4,l.visible=!!a}}}const W0=[];async function Za(s,o,e){const t=new K0;t.name="world";const n=Wa(),r=()=>new Promise(x=>setTimeout(x,0));o(.05,"Laying the terracotta");const a=()=>new y0,l=x=>({value:new y0(x.ox,x.oz,x.ax,x.az)}),i={uEva:l(G0),uSouth:l(b0),uGateway:{value:new y0(He.ox,He.oz,He.ax,He.az)},uLaneA:{value:Array.from({length:16},a)},uLaneB:{value:Array.from({length:16},a)},uRectA:{value:Array.from({length:8},a)},uRectB:{value:Array.from({length:8},a)},uRectC:{value:Array.from({length:8},a)},uMatA:{value:Array.from({length:4},a)},uDeck:{value:new y0(we.x0,we.x1,we.z0,we.z1)}};let c=0;for(const x of v0){let G=0;for(let Y=0;Y+1<x.pts.length&&c<i.uLaneA.value.length;Y++){const ie=x.pts[Y],fe=x.pts[Y+1];i.uLaneA.value[c].set(ie[0],ie[1],fe[0],fe[1]),i.uLaneB.value[c].set(x.hw,x.front,G,x.kind),G+=Math.hypot(fe[0]-ie[0],fe[1]-ie[1]),c++}}s0.forEach((x,G)=>{i.uRectA.value[G].set(x.f.ox,x.f.oz,x.f.ax,x.f.az),i.uRectB.value[G].set(x.a0,x.a1,x.c0,x.c1),i.uRectC.value[G].set(x.kind,x.y,0,0)}),W0.length=0;{const{along:x,across:G}=f0.pebbleMat,[Y,ie]=ae(Ce,(x[0]+x[1])/2,(G[0]+G[1])/2);W0.push([Y,ie,(x[1]-x[0])/2,Math.atan2(Ce.az,Ce.ax)]);const[fe,ne]=ae(je,4.85,0);W0.push([fe,ne,.76,Math.atan2(je.az,je.ax)]);const[xe,Me]=ae(Be,4.9,0);W0.push([xe,Me,.8,Math.atan2(Be.az,Be.ax)])}W0.forEach((x,G)=>i.uMatA.value[G].set(x[0],x[1],x[2],x[3]));const u=ca(i),f=new We(new d1(170,170).rotateX(-Math.PI/2),u);f.position.set(-160,0,50),f.receiveShadow=!0,f.name="ground",t.add(f);{const x=new C0,G=[[1,l0,-ye,.12],[f0.level.rampLength,l0,.12,ye],[l0,Oe.a1,-Oe.hw,Oe.hw],[Je.a0,Je.a1+.3,-1.7,Je.hw]],Y=[],ie=[];for(const[xe,Me,De,Re]of G){const Se=Y.length/3;for(const[Te,Fe]of[[xe,De],[Me,De],[Me,Re],[xe,Re]]){const[Q,pe]=ae(Ce,Te,Fe);Y.push(Q,be,pe)}ie.push(Se,Se+2,Se+1,Se,Se+3,Se+2)}if(x.setAttribute("position",new Ye(Y,3)),x.setAttribute("normal",new Ye(Y.map((xe,Me)=>Me%3===1?1:0),3)),x.setAttribute("uv",new Ye(new Array(Y.length/3*2).fill(0),2)),x.setIndex(ie),x.computeVertexNormals(),x.getAttribute("normal").getY(0)<0){for(let xe=0;xe<ie.length;xe+=3)[ie[xe+1],ie[xe+2]]=[ie[xe+2],ie[xe+1]];x.setIndex(ie),x.computeVertexNormals()}const ne=new We(x,u);ne.receiveShadow=!0,t.add(ne)}await r();const h=new Le,g=(x,G,Y,ie,fe,ne,xe=ne)=>{const Me=(De,Re,Se)=>{const[Te,Fe]=ae(x,De,Re);return[Te,Se,Fe]};h.quad(Me(G,ie,ne),Me(G,fe,ne),Me(Y,fe,xe),Me(Y,ie,xe))};g(o0,0,z0,-.77,.02,0,Pe),U0.forEach((x,G)=>g(o0,x,U0[G+1]??z0,.02,.77,Pe*(G+1)/U0.length)),g(o0,z0,39.4,-1.12,1.12,Pe),g(Be,-.9,a0,-Ee,Ee,Pe+.001),g(G0,0,_e.end,-.64,_e.across[0],0,.5),_e.risers.forEach((x,G)=>g(G0,x,_e.risers[G+1]??_e.end,_e.across[0],_e.across[1],.5*(G+1)/_e.risers.length));const v=v0.find(x=>x.id==="miguel-inner");for(let x=1;x<v.pts.length;x++){const[G,Y]=v.pts[x-1],[ie,fe]=v.pts[x],ne=e0([G,Y],[ie-G,fe-Y]);g(ne,-.07,Math.hypot(ie-G,fe-Y)+.07,-1.15,1.15,Pe+5e-4*x)}const _=(x,G)=>{const[Y,ie]=ae(je,-.35,x);if(G)return[Y,Pe+.002,ie];const ne=(-1.5-Ve(Qe,Y,ie)[1])/(je.ax*Qe.cx+je.az*Qe.cz);return[Y+je.ax*ne,Pe,ie+je.az*ne]};h.quad(_(-1.27,!0),_(1.27,!0),_(1.27,!1),_(-1.27,!1));const D=new We(h.build(),u);D.receiveShadow=!0,D.name="cervantes-upper-lane",t.add(D),o(.2,"Raising the walls");const k=Va(n);k.signs.push(...fs),t.add(k.group),t.add(Ta(n,e.foliageDensity)),await r(),o(.45,"Filling the pools");const W=Oa(n);t.add(W.group);const z=Ba(n,k);t.add(z.group),await r();const R=[...W.obstacles,...z.obstacles],P=(x,G)=>{const[Y,ie]=Ve(Ce,x,G);if(Y>=Oe.a1-.34&&Y<=Je.a1&&Math.abs(ie)<Je.hw)return!1;const fe=Y>l0-.55?1.15:ye;let ne=Y>=-1.38&&Y<Oe.a1-.34&&Math.abs(ie)<fe-.22;if(ao(Y,ie,.22)&&(ne=!0),Y>=0&&Y<Oe.a1&&Math.abs(ie)<ye&&!ne)return!1;for(const w of v0){const F=j0(w,x,G);F.d<=w.hw-.05&&F.s>=w.walk[0]&&F.s<=w.walk[1]&&(ne=!0)}if(!ne)for(const w of s0)c0(w,x,G,-.22)&&(ne=!0);!ne&&x>we.x0+.25&&x<we.x1&&G>we.z0+.25&&G<we.z1-.25&&(ne=!0),!ne&&x>-137.65&&x<-119.7&&G>85.8&&G<99.3&&(ne=so(x,G)||x>-137.58+Math.max(0,G-89.43)*.45&&x<-121&&G>86.3&&G<98);const[xe,Me]=Ve(Vt,x,G);xe>=-.56&&xe<4.28&&Math.abs(Me)<.31&&(ne=!0);const[De,Re]=Ve(G0,x,G);if(De>=0&&De<_e.end&&(Re<-.6||Re>_e.across[1])&&Math.abs(Re)<1.4||De>2.4&&De<3.7&&Math.abs(Re)>.61&&Math.abs(Re)<1.4||(ne=is(x,G)??ne,!ne)||G>89&&G<101&&x<-134&&x>-140&&(E0(x,G,uo)||ss(x,G,uo)<.22))return!1;const[Se,Te]=Ve(je,x,G);if(Se>u0-1.39&&Se<u0-.78&&Math.abs(Te)>.8&&Math.abs(Te)<1.8||Se>-.78&&Se<.1&&Math.abs(Te)>.63&&Math.abs(Te)<1.9)return!1;const[Fe,Q]=Ve(He,x,G);if(Fe>-1&&Fe<.4&&Math.abs(Q)>.51&&Math.abs(Q)<3.9)return!1;const[pe,le]=Ve(Be,x,G);if(Math.abs(pe-a0+.15)<.36&&Math.abs(le)>.9&&Math.abs(le)<Ee+.3||pe>p0-.48&&pe<p0+.15&&Math.abs(le)>1.14&&Math.abs(le)<1.94||Ys(x,G,.38)||Bs(x,G,.38))return!1;for(const w of R)if(Math.hypot(x-w.x,G-w.z)<w.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const m=Ra(n,k,e.foliageDensity,(x,G,Y)=>fo(x,G,Y),z.balls);t.add(m.group);for(const x of m.obstacles)R.push(x);await r();const L=[];for(const x of k.lanterns.filter(G=>G.hanging)){const G=new Q1(16761993,1.3,6.5,2);G.position.set(x.x,x.y-.9,x.z),G.castShadow=!1,t.add(G),L.push(G)}const E=[];{const[x,G]=ae(Ce,l0/2,0);E.push([x,G,Ce.ax,Ce.az,l0/2,ye,pt,2.4]);const[Y,ie]=ae(Be,(a0+p0)/2,0),[fe,ne]=ae(je,u0/2,0);E.push([fe,ne,je.ax,je.az,u0/2,1.27,w0,1.5]),E.push([Y,ie,Be.ax,Be.az,(a0-p0)/2,Ee,w0,2.2])}E.forEach((x,G)=>{ve.uCoverA.value[G].set(x[0],x[1],x[2],x[3]),ve.uCoverB.value[G].set(x[4],x[5],x[6],x[7])});const oe=E.map(x=>({cx:x[0],cz:x[1],ax:x[2],az:x[3],halfLen:x[4]+1.2,halfWidth:x[5]+.2,height:x[6]+.2,density:.2}));{const x=Oe.a0,G=Je.a1,[Y,ie]=ae(Ce,(x+G)/2,0);oe.push({cx:Y,cz:ie,ax:Ce.ax,az:Ce.az,halfLen:(G-x)/2,halfWidth:Oe.hw+.2,height:3.6,density:.18})}const U=(x,G)=>{for(const Y of E){const ie=x-Y[0],fe=G-Y[1],ne=ie*Y[2]+fe*Y[3],xe=-ie*Y[3]+fe*Y[2];if(Math.abs(ne)<Y[4]&&Math.abs(xe)<Y[5]+.1)return Math.min(1,(Y[4]-Math.abs(ne))/2)}return 0},se=(x,G)=>{for(const fe of W0){const ne=x-fe[0],xe=G-fe[1],Me=Math.cos(fe[3]),De=Math.sin(fe[3]);if(Math.abs(Me*ne+De*xe)<fe[2]&&Math.abs(-De*ne+Me*xe)<(fe===W0[0]?.6:fe[2]*.86))return"pebble"}const[Y,ie]=Ve(Ce,x,G);if(ao(Y,ie)&&Math.abs(ie)>ye)return"tile";if(Y>0&&Y<1.65&&ie>.12&&ie<ye)return"rubber";for(const fe of s0)if(c0(fe,x,G)&&fe.kind===2)return"glaze";if(so(x,G)||G>85&&x>-139)return"deck";for(const fe of v0)if(j0(fe,x,G).d<fe.hw&&fe.kind===2)return"glaze";return"tile"},$=Ka([{f:Ce,a0:.2,a1:l0,c0:-ye+.05,c1:ye-.05,y0:be+.1,y1:pt-.1,n:1400},{f:Ce,a0:l0,a1:Je.a1,c0:-1.7,c1:Je.hw,y0:be+.1,y1:3.3,n:1600}]);t.add($.group),s.add(t),o(1,"Ready");const ee=[...m.emitters,{x:ro[0],z:ro[1],kind:"pool"},{x:no[0],z:no[1],kind:"pool"}];return{group:t,mats:n,arch:k,walkable:P,groundY:b1,surfaceAt:se,coverAt:U,airs:oe,lights:L,emitters:ee,motes:$}}class $a{constructor(o){V(this,"x",0);V(this,"z",0);V(this,"yaw",0);V(this,"pitch",0);V(this,"eye",1.62);V(this,"y",0);V(this,"vx",0);V(this,"vz",0);V(this,"phase",0);V(this,"crouchT",0);V(this,"yawVel",0);V(this,"dip",0);V(this,"lastGround",0);V(this,"onStep",null);V(this,"speed",0);this.env=o}teleport(o,e,t,n,r){this.x=o,this.z=e,this.yaw=t*Math.PI/180,this.pitch=n*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,e),this.y=r!==void 0?r-this.eye:this.lastGround}update(o,e,t){var z;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(o,.001)*.15;const n=e.crouch?1:0;this.crouchT+=(n-this.crouchT)*Math.min(1,o*8);const r=e.crouch?.75:e.run?2.7:1.4,a=Math.sin(this.yaw),l=-Math.cos(this.yaw),i=Math.cos(this.yaw),c=Math.sin(this.yaw);let u=a*e.move.y+i*e.move.x,f=l*e.move.y+c*e.move.x;const h=Math.hypot(u,f);h>1&&(u/=h,f/=h);const g=u*r,v=f*r,_=h>.01?7:9;this.vx+=(g-this.vx)*Math.min(1,o*_),this.vz+=(v-this.vz)*Math.min(1,o*_);const D=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let R=0;R<D;R++){const P=this.vx*o/D,m=this.vz*o/D,L=this.x+P,E=this.z+m;this.env.walkable(L,E)?(this.x=L,this.z=E):this.env.walkable(L,this.z)?(this.x=L,this.vz*=.5):this.env.walkable(this.x,E)?(this.z=E,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}this.speed=Math.hypot(this.vx,this.vz);const k=this.env.groundY(this.x,this.z);Math.abs(k-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=k,this.y+=(k-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const W=this.phase;this.phase+=this.speed*o*(e.run?2.15:2.6),Math.floor(W/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((z=this.onStep)==null||z.call(this,this.speed))}apply(o,e,t){const n=this.eye-(this.eye-1.05)*this.crouchT,r=e,a=Math.min(1,this.speed/2.7),l=Math.abs(Math.sin(this.phase))*(.022+.03*a)*r*Math.min(1,this.speed/.6),i=Math.sin(this.phase)*.012*r*Math.min(1,this.speed/.6),c=Math.sin(t*1.6)*.004*r,u=Math.cos(this.yaw),f=Math.sin(this.yaw);o.position.set(this.x+u*i,this.y+n+l+c-this.dip*r,this.z+f*i),o.rotation.order="YXZ";const h=J1.clamp(-this.yawVel*.012,-.05,.05)*r+Math.sin(this.phase*.5)*.004*r*a;o.rotation.set(this.pitch+Math.sin(t*.9)*.002*r,-this.yaw,h)}}function a1(s,o,e=!1){const t=Math.floor(s.sampleRate*o),n=s.createBuffer(2,t,s.sampleRate);for(let r=0;r<2;r++){const a=n.getChannelData(r);let l=0,i=0,c=0;for(let u=0;u<t;u++){const f=Math.random()*2-1;e?(l=.99765*l+f*.099,i=.963*i+f*.2965,c=.57*c+f*1.0526,a[u]=(l+i+c+f*.1848)*.18):a[u]=f}}return n}function n1(s,o,e){const t=Math.floor(s.sampleRate*o),n=s.createBuffer(2,t,s.sampleRate);for(let r=0;r<2;r++){const a=n.getChannelData(r);for(let l=0;l<t;l++){const i=l/s.sampleRate;a[l]=(Math.random()*2-1)*Math.pow(1-i/o,3)*.5}for(const l of e){const i=Math.floor((l+r*.0031)*s.sampleRate);i<t&&(a[i]+=.6*(1-l/o))}}return n}class Qa{constructor(o){V(this,"ctx",null);V(this,"master");V(this,"dry");V(this,"wetIn");V(this,"wetOut");V(this,"passageSend");V(this,"courtSend");V(this,"noise");V(this,"pink");V(this,"cicadas",[]);V(this,"pools");V(this,"poolGain");V(this,"poolPanner");V(this,"outside");V(this,"nextSong",0);V(this,"nextVoice",0);V(this,"birds");V(this,"whistle");V(this,"enabled",!0);this.pools=o.filter(e=>e.kind==="pool"),this.birds=o.filter(e=>e.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const e=new o;this.ctx=e,e.resume(),this.noise=a1(e,3),this.pink=a1(e,6,!0);const t=e.createBiquadFilter();t.type="highpass",t.frequency.value=36;const n=e.createDynamicsCompressor();n.threshold.value=-18,n.ratio.value=3,this.master=e.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,e.currentTime,.18),this.master.connect(t).connect(n).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.outside=e.createGain(),this.outside.connect(this.dry),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const r=e.createConvolver();r.buffer=n1(e,.75,[.009,.018,.027,.041,.055]);const a=e.createConvolver();a.buffer=n1(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(r).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(a).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,e=1){const t=this.ctx.createBufferSource();return t.buffer=o,t.loop=!0,t.playbackRate.value=e,t.loopStart=Math.random()*.5,t.start(0,Math.random()*o.duration),t}panner(o,e,t,n=3,r=1.2){const a=this.ctx.createPanner();return a.panningModel="HRTF",a.distanceModel="inverse",a.refDistance=n,a.rolloffFactor=r,a.positionX.value=o,a.positionY.value=e,a.positionZ.value=t,a}beds(){const o=this.ctx;{const n=this.loop(this.pink,1),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.4;const a=o.createGain();a.gain.value=.016;const l=o.createOscillator();l.frequency.value=.07;const i=o.createGain();i.gain.value=.009,l.connect(i).connect(a.gain),l.start(),n.connect(r).connect(a).connect(this.outside)}for(const[n,r,a]of[[-214,8.3,.67],[-75,11.8,.84]]){const l=o.createBiquadFilter();l.type="lowpass",l.frequency.value=750,l.Q.value=-3;const i=o.createGain();i.gain.value=.037;const c=o.createOscillator();c.frequency.value=1/r;const u=o.createGain();u.gain.value=.022,c.connect(u).connect(i.gain);const f=o.createGain();f.gain.value=420,c.connect(f).connect(l.frequency),c.start(),this.loop(this.pink,a).connect(l).connect(i).connect(this.panner(n,0,250,85,.35)).connect(this.outside)}const e=this.birds,t=[];for(const n of e)t.every(r=>Math.hypot(r.x-n.x,r.z-n.z)>12)&&t.push(n);for(const n of t.slice(0,7)){const r=this.loop(this.noise,1),a=o.createBiquadFilter();a.type="bandpass",a.frequency.value=4200+Math.random()*2500,a.Q.value=6;const l=o.createGain();l.gain.value=0;const i=o.createOscillator();i.type="square",i.frequency.value=55+Math.random()*60;const c=o.createGain();c.gain.value=.5,i.connect(c).connect(l.gain),i.start();const u=o.createGain();u.gain.value=0;const f=this.panner(n.x,3.5,n.z,2.5,1.4);r.connect(a).connect(l).connect(u).connect(f),f.connect(this.dry),f.connect(this.wetIn),this.cicadas.push({g:u,p:f,x:n.x,z:n.z})}{const n=this.loop(this.noise,.5),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=600,r.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const a=o.createOscillator();a.frequency.value=.6;const l=o.createGain();l.gain.value=300,a.connect(l).connect(r.frequency),a.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),n.connect(r).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,e){const t=this.ctx,n=this.nextVoice;this.nextVoice=1-n;const r=this.birds.filter(f=>{const h=Math.hypot(o-f.x,e-f.z);return h>5&&h<17}),a=r[Math.floor(Math.random()*r.length)]??this.birds[0];if(!a){this.nextSong=1/0;return}const l=this.panner(a.x,4.4,a.z,8,.65);l.connect(this.outside);const i=.91+Math.random()*.18;let c=t.currentTime+.04;const u=(f,h,g,v,_)=>{const D=t.createOscillator();D.setPeriodicWave(this.whistle);const k=f*(.9+Math.random()*.2);D.frequency.setValueAtTime(h*i,c),D.frequency.exponentialRampToValueAtTime(g*i,c+k*.32),D.frequency.exponentialRampToValueAtTime(v*i,c+k*.86),D.frequency.exponentialRampToValueAtTime(v*i*.92,c+k);const W=t.createGain();W.gain.setValueAtTime(0,c);const z=_*(2+Math.random()*.5);W.gain.linearRampToValueAtTime(z,c+.012),W.gain.exponentialRampToValueAtTime(z*.65,c+k*.62),W.gain.linearRampToValueAtTime(0,c+k),D.connect(W).connect(l),D.start(c),D.stop(c+k),c+=k+.008+Math.random()*.014};if(!n)u(.19,1740,2310,2100,.021),u(.1,2040,1790,1590,.016),c+=.08+Math.random()*.12,u(.13,1470,1690,2590,.019),Math.random()<.7&&u(.15,2610,2490,1780,.014);else{u(.095,2980,3550,2460,.012),c+=.1;const f=3+Math.floor(Math.random()*4);for(let h=0;h<f;h++){const g=3420-h*95;u(.062,g,g*1.15,g*.75,.012-h*.001)}}this.nextSong=c+2.2+Math.random()*4.8}step(o,e,t){if(!this.ctx||!this.enabled)return;const n=this.ctx,r=n.currentTime,a=n.createBufferSource();a.buffer=this.noise;const l=n.createBiquadFilter(),i=n.createBiquadFilter(),c=n.createGain(),u=(t?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);let f=.06;switch(o){case"glaze":l.type="bandpass",l.frequency.value=3200,l.Q.value=1.5,f=.09;break;case"pebble":l.type="bandpass",l.frequency.value=2200,l.Q.value=.6,f=.12;break;case"rubber":l.type="lowpass",l.frequency.value=320,l.Q.value=.7,f=.08;break;case"deck":l.type="bandpass",l.frequency.value=1500,l.Q.value=1,f=.05;break;default:l.type="bandpass",l.frequency.value=2400,l.Q.value=1.1,f=.06}if(i.type="peaking",i.frequency.value=350,i.gain.value=8,c.gain.setValueAtTime(0,r),c.gain.linearRampToValueAtTime(.32*u,r+.004),c.gain.exponentialRampToValueAtTime(.001,r+f),a.playbackRate.value=.94+Math.random()*.12,a.connect(l).connect(i).connect(c),c.connect(this.dry),c.connect(this.wetIn),a.start(r,Math.random()*2,f+.02),o==="pebble")for(let h=1;h<3;h++){const g=n.createBufferSource();g.buffer=this.noise;const v=n.createGain();v.gain.setValueAtTime(0,r+h*.025),v.gain.linearRampToValueAtTime(.12*u,r+h*.025+.003),v.gain.exponentialRampToValueAtTime(.001,r+h*.025+.04),g.connect(l),g.connect(v).connect(this.dry),g.start(r+h*.025,Math.random()*2,.05)}}update(o,e,t,n,r,a){if(!this.ctx)return;const l=this.ctx,i=l.listener,c=l.currentTime;i.positionX&&(i.positionX.setTargetAtTime(o,c,.05),i.positionY.setTargetAtTime(e,c,.05),i.positionZ.setTargetAtTime(t,c,.05),i.forwardX.setTargetAtTime(Math.sin(n),c,.05),i.forwardY.value=0,i.forwardZ.setTargetAtTime(-Math.cos(n),c,.05),i.upX.value=0,i.upY.value=1,i.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*r,c,.3),this.courtSend.gain.setTargetAtTime(.25*(1-r),c,.3),this.cicadas.forEach((h,g)=>{const v=Math.max(0,Math.sin(a*(.09+g*.013)+g*2.1));h.g.gain.setTargetAtTime(.019*v*v*(1-.6*r),c,.5)});let u=1/0,f;for(const h of this.pools){const g=Math.hypot(o-h.x,t-h.z);g<u&&(u=g,f=h)}f&&(this.poolPanner.positionX.value=f.x,this.poolPanner.positionZ.value=f.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-u/14),c,.4),this.outside.gain.setTargetAtTime(1-r*.59,c,.32),this.enabled&&c>=this.nextSong&&this.song(o,t)}}Ws();const qe=s=>document.getElementById(s);function rt(s,o){qe("loader-bar").style.width=Math.round(s*100)+"%",qe("loader-text").textContent=o}function mo(s){const o=qe("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+s+"</p></div>",qe("loader").hidden=!0}const Ja=()=>new Promise(s=>requestAnimationFrame(()=>s())),Gt=bo[0];function en(s,o){if(c0(s0[1],s,o)||c0(s0[2],s,o))return"Calle Elena · covered walkway";if(c0(s0[3],s,o))return"Calle Miguel · covered passage";if(s>-139&&s<-118&&o>85.2)return"Middle pool";if(s>we.x0&&s<we.x1&&o>we.z0&&o<we.z1)return"North pool";let e="",t=9;for(const n of v0){const r=j0(n,s,o).d;r<t&&(t=r,e=n.name)}return e}async function tn(){const s=vs();{const y=new URLSearchParams(location.search);y.get("el")&&(et.el=Number(y.get("el"))),y.get("az")&&(et.az=Number(y.get("az")))}at&&document.body.classList.add("touch"),s.hud||document.body.classList.add("nohud");const o=qe("view"),e=new Uo(s.time?{time:s.time}:{});s.quality?e.value.quality=s.quality:at&&!localStorage.getItem("villacana-pilot-settings-v2")&&(e.value.quality=Uo.defaultQuality(!0)),(s.cam||!s.hud)&&(e.value.flashlight=!1);let t;try{t=new _s(o,()=>e.value)}catch(y){mo("WebGL 2 is required. "+y.message);return}if(!t.caps.webgl2||!t.caps.halfFloat){mo("This browser lacks WebGL 2 with half-float render targets.");return}t.debug=s.debug;const n=t.renderer,r=new wo,a=new es(62,16/9,.05,400);r.add(a),rt(.05,"Lighting the sky");const l=new Vs(n);r.add(l.dome);const i=new ts(16777215,1);i.castShadow=!0,r.add(i,i.target),t.sun=i;const c=new os(16773596,0,22,.42,.55,1.6);c.position.set(.12,-.18,0),c.target.position.set(0,-.3,-4),a.add(c,c.target);let u=Gt.shafts??1;t.viewEV=Gt.ev??0;let f=Io(e.value.time);const h=()=>{f=Io(e.value.time),i.color.copy(f.colour),i.intensity=ve.uSunIntensity.value,t.sunColor.copy(f.colour).multiplyScalar(ve.uSunIntensity.value/7),t.shaftGain=(e.value.time==="golden"?3.45:1)*u,t.flare=e.value.time==="midday"?.5:1,Os(i,f.dir,Y0[e.value.quality].shadowSize),n.shadowMap.needsUpdate=!0,l.refreshEnvironment(r);const y=Math.max(.1,Math.sin(f.sun.elevation*Math.PI/180)),S=ve.uSunIntensity.value*Math.pow(y,.6)*.42*(1+.9*ve.uSkyWarm.value);ve.uGroundBounce.value.setRGB(f.colour.r*.4*S,f.colour.g*.26*S,f.colour.b*.17*S)},g=Y0[e.value.quality];t.setQuality(g);const v=()=>Math.min(window.devicePixelRatio||1,2),_=()=>s.w&&s.h?[s.w,s.h]:[window.innerWidth,window.innerHeight],D=()=>{const[y,S]=_();t.fit(y,S,s.w?1:v()),a.aspect=y/S,a.fov=y<S?78:62,a.updateProjectionMatrix()};D(),h(),rt(.15,"Building Calle Elena"),await Ja();const k=await Za(r,(y,S)=>rt(.15+.7*y,S),g);t.setAirBoxes(k.airs),n.shadowMap.needsUpdate=!0;const W=new $a({walkable:k.walkable,groundY:k.groundY}),z=new Qa(k.emitters);z.setEnabled(e.value.sound);const R=ps(s.cam),P=(y,S=!0)=>{W.teleport(y.x,y.z,y.yaw,y.pitch,y.y);const I=y.time??"golden";S&&(t.viewEV=y.ev??0);const K=y.sunEl??NaN,Z=y.sunAz??NaN,te=S?y.warm??0:ve.uSkyWarm.value,he=!(Object.is(N0.el,K)&&Object.is(N0.az,Z))||te!==ve.uSkyWarm.value;if(ve.uSkyWarm.value=te,S&&(u=y.shafts??1,t.shaftGain=(e.value.time==="golden"?3.45:1)*u,N0.el=K,N0.az=Z),S&&(!s.time&&e.value.time!==I||he)){s.time||(e.value.time=I),h();const ze=document.getElementById("s-time");ze&&(ze.value=I)}if(t.glareWorld=null,t.glareAmt=0,S&&y.glare){W.apply(a,0,0),a.updateMatrixWorld();const Ie=new J(y.glare[0]*2-1,y.glare[1]*2-1,.5).unproject(a).sub(a.position).normalize();t.glareWorld=a.position.clone().addScaledVector(Ie,11),t.glareAmt=y.glare[2]}const ge=qe("compare");ge.src="photos-ref/"+y.photo+".jpg"};P(R??Gt,!!R),W.apply(a,0,0),rt(.92,"Compiling shaders"),await n.compileAsync(r,a),rt(1,"Ready"),qe("loader").hidden=!0;let m=s.autostart||!s.hud?"play":"title",E=!!R&&(!s.hud||s.autostart)&&!s.hud;const oe=new Set,U={move:new h0,run:!1,crouch:!1,lookDX:0,lookDY:0};let se=!1,$=!1;const ee={id:-1,x:0,y:0,cx:0,cy:0},x={id:-1,x:0,y:0};let G=!1,Y=0,ie=0;const fe=.0022,ne=qe("hud"),xe=qe("panel"),Me=qe("title"),De=y=>{const S=qe("toast");S.textContent=y,S.classList.add("show"),clearTimeout(De.h),De.h=window.setTimeout(()=>S.classList.remove("show"),1800)},Re=y=>{m=y,Me.hidden=y!=="title",ne.hidden=y==="title"||!s.hud,xe.hidden=y!=="pause",y!=="play"&&document.pointerLockElement&&document.exitPointerLock()};Re(m);const Se=()=>{m==="play"&&e.value.sound&&z.start()};window.addEventListener("click",Se),window.addEventListener("pointerdown",Se),window.addEventListener("touchend",Se,{passive:!0});const Te=()=>{if(!(at||!s.hud))try{const y=o.requestPointerLock();y&&typeof y.catch=="function"&&y.catch(()=>{})}catch{}};qe("explore").addEventListener("click",()=>{E=!1,Re("play"),Te()});const Fe=()=>Re("pause");qe("title-gear").addEventListener("click",Fe),qe("btn-pause").addEventListener("click",Fe),qe("panel-close").addEventListener("click",()=>Re(Me.hidden||m!=="title"?"play":"title")),qe("btn-resume").addEventListener("click",()=>{Re("play"),Te()}),qe("btn-restart").addEventListener("click",()=>{P(Gt),Re("play"),Te(),De("Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&m==="play"&&!at&&Re("pause")}),o.addEventListener("click",()=>{m==="play"&&!document.pointerLockElement&&Te()}),window.addEventListener("keydown",y=>{var S,I;y.repeat||Se(),oe.add(y.code),y.code==="Escape"&&(m==="pause"?(Re("play"),Te()):m==="play"&&Re("pause")),m==="play"&&(y.code==="KeyF"&&!y.shiftKey&&(e.set("flashlight",!e.value.flashlight),De(e.value.flashlight?"Torch on":"Torch off")),y.code==="KeyF"&&y.shiftKey&&((I=(S=document.documentElement).requestFullscreen)==null||I.call(S)),y.code==="KeyG"&&(e.set("bounce",!e.value.bounce),De(e.value.bounce?"Bounced light on":"Bounced light off")),y.code==="KeyC"&&(se=!se),y.code==="KeyP"&&C())}),window.addEventListener("keyup",y=>oe.delete(y.code)),window.addEventListener("blur",()=>oe.clear()),document.addEventListener("mousemove",y=>{m==="play"&&(document.pointerLockElement===o?(U.lookDX+=y.movementX*fe,U.lookDY+=y.movementY*fe):G&&(U.lookDX+=(y.clientX-Y)*fe*1.4,U.lookDY+=(y.clientY-ie)*fe*1.4,Y=y.clientX,ie=y.clientY))}),o.addEventListener("mousedown",y=>{G=!0,Y=y.clientX,ie=y.clientY}),window.addEventListener("mouseup",()=>G=!1);const Q=qe("stick"),pe=Q.querySelector("i");Q.addEventListener("touchstart",y=>{const S=y.changedTouches[0],I=Q.getBoundingClientRect();ee.id=S.identifier,ee.cx=I.left+I.width/2,ee.cy=I.top+I.height/2,ee.x=(S.clientX-ee.cx)/(I.width/2),ee.y=(S.clientY-ee.cy)/(I.height/2),y.preventDefault()},{passive:!1});const le=y=>{for(const S of Array.from(y.changedTouches))if(S.identifier===ee.id){const I=Q.getBoundingClientRect();let K=(S.clientX-ee.cx)/(I.width/2),Z=(S.clientY-ee.cy)/(I.height/2);const te=Math.hypot(K,Z);te>1&&(K/=te,Z/=te),ee.x=K,ee.y=Z,pe.style.transform="translate("+K*34+"px,"+Z*34+"px)"}else S.identifier===x.id&&(U.lookDX+=(S.clientX-x.x)*.0048,U.lookDY+=(S.clientY-x.y)*.0048,x.x=S.clientX,x.y=S.clientY);y.preventDefault()},w=y=>{for(const S of Array.from(y.changedTouches))S.identifier===ee.id&&(ee.id=-1,ee.x=ee.y=0,pe.style.transform=""),S.identifier===x.id&&(x.id=-1)};o.addEventListener("touchstart",y=>{if(m!=="play")return;const S=y.changedTouches[0];x.id<0&&(x.id=S.identifier,x.x=S.clientX,x.y=S.clientY),y.preventDefault()},{passive:!1}),window.addEventListener("touchmove",le,{passive:!1}),window.addEventListener("touchend",w),window.addEventListener("touchcancel",w),qe("btn-crouch").addEventListener("click",()=>se=!se),qe("btn-run").addEventListener("click",()=>{$=!$,qe("btn-run").classList.toggle("on",$)}),qe("btn-torch").addEventListener("click",()=>e.set("flashlight",!e.value.flashlight));const F=[["exposure",y=>(y>=0?"+":"")+y.toFixed(1)+" EV"],["bodycam",y=>Math.round(y*100)+"%"],["motion",y=>Math.round(y*100)+"%"],["sharpness",y=>Math.round(y*100)+"%"]];for(const[y,S]of F){const I=qe("s-"+y),K=qe("o-"+y);I.value=String(e.value[y]),K.textContent=S(Number(I.value)),I.addEventListener("input",()=>{e.set(y,Number(I.value)),K.textContent=S(Number(I.value))})}const d=qe("s-quality"),p=()=>d.querySelectorAll("button").forEach(y=>y.classList.toggle("on",y.dataset.q===e.value.quality));p(),d.querySelectorAll("button").forEach(y=>y.addEventListener("click",()=>{const S=y.dataset.q;e.set("quality",S),t.setQuality(Y0[S]),D(),h(),p(),De(Y0[S].label)}));const A=qe("s-time");A.value=e.value.time,A.addEventListener("change",()=>{e.set("time",A.value),h()});const b=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[y,S]of b){const I=qe(y);I.checked=!!e.value[S],I.addEventListener("change",()=>e.set(S,I.checked))}e.on((y,S)=>{for(const[I,K]of b)K===S&&(qe(I).checked=!!y[K]);S==="sound"&&(z.setEnabled(y.sound),y.sound&&z.start())});const T=qe("photo-views");for(const y of bo){const S=document.createElement("button");S.innerHTML="<b>"+y.id+"</b>"+y.label,S.title=y.note+" ("+y.photo+")",S.addEventListener("click",()=>{P(y),Re("play"),Te()}),T.appendChild(S)}const q=qe("t-compare");q.addEventListener("change",()=>qe("compare").hidden=!q.checked);const C=()=>{t.render(r,a,{time:performance.now()/1e3,dt:1/60});const y=o.toDataURL("image/jpeg",.92),S=document.createElement("a"),I=new Date,K=Z=>String(Z).padStart(2,"0");S.download="villacana-"+I.getFullYear()+"-"+K(I.getMonth()+1)+"-"+K(I.getDate())+"T"+K(I.getHours())+"-"+K(I.getMinutes())+"-"+K(I.getSeconds())+".jpg",S.href=y,S.click(),De("Still saved")};qe("btn-save").addEventListener("click",C),window.addEventListener("resize",D);let N=performance.now(),B=0,j=0,O=0,re=0,ce="",H=0;const X={camera:a,pipeline:t,scene:r,store:e,world:k,player:W,frames:0,fps:0,openPanel:Fe,goHero:P};window.__pilot=X;const ue=y=>{const S=Math.min(.1,(y-N)/1e3);N=y;const I=y/1e3;ve.uTime.value=I;const K=e.value;if(ve.uBounce.value+=((K.bounce?1:0)-ve.uBounce.value)*Math.min(1,S*6),c.intensity=K.flashlight?14:0,m==="play"&&!E){const Z=te=>oe.has(te)?1:0;U.move.set(Z("KeyD")-Z("KeyA")+ee.x,Z("KeyW")+Z("ArrowUp")-Z("KeyS")-Z("ArrowDown")-ee.y),U.lookDX+=(Z("ArrowRight")-Z("ArrowLeft"))*S*1.8,U.run=oe.has("ShiftLeft")||oe.has("ShiftRight")||$||Math.hypot(ee.x,ee.y)>.95,U.crouch=se,W.update(S,U,K.motion)}else m==="title"&&(U.lookDX=Math.sin(I*.15)*6e-4,U.lookDY=0,U.move.set(0,0),W.update(S,U,K.motion));if(U.lookDX=0,U.lookDY=0,W.apply(a,E?0:K.motion,I),l.follow(a),z.update(a.position.x,a.position.y,a.position.z,W.yaw,k.coverAt(W.x,W.z),I),m==="play"&&s.hud){const Z=en(W.x,W.z);Z!==ce&&(ce=Z,H=I,qe("place").textContent=Z),qe("place").style.opacity=I-H<3.5?"1":"0"}k.motes.group.visible=K.shafts,k.motes.bind(i,t.height/(2*Math.tan(a.fov*Math.PI/360))),t.render(r,a,{time:I,dt:S}),B++,re++,O+=S,O>1&&(j=re/O,re=0,O=0),X.frames=B,X.fps=Math.round(j),requestAnimationFrame(ue)};W.onStep=y=>z.step(k.surfaceAt(W.x,W.z),y,U.crouch),requestAnimationFrame(ue)}tn().catch(s=>mo(String(s&&s.message?s.message:s)));
