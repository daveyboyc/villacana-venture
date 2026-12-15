const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-DkLvXcOc.js","./asset-AdplX9xF.js","./RoundedBoxGeometry-BiajHoR5.js","./skeleton-DFbt8Vyp.js","./materials-NrbuivlV.js","./materials-_uEFcSWw.js","./modulepreload-polyfill-B5Qt9EMX.js","./middle_pool-CTdstJGT.js","./junction_lawns-CobQDYWF.js","./index-BY66I6OB.js","./jorge-lane-H-RPwsBU.js","./pool-levels-mTWQ-ihd.js","./index-DSUd4Z-4.js","./smooth-path-4LxogW1g.js","./paseo-details-Ckp_8LBL.js","./catalog-oj3HQ188.js"])))=>i.map(i=>d[i]);
var Ls=Object.defineProperty;var js=(e,o,t)=>o in e?Ls(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var te=(e,o,t)=>js(e,typeof o!="symbol"?o+"":o,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as K1,a as Ne,g as H0,l as Ws,m as W0,c as Bt,d as u1,n as t0,e as wo,w as Tt,f as b0,G as Ns,h as An,i as Gn,j as Qt,k as Lt,o as f1,s as Us,_ as dn}from"./middle_pool-CTdstJGT.js";import{V as yt,C as ze,b as K,D as Vs,R as Zn,H as en,B as Ot,F as ot,O as Bs,S as Jn,M as je,c as Qn,W as Z1,L as xo,d as ut,e as Ut,U as Rn,f as $s,g as Hs,N as Os,h as Ys,P as Xs,i as Ks,j as Zs,I as $o,k as Js,l as Qs,m as ea,n as ta,o as tn,p as J1,q as Q1,r as oa,s as na,t as Jt,G as Gt,u as e1,v as h1,a as sa,w as D0,x as aa,y as ra,z as es,A as ia,E as ts,J as Wt,K as N0,Q as os,T as qn,X as po,Y as ns,Z as ca,_ as ss,$ as zo,a0 as la,a1 as ua,a2 as d1,a3 as fa,a4 as ha,a5 as da,a6 as pa,a7 as va,a8 as ma,a9 as ga}from"./asset-AdplX9xF.js";import{c as _t,a as on,d as p1,b as pn,e as c0,l as v1,f as Po}from"./junction_lawns-CobQDYWF.js";function Uo(e){let o=0;for(let t=0;t<e.length;t++){const s=e[t],n=e[(t+1)%e.length];o+=s[0]*n[1]-n[0]*s[1]}return o/2}function o0(e,o,t){let s=!1;for(let n=0,r=t.length-1;n<t.length;r=n++){const a=t[n][0],u=t[n][1],d=t[r][0],l=t[r][1];u>o!=l>o&&e<(d-a)*(o-u)/(l-u)+a&&(s=!s)}return s}function as(e,o,t,s,n,r){const a=n-t,u=r-s,d=a*a+u*u;let l=d>0?((e-t)*a+(o-s)*u)/d:0;return l=Math.max(0,Math.min(1,l)),Math.hypot(e-(t+l*a),o-(s+l*u))}function wa(e,o,t){let s=1/0;for(let n=0;n+1<t.length;n++)s=Math.min(s,as(e,o,t[n][0],t[n][1],t[n+1][0],t[n+1][1]));return s}function xa(e){let o=1/0,t=1/0,s=-1/0,n=-1/0;for(const r of e)o=Math.min(o,r[0]),t=Math.min(t,r[1]),s=Math.max(s,r[0]),n=Math.max(n,r[1]);return[o,t,s,n]}function rt(e,o){const t=Math.hypot(o[0],o[1]),s=o[0]/t,n=o[1]/t;return{ox:e[0],oz:e[1],ax:s,az:n,cx:-n,cz:s}}function $e(e,o,t){const s=o-e.ox,n=t-e.oz;return[s*e.ax+n*e.az,s*e.cx+n*e.cz]}function oe(e,o,t){return[e.ox+e.ax*o+e.cx*t,e.oz+e.az*o+e.cz*t]}const bo=(e,o,t)=>Math.max(o,Math.min(t,e)),Pt={axis:K1.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},Ve={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:Ne.end,stoneFrom:Ne.across[0]}},m1={along:8*Ve.ramp.pitch-Ve.gate,across:2*Ve.ramp.pitch-(Ve.ramp.crossPhase+1.5*Ve.ramp.pitch)},xe=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:g1,apron:vn,lane:mn}=Pt,rs=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${g1.along.map(xe)}));
  vec2 d = p - vec2(${g1.origin.map(xe)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${xe(Pt.crossing)};
  pitch = apron ? ${xe(vn.pitch)} : ${xe(mn.pitch)};
  edge = (apron ? ${xe(vn.edge)} : ${xe(mn.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${xe(Pt.slot)} : ${xe(Pt.crossing)}),
              w.y + (apron ? ${xe(vn.crossPhase)} : ${xe(mn.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${xe(Pt.slot)}) < ${xe(Pt.slotHalfBand)}
      || abs(w.x-${xe(Pt.crossing)}) < ${xe(Pt.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:w1,ramp:ba,porch:x1}=Ve,ya=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${xe(w1.phase)},0.);
  vec2 landing = (p + vec2(${xe(m1.along)},${xe(m1.across)}))
                  * (${xe(w1.pitch)}/${xe(ba.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${xe(x1.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${xe(x1.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,Ma=`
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
`,T0=rt(Pt.axis.origin,Pt.axis.along),Yt=(e,o)=>$e(T0,e,o),Mt=(e,o)=>oe(T0,e,o),is=30,Sa=rt(_t.foot,[_t.toward[0]-_t.foot[0],_t.toward[1]-_t.foot[1]]),t1=e=>oe(Sa,is,-e),nn=Yt(...t1(0))[0],O0=[[2,.85],[6.4,.95],[Pt.slot,.57],[Pt.crossing,.57],[nn,.6]];function U0(e){for(let o=1;o<O0.length;o++){const[t,s]=O0[o-1],[n,r]=O0[o];if(e<=n)return s+(r-s)*Math.max(0,(e-t)/(n-t))}return .6}function ka(e,o){const[t,s]=Yt(e,o);return t>=2&&t<nn&&Math.abs(s)<1.15?U0(t):void 0}function za(e,o){const[t,s]=Yt(e,o);return t>=2.2&&t<nn+.35&&Math.abs(s)<(t<=11.45?.78:.69)}function In(e,o){const[t,s]=Yt(e,o);return t<25.6&&Math.abs(s)<2.3}function Pa(e,o){const[t,s]=Yt(e,o);return t>14&&t<25.7&&s>0&&s<2.25}function Da(e,o){const[t,s]=Yt(e,o);return s>0&&s<1.25&&(Math.abs(t-17.48)<.93&&s>.67||Math.abs(t-22.83)<.86&&s>.54)}function Ho(e){const o=e.map(t=>t.length);return()=>e.forEach((t,s)=>{t.length=o[s]})}const v0={x:-170.47,z:63.99,turn:-45,soil:.6},vo=93.6,ro=vo-on.end,Le=-.27,io=-on.across[0],z0=on.risers.map(e=>vo-e),V0=71.7,sn=123;function j0(e,o){return o<io?Le*z0.filter(t=>e>t).length/z0.length:Le*bo((e-ro)/on.end,0,1)}function Ta(e,o){const[t,s]=Yt(e,o);if(t>=V0&&t<=sn&&Math.abs(s)<=.95)return j0(t,s);if(t>=94.6&&t<=96.6&&s>=-2&&s<-.95)return Le}function Ea(e,o){const[t,s]=Yt(e,o);return t>=64&&t<sn-.35&&Math.abs(s)<(t<71.7?.56:.61)||t>=94.85&&t<=96.35&&s>-1.76&&s<0}function gn(e,o){const[t,s]=Mt(e,o);return{x:t,z:s}}const Ca=[[26,-.45,1.5],[29.7,-.45,1.5]],h0=rt(H0.center,H0.forward),n0=(e,o)=>oe(h0,e,o),cs=(e,o)=>$e(h0,e,o),{beds:Aa,openings:Ga,doorway:wn,paving:_n}=Ws,Fn=[..._n.sections,...Ca],Y0=Fn.slice(1).flatMap(([e,o,t],s)=>{const[n,r,a]=Fn[s];return n<e?[{a:n,b:e,l:r,r:o,t:a,s:t}]:[]});function b1(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[t,s]=cs(e,o),n=.23;if(t<-7.6||t>Fn.at(-1)[0]-n)return!1;if(t<.35)return Math.abs(s)<H0.opening/2-n;const r=Y0.find(u=>t<=u.b),a=(t-r.a)/(r.b-r.a);return s>r.l+(r.r-r.l)*a+n&&s<r.t+(r.s-r.t)*a-n}const ls=Ga.map(e=>{const[o,t]=e.facade,s=t[0]-o[0],n=t[1]-o[1],r=rt(o,[s,n]);return{...e,frame:r,mid:Math.hypot(s,n)*e.at}}),ht=rt([...Ve.origin],[...Ve.along]),ct=Ve.end,co=[0,10,18,20.78,22.212226,23.61,29.5,ct],Et=e=>-.88552083*Math.max(0,(e-29.5)/(ct-29.5)),Kt=(e,o=0)=>oe(ht,e,o+Et(e)),xn=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(Ve.gate-Ve.ramp.end)/13.2];function Ke(e){const o=Math.max(1,co.findIndex(t=>t>=e));return xn[o-1]+(xn[o]-xn[o-1])*(e-co[o-1])/(co[o]-co[o-1])}function an(e,o){const[t,s]=$e(ht,e,o);return[t,s-Et(t)]}function Ra(e,o){const[t,s]=an(e,o);if(Math.abs(t-22.212226)<.77&&s>=-2.1&&s<-1)return .6;if(t>=-1e-7&&t<=ct&&Math.abs(s)<=1)return Ke(t)}function qa(e,o){const[t,s]=an(e,o);if(!(t<-.5||t>ct||Math.abs(s)>1.5))return Math.abs(t-22.212226)<.77&&s<-.74?!0:t>=-1e-7&&Math.abs(s)<(t>ct-.45?.61:.77)}const Ia=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,t,s])=>[[e,t],[o,t],[o,s],[e,s]].map(([n,r])=>oe(ht,n,r)));function _a(e,o){const[t,s]=$e(ht,e,o);return t>11&&t<34.6&&s>-4.2&&s<5.4}const Fa=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,t,s,n])=>{const[r,a]=Kt(Number(o));return{id:"W2-"+e,label:String(n),photo:"IMG_"+e,x:r,z:a,yaw:Number(t),pitch:Number(s),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),La=[{s:11.45,c:-2.34,y:2.29,nx:-ht.ax,nz:-ht.az},{s:26.68,c:1.04,y:2.03,nx:-ht.cx,nz:-ht.cz}].map(({s:e,c:o,y:t,nx:s,nz:n})=>{const[r,a]=oe(ht,e,o);return{x:r,y:t,z:a,nx:s,nz:n,w:.69,text:"CALLE EVA"}}),lo={x0:-186,x1:-117,z0:10,z1:126},ja={x0:-250,x1:-100,z0:-20,z1:140},Wa=36.4552,Na=-5.05,[Ua,Va]=n0(-1.45,0),[Ba,$a]=n0(12,.14),Ln=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...Fa,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...gn(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...gn(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...gn(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:Ua,z:Va,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:Ba,z:$a,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function Ha(e){if(!e)return null;const o=e.toUpperCase();return Ln.find(t=>t.id===o)??null}const E0={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},Do={grain:.019,halo:.032,fringe:0,distort:.103},y1={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function Oa(){const e=new URLSearchParams(location.search),o=e.get("q"),t=e.get("t"),s=n=>{const r=e.get(n);return r?Number(r):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in E0?o:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:s("w"),h:s("h"),debug:e.get("debug")}}const oo=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function To(){const e=new Vs(new Uint16Array(4),1,1,1);return e.format=Zn,e.type=en,e.needsUpdate=!0,e}const Pe={uTime:{value:0},uSunDir:{value:new K(0,1,0)},uSunColor:{value:new ze(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new ze(.8,.6,.4)},uSkyZenith:{value:new ze(.1,.2,.4)},uSkyMid:{value:new ze(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new ze(1,.5,.2)},uSkyGround:{value:new ze(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:To()},uProbeB:{value:To()},uProbeC:{value:To()},uProbeD:{value:To()},uProbeOrigin:{value:new K(0,0,0)},uProbeSize:{value:new K(1,1,1)},uProbeOn:{value:0},uPcss:{value:new yt(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new yt(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new yt(0,0,-100,1))},uGroundBounce:{value:new ze(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new yt(0,0,0,0))},uSkyWarm:{value:0}},o1=new Ot;o1.setAttribute("position",new ot([-1,-1,0,3,-1,0,-1,3,0],3));o1.setAttribute("uv",new ot([0,0,2,0,0,2],2));const Ya="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",yo=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,Xa=new Bs(-1,1,1,-1,0,1),us=new Jn,n1=new je(o1,void 0);n1.frustumCulled=!1;us.add(n1);function $t(e,o,t={}){return new Qn({vertexShader:Ya,fragmentShader:e,uniforms:o,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Ht(e,o,t){n1.material=o,e.setRenderTarget(t),e.render(us,Xa)}function Zt(e,o,t={}){return new Z1(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:en,format:Zn,minFilter:xo,magFilter:xo,depthBuffer:!1,generateMipmaps:!1,...t})}const Ka=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${yo}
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
}`,Za=`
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
}`;class Ja{constructor(o,t){te(this,"rt");te(this,"tmp");te(this,"gtao");te(this,"blur");te(this,"frame",0);this.rt=Zt(o,t,{type:Rn}),this.tmp=Zt(o,t,{type:Rn}),this.gtao=$t(Ka,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Ut},uProj:{value:new Ut},uRes:{value:new ut(o,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=$t(Za,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new ut(1/o,1/t)},uProjInv:{value:new Ut}})}resize(o,t){this.rt.setSize(o,t),this.tmp.setSize(o,t),this.gtao.uniforms.uRes.value.set(o,t),this.blur.uniforms.uTexel.value.set(1/o,1/t)}render(o,t,s,n){const r=this.gtao.uniforms;r.tDepth.value=s,r.tG.value=n,r.uProjInv.value.copy(t.projectionMatrixInverse),r.uProj.value.copy(t.projectionMatrix),r.uFrame.value=this.frame++%16,Ht(o,this.gtao,this.tmp);const a=this.blur.uniforms;a.tAO.value=this.tmp.texture,a.tDepth.value=s,a.uProjInv.value.copy(t.projectionMatrixInverse),Ht(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const Qa=`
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
}`,er=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class tr{constructor(o,t){te(this,"down",[]);te(this,"up",[]);te(this,"downMat");te(this,"upMat");te(this,"levels",5);this.downMat=$t(Qa,{tSrc:{value:null},uTexel:{value:new ut},uClamp:{value:40}}),this.upMat=$t(er,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new ut},uMix:{value:.9}}),this.build(o,t)}build(o,t){for(const s of[...this.down,...this.up])s.dispose();this.down=[],this.up=[];for(let s=0;s<this.levels;s++){const n=Math.pow(2,s+1);this.down.push(Zt(o/n,t/n)),this.up.push(Zt(o/n,t/n))}}resize(o,t){this.build(o,t)}get output(){return this.up[0].texture}render(o,t,s,n){let r=t,a=s,u=n;for(let f=0;f<this.levels;f++)this.downMat.uniforms.tSrc.value=r,this.downMat.uniforms.uTexel.value.set(1/a,1/u),Ht(o,this.downMat,this.down[f]),r=this.down[f].texture,a=this.down[f].width,u=this.down[f].height;let d=this.down[this.levels-1].texture,l=this.down[this.levels-1].width,i=this.down[this.levels-1].height;for(let f=this.levels-1;f>=0;f--)this.upMat.uniforms.tLow.value=d,this.upMat.uniforms.tHigh.value=this.down[f].texture,this.upMat.uniforms.uTexel.value.set(1/l,1/i),this.upMat.uniforms.uMix.value=f===this.levels-1?0:.85,Ht(o,this.upMat,this.up[f]),d=this.up[f].texture,l=this.up[f].width,i=this.up[f].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const or=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${yo}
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
}`,nr=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${yo}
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
}`,sr=`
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
}`;class ar{constructor(o,t){te(this,"merged");te(this,"ldr");te(this,"fxaa");te(this,"merge");te(this,"comp");this.merged=Zt(o,t,{generateMipmaps:!0,minFilter:$s}),this.ldr=Zt(o,t,{type:Rn}),this.fxaa=$t(sr,{tSrc:{value:null},uRes:{value:new ut(o,t)}}),this.merge=$t(or,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new ut(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new yt(0,0,0,0)},uGRes:{value:new ut(o,t)}}),this.comp=$t(nr,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new ut(o,t)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:Do.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:Do.halo},uFringe:{value:Do.fringe},uDistort:{value:Do.distort},uAutoExp:{value:1},uSunUV:{value:new K},uSunCol:{value:new ze},uFlare:{value:1},uGlare:{value:new K},uWarm:Pe.uSkyWarm})}resize(o,t){this.merged.setSize(o,t),this.ldr.setSize(o,t),this.comp.uniforms.uRes.value.set(o,t),this.fxaa.uniforms.uRes.value.set(o,t),this.merge.uniforms.uGRes.value.set(o,t)}setHaze(o,t,s,n){this.merge.uniforms.uHazeCol.value.set(o,t,s,n)}mergeInputs(o,t,s,n,r,a,u,d,l){const i=this.merge.uniforms;i.tDepth.value=u??null,d&&(i.uNear.value=d.near,i.uFar.value=d.far),l&&i.uShaftRes.value.copy(l),i.tColor.value=t,i.tG.value=s,i.tAO.value=n,i.tShaft.value=r,i.tSSR.value=a,i.uAO.value=n?1:0,i.uShaft.value=r?1:0,i.uSSR.value=a?1:0,Ht(o,this.merge,this.merged)}finish(o,t,s,n,r){const a=this.comp.uniforms;a.uSunUV.value.copy(r.sunUV),a.uSunCol.value.copy(r.sunCol),a.uFlare.value=r.flare,r.glare?a.uGlare.value.copy(r.glare):a.uGlare.value.set(0,0,0),a.tHdr.value=t,a.tBloom.value=s,a.tExp.value=n,a.tG.value=r.gbuf,a.uEV.value=r.ev,a.uBodycam.value=r.bodycam,a.uSharp.value=r.sharp,a.uGrain.value=r.grain,a.uTime.value=r.time,a.uTone.value=r.tone,a.uAutoExp.value=r.auto?1:0,Ht(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Ht(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const rr=`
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
}`;class ir{constructor(){te(this,"a",Zt(1,1));te(this,"b",Zt(1,1));te(this,"mat");te(this,"first",1);this.mat=$t(rr,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new ut(1,1)}})}get texture(){return this.a.texture}render(o,t,s,n,r,a){const u=this.mat.uniforms;u.tColor.value=t,u.tG.value=a,u.tPrev.value=this.a.texture,u.uDt.value=Math.min(r,.1),u.uFirst.value=this.first,u.uSize.value.set(s,n),this.first=0,Ht(o,this.mat,this.b);const d=this.a;this.a=this.b,this.b=d}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const nt={segments:24,rectangles:8,mats:4,air:4};function X0(e,o,t){if(o>t)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${t}`)}function R0(e){return{value:Array.from({length:e},()=>new yt(0,0,0,0))}}function Eo(e,o){const t=new Map;for(const s of e){if(!s.id||t.has(s.id))throw Error(`Invalid or duplicate ${o} ID: ${s.id}`);t.set(s.id,s)}return t}function cr(e){const o=Eo(e,"section"),t=new Map;let s=0,n=0,r=0;for(const g of o.values()){t.set(g.id,Eo(g.lanes,g.id+" lane")),Eo(g.rectangles,g.id+" rectangle"),Eo(g.mats,g.id+" mat");for(const m of g.lanes){if(m.pts.length<2)throw Error(`Empty lane ${g.id}/${m.id}`);s+=m.pts.length-1}n+=g.rectangles.length,r+=g.mats.length}X0("lane segments",s,nt.segments),X0("rectangles",n,nt.rectangles),X0("mats",r,nt.mats);const a=R0(nt.segments),u=R0(nt.segments),d=R0(nt.rectangles),l=R0(nt.rectangles),i=R0(nt.rectangles),f=R0(nt.mats),c={value:new yt(0,0,0,0)};let v=0,h=0,p=0;for(const g of o.values()){const m=t.get(g.id);for(const x of[...m.keys()].sort()){const M=m.get(x);let S=0;for(let D=1;D<M.pts.length;D++){const[z,b]=M.pts[D-1],[T,C]=M.pts[D],ee=Math.hypot(T-z,C-b);if(!(ee>0&&Number.isFinite(ee)&&M.hw>0))throw Error(`Invalid segment ${g.id}/${x}/${D-1}`);a.value[v].set(z,b,T,C),u.value[v++].set(M.hw,M.front,S,M.kind),S+=ee}}for(const x of g.rectangles)d.value[h].set(x.f.ox,x.f.oz,x.f.ax,x.f.az),l.value[h].set(x.a0,x.a1,x.c0,x.c1),i.value[h++].set(x.kind,x.y,0,0);for(const x of g.mats)f.value[p].set(x.x,x.z,x.along,x.angle),c.value.setComponent(p++,x.across)}function w(g,m,x){var S,D;const M=(D=(S=t.get(g))==null?void 0:S.get(m))==null?void 0:D.pts;if(!(M!=null&&M[x])||!M[x+1])throw Error(`Missing paving axis ${g}/${m}/${x}`);return{value:new yt(...M[x],...M[x+1])}}return{segment:w,uniforms:{uLaneA:a,uLaneB:u,uRectA:d,uRectB:l,uRectC:i,uMatA:f,uMatAcross:c}}}const lr=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${nt.air}]; uniform vec4 uAirB[${nt.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${yo}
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
  for (int i = 0; i < ${nt.air}; i++) {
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
  for (int i = 0; i < ${nt.air}; i++) {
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
}`;class ur{constructor(o,t,s,n){te(this,"rt");te(this,"mat");te(this,"frame",0);te(this,"invVP",new Ut);X0("shaft air boxes",n.length,nt.air),this.rt=Zt(o,t);const r=Array.from({length:nt.air},()=>new yt),a=Array.from({length:nt.air},()=>new yt);n.forEach((u,d)=>{r[d].set(u.cx,u.cz,u.halfLen,u.halfWidth),a[d].set(u.ax,u.az,u.density,u.height)}),this.mat=$t(lr,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Ut},uCam:{value:new K},uSunDir:{value:new K},uSunColor:{value:new ze},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:r},uAirB:{value:a}},{STEPS:String(s)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,t){this.rt.setSize(o,t)}render(o,t,s,n,r,a){const u=n.shadow.map;if(!u)return!1;const d=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),d.tDepth.value=s,d.tShadow.value=u.texture,d.uShadowMat.value.copy(n.shadow.matrix),d.uCam.value.copy(t.position),d.uSunDir.value.copy(n.position).sub(n.target.position).normalize(),d.uSunColor.value.copy(r),d.uFrame.value=this.frame++%32,d.uTime.value=performance.now()/1e3,d.uNear.value=t.near,d.uFar.value=t.far,d.uGain.value=a,d.uBias.value=Math.abs(n.shadow.bias)*1.5+2e-4,Ht(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const fr=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${yo}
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
}`;class hr{constructor(o,t,s){te(this,"rt");te(this,"mat");te(this,"frame",0);this.rt=Zt(o,t),this.mat=$t(fr,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Ut},uProjInv:{value:new Ut},uFrame:{value:0}},{SSR_STEPS:String(s)})}resize(o,t){this.rt.setSize(o,t)}render(o,t,s,n,r){const a=this.mat.uniforms;a.tColor.value=s,a.tDepth.value=n,a.tG.value=r,a.uProj.value.copy(t.projectionMatrix),a.uProjInv.value.copy(t.projectionMatrixInverse),a.uFrame.value=this.frame++%16,Ht(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const dr=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class pr{constructor(o,t){te(this,"renderer");te(this,"sceneRT");te(this,"width",2);te(this,"height",2);te(this,"preset",E0.balanced);te(this,"caps");te(this,"ao",null);te(this,"shafts",null);te(this,"ssr",null);te(this,"bloom");te(this,"exposure",new ir);te(this,"comp");te(this,"debugMat",$t(dr,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));te(this,"airs",[]);te(this,"sun",null);te(this,"sunColor",new ze(1,1,1));te(this,"shaftGain",1);te(this,"flare",1);te(this,"glareWorld",null);te(this,"glareAmt",0);te(this,"glareV",new K);te(this,"hazeDensity",.03);te(this,"hazeScale",1.1);te(this,"preRender",[]);te(this,"debug",null);te(this,"fixedExposure",null);te(this,"viewEV",0);te(this,"sunUV",new K);te(this,"sunTmp",new K);te(this,"camera",null);te(this,"shaftResV",new ut(1,1));this.settings=t;const s=new Hs({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=s,s.toneMapping=Os,s.outputColorSpace=Ys,s.shadowMap.enabled=!0,s.shadowMap.type=Xs,s.shadowMap.autoUpdate=!1,s.autoClear=!0,s.setClearColor(0,1);const n=s.getContext(),r=typeof WebGL2RenderingContext<"u"&&n instanceof WebGL2RenderingContext;this.caps={webgl2:r,halfFloat:!!n.getExtension("EXT_color_buffer_half_float")||!!n.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:r?n.getParameter(n.MAX_SAMPLES):0}}setMergeHaze(){const o=Pe.uSkyWarm.value,t=this.hazeScale;this.comp.setHaze(this.sunColor.r*t,this.sunColor.g*t*.8,this.sunColor.b*t*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,t,s,n=1){let r=o*s,a=t*s;const u=this.preset.maxPixels,d=Math.min(1,Math.sqrt(u/(r*a)))*n;r=Math.max(2,Math.round(r*d)),a=Math.max(2,Math.round(a*d)),!(r===this.width&&a===this.height&&this.sceneRT)&&(this.width=r,this.height=a,this.renderer.setPixelRatio(1),this.renderer.setSize(r,a,!1),this.build())}build(){var l,i,f,c;const o=this.width,t=this.height,s=this.preset,n=Math.min(s.msaa,this.caps.maxSamples);this.caps.msaa=n,(l=this.sceneRT)==null||l.dispose();const r=new Ks(o,t);r.type=Zs,this.sceneRT=new Z1(o,t,{type:en,format:Zn,count:2,samples:n,minFilter:xo,magFilter:xo,depthBuffer:!0,depthTexture:r,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const a=v=>[Math.max(2,Math.round(o*v)),Math.max(2,Math.round(t*v))];if((i=this.ao)==null||i.dispose(),this.ao=null,s.gtao!=="off"){const[v,h]=a(s.gtao==="half"?.5:1);this.ao=new Ja(v,h)}(f=this.shafts)==null||f.dispose();const[u,d]=a(s.rayScale);if(this.shafts=new ur(u,d,s.steps,this.airs),(c=this.ssr)==null||c.dispose(),this.ssr=null,s.ssr!=="off"){const[v,h]=a(s.ssr==="half"?.5:1);this.ssr=new hr(v,h,s.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,t):this.bloom=new tr(o,t),this.comp?this.comp.resize(o,t):this.comp=new ar(o,t),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,t,s){const n=this.renderer,r=this.settings();for(const c of this.preRender)c(n,o,t);this.camera=t,Pe.uExpTex.value=this.exposure.texture,n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,t);const a=this.sceneRT.depthTexture,u=this.sceneRT.textures[0],d=this.sceneRT.textures[1];let l=null;this.ao&&r.ao&&(this.ao.render(n,t,a,d),l=this.ao.rt.texture);let i=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(n,t,a,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let f=null;this.ssr&&r.reflections&&(this.ssr.render(n,t,u,a,d),f=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,u,d,l,i,f,a,t,this.shaftRes()),this.finishFrom(this.comp.merged.texture,s,r),n.setRenderTarget(null)}finishFrom(o,t,s){const n=this.renderer;if(this.bloom.render(n,o,this.width,this.height),this.exposure.render(n,this.comp.merged.texture,this.width,this.height,t.dt,this.sceneRT.textures[1]),this.debug){const r=this.debugMat.uniforms;let a=o;r.uMode.value=0,this.debug==="ao"&&this.ao?(a=this.ao.rt.texture,r.uMode.value=0):this.debug==="shafts"&&this.shafts?(a=this.shafts.rt.texture,r.uMode.value=2,r.uScale.value=1):this.debug==="g"?(a=this.sceneRT.textures[1],r.uMode.value=2,r.uScale.value=1):this.debug==="depth"?(a=this.sceneRT.depthTexture,r.uMode.value=1):this.debug==="ssr"&&this.ssr?(a=this.ssr.rt.texture,r.uMode.value=2):this.debug==="bloom"?(a=this.bloom.output,r.uMode.value=2,r.uScale.value=1):this.debug==="hdr"&&(a=this.sceneRT.textures[0],r.uMode.value=2,r.uScale.value=.3),r.tSrc.value=a,Ht(n,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const r=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),a=r.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new K(0,0,-1).applyQuaternion(this.camera.quaternion).dot(r)>0&&Math.abs(a.x)<.98&&Math.abs(a.y)<.98&&this.sunUV.set(a.x*.5+.5,a.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const r=this.glareWorld.clone().project(this.camera),a=this.glareWorld.clone().sub(this.camera.position),u=new K(0,0,-1).applyQuaternion(this.camera.quaternion);a.dot(u)>0&&Math.abs(r.x)<.95&&Math.abs(r.y)<.95&&this.glareV.set(r.x*.5+.5,r.y*.5+.5,this.glareAmt)}this.comp.finish(n,o,this.bloom.output,this.exposure.texture,{glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:s.exposure+this.viewEV,bodycam:s.bodycam,sharp:s.sharpness,grain:s.grain?.019:0,time:t.time,tone:s.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,t){const s=this.renderer,n=this.settings();for(const f of this.preRender)f(s,o,t);s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,t);const r=this.sceneRT.depthTexture,a=this.sceneRT.textures[0],u=this.sceneRT.textures[1];let d=null;this.ao&&n.ao&&(this.ao.render(s,t,r,u),d=this.ao.rt.texture);let l=null;this.shafts&&n.shafts&&this.sun&&this.shafts.render(s,t,r,this.sun,this.sunColor,this.shaftGain)&&(l=this.shafts.rt.texture);let i=null;return this.ssr&&n.reflections&&(this.ssr.render(s,t,a,r,u),i=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,a,u,d,l,i,r,t,this.shaftRes()),this.comp.merged.texture}}const Xt=Math.PI/180;function vr(e,o,t){const n=e.getTime()/864e5+24405875e-1-2451545,r=(280.46+.9856474*n)%360,a=(357.528+.9856003*n)%360*Xt,u=(r+1.915*Math.sin(a)+.02*Math.sin(2*a))*Xt,d=(23.439-4e-7*n)*Xt,l=Math.asin(Math.sin(d)*Math.sin(u)),i=Math.atan2(Math.cos(d)*Math.sin(u),Math.cos(u)),c=((280.46061837+360.98564736629*n)%360+t)*Xt-i,v=o*Xt,h=Math.sin(v)*Math.sin(l)+Math.cos(v)*Math.cos(l)*Math.cos(c),p=Math.asin(h),w=Math.atan2(Math.sin(c),Math.cos(c)*Math.sin(v)-Math.tan(l)*Math.cos(v))+Math.PI;return{elevation:p/Xt,azimuth:(w/Xt%360+360)%360}}function mr(e){const o=e.elevation*Xt,t=e.azimuth*Xt;return[Math.sin(t)*Math.cos(o),Math.sin(o),-Math.cos(t)*Math.cos(o)]}function gr(e){const o=Math.max(e,1.5),t=1/(Math.sin(o*Xt)+.15*Math.pow(o+3.885,-1.253)),n=[.115,.17,.27].map(a=>Math.exp(-a*t)),r=Math.max(...n);return[n[0]/r,n[1]/r,n[2]/r]}const wr={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},B0={el:NaN,az:NaN},m0={el:NaN,az:NaN};function M1(e){const o=wr[e],t=vr(new Date(o.when),Wa,Na);o.el!==void 0&&o.az!==void 0&&(t.elevation=o.el,t.azimuth=o.az),e==="golden"&&Number.isFinite(m0.el)&&Number.isFinite(m0.az)&&(t.elevation=m0.el,t.azimuth=m0.az),Number.isFinite(B0.el)&&(t.elevation=B0.el),Number.isFinite(B0.az)&&(t.azimuth=B0.az);const s=mr(t),n=new K(s[0],s[1],s[2]).normalize(),r=gr(e==="golden"?Math.min(t.elevation,Pe.uSkyWarm.value>0?5.5:8.5):t.elevation),a=new ze(r[0],r[1],r[2]);return Pe.uSunDir.value.copy(n),Pe.uSunColor.value.copy(a),Pe.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),Pe.uSkyHorizon.value.setRGB(...o.horizon),Pe.uSkyMid.value.setRGB(...o.mid),Pe.uSkyZenith.value.setRGB(...o.zenith),Pe.uSkyGlow.value.setRGB(...o.glow),Pe.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:t,dir:n,colour:a}}const xr=`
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
}`,br=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,S1=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${xr}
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
}`;function k1(e,o){const t={};e?t.MRT="1":t.ENVCOOL="1",o&&(t.DISC="1",t.MOUNTAINS="1");const s=e?S1:S1.replace("layout(location = 1) out highp vec4 gNormal;","");return new Qn({vertexShader:br,fragmentShader:s,defines:t,uniforms:{uSunDir:Pe.uSunDir,uSunColor:Pe.uSunColor,uSkyHorizon:Pe.uSkyHorizon,uSkyMid:Pe.uSkyMid,uSkyGain:e?Pe.uSkyGain:{value:1},uExpTex:Pe.uExpTex,uSkyZenith:Pe.uSkyZenith,uSkyGlow:Pe.uSkyGlow,uSkyGround:Pe.uSkyGround,uSkyWarm:Pe.uSkyWarm,uDisc:{value:60}},side:ta,depthWrite:!1,depthTest:!1,toneMapped:!1})}class yr{constructor(o){te(this,"dome");te(this,"cubeRT");te(this,"cubeCam");te(this,"capScene",new Jn);te(this,"pmrem");te(this,"envRT",null);this.renderer=o;const t=new $o(1,3);this.dome=new je(t,k1(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const s=new je(t,k1(!1,!1));s.frustumCulled=!1,this.capScene.add(s),this.cubeRT=new Js(128,{type:en,generateMipmaps:!1}),this.cubeCam=new Qs(.1,10,this.cubeRT),this.pmrem=new ea(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,o.environment=t.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class _e{constructor(){te(this,"pos",[]);te(this,"nor",[]);te(this,"uv",[]);te(this,"idx",[]);te(this,"seeds",[]);te(this,"seed",0);te(this,"extra",{});te(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,t){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*t).fill(0),this.extraSize[o]=t)}vertex(o,t,s,n,r){const a=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(s,n),this.seeds.push(this.seed);for(const u of Object.keys(this.extra)){const d=this.extraSize[u],l=r&&r[u]?r[u]:new Array(d).fill(0);for(let i=0;i<d;i++)this.extra[u].push(l[i])}return a}tri(o,t,s){this.idx.push(o,t,s)}quad(o,t,s,n,r=0,a=0,u){const d=z1(o,t,n),l=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),i=Math.hypot(n[0]-o[0],n[1]-o[1],n[2]-o[2]),f=this.vertex(o,d,r,a,u),c=this.vertex(t,d,r+l,a,u),v=this.vertex(s,d,r+l,a+i,u),h=this.vertex(n,d,r,a+i,u);this.tri(f,c,v),this.tri(f,v,h)}quadUV(o,t,s,n,r,a,u,d){const l=z1(o,t,n),i=this.vertex(o,l,r[0],r[1]),f=this.vertex(t,l,a[0],a[1]),c=this.vertex(s,l,u[0],u[1]),v=this.vertex(n,l,d[0],d[1]);this.tri(i,f,c),this.tri(i,c,v)}box(o,t,s,n,r,a){this.quad([o,t,a],[n,t,a],[n,r,a],[o,r,a],o,t),this.quad([n,t,s],[o,t,s],[o,r,s],[n,r,s],-n,t),this.quad([n,t,a],[n,t,s],[n,r,s],[n,r,a],a,t),this.quad([o,t,s],[o,t,a],[o,r,a],[o,r,s],-s,t),this.quad([o,r,a],[n,r,a],[n,r,s],[o,r,s],o,-a),this.quad([o,t,s],[n,t,s],[n,t,a],[o,t,a],o,s)}obox(o,t,s,n,r,a,u,d){const l=-n,i=s,f=r/2,c=a/2,v=(x,M)=>[o+s*x+l*M,t+n*x+i*M],h=v(-f,-c),p=v(f,-c),w=v(f,c),g=v(-f,c),m=(x,M)=>this.quad([x[0],u,x[1]],[M[0],u,M[1]],[M[0],d,M[1]],[x[0],d,x[1]],0,u);m(p,h),m(w,p),m(g,w),m(h,g),this.quad([h[0],d,h[1]],[g[0],d,g[1]],[w[0],d,w[1]],[p[0],d,p[1]],0,0)}horizontal(o,t,s=!0,n,r=[]){const a=[...o];for(const c of r)a.push(...c);const u=o.map(c=>new ut(c[0],c[1])),d=r.map(c=>c.map(v=>new ut(v[0],v[1]))),l=tn.triangulateShape(u,d),i=s?[0,1,0]:[0,-1,0],f=this.vertexCount;for(const c of a){const v=n?n(c[0],c[1]):[c[0],c[1]];this.vertex([c[0],t,c[1]],i,v[0],v[1])}for(const c of l){const v=a[c[0]],h=a[c[1]],p=a[c[2]];(h[0]-v[0])*(p[1]-v[1])-(h[1]-v[1])*(p[0]-v[0])<0===s?this.tri(f+c[0],f+c[1],f+c[2]):this.tri(f+c[0],f+c[2],f+c[1])}}merge(o){const t=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const s of o.idx)this.idx.push(s+t)}build(){const o=new Ot;o.setAttribute("position",new ot(this.pos,3)),o.setAttribute("normal",new ot(this.nor,3)),o.setAttribute("uv",new ot(this.uv,2)),o.setAttribute("aSeed",new ot(this.seeds,1));for(const t of Object.keys(this.extra))o.setAttribute(t,new ot(this.extra[t],this.extraSize[t]));return o.setIndex(this.vertexCount>65535?new J1(this.idx,1):new Q1(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function z1(e,o,t){const s=o[0]-e[0],n=o[1]-e[1],r=o[2]-e[2],a=t[0]-e[0],u=t[1]-e[1],d=t[2]-e[2];let l=n*d-r*u,i=r*a-s*d,f=s*u-n*a;const c=Math.hypot(l,i,f)||1;return l/=c,i/=c,f/=c,[l,i,f]}const Mr=`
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
`,Sr=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,kr=`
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
  iblIrradiance += vec3(18.4,18.6,15.1) * court * (1.0 - smoothstep(3.5,4.5,vPWorld.y));
  // IMG_2520. Warm courtyard bounce on the inside of the west arch.
  // Attenuate into the bays and below the sill. Keep the ceiling in shade.
  float west = along - uCoverB[0].x;
  float spill = smoothstep(-8.6,-0.35,west) * (1.0-smoothstep(0.0,1.8,west));
  float diffuse = 0.45 + 0.55 * max(0.0, dot(nWorld.xz,axis));
  vec3 plaster = vec3(1.0,0.89,0.71) * uBounce * (1.0-0.45*uSkyWarm);
  iblIrradiance += plaster * spill * inside * occ * diffuse * (10.0 + 1.8*nWorld.y);
  // Daylight visible through the private grille, fading down the planted path.
  // The rear wall is 8.94 m beyond the arch. Fade just behind it.
  float garden = smoothstep(1.9,4.8,west) * (1.0-smoothstep(8.96,9.15,west));
  garden *= (1.0-smoothstep(1.1,1.65,across)) * (1.0-smoothstep(2.4,3.3,vPWorld.y));
  // The exposed upper wall receives more sky than the planted edge.
  float skyBand = smoothstep(.5,2.6,vPWorld.y);
  float gardenFill = mix(6.,22.,skyBand) * (1.-.38*smoothstep(.44,1.3,across));
  iblIrradiance += plaster * garden * gardenFill;
  float crownLight = smoothstep(2.4,3.6,vPWorld.y) * (1.-smoothstep(3.6,4.0,vPWorld.y));
  iblIrradiance += vec3(12.,14.,8.) * court * crownLight * (1.-.5*uSkyWarm);
  // Return daylight on the east wall and threshold (IMG_2203). Reduce
  // irradiance deep in the reveals and close to the raised door sills.
  float east = along + uCoverB[0].x;
  float opening = smoothstep(-3.85,-3.42,east)*(1.0-smoothstep(0.25,2.6,east));
  opening *= (1.0-smoothstep(1.65,2.5,across))*(1.0-smoothstep(2.5,3.45,vPWorld.y));
  float sill = smoothstep(1.45,1.64,across)*(1.-smoothstep(.47,.58,vPWorld.y));
  float fill = 1.0 - 0.7*smoothstep(1.64,2.4,across);
  iblIrradiance += plaster * (10.0*opening + 4.8*inside*occ*fill) * (1.-.8*sill);
  iblIrradiance *= 1.-.42*sill*inside;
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
`;function Ue(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},t=e.physical?new oa({...o,clearcoat:1}):new na(o);return t.shadowSide=Jt,t.onBeforeCompile=s=>{if(s.uniforms.uTime=Pe.uTime,s.uniforms.uWind=Pe.uWind,s.uniforms.uSunDir=Pe.uSunDir,s.uniforms.uSunColor=Pe.uSunColor,s.uniforms.uBounce=Pe.uBounce,s.uniforms.uProbeOn=Pe.uProbeOn,s.uniforms.uProbeA=Pe.uProbeA,s.uniforms.uProbeB=Pe.uProbeB,s.uniforms.uProbeC=Pe.uProbeC,s.uniforms.uProbeD=Pe.uProbeD,s.uniforms.uProbeOrigin=Pe.uProbeOrigin,s.uniforms.uProbeSize=Pe.uProbeSize,s.uniforms.uPcss=Pe.uPcss,s.uniforms.uFlash=Pe.uFlash,s.uniforms.uCoverA=Pe.uCoverA,s.uniforms.uCoverB=Pe.uCoverB,s.uniforms.uGroundBounce=Pe.uGroundBounce,s.uniforms.uSkyWarm=Pe.uSkyWarm,e.uniforms)for(const r of Object.keys(e.uniforms))s.uniforms[r]=e.uniforms[r];s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${Sr}
${e.vertexPars??""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${e.vertexBegin??"vPSway = 0.0;"}`).replace("#include <project_vertex>",`#include <project_vertex>
 { vec4 pw = vec4(transformed, 1.0); vec3 pn = objectNormal;
   #ifdef USE_INSTANCING
     pw = instanceMatrix * pw; pn = mat3(instanceMatrix) * pn;
   #endif
   vPWorld = (modelMatrix * pw).xyz; vPNormal = normalize(mat3(modelMatrix) * pn); }
 vPUv = uv; vPSeed = aSeed;
 #ifdef USE_INSTANCING
   vPSeed = fract(float(gl_InstanceID) * 0.6180339 + aSeed);
 #endif`);let n=s.fragmentShader;n=n.replace("#include <common>",`#include <common>
${Mr}
${e.surface}`),n=n.replace("#include <map_fragment>",`PS ps = pilotSurface(vPWorld, vPUv, normalize(vPNormal));
       #ifdef USE_MAP
         { vec4 mc = texture2D(map, vMapUv); ps.albedo = mix(ps.albedo, mc.rgb, mc.a); }
       #endif
       diffuseColor.rgb = ps.albedo; diffuseColor.a *= ps.alpha;
       ${e.alphaTest?`if (diffuseColor.a < ${e.alphaTest.toFixed(3)}) discard;`:""}`),n=n.replace("#include <roughnessmap_fragment>","float roughnessFactor = ps.rough;"),n=n.replace("#include <metalnessmap_fragment>","float metalnessFactor = ps.metal;"),n=n.replace("#include <normal_fragment_maps>","normal = pilotBump( normal, ps.height, ps.bump );"),n=n.replace("#include <emissivemap_fragment>","totalEmissiveRadiance += ps.emissive;"),n=n.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      { vec3 dn = dFdx(normal); vec3 dm = dFdy(normal); float var = 0.25 * (dot(dn, dn) + dot(dm, dm));
        material.roughness = clamp(sqrt(material.roughness * material.roughness + min(2.0 * var, 0.18)), 0.04, 1.0); }
      #ifdef USE_CLEARCOAT
        { vec3 dn2 = dFdx(normal); vec3 dm2 = dFdy(normal); float var2 = 0.25 * (dot(dn2, dn2) + dot(dm2, dm2));
          float nv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
          float cr = ps.ccRough + 0.08 * pow(1.0 - nv, 4.0);
          material.clearcoat = ps.clear; material.clearcoatRoughness = clamp(sqrt(cr * cr + min(3.0 * var2, 0.25)), 0.03, 1.0); }
      #endif`),n=n.replace("#include <lights_fragment_maps>",kr),n=n.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${e.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${e.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),n=n.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),s.fragmentShader=n},t.customProgramCacheKey=()=>e.key,t}function Ye(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let t=o;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function y0(e){let o=2166136261;for(let t=0;t<e.length;t++)o^=e.charCodeAt(t),o=Math.imul(o,16777619);return o>>>0}function G(e,o,t){return o+(t-o)*e()}function Se(e,o,t){const[s,n]=Mt(e,o);return new K(s,t,n)}const pt=e=>[e.x,e.y,e.z];function Je(e,o,t,s,n=s,r=6){const a=t.clone().sub(o).normalize(),u=a.clone().cross(Math.abs(a.y)>.9?new K(1,0,0):new K(0,1,0)).normalize(),d=a.clone().cross(u),l=i=>u.clone().multiplyScalar(Math.cos(i*2*Math.PI/r)).addScaledVector(d,Math.sin(i*2*Math.PI/r));for(let i=0;i<r;i++){const f=l(i),c=l(i+1);if(r>=6&&s>=.01)for(const[v,h,p]of[[o,s,-1],[t,n,1]]){const w=pt(a.clone().multiplyScalar(p)),g=e.vertex(pt(v),w,0,0),m=x=>e.vertex(pt(v.clone().addScaledVector(x,h)),w,x.dot(u)*h,x.dot(d)*h);e.tri(g,m(p>0?f:c),m(p>0?c:f))}e.quad(pt(o.clone().addScaledVector(f,s)),pt(o.clone().addScaledVector(c,s)),pt(t.clone().addScaledVector(c,n)),pt(t.clone().addScaledVector(f,n)))}}const i0=(e,o,t)=>new K(o*Math.cos(e),t,o*Math.sin(e));function s1(e,o,t,s){function n(d,l,i){t(d,l,.005,.0015,3);const f=e()*.5;for(let c=0;c<11;c++){const v=c*2.4+l.x*.9,h=c%2===0||o>=.75,p=.06+e()*.085,w=.023+e()*.025,g=.035+e()*.086,m=.045+e()*.075,x=f+.18*e();h&&s(d.clone().lerp(l,c/10),v,p,w,g,m,x)}if(i&&e()<.34)for(let c=0;c<6;c++)s(l,c*1.047,.044,.03,.055+e()*.029,.025,i)}function r(d,l,i,f,c=0){for(let v=0;v<8;v++){const h=v*2.4+l,p=d.clone().add(i0(h,f*.58,i*(.34+e()*.31)));t(d,p,.017,.006,5);for(let w=0;w<5;w++){const g=h+w*.91-1.82,m=p.clone().add(i0(g,f*(.34+e()*.45),i*(.08+e()*.35)));n(p,m,c)}}}function a(d,l,i,f){t(d,l,.026,.017),t(l,i,.018,.009);for(let c=0;c<8;c++){const v=i.clone().lerp(l,e()**2),h=v.clone().add(i0(2.4*c,.19+e()*.24,e()*.45-.12));t(v,h,.009,.004,4);for(let p=0;p<4;p++)n(h,h.clone().add(i0(p*1.57,.12+e()*.15,e()*.43-.22)),f)}}function u(d,l,i){t(d,l,.133,.085,9);for(const f of i)t(l,f,.078,.051,9);for(let f=0;f<13;f++){const c=i[f%i.length],v=c.clone().add(i0(f*2.4,.23+e()*.23,.04+e()*.2)),h=v.clone().add(i0(f*2.4+.38,.39+e()*.64,.11+e()*.84));t(c,v,.042,.03),t(v,h,.03,.013);for(let p=0;p<12;p++){const w=h.clone().add(i0(p*2.4,.52,e()*.83-.31));t(h,w,.014,.004,4);for(let g=0;g<6;g++)n(w,w.clone().add(i0(g,.28,e()*.55-.26)),0)}}}return{climber:a,shrub:r,tree:u}}const P1=new K(0,1,0),Co=(e,o,t)=>new K(o*Math.cos(e),t,o*Math.sin(e));function zr(e,o){const t=new Gt;t.name="W1-planting";let s=Ye(3090);const n=new _e,r=new _e,a=new _e;function u(w,g,m,x,M,S,D,z=2){const b=Co(g+Math.PI/2,1,0),T=Co(g,m,M);n.seed=D;const C=b.clone().multiplyScalar(8e-4);let ee=[w.clone().sub(C),w,w.clone().add(C)];for(let Q=1;Q<=z;Q++){const H=Q/z,re=w.clone().addScaledVector(T,H).addScaledVector(P1,-S*H*H),V=x*(.035+.965*Math.sin(H*Math.PI)**.64),se=re.clone().addScaledVector(P1,-.24*V),ie=[se.clone().addScaledVector(b,-V),re,se.clone().addScaledVector(b,V)];for(let A=0;A<2;A++)n.quadUV(pt(ee[A]),pt(ie[A]),pt(ie[A+1]),pt(ee[A+1]),[A/2,(Q-1)/z],[A/2,H],[(A+1)/2,H],[(A+1)/2,(Q-1)/z]);ee=ie}}const{climber:d,shrub:l,tree:i}=s1(()=>s(),o,(w,g,m,x,M)=>{if(Je(r,w,g,Math.max(m,.007),Math.max(x,.0035),M),M===5&&w.y<.69)for(let S=1;S<=6;S++)u(w.clone().lerp(g,S/7),S*2.4+g.z,.118,.052,.095,.064,.29)},(w,g,m,x,M,S,D)=>{const z=D>.7?.93:w.y>1.55?1.57:1.17;u(w,g,m*z,x*z,M,S*z,D)});for(let w=11.82;w<25.6;w+=.245+s()*.1)l(Se(w,-1.31,.678),w,.59+.19*s(),.22);s=Ye(4094428816);for(const[w,g,m]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const x=Se(w,-1.76,.67);for(let M=-2;M<=2;M++){const S=x.clone().lerp(Se(w+M*.38,-1.68,.69+g),.62),D=Se(w+M*.43,-1.73+s()*.14,.67+g+s()*.37);d(x,S,D,m)}}s=Ye(3092);for(let w=-3;w<=3;w++)d(Se(28.25,-1.76,.68),Se(28.25+w*.18,-1.8,1.46),Se(28.25+w*.41,-1.69,1.87+.17*s()),.91);s=Ye(3685289768);for(const w of[19.13,23.93,24.33]){const g=Se(w,-1.4,1.43+s()*.35);Je(r,Se(w+.09,-1.39,.67),g,.038,.023);for(let m=0;m<23;m++)u(g,m*2.4,.3+s()*.25,.078,.26+s()*.48,.14+m*.04,.735,8)}s=Ye(687629809);const f=Se(7.5,-2.03,2.36);Je(a,Se(7.26,-1.85,1.37),f,.165,.121,9);for(let w=0;w<17;w++){const g=w*2.4,m=f.clone().add(Co(g,.48,.71-w*.056));Je(r,f,m,.026,.015);for(let x=-8;x<=8;x++)u(m,g+x*.123,.69-.003*x*x,.047,.75-w*.044,.25+s()*.31,.33+s()*.29,4)}s=Ye(2770714907);for(let w=6.57;w<8.82;w+=.31)l(Se(w,-1.3,1.38),w,.19,.24,.81);s=Ye(724199201);const c=Se(11.84,-1.65,1.31);Je(a,Se(11.82,-1.54,.684),c,.14,.109,9);for(let w=0;w<19;w++){const g=w*2.4,m=.63+.15*s(),x=.95-.032*w;let M=c;for(let S=1;S<=20;S++){const D=S/20,z=c.clone().add(Co(g,m*D,x*D-.38*D*D));if(Je(r,M,z,.009,.007,3),S>=3)for(const b of[-1,1])u(z,g+b*1.12,.176*Math.sin(D*2.99),.011,.088,.045,.24);M=z}}s=Ye(1164211280);for(const w of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])l(Se(w,-1.53,.68),w,(w<14?1.51:.91)+.39*s(),.35,w<13?.81:.91);s=Ye(3090);for(const w of[12.03,12.57,13.07,13.62,14.07])l(Se(w,-1.43,.68),w,1.39+s()*.38,.29);s=Ye(1925033327);const v=Se(13.43,2.26,2.57);i(Se(13.75,2.33,0),v,[Se(13.04,2.37,3.15),Se(13.79,2.13,2.96),Se(13.39,1.76,3.34)]);const h=Ue({key:"W1-garden",translucency:!0,surface:`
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
}`});h.side=Jt;const p=new je(n.build(),h);p.name="W1-garden",p.castShadow=p.receiveShadow=!0,t.add(p);for(const[w,g,m]of[["W1-bark",r,e.bark],["W1-palmBark",a,e.palmBark]]){const x=new je(g.build(),m);x.name=w,x.castShadow=x.receiveShadow=!0,t.add(x)}return t.userData.dispose=()=>{t.removeFromParent();for(const w of t.children)w instanceof je&&w.geometry.dispose();h.dispose()},t}const Oo=rt(Mt(0,0),[22.77,45.73]),C0=(e,o=0)=>oe(Oo,e,-o);function d0(e,o){const[t,s]=$e(Oo,e,o);return[t,-s]}const p0=e=>.85-.04*bo((e-2)/42,0,1),a0=[1.35,2.8],J0=a0[0]-.38,Yo=e=>{const o=bo((1.56-e)/.56,0,1);return a0[0]-(a0[0]-J0)*o*o},fs=(e,o)=>Ke(e)-.39*bo((o-1)/4.3,0,1);function Pr(e,o){const[t,s]=d0(e,o);if(!(t<-2||t>53||s<-2.4||s>10.5)){if(t>44){const[n,r]=an(e,o);if(n>=Yo(r)&&n<=a0[1]&&r>=1&&r<=5.3)return fs(n,r);if(n<=0&&Math.abs(r)<=1)return p0(t)}if(s<=1.85||Yt(e,o)[0]<=2&&t<2)return p0(t)}}function Dr(e,o){const[t,s]=d0(e,o);if(t<-1.45||t>53||s<-1.83||s>10.5)return!1;if(t<47.75&&s<1.72)return!0;if(t<2){const[a,u]=Yt(e,o);return a<2.35&&Math.abs(u)<.77}if(t<44)return!1;const[n,r]=an(e,o);return n<=.05&&Math.abs(r)<.76||n>Yo(r)+.2&&n<a0[1]-.2&&r>.65&&r<5.05}const e0=.5,M0=Bt.steps.end+.65;function Tr(e,o){const t=[],s=([re,V],se)=>[re,se,V],n=(re,V,se)=>s(oe(e,re,V),se),r=(re,V,se)=>s(oe(o,re,V),se),a=Bt.steps.width/2,u=Bt.steps.risers[0],d=Bt.steps.end,l=W0.planter.ring,i=s(l[5],0),f=s(l[4],0),c=s(l[3],0),v=n(u,-a,0),h=n(d,-a,e0),p=n(M0,-a,e0),w=n(M0,a,e0),g=r(Ne.end,Ne.across[1],e0),m=r(Ne.end,1.05,e0),x=[-139.4,e0,99.8],M=[-141.1,0,99.8],S=n(M0+1.6,-a,0),D=(re,V,se,ie)=>t.push([re,V,se],[re,se,ie]);D(v,h,x,i),t.push([i,x,f],[f,x,c]),t.push([c,x,m]),D(h,p,M,x),t.push([p,S,M],[M,m,x]);const z=s(Kt(ct,-1),Ke(ct)),b=34.18,T=s(Kt(b,-1),Ke(b)),C=s(Kt(b,-1.45),0);t.push([M,z,m],[M,C,z],[z,C,T]),D(c,m,g,r(.62,Ne.across[1],0));const ee=n(d,a,e0),Q=n(M0,1.6,0);D(h,ee,w,p),D(p,w,n(M0+1.6,a,0),S),D(ee,w,Q,n(u,a,0)),t.push([w,Q,n(M0+1.6,a,0)]);const H=t.map(([re,V,se])=>{const ie=V[0]-re[0],A=V[2]-re[2],W=se[0]-re[0],X=se[2]-re[2],he=ie*X-A*W,ye=V[1]-re[1],me=se[1]-re[1],Me=(A*me-ye*X)/he,Re=(ye*W-ie*me)/he,We=Math.hypot(Me,1,Re),Qe=[Me/We,1/We,Re/We];return{a:re,b:V,c:se,dx:ie,dz:A,ex:W,ez:X,det:he,normal:Qe}});return{height(re,V){if(!(re<-146||re>-135||V<87||V>102))for(const{a:se,b:ie,c:A,dx:W,dz:X,ex:he,ez:ye,det:me}of H){const Me=((re-se[0])*ye-(V-se[2])*he)/me,Re=((V-se[2])*W-(re-se[0])*X)/me;if(Me>=-1e-8&&Re>=-1e-8&&Me+Re<=1+1e-8)return(1-Me-Re)*se[1]+Me*ie[1]+Re*A[1]}},draw(re){for(const{a:V,b:se,c:ie,det:A,normal:W}of H){const X=he=>re.vertex(he,W,he[0],he[2]);re.tri(X(V),X(A<0?se:ie),X(A<0?ie:se))}}}}const D1=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],Er=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],Cr=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],Ar=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],hs=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],Gr=Er;function T1(e){const[o,t,s,n]=xa(e);return(r,a,u=0)=>{if(r<o-u||r>s+u||a<t-u||a>n+u)return!1;if(o0(r,a,e))return!0;if(u>0){for(let d=0,l=e.length-1;d<e.length;l=d++)if(as(r,a,...e[l],...e[d])<u)return!0}return!1}}function ds(e){const o=e.water,t=tn.area(o.map(([n,r])=>new ut(n,r)));if(!Number.isFinite(t)||!t||o.some(([n,r],a)=>{const[u,d]=o[(a+1)%o.length],[l,i]=o[(a+2)%o.length];return u===n&&d===r||l===n&&i===r}))throw Error("Invalid water outline: "+e.id);const s=t<0?[...o].reverse():o;return{...e,water:s,wet:T1(s),apron:T1(e.deck)}}const rn=ds({id:"north",centre:[-176.66,20.09],water:Gr,deck:Cr,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),cn=ds({id:"middle",centre:[-128.57,91.95],water:Ar,deck:hs,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),Rr=rn.wet,qr=cn.wet;function jn(e,o){return rn.apron(e,o)||cn.apron(e,o)}function ps(e){function o(s,n){e.beginPath();for(const[r,a]of s)e.lineTo(r,a);e.closePath(),e.fillStyle=n,e.fill()}function t(s,n){e.strokeStyle=n,e.lineWidth=s,e.stroke()}return{draw:o,edge:t}}function Ir(e,{deck:o,water:t}){e.save();const{draw:s,edge:n}=ps(e);s(o,"#00ff00"),n(.08,"rgba(0,255,115,0.29)"),s(t,"#ffff00"),n(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let r=0;r<8;r++)n(.72+r*.03,"#00000e");e.restore()}let bn;const vs=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function ms(){if(bn)return bn;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const t=1024/24,{draw:s,edge:n}=ps(o);for(const[a,u,d,l]of[[0,-189,8,rn],[1024,-141,80,cn]]){if(o.save(),o.beginPath(),o.rect(a,0,1024,1024),o.clip(),o.setTransform(t,0,0,t,a-u*t,-d*t),o.lineJoin="round",!a){const i=u1.surfaces.find(f=>f.id==="north-pool-lawn");s(i.outline,"#004000");for(const f of u1.surfaces)if(f.finish==="crazy-paving"){f.outline&&s(f.outline,"#400000");for(const c of f.lines??[]){o.beginPath();for(const[v,h]of c)o.lineTo(v,h);n(f.width,"#400000")}}}Ir(o,l),o.restore()}const r=new e1(e);return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=xo,bn=r,r}const[yn,E1]=t0.gateway.points,uo=rt(t0.lane.from,[t0.lane.to[0]-t0.lane.from[0],t0.lane.to[1]-t0.lane.from[1]]),mo=rt(yn,[E1[0]-yn[0],E1[1]-yn[1]]),gs=-$e(mo,uo.ox,uo.oz)[1]/(mo.cx*uo.ax+mo.cz*uo.az),ft=rt(oe(uo,gs,0),[mo.cx,mo.cz]),lt=rt(_t.foot,[_t.toward[0]-_t.foot[0],_t.toward[1]-_t.foot[1]]),Ie=.6,bt=_t.end,w0=_t.risers,{foot:Mn,toward:C1}=Bt.steps,Mo=rt(Mn,[C1[0]-Mn[0],C1[1]-Mn[1]]),It=rt(wo.axis.origin,wo.axis.along),a1={id:"elena-south",name:"Calle Elena (south)",pts:[wo.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},At=rt(Ne.foot,[Ne.toward[0]-Ne.foot[0],Ne.toward[1]-Ne.foot[1]]),ws=Tr(Mo,At),r1=15.8,K0=[-154.45,99.4],Xo=oe(At,r1,0),tt=rt(K0,[Xo[0]-K0[0],Xo[1]-K0[1]]),Dt=Math.hypot(Xo[0]-K0[0],Xo[1]-K0[1]),xs={id:"eva-west",name:"Calle Eva",pts:[a1.pts[3],Ne.foot,oe(At,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},bs={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],K0],hw:.85,front:2.3,walk:[0,99],kind:2},Nt=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[t0.lane.from,t0.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},a1,bs,xs],Ge=rt(Tt.frame.origin,Tt.frame.along),zt=Tt.frame.length,Ee=Tt.frame.halfWidth,ke=Tt.level.rise,go=ke+2.65,l0=.087,Ko=.94,Q0=.94,i1=Tt.doors.map(e=>{const o=Math.max(e.along,Tt.level.rampLength+Q0+.26+e.width/2),t=e.width/2+.26+Q0/2;return{...e,along:o,bays:[o-t,o+t]}});function Wn(e,o,t=0){return Math.abs(o)<=Ee+Ko-t&&i1.some(s=>s.side*o>0&&s.bays.some(n=>Math.abs(n-e)<Q0/2-t))}const Ao=b0.points.map(([e,o])=>$e(Ge,e,o)),st={a0:zt,a1:(Ao[0][0]+Ao[1][0])/2,hw:Math.abs(Ao[0][1]-Ao[1][1])/2},_r={a0:-1.6},dt={a0:st.a1,a1:st.a1+5,hw:1.7,path:.95},at=rt([-170.75,68.45],[.3,.954]),qt=1.15,xt=7.4,Oe=1.45,jt=Ie+2.85,Nn=[-176.66,20.09],Un=[-128.57,91.95],Fr=-.16,Ce={x0:-185,x1:-168.3,z0:10.6,z1:29.4},wt=[{id:"walk-apron",f:Ge,a0:_r.a0,a1:.02,c0:-Ee,c1:Ee,kind:1,y:0},{id:"walkway",f:Ge,a0:0,a1:zt,c0:-Ee,c1:Ee,kind:2,y:ke},{id:"walk-court",f:Ge,a0:st.a0,a1:st.a1,c0:-st.hw,c1:st.hw,kind:2,y:ke},{id:"miguel",f:at,a0:0,a1:xt,c0:-Oe,c1:Oe,kind:2,y:Ie},{id:"junction",f:rt([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:Ge,a0:dt.a0,a1:dt.a1-.5,c0:-.95,c1:dt.path,kind:1,y:ke},{id:"miguel-return",f:tt,a0:-.25,a1:Dt,c0:-1.27,c1:1.27,kind:2,y:Ie}];function Lr(e,o){if(e<0)return 0;const{rampAcross:t,rampLength:s,risers:n}=Tt.level;return o>t[0]?Math.min(1,e/s)*ke:ke*n.filter(r=>e>=r).length/n.length}function jr(e,o){return e<0?0:e>=Ne.end?.5+(Ie-.5)*Math.min(1,(e-Ne.end)/(r1-Ne.end)):o>=Ne.across[0]&&o<=Ne.across[1]?.5*Ne.risers.filter(t=>e>=t).length/Ne.risers.length:.5*e/Ne.end}function ys(e,o){const t=Ta(e,o);if(t!==void 0)return t;const s=ka(e,o);if(s!==void 0)return s;const n=Ra(e,o);if(n!==void 0)return n;const r=Pr(e,o);if(r!==void 0)return r;const[a,u]=$e(Ge,e,o);if(a>=0&&a<=zt&&Math.abs(u)<=Ee)return Lr(a,u);if(Wn(a,u))return ke+l0;if(a>zt&&a<=st.a1&&Math.abs(u)<=st.hw||a>st.a1&&a<=dt.a1+.3&&Math.abs(u)<=dt.hw+.3)return ke;const[d,l]=$e(Mo,e,o);if(d>=0&&d<=Bt.steps.end&&Math.abs(l)<=Bt.steps.width/2)return e0*Bt.steps.risers.filter(x=>d>=x).length/Bt.steps.count;const i=ws.height(e,o);if(i!==void 0)return i;const[f,c]=$e(lt,e,o);if(f>0&&Math.abs(c)<2.2)return f>=bt?Ie:c>=_t.across[0]?Ie*w0.filter(x=>f>=x).length/w0.length:Ie*f/bt;const[v,h]=$e(At,e,o);if(v>=0&&v<r1+1.1&&Math.abs(h)<1.1)return jr(v,h);const[p,w]=$e(tt,e,o);if(p>-.5&&p<=Dt&&Math.abs(w)<1.4)return Ie;const[g,m]=$e(at,e,o);return g>-1&&g<xt+1&&Math.abs(m)<2||x0(bs,e,o).d<2?Ie:0}function x0(e,o,t){let s={d:1/0,s:0,side:0},n=0;for(let r=0;r+1<e.pts.length;r++){const a=e.pts[r],u=e.pts[r+1],d=u[0]-a[0],l=u[1]-a[1],i=Math.hypot(d,l);let f=((o-a[0])*d+(t-a[1])*l)/(i*i);f=Math.max(0,Math.min(1,f));const c=a[0]+d*f,v=a[1]+l*f,h=Math.hypot(o-c,t-v);h<s.d&&(s={d:h,s:n+f*i,side:Math.sign(d*(t-a[1])-l*(o-a[0]))}),n+=i}return s}function kt(e,o,t,s=0){const[n,r]=$e(e.f,o,t);return n>=e.a0-s&&n<=e.a1+s&&r>=e.c0-s&&r<=e.c1+s}function gt(e,o,t,s,n){return[oe(e,o,s),oe(e,t,s),oe(e,t,n),oe(e,o,n)]}function Wr(e,o){const t=[];for(let s=0;s+1<e.pts.length;s++){const n=e.pts[s],r=e.pts[s+1],a=r[0]-n[0],u=r[1]-n[1],d=Math.hypot(a,u),l=a/d,i=u/d,f=-i*o,c=l*o,v=.02;if(t.push([[n[0]-l*v+f,n[1]-i*v+c],[r[0]+l*v+f,r[1]+i*v+c],[r[0]+l*v-f,r[1]+i*v-c],[n[0]-l*v-f,n[1]-i*v-c]]),s>0){const h=[];for(let p=0;p<16;p++){const w=p/16*Math.PI*2;h.push([n[0]+Math.cos(w)*o,n[1]+Math.sin(w)*o])}t.push(h)}}return t}function Ft(e,o,t,s){const n=o.map(([r,a,u])=>[r,s??a-t,u]);if(n.some((r,a)=>!(r[1]<o[a][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(n[3],n[2],n[1],n[0]);for(let r=0;r<4;r++){const a=(r+1)%4;e.quad(n[r],n[a],o[a],o[r])}}function Zo(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const t=o.length-1;for(let f=1;f<=t;f++){const c=o[f-1],v=o[f];for(let h=0;h<4;h++){const p=(h+1)%4;e.quad(c[h],c[p],v[p],v[h])}}const[s,n,r,a]=o[0];e.quad(a,r,n,s);const[u,d,l,i]=o[t];e.quad(u,d,l,i)}function A1(e,o){Zo(e,o.map(({left:t,right:s,base:n,top:r})=>{if(!(r>n)||t[0]===s[0]&&t[1]===s[1])throw Error("Wall needs positive height and width");return[[t[0],n,t[1]],[t[0],r,t[1]],[s[0],r,s[1]],[s[0],n,s[1]]]}))}function Vn(e,o,t,s,n,r=[]){if(!(s>t))throw Error("Wall needs positive thickness");const a=[n,...r].map((f,c)=>{const v=f[0],h=f.at(-1);h&&v[0]===h[0]&&v[1]===h[1]&&(f=f.slice(0,-1));const p=Uo(f);if(!p)throw Error("Empty wall contour");return p>0==(c===0)?f:[...f].reverse()}),u=([f,c],v)=>{const[h,p]=oe(o,f,v);return[h,c,p]},d=a.map(f=>f.map(([c,v])=>new ut(c,v))),l=tn.triangulateShape(d[0],d.slice(1)),i=a.flat();for(const f of[-1,1]){const c=e.vertexCount,v=[o.cx*f,0,o.cz*f];for(const h of i)e.vertex(u(h,f<0?t:s),v,...h);for(const[h,p,w]of l)f>0?e.tri(c+h,c+p,c+w):e.tri(c+h,c+w,c+p)}for(const f of a)f.forEach((c,v)=>{const h=f[(v+1)%f.length];e.quad(u(c,t),u(h,t),u(h,s),u(c,s))})}const Nr=()=>Ue({key:"eva-mat",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  float fw=pfwidth(uv);
  vec2 d=abs(fract(uv/.018)-.5);
  float studs=(1.-smoothstep(.26,.43,max(d.x,d.y)))*(1.-smoothstep(.005,.014,fw))*step(.55,n.y);
  float dust=fbm2(uv*7.);
  float grain=vnoise2(uv*132.);
  s.albedo=mix(vec3(.222,.052,.045),vec3(.46,.157,.12),dust)*(.72+.42*studs+.24*grain);
  s.height=.0016*studs+.00035*grain;
  s.rough=.88-.15*studs;
  return s;
}`}),Ur=()=>Ue({key:"eva-cover",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  float r=length(uv);
  float fw=pfwidth(uv);
  vec2 d=abs(fract(uv/.017)-.5);
  float bars=smoothstep(.32,.46,max(d.x,d.y));
  float rings=smoothstep(.55,.86,cos(r*420.));
  float rim=smoothstep(.167,.171,r);
  float relief=mix(rings,bars,smoothstep(.071,.076,r)*(1.-rim));
  relief=mix(relief,.35,smoothstep(.005,.016,fw))*step(.7,n.y);
  float oxide=fbm2(uv*29.);
  s.albedo=mix(vec3(.105,.042,.03),vec3(.36,.18,.105),oxide)*(.6+.82*relief);
  s.height=.0017*relief+.0006*oxide;
  s.rough=.85-.34*relief;
  return s;
}`});function Ms(e,o,t){const s=Ye(2708),n=e(Ue({key:"eva-leaf",params:{side:Jt},translucency:!0,surface:`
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
}`})),r=e(o.bark),a=new K(0,1,0),u=b=>b.toArray();function d(b,T,C,ee=C*.65){ee=Math.max(ee,.0035);const Q=T.clone().sub(b).normalize(),H=Q.clone().cross(Math.abs(Q.y)>.96?new K(1,0,0):a).normalize(),re=Q.clone().cross(H),V=C>.036?8:3;let se=b.clone().addScaledVector(H,C),ie=T.clone().addScaledVector(H,ee);for(let A=1;A<=V;A++){const W=Math.PI*2*A/V,X=H.clone().multiplyScalar(Math.cos(W)).addScaledVector(re,Math.sin(W)),he=b.clone().addScaledVector(X,C),ye=T.clone().addScaledVector(X,ee);r.quad(u(se),u(he),u(ye),u(ie)),C>.024&&(r.quad(u(b),u(he),u(he),u(se)),r.quad(u(T),u(ie),u(ie),u(ye))),se=he,ie=ye}}function l(b,T,C,ee,Q,H=0,re=s,V=1){if(C<.001)return;const se=Math.cos(T),ie=Math.sin(T),A=b.clone().add(new K(se*C,ee,ie*C*V)),W=b.clone().lerp(A,.49);W.y+=C*.21,n.seed=H+re();for(const X of[-1,1]){const he=W.clone().add(new K(ie*Q*X,-Q*.38,-se*Q*X*V)),ye=b.clone().lerp(A,.81).add(new K(ie*Q*X*.66,C*.08,-se*Q*X*V*.66));n.quadUV(u(b),u(he),u(ye),u(A),[.5,0],[.5+X*.5,.48],[.5+X*.33,.81],[.5,1])}}function i(b,T,C,ee=0,Q=1){const H=s()*6;for(let re=0;re<C;re++){const V=T*(.51+.6*s());l(b,H+re*2.4,V,V*(s()*1.9-.96),V*(ee?.43:.24),ee,s,Q)}}function f(b,T,C,ee,Q=0){const H=r.idx.length,re=n.idx.length;for(let V=0;V<ee*(.55+t*.45);V++){const se=V*2.4,ie=C*Math.sqrt(s()),A=b.clone().add(new K(Math.cos(se)*ie,T*(.5+s()*.51),Math.sin(se)*ie));d(b,A,.009,.003);for(let W=1;W<=3;W++)i(b.clone().lerp(A,W/3),.089+C*.13,6);Q&&s()<.23&&i(A,.048,7,Q)}b.x>J0-C-.12&&b.x<a0[1]+C+.12&&b.z>1&&(r.idx.length=H,n.idx.length=re)}for(const[b,T]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let C=b;C<T;C+=.14)f(new K(C,Ke(C)+.05,1.31),.35+s()*.059,.137,9);for(let C=b+.51;C<T;C+=1.26+s()*.75)f(new K(C,Ke(C)+.05,2.1+s()*.49),.4+s()*.48,.31,18,1)}for(const[b,T]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let C=b;C<T;C+=.26)f(new K(C,b>32?.66:Ke(b)+.26,b>32?-2.067:-1.26),.46+s()*.36,.17,14,s()<.5?2:1);function c(b,T,C,ee,Q){const H=b.clone().add(new K(Math.cos(T)*C,C*(.31+s()),Math.sin(T)*C));if(b.x<22?(ee===3&&(H.y+=.76*C),H.z=Math.max(-1.24,Math.min(H.y<2.98?-.99:.72,H.z))):H.z=Math.max(-3.19,Math.min(-2.28,H.z)),Q>.035){const re=b.clone().lerp(H,.43);re.y-=.09*C,re.x+=.11*C*Math.sin(T),d(b,re,Q,Q*.83),d(re,H,Q*.83,Q*.64)}else d(b,H,Q,Q*.64);if(ee)for(let re=0;re<3;re++)c(H,T+re*2.1+s(),C*.66,ee-1,Q*.56);else{const re=b.x<22?.315:.263;for(let V=0;V<4;V++)i(b.clone().lerp(H,.25*(V+1)),re,9)}}const v=new K(31.47,.82,-3.05),h=e(o.pot);for(let b=0;b<20;b++){const T=(C,ee,Q)=>[v.x+Math.cos(C*Math.PI/10)*ee,Q,v.z+Math.sin(C*Math.PI/10)*ee];h.quad(T(b,.18,.82),T(b,.265,1.24),T(b+1,.265,1.24),T(b+1,.18,.82)),h.quad(T(b,.27,1.19),T(b,.27,1.26),T(b+1,.27,1.26),T(b+1,.27,1.19)),e(o.soil).quad(T(b,0,1.24),T(b+1,.27,1.24),T(b+1,.27,1.24),T(b,.27,1.24))}const p=new K(31.31,2.14,-2.91);d(v,p,.042);for(let b=0;b<8;b++)c(p,b*2.4,.23+.03*b,1,.018);f(new K(31.47,1.21,-3.05),.32,.21,14);const w=new K(17.34,.87,-1.31),g=new K(17.04,2.73,-1.03),m=new K(17.37,1.63,-1.26),x=[[w,.135],[w.clone().lerp(m,.68),.111],[m,.11],[m.clone().lerp(g,.22),.099],[g,.078]];for(let b=0;b<12;b++){let T=function(C,ee){const[Q,H]=x[C],re=ee*Math.PI/6;return u(Q.clone().add(new K(Math.cos(re)*H,0,Math.sin(re)*H)))};for(let C=1;C<x.length;C++)r.quad(T(C-1,b),T(C,b),T(C,b+1),T(C-1,b+1));r.quad(u(g),T(4,b+1),T(4,b+1),T(4,b))}for(const b of[-1,1]){const T=m.clone().lerp(g,b<0?.39:.68),C=T.clone().add(new K(b*.24,.32,.055)),ee=C.clone().add(new K(b*.46,.43,.19));d(T,C,.069,.054),d(C,ee,.057,.039),c(ee,b<0?2.7:.31,.58,2,.039)}for(let b=0;b<12;b++)c(g,b*2.4,.32+s()*.2,2,.028);for(let b=0;b<6;b++)c(g,b*1.04,.73+s()*.36,3,.081);for(let b=0;b<5;b++){const T=new K(8.97+s()*.77,.83,-2.98+s()*.5),C=T.clone().add(new K(s()*.48-.24,1.1+s(),s()*.54-.27));d(T,C,.094,.063);for(let ee=0;ee<9;ee++){const Q=.5+b*.82+ee*Math.PI+.24*s(),H=C.clone().add(new K(Math.cos(Q)*s()*.83,.32+s()*.76,Math.sin(Q)*s()*.87));d(C,H,.03,.015);const re=.29+s()*.73,V=.53+s()*.91,se=.213+s()*.14;n.seed=.18+s()*.77;const ie=Math.cos(Q),A=Math.sin(Q);for(const W of[-1,1]){let X=H,he=H.clone().add(new K(A*.005*W,0,-ie*.005*W));for(let ye=1;ye<=9;ye++){const me=ye/9,Me=se*Math.pow(Math.sin(Math.PI*me),.56),Re=.24*Math.sin(me*Math.PI),We=H.clone().add(new K(ie*re*me,V*me+Re,A*re*me)),Qe=We.clone().add(new K(A*Me*W,-Me*(.35+.27*Math.sin(me*11+b)),-ie*Me*W)),Be=(ye-1)/9;if(ye===1||ye===9||(ee+3*b+ye*2+W)%13!==0)n.quadUV(u(X),u(We),u(Qe),u(he),[.5,Be],[.5,me],[.5+.5*W,me],[.5+.5*W,Be]);else{const De=he.clone().lerp(Qe,.8);n.quadUV(u(X),u(We),u(De),u(he),[.5,Be],[.5,me],[.5+.5*W,me],[.5+.5*W,Be])}X=We,he=Qe}}}}const M=Ye(2706);function S(b){let T=b;const C=3+Math.floor(M()*5);for(let ee=0;ee<C;ee++){const Q=T.clone().add(new K(M()*.13-.065,-.108,-.027));d(T,Q,.008,.006);for(let H=0;H<6;H++){const re=.086+M()*.105;l(Q,H*2.4+ee,re,re*(M()-.72),re*.32,0,M)}T=Q}}function D(b,T,C,ee,Q=1){const H=(V,se,ie,A=0)=>i(V,se,ie,A,Q),re=b.clone().lerp(T,.68);b.x>33&&re.set(34.25,2.98,-2.12),re.x-=.16,d(b,re,.032),d(re,T,.024);for(let V=0;V<6;V++){const se=.28+.12*V,ie=b.clone().lerp(re,se),A=V%2?1:-1,W=ie.clone().add(new K((.09+s()*.21)*A,.21+s()*.19,(b.z>0?-.06:.06)*Q));for(let X=1;X<=3;X++){const he=ie.clone().lerp(W,X/4),ye=he.clone().add(new K(A*(.06+.17*s()),s()*.29-.095,(b.z>0?-1:1)*.085*Q));d(he,ye,.005,.002),H(ye,.165,6),ee&&V>2&&s()<.42&&H(ye,.065,6,ee)}d(ie,W,.009),H(W,.177,9),H(ie,.126,6)}for(const V of[-1,1]){let se=T;for(let ie=1;ie<=12;ie++){const A=T.clone().addScaledVector(C,ie*V/12);A.y+=.13*Math.sin(ie*.75)+.16*Math.sin(ie*.49+b.x)-.095*s(),d(se,A,.014),A.z>3&&A.x>7.45&&A.x<14.2&&ie%2===0&&S(A);for(let W=0;W<6;W++){const X=A.clone().add(new K(s()*.38-.19,s()*.66-.36,(s()*.36-.18)*Q));d(A,X,.004),H(X,.194,8),H(A.clone().lerp(X,.49),.154,5),ee&&s()<.71&&H(X,.099,9,ee)}se=A}}}for(const[b,T,C]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])D(new K(b,Ke(b),T),new K(b,Ke(b)+2.06,T-.04),new K(b===16.63?1.34:b===22?1.02:1.81,0,0),C);D(new K(27.6,.94,.94),new K(27.6,2.78,.935),new K(.78,0,0),1,.165),D(new K(28.87,.86,-1.22),new K(28.68,3.68,-1.19),new K(1.49,0,0),1),D(new K(33.73,.66,-2.05),new K(34.33,3.38,-.89),new K(0,0,1.32),1),D(new K(11.27,.77,-5.43),new K(11.24,2.67,-4.58),new K(0,0,1.68),1),D(new K(24.05,.63,1.69),new K(24.09,2.74,2.16),new K(0,0,.94),1);for(let b=32.2;b<34.1;b+=.13){const T=new K(b,.68,-2.03);for(let C=0;C<13;C++)l(T,C*2.4,.18+s()*.21,.08+s()*.36,.019)}for(let b=16.58;b<20.63;b+=.3){const T=new K(b,Ke(16.3)+.295,-1.13);for(let C=0;C<9;C++)l(T,C*2.4,.088+s()*.15,.15+s()*.21,.012)}for(const b of[18.52,20.86]){const T=new K(b,.65,4.1);d(T,T.clone().addScaledVector(a,2.54),.048);for(let C=0;C<10;C++)f(T.clone().addScaledVector(a,.236*C),.36,C>7?.12:.23,13)}const z=new K(17.86,3.17,3.82);d(new K(18,.65,3.82),z,.103,.082);for(let b=0;b<14;b++){const T=b*2.4,C=Math.cos(T),ee=Math.sin(T);let Q=z;for(let H=1;H<=17;H++){const re=H/17,V=z.clone().add(new K(C*re*1.43,2.37*re-(1.1+b*.128)*re*re,ee*re*1.43));d(Q,V,.013*(1-re*.8));for(const se of[-1,1])l(V,T+se*1.24,.38*Math.sin(Math.PI*re)+.04,-.215*re,.032);Q=V}}for(const b of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])f(new K(b,Ke(16.3)+.28,-1.25),.57+s()*.32,.146,18);for(const b of[5.81,7.19,18.76,20.64])for(let T=0;T<5;T++)f(new K(b,Ke(b)+.05,1.47+T*.125),.25+s()*.13,.092,7)}const Vr=`
  if (elena) {
    float radius = length(vec2(lp.x - 8.25, abs(lp.y) - 1.0));
    float shade = 0.7 * (1.0 - smoothstep(0.18,0.55,radius));
    shade += 0.43 * smoothstep(8.4,9.8,lp.x) * smoothstep(0.32,0.93,abs(lp.y));
    shade += 0.24 * smoothstep(1.42,1.65,abs(lp.y));
    if (elenaHall) {
      // Tight contact cores under the two large pots and four court pots.
      vec2 pair = lp.y < 0.0 ? vec2(9.55,11.15) : vec2(10.08,11.55);
      vec2 d = abs(pair - lp.x);
      float small = length(vec2(min(d.x,d.y),abs(lp.y)-0.93));
      shade += 0.23 * (1.0 - smoothstep(0.135,0.24,radius));
      shade += 0.46 * (1.0 - smoothstep(0.08,0.29,small));
      shade += 0.25 * smoothstep(1.57,1.65,abs(lp.y));
      shade = min(0.94,shade);
    }
    c *= 1.0 - shade;
    glaze *= 1.0 - shade;
    if (glaze > 0.0) {
      vec3 ray = reflect(normalize(wp - cameraPosition), vec3(0,1,0));
      vec2 axis = uCoverA[0].zw;
      float da = dot(ray.xz,axis);
      float dc = dot(ray.xz,vec2(-axis.y,axis.x));
      float dist = (da > 0.0 ? 8.8 - lp.x : lp.x) / max(0.01, abs(da));
      float off = lp.y + dc * dist;
      float blur = 0.4 + rough * dist;
      float light = exp(-off*off/(blur*blur)) * (1.0 - smoothstep(1.8,3.0+blur,ray.y*dist));
      vec3 reflection = vec3(0.78,0.89,1.02) * light;
      if (elenaHall) {
        // Narrow sky between the shrubs. A softer, warm band comes from
        // the sunlit plaster flanking it. The wear field breaks up both.
        float width = 0.40 + rough * 0.39 * max(dist,0.0);
        float sky = exp(-off*off/(width*width)) * (1.0 - smoothstep(1.6,2.9+width,ray.y*dist));
        float sun = 1.0 - 0.55 * uSkyWarm;
        vec3 tint = mix(vec3(0.79,0.92,1.08),vec3(1.0,0.84,0.61),uSkyWarm);
        float intensity = da > 0.0 ? 5.1 : 1.85;
        reflection = sun * (vec3(1.0,0.84,0.64) * light * 0.68 + tint * sky * intensity);
      }
      s.emissive += reflection * glaze * smoothstep(0.0,0.75,abs(da)) * smoothstep(0.0,1.0,dist);
    }
  }
`,[Br,Go]=Y0,$r=`
  vec2 offsetMP=wp.xz-vec2(${xe(h0.ox)},${xe(h0.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${xe(h0.ax)},${xe(h0.az)})),
               dot(offsetMP,vec2(${xe(h0.cx)},${xe(h0.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${xe(H0.paving.along[0])} && mp.x<${xe(Y0[0].a)} &&
       mp.y>=${xe(H0.paving.across[0])} && mp.y<=${xe(H0.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${Y0.map(({a:e,b:o,l:t,r:s,t:n,s:r})=>`
    if(mp.x>=${xe(e)} && mp.x<${xe(o)}) bounds=mix(vec2(${xe(t)},${xe(n)}),vec2(${xe(s)},${xe(r)}),(mp.x-${xe(e)})/${xe(o-e)});`).join("")}
    bool apron=mp.x>=${xe(wn.along[0])} && mp.x<${xe(wn.along[1])} && mp.y<${xe(wn.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${xe(_n.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${xe(Go.a)} && mp.x<${xe(Go.b)})
        right=mix(${xe(Br.s)},right,smoothstep(${xe(Go.a)},${xe(Go.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${xe(_n.columns)}*pitch/(right-bounds.x),mp.x-${xe(Y0[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,Hr=new yt(Ge.ox,Ge.oz,Ge.ax,Ge.az),Ss=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function G1(e=new ze(1,1,1),o="stucco"){return Ue({key:o,uniforms:{uTint:{value:e},uWalkF:{value:Hr},uStains:Pe.uStains},surface:Ss+`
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
  // IMG_2203. Mask the finite stretch of white render facing the east
  // portal. Leave the adjacent runs and the backing building alone.
  vec2 offset = wp.xz - uWalkF.xy;
  float station = dot(offset,uWalkF.zw);
  float lateral = dot(offset,vec2(-uWalkF.w,uWalkF.z));
  float eastWall = (1.0-smoothstep(.03,.08,abs(station+3.406-.009*lateral)))
    * (1.0-smoothstep(1.8,2.5,abs(lateral))) * vert;
  base = mix(base,vec3(.88,.86,.79)*(.93+.1*trowel-.26*crev),eastWall);
  s.albedo = base;
  s.ao = 1.0 - 0.45 * crev * crev;
  // hand-rendered lime: big uneven undulations, trowel fans, mid bumps, micro pits; rough matte with smoother trowelled ridges
  float bumps = fbm2(q * 2.2 + 13.0);
  float pits = smoothstep(0.78, 0.9, vnoise2(q * 55.0 + 7.0)) * rFine;
  float rMid2 = 1.0 - smoothstep(0.02, 0.05, fw);
  s.rough = clamp(0.97 - 0.16 * stroke - 0.1 * patchy + 0.06 * pits - 0.08 * trowel, 0.55, 1.0);
  s.height = bumps * 0.03 + trowel * 0.026 + stroke * 0.012 + (mid * 0.008) * rMid2 + (fine * 0.0018) * rFine
           + fbm2(q * 18.0) * 0.003 * rMid - pits * 0.0035 - flake * 0.004 - foot * 0.002 * fine * rFine;
  s.height *= 1.0-.94*eastWall;
  return s;
}`})}function Or(){return Ue({key:"painted",surface:Ss+`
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
}`})}const ks=`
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
vec3 elenaTile(vec2 p, bool hall, out float rough, out float h, out float glaze){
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
  if (hall) {
    // IMG_2520: warm fired clay with rubbed edges and assorted cobalt
    // motifs. Keep the existing repeat independent of the glaze patterns.
    float grain = (vnoise2(p * 125.0) - 0.5) * resolved(0.018);
    float lip = 1.0 - smoothstep(0.002,0.008,joint + grain * 0.003);
    if (insertTile) {
      vec2 u = abs(f);
      float border = max(u.x,u.y);
      float ring = abs(length(f)-0.33);
      float diamond = abs(u.x + u.y - 0.35);
      float stripe = abs(abs(u.x-0.09)-0.065);
      float design = seed < 0.45 ? ring : (seed < 0.76 ? diamond : abs(border-0.37));
      float band = min(design, max(stripe,u.y-0.18));
      float ink = 1.0-smoothstep(0.015,0.06,band);
      vec3 pattern = mix(vec3(1.,.94,.75),vec3(.018,.047,.235),ink);
      col = mix(vec3(.64,.62,.56),pattern,resolved(.044));
    } else {
      col = mix(vec3(.35,.091,.032),vec3(.55,.178,.062),seed);
      col *= .78 + .44 * wear + .16 * grain;
      col = mix(col,vec3(.63,.37,.17),lip * (.09 + .18 * wear));
    }
  }
  h = (smoothstep(0.0,0.005,joint) * 0.0014 + wear * 0.00065) * resolved(0.014);
  rough = mix(0.19 + 0.14 * wear + 0.05 * seed,0.86,grout);
  glaze = (1.0 - grout) * (0.42 + 0.32 * wear);
  return mix(col, hall ? vec3(.64,.54,.39) : vec3(0.38,0.31,0.24), grout * resolved(0.018));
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
// IMG_2520: packed dark ovals in warm lime, with lighter rows outlining
// the flower and mitred border. Stone sizes and petal arcs are estimates.
vec3 elenaMosaic(vec2 m, vec2 halfSize, out float rough, out float h){
  vec2 q = m / .019;
  vec2 cell = floor(q);
  vec2 id = cell;
  vec2 delta = vec2(0.);
  float nearest = 4.;
  for (int y=-1; y<=1; ++y) for (int x=-1; x<=1; ++x) {
    vec2 candidate = cell + vec2(float(x),float(y));
    vec2 d = q - candidate - .25 - .5 * hash22(candidate);
    float d2 = dot(d,d);
    if (d2 < nearest) { nearest = d2; id = candidate; delta = d; }
  }
  // Keep the larger motif visible even when the individual stones
  // fall below a pixel along the receding floor.
  float detail = 1.0 - smoothstep(.009,.036,g_fw);
  vec2 centre = m - .019 * delta * detail;
  vec2 margin = halfSize - abs(centre);
  float radius = length(centre);
  // Fold the rose into six sectors and follow the nearest circular arc.
  float theta = atan(centre.y,centre.x + .00001);
  // Each petal lies between arcs from the two adjacent sectors.
  float sector = floor(theta / 1.04719755 + .5) * 1.04719755;
  // Use the opposite neighbour. Its 60–90 degree separation puts
  // the second intersection of the arc and radial line inside the rim.
  float angle = sector + (theta > sector ? -1.04719755 : 1.04719755);
  vec2 arc = centre - .394 * vec2(cos(angle),sin(angle));
  float petal = abs(length(arc)-.394);
  float line = min(abs(radius-.394),radius*.5);
  vec2 tangent = vec2(-arc.y,arc.x);
  if (radius < .394) line = min(line,petal);
  else {
    tangent = margin.x < margin.y ? vec2(0.,1.) : vec2(1.,0.);
    line = min(line,abs(margin.x-margin.y));
  }
  vec2 seed = hash22(id + 31.);
  vec2 axis = normalize(tangent + vec2(.00001));
  axis = normalize(axis + vec2(-axis.y,axis.x)*(seed.x-.5)*.95);
  vec2 uv = vec2(dot(delta,axis),dot(delta,vec2(-axis.y,axis.x)));
  float d = length(uv * vec2(1.88,3.75)) + .3*(seed.y-.5);
  float aa = clamp(g_fw * 1.6 / .019,.09,.92);
  float stone = 1.0 - smoothstep(.95-aa,.95+aa,d);
  float pale = 1.0-smoothstep(.005,.021 + .25*g_fw,line);
  vec3 rock = mix(vec3(.046,.029,.021),vec3(.245,.195,.14),seed.y);
  vec3 cream = vec3(.99,.88,.65);
  rock = mix(rock,cream,pale);
  rough = .88;
  h = .002 * max(1.-d*d,0.) * detail;
  vec3 mortar = vec3(.83,.73,.53) * (.88+.24*seed.x);
  // Filter the petal arcs separately from the 19 mm individual stones.
  // From the west return the whole mat is only about 20 pixels deep.
  float band = min(line,abs(min(margin.x,margin.y)-.033));
  float blur = clamp(g_fw*.45,.006,.047);
  float motif = 1.-smoothstep(.005,.021+blur,band);
  vec3 filtered = mix(vec3(.38,.313,.223),cream,.92*motif*resolved(.36));
  return mix(filtered,mix(mortar,rock,stone),detail);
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
`;function Yr(e){return Ue({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:ms()}},surface:ks+rs+Ma+`
uniform vec4 uLaneA[${nt.segments}]; uniform vec4 uLaneB[${nt.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${nt.rectangles}]; uniform vec4 uRectB[${nt.rectangles}]; uniform vec4 uRectC[${nt.rectangles}];
uniform vec4 uMatA[${nt.mats}];
${vs}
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
  vec3 plan = readPool(p, middle);
  if (wp.y < 0.05 && plan.r > 0.5) discard;
  float kind = 0.0; vec2 lp = vec2(0.0); float edgeD = 9.0; float hw = 1.0;
  bool elena = false;
  bool elenaHall = false;
  // One physical paving grid for the northern exterior paths, including
  // the apron and the junction. Rectangle boundaries only select coverage.
  vec2 laneAxis = normalize(uElenaGrid.zw - uElenaGrid.xy);
  vec2 delta = p - uElenaGrid.xy;
  vec2 grid = vec2(dot(delta,laneAxis), dot(delta,vec2(-laneAxis.y,laneAxis.x)));
  float clayEdge = 10.0;
  float apronEdge = 10.0;
  float best = 9.0;
  for (int i = 0; i < ${nt.segments}; i++) {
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
  for (int i = 0; i < ${nt.rectangles}; i++) {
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
      // Miguel also uses elevated patterned paving. Match the Elena frame only.
      elenaHall = elena && distance(uRectA[i].xy,vec2(${xe(Ge.ox)},${xe(Ge.oz)})) < 0.01;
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
    kind=eva.x<${xe(Ve.ramp.end)} && eva.y>=${xe(Ve.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${xe(Ve.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${xe(Pt.miguelInset)};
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
    float pitch = upperEva ? ${xe(Ve.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${xe(Pt.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${xe(Pt.aggregate)} : 0.115;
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
    if (elena) c = elenaTile(lp, elenaHall, rough, h, glaze);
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
  for (int i = 0; i < ${nt.mats}; i++) {
    if (uMatA[i].z <= 0.0) continue;
    vec2 q = p - uMatA[i].xy;
    float ca = cos(uMatA[i].w), sa = sin(uMatA[i].w);
    vec2 m = vec2(ca * q.x + sa * q.y, -sa * q.x + ca * q.y);
    vec2 hlf = vec2(uMatA[i].z, uMatAcross[i]);
    if (abs(m.x) < hlf.x && abs(m.y) < hlf.y && wp.y > -0.05) {
      if (elenaHall) {
        c = elenaMosaic(m, hlf, rough, h);
        glaze = 0.0;
        continue;
      }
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
  // IMG_2713: the pale edge meets broken stone and grass on a curve.
  // Fade across filtered atlas texels instead of thresholding two bump maps.
  float seam = smoothstep(0.26,0.5,plan.g) * (1.0-smoothstep(0.5,0.94,plan.g));
  c = mix(c,vec3(0.72,0.635,0.51),seam);
  h *= 1.0-seam;
  // The continuous pale apron follows the traced waterline, including
  // the concave corners at the ladder pockets.
  float rim = smoothstep(0.33,0.42,plan.b);
  c = mix(c,vec3(0.81,0.731,0.595)*(0.91+0.15*vnoise2(p*36.0)),rim);
  h = mix(h,0.0008*vnoise2(p*36.0),rim);
  float rimAO = 1.0 - 0.34*plan.b*(1.0-rim);
  c *= rimAO;
  s.ao = min(s.ao,rimAO);
  ${Vr}
  ${$r}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function Xr(e="terracotta"){return Ue({key:e,surface:ks+`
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
}`})}function Kr(){return Ue({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function Zr(){return Ue({key:"roof",surface:`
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
}`})}function Ro(e=new ze(.28,.14,.07),o="timber"){return Ue({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
uniform vec3 uTone;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = uv;
  float grain = fbm2(vec2(q.x * 60.0, q.y * 2.5) + vPSeed * 31.0);
  float rings = sin(q.x * 140.0 + grain * 9.0) * 0.5 + 0.5;
  vec3 c = uTone * (0.75 + 0.35 * grain) * (0.9 + 0.12 * rings);
  float bleach = (1.0 - smoothstep(0.0, 0.5, wp.y)) * 0.25 + smoothstep(0.6, 0.85, fbm2(q * 3.0)) * 0.15;
  c = mix(c, c * 1.6 + 0.04, bleach);
  // Lower the contrast between stained rails and panels in the hall.
  vec2 delta = wp.xz - uCoverA[0].xy;
  float along = dot(delta,uCoverA[0].zw);
  float across = abs(dot(delta,vec2(-uCoverA[0].w,uCoverA[0].z)));
  float door = (1.-smoothstep(3.1,3.5,abs(along+1.)))
    * smoothstep(1.58,1.69,across) * (1.-smoothstep(2.55,2.75,across))
    * (1.-smoothstep(2.45,2.7,wp.y));
  c = mix(c, c * .34 + vec3(.036,.012,.005),door);
  s.albedo = c;
  s.rough = 0.48 + 0.2 * grain - .16*door;
  s.height = rings * 0.0004 + grain * 0.0008;
  s.clear = 0.35 * (1.0 - bleach);
  s.ccRough = 0.3;
  return s;
}`})}function Bn(e,o){return Ue({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function Jr(){return Ue({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function Qr(){const e=Ue({key:"awning",surface:`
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
}`});return e.side=Jt,e}function Sn(e="leaves",o=.55){const t=Ue({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return t.side=Jt,t}function R1(e=new ze(.2,.15,.11),o="bark"){return Ue({key:o,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function ei(){return Ue({key:"pot",surface:`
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
}`})}function Jo(e=null,o=new ze(.78,.78,.74),t="ceramic"){return Ue({key:t,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function ti(){return Ue({key:"coping",surface:`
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
}`})}function oi(){return Ue({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function ni(){return Ue({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function si(){return Ue({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function ai({centre:e,depths:o,steps:t}){return Ue({key:"water",uniforms:{uBasin:{value:new yt(...e,...o)},uFlight:{value:t?new yt(...t.start,...t.forward):new yt},uBend:{value:new K(...(t==null?void 0:t.bend)??[0,0],t!=null&&t.bend?2:t?1:0)}},physical:!0,surface:`
uniform vec4 uBasin, uFlight;
uniform vec3 uBend;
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
  float dc = length(p - uBasin.xy);
  float depth = mix(uBasin.z, uBasin.w, smoothstep(0.5, 5.5, dc));
  vec2 fp = p + R.xz / max(-R.y, 0.25) * depth;
  float fw = pfwidth(fp);
  Tile tt = tileLattice(fp, vec2(0.05), 0.0);
  float tres = 1.0 - smoothstep(0.012, 0.03, fw);
  vec3 tile = mix(vec3(0.4, 0.86, 0.88), vec3(0.54, 0.93, 0.94), mix(0.5, hash21(tt.id), tres));
  float gr = (1.0 - smoothstep(0.0015, 0.003 + fw, tt.edge)) * tres;
  tile = mix(tile, vec3(0.86, 0.92, 0.92), gr * 0.25);
  // IMG_2195 shows curved treads in the NE lobe. IMG_2204 shows
  // a straight flight across the north pool's narrow western shoulder.
  bool curved = uBend.z > 1.5;
  vec2 flight = fp - uFlight.xy;
  vec2 bend = fp - uBend.xy;
  float run = curved ? 2.14-length(bend) : dot(flight,uFlight.zw);
  float span = curved ? step(-0.63,bend.x)*step(bend.y,0.17)
                      : 1.0-smoothstep(0.89,0.92,abs(dot(flight,vec2(uFlight.w,-uFlight.z))));
  float steps = step(0.5,uBend.z) * span * step(-0.12,run) * step(run,1.14);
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
}`})}function ri(){return Ue({key:"pooltile",physical:!0,surface:`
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
}`})}function q1(e=6){return Ue({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function ii(){const e=Ue({key:"lanternpane",transparent:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 V = normalize(cameraPosition - wp);
  float f = pow(1.0 - abs(dot(V, wn)), 3.0);
  float seed = fbm3(wp * 30.0);
  // The single Elena pendant is unlit in IMG_2520. A translucent
  // neutral pane catches daylight without the shared amber flicker.
  vec2 rel = wp.xz - uCoverA[0].xy;
  if (dot(rel,rel) < 6.25 && abs(dot(rel,uCoverA[0].zw)+1.925) < .12) {
    s.albedo = vec3(.49,.51,.48) * (.7+.45*seed);
    s.alpha = .23+.40*f+.09*seed;
    s.rough = .27;
    return s;
  }
  s.albedo = vec3(0.9, 0.62, 0.3);
  s.alpha = 0.28 + 0.4 * f + 0.1 * seed;
  s.rough = 0.12;
  s.emissive = vec3(1.0, 0.55, 0.22) * (0.9 + 0.5 * seed) * (0.96 + 0.04 * sin(uTime * 9.0));
  return s;
}`});return e.transparent=!0,e.depthWrite=!1,e.side=Jt,e}function q0(e,o){return Ue({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function ci(){return Ue({key:"coir",surface:`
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
}`})}function li(){return Ue({key:"soilmound",surface:`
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
}`})}function ui(e,o,t){const s=e.painted,n=e.ironBlack,r=e.timberDark;t(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),t(n,33.15,33.4,.193,.21,1.76,1.8),t(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),t(e.brass,33.24,33.29,.193,.21,1.615,1.65),Zo(o(s),Array.from({length:25},(i,f)=>{const c=-5.22+f*.052,v=2.98-.4*(c+4.6)**2;return[[11.72,2.69,c],[11.72,v,c],[11.36,v,c],[11.36,2.69,c]]}));for(let i=0;i<12;i++){const f=-5.074+i*.079;t(r,11.51,11.55,f,f+.075,.805,2.73)}t(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const i of[-5.66,-3.39]){t(s,11.65,11.78,i-.63,i+.63,4,5.92),t(r,11.63,11.66,i-.5,i+.5,4.1,5.72);for(let f=0;f<24;f++)t(r,11.592,11.633,i-.48,i+.48,4.11+f*.066,4.161+f*.066);t(s,11.55,11.79,i-.66,i+.66,5.73,5.85)}function a(i,f,c,v,h,p,w){const g=i-c/2,m=i+c/2,x=(D,z,b,T,C,ee,Q)=>t(D,z,b,f+(p>0?T:-C),f+(p>0?C:-T),v+ee,v+Q),M=w==="gate";M||x(e.glass,g,m,0,.035,0,h);for(const D of[g-.06,m])x(s,D,D+.06,-.012,M?.11:.122,-.04,h+.065);if(x(s,g-.09,m+.09,0,.11,h,h+.085),x(e.terracotta,g-.08,m+.08,0,.14,-.04,0),w==="grille"){for(let D=g;D<=m;D+=.106)x(n,D,D+.016,.118,.134,0,h);for(const D of[0,.19,h*.53,h-.18,h-.025])x(n,g,m,.104,.126,D,D+.024);for(const D of[g,m-.032])x(n,D,D+.032,.035,.14,0,h);x(r,i-.024,i+.024,.034,.06,0,h);return}const S=Math.ceil(c/.088);for(let D=0;D<S;D++){const z=g+D*c/S;x(D%5===1?e.timberBench:r,z,z+c/S-.003,.034,.063,.01,h)}for(const D of[g,i-.024,m-.048])x(r,D,D+.048,.06,.081,0,h);if(M){for(const D of[.01,h-.13])x(r,g,m,.064,.085,D,D+.112);x(e.brass,m-.14,m-.084,.064,.108,.89,1.04),x(e.steel,m-.22,m-.085,.106,.135,.96,.985)}else for(let D=.07;D<h-.06;D+=.06)x(r,g+.04,m-.04,.061,.09,D,D+.039)}a(12.43,-1.96,.89,.78,2.1,1,"gate"),a(6.5,3.58,.94,.77,1.92,-1,"gate"),a(19.7,4.54,1.54,.65,2,-1,"gate"),a(25.515,1.14,1,.57,2.1,-1,"gate"),a(29.245,1.92,1.05,.87,2.09,-1,"gate"),a(32.49,.61,.83,.57,2.1,-1,"gate");for(const[i,f,c]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])a(i,f,c,1.58,1.55,1,"grille");for(const[i,f,c]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])a(i,f,c,4.19,1.56,1,"shutter");for(const[i,f]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])a(i,f,1.38,4.05,1.63,-1,"shutter");for(const[i,f,c]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])t(s,i,f,c-.22,c+.108,6.18,6.36),t(s,i,f,c-.16,c+.045,6.36,6.47);t(s,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const i of[11.87,12.91])t(r,i,i+.078,-1.8,-1.38,2.89,2.99);t(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),t(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const i of[29.55,31.97]){const f=i<31;t(s,f?i-.03:32,f?29.68:32.18,-1.9,-1.635,.32,1.15),t(s,f?i:32,f?29.68:i+.17,-1.86,-1.67,1.15,3.2),t(s,i-.03,i+.2,-1.9,-1.64,1.57,1.606)}Zo(o(s),Array.from({length:43},(i,f)=>{const c=Math.cos(Math.PI*(1-f/42)),v=30.845+1.155*c,h=3.12-.63*(1-Math.sqrt(1-c*c));return[[v,h,-2.08],[v,3.15,-2.08],[v,3.15,-1.765],[v,h,-1.765]]})),t(e.soil,27.25,27.94,.875,1.035,.82,.961),t(s,27.19,28,.832,.875,.42,.998);for(const i of[27.19,27.94])t(s,i,i+.06,.875,1.035,.42,.998);for(const[i,f]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])t(s,i,f,.947,1.08,.41,.91),t(s,i,f,.932,1.08,.91,.938);t(s,31.41,31.91,-3.501,-3.48,1.04,1.42),t(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),t(n,31.95,32.02,-1.88,-1.21,2.95,3.006),t(n,31.85,32.09,-1.46,-1.2,2.86,2.95),t(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),t(n,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const i of[31.86,32.056])for(const f of[-1.44,-1.226])t(n,i,i+.02,f,f+.02,2.58,2.89);const u=Bn(new ze(.19,.082,.054),"eva-oxide");u.name="oxidised-iron";const d=Ur();d.name="cast-lid";const l=o(d);for(let i=0;i<48;i++){let f=function(h,p){const w=29.99+Math.cos(h)*.192;return[w,Ke(w)+p,-.63+Math.sin(h)*.192]};const c=i*Math.PI/24,v=(i+1)*Math.PI/24;for(const h of[1,-1]){const p=h>0?.004:-.01,w=[0,h,0],g=l.vertex([29.99,Ke(29.99)+p,-.63],w,0,0),m=x=>l.vertex(f(x,p),w,.192*Math.cos(x),.192*Math.sin(x));l.tri(g,m(h>0?v:c),m(h>0?c:v))}l.quad(f(c,-.01),f(c,.004),f(v,.004),f(v,-.01))}for(const[i,f,c]of[[0,9.79,-1.06],[0,J0,1.06],[a0[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let v=i;v<f;v+=.54){const h=Math.min(f,v+.54);t(s,v,h,c-.06,c+.06,.21,Ke(v)+.114),t(s,v,h,c-.049,c+.049,Ke(v)+.112,Ke(v)+.124)}for(const i of[.45,26.08]){const f=Ke(i);for(let c=0;c<57;c++)t(u,i-.055,i+.055,-1+c*.035,-.982+c*.035,f-.004,f+.007);for(const c of[i-.066,i+.055])t(u,c,c+.011,-1,1,f-.008,f+.008)}for(const[i,f,c]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const v=Ke(i)+(i<4?.075:.007);t(u,i-c/2,i+c/2,f-c*.42,f+c*.42,v-.03,v),t(u,i-c*.46,i+c*.46,f-c*.38,f+c*.38,v,v+.004);for(let h=-5;h<=5;h++){const p=i+h*c*.075;t(u,p-.004,p+.004,f-c*.34,f+c*.34,v+.004,v+.006)}}for(const[i,f]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const c=Ke(i),v=i===1.8?2.83:.61;if(t(e.ironGreen,i-.065,i+.065,f-.065,f+.065,c,c+v),t(e.lanternPane,i-.11,i+.11,f-.11,f+.11,c+v-.16,c+v+.042),t(n,i-.133,i+.133,f-.133,f+.133,c+v+.04,c+v+.086),v>1){for(let h=0;h<9;h++){const p=.18-.017*h;t(n,i-p,i+p,f-p,f+p,c+v+.086+h*.02,c+v+.106+h*.02)}t(e.steel,i-.16,i+.16,f-.02,f+.086,c+2.28,c+2.39)}}}const zs=()=>Ue({key:"eva-pressed-clay",surface:ya+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${xe(Ve.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${xe(Ve.face.porch)};
  bool tread=face==${xe(Ve.face.tread)};
  float approach=smoothstep(${xe(Ve.blendStart)},${xe(Ve.end)},uv.x);
  float pitch=(porch||tread)?${xe(Ve.porch.pitch)}:${xe(Ve.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${xe(Ve.porch.halfJoint)}:mix(${xe(Ve.clay.halfJoint)},${xe(Ve.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${xe(Ve.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),Ps=()=>Ue({key:"eva-lime",surface:`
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
}`}),Ds=()=>Ue({key:"eva-earth",surface:`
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
}`});function fi(e,o=1,t=!0){const s=new Gt;s.name="W2",s.position.set(ht.ox,0,ht.oz),s.rotation.y=Math.atan2(-ht.az,ht.ax);const n=zs(),r=Ps(),a=Ds(),u=new Map;function d(z){return u.has(z)||u.set(z,new _e),u.get(z)}function l(z,b,T,C,ee,Q,H){d(z).box(b,Q,C,T,H,ee)}function i(z,b,T,C,ee,Q=0,H=!1){const re=[b,...co.filter(se=>se>b&&se<T),T];function V(se,ie){return[se,Ke(se)+Q,ie+(H?Et(se):0)]}for(let se=1;se<re.length;se++){const ie=re[se-1],A=re[se];d(z).quadUV(V(ie,C),V(ie,ee),V(A,ee),V(A,C),[ie,C],[ie,ee],[A,ee],[A,C])}}let f=0;for(const z of Ve.drains)i(n,f,z-Ve.drainHalfWidth,-1,1),i(e.ironBlack,z-Ve.drainHalfWidth,z+Ve.drainHalfWidth,-1,1),f=z+Ve.drainHalfWidth;i(n,f,ct,-1,1,0,!0);const c=z=>{const[b,T]=$e(ht,...oe(At,Ve.ramp.end,-z));return[b,.5,T]};d(n).quadUV([ct,Ke(ct),Et(ct)-1],[ct,Ke(ct),Et(ct)+1],c(1.05),c(-1.05),[ct,-1],[ct,1],[ct+Ve.gate-Ve.ramp.end,1.05],[ct+Ve.gate-Ve.ramp.end,-1.05]),i(e.lawn,0,9.9,-6,-1,.07);for(const[z,b,T]of[[0,J0,3.6],[a0[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])i(a,z,b,1,T,.06);for(const[z,b,T]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){i(n,z,b,1,T);for(const C of[z-.11,b])l(r,C,C+.11,1.1,T,.25,Ke(C)+.115)}i(n,20.78,23.61,-1.5,-1),i(n,11.45,16.3,-1.82,-1),i(n,9.9,11.45,-5.15,-1),l(r,9.79,9.9,-6,-1,.26,Ke(9.9)+.12),i(a,9.9,11.45,-6,-5.15,.06),l(r,9.9,11.45,-5.25,-5.15,.26,.918),i(n,24.24,29.5,1,1.24),l(r,24.32,28.55,1.21,3.24,.3,.67);function v(z,b,T,C,ee=2){l(r,z,b,T,C,0,Ke((z+b)/2)+ee)}v(2.9,3.12,3.6,10.1);for(const z of[6.5,10.84,15.19])v(z,z+.19,3.71,10.4,1.86);v(2.9,6.025,3.49,3.71),v(6.975,15.19,3.49,3.71),v(15.19,15.41,3.6,4.72),v(15.19,18.9,4.51,4.73),v(20.5,24.25,4.51,4.73),l(e.timber,6.025,6.975,3.58,3.67,.73,2.69),l(e.timber,18.9,20.5,4.54,4.65,.6,2.68),v(11.66,11.86,-6.35,-1.801,5.7),v(11.45,11.69,-6.2,-5.075),v(11.45,11.69,-4.125,-1.78),l(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),v(11.69,11.92,-3.52,-1.8,5.68),v(12.94,16.3,-3.52,-1.8,5.68),l(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),l(r,11.92,12.94,-3.52,-1.8,2.91,6.45),l(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),v(16.3,20.78,-3.51,-1.5,5.65),v(23.61,29.54,-3.51,-1.49,5.72),l(r,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[z,b]of[[16.3,20.78],[23.61,29.54]]){l(e.painted,z,b,-1.5,-1,0,Ke(z)+.29);const C=Ke(z)+.29;l(a,z+.066,b-.066,-1.5+.01,-1.078,C,C+.022),l(r,z,b,-1.078,-.992,C,C+.067);for(const ee of[z,b-.066])l(r,ee,ee+.066,-1.5,-1.078,C,C+.067)}v(29.54,29.68,-3.51,-1.8,5.77),v(32,34.2,-3.51,-2.27,5.77),l(r,29.68,32,-3.51,-1.8,3.13,6.31);function h(z,b,T,C,ee,Q,H=Ve.face.tread){const re=d(e.terracotta),V=[[z,Q,T],[z,Q,C],[b,Q,C],[b,Q,T]],se=V.map(([A,,W])=>[A,ee,W]);re.quad(se[3],se[2],se[1],se[0]);for(let A=0;A<4;A++){const W=(A+1)%4;re.quad(se[A],se[W],V[W],V[A])}const ie=d(n);ie.seed=H,ie.quadUV([z,Q,T],[z,Q,C],[b,Q,C],[b,Q,T],[z,T],[z,C],[b,C],[b,T]),ie.seed=Ve.face.lane}h(29.68,32,-3.51,-1.8,.3,.82,Ve.face.porch),l(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),l(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),h(29.68,30.82,-1.57,-1.235,.68,.696),h(29.68,30.82,-1.8,-1.56,.804,.82);const p=(z,b)=>[z,Ke(z)+b,Et(z)-1],w=(z,b)=>[[30.82,b,-1.8],p(30.82,z),p(32,z),[32,b,-1.8]];Ft(d(e.painted),w(0,.805),0,.32);const g=Nr();g.name="porch-mat",Ft(d(g),w(.015,.82),.015);for(const[z,b,T]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const C=(Q,H)=>[Q,Ke(Q),H],ee=Q=>Et(Q)-1;d(n).quadUV(C(z,T),C(z,ee(z)),C(b,ee(b)),C(b,T),[z,T-Et(z)],[z,-1],[b,-1],[b,T-Et(b)])}function m(z,b,T,C,ee,Q){const H=(re,V)=>[re,Ke(re)+ee,V];Ft(d(Q),[H(z,C),H(z,Et(z)-1-T),H(b,Et(b)-1-T),H(b,C)],0,.25)}const x=34.18,M=(z,b)=>[z,Ke(z)+.19,b];m(32.08,x-.08,0,-2.27,.17,r),Ft(d(a),[M(32.08,-2.27),M(32.08,Et(32.08)-1.081),M(x-.08,Et(x-.08)-1.081),M(x-.08,-2.27)],.02);for(const z of[32,x-.08])m(z,z+.08,0,-2.27,.24,r);const S=(z,b)=>[z,Ke(z)+.24,Et(z)-1-b];Ft(d(r),[S(32.08,.081),S(32.08,0),S(x-.08,0),S(x-.08,.081)],.07),m(x,ct,0,-1.96,.17,r),v(34.18,ct,-2.32,-1.91,2.27);const D=ct-32.94;d(r).obox(32.94+D/2,.85,.985,-.1724,D*1.024,1,0,2.78),i(n,29.5,ct,1,1.5,0,!0),v(24.24,25.01,1.04,1.23,2.08),v(26.02,28.65,1.04,1.23,2.08),v(24.24,24.44,1.23,3.43,2.08),v(24.24,28.65,3.14,3.43,5.68),l(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),Zo(d(e.painted),Array.from({length:31},(z,b)=>{const T=24.82+b*.047,C=2.91-.31*(T-25.5)**2;return[[T,2.66,.98],[T,C,.98],[T,C,1.32],[T,2.66,1.32]]}));for(const z of[24.9,26.02])l(r,z,z+.11,.986,1.31,.32,2.69);for(const[z,b]of[[24.24,24.9],[26.13,28.42]])l(r,z,b,1.006,1.262,2.61,2.716);l(r,24.207,24.47,1.262,3.19,2.61,2.716),v(29.84,32.04,.99,3.43,5.68),l(r,28.65,29.84,1.04,3.42,3.01,6.26),l(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),l(e.painted,28.65,29.84,.93,1.96,.45,.71),l(e.painted,28.65,29.84,1.22,1.96,.71,.87),l(r,28.42,28.65,1.04,3.43,.42,6.26),l(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),l(r,32.04,32.94,.46,3.42,2.7,6.26),l(e.terracotta,32.04,32.94,.43,.66,.4,.57),l(r,31.91,32.04,.46,1.02,.31,6.26),l(r,32.94,33.05,.44,1.03,.31,6.26),h(28.65,29.84,.918,1.23,.71,.725),h(28.65,29.84,1.216,1.96,.87,.885),ui(e,d,l),t&&Ms(d,e,o);for(const[z,b]of u){const T=new je(b.build(),z);T.name=z===n?"W2-clay":z===r?"W2-lime":z===a?"W2-earth":"W2-"+(Object.keys(e).find(C=>e[C]===z)??(z.name||"leaves")),T.castShadow=T.receiveShadow=!0,s.add(T)}return s}function hi(e,o){const t=new Gt;t.name="W2-planting",t.position.set(ht.ox,0,ht.oz),t.rotation.y=Math.atan2(-ht.az,ht.ax);const s=new Map;Ms(a=>(s.has(a)||s.set(a,new _e),s.get(a)),e,o);const n=new Set(Object.values(e)),r=Array.from(s,([a,u])=>{const d=new je(u.build(),a);return d.name="W2-"+(Object.keys(e).find(l=>e[l]===a)??"leaves"),d.castShadow=d.receiveShadow=!0,t.add(d),d});return s.clear(),t.userData.dispose=()=>{t.removeFromParent();for(const a of r)a.geometry.dispose(),n.has(a.material)||a.material.dispose()},t}function kn(e,o,t,s,n,r=n*.86){const[a,u]=oe(o,t,s);return{id:e,x:a,z:u,angle:Math.atan2(o.az,o.ax),along:n,across:r}}const{along:qo,across:Io}=Tt.pebbleMat,Ts={id:"B0",lanes:Nt,rectangles:wt,mats:[kn("walkway",Ge,(qo[0]+qo[1])/2,(Io[0]+Io[1])/2,(qo[1]-qo[0])/2,(Io[1]-Io[0])/2),kn("inner",tt,4.85,0,.76),kn("miguel",at,4.9,0,.8)]};function zn(e){return{value:new yt(e.ox,e.oz,e.ax,e.az)}}function di(e){const o=cr(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:zn(At),uSouth:zn(It),uGateway:zn(ft),uDeck:{value:new yt(Ce.x0,Ce.x1,Ce.z0,Ce.z1)}}}function P0(e,o){const t=e.map(n=>n[0]),s=e.map(n=>n[1]);return{x0:Math.min(...t)-o,x1:Math.max(...t)+o,z0:Math.min(...s)-o,z1:Math.max(...s)+o}}function Es(e){return P0(e.flatMap(({x0:o,x1:t,z0:s,z1:n})=>[[o,s],[t,n]]),0)}const u0={cervantes:t1(0),west:Mt(2,0),eva:Kt(0),east:Kt(ct),south:n0(0,0),alberto:Mt(V0,0)},A0=[{id:"B0",bounds:lo,joins:["cervantes","east","south","alberto"],surface:Ts},{id:"E1",bounds:P0([u0.alberto,Mt(sn,0)],6),joins:["alberto"]},{id:"W1",bounds:P0([u0.west,u0.cervantes,Mt(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:P0([C0(-2,-2),C0(-2,10.5),C0(53,-2),C0(53,10.5),u0.west,u0.eva],3),joins:["west","eva"]},{id:"W2",bounds:P0([u0.eva,u0.east],4),joins:["eva","east"]},{id:"MP2",bounds:P0(Y0.flatMap(({a:e,b:o,l:t,r:s,t:n,s:r})=>[n0(e,t),n0(e,n),n0(o,s),n0(o,r)]),4),joins:["south"]}],fo=Es(A0.map(e=>e.bounds)),pi={x0:-245,x1:-75,z0:-35,z1:135},Cs=Es([pi,ja,P0([[fo.x0,fo.z0],[fo.x1,fo.z1]],12)]),vi=A0.flatMap(e=>e.surface?[e.surface]:[]);function mi(e,o,t){const s=[{id:"W1",build:()=>zr(o,t)},{id:"W2",build:()=>hi(o,t)}],n=new Set(A0.map(a=>a.id));if(n.size!==A0.length)throw Error("Duplicate section ID");for(const[a,[u,d]]of Object.entries(u0)){const l=A0.filter(i=>i.joins.includes(a));if(l.length!==2||l.some(({bounds:i})=>u<i.x0||u>i.x1||d<i.z0||d>i.z1))throw Error("Unpaired or uncovered join "+a)}const r=s.map(({id:a,build:u})=>{if(!n.delete(a))throw Error("Unknown or duplicate garden "+a);const d=A0.find(c=>c.id===a).bounds;let l;function i(){l==null||l.userData.dispose(),l=void 0}function f(c,v,h){const p=Math.hypot(Math.max(0,d.x0-c,c-d.x1),Math.max(0,d.z0-v,v-d.z1));if(!l&&p<=26)l=u(),e.add(l),l.updateWorldMatrix(!0,!0);else if(l&&p>(h?26:32))i();else return!1;return!0}return{update:f,release:i}});return{update(a,u,d=!1){let l=!1;for(const i of r)i.update(a,u,d)&&(l=!0);return l},dispose(){for(const a of r)a.release()}}}function gi(){const e=h1.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
float getShadowOrig(`;h1.shadowmap_pars_fragment=e.replace("float getShadow(",o)}function wi(e,o,t,s){const n=s??fo,r=s??Cs,a=new K((n.x0+n.x1)/2,2,(n.z0+n.z1)/2);e.target.position.copy(a),e.target.updateMatrixWorld();const u=a.clone().addScaledVector(o,200);e.position.copy(u),e.updateMatrixWorld();const d=e.shadow.camera;d.position.copy(u),d.lookAt(a),d.updateMatrixWorld(!0);const l=d.matrixWorldInverse.copy(d.matrixWorld).invert(),i=s?[s]:A0.map(T=>T.bounds);let f=1/0,c=-1/0,v=1/0,h=-1/0;const p=new K;for(const T of i)for(const C of[T.x0-3,T.x1+3])for(const ee of[T.z0-3,T.z1+3])for(const Q of[s?-4:-.5,8])p.set(C,Q,ee).applyMatrix4(l),f=Math.min(f,p.x),c=Math.max(c,p.x),v=Math.min(v,p.y),h=Math.max(h,p.y);let w=1/0,g=-1/0;for(const T of[r.x0,r.x1])for(const C of[r.z0,r.z1])for(const ee of[s?-4:-1,14])p.set(T,ee,C).applyMatrix4(l),w=Math.min(w,-p.z),g=Math.max(g,-p.z);d.left=f,d.right=c,d.bottom=v,d.top=h,d.near=Math.max(.5,w-5),d.far=g+5,d.updateProjectionMatrix();const m=c-f,x=h-v,M=t/Math.max(m,x),S=Math.min(t,Math.max(256,Math.ceil(m*M/64)*64)),D=Math.min(t,Math.max(256,Math.ceil(x*M/64)*64));e.shadow.mapSize.set(S,D),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const z=d.far-d.near,b=Math.max(m,x)/t;return e.shadow.bias=-.05/z,e.shadow.normalBias=b*2.6,e.shadow.radius=1,Pe.uPcss.value.set(z,b,2*Math.tan(.265*Math.PI/180),14),{range:z,texelM:b}}const I1="villacana-pilot-settings-v2";class _1{constructor(o={}){te(this,"value");te(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem(I1)??"{}")}catch{}this.value={...y1,...t,...o},this.value.quality in E0||(this.value.quality=y1.quality)}set(o,t){if(this.value[o]!==t){this.value[o]=t;try{localStorage.setItem(I1,JSON.stringify(this.value))}catch{}for(const s of this.listeners)s(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function xi(){const{scene:e}=await new Ns().loadAsync(sa("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(v0.x,v0.soil-.012,v0.z),e.rotation.y=v0.turn*Math.PI/180,e.traverse(o=>{var n;if(!(o instanceof je))return;const t=o.material,s=t.name==="banana-leaf";o.material=Ue({key:t.name,params:{side:Jt,map:t.map,alphaTest:t.alphaTest},translucency:s,alphaTest:t.alphaTest,uniforms:{uAtlas:{value:t.map},uGlow:{value:t.emissiveMap??t.map}},surface:`
uniform sampler2D uAtlas;
uniform sampler2D uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  vec4 texel=texture2D(uAtlas,uv);
  s.alpha=texel.a;
  s.emissive=texture2D(uGlow,uv).rgb*${(t.emissive.r*8).toFixed(3)};
  s.trans=${s?"0.6":"0.0"};
  s.rough=0.62;
  return s;
}`}),o.castShadow=o.receiveShadow=!0,(n=t.normalMap)==null||n.dispose(),o.material.addEventListener("dispose",()=>{var r;return(r=t.emissiveMap)==null?void 0:r.dispose()}),t.dispose()}),e}function bi(e,o){const t=Ye(2446),s=o(e.bark),n=o(Ue({key:"e1-garden",params:{side:Jt},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),r=s1(t,.65,(c,v,h,p,w)=>Je(s,c,v,h,p,w),(c,v,h,p,w,g,m)=>{const x=new K(-Math.sin(v),0,Math.cos(v)).multiplyScalar(p*.5),M=c.clone().add(new K(Math.cos(v)*h,w-g,Math.sin(v)*h)),S=c.clone().lerp(M,.48);S.y+=g*.26,n.seed=m,n.quad(pt(c),pt(S.clone().add(x)),pt(M),pt(S.sub(x)))}),{pollardedTree:a,floweringShrub:u,lantern:d}=p1.furtherNorthLawn,l=Se(a.s,a.o,Le+1.78);Je(s,Se(a.s,a.o,Le),l,.21,.16,9);for(let c=0;c<7;c++){const v=Se(a.s+.48*Math.cos(c*2.4),a.o+.46*Math.sin(c*2.4),Le+2.25+t()*.44);Je(s,l,v,.11,.064,8),r.shrub(v,c,.42,.21)}r.shrub(Se(u.s,u.o,Le),u.s,u.height,u.radius,1.2);for(const c of[-1,1])r.climber(Se(104.2+c*.83,-4.35,Le),Se(104.2+c*.76,-4.38,1.43),Se(104.2+c*1.63,-4.39,1.83),1.25);const i=o(e.ironGreen);Je(i,Se(d.s,d.o,Le),Se(d.s,d.o,d.height+Le),.048,.033,10),Je(i,Se(d.s,d.o,d.height+Le),Se(d.s,d.o,d.height+Le+.08),.09,.2,8),Je(o(e.ceramicWhite),Se(d.s,d.o,d.height+Le+.08),Se(d.s,d.o,d.height+Le+.35),.15,.21,8),Je(i,Se(d.s,d.o,d.height+Le+.35),Se(d.s,d.o,d.height+Le+.55),.26,.017,8);const f=o(e.timberGreen);for(const c of p1.candelabraCacti.items){const v=Se(c.s,c.o,.88);Je(s,Se(c.s,c.o,-.36),v,c.trunkRadius,c.trunkRadius*.68,9);for(let h=0;h<22;h++){const p=h*2.4,w=(.12+.32*t())*c.spread,g=c.s+Math.cos(p)*w,m=c.o+Math.sin(p)*w*.68,x=Se(g,m,1.5+t()*.61),M=Se(g,m,c.height-.9*t());Je(f,v,x,.105,.086,6),Je(f,x,M,.091,.045,6);const S=Se(g+.19*Math.cos(p),m+.19*Math.sin(p),x.y+.35);Je(f,x,S,.071,.056,6),Je(f,S,Se(g+.19*Math.cos(p),m+.19*Math.sin(p),M.y-.26),.055,.027,6)}}return r}const yi=()=>Ue({key:"e1-clay",surface:rs+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  vec2 p=cervantesPosition(wp.xz);
  bool east=p.x>=96.6;
  vec2 grid=vec2(p.x-(east?96.6:93.6),p.y+(east?.2:.02));
  float fw=clamp(pfwidth(grid),.0004,.06);
  Tile t=tileLattice(grid,vec2(.4),0.);
  float noise=vnoise2(p*154.);
  float cut=(.318-abs(t.local.x)-abs(t.local.y))*.7071;
  float edge=east ? (cut<0.?-cut:min(cut,t.edge)) : t.edge;
  float id=hash21(t.id);
  vec3 clay=mix(vec3(.39,.151,.077),vec3(.62,.321,.19),id);
  if(east && cut<0.) clay=vec3(.43,.225,.137);
  float face=smoothstep(.004-fw*.45,.008+fw*.45,edge+.004*(noise-.5));
  float grain=fbm2(p*6.+id);
  clay*=.74+.36*grain+.19*noise;
  vec3 mortar=vec3(.37,.329,.276)*(.65+.66*noise);
  s.albedo=mix(mortar,clay,face);
  float band=min(abs(p.x-93.6),abs(p.x-96.6));
  if(band<.058 || p.x<93.6 && abs(p.y)>.825 ||
     p.x<93.6 && p.x>91.2 && abs(p.y+.02)<.018 ||
     abs(p.x-71.7)<.105) {
    s.albedo=vec3(.46,.426,.368)*(.59+.83*vnoise2(p*235.));
    face=0.;
  }
  s.height=face*.003+noise*.001;
  s.rough=.91-.21*face;
  return s;
}`});function Mi(e,o){const t=new Gt;t.name="E1";const s=new Map;function n(h){return s.has(h)||s.set(h,new _e),s.get(h)}function r(h,p,w){const[g,m]=Mt(h,p);return[g,w,m]}function a(h,p,w,g,m,x,M,S=M){Ft(n(h),[r(p,g,M),r(p,m,M),r(w,m,S),r(w,g,S)],0,x)}const u=n(o),d=[[V0,0],[V0+.5,-.012],[90.8,-.012],[93.1,Le-.014],[128,Le-.014],[130,0]];for(let h=1;h<d.length;h++){const[p,w]=d[h-1],[g,m]=d[h];u.quad(r(p,-6,0),r(p,-5,w),r(g,-5,m),r(g,-6,0)),u.quad(r(p,-5,w),r(p,2,w),r(g,2,m),r(g,-5,m)),u.quad(r(p,2,w),r(p,3,0),r(g,3,0),r(g,2,m))}a(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const l=yi();a(l,V0,ro,-.95,.95,-.4,0),a(l,ro,vo,io,.95,-.4,0,Le);for(const[h,p]of[ro,z0[1],z0[0]].entries()){const w=[z0[1],z0[0],vo][h],g=j0((p+w)/2,-.4);a(e.stucco,p,w,-.95,io,-.4,g-.032);const m=h===2?w:w-.085;a(l,p,m,-.95,io,g-.032,g),m<w&&a(e.junctionStone,m,w,-.95,io,g-.032,g)}a(l,vo,96.6,-.95,.95,-.4,Le),a(l,94.6,96.6,-2,-.95,-.4,Le),a(l,96.6,128,-.95,.95,-.4,Le),a(e.lawn,96.6,110.75,-4.8,-.95,-.4,Le);const i=pn.gardenWall;a(e.stucco,...I0(i.s),-4.76,-4.54,-.4,Le+i.heightStart,Le+i.heightEnd),a(e.stucco,...I0(i.s),-4.23,-4.07,-.4,Le+.15,Le+.38),a(e.stucco,V0,78.2,1.25,1.45,-.4,1.85),a(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+j0(93,.6));for(const h of[83.5,90]){a(e.timberDark,h-.47,h+.47,1.2,1.26,0,1.89);for(let p=0;p<8;p++)a(e.timber,h-.45+p*.114,h-.344+p*.114,1.18,1.21,.02,1.86)}for(let h=0;h<24;h++){const p=i.door.s-.575+h*.048,w=g=>Math.sqrt(Math.max(0,g*g-(p+.024-i.door.s)**2));a(e.painted,p,p+.048,-4.55,-4.46,Le,Le+1.58+w(.58)),Math.abs(p+.024-i.door.s)<.46&&a(e.timberDark,p,p+.047,-4.47,-4.44,Le,Le+1.49+w(.46))}const f=bi(e,n);for(const h of K1.planters){const[p,w]=h.s;if(p<71||w>sn)continue;const[g,m]=[...h.o].sort((S,D)=>S-D),x=S=>Math.max(j0(S,g),j0(S,m),j0(S,.5))+h.height,M=[p,ro,...z0.slice().reverse(),w].filter(S=>S>=p&&S<=w);for(let S=1;S<M.length;S++){const D=M[S-1],z=M[S];a(e.painted,D,z,g,m,-.4,x(D),x(z));const b=Math.min(.055,(m-g)*.2);a(e.soil,D+.025,z-.025,g+b,m-b,-.38,x(D)+.006,x(z)+.006);const T=h.height>.3||h.id==="cervantes-alberto-corner-bed";T&&h.coping!=="brick"&&a(e.foliageCore,D+.008,z-.008,g+.074,m-.074,Math.min(x(D),x(z)),x(D)+.89,x(z)+.89);const C=Math.ceil((z-D)/.5);for(let ee=0;ee<C;ee++){const Q=(ee+.5)/C,H=D+(z-D)*Q,re=Se(H,(g+m)/2,x(D)*(1-Q)+x(z)*Q);f.shrub(re,H,h.coping==="brick"?.36:T?1.16:.44,Math.min(.315,(m-g)*.4),T?0:1.25)}}h.coping==="brick"&&a(e.terracotta,p,w,g-.015,g+.135,x(p),x(p)+.038)}const c=pn.seatPillar;a(e.stucco,...I0(c.s),-1.8,-.95,-.4,Le+c.seatHeight),a(e.stucco,...I0(c.s),-1.8,-1.37,Le+c.seatHeight,Le+c.pillarHeight),a(e.stucco,118.56,119.29,-1.8,-1.37,Le+c.pillarHeight,Le+c.crestHeight),a(e.painted,119.4,119.426,-1.753,-1.412,Le+.54,Le+1.28),a(e.coping,119.426,119.431,-1.723,-1.442,Le+.57,Le+1.25),a(e.ceramicBlue,118.82,119.03,-1.37,-1.346,Le+1.15,Le+1.36);const v=pn.brickSteps;for(let h=0;h<v.risers;h++){const p=-.95-h*.28,w=Le+v.totalRise*(h+1)/v.risers;a(e.painted,...I0(v.s),p-.28,p,-.4,w-.036);for(let g=0;g<6;g++){const m=v.s[0]+g*.126;a(e.terracotta,m,m+.124,p-.28,p+.015,w-.036,w)}}a(e.terracotta,...I0(v.s),-2.18,-1.79,-.4,Le+v.totalRise);for(const[h,p]of s){const w=new je(p.build(),h);w.receiveShadow=!0,w.castShadow=h!==o,w.name="E1-"+h.name,t.add(w)}return t}function I0(e){return[e[0],e[1]]}function Si({x0:e,x1:o,z0:t,z1:s}){const n=new D0([[e,-s],[e,-t],[o,-t],[o,-s]].map(([r,a])=>new ut(r,a)));return n.holes.push(new aa([[71.7,-6],[130,-6],[130,3],[71.7,3]].map(([r,a])=>{const[u,d]=Mt(r,a);return new ut(u,-d)}))),new ra(n).rotateX(-Math.PI/2)}function ki(e){const o=new Gt;o.name="D2";const t=Ue({key:"dali-asphalt",surface:`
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
}`}),s=new Map;function n(m){return s.has(m)||s.set(m,new _e),s.get(m)}function r(m,x,M=p0(m)){const[S,D]=C0(m,x);return[S,M,D]}const a=[[-70,2],[-2,2],[...d0(...Mt(2,-1.03))],[...d0(...Mt(2,1.03))],[2,6.49],[44,6.49],[...d0(...Kt(0,-1))],[...d0(...Kt(0,1))],[...d0(...Kt(0,3.6))],[51,2],[105,2]];for(let m=1;m<a.length;m++){const[x,M]=a[m-1],[S,D]=a[m];n(t).quadUV(r(x,-2.4),r(S,-2.4),r(S,D),r(x,M),[x,-2.4],[S,-2.4],[S,D],[x,M]),n(e.stucco).quad(r(x,M),r(S,D),r(S,D,0),r(x,M,0))}function u(m,x,M,S,D,z,b){const[T,C]=C0((x+M)/2,(S+D)/2);n(m).obox(T,C,Oo.ax,Oo.az,M-x,D-S,z,b)}for(let m=-70;m<105;m++){const x=p0(m);u(e.painted,m,m+1,-2.46,-2.19,0,x+.12),u(e.stucco,m,m+1,-2.65,-2.4,x+.1,x+.42),u(e.foliageCore,m,m+1,-3.8,-2.36+.035*Math.sin(m*2),x+.4,x+1.96+.05*Math.sin(m))}const d=Ye(2269),l=new es(new $o(1,1),e.foliageCore,352),i=new ia;for(let m=0;m<16;m++){const x=-64+m*11+d()*3,M=6+d()*5;u(e.bark,x-.17,x+.17,-5.78,-5.44,0,M);for(let S=0;S<22;S++){const D=S*2.4,[z,b]=C0(x+Math.min(2.4,S*.23)*Math.sin(D),-5.6+Math.min(2.4,S*.23)*Math.cos(D));i.position.set(z,M-1.6+d()*3.6,b),i.scale.set(1.1+d(),1.35+d()*1.7,1.1+d()),i.rotation.set(.22*d(),D,.33*d()),i.updateMatrix(),l.setMatrixAt(m*22+S,i.matrix)}}l.name="D2-west-screen",l.castShadow=l.receiveShadow=!0,o.add(l);for(const[m,x]of[[-160,-24],[50,180]])n(e.lawn).quad(r(m,-35,-.12),r(x,-35,-.12),r(x,48,-.12),r(m,48,-.12));for(const[m,x]of[[-70,-2],[51,105]])n(e.lawn).quad(r(m,2),r(x,2),r(x,6.5),r(m,6.5));for(const m of[-69,103])u(e.lawn,m-1,m+1,2,14,0,.78),u(e.foliageCore,m-1,m+1,2,14,.79,2.55);for(let m=2;m<44;m++){const x=p0(m);if(u(e.painted,m,m+1,6.46,6.58,0,x+.1),m>=3&&m<40){const M=S=>p0(S)-.23*bo((35.5-S)/16,0,1);Ft(n(e.lawn),[r(m,6.58,x+.04),r(m+1,6.58,p0(m+1)+.04),r(m+1,9.1,M(m+1)),r(m,9.1,M(m))],0,0)}}for(const[m,x]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[M]=d0(m,x),S=6.78,D=p0(M);u(e.stucco,M-.14,M+.14,S-.14,S+.14,D-.04,D+.052);const z=(b,T,C,ee)=>u(b,M-T,M+T,S-T,S+T,D+C,D+ee);z(e.ironBlack,.1,0,.29),z(e.ironBlack,.049,.27,2.65),z(e.ironBlack,.17,2.65,2.72),z(e.lanternPane,.135,2.72,3.09);for(const b of[-.14,.14])for(const T of[-.14,.14])u(e.ironBlack,M+b-.013,M+b+.013,S+T-.013,S+T+.013,D+2.72,D+3.09);z(e.ironBlack,.2,3.09,3.15),z(e.ironBlack,.13,3.15,3.2)}for(const m of[-1,1]){const x=(T,C,ee)=>{const[Q,H]=Mt(T,C*m);return[Q,ee,H]},M=m<0?-2:2,S=x(2,1.08,.87),D=x(6.4,1.1,.94),z=r(M,6.49,.89),b=r(M,2,.87);if(m>0){const T=x(6.4,2.22,.938);Ft(n(e.lawn),[S,z,T,D],0,0)}else Ft(n(e.lawn),[b,S,D,z],0,0)}const[f,c]=a0,v=n(zs());function h(m,x,M=fs(m,x)){const[S,D]=Kt(m,x);return[S,M,D]}const p=n(e.painted),w=n(Ds()),g=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let m=1;m<g.length;m++){const x=g[m-1],M=g[m],S=Yo(x),D=Yo(M);if(v.quadUV(h(S,x),h(D,M),h(c,M),h(c,x),[S,x],[D,M],[c,M],[c,x]),M<=3.6){const z=(b,T)=>h(b,T,.88-.001*b);w.quad(z(J0,x),z(J0,M),z(D,M),m===1?z(D,M):z(S,x))}for(const[z,b]of[[S-.1,D-.1],[c,c]]){const T=(C,ee)=>h(C,ee,.93);p.quad(T(z,x),T(b,M),T(b+.1,M),T(z+.1,x)),p.quad(h(z,x,0),h(b,M,0),T(b,M),T(z,x)),p.quad(T(z+.1,x),T(b+.1,M),h(b+.1,M,0),h(z+.1,x,0)),m===1&&p.quad(h(z,x,0),T(z,x),T(z+.1,x),h(z+.1,x,0)),m===g.length-1&&p.quad(T(b,M),h(b,M,0),h(b+.1,M,0),T(b+.1,M))}}Ft(n(e.lawn),[h(0,5.3,.41),h(0,10,.41),h(2.9,10,.41),h(2.9,5.3,.41)],0,0),Ft(n(e.lawn),[h(0,3.6,.83),h(0,5.3,.83),h(f-.1,5.3,.83),h(f-.1,3.6,.83)],0,0),n(e.stucco).quad(h(f,5.3),h(f,5.3,0),h(c,5.3,0),h(c,5.3)),w.quad(h(0,3.6,.88),h(0,3.6,0),h(f-.1,3.6,0),h(f-.1,3.6,.88)),w.quad(h(0,1,0),h(0,3.6,0),h(0,3.6,.88),h(0,1,.88));for(const[m,x]of s){const M=new je(x.build(),m);M.name="D2-"+m.name,M.receiveShadow=!0,M.castShadow=m!==t&&x!==v,o.add(M)}return o}function zi(e,o,t,s){const n=e.outline,r=n.length;function a(m,x){return n.map(([M,S],D)=>{const z=n[(D+r-1)%r],b=n[(D+1)%r],[T,C]=n0(M-m*Math.sign(b[1]-z[1]),S+m*Math.sign(b[0]-z[0]));return[T,x,C]})}const u=e.height,d=e.wall,l=u-.052,i=a(.012,0),f=a(.012,u-.04),c=a(0,u-.04),v=a(0,u),h=a(d,u),p=a(d,l);function w(m,x,M){for(let S=0;S<r;S++){const D=(S+1)%r;m.quad(x[S],M[S],M[D],x[D])}}w(o,i,f),w(t,f,c),w(t,c,v),w(t,v,h),w(o,h,p);function g(m,x,M){const S=x.map(D=>m.vertex(D,[0,M,0],D[0],D[2]));for(const[D,z,b]of tn.triangulateShape(x.map(([T,,C])=>new ut(T,C)),[]))m.tri(S[D],S[M>0?b:z],S[M>0?z:b])}return g(s,p,1),g(o,i,-1),l}function Pi(e,o,t,s){const{width:n,bottom:r,height:a,projection:u,bars:d,mid:l,frame:i}=e;function f(p,w,g,m,x,M,S){const D=(z,b)=>{const[T,C]=oe(i,l+z,-b);return[T,S,C]};Ft(p,[D(w,x),D(w,m),D(g,m),D(g,x)],S-M)}const c=n/2,v=u,h=r+a;f(s,-c-.07,c+.07,0,v+.035,r-.055,r),f(o,-c,c,0,.038,r,h);for(const p of[-c,0,c])f(o,p-.025,p+.025,.038,.073,r,h);for(let p=r+.045;p<h-.05;p+=.088)for(const w of[-1,1]){const g=w*c/2;f(o,g-c/2+.028,g+c/2-.028,.038,.06,p,p+.078)}for(let p=0;p<d;p++){const w=-c+p*n/(d-1);f(t,w-.012,w+.012,v-.012,v+.012,r,h)}for(const p of[-1,1]){const w=p*c;f(t,w-.012,w+.012,v/2-.012,v/2+.012,r,h);for(const g of[r+.04,r+.48,h-.1])f(t,w-.016,w+.016,.065,v-.012,g,g+.03)}for(const p of[r+.04,r+.48,h-.1])f(t,-c-.025,c+.025,v+.012,v+.04,p,p+.03)}function Di(e,o){const t=new Gt;t.name="MP2";const s=new Map;function n(i){return s.has(i)||s.set(i,new _e),s.get(i)}const r=new _e,a=n("bark");function u(i,f,c,v,h,p,w){const g=new K(Math.cos(f),0,Math.sin(f)),m=new K(-g.z,0,g.x);r.seed=w;const x=(M,S)=>pt(i.clone().addScaledVector(g,c*M).addScaledVector(m,v*S).add(new K(0,h*M-p*M*M-.26*v*Math.abs(S),0)));for(const M of[-1,1])r.quad(x(0,0),x(.48,0),x(.48,M),x(0,M*.03)),r.quad(x(.48,0),x(1,0),x(1,M*.035),x(.48,M))}for(const i of Aa){const f=zi(i,n("stucco"),n("coping"),n("soilMound")),c=i.planting;for(let v=0,h=c.along[0];h<=c.along[1]+1e-6;h+=c.spacing,v++){const p=Ye(y0(i.id+"-"+v)),[w,g]=n0(h,c.across),m=new K(w,f-.009,g);if(c.kind==="mixed"&&v%2)for(let x=0;x<30;x++)u(m,x*2.4,.09+.16*p(),.012+.015*p(),.34+.37*p(),.075+.22*p(),.35+.35*p());else{const x=s1(p,o,(S,D,z,b,T)=>Je(a,S,D,z,b,T),u),M=c.scale*(i.id==="south-lane-right-far-bed"&&v===0?.42:.68);x.shrub(m,p()*6.28,c.scale*c.heightScale*(.93+.16*p()),M)}}}for(const i of ls)Pi(i,n("timberDark"),n("ironBlack"),n("terracotta"));const d=Ue({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});d.side=Jt;function l(i,f,c){const v=new je(f.build(),c);v.name="MP2-"+i,v.castShadow=v.receiveShadow=!0,t.add(v)}l("leaves",r,d);for(const[i,f]of s)l(i,f,e[i]);return t.userData.dispose=()=>{t.removeFromParent();for(const i of t.children)i instanceof je&&i.geometry.dispose();d.dispose()},t}const $n=.026,As=46,g0=As*$n/2;function Ti(e,o){const t=document.createElement("canvas");t.width=1536,t.height=192;const s=t.getContext("2d");s.fillStyle="#151814",s.fillRect(0,0,1536,192),s.fillStyle="#fff4db",s.textAlign="center",s.font="156px serif";const n=new e1(t);n.colorSpace=ts;const r=Jo(n,new ze(.95,.94,.89),"W1-letters"),a=[],u=[],d=[];let l=13.21,i=0;for(const v of"CALLE DE MIGUEL"){if(v===" "){l-=.09;continue}s.fillText(v,(i+.5)*116,149,88),o("ironBlack",l-.04,l+.04,.97,.991,1.976,2.15);for(const[p,w]of[[0,1],[1,1],[0,0],[1,0]])a.push(...pt(Se(l+(.5-p)*.079,.968,2.063+(w-.5)*.167))),u.push((i+p)*116/1536,w);const h=i*4;d.push(h,h+2,h+1,h+2,h+3,h+1),l-=.085,i++}const f=new Ot;f.setAttribute("position",new ot(a,3)),f.setAttribute("uv",new ot(u,2)),f.setAttribute("aSeed",new ot(new Array(a.length/3).fill(0),1)),f.setIndex(d),f.computeVertexNormals(),r.side=Jt;const c=new je(f,r);c.name="W1-sign",c.receiveShadow=!0,e.add(c)}function Ei(e,o,t,s){const n=t("ironBlack"),r=t("ironGreen");function a(l,i,f,c){const v=c/2;o("lanternPane",l-v*.82,l+v*.82,i-v*.82,i+v*.82,f,f+c*1.32);for(const p of[-1,1])for(const w of[-1,1]){const g=Se(l+p*v*.78,i+w*v*.78,f),m=Se(l+p*v,i+w*v,f+c*1.35);Je(n,g,m,.01),Je(n,m,Se(l,i,f+c*1.87),.018)}o("ironBlack",l-v*.86,l+v*.86,i-v*.86,i+v*.86,f-.014,f+.014),o("ironBlack",l-v*1.15,l+v*1.15,i-v*1.15,i+v*1.15,f+c*1.31,f+c*1.36);const h=(p,w,g)=>pt(Se(l+(p===0||p===3?-w:w),i+(p<2?-w:w),f+c*g));for(let p=0;p<4;p++){const w=(p+1)%4;n.quad(h(w,v*1.15,1.36),h(p,v*1.15,1.36),h(p,.018,1.86),h(w,.018,1.86))}Je(n,Se(l,i,f+c*1.72),Se(l,i,f+c*2.07),.035,.012)}function u(l,i,f,c,v){const h=l-f/2,p=l+f/2;o("painted",h-.055,p+.055,i-.19,i+.08,c-.19,c),o("terracotta",h-.05,p+.05,i-.205,i+.12,c,c+.032),o("painted",h-.07,p+.07,i-.18,i+.08,v,v+.085),o("painted",h-.105,p+.105,i-.21,i+.04,v+.085,v+.14);const w=Math.round(f/.109);for(let g=0;g<=w;g++){const m=h+g*f/w;o("ironGreen",m-.009,m+.009,i-.169,i-.15,c+.03,v)}for(const g of[c+.08,c+.48,c+.56,v-.55,v-.47,v-.04]){o("ironGreen",h-.012,p+.012,i-.178,i-.153,g,g+.021);for(const m of[h,p])o("ironGreen",m-.011,m+.011,i-.16,i+.06,g,g+.021)}}s.forEach(({s:l,face:i,width:f,sill:c,head:v},h)=>{if(h)for(const w of[-1,1]){const g=l+w*f*.25;o("timberBench",g-f*.245,g+f*.245,i+.077,i+.122,c,v);for(const m of[-1,1]){const x=g+m*(f*.25-.032);o("timberDark",x-.029,x+.029,i+.047,i+.079,c,v)}for(let m=c+.09;m<v-.05;m+=.055)o("timberDark",g-f*.25+.061,g+f*.25-.061,i+.064,i+.08,m,m+.043)}if(!h){o("timberBench",l-.405,l+.405,i+.092,i+.122,c,v),o("timber",l-.322,l+.322,i+.07,i+.092,c+.092,v-.1),o("timberBench",l-.295,l+.295,i+.062,i+.07,c+.123,v-.128);for(const g of[-1,1]){const m=l+g*.37;o("timberDark",m-.036,m+.036,i+.035,i+.1,c,v)}for(let g=0;g<48;g++){const m=l-.48+g*.02;o("painted",m,m+.02,i-.064,i+.014,c-.15-.045*Math.sin(Math.PI*(g%12)/12),c)}o("terracotta",l-.5,l+.5,i-.052,i+.119,c-.044,c+.011);for(const g of[-1,1]){const m=l+g*(f/2+.055);o("painted",m-.055,m+.055,i-.047,i+.02,c-.14,v+.043)}const w=[[l-g0,v]];for(let g=0;g<As;g++){const m=g*$n-g0,x=l+((g+1)*$n-g0),M=2.59+.122*Math.cos(5.1*m);w.push([l+m,M],[x,M]),o("painted",l+m,x,.804,1.32,M-.006,M+.065),o("coping",l+m,x,.846,.99,M-.043,M-.005)}w.push([l+g0,v]),Vn(t("stucco"),T0,.985,1.26,w);return}o("stucco",l-f/2,l+f/2,i,i+.047,c,c+.49),o("stucco",l-f/2,l+f/2,i,i+.047,v-.23,v),o("terracotta",l-f/2,l+f/2,i-.02,i+.06,c+.49,c+.515),o("stucco",l-f/2-.035,l+f/2+.035,i-.148,i+.005,0,c-.19),o("painted",l-f/2-.05,l+f/2+.05,i-.175,i-.14,0,.756),u(l,i,f,c,v),o("timberDark",l-.48,l+.48,i-.011,i+.025,4.18,5.54),u(l,i,.96,4.18,5.54);const p=l+.99;o("ironBlack",p-.05,p+.05,i-.045,i+.02,2.42,2.86),Je(n,Se(p,i,2.56),Se(p,i-.45,2.56),.017);for(let w=0;w<22;w++){const g=m=>Se(p,i-.22+.17*Math.cos(m),2.44+.12*Math.sin(m));Je(n,g(w*.237),g((w+1)*.237),.008)}for(const w of[.093,.303]){const g=m=>Se(p,i-w+.072*Math.cos(m)*(1-m/10),2.485+.067*Math.sin(m)*(1-m/10));for(let m=0;m<20;m++)Je(n,g(.3*m),g(.3*(m+1)),.006)}a(p,i-.44,2.565,.225)}),Ti(e,o);for(const[l,i,f]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",l,i,f-.032,f,3.52,3.6),o("stucco",l,i,f-.12,1.93,6.23,6.36),o("coping",l,i,f-.19,f-.12,6.29,6.36);const c=Math.ceil((i-l)/.166);for(let v=0;v<c;v++){const h=l+(v+.5)*(i-l)/c;Je(t("roof"),Se(h,f-.2,6.39),Se(h,1.95,6.54),.083,.071,10)}}Je(t("painted"),Se(19.63,1.046,.59),Se(19.63,1.046,6.28),.044);for(const l of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,l,l+.029),Je(r,Se(19.63,1.046,l),Se(19.63,1.046,l+.029),.05,.05,10);for(let l=0;l<30;l++){const i=-1.93+l*.031,f=2.02+.14*Math.sin(l*Math.PI/30);o("stucco",8.84,9.16,i,i+.031,1.97,f),o("painted",8.8,9.2,i,i+.031,f-.01,f+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),Je(r,Se(9.58,-1.88,1.05),Se(9.58,-1.88,3.58),.057,.034,10),Je(r,Se(9.58,-1.88,1.05),Se(9.58,-1.88,1.37),.14,.07,10),a(9.58,-1.88,3.57,.29);for(let l=0;l<=30;l++){const i=-.905+l*.0314;o("steel",10.046,10.152,i,i+.006,.577,.581)}for(let l=0;l<3;l++)for(let i=0;i<2;i++)o("ironBlack",10.11+l*.06,10.14+l*.06,-1.26+.11*i,-1.17+.11*i,.578,.581);function d(l,i,f,c,v,h){const p=(m,x)=>pt(Se(m,x,U0(m)+h)),w=[p(i,c),p(i,v),p(f,v),p(f,c)];t(l).quad(w[0],w[1],w[2],w[3]);const g=h<=.005?h+.001:h-.0049;for(let m=0;m<4;m++){const x=w[m],M=w[(m+1)%4];t(l).quad([x[0],x[1]-g,x[2]],[M[0],M[1]-g,M[2]],M,x)}}d("ironBlack",8.51,8.89,-.514,-.124,.003),d("pot",8.52,8.88,-.503,-.137,.005);for(let l=0;l<19;l++)d("terracotta",8.535+.018*l,8.539+.018*l,-.49,-.15,.006);d("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[l,i,f,c]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const v=i-c/2,h=i+c/2,p=l-f/2,w=l+f/2;if(d("ironBlack",p,w,v,h,.003),d(l<15?"coping":"ironGreen",p+.012,w-.012,v+.012,h-.012,.005),l>15){for(let g=v+.025;g<h-.018;g+=.016)d("ironBlack",p+.018,w-.018,g,g+.005,.0065);if(l<29)for(let g=p+.025;g<w-.018;g+=.022)d("ironBlack",g,g+.004,v+.018,h-.018,.0075);for(const g of[-.019,.019])d("ironBlack",l-.01,l+.01,i+g-.015,i+g+.015,.009)}else d("ironBlack",l-.013,l+.013,i-.011,i+.011,.007)}}const F1=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function Ci(e,o){const t=new Gt;t.name="W1";const s=new Map;function n(h){return s.has(h)||s.set(h,new _e),s.get(h)}const r=(h,p,w)=>{const[g,m]=h===nn?t1(p):Mt(h,p);return[g,w,m]},a=(h,p,w,g,m,x,M)=>{if(h==="coping"){Ft(n(h),[r(p,g,M),r(p,m,M),r(w,m,M),r(w,g,M)],M-x);return}const[S,D]=Mt((p+w)/2,(g+m)/2);x>0&&n(h).quad(r(p,g,x),r(w,g,x),r(w,m,x),r(p,m,x)),n(h).obox(S,D,T0.ax,T0.az,w-p,m-g,x,M)};function u(h,p,w,g=!0){const m=new je(p.build(),w);m.name=h,m.receiveShadow=!0,m.castShadow=g,t.add(m)}const d=new _e;for(let h=1;h<O0.length;h++){const[p,w]=O0[h-1],[g,m]=O0[h],x=h===4?1.12:1.03;d.quad(r(p,-x,w),r(p,x,w),r(g,x,m),r(g,-x,m));for(const M of[-1,1]){if(M<0&&p===10.1)continue;const S=x*M,D=[r(p,S,0),r(g,S,0),r(g,S,m),r(p,S,w)];M<0&&D.reverse(),n("stucco").quad(D[0],D[1],D[2],D[3])}}const l=n("stucco");d.quad(r(10.1,-1.5,.57),r(10.1,-1.03,.57),r(11.5,-1.03,.57),r(11.5,-1.5,.57)),l.quad(r(11.5,-1.5,0),r(10.1,-1.5,0),r(10.1,-1.5,.57),r(11.5,-1.5,.57));function i(h,p,w,g){l.quad(r(h,p,0),r(h,w,0),r(h,w,g),r(h,p,g))}i(2,-1.03,1.03,.85),i(11.5,-1.12,-1.5,.57),i(11.5,1.03,1.12,.57),u("W1-paving",d,o,!1),a("stucco",6.4,10.09,1,1.1,0,.98),a("lawn",6.4,9.99,1.1,2.22,0,.938),a("painted",9.99,10.09,1.1,2.22,0,.98),a("stucco",6.4,9.12,-2.38,-1.01,0,1.05),a("stucco",9.12,10.1,-1.11,-1.01,0,1.055),a("stucco",10,10.1,-2.38,-1.11,0,1.055),a("lawn",9.12,10,-2.38,-1.11,0,1.018),a("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),a("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),a("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),a("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),a("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const h of[-1,1]){const p=h<0?-1.08:.99,w=p+.09,g=n("painted"),m=U0(2)+.023,x=U0(6.4)+.023;g.quad(r(2,p,m),r(2,w,m),r(6.4,w,x),r(6.4,p,x));for(const[M,S,D]of[[2,6.4,w],[6.4,2,p]])g.quad(r(M,D,0),r(S,D,0),r(S,D,U0(S)+.023),r(M,D,U0(M)+.023));g.quad(r(2,p,0),r(2,w,0),r(2,w,m),r(2,p,m)),g.quad(r(6.4,w,0),r(6.4,p,0),r(6.4,p,x),r(6.4,w,x))}a("ironBlack",10.045,10.155,-.91,.045,.565,.578),a("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),a("stucco",11.5,13.5,-2.11,-1.89,0,2.3),a("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const f=(h,p,w,g)=>({left:Mt(h,p),right:Mt(h,w),base:0,top:g});A1(n("painted"),[f(11.5,-.99,-.91,.707),f(24.95,-.99,-.91,.707),f(25.78,-.878,-.758,.8)]),A1(n("soil"),[f(11.5,-1.9,-.94,.69),f(24.95,-1.9,-.94,.69),f(25.78,-1.9,-.82,.69),f(29.65,-1.9,-.82,.69)]),a("painted",11.49,11.6,-1.89,-.99,0,.707),a("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),a("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),a("coping",11.49,11.75,.96,3.31,2.49,2.535),a("coping",11.75,13.652,.96,1.29,2.49,2.535),a("coping",14.848,15.42,.96,1.29,2.49,2.535);function c(h,p,w,g){const{s:m,face:x,width:M,sill:S,head:D}=F1[h],z=m-M/2,b=m+M/2,T=h===0?1.26:1.91;h===0?Vn(n("stucco"),T0,x,T,[[p,0],[w,0],[w,g],[m+g0,g],[m+g0,D],[b,D],[b,S],[z,S],[z,D],[m-g0,D],[m-g0,g],[p,g]]):Vn(n("stucco"),T0,x,T,[[p,0],[w,0],[w,g],[p,g]],[[[z,S],[b,S],[b,D],[z,D]]]),a("timberDark",z,b,x+.12,x+.18,S,D),h&&a("painted",p,w,x-.05,x,0,.81)}c(0,11.52,15.42,2.49),c(1,15.42,19.72,6.26),c(2,19.72,25.65,6.26),a("stucco",11.52,11.72,1.26,3.28,0,2.49);const v=new je(new Wt(.48,1.05,v0.soil,20),e.soilMound);v.name="W1-Musa-bed",v.position.set(v0.x,v0.soil/2,v0.z),v.receiveShadow=!0,t.add(v),Ei(t,a,n,F1),t.userData.dispose=()=>{t.removeFromParent(),t.traverse(h=>{var p;h instanceof je&&(h.geometry.dispose(),(h.name.startsWith("banana-")||h.name==="W1-sign")&&((p=h.material.map)==null||p.dispose(),h.material.dispose()))})};for(const[h,p]of s)u("W1-"+h,p,e[h]);return t}const S0=.051;function Ai(e){const o=new Gt;o.name="Eva-steps",o.position.set(At.ox,0,At.oz),o.rotation.y=Math.atan2(-At.az,At.ax);const t=new _e,s=new _e,[n,r]=Ne.across;Ne.risers.forEach((d,l)=>{const i=Ne.risers[l+1]??Ne.end,f=.5*(l+1)/Ne.risers.length,c=f-S0;t.box(d,0,n,i,c,r),s.box(d,c,n,d+S0,f,r),s.quad([d+S0,c,n],[d+S0,f,n],[i,f,n],[i,c,n]),s.quad([i,c,r],[i,f,r],[d+S0,f,r],[d+S0,c,r]),s.quad([i,c,n],[i,f,n],[i,f,r],[i,c,r])});function a(d,l,i){const f=(p,w)=>t.vertex([p,w,d],[0,0,i],p,w),c=f(0,0),v=f(l,0),h=f(l,.5*l/Ne.end);t.tri(c,i>0?v:h,i>0?h:v)}a(-.64,Ne.end,-1),a(n,Ne.risers[0],1);for(const[d,l]of[[-1.05,-.64],[r,1.05]])t.quad([Ne.end,0,d],[Ne.end,0,l],[Ne.end,.5,l],[Ne.end,.5,d]);const u=Ue({key:"eva-stone",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  float grit=vnoise2(uv*180.);
  float patchy=fbm2(uv*18.);
  float chips=smoothstep(.57,.8,vnoise2(uv*64.)+.12*grit);
  s.albedo=mix(vec3(.105,.098,.083),vec3(.50,.464,.39),patchy)*(.65+.54*grit);
  s.albedo*=1.-.46*chips;
  s.height=.003*patchy+.001*grit-.003*chips;
  s.rough=.92;
  return s;
}`});for(const d of[new je(t.build(),e.painted),new je(s.build(),u)])d.name=d.material===u?"Eva-stone":"Eva-risers",d.castShadow=d.receiveShadow=!0,o.add(d);return o}const Qo=An.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),Gi="elena-south-lawn-west-wall",k0=(e,o)=>rt(e,[o[0]-e[0],o[1]-e[1]]),Vo=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function f0(e){return(o,t,s,n,r,a,u)=>{const[d,l]=oe(e,(t+s)/2,(n+r)/2);o.obox(d,l,e.ax,e.az,Math.abs(s-t),Math.abs(r-n),a,u)}}function Pn(e,o,t,s){for(let n=1;n<o.length;n++){const r=o[n-1],a=o[n];f0(k0(r,a))(e,-.012,Vo(r,a)+.012,-t/2,t/2,0,s)}}function Dn(e,o,t,s,n=!1,r=!1){const a=t/2,u=Math.min(.02,a*.68),d=o.map(([c,v])=>new ut(c,v)),l=[],i=(c,v,h=0)=>{const p=[],w=(g,m,x,M)=>p.push(e.vertex([c.x-v.y*g,m>0?m+h:0,c.y+v.x*g],[-v.y*x,M,v.x*x],g,m));w(-a,0,-1,0);for(const g of[-1,1])for(let m=0;m<=5;m++){const x=(g<0?m:5-m)*Math.PI/10;w(g*(a-u+u*Math.cos(x)),s-u+u*Math.sin(x),g*Math.cos(x),Math.sin(x))}w(a,0,1,0),l.push(p)},f=d.length;d.forEach((c,v)=>{const h=c.clone().sub(d[(v+f-1)%f]).normalize(),p=d[(v+1)%f].clone().sub(c).normalize();if(!n&&(v===0||v===f-1)){if(i(c,v===0?p:h,r&&v===0?Ie:0),r&&v===0){const M=$e(lt,c.x,c.y)[0],S=p.x*lt.ax+p.y*lt.az;i(c.clone().addScaledVector(p,(bt-M)/S),p,Ie)}return}const w=Math.atan2(h.cross(p),h.dot(p));if(Math.abs(w)<.001){i(c,p);return}const g=a+.006,m=c.clone().addScaledVector(h,-g*Math.tan(Math.abs(w)/2)),x=m.clone().addScaledVector(new ut(-h.y,h.x),Math.sign(w)*g);for(let M=0;M<=10;M++){const S=w*M/10,D=m.clone().rotateAround(x,S),z=r&&v===1?Ie*$e(lt,D.x,D.y)[0]/bt:0;i(D,new ut(Math.cos(h.angle()+S),Math.sin(h.angle()+S)),z)}}),n&&l.push(l[0]);for(let c=1;c<l.length;c++){const v=l[c-1],h=l[c];for(let p=1;p<v.length;p++)e.tri(v[p-1],v[p],h[p]),e.tri(v[p-1],h[p],h[p-1])}if(!n)for(const c of[l[0].slice().reverse(),l[l.length-1]]){const v=c.map(w=>e.pos.slice(w*3,w*3+3)),h=new K().subVectors(new K(...v[1]),new K(...v[0])).cross(new K().subVectors(new K(...v[v.length-1]),new K(...v[0]))).normalize(),p=v.map(w=>e.vertex(w,[h.x,h.y,h.z],0,w[1]));for(let w=2;w<p.length;w++)e.tri(p[0],p[w-1],p[w])}}function Ri(e,o,t,s,n){const r=new _e;for(const y of Qo)r.horizontal(y,.098);const a=new je(r.build(),o.lawn);a.name="elena-junction-lawns",a.receiveShadow=!0,t.add(a);const u=new _e;for(const y of An.borders){const F=y.id==="cervantes-elena-lawn-1-curb",N=F?[Qo[0][3],...y.points]:y.points;Dn(u,N,.106,.145,!1,F)}const d=An.regions.find(y=>y.id==="cervantes-lawn-door-path");e.terra.horizontal(d.ring,.006);for(const y of wo.planters)Dn(u,y.ring,y.wall,y.height,!0);Dn(u,[[5.02,.85],[0,.85],[-1.045,.85],[-1.045,1.17]].map(([y,F])=>oe(lt,y,F)),.14,.235,!1,!0);const i=new je(u.build(),o.lawnLime);i.name="elena-lawn-lime",i.receiveShadow=i.castShadow=!0,t.add(i);const f=(y,F,N,Y,ne)=>{const le=f0(y),de=F-N/2,ge=F+N/2,ae=Math.sign(ne);for(let fe=0;fe<10;fe++){const be=de+N*fe/10;le(e.timberDark,be,be+N/10-.004,ne,ne+ae*.033,.07,Y)}for(const fe of[de-.09,ge])le(e.painted,fe,fe+.09,ne,ne+ae*.085,0,Y+.12);le(e.painted,de-.1,ge+.1,ne,ne+ae*.12,Y,Y+.12),le(e.terra,de-.04,ge+.04,ne,ne+ae*.2,0,.1),le(e.ironB,ge-.17,ge-.08,ne+ae*.03,ne+ae*.094,1,1.046)};for(const y of Gn.walls.filter(F=>F.id.startsWith("elena-south-")))for(let F=1;F<y.points.length;F++){const N=y.points[F-1],Y=y.points[F],ne=k0(N,Y),le=Vo(N,Y),de=y.thickness/2,ge=f0(ne);ge(e.painted,0,le,-de,de,0,y.height),ge(e.painted,-.025,le+.025,-de-.03,de+.03,y.height,y.height+.065);for(const ae of y.doors){const[fe]=$e(ne,ae.at[0],ae.at[1]);fe>0&&fe<le&&f(ne,fe,ae.width,ae.height,-de)}for(const ae of c0.climbers.filter(fe=>fe.wall===y.id&&fe.segment===F-1)){const fe=ae.side==="west"?1:-1;n.push({p:oe(ne,ae.from,fe*de),q:oe(ne,ae.to,fe*de),n:[fe*ne.cx,fe*ne.cz],top:ae.height+.24,base:ae.height*.46})}if(y.id===Gi&&F===1){const ae=c0.sign;ae.plaques.forEach((fe,be)=>{const[Ae,ve]=oe(ne,ae.from+ae.plaqueWidth/2+be*(ae.plaqueWidth+ae.gap),-de);s.push({x:Ae,z:ve,y:ae.y,nx:-ne.cx,nz:-ne.cz,text:fe,w:ae.plaqueWidth})})}}for(const y of c0.facade){const F=f0(k0(y.face[0],y.face[1]));for(const N of y.boxes)F(e.painted,N.along[0],N.along[1],-N.out[1],-N.out[0],N.y[0],N.y[1])}const[c,v]=oe(It,c0.lamp.s,c0.lamp.o);for(const[y,F,N]of[[.14,0,.24],[.063,.24,2.11],[.22,2.11,2.16],[.28,2.45,2.49],[.2,2.49,2.55],[.08,2.55,2.61]])e.ironB.obox(c,v,It.ax,It.az,y,y,F,N);e.lantern.obox(c,v,It.ax,It.az,.17,.17,2.16,2.45);for(const y of[-.09,.09])for(const F of[-.09,.09]){const[N,Y]=oe(It,c0.lamp.s+y,c0.lamp.o+F);e.ironB.obox(N,Y,It.ax,It.az,.015,.015,2.16,2.46)}const{wall:h,pergola:p,steps:w}=Bt,[g,m]=h.points,x=k0(g,m);Pn(e.painted,h.points,h.thickness,h.height),Pn(e.painted,h.points,h.thickness+.05,.14),f(x,h.door.along,h.door.width,h.door.height,h.thickness/2);const[M,S]=p.points,D=k0(M,S),z=Vo(M,S),b=f0(D),T=p.depth/2,C=p.width/2;for(const y of[0,z])b(e.ironG,y-C/2,y+C/2,-.05,.05,0,p.height),b(e.ironG,y-C,y+C,-.08,.08,0,.18),b(e.painted,y-C,y+C,-T,T,p.height-.1,p.height+.04);const ee=new D0;ee.moveTo(-.1,0),ee.quadraticCurveTo(z/2,.36,z+.1,0),ee.lineTo(z+.1,.13),ee.quadraticCurveTo(z/2,.49,-.1,.13),ee.closePath();const Q=new N0(ee,{depth:.094,bevelEnabled:!1,curveSegments:24});Q.rotateY(-Math.atan2(D.az,D.ax));for(const y of[-T,0,T-.094]){const F=new je(Q,o.painted),[N,Y]=oe(D,0,y);F.position.set(N,p.height,Y),F.castShadow=F.receiveShadow=!0,t.add(F)}for(let y=0;y<=12;y++){const F=y/12,N=p.height+.105+.18*(1-(2*F-1)**2);b(e.timberDark,F*z-.022,F*z+.022,-T-.06,T+.06,N,N+.05)}const H=W0.planter,re=Hn;Pn(e.painted,[...re,re[0]],H.wall,H.height),e.coir.horizontal(re,H.height-.025);const V=f0(Mo);V(e.painted,0,w.risers[0],-.41,.41,-.04,.005),w.risers.forEach((y,F)=>{const N=w.risers[F+1]??w.end,Y=e0*(F+1)/w.count;V(e.painted,y,N,-.41,.41,0,Y),V(e.terra,y+.065,N,-.39,.39,Y,Y+.004)});const se=f0(At),ie=Qt.gatewayAlong,A=Qt.opening/2,W=.51+Qt.height;for(const y of[-1,1]){se(e.painted,ie-.15,ie+.15,y*A,y*(A+Qt.pierWidth),0,W);for(let F=0;F<=9;F++){const N=ie-.95+F*.09;se(e.ironG,N-.01,N+.01,y*.816,y*.842,.54,W-.08)}for(const F of[.54,.73,1.52,W-.3,W-.1])se(e.ironG,ie-.97,ie-.12,y*.807,y*.85,F,F+.03)}se(e.painted,ie-.15,ie+.15,-A-Qt.pierWidth,A+Qt.pierWidth,W,W+Qt.headHeight),se(e.painted,ie-.2,ie+.2,-A-.33,A+.33,W+Qt.headHeight,W+Qt.headHeight+.07);const X=W0.gateway,[he,ye]=X.points,me=k0(he,ye),Me=f0(me),Re=k0(W0.lane.from,W0.lane.to),We=-$e(Re,...he)[1]/(me.ax*Re.cx+me.az*Re.cz),[Qe,Be]=X.opening.map(y=>We+y),De=X.pier;Me(e.painted,0,Qe,-.125,.125,0,X.height),Me(e.painted,Be,Vo(he,ye),-.125,.125,0,X.height);for(const y of[Qe-De.width,Be])Me(e.painted,y,y+De.width,-.37/2,De.depth/2,0,De.height);Me(e.painted,Qe,Be,-.125,.125,X.height,De.height),Me(e.painted,Qe-.46,Be+.46,-.23,.23,De.height,De.height+.1);for(let y=0;y<14;y++)Me(e.ironB,Be-.042,Be,.11+y*.106,.126+y*.106,.05,1.95);for(const y of[.05,.88,1.92])Me(e.ironB,Be-.046,Be,.11,1.51,y,y+.04)}const Hn=[...W0.planter.ring,...Bt.cap.ring.slice(1,-1).reverse()];class Rt{constructor(o,t,s=!0){te(this,"mats",[]);te(this,"cols",[]);this.geo=o,this.mat=t,this.cast=s}add(o,t){this.mats.push(o.clone()),this.cols.push(t.clone())}build(o){if(!this.mats.length)return null;const t=new es(this.geo,this.mat,this.mats.length);for(let s=0;s<this.mats.length;s++)t.setMatrixAt(s,this.mats[s]),t.setColorAt(s,this.cols[s]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=o,t.computeBoundingSphere(),t}}function _o(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],t=[],s=[],n=[];for(const[u,d]of o)t.push(u,d,-Math.abs(u)*.35),s.push(u/e+.5,d),n.push(0,0,1);const r=[];for(let u=1;u<o.length-1;u++)r.push(0,u,u+1);const a=new Ot;return a.setAttribute("position",new ot(t,3)),a.setAttribute("normal",new ot(n,3)),a.setAttribute("uv",new ot(s,2)),a.setIndex(r),a.computeVertexNormals(),a}function Tn(e=.16,o=.5){const t=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],s=[],n=[];for(const[u,d]of t)s.push(u,d,-Math.abs(u)*o-d*d*.12),n.push(u/e+.5,d);const r=[];for(let u=1;u<t.length-1;u++)r.push(0,u,u+1);const a=new Ot;return a.setAttribute("position",new ot(s,3)),a.setAttribute("uv",new ot(n,2)),a.setIndex(r),a.computeVertexNormals(),a}function En(e=3){const o=[],t=[],s=[];for(let r=0;r<e;r++){const a=r/e*Math.PI*2,u=o.length/3,d=[[0,0,0]];for(let l=0;l<=6;l++){const i=(l/6-.5)*1.6,f=1-Math.abs(i)*.3,c=a+i*.55;d.push([Math.cos(c)*f,Math.sin(c)*f,.25+Math.abs(i)*.1])}for(const l of d)o.push(l[0],l[2],l[1]),t.push(.5+l[0]*.5,.5+l[1]*.5);for(let l=1;l<d.length-1;l++)s.push(u,u+l,u+l+1)}const n=new Ot;return n.setAttribute("position",new ot(o,3)),n.setAttribute("uv",new ot(t,2)),n.setIndex(s),n.computeVertexNormals(),n}function qi(e=22,o=.75){const t=[],s=[],n=[],a=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),s.push(.45,0,.55,0,.55,.3,.45,.3),n.push(a,a+1,a+2,a,a+2,a+3);for(let d=0;d<e;d++){const l=(d/(e-1)-.5)*Math.PI*1.25,i=Math.sin(l),f=Math.cos(l),c=.028,v=t.length/3,h=w=>-w*w*.18*(.6+Math.abs(l)),p=4;for(let w=0;w<=p;w++){const g=w/p,m=g*o,x=c*(1-g*.6),M=i*m,S=.55+f*m,D=h(g)+Math.abs(i)*.05*g;t.push(M-f*x,S+i*x,D,M+f*x,S-i*x,D-.01),s.push(0,g,1,g)}for(let w=0;w<p;w++){const g=v+w*2;n.push(g,g+1,g+3,g,g+3,g+2)}}const u=new Ot;return u.setAttribute("position",new ot(t,3)),u.setAttribute("uv",new ot(s,2)),u.setIndex(n),u.computeVertexNormals(),u}function Ii(e=2.6,o=34){const t=[],s=[],n=[],r=l=>new K(0,e*(.42*Math.sin(l*Math.PI*.62)-.3*l*l),-l*e),a=l=>r(Math.min(1,l+.01)).sub(r(Math.max(0,l-.01))).normalize();{const i=t.length/3;for(let f=0;f<=14;f++){const c=f/14,v=r(c),h=.035*(1-c*.8);t.push(v.x-h,v.y+.01,v.z,v.x+h,v.y+.01,v.z),s.push(.45,c,.55,c)}for(let f=0;f<14;f++){const c=i+f*2;n.push(c,c+1,c+3,c,c+3,c+2)}}const u=new K(0,1,0);for(let l=0;l<o;l++){const i=.1+l/o*.88,f=r(i),c=a(i);for(const v of[-1,1]){const h=(.7*Math.sin(Math.min(1,i*1.05+.08)*Math.PI)+.14)*(.9+.2*((l*7+(v>0?3:0))%5)/5),p=new K(v*.78,.3-i*.35,0).addScaledVector(c,.5).normalize(),w=t.length/3,g=3;for(let m=0;m<=g;m++){const x=m/g,M=f.clone().addScaledVector(p,h*x).addScaledVector(u,-.22*h*x*x),S=.042*(1-x*.75);t.push(M.x-c.x*S,M.y-c.y*S,M.z-c.z*S,M.x+c.x*S,M.y+c.y*S+.004,M.z+c.z*S),s.push(0,x,1,x)}for(let m=0;m<g;m++){const x=w+m*2;n.push(x,x+1,x+3,x,x+3,x+2)}}}const d=new Ot;return d.setAttribute("position",new ot(t,3)),d.setAttribute("uv",new ot(s,2)),d.setIndex(n),d.computeVertexNormals(),d}const L1=new Ut,j1=new ns,W1=new ca,N1=new K,U1=new K;function Ze(e,o,t,s,n,r,a,u,d){W1.set(n,r,a,"YXZ"),j1.setFromEuler(W1),N1.set(o,t,s),U1.set(u,u,u),L1.compose(N1,j1,U1),e.add(L1,d)}function mt(e,o=0){return o===1?new ze(G(e,.04,.075),G(e,.12,.2),G(e,.03,.055)):o===2?new ze(G(e,.09,.15),G(e,.18,.27),G(e,.045,.08)):new ze(G(e,.05,.11),G(e,.15,.27),G(e,.03,.065))}function no(e){return new ze(G(e,.55,.78),G(e,.015,.05),G(e,.2,.36))}function _i(e,o,t,s,n=[]){const r=new Gt;r.name="foliage";const a=Ye(20261212),u=new Rt(_o(),e.leaves),d=new Rt(_o(.55),e.leaves),l=new Rt(_o(.7),e.leaves),i=new Rt(En(3),e.bracts),f=new Rt(En(5),e.bracts,!1),c=new Rt(qi(),e.fronds),v=new Rt(Ii(),e.fronds),h=new Rt(Tn(.16),e.fronds),p=new Rt(Tn(.05,.2),e.leaves,!1),w=[],g=[],m=new Rt(En(3),e.bracts,!1),x=new Rt(_o(.5),e.bark,!1),M=new Rt(Tn(.035,.15),e.leaves,!0),S=Ye(4242),D=new _e,z=[],b=[],T=[],C=[],ee=[],Q=Math.max(.3,t),H=(k,P,R,I,U,O,q,j,Z=z)=>{const L=Math.hypot(I-k,U-P,O-R),B=new Wt(j,q,L,7,1,!0);B.translate(0,L/2,0);const ue=new K(I-k,U-P,O-R).normalize();B.applyQuaternion(new ns().setFromUnitVectors(new K(0,1,0),ue)),B.translate(k,P,R),Z.push(B)},re=(k,P,R,I,U)=>{const O=new $o(I,I>.3?2:1),q=O.getAttribute("position");for(let j=0;j<q.count;j++){const Z=new K().fromBufferAttribute(q,j),L=1+.055*Math.sin(18*Z.x+13*Z.y+22*Z.z+k);q.setXYZ(j,Z.x*L,Z.y*L*U,Z.z*L)}O.translate(k,P,R),w.push(O)},V=(k,P,R,I,U,O,q=u,j=.09,Z,L=a)=>{re(k,P,R,I*.94,.85);const B=Math.round(U*Q);for(let ue=0;ue<B;ue++){const pe=L()*2-1,E=L()*Math.PI*2,_=I*(.79+.14*Math.cbrt(L())),$=Math.sqrt(1-pe*pe)*Math.cos(E),ce=Math.sqrt(1-pe*pe)*Math.sin(E),J=k+$*_,we=P+pe*_*.85,Fe=R+ce*_;if(!(we<.02))if(Z&&L()<Z.frac)Ze(Z.sc,J,we,Fe,L()*6,L()*6,L()*6,Z.size*G(L,.7,1.3),Z.col());else{const qe=Math.atan2($,ce);Ze(q,J,we,Fe,Math.acos(Math.max(-1,Math.min(1,pe)))+G(L,-.5,.5),qe+G(L,-.6,.6),G(L,-.6,.6),j*G(L,.75,1.25),mt(L,O))}}};for(const k of n){const P=k.hall?Ho([u.mats,u.cols,w]):void 0;V(k.x,k.y,k.z,k.r,Math.round(k.n*1.6),1,u,.092,k.flower==="red"?{col:()=>new ze(.72,G(a,.01,.05),.03),frac:.14,sc:f,size:.032}:void 0),P==null||P()}const se=Ye(2520),ie=(k,P,R,I,U,O,q,j)=>{const Z=ke+(I+R)/2,[L,B]=oe(Ge,k,P),ue=ke+R+.04;H(L,ke+(k===8.25?.43:.28),B,L,ue,B,.029,.019);for(const J of[-1,1]){const[we,Fe]=oe(Ge,k+U*J*.45,P+O*J*.4);H(L,ue,B,we,Z,Fe,.017,.007)}const pe=new $o(1,4),E=pe.getAttribute("position"),_=J=>Math.sign(J)*Math.pow(Math.abs(J),k===8.25?.72:.51);for(let J=0;J<E.count;J++){const we=E.getX(J),Fe=E.getY(J),qe=E.getZ(J),et=1+.068*Math.sin(we*7+Fe*6+qe*5+k*P),[Xe,it]=oe(Ge,k+_(we)*U*et,P+q*Fe+_(qe)*O*et*(.94+.1*Fe));E.setXYZ(J,Xe,Z+(_(Fe)*et+q*qe*2)*(I-R)/2,it)}pe.computeVertexNormals(),w.push(pe);const $=new K,ce=new K;for(let J=0;J<j*Q;J++){const we=Math.floor(se()*E.count/3)*3;$.fromBufferAttribute(E,we).lerp(ce.fromBufferAttribute(E,we+1),se()),$.lerp(ce.fromBufferAttribute(E,we+2),se()**2);const Fe=Math.atan2($.x-L,$.z-B)+G(se,-.85,.85),qe=Math.PI/2-($.y-Z)*1.8+G(se,-.7,.7),et=mt(se,1).multiplyScalar(G(se,.55,1.22)+($.y-Z)*.45);Ze(u,$.x,$.y,$.z,qe,Fe,se()*6.28,G(se,.06,.13),et)}};ie(8.25,-1,.49,1.41,.38,.39,-.035,1300),ie(8.25,1,.47,1.22,.39,.44,.049,1300),ie(9.55,-.91,.34,.94,.39,.28,-.02,800),ie(10.08,.92,.35,1.39,.53,.34,.02,1250),ie(11.15,-.93,.35,.88,.42,.26,.015,750),ie(11.55,.94,.35,1.46,.54,.32,-.03,1250);const A=Ye(2202),[W,X]=oe(Ge,9.66,-.94),he=ke+1.99;H(W,ke,X,W,he,X,.055,.034);const ye=new os(1,1,1,9),me=ye.getAttribute("position");for(let k=0;k<me.count;k++){const P=Math.floor(k/2)/9;me.setXYZ(k,me.getX(k)*.03*(1-P**2),.31*P-1.26*P*P,.43*(1-(1-P)**3))}ye.computeVertexNormals();const Me=new Rt(ye,e.fronds),Re=Ye(2519);for(let k=0;k<86;k++)Ze(Me,W,he,X,G(Re,-.09,.14),k*2.4,G(Re,-.08,.08),G(Re,.55,1.06),mt(Re,2).multiplyScalar(G(Re,.72,1.85)));for(let k=0;k<290;k++)A();for(const k of[-1,1]){const[P,R]=oe(Ge,k<0?11.15:11.55,k*.94),I=ke+2.44;H(P,ke+.25,R,P,I,R,.046,.025);for(let U=0;U<8;U++){const[O,q]=oe(Ge,G(A,10,12.8),k*G(A,.23,1)),j=G(A,3.24,3.61);H(P,I,R,O,j,q,.021,.006),V(O,j,q,G(A,.24,.43),240,2,u,.12,{col:()=>no(A),frac:.027,sc:i,size:.054},A)}}for(const k of[-1,1]){const P=dt.a0+(k<0?1.7:1.1),[R,I]=oe(Ge,P,k*(dt.path+.14)),U=ke+.49;H(R,ke,I,R,U,I,.032,.019);for(let O=0;O<5;O++){const[q,j]=oe(Ge,P+G(A,-.35,.35),k*G(A,.5,1.02)),Z=U+G(A,.08,k<0?.86:.49);H(R,U,I,q,Z,j,.014,.005),V(q,Z,j,G(A,.18,.32),118,2,u,.115,void 0,A)}}const We=Ye(3164);for(let k=0;k<7;k++){const P=1.45+k*.64,R=-145.1-.5036*P-1.32,I=52.7-.864*P+.77,U=G(We,.39,.7);H(R,0,I,R,U,I,.095,.073);for(let O=0;O<19;O++)Ze(c,R,U,I,-G(We,.2,1.32),2.4*O+k,0,G(We,.51,.86),mt(We,2))}for(const k of[-1,1])for(const P of[1.3,2.2,4.7,5.6,6.5,7.4]){const[R,I]=oe(ft,P,k*.97);for(const U of[-.23,0,.23])for(let O=0;O<32;O++)Ze(h,R+U*ft.ax,.313,I+U*ft.az,-G(We,.18,1.35),2.4*O,0,G(We,.25,.49),mt(We,2).multiplyScalar(O%4?1:2.4))}const Qe=v1.trees[0],[Be,De]=Qe.point;H(Be,0,De,Be,1.55,De,.068,.044),V(Be,1.65,De,.65,820,1,u,.08),C.push({x:Be,z:De,r:.14});const y=()=>Ho([...[u,d,l,i,f,c,v,h,p,m,x,M].flatMap(k=>[k.mats,k.cols]),C,ee,w,g,z,b,T,D.idx]),F=o.beds;for(let k=0;k<F.length;k++){const P=F[k];if(P.width<.3)continue;const[R,I]=$e(It,P.x,P.z),U=R>.7&&R<2.2&&I<0&&I>-1.55,O=P.lane==="cervantes"&&(U||In(P.x,P.z))?y():void 0,q=F[k-1];q&&q.lane===P.lane&&Math.hypot(q.x-P.x,q.z-P.z)<.9;const j=Math.floor(P.s/6.5)+(P.nx>0?100:0),Z=Ye(j*7919+P.lane.length*31)(),L=P.width;{const B=Math.min(.42,L*.55),ue=[new ze(.85,.8,.72),new ze(.75,.22,.42),new ze(.45,.3,.75),new ze(.9,.55,.08)][Math.floor(Ye(j*31+7)()*4)];L>.8&&k%3===1&&V(P.x,.45,P.z,Math.min(.5,L*.4),180,0,u,.08),V(P.x,.18,P.z,B,150,0,u,.07,{col:()=>ue.clone().multiplyScalar(G(a,.8,1.1)),frac:.16,sc:f,size:.026})}{const B=P.lane==="garden"?ke:0,ue=-P.nz,pe=P.nx;if(k%2===0&&L>.35){const _=new qn(1,12,6,0,Math.PI*2,0,Math.PI/2);_.scale(Math.min(.6,L*.6),.2+.06*S(),.45),_.rotateY(Math.atan2(P.nx,P.nz)),_.translate(P.x,B+.08,P.z),g.push(_);const $=Ye(k*977+j)();if($<.5){const ce=Math.min(.62,L*.5)*G(S,.85,1.15);V(P.x,B+.14+ce*.75,P.z,ce,560,0,u,.095,S()<.35?{col:()=>new ze(.9,.86,.8),frac:.06,sc:f,size:.02}:void 0,S)}else if($<.72){const ce=$>.56,J=Math.round(120*Q);for(let we=0;we<J;we++){const Fe=S()*Math.PI*2,qe=Math.sqrt(S())*Math.min(.32,L*.4),et=P.x+Math.cos(Fe)*qe,Xe=P.z+Math.sin(Fe)*qe,it=G(S,.5,.9)*(1-qe*.8),vt=new ze(G(S,.12,.2),G(S,.2,.28),G(S,.12,.18));Ze(M,et,B+.1,Xe,G(S,-.35,.35)+(qe>.2?.2:0),S()*6.3,G(S,-.3,.3),it,vt),ce&&S()<.45&&Ze(f,et+G(S,-.03,.03),B+.1+it*.95,Xe+G(S,-.03,.03),S()*6,S()*6,S()*6,.022,new ze(G(S,.32,.42),G(S,.2,.26),G(S,.62,.78)))}}else{for(let J=0;J<16;J++){const we=J/16*Math.PI*2+S()*.3,Fe=J<5?G(S,.15,.4):G(S,.6,1.15),qe=new ze(G(S,.17,.22),G(S,.26,.32),G(S,.22,.27));Ze(h,P.x,B+.16,P.z,-Fe,we,0,G(S,.75,1),qe)}C.push({x:P.x,z:P.z,r:.3})}}const E=Math.round(G(S,2,6)*Q);for(let _=0;_<E;_++){const $=L/2+.16+Math.pow(S(),2)*.4,ce=G(S,-.35,.35),J=P.x-P.nx*$+ue*ce,we=P.z-P.nz*$+pe*ce;S()<.7?Ze(m,J,B+.004,we,-Math.PI/2+G(S,-.2,.2),S()*6.3,0,G(S,.025,.04),no(S)):Ze(x,J,B+.006,we,-Math.PI/2+G(S,-.25,.25),S()*6.3,0,G(S,.05,.08),new ze(G(S,.45,.6),G(S,.3,.4),G(S,.12,.18)))}}if(Z<.2){const B=.75+.35*Ye(j*13)(),ue=new po(.62,B,Math.min(L,.95)*.9);ue.lookAt(new K(P.nx,0,P.nz)),ue.translate(P.x,B/2,P.z),w.push(ue);const pe=340;for(let E=0;E<pe*Q;E++){const _=a(),$=G(a,-.3,.3),ce=Math.min(L,.95)*.45,J=_<.35?G(a,-ce,ce):(_<.7?-1:1)*(ce-.002),we=P.x-P.nz*$+P.nx*J,Fe=P.z+P.nx*$+P.nz*J,qe=_<.35?B-.002:G(a,.05,B);Ze(d,we,qe,Fe,G(a,-1.5,1.5),a()*6.3,G(a,-1,1),.065*G(a,.8,1.2),mt(a,1))}}else if(Z<.62){if(k%2===0){const B=Math.min(.55,L*.55),ue=Z<.52;V(P.x,B*.95,P.z,B,160,0,u,.07,ue?{col:()=>new ze(G(a,.3,.4),G(a,.45,.55),G(a,.75,.9)),frac:.22,sc:f,size:.018}:{col:()=>new ze(.75,G(a,.02,.06),.04),frac:.08,sc:f,size:.025})}}else if(Z<.8){if(k%2===0){const B=Math.round(16*Q);for(let ue=0;ue<B;ue++){const pe=a()*Math.PI*2,E=G(a,.3,1.1);Ze(l,P.x+G(a,-.2,.2),G(a,.05,.3),P.z+G(a,-.2,.2),-E,pe,0,G(a,.22,.38),mt(a,0))}}}else if(Z<.88&&k%6===0&&L>.6){for(let B=0;B<3;B++){const ue=B/3*Math.PI*2+a(),pe=G(a,.38,.5);V(P.x+Math.cos(ue)*.22,pe*.95+G(a,0,.25),P.z+Math.sin(ue)*.22,pe,200,0,u,.075,{col:()=>new ze(.9,.86,.78),frac:.05,sc:f,size:.02})}C.push({x:P.x,z:P.z,r:.35})}else V(P.x,.18,P.z,.3,90,0,u,.07);O==null||O()}{((I,U,O,q,j)=>{for(let Z=0;Z<j*Q;Z++){const L=S()*U,ue=(S()<.5?-1:1)*(O-.03-Math.pow(S(),3)*.4),pe=I.ox+I.ax*L+I.cx*ue,E=I.oz+I.az*L+I.cz*ue;S()<.62?Ze(m,pe,q+.006,E,-Math.PI/2+G(S,-.45,.45),S()*6.3,G(S,-.3,.3),G(S,.04,.065),no(S).multiplyScalar(G(S,.85,1.25))):Ze(x,pe,q+.012,E,-Math.PI/2+G(S,-.6,.6),S()*6.3,G(S,-.6,.6),G(S,.07,.11),new ze(G(S,.42,.58),G(S,.28,.38),G(S,.1,.16)))}})(at,xt,Oe,Ie,64);const P=Ye(60613);((I,U,O,q,j,Z)=>{for(let L=0;L<Z;L++){const B=G(P,U,O),pe=(L%2===0?-1:1)*(q-G(P,.28,.8)),E=Math.round(G(P,7,15));for(let _=0;_<E;_++){const $=Math.pow(P(),.7)*G(P,.16,.32),ce=P()*Math.PI*2,J=B+Math.cos(ce)*$*1.6,we=Math.max(-q+.22,Math.min(q-.22,pe+Math.sin(ce)*$)),Fe=I.ox+I.ax*J+I.cx*we,qe=I.oz+I.az*J+I.cz*we;if(P()<.72)Ze(m,Fe,j+.006+_*4e-4,qe,-Math.PI/2+G(P,-.3,.3),P()*6.3,G(P,-.25,.25),G(P,.075,.11),no(P).multiplyScalar(G(P,1,1.3)));else{const Xe=P()<.5?new ze(G(P,.5,.62),G(P,.33,.42),G(P,.1,.15)):new ze(G(P,.32,.42),G(P,.2,.26),G(P,.08,.12));Ze(x,Fe,j+.02,qe,-Math.PI/2+G(P,-.7,.7),P()*6.3,G(P,-.9,.9),G(P,.11,.16),Xe)}}}})(at,1,xt-.3,Oe,Ie,3)}for(const k of o.climbers){const P=k.q[0]-k.p[0],R=k.q[1]-k.p[1],I=Math.hypot(P,R);if(I<1)continue;const U=P/I,O=R/I,[q,j]=Yt(...k.p),Z=q>29&&q<29.6&&j<-1.7&&j>-2.1,L=q>8&&q<26.1&&Math.abs(j)<2.3||Z?y():void 0,[B,ue]=$e(Ge,...k.p),pe=Math.hypot(B+3.384,ue-2.459)<.05&&Math.abs(I-17.1)<.05&&Math.abs(k.top-1.95)<.01,E=Math.max(1,Math.floor(I/3.2));for(let _=0;_<E;_++){if(a()>.8&&k.base===void 0)continue;const $=(_+.5)*(I/E)+(k.base===void 0?G(a,-.6,.6):0),ce=k.base===void 0?G(a,1.4,2.6):I,J=k.p[0]+U*(k.stemAt??$)+k.n[0]*.12,we=k.p[1]+O*(k.stemAt??$)+k.n[1]*.12;if(s(J,we,.05))continue;const Fe=pe&&_===0?y():void 0,qe=0;H(J-k.n[0]*.06,qe,we-k.n[1]*.06,J-k.n[0]*.04,k.top*.7,we-k.n[1]*.04,.045,.028);for(let Xe=0;Xe<2;Xe++){const it=G(a,-.5,.5);a(),H(J-k.n[0]*.04,k.top*.45,we-k.n[1]*.04,J+U*it-k.n[0]*.03,k.top-G(a,.3,.6),we+O*it-k.n[1]*.03,.018,.01)}const et=Math.round(ce*62*Q);for(let Xe=0;Xe<et;Xe++){const it=G(a,-.5,.5)*ce,vt=Math.pow(a(),.7),Vt=k.top+.2-vt*(k.base===void 0?Math.min(2.4,k.top*.85):k.top-k.base)*(.55+.45*Math.cos(it*1.4));if(Vt<.25)continue;const r0=.08+G(a,0,.3)*(1-vt*.6)+(Vt>k.top-.25?G(a,-.35,.05):0),eo=G(a,.14,.26),ln=a(),to=Math.round(G(a,14,26)),So=no(a);ln<.25&&So.setRGB(G(a,.42,.55),G(a,.01,.03),G(a,.08,.14));for(let un=0;un<to+14;un++){const c1=G(a,-1,1)*eo,_s=G(a,-1,.6)*eo,l1=G(a,-.4,1)*eo,fn=k.p[0]+U*($+it+c1)+k.n[0]*(r0+l1),ko=Vt+_s,hn=k.p[1]+O*($+it+c1)+k.n[1]*(r0+l1);if(!(ko<.15)&&!(s(fn,hn,-.05)&&ko<2))if(un<to){const Fs=So.clone().multiplyScalar(G(a,.8,1.15));Ze(i,fn,ko,hn,a()*6,a()*6,a()*6,G(a,.045,.07),Fs)}else Ze(u,fn,ko,hn,a()*6,a()*6,a()*6,G(a,.08,.12),mt(a,1))}}for(const Xe of[1.2,2,2.8]){if(k.base!==void 0||Xe>k.top-.15||Xe<qe+.3)continue;const it=k.p[0]+U*$+k.n[0]*.035,vt=k.p[1]+O*$+k.n[1]*.035;D.obox(it,vt,U,O,ce+.4,.008,Xe-.004,Xe+.004)}Fe==null||Fe(),ee.push({x:J,z:we,kind:"cicada"})}if(pe){const _=Ye(2203),$=(J,we)=>[k.p[0]+U*J+k.n[0]*.084,we,k.p[1]+O*J+k.n[1]*.084],ce=(J,we)=>{for(let Fe=1;Fe<J.length;Fe++){const qe=$(...J[Fe-1]),et=$(...J[Fe]),Xe=we*.79;if(H(...qe,...et,we,Xe),we=Xe,et[1]<.9)continue;const it=Math.round(21*Q);for(let vt=0;vt<it;vt++){const Vt=G(_,.25,1),[r0,eo,ln]=qe.map((to,So)=>to+Vt*(et[So]-to));Ze(u,r0,eo,ln,G(_,.2,2.9),_()*6.28,_()*6.28,G(_,.065,.13),mt(_,1))}}};ce([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),ce([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),ce([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),ce([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),ce([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019)}L==null||L()}const N=(k,P,R,I,U)=>{if(s(k,P,.3))return;const O=Ye(Math.round(k*1009+P*1709)),q=Ye(Math.round(P*1777+k*379)),j=new K(k+G(O,-.14,.14),R*.49,P+G(O,-.14,.14));H(k,0,P,j.x,j.y,j.z,.16,.11);const Z=U?6:5;for(let L=0;L<=Z;L++){const B=L*2*Math.PI/Z+G(O,-.25,.25),ue=L===Z?0:I*G(O,.36,.52),pe=new K(k+Math.cos(B)*ue,R*(L===Z?.87:G(O,.65,.78)),P+Math.sin(B)*ue);H(j.x,j.y,j.z,pe.x,pe.y,pe.z,.084,.043);for(let E=0;E<6;E++){const _=B+E*2.4,$=I*G(O,.11,.27),ce=pe.clone().add(new K($*Math.cos(_),I*G(O,-.025,.21),$*Math.sin(_)));H(pe.x,pe.y,pe.z,ce.x,ce.y,ce.z,.034,.012);const J=I*G(O,.14,.21);re(ce.x,ce.y,ce.z,J*.82,.84);for(let we=0;we<18;we++){const Fe=we*2.4+_,qe=(we+.5)/9-1,et=Math.sqrt(1-qe*qe),Xe=new K(Math.cos(Fe)*et,qe*.84,Math.sin(Fe)*et).multiplyScalar(J),it=ce.clone().addScaledVector(Xe,.53),vt=ce.clone().add(Xe);H(ce.x,ce.y,ce.z,vt.x,vt.y,vt.z,.011,.004);for(let Vt=0;Vt<Math.ceil(6+6*Q);Vt++){const r0=vt.clone().lerp(it,q()*.42);Ze(u,r0.x,r0.y,r0.z,G(q,.55,2.25),Math.PI/2-Fe+G(q,-1.35,1.35),G(q,-.75,.75),G(q,.1,.18),mt(q,E%3===0?2:0))}}}}C.push({x:k,z:P,r:.3}),ee.push({x:k,z:P,kind:"cicada"})},Y=(k,P,R)=>{const I=k+G(a,-.4,.4),U=P+G(a,-.4,.4);H(k,0,P,I,R,U,.26,.2,b),H(I,R-.6,U,I,R+.15,U,.3,.34,b);const O=26;for(let q=0;q<O;q++){const j=q%3===0,Z=j?G(a,.35,.75):G(a,-.45,.1),L=q*2.399+a()*.25;Ze(v,I,R+(j?.12:0),U,Z,L,G(a,-.15,.15),(j?.75:1)*G(a,.9,1.15),mt(a,2))}C.push({x:k,z:P,r:.35})},ne=(k,P,R)=>{H(k,0,P,k,R*.3,P,.12,.1);const I=new Wt(.06,.5,R-.7,10,6),U=I.getAttribute("position");for(let q=0;q<U.count;q++){const j=U.getY(q)/(R-.7)+.5,Z=Math.sin(Math.min(1,(1-j)*1.25)*Math.PI*.5)*.5+.04,L=Math.atan2(U.getZ(q),U.getX(q)),B=Z*(.9+.15*Math.sin(L*5+j*9));U.setXYZ(q,Math.cos(L)*B,U.getY(q),Math.sin(L)*B)}I.computeVertexNormals(),I.translate(k,.7+(R-.7)/2,P),w.push(I);const O=Math.round(1700*Q);for(let q=0;q<O;q++){const j=a(),Z=.6+j*(R-.6),L=.55*Math.sin(Math.min(1,(1-j)*1.25)*Math.PI*.5)*(.85+.25*a())+.05,B=a()*Math.PI*2;Ze(d,k+Math.cos(B)*L,Z,P+Math.sin(B)*L,G(a,-1.2,0),B+Math.PI/2,G(a,-.5,.5),G(a,.13,.18),mt(a,1))}},[le,de]=oe(Ge,-2.93,-.24);if(!s(le,de,.3)){const k=Ye(22031),P=oe(Ge,-2.93,-.14);H(le,0,de,P[0],2.06,P[1],.124,.096);for(const R of[-1,1]){const I=oe(Ge,-2.89,R*.54);H(P[0],2.06,P[1],I[0],2.42,I[1],.082,.055);for(let U=0;U<5;U++){const[O,q]=oe(Ge,G(k,-3.05,-2.32),R*(.17+U*.31)),j=G(k,2.64,3.28);H(I[0],2.42,I[1],O,j,q,.04,.012),V(O,j,q,G(k,.32,.59),210,2,u,.12,void 0,k)}}}N(-149.3,37,4.6,2.6,!0),N(-147.2,42.8,4.2,2.4,!0),N(-168.46,11.7,6,3.4,!1),N(-163,15.9,5.2,3,!1),N(-175.35,7,4.4,3,!0),N(-157.2,61.8,4,2.2,!0),N(-139,47,5,3,!1),N(-166.5,79.7,4.2,2.4,!0);const ge=y();Y(-188.4,75.6,9),ge();for(const[k,P,R]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])Y(k,P,R);for(const[k,P,R]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])ne(k,P,R);const ae=(k,P,R)=>{for(let U=0;U<34;U++){const O=U/34,q=.15+O*1.15,j=new ze(G(a,.1,.14),G(a,.2,.25),G(a,.15,.19));Ze(h,k,.04,P,-q,U*2.399+a()*.2,0,R*(1.05-O*.45)*G(a,.9,1.1),j)}C.push({x:k,z:P,r:.35*R+.2})},fe=(k,P,R=1)=>{for(let I=0;I<12;I++){const U=a()*6.3,O=G(a,.1,.6);H(k,0,P,k+Math.sin(U)*Math.sin(O)*.5*R,Math.cos(O)*.5*R,P+Math.cos(U)*Math.sin(O)*.5*R,.012*R,.01*R),Ze(h,k+Math.sin(U)*Math.sin(O)*.5*R,Math.cos(O)*.5*R,P+Math.cos(U)*Math.sin(O)*.5*R,-O-.2,U,G(a,-.3,.3),G(a,.5,.75)*R,mt(a,0))}for(let I=0;I<4;I++){const U=k+G(a,-.25,.25),O=G(a,.85,1.1)*R,q=P+G(a,-.25,.25);H(k,0,P,U,O,q,.009*R,.005*R),Ze(f,U,O,q,0,a()*6,1.4,.06,new ze(.8,.28,.03))}C.push({x:k,z:P,r:.4})};Y(-169.9,11.6,5.4),Y(-169.7,28.4,4.3),fe(-178.87,26.5,2.4),fe(-178.15,26.19,2.1),fe(-172.2,28.4),ae(-178,28.1,.75),ae(-183.1,12.5,.9),ae(-169.4,12.2,.7);const be=(k,P,R,I,U,O,q=0)=>{const j=Math.hypot(R-k,I-P),Z=(R-k)/j,L=(I-P)/j,B=new po(j-q,U-.08,O-.1);B.rotateY(-Math.atan2(L,Z)),B.translate((k+R-q*Z)/2,(U-.08)/2,(P+I-q*L)/2),w.push(B);const ue=Math.round(j*O*260*Q);for(let pe=0;pe<ue;pe++){const E=G(a,0,j-q),_=a();let $=G(a,-.5,.5)*O,ce=G(a,.05,U);_<.4?ce=U+G(a,-.04,.02):$=(_<.7?-.5:.5)*O+G(a,-.03,.03),Ze(d,k+Z*E-L*$,ce,P+L*E+Z*$,G(a,-1.5,1.5),a()*6.3,G(a,-1,1),.07*G(a,.8,1.2),mt(a,1))}for(let pe=.3;pe<j-q;pe+=.6)C.push({x:k+Z*pe,z:P+L*pe,r:O*.5+.05})};for(const[k,P,R]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){be(...oe(lt,k,1.23),...oe(lt,P,1.23),R,.59);for(let I=k+.28;I<P;I+=.47){const[U,O]=oe(lt,I,1.11);V(U,R-.1,O,.24,95,0,u,.072,{col:()=>new ze(.36,.45,.84),frac:.24,sc:f,size:.043})}}for(const k of[-1,1]){const P=oe(ft,-.3,k*1.6),R=oe(ft,-3.7,k*1.6);be(...P,...R,k>0?1.1:.74,.68)}be(Ce.x0+.6,Ce.z1-.55,Ce.x1-2.2,Ce.z1-.55,.85,.7),be(Ce.x0+.5,Ce.z0+.8,Ce.x0+.5,Ce.z1-2.6,.95,.7),be(Ce.x0+1.2,Ce.z0+.5,Ce.x1-3,Ce.z0+.5,.8,.6);{const k=Math.round(9e3*Q);for(let P=0;P<k;P++){const R=G(a,Ce.x0+.9,Ce.x1-.3),I=G(a,Ce.z0+.9,Ce.z1-1);if(jn(R,I))continue;const U=new ze(G(a,.05,.1),G(a,.12,.2),G(a,.025,.045));Ze(p,R,0,I,G(a,-.35,.35),a()*6.3,G(a,-.3,.3),G(a,.06,.11),U)}}for(const k of v1.trees.slice(1)){const[P,R]=k.point;H(P,0,R,P,k.trunk+.54,R,.065,.04),V(P,k.trunk+k.crownHeight/2,R,k.crown/2,960,1,u,.076),C.push({x:P,z:R,r:.15})}for(const k of c0.cypresses)ne(k.at[0],k.at[1],k.height);for(const k of wo.planters){const P=(k.o[0]+k.o[1])/2;be(...oe(It,k.s[0],P),...oe(It,k.s[1],P),k.planting.height,.34);for(let R=k.s[0]+.2;R<k.s[1];R+=.37){const[I,U]=oe(It,R,P);V(I,G(We,1.14,1.38),U,.245,126,0,u,.068,{col:()=>new ze(.85,.15,.025),frac:.12,sc:f,size:.044})}}for(const k of Qo){const[P,R,I,U]=k;for(let O=0;O<3800*Q;O++){const q=a(),j=a(),Z=L=>(1-j)*(P[L]+(R[L]-P[L])*q)+j*(U[L]+(I[L]-U[L])*q);Ze(p,Z(0),.098,Z(1),G(a,-.38,.38),a()*6.28,0,G(a,.035,.076),mt(a,2))}}for(const k of[-1,1]){const[P,R]=oe(tt,-1.55,k*1.34);for(let O=0;O<24;O++)Ze(l,P,Ie+.08,R,-G(We,.14,.83),O*2.4,0,G(We,.65,1.42),mt(We,0));const[I,U]=oe(tt,Dt-1.65,k*.83);D.obox(I,U,1,0,.013,.013,2.82,3.46),V(I,2.78,U,.36,325,1,u,.075);for(let O=0;O<6;O++){const q=O*2.39;for(let j=0;j<11;j++)Ze(u,I+Math.cos(q)*.22,2.73-j*.05,U+Math.sin(q)*.22,2.1,q+j,0,.135,mt(We,0))}}Y(-122.57,81.95,7.1),N(-138.07,82.45,4.3,2.2,!0),N(-142.07,86.45,5.7,3.4,!1),N(-139.07,98.45,5.5,2.6,!1);for(const[k,P]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])fe(k,P,2.6);be(-138.64,90.42,-134.84,98.71,1.44,.8);for(let k=0;k<32;k++){const P=k/32,R=-138.39+P*3.68,I=90.36+P*8.22;V(R,G(We,1.27,1.48),I,G(We,.21,.32),90,1,u,.085,{col:()=>new ze(.71,.024,.04),frac:.085,sc:f,size:.057})}be(-134.96,98.59,-136.61,99.59,1.42,.66);for(let k=0;k<9;k++)V(-134.95-k*.2,1.37,98.66+k*.12,.235,80,1,u,.08,{col:()=>new ze(.71,.024,.04),frac:.09,sc:f,size:.055});be(-135.95,83.3,-125,82.1,1.15,.65),be(-124.9,82.1,-118.3,83.5,1.14,.69),be(-118.2,86.22,-117.1,93.57,1.04,.85),be(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[k,P]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])fe(k,P,2.38);N(-112.4,84.9,5.7,3.3,!1),Y(-111.8,89.3,8.7),ne(-115.2,86.8,5.4);const Ae=[u.build("leaves"),d.build("hedge-leaves"),l.build("big-leaves"),i.build("bougainvillea"),f.build("flowers"),c.build("fan-palms"),v.build("feather-palms"),h.build("blades"),p.build("lawn-tufts"),m.build("fallen-petals"),x.build("dry-leaves"),M.build("herbs"),Me.build("elena-straps")];if(D.vertexCount){const k=new je(D.build(),e.ironBlack);k.castShadow=!0,k.receiveShadow=!0,r.add(k)}for(const k of Ae)k&&r.add(k);const ve=(k,P,R)=>{if(!k.length)return;const I=Z0(k),U=new je(I,P);U.castShadow=!0,U.receiveShadow=!0,U.name=R,r.add(U)};return ve(z,e.bark,"trunks"),ve(b,e.palmBark,"palm-trunks"),ve(T,e.foliageCore,"hedge-cores"),ve(w,e.foliageCore,"foliage-cores"),ve(g,e.soilMound,"soil-mounds"),{group:r,obstacles:C,emitters:ee}}function Z0(e){const o=[],t=[],s=[],n=[];for(const a of e){const u=(a.index,a),d=o.length/3,l=u.getAttribute("position"),i=u.getAttribute("normal"),f=u.getAttribute("uv");for(let c=0;c<l.count;c++)o.push(l.getX(c),l.getY(c),l.getZ(c)),i?t.push(i.getX(c),i.getY(c),i.getZ(c)):t.push(0,1,0),f?s.push(f.getX(c),f.getY(c)):s.push(0,0);if(u.index)for(let c=0;c<u.index.count;c++)n.push(u.index.getX(c)+d);else for(let c=0;c<l.count;c++)n.push(d+c);a.dispose()}const r=new Ot;return r.setAttribute("position",new ot(o,3)),r.setAttribute("normal",new ot(t,3)),r.setAttribute("uv",new ot(s,2)),r.setIndex(o.length/3>65535?new J1(n,1):new Q1(n,1)),r.computeBoundingSphere(),r}let $0=[],ho=[];function V1(e,o,t,s,n=28){const r=new ss(e.map(([a,u])=>new ut(a,u)),n);return r.translate(o,t,s),r}function On(e,o,t=0){for(const s of Nt)if(x0(s,e,o).d<=s.hw+t)return!0;for(const s of wt)if(kt(s,e,o,t))return!0;return e>Ce.x0-t&&e<Ce.x1+t&&o>Ce.z0-t&&o<Ce.z1+t}function Fi(){const e=[];for(const t of Nt)for(const s of Wr(t,t.front))e.push([St(s)]);e.push([St(gt(Ge,-2.6,zt+.01,-Ee-.3,Ee+.3))]);for(const{side:t,bays:s}of i1)for(const n of s)e.push([St(gt(Ge,n-Q0/2-.04,n+Q0/2+.04,t*(Ee+.25),t*(Ee+Ko+.12)))]);e.push([St(gt(Ge,st.a0,st.a1,-st.hw,st.hw))]),e.push([St(gt(Ge,dt.a0-.01,dt.a1+.3,-1.7-.32,dt.hw+.32))]),e.push([St(gt(at,-1,xt+1.05,-Oe-.3,Oe+.3))]),e.push([St([[Ce.x0,Ce.z0],[Ce.x1,Ce.z0],[Ce.x1,Ce.z1],[Ce.x0,Ce.z1]])]);for(const t of Qo)e.push([St(t)]);e.push([St(hs)]),e.push([St(gt(Mo,-.4,4.55,-.6,.6))]),e.push([St(gt(tt,-1.2,Dt+1.3,-1.65,1.65))]);const o=[];for(let t=0;t<20;t++)o.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return e.push([St(o)]),e}function St(e){const o=e.map(n=>[n[0],n[1]]),t=o[0],s=o[o.length-1];return(t[0]!==s[0]||t[1]!==s[1])&&o.push([t[0],t[1]]),o}function B1(e,o,t){for(const s of e){if(!o0(o,t,s[0]))continue;let n=!1;for(let r=1;r<s.length;r++)o0(o,t,s[r])&&(n=!0);if(!n)return!0}return!1}function G0(e){return(o,t,s,n,r,a,u)=>{const d=(t+s)/2,l=(n+r)/2,i=e.p[0]+e.d[0]*d+e.n[0]*l,f=e.p[1]+e.d[1]*d+e.n[1]*l;o.obox(i,f,e.d[0],e.d[1],Math.abs(s-t),Math.abs(r-n),a,u)}}function Li(e,o,t,s,n,r){const a=(v,h)=>[o.p[0]+o.d[0]*v+o.n[0]*h,o.p[1]+o.d[1]*v+o.n[1]*h],u=a(t,.02),d=a(s,.02),l=a(s,r),i=a(t,r),f=n-r*.38;e.awning.quad([u[0],n,u[1]],[i[0],f,i[1]],[l[0],f,l[1]],[d[0],n,d[1]]),e.awning.quad([i[0],f,i[1]],[i[0],f-.2,i[1]],[l[0],f-.2,l[1]],[l[0],f,l[1]]);const c=G0(o);for(const v of[t+.05,s-.05])c(e.ironB,v-.01,v+.01,0,r,f-.02,f)}function ji(e,o,t,s,n){const r=G0(o),a=n/2;s0(e,r,t,.85,s+.1,s+2.15),r(e.timberDark,t-a,t+a,0,.95,s-.12,s);for(const h of[t-a+.1,t,t+a-.1])r(e.timberDark,h-.05,h+.05,0,.85,s-.3,s-.12);r(e.timber,t-a,t+a,.88,.95,s+.95,s+1);for(let h=t-a+.04;h<=t+a-.03;h+=.12)r(e.ironB,h-.009,h+.009,.9,.92,s,s+.95);for(const h of[-1,1]){r(e.timber,t+h*a-.035,t+h*a+.035,0,.95,s+.95,s+1);for(let p=.08;p<.9;p+=.12)r(e.ironB,t+h*a-.009,t+h*a+.009,p-.009,p+.009,s,s+.95)}const u=(h,p)=>[o.p[0]+o.d[0]*h+o.n[0]*p,o.p[1]+o.d[1]*h+o.n[1]*p],d=s+2.55,l=u(t-a-.15,0),i=u(t+a+.15,0),f=u(t+a+.15,1.15),c=u(t-a-.15,1.15),v=Math.hypot(1.15,.42);e.roof.quadUV([c[0],d-.42,c[1]],[f[0],d-.42,f[1]],[i[0],d,i[1]],[l[0],d,l[1]],[0,0],[n+.3,0],[n+.3,v],[0,v]),e.soffit.quad([l[0],d-.05,l[1]],[i[0],d-.05,i[1]],[f[0],d-.46,f[1]],[c[0],d-.46,c[1]]),r(e.terra,t-a-.15,t+a+.15,1.08,1.15,d-.5,d-.42);for(const h of[-1,1])r(e.timberDark,t+h*(a+.05)-.05,t+h*(a+.05)+.05,0,1.05,d-.5,d-.42),r(e.timberDark,t+h*(a+.05)-.04,t+h*(a+.05)+.04,0,.08,d-1.1,d-.42)}function Cn(e,o,t,s){const n=s-.51,[r,a]=oe(o,t,0);for(const u of[-.077,.077])for(const d of[-.077,.077])Te(e.ironB,o,t+u-.006,t+u+.006,d-.006,d+.006,n,n+.245);if(o===Ge){const u=gt(o,t-.074,t+.074,-.074,.074);for(let d=0;d<u.length;d++){const[l,i]=u[d],[f,c]=u[(d+1)%u.length];e.pane.quad([l,n,i],[f,n,c],[f,n+.244,c],[l,n+.244,i])}e.ironB.horizontal(gt(o,t-.083,t+.083,-.083,.083),n+.244,!1),e.ironB.horizontal(gt(o,t-.09,t+.09,-.09,.09),n-.012,!1)}else Te(e.pane,o,t-.074,t+.074,-.074,.074,n,n+.245);Te(e.ironB,o,t-.09,t+.09,-.09,.09,n-.012,n+.01),$0.push(V1([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],r,n+.245,a)),$0.push(V1([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],r,n-.07,a))}function $1(e,o,t,s,n,r,a,u){const d=[o.d[0]*Math.cos(a)*u+o.n[0]*Math.sin(a),o.d[1]*Math.cos(a)*u+o.n[1]*Math.sin(a)],l=o.p[0]+o.d[0]*t+o.n[0]*.03,i=o.p[1]+o.d[1]*t+o.n[1]*.03,f=l+d[0]*(s/2),c=i+d[1]*(s/2),v=[d[0]*u,d[1]*u];e.timber.obox(f,c,v[0],v[1],s,.035,n,n+.06),e.timber.obox(f,c,v[0],v[1],s,.035,r-.06,r);for(const h of[-1,1])e.timber.obox(f+d[0]*h*(s/2-.025),c+d[1]*h*(s/2-.025),v[0],v[1],.05,.035,n,r);for(let h=n+.08;h<r-.08;h+=.055)e.timber.obox(f,c,v[0],v[1],s-.08,.026,h,h+.035)}function Ct(e,o,t,s,n,r,a,u=e.timber){o(u,t,t+.05,a,a+.035,n,r),o(u,s-.05,s,a,a+.035,n,r),o(u,t,s,a,a+.035,n,n+.06),o(u,t,s,a,a+.035,r-.06,r);for(let l=n+.08;l<r-.08;l+=.055)o(u,t+.04,s-.04,a+.005,a+.035-.004,l,l+.035)}function Yn(e,o,t,s,n,r,a){const u=s/2+.06,d=.016;for(let l=t-u+.05;l<=t+u-.04;l+=.105)o(e.ironG,l-d/2,l+d/2,a-d,a,n-.02,r+.02);for(const l of[n+.05,(n+r)/2,r-.05])o(e.ironG,t-u,t+u,a-d*1.4,a+.004,l-.012,l+.012),o(e.ironG,t-u-.01,t-u+.01,.01,a,l-.01,l+.01),o(e.ironG,t+u-.01,t+u+.01,.01,a,l-.01,l+.01);for(let l=n+.2;l<r-.1;l+=.3)o(e.ironG,t-u-.008,t-u+.008,.02,a,l-.008,l+.008),o(e.ironG,t+u-.008,t+u+.008,.02,a,l-.008,l+.008);o(e.painted,t-u-.08,t+u+.08,0,a+.07,r+.03,r+.1),o(e.painted,t-u-.04,t+u+.04,0,a+.04,r+.1,r+.15),o(e.terra,t-u-.05,t+u+.05,0,a+.05,n-.1,n-.03)}let Bo=[];function Gs(e,o,t,s){e({obox:(r,a,u,d,l,i,f)=>Bo.push([r,a,f,s])},o-.01,o+.01,0,.002,t,t+.01)}function s0(e,o,t,s,n,r){const a=s/2;Gs(o,t,n-.11,a+.08);const u=.17;o(e.glass,t-a,t+a,-.02,.006,n,r),o(e.painted,t-a-.12,t-a,0,u,n-.02,r+.12),o(e.painted,t+a,t+a+.12,0,u,n-.02,r+.12),o(e.painted,t-a-.12,t+a+.12,0,u,r,r+.12),o(e.painted,t-a-.17,t+a+.17,0,u-.03,r+.12,r+.17),o(e.timberDark,t-.02,t+.02,0,.02,n,r),o(e.timberDark,t-a,t+a,0,.02,n+(r-n)*.62,n+(r-n)*.62+.04),o(e.terra,t-a-.14,t+a+.14,0,u+.07,n-.06,n),o(e.painted,t-a-.1,t+a+.1,0,u-.02,n-.11,n-.06)}function Wi(e,o,t,s,n){const r=s/2,a=2.12,u=n()<.7?e.timber:e.timberDark;o(u,t-r,t+r,-.04,0,0,a);const d=s>1.15?2:1,l=s/d;for(let i=0;i<d;i++){const f=t-r+i*l;for(let c=0;c<3;c++){const v=.18+c*.64;o(u,f+.09,f+l-.09,0,.022,v,v+.52)}o(e.ironB,f+l*(i===0?.85:.15)-.015,f+l*(i===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,t-r-.09,t-r,-.04,.1,0,a+.09),o(e.timberDark,t+r,t+r+.09,-.04,.1,0,a+.09),o(e.timberDark,t-r-.09,t+r+.09,-.04,.1,a,a+.09),o(e.painted,t-r-.24,t-r-.09,0,.2,0,a+.24),o(e.painted,t+r+.09,t+r+.24,0,.2,0,a+.24),o(e.painted,t-r-.24,t+r+.24,0,.2,a+.09,a+.24),o(e.terra,t-r-.05,t+r+.05,0,.34,0,.11),o(e.ceramic,t+r+.32,t+r+.54,0,.015,1.55,1.72),o(e.coir,t-r+.08,t+r-.08,.36,.86,0,.018),o(e.timberDark,t-r+.06,t+r-.06,.34,.36,0,.02),o(e.painted,t-r-.4,t-r-.32,0,.025,1.18,1.28),o(e.painted,t-r-.385,t-r-.335,0,.012,1.28,2.2),n()<.55&&(o(e.ironG,t+r+.3,t+r+.58,0,.1,1,1.32),Gs(o,t+r+.44,1,.13),o(e.ironB,t+r+.34,t+r+.54,.1,.106,1.24,1.26))}function Rs(e,o,t,s){o(e.painted,t-.13,t+.13,0,.03,s-.08,s+.08);for(let n=-2;n<=2;n++)o(e.ironB,t-.1,t+.1,0,.035,s+n*.028-.006,s+n*.028+.006)}function Xn(e,o,t,s){o(e.painted,t-.045,t+.045,.04,.13,.12,s-.15);for(let n=.6;n<s-.3;n+=1.2)o(e.ironB,t-.06,t+.06,0,.05,n,n+.03);o(e.painted,t-.05,t+.12,.04,.16,0,.14),o(e.painted,t-.11,t+.11,0,.2,s-.22,s-.12),o(e.painted,t+.16,t+.42,0,.09,.55,.88)}function Ni(e,o,t){const s=G0(o),n=o.len;if(n<2.4)return;const r=Math.max(1,Math.floor((n-.6)/2.7)),a=n/r,u=ls.some(({facade:l})=>[o.p,o.q].every(([i,f])=>l.some(([c,v])=>Math.hypot(i-c,f-v)<.001))),d=o.H>4.5;for(let l=0;l<r;l++){const i=a*(l+.5),f=t(),c=f<.62&&t()<.55;!u&&f<.62?(s0(e,s,i,.8,1,2),c?(Ct(e,s,i-.41,i-.01,1.01,1.99,.03,e.shutterG),Ct(e,s,i+.01,i+.41,1.01,1.99,.03,e.shutterG)):(Ct(e,s,i-.98,i-.56,1.01,1.99,0,e.shutterG),Ct(e,s,i+.56,i+.98,1.01,1.99,0,e.shutterG))):!u&&f<.8&&(s0(e,s,i,.5,1.45,1.95),Yn(e,s,i,.5,1.45,1.95,.1)),d&&t()<.85&&(s0(e,s,i,.8,3.55,4.75),t()<.5?(Ct(e,s,i-.98,i-.56,3.56,4.74,0,e.shutterG),Ct(e,s,i+.56,i+.98,3.56,4.74,0,e.shutterG)):(Ct(e,s,i-.41,i-.01,3.56,4.74,.03,e.timber),Ct(e,s,i+.01,i+.41,3.56,4.74,.03,e.timber))),t()<.3&&Rs(e,s,i+.9,.3)}n>3&&t()<.6&&Xn(e,s,n-.25,o.H)}function Ui(e,o,t,s,n){e.stucco.obox(o,t,1,0,.6,.48,s,s+n),e.painted.obox(o,t,1,0,.7,.58,s+n,s+n+.06);for(const r of[-1,1])e.painted.obox(o+r*.24,t,1,0,.1,.4,s+n+.06,s+n+.3);e.terra.obox(o,t,1,0,.8,.66,s+n+.3,s+n+.36),e.roof.obox(o,t,1,0,.74,.6,s+n+.36,s+n+.44)}function Vi(e,o,t,s){s0(e,o,t,.85,s+.1,s+2.15),o(e.painted,t-.85,t+.85,0,.55,s-.1,s),o(e.ironB,t-.85,t+.85,.5,.54,s+.92,s+.96);for(let n=t-.82;n<=t+.83;n+=.11)o(e.ironB,n-.007,n+.007,.515,.53,s,s+.93);o(e.ironB,t-.86,t-.84,0,.54,s+.92,s+.96),o(e.ironB,t+.84,t+.86,0,.54,s+.92,s+.96)}function qs(e,o,t,s,n,r){o(e.ironB,t-.015,t+.015,0,.26,s+.33,s+.36),o(e.ironB,t-.04,t+.04,0,.02,s+.2,s+.42),o(e.lantern,t-.07,t+.07,.17,.31,s,s+.28),o(e.ironB,t-.095,t+.095,.145,.335,s+.28,s+.33),o(e.ironB,t-.05,t+.05,.19,.29,s+.33,s+.38),o(e.ironB,t-.08,t+.08,.16,.32,s-.04,s);const a=r.p[0]+r.d[0]*t+r.n[0]*.24,u=r.p[1]+r.d[1]*t+r.n[1]*.24;n.push({x:a,y:s+.14,z:u,hanging:!1})}function Bi(e,o,t,s){const n=G0(o),r=o.len;if(r<1.4)return;const a=Math.max(1,Math.floor((r-.6)/2.5)),u=r/a,d=o.H>4.5;for(let l=0;l<a;l++){const i=u*(l+.5),f=t();if(f<.42?(s0(e,n,i,.95,.85,1.95),t()<.6&&(Ct(e,n,i-.46,i-.01,.86,1.94,.008),Ct(e,n,i+.01,i+.46,.86,1.94,.008)),Yn(e,n,i,.95,.85,1.95,.26),t()<.5&&Rs(e,n,i+.85,.32)):f<.62?Wi(e,n,i,t()<.5?1:1.4,t):f<.78&&(s0(e,n,i,.6,1.25,1.85),Yn(e,n,i,.6,1.25,1.85,.12)),o.kind==="pool"&&f<.78&&t()<.6&&Li(e,o,i-Math.min(1,u*.42),i+Math.min(1,u*.42),2.45,1.15),d&&o.kind==="pool"&&t()<.5)ji(e,o,i,3.3,Math.min(1.9,u*.8));else if(d){const c=t();if(c<.55){s0(e,n,i,.9,3.55,4.85);const v=H1(t)*1.3+.15,h=H1(t)*1.3+.15;$1(e,o,i-.58,.46,3.55,4.85,Math.PI-v,1),$1(e,o,i+.58,.46,3.55,4.85,h,1)}else c<.75?Vi(e,n,i,3.3):c<.85&&(s0(e,n,i,.9,3.55,4.85),Ct(e,n,i-.46,i-.01,3.56,4.84,.06),Ct(e,n,i+.01,i+.46,3.56,4.84,.06))}l%3===1&&t()<.7&&qs(e,n,Math.min(r-.3,i+u*.5),2.25,s,o)}r>3&&t()<.75&&Xn(e,n,.25,o.H),r>7&&t()<.5&&Xn(e,n,r-.25,o.H)}function H1(e){return e()}function $i(e,o){const t=G0(o);t(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),t(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function Fo(e,o,t=1){const n=Math.max(.7,Math.min(2.2,t)),r=(.55+n)*.4,a=o.H-.06,u=(h,p)=>[o.p[0]+o.d[0]*h+o.n[0]*p,o.p[1]+o.d[1]*h+o.n[1]*p],d=u(-.05,.55),l=u(o.len+.05,.55),i=u(o.len+.05,-n),f=u(-.05,-n),c=Math.hypot(.55+n,r);e.roof.quadUV([d[0],a,d[1]],[l[0],a,l[1]],[i[0],a+r,i[1]],[f[0],a+r,f[1]],[0,0],[o.len+.1,0],[o.len+.1,c],[0,c]),e.soffit.quad([l[0],a-.05,l[1]],[d[0],a-.05,d[1]],[f[0],a+r-.05,f[1]],[i[0],a+r-.05,i[1]]),e.soffit.quad([d[0],a-.05,d[1]],[l[0],a-.05,l[1]],[i[0],a+r-.05,i[1]],[f[0],a+r-.05,f[1]]);const v=G0(o);for(let h=.18;h<o.len-.1;h+=.5)v(e.timberDark,h-.04,h+.04,0,.55-.12,a-.13,a-.05);v(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,a-.12,a-.02),v(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,a-.025,a+.06);{const[h,p]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let w=.1;w<0;w+=.21){const g=new Wt(.036,.04,.05,12,1,!1);g.rotateX(Math.PI/2),g.rotateY(Math.atan2(o.n[0],o.n[1])),g.translate(h+o.d[0]*w-o.n[0]*.028,a+.018,p+o.d[1]*w-o.n[1]*.028),ho.push(g)}}v(e.stucco,-.05,o.len+.05,-n-.14,-n+.02,o.H-.1,a+r),v(e.terra,-.06,o.len+.06,-n-.12,-n+.1,a+r-.02,a+r+.07),v(e.terra,-.06,o.len+.06,-n-.08,-n+.06,a+r+.07,a+r+.12);for(const h of[-.05,o.len+.05]){const p=u(h,.55),w=u(h,-n);e.stucco.quad([p[0],a-.05,p[1]],[w[0],a-.05,w[1]],[w[0],a+r-.03,w[1]],[p[0],a-.03,p[1]]),e.stucco.quad([p[0],a-.03,p[1]],[w[0],a+r-.03,w[1]],[w[0],a-.05,w[1]],[p[0],a-.05,p[1]])}}function _0(e,o,t,s,n,r,a,u){const d=new D0;d.moveTo(-t,s),d.lineTo(-r,s),d.lineTo(-r,a),d.absarc(0,a,r,Math.PI,0,!0),d.lineTo(r,s),d.lineTo(t,s),d.lineTo(t,n),d.lineTo(-t,n),d.lineTo(-t,s);const l=new N0(d,{depth:u,bevelEnabled:!1,curveSegments:28}),[i,f]=oe(e,o,0),c=new Ut().makeBasis(new K(e.az,0,-e.ax),new K(0,1,0),new K(e.ax,0,e.az));return c.setPosition(i,0,f),l.applyMatrix4(c),l}function Te(e,o,t,s,n,r,a,u){const[d,l]=oe(o,(t+s)/2,(n+r)/2);e.obox(d,l,o.ax,o.az,s-t,r-n,a,u)}function Hi(e){const o=new _e,t=new Gt;t.name="architecture";const s=new _e,n={stucco:new _e,painted:new _e,glass:new _e,timber:new _e,timberDark:new _e,ironG:new _e,ironB:new _e,terra:new _e,eaveClay:new _e,roof:new _e,lantern:new _e,ceramic:new _e,rubber:new _e,soffit:new _e,pane:new _e,awning:new _e,shutterG:new _e,coir:new _e,hose:new _e},r=[],a=[],u=[],d=[],l=rt(Lt.origin,Lt.along),i=[];$0=[],ho=[],Bo=[];const f=Fi();for(const y of Ia)f.push([St(y)]);const c=D1.filter(y=>!y.passage||y.passage==="Calle Elena covered walkway").map(y=>[St(y.ring),...y.holes.map(St)]);let v=[];try{v=f1.difference(f1.union(c[0],...c.slice(1)),...f)}catch(y){console.warn("pilot: clipping failed",y),v=c.map(F=>F)}const h=(y,F)=>{for(const N of D1)if(o0(y,F,N.ring)){const Y=y0(N.id)/4294967296;return N.floors>=2?5.75+Y*.5:N.floors===1?3.15+Y*.3:2.6}return 5.9};for(const y of v){const F=y[0];if(Math.abs(Uo(F))<1.5)continue;let N=0,Y=0;for(const ge of F)N+=ge[0],Y+=ge[1];N/=F.length,Y/=F.length;let ne=h(N,Y);if(!o0(N,Y,F)){const ge=F[0],ae=F[1];ne=h((ge[0]+ae[0])/2+.01,(ge[1]+ae[1])/2+.01)}n.stucco.seed=y0(String(N.toFixed(1)))%997/997;const le=Ye(y0(N.toFixed(1)+"/"+Y.toFixed(1)))()<.62,de=y.map((ge,ae)=>{const fe=ge.slice(0,-1),be=Uo(fe);return(ae===0?be>0:be<0)?fe:fe.slice().reverse()});for(const ge of de)for(let ae=0;ae<ge.length;ae++){const fe=ge[ae],be=ge[(ae+1)%ge.length],Ae=be[0]-fe[0],ve=be[1]-fe[1],k=Math.hypot(Ae,ve);if(k<.05)continue;const P=[Ae/k,ve/k],R=[P[1],-P[0]],[I,U]=$e(ht,(fe[0]+be[0])/2,(fe[1]+be[1])/2);(I>-2&&I<32&&Math.abs(U)<12?s:n.stucco).quad([be[0],-.02,be[1]],[fe[0],-.02,fe[1]],[fe[0],ne,fe[1]],[be[0],ne,be[1]],0,-.02);const q=(fe[0]+be[0])/2+R[0]*.5,j=(fe[1]+be[1])/2+R[1]*.5;if(_a(q,j))continue;let Z="back";for(const _ of Nt)x0(_,q,j).d<_.front+.6&&(Z="lane");q>Ce.x0&&q<Ce.x1&&j>Ce.z0&&j<Ce.z1&&(Z="pool");{const _=j>68?Un:Nn,$=_[0]-q,ce=_[1]-j,J=Math.hypot($,ce);Z==="back"&&J<30&&($*R[0]+ce*R[1])/J>.55&&k>2.5&&(Z="pool")}const L=kt(wt[0],q,j,.6)||kt(wt[1],q,j,.8)||kt(wt[3],q,j,.8);L&&(Z="back");const ue=Pa(q,j)?Ho([...Object.values(n).map(_=>_.idx),$0,ho,a,Bo]):void 0,pe={p:fe,q:be,d:P,n:R,len:k,H:ne,kind:Z};let E=.2;{const _=(fe[0]+be[0])/2,$=(fe[1]+be[1])/2;for(;E<8&&o0(_-R[0]*E,$-R[1]*E,F);)E+=.2}if(Z==="back"&&!L&&ge===de[0]&&k>2.4){const _=(fe[0]+be[0])/2+R[0]*1.6,$=(fe[1]+be[1])/2+R[1]*1.6;let J=_>lo.x0-12&&_<lo.x1+12&&$>lo.z0-12&&$<lo.z1+12&&!B1(v,_,$);for(const we of wt)kt(we,_,$,.6)&&(J=!1);J&&Ni(n,pe,Ye(y0("b"+fe[0].toFixed(2)+","+fe[1].toFixed(2))))}if(Z==="lane"||Z==="pool"){const _=Ye(y0(fe[0].toFixed(2)+","+fe[1].toFixed(2)));Bi(n,pe,_,a),_()<.35&&k>2&&u.push({p:fe,q:be,n:R,top:Math.min(ne,3.2)})}ae<0||ge!==de[0]||(le||Z==="lane"||Z==="pool"?k>.8&&Fo(n,pe,E/2-.05):k>.3&&$i(n,pe)),ue==null||ue()}if(le&&Math.abs(Uo(F))>28&&o0(N,Y,F)){const ge=Ye(y0("ch"+N.toFixed(1))),ae=N+(ge()-.5)*1.5,fe=Y+(ge()-.5)*1.5;o0(ae,fe,F)&&Ui(n,ae,fe,ne-.1,1.7+ge()*.5)}try{n.painted.horizontal(de[0],ne,!0,void 0,de.slice(1))}catch{}}const p=Ge,w=6.15,g=zt;n.painted.horizontal(gt(p,0,g,-Ee-.26,Ee+.26),go,!1),Te(n.stucco,p,0,g,-Ee-.3,Ee+.3,go,w);const{risers:m,rampLength:x,rampAcross:M}=Tt.level;Te(n.terra,p,m[2]+.04,g,-Ee,M[0],0,ke-.001),Te(n.terra,p,Tt.level.rampLength,g,M[0],Ee,0,ke-.001),Te(n.terra,p,st.a0,st.a1,-st.hw,st.hw,0,ke-.001);const S=ke/m.length;for(let y=0;y<2;y++){const F=m[y];Te(n.painted,p,F,m[y+1],-Ee,M[0],0,(y+1)*S-.03),Te(n.terra,p,F+.04,m[y+1],-Ee,M[0],(y+1)*S-.03,(y+1)*S),Te(n.painted,p,F,F+.04,-Ee,M[0],(y+1)*S-.03,(y+1)*S+.004)}Te(n.painted,p,m[2],m[2]+.04,-Ee,M[0],0,ke+.004);{const y=M[0],F=Ee,N=oe(p,0,y),Y=oe(p,0,F),ne=oe(p,x,y),le=oe(p,x,F);n.rubber.quad([N[0],.005,N[1]],[Y[0],.005,Y[1]],[le[0],ke,le[1]],[ne[0],ke,ne[1]]),n.painted.quad([N[0],0,N[1]],[ne[0],0,ne[1]],[ne[0],ke,ne[1]],[N[0],.005,N[1]])}const D=[];D.push(_0(p,-.3,Ee+.3,0,w,Ee-.05,1.72,.3)),D.push(_0(p,g-.3,Ee+.3,ke-.01,w,1.15,ke+1.42,.32));for(const[y,F]of[[g-.36,g-.3],[g+.02,g+.08]])for(const N of[-1,1]){const Y=N<0?-Ee:1.15,ne=N<0?-1.15:Ee;Te(n.painted,p,y,F,Y,ne,ke+1.37,ke+1.45),n.painted.horizontal(gt(p,y,F,Y,ne),ke+1.37,!1)}for(const y of[-1,1])Te(n.painted,p,g-.36,g+.08,y*1.15-.04,y*1.15+.04,ke+1.37,ke+1.45);for(const y of[-1,1])Te(n.painted,p,-.36,-.28,y*(Ee-.05),y*(Ee+.3),1.67,1.75);const z=st;Te(n.stucco,p,z.a0,z.a1+.3,-z.hw-.3,-z.hw,0,3.4),Te(n.stucco,p,z.a0,z.a1+.3,z.hw,z.hw+.3,0,3.4);const b=b0.opening/2+b0.pierWidth/2,T=ke+b0.height,C=z.a1;for(const y of[-b,0,b]){const F=b0.pierWidth/2;Te(n.painted,p,C-.13,C+.13,y-F,y+F,ke,T),Te(n.painted,p,C-.17,C+.17,y-F-.04,y+F+.04,T-.12,T)}const ee=new D0;ee.moveTo(-z.hw,T),ee.lineTo(z.hw,T);for(const y of[z.hw,b/2,0,-b/2,-z.hw])ee.lineTo(y,T+b0.headHeight*(Math.abs(y)===b/2?1:.55));ee.closePath();const Q=new N0(ee,{depth:.28,bevelEnabled:!1}),[H,re]=oe(p,C-.14,0);Q.applyMatrix4(new Ut().makeBasis(new K(-p.cx,0,-p.cz),new K(0,1,0),new K(p.ax,0,p.az)).setPosition(H,0,re)),D.push(Q);for(const y of[-1,1]){const F=y*b/2,N=(b-b0.pierWidth)/2;for(let Y=-3;Y<=3;Y++){const ne=F+Y*(N-.02)/3,le=Math.abs(Y)===3?.018:.007;Te(n.ironG,p,C-le,C+le,ne-le,ne+le,ke+.05,ke+2.095)}for(const Y of[.05,.95,1.84,2.05])Te(n.ironG,p,C-.034,C+.034,F-N,F+N,ke+Y,ke+Y+.045)}const V=dt,se=ke+2.25;for(const y of[-1,1]){Te(n.stucco,p,V.a0,V.a1+.3,y*V.hw,y*(V.hw+.3),0,se),Te(n.painted,p,V.a0,V.a1+.3,y*(V.hw-.04),y*(V.hw+.34),se,se+.07),Te(n.painted,p,V.a0+.3,V.a1-.3,y*V.path,y*(V.path+.1),ke,ke+.16);const F=oe(p,y>0?V.a0+.4:V.a1-.4,y*V.hw),N=oe(p,y>0?V.a1-.4:V.a0+.4,y*V.hw);u.push({p:F,q:N,n:[-p.cx*y,-p.cz*y],top:se+.05});for(let Y=V.a0+.6;Y<V.a1-.4;Y+=.6){const[ne,le]=oe(p,Y,y*(V.path+V.hw)/2+y*.05);d.push({x:ne,z:le,nx:p.cx*y,nz:p.cz*y,width:V.hw-V.path-.12,lane:"garden",s:Y})}}Te(n.terra,p,V.a0,V.a1+.3,-1.7,V.hw,0,ke-.001),Te(n.painted,p,V.a1,V.a1+.2,-1.7,V.hw,ke,se),u.push({p:oe(p,z.a0+.2,z.hw),q:oe(p,z.a1-.2,z.hw),n:[-p.cx,-p.cz],top:3.4}),u.push({p:oe(p,z.a1-.2,-z.hw),q:oe(p,z.a0+.2,-z.hw),n:[p.cx,p.cz],top:3.4});const ie=[],A=(y,F,N,Y)=>{const[ne,le]=oe(p,y,F);ie.push(new qn(Y,14,10).translate(ne,ke+N,le))};for(const{side:y,along:F,width:N,height:Y,bays:ne}of i1){const le=(ve,k,P,R,I,U,O)=>Te(ve,p,k,P,y*Ee-Math.max(y*R,y*I),y*Ee-Math.min(y*R,y*I),ke+U,ke+O),de=F-N/2,ge=F+N/2,ae=6.55,fe=Q0/2,be=ne[0]-fe,Ae=ne[1]+fe;for(const[ve,k]of[[0,be],[ne[0]+fe,de-.1],[ge+.1,ne[1]-fe],[Ae,ae-.44],[ae+.44,g]])le(n.painted,ve,k,-Ko-.06,0,-ke,2.65);le(n.painted,be,Ae,-.025,.016,-.04,l0),le(n.painted,de-.1,ge+.1,-.3,0,Y+.08,2.65),n.painted.horizontal(gt(p,de-.1,ge+.1,y*Ee,y*(Ee+.27)),ke+Y+.08,!1),le(n.terra,de-.1,ge+.1,-.26,-.025,0,l0);for(const ve of ne){const k=ve-fe,P=ve+fe,R=Ko,I=l0;le(n.terra,k,P,-R-.04,-.025,0,I);const U=new D0;U.moveTo(-fe,2.1),U.quadraticCurveTo(0,2.32,fe,2.1),U.lineTo(fe,2.65),U.lineTo(-fe,2.65),U.closePath();const O=new N0(U,{depth:R+.05,bevelEnabled:!1,curveSegments:18}),[q,j]=oe(p,ve,y*Ee+Math.min(y,0)*(R+.05));O.applyMatrix4(new Ut().makeBasis(new K(p.ax,0,p.az),new K(0,1,0),new K(p.cx,0,p.cz)).setPosition(q,ke,j));const Z=new je(O,e.painted);Z.castShadow=Z.receiveShadow=!0,t.add(Z);const L=(B,ue,pe,E,_,$,ce)=>le(B,ve+ue,ve+pe,E-R,_-R,I+$,I+ce);L(n.timberDark,-fe,fe,-.07,-.015,0,2.14),L(n.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const B of[-1,1])L(n.timberDark,B*.438-.023,B*.438+.023,-.016,.036,0,2.045),L(n.timber,B*.373-.036,B*.373+.036,.007,.026,.02,1.98);for(const B of[.02,.82,1.9])L(n.timber,-.34,.34,.007,.026,B,B+.08);for(let B=0;B<6;B++){const ue=-.33+B*.11;L(n.timberDark,ue,ue+.106,.008,.017,.1,1.9)}L(n.glass,-.117,.117,.017,.02,1.23,1.49);for(const B of[-.11,0,.11])L(n.ironG,B-.01,B+.01,.021,.047,1.18,1.54),L(n.ironG,-.18,.18,.04,.059,1.35+B,1.37+B);A(ve-.32,y*(Ee+R-.05),I+.86,.034),le(n.painted,ve-.37,ve+.37,-.82,-.14,I,I+.004);for(let B=0;B<9;B++){const ue=ve-.32+.08*B;le(n.ceramic,ue-.026,ue+.026,-.207,-.155,I+.004,I+.006)}for(const B of[-1,1])for(let ue=0;ue<7;ue++){const pe=ve+B*.327,E=-.28-ue*.08;le(n.ceramic,pe-.026,pe+.026,E,E+.05,I+.004,I+.006)}le(n.coir,ve-.29,ve+.29,-.81,-.22,I+.004,I+.019),le(n.painted,k,k+.022,-.46,-.38,1.16,1.25)}le(n.timberDark,de-.1,ge+.1,-.25,-.19,l0,Y+.08);for(const ve of[de-.1,ge])le(n.timberDark,ve,ve+.1,-.19,-.135,l0,Y),le(n.timber,ve+.016,ve+.084,-.135,-.128,l0,Y);le(n.timberDark,de-.1,ge+.1,-.19,-.135,Y,Y+.08),le(n.timber,de-.084,ge+.084,-.135,-.128,Y,Y+.064);for(const ve of[de,F]){const k=ve+N/2;le(n.timberDark,ve+.004,k-.004,-.19,-.16,l0+.004,Y);for(const[P,R]of[[.12,.79],[.9,Y-.1]]){for(const[I,U]of[[0,.134],[.017,.126]]){const O=ve+.06+I,q=k-.06-I,j=P+I,Z=R-I;for(const L of[O,q-.017])le(n.timberDark,L,L+.017,-.16,-U,j,Z);for(const L of[j,Z-.017])le(n.timberDark,O+.017,q-.017,-.16,-U,L,L+.017)}le(n.timber,ve+.1,k-.1,-.16,-.144,P+.04,R-.04)}}for(const ve of[-.055,.055])A(F+ve,y*(Ee+.132),.85,.03);le(n.painted,ae-.44,ae+.44,-.3,0,0,.97),le(n.painted,ae-.44,ae+.44,-.3,0,2.08,2.65),n.painted.horizontal(gt(p,ae-.44,ae+.44,y*Ee,y*(Ee+.17)),ke+2.08,!1),le(n.terra,ae-.46,ae+.46,-.25,.065,.96,1),n.terra.horizontal(gt(p,ae-.46,ae+.46,y*Ee,y*(Ee-.065)),ke+.96,!1),le(n.timberDark,ae-.44,ae+.44,-.25,-.17,1,2.08),Ct(n,le,ae-.44,ae,1,2.08,-.16),Ct(n,le,ae,ae+.44,1,2.08,-.16),le(n.ceramic,de-.245,de-.115,0,.016,1.53,1.66),le(n.painted,5.58,5.9,0,.012,.17,.38);for(let ve=0;ve<5;ve++)le(n.painted,5.62,5.86,.012,.025,.21+ve*.03,.223+ve*.03)}const W=new je(Z0(ie),e.brass);W.name="elena-brass-knobs",t.add(W);const X=Tt.signs[0],[he,ye]=oe(p,Math.min(X.along,x-X.width/2-.05),Ee);i.push({x:he,z:ye,y:ke+X.up,nx:-p.cx,nz:-p.cz,text:X.text.join(" "),w:X.width});const me=Tt.hatch;Te(n.painted,p,me.along-me.width/2,me.along+me.width/2,Ee-.025,Ee,me.up-me.height/2,me.up+me.height/2),Cn(n,p,Tt.lantern.along,go);{const y=oe(p,-.3,Ee+.3),F=oe(p,-.3,-Ee-.3),N=F[0]-y[0],Y=F[1]-y[1],ne=Math.hypot(N,Y),le=[N/ne,Y/ne];Fo(n,{p:y,d:le,n:[le[1],-le[0]],len:ne,H:w})}{const y=t0.gateway,F=y.opening[1],N=y.thickness/2,Y=new D0;Y.moveTo(-F-.16,0),Y.lineTo(-F,0),Y.lineTo(-F,y.archSpring),Y.absellipse(0,y.archSpring,F,y.archCrown-y.archSpring,Math.PI,0,!0,0),Y.lineTo(F,0),Y.lineTo(F+.16,0),Y.lineTo(F+.16,y.top-.13),Y.quadraticCurveTo(0,y.top+.13,-F-.16,y.top-.13);const ne=new N0(Y,{depth:y.thickness,bevelEnabled:!1,curveSegments:24});ne.rotateY(Math.atan2(ft.ax,ft.az));const[le,de]=oe(ft,-N,0);ne.translate(le,0,de),D.push(ne);const ge=new D0,ae=y.top-.13;ge.moveTo(-.98,ae-.02),ge.quadraticCurveTo(0,ae+.27,.98,ae-.02),ge.lineTo(.98,ae+.065),ge.quadraticCurveTo(0,ae+.355,-.98,ae+.065);const fe=new N0(ge,{depth:.42,bevelEnabled:!1,curveSegments:24}),[be,Ae]=oe(ft,-.21,0);fe.rotateY(Math.atan2(ft.ax,ft.az)).translate(be,0,Ae),D.push(fe);for(const[q,j,Z]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const L=Z/2;Te(n.ironB,ft,q-L,q+L,j-L,j+L,0,.004),Te(n.rubber,ft,q-L+.011,q+L-.011,j-L+.011,j+L-.011,.004,.007),Te(n.ironB,ft,q-.016,q+.016,j-.04,j+.04,.007,.009)}for(const q of y.points){const j=$e(ft,q[0],q[1])[1],Z=Math.sign(j),L=(J,we,Fe,qe,et,Xe,it)=>Te(J,ft,we,Fe,Math.min(qe*Z,et*Z),Math.max(qe*Z,et*Z),Xe,it);L(n.stucco,-N,N,F+.15,Math.abs(j),0,y.height),L(n.painted,-N-.025,N+.025,F+.14,Math.abs(j),1.99,2.06);for(let J=0;J<=8;J++){const we=-.9+.091*J,Fe=J===0||J===8?.018:.009;L(n.ironG,we-Fe,we+Fe,F-.044,F-.016,.045,1.99)}for(const J of[.045,.26,1.01,1.78,1.96])L(n.ironG,-.92,-.15,F-.05,F,J,J+.032);for(const J of[.23,1.54])L(n.ironB,-.22,-.1,F-.06,F+.04,J,J+.07);const B=Z>0?1.36:1.15;L(n.painted,.13,8.75,B,B+.18,0,Z>0?2.78:1.88),L(n.painted,.13,8.75,B-.025,B+.205,1.87,1.94);const ue=Z>0?2.55:1.02,pe=Z>0?1.62:1.07;L(n.timberDark,ue,ue+pe,B-.03,B,.62,2.02);for(let J=0;J<28;J++)L(n.timber,ue,ue+pe,B-.045,B-.03,.63+J*.049,.67+J*.049);L(n.painted,ue-.065,ue+pe+.065,B-.22,B,.51,.6),L(n.terra,ue-.08,ue+pe+.08,B-.24,B,.6,.635);for(let J=0;J<=12;J++){const we=ue+pe*J/12;L(n.ironG,we-.011,we+.011,B-.212,B-.19,.63,2.07)}for(const J of[.7,1.46,2.04]){L(n.ironG,ue,ue+pe,B-.22,B-.18,J,J+.028);for(const we of[ue,ue+pe])L(n.ironG,we-.012,we+.012,B-.2,B,J,J+.028)}for(const J of[1.3,2.2,4.7,5.6,6.5,7.4])L(n.painted,J-.4,J+.4,.79,B,0,.31),L(n.coir,J-.36,J+.36,.84,B-.05,.31,.32);const[E,_]=oe(ft,.16,Z*1.01),[$,ce]=oe(ft,.16,Z*2.38);u.push({p:[E,_],q:[$,ce],n:[-ft.ax,-ft.az],top:2.42,base:1.65})}const ve=Gn.walls.find(q=>q.id==="elena-north-corner-patio-wall");for(let q=0;q<2;q++){const j=ve.points[q],Z=ve.points[q+1],L=Math.hypot(Z[0]-j[0],Z[1]-j[1]),B=[(Z[0]-j[0])/L,(Z[1]-j[1])/L],ue=[B[1],-B[0]],pe={p:j,d:B,n:ue,H:ve.height},E=G0(pe);E(n.stucco,q===1?.012:-.12,L,-ve.thickness,0,0,ve.height),E(n.painted,-.14,L+.14,-ve.thickness-.03,.04,ve.height,ve.height+.065);const _=($,ce=0)=>[j[0]+$*B[0]+ce*ue[0],j[1]+$*B[1]+ce*ue[1]];if(q)qs(n,E,Po.lamp.at,Po.lamp.y-.33,a,pe);else{const{centre:$,y:ce,tileW:J,words:we,gap:Fe}=Po.sign,[qe,et]=_($-.04);i.push({x:qe,z:et,y:ce,nx:ue[0],nz:ue[1],text:we.join(" "),w:we.join("").length*J+2*Fe});const Xe=ve.doors[0],it=Math.hypot(Xe.at[0]-j[0],Xe.at[1]-j[1]);for(let vt=0;vt<10;vt++){const Vt=it+Xe.width*(vt/10-.5);E(n.timberDark,Vt,Vt+Xe.width/10-.003,0,.046,0,Xe.height)}E(n.ironB,it-.07,it-.035,.04,.1,1.07,1.14)}for(const $ of Po.climbers.filter(ce=>ce.segment===q))u.push({p:_($.from),q:_($.to),n:ue,top:$.base+$.height-.17,base:$.base,stemAt:q===0?.36:void 0})}const k=Lt.doorWidth/2;Te(n.painted,l,-2.5/2,Lt.wallWidth/2,-.09,.09,0,Lt.wallHeight+Lt.rise);for(const q of Lt.steps){Te(n.painted,l,-q.width/2,q.width/2,q.front,q.back,0,q.top-.02);for(let j=0;j<6;j++){const Z=q.width*(j/6-.5);Te(n.terra,l,Z,Z+q.width/6-.004,q.front,q.back-.004,q.top-.02,q.top)}}for(let q=0;q<9;q++){const j=k*(2*q/9-1);Te(n.timberDark,l,j,j+2*k/9-.003,-.115,-.086,Lt.rise,Lt.rise+Lt.doorHeight)}for(const q of[-k-Lt.frame.width,k])Te(n.painted,l,q,q+Lt.frame.width,-.15,.1,0,2.36);Te(n.painted,l,-.55,.55,-.19,.14,2.35,2.425),Te(n.ironB,l,.21,.27,-.165,-.11,1.31,1.37);const P=Gn.walls.find(q=>q.id==="cervantes-north-garden-wall-west"),[R,I]=P.points,U=rt(I,[R[0]-I[0],R[1]-I[1]]),O=Math.hypot(R[0]-I[0],R[1]-I[1]);Te(n.painted,U,0,O,-.11,.11,0,P.height+Ie),Te(n.painted,U,0,O,-.14,.14,P.height+Ie,P.height+Ie+.065);for(const q of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])u.push({p:oe(U,q,-.13),q:oe(U,q+2.12,-.13),n:[-U.cx,-U.cz],top:2.75,base:1.25});for(const q of[-.535,-.175])Te(n.ironB,lt,-1.015,-.665,q-.175,q+.175,0,.004),Te(o,lt,-1.004,-.676,q-.164,q+.164,.004,.006);w0.forEach((q,j)=>{const Z=Ie*(j+1)/w0.length;Te(n.painted,lt,q,w0[j+1]??bt,.02,.78,0,Z-.005),Te(o,lt,q-.016,q+.095,.01,.78,Z-.043,Z+.004)})}Ri(n,e,t,i,u);const Me=at,Re=6.05;Te(n.stucco,Me,qt,xt,-Oe-.3,-Oe,0,Re),Te(n.stucco,Me,qt,xt,Oe,Oe+.3,0,Re),Te(n.painted,Me,qt,xt,-Oe,Oe,jt,jt+.25),Te(n.stucco,Me,qt,xt,-Oe-.3,Oe+.3,Re-.2,Re),n.soffit.horizontal(gt(Me,qt,xt,-Oe,Oe),jt,!1),D.push(_0(Me,qt-.3,Oe+.3,0,Re,Oe-.1,Ie+1.48,.3)),D.push(_0(Me,xt-.3,Oe+.3,0,Re,1.1,Ie+1.73,.3));{const[y,F]=oe(Me,3.4,0);Cn(n,Me,3.4,jt),r.push({x:y,y:jt-.39,z:F}),a.push({x:y,y:jt-.39,z:F,hanging:!0});const N=oe(Me,qt-.3,-Oe-.3),Y=oe(Me,qt-.3,Oe+.3),ne=Y[0]-N[0],le=Y[1]-N[1],de=Math.hypot(ne,le),ge=[ne/de,le/de];Fo(n,{p:N,d:ge,n:[ge[1],-ge[0]],len:de,H:Re});const ae=oe(Me,1.68,Oe-.01);i.push({x:ae[0],y:Ie+1.74,z:ae[1],nx:-Me.cx,nz:-Me.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const fe of[-1,1]){const be=(Ae,ve,k,P,R,I,U)=>Te(Ae,Me,ve,k,fe*Oe-Math.max(fe*P,fe*R),fe*Oe-Math.min(fe*P,fe*R),Ie+I,Ie+U);be(n.painted,qt,7.1,0,.045,0,.14),be(n.timberDark,2.24,3.96,0,.084,0,2.3),be(n.painted,2.18,4.02,0,.26,0,.095),be(n.terra,2.23,3.97,.08,.24,.095,.11);for(const Ae of[2.33,3.11]){be(n.timber,Ae,Ae+.76,.084,.11,.11,2.22);for(const[ve,k]of[[.2,.86],[.97,2.13]])be(n.timberDark,Ae+.08,Ae+.68,.11,.132,ve,k),be(n.timber,Ae+.11,Ae+.65,.132,.145,ve+.035,k-.035)}for(const Ae of[3.02,3.16])be(n.ironB,Ae,Ae+.034,.11,.19,.92,.98);be(n.timberDark,5.13,5.91,0,.035,1,2.08);for(let Ae=0;Ae<18;Ae++)be(n.timber,5.16,5.88,.035,.056,1.04+.055*Ae,1.08+.055*Ae);be(n.terra,5.08,5.96,0,.13,.96,1)}}{const y=Nt.find(Ae=>Ae.id==="miguel-inner"),F=y.pts[y.pts.length-2],N=y.pts[y.pts.length-1],Y=rt(F,[N[0]-F[0],N[1]-F[1]]),ne=Math.hypot(N[0]-F[0],N[1]-F[1]);D.push(_0(Y,ne-.6,2.6,0,3.6,.85,Ie+2,.35));for(const Ae of[-1,1]){const ve=(R,I,U,O,q,j,Z)=>Te(R,tt,I,U,Ae>0?O:-q,Ae>0?q:-O,Ie+j,Ie+Z);ve(n.painted,-.36,Dt-.94,1.27,1.55,0,3.4),ve(n.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const R of[1.14,1.85]){for(const[I,U]of[[.12,.84],[.95,2.15]])ve(n.timber,R,R+.65,1.18,1.2,I,U);ve(n.ironB,R+.53,R+.58,1.13,1.19,.89,.95)}ve(n.painted,1.03,2.63,1.03,1.265,0,.08);const k=oe(tt,Dt-1,Ae*.54),P=oe(tt,Dt-1,Ae*1.7);u.push({p:k,q:P,n:[-tt.ax,-tt.az],top:3.28,base:2.48})}n.soffit.horizontal(gt(tt,-.35,Dt,-1.27,1.27),jt,!1),Te(n.painted,tt,-.35,Dt,-1.4,1.4,jt,jt+.24);for(const Ae of[2.55,7.35])Cn(n,tt,Ae,jt);for(const Ae of[-1,1]){const ve=1.27*Ae,k=Math.min(ve,ve-Ae*.05),P=Math.max(ve,ve-Ae*.05);Te(n.timberDark,tt,6.35,7.26,k,P,Ie,Ie+2.14);for(let R=0;R<3;R++)Te(n.timber,tt,6.43,7.18,k-.02,P+.02,Ie+.16+R*.63,Ie+.71+R*.63)}D.push(_0(tt,Dt-1.18,1.55,0,4,1.05,Ie+1.68,.24));const le=oe(Y,ne-.6,2.6),de=oe(Y,ne-.6,-2.6),ge=de[0]-le[0],ae=de[1]-le[1],fe=Math.hypot(ge,ae),be=[ge/fe,ae/fe];Fo(n,{p:le,d:be,n:[be[1],-be[0]],len:fe,H:3.6})}const We=(y,F)=>{const[N,Y]=$e(lt,y,F);return N>-.95&&N<4.3&&Y<0},Qe=(y,F)=>B1(v,y,F),Be=(y,F)=>kt(wt[1],y,F,.35)||kt(wt[2],y,F,.35)||kt(wt[3],y,F,.35)||kt(wt[0],y,F,.1);for(const y of Nt){let F=0;for(let N=0;N+1<y.pts.length;N++){const Y=y.pts[N],ne=y.pts[N+1],le=Math.hypot(ne[0]-Y[0],ne[1]-Y[1]),de=[(ne[0]-Y[0])/le,(ne[1]-Y[1])/le];for(const ge of[-1,1]){const ae=[-de[1]*ge,de[0]*ge],fe=.3;let be=null,Ae=null;const ve=P=>{if(be===null)return;const R=be,I=P,U=Y[0]+de[0]*((R+I)/2)+ae[0]*(y.hw+.06),O=Y[1]+de[1]*((R+I)/2)+ae[1]*(y.hw+.06),q=ys(U,O);if(y.id==="cervantes"&&ge>0&&(N===2||N===1&&R>le-1.3)){be=null;return}if(y.id==="cervantes"&&N===2){const j=(L,B,ue)=>[Y[0]+de[0]*L+ae[0]*B,ue,Y[1]+de[1]*L+ae[1]*B],Z=[R,...R<bt&&I>bt?[bt]:[],I];for(let L=1;L<Z.length;L++){const B=Z[L-1],ue=Z[L],pe=.18+Ie*Math.min(1,B/bt),E=.18+Ie*Math.min(1,ue/bt),_=ge>0?.75:.87,$=1.62-_;n.painted.quad(j(B,_,pe),j(B,$,pe),j(ue,$,E),j(ue,_,E)),n.painted.quad(j(B,_,0),j(B,_,pe),j(ue,_,E),j(ue,_,0)),n.painted.quad(j(ue,$,0),j(ue,$,E),j(B,$,pe),j(B,$,0))}be=null;return}n.painted.obox(U,O,de[0],de[1],I-R,.12,0,q+.2),be=null},k=P=>{if(Ae===null)return;const R=Ae,I=P;if(I-R>.5){const U=y.front+.13,O=Y[0]+de[0]*((R+I)/2)+ae[0]*U,q=Y[1]+de[1]*((R+I)/2)+ae[1]*U,j=y.id==="cervantes"&&In(O,q)?Ho([n.stucco.idx,n.painted.idx]):void 0,Z=1.85;n.stucco.obox(O,q,de[0],de[1],I-R,.26,-.02,Z),n.painted.obox(O,q,de[0],de[1],I-R+.02,.32,Z,Z+.06),n.painted.obox(O,q,de[0],de[1],I-R,.2,Z+.06,Z+.12),j==null||j();const L=[Y[0]+de[0]*R+ae[0]*y.front,Y[1]+de[1]*R+ae[1]*y.front],B=[Y[0]+de[0]*I+ae[0]*y.front,Y[1]+de[1]*I+ae[1]*y.front];u.push({p:L,q:B,n:[-ae[0],-ae[1]],top:Z+.1})}Ae=null};for(let P=0;P<le;P+=fe){const R=P+fe/2,I=Y[0]+de[0]*R+ae[0]*(y.hw+.06),U=Y[1]+de[1]*R+ae[1]*(y.hw+.06);let O=!Qe(I,U)&&!Be(I,U);for(const qe of Nt)qe!==y&&x0(qe,I,U).d<qe.hw+.1&&(O=!1);for(const qe of wt)kt(qe,I,U,.05)&&(O=!1);I>Ce.x0&&I<Ce.x1&&U>Ce.z0&&U<Ce.z1&&(O=!1);const q=y.id==="pool-link"||y.id==="elena-north"&&R<gs+8.8,j=y.id==="cervantes"&&ge>0&&Math.abs($e(l,I,U)[0])<.72,Z=y===xs||y===a1&&(N>0||R>29.6||R<(ge>0?18.6:10)),L=y.id==="cervantes"&&ge<0&&We(I,U);(j||q||Z||L)&&(O=!1);const B=y.id==="cervantes"&&In(I,U);O&&!B&&be===null&&(be=P),(!O||B)&&ve(P);const ue=Y[0]+de[0]*R+ae[0]*(y.front+.15),pe=Y[1]+de[1]*R+ae[1]*(y.front+.15);let E=!Qe(ue,pe)&&!Be(ue,pe)&&!On(ue,pe,.3);for(const qe of Nt)qe!==y&&x0(qe,ue,pe).d<qe.front+.05&&(E=!1);Math.hypot(ue+145.08,pe-52.69)<3.3&&(E=!1),(Z||L||q||y.id==="elena-north"&&ge>0&&R>33||y.id==="cervantes"&&ge>0&&F+R>12.5)&&(E=!1),E&&Ae===null&&(Ae=P),E||k(P);const _=(y.hw+.15+y.front)/2,$=Y[0]+de[0]*R+ae[0]*_,ce=Y[1]+de[1]*R+ae[1]*_,[J,we]=$e(lt,$,ce);!(J>-.8&&J<4.2&&we<-.7&&we>-3)&&O&&!Qe($,ce)&&!On($,ce,.1)&&Math.round(R/fe)%2===0&&d.push({x:$,z:ce,nx:ae[0],nz:ae[1],width:y.front-y.hw-.2,lane:y.id,s:F+R})}ve(le),k(le)}F+=le}}n.painted.obox((Ce.x0+Ce.x1)/2,Ce.z1+.1,1,0,Ce.x1-Ce.x0,.2,0,.5);const De=(y,F,N=!0,Y="")=>{if(!y.vertexCount)return;const ne=new je(y.build(),F);ne.castShadow=N,ne.receiveShadow=!0,ne.name=Y,t.add(ne)};De(s,Ps(),!0,"eva-whitewash"),De(n.stucco,e.stucco,!0,"stucco"),De(n.painted,e.painted,!0,"painted"),De(n.glass,e.glass,!1,"glass"),De(n.timber,e.timber,!0,"timber"),De(n.timberDark,e.timberDark,!0,"timberDark"),De(n.ironG,e.ironGreen,!0,"ironG"),De(n.ironB,e.ironBlack,!0,"ironB"),De(n.terra,e.terracotta,!0,"terra"),De(n.eaveClay,e.pot,!0,"eave-course"),De(n.roof,e.roof,!0,"roof"),De(n.soffit,e.painted,!1,"soffit"),De(n.lantern,e.lanternPane,!1,"lantern"),De(n.pane,e.lanternPane,!1,"lantern-panes");{const y=new qn(.032,12,8);for(const F of r){const N=new je(y,e.bulb);N.position.set(F.x,F.y,F.z),N.scale.set(1,1.35,1),t.add(N)}}if($0.length){const y=new je(Z0($0),e.ironBlack);y.castShadow=!0,y.receiveShadow=!0,y.name="lantern-iron",t.add(y)}if(ho.length){const y=new je(Z0(ho),e.terracotta);y.castShadow=!0,y.receiveShadow=!0,y.name="tile-mouths",t.add(y)}De(o,e.junctionStone,!0,"elena-inserts"),De(n.ceramic,e.ceramicBlue,!1,"ceramic"),De(n.awning,e.awning,!0,"awnings"),De(n.shutterG,e.timberGreen,!0,"shutters-green"),De(n.coir,e.coir,!1,"doormats"),De(n.hose,e.hose,!0,"hose"),De(n.rubber,e.rubber,!1,"rubber");for(const[y,F]of D.entries()){const N=new je(F,y<2?e.painted:e.stucco);N.castShadow=!0,N.receiveShadow=!0,t.add(N)}{const[y,F]=oe(Ge,zt/2,0),[N,Y]=oe(at,xt/2,0),ne=de=>Math.min(Math.hypot(de[0]-y,de[1]-F),Math.hypot(de[0]-N,de[1]-Y)),le=Bo.slice().sort((de,ge)=>ne(de)-ne(ge)).slice(0,24);Pe.uStains.value.forEach((de,ge)=>le[ge]?de.set(le[ge][0],le[ge][1],le[ge][2],le[ge][3]):de.set(0,0,0,0))}return{group:t,masses:v,lanterns:a,climbers:u,beds:d,signs:i,bulbs:r}}function Oi(){return{stucco:G1(),stuccoWarm:G1(new ze(1,.97,.92),"stuccoWarm"),painted:Or(),glass:Jr(),timber:Ro(new ze(.3,.15,.07),"timber"),timberDark:Ro(new ze(.16,.085,.045),"timberDark"),timberBench:Ro(new ze(.11,.07,.045),"timberBench"),ironGreen:Bn(new ze(.035,.085,.055),"ironGreen"),ironBlack:Bn(new ze(.018,.018,.02),"ironBlack"),terracotta:Xr(),rubber:Kr(),roof:Zr(),leaves:Sn("leaves",.72),bracts:Sn("bracts",.6),fronds:Sn("fronds",.5),bark:R1(),palmBark:R1(new ze(.24,.19,.13),"palmbark"),pot:ei(),ceramicBlue:Jo(null,new ze(.55,.62,.78),"ceramicBlue"),ceramicWhite:Jo(null,new ze(.8,.8,.76),"ceramicWhite"),coping:ti(),steel:si(),poolTile:ri(),awning:Qr(),lantern:q1(7),lanternPane:ii(),bulb:q1(55),foliageCore:ni(),brass:oi(),lawnLime:Ue({key:"elena-rim",surface:`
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
}`}),junctionStone:Ue({key:"elena-aggregate",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise(wp*410.);
  float stone = smoothstep(.20,.66,vnoise(wp*295.));
  s.albedo = mix(vec3(.138,.127,.11),vec3(.66,.64,.58),stone)*(.82+.40*grit);
  s.rough=.94;
  s.height=.001*(grit+stone);
  return s;
}`}),lawn:Ue({key:"elena-turf",uniforms:{uPoolPlan:{value:ms()}},surface:`
${vs}
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  // D2's sightline skirts sit 4 cm above the water behind the ground.
  // Respect the same hole as the ground until #389 trims the skirts.
  if (abs(wp.y + 0.12) < 0.001 && readPool(wp.xz, wp.z > 82.0).r > 0.5) discard;
  PS s = newPS();
  float grain = vnoise2(wp.xz * 138.);
  float dry = smoothstep(0.36,0.77,fbm2(wp.xz*1.24)+0.15*(grain-0.52));
  s.albedo = mix(vec3(0.095,0.175,0.042),vec3(0.30,0.235,0.087),dry)*(0.68+0.58*grain);
  s.rough=0.94;
  s.height=grain*0.003;
  return s;
}`}),cushion:q0(new ze(.72,.68,.6),"cushion"),lounger:q0(new ze(.75,.74,.72),"loungerframe"),lifeRing:q0(new ze(.75,.12,.06),"lifering"),lifeRingWhite:q0(new ze(.8,.8,.78),"liferingw"),soil:q0(new ze(.12,.08,.05),"soil"),timberGreen:Ro(new ze(.035,.11,.06),"timberGreen"),coir:ci(),hose:q0(new ze(.03,.22,.06),"hose"),soilMound:li()}}function Yi(e,o,t){const{water:s,id:n}=o,r=new _e,a=new _e,u=new _e;u.horizontal(s,Fr);const d=s.map(([i,f],c)=>{const[v,h]=s[(c+s.length-1)%s.length],[p,w]=s[(c+1)%s.length],g=Math.hypot(w-h,p-v);return(m,x)=>[i+(w-h)*m/g,x,f-(p-v)*m/g]});let l=0;for(let i=0;i<s.length;i++){const f=(i+1)%s.length,c=d[i],v=d[f],h=l+Math.hypot(s[i][0]-s[f][0],s[i][1]-s[f][1]);a.quadUV(c(0,-.4),v(0,-.4),v(0,0),c(0,0),[l,-.4],[h,-.4],[h,0],[l,0]);const p=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let w=1;w<p.length;w++){const g=p[w-1],m=p[w];r.quadUV(c(...g),v(...g),v(...m),c(...m),[l,0],[h,0],[h,.03],[l,.03])}l=h}for(const[i,f,c]of[[a,t.poolTile,"mosaic"],[r,t.coping,"coping"],[u,ai(o),"water"]]){const v=new je(i.build(),f);v.name=n+"-"+c,v.receiveShadow=!0,v.castShadow=c==="coping",e.add(v)}}function Xi(e,o){const t=new Gt;t.name="pool-gardens";const s=[];for(const c of o)Yi(t,c,e);const n=[],r=(c,v=.022)=>{const h=new la(c.map(p=>new K(...p)));n.push(new ua(h,c.length*7,v,10,!1))},a=(c,v)=>{n.push(new Wt(.055,.07,.028,16).translate(c,.014,v))};function u(c,v,h){const[p,w]=h,g=v[0]-c[0],m=v[1]-c[1],x=Math.hypot(g,m);for(const M of[-1,1]){const[S,D]=M<0?c:v,z=p+g*M/2,b=w+m*M/2;a(S,D),r([[S,0,D],[S,.59,D],[(S+z)/2,.79,(D+b)/2],[z,.56,b],[z,-.96,b]]),s.push({x:S,z:D,r:.09})}for(const M of[-.12,-.44,-.76])n.push(new po(x,.028,.1).rotateY(-Math.atan2(m,g)).translate(p,M,w))}for(const c of o)for(const v of c.ladders??[])u(...v);for(const{steps:c}of o){if(!c)continue;const{start:[v,h],forward:[p,w]}=c;for(const g of[-.35,.35]){const m=(M,S)=>[v+M*p-g*w,S,h+M*w+g*p],x=m(-.35,0);a(x[0],x[2]),r([x,m(-.35,.68),m(-.21,.86),m(.12,.8),m(.95,.39),m(1.11,.21),m(1.11,-.74)]),s.push({x:x[0],z:x[2],r:.08})}}for(const[c,v]of o.flatMap(h=>h.showers??[]))a(c,v),r([[c,0,v],[c,1.8,v],[c-.03,1.99,v],[c-.19,2.13,v],[c-.33,2.13,v],[c-.36,2.09,v]],.024),n.push(new Wt(.031,.068,.046,20).translate(c-.36,2.07,v)),n.push(new Wt(.027,.03,.07,16).rotateZ(Math.PI/2).translate(c-.041,1.04,v)),s.push({x:c,z:v,r:.07});const d=[],l=[];for(const[c,v]of o.flatMap(h=>h.covers??[]))d.push(new Wt(.14,.14,.008,48).translate(c,.004,v)),l.push(new Wt(.012,.012,.003,12).translate(c+.08,.009,v));for(const[c,v]of o.flatMap(h=>h.drains??[])){const h=new _e;h.box(c-.19,0,v-.19,c+.19,.006,v+.19),d.push(h.build()),l.push(new Wt(.15,.15,.006,48).translate(c,.009,v));for(const p of[.054,.079,.104,.129])n.push(new zo(p,.004,6,48).rotateX(Math.PI/2).translate(c,.013,v));for(let p=0;p<4;p++)n.push(new po(.27,.005,.008).rotateY(p*Math.PI/4).translate(c,.014,v));n.push(new Wt(.042,.042,.01,24).translate(c,.015,v))}for(const[c,v]of[[d,e.coping],[l,e.ironBlack]]){if(!c.length)continue;const h=new je(Z0(c),v);h.receiveShadow=!0,t.add(h)}const i=[],f=[];for(const{centre:c,rings:v}of o)for(const[h,p]of v??[]){const w=Math.atan2(c[0]-h,c[1]-p);a(h,p),n.push(new Wt(.025,.031,1.23,12).translate(h,.615,p));const g=m=>m.translate(0,0,.104).rotateY(w).translate(h,.92,p);n.push(new po(.042,.04,.21).rotateY(w).translate(h+.08*Math.sin(w),1.135,p+.08*Math.cos(w))),i.push(g(new zo(.287,.064,14,56)));for(let m=0;m<4;m++)f.push(g(new zo(.287,.066,14,6,.32).rotateZ(m*Math.PI/2-.16))),f.push(g(new zo(.351,.006,6,16,Math.PI/2).rotateZ(m*Math.PI/2)));s.push({x:h,z:p,r:.13})}for(const[c,v]of[[n,e.steel],[i,e.lifeRing],[f,e.lifeRingWhite]]){if(!c.length)continue;const h=new je(Z0(c),v);h.castShadow=h.receiveShadow=!0,t.add(h)}return{group:t,obstacles:s}}function Ki(e){const{group:o,obstacles:t}=Xi(e,[rn,cn]),s=new _e,n=new _e;s.box(-.55,0,-.45,.55,.51,.45),s.box(-.575,.51,-.475,.575,.57,.475);for(const r of[-1,1]){const a=r*.265;n.box(a-.235,.048,.45,a+.235,.477,.454);for(let u=0;u<10;u++)s.box(a-.228,.062+.04*u,.454,a+.228,.09+.04*u,.472);n.box(a-.02,.38,.471,a+.02,.42,.485)}for(const[r,a]of[[s,e.painted],[n,e.ironBlack]]){const u=new je(r.build(),a);u.position.set(-171.28,0,19.6),u.rotation.y=40.1*Math.PI/180,u.castShadow=u.receiveShadow=!0,o.add(u)}return t.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:t}}function Zi(e,o){const s=Math.max(96,Math.round(512/o*.22)),n=document.createElement("canvas");n.width=512,n.height=s;const r=n.getContext("2d");r.fillStyle="#e9e6dc",r.fillRect(0,0,512,s);const a=Math.max(1,Math.round(o/.15));r.strokeStyle="rgba(120,120,110,0.55)",r.lineWidth=2;for(let d=1;d<a;d++)r.beginPath(),r.moveTo(d/a*512,0),r.lineTo(d/a*512,s),r.stroke();if(r.strokeStyle="#1d3f8f",r.lineWidth=s*.06,r.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),r.fillStyle="#1d3f8f",r.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",r.textAlign="center",r.textBaseline="middle",r.fillText(e,512/2,s*.54,512*.86),e==="CALLE ELENA 18 36"){r.clearRect(0,0,512,s);let d=0;for(const l of e.split(" ")){const i=l.length*34;r.fillStyle="#14181e",r.fillRect(d,15,i,66),r.fillStyle="#faf9ed",r.font="bold 44px Georgia, serif",r.fillText(l,d+i/2,50,i-6),d+=i+12}}if(e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const d=e.includes("MIGUEL"),l=512/e.length;r.clearRect(0,0,512,s),r.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...e].forEach((i,f)=>{i!==" "&&(r.fillStyle=d?"#181923":"#fffced",r.fillRect(f*l+1,0,l-2,s),r.fillStyle=d?"#fffced":"#171827",r.fillText(i,(f+.5)*l,s*.54,l-5))})}const u=new e1(n);return u.colorSpace=ts,u.anisotropy=4,u}function so(e,o=18){return new ss(e.map(([t,s])=>new ut(t,s)),o)}function Ji(e,o){const t=new Gt;t.name="props";const s=[],n=[];for(const g of o.signs){const m=g.text.length<=3?.18:.22,x=new os(g.w,m),M=Jo(Zi(g.text,g.w),new ze(.8,.8,.76),"sign-"+g.text.replace(/\s/g,"")),S=new je(x,M);S.position.set(g.x+g.nx*.012,g.y,g.z+g.nz*.012),S.lookAt(g.x+g.nx,g.y,g.z+g.nz),t.add(S)}const r=so([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),a=so([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),u=so([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),d=so([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),l=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],i=so(l,32),f=i.getIndex().array,c=(l.length-1)*6,v=[],h=[];for(let g=0;g<f.length;g+=c){const m=g+c;v.push(...f.subarray(g,m-6)),h.push(...f.subarray(m-6,m))}i.setIndex(v.concat(h)),i.clearGroups(),i.addGroup(0,v.length,0),i.addGroup(v.length,h.length,1);const p=Ue({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${ke.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${Ge.ox},${Ge.oz}), vec2(${Ge.cx},${Ge.cz})));
      float grain = vnoise(wp * 135.);
      float patchiness = fbm3(wp * vec3(12.,17.,12.)) + .19*(grain-.5);
      float lime = smoothstep(.54,.65,patchiness + .075*south - .28*height);
      vec3 clay = vec3(.30,.086,.041) * (.72 + .42*patchiness + .12*grain);
      s.albedo = mix(clay, vec3(.65,.53,.41), lime * mix(.15,.87,south));
      s.albedo *= .51 + .49*smoothstep(.015,.115,height);
      s.rough = .87;
      s.height = grain*.001 + lime*.0013;
      return s;
    }`}),w=(g,m,x,M,S="none",D=!1,z=0)=>{const b=z&&M?new je(i,[p,e.soil]):new je(D?u:M?r:a,D?e.ceramicBlue:e.pot);b.position.set(g,m+(z?.012*(M?1:.7):.03),x);const T=new je(d,z?p:e.pot);T.position.set(g,m,x),T.scale.setScalar(M?1:.7),T.receiveShadow=!0,t.add(T),b.rotation.y=g*3.1,b.castShadow=!0,b.receiveShadow=!0,t.add(b);const C=M?.5:D?.55:.31;s.push({x:g,y:m+C+(z&&M?.47-z*.055:M?.45:.26),z:x,r:z&&M?.46:M?.48:.28,n:M?520:180,flower:S,hall:!!z}),n.push({x:g,z:x,r:M?.38:.25})};for(const g of[-1,1]){const[m,x]=oe(Ge,8.25,g);w(m,ke,x,!0,"none",!1,g)}for(const[g,m]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[x,M]=oe(Ge,g,m);w(x,ke,M,!1,"none",!1,Math.sign(m));for(let S=0;S<3;S++){const[D,z]=oe(Ge,g+.24*S,m);s.push({x:D,y:ke+.81+S*.23+(m>0?.12:0),z,r:.34+.03*S,n:235,hall:!0})}}for(const[g,m,x]of[[1.78,-Oe+.35,!0],[1.68,Oe-.35,!0],[5.6,-Oe+.3,!1]]){const[M,S]=oe(at,g,m);w(M,Ie,S,x,"none",!x)}for(const g of[-1,1]){const[m,x]=oe(tt,Dt-1.72,g*.86);w(m,Ie,x,!1,"red")}for(const[g,m]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])w(g,0,m,!1,"red");{const g=new _e,[m,x]=oe(at,5.75,Oe-.28),M=at.ax,S=at.az;for(let z=-2;z<=2;z++)g.obox(m+at.cx*z*.082,x+at.cz*z*.082,M,S,1.5,.074,.42,.46);for(const z of[.55,.67,.79])g.obox(m+at.cx*.17,x+at.cz*.17,M,S,1.5,.045,z,z+.105);for(const z of[-.65,.65])g.obox(m+M*z,x+S*z,M,S,.06,.4,0,.42),g.obox(m+M*z+at.cx*.17,x+S*z+at.cz*.17,M,S,.05,.05,.42,.9);const D=new je(g.build().translate(0,Ie,0),e.timberBench);D.castShadow=!0,D.receiveShadow=!0,t.add(D),n.push({x:m+M*.5,z:x+S*.5,r:.35},{x:m-M*.5,z:x-S*.5,r:.35})}return{group:t,balls:s,obstacles:n}}const Qi=`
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
}`,ec=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function tc(e){const o=new Gt;o.name="motes";const t=[];for(const n of e){const r=new Float32Array(n.n*3),a=new Float32Array(n.n*4);for(let h=0;h<n.n;h++)a[h*4]=Math.random(),a[h*4+1]=Math.random(),a[h*4+2]=Math.random(),a[h*4+3]=Math.random();const u=new Ot;u.setAttribute("position",new d1(r,3)),u.setAttribute("aSeed",new d1(a,4));const d=n.a1-n.a0,l=n.c1-n.c0,i=new Qn({vertexShader:Qi,fragmentShader:ec,uniforms:{uTime:Pe.uTime,uSunColor:Pe.uSunColor,tShadow:{value:null},uShadowMat:{value:new Ut},uBoxMin:{value:new K(0,n.y0,0)},uBoxSize:{value:new K(d,n.y1-n.y0,l)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:fa,depthWrite:!1,transparent:!0}),f=new ha(u,i);f.frustumCulled=!1;const[c,v]=oe(n.f,n.a0,n.c0);f.matrixAutoUpdate=!1,f.matrix.makeBasis(new K(n.f.ax,0,n.f.az),new K(0,1,0),new K(n.f.cx,0,n.f.cz)),f.matrix.setPosition(c,0,v),f.renderOrder=20,o.add(f),t.push(i)}return{group:o,bind:(n,r)=>{const a=n.shadow.map;for(const u of t)u.uniforms.tShadow.value=a?a.texture:null,u.uniforms.uShadowMat.value.copy(n.shadow.matrix),u.uniforms.uPx.value=r,u.uniforms.uBias.value=Math.abs(n.shadow.bias)*1.5+3e-4,u.visible=!!a}}}async function oc(e,o,t){const s=new Gt;s.name="world";const n=Oi(),r=()=>new Promise(A=>setTimeout(A,0));o(.05,"Laying the terracotta");const a=Yr(di(vi)),u=new je(Si(Cs),a);u.receiveShadow=!0,u.name="ground",s.add(u);{const A=new Ot,W=[[1,zt,-Ee,.12],[Tt.level.rampLength,zt,.12,Ee],[zt,st.a1,-st.hw,st.hw],[dt.a0,dt.a1+.3,-1.7,dt.hw]],X=[],he=[];for(const[Me,Re,We,Qe]of W){const Be=X.length/3;for(const[De,y]of[[Me,We],[Re,We],[Re,Qe],[Me,Qe]]){const[F,N]=oe(Ge,De,y);X.push(F,ke,N)}he.push(Be,Be+2,Be+1,Be,Be+3,Be+2)}if(A.setAttribute("position",new ot(X,3)),A.setAttribute("normal",new ot(X.map((Me,Re)=>Re%3===1?1:0),3)),A.setAttribute("uv",new ot(new Array(X.length/3*2).fill(0),2)),A.setIndex(he),A.computeVertexNormals(),A.getAttribute("normal").getY(0)<0){for(let Me=0;Me<he.length;Me+=3)[he[Me+1],he[Me+2]]=[he[Me+2],he[Me+1]];A.setIndex(he),A.computeVertexNormals()}const me=new je(A,a);me.receiveShadow=!0,s.add(me)}await r();const d=new _e,l=(A,W,X,he,ye,me,Me=me)=>{const Re=(We,Qe,Be)=>{const[De,y]=oe(A,We,Qe);return[De,Be,y]};d.quad(Re(W,he,me),Re(W,ye,me),Re(X,ye,Me),Re(X,he,Me))},i=-1.075;l(lt,0,bt,i,.02,0,Ie);const[f,c]=oe(lt,0,i),[v,h]=oe(lt,bt,i),p=[-lt.cx,0,-lt.cz];d.tri(d.vertex([f,0,c],p,0,0),d.vertex([v,Ie,h],p,bt,Ie),d.vertex([v,0,h],p,bt,0)),w0.forEach((A,W)=>l(lt,A,w0[W+1]??bt,.02,.77,Ie*(W+1)/w0.length)),s.add(Ci(n,a)),s.add(ki(n)),s.add(Mi(n,a)),s.add(Di(n,t.foliageDensity)),l(lt,bt,is,-1.12,1.12,Ie);const w=(A,W=!1)=>{const X=Me=>$e(lt,...oe(at,Me,A))[1],he=W?xt:(-1.12-X(0))/(X(1)-X(0)),[ye,me]=oe(at,he,A);return[ye,Ie+(W?.001:0),me]};d.quad(w(-Oe),w(Oe),w(Oe,!0),w(-Oe,!0)),l(At,0,Ne.end,-.64,Ne.across[0],0,.5),Ne.risers.forEach((A,W)=>l(At,A+S0,Ne.risers[W+1]??Ne.end,Ne.across[0],Ne.across[1],.5*(W+1)/Ne.risers.length)),s.add(Ai(n));const g=Nt.find(A=>A.id==="miguel-inner");for(let A=1;A<g.pts.length;A++){const[W,X]=g.pts[A-1],[he,ye]=g.pts[A],me=rt([W,X],[he-W,ye-X]);l(me,-.07,Math.hypot(he-W,ye-X)+.07,-1.15,1.15,Ie+5e-4*A)}const m=(A,W)=>{const[X,he]=oe(tt,-.35,A);if(W)return[X,Ie+.002,he];const me=(-1.5-$e(ht,X,he)[1])/(tt.ax*ht.cx+tt.az*ht.cz);return[X+tt.ax*me,Ie,he+tt.az*me]};d.quad(m(-1.27,!0),m(1.27,!0),m(1.27,!1),m(-1.27,!1)),ws.draw(d);const x=new je(d.build(),a);x.receiveShadow=!0,x.name="cervantes-upper-lane",s.add(x),o(.2,"Raising the walls");const M=Hi(n);M.signs.push(...La),s.add(M.group),s.add(fi(n,t.foliageDensity,!1)),await r(),o(.45,"Filling the pools");const S=Ki(n);s.add(S.group);const D=Ji(n,M);s.add(D.group),await r();const z=[...S.obstacles,...D.obstacles],b=(A,W)=>{const[X,he]=$e(Ge,A,W);if(X>=st.a1-.34&&X<=dt.a1&&Math.abs(he)<dt.hw)return!1;const ye=X>zt-.55?1.15:Ee;let me=X>=-1.38&&X<st.a1-.34&&Math.abs(he)<ye-.22;if(Wn(X,he,.22)&&(me=!0),X>=0&&X<st.a1&&Math.abs(he)<Ee&&!me)return!1;for(const ne of Nt){const le=x0(ne,A,W);le.d<=ne.hw-.05&&le.s>=ne.walk[0]&&le.s<=ne.walk[1]&&(me=!0)}if(!me)for(const ne of wt)kt(ne,A,W,-.22)&&(me=!0);!me&&A>Ce.x0+.25&&A<Ce.x1&&W>Ce.z0+.25&&W<Ce.z1-.25&&(me=!0),!me&&A>-137.65&&A<-119.7&&W>85.8&&W<99.3&&(me=jn(A,W)||A>-137.58+Math.max(0,W-89.43)*.45&&A<-121&&W>86.3&&W<98);const[Me,Re]=$e(Mo,A,W);Me>=-.56&&Me<M0-.22&&Math.abs(Re)<.31&&(me=!0);const[We,Qe]=$e(At,A,W);if(We>=0&&We<Ne.end&&(Qe<-.6||Qe>Ne.across[1])&&Math.abs(Qe)<1.4||We>2.4&&We<3.7&&Math.abs(Qe)>.61&&Math.abs(Qe)<1.4||(me=Ea(A,W)||Dr(A,W)||b1(A,W)||(qa(A,W)??me),Da(A,W)||!me&&!za(A,W))||W>89&&W<101&&A<-134&&A>-140&&(o0(A,W,Hn)||wa(A,W,Hn)<.22))return!1;const[Be,De]=$e(tt,A,W);if(Be>Dt-1.39&&Be<Dt-.78&&Math.abs(De)>.8&&Math.abs(De)<1.8||Be>-.78&&Be<.1&&Math.abs(De)>.63&&Math.abs(De)<1.9)return!1;const[y,F]=$e(ft,A,W);if(y>-1&&y<.4&&Math.abs(F)>.51&&Math.abs(F)<3.9)return!1;const[N,Y]=$e(at,A,W);if(Math.abs(N-xt+.15)<.36&&Math.abs(Y)>.9&&Math.abs(Y)<Oe+.3||N>qt-.48&&N<qt+.15&&Math.abs(Y)>1.14&&Math.abs(Y)<1.94||qr(A,W,.38)||Rr(A,W,.38))return!1;for(const ne of z)if(Math.hypot(A-ne.x,W-ne.z)<ne.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const T=_i(n,M,t.foliageDensity,(A,W,X)=>On(A,W,X),D.balls);s.add(T.group);const C=mi(T.group,n,t.foliageDensity);for(const A of T.obstacles)z.push(A);await r();const ee=[];for(const A of M.lanterns.filter(W=>W.hanging)){const W=new da(16761993,1.3,6.5,2);W.position.set(A.x,A.y-.9,A.z),W.castShadow=!1,s.add(W),ee.push(W)}const Q=[];{const[A,W]=oe(Ge,zt/2,0);Q.push([A,W,Ge.ax,Ge.az,zt/2,Ee,go,2.4]);const[X,he]=oe(at,(xt+qt)/2,0),[ye,me]=oe(tt,Dt/2,0);Q.push([ye,me,tt.ax,tt.az,Dt/2,1.27,jt,1.5]),Q.push([X,he,at.ax,at.az,(xt-qt)/2,Oe,jt,2.2])}X0("covered passages",Q.length,Pe.uCoverA.value.length),Q.forEach((A,W)=>{Pe.uCoverA.value[W].set(A[0],A[1],A[2],A[3]),Pe.uCoverB.value[W].set(A[4],A[5],A[6],A[7])});const H=Q.map(A=>({cx:A[0],cz:A[1],ax:A[2],az:A[3],halfLen:A[4]+1.2,halfWidth:A[5]+.2,height:A[6]+.2,density:.2}));{const A=st.a0,W=dt.a1,[X,he]=oe(Ge,(A+W)/2,0);H.push({cx:X,cz:he,ax:Ge.ax,az:Ge.az,halfLen:(W-A)/2,halfWidth:st.hw+.2,height:3.6,density:.18})}X0("shaft air boxes",H.length,nt.air);const re=(A,W)=>{for(const X of Q){const he=A-X[0],ye=W-X[1],me=he*X[2]+ye*X[3],Me=-he*X[3]+ye*X[2];if(Math.abs(me)<X[4]&&Math.abs(Me)<X[5]+.1)return Math.min(1,(X[4]-Math.abs(me))/2)}return 0},V=(A,W)=>{for(const ye of Ts.mats){const me=A-ye.x,Me=W-ye.z,Re=Math.cos(ye.angle),We=Math.sin(ye.angle);if(Math.abs(Re*me+We*Me)<ye.along&&Math.abs(-We*me+Re*Me)<ye.across)return"pebble"}const[X,he]=$e(Ge,A,W);if(Wn(X,he)&&Math.abs(he)>Ee)return"tile";if(X>0&&X<1.65&&he>.12&&he<Ee)return"rubber";for(const ye of wt)if(kt(ye,A,W)&&ye.kind===2)return"glaze";if(b1(A,W)&&cs(A,W)[0]>=.15)return"tile";if(jn(A,W)||W>85&&A>-139)return"deck";for(const ye of Nt)if(x0(ye,A,W).d<ye.hw&&ye.kind===2)return"glaze";return"tile"},se=tc([{f:Ge,a0:.2,a1:zt,c0:-Ee+.05,c1:Ee-.05,y0:ke+.1,y1:go-.1,n:1400},{f:Ge,a0:zt,a1:dt.a1,c0:-1.7,c1:dt.hw,y0:ke+.1,y1:3.3,n:1600}]);s.add(se.group),e.add(s),o(1,"Ready");const ie=[...T.emitters,{x:Un[0],z:Un[1],kind:"pool"},{x:Nn[0],z:Nn[1],kind:"pool"}];return{group:s,sections:C,mats:n,arch:M,walkable:b,groundY:ys,surfaceAt:V,coverAt:re,airs:H,lights:ee,emitters:ie,motes:se}}class nc{constructor(o){te(this,"x",0);te(this,"z",0);te(this,"yaw",0);te(this,"pitch",0);te(this,"eye",1.62);te(this,"y",0);te(this,"vx",0);te(this,"vz",0);te(this,"phase",0);te(this,"crouchT",0);te(this,"yawVel",0);te(this,"dip",0);te(this,"lastGround",0);te(this,"onStep",null);te(this,"speed",0);this.env=o}teleport(o,t,s,n,r){this.x=o,this.z=t,this.yaw=s*Math.PI/180,this.pitch=n*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,t),this.y=r!==void 0?r-this.eye:this.lastGround}update(o,t,s){var x;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(o,.001)*.15;const n=t.crouch?1:0;this.crouchT+=(n-this.crouchT)*Math.min(1,o*8);const r=t.crouch?.75:t.run?2.7:1.4,a=Math.sin(this.yaw),u=-Math.cos(this.yaw),d=Math.cos(this.yaw),l=Math.sin(this.yaw);let i=a*t.move.y+d*t.move.x,f=u*t.move.y+l*t.move.x;const c=Math.hypot(i,f);c>1&&(i/=c,f/=c);const v=i*r,h=f*r,p=c>.01?7:9;this.vx+=(v-this.vx)*Math.min(1,o*p),this.vz+=(h-this.vz)*Math.min(1,o*p);const w=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let M=0;M<w;M++){const S=this.vx*o/w,D=this.vz*o/w,z=this.x+S,b=this.z+D;this.env.walkable(z,b)?(this.x=z,this.z=b):this.env.walkable(z,this.z)?(this.x=z,this.vz*=.5):this.env.walkable(this.x,b)?(this.z=b,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}this.speed=Math.hypot(this.vx,this.vz);const g=this.env.groundY(this.x,this.z);Math.abs(g-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=g,this.y+=(g-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const m=this.phase;this.phase+=this.speed*o*(t.run?2.15:2.6),Math.floor(m/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((x=this.onStep)==null||x.call(this,this.speed))}apply(o,t,s){const n=this.eye-(this.eye-1.05)*this.crouchT,r=t,a=Math.min(1,this.speed/2.7),u=Math.abs(Math.sin(this.phase))*(.022+.03*a)*r*Math.min(1,this.speed/.6),d=Math.sin(this.phase)*.012*r*Math.min(1,this.speed/.6),l=Math.sin(s*1.6)*.004*r,i=Math.cos(this.yaw),f=Math.sin(this.yaw);o.position.set(this.x+i*d,this.y+n+u+l-this.dip*r,this.z+f*d),o.rotation.order="YXZ";const c=pa.clamp(-this.yawVel*.012,-.05,.05)*r+Math.sin(this.phase*.5)*.004*r*a;o.rotation.set(this.pitch+Math.sin(s*.9)*.002*r,-this.yaw,c)}}function O1(e,o,t=!1){const s=Math.floor(e.sampleRate*o),n=e.createBuffer(2,s,e.sampleRate);for(let r=0;r<2;r++){const a=n.getChannelData(r);let u=0,d=0,l=0;for(let i=0;i<s;i++){const f=Math.random()*2-1;t?(u=.99765*u+f*.099,d=.963*d+f*.2965,l=.57*l+f*1.0526,a[i]=(u+d+l+f*.1848)*.18):a[i]=f}}return n}function Y1(e,o,t){const s=Math.floor(e.sampleRate*o),n=e.createBuffer(2,s,e.sampleRate);for(let r=0;r<2;r++){const a=n.getChannelData(r);for(let u=0;u<s;u++){const d=u/e.sampleRate;a[u]=(Math.random()*2-1)*Math.pow(1-d/o,3)*.5}for(const u of t){const d=Math.floor((u+r*.0031)*e.sampleRate);d<s&&(a[d]+=.6*(1-u/o))}}return n}class sc{constructor(o){te(this,"ctx",null);te(this,"master");te(this,"dry");te(this,"wetIn");te(this,"wetOut");te(this,"passageSend");te(this,"courtSend");te(this,"noise");te(this,"pink");te(this,"cicadas",[]);te(this,"pools");te(this,"poolGain");te(this,"poolPanner");te(this,"outside");te(this,"nextSong",0);te(this,"nextVoice",0);te(this,"birds");te(this,"whistle");te(this,"enabled",!0);this.pools=o.filter(t=>t.kind==="pool"),this.birds=o.filter(t=>t.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const t=new o;this.ctx=t,t.resume(),this.noise=O1(t,3),this.pink=O1(t,6,!0);const s=t.createBiquadFilter();s.type="highpass",s.frequency.value=36;const n=t.createDynamicsCompressor();n.threshold.value=-18,n.ratio.value=3,this.master=t.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,t.currentTime,.18),this.master.connect(s).connect(n).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.outside=t.createGain(),this.outside.connect(this.dry),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const r=t.createConvolver();r.buffer=Y1(t,.75,[.009,.018,.027,.041,.055]);const a=t.createConvolver();a.buffer=Y1(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(r).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(a).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,t=1){const s=this.ctx.createBufferSource();return s.buffer=o,s.loop=!0,s.playbackRate.value=t,s.loopStart=Math.random()*.5,s.start(0,Math.random()*o.duration),s}panner(o,t,s,n=3,r=1.2){const a=this.ctx.createPanner();return a.panningModel="HRTF",a.distanceModel="inverse",a.refDistance=n,a.rolloffFactor=r,a.positionX.value=o,a.positionY.value=t,a.positionZ.value=s,a}beds(){const o=this.ctx;{const n=this.loop(this.pink,1),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.4;const a=o.createGain();a.gain.value=.016;const u=o.createOscillator();u.frequency.value=.07;const d=o.createGain();d.gain.value=.009,u.connect(d).connect(a.gain),u.start(),n.connect(r).connect(a).connect(this.outside)}for(const[n,r,a]of[[-214,8.3,.67],[-75,11.8,.84]]){const u=o.createBiquadFilter();u.type="lowpass",u.frequency.value=750,u.Q.value=-3;const d=o.createGain();d.gain.value=.037;const l=o.createOscillator();l.frequency.value=1/r;const i=o.createGain();i.gain.value=.022,l.connect(i).connect(d.gain);const f=o.createGain();f.gain.value=420,l.connect(f).connect(u.frequency),l.start(),this.loop(this.pink,a).connect(u).connect(d).connect(this.panner(n,0,250,85,.35)).connect(this.outside)}const t=this.birds,s=[];for(const n of t)s.every(r=>Math.hypot(r.x-n.x,r.z-n.z)>12)&&s.push(n);for(const n of s.slice(0,7)){const r=this.loop(this.noise,1),a=o.createBiquadFilter();a.type="bandpass",a.frequency.value=4200+Math.random()*2500,a.Q.value=6;const u=o.createGain();u.gain.value=0;const d=o.createOscillator();d.type="square",d.frequency.value=55+Math.random()*60;const l=o.createGain();l.gain.value=.5,d.connect(l).connect(u.gain),d.start();const i=o.createGain();i.gain.value=0;const f=this.panner(n.x,3.5,n.z,2.5,1.4);r.connect(a).connect(u).connect(i).connect(f),f.connect(this.dry),f.connect(this.wetIn),this.cicadas.push({g:i,p:f,x:n.x,z:n.z})}{const n=this.loop(this.noise,.5),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=600,r.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const a=o.createOscillator();a.frequency.value=.6;const u=o.createGain();u.gain.value=300,a.connect(u).connect(r.frequency),a.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),n.connect(r).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,t){const s=this.ctx,n=this.nextVoice;this.nextVoice=1-n;const r=this.birds.filter(f=>{const c=Math.hypot(o-f.x,t-f.z);return c>5&&c<17}),a=r[Math.floor(Math.random()*r.length)]??this.birds[0];if(!a){this.nextSong=1/0;return}const u=this.panner(a.x,4.4,a.z,8,.65);u.connect(this.outside);const d=.91+Math.random()*.18;let l=s.currentTime+.04;const i=(f,c,v,h,p)=>{const w=s.createOscillator();w.setPeriodicWave(this.whistle);const g=f*(.9+Math.random()*.2);w.frequency.setValueAtTime(c*d,l),w.frequency.exponentialRampToValueAtTime(v*d,l+g*.32),w.frequency.exponentialRampToValueAtTime(h*d,l+g*.86),w.frequency.exponentialRampToValueAtTime(h*d*.92,l+g);const m=s.createGain();m.gain.setValueAtTime(0,l);const x=p*(2+Math.random()*.5);m.gain.linearRampToValueAtTime(x,l+.012),m.gain.exponentialRampToValueAtTime(x*.65,l+g*.62),m.gain.linearRampToValueAtTime(0,l+g),w.connect(m).connect(u),w.start(l),w.stop(l+g),l+=g+.008+Math.random()*.014};if(!n)i(.19,1740,2310,2100,.021),i(.1,2040,1790,1590,.016),l+=.08+Math.random()*.12,i(.13,1470,1690,2590,.019),Math.random()<.7&&i(.15,2610,2490,1780,.014);else{i(.095,2980,3550,2460,.012),l+=.1;const f=3+Math.floor(Math.random()*4);for(let c=0;c<f;c++){const v=3420-c*95;i(.062,v,v*1.15,v*.75,.012-c*.001)}}this.nextSong=l+2.2+Math.random()*4.8}step(o,t,s){if(!this.ctx||!this.enabled)return;const n=this.ctx,r=n.currentTime,a=n.createBufferSource();a.buffer=this.noise;const u=n.createBiquadFilter(),d=n.createBiquadFilter(),l=n.createGain(),i=(s?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let f=.06;switch(o){case"glaze":u.type="bandpass",u.frequency.value=3200,u.Q.value=1.5,f=.09;break;case"pebble":u.type="bandpass",u.frequency.value=2200,u.Q.value=.6,f=.12;break;case"rubber":u.type="lowpass",u.frequency.value=320,u.Q.value=.7,f=.08;break;case"deck":u.type="bandpass",u.frequency.value=1500,u.Q.value=1,f=.05;break;default:u.type="bandpass",u.frequency.value=2400,u.Q.value=1.1,f=.06}if(d.type="peaking",d.frequency.value=350,d.gain.value=8,l.gain.setValueAtTime(0,r),l.gain.linearRampToValueAtTime(.32*i,r+.004),l.gain.exponentialRampToValueAtTime(.001,r+f),a.playbackRate.value=.94+Math.random()*.12,a.connect(u).connect(d).connect(l),l.connect(this.dry),l.connect(this.wetIn),a.start(r,Math.random()*2,f+.02),o==="pebble")for(let c=1;c<3;c++){const v=n.createBufferSource();v.buffer=this.noise;const h=n.createGain();h.gain.setValueAtTime(0,r+c*.025),h.gain.linearRampToValueAtTime(.12*i,r+c*.025+.003),h.gain.exponentialRampToValueAtTime(.001,r+c*.025+.04),v.connect(u),v.connect(h).connect(this.dry),v.start(r+c*.025,Math.random()*2,.05)}}update(o,t,s,n,r,a){if(!this.ctx)return;const u=this.ctx,d=u.listener,l=u.currentTime;d.positionX&&(d.positionX.setTargetAtTime(o,l,.05),d.positionY.setTargetAtTime(t,l,.05),d.positionZ.setTargetAtTime(s,l,.05),d.forwardX.setTargetAtTime(Math.sin(n),l,.05),d.forwardY.value=0,d.forwardZ.setTargetAtTime(-Math.cos(n),l,.05),d.upX.value=0,d.upY.value=1,d.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*r,l,.3),this.courtSend.gain.setTargetAtTime(.25*(1-r),l,.3),this.cicadas.forEach((c,v)=>{const h=Math.max(0,Math.sin(a*(.09+v*.013)+v*2.1));c.g.gain.setTargetAtTime(.019*h*h*(1-.6*r),l,.5)});let i=1/0,f;for(const c of this.pools){const v=Math.hypot(o-c.x,s-c.z);v<i&&(i=v,f=c)}f&&(this.poolPanner.positionX.value=f.x,this.poolPanner.positionZ.value=f.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-i/14),l,.4),this.outside.gain.setTargetAtTime(1-r*.59,l,.32),this.enabled&&l>=this.nextSong&&this.song(o,s)}}const Is=rt([-100.46,74.56],[45.08,-26.42]),ac=(e,o)=>oe(Is,e,o),yc=(e,o)=>$e(Is,e,o),rc={x0:-125,x1:-46,z0:38,z1:154};function F0(e,o,t,s,n,r,a){const[u,d]=ac(s,n);return{id:e,label:o,photo:"IMG_"+t,x:u,z:d,yaw:r,pitch:a,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const Lo=[F0("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),F0("E2A","Eva · pool gate",2504,.045,0,239.6,-12),F0("E2B","Eva · bench",2727,38.4,0,235,-20),F0("E2C","Teodoro · inland",2493,0,40,329.6,-15),F0("E2D","Eva · paving",2732,18.8,0,218,-45),F0("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[jo,X1]=Us.find(e=>e.id==="jorge").points,ic=rt([jo[0],jo[1]],[X1[0]-jo[0],X1[1]-jo[1]]),cc=(e,o)=>oe(ic,e,o),lc={x0:-140,x1:-15,z0:100,z1:198};function L0(e,o,t,s,n,r,a,u){const[d,l]=cc(s,n);return{id:e,label:o,photo:"IMG_"+t,x:d,z:l,yaw:r,pitch:a,fov:62,note:u}}const Wo=[L0("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),L0("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),L0("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),L0("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),L0("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),L0("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],uc=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),fc=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],hc={x0:-130,x1:49,z0:90,z1:245},No=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...fc,...uc],He=e=>document.getElementById(e);function ao(e,o){He("loader-bar").style.width=Math.round(e*100)+"%",He("loader-text").textContent=o}function Kn(e){const o=He("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",He("loader").hidden=!0}const dc=()=>new Promise(e=>requestAnimationFrame(()=>e()));function pc(e,o){if(kt(wt[1],e,o)||kt(wt[2],e,o))return"Calle Elena · covered walkway";if(kt(wt[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>Ce.x0&&e<Ce.x1&&o>Ce.z0&&o<Ce.z1)return"North pool";let t="",s=9;for(const n of Nt){const r=x0(n,e,o).d;r<s&&(s=r,t=n.name)}return t}async function vc(){var pe;const e=Oa(),o=No.find(E=>{var _;return E.id===((_=e.cam)==null?void 0:_.toUpperCase())}),t=Lo.find(E=>{var _;return E.id===((_=e.cam)==null?void 0:_.toUpperCase())}),s=Wo.find(E=>{var _;return E.id===((_=e.cam)==null?void 0:_.toUpperCase())}),n=t?Lo[0]:s?Wo[0]:o?No[0]:Ln[0];!t&&!o&&!s&&gi();{const E=new URLSearchParams(location.search);E.get("el")&&(B0.el=Number(E.get("el"))),E.get("az")&&(B0.az=Number(E.get("az")))}oo&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const r=He("view"),a=new _1(e.time?{time:e.time}:{});e.quality?a.value.quality=e.quality:oo&&!localStorage.getItem("villacana-pilot-settings-v2")&&(a.value.quality=_1.defaultQuality(!0)),(e.cam||!e.hud)&&(a.value.flashlight=!1);let u;try{u=new pr(r,()=>a.value)}catch(E){Kn("WebGL 2 is required. "+E.message);return}if(!u.caps.webgl2||!u.caps.halfFloat){Kn("This browser lacks WebGL 2 with half-float render targets.");return}u.debug=e.debug;const d=u.renderer,l=new Jn,i=new va(62,16/9,.05,400);l.add(i),ao(.05,"Lighting the sky");const f=new yr(d);l.add(f.dome);const c=new ma(16777215,1);c.castShadow=!0,l.add(c,c.target),u.sun=c;const v=new ga(16773596,0,22,.42,.55,1.6);v.position.set(.12,-.18,0),v.target.position.set(0,-.3,-4),i.add(v,v.target);let h=n.shafts??1;u.viewEV=n.ev??0;let p=M1(a.value.time);const w=()=>{p=M1(a.value.time),c.color.copy(p.colour),c.intensity=Pe.uSunIntensity.value,u.sunColor.copy(p.colour).multiplyScalar(Pe.uSunIntensity.value/7),u.shaftGain=(a.value.time==="golden"?3.45:1)*h,u.flare=a.value.time==="midday"?.5:1,wi(c,p.dir,E0[a.value.quality].shadowSize,t?rc:s?lc:o&&hc),d.shadowMap.needsUpdate=!0,f.refreshEnvironment(l);const E=Math.max(.1,Math.sin(p.sun.elevation*Math.PI/180)),_=Pe.uSunIntensity.value*Math.pow(E,.6)*.42*(1+.9*Pe.uSkyWarm.value);Pe.uGroundBounce.value.setRGB(p.colour.r*.4*_,p.colour.g*.26*_,p.colour.b*.17*_)},g=E0[a.value.quality];u.setQuality(g);const m=()=>Math.min(window.devicePixelRatio||1,2),x=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],M=()=>{const[E,_]=x();u.fit(E,_,e.w?1:m()),i.aspect=E/_,i.fov=E<_?78:62,i.updateProjectionMatrix()};M(),w(),ao(.15,t?"Building Eva and Teodoro":s?"Building Calle Jorge":o?"Building the Paseo":"Building Calle Elena"),await dc();const S=t||s||o?null:xi().catch(E=>(console.warn("Miguel banana unavailable",E),null)),D=t?(await dn(async()=>{const{buildEva:E}=await import("./index-DkLvXcOc.js");return{buildEva:E}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildEva(l):s?(await dn(async()=>{const{buildJorge:E}=await import("./index-BY66I6OB.js");return{buildJorge:E}},__vite__mapDeps([9,1,7,3,10,11,4,5,6,8]),import.meta.url)).buildJorge(l):o?await(await dn(async()=>{const{buildCoast:E}=await import("./index-DSUd4Z-4.js");return{buildCoast:E}},__vite__mapDeps([12,1,13,7,3,11,4,14,15,5,6,8]),import.meta.url)).buildCoast(l):await oc(l,(E,_)=>ao(.15+.7*E,_),g),z=await S;z&&((pe=D.group.getObjectByName("W1"))==null||pe.add(z)),u.setAirBoxes(D.airs),d.shadowMap.needsUpdate=!0;const b=new nc({walkable:D.walkable,groundY:D.groundY});function T(E=!1){var _;(_=D.sections)!=null&&_.update(b.x,b.z,E)&&(d.shadowMap.needsUpdate=!0)}const C=new sc(D.emitters);C.setEnabled(a.value.sound);const ee=t??s??o??Ha(e.cam),Q=(E,_=!0)=>{b.teleport(E.x,E.z,E.yaw,E.pitch,E.y),T(!0);const $=E.time??"golden";_&&(u.viewEV=E.ev??0);const ce=E.sunEl??NaN,J=E.sunAz??NaN,we=_?E.warm??0:Pe.uSkyWarm.value,Fe=!(Object.is(m0.el,ce)&&Object.is(m0.az,J))||we!==Pe.uSkyWarm.value;if(Pe.uSkyWarm.value=we,_&&(h=E.shafts??1,u.shaftGain=(a.value.time==="golden"?3.45:1)*h,m0.el=ce,m0.az=J),_&&(!e.time&&a.value.time!==$||Fe)){e.time||(a.value.time=$),w();const et=document.getElementById("s-time");et&&(et.value=$)}if(u.glareWorld=null,u.glareAmt=0,_&&E.glare){b.apply(i,0,0),i.updateMatrixWorld();const Xe=new K(E.glare[0]*2-1,E.glare[1]*2-1,.5).unproject(i).sub(i.position).normalize();u.glareWorld=i.position.clone().addScaledVector(Xe,11),u.glareAmt=E.glare[2]}const qe=He("compare");qe.src="photos-ref/"+E.photo+".jpg"};Q(ee??n,!!ee),b.apply(i,0,0),ao(.92,"Compiling shaders"),await d.compileAsync(l,i),ao(1,"Ready"),He("loader").hidden=!0;let H=e.autostart||!e.hud?"play":"title",V=!!ee&&(!e.hud||e.autostart)&&!e.hud;const se=new Set,ie={move:new ut,run:!1,crouch:!1,lookDX:0,lookDY:0};let A=!1,W=!1;const X={id:-1,x:0,y:0,cx:0,cy:0},he={id:-1,x:0,y:0};let ye=!1,me=0,Me=0;const Re=.0022,We=He("hud"),Qe=He("panel"),Be=He("title"),De=E=>{const _=He("toast");_.textContent=E,_.classList.add("show"),clearTimeout(De.h),De.h=window.setTimeout(()=>_.classList.remove("show"),1800)},y=E=>{H=E,Be.hidden=E!=="title",We.hidden=E==="title"||!e.hud,Qe.hidden=E!=="pause",E!=="play"&&document.pointerLockElement&&document.exitPointerLock()};y(H);const F=()=>{H==="play"&&a.value.sound&&C.start()};window.addEventListener("click",F),window.addEventListener("pointerdown",F),window.addEventListener("touchend",F,{passive:!0});const N=()=>{if(!(oo||!e.hud))try{const E=r.requestPointerLock();E&&typeof E.catch=="function"&&E.catch(()=>{})}catch{}};He("explore").addEventListener("click",()=>{V=!1,y("play"),N()});const Y=()=>y("pause");He("title-gear").addEventListener("click",Y),He("btn-pause").addEventListener("click",Y),He("panel-close").addEventListener("click",()=>y(Be.hidden||H!=="title"?"play":"title")),He("btn-resume").addEventListener("click",()=>{y("play"),N()}),He("btn-restart").addEventListener("click",()=>{Q(n),y("play"),N(),De(t?"Back at the Eva lawn":s?"Back at the Jorge bench":o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&H==="play"&&!oo&&y("pause")}),r.addEventListener("click",()=>{H==="play"&&!document.pointerLockElement&&N()}),window.addEventListener("keydown",E=>{var _,$;E.repeat||F(),se.add(E.code),E.code==="Escape"&&(H==="pause"?(y("play"),N()):H==="play"&&y("pause")),H==="play"&&(E.code==="KeyF"&&!E.shiftKey&&(a.set("flashlight",!a.value.flashlight),De(a.value.flashlight?"Torch on":"Torch off")),E.code==="KeyF"&&E.shiftKey&&(($=(_=document.documentElement).requestFullscreen)==null||$.call(_)),E.code==="KeyG"&&(a.set("bounce",!a.value.bounce),De(a.value.bounce?"Bounced light on":"Bounced light off")),E.code==="KeyC"&&(A=!A),E.code==="KeyP"&&R())}),window.addEventListener("keyup",E=>se.delete(E.code)),window.addEventListener("blur",()=>se.clear()),document.addEventListener("mousemove",E=>{H==="play"&&(document.pointerLockElement===r?(ie.lookDX+=E.movementX*Re,ie.lookDY+=E.movementY*Re):ye&&(ie.lookDX+=(E.clientX-me)*Re*1.4,ie.lookDY+=(E.clientY-Me)*Re*1.4,me=E.clientX,Me=E.clientY))}),r.addEventListener("mousedown",E=>{ye=!0,me=E.clientX,Me=E.clientY}),window.addEventListener("mouseup",()=>ye=!1);const ne=He("stick"),le=ne.querySelector("i");ne.addEventListener("touchstart",E=>{const _=E.changedTouches[0],$=ne.getBoundingClientRect();X.id=_.identifier,X.cx=$.left+$.width/2,X.cy=$.top+$.height/2,X.x=(_.clientX-X.cx)/($.width/2),X.y=(_.clientY-X.cy)/($.height/2),E.preventDefault()},{passive:!1});const de=E=>{for(const _ of Array.from(E.changedTouches))if(_.identifier===X.id){const $=ne.getBoundingClientRect();let ce=(_.clientX-X.cx)/($.width/2),J=(_.clientY-X.cy)/($.height/2);const we=Math.hypot(ce,J);we>1&&(ce/=we,J/=we),X.x=ce,X.y=J,le.style.transform="translate("+ce*34+"px,"+J*34+"px)"}else _.identifier===he.id&&(ie.lookDX+=(_.clientX-he.x)*.0048,ie.lookDY+=(_.clientY-he.y)*.0048,he.x=_.clientX,he.y=_.clientY);E.preventDefault()},ge=E=>{for(const _ of Array.from(E.changedTouches))_.identifier===X.id&&(X.id=-1,X.x=X.y=0,le.style.transform=""),_.identifier===he.id&&(he.id=-1)};r.addEventListener("touchstart",E=>{if(H!=="play")return;const _=E.changedTouches[0];he.id<0&&(he.id=_.identifier,he.x=_.clientX,he.y=_.clientY),E.preventDefault()},{passive:!1}),window.addEventListener("touchmove",de,{passive:!1}),window.addEventListener("touchend",ge),window.addEventListener("touchcancel",ge),He("btn-crouch").addEventListener("click",()=>A=!A),He("btn-run").addEventListener("click",()=>{W=!W,He("btn-run").classList.toggle("on",W)}),He("btn-torch").addEventListener("click",()=>a.set("flashlight",!a.value.flashlight));const ae=[["exposure",E=>(E>=0?"+":"")+E.toFixed(1)+" EV"],["bodycam",E=>Math.round(E*100)+"%"],["motion",E=>Math.round(E*100)+"%"],["sharpness",E=>Math.round(E*100)+"%"]];for(const[E,_]of ae){const $=He("s-"+E),ce=He("o-"+E);$.value=String(a.value[E]),ce.textContent=_(Number($.value)),$.addEventListener("input",()=>{a.set(E,Number($.value)),ce.textContent=_(Number($.value))})}const fe=He("s-quality"),be=()=>fe.querySelectorAll("button").forEach(E=>E.classList.toggle("on",E.dataset.q===a.value.quality));be(),fe.querySelectorAll("button").forEach(E=>E.addEventListener("click",()=>{const _=E.dataset.q;a.set("quality",_),u.setQuality(E0[_]),M(),w(),be(),De(E0[_].label)}));const Ae=He("s-time");Ae.value=a.value.time,Ae.addEventListener("change",()=>{a.set("time",Ae.value),w()});const ve=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[E,_]of ve){const $=He(E);$.checked=!!a.value[_],$.addEventListener("change",()=>a.set(_,$.checked))}a.on((E,_)=>{for(const[$,ce]of ve)ce===_&&(He($).checked=!!E[ce]);_==="sound"&&(C.setEnabled(E.sound),E.sound&&C.start())});const k=He("photo-views");for(const E of[...Ln,...No,...Wo,...Lo]){const _=document.createElement("button");_.innerHTML="<b>"+E.id+"</b>"+E.label,_.title=E.note+" ("+E.photo+")",_.addEventListener("click",()=>{if(Lo.includes(E)!==!!t||No.includes(E)!==!!o||Wo.includes(E)!==!!s){const $=new URL(location.href);$.searchParams.set("cam",E.id),location.assign($);return}Q(E),y("play"),N()}),k.appendChild(_)}const P=He("t-compare");P.addEventListener("change",()=>He("compare").hidden=!P.checked);const R=()=>{u.render(l,i,{time:performance.now()/1e3,dt:1/60});const E=r.toDataURL("image/jpeg",.92),_=document.createElement("a"),$=new Date,ce=J=>String(J).padStart(2,"0");_.download="villacana-"+$.getFullYear()+"-"+ce($.getMonth()+1)+"-"+ce($.getDate())+"T"+ce($.getHours())+"-"+ce($.getMinutes())+"-"+ce($.getSeconds())+".jpg",_.href=E,_.click(),De("Still saved")};He("btn-save").addEventListener("click",R),window.addEventListener("resize",M);let I=performance.now(),U=0,O=0,q=0,j=0,Z="",L=0;const B={camera:i,pipeline:u,scene:l,store:a,world:D,player:b,frames:0,fps:0,openPanel:Y,goHero:Q};window.__pilot=B;const ue=E=>{const _=Math.min(.1,(E-I)/1e3);I=E;const $=E/1e3;Pe.uTime.value=$;const ce=a.value;if(Pe.uBounce.value+=((ce.bounce?1:0)-Pe.uBounce.value)*Math.min(1,_*6),v.intensity=ce.flashlight?14:0,H==="play"&&!V){const J=we=>se.has(we)?1:0;ie.move.set(J("KeyD")-J("KeyA")+X.x,J("KeyW")+J("ArrowUp")-J("KeyS")-J("ArrowDown")-X.y),ie.lookDX+=(J("ArrowRight")-J("ArrowLeft"))*_*1.8,ie.run=se.has("ShiftLeft")||se.has("ShiftRight")||W||Math.hypot(X.x,X.y)>.95,ie.crouch=A,b.update(_,ie,ce.motion)}else H==="title"&&(ie.lookDX=Math.sin($*.15)*6e-4,ie.lookDY=0,ie.move.set(0,0),b.update(_,ie,ce.motion));if(ie.lookDX=0,ie.lookDY=0,b.apply(i,V?0:ce.motion,$),T(),f.follow(i),C.update(i.position.x,i.position.y,i.position.z,b.yaw,D.coverAt(b.x,b.z),$),H==="play"&&e.hud){const J=t?"Eva · Teodoro · provisional":s?"Jorge · provisional":o?"Paseo · provisional":pc(b.x,b.z);J!==Z&&(Z=J,L=$,He("place").textContent=J),He("place").style.opacity=$-L<3.5?"1":"0"}D.motes.group.visible=ce.shafts,D.motes.bind(c,u.height/(2*Math.tan(i.fov*Math.PI/360))),u.render(l,i,{time:$,dt:_}),U++,j++,q+=_,q>1&&(O=j/q,j=0,q=0),B.frames=U,B.fps=Math.round(O),requestAnimationFrame(ue)};b.onStep=E=>C.step(D.surfaceAt(b.x,b.z),E,ie.crouch),requestAnimationFrame(ue)}vc().catch(e=>Kn(String(e&&e.message?e.message:e)));export{_e as M,Is as a,tc as b,ic as c,cc as d,ds as e,Xi as f,Oi as g,o0 as h,wa as i,yc as l,Ye as m,s1 as p,Je as r,$e as t,pt as x};
