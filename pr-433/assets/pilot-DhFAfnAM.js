const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-Bw5zjgAS.js","./asset-YRGddX_9.js","./paseo-details-DwcozOY6.js","./smooth-path-U-CAPK7D.js","./materials-BcH1rgvs.js","./middle_pool-BHdPqR5h.js","./catalog-935xLQXb.js","./modulepreload-polyfill-B5Qt9EMX.js","./junction_lawns-BcPXuVK7.js"])))=>i.map(i=>d[i]);
var pn=Object.defineProperty;var vn=(o,t,e)=>t in o?pn(o,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[t]=e;var X=(o,t,e)=>vn(o,typeof t!="symbol"?t+"":t,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as mn,a as Ie,G as gn,m as h0,c as Ct,g as n1,n as Wt,d as G0,w as mt,e as t0,f as zo,h as Po,i as Nt,j as kt,k as a1,_ as wn}from"./middle_pool-BHdPqR5h.js";import{V as Dt,C as xe,b as J,D as xn,R as Bo,H as io,B as Gt,F as Oe,O as bn,S as Oo,M as _e,c as Ho,W as j1,L as I0,d as tt,e as Et,U as To,f as yn,g as Sn,N as Mn,h as kn,P as zn,i as Pn,j as Tn,I as W1,k as Dn,l as An,m as Cn,n as En,o as s1,p as Rn,q as qn,r as Jt,a as Gn,s as U1,t as $o,u as V1,v as B1,w as O1,G as Bt,x as Tt,y as A0,E as C0,z as Do,A as E0,J as In,Q as H1,K as _n,T as $1,X as N0,Y as Ln,Z as Fn,_ as Y1,$ as r1,a0 as Nn,a1 as jn,a2 as Wn,a3 as Un,a4 as Vn,a5 as Bn,a6 as On}from"./asset-YRGddX_9.js";import{c as St,d as Ht,l as i1,a as j0}from"./junction_lawns-BcPXuVK7.js";const pt={axis:mn.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},qe={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:Ie.end,stoneFrom:Ie.across[0]}},c1={along:8*qe.ramp.pitch-qe.gate,across:2*qe.ramp.pitch-(qe.ramp.crossPhase+1.5*qe.ramp.pitch)},Re=o=>Number.isInteger(o)?o.toFixed(1):String(o),{axis:l1,apron:po,lane:vo}=pt,Hn=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${l1.along.map(Re)}));
  vec2 d = p - vec2(${l1.origin.map(Re)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${Re(pt.crossing)};
  pitch = apron ? ${Re(po.pitch)} : ${Re(vo.pitch)};
  edge = (apron ? ${Re(po.edge)} : ${Re(vo.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${Re(pt.slot)} : ${Re(pt.crossing)}),
              w.y + (apron ? ${Re(po.crossPhase)} : ${Re(vo.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${Re(pt.slot)}) < ${Re(pt.slotHalfBand)}
      || abs(w.x-${Re(pt.crossing)}) < ${Re(pt.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:u1,ramp:$n,porch:f1}=qe,Yn=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${Re(u1.phase)},0.);
  vec2 landing = (p + vec2(${Re(c1.along)},${Re(c1.across)}))
                  * (${Re(u1.pitch)}/${Re($n.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${Re(f1.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${Re(f1.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,Xn=`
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
`;function Z0(o){let t=0;for(let e=0;e<o.length;e++){const a=o[e],n=o[(e+1)%o.length];t+=a[0]*n[1]-n[0]*a[1]}return t/2}function Ut(o,t,e){let a=!1;for(let n=0,r=e.length-1;n<e.length;r=n++){const s=e[n][0],u=e[n][1],c=e[r][0],i=e[r][1];u>t!=i>t&&o<(c-s)*(t-u)/(i-u)+s&&(a=!a)}return a}function X1(o,t,e,a,n,r){const s=n-e,u=r-a,c=s*s+u*u;let i=c>0?((o-e)*s+(t-a)*u)/c:0;return i=Math.max(0,Math.min(1,i)),Math.hypot(o-(e+i*s),t-(a+i*u))}function Kn(o,t,e){let a=1/0;for(let n=0;n+1<e.length;n++)a=Math.min(a,X1(o,t,e[n][0],e[n][1],e[n+1][0],e[n+1][1]));return a}function Zn(o){let t=1/0,e=1/0,a=-1/0,n=-1/0;for(const r of o)t=Math.min(t,r[0]),e=Math.min(e,r[1]),a=Math.max(a,r[0]),n=Math.max(n,r[1]);return[t,e,a,n]}function et(o,t){const e=Math.hypot(t[0],t[1]),a=t[0]/e,n=t[1]/e;return{ox:o[0],oz:o[1],ax:a,az:n,cx:-n,cz:a}}function Ue(o,t,e){const a=t-o.ox,n=e-o.oz;return[a*o.ax+n*o.az,a*o.cx+n*o.cz]}function ae(o,t,e){return[o.ox+o.ax*t+o.cx*e,o.oz+o.az*t+o.cz*e]}const ot=et([...qe.origin],[...qe.along]),Je=qe.end,k0=[0,10,18,20.78,22.212226,23.61,29.5,Je],ut=o=>-.88552083*Math.max(0,(o-29.5)/(Je-29.5)),Q0=(o,t=0)=>ae(ot,o,t+ut(o)),mo=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(qe.gate-qe.ramp.end)/13.2];function je(o){const t=Math.max(1,k0.findIndex(e=>e>=o));return mo[t-1]+(mo[t]-mo[t-1])*(o-k0[t-1])/(k0[t]-k0[t-1])}function K1(o,t){const[e,a]=Ue(ot,o,t);return[e,a-ut(e)]}function Qn(o,t){const[e,a]=K1(o,t);if(Math.abs(e-22.212226)<.77&&a>=-2.1&&a<-1)return .6;if(e>=-1e-7&&e<=Je&&Math.abs(a)<=1)return je(e)}function Jn(o,t){const[e,a]=K1(o,t);if(!(e<-.5||e>Je||Math.abs(a)>1.5))return Math.abs(e-22.212226)<.77&&a<-.74?!0:e>=-1e-7&&Math.abs(a)<(e>Je-.45?.61:.77)}const ea=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([o,t,e,a])=>[[o,e],[t,e],[t,a],[o,a]].map(([n,r])=>ae(ot,n,r)));function ta(o,t){const[e,a]=Ue(ot,o,t);return e>11&&e<34.6&&a>-4.2&&a<5.4}const oa=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([o,t,e,a,n])=>{const[r,s]=Q0(Number(t));return{id:"W2-"+o,label:String(n),photo:"IMG_"+o,x:r,z:s,yaw:Number(e),pitch:Number(a),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),na=[{s:11.45,c:-2.34,y:2.29,nx:-ot.ax,nz:-ot.az},{s:26.68,c:1.04,y:2.03,nx:-ot.cx,nz:-ot.cz}].map(({s:o,c:t,y:e,nx:a,nz:n})=>{const[r,s]=ae(ot,o,t);return{x:r,y:e,z:s,nx:a,nz:n,w:.69,text:"CALLE EVA"}}),z0={x0:-186,x1:-117,z0:10,z1:126},aa={x0:-250,x1:-100,z0:-20,z1:140},sa=36.4552,ra=-5.05,Ao=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},...oa,{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"}];function ia(o){if(!o)return null;const t=o.toUpperCase();return Ao.find(e=>e.id===t)??null}const a0={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},W0={grain:.019,halo:.032,fringe:0,distort:.103},h1={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function ca(){const o=new URLSearchParams(location.search),t=o.get("q"),e=o.get("t"),a=n=>{const r=o.get(n);return r?Number(r):null};return{cam:o.get("cam"),hud:o.get("hud")!=="0",quality:t&&t in a0?t:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:o.get("autostart")==="1"||o.has("cam"),w:a("w"),h:a("h"),debug:o.get("debug")}}const S0=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function U0(){const o=new xn(new Uint16Array(4),1,1,1);return o.format=Bo,o.type=io,o.needsUpdate=!0,o}const Se={uTime:{value:0},uSunDir:{value:new J(0,1,0)},uSunColor:{value:new xe(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new xe(.8,.6,.4)},uSkyZenith:{value:new xe(.1,.2,.4)},uSkyMid:{value:new xe(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new xe(1,.5,.2)},uSkyGround:{value:new xe(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:U0()},uProbeB:{value:U0()},uProbeC:{value:U0()},uProbeD:{value:U0()},uProbeOrigin:{value:new J(0,0,0)},uProbeSize:{value:new J(1,1,1)},uProbeOn:{value:0},uPcss:{value:new Dt(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new Dt(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new Dt(0,0,-100,1))},uGroundBounce:{value:new xe(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new Dt(0,0,0,0))},uSkyWarm:{value:0}},Yo=new Gt;Yo.setAttribute("position",new Oe([-1,-1,0,3,-1,0,-1,3,0],3));Yo.setAttribute("uv",new Oe([0,0,2,0,0,2],2));const la="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",_0=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,ua=new bn(-1,1,1,-1,0,1),Z1=new Oo,Xo=new _e(Yo,void 0);Xo.frustumCulled=!1;Z1.add(Xo);function Rt(o,t,e={}){return new Ho({vertexShader:la,fragmentShader:o,uniforms:t,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function qt(o,t,e){Xo.material=t,o.setRenderTarget(e),o.render(Z1,ua)}function Ft(o,t,e={}){return new j1(Math.max(1,Math.floor(o)),Math.max(1,Math.floor(t)),{type:io,format:Bo,minFilter:I0,magFilter:I0,depthBuffer:!1,generateMipmaps:!1,...e})}const fa=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${_0}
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
}`,ha=`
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
}`;class da{constructor(t,e){X(this,"rt");X(this,"tmp");X(this,"gtao");X(this,"blur");X(this,"frame",0);this.rt=Ft(t,e,{type:To}),this.tmp=Ft(t,e,{type:To}),this.gtao=Rt(fa,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Et},uProj:{value:new Et},uRes:{value:new tt(t,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Rt(ha,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new tt(1/t,1/e)},uProjInv:{value:new Et}})}resize(t,e){this.rt.setSize(t,e),this.tmp.setSize(t,e),this.gtao.uniforms.uRes.value.set(t,e),this.blur.uniforms.uTexel.value.set(1/t,1/e)}render(t,e,a,n){const r=this.gtao.uniforms;r.tDepth.value=a,r.tG.value=n,r.uProjInv.value.copy(e.projectionMatrixInverse),r.uProj.value.copy(e.projectionMatrix),r.uFrame.value=this.frame++%16,qt(t,this.gtao,this.tmp);const s=this.blur.uniforms;s.tAO.value=this.tmp.texture,s.tDepth.value=a,s.uProjInv.value.copy(e.projectionMatrixInverse),qt(t,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const pa=`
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
}`,va=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class ma{constructor(t,e){X(this,"down",[]);X(this,"up",[]);X(this,"downMat");X(this,"upMat");X(this,"levels",5);this.downMat=Rt(pa,{tSrc:{value:null},uTexel:{value:new tt},uClamp:{value:40}}),this.upMat=Rt(va,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new tt},uMix:{value:.9}}),this.build(t,e)}build(t,e){for(const a of[...this.down,...this.up])a.dispose();this.down=[],this.up=[];for(let a=0;a<this.levels;a++){const n=Math.pow(2,a+1);this.down.push(Ft(t/n,e/n)),this.up.push(Ft(t/n,e/n))}}resize(t,e){this.build(t,e)}get output(){return this.up[0].texture}render(t,e,a,n){let r=e,s=a,u=n;for(let f=0;f<this.levels;f++)this.downMat.uniforms.tSrc.value=r,this.downMat.uniforms.uTexel.value.set(1/s,1/u),qt(t,this.downMat,this.down[f]),r=this.down[f].texture,s=this.down[f].width,u=this.down[f].height;let c=this.down[this.levels-1].texture,i=this.down[this.levels-1].width,l=this.down[this.levels-1].height;for(let f=this.levels-1;f>=0;f--)this.upMat.uniforms.tLow.value=c,this.upMat.uniforms.tHigh.value=this.down[f].texture,this.upMat.uniforms.uTexel.value.set(1/i,1/l),this.upMat.uniforms.uMix.value=f===this.levels-1?0:.85,qt(t,this.upMat,this.up[f]),c=this.up[f].texture,i=this.up[f].width,l=this.up[f].height}dispose(){for(const t of[...this.down,...this.up])t.dispose()}}const ga=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${_0}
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
}`,wa=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${_0}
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
}`,xa=`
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
}`;class ba{constructor(t,e){X(this,"merged");X(this,"ldr");X(this,"fxaa");X(this,"merge");X(this,"comp");this.merged=Ft(t,e,{generateMipmaps:!0,minFilter:yn}),this.ldr=Ft(t,e,{type:To}),this.fxaa=Rt(xa,{tSrc:{value:null},uRes:{value:new tt(t,e)}}),this.merge=Rt(ga,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new tt(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new Dt(0,0,0,0)},uGRes:{value:new tt(t,e)}}),this.comp=Rt(wa,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new tt(t,e)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:W0.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:W0.halo},uFringe:{value:W0.fringe},uDistort:{value:W0.distort},uAutoExp:{value:1},uSunUV:{value:new J},uSunCol:{value:new xe},uFlare:{value:1},uGlare:{value:new J},uWarm:Se.uSkyWarm})}resize(t,e){this.merged.setSize(t,e),this.ldr.setSize(t,e),this.comp.uniforms.uRes.value.set(t,e),this.fxaa.uniforms.uRes.value.set(t,e),this.merge.uniforms.uGRes.value.set(t,e)}setHaze(t,e,a,n){this.merge.uniforms.uHazeCol.value.set(t,e,a,n)}mergeInputs(t,e,a,n,r,s,u,c,i){const l=this.merge.uniforms;l.tDepth.value=u??null,c&&(l.uNear.value=c.near,l.uFar.value=c.far),i&&l.uShaftRes.value.copy(i),l.tColor.value=e,l.tG.value=a,l.tAO.value=n,l.tShaft.value=r,l.tSSR.value=s,l.uAO.value=n?1:0,l.uShaft.value=r?1:0,l.uSSR.value=s?1:0,qt(t,this.merge,this.merged)}finish(t,e,a,n,r){const s=this.comp.uniforms;s.uSunUV.value.copy(r.sunUV),s.uSunCol.value.copy(r.sunCol),s.uFlare.value=r.flare,r.glare?s.uGlare.value.copy(r.glare):s.uGlare.value.set(0,0,0),s.tHdr.value=e,s.tBloom.value=a,s.tExp.value=n,s.tG.value=r.gbuf,s.uEV.value=r.ev,s.uBodycam.value=r.bodycam,s.uSharp.value=r.sharp,s.uGrain.value=r.grain,s.uTime.value=r.time,s.uTone.value=r.tone,s.uAutoExp.value=r.auto?1:0,qt(t,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,qt(t,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const ya=`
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
}`;class Sa{constructor(){X(this,"a",Ft(1,1));X(this,"b",Ft(1,1));X(this,"mat");X(this,"first",1);this.mat=Rt(ya,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new tt(1,1)}})}get texture(){return this.a.texture}render(t,e,a,n,r,s){const u=this.mat.uniforms;u.tColor.value=e,u.tG.value=s,u.tPrev.value=this.a.texture,u.uDt.value=Math.min(r,.1),u.uFirst.value=this.first,u.uSize.value.set(a,n),this.first=0,qt(t,this.mat,this.b);const c=this.a;this.a=this.b,this.b=c}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const Ma=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[4]; uniform vec4 uAirB[4]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${_0}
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
}`;class ka{constructor(t,e,a,n){X(this,"rt");X(this,"mat");X(this,"frame",0);X(this,"invVP",new Et);this.rt=Ft(t,e);const r=[0,1,2,3].map(()=>new Dt),s=[0,1,2,3].map(()=>new Dt);n.slice(0,4).forEach((u,c)=>{r[c].set(u.cx,u.cz,u.halfLen,u.halfWidth),s[c].set(u.ax,u.az,u.density,u.height)}),this.mat=Rt(Ma,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Et},uCam:{value:new J},uSunDir:{value:new J},uSunColor:{value:new xe},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:r},uAirB:{value:s}},{STEPS:String(a)})}setSteps(t){this.mat.defines.STEPS=String(t),this.mat.needsUpdate=!0}resize(t,e){this.rt.setSize(t,e)}render(t,e,a,n,r,s){const u=n.shadow.map;if(!u)return!1;const c=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),c.tDepth.value=a,c.tShadow.value=u.texture,c.uShadowMat.value.copy(n.shadow.matrix),c.uCam.value.copy(e.position),c.uSunDir.value.copy(n.position).sub(n.target.position).normalize(),c.uSunColor.value.copy(r),c.uFrame.value=this.frame++%32,c.uTime.value=performance.now()/1e3,c.uNear.value=e.near,c.uFar.value=e.far,c.uGain.value=s,c.uBias.value=Math.abs(n.shadow.bias)*1.5+2e-4,qt(t,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const za=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${_0}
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
}`;class Pa{constructor(t,e,a){X(this,"rt");X(this,"mat");X(this,"frame",0);this.rt=Ft(t,e),this.mat=Rt(za,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Et},uProjInv:{value:new Et},uFrame:{value:0}},{SSR_STEPS:String(a)})}resize(t,e){this.rt.setSize(t,e)}render(t,e,a,n,r){const s=this.mat.uniforms;s.tColor.value=a,s.tDepth.value=n,s.tG.value=r,s.uProj.value.copy(e.projectionMatrix),s.uProjInv.value.copy(e.projectionMatrixInverse),s.uFrame.value=this.frame++%16,qt(t,this.mat,this.rt)}dispose(){this.rt.dispose()}}const Ta=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class Da{constructor(t,e){X(this,"renderer");X(this,"sceneRT");X(this,"width",2);X(this,"height",2);X(this,"preset",a0.balanced);X(this,"caps");X(this,"ao",null);X(this,"shafts",null);X(this,"ssr",null);X(this,"bloom");X(this,"exposure",new Sa);X(this,"comp");X(this,"debugMat",Rt(Ta,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));X(this,"airs",[]);X(this,"sun",null);X(this,"sunColor",new xe(1,1,1));X(this,"shaftGain",1);X(this,"flare",1);X(this,"glareWorld",null);X(this,"glareAmt",0);X(this,"glareV",new J);X(this,"hazeDensity",.03);X(this,"hazeScale",1.1);X(this,"preRender",[]);X(this,"debug",null);X(this,"fixedExposure",null);X(this,"viewEV",0);X(this,"sunUV",new J);X(this,"sunTmp",new J);X(this,"camera",null);X(this,"shaftResV",new tt(1,1));this.settings=e;const a=new Sn({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=a,a.toneMapping=Mn,a.outputColorSpace=kn,a.shadowMap.enabled=!0,a.shadowMap.type=zn,a.shadowMap.autoUpdate=!1,a.autoClear=!0,a.setClearColor(0,1);const n=a.getContext(),r=typeof WebGL2RenderingContext<"u"&&n instanceof WebGL2RenderingContext;this.caps={webgl2:r,halfFloat:!!n.getExtension("EXT_color_buffer_half_float")||!!n.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:r?n.getParameter(n.MAX_SAMPLES):0}}setMergeHaze(){const t=Se.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,t>0?this.hazeDensity*t:0)}setQuality(t){this.preset=t,this.build()}fit(t,e,a,n=1){let r=t*a,s=e*a;const u=this.preset.maxPixels,c=Math.min(1,Math.sqrt(u/(r*s)))*n;r=Math.max(2,Math.round(r*c)),s=Math.max(2,Math.round(s*c)),!(r===this.width&&s===this.height&&this.sceneRT)&&(this.width=r,this.height=s,this.renderer.setPixelRatio(1),this.renderer.setSize(r,s,!1),this.build())}build(){var i,l,f,h;const t=this.width,e=this.height,a=this.preset,n=Math.min(a.msaa,this.caps.maxSamples);this.caps.msaa=n,(i=this.sceneRT)==null||i.dispose();const r=new Pn(t,e);r.type=Tn,this.sceneRT=new j1(t,e,{type:io,format:Bo,count:2,samples:n,minFilter:I0,magFilter:I0,depthBuffer:!0,depthTexture:r,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const s=v=>[Math.max(2,Math.round(t*v)),Math.max(2,Math.round(e*v))];if((l=this.ao)==null||l.dispose(),this.ao=null,a.gtao!=="off"){const[v,p]=s(a.gtao==="half"?.5:1);this.ao=new da(v,p)}(f=this.shafts)==null||f.dispose();const[u,c]=s(a.rayScale);if(this.shafts=new ka(u,c,a.steps,this.airs),(h=this.ssr)==null||h.dispose(),this.ssr=null,a.ssr!=="off"){const[v,p]=s(a.ssr==="half"?.5:1);this.ssr=new Pa(v,p,a.ssr==="full"?40:28)}this.bloom?this.bloom.resize(t,e):this.bloom=new ma(t,e),this.comp?this.comp.resize(t,e):this.comp=new ba(t,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(t){this.airs=t,this.sceneRT&&this.build()}render(t,e,a){const n=this.renderer,r=this.settings();for(const h of this.preRender)h(n,t,e);this.camera=e,Se.uExpTex.value=this.exposure.texture,n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(t,e);const s=this.sceneRT.depthTexture,u=this.sceneRT.textures[0],c=this.sceneRT.textures[1];let i=null;this.ao&&r.ao&&(this.ao.render(n,e,s,c),i=this.ao.rt.texture);let l=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(n,e,s,this.sun,this.sunColor,this.shaftGain)&&(l=this.shafts.rt.texture);let f=null;this.ssr&&r.reflections&&(this.ssr.render(n,e,u,s,c),f=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,u,c,i,l,f,s,e,this.shaftRes()),this.finishFrom(this.comp.merged.texture,a,r),n.setRenderTarget(null)}finishFrom(t,e,a){const n=this.renderer;if(this.bloom.render(n,t,this.width,this.height),this.exposure.render(n,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const r=this.debugMat.uniforms;let s=t;r.uMode.value=0,this.debug==="ao"&&this.ao?(s=this.ao.rt.texture,r.uMode.value=0):this.debug==="shafts"&&this.shafts?(s=this.shafts.rt.texture,r.uMode.value=2,r.uScale.value=1):this.debug==="g"?(s=this.sceneRT.textures[1],r.uMode.value=2,r.uScale.value=1):this.debug==="depth"?(s=this.sceneRT.depthTexture,r.uMode.value=1):this.debug==="ssr"&&this.ssr?(s=this.ssr.rt.texture,r.uMode.value=2):this.debug==="bloom"?(s=this.bloom.output,r.uMode.value=2,r.uScale.value=1):this.debug==="hdr"&&(s=this.sceneRT.textures[0],r.uMode.value=2,r.uScale.value=.3),r.tSrc.value=s,qt(n,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const r=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),s=r.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new J(0,0,-1).applyQuaternion(this.camera.quaternion).dot(r)>0&&Math.abs(s.x)<.98&&Math.abs(s.y)<.98&&this.sunUV.set(s.x*.5+.5,s.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const r=this.glareWorld.clone().project(this.camera),s=this.glareWorld.clone().sub(this.camera.position),u=new J(0,0,-1).applyQuaternion(this.camera.quaternion);s.dot(u)>0&&Math.abs(r.x)<.95&&Math.abs(r.y)<.95&&this.glareV.set(r.x*.5+.5,r.y*.5+.5,this.glareAmt)}this.comp.finish(n,t,this.bloom.output,this.exposure.texture,{glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:a.exposure+this.viewEV,bodycam:a.bodycam,sharp:a.sharpness,grain:a.grain?.019:0,time:e.time,tone:a.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(t,e){const a=this.renderer,n=this.settings();for(const f of this.preRender)f(a,t,e);a.setRenderTarget(this.sceneRT),a.setClearColor(0,1),a.clear(!0,!0,!0),a.render(t,e);const r=this.sceneRT.depthTexture,s=this.sceneRT.textures[0],u=this.sceneRT.textures[1];let c=null;this.ao&&n.ao&&(this.ao.render(a,e,r,u),c=this.ao.rt.texture);let i=null;this.shafts&&n.shafts&&this.sun&&this.shafts.render(a,e,r,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let l=null;return this.ssr&&n.reflections&&(this.ssr.render(a,e,s,r,u),l=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(a,s,u,c,i,l,r,e,this.shaftRes()),this.comp.merged.texture}}const _t=Math.PI/180;function Aa(o,t,e){const n=o.getTime()/864e5+24405875e-1-2451545,r=(280.46+.9856474*n)%360,s=(357.528+.9856003*n)%360*_t,u=(r+1.915*Math.sin(s)+.02*Math.sin(2*s))*_t,c=(23.439-4e-7*n)*_t,i=Math.asin(Math.sin(c)*Math.sin(u)),l=Math.atan2(Math.cos(c)*Math.sin(u),Math.cos(u)),h=((280.46061837+360.98564736629*n)%360+e)*_t-l,v=t*_t,p=Math.sin(v)*Math.sin(i)+Math.cos(v)*Math.cos(i)*Math.cos(h),d=Math.asin(p),m=Math.atan2(Math.sin(h),Math.cos(h)*Math.sin(v)-Math.tan(i)*Math.cos(v))+Math.PI;return{elevation:d/_t,azimuth:(m/_t%360+360)%360}}function Ca(o){const t=o.elevation*_t,e=o.azimuth*_t;return[Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t)]}function Ea(o){const t=Math.max(o,1.5),e=1/(Math.sin(t*_t)+.15*Math.pow(t+3.885,-1.253)),n=[.115,.17,.27].map(s=>Math.exp(-s*e)),r=Math.max(...n);return[n[0]/r,n[1]/r,n[2]/r]}const Ra={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},d0={el:NaN,az:NaN},Yt={el:NaN,az:NaN};function d1(o){const t=Ra[o],e=Aa(new Date(t.when),sa,ra);t.el!==void 0&&t.az!==void 0&&(e.elevation=t.el,e.azimuth=t.az),o==="golden"&&Number.isFinite(Yt.el)&&Number.isFinite(Yt.az)&&(e.elevation=Yt.el,e.azimuth=Yt.az),Number.isFinite(d0.el)&&(e.elevation=d0.el),Number.isFinite(d0.az)&&(e.azimuth=d0.az);const a=Ca(e),n=new J(a[0],a[1],a[2]).normalize(),r=Ea(o==="golden"?Math.min(e.elevation,Se.uSkyWarm.value>0?5.5:8.5):e.elevation),s=new xe(r[0],r[1],r[2]);return Se.uSunDir.value.copy(n),Se.uSunColor.value.copy(s),Se.uSunIntensity.value=t.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),Se.uSkyHorizon.value.setRGB(...t.horizon),Se.uSkyMid.value.setRGB(...t.mid),Se.uSkyZenith.value.setRGB(...t.zenith),Se.uSkyGlow.value.setRGB(...t.glow),Se.uSkyGround.value.setRGB(...t.ground),{preset:o,sun:e,dir:n,colour:s}}const qa=`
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
}`,Ga=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,p1=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${qa}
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
}`;function v1(o,t){const e={};o?e.MRT="1":e.ENVCOOL="1",t&&(e.DISC="1",e.MOUNTAINS="1");const a=o?p1:p1.replace("layout(location = 1) out highp vec4 gNormal;","");return new Ho({vertexShader:Ga,fragmentShader:a,defines:e,uniforms:{uSunDir:Se.uSunDir,uSunColor:Se.uSunColor,uSkyHorizon:Se.uSkyHorizon,uSkyMid:Se.uSkyMid,uSkyGain:o?Se.uSkyGain:{value:1},uExpTex:Se.uExpTex,uSkyZenith:Se.uSkyZenith,uSkyGlow:Se.uSkyGlow,uSkyGround:Se.uSkyGround,uSkyWarm:Se.uSkyWarm,uDisc:{value:60}},side:En,depthWrite:!1,depthTest:!1,toneMapped:!1})}class Ia{constructor(t){X(this,"dome");X(this,"cubeRT");X(this,"cubeCam");X(this,"capScene",new Oo);X(this,"pmrem");X(this,"envRT",null);this.renderer=t;const e=new W1(1,3);this.dome=new _e(e,v1(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const a=new _e(e,v1(!1,!1));a.frustumCulled=!1,this.capScene.add(a),this.cubeRT=new Dn(128,{type:io,generateMipmaps:!1}),this.cubeCam=new An(.1,10,this.cubeRT),this.pmrem=new Cn(t)}refreshEnvironment(t){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,t.environment=e.texture}follow(t){this.dome.position.copy(t.position),this.dome.scale.setScalar(100)}}function _a(){const o=s1.shadowmap_pars_fragment;if(o.includes("PILOT_PCSS"))return;const t=`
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
float getShadowOrig(`;s1.shadowmap_pars_fragment=o.replace("float getShadow(",t)}function La(o,t,e,a){const n=a??z0,r=a??aa,s=new J((n.x0+n.x1)/2,2,(n.z0+n.z1)/2);o.target.position.copy(s),o.target.updateMatrixWorld();const u=s.clone().addScaledVector(t,200);o.position.copy(u),o.updateMatrixWorld();const c=o.shadow.camera;c.position.copy(u),c.lookAt(s),c.updateMatrixWorld(!0);const i=c.matrixWorldInverse.copy(c.matrixWorld).invert(),l=[n.x0-3,n.x1+3],f=[n.z0-3,n.z1+3];let h=1/0,v=-1/0,p=1/0,d=-1/0;const m=new J;for(const W of l)for(const U of f)for(const Z of[a?-4:-.5,8])m.set(W,Z,U).applyMatrix4(i),h=Math.min(h,m.x),v=Math.max(v,m.x),p=Math.min(p,m.y),d=Math.max(d,m.y);let g=1/0,M=-1/0;for(const W of[r.x0,r.x1])for(const U of[r.z0,r.z1])for(const Z of[a?-4:-1,14])m.set(W,Z,U).applyMatrix4(i),g=Math.min(g,-m.z),M=Math.max(M,-m.z);c.left=h,c.right=v,c.bottom=p,c.top=d,c.near=Math.max(.5,g-5),c.far=M+5,c.updateProjectionMatrix();const y=v-h,k=d-p,z=e/Math.max(y,k),x=Math.min(e,Math.max(256,Math.ceil(y*z/64)*64)),T=Math.min(e,Math.max(256,Math.ceil(k*z/64)*64));o.shadow.mapSize.set(x,T),o.shadow.map&&(o.shadow.map.dispose(),o.shadow.map=null);const E=c.far-c.near,se=Math.max(y,k)/e;return o.shadow.bias=-.05/E,o.shadow.normalBias=se*2.6,o.shadow.radius=1,Se.uPcss.value.set(E,se,2*Math.tan(.265*Math.PI/180),14),{range:E,texelM:se}}const m1="villacana-pilot-settings-v2";class g1{constructor(t={}){X(this,"value");X(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(m1)??"{}")}catch{}this.value={...h1,...e,...t},this.value.quality in a0||(this.value.quality=h1.quality)}set(t,e){if(this.value[t]!==e){this.value[t]=e;try{localStorage.setItem(m1,JSON.stringify(this.value))}catch{}for(const a of this.listeners)a(this.value,t)}}on(t){this.listeners.push(t)}static defaultQuality(t){return t?"performance":"balanced"}}const s0=et(pt.axis.origin,pt.axis.along),i0=(o,t)=>Ue(s0,o,t),p0=(o,t)=>ae(s0,o,t),Q1=30,Fa=et(St.foot,[St.toward[0]-St.foot[0],St.toward[1]-St.foot[1]]),J1=o=>ae(Fa,Q1,-o),co=i0(...J1(0))[0],g0=[[2,.85],[6.4,.95],[pt.slot,.57],[pt.crossing,.57],[co,.6]];function v0(o){for(let t=1;t<g0.length;t++){const[e,a]=g0[t-1],[n,r]=g0[t];if(o<=n)return a+(r-a)*Math.max(0,(o-e)/(n-e))}return .6}function Na(o,t){const[e,a]=i0(o,t);return e>=2&&e<co&&Math.abs(a)<1.15?v0(e):void 0}function ja(o,t){const[e,a]=i0(o,t);return e>=2.2&&e<co+.35&&Math.abs(a)<(e<=11.45?.78:.69)}function Co(o,t){const[e,a]=i0(o,t);return e<25.6&&Math.abs(a)<2.3}function Wa(o,t){const[e,a]=i0(o,t);return e>14&&e<25.7&&a>0&&a<2.25}function Ua(o,t){const[e,a]=i0(o,t);return a>0&&a<1.25&&(Math.abs(e-17.48)<.93&&a>.67||Math.abs(e-22.83)<.86&&a>.54)}function Eo(o){const t=o.map(e=>e.length);return()=>o.forEach((e,a)=>{e.length=t[a]})}const Xt={x:-170.47,z:63.99,turn:-45,soil:.6},Va=`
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
`,Ba=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,Oa=`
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
`;function We(o){const t={color:16777215,roughness:1,metalness:0,...o.params??{}},e=o.physical?new Rn({...t,clearcoat:1}):new qn(t);return e.shadowSide=Jt,e.onBeforeCompile=a=>{if(a.uniforms.uTime=Se.uTime,a.uniforms.uWind=Se.uWind,a.uniforms.uSunDir=Se.uSunDir,a.uniforms.uSunColor=Se.uSunColor,a.uniforms.uBounce=Se.uBounce,a.uniforms.uProbeOn=Se.uProbeOn,a.uniforms.uProbeA=Se.uProbeA,a.uniforms.uProbeB=Se.uProbeB,a.uniforms.uProbeC=Se.uProbeC,a.uniforms.uProbeD=Se.uProbeD,a.uniforms.uProbeOrigin=Se.uProbeOrigin,a.uniforms.uProbeSize=Se.uProbeSize,a.uniforms.uPcss=Se.uPcss,a.uniforms.uFlash=Se.uFlash,a.uniforms.uCoverA=Se.uCoverA,a.uniforms.uCoverB=Se.uCoverB,a.uniforms.uGroundBounce=Se.uGroundBounce,a.uniforms.uSkyWarm=Se.uSkyWarm,o.uniforms)for(const r of Object.keys(o.uniforms))a.uniforms[r]=o.uniforms[r];a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${Ba}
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
${Va}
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
      #endif`),n=n.replace("#include <lights_fragment_maps>",Oa),n=n.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${o.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${o.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),n=n.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${o.translucency||o.key==="foliagecore"?" + 2.0":""}, ${o.transparent?"0.0":"g_sunVis"});`),a.fragmentShader=n},e.customProgramCacheKey=()=>o.key,e}async function Ha(){const{scene:o}=await new gn().loadAsync(Gn("/models/plants/banana.glb"));return o.name="miguel-banana-1",o.position.set(Xt.x,Xt.soil-.012,Xt.z),o.rotation.y=Xt.turn*Math.PI/180,o.traverse(t=>{var n;if(!(t instanceof _e))return;const e=t.material,a=e.name==="banana-leaf";t.material=We({key:e.name,params:{side:Jt,map:e.map,alphaTest:e.alphaTest},translucency:a,alphaTest:e.alphaTest,uniforms:{uAtlas:{value:e.map},uGlow:{value:e.emissiveMap??e.map}},surface:`
uniform sampler2D uAtlas;
uniform sampler2D uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  vec4 texel=texture2D(uAtlas,uv);
  s.alpha=texel.a;
  s.emissive=texture2D(uGlow,uv).rgb*${(e.emissive.r*8).toFixed(3)};
  s.trans=${a?"0.6":"0.0"};
  s.rough=0.62;
  return s;
}`}),t.castShadow=t.receiveShadow=!0,(n=e.normalMap)==null||n.dispose(),t.material.addEventListener("dispose",()=>{var r;return(r=e.emissiveMap)==null?void 0:r.dispose()}),e.dispose()}),o}const jt=.5,o0=Ct.steps.end+.65;function $a(o,t){const e=[],a=([oe,le],fe)=>[oe,fe,le],n=(oe,le,fe)=>a(ae(o,oe,le),fe),r=(oe,le,fe)=>a(ae(t,oe,le),fe),s=Ct.steps.width/2,u=Ct.steps.risers[0],c=Ct.steps.end,i=h0.planter.ring,l=a(i[5],0),f=a(i[4],0),h=a(i[3],0),v=n(u,-s,0),p=n(c,-s,jt),d=n(o0,-s,jt),m=n(o0,s,jt),g=r(Ie.end,Ie.across[1],jt),M=r(Ie.end,1.05,jt),y=[-139.4,jt,99.8],k=[-141.1,0,99.8],z=n(o0+1.6,-s,0),x=(oe,le,fe,me)=>e.push([oe,le,fe],[oe,fe,me]);x(v,p,y,l),e.push([l,y,f],[f,y,h]),e.push([h,y,M]),x(p,d,k,y),e.push([d,z,k],[k,M,y]);const T=a(Q0(Je,-1),je(Je)),E=34.18,se=a(Q0(E,-1),je(E)),W=a(Q0(E,-1.45),0);e.push([k,T,M],[k,W,T],[T,W,se]),x(h,M,g,r(.62,Ie.across[1],0));const U=n(c,s,jt),Z=n(o0,1.6,0);x(p,U,m,d),x(d,m,n(o0+1.6,s,0),z),x(U,m,Z,n(u,s,0)),e.push([m,Z,n(o0+1.6,s,0)]);const ce=e.map(([oe,le,fe])=>{const me=le[0]-oe[0],be=le[2]-oe[2],Me=fe[0]-oe[0],Pe=fe[2]-oe[2],A=me*Pe-be*Me,Q=le[1]-oe[1],pe=fe[1]-oe[1],ge=(be*pe-Q*Pe)/A,ne=(Q*Me-me*pe)/A,S=Math.hypot(ge,1,ne),I=[ge/S,1/S,ne/S];return{a:oe,b:le,c:fe,dx:me,dz:be,ex:Me,ez:Pe,det:A,normal:I}});return{height(oe,le){if(!(oe<-146||oe>-135||le<87||le>102))for(const{a:fe,b:me,c:be,dx:Me,dz:Pe,ex:A,ez:Q,det:pe}of ce){const ge=((oe-fe[0])*Q-(le-fe[2])*A)/pe,ne=((le-fe[2])*Me-(oe-fe[0])*Pe)/pe;if(ge>=-1e-8&&ne>=-1e-8&&ge+ne<=1+1e-8)return(1-ge-ne)*fe[1]+ge*me[1]+ne*be[1]}},draw(oe){for(const{a:le,b:fe,c:me,det:be,normal:Me}of ce){const Pe=A=>oe.vertex(A,Me,A[0],A[2]);oe.tri(Pe(le),Pe(be<0?fe:me),Pe(be<0?me:fe))}}}}function P0(o,t,e,a){const n=t.map(([r,s,u])=>[r,a??s-e,u]);if(n.some((r,s)=>!(r[1]<t[s][1])))throw Error("Slab needs positive thickness");o.quad(...t),o.quad(n[3],n[2],n[1],n[0]);for(let r=0;r<4;r++){const s=(r+1)%4;o.quad(n[r],n[s],t[s],t[r])}}function oo(o,t){if(t.length<2)throw Error("Sweep needs at least two sections");const e=t.length-1;for(let f=1;f<=e;f++){const h=t[f-1],v=t[f];for(let p=0;p<4;p++){const d=(p+1)%4;o.quad(h[p],h[d],v[d],v[p])}}const[a,n,r,s]=t[0];o.quad(s,r,n,a);const[u,c,i,l]=t[e];o.quad(u,c,i,l)}function w1(o,t){oo(o,t.map(({left:e,right:a,base:n,top:r})=>{if(!(r>n)||e[0]===a[0]&&e[1]===a[1])throw Error("Wall needs positive height and width");return[[e[0],n,e[1]],[e[0],r,e[1]],[a[0],r,a[1]],[a[0],n,a[1]]]}))}function Ro(o,t,e,a,n,r=[]){if(!(a>e))throw Error("Wall needs positive thickness");const s=[n,...r].map((f,h)=>{const v=f[0],p=f.at(-1);p&&v[0]===p[0]&&v[1]===p[1]&&(f=f.slice(0,-1));const d=Z0(f);if(!d)throw Error("Empty wall contour");return d>0==(h===0)?f:[...f].reverse()}),u=([f,h],v)=>{const[p,d]=ae(t,f,v);return[p,h,d]},c=s.map(f=>f.map(([h,v])=>new tt(h,v))),i=U1.triangulateShape(c[0],c.slice(1)),l=s.flat();for(const f of[-1,1]){const h=o.vertexCount,v=[t.cx*f,0,t.cz*f];for(const p of l)o.vertex(u(p,f<0?e:a),v,...p);for(const[p,d,m]of i)f>0?o.tri(h+p,h+d,h+m):o.tri(h+p,h+m,h+d)}for(const f of s)f.forEach((h,v)=>{const p=f[(v+1)%f.length];o.quad(u(h,e),u(p,e),u(p,a),u(h,a))})}const x1=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],Ya=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],en=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],Ko=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],Zo=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],Qo=Ya;function lo(o){const[t,e,a,n]=Zn(o);return(r,s,u=0)=>{if(r<t-u||r>a+u||s<e-u||s>n+u)return!1;if(Ut(r,s,o))return!0;if(u>0){for(let c=0,i=o.length-1;c<o.length;i=c++)if(X1(r,s,...o[i],...o[c])<u)return!0}return!1}}const Xa=lo(Qo),Ka=lo(Ko),Za=lo(en),Qa=lo(Zo);function qo(o,t){return Za(o,t)||Qa(o,t)}function Ja(){const o=document.createElement("canvas");o.width=2048,o.height=1024;const t=o.getContext("2d");t.fillStyle="black",t.fillRect(0,0,2048,1024);const e=1024/24;function a(s,u){t.beginPath();for(const[c,i]of s)t.lineTo(c,i);t.closePath(),t.fillStyle=u,t.fill()}function n(s,u){t.strokeStyle=u,t.lineWidth=s,t.stroke()}for(const[s,u,c,i,l]of[[0,-189,8,Qo,en],[1024,-141,80,Ko,Zo]]){if(t.save(),t.beginPath(),t.rect(s,0,1024,1024),t.clip(),t.setTransform(e,0,0,e,s-u*e,-c*e),t.lineJoin="round",!s){const f=n1.surfaces.find(h=>h.id==="north-pool-lawn");a(f.outline,"#004000");for(const h of n1.surfaces)if(h.finish==="crazy-paving"){h.outline&&a(h.outline,"#400000");for(const v of h.lines??[]){t.beginPath();for(const[p,d]of v)t.lineTo(p,d);n(h.width,"#400000")}}}a(l,"#00ff00"),n(.1,"rgba(0,255,115,0.42)"),a(i,"#ffff00"),n(.055,"#00ff00"),t.globalCompositeOperation="lighter";for(let f=0;f<8;f++)n(.72+f*.03,"#00000e");t.restore()}const r=new $o(o);return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=I0,r}const[go,b1]=Wt.gateway.points,T0=et(Wt.lane.from,[Wt.lane.to[0]-Wt.lane.from[0],Wt.lane.to[1]-Wt.lane.from[1]]),R0=et(go,[b1[0]-go[0],b1[1]-go[1]]),tn=-Ue(R0,T0.ox,T0.oz)[1]/(R0.cx*T0.ax+R0.cz*T0.az),Xe=et(ae(T0,tn,0),[R0.cx,R0.cz]),Ze=et(St.foot,[St.toward[0]-St.foot[0],St.toward[1]-St.foot[1]]),Ce=.6,it=St.end,Zt=St.risers,{foot:wo,toward:y1}=Ct.steps,L0=et(wo,[y1[0]-wo[0],y1[1]-wo[1]]),yt=et(G0.axis.origin,G0.axis.along),Jo={id:"elena-south",name:"Calle Elena (south)",pts:[G0.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},Lt=et(Ie.foot,[Ie.toward[0]-Ie.foot[0],Ie.toward[1]-Ie.foot[1]]),on=$a(L0,Lt),e1=15.8,w0=[-154.45,99.4],no=ae(Lt,e1,0),Be=et(w0,[no[0]-w0[0],no[1]-w0[1]]),vt=Math.hypot(no[0]-w0[0],no[1]-w0[1]),nn={id:"eva-west",name:"Calle Eva",pts:[Jo.pts[3],Ie.foot,ae(Lt,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},Mt=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[Wt.lane.from,Wt.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},Jo,{id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],w0],hw:.85,front:2.3,walk:[0,99],kind:2},nn],Le=et(mt.frame.origin,mt.frame.along),dt=mt.frame.length,Ae=mt.frame.halfWidth,De=mt.level.rise,q0=De+2.65,J0=.087,ao=.94,x0=.94,t1=mt.doors.map(o=>{const t=Math.max(o.along,mt.level.rampLength+x0+.26+o.width/2),e=o.width/2+.26+x0/2;return{...o,along:t,bays:[t-e,t+e]}});function Go(o,t,e=0){return Math.abs(t)<=Ae+ao-e&&t1.some(a=>a.side*t>0&&a.bays.some(n=>Math.abs(n-o)<x0/2-e))}const V0=t0.points.map(([o,t])=>Ue(Le,o,t)),$e={a0:dt,a1:(V0[0][0]+V0[1][0])/2,hw:Math.abs(V0[0][1]-V0[1][1])/2},es={a0:-1.6},at={a0:$e.a1,a1:$e.a1+5,hw:1.7,path:.95},He=et([-170.75,68.45],[.3,.954]),bt=1.15,rt=7.4,Ne=1.45,Pt=Ce+2.85,Io=[-176.66,20.09],_o=[-128.57,91.95],ts=-.16,ze={x0:-185,x1:-168.3,z0:10.6,z1:29.4},st=[{id:"walk-apron",f:Le,a0:es.a0,a1:.02,c0:-Ae,c1:Ae,kind:1,y:0},{id:"walkway",f:Le,a0:0,a1:dt,c0:-Ae,c1:Ae,kind:2,y:De},{id:"walk-court",f:Le,a0:$e.a0,a1:$e.a1,c0:-$e.hw,c1:$e.hw,kind:2,y:De},{id:"miguel",f:He,a0:0,a1:rt,c0:-Ne,c1:Ne,kind:2,y:Ce},{id:"junction",f:et([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:Le,a0:at.a0,a1:at.a1-.5,c0:-.95,c1:at.path,kind:1,y:De},{id:"miguel-return",f:Be,a0:-.25,a1:vt,c0:-1.27,c1:1.27,kind:2,y:Ce}];function os(o,t){if(o<0)return 0;const{rampAcross:e,rampLength:a,risers:n}=mt.level;return t>e[0]?Math.min(1,o/a)*De:De*n.filter(r=>o>=r).length/n.length}function ns(o,t){return o<0?0:o>=Ie.end?.5+(Ce-.5)*Math.min(1,(o-Ie.end)/(e1-Ie.end)):t>=Ie.across[0]&&t<=Ie.across[1]?.5*Ie.risers.filter(e=>o>=e).length/Ie.risers.length:.5*o/Ie.end}function an(o,t){const e=Na(o,t);if(e!==void 0)return e;const a=Qn(o,t);if(a!==void 0)return a;const[n,r]=Ue(Le,o,t);if(n>=0&&n<=dt&&Math.abs(r)<=Ae)return os(n,r);if(Go(n,r))return De+J0;if(n>dt&&n<=$e.a1&&Math.abs(r)<=$e.hw||n>$e.a1&&n<=at.a1+.3&&Math.abs(r)<=at.hw+.3)return De;const[s,u]=Ue(L0,o,t);if(s>=0&&s<=Ct.steps.end&&Math.abs(u)<=Ct.steps.width/2)return jt*Ct.steps.risers.filter(g=>s>=g).length/Ct.steps.count;const c=on.height(o,t);if(c!==void 0)return c;const[i,l]=Ue(Ze,o,t);if(i>0&&Math.abs(l)<2.2)return i>=it?Ce:l>=St.across[0]?Ce*Zt.filter(g=>i>=g).length/Zt.length:Ce*i/it;const[f,h]=Ue(Lt,o,t);if(f>=0&&f<e1+1.1&&Math.abs(h)<1.1)return ns(f,h);const[v,p]=Ue(Be,o,t);if(v>-.5&&v<=vt&&Math.abs(p)<1.4)return Ce;const[d,m]=Ue(He,o,t);return d>-1&&d<rt+1&&Math.abs(m)<2||Qt(Mt[4],o,t).d<2?Ce:0}function Qt(o,t,e){let a={d:1/0,s:0,side:0},n=0;for(let r=0;r+1<o.pts.length;r++){const s=o.pts[r],u=o.pts[r+1],c=u[0]-s[0],i=u[1]-s[1],l=Math.hypot(c,i);let f=((t-s[0])*c+(e-s[1])*i)/(l*l);f=Math.max(0,Math.min(1,f));const h=s[0]+c*f,v=s[1]+i*f,p=Math.hypot(t-h,e-v);p<a.d&&(a={d:p,s:n+f*l,side:Math.sign(c*(e-s[1])-i*(t-s[0]))}),n+=l}return a}function ht(o,t,e,a=0){const[n,r]=Ue(o.f,t,e);return n>=o.a0-a&&n<=o.a1+a&&r>=o.c0-a&&r<=o.c1+a}function At(o,t,e,a,n){return[ae(o,t,a),ae(o,e,a),ae(o,e,n),ae(o,t,n)]}function as(o,t){const e=[];for(let a=0;a+1<o.pts.length;a++){const n=o.pts[a],r=o.pts[a+1],s=r[0]-n[0],u=r[1]-n[1],c=Math.hypot(s,u),i=s/c,l=u/c,f=-l*t,h=i*t,v=.02;if(e.push([[n[0]-i*v+f,n[1]-l*v+h],[r[0]+i*v+f,r[1]+l*v+h],[r[0]+i*v-f,r[1]+l*v-h],[n[0]-i*v-f,n[1]-l*v-h]]),a>0){const p=[];for(let d=0;d<16;d++){const m=d/16*Math.PI*2;p.push([n[0]+Math.cos(m)*t,n[1]+Math.sin(m)*t])}e.push(p)}}return e}const ss=new Dt(Le.ox,Le.oz,Le.ax,Le.az),sn=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function S1(o=new xe(1,1,1),t="stucco"){return We({key:t,uniforms:{uTint:{value:o},uWalkF:{value:ss},uStains:Se.uStains},surface:sn+`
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
}`})}function rs(){return We({key:"painted",surface:sn+`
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
}`})}const rn=`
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
`;function is(o){return We({key:"ground",physical:!0,uniforms:{...o,uPoolPlan:{value:Ja()}},surface:rn+Hn+Xn+`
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
    kind=eva.x<${Re(qe.ramp.end)} && eva.y>=${Re(qe.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${Re(qe.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${Re(pt.miguelInset)};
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
    float pitch = upperEva ? ${Re(qe.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${Re(pt.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${Re(pt.aggregate)} : 0.115;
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
}`})}function cs(o="terracotta"){return We({key:o,surface:rn+`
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
}`})}function ls(){return We({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function us(){return We({key:"roof",surface:`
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
}`})}function B0(o=new xe(.28,.14,.07),t="timber"){return We({key:t,physical:!0,uniforms:{uTone:{value:o}},surface:`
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
}`})}function Lo(o,t){return We({key:t,uniforms:{uIron:{value:o}},surface:`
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
}`})}function fs(){return We({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function hs(){const o=We({key:"awning",surface:`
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
}`});return o.side=Jt,o}function xo(o="leaves",t=.55){const e=We({key:o,translucency:!0,uniforms:{uLeafRough:{value:t}},vertexBegin:`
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
}`});return e.side=Jt,e}function M1(o=new xe(.2,.15,.11),t="bark"){return We({key:t,uniforms:{uBark:{value:o}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function ds(){return We({key:"pot",surface:`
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
}`})}function so(o=null,t=new xe(.78,.78,.74),e="ceramic"){return We({key:e,physical:!0,params:o?{map:o}:{},uniforms:{uCer:{value:t}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function ps(){return We({key:"coping",surface:`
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
}`})}function vs(){return We({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function ms(){return We({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function gs(){return We({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function ws(){return We({key:"water",physical:!0,surface:`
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
}`})}function xs(){return We({key:"pooltile",physical:!0,surface:`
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
}`})}function k1(o=6){return We({key:"lanternglass",uniforms:{uGlow:{value:o}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function bs(){const o=We({key:"lanternpane",transparent:!0,surface:`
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
}`});return o.transparent=!0,o.depthWrite=!1,o.side=Jt,o}function l0(o,t){return We({key:t,uniforms:{uCloth:{value:o}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function ys(){return We({key:"coir",surface:`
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
}`})}function Ss(){return We({key:"soilmound",surface:`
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
}`})}function Ee(o,t,e){const[a,n]=p0(o,t);return new J(a,e,n)}const wt=o=>[o.x,o.y,o.z];function nt(o,t,e,a,n=a,r=6){const s=e.clone().sub(t).normalize(),u=s.clone().cross(Math.abs(s.y)>.9?new J(1,0,0):new J(0,1,0)).normalize(),c=s.clone().cross(u),i=l=>u.clone().multiplyScalar(Math.cos(l*2*Math.PI/r)).addScaledVector(c,Math.sin(l*2*Math.PI/r));for(let l=0;l<r;l++){const f=i(l),h=i(l+1);if(r>=6&&a>=.01)for(const[v,p,d]of[[t,a,-1],[e,n,1]]){const m=wt(s.clone().multiplyScalar(d)),g=o.vertex(wt(v),m,0,0),M=y=>o.vertex(wt(v.clone().addScaledVector(y,p)),m,y.dot(u)*p,y.dot(c)*p);o.tri(g,M(d>0?f:h),M(d>0?h:f))}o.quad(wt(t.clone().addScaledVector(f,a)),wt(t.clone().addScaledVector(h,a)),wt(e.clone().addScaledVector(h,n)),wt(e.clone().addScaledVector(f,n)))}}const Fo=.026,cn=46,Kt=cn*Fo/2;function Ms(o,t){const e=document.createElement("canvas");e.width=1536,e.height=192;const a=e.getContext("2d");a.fillStyle="#151814",a.fillRect(0,0,1536,192),a.fillStyle="#fff4db",a.textAlign="center",a.font="156px serif";const n=new $o(e);n.colorSpace=V1;const r=so(n,new xe(.95,.94,.89),"W1-letters"),s=[],u=[],c=[];let i=13.21,l=0;for(const v of"CALLE DE MIGUEL"){if(v===" "){i-=.09;continue}a.fillText(v,(l+.5)*116,149,88),t("ironBlack",i-.04,i+.04,.97,.991,1.976,2.15);for(const[d,m]of[[0,1],[1,1],[0,0],[1,0]])s.push(...wt(Ee(i+(.5-d)*.079,.968,2.063+(m-.5)*.167))),u.push((l+d)*116/1536,m);const p=l*4;c.push(p,p+2,p+1,p+2,p+3,p+1),i-=.085,l++}const f=new Gt;f.setAttribute("position",new Oe(s,3)),f.setAttribute("uv",new Oe(u,2)),f.setAttribute("aSeed",new Oe(new Array(s.length/3).fill(0),1)),f.setIndex(c),f.computeVertexNormals(),r.side=Jt;const h=new _e(f,r);h.name="W1-sign",h.receiveShadow=!0,o.add(h)}function ks(o,t,e,a){const n=e("ironBlack"),r=e("ironGreen");function s(i,l,f,h){const v=h/2;t("lanternPane",i-v*.82,i+v*.82,l-v*.82,l+v*.82,f,f+h*1.32);for(const d of[-1,1])for(const m of[-1,1]){const g=Ee(i+d*v*.78,l+m*v*.78,f),M=Ee(i+d*v,l+m*v,f+h*1.35);nt(n,g,M,.01),nt(n,M,Ee(i,l,f+h*1.87),.018)}t("ironBlack",i-v*.86,i+v*.86,l-v*.86,l+v*.86,f-.014,f+.014),t("ironBlack",i-v*1.15,i+v*1.15,l-v*1.15,l+v*1.15,f+h*1.31,f+h*1.36);const p=(d,m,g)=>wt(Ee(i+(d===0||d===3?-m:m),l+(d<2?-m:m),f+h*g));for(let d=0;d<4;d++){const m=(d+1)%4;n.quad(p(m,v*1.15,1.36),p(d,v*1.15,1.36),p(d,.018,1.86),p(m,.018,1.86))}nt(n,Ee(i,l,f+h*1.72),Ee(i,l,f+h*2.07),.035,.012)}function u(i,l,f,h,v){const p=i-f/2,d=i+f/2;t("painted",p-.055,d+.055,l-.19,l+.08,h-.19,h),t("terracotta",p-.05,d+.05,l-.205,l+.12,h,h+.032),t("painted",p-.07,d+.07,l-.18,l+.08,v,v+.085),t("painted",p-.105,d+.105,l-.21,l+.04,v+.085,v+.14);const m=Math.round(f/.109);for(let g=0;g<=m;g++){const M=p+g*f/m;t("ironGreen",M-.009,M+.009,l-.169,l-.15,h+.03,v)}for(const g of[h+.08,h+.48,h+.56,v-.55,v-.47,v-.04]){t("ironGreen",p-.012,d+.012,l-.178,l-.153,g,g+.021);for(const M of[p,d])t("ironGreen",M-.011,M+.011,l-.16,l+.06,g,g+.021)}}a.forEach(({s:i,face:l,width:f,sill:h,head:v},p)=>{if(p)for(const m of[-1,1]){const g=i+m*f*.25;t("timberBench",g-f*.245,g+f*.245,l+.077,l+.122,h,v);for(const M of[-1,1]){const y=g+M*(f*.25-.032);t("timberDark",y-.029,y+.029,l+.047,l+.079,h,v)}for(let M=h+.09;M<v-.05;M+=.055)t("timberDark",g-f*.25+.061,g+f*.25-.061,l+.064,l+.08,M,M+.043)}if(!p){t("timberBench",i-.405,i+.405,l+.092,l+.122,h,v),t("timber",i-.322,i+.322,l+.07,l+.092,h+.092,v-.1),t("timberBench",i-.295,i+.295,l+.062,l+.07,h+.123,v-.128);for(const g of[-1,1]){const M=i+g*.37;t("timberDark",M-.036,M+.036,l+.035,l+.1,h,v)}for(let g=0;g<48;g++){const M=i-.48+g*.02;t("painted",M,M+.02,l-.064,l+.014,h-.15-.045*Math.sin(Math.PI*(g%12)/12),h)}t("terracotta",i-.5,i+.5,l-.052,l+.119,h-.044,h+.011);for(const g of[-1,1]){const M=i+g*(f/2+.055);t("painted",M-.055,M+.055,l-.047,l+.02,h-.14,v+.043)}const m=[[i-Kt,v]];for(let g=0;g<cn;g++){const M=g*Fo-Kt,y=i+((g+1)*Fo-Kt),k=2.59+.122*Math.cos(5.1*M);m.push([i+M,k],[y,k]),t("painted",i+M,y,.804,1.32,k-.006,k+.065),t("coping",i+M,y,.846,.99,k-.043,k-.005)}m.push([i+Kt,v]),Ro(e("stucco"),s0,.985,1.26,m);return}t("stucco",i-f/2,i+f/2,l,l+.047,h,h+.49),t("stucco",i-f/2,i+f/2,l,l+.047,v-.23,v),t("terracotta",i-f/2,i+f/2,l-.02,l+.06,h+.49,h+.515),t("stucco",i-f/2-.035,i+f/2+.035,l-.148,l+.005,0,h-.19),t("painted",i-f/2-.05,i+f/2+.05,l-.175,l-.14,0,.756),u(i,l,f,h,v),t("timberDark",i-.48,i+.48,l-.011,l+.025,4.18,5.54),u(i,l,.96,4.18,5.54);const d=i+.99;t("ironBlack",d-.05,d+.05,l-.045,l+.02,2.42,2.86),nt(n,Ee(d,l,2.56),Ee(d,l-.45,2.56),.017);for(let m=0;m<22;m++){const g=M=>Ee(d,l-.22+.17*Math.cos(M),2.44+.12*Math.sin(M));nt(n,g(m*.237),g((m+1)*.237),.008)}for(const m of[.093,.303]){const g=M=>Ee(d,l-m+.072*Math.cos(M)*(1-M/10),2.485+.067*Math.sin(M)*(1-M/10));for(let M=0;M<20;M++)nt(n,g(.3*M),g(.3*(M+1)),.006)}s(d,l-.44,2.565,.225)}),Ms(o,t);for(const[i,l,f]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){t("painted",i,l,f-.032,f,3.52,3.6),t("stucco",i,l,f-.12,1.93,6.23,6.36),t("coping",i,l,f-.19,f-.12,6.29,6.36);const h=Math.ceil((l-i)/.166);for(let v=0;v<h;v++){const p=i+(v+.5)*(l-i)/h;nt(e("roof"),Ee(p,f-.2,6.39),Ee(p,1.95,6.54),.083,.071,10)}}nt(e("painted"),Ee(19.63,1.046,.59),Ee(19.63,1.046,6.28),.044);for(const i of[.84,3.48,5.92])t("ironGreen",19.6,19.66,1.05,1.15,i,i+.029),nt(r,Ee(19.63,1.046,i),Ee(19.63,1.046,i+.029),.05,.05,10);for(let i=0;i<30;i++){const l=-1.93+i*.031,f=2.02+.14*Math.sin(i*Math.PI/30);t("stucco",8.84,9.16,l,l+.031,1.97,f),t("painted",8.8,9.2,l,l+.031,f-.01,f+.042)}t("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),t("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),t("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),t("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),nt(r,Ee(9.58,-1.88,1.05),Ee(9.58,-1.88,3.58),.057,.034,10),nt(r,Ee(9.58,-1.88,1.05),Ee(9.58,-1.88,1.37),.14,.07,10),s(9.58,-1.88,3.57,.29);for(let i=0;i<=30;i++){const l=-.905+i*.0314;t("steel",10.046,10.152,l,l+.006,.577,.581)}for(let i=0;i<3;i++)for(let l=0;l<2;l++)t("ironBlack",10.11+i*.06,10.14+i*.06,-1.26+.11*l,-1.17+.11*l,.578,.581);function c(i,l,f,h,v,p){const d=(M,y)=>wt(Ee(M,y,v0(M)+p)),m=[d(l,h),d(l,v),d(f,v),d(f,h)];e(i).quad(m[0],m[1],m[2],m[3]);const g=p<=.005?p+.001:p-.0049;for(let M=0;M<4;M++){const y=m[M],k=m[(M+1)%4];e(i).quad([y[0],y[1]-g,y[2]],[k[0],k[1]-g,k[2]],k,y)}}c("ironBlack",8.51,8.89,-.514,-.124,.003),c("pot",8.52,8.88,-.503,-.137,.005);for(let i=0;i<19;i++)c("terracotta",8.535+.018*i,8.539+.018*i,-.49,-.15,.006);c("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[i,l,f,h]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const v=l-h/2,p=l+h/2,d=i-f/2,m=i+f/2;if(c("ironBlack",d,m,v,p,.003),c(i<15?"coping":"ironGreen",d+.012,m-.012,v+.012,p-.012,.005),i>15){for(let g=v+.025;g<p-.018;g+=.016)c("ironBlack",d+.018,m-.018,g,g+.005,.0065);if(i<29)for(let g=d+.025;g<m-.018;g+=.022)c("ironBlack",g,g+.004,v+.018,p-.018,.0075);for(const g of[-.019,.019])c("ironBlack",i-.01,i+.01,l+g-.015,l+g+.015,.009)}else c("ironBlack",i-.013,i+.013,l-.011,l+.011,.007)}}class Ge{constructor(){X(this,"pos",[]);X(this,"nor",[]);X(this,"uv",[]);X(this,"idx",[]);X(this,"seeds",[]);X(this,"seed",0);X(this,"extra",{});X(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(t,e){this.extra[t]||(this.extra[t]=new Array(this.vertexCount*e).fill(0),this.extraSize[t]=e)}vertex(t,e,a,n,r){const s=this.vertexCount;this.pos.push(t[0],t[1],t[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(a,n),this.seeds.push(this.seed);for(const u of Object.keys(this.extra)){const c=this.extraSize[u],i=r&&r[u]?r[u]:new Array(c).fill(0);for(let l=0;l<c;l++)this.extra[u].push(i[l])}return s}tri(t,e,a){this.idx.push(t,e,a)}quad(t,e,a,n,r=0,s=0,u){const c=z1(t,e,n),i=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),l=Math.hypot(n[0]-t[0],n[1]-t[1],n[2]-t[2]),f=this.vertex(t,c,r,s,u),h=this.vertex(e,c,r+i,s,u),v=this.vertex(a,c,r+i,s+l,u),p=this.vertex(n,c,r,s+l,u);this.tri(f,h,v),this.tri(f,v,p)}quadUV(t,e,a,n,r,s,u,c){const i=z1(t,e,n),l=this.vertex(t,i,r[0],r[1]),f=this.vertex(e,i,s[0],s[1]),h=this.vertex(a,i,u[0],u[1]),v=this.vertex(n,i,c[0],c[1]);this.tri(l,f,h),this.tri(l,h,v)}box(t,e,a,n,r,s){this.quad([t,e,s],[n,e,s],[n,r,s],[t,r,s],t,e),this.quad([n,e,a],[t,e,a],[t,r,a],[n,r,a],-n,e),this.quad([n,e,s],[n,e,a],[n,r,a],[n,r,s],s,e),this.quad([t,e,a],[t,e,s],[t,r,s],[t,r,a],-a,e),this.quad([t,r,s],[n,r,s],[n,r,a],[t,r,a],t,-s),this.quad([t,e,a],[n,e,a],[n,e,s],[t,e,s],t,a)}obox(t,e,a,n,r,s,u,c){const i=-n,l=a,f=r/2,h=s/2,v=(y,k)=>[t+a*y+i*k,e+n*y+l*k],p=v(-f,-h),d=v(f,-h),m=v(f,h),g=v(-f,h),M=(y,k)=>this.quad([y[0],u,y[1]],[k[0],u,k[1]],[k[0],c,k[1]],[y[0],c,y[1]],0,u);M(d,p),M(m,d),M(g,m),M(p,g),this.quad([p[0],c,p[1]],[g[0],c,g[1]],[m[0],c,m[1]],[d[0],c,d[1]],0,0)}horizontal(t,e,a=!0,n,r=[]){const s=[...t];for(const h of r)s.push(...h);const u=t.map(h=>new tt(h[0],h[1])),c=r.map(h=>h.map(v=>new tt(v[0],v[1]))),i=U1.triangulateShape(u,c),l=a?[0,1,0]:[0,-1,0],f=this.vertexCount;for(const h of s){const v=n?n(h[0],h[1]):[h[0],h[1]];this.vertex([h[0],e,h[1]],l,v[0],v[1])}for(const h of i){const v=s[h[0]],p=s[h[1]],d=s[h[2]];(p[0]-v[0])*(d[1]-v[1])-(p[1]-v[1])*(d[0]-v[0])<0===a?this.tri(f+h[0],f+h[1],f+h[2]):this.tri(f+h[0],f+h[2],f+h[1])}}merge(t){const e=this.vertexCount;this.pos.push(...t.pos),this.nor.push(...t.nor),this.uv.push(...t.uv),this.seeds.push(...t.seeds);for(const a of t.idx)this.idx.push(a+e)}build(){const t=new Gt;t.setAttribute("position",new Oe(this.pos,3)),t.setAttribute("normal",new Oe(this.nor,3)),t.setAttribute("uv",new Oe(this.uv,2)),t.setAttribute("aSeed",new Oe(this.seeds,1));for(const e of Object.keys(this.extra))t.setAttribute(e,new Oe(this.extra[e],this.extraSize[e]));return t.setIndex(this.vertexCount>65535?new B1(this.idx,1):new O1(this.idx,1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}}function z1(o,t,e){const a=t[0]-o[0],n=t[1]-o[1],r=t[2]-o[2],s=e[0]-o[0],u=e[1]-o[1],c=e[2]-o[2];let i=n*c-r*u,l=r*s-a*c,f=a*u-n*s;const h=Math.hypot(i,l,f)||1;return i/=h,l/=h,f/=h,[i,l,f]}const P1=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function zs(o,t){const e=new Bt;e.name="W1";const a=new Map;function n(p){return a.has(p)||a.set(p,new Ge),a.get(p)}const r=(p,d,m)=>{const[g,M]=p===co?J1(d):p0(p,d);return[g,m,M]},s=(p,d,m,g,M,y,k)=>{if(p==="coping"){P0(n(p),[r(d,g,k),r(d,M,k),r(m,M,k),r(m,g,k)],k-y);return}const[z,x]=p0((d+m)/2,(g+M)/2);y>0&&n(p).quad(r(d,g,y),r(m,g,y),r(m,M,y),r(d,M,y)),n(p).obox(z,x,s0.ax,s0.az,m-d,M-g,y,k)};function u(p,d,m,g=!0){const M=new _e(d.build(),m);M.name=p,M.receiveShadow=!0,M.castShadow=g,e.add(M)}const c=new Ge;for(let p=1;p<g0.length;p++){const[d,m]=g0[p-1],[g,M]=g0[p],y=p===4?1.12:1.03;c.quad(r(d,-y,m),r(d,y,m),r(g,y,M),r(g,-y,M));for(const k of[-1,1]){if(k<0&&d===10.1)continue;const z=y*k,x=[r(d,z,0),r(g,z,0),r(g,z,M),r(d,z,m)];k<0&&x.reverse(),n("stucco").quad(x[0],x[1],x[2],x[3])}}const i=n("stucco");c.quad(r(10.1,-1.5,.57),r(10.1,-1.03,.57),r(11.5,-1.03,.57),r(11.5,-1.5,.57)),i.quad(r(11.5,-1.5,0),r(10.1,-1.5,0),r(10.1,-1.5,.57),r(11.5,-1.5,.57));function l(p,d,m,g){i.quad(r(p,d,0),r(p,m,0),r(p,m,g),r(p,d,g))}l(2,-1.03,1.03,.85),l(11.5,-1.12,-1.5,.57),l(11.5,1.03,1.12,.57),u("W1-paving",c,t,!1),s("stucco",6.4,10.09,1,1.1,0,.98),s("lawn",6.4,9.99,1.1,2.22,0,.938),s("painted",9.99,10.09,1.1,2.22,0,.98),s("stucco",6.4,9.12,-2.38,-1.01,0,1.05),s("stucco",9.12,10.1,-1.11,-1.01,0,1.055),s("stucco",10,10.1,-2.38,-1.11,0,1.055),s("lawn",9.12,10,-2.38,-1.11,0,1.018),s("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),s("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),s("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),s("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),s("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const p of[-1,1]){const d=p<0?-1.08:.99,m=d+.09,g=n("painted"),M=v0(2)+.023,y=v0(6.4)+.023;g.quad(r(2,d,M),r(2,m,M),r(6.4,m,y),r(6.4,d,y));for(const[k,z,x]of[[2,6.4,m],[6.4,2,d]])g.quad(r(k,x,0),r(z,x,0),r(z,x,v0(z)+.023),r(k,x,v0(k)+.023));g.quad(r(2,d,0),r(2,m,0),r(2,m,M),r(2,d,M)),g.quad(r(6.4,m,0),r(6.4,d,0),r(6.4,d,y),r(6.4,m,y))}s("ironBlack",10.045,10.155,-.91,.045,.565,.578),s("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),s("stucco",11.5,13.5,-2.11,-1.89,0,2.3),s("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const f=(p,d,m,g)=>({left:p0(p,d),right:p0(p,m),base:0,top:g});w1(n("painted"),[f(11.5,-.99,-.91,.707),f(24.95,-.99,-.91,.707),f(25.78,-.878,-.758,.8)]),w1(n("soil"),[f(11.5,-1.9,-.94,.69),f(24.95,-1.9,-.94,.69),f(25.78,-1.9,-.82,.69),f(29.65,-1.9,-.82,.69)]),s("painted",11.49,11.6,-1.89,-.99,0,.707),s("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),s("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),s("coping",11.49,11.75,.96,3.31,2.49,2.535),s("coping",11.75,13.652,.96,1.29,2.49,2.535),s("coping",14.848,15.42,.96,1.29,2.49,2.535);function h(p,d,m,g){const{s:M,face:y,width:k,sill:z,head:x}=P1[p],T=M-k/2,E=M+k/2,se=p===0?1.26:1.91;p===0?Ro(n("stucco"),s0,y,se,[[d,0],[m,0],[m,g],[M+Kt,g],[M+Kt,x],[E,x],[E,z],[T,z],[T,x],[M-Kt,x],[M-Kt,g],[d,g]]):Ro(n("stucco"),s0,y,se,[[d,0],[m,0],[m,g],[d,g]],[[[T,z],[E,z],[E,x],[T,x]]]),s("timberDark",T,E,y+.12,y+.18,z,x),p&&s("painted",d,m,y-.05,y,0,.81)}h(0,11.52,15.42,2.49),h(1,15.42,19.72,6.26),h(2,19.72,25.65,6.26),s("stucco",11.52,11.72,1.26,3.28,0,2.49);const v=new _e(new Tt(.48,1.05,Xt.soil,20),o.soilMound);v.name="W1-Musa-bed",v.position.set(Xt.x,Xt.soil/2,Xt.z),v.receiveShadow=!0,e.add(v),ks(e,s,n,P1),e.userData.dispose=()=>{e.removeFromParent(),e.traverse(p=>{var d;p instanceof _e&&(p.geometry.dispose(),(p.name.startsWith("banana-")||p.name==="W1-sign")&&((d=p.material.map)==null||d.dispose(),p.material.dispose()))})};for(const[p,d]of a)u("W1-"+p,d,o[p]);return e}et(p0(0,0),[22.77,45.73]);const uo=[1.35,2.8],o1=uo[0]-.38;function Ke(o){let t=o>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function u0(o){let t=2166136261;for(let e=0;e<o.length;e++)t^=o.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function D(o,t,e){return t+(e-t)*o()}function Ps(o,t,e){const a=Ke(2708),n=o(We({key:"eva-leaf",params:{side:Jt},translucency:!0,surface:`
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
}`})),r=o(t.bark),s=new J(0,1,0),u=x=>x.toArray();function c(x,T,E,se=E*.65){const W=T.clone().sub(x).normalize(),U=W.clone().cross(Math.abs(W.y)>.96?new J(1,0,0):s).normalize(),Z=W.clone().cross(U),ce=E>.036?8:3;let oe=x.clone().addScaledVector(U,E),le=T.clone().addScaledVector(U,se);for(let fe=1;fe<=ce;fe++){const me=Math.PI*2*fe/ce,be=U.clone().multiplyScalar(Math.cos(me)).addScaledVector(Z,Math.sin(me)),Me=x.clone().addScaledVector(be,E),Pe=T.clone().addScaledVector(be,se);r.quad(u(oe),u(Me),u(Pe),u(le)),E>.024&&(r.quad(u(x),u(Me),u(Me),u(oe)),r.quad(u(T),u(le),u(le),u(Pe))),oe=Me,le=Pe}}function i(x,T,E,se,W,U=0){if(E<.001)return;const Z=Math.cos(T),ce=Math.sin(T),oe=x.clone().add(new J(Z*E,se,ce*E)),le=x.clone().lerp(oe,.49);le.y+=E*.21,n.seed=U+a();for(const fe of[-1,1]){const me=le.clone().add(new J(ce*W*fe,-W*.38,-Z*W*fe)),be=x.clone().lerp(oe,.81).add(new J(ce*W*fe*.66,E*.08,-Z*W*fe*.66));n.quadUV(u(x),u(me),u(be),u(oe),[.5,0],[.5+fe*.5,.48],[.5+fe*.33,.81],[.5,1])}}function l(x,T,E,se=0){const W=a()*6;for(let U=0;U<E;U++){const Z=T*(.51+.6*a());i(x,W+U*2.4,Z,Z*(a()*1.9-.96),Z*(se?.43:.24),se)}}function f(x,T,E,se,W=0){const U=r.idx.length,Z=n.idx.length;for(let ce=0;ce<se*(.55+e*.45);ce++){const oe=ce*2.4,le=E*Math.sqrt(a()),fe=x.clone().add(new J(Math.cos(oe)*le,T*(.5+a()*.51),Math.sin(oe)*le));c(x,fe,.009,.003);for(let me=1;me<=3;me++)l(x.clone().lerp(fe,me/3),.067+E*.13,6);W&&a()<.23&&l(fe,.048,7,W)}x.x>o1-E-.12&&x.x<uo[1]+E+.12&&x.z>1&&(r.idx.length=U,n.idx.length=Z)}for(const[x,T]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let E=x;E<T;E+=.14)f(new J(E,je(E)+.05,1.31),.24+a()*.092,.111,9);for(let E=x+.51;E<T;E+=1.26+a()*.75)f(new J(E,je(E)+.05,2.1+a()*.49),.4+a()*.48,.31,18,1)}for(const[x,T]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let E=x;E<T;E+=.26)f(new J(E,x>32?.66:je(x)+.26,x>32?-2.067:-1.26),.33+a()*.43,.17,14,a()<.5?2:1);function h(x,T,E,se,W){const U=x.clone().add(new J(Math.cos(T)*E,E*(.31+a()),Math.sin(T)*E));if(x.x<22?U.z=Math.max(-1.14,U.z):U.z=Math.max(-3.19,Math.min(-2.28,U.z)),W>.035){const Z=x.clone().lerp(U,.43);Z.y-=.09*E,Z.x+=.11*E*Math.sin(T),c(x,Z,W,W*.83),c(Z,U,W*.83,W*.64)}else c(x,U,W,W*.64);if(se)for(let Z=0;Z<3;Z++)h(U,T+Z*2.1+a(),E*.66,se-1,W*.56);else for(let Z=0;Z<4;Z++)l(x.clone().lerp(U,.25*(Z+1)),.263,9)}const v=new J(31.47,.82,-3.05),p=o(t.pot);for(let x=0;x<20;x++){const T=(E,se,W)=>[v.x+Math.cos(E*Math.PI/10)*se,W,v.z+Math.sin(E*Math.PI/10)*se];p.quad(T(x,.18,.82),T(x,.265,1.24),T(x+1,.265,1.24),T(x+1,.18,.82)),p.quad(T(x,.27,1.19),T(x,.27,1.26),T(x+1,.27,1.26),T(x+1,.27,1.19)),o(t.soil).quad(T(x,0,1.24),T(x+1,.27,1.24),T(x+1,.27,1.24),T(x,.27,1.24))}const d=new J(31.31,2.14,-2.91);c(v,d,.042);for(let x=0;x<8;x++)h(d,x*2.4,.23+.03*x,1,.018);f(new J(31.47,1.21,-3.05),.32,.21,14);const m=new J(17.34,.87,-1.31),g=new J(17.21,2.62,-1.21),M=new J(17.43,1.63,-1.26),y=[[m,.135],[m.clone().lerp(M,.68),.111],[M,.11],[M.clone().lerp(g,.22),.099],[g,.078]];for(let x=0;x<12;x++){let T=function(E,se){const[W,U]=y[E],Z=se*Math.PI/6;return u(W.clone().add(new J(Math.cos(Z)*U,0,Math.sin(Z)*U)))};for(let E=1;E<y.length;E++)r.quad(T(E-1,x),T(E,x),T(E,x+1),T(E-1,x+1));r.quad(u(g),T(4,x+1),T(4,x+1),T(4,x))}for(const x of[-1,1]){const T=M.clone().lerp(g,x<0?.39:.68),E=T.clone().add(new J(x*.24,.32,.055)),se=E.clone().add(new J(x*.46,.43,.19));c(T,E,.069,.054),c(E,se,.057,.039),h(se,x<0?2.7:.31,.58,2,.039)}for(let x=0;x<12;x++)h(g,x*2.4,.32+a()*.2,2,.028);for(let x=0;x<6;x++)h(g,x*1.04,.73+a()*.36,3,.081);for(let x=0;x<5;x++){const T=new J(8.97+a()*.77,.83,-2.98+a()*.5),E=T.clone().add(new J(a()*.48-.24,1.1+a(),a()*.54-.27));c(T,E,.094,.063);for(let se=0;se<9;se++){const W=.5+x*.82+se*Math.PI+.24*a(),U=E.clone().add(new J(Math.cos(W)*a()*.83,.32+a()*.76,Math.sin(W)*a()*.87));c(E,U,.03,.015);const Z=.29+a()*.73,ce=.53+a()*.91,oe=.213+a()*.14;n.seed=.18+a()*.77;const le=Math.cos(W),fe=Math.sin(W);for(const me of[-1,1]){let be=U,Me=U.clone().add(new J(fe*.005*me,0,-le*.005*me));for(let Pe=1;Pe<=9;Pe++){const A=Pe/9,Q=oe*Math.pow(Math.sin(Math.PI*A),.56),pe=.24*Math.sin(A*Math.PI),ge=U.clone().add(new J(le*Z*A,ce*A+pe,fe*Z*A)),ne=ge.clone().add(new J(fe*Q*me,-Q*(.35+.27*Math.sin(A*11+x)),-le*Q*me)),S=(Pe-1)/9;if(Pe===1||Pe===9||(se+3*x+Pe*2+me)%13!==0)n.quadUV(u(be),u(ge),u(ne),u(Me),[.5,S],[.5,A],[.5+.5*me,A],[.5+.5*me,S]);else{const I=Me.clone().lerp(ne,.8);n.quadUV(u(be),u(ge),u(I),u(Me),[.5,S],[.5,A],[.5+.5*me,A],[.5+.5*me,S])}be=ge,Me=ne}}}}function k(x,T,E,se){const W=x.clone().lerp(T,.68);x.x>33&&W.set(34.25,2.86,-2.02),W.x-=.16,c(x,W,.032),c(W,T,.024);for(let U=0;U<6;U++){const Z=.28+.12*U,ce=x.clone().lerp(W,Z),oe=U%2?1:-1,le=ce.clone().add(new J((.09+a()*.21)*oe,.21+a()*.19,x.z>0?-.06:.06));for(let fe=1;fe<=3;fe++){const me=ce.clone().lerp(le,fe/4),be=me.clone().add(new J(oe*(.06+.17*a()),a()*.29-.095,(x.z>0?-1:1)*.085));c(me,be,.005,.002),l(be,.114,6),se&&U>2&&a()<.42&&l(be,.065,6,se)}c(ce,le,.009),l(le,.14,9),l(ce,.09,6)}for(const U of[-1,1]){let Z=T;for(let ce=1;ce<=12;ce++){const oe=T.clone().addScaledVector(E,ce*U/12);oe.y+=.13*Math.sin(ce*.75)+.16*Math.sin(ce*.49+x.x)-.095*a(),c(Z,oe,.014);for(let le=0;le<6;le++){const fe=oe.clone().add(new J(a()*.38-.19,a()*.66-.36,a()*.36-.18));c(oe,fe,.004),l(fe,.134,8),l(oe.clone().lerp(fe,.49),.113,5),se&&a()<.71&&l(fe,.099,9,se)}Z=oe}}}for(const[x,T,E]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1],[27.6,.925,1]])k(new J(x,je(x),T),new J(x,je(x)+2.06,T-.04),new J(x>27?.81:x===16.63?1.34:x===22?1.02:1.81,0,0),E);k(new J(28.87,.86,-1.22),new J(28.68,3.68,-1.19),new J(1.49,0,0),1),k(new J(33.73,.66,-2.05),new J(34.33,2.96,-.89),new J(0,0,1.32),1),k(new J(11.27,.77,-5.43),new J(11.24,2.67,-4.58),new J(0,0,1.68),1),k(new J(24.05,.63,1.69),new J(24.09,2.74,2.16),new J(0,0,1.23),1);for(let x=32.2;x<34.1;x+=.13){const T=new J(x,.68,-2.03);for(let E=0;E<13;E++)i(T,E*2.4,.18+a()*.21,.08+a()*.36,.019)}for(let x=16.58;x<20.63;x+=.3){const T=new J(x,je(16.3)+.295,-1.13);for(let E=0;E<9;E++)i(T,E*2.4,.088+a()*.15,.15+a()*.21,.012)}for(const x of[18.52,20.86]){const T=new J(x,.65,4.1);c(T,T.clone().addScaledVector(s,2.54),.048);for(let E=0;E<10;E++)f(T.clone().addScaledVector(s,.236*E),.36,E>7?.12:.23,13)}const z=new J(17.86,3.17,3.82);c(new J(18,.65,3.82),z,.103,.082);for(let x=0;x<14;x++){const T=x*2.4,E=Math.cos(T),se=Math.sin(T);let W=z;for(let U=1;U<=17;U++){const Z=U/17,ce=z.clone().add(new J(E*Z*1.43,2.37*Z-(1.1+x*.128)*Z*Z,se*Z*1.43));c(W,ce,.013*(1-Z*.8));for(const oe of[-1,1])i(ce,T+oe*1.24,.38*Math.sin(Math.PI*Z)+.04,-.215*Z,.032);W=ce}}for(const x of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])f(new J(x,je(16.3)+.28,-1.25),.57+a()*.32,.146,18);for(const x of[5.81,7.19,18.76,20.64])for(let T=0;T<5;T++)f(new J(x,je(x)+.05,1.47+T*.125),.25+a()*.13,.092,7)}function Ts(o,t,e){const a=o.painted,n=o.ironBlack,r=o.timberDark;e(o.ironGreen,33.11,33.44,.203,.41,1.53,1.89),e(n,33.15,33.4,.193,.21,1.76,1.8),e(o.ironGreen,33.09,33.46,.182,.42,1.883,1.92),e(o.brass,33.24,33.29,.193,.21,1.615,1.65),oo(t(a),Array.from({length:25},(c,i)=>{const l=-5.22+i*.052,f=2.98-.4*(l+4.6)**2;return[[11.72,2.69,l],[11.72,f,l],[11.36,f,l],[11.36,2.69,l]]}));for(let c=0;c<12;c++){const i=-5.074+c*.079;e(r,11.51,11.55,i,i+.075,.805,2.73)}e(o.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const c of[-5.66,-3.39]){e(a,11.65,11.78,c-.63,c+.63,4,5.92),e(r,11.63,11.66,c-.5,c+.5,4.1,5.72);for(let i=0;i<24;i++)e(r,11.592,11.633,c-.48,c+.48,4.11+i*.066,4.161+i*.066);e(a,11.55,11.79,c-.66,c+.66,5.73,5.85)}function s(c,i,l,f,h,v,p){const d=c-l/2,m=c+l/2,g=(k,z,x,T,E,se,W)=>e(k,z,x,i+(v>0?T:-E),i+(v>0?E:-T),f+se,f+W),M=p==="gate";M||g(o.glass,d,m,0,.035,0,h);for(const k of[d-.06,m])g(a,k,k+.06,-.012,M?.11:.122,-.04,h+.065);if(g(a,d-.09,m+.09,0,.11,h,h+.085),g(o.terracotta,d-.08,m+.08,0,.14,-.04,0),p==="grille"){for(let k=d;k<=m;k+=.106)g(n,k,k+.016,.118,.134,0,h);for(const k of[0,.19,h*.53,h-.18,h-.025])g(n,d,m,.104,.126,k,k+.024);for(const k of[d,m-.032])g(n,k,k+.032,.035,.14,0,h);g(r,c-.024,c+.024,.034,.06,0,h);return}const y=Math.ceil(l/.088);for(let k=0;k<y;k++){const z=d+k*l/y;g(k%5===1?o.timberBench:r,z,z+l/y-.003,.034,.063,.01,h)}for(const k of[d,c-.024,m-.048])g(r,k,k+.048,.06,.081,0,h);if(M){for(const k of[.01,h-.13])g(r,d,m,.064,.085,k,k+.112);g(o.brass,m-.14,m-.084,.064,.108,.89,1.04),g(o.steel,m-.22,m-.085,.106,.135,.96,.985)}else for(let k=.07;k<h-.06;k+=.06)g(r,d+.04,m-.04,.061,.09,k,k+.039)}s(12.43,-1.96,.89,.78,2.1,1,"gate"),s(6.5,3.58,.94,.77,1.92,-1,"gate"),s(19.7,4.54,1.54,.65,2,-1,"gate"),s(25.515,1.14,1,.57,2.1,-1,"gate"),s(29.245,1.92,1.05,.87,2.09,-1,"gate"),s(32.49,.61,.83,.57,2.1,-1,"gate");for(const[c,i,l]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])s(c,i,l,1.58,1.55,1,"grille");for(const[c,i,l]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])s(c,i,l,4.19,1.56,1,"shutter");for(const[c,i]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])s(c,i,1.38,4.05,1.63,-1,"shutter");for(const[c,i,l]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])e(a,c,i,l-.22,l+.108,6.18,6.36),e(a,c,i,l-.16,l+.045,6.36,6.47);e(a,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const c of[11.87,12.91])e(r,c,c+.078,-1.8,-1.38,2.89,2.99);e(o.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),e(o.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const c of[29.55,31.97]){e(a,c,c+.17,-1.86,-1.67,.59,3.2);for(const i of[.62,1.55,2.89])e(a,c>31&&i<1?32:c-.03,c+.2,-1.9,-1.64,i,i+.08)}oo(t(a),Array.from({length:43},(c,i)=>{const l=Math.cos(Math.PI*(1-i/42)),f=30.845+1.155*l,h=3.12-.63*(1-Math.sqrt(1-l*l));return[[f,h,-2.08],[f,3.15,-2.08],[f,3.15,-1.765],[f,h,-1.765]]})),e(o.soil,27.25,27.94,.875,1.035,.82,.961),e(a,27.19,28,.832,.875,.42,.998);for(const c of[27.19,27.94])e(a,c,c+.06,.875,1.035,.42,.998);for(const[c,i]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])e(a,c,i,.947,1.08,.41,.91),e(a,c,i,.932,1.08,.91,.938);e(a,31.41,31.91,-3.501,-3.48,1.04,1.42),e(o.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),e(n,31.95,32.02,-1.88,-1.21,2.95,3.006),e(n,31.85,32.09,-1.46,-1.2,2.86,2.95),e(o.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),e(n,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const c of[31.86,32.056])for(const i of[-1.44,-1.226])e(n,c,c+.02,i,i+.02,2.58,2.89);const u=Lo(new xe(.19,.082,.054),"eva-oxide");u.name="oxidised-iron";for(let c=0;c<48;c++){let i=function(p,d,m){const g=29.99+Math.cos(p)*d;return[g,je(g)+m,-.63+Math.sin(p)*d]},l=function(p,d,m,g){const M=t(u);M.quad(i(f,p,m),i(h,p,m),i(h,d,m),i(f,d,m)),M.quad(i(f,d,g),i(f,d,m),i(h,d,m),i(h,d,g)),p>0&&M.quad(i(h,p,g),i(h,p,m),i(f,p,m),i(f,p,g))};const f=c*Math.PI/24,h=(c+1)*Math.PI/24,v=t(u);v.quad(i(f,0,.003),i(h,.192,.003),i(h,.192,.003),i(f,.192,.003)),v.quad(i(f,.192,-.01),i(f,.192,.003),i(h,.192,.003),i(h,.192,-.01));for(const p of[.033,.073,.113,.146,.181])l(p,p+.008,.007,.003);if(c%3===0){const[p,d,m]=i(f,.166,.003);e(o.steel,p-.005,p+.005,m-.005,m+.005,d-.001,d+.003)}}for(let c=-7;c<=7;c++){const i=29.99+c*.017,l=Math.sqrt(.138**2-(i-29.99)**2);e(u,i-.0025,i+.0025,-.63-l,-.63+l,je(i)+.002,je(i)+.0055)}for(const[c,i,l]of[[0,9.79,-1.06],[0,o1,1.06],[uo[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let f=c;f<i;f+=.54){const h=Math.min(i,f+.54);e(a,f,h,l-.06,l+.06,.21,je(f)+.114),e(a,f,h,l-.049,l+.049,je(f)+.112,je(f)+.124)}for(const c of[.45,26.08]){const i=je(c);for(let l=0;l<57;l++)e(u,c-.055,c+.055,-1+l*.035,-.982+l*.035,i-.004,i+.007);for(const l of[c-.066,c+.055])e(u,l,l+.011,-1,1,i-.008,i+.008)}for(const[c,i,l]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const f=je(c)+(c<4?.075:.007);e(u,c-l/2,c+l/2,i-l*.42,i+l*.42,f-.03,f),e(u,c-l*.46,c+l*.46,i-l*.38,i+l*.38,f,f+.004);for(let h=-5;h<=5;h++){const v=c+h*l*.075;e(u,v-.004,v+.004,i-l*.34,i+l*.34,f+.004,f+.006)}}for(const[c,i]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const l=je(c),f=c===1.8?2.83:.61;if(e(o.ironGreen,c-.065,c+.065,i-.065,i+.065,l,l+f),e(o.lanternPane,c-.11,c+.11,i-.11,i+.11,l+f-.16,l+f+.042),e(n,c-.133,c+.133,i-.133,i+.133,l+f+.04,l+f+.086),f>1){for(let h=0;h<9;h++){const v=.18-.017*h;e(n,c-v,c+v,i-v,i+v,l+f+.086+h*.02,l+f+.106+h*.02)}e(o.steel,c-.16,c+.16,i-.02,i+.086,l+2.28,l+2.39)}}}const Ds=()=>We({key:"eva-pressed-clay",surface:Yn+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${Re(qe.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${Re(qe.face.porch)};
  bool tread=face==${Re(qe.face.tread)};
  float approach=smoothstep(${Re(qe.blendStart)},${Re(qe.end)},uv.x);
  float pitch=(porch||tread)?${Re(qe.porch.pitch)}:${Re(qe.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${Re(qe.porch.halfJoint)}:mix(${Re(qe.clay.halfJoint)},${Re(qe.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${Re(qe.clay.halfBand)} && abs(uv.y)<=1.){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),ln=()=>We({key:"eva-lime",surface:`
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
}`}),As=()=>We({key:"eva-earth",surface:`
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
}`});function Cs(o,t=1){const e=new Bt;e.name="W2",e.position.set(ot.ox,0,ot.oz),e.rotation.y=Math.atan2(-ot.az,ot.ax);const a=Ds(),n=ln(),r=As(),s=new Map;function u(y){return s.has(y)||s.set(y,new Ge),s.get(y)}function c(y,k,z,x,T,E,se){u(y).box(k,E,x,z,se,T)}function i(y,k,z,x,T,E=0,se=!1){const W=[k,...k0.filter(Z=>Z>k&&Z<z),z];function U(Z,ce){return[Z,je(Z)+E,ce+(se?ut(Z):0)]}for(let Z=1;Z<W.length;Z++){const ce=W[Z-1],oe=W[Z];u(y).quadUV(U(ce,x),U(ce,T),U(oe,T),U(oe,x),[ce,x],[ce,T],[oe,T],[oe,x])}}let l=0;for(const y of qe.drains)i(a,l,y-qe.drainHalfWidth,-1,1),i(o.ironBlack,y-qe.drainHalfWidth,y+qe.drainHalfWidth,-1,1),l=y+qe.drainHalfWidth;i(a,l,Je,-1,1,0,!0);const f=y=>{const[k,z]=Ue(ot,...ae(Lt,qe.ramp.end,-y));return[k,.5,z]};u(a).quadUV([Je,je(Je),ut(Je)-1],[Je,je(Je),ut(Je)+1],f(1.05),f(-1.05),[Je,-1],[Je,1],[Je+qe.gate-qe.ramp.end,1.05],[Je+qe.gate-qe.ramp.end,-1.05]),i(o.lawn,0,9.9,-6,-1,.07);for(const[y,k,z]of[[0,o1,3.6],[uo[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])i(r,y,k,1,z,.06);for(const[y,k,z]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){i(a,y,k,1,z);for(const x of[y-.11,k])c(n,x,x+.11,1.1,z,.25,je(x)+.115)}i(a,20.78,23.61,-1.5,-1),i(a,11.45,16.3,-1.82,-1),i(a,9.9,11.45,-5.15,-1),c(n,9.79,9.9,-6,-1,.26,je(9.9)+.12),i(r,9.9,11.45,-6,-5.15,.06),c(n,9.9,11.45,-5.25,-5.15,.26,.918),i(a,24.24,29.5,1,1.24),c(n,24.32,28.55,1.21,3.24,.3,.67);function h(y,k,z,x,T=2){c(n,y,k,z,x,0,je((y+k)/2)+T)}h(2.9,3.12,3.6,10.1);for(const y of[6.5,10.84,15.19])h(y,y+.19,3.71,10.4,1.86);h(2.9,6.025,3.49,3.71),h(6.975,15.19,3.49,3.71),h(15.19,15.41,3.6,4.72),h(15.19,18.9,4.51,4.73),h(20.5,24.25,4.51,4.73),c(o.timber,6.025,6.975,3.58,3.67,.73,2.69),c(o.timber,18.9,20.5,4.54,4.65,.6,2.68),h(11.66,11.86,-6.35,-1.801,5.7),h(11.45,11.69,-6.2,-5.075),h(11.45,11.69,-4.125,-1.78),c(o.timber,11.54,11.64,-5.075,-4.125,.8,2.75),h(11.69,11.92,-3.52,-1.8,5.68),h(12.94,16.3,-3.52,-1.8,5.68),c(o.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),c(n,11.92,12.94,-3.52,-1.8,2.91,6.45),c(o.terracotta,11.92,12.94,-2,-1.77,.56,.78),h(16.3,20.78,-3.51,-1.5,5.65),h(23.61,29.54,-3.51,-1.49,5.72),c(n,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[y,k]of[[16.3,20.78],[23.61,29.54]]){c(o.painted,y,k,-1.5,-1,0,je(y)+.29);const x=je(y)+.29;c(r,y+.066,k-.066,-1.5+.01,-1.078,x,x+.022),c(n,y,k,-1.078,-.992,x,x+.067);for(const T of[y,k-.066])c(n,T,T+.066,-1.5,-1.078,x,x+.067)}h(29.54,29.68,-3.51,-1.8,5.77),h(32,34.2,-3.51,-2.27,5.77),c(n,29.68,32,-3.51,-1.8,3.13,6.31);function v(y,k,z,x,T,E,se=qe.face.tread){const W=u(o.terracotta),U=[[y,E,z],[y,E,x],[k,E,x],[k,E,z]],Z=U.map(([oe,,le])=>[oe,T,le]);W.quad(Z[3],Z[2],Z[1],Z[0]);for(let oe=0;oe<4;oe++){const le=(oe+1)%4;W.quad(Z[oe],Z[le],U[le],U[oe])}const ce=u(a);ce.seed=se,ce.quadUV([y,E,z],[y,E,x],[k,E,x],[k,E,z],[y,z],[y,x],[k,x],[k,z]),ce.seed=qe.face.lane}v(29.68,32,-3.51,-1.8,.3,.82,qe.face.porch),c(o.painted,29.68,30.82,-1.8,-1.25,.3,.68),c(o.painted,29.68,30.82,-1.8,-1.57,.68,.804),v(29.68,30.82,-1.58,-1.235,.68,.696),v(29.68,30.82,-1.8,-1.56,.804,.82),P0(u(o.rubber),[[30.82,.82,-1.8],[30.82,je(30.82),ut(30.82)-1],[32,je(32),ut(32)-1],[32,.82,-1.8]],0,.32);for(const[y,k,z]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const x=(E,se)=>[E,je(E),se],T=E=>ut(E)-1;u(a).quadUV(x(y,z),x(y,T(y)),x(k,T(k)),x(k,z),[y,z-ut(y)],[y,-1],[k,-1],[k,z-ut(k)])}function p(y,k,z,x,T,E){const se=(W,U)=>[W,je(W)+T,U];P0(u(E),[se(y,x),se(y,ut(y)-1-z),se(k,ut(k)-1-z),se(k,x)],0,.25)}const d=34.18,m=(y,k)=>[y,je(y)+.19,k];p(32.08,d-.08,0,-2.27,.17,n),P0(u(r),[m(32.08,-2.27),m(32.08,ut(32.08)-1.081),m(d-.08,ut(d-.08)-1.081),m(d-.08,-2.27)],.02);for(const y of[32,d-.08])p(y,y+.08,0,-2.27,.24,n);const g=(y,k)=>[y,je(y)+.24,ut(y)-1-k];P0(u(n),[g(32.08,.081),g(32.08,0),g(d-.08,0),g(d-.08,.081)],.07),p(d,Je,0,-1.96,.17,n),h(34.18,Je,-2.32,-1.91,2.27);const M=Je-32.94;u(n).obox(32.94+M/2,.85,.985,-.1724,M*1.024,1,0,2.78),i(a,29.5,Je,1,1.5,0,!0),h(24.24,25.01,1.04,1.23,2.08),h(26.02,28.65,1.04,1.23,2.08),h(24.24,24.44,1.23,3.43,2.08),h(24.24,28.65,3.14,3.43,5.68),c(o.timberDark,25.01,26.02,1.14,1.24,.5,2.68),oo(u(o.painted),Array.from({length:31},(y,k)=>{const z=24.82+k*.047,x=2.91-.31*(z-25.5)**2;return[[z,2.66,.98],[z,x,.98],[z,x,1.32],[z,2.66,1.32]]}));for(const y of[24.9,26.02])c(n,y,y+.11,.986,1.31,.32,2.69);for(const[y,k]of[[24.24,24.9],[26.13,28.42]])c(n,y,k,1.006,1.262,2.61,2.716);c(n,24.207,24.47,1.262,3.19,2.61,2.716),h(29.84,32.04,.99,3.43,5.68),c(n,28.65,29.84,1.04,3.42,3.01,6.26),c(o.timberDark,28.65,29.84,1.92,3.42,.45,3.01),c(o.painted,28.65,29.84,.93,1.96,.45,.71),c(o.painted,28.65,29.84,1.22,1.96,.71,.87),c(n,28.42,28.65,1.04,3.43,.42,6.26),c(o.timberDark,32.04,32.94,.61,3.42,.45,2.7),c(n,32.04,32.94,.46,3.42,2.7,6.26),c(o.terracotta,32.04,32.94,.43,.66,.4,.57),c(n,31.91,32.04,.46,1.02,.31,6.26),c(n,32.94,33.05,.44,1.03,.31,6.26),v(28.65,29.84,.918,1.23,.71,.725),v(28.65,29.84,1.216,1.96,.87,.885),Ts(o,u,c),Ps(u,o,t);for(const[y,k]of s){const z=new _e(k.build(),y);z.name=y===a?"W2-clay":y===n?"W2-lime":y===r?"W2-earth":"W2-"+(Object.keys(o).find(x=>o[x]===y)??(y.name||"leaves")),z.castShadow=z.receiveShadow=!0,e.add(z)}return e}const ro=zo.regions.filter(o=>o.kind==="lawn").map(o=>o.ring),Es="elena-south-lawn-west-wall",n0=(o,t)=>et(o,[t[0]-o[0],t[1]-o[1]]),eo=(o,t)=>Math.hypot(t[0]-o[0],t[1]-o[1]);function $t(o){return(t,e,a,n,r,s,u)=>{const[c,i]=ae(o,(e+a)/2,(n+r)/2);t.obox(c,i,o.ax,o.az,Math.abs(a-e),Math.abs(r-n),s,u)}}function bo(o,t,e,a){for(let n=1;n<t.length;n++){const r=t[n-1],s=t[n];$t(n0(r,s))(o,-.012,eo(r,s)+.012,-e/2,e/2,0,a)}}function yo(o,t,e,a,n=!1,r=!1){const s=e/2,u=Math.min(.02,s*.68),c=t.map(([h,v])=>new tt(h,v)),i=[],l=(h,v,p=0)=>{const d=[],m=(g,M,y,k)=>d.push(o.vertex([h.x-v.y*g,M>0?M+p:0,h.y+v.x*g],[-v.y*y,k,v.x*y],g,M));m(-s,0,-1,0);for(const g of[-1,1])for(let M=0;M<=5;M++){const y=(g<0?M:5-M)*Math.PI/10;m(g*(s-u+u*Math.cos(y)),a-u+u*Math.sin(y),g*Math.cos(y),Math.sin(y))}m(s,0,1,0),i.push(d)},f=c.length;c.forEach((h,v)=>{const p=h.clone().sub(c[(v+f-1)%f]).normalize(),d=c[(v+1)%f].clone().sub(h).normalize();if(!n&&(v===0||v===f-1)){if(l(h,v===0?d:p,r&&v===0?Ce:0),r&&v===0){const k=Ue(Ze,h.x,h.y)[0],z=d.x*Ze.ax+d.y*Ze.az;l(h.clone().addScaledVector(d,(it-k)/z),d,Ce)}return}const m=Math.atan2(p.cross(d),p.dot(d));if(Math.abs(m)<.001){l(h,d);return}const g=s+.006,M=h.clone().addScaledVector(p,-g*Math.tan(Math.abs(m)/2)),y=M.clone().addScaledVector(new tt(-p.y,p.x),Math.sign(m)*g);for(let k=0;k<=10;k++){const z=m*k/10,x=M.clone().rotateAround(y,z),T=r&&v===1?Ce*Ue(Ze,x.x,x.y)[0]/it:0;l(x,new tt(Math.cos(p.angle()+z),Math.sin(p.angle()+z)),T)}}),n&&i.push(i[0]);for(let h=1;h<i.length;h++){const v=i[h-1],p=i[h];for(let d=1;d<v.length;d++)o.tri(v[d-1],v[d],p[d]),o.tri(v[d-1],p[d],p[d-1])}if(!n)for(const h of[i[0].slice().reverse(),i[i.length-1]]){const v=h.map(m=>o.pos.slice(m*3,m*3+3)),p=new J().subVectors(new J(...v[1]),new J(...v[0])).cross(new J().subVectors(new J(...v[v.length-1]),new J(...v[0]))).normalize(),d=v.map(m=>o.vertex(m,[p.x,p.y,p.z],0,m[1]));for(let m=2;m<d.length;m++)o.tri(d[0],d[m-1],d[m])}}function Rs(o,t,e,a,n){const r=new Ge;for(const q of ro)r.horizontal(q,.098);const s=new _e(r.build(),t.lawn);s.name="elena-junction-lawns",s.receiveShadow=!0,e.add(s);const u=new Ge;for(const q of zo.borders){const L=q.id==="cervantes-elena-lawn-1-curb",Y=L?[ro[0][3],...q.points]:q.points;yo(u,Y,.106,.145,!1,L)}const c=zo.regions.find(q=>q.id==="cervantes-lawn-door-path");o.terra.horizontal(c.ring,.006);for(const q of G0.planters)yo(u,q.ring,q.wall,q.height,!0);yo(u,[[5.02,.85],[0,.85],[-1.045,.85],[-1.045,1.17]].map(([q,L])=>ae(Ze,q,L)),.14,.235,!1,!0);const l=new _e(u.build(),t.lawnLime);l.name="elena-lawn-lime",l.receiveShadow=l.castShadow=!0,e.add(l);const f=(q,L,Y,ue,w)=>{const b=$t(q),R=L-Y/2,G=L+Y/2,C=Math.sign(w);for(let _=0;_<10;_++){const K=R+Y*_/10;b(o.timberDark,K,K+Y/10-.004,w,w+C*.033,.07,ue)}for(const _ of[R-.09,G])b(o.painted,_,_+.09,w,w+C*.085,0,ue+.12);b(o.painted,R-.1,G+.1,w,w+C*.12,ue,ue+.12),b(o.terra,R-.04,G+.04,w,w+C*.2,0,.1),b(o.ironB,G-.17,G-.08,w+C*.03,w+C*.094,1,1.046)};for(const q of Po.walls.filter(L=>L.id.startsWith("elena-south-")))for(let L=1;L<q.points.length;L++){const Y=q.points[L-1],ue=q.points[L],w=n0(Y,ue),b=eo(Y,ue),R=q.thickness/2,G=$t(w);G(o.painted,0,b,-R,R,0,q.height),G(o.painted,-.025,b+.025,-R-.03,R+.03,q.height,q.height+.065);for(const C of q.doors){const[_]=Ue(w,C.at[0],C.at[1]);_>0&&_<b&&f(w,_,C.width,C.height,-R)}for(const C of Ht.climbers.filter(_=>_.wall===q.id&&_.segment===L-1)){const _=C.side==="west"?1:-1;n.push({p:ae(w,C.from,_*R),q:ae(w,C.to,_*R),n:[_*w.cx,_*w.cz],top:C.height+.24,base:C.height*.46})}if(q.id===Es&&L===1){const C=Ht.sign;C.plaques.forEach((_,K)=>{const[N,O]=ae(w,C.from+C.plaqueWidth/2+K*(C.plaqueWidth+C.gap),-R);a.push({x:N,z:O,y:C.y,nx:-w.cx,nz:-w.cz,text:_,w:C.plaqueWidth})})}}for(const q of Ht.facade){const L=$t(n0(q.face[0],q.face[1]));for(const Y of q.boxes)L(o.painted,Y.along[0],Y.along[1],-Y.out[1],-Y.out[0],Y.y[0],Y.y[1])}const[h,v]=ae(yt,Ht.lamp.s,Ht.lamp.o);for(const[q,L,Y]of[[.14,0,.24],[.063,.24,2.11],[.22,2.11,2.16],[.28,2.45,2.49],[.2,2.49,2.55],[.08,2.55,2.61]])o.ironB.obox(h,v,yt.ax,yt.az,q,q,L,Y);o.lantern.obox(h,v,yt.ax,yt.az,.17,.17,2.16,2.45);for(const q of[-.09,.09])for(const L of[-.09,.09]){const[Y,ue]=ae(yt,Ht.lamp.s+q,Ht.lamp.o+L);o.ironB.obox(Y,ue,yt.ax,yt.az,.015,.015,2.16,2.46)}const{wall:p,pergola:d,steps:m}=Ct,[g,M]=p.points,y=n0(g,M);bo(o.painted,p.points,p.thickness,p.height),bo(o.painted,p.points,p.thickness+.05,.14),f(y,p.door.along,p.door.width,p.door.height,p.thickness/2);const[k,z]=d.points,x=n0(k,z),T=eo(k,z),E=$t(x),se=d.depth/2,W=d.width/2;for(const q of[0,T])E(o.ironG,q-W/2,q+W/2,-.05,.05,0,d.height),E(o.ironG,q-W,q+W,-.08,.08,0,.18),E(o.painted,q-W,q+W,-se,se,d.height-.1,d.height+.04);const U=new A0;U.moveTo(-.1,0),U.quadraticCurveTo(T/2,.36,T+.1,0),U.lineTo(T+.1,.13),U.quadraticCurveTo(T/2,.49,-.1,.13),U.closePath();const Z=new C0(U,{depth:.094,bevelEnabled:!1,curveSegments:24});Z.rotateY(-Math.atan2(x.az,x.ax));for(const q of[-se,0,se-.094]){const L=new _e(Z,t.painted),[Y,ue]=ae(x,0,q);L.position.set(Y,d.height,ue),L.castShadow=L.receiveShadow=!0,e.add(L)}for(let q=0;q<=12;q++){const L=q/12,Y=d.height+.105+.18*(1-(2*L-1)**2);E(o.timberDark,L*T-.022,L*T+.022,-se-.06,se+.06,Y,Y+.05)}const ce=h0.planter,oe=No;bo(o.painted,[...oe,oe[0]],ce.wall,ce.height),o.coir.horizontal(oe,ce.height-.025);const le=$t(L0);le(o.painted,0,m.risers[0],-.41,.41,-.04,.005),m.risers.forEach((q,L)=>{const Y=m.risers[L+1]??m.end,ue=jt*(L+1)/m.count;le(o.painted,q,Y,-.41,.41,0,ue),le(o.terra,q+.065,Y,-.39,.39,ue,ue+.004)});const fe=$t(Lt);Ie.risers.forEach((q,L)=>{const Y=.5*(L+1)/Ie.risers.length;fe(o.painted,q,Ie.risers[L+1]??Ie.end,Ie.across[0],Ie.across[1],0,Y-.005),fe(o.painted,q-.015,q+.04,Ie.across[0],Ie.across[1],Y-.045,Y+.006)});const me=Nt.gatewayAlong,be=Nt.opening/2,Me=.51+Nt.height;for(const q of[-1,1]){fe(o.painted,me-.15,me+.15,q*be,q*(be+Nt.pierWidth),0,Me);for(let L=0;L<=9;L++){const Y=me-.95+L*.09;fe(o.ironG,Y-.01,Y+.01,q*.816,q*.842,.54,Me-.08)}for(const L of[.54,.73,1.52,Me-.3,Me-.1])fe(o.ironG,me-.97,me-.12,q*.807,q*.85,L,L+.03)}fe(o.painted,me-.15,me+.15,-be-Nt.pierWidth,be+Nt.pierWidth,Me,Me+Nt.headHeight),fe(o.painted,me-.2,me+.2,-be-.33,be+.33,Me+Nt.headHeight,Me+Nt.headHeight+.07);const Pe=h0.gateway,[A,Q]=Pe.points,pe=n0(A,Q),ge=$t(pe),ne=n0(h0.lane.from,h0.lane.to),S=-Ue(ne,...A)[1]/(pe.ax*ne.cx+pe.az*ne.cz),[I,H]=Pe.opening.map(q=>S+q),B=Pe.pier;ge(o.painted,0,I,-.125,.125,0,Pe.height),ge(o.painted,H,eo(A,Q),-.125,.125,0,Pe.height);for(const q of[I-B.width,H])ge(o.painted,q,q+B.width,-.37/2,B.depth/2,0,B.height);ge(o.painted,I,H,-.125,.125,Pe.height,B.height),ge(o.painted,I-.46,H+.46,-.23,.23,B.height,B.height+.1);for(let q=0;q<14;q++)ge(o.ironB,H-.042,H,.11+q*.106,.126+q*.106,.05,1.95);for(const q of[.05,.88,1.92])ge(o.ironB,H-.046,H,.11,1.51,q,q+.04)}const No=[...h0.planter.ring,...Ct.cap.ring.slice(1,-1).reverse()],Ot=(o,t,e)=>new J(t*Math.cos(o),e,t*Math.sin(o));function qs(o,t,e,a){function n(c,i,l){e(c,i,.005,.0015,3);const f=o()*.5;for(let h=0;h<11;h++){const v=h*2.4+i.x*.9,p=h%2===0||t>=.75,d=.06+o()*.085,m=.023+o()*.025,g=.035+o()*.086,M=.045+o()*.075,y=f+.18*o();p&&a(c.clone().lerp(i,h/10),v,d,m,g,M,y)}if(l&&o()<.34)for(let h=0;h<6;h++)a(i,h*1.047,.044,.03,.055+o()*.029,.025,l)}function r(c,i,l,f,h=0){for(let v=0;v<8;v++){const p=v*2.4+i,d=c.clone().add(Ot(p,f*.58,l*(.34+o()*.31)));e(c,d,.017,.006,5);for(let m=0;m<5;m++){const g=p+m*.91-1.82,M=d.clone().add(Ot(g,f*(.34+o()*.45),l*(.08+o()*.35)));n(d,M,h)}}}function s(c,i,l,f){e(c,i,.026,.017),e(i,l,.018,.009);for(let h=0;h<8;h++){const v=l.clone().lerp(i,o()**2),p=v.clone().add(Ot(2.4*h,.19+o()*.24,o()*.45-.12));e(v,p,.009,.004,4);for(let d=0;d<4;d++)n(p,p.clone().add(Ot(d*1.57,.12+o()*.15,o()*.43-.22)),f)}}function u(c,i,l){e(c,i,.133,.085,9);for(const f of l)e(i,f,.078,.051,9);for(let f=0;f<13;f++){const h=l[f%l.length],v=h.clone().add(Ot(f*2.4,.23+o()*.23,.04+o()*.2)),p=v.clone().add(Ot(f*2.4+.38,.39+o()*.64,.11+o()*.84));e(h,v,.042,.03),e(v,p,.03,.013);for(let d=0;d<12;d++){const m=p.clone().add(Ot(d*2.4,.52,o()*.83-.31));e(p,m,.014,.004,4);for(let g=0;g<6;g++)n(m,m.clone().add(Ot(g,.28,o()*.55-.26)),0)}}}return{climber:s,shrub:r,tree:u}}const T1=new J(0,1,0),O0=(o,t,e)=>new J(t*Math.cos(o),e,t*Math.sin(o));function Gs(o,t){const e=new Bt;e.name="W1-planting";let a=Ke(3090);const n=new Ge,r=new Ge,s=new Ge;function u(m,g,M,y,k,z,x,T=2){const E=O0(g+Math.PI/2,1,0),se=O0(g,M,k);n.seed=x;const W=E.clone().multiplyScalar(8e-4);let U=[m.clone().sub(W),m,m.clone().add(W)];for(let Z=1;Z<=T;Z++){const ce=Z/T,oe=m.clone().addScaledVector(se,ce).addScaledVector(T1,-z*ce*ce),le=y*(.035+.965*Math.sin(ce*Math.PI)**.64),fe=oe.clone().addScaledVector(T1,-.24*le),me=[fe.clone().addScaledVector(E,-le),oe,fe.clone().addScaledVector(E,le)];for(let be=0;be<2;be++)n.quadUV(wt(U[be]),wt(me[be]),wt(me[be+1]),wt(U[be+1]),[be/2,(Z-1)/T],[be/2,ce],[(be+1)/2,ce],[(be+1)/2,(Z-1)/T]);U=me}}const{climber:c,shrub:i,tree:l}=qs(()=>a(),t,(m,g,M,y,k)=>nt(r,m,g,M,y,k),u);for(let m=11.82;m<25.6;m+=.245+a()*.1)i(Ee(m,-1.245,.678),m,.48+.22*a(),.235);a=Ke(4094428816);for(const[m,g,M]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const y=Ee(m,-1.76,.67);for(let k=-2;k<=2;k++){const z=y.clone().lerp(Ee(m+k*.38,-1.68,.69+g),.62),x=Ee(m+k*.43,-1.63+a()*.21,.67+g+a()*.37);c(y,z,x,M)}}a=Ke(3092);for(let m=-3;m<=3;m++)c(Ee(28.25,-1.76,.68),Ee(28.25+m*.18,-1.8,1.46),Ee(28.25+m*.41,-1.69,1.87+.17*a()),.91);a=Ke(3685289768);for(const m of[19.13,23.93,24.33]){const g=Ee(m,-1.36,1.43+a()*.35);nt(r,Ee(m+.09,-1.39,.67),g,.038,.023);for(let M=0;M<23;M++)u(g,M*2.4,.3+a()*.25,.058,.26+a()*.48,.14+M*.04,.735,8)}a=Ke(687629809);const f=Ee(7.5,-1.83,2.36);nt(s,Ee(7.26,-1.85,1.37),f,.165,.121,9);for(let m=0;m<17;m++){const g=m*2.4,M=f.clone().add(O0(g,.48,.71-m*.056));nt(r,f,M,.026,.015);for(let y=-8;y<=8;y++)u(M,g+y*.123,.69-.003*y*y,.047,.75-m*.044,.25+a()*.31,.33+a()*.29,4)}a=Ke(2770714907);for(let m=6.57;m<8.82;m+=.31)i(Ee(m,-1.3,1.38),m,.19,.24,.81);a=Ke(724199201);const h=Ee(11.84,-1.54,1.31);nt(s,Ee(11.82,-1.54,.684),h,.14,.109,9);for(let m=0;m<19;m++){const g=m*2.4,M=.63+.15*a(),y=.95-.032*m;let k=h;for(let z=1;z<=20;z++){const x=z/20,T=h.clone().add(O0(g,M*x,y*x-.38*x*x));if(nt(r,k,T,.009,.007,3),z>=3)for(const E of[-1,1])u(T,g+E*1.12,.176*Math.sin(x*2.99),.011,.088,.045,.24);k=T}}a=Ke(1164211280);for(const m of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])i(Ee(m,-1.45,.68),m,.9+.47*a(),.42,m<13?.81:.91);a=Ke(1925033327);const v=Ee(13.43,2.26,2.57);l(Ee(13.75,2.33,0),v,[Ee(13.04,2.37,3.15),Ee(13.79,2.13,2.96),Ee(13.39,1.76,3.34)]);const p=We({key:"W1-garden",translucency:!0,surface:`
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
}`});p.side=Jt;const d=new _e(n.build(),p);d.name="W1-garden",d.castShadow=d.receiveShadow=!0,e.add(d);for(const[m,g,M]of[["W1-bark",r,o.bark],["W1-palmBark",s,o.palmBark]]){const y=new _e(g.build(),M);y.name=m,y.castShadow=y.receiveShadow=!0,e.add(y)}return e.userData.dispose=()=>{e.removeFromParent();for(const m of e.children)m instanceof _e&&m.geometry.dispose();p.dispose()},e}class zt{constructor(t,e,a=!0){X(this,"mats",[]);X(this,"cols",[]);this.geo=t,this.mat=e,this.cast=a}add(t,e){this.mats.push(t.clone()),this.cols.push(e.clone())}build(t){if(!this.mats.length)return null;const e=new In(this.geo,this.mat,this.mats.length);for(let a=0;a<this.mats.length;a++)e.setMatrixAt(a,this.mats[a]),e.setColorAt(a,this.cols[a]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=t,e.computeBoundingSphere(),e}}function H0(o=.42){const t=[[0,0],[o*.45,.25],[o*.5,.5],[o*.32,.78],[0,1],[-o*.32,.78],[-o*.5,.5],[-o*.45,.25]],e=[],a=[],n=[];for(const[u,c]of t)e.push(u,c,-Math.abs(u)*.35),a.push(u/o+.5,c),n.push(0,0,1);const r=[];for(let u=1;u<t.length-1;u++)r.push(0,u,u+1);const s=new Gt;return s.setAttribute("position",new Oe(e,3)),s.setAttribute("normal",new Oe(n,3)),s.setAttribute("uv",new Oe(a,2)),s.setIndex(r),s.computeVertexNormals(),s}function So(o=.16,t=.5){const e=[[0,0],[o*.5,.12],[o*.48,.45],[o*.28,.78],[0,1],[-o*.28,.78],[-o*.48,.45],[-o*.5,.12]],a=[],n=[];for(const[u,c]of e)a.push(u,c,-Math.abs(u)*t-c*c*.12),n.push(u/o+.5,c);const r=[];for(let u=1;u<e.length-1;u++)r.push(0,u,u+1);const s=new Gt;return s.setAttribute("position",new Oe(a,3)),s.setAttribute("uv",new Oe(n,2)),s.setIndex(r),s.computeVertexNormals(),s}function Mo(o=3){const t=[],e=[],a=[];for(let r=0;r<o;r++){const s=r/o*Math.PI*2,u=t.length/3,c=[[0,0,0]];for(let i=0;i<=6;i++){const l=(i/6-.5)*1.6,f=1-Math.abs(l)*.3,h=s+l*.55;c.push([Math.cos(h)*f,Math.sin(h)*f,.25+Math.abs(l)*.1])}for(const i of c)t.push(i[0],i[2],i[1]),e.push(.5+i[0]*.5,.5+i[1]*.5);for(let i=1;i<c.length-1;i++)a.push(u,u+i,u+i+1)}const n=new Gt;return n.setAttribute("position",new Oe(t,3)),n.setAttribute("uv",new Oe(e,2)),n.setIndex(a),n.computeVertexNormals(),n}function Is(o=22,t=.75){const e=[],a=[],n=[],s=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),a.push(.45,0,.55,0,.55,.3,.45,.3),n.push(s,s+1,s+2,s,s+2,s+3);for(let c=0;c<o;c++){const i=(c/(o-1)-.5)*Math.PI*1.25,l=Math.sin(i),f=Math.cos(i),h=.028,v=e.length/3,p=m=>-m*m*.18*(.6+Math.abs(i)),d=4;for(let m=0;m<=d;m++){const g=m/d,M=g*t,y=h*(1-g*.6),k=l*M,z=.55+f*M,x=p(g)+Math.abs(l)*.05*g;e.push(k-f*y,z+l*y,x,k+f*y,z-l*y,x-.01),a.push(0,g,1,g)}for(let m=0;m<d;m++){const g=v+m*2;n.push(g,g+1,g+3,g,g+3,g+2)}}const u=new Gt;return u.setAttribute("position",new Oe(e,3)),u.setAttribute("uv",new Oe(a,2)),u.setIndex(n),u.computeVertexNormals(),u}function _s(o=2.6,t=34){const e=[],a=[],n=[],r=i=>new J(0,o*(.42*Math.sin(i*Math.PI*.62)-.3*i*i),-i*o),s=i=>r(Math.min(1,i+.01)).sub(r(Math.max(0,i-.01))).normalize();{const l=e.length/3;for(let f=0;f<=14;f++){const h=f/14,v=r(h),p=.035*(1-h*.8);e.push(v.x-p,v.y+.01,v.z,v.x+p,v.y+.01,v.z),a.push(.45,h,.55,h)}for(let f=0;f<14;f++){const h=l+f*2;n.push(h,h+1,h+3,h,h+3,h+2)}}const u=new J(0,1,0);for(let i=0;i<t;i++){const l=.1+i/t*.88,f=r(l),h=s(l);for(const v of[-1,1]){const p=(.7*Math.sin(Math.min(1,l*1.05+.08)*Math.PI)+.14)*(.9+.2*((i*7+(v>0?3:0))%5)/5),d=new J(v*.78,.3-l*.35,0).addScaledVector(h,.5).normalize(),m=e.length/3,g=3;for(let M=0;M<=g;M++){const y=M/g,k=f.clone().addScaledVector(d,p*y).addScaledVector(u,-.22*p*y*y),z=.042*(1-y*.75);e.push(k.x-h.x*z,k.y-h.y*z,k.z-h.z*z,k.x+h.x*z,k.y+h.y*z+.004,k.z+h.z*z),a.push(0,y,1,y)}for(let M=0;M<g;M++){const y=m+M*2;n.push(y,y+1,y+3,y,y+3,y+2)}}}const c=new Gt;return c.setAttribute("position",new Oe(e,3)),c.setAttribute("uv",new Oe(a,2)),c.setIndex(n),c.computeVertexNormals(),c}const D1=new Et,A1=new H1,C1=new _n,E1=new J,R1=new J;function Ve(o,t,e,a,n,r,s,u,c){C1.set(n,r,s,"YXZ"),A1.setFromEuler(C1),E1.set(t,e,a),R1.set(u,u,u),D1.compose(E1,A1,R1),o.add(D1,c)}function lt(o,t=0){return t===1?new xe(D(o,.04,.075),D(o,.12,.2),D(o,.03,.055)):t===2?new xe(D(o,.09,.15),D(o,.18,.27),D(o,.045,.08)):new xe(D(o,.05,.11),D(o,.15,.27),D(o,.03,.065))}function $0(o){return new xe(D(o,.55,.78),D(o,.015,.05),D(o,.2,.36))}function Ls(o,t,e,a,n=[]){const r=new Bt;r.name="foliage",r.add(Gs(o,e));const s=Ke(20261212),u=new zt(H0(),o.leaves),c=new zt(H0(.55),o.leaves),i=new zt(H0(.7),o.leaves),l=new zt(Mo(3),o.bracts),f=new zt(Mo(5),o.bracts,!1),h=new zt(Is(),o.fronds),v=new zt(_s(),o.fronds),p=new zt(So(.16),o.fronds),d=new zt(So(.05,.2),o.leaves,!1),m=[],g=[],M=new zt(Mo(3),o.bracts,!1),y=new zt(H0(.5),o.bark,!1),k=new zt(So(.035,.15),o.leaves,!0),z=Ke(4242),x=new Ge,T=[],E=[],se=[],W=[],U=[],Z=Math.max(.3,e),ce=(w,b,R,G,C,_,K,N,O=T)=>{const V=Math.hypot(G-w,C-b,_-R),he=new Tt(N,K,V,7,1,!0);he.translate(0,V/2,0);const j=new J(G-w,C-b,_-R).normalize();he.applyQuaternion(new H1().setFromUnitVectors(new J(0,1,0),j)),he.translate(w,b,R),O.push(he)},oe=(w,b,R,G,C)=>{const _=new W1(G,G>.3?2:1),K=_.getAttribute("position");for(let N=0;N<K.count;N++){const O=new J().fromBufferAttribute(K,N),V=1+.055*Math.sin(18*O.x+13*O.y+22*O.z+w);K.setXYZ(N,O.x*V,O.y*V*C,O.z*V)}_.translate(w,b,R),m.push(_)},le=(w,b,R,G,C,_,K=u,N=.09,O,V=s)=>{oe(w,b,R,G*.94,.85);const he=Math.round(C*Z);for(let j=0;j<he;j++){const $=V()*2-1,re=V()*Math.PI*2,ee=G*(.79+.14*Math.cbrt(V())),te=Math.sqrt(1-$*$)*Math.cos(re),ie=Math.sqrt(1-$*$)*Math.sin(re),ye=w+te*ee,we=b+$*ee*.85,P=R+ie*ee;if(!(we<.02))if(O&&V()<O.frac)Ve(O.sc,ye,we,P,V()*6,V()*6,V()*6,O.size*D(V,.7,1.3),O.col());else{const F=Math.atan2(te,ie);Ve(K,ye,we,P,Math.acos(Math.max(-1,Math.min(1,$)))+D(V,-.5,.5),F+D(V,-.6,.6),D(V,-.6,.6),N*D(V,.75,1.25),lt(V,_))}}};for(const w of n)le(w.x,w.y,w.z,w.r,Math.round(w.n*1.6),1,u,.092,w.flower==="red"?{col:()=>new xe(.72,D(s,.01,.05),.03),frac:.14,sc:f,size:.032}:void 0);const fe=Ke(2202),[me,be]=ae(Le,9.66,-.94);ce(me,De,be,me,2.43,be,.055,.034);for(let w=0;w<58;w++){const b=D(fe,.18,1.95);Ve(p,me,2.43,be,-b,w*2.4,0,D(fe,.48,.83),lt(fe,2))}for(let w=0;w<16;w++){const[b,R]=ae(Le,D(fe,10,12.8),D(fe,-1,1));le(b,D(fe,3.12,3.54),R,D(fe,.36,.67),280,2,u,.12,void 0,fe)}const Me=Ke(3164);for(let w=0;w<7;w++){const b=1.45+w*.64,R=-145.1-.5036*b-1.32,G=52.7-.864*b+.77,C=D(Me,.39,.7);ce(R,0,G,R,C,G,.095,.073);for(let _=0;_<19;_++)Ve(h,R,C,G,-D(Me,.2,1.32),2.4*_+w,0,D(Me,.51,.86),lt(Me,2))}for(const w of[-1,1])for(const b of[1.3,2.2,4.7,5.6,6.5,7.4]){const[R,G]=ae(Xe,b,w*.97);for(const C of[-.23,0,.23])for(let _=0;_<32;_++)Ve(p,R+C*Xe.ax,.313,G+C*Xe.az,-D(Me,.18,1.35),2.4*_,0,D(Me,.25,.49),lt(Me,2).multiplyScalar(_%4?1:2.4))}const Pe=i1.trees[0],[A,Q]=Pe.point;ce(A,0,Q,A,1.55,Q,.068,.044),le(A,1.65,Q,.65,820,1,u,.08),W.push({x:A,z:Q,r:.14});const pe=()=>Eo([...[u,c,i,l,f,h,v,p,d,M,y,k].flatMap(w=>[w.mats,w.cols]),W,U,m,g,T,E,se,x.idx]),ge=t.beds;for(let w=0;w<ge.length;w++){const b=ge[w];if(b.width<.3)continue;const[R,G]=Ue(yt,b.x,b.z),C=R>.7&&R<2.2&&G<0&&G>-1.55,_=b.lane==="cervantes"&&(C||Co(b.x,b.z))?pe():void 0,K=ge[w-1];K&&K.lane===b.lane&&Math.hypot(K.x-b.x,K.z-b.z)<.9;const N=Math.floor(b.s/6.5)+(b.nx>0?100:0),O=Ke(N*7919+b.lane.length*31)(),V=b.width;{const he=Math.min(.42,V*.55),j=[new xe(.85,.8,.72),new xe(.75,.22,.42),new xe(.45,.3,.75),new xe(.9,.55,.08)][Math.floor(Ke(N*31+7)()*4)];V>.8&&w%3===1&&le(b.x,.45,b.z,Math.min(.5,V*.4),180,0,u,.08),le(b.x,.18,b.z,he,150,0,u,.07,{col:()=>j.clone().multiplyScalar(D(s,.8,1.1)),frac:.16,sc:f,size:.026})}{const he=b.lane==="garden"?De:0,j=-b.nz,$=b.nx;if(w%2===0&&V>.35){const ee=new Do(1,12,6,0,Math.PI*2,0,Math.PI/2);ee.scale(Math.min(.6,V*.6),.2+.06*z(),.45),ee.rotateY(Math.atan2(b.nx,b.nz)),ee.translate(b.x,he+.08,b.z),g.push(ee);const te=Ke(w*977+N)();if(te<.5){const ie=Math.min(.62,V*.5)*D(z,.85,1.15);le(b.x,he+.14+ie*.75,b.z,ie,560,0,u,.095,z()<.35?{col:()=>new xe(.9,.86,.8),frac:.06,sc:f,size:.02}:void 0,z)}else if(te<.72){const ie=te>.56,ye=Math.round(120*Z);for(let we=0;we<ye;we++){const P=z()*Math.PI*2,F=Math.sqrt(z())*Math.min(.32,V*.4),ve=b.x+Math.cos(P)*F,de=b.z+Math.sin(P)*F,Te=D(z,.5,.9)*(1-F*.8),Ye=new xe(D(z,.12,.2),D(z,.2,.28),D(z,.12,.18));Ve(k,ve,he+.1,de,D(z,-.35,.35)+(F>.2?.2:0),z()*6.3,D(z,-.3,.3),Te,Ye),ie&&z()<.45&&Ve(f,ve+D(z,-.03,.03),he+.1+Te*.95,de+D(z,-.03,.03),z()*6,z()*6,z()*6,.022,new xe(D(z,.32,.42),D(z,.2,.26),D(z,.62,.78)))}}else{for(let ye=0;ye<16;ye++){const we=ye/16*Math.PI*2+z()*.3,P=ye<5?D(z,.15,.4):D(z,.6,1.15),F=new xe(D(z,.17,.22),D(z,.26,.32),D(z,.22,.27));Ve(p,b.x,he+.16,b.z,-P,we,0,D(z,.75,1),F)}W.push({x:b.x,z:b.z,r:.3})}}const re=Math.round(D(z,2,6)*Z);for(let ee=0;ee<re;ee++){const te=V/2+.16+Math.pow(z(),2)*.4,ie=D(z,-.35,.35),ye=b.x-b.nx*te+j*ie,we=b.z-b.nz*te+$*ie;z()<.7?Ve(M,ye,he+.004,we,-Math.PI/2+D(z,-.2,.2),z()*6.3,0,D(z,.025,.04),$0(z)):Ve(y,ye,he+.006,we,-Math.PI/2+D(z,-.25,.25),z()*6.3,0,D(z,.05,.08),new xe(D(z,.45,.6),D(z,.3,.4),D(z,.12,.18)))}}if(O<.2){const he=.75+.35*Ke(N*13)(),j=new E0(.62,he,Math.min(V,.95)*.9);j.lookAt(new J(b.nx,0,b.nz)),j.translate(b.x,he/2,b.z),m.push(j);const $=340;for(let re=0;re<$*Z;re++){const ee=s(),te=D(s,-.3,.3),ie=Math.min(V,.95)*.45,ye=ee<.35?D(s,-ie,ie):(ee<.7?-1:1)*(ie-.002),we=b.x-b.nz*te+b.nx*ye,P=b.z+b.nx*te+b.nz*ye,F=ee<.35?he-.002:D(s,.05,he);Ve(c,we,F,P,D(s,-1.5,1.5),s()*6.3,D(s,-1,1),.065*D(s,.8,1.2),lt(s,1))}}else if(O<.62){if(w%2===0){const he=Math.min(.55,V*.55),j=O<.52;le(b.x,he*.95,b.z,he,160,0,u,.07,j?{col:()=>new xe(D(s,.3,.4),D(s,.45,.55),D(s,.75,.9)),frac:.22,sc:f,size:.018}:{col:()=>new xe(.75,D(s,.02,.06),.04),frac:.08,sc:f,size:.025})}}else if(O<.8){if(w%2===0){const he=Math.round(16*Z);for(let j=0;j<he;j++){const $=s()*Math.PI*2,re=D(s,.3,1.1);Ve(i,b.x+D(s,-.2,.2),D(s,.05,.3),b.z+D(s,-.2,.2),-re,$,0,D(s,.22,.38),lt(s,0))}}}else if(O<.88&&w%6===0&&V>.6){for(let he=0;he<3;he++){const j=he/3*Math.PI*2+s(),$=D(s,.38,.5);le(b.x+Math.cos(j)*.22,$*.95+D(s,0,.25),b.z+Math.sin(j)*.22,$,200,0,u,.075,{col:()=>new xe(.9,.86,.78),frac:.05,sc:f,size:.02})}W.push({x:b.x,z:b.z,r:.35})}else le(b.x,.18,b.z,.3,90,0,u,.07);_==null||_()}{((G,C,_,K,N)=>{for(let O=0;O<N*Z;O++){const V=z()*C,j=(z()<.5?-1:1)*(_-.03-Math.pow(z(),3)*.4),$=G.ox+G.ax*V+G.cx*j,re=G.oz+G.az*V+G.cz*j;z()<.62?Ve(M,$,K+.006,re,-Math.PI/2+D(z,-.45,.45),z()*6.3,D(z,-.3,.3),D(z,.04,.065),$0(z).multiplyScalar(D(z,.85,1.25))):Ve(y,$,K+.012,re,-Math.PI/2+D(z,-.6,.6),z()*6.3,D(z,-.6,.6),D(z,.07,.11),new xe(D(z,.42,.58),D(z,.28,.38),D(z,.1,.16)))}})(He,rt,Ne,Ce,64);const b=Ke(60613);((G,C,_,K,N,O)=>{for(let V=0;V<O;V++){const he=D(b,C,_),$=(V%2===0?-1:1)*(K-D(b,.28,.8)),re=Math.round(D(b,7,15));for(let ee=0;ee<re;ee++){const te=Math.pow(b(),.7)*D(b,.16,.32),ie=b()*Math.PI*2,ye=he+Math.cos(ie)*te*1.6,we=Math.max(-K+.22,Math.min(K-.22,$+Math.sin(ie)*te)),P=G.ox+G.ax*ye+G.cx*we,F=G.oz+G.az*ye+G.cz*we;if(b()<.72)Ve(M,P,N+.006+ee*4e-4,F,-Math.PI/2+D(b,-.3,.3),b()*6.3,D(b,-.25,.25),D(b,.075,.11),$0(b).multiplyScalar(D(b,1,1.3)));else{const de=b()<.5?new xe(D(b,.5,.62),D(b,.33,.42),D(b,.1,.15)):new xe(D(b,.32,.42),D(b,.2,.26),D(b,.08,.12));Ve(y,P,N+.02,F,-Math.PI/2+D(b,-.7,.7),b()*6.3,D(b,-.9,.9),D(b,.11,.16),de)}}}})(He,1,rt-.3,Ne,Ce,3)}for(const w of t.climbers){const b=w.q[0]-w.p[0],R=w.q[1]-w.p[1],G=Math.hypot(b,R);if(G<1)continue;const C=b/G,_=R/G,[K,N]=i0(...w.p),O=K>29&&K<29.6&&N<-1.7&&N>-2.1,V=K>8&&K<26.1&&Math.abs(N)<2.3||O?pe():void 0,he=Math.max(1,Math.floor(G/3.2));for(let j=0;j<he;j++){if(s()>.8&&w.base===void 0)continue;const $=(j+.5)*(G/he)+(w.base===void 0?D(s,-.6,.6):0),re=w.base===void 0?D(s,1.4,2.6):G,ee=w.p[0]+C*(w.stemAt??$)+w.n[0]*.12,te=w.p[1]+_*(w.stemAt??$)+w.n[1]*.12;if(a(ee,te,.05))continue;const ie=0;ce(ee-w.n[0]*.06,ie,te-w.n[1]*.06,ee-w.n[0]*.04,w.top*.7,te-w.n[1]*.04,.045,.028);for(let we=0;we<2;we++){const P=D(s,-.5,.5);s(),ce(ee-w.n[0]*.04,w.top*.45,te-w.n[1]*.04,ee+C*P-w.n[0]*.03,w.top-D(s,.3,.6),te+_*P-w.n[1]*.03,.018,.01)}const ye=Math.round(re*62*Z);for(let we=0;we<ye;we++){const P=D(s,-.5,.5)*re,F=Math.pow(s(),.7),ve=w.top+.2-F*(w.base===void 0?Math.min(2.4,w.top*.85):w.top-w.base)*(.55+.45*Math.cos(P*1.4));if(ve<.25)continue;const de=.08+D(s,0,.3)*(1-F*.6)+(ve>w.top-.25?D(s,-.35,.05):0),Te=D(s,.14,.26),Ye=s(),Qe=Math.round(D(s,14,26)),xt=$0(s);Ye<.25&&xt.setRGB(D(s,.42,.55),D(s,.01,.03),D(s,.08,.14));for(let ct=0;ct<Qe+14;ct++){const It=D(s,-1,1)*Te,b0=D(s,-1,.6)*Te,y0=D(s,-.4,1)*Te,fo=w.p[0]+C*($+P+It)+w.n[0]*(de+y0),F0=ve+b0,ho=w.p[1]+_*($+P+It)+w.n[1]*(de+y0);if(!(F0<.15)&&!(a(fo,ho,-.05)&&F0<2))if(ct<Qe){const dn=xt.clone().multiplyScalar(D(s,.8,1.15));Ve(l,fo,F0,ho,s()*6,s()*6,s()*6,D(s,.045,.07),dn)}else Ve(u,fo,F0,ho,s()*6,s()*6,s()*6,D(s,.08,.12),lt(s,1))}}for(const we of[1.2,2,2.8]){if(w.base!==void 0||we>w.top-.15||we<ie+.3)continue;const P=w.p[0]+C*$+w.n[0]*.035,F=w.p[1]+_*$+w.n[1]*.035;x.obox(P,F,C,_,re+.4,.008,we-.004,we+.004)}U.push({x:ee,z:te,kind:"cicada"})}V==null||V()}const ne=(w,b,R,G,C)=>{if(a(w,b,.3))return;const _=Ke(Math.round(w*1009+b*1709)),K=Ke(Math.round(b*1777+w*379)),N=new J(w+D(_,-.14,.14),R*.49,b+D(_,-.14,.14));ce(w,0,b,N.x,N.y,N.z,.16,.11);const O=C?6:5;for(let V=0;V<=O;V++){const he=V*2*Math.PI/O+D(_,-.25,.25),j=V===O?0:G*D(_,.36,.52),$=new J(w+Math.cos(he)*j,R*(V===O?.87:D(_,.65,.78)),b+Math.sin(he)*j);ce(N.x,N.y,N.z,$.x,$.y,$.z,.084,.043);for(let re=0;re<6;re++){const ee=he+re*2.4,te=G*D(_,.11,.27),ie=$.clone().add(new J(te*Math.cos(ee),G*D(_,-.025,.21),te*Math.sin(ee)));ce($.x,$.y,$.z,ie.x,ie.y,ie.z,.034,.012);const ye=G*D(_,.14,.21);oe(ie.x,ie.y,ie.z,ye*.82,.84);for(let we=0;we<18;we++){const P=we*2.4+ee,F=(we+.5)/9-1,ve=Math.sqrt(1-F*F),de=new J(Math.cos(P)*ve,F*.84,Math.sin(P)*ve).multiplyScalar(ye),Te=ie.clone().addScaledVector(de,.53),Ye=ie.clone().add(de);ce(ie.x,ie.y,ie.z,Ye.x,Ye.y,Ye.z,.011,.004);for(let Qe=0;Qe<Math.ceil(6+6*Z);Qe++){const xt=Ye.clone().lerp(Te,K()*.42);Ve(u,xt.x,xt.y,xt.z,D(K,.55,2.25),Math.PI/2-P+D(K,-1.35,1.35),D(K,-.75,.75),D(K,.1,.18),lt(K,re%3===0?2:0))}}}}W.push({x:w,z:b,r:.3}),U.push({x:w,z:b,kind:"cicada"})},S=(w,b,R)=>{const G=w+D(s,-.4,.4),C=b+D(s,-.4,.4);ce(w,0,b,G,R,C,.26,.2,E),ce(G,R-.6,C,G,R+.15,C,.3,.34,E);const _=26;for(let K=0;K<_;K++){const N=K%3===0,O=N?D(s,.35,.75):D(s,-.45,.1),V=K*2.399+s()*.25;Ve(v,G,R+(N?.12:0),C,O,V,D(s,-.15,.15),(N?.75:1)*D(s,.9,1.15),lt(s,2))}W.push({x:w,z:b,r:.35})},I=(w,b,R)=>{ce(w,0,b,w,R*.3,b,.12,.1);const G=new Tt(.06,.5,R-.7,10,6),C=G.getAttribute("position");for(let K=0;K<C.count;K++){const N=C.getY(K)/(R-.7)+.5,O=Math.sin(Math.min(1,(1-N)*1.25)*Math.PI*.5)*.5+.04,V=Math.atan2(C.getZ(K),C.getX(K)),he=O*(.9+.15*Math.sin(V*5+N*9));C.setXYZ(K,Math.cos(V)*he,C.getY(K),Math.sin(V)*he)}G.computeVertexNormals(),G.translate(w,.7+(R-.7)/2,b),m.push(G);const _=Math.round(1700*Z);for(let K=0;K<_;K++){const N=s(),O=.6+N*(R-.6),V=.55*Math.sin(Math.min(1,(1-N)*1.25)*Math.PI*.5)*(.85+.25*s())+.05,he=s()*Math.PI*2;Ve(c,w+Math.cos(he)*V,O,b+Math.sin(he)*V,D(s,-1.2,0),he+Math.PI/2,D(s,-.5,.5),D(s,.13,.18),lt(s,1))}};ne(-149.3,37,4.6,2.6,!0),ne(-147.2,42.8,4.2,2.4,!0),ne(-168.46,11.7,6,3.4,!1),ne(-163,15.9,5.2,3,!1),ne(-175.35,7,4.4,3,!0),ne(-157.2,61.8,4,2.2,!0),ne(-139,47,5,3,!1),ne(-166.5,79.7,4.2,2.4,!0);const H=pe();S(-188.4,75.6,9),H();for(const[w,b,R]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])S(w,b,R);for(const[w,b,R]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])I(w,b,R);const B=(w,b,R)=>{for(let C=0;C<34;C++){const _=C/34,K=.15+_*1.15,N=new xe(D(s,.1,.14),D(s,.2,.25),D(s,.15,.19));Ve(p,w,.04,b,-K,C*2.399+s()*.2,0,R*(1.05-_*.45)*D(s,.9,1.1),N)}W.push({x:w,z:b,r:.35*R+.2})},q=(w,b,R=1)=>{for(let G=0;G<12;G++){const C=s()*6.3,_=D(s,.1,.6);ce(w,0,b,w+Math.sin(C)*Math.sin(_)*.5*R,Math.cos(_)*.5*R,b+Math.cos(C)*Math.sin(_)*.5*R,.012*R,.01*R),Ve(p,w+Math.sin(C)*Math.sin(_)*.5*R,Math.cos(_)*.5*R,b+Math.cos(C)*Math.sin(_)*.5*R,-_-.2,C,D(s,-.3,.3),D(s,.5,.75)*R,lt(s,0))}for(let G=0;G<4;G++){const C=w+D(s,-.25,.25),_=D(s,.85,1.1)*R,K=b+D(s,-.25,.25);ce(w,0,b,C,_,K,.009*R,.005*R),Ve(f,C,_,K,0,s()*6,1.4,.06,new xe(.8,.28,.03))}W.push({x:w,z:b,r:.4})};S(-169.9,11.6,5.4),S(-169.7,28.4,4.3),q(-178.87,26.5,2.4),q(-178.15,26.19,2.1),q(-172.2,28.4),B(-178,28.1,.75),B(-183.1,12.5,.9),B(-169.4,12.2,.7);const L=(w,b,R,G,C,_)=>{const K=Math.hypot(R-w,G-b),N=(R-w)/K,O=(G-b)/K,V=new E0(K,C-.08,_-.1);V.rotateY(-Math.atan2(O,N)),V.translate((w+R)/2,(C-.08)/2,(b+G)/2),m.push(V);const he=Math.round(K*_*260*Z);for(let j=0;j<he;j++){const $=D(s,0,K),re=s();let ee=D(s,-.5,.5)*_,te=D(s,.05,C);re<.4?te=C+D(s,-.04,.02):ee=(re<.7?-.5:.5)*_+D(s,-.03,.03),Ve(c,w+N*$-O*ee,te,b+O*$+N*ee,D(s,-1.5,1.5),s()*6.3,D(s,-1,1),.07*D(s,.8,1.2),lt(s,1))}for(let j=.3;j<K;j+=.6)W.push({x:w+N*j,z:b+O*j,r:_*.5+.05})};for(const[w,b,R]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){L(...ae(Ze,w,1.23),...ae(Ze,b,1.23),R,.59);for(let G=w+.28;G<b;G+=.47){const[C,_]=ae(Ze,G,1.11);le(C,R-.1,_,.24,95,0,u,.072,{col:()=>new xe(.36,.45,.84),frac:.24,sc:f,size:.043})}}for(const w of[-1,1]){const b=ae(Xe,-.3,w*1.6),R=ae(Xe,-3.7,w*1.6);L(...b,...R,w>0?1.1:.74,.68)}L(ze.x0+.6,ze.z1-.55,ze.x1-2.2,ze.z1-.55,.85,.7),L(ze.x0+.5,ze.z0+.8,ze.x0+.5,ze.z1-2.6,.95,.7),L(ze.x0+1.2,ze.z0+.5,ze.x1-3,ze.z0+.5,.8,.6);{const w=Math.round(9e3*Z);for(let b=0;b<w;b++){const R=D(s,ze.x0+.9,ze.x1-.3),G=D(s,ze.z0+.9,ze.z1-1);if(qo(R,G))continue;const C=new xe(D(s,.05,.1),D(s,.12,.2),D(s,.025,.045));Ve(d,R,0,G,D(s,-.35,.35),s()*6.3,D(s,-.3,.3),D(s,.06,.11),C)}}for(const w of i1.trees.slice(1)){const[b,R]=w.point;ce(b,0,R,b,w.trunk+.54,R,.065,.04),le(b,w.trunk+w.crownHeight/2,R,w.crown/2,960,1,u,.076),W.push({x:b,z:R,r:.15})}for(const w of Ht.cypresses)I(w.at[0],w.at[1],w.height);for(const w of G0.planters){const b=(w.o[0]+w.o[1])/2;L(...ae(yt,w.s[0],b),...ae(yt,w.s[1],b),w.planting.height,.34);for(let R=w.s[0]+.2;R<w.s[1];R+=.37){const[G,C]=ae(yt,R,b);le(G,D(Me,1.14,1.38),C,.245,126,0,u,.068,{col:()=>new xe(.85,.15,.025),frac:.12,sc:f,size:.044})}}for(const w of ro){const[b,R,G,C]=w;for(let _=0;_<3800*Z;_++){const K=s(),N=s(),O=V=>(1-N)*(b[V]+(R[V]-b[V])*K)+N*(C[V]+(G[V]-C[V])*K);Ve(d,O(0),.098,O(1),D(s,-.38,.38),s()*6.28,0,D(s,.035,.076),lt(s,2))}}for(const w of[-1,1]){const[b,R]=ae(Be,-1.55,w*1.34);for(let _=0;_<24;_++)Ve(i,b,Ce+.08,R,-D(Me,.14,.83),_*2.4,0,D(Me,.65,1.42),lt(Me,0));const[G,C]=ae(Be,vt-1.65,w*.83);x.obox(G,C,1,0,.013,.013,2.82,3.46),le(G,2.78,C,.36,325,1,u,.075);for(let _=0;_<6;_++){const K=_*2.39;for(let N=0;N<11;N++)Ve(u,G+Math.cos(K)*.22,2.73-N*.05,C+Math.sin(K)*.22,2.1,K+N,0,.135,lt(Me,0))}}S(-122.57,81.95,7.1),ne(-138.07,82.45,4.3,2.2,!0),ne(-142.07,86.45,5.7,3.4,!1),ne(-139.07,98.45,5.5,2.6,!1),ne(-126.07,103.95,5.8,3.45,!1);for(const[w,b]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])q(w,b,2.6);L(-138.64,90.42,-134.84,98.71,1.44,.8);for(let w=0;w<32;w++){const b=w/32,R=-138.39+b*3.68,G=90.36+b*8.22;le(R,D(Me,1.27,1.48),G,D(Me,.21,.32),90,1,u,.085,{col:()=>new xe(.71,.024,.04),frac:.085,sc:f,size:.057})}L(-134.96,98.59,-136.61,99.59,1.42,.66);for(let w=0;w<9;w++)le(-134.95-w*.2,1.37,98.66+w*.12,.235,80,1,u,.08,{col:()=>new xe(.71,.024,.04),frac:.09,sc:f,size:.055});L(-135.95,83.3,-125,82.1,1.15,.65),L(-124.9,82.1,-118.3,83.5,1.14,.69),L(-118.2,86.22,-117.1,93.57,1.04,.85),L(-118.6,94.7,-127.7,100.67,.87,.62);for(const[w,b]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])q(w,b,2.38);ne(-112.4,84.9,5.7,3.3,!1),S(-111.8,89.3,8.7),I(-115.2,86.8,5.4);const Y=[u.build("leaves"),c.build("hedge-leaves"),i.build("big-leaves"),l.build("bougainvillea"),f.build("flowers"),h.build("fan-palms"),v.build("feather-palms"),p.build("blades"),d.build("lawn-tufts"),M.build("fallen-petals"),y.build("dry-leaves"),k.build("herbs")];if(x.vertexCount){const w=new _e(x.build(),o.ironBlack);w.castShadow=!0,w.receiveShadow=!0,r.add(w)}for(const w of Y)w&&r.add(w);const ue=(w,b,R)=>{if(!w.length)return;const G=r0(w),C=new _e(G,b);C.castShadow=!0,C.receiveShadow=!0,C.name=R,r.add(C)};return ue(T,o.bark,"trunks"),ue(E,o.palmBark,"palm-trunks"),ue(se,o.foliageCore,"hedge-cores"),ue(m,o.foliageCore,"foliage-cores"),ue(g,o.soilMound,"soil-mounds"),{group:r,obstacles:W,emitters:U}}function r0(o){const t=[],e=[],a=[],n=[];for(const s of o){const u=(s.index,s),c=t.length/3,i=u.getAttribute("position"),l=u.getAttribute("normal"),f=u.getAttribute("uv");for(let h=0;h<i.count;h++)t.push(i.getX(h),i.getY(h),i.getZ(h)),l?e.push(l.getX(h),l.getY(h),l.getZ(h)):e.push(0,1,0),f?a.push(f.getX(h),f.getY(h)):a.push(0,0);if(u.index)for(let h=0;h<u.index.count;h++)n.push(u.index.getX(h)+c);else for(let h=0;h<i.count;h++)n.push(c+h);s.dispose()}const r=new Gt;return r.setAttribute("position",new Oe(t,3)),r.setAttribute("normal",new Oe(e,3)),r.setAttribute("uv",new Oe(a,2)),r.setIndex(t.length/3>65535?new B1(n,1):new O1(n,1)),r.computeBoundingSphere(),r}let m0=[],D0=[];function q1(o,t,e,a,n=28){const r=new $1(o.map(([s,u])=>new tt(s,u)),n);return r.translate(t,e,a),r}function jo(o,t,e=0){for(const a of Mt)if(Qt(a,o,t).d<=a.hw+e)return!0;for(const a of st)if(ht(a,o,t,e))return!0;return o>ze.x0-e&&o<ze.x1+e&&t>ze.z0-e&&t<ze.z1+e}function Fs(){const o=[];for(const e of Mt)for(const a of as(e,e.front))o.push([ft(a)]);o.push([ft(At(Le,-2.6,dt+.01,-Ae-.3,Ae+.3))]);for(const{side:e,bays:a}of t1)for(const n of a)o.push([ft(At(Le,n-x0/2-.04,n+x0/2+.04,e*(Ae+.25),e*(Ae+ao+.12)))]);o.push([ft(At(Le,$e.a0,$e.a1,-$e.hw,$e.hw))]),o.push([ft(At(Le,at.a0-.01,at.a1+.3,-1.7-.32,at.hw+.32))]),o.push([ft(At(He,-1,rt+1.05,-Ne-.3,Ne+.3))]),o.push([ft([[ze.x0,ze.z0],[ze.x1,ze.z0],[ze.x1,ze.z1],[ze.x0,ze.z1]])]);for(const e of ro)o.push([ft(e)]);o.push([ft(Zo)]),o.push([ft(At(L0,-.4,4.55,-.6,.6))]),o.push([ft(At(Be,-1.2,vt+1.3,-1.65,1.65))]);const t=[];for(let e=0;e<20;e++)t.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return o.push([ft(t)]),o}function ft(o){const t=o.map(n=>[n[0],n[1]]),e=t[0],a=t[t.length-1];return(e[0]!==a[0]||e[1]!==a[1])&&t.push([e[0],e[1]]),t}function G1(o,t,e){for(const a of o){if(!Ut(t,e,a[0]))continue;let n=!1;for(let r=1;r<a.length;r++)Ut(t,e,a[r])&&(n=!0);if(!n)return!0}return!1}function c0(o){return(t,e,a,n,r,s,u)=>{const c=(e+a)/2,i=(n+r)/2,l=o.p[0]+o.d[0]*c+o.n[0]*i,f=o.p[1]+o.d[1]*c+o.n[1]*i;t.obox(l,f,o.d[0],o.d[1],Math.abs(a-e),Math.abs(r-n),s,u)}}function Ns(o,t,e,a,n,r){const s=(v,p)=>[t.p[0]+t.d[0]*v+t.n[0]*p,t.p[1]+t.d[1]*v+t.n[1]*p],u=s(e,.02),c=s(a,.02),i=s(a,r),l=s(e,r),f=n-r*.38;o.awning.quad([u[0],n,u[1]],[l[0],f,l[1]],[i[0],f,i[1]],[c[0],n,c[1]]),o.awning.quad([l[0],f,l[1]],[l[0],f-.2,l[1]],[i[0],f-.2,i[1]],[i[0],f,i[1]]);const h=c0(t);for(const v of[e+.05,a-.05])h(o.ironB,v-.01,v+.01,0,r,f-.02,f)}function js(o,t,e,a,n){const r=c0(t),s=n/2;Vt(o,r,e,.85,a+.1,a+2.15),r(o.timberDark,e-s,e+s,0,.95,a-.12,a);for(const p of[e-s+.1,e,e+s-.1])r(o.timberDark,p-.05,p+.05,0,.85,a-.3,a-.12);r(o.timber,e-s,e+s,.88,.95,a+.95,a+1);for(let p=e-s+.04;p<=e+s-.03;p+=.12)r(o.ironB,p-.009,p+.009,.9,.92,a,a+.95);for(const p of[-1,1]){r(o.timber,e+p*s-.035,e+p*s+.035,0,.95,a+.95,a+1);for(let d=.08;d<.9;d+=.12)r(o.ironB,e+p*s-.009,e+p*s+.009,d-.009,d+.009,a,a+.95)}const u=(p,d)=>[t.p[0]+t.d[0]*p+t.n[0]*d,t.p[1]+t.d[1]*p+t.n[1]*d],c=a+2.55,i=u(e-s-.15,0),l=u(e+s+.15,0),f=u(e+s+.15,1.15),h=u(e-s-.15,1.15),v=Math.hypot(1.15,.42);o.roof.quadUV([h[0],c-.42,h[1]],[f[0],c-.42,f[1]],[l[0],c,l[1]],[i[0],c,i[1]],[0,0],[n+.3,0],[n+.3,v],[0,v]),o.soffit.quad([i[0],c-.05,i[1]],[l[0],c-.05,l[1]],[f[0],c-.46,f[1]],[h[0],c-.46,h[1]]),r(o.terra,e-s-.15,e+s+.15,1.08,1.15,c-.5,c-.42);for(const p of[-1,1])r(o.timberDark,e+p*(s+.05)-.05,e+p*(s+.05)+.05,0,1.05,c-.5,c-.42),r(o.timberDark,e+p*(s+.05)-.04,e+p*(s+.05)+.04,0,.08,c-1.1,c-.42)}function ko(o,t,e,a){const n=a-.51,[r,s]=ae(t,e,0);for(const u of[-.077,.077])for(const c of[-.077,.077])ke(o.ironB,t,e+u-.006,e+u+.006,c-.006,c+.006,n,n+.245);ke(o.pane,t,e-.074,e+.074,-.074,.074,n,n+.245),ke(o.ironB,t,e-.09,e+.09,-.09,.09,n-.012,n+.01),m0.push(q1([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],r,n+.245,s)),m0.push(q1([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],r,n-.07,s))}function I1(o,t,e,a,n,r,s,u){const c=[t.d[0]*Math.cos(s)*u+t.n[0]*Math.sin(s),t.d[1]*Math.cos(s)*u+t.n[1]*Math.sin(s)],i=t.p[0]+t.d[0]*e+t.n[0]*.03,l=t.p[1]+t.d[1]*e+t.n[1]*.03,f=i+c[0]*(a/2),h=l+c[1]*(a/2),v=[c[0]*u,c[1]*u];o.timber.obox(f,h,v[0],v[1],a,.035,n,n+.06),o.timber.obox(f,h,v[0],v[1],a,.035,r-.06,r);for(const p of[-1,1])o.timber.obox(f+c[0]*p*(a/2-.025),h+c[1]*p*(a/2-.025),v[0],v[1],.05,.035,n,r);for(let p=n+.08;p<r-.08;p+=.055)o.timber.obox(f,h,v[0],v[1],a-.08,.026,p,p+.035)}function gt(o,t,e,a,n,r,s,u=o.timber){t(u,e,e+.05,s,s+.035,n,r),t(u,a-.05,a,s,s+.035,n,r),t(u,e,a,s,s+.035,n,n+.06),t(u,e,a,s,s+.035,r-.06,r);for(let i=n+.08;i<r-.08;i+=.055)t(u,e+.04,a-.04,s+.005,s+.035-.004,i,i+.035)}function Wo(o,t,e,a,n,r,s){const u=a/2+.06,c=.016;for(let i=e-u+.05;i<=e+u-.04;i+=.105)t(o.ironG,i-c/2,i+c/2,s-c,s,n-.02,r+.02);for(const i of[n+.05,(n+r)/2,r-.05])t(o.ironG,e-u,e+u,s-c*1.4,s+.004,i-.012,i+.012),t(o.ironG,e-u-.01,e-u+.01,.01,s,i-.01,i+.01),t(o.ironG,e+u-.01,e+u+.01,.01,s,i-.01,i+.01);for(let i=n+.2;i<r-.1;i+=.3)t(o.ironG,e-u-.008,e-u+.008,.02,s,i-.008,i+.008),t(o.ironG,e+u-.008,e+u+.008,.02,s,i-.008,i+.008);t(o.painted,e-u-.08,e+u+.08,0,s+.07,r+.03,r+.1),t(o.painted,e-u-.04,e+u+.04,0,s+.04,r+.1,r+.15),t(o.terra,e-u-.05,e+u+.05,0,s+.05,n-.1,n-.03)}let to=[];function un(o,t,e,a){o({obox:(r,s,u,c,i,l,f)=>to.push([r,s,f,a])},t-.01,t+.01,0,.002,e,e+.01)}function Vt(o,t,e,a,n,r){const s=a/2;un(t,e,n-.11,s+.08);const u=.17;t(o.glass,e-s,e+s,-.02,.006,n,r),t(o.painted,e-s-.12,e-s,0,u,n-.02,r+.12),t(o.painted,e+s,e+s+.12,0,u,n-.02,r+.12),t(o.painted,e-s-.12,e+s+.12,0,u,r,r+.12),t(o.painted,e-s-.17,e+s+.17,0,u-.03,r+.12,r+.17),t(o.timberDark,e-.02,e+.02,0,.02,n,r),t(o.timberDark,e-s,e+s,0,.02,n+(r-n)*.62,n+(r-n)*.62+.04),t(o.terra,e-s-.14,e+s+.14,0,u+.07,n-.06,n),t(o.painted,e-s-.1,e+s+.1,0,u-.02,n-.11,n-.06)}function Ws(o,t,e,a,n){const r=a/2,s=2.12,u=n()<.7?o.timber:o.timberDark;t(u,e-r,e+r,-.04,0,0,s);const c=a>1.15?2:1,i=a/c;for(let l=0;l<c;l++){const f=e-r+l*i;for(let h=0;h<3;h++){const v=.18+h*.64;t(u,f+.09,f+i-.09,0,.022,v,v+.52)}t(o.ironB,f+i*(l===0?.85:.15)-.015,f+i*(l===0?.85:.15)+.015,0,.06,1,1.06)}t(o.timberDark,e-r-.09,e-r,-.04,.1,0,s+.09),t(o.timberDark,e+r,e+r+.09,-.04,.1,0,s+.09),t(o.timberDark,e-r-.09,e+r+.09,-.04,.1,s,s+.09),t(o.painted,e-r-.24,e-r-.09,0,.2,0,s+.24),t(o.painted,e+r+.09,e+r+.24,0,.2,0,s+.24),t(o.painted,e-r-.24,e+r+.24,0,.2,s+.09,s+.24),t(o.terra,e-r-.05,e+r+.05,0,.34,0,.11),t(o.ceramic,e+r+.32,e+r+.54,0,.015,1.55,1.72),t(o.coir,e-r+.08,e+r-.08,.36,.86,0,.018),t(o.timberDark,e-r+.06,e+r-.06,.34,.36,0,.02),t(o.painted,e-r-.4,e-r-.32,0,.025,1.18,1.28),t(o.painted,e-r-.385,e-r-.335,0,.012,1.28,2.2),n()<.55&&(t(o.ironG,e+r+.3,e+r+.58,0,.1,1,1.32),un(t,e+r+.44,1,.13),t(o.ironB,e+r+.34,e+r+.54,.1,.106,1.24,1.26))}function fn(o,t,e,a){t(o.painted,e-.13,e+.13,0,.03,a-.08,a+.08);for(let n=-2;n<=2;n++)t(o.ironB,e-.1,e+.1,0,.035,a+n*.028-.006,a+n*.028+.006)}function Uo(o,t,e,a){t(o.painted,e-.045,e+.045,.04,.13,.12,a-.15);for(let n=.6;n<a-.3;n+=1.2)t(o.ironB,e-.06,e+.06,0,.05,n,n+.03);t(o.painted,e-.05,e+.12,.04,.16,0,.14),t(o.painted,e-.11,e+.11,0,.2,a-.22,a-.12),t(o.painted,e+.16,e+.42,0,.09,.55,.88)}function Us(o,t,e){const a=c0(t),n=t.len;if(n<2.4)return;const r=Math.max(1,Math.floor((n-.6)/2.7)),s=n/r,u=t.H>4.5;for(let c=0;c<r;c++){const i=s*(c+.5),l=e();l<.62?(Vt(o,a,i,.8,1,2),e()<.55?(gt(o,a,i-.41,i-.01,1.01,1.99,.03,o.shutterG),gt(o,a,i+.01,i+.41,1.01,1.99,.03,o.shutterG)):(gt(o,a,i-.98,i-.56,1.01,1.99,0,o.shutterG),gt(o,a,i+.56,i+.98,1.01,1.99,0,o.shutterG))):l<.8&&(Vt(o,a,i,.5,1.45,1.95),Wo(o,a,i,.5,1.45,1.95,.1)),u&&e()<.85&&(Vt(o,a,i,.8,3.55,4.75),e()<.5?(gt(o,a,i-.98,i-.56,3.56,4.74,0,o.shutterG),gt(o,a,i+.56,i+.98,3.56,4.74,0,o.shutterG)):(gt(o,a,i-.41,i-.01,3.56,4.74,.03,o.timber),gt(o,a,i+.01,i+.41,3.56,4.74,.03,o.timber))),e()<.3&&fn(o,a,i+.9,.3)}n>3&&e()<.6&&Uo(o,a,n-.25,t.H)}function Vs(o,t,e,a,n){o.stucco.obox(t,e,1,0,.6,.48,a,a+n),o.painted.obox(t,e,1,0,.7,.58,a+n,a+n+.06);for(const r of[-1,1])o.painted.obox(t+r*.24,e,1,0,.1,.4,a+n+.06,a+n+.3);o.terra.obox(t,e,1,0,.8,.66,a+n+.3,a+n+.36),o.roof.obox(t,e,1,0,.74,.6,a+n+.36,a+n+.44)}function Bs(o,t,e,a){Vt(o,t,e,.85,a+.1,a+2.15),t(o.painted,e-.85,e+.85,0,.55,a-.1,a),t(o.ironB,e-.85,e+.85,.5,.54,a+.92,a+.96);for(let n=e-.82;n<=e+.83;n+=.11)t(o.ironB,n-.007,n+.007,.515,.53,a,a+.93);t(o.ironB,e-.86,e-.84,0,.54,a+.92,a+.96),t(o.ironB,e+.84,e+.86,0,.54,a+.92,a+.96)}function hn(o,t,e,a,n,r){t(o.ironB,e-.015,e+.015,0,.26,a+.33,a+.36),t(o.ironB,e-.04,e+.04,0,.02,a+.2,a+.42),t(o.lantern,e-.07,e+.07,.17,.31,a,a+.28),t(o.ironB,e-.095,e+.095,.145,.335,a+.28,a+.33),t(o.ironB,e-.05,e+.05,.19,.29,a+.33,a+.38),t(o.ironB,e-.08,e+.08,.16,.32,a-.04,a);const s=r.p[0]+r.d[0]*e+r.n[0]*.24,u=r.p[1]+r.d[1]*e+r.n[1]*.24;n.push({x:s,y:a+.14,z:u,hanging:!1})}function Os(o,t,e,a){const n=c0(t),r=t.len;if(r<1.4)return;const s=Math.max(1,Math.floor((r-.6)/2.5)),u=r/s,c=t.H>4.5;for(let i=0;i<s;i++){const l=u*(i+.5),f=e();if(f<.42?(Vt(o,n,l,.95,.85,1.95),e()<.6&&(gt(o,n,l-.46,l-.01,.86,1.94,.008),gt(o,n,l+.01,l+.46,.86,1.94,.008)),Wo(o,n,l,.95,.85,1.95,.26),e()<.5&&fn(o,n,l+.85,.32)):f<.62?Ws(o,n,l,e()<.5?1:1.4,e):f<.78&&(Vt(o,n,l,.6,1.25,1.85),Wo(o,n,l,.6,1.25,1.85,.12)),t.kind==="pool"&&f<.78&&e()<.6&&Ns(o,t,l-Math.min(1,u*.42),l+Math.min(1,u*.42),2.45,1.15),c&&t.kind==="pool"&&e()<.5)js(o,t,l,3.3,Math.min(1.9,u*.8));else if(c){const h=e();if(h<.55){Vt(o,n,l,.9,3.55,4.85);const v=_1(e)*1.3+.15,p=_1(e)*1.3+.15;I1(o,t,l-.58,.46,3.55,4.85,Math.PI-v,1),I1(o,t,l+.58,.46,3.55,4.85,p,1)}else h<.75?Bs(o,n,l,3.3):h<.85&&(Vt(o,n,l,.9,3.55,4.85),gt(o,n,l-.46,l-.01,3.56,4.84,.06),gt(o,n,l+.01,l+.46,3.56,4.84,.06))}i%3===1&&e()<.7&&hn(o,n,Math.min(r-.3,l+u*.5),2.25,a,t)}r>3&&e()<.75&&Uo(o,n,.25,t.H),r>7&&e()<.5&&Uo(o,n,r-.25,t.H)}function _1(o){return o()}function Hs(o,t){const e=c0(t);e(o.stucco,-.02,t.len+.02,-.22,0,t.H,t.H+.55),e(o.painted,-.04,t.len+.04,-.25,.04,t.H+.55,t.H+.62)}function Y0(o,t,e=1){const n=Math.max(.7,Math.min(2.2,e)),r=(.55+n)*.4,s=t.H-.06,u=(p,d)=>[t.p[0]+t.d[0]*p+t.n[0]*d,t.p[1]+t.d[1]*p+t.n[1]*d],c=u(-.05,.55),i=u(t.len+.05,.55),l=u(t.len+.05,-n),f=u(-.05,-n),h=Math.hypot(.55+n,r);o.roof.quadUV([c[0],s,c[1]],[i[0],s,i[1]],[l[0],s+r,l[1]],[f[0],s+r,f[1]],[0,0],[t.len+.1,0],[t.len+.1,h],[0,h]),o.soffit.quad([i[0],s-.05,i[1]],[c[0],s-.05,c[1]],[f[0],s+r-.05,f[1]],[l[0],s+r-.05,l[1]]),o.soffit.quad([c[0],s-.05,c[1]],[i[0],s-.05,i[1]],[l[0],s+r-.05,l[1]],[f[0],s+r-.05,f[1]]);const v=c0(t);for(let p=.18;p<t.len-.1;p+=.5)v(o.timberDark,p-.04,p+.04,0,.55-.12,s-.13,s-.05);v(o.timberDark,-.05,t.len+.05,.55-.08,.55-.02,s-.12,s-.02),v(o.eaveClay,-.05,t.len+.05,.55-.05,.55+.035,s-.025,s+.06);{const[p,d]=[t.p[0]+t.n[0]*.5800000000000001,t.p[1]+t.n[1]*.5800000000000001];for(let m=.1;m<0;m+=.21){const g=new Tt(.036,.04,.05,12,1,!1);g.rotateX(Math.PI/2),g.rotateY(Math.atan2(t.n[0],t.n[1])),g.translate(p+t.d[0]*m-t.n[0]*.028,s+.018,d+t.d[1]*m-t.n[1]*.028),D0.push(g)}}v(o.stucco,-.05,t.len+.05,-n-.14,-n+.02,t.H-.1,s+r),v(o.terra,-.06,t.len+.06,-n-.12,-n+.1,s+r-.02,s+r+.07),v(o.terra,-.06,t.len+.06,-n-.08,-n+.06,s+r+.07,s+r+.12);for(const p of[-.05,t.len+.05]){const d=u(p,.55),m=u(p,-n);o.stucco.quad([d[0],s-.05,d[1]],[m[0],s-.05,m[1]],[m[0],s+r-.03,m[1]],[d[0],s-.03,d[1]]),o.stucco.quad([d[0],s-.03,d[1]],[m[0],s+r-.03,m[1]],[m[0],s-.05,m[1]],[d[0],s-.05,d[1]])}}function f0(o,t,e,a,n,r,s,u){const c=new A0;c.moveTo(-e,a),c.lineTo(-r,a),c.lineTo(-r,s),c.absarc(0,s,r,Math.PI,0,!0),c.lineTo(r,a),c.lineTo(e,a),c.lineTo(e,n),c.lineTo(-e,n),c.lineTo(-e,a);const i=new C0(c,{depth:u,bevelEnabled:!1,curveSegments:28}),[l,f]=ae(o,t,0),h=new Et().makeBasis(new J(o.az,0,-o.ax),new J(0,1,0),new J(o.ax,0,o.az));return h.setPosition(l,0,f),i.applyMatrix4(h),i}function ke(o,t,e,a,n,r,s,u){const[c,i]=ae(t,(e+a)/2,(n+r)/2);o.obox(c,i,t.ax,t.az,a-e,r-n,s,u)}function $s(o){const t=new Ge,e=new Bt;e.name="architecture";const a=new Ge,n={stucco:new Ge,painted:new Ge,glass:new Ge,timber:new Ge,timberDark:new Ge,ironG:new Ge,ironB:new Ge,terra:new Ge,eaveClay:new Ge,roof:new Ge,lantern:new Ge,ceramic:new Ge,rubber:new Ge,soffit:new Ge,pane:new Ge,awning:new Ge,shutterG:new Ge,coir:new Ge,hose:new Ge},r=[],s=[],u=[],c=[],i=et(kt.origin,kt.along),l=[];m0=[],D0=[],to=[];const f=Fs();for(const S of ea)f.push([ft(S)]);const h=x1.filter(S=>!S.passage||S.passage==="Calle Elena covered walkway").map(S=>[ft(S.ring),...S.holes.map(ft)]);let v=[];try{v=a1.difference(a1.union(h[0],...h.slice(1)),...f)}catch(S){console.warn("pilot: clipping failed",S),v=h.map(I=>I)}const p=(S,I)=>{for(const H of x1)if(Ut(S,I,H.ring)){const B=u0(H.id)/4294967296;return H.floors>=2?5.75+B*.5:H.floors===1?3.15+B*.3:2.6}return 5.9};for(const S of v){const I=S[0];if(Math.abs(Z0(I))<1.5)continue;let H=0,B=0;for(const ue of I)H+=ue[0],B+=ue[1];H/=I.length,B/=I.length;let q=p(H,B);if(!Ut(H,B,I)){const ue=I[0],w=I[1];q=p((ue[0]+w[0])/2+.01,(ue[1]+w[1])/2+.01)}n.stucco.seed=u0(String(H.toFixed(1)))%997/997;const L=Ke(u0(H.toFixed(1)+"/"+B.toFixed(1)))()<.62,Y=S.map((ue,w)=>{const b=ue.slice(0,-1),R=Z0(b);return(w===0?R>0:R<0)?b:b.slice().reverse()});for(const ue of Y)for(let w=0;w<ue.length;w++){const b=ue[w],R=ue[(w+1)%ue.length],G=R[0]-b[0],C=R[1]-b[1],_=Math.hypot(G,C);if(_<.05)continue;const K=[G/_,C/_],N=[K[1],-K[0]],[O,V]=Ue(ot,(b[0]+R[0])/2,(b[1]+R[1])/2);(O>-2&&O<32&&Math.abs(V)<12?a:n.stucco).quad([R[0],-.02,R[1]],[b[0],-.02,b[1]],[b[0],q,b[1]],[R[0],q,R[1]],0,-.02);const j=(b[0]+R[0])/2+N[0]*.5,$=(b[1]+R[1])/2+N[1]*.5;if(ta(j,$))continue;let re="back";for(const P of Mt)Qt(P,j,$).d<P.front+.6&&(re="lane");j>ze.x0&&j<ze.x1&&$>ze.z0&&$<ze.z1&&(re="pool");{const P=$>68?_o:Io,F=P[0]-j,ve=P[1]-$,de=Math.hypot(F,ve);re==="back"&&de<30&&(F*N[0]+ve*N[1])/de>.55&&_>2.5&&(re="pool")}const ee=ht(st[0],j,$,.6)||ht(st[1],j,$,.8)||ht(st[3],j,$,.8);ee&&(re="back");const ie=Wa(j,$)?Eo([...Object.values(n).map(P=>P.idx),m0,D0,s,to]):void 0,ye={p:b,d:K,n:N,len:_,H:q,kind:re};let we=.2;{const P=(b[0]+R[0])/2,F=(b[1]+R[1])/2;for(;we<8&&Ut(P-N[0]*we,F-N[1]*we,I);)we+=.2}if(re==="back"&&!ee&&ue===Y[0]&&_>2.4){const P=(b[0]+R[0])/2+N[0]*1.6,F=(b[1]+R[1])/2+N[1]*1.6;let de=P>z0.x0-12&&P<z0.x1+12&&F>z0.z0-12&&F<z0.z1+12&&!G1(v,P,F);for(const Te of st)ht(Te,P,F,.6)&&(de=!1);de&&Us(n,ye,Ke(u0("b"+b[0].toFixed(2)+","+b[1].toFixed(2))))}if(re==="lane"||re==="pool"){const P=Ke(u0(b[0].toFixed(2)+","+b[1].toFixed(2)));Os(n,ye,P,s),P()<.35&&_>2&&u.push({p:b,q:R,n:N,top:Math.min(q,3.2)})}w<0||ue!==Y[0]||(L||re==="lane"||re==="pool"?_>.8&&Y0(n,ye,we/2-.05):_>.3&&Hs(n,ye)),ie==null||ie()}if(L&&Math.abs(Z0(I))>28&&Ut(H,B,I)){const ue=Ke(u0("ch"+H.toFixed(1))),w=H+(ue()-.5)*1.5,b=B+(ue()-.5)*1.5;Ut(w,b,I)&&Vs(n,w,b,q-.1,1.7+ue()*.5)}try{n.painted.horizontal(Y[0],q,!0,void 0,Y.slice(1))}catch{}}const d=Le,m=6.15,g=dt;n.painted.horizontal(At(d,0,g,-Ae-.26,Ae+.26),q0,!1),ke(n.stucco,d,0,g,-Ae-.3,Ae+.3,q0,m);const{risers:M,rampLength:y,rampAcross:k}=mt.level;ke(n.terra,d,M[2]+.04,g,-Ae,k[0],0,De-.001),ke(n.terra,d,mt.level.rampLength,g,k[0],Ae,0,De-.001),ke(n.terra,d,$e.a0,$e.a1,-$e.hw,$e.hw,0,De-.001);const z=De/M.length;for(let S=0;S<2;S++){const I=M[S];ke(n.painted,d,I,M[S+1],-Ae,k[0],0,(S+1)*z-.03),ke(n.terra,d,I+.04,M[S+1],-Ae,k[0],(S+1)*z-.03,(S+1)*z),ke(n.painted,d,I,I+.04,-Ae,k[0],(S+1)*z-.03,(S+1)*z+.004)}ke(n.painted,d,M[2],M[2]+.04,-Ae,k[0],0,De+.004);{const S=k[0],I=Ae,H=ae(d,0,S),B=ae(d,0,I),q=ae(d,y,S),L=ae(d,y,I);n.rubber.quad([H[0],.005,H[1]],[B[0],.005,B[1]],[L[0],De,L[1]],[q[0],De,q[1]]),n.painted.quad([H[0],0,H[1]],[q[0],0,q[1]],[q[0],De,q[1]],[H[0],.005,H[1]])}const x=[];x.push(f0(d,-.3,Ae+.3,0,m,Ae-.05,1.72,.3)),x.push(f0(d,g-.3,Ae+.3,De-.01,m,1.15,De+1.42,.32));for(const[S,I]of[[g-.36,g-.3],[g+.02,g+.08]])for(const H of[-1,1])ke(n.painted,d,S,I,H*1.15,H*Ae,De+1.37,De+1.45);for(const S of[-1,1])ke(n.painted,d,g-.36,g+.08,S*1.15-.04,S*1.15+.04,De+1.37,De+1.45);for(const S of[-1,1])ke(n.painted,d,-.36,-.28,S*(Ae-.05),S*(Ae+.3),1.67,1.75);const T=$e;ke(n.stucco,d,T.a0,T.a1+.3,-T.hw-.3,-T.hw,0,3.4),ke(n.stucco,d,T.a0,T.a1+.3,T.hw,T.hw+.3,0,3.4);const E=t0.opening/2+t0.pierWidth/2,se=De+t0.height,W=T.a1;for(const S of[-E,0,E]){const I=t0.pierWidth/2;ke(n.painted,d,W-.13,W+.13,S-I,S+I,De,se),ke(n.painted,d,W-.17,W+.17,S-I-.04,S+I+.04,se-.12,se)}ke(n.painted,d,W-.14,W+.14,-T.hw,T.hw,se,se+t0.headHeight);for(const S of[-1,1]){const I=S*E/2,H=(E-t0.pierWidth)/2;for(let B=-4;B<=4;B++){const q=I+B*(H-.02)/4;ke(n.ironG,d,W-.02,W+.02,q-.011,q+.011,De+.04,se-.08)}for(const B of[.05,.95,1.84,2.05])ke(n.ironG,d,W-.034,W+.034,I-H,I+H,De+B,De+B+.045)}const U=at,Z=De+2.25;for(const S of[-1,1]){ke(n.stucco,d,U.a0,U.a1+.3,S*U.hw,S*(U.hw+.3),0,Z),ke(n.painted,d,U.a0,U.a1+.3,S*(U.hw-.04),S*(U.hw+.34),Z,Z+.07),ke(n.painted,d,U.a0+.3,U.a1-.3,S*U.path,S*(U.path+.1),De,De+.16);const I=ae(d,S>0?U.a0+.4:U.a1-.4,S*U.hw),H=ae(d,S>0?U.a1-.4:U.a0+.4,S*U.hw);u.push({p:I,q:H,n:[-d.cx*S,-d.cz*S],top:Z+.05});for(let B=U.a0+.6;B<U.a1-.4;B+=.6){const[q,L]=ae(d,B,S*(U.path+U.hw)/2+S*.05);c.push({x:q,z:L,nx:d.cx*S,nz:d.cz*S,width:U.hw-U.path-.12,lane:"garden",s:B})}}ke(n.terra,d,U.a0,U.a1+.3,-1.7,U.hw,0,De-.001),ke(n.painted,d,U.a1,U.a1+.2,-1.7,U.hw,De,Z),u.push({p:ae(d,T.a0+.2,T.hw),q:ae(d,T.a1-.2,T.hw),n:[-d.cx,-d.cz],top:3.4}),u.push({p:ae(d,T.a1-.2,-T.hw),q:ae(d,T.a0+.2,-T.hw),n:[d.cx,d.cz],top:3.4});const ce=[],oe=(S,I,H,B)=>{const[q,L]=ae(d,S,I);ce.push(new Do(B,14,10).translate(q,De+H,L))};for(const{side:S,along:I,width:H,height:B,bays:q}of t1){const L=(C,_,K,N,O,V,he)=>ke(C,d,_,K,S*Ae-Math.max(S*N,S*O),S*Ae-Math.min(S*N,S*O),De+V,De+he),Y=I-H/2,ue=I+H/2,w=6.55,b=x0/2,R=q[0]-b,G=q[1]+b;for(const[C,_]of[[0,R],[q[0]+b,Y-.1],[ue+.1,q[1]-b],[G,w-.44],[w+.44,g]])L(n.painted,C,_,-ao-.06,0,-De,2.65);L(n.painted,R,G,-.025,.016,-.04,J0),L(n.painted,Y-.1,ue+.1,-.3,0,B+.08,2.65),n.painted.horizontal(At(d,Y-.1,ue+.1,S*Ae,S*(Ae+.27)),De+B+.08,!1),L(n.terra,Y-.1,ue+.1,-.26,-.025,0,J0);for(const C of q){const _=C-b,K=C+b,N=ao,O=J0;L(n.terra,_,K,-N-.04,-.025,0,O);const V=new A0;V.moveTo(-b,2.1),V.quadraticCurveTo(0,2.32,b,2.1),V.lineTo(b,2.65),V.lineTo(-b,2.65),V.closePath();const he=new C0(V,{depth:N+.05,bevelEnabled:!1,curveSegments:18}),[j,$]=ae(d,C,S*Ae+Math.min(S,0)*(N+.05));he.applyMatrix4(new Et().makeBasis(new J(d.ax,0,d.az),new J(0,1,0),new J(d.cx,0,d.cz)).setPosition(j,De,$));const re=new _e(he,o.painted);re.castShadow=re.receiveShadow=!0,e.add(re);const ee=(te,ie,ye,we,P,F,ve)=>L(te,C+ie,C+ye,we-N,P-N,O+F,O+ve);ee(n.timberDark,-b,b,-.07,-.015,0,2.14),ee(n.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const te of[-1,1])ee(n.timberDark,te*.438-.023,te*.438+.023,-.016,.036,0,2.045),ee(n.timber,te*.373-.036,te*.373+.036,.007,.026,.02,1.98);for(const te of[.02,.82,1.9])ee(n.timber,-.34,.34,.007,.026,te,te+.08);for(let te=0;te<6;te++){const ie=-.33+te*.11;ee(n.timberDark,ie,ie+.106,.008,.017,.1,1.9)}ee(n.glass,-.117,.117,.017,.02,1.23,1.49);for(const te of[-.11,0,.11])ee(n.ironG,te-.01,te+.01,.021,.047,1.18,1.54),ee(n.ironG,-.18,.18,.04,.059,1.35+te,1.37+te);oe(C-.32,S*(Ae+N-.05),O+.86,.034),L(n.painted,C-.37,C+.37,-.82,-.14,O,O+.004);for(let te=0;te<9;te++){const ie=C-.32+.08*te;L(n.ceramic,ie-.026,ie+.026,-.207,-.155,O+.004,O+.006)}for(const te of[-1,1])for(let ie=0;ie<7;ie++){const ye=C+te*.327,we=-.28-ie*.08;L(n.ceramic,ye-.026,ye+.026,we,we+.05,O+.004,O+.006)}L(n.coir,C-.29,C+.29,-.81,-.22,O+.004,O+.019),L(n.painted,_,_+.022,-.46,-.38,1.16,1.25)}L(n.timberDark,Y-.1,ue+.1,-.25,-.19,0,B+.08);for(const C of[Y,I]){const _=C+H/2;L(n.timberDark,C+.004,_-.004,-.19,-.16,.02,B);for(const[K,N]of[[.12,.79],[.9,B-.1]]){for(const[O,V]of[[0,.134],[.017,.126]]){const he=C+.06+O,j=_-.06-O,$=K+O,re=N-O;for(const ee of[he,j-.017])L(n.timberDark,ee,ee+.017,-.16,-V,$,re);for(const ee of[$,re-.017])L(n.timberDark,he+.017,j-.017,-.16,-V,ee,ee+.017)}L(n.timber,C+.1,_-.1,-.151,-.144,K+.04,N-.04)}}for(const C of[-.055,.055])oe(I+C,S*(Ae+.132),.85,.03);L(n.painted,w-.44,w+.44,-.3,0,0,.97),L(n.painted,w-.44,w+.44,-.3,0,2.08,2.65),L(n.terra,w-.46,w+.46,-.25,.065,.96,1),L(n.timberDark,w-.44,w+.44,-.25,-.17,1,2.08),gt(n,L,w-.44,w,1,2.08,-.16),gt(n,L,w,w+.44,1,2.08,-.16),L(n.ceramic,Y-.245,Y-.115,0,.016,1.53,1.66),L(n.painted,5.58,5.9,0,.012,.17,.38);for(let C=0;C<5;C++)L(n.painted,5.62,5.86,.012,.025,.21+C*.03,.223+C*.03)}const le=new _e(r0(ce),o.brass);le.name="elena-brass-knobs",e.add(le);const fe=mt.signs[0],[me,be]=ae(d,Math.min(fe.along,y-fe.width/2-.05),Ae);l.push({x:me,z:be,y:De+fe.up,nx:-d.cx,nz:-d.cz,text:fe.text.join(" "),w:fe.width});const Me=mt.hatch;ke(n.painted,d,Me.along-Me.width/2,Me.along+Me.width/2,Ae-.025,Ae,Me.up-Me.height/2,Me.up+Me.height/2);for(const S of[mt.lantern.along,6.95])ko(n,d,S,q0);{const S=ae(d,-.3,Ae+.3),I=ae(d,-.3,-Ae-.3),H=I[0]-S[0],B=I[1]-S[1],q=Math.hypot(H,B),L=[H/q,B/q];Y0(n,{p:S,d:L,n:[L[1],-L[0]],len:q,H:m})}{const S=Wt.gateway,I=S.opening[1],H=S.thickness/2,B=new A0;B.moveTo(-I-.16,0),B.lineTo(-I,0),B.lineTo(-I,S.archSpring),B.absellipse(0,S.archSpring,I,S.archCrown-S.archSpring,Math.PI,0,!0,0),B.lineTo(I,0),B.lineTo(I+.16,0),B.lineTo(I+.16,S.top-.13),B.quadraticCurveTo(0,S.top+.13,-I-.16,S.top-.13);const q=new C0(B,{depth:S.thickness,bevelEnabled:!1,curveSegments:24});q.rotateY(Math.atan2(Xe.ax,Xe.az));const[L,Y]=ae(Xe,-H,0);q.translate(L,0,Y),x.push(q);const ue=new A0,w=S.top-.13;ue.moveTo(-.98,w-.02),ue.quadraticCurveTo(0,w+.27,.98,w-.02),ue.lineTo(.98,w+.065),ue.quadraticCurveTo(0,w+.355,-.98,w+.065);const b=new C0(ue,{depth:.42,bevelEnabled:!1,curveSegments:24}),[R,G]=ae(Xe,-.21,0);b.rotateY(Math.atan2(Xe.ax,Xe.az)).translate(R,0,G),x.push(b);for(const[j,$,re]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const ee=re/2;ke(n.ironB,Xe,j-ee,j+ee,$-ee,$+ee,0,.004),ke(n.rubber,Xe,j-ee+.011,j+ee-.011,$-ee+.011,$+ee-.011,.004,.007),ke(n.ironB,Xe,j-.016,j+.016,$-.04,$+.04,.007,.009)}for(const j of S.points){const $=Ue(Xe,j[0],j[1])[1],re=Math.sign($),ee=(de,Te,Ye,Qe,xt,ct,It)=>ke(de,Xe,Te,Ye,Math.min(Qe*re,xt*re),Math.max(Qe*re,xt*re),ct,It);ee(n.stucco,-H,H,I+.15,Math.abs($),0,S.height),ee(n.painted,-H-.025,H+.025,I+.14,Math.abs($),1.99,2.06);for(let de=0;de<=8;de++){const Te=-.9+.091*de,Ye=de===0||de===8?.018:.009;ee(n.ironG,Te-Ye,Te+Ye,I-.044,I-.016,.045,1.99)}for(const de of[.045,.26,1.01,1.78,1.96])ee(n.ironG,-.92,-.15,I-.05,I,de,de+.032);for(const de of[.23,1.54])ee(n.ironB,-.22,-.1,I-.06,I+.04,de,de+.07);const te=re>0?1.36:1.15;ee(n.painted,.13,8.75,te,te+.18,0,re>0?2.78:1.88),ee(n.painted,.13,8.75,te-.025,te+.205,1.87,1.94);const ie=re>0?2.55:1.02,ye=re>0?1.62:1.07;ee(n.timberDark,ie,ie+ye,te-.03,te,.62,2.02);for(let de=0;de<28;de++)ee(n.timber,ie,ie+ye,te-.045,te-.03,.63+de*.049,.67+de*.049);ee(n.painted,ie-.065,ie+ye+.065,te-.22,te,.51,.6),ee(n.terra,ie-.08,ie+ye+.08,te-.24,te,.6,.635);for(let de=0;de<=12;de++){const Te=ie+ye*de/12;ee(n.ironG,Te-.011,Te+.011,te-.212,te-.19,.63,2.07)}for(const de of[.7,1.46,2.04]){ee(n.ironG,ie,ie+ye,te-.22,te-.18,de,de+.028);for(const Te of[ie,ie+ye])ee(n.ironG,Te-.012,Te+.012,te-.2,te,de,de+.028)}for(const de of[1.3,2.2,4.7,5.6,6.5,7.4])ee(n.painted,de-.4,de+.4,.79,te,0,.31),ee(n.coir,de-.36,de+.36,.84,te-.05,.31,.32);const[we,P]=ae(Xe,.16,re*1.01),[F,ve]=ae(Xe,.16,re*2.38);u.push({p:[we,P],q:[F,ve],n:[-Xe.ax,-Xe.az],top:2.42,base:1.65})}const C=Po.walls.find(j=>j.id==="elena-north-corner-patio-wall");for(let j=0;j<2;j++){const $=C.points[j],re=C.points[j+1],ee=Math.hypot(re[0]-$[0],re[1]-$[1]),te=[(re[0]-$[0])/ee,(re[1]-$[1])/ee],ie=[te[1],-te[0]],ye={p:$,d:te,n:ie,H:C.height},we=c0(ye);we(n.stucco,j===1?.012:-.12,ee,-C.thickness,0,0,C.height),we(n.painted,-.14,ee+.14,-C.thickness-.03,.04,C.height,C.height+.065);const P=(F,ve=0)=>[$[0]+F*te[0]+ve*ie[0],$[1]+F*te[1]+ve*ie[1]];if(j)hn(n,we,j0.lamp.at,j0.lamp.y-.33,s,ye);else{const{centre:F,y:ve,tileW:de,words:Te,gap:Ye}=j0.sign,[Qe,xt]=P(F-.04);l.push({x:Qe,z:xt,y:ve,nx:ie[0],nz:ie[1],text:Te.join(" "),w:Te.join("").length*de+2*Ye});const ct=C.doors[0],It=Math.hypot(ct.at[0]-$[0],ct.at[1]-$[1]);for(let b0=0;b0<10;b0++){const y0=It+ct.width*(b0/10-.5);we(n.timberDark,y0,y0+ct.width/10-.003,0,.046,0,ct.height)}we(n.ironB,It-.07,It-.035,.04,.1,1.07,1.14)}for(const F of j0.climbers.filter(ve=>ve.segment===j))u.push({p:P(F.from),q:P(F.to),n:ie,top:F.base+F.height-.17,base:F.base,stemAt:j===0?.36:void 0})}const _=kt.doorWidth/2;ke(n.painted,i,-2.5/2,kt.wallWidth/2,-.09,.09,0,kt.wallHeight+kt.rise);for(const j of kt.steps){ke(n.painted,i,-j.width/2,j.width/2,j.front,j.back,0,j.top-.02);for(let $=0;$<6;$++){const re=j.width*($/6-.5);ke(n.terra,i,re,re+j.width/6-.004,j.front,j.back-.004,j.top-.02,j.top)}}for(let j=0;j<9;j++){const $=_*(2*j/9-1);ke(n.timberDark,i,$,$+2*_/9-.003,-.115,-.086,kt.rise,kt.rise+kt.doorHeight)}for(const j of[-_-kt.frame.width,_])ke(n.painted,i,j,j+kt.frame.width,-.15,.1,0,2.36);ke(n.painted,i,-.55,.55,-.19,.14,2.35,2.425),ke(n.ironB,i,.21,.27,-.165,-.11,1.31,1.37);const K=Po.walls.find(j=>j.id==="cervantes-north-garden-wall-west"),[N,O]=K.points,V=et(O,[N[0]-O[0],N[1]-O[1]]),he=Math.hypot(N[0]-O[0],N[1]-O[1]);ke(n.painted,V,0,he,-.11,.11,0,K.height+Ce),ke(n.painted,V,0,he,-.14,.14,K.height+Ce,K.height+Ce+.065);for(const j of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])u.push({p:ae(V,j,-.13),q:ae(V,j+2.12,-.13),n:[-V.cx,-V.cz],top:2.75,base:1.25});for(const j of[-.535,-.175])ke(n.ironB,Ze,-1.015,-.665,j-.175,j+.175,0,.004),ke(t,Ze,-1.004,-.676,j-.164,j+.164,.004,.006);Zt.forEach((j,$)=>{const re=Ce*($+1)/Zt.length;ke(n.painted,Ze,j,Zt[$+1]??it,.02,.78,0,re-.005),ke(t,Ze,j-.016,j+.095,.01,.78,re-.043,re+.004)})}Rs(n,o,e,l,u);const Pe=He,A=6.05;ke(n.stucco,Pe,bt,rt,-Ne-.3,-Ne,0,A),ke(n.stucco,Pe,bt,rt,Ne,Ne+.3,0,A),ke(n.painted,Pe,bt,rt,-Ne,Ne,Pt,Pt+.25),ke(n.stucco,Pe,bt,rt,-Ne-.3,Ne+.3,A-.2,A),n.soffit.horizontal(At(Pe,bt,rt,-Ne,Ne),Pt,!1),x.push(f0(Pe,bt-.3,Ne+.3,0,A,Ne-.1,Ce+1.48,.3)),x.push(f0(Pe,rt-.3,Ne+.3,0,A,1.1,Ce+1.73,.3));{const[S,I]=ae(Pe,3.4,0);ko(n,Pe,3.4,Pt),r.push({x:S,y:Pt-.39,z:I}),s.push({x:S,y:Pt-.39,z:I,hanging:!0});const H=ae(Pe,bt-.3,-Ne-.3),B=ae(Pe,bt-.3,Ne+.3),q=B[0]-H[0],L=B[1]-H[1],Y=Math.hypot(q,L),ue=[q/Y,L/Y];Y0(n,{p:H,d:ue,n:[ue[1],-ue[0]],len:Y,H:A});const w=ae(Pe,1.68,Ne-.01);l.push({x:w[0],y:Ce+1.74,z:w[1],nx:-Pe.cx,nz:-Pe.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const b of[-1,1]){const R=(G,C,_,K,N,O,V)=>ke(G,Pe,C,_,b*Ne-Math.max(b*K,b*N),b*Ne-Math.min(b*K,b*N),Ce+O,Ce+V);R(n.painted,bt,7.1,0,.045,0,.14),R(n.timberDark,2.24,3.96,0,.084,0,2.3),R(n.painted,2.18,4.02,0,.26,0,.095),R(n.terra,2.23,3.97,.08,.24,.095,.11);for(const G of[2.33,3.11]){R(n.timber,G,G+.76,.084,.11,.11,2.22);for(const[C,_]of[[.2,.86],[.97,2.13]])R(n.timberDark,G+.08,G+.68,.11,.132,C,_),R(n.timber,G+.11,G+.65,.132,.145,C+.035,_-.035)}for(const G of[3.02,3.16])R(n.ironB,G,G+.034,.11,.19,.92,.98);R(n.timberDark,5.13,5.91,0,.035,1,2.08);for(let G=0;G<18;G++)R(n.timber,5.16,5.88,.035,.056,1.04+.055*G,1.08+.055*G);R(n.terra,5.08,5.96,0,.13,.96,1)}}{const S=Mt.find(G=>G.id==="miguel-inner"),I=S.pts[S.pts.length-2],H=S.pts[S.pts.length-1],B=et(I,[H[0]-I[0],H[1]-I[1]]),q=Math.hypot(H[0]-I[0],H[1]-I[1]);x.push(f0(B,q-.6,2.6,0,3.6,.85,Ce+2,.35));for(const G of[-1,1]){const C=(N,O,V,he,j,$,re)=>ke(N,Be,O,V,G>0?he:-j,G>0?j:-he,Ce+$,Ce+re);C(n.painted,-.36,vt-.94,1.27,1.55,0,3.4),C(n.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const N of[1.14,1.85]){for(const[O,V]of[[.12,.84],[.95,2.15]])C(n.timber,N,N+.65,1.18,1.2,O,V);C(n.ironB,N+.53,N+.58,1.13,1.19,.89,.95)}C(n.painted,1.03,2.63,1.03,1.265,0,.08);const _=ae(Be,vt-1,G*.54),K=ae(Be,vt-1,G*1.7);u.push({p:_,q:K,n:[-Be.ax,-Be.az],top:3.28,base:2.48})}n.soffit.horizontal(At(Be,-.35,vt,-1.27,1.27),Pt,!1),ke(n.painted,Be,-.35,vt,-1.4,1.4,Pt,Pt+.24);for(const G of[2.55,7.35])ko(n,Be,G,Pt);for(const G of[-1,1]){const C=1.27*G,_=Math.min(C,C-G*.05),K=Math.max(C,C-G*.05);ke(n.timberDark,Be,6.35,7.26,_,K,Ce,Ce+2.14);for(let N=0;N<3;N++)ke(n.timber,Be,6.43,7.18,_-.02,K+.02,Ce+.16+N*.63,Ce+.71+N*.63)}x.push(f0(Be,vt-1.18,1.55,0,4,1.05,Ce+1.68,.24));const L=ae(B,q-.6,2.6),Y=ae(B,q-.6,-2.6),ue=Y[0]-L[0],w=Y[1]-L[1],b=Math.hypot(ue,w),R=[ue/b,w/b];Y0(n,{p:L,d:R,n:[R[1],-R[0]],len:b,H:3.6})}const Q=(S,I)=>{const[H,B]=Ue(Ze,S,I);return H>-.95&&H<4.3&&B<0},pe=(S,I)=>G1(v,S,I),ge=(S,I)=>ht(st[1],S,I,.35)||ht(st[2],S,I,.35)||ht(st[3],S,I,.35)||ht(st[0],S,I,.1);for(const S of Mt){let I=0;for(let H=0;H+1<S.pts.length;H++){const B=S.pts[H],q=S.pts[H+1],L=Math.hypot(q[0]-B[0],q[1]-B[1]),Y=[(q[0]-B[0])/L,(q[1]-B[1])/L];for(const ue of[-1,1]){const w=[-Y[1]*ue,Y[0]*ue],b=.3;let R=null,G=null;const C=K=>{if(R===null)return;const N=R,O=K,V=B[0]+Y[0]*((N+O)/2)+w[0]*(S.hw+.06),he=B[1]+Y[1]*((N+O)/2)+w[1]*(S.hw+.06),j=an(V,he);if(S.id==="cervantes"&&ue>0&&(H===2||H===1&&N>L-1.3)){R=null;return}if(S.id==="cervantes"&&H===2){const $=(ee,te,ie)=>[B[0]+Y[0]*ee+w[0]*te,ie,B[1]+Y[1]*ee+w[1]*te],re=[N,...N<it&&O>it?[it]:[],O];for(let ee=1;ee<re.length;ee++){const te=re[ee-1],ie=re[ee],ye=.18+Ce*Math.min(1,te/it),we=.18+Ce*Math.min(1,ie/it),P=ue>0?.75:.87,F=1.62-P;n.painted.quad($(te,P,ye),$(te,F,ye),$(ie,F,we),$(ie,P,we)),n.painted.quad($(te,P,0),$(te,P,ye),$(ie,P,we),$(ie,P,0)),n.painted.quad($(ie,F,0),$(ie,F,we),$(te,F,ye),$(te,F,0))}R=null;return}n.painted.obox(V,he,Y[0],Y[1],O-N,.12,0,j+.2),R=null},_=K=>{if(G===null)return;const N=G,O=K;if(O-N>.5){const V=S.front+.13,he=B[0]+Y[0]*((N+O)/2)+w[0]*V,j=B[1]+Y[1]*((N+O)/2)+w[1]*V,$=S.id==="cervantes"&&Co(he,j)?Eo([n.stucco.idx,n.painted.idx]):void 0,re=1.85;n.stucco.obox(he,j,Y[0],Y[1],O-N,.26,-.02,re),n.painted.obox(he,j,Y[0],Y[1],O-N+.02,.32,re,re+.06),n.painted.obox(he,j,Y[0],Y[1],O-N,.2,re+.06,re+.12),$==null||$();const ee=[B[0]+Y[0]*N+w[0]*S.front,B[1]+Y[1]*N+w[1]*S.front],te=[B[0]+Y[0]*O+w[0]*S.front,B[1]+Y[1]*O+w[1]*S.front];u.push({p:ee,q:te,n:[-w[0],-w[1]],top:re+.1})}G=null};for(let K=0;K<L;K+=b){const N=K+b/2,O=B[0]+Y[0]*N+w[0]*(S.hw+.06),V=B[1]+Y[1]*N+w[1]*(S.hw+.06);let he=!pe(O,V)&&!ge(O,V);for(const Qe of Mt)Qe!==S&&Qt(Qe,O,V).d<Qe.hw+.1&&(he=!1);for(const Qe of st)ht(Qe,O,V,.05)&&(he=!1);O>ze.x0&&O<ze.x1&&V>ze.z0&&V<ze.z1&&(he=!1);const j=S.id==="pool-link"||S.id==="elena-north"&&N<tn+8.8,$=S.id==="cervantes"&&ue>0&&Math.abs(Ue(i,O,V)[0])<.72,re=S===nn||S===Jo&&(H>0||N>29.6||N<(ue>0?18.6:10)),ee=S.id==="cervantes"&&ue<0&&Q(O,V);($||j||re||ee)&&(he=!1);const te=S.id==="cervantes"&&Co(O,V);he&&!te&&R===null&&(R=K),(!he||te)&&C(K);const ie=B[0]+Y[0]*N+w[0]*(S.front+.15),ye=B[1]+Y[1]*N+w[1]*(S.front+.15);let we=!pe(ie,ye)&&!ge(ie,ye)&&!jo(ie,ye,.3);for(const Qe of Mt)Qe!==S&&Qt(Qe,ie,ye).d<Qe.front+.05&&(we=!1);Math.hypot(ie+145.08,ye-52.69)<3.3&&(we=!1),(re||ee||j||S.id==="elena-north"&&ue>0&&N>33||S.id==="cervantes"&&ue>0&&I+N>12.5)&&(we=!1),we&&G===null&&(G=K),we||_(K);const P=(S.hw+.15+S.front)/2,F=B[0]+Y[0]*N+w[0]*P,ve=B[1]+Y[1]*N+w[1]*P,[de,Te]=Ue(Ze,F,ve);!(de>-.8&&de<4.2&&Te<-.7&&Te>-3)&&he&&!pe(F,ve)&&!jo(F,ve,.1)&&Math.round(N/b)%2===0&&c.push({x:F,z:ve,nx:w[0],nz:w[1],width:S.front-S.hw-.2,lane:S.id,s:I+N})}C(L),_(L)}I+=L}}n.painted.obox((ze.x0+ze.x1)/2,ze.z1+.1,1,0,ze.x1-ze.x0,.2,0,.5);const ne=(S,I,H=!0,B="")=>{if(!S.vertexCount)return;const q=new _e(S.build(),I);q.castShadow=H,q.receiveShadow=!0,q.name=B,e.add(q)};ne(a,ln(),!0,"eva-whitewash"),ne(n.stucco,o.stucco,!0,"stucco"),ne(n.painted,o.painted,!0,"painted"),ne(n.glass,o.glass,!1,"glass"),ne(n.timber,o.timber,!0,"timber"),ne(n.timberDark,o.timberDark,!0,"timberDark"),ne(n.ironG,o.ironGreen,!0,"ironG"),ne(n.ironB,o.ironBlack,!0,"ironB"),ne(n.terra,o.terracotta,!0,"terra"),ne(n.eaveClay,o.pot,!0,"eave-course"),ne(n.roof,o.roof,!0,"roof"),ne(n.soffit,o.painted,!1,"soffit"),ne(n.lantern,o.lanternPane,!1,"lantern"),ne(n.pane,o.lanternPane,!1,"lantern-panes");{const S=new Do(.032,12,8);for(const I of r){const H=new _e(S,o.bulb);H.position.set(I.x,I.y,I.z),H.scale.set(1,1.35,1),e.add(H)}}if(m0.length){const S=new _e(r0(m0),o.ironBlack);S.castShadow=!0,S.receiveShadow=!0,S.name="lantern-iron",e.add(S)}if(D0.length){const S=new _e(r0(D0),o.terracotta);S.castShadow=!0,S.receiveShadow=!0,S.name="tile-mouths",e.add(S)}ne(t,o.junctionStone,!0,"elena-inserts"),ne(n.ceramic,o.ceramicBlue,!1,"ceramic"),ne(n.awning,o.awning,!0,"awnings"),ne(n.shutterG,o.timberGreen,!0,"shutters-green"),ne(n.coir,o.coir,!1,"doormats"),ne(n.hose,o.hose,!0,"hose"),ne(n.rubber,o.rubber,!1,"rubber");for(const[S,I]of x.entries()){const H=new _e(I,S<2?o.painted:o.stucco);H.castShadow=!0,H.receiveShadow=!0,e.add(H)}{const[S,I]=ae(Le,dt/2,0),[H,B]=ae(He,rt/2,0),q=Y=>Math.min(Math.hypot(Y[0]-S,Y[1]-I),Math.hypot(Y[0]-H,Y[1]-B)),L=to.slice().sort((Y,ue)=>q(Y)-q(ue)).slice(0,24);Se.uStains.value.forEach((Y,ue)=>L[ue]?Y.set(L[ue][0],L[ue][1],L[ue][2],L[ue][3]):Y.set(0,0,0,0))}return{group:e,masses:v,lanterns:s,climbers:u,beds:c,signs:l,bulbs:r}}function Ys(){return{stucco:S1(),stuccoWarm:S1(new xe(1,.97,.92),"stuccoWarm"),painted:rs(),glass:fs(),timber:B0(new xe(.3,.15,.07),"timber"),timberDark:B0(new xe(.16,.085,.045),"timberDark"),timberBench:B0(new xe(.11,.07,.045),"timberBench"),ironGreen:Lo(new xe(.035,.085,.055),"ironGreen"),ironBlack:Lo(new xe(.018,.018,.02),"ironBlack"),terracotta:cs(),rubber:ls(),roof:us(),leaves:xo("leaves",.72),bracts:xo("bracts",.6),fronds:xo("fronds",.5),bark:M1(),palmBark:M1(new xe(.24,.19,.13),"palmbark"),pot:ds(),ceramicBlue:so(null,new xe(.55,.62,.78),"ceramicBlue"),ceramicWhite:so(null,new xe(.8,.8,.76),"ceramicWhite"),coping:ps(),steel:gs(),water:ws(),poolTile:xs(),awning:hs(),lantern:k1(7),lanternPane:bs(),bulb:k1(55),foliageCore:ms(),brass:vs(),lawnLime:We({key:"elena-rim",surface:`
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
}`}),junctionStone:We({key:"elena-aggregate",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise(wp*410.);
  float stone = smoothstep(.20,.66,vnoise(wp*295.));
  s.albedo = mix(vec3(.138,.127,.11),vec3(.66,.64,.58),stone)*(.82+.40*grit);
  s.rough=.94;
  s.height=.001*(grit+stone);
  return s;
}`}),lawn:We({key:"elena-turf",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise2(wp.xz * 138.);
  float dry = smoothstep(0.36,0.77,fbm2(wp.xz*1.24)+0.15*(grain-0.52));
  s.albedo = mix(vec3(0.095,0.175,0.042),vec3(0.30,0.235,0.087),dry)*(0.68+0.58*grain);
  s.rough=0.94;
  s.height=grain*0.003;
  return s;
}`}),cushion:l0(new xe(.72,.68,.6),"cushion"),lounger:l0(new xe(.75,.74,.72),"loungerframe"),lifeRing:l0(new xe(.75,.12,.06),"lifering"),lifeRingWhite:l0(new xe(.8,.8,.78),"liferingw"),soil:l0(new xe(.12,.08,.05),"soil"),timberGreen:B0(new xe(.035,.11,.06),"timberGreen"),coir:ys(),hose:l0(new xe(.03,.22,.06),"hose"),soilMound:Ss()}}function L1(o,t,e,a){const n=new Ge,r=new Ge,s=new Ge;s.horizontal(t,ts);const u=t.map(([i,l],f)=>{const[h,v]=t[(f+t.length-1)%t.length],[p,d]=t[(f+1)%t.length],m=Math.hypot(d-v,p-h);return(g,M)=>[i+(d-v)*g/m,M,l-(p-h)*g/m]});let c=0;for(let i=0;i<t.length;i++){const l=(i+1)%t.length,f=u[i],h=u[l],v=c+Math.hypot(t[i][0]-t[l][0],t[i][1]-t[l][1]);r.quadUV(f(0,-.4),h(0,-.4),h(0,0),f(0,0),[c,-.4],[v,-.4],[v,0],[c,0]);const p=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let d=1;d<p.length;d++){const m=p[d-1],g=p[d];n.quadUV(f(...m),h(...m),h(...g),f(...g),[c,0],[v,0],[v,.03],[c,.03])}c=v}for(const[i,l,f]of[[r,e.poolTile,"mosaic"],[n,e.coping,"coping"],[s,e.water,"water"]]){const h=new _e(i.build(),l);h.name=a+"-"+f,h.receiveShadow=!0,h.castShadow=f==="coping",o.add(h)}}function Xs(o){const t=new Bt;t.name="pool-gardens";const e=[];L1(t,Qo,o,"north"),L1(t,Ko,o,"middle");const a=[],n=(g,M=.022)=>{const y=new Ln(g.map(k=>new J(...k)));a.push(new Fn(y,g.length*7,M,10,!1))},r=(g,M)=>{a.push(new Tt(.055,.07,.028,16).translate(g,.014,M))};function s(g,M,y){const[k,z]=y,x=M[0]-g[0],T=M[1]-g[1],E=Math.hypot(x,T);for(const se of[-1,1]){const[W,U]=se<0?g:M,Z=k+x*se/2,ce=z+T*se/2;r(W,U),n([[W,0,U],[W,.59,U],[(W+Z)/2,.79,(U+ce)/2],[Z,.56,ce],[Z,-.96,ce]]),e.push({x:W,z:U,r:.09})}for(const se of[-.12,-.44,-.76])a.push(new E0(E,.028,.1).rotateY(-Math.atan2(T,x)).translate(k,se,z))}s([-178.11,23.3],[-177.61,23.28],[-177.88,22.37]),s([-172.45,17.46],[-172,17.43],[-172.72,16.35]),s([-134.86,92.71],[-134.94,92.21],[-134.17,92.55]);for(const[g,M,y,k]of[[-179.26,17.59,.44,.898],[-125.17,87.38,.25,.968]])for(const z of[-.35,.35]){const x=(E,se)=>[g+E*y-z*k,se,M+E*k+z*y],T=x(-.35,0);r(T[0],T[2]),n([T,x(-.35,.68),x(-.21,.86),x(.12,.8),x(.95,.39),x(1.11,.21),x(1.11,-.74)]),e.push({x:T[0],z:T[2],r:.08})}for(const g of[90.21,90.59])r(-121.7,g),n([[-121.7,0,g],[-121.7,1.8,g],[-121.7-.03,1.99,g],[-121.7-.19,2.13,g],[-121.7-.33,2.13,g],[-121.7-.36,2.09,g]],.024),a.push(new Tt(.031,.068,.046,20).translate(-121.7-.36,2.07,g)),a.push(new Tt(.027,.03,.07,16).rotateZ(Math.PI/2).translate(-121.7-.041,1.04,g)),e.push({x:-121.7,z:g,r:.07});const u=new Ge;u.box(-136.69,0,92.81,-136.31,.006,93.19);const c=new Tt(.14,.14,.008,48).translate(-135.1,.004,93.7),i=new _e(r0([u.build(),c]),o.coping);i.receiveShadow=!0,t.add(i);const l=new Tt(.15,.15,.006,48).translate(-136.5,.009,93),f=new Tt(.012,.012,.003,12).translate(-135.02,.009,93.7),h=new _e(r0([l,f]),o.ironBlack);h.receiveShadow=!0,t.add(h);for(const g of[.054,.079,.104,.129])a.push(new N0(g,.004,6,48).rotateX(Math.PI/2).translate(-136.5,.013,93));for(let g=0;g<4;g++)a.push(new E0(.27,.005,.008).rotateY(g*Math.PI/4).translate(-136.5,.014,93));a.push(new Tt(.042,.042,.01,24).translate(-136.5,.015,93));const v=[],p=[];for(const[g,M]of[[-181.36,16],[-170.94,16.86],[-178.35,24.68],[-121.37,89.15],[-135.77,95.35]]){const y=Math.atan2((M>80?-128.57:-176.66)-g,(M>80?91.95:20.09)-M);r(g,M),a.push(new Tt(.025,.031,1.23,12).translate(g,.615,M));const k=z=>z.translate(0,0,.104).rotateY(y).translate(g,.92,M);a.push(new E0(.042,.04,.21).rotateY(y).translate(g+.08*Math.sin(y),1.135,M+.08*Math.cos(y))),v.push(k(new N0(.287,.064,14,56)));for(let z=0;z<4;z++)p.push(k(new N0(.287,.066,14,6,.32).rotateZ(z*Math.PI/2-.16))),p.push(k(new N0(.351,.006,6,16,Math.PI/2).rotateZ(z*Math.PI/2)));e.push({x:g,z:M,r:.13})}for(const[g,M]of[[a,o.steel],[v,o.lifeRing],[p,o.lifeRingWhite]]){const y=new _e(r0(g),M);y.castShadow=y.receiveShadow=!0,t.add(y)}const d=new Ge,m=new Ge;d.box(-.55,0,-.45,.55,.51,.45),d.box(-.575,.51,-.475,.575,.57,.475);for(const g of[-1,1]){const M=g*.265;m.box(M-.235,.048,.45,M+.235,.477,.454);for(let y=0;y<10;y++)d.box(M-.228,.062+.04*y,.454,M+.228,.09+.04*y,.472);m.box(M-.02,.38,.471,M+.02,.42,.485)}for(const[g,M]of[[d,o.painted],[m,o.ironBlack]]){const y=new _e(g.build(),M);y.position.set(-171.28,0,19.6),y.rotation.y=40.1*Math.PI/180,y.castShadow=y.receiveShadow=!0,t.add(y)}return e.push({x:-171.28,z:19.6,r:.72}),{group:t,obstacles:e}}function Ks(o,t){const a=Math.max(96,Math.round(512/t*.22)),n=document.createElement("canvas");n.width=512,n.height=a;const r=n.getContext("2d");r.fillStyle="#e9e6dc",r.fillRect(0,0,512,a);const s=Math.max(1,Math.round(t/.15));r.strokeStyle="rgba(120,120,110,0.55)",r.lineWidth=2;for(let c=1;c<s;c++)r.beginPath(),r.moveTo(c/s*512,0),r.lineTo(c/s*512,a),r.stroke();if(r.strokeStyle="#1d3f8f",r.lineWidth=a*.06,r.strokeRect(a*.07,a*.07,512-a*.14,a-a*.14),r.fillStyle="#1d3f8f",r.font="600 "+Math.round(a*.5)+"px Georgia, 'Times New Roman', serif",r.textAlign="center",r.textBaseline="middle",r.fillText(o,512/2,a*.54,512*.86),o==="CALLE ELENA 18 36"){r.clearRect(0,0,512,a);let c=0;for(const i of o.split(" ")){const l=i.length*34;r.fillStyle="#14181e",r.fillRect(c,15,l,66),r.fillStyle="#faf9ed",r.font="bold 44px Georgia, serif",r.fillText(i,c+l/2,50,l-6),c+=l+12}}if(o==="CALLE DE ELENA"||o==="CALLE MIGUEL 1 19"){const c=o.includes("MIGUEL"),i=512/o.length;r.clearRect(0,0,512,a),r.font="bold "+Math.round(a*.81)+"px Georgia, serif",[...o].forEach((l,f)=>{l!==" "&&(r.fillStyle=c?"#181923":"#fffced",r.fillRect(f*i+1,0,i-2,a),r.fillStyle=c?"#fffced":"#171827",r.fillText(l,(f+.5)*i,a*.54,i-5))})}const u=new $o(n);return u.colorSpace=V1,u.anisotropy=4,u}function X0(o,t=18){return new $1(o.map(([e,a])=>new tt(e,a)),t)}function Zs(o,t){const e=new Bt;e.name="props";const a=[],n=[];for(const l of t.signs){const f=l.text.length<=3?.18:.22,h=new Y1(l.w,f),v=so(Ks(l.text,l.w),new xe(.8,.8,.76),"sign-"+l.text.replace(/\s/g,"")),p=new _e(h,v);p.position.set(l.x+l.nx*.012,l.y,l.z+l.nz*.012),p.lookAt(l.x+l.nx,l.y,l.z+l.nz),e.add(p)}const r=X0([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),s=X0([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),u=X0([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),c=X0([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),i=(l,f,h,v,p="none",d=!1)=>{const m=new _e(d?u:v?r:s,d?o.ceramicBlue:o.pot);m.position.set(l,f+.03,h);const g=new _e(c,o.pot);g.position.set(l,f,h),g.scale.setScalar(v?1:.7),g.receiveShadow=!0,e.add(g),m.rotation.y=l*3.1,m.castShadow=!0,m.receiveShadow=!0,e.add(m);const M=v?.5:d?.55:.31;a.push({x:l,y:f+M+(v?.45:.26),z:h,r:v?.48:.28,n:v?520:180,flower:p}),n.push({x:l,z:h,r:v?.38:.25})};for(const l of[-1,1]){const[f,h]=ae(Le,8.25,l);i(f,De,h,!0)}for(const[l,f]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[h,v]=ae(Le,l,f);i(h,De,v,!1);for(let p=0;p<3;p++){const[d,m]=ae(Le,l+.24*p,f);a.push({x:d,y:De+.81+p*.23+(f>0?.12:0),z:m,r:.34+.03*p,n:235})}}for(const[l,f,h]of[[1.78,-Ne+.35,!0],[1.68,Ne-.35,!0],[5.6,-Ne+.3,!1]]){const[v,p]=ae(He,l,f);i(v,Ce,p,h,"none",!h)}for(const l of[-1,1]){const[f,h]=ae(Be,vt-1.72,l*.86);i(f,Ce,h,!1,"red")}for(const[l,f]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])i(l,0,f,!1,"red");{const l=new Ge,[f,h]=ae(He,5.75,Ne-.28),v=He.ax,p=He.az;for(let m=-2;m<=2;m++)l.obox(f+He.cx*m*.082,h+He.cz*m*.082,v,p,1.5,.074,.42,.46);for(const m of[.55,.67,.79])l.obox(f+He.cx*.17,h+He.cz*.17,v,p,1.5,.045,m,m+.105);for(const m of[-.65,.65])l.obox(f+v*m,h+p*m,v,p,.06,.4,0,.42),l.obox(f+v*m+He.cx*.17,h+p*m+He.cz*.17,v,p,.05,.05,.42,.9);const d=new _e(l.build().translate(0,Ce,0),o.timberBench);d.castShadow=!0,d.receiveShadow=!0,e.add(d),n.push({x:f+v*.5,z:h+p*.5,r:.35},{x:f-v*.5,z:h-p*.5,r:.35})}return{group:e,balls:a,obstacles:n}}const Qs=`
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
}`,Js=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function er(o){const t=new Bt;t.name="motes";const e=[];for(const n of o){const r=new Float32Array(n.n*3),s=new Float32Array(n.n*4);for(let p=0;p<n.n;p++)s[p*4]=Math.random(),s[p*4+1]=Math.random(),s[p*4+2]=Math.random(),s[p*4+3]=Math.random();const u=new Gt;u.setAttribute("position",new r1(r,3)),u.setAttribute("aSeed",new r1(s,4));const c=n.a1-n.a0,i=n.c1-n.c0,l=new Ho({vertexShader:Qs,fragmentShader:Js,uniforms:{uTime:Se.uTime,uSunColor:Se.uSunColor,tShadow:{value:null},uShadowMat:{value:new Et},uBoxMin:{value:new J(0,n.y0,0)},uBoxSize:{value:new J(c,n.y1-n.y0,i)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:Nn,depthWrite:!1,transparent:!0}),f=new jn(u,l);f.frustumCulled=!1;const[h,v]=ae(n.f,n.a0,n.c0);f.matrixAutoUpdate=!1,f.matrix.makeBasis(new J(n.f.ax,0,n.f.az),new J(0,1,0),new J(n.f.cx,0,n.f.cz)),f.matrix.setPosition(h,0,v),f.renderOrder=20,t.add(f),e.push(l)}return{group:t,bind:(n,r)=>{const s=n.shadow.map;for(const u of e)u.uniforms.tShadow.value=s?s.texture:null,u.uniforms.uShadowMat.value.copy(n.shadow.matrix),u.uniforms.uPx.value=r,u.uniforms.uBias.value=Math.abs(n.shadow.bias)*1.5+3e-4,u.visible=!!s}}}const e0=[];async function tr(o,t,e){const a=new Bt;a.name="world";const n=Ys(),r=()=>new Promise(A=>setTimeout(A,0));t(.05,"Laying the terracotta");const s=()=>new Dt,u=A=>({value:new Dt(A.ox,A.oz,A.ax,A.az)}),c={uEva:u(Lt),uSouth:u(yt),uGateway:{value:new Dt(Xe.ox,Xe.oz,Xe.ax,Xe.az)},uLaneA:{value:Array.from({length:16},s)},uLaneB:{value:Array.from({length:16},s)},uRectA:{value:Array.from({length:8},s)},uRectB:{value:Array.from({length:8},s)},uRectC:{value:Array.from({length:8},s)},uMatA:{value:Array.from({length:4},s)},uDeck:{value:new Dt(ze.x0,ze.x1,ze.z0,ze.z1)}};let i=0;for(const A of Mt){let Q=0;for(let pe=0;pe+1<A.pts.length&&i<c.uLaneA.value.length;pe++){const ge=A.pts[pe],ne=A.pts[pe+1];c.uLaneA.value[i].set(ge[0],ge[1],ne[0],ne[1]),c.uLaneB.value[i].set(A.hw,A.front,Q,A.kind),Q+=Math.hypot(ne[0]-ge[0],ne[1]-ge[1]),i++}}st.forEach((A,Q)=>{c.uRectA.value[Q].set(A.f.ox,A.f.oz,A.f.ax,A.f.az),c.uRectB.value[Q].set(A.a0,A.a1,A.c0,A.c1),c.uRectC.value[Q].set(A.kind,A.y,0,0)}),e0.length=0;{const{along:A,across:Q}=mt.pebbleMat,[pe,ge]=ae(Le,(A[0]+A[1])/2,(Q[0]+Q[1])/2);e0.push([pe,ge,(A[1]-A[0])/2,Math.atan2(Le.az,Le.ax)]);const[ne,S]=ae(Be,4.85,0);e0.push([ne,S,.76,Math.atan2(Be.az,Be.ax)]);const[I,H]=ae(He,4.9,0);e0.push([I,H,.8,Math.atan2(He.az,He.ax)])}e0.forEach((A,Q)=>c.uMatA.value[Q].set(A[0],A[1],A[2],A[3]));const l=is(c),f=new _e(new Y1(170,170).rotateX(-Math.PI/2),l);f.position.set(-160,0,50),f.receiveShadow=!0,f.name="ground",a.add(f);{const A=new Gt,Q=[[1,dt,-Ae,.12],[mt.level.rampLength,dt,.12,Ae],[dt,$e.a1,-$e.hw,$e.hw],[at.a0,at.a1+.3,-1.7,at.hw]],pe=[],ge=[];for(const[I,H,B,q]of Q){const L=pe.length/3;for(const[Y,ue]of[[I,B],[H,B],[H,q],[I,q]]){const[w,b]=ae(Le,Y,ue);pe.push(w,De,b)}ge.push(L,L+2,L+1,L,L+3,L+2)}if(A.setAttribute("position",new Oe(pe,3)),A.setAttribute("normal",new Oe(pe.map((I,H)=>H%3===1?1:0),3)),A.setAttribute("uv",new Oe(new Array(pe.length/3*2).fill(0),2)),A.setIndex(ge),A.computeVertexNormals(),A.getAttribute("normal").getY(0)<0){for(let I=0;I<ge.length;I+=3)[ge[I+1],ge[I+2]]=[ge[I+2],ge[I+1]];A.setIndex(ge),A.computeVertexNormals()}const S=new _e(A,l);S.receiveShadow=!0,a.add(S)}await r();const h=new Ge,v=(A,Q,pe,ge,ne,S,I=S)=>{const H=(B,q,L)=>{const[Y,ue]=ae(A,B,q);return[Y,L,ue]};h.quad(H(Q,ge,S),H(Q,ne,S),H(pe,ne,I),H(pe,ge,I))},p=-1.075;v(Ze,0,it,p,.02,0,Ce);const[d,m]=ae(Ze,0,p),[g,M]=ae(Ze,it,p),y=[-Ze.cx,0,-Ze.cz];h.tri(h.vertex([d,0,m],y,0,0),h.vertex([g,Ce,M],y,it,Ce),h.vertex([g,0,M],y,it,0)),Zt.forEach((A,Q)=>v(Ze,A,Zt[Q+1]??it,.02,.77,Ce*(Q+1)/Zt.length)),a.add(zs(n,l)),v(Ze,it,Q1,-1.12,1.12,Ce);const k=(A,Q=!1)=>{const pe=I=>Ue(Ze,...ae(He,I,A))[1],ge=Q?rt:(-1.12-pe(0))/(pe(1)-pe(0)),[ne,S]=ae(He,ge,A);return[ne,Ce+(Q?.001:0),S]};h.quad(k(-Ne),k(Ne),k(Ne,!0),k(-Ne,!0)),v(Lt,0,Ie.end,-.64,Ie.across[0],0,.5),Ie.risers.forEach((A,Q)=>v(Lt,A,Ie.risers[Q+1]??Ie.end,Ie.across[0],Ie.across[1],.5*(Q+1)/Ie.risers.length));const z=Mt.find(A=>A.id==="miguel-inner");for(let A=1;A<z.pts.length;A++){const[Q,pe]=z.pts[A-1],[ge,ne]=z.pts[A],S=et([Q,pe],[ge-Q,ne-pe]);v(S,-.07,Math.hypot(ge-Q,ne-pe)+.07,-1.15,1.15,Ce+5e-4*A)}const x=(A,Q)=>{const[pe,ge]=ae(Be,-.35,A);if(Q)return[pe,Ce+.002,ge];const S=(-1.5-Ue(ot,pe,ge)[1])/(Be.ax*ot.cx+Be.az*ot.cz);return[pe+Be.ax*S,Ce,ge+Be.az*S]};h.quad(x(-1.27,!0),x(1.27,!0),x(1.27,!1),x(-1.27,!1)),on.draw(h);const T=new _e(h.build(),l);T.receiveShadow=!0,T.name="cervantes-upper-lane",a.add(T),t(.2,"Raising the walls");const E=$s(n);E.signs.push(...na),a.add(E.group),a.add(Cs(n,e.foliageDensity)),await r(),t(.45,"Filling the pools");const se=Xs(n);a.add(se.group);const W=Zs(n,E);a.add(W.group),await r();const U=[...se.obstacles,...W.obstacles],Z=(A,Q)=>{const[pe,ge]=Ue(Le,A,Q);if(pe>=$e.a1-.34&&pe<=at.a1&&Math.abs(ge)<at.hw)return!1;const ne=pe>dt-.55?1.15:Ae;let S=pe>=-1.38&&pe<$e.a1-.34&&Math.abs(ge)<ne-.22;if(Go(pe,ge,.22)&&(S=!0),pe>=0&&pe<$e.a1&&Math.abs(ge)<Ae&&!S)return!1;for(const G of Mt){const C=Qt(G,A,Q);C.d<=G.hw-.05&&C.s>=G.walk[0]&&C.s<=G.walk[1]&&(S=!0)}if(!S)for(const G of st)ht(G,A,Q,-.22)&&(S=!0);!S&&A>ze.x0+.25&&A<ze.x1&&Q>ze.z0+.25&&Q<ze.z1-.25&&(S=!0),!S&&A>-137.65&&A<-119.7&&Q>85.8&&Q<99.3&&(S=qo(A,Q)||A>-137.58+Math.max(0,Q-89.43)*.45&&A<-121&&Q>86.3&&Q<98);const[I,H]=Ue(L0,A,Q);I>=-.56&&I<o0-.22&&Math.abs(H)<.31&&(S=!0);const[B,q]=Ue(Lt,A,Q);if(B>=0&&B<Ie.end&&(q<-.6||q>Ie.across[1])&&Math.abs(q)<1.4||B>2.4&&B<3.7&&Math.abs(q)>.61&&Math.abs(q)<1.4||(S=Jn(A,Q)??S,Ua(A,Q)||!S&&!ja(A,Q))||Q>89&&Q<101&&A<-134&&A>-140&&(Ut(A,Q,No)||Kn(A,Q,No)<.22))return!1;const[L,Y]=Ue(Be,A,Q);if(L>vt-1.39&&L<vt-.78&&Math.abs(Y)>.8&&Math.abs(Y)<1.8||L>-.78&&L<.1&&Math.abs(Y)>.63&&Math.abs(Y)<1.9)return!1;const[ue,w]=Ue(Xe,A,Q);if(ue>-1&&ue<.4&&Math.abs(w)>.51&&Math.abs(w)<3.9)return!1;const[b,R]=Ue(He,A,Q);if(Math.abs(b-rt+.15)<.36&&Math.abs(R)>.9&&Math.abs(R)<Ne+.3||b>bt-.48&&b<bt+.15&&Math.abs(R)>1.14&&Math.abs(R)<1.94||Ka(A,Q,.38)||Xa(A,Q,.38))return!1;for(const G of U)if(Math.hypot(A-G.x,Q-G.z)<G.r+.2)return!1;return!0};t(.6,"Training the bougainvillea");const ce=Ls(n,E,e.foliageDensity,(A,Q,pe)=>jo(A,Q,pe),W.balls);a.add(ce.group);for(const A of ce.obstacles)U.push(A);await r();const oe=[];for(const A of E.lanterns.filter(Q=>Q.hanging)){const Q=new Wn(16761993,1.3,6.5,2);Q.position.set(A.x,A.y-.9,A.z),Q.castShadow=!1,a.add(Q),oe.push(Q)}const le=[];{const[A,Q]=ae(Le,dt/2,0);le.push([A,Q,Le.ax,Le.az,dt/2,Ae,q0,2.4]);const[pe,ge]=ae(He,(rt+bt)/2,0),[ne,S]=ae(Be,vt/2,0);le.push([ne,S,Be.ax,Be.az,vt/2,1.27,Pt,1.5]),le.push([pe,ge,He.ax,He.az,(rt-bt)/2,Ne,Pt,2.2])}le.forEach((A,Q)=>{Se.uCoverA.value[Q].set(A[0],A[1],A[2],A[3]),Se.uCoverB.value[Q].set(A[4],A[5],A[6],A[7])});const fe=le.map(A=>({cx:A[0],cz:A[1],ax:A[2],az:A[3],halfLen:A[4]+1.2,halfWidth:A[5]+.2,height:A[6]+.2,density:.2}));{const A=$e.a0,Q=at.a1,[pe,ge]=ae(Le,(A+Q)/2,0);fe.push({cx:pe,cz:ge,ax:Le.ax,az:Le.az,halfLen:(Q-A)/2,halfWidth:$e.hw+.2,height:3.6,density:.18})}const me=(A,Q)=>{for(const pe of le){const ge=A-pe[0],ne=Q-pe[1],S=ge*pe[2]+ne*pe[3],I=-ge*pe[3]+ne*pe[2];if(Math.abs(S)<pe[4]&&Math.abs(I)<pe[5]+.1)return Math.min(1,(pe[4]-Math.abs(S))/2)}return 0},be=(A,Q)=>{for(const ne of e0){const S=A-ne[0],I=Q-ne[1],H=Math.cos(ne[3]),B=Math.sin(ne[3]);if(Math.abs(H*S+B*I)<ne[2]&&Math.abs(-B*S+H*I)<(ne===e0[0]?.6:ne[2]*.86))return"pebble"}const[pe,ge]=Ue(Le,A,Q);if(Go(pe,ge)&&Math.abs(ge)>Ae)return"tile";if(pe>0&&pe<1.65&&ge>.12&&ge<Ae)return"rubber";for(const ne of st)if(ht(ne,A,Q)&&ne.kind===2)return"glaze";if(qo(A,Q)||Q>85&&A>-139)return"deck";for(const ne of Mt)if(Qt(ne,A,Q).d<ne.hw&&ne.kind===2)return"glaze";return"tile"},Me=er([{f:Le,a0:.2,a1:dt,c0:-Ae+.05,c1:Ae-.05,y0:De+.1,y1:q0-.1,n:1400},{f:Le,a0:dt,a1:at.a1,c0:-1.7,c1:at.hw,y0:De+.1,y1:3.3,n:1600}]);a.add(Me.group),o.add(a),t(1,"Ready");const Pe=[...ce.emitters,{x:_o[0],z:_o[1],kind:"pool"},{x:Io[0],z:Io[1],kind:"pool"}];return{group:a,mats:n,arch:E,walkable:Z,groundY:an,surfaceAt:be,coverAt:me,airs:fe,lights:oe,emitters:Pe,motes:Me}}class or{constructor(t){X(this,"x",0);X(this,"z",0);X(this,"yaw",0);X(this,"pitch",0);X(this,"eye",1.62);X(this,"y",0);X(this,"vx",0);X(this,"vz",0);X(this,"phase",0);X(this,"crouchT",0);X(this,"yawVel",0);X(this,"dip",0);X(this,"lastGround",0);X(this,"onStep",null);X(this,"speed",0);this.env=t}teleport(t,e,a,n,r){this.x=t,this.z=e,this.yaw=a*Math.PI/180,this.pitch=n*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(t,e),this.y=r!==void 0?r-this.eye:this.lastGround}update(t,e,a){var y;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(t,.001)*.15;const n=e.crouch?1:0;this.crouchT+=(n-this.crouchT)*Math.min(1,t*8);const r=e.crouch?.75:e.run?2.7:1.4,s=Math.sin(this.yaw),u=-Math.cos(this.yaw),c=Math.cos(this.yaw),i=Math.sin(this.yaw);let l=s*e.move.y+c*e.move.x,f=u*e.move.y+i*e.move.x;const h=Math.hypot(l,f);h>1&&(l/=h,f/=h);const v=l*r,p=f*r,d=h>.01?7:9;this.vx+=(v-this.vx)*Math.min(1,t*d),this.vz+=(p-this.vz)*Math.min(1,t*d);const m=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*t/.08));for(let k=0;k<m;k++){const z=this.vx*t/m,x=this.vz*t/m,T=this.x+z,E=this.z+x;this.env.walkable(T,E)?(this.x=T,this.z=E):this.env.walkable(T,this.z)?(this.x=T,this.vz*=.5):this.env.walkable(this.x,E)?(this.z=E,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}this.speed=Math.hypot(this.vx,this.vz);const g=this.env.groundY(this.x,this.z);Math.abs(g-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=g,this.y+=(g-this.y)*Math.min(1,t*10),this.dip*=Math.exp(-t*7);const M=this.phase;this.phase+=this.speed*t*(e.run?2.15:2.6),Math.floor(M/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((y=this.onStep)==null||y.call(this,this.speed))}apply(t,e,a){const n=this.eye-(this.eye-1.05)*this.crouchT,r=e,s=Math.min(1,this.speed/2.7),u=Math.abs(Math.sin(this.phase))*(.022+.03*s)*r*Math.min(1,this.speed/.6),c=Math.sin(this.phase)*.012*r*Math.min(1,this.speed/.6),i=Math.sin(a*1.6)*.004*r,l=Math.cos(this.yaw),f=Math.sin(this.yaw);t.position.set(this.x+l*c,this.y+n+u+i-this.dip*r,this.z+f*c),t.rotation.order="YXZ";const h=Un.clamp(-this.yawVel*.012,-.05,.05)*r+Math.sin(this.phase*.5)*.004*r*s;t.rotation.set(this.pitch+Math.sin(a*.9)*.002*r,-this.yaw,h)}}function F1(o,t,e=!1){const a=Math.floor(o.sampleRate*t),n=o.createBuffer(2,a,o.sampleRate);for(let r=0;r<2;r++){const s=n.getChannelData(r);let u=0,c=0,i=0;for(let l=0;l<a;l++){const f=Math.random()*2-1;e?(u=.99765*u+f*.099,c=.963*c+f*.2965,i=.57*i+f*1.0526,s[l]=(u+c+i+f*.1848)*.18):s[l]=f}}return n}function N1(o,t,e){const a=Math.floor(o.sampleRate*t),n=o.createBuffer(2,a,o.sampleRate);for(let r=0;r<2;r++){const s=n.getChannelData(r);for(let u=0;u<a;u++){const c=u/o.sampleRate;s[u]=(Math.random()*2-1)*Math.pow(1-c/t,3)*.5}for(const u of e){const c=Math.floor((u+r*.0031)*o.sampleRate);c<a&&(s[c]+=.6*(1-u/t))}}return n}class nr{constructor(t){X(this,"ctx",null);X(this,"master");X(this,"dry");X(this,"wetIn");X(this,"wetOut");X(this,"passageSend");X(this,"courtSend");X(this,"noise");X(this,"pink");X(this,"cicadas",[]);X(this,"pools");X(this,"poolGain");X(this,"poolPanner");X(this,"outside");X(this,"nextSong",0);X(this,"nextVoice",0);X(this,"birds");X(this,"whistle");X(this,"enabled",!0);this.pools=t.filter(e=>e.kind==="pool"),this.birds=t.filter(e=>e.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e,e.resume(),this.noise=F1(e,3),this.pink=F1(e,6,!0);const a=e.createBiquadFilter();a.type="highpass",a.frequency.value=36;const n=e.createDynamicsCompressor();n.threshold.value=-18,n.ratio.value=3,this.master=e.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,e.currentTime,.18),this.master.connect(a).connect(n).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.outside=e.createGain(),this.outside.connect(this.dry),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const r=e.createConvolver();r.buffer=N1(e,.75,[.009,.018,.027,.041,.055]);const s=e.createConvolver();s.buffer=N1(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(r).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(s).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(t){t&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=t,this.ctx&&this.master.gain.setTargetAtTime(t?.9:0,this.ctx.currentTime,.1)}loop(t,e=1){const a=this.ctx.createBufferSource();return a.buffer=t,a.loop=!0,a.playbackRate.value=e,a.loopStart=Math.random()*.5,a.start(0,Math.random()*t.duration),a}panner(t,e,a,n=3,r=1.2){const s=this.ctx.createPanner();return s.panningModel="HRTF",s.distanceModel="inverse",s.refDistance=n,s.rolloffFactor=r,s.positionX.value=t,s.positionY.value=e,s.positionZ.value=a,s}beds(){const t=this.ctx;{const n=this.loop(this.pink,1),r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.4;const s=t.createGain();s.gain.value=.016;const u=t.createOscillator();u.frequency.value=.07;const c=t.createGain();c.gain.value=.009,u.connect(c).connect(s.gain),u.start(),n.connect(r).connect(s).connect(this.outside)}for(const[n,r,s]of[[-214,8.3,.67],[-75,11.8,.84]]){const u=t.createBiquadFilter();u.type="lowpass",u.frequency.value=750,u.Q.value=-3;const c=t.createGain();c.gain.value=.037;const i=t.createOscillator();i.frequency.value=1/r;const l=t.createGain();l.gain.value=.022,i.connect(l).connect(c.gain);const f=t.createGain();f.gain.value=420,i.connect(f).connect(u.frequency),i.start(),this.loop(this.pink,s).connect(u).connect(c).connect(this.panner(n,0,250,85,.35)).connect(this.outside)}const e=this.birds,a=[];for(const n of e)a.every(r=>Math.hypot(r.x-n.x,r.z-n.z)>12)&&a.push(n);for(const n of a.slice(0,7)){const r=this.loop(this.noise,1),s=t.createBiquadFilter();s.type="bandpass",s.frequency.value=4200+Math.random()*2500,s.Q.value=6;const u=t.createGain();u.gain.value=0;const c=t.createOscillator();c.type="square",c.frequency.value=55+Math.random()*60;const i=t.createGain();i.gain.value=.5,c.connect(i).connect(u.gain),c.start();const l=t.createGain();l.gain.value=0;const f=this.panner(n.x,3.5,n.z,2.5,1.4);r.connect(s).connect(u).connect(l).connect(f),f.connect(this.dry),f.connect(this.wetIn),this.cicadas.push({g:l,p:f,x:n.x,z:n.z})}{const n=this.loop(this.noise,.5),r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=600,r.Q.value=3,this.poolGain=t.createGain(),this.poolGain.gain.value=0;const s=t.createOscillator();s.frequency.value=.6;const u=t.createGain();u.gain.value=300,s.connect(u).connect(r.frequency),s.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),n.connect(r).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=t.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=t.currentTime+.65}song(t,e){const a=this.ctx,n=this.nextVoice;this.nextVoice=1-n;const r=this.birds.filter(f=>{const h=Math.hypot(t-f.x,e-f.z);return h>5&&h<17}),s=r[Math.floor(Math.random()*r.length)]??this.birds[0];if(!s){this.nextSong=1/0;return}const u=this.panner(s.x,4.4,s.z,8,.65);u.connect(this.outside);const c=.91+Math.random()*.18;let i=a.currentTime+.04;const l=(f,h,v,p,d)=>{const m=a.createOscillator();m.setPeriodicWave(this.whistle);const g=f*(.9+Math.random()*.2);m.frequency.setValueAtTime(h*c,i),m.frequency.exponentialRampToValueAtTime(v*c,i+g*.32),m.frequency.exponentialRampToValueAtTime(p*c,i+g*.86),m.frequency.exponentialRampToValueAtTime(p*c*.92,i+g);const M=a.createGain();M.gain.setValueAtTime(0,i);const y=d*(2+Math.random()*.5);M.gain.linearRampToValueAtTime(y,i+.012),M.gain.exponentialRampToValueAtTime(y*.65,i+g*.62),M.gain.linearRampToValueAtTime(0,i+g),m.connect(M).connect(u),m.start(i),m.stop(i+g),i+=g+.008+Math.random()*.014};if(!n)l(.19,1740,2310,2100,.021),l(.1,2040,1790,1590,.016),i+=.08+Math.random()*.12,l(.13,1470,1690,2590,.019),Math.random()<.7&&l(.15,2610,2490,1780,.014);else{l(.095,2980,3550,2460,.012),i+=.1;const f=3+Math.floor(Math.random()*4);for(let h=0;h<f;h++){const v=3420-h*95;l(.062,v,v*1.15,v*.75,.012-h*.001)}}this.nextSong=i+2.2+Math.random()*4.8}step(t,e,a){if(!this.ctx||!this.enabled)return;const n=this.ctx,r=n.currentTime,s=n.createBufferSource();s.buffer=this.noise;const u=n.createBiquadFilter(),c=n.createBiquadFilter(),i=n.createGain(),l=(a?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);let f=.06;switch(t){case"glaze":u.type="bandpass",u.frequency.value=3200,u.Q.value=1.5,f=.09;break;case"pebble":u.type="bandpass",u.frequency.value=2200,u.Q.value=.6,f=.12;break;case"rubber":u.type="lowpass",u.frequency.value=320,u.Q.value=.7,f=.08;break;case"deck":u.type="bandpass",u.frequency.value=1500,u.Q.value=1,f=.05;break;default:u.type="bandpass",u.frequency.value=2400,u.Q.value=1.1,f=.06}if(c.type="peaking",c.frequency.value=350,c.gain.value=8,i.gain.setValueAtTime(0,r),i.gain.linearRampToValueAtTime(.32*l,r+.004),i.gain.exponentialRampToValueAtTime(.001,r+f),s.playbackRate.value=.94+Math.random()*.12,s.connect(u).connect(c).connect(i),i.connect(this.dry),i.connect(this.wetIn),s.start(r,Math.random()*2,f+.02),t==="pebble")for(let h=1;h<3;h++){const v=n.createBufferSource();v.buffer=this.noise;const p=n.createGain();p.gain.setValueAtTime(0,r+h*.025),p.gain.linearRampToValueAtTime(.12*l,r+h*.025+.003),p.gain.exponentialRampToValueAtTime(.001,r+h*.025+.04),v.connect(u),v.connect(p).connect(this.dry),v.start(r+h*.025,Math.random()*2,.05)}}update(t,e,a,n,r,s){if(!this.ctx)return;const u=this.ctx,c=u.listener,i=u.currentTime;c.positionX&&(c.positionX.setTargetAtTime(t,i,.05),c.positionY.setTargetAtTime(e,i,.05),c.positionZ.setTargetAtTime(a,i,.05),c.forwardX.setTargetAtTime(Math.sin(n),i,.05),c.forwardY.value=0,c.forwardZ.setTargetAtTime(-Math.cos(n),i,.05),c.upX.value=0,c.upY.value=1,c.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*r,i,.3),this.courtSend.gain.setTargetAtTime(.25*(1-r),i,.3),this.cicadas.forEach((h,v)=>{const p=Math.max(0,Math.sin(s*(.09+v*.013)+v*2.1));h.g.gain.setTargetAtTime(.019*p*p*(1-.6*r),i,.5)});let l=1/0,f;for(const h of this.pools){const v=Math.hypot(t-h.x,a-h.z);v<l&&(l=v,f=h)}f&&(this.poolPanner.positionX.value=f.x,this.poolPanner.positionZ.value=f.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-l/14),i,.4),this.outside.gain.setTargetAtTime(1-r*.59,i,.32),this.enabled&&i>=this.nextSong&&this.song(t,a)}}const ar={x0:-130,x1:34,z0:90,z1:245},K0=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"}],Fe=o=>document.getElementById(o);function M0(o,t){Fe("loader-bar").style.width=Math.round(o*100)+"%",Fe("loader-text").textContent=t}function Vo(o){const t=Fe("fatal");t.hidden=!1,t.innerHTML="<div><h2>The pilot cannot start</h2><p>"+o+"</p></div>",Fe("loader").hidden=!0}const sr=()=>new Promise(o=>requestAnimationFrame(()=>o()));function rr(o,t){if(ht(st[1],o,t)||ht(st[2],o,t))return"Calle Elena · covered walkway";if(ht(st[3],o,t))return"Calle Miguel · covered passage";if(o>-139&&o<-118&&t>85.2)return"Middle pool";if(o>ze.x0&&o<ze.x1&&t>ze.z0&&t<ze.z1)return"North pool";let e="",a=9;for(const n of Mt){const r=Qt(n,o,t).d;r<a&&(a=r,e=n.name)}return e}async function ir(){var we;const o=ca(),t=K0.find(P=>{var F;return P.id===((F=o.cam)==null?void 0:F.toUpperCase())}),e=t?K0[0]:Ao[0];t||_a();{const P=new URLSearchParams(location.search);P.get("el")&&(d0.el=Number(P.get("el"))),P.get("az")&&(d0.az=Number(P.get("az")))}S0&&document.body.classList.add("touch"),o.hud||document.body.classList.add("nohud");const a=Fe("view"),n=new g1(o.time?{time:o.time}:{});o.quality?n.value.quality=o.quality:S0&&!localStorage.getItem("villacana-pilot-settings-v2")&&(n.value.quality=g1.defaultQuality(!0)),(o.cam||!o.hud)&&(n.value.flashlight=!1);let r;try{r=new Da(a,()=>n.value)}catch(P){Vo("WebGL 2 is required. "+P.message);return}if(!r.caps.webgl2||!r.caps.halfFloat){Vo("This browser lacks WebGL 2 with half-float render targets.");return}r.debug=o.debug;const s=r.renderer,u=new Oo,c=new Vn(62,16/9,.05,400);u.add(c),M0(.05,"Lighting the sky");const i=new Ia(s);u.add(i.dome);const l=new Bn(16777215,1);l.castShadow=!0,u.add(l,l.target),r.sun=l;const f=new On(16773596,0,22,.42,.55,1.6);f.position.set(.12,-.18,0),f.target.position.set(0,-.3,-4),c.add(f,f.target);let h=e.shafts??1;r.viewEV=e.ev??0;let v=d1(n.value.time);const p=()=>{v=d1(n.value.time),l.color.copy(v.colour),l.intensity=Se.uSunIntensity.value,r.sunColor.copy(v.colour).multiplyScalar(Se.uSunIntensity.value/7),r.shaftGain=(n.value.time==="golden"?3.45:1)*h,r.flare=n.value.time==="midday"?.5:1,La(l,v.dir,a0[n.value.quality].shadowSize,t&&ar),s.shadowMap.needsUpdate=!0,i.refreshEnvironment(u);const P=Math.max(.1,Math.sin(v.sun.elevation*Math.PI/180)),F=Se.uSunIntensity.value*Math.pow(P,.6)*.42*(1+.9*Se.uSkyWarm.value);Se.uGroundBounce.value.setRGB(v.colour.r*.4*F,v.colour.g*.26*F,v.colour.b*.17*F)},d=a0[n.value.quality];r.setQuality(d);const m=()=>Math.min(window.devicePixelRatio||1,2),g=()=>o.w&&o.h?[o.w,o.h]:[window.innerWidth,window.innerHeight],M=()=>{const[P,F]=g();r.fit(P,F,o.w?1:m()),c.aspect=P/F,c.fov=P<F?78:62,c.updateProjectionMatrix()};M(),p(),M0(.15,t?"Building the Paseo":"Building Calle Elena"),await sr();const y=t?null:Ha().catch(P=>(console.warn("Miguel banana unavailable",P),null)),k=t?await(await wn(async()=>{const{buildCoast:P}=await import("./index-Bw5zjgAS.js");return{buildCoast:P}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildCoast(u):await tr(u,(P,F)=>M0(.15+.7*P,F),d),z=await y;z&&((we=k.group.getObjectByName("W1"))==null||we.add(z)),r.setAirBoxes(k.airs),s.shadowMap.needsUpdate=!0;const x=new or({walkable:k.walkable,groundY:k.groundY}),T=new nr(k.emitters);T.setEnabled(n.value.sound);const E=t??ia(o.cam),se=(P,F=!0)=>{x.teleport(P.x,P.z,P.yaw,P.pitch,P.y);const ve=P.time??"golden";F&&(r.viewEV=P.ev??0);const de=P.sunEl??NaN,Te=P.sunAz??NaN,Ye=F?P.warm??0:Se.uSkyWarm.value,Qe=!(Object.is(Yt.el,de)&&Object.is(Yt.az,Te))||Ye!==Se.uSkyWarm.value;if(Se.uSkyWarm.value=Ye,F&&(h=P.shafts??1,r.shaftGain=(n.value.time==="golden"?3.45:1)*h,Yt.el=de,Yt.az=Te),F&&(!o.time&&n.value.time!==ve||Qe)){o.time||(n.value.time=ve),p();const ct=document.getElementById("s-time");ct&&(ct.value=ve)}if(r.glareWorld=null,r.glareAmt=0,F&&P.glare){x.apply(c,0,0),c.updateMatrixWorld();const It=new J(P.glare[0]*2-1,P.glare[1]*2-1,.5).unproject(c).sub(c.position).normalize();r.glareWorld=c.position.clone().addScaledVector(It,11),r.glareAmt=P.glare[2]}const xt=Fe("compare");xt.src="photos-ref/"+P.photo+".jpg"};se(E??e,!!E),x.apply(c,0,0),M0(.92,"Compiling shaders"),await s.compileAsync(u,c),M0(1,"Ready"),Fe("loader").hidden=!0;let W=o.autostart||!o.hud?"play":"title",Z=!!E&&(!o.hud||o.autostart)&&!o.hud;const ce=new Set,oe={move:new tt,run:!1,crouch:!1,lookDX:0,lookDY:0};let le=!1,fe=!1;const me={id:-1,x:0,y:0,cx:0,cy:0},be={id:-1,x:0,y:0};let Me=!1,Pe=0,A=0;const Q=.0022,pe=Fe("hud"),ge=Fe("panel"),ne=Fe("title"),S=P=>{const F=Fe("toast");F.textContent=P,F.classList.add("show"),clearTimeout(S.h),S.h=window.setTimeout(()=>F.classList.remove("show"),1800)},I=P=>{W=P,ne.hidden=P!=="title",pe.hidden=P==="title"||!o.hud,ge.hidden=P!=="pause",P!=="play"&&document.pointerLockElement&&document.exitPointerLock()};I(W);const H=()=>{W==="play"&&n.value.sound&&T.start()};window.addEventListener("click",H),window.addEventListener("pointerdown",H),window.addEventListener("touchend",H,{passive:!0});const B=()=>{if(!(S0||!o.hud))try{const P=a.requestPointerLock();P&&typeof P.catch=="function"&&P.catch(()=>{})}catch{}};Fe("explore").addEventListener("click",()=>{Z=!1,I("play"),B()});const q=()=>I("pause");Fe("title-gear").addEventListener("click",q),Fe("btn-pause").addEventListener("click",q),Fe("panel-close").addEventListener("click",()=>I(ne.hidden||W!=="title"?"play":"title")),Fe("btn-resume").addEventListener("click",()=>{I("play"),B()}),Fe("btn-restart").addEventListener("click",()=>{se(e),I("play"),B(),S(t?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&W==="play"&&!S0&&I("pause")}),a.addEventListener("click",()=>{W==="play"&&!document.pointerLockElement&&B()}),window.addEventListener("keydown",P=>{var F,ve;P.repeat||H(),ce.add(P.code),P.code==="Escape"&&(W==="pause"?(I("play"),B()):W==="play"&&I("pause")),W==="play"&&(P.code==="KeyF"&&!P.shiftKey&&(n.set("flashlight",!n.value.flashlight),S(n.value.flashlight?"Torch on":"Torch off")),P.code==="KeyF"&&P.shiftKey&&((ve=(F=document.documentElement).requestFullscreen)==null||ve.call(F)),P.code==="KeyG"&&(n.set("bounce",!n.value.bounce),S(n.value.bounce?"Bounced light on":"Bounced light off")),P.code==="KeyC"&&(le=!le),P.code==="KeyP"&&O())}),window.addEventListener("keyup",P=>ce.delete(P.code)),window.addEventListener("blur",()=>ce.clear()),document.addEventListener("mousemove",P=>{W==="play"&&(document.pointerLockElement===a?(oe.lookDX+=P.movementX*Q,oe.lookDY+=P.movementY*Q):Me&&(oe.lookDX+=(P.clientX-Pe)*Q*1.4,oe.lookDY+=(P.clientY-A)*Q*1.4,Pe=P.clientX,A=P.clientY))}),a.addEventListener("mousedown",P=>{Me=!0,Pe=P.clientX,A=P.clientY}),window.addEventListener("mouseup",()=>Me=!1);const L=Fe("stick"),Y=L.querySelector("i");L.addEventListener("touchstart",P=>{const F=P.changedTouches[0],ve=L.getBoundingClientRect();me.id=F.identifier,me.cx=ve.left+ve.width/2,me.cy=ve.top+ve.height/2,me.x=(F.clientX-me.cx)/(ve.width/2),me.y=(F.clientY-me.cy)/(ve.height/2),P.preventDefault()},{passive:!1});const ue=P=>{for(const F of Array.from(P.changedTouches))if(F.identifier===me.id){const ve=L.getBoundingClientRect();let de=(F.clientX-me.cx)/(ve.width/2),Te=(F.clientY-me.cy)/(ve.height/2);const Ye=Math.hypot(de,Te);Ye>1&&(de/=Ye,Te/=Ye),me.x=de,me.y=Te,Y.style.transform="translate("+de*34+"px,"+Te*34+"px)"}else F.identifier===be.id&&(oe.lookDX+=(F.clientX-be.x)*.0048,oe.lookDY+=(F.clientY-be.y)*.0048,be.x=F.clientX,be.y=F.clientY);P.preventDefault()},w=P=>{for(const F of Array.from(P.changedTouches))F.identifier===me.id&&(me.id=-1,me.x=me.y=0,Y.style.transform=""),F.identifier===be.id&&(be.id=-1)};a.addEventListener("touchstart",P=>{if(W!=="play")return;const F=P.changedTouches[0];be.id<0&&(be.id=F.identifier,be.x=F.clientX,be.y=F.clientY),P.preventDefault()},{passive:!1}),window.addEventListener("touchmove",ue,{passive:!1}),window.addEventListener("touchend",w),window.addEventListener("touchcancel",w),Fe("btn-crouch").addEventListener("click",()=>le=!le),Fe("btn-run").addEventListener("click",()=>{fe=!fe,Fe("btn-run").classList.toggle("on",fe)}),Fe("btn-torch").addEventListener("click",()=>n.set("flashlight",!n.value.flashlight));const b=[["exposure",P=>(P>=0?"+":"")+P.toFixed(1)+" EV"],["bodycam",P=>Math.round(P*100)+"%"],["motion",P=>Math.round(P*100)+"%"],["sharpness",P=>Math.round(P*100)+"%"]];for(const[P,F]of b){const ve=Fe("s-"+P),de=Fe("o-"+P);ve.value=String(n.value[P]),de.textContent=F(Number(ve.value)),ve.addEventListener("input",()=>{n.set(P,Number(ve.value)),de.textContent=F(Number(ve.value))})}const R=Fe("s-quality"),G=()=>R.querySelectorAll("button").forEach(P=>P.classList.toggle("on",P.dataset.q===n.value.quality));G(),R.querySelectorAll("button").forEach(P=>P.addEventListener("click",()=>{const F=P.dataset.q;n.set("quality",F),r.setQuality(a0[F]),M(),p(),G(),S(a0[F].label)}));const C=Fe("s-time");C.value=n.value.time,C.addEventListener("change",()=>{n.set("time",C.value),p()});const _=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[P,F]of _){const ve=Fe(P);ve.checked=!!n.value[F],ve.addEventListener("change",()=>n.set(F,ve.checked))}n.on((P,F)=>{for(const[ve,de]of _)de===F&&(Fe(ve).checked=!!P[de]);F==="sound"&&(T.setEnabled(P.sound),P.sound&&T.start())});const K=Fe("photo-views");for(const P of[...Ao,...K0]){const F=document.createElement("button");F.innerHTML="<b>"+P.id+"</b>"+P.label,F.title=P.note+" ("+P.photo+")",F.addEventListener("click",()=>{if(K0.includes(P)!==!!t){const ve=new URL(location.href);ve.searchParams.set("cam",P.id),location.assign(ve);return}se(P),I("play"),B()}),K.appendChild(F)}const N=Fe("t-compare");N.addEventListener("change",()=>Fe("compare").hidden=!N.checked);const O=()=>{r.render(u,c,{time:performance.now()/1e3,dt:1/60});const P=a.toDataURL("image/jpeg",.92),F=document.createElement("a"),ve=new Date,de=Te=>String(Te).padStart(2,"0");F.download="villacana-"+ve.getFullYear()+"-"+de(ve.getMonth()+1)+"-"+de(ve.getDate())+"T"+de(ve.getHours())+"-"+de(ve.getMinutes())+"-"+de(ve.getSeconds())+".jpg",F.href=P,F.click(),S("Still saved")};Fe("btn-save").addEventListener("click",O),window.addEventListener("resize",M);let V=performance.now(),he=0,j=0,$=0,re=0,ee="",te=0;const ie={camera:c,pipeline:r,scene:u,store:n,world:k,player:x,frames:0,fps:0,openPanel:q,goHero:se};window.__pilot=ie;const ye=P=>{const F=Math.min(.1,(P-V)/1e3);V=P;const ve=P/1e3;Se.uTime.value=ve;const de=n.value;if(Se.uBounce.value+=((de.bounce?1:0)-Se.uBounce.value)*Math.min(1,F*6),f.intensity=de.flashlight?14:0,W==="play"&&!Z){const Te=Ye=>ce.has(Ye)?1:0;oe.move.set(Te("KeyD")-Te("KeyA")+me.x,Te("KeyW")+Te("ArrowUp")-Te("KeyS")-Te("ArrowDown")-me.y),oe.lookDX+=(Te("ArrowRight")-Te("ArrowLeft"))*F*1.8,oe.run=ce.has("ShiftLeft")||ce.has("ShiftRight")||fe||Math.hypot(me.x,me.y)>.95,oe.crouch=le,x.update(F,oe,de.motion)}else W==="title"&&(oe.lookDX=Math.sin(ve*.15)*6e-4,oe.lookDY=0,oe.move.set(0,0),x.update(F,oe,de.motion));if(oe.lookDX=0,oe.lookDY=0,x.apply(c,Z?0:de.motion,ve),i.follow(c),T.update(c.position.x,c.position.y,c.position.z,x.yaw,k.coverAt(x.x,x.z),ve),W==="play"&&o.hud){const Te=t?"Paseo · provisional":rr(x.x,x.z);Te!==ee&&(ee=Te,te=ve,Fe("place").textContent=Te),Fe("place").style.opacity=ve-te<3.5?"1":"0"}k.motes.group.visible=de.shafts,k.motes.bind(l,r.height/(2*Math.tan(c.fov*Math.PI/360))),r.render(u,c,{time:ve,dt:F}),he++,re++,$+=F,$>1&&(j=re/$,re=0,$=0),ie.frames=he,ie.fps=Math.round(j),requestAnimationFrame(ye)};x.onStep=P=>T.step(k.surfaceAt(x.x,x.z),P,oe.crouch),requestAnimationFrame(ye)}ir().catch(o=>Vo(String(o&&o.message?o.message:o)));export{er as b};
