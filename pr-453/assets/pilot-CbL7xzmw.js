const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-Cf7cUyRP.js","./asset-CrzdBAej.js","./RoundedBoxGeometry-DbvnHT0D.js","./skeleton-DFbt8Vyp.js","./materials-DqUtSQ20.js","./materials-BzIebyRf.js","./modulepreload-polyfill-B5Qt9EMX.js","./middle_pool-B42phk_B.js","./junction_lawns-CobQDYWF.js","./index-CcKP2409.js","./jorge-lane-FRC_bjYA.js","./pool-levels-DYFndGo3.js","./index-BD1VSbQ1.js","./smooth-path-D-HbEMc0.js","./paseo-details-C7CBlA_Y.js","./catalog-BeEfkAWD.js"])))=>i.map(i=>d[i]);
var D1=Object.defineProperty;var C1=(e,o,t)=>o in e?D1(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var he=(e,o,t)=>C1(e,typeof o!="symbol"?o+"":o,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as Bn,a as ut,g as Oo,l as G1,m as Uo,c as R0,d as hn,n as t0,e as gs,w as e0,f as ns,G as I1,h as Ca,i as Ga,j as B0,k as a0,o as fn,s as q1,_ as ua}from"./middle_pool-B42phk_B.js";import{V as c0,C as Ie,b as U,D as R1,R as Ka,H as ta,B as G0,F as It,O as _1,S as Za,M as Qe,c as Ja,W as Hn,L as ws,d as Ut,e as M0,U as Ia,f as W1,g as L1,N as j1,h as F1,P as N1,i as V1,j as U1,I as Mo,k as $1,l as B1,m as H1,n as O1,o as oa,p as On,q as Yn,r as Y1,s as X1,t as I0,G as S0,u as sa,v as un,a as K1,w as Qa,x as ys,Q as fo,y as So,z as io,A as Z1,E as J1,J as Q1,K as en,T as x0,X as ko,Y as Xn,Z as er,_ as Fs,$ as ds,a0 as tr,a1 as xs,a2 as Ao,a3 as Kn,a4 as or,a5 as dn,a6 as sr,a7 as ar,a8 as nr,a9 as rr,aa as ir,ab as cr}from"./asset-CrzdBAej.js";import{c as v0,a as aa,d as pn,b as da,e as to,l as mn,f as Ns}from"./junction_lawns-CobQDYWF.js";function Vs(e){let o=0;for(let t=0;t<e.length;t++){const n=e[t],s=e[(t+1)%e.length];o+=n[0]*s[1]-s[0]*n[1]}return o/2}function O0(e,o,t){let n=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){const a=t[s][0],h=t[s][1],u=t[r][0],c=t[r][1];h>o!=c>o&&e<(u-a)*(o-h)/(c-h)+a&&(n=!n)}return n}function Zn(e,o,t,n,s,r){const a=s-t,h=r-n,u=a*a+h*h;let c=u>0?((e-t)*a+(o-n)*h)/u:0;return c=Math.max(0,Math.min(1,c)),Math.hypot(e-(t+c*a),o-(n+c*h))}function lr(e,o,t){let n=1/0;for(let s=0;s+1<t.length;s++)n=Math.min(n,Zn(e,o,t[s][0],t[s][1],t[s+1][0],t[s+1][1]));return n}function hr(e){let o=1/0,t=1/0,n=-1/0,s=-1/0;for(const r of e)o=Math.min(o,r[0]),t=Math.min(t,r[1]),n=Math.max(n,r[0]),s=Math.max(s,r[1]);return[o,t,n,s]}function Et(e,o){const t=Math.hypot(o[0],o[1]),n=o[0]/t,s=o[1]/t;return{ox:e[0],oz:e[1],ax:n,az:s,cx:-s,cz:n}}function st(e,o,t){const n=o-e.ox,s=t-e.oz;return[n*e.ax+s*e.az,n*e.cx+s*e.cz]}function $(e,o,t){return[e.ox+e.ax*o+e.cx*t,e.oz+e.az*o+e.cz*t]}const Ms=(e,o,t)=>Math.max(o,Math.min(t,e)),p0={axis:Bn.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},vt={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:ut.end,stoneFrom:ut.across[0]}},vn={along:8*vt.ramp.pitch-vt.gate,across:2*vt.ramp.pitch-(vt.ramp.crossPhase+1.5*vt.ramp.pitch)},we=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:gn,apron:pa,lane:ma}=p0,Jn=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${gn.along.map(we)}));
  vec2 d = p - vec2(${gn.origin.map(we)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${we(p0.crossing)};
  pitch = apron ? ${we(pa.pitch)} : ${we(ma.pitch)};
  edge = (apron ? ${we(pa.edge)} : ${we(ma.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${we(p0.slot)} : ${we(p0.crossing)}),
              w.y + (apron ? ${we(pa.crossPhase)} : ${we(ma.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${we(p0.slot)}) < ${we(p0.slotHalfBand)}
      || abs(w.x-${we(p0.crossing)}) < ${we(p0.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:wn,ramp:fr,porch:xn}=vt,ur=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${we(wn.phase)},0.);
  vec2 landing = (p + vec2(${we(vn.along)},${we(vn.across)}))
                  * (${we(wn.pitch)}/${we(fr.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${we(xn.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${we(xn.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,dr=`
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
`,Eo=Et(p0.axis.origin,p0.axis.along),L0=(e,o)=>st(Eo,e,o),l0=(e,o)=>$(Eo,e,o),Qn=30,pr=Et(v0.foot,[v0.toward[0]-v0.foot[0],v0.toward[1]-v0.foot[1]]),tn=e=>$(pr,Qn,-e),na=L0(...tn(0))[0],Yo=[[2,.85],[6.4,.95],[p0.slot,.57],[p0.crossing,.57],[na,.6]];function $o(e){for(let o=1;o<Yo.length;o++){const[t,n]=Yo[o-1],[s,r]=Yo[o];if(e<=s)return n+(r-n)*Math.max(0,(e-t)/(s-t))}return .6}function mr(e,o){const[t,n]=L0(e,o);return t>=2&&t<na&&Math.abs(n)<1.15?$o(t):void 0}function vr(e,o){const[t,n]=L0(e,o);return t>=2.2&&t<na+.35&&Math.abs(n)<(t<=11.45?.78:.69)}function qa(e,o){const[t,n]=L0(e,o);return t<25.6&&Math.abs(n)<2.3}function gr(e,o){const[t,n]=L0(e,o);return t>14&&t<25.7&&n>0&&n<2.25}function wr(e,o){const[t,n]=L0(e,o);return n>0&&n<1.25&&(Math.abs(t-17.48)<.93&&n>.67||Math.abs(t-22.83)<.86&&n>.54)}function ps(e){const o=e.map(t=>t.length);return()=>e.forEach((t,n)=>{t.length=o[n]})}const co={x:-170.47,z:63.99,turn:-45,soil:.6},ms=93.6,rs=ms-aa.end,lt=-.27,is=-aa.across[0],zo=aa.risers.map(e=>ms-e),Bo=71.7,ra=123;function No(e,o){return o<is?lt*zo.filter(t=>e>t).length/zo.length:lt*Ms((e-rs)/aa.end,0,1)}function xr(e,o){const[t,n]=L0(e,o);if(t>=Bo&&t<=ra&&Math.abs(n)<=.95)return No(t,n);if(t>=94.6&&t<=96.6&&n>=-2&&n<-.95)return lt}function br(e,o){const[t,n]=L0(e,o);return t>=64&&t<ra-.35&&Math.abs(n)<(t<71.7?.56:.61)||t>=94.85&&t<=96.35&&n>-1.76&&n<0}function va(e,o){const[t,n]=l0(e,o);return{x:t,z:n}}const yr=[[26,-.45,1.5],[29.7,-.45,1.5]],ao=Et(Oo.center,Oo.forward),Y0=(e,o)=>$(ao,e,o),e1=(e,o)=>st(ao,e,o),{beds:Mr,openings:Sr,doorway:ga,paving:Ra}=G1,_a=[...Ra.sections,...yr],Xo=_a.slice(1).flatMap(([e,o,t],n)=>{const[s,r,a]=_a[n];return s<e?[{a:s,b:e,l:r,r:o,t:a,s:t}]:[]});function bn(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[t,n]=e1(e,o),s=.23;if(t<-7.6||t>_a.at(-1)[0]-s)return!1;if(t<.35)return Math.abs(n)<Oo.opening/2-s;const r=Xo.find(h=>t<=h.b),a=(t-r.a)/(r.b-r.a);return n>r.l+(r.r-r.l)*a+s&&n<r.t+(r.s-r.t)*a-s}const t1=Sr.map(e=>{const[o,t]=e.facade,n=t[0]-o[0],s=t[1]-o[1],r=Et(o,[n,s]);return{...e,frame:r,mid:Math.hypot(n,s)*e.at}}),Ht=Et([...vt.origin],[...vt.along]),Nt=vt.end,cs=[0,10,18,20.78,22.212226,23.61,29.5,Nt],w0=e=>-.88552083*Math.max(0,(e-29.5)/(Nt-29.5)),N0=(e,o=0)=>$(Ht,e,o+w0(e)),wa=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(vt.gate-vt.ramp.end)/13.2];function zt(e){const o=Math.max(1,cs.findIndex(t=>t>=e));return wa[o-1]+(wa[o]-wa[o-1])*(e-cs[o-1])/(cs[o]-cs[o-1])}function ia(e,o){const[t,n]=st(Ht,e,o);return[t,n-w0(t)]}function kr(e,o){const[t,n]=ia(e,o);if(Math.abs(t-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(t>=-1e-7&&t<=Nt&&Math.abs(n)<=1)return zt(t)}function zr(e,o){const[t,n]=ia(e,o);if(!(t<-.5||t>Nt||Math.abs(n)>1.5))return Math.abs(t-22.212226)<.77&&n<-.74?!0:t>=-1e-7&&Math.abs(n)<(t>Nt-.45?.61:.77)}const Pr=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,t,n])=>[[e,t],[o,t],[o,n],[e,n]].map(([s,r])=>$(Ht,s,r)));function Ar(e,o){const[t,n]=st(Ht,e,o);return t>11&&t<34.6&&n>-4.2&&n<5.4}const Er=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,t,n,s])=>{const[r,a]=N0(Number(o));return{id:"W2-"+e,label:String(s),photo:"IMG_"+e,x:r,z:a,yaw:Number(t),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),Tr=[{s:11.45,c:-2.34,y:2.29,nx:-Ht.ax,nz:-Ht.az},{s:26.68,c:1.04,y:2.03,nx:-Ht.cx,nz:-Ht.cz}].map(({s:e,c:o,y:t,nx:n,nz:s})=>{const[r,a]=$(Ht,e,o);return{x:r,y:t,z:a,nx:n,nz:s,w:.69,text:"CALLE EVA"}}),ls={x0:-186,x1:-117,z0:10,z1:126},Dr={x0:-250,x1:-100,z0:-20,z1:140},Cr=36.4552,Gr=-5.05,[Ir,qr]=Y0(-1.45,0),[Rr,_r]=Y0(12,.14),Wa=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...Er,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...va(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...va(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...va(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:Ir,z:qr,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:Rr,z:_r,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function Wr(e){if(!e)return null;const o=e.toUpperCase();return Wa.find(t=>t.id===o)??null}const To={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},Ps={grain:.019,halo:.032,fringe:0,distort:.103},yn={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function Lr(){const e=new URLSearchParams(location.search),o=e.get("q"),t=e.get("t"),n=s=>{const r=e.get(s);return r?Number(r):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in To?o:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:n("w"),h:n("h"),debug:e.get("debug")}}const ts=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function As(){const e=new R1(new Uint16Array(4),1,1,1);return e.format=Ka,e.type=ta,e.needsUpdate=!0,e}const He={uTime:{value:0},uSunDir:{value:new U(0,1,0)},uSunColor:{value:new Ie(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new Ie(.8,.6,.4)},uSkyZenith:{value:new Ie(.1,.2,.4)},uSkyMid:{value:new Ie(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new Ie(1,.5,.2)},uSkyGround:{value:new Ie(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:As()},uProbeB:{value:As()},uProbeC:{value:As()},uProbeD:{value:As()},uProbeOrigin:{value:new U(0,0,0)},uProbeSize:{value:new U(1,1,1)},uProbeOn:{value:0},uPcss:{value:new c0(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new c0(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new c0(0,0,-100,1))},uGroundBounce:{value:new Ie(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new c0(0,0,0,0))},uSkyWarm:{value:0}},on=new G0;on.setAttribute("position",new It([-1,-1,0,3,-1,0,-1,3,0],3));on.setAttribute("uv",new It([0,0,2,0,0,2],2));const jr="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Ss=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,Fr=new _1(-1,1,1,-1,0,1),o1=new Za,sn=new Qe(on,void 0);sn.frustumCulled=!1;o1.add(sn);function _0(e,o,t={}){return new Ja({vertexShader:jr,fragmentShader:e,uniforms:o,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function W0(e,o,t){sn.material=o,e.setRenderTarget(t),e.render(o1,Fr)}function V0(e,o,t={}){return new Hn(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:ta,format:Ka,minFilter:ws,magFilter:ws,depthBuffer:!1,generateMipmaps:!1,...t})}const Nr=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${Ss}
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
}`,Vr=`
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
}`;class Ur{constructor(o,t){he(this,"rt");he(this,"tmp");he(this,"gtao");he(this,"blur");he(this,"frame",0);this.rt=V0(o,t,{type:Ia}),this.tmp=V0(o,t,{type:Ia}),this.gtao=_0(Nr,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new M0},uProj:{value:new M0},uRes:{value:new Ut(o,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=_0(Vr,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new Ut(1/o,1/t)},uProjInv:{value:new M0}})}resize(o,t){this.rt.setSize(o,t),this.tmp.setSize(o,t),this.gtao.uniforms.uRes.value.set(o,t),this.blur.uniforms.uTexel.value.set(1/o,1/t)}render(o,t,n,s){const r=this.gtao.uniforms;r.tDepth.value=n,r.tG.value=s,r.uProjInv.value.copy(t.projectionMatrixInverse),r.uProj.value.copy(t.projectionMatrix),r.uFrame.value=this.frame++%16,W0(o,this.gtao,this.tmp);const a=this.blur.uniforms;a.tAO.value=this.tmp.texture,a.tDepth.value=n,a.uProjInv.value.copy(t.projectionMatrixInverse),W0(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const $r=`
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
}`,Br=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class Hr{constructor(o,t){he(this,"down",[]);he(this,"up",[]);he(this,"downMat");he(this,"upMat");he(this,"levels",5);this.downMat=_0($r,{tSrc:{value:null},uTexel:{value:new Ut},uClamp:{value:40}}),this.upMat=_0(Br,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new Ut},uMix:{value:.9}}),this.build(o,t)}build(o,t){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const s=Math.pow(2,n+1);this.down.push(V0(o/s,t/s)),this.up.push(V0(o/s,t/s))}}resize(o,t){this.build(o,t)}get output(){return this.up[0].texture}render(o,t,n,s){let r=t,a=n,h=s;for(let f=0;f<this.levels;f++)this.downMat.uniforms.tSrc.value=r,this.downMat.uniforms.uTexel.value.set(1/a,1/h),W0(o,this.downMat,this.down[f]),r=this.down[f].texture,a=this.down[f].width,h=this.down[f].height;let u=this.down[this.levels-1].texture,c=this.down[this.levels-1].width,i=this.down[this.levels-1].height;for(let f=this.levels-1;f>=0;f--)this.upMat.uniforms.tLow.value=u,this.upMat.uniforms.tHigh.value=this.down[f].texture,this.upMat.uniforms.uTexel.value.set(1/c,1/i),this.upMat.uniforms.uMix.value=f===this.levels-1?0:.85,W0(o,this.upMat,this.up[f]),u=this.up[f].texture,c=this.up[f].width,i=this.up[f].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const Or=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${Ss}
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
}`,Yr=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${Ss}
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
}`,Xr=`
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
}`;class Kr{constructor(o,t){he(this,"merged");he(this,"ldr");he(this,"fxaa");he(this,"merge");he(this,"comp");this.merged=V0(o,t,{generateMipmaps:!0,minFilter:W1}),this.ldr=V0(o,t,{type:Ia}),this.fxaa=_0(Xr,{tSrc:{value:null},uRes:{value:new Ut(o,t)}}),this.merge=_0(Or,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new Ut(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new c0(0,0,0,0)},uGRes:{value:new Ut(o,t)}}),this.comp=_0(Yr,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new Ut(o,t)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:Ps.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:Ps.halo},uFringe:{value:Ps.fringe},uDistort:{value:Ps.distort},uAutoExp:{value:1},uSunUV:{value:new U},uSunCol:{value:new Ie},uFlare:{value:1},uGlare:{value:new U},uWarm:He.uSkyWarm})}resize(o,t){this.merged.setSize(o,t),this.ldr.setSize(o,t),this.comp.uniforms.uRes.value.set(o,t),this.fxaa.uniforms.uRes.value.set(o,t),this.merge.uniforms.uGRes.value.set(o,t)}setHaze(o,t,n,s){this.merge.uniforms.uHazeCol.value.set(o,t,n,s)}mergeInputs(o,t,n,s,r,a,h,u,c){const i=this.merge.uniforms;i.tDepth.value=h??null,u&&(i.uNear.value=u.near,i.uFar.value=u.far),c&&i.uShaftRes.value.copy(c),i.tColor.value=t,i.tG.value=n,i.tAO.value=s,i.tShaft.value=r,i.tSSR.value=a,i.uAO.value=s?1:0,i.uShaft.value=r?1:0,i.uSSR.value=a?1:0,W0(o,this.merge,this.merged)}finish(o,t,n,s,r){const a=this.comp.uniforms;a.uSunUV.value.copy(r.sunUV),a.uSunCol.value.copy(r.sunCol),a.uFlare.value=r.flare,r.glare?a.uGlare.value.copy(r.glare):a.uGlare.value.set(0,0,0),a.tHdr.value=t,a.tBloom.value=n,a.tExp.value=s,a.tG.value=r.gbuf,a.uEV.value=r.ev,a.uBodycam.value=r.bodycam,a.uSharp.value=r.sharp,a.uGrain.value=r.grain,a.uTime.value=r.time,a.uTone.value=r.tone,a.uAutoExp.value=r.auto?1:0,W0(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,W0(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const Zr=`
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
}`;class Jr{constructor(){he(this,"a",V0(1,1));he(this,"b",V0(1,1));he(this,"mat");he(this,"first",1);this.mat=_0(Zr,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new Ut(1,1)}})}get texture(){return this.a.texture}render(o,t,n,s,r,a){const h=this.mat.uniforms;h.tColor.value=t,h.tG.value=a,h.tPrev.value=this.a.texture,h.uDt.value=Math.min(r,.1),h.uFirst.value=this.first,h.uSize.value.set(n,s),this.first=0,W0(o,this.mat,this.b);const u=this.a;this.a=this.b,this.b=u}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const Wt={segments:24,rectangles:8,mats:4,air:4};function Ko(e,o,t){if(o>t)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${t}`)}function _o(e){return{value:Array.from({length:e},()=>new c0(0,0,0,0))}}function Es(e,o){const t=new Map;for(const n of e){if(!n.id||t.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);t.set(n.id,n)}return t}function Qr(e){const o=Es(e,"section"),t=new Map;let n=0,s=0,r=0;for(const b of o.values()){t.set(b.id,Es(b.lanes,b.id+" lane")),Es(b.rectangles,b.id+" rectangle"),Es(b.mats,b.id+" mat");for(const w of b.lanes){if(w.pts.length<2)throw Error(`Empty lane ${b.id}/${w.id}`);n+=w.pts.length-1}s+=b.rectangles.length,r+=b.mats.length}Ko("lane segments",n,Wt.segments),Ko("rectangles",s,Wt.rectangles),Ko("mats",r,Wt.mats);const a=_o(Wt.segments),h=_o(Wt.segments),u=_o(Wt.rectangles),c=_o(Wt.rectangles),i=_o(Wt.rectangles),f=_o(Wt.mats),l={value:new c0(0,0,0,0)};let m=0,p=0,d=0;for(const b of o.values()){const w=t.get(b.id);for(const g of[...w.keys()].sort()){const S=w.get(g);let P=0;for(let k=1;k<S.pts.length;k++){const[M,v]=S.pts[k-1],[A,T]=S.pts[k],L=Math.hypot(A-M,T-v);if(!(L>0&&Number.isFinite(L)&&S.hw>0))throw Error(`Invalid segment ${b.id}/${g}/${k-1}`);a.value[m].set(M,v,A,T),h.value[m++].set(S.hw,S.front,P,S.kind),P+=L}}for(const g of b.rectangles)u.value[p].set(g.f.ox,g.f.oz,g.f.ax,g.f.az),c.value[p].set(g.a0,g.a1,g.c0,g.c1),i.value[p++].set(g.kind,g.y,0,0);for(const g of b.mats)f.value[d].set(g.x,g.z,g.along,g.angle),l.value.setComponent(d++,g.across)}function x(b,w,g){var P,k;const S=(k=(P=t.get(b))==null?void 0:P.get(w))==null?void 0:k.pts;if(!(S!=null&&S[g])||!S[g+1])throw Error(`Missing paving axis ${b}/${w}/${g}`);return{value:new c0(...S[g],...S[g+1])}}return{segment:x,uniforms:{uLaneA:a,uLaneB:h,uRectA:u,uRectB:c,uRectC:i,uMatA:f,uMatAcross:l}}}const ei=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${Wt.air}]; uniform vec4 uAirB[${Wt.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${Ss}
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
  for (int i = 0; i < ${Wt.air}; i++) {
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
  for (int i = 0; i < ${Wt.air}; i++) {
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
}`;class ti{constructor(o,t,n,s){he(this,"rt");he(this,"mat");he(this,"frame",0);he(this,"invVP",new M0);Ko("shaft air boxes",s.length,Wt.air),this.rt=V0(o,t);const r=Array.from({length:Wt.air},()=>new c0),a=Array.from({length:Wt.air},()=>new c0);s.forEach((h,u)=>{r[u].set(h.cx,h.cz,h.halfLen,h.halfWidth),a[u].set(h.ax,h.az,h.density,h.height)}),this.mat=_0(ei,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new M0},uCam:{value:new U},uSunDir:{value:new U},uSunColor:{value:new Ie},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:r},uAirB:{value:a}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,t){this.rt.setSize(o,t)}render(o,t,n,s,r,a){const h=s.shadow.map;if(!h)return!1;const u=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),u.tDepth.value=n,u.tShadow.value=h.texture,u.uShadowMat.value.copy(s.shadow.matrix),u.uCam.value.copy(t.position),u.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),u.uSunColor.value.copy(r),u.uFrame.value=this.frame++%32,u.uTime.value=performance.now()/1e3,u.uNear.value=t.near,u.uFar.value=t.far,u.uGain.value=a,u.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,W0(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const oi=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${Ss}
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
}`;class si{constructor(o,t,n){he(this,"rt");he(this,"mat");he(this,"frame",0);this.rt=V0(o,t),this.mat=_0(oi,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new M0},uProjInv:{value:new M0},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,t){this.rt.setSize(o,t)}render(o,t,n,s,r){const a=this.mat.uniforms;a.tColor.value=n,a.tDepth.value=s,a.tG.value=r,a.uProj.value.copy(t.projectionMatrix),a.uProjInv.value.copy(t.projectionMatrixInverse),a.uFrame.value=this.frame++%16,W0(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const ai=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class ni{constructor(o,t){he(this,"renderer");he(this,"sceneRT");he(this,"width",2);he(this,"height",2);he(this,"preset",To.balanced);he(this,"caps");he(this,"ao",null);he(this,"shafts",null);he(this,"ssr",null);he(this,"bloom");he(this,"exposure",new Jr);he(this,"comp");he(this,"debugMat",_0(ai,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));he(this,"airs",[]);he(this,"sun",null);he(this,"sunColor",new Ie(1,1,1));he(this,"shaftGain",1);he(this,"flare",1);he(this,"glareWorld",null);he(this,"glareAmt",0);he(this,"glareV",new U);he(this,"hazeDensity",.03);he(this,"hazeScale",1.1);he(this,"preRender",[]);he(this,"debug",null);he(this,"fixedExposure",null);he(this,"viewEV",0);he(this,"sunUV",new U);he(this,"sunTmp",new U);he(this,"camera",null);he(this,"shaftResV",new Ut(1,1));this.settings=t;const n=new L1({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=j1,n.outputColorSpace=F1,n.shadowMap.enabled=!0,n.shadowMap.type=N1,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const s=n.getContext(),r=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:r,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:r?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const o=He.uSkyWarm.value,t=this.hazeScale;this.comp.setHaze(this.sunColor.r*t,this.sunColor.g*t*.8,this.sunColor.b*t*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,t,n,s=1){let r=o*n,a=t*n;const h=this.preset.maxPixels,u=Math.min(1,Math.sqrt(h/(r*a)))*s;r=Math.max(2,Math.round(r*u)),a=Math.max(2,Math.round(a*u)),!(r===this.width&&a===this.height&&this.sceneRT)&&(this.width=r,this.height=a,this.renderer.setPixelRatio(1),this.renderer.setSize(r,a,!1),this.build())}build(){var c,i,f,l;const o=this.width,t=this.height,n=this.preset,s=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=s,(c=this.sceneRT)==null||c.dispose();const r=new V1(o,t);r.type=U1,this.sceneRT=new Hn(o,t,{type:ta,format:Ka,count:2,samples:s,minFilter:ws,magFilter:ws,depthBuffer:!0,depthTexture:r,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const a=m=>[Math.max(2,Math.round(o*m)),Math.max(2,Math.round(t*m))];if((i=this.ao)==null||i.dispose(),this.ao=null,n.gtao!=="off"){const[m,p]=a(n.gtao==="half"?.5:1);this.ao=new Ur(m,p)}(f=this.shafts)==null||f.dispose();const[h,u]=a(n.rayScale);if(this.shafts=new ti(h,u,n.steps,this.airs),(l=this.ssr)==null||l.dispose(),this.ssr=null,n.ssr!=="off"){const[m,p]=a(n.ssr==="half"?.5:1);this.ssr=new si(m,p,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,t):this.bloom=new Hr(o,t),this.comp?this.comp.resize(o,t):this.comp=new Kr(o,t),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,t,n){const s=this.renderer,r=this.settings();for(const l of this.preRender)l(s,o,t);this.camera=t,He.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,t);const a=this.sceneRT.depthTexture,h=this.sceneRT.textures[0],u=this.sceneRT.textures[1];let c=null;this.ao&&r.ao&&(this.ao.render(s,t,a,u),c=this.ao.rt.texture);let i=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(s,t,a,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let f=null;this.ssr&&r.reflections&&(this.ssr.render(s,t,h,a,u),f=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,h,u,c,i,f,a,t,this.shaftRes()),this.finishFrom(this.comp.merged.texture,n,r),s.setRenderTarget(null)}finishFrom(o,t,n){const s=this.renderer;if(this.bloom.render(s,o,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,t.dt,this.sceneRT.textures[1]),this.debug){const r=this.debugMat.uniforms;let a=o;r.uMode.value=0,this.debug==="ao"&&this.ao?(a=this.ao.rt.texture,r.uMode.value=0):this.debug==="shafts"&&this.shafts?(a=this.shafts.rt.texture,r.uMode.value=2,r.uScale.value=1):this.debug==="g"?(a=this.sceneRT.textures[1],r.uMode.value=2,r.uScale.value=1):this.debug==="depth"?(a=this.sceneRT.depthTexture,r.uMode.value=1):this.debug==="ssr"&&this.ssr?(a=this.ssr.rt.texture,r.uMode.value=2):this.debug==="bloom"?(a=this.bloom.output,r.uMode.value=2,r.uScale.value=1):this.debug==="hdr"&&(a=this.sceneRT.textures[0],r.uMode.value=2,r.uScale.value=.3),r.tSrc.value=a,W0(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const r=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),a=r.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new U(0,0,-1).applyQuaternion(this.camera.quaternion).dot(r)>0&&Math.abs(a.x)<.98&&Math.abs(a.y)<.98&&this.sunUV.set(a.x*.5+.5,a.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const r=this.glareWorld.clone().project(this.camera),a=this.glareWorld.clone().sub(this.camera.position),h=new U(0,0,-1).applyQuaternion(this.camera.quaternion);a.dot(h)>0&&Math.abs(r.x)<.95&&Math.abs(r.y)<.95&&this.glareV.set(r.x*.5+.5,r.y*.5+.5,this.glareAmt)}this.comp.finish(s,o,this.bloom.output,this.exposure.texture,{glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:t.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,t){const n=this.renderer,s=this.settings();for(const f of this.preRender)f(n,o,t);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,t);const r=this.sceneRT.depthTexture,a=this.sceneRT.textures[0],h=this.sceneRT.textures[1];let u=null;this.ao&&s.ao&&(this.ao.render(n,t,r,h),u=this.ao.rt.texture);let c=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(n,t,r,this.sun,this.sunColor,this.shaftGain)&&(c=this.shafts.rt.texture);let i=null;return this.ssr&&s.reflections&&(this.ssr.render(n,t,a,r,h),i=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,a,h,u,c,i,r,t,this.shaftRes()),this.comp.merged.texture}}const j0=Math.PI/180;function ri(e,o,t){const s=e.getTime()/864e5+24405875e-1-2451545,r=(280.46+.9856474*s)%360,a=(357.528+.9856003*s)%360*j0,h=(r+1.915*Math.sin(a)+.02*Math.sin(2*a))*j0,u=(23.439-4e-7*s)*j0,c=Math.asin(Math.sin(u)*Math.sin(h)),i=Math.atan2(Math.cos(u)*Math.sin(h),Math.cos(h)),l=((280.46061837+360.98564736629*s)%360+t)*j0-i,m=o*j0,p=Math.sin(m)*Math.sin(c)+Math.cos(m)*Math.cos(c)*Math.cos(l),d=Math.asin(p),x=Math.atan2(Math.sin(l),Math.cos(l)*Math.sin(m)-Math.tan(c)*Math.cos(m))+Math.PI;return{elevation:d/j0,azimuth:(x/j0%360+360)%360}}function ii(e){const o=e.elevation*j0,t=e.azimuth*j0;return[Math.sin(t)*Math.cos(o),Math.sin(o),-Math.cos(t)*Math.cos(o)]}function ci(e){const o=Math.max(e,1.5),t=1/(Math.sin(o*j0)+.15*Math.pow(o+3.885,-1.253)),s=[.115,.17,.27].map(a=>Math.exp(-a*t)),r=Math.max(...s);return[s[0]/r,s[1]/r,s[2]/r]}const li={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},Ho={el:NaN,az:NaN},lo={el:NaN,az:NaN};function Mn(e){const o=li[e],t=ri(new Date(o.when),Cr,Gr);o.el!==void 0&&o.az!==void 0&&(t.elevation=o.el,t.azimuth=o.az),e==="golden"&&Number.isFinite(lo.el)&&Number.isFinite(lo.az)&&(t.elevation=lo.el,t.azimuth=lo.az),Number.isFinite(Ho.el)&&(t.elevation=Ho.el),Number.isFinite(Ho.az)&&(t.azimuth=Ho.az);const n=ii(t),s=new U(n[0],n[1],n[2]).normalize(),r=ci(e==="golden"?Math.min(t.elevation,He.uSkyWarm.value>0?5.5:8.5):t.elevation),a=new Ie(r[0],r[1],r[2]);return He.uSunDir.value.copy(s),He.uSunColor.value.copy(a),He.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),He.uSkyHorizon.value.setRGB(...o.horizon),He.uSkyMid.value.setRGB(...o.mid),He.uSkyZenith.value.setRGB(...o.zenith),He.uSkyGlow.value.setRGB(...o.glow),He.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:t,dir:s,colour:a}}const hi=`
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
}`,fi=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,Sn=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${hi}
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
}`;function kn(e,o){const t={};e?t.MRT="1":t.ENVCOOL="1",o&&(t.DISC="1",t.MOUNTAINS="1");const n=e?Sn:Sn.replace("layout(location = 1) out highp vec4 gNormal;","");return new Ja({vertexShader:fi,fragmentShader:n,defines:t,uniforms:{uSunDir:He.uSunDir,uSunColor:He.uSunColor,uSkyHorizon:He.uSkyHorizon,uSkyMid:He.uSkyMid,uSkyGain:e?He.uSkyGain:{value:1},uExpTex:He.uExpTex,uSkyZenith:He.uSkyZenith,uSkyGlow:He.uSkyGlow,uSkyGround:He.uSkyGround,uSkyWarm:He.uSkyWarm,uDisc:{value:60}},side:O1,depthWrite:!1,depthTest:!1,toneMapped:!1})}class ui{constructor(o){he(this,"dome");he(this,"cubeRT");he(this,"cubeCam");he(this,"capScene",new Za);he(this,"pmrem");he(this,"envRT",null);this.renderer=o;const t=new Mo(1,3);this.dome=new Qe(t,kn(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new Qe(t,kn(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new $1(128,{type:ta,generateMipmaps:!1}),this.cubeCam=new B1(.1,10,this.cubeRT),this.pmrem=new H1(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,o.environment=t.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class Ke{constructor(){he(this,"pos",[]);he(this,"nor",[]);he(this,"uv",[]);he(this,"idx",[]);he(this,"seeds",[]);he(this,"seed",0);he(this,"extra",{});he(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,t){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*t).fill(0),this.extraSize[o]=t)}vertex(o,t,n,s,r){const a=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(n,s),this.seeds.push(this.seed);for(const h of Object.keys(this.extra)){const u=this.extraSize[h],c=r&&r[h]?r[h]:new Array(u).fill(0);for(let i=0;i<u;i++)this.extra[h].push(c[i])}return a}tri(o,t,n){this.idx.push(o,t,n)}quad(o,t,n,s,r=0,a=0,h){const u=zn(o,t,s),c=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),i=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),f=this.vertex(o,u,r,a,h),l=this.vertex(t,u,r+c,a,h),m=this.vertex(n,u,r+c,a+i,h),p=this.vertex(s,u,r,a+i,h);this.tri(f,l,m),this.tri(f,m,p)}quadUV(o,t,n,s,r,a,h,u){const c=zn(o,t,s),i=this.vertex(o,c,r[0],r[1]),f=this.vertex(t,c,a[0],a[1]),l=this.vertex(n,c,h[0],h[1]),m=this.vertex(s,c,u[0],u[1]);this.tri(i,f,l),this.tri(i,l,m)}box(o,t,n,s,r,a){this.quad([o,t,a],[s,t,a],[s,r,a],[o,r,a],o,t),this.quad([s,t,n],[o,t,n],[o,r,n],[s,r,n],-s,t),this.quad([s,t,a],[s,t,n],[s,r,n],[s,r,a],a,t),this.quad([o,t,n],[o,t,a],[o,r,a],[o,r,n],-n,t),this.quad([o,r,a],[s,r,a],[s,r,n],[o,r,n],o,-a),this.quad([o,t,n],[s,t,n],[s,t,a],[o,t,a],o,n)}obox(o,t,n,s,r,a,h,u){const c=-s,i=n,f=r/2,l=a/2,m=(g,S)=>[o+n*g+c*S,t+s*g+i*S],p=m(-f,-l),d=m(f,-l),x=m(f,l),b=m(-f,l),w=(g,S)=>this.quad([g[0],h,g[1]],[S[0],h,S[1]],[S[0],u,S[1]],[g[0],u,g[1]],0,h);w(d,p),w(x,d),w(b,x),w(p,b),this.quad([p[0],u,p[1]],[b[0],u,b[1]],[x[0],u,x[1]],[d[0],u,d[1]],0,0)}horizontal(o,t,n=!0,s,r=[]){const a=[...o];for(const l of r)a.push(...l);const h=o.map(l=>new Ut(l[0],l[1])),u=r.map(l=>l.map(m=>new Ut(m[0],m[1]))),c=oa.triangulateShape(h,u),i=n?[0,1,0]:[0,-1,0],f=this.vertexCount;for(const l of a){const m=s?s(l[0],l[1]):[l[0],l[1]];this.vertex([l[0],t,l[1]],i,m[0],m[1])}for(const l of c){const m=a[l[0]],p=a[l[1]],d=a[l[2]];(p[0]-m[0])*(d[1]-m[1])-(p[1]-m[1])*(d[0]-m[0])<0===n?this.tri(f+l[0],f+l[1],f+l[2]):this.tri(f+l[0],f+l[2],f+l[1])}}merge(o){const t=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+t)}build(){const o=new G0;o.setAttribute("position",new It(this.pos,3)),o.setAttribute("normal",new It(this.nor,3)),o.setAttribute("uv",new It(this.uv,2)),o.setAttribute("aSeed",new It(this.seeds,1));for(const t of Object.keys(this.extra))o.setAttribute(t,new It(this.extra[t],this.extraSize[t]));return o.setIndex(this.vertexCount>65535?new On(this.idx,1):new Yn(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function zn(e,o,t){const n=o[0]-e[0],s=o[1]-e[1],r=o[2]-e[2],a=t[0]-e[0],h=t[1]-e[1],u=t[2]-e[2];let c=s*u-r*h,i=r*a-n*u,f=n*h-s*a;const l=Math.hypot(c,i,f)||1;return c/=l,i/=l,f/=l,[c,i,f]}const di=`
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
`,pi=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,mi=`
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
  iblIrradiance += vec3(27.4,27.6,21.1) * court * (1.0 - smoothstep(3.5,4.5,vPWorld.y));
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
  // Continue the sky return up the second private wall, where it
  // protrudes above the foreground grille (IMG_2361).
  float east = along + uCoverB[0].x;
  float backdrop = smoothstep(16.9,17.65,east)
    *(1.-smoothstep(18.4,18.75,east))
    *(1.-smoothstep(1.05,1.55,across));
  iblIrradiance += plaster*backdrop*29.*smoothstep(2.35,2.95,vPWorld.y)
    *(1.-smoothstep(3.65,4.15,vPWorld.y));
  float crownLight = smoothstep(2.4,3.6,vPWorld.y) * (1.-smoothstep(3.6,4.0,vPWorld.y));
  iblIrradiance += vec3(18.,21.,12.) * court * crownLight * (1.-.5*uSkyWarm);
  // Return daylight on the east wall and threshold (IMG_2203). Reduce
  // irradiance deep in the reveals and close to the raised door sills.
  float opening = smoothstep(-3.85,-3.42,east)*(1.0-smoothstep(0.25,2.6,east));
  opening *= (1.0-smoothstep(1.65,2.5,across))*(1.0-smoothstep(2.5,3.45,vPWorld.y));
  float sill = smoothstep(1.45,1.64,across)*(1.-smoothstep(.47,.58,vPWorld.y));
  float fill = 1.0 - 0.7*smoothstep(1.64,2.4,across);
  // Bounce from the white riser onto the adjacent level tiles.
  float thresholdFloor = smoothstep(1.53,1.7,east)*(1.-smoothstep(5.2,5.37,east))
    *max(nWorld.y,0.)*(1.-smoothstep(.4,.45,vPWorld.y))*smoothstep(1.28,1.63,across);
  sill *= 1.-.76*thresholdFloor;
  iblIrradiance += plaster * (10.0*opening + 4.8*inside*occ*fill) * (1.-.8*sill);
  iblIrradiance *= 1.-.26*sill*inside;
  pSkyVis = mix( 1.0 - 0.8 * pCov, pSkyVis, pInside );

  // IMG_2520 and 2203. Sky returned by the court walls is much brighter
  // than the floor. The west return is warmer than the open east lane.
  vec3 laneSky = mix(vec3(.94,.98,1.), vec3(1.,.77,.55), uSkyWarm)*uBounce;
  // IMG_2974 and 2461. Provisional skylight reflected between the
  // north lane returns. Preserve the shadow under the raised beds.
  vec2 northAxis = normalize(vec2(19.67,33.76));
  vec2 lanePos = vPWorld.xz - vec2(-164.75,18.93);
  float station = dot(lanePos,northAxis);
  float lateral = abs(dot(lanePos,vec2(-northAxis.y,northAxis.x)));
  // IMG_2455 and 2966. Return sky up the two-storey plaque frontage
  // without brightening the shaded underside of the projecting eaves.
  float facade = smoothstep(25.,29.,station)*(1.-smoothstep(34.,36.,station))
    *smoothstep(.45,1.2,dot(lanePos,vec2(-northAxis.y,northAxis.x)))
    *(1.-smoothstep(.05,.8,-nWorld.y));
  float lane = smoothstep(6.,10.,station)*(1.-smoothstep(35.,38.,station))
    *(1.-smoothstep(2.1,2.85,lateral))*(1.-smoothstep(3.5+1.5*facade,5.+1.3*facade,vPWorld.y));
  float liftLane = smoothstep(.12,2.65,vPWorld.y);
  iblIrradiance += laneSky*lane*(1.-inside)*(6.+liftLane*18.)
    *(.68+.32*max(nWorld.y,abs(dot(nWorld.xz,northAxis))));
  #ifdef ELENA_CROSSING
    // IMG_2800 and 2967. The north-lane return fades before the
    // crossing. Estimate the open-sky and plaster contribution on
    // shaded clay here, retaining contact shade at the white kerbs.
    vec2 junction = vPWorld.xz-vec2(-145.08,52.69);
    vec2 street = normalize(vec2(-12.067,7.195));
    float run = dot(junction,street);
    float north = dot(junction,vec2(-street.y,street.x));
    float crossing = smoothstep(-4.,-1.6,run)*(1.-smoothstep(6.8,10.2,run));
    float road = 1.-smoothstep(.44,.84,abs(north));
    float mouth = (1.-smoothstep(.44,.8,abs(run)))*smoothstep(-.4,.18,north)
      *(1.-smoothstep(1.15,1.82,north));
    float receiver = max(road,mouth)*crossing*smoothstep(.65,.97,nWorld.y)
      *(1.-smoothstep(.01,.06,abs(vPWorld.y)));
    float shade = 1.-clamp(g_sunVis,0.,1.);
    iblIrradiance += laneSky*receiver*shade*(.72+3.8*max(uSunDir.y,0.));
  #endif
  #ifdef ELENA_RISE
    // IMG_2540. The white risers face the bright approach. The ramp
    // and aggregate lips see less of it. Preserve the shadow at each foot.
    vec2 footPos = vec2(${v0.foot.join(",")});
    vec2 climb = normalize(vec2(${v0.toward.join(",")}) - footPos);
    vec2 deltaRise = vPWorld.xz - footPos;
    float ascent = dot(deltaRise,climb);
    float sideRise = dot(deltaRise,vec2(-climb.y,climb.x));
    float flight = smoothstep(-.2,.25,ascent)*(1.-smoothstep(2.35,3.,ascent))
      *smoothstep(-1.08,-.83,sideRise)*(1.-smoothstep(.68,.78,sideRise))
      *(1.-smoothstep(.61,.65,vPWorld.y));
    #ifdef ELENA_JAMB
      // Diffuse return from the approach spans each whole face. Using
      // direct sun visibility here would invert the canopy's shadow.
      float aboveTread = vPWorld.y - .2*floor(vPWorld.y/.2);
      // At low sun the approach is in shade. Fade the extra return,
      // keeping contact at both joints and under the 43 mm stone lip.
      float joint = min(sideRise-.02,.78-sideRise);
      flight *= smoothstep(0.,.105,joint)*smoothstep(.76,.98,-dot(nWorld.xz,climb))
        *(.65+.35*smoothstep(0.,.04,aboveTread))*(1.-.48*smoothstep(.105,.157,aboveTread));
      float strength = 4.*smoothstep(0.,.56,uSunDir.y);
    #else
      float strength = 3.2*(1.-clamp(g_sunVis,0.,1.));
      flight *= smoothstep(.74,.97,max(nWorld.y,-dot(nWorld.xz,climb)));
    #endif
    iblIrradiance += laneSky*flight*strength*(.24+.76*max(uSunDir.y,0.));
  #endif
  // IMG_2461 and 2800. A broad source of indirect light on the
  // shaded side of each leaf is the opposing limewashed wall. Estimate
  // the projected area on the back face rather than lifting the soil.
  if (ps.trans > 0.) {
    // The end fan at (37.73, +1.39) is beyond the white lane return.
    // Its leaves still receive the open sky of the junction (IMG_2800).
    float hedge = smoothstep(24.8,27.8,station)*(1.-smoothstep(38.2,39.1,station))
      *(1.-smoothstep(2.1,2.85,lateral))
      *smoothstep(.18,.84,dot(lanePos,vec2(-northAxis.y,northAxis.x)))
      *(1.-smoothstep(1.6,2.55,vPWorld.y))*smoothstep(.05,.42,vPWorld.y);
    float backSky = .42+.58*abs(dot(nWorld.xz,vec2(-northAxis.y,northAxis.x)));
    iblIrradiance += laneSky*hedge*ps.trans*(17.+28.*backSky);
  }
  #ifdef ELENA_UNDERPLANT
    // IMG_2197/2799. The seven low shrubs opposite Elena sit 1.15 m
    // beyond the crossing (station 39.07). Keep the soil line dark.
    float strip = abs(station-40.22);
    if (strip < .24 && lateral < 1.68 && vPWorld.y < .59) {
      float shoots = (1.-smoothstep(.18,.24,strip))*(1.-smoothstep(1.54,1.68,lateral))
        *smoothstep(.18,.36,vPWorld.y)*(1.-smoothstep(.52,.59,vPWorld.y));
      // Provisional diffuse return from the white wall above the bed.
      // Thin leaves transmit on the reverse face, solid interiors do not.
      float facingWall = .8*dot(nWorld.xz,northAxis)+.6*nWorld.y;
      float diffuse = .32+.68*max(facingWall,-ps.trans*facingWall);
      iblIrradiance += laneSky*shoots*diffuse*(5.+14.*ps.trans);
    }
  #endif
  // The north gateway opens to a sunlit lawn. IMG_2974 shows a
  // brighter strip past the arch than inside the white passage.
  float lawn = smoothstep(2.8,7.,station)*(1.-smoothstep(9.8,11.2,station))
    *(1.-smoothstep(1.8,3.7,lateral))*(1.-smoothstep(2.3,4.4,vPWorld.y));
  iblIrradiance += laneSky*lawn*(8.+17.*max(0.,dot(nWorld,uSunDir)));
  #ifdef ELENA_LIME
    // IMG_2202 / 2361. Above the courtyard the sun reaches the upper
    // storey and the two returns. Fade at the eaves and at the garden edge.
    float upper = smoothstep(2.25,3.65,vPWorld.y)*(1.-smoothstep(5.8,6.8,vPWorld.y));
    float returns = smoothstep(8.8,9.35,east)*(1.-smoothstep(17.6,18.4,east))
      *smoothstep(.85,1.18,across)*(1.-smoothstep(1.85,2.35,across));
    iblIrradiance += upper*laneSky*returns*(18.+20.*max(0.,dot(nWorld,uSunDir)));
    // The lime wall beyond the east bed faces the lane. Only its exposed
    // upper course receives unobstructed sky (IMG_2203).
    float lime = (1.-smoothstep(.58,1.15,abs(east+10.5)))
      *(1.-smoothstep(2.1,3.4,across))*smoothstep(1.8,2.65,vPWorld.y)
      *(1.-smoothstep(3.25,4.1,vPWorld.y));
    iblIrradiance += laneSky*lime*(23.+26.*max(0.,dot(nWorld.xz,axis)));
  #endif
  // Beyond the two garden courts, the plaster and clay ridge sit above
  // the shade probes. Include the actual ridge and soffit, not just the
  // frontage. Taper the fill below the shutters and outside the roof.
  float farWall = smoothstep(34.9,36.,east)*(1.-smoothstep(38.65,39.25,east))
    *(1.-smoothstep(2.55,3.1,across))*smoothstep(2.85,4.4,vPWorld.y)
    *(1.-smoothstep(7.05,7.4,vPWorld.y));
  iblIrradiance += laneSky*farWall*(24.+27.*max(0.,dot(nWorld,uSunDir)));
  if (inside > 0.) {
    float wallFacing = 1.-abs(nWorld.y);
    float litEnd = smoothstep(3.7,8.9,east);
    vec3 returnLight = mix(laneSky, plaster, litEnd);
    float headroom = smoothstep(.0,.57,ceiling);
    float wallFill = wallFacing * (6.+19.*litEnd) * (.55+.45*headroom);
    // A fan of reflected light runs onto the soffit directly above each
    // mouth, falling off both across the passage and towards the middle.
    float fan = exp(-.45*max(ends,0.)) * (1.-.65*smoothstep(.25,1.65,across));
    float soffit = max(-nWorld.y,0.) * (2.+23.*fan);
    iblIrradiance += returnLight * inside * (wallFill + vec3(1.,.86,.68)*soffit) * (.38+.62*fill) * occ;

    // Contact at the two raised thresholds. Derive depth from the wall
    // plane, leaving the central tile field free of wall occlusion.
    float foot = exp(-13.*max(vPWorld.y-.487,0.))*smoothstep(1.37,1.65,across);
    foot *= 1.-.72*thresholdFloor;
    float jamb = smoothstep(.75,.94,-edge);
    float seam = exp(-12.*abs(edge))*max(-nWorld.y,0.);
    iblIrradiance *= 1.-inside*(.39*foot+.20*jamb+.27*seam);
    // The sky probes sit behind the deep reveals. Return the solid angle
    // of the lit passage to the specular term on the inward-facing doors.
    pSkyVis = max(pSkyVis, inside*wallFacing*(.48+.21*fill));

    // A room-sized white reflector is missing from the outdoor cube map.
    // Restrict this lobe to the pendant and the recessed varnish and iron.
    float lamp = (1.-smoothstep(.15,.27,length(vec2(east-2.6,across))))
      * smoothstep(2.38,2.45,vPWorld.y)*(1.-smoothstep(3.03,3.05,vPWorld.y));
    float bays = smoothstep(1.59,1.68,across)*(1.-smoothstep(2.48,2.63,vPWorld.y))
      * smoothstep(.48,.58,vPWorld.y)*(1.-smoothstep(5.2,5.5,east));
    // The passage mask fades before the backs of the deep bays. Treat
    // their reveal and upward-facing sill as a separate light receiver,
    // retaining contact shadow where the horizontal tiles meet the door.
    float recess = smoothstep(1.64,2.38,across)*(1.-smoothstep(2.59,2.78,across))
      *smoothstep(1.48,1.72,east)*(1.-smoothstep(5.21,5.5,east))
      *smoothstep(.4,.48,vPWorld.y)*(1.-smoothstep(2.46,2.72,vPWorld.y));
    float tileReturn = smoothstep(1.56,1.77,across)*max(nWorld.y,0.)
      *(1.-smoothstep(.49,.6,vPWorld.y))*smoothstep(.41,.48,vPWorld.y)
      *smoothstep(1.48,1.72,east)*(1.-smoothstep(5.21,5.5,east));
    float lip = (1.-smoothstep(.025,.068,abs(edge)))*wallFacing
      *smoothstep(.39,.423,vPWorld.y)*(1.-smoothstep(.487,.51,vPWorld.y))
      *smoothstep(1.48,1.72,east)*(1.-smoothstep(5.21,5.5,east));
    iblIrradiance += returnLight*(recess*(5.+7.*wallFacing)*(1.-.55*foot)
      +tileReturn*(13.-7.*jamb)+lip*17.);
    // The deeply shaded side reveals frame bright jambs in IMG_2520.
    // Attenuate reflected light as less of the two portals is visible.
    float reveal = smoothstep(1.64,1.88,across)*(1.-smoothstep(2.16,2.58,across));
    iblIrradiance *= 1.-.56*reveal*wallFacing*inside*(1.-litEnd);
    #if defined( ELENA_JAMB ) || defined( ELENA_LANDING ) || defined( ELENA_RAIL )
      // IMG_2537. The north-west bay is centred 4.78 m from the east
      // portal. Its white reveal sees the facing wall across the hall.
      // Provisional diffuse return, fading into the arch and door stops.
      float north = dot(rel,vec2(-axis.y,axis.x));
      float doorway = smoothstep(3.55,4.49,east)*(1.-smoothstep(5.10,6.06,east))
        *smoothstep(1.54,1.65,north)*(1.-smoothstep(2.58,2.63,north))
        *smoothstep(.40,.49,vPWorld.y)*(1.-smoothstep(2.44,3.02,vPWorld.y));
      float setback = smoothstep(1.66,2.59,north);
      #ifdef ELENA_JAMB
        float reflected = (14.-7.*setback)*(.58+.42*wallFacing);
      #elif defined( ELENA_LANDING )
        float reflected = 5.*max(nWorld.y,0.)*(1.-setback);
      #else
        // Preserve the darker seeded inset boards and catch the edge
        // of the raised rails without lifting the glazing or the brass.
        float reflected = vPSeed < 0. ? 0. : 1.7*setback*wallFacing;
      #endif
      iblIrradiance += returnLight*doorway*reflected*(1.-.42*foot);
    #endif
    // IMG_2520. The shutters are recessed behind the white jamb.
    // Cut the view of the sky smoothly into both openings.
    float shade = (1.-smoothstep(.39,.46,abs(east-6.55)))
      *smoothstep(1.65,1.78,across)*(1.-smoothstep(1.94,2.04,across))
      *smoothstep(1.34,1.43,vPWorld.y)*(1.-smoothstep(2.45,2.50,vPWorld.y));
    iblIrradiance *= 1.-.73*shade;
    float enamel = 1.-smoothstep(.48,.68,material.roughness);
    float hardware = inside * enamel * (lamp + bays);
    if (hardware > 0.) {
      float depth = smoothstep(1.79,2.55,across);
      iblIrradiance += returnLight*hardware*(3.+14.*depth+6.*lamp);
      #if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
        vec3 ray = inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);
        float portal = pow(min(1.,abs(dot(ray.xz,axis))),mix(32.,6.,material.roughness));
        float litPanel = .28+.72*max(0.,1.-abs(ray.y));
        // A side-on panel sees the jamb rather than the full portal.
        float facingEye = abs(dot(geometryNormal,geometryViewDir));
        float aperture = mix(.045,1.,smoothstep(.23,.78,facingEye));
        float gloss = litPanel*(1.7+3.*lamp)+portal*(12.-8.*depth);
        vec3 sheen = hardware*returnLight*gloss*mix(aperture,1.,lamp);
        radiance += sheen;
        #ifdef USE_CLEARCOAT
          clearcoatRadiance += sheen;
        #endif
      #endif
    }
  }
  // The upper garden is open to the sky. Modulate the scattered fill
  // under the crowns in world space so it stays fixed as the camera turns.
  float bed = smoothstep(-4.12,-3.47,east)*(1.-smoothstep(-2.3,-.6,east));
  bed *= (1.-smoothstep(1.64,2.45,across))*(1.-smoothstep(3.65,4.35,vPWorld.y));
  float yard = garden + court*(1.-smoothstep(3.2,4.3,vPWorld.y));
  if (bed+yard > 0.) {
    vec2 shadowUV = vPWorld.xz - vPWorld.y*uSunDir.xz/max(.35,uSunDir.y);
    float gaps = smoothstep(.32,.74,.68*vnoise2(shadowUV*3.)+.32*vnoise2(shadowUV*11.));
    float lift = smoothstep(.25,2.2,vPWorld.y);
    float facing = .44+.56*max(dot(nWorld,uSunDir),0.);
    float canopy = (1.+gaps*2.4)*facing*(.4+.6*lift);
    float upperWall = smoothstep(.76,1.86,vPWorld.y)*(1.-smoothstep(2.,2.4,vPWorld.y));
    // Keep the bright wall behind the comparatively shaded crown.
    float treeShade = smoothstep(2.,2.62,vPWorld.y);
    iblIrradiance += laneSky * bed * ((9.+canopy*23.)*(1.-.84*treeShade)+upperWall*15.);
    iblIrradiance *= 1.-.59*bed*(1.-smoothstep(.26,.73,vPWorld.y));
    iblIrradiance += plaster * yard * (3.+canopy*17.);
  }
  // Saucer and canopy shadow for the pair at the arch and the four
  // white beds on the court edges. Coordinates match scene/props.
  if (east>7.4 && east<12.4 && across<1.72 && vPWorld.y<2.) {
    float side = dot(rel,vec2(-axis.y,axis.x));
    vec2 q = vec2(east,side);
    float largePot = length(vec2(east-8.25,across-1.));
    // Distance to the rectangular plinth, including the four corners.
    // The two rows are staggered. Select the nearer row by side.
    vec2 plinth = vec2(.339,.198);
    vec2 front = side<0. ? vec2(9.55,-.91) : vec2(10.08,.92);
    vec2 rear = side<0. ? vec2(11.15,-.93) : vec2(11.55,.94);
    float distBed = min(length(max(abs(q-front)-plinth,vec2(0.))),
                        length(max(abs(q-rear)-plinth,vec2(0.))));
    float contact = max(1.-smoothstep(.18,.39,largePot),1.-smoothstep(0.,.135,distBed))
      *(1.-smoothstep(.41,.56,vPWorld.y));
    float lowerLeaves = smoothstep(.72,.99,vPWorld.y)*(1.-smoothstep(1.18,1.73,vPWorld.y));
    float shade = 1.-smoothstep(.34,.66,min(largePot,distBed+.22));
    iblIrradiance *= 1.-.77*contact-.66*shade*lowerLeaves;
  }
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
`;function at(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},t=e.physical?new Y1({...o,clearcoat:1}):new X1(o);return t.shadowSide=I0,t.onBeforeCompile=n=>{if(n.uniforms.uTime=He.uTime,n.uniforms.uWind=He.uWind,n.uniforms.uSunDir=He.uSunDir,n.uniforms.uSunColor=He.uSunColor,n.uniforms.uBounce=He.uBounce,n.uniforms.uProbeOn=He.uProbeOn,n.uniforms.uProbeA=He.uProbeA,n.uniforms.uProbeB=He.uProbeB,n.uniforms.uProbeC=He.uProbeC,n.uniforms.uProbeD=He.uProbeD,n.uniforms.uProbeOrigin=He.uProbeOrigin,n.uniforms.uProbeSize=He.uProbeSize,n.uniforms.uPcss=He.uPcss,n.uniforms.uFlash=He.uFlash,n.uniforms.uCoverA=He.uCoverA,n.uniforms.uCoverB=He.uCoverB,n.uniforms.uGroundBounce=He.uGroundBounce,n.uniforms.uSkyWarm=He.uSkyWarm,e.uniforms)for(const c of Object.keys(e.uniforms))n.uniforms[c]=e.uniforms[c];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${pi}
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
 #endif`);let s=n.fragmentShader;s=s.replace("#include <common>",`#include <common>
${di}
${e.surface}`),s=s.replace("#include <map_fragment>",`PS ps = pilotSurface(vPWorld, vPUv, normalize(vPNormal));
       #ifdef USE_MAP
         { vec4 mc = texture2D(map, vMapUv); ps.albedo = mix(ps.albedo, mc.rgb, mc.a); }
       #endif
       diffuseColor.rgb = ps.albedo; diffuseColor.a *= ps.alpha;
       ${e.alphaTest?`if (diffuseColor.a < ${e.alphaTest.toFixed(3)}) discard;`:""}`),s=s.replace("#include <roughnessmap_fragment>","float roughnessFactor = ps.rough;"),s=s.replace("#include <metalnessmap_fragment>","float metalnessFactor = ps.metal;"),s=s.replace("#include <normal_fragment_maps>","normal = pilotBump( normal, ps.height, ps.bump );"),s=s.replace("#include <emissivemap_fragment>","totalEmissiveRadiance += ps.emissive;"),s=s.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      { vec3 dn = dFdx(normal); vec3 dm = dFdy(normal); float var = 0.25 * (dot(dn, dn) + dot(dm, dm));
        material.roughness = clamp(sqrt(material.roughness * material.roughness + min(2.0 * var, 0.18)), 0.04, 1.0); }
      #ifdef USE_CLEARCOAT
        { vec3 dn2 = dFdx(normal); vec3 dm2 = dFdy(normal); float var2 = 0.25 * (dot(dn2, dn2) + dot(dm2, dm2));
          float nv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
          float cr = ps.ccRough + 0.08 * pow(1.0 - nv, 4.0);
          material.clearcoat = ps.clear; material.clearcoatRoughness = clamp(sqrt(cr * cr + min(3.0 * var2, 0.25)), 0.03, 1.0); }
      #endif`);const a=e.key==="stucco"||e.key==="stuccoWarm"?"ELENA_LIME":e.key==="painted"?"ELENA_JAMB":e.key==="terracotta"?"ELENA_LANDING":e.key==="timberDark"?"ELENA_RAIL":e.key==="leaves"||e.key==="foliagecore"?"ELENA_UNDERPLANT":e.key==="ground"||e.key==="elena-corner-drain"?"ELENA_CROSSING":"",u=(e.key==="painted"||e.key==="ground"||e.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+mi;s=s.replace("#include <lights_fragment_maps>",a?`#define ${a}
`+u:u),s=s.replace("#include <opaque_fragment>",`
      {
        vec2 hallAxis = uCoverA[0].zw;
        vec2 viewer = cameraPosition.xz - uCoverA[0].xy;
        vec2 crossAxis = vec2(-hallAxis.y,hallAxis.x);
        vec2 aperture = uCoverB[0].xy;
        float viewerA = dot(viewer,hallAxis);
        float adapted = (1.-smoothstep(aperture.x-.7,aperture.x+1.4,abs(viewerA)))
                      * (1.-smoothstep(aperture.y,aperture.y+1.,abs(dot(viewer,crossAxis))))
                      * (1.-smoothstep(uCoverB[0].z-.25,uCoverB[0].z,cameraPosition.y));
        if(adapted>0.){
          vec2 delta = vPWorld.xz-cameraPosition.xz;
          float travel = dot(delta,hallAxis);
          float beyond = abs(travel)-max(0.,aperture.x-sign(travel)*viewerA);
          float lengthAir = max(0.,beyond-1.)*length(delta)/max(.1,abs(travel));
          float scatter = 1.-exp(-.004*lengthAir);
          vec3 daylight = mix(vec3(10.,11.,12.),vec3(8.,6.4,4.5),uSkyWarm);
          outgoingLight = mix(outgoingLight,daylight,adapted*scatter);
        }
      }
      #include <opaque_fragment>`),s=s.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${e.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${e.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),s=s.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=s},t.customProgramCacheKey=()=>e.key,t}function et(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let t=o;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function wo(e){let o=2166136261;for(let t=0;t<e.length;t++)o^=e.charCodeAt(t),o=Math.imul(o,16777619);return o>>>0}function E(e,o,t){return o+(t-o)*e()}function _e(e,o,t){const[n,s]=l0(e,o);return new U(n,t,s)}const Jt=e=>[e.x,e.y,e.z];function Ct(e,o,t,n,s=n,r=6){const a=t.clone().sub(o).normalize(),h=a.clone().cross(Math.abs(a.y)>.9?new U(1,0,0):new U(0,1,0)).normalize(),u=a.clone().cross(h),c=i=>h.clone().multiplyScalar(Math.cos(i*2*Math.PI/r)).addScaledVector(u,Math.sin(i*2*Math.PI/r));for(let i=0;i<r;i++){const f=c(i),l=c(i+1);if(r>=6&&n>=.01)for(const[m,p,d]of[[o,n,-1],[t,s,1]]){const x=Jt(a.clone().multiplyScalar(d)),b=e.vertex(Jt(m),x,0,0),w=g=>e.vertex(Jt(m.clone().addScaledVector(g,p)),x,g.dot(h)*p,g.dot(u)*p);e.tri(b,w(d>0?f:l),w(d>0?l:f))}e.quad(Jt(o.clone().addScaledVector(f,n)),Jt(o.clone().addScaledVector(l,n)),Jt(t.clone().addScaledVector(l,s)),Jt(t.clone().addScaledVector(f,s)))}}const eo=(e,o,t)=>new U(o*Math.cos(e),t,o*Math.sin(e));function an(e,o,t,n){function s(u,c,i){t(u,c,.005,.0015,3);const f=e()*.5;for(let l=0;l<11;l++){const m=l*2.4+c.x*.9,p=l%2===0||o>=.75,d=.06+e()*.085,x=.023+e()*.025,b=.035+e()*.086,w=.045+e()*.075,g=f+.18*e();p&&n(u.clone().lerp(c,l/10),m,d,x,b,w,g)}if(i&&e()<.34)for(let l=0;l<6;l++)n(c,l*1.047,.044,.03,.055+e()*.029,.025,i)}function r(u,c,i,f,l=0){for(let m=0;m<8;m++){const p=m*2.4+c,d=u.clone().add(eo(p,f*.58,i*(.34+e()*.31)));t(u,d,.017,.006,5);for(let x=0;x<5;x++){const b=p+x*.91-1.82,w=d.clone().add(eo(b,f*(.34+e()*.45),i*(.08+e()*.35)));s(d,w,l)}}}function a(u,c,i,f){t(u,c,.026,.017),t(c,i,.018,.009);for(let l=0;l<8;l++){const m=i.clone().lerp(c,e()**2),p=m.clone().add(eo(2.4*l,.19+e()*.24,e()*.45-.12));t(m,p,.009,.004,4);for(let d=0;d<4;d++)s(p,p.clone().add(eo(d*1.57,.12+e()*.15,e()*.43-.22)),f)}}function h(u,c,i){t(u,c,.133,.085,9);for(const f of i)t(c,f,.078,.051,9);for(let f=0;f<13;f++){const l=i[f%i.length],m=l.clone().add(eo(f*2.4,.23+e()*.23,.04+e()*.2)),p=m.clone().add(eo(f*2.4+.38,.39+e()*.64,.11+e()*.84));t(l,m,.042,.03),t(m,p,.03,.013);for(let d=0;d<12;d++){const x=p.clone().add(eo(d*2.4,.52,e()*.83-.31));t(p,x,.014,.004,4);for(let b=0;b<6;b++)s(x,x.clone().add(eo(b,.28,e()*.55-.26)),0)}}}return{climber:a,shrub:r,tree:h}}const Pn=new U(0,1,0),Ts=(e,o,t)=>new U(o*Math.cos(e),t,o*Math.sin(e));function vi(e,o){const t=new S0;t.name="W1-planting";let n=et(3090);const s=new Ke,r=new Ke,a=new Ke;function h(x,b,w,g,S,P,k,M=2){const v=Ts(b+Math.PI/2,1,0),A=Ts(b,w,S);s.seed=k;const T=v.clone().multiplyScalar(8e-4);let L=[x.clone().sub(T),x,x.clone().add(T)];for(let V=1;V<=M;V++){const W=V/M,R=x.clone().addScaledVector(A,W).addScaledVector(Pn,-P*W*W),se=g*(.035+.965*Math.sin(W*Math.PI)**.64),re=R.clone().addScaledVector(Pn,-.24*se),Z=[re.clone().addScaledVector(v,-se),R,re.clone().addScaledVector(v,se)];for(let G=0;G<2;G++)s.quadUV(Jt(L[G]),Jt(Z[G]),Jt(Z[G+1]),Jt(L[G+1]),[G/2,(V-1)/M],[G/2,W],[(G+1)/2,W],[(G+1)/2,(V-1)/M]);L=Z}}const{climber:u,shrub:c,tree:i}=an(()=>n(),o,(x,b,w,g,S)=>{if(Ct(r,x,b,Math.max(w,.007),Math.max(g,.0035),S),S===5&&x.y<.69)for(let P=1;P<=6;P++)h(x.clone().lerp(b,P/7),P*2.4+b.z,.118,.052,.095,.064,.29)},(x,b,w,g,S,P,k)=>{const M=k>.7?.93:x.y>1.55?1.57:1.17;h(x,b,w*M,g*M,S,P*M,k)});for(let x=11.82;x<25.6;x+=.245+n()*.1)c(_e(x,-1.31,.678),x,.59+.19*n(),.22);n=et(4094428816);for(const[x,b,w]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const g=_e(x,-1.76,.67);for(let S=-2;S<=2;S++){const P=g.clone().lerp(_e(x+S*.38,-1.68,.69+b),.62),k=_e(x+S*.43,-1.73+n()*.14,.67+b+n()*.37);u(g,P,k,w)}}n=et(3092);for(let x=-3;x<=3;x++)u(_e(28.25,-1.76,.68),_e(28.25+x*.18,-1.8,1.46),_e(28.25+x*.41,-1.69,1.87+.17*n()),.91);n=et(3685289768);for(const x of[19.13,23.93,24.33]){const b=_e(x,-1.4,1.43+n()*.35);Ct(r,_e(x+.09,-1.39,.67),b,.038,.023);for(let w=0;w<23;w++)h(b,w*2.4,.3+n()*.25,.078,.26+n()*.48,.14+w*.04,.735,8)}n=et(687629809);const f=_e(7.5,-2.03,2.36);Ct(a,_e(7.26,-1.85,1.37),f,.165,.121,9);for(let x=0;x<17;x++){const b=x*2.4,w=f.clone().add(Ts(b,.48,.71-x*.056));Ct(r,f,w,.026,.015);for(let g=-8;g<=8;g++)h(w,b+g*.123,.69-.003*g*g,.047,.75-x*.044,.25+n()*.31,.33+n()*.29,4)}n=et(2770714907);for(let x=6.57;x<8.82;x+=.31)c(_e(x,-1.3,1.38),x,.19,.24,.81);n=et(724199201);const l=_e(11.84,-1.65,1.31);Ct(a,_e(11.82,-1.54,.684),l,.14,.109,9);for(let x=0;x<19;x++){const b=x*2.4,w=.63+.15*n(),g=.95-.032*x;let S=l;for(let P=1;P<=20;P++){const k=P/20,M=l.clone().add(Ts(b,w*k,g*k-.38*k*k));if(Ct(r,S,M,.009,.007,3),P>=3)for(const v of[-1,1])h(M,b+v*1.12,.176*Math.sin(k*2.99),.011,.088,.045,.24);S=M}}n=et(1164211280);for(const x of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])c(_e(x,-1.53,.68),x,(x<14?1.51:.91)+.39*n(),.35,x<13?.81:.91);n=et(3090);for(const x of[12.03,12.57,13.07,13.62,14.07])c(_e(x,-1.43,.68),x,1.39+n()*.38,.29);n=et(1925033327);const m=_e(13.43,2.26,2.57);i(_e(13.75,2.33,0),m,[_e(13.04,2.37,3.15),_e(13.79,2.13,2.96),_e(13.39,1.76,3.34)]);const p=at({key:"W1-garden",translucency:!0,surface:`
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
}`});p.side=I0;const d=new Qe(s.build(),p);d.name="W1-garden",d.castShadow=d.receiveShadow=!0,t.add(d);for(const[x,b,w]of[["W1-bark",r,e.bark],["W1-palmBark",a,e.palmBark]]){const g=new Qe(b.build(),w);g.name=x,g.castShadow=g.receiveShadow=!0,t.add(g)}return t.userData.dispose=()=>{t.removeFromParent();for(const x of t.children)x instanceof Qe&&x.geometry.dispose();p.dispose()},t}const Bs=Et(l0(0,0),[22.77,45.73]),Do=(e,o=0)=>$(Bs,e,-o);function no(e,o){const[t,n]=st(Bs,e,o);return[t,-n]}const ro=e=>.85-.04*Ms((e-2)/42,0,1),Z0=[1.35,2.8],Jo=Z0[0]-.38,Hs=e=>{const o=Ms((1.56-e)/.56,0,1);return Z0[0]-(Z0[0]-Jo)*o*o},s1=(e,o)=>zt(e)-.39*Ms((o-1)/4.3,0,1);function gi(e,o){const[t,n]=no(e,o);if(!(t<-2||t>53||n<-2.4||n>10.5)){if(t>44){const[s,r]=ia(e,o);if(s>=Hs(r)&&s<=Z0[1]&&r>=1&&r<=5.3)return s1(s,r);if(s<=0&&Math.abs(r)<=1)return ro(t)}if(n<=1.85||L0(e,o)[0]<=2&&t<2)return ro(t)}}function wi(e,o){const[t,n]=no(e,o);if(t<-1.45||t>53||n<-1.83||n>10.5)return!1;if(t<47.75&&n<1.72)return!0;if(t<2){const[a,h]=L0(e,o);return a<2.35&&Math.abs(h)<.77}if(t<44)return!1;const[s,r]=ia(e,o);return s<=.05&&Math.abs(r)<.76||s>Hs(r)+.2&&s<Z0[1]-.2&&r>.65&&r<5.05}const H0=.5,xo=R0.steps.end+.65;function xi(e,o){const t=[],n=([R,se],re)=>[R,re,se],s=(R,se,re)=>n($(e,R,se),re),r=(R,se,re)=>n($(o,R,se),re),a=R0.steps.width/2,h=R0.steps.risers[0],u=R0.steps.end,c=Uo.planter.ring,i=n(c[5],0),f=n(c[4],0),l=n(c[3],0),m=s(h,-a,0),p=s(u,-a,H0),d=s(xo,-a,H0),x=s(xo,a,H0),b=r(ut.end,ut.across[1],H0),w=r(ut.end,1.05,H0),g=[-139.4,H0,99.8],S=[-141.1,0,99.8],P=s(xo+1.6,-a,0),k=(R,se,re,Z)=>t.push([R,se,re],[R,re,Z]);k(m,p,g,i),t.push([i,g,f],[f,g,l]),t.push([l,g,w]),k(p,d,S,g),t.push([d,P,S],[S,w,g]);const M=n(N0(Nt,-1),zt(Nt)),v=34.18,A=n(N0(v,-1),zt(v)),T=n(N0(v,-1.45),0);t.push([S,M,w],[S,T,M],[M,T,A]),k(l,w,b,r(.62,ut.across[1],0));const L=s(u,a,H0),V=s(xo,1.6,0);k(p,L,x,d),k(d,x,s(xo+1.6,a,0),P),k(L,x,V,s(h,a,0)),t.push([x,V,s(xo+1.6,a,0)]);const W=t.map(([R,se,re])=>{const Z=se[0]-R[0],G=se[2]-R[2],F=re[0]-R[0],K=re[2]-R[2],J=Z*K-G*F,Ee=se[1]-R[1],qe=re[1]-R[1],Xe=(G*qe-Ee*K)/J,pt=(Ee*F-Z*qe)/J,Pt=Math.hypot(Xe,1,pt),Tt=[Xe/Pt,1/Pt,pt/Pt];return{a:R,b:se,c:re,dx:Z,dz:G,ex:F,ez:K,det:J,normal:Tt}});return{height(R,se){if(!(R<-146||R>-135||se<87||se>102))for(const{a:re,b:Z,c:G,dx:F,dz:K,ex:J,ez:Ee,det:qe}of W){const Xe=((R-re[0])*Ee-(se-re[2])*J)/qe,pt=((se-re[2])*F-(R-re[0])*K)/qe;if(Xe>=-1e-8&&pt>=-1e-8&&Xe+pt<=1+1e-8)return(1-Xe-pt)*re[1]+Xe*Z[1]+pt*G[1]}},draw(R){for(const{a:se,b:re,c:Z,det:G,normal:F}of W){const K=J=>R.vertex(J,F,J[0],J[2]);R.tri(K(se),K(G<0?re:Z),K(G<0?Z:re))}}}}const xa=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],bi=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],yi=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],Mi=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],a1=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],Si=bi;function An(e){const[o,t,n,s]=hr(e);return(r,a,h=0)=>{if(r<o-h||r>n+h||a<t-h||a>s+h)return!1;if(O0(r,a,e))return!0;if(h>0){for(let u=0,c=e.length-1;u<e.length;c=u++)if(Zn(r,a,...e[c],...e[u])<h)return!0}return!1}}function n1(e){const o=e.water,t=oa.area(o.map(([s,r])=>new Ut(s,r)));if(!Number.isFinite(t)||!t||o.some(([s,r],a)=>{const[h,u]=o[(a+1)%o.length],[c,i]=o[(a+2)%o.length];return h===s&&u===r||c===s&&i===r}))throw Error("Invalid water outline: "+e.id);const n=t<0?[...o].reverse():o;return{...e,water:n,wet:An(n),apron:An(e.deck)}}const ca=n1({id:"north",centre:[-176.66,20.09],water:Si,deck:yi,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),la=n1({id:"middle",centre:[-128.57,91.95],water:Mi,deck:a1,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),ki=ca.wet,zi=la.wet;function La(e,o){return ca.apron(e,o)||la.apron(e,o)}function r1(e){function o(n,s){e.beginPath();for(const[r,a]of n)e.lineTo(r,a);e.closePath(),e.fillStyle=s,e.fill()}function t(n,s){e.strokeStyle=s,e.lineWidth=n,e.stroke()}return{draw:o,edge:t}}function Pi(e,{deck:o,water:t}){e.save();const{draw:n,edge:s}=r1(e);n(o,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),n(t,"#ffff00"),s(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let r=0;r<8;r++)s(.72+r*.03,"#00000e");e.restore()}let ba;const i1=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function c1(){if(ba)return ba;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const t=1024/24,{draw:n,edge:s}=r1(o);for(const[a,h,u,c]of[[0,-189,8,ca],[1024,-141,80,la]]){if(o.save(),o.beginPath(),o.rect(a,0,1024,1024),o.clip(),o.setTransform(t,0,0,t,a-h*t,-u*t),o.lineJoin="round",!a){const i=hn.surfaces.find(f=>f.id==="north-pool-lawn");n(i.outline,"#004000");for(const f of hn.surfaces)if(f.finish==="crazy-paving"){f.outline&&n(f.outline,"#400000");for(const l of f.lines??[]){o.beginPath();for(const[m,p]of l)o.lineTo(m,p);s(f.width,"#400000")}}}Pi(o,c),o.restore()}const r=new sa(e);return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=ws,ba=r,r}const[ya,En]=t0.gateway.points,hs=Et(t0.lane.from,[t0.lane.to[0]-t0.lane.from[0],t0.lane.to[1]-t0.lane.from[1]]),vs=Et(ya,[En[0]-ya[0],En[1]-ya[1]]),l1=-st(vs,hs.ox,hs.oz)[1]/(vs.cx*hs.ax+vs.cz*hs.az),Bt=Et($(hs,l1,0),[vs.cx,vs.cz]),Vt=Et(v0.foot,[v0.toward[0]-v0.foot[0],v0.toward[1]-v0.foot[1]]),it=.6,i0=v0.end,uo=v0.risers,{foot:Ma,toward:Tn}=R0.steps,ks=Et(Ma,[Tn[0]-Ma[0],Tn[1]-Ma[1]]),A0=Et(gs.axis.origin,gs.axis.along),nn={id:"elena-south",name:"Calle Elena (south)",pts:[gs.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},y0=Et(ut.foot,[ut.toward[0]-ut.foot[0],ut.toward[1]-ut.foot[1]]),h1=xi(ks,y0),rn=15.8,Zo=[-154.45,99.4],Os=$(y0,rn,0),qt=Et(Zo,[Os[0]-Zo[0],Os[1]-Zo[1]]),m0=Math.hypot(Os[0]-Zo[0],Os[1]-Zo[1]),f1={id:"eva-west",name:"Calle Eva",pts:[nn.pts[3],ut.foot,$(y0,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},u1={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],Zo],hw:.85,front:2.3,walk:[0,99],kind:2},E0=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[t0.lane.from,t0.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},nn,u1,f1],ye=Et(e0.frame.origin,e0.frame.along),d0=e0.frame.length,Re=e0.frame.halfWidth,be=e0.level.rise,X0=be+2.65,F0=.087,bs=.94,qo=.94,Qo=e0.doors.map(e=>{const o=Math.max(e.along,e0.level.rampLength+qo+.26+e.width/2),t=e.width/2+.26+qo/2;return{...e,along:o,bays:[o-t,o+t]}});function ja(e,o,t=0){return Math.abs(o)<=Re+bs-t&&Qo.some(n=>n.side*o>0&&n.bays.some(s=>Math.abs(s-e)<qo/2-t))}const Ds=ns.points.map(([e,o])=>st(ye,e,o)),Rt={a0:d0,a1:(Ds[0][0]+Ds[1][0])/2,hw:Math.abs(Ds[0][1]-Ds[1][1])/2},Ai={a0:-1.6},Xt={a0:Rt.a1,a1:Rt.a1+5,hw:1.7,path:.95},Lt=Et([-170.75,68.45],[.3,.954]),P0=1.15,r0=7.4,St=1.45,D0=it+2.85,Fa=[-176.66,20.09],Na=[-128.57,91.95],Ei=-.16,Ze={x0:-185,x1:-168.3,z0:10.6,z1:29.4},n0=[{id:"walk-apron",f:ye,a0:Ai.a0,a1:.02,c0:-Re,c1:Re,kind:1,y:0},{id:"walkway",f:ye,a0:0,a1:d0,c0:-Re,c1:Re,kind:2,y:be},{id:"walk-court",f:ye,a0:Rt.a0,a1:Rt.a1,c0:-Rt.hw,c1:Rt.hw,kind:2,y:be},{id:"miguel",f:Lt,a0:0,a1:r0,c0:-St,c1:St,kind:2,y:it},{id:"junction",f:Et([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:ye,a0:Xt.a0,a1:Xt.a1-.5,c0:-.95,c1:Xt.path,kind:1,y:be},{id:"miguel-return",f:qt,a0:-.25,a1:m0,c0:-1.27,c1:1.27,kind:2,y:it}];function Ti(e,o){if(e<0)return 0;const{rampAcross:t,rampLength:n,risers:s}=e0.level;return o>t[0]?Math.min(1,e/n)*be:be*s.filter(r=>e>=r).length/s.length}function Di(e,o){return e<0?0:e>=ut.end?.5+(it-.5)*Math.min(1,(e-ut.end)/(rn-ut.end)):o>=ut.across[0]&&o<=ut.across[1]?.5*ut.risers.filter(t=>e>=t).length/ut.risers.length:.5*e/ut.end}function d1(e,o){const t=xr(e,o);if(t!==void 0)return t;const n=mr(e,o);if(n!==void 0)return n;const s=kr(e,o);if(s!==void 0)return s;const r=gi(e,o);if(r!==void 0)return r;const[a,h]=st(ye,e,o);if(a>=0&&a<=d0&&Math.abs(h)<=Re)return Ti(a,h);if(ja(a,h))return be+F0;if(a>d0&&a<=Rt.a1&&Math.abs(h)<=Rt.hw||a>Rt.a1&&a<=Xt.a1+.3&&Math.abs(h)<=Xt.hw+.3)return be;const[u,c]=st(ks,e,o);if(u>=0&&u<=R0.steps.end&&Math.abs(c)<=R0.steps.width/2)return H0*R0.steps.risers.filter(g=>u>=g).length/R0.steps.count;const i=h1.height(e,o);if(i!==void 0)return i;const[f,l]=st(Vt,e,o);if(f>0&&Math.abs(l)<2.2)return f>=i0?it:l>=v0.across[0]?it*uo.filter(g=>f>=g).length/uo.length:it*f/i0;const[m,p]=st(y0,e,o);if(m>=0&&m<rn+1.1&&Math.abs(p)<1.1)return Di(m,p);const[d,x]=st(qt,e,o);if(d>-.5&&d<=m0&&Math.abs(x)<1.4)return it;const[b,w]=st(Lt,e,o);return b>-1&&b<r0+1&&Math.abs(w)<2||po(u1,e,o).d<2?it:0}function po(e,o,t){let n={d:1/0,s:0,side:0},s=0;for(let r=0;r+1<e.pts.length;r++){const a=e.pts[r],h=e.pts[r+1],u=h[0]-a[0],c=h[1]-a[1],i=Math.hypot(u,c);let f=((o-a[0])*u+(t-a[1])*c)/(i*i);f=Math.max(0,Math.min(1,f));const l=a[0]+u*f,m=a[1]+c*f,p=Math.hypot(o-l,t-m);p<n.d&&(n={d:p,s:s+f*i,side:Math.sign(u*(t-a[1])-c*(o-a[0]))}),s+=i}return n}function u0(e,o,t,n=0){const[s,r]=st(e.f,o,t);return s>=e.a0-n&&s<=e.a1+n&&r>=e.c0-n&&r<=e.c1+n}function At(e,o,t,n,s){return[$(e,o,n),$(e,t,n),$(e,t,s),$(e,o,s)]}function Ci(e,o){const t=[];for(let n=0;n+1<e.pts.length;n++){const s=e.pts[n],r=e.pts[n+1],a=r[0]-s[0],h=r[1]-s[1],u=Math.hypot(a,h),c=a/u,i=h/u,f=-i*o,l=c*o,m=.02;if(t.push([[s[0]-c*m+f,s[1]-i*m+l],[r[0]+c*m+f,r[1]+i*m+l],[r[0]+c*m-f,r[1]+i*m-l],[s[0]-c*m-f,s[1]-i*m-l]]),n>0){const p=[];for(let d=0;d<16;d++){const x=d/16*Math.PI*2;p.push([s[0]+Math.cos(x)*o,s[1]+Math.sin(x)*o])}t.push(p)}}return t}function T0(e,o,t,n){const s=o.map(([r,a,h])=>[r,n??a-t,h]);if(s.some((r,a)=>!(r[1]<o[a][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(s[3],s[2],s[1],s[0]);for(let r=0;r<4;r++){const a=(r+1)%4;e.quad(s[r],s[a],o[a],o[r])}}function Ys(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const t=o.length-1;for(let f=1;f<=t;f++){const l=o[f-1],m=o[f];for(let p=0;p<4;p++){const d=(p+1)%4;e.quad(l[p],l[d],m[d],m[p])}}const[n,s,r,a]=o[0];e.quad(a,r,s,n);const[h,u,c,i]=o[t];e.quad(h,u,c,i)}function Dn(e,o){Ys(e,o.map(({left:t,right:n,base:s,top:r})=>{if(!(r>s)||t[0]===n[0]&&t[1]===n[1])throw Error("Wall needs positive height and width");return[[t[0],s,t[1]],[t[0],r,t[1]],[n[0],r,n[1]],[n[0],s,n[1]]]}))}function Va(e,o,t,n,s,r=[]){if(!(n>t))throw Error("Wall needs positive thickness");const a=[s,...r].map((f,l)=>{const m=f[0],p=f.at(-1);p&&m[0]===p[0]&&m[1]===p[1]&&(f=f.slice(0,-1));const d=Vs(f);if(!d)throw Error("Empty wall contour");return d>0==(l===0)?f:[...f].reverse()}),h=([f,l],m)=>{const[p,d]=$(o,f,m);return[p,l,d]},u=a.map(f=>f.map(([l,m])=>new Ut(l,m))),c=oa.triangulateShape(u[0],u.slice(1)),i=a.flat();for(const f of[-1,1]){const l=e.vertexCount,m=[o.cx*f,0,o.cz*f];for(const p of i)e.vertex(h(p,f<0?t:n),m,...p);for(const[p,d,x]of c)f>0?e.tri(l+p,l+d,l+x):e.tri(l+p,l+x,l+d)}for(const f of a)f.forEach((l,m)=>{const p=f[(m+1)%f.length];e.quad(h(l,t),h(p,t),h(p,n),h(l,n))})}const Gi=()=>at({key:"eva-mat",surface:`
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
}`}),Ii=()=>at({key:"eva-cover",surface:`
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
}`});function p1(e,o,t){const n=et(2708),s=e(at({key:"eva-leaf",params:{side:I0},translucency:!0,surface:`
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
}`})),r=e(o.bark),a=new U(0,1,0),h=v=>v.toArray();function u(v,A,T,L=T*.65){L=Math.max(L,.0035);const V=A.clone().sub(v).normalize(),W=V.clone().cross(Math.abs(V.y)>.96?new U(1,0,0):a).normalize(),R=V.clone().cross(W),se=T>.036?8:3;let re=v.clone().addScaledVector(W,T),Z=A.clone().addScaledVector(W,L);for(let G=1;G<=se;G++){const F=Math.PI*2*G/se,K=W.clone().multiplyScalar(Math.cos(F)).addScaledVector(R,Math.sin(F)),J=v.clone().addScaledVector(K,T),Ee=A.clone().addScaledVector(K,L);r.quad(h(re),h(J),h(Ee),h(Z)),T>.024&&(r.quad(h(v),h(J),h(J),h(re)),r.quad(h(A),h(Z),h(Z),h(Ee))),re=J,Z=Ee}}function c(v,A,T,L,V,W=0,R=n,se=1){if(T<.001)return;const re=Math.cos(A),Z=Math.sin(A),G=v.clone().add(new U(re*T,L,Z*T*se)),F=v.clone().lerp(G,.49);F.y+=T*.21,s.seed=W+R();for(const K of[-1,1]){const J=F.clone().add(new U(Z*V*K,-V*.38,-re*V*K*se)),Ee=v.clone().lerp(G,.81).add(new U(Z*V*K*.66,T*.08,-re*V*K*se*.66));s.quadUV(h(v),h(J),h(Ee),h(G),[.5,0],[.5+K*.5,.48],[.5+K*.33,.81],[.5,1])}}function i(v,A,T,L=0,V=1){const W=n()*6;for(let R=0;R<T;R++){const se=A*(.51+.6*n());c(v,W+R*2.4,se,se*(n()*1.9-.96),se*(L?.43:.24),L,n,V)}}function f(v,A,T,L,V=0){const W=r.idx.length,R=s.idx.length;for(let se=0;se<L*(.55+t*.45);se++){const re=se*2.4,Z=T*Math.sqrt(n()),G=v.clone().add(new U(Math.cos(re)*Z,A*(.5+n()*.51),Math.sin(re)*Z));u(v,G,.009,.003);for(let F=1;F<=3;F++)i(v.clone().lerp(G,F/3),.089+T*.13,6);V&&n()<.23&&i(G,.048,7,V)}v.x>Jo-T-.12&&v.x<Z0[1]+T+.12&&v.z>1&&(r.idx.length=W,s.idx.length=R)}for(const[v,A]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let T=v;T<A;T+=.14)f(new U(T,zt(T)+.05,1.31),.35+n()*.059,.137,9);for(let T=v+.51;T<A;T+=1.26+n()*.75)f(new U(T,zt(T)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[v,A]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let T=v;T<A;T+=.26)f(new U(T,v>32?.66:zt(v)+.26,v>32?-2.067:-1.26),.46+n()*.36,.17,14,n()<.5?2:1);function l(v,A,T,L,V){const W=v.clone().add(new U(Math.cos(A)*T,T*(.31+n()),Math.sin(A)*T));if(v.x<22?(L===3&&(W.y+=.76*T),W.z=Math.max(-1.24,Math.min(W.y<2.98?-.99:.72,W.z))):W.z=Math.max(-3.19,Math.min(-2.28,W.z)),V>.035){const R=v.clone().lerp(W,.43);R.y-=.09*T,R.x+=.11*T*Math.sin(A),u(v,R,V,V*.83),u(R,W,V*.83,V*.64)}else u(v,W,V,V*.64);if(L)for(let R=0;R<3;R++)l(W,A+R*2.1+n(),T*.66,L-1,V*.56);else{const R=v.x<22?.315:.263;for(let se=0;se<4;se++)i(v.clone().lerp(W,.25*(se+1)),R,9)}}const m=new U(31.47,.82,-3.05),p=e(o.pot);for(let v=0;v<20;v++){const A=(T,L,V)=>[m.x+Math.cos(T*Math.PI/10)*L,V,m.z+Math.sin(T*Math.PI/10)*L];p.quad(A(v,.18,.82),A(v,.265,1.24),A(v+1,.265,1.24),A(v+1,.18,.82)),p.quad(A(v,.27,1.19),A(v,.27,1.26),A(v+1,.27,1.26),A(v+1,.27,1.19)),e(o.soil).quad(A(v,0,1.24),A(v+1,.27,1.24),A(v+1,.27,1.24),A(v,.27,1.24))}const d=new U(31.31,2.14,-2.91);u(m,d,.042);for(let v=0;v<8;v++)l(d,v*2.4,.23+.03*v,1,.018);f(new U(31.47,1.21,-3.05),.32,.21,14);const x=new U(17.34,.87,-1.31),b=new U(17.04,2.73,-1.03),w=new U(17.37,1.63,-1.26),g=[[x,.135],[x.clone().lerp(w,.68),.111],[w,.11],[w.clone().lerp(b,.22),.099],[b,.078]];for(let v=0;v<12;v++){let A=function(T,L){const[V,W]=g[T],R=L*Math.PI/6;return h(V.clone().add(new U(Math.cos(R)*W,0,Math.sin(R)*W)))};for(let T=1;T<g.length;T++)r.quad(A(T-1,v),A(T,v),A(T,v+1),A(T-1,v+1));r.quad(h(b),A(4,v+1),A(4,v+1),A(4,v))}for(const v of[-1,1]){const A=w.clone().lerp(b,v<0?.39:.68),T=A.clone().add(new U(v*.24,.32,.055)),L=T.clone().add(new U(v*.46,.43,.19));u(A,T,.069,.054),u(T,L,.057,.039),l(L,v<0?2.7:.31,.58,2,.039)}for(let v=0;v<12;v++)l(b,v*2.4,.32+n()*.2,2,.028);for(let v=0;v<6;v++)l(b,v*1.04,.73+n()*.36,3,.081);for(let v=0;v<5;v++){const A=new U(8.97+n()*.77,.83,-2.98+n()*.5),T=A.clone().add(new U(n()*.48-.24,1.1+n(),n()*.54-.27));u(A,T,.094,.063);for(let L=0;L<9;L++){const V=.5+v*.82+L*Math.PI+.24*n(),W=T.clone().add(new U(Math.cos(V)*n()*.83,.32+n()*.76,Math.sin(V)*n()*.87));u(T,W,.03,.015);const R=.29+n()*.73,se=.53+n()*.91,re=.213+n()*.14;s.seed=.18+n()*.77;const Z=Math.cos(V),G=Math.sin(V);for(const F of[-1,1]){let K=W,J=W.clone().add(new U(G*.005*F,0,-Z*.005*F));for(let Ee=1;Ee<=9;Ee++){const qe=Ee/9,Xe=re*Math.pow(Math.sin(Math.PI*qe),.56),pt=.24*Math.sin(qe*Math.PI),Pt=W.clone().add(new U(Z*R*qe,se*qe+pt,G*R*qe)),Tt=Pt.clone().add(new U(G*Xe*F,-Xe*(.35+.27*Math.sin(qe*11+v)),-Z*Xe*F)),xt=(Ee-1)/9;if(Ee===1||Ee===9||(L+3*v+Ee*2+F)%13!==0)s.quadUV(h(K),h(Pt),h(Tt),h(J),[.5,xt],[.5,qe],[.5+.5*F,qe],[.5+.5*F,xt]);else{const mt=J.clone().lerp(Tt,.8);s.quadUV(h(K),h(Pt),h(mt),h(J),[.5,xt],[.5,qe],[.5+.5*F,qe],[.5+.5*F,xt])}K=Pt,J=Tt}}}}const S=et(2706);function P(v){let A=v;const T=3+Math.floor(S()*5);for(let L=0;L<T;L++){const V=A.clone().add(new U(S()*.13-.065,-.108,-.027));u(A,V,.008,.006);for(let W=0;W<6;W++){const R=.086+S()*.105;c(V,W*2.4+L,R,R*(S()-.72),R*.32,0,S)}A=V}}function k(v,A,T,L,V=1){const W=(se,re,Z,G=0)=>i(se,re,Z,G,V),R=v.clone().lerp(A,.68);v.x>33&&R.set(34.25,2.98,-2.12),R.x-=.16,u(v,R,.032),u(R,A,.024);for(let se=0;se<6;se++){const re=.28+.12*se,Z=v.clone().lerp(R,re),G=se%2?1:-1,F=Z.clone().add(new U((.09+n()*.21)*G,.21+n()*.19,(v.z>0?-.06:.06)*V));for(let K=1;K<=3;K++){const J=Z.clone().lerp(F,K/4),Ee=J.clone().add(new U(G*(.06+.17*n()),n()*.29-.095,(v.z>0?-1:1)*.085*V));u(J,Ee,.005,.002),W(Ee,.165,6),L&&se>2&&n()<.42&&W(Ee,.065,6,L)}u(Z,F,.009),W(F,.177,9),W(Z,.126,6)}for(const se of[-1,1]){let re=A;for(let Z=1;Z<=12;Z++){const G=A.clone().addScaledVector(T,Z*se/12);G.y+=.13*Math.sin(Z*.75)+.16*Math.sin(Z*.49+v.x)-.095*n(),u(re,G,.014),G.z>3&&G.x>7.45&&G.x<14.2&&Z%2===0&&P(G);for(let F=0;F<6;F++){const K=G.clone().add(new U(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*V));u(G,K,.004),W(K,.194,8),W(G.clone().lerp(K,.49),.154,5),L&&n()<.71&&W(K,.099,9,L)}re=G}}}for(const[v,A,T]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])k(new U(v,zt(v),A),new U(v,zt(v)+2.06,A-.04),new U(v===16.63?1.34:v===22?1.02:1.81,0,0),T);k(new U(27.6,.94,.94),new U(27.6,2.78,.935),new U(.78,0,0),1,.165),k(new U(28.87,.86,-1.22),new U(28.68,3.68,-1.19),new U(1.49,0,0),1),k(new U(33.73,.66,-2.05),new U(34.33,3.38,-.89),new U(0,0,1.32),1),k(new U(11.27,.77,-5.43),new U(11.24,2.67,-4.58),new U(0,0,1.68),1),k(new U(24.05,.63,1.69),new U(24.09,2.74,2.16),new U(0,0,.94),1);for(let v=32.2;v<34.1;v+=.13){const A=new U(v,.68,-2.03);for(let T=0;T<13;T++)c(A,T*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let v=16.58;v<20.63;v+=.3){const A=new U(v,zt(16.3)+.295,-1.13);for(let T=0;T<9;T++)c(A,T*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const v of[18.52,20.86]){const A=new U(v,.65,4.1);u(A,A.clone().addScaledVector(a,2.54),.048);for(let T=0;T<10;T++)f(A.clone().addScaledVector(a,.236*T),.36,T>7?.12:.23,13)}const M=new U(17.86,3.17,3.82);u(new U(18,.65,3.82),M,.103,.082);for(let v=0;v<14;v++){const A=v*2.4,T=Math.cos(A),L=Math.sin(A);let V=M;for(let W=1;W<=17;W++){const R=W/17,se=M.clone().add(new U(T*R*1.43,2.37*R-(1.1+v*.128)*R*R,L*R*1.43));u(V,se,.013*(1-R*.8));for(const re of[-1,1])c(se,A+re*1.24,.38*Math.sin(Math.PI*R)+.04,-.215*R,.032);V=se}}for(const v of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])f(new U(v,zt(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const v of[5.81,7.19,18.76,20.64])for(let A=0;A<5;A++)f(new U(v,zt(v)+.05,1.47+A*.125),.25+n()*.13,.092,7)}const qi=`
  if (elena) {
    float radius = length(vec2(lp.x - 8.25, abs(lp.y) - 1.0));
    float shade = 0.7 * (1.0 - smoothstep(0.18,0.55,radius));
    shade += 0.43 * smoothstep(8.4,9.8,lp.x) * smoothstep(0.32,0.93,abs(lp.y));
    // IMG_2537. The low step admits more light than a full-height wall.
    // The contact term in common.ts already shadows this narrow strip.
    float landing = elenaHall ? smoothstep(1.51,1.68,lp.x)*(1.-smoothstep(5.22,5.39,lp.x)) : 0.;
    shade += mix(.24,.065,landing)*smoothstep(1.42,1.65,abs(lp.y));
    if (elenaHall) {
      // Tight contact cores under the two large pots and four beds.
      vec2 pair = lp.y < 0.0 ? vec2(9.55,11.15) : vec2(10.08,11.55);
      vec2 d = abs(pair - lp.x);
      float small = length(max(vec2(min(d.x,d.y),abs(abs(lp.y)-.93))-vec2(.339,.198),vec2(0.)));
      shade += 0.23 * (1.0 - smoothstep(0.135,0.24,radius));
      shade += 0.25 * (1.0 - smoothstep(0.0,0.09,small));
      shade += mix(.25,.075,landing)*smoothstep(1.57,1.65,abs(lp.y));
      shade = min(0.94,shade);
    }
    c *= 1.0 - shade;
    glaze *= 1.0 - shade;
    if (glaze > 0.0) {
      vec3 ray = reflect(normalize(wp - cameraPosition), vec3(0,1,0));
      vec2 axis = uCoverA[0].zw;
      float da = dot(ray.xz,axis);
      float dc = dot(ray.xz,vec2(-axis.y,axis.x));
      // A ray beyond its portal contributes nothing. Negative travel
      // can otherwise collapse the blur radius to zero in the court.
      float dist = max(0.0, da > 0.0 ? 8.8 - lp.x : lp.x) / max(0.01, abs(da));
      float off = lp.y + dc * dist;
      float blur = 0.4 + rough * dist;
      float light = exp(-off*off/(blur*blur)) * (1.0 - smoothstep(1.8,3.0+blur,ray.y*dist));
      vec3 reflection = vec3(0.78,0.89,1.02) * light;
      if (elenaHall) {
        // Narrow sky between the shrubs. A softer, warm band comes from
        // the sunlit plaster flanking it. The wear field breaks up both.
        float width = 0.31 + min(rough,0.42) * 0.26 * dist;
        // The pale arch cuts off the blue core above the springing line.
        // Across the opening the cooler sky gives way to sunlit stucco.
        float lateral = off / width;
        float sky = exp(-lateral*lateral) * (1.0 - smoothstep(1.88,2.85+width,ray.y*dist));
        float sun = 1.0 - 0.55 * uSkyWarm;
        vec3 skyTint = mix(vec3(0.61,0.83,1.16),vec3(1.0,0.84,0.61),uSkyWarm);
        vec3 tint = mix(skyTint,vec3(1.04,0.9,0.67),smoothstep(-0.38,0.76,lateral));
        float intensity = da > 0.0 ? 10.8 : 3.0;
        reflection = sun * (vec3(1.0,0.84,0.64) * light * 0.42 + tint * sky * intensity);
      }
      s.emissive += reflection * glaze * smoothstep(0.0,0.75,abs(da)) * smoothstep(0.0,1.0,dist);
    }
  }
`,[Ri,Cs]=Xo,_i=`
  vec2 offsetMP=wp.xz-vec2(${we(ao.ox)},${we(ao.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${we(ao.ax)},${we(ao.az)})),
               dot(offsetMP,vec2(${we(ao.cx)},${we(ao.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${we(Oo.paving.along[0])} && mp.x<${we(Xo[0].a)} &&
       mp.y>=${we(Oo.paving.across[0])} && mp.y<=${we(Oo.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${Xo.map(({a:e,b:o,l:t,r:n,t:s,s:r})=>`
    if(mp.x>=${we(e)} && mp.x<${we(o)}) bounds=mix(vec2(${we(t)},${we(s)}),vec2(${we(n)},${we(r)}),(mp.x-${we(e)})/${we(o-e)});`).join("")}
    bool apron=mp.x>=${we(ga.along[0])} && mp.x<${we(ga.along[1])} && mp.y<${we(ga.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${we(Ra.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${we(Cs.a)} && mp.x<${we(Cs.b)})
        right=mix(${we(Ri.s)},right,smoothstep(${we(Cs.a)},${we(Cs.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${we(Ra.columns)}*pitch/(right-bounds.x),mp.x-${we(Xo[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,Wi=new c0(ye.ox,ye.oz,ye.ax,ye.az),m1=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function Cn(e=new Ie(1,1,1),o="stucco"){return at({key:o,uniforms:{uTint:{value:e},uWalkF:{value:Wi},uStains:He.uStains},surface:m1+`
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
  // IMG_2197/2799. The solid wall opposite Elena has no sills. Its
  // repaired face spans ws 55.19–60.29. Feather onto both neighbours
  // while leaving the backing building and reverse face untouched.
  float southBed = vert * (1. - smoothstep(.02,.08,abs(wo-1.90)))
    * smoothstep(53.9,55.,ws) * (1. - smoothstep(60.4,61.18,ws))
    * (1. - smoothstep(1.85,1.97,wp.y));
  foot *= 1. - .68*southBed;
  tide *= 1. - .72*southBed;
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
  // Provisional short rain traces under the 1.85 m coping. World
  // coordinates keep the runoff continuous across the mesh joints.
  if (southBed > 0.) {
    float streak = vnoise2(vec2(ws * 6., 3.));
    float rain = .32 * smoothstep(.4,.85,streak)
      * (1. - smoothstep(0.,.18 + .36*streak,1.85-wp.y));
    drip = mix(drip,rain,southBed);
  }
  // IMG_2197/2799. Behind the planted wall two recessed faces have
  // separate sills. Use their mesh centres and slopes in the west frame.
  if (ws>54.4 && ws<61.35 && yf>1.85 && yf<3.65 && dot(wn.xz,vec2(westDir.y,-westDir.x))>.98) {
    bool nearBay=wo<5.65;
    float dx=ws-(nearBay ? 55.796 : 60.131);
    float plane=nearBay ? 5.4042-.0063*dx : 5.9044+.0151*dx;
    float backing=(1.-smoothstep(.01,.04,abs(wo-plane)))
      * smoothstep(54.4,55.1,ws)*(1.-smoothstep(60.65,61.35,ws))
      * smoothstep(1.85,2.1,yf)*(1.-smoothstep(3.51,3.65,yf));
    // Provisional faint runoff under the 1 m ledges only, strongest
    // near their ends. Keep the blank plaster between openings clear.
    float below=3.44-wp.y;
    float edge=1.-smoothstep(.01,.095,abs(abs(dx)-.44));
    float trace=.10*edge*smoothstep(0.,.025,below)
      * (1.-smoothstep(.025,.12+.28*mid,below))*(1.-stain);
    drip=mix(drip,trace,backing);
  }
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
}`})}function Li(){const{risers:e,stepAcross:o}=e0.level;return at({key:"painted",surface:m1+`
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

  // IMG_2459. Provisional wear on the three white lips and riser faces.
  // Unfold the 40 mm lip at its arris so a chip wraps over the corner.
  vec2 axis = vec2(${we(ye.ax)},${we(ye.az)});
  vec2 rel = wp.xz - vec2(${we(ye.ox)},${we(ye.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  float pitch = ${we(e[1]-e[0])};
  float rise = ${we(be/e.length)};
  float indexStep = floor((along - ${we(e[0])}) / pitch + .5);
  float lip = along - (${we(e[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${we(e.length)}
      && across > ${we(o[0])} && across < ${we(o[1])}
      && drop >= -.001 && drop <= rise + .004
      && ((abs(lip) < .001 && abs(dot(wn.xz,axis)) > .99)
        || (abs(drop) < .001 && wn.y > .99 && lip >= 0. && lip <= .041))) {
    vec2 p = vec2(across + indexStep * 4.3, lip - drop);
    float grain = vnoise2(p * 205.);
    float scrape = fbm2(p * vec2(18.,82.));
    float stain = fbm2(p * vec2(5.,15.));
    float edge = 1. - smoothstep(.002,.019,abs(p.y));
    float chip = smoothstep(.70,.80,.68*scrape + .32*grain + .13*edge) * detail;
    float rub = smoothstep(.51,.74,.64*stain + .36*scrape);
    s.albedo = mix(c,vec3(.35,.30,.25),rub*.66);
    s.albedo = mix(s.albedo,vec3(.21,.17,.13),chip*.87);
    s.height += (.0011*(grain-.5) + .0014*(scrape-.5))*detail - .002*chip;
    s.rough = .78 + .12*chip - .09*edge;
  }
  return s;
}`})}const v1=`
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
      col = mix(vec3(.34,.097,.043),vec3(.51,.166,.077),seed);
      col *= .78 + .44 * wear + .16 * grain;
      // A worn bevel catches daylight on the side facing the nearer
      // opening. Keep the opposite lip in shade and fade at distance.
      float end = smoothstep(3.4,5.5,p.x);
      float facing = abs(f.x) > abs(f.y) ? f.x * (2.*end-1.) : 0.;
      float bevel = lip * resolved(.029) * (.62 + .76*wear);
      col = mix(col,vec3(.81,.53,.31),bevel * (.29 + .47*facing));
    }
  }
  h = (smoothstep(0.0,0.005,joint) * 0.0014 + wear * 0.00065) * resolved(0.014);
  rough = mix(0.19 + 0.14 * wear + 0.05 * seed,0.86,grout);
  glaze = (1.0 - grout) * (0.42 + 0.32 * wear);
  if (hall) {
    // The clay is polished unevenly. Keep the grout dry and leave
    // subtle changes in the reflected arch across each tile joint.
    float polish = smoothstep(.16,.84,.65 * wear + .35 * seed);
    glaze *= mix(.67,1.22,polish) * smoothstep(.0005,.005,joint);
    rough *= mix(1.13,.84,polish * (1.0-grout));
  }
  // IMG_2537 and 2203: fine pale joints remain readable across
  // the hall. Filter their coverage separately from the glaze mask.
  if (hall) {
    float seam = 1.-smoothstep(.0015-aa,.0027+aa,joint);
    vec3 lime = vec3(.81,.70,.55) * (.82+.32*wear);
    return mix(col,lime,seam * resolved(.029));
  }
  return mix(col,vec3(0.38,0.31,0.24),grout * resolved(0.018));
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
  // Stagger the stone centres off the tile axes. A small warp in
  // stone space breaks up long rows without distorting the six arcs.
  const float pitch = .017;
  const mat2 turn = mat2(.96,.28,-.28,.96);
  vec2 q = turn * m / pitch;
  q += .39 * sin(q.yx * .67 + q * .18);
  vec2 cell = floor(q);
  vec2 id = cell;
  vec2 delta = vec2(0.);
  float nearest = 4.;
  for (int y=-1; y<=1; ++y) for (int x=-1; x<=1; ++x) {
    vec2 candidate = cell + vec2(float(x),float(y));
    vec2 d = q - candidate - .15 - .7 * hash22(candidate);
    float d2 = dot(d,d);
    if (d2 < nearest) { nearest = d2; id = candidate; delta = d; }
  }
  // Keep the larger motif visible even when the individual stones
  // fall below a pixel along the receding floor.
  float detail = 1.0 - smoothstep(.009,.036,g_fw);
  delta = delta * turn;
  vec2 centre = m - pitch * delta * detail;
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
  float d = length(uv * mix(vec2(1.82,4.45),vec2(2.47,3.06),seed.x)) + .27*(seed.y-.5);
  float aa = clamp(g_fw * 1.35 / pitch,.09,.92);
  float stone = 1.0 - smoothstep(.95-aa,.95+aa,d);
  // Keep the cream perimeter in the individual stones as well as
  // the distant filtered motif. Use a slightly fuller edge course.
  float band = min(line,abs(min(margin.x,margin.y)-.033));
  float pale = 1.0-smoothstep(.005,.017 + .25*g_fw,band);
  stone = mix(stone,1.-smoothstep(1.12-aa,1.12+aa,d),pale);
  vec3 rock = mix(vec3(.021,.018,.016),vec3(.22,.185,.155),seed.y);
  vec3 cream = vec3(.99,.88,.65);
  rock = mix(rock,cream,pale);
  // Rounded dark river stones pick up the bright portal on their
  // polished tops. Keep those glints off the sand-coloured mortar.
  float crown = max(1.-d*d,0.);
  rock += vec3(.41,.43,.45) * pow(crown,7.) * (.3+.7*seed.x);
  rough = mix(.87,.44,stone * crown * detail);
  h = .002 * crown * detail;
  vec3 mortar = vec3(.60,.52,.39) * (.88+.24*seed.x);
  // Filter the petal arcs separately from the 17 mm stone spacing.
  // From the west return the whole mat is only about 20 pixels deep.
  float blur = clamp(g_fw*.45,.006,.047);
  float motif = 1.-smoothstep(.005,.021+blur,band);
  vec3 filtered = mix(vec3(.38,.313,.223),cream,.92*motif*resolved(.36));
  // Preserve groups of related stone tones as the individual pebbles
  // fall below one pixel. Fade each band before it starts shimmering.
  float grouping = (vnoise2(m*13.)-.5)*(1.-smoothstep(.034,.08,g_fw));
  grouping += (vnoise2(m*6.)-.5)*(1.-smoothstep(.075,.16,g_fw));
  filtered *= 1.+.32*grouping;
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
`;function ji(e){return at({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:c1()}},surface:v1+Jn+dr+`
uniform vec4 uLaneA[${Wt.segments}]; uniform vec4 uLaneB[${Wt.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${Wt.rectangles}]; uniform vec4 uRectB[${Wt.rectangles}]; uniform vec4 uRectC[${Wt.rectangles}];
uniform vec4 uMatA[${Wt.mats}];
${i1}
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
  // Freeze Elena station coordinates before the other lanes choose their grids.
  vec2 northGrid = grid;
  // Capture the two directional footprints before selecting a lane.
  vec2 northPixel = max(fwidth(northGrid),vec2(.003));
  float clayEdge = 10.0;
  float apronEdge = 10.0;
  float best = 9.0;
  for (int i = 0; i < ${Wt.segments}; i++) {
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
  for (int i = 0; i < ${Wt.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${we(ye.ox)},${we(ye.oz)})) < 0.01;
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
  // Take derivatives before the paving material branches.
  vec2 drainPixel=clamp(fwidth(verge),vec2(.0005),vec2(.45));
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
    kind=eva.x<${we(vt.ramp.end)} && eva.y>=${we(vt.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${we(vt.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${we(p0.miguelInset)};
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
    float pitch = upperEva ? ${we(vt.ramp.pitch)} : 0.42;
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
    // IMG_2967 and 2800. Pale, worn mortar at the planter crossing.
    // Retain the existing clay grid and the separate aggregate border.
    vec2 corner = northGrid-vec2(length(uElenaGrid.zw-uElenaGrid.xy),0.);
    float approach = 1.-smoothstep(.55,.86,abs(corner.x));
    float throat = (1.-smoothstep(.52,.80,abs(corner.y)))
      *smoothstep(-2.95,-1.82,corner.x)*(1.-smoothstep(.45,.88,corner.x));
    float cornerFinish = max(approach,throat)*smoothstep(-3.6,-1.5,corner.y)
      *(1.-smoothstep(4.8,7.25,corner.y));
    if (cornerFinish>0. && wp.y<.05 && !branch && !west && !upperEva) {
      Tile slab=tileLattice(tileP,vec2(pitch),0.);
      // Estimate a 17 mm joint. Integrate each stripe over its own
      // pixel width so the transverse courses fade without thickening.
      float fleck=(vnoise2(p*33.)-.5)*resolved(.036);
      float halfJoint=.0085+.003*fleck;
      vec2 dist=min(slab.uv,1.-slab.uv)*pitch;
      vec2 cover=clamp(min(vec2(2.*halfJoint),.5*northPixel+halfJoint-dist)/northPixel,0.,1.);
      cover=mix(cover,vec2(2.*halfJoint/pitch),smoothstep(.25*pitch,.65*pitch,northPixel));
      float joint=1.-(1.-cover.x)*(1.-cover.y);
      float wear=(vnoise2(p*8.5)-.5)*resolved(.14);
      vec3 mortar=vec3(.51,.454,.386)*(.98+.24*wear+.28*fleck);
      vec3 fired=c*(1.+.19*wear)+vec3(.018,.019,.016)*smoothstep(-.16,.33,wear);
      c=mix(c,mix(fired,mortar,joint),cornerFinish);
      rough=mix(rough,.94,joint*cornerFinish);
      h-=.0008*joint*cornerFinish*resolved(.027);
    }
    // IMG_2974, looking north from H6. Retain three full 420 mm courses
    // across the existing grid. The irregular pale joints and staining
    // are provisional, with a worn band along the middle and east rows.
    float laneFinish=(1.-smoothstep(.78,1.6,abs(northGrid.y)))
        *smoothstep(9.5,10.6,northGrid.x)*(1.-smoothstep(25.2,27.1,northGrid.x));
    if (!west && !upperEva && !branch && laneFinish>0. && wp.y<.05) {
      Tile slab=tileLattice(tileP,vec2(pitch),0.);
      float seed=hash21(slab.id+19.57);
      vec2 face=slab.local+seed*25.;
      float tooth=(vnoise2(tileP*76.)-.5)*resolved(.025);
      float grain=(vnoise2(face*154.)-.5)*resolved(.014);
      float wear=fbm2(face*7.);
      float pitting=smoothstep(.29,.46,grain);
      float edge=slab.edge+.006*tooth+.004*(vnoise2(tileP*23.)-.5);
      float aa=max(.001,.54*g_fw);
      float mortar=(1.-smoothstep(.009-aa,.013+aa,edge))*resolved(.084);
      float rim=1.-smoothstep(.011,.024,edge);
      float splash=smoothstep(.46,.60,wear+.15*tooth+.27*grain);
      float damp=smoothstep(.17,.74,seed+.19*smoothstep(-.48,.12,-grid.y));
      float stain=damp*(.24+.76*splash)*(1.-.64*rim);
      vec3 fired=mix(vec3(.385,.174,.14),vec3(.54,.272,.194),hash21(slab.id+5.2));
      fired*=.78+.40*wear+.15*grain-.43*pitting;
      fired*=1.-.56*stain-.19*rim;
      vec3 joint=vec3(.61,.568,.493)*(.85+.28*wear+.42*tooth);
      c=mix(c,mix(fired,joint,mortar),laneFinish);
      rough=mix(rough,mix(.83-.19*stain,.98,mortar),laneFinish);
      float relief=.00076*grain-.0006*pitting-.0012*rim-.0024*mortar;
      h=mix(h,relief*resolved(.033),laneFinish);
    }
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
      bool ramp=w1.x<${we(p0.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${we(p0.aggregate)} : 0.115;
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
    // IMG_2540. Filter the existing 148 mm frame at grazing angles so
    // it survives a subpixel projection without widening onto the apron.
    vec2 halfSpan=vec2(.074,.9025);
    vec2 reach=.5*drainPixel-abs(verge+vec2(0.,.1525));
    vec2 cover=clamp(min(2.*halfSpan,reach+halfSpan)/drainPixel,0.,1.);
    float channel=cover.x*cover.y;
    if(channel>0.) {
      // Integrate slot length and both rim strips within the covered width.
      vec3 widths=vec3(.0525,.0585,.0685);
      vec3 fraction=clamp(min(2.*widths,reach.x+widths)/drainPixel.x,0.,cover.x)/cover.x;
      float rib=abs(fract(verge.y/.031)-.5);
      float bars=1.-smoothstep(.007,.017,drainPixel.y);
      float slot=fraction.x*mix(.57,1.-smoothstep(.23,.34,rib),bars);
      float rim=fraction.z-fraction.y;
      float seam=(1.-smoothstep(.001,.004,abs(fract(verge.y/.465)-.5)*.465))*bars;
      // Provisional dark, weathered iron. Keep the polished edges subdued.
      // IMG_2342 suggests brown oxidation on the resolved ribs.
      vec3 iron=mix(vec3(.098,.077,.064),vec3(.142,.085,.054),bars)*(.73+.45*grit+.48*rim)*(1.-.94*slot)*(1.-.8*seam);
      float stud=length(vec2(abs(verge.x)-.061,mod(verge.y+.2325,.465)-.2325));
      iron+=vec3(.16,.135,.1)*(1.-smoothstep(.004,.008,stud))*resolved(.018);
      c=mix(c,iron,channel);
      rough=mix(rough,.74,channel);
      h=mix(h,-.001-.002*slot,channel);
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
  for (int i = 0; i < ${Wt.mats}; i++) {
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
  ${qi}
  ${_i}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function Fi(e="terracotta"){return at({key:e,surface:v1+`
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
}`})}function Ni(){return at({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function Vi(){return at({key:"roof",surface:`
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
}`})}function Gs(e=new Ie(.28,.14,.07),o="timber"){return at({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
  // Only the north-west Elena inset boards carry a negative height seed.
  // Vertical UVs start at the absolute base height. The channels between
  // boards catch less light than the surrounding stile and rail edges.
  if (vPSeed < 0.) {
    float bottom = ${we(be+F0)} + (-vPSeed > .85 ? .90 : .10);
    float localY = uv.y-bottom;
    float rail = min(localY,-vPSeed-localY);
    float joint = min(uv.x,.106-uv.x);
    float shade = 1.-smoothstep(.004,.030,rail);
    float bevel = 1.-smoothstep(.001,.009,joint);
    s.albedo *= .83;
    s.ao = (1.-.55*shade)*(1.-.37*bevel);
  }
  s.rough = 0.48 + 0.2 * grain - .16*door;
  s.height = rings * 0.0004 + grain * 0.0008;
  s.clear = 0.35 * (1.0 - bleach);
  s.ccRough = 0.3;
  return s;
}`})}function Ua(e,o){return at({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function Ui(){return at({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function $i(){const e=at({key:"awning",surface:`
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
}`});return e.side=I0,e}function Sa(e="leaves",o=.55){const t=at({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
  ${e==="fronds"?`
  // IMG_2800 / 2967. The fan pleats overlap at the petiole. Keep
  // their centres deep green and transmit more light at the open tips.
  vec2 fanAxis = normalize(vec2(19.67,33.76));
  vec2 fanPos = wp.xz-vec2(-164.75,18.93);
  float station = dot(fanPos,fanAxis);
  float side = dot(fanPos,vec2(-fanAxis.y,fanAxis.x));
  float bed = smoothstep(32.,33.1,station)*(1.-smoothstep(38.65,39.15,station))
    *smoothstep(.34,.74,side)*(1.-smoothstep(2.35,2.8,side))
    *(1.-smoothstep(1.9,2.4,wp.y));
  float tip = smoothstep(.03,.91,uv.y);
  float folded = abs(dot(wn.xz,fanAxis));
  s.trans *= mix(1.,(.14+.51*tip)*(.63+.37*folded),bed);
  s.albedo *= mix(vec3(1.),mix(vec3(.51,.68,.72),vec3(.86,.98,.91),tip),bed);`:""}
  s.height = vein * 0.0004;
  return s;
}`});return t.side=I0,t}function Xs(e=new Ie(.2,.15,.11),o="bark"){return at({key:o,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function Bi(){return at({key:"pot",surface:`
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
}`})}function Ks(e=null,o=new Ie(.78,.78,.74),t="ceramic"){return at({key:t,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function Hi(){return at({key:"coping",surface:`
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
}`})}function Oi(){return at({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function Yi(){return at({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function Xi(){return at({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function Ki({centre:e,depths:o,steps:t}){return at({key:"water",uniforms:{uBasin:{value:new c0(...e,...o)},uFlight:{value:t?new c0(...t.start,...t.forward):new c0},uBend:{value:new U(...(t==null?void 0:t.bend)??[0,0],t!=null&&t.bend?2:t?1:0)}},physical:!0,surface:`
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
}`})}function Zi(){return at({key:"pooltile",physical:!0,surface:`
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
}`})}function Gn(e=6){return at({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function Ji(){const e=at({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=I0,e}function Wo(e,o){return at({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function Qi(){return at({key:"coir",surface:`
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

  // IMG_2537 faces north through the western pair of recesses.
  // Approximate the contrasting woven motifs on the existing insets.
  vec2 rel = wp.xz - vec2(${we(ye.ox)},${we(ye.oz)});
  vec2 axis = vec2(${we(ye.ax)},${we(ye.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${we(Qo.find(e=>e.side>0).bays[1])}
                          : ${we(Qo.find(e=>e.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${we(Re+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${we(be+F0+.019)}) < .002
      && max(abs(matP.x),abs(matP.y)) < .30) {
    vec3 dye = vec3(.22,.027,.021);
    if (across > 0.) {
      // IMG_2537 crop: broken loops and angular marks on alternating
      // diagonals. Suggest the large printed strokes, not fine text.
      vec2 diagonal = vec2(matP.x+matP.y,matP.x-matP.y)*.7071;
      float row = floor(diagonal.y/.147+.5);
      vec2 mark = mod(diagonal+vec2(.064+.056*row,.0735),vec2(.128,.147)) - vec2(.064,.0735);
      float roundMark = abs(length(mark*vec2(1.19,.87))-.041);
      vec2 a = abs(mark);
      float bars = min(abs(a.x-.038),a.y);
      float angular = max(bars,max(a.x-.042,a.y-.051));
      float comb = max(min(abs(mark.x+.036),min(a.y,abs(a.y-.048))),max(a.x-.038,a.y-.05));
      float indexMark = mod(floor(diagonal.x/.128+.5+.4375*row)+row,3.);
      float stroke = indexMark<1. ? roundMark : (indexMark<2. ? angular : comb);
      // aa is the full longest pixel footprint. The half-width
      // keeps a dark printed core at the shallow angle across the hall.
      float ink = 1.-smoothstep(.014-.5*aa,.020+.5*aa,stroke);
      float worn = clamp(.054+.37*fray+.23*trod-.16*f,.005,.58);
      vec3 weave = mix(vec3(.63,.342,.142),vec3(.009,.006,.005),ink*(1.-worn));
      c = weave * (.64 + .74*f + .36*n);
    } else {
      float seal = length(matP + vec2(0.,.13))-.063;
      float stem = max(abs(matP.x)-.009,matP.y+.13);
      c = mix(c,dye*(.67+f),1.-smoothstep(-aa,aa,min(seal,stem)));
    }
  }
  // IMG_2197/2799. Provisional contact shade where the trained pair
  // intersects the soil at y=.138. Keep it off vertical kerbs and mats.
  if (wn.y > .9 && abs(wp.y-.138)<.002) {
    float stemA = 1.-smoothstep(.066,.174,distance(q,vec2(-143.58727,53.67084)));
    float stemB = 1.-smoothstep(.044,.145,distance(q,vec2(-143.42179,53.60127)));
    s.ao *= 1.-.25*max(stemA,stemB);
  }
  s.albedo = c;
  s.rough = 0.98;
  s.height = f * 0.004 * (1.0 - 0.6 * trod) - fray * 0.003;
  return s;
}`})}function ec(){return at({key:"soilmound",surface:`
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
}`})}function tc(e,o,t){const n=e.painted,s=e.ironBlack,r=e.timberDark;t(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),t(s,33.15,33.4,.193,.21,1.76,1.8),t(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),t(e.brass,33.24,33.29,.193,.21,1.615,1.65),Ys(o(n),Array.from({length:25},(i,f)=>{const l=-5.22+f*.052,m=2.98-.4*(l+4.6)**2;return[[11.72,2.69,l],[11.72,m,l],[11.36,m,l],[11.36,2.69,l]]}));for(let i=0;i<12;i++){const f=-5.074+i*.079;t(r,11.51,11.55,f,f+.075,.805,2.73)}t(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const i of[-5.66,-3.39]){t(n,11.65,11.78,i-.63,i+.63,4,5.92),t(r,11.63,11.66,i-.5,i+.5,4.1,5.72);for(let f=0;f<24;f++)t(r,11.592,11.633,i-.48,i+.48,4.11+f*.066,4.161+f*.066);t(n,11.55,11.79,i-.66,i+.66,5.73,5.85)}function a(i,f,l,m,p,d,x){const b=i-l/2,w=i+l/2,g=(k,M,v,A,T,L,V)=>t(k,M,v,f+(d>0?A:-T),f+(d>0?T:-A),m+L,m+V),S=x==="gate";S||g(e.glass,b,w,0,.035,0,p);for(const k of[b-.06,w])g(n,k,k+.06,-.012,S?.11:.122,-.04,p+.065);if(g(n,b-.09,w+.09,0,.11,p,p+.085),g(e.terracotta,b-.08,w+.08,0,.14,-.04,0),x==="grille"){for(let k=b;k<=w;k+=.106)g(s,k,k+.016,.118,.134,0,p);for(const k of[0,.19,p*.53,p-.18,p-.025])g(s,b,w,.104,.126,k,k+.024);for(const k of[b,w-.032])g(s,k,k+.032,.035,.14,0,p);g(r,i-.024,i+.024,.034,.06,0,p);return}const P=Math.ceil(l/.088);for(let k=0;k<P;k++){const M=b+k*l/P;g(k%5===1?e.timberBench:r,M,M+l/P-.003,.034,.063,.01,p)}for(const k of[b,i-.024,w-.048])g(r,k,k+.048,.06,.081,0,p);if(S){for(const k of[.01,p-.13])g(r,b,w,.064,.085,k,k+.112);g(e.brass,w-.14,w-.084,.064,.108,.89,1.04),g(e.steel,w-.22,w-.085,.106,.135,.96,.985)}else for(let k=.07;k<p-.06;k+=.06)g(r,b+.04,w-.04,.061,.09,k,k+.039)}a(12.43,-1.96,.89,.78,2.1,1,"gate"),a(6.5,3.58,.94,.77,1.92,-1,"gate"),a(19.7,4.54,1.54,.65,2,-1,"gate"),a(25.515,1.14,1,.57,2.1,-1,"gate"),a(29.245,1.92,1.05,.87,2.09,-1,"gate"),a(32.49,.61,.83,.57,2.1,-1,"gate");for(const[i,f,l]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])a(i,f,l,1.58,1.55,1,"grille");for(const[i,f,l]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])a(i,f,l,4.19,1.56,1,"shutter");for(const[i,f]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])a(i,f,1.38,4.05,1.63,-1,"shutter");for(const[i,f,l]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])t(n,i,f,l-.22,l+.108,6.18,6.36),t(n,i,f,l-.16,l+.045,6.36,6.47);t(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const i of[11.87,12.91])t(r,i,i+.078,-1.8,-1.38,2.89,2.99);t(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),t(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const i of[29.55,31.97]){const f=i<31;t(n,f?i-.03:32,f?29.68:32.18,-1.9,-1.635,.32,1.15),t(n,f?i:32,f?29.68:i+.17,-1.86,-1.67,1.15,3.2),t(n,i-.03,i+.2,-1.9,-1.64,1.57,1.606)}Ys(o(n),Array.from({length:43},(i,f)=>{const l=Math.cos(Math.PI*(1-f/42)),m=30.845+1.155*l,p=3.12-.63*(1-Math.sqrt(1-l*l));return[[m,p,-2.08],[m,3.15,-2.08],[m,3.15,-1.765],[m,p,-1.765]]})),t(e.soil,27.25,27.94,.875,1.035,.82,.961),t(n,27.19,28,.832,.875,.42,.998);for(const i of[27.19,27.94])t(n,i,i+.06,.875,1.035,.42,.998);for(const[i,f]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])t(n,i,f,.947,1.08,.41,.91),t(n,i,f,.932,1.08,.91,.938);t(n,31.41,31.91,-3.501,-3.48,1.04,1.42),t(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),t(s,31.95,32.02,-1.88,-1.21,2.95,3.006),t(s,31.85,32.09,-1.46,-1.2,2.86,2.95),t(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),t(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const i of[31.86,32.056])for(const f of[-1.44,-1.226])t(s,i,i+.02,f,f+.02,2.58,2.89);const h=Ua(new Ie(.19,.082,.054),"eva-oxide");h.name="oxidised-iron";const u=Ii();u.name="cast-lid";const c=o(u);for(let i=0;i<48;i++){let f=function(p,d){const x=29.99+Math.cos(p)*.192;return[x,zt(x)+d,-.63+Math.sin(p)*.192]};const l=i*Math.PI/24,m=(i+1)*Math.PI/24;for(const p of[1,-1]){const d=p>0?.004:-.01,x=[0,p,0],b=c.vertex([29.99,zt(29.99)+d,-.63],x,0,0),w=g=>c.vertex(f(g,d),x,.192*Math.cos(g),.192*Math.sin(g));c.tri(b,w(p>0?m:l),w(p>0?l:m))}c.quad(f(l,-.01),f(l,.004),f(m,.004),f(m,-.01))}for(const[i,f,l]of[[0,9.79,-1.06],[0,Jo,1.06],[Z0[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let m=i;m<f;m+=.54){const p=Math.min(f,m+.54);t(n,m,p,l-.06,l+.06,.21,zt(m)+.114),t(n,m,p,l-.049,l+.049,zt(m)+.112,zt(m)+.124)}for(const i of[.45,26.08]){const f=zt(i);for(let l=0;l<57;l++)t(h,i-.055,i+.055,-1+l*.035,-.982+l*.035,f-.004,f+.007);for(const l of[i-.066,i+.055])t(h,l,l+.011,-1,1,f-.008,f+.008)}for(const[i,f,l]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const m=zt(i)+(i<4?.075:.007);t(h,i-l/2,i+l/2,f-l*.42,f+l*.42,m-.03,m),t(h,i-l*.46,i+l*.46,f-l*.38,f+l*.38,m,m+.004);for(let p=-5;p<=5;p++){const d=i+p*l*.075;t(h,d-.004,d+.004,f-l*.34,f+l*.34,m+.004,m+.006)}}for(const[i,f]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const l=zt(i),m=i===1.8?2.83:.61;if(t(e.ironGreen,i-.065,i+.065,f-.065,f+.065,l,l+m),t(e.lanternPane,i-.11,i+.11,f-.11,f+.11,l+m-.16,l+m+.042),t(s,i-.133,i+.133,f-.133,f+.133,l+m+.04,l+m+.086),m>1){for(let p=0;p<9;p++){const d=.18-.017*p;t(s,i-d,i+d,f-d,f+d,l+m+.086+p*.02,l+m+.106+p*.02)}t(e.steel,i-.16,i+.16,f-.02,f+.086,l+2.28,l+2.39)}}}const g1=()=>at({key:"eva-pressed-clay",surface:ur+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${we(vt.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${we(vt.face.porch)};
  bool tread=face==${we(vt.face.tread)};
  float approach=smoothstep(${we(vt.blendStart)},${we(vt.end)},uv.x);
  float pitch=(porch||tread)?${we(vt.porch.pitch)}:${we(vt.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${we(vt.porch.halfJoint)}:mix(${we(vt.clay.halfJoint)},${we(vt.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${we(vt.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),w1=()=>at({key:"eva-lime",surface:`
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
}`}),x1=()=>at({key:"eva-earth",surface:`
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
}`});function oc(e,o=1,t=!0){const n=new S0;n.name="W2",n.position.set(Ht.ox,0,Ht.oz),n.rotation.y=Math.atan2(-Ht.az,Ht.ax);const s=g1(),r=w1(),a=x1(),h=new Map;function u(M){return h.has(M)||h.set(M,new Ke),h.get(M)}function c(M,v,A,T,L,V,W){u(M).box(v,V,T,A,W,L)}function i(M,v,A,T,L,V=0,W=!1){const R=[v,...cs.filter(re=>re>v&&re<A),A];function se(re,Z){return[re,zt(re)+V,Z+(W?w0(re):0)]}for(let re=1;re<R.length;re++){const Z=R[re-1],G=R[re];u(M).quadUV(se(Z,T),se(Z,L),se(G,L),se(G,T),[Z,T],[Z,L],[G,L],[G,T])}}let f=0;for(const M of vt.drains)i(s,f,M-vt.drainHalfWidth,-1,1),i(e.ironBlack,M-vt.drainHalfWidth,M+vt.drainHalfWidth,-1,1),f=M+vt.drainHalfWidth;i(s,f,Nt,-1,1,0,!0);const l=M=>{const[v,A]=st(Ht,...$(y0,vt.ramp.end,-M));return[v,.5,A]};u(s).quadUV([Nt,zt(Nt),w0(Nt)-1],[Nt,zt(Nt),w0(Nt)+1],l(1.05),l(-1.05),[Nt,-1],[Nt,1],[Nt+vt.gate-vt.ramp.end,1.05],[Nt+vt.gate-vt.ramp.end,-1.05]),i(e.lawn,0,9.9,-6,-1,.07);for(const[M,v,A]of[[0,Jo,3.6],[Z0[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])i(a,M,v,1,A,.06);for(const[M,v,A]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){i(s,M,v,1,A);for(const T of[M-.11,v])c(r,T,T+.11,1.1,A,.25,zt(T)+.115)}i(s,20.78,23.61,-1.5,-1),i(s,11.45,16.3,-1.82,-1),i(s,9.9,11.45,-5.15,-1),c(r,9.79,9.9,-6,-1,.26,zt(9.9)+.12),i(a,9.9,11.45,-6,-5.15,.06),c(r,9.9,11.45,-5.25,-5.15,.26,.918),i(s,24.24,29.5,1,1.24),c(r,24.32,28.55,1.21,3.24,.3,.67);function m(M,v,A,T,L=2){c(r,M,v,A,T,0,zt((M+v)/2)+L)}m(2.9,3.12,3.6,10.1);for(const M of[6.5,10.84,15.19])m(M,M+.19,3.71,10.4,1.86);m(2.9,6.025,3.49,3.71),m(6.975,15.19,3.49,3.71),m(15.19,15.41,3.6,4.72),m(15.19,18.9,4.51,4.73),m(20.5,24.25,4.51,4.73),c(e.timber,6.025,6.975,3.58,3.67,.73,2.69),c(e.timber,18.9,20.5,4.54,4.65,.6,2.68),m(11.66,11.86,-6.35,-1.801,5.7),m(11.45,11.69,-6.2,-5.075),m(11.45,11.69,-4.125,-1.78),c(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),m(11.69,11.92,-3.52,-1.8,5.68),m(12.94,16.3,-3.52,-1.8,5.68),c(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),c(r,11.92,12.94,-3.52,-1.8,2.91,6.45),c(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),m(16.3,20.78,-3.51,-1.5,5.65),m(23.61,29.54,-3.51,-1.49,5.72),c(r,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[M,v]of[[16.3,20.78],[23.61,29.54]]){c(e.painted,M,v,-1.5,-1,0,zt(M)+.29);const T=zt(M)+.29;c(a,M+.066,v-.066,-1.5+.01,-1.078,T,T+.022),c(r,M,v,-1.078,-.992,T,T+.067);for(const L of[M,v-.066])c(r,L,L+.066,-1.5,-1.078,T,T+.067)}m(29.54,29.68,-3.51,-1.8,5.77),m(32,34.2,-3.51,-2.27,5.77),c(r,29.68,32,-3.51,-1.8,3.13,6.31);function p(M,v,A,T,L,V,W=vt.face.tread){const R=u(e.terracotta),se=[[M,V,A],[M,V,T],[v,V,T],[v,V,A]],re=se.map(([G,,F])=>[G,L,F]);R.quad(re[3],re[2],re[1],re[0]);for(let G=0;G<4;G++){const F=(G+1)%4;R.quad(re[G],re[F],se[F],se[G])}const Z=u(s);Z.seed=W,Z.quadUV([M,V,A],[M,V,T],[v,V,T],[v,V,A],[M,A],[M,T],[v,T],[v,A]),Z.seed=vt.face.lane}p(29.68,32,-3.51,-1.8,.3,.82,vt.face.porch),c(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),c(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),p(29.68,30.82,-1.57,-1.235,.68,.696),p(29.68,30.82,-1.8,-1.56,.804,.82);const d=(M,v)=>[M,zt(M)+v,w0(M)-1],x=(M,v)=>[[30.82,v,-1.8],d(30.82,M),d(32,M),[32,v,-1.8]];T0(u(e.painted),x(0,.805),0,.32);const b=Gi();b.name="porch-mat",T0(u(b),x(.015,.82),.015);for(const[M,v,A]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const T=(V,W)=>[V,zt(V),W],L=V=>w0(V)-1;u(s).quadUV(T(M,A),T(M,L(M)),T(v,L(v)),T(v,A),[M,A-w0(M)],[M,-1],[v,-1],[v,A-w0(v)])}function w(M,v,A,T,L,V){const W=(R,se)=>[R,zt(R)+L,se];T0(u(V),[W(M,T),W(M,w0(M)-1-A),W(v,w0(v)-1-A),W(v,T)],0,.25)}const g=34.18,S=(M,v)=>[M,zt(M)+.19,v];w(32.08,g-.08,0,-2.27,.17,r),T0(u(a),[S(32.08,-2.27),S(32.08,w0(32.08)-1.081),S(g-.08,w0(g-.08)-1.081),S(g-.08,-2.27)],.02);for(const M of[32,g-.08])w(M,M+.08,0,-2.27,.24,r);const P=(M,v)=>[M,zt(M)+.24,w0(M)-1-v];T0(u(r),[P(32.08,.081),P(32.08,0),P(g-.08,0),P(g-.08,.081)],.07),w(g,Nt,0,-1.96,.17,r),m(34.18,Nt,-2.32,-1.91,2.27);const k=Nt-32.94;u(r).obox(32.94+k/2,.85,.985,-.1724,k*1.024,1,0,2.78),i(s,29.5,Nt,1,1.5,0,!0),m(24.24,25.01,1.04,1.23,2.08),m(26.02,28.65,1.04,1.23,2.08),m(24.24,24.44,1.23,3.43,2.08),m(24.24,28.65,3.14,3.43,5.68),c(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),Ys(u(e.painted),Array.from({length:31},(M,v)=>{const A=24.82+v*.047,T=2.91-.31*(A-25.5)**2;return[[A,2.66,.98],[A,T,.98],[A,T,1.32],[A,2.66,1.32]]}));for(const M of[24.9,26.02])c(r,M,M+.11,.986,1.31,.32,2.69);for(const[M,v]of[[24.24,24.9],[26.13,28.42]])c(r,M,v,1.006,1.262,2.61,2.716);c(r,24.207,24.47,1.262,3.19,2.61,2.716),m(29.84,32.04,.99,3.43,5.68),c(r,28.65,29.84,1.04,3.42,3.01,6.26),c(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),c(e.painted,28.65,29.84,.93,1.96,.45,.71),c(e.painted,28.65,29.84,1.22,1.96,.71,.87),c(r,28.42,28.65,1.04,3.43,.42,6.26),c(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),c(r,32.04,32.94,.46,3.42,2.7,6.26),c(e.terracotta,32.04,32.94,.43,.66,.4,.57),c(r,31.91,32.04,.46,1.02,.31,6.26),c(r,32.94,33.05,.44,1.03,.31,6.26),p(28.65,29.84,.918,1.23,.71,.725),p(28.65,29.84,1.216,1.96,.87,.885),tc(e,u,c),t&&p1(u,e,o);for(const[M,v]of h){const A=new Qe(v.build(),M);A.name=M===s?"W2-clay":M===r?"W2-lime":M===a?"W2-earth":"W2-"+(Object.keys(e).find(T=>e[T]===M)??(M.name||"leaves")),A.castShadow=A.receiveShadow=!0,n.add(A)}return n}function sc(e,o){const t=new S0;t.name="W2-planting",t.position.set(Ht.ox,0,Ht.oz),t.rotation.y=Math.atan2(-Ht.az,Ht.ax);const n=new Map;p1(a=>(n.has(a)||n.set(a,new Ke),n.get(a)),e,o);const s=new Set(Object.values(e)),r=Array.from(n,([a,h])=>{const u=new Qe(h.build(),a);return u.name="W2-"+(Object.keys(e).find(c=>e[c]===a)??"leaves"),u.castShadow=u.receiveShadow=!0,t.add(u),u});return n.clear(),t.userData.dispose=()=>{t.removeFromParent();for(const a of r)a.geometry.dispose(),s.has(a.material)||a.material.dispose()},t}function ka(e,o,t,n,s,r=s*.86){const[a,h]=$(o,t,n);return{id:e,x:a,z:h,angle:Math.atan2(o.az,o.ax),along:s,across:r}}const{along:Is,across:qs}=e0.pebbleMat,b1={id:"B0",lanes:E0,rectangles:n0,mats:[ka("walkway",ye,(Is[0]+Is[1])/2,(qs[0]+qs[1])/2,(Is[1]-Is[0])/2,(qs[1]-qs[0])/2),ka("inner",qt,4.85,0,.76),ka("miguel",Lt,4.9,0,.8)]};function za(e){return{value:new c0(e.ox,e.oz,e.ax,e.az)}}function ac(e){const o=Qr(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:za(y0),uSouth:za(A0),uGateway:za(Bt),uDeck:{value:new c0(Ze.x0,Ze.x1,Ze.z0,Ze.z1)}}}function Po(e,o){const t=e.map(s=>s[0]),n=e.map(s=>s[1]);return{x0:Math.min(...t)-o,x1:Math.max(...t)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function y1(e){return Po(e.flatMap(({x0:o,x1:t,z0:n,z1:s})=>[[o,n],[t,s]]),0)}const oo={cervantes:tn(0),west:l0(2,0),eva:N0(0),east:N0(Nt),south:Y0(0,0),alberto:l0(Bo,0)},Co=[{id:"B0",bounds:ls,joins:["cervantes","east","south","alberto"],surface:b1},{id:"E1",bounds:Po([oo.alberto,l0(ra,0)],6),joins:["alberto"]},{id:"W1",bounds:Po([oo.west,oo.cervantes,l0(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:Po([Do(-2,-2),Do(-2,10.5),Do(53,-2),Do(53,10.5),oo.west,oo.eva],3),joins:["west","eva"]},{id:"W2",bounds:Po([oo.eva,oo.east],4),joins:["eva","east"]},{id:"MP2",bounds:Po(Xo.flatMap(({a:e,b:o,l:t,r:n,t:s,s:r})=>[Y0(e,t),Y0(e,s),Y0(o,n),Y0(o,r)]),4),joins:["south"]}],fs=y1(Co.map(e=>e.bounds)),nc={x0:-245,x1:-75,z0:-35,z1:135},M1=y1([nc,Dr,Po([[fs.x0,fs.z0],[fs.x1,fs.z1]],12)]),rc=Co.flatMap(e=>e.surface?[e.surface]:[]);function ic(e,o,t){const n=[{id:"W1",build:()=>vi(o,t)},{id:"W2",build:()=>sc(o,t)}],s=new Set(Co.map(a=>a.id));if(s.size!==Co.length)throw Error("Duplicate section ID");for(const[a,[h,u]]of Object.entries(oo)){const c=Co.filter(i=>i.joins.includes(a));if(c.length!==2||c.some(({bounds:i})=>h<i.x0||h>i.x1||u<i.z0||u>i.z1))throw Error("Unpaired or uncovered join "+a)}const r=n.map(({id:a,build:h})=>{if(!s.delete(a))throw Error("Unknown or duplicate garden "+a);const u=Co.find(l=>l.id===a).bounds;let c;function i(){c==null||c.userData.dispose(),c=void 0}function f(l,m,p){const d=Math.hypot(Math.max(0,u.x0-l,l-u.x1),Math.max(0,u.z0-m,m-u.z1));if(!c&&d<=26)c=h(),e.add(c),c.updateWorldMatrix(!0,!0);else if(c&&d>(p?26:32))i();else return!1;return!0}return{update:f,release:i}});return{update(a,h,u=!1){let c=!1;for(const i of r)i.update(a,h,u)&&(c=!0);return c},dispose(){for(const a of r)a.release()}}}function cc(){const e=un.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
float getShadowOrig(`;un.shadowmap_pars_fragment=e.replace("float getShadow(",o)}function lc(e,o,t,n){const s=n??fs,r=n??M1,a=new U((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);e.target.position.copy(a),e.target.updateMatrixWorld();const h=a.clone().addScaledVector(o,200);e.position.copy(h),e.updateMatrixWorld();const u=e.shadow.camera;u.position.copy(h),u.lookAt(a),u.updateMatrixWorld(!0);const c=u.matrixWorldInverse.copy(u.matrixWorld).invert(),i=n?[n]:Co.map(A=>A.bounds);let f=1/0,l=-1/0,m=1/0,p=-1/0;const d=new U;for(const A of i)for(const T of[A.x0-3,A.x1+3])for(const L of[A.z0-3,A.z1+3])for(const V of[n?-4:-.5,8])d.set(T,V,L).applyMatrix4(c),f=Math.min(f,d.x),l=Math.max(l,d.x),m=Math.min(m,d.y),p=Math.max(p,d.y);let x=1/0,b=-1/0;for(const A of[r.x0,r.x1])for(const T of[r.z0,r.z1])for(const L of[n?-4:-1,14])d.set(A,L,T).applyMatrix4(c),x=Math.min(x,-d.z),b=Math.max(b,-d.z);u.left=f,u.right=l,u.bottom=m,u.top=p,u.near=Math.max(.5,x-5),u.far=b+5,u.updateProjectionMatrix();const w=l-f,g=p-m,S=t/Math.max(w,g),P=Math.min(t,Math.max(256,Math.ceil(w*S/64)*64)),k=Math.min(t,Math.max(256,Math.ceil(g*S/64)*64));e.shadow.mapSize.set(P,k),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const M=u.far-u.near,v=Math.max(w,g)/t;return e.shadow.bias=-.05/M,e.shadow.normalBias=v*2.6,e.shadow.radius=1,He.uPcss.value.set(M,v,2*Math.tan(.265*Math.PI/180),14),{range:M,texelM:v}}const In="villacana-pilot-settings-v2";class qn{constructor(o={}){he(this,"value");he(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem(In)??"{}")}catch{}this.value={...yn,...t,...o},this.value.quality in To||(this.value.quality=yn.quality)}set(o,t){if(this.value[o]!==t){this.value[o]=t;try{localStorage.setItem(In,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function hc(){const{scene:e}=await new I1().loadAsync(K1("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(co.x,co.soil-.012,co.z),e.rotation.y=co.turn*Math.PI/180,e.traverse(o=>{var s;if(!(o instanceof Qe))return;const t=o.material,n=t.name==="banana-leaf";o.material=at({key:t.name,params:{side:I0,map:t.map,alphaTest:t.alphaTest},translucency:n,alphaTest:t.alphaTest,uniforms:{uAtlas:{value:t.map},uGlow:{value:t.emissiveMap??t.map}},surface:`
uniform sampler2D uAtlas;
uniform sampler2D uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  vec4 texel=texture2D(uAtlas,uv);
  s.alpha=texel.a;
  s.emissive=texture2D(uGlow,uv).rgb*${(t.emissive.r*8).toFixed(3)};
  s.trans=${n?"0.6":"0.0"};
  s.rough=0.62;
  return s;
}`}),o.castShadow=o.receiveShadow=!0,(s=t.normalMap)==null||s.dispose(),o.material.addEventListener("dispose",()=>{var r;return(r=t.emissiveMap)==null?void 0:r.dispose()}),t.dispose()}),e}const us=29.04,Io=Et(t0.lane.to,[t0.lane.to[0]-t0.lane.from[0],t0.lane.to[1]-t0.lane.from[1]]),S1=.0101,q0=.742,fc=(e,o)=>$(Io,-e+S1*o,o);function uc(e,o){if(Math.abs(e-Io.ox)>2.1||Math.abs(o-Io.oz)>2.1)return!1;const[t,n]=st(Io,e,o),s=-t+S1*n;return Math.abs(n)>=1.43||Math.abs(s)>=1.43?!1:s<-.705||s>.705&&Math.abs(n)>.705}function dc(e){const o=(t,n,s,r)=>{const a=r.map(([h,u])=>fc(h,n*u));n<0&&a.reverse(),t.horizontal(a,s);for(let h=0;h<a.length;h++){const[u,c]=a[h],[i,f]=a[(h+1)%a.length];t.quad([u,-.012,c],[i,-.012,f],[i,s,f],[u,s,c])}};for(const t of[1,-1]){const n=t>0,s=n?5.91:1.67,r=n?7.34:1.81,a=q0,h=.886,u=h-.006;o(e.painted,t,n?.5:.208,[[a,a],[s,a],[s,h],[h,h],[h,r],[a,r]]),n?o(e.coir,t,.385,[[u,u],[s,u],[s,2.09],[1.93,2.09],[1.93,r],[u,r]]):o(e.coir,t,.138,[[u,u],[s,u],[s,r],[u,r]])}}function pc(e){const[,o,t]=E0.find(h=>h.id==="cervantes").pts,n=Et(o,[t[0]-o[0],t[1]-o[1]]),s=(h,u,c,i,f,l,m)=>{const[p,d,x,b]=At(n,u,c,-f,-i),w=([g,S],P)=>[g,P,S];h.quad(w(b,l),w(x,l),w(x,m),w(b,m)),h.quad(w(d,l),w(p,l),w(p,m),w(d,m)),h.horizontal([p,d,x,b],m)};s(e.stucco,.9,6,1.9,2.16,-.02,1.85),s(e.painted,.91,5.99,1.87,2.19,1.85,1.91),z0(e.painted,n,1.85,.91,5.99,-1.9,-1.87),z0(e.painted,n,1.85,.91,5.99,-2.19,-2.16),s(e.painted,.9,6,1.93,2.13,1.91,1.97),s(e.painted,1.8,5.1,.75,.87,0,.2);const[r,a]=$(n,3.45,-1.385);e.coir.obox(r,a,n.ax,n.az,4.55,1.045,-.01,.138)}function mc(e){const o=new Ke,t=(r,a,h,u,c,i)=>{const[f,l]=$(Io,-(r+a)/2,(h+u)/2);o.obox(f,l,Io.ax,Io.az,a-r,u-h,c,i)};o.seed=-1,t(.768,1.205,-q0,q0,-.006,.0015),o.seed=0,t(.9,1.06,-q0,q0,.0015,.003),o.seed=1,t(.9,.914,-q0,q0,.003,.006),t(1.046,1.06,-q0,q0,.003,.006);for(let r=0;r<=49;r++){const a=(r-24.5)*.03;t(.914,1.046,Math.max(-q0,a-.008),Math.min(q0,a+.008),.003,.006)}const n=at({key:"elena-corner-drain",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float grit = vnoise2(wp.xz*170.);
  if (vPSeed < -.5) {
    s.albedo = vec3(.39,.36,.32)*(.56+.81*grit);
    s.height = grit*.001;
  } else if (vPSeed < .5) {
    s.albedo = vec3(.016,.009,.007);
    s.ao = .34;
  } else {
    s.albedo = vec3(.31,.046,.052)*(.76+.42*grit);
    s.rough = .57+.17*grit;
    s.metal = .09;
  }
  return s;
}`}),s=new Qe(o.build(),n);s.name="elena-corner-drain",s.receiveShadow=!0,e.add(s)}function z0(e,o,t,n,s,r,a){e.horizontal(At(o,n,s,r,a),t,!1)}function vc(e){const{from:o,to:t}=t0.lane,n=Et(o,[t[0]-o[0],t[1]-o[1]]),s=(k,M,v,A,T,L,V)=>{const[W,R]=$(n,(M+v)/2,(A+T)/2);k.obox(W,R,n.ax,n.az,v-M,T-A,L,V)},r=(k,M,v,[A,T,L,V],[W,R,se,re])=>{s(k,A,T,L,V,M,v),A<W&&z0(k,n,M,A,W,L,V),R<T&&z0(k,n,M,R,T,L,V),L<se&&z0(k,n,M,W,R,L,se),re<V&&z0(k,n,M,W,R,re,V)};s(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),r(e.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:a,height:h,width:u}=t0.gardenWindow,c=-1.5-u/2,i=-1.5+u/2,f=a+h;s(e.timberDark,19.675,19.715,c,i,a,f);for(let k=0;k<24;k++){const M=a+k*h/24;s(e.timberDark,19.713,19.73,c+.025,i-.025,M,M+h/24-.007),k>0&&z0(e.timberDark,n,M,19.715,19.73,c+.025,i-.025)}s(e.painted,19.66,19.84,c-.045,i+.045,a-.075,a-.021),z0(e.painted,n,a-.075,19.68,19.84,c-.045,i+.045),r(e.terra,a-.021,a+.005,[19.66,19.855,c-.053,i+.053],[19.66,19.84,c-.045,i+.045]);for(let k=0;k<=6;k++){const M=c+.02+k*(u-.04)/6;s(e.ironG,19.782,19.802,M-.009,M+.009,a,f)}for(const k of[a+.05,f-.055]){s(e.ironG,19.798,19.822,c,i,k,k+.023);for(const M of[c+.02,i-.02])s(e.ironG,19.672,19.8,M-.012,M+.012,k,k+.023)}const l=$(n,18.55,1.16),m=$(n,19.55,.819),p=m[0]-l[0],d=m[1]-l[1],x=Math.hypot(p,d);e.painted.obox((l[0]+m[0])/2,(l[1]+m[1])/2,p/x,d/x,x,.119,0,.202),s(e.painted,19.985,20.099,.826,1.11,0,.201),s(e.painted,19.95,20.431,1.043,1.43,1.679,1.741),z0(e.painted,n,1.679,19.95,20.431,1.043,1.43),s(e.ironB,19.73,19.83,1.36,1.406,2.12,2.435),s(e.ironB,19.76,19.8,.947,1.377,2.364,2.395);const b=(k,M,v,A,T)=>s(k,19.78-M,19.78+M,.954-A,.954+A,v,T);b(e.ironB,.081,2.04,.081,2.066),b(e.ironB,.129,2.292,.129,2.316),b(e.ironB,.032,2.36,.032,2.431);const w=(k,M,v,A,T,L)=>{const V=(W,R,se,re=0)=>{const Z=W%4<2?1:-1,G=(W+1)%4<2?1:-1,[F,K]=$(n,19.78+Z*R-G*re,.954+G*R+Z*re);return[F,se,K]};for(let W=0;W<4;W++)if(k.quad(V(W,v,M),V(W+1,v,M),V(W+1,T,A),V(W,T,A)),L)for(const R of[W,W+1]){const se=R===W?L:-L,re=V(R,v+.002,M),Z=V(R,v+.002,M,se),G=V(R,T+.002,A,se),F=V(R,T+.002,A);se>0?e.ironB.quad(re,Z,G,F):e.ironB.quad(Z,re,F,G)}};w(e.ceramic,2.065,.072,2.294,.112,.012),w(e.ironB,2.315,.121,2.369,.03,0),e.coir.obox((l[0]+m[0])/2+.15*n.cx,(l[1]+m[1])/2+.15*n.cz,p/x,d/x,x,.18,0,.174),s(e.coir,19.51,19.994,.864,1.34,0,.175),s(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),r(e.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const g=us,S=(k,M,v,A,T,L,V)=>s(k,g+M,g+v,A,T,L,V);S(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),S(e.painted,-.565,.565,1.925,2.04,.34,1.82),S(e.painted,-.63,.63,1.57,2.02,.055,.37),z0(e.painted,n,.055,g-.63,g+.63,1.57,2.02),r(e.terra,.37,.405,[g-.657,g+.657,1.546,2.02],[g-.63,g+.63,1.57,2.02]),S(e.terra,-.475,.475,1.805,1.95,1.365,1.404),z0(e.terra,n,1.365,g-.475,g+.475,1.805,1.925),z0(e.stucco,n,1.81,g-.565,g+.565,2.04,2.415),r(e.painted,2.485,2.585,[g-.6,g+.6,1.79,2.41],[g-.565,g+.565,1.925,2.41]);for(const k of[.46,1.14,1.98,2.39]){S(e.ironG,-.557,.557,1.606,1.629,k,k+.018);for(const M of[-.548,.548])S(e.ironG,M-.01,M+.01,1.615,1.932,k,k+.018)}const P=(k,M,v)=>{const[A,T]=$(n,g+k,M);return[A,v,T]};for(let k=0;k<11;k++){const M=(k-5)*.109,v=k%2===1,A=(L,V)=>{const W=v?20:1,R=(se,re)=>{const Z=Math.PI*(4*se/W+re/2+.25);return P(M+.013*Math.cos(Z),1.608+.013*Math.sin(Z),L+(V-L)*se/W)};for(let se=0;se<W;se++)for(let re=0;re<4;re++)e.ironG.quad(R(se,re),R(se+1,re),R(se+1,re+1),R(se,re+1))};if(!v){A(.4,2.409);continue}A(.4,1.526),A(1.654,2.409);const T=(L,V,W)=>{const R=Math.PI*L/8;return P(M+(.045+V)*Math.cos(R),W,1.59+(.069+V)*Math.sin(R))};for(let L=0;L<16;L++){for(const V of[1.598,1.618]){const W=V===1.618?L:L+1,R=2*L+1-W;e.ironG.quad(T(W,.008,V),T(R,.008,V),T(R,-.008,V),T(W,-.008,V))}for(const V of[-.008,.008]){const W=V<0?L:L+1,R=2*L+1-W;e.ironG.quad(T(W,V,1.618),T(R,V,1.618),T(R,V,1.598),T(W,V,1.598))}}}dc(e),pc(e),s(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function gc(e,o){const t=new Ke,n=(a,h,u,c,i,f)=>{const[l,m]=$(o,us+a,(u+c)/2);t.obox(l,m,o.ax,o.az,h,c-u,i,f)};t.seed=-1,n(0,.88,1.896,1.95,1.4,2.425);for(const a of[-.22,.22]){t.seed=0;for(const h of[a-.194,a+.194])n(h,.044,1.853,1.904,1.403,2.43);for(const h of[1.403,1.889,2.377]){n(a,.35,1.852,1.905,h,h+.052);const u=us+a;h>1.404&&z0(t,o,h,u-.172,u+.172,1.852,1.896)}for(let h=0;h<22;h++){t.seed=1+h+(a>0?22:0);const u=1.456+.039*h+(h>=11?.052:0),c=(f,l,m)=>{const[p,d]=$(o,us+a+f*.174,1.852+l);return[p,u+m,d]},i=(f,l,m,p)=>t.quad(c(1,f,l),c(-1,f,l),c(-1,m,p),c(1,m,p));i(0,0,0,.007),i(0,.007,.003,.0115),i(.003,.0115,.048,.034),i(.048,.024,0,0)}}const s=at({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${us};
  float depth = dot(p,vec2(-lane.y,lane.x)) - 1.852;
  bool slat = vPSeed > .5;
  vec2 grainUV = slat ? vec2(u,wp.y+depth) : vec2(wp.y,u);
  float grain = fbm2(grainUV*vec2(3.,83.)+vPSeed*3.19);
  float edge = 1.-smoothstep(.001,.019,depth);
  float exposed = slat ? edge : .54;
  // Leave direct sunlight to the renderer. Limit returned lane light
  // in the blade throats and along the two edges touching each stile.
  float nearStile = smoothstep(.145,.174,abs(abs(u)-.22));
  s.ao = slat ? mix(.50,.76+.24*uBounce,exposed)*(1.-.32*nearStile) : (vPSeed<0. ? .50 : .98);
  float worn = exposed*(.43+.45*grain);
  s.albedo = mix(vec3(.10,.061,.040),vec3(.24,.20,.177),worn)*(.83+.38*grain);
  s.rough = .57+.16*grain;
  s.height = .00045*grain;
  return s;
}`}),r=new Qe(t.build(),s);r.name="elena-grille-shutter",r.castShadow=r.receiveShadow=!0,e.add(r)}function wc(e,o){const{from:t,to:n}=t0.lane,s=Et(t,[n[0]-t[0],n[1]-t[1]]);gc(e,s),mc(e);const r=(S,P,k)=>{const[M,v]=$(s,S,P);return new U(M,k,v)},a=et(2461),h=new Ke,u=[],c=[],i=new U(0,1,0),f=(S,P,k,M)=>{const v=P.clone().sub(S).normalize(),A=new U(-s.cx,0,-s.cz).cross(v).normalize(),T=v.clone().cross(A),L=(R,se,re)=>{const Z=re*Math.PI/3;return R.clone().addScaledVector(A,se*Math.cos(Z)).addScaledVector(T,se*Math.sin(Z)).toArray()},V=S.clone().addScaledVector(v,-k*.55),W=P.clone().addScaledVector(v,M*.55);for(let R=0;R<6;R++)h.quad(L(V,k,R),L(V,k,R+1),L(W,M,R+1),L(W,M,R))},l=(S,P)=>{f(S,P,.007,.002);for(let k=0;k<9;k++){const M=S.clone().lerp(P,.2+.1*k),v=k*2.4+a()*.5,A=new U(Math.cos(v),a()-.53,Math.sin(v)).normalize(),T=new fo().setFromUnitVectors(i,A);T.multiply(new fo().setFromAxisAngle(i,a()*Math.PI));const L=.061+.047*a();u.push(new M0().compose(M,T,new U(L,L,L))),c.push(new Ie(.066,.147,.031).multiplyScalar(.58+a()*.83))}},m=(S,P,k)=>{const M=new ys(S),v=6*(S.length-1),A=M.getPoints(v),T=new U(-s.cx,0,-s.cz),L=A.map((V,W)=>{const R=M.getTangent(W/v),se=T.clone().cross(R).normalize(),re=R.clone().cross(se),Z=So.lerp(P,k,W/v)*(1+.06*Math.cos(1.2*W));return Array.from({length:10},(G,F)=>{const K=F*Math.PI/5+.016*W,J=Z*(1+.09*Math.cos(3*K+.13*W));return V.clone().addScaledVector(se,J*Math.cos(K)).addScaledVector(re,J*Math.sin(K)).toArray()})});for(let V=1;V<L.length;V++){const W=L[V-1],R=L[V];for(let se=0;se<10;se++)h.quad(W[se],W[(se+1)%10],R[(se+1)%10],R[se])}return A},p=r(28.33,1.875,1.015),d=m([r(28.28,1.83,0),r(28.29,1.87,.48),r(28.31,1.89,.82),p,r(28.43,1.84,1.19),r(28.47,1.79,1.36),r(28.46,1.81,1.58),r(28.41,1.84,1.74),r(28.34,1.87,1.88)],.064,.026),x=[m([p,r(28.27,1.89,1.14),r(28.2,1.87,1.23),r(28.03,1.85,1.26),r(27.79,1.82,1.39)],.044,.019),m([d[24],r(28.49,1.77,1.24),r(28.53,1.73,1.37)],.022,.006),m([d[48],r(28.23,1.86,1.93),r(28.06,1.85,2.04),r(27.94,1.82,2.18),r(27.81,1.81,2.42)],.029,.012),m([d[43],r(28.43,1.78,1.96),r(28.39,1.76,2.11),r(28.32,1.79,2.32)],.019,.005),m([d[17],r(28.33,1.78,.99),r(28.24,1.77,1.15)],.015,.005)];for(const S of x)for(let P=0;P<7;P++){const k=S[Math.round((S.length-1)*(.13+.14*P))],M=new U((a()-.5)*.27,a()*.22-.075,(a()-.5)*.27);l(k,k.clone().add(M).addScaledVector(new U(s.cx,0,s.cz),-.105))}for(let S=0;S<13;S++){const P=18.65+.1*S,k=Math.max(1.04,1.32-.341*(P-18.55)),M=r(P,k,.15),v=r(P,k,.35+a()*.09);f(M,v,.016,.011);for(let A=0;A<11;A++){const T=A*2.4+a()*.3,L=r(P+.105*Math.cos(T),k+.15*Math.sin(T),.43+a()*.21);l(M.clone().lerp(v,.35+.065*A),L)}}const b=new G0;b.setAttribute("position",new It([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),b.setAttribute("uv",new It([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),b.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),b.computeVertexNormals();const w=new Qa(b,o.leaves,u.length);u.forEach((S,P)=>{w.setMatrixAt(P,S),w.setColorAt(P,c[P])});const g=new Qe(h.build(),o.bark);g.name="elena-grille-cane",w.name="elena-grille-leaves";for(const S of[g,w])S.castShadow=S.receiveShadow=!0,e.add(S)}function xc(e,o){const t=et(2446),n=o(e.bark),s=o(at({key:"e1-garden",params:{side:I0},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),r=an(t,.65,(l,m,p,d,x)=>Ct(n,l,m,p,d,x),(l,m,p,d,x,b,w)=>{const g=new U(-Math.sin(m),0,Math.cos(m)).multiplyScalar(d*.5),S=l.clone().add(new U(Math.cos(m)*p,x-b,Math.sin(m)*p)),P=l.clone().lerp(S,.48);P.y+=b*.26,s.seed=w,s.quad(Jt(l),Jt(P.clone().add(g)),Jt(S),Jt(P.sub(g)))}),{pollardedTree:a,floweringShrub:h,lantern:u}=pn.furtherNorthLawn,c=_e(a.s,a.o,lt+1.78);Ct(n,_e(a.s,a.o,lt),c,.21,.16,9);for(let l=0;l<7;l++){const m=_e(a.s+.48*Math.cos(l*2.4),a.o+.46*Math.sin(l*2.4),lt+2.25+t()*.44);Ct(n,c,m,.11,.064,8),r.shrub(m,l,.42,.21)}r.shrub(_e(h.s,h.o,lt),h.s,h.height,h.radius,1.2);for(const l of[-1,1])r.climber(_e(104.2+l*.83,-4.35,lt),_e(104.2+l*.76,-4.38,1.43),_e(104.2+l*1.63,-4.39,1.83),1.25);const i=o(e.ironGreen);Ct(i,_e(u.s,u.o,lt),_e(u.s,u.o,u.height+lt),.048,.033,10),Ct(i,_e(u.s,u.o,u.height+lt),_e(u.s,u.o,u.height+lt+.08),.09,.2,8),Ct(o(e.ceramicWhite),_e(u.s,u.o,u.height+lt+.08),_e(u.s,u.o,u.height+lt+.35),.15,.21,8),Ct(i,_e(u.s,u.o,u.height+lt+.35),_e(u.s,u.o,u.height+lt+.55),.26,.017,8);const f=o(e.timberGreen);for(const l of pn.candelabraCacti.items){const m=_e(l.s,l.o,.88);Ct(n,_e(l.s,l.o,-.36),m,l.trunkRadius,l.trunkRadius*.68,9);for(let p=0;p<22;p++){const d=p*2.4,x=(.12+.32*t())*l.spread,b=l.s+Math.cos(d)*x,w=l.o+Math.sin(d)*x*.68,g=_e(b,w,1.5+t()*.61),S=_e(b,w,l.height-.9*t());Ct(f,m,g,.105,.086,6),Ct(f,g,S,.091,.045,6);const P=_e(b+.19*Math.cos(d),w+.19*Math.sin(d),g.y+.35);Ct(f,g,P,.071,.056,6),Ct(f,P,_e(b+.19*Math.cos(d),w+.19*Math.sin(d),S.y-.26),.055,.027,6)}}return r}const bc=()=>at({key:"e1-clay",surface:Jn+`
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
}`});function yc(e,o){const t=new S0;t.name="E1";const n=new Map;function s(p){return n.has(p)||n.set(p,new Ke),n.get(p)}function r(p,d,x){const[b,w]=l0(p,d);return[b,x,w]}function a(p,d,x,b,w,g,S,P=S){T0(s(p),[r(d,b,S),r(d,w,S),r(x,w,P),r(x,b,P)],0,g)}const h=s(o),u=[[Bo,0],[Bo+.5,-.012],[90.8,-.012],[93.1,lt-.014],[128,lt-.014],[130,0]];for(let p=1;p<u.length;p++){const[d,x]=u[p-1],[b,w]=u[p];h.quad(r(d,-6,0),r(d,-5,x),r(b,-5,w),r(b,-6,0)),h.quad(r(d,-5,x),r(d,2,x),r(b,2,w),r(b,-5,w)),h.quad(r(d,2,x),r(d,3,0),r(b,3,0),r(b,2,w))}a(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const c=bc();a(c,Bo,rs,-.95,.95,-.4,0),a(c,rs,ms,is,.95,-.4,0,lt);for(const[p,d]of[rs,zo[1],zo[0]].entries()){const x=[zo[1],zo[0],ms][p],b=No((d+x)/2,-.4);a(e.stucco,d,x,-.95,is,-.4,b-.032);const w=p===2?x:x-.085;a(c,d,w,-.95,is,b-.032,b),w<x&&a(e.junctionStone,w,x,-.95,is,b-.032,b)}a(c,ms,96.6,-.95,.95,-.4,lt),a(c,94.6,96.6,-2,-.95,-.4,lt),a(c,96.6,128,-.95,.95,-.4,lt),a(e.lawn,96.6,110.75,-4.8,-.95,-.4,lt);const i=da.gardenWall;a(e.stucco,...Lo(i.s),-4.76,-4.54,-.4,lt+i.heightStart,lt+i.heightEnd),a(e.stucco,...Lo(i.s),-4.23,-4.07,-.4,lt+.15,lt+.38),a(e.stucco,Bo,78.2,1.25,1.45,-.4,1.85),a(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+No(93,.6));for(const p of[83.5,90]){a(e.timberDark,p-.47,p+.47,1.2,1.26,0,1.89);for(let d=0;d<8;d++)a(e.timber,p-.45+d*.114,p-.344+d*.114,1.18,1.21,.02,1.86)}for(let p=0;p<24;p++){const d=i.door.s-.575+p*.048,x=b=>Math.sqrt(Math.max(0,b*b-(d+.024-i.door.s)**2));a(e.painted,d,d+.048,-4.55,-4.46,lt,lt+1.58+x(.58)),Math.abs(d+.024-i.door.s)<.46&&a(e.timberDark,d,d+.047,-4.47,-4.44,lt,lt+1.49+x(.46))}const f=xc(e,s);for(const p of Bn.planters){const[d,x]=p.s;if(d<71||x>ra)continue;const[b,w]=[...p.o].sort((P,k)=>P-k),g=P=>Math.max(No(P,b),No(P,w),No(P,.5))+p.height,S=[d,rs,...zo.slice().reverse(),x].filter(P=>P>=d&&P<=x);for(let P=1;P<S.length;P++){const k=S[P-1],M=S[P];a(e.painted,k,M,b,w,-.4,g(k),g(M));const v=Math.min(.055,(w-b)*.2);a(e.soil,k+.025,M-.025,b+v,w-v,-.38,g(k)+.006,g(M)+.006);const A=p.height>.3||p.id==="cervantes-alberto-corner-bed";A&&p.coping!=="brick"&&a(e.foliageCore,k+.008,M-.008,b+.074,w-.074,Math.min(g(k),g(M)),g(k)+.89,g(M)+.89);const T=Math.ceil((M-k)/.5);for(let L=0;L<T;L++){const V=(L+.5)/T,W=k+(M-k)*V,R=_e(W,(b+w)/2,g(k)*(1-V)+g(M)*V);f.shrub(R,W,p.coping==="brick"?.36:A?1.16:.44,Math.min(.315,(w-b)*.4),A?0:1.25)}}p.coping==="brick"&&a(e.terracotta,d,x,b-.015,b+.135,g(d),g(d)+.038)}const l=da.seatPillar;a(e.stucco,...Lo(l.s),-1.8,-.95,-.4,lt+l.seatHeight),a(e.stucco,...Lo(l.s),-1.8,-1.37,lt+l.seatHeight,lt+l.pillarHeight),a(e.stucco,118.56,119.29,-1.8,-1.37,lt+l.pillarHeight,lt+l.crestHeight),a(e.painted,119.4,119.426,-1.753,-1.412,lt+.54,lt+1.28),a(e.coping,119.426,119.431,-1.723,-1.442,lt+.57,lt+1.25),a(e.ceramicBlue,118.82,119.03,-1.37,-1.346,lt+1.15,lt+1.36);const m=da.brickSteps;for(let p=0;p<m.risers;p++){const d=-.95-p*.28,x=lt+m.totalRise*(p+1)/m.risers;a(e.painted,...Lo(m.s),d-.28,d,-.4,x-.036);for(let b=0;b<6;b++){const w=m.s[0]+b*.126;a(e.terracotta,w,w+.124,d-.28,d+.015,x-.036,x)}}a(e.terracotta,...Lo(m.s),-2.18,-1.79,-.4,lt+m.totalRise);for(const[p,d]of n){const x=new Qe(d.build(),p);x.receiveShadow=!0,x.castShadow=p!==o,x.name="E1-"+p.name,t.add(x)}return t}function Lo(e){return[e[0],e[1]]}function Mc({x0:e,x1:o,z0:t,z1:n}){const s=new io([[e,-n],[e,-t],[o,-t],[o,-n]].map(([r,a])=>new Ut(r,a)));return s.holes.push(new Z1([[71.7,-6],[130,-6],[130,3],[71.7,3]].map(([r,a])=>{const[h,u]=l0(r,a);return new Ut(h,-u)}))),new J1(s).rotateX(-Math.PI/2)}function Sc(e){const o=new S0;o.name="D2";const t=at({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function s(w){return n.has(w)||n.set(w,new Ke),n.get(w)}function r(w,g,S=ro(w)){const[P,k]=Do(w,g);return[P,S,k]}const a=[[-70,2],[-2,2],[...no(...l0(2,-1.03))],[...no(...l0(2,1.03))],[2,6.49],[44,6.49],[...no(...N0(0,-1))],[...no(...N0(0,1))],[...no(...N0(0,3.6))],[51,2],[105,2]];for(let w=1;w<a.length;w++){const[g,S]=a[w-1],[P,k]=a[w];s(t).quadUV(r(g,-2.4),r(P,-2.4),r(P,k),r(g,S),[g,-2.4],[P,-2.4],[P,k],[g,S]),s(e.stucco).quad(r(g,S),r(P,k),r(P,k,0),r(g,S,0))}function h(w,g,S,P,k,M,v){const[A,T]=Do((g+S)/2,(P+k)/2);s(w).obox(A,T,Bs.ax,Bs.az,S-g,k-P,M,v)}for(let w=-70;w<105;w++){const g=ro(w);h(e.painted,w,w+1,-2.46,-2.19,0,g+.12),h(e.stucco,w,w+1,-2.65,-2.4,g+.1,g+.42),h(e.foliageCore,w,w+1,-3.8,-2.36+.035*Math.sin(w*2),g+.4,g+1.96+.05*Math.sin(w))}const u=et(2269),c=new Qa(new Mo(1,1),e.foliageCore,352),i=new Q1;for(let w=0;w<16;w++){const g=-64+w*11+u()*3,S=6+u()*5;h(e.bark,g-.17,g+.17,-5.78,-5.44,0,S);for(let P=0;P<22;P++){const k=P*2.4,[M,v]=Do(g+Math.min(2.4,P*.23)*Math.sin(k),-5.6+Math.min(2.4,P*.23)*Math.cos(k));i.position.set(M,S-1.6+u()*3.6,v),i.scale.set(1.1+u(),1.35+u()*1.7,1.1+u()),i.rotation.set(.22*u(),k,.33*u()),i.updateMatrix(),c.setMatrixAt(w*22+P,i.matrix)}}c.name="D2-west-screen",c.castShadow=c.receiveShadow=!0,o.add(c);for(const[w,g]of[[-160,-24],[50,180]])s(e.lawn).quad(r(w,-35,-.12),r(g,-35,-.12),r(g,48,-.12),r(w,48,-.12));for(const[w,g]of[[-70,-2],[51,105]])s(e.lawn).quad(r(w,2),r(g,2),r(g,6.5),r(w,6.5));for(const w of[-69,103])h(e.lawn,w-1,w+1,2,14,0,.78),h(e.foliageCore,w-1,w+1,2,14,.79,2.55);for(let w=2;w<44;w++){const g=ro(w);if(h(e.painted,w,w+1,6.46,6.58,0,g+.1),w>=3&&w<40){const S=P=>ro(P)-.23*Ms((35.5-P)/16,0,1);T0(s(e.lawn),[r(w,6.58,g+.04),r(w+1,6.58,ro(w+1)+.04),r(w+1,9.1,S(w+1)),r(w,9.1,S(w))],0,0)}}for(const[w,g]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[S]=no(w,g),P=6.78,k=ro(S);h(e.stucco,S-.14,S+.14,P-.14,P+.14,k-.04,k+.052);const M=(v,A,T,L)=>h(v,S-A,S+A,P-A,P+A,k+T,k+L);M(e.ironBlack,.1,0,.29),M(e.ironBlack,.049,.27,2.65),M(e.ironBlack,.17,2.65,2.72),M(e.lanternPane,.135,2.72,3.09);for(const v of[-.14,.14])for(const A of[-.14,.14])h(e.ironBlack,S+v-.013,S+v+.013,P+A-.013,P+A+.013,k+2.72,k+3.09);M(e.ironBlack,.2,3.09,3.15),M(e.ironBlack,.13,3.15,3.2)}for(const w of[-1,1]){const g=(A,T,L)=>{const[V,W]=l0(A,T*w);return[V,L,W]},S=w<0?-2:2,P=g(2,1.08,.87),k=g(6.4,1.1,.94),M=r(S,6.49,.89),v=r(S,2,.87);if(w>0){const A=g(6.4,2.22,.938);T0(s(e.lawn),[P,M,A,k],0,0)}else T0(s(e.lawn),[v,P,k,M],0,0)}const[f,l]=Z0,m=s(g1());function p(w,g,S=s1(w,g)){const[P,k]=N0(w,g);return[P,S,k]}const d=s(e.painted),x=s(x1()),b=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let w=1;w<b.length;w++){const g=b[w-1],S=b[w],P=Hs(g),k=Hs(S);if(m.quadUV(p(P,g),p(k,S),p(l,S),p(l,g),[P,g],[k,S],[l,S],[l,g]),S<=3.6){const M=(v,A)=>p(v,A,.88-.001*v);x.quad(M(Jo,g),M(Jo,S),M(k,S),w===1?M(k,S):M(P,g))}for(const[M,v]of[[P-.1,k-.1],[l,l]]){const A=(T,L)=>p(T,L,.93);d.quad(A(M,g),A(v,S),A(v+.1,S),A(M+.1,g)),d.quad(p(M,g,0),p(v,S,0),A(v,S),A(M,g)),d.quad(A(M+.1,g),A(v+.1,S),p(v+.1,S,0),p(M+.1,g,0)),w===1&&d.quad(p(M,g,0),A(M,g),A(M+.1,g),p(M+.1,g,0)),w===b.length-1&&d.quad(A(v,S),p(v,S,0),p(v+.1,S,0),A(v+.1,S))}}T0(s(e.lawn),[p(0,5.3,.41),p(0,10,.41),p(2.9,10,.41),p(2.9,5.3,.41)],0,0),T0(s(e.lawn),[p(0,3.6,.83),p(0,5.3,.83),p(f-.1,5.3,.83),p(f-.1,3.6,.83)],0,0),s(e.stucco).quad(p(f,5.3),p(f,5.3,0),p(l,5.3,0),p(l,5.3)),x.quad(p(0,3.6,.88),p(0,3.6,0),p(f-.1,3.6,0),p(f-.1,3.6,.88)),x.quad(p(0,1,0),p(0,3.6,0),p(0,3.6,.88),p(0,1,.88));for(const[w,g]of n){const S=new Qe(g.build(),w);S.name="D2-"+w.name,S.receiveShadow=!0,S.castShadow=w!==t&&g!==m,o.add(S)}return o}function kc(e,o,t,n){const s=e.outline,r=s.length;function a(w,g){return s.map(([S,P],k)=>{const M=s[(k+r-1)%r],v=s[(k+1)%r],[A,T]=Y0(S-w*Math.sign(v[1]-M[1]),P+w*Math.sign(v[0]-M[0]));return[A,g,T]})}const h=e.height,u=e.wall,c=h-.052,i=a(.012,0),f=a(.012,h-.04),l=a(0,h-.04),m=a(0,h),p=a(u,h),d=a(u,c);function x(w,g,S){for(let P=0;P<r;P++){const k=(P+1)%r;w.quad(g[P],S[P],S[k],g[k])}}x(o,i,f),x(t,f,l),x(t,l,m),x(t,m,p),x(o,p,d);function b(w,g,S){const P=g.map(k=>w.vertex(k,[0,S,0],k[0],k[2]));for(const[k,M,v]of oa.triangulateShape(g.map(([A,,T])=>new Ut(A,T)),[]))w.tri(P[k],P[S>0?v:M],P[S>0?M:v])}return b(n,d,1),b(o,i,-1),c}function zc(e,o,t,n){const{width:s,bottom:r,height:a,projection:h,bars:u,mid:c,frame:i}=e;function f(d,x,b,w,g,S,P){const k=(M,v)=>{const[A,T]=$(i,c+M,-v);return[A,P,T]};T0(d,[k(x,g),k(x,w),k(b,w),k(b,g)],P-S)}const l=s/2,m=h,p=r+a;f(n,-l-.07,l+.07,0,m+.035,r-.055,r),f(o,-l,l,0,.038,r,p);for(const d of[-l,0,l])f(o,d-.025,d+.025,.038,.073,r,p);for(let d=r+.045;d<p-.05;d+=.088)for(const x of[-1,1]){const b=x*l/2;f(o,b-l/2+.028,b+l/2-.028,.038,.06,d,d+.078)}for(let d=0;d<u;d++){const x=-l+d*s/(u-1);f(t,x-.012,x+.012,m-.012,m+.012,r,p)}for(const d of[-1,1]){const x=d*l;f(t,x-.012,x+.012,m/2-.012,m/2+.012,r,p);for(const b of[r+.04,r+.48,p-.1])f(t,x-.016,x+.016,.065,m-.012,b,b+.03)}for(const d of[r+.04,r+.48,p-.1])f(t,-l-.025,l+.025,m+.012,m+.04,d,d+.03)}function Pc(e,o){const t=new S0;t.name="MP2";const n=new Map;function s(i){return n.has(i)||n.set(i,new Ke),n.get(i)}const r=new Ke,a=s("bark");function h(i,f,l,m,p,d,x){const b=new U(Math.cos(f),0,Math.sin(f)),w=new U(-b.z,0,b.x);r.seed=x;const g=(S,P)=>Jt(i.clone().addScaledVector(b,l*S).addScaledVector(w,m*P).add(new U(0,p*S-d*S*S-.26*m*Math.abs(P),0)));for(const S of[-1,1])r.quad(g(0,0),g(.48,0),g(.48,S),g(0,S*.03)),r.quad(g(.48,0),g(1,0),g(1,S*.035),g(.48,S))}for(const i of Mr){const f=kc(i,s("stucco"),s("coping"),s("soilMound")),l=i.planting;for(let m=0,p=l.along[0];p<=l.along[1]+1e-6;p+=l.spacing,m++){const d=et(wo(i.id+"-"+m)),[x,b]=Y0(p,l.across),w=new U(x,f-.009,b);if(l.kind==="mixed"&&m%2)for(let g=0;g<30;g++)h(w,g*2.4,.09+.16*d(),.012+.015*d(),.34+.37*d(),.075+.22*d(),.35+.35*d());else{const g=an(d,o,(P,k,M,v,A)=>Ct(a,P,k,M,v,A),h),S=l.scale*(i.id==="south-lane-right-far-bed"&&m===0?.42:.68);g.shrub(w,d()*6.28,l.scale*l.heightScale*(.93+.16*d()),S)}}}for(const i of t1)zc(i,s("timberDark"),s("ironBlack"),s("terracotta"));const u=at({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});u.side=I0;function c(i,f,l){const m=new Qe(f.build(),l);m.name="MP2-"+i,m.castShadow=m.receiveShadow=!0,t.add(m)}c("leaves",r,u);for(const[i,f]of n)c(i,f,e[i]);return t.userData.dispose=()=>{t.removeFromParent();for(const i of t.children)i instanceof Qe&&i.geometry.dispose();u.dispose()},t}const $a=.026,k1=46,ho=k1*$a/2;function Ac(e,o){const t=document.createElement("canvas");t.width=1536,t.height=192;const n=t.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const s=new sa(t);s.colorSpace=en;const r=Ks(s,new Ie(.95,.94,.89),"W1-letters"),a=[],h=[],u=[];let c=13.21,i=0;for(const m of"CALLE DE MIGUEL"){if(m===" "){c-=.09;continue}n.fillText(m,(i+.5)*116,149,88),o("ironBlack",c-.04,c+.04,.97,.991,1.976,2.15);for(const[d,x]of[[0,1],[1,1],[0,0],[1,0]])a.push(...Jt(_e(c+(.5-d)*.079,.968,2.063+(x-.5)*.167))),h.push((i+d)*116/1536,x);const p=i*4;u.push(p,p+2,p+1,p+2,p+3,p+1),c-=.085,i++}const f=new G0;f.setAttribute("position",new It(a,3)),f.setAttribute("uv",new It(h,2)),f.setAttribute("aSeed",new It(new Array(a.length/3).fill(0),1)),f.setIndex(u),f.computeVertexNormals(),r.side=I0;const l=new Qe(f,r);l.name="W1-sign",l.receiveShadow=!0,e.add(l)}function Ec(e,o,t,n){const s=t("ironBlack"),r=t("ironGreen");function a(c,i,f,l){const m=l/2;o("lanternPane",c-m*.82,c+m*.82,i-m*.82,i+m*.82,f,f+l*1.32);for(const d of[-1,1])for(const x of[-1,1]){const b=_e(c+d*m*.78,i+x*m*.78,f),w=_e(c+d*m,i+x*m,f+l*1.35);Ct(s,b,w,.01),Ct(s,w,_e(c,i,f+l*1.87),.018)}o("ironBlack",c-m*.86,c+m*.86,i-m*.86,i+m*.86,f-.014,f+.014),o("ironBlack",c-m*1.15,c+m*1.15,i-m*1.15,i+m*1.15,f+l*1.31,f+l*1.36);const p=(d,x,b)=>Jt(_e(c+(d===0||d===3?-x:x),i+(d<2?-x:x),f+l*b));for(let d=0;d<4;d++){const x=(d+1)%4;s.quad(p(x,m*1.15,1.36),p(d,m*1.15,1.36),p(d,.018,1.86),p(x,.018,1.86))}Ct(s,_e(c,i,f+l*1.72),_e(c,i,f+l*2.07),.035,.012)}function h(c,i,f,l,m){const p=c-f/2,d=c+f/2;o("painted",p-.055,d+.055,i-.19,i+.08,l-.19,l),o("terracotta",p-.05,d+.05,i-.205,i+.12,l,l+.032),o("painted",p-.07,d+.07,i-.18,i+.08,m,m+.085),o("painted",p-.105,d+.105,i-.21,i+.04,m+.085,m+.14);const x=Math.round(f/.109);for(let b=0;b<=x;b++){const w=p+b*f/x;o("ironGreen",w-.009,w+.009,i-.169,i-.15,l+.03,m)}for(const b of[l+.08,l+.48,l+.56,m-.55,m-.47,m-.04]){o("ironGreen",p-.012,d+.012,i-.178,i-.153,b,b+.021);for(const w of[p,d])o("ironGreen",w-.011,w+.011,i-.16,i+.06,b,b+.021)}}n.forEach(({s:c,face:i,width:f,sill:l,head:m},p)=>{if(p)for(const x of[-1,1]){const b=c+x*f*.25;o("timberBench",b-f*.245,b+f*.245,i+.077,i+.122,l,m);for(const w of[-1,1]){const g=b+w*(f*.25-.032);o("timberDark",g-.029,g+.029,i+.047,i+.079,l,m)}for(let w=l+.09;w<m-.05;w+=.055)o("timberDark",b-f*.25+.061,b+f*.25-.061,i+.064,i+.08,w,w+.043)}if(!p){o("timberBench",c-.405,c+.405,i+.092,i+.122,l,m),o("timber",c-.322,c+.322,i+.07,i+.092,l+.092,m-.1),o("timberBench",c-.295,c+.295,i+.062,i+.07,l+.123,m-.128);for(const b of[-1,1]){const w=c+b*.37;o("timberDark",w-.036,w+.036,i+.035,i+.1,l,m)}for(let b=0;b<48;b++){const w=c-.48+b*.02;o("painted",w,w+.02,i-.064,i+.014,l-.15-.045*Math.sin(Math.PI*(b%12)/12),l)}o("terracotta",c-.5,c+.5,i-.052,i+.119,l-.044,l+.011);for(const b of[-1,1]){const w=c+b*(f/2+.055);o("painted",w-.055,w+.055,i-.047,i+.02,l-.14,m+.043)}const x=[[c-ho,m]];for(let b=0;b<k1;b++){const w=b*$a-ho,g=c+((b+1)*$a-ho),S=2.59+.122*Math.cos(5.1*w);x.push([c+w,S],[g,S]),o("painted",c+w,g,.804,1.32,S-.006,S+.065),o("coping",c+w,g,.846,.99,S-.043,S-.005)}x.push([c+ho,m]),Va(t("stucco"),Eo,.985,1.26,x);return}o("stucco",c-f/2,c+f/2,i,i+.047,l,l+.49),o("stucco",c-f/2,c+f/2,i,i+.047,m-.23,m),o("terracotta",c-f/2,c+f/2,i-.02,i+.06,l+.49,l+.515),o("stucco",c-f/2-.035,c+f/2+.035,i-.148,i+.005,0,l-.19),o("painted",c-f/2-.05,c+f/2+.05,i-.175,i-.14,0,.756),h(c,i,f,l,m),o("timberDark",c-.48,c+.48,i-.011,i+.025,4.18,5.54),h(c,i,.96,4.18,5.54);const d=c+.99;o("ironBlack",d-.05,d+.05,i-.045,i+.02,2.42,2.86),Ct(s,_e(d,i,2.56),_e(d,i-.45,2.56),.017);for(let x=0;x<22;x++){const b=w=>_e(d,i-.22+.17*Math.cos(w),2.44+.12*Math.sin(w));Ct(s,b(x*.237),b((x+1)*.237),.008)}for(const x of[.093,.303]){const b=w=>_e(d,i-x+.072*Math.cos(w)*(1-w/10),2.485+.067*Math.sin(w)*(1-w/10));for(let w=0;w<20;w++)Ct(s,b(.3*w),b(.3*(w+1)),.006)}a(d,i-.44,2.565,.225)}),Ac(e,o);for(const[c,i,f]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",c,i,f-.032,f,3.52,3.6),o("stucco",c,i,f-.12,1.93,6.23,6.36),o("coping",c,i,f-.19,f-.12,6.29,6.36);const l=Math.ceil((i-c)/.166);for(let m=0;m<l;m++){const p=c+(m+.5)*(i-c)/l;Ct(t("roof"),_e(p,f-.2,6.39),_e(p,1.95,6.54),.083,.071,10)}}Ct(t("painted"),_e(19.63,1.046,.59),_e(19.63,1.046,6.28),.044);for(const c of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,c,c+.029),Ct(r,_e(19.63,1.046,c),_e(19.63,1.046,c+.029),.05,.05,10);for(let c=0;c<30;c++){const i=-1.93+c*.031,f=2.02+.14*Math.sin(c*Math.PI/30);o("stucco",8.84,9.16,i,i+.031,1.97,f),o("painted",8.8,9.2,i,i+.031,f-.01,f+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),Ct(r,_e(9.58,-1.88,1.05),_e(9.58,-1.88,3.58),.057,.034,10),Ct(r,_e(9.58,-1.88,1.05),_e(9.58,-1.88,1.37),.14,.07,10),a(9.58,-1.88,3.57,.29);for(let c=0;c<=30;c++){const i=-.905+c*.0314;o("steel",10.046,10.152,i,i+.006,.577,.581)}for(let c=0;c<3;c++)for(let i=0;i<2;i++)o("ironBlack",10.11+c*.06,10.14+c*.06,-1.26+.11*i,-1.17+.11*i,.578,.581);function u(c,i,f,l,m,p){const d=(w,g)=>Jt(_e(w,g,$o(w)+p)),x=[d(i,l),d(i,m),d(f,m),d(f,l)];t(c).quad(x[0],x[1],x[2],x[3]);const b=p<=.005?p+.001:p-.0049;for(let w=0;w<4;w++){const g=x[w],S=x[(w+1)%4];t(c).quad([g[0],g[1]-b,g[2]],[S[0],S[1]-b,S[2]],S,g)}}u("ironBlack",8.51,8.89,-.514,-.124,.003),u("pot",8.52,8.88,-.503,-.137,.005);for(let c=0;c<19;c++)u("terracotta",8.535+.018*c,8.539+.018*c,-.49,-.15,.006);u("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[c,i,f,l]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const m=i-l/2,p=i+l/2,d=c-f/2,x=c+f/2;if(u("ironBlack",d,x,m,p,.003),u(c<15?"coping":"ironGreen",d+.012,x-.012,m+.012,p-.012,.005),c>15){for(let b=m+.025;b<p-.018;b+=.016)u("ironBlack",d+.018,x-.018,b,b+.005,.0065);if(c<29)for(let b=d+.025;b<x-.018;b+=.022)u("ironBlack",b,b+.004,m+.018,p-.018,.0075);for(const b of[-.019,.019])u("ironBlack",c-.01,c+.01,i+b-.015,i+b+.015,.009)}else u("ironBlack",c-.013,c+.013,i-.011,i+.011,.007)}}const Rn=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function Tc(e,o){const t=new S0;t.name="W1";const n=new Map;function s(p){return n.has(p)||n.set(p,new Ke),n.get(p)}const r=(p,d,x)=>{const[b,w]=p===na?tn(d):l0(p,d);return[b,x,w]},a=(p,d,x,b,w,g,S)=>{if(p==="coping"){T0(s(p),[r(d,b,S),r(d,w,S),r(x,w,S),r(x,b,S)],S-g);return}const[P,k]=l0((d+x)/2,(b+w)/2);g>0&&s(p).quad(r(d,b,g),r(x,b,g),r(x,w,g),r(d,w,g)),s(p).obox(P,k,Eo.ax,Eo.az,x-d,w-b,g,S)};function h(p,d,x,b=!0){const w=new Qe(d.build(),x);w.name=p,w.receiveShadow=!0,w.castShadow=b,t.add(w)}const u=new Ke;for(let p=1;p<Yo.length;p++){const[d,x]=Yo[p-1],[b,w]=Yo[p],g=p===4?1.12:1.03;u.quad(r(d,-g,x),r(d,g,x),r(b,g,w),r(b,-g,w));for(const S of[-1,1]){if(S<0&&d===10.1)continue;const P=g*S,k=[r(d,P,0),r(b,P,0),r(b,P,w),r(d,P,x)];S<0&&k.reverse(),s("stucco").quad(k[0],k[1],k[2],k[3])}}const c=s("stucco");u.quad(r(10.1,-1.5,.57),r(10.1,-1.03,.57),r(11.5,-1.03,.57),r(11.5,-1.5,.57)),c.quad(r(11.5,-1.5,0),r(10.1,-1.5,0),r(10.1,-1.5,.57),r(11.5,-1.5,.57));function i(p,d,x,b){c.quad(r(p,d,0),r(p,x,0),r(p,x,b),r(p,d,b))}i(2,-1.03,1.03,.85),i(11.5,-1.12,-1.5,.57),i(11.5,1.03,1.12,.57),h("W1-paving",u,o,!1),a("stucco",6.4,10.09,1,1.1,0,.98),a("lawn",6.4,9.99,1.1,2.22,0,.938),a("painted",9.99,10.09,1.1,2.22,0,.98),a("stucco",6.4,9.12,-2.38,-1.01,0,1.05),a("stucco",9.12,10.1,-1.11,-1.01,0,1.055),a("stucco",10,10.1,-2.38,-1.11,0,1.055),a("lawn",9.12,10,-2.38,-1.11,0,1.018),a("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),a("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),a("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),a("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),a("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const p of[-1,1]){const d=p<0?-1.08:.99,x=d+.09,b=s("painted"),w=$o(2)+.023,g=$o(6.4)+.023;b.quad(r(2,d,w),r(2,x,w),r(6.4,x,g),r(6.4,d,g));for(const[S,P,k]of[[2,6.4,x],[6.4,2,d]])b.quad(r(S,k,0),r(P,k,0),r(P,k,$o(P)+.023),r(S,k,$o(S)+.023));b.quad(r(2,d,0),r(2,x,0),r(2,x,w),r(2,d,w)),b.quad(r(6.4,x,0),r(6.4,d,0),r(6.4,d,g),r(6.4,x,g))}a("ironBlack",10.045,10.155,-.91,.045,.565,.578),a("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),a("stucco",11.5,13.5,-2.11,-1.89,0,2.3),a("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const f=(p,d,x,b)=>({left:l0(p,d),right:l0(p,x),base:0,top:b});Dn(s("painted"),[f(11.5,-.99,-.91,.707),f(24.95,-.99,-.91,.707),f(25.78,-.878,-.758,.8)]),Dn(s("soil"),[f(11.5,-1.9,-.94,.69),f(24.95,-1.9,-.94,.69),f(25.78,-1.9,-.82,.69),f(29.65,-1.9,-.82,.69)]),a("painted",11.49,11.6,-1.89,-.99,0,.707),a("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),a("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),a("coping",11.49,11.75,.96,3.31,2.49,2.535),a("coping",11.75,13.652,.96,1.29,2.49,2.535),a("coping",14.848,15.42,.96,1.29,2.49,2.535);function l(p,d,x,b){const{s:w,face:g,width:S,sill:P,head:k}=Rn[p],M=w-S/2,v=w+S/2,A=p===0?1.26:1.91;p===0?Va(s("stucco"),Eo,g,A,[[d,0],[x,0],[x,b],[w+ho,b],[w+ho,k],[v,k],[v,P],[M,P],[M,k],[w-ho,k],[w-ho,b],[d,b]]):Va(s("stucco"),Eo,g,A,[[d,0],[x,0],[x,b],[d,b]],[[[M,P],[v,P],[v,k],[M,k]]]),a("timberDark",M,v,g+.12,g+.18,P,k),p&&a("painted",d,x,g-.05,g,0,.81)}l(0,11.52,15.42,2.49),l(1,15.42,19.72,6.26),l(2,19.72,25.65,6.26),a("stucco",11.52,11.72,1.26,3.28,0,2.49);const m=new Qe(new x0(.48,1.05,co.soil,20),e.soilMound);m.name="W1-Musa-bed",m.position.set(co.x,co.soil/2,co.z),m.receiveShadow=!0,t.add(m),Ec(t,a,s,Rn),t.userData.dispose=()=>{t.removeFromParent(),t.traverse(p=>{var d;p instanceof Qe&&(p.geometry.dispose(),(p.name.startsWith("banana-")||p.name==="W1-sign")&&((d=p.material.map)==null||d.dispose(),p.material.dispose()))})};for(const[p,d]of n)h("W1-"+p,d,e[p]);return t}const bo=.051;function Dc(e){const o=new S0;o.name="Eva-steps",o.position.set(y0.ox,0,y0.oz),o.rotation.y=Math.atan2(-y0.az,y0.ax);const t=new Ke,n=new Ke,[s,r]=ut.across;ut.risers.forEach((u,c)=>{const i=ut.risers[c+1]??ut.end,f=.5*(c+1)/ut.risers.length,l=f-bo;t.box(u,0,s,i,l,r),n.box(u,l,s,u+bo,f,r),n.quad([u+bo,l,s],[u+bo,f,s],[i,f,s],[i,l,s]),n.quad([i,l,r],[i,f,r],[u+bo,f,r],[u+bo,l,r]),n.quad([i,l,s],[i,f,s],[i,f,r],[i,l,r])});function a(u,c,i){const f=(d,x)=>t.vertex([d,x,u],[0,0,i],d,x),l=f(0,0),m=f(c,0),p=f(c,.5*c/ut.end);t.tri(l,i>0?m:p,i>0?p:m)}a(-.64,ut.end,-1),a(s,ut.risers[0],1);for(const[u,c]of[[-1.05,-.64],[r,1.05]])t.quad([ut.end,0,u],[ut.end,0,c],[ut.end,.5,c],[ut.end,.5,u]);const h=at({key:"eva-stone",surface:`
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
}`});for(const u of[new Qe(t.build(),e.painted),new Qe(n.build(),h)])u.name=u.material===h?"Eva-stone":"Eva-risers",u.castShadow=u.receiveShadow=!0,o.add(u);return o}const Zs=Ca.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),Cc="elena-south-lawn-west-wall",yo=(e,o)=>Et(e,[o[0]-e[0],o[1]-e[1]]),Us=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function so(e){return(o,t,n,s,r,a,h)=>{const[u,c]=$(e,(t+n)/2,(s+r)/2);o.obox(u,c,e.ax,e.az,Math.abs(n-t),Math.abs(r-s),a,h)}}function Pa(e,o,t,n){for(let s=1;s<o.length;s++){const r=o[s-1],a=o[s];so(yo(r,a))(e,-.012,Us(r,a)+.012,-t/2,t/2,0,n)}}function Aa(e,o,t,n,s=!1,r=!1){const a=t/2,h=Math.min(.02,a*.68),u=o.map(([l,m])=>new Ut(l,m)),c=[],i=(l,m,p=0)=>{const d=[],x=(b,w,g,S)=>d.push(e.vertex([l.x-m.y*b,w>0?w+p:0,l.y+m.x*b],[-m.y*g,S,m.x*g],b,w));x(-a,0,-1,0);for(const b of[-1,1])for(let w=0;w<=5;w++){const g=(b<0?w:5-w)*Math.PI/10;x(b*(a-h+h*Math.cos(g)),n-h+h*Math.sin(g),b*Math.cos(g),Math.sin(g))}x(a,0,1,0),c.push(d)},f=u.length;u.forEach((l,m)=>{const p=l.clone().sub(u[(m+f-1)%f]).normalize(),d=u[(m+1)%f].clone().sub(l).normalize();if(!s&&(m===0||m===f-1)){if(i(l,m===0?d:p,r&&m===0?it:0),r&&m===0){const S=st(Vt,l.x,l.y)[0],P=d.x*Vt.ax+d.y*Vt.az;i(l.clone().addScaledVector(d,(i0-S)/P),d,it)}return}const x=Math.atan2(p.cross(d),p.dot(d));if(Math.abs(x)<.001){i(l,d);return}const b=a+.006,w=l.clone().addScaledVector(p,-b*Math.tan(Math.abs(x)/2)),g=w.clone().addScaledVector(new Ut(-p.y,p.x),Math.sign(x)*b);for(let S=0;S<=10;S++){const P=x*S/10,k=w.clone().rotateAround(g,P),M=r&&m===1?it*st(Vt,k.x,k.y)[0]/i0:0;i(k,new Ut(Math.cos(p.angle()+P),Math.sin(p.angle()+P)),M)}}),s&&c.push(c[0]);for(let l=1;l<c.length;l++){const m=c[l-1],p=c[l];for(let d=1;d<m.length;d++)e.tri(m[d-1],m[d],p[d]),e.tri(m[d-1],p[d],p[d-1])}if(!s)for(const l of[c[0].slice().reverse(),c[c.length-1]]){const m=l.map(x=>e.pos.slice(x*3,x*3+3)),p=new U().subVectors(new U(...m[1]),new U(...m[0])).cross(new U().subVectors(new U(...m[m.length-1]),new U(...m[0]))).normalize(),d=m.map(x=>e.vertex(x,[p.x,p.y,p.z],0,x[1]));for(let x=2;x<d.length;x++)e.tri(d[0],d[x-1],d[x])}}function Gc(e,o,t,n,s){const r=new Ke;for(const de of Zs)r.horizontal(de,.098);const a=new Qe(r.build(),o.lawn);a.name="elena-junction-lawns",a.receiveShadow=!0,t.add(a);const h=new Ke;for(const de of Ca.borders){const Te=de.id==="cervantes-elena-lawn-1-curb",tt=Te?[Zs[0][3],...de.points]:de.points;Aa(h,tt,.106,.145,!1,Te)}const u=Ca.regions.find(de=>de.id==="cervantes-lawn-door-path");e.terra.horizontal(u.ring,.006);for(const de of gs.planters)Aa(h,de.ring,de.wall,de.height,!0);Aa(h,[[5.02,.85],[0,.85],[-1.045,.85],[-1.045,1.17]].map(([de,Te])=>$(Vt,de,Te)),.14,.235,!1,!0);const i=new Qe(h.build(),o.lawnLime);i.name="elena-lawn-lime",i.receiveShadow=i.castShadow=!0,t.add(i);const f=(de,Te,tt,Dt,Je)=>{const Ot=so(de),Kt=Te-tt/2,Yt=Te+tt/2,kt=Math.sign(Je);for(let rt=0;rt<10;rt++){const $t=Kt+tt*rt/10;Ot(e.timberDark,$t,$t+tt/10-.004,Je,Je+kt*.033,.07,Dt)}for(const rt of[Kt-.09,Yt])Ot(e.painted,rt,rt+.09,Je,Je+kt*.085,0,Dt+.12);Ot(e.painted,Kt-.1,Yt+.1,Je,Je+kt*.12,Dt,Dt+.12),Ot(e.terra,Kt-.04,Yt+.04,Je,Je+kt*.2,0,.1),Ot(e.ironB,Yt-.17,Yt-.08,Je+kt*.03,Je+kt*.094,1,1.046)};for(const de of Ga.walls.filter(Te=>Te.id.startsWith("elena-south-")))for(let Te=1;Te<de.points.length;Te++){const tt=de.points[Te-1],Dt=de.points[Te],Je=yo(tt,Dt),Ot=Us(tt,Dt),Kt=de.thickness/2,Yt=so(Je);Yt(e.painted,0,Ot,-Kt,Kt,0,de.height),Yt(e.painted,-.025,Ot+.025,-Kt-.03,Kt+.03,de.height,de.height+.065);for(const kt of de.doors){const[rt]=st(Je,kt.at[0],kt.at[1]);rt>0&&rt<Ot&&f(Je,rt,kt.width,kt.height,-Kt)}for(const kt of to.climbers.filter(rt=>rt.wall===de.id&&rt.segment===Te-1)){const rt=kt.side==="west"?1:-1;s.push({p:$(Je,kt.from,rt*Kt),q:$(Je,kt.to,rt*Kt),n:[rt*Je.cx,rt*Je.cz],top:kt.height+.24,base:kt.height*.46})}if(de.id===Cc&&Te===1){const kt=to.sign;[...kt.plaques].reverse().forEach((rt,$t)=>{const[U0,g0]=$(Je,kt.from+kt.plaqueWidth/2+$t*(kt.plaqueWidth+kt.gap),-Kt);n.push({x:U0,z:g0,y:kt.y,nx:-Je.cx,nz:-Je.cz,text:rt,w:kt.plaqueWidth,h:kt.plaqueHeight,darkTiles:!0})})}}for(const de of to.facade){const Te=so(yo(de.face[0],de.face[1]));for(const tt of de.boxes)Te(e.painted,tt.along[0],tt.along[1],-tt.out[1],-tt.out[0],tt.y[0],tt.y[1])}const[l,m]=$(A0,to.lamp.s,to.lamp.o);for(const[de,Te,tt]of[[.14,0,.24],[.063,.24,2.11],[.22,2.11,2.16],[.28,2.45,2.49],[.2,2.49,2.55],[.08,2.55,2.61]])e.ironB.obox(l,m,A0.ax,A0.az,de,de,Te,tt);e.lantern.obox(l,m,A0.ax,A0.az,.17,.17,2.16,2.45);for(const de of[-.09,.09])for(const Te of[-.09,.09]){const[tt,Dt]=$(A0,to.lamp.s+de,to.lamp.o+Te);e.ironB.obox(tt,Dt,A0.ax,A0.az,.015,.015,2.16,2.46)}const{wall:p,pergola:d,steps:x}=R0,[b,w]=p.points,g=yo(b,w);Pa(e.painted,p.points,p.thickness,p.height),Pa(e.painted,p.points,p.thickness+.05,.14),f(g,p.door.along,p.door.width,p.door.height,p.thickness/2);const[S,P]=d.points,k=yo(S,P),M=Us(S,P),v=so(k),A=d.depth/2,T=d.width/2;for(const de of[0,M])v(e.ironG,de-T/2,de+T/2,-.05,.05,0,d.height),v(e.ironG,de-T,de+T,-.08,.08,0,.18),v(e.painted,de-T,de+T,-A,A,d.height-.1,d.height+.04);const L=new io;L.moveTo(-.1,0),L.quadraticCurveTo(M/2,.36,M+.1,0),L.lineTo(M+.1,.13),L.quadraticCurveTo(M/2,.49,-.1,.13),L.closePath();const V=new ko(L,{depth:.094,bevelEnabled:!1,curveSegments:24});V.rotateY(-Math.atan2(k.az,k.ax));for(const de of[-A,0,A-.094]){const Te=new Qe(V,o.painted),[tt,Dt]=$(k,0,de);Te.position.set(tt,d.height,Dt),Te.castShadow=Te.receiveShadow=!0,t.add(Te)}for(let de=0;de<=12;de++){const Te=de/12,tt=d.height+.105+.18*(1-(2*Te-1)**2);v(e.timberDark,Te*M-.022,Te*M+.022,-A-.06,A+.06,tt,tt+.05)}const W=Uo.planter,R=Ba;Pa(e.painted,[...R,R[0]],W.wall,W.height),e.coir.horizontal(R,W.height-.025);const se=so(ks);se(e.painted,0,x.risers[0],-.41,.41,-.04,.005),x.risers.forEach((de,Te)=>{const tt=x.risers[Te+1]??x.end,Dt=H0*(Te+1)/x.count;se(e.painted,de,tt,-.41,.41,0,Dt),se(e.terra,de+.065,tt,-.39,.39,Dt,Dt+.004)});const re=so(y0),Z=B0.gatewayAlong,G=B0.opening/2,F=.51+B0.height;for(const de of[-1,1]){re(e.painted,Z-.15,Z+.15,de*G,de*(G+B0.pierWidth),0,F);for(let Te=0;Te<=9;Te++){const tt=Z-.95+Te*.09;re(e.ironG,tt-.01,tt+.01,de*.816,de*.842,.54,F-.08)}for(const Te of[.54,.73,1.52,F-.3,F-.1])re(e.ironG,Z-.97,Z-.12,de*.807,de*.85,Te,Te+.03)}re(e.painted,Z-.15,Z+.15,-G-B0.pierWidth,G+B0.pierWidth,F,F+B0.headHeight),re(e.painted,Z-.2,Z+.2,-G-.33,G+.33,F+B0.headHeight,F+B0.headHeight+.07);const K=Uo.gateway,[J,Ee]=K.points,qe=yo(J,Ee),Xe=so(qe),pt=yo(Uo.lane.from,Uo.lane.to),Pt=-st(pt,...J)[1]/(qe.ax*pt.cx+qe.az*pt.cz),[Tt,xt]=K.opening.map(de=>Pt+de),mt=K.pier;Xe(e.painted,0,Tt,-.125,.125,0,K.height),Xe(e.painted,xt,Us(J,Ee),-.125,.125,0,K.height);for(const de of[Tt-mt.width,xt])Xe(e.painted,de,de+mt.width,-.37/2,mt.depth/2,0,mt.height);Xe(e.painted,Tt,xt,-.125,.125,K.height,mt.height),Xe(e.painted,Tt-.46,xt+.46,-.23,.23,mt.height,mt.height+.1);for(let de=0;de<14;de++)Xe(e.ironB,xt-.042,xt,.11+de*.106,.126+de*.106,.05,1.95);for(const de of[.05,.88,1.92])Xe(e.ironB,xt-.046,xt,.11,1.51,de,de+.04)}const Ba=[...Uo.planter.ring,...R0.cap.ring.slice(1,-1).reverse()];function Ic(e){const o=Re+.3,t=Re+bs+.12,n=qo/2+.04;for(const{side:s,bays:r}of Qo){const a=(h,u,c,i,f,l,m)=>{const[p,d]=$(ye,(u+c)/2,s*(i+f)/2);h.obox(p,d,ye.ax,ye.az,c-u,f-i,l,m),l>0&&h.horizontal(At(ye,u,c,s*i,s*f),l,!1)};for(const h of r)a(e.stucco,h-n-.005,h+n+.005,o-.005,t+.005,X0-.005,5.8),a(e.stucco,h-n-.005,h+n+.005,t-.06,t+.005,0,X0);a(e.stucco,.003,1.02,o-.005,Re+1.005,X0-.005,5.76),a(e.painted,-.32,.035,Re-.115,o+.018,0,.74),a(e.painted,-.33,.048,Re-.126,o+.028,.74,.776)}}class k0{constructor(o,t,n=!0){he(this,"mats",[]);he(this,"cols",[]);this.geo=o,this.mat=t,this.cast=n}add(o,t){this.mats.push(o.clone()),this.cols.push(t.clone())}build(o){if(!this.mats.length)return null;const t=new Qa(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)t.setMatrixAt(n,this.mats[n]),t.setColorAt(n,this.cols[n]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=o,t.computeBoundingSphere(),t}}function Rs(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],t=[],n=[],s=[];for(const[h,u]of o)t.push(h,u,-Math.abs(h)*.35),n.push(h/e+.5,u),s.push(0,0,1);const r=[];for(let h=1;h<o.length-1;h++)r.push(0,h,h+1);const a=new G0;return a.setAttribute("position",new It(t,3)),a.setAttribute("normal",new It(s,3)),a.setAttribute("uv",new It(n,2)),a.setIndex(r),a.computeVertexNormals(),a}function Ea(e=.16,o=.5){const t=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],n=[],s=[];for(const[h,u]of t)n.push(h,u,-Math.abs(h)*o-u*u*.12),s.push(h/e+.5,u);const r=[];for(let h=1;h<t.length-1;h++)r.push(0,h,h+1);const a=new G0;return a.setAttribute("position",new It(n,3)),a.setAttribute("uv",new It(s,2)),a.setIndex(r),a.computeVertexNormals(),a}function Ta(e=3){const o=[],t=[],n=[];for(let r=0;r<e;r++){const a=r/e*Math.PI*2,h=o.length/3,u=[[0,0,0]];for(let c=0;c<=6;c++){const i=(c/6-.5)*1.6,f=1-Math.abs(i)*.3,l=a+i*.55;u.push([Math.cos(l)*f,Math.sin(l)*f,.25+Math.abs(i)*.1])}for(const c of u)o.push(c[0],c[2],c[1]),t.push(.5+c[0]*.5,.5+c[1]*.5);for(let c=1;c<u.length-1;c++)n.push(h,h+c,h+c+1)}const s=new G0;return s.setAttribute("position",new It(o,3)),s.setAttribute("uv",new It(t,2)),s.setIndex(n),s.computeVertexNormals(),s}function qc(e=22,o=.75){const t=[],n=[],s=[],a=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),s.push(a,a+1,a+2,a,a+2,a+3);for(let u=0;u<e;u++){const c=(u/(e-1)-.5)*Math.PI*1.25,i=Math.sin(c),f=Math.cos(c),l=o*(.94+.06*Math.cos(8.4*u)),m=t.length/3,p=x=>-x*x*(.14+.04*Math.sin(4*u))*(.6+Math.abs(c)),d=4;for(let x=0;x<=d;x++){const b=x/d,w=b*l,g=[.003,.021,.018,.014,.004][x],S=i*w,P=.55+f*w,k=p(b)+Math.abs(i)*.05*b;t.push(S-f*g,P+i*g,k,S,P,k+g*.52,S+f*g,P-i*g,k-g*.15),n.push(0,b,.5,b,1,b)}for(let x=0;x<d;x++)for(let b=0;b<2;b++){const w=m+x*3+b;s.push(w,w+1,w+4,w,w+4,w+3)}}const h=new G0;return h.setAttribute("position",new It(t,3)),h.setAttribute("uv",new It(n,2)),h.setIndex(s),h.computeVertexNormals(),h}function Rc(e=2.6,o=34){const t=[],n=[],s=[],r=c=>new U(0,e*(.42*Math.sin(c*Math.PI*.62)-.3*c*c),-c*e),a=c=>r(Math.min(1,c+.01)).sub(r(Math.max(0,c-.01))).normalize();{const i=t.length/3;for(let f=0;f<=14;f++){const l=f/14,m=r(l),p=.035*(1-l*.8);t.push(m.x-p,m.y+.01,m.z,m.x+p,m.y+.01,m.z),n.push(.45,l,.55,l)}for(let f=0;f<14;f++){const l=i+f*2;s.push(l,l+1,l+3,l,l+3,l+2)}}const h=new U(0,1,0);for(let c=0;c<o;c++){const i=.1+c/o*.88,f=r(i),l=a(i);for(const m of[-1,1]){const p=(.7*Math.sin(Math.min(1,i*1.05+.08)*Math.PI)+.14)*(.9+.2*((c*7+(m>0?3:0))%5)/5),d=new U(m*.78,.3-i*.35,0).addScaledVector(l,.5).normalize(),x=t.length/3,b=3;for(let w=0;w<=b;w++){const g=w/b,S=f.clone().addScaledVector(d,p*g).addScaledVector(h,-.22*p*g*g),P=.042*(1-g*.75);t.push(S.x-l.x*P,S.y-l.y*P,S.z-l.z*P,S.x+l.x*P,S.y+l.y*P+.004,S.z+l.z*P),n.push(0,g,1,g)}for(let w=0;w<b;w++){const g=x+w*2;s.push(g,g+1,g+3,g,g+3,g+2)}}}const u=new G0;return u.setAttribute("position",new It(t,3)),u.setAttribute("uv",new It(n,2)),u.setIndex(s),u.computeVertexNormals(),u}const Ha=new M0,Js=new fo,_n=new tr,Wn=new U,Qs=new U;function dt(e,o,t,n,s,r,a,h,u){_n.set(s,r,a,"YXZ"),Js.setFromEuler(_n),Wn.set(o,t,n),Qs.set(h,h,h),Ha.compose(Wn,Js,Qs),e.add(Ha,u)}function _t(e,o=0){return o===1?new Ie(E(e,.04,.075),E(e,.12,.2),E(e,.03,.055)):o===2?new Ie(E(e,.09,.15),E(e,.18,.27),E(e,.045,.08)):new Ie(E(e,.05,.11),E(e,.15,.27),E(e,.03,.065))}function vo(e){return new Ie(E(e,.55,.78),E(e,.015,.05),E(e,.2,.36))}function _c(e,o,t,n,s=[]){const r=new S0;r.name="foliage";const a=et(20261212),h=new k0(Rs(),e.leaves),u=new k0(Rs(.55),e.leaves),c=new k0(Rs(.7),e.leaves),i=new k0(Ta(3),e.bracts),f=new k0(Ta(5),e.bracts,!1),l=new k0(qc(),e.fronds),m=new k0(Rc(),e.fronds),p=new k0(Ea(.16),e.fronds),d=new k0(Ea(.05,.2),e.leaves,!1),x=[],b=[],w=new k0(Ta(3),e.bracts,!1),g=new k0(Rs(.5),e.bark,!1),S=new k0(Ea(.035,.15),e.leaves,!0),P=et(4242),k=new Ke,M=[],v=[],A=[],T=[],L=[],V=[],W=Math.max(.3,t),R=(y,z,I,q,j,N,H,X,ue=M)=>{const ae=Math.hypot(q-y,j-z,N-I),Me=new x0(X,H,ae,7,1,!0);Me.translate(0,ae/2,0);const Ne=new U(q-y,j-z,N-I).normalize();Me.applyQuaternion(new fo().setFromUnitVectors(new U(0,1,0),Ne)),Me.translate(y,z,I),ue.push(Me)},se=(y,z)=>.055*Math.sin(18*y.x+13*y.y+22*y.z+z),re=(y,z,I,q,j)=>{const N=new Mo(q,q>.3?2:1),H=N.getAttribute("position");for(let X=0;X<H.count;X++){const ue=new U().fromBufferAttribute(H,X),ae=1+se(ue,y);H.setXYZ(X,ue.x*ae,ue.y*ae*j,ue.z*ae)}N.translate(y,z,I),x.push(N)},Z=(y,z,I,q,j,N,H=h,X=.09,ue,ae=a)=>{re(y,z,I,q*.94,.85);const Me=Math.round(j*W);for(let Ne=0;Ne<Me;Ne++){const ke=ae()*2-1,Pe=ae()*Math.PI*2,Ae=q*(.79+.14*Math.cbrt(ae())),Oe=Math.sqrt(1-ke*ke)*Math.cos(Pe),Ge=Math.sqrt(1-ke*ke)*Math.sin(Pe),Ve=y+Oe*Ae,ot=z+ke*Ae*.85,nt=I+Ge*Ae;if(!(ot<.02))if(ue&&ae()<ue.frac)dt(ue.sc,Ve,ot,nt,ae()*6,ae()*6,ae()*6,ue.size*E(ae,.7,1.3),ue.col());else{const ht=Math.atan2(Oe,Ge);dt(H,Ve,ot,nt,Math.acos(Math.max(-1,Math.min(1,ke)))+E(ae,-.5,.5),ht+E(ae,-.6,.6),E(ae,-.6,.6),X*E(ae,.75,1.25),_t(ae,N))}}};for(const y of s){const z=y.hall?ps([h.mats,h.cols,x]):void 0;Z(y.x,y.y,y.z,y.r,Math.round(y.n*1.6),1,h,.092,y.flower==="red"?{col:()=>new Ie(.72,E(a,.01,.05),.03),frac:.14,sc:f,size:.032}:void 0),z==null||z()}const G=et(2520),F=(y,z,I,q,j,N,H,X)=>{const ue=be+(q+I)/2,[ae,Me]=$(ye,y,z),Ne=be+I+.04;R(ae,be+(y===8.25?.43:.28),Me,ae,Ne,Me,.029,.019);for(const Ve of[-1,1]){const[ot,nt]=$(ye,y+j*Ve*.45,z+N*Ve*.4);R(ae,Ne,Me,ot,ue,nt,.017,.007)}const ke=new Mo(1,4),Pe=ke.getAttribute("position"),Ae=Ve=>Math.sign(Ve)*Math.pow(Math.abs(Ve),y===8.25?.72:.51);for(let Ve=0;Ve<Pe.count;Ve++){const ot=Pe.getX(Ve),nt=Pe.getY(Ve),ht=Pe.getZ(Ve),wt=Math.sin(ot*7+nt*6+ht*5+y*z),ft=y===8.25?1+.095*wt+.075*Math.cos(10*ht-5*ot+z)+.08*nt:1+.047*wt,[bt,Ft]=$(ye,y+Ae(ot)*j*ft,z+H*nt+Ae(ht)*N*ft*(.94+.1*nt));Pe.setXYZ(Ve,bt,ue+(Ae(nt)*ft+H*ht*2)*(q-I)/2,Ft)}ke.computeVertexNormals(),x.push(ke);const Oe=new U,Ge=new U;for(let Ve=0;Ve<X*W;Ve++){const ot=Math.floor(G()*Pe.count/3)*3;Oe.fromBufferAttribute(Pe,ot).lerp(Ge.fromBufferAttribute(Pe,ot+1),G()),Oe.lerp(Ge.fromBufferAttribute(Pe,ot+2),G()**2);const nt=Math.atan2(Oe.x-ae,Oe.z-Me)+E(G,-.85,.85),ht=Math.PI/2-(Oe.y-ue)*1.8+E(G,-.7,.7),wt=So.smoothstep((Oe.y-ue)/(q-I),.11,.46),ft=_t(G,1).multiplyScalar(E(G,.55,1.22)+(Oe.y-ue)*.45);y===8.25&&ft.multiplyScalar(.57+.23*wt),ft.multiply(new Ie(.71+1.85*wt,.77+1.21*wt,.78+.24*wt)),dt(h,Oe.x,Oe.y,Oe.z,ht,nt,G()*6.28,E(G,.055,Ve%9===0?.19:.12),ft)}};F(8.25,-1,.49,1.36,.41,.42,-.065,1450),F(8.25,1,.47,1.16,.42,.47,.087,1450),F(9.55,-.91,.34,1.22,.72,.31,-.02,1300),F(10.08,.92,.35,1.37,.73,.37,.02,1550),F(11.15,-.93,.35,1.36,.73,.3,.015,1300),F(11.55,.94,.35,1.48,.68,.36,-.03,1500);const K=et(2202),[J,Ee]=$(ye,9.66,-.94),qe=be+1.99,[Xe,pt]=$(ye,9.636,-.93);R(Xe,be+.28,pt,J,qe,Ee,.055,.034);const Pt=new Xn(1,1,1,9),Tt=Pt.getAttribute("position");for(let y=0;y<Tt.count;y++){const z=Math.floor(y/2)/9;Tt.setXYZ(y,Tt.getX(y)*.043*(1-z**3),.26*z-1.06*z*z,.45*(1-(1-z)**2))}Pt.computeVertexNormals();const xt=new k0(Pt,e.fronds),mt=et(2519);for(let y=0;y<86;y++){const z=y%5===0,I=z?E(mt,-1.65,-1.16):E(mt,-.41,.18),q=y*2.4,j=E(mt,-.42,.42),N=z?E(mt,.39,.69):E(mt,.7,1.14),X=-(ye.cx*Math.sin(q)+ye.cz*Math.cos(q))*(.45*Math.cos(I)-.8*Math.sin(I)),ue=(Rt.hw-.97)/Math.max(.01,X);dt(xt,J,qe,Ee,I,q,j,Math.min(N,ue),_t(mt,2).multiplyScalar(E(mt,.32,1.02)))}for(let y=0;y<290;y++)K();for(const y of[-1,1]){const[z,I]=$(ye,y<0?11.15:11.55,y*.94),q=be+2.44;R(z,be+.25,I,z,q,I,.046,.025);for(let j=0;j<8;j++){const N=j===0,H=E(K,10,12.8),X=y*E(K,.23,1),ue=E(K,3.24,3.61),[ae,Me]=N?$(ye,y<0?10.48:11.06,y<0?-.17:.09):$(ye,H,X),Ne=N?y<0?3.5:3.38:ue;R(z,q,I,ae,Ne,Me,.021,.006),Z(ae,Ne,Me,E(K,.24,.43),240,2,h,.12,{col:()=>vo(K),frac:.027,sc:i,size:.054},K)}}const de=et(2521);for(const y of[-1,1]){const[z,I]=$(ye,y<0?11.15:11.55,y*.94),[q,j]=$(ye,y<0?10.35:10.83,y*.17),N=be+2.75;R(z,be+2.44,I,q,N,j,.018,.009);for(let H=0;H<7;H++){const X=.22+.13*H,ue=[z+(q-z)*X,N-.31*(1-X),I+(j-I)*X],ae=y<0?10.5:11,[Me,Ne]=$(ye,ae+E(de,-.32,.32),y*(.64-.79*X+E(de,-.14,.14))),ke=E(de,2.82,3.13);R(...ue,Me,ke,Ne,.008,.002);for(let Pe=0;Pe<56*W;Pe++){const Ae=E(de,.18,1);dt(h,ue[0]+Ae*(Me-ue[0]),ue[1]+Ae*(ke-ue[1]),ue[2]+Ae*(Ne-ue[2]),E(de,.3,2.95),Pe*2.4,de()*6.28,E(de,.068,.145),_t(de,2).multiplyScalar(E(de,.7,1.65)))}}}for(const y of[-1,1]){const z=Xt.a0+(y<0?1.7:1.1),[I,q]=$(ye,z,y*(Xt.path+.14)),j=be+.49;R(I,be,q,I,j,q,.032,.019);for(let N=0;N<5;N++){const[H,X]=$(ye,z+E(K,-.35,.35),y*E(K,.5,1.02)),ue=j+E(K,.08,y<0?.86:.49);R(I,j,q,H,ue,X,.014,.005),Z(H,ue,X,E(K,.18,.32),118,2,h,.115,void 0,K)}}const Te=et(3164),{from:tt,to:Dt}=t0.lane,Je=Et(Dt,[Dt[0]-tt[0],Dt[1]-tt[1]]),Ot=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],Kt=[];for(const[y,[z,I,q,j]]of Ot.entries()){const[N,H]=$(Je,-z,I),X=q+E(Te,-.04,.04);R(N,0,H,N,X,H,.078,.055);const ue=y===1||y===3;if(ue){Kt.push(new U(N,X,H));const ae=new er(.055,7,-Math.PI/2);M.push(ae.rotateX(-Math.PI/2).translate(N,X,H))}for(let ae=0;ae<19;ae++){const Me=(ae<6?.15:.66)+Te()*.61,Ne=j*E(Te,.64,1.04),ke=_t(Te,2);ue&&ke.multiplyScalar(ae<6?.71:.52),dt(l,N,X,H,-Me,2.4*ae+y,.19*Math.sin(3*y+ae),Ne,ke)}}const Yt=et(28002967);for(const{x:y,y:z,z:I}of Kt){const q=Yt()*Math.PI*2;for(let j=0;j<24;j++){const N=j/23,H=1.07+1.43*N+E(Yt,-.18,.18),X=q+2.4*j+E(Yt,-.24,.24),ue=E(Yt,-.5,.5),ae=E(Yt,.33,.435),Me=_t(Yt,2).multiplyScalar(E(Yt,.37,.65));Me.r*=1+.37*N,dt(l,y,z,I,-H,X,ue,ae,Me)}}for(const y of[-1,1])for(const z of[1.3,2.2,4.7,5.6,6.5,7.4]){const[I,q]=$(Bt,z,y*.97);for(const j of[-.23,0,.23])for(let N=0;N<32;N++)dt(p,I+j*Bt.ax,.313,q+j*Bt.az,-E(Te,.18,1.35),2.4*N,0,E(Te,.25,.49),_t(Te,2).multiplyScalar(N%4?1:2.4))}const kt=mn.trees[0],[rt,$t]=kt.point,U0=ps([h.mats,h.cols,x]);Z(rt,1.65,$t,.65,820,1,h,.08),U0(),L.push({x:rt,z:$t,r:.14});const g0=(y=!1)=>ps([...[h,u,c,i,f,l,m,p,d,w,g,S].flatMap(z=>[z.mats,z.cols]),...y?[]:[L,V],x,b,M,A,T,k.idx]),J0=o.beds;for(let y=0;y<J0.length;y++){const z=J0[y];if(z.width<.3)continue;const[I,q]=st(A0,z.x,z.z),j=I>.7&&I<2.2&&q<0&&q>-1.55,[N,H]=st(ye,z.x,z.z),ue=z.lane==="elena-north"&&Math.abs(N+2.86)<.12&&Math.abs(H)<2.42?g0(!0):z.lane==="cervantes"&&(j||qa(z.x,z.z))?g0():void 0,ae=J0[y-1];ae&&ae.lane===z.lane&&Math.hypot(ae.x-z.x,ae.z-z.z)<.9;const Me=Math.floor(z.s/6.5)+(z.nx>0?100:0),Ne=et(Me*7919+z.lane.length*31)(),ke=z.width;{const Pe=Math.min(.42,ke*.55),Ae=[new Ie(.85,.8,.72),new Ie(.75,.22,.42),new Ie(.45,.3,.75),new Ie(.9,.55,.08)][Math.floor(et(Me*31+7)()*4)];ke>.8&&y%3===1&&Z(z.x,.45,z.z,Math.min(.5,ke*.4),180,0,h,.08),Z(z.x,.18,z.z,Pe,150,0,h,.07,{col:()=>Ae.clone().multiplyScalar(E(a,.8,1.1)),frac:.16,sc:f,size:.026})}{const Pe=z.lane==="garden"?be:0,Ae=-z.nz,Oe=z.nx;if(y%2===0&&ke>.35){const Ve=new Fs(1,12,6,0,Math.PI*2,0,Math.PI/2);Ve.scale(Math.min(.6,ke*.6),.2+.06*P(),.45),Ve.rotateY(Math.atan2(z.nx,z.nz)),Ve.translate(z.x,Pe+.08,z.z),b.push(Ve);const ot=et(y*977+Me)();if(ot<.5){const nt=Math.min(.62,ke*.5)*E(P,.85,1.15);if(Z(z.x,Pe+.14+nt*.75,z.z,nt,560,0,h,.095,P()<.35?{col:()=>new Ie(.9,.86,.8),frac:.06,sc:f,size:.02}:void 0,P),z.lane==="elena-north"&&z.nx<0&&Math.abs(z.s-29.25)<.1){const ht=et(2461),wt=new U(0,1,0);for(let ft=0;ft<Math.round(560*Math.sqrt(W));ft++){const bt=E(ht,-.63,1),Ft=ht()*Math.PI*2,o0=Math.sqrt(1-bt*bt),s0=new U(o0*Math.cos(Ft),bt,o0*Math.sin(Ft)),h0=s0.clone().multiplyScalar(.94*nt);h0.multiplyScalar(.94+se(h0,z.x));const Ro=new U(z.x+h0.x,Pe+.14+nt*.75+.85*h0.y,z.z+h0.z);for(let $0=0;$0<4;$0++){const Q0=Ft+2.4*$0,es=s0.clone().add(new U(.71*Math.cos(Q0),E(ht,-.28,.68),.71*Math.sin(Q0))).normalize();Js.setFromUnitVectors(wt,es).multiply(new fo().setFromAxisAngle(wt,ht()*Math.PI)),Qs.setScalar(E(ht,.082,.132)),u.add(Ha.compose(Ro,Js,Qs),_t(ht,1).multiplyScalar(E(ht,.72,1.62)))}}}}else if(ot<.72){const nt=ot>.56,ht=Math.round(120*W);for(let wt=0;wt<ht;wt++){const ft=P()*Math.PI*2,bt=Math.sqrt(P())*Math.min(.32,ke*.4),Ft=z.x+Math.cos(ft)*bt,o0=z.z+Math.sin(ft)*bt,s0=E(P,.5,.9)*(1-bt*.8),h0=new Ie(E(P,.12,.2),E(P,.2,.28),E(P,.12,.18));dt(S,Ft,Pe+.1,o0,E(P,-.35,.35)+(bt>.2?.2:0),P()*6.3,E(P,-.3,.3),s0,h0),nt&&P()<.45&&dt(f,Ft+E(P,-.03,.03),Pe+.1+s0*.95,o0+E(P,-.03,.03),P()*6,P()*6,P()*6,.022,new Ie(E(P,.32,.42),E(P,.2,.26),E(P,.62,.78)))}}else{for(let ht=0;ht<16;ht++){const wt=ht/16*Math.PI*2+P()*.3,ft=ht<5?E(P,.15,.4):E(P,.6,1.15),bt=new Ie(E(P,.17,.22),E(P,.26,.32),E(P,.22,.27));dt(p,z.x,Pe+.16,z.z,-ft,wt,0,E(P,.75,1),bt)}L.push({x:z.x,z:z.z,r:.3})}}const Ge=Math.round(E(P,2,6)*W);for(let Ve=0;Ve<Ge;Ve++){const ot=ke/2+.16+Math.pow(P(),2)*.4,nt=E(P,-.35,.35),ht=z.x-z.nx*ot+Ae*nt,wt=z.z-z.nz*ot+Oe*nt;P()<.7?dt(w,ht,Pe+.004,wt,-Math.PI/2+E(P,-.2,.2),P()*6.3,0,E(P,.025,.04),vo(P)):dt(g,ht,Pe+.006,wt,-Math.PI/2+E(P,-.25,.25),P()*6.3,0,E(P,.05,.08),new Ie(E(P,.45,.6),E(P,.3,.4),E(P,.12,.18)))}}if(Ne<.2){const Pe=.75+.35*et(Me*13)(),Ae=new ds(.62,Pe,Math.min(ke,.95)*.9);Ae.lookAt(new U(z.nx,0,z.nz)),Ae.translate(z.x,Pe/2,z.z),x.push(Ae);const Oe=340;for(let Ge=0;Ge<Oe*W;Ge++){const Ve=a(),ot=E(a,-.3,.3),nt=Math.min(ke,.95)*.45,ht=Ve<.35?E(a,-nt,nt):(Ve<.7?-1:1)*(nt-.002),wt=z.x-z.nz*ot+z.nx*ht,ft=z.z+z.nx*ot+z.nz*ht,bt=Ve<.35?Pe-.002:E(a,.05,Pe);dt(u,wt,bt,ft,E(a,-1.5,1.5),a()*6.3,E(a,-1,1),.065*E(a,.8,1.2),_t(a,1))}}else if(Ne<.62){if(y%2===0){const Pe=Math.min(.55,ke*.55),Ae=Ne<.52;Z(z.x,Pe*.95,z.z,Pe,160,0,h,.07,Ae?{col:()=>new Ie(E(a,.3,.4),E(a,.45,.55),E(a,.75,.9)),frac:.22,sc:f,size:.018}:{col:()=>new Ie(.75,E(a,.02,.06),.04),frac:.08,sc:f,size:.025})}}else if(Ne<.8){if(y%2===0){const Pe=Math.round(16*W);for(let Ae=0;Ae<Pe;Ae++){const Oe=a()*Math.PI*2,Ge=E(a,.3,1.1);dt(c,z.x+E(a,-.2,.2),E(a,.05,.3),z.z+E(a,-.2,.2),-Ge,Oe,0,E(a,.22,.38),_t(a,0))}}}else if(Ne<.88&&y%6===0&&ke>.6){for(let Pe=0;Pe<3;Pe++){const Ae=Pe/3*Math.PI*2+a(),Oe=E(a,.38,.5);Z(z.x+Math.cos(Ae)*.22,Oe*.95+E(a,0,.25),z.z+Math.sin(Ae)*.22,Oe,200,0,h,.075,{col:()=>new Ie(.9,.86,.78),frac:.05,sc:f,size:.02})}L.push({x:z.x,z:z.z,r:.35})}else Z(z.x,.18,z.z,.3,90,0,h,.07);ue==null||ue()}const yt=(y,z=v)=>{const I=new ys(y.map(([Me,Ne,ke])=>{const[Pe,Ae]=$(ye,Me,Ne);return new U(Pe,ke,Ae)})),q=I.getLength(),j=y.length*3,N=10,H=new xs(I,j,1,N),X=H.getAttribute("position"),ue=H.getAttribute("normal"),ae=new U;for(let Me=0;Me<=j;Me++){const Ne=Me/j;I.getPointAt(Ne,ae);const ke=I.getUtoTmapping(Ne,Ne*q)*(y.length-1),Pe=Math.min(y.length-2,Math.floor(ke)),Ae=So.lerp(y[Pe][3],y[Pe+1][3],ke-Pe);for(let Oe=0;Oe<=N;Oe++){const Ge=Me*(N+1)+Oe,Ve=Ae*(1+.075*Math.sin(6*Math.PI*Oe/N+3*Ne));X.setXYZ(Ge,ae.x+Ve*ue.getX(Ge),ae.y+Ve*ue.getY(Ge),ae.z+Ve*ue.getZ(Ge))}}return z.push(H),I},C=[],B=y=>yt(y.map(([z,I,q,j])=>{const[N,H]=st(ye,rt+z,$t+I);return[N,H,q,j]}),C);B([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022]]);const O=et(23422540);for(let y=0;y<7;y++){const z=y*2.4,I=Math.sin(z),q=Math.cos(z);y<3&&B([[0,.006,.228,.028],[I*.075,q*.075,.119,.026],[I*.125,q*.125,.067,.009]]);const j=E(O,1.42,1.68);B([[.014,.01,1.01+y*.018,.033],[I*.148,q*.148,1.18+y*.024,.021],[I*.32,q*.32,j,.008]])}const Q=new Mo(1,5),oe=Q.getAttribute("position");for(let y=0;y<oe.count;y++){const z=oe.getX(y),I=oe.getY(y),q=oe.getZ(y),j=.475+.024*Math.sin(10*z+4*q)+.017*Math.cos(13*q-7*I)+.03*I;oe.setXYZ(y,rt+z*j,1.71+I*j*.91,$t+q*j)}x.push(Q);const Y=new U,ee=new U;for(let y=0;y<Math.round(650*W);y++){const z=3*Math.floor(O()*oe.count/3);Y.fromBufferAttribute(oe,z).lerp(ee.fromBufferAttribute(oe,z+1),O()),Y.lerp(ee.fromBufferAttribute(oe,z+2),1-Math.sqrt(O()));const I=Math.atan2(Y.x-rt,Y.z-$t),q=Math.acos(So.clamp((Y.y-1.71)/.48,-1,1)),j=Y.clone().add(new U(Y.x-rt,Y.y-1.71,Y.z-$t).normalize().multiplyScalar(E(O,.044,.103)));R(Y.x,Y.y,Y.z,j.x,j.y,j.z,.005,.002,C);for(let N=0;N<4;N++){ee.lerpVectors(Y,j,(N+1)/4);const H=_t(O,2).multiplyScalar(E(O,.61,1.44));H.r*=1.38,dt(h,ee.x,ee.y,ee.z,q+E(O,-.85,.85),I+E(O,-1.1,1.1),O()*6.28,E(O,.056,.091),H)}}const le=et(2538);for(let y=0;y<22;y++){const z=2.45-y*.228,[I,q]=$(ye,-2.49+.01*z,z),j=E(le,.275,.33);R(I,0,q,I,j,q,.022,.012,v),Z(I,j,q,.166,91,1,u,.061,void 0,le);const[N,H]=$(ye,-3.18+.01*z,z);R(N,0,H,N,.145,H,.014,.007,v),Z(N,E(le,.135,.235),H,.17,48,1,h,.081,void 0,le)}const fe=et(22032),[pe,ge]=$(ye,-2.96,.36);for(let y=0;y<8;y++){const z=E(fe,-3.05,-2.82),I=.045+y*.084,[q,j]=$(ye,z,I),N=E(fe,.68,.85)-.28*Math.abs(I-.38);R(pe,0,ge,q,N,j,.017,.006,v);for(let H=0;H<3;H++){const X=.33+H*.23,[ue,ae]=$(ye,z+E(fe,-.055,.078),I+E(fe,-.045,.045)),Me=N*X+.105;R(pe+(q-pe)*X,N*X,ge+(j-ge)*X,ue,Me,ae,.006,.002,v),Z(ue,Me,ae,E(fe,.112,.156),52,H===2?2:1,h,.084,void 0,le)}}{((q,j,N,H,X)=>{for(let ue=0;ue<X*W;ue++){const ae=P()*j,Ne=(P()<.5?-1:1)*(N-.03-Math.pow(P(),3)*.4),ke=q.ox+q.ax*ae+q.cx*Ne,Pe=q.oz+q.az*ae+q.cz*Ne;P()<.62?dt(w,ke,H+.006,Pe,-Math.PI/2+E(P,-.45,.45),P()*6.3,E(P,-.3,.3),E(P,.04,.065),vo(P).multiplyScalar(E(P,.85,1.25))):dt(g,ke,H+.012,Pe,-Math.PI/2+E(P,-.6,.6),P()*6.3,E(P,-.6,.6),E(P,.07,.11),new Ie(E(P,.42,.58),E(P,.28,.38),E(P,.1,.16)))}})(Lt,r0,St,it,64);const z=et(60613);((q,j,N,H,X,ue)=>{for(let ae=0;ae<ue;ae++){const Me=E(z,j,N),ke=(ae%2===0?-1:1)*(H-E(z,.28,.8)),Pe=Math.round(E(z,7,15));for(let Ae=0;Ae<Pe;Ae++){const Oe=Math.pow(z(),.7)*E(z,.16,.32),Ge=z()*Math.PI*2,Ve=Me+Math.cos(Ge)*Oe*1.6,ot=Math.max(-H+.22,Math.min(H-.22,ke+Math.sin(Ge)*Oe)),nt=q.ox+q.ax*Ve+q.cx*ot,ht=q.oz+q.az*Ve+q.cz*ot;if(z()<.72)dt(w,nt,X+.006+Ae*4e-4,ht,-Math.PI/2+E(z,-.3,.3),z()*6.3,E(z,-.25,.25),E(z,.075,.11),vo(z).multiplyScalar(E(z,1,1.3)));else{const ft=z()<.5?new Ie(E(z,.5,.62),E(z,.33,.42),E(z,.1,.15)):new Ie(E(z,.32,.42),E(z,.2,.26),E(z,.08,.12));dt(g,nt,X+.02,ht,-Math.PI/2+E(z,-.7,.7),z()*6.3,E(z,-.9,.9),E(z,.11,.16),ft)}}}})(Lt,1,r0-.3,St,it,3)}for(const y of o.climbers){const z=y.q[0]-y.p[0],I=y.q[1]-y.p[1],q=Math.hypot(z,I);if(q<1)continue;const j=z/q,N=I/q,[H,X]=L0(...y.p),ue=H>29&&H<29.6&&X<-1.7&&X>-2.1,ae=H>8&&H<26.1&&Math.abs(X)<2.3||ue?g0():void 0,[Me,Ne]=st(ye,...y.p),ke=Math.hypot(Me+3.384,Ne-2.459)<.05&&Math.abs(q-17.1)<.05&&Math.abs(y.top-1.95)<.01,Pe=Math.max(1,Math.floor(q/3.2));for(let Ae=0;Ae<Pe;Ae++){if(a()>.8&&y.base===void 0)continue;const Oe=(Ae+.5)*(q/Pe)+(y.base===void 0?E(a,-.6,.6):0),Ge=y.base===void 0?E(a,1.4,2.6):q,Ve=y.p[0]+j*(y.stemAt??Oe)+y.n[0]*.12,ot=y.p[1]+N*(y.stemAt??Oe)+y.n[1]*.12;if(n(Ve,ot,.05))continue;const nt=ke&&Ae===0?g0():void 0,ht=0;R(Ve-y.n[0]*.06,ht,ot-y.n[1]*.06,Ve-y.n[0]*.04,y.top*.7,ot-y.n[1]*.04,.045,.028);for(let ft=0;ft<2;ft++){const bt=E(a,-.5,.5);a(),R(Ve-y.n[0]*.04,y.top*.45,ot-y.n[1]*.04,Ve+j*bt-y.n[0]*.03,y.top-E(a,.3,.6),ot+N*bt-y.n[1]*.03,.018,.01)}const wt=Math.round(Ge*62*W);for(let ft=0;ft<wt;ft++){const bt=E(a,-.5,.5)*Ge,Ft=Math.pow(a(),.7),o0=y.top+.2-Ft*(y.base===void 0?Math.min(2.4,y.top*.85):y.top-y.base)*(.55+.45*Math.cos(bt*1.4));if(o0<.25)continue;const s0=.08+E(a,0,.3)*(1-Ft*.6)+(o0>y.top-.25?E(a,-.35,.05):0),h0=E(a,.14,.26),Ro=a(),$0=Math.round(E(a,14,26)),Q0=vo(a);Ro<.25&&Q0.setRGB(E(a,.42,.55),E(a,.01,.03),E(a,.08,.14));for(let es=0;es<$0+14;es++){const cn=E(a,-1,1)*h0,E1=E(a,-1,.6)*h0,ln=E(a,-.4,1)*h0,ha=y.p[0]+j*(Oe+bt+cn)+y.n[0]*(s0+ln),zs=o0+E1,fa=y.p[1]+N*(Oe+bt+cn)+y.n[1]*(s0+ln);if(!(zs<.15)&&!(n(ha,fa,-.05)&&zs<2))if(es<$0){const T1=Q0.clone().multiplyScalar(E(a,.8,1.15));dt(i,ha,zs,fa,a()*6,a()*6,a()*6,E(a,.045,.07),T1)}else dt(h,ha,zs,fa,a()*6,a()*6,a()*6,E(a,.08,.12),_t(a,1))}}for(const ft of[1.2,2,2.8]){if(y.base!==void 0||ft>y.top-.15||ft<ht+.3)continue;const bt=y.p[0]+j*Oe+y.n[0]*.035,Ft=y.p[1]+N*Oe+y.n[1]*.035;k.obox(bt,Ft,j,N,Ge+.4,.008,ft-.004,ft+.004)}nt==null||nt(),V.push({x:Ve,z:ot,kind:"cicada"})}if(ke){const Ae=et(2203),Oe=et(22033),Ge=(Ve,ot,nt=!1)=>{const ht=yt(Ve.map(([wt,ft],bt)=>{const[Ft,o0]=st(ye,y.p[0]+j*wt+y.n[0]*.094,y.p[1]+N*wt+y.n[1]*.094);return[Ft,o0,ft,ot*.77**bt]}));for(let wt=1;wt<Ve.length;wt++)if(!(Ve[wt][1]<.9))for(let ft=0;ft<4;ft++){const bt=ht.getPoint((wt-1+(ft+.85)/4)/(Ve.length-1)),Ft=(ft%2?-1:1)*E(Oe,.065,.19),o0=E(Oe,.032,.125),s0=bt.clone().add(new U(j*Ft+y.n[0]*o0,E(Oe,-.14,.09),N*Ft+y.n[1]*o0));R(bt.x,bt.y,bt.z,s0.x,s0.y,s0.z,.004,.0015,v);for(let h0=0;h0<Math.round(17*W);h0++){const{x:Ro,y:$0,z:Q0}=bt.clone().lerp(s0,Ae());nt&&h0%5===0&&dt(i,Ro,$0,Q0,Ae()*6,Ae()*6,Ae()*6,.063,vo(Ae)),dt(h,Ro,$0,Q0,E(Ae,.2,2.9),Ae()*6.28,Ae()*6.28,E(Ae,.082,.153),_t(Ae,1).multiplyScalar(E(Ae,.4,.95)))}}};Ge([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),Ge([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),Ge([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),Ge([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),Ge([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),Ge([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),Ge([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),Ge([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),Ge([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),Ge([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),Ge([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}ae==null||ae()}const D=(y,z,I,q,j)=>{if(n(y,z,.3))return;const N=et(Math.round(y*1009+z*1709)),H=et(Math.round(z*1777+y*379)),X=new U(y+E(N,-.14,.14),I*.49,z+E(N,-.14,.14));R(y,0,z,X.x,X.y,X.z,.16,.11);const ue=j?6:5;for(let ae=0;ae<=ue;ae++){const Me=ae*2*Math.PI/ue+E(N,-.25,.25),Ne=ae===ue?0:q*E(N,.36,.52),ke=new U(y+Math.cos(Me)*Ne,I*(ae===ue?.87:E(N,.65,.78)),z+Math.sin(Me)*Ne);R(X.x,X.y,X.z,ke.x,ke.y,ke.z,.084,.043);for(let Pe=0;Pe<6;Pe++){const Ae=Me+Pe*2.4,Oe=q*E(N,.11,.27),Ge=ke.clone().add(new U(Oe*Math.cos(Ae),q*E(N,-.025,.21),Oe*Math.sin(Ae)));R(ke.x,ke.y,ke.z,Ge.x,Ge.y,Ge.z,.034,.012);const Ve=q*E(N,.14,.21);re(Ge.x,Ge.y,Ge.z,Ve*.82,.84);for(let ot=0;ot<18;ot++){const nt=ot*2.4+Ae,ht=(ot+.5)/9-1,wt=Math.sqrt(1-ht*ht),ft=new U(Math.cos(nt)*wt,ht*.84,Math.sin(nt)*wt).multiplyScalar(Ve),bt=Ge.clone().addScaledVector(ft,.53),Ft=Ge.clone().add(ft);R(Ge.x,Ge.y,Ge.z,Ft.x,Ft.y,Ft.z,.011,.004);for(let o0=0;o0<Math.ceil(6+6*W);o0++){const s0=Ft.clone().lerp(bt,H()*.42);dt(h,s0.x,s0.y,s0.z,E(H,.55,2.25),Math.PI/2-nt+E(H,-1.35,1.35),E(H,-.75,.75),E(H,.1,.18),_t(H,Pe%3===0?2:0))}}}}L.push({x:y,z,r:.3}),V.push({x:y,z,kind:"cicada"})},_=(y,z,I)=>{const q=y+E(a,-.4,.4),j=z+E(a,-.4,.4);R(y,0,z,q,I,j,.26,.2,A),R(q,I-.6,j,q,I+.15,j,.3,.34,A);const N=26;for(let H=0;H<N;H++){const X=H%3===0,ue=X?E(a,.35,.75):E(a,-.45,.1),ae=H*2.399+a()*.25;dt(m,q,I+(X?.12:0),j,ue,ae,E(a,-.15,.15),(X?.75:1)*E(a,.9,1.15),_t(a,2))}L.push({x:y,z,r:.35})},ne=(y,z,I)=>{R(y,0,z,y,I*.3,z,.12,.1);const q=new x0(.06,.5,I-.7,10,6),j=q.getAttribute("position");for(let H=0;H<j.count;H++){const X=j.getY(H)/(I-.7)+.5,ue=Math.sin(Math.min(1,(1-X)*1.25)*Math.PI*.5)*.5+.04,ae=Math.atan2(j.getZ(H),j.getX(H)),Me=ue*(.9+.15*Math.sin(ae*5+X*9));j.setXYZ(H,Math.cos(ae)*Me,j.getY(H),Math.sin(ae)*Me)}q.computeVertexNormals(),q.translate(y,.7+(I-.7)/2,z),x.push(q);const N=Math.round(1700*W);for(let H=0;H<N;H++){const X=a(),ue=.6+X*(I-.6),ae=.55*Math.sin(Math.min(1,(1-X)*1.25)*Math.PI*.5)*(.85+.25*a())+.05,Me=a()*Math.PI*2;dt(u,y+Math.cos(Me)*ae,ue,z+Math.sin(Me)*ae,E(a,-1.2,0),Me+Math.PI/2,E(a,-.5,.5),E(a,.13,.18),_t(a,1))}},[me,te]=$(ye,-2.93,-.24);if(!n(me,te,.3)){const y=et(22031);yt([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),yt([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);const z=et(22034);for(const I of[-1,1]){const q=I<0?-.88:.36,j=I<0?2.24:2.56;for(let N=0;N<5;N++){const H=E(y,-3.05,-2.42),X=I*(.32+N*.29),ue=E(y,2.71,3.16),ae=yt([[-2.86,q,j,.033],[(H-2.86)/2,q*.45+X*.55,j+(ue-j)*.37,.021],[H,X,ue,.008]]),[Me,Ne]=$(ye,H,X);Z(Me,ue,Ne,E(y,.26,.41),162,1,h,.155,void 0,z);const ke=ae.getPoint(.64),[Pe,Ae]=$(ye,H+.115,X+I*.09),Oe=Math.max(2.45,ue-.28);R(ke.x,ke.y,ke.z,Pe,Oe,Ae,.014,.003,v),Z(Pe,Oe,Ae,E(y,.124,.195),59,1,h,.14,void 0,z)}}}D(-149.3,37,4.6,2.6,!0),D(-147.2,42.8,4.2,2.4,!0),D(-168.46,11.7,6,3.4,!1),D(-163,15.9,5.2,3,!1),D(-175.35,7,4.4,3,!0),D(-158.37,62.56,4,2.2,!0),D(-139,47,5,3,!1),D(-166.5,79.7,4.2,2.4,!0);const xe=g0();_(-188.4,75.6,9),xe();for(const[y,z,I]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])_(y,z,I);for(const[y,z,I]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])ne(y,z,I);const Ce=(y,z,I)=>{for(let j=0;j<34;j++){const N=j/34,H=.15+N*1.15,X=new Ie(E(a,.1,.14),E(a,.2,.25),E(a,.15,.19));dt(p,y,.04,z,-H,j*2.399+a()*.2,0,I*(1.05-N*.45)*E(a,.9,1.1),X)}L.push({x:y,z,r:.35*I+.2})},$e=(y,z,I=1)=>{for(let q=0;q<12;q++){const j=a()*6.3,N=E(a,.1,.6);R(y,0,z,y+Math.sin(j)*Math.sin(N)*.5*I,Math.cos(N)*.5*I,z+Math.cos(j)*Math.sin(N)*.5*I,.012*I,.01*I),dt(p,y+Math.sin(j)*Math.sin(N)*.5*I,Math.cos(N)*.5*I,z+Math.cos(j)*Math.sin(N)*.5*I,-N-.2,j,E(a,-.3,.3),E(a,.5,.75)*I,_t(a,0))}for(let q=0;q<4;q++){const j=y+E(a,-.25,.25),N=E(a,.85,1.1)*I,H=z+E(a,-.25,.25);R(y,0,z,j,N,H,.009*I,.005*I),dt(f,j,N,H,0,a()*6,1.4,.06,new Ie(.8,.28,.03))}L.push({x:y,z,r:.4})};_(-169.9,11.6,5.4),_(-169.7,28.4,4.3),$e(-178.87,26.5,2.4),$e(-178.15,26.19,2.1),$e(-172.2,28.4),Ce(-178,28.1,.75),Ce(-183.1,12.5,.9),Ce(-169.4,12.2,.7);const ie=(y,z,I,q,j,N,H=0)=>{const X=Math.hypot(I-y,q-z),ue=(I-y)/X,ae=(q-z)/X,Me=new ds(X-H,j-.08,N-.1);Me.rotateY(-Math.atan2(ae,ue)),Me.translate((y+I-H*ue)/2,(j-.08)/2,(z+q-H*ae)/2),x.push(Me);const Ne=Math.round(X*N*260*W);for(let ke=0;ke<Ne;ke++){const Pe=E(a,0,X-H),Ae=a();let Oe=E(a,-.5,.5)*N,Ge=E(a,.05,j);Ae<.4?Ge=j+E(a,-.04,.02):Oe=(Ae<.7?-.5:.5)*N+E(a,-.03,.03),dt(u,y+ue*Pe-ae*Oe,Ge,z+ae*Pe+ue*Oe,E(a,-1.5,1.5),a()*6.3,E(a,-1,1),.07*E(a,.8,1.2),_t(a,1))}for(let ke=.3;ke<X-H;ke+=.6)L.push({x:y+ue*ke,z:z+ae*ke,r:N*.5+.05})};for(const[y,z,I]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){ie(...$(Vt,y,1.23),...$(Vt,z,1.23),I,.59);for(let q=y+.28;q<z;q+=.47){const[j,N]=$(Vt,q,1.11);Z(j,I-.1,N,.24,95,0,h,.072,{col:()=>new Ie(.36,.45,.84),frac:.24,sc:f,size:.043})}}for(const y of[-1,1]){const z=$(Bt,-.3,y*1.6),I=$(Bt,-3.7,y*1.6);ie(...z,...I,y>0?1.1:.74,.68)}ie(Ze.x0+.6,Ze.z1-.55,Ze.x1-2.2,Ze.z1-.55,.85,.7),ie(Ze.x0+.5,Ze.z0+.8,Ze.x0+.5,Ze.z1-2.6,.95,.7),ie(Ze.x0+1.2,Ze.z0+.5,Ze.x1-3,Ze.z0+.5,.8,.6);{const y=Math.round(9e3*W);for(let z=0;z<y;z++){const I=E(a,Ze.x0+.9,Ze.x1-.3),q=E(a,Ze.z0+.9,Ze.z1-1);if(La(I,q))continue;const j=new Ie(E(a,.05,.1),E(a,.12,.2),E(a,.025,.045));dt(d,I,0,q,E(a,-.35,.35),a()*6.3,E(a,-.3,.3),E(a,.06,.11),j)}}for(const y of mn.trees.slice(1)){const[z,I]=y.point;R(z,0,I,z,y.trunk+.54,I,.065,.04),Z(z,y.trunk+y.crownHeight/2,I,y.crown/2,960,1,h,.076),L.push({x:z,z:I,r:.15})}for(const y of to.cypresses)ne(y.at[0],y.at[1],y.height);for(const y of gs.planters){const z=(y.o[0]+y.o[1])/2;ie(...$(A0,y.s[0],z),...$(A0,y.s[1],z),y.planting.height,.34);for(let I=y.s[0]+.2;I<y.s[1];I+=.37){const[q,j]=$(A0,I,z),N=y.id==="elena-south-east-bed-mouth"&&I<1.8,H=E(Te,1.14,1.38);Z(q,N?H-.075:H,j,N?.159:.245,126,0,h,.068,{col:()=>new Ie(.85,.15,.025),frac:.12,sc:f,size:.044})}}for(const y of Zs){const[z,I,q,j]=y;for(let N=0;N<3800*W;N++){const H=a(),X=a(),ue=ae=>(1-X)*(z[ae]+(I[ae]-z[ae])*H)+X*(j[ae]+(q[ae]-j[ae])*H);dt(d,ue(0),.098,ue(1),E(a,-.38,.38),a()*6.28,0,E(a,.035,.076),_t(a,2))}}for(const y of[-1,1]){const[z,I]=$(qt,-1.55,y*1.34);for(let N=0;N<24;N++)dt(c,z,it+.08,I,-E(Te,.14,.83),N*2.4,0,E(Te,.65,1.42),_t(Te,0));const[q,j]=$(qt,m0-1.65,y*.83);k.obox(q,j,1,0,.013,.013,2.82,3.46),Z(q,2.78,j,.36,325,1,h,.075);for(let N=0;N<6;N++){const H=N*2.39;for(let X=0;X<11;X++)dt(h,q+Math.cos(H)*.22,2.73-X*.05,j+Math.sin(H)*.22,2.1,H+X,0,.135,_t(Te,0))}}_(-122.57,81.95,7.1),D(-138.07,82.45,4.3,2.2,!0),D(-142.07,86.45,5.7,3.4,!1),D(-139.07,98.45,5.5,2.6,!1);for(const[y,z]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])$e(y,z,2.6);ie(-138.64,90.42,-134.84,98.71,1.44,.8);for(let y=0;y<32;y++){const z=y/32,I=-138.39+z*3.68,q=90.36+z*8.22;Z(I,E(Te,1.27,1.48),q,E(Te,.21,.32),90,1,h,.085,{col:()=>new Ie(.71,.024,.04),frac:.085,sc:f,size:.057})}ie(-134.96,98.59,-136.61,99.59,1.42,.66);for(let y=0;y<9;y++)Z(-134.95-y*.2,1.37,98.66+y*.12,.235,80,1,h,.08,{col:()=>new Ie(.71,.024,.04),frac:.09,sc:f,size:.055});ie(-135.95,83.3,-125,82.1,1.15,.65),ie(-124.9,82.1,-118.3,83.5,1.14,.69),ie(-118.2,86.22,-117.1,93.57,1.04,.85),ie(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[y,z]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])$e(y,z,2.38);D(-112.4,84.9,5.7,3.3,!1),_(-111.8,89.3,8.7),ne(-115.2,86.8,5.4);const ce=et(23612202);for(const y of[-1,1]){const z=(H,X,ue)=>{const[ae,Me]=$(ye,Xt.a0+H,y*X);return[ae,be+ue,Me]},I=z(.58,1.18,0),q=z(.26,1.09,1.19),j=z(.205,.99,2.28);R(...I,...q,.031,.019),R(...q,...j,.019,.013);const N=y>0?6:3;for(let H=0;H<N;H++){const X=.24+.77*H/(N-1),ue=y>0&&(H===2||H===4||H===5),ae=z(.095,X+.08,2.47+ce()*.055),Me=z(-.21,X,ue?2.74+ce()*.26:2.45+ce()*.12);R(...j,...ae,.01,.007),R(...ae,...Me,.007,.004);const Ne=z(-.25,X-.08,Me[1]-be-.16);R(...Me,...Ne,.004,.002);for(const[ke,Pe]of[[ae,Me],[Me,Ne]])for(let Ae=0;Ae<29*W;Ae++){const Oe=ce(),Ge=ke[0]+Oe*(Pe[0]-ke[0]),Ve=ke[1]+Oe*(Pe[1]-ke[1]),ot=ke[2]+Oe*(Pe[2]-ke[2]);dt(h,Ge,Ve,ot,ce()*3,Ae*2.4,ce()*6,E(ce,.064,.125),_t(ce,1).multiplyScalar(E(ce,.78,1.68))),ue&&Ae%4===0&&dt(i,Ge,Ve,ot,ce()*6,ce()*6,ce()*6,.078,vo(ce))}}}const ve=et(2361),Se=(y,z,I=.065)=>{const[q,j]=$(ye,Xt.a1-I,y);return[q,be+z,j]},ze=Se(-.74,.65),We=Se(-.49,1.06);R(...Se(-1.09,0,.2),...ze,.026,.018),R(...ze,...We,.018,.012);for(const y of[-.96,-.69,-.38,-.16,.31,.72,.94]){const z=Se(y*.78-.13,E(ve,1.43,1.89)),I=Se(y,E(ve,1.94,2.24),.1);R(...We,...z,.008,.005),R(...z,...I,.005,.002);for(let q=0;q<42*W;q++){const j=ve(),N=z[0]+j*(I[0]-z[0]),H=z[1]+j*(I[1]-z[1]),X=z[2]+j*(I[2]-z[2]);dt(h,N,H,X,ve()*3,q*2.4,ve()*6,E(ve,.055,.098),_t(ve,1))}}const De=(y,z,I,q,j,N,H)=>{const X=z<0||y<0,ue=X?.138:.385,ae=et(H),Me=new Mo(1,3),Ne=Me.getAttribute("position"),ke=Ge=>Math.sign(Ge)*Math.pow(Math.abs(Ge),X?.47:.86),Pe=ue+j*.42;for(let Ge=0;Ge<Ne.count;Ge++){const Ve=Ne.getX(Ge),ot=Ne.getY(Ge),nt=Ne.getZ(Ge),ht=Math.sin(8*Ve+4*ot+12*nt+H),wt=z+q*ke(nt),[ft,bt]=$(Je,-y+I*ke(Ve)+.0101*wt,wt);Ne.setXYZ(Ge,ft,Pe+j*ke(ot)*(.58+.045*ht),bt)}Me.computeVertexNormals(),x.push(Me);const Ae=new U,Oe=new U;for(let Ge=0;Ge<N*W;Ge++){const Ve=3*Math.floor(ae()*Ne.count/3);if(Ae.fromBufferAttribute(Ne,Ve).lerp(Oe.fromBufferAttribute(Ne,Ve+1),ae()),Ae.lerp(Oe.fromBufferAttribute(Ne,Ve+2),1-Math.sqrt(ae())),Ae.y<(X?.198:ue+.004))continue;const ot=So.smoothstep(Ae.y,Pe,ue+j),nt=_t(ae,1).multiplyScalar(E(ae,.65,1.28)+.46*ot);X||nt.multiplyScalar(.68),nt.r*=1.18+.3*ot,dt(u,Ae.x,Ae.y,Ae.z,E(ae,.25,1.82),Ge*2.4,ae()*6.28,E(ae,.036,X?.063:.074),nt)}};De(1.128,-1.347,.162,.382,.235,2950,28001),De(1.38,-1.128,.205,.161,.224,1820,28002),De(1.17,1.27,.16,.22,.13,400,29671),De(1.46,1.55,.21,.18,.16,460,29672),De(1.23,1.91,.19,.22,.19,510,29673);for(const[y,[z,I,q,j]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())De(-1.15,z,q,I,j,610,21970+y);const je=et(2197),Fe=et(2799),Ue=[],Ye=(y,z,I)=>{const[q,j]=$(Je,y+.0101*z,z);return new U(q,I,j)},Be=(y,z,I)=>{R(y.x,y.y,y.z,z.x,z.y,z.z,I?.005:.009,.002,I?M:Ue);const q=new U,j=Math.round((I?16:24)*W);for(let N=0;N<j;N++){q.lerpVectors(y,z,.09+.91*(N+1)/j);const H=I?E(Fe,.22,1.44):E(Fe,1.32,2.68),X=I?E(Fe,.031,.068):E(Fe,.075,.148),ue=_t(Fe,1).multiplyScalar(E(Fe,.54,1.26));I?ue.multiply(new Ie(1.74,1.11,1.44)):ue.multiply(new Ie(1.48,1.23,1.06)),dt(I?u:h,q.x,q.y,q.z,H,2.4*N,Fe()*6.28,X,ue)}};for(let y=0;y<28;y++){const z=-1.53+y*.112,I=Ye(1.15,z,.115),q=Ye(E(je,1.1,1.19),z,E(je,.19,.28));R(I.x,I.y,I.z,q.x,q.y,q.z,.014,.009);for(let j=0;j<6;j++){const N=Ye(E(je,1.01,1.3),z+E(je,-.096,.096),E(je,.34,.43)+.027*Math.cos(y*.45));Be(q,N,!0)}}const gt=y=>yt(y.map(([z,I,q,j])=>{const N=Ye(z,I,q),[H,X]=st(ye,N.x,N.z);return[H,X,q,j]}),Ue),Zt=[gt([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),gt([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];gt([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),gt([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),gt([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),gt([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const ct=et(21972799);for(const[y,z]of Zt.entries()){const I=y===0?11:31;for(let q=0;q<I;q++){const j=z.getPointAt((y===0?.59:.38)+(y===0?.41:.62)*q/(I-1)),[N,H]=st(Je,j.x,j.z),X=Ye(E(je,1.38,1.66),H+E(je,-.13,.13),j.y+E(je,-.33,.26));Be(j,X,!1);const ue=j.clone().lerp(X,.64);Be(ue,Ye(N-.0101*H-.12,H+E(je,-.16,.16),X.y+.14),!1);const ae=2+Math.floor(4*ct());for(let Me=0;Me<ae;Me++){const Ne=j.clone().lerp(X,E(ct,.22,.98)),ke=Ye(E(ct,1.26,1.62),H+E(ct,-.12,.12),Ne.y+E(ct,-.23,.09));Be(Ne,ke,!1)}}}{const y=Et(a0.origin,a0.along),z=et(21962287),I=new Mo(1,4),q=I.getAttribute("position"),j=X=>Math.sign(X)*Math.pow(Math.abs(X),.48);for(let X=0;X<q.count;X++){const ue=q.getX(X),ae=q.getY(X),Me=q.getZ(X),Ne=.013*Math.sin(9*ue+13*Me+7*ae),[ke,Pe]=$(y,-1+j(ue)*(.304+Ne),-.43+j(Me)*(.187+Ne));q.setXYZ(X,ke,.854+j(ae)*(.496+Ne)+.027*ue,Pe)}I.computeVertexNormals(),x.push(I);const N=new U,H=new U;for(let X=0;X<Math.round(1750*W);X++){const ue=3*Math.floor(z()*q.count/3);if(N.fromBufferAttribute(q,ue).lerp(H.fromBufferAttribute(q,ue+1),z()),N.lerp(H.fromBufferAttribute(q,ue+2),1-Math.sqrt(z())),N.y<.46)continue;const ae=So.smoothstep(N.y,.78,1.4),Me=_t(z,2).multiplyScalar(E(z,.68,1.46)+.48*ae);Me.r*=1.33,N.y>1.28&&z()<.08&&Me.setRGB(.38,.092,.034),dt(u,N.x,N.y,N.z,E(z,.12,1.66),X*2.4,E(z,-.75,.75),E(z,.033,.065),Me)}}const jt=[h.build("leaves"),u.build("hedge-leaves"),c.build("big-leaves"),i.build("bougainvillea"),f.build("flowers"),l.build("fan-palms"),m.build("feather-palms"),p.build("blades"),d.build("lawn-tufts"),w.build("fallen-petals"),g.build("dry-leaves"),S.build("herbs"),xt.build("elena-straps")];if(k.vertexCount){const y=new Qe(k.build(),e.ironBlack);y.castShadow=!0,y.receiveShadow=!0,r.add(y)}for(const y of jt)y&&r.add(y);const Gt=(y,z,I)=>{if(!y.length)return;const q=Go(y),j=new Qe(q,z);j.castShadow=!0,j.receiveShadow=!0,j.name=I,r.add(j)};return Gt(M,e.bark,"trunks"),v.length&&Gt(v,Xs(new Ie(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),Ue.push(...C),Gt(Ue,Xs(new Ie(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),Gt(A,e.palmBark,"palm-trunks"),Gt(T,e.foliageCore,"hedge-cores"),Gt(x,e.foliageCore,"foliage-cores"),Gt(b,e.soilMound,"soil-mounds"),{group:r,obstacles:L,emitters:V}}function Go(e){const o=[],t=[],n=[],s=[];for(const a of e){const h=(a.index,a),u=o.length/3,c=h.getAttribute("position"),i=h.getAttribute("normal"),f=h.getAttribute("uv");for(let l=0;l<c.count;l++)o.push(c.getX(l),c.getY(l),c.getZ(l)),i?t.push(i.getX(l),i.getY(l),i.getZ(l)):t.push(0,1,0),f?n.push(f.getX(l),f.getY(l)):n.push(0,0);if(h.index)for(let l=0;l<h.index.count;l++)s.push(h.index.getX(l)+u);else for(let l=0;l<c.count;l++)s.push(u+l);a.dispose()}const r=new G0;return r.setAttribute("position",new It(o,3)),r.setAttribute("normal",new It(t,3)),r.setAttribute("uv",new It(n,2)),r.setIndex(o.length/3>65535?new On(s,1):new Yn(s,1)),r.computeBoundingSphere(),r}let Qt=[],Vo=[];function C0(e,o,t,n,s=28){const r=new Kn(e.map(([a,h])=>new Ut(a,h)),s);return r.translate(o,t,n),r}function Oa(e,o,t=0){for(const n of E0)if(po(n,e,o).d<=n.hw+t)return!0;for(const n of n0)if(u0(n,e,o,t))return!0;return e>Ze.x0-t&&e<Ze.x1+t&&o>Ze.z0-t&&o<Ze.z1+t}function Wc(){const e=[];for(const t of E0)for(const n of Ci(t,t.front))e.push([f0(n)]);e.push([f0(At(ye,-2.6,d0+.01,-Re-.3,Re+.3))]);for(const{side:t,bays:n}of Qo)for(const s of n)e.push([f0(At(ye,s-qo/2-.04,s+qo/2+.04,t*(Re+.25),t*(Re+bs+.12)))]);e.push([f0(At(ye,Rt.a0,Rt.a1,-Rt.hw,Rt.hw))]),e.push([f0(At(ye,Xt.a0-.01,Xt.a1+.3,-1.7-.32,Xt.hw+.32))]),e.push([f0(At(Lt,-1,r0+1.05,-St-.3,St+.3))]),e.push([f0([[Ze.x0,Ze.z0],[Ze.x1,Ze.z0],[Ze.x1,Ze.z1],[Ze.x0,Ze.z1]])]);for(const t of Zs)e.push([f0(t)]);e.push([f0(a1)]),e.push([f0(At(ks,-.4,4.55,-.6,.6))]),e.push([f0(At(qt,-1.2,m0+1.3,-1.65,1.65))]);const o=[];for(let t=0;t<20;t++)o.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return e.push([f0(o)]),e}function f0(e){const o=e.map(s=>[s[0],s[1]]),t=o[0],n=o[o.length-1];return(t[0]!==n[0]||t[1]!==n[1])&&o.push([t[0],t[1]]),o}function Ln(e,o,t){for(const n of e){if(!O0(o,t,n[0]))continue;let s=!1;for(let r=1;r<n.length;r++)O0(o,t,n[r])&&(s=!0);if(!s)return!0}return!1}function mo(e){return(o,t,n,s,r,a,h)=>{const u=(t+n)/2,c=(s+r)/2,i=e.p[0]+e.d[0]*u+e.n[0]*c,f=e.p[1]+e.d[1]*u+e.n[1]*c;o.obox(i,f,e.d[0],e.d[1],Math.abs(n-t),Math.abs(r-s),a,h)}}function Lc(e,o,t,n,s,r){const a=(m,p)=>[o.p[0]+o.d[0]*m+o.n[0]*p,o.p[1]+o.d[1]*m+o.n[1]*p],h=a(t,.02),u=a(n,.02),c=a(n,r),i=a(t,r),f=s-r*.38;e.awning.quad([h[0],s,h[1]],[i[0],f,i[1]],[c[0],f,c[1]],[u[0],s,u[1]]),e.awning.quad([i[0],f,i[1]],[i[0],f-.2,i[1]],[c[0],f-.2,c[1]],[c[0],f,c[1]]);const l=mo(o);for(const m of[t+.05,n-.05])l(e.ironB,m-.01,m+.01,0,r,f-.02,f)}function jc(e,o,t,n,s){const r=mo(o),a=s/2;K0(e,r,t,.85,n+.1,n+2.15),r(e.timberDark,t-a,t+a,0,.95,n-.12,n);for(const p of[t-a+.1,t,t+a-.1])r(e.timberDark,p-.05,p+.05,0,.85,n-.3,n-.12);r(e.timber,t-a,t+a,.88,.95,n+.95,n+1);for(let p=t-a+.04;p<=t+a-.03;p+=.12)r(e.ironB,p-.009,p+.009,.9,.92,n,n+.95);for(const p of[-1,1]){r(e.timber,t+p*a-.035,t+p*a+.035,0,.95,n+.95,n+1);for(let d=.08;d<.9;d+=.12)r(e.ironB,t+p*a-.009,t+p*a+.009,d-.009,d+.009,n,n+.95)}const h=(p,d)=>[o.p[0]+o.d[0]*p+o.n[0]*d,o.p[1]+o.d[1]*p+o.n[1]*d],u=n+2.55,c=h(t-a-.15,0),i=h(t+a+.15,0),f=h(t+a+.15,1.15),l=h(t-a-.15,1.15),m=Math.hypot(1.15,.42);e.roof.quadUV([l[0],u-.42,l[1]],[f[0],u-.42,f[1]],[i[0],u,i[1]],[c[0],u,c[1]],[0,0],[s+.3,0],[s+.3,m],[0,m]),e.soffit.quad([c[0],u-.05,c[1]],[i[0],u-.05,i[1]],[f[0],u-.46,f[1]],[l[0],u-.46,l[1]]),r(e.terra,t-a-.15,t+a+.15,1.08,1.15,u-.5,u-.42);for(const p of[-1,1])r(e.timberDark,t+p*(a+.05)-.05,t+p*(a+.05)+.05,0,1.05,u-.5,u-.42),r(e.timberDark,t+p*(a+.05)-.04,t+p*(a+.05)+.04,0,.08,u-1.1,u-.42)}function Fc(){const e=document.createElement("canvas");e.width=e.height=128;const o=e.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const t=new sa(e);return t.colorSpace=en,t.anisotropy=4,at({key:"elena-lion",physical:!0,params:{map:t},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function Da(e,o,t,n,s=e.pane){const r=n-.51,[a,h]=$(o,t,0);for(const u of[-.077,.077])for(const c of[-.077,.077])Le(e.ironB,o,t+u-.006,t+u+.006,c-.006,c+.006,r,r+.245);if(o===ye){Qt.push(C0([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],a,r+.202,h));for(const[f,l]of[[.252,.132],[.28,.084],[.345,.019]])Qt.push(new Ao(l,.004,6,24).rotateX(Math.PI/2).translate(a,r+f,h));const u=At(o,t-.074,t+.074,-.074,.074);for(let f=0;f<u.length;f++){const[l,m]=u[f],[p,d]=u[(f+1)%u.length];s.quad([l,r,m],[p,r,d],[p,r+.244,d],[l,r+.244,m])}e.ironB.horizontal(At(o,t-.083,t+.083,-.083,.083),r+.244,!1);let c=At(o,t-.09,t+.09,-.09,.09),i=r-.012;for(const[f,l]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const m=At(o,t-f,t+f,-f,f);for(let p=0;p<4;++p){const d=(p+1)%4;e.ironB.quad([c[p][0],i,c[p][1]],[c[d][0],i,c[d][1]],[m[d][0],r-l,m[d][1]],[m[p][0],r-l,m[p][1]])}c=m,i=r-l}e.ironB.horizontal(c,i,!1)}else Le(e.pane,o,t-.074,t+.074,-.074,.074,r,r+.245);Le(e.ironB,o,t-.09,t+.09,-.09,.09,r-.012,r+.01),Qt.push(C0([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],a,r+.245,h)),o===ye?Qt.push(C0([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],a,r-.07,h)):Qt.push(C0([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],a,r-.07,h))}function jn(e,o,t,n,s,r,a,h){const u=[o.d[0]*Math.cos(a)*h+o.n[0]*Math.sin(a),o.d[1]*Math.cos(a)*h+o.n[1]*Math.sin(a)],c=o.p[0]+o.d[0]*t+o.n[0]*.03,i=o.p[1]+o.d[1]*t+o.n[1]*.03,f=c+u[0]*(n/2),l=i+u[1]*(n/2),m=[u[0]*h,u[1]*h];e.timber.obox(f,l,m[0],m[1],n,.035,s,s+.06),e.timber.obox(f,l,m[0],m[1],n,.035,r-.06,r);for(const p of[-1,1])e.timber.obox(f+u[0]*p*(n/2-.025),l+u[1]*p*(n/2-.025),m[0],m[1],.05,.035,s,r);for(let p=s+.08;p<r-.08;p+=.055)e.timber.obox(f,l,m[0],m[1],n-.08,.026,p,p+.035)}function b0(e,o,t,n,s,r,a,h=e.timber){o(h,t,t+.05,a,a+.035,s,r),o(h,n-.05,n,a,a+.035,s,r),o(h,t,n,a,a+.035,s,s+.06),o(h,t,n,a,a+.035,r-.06,r);for(let c=s+.08;c<r-.08;c+=.055)o(h,t+.04,n-.04,a+.005,a+.035-.004,c,c+.035)}function ea(e,o,t,n,s,r,a,h=!1){const u=n/2+.06,c=.016,i=h?-.005:.01;for(let f=t-u+.05;f<=t+u-.04;f+=.105)o(e.ironG,f-c/2,f+c/2,a-c,a,s-.02,r+.02);for(const f of[s+.05,(s+r)/2,r-.05])o(e.ironG,t-u,t+u,a-c*1.4,a+.004,f-.012,f+.012),o(e.ironG,t-u-.01,t-u+.01,i,a,f-.01,f+.01),o(e.ironG,t+u-.01,t+u+.01,i,a,f-.01,f+.01);if(h)for(const f of[t-u,t+u])o(e.ironG,f-.008,f+.008,a-c,a,s-.02,r+.02);else for(let f=s+.2;f<r-.1;f+=.3)o(e.ironG,t-u-.008,t-u+.008,.02,a,f-.008,f+.008),o(e.ironG,t+u-.008,t+u+.008,.02,a,f-.008,f+.008);o(e.painted,t-u-.08,t+u+.08,0,a+.07,r+.03,r+.1),o(e.painted,t-u-.04,t+u+.04,0,a+.04,r+.1,r+.15),o(e.terra,t-u-.05,t+u+.05,0,a+.05,s-.1,s-.03)}let $s=[];function z1(e,o,t,n){e({obox:(r,a,h,u,c,i,f)=>$s.push([r,a,f,n])},o-.01,o+.01,0,.002,t,t+.01)}function K0(e,o,t,n,s,r){const a=n/2;z1(o,t,s-.11,a+.08);const h=.17;o(e.glass,t-a,t+a,-.02,.006,s,r),o(e.painted,t-a-.12,t-a,0,h,s-.02,r+.12),o(e.painted,t+a,t+a+.12,0,h,s-.02,r+.12),o(e.painted,t-a-.12,t+a+.12,0,h,r,r+.12),o(e.painted,t-a-.17,t+a+.17,0,h-.03,r+.12,r+.17),o(e.timberDark,t-.02,t+.02,0,.02,s,r),o(e.timberDark,t-a,t+a,0,.02,s+(r-s)*.62,s+(r-s)*.62+.04),o(e.terra,t-a-.14,t+a+.14,0,h+.07,s-.06,s),o(e.painted,t-a-.1,t+a+.1,0,h-.02,s-.11,s-.06)}function Nc(e,o,t,n,s){const r=n/2,a=2.12,h=s()<.7?e.timber:e.timberDark;o(h,t-r,t+r,-.04,0,0,a);const u=n>1.15?2:1,c=n/u;for(let i=0;i<u;i++){const f=t-r+i*c;for(let l=0;l<3;l++){const m=.18+l*.64;o(h,f+.09,f+c-.09,0,.022,m,m+.52)}o(e.ironB,f+c*(i===0?.85:.15)-.015,f+c*(i===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,t-r-.09,t-r,-.04,.1,0,a+.09),o(e.timberDark,t+r,t+r+.09,-.04,.1,0,a+.09),o(e.timberDark,t-r-.09,t+r+.09,-.04,.1,a,a+.09),o(e.painted,t-r-.24,t-r-.09,0,.2,0,a+.24),o(e.painted,t+r+.09,t+r+.24,0,.2,0,a+.24),o(e.painted,t-r-.24,t+r+.24,0,.2,a+.09,a+.24),o(e.terra,t-r-.05,t+r+.05,0,.34,0,.11),o(e.ceramic,t+r+.32,t+r+.54,0,.015,1.55,1.72),o(e.coir,t-r+.08,t+r-.08,.36,.86,0,.018),o(e.timberDark,t-r+.06,t+r-.06,.34,.36,0,.02),o(e.painted,t-r-.4,t-r-.32,0,.025,1.18,1.28),o(e.painted,t-r-.385,t-r-.335,0,.012,1.28,2.2),s()<.55&&(o(e.ironG,t+r+.3,t+r+.58,0,.1,1,1.32),z1(o,t+r+.44,1,.13),o(e.ironB,t+r+.34,t+r+.54,.1,.106,1.24,1.26))}function P1(e,o,t,n){o(e.painted,t-.13,t+.13,0,.03,n-.08,n+.08);for(let s=-2;s<=2;s++)o(e.ironB,t-.1,t+.1,0,.035,n+s*.028-.006,n+s*.028+.006)}function Ya(e,o,t,n){o(e.painted,t-.045,t+.045,.04,.13,.12,n-.15);for(let s=.6;s<n-.3;s+=1.2)o(e.ironB,t-.06,t+.06,0,.05,s,s+.03);o(e.painted,t-.05,t+.12,.04,.16,0,.14),o(e.painted,t-.11,t+.11,0,.2,n-.22,n-.12),o(e.painted,t+.16,t+.42,0,.09,.55,.88)}function Vc(e,o,t){const n=mo(o),s=o.len;if(s<2.4)return;const r=Math.max(1,Math.floor((s-.6)/2.7)),a=s/r,h=t1.some(({facade:c})=>[o.p,o.q].every(([i,f])=>c.some(([l,m])=>Math.hypot(i-l,f-m)<.001))),u=o.H>4.5;for(let c=0;c<r;c++){const i=a*(c+.5),f=t(),l=f<.62&&t()<.55;!h&&f<.62?(K0(e,n,i,.8,1,2),l?(b0(e,n,i-.41,i-.01,1.01,1.99,.03,e.shutterG),b0(e,n,i+.01,i+.41,1.01,1.99,.03,e.shutterG)):(b0(e,n,i-.98,i-.56,1.01,1.99,0,e.shutterG),b0(e,n,i+.56,i+.98,1.01,1.99,0,e.shutterG))):!h&&f<.8&&(K0(e,n,i,.5,1.45,1.95),ea(e,n,i,.5,1.45,1.95,.1)),u&&t()<.85&&(K0(e,n,i,.8,3.55,4.75),t()<.5?(b0(e,n,i-.98,i-.56,3.56,4.74,0,e.shutterG),b0(e,n,i+.56,i+.98,3.56,4.74,0,e.shutterG)):(b0(e,n,i-.41,i-.01,3.56,4.74,.03,e.timber),b0(e,n,i+.01,i+.41,3.56,4.74,.03,e.timber))),t()<.3&&P1(e,n,i+.9,.3)}s>3&&t()<.6&&Ya(e,n,s-.25,o.H)}function Uc(e,o,t,n,s){e.stucco.obox(o,t,1,0,.6,.48,n,n+s),e.painted.obox(o,t,1,0,.7,.58,n+s,n+s+.06);for(const r of[-1,1])e.painted.obox(o+r*.24,t,1,0,.1,.4,n+s+.06,n+s+.3);e.terra.obox(o,t,1,0,.8,.66,n+s+.3,n+s+.36),e.roof.obox(o,t,1,0,.74,.6,n+s+.36,n+s+.44)}function $c(e,o,t,n){K0(e,o,t,.85,n+.1,n+2.15),o(e.painted,t-.85,t+.85,0,.55,n-.1,n),o(e.ironB,t-.85,t+.85,.5,.54,n+.92,n+.96);for(let s=t-.82;s<=t+.83;s+=.11)o(e.ironB,s-.007,s+.007,.515,.53,n,n+.93);o(e.ironB,t-.86,t-.84,0,.54,n+.92,n+.96),o(e.ironB,t+.84,t+.86,0,.54,n+.92,n+.96)}function Bc(e,o,t,n,s,r){o(e.ironB,t-.015,t+.015,0,.26,n+.33,n+.36),o(e.ironB,t-.04,t+.04,0,.02,n+.2,n+.42),o(e.lantern,t-.07,t+.07,.17,.31,n,n+.28),o(e.ironB,t-.095,t+.095,.145,.335,n+.28,n+.33),o(e.ironB,t-.05,t+.05,.19,.29,n+.33,n+.38),o(e.ironB,t-.08,t+.08,.16,.32,n-.04,n);const a=r.p[0]+r.d[0]*t+r.n[0]*.24,h=r.p[1]+r.d[1]*t+r.n[1]*.24;s.push({x:a,y:n+.14,z:h,hanging:!1})}function Hc(e,o,t,n,s,r){const{at:a,y:h}=Ns.lamp,u=h-.12,c=h+.27,i=mo(o),f=(M,v,A)=>[o.p[0]+o.d[0]*(a+M)+o.n[0]*v,A,o.p[1]+o.d[1]*(a+M)+o.n[1]*v],[l,,m]=f(0,r,u);i(e.ironB,a-.05,a+.05,0,.025,u-.32,u-.035),i(e.ironB,a-.014,a+.014,.022,r+.012,u-.109,u-.085);const p=[[.018,-.29],[r-.16,-.2],[r-.04,-.13],[r,-.16],[r-.025,-.22],[r-.076,-.2],[r-.056,-.17]].map(([M,v])=>new U(...f(0,M,u+v)));Qt.push(new xs(new ys(p),24,.011,6,!1)),Qt.push(C0([[.016,0],[.025,.015],[.025,.057],[.044,.079]],l,u-.104,m));const d=new Ke,x=(M,v)=>[f(-M,r-M,v),f(M,r-M,v),f(M,r+M,v),f(-M,r+M,v)],b=x(.079,u),w=x(.142,c),g=x(.167,c+.03),S=x(.063,c+.164);for(let M=0;M<4;M++){const v=(M+1)%4;d.quad(b[M],b[v],w[v],w[M]),e.ironB.quad(g[M],g[v],S[v],S[M]);const A=new or(new U(...b[M]),new U(...w[M]));Qt.push(new xs(A,1,.012,6,!1))}for(const[M,v,A]of[[.092,u-.026,u],[.17,c,c+.03],[.066,c+.164,c+.195]])i(e.ironB,a-M,a+M,r-M,r+M,v,A);Qt.push(C0([[.035,0],[.034,.01],[.013,.026],[0,.04]],l,c+.195,m));const P=new Qe(d.build(),at({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:I0},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));P.name="elena-corner-frost",P.receiveShadow=!0;const k=new Qe(C0([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],l,u,m,12),n.ceramicWhite);k.name="elena-corner-unlit-globe",t.add(P,k),s.push({x:l,y:u+.11,z:m,hanging:!1})}function Oc(e,o,t,n){const s=mo(o),r=o.len;if(r<1.4)return;const a=Math.max(1,Math.floor((r-.6)/2.5)),h=r/a,u=o.H>4.5;for(let c=0;c<a;c++){const i=h*(c+.5),f=t();if(f<.42?(K0(e,s,i,.95,.85,1.95),t()<.6&&(b0(e,s,i-.46,i-.01,.86,1.94,.008),b0(e,s,i+.01,i+.46,.86,1.94,.008)),ea(e,s,i,.95,.85,1.95,.26),t()<.5&&P1(e,s,i+.85,.32)):f<.62?Nc(e,s,i,t()<.5?1:1.4,t):f<.78&&(K0(e,s,i,.6,1.25,1.85),ea(e,s,i,.6,1.25,1.85,.12)),o.kind==="pool"&&f<.78&&t()<.6&&Lc(e,o,i-Math.min(1,h*.42),i+Math.min(1,h*.42),2.45,1.15),u&&o.kind==="pool"&&t()<.5)jc(e,o,i,3.3,Math.min(1.9,h*.8));else if(u){const l=t();if(l<.55){K0(e,s,i,.9,3.55,4.85);const m=Fn(t)*1.3+.15,p=Fn(t)*1.3+.15;jn(e,o,i-.58,.46,3.55,4.85,Math.PI-m,1),jn(e,o,i+.58,.46,3.55,4.85,p,1)}else l<.75?$c(e,s,i,3.3):l<.85&&(K0(e,s,i,.9,3.55,4.85),b0(e,s,i-.46,i-.01,3.56,4.84,.06),b0(e,s,i+.01,i+.46,3.56,4.84,.06))}c%3===1&&t()<.7&&Bc(e,s,Math.min(r-.3,i+h*.5),2.25,n,o)}r>3&&t()<.75&&Ya(e,s,.25,o.H),r>7&&t()<.5&&Ya(e,s,r-.25,o.H)}function Fn(e){return e()}function Yc(e,o){const t=mo(o);t(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),t(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function os(e,o,t=1){const s=Math.max(.7,Math.min(2.2,t)),r=(.55+s)*.4,a=o.H-.06,h=(p,d)=>[o.p[0]+o.d[0]*p+o.n[0]*d,o.p[1]+o.d[1]*p+o.n[1]*d],u=h(-.05,.55),c=h(o.len+.05,.55),i=h(o.len+.05,-s),f=h(-.05,-s),l=Math.hypot(.55+s,r);e.roof.quadUV([u[0],a,u[1]],[c[0],a,c[1]],[i[0],a+r,i[1]],[f[0],a+r,f[1]],[0,0],[o.len+.1,0],[o.len+.1,l],[0,l]),e.soffit.quad([c[0],a-.05,c[1]],[u[0],a-.05,u[1]],[f[0],a+r-.05,f[1]],[i[0],a+r-.05,i[1]]),e.soffit.quad([u[0],a-.05,u[1]],[c[0],a-.05,c[1]],[i[0],a+r-.05,i[1]],[f[0],a+r-.05,f[1]]);const m=mo(o);for(let p=.18;p<o.len-.1;p+=.5)m(e.timberDark,p-.04,p+.04,0,.55-.12,a-.13,a-.05);m(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,a-.12,a-.02),m(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,a-.025,a+.06);{const[p,d]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let x=.1;x<0;x+=.21){const b=new x0(.036,.04,.05,12,1,!1);b.rotateX(Math.PI/2),b.rotateY(Math.atan2(o.n[0],o.n[1])),b.translate(p+o.d[0]*x-o.n[0]*.028,a+.018,d+o.d[1]*x-o.n[1]*.028),Vo.push(b)}}m(e.stucco,-.05,o.len+.05,-s-.14,-s+.02,o.H-.1,a+r),m(e.terra,-.06,o.len+.06,-s-.12,-s+.1,a+r-.02,a+r+.07),m(e.terra,-.06,o.len+.06,-s-.08,-s+.06,a+r+.07,a+r+.12);for(const p of[-.05,o.len+.05]){const d=h(p,.55),x=h(p,-s);e.stucco.quad([d[0],a-.05,d[1]],[x[0],a-.05,x[1]],[x[0],a+r-.03,x[1]],[d[0],a-.03,d[1]]),e.stucco.quad([d[0],a-.03,d[1]],[x[0],a+r-.03,x[1]],[x[0],a-.05,x[1]],[d[0],a-.05,d[1]])}}function go(e,o,t,n,s,r,a,h){const u=new io;u.moveTo(-t,n),u.lineTo(-r,n),u.lineTo(-r,a),u.absarc(0,a,r,Math.PI,0,!0),u.lineTo(r,n),u.lineTo(t,n),u.lineTo(t,s),u.lineTo(-t,s),u.lineTo(-t,n);const c=new ko(u,{depth:h,bevelEnabled:!1,curveSegments:28}),[i,f]=$(e,o,0),l=new M0().makeBasis(new U(e.az,0,-e.ax),new U(0,1,0),new U(e.ax,0,e.az));return l.setPosition(i,0,f),c.applyMatrix4(l),c}function Le(e,o,t,n,s,r,a,h){const[u,c]=$(o,(t+n)/2,(s+r)/2);e.obox(u,c,o.ax,o.az,n-t,r-s,a,h)}function Xc(e){const o=new Ke,t=new S0;t.name="architecture";const n=new Ke,s={stucco:new Ke,painted:new Ke,glass:new Ke,timber:new Ke,timberDark:new Ke,ironG:new Ke,ironB:new Ke,terra:new Ke,eaveClay:new Ke,roof:new Ke,lantern:new Ke,ceramic:new Ke,rubber:new Ke,soffit:new Ke,pane:new Ke,awning:new Ke,shutterG:new Ke,coir:new Ke,hose:new Ke},r=[],a=[],h=[],u=[],c=Et(a0.origin,a0.along),i=[];Qt=[],Vo=[],$s=[];const f=Wc();for(const C of Pr)f.push([f0(C)]);const l=xa.filter(C=>!C.passage||C.passage==="Calle Elena covered walkway").map(C=>[f0(C.ring),...C.holes.map(f0)]);let m=[];try{m=fn.difference(fn.union(l[0],...l.slice(1)),...f)}catch(C){console.warn("pilot: clipping failed",C),m=l.map(B=>B)}const p=(C,B)=>{for(const O of xa)if(O0(C,B,O.ring)){const Q=wo(O.id)/4294967296;return O.floors>=2?5.75+Q*.5:O.floors===1?3.15+Q*.3:2.6}return 5.9};for(const C of m){const B=C[0];if(Math.abs(Vs(B))<1.5)continue;let O=0,Q=0;for(const le of B)O+=le[0],Q+=le[1];O/=B.length,Q/=B.length;let oe=p(O,Q);if(!O0(O,Q,B)){const le=B[0],fe=B[1];oe=p((le[0]+fe[0])/2+.01,(le[1]+fe[1])/2+.01)}s.stucco.seed=wo(String(O.toFixed(1)))%997/997;const Y=et(wo(O.toFixed(1)+"/"+Q.toFixed(1)))()<.62,ee=C.map((le,fe)=>{const pe=le.slice(0,-1),ge=Vs(pe);return(fe===0?ge>0:ge<0)?pe:pe.slice().reverse()});for(const le of ee)for(let fe=0;fe<le.length;fe++){const pe=le[fe],ge=le[(fe+1)%le.length],D=ge[0]-pe[0],_=ge[1]-pe[1],ne=Math.hypot(D,_);if(ne<.05)continue;const me=[D/ne,_/ne],te=[me[1],-me[0]],[xe,Ce]=st(Ht,(pe[0]+ge[0])/2,(pe[1]+ge[1])/2);(xe>-2&&xe<32&&Math.abs(Ce)<12?n:s.stucco).quad([ge[0],-.02,ge[1]],[pe[0],-.02,pe[1]],[pe[0],oe,pe[1]],[ge[0],oe,ge[1]],0,-.02);const ie=(pe[0]+ge[0])/2+te[0]*.5,ce=(pe[1]+ge[1])/2+te[1]*.5;if(Ar(ie,ce))continue;let ve="back";for(const Fe of E0)po(Fe,ie,ce).d<Fe.front+.6&&(ve="lane");ie>Ze.x0&&ie<Ze.x1&&ce>Ze.z0&&ce<Ze.z1&&(ve="pool");{const Fe=ce>68?Na:Fa,Ue=Fe[0]-ie,Ye=Fe[1]-ce,Be=Math.hypot(Ue,Ye);ve==="back"&&Be<30&&(Ue*te[0]+Ye*te[1])/Be>.55&&ne>2.5&&(ve="pool")}const Se=u0(n0[0],ie,ce,.6)||u0(n0[1],ie,ce,.8)||u0(n0[3],ie,ce,.8);Se&&(ve="back");const We=gr(ie,ce)?ps([...Object.values(s).map(Fe=>Fe.idx),Qt,Vo,a,$s]):void 0,De={p:pe,q:ge,d:me,n:te,len:ne,H:oe,kind:ve};let je=.2;{const Fe=(pe[0]+ge[0])/2,Ue=(pe[1]+ge[1])/2;for(;je<8&&O0(Fe-te[0]*je,Ue-te[1]*je,B);)je+=.2}if(ve==="back"&&!Se&&le===ee[0]&&ne>2.4){const Fe=(pe[0]+ge[0])/2+te[0]*1.6,Ue=(pe[1]+ge[1])/2+te[1]*1.6;let Be=Fe>ls.x0-12&&Fe<ls.x1+12&&Ue>ls.z0-12&&Ue<ls.z1+12&&!Ln(m,Fe,Ue);for(const gt of n0)u0(gt,Fe,Ue,.6)&&(Be=!1);Be&&Vc(s,De,et(wo("b"+pe[0].toFixed(2)+","+pe[1].toFixed(2))))}if(ve==="lane"||ve==="pool"){const Fe=et(wo(pe[0].toFixed(2)+","+pe[1].toFixed(2)));Oc(s,De,Fe,a),Fe()<.35&&ne>2&&h.push({p:pe,q:ge,n:te,top:Math.min(oe,3.2)})}fe<0||le!==ee[0]||(Y||ve==="lane"||ve==="pool"?ne>.8&&os(s,De,je/2-.05):ne>.3&&Yc(s,De)),We==null||We()}if(Y&&Math.abs(Vs(B))>28&&O0(O,Q,B)){const le=et(wo("ch"+O.toFixed(1))),fe=O+(le()-.5)*1.5,pe=Q+(le()-.5)*1.5;O0(fe,pe,B)&&Uc(s,fe,pe,oe-.1,1.7+le()*.5)}try{s.painted.horizontal(ee[0],oe,!0,void 0,ee.slice(1))}catch{}}const d=ye,x=6.15,b=d0;s.painted.horizontal(At(d,0,b,-Re-.26,Re+.26),X0,!1),Le(s.stucco,d,0,b,-Re-.3,Re+.3,X0,x);const{risers:w,rampLength:g,rampAcross:S}=e0.level,P=(C,B,O,Q)=>{const oe=At(d,C,B,O,Q);for(let Y=0;Y<4;Y++){const[ee,le]=oe[Y],[fe,pe]=oe[(Y+1)%4];s.terra.quad([ee,0,le],[ee,be,le],[fe,be,pe],[fe,0,pe])}s.terra.horizontal(oe,0,!1)};P(w[2]+.04,b,-Re,S[0]),P(e0.level.rampLength,b,S[0],Re),P(Rt.a0,Rt.a1,-Rt.hw,Rt.hw);const k=be/w.length;for(let C=0;C<2;C++){const B=w[C];Le(s.painted,d,B,w[C+1],-Re,S[0],0,(C+1)*k-.03),Le(s.terra,d,B+.04,w[C+1],-Re,S[0],(C+1)*k-.03,(C+1)*k),Le(s.painted,d,B,B+.04,-Re,S[0],(C+1)*k-.03,(C+1)*k+.004)}Le(s.painted,d,w[2],w[2]+.04,-Re,S[0],0,be+.004);{const C=S[0],B=Re,O=$(d,0,C),Q=$(d,0,B),oe=$(d,g,C),Y=$(d,g,B);s.rubber.quad([O[0],.005,O[1]],[Q[0],.005,Q[1]],[Y[0],be,Y[1]],[oe[0],be,oe[1]]),s.painted.quad([O[0],0,O[1]],[oe[0],0,oe[1]],[oe[0],be,oe[1]],[O[0],.005,O[1]])}const M=[];M.push(go(d,-.3,Re+.3,0,x,Re-.05,1.72,.3)),M.push(go(d,b-.3,Re+.3,be-.01,x,1.15,be+1.42,.32));for(const[C,B]of[[b-.36,b-.3],[b+.02,b+.08]])for(const O of[-1,1]){const Q=O<0?-Re:1.15,oe=O<0?-1.15:Re;Le(s.painted,d,C,B,Q,oe,be+1.37,be+1.45),s.painted.horizontal(At(d,C,B,Q,oe),be+1.37,!1)}for(const C of[-1,1])Le(s.painted,d,b-.36,b+.08,C*1.15-.04,C*1.15+.04,be+1.37,be+1.45);for(const C of[-1,1])Le(s.painted,d,-.36,-.28,C*(Re-.05),C*(Re+.3),1.67,1.75);const v=Rt;Le(s.stucco,d,v.a0,v.a1+.3,-v.hw-.3,-v.hw,0,3.4);const A=(C,B,O,Q,oe,Y,ee)=>{const le=oe>0?Math.min(O,v.a1-.205):O;Le(C,d,B,le,v.hw-oe,v.hw-Q,Y,ee),Y>0&&C.horizontal(At(d,B,le,v.hw-oe,v.hw-Q),Y,!1)},T=.165;A(s.stucco,v.a0,v.a1+.3,-.3,-T,0,3.4);let L=v.a0;for(const[C,B,O,Q]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const oe=C-B,Y=C+B;A(s.stucco,L,oe,-T,0,0,3.4),A(s.terra,oe,Y,-T,0,0,be+.04);const ee=new io;ee.moveTo(-B,O),ee.quadraticCurveTo(0,O+2*Q,B,O),ee.lineTo(B,3.4),ee.lineTo(-B,3.4),ee.closePath();const le=new ko(ee,{depth:T,bevelEnabled:!1,curveSegments:16}),[fe,pe]=$(d,C,v.hw);le.applyMatrix4(new M0().makeBasis(new U(d.ax,0,d.az),new U(0,1,0),new U(d.cx,0,d.cz)).setPosition(fe,0,pe)),M.push(le);for(let ge=0;ge<8;ge++){const D=1.38+.084*ge;A(s.ceramic,C-.04,C+.04,-T,-T+.012,D,D+.081)}L=Y}A(s.painted,11.4,12.16,0,.07,2.52,2.63),A(s.painted,11.36,12.17,0,.1,2.63,2.68),A(s.stucco,L,12.33,-T,0,0,3.4),A(s.stucco,12.71,v.a1+.3,-T,0,0,3.4),A(s.stucco,12.33,12.71,-T,0,0,.82),A(s.stucco,12.33,12.71,-T,0,2.46,3.4),A(s.timberDark,12.33,12.71,-T,-.12,.82,2.46),ea(s,A,12.52,.38,.85,2.43,.095,!0);const V=ns.opening/2+ns.pierWidth/2,W=.075,R=V-ns.pierWidth/2,se=(R+W)/2,re=be+2,Z=re-be-.06,G=Z/2,F=v.a1;for(const C of[-V,0,V]){const B=C===0?W:ns.pierWidth/2;Le(s.painted,d,F-.13,F+.13,C-B,C+B,be,re),Le(s.painted,d,F-.17,F+.17,C-B-.04,C+B+.04,re-.055,re)}const K=(C,B,O,Q,oe,Y)=>{const ee=le=>{const fe=Math.abs(le),pe=fe<Q?fe/Q:1+(fe-Q)/(O-Q);return oe+Y*(.74-.26*Math.cos(pe*Math.PI))};for(const le of[!1,!0]){const fe=new io,pe=le?.36:.28;fe.moveTo(-O,le?ee(-O)-.044:oe);for(let ne=1;ne<=24;ne++){const me=O*(ne/12-1);fe.lineTo(me,le?ee(me)-.044:oe)}for(let ne=24;ne>=0;ne--){const me=O*(ne/12-1);fe.lineTo(me,ee(me)-(le?0:.044))}fe.closePath();const ge=new ko(fe,{depth:pe,bevelEnabled:!1}),[D,_]=$(d,C-pe/2,B);ge.applyMatrix4(new M0().makeBasis(new U(-d.cx,0,-d.cz),new U(0,1,0),new U(d.ax,0,d.az)).setPosition(D,0,_)),M.push(ge)}};K(F,0,v.hw,se,re,.16);for(const C of[-1,1]){const B=C*se,O=(R-W)/2,Q=B-.0425,oe=B+.0425,Y=re+.014;Le(s.ironB,d,F-.151,F-.138,Q,oe,Y,Y+.08),s.ironB.horizontal(At(d,F-.151,F-.138,Q,oe),Y,!1);const ee=(pe,ge,D,_)=>Le(s.ironB,d,F-ge,F+ge,B+pe-ge,B+pe+ge,be+D,be+_);for(const pe of[-1,1]){ee(pe*(O-.02),.019,.05,Z);const ge=pe*(O-.02)*.63;ee(ge,.011,.05,G-.042),ee(ge,.011,G+.042,Z);const[D,_]=$(d,F,B+ge),ne=new Ao(.045,.01,6,16);ne.rotateY(Math.atan2(-d.cz,d.cx)).translate(D,be+G,_),Qt.push(ne),ee(pe*(O-.02)*.31,.009,.05,Z);for(const me of[-1,1]){const te=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([xe,Ce])=>{const[$e,ie]=$(d,F,B+pe*xe);return new U($e,be+G+me*Ce,ie)});Qt.push(new xs(new ys(te),14,.007,5,!1))}}ee(0,.01,.05,Z);const le=B+C*(O-.02),fe=B-C*(O-.055);Le(s.ironB,d,F-.041,F+.029,fe-.05,fe+.05,be+G-.15,be+G+.025);for(const pe of[.17,Z-.405]){Le(s.ironB,d,F-.031,F+.031,le-.049,le+.049,be+pe,be+pe+.045);const[ge,D]=$(d,F-.028,le);Qt.push(C0([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],ge,be+pe-.02,D,10))}for(const pe of[.05,Z-.045])Le(s.ironB,d,F-.034,F+.034,B-O,B+O,be+pe,be+pe+.045)}const J=Xt,Ee=be+2.25;for(const C of[-1,1]){const B=(oe,Y,ee,le,fe,pe,ge)=>Le(oe,d,Y,ee,C>0?le:-fe,C>0?fe:-le,pe,ge);B(s.stucco,J.a0,J.a1+.3,J.hw,J.hw+.3,0,Ee),B(s.painted,J.a0,J.a1+.3,J.hw-.04,J.hw+.34,Ee,Ee+.07),B(s.painted,J.a0+.3,J.a1-.3,J.path,J.path+.1,be,be+.16);const O=$(d,C>0?J.a0+.4:J.a1-.4,C*J.hw),Q=$(d,C>0?J.a1-.4:J.a0+.4,C*J.hw);h.push({p:O,q:Q,n:[-d.cx*C,-d.cz*C],top:Ee+.05});for(let oe=J.a0+.6;oe<J.a1-.4;oe+=.6){const[Y,ee]=$(d,oe,C*(J.path+J.hw)/2+C*.05);u.push({x:Y,z:ee,nx:d.cx*C,nz:d.cz*C,width:J.hw-J.path-.12,lane:"garden",s:oe})}}for(const C of[-1,1]){const B=(oe,Y,ee,le,fe,pe,ge)=>Le(oe,d,Y,ee,C>0?le:-fe,C>0?fe:-le,pe,ge);B(s.stucco,v.a0,v.a1+.3,v.hw,v.hw+.3,3.4,6.14),B(s.painted,v.a0,v.a1+.32,v.hw-.025,v.hw+.32,6.14,6.22),B(s.stucco,v.a1+.1,v.a1+.3,v.hw+.3,J.hw,0,6.14),B(s.painted,v.a1+.08,v.a1+.32,v.hw+.32,J.hw,6.14,6.22),B(s.stucco,J.a0,J.a1+.3,J.hw,J.hw+.3,Ee+.07,6.14),B(s.painted,J.a0,J.a1+.3,J.hw-.025,J.hw+.32,6.14,6.22);const O=v.a1-(C>0?.98:1.38),Q=C>0?3.63:3.82;B(s.timberDark,O-.44,O+.44,v.hw-.055,v.hw,Q,5.25);for(let oe=0;oe<2;oe++){const Y=O-.395+.405*oe;B(s.shutterG,Y,Y+.385,v.hw-.071,v.hw-.055,Q+.04,5.21)}B(s.terra,O-.5,O+.5,v.hw-.2,v.hw,Q-.065,Q),s.painted.horizontal(At(d,O-.5,O+.5,C*v.hw,C*(v.hw-.2)),Q-.065,!1);for(let oe=-4;oe<=4;oe++)B(s.ironB,O+oe*.11-.009,O+oe*.11+.009,v.hw-.168,v.hw-.15,Q,Q+.88);B(s.ironB,O-.46,O+.46,v.hw-.18,v.hw-.14,Q+.88,Q+.915);for(const oe of[O-.46,O+.44])B(s.ironB,oe,oe+.02,v.hw-.14,v.hw,Q+.88,Q+.915)}{const O=(Q,oe,Y,ee,le,fe)=>Le(Q,d,27.85-ee,27.85+ee,-.52+oe,-.52+Y,le,fe);for(const Q of[-1,1]){const oe=Q*.575;O(s.painted,Math.min(.99*Q,1.54*Q),Math.max(.99*Q,1.54*Q),.14,0,2.56);for(let Y=-3;Y<=3;Y++){const ee=oe+Y*.135;O(s.ironB,ee-.013,ee+.013,.017,.04,2.3)}for(const Y of[.04,2.26])O(s.ironB,oe-.415,oe+.415,.021,Y,Y+.04);if(Q<0)for(let Y=0;Y<6;Y++){const ee=oe-.405+Y*.135;Le(s.timber,d,27.85+.028,27.85+.075,-.52+ee,-.52+ee+.133,0,2.3)}}O(s.painted,-.16,.16,.14,0,2.3),O(s.painted,-.99,.99,.14,2.3,2.56),K(27.85,-.52,1.27,.575,2.56,.16),Le(s.painted,d,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),Le(s.stucco,d,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const qe=xa.find(C=>C.id==="6265201UF1366N_part2");if(qe){const[C,B]=[...qe.ring].sort((me,te)=>st(d,...me)[0]-st(d,...te)[0]).slice(0,2).sort((me,te)=>st(d,...me)[1]-st(d,...te)[1]),O=B[0]-C[0],Q=B[1]-C[1],oe=Math.hypot(O,Q),Y=oe/2,ee=Et([(C[0]+B[0])/2,(C[1]+B[1])/2],[Q,-O]),le=(me,te,xe,Ce,$e,ie,ce)=>Le(me,ee,te,xe,Ce,$e,ie,ce),fe=2.17,pe=1.08,ge=4.22,D=5.7,_=6.06,ne=2.2;M.push(go(ee,0,Y,0,ge,pe,fe,.32)),le(s.stucco,.32,ne,-Y,Y,fe+pe,_),s.soffit.horizontal(At(ee,.32,ne,-pe,pe),fe+pe,!1),le(s.painted,0,.32,-Y,Y,D,_),le(s.painted,-.035,.32,-.083,.083,ge,D),le(s.painted,-.055,0,-Y,Y,D,D+.07),le(s.painted,-.052,0,-Y,Y,ge-.1,ge),le(s.ironB,-.065,0,-.054,.054,3.55,3.92),le(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),le(s.pane,-.342,-.158,-.092,.092,3.51,3.83),le(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),le(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const me of[-.092,.092])le(s.ironB,-.353,-.329,me-.012,me+.012,3.51,3.83);for(const me of[-1,1]){const te=(xe,Ce,$e,ie,ce,ve,Se)=>le(xe,Ce,$e,me>0?ie:-ce,me>0?ce:-ie,ve,Se);te(s.stucco,.32,ne,pe,Y,0,fe+pe),te(s.painted,0,.32,Y-.16,Y,ge,D),te(s.timberDark,.12,.32,.083,Y-.16,ge,D);for(let xe=0;xe<3;xe++){const Ce=(Y-.3)/3,$e=.12+xe*Ce;if(xe===2){te(s.timberDark,.065,.12,$e,$e+Ce-.035,ge+.06,D-.065);for(let ie=0;ie<18;ie++){const ce=ge+.092+.074*ie;te(s.timber,.043,.065,$e+.023,$e+Ce-.058,ce,ce+.042)}}else te(s.glass,.1,.12,$e,$e+Ce-.035,ge+.06,D-.065);xe<2&&te(s.timberDark,.085,.1,$e,$e+Ce-.035,ge+.67,ge+.703)}}for(const me of[-1,1]){const te=me<0?-Y+.16:.083,xe=me<0?-.083:Y-.16;le(s.painted,-.075,.12,te,xe,ge,ge+.045),s.painted.horizontal(At(ee,-.075,0,te,xe),ge,!1)}for(let me=0;me<16;me++){const[te,xe]=$(ee,-.589,(me-7.5)*oe/16),Ce=new Ao(.074,.012,5,9,Math.PI);Ce.rotateY(Math.atan2(-ee.cz,ee.cx)).translate(te,_-.081,xe),Vo.push(Ce)}os(s,{p:B,d:[-ee.cx,-ee.cz],n:[-ee.ax,-ee.az],len:oe,H:_},1.7)}Le(s.painted,d,J.a1-.032,J.a1+.232,-1.7,J.hw,Ee,Ee+.055),P(J.a0,J.a1+.3,-1.7,J.hw),Le(s.painted,d,J.a1,J.a1+.2,-1.7,J.hw,be,Ee),h.push({p:$(d,v.a0+.2,v.hw),q:$(d,v.a1-.2,v.hw),n:[-d.cx,-d.cz],top:3.4}),h.push({p:$(d,v.a1-.2,-v.hw),q:$(d,v.a0+.2,-v.hw),n:[d.cx,d.cz],top:3.4});const Xe=[],pt=[],Pt=new Ke,Tt=new Ke,xt=(C,B,O,Q)=>{const[oe,Y]=$(d,C,B),ee=new U(-Math.sign(B)*d.cx,0,-Math.sign(B)*d.cz),le=new fo().setFromUnitVectors(new U(0,1,0),ee),fe=C0([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);Xe.push(fe.applyQuaternion(le).translate(oe,be+O,Y)),Xe.push(new Fs(Q,14,10).translate(oe+.045*ee.x,be+O,Y+.045*ee.z))};for(const{side:C,along:B,width:O,height:Q,bays:oe}of Qo){const Y=(_,ne,me,te,xe,Ce,$e)=>Le(_,d,ne,me,C*Re-Math.max(C*te,C*xe),C*Re-Math.min(C*te,C*xe),be+Ce,be+$e),ee=B-O/2,le=B+O/2,fe=6.55,pe=qo/2,ge=oe[0]-pe,D=oe[1]+pe;for(const[_,ne]of[[0,ge],[oe[0]+pe,ee-.1],[le+.1,oe[1]-pe],[D,fe-.44],[fe+.44,b]])Y(s.painted,_,ne,-bs-.06,0,-be,2.65);Y(Pt,ge,D,-.025,.016,-.04,F0),Y(s.painted,ee-.1,le+.1,-.3,0,Q+.08,2.65),s.painted.horizontal(At(d,ee-.1,le+.1,C*Re,C*(Re+.27)),be+Q+.08,!1),Y(s.terra,ee-.1,le+.1,-.26,-.025,0,F0);for(const _ of oe){const ne=_-pe,me=_+pe,te=bs,xe=F0;Y(s.terra,ne,me,-te-.04,-.025,0,xe);const Ce=new io;Ce.moveTo(-pe,2.1),Ce.quadraticCurveTo(0,2.32,pe,2.1),Ce.lineTo(pe,2.65),Ce.lineTo(-pe,2.65),Ce.closePath();const $e=new ko(Ce,{depth:te+.05,bevelEnabled:!1,curveSegments:18}),[ie,ce]=$(d,_,C*Re+Math.min(C,0)*(te+.05));$e.applyMatrix4(new M0().makeBasis(new U(d.ax,0,d.az),new U(0,1,0),new U(d.cx,0,d.cz)).setPosition(ie,be,ce));const ve=new Qe($e,e.painted);ve.castShadow=ve.receiveShadow=!0,t.add(ve);const Se=C>0&&_===oe[1],ze=Se?s.timberDark:s.timber,We=(De,je,Fe,Ue,Ye,Be,gt)=>Y(De,_+je,_+Fe,Ue-te,Ye-te,xe+Be,xe+gt);We(s.timberDark,-pe,pe,-.07,-.015,0,2.14),We(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const De of[-1,1])We(s.timberDark,De*.438-.023,De*.438+.023,-.016,.036,0,2.045),We(ze,De*.373-.036,De*.373+.036,.007,.026,.02,1.98);for(const De of[.02,.82,1.9])We(ze,-.34,.34,.007,.026,De,De+.08);for(let De=0;De<6;De++){const je=-.33+De*.11,Fe=ze.seed;for(const[Ue,Ye]of[[.1,.82],[.9,1.9]])Se&&(ze.seed=-(Ye-Ue)),We(ze,je,je+.106,.008,.017,Ue,Ye);ze.seed=Fe}We(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const De of[-.11,0,.11]){const[je,Fe]=$(d,_+De,C*(Re+te-.034));pt.push(new x0(.011,.011,.36,10).translate(je,be+xe+1.36,Fe));for(const gt of[1.19,1.53]){const[Zt,ct]=$(d,_+De,C*(Re+te-.023));Qt.push(new Fs(.017,10,6).translate(Zt,be+xe+gt,ct))}const[Ue,Ye]=$(d,_,C*(Re+te-.051)),Be=new fo().setFromUnitVectors(new U(0,1,0),new U(d.ax,0,d.az));pt.push(new x0(.01,.01,.36,10).applyQuaternion(Be).translate(Ue,be+xe+1.36+De,Ye))}if(xt(_-.32,C*(Re+te-.025),xe+.86,.03),Se)Y(s.terra,_-.307,_+.307,-.82,-.203,xe,xe+.004);else{Y(s.painted,_-.37,_+.37,-.82,-.14,xe,xe+.004);const De=(je,Fe)=>{const Ue=C*(Re+Fe);Tt.horizontal(At(d,je-.035,je+.035,Ue-.035,Ue+.035),be+xe+.006,!0,(Ye,Be)=>{const[gt,Zt]=st(d,Ye,Be);return[.5-C*(gt-je)/.07,.5+C*(Zt-Ue)/.07]})};for(let je=0;je<10;je++)De(_+(je-4.5)*.073,.18);for(const je of[-1,1])for(let Fe=1;Fe<=8;Fe++)De(_+je*.3285,.18+Fe*.073)}Y(s.coir,_-.29,_+.29,-.81,-.22,xe+.004,xe+.019),Y(s.painted,ne,ne+.022,-.46,-.38,1.16,1.25)}Y(s.timberDark,ee-.1,le+.1,-.25,-.19,F0,Q+.08);for(const _ of[ee-.1,le])Y(s.timberDark,_,_+.1,-.19,-.135,F0,Q),Y(s.timber,_+.016,_+.084,-.135,-.128,F0,Q);Y(s.timberDark,ee-.1,le+.1,-.19,-.135,Q,Q+.08),Y(s.timber,ee-.084,le+.084,-.135,-.128,Q,Q+.064);for(const _ of[ee,B]){const ne=_+O/2;Y(s.timberDark,_+.004,ne-.004,-.19,-.16,F0+.004,Q);for(const[me,te]of[[.12,.79],[.9,Q-.1]]){const xe=($e,ie)=>{const ce=_+.06+$e,ve=ne-.06-$e,Se=me+$e,ze=te-$e,We=(je,Fe)=>{const[Ue,Ye]=$(d,je,C*(Re+ie));return[Ue,be+Fe,Ye]},De=[We(ce,Se),We(ve,Se),We(ve,ze),We(ce,ze)];return C===1?De.reverse():De};let Ce=xe(0,.16);for(const[$e,ie]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const ce=xe($e,ie);for(let ve=0;ve<4;++ve){const Se=(ve+1)%4;($e===.028||$e===.037?s.timber:s.timberDark).quad(Ce[ve],Ce[Se],ce[Se],ce[ve])}Ce=ce}s.timber.quad(Ce[0],Ce[1],Ce[2],Ce[3],_,me)}}for(const _ of[-.042,.042])for(const ne of[.24,.85,1.81]){const[me,te]=$(d,B+_,C*(Re+.154));Xe.push(C0([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],me,be+ne-.03,te,10))}xt(B+C*(O/2-.042),C*(Re+.16),.85,.021),Y(s.painted,fe-.44,fe+.44,-.3,0,0,.97),Y(s.painted,fe-.44,fe+.44,-.3,0,2.08,2.65),s.painted.horizontal(At(d,fe-.44,fe+.44,C*Re,C*(Re+.17)),be+2.08,!1),Y(s.terra,fe-.46,fe+.46,-.25,.065,.96,1),s.terra.horizontal(At(d,fe-.46,fe+.46,C*Re,C*(Re-.065)),be+.96,!1),Y(s.timberDark,fe-.44,fe+.44,-.25,-.17,1,2.08),b0(s,Y,fe-.44,fe,1,2.08,-.16,s.timberDark),b0(s,Y,fe,fe+.44,1,2.08,-.16,s.timberDark),Y(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const _ of[5.575,5.876])Y(s.painted,_,_+.029,0,.019,.17,.45);for(const _ of[.17,.422])Y(s.painted,5.604,5.876,0,.019,_,_+.028);for(let _=0;_<10;_++){const ne=.198+.0224*_;Y(s.painted,5.604,5.876,.004,.014,ne,ne+.019)}}const mt=new Qe(Go(pt),e.ironGreen);mt.name="elena-door-grilles",mt.castShadow=mt.receiveShadow=!0,t.add(mt);const de=new Qe(Go(Xe),e.brass);de.name="elena-brass-knobs",t.add(de);const Te=e0.signs[0],[tt,Dt]=$(d,Math.min(Te.along,g-Te.width/2-.05),Re);i.push({x:tt,z:Dt,y:be+Te.up,nx:-d.cx,nz:-d.cz,text:Te.text.join(" "),w:Te.width});const Je=e0.hatch;Le(s.painted,d,Je.along-Je.width/2,Je.along+Je.width/2,Re-.025,Re,Je.up-Je.height/2,Je.up+Je.height/2);const Ot=new Ke;Da(s,d,e0.lantern.along,X0,Ot);const[Kt,Yt]=$(d,e0.lantern.along,0),kt=new Qe(C0([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],Kt,X0-.386,Yt,16),e.ceramicWhite);kt.name="elena-unlit-globe",t.add(kt);{const C=$(d,-.3,Re+.3),B=$(d,-.3,-Re-.3),O=B[0]-C[0],Q=B[1]-C[1],oe=Math.hypot(O,Q),Y=[O/oe,Q/oe];os(s,{p:C,d:Y,n:[Y[1],-Y[0]],len:oe,H:x})}{const C=t0.gateway,B=C.opening[1],O=C.thickness/2,Q=new io;Q.moveTo(-B-.16,0),Q.lineTo(-B,0),Q.lineTo(-B,C.archSpring),Q.absellipse(0,C.archSpring,B,C.archCrown-C.archSpring,Math.PI,0,!0,0),Q.lineTo(B,0),Q.lineTo(B+.16,0),Q.lineTo(B+.16,C.top-.13),Q.quadraticCurveTo(0,C.top+.13,-B-.16,C.top-.13);const oe=new ko(Q,{depth:C.thickness,bevelEnabled:!1,curveSegments:24});oe.rotateY(Math.atan2(Bt.ax,Bt.az));const[Y,ee]=$(Bt,-O,0);oe.translate(Y,0,ee),M.push(oe);const le=new io,fe=C.top-.13;le.moveTo(-.98,fe-.02),le.quadraticCurveTo(0,fe+.27,.98,fe-.02),le.lineTo(.98,fe+.065),le.quadraticCurveTo(0,fe+.355,-.98,fe+.065);const pe=new ko(le,{depth:.42,bevelEnabled:!1,curveSegments:24}),[ge,D]=$(Bt,-.21,0);pe.rotateY(Math.atan2(Bt.ax,Bt.az)).translate(ge,0,D),M.push(pe);for(const[ie,ce,ve]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const Se=ve/2;Le(s.ironB,Bt,ie-Se,ie+Se,ce-Se,ce+Se,0,.004),Le(s.rubber,Bt,ie-Se+.011,ie+Se-.011,ce-Se+.011,ce+Se-.011,.004,.007),Le(s.ironB,Bt,ie-.016,ie+.016,ce-.04,ce+.04,.007,.009)}for(const ie of C.points){const ce=st(Bt,ie[0],ie[1])[1],ve=Math.sign(ce),Se=(Be,gt,Zt,ct,jt,Gt,y)=>Le(Be,Bt,gt,Zt,Math.min(ct*ve,jt*ve),Math.max(ct*ve,jt*ve),Gt,y);Se(s.stucco,-O,O,B+.15,Math.abs(ce),0,C.height),Se(s.painted,-O-.025,O+.025,B+.14,Math.abs(ce),1.99,2.06);for(let Be=0;Be<=8;Be++){const gt=-.9+.091*Be,Zt=Be===0||Be===8?.018:.009;Se(s.ironG,gt-Zt,gt+Zt,B-.044,B-.016,.045,1.99)}for(const Be of[.045,.26,1.01,1.78,1.96])Se(s.ironG,-.92,-.15,B-.05,B,Be,Be+.032);for(const Be of[.23,1.54])Se(s.ironB,-.22,-.1,B-.06,B+.04,Be,Be+.07);const ze=ve>0?1.36:1.15;Se(s.painted,.13,8.75,ze,ze+.18,0,ve>0?2.78:1.88),Se(s.painted,.13,8.75,ze-.025,ze+.205,1.87,1.94);const We=ve>0?2.55:1.02,De=ve>0?1.62:1.07;Se(s.timberDark,We,We+De,ze-.03,ze,.62,2.02);for(let Be=0;Be<28;Be++)Se(s.timber,We,We+De,ze-.045,ze-.03,.63+Be*.049,.67+Be*.049);Se(s.painted,We-.065,We+De+.065,ze-.22,ze,.51,.6),Se(s.terra,We-.08,We+De+.08,ze-.24,ze,.6,.635);for(let Be=0;Be<=12;Be++){const gt=We+De*Be/12;Se(s.ironG,gt-.011,gt+.011,ze-.212,ze-.19,.63,2.07)}for(const Be of[.7,1.46,2.04]){Se(s.ironG,We,We+De,ze-.22,ze-.18,Be,Be+.028);for(const gt of[We,We+De])Se(s.ironG,gt-.012,gt+.012,ze-.2,ze,Be,Be+.028)}for(const Be of[1.3,2.2,4.7,5.6,6.5,7.4])Se(s.painted,Be-.4,Be+.4,.79,ze,0,.31),Se(s.coir,Be-.36,Be+.36,.84,ze-.05,.31,.32);const[je,Fe]=$(Bt,.16,ve*1.01),[Ue,Ye]=$(Bt,.16,ve*2.38);h.push({p:[je,Fe],q:[Ue,Ye],n:[-Bt.ax,-Bt.az],top:2.42,base:1.65})}const _=Ga.walls.find(ie=>ie.id==="elena-north-corner-patio-wall");for(let ie=0;ie<2;ie++){const ce=_.points[ie],ve=_.points[ie+1],Se=Math.hypot(ve[0]-ce[0],ve[1]-ce[1]),ze=[(ve[0]-ce[0])/Se,(ve[1]-ce[1])/Se],We=[ze[1],-ze[0]],De={p:ce,d:ze,n:We,H:_.height},je=mo(De);je(s.stucco,ie===1?.012:-.12,Se,-_.thickness,0,0,_.height),je(s.painted,-.14,Se+.14,-_.thickness-.03,.04,_.height,_.height+.065);const Fe=(Ue,Ye=0)=>[ce[0]+Ue*ze[0]+Ye*We[0],ce[1]+Ue*ze[1]+Ye*We[1]];if(ie)Hc(s,De,t,e,a,Ns.lamp.out+_.thickness/2);else{const{centre:Ue,y:Ye,tileW:Be,words:gt,gap:Zt}=Ns.sign,[ct,jt]=Fe(Ue-.04);i.push({x:ct,z:jt,y:Ye,nx:We[0],nz:We[1],text:gt.join(" "),w:gt.join("").length*Be+2*Zt});const Gt=_.doors[0],y=Math.hypot(Gt.at[0]-ce[0],Gt.at[1]-ce[1]);for(let z=0;z<10;z++){const I=y+Gt.width*(z/10-.5);je(s.timberDark,I,I+Gt.width/10-.003,0,.046,0,Gt.height)}je(s.ironB,y-.07,y-.035,.04,.1,1.07,1.14)}for(const Ue of Ns.climbers.filter(Ye=>Ye.segment===ie))h.push({p:Fe(Ue.from),q:Fe(Ue.to),n:We,top:Ue.base+Ue.height-.17,base:Ue.base,stemAt:ie===0?.36:void 0})}const ne=a0.doorWidth/2;Le(s.painted,c,-2.5/2,a0.wallWidth/2,-.09,.09,0,a0.wallHeight+a0.rise);for(const ie of a0.steps){Le(s.painted,c,-ie.width/2,ie.width/2,ie.front,ie.back,0,ie.top-.02);for(let ce=0;ce<6;ce++){const ve=ie.width*(ce/6-.5);Le(s.terra,c,ve,ve+ie.width/6-.004,ie.front,ie.back-.004,ie.top-.02,ie.top)}}{const{ring:ie,height:ce}=a0.eastPlanter,[,,[ve],[,Se],[ze]]=ie.map(([Gt,y])=>st(c,Gt,y)),[We,De,je]=a0.steps,Fe=-De.width/2,Ue=-.18/2,Ye=(Gt,y)=>$(c,Gt,y),Be=ze+.12,gt=[Ye(Fe,Ue),Ye(Fe,je.front),Ye(Fe,De.back-.004),Ye(Fe,We.back),Ye(-We.width/2,We.back),Ye(ve,We.back),Ye(ve,Se+.03),Ye(ve-.009,Se+.009),Ye(ve-.03,Se),Ye(Be,Se),Ye(Be,-1.119),Ye(ze-.018,-1.119),Ye(ze-.018,Ue),Ye(-2.5/2,Ue)],Zt=(Gt,y,z)=>{for(let I=0;I<z;I++){const[q,j]=Gt[I],[N,H]=Gt[(I+1)%Gt.length],X=y[I]??-.012;X>=ce||s.painted.quad([q,X,j],[N,X,H],[N,ce,H],[q,ce,j])}};Zt(gt,[je.top,De.top-.02,De.top,We.top-.02],gt.length-1);const ct=[Ye(ze+.1,Se+.12),Ye(ve,Se+.12),Ye(ve,Ue-.09),Ye(ze+.1,Ue-.09)];s.painted.horizontal(gt,ce,!0,void 0,[ct]);const jt=ce-.065;Zt(ct,ct.map(()=>jt),ct.length),s.coir.horizontal(ct,jt)}{const ie=a0.rise,ce=ie+a0.doorHeight,ve=ne-.054,Se=ve-.077,ze=s.timberDark,We=ze.seed;Le(ze,c,-ne,ne,-.103,-.086,ie,ce);for(let ct=0;ct<4;ct++){const jt=Se*(ct*.5-1);ze.seed=.17+ct*.23,Le(ze,c,jt+.0015,jt+Se*.5-.0015,-.114,-.101,ie+.009,ce-.084)}ze.seed=We;for(const ct of[-1,1]){const jt=(Gt,y,z,I)=>Le(ze,c,ct>0?Gt:-y,ct>0?y:-Gt,z,-.101,ie,I);jt(Se,ve,-.13,ce-.079),jt(ve+.004,ne,-.125,ce-.046),jt(ve+.012,ve+.027,-.137,ce-.061)}Le(ze,c,-ne,ne,-.125,-.101,ce-.046,ce),Le(ze,c,-ve-.027,ve+.027,-.137,-.101,ce-.061,ce-.046),ze.horizontal(At(c,-ve-.027,ve+.027,-.137,-.103),ce-.061,!1);for(const[ct,jt]of[[ie+.009,ie+.124],[ie+.67,ie+.819],[ce-.168,ce-.079]])Le(ze,c,-Se,Se,-.13,-.112,ct,jt),ze.horizontal(At(c,-Se,Se,-.13,-.114),ct,!1);const De=-ve+.041,je=ie+.81;Le(s.ironB,c,De-.017,De+.017,-.141,-.128,je-.126,je+.058),Le(s.ironB,c,De-.009,De+.009,-.18,-.139,je-.009,je+.009),Le(s.ironB,c,De-.012,De+.079,-.184,-.17,je-.009,je+.009);const[Fe,Ue]=$(c,De+.049,-.129),Ye=new U(-c.cx,0,-c.cz),Be=new fo().setFromUnitVectors(new U(0,1,0),Ye),gt=C0([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);Qt.push(gt.applyQuaternion(Be).translate(Fe,je-.091,Ue));for(const ct of[-ne-a0.frame.width,ne])Le(s.painted,c,ct,ct+a0.frame.width,-.15,.1,0,2.36);Le(s.painted,c,-ne,ne,-.15,.1,ce,2.36),s.painted.horizontal(At(c,-ne,ne,-.15,-.125),ce,!1);const Zt=(ct,jt,Gt,y,z)=>{const I=j=>{const N=ct*(j/8-1),H=.0275*(1+Math.cos(Math.PI*N/ct)),X=(ue,ae)=>{const[Me,Ne]=$(c,N,ue);return[Me,ae+H,Ne]};return[X(jt-.06,y),X(-jt,y),X(-jt,Gt),X(jt-.06,Gt)]};let q=I(0);s.painted.quad(q[0],q[1],q[2],q[3]);for(let j=1;j<=16;j++){const N=I(j);for(let H=z?0:1;H<4;H++){const X=(H+1)%4;s.painted.quad(q[H],N[H],N[X],q[X])}q=N}s.painted.quad(q[3],q[2],q[1],q[0])};Zt(a0.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),Zt(a0.frame.copingHalfWidth,.205,2.34,2.395,!0)}const me=Ga.walls.find(ie=>ie.id==="cervantes-north-garden-wall-west"),[te,xe]=me.points,Ce=Et(xe,[te[0]-xe[0],te[1]-xe[1]]),$e=Math.hypot(te[0]-xe[0],te[1]-xe[1]);Le(s.painted,Ce,0,$e,-.11,.11,0,me.height+it),Le(s.painted,Ce,0,$e,-.14,.14,me.height+it,me.height+it+.065);for(const ie of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])h.push({p:$(Ce,ie,-.13),q:$(Ce,ie+2.12,-.13),n:[-Ce.cx,-Ce.cz],top:2.75,base:1.25});for(const ie of[-.535,-.175])Le(s.ironB,Vt,-1.015,-.665,ie-.175,ie+.175,0,.004),Le(o,Vt,-1.004,-.676,ie-.164,ie+.164,.004,.006);uo.forEach((ie,ce)=>{const ve=it*(ce+1)/uo.length;Le(s.painted,Vt,ie,uo[ce+1]??i0,.02,.78,0,ve-.005),Le(o,Vt,ie-.016,ie+.095,.01,.78,ve-.043,ve+.004)})}Gc(s,e,t,i,h);const rt=Lt,$t=6.05;Le(s.stucco,rt,P0,r0,-St-.3,-St,0,$t),Le(s.stucco,rt,P0,r0,St,St+.3,0,$t),Le(s.painted,rt,P0,r0,-St,St,D0,D0+.25),Le(s.stucco,rt,P0,r0,-St-.3,St+.3,$t-.2,$t),s.soffit.horizontal(At(rt,P0,r0,-St,St),D0,!1),M.push(go(rt,P0-.3,St+.3,0,$t,St-.1,it+1.48,.3)),M.push(go(rt,r0-.3,St+.3,0,$t,1.1,it+1.73,.3));{const[C,B]=$(rt,3.4,0);Da(s,rt,3.4,D0),r.push({x:C,y:D0-.39,z:B}),a.push({x:C,y:D0-.39,z:B,hanging:!0});const O=$(rt,P0-.3,-St-.3),Q=$(rt,P0-.3,St+.3),oe=Q[0]-O[0],Y=Q[1]-O[1],ee=Math.hypot(oe,Y),le=[oe/ee,Y/ee];os(s,{p:O,d:le,n:[le[1],-le[0]],len:ee,H:$t});const fe=$(rt,1.68,St-.01);i.push({x:fe[0],y:it+1.74,z:fe[1],nx:-rt.cx,nz:-rt.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const pe of[-1,1]){const ge=(D,_,ne,me,te,xe,Ce)=>Le(D,rt,_,ne,pe*St-Math.max(pe*me,pe*te),pe*St-Math.min(pe*me,pe*te),it+xe,it+Ce);ge(s.painted,P0,7.1,0,.045,0,.14),ge(s.timberDark,2.24,3.96,0,.084,0,2.3),ge(s.painted,2.18,4.02,0,.26,0,.095),ge(s.terra,2.23,3.97,.08,.24,.095,.11);for(const D of[2.33,3.11]){ge(s.timber,D,D+.76,.084,.11,.11,2.22);for(const[_,ne]of[[.2,.86],[.97,2.13]])ge(s.timberDark,D+.08,D+.68,.11,.132,_,ne),ge(s.timber,D+.11,D+.65,.132,.145,_+.035,ne-.035)}for(const D of[3.02,3.16])ge(s.ironB,D,D+.034,.11,.19,.92,.98);ge(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let D=0;D<18;D++)ge(s.timber,5.16,5.88,.035,.056,1.04+.055*D,1.08+.055*D);ge(s.terra,5.08,5.96,0,.13,.96,1)}}{const C=E0.find(D=>D.id==="miguel-inner"),B=C.pts[C.pts.length-2],O=C.pts[C.pts.length-1],Q=Et(B,[O[0]-B[0],O[1]-B[1]]),oe=Math.hypot(O[0]-B[0],O[1]-B[1]);M.push(go(Q,oe-.6,2.6,0,3.6,.85,it+2,.35));for(const D of[-1,1]){const _=(te,xe,Ce,$e,ie,ce,ve)=>Le(te,qt,xe,Ce,D>0?$e:-ie,D>0?ie:-$e,it+ce,it+ve);_(s.painted,-.36,m0-.94,1.27,1.55,0,3.4),_(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const te of[1.14,1.85]){for(const[xe,Ce]of[[.12,.84],[.95,2.15]])_(s.timber,te,te+.65,1.18,1.2,xe,Ce);_(s.ironB,te+.53,te+.58,1.13,1.19,.89,.95)}_(s.painted,1.03,2.63,1.03,1.265,0,.08);const ne=$(qt,m0-1,D*.54),me=$(qt,m0-1,D*1.7);h.push({p:ne,q:me,n:[-qt.ax,-qt.az],top:3.28,base:2.48})}s.soffit.horizontal(At(qt,-.35,m0,-1.27,1.27),D0,!1),Le(s.painted,qt,-.35,m0,-1.4,1.4,D0,D0+.24);for(const D of[2.55,7.35])Da(s,qt,D,D0);for(const D of[-1,1]){const _=1.27*D,ne=Math.min(_,_-D*.05),me=Math.max(_,_-D*.05);Le(s.timberDark,qt,6.35,7.26,ne,me,it,it+2.14);for(let te=0;te<3;te++)Le(s.timber,qt,6.43,7.18,ne-.02,me+.02,it+.16+te*.63,it+.71+te*.63)}M.push(go(qt,m0-1.18,1.55,0,4,1.05,it+1.68,.24));const Y=$(Q,oe-.6,2.6),ee=$(Q,oe-.6,-2.6),le=ee[0]-Y[0],fe=ee[1]-Y[1],pe=Math.hypot(le,fe),ge=[le/pe,fe/pe];os(s,{p:Y,d:ge,n:[ge[1],-ge[0]],len:pe,H:3.6})}const U0=(C,B)=>{const[O,Q]=st(Vt,C,B);return O>-.95&&O<4.3&&Q<0},g0=(C,B)=>Ln(m,C,B),J0=(C,B)=>u0(n0[1],C,B,.35)||u0(n0[2],C,B,.35)||u0(n0[3],C,B,.35)||u0(n0[0],C,B,.1);for(const C of E0){let B=0;for(let O=0;O+1<C.pts.length;O++){const Q=C.pts[O],oe=C.pts[O+1],Y=Math.hypot(oe[0]-Q[0],oe[1]-Q[1]),ee=[(oe[0]-Q[0])/Y,(oe[1]-Q[1])/Y];for(const le of[-1,1]){const fe=[-ee[1]*le,ee[0]*le],pe=.3;let ge=null,D=null;const _=me=>{if(ge===null)return;const te=ge,xe=me,Ce=Q[0]+ee[0]*((te+xe)/2)+fe[0]*(C.hw+.06),$e=Q[1]+ee[1]*((te+xe)/2)+fe[1]*(C.hw+.06),ie=d1(Ce,$e);if(C.id==="cervantes"&&le>0&&(O===2||O===1&&te>Y-1.3)){ge=null;return}if(C.id==="cervantes"&&O===2){const ce=(Se,ze,We)=>[Q[0]+ee[0]*Se+fe[0]*ze,We,Q[1]+ee[1]*Se+fe[1]*ze],ve=[te,...te<i0&&xe>i0?[i0]:[],xe];for(let Se=1;Se<ve.length;Se++){const ze=ve[Se-1],We=ve[Se],De=.18+it*Math.min(1,ze/i0),je=.18+it*Math.min(1,We/i0),Fe=le>0?.75:.87,Ue=1.62-Fe;s.painted.quad(ce(ze,Fe,De),ce(ze,Ue,De),ce(We,Ue,je),ce(We,Fe,je)),s.painted.quad(ce(ze,Fe,0),ce(ze,Fe,De),ce(We,Fe,je),ce(We,Fe,0)),s.painted.quad(ce(We,Ue,0),ce(We,Ue,je),ce(ze,Ue,De),ce(ze,Ue,0))}ge=null;return}s.painted.obox(Ce,$e,ee[0],ee[1],xe-te,.12,0,ie+.2),ge=null},ne=me=>{if(D===null)return;const te=D,xe=me;if(xe-te>.5){const Ce=C.front+.13,$e=Q[0]+ee[0]*((te+xe)/2)+fe[0]*Ce,ie=Q[1]+ee[1]*((te+xe)/2)+fe[1]*Ce,ce=C.id==="cervantes"&&qa($e,ie)?ps([s.stucco.idx,s.painted.idx]):void 0,ve=1.85;s.stucco.obox($e,ie,ee[0],ee[1],xe-te,.26,-.02,ve),s.painted.obox($e,ie,ee[0],ee[1],xe-te+.02,.32,ve,ve+.06),s.painted.obox($e,ie,ee[0],ee[1],xe-te,.2,ve+.06,ve+.12),ce==null||ce();const Se=[Q[0]+ee[0]*te+fe[0]*C.front,Q[1]+ee[1]*te+fe[1]*C.front],ze=[Q[0]+ee[0]*xe+fe[0]*C.front,Q[1]+ee[1]*xe+fe[1]*C.front];h.push({p:Se,q:ze,n:[-fe[0],-fe[1]],top:ve+.1})}D=null};for(let me=0;me<Y;me+=pe){const te=me+pe/2,xe=Q[0]+ee[0]*te+fe[0]*(C.hw+.06),Ce=Q[1]+ee[1]*te+fe[1]*(C.hw+.06);let $e=!g0(xe,Ce)&&!J0(xe,Ce);for(const ct of E0)ct!==C&&po(ct,xe,Ce).d<ct.hw+.1&&($e=!1);for(const ct of n0)u0(ct,xe,Ce,.05)&&($e=!1);xe>Ze.x0&&xe<Ze.x1&&Ce>Ze.z0&&Ce<Ze.z1&&($e=!1);const ie=C.id==="pool-link"||C.id==="elena-north"&&te<l1+8.8,ce=C.id==="cervantes"&&le>0&&Math.abs(st(c,xe,Ce)[0])<.72,ve=C===f1||C===nn&&(O>0||te>29.6||te<(le>0?18.6:10)),Se=C.id==="cervantes"&&le<0&&U0(xe,Ce);(ce||ie||ve||Se)&&($e=!1);const ze=C.id==="cervantes"&&qa(xe,Ce);$e&&!ze&&ge===null&&(ge=me),(!$e||ze)&&_(me);const We=Q[0]+ee[0]*te+fe[0]*(C.front+.15),De=Q[1]+ee[1]*te+fe[1]*(C.front+.15);let je=!g0(We,De)&&!J0(We,De)&&!Oa(We,De,.3);for(const ct of E0)ct!==C&&po(ct,We,De).d<ct.front+.05&&(je=!1);Math.hypot(We+145.08,De-52.69)<3.3&&(je=!1),(ve||Se||ie||C.id==="elena-north"&&le>0&&te>33||C.id==="cervantes"&&le>0&&B+te>12.5)&&(je=!1),je&&D===null&&(D=me),je||ne(me);const Fe=(C.hw+.15+C.front)/2,Ue=Q[0]+ee[0]*te+fe[0]*Fe,Ye=Q[1]+ee[1]*te+fe[1]*Fe,[Be,gt]=st(Vt,Ue,Ye);!(Be>-.8&&Be<4.2&&gt<-.7&&gt>-3)&&$e&&!g0(Ue,Ye)&&!Oa(Ue,Ye,.1)&&Math.round(te/pe)%2===0&&u.push({x:Ue,z:Ye,nx:fe[0],nz:fe[1],width:C.front-C.hw-.2,lane:C.id,s:B+te})}_(Y),ne(Y)}B+=Y}}s.painted.obox((Ze.x0+Ze.x1)/2,Ze.z1+.1,1,0,Ze.x1-Ze.x0,.2,0,.5),Ic(s),vc(s),wc(t,e);const yt=(C,B,O=!0,Q="")=>{if(!C.vertexCount)return;const oe=new Qe(C.build(),B);oe.castShadow=O,oe.receiveShadow=!0,oe.name=Q,t.add(oe)};yt(Pt,at({key:"elena-sill",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 axis = uCoverA[0].zw;
  vec2 p = wp.xz-uCoverA[0].xy;
  float wear = vnoise(wp*88.)*.23 + fbm3(wp*vec3(15.,36.,15.));
  float bay = 1.-smoothstep(.12,.49,abs(dot(p,axis)-.255));
  float north = step(0.,dot(p,vec2(-axis.y,axis.x)));
  float chips = smoothstep(.75,.81,wear)*(.1+.9*north*bay);
  s.albedo = mix(vec3(.94,.92,.88)*(.93+.12*wear),vec3(.38,.28,.21),chips);
  s.rough = .76;
  s.height = wear*.001-chips*.002;
  return s;
}`}),!0,"elena-whitewash"),yt(Ot,at({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:I0},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec3 eye = normalize(cameraPosition-wp);
  float grazing = pow(1.-min(1.,abs(dot(wn,eye))),4.);
  vec3 ray = reflect(-eye,wn);
  vec2 axis = uCoverA[0].zw;
  vec2 lateral = vec2(-axis.y,axis.x);
  vec2 local = wp.xz-uCoverA[0].xy;
  float along = dot(ray.xz,axis);
  float up = max(.001,ray.y);

  // Intersect the reflected ray with the circular iron hood. The same
  // physical radius and height are used in pendant(). Blur the edge
  // slightly for the rough, weathered glass.
  vec2 centre = axis*(${e0.lantern.along}-uCoverB[0].x);
  vec2 hoodHit = local-centre + ray.xz*((.245-uv.y)/up);
  float hood = 1.-smoothstep(.118,.149,length(hoodHit));

  // Compare the apparent portal width and ceiling height along this
  // direction. Provisional colours approximate limewash and garden sky.
  float run = uCoverB[0].x-sign(along)*dot(local,axis);
  float depth = run/max(.001,abs(along));
  float side = abs(dot(local+ray.xz*depth,lateral));
  float over = wp.y+ray.y*depth-uCoverB[0].z;
  float opening = (1.-smoothstep(-.45,.28,over))
    *(1.-smoothstep(.65,1.12,side/uCoverB[0].y));
  vec3 sky = mix(vec3(.67,.83,.86),vec3(1.,.79,.48),uSkyWarm);
  vec3 plaster = mix(vec3(.70,.60,.44),vec3(.97,.91,.72),abs(along));
  vec3 reflected = mix(plaster,sky,opening);

  vec2 rim = min(uv,vec2(.148,.244)-uv);
  float seal = 1.-smoothstep(.002,.009,min(rim.x,rim.y));
  float dust = .58*fbm3(wp*52.)+.42*vnoise(wp*247.);
  s.albedo = mix(reflected,vec3(.065,.071,.073),.87*hood)*(.64+.64*dust);
  s.alpha = min(.90,.21+.30*dust+.30*grazing+.20*hood+.10*seal);
  s.rough = .12+.24*dust;
  s.clear = .72+.23*seal;
  s.ccRough = .07+.11*dust;
  return s;
}`}),!1,"elena-pendant-glass"),yt(n,w1(),!0,"eva-whitewash"),yt(s.stucco,e.stucco,!0,"stucco"),yt(s.painted,e.painted,!0,"painted"),yt(s.glass,e.glass,!1,"glass"),yt(s.timber,e.timber,!0,"timber"),yt(s.timberDark,e.timberDark,!0,"timberDark"),yt(s.ironG,e.ironGreen,!0,"ironG"),yt(s.ironB,e.ironBlack,!0,"ironB"),yt(s.terra,e.terracotta,!0,"terra"),yt(s.eaveClay,e.pot,!0,"eave-course"),yt(s.roof,e.roof,!0,"roof"),yt(s.soffit,e.painted,!1,"soffit"),yt(s.lantern,e.lanternPane,!1,"lantern"),yt(s.pane,e.lanternPane,!1,"lantern-panes");{const C=new Fs(.032,12,8);for(const B of r){const O=new Qe(C,e.bulb);O.position.set(B.x,B.y,B.z),O.scale.set(1,1.35,1),t.add(O)}}if(Qt.length){const C=new Qe(Go(Qt),e.ironBlack);C.castShadow=!0,C.receiveShadow=!0,C.name="lantern-iron",t.add(C)}if(Vo.length){const C=new Qe(Go(Vo),e.terracotta);C.castShadow=!0,C.receiveShadow=!0,C.name="tile-mouths",t.add(C)}yt(o,e.junctionStone,!0,"elena-inserts"),yt(Tt,Fc(),!1,"elena-lion-border"),yt(s.ceramic,e.ceramicBlue,!1,"ceramic"),yt(s.awning,e.awning,!0,"awnings"),yt(s.shutterG,e.timberGreen,!0,"shutters-green"),yt(s.coir,e.coir,!1,"doormats"),yt(s.hose,e.hose,!0,"hose"),yt(s.rubber,e.rubber,!1,"rubber");for(const[C,B]of M.entries()){const O=new Qe(B,C<2?e.painted:e.stucco);O.castShadow=!0,O.receiveShadow=!0,t.add(O)}{const[C,B]=$(ye,d0/2,0),[O,Q]=$(Lt,r0/2,0),oe=ee=>Math.min(Math.hypot(ee[0]-C,ee[1]-B),Math.hypot(ee[0]-O,ee[1]-Q)),Y=$s.slice().sort((ee,le)=>oe(ee)-oe(le)).slice(0,24);He.uStains.value.forEach((ee,le)=>Y[le]?ee.set(Y[le][0],Y[le][1],Y[le][2],Y[le][3]):ee.set(0,0,0,0))}return{group:t,masses:m,lanterns:a,climbers:h,beds:u,signs:i,bulbs:r}}function Kc(){return{stucco:Cn(),stuccoWarm:Cn(new Ie(1,.97,.92),"stuccoWarm"),painted:Li(),glass:Ui(),timber:Gs(new Ie(.3,.15,.07),"timber"),timberDark:Gs(new Ie(.16,.085,.045),"timberDark"),timberBench:Gs(new Ie(.11,.07,.045),"timberBench"),ironGreen:Ua(new Ie(.035,.085,.055),"ironGreen"),ironBlack:Ua(new Ie(.018,.018,.02),"ironBlack"),terracotta:Fi(),rubber:Ni(),roof:Vi(),leaves:Sa("leaves",.72),bracts:Sa("bracts",.6),fronds:Sa("fronds",.5),bark:Xs(),palmBark:Xs(new Ie(.24,.19,.13),"palmbark"),pot:Bi(),ceramicBlue:Ks(null,new Ie(.55,.62,.78),"ceramicBlue"),ceramicWhite:Ks(null,new Ie(.8,.8,.76),"ceramicWhite"),coping:Hi(),steel:Xi(),poolTile:Zi(),awning:$i(),lantern:Gn(7),lanternPane:Ji(),bulb:Gn(55),foliageCore:Yi(),brass:Oi(),lawnLime:at({key:"elena-rim",surface:`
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
}`}),junctionStone:at({key:"elena-aggregate",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise(wp*410.);
  float stone = smoothstep(.20,.66,vnoise(wp*295.));
  s.albedo = mix(vec3(.138,.127,.11),vec3(.66,.64,.58),stone)*(.82+.40*grit);
  s.rough=.94;
  s.height=.001*(grit+stone);
  return s;
}`}),lawn:at({key:"elena-turf",uniforms:{uPoolPlan:{value:c1()}},surface:`
${i1}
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
}`}),cushion:Wo(new Ie(.72,.68,.6),"cushion"),lounger:Wo(new Ie(.75,.74,.72),"loungerframe"),lifeRing:Wo(new Ie(.75,.12,.06),"lifering"),lifeRingWhite:Wo(new Ie(.8,.8,.78),"liferingw"),soil:Wo(new Ie(.12,.08,.05),"soil"),timberGreen:Gs(new Ie(.035,.11,.06),"timberGreen"),coir:Qi(),hose:Wo(new Ie(.03,.22,.06),"hose"),soilMound:ec()}}function Zc(e,o,t){const{water:n,id:s}=o,r=new Ke,a=new Ke,h=new Ke;h.horizontal(n,Ei);const u=n.map(([i,f],l)=>{const[m,p]=n[(l+n.length-1)%n.length],[d,x]=n[(l+1)%n.length],b=Math.hypot(x-p,d-m);return(w,g)=>[i+(x-p)*w/b,g,f-(d-m)*w/b]});let c=0;for(let i=0;i<n.length;i++){const f=(i+1)%n.length,l=u[i],m=u[f],p=c+Math.hypot(n[i][0]-n[f][0],n[i][1]-n[f][1]);a.quadUV(l(0,-.4),m(0,-.4),m(0,0),l(0,0),[c,-.4],[p,-.4],[p,0],[c,0]);const d=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let x=1;x<d.length;x++){const b=d[x-1],w=d[x];r.quadUV(l(...b),m(...b),m(...w),l(...w),[c,0],[p,0],[p,.03],[c,.03])}c=p}for(const[i,f,l]of[[a,t.poolTile,"mosaic"],[r,t.coping,"coping"],[h,Ki(o),"water"]]){const m=new Qe(i.build(),f);m.name=s+"-"+l,m.receiveShadow=!0,m.castShadow=l==="coping",e.add(m)}}function Jc(e,o){const t=new S0;t.name="pool-gardens";const n=[];for(const l of o)Zc(t,l,e);const s=[],r=(l,m=.022)=>{const p=new ys(l.map(d=>new U(...d)));s.push(new xs(p,l.length*7,m,10,!1))},a=(l,m)=>{s.push(new x0(.055,.07,.028,16).translate(l,.014,m))};function h(l,m,p){const[d,x]=p,b=m[0]-l[0],w=m[1]-l[1],g=Math.hypot(b,w);for(const S of[-1,1]){const[P,k]=S<0?l:m,M=d+b*S/2,v=x+w*S/2;a(P,k),r([[P,0,k],[P,.59,k],[(P+M)/2,.79,(k+v)/2],[M,.56,v],[M,-.96,v]]),n.push({x:P,z:k,r:.09})}for(const S of[-.12,-.44,-.76])s.push(new ds(g,.028,.1).rotateY(-Math.atan2(w,b)).translate(d,S,x))}for(const l of o)for(const m of l.ladders??[])h(...m);for(const{steps:l}of o){if(!l)continue;const{start:[m,p],forward:[d,x]}=l;for(const b of[-.35,.35]){const w=(S,P)=>[m+S*d-b*x,P,p+S*x+b*d],g=w(-.35,0);a(g[0],g[2]),r([g,w(-.35,.68),w(-.21,.86),w(.12,.8),w(.95,.39),w(1.11,.21),w(1.11,-.74)]),n.push({x:g[0],z:g[2],r:.08})}}for(const[l,m]of o.flatMap(p=>p.showers??[]))a(l,m),r([[l,0,m],[l,1.8,m],[l-.03,1.99,m],[l-.19,2.13,m],[l-.33,2.13,m],[l-.36,2.09,m]],.024),s.push(new x0(.031,.068,.046,20).translate(l-.36,2.07,m)),s.push(new x0(.027,.03,.07,16).rotateZ(Math.PI/2).translate(l-.041,1.04,m)),n.push({x:l,z:m,r:.07});const u=[],c=[];for(const[l,m]of o.flatMap(p=>p.covers??[]))u.push(new x0(.14,.14,.008,48).translate(l,.004,m)),c.push(new x0(.012,.012,.003,12).translate(l+.08,.009,m));for(const[l,m]of o.flatMap(p=>p.drains??[])){const p=new Ke;p.box(l-.19,0,m-.19,l+.19,.006,m+.19),u.push(p.build()),c.push(new x0(.15,.15,.006,48).translate(l,.009,m));for(const d of[.054,.079,.104,.129])s.push(new Ao(d,.004,6,48).rotateX(Math.PI/2).translate(l,.013,m));for(let d=0;d<4;d++)s.push(new ds(.27,.005,.008).rotateY(d*Math.PI/4).translate(l,.014,m));s.push(new x0(.042,.042,.01,24).translate(l,.015,m))}for(const[l,m]of[[u,e.coping],[c,e.ironBlack]]){if(!l.length)continue;const p=new Qe(Go(l),m);p.receiveShadow=!0,t.add(p)}const i=[],f=[];for(const{centre:l,rings:m}of o)for(const[p,d]of m??[]){const x=Math.atan2(l[0]-p,l[1]-d);a(p,d),s.push(new x0(.025,.031,1.23,12).translate(p,.615,d));const b=w=>w.translate(0,0,.104).rotateY(x).translate(p,.92,d);s.push(new ds(.042,.04,.21).rotateY(x).translate(p+.08*Math.sin(x),1.135,d+.08*Math.cos(x))),i.push(b(new Ao(.287,.064,14,56)));for(let w=0;w<4;w++)f.push(b(new Ao(.287,.066,14,6,.32).rotateZ(w*Math.PI/2-.16))),f.push(b(new Ao(.351,.006,6,16,Math.PI/2).rotateZ(w*Math.PI/2)));n.push({x:p,z:d,r:.13})}for(const[l,m]of[[s,e.steel],[i,e.lifeRing],[f,e.lifeRingWhite]]){if(!l.length)continue;const p=new Qe(Go(l),m);p.castShadow=p.receiveShadow=!0,t.add(p)}return{group:t,obstacles:n}}function Qc(e){const{group:o,obstacles:t}=Jc(e,[ca,la]),n=new Ke,s=new Ke;n.box(-.55,0,-.45,.55,.51,.45),n.box(-.575,.51,-.475,.575,.57,.475);for(const r of[-1,1]){const a=r*.265;s.box(a-.235,.048,.45,a+.235,.477,.454);for(let h=0;h<10;h++)n.box(a-.228,.062+.04*h,.454,a+.228,.09+.04*h,.472);s.box(a-.02,.38,.471,a+.02,.42,.485)}for(const[r,a]of[[n,e.painted],[s,e.ironBlack]]){const h=new Qe(r.build(),a);h.position.set(-171.28,0,19.6),h.rotation.y=40.1*Math.PI/180,h.castShadow=h.receiveShadow=!0,o.add(h)}return t.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:t}}function e2(e,o,t=!1){const s=Math.max(96,Math.round(512/o*.22)),r=document.createElement("canvas");r.width=512,r.height=s;const a=r.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,s);const h=Math.max(1,Math.round(o/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let c=1;c<h;c++)a.beginPath(),a.moveTo(c/h*512,0),a.lineTo(c/h*512,s),a.stroke();if(a.strokeStyle="#1d3f8f",a.lineWidth=s*.06,a.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(e,512/2,s*.54,512*.86),e==="CALLE ELENA 18 36"){a.clearRect(0,0,512,s);let c=0;for(const i of e.split(" ")){const f=i.length*34;a.fillStyle="#14181e",a.fillRect(c,15,f,66),a.fillStyle="#faf9ed",a.font="bold 44px Georgia, serif",a.fillText(i,c+f/2,50,f-6),c+=f+12}}if(t||e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const c=512/e.length;a.clearRect(0,0,512,s),a.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...e].forEach((i,f)=>{i!==" "&&(a.fillStyle="#181923",a.fillRect(f*c+1,0,c-2,s),a.fillStyle="#fffced",a.fillText(i,(f+.5)*c,s*.54,c-5))})}const u=new sa(r);return u.colorSpace=en,u.anisotropy=4,u}function ss(e,o=18){return new Kn(e.map(([t,n])=>new Ut(t,n)),o)}function t2(e,o){const t=new S0;t.name="props";const n=[],s=[];for(const g of o.signs){const S=g.h??(g.text.length<=3?.18:.22),P=new Xn(g.w,S),k=Ks(e2(g.text,g.w,g.darkTiles),new Ie(.8,.8,.76),"sign-"+g.text.replace(/\s/g,"")),M=new Qe(P,k);M.position.set(g.x+g.nx*.012,g.y,g.z+g.nz*.012),M.lookAt(g.x+g.nx,g.y,g.z+g.nz),t.add(M)}const r=ss([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),a=ss([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),h=ss([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),u=ss([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),c=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],i=ss(c,32),f=i.getIndex().array,l=(c.length-1)*6,m=[],p=[];for(let g=0;g<f.length;g+=l){const S=g+l;m.push(...f.subarray(g,S-6)),p.push(...f.subarray(S-6,S))}i.setIndex(m.concat(p)),i.clearGroups(),i.addGroup(0,m.length,0),i.addGroup(m.length,p.length,1);const d=at({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${be.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${ye.ox},${ye.oz}), vec2(${ye.cx},${ye.cz})));
      float grain = vnoise(wp * 135.);
      float patchiness = fbm3(wp * vec3(12.,17.,12.)) + .19*(grain-.5);
      // Dry salt blooms concentrate on the lower south wall of the pot.
      float lime = smoothstep(.57,.68,patchiness + .102*south - .25*height);
      vec3 clay = vec3(.25,.067,.032) * (.65 + .49*patchiness + .19*grain);
      s.albedo = mix(clay, vec3(.65,.53,.41), lime * mix(.11,.94,south));
      float lip = smoothstep(.411,.428,height) - smoothstep(.43,.447,height);
      float shade = .43 + .57*smoothstep(.025,.135,height);
      shade *= (1. - .33*lip) * (1. - .30*smoothstep(.37,.49,height));
      s.albedo *= shade * mix(.76,.54,south);
      s.rough = .87;
      s.height = grain*.001 + lime*.0013;
      return s;
    }`}),x=(g,S,P,k,M="none",v=!1,A=0)=>{const T=A?new Qe(i,[d,e.soil]):new Qe(v?h:k?r:a,v?e.ceramicBlue:e.pot);A&&!k&&T.scale.set(.66,.64,.66),T.position.set(g,S+(A?.012*(k?1:.7):.03),P);const L=new Qe(u,A?d:e.pot);L.position.set(g,S,P),L.scale.setScalar(k?1:.7),L.receiveShadow=!0,t.add(L),T.rotation.y=g*3.1,T.castShadow=!0,T.receiveShadow=!0,t.add(T);const V=k?.5:v?.55:.31;n.push({x:g,y:S+V+(A&&k?.47-A*.055:k?.45:.26),z:P,r:A&&k?.46:k?.48:.28,n:k?520:180,flower:M,hall:!!A}),s.push({x:g,z:P,r:k?.38:.25})};for(const g of[-1,1]){const[S,P]=$(ye,8.25,g);x(S,be,P,!0,"none",!1,g)}const b=new Ke,w=new Ke;for(const[g,S]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[P,k]=$(ye,g,S),M=(v,A,T,L,V,W,R)=>{const[se,re]=$(ye,g+A,S+T);v.obox(se,re,ye.ax,ye.az,L,V,be+W,be+R)};M(b,0,0,.677,.395,0,.255),M(w,0,0,.636,.357,.255,.292);for(const v of[-1,1])M(b,v*.33,0,.04,.42,.255,.314),M(b,0,v*.19,.62,.04,.255,.314);s.push({x:P,z:k,r:.25}),n.push({x:P,y:be+.57,z:k,r:.28,n:180,flower:"none",hall:!0});for(let v=0;v<3;v++){const[A,T]=$(ye,g+.24*v,S);n.push({x:A,y:be+.81+v*.23+(S>0?.12:0),z:T,r:.34+.03*v,n:235,hall:!0})}}for(const g of[new Qe(b.build(),e.painted),new Qe(w.build(),e.soil)])g.castShadow=g.receiveShadow=!0,g.name="elena-hedge-bed",t.add(g);for(const[g,S,P]of[[1.78,-St+.35,!0],[1.68,St-.35,!0],[5.6,-St+.3,!1]]){const[k,M]=$(Lt,g,S);x(k,it,M,P,"none",!P)}for(const g of[-1,1]){const[S,P]=$(qt,m0-1.72,g*.86);x(S,it,P,!1,"red")}for(const[g,S]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])x(g,0,S,!1,"red");{const g=new Ke,[S,P]=$(Lt,5.75,St-.28),k=Lt.ax,M=Lt.az;for(let A=-2;A<=2;A++)g.obox(S+Lt.cx*A*.082,P+Lt.cz*A*.082,k,M,1.5,.074,.42,.46);for(const A of[.55,.67,.79])g.obox(S+Lt.cx*.17,P+Lt.cz*.17,k,M,1.5,.045,A,A+.105);for(const A of[-.65,.65])g.obox(S+k*A,P+M*A,k,M,.06,.4,0,.42),g.obox(S+k*A+Lt.cx*.17,P+M*A+Lt.cz*.17,k,M,.05,.05,.42,.9);const v=new Qe(g.build().translate(0,it,0),e.timberBench);v.castShadow=!0,v.receiveShadow=!0,t.add(v),s.push({x:S+k*.5,z:P+M*.5,r:.35},{x:S-k*.5,z:P-M*.5,r:.35})}return{group:t,balls:n,obstacles:s}}const o2=`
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
}`,s2=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function a2(e){const o=new S0;o.name="motes";const t=[];for(const s of e){const r=new Float32Array(s.n*3),a=new Float32Array(s.n*4);for(let p=0;p<s.n;p++)a[p*4]=Math.random(),a[p*4+1]=Math.random(),a[p*4+2]=Math.random(),a[p*4+3]=Math.random();const h=new G0;h.setAttribute("position",new dn(r,3)),h.setAttribute("aSeed",new dn(a,4));const u=s.a1-s.a0,c=s.c1-s.c0,i=new Ja({vertexShader:o2,fragmentShader:s2,uniforms:{uTime:He.uTime,uSunColor:He.uSunColor,tShadow:{value:null},uShadowMat:{value:new M0},uBoxMin:{value:new U(0,s.y0,0)},uBoxSize:{value:new U(u,s.y1-s.y0,c)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:sr,depthWrite:!1,transparent:!0}),f=new ar(h,i);f.frustumCulled=!1;const[l,m]=$(s.f,s.a0,s.c0);f.matrixAutoUpdate=!1,f.matrix.makeBasis(new U(s.f.ax,0,s.f.az),new U(0,1,0),new U(s.f.cx,0,s.f.cz)),f.matrix.setPosition(l,0,m),f.renderOrder=20,o.add(f),t.push(i)}return{group:o,bind:(s,r)=>{const a=s.shadow.map;for(const h of t)h.uniforms.tShadow.value=a?a.texture:null,h.uniforms.uShadowMat.value.copy(s.shadow.matrix),h.uniforms.uPx.value=r,h.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,h.visible=!!a}}}async function n2(e,o,t){const n=new S0;n.name="world";const s=Kc(),r=()=>new Promise(G=>setTimeout(G,0));o(.05,"Laying the terracotta");const a=ji(ac(rc)),h=new Qe(Mc(M1),a);h.receiveShadow=!0,h.name="ground",n.add(h);{const G=new G0,F=[[1,d0,-Re,.12],[e0.level.rampLength,d0,.12,Re],[d0,Rt.a1,-Rt.hw,Rt.hw],[Xt.a0,Xt.a1+.3,-1.7,Xt.hw]],K=[],J=[];for(const[Xe,pt,Pt,Tt]of F){const xt=K.length/3;for(const[mt,de]of[[Xe,Pt],[pt,Pt],[pt,Tt],[Xe,Tt]]){const[Te,tt]=$(ye,mt,de);K.push(Te,be,tt)}J.push(xt,xt+2,xt+1,xt,xt+3,xt+2)}if(G.setAttribute("position",new It(K,3)),G.setAttribute("normal",new It(K.map((Xe,pt)=>pt%3===1?1:0),3)),G.setAttribute("uv",new It(new Array(K.length/3*2).fill(0),2)),G.setIndex(J),G.computeVertexNormals(),G.getAttribute("normal").getY(0)<0){for(let Xe=0;Xe<J.length;Xe+=3)[J[Xe+1],J[Xe+2]]=[J[Xe+2],J[Xe+1]];G.setIndex(J),G.computeVertexNormals()}const qe=new Qe(G,a);qe.receiveShadow=!0,n.add(qe)}await r();const u=new Ke,c=(G,F,K,J,Ee,qe,Xe=qe)=>{const pt=(Pt,Tt,xt)=>{const[mt,de]=$(G,Pt,Tt);return[mt,xt,de]};u.quad(pt(F,J,qe),pt(F,Ee,qe),pt(K,Ee,Xe),pt(K,J,Xe))},i=-1.075;c(Vt,0,i0,i,.02,0,it);const[f,l]=$(Vt,0,i),[m,p]=$(Vt,i0,i),d=[-Vt.cx,0,-Vt.cz];u.tri(u.vertex([f,0,l],d,0,0),u.vertex([m,it,p],d,i0,it),u.vertex([m,0,p],d,i0,0)),uo.forEach((G,F)=>c(Vt,G,uo[F+1]??i0,.02,.77,it*(F+1)/uo.length)),n.add(Tc(s,a)),n.add(Sc(s)),n.add(yc(s,a)),n.add(Pc(s,t.foliageDensity)),c(Vt,i0,Qn,-1.12,1.12,it);const x=(G,F=!1)=>{const K=Xe=>st(Vt,...$(Lt,Xe,G))[1],J=F?r0:(-1.12-K(0))/(K(1)-K(0)),[Ee,qe]=$(Lt,J,G);return[Ee,it+(F?.001:0),qe]};u.quad(x(-St),x(St),x(St,!0),x(-St,!0)),c(y0,0,ut.end,-.64,ut.across[0],0,.5),ut.risers.forEach((G,F)=>c(y0,G+bo,ut.risers[F+1]??ut.end,ut.across[0],ut.across[1],.5*(F+1)/ut.risers.length)),n.add(Dc(s));const b=E0.find(G=>G.id==="miguel-inner");for(let G=1;G<b.pts.length;G++){const[F,K]=b.pts[G-1],[J,Ee]=b.pts[G],qe=Et([F,K],[J-F,Ee-K]);c(qe,-.07,Math.hypot(J-F,Ee-K)+.07,-1.15,1.15,it+5e-4*G)}const w=(G,F)=>{const[K,J]=$(qt,-.35,G);if(F)return[K,it+.002,J];const qe=(-1.5-st(Ht,K,J)[1])/(qt.ax*Ht.cx+qt.az*Ht.cz);return[K+qt.ax*qe,it,J+qt.az*qe]};u.quad(w(-1.27,!0),w(1.27,!0),w(1.27,!1),w(-1.27,!1)),h1.draw(u);const g=new Qe(u.build(),a);g.receiveShadow=!0,g.name="cervantes-upper-lane",n.add(g),o(.2,"Raising the walls");const S=Xc(s);S.signs.push(...Tr),n.add(S.group),n.add(oc(s,t.foliageDensity,!1)),await r(),o(.45,"Filling the pools");const P=Qc(s);n.add(P.group);const k=t2(s,S);n.add(k.group),await r();const M=[...P.obstacles,...k.obstacles],v=(G,F)=>{if(uc(G,F))return!1;const[K,J]=st(ye,G,F);if(K>=Rt.a1-.34&&K<=Xt.a1&&Math.abs(J)<Xt.hw)return!1;const Ee=K>d0-.55?1.15:Re;let qe=K>=-1.38&&K<Rt.a1-.34&&Math.abs(J)<Ee-.22;if(ja(K,J,.22)&&(qe=!0),K>=0&&K<Rt.a1&&Math.abs(J)<Re&&!qe)return!1;for(const Je of E0){const Ot=po(Je,G,F);Ot.d<=Je.hw-.05&&Ot.s>=Je.walk[0]&&Ot.s<=Je.walk[1]&&(qe=!0)}if(!qe)for(const Je of n0)u0(Je,G,F,-.22)&&(qe=!0);!qe&&G>Ze.x0+.25&&G<Ze.x1&&F>Ze.z0+.25&&F<Ze.z1-.25&&(qe=!0),!qe&&G>-137.65&&G<-119.7&&F>85.8&&F<99.3&&(qe=La(G,F)||G>-137.58+Math.max(0,F-89.43)*.45&&G<-121&&F>86.3&&F<98);const[Xe,pt]=st(ks,G,F);Xe>=-.56&&Xe<xo-.22&&Math.abs(pt)<.31&&(qe=!0);const[Pt,Tt]=st(y0,G,F);if(Pt>=0&&Pt<ut.end&&(Tt<-.6||Tt>ut.across[1])&&Math.abs(Tt)<1.4||Pt>2.4&&Pt<3.7&&Math.abs(Tt)>.61&&Math.abs(Tt)<1.4||(qe=br(G,F)||wi(G,F)||bn(G,F)||(zr(G,F)??qe),wr(G,F)||!qe&&!vr(G,F))||F>89&&F<101&&G<-134&&G>-140&&(O0(G,F,Ba)||lr(G,F,Ba)<.22))return!1;const[xt,mt]=st(qt,G,F);if(xt>m0-1.39&&xt<m0-.78&&Math.abs(mt)>.8&&Math.abs(mt)<1.8||xt>-.78&&xt<.1&&Math.abs(mt)>.63&&Math.abs(mt)<1.9)return!1;const[de,Te]=st(Bt,G,F);if(de>-1&&de<.4&&Math.abs(Te)>.51&&Math.abs(Te)<3.9)return!1;const[tt,Dt]=st(Lt,G,F);if(Math.abs(tt-r0+.15)<.36&&Math.abs(Dt)>.9&&Math.abs(Dt)<St+.3||tt>P0-.48&&tt<P0+.15&&Math.abs(Dt)>1.14&&Math.abs(Dt)<1.94||zi(G,F,.38)||ki(G,F,.38))return!1;for(const Je of M)if(Math.hypot(G-Je.x,F-Je.z)<Je.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const A=_c(s,S,t.foliageDensity,(G,F,K)=>Oa(G,F,K),k.balls);n.add(A.group);const T=ic(A.group,s,t.foliageDensity);for(const G of A.obstacles)M.push(G);await r();const L=[];for(const G of S.lanterns.filter(F=>F.hanging)){const F=new nr(16761993,1.3,6.5,2);F.position.set(G.x,G.y-.9,G.z),F.castShadow=!1,n.add(F),L.push(F)}const V=[];{const[G,F]=$(ye,d0/2,0);V.push([G,F,ye.ax,ye.az,d0/2,Re,X0,2.4]);const[K,J]=$(Lt,(r0+P0)/2,0),[Ee,qe]=$(qt,m0/2,0);V.push([Ee,qe,qt.ax,qt.az,m0/2,1.27,D0,1.5]),V.push([K,J,Lt.ax,Lt.az,(r0-P0)/2,St,D0,2.2])}Ko("covered passages",V.length,He.uCoverA.value.length),V.forEach((G,F)=>{He.uCoverA.value[F].set(G[0],G[1],G[2],G[3]),He.uCoverB.value[F].set(G[4],G[5],G[6],G[7])});const W=V.map(G=>({cx:G[0],cz:G[1],ax:G[2],az:G[3],halfLen:G[4]+1.2,halfWidth:G[5]+.2,height:G[6]+.2,density:.2}));{const G=Rt.a0,F=Xt.a1,[K,J]=$(ye,(G+F)/2,0);W.push({cx:K,cz:J,ax:ye.ax,az:ye.az,halfLen:(F-G)/2,halfWidth:Rt.hw+.2,height:3.6,density:.18})}Ko("shaft air boxes",W.length,Wt.air);const R=(G,F)=>{for(const K of V){const J=G-K[0],Ee=F-K[1],qe=J*K[2]+Ee*K[3],Xe=-J*K[3]+Ee*K[2];if(Math.abs(qe)<K[4]&&Math.abs(Xe)<K[5]+.1)return Math.min(1,(K[4]-Math.abs(qe))/2)}return 0},se=(G,F)=>{for(const Ee of b1.mats){const qe=G-Ee.x,Xe=F-Ee.z,pt=Math.cos(Ee.angle),Pt=Math.sin(Ee.angle);if(Math.abs(pt*qe+Pt*Xe)<Ee.along&&Math.abs(-Pt*qe+pt*Xe)<Ee.across)return"pebble"}const[K,J]=st(ye,G,F);if(ja(K,J)&&Math.abs(J)>Re)return"tile";if(K>0&&K<1.65&&J>.12&&J<Re)return"rubber";for(const Ee of n0)if(u0(Ee,G,F)&&Ee.kind===2)return"glaze";if(bn(G,F)&&e1(G,F)[0]>=.15)return"tile";if(La(G,F)||F>85&&G>-139)return"deck";for(const Ee of E0)if(po(Ee,G,F).d<Ee.hw&&Ee.kind===2)return"glaze";return"tile"},re=a2([{f:ye,a0:.2,a1:d0,c0:-Re+.05,c1:Re-.05,y0:be+.1,y1:X0-.1,n:1400},{f:ye,a0:d0,a1:Xt.a1,c0:-1.7,c1:Xt.hw,y0:be+.1,y1:3.3,n:1600}]);n.add(re.group),e.add(n),o(1,"Ready");const Z=[...A.emitters,{x:Na[0],z:Na[1],kind:"pool"},{x:Fa[0],z:Fa[1],kind:"pool"}];return{group:n,sections:T,mats:s,arch:S,walkable:v,groundY:d1,surfaceAt:se,coverAt:R,airs:W,lights:L,emitters:Z,motes:re}}const r2=2.1,Nn=3.8,i2=.75;class c2{constructor(o){he(this,"x",0);he(this,"z",0);he(this,"yaw",0);he(this,"pitch",0);he(this,"eye",1.62);he(this,"y",0);he(this,"vx",0);he(this,"vz",0);he(this,"phase",0);he(this,"crouchT",0);he(this,"yawVel",0);he(this,"dip",0);he(this,"lastGround",0);he(this,"onStep",null);he(this,"speed",0);this.env=o}teleport(o,t,n,s,r){this.x=o,this.z=t,this.yaw=n*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,t),this.y=r!==void 0?r-this.eye:this.lastGround}update(o,t,n){var k;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(o,.001)*.15;const s=t.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,o*8);const r=t.crouch?i2:t.run?Nn:r2,a=Math.sin(this.yaw),h=-Math.cos(this.yaw),u=Math.cos(this.yaw),c=Math.sin(this.yaw);let i=a*t.move.y+u*t.move.x,f=h*t.move.y+c*t.move.x;const l=Math.hypot(i,f);l>1&&(i/=l,f/=l);const m=i*r,p=f*r,d=l>.01?7:9;this.vx+=(m-this.vx)*Math.min(1,o*d),this.vz+=(p-this.vz)*Math.min(1,o*d);const x=this.x,b=this.z,w=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let M=0;M<w;M++){const v=this.vx*o/w,A=this.vz*o/w,T=this.x+v,L=this.z+A;this.env.walkable(T,L)?(this.x=T,this.z=L):this.env.walkable(T,this.z)?(this.x=T,this.vz*=.5):this.env.walkable(this.x,L)?(this.z=L,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const g=Math.hypot(this.x-x,this.z-b);this.speed=o>0?g/o:0;const S=this.env.groundY(this.x,this.z);Math.abs(S-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=S,this.y+=(S-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const P=this.phase;this.phase+=g*(t.run?2.15:2.6),Math.floor(P/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((k=this.onStep)==null||k.call(this,this.speed))}apply(o,t,n){const s=this.eye-(this.eye-1.05)*this.crouchT,r=t,a=Math.min(1,this.speed/Nn),h=Math.abs(Math.sin(this.phase))*(.022+.03*a)*r*Math.min(1,this.speed/.6),u=Math.sin(this.phase)*.012*r*Math.min(1,this.speed/.6),c=Math.sin(n*1.6)*.004*r,i=Math.cos(this.yaw),f=Math.sin(this.yaw);o.position.set(this.x+i*u,this.y+s+h+c-this.dip*r,this.z+f*u),o.rotation.order="YXZ";const l=So.clamp(-this.yawVel*.012,-.05,.05)*r+Math.sin(this.phase*.5)*.004*r*a;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*r,-this.yaw,l)}}function Vn(e,o,t=!1){const n=Math.floor(e.sampleRate*o),s=e.createBuffer(2,n,e.sampleRate);for(let r=0;r<2;r++){const a=s.getChannelData(r);let h=0,u=0,c=0;for(let i=0;i<n;i++){const f=Math.random()*2-1;t?(h=.99765*h+f*.099,u=.963*u+f*.2965,c=.57*c+f*1.0526,a[i]=(h+u+c+f*.1848)*.18):a[i]=f}}return s}function Un(e,o,t){const n=Math.floor(e.sampleRate*o),s=e.createBuffer(2,n,e.sampleRate);for(let r=0;r<2;r++){const a=s.getChannelData(r);for(let h=0;h<n;h++){const u=h/e.sampleRate;a[h]=(Math.random()*2-1)*Math.pow(1-u/o,3)*.5}for(const h of t){const u=Math.floor((h+r*.0031)*e.sampleRate);u<n&&(a[u]+=.6*(1-h/o))}}return s}class l2{constructor(o){he(this,"ctx",null);he(this,"master");he(this,"dry");he(this,"wetIn");he(this,"wetOut");he(this,"passageSend");he(this,"courtSend");he(this,"noise");he(this,"pink");he(this,"cicadas",[]);he(this,"pools");he(this,"poolGain");he(this,"poolPanner");he(this,"outside");he(this,"nextSong",0);he(this,"nextVoice",0);he(this,"birds");he(this,"whistle");he(this,"enabled",!0);this.pools=o.filter(t=>t.kind==="pool"),this.birds=o.filter(t=>t.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const t=new o;this.ctx=t,t.resume(),this.noise=Vn(t,3),this.pink=Vn(t,6,!0);const n=t.createBiquadFilter();n.type="highpass",n.frequency.value=36;const s=t.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=t.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,t.currentTime,.18),this.master.connect(n).connect(s).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.outside=t.createGain(),this.outside.connect(this.dry),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const r=t.createConvolver();r.buffer=Un(t,.75,[.009,.018,.027,.041,.055]);const a=t.createConvolver();a.buffer=Un(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(r).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(a).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,t=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=t,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,t,n,s=3,r=1.2){const a=this.ctx.createPanner();return a.panningModel="HRTF",a.distanceModel="inverse",a.refDistance=s,a.rolloffFactor=r,a.positionX.value=o,a.positionY.value=t,a.positionZ.value=n,a}beds(){const o=this.ctx;{const s=this.loop(this.pink,1),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.4;const a=o.createGain();a.gain.value=.016;const h=o.createOscillator();h.frequency.value=.07;const u=o.createGain();u.gain.value=.009,h.connect(u).connect(a.gain),h.start(),s.connect(r).connect(a).connect(this.outside)}for(const[s,r,a]of[[-214,8.3,.67],[-75,11.8,.84]]){const h=o.createBiquadFilter();h.type="lowpass",h.frequency.value=750,h.Q.value=-3;const u=o.createGain();u.gain.value=.037;const c=o.createOscillator();c.frequency.value=1/r;const i=o.createGain();i.gain.value=.022,c.connect(i).connect(u.gain);const f=o.createGain();f.gain.value=420,c.connect(f).connect(h.frequency),c.start(),this.loop(this.pink,a).connect(h).connect(u).connect(this.panner(s,0,250,85,.35)).connect(this.outside)}const t=this.birds,n=[];for(const s of t)n.every(r=>Math.hypot(r.x-s.x,r.z-s.z)>12)&&n.push(s);for(const s of n.slice(0,7)){const r=this.loop(this.noise,1),a=o.createBiquadFilter();a.type="bandpass",a.frequency.value=4200+Math.random()*2500,a.Q.value=6;const h=o.createGain();h.gain.value=0;const u=o.createOscillator();u.type="square",u.frequency.value=55+Math.random()*60;const c=o.createGain();c.gain.value=.5,u.connect(c).connect(h.gain),u.start();const i=o.createGain();i.gain.value=0;const f=this.panner(s.x,3.5,s.z,2.5,1.4);r.connect(a).connect(h).connect(i).connect(f),f.connect(this.dry),f.connect(this.wetIn),this.cicadas.push({g:i,p:f,x:s.x,z:s.z})}{const s=this.loop(this.noise,.5),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=600,r.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const a=o.createOscillator();a.frequency.value=.6;const h=o.createGain();h.gain.value=300,a.connect(h).connect(r.frequency),a.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),s.connect(r).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,t){const n=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const r=this.birds.filter(f=>{const l=Math.hypot(o-f.x,t-f.z);return l>5&&l<17}),a=r[Math.floor(Math.random()*r.length)]??this.birds[0];if(!a){this.nextSong=1/0;return}const h=this.panner(a.x,4.4,a.z,8,.65);h.connect(this.outside);const u=.91+Math.random()*.18;let c=n.currentTime+.04;const i=(f,l,m,p,d)=>{const x=n.createOscillator();x.setPeriodicWave(this.whistle);const b=f*(.9+Math.random()*.2);x.frequency.setValueAtTime(l*u,c),x.frequency.exponentialRampToValueAtTime(m*u,c+b*.32),x.frequency.exponentialRampToValueAtTime(p*u,c+b*.86),x.frequency.exponentialRampToValueAtTime(p*u*.92,c+b);const w=n.createGain();w.gain.setValueAtTime(0,c);const g=d*(2+Math.random()*.5);w.gain.linearRampToValueAtTime(g,c+.012),w.gain.exponentialRampToValueAtTime(g*.65,c+b*.62),w.gain.linearRampToValueAtTime(0,c+b),x.connect(w).connect(h),x.start(c),x.stop(c+b),c+=b+.008+Math.random()*.014};if(!s)i(.19,1740,2310,2100,.021),i(.1,2040,1790,1590,.016),c+=.08+Math.random()*.12,i(.13,1470,1690,2590,.019),Math.random()<.7&&i(.15,2610,2490,1780,.014);else{i(.095,2980,3550,2460,.012),c+=.1;const f=3+Math.floor(Math.random()*4);for(let l=0;l<f;l++){const m=3420-l*95;i(.062,m,m*1.15,m*.75,.012-l*.001)}}this.nextSong=c+2.2+Math.random()*4.8}step(o,t,n){if(!this.ctx||!this.enabled)return;const s=this.ctx,r=s.currentTime,a=s.createBufferSource();a.buffer=this.noise;const h=s.createBiquadFilter(),u=s.createBiquadFilter(),c=s.createGain(),i=(n?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let f=.06;switch(o){case"glaze":h.type="bandpass",h.frequency.value=3200,h.Q.value=1.5,f=.09;break;case"pebble":h.type="bandpass",h.frequency.value=2200,h.Q.value=.6,f=.12;break;case"rubber":h.type="lowpass",h.frequency.value=320,h.Q.value=.7,f=.08;break;case"deck":h.type="bandpass",h.frequency.value=1500,h.Q.value=1,f=.05;break;default:h.type="bandpass",h.frequency.value=2400,h.Q.value=1.1,f=.06}if(u.type="peaking",u.frequency.value=350,u.gain.value=8,c.gain.setValueAtTime(0,r),c.gain.linearRampToValueAtTime(.32*i,r+.004),c.gain.exponentialRampToValueAtTime(.001,r+f),a.playbackRate.value=.94+Math.random()*.12,a.connect(h).connect(u).connect(c),c.connect(this.dry),c.connect(this.wetIn),a.start(r,Math.random()*2,f+.02),o==="pebble")for(let l=1;l<3;l++){const m=s.createBufferSource();m.buffer=this.noise;const p=s.createGain();p.gain.setValueAtTime(0,r+l*.025),p.gain.linearRampToValueAtTime(.12*i,r+l*.025+.003),p.gain.exponentialRampToValueAtTime(.001,r+l*.025+.04),m.connect(h),m.connect(p).connect(this.dry),m.start(r+l*.025,Math.random()*2,.05)}}update(o,t,n,s,r,a){if(!this.ctx)return;const h=this.ctx,u=h.listener,c=h.currentTime;u.positionX&&(u.positionX.setTargetAtTime(o,c,.05),u.positionY.setTargetAtTime(t,c,.05),u.positionZ.setTargetAtTime(n,c,.05),u.forwardX.setTargetAtTime(Math.sin(s),c,.05),u.forwardY.value=0,u.forwardZ.setTargetAtTime(-Math.cos(s),c,.05),u.upX.value=0,u.upY.value=1,u.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*r,c,.3),this.courtSend.gain.setTargetAtTime(.25*(1-r),c,.3),this.cicadas.forEach((l,m)=>{const p=Math.max(0,Math.sin(a*(.09+m*.013)+m*2.1));l.g.gain.setTargetAtTime(.019*p*p*(1-.6*r),c,.5)});let i=1/0,f;for(const l of this.pools){const m=Math.hypot(o-l.x,n-l.z);m<i&&(i=m,f=l)}f&&(this.poolPanner.positionX.value=f.x,this.poolPanner.positionZ.value=f.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-i/14),c,.4),this.outside.gain.setTargetAtTime(1-r*.59,c,.32),this.enabled&&c>=this.nextSong&&this.song(o,n)}}const A1=Et([-100.46,74.56],[45.08,-26.42]),h2=(e,o)=>$(A1,e,o),P2=(e,o)=>st(A1,e,o),f2={x0:-125,x1:-46,z0:38,z1:154};function jo(e,o,t,n,s,r,a){const[h,u]=h2(n,s);return{id:e,label:o,photo:"IMG_"+t,x:h,z:u,yaw:r,pitch:a,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const _s=[jo("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),jo("E2A","Eva · pool gate",2504,.045,0,239.6,-12),jo("E2B","Eva · bench",2727,38.4,0,235,-20),jo("E2C","Teodoro · inland",2493,0,40,329.6,-15),jo("E2D","Eva · paving",2732,18.8,0,218,-45),jo("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[Ws,$n]=q1.find(e=>e.id==="jorge").points,u2=Et([Ws[0],Ws[1]],[$n[0]-Ws[0],$n[1]-Ws[1]]),d2=(e,o)=>$(u2,e,o),p2={x0:-140,x1:-15,z0:100,z1:198};function Fo(e,o,t,n,s,r,a,h){const[u,c]=d2(n,s);return{id:e,label:o,photo:"IMG_"+t,x:u,z:c,yaw:r,pitch:a,fov:62,note:h}}const Ls=[Fo("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),Fo("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),Fo("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),Fo("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),Fo("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),Fo("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],m2=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),v2=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],g2={x0:-130,x1:49,z0:90,z1:245},js=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...v2,...m2],Mt=e=>document.getElementById(e);function as(e,o){Mt("loader-bar").style.width=Math.round(e*100)+"%",Mt("loader-text").textContent=o}function Xa(e){const o=Mt("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",Mt("loader").hidden=!0}const w2=()=>new Promise(e=>requestAnimationFrame(()=>e()));function x2(e,o){if(u0(n0[1],e,o)||u0(n0[2],e,o))return"Calle Elena · covered walkway";if(u0(n0[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>Ze.x0&&e<Ze.x1&&o>Ze.z0&&o<Ze.z1)return"North pool";let t="",n=9;for(const s of E0){const r=po(s,e,o).d;r<n&&(n=r,t=s.name)}return t}async function b2(){var ge;const e=Lr(),o=js.find(D=>{var _;return D.id===((_=e.cam)==null?void 0:_.toUpperCase())}),t=_s.find(D=>{var _;return D.id===((_=e.cam)==null?void 0:_.toUpperCase())}),n=Ls.find(D=>{var _;return D.id===((_=e.cam)==null?void 0:_.toUpperCase())}),s=t?_s[0]:n?Ls[0]:o?js[0]:Wa[0];!t&&!o&&!n&&cc();{const D=new URLSearchParams(location.search);D.get("el")&&(Ho.el=Number(D.get("el"))),D.get("az")&&(Ho.az=Number(D.get("az")))}ts&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const r=Mt("view"),a=new qn(e.time?{time:e.time}:{});e.quality?a.value.quality=e.quality:ts&&!localStorage.getItem("villacana-pilot-settings-v2")&&(a.value.quality=qn.defaultQuality(!0)),(e.cam||!e.hud)&&(a.value.flashlight=!1);let h;try{h=new ni(r,()=>a.value)}catch(D){Xa("WebGL 2 is required. "+D.message);return}if(!h.caps.webgl2||!h.caps.halfFloat){Xa("This browser lacks WebGL 2 with half-float render targets.");return}h.debug=e.debug;const u=h.renderer,c=new Za,i=new rr(62,16/9,.05,400);c.add(i),as(.05,"Lighting the sky");const f=new ui(u);c.add(f.dome);const l=new ir(16777215,1);l.castShadow=!0,c.add(l,l.target),h.sun=l;const m=new cr(16773596,0,22,.42,.55,1.6);m.position.set(.12,-.18,0),m.target.position.set(0,-.3,-4),i.add(m,m.target);let p=s.shafts??1;h.viewEV=s.ev??0;let d=Mn(a.value.time);const x=()=>{d=Mn(a.value.time),l.color.copy(d.colour),l.intensity=He.uSunIntensity.value,h.sunColor.copy(d.colour).multiplyScalar(He.uSunIntensity.value/7),h.shaftGain=(a.value.time==="golden"?3.45:1)*p,h.flare=a.value.time==="midday"?.5:1,lc(l,d.dir,To[a.value.quality].shadowSize,t?f2:n?p2:o&&g2),u.shadowMap.needsUpdate=!0,f.refreshEnvironment(c);const D=Math.max(.1,Math.sin(d.sun.elevation*Math.PI/180)),_=He.uSunIntensity.value*Math.pow(D,.6)*.42*(1+.9*He.uSkyWarm.value);He.uGroundBounce.value.setRGB(d.colour.r*.4*_,d.colour.g*.26*_,d.colour.b*.17*_)},b=To[a.value.quality];h.setQuality(b);const w=()=>Math.min(window.devicePixelRatio||1,2),g=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],S=()=>{const[D,_]=g();h.fit(D,_,e.w?1:w()),i.aspect=D/_,i.fov=D<_?78:62,i.updateProjectionMatrix()};S(),x(),as(.15,t?"Building Eva and Teodoro":n?"Building Calle Jorge":o?"Building the Paseo":"Building Calle Elena"),await w2();const P=t||n||o?null:hc().catch(D=>(console.warn("Miguel banana unavailable",D),null)),k=t?(await ua(async()=>{const{buildEva:D}=await import("./index-Cf7cUyRP.js");return{buildEva:D}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildEva(c):n?(await ua(async()=>{const{buildJorge:D}=await import("./index-CcKP2409.js");return{buildJorge:D}},__vite__mapDeps([9,1,7,3,10,11,4,5,6,8]),import.meta.url)).buildJorge(c):o?await(await ua(async()=>{const{buildCoast:D}=await import("./index-BD1VSbQ1.js");return{buildCoast:D}},__vite__mapDeps([12,1,13,7,3,11,4,14,15,5,6,8]),import.meta.url)).buildCoast(c):await n2(c,(D,_)=>as(.15+.7*D,_),b),M=await P;M&&((ge=k.group.getObjectByName("W1"))==null||ge.add(M)),h.setAirBoxes(k.airs),u.shadowMap.needsUpdate=!0;const v=new c2({walkable:k.walkable,groundY:k.groundY});function A(D=!1){var _;(_=k.sections)!=null&&_.update(v.x,v.z,D)&&(u.shadowMap.needsUpdate=!0)}const T=new l2(k.emitters);T.setEnabled(a.value.sound);const L=t??n??o??Wr(e.cam),V=(D,_=!0)=>{v.teleport(D.x,D.z,D.yaw,D.pitch,D.y),A(!0);const ne=D.time??"golden";_&&(h.viewEV=D.ev??0);const me=D.sunEl??NaN,te=D.sunAz??NaN,xe=_?D.warm??0:He.uSkyWarm.value,Ce=!(Object.is(lo.el,me)&&Object.is(lo.az,te))||xe!==He.uSkyWarm.value;if(He.uSkyWarm.value=xe,_&&(p=D.shafts??1,h.shaftGain=(a.value.time==="golden"?3.45:1)*p,lo.el=me,lo.az=te),_&&(!e.time&&a.value.time!==ne||Ce)){e.time||(a.value.time=ne),x();const ie=document.getElementById("s-time");ie&&(ie.value=ne)}if(h.glareWorld=null,h.glareAmt=0,_&&D.glare){v.apply(i,0,0),i.updateMatrixWorld();const ce=new U(D.glare[0]*2-1,D.glare[1]*2-1,.5).unproject(i).sub(i.position).normalize();h.glareWorld=i.position.clone().addScaledVector(ce,11),h.glareAmt=D.glare[2]}const $e=Mt("compare");$e.src="photos-ref/"+D.photo+".jpg"};V(L??s,!!L),v.apply(i,0,0),as(.92,"Compiling shaders"),await u.compileAsync(c,i),as(1,"Ready"),Mt("loader").hidden=!0;let W=e.autostart||!e.hud?"play":"title",se=!!L&&(!e.hud||e.autostart)&&!e.hud;const re=new Set,Z={move:new Ut,run:!1,crouch:!1,lookDX:0,lookDY:0};let G=!1,F=!1;const K={id:-1,x:0,y:0,cx:0,cy:0},J={id:-1,x:0,y:0};let Ee=!1,qe=0,Xe=0;const pt=.0022,Pt=Mt("hud"),Tt=Mt("panel"),xt=Mt("title"),mt=D=>{const _=Mt("toast");_.textContent=D,_.classList.add("show"),clearTimeout(mt.h),mt.h=window.setTimeout(()=>_.classList.remove("show"),1800)},de=D=>{W=D,xt.hidden=D!=="title",Pt.hidden=D==="title"||!e.hud,Tt.hidden=D!=="pause",D!=="play"&&document.pointerLockElement&&document.exitPointerLock()};de(W);const Te=()=>{W==="play"&&a.value.sound&&T.start()};window.addEventListener("click",Te),window.addEventListener("pointerdown",Te),window.addEventListener("touchend",Te,{passive:!0});const tt=()=>{if(!(ts||!e.hud))try{const D=r.requestPointerLock();D&&typeof D.catch=="function"&&D.catch(()=>{})}catch{}};Mt("explore").addEventListener("click",()=>{se=!1,de("play"),tt()});const Dt=()=>de("pause");Mt("title-gear").addEventListener("click",Dt),Mt("btn-pause").addEventListener("click",Dt),Mt("panel-close").addEventListener("click",()=>de(xt.hidden||W!=="title"?"play":"title")),Mt("btn-resume").addEventListener("click",()=>{de("play"),tt()}),Mt("btn-restart").addEventListener("click",()=>{V(s),de("play"),tt(),mt(t?"Back at the Eva lawn":n?"Back at the Jorge bench":o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&W==="play"&&!ts&&de("pause")}),r.addEventListener("click",()=>{W==="play"&&!document.pointerLockElement&&tt()}),window.addEventListener("keydown",D=>{var _,ne;D.repeat||Te(),re.add(D.code),D.code==="Escape"&&(W==="pause"?(de("play"),tt()):W==="play"&&de("pause")),W==="play"&&(D.code==="KeyF"&&!D.shiftKey&&(a.set("flashlight",!a.value.flashlight),mt(a.value.flashlight?"Torch on":"Torch off")),D.code==="KeyF"&&D.shiftKey&&((ne=(_=document.documentElement).requestFullscreen)==null||ne.call(_)),D.code==="KeyG"&&(a.set("bounce",!a.value.bounce),mt(a.value.bounce?"Bounced light on":"Bounced light off")),D.code==="KeyC"&&(G=!G),D.code==="KeyP"&&C())}),window.addEventListener("keyup",D=>re.delete(D.code)),window.addEventListener("blur",()=>re.clear()),document.addEventListener("mousemove",D=>{W==="play"&&(document.pointerLockElement===r?(Z.lookDX+=D.movementX*pt,Z.lookDY+=D.movementY*pt):Ee&&(Z.lookDX+=(D.clientX-qe)*pt*1.4,Z.lookDY+=(D.clientY-Xe)*pt*1.4,qe=D.clientX,Xe=D.clientY))}),r.addEventListener("mousedown",D=>{Ee=!0,qe=D.clientX,Xe=D.clientY}),window.addEventListener("mouseup",()=>Ee=!1);const Je=Mt("stick"),Ot=Je.querySelector("i");Je.addEventListener("touchstart",D=>{const _=D.changedTouches[0],ne=Je.getBoundingClientRect();K.id=_.identifier,K.cx=ne.left+ne.width/2,K.cy=ne.top+ne.height/2,K.x=(_.clientX-K.cx)/(ne.width/2),K.y=(_.clientY-K.cy)/(ne.height/2),D.preventDefault()},{passive:!1});const Kt=D=>{for(const _ of Array.from(D.changedTouches))if(_.identifier===K.id){const ne=Je.getBoundingClientRect();let me=(_.clientX-K.cx)/(ne.width/2),te=(_.clientY-K.cy)/(ne.height/2);const xe=Math.hypot(me,te);xe>1&&(me/=xe,te/=xe),K.x=me,K.y=te,Ot.style.transform="translate("+me*34+"px,"+te*34+"px)"}else _.identifier===J.id&&(Z.lookDX+=(_.clientX-J.x)*.0048,Z.lookDY+=(_.clientY-J.y)*.0048,J.x=_.clientX,J.y=_.clientY);D.preventDefault()},Yt=D=>{for(const _ of Array.from(D.changedTouches))_.identifier===K.id&&(K.id=-1,K.x=K.y=0,Ot.style.transform=""),_.identifier===J.id&&(J.id=-1)};r.addEventListener("touchstart",D=>{if(W!=="play")return;const _=D.changedTouches[0];J.id<0&&(J.id=_.identifier,J.x=_.clientX,J.y=_.clientY),D.preventDefault()},{passive:!1}),window.addEventListener("touchmove",Kt,{passive:!1}),window.addEventListener("touchend",Yt),window.addEventListener("touchcancel",Yt),Mt("btn-crouch").addEventListener("click",()=>G=!G),Mt("btn-run").addEventListener("click",()=>{F=!F,Mt("btn-run").classList.toggle("on",F)}),Mt("btn-torch").addEventListener("click",()=>a.set("flashlight",!a.value.flashlight));const kt=[["exposure",D=>(D>=0?"+":"")+D.toFixed(1)+" EV"],["bodycam",D=>Math.round(D*100)+"%"],["motion",D=>Math.round(D*100)+"%"],["sharpness",D=>Math.round(D*100)+"%"]];for(const[D,_]of kt){const ne=Mt("s-"+D),me=Mt("o-"+D);ne.value=String(a.value[D]),me.textContent=_(Number(ne.value)),ne.addEventListener("input",()=>{a.set(D,Number(ne.value)),me.textContent=_(Number(ne.value))})}const rt=Mt("s-quality"),$t=()=>rt.querySelectorAll("button").forEach(D=>D.classList.toggle("on",D.dataset.q===a.value.quality));$t(),rt.querySelectorAll("button").forEach(D=>D.addEventListener("click",()=>{const _=D.dataset.q;a.set("quality",_),h.setQuality(To[_]),S(),x(),$t(),mt(To[_].label)}));const U0=Mt("s-time");U0.value=a.value.time,U0.addEventListener("change",()=>{a.set("time",U0.value),x()});const g0=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[D,_]of g0){const ne=Mt(D);ne.checked=!!a.value[_],ne.addEventListener("change",()=>a.set(_,ne.checked))}a.on((D,_)=>{for(const[ne,me]of g0)me===_&&(Mt(ne).checked=!!D[me]);_==="sound"&&(T.setEnabled(D.sound),D.sound&&T.start())});const J0=Mt("photo-views");for(const D of[...Wa,...js,...Ls,..._s]){const _=document.createElement("button");_.innerHTML="<b>"+D.id+"</b>"+D.label,_.title=D.note+" ("+D.photo+")",_.addEventListener("click",()=>{if(_s.includes(D)!==!!t||js.includes(D)!==!!o||Ls.includes(D)!==!!n){const ne=new URL(location.href);ne.searchParams.set("cam",D.id),location.assign(ne);return}V(D),de("play"),tt()}),J0.appendChild(_)}const yt=Mt("t-compare");yt.addEventListener("change",()=>Mt("compare").hidden=!yt.checked);const C=()=>{h.render(c,i,{time:performance.now()/1e3,dt:1/60});const D=r.toDataURL("image/jpeg",.92),_=document.createElement("a"),ne=new Date,me=te=>String(te).padStart(2,"0");_.download="villacana-"+ne.getFullYear()+"-"+me(ne.getMonth()+1)+"-"+me(ne.getDate())+"T"+me(ne.getHours())+"-"+me(ne.getMinutes())+"-"+me(ne.getSeconds())+".jpg",_.href=D,_.click(),mt("Still saved")};Mt("btn-save").addEventListener("click",C),window.addEventListener("resize",S);let B=performance.now(),O=0,Q=0,oe=0,Y=0,ee="",le=0;const fe={camera:i,pipeline:h,scene:c,store:a,world:k,player:v,frames:0,fps:0,openPanel:Dt,goHero:V};window.__pilot=fe;const pe=D=>{const _=Math.min(.1,(D-B)/1e3);B=D;const ne=D/1e3;He.uTime.value=ne;const me=a.value;if(He.uBounce.value+=((me.bounce?1:0)-He.uBounce.value)*Math.min(1,_*6),m.intensity=me.flashlight?14:0,W==="play"&&!se){const te=xe=>re.has(xe)?1:0;Z.move.set(te("KeyD")-te("KeyA")+K.x,te("KeyW")+te("ArrowUp")-te("KeyS")-te("ArrowDown")-K.y),Z.lookDX+=(te("ArrowRight")-te("ArrowLeft"))*_*1.8,Z.run=re.has("ShiftLeft")||re.has("ShiftRight")||F||Math.hypot(K.x,K.y)>.95,Z.crouch=G,v.update(_,Z,me.motion)}else W==="title"&&(Z.lookDX=Math.sin(ne*.15)*6e-4,Z.lookDY=0,Z.move.set(0,0),v.update(_,Z,me.motion));if(Z.lookDX=0,Z.lookDY=0,v.apply(i,se?0:me.motion,ne),A(),f.follow(i),T.update(i.position.x,i.position.y,i.position.z,v.yaw,k.coverAt(v.x,v.z),ne),W==="play"&&e.hud){const te=t?"Eva · Teodoro · provisional":n?"Jorge · provisional":o?"Paseo · provisional":x2(v.x,v.z);te!==ee&&(ee=te,le=ne,Mt("place").textContent=te),Mt("place").style.opacity=ne-le<3.5?"1":"0"}k.motes.group.visible=me.shafts,k.motes.bind(l,h.height/(2*Math.tan(i.fov*Math.PI/360))),h.render(c,i,{time:ne,dt:_}),O++,Y++,oe+=_,oe>1&&(Q=Y/oe,Y=0,oe=0),fe.frames=O,fe.fps=Math.round(Q),requestAnimationFrame(pe)};v.onStep=D=>T.step(k.surfaceAt(v.x,v.z),D,Z.crouch),requestAnimationFrame(pe)}b2().catch(e=>Xa(String(e&&e.message?e.message:e)));export{Ke as M,A1 as a,a2 as b,u2 as c,d2 as d,n1 as e,Jc as f,Kc as g,O0 as h,lr as i,P2 as l,et as m,an as p,Ct as r,st as t,Jt as x};
