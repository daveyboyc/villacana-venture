const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-LekTH-f8.js","./asset-YRGddX_9.js","./paseo-details-DwcozOY6.js","./smooth-path-U-CAPK7D.js","./materials-BcH1rgvs.js","./middle_pool-BHdPqR5h.js","./catalog-935xLQXb.js","./modulepreload-polyfill-B5Qt9EMX.js","./junction_lawns-BcPXuVK7.js"])))=>i.map(i=>d[i]);
var ia=Object.defineProperty;var ca=(o,t,e)=>t in o?ia(o,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[t]=e;var X=(o,t,e)=>ca(o,typeof t!="symbol"?t+"":t,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as la,a as Ne,G as ua,g as Qo,n as Ft,c as t0,d as q0,w as mt,e as Jt,f as yo,m as b0,h as So,i as Lt,j as kt,k as Jo,_ as fa}from"./middle_pool-BHdPqR5h.js";import{V as Dt,C as ge,b as Q,D as ha,R as jo,H as ao,B as Rt,F as Oe,O as da,S as Wo,M as Ie,c as Uo,W as I1,L as R0,d as et,e as Ct,U as Mo,f as pa,g as va,N as ma,h as ga,P as wa,i as xa,j as ba,I as _1,k as ya,l as Sa,m as Ma,n as ka,o as e1,p as za,q as Pa,r as Zt,a as Ta,s as L1,t as Vo,u as F1,v as N1,w as j1,G as Ut,x as Tt,y as T0,E as D0,z as ko,A as A0,J as Da,Q as W1,K as Aa,T as U1,X as _0,Y as Ca,Z as Ea,_ as V1,$ as t1,a0 as qa,a1 as Ra,a2 as Ga,a3 as Ia,a4 as _a,a5 as La,a6 as Fa}from"./asset-YRGddX_9.js";import{c as St,d as Bt,l as o1,a as L0}from"./junction_lawns-BcPXuVK7.js";const pt={axis:la.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},Re={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:Ne.end,stoneFrom:Ne.across[0]}},a1={along:8*Re.ramp.pitch-Re.gate,across:2*Re.ramp.pitch-(Re.ramp.crossPhase+1.5*Re.ramp.pitch)},qe=o=>Number.isInteger(o)?o.toFixed(1):String(o),{axis:n1,apron:lo,lane:uo}=pt,Na=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${n1.along.map(qe)}));
  vec2 d = p - vec2(${n1.origin.map(qe)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${qe(pt.crossing)};
  pitch = apron ? ${qe(lo.pitch)} : ${qe(uo.pitch)};
  edge = (apron ? ${qe(lo.edge)} : ${qe(uo.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${qe(pt.slot)} : ${qe(pt.crossing)}),
              w.y + (apron ? ${qe(lo.crossPhase)} : ${qe(uo.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${qe(pt.slot)}) < ${qe(pt.slotHalfBand)}
      || abs(w.x-${qe(pt.crossing)}) < ${qe(pt.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:s1,ramp:ja,porch:r1}=Re,Wa=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${qe(s1.phase)},0.);
  vec2 landing = (p + vec2(${qe(a1.along)},${qe(a1.across)}))
                  * (${qe(s1.pitch)}/${qe(ja.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${qe(r1.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${qe(r1.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,Ua=`
vec3 brokenStone(vec2 p, float fw, out float rough, out float h) {
  vec2 q = p*vec2(2.5,3.1) + 0.045*vec2(fbm2(p*9.0),fbm2(p*9.0+3.8));
  float d1=9.0,d2=9.0,tone=0.0;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){
    vec2 cell=floor(q)+vec2(float(i),float(j));
    vec2 r=cell+hash22(cell)*0.78+0.11-q;
    float d=dot(r,r);
    if(d<d1){d2=d1;d1=d;tone=hash21(cell+8.0);} else d2=min(d,d2);
  }
  float joint=1.0-smoothstep(0.016,0.045+fw*2.7,sqrt(d2)-sqrt(d1));
  float grain=fbm2(p*8.0)+0.22*vnoise2(p*145.0);
  vec3 c=mix(vec3(0.45,0.335,0.245),vec3(0.77,0.67,0.51),tone)*(0.76+0.39*grain);
  c=mix(c,vec3(0.33,0.30,0.26),joint);
  rough=0.86+0.09*joint;
  h=0.004*grain+tone*0.002-joint*0.006;
  return c;
}
`;function Y0(o){let t=0;for(let e=0;e<o.length;e++){const n=o[e],a=o[(e+1)%o.length];t+=n[0]*a[1]-a[0]*n[1]}return t/2}function Nt(o,t,e){let n=!1;for(let a=0,r=e.length-1;a<e.length;r=a++){const s=e[a][0],u=e[a][1],c=e[r][0],i=e[r][1];u>t!=i>t&&o<(c-s)*(t-u)/(i-u)+s&&(n=!n)}return n}function B1(o,t,e,n,a,r){const s=a-e,u=r-n,c=s*s+u*u;let i=c>0?((o-e)*s+(t-n)*u)/c:0;return i=Math.max(0,Math.min(1,i)),Math.hypot(o-(e+i*s),t-(n+i*u))}function Va(o,t,e){let n=1/0;for(let a=0;a+1<e.length;a++)n=Math.min(n,B1(o,t,e[a][0],e[a][1],e[a+1][0],e[a+1][1]));return n}function Ba(o){let t=1/0,e=1/0,n=-1/0,a=-1/0;for(const r of o)t=Math.min(t,r[0]),e=Math.min(e,r[1]),n=Math.max(n,r[0]),a=Math.max(a,r[1]);return[t,e,n,a]}function tt(o,t){const e=Math.hypot(t[0],t[1]),n=t[0]/e,a=t[1]/e;return{ox:o[0],oz:o[1],ax:n,az:a,cx:-a,cz:n}}function Ue(o,t,e){const n=t-o.ox,a=e-o.oz;return[n*o.ax+a*o.az,n*o.cx+a*o.cz]}function oe(o,t,e){return[o.ox+o.ax*t+o.cx*e,o.oz+o.az*t+o.cz*e]}const ot=tt([...Re.origin],[...Re.along]),Je=Re.end,y0=[0,10,18,20.78,22.212226,23.61,29.5,Je],ut=o=>-.88552083*Math.max(0,(o-29.5)/(Je-29.5)),Oa=(o,t=0)=>oe(ot,o,t+ut(o)),fo=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(Re.gate-Re.ramp.end)/13.2];function We(o){const t=Math.max(1,y0.findIndex(e=>e>=o));return fo[t-1]+(fo[t]-fo[t-1])*(o-y0[t-1])/(y0[t]-y0[t-1])}function O1(o,t){const[e,n]=Ue(ot,o,t);return[e,n-ut(e)]}function Ha(o,t){const[e,n]=O1(o,t);if(Math.abs(e-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(e>=-1e-7&&e<=Je&&Math.abs(n)<=1)return We(e)}function $a(o,t){const[e,n]=O1(o,t);if(!(e<-.5||e>Je||Math.abs(n)>1.5))return Math.abs(e-22.212226)<.77&&n<-.74?!0:e>=-1e-7&&Math.abs(n)<(e>Je-.45?.61:.77)}const Ya=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([o,t,e,n])=>[[o,e],[t,e],[t,n],[o,n]].map(([a,r])=>oe(ot,a,r)));function Xa(o,t){const[e,n]=Ue(ot,o,t);return e>11&&e<34.6&&n>-4.2&&n<5.4}const Ka=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([o,t,e,n,a])=>{const[r,s]=Oa(Number(t));return{id:"W2-"+o,label:String(a),photo:"IMG_"+o,x:r,z:s,yaw:Number(e),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),Za=[{s:11.45,c:-2.34,y:2.29,nx:-ot.ax,nz:-ot.az},{s:26.68,c:1.04,y:2.03,nx:-ot.cx,nz:-ot.cz}].map(({s:o,c:t,y:e,nx:n,nz:a})=>{const[r,s]=oe(ot,o,t);return{x:r,y:e,z:s,nx:n,nz:a,w:.69,text:"CALLE EVA"}}),S0={x0:-186,x1:-117,z0:10,z1:126},Qa={x0:-250,x1:-100,z0:-20,z1:140},Ja=36.4552,en=-5.05,zo=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},...Ka];function tn(o){if(!o)return null;const t=o.toUpperCase();return zo.find(e=>e.id===t)??null}const o0={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},F0={grain:.019,halo:.032,fringe:0,distort:.103},i1={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function on(){const o=new URLSearchParams(location.search),t=o.get("q"),e=o.get("t"),n=a=>{const r=o.get(a);return r?Number(r):null};return{cam:o.get("cam"),hud:o.get("hud")!=="0",quality:t&&t in o0?t:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:o.get("autostart")==="1"||o.has("cam"),w:n("w"),h:n("h"),debug:o.get("debug")}}const w0=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function N0(){const o=new ha(new Uint16Array(4),1,1,1);return o.format=jo,o.type=ao,o.needsUpdate=!0,o}const be={uTime:{value:0},uSunDir:{value:new Q(0,1,0)},uSunColor:{value:new ge(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new ge(.8,.6,.4)},uSkyZenith:{value:new ge(.1,.2,.4)},uSkyMid:{value:new ge(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new ge(1,.5,.2)},uSkyGround:{value:new ge(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:N0()},uProbeB:{value:N0()},uProbeC:{value:N0()},uProbeD:{value:N0()},uProbeOrigin:{value:new Q(0,0,0)},uProbeSize:{value:new Q(1,1,1)},uProbeOn:{value:0},uPcss:{value:new Dt(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new Dt(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new Dt(0,0,-100,1))},uGroundBounce:{value:new ge(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new Dt(0,0,0,0))},uSkyWarm:{value:0}},Bo=new Rt;Bo.setAttribute("position",new Oe([-1,-1,0,3,-1,0,-1,3,0],3));Bo.setAttribute("uv",new Oe([0,0,2,0,0,2],2));const an="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",G0=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,nn=new da(-1,1,1,-1,0,1),H1=new Wo,Oo=new Ie(Bo,void 0);Oo.frustumCulled=!1;H1.add(Oo);function Et(o,t,e={}){return new Uo({vertexShader:an,fragmentShader:o,uniforms:t,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function qt(o,t,e){Oo.material=t,o.setRenderTarget(e),o.render(H1,nn)}function _t(o,t,e={}){return new I1(Math.max(1,Math.floor(o)),Math.max(1,Math.floor(t)),{type:ao,format:jo,minFilter:R0,magFilter:R0,depthBuffer:!1,generateMipmaps:!1,...e})}const sn=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${G0}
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
}`,rn=`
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
}`;class cn{constructor(t,e){X(this,"rt");X(this,"tmp");X(this,"gtao");X(this,"blur");X(this,"frame",0);this.rt=_t(t,e,{type:Mo}),this.tmp=_t(t,e,{type:Mo}),this.gtao=Et(sn,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Ct},uProj:{value:new Ct},uRes:{value:new et(t,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Et(rn,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new et(1/t,1/e)},uProjInv:{value:new Ct}})}resize(t,e){this.rt.setSize(t,e),this.tmp.setSize(t,e),this.gtao.uniforms.uRes.value.set(t,e),this.blur.uniforms.uTexel.value.set(1/t,1/e)}render(t,e,n,a){const r=this.gtao.uniforms;r.tDepth.value=n,r.tG.value=a,r.uProjInv.value.copy(e.projectionMatrixInverse),r.uProj.value.copy(e.projectionMatrix),r.uFrame.value=this.frame++%16,qt(t,this.gtao,this.tmp);const s=this.blur.uniforms;s.tAO.value=this.tmp.texture,s.tDepth.value=n,s.uProjInv.value.copy(e.projectionMatrixInverse),qt(t,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const ln=`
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
}`,un=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class fn{constructor(t,e){X(this,"down",[]);X(this,"up",[]);X(this,"downMat");X(this,"upMat");X(this,"levels",5);this.downMat=Et(ln,{tSrc:{value:null},uTexel:{value:new et},uClamp:{value:40}}),this.upMat=Et(un,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new et},uMix:{value:.9}}),this.build(t,e)}build(t,e){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const a=Math.pow(2,n+1);this.down.push(_t(t/a,e/a)),this.up.push(_t(t/a,e/a))}}resize(t,e){this.build(t,e)}get output(){return this.up[0].texture}render(t,e,n,a){let r=e,s=n,u=a;for(let f=0;f<this.levels;f++)this.downMat.uniforms.tSrc.value=r,this.downMat.uniforms.uTexel.value.set(1/s,1/u),qt(t,this.downMat,this.down[f]),r=this.down[f].texture,s=this.down[f].width,u=this.down[f].height;let c=this.down[this.levels-1].texture,i=this.down[this.levels-1].width,l=this.down[this.levels-1].height;for(let f=this.levels-1;f>=0;f--)this.upMat.uniforms.tLow.value=c,this.upMat.uniforms.tHigh.value=this.down[f].texture,this.upMat.uniforms.uTexel.value.set(1/i,1/l),this.upMat.uniforms.uMix.value=f===this.levels-1?0:.85,qt(t,this.upMat,this.up[f]),c=this.up[f].texture,i=this.up[f].width,l=this.up[f].height}dispose(){for(const t of[...this.down,...this.up])t.dispose()}}const hn=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${G0}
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
}`,dn=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${G0}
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
}`,pn=`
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
}`;class vn{constructor(t,e){X(this,"merged");X(this,"ldr");X(this,"fxaa");X(this,"merge");X(this,"comp");this.merged=_t(t,e,{generateMipmaps:!0,minFilter:pa}),this.ldr=_t(t,e,{type:Mo}),this.fxaa=Et(pn,{tSrc:{value:null},uRes:{value:new et(t,e)}}),this.merge=Et(hn,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new et(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new Dt(0,0,0,0)},uGRes:{value:new et(t,e)}}),this.comp=Et(dn,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new et(t,e)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:F0.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:F0.halo},uFringe:{value:F0.fringe},uDistort:{value:F0.distort},uAutoExp:{value:1},uSunUV:{value:new Q},uSunCol:{value:new ge},uFlare:{value:1},uGlare:{value:new Q},uWarm:be.uSkyWarm})}resize(t,e){this.merged.setSize(t,e),this.ldr.setSize(t,e),this.comp.uniforms.uRes.value.set(t,e),this.fxaa.uniforms.uRes.value.set(t,e),this.merge.uniforms.uGRes.value.set(t,e)}setHaze(t,e,n,a){this.merge.uniforms.uHazeCol.value.set(t,e,n,a)}mergeInputs(t,e,n,a,r,s,u,c,i){const l=this.merge.uniforms;l.tDepth.value=u??null,c&&(l.uNear.value=c.near,l.uFar.value=c.far),i&&l.uShaftRes.value.copy(i),l.tColor.value=e,l.tG.value=n,l.tAO.value=a,l.tShaft.value=r,l.tSSR.value=s,l.uAO.value=a?1:0,l.uShaft.value=r?1:0,l.uSSR.value=s?1:0,qt(t,this.merge,this.merged)}finish(t,e,n,a,r){const s=this.comp.uniforms;s.uSunUV.value.copy(r.sunUV),s.uSunCol.value.copy(r.sunCol),s.uFlare.value=r.flare,r.glare?s.uGlare.value.copy(r.glare):s.uGlare.value.set(0,0,0),s.tHdr.value=e,s.tBloom.value=n,s.tExp.value=a,s.tG.value=r.gbuf,s.uEV.value=r.ev,s.uBodycam.value=r.bodycam,s.uSharp.value=r.sharp,s.uGrain.value=r.grain,s.uTime.value=r.time,s.uTone.value=r.tone,s.uAutoExp.value=r.auto?1:0,qt(t,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,qt(t,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const mn=`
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
}`;class gn{constructor(){X(this,"a",_t(1,1));X(this,"b",_t(1,1));X(this,"mat");X(this,"first",1);this.mat=Et(mn,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new et(1,1)}})}get texture(){return this.a.texture}render(t,e,n,a,r,s){const u=this.mat.uniforms;u.tColor.value=e,u.tG.value=s,u.tPrev.value=this.a.texture,u.uDt.value=Math.min(r,.1),u.uFirst.value=this.first,u.uSize.value.set(n,a),this.first=0,qt(t,this.mat,this.b);const c=this.a;this.a=this.b,this.b=c}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const wn=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[4]; uniform vec4 uAirB[4]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${G0}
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
}`;class xn{constructor(t,e,n,a){X(this,"rt");X(this,"mat");X(this,"frame",0);X(this,"invVP",new Ct);this.rt=_t(t,e);const r=[0,1,2,3].map(()=>new Dt),s=[0,1,2,3].map(()=>new Dt);a.slice(0,4).forEach((u,c)=>{r[c].set(u.cx,u.cz,u.halfLen,u.halfWidth),s[c].set(u.ax,u.az,u.density,u.height)}),this.mat=Et(wn,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Ct},uCam:{value:new Q},uSunDir:{value:new Q},uSunColor:{value:new ge},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:r},uAirB:{value:s}},{STEPS:String(n)})}setSteps(t){this.mat.defines.STEPS=String(t),this.mat.needsUpdate=!0}resize(t,e){this.rt.setSize(t,e)}render(t,e,n,a,r,s){const u=a.shadow.map;if(!u)return!1;const c=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),c.tDepth.value=n,c.tShadow.value=u.texture,c.uShadowMat.value.copy(a.shadow.matrix),c.uCam.value.copy(e.position),c.uSunDir.value.copy(a.position).sub(a.target.position).normalize(),c.uSunColor.value.copy(r),c.uFrame.value=this.frame++%32,c.uTime.value=performance.now()/1e3,c.uNear.value=e.near,c.uFar.value=e.far,c.uGain.value=s,c.uBias.value=Math.abs(a.shadow.bias)*1.5+2e-4,qt(t,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const bn=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${G0}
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
}`;class yn{constructor(t,e,n){X(this,"rt");X(this,"mat");X(this,"frame",0);this.rt=_t(t,e),this.mat=Et(bn,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Ct},uProjInv:{value:new Ct},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(t,e){this.rt.setSize(t,e)}render(t,e,n,a,r){const s=this.mat.uniforms;s.tColor.value=n,s.tDepth.value=a,s.tG.value=r,s.uProj.value.copy(e.projectionMatrix),s.uProjInv.value.copy(e.projectionMatrixInverse),s.uFrame.value=this.frame++%16,qt(t,this.mat,this.rt)}dispose(){this.rt.dispose()}}const Sn=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class Mn{constructor(t,e){X(this,"renderer");X(this,"sceneRT");X(this,"width",2);X(this,"height",2);X(this,"preset",o0.balanced);X(this,"caps");X(this,"ao",null);X(this,"shafts",null);X(this,"ssr",null);X(this,"bloom");X(this,"exposure",new gn);X(this,"comp");X(this,"debugMat",Et(Sn,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));X(this,"airs",[]);X(this,"sun",null);X(this,"sunColor",new ge(1,1,1));X(this,"shaftGain",1);X(this,"flare",1);X(this,"glareWorld",null);X(this,"glareAmt",0);X(this,"glareV",new Q);X(this,"hazeDensity",.03);X(this,"hazeScale",1.1);X(this,"preRender",[]);X(this,"debug",null);X(this,"fixedExposure",null);X(this,"viewEV",0);X(this,"sunUV",new Q);X(this,"sunTmp",new Q);X(this,"camera",null);X(this,"shaftResV",new et(1,1));this.settings=e;const n=new va({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=ma,n.outputColorSpace=ga,n.shadowMap.enabled=!0,n.shadowMap.type=wa,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const a=n.getContext(),r=typeof WebGL2RenderingContext<"u"&&a instanceof WebGL2RenderingContext;this.caps={webgl2:r,halfFloat:!!a.getExtension("EXT_color_buffer_half_float")||!!a.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:r?a.getParameter(a.MAX_SAMPLES):0}}setMergeHaze(){const t=be.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,t>0?this.hazeDensity*t:0)}setQuality(t){this.preset=t,this.build()}fit(t,e,n,a=1){let r=t*n,s=e*n;const u=this.preset.maxPixels,c=Math.min(1,Math.sqrt(u/(r*s)))*a;r=Math.max(2,Math.round(r*c)),s=Math.max(2,Math.round(s*c)),!(r===this.width&&s===this.height&&this.sceneRT)&&(this.width=r,this.height=s,this.renderer.setPixelRatio(1),this.renderer.setSize(r,s,!1),this.build())}build(){var i,l,f,h;const t=this.width,e=this.height,n=this.preset,a=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=a,(i=this.sceneRT)==null||i.dispose();const r=new xa(t,e);r.type=ba,this.sceneRT=new I1(t,e,{type:ao,format:jo,count:2,samples:a,minFilter:R0,magFilter:R0,depthBuffer:!0,depthTexture:r,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const s=v=>[Math.max(2,Math.round(t*v)),Math.max(2,Math.round(e*v))];if((l=this.ao)==null||l.dispose(),this.ao=null,n.gtao!=="off"){const[v,d]=s(n.gtao==="half"?.5:1);this.ao=new cn(v,d)}(f=this.shafts)==null||f.dispose();const[u,c]=s(n.rayScale);if(this.shafts=new xn(u,c,n.steps,this.airs),(h=this.ssr)==null||h.dispose(),this.ssr=null,n.ssr!=="off"){const[v,d]=s(n.ssr==="half"?.5:1);this.ssr=new yn(v,d,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(t,e):this.bloom=new fn(t,e),this.comp?this.comp.resize(t,e):this.comp=new vn(t,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(t){this.airs=t,this.sceneRT&&this.build()}render(t,e,n){const a=this.renderer,r=this.settings();for(const h of this.preRender)h(a,t,e);this.camera=e,be.uExpTex.value=this.exposure.texture,a.setRenderTarget(this.sceneRT),a.setClearColor(0,1),a.clear(!0,!0,!0),a.render(t,e);const s=this.sceneRT.depthTexture,u=this.sceneRT.textures[0],c=this.sceneRT.textures[1];let i=null;this.ao&&r.ao&&(this.ao.render(a,e,s,c),i=this.ao.rt.texture);let l=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(a,e,s,this.sun,this.sunColor,this.shaftGain)&&(l=this.shafts.rt.texture);let f=null;this.ssr&&r.reflections&&(this.ssr.render(a,e,u,s,c),f=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(a,u,c,i,l,f,s,e,this.shaftRes()),this.finishFrom(this.comp.merged.texture,n,r),a.setRenderTarget(null)}finishFrom(t,e,n){const a=this.renderer;if(this.bloom.render(a,t,this.width,this.height),this.exposure.render(a,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const r=this.debugMat.uniforms;let s=t;r.uMode.value=0,this.debug==="ao"&&this.ao?(s=this.ao.rt.texture,r.uMode.value=0):this.debug==="shafts"&&this.shafts?(s=this.shafts.rt.texture,r.uMode.value=2,r.uScale.value=1):this.debug==="g"?(s=this.sceneRT.textures[1],r.uMode.value=2,r.uScale.value=1):this.debug==="depth"?(s=this.sceneRT.depthTexture,r.uMode.value=1):this.debug==="ssr"&&this.ssr?(s=this.ssr.rt.texture,r.uMode.value=2):this.debug==="bloom"?(s=this.bloom.output,r.uMode.value=2,r.uScale.value=1):this.debug==="hdr"&&(s=this.sceneRT.textures[0],r.uMode.value=2,r.uScale.value=.3),r.tSrc.value=s,qt(a,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const r=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),s=r.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new Q(0,0,-1).applyQuaternion(this.camera.quaternion).dot(r)>0&&Math.abs(s.x)<.98&&Math.abs(s.y)<.98&&this.sunUV.set(s.x*.5+.5,s.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const r=this.glareWorld.clone().project(this.camera),s=this.glareWorld.clone().sub(this.camera.position),u=new Q(0,0,-1).applyQuaternion(this.camera.quaternion);s.dot(u)>0&&Math.abs(r.x)<.95&&Math.abs(r.y)<.95&&this.glareV.set(r.x*.5+.5,r.y*.5+.5,this.glareAmt)}this.comp.finish(a,t,this.bloom.output,this.exposure.texture,{glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:e.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(t,e){const n=this.renderer,a=this.settings();for(const f of this.preRender)f(n,t,e);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(t,e);const r=this.sceneRT.depthTexture,s=this.sceneRT.textures[0],u=this.sceneRT.textures[1];let c=null;this.ao&&a.ao&&(this.ao.render(n,e,r,u),c=this.ao.rt.texture);let i=null;this.shafts&&a.shafts&&this.sun&&this.shafts.render(n,e,r,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let l=null;return this.ssr&&a.reflections&&(this.ssr.render(n,e,s,r,u),l=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,s,u,c,i,l,r,e,this.shaftRes()),this.comp.merged.texture}}const It=Math.PI/180;function kn(o,t,e){const a=o.getTime()/864e5+24405875e-1-2451545,r=(280.46+.9856474*a)%360,s=(357.528+.9856003*a)%360*It,u=(r+1.915*Math.sin(s)+.02*Math.sin(2*s))*It,c=(23.439-4e-7*a)*It,i=Math.asin(Math.sin(c)*Math.sin(u)),l=Math.atan2(Math.cos(c)*Math.sin(u),Math.cos(u)),h=((280.46061837+360.98564736629*a)%360+e)*It-l,v=t*It,d=Math.sin(v)*Math.sin(i)+Math.cos(v)*Math.cos(i)*Math.cos(h),p=Math.asin(d),m=Math.atan2(Math.sin(h),Math.cos(h)*Math.sin(v)-Math.tan(i)*Math.cos(v))+Math.PI;return{elevation:p/It,azimuth:(m/It%360+360)%360}}function zn(o){const t=o.elevation*It,e=o.azimuth*It;return[Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t)]}function Pn(o){const t=Math.max(o,1.5),e=1/(Math.sin(t*It)+.15*Math.pow(t+3.885,-1.253)),a=[.115,.17,.27].map(s=>Math.exp(-s*e)),r=Math.max(...a);return[a[0]/r,a[1]/r,a[2]/r]}const Tn={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},u0={el:NaN,az:NaN},Ht={el:NaN,az:NaN};function c1(o){const t=Tn[o],e=kn(new Date(t.when),Ja,en);t.el!==void 0&&t.az!==void 0&&(e.elevation=t.el,e.azimuth=t.az),o==="golden"&&Number.isFinite(Ht.el)&&Number.isFinite(Ht.az)&&(e.elevation=Ht.el,e.azimuth=Ht.az),Number.isFinite(u0.el)&&(e.elevation=u0.el),Number.isFinite(u0.az)&&(e.azimuth=u0.az);const n=zn(e),a=new Q(n[0],n[1],n[2]).normalize(),r=Pn(o==="golden"?Math.min(e.elevation,be.uSkyWarm.value>0?5.5:8.5):e.elevation),s=new ge(r[0],r[1],r[2]);return be.uSunDir.value.copy(a),be.uSunColor.value.copy(s),be.uSunIntensity.value=t.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),be.uSkyHorizon.value.setRGB(...t.horizon),be.uSkyMid.value.setRGB(...t.mid),be.uSkyZenith.value.setRGB(...t.zenith),be.uSkyGlow.value.setRGB(...t.glow),be.uSkyGround.value.setRGB(...t.ground),{preset:o,sun:e,dir:a,colour:s}}const Dn=`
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
}`,An=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,l1=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${Dn}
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
}`;function u1(o,t){const e={};o?e.MRT="1":e.ENVCOOL="1",t&&(e.DISC="1",e.MOUNTAINS="1");const n=o?l1:l1.replace("layout(location = 1) out highp vec4 gNormal;","");return new Uo({vertexShader:An,fragmentShader:n,defines:e,uniforms:{uSunDir:be.uSunDir,uSunColor:be.uSunColor,uSkyHorizon:be.uSkyHorizon,uSkyMid:be.uSkyMid,uSkyGain:o?be.uSkyGain:{value:1},uExpTex:be.uExpTex,uSkyZenith:be.uSkyZenith,uSkyGlow:be.uSkyGlow,uSkyGround:be.uSkyGround,uSkyWarm:be.uSkyWarm,uDisc:{value:60}},side:ka,depthWrite:!1,depthTest:!1,toneMapped:!1})}class Cn{constructor(t){X(this,"dome");X(this,"cubeRT");X(this,"cubeCam");X(this,"capScene",new Wo);X(this,"pmrem");X(this,"envRT",null);this.renderer=t;const e=new _1(1,3);this.dome=new Ie(e,u1(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new Ie(e,u1(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new ya(128,{type:ao,generateMipmaps:!1}),this.cubeCam=new Sa(.1,10,this.cubeRT),this.pmrem=new Ma(t)}refreshEnvironment(t){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,t.environment=e.texture}follow(t){this.dome.position.copy(t.position),this.dome.scale.setScalar(100)}}function En(){const o=e1.shadowmap_pars_fragment;if(o.includes("PILOT_PCSS"))return;const t=`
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
float getShadowOrig(`;e1.shadowmap_pars_fragment=o.replace("float getShadow(",t)}function qn(o,t,e,n){const a=n??S0,r=n??Qa,s=new Q((a.x0+a.x1)/2,2,(a.z0+a.z1)/2);o.target.position.copy(s),o.target.updateMatrixWorld();const u=s.clone().addScaledVector(t,200);o.position.copy(u),o.updateMatrixWorld();const c=o.shadow.camera;c.position.copy(u),c.lookAt(s),c.updateMatrixWorld(!0);const i=c.matrixWorldInverse.copy(c.matrixWorld).invert(),l=[a.x0-3,a.x1+3],f=[a.z0-3,a.z1+3];let h=1/0,v=-1/0,d=1/0,p=-1/0;const m=new Q;for(const V of l)for(const W of f)for(const Z of[n?-4:-.5,8])m.set(V,Z,W).applyMatrix4(i),h=Math.min(h,m.x),v=Math.max(v,m.x),d=Math.min(d,m.y),p=Math.max(p,m.y);let g=1/0,M=-1/0;for(const V of[r.x0,r.x1])for(const W of[r.z0,r.z1])for(const Z of[n?-4:-1,14])m.set(V,Z,W).applyMatrix4(i),g=Math.min(g,-m.z),M=Math.max(M,-m.z);c.left=h,c.right=v,c.bottom=d,c.top=p,c.near=Math.max(.5,g-5),c.far=M+5,c.updateProjectionMatrix();const y=v-h,k=p-d,P=e/Math.max(y,k),x=Math.min(e,Math.max(256,Math.ceil(y*P/64)*64)),D=Math.min(e,Math.max(256,Math.ceil(k*P/64)*64));o.shadow.mapSize.set(x,D),o.shadow.map&&(o.shadow.map.dispose(),o.shadow.map=null);const R=c.far-c.near,se=Math.max(y,k)/e;return o.shadow.bias=-.05/R,o.shadow.normalBias=se*2.6,o.shadow.radius=1,be.uPcss.value.set(R,se,2*Math.tan(.265*Math.PI/180),14),{range:R,texelM:se}}const f1="villacana-pilot-settings-v2";class h1{constructor(t={}){X(this,"value");X(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(f1)??"{}")}catch{}this.value={...i1,...e,...t},this.value.quality in o0||(this.value.quality=i1.quality)}set(t,e){if(this.value[t]!==e){this.value[t]=e;try{localStorage.setItem(f1,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,t)}}on(t){this.listeners.push(t)}static defaultQuality(t){return t?"performance":"balanced"}}const a0=tt(pt.axis.origin,pt.axis.along),s0=(o,t)=>Ue(a0,o,t),M0=(o,t)=>oe(a0,o,t),$1=30,Rn=tt(St.foot,[St.toward[0]-St.foot[0],St.toward[1]-St.foot[1]]),Y1=o=>oe(Rn,$1,-o),no=s0(...Y1(0))[0],d0=[[2,.85],[6.4,.95],[pt.slot,.57],[pt.crossing,.57],[no,.6]];function f0(o){for(let t=1;t<d0.length;t++){const[e,n]=d0[t-1],[a,r]=d0[t];if(o<=a)return n+(r-n)*Math.max(0,(o-e)/(a-e))}return .6}function Gn(o,t){const[e,n]=s0(o,t);return e>=2&&e<no&&Math.abs(n)<1.15?f0(e):void 0}function In(o,t){const[e,n]=s0(o,t);return e>=2.2&&e<no+.35&&Math.abs(n)<(e<=11.45?.78:.69)}function Po(o,t){const[e,n]=s0(o,t);return e<25.6&&Math.abs(n)<2.3}function _n(o,t){const[e,n]=s0(o,t);return e>14&&e<25.7&&n>0&&n<2.25}function Ln(o,t){const[e,n]=s0(o,t);return n>0&&n<1.25&&(Math.abs(e-17.48)<.93&&n>.67||Math.abs(e-22.83)<.86&&n>.54)}function To(o){const t=o.map(e=>e.length);return()=>o.forEach((e,n)=>{e.length=t[n]})}const $t={x:-170.47,z:63.99,turn:-45,soil:.6},Fn=`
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
`,Nn=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,jn=`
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
`;function je(o){const t={color:16777215,roughness:1,metalness:0,...o.params??{}},e=o.physical?new za({...t,clearcoat:1}):new Pa(t);return e.shadowSide=Zt,e.onBeforeCompile=n=>{if(n.uniforms.uTime=be.uTime,n.uniforms.uWind=be.uWind,n.uniforms.uSunDir=be.uSunDir,n.uniforms.uSunColor=be.uSunColor,n.uniforms.uBounce=be.uBounce,n.uniforms.uProbeOn=be.uProbeOn,n.uniforms.uProbeA=be.uProbeA,n.uniforms.uProbeB=be.uProbeB,n.uniforms.uProbeC=be.uProbeC,n.uniforms.uProbeD=be.uProbeD,n.uniforms.uProbeOrigin=be.uProbeOrigin,n.uniforms.uProbeSize=be.uProbeSize,n.uniforms.uPcss=be.uPcss,n.uniforms.uFlash=be.uFlash,n.uniforms.uCoverA=be.uCoverA,n.uniforms.uCoverB=be.uCoverB,n.uniforms.uGroundBounce=be.uGroundBounce,n.uniforms.uSkyWarm=be.uSkyWarm,o.uniforms)for(const r of Object.keys(o.uniforms))n.uniforms[r]=o.uniforms[r];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${Nn}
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
 #endif`);let a=n.fragmentShader;a=a.replace("#include <common>",`#include <common>
${Fn}
${o.surface}`),a=a.replace("#include <map_fragment>",`PS ps = pilotSurface(vPWorld, vPUv, normalize(vPNormal));
       #ifdef USE_MAP
         { vec4 mc = texture2D(map, vMapUv); ps.albedo = mix(ps.albedo, mc.rgb, mc.a); }
       #endif
       diffuseColor.rgb = ps.albedo; diffuseColor.a *= ps.alpha;
       ${o.alphaTest?`if (diffuseColor.a < ${o.alphaTest.toFixed(3)}) discard;`:""}`),a=a.replace("#include <roughnessmap_fragment>","float roughnessFactor = ps.rough;"),a=a.replace("#include <metalnessmap_fragment>","float metalnessFactor = ps.metal;"),a=a.replace("#include <normal_fragment_maps>","normal = pilotBump( normal, ps.height, ps.bump );"),a=a.replace("#include <emissivemap_fragment>","totalEmissiveRadiance += ps.emissive;"),a=a.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      { vec3 dn = dFdx(normal); vec3 dm = dFdy(normal); float var = 0.25 * (dot(dn, dn) + dot(dm, dm));
        material.roughness = clamp(sqrt(material.roughness * material.roughness + min(2.0 * var, 0.18)), 0.04, 1.0); }
      #ifdef USE_CLEARCOAT
        { vec3 dn2 = dFdx(normal); vec3 dm2 = dFdy(normal); float var2 = 0.25 * (dot(dn2, dn2) + dot(dm2, dm2));
          float nv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
          float cr = ps.ccRough + 0.08 * pow(1.0 - nv, 4.0);
          material.clearcoat = ps.clear; material.clearcoatRoughness = clamp(sqrt(cr * cr + min(3.0 * var2, 0.25)), 0.03, 1.0); }
      #endif`),a=a.replace("#include <lights_fragment_maps>",jn),a=a.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${o.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${o.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),a=a.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${o.translucency||o.key==="foliagecore"?" + 2.0":""}, ${o.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=a},e.customProgramCacheKey=()=>o.key,e}async function Wn(){const{scene:o}=await new ua().loadAsync(Ta("/models/plants/banana.glb"));return o.name="miguel-banana-1",o.position.set($t.x,$t.soil-.012,$t.z),o.rotation.y=$t.turn*Math.PI/180,o.traverse(t=>{var a;if(!(t instanceof Ie))return;const e=t.material,n=e.name==="banana-leaf";t.material=je({key:e.name,params:{side:Zt,map:e.map,alphaTest:e.alphaTest},translucency:n,alphaTest:e.alphaTest,uniforms:{uAtlas:{value:e.map},uGlow:{value:e.emissiveMap??e.map}},surface:`
uniform sampler2D uAtlas;
uniform sampler2D uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  vec4 texel=texture2D(uAtlas,uv);
  s.alpha=texel.a;
  s.emissive=texture2D(uGlow,uv).rgb*${(e.emissive.r*8).toFixed(3)};
  s.trans=${n?"0.6":"0.0"};
  s.rough=0.62;
  return s;
}`}),t.castShadow=t.receiveShadow=!0,(a=e.normalMap)==null||a.dispose(),t.material.addEventListener("dispose",()=>{var r;return(r=e.emissiveMap)==null?void 0:r.dispose()}),e.dispose()}),o}function k0(o,t,e,n){const a=t.map(([r,s,u])=>[r,n??s-e,u]);if(a.some((r,s)=>!(r[1]<t[s][1])))throw Error("Slab needs positive thickness");o.quad(...t),o.quad(a[3],a[2],a[1],a[0]);for(let r=0;r<4;r++){const s=(r+1)%4;o.quad(a[r],a[s],t[s],t[r])}}function Q0(o,t){if(t.length<2)throw Error("Sweep needs at least two sections");const e=t.length-1;for(let f=1;f<=e;f++){const h=t[f-1],v=t[f];for(let d=0;d<4;d++){const p=(d+1)%4;o.quad(h[d],h[p],v[p],v[d])}}const[n,a,r,s]=t[0];o.quad(s,r,a,n);const[u,c,i,l]=t[e];o.quad(u,c,i,l)}function d1(o,t){Q0(o,t.map(({left:e,right:n,base:a,top:r})=>{if(!(r>a)||e[0]===n[0]&&e[1]===n[1])throw Error("Wall needs positive height and width");return[[e[0],a,e[1]],[e[0],r,e[1]],[n[0],r,n[1]],[n[0],a,n[1]]]}))}function Do(o,t,e,n,a,r=[]){if(!(n>e))throw Error("Wall needs positive thickness");const s=[a,...r].map((f,h)=>{const v=f[0],d=f.at(-1);d&&v[0]===d[0]&&v[1]===d[1]&&(f=f.slice(0,-1));const p=Y0(f);if(!p)throw Error("Empty wall contour");return p>0==(h===0)?f:[...f].reverse()}),u=([f,h],v)=>{const[d,p]=oe(t,f,v);return[d,h,p]},c=s.map(f=>f.map(([h,v])=>new et(h,v))),i=L1.triangulateShape(c[0],c.slice(1)),l=s.flat();for(const f of[-1,1]){const h=o.vertexCount,v=[t.cx*f,0,t.cz*f];for(const d of l)o.vertex(u(d,f<0?e:n),v,...d);for(const[d,p,m]of i)f>0?o.tri(h+d,h+p,h+m):o.tri(h+d,h+m,h+p)}for(const f of s)f.forEach((h,v)=>{const d=f[(v+1)%f.length];o.quad(u(h,e),u(d,e),u(d,n),u(h,n))})}const p1=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],Un=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],X1=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],Ho=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],$o=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],Yo=Un;function so(o){const[t,e,n,a]=Ba(o);return(r,s,u=0)=>{if(r<t-u||r>n+u||s<e-u||s>a+u)return!1;if(Nt(r,s,o))return!0;if(u>0){for(let c=0,i=o.length-1;c<o.length;i=c++)if(B1(r,s,...o[i],...o[c])<u)return!0}return!1}}const Vn=so(Yo),Bn=so(Ho),On=so(X1),Hn=so($o);function Ao(o,t){return On(o,t)||Hn(o,t)}function $n(){const o=document.createElement("canvas");o.width=2048,o.height=1024;const t=o.getContext("2d");t.fillStyle="black",t.fillRect(0,0,2048,1024);const e=1024/24;function n(s,u){t.beginPath();for(const[c,i]of s)t.lineTo(c,i);t.closePath(),t.fillStyle=u,t.fill()}function a(s,u){t.strokeStyle=u,t.lineWidth=s,t.stroke()}for(const[s,u,c,i,l]of[[0,-189,8,Yo,X1],[1024,-141,80,Ho,$o]]){if(t.save(),t.beginPath(),t.rect(s,0,1024,1024),t.clip(),t.setTransform(e,0,0,e,s-u*e,-c*e),t.lineJoin="round",!s){const f=Qo.surfaces.find(h=>h.id==="north-pool-lawn");n(f.outline,"#004000");for(const h of Qo.surfaces)if(h.finish==="crazy-paving"){h.outline&&n(h.outline,"#400000");for(const v of h.lines??[]){t.beginPath();for(const[d,p]of v)t.lineTo(d,p);a(h.width,"#400000")}}}n(l,"#00ff00"),a(.1,"rgba(0,255,115,0.42)"),n(i,"#ffff00"),a(.055,"#00ff00"),t.globalCompositeOperation="lighter";for(let f=0;f<8;f++)a(.72+f*.03,"#00000e");t.restore()}const r=new Vo(o);return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=R0,r}const[ho,v1]=Ft.gateway.points,z0=tt(Ft.lane.from,[Ft.lane.to[0]-Ft.lane.from[0],Ft.lane.to[1]-Ft.lane.from[1]]),C0=tt(ho,[v1[0]-ho[0],v1[1]-ho[1]]),K1=-Ue(C0,z0.ox,z0.oz)[1]/(C0.cx*z0.ax+C0.cz*z0.az),Xe=tt(oe(z0,K1,0),[C0.cx,C0.cz]),Ze=tt(St.foot,[St.toward[0]-St.foot[0],St.toward[1]-St.foot[1]]),Ae=.6,it=St.end,Xt=St.risers,{foot:po,toward:m1}=t0.steps,ro=tt(po,[m1[0]-po[0],m1[1]-po[1]]),yt=tt(q0.axis.origin,q0.axis.along),Xo={id:"elena-south",name:"Calle Elena (south)",pts:[q0.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},jt=tt(Ne.foot,[Ne.toward[0]-Ne.foot[0],Ne.toward[1]-Ne.foot[1]]),Ko=15.8,p0=[-154.45,99.4],J0=oe(jt,Ko,0),Be=tt(p0,[J0[0]-p0[0],J0[1]-p0[1]]),vt=Math.hypot(J0[0]-p0[0],J0[1]-p0[1]),Z1={id:"eva-west",name:"Calle Eva",pts:[Xo.pts[3],Ne.foot,oe(jt,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},Mt=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[Ft.lane.from,Ft.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},Xo,{id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],p0],hw:.85,front:2.3,walk:[0,99],kind:2},Z1],_e=tt(mt.frame.origin,mt.frame.along),dt=mt.frame.length,De=mt.frame.halfWidth,Te=mt.level.rise,E0=Te+2.65,X0=.087,eo=.94,v0=.94,Zo=mt.doors.map(o=>{const t=Math.max(o.along,mt.level.rampLength+v0+.26+o.width/2),e=o.width/2+.26+v0/2;return{...o,along:t,bays:[t-e,t+e]}});function Co(o,t,e=0){return Math.abs(t)<=De+eo-e&&Zo.some(n=>n.side*t>0&&n.bays.some(a=>Math.abs(a-o)<v0/2-e))}const j0=Jt.points.map(([o,t])=>Ue(_e,o,t)),$e={a0:dt,a1:(j0[0][0]+j0[1][0])/2,hw:Math.abs(j0[0][1]-j0[1][1])/2},Yn={a0:-1.6},nt={a0:$e.a1,a1:$e.a1+5,hw:1.7,path:.95},He=tt([-170.75,68.45],[.3,.954]),bt=1.15,rt=7.4,Fe=1.45,Pt=Ae+2.85,Eo=[-176.66,20.09],qo=[-128.57,91.95],Xn=-.16,Me={x0:-185,x1:-168.3,z0:10.6,z1:29.4},st=[{id:"walk-apron",f:_e,a0:Yn.a0,a1:.02,c0:-De,c1:De,kind:1,y:0},{id:"walkway",f:_e,a0:0,a1:dt,c0:-De,c1:De,kind:2,y:Te},{id:"walk-court",f:_e,a0:$e.a0,a1:$e.a1,c0:-$e.hw,c1:$e.hw,kind:2,y:Te},{id:"miguel",f:He,a0:0,a1:rt,c0:-Fe,c1:Fe,kind:2,y:Ae},{id:"junction",f:tt([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:_e,a0:nt.a0,a1:nt.a1-.5,c0:-.95,c1:nt.path,kind:1,y:Te},{id:"miguel-return",f:Be,a0:-.25,a1:vt,c0:-1.27,c1:1.27,kind:2,y:Ae}];function Kn(o,t){if(o<0)return 0;const{rampAcross:e,rampLength:n,risers:a}=mt.level;return t>e[0]?Math.min(1,o/n)*Te:Te*a.filter(r=>o>=r).length/a.length}function Zn(o,t){return o<0?0:o>=Ne.end?.5+(Ae-.5)*Math.min(1,(o-Ne.end)/(Ko-Ne.end)):t>=Ne.across[0]&&t<=Ne.across[1]?.5*Ne.risers.filter(e=>o>=e).length/Ne.risers.length:.5*o/Ne.end}function Q1(o,t){const e=Gn(o,t);if(e!==void 0)return e;const n=Ha(o,t);if(n!==void 0)return n;const[a,r]=Ue(_e,o,t);if(a>=0&&a<=dt&&Math.abs(r)<=De)return Kn(a,r);if(Co(a,r))return Te+X0;if(a>dt&&a<=$e.a1&&Math.abs(r)<=$e.hw||a>$e.a1&&a<=nt.a1+.3&&Math.abs(r)<=nt.hw+.3)return Te;const[s,u]=Ue(ro,o,t);if(s>=0&&s<=t0.steps.end&&Math.abs(u)<=t0.steps.width/2)return .5*t0.steps.risers.filter(m=>s>=m).length/t0.steps.count;const[c,i]=Ue(Ze,o,t);if(c>0&&Math.abs(i)<2.2)return c>=it?Ae:i>=St.across[0]?Ae*Xt.filter(m=>c>=m).length/Xt.length:Ae*c/it;const[l,f]=Ue(jt,o,t);if(l>=0&&l<Ko+1.1&&Math.abs(f)<1.1)return Zn(l,f);const[h,v]=Ue(Be,o,t);if(h>-.5&&h<=vt&&Math.abs(v)<1.4)return Ae;const[d,p]=Ue(He,o,t);return d>-1&&d<rt+1&&Math.abs(p)<2||Kt(Mt[4],o,t).d<2?Ae:0}function Kt(o,t,e){let n={d:1/0,s:0,side:0},a=0;for(let r=0;r+1<o.pts.length;r++){const s=o.pts[r],u=o.pts[r+1],c=u[0]-s[0],i=u[1]-s[1],l=Math.hypot(c,i);let f=((t-s[0])*c+(e-s[1])*i)/(l*l);f=Math.max(0,Math.min(1,f));const h=s[0]+c*f,v=s[1]+i*f,d=Math.hypot(t-h,e-v);d<n.d&&(n={d,s:a+f*l,side:Math.sign(c*(e-s[1])-i*(t-s[0]))}),a+=l}return n}function ht(o,t,e,n=0){const[a,r]=Ue(o.f,t,e);return a>=o.a0-n&&a<=o.a1+n&&r>=o.c0-n&&r<=o.c1+n}function At(o,t,e,n,a){return[oe(o,t,n),oe(o,e,n),oe(o,e,a),oe(o,t,a)]}function Qn(o,t){const e=[];for(let n=0;n+1<o.pts.length;n++){const a=o.pts[n],r=o.pts[n+1],s=r[0]-a[0],u=r[1]-a[1],c=Math.hypot(s,u),i=s/c,l=u/c,f=-l*t,h=i*t,v=.02;if(e.push([[a[0]-i*v+f,a[1]-l*v+h],[r[0]+i*v+f,r[1]+l*v+h],[r[0]+i*v-f,r[1]+l*v-h],[a[0]-i*v-f,a[1]-l*v-h]]),n>0){const d=[];for(let p=0;p<16;p++){const m=p/16*Math.PI*2;d.push([a[0]+Math.cos(m)*t,a[1]+Math.sin(m)*t])}e.push(d)}}return e}const Jn=new Dt(_e.ox,_e.oz,_e.ax,_e.az),J1=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function g1(o=new ge(1,1,1),t="stucco"){return je({key:t,uniforms:{uTint:{value:o},uWalkF:{value:Jn},uStains:be.uStains},surface:J1+`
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
}`})}function es(){return je({key:"painted",surface:J1+`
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
}`})}const ea=`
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
`;function ts(o){return je({key:"ground",physical:!0,uniforms:{...o,uPoolPlan:{value:$n()}},surface:ea+Na+Ua+`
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
    kind=eva.x<${qe(Re.ramp.end)} && eva.y>=${qe(Re.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${qe(Re.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${qe(pt.miguelInset)};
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
    float pitch = upperEva ? ${qe(Re.ramp.pitch)} : 0.42;
    // IMG_2328 and 2263: the landing turns into Elena without an
    // aggregate cross-strip. Count courses from the two flush lids.
    vec2 seedOffset=vec2(0.);
    vec2 tileP=grid+vec2(0.,1.5*pitch);
    if (west) {
      tileP = cervantesGrid(w1,pitch,edgeD);
      apronEdge=1.;
    }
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
      Tile cell=tileLattice(tileP,vec2(pitch),0.);
      float joint=.005+.003*vnoise2(p*27.);
      float mortar=1.-smoothstep(joint,joint+.005+g_fw,cell.edge);
      float scale=fbm2(p*8.+hash21(cell.id)*13.);
      c*=.84+.32*scale;
      bool ramp=w1.x<${qe(pt.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${qe(pt.aggregate)} : 0.115;
    float edge = 1.0 - smoothstep(margin - g_fw, margin + 0.005 + g_fw, edgeD);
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
    c = brokenStone(p, g_fw, rough, h);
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
}`})}function os(o="terracotta"){return je({key:o,surface:ea+`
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
}`})}function as(){return je({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function ns(){return je({key:"roof",surface:`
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
}`})}function W0(o=new ge(.28,.14,.07),t="timber"){return je({key:t,physical:!0,uniforms:{uTone:{value:o}},surface:`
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
}`})}function Ro(o,t){return je({key:t,uniforms:{uIron:{value:o}},surface:`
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
}`})}function ss(){return je({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function rs(){const o=je({key:"awning",surface:`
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
}`});return o.side=Zt,o}function vo(o="leaves",t=.55){const e=je({key:o,translucency:!0,uniforms:{uLeafRough:{value:t}},vertexBegin:`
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
}`});return e.side=Zt,e}function w1(o=new ge(.2,.15,.11),t="bark"){return je({key:t,uniforms:{uBark:{value:o}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function is(){return je({key:"pot",surface:`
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
}`})}function to(o=null,t=new ge(.78,.78,.74),e="ceramic"){return je({key:e,physical:!0,params:o?{map:o}:{},uniforms:{uCer:{value:t}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function cs(){return je({key:"coping",surface:`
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
}`})}function ls(){return je({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function us(){return je({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function fs(){return je({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function hs(){return je({key:"water",physical:!0,surface:`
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
}`})}function ds(){return je({key:"pooltile",physical:!0,surface:`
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
}`})}function x1(o=6){return je({key:"lanternglass",uniforms:{uGlow:{value:o}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function ps(){const o=je({key:"lanternpane",transparent:!0,surface:`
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
}`});return o.transparent=!0,o.depthWrite=!1,o.side=Zt,o}function i0(o,t){return je({key:t,uniforms:{uCloth:{value:o}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function vs(){return je({key:"coir",surface:`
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
}`})}function ms(){return je({key:"soilmound",surface:`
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
}`})}function Ee(o,t,e){const[n,a]=M0(o,t);return new Q(n,e,a)}const wt=o=>[o.x,o.y,o.z];function at(o,t,e,n,a=n,r=6){const s=e.clone().sub(t).normalize(),u=s.clone().cross(Math.abs(s.y)>.9?new Q(1,0,0):new Q(0,1,0)).normalize(),c=s.clone().cross(u),i=l=>u.clone().multiplyScalar(Math.cos(l*2*Math.PI/r)).addScaledVector(c,Math.sin(l*2*Math.PI/r));for(let l=0;l<r;l++){const f=i(l),h=i(l+1);if(r>=6&&n>=.01)for(const[v,d,p]of[[t,n,-1],[e,a,1]]){const m=wt(s.clone().multiplyScalar(p)),g=o.vertex(wt(v),m,0,0),M=y=>o.vertex(wt(v.clone().addScaledVector(y,d)),m,y.dot(u)*d,y.dot(c)*d);o.tri(g,M(p>0?f:h),M(p>0?h:f))}o.quad(wt(t.clone().addScaledVector(f,n)),wt(t.clone().addScaledVector(h,n)),wt(e.clone().addScaledVector(h,a)),wt(e.clone().addScaledVector(f,a)))}}const Go=.026,ta=46,Yt=ta*Go/2;function gs(o,t){const e=document.createElement("canvas");e.width=1536,e.height=192;const n=e.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const a=new Vo(e);a.colorSpace=F1;const r=to(a,new ge(.95,.94,.89),"W1-letters"),s=[],u=[],c=[];let i=13.21,l=0;for(const v of"CALLE DE MIGUEL"){if(v===" "){i-=.09;continue}n.fillText(v,(l+.5)*116,149,88),t("ironBlack",i-.04,i+.04,.97,.991,1.976,2.15);for(const[p,m]of[[0,1],[1,1],[0,0],[1,0]])s.push(...wt(Ee(i+(.5-p)*.079,.968,2.063+(m-.5)*.167))),u.push((l+p)*116/1536,m);const d=l*4;c.push(d,d+2,d+1,d+2,d+3,d+1),i-=.085,l++}const f=new Rt;f.setAttribute("position",new Oe(s,3)),f.setAttribute("uv",new Oe(u,2)),f.setAttribute("aSeed",new Oe(new Array(s.length/3).fill(0),1)),f.setIndex(c),f.computeVertexNormals(),r.side=Zt;const h=new Ie(f,r);h.name="W1-sign",h.receiveShadow=!0,o.add(h)}function ws(o,t,e,n){const a=e("ironBlack"),r=e("ironGreen");function s(i,l,f,h){const v=h/2;t("lanternPane",i-v*.82,i+v*.82,l-v*.82,l+v*.82,f,f+h*1.32);for(const p of[-1,1])for(const m of[-1,1]){const g=Ee(i+p*v*.78,l+m*v*.78,f),M=Ee(i+p*v,l+m*v,f+h*1.35);at(a,g,M,.01),at(a,M,Ee(i,l,f+h*1.87),.018)}t("ironBlack",i-v*.86,i+v*.86,l-v*.86,l+v*.86,f-.014,f+.014),t("ironBlack",i-v*1.15,i+v*1.15,l-v*1.15,l+v*1.15,f+h*1.31,f+h*1.36);const d=(p,m,g)=>wt(Ee(i+(p===0||p===3?-m:m),l+(p<2?-m:m),f+h*g));for(let p=0;p<4;p++){const m=(p+1)%4;a.quad(d(m,v*1.15,1.36),d(p,v*1.15,1.36),d(p,.018,1.86),d(m,.018,1.86))}at(a,Ee(i,l,f+h*1.72),Ee(i,l,f+h*2.07),.035,.012)}function u(i,l,f,h,v){const d=i-f/2,p=i+f/2;t("painted",d-.055,p+.055,l-.19,l+.08,h-.19,h),t("terracotta",d-.05,p+.05,l-.205,l+.12,h,h+.032),t("painted",d-.07,p+.07,l-.18,l+.08,v,v+.085),t("painted",d-.105,p+.105,l-.21,l+.04,v+.085,v+.14);const m=Math.round(f/.109);for(let g=0;g<=m;g++){const M=d+g*f/m;t("ironGreen",M-.009,M+.009,l-.169,l-.15,h+.03,v)}for(const g of[h+.08,h+.48,h+.56,v-.55,v-.47,v-.04]){t("ironGreen",d-.012,p+.012,l-.178,l-.153,g,g+.021);for(const M of[d,p])t("ironGreen",M-.011,M+.011,l-.16,l+.06,g,g+.021)}}n.forEach(({s:i,face:l,width:f,sill:h,head:v},d)=>{if(d)for(const m of[-1,1]){const g=i+m*f*.25;t("timberBench",g-f*.245,g+f*.245,l+.077,l+.122,h,v);for(const M of[-1,1]){const y=g+M*(f*.25-.032);t("timberDark",y-.029,y+.029,l+.047,l+.079,h,v)}for(let M=h+.09;M<v-.05;M+=.055)t("timberDark",g-f*.25+.061,g+f*.25-.061,l+.064,l+.08,M,M+.043)}if(!d){t("timberBench",i-.405,i+.405,l+.092,l+.122,h,v),t("timber",i-.322,i+.322,l+.07,l+.092,h+.092,v-.1),t("timberBench",i-.295,i+.295,l+.062,l+.07,h+.123,v-.128);for(const g of[-1,1]){const M=i+g*.37;t("timberDark",M-.036,M+.036,l+.035,l+.1,h,v)}for(let g=0;g<48;g++){const M=i-.48+g*.02;t("painted",M,M+.02,l-.064,l+.014,h-.15-.045*Math.sin(Math.PI*(g%12)/12),h)}t("terracotta",i-.5,i+.5,l-.052,l+.119,h-.044,h+.011);for(const g of[-1,1]){const M=i+g*(f/2+.055);t("painted",M-.055,M+.055,l-.047,l+.02,h-.14,v+.043)}const m=[[i-Yt,v]];for(let g=0;g<ta;g++){const M=g*Go-Yt,y=i+((g+1)*Go-Yt),k=2.59+.122*Math.cos(5.1*M);m.push([i+M,k],[y,k]),t("painted",i+M,y,.804,1.32,k-.006,k+.065),t("coping",i+M,y,.846,.99,k-.043,k-.005)}m.push([i+Yt,v]),Do(e("stucco"),a0,.985,1.26,m);return}t("stucco",i-f/2,i+f/2,l,l+.047,h,h+.49),t("stucco",i-f/2,i+f/2,l,l+.047,v-.23,v),t("terracotta",i-f/2,i+f/2,l-.02,l+.06,h+.49,h+.515),t("stucco",i-f/2-.035,i+f/2+.035,l-.148,l+.005,0,h-.19),t("painted",i-f/2-.05,i+f/2+.05,l-.175,l-.14,0,.756),u(i,l,f,h,v),t("timberDark",i-.48,i+.48,l-.011,l+.025,4.18,5.54),u(i,l,.96,4.18,5.54);const p=i+.99;t("ironBlack",p-.05,p+.05,l-.045,l+.02,2.42,2.86),at(a,Ee(p,l,2.56),Ee(p,l-.45,2.56),.017);for(let m=0;m<22;m++){const g=M=>Ee(p,l-.22+.17*Math.cos(M),2.44+.12*Math.sin(M));at(a,g(m*.237),g((m+1)*.237),.008)}for(const m of[.093,.303]){const g=M=>Ee(p,l-m+.072*Math.cos(M)*(1-M/10),2.485+.067*Math.sin(M)*(1-M/10));for(let M=0;M<20;M++)at(a,g(.3*M),g(.3*(M+1)),.006)}s(p,l-.44,2.565,.225)}),gs(o,t);for(const[i,l,f]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){t("painted",i,l,f-.032,f,3.52,3.6),t("stucco",i,l,f-.12,1.93,6.23,6.36),t("coping",i,l,f-.19,f-.12,6.29,6.36);const h=Math.ceil((l-i)/.166);for(let v=0;v<h;v++){const d=i+(v+.5)*(l-i)/h;at(e("roof"),Ee(d,f-.2,6.39),Ee(d,1.95,6.54),.083,.071,10)}}at(e("painted"),Ee(19.63,1.046,.59),Ee(19.63,1.046,6.28),.044);for(const i of[.84,3.48,5.92])t("ironGreen",19.6,19.66,1.05,1.15,i,i+.029),at(r,Ee(19.63,1.046,i),Ee(19.63,1.046,i+.029),.05,.05,10);for(let i=0;i<30;i++){const l=-1.93+i*.031,f=2.02+.14*Math.sin(i*Math.PI/30);t("stucco",8.84,9.16,l,l+.031,1.97,f),t("painted",8.8,9.2,l,l+.031,f-.01,f+.042)}t("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),t("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),t("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),t("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),at(r,Ee(9.58,-1.88,1.05),Ee(9.58,-1.88,3.58),.057,.034,10),at(r,Ee(9.58,-1.88,1.05),Ee(9.58,-1.88,1.37),.14,.07,10),s(9.58,-1.88,3.57,.29);for(let i=0;i<=30;i++){const l=-.905+i*.0314;t("steel",10.046,10.152,l,l+.006,.577,.581)}for(let i=0;i<3;i++)for(let l=0;l<2;l++)t("ironBlack",10.11+i*.06,10.14+i*.06,-1.26+.11*l,-1.17+.11*l,.578,.581);function c(i,l,f,h,v,d){const p=(M,y)=>wt(Ee(M,y,f0(M)+d)),m=[p(l,h),p(l,v),p(f,v),p(f,h)];e(i).quad(m[0],m[1],m[2],m[3]);const g=d<=.005?d+.001:d-.0049;for(let M=0;M<4;M++){const y=m[M],k=m[(M+1)%4];e(i).quad([y[0],y[1]-g,y[2]],[k[0],k[1]-g,k[2]],k,y)}}c("ironBlack",8.51,8.89,-.514,-.124,.003),c("pot",8.52,8.88,-.503,-.137,.005);for(let i=0;i<19;i++)c("terracotta",8.535+.018*i,8.539+.018*i,-.49,-.15,.006);c("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[i,l,f,h]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const v=l-h/2,d=l+h/2,p=i-f/2,m=i+f/2;if(c("ironBlack",p,m,v,d,.003),c(i<15?"coping":"ironGreen",p+.012,m-.012,v+.012,d-.012,.005),i>15){for(let g=v+.025;g<d-.018;g+=.016)c("ironBlack",p+.018,m-.018,g,g+.005,.0065);if(i<29)for(let g=p+.025;g<m-.018;g+=.022)c("ironBlack",g,g+.004,v+.018,d-.018,.0075);for(const g of[-.019,.019])c("ironBlack",i-.01,i+.01,l+g-.015,l+g+.015,.009)}else c("ironBlack",i-.013,i+.013,l-.011,l+.011,.007)}}class Ge{constructor(){X(this,"pos",[]);X(this,"nor",[]);X(this,"uv",[]);X(this,"idx",[]);X(this,"seeds",[]);X(this,"seed",0);X(this,"extra",{});X(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(t,e){this.extra[t]||(this.extra[t]=new Array(this.vertexCount*e).fill(0),this.extraSize[t]=e)}vertex(t,e,n,a,r){const s=this.vertexCount;this.pos.push(t[0],t[1],t[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(n,a),this.seeds.push(this.seed);for(const u of Object.keys(this.extra)){const c=this.extraSize[u],i=r&&r[u]?r[u]:new Array(c).fill(0);for(let l=0;l<c;l++)this.extra[u].push(i[l])}return s}tri(t,e,n){this.idx.push(t,e,n)}quad(t,e,n,a,r=0,s=0,u){const c=b1(t,e,a),i=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),l=Math.hypot(a[0]-t[0],a[1]-t[1],a[2]-t[2]),f=this.vertex(t,c,r,s,u),h=this.vertex(e,c,r+i,s,u),v=this.vertex(n,c,r+i,s+l,u),d=this.vertex(a,c,r,s+l,u);this.tri(f,h,v),this.tri(f,v,d)}quadUV(t,e,n,a,r,s,u,c){const i=b1(t,e,a),l=this.vertex(t,i,r[0],r[1]),f=this.vertex(e,i,s[0],s[1]),h=this.vertex(n,i,u[0],u[1]),v=this.vertex(a,i,c[0],c[1]);this.tri(l,f,h),this.tri(l,h,v)}box(t,e,n,a,r,s){this.quad([t,e,s],[a,e,s],[a,r,s],[t,r,s],t,e),this.quad([a,e,n],[t,e,n],[t,r,n],[a,r,n],-a,e),this.quad([a,e,s],[a,e,n],[a,r,n],[a,r,s],s,e),this.quad([t,e,n],[t,e,s],[t,r,s],[t,r,n],-n,e),this.quad([t,r,s],[a,r,s],[a,r,n],[t,r,n],t,-s),this.quad([t,e,n],[a,e,n],[a,e,s],[t,e,s],t,n)}obox(t,e,n,a,r,s,u,c){const i=-a,l=n,f=r/2,h=s/2,v=(y,k)=>[t+n*y+i*k,e+a*y+l*k],d=v(-f,-h),p=v(f,-h),m=v(f,h),g=v(-f,h),M=(y,k)=>this.quad([y[0],u,y[1]],[k[0],u,k[1]],[k[0],c,k[1]],[y[0],c,y[1]],0,u);M(p,d),M(m,p),M(g,m),M(d,g),this.quad([d[0],c,d[1]],[g[0],c,g[1]],[m[0],c,m[1]],[p[0],c,p[1]],0,0)}horizontal(t,e,n=!0,a,r=[]){const s=[...t];for(const h of r)s.push(...h);const u=t.map(h=>new et(h[0],h[1])),c=r.map(h=>h.map(v=>new et(v[0],v[1]))),i=L1.triangulateShape(u,c),l=n?[0,1,0]:[0,-1,0],f=this.vertexCount;for(const h of s){const v=a?a(h[0],h[1]):[h[0],h[1]];this.vertex([h[0],e,h[1]],l,v[0],v[1])}for(const h of i){const v=s[h[0]],d=s[h[1]],p=s[h[2]];(d[0]-v[0])*(p[1]-v[1])-(d[1]-v[1])*(p[0]-v[0])<0===n?this.tri(f+h[0],f+h[1],f+h[2]):this.tri(f+h[0],f+h[2],f+h[1])}}merge(t){const e=this.vertexCount;this.pos.push(...t.pos),this.nor.push(...t.nor),this.uv.push(...t.uv),this.seeds.push(...t.seeds);for(const n of t.idx)this.idx.push(n+e)}build(){const t=new Rt;t.setAttribute("position",new Oe(this.pos,3)),t.setAttribute("normal",new Oe(this.nor,3)),t.setAttribute("uv",new Oe(this.uv,2)),t.setAttribute("aSeed",new Oe(this.seeds,1));for(const e of Object.keys(this.extra))t.setAttribute(e,new Oe(this.extra[e],this.extraSize[e]));return t.setIndex(this.vertexCount>65535?new N1(this.idx,1):new j1(this.idx,1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}}function b1(o,t,e){const n=t[0]-o[0],a=t[1]-o[1],r=t[2]-o[2],s=e[0]-o[0],u=e[1]-o[1],c=e[2]-o[2];let i=a*c-r*u,l=r*s-n*c,f=n*u-a*s;const h=Math.hypot(i,l,f)||1;return i/=h,l/=h,f/=h,[i,l,f]}const y1=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function xs(o,t){const e=new Ut;e.name="W1";const n=new Map;function a(d){return n.has(d)||n.set(d,new Ge),n.get(d)}const r=(d,p,m)=>{const[g,M]=d===no?Y1(p):M0(d,p);return[g,m,M]},s=(d,p,m,g,M,y,k)=>{if(d==="coping"){k0(a(d),[r(p,g,k),r(p,M,k),r(m,M,k),r(m,g,k)],k-y);return}const[P,x]=M0((p+m)/2,(g+M)/2);y>0&&a(d).quad(r(p,g,y),r(m,g,y),r(m,M,y),r(p,M,y)),a(d).obox(P,x,a0.ax,a0.az,m-p,M-g,y,k)};function u(d,p,m,g=!0){const M=new Ie(p.build(),m);M.name=d,M.receiveShadow=!0,M.castShadow=g,e.add(M)}const c=new Ge;for(let d=1;d<d0.length;d++){const[p,m]=d0[d-1],[g,M]=d0[d],y=d===4?1.12:1.03;c.quad(r(p,-y,m),r(p,y,m),r(g,y,M),r(g,-y,M));for(const k of[-1,1]){if(k<0&&p===10.1)continue;const P=y*k,x=[r(p,P,0),r(g,P,0),r(g,P,M),r(p,P,m)];k<0&&x.reverse(),a("stucco").quad(x[0],x[1],x[2],x[3])}}const i=a("stucco");c.quad(r(10.1,-1.5,.57),r(10.1,-1.03,.57),r(11.5,-1.03,.57),r(11.5,-1.5,.57)),i.quad(r(11.5,-1.5,0),r(10.1,-1.5,0),r(10.1,-1.5,.57),r(11.5,-1.5,.57));function l(d,p,m,g){i.quad(r(d,p,0),r(d,m,0),r(d,m,g),r(d,p,g))}l(2,-1.03,1.03,.85),l(11.5,-1.12,-1.5,.57),l(11.5,1.03,1.12,.57),u("W1-paving",c,t,!1),s("stucco",6.4,10.09,1,1.1,0,.98),s("lawn",6.4,9.99,1.1,2.22,0,.938),s("painted",9.99,10.09,1.1,2.22,0,.98),s("stucco",6.4,9.12,-2.38,-1.01,0,1.05),s("stucco",9.12,10.1,-1.11,-1.01,0,1.055),s("stucco",10,10.1,-2.38,-1.11,0,1.055),s("lawn",9.12,10,-2.38,-1.11,0,1.018),s("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),s("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),s("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),s("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),s("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const d of[-1,1]){const p=d<0?-1.08:.99,m=p+.09,g=a("painted"),M=f0(2)+.023,y=f0(6.4)+.023;g.quad(r(2,p,M),r(2,m,M),r(6.4,m,y),r(6.4,p,y));for(const[k,P,x]of[[2,6.4,m],[6.4,2,p]])g.quad(r(k,x,0),r(P,x,0),r(P,x,f0(P)+.023),r(k,x,f0(k)+.023));g.quad(r(2,p,0),r(2,m,0),r(2,m,M),r(2,p,M)),g.quad(r(6.4,m,0),r(6.4,p,0),r(6.4,p,y),r(6.4,m,y))}s("ironBlack",10.045,10.155,-.91,.045,.565,.578),s("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),s("stucco",11.5,13.5,-2.11,-1.89,0,2.3),s("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const f=(d,p,m,g)=>({left:M0(d,p),right:M0(d,m),base:0,top:g});d1(a("painted"),[f(11.5,-.99,-.91,.707),f(24.95,-.99,-.91,.707),f(25.78,-.878,-.758,.8)]),d1(a("soil"),[f(11.5,-1.9,-.94,.69),f(24.95,-1.9,-.94,.69),f(25.78,-1.9,-.82,.69),f(29.65,-1.9,-.82,.69)]),s("painted",11.49,11.6,-1.89,-.99,0,.707),s("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),s("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),s("coping",11.49,11.75,.96,3.31,2.49,2.535),s("coping",11.75,13.652,.96,1.29,2.49,2.535),s("coping",14.848,15.42,.96,1.29,2.49,2.535);function h(d,p,m,g){const{s:M,face:y,width:k,sill:P,head:x}=y1[d],D=M-k/2,R=M+k/2,se=d===0?1.26:1.91;d===0?Do(a("stucco"),a0,y,se,[[p,0],[m,0],[m,g],[M+Yt,g],[M+Yt,x],[R,x],[R,P],[D,P],[D,x],[M-Yt,x],[M-Yt,g],[p,g]]):Do(a("stucco"),a0,y,se,[[p,0],[m,0],[m,g],[p,g]],[[[D,P],[R,P],[R,x],[D,x]]]),s("timberDark",D,R,y+.12,y+.18,P,x),d&&s("painted",p,m,y-.05,y,0,.81)}h(0,11.52,15.42,2.49),h(1,15.42,19.72,6.26),h(2,19.72,25.65,6.26),s("stucco",11.52,11.72,1.26,3.28,0,2.49);const v=new Ie(new Tt(.48,1.05,$t.soil,20),o.soilMound);v.name="W1-Musa-bed",v.position.set($t.x,$t.soil/2,$t.z),v.receiveShadow=!0,e.add(v),ws(e,s,a,y1),e.userData.dispose=()=>{e.removeFromParent(),e.traverse(d=>{var p;d instanceof Ie&&(d.geometry.dispose(),(d.name.startsWith("banana-")||d.name==="W1-sign")&&((p=d.material.map)==null||p.dispose(),d.material.dispose()))})};for(const[d,p]of n)u("W1-"+d,p,o[d]);return e}function Ke(o){let t=o>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function c0(o){let t=2166136261;for(let e=0;e<o.length;e++)t^=o.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function T(o,t,e){return t+(e-t)*o()}function bs(o,t,e){const n=Ke(2708),a=o(je({key:"eva-leaf",params:{side:Zt},translucency:!0,surface:`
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
}`})),r=o(t.bark),s=new Q(0,1,0),u=x=>x.toArray();function c(x,D,R,se=R*.65){const V=D.clone().sub(x).normalize(),W=V.clone().cross(Math.abs(V.y)>.96?new Q(1,0,0):s).normalize(),Z=V.clone().cross(W),le=R>.036?8:3;let he=x.clone().addScaledVector(W,R),pe=D.clone().addScaledVector(W,se);for(let ye=1;ye<=le;ye++){const we=Math.PI*2*ye/le,ke=W.clone().multiplyScalar(Math.cos(we)).addScaledVector(Z,Math.sin(we)),Pe=x.clone().addScaledVector(ke,R),Ce=D.clone().addScaledVector(ke,se);r.quad(u(he),u(Pe),u(Ce),u(pe)),R>.024&&(r.quad(u(x),u(Pe),u(Pe),u(he)),r.quad(u(D),u(pe),u(pe),u(Ce))),he=Pe,pe=Ce}}function i(x,D,R,se,V,W=0){if(R<.001)return;const Z=Math.cos(D),le=Math.sin(D),he=x.clone().add(new Q(Z*R,se,le*R)),pe=x.clone().lerp(he,.49);pe.y+=R*.21,a.seed=W+n();for(const ye of[-1,1]){const we=pe.clone().add(new Q(le*V*ye,-V*.38,-Z*V*ye)),ke=x.clone().lerp(he,.81).add(new Q(le*V*ye*.66,R*.08,-Z*V*ye*.66));a.quadUV(u(x),u(we),u(ke),u(he),[.5,0],[.5+ye*.5,.48],[.5+ye*.33,.81],[.5,1])}}function l(x,D,R,se=0){const V=n()*6;for(let W=0;W<R;W++){const Z=D*(.51+.6*n());i(x,V+W*2.4,Z,Z*(n()*1.9-.96),Z*(se?.43:.24),se)}}function f(x,D,R,se,V=0){for(let W=0;W<se*(.55+e*.45);W++){const Z=W*2.4,le=R*Math.sqrt(n()),he=x.clone().add(new Q(Math.cos(Z)*le,D*(.5+n()*.51),Math.sin(Z)*le));c(x,he,.009,.003);for(let pe=1;pe<=3;pe++)l(x.clone().lerp(he,pe/3),.067+R*.13,6);V&&n()<.23&&l(he,.048,7,V)}}for(const[x,D]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let R=x;R<D;R+=.14)f(new Q(R,We(R)+.05,1.31),.24+n()*.092,.111,9);for(let R=x+.51;R<D;R+=1.26+n()*.75)f(new Q(R,We(R)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[x,D]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let R=x;R<D;R+=.26)f(new Q(R,x>32?.66:We(x)+.26,x>32?-2.067:-1.26),.33+n()*.43,.17,14,n()<.5?2:1);function h(x,D,R,se,V){const W=x.clone().add(new Q(Math.cos(D)*R,R*(.31+n()),Math.sin(D)*R));if(x.x<22?W.z=Math.max(-1.14,W.z):W.z=Math.max(-3.19,Math.min(-2.28,W.z)),V>.035){const Z=x.clone().lerp(W,.43);Z.y-=.09*R,Z.x+=.11*R*Math.sin(D),c(x,Z,V,V*.83),c(Z,W,V*.83,V*.64)}else c(x,W,V,V*.64);if(se)for(let Z=0;Z<3;Z++)h(W,D+Z*2.1+n(),R*.66,se-1,V*.56);else for(let Z=0;Z<4;Z++)l(x.clone().lerp(W,.25*(Z+1)),.263,9)}const v=new Q(31.47,.82,-3.05),d=o(t.pot);for(let x=0;x<20;x++){const D=(R,se,V)=>[v.x+Math.cos(R*Math.PI/10)*se,V,v.z+Math.sin(R*Math.PI/10)*se];d.quad(D(x,.18,.82),D(x,.265,1.24),D(x+1,.265,1.24),D(x+1,.18,.82)),d.quad(D(x,.27,1.19),D(x,.27,1.26),D(x+1,.27,1.26),D(x+1,.27,1.19)),o(t.soil).quad(D(x,0,1.24),D(x+1,.27,1.24),D(x+1,.27,1.24),D(x,.27,1.24))}const p=new Q(31.31,2.14,-2.91);c(v,p,.042);for(let x=0;x<8;x++)h(p,x*2.4,.23+.03*x,1,.018);f(new Q(31.47,1.21,-3.05),.32,.21,14);const m=new Q(17.34,.87,-1.31),g=new Q(17.21,2.62,-1.21),M=new Q(17.43,1.63,-1.26),y=[[m,.135],[m.clone().lerp(M,.68),.111],[M,.11],[M.clone().lerp(g,.22),.099],[g,.078]];for(let x=0;x<12;x++){let D=function(R,se){const[V,W]=y[R],Z=se*Math.PI/6;return u(V.clone().add(new Q(Math.cos(Z)*W,0,Math.sin(Z)*W)))};for(let R=1;R<y.length;R++)r.quad(D(R-1,x),D(R,x),D(R,x+1),D(R-1,x+1));r.quad(u(g),D(4,x+1),D(4,x+1),D(4,x))}for(const x of[-1,1]){const D=M.clone().lerp(g,x<0?.39:.68),R=D.clone().add(new Q(x*.24,.32,.055)),se=R.clone().add(new Q(x*.46,.43,.19));c(D,R,.069,.054),c(R,se,.057,.039),h(se,x<0?2.7:.31,.58,2,.039)}for(let x=0;x<12;x++)h(g,x*2.4,.32+n()*.2,2,.028);for(let x=0;x<6;x++)h(g,x*1.04,.73+n()*.36,3,.081);for(let x=0;x<5;x++){const D=new Q(8.97+n()*.77,.83,-2.98+n()*.5),R=D.clone().add(new Q(n()*.48-.24,1.1+n(),n()*.54-.27));c(D,R,.094,.063);for(let se=0;se<9;se++){const V=.5+x*.82+se*Math.PI+.24*n(),W=R.clone().add(new Q(Math.cos(V)*n()*.83,.32+n()*.76,Math.sin(V)*n()*.87));c(R,W,.03,.015);const Z=.29+n()*.73,le=.53+n()*.91,he=.213+n()*.14;a.seed=.18+n()*.77;const pe=Math.cos(V),ye=Math.sin(V);for(const we of[-1,1]){let ke=W,Pe=W.clone().add(new Q(ye*.005*we,0,-pe*.005*we));for(let Ce=1;Ce<=9;Ce++){const C=Ce/9,J=he*Math.pow(Math.sin(Math.PI*C),.56),de=.24*Math.sin(C*Math.PI),ve=W.clone().add(new Q(pe*Z*C,le*C+de,ye*Z*C)),ie=ve.clone().add(new Q(ye*J*we,-J*(.35+.27*Math.sin(C*11+x)),-pe*J*we)),S=(Ce-1)/9;if(Ce===1||Ce===9||(se+3*x+Ce*2+we)%13!==0)a.quadUV(u(ke),u(ve),u(ie),u(Pe),[.5,S],[.5,C],[.5+.5*we,C],[.5+.5*we,S]);else{const I=Pe.clone().lerp(ie,.8);a.quadUV(u(ke),u(ve),u(I),u(Pe),[.5,S],[.5,C],[.5+.5*we,C],[.5+.5*we,S])}ke=ve,Pe=ie}}}}function k(x,D,R,se){const V=x.clone().lerp(D,.68);x.x>33&&V.set(34.25,2.86,-2.02),V.x-=.16,c(x,V,.032),c(V,D,.024);for(let W=0;W<6;W++){const Z=.28+.12*W,le=x.clone().lerp(V,Z),he=W%2?1:-1,pe=le.clone().add(new Q((.09+n()*.21)*he,.21+n()*.19,x.z>0?-.06:.06));for(let ye=1;ye<=3;ye++){const we=le.clone().lerp(pe,ye/4),ke=we.clone().add(new Q(he*(.06+.17*n()),n()*.29-.095,(x.z>0?-1:1)*.085));c(we,ke,.005,.002),l(ke,.114,6),se&&W>2&&n()<.42&&l(ke,.065,6,se)}c(le,pe,.009),l(pe,.14,9),l(le,.09,6)}for(const W of[-1,1]){let Z=D;for(let le=1;le<=12;le++){const he=D.clone().addScaledVector(R,le*W/12);he.y+=.13*Math.sin(le*.75)+.16*Math.sin(le*.49+x.x)-.095*n(),c(Z,he,.014);for(let pe=0;pe<6;pe++){const ye=he.clone().add(new Q(n()*.38-.19,n()*.66-.36,n()*.36-.18));c(he,ye,.004),l(ye,.134,8),l(he.clone().lerp(ye,.49),.113,5),se&&n()<.71&&l(ye,.099,9,se)}Z=he}}}for(const[x,D,R]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1],[27.6,.925,1]])k(new Q(x,We(x),D),new Q(x,We(x)+2.06,D-.04),new Q(x>27?.81:x===16.63?1.34:x===22?1.02:1.81,0,0),R);k(new Q(28.87,.86,-1.22),new Q(28.68,3.68,-1.19),new Q(1.49,0,0),1),k(new Q(33.73,.66,-2.05),new Q(34.33,2.96,-.89),new Q(0,0,1.32),1),k(new Q(11.27,.77,-5.43),new Q(11.24,2.67,-4.58),new Q(0,0,1.68),1),k(new Q(24.05,.63,1.69),new Q(24.09,2.74,2.16),new Q(0,0,1.23),1);for(let x=32.2;x<34.1;x+=.13){const D=new Q(x,.68,-2.03);for(let R=0;R<13;R++)i(D,R*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let x=16.58;x<20.63;x+=.3){const D=new Q(x,We(16.3)+.295,-1.13);for(let R=0;R<9;R++)i(D,R*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const x of[18.52,20.86]){const D=new Q(x,.65,4.1);c(D,D.clone().addScaledVector(s,2.54),.048);for(let R=0;R<10;R++)f(D.clone().addScaledVector(s,.236*R),.36,R>7?.12:.23,13)}const P=new Q(17.86,3.17,3.82);c(new Q(18,.65,3.82),P,.103,.082);for(let x=0;x<14;x++){const D=x*2.4,R=Math.cos(D),se=Math.sin(D);let V=P;for(let W=1;W<=17;W++){const Z=W/17,le=P.clone().add(new Q(R*Z*1.43,2.37*Z-(1.1+x*.128)*Z*Z,se*Z*1.43));c(V,le,.013*(1-Z*.8));for(const he of[-1,1])i(le,D+he*1.24,.38*Math.sin(Math.PI*Z)+.04,-.215*Z,.032);V=le}}for(const x of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])f(new Q(x,We(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const x of[5.81,7.19,18.76,20.64])for(let D=0;D<5;D++)f(new Q(x,We(x)+.05,1.47+D*.125),.25+n()*.13,.092,7)}function ys(o,t,e){const n=o.painted,a=o.ironBlack,r=o.timberDark;e(o.ironGreen,33.11,33.44,.203,.41,1.53,1.89),e(a,33.15,33.4,.193,.21,1.76,1.8),e(o.ironGreen,33.09,33.46,.182,.42,1.883,1.92),e(o.brass,33.24,33.29,.193,.21,1.615,1.65),Q0(t(n),Array.from({length:25},(c,i)=>{const l=-5.22+i*.052,f=2.98-.4*(l+4.6)**2;return[[11.72,2.69,l],[11.72,f,l],[11.36,f,l],[11.36,2.69,l]]}));for(let c=0;c<12;c++){const i=-5.074+c*.079;e(r,11.51,11.55,i,i+.075,.805,2.73)}e(o.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const c of[-5.66,-3.39]){e(n,11.65,11.78,c-.63,c+.63,4,5.92),e(r,11.63,11.66,c-.5,c+.5,4.1,5.72);for(let i=0;i<24;i++)e(r,11.592,11.633,c-.48,c+.48,4.11+i*.066,4.161+i*.066);e(n,11.55,11.79,c-.66,c+.66,5.73,5.85)}function s(c,i,l,f,h,v,d){const p=c-l/2,m=c+l/2,g=(k,P,x,D,R,se,V)=>e(k,P,x,i+(v>0?D:-R),i+(v>0?R:-D),f+se,f+V),M=d==="gate";M||g(o.glass,p,m,0,.035,0,h);for(const k of[p-.06,m])g(n,k,k+.06,-.012,M?.11:.122,-.04,h+.065);if(g(n,p-.09,m+.09,0,.11,h,h+.085),g(o.terracotta,p-.08,m+.08,0,.14,-.04,0),d==="grille"){for(let k=p;k<=m;k+=.106)g(a,k,k+.016,.118,.134,0,h);for(const k of[0,.19,h*.53,h-.18,h-.025])g(a,p,m,.104,.126,k,k+.024);for(const k of[p,m-.032])g(a,k,k+.032,.035,.14,0,h);g(r,c-.024,c+.024,.034,.06,0,h);return}const y=Math.ceil(l/.088);for(let k=0;k<y;k++){const P=p+k*l/y;g(k%5===1?o.timberBench:r,P,P+l/y-.003,.034,.063,.01,h)}for(const k of[p,c-.024,m-.048])g(r,k,k+.048,.06,.081,0,h);if(M){for(const k of[.01,h-.13])g(r,p,m,.064,.085,k,k+.112);g(o.brass,m-.14,m-.084,.064,.108,.89,1.04),g(o.steel,m-.22,m-.085,.106,.135,.96,.985)}else for(let k=.07;k<h-.06;k+=.06)g(r,p+.04,m-.04,.061,.09,k,k+.039)}s(12.43,-1.96,.89,.78,2.1,1,"gate"),s(6.5,3.58,.94,.77,1.92,-1,"gate"),s(19.7,4.54,1.54,.65,2,-1,"gate"),s(25.515,1.14,1,.57,2.1,-1,"gate"),s(29.245,1.92,1.05,.87,2.09,-1,"gate"),s(32.49,.61,.83,.57,2.1,-1,"gate");for(const[c,i,l]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])s(c,i,l,1.58,1.55,1,"grille");for(const[c,i,l]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])s(c,i,l,4.19,1.56,1,"shutter");for(const[c,i]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])s(c,i,1.38,4.05,1.63,-1,"shutter");for(const[c,i,l]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])e(n,c,i,l-.22,l+.108,6.18,6.36),e(n,c,i,l-.16,l+.045,6.36,6.47);e(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const c of[11.87,12.91])e(r,c,c+.078,-1.8,-1.38,2.89,2.99);e(o.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),e(o.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const c of[29.55,31.97]){e(n,c,c+.17,-1.86,-1.67,.59,3.2);for(const i of[.62,1.55,2.89])e(n,c>31&&i<1?32:c-.03,c+.2,-1.9,-1.64,i,i+.08)}Q0(t(n),Array.from({length:43},(c,i)=>{const l=Math.cos(Math.PI*(1-i/42)),f=30.845+1.155*l,h=3.12-.63*(1-Math.sqrt(1-l*l));return[[f,h,-2.08],[f,3.15,-2.08],[f,3.15,-1.765],[f,h,-1.765]]})),e(o.soil,27.25,27.94,.875,1.035,.82,.961),e(n,27.19,28,.832,.875,.42,.998);for(const c of[27.19,27.94])e(n,c,c+.06,.875,1.035,.42,.998);for(const[c,i]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])e(n,c,i,.947,1.08,.41,.91),e(n,c,i,.932,1.08,.91,.938);e(n,31.41,31.91,-3.501,-3.48,1.04,1.42),e(o.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),e(a,31.95,32.02,-1.88,-1.21,2.95,3.006),e(a,31.85,32.09,-1.46,-1.2,2.86,2.95),e(o.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),e(a,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const c of[31.86,32.056])for(const i of[-1.44,-1.226])e(a,c,c+.02,i,i+.02,2.58,2.89);const u=Ro(new ge(.19,.082,.054),"eva-oxide");u.name="oxidised-iron";for(let c=0;c<48;c++){let i=function(d,p,m){const g=29.99+Math.cos(d)*p;return[g,We(g)+m,-.63+Math.sin(d)*p]},l=function(d,p,m,g){const M=t(u);M.quad(i(f,d,m),i(h,d,m),i(h,p,m),i(f,p,m)),M.quad(i(f,p,g),i(f,p,m),i(h,p,m),i(h,p,g)),d>0&&M.quad(i(h,d,g),i(h,d,m),i(f,d,m),i(f,d,g))};const f=c*Math.PI/24,h=(c+1)*Math.PI/24,v=t(u);v.quad(i(f,0,.003),i(h,.192,.003),i(h,.192,.003),i(f,.192,.003)),v.quad(i(f,.192,-.01),i(f,.192,.003),i(h,.192,.003),i(h,.192,-.01));for(const d of[.033,.073,.113,.146,.181])l(d,d+.008,.007,.003);if(c%3===0){const[d,p,m]=i(f,.166,.003);e(o.steel,d-.005,d+.005,m-.005,m+.005,p-.001,p+.003)}}for(let c=-7;c<=7;c++){const i=29.99+c*.017,l=Math.sqrt(.138**2-(i-29.99)**2);e(u,i-.0025,i+.0025,-.63-l,-.63+l,We(i)+.002,We(i)+.0055)}for(const[c,i,l]of[[0,9.79,-1.06],[0,5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let f=c;f<i;f+=.54){const h=Math.min(i,f+.54);e(n,f,h,l-.06,l+.06,.21,We(f)+.114),e(n,f,h,l-.049,l+.049,We(f)+.112,We(f)+.124)}for(const c of[.45,26.08]){const i=We(c);for(let l=0;l<57;l++)e(u,c-.055,c+.055,-1+l*.035,-.982+l*.035,i-.004,i+.007);for(const l of[c-.066,c+.055])e(u,l,l+.011,-1,1,i-.008,i+.008)}for(const[c,i,l]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const f=We(c)+(c<4?.075:.007);e(u,c-l/2,c+l/2,i-l*.42,i+l*.42,f-.03,f),e(u,c-l*.46,c+l*.46,i-l*.38,i+l*.38,f,f+.004);for(let h=-5;h<=5;h++){const v=c+h*l*.075;e(u,v-.004,v+.004,i-l*.34,i+l*.34,f+.004,f+.006)}}for(const[c,i]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const l=We(c),f=c===1.8?2.83:.61;if(e(o.ironGreen,c-.065,c+.065,i-.065,i+.065,l,l+f),e(o.lanternPane,c-.11,c+.11,i-.11,i+.11,l+f-.16,l+f+.042),e(a,c-.133,c+.133,i-.133,i+.133,l+f+.04,l+f+.086),f>1){for(let h=0;h<9;h++){const v=.18-.017*h;e(a,c-v,c+v,i-v,i+v,l+f+.086+h*.02,l+f+.106+h*.02)}e(o.steel,c-.16,c+.16,i-.02,i+.086,l+2.28,l+2.39)}}}const Ss=()=>je({key:"eva-pressed-clay",surface:Wa+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${qe(Re.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${qe(Re.face.porch)};
  bool tread=face==${qe(Re.face.tread)};
  float approach=smoothstep(${qe(Re.blendStart)},${qe(Re.end)},uv.x);
  float pitch=(porch||tread)?${qe(Re.porch.pitch)}:${qe(Re.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${qe(Re.porch.halfJoint)}:mix(${qe(Re.clay.halfJoint)},${qe(Re.ramp.halfJoint)},approach);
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
    s.albedo=porchInsert(s.albedo,t.local,fw);
  }else if(!tread && abs(uv.y)>${qe(Re.clay.halfBand)} && abs(uv.y)<=1.){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),oa=()=>je({key:"eva-lime",surface:`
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
}`}),Ms=()=>je({key:"eva-earth",surface:`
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
}`});function ks(o,t=1){const e=new Ut;e.name="W2",e.position.set(ot.ox,0,ot.oz),e.rotation.y=Math.atan2(-ot.az,ot.ax);const n=Ss(),a=oa(),r=Ms(),s=new Map;function u(y){return s.has(y)||s.set(y,new Ge),s.get(y)}function c(y,k,P,x,D,R,se){u(y).box(k,R,x,P,se,D)}function i(y,k,P,x,D,R=0,se=!1){const V=[k,...y0.filter(Z=>Z>k&&Z<P),P];function W(Z,le){return[Z,We(Z)+R,le+(se?ut(Z):0)]}for(let Z=1;Z<V.length;Z++){const le=V[Z-1],he=V[Z];u(y).quadUV(W(le,x),W(le,D),W(he,D),W(he,x),[le,x],[le,D],[he,D],[he,x])}}let l=0;for(const y of Re.drains)i(n,l,y-Re.drainHalfWidth,-1,1),i(o.ironBlack,y-Re.drainHalfWidth,y+Re.drainHalfWidth,-1,1),l=y+Re.drainHalfWidth;i(n,l,Je,-1,1,0,!0);const f=y=>{const[k,P]=Ue(ot,...oe(jt,Re.ramp.end,-y));return[k,.5,P]};u(n).quadUV([Je,We(Je),ut(Je)-1],[Je,We(Je),ut(Je)+1],f(1.05),f(-1.05),[Je,-1],[Je,1],[Je+Re.gate-Re.ramp.end,1.05],[Je+Re.gate-Re.ramp.end,-1.05]),i(o.lawn,0,9.9,-6,-1,.07);for(const[y,k,P]of[[0,5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])i(r,y,k,1,P,.06);for(const[y,k,P]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){i(n,y,k,1,P);for(const x of[y-.11,k])c(a,x,x+.11,1.1,P,.25,We(x)+.115)}i(n,20.78,23.61,-1.5,-1),i(n,11.45,16.3,-1.82,-1),i(n,9.9,11.45,-5.15,-1),c(a,9.79,9.9,-6,-1,.26,We(9.9)+.12),i(r,9.9,11.45,-6,-5.15,.06),c(a,9.9,11.45,-5.25,-5.15,.26,.918),i(n,24.24,29.5,1,1.24),c(a,24.32,28.55,1.21,3.24,.3,.67);function h(y,k,P,x,D=2){c(a,y,k,P,x,0,We((y+k)/2)+D)}h(2.9,3.12,3.6,10.1);for(const y of[6.5,10.84,15.19])h(y,y+.19,3.71,10.4,1.86);h(2.9,6.025,3.49,3.71),h(6.975,15.19,3.49,3.71),h(15.19,15.41,3.6,4.72),h(15.19,18.9,4.51,4.73),h(20.5,24.25,4.51,4.73),c(o.timber,6.025,6.975,3.58,3.67,.73,2.69),c(o.timber,18.9,20.5,4.54,4.65,.6,2.68),h(11.66,11.86,-6.35,-1.801,5.7),h(11.45,11.69,-6.2,-5.075),h(11.45,11.69,-4.125,-1.78),c(o.timber,11.54,11.64,-5.075,-4.125,.8,2.75),h(11.69,11.92,-3.52,-1.8,5.68),h(12.94,16.3,-3.52,-1.8,5.68),c(o.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),c(a,11.92,12.94,-3.52,-1.8,2.91,6.45),c(o.terracotta,11.92,12.94,-2,-1.77,.56,.78),h(16.3,20.78,-3.51,-1.5,5.65),h(23.61,29.54,-3.51,-1.49,5.72),c(a,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[y,k]of[[16.3,20.78],[23.61,29.54]]){c(o.painted,y,k,-1.5,-1,0,We(y)+.29);const x=We(y)+.29;c(r,y+.066,k-.066,-1.5+.01,-1.078,x,x+.022),c(a,y,k,-1.078,-.992,x,x+.067);for(const D of[y,k-.066])c(a,D,D+.066,-1.5,-1.078,x,x+.067)}h(29.54,29.68,-3.51,-1.8,5.77),h(32,34.2,-3.51,-2.27,5.77),c(a,29.68,32,-3.51,-1.8,3.13,6.31);function v(y,k,P,x,D,R,se=Re.face.tread){const V=u(o.terracotta),W=[[y,R,P],[y,R,x],[k,R,x],[k,R,P]],Z=W.map(([he,,pe])=>[he,D,pe]);V.quad(Z[3],Z[2],Z[1],Z[0]);for(let he=0;he<4;he++){const pe=(he+1)%4;V.quad(Z[he],Z[pe],W[pe],W[he])}const le=u(n);le.seed=se,le.quadUV([y,R,P],[y,R,x],[k,R,x],[k,R,P],[y,P],[y,x],[k,x],[k,P]),le.seed=Re.face.lane}v(29.68,32,-3.51,-1.8,.3,.82,Re.face.porch),c(o.painted,29.68,30.82,-1.8,-1.25,.3,.68),c(o.painted,29.68,30.82,-1.8,-1.57,.68,.804),v(29.68,30.82,-1.58,-1.235,.68,.696),v(29.68,30.82,-1.8,-1.56,.804,.82),k0(u(o.rubber),[[30.82,.82,-1.8],[30.82,We(30.82),ut(30.82)-1],[32,We(32),ut(32)-1],[32,.82,-1.8]],0,.32);for(const[y,k,P]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const x=(R,se)=>[R,We(R),se],D=R=>ut(R)-1;u(n).quadUV(x(y,P),x(y,D(y)),x(k,D(k)),x(k,P),[y,P-ut(y)],[y,-1],[k,-1],[k,P-ut(k)])}function d(y,k,P,x,D,R){const se=(V,W)=>[V,We(V)+D,W];k0(u(R),[se(y,x),se(y,ut(y)-1-P),se(k,ut(k)-1-P),se(k,x)],0,.25)}const p=34.18,m=(y,k)=>[y,We(y)+.19,k];d(32.08,p-.08,0,-2.27,.17,a),k0(u(r),[m(32.08,-2.27),m(32.08,ut(32.08)-1.081),m(p-.08,ut(p-.08)-1.081),m(p-.08,-2.27)],.02);for(const y of[32,p-.08])d(y,y+.08,0,-2.27,.24,a);const g=(y,k)=>[y,We(y)+.24,ut(y)-1-k];k0(u(a),[g(32.08,.081),g(32.08,0),g(p-.08,0),g(p-.08,.081)],.07),d(p,Je,0,-1.96,.17,a),h(34.18,Je,-2.32,-1.91,2.27);const M=Je-32.94;u(a).obox(32.94+M/2,.85,.985,-.1724,M*1.024,1,0,2.78),i(n,29.5,Je,1,1.5,0,!0),h(24.24,25.01,1.04,1.23,2.08),h(26.02,28.65,1.04,1.23,2.08),h(24.24,24.44,1.23,3.43,2.08),h(24.24,28.65,3.14,3.43,5.68),c(o.timberDark,25.01,26.02,1.14,1.24,.5,2.68),Q0(u(o.painted),Array.from({length:31},(y,k)=>{const P=24.82+k*.047,x=2.91-.31*(P-25.5)**2;return[[P,2.66,.98],[P,x,.98],[P,x,1.32],[P,2.66,1.32]]}));for(const y of[24.9,26.02])c(a,y,y+.11,.986,1.31,.32,2.69);for(const[y,k]of[[24.24,24.9],[26.13,28.42]])c(a,y,k,1.006,1.262,2.61,2.716);c(a,24.207,24.47,1.262,3.19,2.61,2.716),h(29.84,32.04,.99,3.43,5.68),c(a,28.65,29.84,1.04,3.42,3.01,6.26),c(o.timberDark,28.65,29.84,1.92,3.42,.45,3.01),c(o.painted,28.65,29.84,.93,1.96,.45,.71),c(o.painted,28.65,29.84,1.22,1.96,.71,.87),c(a,28.42,28.65,1.04,3.43,.42,6.26),c(o.timberDark,32.04,32.94,.61,3.42,.45,2.7),c(a,32.04,32.94,.46,3.42,2.7,6.26),c(o.terracotta,32.04,32.94,.43,.66,.4,.57),c(a,31.91,32.04,.46,1.02,.31,6.26),c(a,32.94,33.05,.44,1.03,.31,6.26),v(28.65,29.84,.918,1.23,.71,.725),v(28.65,29.84,1.216,1.96,.87,.885),ys(o,u,c),bs(u,o,t);for(const[y,k]of s){const P=new Ie(k.build(),y);P.name=y===n?"W2-clay":y===a?"W2-lime":y===r?"W2-earth":"W2-"+(Object.keys(o).find(x=>o[x]===y)??(y.name||"leaves")),P.castShadow=P.receiveShadow=!0,e.add(P)}return e}const oo=yo.regions.filter(o=>o.kind==="lawn").map(o=>o.ring),zs="elena-south-lawn-west-wall",e0=(o,t)=>tt(o,[t[0]-o[0],t[1]-o[1]]),K0=(o,t)=>Math.hypot(t[0]-o[0],t[1]-o[1]);function Ot(o){return(t,e,n,a,r,s,u)=>{const[c,i]=oe(o,(e+n)/2,(a+r)/2);t.obox(c,i,o.ax,o.az,Math.abs(n-e),Math.abs(r-a),s,u)}}function mo(o,t,e,n){for(let a=1;a<t.length;a++){const r=t[a-1],s=t[a];Ot(e0(r,s))(o,-.012,K0(r,s)+.012,-e/2,e/2,0,n)}}function go(o,t,e,n,a=!1,r=!1){const s=e/2,u=Math.min(.02,s*.68),c=t.map(([h,v])=>new et(h,v)),i=[],l=(h,v,d=0)=>{const p=[],m=(g,M,y,k)=>p.push(o.vertex([h.x-v.y*g,M>0?M+d:0,h.y+v.x*g],[-v.y*y,k,v.x*y],g,M));m(-s,0,-1,0);for(const g of[-1,1])for(let M=0;M<=5;M++){const y=(g<0?M:5-M)*Math.PI/10;m(g*(s-u+u*Math.cos(y)),n-u+u*Math.sin(y),g*Math.cos(y),Math.sin(y))}m(s,0,1,0),i.push(p)},f=c.length;c.forEach((h,v)=>{const d=h.clone().sub(c[(v+f-1)%f]).normalize(),p=c[(v+1)%f].clone().sub(h).normalize();if(!a&&(v===0||v===f-1)){if(l(h,v===0?p:d,r&&v===0?Ae:0),r&&v===0){const k=Ue(Ze,h.x,h.y)[0],P=p.x*Ze.ax+p.y*Ze.az;l(h.clone().addScaledVector(p,(it-k)/P),p,Ae)}return}const m=Math.atan2(d.cross(p),d.dot(p));if(Math.abs(m)<.001){l(h,p);return}const g=s+.006,M=h.clone().addScaledVector(d,-g*Math.tan(Math.abs(m)/2)),y=M.clone().addScaledVector(new et(-d.y,d.x),Math.sign(m)*g);for(let k=0;k<=10;k++){const P=m*k/10,x=M.clone().rotateAround(y,P),D=r&&v===1?Ae*Ue(Ze,x.x,x.y)[0]/it:0;l(x,new et(Math.cos(d.angle()+P),Math.sin(d.angle()+P)),D)}}),a&&i.push(i[0]);for(let h=1;h<i.length;h++){const v=i[h-1],d=i[h];for(let p=1;p<v.length;p++)o.tri(v[p-1],v[p],d[p]),o.tri(v[p-1],d[p],d[p-1])}if(!a)for(const h of[i[0].slice().reverse(),i[i.length-1]]){const v=h.map(m=>o.pos.slice(m*3,m*3+3)),d=new Q().subVectors(new Q(...v[1]),new Q(...v[0])).cross(new Q().subVectors(new Q(...v[v.length-1]),new Q(...v[0]))).normalize(),p=v.map(m=>o.vertex(m,[d.x,d.y,d.z],0,m[1]));for(let m=2;m<p.length;m++)o.tri(p[0],p[m-1],p[m])}}function Ps(o,t,e,n,a){const r=new Ge;for(const q of oo)r.horizontal(q,.098);const s=new Ie(r.build(),t.lawn);s.name="elena-junction-lawns",s.receiveShadow=!0,e.add(s);const u=new Ge;for(const q of yo.borders){const L=q.id==="cervantes-elena-lawn-1-curb",Y=L?[oo[0][3],...q.points]:q.points;go(u,Y,.106,.145,!1,L)}const c=yo.regions.find(q=>q.id==="cervantes-lawn-door-path");o.terra.horizontal(c.ring,.006);for(const q of q0.planters)go(u,q.ring,q.wall,q.height,!0);go(u,[[5.02,.85],[0,.85],[-1.045,.85],[-1.045,1.17]].map(([q,L])=>oe(Ze,q,L)),.14,.235,!1,!0);const l=new Ie(u.build(),t.lawnLime);l.name="elena-lawn-lime",l.receiveShadow=l.castShadow=!0,e.add(l);const f=(q,L,Y,re,w)=>{const b=Ot(q),E=L-Y/2,G=L+Y/2,A=Math.sign(w);for(let _=0;_<10;_++){const K=E+Y*_/10;b(o.timberDark,K,K+Y/10-.004,w,w+A*.033,.07,re)}for(const _ of[E-.09,G])b(o.painted,_,_+.09,w,w+A*.085,0,re+.12);b(o.painted,E-.1,G+.1,w,w+A*.12,re,re+.12),b(o.terra,E-.04,G+.04,w,w+A*.2,0,.1),b(o.ironB,G-.17,G-.08,w+A*.03,w+A*.094,1,1.046)};for(const q of So.walls.filter(L=>L.id.startsWith("elena-south-")))for(let L=1;L<q.points.length;L++){const Y=q.points[L-1],re=q.points[L],w=e0(Y,re),b=K0(Y,re),E=q.thickness/2,G=Ot(w);G(o.painted,0,b,-E,E,0,q.height),G(o.painted,-.025,b+.025,-E-.03,E+.03,q.height,q.height+.065);for(const A of q.doors){const[_]=Ue(w,A.at[0],A.at[1]);_>0&&_<b&&f(w,_,A.width,A.height,-E)}for(const A of Bt.climbers.filter(_=>_.wall===q.id&&_.segment===L-1)){const _=A.side==="west"?1:-1;a.push({p:oe(w,A.from,_*E),q:oe(w,A.to,_*E),n:[_*w.cx,_*w.cz],top:A.height+.24,base:A.height*.46})}if(q.id===zs&&L===1){const A=Bt.sign;A.plaques.forEach((_,K)=>{const[N,O]=oe(w,A.from+A.plaqueWidth/2+K*(A.plaqueWidth+A.gap),-E);n.push({x:N,z:O,y:A.y,nx:-w.cx,nz:-w.cz,text:_,w:A.plaqueWidth})})}}for(const q of Bt.facade){const L=Ot(e0(q.face[0],q.face[1]));for(const Y of q.boxes)L(o.painted,Y.along[0],Y.along[1],-Y.out[1],-Y.out[0],Y.y[0],Y.y[1])}const[h,v]=oe(yt,Bt.lamp.s,Bt.lamp.o);for(const[q,L,Y]of[[.14,0,.24],[.063,.24,2.11],[.22,2.11,2.16],[.28,2.45,2.49],[.2,2.49,2.55],[.08,2.55,2.61]])o.ironB.obox(h,v,yt.ax,yt.az,q,q,L,Y);o.lantern.obox(h,v,yt.ax,yt.az,.17,.17,2.16,2.45);for(const q of[-.09,.09])for(const L of[-.09,.09]){const[Y,re]=oe(yt,Bt.lamp.s+q,Bt.lamp.o+L);o.ironB.obox(Y,re,yt.ax,yt.az,.015,.015,2.16,2.46)}const{wall:d,pergola:p,steps:m}=t0,[g,M]=d.points,y=e0(g,M);mo(o.painted,d.points,d.thickness,d.height),mo(o.painted,d.points,d.thickness+.05,.14),f(y,d.door.along,d.door.width,d.door.height,d.thickness/2);const[k,P]=p.points,x=e0(k,P),D=K0(k,P),R=Ot(x),se=p.depth/2,V=p.width/2;for(const q of[0,D])R(o.ironG,q-V/2,q+V/2,-.05,.05,0,p.height),R(o.ironG,q-V,q+V,-.08,.08,0,.18),R(o.painted,q-V,q+V,-se,se,p.height-.1,p.height+.04);const W=new T0;W.moveTo(-.1,0),W.quadraticCurveTo(D/2,.36,D+.1,0),W.lineTo(D+.1,.13),W.quadraticCurveTo(D/2,.49,-.1,.13),W.closePath();const Z=new D0(W,{depth:.094,bevelEnabled:!1,curveSegments:24});Z.rotateY(-Math.atan2(x.az,x.ax));for(const q of[-se,0,se-.094]){const L=new Ie(Z,t.painted),[Y,re]=oe(x,0,q);L.position.set(Y,p.height,re),L.castShadow=L.receiveShadow=!0,e.add(L)}for(let q=0;q<=12;q++){const L=q/12,Y=p.height+.105+.18*(1-(2*L-1)**2);R(o.timberDark,L*D-.022,L*D+.022,-se-.06,se+.06,Y,Y+.05)}const le=b0.planter,he=Io;mo(o.painted,[...he,he[0]],le.wall,le.height),o.coir.horizontal(he,le.height-.025);const pe=Ot(ro);pe(o.painted,0,m.risers[0],-.41,.41,-.04,.005),m.risers.forEach((q,L)=>{const Y=m.risers[L+1]??m.end,re=.5*(L+1)/m.count;pe(o.painted,q,Y,-.41,.41,0,re),pe(o.terra,q+.065,Y,-.39,.39,re,re+.004)});const ye=Ot(jt);Ne.risers.forEach((q,L)=>{const Y=.5*(L+1)/Ne.risers.length;ye(o.painted,q,Ne.risers[L+1]??Ne.end,Ne.across[0],Ne.across[1],0,Y-.005),ye(o.painted,q-.015,q+.04,Ne.across[0],Ne.across[1],Y-.045,Y+.006)});const we=Lt.gatewayAlong,ke=Lt.opening/2,Pe=.51+Lt.height;for(const q of[-1,1]){ye(o.painted,we-.15,we+.15,q*ke,q*(ke+Lt.pierWidth),0,Pe);for(let L=0;L<=9;L++){const Y=we-.95+L*.09;ye(o.ironG,Y-.01,Y+.01,q*.816,q*.842,.54,Pe-.08)}for(const L of[.54,.73,1.52,Pe-.3,Pe-.1])ye(o.ironG,we-.97,we-.12,q*.807,q*.85,L,L+.03)}ye(o.painted,we-.15,we+.15,-ke-Lt.pierWidth,ke+Lt.pierWidth,Pe,Pe+Lt.headHeight),ye(o.painted,we-.2,we+.2,-ke-.33,ke+.33,Pe+Lt.headHeight,Pe+Lt.headHeight+.07);const Ce=b0.gateway,[C,J]=Ce.points,de=e0(C,J),ve=Ot(de),ie=e0(b0.lane.from,b0.lane.to),S=-Ue(ie,...C)[1]/(de.ax*ie.cx+de.az*ie.cz),[I,H]=Ce.opening.map(q=>S+q),B=Ce.pier;ve(o.painted,0,I,-.125,.125,0,Ce.height),ve(o.painted,H,K0(C,J),-.125,.125,0,Ce.height);for(const q of[I-B.width,H])ve(o.painted,q,q+B.width,-.37/2,B.depth/2,0,B.height);ve(o.painted,I,H,-.125,.125,Ce.height,B.height),ve(o.painted,I-.46,H+.46,-.23,.23,B.height,B.height+.1);for(let q=0;q<14;q++)ve(o.ironB,H-.042,H,.11+q*.106,.126+q*.106,.05,1.95);for(const q of[.05,.88,1.92])ve(o.ironB,H-.046,H,.11,1.51,q,q+.04)}const Io=[...b0.planter.ring,...t0.cap.ring.slice(1,-1).reverse()],Vt=(o,t,e)=>new Q(t*Math.cos(o),e,t*Math.sin(o));function Ts(o,t,e,n){function a(c,i,l){e(c,i,.005,.0015,3);const f=o()*.5;for(let h=0;h<11;h++){const v=h*2.4+i.x*.9,d=h%2===0||t>=.75,p=.06+o()*.085,m=.023+o()*.025,g=.035+o()*.086,M=.045+o()*.075,y=f+.18*o();d&&n(c.clone().lerp(i,h/10),v,p,m,g,M,y)}if(l&&o()<.34)for(let h=0;h<6;h++)n(i,h*1.047,.044,.03,.055+o()*.029,.025,l)}function r(c,i,l,f,h=0){for(let v=0;v<8;v++){const d=v*2.4+i,p=c.clone().add(Vt(d,f*.58,l*(.34+o()*.31)));e(c,p,.017,.006,5);for(let m=0;m<5;m++){const g=d+m*.91-1.82,M=p.clone().add(Vt(g,f*(.34+o()*.45),l*(.08+o()*.35)));a(p,M,h)}}}function s(c,i,l,f){e(c,i,.026,.017),e(i,l,.018,.009);for(let h=0;h<8;h++){const v=l.clone().lerp(i,o()**2),d=v.clone().add(Vt(2.4*h,.19+o()*.24,o()*.45-.12));e(v,d,.009,.004,4);for(let p=0;p<4;p++)a(d,d.clone().add(Vt(p*1.57,.12+o()*.15,o()*.43-.22)),f)}}function u(c,i,l){e(c,i,.133,.085,9);for(const f of l)e(i,f,.078,.051,9);for(let f=0;f<13;f++){const h=l[f%l.length],v=h.clone().add(Vt(f*2.4,.23+o()*.23,.04+o()*.2)),d=v.clone().add(Vt(f*2.4+.38,.39+o()*.64,.11+o()*.84));e(h,v,.042,.03),e(v,d,.03,.013);for(let p=0;p<12;p++){const m=d.clone().add(Vt(p*2.4,.52,o()*.83-.31));e(d,m,.014,.004,4);for(let g=0;g<6;g++)a(m,m.clone().add(Vt(g,.28,o()*.55-.26)),0)}}}return{climber:s,shrub:r,tree:u}}const S1=new Q(0,1,0),U0=(o,t,e)=>new Q(t*Math.cos(o),e,t*Math.sin(o));function Ds(o,t){const e=new Ut;e.name="W1-planting";let n=Ke(3090);const a=new Ge,r=new Ge,s=new Ge;function u(m,g,M,y,k,P,x,D=2){const R=U0(g+Math.PI/2,1,0),se=U0(g,M,k);a.seed=x;const V=R.clone().multiplyScalar(8e-4);let W=[m.clone().sub(V),m,m.clone().add(V)];for(let Z=1;Z<=D;Z++){const le=Z/D,he=m.clone().addScaledVector(se,le).addScaledVector(S1,-P*le*le),pe=y*(.035+.965*Math.sin(le*Math.PI)**.64),ye=he.clone().addScaledVector(S1,-.24*pe),we=[ye.clone().addScaledVector(R,-pe),he,ye.clone().addScaledVector(R,pe)];for(let ke=0;ke<2;ke++)a.quadUV(wt(W[ke]),wt(we[ke]),wt(we[ke+1]),wt(W[ke+1]),[ke/2,(Z-1)/D],[ke/2,le],[(ke+1)/2,le],[(ke+1)/2,(Z-1)/D]);W=we}}const{climber:c,shrub:i,tree:l}=Ts(()=>n(),t,(m,g,M,y,k)=>at(r,m,g,M,y,k),u);for(let m=11.82;m<25.6;m+=.245+n()*.1)i(Ee(m,-1.245,.678),m,.48+.22*n(),.235);n=Ke(4094428816);for(const[m,g,M]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const y=Ee(m,-1.76,.67);for(let k=-2;k<=2;k++){const P=y.clone().lerp(Ee(m+k*.38,-1.68,.69+g),.62),x=Ee(m+k*.43,-1.63+n()*.21,.67+g+n()*.37);c(y,P,x,M)}}n=Ke(3092);for(let m=-3;m<=3;m++)c(Ee(28.25,-1.76,.68),Ee(28.25+m*.18,-1.8,1.46),Ee(28.25+m*.41,-1.69,1.87+.17*n()),.91);n=Ke(3685289768);for(const m of[19.13,23.93,24.33]){const g=Ee(m,-1.36,1.43+n()*.35);at(r,Ee(m+.09,-1.39,.67),g,.038,.023);for(let M=0;M<23;M++)u(g,M*2.4,.3+n()*.25,.058,.26+n()*.48,.14+M*.04,.735,8)}n=Ke(687629809);const f=Ee(7.5,-1.83,2.36);at(s,Ee(7.26,-1.85,1.37),f,.165,.121,9);for(let m=0;m<17;m++){const g=m*2.4,M=f.clone().add(U0(g,.48,.71-m*.056));at(r,f,M,.026,.015);for(let y=-8;y<=8;y++)u(M,g+y*.123,.69-.003*y*y,.047,.75-m*.044,.25+n()*.31,.33+n()*.29,4)}n=Ke(2770714907);for(let m=6.57;m<8.82;m+=.31)i(Ee(m,-1.3,1.38),m,.19,.24,.81);n=Ke(724199201);const h=Ee(11.84,-1.54,1.31);at(s,Ee(11.82,-1.54,.684),h,.14,.109,9);for(let m=0;m<19;m++){const g=m*2.4,M=.63+.15*n(),y=.95-.032*m;let k=h;for(let P=1;P<=20;P++){const x=P/20,D=h.clone().add(U0(g,M*x,y*x-.38*x*x));if(at(r,k,D,.009,.007,3),P>=3)for(const R of[-1,1])u(D,g+R*1.12,.176*Math.sin(x*2.99),.011,.088,.045,.24);k=D}}n=Ke(1164211280);for(const m of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])i(Ee(m,-1.45,.68),m,.9+.47*n(),.42,m<13?.81:.91);n=Ke(1925033327);const v=Ee(13.43,2.26,2.57);l(Ee(13.75,2.33,0),v,[Ee(13.04,2.37,3.15),Ee(13.79,2.13,2.96),Ee(13.39,1.76,3.34)]);const d=je({key:"W1-garden",translucency:!0,surface:`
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
}`});d.side=Zt;const p=new Ie(a.build(),d);p.name="W1-garden",p.castShadow=p.receiveShadow=!0,e.add(p);for(const[m,g,M]of[["W1-bark",r,o.bark],["W1-palmBark",s,o.palmBark]]){const y=new Ie(g.build(),M);y.name=m,y.castShadow=y.receiveShadow=!0,e.add(y)}return e.userData.dispose=()=>{e.removeFromParent();for(const m of e.children)m instanceof Ie&&m.geometry.dispose();d.dispose()},e}class zt{constructor(t,e,n=!0){X(this,"mats",[]);X(this,"cols",[]);this.geo=t,this.mat=e,this.cast=n}add(t,e){this.mats.push(t.clone()),this.cols.push(e.clone())}build(t){if(!this.mats.length)return null;const e=new Da(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)e.setMatrixAt(n,this.mats[n]),e.setColorAt(n,this.cols[n]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=t,e.computeBoundingSphere(),e}}function V0(o=.42){const t=[[0,0],[o*.45,.25],[o*.5,.5],[o*.32,.78],[0,1],[-o*.32,.78],[-o*.5,.5],[-o*.45,.25]],e=[],n=[],a=[];for(const[u,c]of t)e.push(u,c,-Math.abs(u)*.35),n.push(u/o+.5,c),a.push(0,0,1);const r=[];for(let u=1;u<t.length-1;u++)r.push(0,u,u+1);const s=new Rt;return s.setAttribute("position",new Oe(e,3)),s.setAttribute("normal",new Oe(a,3)),s.setAttribute("uv",new Oe(n,2)),s.setIndex(r),s.computeVertexNormals(),s}function wo(o=.16,t=.5){const e=[[0,0],[o*.5,.12],[o*.48,.45],[o*.28,.78],[0,1],[-o*.28,.78],[-o*.48,.45],[-o*.5,.12]],n=[],a=[];for(const[u,c]of e)n.push(u,c,-Math.abs(u)*t-c*c*.12),a.push(u/o+.5,c);const r=[];for(let u=1;u<e.length-1;u++)r.push(0,u,u+1);const s=new Rt;return s.setAttribute("position",new Oe(n,3)),s.setAttribute("uv",new Oe(a,2)),s.setIndex(r),s.computeVertexNormals(),s}function xo(o=3){const t=[],e=[],n=[];for(let r=0;r<o;r++){const s=r/o*Math.PI*2,u=t.length/3,c=[[0,0,0]];for(let i=0;i<=6;i++){const l=(i/6-.5)*1.6,f=1-Math.abs(l)*.3,h=s+l*.55;c.push([Math.cos(h)*f,Math.sin(h)*f,.25+Math.abs(l)*.1])}for(const i of c)t.push(i[0],i[2],i[1]),e.push(.5+i[0]*.5,.5+i[1]*.5);for(let i=1;i<c.length-1;i++)n.push(u,u+i,u+i+1)}const a=new Rt;return a.setAttribute("position",new Oe(t,3)),a.setAttribute("uv",new Oe(e,2)),a.setIndex(n),a.computeVertexNormals(),a}function As(o=22,t=.75){const e=[],n=[],a=[],s=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),a.push(s,s+1,s+2,s,s+2,s+3);for(let c=0;c<o;c++){const i=(c/(o-1)-.5)*Math.PI*1.25,l=Math.sin(i),f=Math.cos(i),h=.028,v=e.length/3,d=m=>-m*m*.18*(.6+Math.abs(i)),p=4;for(let m=0;m<=p;m++){const g=m/p,M=g*t,y=h*(1-g*.6),k=l*M,P=.55+f*M,x=d(g)+Math.abs(l)*.05*g;e.push(k-f*y,P+l*y,x,k+f*y,P-l*y,x-.01),n.push(0,g,1,g)}for(let m=0;m<p;m++){const g=v+m*2;a.push(g,g+1,g+3,g,g+3,g+2)}}const u=new Rt;return u.setAttribute("position",new Oe(e,3)),u.setAttribute("uv",new Oe(n,2)),u.setIndex(a),u.computeVertexNormals(),u}function Cs(o=2.6,t=34){const e=[],n=[],a=[],r=i=>new Q(0,o*(.42*Math.sin(i*Math.PI*.62)-.3*i*i),-i*o),s=i=>r(Math.min(1,i+.01)).sub(r(Math.max(0,i-.01))).normalize();{const l=e.length/3;for(let f=0;f<=14;f++){const h=f/14,v=r(h),d=.035*(1-h*.8);e.push(v.x-d,v.y+.01,v.z,v.x+d,v.y+.01,v.z),n.push(.45,h,.55,h)}for(let f=0;f<14;f++){const h=l+f*2;a.push(h,h+1,h+3,h,h+3,h+2)}}const u=new Q(0,1,0);for(let i=0;i<t;i++){const l=.1+i/t*.88,f=r(l),h=s(l);for(const v of[-1,1]){const d=(.7*Math.sin(Math.min(1,l*1.05+.08)*Math.PI)+.14)*(.9+.2*((i*7+(v>0?3:0))%5)/5),p=new Q(v*.78,.3-l*.35,0).addScaledVector(h,.5).normalize(),m=e.length/3,g=3;for(let M=0;M<=g;M++){const y=M/g,k=f.clone().addScaledVector(p,d*y).addScaledVector(u,-.22*d*y*y),P=.042*(1-y*.75);e.push(k.x-h.x*P,k.y-h.y*P,k.z-h.z*P,k.x+h.x*P,k.y+h.y*P+.004,k.z+h.z*P),n.push(0,y,1,y)}for(let M=0;M<g;M++){const y=m+M*2;a.push(y,y+1,y+3,y,y+3,y+2)}}}const c=new Rt;return c.setAttribute("position",new Oe(e,3)),c.setAttribute("uv",new Oe(n,2)),c.setIndex(a),c.computeVertexNormals(),c}const M1=new Ct,k1=new W1,z1=new Aa,P1=new Q,T1=new Q;function Ve(o,t,e,n,a,r,s,u,c){z1.set(a,r,s,"YXZ"),k1.setFromEuler(z1),P1.set(t,e,n),T1.set(u,u,u),M1.compose(P1,k1,T1),o.add(M1,c)}function lt(o,t=0){return t===1?new ge(T(o,.04,.075),T(o,.12,.2),T(o,.03,.055)):t===2?new ge(T(o,.09,.15),T(o,.18,.27),T(o,.045,.08)):new ge(T(o,.05,.11),T(o,.15,.27),T(o,.03,.065))}function B0(o){return new ge(T(o,.55,.78),T(o,.015,.05),T(o,.2,.36))}function Es(o,t,e,n,a=[]){const r=new Ut;r.name="foliage",r.add(Ds(o,e));const s=Ke(20261212),u=new zt(V0(),o.leaves),c=new zt(V0(.55),o.leaves),i=new zt(V0(.7),o.leaves),l=new zt(xo(3),o.bracts),f=new zt(xo(5),o.bracts,!1),h=new zt(As(),o.fronds),v=new zt(Cs(),o.fronds),d=new zt(wo(.16),o.fronds),p=new zt(wo(.05,.2),o.leaves,!1),m=[],g=[],M=new zt(xo(3),o.bracts,!1),y=new zt(V0(.5),o.bark,!1),k=new zt(wo(.035,.15),o.leaves,!0),P=Ke(4242),x=new Ge,D=[],R=[],se=[],V=[],W=[],Z=Math.max(.3,e),le=(w,b,E,G,A,_,K,N,O=D)=>{const U=Math.hypot(G-w,A-b,_-E),ce=new Tt(N,K,U,7,1,!0);ce.translate(0,U/2,0);const j=new Q(G-w,A-b,_-E).normalize();ce.applyQuaternion(new W1().setFromUnitVectors(new Q(0,1,0),j)),ce.translate(w,b,E),O.push(ce)},he=(w,b,E,G,A)=>{const _=new _1(G,G>.3?2:1),K=_.getAttribute("position");for(let N=0;N<K.count;N++){const O=new Q().fromBufferAttribute(K,N),U=1+.055*Math.sin(18*O.x+13*O.y+22*O.z+w);K.setXYZ(N,O.x*U,O.y*U*A,O.z*U)}_.translate(w,b,E),m.push(_)},pe=(w,b,E,G,A,_,K=u,N=.09,O,U=s)=>{he(w,b,E,G*.94,.85);const ce=Math.round(A*Z);for(let j=0;j<ce;j++){const $=U()*2-1,ae=U()*Math.PI*2,ee=G*(.79+.14*Math.cbrt(U())),te=Math.sqrt(1-$*$)*Math.cos(ae),ne=Math.sqrt(1-$*$)*Math.sin(ae),xe=w+te*ee,me=b+$*ee*.85,z=E+ne*ee;if(!(me<.02))if(O&&U()<O.frac)Ve(O.sc,xe,me,z,U()*6,U()*6,U()*6,O.size*T(U,.7,1.3),O.col());else{const F=Math.atan2(te,ne);Ve(K,xe,me,z,Math.acos(Math.max(-1,Math.min(1,$)))+T(U,-.5,.5),F+T(U,-.6,.6),T(U,-.6,.6),N*T(U,.75,1.25),lt(U,_))}}};for(const w of a)pe(w.x,w.y,w.z,w.r,Math.round(w.n*1.6),1,u,.092,w.flower==="red"?{col:()=>new ge(.72,T(s,.01,.05),.03),frac:.14,sc:f,size:.032}:void 0);const ye=Ke(2202),[we,ke]=oe(_e,9.66,-.94);le(we,Te,ke,we,2.43,ke,.055,.034);for(let w=0;w<58;w++){const b=T(ye,.18,1.95);Ve(d,we,2.43,ke,-b,w*2.4,0,T(ye,.48,.83),lt(ye,2))}for(let w=0;w<16;w++){const[b,E]=oe(_e,T(ye,10,12.8),T(ye,-1,1));pe(b,T(ye,3.12,3.54),E,T(ye,.36,.67),280,2,u,.12,void 0,ye)}const Pe=Ke(3164);for(let w=0;w<7;w++){const b=1.45+w*.64,E=-145.1-.5036*b-1.32,G=52.7-.864*b+.77,A=T(Pe,.39,.7);le(E,0,G,E,A,G,.095,.073);for(let _=0;_<19;_++)Ve(h,E,A,G,-T(Pe,.2,1.32),2.4*_+w,0,T(Pe,.51,.86),lt(Pe,2))}for(const w of[-1,1])for(const b of[1.3,2.2,4.7,5.6,6.5,7.4]){const[E,G]=oe(Xe,b,w*.97);for(const A of[-.23,0,.23])for(let _=0;_<32;_++)Ve(d,E+A*Xe.ax,.313,G+A*Xe.az,-T(Pe,.18,1.35),2.4*_,0,T(Pe,.25,.49),lt(Pe,2).multiplyScalar(_%4?1:2.4))}const Ce=o1.trees[0],[C,J]=Ce.point;le(C,0,J,C,1.55,J,.068,.044),pe(C,1.65,J,.65,820,1,u,.08),V.push({x:C,z:J,r:.14});const de=()=>To([...[u,c,i,l,f,h,v,d,p,M,y,k].flatMap(w=>[w.mats,w.cols]),V,W,m,g,D,R,se,x.idx]),ve=t.beds;for(let w=0;w<ve.length;w++){const b=ve[w];if(b.width<.3)continue;const[E,G]=Ue(yt,b.x,b.z),A=E>.7&&E<2.2&&G<0&&G>-1.55,_=b.lane==="cervantes"&&(A||Po(b.x,b.z))?de():void 0,K=ve[w-1];K&&K.lane===b.lane&&Math.hypot(K.x-b.x,K.z-b.z)<.9;const N=Math.floor(b.s/6.5)+(b.nx>0?100:0),O=Ke(N*7919+b.lane.length*31)(),U=b.width;{const ce=Math.min(.42,U*.55),j=[new ge(.85,.8,.72),new ge(.75,.22,.42),new ge(.45,.3,.75),new ge(.9,.55,.08)][Math.floor(Ke(N*31+7)()*4)];U>.8&&w%3===1&&pe(b.x,.45,b.z,Math.min(.5,U*.4),180,0,u,.08),pe(b.x,.18,b.z,ce,150,0,u,.07,{col:()=>j.clone().multiplyScalar(T(s,.8,1.1)),frac:.16,sc:f,size:.026})}{const ce=b.lane==="garden"?Te:0,j=-b.nz,$=b.nx;if(w%2===0&&U>.35){const ee=new ko(1,12,6,0,Math.PI*2,0,Math.PI/2);ee.scale(Math.min(.6,U*.6),.2+.06*P(),.45),ee.rotateY(Math.atan2(b.nx,b.nz)),ee.translate(b.x,ce+.08,b.z),g.push(ee);const te=Ke(w*977+N)();if(te<.5){const ne=Math.min(.62,U*.5)*T(P,.85,1.15);pe(b.x,ce+.14+ne*.75,b.z,ne,560,0,u,.095,P()<.35?{col:()=>new ge(.9,.86,.8),frac:.06,sc:f,size:.02}:void 0,P)}else if(te<.72){const ne=te>.56,xe=Math.round(120*Z);for(let me=0;me<xe;me++){const z=P()*Math.PI*2,F=Math.sqrt(P())*Math.min(.32,U*.4),fe=b.x+Math.cos(z)*F,ue=b.z+Math.sin(z)*F,ze=T(P,.5,.9)*(1-F*.8),Ye=new ge(T(P,.12,.2),T(P,.2,.28),T(P,.12,.18));Ve(k,fe,ce+.1,ue,T(P,-.35,.35)+(F>.2?.2:0),P()*6.3,T(P,-.3,.3),ze,Ye),ne&&P()<.45&&Ve(f,fe+T(P,-.03,.03),ce+.1+ze*.95,ue+T(P,-.03,.03),P()*6,P()*6,P()*6,.022,new ge(T(P,.32,.42),T(P,.2,.26),T(P,.62,.78)))}}else{for(let xe=0;xe<16;xe++){const me=xe/16*Math.PI*2+P()*.3,z=xe<5?T(P,.15,.4):T(P,.6,1.15),F=new ge(T(P,.17,.22),T(P,.26,.32),T(P,.22,.27));Ve(d,b.x,ce+.16,b.z,-z,me,0,T(P,.75,1),F)}V.push({x:b.x,z:b.z,r:.3})}}const ae=Math.round(T(P,2,6)*Z);for(let ee=0;ee<ae;ee++){const te=U/2+.16+Math.pow(P(),2)*.4,ne=T(P,-.35,.35),xe=b.x-b.nx*te+j*ne,me=b.z-b.nz*te+$*ne;P()<.7?Ve(M,xe,ce+.004,me,-Math.PI/2+T(P,-.2,.2),P()*6.3,0,T(P,.025,.04),B0(P)):Ve(y,xe,ce+.006,me,-Math.PI/2+T(P,-.25,.25),P()*6.3,0,T(P,.05,.08),new ge(T(P,.45,.6),T(P,.3,.4),T(P,.12,.18)))}}if(O<.2){const ce=.75+.35*Ke(N*13)(),j=new A0(.62,ce,Math.min(U,.95)*.9);j.lookAt(new Q(b.nx,0,b.nz)),j.translate(b.x,ce/2,b.z),m.push(j);const $=340;for(let ae=0;ae<$*Z;ae++){const ee=s(),te=T(s,-.3,.3),ne=Math.min(U,.95)*.45,xe=ee<.35?T(s,-ne,ne):(ee<.7?-1:1)*(ne-.002),me=b.x-b.nz*te+b.nx*xe,z=b.z+b.nx*te+b.nz*xe,F=ee<.35?ce-.002:T(s,.05,ce);Ve(c,me,F,z,T(s,-1.5,1.5),s()*6.3,T(s,-1,1),.065*T(s,.8,1.2),lt(s,1))}}else if(O<.62){if(w%2===0){const ce=Math.min(.55,U*.55),j=O<.52;pe(b.x,ce*.95,b.z,ce,160,0,u,.07,j?{col:()=>new ge(T(s,.3,.4),T(s,.45,.55),T(s,.75,.9)),frac:.22,sc:f,size:.018}:{col:()=>new ge(.75,T(s,.02,.06),.04),frac:.08,sc:f,size:.025})}}else if(O<.8){if(w%2===0){const ce=Math.round(16*Z);for(let j=0;j<ce;j++){const $=s()*Math.PI*2,ae=T(s,.3,1.1);Ve(i,b.x+T(s,-.2,.2),T(s,.05,.3),b.z+T(s,-.2,.2),-ae,$,0,T(s,.22,.38),lt(s,0))}}}else if(O<.88&&w%6===0&&U>.6){for(let ce=0;ce<3;ce++){const j=ce/3*Math.PI*2+s(),$=T(s,.38,.5);pe(b.x+Math.cos(j)*.22,$*.95+T(s,0,.25),b.z+Math.sin(j)*.22,$,200,0,u,.075,{col:()=>new ge(.9,.86,.78),frac:.05,sc:f,size:.02})}V.push({x:b.x,z:b.z,r:.35})}else pe(b.x,.18,b.z,.3,90,0,u,.07);_==null||_()}{((G,A,_,K,N)=>{for(let O=0;O<N*Z;O++){const U=P()*A,j=(P()<.5?-1:1)*(_-.03-Math.pow(P(),3)*.4),$=G.ox+G.ax*U+G.cx*j,ae=G.oz+G.az*U+G.cz*j;P()<.62?Ve(M,$,K+.006,ae,-Math.PI/2+T(P,-.45,.45),P()*6.3,T(P,-.3,.3),T(P,.04,.065),B0(P).multiplyScalar(T(P,.85,1.25))):Ve(y,$,K+.012,ae,-Math.PI/2+T(P,-.6,.6),P()*6.3,T(P,-.6,.6),T(P,.07,.11),new ge(T(P,.42,.58),T(P,.28,.38),T(P,.1,.16)))}})(He,rt,Fe,Ae,64);const b=Ke(60613);((G,A,_,K,N,O)=>{for(let U=0;U<O;U++){const ce=T(b,A,_),$=(U%2===0?-1:1)*(K-T(b,.28,.8)),ae=Math.round(T(b,7,15));for(let ee=0;ee<ae;ee++){const te=Math.pow(b(),.7)*T(b,.16,.32),ne=b()*Math.PI*2,xe=ce+Math.cos(ne)*te*1.6,me=Math.max(-K+.22,Math.min(K-.22,$+Math.sin(ne)*te)),z=G.ox+G.ax*xe+G.cx*me,F=G.oz+G.az*xe+G.cz*me;if(b()<.72)Ve(M,z,N+.006+ee*4e-4,F,-Math.PI/2+T(b,-.3,.3),b()*6.3,T(b,-.25,.25),T(b,.075,.11),B0(b).multiplyScalar(T(b,1,1.3)));else{const ue=b()<.5?new ge(T(b,.5,.62),T(b,.33,.42),T(b,.1,.15)):new ge(T(b,.32,.42),T(b,.2,.26),T(b,.08,.12));Ve(y,z,N+.02,F,-Math.PI/2+T(b,-.7,.7),b()*6.3,T(b,-.9,.9),T(b,.11,.16),ue)}}}})(He,1,rt-.3,Fe,Ae,3)}for(const w of t.climbers){const b=w.q[0]-w.p[0],E=w.q[1]-w.p[1],G=Math.hypot(b,E);if(G<1)continue;const A=b/G,_=E/G,[K,N]=s0(...w.p),O=K>29&&K<29.6&&N<-1.7&&N>-2.1,U=K>8&&K<26.1&&Math.abs(N)<2.3||O?de():void 0,ce=Math.max(1,Math.floor(G/3.2));for(let j=0;j<ce;j++){if(s()>.8&&w.base===void 0)continue;const $=(j+.5)*(G/ce)+(w.base===void 0?T(s,-.6,.6):0),ae=w.base===void 0?T(s,1.4,2.6):G,ee=w.p[0]+A*(w.stemAt??$)+w.n[0]*.12,te=w.p[1]+_*(w.stemAt??$)+w.n[1]*.12;if(n(ee,te,.05))continue;const ne=0;le(ee-w.n[0]*.06,ne,te-w.n[1]*.06,ee-w.n[0]*.04,w.top*.7,te-w.n[1]*.04,.045,.028);for(let me=0;me<2;me++){const z=T(s,-.5,.5);s(),le(ee-w.n[0]*.04,w.top*.45,te-w.n[1]*.04,ee+A*z-w.n[0]*.03,w.top-T(s,.3,.6),te+_*z-w.n[1]*.03,.018,.01)}const xe=Math.round(ae*62*Z);for(let me=0;me<xe;me++){const z=T(s,-.5,.5)*ae,F=Math.pow(s(),.7),fe=w.top+.2-F*(w.base===void 0?Math.min(2.4,w.top*.85):w.top-w.base)*(.55+.45*Math.cos(z*1.4));if(fe<.25)continue;const ue=.08+T(s,0,.3)*(1-F*.6)+(fe>w.top-.25?T(s,-.35,.05):0),ze=T(s,.14,.26),Ye=s(),Qe=Math.round(T(s,14,26)),xt=B0(s);Ye<.25&&xt.setRGB(T(s,.42,.55),T(s,.01,.03),T(s,.08,.14));for(let ct=0;ct<Qe+14;ct++){const Gt=T(s,-1,1)*ze,m0=T(s,-1,.6)*ze,g0=T(s,-.4,1)*ze,io=w.p[0]+A*($+z+Gt)+w.n[0]*(ue+g0),I0=fe+m0,co=w.p[1]+_*($+z+Gt)+w.n[1]*(ue+g0);if(!(I0<.15)&&!(n(io,co,-.05)&&I0<2))if(ct<Qe){const ra=xt.clone().multiplyScalar(T(s,.8,1.15));Ve(l,io,I0,co,s()*6,s()*6,s()*6,T(s,.045,.07),ra)}else Ve(u,io,I0,co,s()*6,s()*6,s()*6,T(s,.08,.12),lt(s,1))}}for(const me of[1.2,2,2.8]){if(w.base!==void 0||me>w.top-.15||me<ne+.3)continue;const z=w.p[0]+A*$+w.n[0]*.035,F=w.p[1]+_*$+w.n[1]*.035;x.obox(z,F,A,_,ae+.4,.008,me-.004,me+.004)}W.push({x:ee,z:te,kind:"cicada"})}U==null||U()}const ie=(w,b,E,G,A)=>{if(n(w,b,.3))return;const _=Ke(Math.round(w*1009+b*1709)),K=Ke(Math.round(b*1777+w*379)),N=new Q(w+T(_,-.14,.14),E*.49,b+T(_,-.14,.14));le(w,0,b,N.x,N.y,N.z,.16,.11);const O=A?6:5;for(let U=0;U<=O;U++){const ce=U*2*Math.PI/O+T(_,-.25,.25),j=U===O?0:G*T(_,.36,.52),$=new Q(w+Math.cos(ce)*j,E*(U===O?.87:T(_,.65,.78)),b+Math.sin(ce)*j);le(N.x,N.y,N.z,$.x,$.y,$.z,.084,.043);for(let ae=0;ae<6;ae++){const ee=ce+ae*2.4,te=G*T(_,.11,.27),ne=$.clone().add(new Q(te*Math.cos(ee),G*T(_,-.025,.21),te*Math.sin(ee)));le($.x,$.y,$.z,ne.x,ne.y,ne.z,.034,.012);const xe=G*T(_,.14,.21);he(ne.x,ne.y,ne.z,xe*.82,.84);for(let me=0;me<18;me++){const z=me*2.4+ee,F=(me+.5)/9-1,fe=Math.sqrt(1-F*F),ue=new Q(Math.cos(z)*fe,F*.84,Math.sin(z)*fe).multiplyScalar(xe),ze=ne.clone().addScaledVector(ue,.53),Ye=ne.clone().add(ue);le(ne.x,ne.y,ne.z,Ye.x,Ye.y,Ye.z,.011,.004);for(let Qe=0;Qe<Math.ceil(6+6*Z);Qe++){const xt=Ye.clone().lerp(ze,K()*.42);Ve(u,xt.x,xt.y,xt.z,T(K,.55,2.25),Math.PI/2-z+T(K,-1.35,1.35),T(K,-.75,.75),T(K,.1,.18),lt(K,ae%3===0?2:0))}}}}V.push({x:w,z:b,r:.3}),W.push({x:w,z:b,kind:"cicada"})},S=(w,b,E)=>{const G=w+T(s,-.4,.4),A=b+T(s,-.4,.4);le(w,0,b,G,E,A,.26,.2,R),le(G,E-.6,A,G,E+.15,A,.3,.34,R);const _=26;for(let K=0;K<_;K++){const N=K%3===0,O=N?T(s,.35,.75):T(s,-.45,.1),U=K*2.399+s()*.25;Ve(v,G,E+(N?.12:0),A,O,U,T(s,-.15,.15),(N?.75:1)*T(s,.9,1.15),lt(s,2))}V.push({x:w,z:b,r:.35})},I=(w,b,E)=>{le(w,0,b,w,E*.3,b,.12,.1);const G=new Tt(.06,.5,E-.7,10,6),A=G.getAttribute("position");for(let K=0;K<A.count;K++){const N=A.getY(K)/(E-.7)+.5,O=Math.sin(Math.min(1,(1-N)*1.25)*Math.PI*.5)*.5+.04,U=Math.atan2(A.getZ(K),A.getX(K)),ce=O*(.9+.15*Math.sin(U*5+N*9));A.setXYZ(K,Math.cos(U)*ce,A.getY(K),Math.sin(U)*ce)}G.computeVertexNormals(),G.translate(w,.7+(E-.7)/2,b),m.push(G);const _=Math.round(1700*Z);for(let K=0;K<_;K++){const N=s(),O=.6+N*(E-.6),U=.55*Math.sin(Math.min(1,(1-N)*1.25)*Math.PI*.5)*(.85+.25*s())+.05,ce=s()*Math.PI*2;Ve(c,w+Math.cos(ce)*U,O,b+Math.sin(ce)*U,T(s,-1.2,0),ce+Math.PI/2,T(s,-.5,.5),T(s,.13,.18),lt(s,1))}};ie(-149.3,37,4.6,2.6,!0),ie(-147.2,42.8,4.2,2.4,!0),ie(-168.46,11.7,6,3.4,!1),ie(-163,15.9,5.2,3,!1),ie(-175.35,7,4.4,3,!0),ie(-157.2,61.8,4,2.2,!0),ie(-139,47,5,3,!1),ie(-166.5,79.7,4.2,2.4,!0);const H=de();S(-188.4,75.6,9),H();for(const[w,b,E]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])S(w,b,E);for(const[w,b,E]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])I(w,b,E);const B=(w,b,E)=>{for(let A=0;A<34;A++){const _=A/34,K=.15+_*1.15,N=new ge(T(s,.1,.14),T(s,.2,.25),T(s,.15,.19));Ve(d,w,.04,b,-K,A*2.399+s()*.2,0,E*(1.05-_*.45)*T(s,.9,1.1),N)}V.push({x:w,z:b,r:.35*E+.2})},q=(w,b,E=1)=>{for(let G=0;G<12;G++){const A=s()*6.3,_=T(s,.1,.6);le(w,0,b,w+Math.sin(A)*Math.sin(_)*.5*E,Math.cos(_)*.5*E,b+Math.cos(A)*Math.sin(_)*.5*E,.012*E,.01*E),Ve(d,w+Math.sin(A)*Math.sin(_)*.5*E,Math.cos(_)*.5*E,b+Math.cos(A)*Math.sin(_)*.5*E,-_-.2,A,T(s,-.3,.3),T(s,.5,.75)*E,lt(s,0))}for(let G=0;G<4;G++){const A=w+T(s,-.25,.25),_=T(s,.85,1.1)*E,K=b+T(s,-.25,.25);le(w,0,b,A,_,K,.009*E,.005*E),Ve(f,A,_,K,0,s()*6,1.4,.06,new ge(.8,.28,.03))}V.push({x:w,z:b,r:.4})};S(-169.9,11.6,5.4),S(-169.7,28.4,4.3),q(-178.87,26.5,2.4),q(-178.15,26.19,2.1),q(-172.2,28.4),B(-178,28.1,.75),B(-183.1,12.5,.9),B(-169.4,12.2,.7);const L=(w,b,E,G,A,_)=>{const K=Math.hypot(E-w,G-b),N=(E-w)/K,O=(G-b)/K,U=new A0(K,A-.08,_-.1);U.rotateY(-Math.atan2(O,N)),U.translate((w+E)/2,(A-.08)/2,(b+G)/2),m.push(U);const ce=Math.round(K*_*260*Z);for(let j=0;j<ce;j++){const $=T(s,0,K),ae=s();let ee=T(s,-.5,.5)*_,te=T(s,.05,A);ae<.4?te=A+T(s,-.04,.02):ee=(ae<.7?-.5:.5)*_+T(s,-.03,.03),Ve(c,w+N*$-O*ee,te,b+O*$+N*ee,T(s,-1.5,1.5),s()*6.3,T(s,-1,1),.07*T(s,.8,1.2),lt(s,1))}for(let j=.3;j<K;j+=.6)V.push({x:w+N*j,z:b+O*j,r:_*.5+.05})};for(const[w,b,E]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){L(...oe(Ze,w,1.23),...oe(Ze,b,1.23),E,.59);for(let G=w+.28;G<b;G+=.47){const[A,_]=oe(Ze,G,1.11);pe(A,E-.1,_,.24,95,0,u,.072,{col:()=>new ge(.36,.45,.84),frac:.24,sc:f,size:.043})}}for(const w of[-1,1]){const b=oe(Xe,-.3,w*1.6),E=oe(Xe,-3.7,w*1.6);L(...b,...E,w>0?1.1:.74,.68)}L(Me.x0+.6,Me.z1-.55,Me.x1-2.2,Me.z1-.55,.85,.7),L(Me.x0+.5,Me.z0+.8,Me.x0+.5,Me.z1-2.6,.95,.7),L(Me.x0+1.2,Me.z0+.5,Me.x1-3,Me.z0+.5,.8,.6);{const w=Math.round(9e3*Z);for(let b=0;b<w;b++){const E=T(s,Me.x0+.9,Me.x1-.3),G=T(s,Me.z0+.9,Me.z1-1);if(Ao(E,G))continue;const A=new ge(T(s,.05,.1),T(s,.12,.2),T(s,.025,.045));Ve(p,E,0,G,T(s,-.35,.35),s()*6.3,T(s,-.3,.3),T(s,.06,.11),A)}}for(const w of o1.trees.slice(1)){const[b,E]=w.point;le(b,0,E,b,w.trunk+.54,E,.065,.04),pe(b,w.trunk+w.crownHeight/2,E,w.crown/2,960,1,u,.076),V.push({x:b,z:E,r:.15})}for(const w of Bt.cypresses)I(w.at[0],w.at[1],w.height);for(const w of q0.planters){const b=(w.o[0]+w.o[1])/2;L(...oe(yt,w.s[0],b),...oe(yt,w.s[1],b),w.planting.height,.34);for(let E=w.s[0]+.2;E<w.s[1];E+=.37){const[G,A]=oe(yt,E,b);pe(G,T(Pe,1.14,1.38),A,.245,126,0,u,.068,{col:()=>new ge(.85,.15,.025),frac:.12,sc:f,size:.044})}}for(const w of oo){const[b,E,G,A]=w;for(let _=0;_<3800*Z;_++){const K=s(),N=s(),O=U=>(1-N)*(b[U]+(E[U]-b[U])*K)+N*(A[U]+(G[U]-A[U])*K);Ve(p,O(0),.098,O(1),T(s,-.38,.38),s()*6.28,0,T(s,.035,.076),lt(s,2))}}for(const w of[-1,1]){const[b,E]=oe(Be,-1.55,w*1.34);for(let _=0;_<24;_++)Ve(i,b,Ae+.08,E,-T(Pe,.14,.83),_*2.4,0,T(Pe,.65,1.42),lt(Pe,0));const[G,A]=oe(Be,vt-1.65,w*.83);x.obox(G,A,1,0,.013,.013,2.82,3.46),pe(G,2.78,A,.36,325,1,u,.075);for(let _=0;_<6;_++){const K=_*2.39;for(let N=0;N<11;N++)Ve(u,G+Math.cos(K)*.22,2.73-N*.05,A+Math.sin(K)*.22,2.1,K+N,0,.135,lt(Pe,0))}}S(-122.57,81.95,7.1),ie(-138.07,82.45,4.3,2.2,!0),ie(-142.07,86.45,5.7,3.4,!1),ie(-139.07,98.45,5.5,2.6,!1),ie(-126.07,103.95,5.8,3.45,!1);for(const[w,b]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])q(w,b,2.6);L(-138.64,90.42,-134.84,98.71,1.44,.8);for(let w=0;w<32;w++){const b=w/32,E=-138.39+b*3.68,G=90.36+b*8.22;pe(E,T(Pe,1.27,1.48),G,T(Pe,.21,.32),90,1,u,.085,{col:()=>new ge(.71,.024,.04),frac:.085,sc:f,size:.057})}L(-134.96,98.59,-136.61,99.59,1.42,.66);for(let w=0;w<9;w++)pe(-134.95-w*.2,1.37,98.66+w*.12,.235,80,1,u,.08,{col:()=>new ge(.71,.024,.04),frac:.09,sc:f,size:.055});L(-135.95,83.3,-125,82.1,1.15,.65),L(-124.9,82.1,-118.3,83.5,1.14,.69),L(-118.2,86.22,-117.1,93.57,1.04,.85),L(-118.6,94.7,-127.7,100.67,.87,.62);for(const[w,b]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])q(w,b,2.38);ie(-112.4,84.9,5.7,3.3,!1),S(-111.8,89.3,8.7),I(-115.2,86.8,5.4);const Y=[u.build("leaves"),c.build("hedge-leaves"),i.build("big-leaves"),l.build("bougainvillea"),f.build("flowers"),h.build("fan-palms"),v.build("feather-palms"),d.build("blades"),p.build("lawn-tufts"),M.build("fallen-petals"),y.build("dry-leaves"),k.build("herbs")];if(x.vertexCount){const w=new Ie(x.build(),o.ironBlack);w.castShadow=!0,w.receiveShadow=!0,r.add(w)}for(const w of Y)w&&r.add(w);const re=(w,b,E)=>{if(!w.length)return;const G=n0(w),A=new Ie(G,b);A.castShadow=!0,A.receiveShadow=!0,A.name=E,r.add(A)};return re(D,o.bark,"trunks"),re(R,o.palmBark,"palm-trunks"),re(se,o.foliageCore,"hedge-cores"),re(m,o.foliageCore,"foliage-cores"),re(g,o.soilMound,"soil-mounds"),{group:r,obstacles:V,emitters:W}}function n0(o){const t=[],e=[],n=[],a=[];for(const s of o){const u=(s.index,s),c=t.length/3,i=u.getAttribute("position"),l=u.getAttribute("normal"),f=u.getAttribute("uv");for(let h=0;h<i.count;h++)t.push(i.getX(h),i.getY(h),i.getZ(h)),l?e.push(l.getX(h),l.getY(h),l.getZ(h)):e.push(0,1,0),f?n.push(f.getX(h),f.getY(h)):n.push(0,0);if(u.index)for(let h=0;h<u.index.count;h++)a.push(u.index.getX(h)+c);else for(let h=0;h<i.count;h++)a.push(c+h);s.dispose()}const r=new Rt;return r.setAttribute("position",new Oe(t,3)),r.setAttribute("normal",new Oe(e,3)),r.setAttribute("uv",new Oe(n,2)),r.setIndex(t.length/3>65535?new N1(a,1):new j1(a,1)),r.computeBoundingSphere(),r}let h0=[],P0=[];function D1(o,t,e,n,a=28){const r=new U1(o.map(([s,u])=>new et(s,u)),a);return r.translate(t,e,n),r}function _o(o,t,e=0){for(const n of Mt)if(Kt(n,o,t).d<=n.hw+e)return!0;for(const n of st)if(ht(n,o,t,e))return!0;return o>Me.x0-e&&o<Me.x1+e&&t>Me.z0-e&&t<Me.z1+e}function qs(){const o=[];for(const e of Mt)for(const n of Qn(e,e.front))o.push([ft(n)]);o.push([ft(At(_e,-2.6,dt+.01,-De-.3,De+.3))]);for(const{side:e,bays:n}of Zo)for(const a of n)o.push([ft(At(_e,a-v0/2-.04,a+v0/2+.04,e*(De+.25),e*(De+eo+.12)))]);o.push([ft(At(_e,$e.a0,$e.a1,-$e.hw,$e.hw))]),o.push([ft(At(_e,nt.a0-.01,nt.a1+.3,-1.7-.32,nt.hw+.32))]),o.push([ft(At(He,-1,rt+1.05,-Fe-.3,Fe+.3))]),o.push([ft([[Me.x0,Me.z0],[Me.x1,Me.z0],[Me.x1,Me.z1],[Me.x0,Me.z1]])]);for(const e of oo)o.push([ft(e)]);o.push([ft($o)]),o.push([ft(At(ro,-.4,4.55,-.6,.6))]),o.push([ft(At(Be,-1.2,vt+1.3,-1.65,1.65))]);const t=[];for(let e=0;e<20;e++)t.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return o.push([ft(t)]),o}function ft(o){const t=o.map(a=>[a[0],a[1]]),e=t[0],n=t[t.length-1];return(e[0]!==n[0]||e[1]!==n[1])&&t.push([e[0],e[1]]),t}function A1(o,t,e){for(const n of o){if(!Nt(t,e,n[0]))continue;let a=!1;for(let r=1;r<n.length;r++)Nt(t,e,n[r])&&(a=!0);if(!a)return!0}return!1}function r0(o){return(t,e,n,a,r,s,u)=>{const c=(e+n)/2,i=(a+r)/2,l=o.p[0]+o.d[0]*c+o.n[0]*i,f=o.p[1]+o.d[1]*c+o.n[1]*i;t.obox(l,f,o.d[0],o.d[1],Math.abs(n-e),Math.abs(r-a),s,u)}}function Rs(o,t,e,n,a,r){const s=(v,d)=>[t.p[0]+t.d[0]*v+t.n[0]*d,t.p[1]+t.d[1]*v+t.n[1]*d],u=s(e,.02),c=s(n,.02),i=s(n,r),l=s(e,r),f=a-r*.38;o.awning.quad([u[0],a,u[1]],[l[0],f,l[1]],[i[0],f,i[1]],[c[0],a,c[1]]),o.awning.quad([l[0],f,l[1]],[l[0],f-.2,l[1]],[i[0],f-.2,i[1]],[i[0],f,i[1]]);const h=r0(t);for(const v of[e+.05,n-.05])h(o.ironB,v-.01,v+.01,0,r,f-.02,f)}function Gs(o,t,e,n,a){const r=r0(t),s=a/2;Wt(o,r,e,.85,n+.1,n+2.15),r(o.timberDark,e-s,e+s,0,.95,n-.12,n);for(const d of[e-s+.1,e,e+s-.1])r(o.timberDark,d-.05,d+.05,0,.85,n-.3,n-.12);r(o.timber,e-s,e+s,.88,.95,n+.95,n+1);for(let d=e-s+.04;d<=e+s-.03;d+=.12)r(o.ironB,d-.009,d+.009,.9,.92,n,n+.95);for(const d of[-1,1]){r(o.timber,e+d*s-.035,e+d*s+.035,0,.95,n+.95,n+1);for(let p=.08;p<.9;p+=.12)r(o.ironB,e+d*s-.009,e+d*s+.009,p-.009,p+.009,n,n+.95)}const u=(d,p)=>[t.p[0]+t.d[0]*d+t.n[0]*p,t.p[1]+t.d[1]*d+t.n[1]*p],c=n+2.55,i=u(e-s-.15,0),l=u(e+s+.15,0),f=u(e+s+.15,1.15),h=u(e-s-.15,1.15),v=Math.hypot(1.15,.42);o.roof.quadUV([h[0],c-.42,h[1]],[f[0],c-.42,f[1]],[l[0],c,l[1]],[i[0],c,i[1]],[0,0],[a+.3,0],[a+.3,v],[0,v]),o.soffit.quad([i[0],c-.05,i[1]],[l[0],c-.05,l[1]],[f[0],c-.46,f[1]],[h[0],c-.46,h[1]]),r(o.terra,e-s-.15,e+s+.15,1.08,1.15,c-.5,c-.42);for(const d of[-1,1])r(o.timberDark,e+d*(s+.05)-.05,e+d*(s+.05)+.05,0,1.05,c-.5,c-.42),r(o.timberDark,e+d*(s+.05)-.04,e+d*(s+.05)+.04,0,.08,c-1.1,c-.42)}function bo(o,t,e,n){const a=n-.51,[r,s]=oe(t,e,0);for(const u of[-.077,.077])for(const c of[-.077,.077])Se(o.ironB,t,e+u-.006,e+u+.006,c-.006,c+.006,a,a+.245);Se(o.pane,t,e-.074,e+.074,-.074,.074,a,a+.245),Se(o.ironB,t,e-.09,e+.09,-.09,.09,a-.012,a+.01),h0.push(D1([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],r,a+.245,s)),h0.push(D1([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],r,a-.07,s))}function C1(o,t,e,n,a,r,s,u){const c=[t.d[0]*Math.cos(s)*u+t.n[0]*Math.sin(s),t.d[1]*Math.cos(s)*u+t.n[1]*Math.sin(s)],i=t.p[0]+t.d[0]*e+t.n[0]*.03,l=t.p[1]+t.d[1]*e+t.n[1]*.03,f=i+c[0]*(n/2),h=l+c[1]*(n/2),v=[c[0]*u,c[1]*u];o.timber.obox(f,h,v[0],v[1],n,.035,a,a+.06),o.timber.obox(f,h,v[0],v[1],n,.035,r-.06,r);for(const d of[-1,1])o.timber.obox(f+c[0]*d*(n/2-.025),h+c[1]*d*(n/2-.025),v[0],v[1],.05,.035,a,r);for(let d=a+.08;d<r-.08;d+=.055)o.timber.obox(f,h,v[0],v[1],n-.08,.026,d,d+.035)}function gt(o,t,e,n,a,r,s,u=o.timber){t(u,e,e+.05,s,s+.035,a,r),t(u,n-.05,n,s,s+.035,a,r),t(u,e,n,s,s+.035,a,a+.06),t(u,e,n,s,s+.035,r-.06,r);for(let i=a+.08;i<r-.08;i+=.055)t(u,e+.04,n-.04,s+.005,s+.035-.004,i,i+.035)}function Lo(o,t,e,n,a,r,s){const u=n/2+.06,c=.016;for(let i=e-u+.05;i<=e+u-.04;i+=.105)t(o.ironG,i-c/2,i+c/2,s-c,s,a-.02,r+.02);for(const i of[a+.05,(a+r)/2,r-.05])t(o.ironG,e-u,e+u,s-c*1.4,s+.004,i-.012,i+.012),t(o.ironG,e-u-.01,e-u+.01,.01,s,i-.01,i+.01),t(o.ironG,e+u-.01,e+u+.01,.01,s,i-.01,i+.01);for(let i=a+.2;i<r-.1;i+=.3)t(o.ironG,e-u-.008,e-u+.008,.02,s,i-.008,i+.008),t(o.ironG,e+u-.008,e+u+.008,.02,s,i-.008,i+.008);t(o.painted,e-u-.08,e+u+.08,0,s+.07,r+.03,r+.1),t(o.painted,e-u-.04,e+u+.04,0,s+.04,r+.1,r+.15),t(o.terra,e-u-.05,e+u+.05,0,s+.05,a-.1,a-.03)}let Z0=[];function aa(o,t,e,n){o({obox:(r,s,u,c,i,l,f)=>Z0.push([r,s,f,n])},t-.01,t+.01,0,.002,e,e+.01)}function Wt(o,t,e,n,a,r){const s=n/2;aa(t,e,a-.11,s+.08);const u=.17;t(o.glass,e-s,e+s,-.02,.006,a,r),t(o.painted,e-s-.12,e-s,0,u,a-.02,r+.12),t(o.painted,e+s,e+s+.12,0,u,a-.02,r+.12),t(o.painted,e-s-.12,e+s+.12,0,u,r,r+.12),t(o.painted,e-s-.17,e+s+.17,0,u-.03,r+.12,r+.17),t(o.timberDark,e-.02,e+.02,0,.02,a,r),t(o.timberDark,e-s,e+s,0,.02,a+(r-a)*.62,a+(r-a)*.62+.04),t(o.terra,e-s-.14,e+s+.14,0,u+.07,a-.06,a),t(o.painted,e-s-.1,e+s+.1,0,u-.02,a-.11,a-.06)}function Is(o,t,e,n,a){const r=n/2,s=2.12,u=a()<.7?o.timber:o.timberDark;t(u,e-r,e+r,-.04,0,0,s);const c=n>1.15?2:1,i=n/c;for(let l=0;l<c;l++){const f=e-r+l*i;for(let h=0;h<3;h++){const v=.18+h*.64;t(u,f+.09,f+i-.09,0,.022,v,v+.52)}t(o.ironB,f+i*(l===0?.85:.15)-.015,f+i*(l===0?.85:.15)+.015,0,.06,1,1.06)}t(o.timberDark,e-r-.09,e-r,-.04,.1,0,s+.09),t(o.timberDark,e+r,e+r+.09,-.04,.1,0,s+.09),t(o.timberDark,e-r-.09,e+r+.09,-.04,.1,s,s+.09),t(o.painted,e-r-.24,e-r-.09,0,.2,0,s+.24),t(o.painted,e+r+.09,e+r+.24,0,.2,0,s+.24),t(o.painted,e-r-.24,e+r+.24,0,.2,s+.09,s+.24),t(o.terra,e-r-.05,e+r+.05,0,.34,0,.11),t(o.ceramic,e+r+.32,e+r+.54,0,.015,1.55,1.72),t(o.coir,e-r+.08,e+r-.08,.36,.86,0,.018),t(o.timberDark,e-r+.06,e+r-.06,.34,.36,0,.02),t(o.painted,e-r-.4,e-r-.32,0,.025,1.18,1.28),t(o.painted,e-r-.385,e-r-.335,0,.012,1.28,2.2),a()<.55&&(t(o.ironG,e+r+.3,e+r+.58,0,.1,1,1.32),aa(t,e+r+.44,1,.13),t(o.ironB,e+r+.34,e+r+.54,.1,.106,1.24,1.26))}function na(o,t,e,n){t(o.painted,e-.13,e+.13,0,.03,n-.08,n+.08);for(let a=-2;a<=2;a++)t(o.ironB,e-.1,e+.1,0,.035,n+a*.028-.006,n+a*.028+.006)}function Fo(o,t,e,n){t(o.painted,e-.045,e+.045,.04,.13,.12,n-.15);for(let a=.6;a<n-.3;a+=1.2)t(o.ironB,e-.06,e+.06,0,.05,a,a+.03);t(o.painted,e-.05,e+.12,.04,.16,0,.14),t(o.painted,e-.11,e+.11,0,.2,n-.22,n-.12),t(o.painted,e+.16,e+.42,0,.09,.55,.88)}function _s(o,t,e){const n=r0(t),a=t.len;if(a<2.4)return;const r=Math.max(1,Math.floor((a-.6)/2.7)),s=a/r,u=t.H>4.5;for(let c=0;c<r;c++){const i=s*(c+.5),l=e();l<.62?(Wt(o,n,i,.8,1,2),e()<.55?(gt(o,n,i-.41,i-.01,1.01,1.99,.03,o.shutterG),gt(o,n,i+.01,i+.41,1.01,1.99,.03,o.shutterG)):(gt(o,n,i-.98,i-.56,1.01,1.99,0,o.shutterG),gt(o,n,i+.56,i+.98,1.01,1.99,0,o.shutterG))):l<.8&&(Wt(o,n,i,.5,1.45,1.95),Lo(o,n,i,.5,1.45,1.95,.1)),u&&e()<.85&&(Wt(o,n,i,.8,3.55,4.75),e()<.5?(gt(o,n,i-.98,i-.56,3.56,4.74,0,o.shutterG),gt(o,n,i+.56,i+.98,3.56,4.74,0,o.shutterG)):(gt(o,n,i-.41,i-.01,3.56,4.74,.03,o.timber),gt(o,n,i+.01,i+.41,3.56,4.74,.03,o.timber))),e()<.3&&na(o,n,i+.9,.3)}a>3&&e()<.6&&Fo(o,n,a-.25,t.H)}function Ls(o,t,e,n,a){o.stucco.obox(t,e,1,0,.6,.48,n,n+a),o.painted.obox(t,e,1,0,.7,.58,n+a,n+a+.06);for(const r of[-1,1])o.painted.obox(t+r*.24,e,1,0,.1,.4,n+a+.06,n+a+.3);o.terra.obox(t,e,1,0,.8,.66,n+a+.3,n+a+.36),o.roof.obox(t,e,1,0,.74,.6,n+a+.36,n+a+.44)}function Fs(o,t,e,n){Wt(o,t,e,.85,n+.1,n+2.15),t(o.painted,e-.85,e+.85,0,.55,n-.1,n),t(o.ironB,e-.85,e+.85,.5,.54,n+.92,n+.96);for(let a=e-.82;a<=e+.83;a+=.11)t(o.ironB,a-.007,a+.007,.515,.53,n,n+.93);t(o.ironB,e-.86,e-.84,0,.54,n+.92,n+.96),t(o.ironB,e+.84,e+.86,0,.54,n+.92,n+.96)}function sa(o,t,e,n,a,r){t(o.ironB,e-.015,e+.015,0,.26,n+.33,n+.36),t(o.ironB,e-.04,e+.04,0,.02,n+.2,n+.42),t(o.lantern,e-.07,e+.07,.17,.31,n,n+.28),t(o.ironB,e-.095,e+.095,.145,.335,n+.28,n+.33),t(o.ironB,e-.05,e+.05,.19,.29,n+.33,n+.38),t(o.ironB,e-.08,e+.08,.16,.32,n-.04,n);const s=r.p[0]+r.d[0]*e+r.n[0]*.24,u=r.p[1]+r.d[1]*e+r.n[1]*.24;a.push({x:s,y:n+.14,z:u,hanging:!1})}function Ns(o,t,e,n){const a=r0(t),r=t.len;if(r<1.4)return;const s=Math.max(1,Math.floor((r-.6)/2.5)),u=r/s,c=t.H>4.5;for(let i=0;i<s;i++){const l=u*(i+.5),f=e();if(f<.42?(Wt(o,a,l,.95,.85,1.95),e()<.6&&(gt(o,a,l-.46,l-.01,.86,1.94,.008),gt(o,a,l+.01,l+.46,.86,1.94,.008)),Lo(o,a,l,.95,.85,1.95,.26),e()<.5&&na(o,a,l+.85,.32)):f<.62?Is(o,a,l,e()<.5?1:1.4,e):f<.78&&(Wt(o,a,l,.6,1.25,1.85),Lo(o,a,l,.6,1.25,1.85,.12)),t.kind==="pool"&&f<.78&&e()<.6&&Rs(o,t,l-Math.min(1,u*.42),l+Math.min(1,u*.42),2.45,1.15),c&&t.kind==="pool"&&e()<.5)Gs(o,t,l,3.3,Math.min(1.9,u*.8));else if(c){const h=e();if(h<.55){Wt(o,a,l,.9,3.55,4.85);const v=E1(e)*1.3+.15,d=E1(e)*1.3+.15;C1(o,t,l-.58,.46,3.55,4.85,Math.PI-v,1),C1(o,t,l+.58,.46,3.55,4.85,d,1)}else h<.75?Fs(o,a,l,3.3):h<.85&&(Wt(o,a,l,.9,3.55,4.85),gt(o,a,l-.46,l-.01,3.56,4.84,.06),gt(o,a,l+.01,l+.46,3.56,4.84,.06))}i%3===1&&e()<.7&&sa(o,a,Math.min(r-.3,l+u*.5),2.25,n,t)}r>3&&e()<.75&&Fo(o,a,.25,t.H),r>7&&e()<.5&&Fo(o,a,r-.25,t.H)}function E1(o){return o()}function js(o,t){const e=r0(t);e(o.stucco,-.02,t.len+.02,-.22,0,t.H,t.H+.55),e(o.painted,-.04,t.len+.04,-.25,.04,t.H+.55,t.H+.62)}function O0(o,t,e=1){const a=Math.max(.7,Math.min(2.2,e)),r=(.55+a)*.4,s=t.H-.06,u=(d,p)=>[t.p[0]+t.d[0]*d+t.n[0]*p,t.p[1]+t.d[1]*d+t.n[1]*p],c=u(-.05,.55),i=u(t.len+.05,.55),l=u(t.len+.05,-a),f=u(-.05,-a),h=Math.hypot(.55+a,r);o.roof.quadUV([c[0],s,c[1]],[i[0],s,i[1]],[l[0],s+r,l[1]],[f[0],s+r,f[1]],[0,0],[t.len+.1,0],[t.len+.1,h],[0,h]),o.soffit.quad([i[0],s-.05,i[1]],[c[0],s-.05,c[1]],[f[0],s+r-.05,f[1]],[l[0],s+r-.05,l[1]]),o.soffit.quad([c[0],s-.05,c[1]],[i[0],s-.05,i[1]],[l[0],s+r-.05,l[1]],[f[0],s+r-.05,f[1]]);const v=r0(t);for(let d=.18;d<t.len-.1;d+=.5)v(o.timberDark,d-.04,d+.04,0,.55-.12,s-.13,s-.05);v(o.timberDark,-.05,t.len+.05,.55-.08,.55-.02,s-.12,s-.02),v(o.eaveClay,-.05,t.len+.05,.55-.05,.55+.035,s-.025,s+.06);{const[d,p]=[t.p[0]+t.n[0]*.5800000000000001,t.p[1]+t.n[1]*.5800000000000001];for(let m=.1;m<0;m+=.21){const g=new Tt(.036,.04,.05,12,1,!1);g.rotateX(Math.PI/2),g.rotateY(Math.atan2(t.n[0],t.n[1])),g.translate(d+t.d[0]*m-t.n[0]*.028,s+.018,p+t.d[1]*m-t.n[1]*.028),P0.push(g)}}v(o.stucco,-.05,t.len+.05,-a-.14,-a+.02,t.H-.1,s+r),v(o.terra,-.06,t.len+.06,-a-.12,-a+.1,s+r-.02,s+r+.07),v(o.terra,-.06,t.len+.06,-a-.08,-a+.06,s+r+.07,s+r+.12);for(const d of[-.05,t.len+.05]){const p=u(d,.55),m=u(d,-a);o.stucco.quad([p[0],s-.05,p[1]],[m[0],s-.05,m[1]],[m[0],s+r-.03,m[1]],[p[0],s-.03,p[1]]),o.stucco.quad([p[0],s-.03,p[1]],[m[0],s+r-.03,m[1]],[m[0],s-.05,m[1]],[p[0],s-.05,p[1]])}}function l0(o,t,e,n,a,r,s,u){const c=new T0;c.moveTo(-e,n),c.lineTo(-r,n),c.lineTo(-r,s),c.absarc(0,s,r,Math.PI,0,!0),c.lineTo(r,n),c.lineTo(e,n),c.lineTo(e,a),c.lineTo(-e,a),c.lineTo(-e,n);const i=new D0(c,{depth:u,bevelEnabled:!1,curveSegments:28}),[l,f]=oe(o,t,0),h=new Ct().makeBasis(new Q(o.az,0,-o.ax),new Q(0,1,0),new Q(o.ax,0,o.az));return h.setPosition(l,0,f),i.applyMatrix4(h),i}function Se(o,t,e,n,a,r,s,u){const[c,i]=oe(t,(e+n)/2,(a+r)/2);o.obox(c,i,t.ax,t.az,n-e,r-a,s,u)}function Ws(o){const t=new Ge,e=new Ut;e.name="architecture";const n=new Ge,a={stucco:new Ge,painted:new Ge,glass:new Ge,timber:new Ge,timberDark:new Ge,ironG:new Ge,ironB:new Ge,terra:new Ge,eaveClay:new Ge,roof:new Ge,lantern:new Ge,ceramic:new Ge,rubber:new Ge,soffit:new Ge,pane:new Ge,awning:new Ge,shutterG:new Ge,coir:new Ge,hose:new Ge},r=[],s=[],u=[],c=[],i=tt(kt.origin,kt.along),l=[];h0=[],P0=[],Z0=[];const f=qs();for(const S of Ya)f.push([ft(S)]);const h=p1.filter(S=>!S.passage||S.passage==="Calle Elena covered walkway").map(S=>[ft(S.ring),...S.holes.map(ft)]);let v=[];try{v=Jo.difference(Jo.union(h[0],...h.slice(1)),...f)}catch(S){console.warn("pilot: clipping failed",S),v=h.map(I=>I)}const d=(S,I)=>{for(const H of p1)if(Nt(S,I,H.ring)){const B=c0(H.id)/4294967296;return H.floors>=2?5.75+B*.5:H.floors===1?3.15+B*.3:2.6}return 5.9};for(const S of v){const I=S[0];if(Math.abs(Y0(I))<1.5)continue;let H=0,B=0;for(const re of I)H+=re[0],B+=re[1];H/=I.length,B/=I.length;let q=d(H,B);if(!Nt(H,B,I)){const re=I[0],w=I[1];q=d((re[0]+w[0])/2+.01,(re[1]+w[1])/2+.01)}a.stucco.seed=c0(String(H.toFixed(1)))%997/997;const L=Ke(c0(H.toFixed(1)+"/"+B.toFixed(1)))()<.62,Y=S.map((re,w)=>{const b=re.slice(0,-1),E=Y0(b);return(w===0?E>0:E<0)?b:b.slice().reverse()});for(const re of Y)for(let w=0;w<re.length;w++){const b=re[w],E=re[(w+1)%re.length],G=E[0]-b[0],A=E[1]-b[1],_=Math.hypot(G,A);if(_<.05)continue;const K=[G/_,A/_],N=[K[1],-K[0]],[O,U]=Ue(ot,(b[0]+E[0])/2,(b[1]+E[1])/2);(O>-2&&O<32&&Math.abs(U)<12?n:a.stucco).quad([E[0],-.02,E[1]],[b[0],-.02,b[1]],[b[0],q,b[1]],[E[0],q,E[1]],0,-.02);const j=(b[0]+E[0])/2+N[0]*.5,$=(b[1]+E[1])/2+N[1]*.5;if(Xa(j,$))continue;let ae="back";for(const z of Mt)Kt(z,j,$).d<z.front+.6&&(ae="lane");j>Me.x0&&j<Me.x1&&$>Me.z0&&$<Me.z1&&(ae="pool");{const z=$>68?qo:Eo,F=z[0]-j,fe=z[1]-$,ue=Math.hypot(F,fe);ae==="back"&&ue<30&&(F*N[0]+fe*N[1])/ue>.55&&_>2.5&&(ae="pool")}const ee=ht(st[0],j,$,.6)||ht(st[1],j,$,.8)||ht(st[3],j,$,.8);ee&&(ae="back");const ne=_n(j,$)?To([...Object.values(a).map(z=>z.idx),h0,P0,s,Z0]):void 0,xe={p:b,d:K,n:N,len:_,H:q,kind:ae};let me=.2;{const z=(b[0]+E[0])/2,F=(b[1]+E[1])/2;for(;me<8&&Nt(z-N[0]*me,F-N[1]*me,I);)me+=.2}if(ae==="back"&&!ee&&re===Y[0]&&_>2.4){const z=(b[0]+E[0])/2+N[0]*1.6,F=(b[1]+E[1])/2+N[1]*1.6;let ue=z>S0.x0-12&&z<S0.x1+12&&F>S0.z0-12&&F<S0.z1+12&&!A1(v,z,F);for(const ze of st)ht(ze,z,F,.6)&&(ue=!1);ue&&_s(a,xe,Ke(c0("b"+b[0].toFixed(2)+","+b[1].toFixed(2))))}if(ae==="lane"||ae==="pool"){const z=Ke(c0(b[0].toFixed(2)+","+b[1].toFixed(2)));Ns(a,xe,z,s),z()<.35&&_>2&&u.push({p:b,q:E,n:N,top:Math.min(q,3.2)})}w<0||re!==Y[0]||(L||ae==="lane"||ae==="pool"?_>.8&&O0(a,xe,me/2-.05):_>.3&&js(a,xe)),ne==null||ne()}if(L&&Math.abs(Y0(I))>28&&Nt(H,B,I)){const re=Ke(c0("ch"+H.toFixed(1))),w=H+(re()-.5)*1.5,b=B+(re()-.5)*1.5;Nt(w,b,I)&&Ls(a,w,b,q-.1,1.7+re()*.5)}try{a.painted.horizontal(Y[0],q,!0,void 0,Y.slice(1))}catch{}}const p=_e,m=6.15,g=dt;a.painted.horizontal(At(p,0,g,-De-.26,De+.26),E0,!1),Se(a.stucco,p,0,g,-De-.3,De+.3,E0,m);const{risers:M,rampLength:y,rampAcross:k}=mt.level;Se(a.terra,p,M[2]+.04,g,-De,k[0],0,Te-.001),Se(a.terra,p,mt.level.rampLength,g,k[0],De,0,Te-.001),Se(a.terra,p,$e.a0,$e.a1,-$e.hw,$e.hw,0,Te-.001);const P=Te/M.length;for(let S=0;S<2;S++){const I=M[S];Se(a.painted,p,I,M[S+1],-De,k[0],0,(S+1)*P-.03),Se(a.terra,p,I+.04,M[S+1],-De,k[0],(S+1)*P-.03,(S+1)*P),Se(a.painted,p,I,I+.04,-De,k[0],(S+1)*P-.03,(S+1)*P+.004)}Se(a.painted,p,M[2],M[2]+.04,-De,k[0],0,Te+.004);{const S=k[0],I=De,H=oe(p,0,S),B=oe(p,0,I),q=oe(p,y,S),L=oe(p,y,I);a.rubber.quad([H[0],.005,H[1]],[B[0],.005,B[1]],[L[0],Te,L[1]],[q[0],Te,q[1]]),a.painted.quad([H[0],0,H[1]],[q[0],0,q[1]],[q[0],Te,q[1]],[H[0],.005,H[1]])}const x=[];x.push(l0(p,-.3,De+.3,0,m,De-.05,1.72,.3)),x.push(l0(p,g-.3,De+.3,Te-.01,m,1.15,Te+1.42,.32));for(const[S,I]of[[g-.36,g-.3],[g+.02,g+.08]])for(const H of[-1,1])Se(a.painted,p,S,I,H*1.15,H*De,Te+1.37,Te+1.45);for(const S of[-1,1])Se(a.painted,p,g-.36,g+.08,S*1.15-.04,S*1.15+.04,Te+1.37,Te+1.45);for(const S of[-1,1])Se(a.painted,p,-.36,-.28,S*(De-.05),S*(De+.3),1.67,1.75);const D=$e;Se(a.stucco,p,D.a0,D.a1+.3,-D.hw-.3,-D.hw,0,3.4),Se(a.stucco,p,D.a0,D.a1+.3,D.hw,D.hw+.3,0,3.4);const R=Jt.opening/2+Jt.pierWidth/2,se=Te+Jt.height,V=D.a1;for(const S of[-R,0,R]){const I=Jt.pierWidth/2;Se(a.painted,p,V-.13,V+.13,S-I,S+I,Te,se),Se(a.painted,p,V-.17,V+.17,S-I-.04,S+I+.04,se-.12,se)}Se(a.painted,p,V-.14,V+.14,-D.hw,D.hw,se,se+Jt.headHeight);for(const S of[-1,1]){const I=S*R/2,H=(R-Jt.pierWidth)/2;for(let B=-4;B<=4;B++){const q=I+B*(H-.02)/4;Se(a.ironG,p,V-.02,V+.02,q-.011,q+.011,Te+.04,se-.08)}for(const B of[.05,.95,1.84,2.05])Se(a.ironG,p,V-.034,V+.034,I-H,I+H,Te+B,Te+B+.045)}const W=nt,Z=Te+2.25;for(const S of[-1,1]){Se(a.stucco,p,W.a0,W.a1+.3,S*W.hw,S*(W.hw+.3),0,Z),Se(a.painted,p,W.a0,W.a1+.3,S*(W.hw-.04),S*(W.hw+.34),Z,Z+.07),Se(a.painted,p,W.a0+.3,W.a1-.3,S*W.path,S*(W.path+.1),Te,Te+.16);const I=oe(p,S>0?W.a0+.4:W.a1-.4,S*W.hw),H=oe(p,S>0?W.a1-.4:W.a0+.4,S*W.hw);u.push({p:I,q:H,n:[-p.cx*S,-p.cz*S],top:Z+.05});for(let B=W.a0+.6;B<W.a1-.4;B+=.6){const[q,L]=oe(p,B,S*(W.path+W.hw)/2+S*.05);c.push({x:q,z:L,nx:p.cx*S,nz:p.cz*S,width:W.hw-W.path-.12,lane:"garden",s:B})}}Se(a.terra,p,W.a0,W.a1+.3,-1.7,W.hw,0,Te-.001),Se(a.painted,p,W.a1,W.a1+.2,-1.7,W.hw,Te,Z),u.push({p:oe(p,D.a0+.2,D.hw),q:oe(p,D.a1-.2,D.hw),n:[-p.cx,-p.cz],top:3.4}),u.push({p:oe(p,D.a1-.2,-D.hw),q:oe(p,D.a0+.2,-D.hw),n:[p.cx,p.cz],top:3.4});const le=[],he=(S,I,H,B)=>{const[q,L]=oe(p,S,I);le.push(new ko(B,14,10).translate(q,Te+H,L))};for(const{side:S,along:I,width:H,height:B,bays:q}of Zo){const L=(A,_,K,N,O,U,ce)=>Se(A,p,_,K,S*De-Math.max(S*N,S*O),S*De-Math.min(S*N,S*O),Te+U,Te+ce),Y=I-H/2,re=I+H/2,w=6.55,b=v0/2,E=q[0]-b,G=q[1]+b;for(const[A,_]of[[0,E],[q[0]+b,Y-.1],[re+.1,q[1]-b],[G,w-.44],[w+.44,g]])L(a.painted,A,_,-eo-.06,0,-Te,2.65);L(a.painted,E,G,-.025,.016,-.04,X0),L(a.painted,Y-.1,re+.1,-.3,0,B+.08,2.65),a.painted.horizontal(At(p,Y-.1,re+.1,S*De,S*(De+.27)),Te+B+.08,!1),L(a.terra,Y-.1,re+.1,-.26,-.025,0,X0);for(const A of q){const _=A-b,K=A+b,N=eo,O=X0;L(a.terra,_,K,-N-.04,-.025,0,O);const U=new T0;U.moveTo(-b,2.1),U.quadraticCurveTo(0,2.32,b,2.1),U.lineTo(b,2.65),U.lineTo(-b,2.65),U.closePath();const ce=new D0(U,{depth:N+.05,bevelEnabled:!1,curveSegments:18}),[j,$]=oe(p,A,S*De+Math.min(S,0)*(N+.05));ce.applyMatrix4(new Ct().makeBasis(new Q(p.ax,0,p.az),new Q(0,1,0),new Q(p.cx,0,p.cz)).setPosition(j,Te,$));const ae=new Ie(ce,o.painted);ae.castShadow=ae.receiveShadow=!0,e.add(ae);const ee=(te,ne,xe,me,z,F,fe)=>L(te,A+ne,A+xe,me-N,z-N,O+F,O+fe);ee(a.timberDark,-b,b,-.07,-.015,0,2.14),ee(a.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const te of[-1,1])ee(a.timberDark,te*.438-.023,te*.438+.023,-.016,.036,0,2.045),ee(a.timber,te*.373-.036,te*.373+.036,.007,.026,.02,1.98);for(const te of[.02,.82,1.9])ee(a.timber,-.34,.34,.007,.026,te,te+.08);for(let te=0;te<6;te++){const ne=-.33+te*.11;ee(a.timberDark,ne,ne+.106,.008,.017,.1,1.9)}ee(a.glass,-.117,.117,.017,.02,1.23,1.49);for(const te of[-.11,0,.11])ee(a.ironG,te-.01,te+.01,.021,.047,1.18,1.54),ee(a.ironG,-.18,.18,.04,.059,1.35+te,1.37+te);he(A-.32,S*(De+N-.05),O+.86,.034),L(a.painted,A-.37,A+.37,-.82,-.14,O,O+.004);for(let te=0;te<9;te++){const ne=A-.32+.08*te;L(a.ceramic,ne-.026,ne+.026,-.207,-.155,O+.004,O+.006)}for(const te of[-1,1])for(let ne=0;ne<7;ne++){const xe=A+te*.327,me=-.28-ne*.08;L(a.ceramic,xe-.026,xe+.026,me,me+.05,O+.004,O+.006)}L(a.coir,A-.29,A+.29,-.81,-.22,O+.004,O+.019),L(a.painted,_,_+.022,-.46,-.38,1.16,1.25)}L(a.timberDark,Y-.1,re+.1,-.25,-.19,0,B+.08);for(const A of[Y,I]){const _=A+H/2;L(a.timberDark,A+.004,_-.004,-.19,-.16,.02,B);for(const[K,N]of[[.12,.79],[.9,B-.1]]){for(const[O,U]of[[0,.134],[.017,.126]]){const ce=A+.06+O,j=_-.06-O,$=K+O,ae=N-O;for(const ee of[ce,j-.017])L(a.timberDark,ee,ee+.017,-.16,-U,$,ae);for(const ee of[$,ae-.017])L(a.timberDark,ce+.017,j-.017,-.16,-U,ee,ee+.017)}L(a.timber,A+.1,_-.1,-.151,-.144,K+.04,N-.04)}}for(const A of[-.055,.055])he(I+A,S*(De+.132),.85,.03);L(a.painted,w-.44,w+.44,-.3,0,0,.97),L(a.painted,w-.44,w+.44,-.3,0,2.08,2.65),L(a.terra,w-.46,w+.46,-.25,.065,.96,1),L(a.timberDark,w-.44,w+.44,-.25,-.17,1,2.08),gt(a,L,w-.44,w,1,2.08,-.16),gt(a,L,w,w+.44,1,2.08,-.16),L(a.ceramic,Y-.245,Y-.115,0,.016,1.53,1.66),L(a.painted,5.58,5.9,0,.012,.17,.38);for(let A=0;A<5;A++)L(a.painted,5.62,5.86,.012,.025,.21+A*.03,.223+A*.03)}const pe=new Ie(n0(le),o.brass);pe.name="elena-brass-knobs",e.add(pe);const ye=mt.signs[0],[we,ke]=oe(p,Math.min(ye.along,y-ye.width/2-.05),De);l.push({x:we,z:ke,y:Te+ye.up,nx:-p.cx,nz:-p.cz,text:ye.text.join(" "),w:ye.width});const Pe=mt.hatch;Se(a.painted,p,Pe.along-Pe.width/2,Pe.along+Pe.width/2,De-.025,De,Pe.up-Pe.height/2,Pe.up+Pe.height/2);for(const S of[mt.lantern.along,6.95])bo(a,p,S,E0);{const S=oe(p,-.3,De+.3),I=oe(p,-.3,-De-.3),H=I[0]-S[0],B=I[1]-S[1],q=Math.hypot(H,B),L=[H/q,B/q];O0(a,{p:S,d:L,n:[L[1],-L[0]],len:q,H:m})}{const S=Ft.gateway,I=S.opening[1],H=S.thickness/2,B=new T0;B.moveTo(-I-.16,0),B.lineTo(-I,0),B.lineTo(-I,S.archSpring),B.absellipse(0,S.archSpring,I,S.archCrown-S.archSpring,Math.PI,0,!0,0),B.lineTo(I,0),B.lineTo(I+.16,0),B.lineTo(I+.16,S.top-.13),B.quadraticCurveTo(0,S.top+.13,-I-.16,S.top-.13);const q=new D0(B,{depth:S.thickness,bevelEnabled:!1,curveSegments:24});q.rotateY(Math.atan2(Xe.ax,Xe.az));const[L,Y]=oe(Xe,-H,0);q.translate(L,0,Y),x.push(q);const re=new T0,w=S.top-.13;re.moveTo(-.98,w-.02),re.quadraticCurveTo(0,w+.27,.98,w-.02),re.lineTo(.98,w+.065),re.quadraticCurveTo(0,w+.355,-.98,w+.065);const b=new D0(re,{depth:.42,bevelEnabled:!1,curveSegments:24}),[E,G]=oe(Xe,-.21,0);b.rotateY(Math.atan2(Xe.ax,Xe.az)).translate(E,0,G),x.push(b);for(const[j,$,ae]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const ee=ae/2;Se(a.ironB,Xe,j-ee,j+ee,$-ee,$+ee,0,.004),Se(a.rubber,Xe,j-ee+.011,j+ee-.011,$-ee+.011,$+ee-.011,.004,.007),Se(a.ironB,Xe,j-.016,j+.016,$-.04,$+.04,.007,.009)}for(const j of S.points){const $=Ue(Xe,j[0],j[1])[1],ae=Math.sign($),ee=(ue,ze,Ye,Qe,xt,ct,Gt)=>Se(ue,Xe,ze,Ye,Math.min(Qe*ae,xt*ae),Math.max(Qe*ae,xt*ae),ct,Gt);ee(a.stucco,-H,H,I+.15,Math.abs($),0,S.height),ee(a.painted,-H-.025,H+.025,I+.14,Math.abs($),1.99,2.06);for(let ue=0;ue<=8;ue++){const ze=-.9+.091*ue,Ye=ue===0||ue===8?.018:.009;ee(a.ironG,ze-Ye,ze+Ye,I-.044,I-.016,.045,1.99)}for(const ue of[.045,.26,1.01,1.78,1.96])ee(a.ironG,-.92,-.15,I-.05,I,ue,ue+.032);for(const ue of[.23,1.54])ee(a.ironB,-.22,-.1,I-.06,I+.04,ue,ue+.07);const te=ae>0?1.36:1.15;ee(a.painted,.13,8.75,te,te+.18,0,ae>0?2.78:1.88),ee(a.painted,.13,8.75,te-.025,te+.205,1.87,1.94);const ne=ae>0?2.55:1.02,xe=ae>0?1.62:1.07;ee(a.timberDark,ne,ne+xe,te-.03,te,.62,2.02);for(let ue=0;ue<28;ue++)ee(a.timber,ne,ne+xe,te-.045,te-.03,.63+ue*.049,.67+ue*.049);ee(a.painted,ne-.065,ne+xe+.065,te-.22,te,.51,.6),ee(a.terra,ne-.08,ne+xe+.08,te-.24,te,.6,.635);for(let ue=0;ue<=12;ue++){const ze=ne+xe*ue/12;ee(a.ironG,ze-.011,ze+.011,te-.212,te-.19,.63,2.07)}for(const ue of[.7,1.46,2.04]){ee(a.ironG,ne,ne+xe,te-.22,te-.18,ue,ue+.028);for(const ze of[ne,ne+xe])ee(a.ironG,ze-.012,ze+.012,te-.2,te,ue,ue+.028)}for(const ue of[1.3,2.2,4.7,5.6,6.5,7.4])ee(a.painted,ue-.4,ue+.4,.79,te,0,.31),ee(a.coir,ue-.36,ue+.36,.84,te-.05,.31,.32);const[me,z]=oe(Xe,.16,ae*1.01),[F,fe]=oe(Xe,.16,ae*2.38);u.push({p:[me,z],q:[F,fe],n:[-Xe.ax,-Xe.az],top:2.42,base:1.65})}const A=So.walls.find(j=>j.id==="elena-north-corner-patio-wall");for(let j=0;j<2;j++){const $=A.points[j],ae=A.points[j+1],ee=Math.hypot(ae[0]-$[0],ae[1]-$[1]),te=[(ae[0]-$[0])/ee,(ae[1]-$[1])/ee],ne=[te[1],-te[0]],xe={p:$,d:te,n:ne,H:A.height},me=r0(xe);me(a.stucco,j===1?.012:-.12,ee,-A.thickness,0,0,A.height),me(a.painted,-.14,ee+.14,-A.thickness-.03,.04,A.height,A.height+.065);const z=(F,fe=0)=>[$[0]+F*te[0]+fe*ne[0],$[1]+F*te[1]+fe*ne[1]];if(j)sa(a,me,L0.lamp.at,L0.lamp.y-.33,s,xe);else{const{centre:F,y:fe,tileW:ue,words:ze,gap:Ye}=L0.sign,[Qe,xt]=z(F-.04);l.push({x:Qe,z:xt,y:fe,nx:ne[0],nz:ne[1],text:ze.join(" "),w:ze.join("").length*ue+2*Ye});const ct=A.doors[0],Gt=Math.hypot(ct.at[0]-$[0],ct.at[1]-$[1]);for(let m0=0;m0<10;m0++){const g0=Gt+ct.width*(m0/10-.5);me(a.timberDark,g0,g0+ct.width/10-.003,0,.046,0,ct.height)}me(a.ironB,Gt-.07,Gt-.035,.04,.1,1.07,1.14)}for(const F of L0.climbers.filter(fe=>fe.segment===j))u.push({p:z(F.from),q:z(F.to),n:ne,top:F.base+F.height-.17,base:F.base,stemAt:j===0?.36:void 0})}const _=kt.doorWidth/2;Se(a.painted,i,-2.5/2,kt.wallWidth/2,-.09,.09,0,kt.wallHeight+kt.rise);for(const j of kt.steps){Se(a.painted,i,-j.width/2,j.width/2,j.front,j.back,0,j.top-.02);for(let $=0;$<6;$++){const ae=j.width*($/6-.5);Se(a.terra,i,ae,ae+j.width/6-.004,j.front,j.back-.004,j.top-.02,j.top)}}for(let j=0;j<9;j++){const $=_*(2*j/9-1);Se(a.timberDark,i,$,$+2*_/9-.003,-.115,-.086,kt.rise,kt.rise+kt.doorHeight)}for(const j of[-_-kt.frame.width,_])Se(a.painted,i,j,j+kt.frame.width,-.15,.1,0,2.36);Se(a.painted,i,-.55,.55,-.19,.14,2.35,2.425),Se(a.ironB,i,.21,.27,-.165,-.11,1.31,1.37);const K=So.walls.find(j=>j.id==="cervantes-north-garden-wall-west"),[N,O]=K.points,U=tt(O,[N[0]-O[0],N[1]-O[1]]),ce=Math.hypot(N[0]-O[0],N[1]-O[1]);Se(a.painted,U,0,ce,-.11,.11,0,K.height+Ae),Se(a.painted,U,0,ce,-.14,.14,K.height+Ae,K.height+Ae+.065);for(const j of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])u.push({p:oe(U,j,-.13),q:oe(U,j+2.12,-.13),n:[-U.cx,-U.cz],top:2.75,base:1.25});for(const j of[-.535,-.175])Se(a.ironB,Ze,-1.015,-.665,j-.175,j+.175,0,.004),Se(t,Ze,-1.004,-.676,j-.164,j+.164,.004,.006);Xt.forEach((j,$)=>{const ae=Ae*($+1)/Xt.length;Se(a.painted,Ze,j,Xt[$+1]??it,.02,.78,0,ae-.005),Se(t,Ze,j-.016,j+.095,.01,.78,ae-.043,ae+.004)})}Ps(a,o,e,l,u);const Ce=He,C=6.05;Se(a.stucco,Ce,bt,rt,-Fe-.3,-Fe,0,C),Se(a.stucco,Ce,bt,rt,Fe,Fe+.3,0,C),Se(a.painted,Ce,bt,rt,-Fe,Fe,Pt,Pt+.25),Se(a.stucco,Ce,bt,rt,-Fe-.3,Fe+.3,C-.2,C),a.soffit.horizontal(At(Ce,bt,rt,-Fe,Fe),Pt,!1),x.push(l0(Ce,bt-.3,Fe+.3,0,C,Fe-.1,Ae+1.48,.3)),x.push(l0(Ce,rt-.3,Fe+.3,0,C,1.1,Ae+1.73,.3));{const[S,I]=oe(Ce,3.4,0);bo(a,Ce,3.4,Pt),r.push({x:S,y:Pt-.39,z:I}),s.push({x:S,y:Pt-.39,z:I,hanging:!0});const H=oe(Ce,bt-.3,-Fe-.3),B=oe(Ce,bt-.3,Fe+.3),q=B[0]-H[0],L=B[1]-H[1],Y=Math.hypot(q,L),re=[q/Y,L/Y];O0(a,{p:H,d:re,n:[re[1],-re[0]],len:Y,H:C});const w=oe(Ce,1.68,Fe-.01);l.push({x:w[0],y:Ae+1.74,z:w[1],nx:-Ce.cx,nz:-Ce.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const b of[-1,1]){const E=(G,A,_,K,N,O,U)=>Se(G,Ce,A,_,b*Fe-Math.max(b*K,b*N),b*Fe-Math.min(b*K,b*N),Ae+O,Ae+U);E(a.painted,bt,7.1,0,.045,0,.14),E(a.timberDark,2.24,3.96,0,.084,0,2.3),E(a.painted,2.18,4.02,0,.26,0,.095),E(a.terra,2.23,3.97,.08,.24,.095,.11);for(const G of[2.33,3.11]){E(a.timber,G,G+.76,.084,.11,.11,2.22);for(const[A,_]of[[.2,.86],[.97,2.13]])E(a.timberDark,G+.08,G+.68,.11,.132,A,_),E(a.timber,G+.11,G+.65,.132,.145,A+.035,_-.035)}for(const G of[3.02,3.16])E(a.ironB,G,G+.034,.11,.19,.92,.98);E(a.timberDark,5.13,5.91,0,.035,1,2.08);for(let G=0;G<18;G++)E(a.timber,5.16,5.88,.035,.056,1.04+.055*G,1.08+.055*G);E(a.terra,5.08,5.96,0,.13,.96,1)}}{const S=Mt.find(G=>G.id==="miguel-inner"),I=S.pts[S.pts.length-2],H=S.pts[S.pts.length-1],B=tt(I,[H[0]-I[0],H[1]-I[1]]),q=Math.hypot(H[0]-I[0],H[1]-I[1]);x.push(l0(B,q-.6,2.6,0,3.6,.85,Ae+2,.35));for(const G of[-1,1]){const A=(N,O,U,ce,j,$,ae)=>Se(N,Be,O,U,G>0?ce:-j,G>0?j:-ce,Ae+$,Ae+ae);A(a.painted,-.36,vt-.94,1.27,1.55,0,3.4),A(a.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const N of[1.14,1.85]){for(const[O,U]of[[.12,.84],[.95,2.15]])A(a.timber,N,N+.65,1.18,1.2,O,U);A(a.ironB,N+.53,N+.58,1.13,1.19,.89,.95)}A(a.painted,1.03,2.63,1.03,1.265,0,.08);const _=oe(Be,vt-1,G*.54),K=oe(Be,vt-1,G*1.7);u.push({p:_,q:K,n:[-Be.ax,-Be.az],top:3.28,base:2.48})}a.soffit.horizontal(At(Be,-.35,vt,-1.27,1.27),Pt,!1),Se(a.painted,Be,-.35,vt,-1.4,1.4,Pt,Pt+.24);for(const G of[2.55,7.35])bo(a,Be,G,Pt);for(const G of[-1,1]){const A=1.27*G,_=Math.min(A,A-G*.05),K=Math.max(A,A-G*.05);Se(a.timberDark,Be,6.35,7.26,_,K,Ae,Ae+2.14);for(let N=0;N<3;N++)Se(a.timber,Be,6.43,7.18,_-.02,K+.02,Ae+.16+N*.63,Ae+.71+N*.63)}x.push(l0(Be,vt-1.18,1.55,0,4,1.05,Ae+1.68,.24));const L=oe(B,q-.6,2.6),Y=oe(B,q-.6,-2.6),re=Y[0]-L[0],w=Y[1]-L[1],b=Math.hypot(re,w),E=[re/b,w/b];O0(a,{p:L,d:E,n:[E[1],-E[0]],len:b,H:3.6})}const J=(S,I)=>{const[H,B]=Ue(Ze,S,I);return H>-.95&&H<4.3&&B<0},de=(S,I)=>A1(v,S,I),ve=(S,I)=>ht(st[1],S,I,.35)||ht(st[2],S,I,.35)||ht(st[3],S,I,.35)||ht(st[0],S,I,.1);for(const S of Mt){let I=0;for(let H=0;H+1<S.pts.length;H++){const B=S.pts[H],q=S.pts[H+1],L=Math.hypot(q[0]-B[0],q[1]-B[1]),Y=[(q[0]-B[0])/L,(q[1]-B[1])/L];for(const re of[-1,1]){const w=[-Y[1]*re,Y[0]*re],b=.3;let E=null,G=null;const A=K=>{if(E===null)return;const N=E,O=K,U=B[0]+Y[0]*((N+O)/2)+w[0]*(S.hw+.06),ce=B[1]+Y[1]*((N+O)/2)+w[1]*(S.hw+.06),j=Q1(U,ce);if(S.id==="cervantes"&&re>0&&(H===2||H===1&&N>L-1.3)){E=null;return}if(S.id==="cervantes"&&H===2){const $=(ee,te,ne)=>[B[0]+Y[0]*ee+w[0]*te,ne,B[1]+Y[1]*ee+w[1]*te],ae=[N,...N<it&&O>it?[it]:[],O];for(let ee=1;ee<ae.length;ee++){const te=ae[ee-1],ne=ae[ee],xe=.18+Ae*Math.min(1,te/it),me=.18+Ae*Math.min(1,ne/it),z=re>0?.75:.87,F=1.62-z;a.painted.quad($(te,z,xe),$(te,F,xe),$(ne,F,me),$(ne,z,me)),a.painted.quad($(te,z,0),$(te,z,xe),$(ne,z,me),$(ne,z,0)),a.painted.quad($(ne,F,0),$(ne,F,me),$(te,F,xe),$(te,F,0))}E=null;return}a.painted.obox(U,ce,Y[0],Y[1],O-N,.12,0,j+.2),E=null},_=K=>{if(G===null)return;const N=G,O=K;if(O-N>.5){const U=S.front+.13,ce=B[0]+Y[0]*((N+O)/2)+w[0]*U,j=B[1]+Y[1]*((N+O)/2)+w[1]*U,$=S.id==="cervantes"&&Po(ce,j)?To([a.stucco.idx,a.painted.idx]):void 0,ae=1.85;a.stucco.obox(ce,j,Y[0],Y[1],O-N,.26,-.02,ae),a.painted.obox(ce,j,Y[0],Y[1],O-N+.02,.32,ae,ae+.06),a.painted.obox(ce,j,Y[0],Y[1],O-N,.2,ae+.06,ae+.12),$==null||$();const ee=[B[0]+Y[0]*N+w[0]*S.front,B[1]+Y[1]*N+w[1]*S.front],te=[B[0]+Y[0]*O+w[0]*S.front,B[1]+Y[1]*O+w[1]*S.front];u.push({p:ee,q:te,n:[-w[0],-w[1]],top:ae+.1})}G=null};for(let K=0;K<L;K+=b){const N=K+b/2,O=B[0]+Y[0]*N+w[0]*(S.hw+.06),U=B[1]+Y[1]*N+w[1]*(S.hw+.06);let ce=!de(O,U)&&!ve(O,U);for(const Qe of Mt)Qe!==S&&Kt(Qe,O,U).d<Qe.hw+.1&&(ce=!1);for(const Qe of st)ht(Qe,O,U,.05)&&(ce=!1);O>Me.x0&&O<Me.x1&&U>Me.z0&&U<Me.z1&&(ce=!1);const j=S.id==="pool-link"||S.id==="elena-north"&&N<K1+8.8,$=S.id==="cervantes"&&re>0&&Math.abs(Ue(i,O,U)[0])<.72,ae=S===Z1||S===Xo&&(H>0||N>29.6||N<(re>0?18.6:10)),ee=S.id==="cervantes"&&re<0&&J(O,U);($||j||ae||ee)&&(ce=!1);const te=S.id==="cervantes"&&Po(O,U);ce&&!te&&E===null&&(E=K),(!ce||te)&&A(K);const ne=B[0]+Y[0]*N+w[0]*(S.front+.15),xe=B[1]+Y[1]*N+w[1]*(S.front+.15);let me=!de(ne,xe)&&!ve(ne,xe)&&!_o(ne,xe,.3);for(const Qe of Mt)Qe!==S&&Kt(Qe,ne,xe).d<Qe.front+.05&&(me=!1);Math.hypot(ne+145.08,xe-52.69)<3.3&&(me=!1),(ae||ee||j||S.id==="elena-north"&&re>0&&N>33||S.id==="cervantes"&&re>0&&I+N>12.5)&&(me=!1),me&&G===null&&(G=K),me||_(K);const z=(S.hw+.15+S.front)/2,F=B[0]+Y[0]*N+w[0]*z,fe=B[1]+Y[1]*N+w[1]*z,[ue,ze]=Ue(Ze,F,fe);!(ue>-.8&&ue<4.2&&ze<-.7&&ze>-3)&&ce&&!de(F,fe)&&!_o(F,fe,.1)&&Math.round(N/b)%2===0&&c.push({x:F,z:fe,nx:w[0],nz:w[1],width:S.front-S.hw-.2,lane:S.id,s:I+N})}A(L),_(L)}I+=L}}a.painted.obox((Me.x0+Me.x1)/2,Me.z1+.1,1,0,Me.x1-Me.x0,.2,0,.5);const ie=(S,I,H=!0,B="")=>{if(!S.vertexCount)return;const q=new Ie(S.build(),I);q.castShadow=H,q.receiveShadow=!0,q.name=B,e.add(q)};ie(n,oa(),!0,"eva-whitewash"),ie(a.stucco,o.stucco,!0,"stucco"),ie(a.painted,o.painted,!0,"painted"),ie(a.glass,o.glass,!1,"glass"),ie(a.timber,o.timber,!0,"timber"),ie(a.timberDark,o.timberDark,!0,"timberDark"),ie(a.ironG,o.ironGreen,!0,"ironG"),ie(a.ironB,o.ironBlack,!0,"ironB"),ie(a.terra,o.terracotta,!0,"terra"),ie(a.eaveClay,o.pot,!0,"eave-course"),ie(a.roof,o.roof,!0,"roof"),ie(a.soffit,o.painted,!1,"soffit"),ie(a.lantern,o.lanternPane,!1,"lantern"),ie(a.pane,o.lanternPane,!1,"lantern-panes");{const S=new ko(.032,12,8);for(const I of r){const H=new Ie(S,o.bulb);H.position.set(I.x,I.y,I.z),H.scale.set(1,1.35,1),e.add(H)}}if(h0.length){const S=new Ie(n0(h0),o.ironBlack);S.castShadow=!0,S.receiveShadow=!0,S.name="lantern-iron",e.add(S)}if(P0.length){const S=new Ie(n0(P0),o.terracotta);S.castShadow=!0,S.receiveShadow=!0,S.name="tile-mouths",e.add(S)}ie(t,o.junctionStone,!0,"elena-inserts"),ie(a.ceramic,o.ceramicBlue,!1,"ceramic"),ie(a.awning,o.awning,!0,"awnings"),ie(a.shutterG,o.timberGreen,!0,"shutters-green"),ie(a.coir,o.coir,!1,"doormats"),ie(a.hose,o.hose,!0,"hose"),ie(a.rubber,o.rubber,!1,"rubber");for(const[S,I]of x.entries()){const H=new Ie(I,S<2?o.painted:o.stucco);H.castShadow=!0,H.receiveShadow=!0,e.add(H)}{const[S,I]=oe(_e,dt/2,0),[H,B]=oe(He,rt/2,0),q=Y=>Math.min(Math.hypot(Y[0]-S,Y[1]-I),Math.hypot(Y[0]-H,Y[1]-B)),L=Z0.slice().sort((Y,re)=>q(Y)-q(re)).slice(0,24);be.uStains.value.forEach((Y,re)=>L[re]?Y.set(L[re][0],L[re][1],L[re][2],L[re][3]):Y.set(0,0,0,0))}return{group:e,masses:v,lanterns:s,climbers:u,beds:c,signs:l,bulbs:r}}function Us(){return{stucco:g1(),stuccoWarm:g1(new ge(1,.97,.92),"stuccoWarm"),painted:es(),glass:ss(),timber:W0(new ge(.3,.15,.07),"timber"),timberDark:W0(new ge(.16,.085,.045),"timberDark"),timberBench:W0(new ge(.11,.07,.045),"timberBench"),ironGreen:Ro(new ge(.035,.085,.055),"ironGreen"),ironBlack:Ro(new ge(.018,.018,.02),"ironBlack"),terracotta:os(),rubber:as(),roof:ns(),leaves:vo("leaves",.72),bracts:vo("bracts",.6),fronds:vo("fronds",.5),bark:w1(),palmBark:w1(new ge(.24,.19,.13),"palmbark"),pot:is(),ceramicBlue:to(null,new ge(.55,.62,.78),"ceramicBlue"),ceramicWhite:to(null,new ge(.8,.8,.76),"ceramicWhite"),coping:cs(),steel:fs(),water:hs(),poolTile:ds(),awning:rs(),lantern:x1(7),lanternPane:ps(),bulb:x1(55),foliageCore:us(),brass:ls(),lawnLime:je({key:"elena-rim",surface:`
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
}`}),junctionStone:je({key:"elena-aggregate",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise(wp*410.);
  float stone = smoothstep(.20,.66,vnoise(wp*295.));
  s.albedo = mix(vec3(.138,.127,.11),vec3(.66,.64,.58),stone)*(.82+.40*grit);
  s.rough=.94;
  s.height=.001*(grit+stone);
  return s;
}`}),lawn:je({key:"elena-turf",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise2(wp.xz * 138.);
  float dry = smoothstep(0.36,0.77,fbm2(wp.xz*1.24)+0.15*(grain-0.52));
  s.albedo = mix(vec3(0.095,0.175,0.042),vec3(0.30,0.235,0.087),dry)*(0.68+0.58*grain);
  s.rough=0.94;
  s.height=grain*0.003;
  return s;
}`}),cushion:i0(new ge(.72,.68,.6),"cushion"),lounger:i0(new ge(.75,.74,.72),"loungerframe"),lifeRing:i0(new ge(.75,.12,.06),"lifering"),lifeRingWhite:i0(new ge(.8,.8,.78),"liferingw"),soil:i0(new ge(.12,.08,.05),"soil"),timberGreen:W0(new ge(.035,.11,.06),"timberGreen"),coir:vs(),hose:i0(new ge(.03,.22,.06),"hose"),soilMound:ms()}}function q1(o,t,e,n){const a=new Ge,r=new Ge,s=new Ge;s.horizontal(t,Xn);const u=t.map(([i,l],f)=>{const[h,v]=t[(f+t.length-1)%t.length],[d,p]=t[(f+1)%t.length],m=Math.hypot(p-v,d-h);return(g,M)=>[i+(p-v)*g/m,M,l-(d-h)*g/m]});let c=0;for(let i=0;i<t.length;i++){const l=(i+1)%t.length,f=u[i],h=u[l],v=c+Math.hypot(t[i][0]-t[l][0],t[i][1]-t[l][1]);r.quadUV(f(0,-.4),h(0,-.4),h(0,0),f(0,0),[c,-.4],[v,-.4],[v,0],[c,0]);const d=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let p=1;p<d.length;p++){const m=d[p-1],g=d[p];a.quadUV(f(...m),h(...m),h(...g),f(...g),[c,0],[v,0],[v,.03],[c,.03])}c=v}for(const[i,l,f]of[[r,e.poolTile,"mosaic"],[a,e.coping,"coping"],[s,e.water,"water"]]){const h=new Ie(i.build(),l);h.name=n+"-"+f,h.receiveShadow=!0,h.castShadow=f==="coping",o.add(h)}}function Vs(o){const t=new Ut;t.name="pool-gardens";const e=[];q1(t,Yo,o,"north"),q1(t,Ho,o,"middle");const n=[],a=(g,M=.022)=>{const y=new Ca(g.map(k=>new Q(...k)));n.push(new Ea(y,g.length*7,M,10,!1))},r=(g,M)=>{n.push(new Tt(.055,.07,.028,16).translate(g,.014,M))};function s(g,M,y){const[k,P]=y,x=M[0]-g[0],D=M[1]-g[1],R=Math.hypot(x,D);for(const se of[-1,1]){const[V,W]=se<0?g:M,Z=k+x*se/2,le=P+D*se/2;r(V,W),a([[V,0,W],[V,.59,W],[(V+Z)/2,.79,(W+le)/2],[Z,.56,le],[Z,-.96,le]]),e.push({x:V,z:W,r:.09})}for(const se of[-.12,-.44,-.76])n.push(new A0(R,.028,.1).rotateY(-Math.atan2(D,x)).translate(k,se,P))}s([-178.11,23.3],[-177.61,23.28],[-177.88,22.37]),s([-172.45,17.46],[-172,17.43],[-172.72,16.35]),s([-134.86,92.71],[-134.94,92.21],[-134.17,92.55]);for(const[g,M,y,k]of[[-179.26,17.59,.44,.898],[-125.17,87.38,.25,.968]])for(const P of[-.35,.35]){const x=(R,se)=>[g+R*y-P*k,se,M+R*k+P*y],D=x(-.35,0);r(D[0],D[2]),a([D,x(-.35,.68),x(-.21,.86),x(.12,.8),x(.95,.39),x(1.11,.21),x(1.11,-.74)]),e.push({x:D[0],z:D[2],r:.08})}for(const g of[90.21,90.59])r(-121.7,g),a([[-121.7,0,g],[-121.7,1.8,g],[-121.7-.03,1.99,g],[-121.7-.19,2.13,g],[-121.7-.33,2.13,g],[-121.7-.36,2.09,g]],.024),n.push(new Tt(.031,.068,.046,20).translate(-121.7-.36,2.07,g)),n.push(new Tt(.027,.03,.07,16).rotateZ(Math.PI/2).translate(-121.7-.041,1.04,g)),e.push({x:-121.7,z:g,r:.07});const u=new Ge;u.box(-136.69,0,92.81,-136.31,.006,93.19);const c=new Tt(.14,.14,.008,48).translate(-135.1,.004,93.7),i=new Ie(n0([u.build(),c]),o.coping);i.receiveShadow=!0,t.add(i);const l=new Tt(.15,.15,.006,48).translate(-136.5,.009,93),f=new Tt(.012,.012,.003,12).translate(-135.02,.009,93.7),h=new Ie(n0([l,f]),o.ironBlack);h.receiveShadow=!0,t.add(h);for(const g of[.054,.079,.104,.129])n.push(new _0(g,.004,6,48).rotateX(Math.PI/2).translate(-136.5,.013,93));for(let g=0;g<4;g++)n.push(new A0(.27,.005,.008).rotateY(g*Math.PI/4).translate(-136.5,.014,93));n.push(new Tt(.042,.042,.01,24).translate(-136.5,.015,93));const v=[],d=[];for(const[g,M]of[[-181.36,16],[-170.94,16.86],[-178.35,24.68],[-121.37,89.15],[-135.77,95.35]]){const y=Math.atan2((M>80?-128.57:-176.66)-g,(M>80?91.95:20.09)-M);r(g,M),n.push(new Tt(.025,.031,1.23,12).translate(g,.615,M));const k=P=>P.translate(0,0,.104).rotateY(y).translate(g,.92,M);n.push(new A0(.042,.04,.21).rotateY(y).translate(g+.08*Math.sin(y),1.135,M+.08*Math.cos(y))),v.push(k(new _0(.287,.064,14,56)));for(let P=0;P<4;P++)d.push(k(new _0(.287,.066,14,6,.32).rotateZ(P*Math.PI/2-.16))),d.push(k(new _0(.351,.006,6,16,Math.PI/2).rotateZ(P*Math.PI/2)));e.push({x:g,z:M,r:.13})}for(const[g,M]of[[n,o.steel],[v,o.lifeRing],[d,o.lifeRingWhite]]){const y=new Ie(n0(g),M);y.castShadow=y.receiveShadow=!0,t.add(y)}const p=new Ge,m=new Ge;p.box(-.55,0,-.45,.55,.51,.45),p.box(-.575,.51,-.475,.575,.57,.475);for(const g of[-1,1]){const M=g*.265;m.box(M-.235,.048,.45,M+.235,.477,.454);for(let y=0;y<10;y++)p.box(M-.228,.062+.04*y,.454,M+.228,.09+.04*y,.472);m.box(M-.02,.38,.471,M+.02,.42,.485)}for(const[g,M]of[[p,o.painted],[m,o.ironBlack]]){const y=new Ie(g.build(),M);y.position.set(-171.28,0,19.6),y.rotation.y=40.1*Math.PI/180,y.castShadow=y.receiveShadow=!0,t.add(y)}return e.push({x:-171.28,z:19.6,r:.72}),{group:t,obstacles:e}}function Bs(o,t){const n=Math.max(96,Math.round(512/t*.22)),a=document.createElement("canvas");a.width=512,a.height=n;const r=a.getContext("2d");r.fillStyle="#e9e6dc",r.fillRect(0,0,512,n);const s=Math.max(1,Math.round(t/.15));r.strokeStyle="rgba(120,120,110,0.55)",r.lineWidth=2;for(let c=1;c<s;c++)r.beginPath(),r.moveTo(c/s*512,0),r.lineTo(c/s*512,n),r.stroke();if(r.strokeStyle="#1d3f8f",r.lineWidth=n*.06,r.strokeRect(n*.07,n*.07,512-n*.14,n-n*.14),r.fillStyle="#1d3f8f",r.font="600 "+Math.round(n*.5)+"px Georgia, 'Times New Roman', serif",r.textAlign="center",r.textBaseline="middle",r.fillText(o,512/2,n*.54,512*.86),o==="CALLE ELENA 18 36"){r.clearRect(0,0,512,n);let c=0;for(const i of o.split(" ")){const l=i.length*34;r.fillStyle="#14181e",r.fillRect(c,15,l,66),r.fillStyle="#faf9ed",r.font="bold 44px Georgia, serif",r.fillText(i,c+l/2,50,l-6),c+=l+12}}if(o==="CALLE DE ELENA"||o==="CALLE MIGUEL 1 19"){const c=o.includes("MIGUEL"),i=512/o.length;r.clearRect(0,0,512,n),r.font="bold "+Math.round(n*.81)+"px Georgia, serif",[...o].forEach((l,f)=>{l!==" "&&(r.fillStyle=c?"#181923":"#fffced",r.fillRect(f*i+1,0,i-2,n),r.fillStyle=c?"#fffced":"#171827",r.fillText(l,(f+.5)*i,n*.54,i-5))})}const u=new Vo(a);return u.colorSpace=F1,u.anisotropy=4,u}function H0(o,t=18){return new U1(o.map(([e,n])=>new et(e,n)),t)}function Os(o,t){const e=new Ut;e.name="props";const n=[],a=[];for(const l of t.signs){const f=l.text.length<=3?.18:.22,h=new V1(l.w,f),v=to(Bs(l.text,l.w),new ge(.8,.8,.76),"sign-"+l.text.replace(/\s/g,"")),d=new Ie(h,v);d.position.set(l.x+l.nx*.012,l.y,l.z+l.nz*.012),d.lookAt(l.x+l.nx,l.y,l.z+l.nz),e.add(d)}const r=H0([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),s=H0([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),u=H0([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),c=H0([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),i=(l,f,h,v,d="none",p=!1)=>{const m=new Ie(p?u:v?r:s,p?o.ceramicBlue:o.pot);m.position.set(l,f+.03,h);const g=new Ie(c,o.pot);g.position.set(l,f,h),g.scale.setScalar(v?1:.7),g.receiveShadow=!0,e.add(g),m.rotation.y=l*3.1,m.castShadow=!0,m.receiveShadow=!0,e.add(m);const M=v?.5:p?.55:.31;n.push({x:l,y:f+M+(v?.45:.26),z:h,r:v?.48:.28,n:v?520:180,flower:d}),a.push({x:l,z:h,r:v?.38:.25})};for(const l of[-1,1]){const[f,h]=oe(_e,8.25,l);i(f,Te,h,!0)}for(const[l,f]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[h,v]=oe(_e,l,f);i(h,Te,v,!1);for(let d=0;d<3;d++){const[p,m]=oe(_e,l+.24*d,f);n.push({x:p,y:Te+.81+d*.23+(f>0?.12:0),z:m,r:.34+.03*d,n:235})}}for(const[l,f,h]of[[1.78,-Fe+.35,!0],[1.68,Fe-.35,!0],[5.6,-Fe+.3,!1]]){const[v,d]=oe(He,l,f);i(v,Ae,d,h,"none",!h)}for(const l of[-1,1]){const[f,h]=oe(Be,vt-1.72,l*.86);i(f,Ae,h,!1,"red")}for(const[l,f]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])i(l,0,f,!1,"red");{const l=new Ge,[f,h]=oe(He,5.75,Fe-.28),v=He.ax,d=He.az;for(let m=-2;m<=2;m++)l.obox(f+He.cx*m*.082,h+He.cz*m*.082,v,d,1.5,.074,.42,.46);for(const m of[.55,.67,.79])l.obox(f+He.cx*.17,h+He.cz*.17,v,d,1.5,.045,m,m+.105);for(const m of[-.65,.65])l.obox(f+v*m,h+d*m,v,d,.06,.4,0,.42),l.obox(f+v*m+He.cx*.17,h+d*m+He.cz*.17,v,d,.05,.05,.42,.9);const p=new Ie(l.build().translate(0,Ae,0),o.timberBench);p.castShadow=!0,p.receiveShadow=!0,e.add(p),a.push({x:f+v*.5,z:h+d*.5,r:.35},{x:f-v*.5,z:h-d*.5,r:.35})}return{group:e,balls:n,obstacles:a}}const Hs=`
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
}`,$s=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function Ys(o){const t=new Ut;t.name="motes";const e=[];for(const a of o){const r=new Float32Array(a.n*3),s=new Float32Array(a.n*4);for(let d=0;d<a.n;d++)s[d*4]=Math.random(),s[d*4+1]=Math.random(),s[d*4+2]=Math.random(),s[d*4+3]=Math.random();const u=new Rt;u.setAttribute("position",new t1(r,3)),u.setAttribute("aSeed",new t1(s,4));const c=a.a1-a.a0,i=a.c1-a.c0,l=new Uo({vertexShader:Hs,fragmentShader:$s,uniforms:{uTime:be.uTime,uSunColor:be.uSunColor,tShadow:{value:null},uShadowMat:{value:new Ct},uBoxMin:{value:new Q(0,a.y0,0)},uBoxSize:{value:new Q(c,a.y1-a.y0,i)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:qa,depthWrite:!1,transparent:!0}),f=new Ra(u,l);f.frustumCulled=!1;const[h,v]=oe(a.f,a.a0,a.c0);f.matrixAutoUpdate=!1,f.matrix.makeBasis(new Q(a.f.ax,0,a.f.az),new Q(0,1,0),new Q(a.f.cx,0,a.f.cz)),f.matrix.setPosition(h,0,v),f.renderOrder=20,t.add(f),e.push(l)}return{group:t,bind:(a,r)=>{const s=a.shadow.map;for(const u of e)u.uniforms.tShadow.value=s?s.texture:null,u.uniforms.uShadowMat.value.copy(a.shadow.matrix),u.uniforms.uPx.value=r,u.uniforms.uBias.value=Math.abs(a.shadow.bias)*1.5+3e-4,u.visible=!!s}}}const Qt=[];async function Xs(o,t,e){const n=new Ut;n.name="world";const a=Us(),r=()=>new Promise(C=>setTimeout(C,0));t(.05,"Laying the terracotta");const s=()=>new Dt,u=C=>({value:new Dt(C.ox,C.oz,C.ax,C.az)}),c={uEva:u(jt),uSouth:u(yt),uGateway:{value:new Dt(Xe.ox,Xe.oz,Xe.ax,Xe.az)},uLaneA:{value:Array.from({length:16},s)},uLaneB:{value:Array.from({length:16},s)},uRectA:{value:Array.from({length:8},s)},uRectB:{value:Array.from({length:8},s)},uRectC:{value:Array.from({length:8},s)},uMatA:{value:Array.from({length:4},s)},uDeck:{value:new Dt(Me.x0,Me.x1,Me.z0,Me.z1)}};let i=0;for(const C of Mt){let J=0;for(let de=0;de+1<C.pts.length&&i<c.uLaneA.value.length;de++){const ve=C.pts[de],ie=C.pts[de+1];c.uLaneA.value[i].set(ve[0],ve[1],ie[0],ie[1]),c.uLaneB.value[i].set(C.hw,C.front,J,C.kind),J+=Math.hypot(ie[0]-ve[0],ie[1]-ve[1]),i++}}st.forEach((C,J)=>{c.uRectA.value[J].set(C.f.ox,C.f.oz,C.f.ax,C.f.az),c.uRectB.value[J].set(C.a0,C.a1,C.c0,C.c1),c.uRectC.value[J].set(C.kind,C.y,0,0)}),Qt.length=0;{const{along:C,across:J}=mt.pebbleMat,[de,ve]=oe(_e,(C[0]+C[1])/2,(J[0]+J[1])/2);Qt.push([de,ve,(C[1]-C[0])/2,Math.atan2(_e.az,_e.ax)]);const[ie,S]=oe(Be,4.85,0);Qt.push([ie,S,.76,Math.atan2(Be.az,Be.ax)]);const[I,H]=oe(He,4.9,0);Qt.push([I,H,.8,Math.atan2(He.az,He.ax)])}Qt.forEach((C,J)=>c.uMatA.value[J].set(C[0],C[1],C[2],C[3]));const l=ts(c),f=new Ie(new V1(170,170).rotateX(-Math.PI/2),l);f.position.set(-160,0,50),f.receiveShadow=!0,f.name="ground",n.add(f);{const C=new Rt,J=[[1,dt,-De,.12],[mt.level.rampLength,dt,.12,De],[dt,$e.a1,-$e.hw,$e.hw],[nt.a0,nt.a1+.3,-1.7,nt.hw]],de=[],ve=[];for(const[I,H,B,q]of J){const L=de.length/3;for(const[Y,re]of[[I,B],[H,B],[H,q],[I,q]]){const[w,b]=oe(_e,Y,re);de.push(w,Te,b)}ve.push(L,L+2,L+1,L,L+3,L+2)}if(C.setAttribute("position",new Oe(de,3)),C.setAttribute("normal",new Oe(de.map((I,H)=>H%3===1?1:0),3)),C.setAttribute("uv",new Oe(new Array(de.length/3*2).fill(0),2)),C.setIndex(ve),C.computeVertexNormals(),C.getAttribute("normal").getY(0)<0){for(let I=0;I<ve.length;I+=3)[ve[I+1],ve[I+2]]=[ve[I+2],ve[I+1]];C.setIndex(ve),C.computeVertexNormals()}const S=new Ie(C,l);S.receiveShadow=!0,n.add(S)}await r();const h=new Ge,v=(C,J,de,ve,ie,S,I=S)=>{const H=(B,q,L)=>{const[Y,re]=oe(C,B,q);return[Y,L,re]};h.quad(H(J,ve,S),H(J,ie,S),H(de,ie,I),H(de,ve,I))},d=-1.075;v(Ze,0,it,d,.02,0,Ae);const[p,m]=oe(Ze,0,d),[g,M]=oe(Ze,it,d),y=[-Ze.cx,0,-Ze.cz];h.tri(h.vertex([p,0,m],y,0,0),h.vertex([g,Ae,M],y,it,Ae),h.vertex([g,0,M],y,it,0)),Xt.forEach((C,J)=>v(Ze,C,Xt[J+1]??it,.02,.77,Ae*(J+1)/Xt.length)),n.add(xs(a,l)),v(Ze,it,$1,-1.12,1.12,Ae);const k=(C,J=!1)=>{const de=I=>Ue(Ze,...oe(He,I,C))[1],ve=J?rt:(-1.12-de(0))/(de(1)-de(0)),[ie,S]=oe(He,ve,C);return[ie,Ae+(J?.001:0),S]};h.quad(k(-Fe),k(Fe),k(Fe,!0),k(-Fe,!0)),v(jt,0,Ne.end,-.64,Ne.across[0],0,.5),Ne.risers.forEach((C,J)=>v(jt,C,Ne.risers[J+1]??Ne.end,Ne.across[0],Ne.across[1],.5*(J+1)/Ne.risers.length));const P=Mt.find(C=>C.id==="miguel-inner");for(let C=1;C<P.pts.length;C++){const[J,de]=P.pts[C-1],[ve,ie]=P.pts[C],S=tt([J,de],[ve-J,ie-de]);v(S,-.07,Math.hypot(ve-J,ie-de)+.07,-1.15,1.15,Ae+5e-4*C)}const x=(C,J)=>{const[de,ve]=oe(Be,-.35,C);if(J)return[de,Ae+.002,ve];const S=(-1.5-Ue(ot,de,ve)[1])/(Be.ax*ot.cx+Be.az*ot.cz);return[de+Be.ax*S,Ae,ve+Be.az*S]};h.quad(x(-1.27,!0),x(1.27,!0),x(1.27,!1),x(-1.27,!1));const D=new Ie(h.build(),l);D.receiveShadow=!0,D.name="cervantes-upper-lane",n.add(D),t(.2,"Raising the walls");const R=Ws(a);R.signs.push(...Za),n.add(R.group),n.add(ks(a,e.foliageDensity)),await r(),t(.45,"Filling the pools");const se=Vs(a);n.add(se.group);const V=Os(a,R);n.add(V.group),await r();const W=[...se.obstacles,...V.obstacles],Z=(C,J)=>{const[de,ve]=Ue(_e,C,J);if(de>=$e.a1-.34&&de<=nt.a1&&Math.abs(ve)<nt.hw)return!1;const ie=de>dt-.55?1.15:De;let S=de>=-1.38&&de<$e.a1-.34&&Math.abs(ve)<ie-.22;if(Co(de,ve,.22)&&(S=!0),de>=0&&de<$e.a1&&Math.abs(ve)<De&&!S)return!1;for(const G of Mt){const A=Kt(G,C,J);A.d<=G.hw-.05&&A.s>=G.walk[0]&&A.s<=G.walk[1]&&(S=!0)}if(!S)for(const G of st)ht(G,C,J,-.22)&&(S=!0);!S&&C>Me.x0+.25&&C<Me.x1&&J>Me.z0+.25&&J<Me.z1-.25&&(S=!0),!S&&C>-137.65&&C<-119.7&&J>85.8&&J<99.3&&(S=Ao(C,J)||C>-137.58+Math.max(0,J-89.43)*.45&&C<-121&&J>86.3&&J<98);const[I,H]=Ue(ro,C,J);I>=-.56&&I<4.28&&Math.abs(H)<.31&&(S=!0);const[B,q]=Ue(jt,C,J);if(B>=0&&B<Ne.end&&(q<-.6||q>Ne.across[1])&&Math.abs(q)<1.4||B>2.4&&B<3.7&&Math.abs(q)>.61&&Math.abs(q)<1.4||(S=$a(C,J)??S,Ln(C,J)||!S&&!In(C,J))||J>89&&J<101&&C<-134&&C>-140&&(Nt(C,J,Io)||Va(C,J,Io)<.22))return!1;const[L,Y]=Ue(Be,C,J);if(L>vt-1.39&&L<vt-.78&&Math.abs(Y)>.8&&Math.abs(Y)<1.8||L>-.78&&L<.1&&Math.abs(Y)>.63&&Math.abs(Y)<1.9)return!1;const[re,w]=Ue(Xe,C,J);if(re>-1&&re<.4&&Math.abs(w)>.51&&Math.abs(w)<3.9)return!1;const[b,E]=Ue(He,C,J);if(Math.abs(b-rt+.15)<.36&&Math.abs(E)>.9&&Math.abs(E)<Fe+.3||b>bt-.48&&b<bt+.15&&Math.abs(E)>1.14&&Math.abs(E)<1.94||Bn(C,J,.38)||Vn(C,J,.38))return!1;for(const G of W)if(Math.hypot(C-G.x,J-G.z)<G.r+.2)return!1;return!0};t(.6,"Training the bougainvillea");const le=Es(a,R,e.foliageDensity,(C,J,de)=>_o(C,J,de),V.balls);n.add(le.group);for(const C of le.obstacles)W.push(C);await r();const he=[];for(const C of R.lanterns.filter(J=>J.hanging)){const J=new Ga(16761993,1.3,6.5,2);J.position.set(C.x,C.y-.9,C.z),J.castShadow=!1,n.add(J),he.push(J)}const pe=[];{const[C,J]=oe(_e,dt/2,0);pe.push([C,J,_e.ax,_e.az,dt/2,De,E0,2.4]);const[de,ve]=oe(He,(rt+bt)/2,0),[ie,S]=oe(Be,vt/2,0);pe.push([ie,S,Be.ax,Be.az,vt/2,1.27,Pt,1.5]),pe.push([de,ve,He.ax,He.az,(rt-bt)/2,Fe,Pt,2.2])}pe.forEach((C,J)=>{be.uCoverA.value[J].set(C[0],C[1],C[2],C[3]),be.uCoverB.value[J].set(C[4],C[5],C[6],C[7])});const ye=pe.map(C=>({cx:C[0],cz:C[1],ax:C[2],az:C[3],halfLen:C[4]+1.2,halfWidth:C[5]+.2,height:C[6]+.2,density:.2}));{const C=$e.a0,J=nt.a1,[de,ve]=oe(_e,(C+J)/2,0);ye.push({cx:de,cz:ve,ax:_e.ax,az:_e.az,halfLen:(J-C)/2,halfWidth:$e.hw+.2,height:3.6,density:.18})}const we=(C,J)=>{for(const de of pe){const ve=C-de[0],ie=J-de[1],S=ve*de[2]+ie*de[3],I=-ve*de[3]+ie*de[2];if(Math.abs(S)<de[4]&&Math.abs(I)<de[5]+.1)return Math.min(1,(de[4]-Math.abs(S))/2)}return 0},ke=(C,J)=>{for(const ie of Qt){const S=C-ie[0],I=J-ie[1],H=Math.cos(ie[3]),B=Math.sin(ie[3]);if(Math.abs(H*S+B*I)<ie[2]&&Math.abs(-B*S+H*I)<(ie===Qt[0]?.6:ie[2]*.86))return"pebble"}const[de,ve]=Ue(_e,C,J);if(Co(de,ve)&&Math.abs(ve)>De)return"tile";if(de>0&&de<1.65&&ve>.12&&ve<De)return"rubber";for(const ie of st)if(ht(ie,C,J)&&ie.kind===2)return"glaze";if(Ao(C,J)||J>85&&C>-139)return"deck";for(const ie of Mt)if(Kt(ie,C,J).d<ie.hw&&ie.kind===2)return"glaze";return"tile"},Pe=Ys([{f:_e,a0:.2,a1:dt,c0:-De+.05,c1:De-.05,y0:Te+.1,y1:E0-.1,n:1400},{f:_e,a0:dt,a1:nt.a1,c0:-1.7,c1:nt.hw,y0:Te+.1,y1:3.3,n:1600}]);n.add(Pe.group),o.add(n),t(1,"Ready");const Ce=[...le.emitters,{x:qo[0],z:qo[1],kind:"pool"},{x:Eo[0],z:Eo[1],kind:"pool"}];return{group:n,mats:a,arch:R,walkable:Z,groundY:Q1,surfaceAt:ke,coverAt:we,airs:ye,lights:he,emitters:Ce,motes:Pe}}class Ks{constructor(t){X(this,"x",0);X(this,"z",0);X(this,"yaw",0);X(this,"pitch",0);X(this,"eye",1.62);X(this,"y",0);X(this,"vx",0);X(this,"vz",0);X(this,"phase",0);X(this,"crouchT",0);X(this,"yawVel",0);X(this,"dip",0);X(this,"lastGround",0);X(this,"onStep",null);X(this,"speed",0);this.env=t}teleport(t,e,n,a,r){this.x=t,this.z=e,this.yaw=n*Math.PI/180,this.pitch=a*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(t,e),this.y=r!==void 0?r-this.eye:this.lastGround}update(t,e,n){var y;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(t,.001)*.15;const a=e.crouch?1:0;this.crouchT+=(a-this.crouchT)*Math.min(1,t*8);const r=e.crouch?.75:e.run?2.7:1.4,s=Math.sin(this.yaw),u=-Math.cos(this.yaw),c=Math.cos(this.yaw),i=Math.sin(this.yaw);let l=s*e.move.y+c*e.move.x,f=u*e.move.y+i*e.move.x;const h=Math.hypot(l,f);h>1&&(l/=h,f/=h);const v=l*r,d=f*r,p=h>.01?7:9;this.vx+=(v-this.vx)*Math.min(1,t*p),this.vz+=(d-this.vz)*Math.min(1,t*p);const m=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*t/.08));for(let k=0;k<m;k++){const P=this.vx*t/m,x=this.vz*t/m,D=this.x+P,R=this.z+x;this.env.walkable(D,R)?(this.x=D,this.z=R):this.env.walkable(D,this.z)?(this.x=D,this.vz*=.5):this.env.walkable(this.x,R)?(this.z=R,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}this.speed=Math.hypot(this.vx,this.vz);const g=this.env.groundY(this.x,this.z);Math.abs(g-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=g,this.y+=(g-this.y)*Math.min(1,t*10),this.dip*=Math.exp(-t*7);const M=this.phase;this.phase+=this.speed*t*(e.run?2.15:2.6),Math.floor(M/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((y=this.onStep)==null||y.call(this,this.speed))}apply(t,e,n){const a=this.eye-(this.eye-1.05)*this.crouchT,r=e,s=Math.min(1,this.speed/2.7),u=Math.abs(Math.sin(this.phase))*(.022+.03*s)*r*Math.min(1,this.speed/.6),c=Math.sin(this.phase)*.012*r*Math.min(1,this.speed/.6),i=Math.sin(n*1.6)*.004*r,l=Math.cos(this.yaw),f=Math.sin(this.yaw);t.position.set(this.x+l*c,this.y+a+u+i-this.dip*r,this.z+f*c),t.rotation.order="YXZ";const h=Ia.clamp(-this.yawVel*.012,-.05,.05)*r+Math.sin(this.phase*.5)*.004*r*s;t.rotation.set(this.pitch+Math.sin(n*.9)*.002*r,-this.yaw,h)}}function R1(o,t,e=!1){const n=Math.floor(o.sampleRate*t),a=o.createBuffer(2,n,o.sampleRate);for(let r=0;r<2;r++){const s=a.getChannelData(r);let u=0,c=0,i=0;for(let l=0;l<n;l++){const f=Math.random()*2-1;e?(u=.99765*u+f*.099,c=.963*c+f*.2965,i=.57*i+f*1.0526,s[l]=(u+c+i+f*.1848)*.18):s[l]=f}}return a}function G1(o,t,e){const n=Math.floor(o.sampleRate*t),a=o.createBuffer(2,n,o.sampleRate);for(let r=0;r<2;r++){const s=a.getChannelData(r);for(let u=0;u<n;u++){const c=u/o.sampleRate;s[u]=(Math.random()*2-1)*Math.pow(1-c/t,3)*.5}for(const u of e){const c=Math.floor((u+r*.0031)*o.sampleRate);c<n&&(s[c]+=.6*(1-u/t))}}return a}class Zs{constructor(t){X(this,"ctx",null);X(this,"master");X(this,"dry");X(this,"wetIn");X(this,"wetOut");X(this,"passageSend");X(this,"courtSend");X(this,"noise");X(this,"pink");X(this,"cicadas",[]);X(this,"pools");X(this,"poolGain");X(this,"poolPanner");X(this,"outside");X(this,"nextSong",0);X(this,"nextVoice",0);X(this,"birds");X(this,"whistle");X(this,"enabled",!0);this.pools=t.filter(e=>e.kind==="pool"),this.birds=t.filter(e=>e.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e,e.resume(),this.noise=R1(e,3),this.pink=R1(e,6,!0);const n=e.createBiquadFilter();n.type="highpass",n.frequency.value=36;const a=e.createDynamicsCompressor();a.threshold.value=-18,a.ratio.value=3,this.master=e.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,e.currentTime,.18),this.master.connect(n).connect(a).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.outside=e.createGain(),this.outside.connect(this.dry),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const r=e.createConvolver();r.buffer=G1(e,.75,[.009,.018,.027,.041,.055]);const s=e.createConvolver();s.buffer=G1(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(r).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(s).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(t){t&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=t,this.ctx&&this.master.gain.setTargetAtTime(t?.9:0,this.ctx.currentTime,.1)}loop(t,e=1){const n=this.ctx.createBufferSource();return n.buffer=t,n.loop=!0,n.playbackRate.value=e,n.loopStart=Math.random()*.5,n.start(0,Math.random()*t.duration),n}panner(t,e,n,a=3,r=1.2){const s=this.ctx.createPanner();return s.panningModel="HRTF",s.distanceModel="inverse",s.refDistance=a,s.rolloffFactor=r,s.positionX.value=t,s.positionY.value=e,s.positionZ.value=n,s}beds(){const t=this.ctx;{const a=this.loop(this.pink,1),r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.4;const s=t.createGain();s.gain.value=.016;const u=t.createOscillator();u.frequency.value=.07;const c=t.createGain();c.gain.value=.009,u.connect(c).connect(s.gain),u.start(),a.connect(r).connect(s).connect(this.outside)}for(const[a,r,s]of[[-214,8.3,.67],[-75,11.8,.84]]){const u=t.createBiquadFilter();u.type="lowpass",u.frequency.value=750,u.Q.value=-3;const c=t.createGain();c.gain.value=.037;const i=t.createOscillator();i.frequency.value=1/r;const l=t.createGain();l.gain.value=.022,i.connect(l).connect(c.gain);const f=t.createGain();f.gain.value=420,i.connect(f).connect(u.frequency),i.start(),this.loop(this.pink,s).connect(u).connect(c).connect(this.panner(a,0,250,85,.35)).connect(this.outside)}const e=this.birds,n=[];for(const a of e)n.every(r=>Math.hypot(r.x-a.x,r.z-a.z)>12)&&n.push(a);for(const a of n.slice(0,7)){const r=this.loop(this.noise,1),s=t.createBiquadFilter();s.type="bandpass",s.frequency.value=4200+Math.random()*2500,s.Q.value=6;const u=t.createGain();u.gain.value=0;const c=t.createOscillator();c.type="square",c.frequency.value=55+Math.random()*60;const i=t.createGain();i.gain.value=.5,c.connect(i).connect(u.gain),c.start();const l=t.createGain();l.gain.value=0;const f=this.panner(a.x,3.5,a.z,2.5,1.4);r.connect(s).connect(u).connect(l).connect(f),f.connect(this.dry),f.connect(this.wetIn),this.cicadas.push({g:l,p:f,x:a.x,z:a.z})}{const a=this.loop(this.noise,.5),r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=600,r.Q.value=3,this.poolGain=t.createGain(),this.poolGain.gain.value=0;const s=t.createOscillator();s.frequency.value=.6;const u=t.createGain();u.gain.value=300,s.connect(u).connect(r.frequency),s.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),a.connect(r).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=t.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=t.currentTime+.65}song(t,e){const n=this.ctx,a=this.nextVoice;this.nextVoice=1-a;const r=this.birds.filter(f=>{const h=Math.hypot(t-f.x,e-f.z);return h>5&&h<17}),s=r[Math.floor(Math.random()*r.length)]??this.birds[0];if(!s){this.nextSong=1/0;return}const u=this.panner(s.x,4.4,s.z,8,.65);u.connect(this.outside);const c=.91+Math.random()*.18;let i=n.currentTime+.04;const l=(f,h,v,d,p)=>{const m=n.createOscillator();m.setPeriodicWave(this.whistle);const g=f*(.9+Math.random()*.2);m.frequency.setValueAtTime(h*c,i),m.frequency.exponentialRampToValueAtTime(v*c,i+g*.32),m.frequency.exponentialRampToValueAtTime(d*c,i+g*.86),m.frequency.exponentialRampToValueAtTime(d*c*.92,i+g);const M=n.createGain();M.gain.setValueAtTime(0,i);const y=p*(2+Math.random()*.5);M.gain.linearRampToValueAtTime(y,i+.012),M.gain.exponentialRampToValueAtTime(y*.65,i+g*.62),M.gain.linearRampToValueAtTime(0,i+g),m.connect(M).connect(u),m.start(i),m.stop(i+g),i+=g+.008+Math.random()*.014};if(!a)l(.19,1740,2310,2100,.021),l(.1,2040,1790,1590,.016),i+=.08+Math.random()*.12,l(.13,1470,1690,2590,.019),Math.random()<.7&&l(.15,2610,2490,1780,.014);else{l(.095,2980,3550,2460,.012),i+=.1;const f=3+Math.floor(Math.random()*4);for(let h=0;h<f;h++){const v=3420-h*95;l(.062,v,v*1.15,v*.75,.012-h*.001)}}this.nextSong=i+2.2+Math.random()*4.8}step(t,e,n){if(!this.ctx||!this.enabled)return;const a=this.ctx,r=a.currentTime,s=a.createBufferSource();s.buffer=this.noise;const u=a.createBiquadFilter(),c=a.createBiquadFilter(),i=a.createGain(),l=(n?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);let f=.06;switch(t){case"glaze":u.type="bandpass",u.frequency.value=3200,u.Q.value=1.5,f=.09;break;case"pebble":u.type="bandpass",u.frequency.value=2200,u.Q.value=.6,f=.12;break;case"rubber":u.type="lowpass",u.frequency.value=320,u.Q.value=.7,f=.08;break;case"deck":u.type="bandpass",u.frequency.value=1500,u.Q.value=1,f=.05;break;default:u.type="bandpass",u.frequency.value=2400,u.Q.value=1.1,f=.06}if(c.type="peaking",c.frequency.value=350,c.gain.value=8,i.gain.setValueAtTime(0,r),i.gain.linearRampToValueAtTime(.32*l,r+.004),i.gain.exponentialRampToValueAtTime(.001,r+f),s.playbackRate.value=.94+Math.random()*.12,s.connect(u).connect(c).connect(i),i.connect(this.dry),i.connect(this.wetIn),s.start(r,Math.random()*2,f+.02),t==="pebble")for(let h=1;h<3;h++){const v=a.createBufferSource();v.buffer=this.noise;const d=a.createGain();d.gain.setValueAtTime(0,r+h*.025),d.gain.linearRampToValueAtTime(.12*l,r+h*.025+.003),d.gain.exponentialRampToValueAtTime(.001,r+h*.025+.04),v.connect(u),v.connect(d).connect(this.dry),v.start(r+h*.025,Math.random()*2,.05)}}update(t,e,n,a,r,s){if(!this.ctx)return;const u=this.ctx,c=u.listener,i=u.currentTime;c.positionX&&(c.positionX.setTargetAtTime(t,i,.05),c.positionY.setTargetAtTime(e,i,.05),c.positionZ.setTargetAtTime(n,i,.05),c.forwardX.setTargetAtTime(Math.sin(a),i,.05),c.forwardY.value=0,c.forwardZ.setTargetAtTime(-Math.cos(a),i,.05),c.upX.value=0,c.upY.value=1,c.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*r,i,.3),this.courtSend.gain.setTargetAtTime(.25*(1-r),i,.3),this.cicadas.forEach((h,v)=>{const d=Math.max(0,Math.sin(s*(.09+v*.013)+v*2.1));h.g.gain.setTargetAtTime(.019*d*d*(1-.6*r),i,.5)});let l=1/0,f;for(const h of this.pools){const v=Math.hypot(t-h.x,n-h.z);v<l&&(l=v,f=h)}f&&(this.poolPanner.positionX.value=f.x,this.poolPanner.positionZ.value=f.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-l/14),i,.4),this.outside.gain.setTargetAtTime(1-r*.59,i,.32),this.enabled&&i>=this.nextSong&&this.song(t,n)}}const Qs={x0:-130,x1:34,z0:90,z1:245},$0=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"}],Le=o=>document.getElementById(o);function x0(o,t){Le("loader-bar").style.width=Math.round(o*100)+"%",Le("loader-text").textContent=t}function No(o){const t=Le("fatal");t.hidden=!1,t.innerHTML="<div><h2>The pilot cannot start</h2><p>"+o+"</p></div>",Le("loader").hidden=!0}const Js=()=>new Promise(o=>requestAnimationFrame(()=>o()));function er(o,t){if(ht(st[1],o,t)||ht(st[2],o,t))return"Calle Elena · covered walkway";if(ht(st[3],o,t))return"Calle Miguel · covered passage";if(o>-139&&o<-118&&t>85.2)return"Middle pool";if(o>Me.x0&&o<Me.x1&&t>Me.z0&&t<Me.z1)return"North pool";let e="",n=9;for(const a of Mt){const r=Kt(a,o,t).d;r<n&&(n=r,e=a.name)}return e}async function tr(){var me;const o=on(),t=$0.find(z=>{var F;return z.id===((F=o.cam)==null?void 0:F.toUpperCase())}),e=t?$0[0]:zo[0];t||En();{const z=new URLSearchParams(location.search);z.get("el")&&(u0.el=Number(z.get("el"))),z.get("az")&&(u0.az=Number(z.get("az")))}w0&&document.body.classList.add("touch"),o.hud||document.body.classList.add("nohud");const n=Le("view"),a=new h1(o.time?{time:o.time}:{});o.quality?a.value.quality=o.quality:w0&&!localStorage.getItem("villacana-pilot-settings-v2")&&(a.value.quality=h1.defaultQuality(!0)),(o.cam||!o.hud)&&(a.value.flashlight=!1);let r;try{r=new Mn(n,()=>a.value)}catch(z){No("WebGL 2 is required. "+z.message);return}if(!r.caps.webgl2||!r.caps.halfFloat){No("This browser lacks WebGL 2 with half-float render targets.");return}r.debug=o.debug;const s=r.renderer,u=new Wo,c=new _a(62,16/9,.05,400);u.add(c),x0(.05,"Lighting the sky");const i=new Cn(s);u.add(i.dome);const l=new La(16777215,1);l.castShadow=!0,u.add(l,l.target),r.sun=l;const f=new Fa(16773596,0,22,.42,.55,1.6);f.position.set(.12,-.18,0),f.target.position.set(0,-.3,-4),c.add(f,f.target);let h=e.shafts??1;r.viewEV=e.ev??0;let v=c1(a.value.time);const d=()=>{v=c1(a.value.time),l.color.copy(v.colour),l.intensity=be.uSunIntensity.value,r.sunColor.copy(v.colour).multiplyScalar(be.uSunIntensity.value/7),r.shaftGain=(a.value.time==="golden"?3.45:1)*h,r.flare=a.value.time==="midday"?.5:1,qn(l,v.dir,o0[a.value.quality].shadowSize,t&&Qs),s.shadowMap.needsUpdate=!0,i.refreshEnvironment(u);const z=Math.max(.1,Math.sin(v.sun.elevation*Math.PI/180)),F=be.uSunIntensity.value*Math.pow(z,.6)*.42*(1+.9*be.uSkyWarm.value);be.uGroundBounce.value.setRGB(v.colour.r*.4*F,v.colour.g*.26*F,v.colour.b*.17*F)},p=o0[a.value.quality];r.setQuality(p);const m=()=>Math.min(window.devicePixelRatio||1,2),g=()=>o.w&&o.h?[o.w,o.h]:[window.innerWidth,window.innerHeight],M=()=>{const[z,F]=g();r.fit(z,F,o.w?1:m()),c.aspect=z/F,c.fov=z<F?78:62,c.updateProjectionMatrix()};M(),d(),x0(.15,t?"Building the Paseo":"Building Calle Elena"),await Js();const y=t?null:Wn().catch(z=>(console.warn("Miguel banana unavailable",z),null)),k=t?await(await fa(async()=>{const{buildCoast:z}=await import("./index-LekTH-f8.js");return{buildCoast:z}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildCoast(u):await Xs(u,(z,F)=>x0(.15+.7*z,F),p),P=await y;P&&((me=k.group.getObjectByName("W1"))==null||me.add(P)),r.setAirBoxes(k.airs),s.shadowMap.needsUpdate=!0;const x=new Ks({walkable:k.walkable,groundY:k.groundY}),D=new Zs(k.emitters);D.setEnabled(a.value.sound);const R=t??tn(o.cam),se=(z,F=!0)=>{x.teleport(z.x,z.z,z.yaw,z.pitch,z.y);const fe=z.time??"golden";F&&(r.viewEV=z.ev??0);const ue=z.sunEl??NaN,ze=z.sunAz??NaN,Ye=F?z.warm??0:be.uSkyWarm.value,Qe=!(Object.is(Ht.el,ue)&&Object.is(Ht.az,ze))||Ye!==be.uSkyWarm.value;if(be.uSkyWarm.value=Ye,F&&(h=z.shafts??1,r.shaftGain=(a.value.time==="golden"?3.45:1)*h,Ht.el=ue,Ht.az=ze),F&&(!o.time&&a.value.time!==fe||Qe)){o.time||(a.value.time=fe),d();const ct=document.getElementById("s-time");ct&&(ct.value=fe)}if(r.glareWorld=null,r.glareAmt=0,F&&z.glare){x.apply(c,0,0),c.updateMatrixWorld();const Gt=new Q(z.glare[0]*2-1,z.glare[1]*2-1,.5).unproject(c).sub(c.position).normalize();r.glareWorld=c.position.clone().addScaledVector(Gt,11),r.glareAmt=z.glare[2]}const xt=Le("compare");xt.src="photos-ref/"+z.photo+".jpg"};se(R??e,!!R),x.apply(c,0,0),x0(.92,"Compiling shaders"),await s.compileAsync(u,c),x0(1,"Ready"),Le("loader").hidden=!0;let V=o.autostart||!o.hud?"play":"title",Z=!!R&&(!o.hud||o.autostart)&&!o.hud;const le=new Set,he={move:new et,run:!1,crouch:!1,lookDX:0,lookDY:0};let pe=!1,ye=!1;const we={id:-1,x:0,y:0,cx:0,cy:0},ke={id:-1,x:0,y:0};let Pe=!1,Ce=0,C=0;const J=.0022,de=Le("hud"),ve=Le("panel"),ie=Le("title"),S=z=>{const F=Le("toast");F.textContent=z,F.classList.add("show"),clearTimeout(S.h),S.h=window.setTimeout(()=>F.classList.remove("show"),1800)},I=z=>{V=z,ie.hidden=z!=="title",de.hidden=z==="title"||!o.hud,ve.hidden=z!=="pause",z!=="play"&&document.pointerLockElement&&document.exitPointerLock()};I(V);const H=()=>{V==="play"&&a.value.sound&&D.start()};window.addEventListener("click",H),window.addEventListener("pointerdown",H),window.addEventListener("touchend",H,{passive:!0});const B=()=>{if(!(w0||!o.hud))try{const z=n.requestPointerLock();z&&typeof z.catch=="function"&&z.catch(()=>{})}catch{}};Le("explore").addEventListener("click",()=>{Z=!1,I("play"),B()});const q=()=>I("pause");Le("title-gear").addEventListener("click",q),Le("btn-pause").addEventListener("click",q),Le("panel-close").addEventListener("click",()=>I(ie.hidden||V!=="title"?"play":"title")),Le("btn-resume").addEventListener("click",()=>{I("play"),B()}),Le("btn-restart").addEventListener("click",()=>{se(e),I("play"),B(),S(t?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&V==="play"&&!w0&&I("pause")}),n.addEventListener("click",()=>{V==="play"&&!document.pointerLockElement&&B()}),window.addEventListener("keydown",z=>{var F,fe;z.repeat||H(),le.add(z.code),z.code==="Escape"&&(V==="pause"?(I("play"),B()):V==="play"&&I("pause")),V==="play"&&(z.code==="KeyF"&&!z.shiftKey&&(a.set("flashlight",!a.value.flashlight),S(a.value.flashlight?"Torch on":"Torch off")),z.code==="KeyF"&&z.shiftKey&&((fe=(F=document.documentElement).requestFullscreen)==null||fe.call(F)),z.code==="KeyG"&&(a.set("bounce",!a.value.bounce),S(a.value.bounce?"Bounced light on":"Bounced light off")),z.code==="KeyC"&&(pe=!pe),z.code==="KeyP"&&O())}),window.addEventListener("keyup",z=>le.delete(z.code)),window.addEventListener("blur",()=>le.clear()),document.addEventListener("mousemove",z=>{V==="play"&&(document.pointerLockElement===n?(he.lookDX+=z.movementX*J,he.lookDY+=z.movementY*J):Pe&&(he.lookDX+=(z.clientX-Ce)*J*1.4,he.lookDY+=(z.clientY-C)*J*1.4,Ce=z.clientX,C=z.clientY))}),n.addEventListener("mousedown",z=>{Pe=!0,Ce=z.clientX,C=z.clientY}),window.addEventListener("mouseup",()=>Pe=!1);const L=Le("stick"),Y=L.querySelector("i");L.addEventListener("touchstart",z=>{const F=z.changedTouches[0],fe=L.getBoundingClientRect();we.id=F.identifier,we.cx=fe.left+fe.width/2,we.cy=fe.top+fe.height/2,we.x=(F.clientX-we.cx)/(fe.width/2),we.y=(F.clientY-we.cy)/(fe.height/2),z.preventDefault()},{passive:!1});const re=z=>{for(const F of Array.from(z.changedTouches))if(F.identifier===we.id){const fe=L.getBoundingClientRect();let ue=(F.clientX-we.cx)/(fe.width/2),ze=(F.clientY-we.cy)/(fe.height/2);const Ye=Math.hypot(ue,ze);Ye>1&&(ue/=Ye,ze/=Ye),we.x=ue,we.y=ze,Y.style.transform="translate("+ue*34+"px,"+ze*34+"px)"}else F.identifier===ke.id&&(he.lookDX+=(F.clientX-ke.x)*.0048,he.lookDY+=(F.clientY-ke.y)*.0048,ke.x=F.clientX,ke.y=F.clientY);z.preventDefault()},w=z=>{for(const F of Array.from(z.changedTouches))F.identifier===we.id&&(we.id=-1,we.x=we.y=0,Y.style.transform=""),F.identifier===ke.id&&(ke.id=-1)};n.addEventListener("touchstart",z=>{if(V!=="play")return;const F=z.changedTouches[0];ke.id<0&&(ke.id=F.identifier,ke.x=F.clientX,ke.y=F.clientY),z.preventDefault()},{passive:!1}),window.addEventListener("touchmove",re,{passive:!1}),window.addEventListener("touchend",w),window.addEventListener("touchcancel",w),Le("btn-crouch").addEventListener("click",()=>pe=!pe),Le("btn-run").addEventListener("click",()=>{ye=!ye,Le("btn-run").classList.toggle("on",ye)}),Le("btn-torch").addEventListener("click",()=>a.set("flashlight",!a.value.flashlight));const b=[["exposure",z=>(z>=0?"+":"")+z.toFixed(1)+" EV"],["bodycam",z=>Math.round(z*100)+"%"],["motion",z=>Math.round(z*100)+"%"],["sharpness",z=>Math.round(z*100)+"%"]];for(const[z,F]of b){const fe=Le("s-"+z),ue=Le("o-"+z);fe.value=String(a.value[z]),ue.textContent=F(Number(fe.value)),fe.addEventListener("input",()=>{a.set(z,Number(fe.value)),ue.textContent=F(Number(fe.value))})}const E=Le("s-quality"),G=()=>E.querySelectorAll("button").forEach(z=>z.classList.toggle("on",z.dataset.q===a.value.quality));G(),E.querySelectorAll("button").forEach(z=>z.addEventListener("click",()=>{const F=z.dataset.q;a.set("quality",F),r.setQuality(o0[F]),M(),d(),G(),S(o0[F].label)}));const A=Le("s-time");A.value=a.value.time,A.addEventListener("change",()=>{a.set("time",A.value),d()});const _=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[z,F]of _){const fe=Le(z);fe.checked=!!a.value[F],fe.addEventListener("change",()=>a.set(F,fe.checked))}a.on((z,F)=>{for(const[fe,ue]of _)ue===F&&(Le(fe).checked=!!z[ue]);F==="sound"&&(D.setEnabled(z.sound),z.sound&&D.start())});const K=Le("photo-views");for(const z of[...zo,...$0]){const F=document.createElement("button");F.innerHTML="<b>"+z.id+"</b>"+z.label,F.title=z.note+" ("+z.photo+")",F.addEventListener("click",()=>{if($0.includes(z)!==!!t){const fe=new URL(location.href);fe.searchParams.set("cam",z.id),location.assign(fe);return}se(z),I("play"),B()}),K.appendChild(F)}const N=Le("t-compare");N.addEventListener("change",()=>Le("compare").hidden=!N.checked);const O=()=>{r.render(u,c,{time:performance.now()/1e3,dt:1/60});const z=n.toDataURL("image/jpeg",.92),F=document.createElement("a"),fe=new Date,ue=ze=>String(ze).padStart(2,"0");F.download="villacana-"+fe.getFullYear()+"-"+ue(fe.getMonth()+1)+"-"+ue(fe.getDate())+"T"+ue(fe.getHours())+"-"+ue(fe.getMinutes())+"-"+ue(fe.getSeconds())+".jpg",F.href=z,F.click(),S("Still saved")};Le("btn-save").addEventListener("click",O),window.addEventListener("resize",M);let U=performance.now(),ce=0,j=0,$=0,ae=0,ee="",te=0;const ne={camera:c,pipeline:r,scene:u,store:a,world:k,player:x,frames:0,fps:0,openPanel:q,goHero:se};window.__pilot=ne;const xe=z=>{const F=Math.min(.1,(z-U)/1e3);U=z;const fe=z/1e3;be.uTime.value=fe;const ue=a.value;if(be.uBounce.value+=((ue.bounce?1:0)-be.uBounce.value)*Math.min(1,F*6),f.intensity=ue.flashlight?14:0,V==="play"&&!Z){const ze=Ye=>le.has(Ye)?1:0;he.move.set(ze("KeyD")-ze("KeyA")+we.x,ze("KeyW")+ze("ArrowUp")-ze("KeyS")-ze("ArrowDown")-we.y),he.lookDX+=(ze("ArrowRight")-ze("ArrowLeft"))*F*1.8,he.run=le.has("ShiftLeft")||le.has("ShiftRight")||ye||Math.hypot(we.x,we.y)>.95,he.crouch=pe,x.update(F,he,ue.motion)}else V==="title"&&(he.lookDX=Math.sin(fe*.15)*6e-4,he.lookDY=0,he.move.set(0,0),x.update(F,he,ue.motion));if(he.lookDX=0,he.lookDY=0,x.apply(c,Z?0:ue.motion,fe),i.follow(c),D.update(c.position.x,c.position.y,c.position.z,x.yaw,k.coverAt(x.x,x.z),fe),V==="play"&&o.hud){const ze=t?"Paseo · provisional":er(x.x,x.z);ze!==ee&&(ee=ze,te=fe,Le("place").textContent=ze),Le("place").style.opacity=fe-te<3.5?"1":"0"}k.motes.group.visible=ue.shafts,k.motes.bind(l,r.height/(2*Math.tan(c.fov*Math.PI/360))),r.render(u,c,{time:fe,dt:F}),ce++,ae++,$+=F,$>1&&(j=ae/$,ae=0,$=0),ne.frames=ce,ne.fps=Math.round(j),requestAnimationFrame(xe)};x.onStep=z=>D.step(k.surfaceAt(x.x,x.z),z,he.crouch),requestAnimationFrame(xe)}tr().catch(o=>No(String(o&&o.message?o.message:o)));export{Ys as b};
