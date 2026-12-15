const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-DdAA7FYE.js","./asset-DxTwcHrE.js","./paseo-details-CaIg7-43.js","./smooth-path-Dukx1fTn.js","./middle_pool-FvTt-7nl.js","./materials-Dabcdh4N.js","./catalog-DjnxBs3j.js","./modulepreload-polyfill-B5Qt9EMX.js","./junction_lawns-BcPXuVK7.js"])))=>i.map(i=>d[i]);
var $n=Object.defineProperty;var On=(t,o,e)=>o in t?$n(t,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[o]=e;var X=(t,o,e)=>On(t,typeof o!="symbol"?o+"":o,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{l as Hn,g as k0,b as Yn,a as _e,G as Xn,m as b0,c as qt,d as D1,n as Bt,e as B0,w as wt,f as l0,h as Oo,i as Ho,j as Ut,k as zt,o as T1,_ as Kn}from"./middle_pool-FvTt-7nl.js";import{V as kt,C as be,b as Z,D as Zn,R as d1,H as Mo,B as _t,F as Oe,O as Qn,S as p1,M as Ie,c as v1,W as dn,L as $0,d as ot,e as Rt,U as Yo,f as Jn,g as es,N as ts,h as os,P as ns,i as ss,j as as,I as m1,k as rs,l as is,m as cs,n as ls,o as C1,p as us,q as fs,r as Xt,a as hs,s as g1,t as pn,u as vn,G as Lt,v as mn,w as ds,x as w1,y as gn,z as Tt,A as F0,E as j0,J as Xo,K as N0,Q as wn,T as ps,X as xn,Y as X0,Z as vs,_ as ms,$ as bn,a0 as A1,a1 as gs,a2 as ws,a3 as xs,a4 as bs,a5 as ys,a6 as Ss,a7 as Ms}from"./asset-DxTwcHrE.js";import{c as Mt,d as Qt,l as E1,a as K0}from"./junction_lawns-BcPXuVK7.js";const ks=[[26,-.45,1.5],[29.7,-.45,1.5]];function fo(t){let o=0;for(let e=0;e<t.length;e++){const s=t[e],n=t[(e+1)%t.length];o+=s[0]*n[1]-n[0]*s[1]}return o/2}function $t(t,o,e){let s=!1;for(let n=0,a=e.length-1;n<e.length;a=n++){const r=e[n][0],u=e[n][1],l=e[a][0],i=e[a][1];u>o!=i>o&&t<(l-r)*(o-u)/(i-u)+r&&(s=!s)}return s}function yn(t,o,e,s,n,a){const r=n-e,u=a-s,l=r*r+u*u;let i=l>0?((t-e)*r+(o-s)*u)/l:0;return i=Math.max(0,Math.min(1,i)),Math.hypot(t-(e+i*r),o-(s+i*u))}function zs(t,o,e){let s=1/0;for(let n=0;n+1<e.length;n++)s=Math.min(s,yn(t,o,e[n][0],e[n][1],e[n+1][0],e[n+1][1]));return s}function Ps(t){let o=1/0,e=1/0,s=-1/0,n=-1/0;for(const a of t)o=Math.min(o,a[0]),e=Math.min(e,a[1]),s=Math.max(s,a[0]),n=Math.max(n,a[1]);return[o,e,s,n]}function tt(t,o){const e=Math.hypot(o[0],o[1]),s=o[0]/e,n=o[1]/e;return{ox:t[0],oz:t[1],ax:s,az:n,cx:-n,cz:s}}function We(t,o,e){const s=o-t.ox,n=e-t.oz;return[s*t.ax+n*t.az,s*t.cx+n*t.cz]}function ae(t,o,e){return[t.ox+t.ax*o+t.cx*e,t.oz+t.az*o+t.cz*e]}const ko=(t,o,e)=>Math.max(o,Math.min(e,t)),e0=tt(k0.center,k0.forward),zo=(t,o)=>ae(e0,t,o),Sn=(t,o)=>We(e0,t,o),{beds:Ds,openings:Ts,doorway:Eo,paving:Ko}=Hn,Zo=[...Ko.sections,...ks],W0=Zo.slice(1).flatMap(([t,o,e],s)=>{const[n,a,r]=Zo[s];return n<t?[{a:n,b:t,l:a,r:o,t:r,s:e}]:[]});function q1(t,o){if(o<96||o>131||t<-132||t>-110)return!1;const[e,s]=Sn(t,o),n=.23;if(e<-7.6||e>Zo.at(-1)[0]-n)return!1;if(e<.35)return Math.abs(s)<k0.opening/2-n;const a=W0.find(u=>e<=u.b),r=(e-a.a)/(a.b-a.a);return s>a.l+(a.r-a.l)*r+n&&s<a.t+(a.s-a.t)*r-n}const Mn=Ts.map(t=>{const[o,e]=t.facade,s=e[0]-o[0],n=e[1]-o[1],a=tt(o,[s,n]);return{...t,frame:a,mid:Math.hypot(s,n)*t.at}}),vt={axis:Yn.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},Ge={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:_e.end,stoneFrom:_e.across[0]}},R1={along:8*Ge.ramp.pitch-Ge.gate,across:2*Ge.ramp.pitch-(Ge.ramp.crossPhase+1.5*Ge.ramp.pitch)},ge=t=>Number.isInteger(t)?t.toFixed(1):String(t),{axis:G1,apron:qo,lane:Ro}=vt,Cs=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${G1.along.map(ge)}));
  vec2 d = p - vec2(${G1.origin.map(ge)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${ge(vt.crossing)};
  pitch = apron ? ${ge(qo.pitch)} : ${ge(Ro.pitch)};
  edge = (apron ? ${ge(qo.edge)} : ${ge(Ro.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${ge(vt.slot)} : ${ge(vt.crossing)}),
              w.y + (apron ? ${ge(qo.crossPhase)} : ${ge(Ro.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${ge(vt.slot)}) < ${ge(vt.slotHalfBand)}
      || abs(w.x-${ge(vt.crossing)}) < ${ge(vt.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:I1,ramp:As,porch:_1}=Ge,Es=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${ge(I1.phase)},0.);
  vec2 landing = (p + vec2(${ge(R1.along)},${ge(R1.across)}))
                  * (${ge(I1.pitch)}/${ge(As.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${ge(_1.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${ge(_1.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,qs=`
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
`,st=tt([...Ge.origin],[...Ge.along]),Je=Ge.end,G0=[0,10,18,20.78,22.212226,23.61,29.5,Je],ft=t=>-.88552083*Math.max(0,(t-29.5)/(Je-29.5)),n0=(t,o=0)=>ae(st,t,o+ft(t)),Go=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(Ge.gate-Ge.ramp.end)/13.2];function Fe(t){const o=Math.max(1,G0.findIndex(e=>e>=t));return Go[o-1]+(Go[o]-Go[o-1])*(t-G0[o-1])/(G0[o]-G0[o-1])}function Po(t,o){const[e,s]=We(st,t,o);return[e,s-ft(e)]}function Rs(t,o){const[e,s]=Po(t,o);if(Math.abs(e-22.212226)<.77&&s>=-2.1&&s<-1)return .6;if(e>=-1e-7&&e<=Je&&Math.abs(s)<=1)return Fe(e)}function Gs(t,o){const[e,s]=Po(t,o);if(!(e<-.5||e>Je||Math.abs(s)>1.5))return Math.abs(e-22.212226)<.77&&s<-.74?!0:e>=-1e-7&&Math.abs(s)<(e>Je-.45?.61:.77)}const Is=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([t,o,e,s])=>[[t,e],[o,e],[o,s],[t,s]].map(([n,a])=>ae(st,n,a)));function _s(t,o){const[e,s]=We(st,t,o);return e>11&&e<34.6&&s>-4.2&&s<5.4}const Ls=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([t,o,e,s,n])=>{const[a,r]=n0(Number(o));return{id:"W2-"+t,label:String(n),photo:"IMG_"+t,x:a,z:r,yaw:Number(e),pitch:Number(s),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),Fs=[{s:11.45,c:-2.34,y:2.29,nx:-st.ax,nz:-st.az},{s:26.68,c:1.04,y:2.03,nx:-st.cx,nz:-st.cz}].map(({s:t,c:o,y:e,nx:s,nz:n})=>{const[a,r]=ae(st,t,o);return{x:a,y:e,z:r,nx:s,nz:n,w:.69,text:"CALLE EVA"}}),I0={x0:-186,x1:-117,z0:10,z1:126},js={x0:-250,x1:-100,z0:-20,z1:140},Ns=36.4552,Ws=-5.05,[Us,Vs]=zo(-1.45,0),[Bs,$s]=zo(12,.14),Qo=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...Ls,{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:Us,z:Vs,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:Bs,z:$s,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function Os(t){if(!t)return null;const o=t.toUpperCase();return Qo.find(e=>e.id===o)??null}const d0={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},Z0={grain:.019,halo:.032,fringe:0,distort:.103},L1={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function Hs(){const t=new URLSearchParams(location.search),o=t.get("q"),e=t.get("t"),s=n=>{const a=t.get(n);return a?Number(a):null};return{cam:t.get("cam"),hud:t.get("hud")!=="0",quality:o&&o in d0?o:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:t.get("autostart")==="1"||t.has("cam"),w:s("w"),h:s("h"),debug:t.get("debug")}}const q0=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function Q0(){const t=new Zn(new Uint16Array(4),1,1,1);return t.format=d1,t.type=Mo,t.needsUpdate=!0,t}const Se={uTime:{value:0},uSunDir:{value:new Z(0,1,0)},uSunColor:{value:new be(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new be(.8,.6,.4)},uSkyZenith:{value:new be(.1,.2,.4)},uSkyMid:{value:new be(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new be(1,.5,.2)},uSkyGround:{value:new be(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:Q0()},uProbeB:{value:Q0()},uProbeC:{value:Q0()},uProbeD:{value:Q0()},uProbeOrigin:{value:new Z(0,0,0)},uProbeSize:{value:new Z(1,1,1)},uProbeOn:{value:0},uPcss:{value:new kt(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new kt(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new kt(0,0,-100,1))},uGroundBounce:{value:new be(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new kt(0,0,0,0))},uSkyWarm:{value:0}},x1=new _t;x1.setAttribute("position",new Oe([-1,-1,0,3,-1,0,-1,3,0],3));x1.setAttribute("uv",new Oe([0,0,2,0,0,2],2));const Ys="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",O0=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,Xs=new Qn(-1,1,1,-1,0,1),kn=new p1,b1=new Ie(x1,void 0);b1.frustumCulled=!1;kn.add(b1);function Gt(t,o,e={}){return new v1({vertexShader:Ys,fragmentShader:t,uniforms:o,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function It(t,o,e){b1.material=o,t.setRenderTarget(e),t.render(kn,Xs)}function Wt(t,o,e={}){return new dn(Math.max(1,Math.floor(t)),Math.max(1,Math.floor(o)),{type:Mo,format:d1,minFilter:$0,magFilter:$0,depthBuffer:!1,generateMipmaps:!1,...e})}const Ks=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${O0}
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
}`,Zs=`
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
}`;class Qs{constructor(o,e){X(this,"rt");X(this,"tmp");X(this,"gtao");X(this,"blur");X(this,"frame",0);this.rt=Wt(o,e,{type:Yo}),this.tmp=Wt(o,e,{type:Yo}),this.gtao=Gt(Ks,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Rt},uProj:{value:new Rt},uRes:{value:new ot(o,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Gt(Zs,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new ot(1/o,1/e)},uProjInv:{value:new Rt}})}resize(o,e){this.rt.setSize(o,e),this.tmp.setSize(o,e),this.gtao.uniforms.uRes.value.set(o,e),this.blur.uniforms.uTexel.value.set(1/o,1/e)}render(o,e,s,n){const a=this.gtao.uniforms;a.tDepth.value=s,a.tG.value=n,a.uProjInv.value.copy(e.projectionMatrixInverse),a.uProj.value.copy(e.projectionMatrix),a.uFrame.value=this.frame++%16,It(o,this.gtao,this.tmp);const r=this.blur.uniforms;r.tAO.value=this.tmp.texture,r.tDepth.value=s,r.uProjInv.value.copy(e.projectionMatrixInverse),It(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const Js=`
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
}`,ea=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class ta{constructor(o,e){X(this,"down",[]);X(this,"up",[]);X(this,"downMat");X(this,"upMat");X(this,"levels",5);this.downMat=Gt(Js,{tSrc:{value:null},uTexel:{value:new ot},uClamp:{value:40}}),this.upMat=Gt(ea,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new ot},uMix:{value:.9}}),this.build(o,e)}build(o,e){for(const s of[...this.down,...this.up])s.dispose();this.down=[],this.up=[];for(let s=0;s<this.levels;s++){const n=Math.pow(2,s+1);this.down.push(Wt(o/n,e/n)),this.up.push(Wt(o/n,e/n))}}resize(o,e){this.build(o,e)}get output(){return this.up[0].texture}render(o,e,s,n){let a=e,r=s,u=n;for(let h=0;h<this.levels;h++)this.downMat.uniforms.tSrc.value=a,this.downMat.uniforms.uTexel.value.set(1/r,1/u),It(o,this.downMat,this.down[h]),a=this.down[h].texture,r=this.down[h].width,u=this.down[h].height;let l=this.down[this.levels-1].texture,i=this.down[this.levels-1].width,c=this.down[this.levels-1].height;for(let h=this.levels-1;h>=0;h--)this.upMat.uniforms.tLow.value=l,this.upMat.uniforms.tHigh.value=this.down[h].texture,this.upMat.uniforms.uTexel.value.set(1/i,1/c),this.upMat.uniforms.uMix.value=h===this.levels-1?0:.85,It(o,this.upMat,this.up[h]),l=this.up[h].texture,i=this.up[h].width,c=this.up[h].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const oa=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${O0}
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
}`,na=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${O0}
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
}`,sa=`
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
}`;class aa{constructor(o,e){X(this,"merged");X(this,"ldr");X(this,"fxaa");X(this,"merge");X(this,"comp");this.merged=Wt(o,e,{generateMipmaps:!0,minFilter:Jn}),this.ldr=Wt(o,e,{type:Yo}),this.fxaa=Gt(sa,{tSrc:{value:null},uRes:{value:new ot(o,e)}}),this.merge=Gt(oa,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new ot(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new kt(0,0,0,0)},uGRes:{value:new ot(o,e)}}),this.comp=Gt(na,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new ot(o,e)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:Z0.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:Z0.halo},uFringe:{value:Z0.fringe},uDistort:{value:Z0.distort},uAutoExp:{value:1},uSunUV:{value:new Z},uSunCol:{value:new be},uFlare:{value:1},uGlare:{value:new Z},uWarm:Se.uSkyWarm})}resize(o,e){this.merged.setSize(o,e),this.ldr.setSize(o,e),this.comp.uniforms.uRes.value.set(o,e),this.fxaa.uniforms.uRes.value.set(o,e),this.merge.uniforms.uGRes.value.set(o,e)}setHaze(o,e,s,n){this.merge.uniforms.uHazeCol.value.set(o,e,s,n)}mergeInputs(o,e,s,n,a,r,u,l,i){const c=this.merge.uniforms;c.tDepth.value=u??null,l&&(c.uNear.value=l.near,c.uFar.value=l.far),i&&c.uShaftRes.value.copy(i),c.tColor.value=e,c.tG.value=s,c.tAO.value=n,c.tShaft.value=a,c.tSSR.value=r,c.uAO.value=n?1:0,c.uShaft.value=a?1:0,c.uSSR.value=r?1:0,It(o,this.merge,this.merged)}finish(o,e,s,n,a){const r=this.comp.uniforms;r.uSunUV.value.copy(a.sunUV),r.uSunCol.value.copy(a.sunCol),r.uFlare.value=a.flare,a.glare?r.uGlare.value.copy(a.glare):r.uGlare.value.set(0,0,0),r.tHdr.value=e,r.tBloom.value=s,r.tExp.value=n,r.tG.value=a.gbuf,r.uEV.value=a.ev,r.uBodycam.value=a.bodycam,r.uSharp.value=a.sharp,r.uGrain.value=a.grain,r.uTime.value=a.time,r.uTone.value=a.tone,r.uAutoExp.value=a.auto?1:0,It(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,It(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const ra=`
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
}`;class ia{constructor(){X(this,"a",Wt(1,1));X(this,"b",Wt(1,1));X(this,"mat");X(this,"first",1);this.mat=Gt(ra,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new ot(1,1)}})}get texture(){return this.a.texture}render(o,e,s,n,a,r){const u=this.mat.uniforms;u.tColor.value=e,u.tG.value=r,u.tPrev.value=this.a.texture,u.uDt.value=Math.min(a,.1),u.uFirst.value=this.first,u.uSize.value.set(s,n),this.first=0,It(o,this.mat,this.b);const l=this.a;this.a=this.b,this.b=l}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const He={segments:24,rectangles:8,mats:4,air:4};function z0(t,o,e){if(o>e)throw new RangeError(`Pilot ${t}: ${o} entries exceed capacity ${e}`)}function g0(t){return{value:Array.from({length:t},()=>new kt(0,0,0,0))}}function J0(t,o){const e=new Map;for(const s of t){if(!s.id||e.has(s.id))throw Error(`Invalid or duplicate ${o} ID: ${s.id}`);e.set(s.id,s)}return e}function ca(t){const o=J0(t,"section"),e=new Map;let s=0,n=0,a=0;for(const x of o.values()){e.set(x.id,J0(x.lanes,x.id+" lane")),J0(x.rectangles,x.id+" rectangle"),J0(x.mats,x.id+" mat");for(const w of x.lanes){if(w.pts.length<2)throw Error(`Empty lane ${x.id}/${w.id}`);s+=w.pts.length-1}n+=x.rectangles.length,a+=x.mats.length}z0("lane segments",s,He.segments),z0("rectangles",n,He.rectangles),z0("mats",a,He.mats);const r=g0(He.segments),u=g0(He.segments),l=g0(He.rectangles),i=g0(He.rectangles),c=g0(He.rectangles),h=g0(He.mats),f={value:new kt(0,0,0,0)};let v=0,d=0,p=0;for(const x of o.values()){const w=e.get(x.id);for(const m of[...w.keys()].sort()){const y=w.get(m);let M=0;for(let b=1;b<y.pts.length;b++){const[z,D]=y.pts[b-1],[W,F]=y.pts[b],U=Math.hypot(W-z,F-D);if(!(U>0&&Number.isFinite(U)&&y.hw>0))throw Error(`Invalid segment ${x.id}/${m}/${b-1}`);r.value[v].set(z,D,W,F),u.value[v++].set(y.hw,y.front,M,y.kind),M+=U}}for(const m of x.rectangles)l.value[d].set(m.f.ox,m.f.oz,m.f.ax,m.f.az),i.value[d].set(m.a0,m.a1,m.c0,m.c1),c.value[d++].set(m.kind,m.y,0,0);for(const m of x.mats)h.value[p].set(m.x,m.z,m.along,m.angle),f.value.setComponent(p++,m.across)}function g(x,w,m){var M,b;const y=(b=(M=e.get(x))==null?void 0:M.get(w))==null?void 0:b.pts;if(!(y!=null&&y[m])||!y[m+1])throw Error(`Missing paving axis ${x}/${w}/${m}`);return{value:new kt(...y[m],...y[m+1])}}return{segment:g,uniforms:{uLaneA:r,uLaneB:u,uRectA:l,uRectB:i,uRectC:c,uMatA:h,uMatAcross:f}}}const la=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${He.air}]; uniform vec4 uAirB[${He.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${O0}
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
  for (int i = 0; i < ${He.air}; i++) {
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
  for (int i = 0; i < ${He.air}; i++) {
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
}`;class ua{constructor(o,e,s,n){X(this,"rt");X(this,"mat");X(this,"frame",0);X(this,"invVP",new Rt);z0("shaft air boxes",n.length,He.air),this.rt=Wt(o,e);const a=Array.from({length:He.air},()=>new kt),r=Array.from({length:He.air},()=>new kt);n.forEach((u,l)=>{a[l].set(u.cx,u.cz,u.halfLen,u.halfWidth),r[l].set(u.ax,u.az,u.density,u.height)}),this.mat=Gt(la,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Rt},uCam:{value:new Z},uSunDir:{value:new Z},uSunColor:{value:new be},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:a},uAirB:{value:r}},{STEPS:String(s)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,e){this.rt.setSize(o,e)}render(o,e,s,n,a,r){const u=n.shadow.map;if(!u)return!1;const l=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),l.tDepth.value=s,l.tShadow.value=u.texture,l.uShadowMat.value.copy(n.shadow.matrix),l.uCam.value.copy(e.position),l.uSunDir.value.copy(n.position).sub(n.target.position).normalize(),l.uSunColor.value.copy(a),l.uFrame.value=this.frame++%32,l.uTime.value=performance.now()/1e3,l.uNear.value=e.near,l.uFar.value=e.far,l.uGain.value=r,l.uBias.value=Math.abs(n.shadow.bias)*1.5+2e-4,It(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const fa=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${O0}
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
}`;class ha{constructor(o,e,s){X(this,"rt");X(this,"mat");X(this,"frame",0);this.rt=Wt(o,e),this.mat=Gt(fa,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Rt},uProjInv:{value:new Rt},uFrame:{value:0}},{SSR_STEPS:String(s)})}resize(o,e){this.rt.setSize(o,e)}render(o,e,s,n,a){const r=this.mat.uniforms;r.tColor.value=s,r.tDepth.value=n,r.tG.value=a,r.uProj.value.copy(e.projectionMatrix),r.uProjInv.value.copy(e.projectionMatrixInverse),r.uFrame.value=this.frame++%16,It(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const da=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class pa{constructor(o,e){X(this,"renderer");X(this,"sceneRT");X(this,"width",2);X(this,"height",2);X(this,"preset",d0.balanced);X(this,"caps");X(this,"ao",null);X(this,"shafts",null);X(this,"ssr",null);X(this,"bloom");X(this,"exposure",new ia);X(this,"comp");X(this,"debugMat",Gt(da,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));X(this,"airs",[]);X(this,"sun",null);X(this,"sunColor",new be(1,1,1));X(this,"shaftGain",1);X(this,"flare",1);X(this,"glareWorld",null);X(this,"glareAmt",0);X(this,"glareV",new Z);X(this,"hazeDensity",.03);X(this,"hazeScale",1.1);X(this,"preRender",[]);X(this,"debug",null);X(this,"fixedExposure",null);X(this,"viewEV",0);X(this,"sunUV",new Z);X(this,"sunTmp",new Z);X(this,"camera",null);X(this,"shaftResV",new ot(1,1));this.settings=e;const s=new es({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=s,s.toneMapping=ts,s.outputColorSpace=os,s.shadowMap.enabled=!0,s.shadowMap.type=ns,s.shadowMap.autoUpdate=!1,s.autoClear=!0,s.setClearColor(0,1);const n=s.getContext(),a=typeof WebGL2RenderingContext<"u"&&n instanceof WebGL2RenderingContext;this.caps={webgl2:a,halfFloat:!!n.getExtension("EXT_color_buffer_half_float")||!!n.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:a?n.getParameter(n.MAX_SAMPLES):0}}setMergeHaze(){const o=Se.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,e,s,n=1){let a=o*s,r=e*s;const u=this.preset.maxPixels,l=Math.min(1,Math.sqrt(u/(a*r)))*n;a=Math.max(2,Math.round(a*l)),r=Math.max(2,Math.round(r*l)),!(a===this.width&&r===this.height&&this.sceneRT)&&(this.width=a,this.height=r,this.renderer.setPixelRatio(1),this.renderer.setSize(a,r,!1),this.build())}build(){var i,c,h,f;const o=this.width,e=this.height,s=this.preset,n=Math.min(s.msaa,this.caps.maxSamples);this.caps.msaa=n,(i=this.sceneRT)==null||i.dispose();const a=new ss(o,e);a.type=as,this.sceneRT=new dn(o,e,{type:Mo,format:d1,count:2,samples:n,minFilter:$0,magFilter:$0,depthBuffer:!0,depthTexture:a,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const r=v=>[Math.max(2,Math.round(o*v)),Math.max(2,Math.round(e*v))];if((c=this.ao)==null||c.dispose(),this.ao=null,s.gtao!=="off"){const[v,d]=r(s.gtao==="half"?.5:1);this.ao=new Qs(v,d)}(h=this.shafts)==null||h.dispose();const[u,l]=r(s.rayScale);if(this.shafts=new ua(u,l,s.steps,this.airs),(f=this.ssr)==null||f.dispose(),this.ssr=null,s.ssr!=="off"){const[v,d]=r(s.ssr==="half"?.5:1);this.ssr=new ha(v,d,s.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,e):this.bloom=new ta(o,e),this.comp?this.comp.resize(o,e):this.comp=new aa(o,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,e,s){const n=this.renderer,a=this.settings();for(const f of this.preRender)f(n,o,e);this.camera=e,Se.uExpTex.value=this.exposure.texture,n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,e);const r=this.sceneRT.depthTexture,u=this.sceneRT.textures[0],l=this.sceneRT.textures[1];let i=null;this.ao&&a.ao&&(this.ao.render(n,e,r,l),i=this.ao.rt.texture);let c=null;this.shafts&&a.shafts&&this.sun&&this.shafts.render(n,e,r,this.sun,this.sunColor,this.shaftGain)&&(c=this.shafts.rt.texture);let h=null;this.ssr&&a.reflections&&(this.ssr.render(n,e,u,r,l),h=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,u,l,i,c,h,r,e,this.shaftRes()),this.finishFrom(this.comp.merged.texture,s,a),n.setRenderTarget(null)}finishFrom(o,e,s){const n=this.renderer;if(this.bloom.render(n,o,this.width,this.height),this.exposure.render(n,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const a=this.debugMat.uniforms;let r=o;a.uMode.value=0,this.debug==="ao"&&this.ao?(r=this.ao.rt.texture,a.uMode.value=0):this.debug==="shafts"&&this.shafts?(r=this.shafts.rt.texture,a.uMode.value=2,a.uScale.value=1):this.debug==="g"?(r=this.sceneRT.textures[1],a.uMode.value=2,a.uScale.value=1):this.debug==="depth"?(r=this.sceneRT.depthTexture,a.uMode.value=1):this.debug==="ssr"&&this.ssr?(r=this.ssr.rt.texture,a.uMode.value=2):this.debug==="bloom"?(r=this.bloom.output,a.uMode.value=2,a.uScale.value=1):this.debug==="hdr"&&(r=this.sceneRT.textures[0],a.uMode.value=2,a.uScale.value=.3),a.tSrc.value=r,It(n,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const a=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),r=a.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new Z(0,0,-1).applyQuaternion(this.camera.quaternion).dot(a)>0&&Math.abs(r.x)<.98&&Math.abs(r.y)<.98&&this.sunUV.set(r.x*.5+.5,r.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const a=this.glareWorld.clone().project(this.camera),r=this.glareWorld.clone().sub(this.camera.position),u=new Z(0,0,-1).applyQuaternion(this.camera.quaternion);r.dot(u)>0&&Math.abs(a.x)<.95&&Math.abs(a.y)<.95&&this.glareV.set(a.x*.5+.5,a.y*.5+.5,this.glareAmt)}this.comp.finish(n,o,this.bloom.output,this.exposure.texture,{glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:s.exposure+this.viewEV,bodycam:s.bodycam,sharp:s.sharpness,grain:s.grain?.019:0,time:e.time,tone:s.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,e){const s=this.renderer,n=this.settings();for(const h of this.preRender)h(s,o,e);s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,e);const a=this.sceneRT.depthTexture,r=this.sceneRT.textures[0],u=this.sceneRT.textures[1];let l=null;this.ao&&n.ao&&(this.ao.render(s,e,a,u),l=this.ao.rt.texture);let i=null;this.shafts&&n.shafts&&this.sun&&this.shafts.render(s,e,a,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let c=null;return this.ssr&&n.reflections&&(this.ssr.render(s,e,r,a,u),c=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,r,u,l,i,c,a,e,this.shaftRes()),this.comp.merged.texture}}const jt=Math.PI/180;function va(t,o,e){const n=t.getTime()/864e5+24405875e-1-2451545,a=(280.46+.9856474*n)%360,r=(357.528+.9856003*n)%360*jt,u=(a+1.915*Math.sin(r)+.02*Math.sin(2*r))*jt,l=(23.439-4e-7*n)*jt,i=Math.asin(Math.sin(l)*Math.sin(u)),c=Math.atan2(Math.cos(l)*Math.sin(u),Math.cos(u)),f=((280.46061837+360.98564736629*n)%360+e)*jt-c,v=o*jt,d=Math.sin(v)*Math.sin(i)+Math.cos(v)*Math.cos(i)*Math.cos(f),p=Math.asin(d),g=Math.atan2(Math.sin(f),Math.cos(f)*Math.sin(v)-Math.tan(i)*Math.cos(v))+Math.PI;return{elevation:p/jt,azimuth:(g/jt%360+360)%360}}function ma(t){const o=t.elevation*jt,e=t.azimuth*jt;return[Math.sin(e)*Math.cos(o),Math.sin(o),-Math.cos(e)*Math.cos(o)]}function ga(t){const o=Math.max(t,1.5),e=1/(Math.sin(o*jt)+.15*Math.pow(o+3.885,-1.253)),n=[.115,.17,.27].map(r=>Math.exp(-r*e)),a=Math.max(...n);return[n[0]/a,n[1]/a,n[2]/a]}const wa={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},y0={el:NaN,az:NaN},s0={el:NaN,az:NaN};function F1(t){const o=wa[t],e=va(new Date(o.when),Ns,Ws);o.el!==void 0&&o.az!==void 0&&(e.elevation=o.el,e.azimuth=o.az),t==="golden"&&Number.isFinite(s0.el)&&Number.isFinite(s0.az)&&(e.elevation=s0.el,e.azimuth=s0.az),Number.isFinite(y0.el)&&(e.elevation=y0.el),Number.isFinite(y0.az)&&(e.azimuth=y0.az);const s=ma(e),n=new Z(s[0],s[1],s[2]).normalize(),a=ga(t==="golden"?Math.min(e.elevation,Se.uSkyWarm.value>0?5.5:8.5):e.elevation),r=new be(a[0],a[1],a[2]);return Se.uSunDir.value.copy(n),Se.uSunColor.value.copy(r),Se.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),Se.uSkyHorizon.value.setRGB(...o.horizon),Se.uSkyMid.value.setRGB(...o.mid),Se.uSkyZenith.value.setRGB(...o.zenith),Se.uSkyGlow.value.setRGB(...o.glow),Se.uSkyGround.value.setRGB(...o.ground),{preset:t,sun:e,dir:n,colour:r}}const xa=`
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
}`,ba=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,j1=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${xa}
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
}`;function N1(t,o){const e={};t?e.MRT="1":e.ENVCOOL="1",o&&(e.DISC="1",e.MOUNTAINS="1");const s=t?j1:j1.replace("layout(location = 1) out highp vec4 gNormal;","");return new v1({vertexShader:ba,fragmentShader:s,defines:e,uniforms:{uSunDir:Se.uSunDir,uSunColor:Se.uSunColor,uSkyHorizon:Se.uSkyHorizon,uSkyMid:Se.uSkyMid,uSkyGain:t?Se.uSkyGain:{value:1},uExpTex:Se.uExpTex,uSkyZenith:Se.uSkyZenith,uSkyGlow:Se.uSkyGlow,uSkyGround:Se.uSkyGround,uSkyWarm:Se.uSkyWarm,uDisc:{value:60}},side:ls,depthWrite:!1,depthTest:!1,toneMapped:!1})}class ya{constructor(o){X(this,"dome");X(this,"cubeRT");X(this,"cubeCam");X(this,"capScene",new p1);X(this,"pmrem");X(this,"envRT",null);this.renderer=o;const e=new m1(1,3);this.dome=new Ie(e,N1(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const s=new Ie(e,N1(!1,!1));s.frustumCulled=!1,this.capScene.add(s),this.cubeRT=new rs(128,{type:Mo,generateMipmaps:!1}),this.cubeCam=new is(.1,10,this.cubeRT),this.pmrem=new cs(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,o.environment=e.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}function Sa(){const t=C1.shadowmap_pars_fragment;if(t.includes("PILOT_PCSS"))return;const o=`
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
float getShadowOrig(`;C1.shadowmap_pars_fragment=t.replace("float getShadow(",o)}function Ma(t,o,e,s){const n=s??I0,a=s??js,r=new Z((n.x0+n.x1)/2,2,(n.z0+n.z1)/2);t.target.position.copy(r),t.target.updateMatrixWorld();const u=r.clone().addScaledVector(o,200);t.position.copy(u),t.updateMatrixWorld();const l=t.shadow.camera;l.position.copy(u),l.lookAt(r),l.updateMatrixWorld(!0);const i=l.matrixWorldInverse.copy(l.matrixWorld).invert(),c=[n.x0-3,n.x1+3],h=[n.z0-3,n.z1+3];let f=1/0,v=-1/0,d=1/0,p=-1/0;const g=new Z;for(const F of c)for(const U of h)for(const Y of[s?-4:-.5,8])g.set(F,Y,U).applyMatrix4(i),f=Math.min(f,g.x),v=Math.max(v,g.x),d=Math.min(d,g.y),p=Math.max(p,g.y);let x=1/0,w=-1/0;for(const F of[a.x0,a.x1])for(const U of[a.z0,a.z1])for(const Y of[s?-4:-1,14])g.set(F,Y,U).applyMatrix4(i),x=Math.min(x,-g.z),w=Math.max(w,-g.z);l.left=f,l.right=v,l.bottom=d,l.top=p,l.near=Math.max(.5,x-5),l.far=w+5,l.updateProjectionMatrix();const m=v-f,y=p-d,M=e/Math.max(m,y),b=Math.min(e,Math.max(256,Math.ceil(m*M/64)*64)),z=Math.min(e,Math.max(256,Math.ceil(y*M/64)*64));t.shadow.mapSize.set(b,z),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null);const D=l.far-l.near,W=Math.max(m,y)/e;return t.shadow.bias=-.05/D,t.shadow.normalBias=W*2.6,t.shadow.radius=1,Se.uPcss.value.set(D,W,2*Math.tan(.265*Math.PI/180),14),{range:D,texelM:W}}const W1="villacana-pilot-settings-v2";class U1{constructor(o={}){X(this,"value");X(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(W1)??"{}")}catch{}this.value={...L1,...e,...o},this.value.quality in d0||(this.value.quality=L1.quality)}set(o,e){if(this.value[o]!==e){this.value[o]=e;try{localStorage.setItem(W1,JSON.stringify(this.value))}catch{}for(const s of this.listeners)s(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}const p0=tt(vt.axis.origin,vt.axis.along),Kt=(t,o)=>We(p0,t,o),Ot=(t,o)=>ae(p0,t,o),zn=30,ka=tt(Mt.foot,[Mt.toward[0]-Mt.foot[0],Mt.toward[1]-Mt.foot[1]]),Pn=t=>ae(ka,zn,-t),Do=Kt(...Pn(0))[0],P0=[[2,.85],[6.4,.95],[vt.slot,.57],[vt.crossing,.57],[Do,.6]];function S0(t){for(let o=1;o<P0.length;o++){const[e,s]=P0[o-1],[n,a]=P0[o];if(t<=n)return s+(a-s)*Math.max(0,(t-e)/(n-e))}return .6}function za(t,o){const[e,s]=Kt(t,o);return e>=2&&e<Do&&Math.abs(s)<1.15?S0(e):void 0}function Pa(t,o){const[e,s]=Kt(t,o);return e>=2.2&&e<Do+.35&&Math.abs(s)<(e<=11.45?.78:.69)}function Jo(t,o){const[e,s]=Kt(t,o);return e<25.6&&Math.abs(s)<2.3}function Da(t,o){const[e,s]=Kt(t,o);return e>14&&e<25.7&&s>0&&s<2.25}function Ta(t,o){const[e,s]=Kt(t,o);return s>0&&s<1.25&&(Math.abs(e-17.48)<.93&&s>.67||Math.abs(e-22.83)<.86&&s>.54)}function e1(t){const o=t.map(e=>e.length);return()=>t.forEach((e,s)=>{e.length=o[s]})}const a0={x:-170.47,z:63.99,turn:-45,soil:.6},Ca=`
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
`,Aa=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,Ea=`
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
`;function Le(t){const o={color:16777215,roughness:1,metalness:0,...t.params??{}},e=t.physical?new us({...o,clearcoat:1}):new fs(o);return e.shadowSide=Xt,e.onBeforeCompile=s=>{if(s.uniforms.uTime=Se.uTime,s.uniforms.uWind=Se.uWind,s.uniforms.uSunDir=Se.uSunDir,s.uniforms.uSunColor=Se.uSunColor,s.uniforms.uBounce=Se.uBounce,s.uniforms.uProbeOn=Se.uProbeOn,s.uniforms.uProbeA=Se.uProbeA,s.uniforms.uProbeB=Se.uProbeB,s.uniforms.uProbeC=Se.uProbeC,s.uniforms.uProbeD=Se.uProbeD,s.uniforms.uProbeOrigin=Se.uProbeOrigin,s.uniforms.uProbeSize=Se.uProbeSize,s.uniforms.uPcss=Se.uPcss,s.uniforms.uFlash=Se.uFlash,s.uniforms.uCoverA=Se.uCoverA,s.uniforms.uCoverB=Se.uCoverB,s.uniforms.uGroundBounce=Se.uGroundBounce,s.uniforms.uSkyWarm=Se.uSkyWarm,t.uniforms)for(const a of Object.keys(t.uniforms))s.uniforms[a]=t.uniforms[a];s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${Aa}
${t.vertexPars??""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${t.vertexBegin??"vPSway = 0.0;"}`).replace("#include <project_vertex>",`#include <project_vertex>
 { vec4 pw = vec4(transformed, 1.0); vec3 pn = objectNormal;
   #ifdef USE_INSTANCING
     pw = instanceMatrix * pw; pn = mat3(instanceMatrix) * pn;
   #endif
   vPWorld = (modelMatrix * pw).xyz; vPNormal = normalize(mat3(modelMatrix) * pn); }
 vPUv = uv; vPSeed = aSeed;
 #ifdef USE_INSTANCING
   vPSeed = fract(float(gl_InstanceID) * 0.6180339 + aSeed);
 #endif`);let n=s.fragmentShader;n=n.replace("#include <common>",`#include <common>
${Ca}
${t.surface}`),n=n.replace("#include <map_fragment>",`PS ps = pilotSurface(vPWorld, vPUv, normalize(vPNormal));
       #ifdef USE_MAP
         { vec4 mc = texture2D(map, vMapUv); ps.albedo = mix(ps.albedo, mc.rgb, mc.a); }
       #endif
       diffuseColor.rgb = ps.albedo; diffuseColor.a *= ps.alpha;
       ${t.alphaTest?`if (diffuseColor.a < ${t.alphaTest.toFixed(3)}) discard;`:""}`),n=n.replace("#include <roughnessmap_fragment>","float roughnessFactor = ps.rough;"),n=n.replace("#include <metalnessmap_fragment>","float metalnessFactor = ps.metal;"),n=n.replace("#include <normal_fragment_maps>","normal = pilotBump( normal, ps.height, ps.bump );"),n=n.replace("#include <emissivemap_fragment>","totalEmissiveRadiance += ps.emissive;"),n=n.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      { vec3 dn = dFdx(normal); vec3 dm = dFdy(normal); float var = 0.25 * (dot(dn, dn) + dot(dm, dm));
        material.roughness = clamp(sqrt(material.roughness * material.roughness + min(2.0 * var, 0.18)), 0.04, 1.0); }
      #ifdef USE_CLEARCOAT
        { vec3 dn2 = dFdx(normal); vec3 dm2 = dFdy(normal); float var2 = 0.25 * (dot(dn2, dn2) + dot(dm2, dm2));
          float nv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
          float cr = ps.ccRough + 0.08 * pow(1.0 - nv, 4.0);
          material.clearcoat = ps.clear; material.clearcoatRoughness = clamp(sqrt(cr * cr + min(3.0 * var2, 0.25)), 0.03, 1.0); }
      #endif`),n=n.replace("#include <lights_fragment_maps>",Ea),n=n.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${t.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${t.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),n=n.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${t.translucency||t.key==="foliagecore"?" + 2.0":""}, ${t.transparent?"0.0":"g_sunVis"});`),s.fragmentShader=n},e.customProgramCacheKey=()=>t.key,e}async function qa(){const{scene:t}=await new Xn().loadAsync(hs("/models/plants/banana.glb"));return t.name="miguel-banana-1",t.position.set(a0.x,a0.soil-.012,a0.z),t.rotation.y=a0.turn*Math.PI/180,t.traverse(o=>{var n;if(!(o instanceof Ie))return;const e=o.material,s=e.name==="banana-leaf";o.material=Le({key:e.name,params:{side:Xt,map:e.map,alphaTest:e.alphaTest},translucency:s,alphaTest:e.alphaTest,uniforms:{uAtlas:{value:e.map},uGlow:{value:e.emissiveMap??e.map}},surface:`
uniform sampler2D uAtlas;
uniform sampler2D uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  vec4 texel=texture2D(uAtlas,uv);
  s.alpha=texel.a;
  s.emissive=texture2D(uGlow,uv).rgb*${(e.emissive.r*8).toFixed(3)};
  s.trans=${s?"0.6":"0.0"};
  s.rough=0.62;
  return s;
}`}),o.castShadow=o.receiveShadow=!0,(n=e.normalMap)==null||n.dispose(),o.material.addEventListener("dispose",()=>{var a;return(a=e.emissiveMap)==null?void 0:a.dispose()}),e.dispose()}),t}function Be(t){let o=t>>>0;return()=>{o=o+1831565813>>>0;let e=o;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function u0(t){let o=2166136261;for(let e=0;e<t.length;e++)o^=t.charCodeAt(e),o=Math.imul(o,16777619);return o>>>0}function A(t,o,e){return o+(e-o)*t()}function Et(t,o,e,s){const n=o.map(([a,r,u])=>[a,s??r-e,u]);if(n.some((a,r)=>!(a[1]<o[r][1])))throw Error("Slab needs positive thickness");t.quad(...o),t.quad(n[3],n[2],n[1],n[0]);for(let a=0;a<4;a++){const r=(a+1)%4;t.quad(n[a],n[r],o[r],o[a])}}function mo(t,o){if(o.length<2)throw Error("Sweep needs at least two sections");const e=o.length-1;for(let h=1;h<=e;h++){const f=o[h-1],v=o[h];for(let d=0;d<4;d++){const p=(d+1)%4;t.quad(f[d],f[p],v[p],v[d])}}const[s,n,a,r]=o[0];t.quad(r,a,n,s);const[u,l,i,c]=o[e];t.quad(u,l,i,c)}function V1(t,o){mo(t,o.map(({left:e,right:s,base:n,top:a})=>{if(!(a>n)||e[0]===s[0]&&e[1]===s[1])throw Error("Wall needs positive height and width");return[[e[0],n,e[1]],[e[0],a,e[1]],[s[0],a,s[1]],[s[0],n,s[1]]]}))}function t1(t,o,e,s,n,a=[]){if(!(s>e))throw Error("Wall needs positive thickness");const r=[n,...a].map((h,f)=>{const v=h[0],d=h.at(-1);d&&v[0]===d[0]&&v[1]===d[1]&&(h=h.slice(0,-1));const p=fo(h);if(!p)throw Error("Empty wall contour");return p>0==(f===0)?h:[...h].reverse()}),u=([h,f],v)=>{const[d,p]=ae(o,h,v);return[d,f,p]},l=r.map(h=>h.map(([f,v])=>new ot(f,v))),i=g1.triangulateShape(l[0],l.slice(1)),c=r.flat();for(const h of[-1,1]){const f=t.vertexCount,v=[o.cx*h,0,o.cz*h];for(const d of c)t.vertex(u(d,h<0?e:s),v,...d);for(const[d,p,g]of i)h>0?t.tri(f+d,f+p,f+g):t.tri(f+d,f+g,f+p)}for(const h of r)h.forEach((f,v)=>{const d=h[(v+1)%h.length];t.quad(u(f,e),u(d,e),u(d,s),u(f,s))})}class Re{constructor(){X(this,"pos",[]);X(this,"nor",[]);X(this,"uv",[]);X(this,"idx",[]);X(this,"seeds",[]);X(this,"seed",0);X(this,"extra",{});X(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,e){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*e).fill(0),this.extraSize[o]=e)}vertex(o,e,s,n,a){const r=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(s,n),this.seeds.push(this.seed);for(const u of Object.keys(this.extra)){const l=this.extraSize[u],i=a&&a[u]?a[u]:new Array(l).fill(0);for(let c=0;c<l;c++)this.extra[u].push(i[c])}return r}tri(o,e,s){this.idx.push(o,e,s)}quad(o,e,s,n,a=0,r=0,u){const l=B1(o,e,n),i=Math.hypot(e[0]-o[0],e[1]-o[1],e[2]-o[2]),c=Math.hypot(n[0]-o[0],n[1]-o[1],n[2]-o[2]),h=this.vertex(o,l,a,r,u),f=this.vertex(e,l,a+i,r,u),v=this.vertex(s,l,a+i,r+c,u),d=this.vertex(n,l,a,r+c,u);this.tri(h,f,v),this.tri(h,v,d)}quadUV(o,e,s,n,a,r,u,l){const i=B1(o,e,n),c=this.vertex(o,i,a[0],a[1]),h=this.vertex(e,i,r[0],r[1]),f=this.vertex(s,i,u[0],u[1]),v=this.vertex(n,i,l[0],l[1]);this.tri(c,h,f),this.tri(c,f,v)}box(o,e,s,n,a,r){this.quad([o,e,r],[n,e,r],[n,a,r],[o,a,r],o,e),this.quad([n,e,s],[o,e,s],[o,a,s],[n,a,s],-n,e),this.quad([n,e,r],[n,e,s],[n,a,s],[n,a,r],r,e),this.quad([o,e,s],[o,e,r],[o,a,r],[o,a,s],-s,e),this.quad([o,a,r],[n,a,r],[n,a,s],[o,a,s],o,-r),this.quad([o,e,s],[n,e,s],[n,e,r],[o,e,r],o,s)}obox(o,e,s,n,a,r,u,l){const i=-n,c=s,h=a/2,f=r/2,v=(m,y)=>[o+s*m+i*y,e+n*m+c*y],d=v(-h,-f),p=v(h,-f),g=v(h,f),x=v(-h,f),w=(m,y)=>this.quad([m[0],u,m[1]],[y[0],u,y[1]],[y[0],l,y[1]],[m[0],l,m[1]],0,u);w(p,d),w(g,p),w(x,g),w(d,x),this.quad([d[0],l,d[1]],[x[0],l,x[1]],[g[0],l,g[1]],[p[0],l,p[1]],0,0)}horizontal(o,e,s=!0,n,a=[]){const r=[...o];for(const f of a)r.push(...f);const u=o.map(f=>new ot(f[0],f[1])),l=a.map(f=>f.map(v=>new ot(v[0],v[1]))),i=g1.triangulateShape(u,l),c=s?[0,1,0]:[0,-1,0],h=this.vertexCount;for(const f of r){const v=n?n(f[0],f[1]):[f[0],f[1]];this.vertex([f[0],e,f[1]],c,v[0],v[1])}for(const f of i){const v=r[f[0]],d=r[f[1]],p=r[f[2]];(d[0]-v[0])*(p[1]-v[1])-(d[1]-v[1])*(p[0]-v[0])<0===s?this.tri(h+f[0],h+f[1],h+f[2]):this.tri(h+f[0],h+f[2],h+f[1])}}merge(o){const e=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const s of o.idx)this.idx.push(s+e)}build(){const o=new _t;o.setAttribute("position",new Oe(this.pos,3)),o.setAttribute("normal",new Oe(this.nor,3)),o.setAttribute("uv",new Oe(this.uv,2)),o.setAttribute("aSeed",new Oe(this.seeds,1));for(const e of Object.keys(this.extra))o.setAttribute(e,new Oe(this.extra[e],this.extraSize[e]));return o.setIndex(this.vertexCount>65535?new pn(this.idx,1):new vn(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function B1(t,o,e){const s=o[0]-t[0],n=o[1]-t[1],a=o[2]-t[2],r=e[0]-t[0],u=e[1]-t[1],l=e[2]-t[2];let i=n*l-a*u,c=a*r-s*l,h=s*u-n*r;const f=Math.hypot(i,c,h)||1;return i/=f,c/=f,h/=f,[i,c,h]}const Dn=()=>Le({key:"eva-pressed-clay",surface:Es+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${ge(Ge.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${ge(Ge.face.porch)};
  bool tread=face==${ge(Ge.face.tread)};
  float approach=smoothstep(${ge(Ge.blendStart)},${ge(Ge.end)},uv.x);
  float pitch=(porch||tread)?${ge(Ge.porch.pitch)}:${ge(Ge.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${ge(Ge.porch.halfJoint)}:mix(${ge(Ge.clay.halfJoint)},${ge(Ge.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${ge(Ge.clay.halfBand)} && abs(uv.y)<=1.){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),Tn=()=>Le({key:"eva-lime",surface:`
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
}`}),Cn=()=>Le({key:"eva-earth",surface:`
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
}`}),go=tt(Ot(0,0),[22.77,45.73]),Io=(t,o=0)=>ae(go,t,-o);function t0(t,o){const[e,s]=We(go,t,o);return[e,-s]}const o0=t=>.85-.04*ko((t-2)/42,0,1),Yt=[1.35,2.8],T0=Yt[0]-.38,wo=t=>{const o=ko((1.56-t)/.56,0,1);return Yt[0]-(Yt[0]-T0)*o*o},An=(t,o)=>Fe(t)-.39*ko((o-1)/4.3,0,1);function Ra(t,o){const[e,s]=t0(t,o);if(!(e<-2||e>53||s<-2.4||s>10.5)){if(e>44){const[n,a]=Po(t,o);if(n>=wo(a)&&n<=Yt[1]&&a>=1&&a<=5.3)return An(n,a);if(n<=0&&Math.abs(a)<=1)return o0(e)}if(s<=1.85||Kt(t,o)[0]<=2&&e<2)return o0(e)}}function Ga(t,o){const[e,s]=t0(t,o);if(e<-1.45||e>53||s<-1.83||s>10.5)return!1;if(e<47.75&&s<1.72)return!0;if(e<2){const[r,u]=Kt(t,o);return r<2.35&&Math.abs(u)<.77}if(e<44)return!1;const[n,a]=Po(t,o);return n<=.05&&Math.abs(a)<.76||n>wo(a)+.2&&n<Yt[1]-.2&&a>.65&&a<5.05}function Ia(t){const o=new Lt;o.name="D2";const e=Le({key:"dali-asphalt",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  float grit=vnoise2(wp.xz*195.);
  float cloud=fbm2(wp.xz*1.9);
  float tar=vnoise2(wp.xz*33.);
  float wear=smoothstep(.32,.77,cloud+.22*(tar-.5));
  float line=abs(mod(uv.x-2.+1.24,2.48)-1.24);
  float ink=min(max(line-.035,max(2.12-uv.y,uv.y-6.4)),
                max(line-.22,abs(uv.y-2.12)-.04));
  float paint=(1.-smoothstep(-.012,.02,ink))*step(1.75,uv.x)*step(uv.x,44.42);
  s.albedo=mix(vec3(.123,.127,.134),vec3(.245,.235,.216),wear);
  s.albedo=mix(s.albedo,vec3(.73,.72,.68),paint*smoothstep(.15,.54,tar));
  s.albedo*=.68+.55*grit+.12*tar;
  s.rough=.93;
  s.height=.002*grit+.001*tar;
  return s;
}`}),s=new Map;function n(w){return s.has(w)||s.set(w,new Re),s.get(w)}function a(w,m,y=o0(w)){const[M,b]=Io(w,m);return[M,y,b]}const r=[[-70,2],[-2,2],[...t0(...Ot(2,-1.03))],[...t0(...Ot(2,1.03))],[2,6.49],[44,6.49],[...t0(...n0(0,-1))],[...t0(...n0(0,1))],[...t0(...n0(0,3.6))],[51,2],[105,2]];for(let w=1;w<r.length;w++){const[m,y]=r[w-1],[M,b]=r[w];n(e).quadUV(a(m,-2.4),a(M,-2.4),a(M,b),a(m,y),[m,-2.4],[M,-2.4],[M,b],[m,y]),n(t.stucco).quad(a(m,y),a(M,b),a(M,b,0),a(m,y,0))}function u(w,m,y,M,b,z,D){const[W,F]=Io((m+y)/2,(M+b)/2);n(w).obox(W,F,go.ax,go.az,y-m,b-M,z,D)}for(let w=-70;w<105;w++){const m=o0(w);u(t.painted,w,w+1,-2.46,-2.19,0,m+.12),u(t.stucco,w,w+1,-2.65,-2.4,m+.1,m+.42),u(t.foliageCore,w,w+1,-3.8,-2.36+.035*Math.sin(w*2),m+.4,m+1.96+.05*Math.sin(w))}const l=Be(2269),i=new mn(new m1(1,1),t.foliageCore,352),c=new ds;for(let w=0;w<16;w++){const m=-64+w*11+l()*3,y=6+l()*5;u(t.bark,m-.17,m+.17,-5.78,-5.44,0,y);for(let M=0;M<22;M++){const b=M*2.4,[z,D]=Io(m+Math.min(2.4,M*.23)*Math.sin(b),-5.6+Math.min(2.4,M*.23)*Math.cos(b));c.position.set(z,y-1.6+l()*3.6,D),c.scale.set(1.1+l(),1.35+l()*1.7,1.1+l()),c.rotation.set(.22*l(),b,.33*l()),c.updateMatrix(),i.setMatrixAt(w*22+M,c.matrix)}}i.name="D2-west-screen",i.castShadow=i.receiveShadow=!0,o.add(i);for(const[w,m]of[[-160,-24],[50,180]])n(t.lawn).quad(a(w,-35,-.12),a(m,-35,-.12),a(m,48,-.12),a(w,48,-.12));for(const[w,m]of[[-70,-2],[51,105]])n(t.lawn).quad(a(w,2),a(m,2),a(m,6.5),a(w,6.5));for(const w of[-69,103])u(t.lawn,w-1,w+1,2,14,0,.78),u(t.foliageCore,w-1,w+1,2,14,.79,2.55);for(let w=2;w<44;w++){const m=o0(w);if(u(t.painted,w,w+1,6.46,6.58,0,m+.1),w>=3&&w<40){const y=M=>o0(M)-.23*ko((35.5-M)/16,0,1);Et(n(t.lawn),[a(w,6.58,m+.04),a(w+1,6.58,o0(w+1)+.04),a(w+1,9.1,y(w+1)),a(w,9.1,y(w))],0,0)}}for(const[w,m]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[y]=t0(w,m),M=6.78,b=o0(y);u(t.stucco,y-.14,y+.14,M-.14,M+.14,b-.04,b+.052);const z=(D,W,F,U)=>u(D,y-W,y+W,M-W,M+W,b+F,b+U);z(t.ironBlack,.1,0,.29),z(t.ironBlack,.049,.27,2.65),z(t.ironBlack,.17,2.65,2.72),z(t.lanternPane,.135,2.72,3.09);for(const D of[-.14,.14])for(const W of[-.14,.14])u(t.ironBlack,y+D-.013,y+D+.013,M+W-.013,M+W+.013,b+2.72,b+3.09);z(t.ironBlack,.2,3.09,3.15),z(t.ironBlack,.13,3.15,3.2)}for(const w of[-1,1]){const m=(W,F,U)=>{const[Y,ue]=Ot(W,F*w);return[Y,U,ue]},y=w<0?-2:2,M=m(2,1.08,.87),b=m(6.4,1.1,.94),z=a(y,6.49,.89),D=a(y,2,.87);if(w>0){const W=m(6.4,2.22,.938);Et(n(t.lawn),[M,z,W,b],0,0)}else Et(n(t.lawn),[D,M,b,z],0,0)}const[h,f]=Yt,v=n(Dn());function d(w,m,y=An(w,m)){const[M,b]=n0(w,m);return[M,y,b]}const p=n(t.painted),g=n(Cn()),x=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let w=1;w<x.length;w++){const m=x[w-1],y=x[w],M=wo(m),b=wo(y);if(v.quadUV(d(M,m),d(b,y),d(f,y),d(f,m),[M,m],[b,y],[f,y],[f,m]),y<=3.6){const z=(D,W)=>d(D,W,.88-.001*D);g.quad(z(T0,m),z(T0,y),z(b,y),w===1?z(b,y):z(M,m))}for(const[z,D]of[[M-.1,b-.1],[f,f]]){const W=(F,U)=>d(F,U,.93);p.quad(W(z,m),W(D,y),W(D+.1,y),W(z+.1,m)),p.quad(d(z,m,0),d(D,y,0),W(D,y),W(z,m)),p.quad(W(z+.1,m),W(D+.1,y),d(D+.1,y,0),d(z+.1,m,0)),w===1&&p.quad(d(z,m,0),W(z,m),W(z+.1,m),d(z+.1,m,0)),w===x.length-1&&p.quad(W(D,y),d(D,y,0),d(D+.1,y,0),W(D+.1,y))}}Et(n(t.lawn),[d(0,5.3,.41),d(0,10,.41),d(2.9,10,.41),d(2.9,5.3,.41)],0,0),Et(n(t.lawn),[d(0,3.6,.83),d(0,5.3,.83),d(h-.1,5.3,.83),d(h-.1,3.6,.83)],0,0),n(t.stucco).quad(d(h,5.3),d(h,5.3,0),d(f,5.3,0),d(f,5.3)),g.quad(d(0,3.6,.88),d(0,3.6,0),d(h-.1,3.6,0),d(h-.1,3.6,.88)),g.quad(d(0,1,0),d(0,3.6,0),d(0,3.6,.88),d(0,1,.88));for(const[w,m]of s){const y=new Ie(m.build(),w);y.name="D2-"+w.name,y.receiveShadow=!0,y.castShadow=w!==e&&m!==v,o.add(y)}return o}const Zt=(t,o,e)=>new Z(o*Math.cos(t),e,o*Math.sin(t));function En(t,o,e,s){function n(l,i,c){e(l,i,.005,.0015,3);const h=t()*.5;for(let f=0;f<11;f++){const v=f*2.4+i.x*.9,d=f%2===0||o>=.75,p=.06+t()*.085,g=.023+t()*.025,x=.035+t()*.086,w=.045+t()*.075,m=h+.18*t();d&&s(l.clone().lerp(i,f/10),v,p,g,x,w,m)}if(c&&t()<.34)for(let f=0;f<6;f++)s(i,f*1.047,.044,.03,.055+t()*.029,.025,c)}function a(l,i,c,h,f=0){for(let v=0;v<8;v++){const d=v*2.4+i,p=l.clone().add(Zt(d,h*.58,c*(.34+t()*.31)));e(l,p,.017,.006,5);for(let g=0;g<5;g++){const x=d+g*.91-1.82,w=p.clone().add(Zt(x,h*(.34+t()*.45),c*(.08+t()*.35)));n(p,w,f)}}}function r(l,i,c,h){e(l,i,.026,.017),e(i,c,.018,.009);for(let f=0;f<8;f++){const v=c.clone().lerp(i,t()**2),d=v.clone().add(Zt(2.4*f,.19+t()*.24,t()*.45-.12));e(v,d,.009,.004,4);for(let p=0;p<4;p++)n(d,d.clone().add(Zt(p*1.57,.12+t()*.15,t()*.43-.22)),h)}}function u(l,i,c){e(l,i,.133,.085,9);for(const h of c)e(i,h,.078,.051,9);for(let h=0;h<13;h++){const f=c[h%c.length],v=f.clone().add(Zt(h*2.4,.23+t()*.23,.04+t()*.2)),d=v.clone().add(Zt(h*2.4+.38,.39+t()*.64,.11+t()*.84));e(f,v,.042,.03),e(v,d,.03,.013);for(let p=0;p<12;p++){const g=d.clone().add(Zt(p*2.4,.52,t()*.83-.31));e(d,g,.014,.004,4);for(let x=0;x<6;x++)n(g,g.clone().add(Zt(x,.28,t()*.55-.26)),0)}}}return{climber:r,shrub:a,tree:u}}function qe(t,o,e){const[s,n]=Ot(t,o);return new Z(s,e,n)}const mt=t=>[t.x,t.y,t.z];function nt(t,o,e,s,n=s,a=6){const r=e.clone().sub(o).normalize(),u=r.clone().cross(Math.abs(r.y)>.9?new Z(1,0,0):new Z(0,1,0)).normalize(),l=r.clone().cross(u),i=c=>u.clone().multiplyScalar(Math.cos(c*2*Math.PI/a)).addScaledVector(l,Math.sin(c*2*Math.PI/a));for(let c=0;c<a;c++){const h=i(c),f=i(c+1);if(a>=6&&s>=.01)for(const[v,d,p]of[[o,s,-1],[e,n,1]]){const g=mt(r.clone().multiplyScalar(p)),x=t.vertex(mt(v),g,0,0),w=m=>t.vertex(mt(v.clone().addScaledVector(m,d)),g,m.dot(u)*d,m.dot(l)*d);t.tri(x,w(p>0?h:f),w(p>0?f:h))}t.quad(mt(o.clone().addScaledVector(h,s)),mt(o.clone().addScaledVector(f,s)),mt(e.clone().addScaledVector(f,n)),mt(e.clone().addScaledVector(h,n)))}}function _a(t,o,e,s){const n=t.outline,a=n.length;function r(w,m){return n.map(([y,M],b)=>{const z=n[(b+a-1)%a],D=n[(b+1)%a],[W,F]=zo(y-w*Math.sign(D[1]-z[1]),M+w*Math.sign(D[0]-z[0]));return[W,m,F]})}const u=t.height,l=t.wall,i=u-.052,c=r(.012,0),h=r(.012,u-.04),f=r(0,u-.04),v=r(0,u),d=r(l,u),p=r(l,i);function g(w,m,y){for(let M=0;M<a;M++){const b=(M+1)%a;w.quad(m[M],y[M],y[b],m[b])}}g(o,c,h),g(e,h,f),g(e,f,v),g(e,v,d),g(o,d,p);function x(w,m,y){const M=m.map(b=>w.vertex(b,[0,y,0],b[0],b[2]));for(const[b,z,D]of g1.triangulateShape(m.map(([W,,F])=>new ot(W,F)),[]))w.tri(M[b],M[y>0?D:z],M[y>0?z:D])}return x(s,p,1),x(o,c,-1),i}function La(t,o,e,s){const{width:n,bottom:a,height:r,projection:u,bars:l,mid:i,frame:c}=t;function h(p,g,x,w,m,y,M){const b=(z,D)=>{const[W,F]=ae(c,i+z,-D);return[W,M,F]};Et(p,[b(g,m),b(g,w),b(x,w),b(x,m)],M-y)}const f=n/2,v=u,d=a+r;h(s,-f-.07,f+.07,0,v+.035,a-.055,a),h(o,-f,f,0,.038,a,d);for(const p of[-f,0,f])h(o,p-.025,p+.025,.038,.073,a,d);for(let p=a+.045;p<d-.05;p+=.088)for(const g of[-1,1]){const x=g*f/2;h(o,x-f/2+.028,x+f/2-.028,.038,.06,p,p+.078)}for(let p=0;p<l;p++){const g=-f+p*n/(l-1);h(e,g-.012,g+.012,v-.012,v+.012,a,d)}for(const p of[-1,1]){const g=p*f;h(e,g-.012,g+.012,v/2-.012,v/2+.012,a,d);for(const x of[a+.04,a+.48,d-.1])h(e,g-.016,g+.016,.065,v-.012,x,x+.03)}for(const p of[a+.04,a+.48,d-.1])h(e,-f-.025,f+.025,v+.012,v+.04,p,p+.03)}function Fa(t,o){const e=new Lt;e.name="MP2";const s=new Map;function n(c){return s.has(c)||s.set(c,new Re),s.get(c)}const a=new Re,r=n("bark");function u(c,h,f,v,d,p,g){const x=new Z(Math.cos(h),0,Math.sin(h)),w=new Z(-x.z,0,x.x);a.seed=g;const m=(y,M)=>mt(c.clone().addScaledVector(x,f*y).addScaledVector(w,v*M).add(new Z(0,d*y-p*y*y-.26*v*Math.abs(M),0)));for(const y of[-1,1])a.quad(m(0,0),m(.48,0),m(.48,y),m(0,y*.03)),a.quad(m(.48,0),m(1,0),m(1,y*.035),m(.48,y))}for(const c of Ds){const h=_a(c,n("stucco"),n("coping"),n("soilMound")),f=c.planting;for(let v=0,d=f.along[0];d<=f.along[1]+1e-6;d+=f.spacing,v++){const p=Be(u0(c.id+"-"+v)),[g,x]=zo(d,f.across),w=new Z(g,h-.009,x);if(f.kind==="mixed"&&v%2)for(let m=0;m<30;m++)u(w,m*2.4,.09+.16*p(),.012+.015*p(),.34+.37*p(),.075+.22*p(),.35+.35*p());else{const m=En(p,o,(M,b,z,D,W)=>nt(r,M,b,z,D,W),u),y=f.scale*(c.id==="south-lane-right-far-bed"&&v===0?.42:.68);m.shrub(w,p()*6.28,f.scale*f.heightScale*(.93+.16*p()),y)}}}for(const c of Mn)La(c,n("timberDark"),n("ironBlack"),n("terracotta"));const l=Le({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});l.side=Xt;function i(c,h,f){const v=new Ie(h.build(),f);v.name="MP2-"+c,v.castShadow=v.receiveShadow=!0,e.add(v)}i("leaves",a,l);for(const[c,h]of s)i(c,h,t[c]);return e.userData.dispose=()=>{e.removeFromParent();for(const c of e.children)c instanceof Ie&&c.geometry.dispose();l.dispose()},e}const Vt=.5,f0=qt.steps.end+.65;function ja(t,o){const e=[],s=([se,de],he)=>[se,he,de],n=(se,de,he)=>s(ae(t,se,de),he),a=(se,de,he)=>s(ae(o,se,de),he),r=qt.steps.width/2,u=qt.steps.risers[0],l=qt.steps.end,i=b0.planter.ring,c=s(i[5],0),h=s(i[4],0),f=s(i[3],0),v=n(u,-r,0),d=n(l,-r,Vt),p=n(f0,-r,Vt),g=n(f0,r,Vt),x=a(_e.end,_e.across[1],Vt),w=a(_e.end,1.05,Vt),m=[-139.4,Vt,99.8],y=[-141.1,0,99.8],M=n(f0+1.6,-r,0),b=(se,de,he,C)=>e.push([se,de,he],[se,he,C]);b(v,d,m,c),e.push([c,m,h],[h,m,f]),e.push([f,m,w]),b(d,p,y,m),e.push([p,M,y],[y,w,m]);const z=s(n0(Je,-1),Fe(Je)),D=34.18,W=s(n0(D,-1),Fe(D)),F=s(n0(D,-1.45),0);e.push([y,z,w],[y,F,z],[z,F,W]),b(f,w,x,a(.62,_e.across[1],0));const U=n(l,r,Vt),Y=n(f0,1.6,0);b(d,U,g,p),b(p,g,n(f0+1.6,r,0),M),b(U,g,Y,n(u,r,0)),e.push([g,Y,n(f0+1.6,r,0)]);const ue=e.map(([se,de,he])=>{const C=de[0]-se[0],j=de[2]-se[2],ee=he[0]-se[0],le=he[2]-se[2],me=C*le-j*ee,ye=de[1]-se[1],Ae=he[1]-se[1],Ee=(j*Ae-ye*le)/me,we=(ye*ee-C*Ae)/me,P=Math.hypot(Ee,1,we),N=[Ee/P,1/P,we/P];return{a:se,b:de,c:he,dx:C,dz:j,ex:ee,ez:le,det:me,normal:N}});return{height(se,de){if(!(se<-146||se>-135||de<87||de>102))for(const{a:he,b:C,c:j,dx:ee,dz:le,ex:me,ez:ye,det:Ae}of ue){const Ee=((se-he[0])*ye-(de-he[2])*me)/Ae,we=((de-he[2])*ee-(se-he[0])*le)/Ae;if(Ee>=-1e-8&&we>=-1e-8&&Ee+we<=1+1e-8)return(1-Ee-we)*he[1]+Ee*C[1]+we*j[1]}},draw(se){for(const{a:de,b:he,c:C,det:j,normal:ee}of ue){const le=me=>se.vertex(me,ee,me[0],me[2]);se.tri(le(de),le(j<0?he:C),le(j<0?C:he))}}}}const[Na,eo]=W0,Wa=`
  vec2 offsetMP=wp.xz-vec2(${ge(e0.ox)},${ge(e0.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${ge(e0.ax)},${ge(e0.az)})),
               dot(offsetMP,vec2(${ge(e0.cx)},${ge(e0.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${ge(k0.paving.along[0])} && mp.x<${ge(W0[0].a)} &&
       mp.y>=${ge(k0.paving.across[0])} && mp.y<=${ge(k0.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${W0.map(({a:t,b:o,l:e,r:s,t:n,s:a})=>`
    if(mp.x>=${ge(t)} && mp.x<${ge(o)}) bounds=mix(vec2(${ge(e)},${ge(n)}),vec2(${ge(s)},${ge(a)}),(mp.x-${ge(t)})/${ge(o-t)});`).join("")}
    bool apron=mp.x>=${ge(Eo.along[0])} && mp.x<${ge(Eo.along[1])} && mp.y<${ge(Eo.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${ge(Ko.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${ge(eo.a)} && mp.x<${ge(eo.b)})
        right=mix(${ge(Na.s)},right,smoothstep(${ge(eo.a)},${ge(eo.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${ge(Ko.columns)}*pitch/(right-bounds.x),mp.x-${ge(W0[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,$1=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],Ua=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],qn=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],y1=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],S1=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],M1=Ua;function To(t){const[o,e,s,n]=Ps(t);return(a,r,u=0)=>{if(a<o-u||a>s+u||r<e-u||r>n+u)return!1;if($t(a,r,t))return!0;if(u>0){for(let l=0,i=t.length-1;l<t.length;i=l++)if(yn(a,r,...t[i],...t[l])<u)return!0}return!1}}const Va=To(M1),Ba=To(y1),$a=To(qn),Oa=To(S1);function o1(t,o){return $a(t,o)||Oa(t,o)}function Ha(){const t=document.createElement("canvas");t.width=2048,t.height=1024;const o=t.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const e=1024/24;function s(r,u){o.beginPath();for(const[l,i]of r)o.lineTo(l,i);o.closePath(),o.fillStyle=u,o.fill()}function n(r,u){o.strokeStyle=u,o.lineWidth=r,o.stroke()}for(const[r,u,l,i,c]of[[0,-189,8,M1,qn],[1024,-141,80,y1,S1]]){if(o.save(),o.beginPath(),o.rect(r,0,1024,1024),o.clip(),o.setTransform(e,0,0,e,r-u*e,-l*e),o.lineJoin="round",!r){const h=D1.surfaces.find(f=>f.id==="north-pool-lawn");s(h.outline,"#004000");for(const f of D1.surfaces)if(f.finish==="crazy-paving"){f.outline&&s(f.outline,"#400000");for(const v of f.lines??[]){o.beginPath();for(const[d,p]of v)o.lineTo(d,p);n(f.width,"#400000")}}}s(c,"#00ff00"),n(.1,"rgba(0,255,115,0.42)"),s(i,"#ffff00"),n(.055,"#00ff00"),o.globalCompositeOperation="lighter";for(let h=0;h<8;h++)n(.72+h*.03,"#00000e");o.restore()}const a=new w1(t);return a.flipY=!1,a.generateMipmaps=!1,a.minFilter=$0,a}const[_o,O1]=Bt.gateway.points,_0=tt(Bt.lane.from,[Bt.lane.to[0]-Bt.lane.from[0],Bt.lane.to[1]-Bt.lane.from[1]]),U0=tt(_o,[O1[0]-_o[0],O1[1]-_o[1]]),Rn=-We(U0,_0.ox,_0.oz)[1]/(U0.cx*_0.ax+U0.cz*_0.az),et=tt(ae(_0,Rn,0),[U0.cx,U0.cz]),Ze=tt(Mt.foot,[Mt.toward[0]-Mt.foot[0],Mt.toward[1]-Mt.foot[1]]),Ce=.6,ct=Mt.end,i0=Mt.risers,{foot:Lo,toward:H1}=qt.steps,H0=tt(Lo,[H1[0]-Lo[0],H1[1]-Lo[1]]),St=tt(B0.axis.origin,B0.axis.along),k1={id:"elena-south",name:"Calle Elena (south)",pts:[B0.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},Nt=tt(_e.foot,[_e.toward[0]-_e.foot[0],_e.toward[1]-_e.foot[1]]),Gn=ja(H0,Nt),z1=15.8,D0=[-154.45,99.4],xo=ae(Nt,z1,0),$e=tt(D0,[xo[0]-D0[0],xo[1]-D0[1]]),gt=Math.hypot(xo[0]-D0[0],xo[1]-D0[1]),In={id:"eva-west",name:"Calle Eva",pts:[k1.pts[3],_e.foot,ae(Nt,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},_n={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],D0],hw:.85,front:2.3,walk:[0,99],kind:2},Ct=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[Bt.lane.from,Bt.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},k1,_n,In],Ue=tt(wt.frame.origin,wt.frame.along),pt=wt.frame.length,Te=wt.frame.halfWidth,De=wt.level.rise,V0=De+2.65,ho=.087,bo=.94,C0=.94,P1=wt.doors.map(t=>{const o=Math.max(t.along,wt.level.rampLength+C0+.26+t.width/2),e=t.width/2+.26+C0/2;return{...t,along:o,bays:[o-e,o+e]}});function n1(t,o,e=0){return Math.abs(o)<=Te+bo-e&&P1.some(s=>s.side*o>0&&s.bays.some(n=>Math.abs(n-t)<C0/2-e))}const to=l0.points.map(([t,o])=>We(Ue,t,o)),Ye={a0:pt,a1:(to[0][0]+to[1][0])/2,hw:Math.abs(to[0][1]-to[1][1])/2},Ya={a0:-1.6},at={a0:Ye.a1,a1:Ye.a1+5,hw:1.7,path:.95},Ke=tt([-170.75,68.45],[.3,.954]),yt=1.15,it=7.4,Ne=1.45,Dt=Ce+2.85,s1=[-176.66,20.09],a1=[-128.57,91.95],Xa=-.16,ze={x0:-185,x1:-168.3,z0:10.6,z1:29.4},rt=[{id:"walk-apron",f:Ue,a0:Ya.a0,a1:.02,c0:-Te,c1:Te,kind:1,y:0},{id:"walkway",f:Ue,a0:0,a1:pt,c0:-Te,c1:Te,kind:2,y:De},{id:"walk-court",f:Ue,a0:Ye.a0,a1:Ye.a1,c0:-Ye.hw,c1:Ye.hw,kind:2,y:De},{id:"miguel",f:Ke,a0:0,a1:it,c0:-Ne,c1:Ne,kind:2,y:Ce},{id:"junction",f:tt([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:Ue,a0:at.a0,a1:at.a1-.5,c0:-.95,c1:at.path,kind:1,y:De},{id:"miguel-return",f:$e,a0:-.25,a1:gt,c0:-1.27,c1:1.27,kind:2,y:Ce}];function Ka(t,o){if(t<0)return 0;const{rampAcross:e,rampLength:s,risers:n}=wt.level;return o>e[0]?Math.min(1,t/s)*De:De*n.filter(a=>t>=a).length/n.length}function Za(t,o){return t<0?0:t>=_e.end?.5+(Ce-.5)*Math.min(1,(t-_e.end)/(z1-_e.end)):o>=_e.across[0]&&o<=_e.across[1]?.5*_e.risers.filter(e=>t>=e).length/_e.risers.length:.5*t/_e.end}function Ln(t,o){const e=za(t,o);if(e!==void 0)return e;const s=Rs(t,o);if(s!==void 0)return s;const n=Ra(t,o);if(n!==void 0)return n;const[a,r]=We(Ue,t,o);if(a>=0&&a<=pt&&Math.abs(r)<=Te)return Ka(a,r);if(n1(a,r))return De+ho;if(a>pt&&a<=Ye.a1&&Math.abs(r)<=Ye.hw||a>Ye.a1&&a<=at.a1+.3&&Math.abs(r)<=at.hw+.3)return De;const[u,l]=We(H0,t,o);if(u>=0&&u<=qt.steps.end&&Math.abs(l)<=qt.steps.width/2)return Vt*qt.steps.risers.filter(w=>u>=w).length/qt.steps.count;const i=Gn.height(t,o);if(i!==void 0)return i;const[c,h]=We(Ze,t,o);if(c>0&&Math.abs(h)<2.2)return c>=ct?Ce:h>=Mt.across[0]?Ce*i0.filter(w=>c>=w).length/i0.length:Ce*c/ct;const[f,v]=We(Nt,t,o);if(f>=0&&f<z1+1.1&&Math.abs(v)<1.1)return Za(f,v);const[d,p]=We($e,t,o);if(d>-.5&&d<=gt&&Math.abs(p)<1.4)return Ce;const[g,x]=We(Ke,t,o);return g>-1&&g<it+1&&Math.abs(x)<2||c0(_n,t,o).d<2?Ce:0}function c0(t,o,e){let s={d:1/0,s:0,side:0},n=0;for(let a=0;a+1<t.pts.length;a++){const r=t.pts[a],u=t.pts[a+1],l=u[0]-r[0],i=u[1]-r[1],c=Math.hypot(l,i);let h=((o-r[0])*l+(e-r[1])*i)/(c*c);h=Math.max(0,Math.min(1,h));const f=r[0]+l*h,v=r[1]+i*h,d=Math.hypot(o-f,e-v);d<s.d&&(s={d,s:n+h*c,side:Math.sign(l*(e-r[1])-i*(o-r[0]))}),n+=c}return s}function dt(t,o,e,s=0){const[n,a]=We(t.f,o,e);return n>=t.a0-s&&n<=t.a1+s&&a>=t.c0-s&&a<=t.c1+s}function At(t,o,e,s,n){return[ae(t,o,s),ae(t,e,s),ae(t,e,n),ae(t,o,n)]}function Qa(t,o){const e=[];for(let s=0;s+1<t.pts.length;s++){const n=t.pts[s],a=t.pts[s+1],r=a[0]-n[0],u=a[1]-n[1],l=Math.hypot(r,u),i=r/l,c=u/l,h=-c*o,f=i*o,v=.02;if(e.push([[n[0]-i*v+h,n[1]-c*v+f],[a[0]+i*v+h,a[1]+c*v+f],[a[0]+i*v-h,a[1]+c*v-f],[n[0]-i*v-h,n[1]-c*v-f]]),s>0){const d=[];for(let p=0;p<16;p++){const g=p/16*Math.PI*2;d.push([n[0]+Math.cos(g)*o,n[1]+Math.sin(g)*o])}e.push(d)}}return e}const Ja=new kt(Ue.ox,Ue.oz,Ue.ax,Ue.az),Fn=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function Y1(t=new be(1,1,1),o="stucco"){return Le({key:o,uniforms:{uTint:{value:t},uWalkF:{value:Ja},uStains:Se.uStains},surface:Fn+`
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
}`})}function er(){return Le({key:"painted",surface:Fn+`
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
}`})}const jn=`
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
`;function tr(t){return Le({key:"ground",physical:!0,uniforms:{...t,uPoolPlan:{value:Ha()}},surface:jn+Cs+qs+`
uniform vec4 uLaneA[${He.segments}]; uniform vec4 uLaneB[${He.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${He.rectangles}]; uniform vec4 uRectB[${He.rectangles}]; uniform vec4 uRectC[${He.rectangles}];
uniform vec4 uMatA[${He.mats}];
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
  vec2 laneAxis = normalize(uElenaGrid.zw - uElenaGrid.xy);
  vec2 delta = p - uElenaGrid.xy;
  vec2 grid = vec2(dot(delta,laneAxis), dot(delta,vec2(-laneAxis.y,laneAxis.x)));
  float clayEdge = 10.0;
  float apronEdge = 10.0;
  float best = 9.0;
  for (int i = 0; i < ${He.segments}; i++) {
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
  for (int i = 0; i < ${He.rectangles}; i++) {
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
  vec2 riseStart = p-uCervantesRise.xy;
  vec2 uphill = normalize(uCervantesRise.zw-uCervantesRise.xy);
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
    kind=eva.x<${ge(Ge.ramp.end)} && eva.y>=${ge(Ge.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${ge(Ge.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${ge(vt.miguelInset)};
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
    float pitch = upperEva ? ${ge(Ge.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${ge(vt.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${ge(vt.aggregate)} : 0.115;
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
  for (int i = 0; i < ${He.mats}; i++) {
    if (uMatA[i].z <= 0.0) continue;
    vec2 q = p - uMatA[i].xy;
    float ca = cos(uMatA[i].w), sa = sin(uMatA[i].w);
    vec2 m = vec2(ca * q.x + sa * q.y, -sa * q.x + ca * q.y);
    vec2 hlf = vec2(uMatA[i].z, uMatAcross[i]);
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
  ${Wa}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function or(t="terracotta"){return Le({key:t,surface:jn+`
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
}`})}function nr(){return Le({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function sr(){return Le({key:"roof",surface:`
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
}`})}function oo(t=new be(.28,.14,.07),o="timber"){return Le({key:o,physical:!0,uniforms:{uTone:{value:t}},surface:`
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
}`})}function r1(t,o){return Le({key:o,uniforms:{uIron:{value:t}},surface:`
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
}`})}function ar(){return Le({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function rr(){const t=Le({key:"awning",surface:`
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
}`});return t.side=Xt,t}function Fo(t="leaves",o=.55){const e=Le({key:t,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return e.side=Xt,e}function X1(t=new be(.2,.15,.11),o="bark"){return Le({key:o,uniforms:{uBark:{value:t}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function ir(){return Le({key:"pot",surface:`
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
}`})}function yo(t=null,o=new be(.78,.78,.74),e="ceramic"){return Le({key:e,physical:!0,params:t?{map:t}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function cr(){return Le({key:"coping",surface:`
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
}`})}function lr(){return Le({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function ur(){return Le({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function fr(){return Le({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function hr(){return Le({key:"water",physical:!0,surface:`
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
}`})}function dr(){return Le({key:"pooltile",physical:!0,surface:`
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
}`})}function K1(t=6){return Le({key:"lanternglass",uniforms:{uGlow:{value:t}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function pr(){const t=Le({key:"lanternpane",transparent:!0,surface:`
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
}`});return t.transparent=!0,t.depthWrite=!1,t.side=Xt,t}function w0(t,o){return Le({key:o,uniforms:{uCloth:{value:t}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function vr(){return Le({key:"coir",surface:`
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
}`})}function mr(){return Le({key:"soilmound",surface:`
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
}`})}const i1=.026,Nn=46,r0=Nn*i1/2;function gr(t,o){const e=document.createElement("canvas");e.width=1536,e.height=192;const s=e.getContext("2d");s.fillStyle="#151814",s.fillRect(0,0,1536,192),s.fillStyle="#fff4db",s.textAlign="center",s.font="156px serif";const n=new w1(e);n.colorSpace=gn;const a=yo(n,new be(.95,.94,.89),"W1-letters"),r=[],u=[],l=[];let i=13.21,c=0;for(const v of"CALLE DE MIGUEL"){if(v===" "){i-=.09;continue}s.fillText(v,(c+.5)*116,149,88),o("ironBlack",i-.04,i+.04,.97,.991,1.976,2.15);for(const[p,g]of[[0,1],[1,1],[0,0],[1,0]])r.push(...mt(qe(i+(.5-p)*.079,.968,2.063+(g-.5)*.167))),u.push((c+p)*116/1536,g);const d=c*4;l.push(d,d+2,d+1,d+2,d+3,d+1),i-=.085,c++}const h=new _t;h.setAttribute("position",new Oe(r,3)),h.setAttribute("uv",new Oe(u,2)),h.setAttribute("aSeed",new Oe(new Array(r.length/3).fill(0),1)),h.setIndex(l),h.computeVertexNormals(),a.side=Xt;const f=new Ie(h,a);f.name="W1-sign",f.receiveShadow=!0,t.add(f)}function wr(t,o,e,s){const n=e("ironBlack"),a=e("ironGreen");function r(i,c,h,f){const v=f/2;o("lanternPane",i-v*.82,i+v*.82,c-v*.82,c+v*.82,h,h+f*1.32);for(const p of[-1,1])for(const g of[-1,1]){const x=qe(i+p*v*.78,c+g*v*.78,h),w=qe(i+p*v,c+g*v,h+f*1.35);nt(n,x,w,.01),nt(n,w,qe(i,c,h+f*1.87),.018)}o("ironBlack",i-v*.86,i+v*.86,c-v*.86,c+v*.86,h-.014,h+.014),o("ironBlack",i-v*1.15,i+v*1.15,c-v*1.15,c+v*1.15,h+f*1.31,h+f*1.36);const d=(p,g,x)=>mt(qe(i+(p===0||p===3?-g:g),c+(p<2?-g:g),h+f*x));for(let p=0;p<4;p++){const g=(p+1)%4;n.quad(d(g,v*1.15,1.36),d(p,v*1.15,1.36),d(p,.018,1.86),d(g,.018,1.86))}nt(n,qe(i,c,h+f*1.72),qe(i,c,h+f*2.07),.035,.012)}function u(i,c,h,f,v){const d=i-h/2,p=i+h/2;o("painted",d-.055,p+.055,c-.19,c+.08,f-.19,f),o("terracotta",d-.05,p+.05,c-.205,c+.12,f,f+.032),o("painted",d-.07,p+.07,c-.18,c+.08,v,v+.085),o("painted",d-.105,p+.105,c-.21,c+.04,v+.085,v+.14);const g=Math.round(h/.109);for(let x=0;x<=g;x++){const w=d+x*h/g;o("ironGreen",w-.009,w+.009,c-.169,c-.15,f+.03,v)}for(const x of[f+.08,f+.48,f+.56,v-.55,v-.47,v-.04]){o("ironGreen",d-.012,p+.012,c-.178,c-.153,x,x+.021);for(const w of[d,p])o("ironGreen",w-.011,w+.011,c-.16,c+.06,x,x+.021)}}s.forEach(({s:i,face:c,width:h,sill:f,head:v},d)=>{if(d)for(const g of[-1,1]){const x=i+g*h*.25;o("timberBench",x-h*.245,x+h*.245,c+.077,c+.122,f,v);for(const w of[-1,1]){const m=x+w*(h*.25-.032);o("timberDark",m-.029,m+.029,c+.047,c+.079,f,v)}for(let w=f+.09;w<v-.05;w+=.055)o("timberDark",x-h*.25+.061,x+h*.25-.061,c+.064,c+.08,w,w+.043)}if(!d){o("timberBench",i-.405,i+.405,c+.092,c+.122,f,v),o("timber",i-.322,i+.322,c+.07,c+.092,f+.092,v-.1),o("timberBench",i-.295,i+.295,c+.062,c+.07,f+.123,v-.128);for(const x of[-1,1]){const w=i+x*.37;o("timberDark",w-.036,w+.036,c+.035,c+.1,f,v)}for(let x=0;x<48;x++){const w=i-.48+x*.02;o("painted",w,w+.02,c-.064,c+.014,f-.15-.045*Math.sin(Math.PI*(x%12)/12),f)}o("terracotta",i-.5,i+.5,c-.052,c+.119,f-.044,f+.011);for(const x of[-1,1]){const w=i+x*(h/2+.055);o("painted",w-.055,w+.055,c-.047,c+.02,f-.14,v+.043)}const g=[[i-r0,v]];for(let x=0;x<Nn;x++){const w=x*i1-r0,m=i+((x+1)*i1-r0),y=2.59+.122*Math.cos(5.1*w);g.push([i+w,y],[m,y]),o("painted",i+w,m,.804,1.32,y-.006,y+.065),o("coping",i+w,m,.846,.99,y-.043,y-.005)}g.push([i+r0,v]),t1(e("stucco"),p0,.985,1.26,g);return}o("stucco",i-h/2,i+h/2,c,c+.047,f,f+.49),o("stucco",i-h/2,i+h/2,c,c+.047,v-.23,v),o("terracotta",i-h/2,i+h/2,c-.02,c+.06,f+.49,f+.515),o("stucco",i-h/2-.035,i+h/2+.035,c-.148,c+.005,0,f-.19),o("painted",i-h/2-.05,i+h/2+.05,c-.175,c-.14,0,.756),u(i,c,h,f,v),o("timberDark",i-.48,i+.48,c-.011,c+.025,4.18,5.54),u(i,c,.96,4.18,5.54);const p=i+.99;o("ironBlack",p-.05,p+.05,c-.045,c+.02,2.42,2.86),nt(n,qe(p,c,2.56),qe(p,c-.45,2.56),.017);for(let g=0;g<22;g++){const x=w=>qe(p,c-.22+.17*Math.cos(w),2.44+.12*Math.sin(w));nt(n,x(g*.237),x((g+1)*.237),.008)}for(const g of[.093,.303]){const x=w=>qe(p,c-g+.072*Math.cos(w)*(1-w/10),2.485+.067*Math.sin(w)*(1-w/10));for(let w=0;w<20;w++)nt(n,x(.3*w),x(.3*(w+1)),.006)}r(p,c-.44,2.565,.225)}),gr(t,o);for(const[i,c,h]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",i,c,h-.032,h,3.52,3.6),o("stucco",i,c,h-.12,1.93,6.23,6.36),o("coping",i,c,h-.19,h-.12,6.29,6.36);const f=Math.ceil((c-i)/.166);for(let v=0;v<f;v++){const d=i+(v+.5)*(c-i)/f;nt(e("roof"),qe(d,h-.2,6.39),qe(d,1.95,6.54),.083,.071,10)}}nt(e("painted"),qe(19.63,1.046,.59),qe(19.63,1.046,6.28),.044);for(const i of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,i,i+.029),nt(a,qe(19.63,1.046,i),qe(19.63,1.046,i+.029),.05,.05,10);for(let i=0;i<30;i++){const c=-1.93+i*.031,h=2.02+.14*Math.sin(i*Math.PI/30);o("stucco",8.84,9.16,c,c+.031,1.97,h),o("painted",8.8,9.2,c,c+.031,h-.01,h+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),nt(a,qe(9.58,-1.88,1.05),qe(9.58,-1.88,3.58),.057,.034,10),nt(a,qe(9.58,-1.88,1.05),qe(9.58,-1.88,1.37),.14,.07,10),r(9.58,-1.88,3.57,.29);for(let i=0;i<=30;i++){const c=-.905+i*.0314;o("steel",10.046,10.152,c,c+.006,.577,.581)}for(let i=0;i<3;i++)for(let c=0;c<2;c++)o("ironBlack",10.11+i*.06,10.14+i*.06,-1.26+.11*c,-1.17+.11*c,.578,.581);function l(i,c,h,f,v,d){const p=(w,m)=>mt(qe(w,m,S0(w)+d)),g=[p(c,f),p(c,v),p(h,v),p(h,f)];e(i).quad(g[0],g[1],g[2],g[3]);const x=d<=.005?d+.001:d-.0049;for(let w=0;w<4;w++){const m=g[w],y=g[(w+1)%4];e(i).quad([m[0],m[1]-x,m[2]],[y[0],y[1]-x,y[2]],y,m)}}l("ironBlack",8.51,8.89,-.514,-.124,.003),l("pot",8.52,8.88,-.503,-.137,.005);for(let i=0;i<19;i++)l("terracotta",8.535+.018*i,8.539+.018*i,-.49,-.15,.006);l("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[i,c,h,f]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const v=c-f/2,d=c+f/2,p=i-h/2,g=i+h/2;if(l("ironBlack",p,g,v,d,.003),l(i<15?"coping":"ironGreen",p+.012,g-.012,v+.012,d-.012,.005),i>15){for(let x=v+.025;x<d-.018;x+=.016)l("ironBlack",p+.018,g-.018,x,x+.005,.0065);if(i<29)for(let x=p+.025;x<g-.018;x+=.022)l("ironBlack",x,x+.004,v+.018,d-.018,.0075);for(const x of[-.019,.019])l("ironBlack",i-.01,i+.01,c+x-.015,c+x+.015,.009)}else l("ironBlack",i-.013,i+.013,c-.011,c+.011,.007)}}const Z1=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function xr(t,o){const e=new Lt;e.name="W1";const s=new Map;function n(d){return s.has(d)||s.set(d,new Re),s.get(d)}const a=(d,p,g)=>{const[x,w]=d===Do?Pn(p):Ot(d,p);return[x,g,w]},r=(d,p,g,x,w,m,y)=>{if(d==="coping"){Et(n(d),[a(p,x,y),a(p,w,y),a(g,w,y),a(g,x,y)],y-m);return}const[M,b]=Ot((p+g)/2,(x+w)/2);m>0&&n(d).quad(a(p,x,m),a(g,x,m),a(g,w,m),a(p,w,m)),n(d).obox(M,b,p0.ax,p0.az,g-p,w-x,m,y)};function u(d,p,g,x=!0){const w=new Ie(p.build(),g);w.name=d,w.receiveShadow=!0,w.castShadow=x,e.add(w)}const l=new Re;for(let d=1;d<P0.length;d++){const[p,g]=P0[d-1],[x,w]=P0[d],m=d===4?1.12:1.03;l.quad(a(p,-m,g),a(p,m,g),a(x,m,w),a(x,-m,w));for(const y of[-1,1]){if(y<0&&p===10.1)continue;const M=m*y,b=[a(p,M,0),a(x,M,0),a(x,M,w),a(p,M,g)];y<0&&b.reverse(),n("stucco").quad(b[0],b[1],b[2],b[3])}}const i=n("stucco");l.quad(a(10.1,-1.5,.57),a(10.1,-1.03,.57),a(11.5,-1.03,.57),a(11.5,-1.5,.57)),i.quad(a(11.5,-1.5,0),a(10.1,-1.5,0),a(10.1,-1.5,.57),a(11.5,-1.5,.57));function c(d,p,g,x){i.quad(a(d,p,0),a(d,g,0),a(d,g,x),a(d,p,x))}c(2,-1.03,1.03,.85),c(11.5,-1.12,-1.5,.57),c(11.5,1.03,1.12,.57),u("W1-paving",l,o,!1),r("stucco",6.4,10.09,1,1.1,0,.98),r("lawn",6.4,9.99,1.1,2.22,0,.938),r("painted",9.99,10.09,1.1,2.22,0,.98),r("stucco",6.4,9.12,-2.38,-1.01,0,1.05),r("stucco",9.12,10.1,-1.11,-1.01,0,1.055),r("stucco",10,10.1,-2.38,-1.11,0,1.055),r("lawn",9.12,10,-2.38,-1.11,0,1.018),r("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),r("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),r("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),r("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),r("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const d of[-1,1]){const p=d<0?-1.08:.99,g=p+.09,x=n("painted"),w=S0(2)+.023,m=S0(6.4)+.023;x.quad(a(2,p,w),a(2,g,w),a(6.4,g,m),a(6.4,p,m));for(const[y,M,b]of[[2,6.4,g],[6.4,2,p]])x.quad(a(y,b,0),a(M,b,0),a(M,b,S0(M)+.023),a(y,b,S0(y)+.023));x.quad(a(2,p,0),a(2,g,0),a(2,g,w),a(2,p,w)),x.quad(a(6.4,g,0),a(6.4,p,0),a(6.4,p,m),a(6.4,g,m))}r("ironBlack",10.045,10.155,-.91,.045,.565,.578),r("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),r("stucco",11.5,13.5,-2.11,-1.89,0,2.3),r("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const h=(d,p,g,x)=>({left:Ot(d,p),right:Ot(d,g),base:0,top:x});V1(n("painted"),[h(11.5,-.99,-.91,.707),h(24.95,-.99,-.91,.707),h(25.78,-.878,-.758,.8)]),V1(n("soil"),[h(11.5,-1.9,-.94,.69),h(24.95,-1.9,-.94,.69),h(25.78,-1.9,-.82,.69),h(29.65,-1.9,-.82,.69)]),r("painted",11.49,11.6,-1.89,-.99,0,.707),r("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),r("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),r("coping",11.49,11.75,.96,3.31,2.49,2.535),r("coping",11.75,13.652,.96,1.29,2.49,2.535),r("coping",14.848,15.42,.96,1.29,2.49,2.535);function f(d,p,g,x){const{s:w,face:m,width:y,sill:M,head:b}=Z1[d],z=w-y/2,D=w+y/2,W=d===0?1.26:1.91;d===0?t1(n("stucco"),p0,m,W,[[p,0],[g,0],[g,x],[w+r0,x],[w+r0,b],[D,b],[D,M],[z,M],[z,b],[w-r0,b],[w-r0,x],[p,x]]):t1(n("stucco"),p0,m,W,[[p,0],[g,0],[g,x],[p,x]],[[[z,M],[D,M],[D,b],[z,b]]]),r("timberDark",z,D,m+.12,m+.18,M,b),d&&r("painted",p,g,m-.05,m,0,.81)}f(0,11.52,15.42,2.49),f(1,15.42,19.72,6.26),f(2,19.72,25.65,6.26),r("stucco",11.52,11.72,1.26,3.28,0,2.49);const v=new Ie(new Tt(.48,1.05,a0.soil,20),t.soilMound);v.name="W1-Musa-bed",v.position.set(a0.x,a0.soil/2,a0.z),v.receiveShadow=!0,e.add(v),wr(e,r,n,Z1),e.userData.dispose=()=>{e.removeFromParent(),e.traverse(d=>{var p;d instanceof Ie&&(d.geometry.dispose(),(d.name.startsWith("banana-")||d.name==="W1-sign")&&((p=d.material.map)==null||p.dispose(),d.material.dispose()))})};for(const[d,p]of s)u("W1-"+d,p,t[d]);return e}function br(t,o,e){const s=Be(2708),n=t(Le({key:"eva-leaf",params:{side:Xt},translucency:!0,surface:`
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
}`})),a=t(o.bark),r=new Z(0,1,0),u=b=>b.toArray();function l(b,z,D,W=D*.65){const F=z.clone().sub(b).normalize(),U=F.clone().cross(Math.abs(F.y)>.96?new Z(1,0,0):r).normalize(),Y=F.clone().cross(U),ue=D>.036?8:3;let se=b.clone().addScaledVector(U,D),de=z.clone().addScaledVector(U,W);for(let he=1;he<=ue;he++){const C=Math.PI*2*he/ue,j=U.clone().multiplyScalar(Math.cos(C)).addScaledVector(Y,Math.sin(C)),ee=b.clone().addScaledVector(j,D),le=z.clone().addScaledVector(j,W);a.quad(u(se),u(ee),u(le),u(de)),D>.024&&(a.quad(u(b),u(ee),u(ee),u(se)),a.quad(u(z),u(de),u(de),u(le))),se=ee,de=le}}function i(b,z,D,W,F,U=0){if(D<.001)return;const Y=Math.cos(z),ue=Math.sin(z),se=b.clone().add(new Z(Y*D,W,ue*D)),de=b.clone().lerp(se,.49);de.y+=D*.21,n.seed=U+s();for(const he of[-1,1]){const C=de.clone().add(new Z(ue*F*he,-F*.38,-Y*F*he)),j=b.clone().lerp(se,.81).add(new Z(ue*F*he*.66,D*.08,-Y*F*he*.66));n.quadUV(u(b),u(C),u(j),u(se),[.5,0],[.5+he*.5,.48],[.5+he*.33,.81],[.5,1])}}function c(b,z,D,W=0){const F=s()*6;for(let U=0;U<D;U++){const Y=z*(.51+.6*s());i(b,F+U*2.4,Y,Y*(s()*1.9-.96),Y*(W?.43:.24),W)}}function h(b,z,D,W,F=0){const U=a.idx.length,Y=n.idx.length;for(let ue=0;ue<W*(.55+e*.45);ue++){const se=ue*2.4,de=D*Math.sqrt(s()),he=b.clone().add(new Z(Math.cos(se)*de,z*(.5+s()*.51),Math.sin(se)*de));l(b,he,.009,.003);for(let C=1;C<=3;C++)c(b.clone().lerp(he,C/3),.067+D*.13,6);F&&s()<.23&&c(he,.048,7,F)}b.x>T0-D-.12&&b.x<Yt[1]+D+.12&&b.z>1&&(a.idx.length=U,n.idx.length=Y)}for(const[b,z]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let D=b;D<z;D+=.14)h(new Z(D,Fe(D)+.05,1.31),.24+s()*.092,.111,9);for(let D=b+.51;D<z;D+=1.26+s()*.75)h(new Z(D,Fe(D)+.05,2.1+s()*.49),.4+s()*.48,.31,18,1)}for(const[b,z]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let D=b;D<z;D+=.26)h(new Z(D,b>32?.66:Fe(b)+.26,b>32?-2.067:-1.26),.33+s()*.43,.17,14,s()<.5?2:1);function f(b,z,D,W,F){const U=b.clone().add(new Z(Math.cos(z)*D,D*(.31+s()),Math.sin(z)*D));if(b.x<22?U.z=Math.max(-1.14,U.z):U.z=Math.max(-3.19,Math.min(-2.28,U.z)),F>.035){const Y=b.clone().lerp(U,.43);Y.y-=.09*D,Y.x+=.11*D*Math.sin(z),l(b,Y,F,F*.83),l(Y,U,F*.83,F*.64)}else l(b,U,F,F*.64);if(W)for(let Y=0;Y<3;Y++)f(U,z+Y*2.1+s(),D*.66,W-1,F*.56);else for(let Y=0;Y<4;Y++)c(b.clone().lerp(U,.25*(Y+1)),.263,9)}const v=new Z(31.47,.82,-3.05),d=t(o.pot);for(let b=0;b<20;b++){const z=(D,W,F)=>[v.x+Math.cos(D*Math.PI/10)*W,F,v.z+Math.sin(D*Math.PI/10)*W];d.quad(z(b,.18,.82),z(b,.265,1.24),z(b+1,.265,1.24),z(b+1,.18,.82)),d.quad(z(b,.27,1.19),z(b,.27,1.26),z(b+1,.27,1.26),z(b+1,.27,1.19)),t(o.soil).quad(z(b,0,1.24),z(b+1,.27,1.24),z(b+1,.27,1.24),z(b,.27,1.24))}const p=new Z(31.31,2.14,-2.91);l(v,p,.042);for(let b=0;b<8;b++)f(p,b*2.4,.23+.03*b,1,.018);h(new Z(31.47,1.21,-3.05),.32,.21,14);const g=new Z(17.34,.87,-1.31),x=new Z(17.21,2.62,-1.21),w=new Z(17.43,1.63,-1.26),m=[[g,.135],[g.clone().lerp(w,.68),.111],[w,.11],[w.clone().lerp(x,.22),.099],[x,.078]];for(let b=0;b<12;b++){let z=function(D,W){const[F,U]=m[D],Y=W*Math.PI/6;return u(F.clone().add(new Z(Math.cos(Y)*U,0,Math.sin(Y)*U)))};for(let D=1;D<m.length;D++)a.quad(z(D-1,b),z(D,b),z(D,b+1),z(D-1,b+1));a.quad(u(x),z(4,b+1),z(4,b+1),z(4,b))}for(const b of[-1,1]){const z=w.clone().lerp(x,b<0?.39:.68),D=z.clone().add(new Z(b*.24,.32,.055)),W=D.clone().add(new Z(b*.46,.43,.19));l(z,D,.069,.054),l(D,W,.057,.039),f(W,b<0?2.7:.31,.58,2,.039)}for(let b=0;b<12;b++)f(x,b*2.4,.32+s()*.2,2,.028);for(let b=0;b<6;b++)f(x,b*1.04,.73+s()*.36,3,.081);for(let b=0;b<5;b++){const z=new Z(8.97+s()*.77,.83,-2.98+s()*.5),D=z.clone().add(new Z(s()*.48-.24,1.1+s(),s()*.54-.27));l(z,D,.094,.063);for(let W=0;W<9;W++){const F=.5+b*.82+W*Math.PI+.24*s(),U=D.clone().add(new Z(Math.cos(F)*s()*.83,.32+s()*.76,Math.sin(F)*s()*.87));l(D,U,.03,.015);const Y=.29+s()*.73,ue=.53+s()*.91,se=.213+s()*.14;n.seed=.18+s()*.77;const de=Math.cos(F),he=Math.sin(F);for(const C of[-1,1]){let j=U,ee=U.clone().add(new Z(he*.005*C,0,-de*.005*C));for(let le=1;le<=9;le++){const me=le/9,ye=se*Math.pow(Math.sin(Math.PI*me),.56),Ae=.24*Math.sin(me*Math.PI),Ee=U.clone().add(new Z(de*Y*me,ue*me+Ae,he*Y*me)),we=Ee.clone().add(new Z(he*ye*C,-ye*(.35+.27*Math.sin(me*11+b)),-de*ye*C)),P=(le-1)/9;if(le===1||le===9||(W+3*b+le*2+C)%13!==0)n.quadUV(u(j),u(Ee),u(we),u(ee),[.5,P],[.5,me],[.5+.5*C,me],[.5+.5*C,P]);else{const N=ee.clone().lerp(we,.8);n.quadUV(u(j),u(Ee),u(N),u(ee),[.5,P],[.5,me],[.5+.5*C,me],[.5+.5*C,P])}j=Ee,ee=we}}}}function y(b,z,D,W){const F=b.clone().lerp(z,.68);b.x>33&&F.set(34.25,2.86,-2.02),F.x-=.16,l(b,F,.032),l(F,z,.024);for(let U=0;U<6;U++){const Y=.28+.12*U,ue=b.clone().lerp(F,Y),se=U%2?1:-1,de=ue.clone().add(new Z((.09+s()*.21)*se,.21+s()*.19,b.z>0?-.06:.06));for(let he=1;he<=3;he++){const C=ue.clone().lerp(de,he/4),j=C.clone().add(new Z(se*(.06+.17*s()),s()*.29-.095,(b.z>0?-1:1)*.085));l(C,j,.005,.002),c(j,.114,6),W&&U>2&&s()<.42&&c(j,.065,6,W)}l(ue,de,.009),c(de,.14,9),c(ue,.09,6)}for(const U of[-1,1]){let Y=z;for(let ue=1;ue<=12;ue++){const se=z.clone().addScaledVector(D,ue*U/12);se.y+=.13*Math.sin(ue*.75)+.16*Math.sin(ue*.49+b.x)-.095*s(),l(Y,se,.014);for(let de=0;de<6;de++){const he=se.clone().add(new Z(s()*.38-.19,s()*.66-.36,s()*.36-.18));l(se,he,.004),c(he,.134,8),c(se.clone().lerp(he,.49),.113,5),W&&s()<.71&&c(he,.099,9,W)}Y=se}}}for(const[b,z,D]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1],[27.6,.925,1]])y(new Z(b,Fe(b),z),new Z(b,Fe(b)+2.06,z-.04),new Z(b>27?.81:b===16.63?1.34:b===22?1.02:1.81,0,0),D);y(new Z(28.87,.86,-1.22),new Z(28.68,3.68,-1.19),new Z(1.49,0,0),1),y(new Z(33.73,.66,-2.05),new Z(34.33,2.96,-.89),new Z(0,0,1.32),1),y(new Z(11.27,.77,-5.43),new Z(11.24,2.67,-4.58),new Z(0,0,1.68),1),y(new Z(24.05,.63,1.69),new Z(24.09,2.74,2.16),new Z(0,0,1.23),1);for(let b=32.2;b<34.1;b+=.13){const z=new Z(b,.68,-2.03);for(let D=0;D<13;D++)i(z,D*2.4,.18+s()*.21,.08+s()*.36,.019)}for(let b=16.58;b<20.63;b+=.3){const z=new Z(b,Fe(16.3)+.295,-1.13);for(let D=0;D<9;D++)i(z,D*2.4,.088+s()*.15,.15+s()*.21,.012)}for(const b of[18.52,20.86]){const z=new Z(b,.65,4.1);l(z,z.clone().addScaledVector(r,2.54),.048);for(let D=0;D<10;D++)h(z.clone().addScaledVector(r,.236*D),.36,D>7?.12:.23,13)}const M=new Z(17.86,3.17,3.82);l(new Z(18,.65,3.82),M,.103,.082);for(let b=0;b<14;b++){const z=b*2.4,D=Math.cos(z),W=Math.sin(z);let F=M;for(let U=1;U<=17;U++){const Y=U/17,ue=M.clone().add(new Z(D*Y*1.43,2.37*Y-(1.1+b*.128)*Y*Y,W*Y*1.43));l(F,ue,.013*(1-Y*.8));for(const se of[-1,1])i(ue,z+se*1.24,.38*Math.sin(Math.PI*Y)+.04,-.215*Y,.032);F=ue}}for(const b of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])h(new Z(b,Fe(16.3)+.28,-1.25),.57+s()*.32,.146,18);for(const b of[5.81,7.19,18.76,20.64])for(let z=0;z<5;z++)h(new Z(b,Fe(b)+.05,1.47+z*.125),.25+s()*.13,.092,7)}function yr(t,o,e){const s=t.painted,n=t.ironBlack,a=t.timberDark;e(t.ironGreen,33.11,33.44,.203,.41,1.53,1.89),e(n,33.15,33.4,.193,.21,1.76,1.8),e(t.ironGreen,33.09,33.46,.182,.42,1.883,1.92),e(t.brass,33.24,33.29,.193,.21,1.615,1.65),mo(o(s),Array.from({length:25},(l,i)=>{const c=-5.22+i*.052,h=2.98-.4*(c+4.6)**2;return[[11.72,2.69,c],[11.72,h,c],[11.36,h,c],[11.36,2.69,c]]}));for(let l=0;l<12;l++){const i=-5.074+l*.079;e(a,11.51,11.55,i,i+.075,.805,2.73)}e(t.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const l of[-5.66,-3.39]){e(s,11.65,11.78,l-.63,l+.63,4,5.92),e(a,11.63,11.66,l-.5,l+.5,4.1,5.72);for(let i=0;i<24;i++)e(a,11.592,11.633,l-.48,l+.48,4.11+i*.066,4.161+i*.066);e(s,11.55,11.79,l-.66,l+.66,5.73,5.85)}function r(l,i,c,h,f,v,d){const p=l-c/2,g=l+c/2,x=(y,M,b,z,D,W,F)=>e(y,M,b,i+(v>0?z:-D),i+(v>0?D:-z),h+W,h+F),w=d==="gate";w||x(t.glass,p,g,0,.035,0,f);for(const y of[p-.06,g])x(s,y,y+.06,-.012,w?.11:.122,-.04,f+.065);if(x(s,p-.09,g+.09,0,.11,f,f+.085),x(t.terracotta,p-.08,g+.08,0,.14,-.04,0),d==="grille"){for(let y=p;y<=g;y+=.106)x(n,y,y+.016,.118,.134,0,f);for(const y of[0,.19,f*.53,f-.18,f-.025])x(n,p,g,.104,.126,y,y+.024);for(const y of[p,g-.032])x(n,y,y+.032,.035,.14,0,f);x(a,l-.024,l+.024,.034,.06,0,f);return}const m=Math.ceil(c/.088);for(let y=0;y<m;y++){const M=p+y*c/m;x(y%5===1?t.timberBench:a,M,M+c/m-.003,.034,.063,.01,f)}for(const y of[p,l-.024,g-.048])x(a,y,y+.048,.06,.081,0,f);if(w){for(const y of[.01,f-.13])x(a,p,g,.064,.085,y,y+.112);x(t.brass,g-.14,g-.084,.064,.108,.89,1.04),x(t.steel,g-.22,g-.085,.106,.135,.96,.985)}else for(let y=.07;y<f-.06;y+=.06)x(a,p+.04,g-.04,.061,.09,y,y+.039)}r(12.43,-1.96,.89,.78,2.1,1,"gate"),r(6.5,3.58,.94,.77,1.92,-1,"gate"),r(19.7,4.54,1.54,.65,2,-1,"gate"),r(25.515,1.14,1,.57,2.1,-1,"gate"),r(29.245,1.92,1.05,.87,2.09,-1,"gate"),r(32.49,.61,.83,.57,2.1,-1,"gate");for(const[l,i,c]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])r(l,i,c,1.58,1.55,1,"grille");for(const[l,i,c]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])r(l,i,c,4.19,1.56,1,"shutter");for(const[l,i]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])r(l,i,1.38,4.05,1.63,-1,"shutter");for(const[l,i,c]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])e(s,l,i,c-.22,c+.108,6.18,6.36),e(s,l,i,c-.16,c+.045,6.36,6.47);e(s,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const l of[11.87,12.91])e(a,l,l+.078,-1.8,-1.38,2.89,2.99);e(t.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),e(t.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const l of[29.55,31.97]){e(s,l,l+.17,-1.86,-1.67,.59,3.2);for(const i of[.62,1.55,2.89])e(s,l>31&&i<1?32:l-.03,l+.2,-1.9,-1.64,i,i+.08)}mo(o(s),Array.from({length:43},(l,i)=>{const c=Math.cos(Math.PI*(1-i/42)),h=30.845+1.155*c,f=3.12-.63*(1-Math.sqrt(1-c*c));return[[h,f,-2.08],[h,3.15,-2.08],[h,3.15,-1.765],[h,f,-1.765]]})),e(t.soil,27.25,27.94,.875,1.035,.82,.961),e(s,27.19,28,.832,.875,.42,.998);for(const l of[27.19,27.94])e(s,l,l+.06,.875,1.035,.42,.998);for(const[l,i]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])e(s,l,i,.947,1.08,.41,.91),e(s,l,i,.932,1.08,.91,.938);e(s,31.41,31.91,-3.501,-3.48,1.04,1.42),e(t.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),e(n,31.95,32.02,-1.88,-1.21,2.95,3.006),e(n,31.85,32.09,-1.46,-1.2,2.86,2.95),e(t.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),e(n,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const l of[31.86,32.056])for(const i of[-1.44,-1.226])e(n,l,l+.02,i,i+.02,2.58,2.89);const u=r1(new be(.19,.082,.054),"eva-oxide");u.name="oxidised-iron";for(let l=0;l<48;l++){let i=function(d,p,g){const x=29.99+Math.cos(d)*p;return[x,Fe(x)+g,-.63+Math.sin(d)*p]},c=function(d,p,g,x){const w=o(u);w.quad(i(h,d,g),i(f,d,g),i(f,p,g),i(h,p,g)),w.quad(i(h,p,x),i(h,p,g),i(f,p,g),i(f,p,x)),d>0&&w.quad(i(f,d,x),i(f,d,g),i(h,d,g),i(h,d,x))};const h=l*Math.PI/24,f=(l+1)*Math.PI/24,v=o(u);v.quad(i(h,0,.003),i(f,.192,.003),i(f,.192,.003),i(h,.192,.003)),v.quad(i(h,.192,-.01),i(h,.192,.003),i(f,.192,.003),i(f,.192,-.01));for(const d of[.033,.073,.113,.146,.181])c(d,d+.008,.007,.003);if(l%3===0){const[d,p,g]=i(h,.166,.003);e(t.steel,d-.005,d+.005,g-.005,g+.005,p-.001,p+.003)}}for(let l=-7;l<=7;l++){const i=29.99+l*.017,c=Math.sqrt(.138**2-(i-29.99)**2);e(u,i-.0025,i+.0025,-.63-c,-.63+c,Fe(i)+.002,Fe(i)+.0055)}for(const[l,i,c]of[[0,9.79,-1.06],[0,T0,1.06],[Yt[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let h=l;h<i;h+=.54){const f=Math.min(i,h+.54);e(s,h,f,c-.06,c+.06,.21,Fe(h)+.114),e(s,h,f,c-.049,c+.049,Fe(h)+.112,Fe(h)+.124)}for(const l of[.45,26.08]){const i=Fe(l);for(let c=0;c<57;c++)e(u,l-.055,l+.055,-1+c*.035,-.982+c*.035,i-.004,i+.007);for(const c of[l-.066,l+.055])e(u,c,c+.011,-1,1,i-.008,i+.008)}for(const[l,i,c]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const h=Fe(l)+(l<4?.075:.007);e(u,l-c/2,l+c/2,i-c*.42,i+c*.42,h-.03,h),e(u,l-c*.46,l+c*.46,i-c*.38,i+c*.38,h,h+.004);for(let f=-5;f<=5;f++){const v=l+f*c*.075;e(u,v-.004,v+.004,i-c*.34,i+c*.34,h+.004,h+.006)}}for(const[l,i]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const c=Fe(l),h=l===1.8?2.83:.61;if(e(t.ironGreen,l-.065,l+.065,i-.065,i+.065,c,c+h),e(t.lanternPane,l-.11,l+.11,i-.11,i+.11,c+h-.16,c+h+.042),e(n,l-.133,l+.133,i-.133,i+.133,c+h+.04,c+h+.086),h>1){for(let f=0;f<9;f++){const v=.18-.017*f;e(n,l-v,l+v,i-v,i+v,c+h+.086+f*.02,c+h+.106+f*.02)}e(t.steel,l-.16,l+.16,i-.02,i+.086,c+2.28,c+2.39)}}}function Sr(t,o=1){const e=new Lt;e.name="W2",e.position.set(st.ox,0,st.oz),e.rotation.y=Math.atan2(-st.az,st.ax);const s=Dn(),n=Tn(),a=Cn(),r=new Map;function u(m){return r.has(m)||r.set(m,new Re),r.get(m)}function l(m,y,M,b,z,D,W){u(m).box(y,D,b,M,W,z)}function i(m,y,M,b,z,D=0,W=!1){const F=[y,...G0.filter(Y=>Y>y&&Y<M),M];function U(Y,ue){return[Y,Fe(Y)+D,ue+(W?ft(Y):0)]}for(let Y=1;Y<F.length;Y++){const ue=F[Y-1],se=F[Y];u(m).quadUV(U(ue,b),U(ue,z),U(se,z),U(se,b),[ue,b],[ue,z],[se,z],[se,b])}}let c=0;for(const m of Ge.drains)i(s,c,m-Ge.drainHalfWidth,-1,1),i(t.ironBlack,m-Ge.drainHalfWidth,m+Ge.drainHalfWidth,-1,1),c=m+Ge.drainHalfWidth;i(s,c,Je,-1,1,0,!0);const h=m=>{const[y,M]=We(st,...ae(Nt,Ge.ramp.end,-m));return[y,.5,M]};u(s).quadUV([Je,Fe(Je),ft(Je)-1],[Je,Fe(Je),ft(Je)+1],h(1.05),h(-1.05),[Je,-1],[Je,1],[Je+Ge.gate-Ge.ramp.end,1.05],[Je+Ge.gate-Ge.ramp.end,-1.05]),i(t.lawn,0,9.9,-6,-1,.07);for(const[m,y,M]of[[0,T0,3.6],[Yt[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])i(a,m,y,1,M,.06);for(const[m,y,M]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){i(s,m,y,1,M);for(const b of[m-.11,y])l(n,b,b+.11,1.1,M,.25,Fe(b)+.115)}i(s,20.78,23.61,-1.5,-1),i(s,11.45,16.3,-1.82,-1),i(s,9.9,11.45,-5.15,-1),l(n,9.79,9.9,-6,-1,.26,Fe(9.9)+.12),i(a,9.9,11.45,-6,-5.15,.06),l(n,9.9,11.45,-5.25,-5.15,.26,.918),i(s,24.24,29.5,1,1.24),l(n,24.32,28.55,1.21,3.24,.3,.67);function f(m,y,M,b,z=2){l(n,m,y,M,b,0,Fe((m+y)/2)+z)}f(2.9,3.12,3.6,10.1);for(const m of[6.5,10.84,15.19])f(m,m+.19,3.71,10.4,1.86);f(2.9,6.025,3.49,3.71),f(6.975,15.19,3.49,3.71),f(15.19,15.41,3.6,4.72),f(15.19,18.9,4.51,4.73),f(20.5,24.25,4.51,4.73),l(t.timber,6.025,6.975,3.58,3.67,.73,2.69),l(t.timber,18.9,20.5,4.54,4.65,.6,2.68),f(11.66,11.86,-6.35,-1.801,5.7),f(11.45,11.69,-6.2,-5.075),f(11.45,11.69,-4.125,-1.78),l(t.timber,11.54,11.64,-5.075,-4.125,.8,2.75),f(11.69,11.92,-3.52,-1.8,5.68),f(12.94,16.3,-3.52,-1.8,5.68),l(t.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),l(n,11.92,12.94,-3.52,-1.8,2.91,6.45),l(t.terracotta,11.92,12.94,-2,-1.77,.56,.78),f(16.3,20.78,-3.51,-1.5,5.65),f(23.61,29.54,-3.51,-1.49,5.72),l(n,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[m,y]of[[16.3,20.78],[23.61,29.54]]){l(t.painted,m,y,-1.5,-1,0,Fe(m)+.29);const b=Fe(m)+.29;l(a,m+.066,y-.066,-1.5+.01,-1.078,b,b+.022),l(n,m,y,-1.078,-.992,b,b+.067);for(const z of[m,y-.066])l(n,z,z+.066,-1.5,-1.078,b,b+.067)}f(29.54,29.68,-3.51,-1.8,5.77),f(32,34.2,-3.51,-2.27,5.77),l(n,29.68,32,-3.51,-1.8,3.13,6.31);function v(m,y,M,b,z,D,W=Ge.face.tread){const F=u(t.terracotta),U=[[m,D,M],[m,D,b],[y,D,b],[y,D,M]],Y=U.map(([se,,de])=>[se,z,de]);F.quad(Y[3],Y[2],Y[1],Y[0]);for(let se=0;se<4;se++){const de=(se+1)%4;F.quad(Y[se],Y[de],U[de],U[se])}const ue=u(s);ue.seed=W,ue.quadUV([m,D,M],[m,D,b],[y,D,b],[y,D,M],[m,M],[m,b],[y,b],[y,M]),ue.seed=Ge.face.lane}v(29.68,32,-3.51,-1.8,.3,.82,Ge.face.porch),l(t.painted,29.68,30.82,-1.8,-1.25,.3,.68),l(t.painted,29.68,30.82,-1.8,-1.57,.68,.804),v(29.68,30.82,-1.58,-1.235,.68,.696),v(29.68,30.82,-1.8,-1.56,.804,.82),Et(u(t.rubber),[[30.82,.82,-1.8],[30.82,Fe(30.82),ft(30.82)-1],[32,Fe(32),ft(32)-1],[32,.82,-1.8]],0,.32);for(const[m,y,M]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const b=(D,W)=>[D,Fe(D),W],z=D=>ft(D)-1;u(s).quadUV(b(m,M),b(m,z(m)),b(y,z(y)),b(y,M),[m,M-ft(m)],[m,-1],[y,-1],[y,M-ft(y)])}function d(m,y,M,b,z,D){const W=(F,U)=>[F,Fe(F)+z,U];Et(u(D),[W(m,b),W(m,ft(m)-1-M),W(y,ft(y)-1-M),W(y,b)],0,.25)}const p=34.18,g=(m,y)=>[m,Fe(m)+.19,y];d(32.08,p-.08,0,-2.27,.17,n),Et(u(a),[g(32.08,-2.27),g(32.08,ft(32.08)-1.081),g(p-.08,ft(p-.08)-1.081),g(p-.08,-2.27)],.02);for(const m of[32,p-.08])d(m,m+.08,0,-2.27,.24,n);const x=(m,y)=>[m,Fe(m)+.24,ft(m)-1-y];Et(u(n),[x(32.08,.081),x(32.08,0),x(p-.08,0),x(p-.08,.081)],.07),d(p,Je,0,-1.96,.17,n),f(34.18,Je,-2.32,-1.91,2.27);const w=Je-32.94;u(n).obox(32.94+w/2,.85,.985,-.1724,w*1.024,1,0,2.78),i(s,29.5,Je,1,1.5,0,!0),f(24.24,25.01,1.04,1.23,2.08),f(26.02,28.65,1.04,1.23,2.08),f(24.24,24.44,1.23,3.43,2.08),f(24.24,28.65,3.14,3.43,5.68),l(t.timberDark,25.01,26.02,1.14,1.24,.5,2.68),mo(u(t.painted),Array.from({length:31},(m,y)=>{const M=24.82+y*.047,b=2.91-.31*(M-25.5)**2;return[[M,2.66,.98],[M,b,.98],[M,b,1.32],[M,2.66,1.32]]}));for(const m of[24.9,26.02])l(n,m,m+.11,.986,1.31,.32,2.69);for(const[m,y]of[[24.24,24.9],[26.13,28.42]])l(n,m,y,1.006,1.262,2.61,2.716);l(n,24.207,24.47,1.262,3.19,2.61,2.716),f(29.84,32.04,.99,3.43,5.68),l(n,28.65,29.84,1.04,3.42,3.01,6.26),l(t.timberDark,28.65,29.84,1.92,3.42,.45,3.01),l(t.painted,28.65,29.84,.93,1.96,.45,.71),l(t.painted,28.65,29.84,1.22,1.96,.71,.87),l(n,28.42,28.65,1.04,3.43,.42,6.26),l(t.timberDark,32.04,32.94,.61,3.42,.45,2.7),l(n,32.04,32.94,.46,3.42,2.7,6.26),l(t.terracotta,32.04,32.94,.43,.66,.4,.57),l(n,31.91,32.04,.46,1.02,.31,6.26),l(n,32.94,33.05,.44,1.03,.31,6.26),v(28.65,29.84,.918,1.23,.71,.725),v(28.65,29.84,1.216,1.96,.87,.885),yr(t,u,l),br(u,t,o);for(const[m,y]of r){const M=new Ie(y.build(),m);M.name=m===s?"W2-clay":m===n?"W2-lime":m===a?"W2-earth":"W2-"+(Object.keys(t).find(b=>t[b]===m)??(m.name||"leaves")),M.castShadow=M.receiveShadow=!0,e.add(M)}return e}function jo(t,o,e,s,n,a=n*.86){const[r,u]=ae(o,e,s);return{id:t,x:r,z:u,angle:Math.atan2(o.az,o.ax),along:n,across:a}}const{along:no,across:so}=wt.pebbleMat,Q1={id:"B0",lanes:Ct,rectangles:rt,mats:[jo("walkway",Ue,(no[0]+no[1])/2,(so[0]+so[1])/2,(no[1]-no[0])/2,(so[1]-so[0])/2),jo("inner",$e,4.85,0,.76),jo("miguel",Ke,4.9,0,.8)]};function No(t){return{value:new kt(t.ox,t.oz,t.ax,t.az)}}function Mr(t){const o=ca(t);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:No(Nt),uSouth:No(St),uGateway:No(et),uDeck:{value:new kt(ze.x0,ze.x1,ze.z0,ze.z1)}}}const So=Oo.regions.filter(t=>t.kind==="lawn").map(t=>t.ring),kr="elena-south-lawn-west-wall",h0=(t,o)=>tt(t,[o[0]-t[0],o[1]-t[1]]),po=(t,o)=>Math.hypot(o[0]-t[0],o[1]-t[1]);function Jt(t){return(o,e,s,n,a,r,u)=>{const[l,i]=ae(t,(e+s)/2,(n+a)/2);o.obox(l,i,t.ax,t.az,Math.abs(s-e),Math.abs(a-n),r,u)}}function Wo(t,o,e,s){for(let n=1;n<o.length;n++){const a=o[n-1],r=o[n];Jt(h0(a,r))(t,-.012,po(a,r)+.012,-e/2,e/2,0,s)}}function Uo(t,o,e,s,n=!1,a=!1){const r=e/2,u=Math.min(.02,r*.68),l=o.map(([f,v])=>new ot(f,v)),i=[],c=(f,v,d=0)=>{const p=[],g=(x,w,m,y)=>p.push(t.vertex([f.x-v.y*x,w>0?w+d:0,f.y+v.x*x],[-v.y*m,y,v.x*m],x,w));g(-r,0,-1,0);for(const x of[-1,1])for(let w=0;w<=5;w++){const m=(x<0?w:5-w)*Math.PI/10;g(x*(r-u+u*Math.cos(m)),s-u+u*Math.sin(m),x*Math.cos(m),Math.sin(m))}g(r,0,1,0),i.push(p)},h=l.length;l.forEach((f,v)=>{const d=f.clone().sub(l[(v+h-1)%h]).normalize(),p=l[(v+1)%h].clone().sub(f).normalize();if(!n&&(v===0||v===h-1)){if(c(f,v===0?p:d,a&&v===0?Ce:0),a&&v===0){const y=We(Ze,f.x,f.y)[0],M=p.x*Ze.ax+p.y*Ze.az;c(f.clone().addScaledVector(p,(ct-y)/M),p,Ce)}return}const g=Math.atan2(d.cross(p),d.dot(p));if(Math.abs(g)<.001){c(f,p);return}const x=r+.006,w=f.clone().addScaledVector(d,-x*Math.tan(Math.abs(g)/2)),m=w.clone().addScaledVector(new ot(-d.y,d.x),Math.sign(g)*x);for(let y=0;y<=10;y++){const M=g*y/10,b=w.clone().rotateAround(m,M),z=a&&v===1?Ce*We(Ze,b.x,b.y)[0]/ct:0;c(b,new ot(Math.cos(d.angle()+M),Math.sin(d.angle()+M)),z)}}),n&&i.push(i[0]);for(let f=1;f<i.length;f++){const v=i[f-1],d=i[f];for(let p=1;p<v.length;p++)t.tri(v[p-1],v[p],d[p]),t.tri(v[p-1],d[p],d[p-1])}if(!n)for(const f of[i[0].slice().reverse(),i[i.length-1]]){const v=f.map(g=>t.pos.slice(g*3,g*3+3)),d=new Z().subVectors(new Z(...v[1]),new Z(...v[0])).cross(new Z().subVectors(new Z(...v[v.length-1]),new Z(...v[0]))).normalize(),p=v.map(g=>t.vertex(g,[d.x,d.y,d.z],0,g[1]));for(let g=2;g<p.length;g++)t.tri(p[0],p[g-1],p[g])}}function zr(t,o,e,s,n){const a=new Re;for(const R of So)a.horizontal(R,.098);const r=new Ie(a.build(),o.lawn);r.name="elena-junction-lawns",r.receiveShadow=!0,e.add(r);const u=new Re;for(const R of Oo.borders){const V=R.id==="cervantes-elena-lawn-1-curb",J=V?[So[0][3],...R.points]:R.points;Uo(u,J,.106,.145,!1,V)}const l=Oo.regions.find(R=>R.id==="cervantes-lawn-door-path");t.terra.horizontal(l.ring,.006);for(const R of B0.planters)Uo(u,R.ring,R.wall,R.height,!0);Uo(u,[[5.02,.85],[0,.85],[-1.045,.85],[-1.045,1.17]].map(([R,V])=>ae(Ze,R,V)),.14,.235,!1,!0);const c=new Ie(u.build(),o.lawnLime);c.name="elena-lawn-lime",c.receiveShadow=c.castShadow=!0,e.add(c);const h=(R,V,J,ie,S)=>{const k=Jt(R),q=V-J/2,I=V+J/2,E=Math.sign(S);for(let G=0;G<10;G++){const K=q+J*G/10;k(t.timberDark,K,K+J/10-.004,S,S+E*.033,.07,ie)}for(const G of[q-.09,I])k(t.painted,G,G+.09,S,S+E*.085,0,ie+.12);k(t.painted,q-.1,I+.1,S,S+E*.12,ie,ie+.12),k(t.terra,q-.04,I+.04,S,S+E*.2,0,.1),k(t.ironB,I-.17,I-.08,S+E*.03,S+E*.094,1,1.046)};for(const R of Ho.walls.filter(V=>V.id.startsWith("elena-south-")))for(let V=1;V<R.points.length;V++){const J=R.points[V-1],ie=R.points[V],S=h0(J,ie),k=po(J,ie),q=R.thickness/2,I=Jt(S);I(t.painted,0,k,-q,q,0,R.height),I(t.painted,-.025,k+.025,-q-.03,q+.03,R.height,R.height+.065);for(const E of R.doors){const[G]=We(S,E.at[0],E.at[1]);G>0&&G<k&&h(S,G,E.width,E.height,-q)}for(const E of Qt.climbers.filter(G=>G.wall===R.id&&G.segment===V-1)){const G=E.side==="west"?1:-1;n.push({p:ae(S,E.from,G*q),q:ae(S,E.to,G*q),n:[G*S.cx,G*S.cz],top:E.height+.24,base:E.height*.46})}if(R.id===kr&&V===1){const E=Qt.sign;E.plaques.forEach((G,K)=>{const[_,H]=ae(S,E.from+E.plaqueWidth/2+K*(E.plaqueWidth+E.gap),-q);s.push({x:_,z:H,y:E.y,nx:-S.cx,nz:-S.cz,text:G,w:E.plaqueWidth})})}}for(const R of Qt.facade){const V=Jt(h0(R.face[0],R.face[1]));for(const J of R.boxes)V(t.painted,J.along[0],J.along[1],-J.out[1],-J.out[0],J.y[0],J.y[1])}const[f,v]=ae(St,Qt.lamp.s,Qt.lamp.o);for(const[R,V,J]of[[.14,0,.24],[.063,.24,2.11],[.22,2.11,2.16],[.28,2.45,2.49],[.2,2.49,2.55],[.08,2.55,2.61]])t.ironB.obox(f,v,St.ax,St.az,R,R,V,J);t.lantern.obox(f,v,St.ax,St.az,.17,.17,2.16,2.45);for(const R of[-.09,.09])for(const V of[-.09,.09]){const[J,ie]=ae(St,Qt.lamp.s+R,Qt.lamp.o+V);t.ironB.obox(J,ie,St.ax,St.az,.015,.015,2.16,2.46)}const{wall:d,pergola:p,steps:g}=qt,[x,w]=d.points,m=h0(x,w);Wo(t.painted,d.points,d.thickness,d.height),Wo(t.painted,d.points,d.thickness+.05,.14),h(m,d.door.along,d.door.width,d.door.height,d.thickness/2);const[y,M]=p.points,b=h0(y,M),z=po(y,M),D=Jt(b),W=p.depth/2,F=p.width/2;for(const R of[0,z])D(t.ironG,R-F/2,R+F/2,-.05,.05,0,p.height),D(t.ironG,R-F,R+F,-.08,.08,0,.18),D(t.painted,R-F,R+F,-W,W,p.height-.1,p.height+.04);const U=new F0;U.moveTo(-.1,0),U.quadraticCurveTo(z/2,.36,z+.1,0),U.lineTo(z+.1,.13),U.quadraticCurveTo(z/2,.49,-.1,.13),U.closePath();const Y=new j0(U,{depth:.094,bevelEnabled:!1,curveSegments:24});Y.rotateY(-Math.atan2(b.az,b.ax));for(const R of[-W,0,W-.094]){const V=new Ie(Y,o.painted),[J,ie]=ae(b,0,R);V.position.set(J,p.height,ie),V.castShadow=V.receiveShadow=!0,e.add(V)}for(let R=0;R<=12;R++){const V=R/12,J=p.height+.105+.18*(1-(2*V-1)**2);D(t.timberDark,V*z-.022,V*z+.022,-W-.06,W+.06,J,J+.05)}const ue=b0.planter,se=c1;Wo(t.painted,[...se,se[0]],ue.wall,ue.height),t.coir.horizontal(se,ue.height-.025);const de=Jt(H0);de(t.painted,0,g.risers[0],-.41,.41,-.04,.005),g.risers.forEach((R,V)=>{const J=g.risers[V+1]??g.end,ie=Vt*(V+1)/g.count;de(t.painted,R,J,-.41,.41,0,ie),de(t.terra,R+.065,J,-.39,.39,ie,ie+.004)});const he=Jt(Nt);_e.risers.forEach((R,V)=>{const J=.5*(V+1)/_e.risers.length;he(t.painted,R,_e.risers[V+1]??_e.end,_e.across[0],_e.across[1],0,J-.005),he(t.painted,R-.015,R+.04,_e.across[0],_e.across[1],J-.045,J+.006)});const C=Ut.gatewayAlong,j=Ut.opening/2,ee=.51+Ut.height;for(const R of[-1,1]){he(t.painted,C-.15,C+.15,R*j,R*(j+Ut.pierWidth),0,ee);for(let V=0;V<=9;V++){const J=C-.95+V*.09;he(t.ironG,J-.01,J+.01,R*.816,R*.842,.54,ee-.08)}for(const V of[.54,.73,1.52,ee-.3,ee-.1])he(t.ironG,C-.97,C-.12,R*.807,R*.85,V,V+.03)}he(t.painted,C-.15,C+.15,-j-Ut.pierWidth,j+Ut.pierWidth,ee,ee+Ut.headHeight),he(t.painted,C-.2,C+.2,-j-.33,j+.33,ee+Ut.headHeight,ee+Ut.headHeight+.07);const le=b0.gateway,[me,ye]=le.points,Ae=h0(me,ye),Ee=Jt(Ae),we=h0(b0.lane.from,b0.lane.to),P=-We(we,...me)[1]/(Ae.ax*we.cx+Ae.az*we.cz),[N,te]=le.opening.map(R=>P+R),Q=le.pier;Ee(t.painted,0,N,-.125,.125,0,le.height),Ee(t.painted,te,po(me,ye),-.125,.125,0,le.height);for(const R of[N-Q.width,te])Ee(t.painted,R,R+Q.width,-.37/2,Q.depth/2,0,Q.height);Ee(t.painted,N,te,-.125,.125,le.height,Q.height),Ee(t.painted,N-.46,te+.46,-.23,.23,Q.height,Q.height+.1);for(let R=0;R<14;R++)Ee(t.ironB,te-.042,te,.11+R*.106,.126+R*.106,.05,1.95);for(const R of[.05,.88,1.92])Ee(t.ironB,te-.046,te,.11,1.51,R,R+.04)}const c1=[...b0.planter.ring,...qt.cap.ring.slice(1,-1).reverse()],J1=new Z(0,1,0),ao=(t,o,e)=>new Z(o*Math.cos(t),e,o*Math.sin(t));function Pr(t,o){const e=new Lt;e.name="W1-planting";let s=Be(3090);const n=new Re,a=new Re,r=new Re;function u(g,x,w,m,y,M,b,z=2){const D=ao(x+Math.PI/2,1,0),W=ao(x,w,y);n.seed=b;const F=D.clone().multiplyScalar(8e-4);let U=[g.clone().sub(F),g,g.clone().add(F)];for(let Y=1;Y<=z;Y++){const ue=Y/z,se=g.clone().addScaledVector(W,ue).addScaledVector(J1,-M*ue*ue),de=m*(.035+.965*Math.sin(ue*Math.PI)**.64),he=se.clone().addScaledVector(J1,-.24*de),C=[he.clone().addScaledVector(D,-de),se,he.clone().addScaledVector(D,de)];for(let j=0;j<2;j++)n.quadUV(mt(U[j]),mt(C[j]),mt(C[j+1]),mt(U[j+1]),[j/2,(Y-1)/z],[j/2,ue],[(j+1)/2,ue],[(j+1)/2,(Y-1)/z]);U=C}}const{climber:l,shrub:i,tree:c}=En(()=>s(),o,(g,x,w,m,y)=>nt(a,g,x,w,m,y),u);for(let g=11.82;g<25.6;g+=.245+s()*.1)i(qe(g,-1.245,.678),g,.48+.22*s(),.235);s=Be(4094428816);for(const[g,x,w]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const m=qe(g,-1.76,.67);for(let y=-2;y<=2;y++){const M=m.clone().lerp(qe(g+y*.38,-1.68,.69+x),.62),b=qe(g+y*.43,-1.63+s()*.21,.67+x+s()*.37);l(m,M,b,w)}}s=Be(3092);for(let g=-3;g<=3;g++)l(qe(28.25,-1.76,.68),qe(28.25+g*.18,-1.8,1.46),qe(28.25+g*.41,-1.69,1.87+.17*s()),.91);s=Be(3685289768);for(const g of[19.13,23.93,24.33]){const x=qe(g,-1.36,1.43+s()*.35);nt(a,qe(g+.09,-1.39,.67),x,.038,.023);for(let w=0;w<23;w++)u(x,w*2.4,.3+s()*.25,.058,.26+s()*.48,.14+w*.04,.735,8)}s=Be(687629809);const h=qe(7.5,-1.83,2.36);nt(r,qe(7.26,-1.85,1.37),h,.165,.121,9);for(let g=0;g<17;g++){const x=g*2.4,w=h.clone().add(ao(x,.48,.71-g*.056));nt(a,h,w,.026,.015);for(let m=-8;m<=8;m++)u(w,x+m*.123,.69-.003*m*m,.047,.75-g*.044,.25+s()*.31,.33+s()*.29,4)}s=Be(2770714907);for(let g=6.57;g<8.82;g+=.31)i(qe(g,-1.3,1.38),g,.19,.24,.81);s=Be(724199201);const f=qe(11.84,-1.54,1.31);nt(r,qe(11.82,-1.54,.684),f,.14,.109,9);for(let g=0;g<19;g++){const x=g*2.4,w=.63+.15*s(),m=.95-.032*g;let y=f;for(let M=1;M<=20;M++){const b=M/20,z=f.clone().add(ao(x,w*b,m*b-.38*b*b));if(nt(a,y,z,.009,.007,3),M>=3)for(const D of[-1,1])u(z,x+D*1.12,.176*Math.sin(b*2.99),.011,.088,.045,.24);y=z}}s=Be(1164211280);for(const g of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])i(qe(g,-1.45,.68),g,.9+.47*s(),.42,g<13?.81:.91);s=Be(1925033327);const v=qe(13.43,2.26,2.57);c(qe(13.75,2.33,0),v,[qe(13.04,2.37,3.15),qe(13.79,2.13,2.96),qe(13.39,1.76,3.34)]);const d=Le({key:"W1-garden",translucency:!0,surface:`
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
}`});d.side=Xt;const p=new Ie(n.build(),d);p.name="W1-garden",p.castShadow=p.receiveShadow=!0,e.add(p);for(const[g,x,w]of[["W1-bark",a,t.bark],["W1-palmBark",r,t.palmBark]]){const m=new Ie(x.build(),w);m.name=g,m.castShadow=m.receiveShadow=!0,e.add(m)}return e.userData.dispose=()=>{e.removeFromParent();for(const g of e.children)g instanceof Ie&&g.geometry.dispose();d.dispose()},e}class Pt{constructor(o,e,s=!0){X(this,"mats",[]);X(this,"cols",[]);this.geo=o,this.mat=e,this.cast=s}add(o,e){this.mats.push(o.clone()),this.cols.push(e.clone())}build(o){if(!this.mats.length)return null;const e=new mn(this.geo,this.mat,this.mats.length);for(let s=0;s<this.mats.length;s++)e.setMatrixAt(s,this.mats[s]),e.setColorAt(s,this.cols[s]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=o,e.computeBoundingSphere(),e}}function ro(t=.42){const o=[[0,0],[t*.45,.25],[t*.5,.5],[t*.32,.78],[0,1],[-t*.32,.78],[-t*.5,.5],[-t*.45,.25]],e=[],s=[],n=[];for(const[u,l]of o)e.push(u,l,-Math.abs(u)*.35),s.push(u/t+.5,l),n.push(0,0,1);const a=[];for(let u=1;u<o.length-1;u++)a.push(0,u,u+1);const r=new _t;return r.setAttribute("position",new Oe(e,3)),r.setAttribute("normal",new Oe(n,3)),r.setAttribute("uv",new Oe(s,2)),r.setIndex(a),r.computeVertexNormals(),r}function Vo(t=.16,o=.5){const e=[[0,0],[t*.5,.12],[t*.48,.45],[t*.28,.78],[0,1],[-t*.28,.78],[-t*.48,.45],[-t*.5,.12]],s=[],n=[];for(const[u,l]of e)s.push(u,l,-Math.abs(u)*o-l*l*.12),n.push(u/t+.5,l);const a=[];for(let u=1;u<e.length-1;u++)a.push(0,u,u+1);const r=new _t;return r.setAttribute("position",new Oe(s,3)),r.setAttribute("uv",new Oe(n,2)),r.setIndex(a),r.computeVertexNormals(),r}function Bo(t=3){const o=[],e=[],s=[];for(let a=0;a<t;a++){const r=a/t*Math.PI*2,u=o.length/3,l=[[0,0,0]];for(let i=0;i<=6;i++){const c=(i/6-.5)*1.6,h=1-Math.abs(c)*.3,f=r+c*.55;l.push([Math.cos(f)*h,Math.sin(f)*h,.25+Math.abs(c)*.1])}for(const i of l)o.push(i[0],i[2],i[1]),e.push(.5+i[0]*.5,.5+i[1]*.5);for(let i=1;i<l.length-1;i++)s.push(u,u+i,u+i+1)}const n=new _t;return n.setAttribute("position",new Oe(o,3)),n.setAttribute("uv",new Oe(e,2)),n.setIndex(s),n.computeVertexNormals(),n}function Dr(t=22,o=.75){const e=[],s=[],n=[],r=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),s.push(.45,0,.55,0,.55,.3,.45,.3),n.push(r,r+1,r+2,r,r+2,r+3);for(let l=0;l<t;l++){const i=(l/(t-1)-.5)*Math.PI*1.25,c=Math.sin(i),h=Math.cos(i),f=.028,v=e.length/3,d=g=>-g*g*.18*(.6+Math.abs(i)),p=4;for(let g=0;g<=p;g++){const x=g/p,w=x*o,m=f*(1-x*.6),y=c*w,M=.55+h*w,b=d(x)+Math.abs(c)*.05*x;e.push(y-h*m,M+c*m,b,y+h*m,M-c*m,b-.01),s.push(0,x,1,x)}for(let g=0;g<p;g++){const x=v+g*2;n.push(x,x+1,x+3,x,x+3,x+2)}}const u=new _t;return u.setAttribute("position",new Oe(e,3)),u.setAttribute("uv",new Oe(s,2)),u.setIndex(n),u.computeVertexNormals(),u}function Tr(t=2.6,o=34){const e=[],s=[],n=[],a=i=>new Z(0,t*(.42*Math.sin(i*Math.PI*.62)-.3*i*i),-i*t),r=i=>a(Math.min(1,i+.01)).sub(a(Math.max(0,i-.01))).normalize();{const c=e.length/3;for(let h=0;h<=14;h++){const f=h/14,v=a(f),d=.035*(1-f*.8);e.push(v.x-d,v.y+.01,v.z,v.x+d,v.y+.01,v.z),s.push(.45,f,.55,f)}for(let h=0;h<14;h++){const f=c+h*2;n.push(f,f+1,f+3,f,f+3,f+2)}}const u=new Z(0,1,0);for(let i=0;i<o;i++){const c=.1+i/o*.88,h=a(c),f=r(c);for(const v of[-1,1]){const d=(.7*Math.sin(Math.min(1,c*1.05+.08)*Math.PI)+.14)*(.9+.2*((i*7+(v>0?3:0))%5)/5),p=new Z(v*.78,.3-c*.35,0).addScaledVector(f,.5).normalize(),g=e.length/3,x=3;for(let w=0;w<=x;w++){const m=w/x,y=h.clone().addScaledVector(p,d*m).addScaledVector(u,-.22*d*m*m),M=.042*(1-m*.75);e.push(y.x-f.x*M,y.y-f.y*M,y.z-f.z*M,y.x+f.x*M,y.y+f.y*M+.004,y.z+f.z*M),s.push(0,m,1,m)}for(let w=0;w<x;w++){const m=g+w*2;n.push(m,m+1,m+3,m,m+3,m+2)}}}const l=new _t;return l.setAttribute("position",new Oe(e,3)),l.setAttribute("uv",new Oe(s,2)),l.setIndex(n),l.computeVertexNormals(),l}const en=new Rt,tn=new wn,on=new ps,nn=new Z,sn=new Z;function Ve(t,o,e,s,n,a,r,u,l){on.set(n,a,r,"YXZ"),tn.setFromEuler(on),nn.set(o,e,s),sn.set(u,u,u),en.compose(nn,tn,sn),t.add(en,l)}function ut(t,o=0){return o===1?new be(A(t,.04,.075),A(t,.12,.2),A(t,.03,.055)):o===2?new be(A(t,.09,.15),A(t,.18,.27),A(t,.045,.08)):new be(A(t,.05,.11),A(t,.15,.27),A(t,.03,.065))}function io(t){return new be(A(t,.55,.78),A(t,.015,.05),A(t,.2,.36))}function Cr(t,o,e,s,n=[]){const a=new Lt;a.name="foliage",a.add(Pr(t,e));const r=Be(20261212),u=new Pt(ro(),t.leaves),l=new Pt(ro(.55),t.leaves),i=new Pt(ro(.7),t.leaves),c=new Pt(Bo(3),t.bracts),h=new Pt(Bo(5),t.bracts,!1),f=new Pt(Dr(),t.fronds),v=new Pt(Tr(),t.fronds),d=new Pt(Vo(.16),t.fronds),p=new Pt(Vo(.05,.2),t.leaves,!1),g=[],x=[],w=new Pt(Bo(3),t.bracts,!1),m=new Pt(ro(.5),t.bark,!1),y=new Pt(Vo(.035,.15),t.leaves,!0),M=Be(4242),b=new Re,z=[],D=[],W=[],F=[],U=[],Y=Math.max(.3,e),ue=(S,k,q,I,E,G,K,_,H=z)=>{const B=Math.hypot(I-S,E-k,G-q),fe=new Tt(_,K,B,7,1,!0);fe.translate(0,B/2,0);const $=new Z(I-S,E-k,G-q).normalize();fe.applyQuaternion(new wn().setFromUnitVectors(new Z(0,1,0),$)),fe.translate(S,k,q),H.push(fe)},se=(S,k,q,I,E)=>{const G=new m1(I,I>.3?2:1),K=G.getAttribute("position");for(let _=0;_<K.count;_++){const H=new Z().fromBufferAttribute(K,_),B=1+.055*Math.sin(18*H.x+13*H.y+22*H.z+S);K.setXYZ(_,H.x*B,H.y*B*E,H.z*B)}G.translate(S,k,q),g.push(G)},de=(S,k,q,I,E,G,K=u,_=.09,H,B=r)=>{se(S,k,q,I*.94,.85);const fe=Math.round(E*Y);for(let $=0;$<fe;$++){const O=B()*2-1,ce=B()*Math.PI*2,ne=I*(.79+.14*Math.cbrt(B())),oe=Math.sqrt(1-O*O)*Math.cos(ce),re=Math.sqrt(1-O*O)*Math.sin(ce),Me=S+oe*ne,xe=k+O*ne*.85,T=q+re*ne;if(!(xe<.02))if(H&&B()<H.frac)Ve(H.sc,Me,xe,T,B()*6,B()*6,B()*6,H.size*A(B,.7,1.3),H.col());else{const L=Math.atan2(oe,re);Ve(K,Me,xe,T,Math.acos(Math.max(-1,Math.min(1,O)))+A(B,-.5,.5),L+A(B,-.6,.6),A(B,-.6,.6),_*A(B,.75,1.25),ut(B,G))}}};for(const S of n)de(S.x,S.y,S.z,S.r,Math.round(S.n*1.6),1,u,.092,S.flower==="red"?{col:()=>new be(.72,A(r,.01,.05),.03),frac:.14,sc:h,size:.032}:void 0);const he=Be(2202),[C,j]=ae(Ue,9.66,-.94);ue(C,De,j,C,2.43,j,.055,.034);for(let S=0;S<58;S++){const k=A(he,.18,1.95);Ve(d,C,2.43,j,-k,S*2.4,0,A(he,.48,.83),ut(he,2))}for(let S=0;S<16;S++){const[k,q]=ae(Ue,A(he,10,12.8),A(he,-1,1));de(k,A(he,3.12,3.54),q,A(he,.36,.67),280,2,u,.12,void 0,he)}const ee=Be(3164);for(let S=0;S<7;S++){const k=1.45+S*.64,q=-145.1-.5036*k-1.32,I=52.7-.864*k+.77,E=A(ee,.39,.7);ue(q,0,I,q,E,I,.095,.073);for(let G=0;G<19;G++)Ve(f,q,E,I,-A(ee,.2,1.32),2.4*G+S,0,A(ee,.51,.86),ut(ee,2))}for(const S of[-1,1])for(const k of[1.3,2.2,4.7,5.6,6.5,7.4]){const[q,I]=ae(et,k,S*.97);for(const E of[-.23,0,.23])for(let G=0;G<32;G++)Ve(d,q+E*et.ax,.313,I+E*et.az,-A(ee,.18,1.35),2.4*G,0,A(ee,.25,.49),ut(ee,2).multiplyScalar(G%4?1:2.4))}const le=E1.trees[0],[me,ye]=le.point;ue(me,0,ye,me,1.55,ye,.068,.044),de(me,1.65,ye,.65,820,1,u,.08),F.push({x:me,z:ye,r:.14});const Ae=()=>e1([...[u,l,i,c,h,f,v,d,p,w,m,y].flatMap(S=>[S.mats,S.cols]),F,U,g,x,z,D,W,b.idx]),Ee=o.beds;for(let S=0;S<Ee.length;S++){const k=Ee[S];if(k.width<.3)continue;const[q,I]=We(St,k.x,k.z),E=q>.7&&q<2.2&&I<0&&I>-1.55,G=k.lane==="cervantes"&&(E||Jo(k.x,k.z))?Ae():void 0,K=Ee[S-1];K&&K.lane===k.lane&&Math.hypot(K.x-k.x,K.z-k.z)<.9;const _=Math.floor(k.s/6.5)+(k.nx>0?100:0),H=Be(_*7919+k.lane.length*31)(),B=k.width;{const fe=Math.min(.42,B*.55),$=[new be(.85,.8,.72),new be(.75,.22,.42),new be(.45,.3,.75),new be(.9,.55,.08)][Math.floor(Be(_*31+7)()*4)];B>.8&&S%3===1&&de(k.x,.45,k.z,Math.min(.5,B*.4),180,0,u,.08),de(k.x,.18,k.z,fe,150,0,u,.07,{col:()=>$.clone().multiplyScalar(A(r,.8,1.1)),frac:.16,sc:h,size:.026})}{const fe=k.lane==="garden"?De:0,$=-k.nz,O=k.nx;if(S%2===0&&B>.35){const ne=new Xo(1,12,6,0,Math.PI*2,0,Math.PI/2);ne.scale(Math.min(.6,B*.6),.2+.06*M(),.45),ne.rotateY(Math.atan2(k.nx,k.nz)),ne.translate(k.x,fe+.08,k.z),x.push(ne);const oe=Be(S*977+_)();if(oe<.5){const re=Math.min(.62,B*.5)*A(M,.85,1.15);de(k.x,fe+.14+re*.75,k.z,re,560,0,u,.095,M()<.35?{col:()=>new be(.9,.86,.8),frac:.06,sc:h,size:.02}:void 0,M)}else if(oe<.72){const re=oe>.56,Me=Math.round(120*Y);for(let xe=0;xe<Me;xe++){const T=M()*Math.PI*2,L=Math.sqrt(M())*Math.min(.32,B*.4),ve=k.x+Math.cos(T)*L,pe=k.z+Math.sin(T)*L,Pe=A(M,.5,.9)*(1-L*.8),Xe=new be(A(M,.12,.2),A(M,.2,.28),A(M,.12,.18));Ve(y,ve,fe+.1,pe,A(M,-.35,.35)+(L>.2?.2:0),M()*6.3,A(M,-.3,.3),Pe,Xe),re&&M()<.45&&Ve(h,ve+A(M,-.03,.03),fe+.1+Pe*.95,pe+A(M,-.03,.03),M()*6,M()*6,M()*6,.022,new be(A(M,.32,.42),A(M,.2,.26),A(M,.62,.78)))}}else{for(let Me=0;Me<16;Me++){const xe=Me/16*Math.PI*2+M()*.3,T=Me<5?A(M,.15,.4):A(M,.6,1.15),L=new be(A(M,.17,.22),A(M,.26,.32),A(M,.22,.27));Ve(d,k.x,fe+.16,k.z,-T,xe,0,A(M,.75,1),L)}F.push({x:k.x,z:k.z,r:.3})}}const ce=Math.round(A(M,2,6)*Y);for(let ne=0;ne<ce;ne++){const oe=B/2+.16+Math.pow(M(),2)*.4,re=A(M,-.35,.35),Me=k.x-k.nx*oe+$*re,xe=k.z-k.nz*oe+O*re;M()<.7?Ve(w,Me,fe+.004,xe,-Math.PI/2+A(M,-.2,.2),M()*6.3,0,A(M,.025,.04),io(M)):Ve(m,Me,fe+.006,xe,-Math.PI/2+A(M,-.25,.25),M()*6.3,0,A(M,.05,.08),new be(A(M,.45,.6),A(M,.3,.4),A(M,.12,.18)))}}if(H<.2){const fe=.75+.35*Be(_*13)(),$=new N0(.62,fe,Math.min(B,.95)*.9);$.lookAt(new Z(k.nx,0,k.nz)),$.translate(k.x,fe/2,k.z),g.push($);const O=340;for(let ce=0;ce<O*Y;ce++){const ne=r(),oe=A(r,-.3,.3),re=Math.min(B,.95)*.45,Me=ne<.35?A(r,-re,re):(ne<.7?-1:1)*(re-.002),xe=k.x-k.nz*oe+k.nx*Me,T=k.z+k.nx*oe+k.nz*Me,L=ne<.35?fe-.002:A(r,.05,fe);Ve(l,xe,L,T,A(r,-1.5,1.5),r()*6.3,A(r,-1,1),.065*A(r,.8,1.2),ut(r,1))}}else if(H<.62){if(S%2===0){const fe=Math.min(.55,B*.55),$=H<.52;de(k.x,fe*.95,k.z,fe,160,0,u,.07,$?{col:()=>new be(A(r,.3,.4),A(r,.45,.55),A(r,.75,.9)),frac:.22,sc:h,size:.018}:{col:()=>new be(.75,A(r,.02,.06),.04),frac:.08,sc:h,size:.025})}}else if(H<.8){if(S%2===0){const fe=Math.round(16*Y);for(let $=0;$<fe;$++){const O=r()*Math.PI*2,ce=A(r,.3,1.1);Ve(i,k.x+A(r,-.2,.2),A(r,.05,.3),k.z+A(r,-.2,.2),-ce,O,0,A(r,.22,.38),ut(r,0))}}}else if(H<.88&&S%6===0&&B>.6){for(let fe=0;fe<3;fe++){const $=fe/3*Math.PI*2+r(),O=A(r,.38,.5);de(k.x+Math.cos($)*.22,O*.95+A(r,0,.25),k.z+Math.sin($)*.22,O,200,0,u,.075,{col:()=>new be(.9,.86,.78),frac:.05,sc:h,size:.02})}F.push({x:k.x,z:k.z,r:.35})}else de(k.x,.18,k.z,.3,90,0,u,.07);G==null||G()}{((I,E,G,K,_)=>{for(let H=0;H<_*Y;H++){const B=M()*E,$=(M()<.5?-1:1)*(G-.03-Math.pow(M(),3)*.4),O=I.ox+I.ax*B+I.cx*$,ce=I.oz+I.az*B+I.cz*$;M()<.62?Ve(w,O,K+.006,ce,-Math.PI/2+A(M,-.45,.45),M()*6.3,A(M,-.3,.3),A(M,.04,.065),io(M).multiplyScalar(A(M,.85,1.25))):Ve(m,O,K+.012,ce,-Math.PI/2+A(M,-.6,.6),M()*6.3,A(M,-.6,.6),A(M,.07,.11),new be(A(M,.42,.58),A(M,.28,.38),A(M,.1,.16)))}})(Ke,it,Ne,Ce,64);const k=Be(60613);((I,E,G,K,_,H)=>{for(let B=0;B<H;B++){const fe=A(k,E,G),O=(B%2===0?-1:1)*(K-A(k,.28,.8)),ce=Math.round(A(k,7,15));for(let ne=0;ne<ce;ne++){const oe=Math.pow(k(),.7)*A(k,.16,.32),re=k()*Math.PI*2,Me=fe+Math.cos(re)*oe*1.6,xe=Math.max(-K+.22,Math.min(K-.22,O+Math.sin(re)*oe)),T=I.ox+I.ax*Me+I.cx*xe,L=I.oz+I.az*Me+I.cz*xe;if(k()<.72)Ve(w,T,_+.006+ne*4e-4,L,-Math.PI/2+A(k,-.3,.3),k()*6.3,A(k,-.25,.25),A(k,.075,.11),io(k).multiplyScalar(A(k,1,1.3)));else{const pe=k()<.5?new be(A(k,.5,.62),A(k,.33,.42),A(k,.1,.15)):new be(A(k,.32,.42),A(k,.2,.26),A(k,.08,.12));Ve(m,T,_+.02,L,-Math.PI/2+A(k,-.7,.7),k()*6.3,A(k,-.9,.9),A(k,.11,.16),pe)}}}})(Ke,1,it-.3,Ne,Ce,3)}for(const S of o.climbers){const k=S.q[0]-S.p[0],q=S.q[1]-S.p[1],I=Math.hypot(k,q);if(I<1)continue;const E=k/I,G=q/I,[K,_]=Kt(...S.p),H=K>29&&K<29.6&&_<-1.7&&_>-2.1,B=K>8&&K<26.1&&Math.abs(_)<2.3||H?Ae():void 0,fe=Math.max(1,Math.floor(I/3.2));for(let $=0;$<fe;$++){if(r()>.8&&S.base===void 0)continue;const O=($+.5)*(I/fe)+(S.base===void 0?A(r,-.6,.6):0),ce=S.base===void 0?A(r,1.4,2.6):I,ne=S.p[0]+E*(S.stemAt??O)+S.n[0]*.12,oe=S.p[1]+G*(S.stemAt??O)+S.n[1]*.12;if(s(ne,oe,.05))continue;const re=0;ue(ne-S.n[0]*.06,re,oe-S.n[1]*.06,ne-S.n[0]*.04,S.top*.7,oe-S.n[1]*.04,.045,.028);for(let xe=0;xe<2;xe++){const T=A(r,-.5,.5);r(),ue(ne-S.n[0]*.04,S.top*.45,oe-S.n[1]*.04,ne+E*T-S.n[0]*.03,S.top-A(r,.3,.6),oe+G*T-S.n[1]*.03,.018,.01)}const Me=Math.round(ce*62*Y);for(let xe=0;xe<Me;xe++){const T=A(r,-.5,.5)*ce,L=Math.pow(r(),.7),ve=S.top+.2-L*(S.base===void 0?Math.min(2.4,S.top*.85):S.top-S.base)*(.55+.45*Math.cos(T*1.4));if(ve<.25)continue;const pe=.08+A(r,0,.3)*(1-L*.6)+(ve>S.top-.25?A(r,-.35,.05):0),Pe=A(r,.14,.26),Xe=r(),Qe=Math.round(A(r,14,26)),bt=io(r);Xe<.25&&bt.setRGB(A(r,.42,.55),A(r,.01,.03),A(r,.08,.14));for(let lt=0;lt<Qe+14;lt++){const Ft=A(r,-1,1)*Pe,A0=A(r,-1,.6)*Pe,E0=A(r,-.4,1)*Pe,Co=S.p[0]+E*(O+T+Ft)+S.n[0]*(pe+E0),Y0=ve+A0,Ao=S.p[1]+G*(O+T+Ft)+S.n[1]*(pe+E0);if(!(Y0<.15)&&!(s(Co,Ao,-.05)&&Y0<2))if(lt<Qe){const Bn=bt.clone().multiplyScalar(A(r,.8,1.15));Ve(c,Co,Y0,Ao,r()*6,r()*6,r()*6,A(r,.045,.07),Bn)}else Ve(u,Co,Y0,Ao,r()*6,r()*6,r()*6,A(r,.08,.12),ut(r,1))}}for(const xe of[1.2,2,2.8]){if(S.base!==void 0||xe>S.top-.15||xe<re+.3)continue;const T=S.p[0]+E*O+S.n[0]*.035,L=S.p[1]+G*O+S.n[1]*.035;b.obox(T,L,E,G,ce+.4,.008,xe-.004,xe+.004)}U.push({x:ne,z:oe,kind:"cicada"})}B==null||B()}const we=(S,k,q,I,E)=>{if(s(S,k,.3))return;const G=Be(Math.round(S*1009+k*1709)),K=Be(Math.round(k*1777+S*379)),_=new Z(S+A(G,-.14,.14),q*.49,k+A(G,-.14,.14));ue(S,0,k,_.x,_.y,_.z,.16,.11);const H=E?6:5;for(let B=0;B<=H;B++){const fe=B*2*Math.PI/H+A(G,-.25,.25),$=B===H?0:I*A(G,.36,.52),O=new Z(S+Math.cos(fe)*$,q*(B===H?.87:A(G,.65,.78)),k+Math.sin(fe)*$);ue(_.x,_.y,_.z,O.x,O.y,O.z,.084,.043);for(let ce=0;ce<6;ce++){const ne=fe+ce*2.4,oe=I*A(G,.11,.27),re=O.clone().add(new Z(oe*Math.cos(ne),I*A(G,-.025,.21),oe*Math.sin(ne)));ue(O.x,O.y,O.z,re.x,re.y,re.z,.034,.012);const Me=I*A(G,.14,.21);se(re.x,re.y,re.z,Me*.82,.84);for(let xe=0;xe<18;xe++){const T=xe*2.4+ne,L=(xe+.5)/9-1,ve=Math.sqrt(1-L*L),pe=new Z(Math.cos(T)*ve,L*.84,Math.sin(T)*ve).multiplyScalar(Me),Pe=re.clone().addScaledVector(pe,.53),Xe=re.clone().add(pe);ue(re.x,re.y,re.z,Xe.x,Xe.y,Xe.z,.011,.004);for(let Qe=0;Qe<Math.ceil(6+6*Y);Qe++){const bt=Xe.clone().lerp(Pe,K()*.42);Ve(u,bt.x,bt.y,bt.z,A(K,.55,2.25),Math.PI/2-T+A(K,-1.35,1.35),A(K,-.75,.75),A(K,.1,.18),ut(K,ce%3===0?2:0))}}}}F.push({x:S,z:k,r:.3}),U.push({x:S,z:k,kind:"cicada"})},P=(S,k,q)=>{const I=S+A(r,-.4,.4),E=k+A(r,-.4,.4);ue(S,0,k,I,q,E,.26,.2,D),ue(I,q-.6,E,I,q+.15,E,.3,.34,D);const G=26;for(let K=0;K<G;K++){const _=K%3===0,H=_?A(r,.35,.75):A(r,-.45,.1),B=K*2.399+r()*.25;Ve(v,I,q+(_?.12:0),E,H,B,A(r,-.15,.15),(_?.75:1)*A(r,.9,1.15),ut(r,2))}F.push({x:S,z:k,r:.35})},N=(S,k,q)=>{ue(S,0,k,S,q*.3,k,.12,.1);const I=new Tt(.06,.5,q-.7,10,6),E=I.getAttribute("position");for(let K=0;K<E.count;K++){const _=E.getY(K)/(q-.7)+.5,H=Math.sin(Math.min(1,(1-_)*1.25)*Math.PI*.5)*.5+.04,B=Math.atan2(E.getZ(K),E.getX(K)),fe=H*(.9+.15*Math.sin(B*5+_*9));E.setXYZ(K,Math.cos(B)*fe,E.getY(K),Math.sin(B)*fe)}I.computeVertexNormals(),I.translate(S,.7+(q-.7)/2,k),g.push(I);const G=Math.round(1700*Y);for(let K=0;K<G;K++){const _=r(),H=.6+_*(q-.6),B=.55*Math.sin(Math.min(1,(1-_)*1.25)*Math.PI*.5)*(.85+.25*r())+.05,fe=r()*Math.PI*2;Ve(l,S+Math.cos(fe)*B,H,k+Math.sin(fe)*B,A(r,-1.2,0),fe+Math.PI/2,A(r,-.5,.5),A(r,.13,.18),ut(r,1))}};we(-149.3,37,4.6,2.6,!0),we(-147.2,42.8,4.2,2.4,!0),we(-168.46,11.7,6,3.4,!1),we(-163,15.9,5.2,3,!1),we(-175.35,7,4.4,3,!0),we(-157.2,61.8,4,2.2,!0),we(-139,47,5,3,!1),we(-166.5,79.7,4.2,2.4,!0);const te=Ae();P(-188.4,75.6,9),te();for(const[S,k,q]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])P(S,k,q);for(const[S,k,q]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])N(S,k,q);const Q=(S,k,q)=>{for(let E=0;E<34;E++){const G=E/34,K=.15+G*1.15,_=new be(A(r,.1,.14),A(r,.2,.25),A(r,.15,.19));Ve(d,S,.04,k,-K,E*2.399+r()*.2,0,q*(1.05-G*.45)*A(r,.9,1.1),_)}F.push({x:S,z:k,r:.35*q+.2})},R=(S,k,q=1)=>{for(let I=0;I<12;I++){const E=r()*6.3,G=A(r,.1,.6);ue(S,0,k,S+Math.sin(E)*Math.sin(G)*.5*q,Math.cos(G)*.5*q,k+Math.cos(E)*Math.sin(G)*.5*q,.012*q,.01*q),Ve(d,S+Math.sin(E)*Math.sin(G)*.5*q,Math.cos(G)*.5*q,k+Math.cos(E)*Math.sin(G)*.5*q,-G-.2,E,A(r,-.3,.3),A(r,.5,.75)*q,ut(r,0))}for(let I=0;I<4;I++){const E=S+A(r,-.25,.25),G=A(r,.85,1.1)*q,K=k+A(r,-.25,.25);ue(S,0,k,E,G,K,.009*q,.005*q),Ve(h,E,G,K,0,r()*6,1.4,.06,new be(.8,.28,.03))}F.push({x:S,z:k,r:.4})};P(-169.9,11.6,5.4),P(-169.7,28.4,4.3),R(-178.87,26.5,2.4),R(-178.15,26.19,2.1),R(-172.2,28.4),Q(-178,28.1,.75),Q(-183.1,12.5,.9),Q(-169.4,12.2,.7);const V=(S,k,q,I,E,G,K=0)=>{const _=Math.hypot(q-S,I-k),H=(q-S)/_,B=(I-k)/_,fe=new N0(_-K,E-.08,G-.1);fe.rotateY(-Math.atan2(B,H)),fe.translate((S+q-K*H)/2,(E-.08)/2,(k+I-K*B)/2),g.push(fe);const $=Math.round(_*G*260*Y);for(let O=0;O<$;O++){const ce=A(r,0,_-K),ne=r();let oe=A(r,-.5,.5)*G,re=A(r,.05,E);ne<.4?re=E+A(r,-.04,.02):oe=(ne<.7?-.5:.5)*G+A(r,-.03,.03),Ve(l,S+H*ce-B*oe,re,k+B*ce+H*oe,A(r,-1.5,1.5),r()*6.3,A(r,-1,1),.07*A(r,.8,1.2),ut(r,1))}for(let O=.3;O<_-K;O+=.6)F.push({x:S+H*O,z:k+B*O,r:G*.5+.05})};for(const[S,k,q]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){V(...ae(Ze,S,1.23),...ae(Ze,k,1.23),q,.59);for(let I=S+.28;I<k;I+=.47){const[E,G]=ae(Ze,I,1.11);de(E,q-.1,G,.24,95,0,u,.072,{col:()=>new be(.36,.45,.84),frac:.24,sc:h,size:.043})}}for(const S of[-1,1]){const k=ae(et,-.3,S*1.6),q=ae(et,-3.7,S*1.6);V(...k,...q,S>0?1.1:.74,.68)}V(ze.x0+.6,ze.z1-.55,ze.x1-2.2,ze.z1-.55,.85,.7),V(ze.x0+.5,ze.z0+.8,ze.x0+.5,ze.z1-2.6,.95,.7),V(ze.x0+1.2,ze.z0+.5,ze.x1-3,ze.z0+.5,.8,.6);{const S=Math.round(9e3*Y);for(let k=0;k<S;k++){const q=A(r,ze.x0+.9,ze.x1-.3),I=A(r,ze.z0+.9,ze.z1-1);if(o1(q,I))continue;const E=new be(A(r,.05,.1),A(r,.12,.2),A(r,.025,.045));Ve(p,q,0,I,A(r,-.35,.35),r()*6.3,A(r,-.3,.3),A(r,.06,.11),E)}}for(const S of E1.trees.slice(1)){const[k,q]=S.point;ue(k,0,q,k,S.trunk+.54,q,.065,.04),de(k,S.trunk+S.crownHeight/2,q,S.crown/2,960,1,u,.076),F.push({x:k,z:q,r:.15})}for(const S of Qt.cypresses)N(S.at[0],S.at[1],S.height);for(const S of B0.planters){const k=(S.o[0]+S.o[1])/2;V(...ae(St,S.s[0],k),...ae(St,S.s[1],k),S.planting.height,.34);for(let q=S.s[0]+.2;q<S.s[1];q+=.37){const[I,E]=ae(St,q,k);de(I,A(ee,1.14,1.38),E,.245,126,0,u,.068,{col:()=>new be(.85,.15,.025),frac:.12,sc:h,size:.044})}}for(const S of So){const[k,q,I,E]=S;for(let G=0;G<3800*Y;G++){const K=r(),_=r(),H=B=>(1-_)*(k[B]+(q[B]-k[B])*K)+_*(E[B]+(I[B]-E[B])*K);Ve(p,H(0),.098,H(1),A(r,-.38,.38),r()*6.28,0,A(r,.035,.076),ut(r,2))}}for(const S of[-1,1]){const[k,q]=ae($e,-1.55,S*1.34);for(let G=0;G<24;G++)Ve(i,k,Ce+.08,q,-A(ee,.14,.83),G*2.4,0,A(ee,.65,1.42),ut(ee,0));const[I,E]=ae($e,gt-1.65,S*.83);b.obox(I,E,1,0,.013,.013,2.82,3.46),de(I,2.78,E,.36,325,1,u,.075);for(let G=0;G<6;G++){const K=G*2.39;for(let _=0;_<11;_++)Ve(u,I+Math.cos(K)*.22,2.73-_*.05,E+Math.sin(K)*.22,2.1,K+_,0,.135,ut(ee,0))}}P(-122.57,81.95,7.1),we(-138.07,82.45,4.3,2.2,!0),we(-142.07,86.45,5.7,3.4,!1),we(-139.07,98.45,5.5,2.6,!1);for(const[S,k]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])R(S,k,2.6);V(-138.64,90.42,-134.84,98.71,1.44,.8);for(let S=0;S<32;S++){const k=S/32,q=-138.39+k*3.68,I=90.36+k*8.22;de(q,A(ee,1.27,1.48),I,A(ee,.21,.32),90,1,u,.085,{col:()=>new be(.71,.024,.04),frac:.085,sc:h,size:.057})}V(-134.96,98.59,-136.61,99.59,1.42,.66);for(let S=0;S<9;S++)de(-134.95-S*.2,1.37,98.66+S*.12,.235,80,1,u,.08,{col:()=>new be(.71,.024,.04),frac:.09,sc:h,size:.055});V(-135.95,83.3,-125,82.1,1.15,.65),V(-124.9,82.1,-118.3,83.5,1.14,.69),V(-118.2,86.22,-117.1,93.57,1.04,.85),V(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[S,k]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])R(S,k,2.38);we(-112.4,84.9,5.7,3.3,!1),P(-111.8,89.3,8.7),N(-115.2,86.8,5.4);const J=[u.build("leaves"),l.build("hedge-leaves"),i.build("big-leaves"),c.build("bougainvillea"),h.build("flowers"),f.build("fan-palms"),v.build("feather-palms"),d.build("blades"),p.build("lawn-tufts"),w.build("fallen-petals"),m.build("dry-leaves"),y.build("herbs")];if(b.vertexCount){const S=new Ie(b.build(),t.ironBlack);S.castShadow=!0,S.receiveShadow=!0,a.add(S)}for(const S of J)S&&a.add(S);const ie=(S,k,q)=>{if(!S.length)return;const I=v0(S),E=new Ie(I,k);E.castShadow=!0,E.receiveShadow=!0,E.name=q,a.add(E)};return ie(z,t.bark,"trunks"),ie(D,t.palmBark,"palm-trunks"),ie(W,t.foliageCore,"hedge-cores"),ie(g,t.foliageCore,"foliage-cores"),ie(x,t.soilMound,"soil-mounds"),{group:a,obstacles:F,emitters:U}}function v0(t){const o=[],e=[],s=[],n=[];for(const r of t){const u=(r.index,r),l=o.length/3,i=u.getAttribute("position"),c=u.getAttribute("normal"),h=u.getAttribute("uv");for(let f=0;f<i.count;f++)o.push(i.getX(f),i.getY(f),i.getZ(f)),c?e.push(c.getX(f),c.getY(f),c.getZ(f)):e.push(0,1,0),h?s.push(h.getX(f),h.getY(f)):s.push(0,0);if(u.index)for(let f=0;f<u.index.count;f++)n.push(u.index.getX(f)+l);else for(let f=0;f<i.count;f++)n.push(l+f);r.dispose()}const a=new _t;return a.setAttribute("position",new Oe(o,3)),a.setAttribute("normal",new Oe(e,3)),a.setAttribute("uv",new Oe(s,2)),a.setIndex(o.length/3>65535?new pn(n,1):new vn(n,1)),a.computeBoundingSphere(),a}let M0=[],L0=[];function an(t,o,e,s,n=28){const a=new xn(t.map(([r,u])=>new ot(r,u)),n);return a.translate(o,e,s),a}function l1(t,o,e=0){for(const s of Ct)if(c0(s,t,o).d<=s.hw+e)return!0;for(const s of rt)if(dt(s,t,o,e))return!0;return t>ze.x0-e&&t<ze.x1+e&&o>ze.z0-e&&o<ze.z1+e}function Ar(){const t=[];for(const e of Ct)for(const s of Qa(e,e.front))t.push([ht(s)]);t.push([ht(At(Ue,-2.6,pt+.01,-Te-.3,Te+.3))]);for(const{side:e,bays:s}of P1)for(const n of s)t.push([ht(At(Ue,n-C0/2-.04,n+C0/2+.04,e*(Te+.25),e*(Te+bo+.12)))]);t.push([ht(At(Ue,Ye.a0,Ye.a1,-Ye.hw,Ye.hw))]),t.push([ht(At(Ue,at.a0-.01,at.a1+.3,-1.7-.32,at.hw+.32))]),t.push([ht(At(Ke,-1,it+1.05,-Ne-.3,Ne+.3))]),t.push([ht([[ze.x0,ze.z0],[ze.x1,ze.z0],[ze.x1,ze.z1],[ze.x0,ze.z1]])]);for(const e of So)t.push([ht(e)]);t.push([ht(S1)]),t.push([ht(At(H0,-.4,4.55,-.6,.6))]),t.push([ht(At($e,-1.2,gt+1.3,-1.65,1.65))]);const o=[];for(let e=0;e<20;e++)o.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return t.push([ht(o)]),t}function ht(t){const o=t.map(n=>[n[0],n[1]]),e=o[0],s=o[o.length-1];return(e[0]!==s[0]||e[1]!==s[1])&&o.push([e[0],e[1]]),o}function rn(t,o,e){for(const s of t){if(!$t(o,e,s[0]))continue;let n=!1;for(let a=1;a<s.length;a++)$t(o,e,s[a])&&(n=!0);if(!n)return!0}return!1}function m0(t){return(o,e,s,n,a,r,u)=>{const l=(e+s)/2,i=(n+a)/2,c=t.p[0]+t.d[0]*l+t.n[0]*i,h=t.p[1]+t.d[1]*l+t.n[1]*i;o.obox(c,h,t.d[0],t.d[1],Math.abs(s-e),Math.abs(a-n),r,u)}}function Er(t,o,e,s,n,a){const r=(v,d)=>[o.p[0]+o.d[0]*v+o.n[0]*d,o.p[1]+o.d[1]*v+o.n[1]*d],u=r(e,.02),l=r(s,.02),i=r(s,a),c=r(e,a),h=n-a*.38;t.awning.quad([u[0],n,u[1]],[c[0],h,c[1]],[i[0],h,i[1]],[l[0],n,l[1]]),t.awning.quad([c[0],h,c[1]],[c[0],h-.2,c[1]],[i[0],h-.2,i[1]],[i[0],h,i[1]]);const f=m0(o);for(const v of[e+.05,s-.05])f(t.ironB,v-.01,v+.01,0,a,h-.02,h)}function qr(t,o,e,s,n){const a=m0(o),r=n/2;Ht(t,a,e,.85,s+.1,s+2.15),a(t.timberDark,e-r,e+r,0,.95,s-.12,s);for(const d of[e-r+.1,e,e+r-.1])a(t.timberDark,d-.05,d+.05,0,.85,s-.3,s-.12);a(t.timber,e-r,e+r,.88,.95,s+.95,s+1);for(let d=e-r+.04;d<=e+r-.03;d+=.12)a(t.ironB,d-.009,d+.009,.9,.92,s,s+.95);for(const d of[-1,1]){a(t.timber,e+d*r-.035,e+d*r+.035,0,.95,s+.95,s+1);for(let p=.08;p<.9;p+=.12)a(t.ironB,e+d*r-.009,e+d*r+.009,p-.009,p+.009,s,s+.95)}const u=(d,p)=>[o.p[0]+o.d[0]*d+o.n[0]*p,o.p[1]+o.d[1]*d+o.n[1]*p],l=s+2.55,i=u(e-r-.15,0),c=u(e+r+.15,0),h=u(e+r+.15,1.15),f=u(e-r-.15,1.15),v=Math.hypot(1.15,.42);t.roof.quadUV([f[0],l-.42,f[1]],[h[0],l-.42,h[1]],[c[0],l,c[1]],[i[0],l,i[1]],[0,0],[n+.3,0],[n+.3,v],[0,v]),t.soffit.quad([i[0],l-.05,i[1]],[c[0],l-.05,c[1]],[h[0],l-.46,h[1]],[f[0],l-.46,f[1]]),a(t.terra,e-r-.15,e+r+.15,1.08,1.15,l-.5,l-.42);for(const d of[-1,1])a(t.timberDark,e+d*(r+.05)-.05,e+d*(r+.05)+.05,0,1.05,l-.5,l-.42),a(t.timberDark,e+d*(r+.05)-.04,e+d*(r+.05)+.04,0,.08,l-1.1,l-.42)}function $o(t,o,e,s){const n=s-.51,[a,r]=ae(o,e,0);for(const u of[-.077,.077])for(const l of[-.077,.077])ke(t.ironB,o,e+u-.006,e+u+.006,l-.006,l+.006,n,n+.245);ke(t.pane,o,e-.074,e+.074,-.074,.074,n,n+.245),ke(t.ironB,o,e-.09,e+.09,-.09,.09,n-.012,n+.01),M0.push(an([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],a,n+.245,r)),M0.push(an([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],a,n-.07,r))}function cn(t,o,e,s,n,a,r,u){const l=[o.d[0]*Math.cos(r)*u+o.n[0]*Math.sin(r),o.d[1]*Math.cos(r)*u+o.n[1]*Math.sin(r)],i=o.p[0]+o.d[0]*e+o.n[0]*.03,c=o.p[1]+o.d[1]*e+o.n[1]*.03,h=i+l[0]*(s/2),f=c+l[1]*(s/2),v=[l[0]*u,l[1]*u];t.timber.obox(h,f,v[0],v[1],s,.035,n,n+.06),t.timber.obox(h,f,v[0],v[1],s,.035,a-.06,a);for(const d of[-1,1])t.timber.obox(h+l[0]*d*(s/2-.025),f+l[1]*d*(s/2-.025),v[0],v[1],.05,.035,n,a);for(let d=n+.08;d<a-.08;d+=.055)t.timber.obox(h,f,v[0],v[1],s-.08,.026,d,d+.035)}function xt(t,o,e,s,n,a,r,u=t.timber){o(u,e,e+.05,r,r+.035,n,a),o(u,s-.05,s,r,r+.035,n,a),o(u,e,s,r,r+.035,n,n+.06),o(u,e,s,r,r+.035,a-.06,a);for(let i=n+.08;i<a-.08;i+=.055)o(u,e+.04,s-.04,r+.005,r+.035-.004,i,i+.035)}function u1(t,o,e,s,n,a,r){const u=s/2+.06,l=.016;for(let i=e-u+.05;i<=e+u-.04;i+=.105)o(t.ironG,i-l/2,i+l/2,r-l,r,n-.02,a+.02);for(const i of[n+.05,(n+a)/2,a-.05])o(t.ironG,e-u,e+u,r-l*1.4,r+.004,i-.012,i+.012),o(t.ironG,e-u-.01,e-u+.01,.01,r,i-.01,i+.01),o(t.ironG,e+u-.01,e+u+.01,.01,r,i-.01,i+.01);for(let i=n+.2;i<a-.1;i+=.3)o(t.ironG,e-u-.008,e-u+.008,.02,r,i-.008,i+.008),o(t.ironG,e+u-.008,e+u+.008,.02,r,i-.008,i+.008);o(t.painted,e-u-.08,e+u+.08,0,r+.07,a+.03,a+.1),o(t.painted,e-u-.04,e+u+.04,0,r+.04,a+.1,a+.15),o(t.terra,e-u-.05,e+u+.05,0,r+.05,n-.1,n-.03)}let vo=[];function Wn(t,o,e,s){t({obox:(a,r,u,l,i,c,h)=>vo.push([a,r,h,s])},o-.01,o+.01,0,.002,e,e+.01)}function Ht(t,o,e,s,n,a){const r=s/2;Wn(o,e,n-.11,r+.08);const u=.17;o(t.glass,e-r,e+r,-.02,.006,n,a),o(t.painted,e-r-.12,e-r,0,u,n-.02,a+.12),o(t.painted,e+r,e+r+.12,0,u,n-.02,a+.12),o(t.painted,e-r-.12,e+r+.12,0,u,a,a+.12),o(t.painted,e-r-.17,e+r+.17,0,u-.03,a+.12,a+.17),o(t.timberDark,e-.02,e+.02,0,.02,n,a),o(t.timberDark,e-r,e+r,0,.02,n+(a-n)*.62,n+(a-n)*.62+.04),o(t.terra,e-r-.14,e+r+.14,0,u+.07,n-.06,n),o(t.painted,e-r-.1,e+r+.1,0,u-.02,n-.11,n-.06)}function Rr(t,o,e,s,n){const a=s/2,r=2.12,u=n()<.7?t.timber:t.timberDark;o(u,e-a,e+a,-.04,0,0,r);const l=s>1.15?2:1,i=s/l;for(let c=0;c<l;c++){const h=e-a+c*i;for(let f=0;f<3;f++){const v=.18+f*.64;o(u,h+.09,h+i-.09,0,.022,v,v+.52)}o(t.ironB,h+i*(c===0?.85:.15)-.015,h+i*(c===0?.85:.15)+.015,0,.06,1,1.06)}o(t.timberDark,e-a-.09,e-a,-.04,.1,0,r+.09),o(t.timberDark,e+a,e+a+.09,-.04,.1,0,r+.09),o(t.timberDark,e-a-.09,e+a+.09,-.04,.1,r,r+.09),o(t.painted,e-a-.24,e-a-.09,0,.2,0,r+.24),o(t.painted,e+a+.09,e+a+.24,0,.2,0,r+.24),o(t.painted,e-a-.24,e+a+.24,0,.2,r+.09,r+.24),o(t.terra,e-a-.05,e+a+.05,0,.34,0,.11),o(t.ceramic,e+a+.32,e+a+.54,0,.015,1.55,1.72),o(t.coir,e-a+.08,e+a-.08,.36,.86,0,.018),o(t.timberDark,e-a+.06,e+a-.06,.34,.36,0,.02),o(t.painted,e-a-.4,e-a-.32,0,.025,1.18,1.28),o(t.painted,e-a-.385,e-a-.335,0,.012,1.28,2.2),n()<.55&&(o(t.ironG,e+a+.3,e+a+.58,0,.1,1,1.32),Wn(o,e+a+.44,1,.13),o(t.ironB,e+a+.34,e+a+.54,.1,.106,1.24,1.26))}function Un(t,o,e,s){o(t.painted,e-.13,e+.13,0,.03,s-.08,s+.08);for(let n=-2;n<=2;n++)o(t.ironB,e-.1,e+.1,0,.035,s+n*.028-.006,s+n*.028+.006)}function f1(t,o,e,s){o(t.painted,e-.045,e+.045,.04,.13,.12,s-.15);for(let n=.6;n<s-.3;n+=1.2)o(t.ironB,e-.06,e+.06,0,.05,n,n+.03);o(t.painted,e-.05,e+.12,.04,.16,0,.14),o(t.painted,e-.11,e+.11,0,.2,s-.22,s-.12),o(t.painted,e+.16,e+.42,0,.09,.55,.88)}function Gr(t,o,e){const s=m0(o),n=o.len;if(n<2.4)return;const a=Math.max(1,Math.floor((n-.6)/2.7)),r=n/a,u=Mn.some(({facade:i})=>[o.p,o.q].every(([c,h])=>i.some(([f,v])=>Math.hypot(c-f,h-v)<.001))),l=o.H>4.5;for(let i=0;i<a;i++){const c=r*(i+.5),h=e(),f=h<.62&&e()<.55;!u&&h<.62?(Ht(t,s,c,.8,1,2),f?(xt(t,s,c-.41,c-.01,1.01,1.99,.03,t.shutterG),xt(t,s,c+.01,c+.41,1.01,1.99,.03,t.shutterG)):(xt(t,s,c-.98,c-.56,1.01,1.99,0,t.shutterG),xt(t,s,c+.56,c+.98,1.01,1.99,0,t.shutterG))):!u&&h<.8&&(Ht(t,s,c,.5,1.45,1.95),u1(t,s,c,.5,1.45,1.95,.1)),l&&e()<.85&&(Ht(t,s,c,.8,3.55,4.75),e()<.5?(xt(t,s,c-.98,c-.56,3.56,4.74,0,t.shutterG),xt(t,s,c+.56,c+.98,3.56,4.74,0,t.shutterG)):(xt(t,s,c-.41,c-.01,3.56,4.74,.03,t.timber),xt(t,s,c+.01,c+.41,3.56,4.74,.03,t.timber))),e()<.3&&Un(t,s,c+.9,.3)}n>3&&e()<.6&&f1(t,s,n-.25,o.H)}function Ir(t,o,e,s,n){t.stucco.obox(o,e,1,0,.6,.48,s,s+n),t.painted.obox(o,e,1,0,.7,.58,s+n,s+n+.06);for(const a of[-1,1])t.painted.obox(o+a*.24,e,1,0,.1,.4,s+n+.06,s+n+.3);t.terra.obox(o,e,1,0,.8,.66,s+n+.3,s+n+.36),t.roof.obox(o,e,1,0,.74,.6,s+n+.36,s+n+.44)}function _r(t,o,e,s){Ht(t,o,e,.85,s+.1,s+2.15),o(t.painted,e-.85,e+.85,0,.55,s-.1,s),o(t.ironB,e-.85,e+.85,.5,.54,s+.92,s+.96);for(let n=e-.82;n<=e+.83;n+=.11)o(t.ironB,n-.007,n+.007,.515,.53,s,s+.93);o(t.ironB,e-.86,e-.84,0,.54,s+.92,s+.96),o(t.ironB,e+.84,e+.86,0,.54,s+.92,s+.96)}function Vn(t,o,e,s,n,a){o(t.ironB,e-.015,e+.015,0,.26,s+.33,s+.36),o(t.ironB,e-.04,e+.04,0,.02,s+.2,s+.42),o(t.lantern,e-.07,e+.07,.17,.31,s,s+.28),o(t.ironB,e-.095,e+.095,.145,.335,s+.28,s+.33),o(t.ironB,e-.05,e+.05,.19,.29,s+.33,s+.38),o(t.ironB,e-.08,e+.08,.16,.32,s-.04,s);const r=a.p[0]+a.d[0]*e+a.n[0]*.24,u=a.p[1]+a.d[1]*e+a.n[1]*.24;n.push({x:r,y:s+.14,z:u,hanging:!1})}function Lr(t,o,e,s){const n=m0(o),a=o.len;if(a<1.4)return;const r=Math.max(1,Math.floor((a-.6)/2.5)),u=a/r,l=o.H>4.5;for(let i=0;i<r;i++){const c=u*(i+.5),h=e();if(h<.42?(Ht(t,n,c,.95,.85,1.95),e()<.6&&(xt(t,n,c-.46,c-.01,.86,1.94,.008),xt(t,n,c+.01,c+.46,.86,1.94,.008)),u1(t,n,c,.95,.85,1.95,.26),e()<.5&&Un(t,n,c+.85,.32)):h<.62?Rr(t,n,c,e()<.5?1:1.4,e):h<.78&&(Ht(t,n,c,.6,1.25,1.85),u1(t,n,c,.6,1.25,1.85,.12)),o.kind==="pool"&&h<.78&&e()<.6&&Er(t,o,c-Math.min(1,u*.42),c+Math.min(1,u*.42),2.45,1.15),l&&o.kind==="pool"&&e()<.5)qr(t,o,c,3.3,Math.min(1.9,u*.8));else if(l){const f=e();if(f<.55){Ht(t,n,c,.9,3.55,4.85);const v=ln(e)*1.3+.15,d=ln(e)*1.3+.15;cn(t,o,c-.58,.46,3.55,4.85,Math.PI-v,1),cn(t,o,c+.58,.46,3.55,4.85,d,1)}else f<.75?_r(t,n,c,3.3):f<.85&&(Ht(t,n,c,.9,3.55,4.85),xt(t,n,c-.46,c-.01,3.56,4.84,.06),xt(t,n,c+.01,c+.46,3.56,4.84,.06))}i%3===1&&e()<.7&&Vn(t,n,Math.min(a-.3,c+u*.5),2.25,s,o)}a>3&&e()<.75&&f1(t,n,.25,o.H),a>7&&e()<.5&&f1(t,n,a-.25,o.H)}function ln(t){return t()}function Fr(t,o){const e=m0(o);e(t.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),e(t.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function co(t,o,e=1){const n=Math.max(.7,Math.min(2.2,e)),a=(.55+n)*.4,r=o.H-.06,u=(d,p)=>[o.p[0]+o.d[0]*d+o.n[0]*p,o.p[1]+o.d[1]*d+o.n[1]*p],l=u(-.05,.55),i=u(o.len+.05,.55),c=u(o.len+.05,-n),h=u(-.05,-n),f=Math.hypot(.55+n,a);t.roof.quadUV([l[0],r,l[1]],[i[0],r,i[1]],[c[0],r+a,c[1]],[h[0],r+a,h[1]],[0,0],[o.len+.1,0],[o.len+.1,f],[0,f]),t.soffit.quad([i[0],r-.05,i[1]],[l[0],r-.05,l[1]],[h[0],r+a-.05,h[1]],[c[0],r+a-.05,c[1]]),t.soffit.quad([l[0],r-.05,l[1]],[i[0],r-.05,i[1]],[c[0],r+a-.05,c[1]],[h[0],r+a-.05,h[1]]);const v=m0(o);for(let d=.18;d<o.len-.1;d+=.5)v(t.timberDark,d-.04,d+.04,0,.55-.12,r-.13,r-.05);v(t.timberDark,-.05,o.len+.05,.55-.08,.55-.02,r-.12,r-.02),v(t.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,r-.025,r+.06);{const[d,p]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let g=.1;g<0;g+=.21){const x=new Tt(.036,.04,.05,12,1,!1);x.rotateX(Math.PI/2),x.rotateY(Math.atan2(o.n[0],o.n[1])),x.translate(d+o.d[0]*g-o.n[0]*.028,r+.018,p+o.d[1]*g-o.n[1]*.028),L0.push(x)}}v(t.stucco,-.05,o.len+.05,-n-.14,-n+.02,o.H-.1,r+a),v(t.terra,-.06,o.len+.06,-n-.12,-n+.1,r+a-.02,r+a+.07),v(t.terra,-.06,o.len+.06,-n-.08,-n+.06,r+a+.07,r+a+.12);for(const d of[-.05,o.len+.05]){const p=u(d,.55),g=u(d,-n);t.stucco.quad([p[0],r-.05,p[1]],[g[0],r-.05,g[1]],[g[0],r+a-.03,g[1]],[p[0],r-.03,p[1]]),t.stucco.quad([p[0],r-.03,p[1]],[g[0],r+a-.03,g[1]],[g[0],r-.05,g[1]],[p[0],r-.05,p[1]])}}function x0(t,o,e,s,n,a,r,u){const l=new F0;l.moveTo(-e,s),l.lineTo(-a,s),l.lineTo(-a,r),l.absarc(0,r,a,Math.PI,0,!0),l.lineTo(a,s),l.lineTo(e,s),l.lineTo(e,n),l.lineTo(-e,n),l.lineTo(-e,s);const i=new j0(l,{depth:u,bevelEnabled:!1,curveSegments:28}),[c,h]=ae(t,o,0),f=new Rt().makeBasis(new Z(t.az,0,-t.ax),new Z(0,1,0),new Z(t.ax,0,t.az));return f.setPosition(c,0,h),i.applyMatrix4(f),i}function ke(t,o,e,s,n,a,r,u){const[l,i]=ae(o,(e+s)/2,(n+a)/2);t.obox(l,i,o.ax,o.az,s-e,a-n,r,u)}function jr(t){const o=new Re,e=new Lt;e.name="architecture";const s=new Re,n={stucco:new Re,painted:new Re,glass:new Re,timber:new Re,timberDark:new Re,ironG:new Re,ironB:new Re,terra:new Re,eaveClay:new Re,roof:new Re,lantern:new Re,ceramic:new Re,rubber:new Re,soffit:new Re,pane:new Re,awning:new Re,shutterG:new Re,coir:new Re,hose:new Re},a=[],r=[],u=[],l=[],i=tt(zt.origin,zt.along),c=[];M0=[],L0=[],vo=[];const h=Ar();for(const P of Is)h.push([ht(P)]);const f=$1.filter(P=>!P.passage||P.passage==="Calle Elena covered walkway").map(P=>[ht(P.ring),...P.holes.map(ht)]);let v=[];try{v=T1.difference(T1.union(f[0],...f.slice(1)),...h)}catch(P){console.warn("pilot: clipping failed",P),v=f.map(N=>N)}const d=(P,N)=>{for(const te of $1)if($t(P,N,te.ring)){const Q=u0(te.id)/4294967296;return te.floors>=2?5.75+Q*.5:te.floors===1?3.15+Q*.3:2.6}return 5.9};for(const P of v){const N=P[0];if(Math.abs(fo(N))<1.5)continue;let te=0,Q=0;for(const ie of N)te+=ie[0],Q+=ie[1];te/=N.length,Q/=N.length;let R=d(te,Q);if(!$t(te,Q,N)){const ie=N[0],S=N[1];R=d((ie[0]+S[0])/2+.01,(ie[1]+S[1])/2+.01)}n.stucco.seed=u0(String(te.toFixed(1)))%997/997;const V=Be(u0(te.toFixed(1)+"/"+Q.toFixed(1)))()<.62,J=P.map((ie,S)=>{const k=ie.slice(0,-1),q=fo(k);return(S===0?q>0:q<0)?k:k.slice().reverse()});for(const ie of J)for(let S=0;S<ie.length;S++){const k=ie[S],q=ie[(S+1)%ie.length],I=q[0]-k[0],E=q[1]-k[1],G=Math.hypot(I,E);if(G<.05)continue;const K=[I/G,E/G],_=[K[1],-K[0]],[H,B]=We(st,(k[0]+q[0])/2,(k[1]+q[1])/2);(H>-2&&H<32&&Math.abs(B)<12?s:n.stucco).quad([q[0],-.02,q[1]],[k[0],-.02,k[1]],[k[0],R,k[1]],[q[0],R,q[1]],0,-.02);const $=(k[0]+q[0])/2+_[0]*.5,O=(k[1]+q[1])/2+_[1]*.5;if(_s($,O))continue;let ce="back";for(const T of Ct)c0(T,$,O).d<T.front+.6&&(ce="lane");$>ze.x0&&$<ze.x1&&O>ze.z0&&O<ze.z1&&(ce="pool");{const T=O>68?a1:s1,L=T[0]-$,ve=T[1]-O,pe=Math.hypot(L,ve);ce==="back"&&pe<30&&(L*_[0]+ve*_[1])/pe>.55&&G>2.5&&(ce="pool")}const ne=dt(rt[0],$,O,.6)||dt(rt[1],$,O,.8)||dt(rt[3],$,O,.8);ne&&(ce="back");const re=Da($,O)?e1([...Object.values(n).map(T=>T.idx),M0,L0,r,vo]):void 0,Me={p:k,q,d:K,n:_,len:G,H:R,kind:ce};let xe=.2;{const T=(k[0]+q[0])/2,L=(k[1]+q[1])/2;for(;xe<8&&$t(T-_[0]*xe,L-_[1]*xe,N);)xe+=.2}if(ce==="back"&&!ne&&ie===J[0]&&G>2.4){const T=(k[0]+q[0])/2+_[0]*1.6,L=(k[1]+q[1])/2+_[1]*1.6;let pe=T>I0.x0-12&&T<I0.x1+12&&L>I0.z0-12&&L<I0.z1+12&&!rn(v,T,L);for(const Pe of rt)dt(Pe,T,L,.6)&&(pe=!1);pe&&Gr(n,Me,Be(u0("b"+k[0].toFixed(2)+","+k[1].toFixed(2))))}if(ce==="lane"||ce==="pool"){const T=Be(u0(k[0].toFixed(2)+","+k[1].toFixed(2)));Lr(n,Me,T,r),T()<.35&&G>2&&u.push({p:k,q,n:_,top:Math.min(R,3.2)})}S<0||ie!==J[0]||(V||ce==="lane"||ce==="pool"?G>.8&&co(n,Me,xe/2-.05):G>.3&&Fr(n,Me)),re==null||re()}if(V&&Math.abs(fo(N))>28&&$t(te,Q,N)){const ie=Be(u0("ch"+te.toFixed(1))),S=te+(ie()-.5)*1.5,k=Q+(ie()-.5)*1.5;$t(S,k,N)&&Ir(n,S,k,R-.1,1.7+ie()*.5)}try{n.painted.horizontal(J[0],R,!0,void 0,J.slice(1))}catch{}}const p=Ue,g=6.15,x=pt;n.painted.horizontal(At(p,0,x,-Te-.26,Te+.26),V0,!1),ke(n.stucco,p,0,x,-Te-.3,Te+.3,V0,g);const{risers:w,rampLength:m,rampAcross:y}=wt.level;ke(n.terra,p,w[2]+.04,x,-Te,y[0],0,De-.001),ke(n.terra,p,wt.level.rampLength,x,y[0],Te,0,De-.001),ke(n.terra,p,Ye.a0,Ye.a1,-Ye.hw,Ye.hw,0,De-.001);const M=De/w.length;for(let P=0;P<2;P++){const N=w[P];ke(n.painted,p,N,w[P+1],-Te,y[0],0,(P+1)*M-.03),ke(n.terra,p,N+.04,w[P+1],-Te,y[0],(P+1)*M-.03,(P+1)*M),ke(n.painted,p,N,N+.04,-Te,y[0],(P+1)*M-.03,(P+1)*M+.004)}ke(n.painted,p,w[2],w[2]+.04,-Te,y[0],0,De+.004);{const P=y[0],N=Te,te=ae(p,0,P),Q=ae(p,0,N),R=ae(p,m,P),V=ae(p,m,N);n.rubber.quad([te[0],.005,te[1]],[Q[0],.005,Q[1]],[V[0],De,V[1]],[R[0],De,R[1]]),n.painted.quad([te[0],0,te[1]],[R[0],0,R[1]],[R[0],De,R[1]],[te[0],.005,te[1]])}const b=[];b.push(x0(p,-.3,Te+.3,0,g,Te-.05,1.72,.3)),b.push(x0(p,x-.3,Te+.3,De-.01,g,1.15,De+1.42,.32));for(const[P,N]of[[x-.36,x-.3],[x+.02,x+.08]])for(const te of[-1,1])ke(n.painted,p,P,N,te*1.15,te*Te,De+1.37,De+1.45);for(const P of[-1,1])ke(n.painted,p,x-.36,x+.08,P*1.15-.04,P*1.15+.04,De+1.37,De+1.45);for(const P of[-1,1])ke(n.painted,p,-.36,-.28,P*(Te-.05),P*(Te+.3),1.67,1.75);const z=Ye;ke(n.stucco,p,z.a0,z.a1+.3,-z.hw-.3,-z.hw,0,3.4),ke(n.stucco,p,z.a0,z.a1+.3,z.hw,z.hw+.3,0,3.4);const D=l0.opening/2+l0.pierWidth/2,W=De+l0.height,F=z.a1;for(const P of[-D,0,D]){const N=l0.pierWidth/2;ke(n.painted,p,F-.13,F+.13,P-N,P+N,De,W),ke(n.painted,p,F-.17,F+.17,P-N-.04,P+N+.04,W-.12,W)}ke(n.painted,p,F-.14,F+.14,-z.hw,z.hw,W,W+l0.headHeight);for(const P of[-1,1]){const N=P*D/2,te=(D-l0.pierWidth)/2;for(let Q=-4;Q<=4;Q++){const R=N+Q*(te-.02)/4;ke(n.ironG,p,F-.02,F+.02,R-.011,R+.011,De+.04,W-.08)}for(const Q of[.05,.95,1.84,2.05])ke(n.ironG,p,F-.034,F+.034,N-te,N+te,De+Q,De+Q+.045)}const U=at,Y=De+2.25;for(const P of[-1,1]){ke(n.stucco,p,U.a0,U.a1+.3,P*U.hw,P*(U.hw+.3),0,Y),ke(n.painted,p,U.a0,U.a1+.3,P*(U.hw-.04),P*(U.hw+.34),Y,Y+.07),ke(n.painted,p,U.a0+.3,U.a1-.3,P*U.path,P*(U.path+.1),De,De+.16);const N=ae(p,P>0?U.a0+.4:U.a1-.4,P*U.hw),te=ae(p,P>0?U.a1-.4:U.a0+.4,P*U.hw);u.push({p:N,q:te,n:[-p.cx*P,-p.cz*P],top:Y+.05});for(let Q=U.a0+.6;Q<U.a1-.4;Q+=.6){const[R,V]=ae(p,Q,P*(U.path+U.hw)/2+P*.05);l.push({x:R,z:V,nx:p.cx*P,nz:p.cz*P,width:U.hw-U.path-.12,lane:"garden",s:Q})}}ke(n.terra,p,U.a0,U.a1+.3,-1.7,U.hw,0,De-.001),ke(n.painted,p,U.a1,U.a1+.2,-1.7,U.hw,De,Y),u.push({p:ae(p,z.a0+.2,z.hw),q:ae(p,z.a1-.2,z.hw),n:[-p.cx,-p.cz],top:3.4}),u.push({p:ae(p,z.a1-.2,-z.hw),q:ae(p,z.a0+.2,-z.hw),n:[p.cx,p.cz],top:3.4});const ue=[],se=(P,N,te,Q)=>{const[R,V]=ae(p,P,N);ue.push(new Xo(Q,14,10).translate(R,De+te,V))};for(const{side:P,along:N,width:te,height:Q,bays:R}of P1){const V=(E,G,K,_,H,B,fe)=>ke(E,p,G,K,P*Te-Math.max(P*_,P*H),P*Te-Math.min(P*_,P*H),De+B,De+fe),J=N-te/2,ie=N+te/2,S=6.55,k=C0/2,q=R[0]-k,I=R[1]+k;for(const[E,G]of[[0,q],[R[0]+k,J-.1],[ie+.1,R[1]-k],[I,S-.44],[S+.44,x]])V(n.painted,E,G,-bo-.06,0,-De,2.65);V(n.painted,q,I,-.025,.016,-.04,ho),V(n.painted,J-.1,ie+.1,-.3,0,Q+.08,2.65),n.painted.horizontal(At(p,J-.1,ie+.1,P*Te,P*(Te+.27)),De+Q+.08,!1),V(n.terra,J-.1,ie+.1,-.26,-.025,0,ho);for(const E of R){const G=E-k,K=E+k,_=bo,H=ho;V(n.terra,G,K,-_-.04,-.025,0,H);const B=new F0;B.moveTo(-k,2.1),B.quadraticCurveTo(0,2.32,k,2.1),B.lineTo(k,2.65),B.lineTo(-k,2.65),B.closePath();const fe=new j0(B,{depth:_+.05,bevelEnabled:!1,curveSegments:18}),[$,O]=ae(p,E,P*Te+Math.min(P,0)*(_+.05));fe.applyMatrix4(new Rt().makeBasis(new Z(p.ax,0,p.az),new Z(0,1,0),new Z(p.cx,0,p.cz)).setPosition($,De,O));const ce=new Ie(fe,t.painted);ce.castShadow=ce.receiveShadow=!0,e.add(ce);const ne=(oe,re,Me,xe,T,L,ve)=>V(oe,E+re,E+Me,xe-_,T-_,H+L,H+ve);ne(n.timberDark,-k,k,-.07,-.015,0,2.14),ne(n.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const oe of[-1,1])ne(n.timberDark,oe*.438-.023,oe*.438+.023,-.016,.036,0,2.045),ne(n.timber,oe*.373-.036,oe*.373+.036,.007,.026,.02,1.98);for(const oe of[.02,.82,1.9])ne(n.timber,-.34,.34,.007,.026,oe,oe+.08);for(let oe=0;oe<6;oe++){const re=-.33+oe*.11;ne(n.timberDark,re,re+.106,.008,.017,.1,1.9)}ne(n.glass,-.117,.117,.017,.02,1.23,1.49);for(const oe of[-.11,0,.11])ne(n.ironG,oe-.01,oe+.01,.021,.047,1.18,1.54),ne(n.ironG,-.18,.18,.04,.059,1.35+oe,1.37+oe);se(E-.32,P*(Te+_-.05),H+.86,.034),V(n.painted,E-.37,E+.37,-.82,-.14,H,H+.004);for(let oe=0;oe<9;oe++){const re=E-.32+.08*oe;V(n.ceramic,re-.026,re+.026,-.207,-.155,H+.004,H+.006)}for(const oe of[-1,1])for(let re=0;re<7;re++){const Me=E+oe*.327,xe=-.28-re*.08;V(n.ceramic,Me-.026,Me+.026,xe,xe+.05,H+.004,H+.006)}V(n.coir,E-.29,E+.29,-.81,-.22,H+.004,H+.019),V(n.painted,G,G+.022,-.46,-.38,1.16,1.25)}V(n.timberDark,J-.1,ie+.1,-.25,-.19,0,Q+.08);for(const E of[J,N]){const G=E+te/2;V(n.timberDark,E+.004,G-.004,-.19,-.16,.02,Q);for(const[K,_]of[[.12,.79],[.9,Q-.1]]){for(const[H,B]of[[0,.134],[.017,.126]]){const fe=E+.06+H,$=G-.06-H,O=K+H,ce=_-H;for(const ne of[fe,$-.017])V(n.timberDark,ne,ne+.017,-.16,-B,O,ce);for(const ne of[O,ce-.017])V(n.timberDark,fe+.017,$-.017,-.16,-B,ne,ne+.017)}V(n.timber,E+.1,G-.1,-.151,-.144,K+.04,_-.04)}}for(const E of[-.055,.055])se(N+E,P*(Te+.132),.85,.03);V(n.painted,S-.44,S+.44,-.3,0,0,.97),V(n.painted,S-.44,S+.44,-.3,0,2.08,2.65),V(n.terra,S-.46,S+.46,-.25,.065,.96,1),V(n.timberDark,S-.44,S+.44,-.25,-.17,1,2.08),xt(n,V,S-.44,S,1,2.08,-.16),xt(n,V,S,S+.44,1,2.08,-.16),V(n.ceramic,J-.245,J-.115,0,.016,1.53,1.66),V(n.painted,5.58,5.9,0,.012,.17,.38);for(let E=0;E<5;E++)V(n.painted,5.62,5.86,.012,.025,.21+E*.03,.223+E*.03)}const de=new Ie(v0(ue),t.brass);de.name="elena-brass-knobs",e.add(de);const he=wt.signs[0],[C,j]=ae(p,Math.min(he.along,m-he.width/2-.05),Te);c.push({x:C,z:j,y:De+he.up,nx:-p.cx,nz:-p.cz,text:he.text.join(" "),w:he.width});const ee=wt.hatch;ke(n.painted,p,ee.along-ee.width/2,ee.along+ee.width/2,Te-.025,Te,ee.up-ee.height/2,ee.up+ee.height/2);for(const P of[wt.lantern.along,6.95])$o(n,p,P,V0);{const P=ae(p,-.3,Te+.3),N=ae(p,-.3,-Te-.3),te=N[0]-P[0],Q=N[1]-P[1],R=Math.hypot(te,Q),V=[te/R,Q/R];co(n,{p:P,d:V,n:[V[1],-V[0]],len:R,H:g})}{const P=Bt.gateway,N=P.opening[1],te=P.thickness/2,Q=new F0;Q.moveTo(-N-.16,0),Q.lineTo(-N,0),Q.lineTo(-N,P.archSpring),Q.absellipse(0,P.archSpring,N,P.archCrown-P.archSpring,Math.PI,0,!0,0),Q.lineTo(N,0),Q.lineTo(N+.16,0),Q.lineTo(N+.16,P.top-.13),Q.quadraticCurveTo(0,P.top+.13,-N-.16,P.top-.13);const R=new j0(Q,{depth:P.thickness,bevelEnabled:!1,curveSegments:24});R.rotateY(Math.atan2(et.ax,et.az));const[V,J]=ae(et,-te,0);R.translate(V,0,J),b.push(R);const ie=new F0,S=P.top-.13;ie.moveTo(-.98,S-.02),ie.quadraticCurveTo(0,S+.27,.98,S-.02),ie.lineTo(.98,S+.065),ie.quadraticCurveTo(0,S+.355,-.98,S+.065);const k=new j0(ie,{depth:.42,bevelEnabled:!1,curveSegments:24}),[q,I]=ae(et,-.21,0);k.rotateY(Math.atan2(et.ax,et.az)).translate(q,0,I),b.push(k);for(const[$,O,ce]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const ne=ce/2;ke(n.ironB,et,$-ne,$+ne,O-ne,O+ne,0,.004),ke(n.rubber,et,$-ne+.011,$+ne-.011,O-ne+.011,O+ne-.011,.004,.007),ke(n.ironB,et,$-.016,$+.016,O-.04,O+.04,.007,.009)}for(const $ of P.points){const O=We(et,$[0],$[1])[1],ce=Math.sign(O),ne=(pe,Pe,Xe,Qe,bt,lt,Ft)=>ke(pe,et,Pe,Xe,Math.min(Qe*ce,bt*ce),Math.max(Qe*ce,bt*ce),lt,Ft);ne(n.stucco,-te,te,N+.15,Math.abs(O),0,P.height),ne(n.painted,-te-.025,te+.025,N+.14,Math.abs(O),1.99,2.06);for(let pe=0;pe<=8;pe++){const Pe=-.9+.091*pe,Xe=pe===0||pe===8?.018:.009;ne(n.ironG,Pe-Xe,Pe+Xe,N-.044,N-.016,.045,1.99)}for(const pe of[.045,.26,1.01,1.78,1.96])ne(n.ironG,-.92,-.15,N-.05,N,pe,pe+.032);for(const pe of[.23,1.54])ne(n.ironB,-.22,-.1,N-.06,N+.04,pe,pe+.07);const oe=ce>0?1.36:1.15;ne(n.painted,.13,8.75,oe,oe+.18,0,ce>0?2.78:1.88),ne(n.painted,.13,8.75,oe-.025,oe+.205,1.87,1.94);const re=ce>0?2.55:1.02,Me=ce>0?1.62:1.07;ne(n.timberDark,re,re+Me,oe-.03,oe,.62,2.02);for(let pe=0;pe<28;pe++)ne(n.timber,re,re+Me,oe-.045,oe-.03,.63+pe*.049,.67+pe*.049);ne(n.painted,re-.065,re+Me+.065,oe-.22,oe,.51,.6),ne(n.terra,re-.08,re+Me+.08,oe-.24,oe,.6,.635);for(let pe=0;pe<=12;pe++){const Pe=re+Me*pe/12;ne(n.ironG,Pe-.011,Pe+.011,oe-.212,oe-.19,.63,2.07)}for(const pe of[.7,1.46,2.04]){ne(n.ironG,re,re+Me,oe-.22,oe-.18,pe,pe+.028);for(const Pe of[re,re+Me])ne(n.ironG,Pe-.012,Pe+.012,oe-.2,oe,pe,pe+.028)}for(const pe of[1.3,2.2,4.7,5.6,6.5,7.4])ne(n.painted,pe-.4,pe+.4,.79,oe,0,.31),ne(n.coir,pe-.36,pe+.36,.84,oe-.05,.31,.32);const[xe,T]=ae(et,.16,ce*1.01),[L,ve]=ae(et,.16,ce*2.38);u.push({p:[xe,T],q:[L,ve],n:[-et.ax,-et.az],top:2.42,base:1.65})}const E=Ho.walls.find($=>$.id==="elena-north-corner-patio-wall");for(let $=0;$<2;$++){const O=E.points[$],ce=E.points[$+1],ne=Math.hypot(ce[0]-O[0],ce[1]-O[1]),oe=[(ce[0]-O[0])/ne,(ce[1]-O[1])/ne],re=[oe[1],-oe[0]],Me={p:O,d:oe,n:re,H:E.height},xe=m0(Me);xe(n.stucco,$===1?.012:-.12,ne,-E.thickness,0,0,E.height),xe(n.painted,-.14,ne+.14,-E.thickness-.03,.04,E.height,E.height+.065);const T=(L,ve=0)=>[O[0]+L*oe[0]+ve*re[0],O[1]+L*oe[1]+ve*re[1]];if($)Vn(n,xe,K0.lamp.at,K0.lamp.y-.33,r,Me);else{const{centre:L,y:ve,tileW:pe,words:Pe,gap:Xe}=K0.sign,[Qe,bt]=T(L-.04);c.push({x:Qe,z:bt,y:ve,nx:re[0],nz:re[1],text:Pe.join(" "),w:Pe.join("").length*pe+2*Xe});const lt=E.doors[0],Ft=Math.hypot(lt.at[0]-O[0],lt.at[1]-O[1]);for(let A0=0;A0<10;A0++){const E0=Ft+lt.width*(A0/10-.5);xe(n.timberDark,E0,E0+lt.width/10-.003,0,.046,0,lt.height)}xe(n.ironB,Ft-.07,Ft-.035,.04,.1,1.07,1.14)}for(const L of K0.climbers.filter(ve=>ve.segment===$))u.push({p:T(L.from),q:T(L.to),n:re,top:L.base+L.height-.17,base:L.base,stemAt:$===0?.36:void 0})}const G=zt.doorWidth/2;ke(n.painted,i,-2.5/2,zt.wallWidth/2,-.09,.09,0,zt.wallHeight+zt.rise);for(const $ of zt.steps){ke(n.painted,i,-$.width/2,$.width/2,$.front,$.back,0,$.top-.02);for(let O=0;O<6;O++){const ce=$.width*(O/6-.5);ke(n.terra,i,ce,ce+$.width/6-.004,$.front,$.back-.004,$.top-.02,$.top)}}for(let $=0;$<9;$++){const O=G*(2*$/9-1);ke(n.timberDark,i,O,O+2*G/9-.003,-.115,-.086,zt.rise,zt.rise+zt.doorHeight)}for(const $ of[-G-zt.frame.width,G])ke(n.painted,i,$,$+zt.frame.width,-.15,.1,0,2.36);ke(n.painted,i,-.55,.55,-.19,.14,2.35,2.425),ke(n.ironB,i,.21,.27,-.165,-.11,1.31,1.37);const K=Ho.walls.find($=>$.id==="cervantes-north-garden-wall-west"),[_,H]=K.points,B=tt(H,[_[0]-H[0],_[1]-H[1]]),fe=Math.hypot(_[0]-H[0],_[1]-H[1]);ke(n.painted,B,0,fe,-.11,.11,0,K.height+Ce),ke(n.painted,B,0,fe,-.14,.14,K.height+Ce,K.height+Ce+.065);for(const $ of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])u.push({p:ae(B,$,-.13),q:ae(B,$+2.12,-.13),n:[-B.cx,-B.cz],top:2.75,base:1.25});for(const $ of[-.535,-.175])ke(n.ironB,Ze,-1.015,-.665,$-.175,$+.175,0,.004),ke(o,Ze,-1.004,-.676,$-.164,$+.164,.004,.006);i0.forEach(($,O)=>{const ce=Ce*(O+1)/i0.length;ke(n.painted,Ze,$,i0[O+1]??ct,.02,.78,0,ce-.005),ke(o,Ze,$-.016,$+.095,.01,.78,ce-.043,ce+.004)})}zr(n,t,e,c,u);const le=Ke,me=6.05;ke(n.stucco,le,yt,it,-Ne-.3,-Ne,0,me),ke(n.stucco,le,yt,it,Ne,Ne+.3,0,me),ke(n.painted,le,yt,it,-Ne,Ne,Dt,Dt+.25),ke(n.stucco,le,yt,it,-Ne-.3,Ne+.3,me-.2,me),n.soffit.horizontal(At(le,yt,it,-Ne,Ne),Dt,!1),b.push(x0(le,yt-.3,Ne+.3,0,me,Ne-.1,Ce+1.48,.3)),b.push(x0(le,it-.3,Ne+.3,0,me,1.1,Ce+1.73,.3));{const[P,N]=ae(le,3.4,0);$o(n,le,3.4,Dt),a.push({x:P,y:Dt-.39,z:N}),r.push({x:P,y:Dt-.39,z:N,hanging:!0});const te=ae(le,yt-.3,-Ne-.3),Q=ae(le,yt-.3,Ne+.3),R=Q[0]-te[0],V=Q[1]-te[1],J=Math.hypot(R,V),ie=[R/J,V/J];co(n,{p:te,d:ie,n:[ie[1],-ie[0]],len:J,H:me});const S=ae(le,1.68,Ne-.01);c.push({x:S[0],y:Ce+1.74,z:S[1],nx:-le.cx,nz:-le.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const k of[-1,1]){const q=(I,E,G,K,_,H,B)=>ke(I,le,E,G,k*Ne-Math.max(k*K,k*_),k*Ne-Math.min(k*K,k*_),Ce+H,Ce+B);q(n.painted,yt,7.1,0,.045,0,.14),q(n.timberDark,2.24,3.96,0,.084,0,2.3),q(n.painted,2.18,4.02,0,.26,0,.095),q(n.terra,2.23,3.97,.08,.24,.095,.11);for(const I of[2.33,3.11]){q(n.timber,I,I+.76,.084,.11,.11,2.22);for(const[E,G]of[[.2,.86],[.97,2.13]])q(n.timberDark,I+.08,I+.68,.11,.132,E,G),q(n.timber,I+.11,I+.65,.132,.145,E+.035,G-.035)}for(const I of[3.02,3.16])q(n.ironB,I,I+.034,.11,.19,.92,.98);q(n.timberDark,5.13,5.91,0,.035,1,2.08);for(let I=0;I<18;I++)q(n.timber,5.16,5.88,.035,.056,1.04+.055*I,1.08+.055*I);q(n.terra,5.08,5.96,0,.13,.96,1)}}{const P=Ct.find(I=>I.id==="miguel-inner"),N=P.pts[P.pts.length-2],te=P.pts[P.pts.length-1],Q=tt(N,[te[0]-N[0],te[1]-N[1]]),R=Math.hypot(te[0]-N[0],te[1]-N[1]);b.push(x0(Q,R-.6,2.6,0,3.6,.85,Ce+2,.35));for(const I of[-1,1]){const E=(_,H,B,fe,$,O,ce)=>ke(_,$e,H,B,I>0?fe:-$,I>0?$:-fe,Ce+O,Ce+ce);E(n.painted,-.36,gt-.94,1.27,1.55,0,3.4),E(n.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const _ of[1.14,1.85]){for(const[H,B]of[[.12,.84],[.95,2.15]])E(n.timber,_,_+.65,1.18,1.2,H,B);E(n.ironB,_+.53,_+.58,1.13,1.19,.89,.95)}E(n.painted,1.03,2.63,1.03,1.265,0,.08);const G=ae($e,gt-1,I*.54),K=ae($e,gt-1,I*1.7);u.push({p:G,q:K,n:[-$e.ax,-$e.az],top:3.28,base:2.48})}n.soffit.horizontal(At($e,-.35,gt,-1.27,1.27),Dt,!1),ke(n.painted,$e,-.35,gt,-1.4,1.4,Dt,Dt+.24);for(const I of[2.55,7.35])$o(n,$e,I,Dt);for(const I of[-1,1]){const E=1.27*I,G=Math.min(E,E-I*.05),K=Math.max(E,E-I*.05);ke(n.timberDark,$e,6.35,7.26,G,K,Ce,Ce+2.14);for(let _=0;_<3;_++)ke(n.timber,$e,6.43,7.18,G-.02,K+.02,Ce+.16+_*.63,Ce+.71+_*.63)}b.push(x0($e,gt-1.18,1.55,0,4,1.05,Ce+1.68,.24));const V=ae(Q,R-.6,2.6),J=ae(Q,R-.6,-2.6),ie=J[0]-V[0],S=J[1]-V[1],k=Math.hypot(ie,S),q=[ie/k,S/k];co(n,{p:V,d:q,n:[q[1],-q[0]],len:k,H:3.6})}const ye=(P,N)=>{const[te,Q]=We(Ze,P,N);return te>-.95&&te<4.3&&Q<0},Ae=(P,N)=>rn(v,P,N),Ee=(P,N)=>dt(rt[1],P,N,.35)||dt(rt[2],P,N,.35)||dt(rt[3],P,N,.35)||dt(rt[0],P,N,.1);for(const P of Ct){let N=0;for(let te=0;te+1<P.pts.length;te++){const Q=P.pts[te],R=P.pts[te+1],V=Math.hypot(R[0]-Q[0],R[1]-Q[1]),J=[(R[0]-Q[0])/V,(R[1]-Q[1])/V];for(const ie of[-1,1]){const S=[-J[1]*ie,J[0]*ie],k=.3;let q=null,I=null;const E=K=>{if(q===null)return;const _=q,H=K,B=Q[0]+J[0]*((_+H)/2)+S[0]*(P.hw+.06),fe=Q[1]+J[1]*((_+H)/2)+S[1]*(P.hw+.06),$=Ln(B,fe);if(P.id==="cervantes"&&ie>0&&(te===2||te===1&&_>V-1.3)){q=null;return}if(P.id==="cervantes"&&te===2){const O=(ne,oe,re)=>[Q[0]+J[0]*ne+S[0]*oe,re,Q[1]+J[1]*ne+S[1]*oe],ce=[_,..._<ct&&H>ct?[ct]:[],H];for(let ne=1;ne<ce.length;ne++){const oe=ce[ne-1],re=ce[ne],Me=.18+Ce*Math.min(1,oe/ct),xe=.18+Ce*Math.min(1,re/ct),T=ie>0?.75:.87,L=1.62-T;n.painted.quad(O(oe,T,Me),O(oe,L,Me),O(re,L,xe),O(re,T,xe)),n.painted.quad(O(oe,T,0),O(oe,T,Me),O(re,T,xe),O(re,T,0)),n.painted.quad(O(re,L,0),O(re,L,xe),O(oe,L,Me),O(oe,L,0))}q=null;return}n.painted.obox(B,fe,J[0],J[1],H-_,.12,0,$+.2),q=null},G=K=>{if(I===null)return;const _=I,H=K;if(H-_>.5){const B=P.front+.13,fe=Q[0]+J[0]*((_+H)/2)+S[0]*B,$=Q[1]+J[1]*((_+H)/2)+S[1]*B,O=P.id==="cervantes"&&Jo(fe,$)?e1([n.stucco.idx,n.painted.idx]):void 0,ce=1.85;n.stucco.obox(fe,$,J[0],J[1],H-_,.26,-.02,ce),n.painted.obox(fe,$,J[0],J[1],H-_+.02,.32,ce,ce+.06),n.painted.obox(fe,$,J[0],J[1],H-_,.2,ce+.06,ce+.12),O==null||O();const ne=[Q[0]+J[0]*_+S[0]*P.front,Q[1]+J[1]*_+S[1]*P.front],oe=[Q[0]+J[0]*H+S[0]*P.front,Q[1]+J[1]*H+S[1]*P.front];u.push({p:ne,q:oe,n:[-S[0],-S[1]],top:ce+.1})}I=null};for(let K=0;K<V;K+=k){const _=K+k/2,H=Q[0]+J[0]*_+S[0]*(P.hw+.06),B=Q[1]+J[1]*_+S[1]*(P.hw+.06);let fe=!Ae(H,B)&&!Ee(H,B);for(const Qe of Ct)Qe!==P&&c0(Qe,H,B).d<Qe.hw+.1&&(fe=!1);for(const Qe of rt)dt(Qe,H,B,.05)&&(fe=!1);H>ze.x0&&H<ze.x1&&B>ze.z0&&B<ze.z1&&(fe=!1);const $=P.id==="pool-link"||P.id==="elena-north"&&_<Rn+8.8,O=P.id==="cervantes"&&ie>0&&Math.abs(We(i,H,B)[0])<.72,ce=P===In||P===k1&&(te>0||_>29.6||_<(ie>0?18.6:10)),ne=P.id==="cervantes"&&ie<0&&ye(H,B);(O||$||ce||ne)&&(fe=!1);const oe=P.id==="cervantes"&&Jo(H,B);fe&&!oe&&q===null&&(q=K),(!fe||oe)&&E(K);const re=Q[0]+J[0]*_+S[0]*(P.front+.15),Me=Q[1]+J[1]*_+S[1]*(P.front+.15);let xe=!Ae(re,Me)&&!Ee(re,Me)&&!l1(re,Me,.3);for(const Qe of Ct)Qe!==P&&c0(Qe,re,Me).d<Qe.front+.05&&(xe=!1);Math.hypot(re+145.08,Me-52.69)<3.3&&(xe=!1),(ce||ne||$||P.id==="elena-north"&&ie>0&&_>33||P.id==="cervantes"&&ie>0&&N+_>12.5)&&(xe=!1),xe&&I===null&&(I=K),xe||G(K);const T=(P.hw+.15+P.front)/2,L=Q[0]+J[0]*_+S[0]*T,ve=Q[1]+J[1]*_+S[1]*T,[pe,Pe]=We(Ze,L,ve);!(pe>-.8&&pe<4.2&&Pe<-.7&&Pe>-3)&&fe&&!Ae(L,ve)&&!l1(L,ve,.1)&&Math.round(_/k)%2===0&&l.push({x:L,z:ve,nx:S[0],nz:S[1],width:P.front-P.hw-.2,lane:P.id,s:N+_})}E(V),G(V)}N+=V}}n.painted.obox((ze.x0+ze.x1)/2,ze.z1+.1,1,0,ze.x1-ze.x0,.2,0,.5);const we=(P,N,te=!0,Q="")=>{if(!P.vertexCount)return;const R=new Ie(P.build(),N);R.castShadow=te,R.receiveShadow=!0,R.name=Q,e.add(R)};we(s,Tn(),!0,"eva-whitewash"),we(n.stucco,t.stucco,!0,"stucco"),we(n.painted,t.painted,!0,"painted"),we(n.glass,t.glass,!1,"glass"),we(n.timber,t.timber,!0,"timber"),we(n.timberDark,t.timberDark,!0,"timberDark"),we(n.ironG,t.ironGreen,!0,"ironG"),we(n.ironB,t.ironBlack,!0,"ironB"),we(n.terra,t.terracotta,!0,"terra"),we(n.eaveClay,t.pot,!0,"eave-course"),we(n.roof,t.roof,!0,"roof"),we(n.soffit,t.painted,!1,"soffit"),we(n.lantern,t.lanternPane,!1,"lantern"),we(n.pane,t.lanternPane,!1,"lantern-panes");{const P=new Xo(.032,12,8);for(const N of a){const te=new Ie(P,t.bulb);te.position.set(N.x,N.y,N.z),te.scale.set(1,1.35,1),e.add(te)}}if(M0.length){const P=new Ie(v0(M0),t.ironBlack);P.castShadow=!0,P.receiveShadow=!0,P.name="lantern-iron",e.add(P)}if(L0.length){const P=new Ie(v0(L0),t.terracotta);P.castShadow=!0,P.receiveShadow=!0,P.name="tile-mouths",e.add(P)}we(o,t.junctionStone,!0,"elena-inserts"),we(n.ceramic,t.ceramicBlue,!1,"ceramic"),we(n.awning,t.awning,!0,"awnings"),we(n.shutterG,t.timberGreen,!0,"shutters-green"),we(n.coir,t.coir,!1,"doormats"),we(n.hose,t.hose,!0,"hose"),we(n.rubber,t.rubber,!1,"rubber");for(const[P,N]of b.entries()){const te=new Ie(N,P<2?t.painted:t.stucco);te.castShadow=!0,te.receiveShadow=!0,e.add(te)}{const[P,N]=ae(Ue,pt/2,0),[te,Q]=ae(Ke,it/2,0),R=J=>Math.min(Math.hypot(J[0]-P,J[1]-N),Math.hypot(J[0]-te,J[1]-Q)),V=vo.slice().sort((J,ie)=>R(J)-R(ie)).slice(0,24);Se.uStains.value.forEach((J,ie)=>V[ie]?J.set(V[ie][0],V[ie][1],V[ie][2],V[ie][3]):J.set(0,0,0,0))}return{group:e,masses:v,lanterns:r,climbers:u,beds:l,signs:c,bulbs:a}}function Nr(){return{stucco:Y1(),stuccoWarm:Y1(new be(1,.97,.92),"stuccoWarm"),painted:er(),glass:ar(),timber:oo(new be(.3,.15,.07),"timber"),timberDark:oo(new be(.16,.085,.045),"timberDark"),timberBench:oo(new be(.11,.07,.045),"timberBench"),ironGreen:r1(new be(.035,.085,.055),"ironGreen"),ironBlack:r1(new be(.018,.018,.02),"ironBlack"),terracotta:or(),rubber:nr(),roof:sr(),leaves:Fo("leaves",.72),bracts:Fo("bracts",.6),fronds:Fo("fronds",.5),bark:X1(),palmBark:X1(new be(.24,.19,.13),"palmbark"),pot:ir(),ceramicBlue:yo(null,new be(.55,.62,.78),"ceramicBlue"),ceramicWhite:yo(null,new be(.8,.8,.76),"ceramicWhite"),coping:cr(),steel:fr(),water:hr(),poolTile:dr(),awning:rr(),lantern:K1(7),lanternPane:pr(),bulb:K1(55),foliageCore:ur(),brass:lr(),lawnLime:Le({key:"elena-rim",surface:`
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
}`}),junctionStone:Le({key:"elena-aggregate",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise(wp*410.);
  float stone = smoothstep(.20,.66,vnoise(wp*295.));
  s.albedo = mix(vec3(.138,.127,.11),vec3(.66,.64,.58),stone)*(.82+.40*grit);
  s.rough=.94;
  s.height=.001*(grit+stone);
  return s;
}`}),lawn:Le({key:"elena-turf",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise2(wp.xz * 138.);
  float dry = smoothstep(0.36,0.77,fbm2(wp.xz*1.24)+0.15*(grain-0.52));
  s.albedo = mix(vec3(0.095,0.175,0.042),vec3(0.30,0.235,0.087),dry)*(0.68+0.58*grain);
  s.rough=0.94;
  s.height=grain*0.003;
  return s;
}`}),cushion:w0(new be(.72,.68,.6),"cushion"),lounger:w0(new be(.75,.74,.72),"loungerframe"),lifeRing:w0(new be(.75,.12,.06),"lifering"),lifeRingWhite:w0(new be(.8,.8,.78),"liferingw"),soil:w0(new be(.12,.08,.05),"soil"),timberGreen:oo(new be(.035,.11,.06),"timberGreen"),coir:vr(),hose:w0(new be(.03,.22,.06),"hose"),soilMound:mr()}}function un(t,o,e,s){const n=new Re,a=new Re,r=new Re;r.horizontal(o,Xa);const u=o.map(([i,c],h)=>{const[f,v]=o[(h+o.length-1)%o.length],[d,p]=o[(h+1)%o.length],g=Math.hypot(p-v,d-f);return(x,w)=>[i+(p-v)*x/g,w,c-(d-f)*x/g]});let l=0;for(let i=0;i<o.length;i++){const c=(i+1)%o.length,h=u[i],f=u[c],v=l+Math.hypot(o[i][0]-o[c][0],o[i][1]-o[c][1]);a.quadUV(h(0,-.4),f(0,-.4),f(0,0),h(0,0),[l,-.4],[v,-.4],[v,0],[l,0]);const d=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let p=1;p<d.length;p++){const g=d[p-1],x=d[p];n.quadUV(h(...g),f(...g),f(...x),h(...x),[l,0],[v,0],[v,.03],[l,.03])}l=v}for(const[i,c,h]of[[a,e.poolTile,"mosaic"],[n,e.coping,"coping"],[r,e.water,"water"]]){const f=new Ie(i.build(),c);f.name=s+"-"+h,f.receiveShadow=!0,f.castShadow=h==="coping",t.add(f)}}function Wr(t){const o=new Lt;o.name="pool-gardens";const e=[];un(o,M1,t,"north"),un(o,y1,t,"middle");const s=[],n=(x,w=.022)=>{const m=new vs(x.map(y=>new Z(...y)));s.push(new ms(m,x.length*7,w,10,!1))},a=(x,w)=>{s.push(new Tt(.055,.07,.028,16).translate(x,.014,w))};function r(x,w,m){const[y,M]=m,b=w[0]-x[0],z=w[1]-x[1],D=Math.hypot(b,z);for(const W of[-1,1]){const[F,U]=W<0?x:w,Y=y+b*W/2,ue=M+z*W/2;a(F,U),n([[F,0,U],[F,.59,U],[(F+Y)/2,.79,(U+ue)/2],[Y,.56,ue],[Y,-.96,ue]]),e.push({x:F,z:U,r:.09})}for(const W of[-.12,-.44,-.76])s.push(new N0(D,.028,.1).rotateY(-Math.atan2(z,b)).translate(y,W,M))}r([-178.11,23.3],[-177.61,23.28],[-177.88,22.37]),r([-172.45,17.46],[-172,17.43],[-172.72,16.35]),r([-134.86,92.71],[-134.94,92.21],[-134.17,92.55]);for(const[x,w,m,y]of[[-179.26,17.59,.44,.898],[-125.17,87.38,.25,.968]])for(const M of[-.35,.35]){const b=(D,W)=>[x+D*m-M*y,W,w+D*y+M*m],z=b(-.35,0);a(z[0],z[2]),n([z,b(-.35,.68),b(-.21,.86),b(.12,.8),b(.95,.39),b(1.11,.21),b(1.11,-.74)]),e.push({x:z[0],z:z[2],r:.08})}for(const x of[90.21,90.59])a(-121.7,x),n([[-121.7,0,x],[-121.7,1.8,x],[-121.7-.03,1.99,x],[-121.7-.19,2.13,x],[-121.7-.33,2.13,x],[-121.7-.36,2.09,x]],.024),s.push(new Tt(.031,.068,.046,20).translate(-121.7-.36,2.07,x)),s.push(new Tt(.027,.03,.07,16).rotateZ(Math.PI/2).translate(-121.7-.041,1.04,x)),e.push({x:-121.7,z:x,r:.07});const u=new Re;u.box(-136.69,0,92.81,-136.31,.006,93.19);const l=new Tt(.14,.14,.008,48).translate(-135.1,.004,93.7),i=new Ie(v0([u.build(),l]),t.coping);i.receiveShadow=!0,o.add(i);const c=new Tt(.15,.15,.006,48).translate(-136.5,.009,93),h=new Tt(.012,.012,.003,12).translate(-135.02,.009,93.7),f=new Ie(v0([c,h]),t.ironBlack);f.receiveShadow=!0,o.add(f);for(const x of[.054,.079,.104,.129])s.push(new X0(x,.004,6,48).rotateX(Math.PI/2).translate(-136.5,.013,93));for(let x=0;x<4;x++)s.push(new N0(.27,.005,.008).rotateY(x*Math.PI/4).translate(-136.5,.014,93));s.push(new Tt(.042,.042,.01,24).translate(-136.5,.015,93));const v=[],d=[];for(const[x,w]of[[-181.36,16],[-170.94,16.86],[-178.35,24.68],[-121.37,89.15],[-135.77,95.35]]){const m=Math.atan2((w>80?-128.57:-176.66)-x,(w>80?91.95:20.09)-w);a(x,w),s.push(new Tt(.025,.031,1.23,12).translate(x,.615,w));const y=M=>M.translate(0,0,.104).rotateY(m).translate(x,.92,w);s.push(new N0(.042,.04,.21).rotateY(m).translate(x+.08*Math.sin(m),1.135,w+.08*Math.cos(m))),v.push(y(new X0(.287,.064,14,56)));for(let M=0;M<4;M++)d.push(y(new X0(.287,.066,14,6,.32).rotateZ(M*Math.PI/2-.16))),d.push(y(new X0(.351,.006,6,16,Math.PI/2).rotateZ(M*Math.PI/2)));e.push({x,z:w,r:.13})}for(const[x,w]of[[s,t.steel],[v,t.lifeRing],[d,t.lifeRingWhite]]){const m=new Ie(v0(x),w);m.castShadow=m.receiveShadow=!0,o.add(m)}const p=new Re,g=new Re;p.box(-.55,0,-.45,.55,.51,.45),p.box(-.575,.51,-.475,.575,.57,.475);for(const x of[-1,1]){const w=x*.265;g.box(w-.235,.048,.45,w+.235,.477,.454);for(let m=0;m<10;m++)p.box(w-.228,.062+.04*m,.454,w+.228,.09+.04*m,.472);g.box(w-.02,.38,.471,w+.02,.42,.485)}for(const[x,w]of[[p,t.painted],[g,t.ironBlack]]){const m=new Ie(x.build(),w);m.position.set(-171.28,0,19.6),m.rotation.y=40.1*Math.PI/180,m.castShadow=m.receiveShadow=!0,o.add(m)}return e.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:e}}function Ur(t,o){const s=Math.max(96,Math.round(512/o*.22)),n=document.createElement("canvas");n.width=512,n.height=s;const a=n.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,s);const r=Math.max(1,Math.round(o/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let l=1;l<r;l++)a.beginPath(),a.moveTo(l/r*512,0),a.lineTo(l/r*512,s),a.stroke();if(a.strokeStyle="#1d3f8f",a.lineWidth=s*.06,a.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,512/2,s*.54,512*.86),t==="CALLE ELENA 18 36"){a.clearRect(0,0,512,s);let l=0;for(const i of t.split(" ")){const c=i.length*34;a.fillStyle="#14181e",a.fillRect(l,15,c,66),a.fillStyle="#faf9ed",a.font="bold 44px Georgia, serif",a.fillText(i,l+c/2,50,c-6),l+=c+12}}if(t==="CALLE DE ELENA"||t==="CALLE MIGUEL 1 19"){const l=t.includes("MIGUEL"),i=512/t.length;a.clearRect(0,0,512,s),a.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...t].forEach((c,h)=>{c!==" "&&(a.fillStyle=l?"#181923":"#fffced",a.fillRect(h*i+1,0,i-2,s),a.fillStyle=l?"#fffced":"#171827",a.fillText(c,(h+.5)*i,s*.54,i-5))})}const u=new w1(n);return u.colorSpace=gn,u.anisotropy=4,u}function lo(t,o=18){return new xn(t.map(([e,s])=>new ot(e,s)),o)}function Vr(t,o){const e=new Lt;e.name="props";const s=[],n=[];for(const c of o.signs){const h=c.text.length<=3?.18:.22,f=new bn(c.w,h),v=yo(Ur(c.text,c.w),new be(.8,.8,.76),"sign-"+c.text.replace(/\s/g,"")),d=new Ie(f,v);d.position.set(c.x+c.nx*.012,c.y,c.z+c.nz*.012),d.lookAt(c.x+c.nx,c.y,c.z+c.nz),e.add(d)}const a=lo([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),r=lo([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),u=lo([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),l=lo([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),i=(c,h,f,v,d="none",p=!1)=>{const g=new Ie(p?u:v?a:r,p?t.ceramicBlue:t.pot);g.position.set(c,h+.03,f);const x=new Ie(l,t.pot);x.position.set(c,h,f),x.scale.setScalar(v?1:.7),x.receiveShadow=!0,e.add(x),g.rotation.y=c*3.1,g.castShadow=!0,g.receiveShadow=!0,e.add(g);const w=v?.5:p?.55:.31;s.push({x:c,y:h+w+(v?.45:.26),z:f,r:v?.48:.28,n:v?520:180,flower:d}),n.push({x:c,z:f,r:v?.38:.25})};for(const c of[-1,1]){const[h,f]=ae(Ue,8.25,c);i(h,De,f,!0)}for(const[c,h]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[f,v]=ae(Ue,c,h);i(f,De,v,!1);for(let d=0;d<3;d++){const[p,g]=ae(Ue,c+.24*d,h);s.push({x:p,y:De+.81+d*.23+(h>0?.12:0),z:g,r:.34+.03*d,n:235})}}for(const[c,h,f]of[[1.78,-Ne+.35,!0],[1.68,Ne-.35,!0],[5.6,-Ne+.3,!1]]){const[v,d]=ae(Ke,c,h);i(v,Ce,d,f,"none",!f)}for(const c of[-1,1]){const[h,f]=ae($e,gt-1.72,c*.86);i(h,Ce,f,!1,"red")}for(const[c,h]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])i(c,0,h,!1,"red");{const c=new Re,[h,f]=ae(Ke,5.75,Ne-.28),v=Ke.ax,d=Ke.az;for(let g=-2;g<=2;g++)c.obox(h+Ke.cx*g*.082,f+Ke.cz*g*.082,v,d,1.5,.074,.42,.46);for(const g of[.55,.67,.79])c.obox(h+Ke.cx*.17,f+Ke.cz*.17,v,d,1.5,.045,g,g+.105);for(const g of[-.65,.65])c.obox(h+v*g,f+d*g,v,d,.06,.4,0,.42),c.obox(h+v*g+Ke.cx*.17,f+d*g+Ke.cz*.17,v,d,.05,.05,.42,.9);const p=new Ie(c.build().translate(0,Ce,0),t.timberBench);p.castShadow=!0,p.receiveShadow=!0,e.add(p),n.push({x:h+v*.5,z:f+d*.5,r:.35},{x:h-v*.5,z:f-d*.5,r:.35})}return{group:e,balls:s,obstacles:n}}const Br=`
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
}`,$r=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function Or(t){const o=new Lt;o.name="motes";const e=[];for(const n of t){const a=new Float32Array(n.n*3),r=new Float32Array(n.n*4);for(let d=0;d<n.n;d++)r[d*4]=Math.random(),r[d*4+1]=Math.random(),r[d*4+2]=Math.random(),r[d*4+3]=Math.random();const u=new _t;u.setAttribute("position",new A1(a,3)),u.setAttribute("aSeed",new A1(r,4));const l=n.a1-n.a0,i=n.c1-n.c0,c=new v1({vertexShader:Br,fragmentShader:$r,uniforms:{uTime:Se.uTime,uSunColor:Se.uSunColor,tShadow:{value:null},uShadowMat:{value:new Rt},uBoxMin:{value:new Z(0,n.y0,0)},uBoxSize:{value:new Z(l,n.y1-n.y0,i)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:gs,depthWrite:!1,transparent:!0}),h=new ws(u,c);h.frustumCulled=!1;const[f,v]=ae(n.f,n.a0,n.c0);h.matrixAutoUpdate=!1,h.matrix.makeBasis(new Z(n.f.ax,0,n.f.az),new Z(0,1,0),new Z(n.f.cx,0,n.f.cz)),h.matrix.setPosition(f,0,v),h.renderOrder=20,o.add(h),e.push(c)}return{group:o,bind:(n,a)=>{const r=n.shadow.map;for(const u of e)u.uniforms.tShadow.value=r?r.texture:null,u.uniforms.uShadowMat.value.copy(n.shadow.matrix),u.uniforms.uPx.value=a,u.uniforms.uBias.value=Math.abs(n.shadow.bias)*1.5+3e-4,u.visible=!!r}}}async function Hr(t,o,e){const s=new Lt;s.name="world";const n=Nr(),a=()=>new Promise(C=>setTimeout(C,0));o(.05,"Laying the terracotta");const r=tr(Mr([Q1])),u=new Ie(new bn(170,170).rotateX(-Math.PI/2),r);u.position.set(-160,0,50),u.receiveShadow=!0,u.name="ground",s.add(u);{const C=new _t,j=[[1,pt,-Te,.12],[wt.level.rampLength,pt,.12,Te],[pt,Ye.a1,-Ye.hw,Ye.hw],[at.a0,at.a1+.3,-1.7,at.hw]],ee=[],le=[];for(const[Ae,Ee,we,P]of j){const N=ee.length/3;for(const[te,Q]of[[Ae,we],[Ee,we],[Ee,P],[Ae,P]]){const[R,V]=ae(Ue,te,Q);ee.push(R,De,V)}le.push(N,N+2,N+1,N,N+3,N+2)}if(C.setAttribute("position",new Oe(ee,3)),C.setAttribute("normal",new Oe(ee.map((Ae,Ee)=>Ee%3===1?1:0),3)),C.setAttribute("uv",new Oe(new Array(ee.length/3*2).fill(0),2)),C.setIndex(le),C.computeVertexNormals(),C.getAttribute("normal").getY(0)<0){for(let Ae=0;Ae<le.length;Ae+=3)[le[Ae+1],le[Ae+2]]=[le[Ae+2],le[Ae+1]];C.setIndex(le),C.computeVertexNormals()}const ye=new Ie(C,r);ye.receiveShadow=!0,s.add(ye)}await a();const l=new Re,i=(C,j,ee,le,me,ye,Ae=ye)=>{const Ee=(we,P,N)=>{const[te,Q]=ae(C,we,P);return[te,N,Q]};l.quad(Ee(j,le,ye),Ee(j,me,ye),Ee(ee,me,Ae),Ee(ee,le,Ae))},c=-1.075;i(Ze,0,ct,c,.02,0,Ce);const[h,f]=ae(Ze,0,c),[v,d]=ae(Ze,ct,c),p=[-Ze.cx,0,-Ze.cz];l.tri(l.vertex([h,0,f],p,0,0),l.vertex([v,Ce,d],p,ct,Ce),l.vertex([v,0,d],p,ct,0)),i0.forEach((C,j)=>i(Ze,C,i0[j+1]??ct,.02,.77,Ce*(j+1)/i0.length)),s.add(xr(n,r)),s.add(Ia(n)),s.add(Fa(n,e.foliageDensity)),i(Ze,ct,zn,-1.12,1.12,Ce);const g=(C,j=!1)=>{const ee=Ae=>We(Ze,...ae(Ke,Ae,C))[1],le=j?it:(-1.12-ee(0))/(ee(1)-ee(0)),[me,ye]=ae(Ke,le,C);return[me,Ce+(j?.001:0),ye]};l.quad(g(-Ne),g(Ne),g(Ne,!0),g(-Ne,!0)),i(Nt,0,_e.end,-.64,_e.across[0],0,.5),_e.risers.forEach((C,j)=>i(Nt,C,_e.risers[j+1]??_e.end,_e.across[0],_e.across[1],.5*(j+1)/_e.risers.length));const x=Ct.find(C=>C.id==="miguel-inner");for(let C=1;C<x.pts.length;C++){const[j,ee]=x.pts[C-1],[le,me]=x.pts[C],ye=tt([j,ee],[le-j,me-ee]);i(ye,-.07,Math.hypot(le-j,me-ee)+.07,-1.15,1.15,Ce+5e-4*C)}const w=(C,j)=>{const[ee,le]=ae($e,-.35,C);if(j)return[ee,Ce+.002,le];const ye=(-1.5-We(st,ee,le)[1])/($e.ax*st.cx+$e.az*st.cz);return[ee+$e.ax*ye,Ce,le+$e.az*ye]};l.quad(w(-1.27,!0),w(1.27,!0),w(1.27,!1),w(-1.27,!1)),Gn.draw(l);const m=new Ie(l.build(),r);m.receiveShadow=!0,m.name="cervantes-upper-lane",s.add(m),o(.2,"Raising the walls");const y=jr(n);y.signs.push(...Fs),s.add(y.group),s.add(Sr(n,e.foliageDensity)),await a(),o(.45,"Filling the pools");const M=Wr(n);s.add(M.group);const b=Vr(n,y);s.add(b.group),await a();const z=[...M.obstacles,...b.obstacles],D=(C,j)=>{const[ee,le]=We(Ue,C,j);if(ee>=Ye.a1-.34&&ee<=at.a1&&Math.abs(le)<at.hw)return!1;const me=ee>pt-.55?1.15:Te;let ye=ee>=-1.38&&ee<Ye.a1-.34&&Math.abs(le)<me-.22;if(n1(ee,le,.22)&&(ye=!0),ee>=0&&ee<Ye.a1&&Math.abs(le)<Te&&!ye)return!1;for(const ie of Ct){const S=c0(ie,C,j);S.d<=ie.hw-.05&&S.s>=ie.walk[0]&&S.s<=ie.walk[1]&&(ye=!0)}if(!ye)for(const ie of rt)dt(ie,C,j,-.22)&&(ye=!0);!ye&&C>ze.x0+.25&&C<ze.x1&&j>ze.z0+.25&&j<ze.z1-.25&&(ye=!0),!ye&&C>-137.65&&C<-119.7&&j>85.8&&j<99.3&&(ye=o1(C,j)||C>-137.58+Math.max(0,j-89.43)*.45&&C<-121&&j>86.3&&j<98);const[Ae,Ee]=We(H0,C,j);Ae>=-.56&&Ae<f0-.22&&Math.abs(Ee)<.31&&(ye=!0);const[we,P]=We(Nt,C,j);if(we>=0&&we<_e.end&&(P<-.6||P>_e.across[1])&&Math.abs(P)<1.4||we>2.4&&we<3.7&&Math.abs(P)>.61&&Math.abs(P)<1.4||(ye=Ga(C,j)||q1(C,j)||(Gs(C,j)??ye),Ta(C,j)||!ye&&!Pa(C,j))||j>89&&j<101&&C<-134&&C>-140&&($t(C,j,c1)||zs(C,j,c1)<.22))return!1;const[N,te]=We($e,C,j);if(N>gt-1.39&&N<gt-.78&&Math.abs(te)>.8&&Math.abs(te)<1.8||N>-.78&&N<.1&&Math.abs(te)>.63&&Math.abs(te)<1.9)return!1;const[Q,R]=We(et,C,j);if(Q>-1&&Q<.4&&Math.abs(R)>.51&&Math.abs(R)<3.9)return!1;const[V,J]=We(Ke,C,j);if(Math.abs(V-it+.15)<.36&&Math.abs(J)>.9&&Math.abs(J)<Ne+.3||V>yt-.48&&V<yt+.15&&Math.abs(J)>1.14&&Math.abs(J)<1.94||Ba(C,j,.38)||Va(C,j,.38))return!1;for(const ie of z)if(Math.hypot(C-ie.x,j-ie.z)<ie.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const W=Cr(n,y,e.foliageDensity,(C,j,ee)=>l1(C,j,ee),b.balls);s.add(W.group);for(const C of W.obstacles)z.push(C);await a();const F=[];for(const C of y.lanterns.filter(j=>j.hanging)){const j=new xs(16761993,1.3,6.5,2);j.position.set(C.x,C.y-.9,C.z),j.castShadow=!1,s.add(j),F.push(j)}const U=[];{const[C,j]=ae(Ue,pt/2,0);U.push([C,j,Ue.ax,Ue.az,pt/2,Te,V0,2.4]);const[ee,le]=ae(Ke,(it+yt)/2,0),[me,ye]=ae($e,gt/2,0);U.push([me,ye,$e.ax,$e.az,gt/2,1.27,Dt,1.5]),U.push([ee,le,Ke.ax,Ke.az,(it-yt)/2,Ne,Dt,2.2])}z0("covered passages",U.length,Se.uCoverA.value.length),U.forEach((C,j)=>{Se.uCoverA.value[j].set(C[0],C[1],C[2],C[3]),Se.uCoverB.value[j].set(C[4],C[5],C[6],C[7])});const Y=U.map(C=>({cx:C[0],cz:C[1],ax:C[2],az:C[3],halfLen:C[4]+1.2,halfWidth:C[5]+.2,height:C[6]+.2,density:.2}));{const C=Ye.a0,j=at.a1,[ee,le]=ae(Ue,(C+j)/2,0);Y.push({cx:ee,cz:le,ax:Ue.ax,az:Ue.az,halfLen:(j-C)/2,halfWidth:Ye.hw+.2,height:3.6,density:.18})}z0("shaft air boxes",Y.length,He.air);const ue=(C,j)=>{for(const ee of U){const le=C-ee[0],me=j-ee[1],ye=le*ee[2]+me*ee[3],Ae=-le*ee[3]+me*ee[2];if(Math.abs(ye)<ee[4]&&Math.abs(Ae)<ee[5]+.1)return Math.min(1,(ee[4]-Math.abs(ye))/2)}return 0},se=(C,j)=>{for(const me of Q1.mats){const ye=C-me.x,Ae=j-me.z,Ee=Math.cos(me.angle),we=Math.sin(me.angle);if(Math.abs(Ee*ye+we*Ae)<me.along&&Math.abs(-we*ye+Ee*Ae)<me.across)return"pebble"}const[ee,le]=We(Ue,C,j);if(n1(ee,le)&&Math.abs(le)>Te)return"tile";if(ee>0&&ee<1.65&&le>.12&&le<Te)return"rubber";for(const me of rt)if(dt(me,C,j)&&me.kind===2)return"glaze";if(q1(C,j)&&Sn(C,j)[0]>=.15)return"tile";if(o1(C,j)||j>85&&C>-139)return"deck";for(const me of Ct)if(c0(me,C,j).d<me.hw&&me.kind===2)return"glaze";return"tile"},de=Or([{f:Ue,a0:.2,a1:pt,c0:-Te+.05,c1:Te-.05,y0:De+.1,y1:V0-.1,n:1400},{f:Ue,a0:pt,a1:at.a1,c0:-1.7,c1:at.hw,y0:De+.1,y1:3.3,n:1600}]);s.add(de.group),t.add(s),o(1,"Ready");const he=[...W.emitters,{x:a1[0],z:a1[1],kind:"pool"},{x:s1[0],z:s1[1],kind:"pool"}];return{group:s,mats:n,arch:y,walkable:D,groundY:Ln,surfaceAt:se,coverAt:ue,airs:Y,lights:F,emitters:he,motes:de}}class Yr{constructor(o){X(this,"x",0);X(this,"z",0);X(this,"yaw",0);X(this,"pitch",0);X(this,"eye",1.62);X(this,"y",0);X(this,"vx",0);X(this,"vz",0);X(this,"phase",0);X(this,"crouchT",0);X(this,"yawVel",0);X(this,"dip",0);X(this,"lastGround",0);X(this,"onStep",null);X(this,"speed",0);this.env=o}teleport(o,e,s,n,a){this.x=o,this.z=e,this.yaw=s*Math.PI/180,this.pitch=n*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,e),this.y=a!==void 0?a-this.eye:this.lastGround}update(o,e,s){var m;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(o,.001)*.15;const n=e.crouch?1:0;this.crouchT+=(n-this.crouchT)*Math.min(1,o*8);const a=e.crouch?.75:e.run?2.7:1.4,r=Math.sin(this.yaw),u=-Math.cos(this.yaw),l=Math.cos(this.yaw),i=Math.sin(this.yaw);let c=r*e.move.y+l*e.move.x,h=u*e.move.y+i*e.move.x;const f=Math.hypot(c,h);f>1&&(c/=f,h/=f);const v=c*a,d=h*a,p=f>.01?7:9;this.vx+=(v-this.vx)*Math.min(1,o*p),this.vz+=(d-this.vz)*Math.min(1,o*p);const g=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let y=0;y<g;y++){const M=this.vx*o/g,b=this.vz*o/g,z=this.x+M,D=this.z+b;this.env.walkable(z,D)?(this.x=z,this.z=D):this.env.walkable(z,this.z)?(this.x=z,this.vz*=.5):this.env.walkable(this.x,D)?(this.z=D,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}this.speed=Math.hypot(this.vx,this.vz);const x=this.env.groundY(this.x,this.z);Math.abs(x-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=x,this.y+=(x-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const w=this.phase;this.phase+=this.speed*o*(e.run?2.15:2.6),Math.floor(w/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((m=this.onStep)==null||m.call(this,this.speed))}apply(o,e,s){const n=this.eye-(this.eye-1.05)*this.crouchT,a=e,r=Math.min(1,this.speed/2.7),u=Math.abs(Math.sin(this.phase))*(.022+.03*r)*a*Math.min(1,this.speed/.6),l=Math.sin(this.phase)*.012*a*Math.min(1,this.speed/.6),i=Math.sin(s*1.6)*.004*a,c=Math.cos(this.yaw),h=Math.sin(this.yaw);o.position.set(this.x+c*l,this.y+n+u+i-this.dip*a,this.z+h*l),o.rotation.order="YXZ";const f=bs.clamp(-this.yawVel*.012,-.05,.05)*a+Math.sin(this.phase*.5)*.004*a*r;o.rotation.set(this.pitch+Math.sin(s*.9)*.002*a,-this.yaw,f)}}function fn(t,o,e=!1){const s=Math.floor(t.sampleRate*o),n=t.createBuffer(2,s,t.sampleRate);for(let a=0;a<2;a++){const r=n.getChannelData(a);let u=0,l=0,i=0;for(let c=0;c<s;c++){const h=Math.random()*2-1;e?(u=.99765*u+h*.099,l=.963*l+h*.2965,i=.57*i+h*1.0526,r[c]=(u+l+i+h*.1848)*.18):r[c]=h}}return n}function hn(t,o,e){const s=Math.floor(t.sampleRate*o),n=t.createBuffer(2,s,t.sampleRate);for(let a=0;a<2;a++){const r=n.getChannelData(a);for(let u=0;u<s;u++){const l=u/t.sampleRate;r[u]=(Math.random()*2-1)*Math.pow(1-l/o,3)*.5}for(const u of e){const l=Math.floor((u+a*.0031)*t.sampleRate);l<s&&(r[l]+=.6*(1-u/o))}}return n}class Xr{constructor(o){X(this,"ctx",null);X(this,"master");X(this,"dry");X(this,"wetIn");X(this,"wetOut");X(this,"passageSend");X(this,"courtSend");X(this,"noise");X(this,"pink");X(this,"cicadas",[]);X(this,"pools");X(this,"poolGain");X(this,"poolPanner");X(this,"outside");X(this,"nextSong",0);X(this,"nextVoice",0);X(this,"birds");X(this,"whistle");X(this,"enabled",!0);this.pools=o.filter(e=>e.kind==="pool"),this.birds=o.filter(e=>e.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const e=new o;this.ctx=e,e.resume(),this.noise=fn(e,3),this.pink=fn(e,6,!0);const s=e.createBiquadFilter();s.type="highpass",s.frequency.value=36;const n=e.createDynamicsCompressor();n.threshold.value=-18,n.ratio.value=3,this.master=e.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,e.currentTime,.18),this.master.connect(s).connect(n).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.outside=e.createGain(),this.outside.connect(this.dry),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const a=e.createConvolver();a.buffer=hn(e,.75,[.009,.018,.027,.041,.055]);const r=e.createConvolver();r.buffer=hn(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(a).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(r).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,e=1){const s=this.ctx.createBufferSource();return s.buffer=o,s.loop=!0,s.playbackRate.value=e,s.loopStart=Math.random()*.5,s.start(0,Math.random()*o.duration),s}panner(o,e,s,n=3,a=1.2){const r=this.ctx.createPanner();return r.panningModel="HRTF",r.distanceModel="inverse",r.refDistance=n,r.rolloffFactor=a,r.positionX.value=o,r.positionY.value=e,r.positionZ.value=s,r}beds(){const o=this.ctx;{const n=this.loop(this.pink,1),a=o.createBiquadFilter();a.type="bandpass",a.frequency.value=1400,a.Q.value=.4;const r=o.createGain();r.gain.value=.016;const u=o.createOscillator();u.frequency.value=.07;const l=o.createGain();l.gain.value=.009,u.connect(l).connect(r.gain),u.start(),n.connect(a).connect(r).connect(this.outside)}for(const[n,a,r]of[[-214,8.3,.67],[-75,11.8,.84]]){const u=o.createBiquadFilter();u.type="lowpass",u.frequency.value=750,u.Q.value=-3;const l=o.createGain();l.gain.value=.037;const i=o.createOscillator();i.frequency.value=1/a;const c=o.createGain();c.gain.value=.022,i.connect(c).connect(l.gain);const h=o.createGain();h.gain.value=420,i.connect(h).connect(u.frequency),i.start(),this.loop(this.pink,r).connect(u).connect(l).connect(this.panner(n,0,250,85,.35)).connect(this.outside)}const e=this.birds,s=[];for(const n of e)s.every(a=>Math.hypot(a.x-n.x,a.z-n.z)>12)&&s.push(n);for(const n of s.slice(0,7)){const a=this.loop(this.noise,1),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=4200+Math.random()*2500,r.Q.value=6;const u=o.createGain();u.gain.value=0;const l=o.createOscillator();l.type="square",l.frequency.value=55+Math.random()*60;const i=o.createGain();i.gain.value=.5,l.connect(i).connect(u.gain),l.start();const c=o.createGain();c.gain.value=0;const h=this.panner(n.x,3.5,n.z,2.5,1.4);a.connect(r).connect(u).connect(c).connect(h),h.connect(this.dry),h.connect(this.wetIn),this.cicadas.push({g:c,p:h,x:n.x,z:n.z})}{const n=this.loop(this.noise,.5),a=o.createBiquadFilter();a.type="bandpass",a.frequency.value=600,a.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const r=o.createOscillator();r.frequency.value=.6;const u=o.createGain();u.gain.value=300,r.connect(u).connect(a.frequency),r.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),n.connect(a).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,e){const s=this.ctx,n=this.nextVoice;this.nextVoice=1-n;const a=this.birds.filter(h=>{const f=Math.hypot(o-h.x,e-h.z);return f>5&&f<17}),r=a[Math.floor(Math.random()*a.length)]??this.birds[0];if(!r){this.nextSong=1/0;return}const u=this.panner(r.x,4.4,r.z,8,.65);u.connect(this.outside);const l=.91+Math.random()*.18;let i=s.currentTime+.04;const c=(h,f,v,d,p)=>{const g=s.createOscillator();g.setPeriodicWave(this.whistle);const x=h*(.9+Math.random()*.2);g.frequency.setValueAtTime(f*l,i),g.frequency.exponentialRampToValueAtTime(v*l,i+x*.32),g.frequency.exponentialRampToValueAtTime(d*l,i+x*.86),g.frequency.exponentialRampToValueAtTime(d*l*.92,i+x);const w=s.createGain();w.gain.setValueAtTime(0,i);const m=p*(2+Math.random()*.5);w.gain.linearRampToValueAtTime(m,i+.012),w.gain.exponentialRampToValueAtTime(m*.65,i+x*.62),w.gain.linearRampToValueAtTime(0,i+x),g.connect(w).connect(u),g.start(i),g.stop(i+x),i+=x+.008+Math.random()*.014};if(!n)c(.19,1740,2310,2100,.021),c(.1,2040,1790,1590,.016),i+=.08+Math.random()*.12,c(.13,1470,1690,2590,.019),Math.random()<.7&&c(.15,2610,2490,1780,.014);else{c(.095,2980,3550,2460,.012),i+=.1;const h=3+Math.floor(Math.random()*4);for(let f=0;f<h;f++){const v=3420-f*95;c(.062,v,v*1.15,v*.75,.012-f*.001)}}this.nextSong=i+2.2+Math.random()*4.8}step(o,e,s){if(!this.ctx||!this.enabled)return;const n=this.ctx,a=n.currentTime,r=n.createBufferSource();r.buffer=this.noise;const u=n.createBiquadFilter(),l=n.createBiquadFilter(),i=n.createGain(),c=(s?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);let h=.06;switch(o){case"glaze":u.type="bandpass",u.frequency.value=3200,u.Q.value=1.5,h=.09;break;case"pebble":u.type="bandpass",u.frequency.value=2200,u.Q.value=.6,h=.12;break;case"rubber":u.type="lowpass",u.frequency.value=320,u.Q.value=.7,h=.08;break;case"deck":u.type="bandpass",u.frequency.value=1500,u.Q.value=1,h=.05;break;default:u.type="bandpass",u.frequency.value=2400,u.Q.value=1.1,h=.06}if(l.type="peaking",l.frequency.value=350,l.gain.value=8,i.gain.setValueAtTime(0,a),i.gain.linearRampToValueAtTime(.32*c,a+.004),i.gain.exponentialRampToValueAtTime(.001,a+h),r.playbackRate.value=.94+Math.random()*.12,r.connect(u).connect(l).connect(i),i.connect(this.dry),i.connect(this.wetIn),r.start(a,Math.random()*2,h+.02),o==="pebble")for(let f=1;f<3;f++){const v=n.createBufferSource();v.buffer=this.noise;const d=n.createGain();d.gain.setValueAtTime(0,a+f*.025),d.gain.linearRampToValueAtTime(.12*c,a+f*.025+.003),d.gain.exponentialRampToValueAtTime(.001,a+f*.025+.04),v.connect(u),v.connect(d).connect(this.dry),v.start(a+f*.025,Math.random()*2,.05)}}update(o,e,s,n,a,r){if(!this.ctx)return;const u=this.ctx,l=u.listener,i=u.currentTime;l.positionX&&(l.positionX.setTargetAtTime(o,i,.05),l.positionY.setTargetAtTime(e,i,.05),l.positionZ.setTargetAtTime(s,i,.05),l.forwardX.setTargetAtTime(Math.sin(n),i,.05),l.forwardY.value=0,l.forwardZ.setTargetAtTime(-Math.cos(n),i,.05),l.upX.value=0,l.upY.value=1,l.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*a,i,.3),this.courtSend.gain.setTargetAtTime(.25*(1-a),i,.3),this.cicadas.forEach((f,v)=>{const d=Math.max(0,Math.sin(r*(.09+v*.013)+v*2.1));f.g.gain.setTargetAtTime(.019*d*d*(1-.6*a),i,.5)});let c=1/0,h;for(const f of this.pools){const v=Math.hypot(o-f.x,s-f.z);v<c&&(c=v,h=f)}h&&(this.poolPanner.positionX.value=h.x,this.poolPanner.positionZ.value=h.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-c/14),i,.4),this.outside.gain.setTargetAtTime(1-a*.59,i,.32),this.enabled&&i>=this.nextSong&&this.song(o,s)}}const Kr={x0:-130,x1:34,z0:90,z1:245},uo=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"}],je=t=>document.getElementById(t);function R0(t,o){je("loader-bar").style.width=Math.round(t*100)+"%",je("loader-text").textContent=o}function h1(t){const o=je("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+t+"</p></div>",je("loader").hidden=!0}const Zr=()=>new Promise(t=>requestAnimationFrame(()=>t()));function Qr(t,o){if(dt(rt[1],t,o)||dt(rt[2],t,o))return"Calle Elena · covered walkway";if(dt(rt[3],t,o))return"Calle Miguel · covered passage";if(t>-139&&t<-118&&o>85.2)return"Middle pool";if(t>ze.x0&&t<ze.x1&&o>ze.z0&&o<ze.z1)return"North pool";let e="",s=9;for(const n of Ct){const a=c0(n,t,o).d;a<s&&(s=a,e=n.name)}return e}async function Jr(){var xe;const t=Hs(),o=uo.find(T=>{var L;return T.id===((L=t.cam)==null?void 0:L.toUpperCase())}),e=o?uo[0]:Qo[0];o||Sa();{const T=new URLSearchParams(location.search);T.get("el")&&(y0.el=Number(T.get("el"))),T.get("az")&&(y0.az=Number(T.get("az")))}q0&&document.body.classList.add("touch"),t.hud||document.body.classList.add("nohud");const s=je("view"),n=new U1(t.time?{time:t.time}:{});t.quality?n.value.quality=t.quality:q0&&!localStorage.getItem("villacana-pilot-settings-v2")&&(n.value.quality=U1.defaultQuality(!0)),(t.cam||!t.hud)&&(n.value.flashlight=!1);let a;try{a=new pa(s,()=>n.value)}catch(T){h1("WebGL 2 is required. "+T.message);return}if(!a.caps.webgl2||!a.caps.halfFloat){h1("This browser lacks WebGL 2 with half-float render targets.");return}a.debug=t.debug;const r=a.renderer,u=new p1,l=new ys(62,16/9,.05,400);u.add(l),R0(.05,"Lighting the sky");const i=new ya(r);u.add(i.dome);const c=new Ss(16777215,1);c.castShadow=!0,u.add(c,c.target),a.sun=c;const h=new Ms(16773596,0,22,.42,.55,1.6);h.position.set(.12,-.18,0),h.target.position.set(0,-.3,-4),l.add(h,h.target);let f=e.shafts??1;a.viewEV=e.ev??0;let v=F1(n.value.time);const d=()=>{v=F1(n.value.time),c.color.copy(v.colour),c.intensity=Se.uSunIntensity.value,a.sunColor.copy(v.colour).multiplyScalar(Se.uSunIntensity.value/7),a.shaftGain=(n.value.time==="golden"?3.45:1)*f,a.flare=n.value.time==="midday"?.5:1,Ma(c,v.dir,d0[n.value.quality].shadowSize,o&&Kr),r.shadowMap.needsUpdate=!0,i.refreshEnvironment(u);const T=Math.max(.1,Math.sin(v.sun.elevation*Math.PI/180)),L=Se.uSunIntensity.value*Math.pow(T,.6)*.42*(1+.9*Se.uSkyWarm.value);Se.uGroundBounce.value.setRGB(v.colour.r*.4*L,v.colour.g*.26*L,v.colour.b*.17*L)},p=d0[n.value.quality];a.setQuality(p);const g=()=>Math.min(window.devicePixelRatio||1,2),x=()=>t.w&&t.h?[t.w,t.h]:[window.innerWidth,window.innerHeight],w=()=>{const[T,L]=x();a.fit(T,L,t.w?1:g()),l.aspect=T/L,l.fov=T<L?78:62,l.updateProjectionMatrix()};w(),d(),R0(.15,o?"Building the Paseo":"Building Calle Elena"),await Zr();const m=o?null:qa().catch(T=>(console.warn("Miguel banana unavailable",T),null)),y=o?await(await Kn(async()=>{const{buildCoast:T}=await import("./index-DdAA7FYE.js");return{buildCoast:T}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildCoast(u):await Hr(u,(T,L)=>R0(.15+.7*T,L),p),M=await m;M&&((xe=y.group.getObjectByName("W1"))==null||xe.add(M)),a.setAirBoxes(y.airs),r.shadowMap.needsUpdate=!0;const b=new Yr({walkable:y.walkable,groundY:y.groundY}),z=new Xr(y.emitters);z.setEnabled(n.value.sound);const D=o??Os(t.cam),W=(T,L=!0)=>{b.teleport(T.x,T.z,T.yaw,T.pitch,T.y);const ve=T.time??"golden";L&&(a.viewEV=T.ev??0);const pe=T.sunEl??NaN,Pe=T.sunAz??NaN,Xe=L?T.warm??0:Se.uSkyWarm.value,Qe=!(Object.is(s0.el,pe)&&Object.is(s0.az,Pe))||Xe!==Se.uSkyWarm.value;if(Se.uSkyWarm.value=Xe,L&&(f=T.shafts??1,a.shaftGain=(n.value.time==="golden"?3.45:1)*f,s0.el=pe,s0.az=Pe),L&&(!t.time&&n.value.time!==ve||Qe)){t.time||(n.value.time=ve),d();const lt=document.getElementById("s-time");lt&&(lt.value=ve)}if(a.glareWorld=null,a.glareAmt=0,L&&T.glare){b.apply(l,0,0),l.updateMatrixWorld();const Ft=new Z(T.glare[0]*2-1,T.glare[1]*2-1,.5).unproject(l).sub(l.position).normalize();a.glareWorld=l.position.clone().addScaledVector(Ft,11),a.glareAmt=T.glare[2]}const bt=je("compare");bt.src="photos-ref/"+T.photo+".jpg"};W(D??e,!!D),b.apply(l,0,0),R0(.92,"Compiling shaders"),await r.compileAsync(u,l),R0(1,"Ready"),je("loader").hidden=!0;let F=t.autostart||!t.hud?"play":"title",Y=!!D&&(!t.hud||t.autostart)&&!t.hud;const ue=new Set,se={move:new ot,run:!1,crouch:!1,lookDX:0,lookDY:0};let de=!1,he=!1;const C={id:-1,x:0,y:0,cx:0,cy:0},j={id:-1,x:0,y:0};let ee=!1,le=0,me=0;const ye=.0022,Ae=je("hud"),Ee=je("panel"),we=je("title"),P=T=>{const L=je("toast");L.textContent=T,L.classList.add("show"),clearTimeout(P.h),P.h=window.setTimeout(()=>L.classList.remove("show"),1800)},N=T=>{F=T,we.hidden=T!=="title",Ae.hidden=T==="title"||!t.hud,Ee.hidden=T!=="pause",T!=="play"&&document.pointerLockElement&&document.exitPointerLock()};N(F);const te=()=>{F==="play"&&n.value.sound&&z.start()};window.addEventListener("click",te),window.addEventListener("pointerdown",te),window.addEventListener("touchend",te,{passive:!0});const Q=()=>{if(!(q0||!t.hud))try{const T=s.requestPointerLock();T&&typeof T.catch=="function"&&T.catch(()=>{})}catch{}};je("explore").addEventListener("click",()=>{Y=!1,N("play"),Q()});const R=()=>N("pause");je("title-gear").addEventListener("click",R),je("btn-pause").addEventListener("click",R),je("panel-close").addEventListener("click",()=>N(we.hidden||F!=="title"?"play":"title")),je("btn-resume").addEventListener("click",()=>{N("play"),Q()}),je("btn-restart").addEventListener("click",()=>{W(e),N("play"),Q(),P(o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&F==="play"&&!q0&&N("pause")}),s.addEventListener("click",()=>{F==="play"&&!document.pointerLockElement&&Q()}),window.addEventListener("keydown",T=>{var L,ve;T.repeat||te(),ue.add(T.code),T.code==="Escape"&&(F==="pause"?(N("play"),Q()):F==="play"&&N("pause")),F==="play"&&(T.code==="KeyF"&&!T.shiftKey&&(n.set("flashlight",!n.value.flashlight),P(n.value.flashlight?"Torch on":"Torch off")),T.code==="KeyF"&&T.shiftKey&&((ve=(L=document.documentElement).requestFullscreen)==null||ve.call(L)),T.code==="KeyG"&&(n.set("bounce",!n.value.bounce),P(n.value.bounce?"Bounced light on":"Bounced light off")),T.code==="KeyC"&&(de=!de),T.code==="KeyP"&&H())}),window.addEventListener("keyup",T=>ue.delete(T.code)),window.addEventListener("blur",()=>ue.clear()),document.addEventListener("mousemove",T=>{F==="play"&&(document.pointerLockElement===s?(se.lookDX+=T.movementX*ye,se.lookDY+=T.movementY*ye):ee&&(se.lookDX+=(T.clientX-le)*ye*1.4,se.lookDY+=(T.clientY-me)*ye*1.4,le=T.clientX,me=T.clientY))}),s.addEventListener("mousedown",T=>{ee=!0,le=T.clientX,me=T.clientY}),window.addEventListener("mouseup",()=>ee=!1);const V=je("stick"),J=V.querySelector("i");V.addEventListener("touchstart",T=>{const L=T.changedTouches[0],ve=V.getBoundingClientRect();C.id=L.identifier,C.cx=ve.left+ve.width/2,C.cy=ve.top+ve.height/2,C.x=(L.clientX-C.cx)/(ve.width/2),C.y=(L.clientY-C.cy)/(ve.height/2),T.preventDefault()},{passive:!1});const ie=T=>{for(const L of Array.from(T.changedTouches))if(L.identifier===C.id){const ve=V.getBoundingClientRect();let pe=(L.clientX-C.cx)/(ve.width/2),Pe=(L.clientY-C.cy)/(ve.height/2);const Xe=Math.hypot(pe,Pe);Xe>1&&(pe/=Xe,Pe/=Xe),C.x=pe,C.y=Pe,J.style.transform="translate("+pe*34+"px,"+Pe*34+"px)"}else L.identifier===j.id&&(se.lookDX+=(L.clientX-j.x)*.0048,se.lookDY+=(L.clientY-j.y)*.0048,j.x=L.clientX,j.y=L.clientY);T.preventDefault()},S=T=>{for(const L of Array.from(T.changedTouches))L.identifier===C.id&&(C.id=-1,C.x=C.y=0,J.style.transform=""),L.identifier===j.id&&(j.id=-1)};s.addEventListener("touchstart",T=>{if(F!=="play")return;const L=T.changedTouches[0];j.id<0&&(j.id=L.identifier,j.x=L.clientX,j.y=L.clientY),T.preventDefault()},{passive:!1}),window.addEventListener("touchmove",ie,{passive:!1}),window.addEventListener("touchend",S),window.addEventListener("touchcancel",S),je("btn-crouch").addEventListener("click",()=>de=!de),je("btn-run").addEventListener("click",()=>{he=!he,je("btn-run").classList.toggle("on",he)}),je("btn-torch").addEventListener("click",()=>n.set("flashlight",!n.value.flashlight));const k=[["exposure",T=>(T>=0?"+":"")+T.toFixed(1)+" EV"],["bodycam",T=>Math.round(T*100)+"%"],["motion",T=>Math.round(T*100)+"%"],["sharpness",T=>Math.round(T*100)+"%"]];for(const[T,L]of k){const ve=je("s-"+T),pe=je("o-"+T);ve.value=String(n.value[T]),pe.textContent=L(Number(ve.value)),ve.addEventListener("input",()=>{n.set(T,Number(ve.value)),pe.textContent=L(Number(ve.value))})}const q=je("s-quality"),I=()=>q.querySelectorAll("button").forEach(T=>T.classList.toggle("on",T.dataset.q===n.value.quality));I(),q.querySelectorAll("button").forEach(T=>T.addEventListener("click",()=>{const L=T.dataset.q;n.set("quality",L),a.setQuality(d0[L]),w(),d(),I(),P(d0[L].label)}));const E=je("s-time");E.value=n.value.time,E.addEventListener("change",()=>{n.set("time",E.value),d()});const G=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[T,L]of G){const ve=je(T);ve.checked=!!n.value[L],ve.addEventListener("change",()=>n.set(L,ve.checked))}n.on((T,L)=>{for(const[ve,pe]of G)pe===L&&(je(ve).checked=!!T[pe]);L==="sound"&&(z.setEnabled(T.sound),T.sound&&z.start())});const K=je("photo-views");for(const T of[...Qo,...uo]){const L=document.createElement("button");L.innerHTML="<b>"+T.id+"</b>"+T.label,L.title=T.note+" ("+T.photo+")",L.addEventListener("click",()=>{if(uo.includes(T)!==!!o){const ve=new URL(location.href);ve.searchParams.set("cam",T.id),location.assign(ve);return}W(T),N("play"),Q()}),K.appendChild(L)}const _=je("t-compare");_.addEventListener("change",()=>je("compare").hidden=!_.checked);const H=()=>{a.render(u,l,{time:performance.now()/1e3,dt:1/60});const T=s.toDataURL("image/jpeg",.92),L=document.createElement("a"),ve=new Date,pe=Pe=>String(Pe).padStart(2,"0");L.download="villacana-"+ve.getFullYear()+"-"+pe(ve.getMonth()+1)+"-"+pe(ve.getDate())+"T"+pe(ve.getHours())+"-"+pe(ve.getMinutes())+"-"+pe(ve.getSeconds())+".jpg",L.href=T,L.click(),P("Still saved")};je("btn-save").addEventListener("click",H),window.addEventListener("resize",w);let B=performance.now(),fe=0,$=0,O=0,ce=0,ne="",oe=0;const re={camera:l,pipeline:a,scene:u,store:n,world:y,player:b,frames:0,fps:0,openPanel:R,goHero:W};window.__pilot=re;const Me=T=>{const L=Math.min(.1,(T-B)/1e3);B=T;const ve=T/1e3;Se.uTime.value=ve;const pe=n.value;if(Se.uBounce.value+=((pe.bounce?1:0)-Se.uBounce.value)*Math.min(1,L*6),h.intensity=pe.flashlight?14:0,F==="play"&&!Y){const Pe=Xe=>ue.has(Xe)?1:0;se.move.set(Pe("KeyD")-Pe("KeyA")+C.x,Pe("KeyW")+Pe("ArrowUp")-Pe("KeyS")-Pe("ArrowDown")-C.y),se.lookDX+=(Pe("ArrowRight")-Pe("ArrowLeft"))*L*1.8,se.run=ue.has("ShiftLeft")||ue.has("ShiftRight")||he||Math.hypot(C.x,C.y)>.95,se.crouch=de,b.update(L,se,pe.motion)}else F==="title"&&(se.lookDX=Math.sin(ve*.15)*6e-4,se.lookDY=0,se.move.set(0,0),b.update(L,se,pe.motion));if(se.lookDX=0,se.lookDY=0,b.apply(l,Y?0:pe.motion,ve),i.follow(l),z.update(l.position.x,l.position.y,l.position.z,b.yaw,y.coverAt(b.x,b.z),ve),F==="play"&&t.hud){const Pe=o?"Paseo · provisional":Qr(b.x,b.z);Pe!==ne&&(ne=Pe,oe=ve,je("place").textContent=Pe),je("place").style.opacity=ve-oe<3.5?"1":"0"}y.motes.group.visible=pe.shafts,y.motes.bind(c,a.height/(2*Math.tan(l.fov*Math.PI/360))),a.render(u,l,{time:ve,dt:L}),fe++,ce++,O+=L,O>1&&($=ce/O,ce=0,O=0),re.frames=fe,re.fps=Math.round($),requestAnimationFrame(Me)};b.onStep=T=>z.step(y.surfaceAt(b.x,b.z),T,se.crouch),requestAnimationFrame(Me)}Jr().catch(t=>h1(String(t&&t.message?t.message:t)));export{Or as b};
