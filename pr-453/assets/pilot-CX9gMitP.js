const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-SHK218R9.js","./asset-C5CDukNm.js","./RoundedBoxGeometry-BDfb2cNM.js","./skeleton-DFbt8Vyp.js","./materials-BE6-4svs.js","./materials-DcSsTxAD.js","./modulepreload-polyfill-B5Qt9EMX.js","./middle_pool-Pc66FF2F.js","./junction_lawns-CobQDYWF.js","./index-B-zLHcZC.js","./jorge-lane-CU7BcE0I.js","./pool-levels-Dda9LpCa.js","./index-jbVCI9C3.js","./smooth-path-CNis5DFP.js","./paseo-details-sYFtk_yp.js","./catalog-1AhmFygb.js"])))=>i.map(i=>d[i]);
var t1=Object.defineProperty;var o1=(e,o,t)=>o in e?t1(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var ee=(e,o,t)=>o1(e,typeof o!="symbol"?o+"":o,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as pn,a as $e,g as uo,l as s1,m as no,c as n0,d as Ea,n as a0,e as _o,w as Ct,f as L0,G as a1,h as Os,i as Ys,j as v0,k as Jt,o as Aa,s as n1,_ as Es}from"./middle_pool-Pc66FF2F.js";import{V as qt,C as Pe,b as B,D as r1,R as pa,H as ws,B as c0,F as pt,O as i1,S as va,M as je,c as ma,W as vn,L as Wo,d as yt,e as o0,U as Xs,f as c1,g as l1,N as f1,h as u1,P as h1,i as d1,j as p1,I as ls,k as v1,l as m1,m as g1,n as w1,o as xs,p as mn,q as gn,r as x1,s as b1,t as l0,G as Bt,u as ga,v as Ta,a as y1,w as B0,x as M1,y as S1,z as wn,A as k1,E as xn,J as Ut,K as ro,Q as bn,T as ns,X as qo,Y as Ks,Z as fs,_ as z1,$ as wa,a0 as xa,a1 as io,a2 as yn,a3 as Ca,a4 as P1,a5 as D1,a6 as E1,a7 as A1,a8 as T1,a9 as C1}from"./asset-C5CDukNm.js";import{c as Zt,a as bs,d as Ga,b as As,e as k0,l as qa,f as $o}from"./junction_lawns-CobQDYWF.js";function rs(e){let o=0;for(let t=0;t<e.length;t++){const a=e[t],s=e[(t+1)%e.length];o+=a[0]*s[1]-s[0]*a[1]}return o/2}function g0(e,o,t){let a=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){const n=t[s][0],f=t[s][1],p=t[r][0],l=t[r][1];f>o!=l>o&&e<(p-n)*(o-f)/(l-f)+n&&(a=!a)}return a}function Mn(e,o,t,a,s,r){const n=s-t,f=r-a,p=n*n+f*f;let l=p>0?((e-t)*n+(o-a)*f)/p:0;return l=Math.max(0,Math.min(1,l)),Math.hypot(e-(t+l*n),o-(a+l*f))}function G1(e,o,t){let a=1/0;for(let s=0;s+1<t.length;s++)a=Math.min(a,Mn(e,o,t[s][0],t[s][1],t[s+1][0],t[s+1][1]));return a}function q1(e){let o=1/0,t=1/0,a=-1/0,s=-1/0;for(const r of e)o=Math.min(o,r[0]),t=Math.min(t,r[1]),a=Math.max(a,r[0]),s=Math.max(s,r[1]);return[o,t,a,s]}function gt(e,o){const t=Math.hypot(o[0],o[1]),a=o[0]/t,s=o[1]/t;return{ox:e[0],oz:e[1],ax:a,az:s,cx:-s,cz:a}}function Be(e,o,t){const a=o-e.ox,s=t-e.oz;return[a*e.ax+s*e.az,a*e.cx+s*e.cz]}function $(e,o,t){return[e.ox+e.ax*o+e.cx*t,e.oz+e.az*o+e.cz*t]}const Fo=(e,o,t)=>Math.max(o,Math.min(t,e)),Ft={axis:pn.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},Ye={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:$e.end,stoneFrom:$e.across[0]}},Ra={along:8*Ye.ramp.pitch-Ye.gate,across:2*Ye.ramp.pitch-(Ye.ramp.crossPhase+1.5*Ye.ramp.pitch)},we=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:Ia,apron:Ts,lane:Cs}=Ft,Sn=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Ia.along.map(we)}));
  vec2 d = p - vec2(${Ia.origin.map(we)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${we(Ft.crossing)};
  pitch = apron ? ${we(Ts.pitch)} : ${we(Cs.pitch)};
  edge = (apron ? ${we(Ts.edge)} : ${we(Cs.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${we(Ft.slot)} : ${we(Ft.crossing)}),
              w.y + (apron ? ${we(Ts.crossPhase)} : ${we(Cs.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${we(Ft.slot)}) < ${we(Ft.slotHalfBand)}
      || abs(w.x-${we(Ft.crossing)}) < ${we(Ft.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:_a,ramp:R1,porch:Wa}=Ye,I1=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${we(_a.phase)},0.);
  vec2 landing = (p + vec2(${we(Ra.along)},${we(Ra.across)}))
                  * (${we(_a.pitch)}/${we(R1.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${we(Wa.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${we(Wa.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,_1=`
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
`,H0=gt(Ft.axis.origin,Ft.axis.along),f0=(e,o)=>Be(H0,e,o),Rt=(e,o)=>$(H0,e,o),kn=30,W1=gt(Zt.foot,[Zt.toward[0]-Zt.foot[0],Zt.toward[1]-Zt.foot[1]]),ba=e=>$(W1,kn,-e),ys=f0(...ba(0))[0],ho=[[2,.85],[6.4,.95],[Ft.slot,.57],[Ft.crossing,.57],[ys,.6]];function co(e){for(let o=1;o<ho.length;o++){const[t,a]=ho[o-1],[s,r]=ho[o];if(e<=s)return a+(r-a)*Math.max(0,(e-t)/(s-t))}return .6}function L1(e,o){const[t,a]=f0(e,o);return t>=2&&t<ys&&Math.abs(a)<1.15?co(t):void 0}function F1(e,o){const[t,a]=f0(e,o);return t>=2.2&&t<ys+.35&&Math.abs(a)<(t<=11.45?.78:.69)}function Zs(e,o){const[t,a]=f0(e,o);return t<25.6&&Math.abs(a)<2.3}function j1(e,o){const[t,a]=f0(e,o);return t>14&&t<25.7&&a>0&&a<2.25}function N1(e,o){const[t,a]=f0(e,o);return a>0&&a<1.25&&(Math.abs(t-17.48)<.93&&a>.67||Math.abs(t-22.83)<.86&&a>.54)}function us(e){const o=e.map(t=>t.length);return()=>e.forEach((t,a)=>{t.length=o[a]})}const T0={x:-170.47,z:63.99,turn:-45,soil:.6},Ro=93.6,Po=Ro-bs.end,Ne=-.27,Do=-bs.across[0],V0=bs.risers.map(e=>Ro-e),lo=71.7,Ms=123;function ao(e,o){return o<Do?Ne*V0.filter(t=>e>t).length/V0.length:Ne*Fo((e-Po)/bs.end,0,1)}function U1(e,o){const[t,a]=f0(e,o);if(t>=lo&&t<=Ms&&Math.abs(a)<=.95)return ao(t,a);if(t>=94.6&&t<=96.6&&a>=-2&&a<-.95)return Ne}function V1(e,o){const[t,a]=f0(e,o);return t>=64&&t<Ms-.35&&Math.abs(a)<(t<71.7?.56:.61)||t>=94.85&&t<=96.35&&a>-1.76&&a<0}function Gs(e,o){const[t,a]=Rt(e,o);return{x:t,z:a}}const $1=[[26,-.45,1.5],[29.7,-.45,1.5]],D0=gt(uo.center,uo.forward),w0=(e,o)=>$(D0,e,o),zn=(e,o)=>Be(D0,e,o),{beds:B1,openings:H1,doorway:qs,paving:Qs}=s1,Js=[...Qs.sections,...$1],po=Js.slice(1).flatMap(([e,o,t],a)=>{const[s,r,n]=Js[a];return s<e?[{a:s,b:e,l:r,r:o,t:n,s:t}]:[]});function La(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[t,a]=zn(e,o),s=.23;if(t<-7.6||t>Js.at(-1)[0]-s)return!1;if(t<.35)return Math.abs(a)<uo.opening/2-s;const r=po.find(f=>t<=f.b),n=(t-r.a)/(r.b-r.a);return a>r.l+(r.r-r.l)*n+s&&a<r.t+(r.s-r.t)*n-s}const Pn=H1.map(e=>{const[o,t]=e.facade,a=t[0]-o[0],s=t[1]-o[1],r=gt(o,[a,s]);return{...e,frame:r,mid:Math.hypot(a,s)*e.at}}),kt=gt([...Ye.origin],[...Ye.along]),xt=Ye.end,Eo=[0,10,18,20.78,22.212226,23.61,29.5,xt],Nt=e=>-.88552083*Math.max(0,(e-29.5)/(xt-29.5)),d0=(e,o=0)=>$(kt,e,o+Nt(e)),Rs=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(Ye.gate-Ye.ramp.end)/13.2];function rt(e){const o=Math.max(1,Eo.findIndex(t=>t>=e));return Rs[o-1]+(Rs[o]-Rs[o-1])*(e-Eo[o-1])/(Eo[o]-Eo[o-1])}function Ss(e,o){const[t,a]=Be(kt,e,o);return[t,a-Nt(t)]}function O1(e,o){const[t,a]=Ss(e,o);if(Math.abs(t-22.212226)<.77&&a>=-2.1&&a<-1)return .6;if(t>=-1e-7&&t<=xt&&Math.abs(a)<=1)return rt(t)}function Y1(e,o){const[t,a]=Ss(e,o);if(!(t<-.5||t>xt||Math.abs(a)>1.5))return Math.abs(t-22.212226)<.77&&a<-.74?!0:t>=-1e-7&&Math.abs(a)<(t>xt-.45?.61:.77)}const X1=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,t,a])=>[[e,t],[o,t],[o,a],[e,a]].map(([s,r])=>$(kt,s,r)));function K1(e,o){const[t,a]=Be(kt,e,o);return t>11&&t<34.6&&a>-4.2&&a<5.4}const Z1=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,t,a,s])=>{const[r,n]=d0(Number(o));return{id:"W2-"+e,label:String(s),photo:"IMG_"+e,x:r,z:n,yaw:Number(t),pitch:Number(a),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),Q1=[{s:11.45,c:-2.34,y:2.29,nx:-kt.ax,nz:-kt.az},{s:26.68,c:1.04,y:2.03,nx:-kt.cx,nz:-kt.cz}].map(({s:e,c:o,y:t,nx:a,nz:s})=>{const[r,n]=$(kt,e,o);return{x:r,y:t,z:n,nx:a,nz:s,w:.69,text:"CALLE EVA"}}),Ao={x0:-186,x1:-117,z0:10,z1:126},J1={x0:-250,x1:-100,z0:-20,z1:140},er=36.4552,tr=-5.05,[or,sr]=w0(-1.45,0),[ar,nr]=w0(12,.14),ea=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...Z1,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Gs(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Gs(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Gs(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:or,z:sr,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:ar,z:nr,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function rr(e){if(!e)return null;const o=e.toUpperCase();return ea.find(t=>t.id===o)??null}const O0={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},Bo={grain:.019,halo:.032,fringe:0,distort:.103},Fa={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function ir(){const e=new URLSearchParams(location.search),o=e.get("q"),t=e.get("t"),a=s=>{const r=e.get(s);return r?Number(r):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in O0?o:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:a("w"),h:a("h"),debug:e.get("debug")}}const Mo=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function Ho(){const e=new r1(new Uint16Array(4),1,1,1);return e.format=pa,e.type=ws,e.needsUpdate=!0,e}const Te={uTime:{value:0},uSunDir:{value:new B(0,1,0)},uSunColor:{value:new Pe(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new Pe(.8,.6,.4)},uSkyZenith:{value:new Pe(.1,.2,.4)},uSkyMid:{value:new Pe(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new Pe(1,.5,.2)},uSkyGround:{value:new Pe(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:Ho()},uProbeB:{value:Ho()},uProbeC:{value:Ho()},uProbeD:{value:Ho()},uProbeOrigin:{value:new B(0,0,0)},uProbeSize:{value:new B(1,1,1)},uProbeOn:{value:0},uPcss:{value:new qt(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new qt(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new qt(0,0,-100,1))},uGroundBounce:{value:new Pe(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new qt(0,0,0,0))},uSkyWarm:{value:0}},ya=new c0;ya.setAttribute("position",new pt([-1,-1,0,3,-1,0,-1,3,0],3));ya.setAttribute("uv",new pt([0,0,2,0,0,2],2));const cr="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",jo=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,lr=new i1(-1,1,1,-1,0,1),Dn=new va,Ma=new je(ya,void 0);Ma.frustumCulled=!1;Dn.add(Ma);function r0(e,o,t={}){return new ma({vertexShader:cr,fragmentShader:e,uniforms:o,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function i0(e,o,t){Ma.material=o,e.setRenderTarget(t),e.render(Dn,lr)}function p0(e,o,t={}){return new vn(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:ws,format:pa,minFilter:Wo,magFilter:Wo,depthBuffer:!1,generateMipmaps:!1,...t})}const fr=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${jo}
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
}`,ur=`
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
}`;class hr{constructor(o,t){ee(this,"rt");ee(this,"tmp");ee(this,"gtao");ee(this,"blur");ee(this,"frame",0);this.rt=p0(o,t,{type:Xs}),this.tmp=p0(o,t,{type:Xs}),this.gtao=r0(fr,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new o0},uProj:{value:new o0},uRes:{value:new yt(o,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=r0(ur,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new yt(1/o,1/t)},uProjInv:{value:new o0}})}resize(o,t){this.rt.setSize(o,t),this.tmp.setSize(o,t),this.gtao.uniforms.uRes.value.set(o,t),this.blur.uniforms.uTexel.value.set(1/o,1/t)}render(o,t,a,s){const r=this.gtao.uniforms;r.tDepth.value=a,r.tG.value=s,r.uProjInv.value.copy(t.projectionMatrixInverse),r.uProj.value.copy(t.projectionMatrix),r.uFrame.value=this.frame++%16,i0(o,this.gtao,this.tmp);const n=this.blur.uniforms;n.tAO.value=this.tmp.texture,n.tDepth.value=a,n.uProjInv.value.copy(t.projectionMatrixInverse),i0(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const dr=`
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
}`,pr=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class vr{constructor(o,t){ee(this,"down",[]);ee(this,"up",[]);ee(this,"downMat");ee(this,"upMat");ee(this,"levels",5);this.downMat=r0(dr,{tSrc:{value:null},uTexel:{value:new yt},uClamp:{value:40}}),this.upMat=r0(pr,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new yt},uMix:{value:.9}}),this.build(o,t)}build(o,t){for(const a of[...this.down,...this.up])a.dispose();this.down=[],this.up=[];for(let a=0;a<this.levels;a++){const s=Math.pow(2,a+1);this.down.push(p0(o/s,t/s)),this.up.push(p0(o/s,t/s))}}resize(o,t){this.build(o,t)}get output(){return this.up[0].texture}render(o,t,a,s){let r=t,n=a,f=s;for(let d=0;d<this.levels;d++)this.downMat.uniforms.tSrc.value=r,this.downMat.uniforms.uTexel.value.set(1/n,1/f),i0(o,this.downMat,this.down[d]),r=this.down[d].texture,n=this.down[d].width,f=this.down[d].height;let p=this.down[this.levels-1].texture,l=this.down[this.levels-1].width,i=this.down[this.levels-1].height;for(let d=this.levels-1;d>=0;d--)this.upMat.uniforms.tLow.value=p,this.upMat.uniforms.tHigh.value=this.down[d].texture,this.upMat.uniforms.uTexel.value.set(1/l,1/i),this.upMat.uniforms.uMix.value=d===this.levels-1?0:.85,i0(o,this.upMat,this.up[d]),p=this.up[d].texture,l=this.up[d].width,i=this.up[d].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const mr=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${jo}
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
}`,gr=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${jo}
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
}`,wr=`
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
}`;class xr{constructor(o,t){ee(this,"merged");ee(this,"ldr");ee(this,"fxaa");ee(this,"merge");ee(this,"comp");this.merged=p0(o,t,{generateMipmaps:!0,minFilter:c1}),this.ldr=p0(o,t,{type:Xs}),this.fxaa=r0(wr,{tSrc:{value:null},uRes:{value:new yt(o,t)}}),this.merge=r0(mr,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new yt(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new qt(0,0,0,0)},uGRes:{value:new yt(o,t)}}),this.comp=r0(gr,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new yt(o,t)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:Bo.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:Bo.halo},uFringe:{value:Bo.fringe},uDistort:{value:Bo.distort},uAutoExp:{value:1},uSunUV:{value:new B},uSunCol:{value:new Pe},uFlare:{value:1},uGlare:{value:new B},uWarm:Te.uSkyWarm})}resize(o,t){this.merged.setSize(o,t),this.ldr.setSize(o,t),this.comp.uniforms.uRes.value.set(o,t),this.fxaa.uniforms.uRes.value.set(o,t),this.merge.uniforms.uGRes.value.set(o,t)}setHaze(o,t,a,s){this.merge.uniforms.uHazeCol.value.set(o,t,a,s)}mergeInputs(o,t,a,s,r,n,f,p,l){const i=this.merge.uniforms;i.tDepth.value=f??null,p&&(i.uNear.value=p.near,i.uFar.value=p.far),l&&i.uShaftRes.value.copy(l),i.tColor.value=t,i.tG.value=a,i.tAO.value=s,i.tShaft.value=r,i.tSSR.value=n,i.uAO.value=s?1:0,i.uShaft.value=r?1:0,i.uSSR.value=n?1:0,i0(o,this.merge,this.merged)}finish(o,t,a,s,r){const n=this.comp.uniforms;n.uSunUV.value.copy(r.sunUV),n.uSunCol.value.copy(r.sunCol),n.uFlare.value=r.flare,r.glare?n.uGlare.value.copy(r.glare):n.uGlare.value.set(0,0,0),n.tHdr.value=t,n.tBloom.value=a,n.tExp.value=s,n.tG.value=r.gbuf,n.uEV.value=r.ev,n.uBodycam.value=r.bodycam,n.uSharp.value=r.sharp,n.uGrain.value=r.grain,n.uTime.value=r.time,n.uTone.value=r.tone,n.uAutoExp.value=r.auto?1:0,i0(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,i0(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const br=`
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
}`;class yr{constructor(){ee(this,"a",p0(1,1));ee(this,"b",p0(1,1));ee(this,"mat");ee(this,"first",1);this.mat=r0(br,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new yt(1,1)}})}get texture(){return this.a.texture}render(o,t,a,s,r,n){const f=this.mat.uniforms;f.tColor.value=t,f.tG.value=n,f.tPrev.value=this.a.texture,f.uDt.value=Math.min(r,.1),f.uFirst.value=this.first,f.uSize.value.set(a,s),this.first=0,i0(o,this.mat,this.b);const p=this.a;this.a=this.b,this.b=p}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const vt={segments:24,rectangles:8,mats:4,air:4};function vo(e,o,t){if(o>t)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${t}`)}function J0(e){return{value:Array.from({length:e},()=>new qt(0,0,0,0))}}function Oo(e,o){const t=new Map;for(const a of e){if(!a.id||t.has(a.id))throw Error(`Invalid or duplicate ${o} ID: ${a.id}`);t.set(a.id,a)}return t}function Mr(e){const o=Oo(e,"section"),t=new Map;let a=0,s=0,r=0;for(const w of o.values()){t.set(w.id,Oo(w.lanes,w.id+" lane")),Oo(w.rectangles,w.id+" rectangle"),Oo(w.mats,w.id+" mat");for(const g of w.lanes){if(g.pts.length<2)throw Error(`Empty lane ${w.id}/${g.id}`);a+=g.pts.length-1}s+=w.rectangles.length,r+=w.mats.length}vo("lane segments",a,vt.segments),vo("rectangles",s,vt.rectangles),vo("mats",r,vt.mats);const n=J0(vt.segments),f=J0(vt.segments),p=J0(vt.rectangles),l=J0(vt.rectangles),i=J0(vt.rectangles),d=J0(vt.mats),c={value:new qt(0,0,0,0)};let v=0,u=0,h=0;for(const w of o.values()){const g=t.get(w.id);for(const b of[...g.keys()].sort()){const M=g.get(b);let P=0;for(let D=1;D<M.pts.length;D++){const[z,y]=M.pts[D-1],[C,I]=M.pts[D],H=Math.hypot(C-z,I-y);if(!(H>0&&Number.isFinite(H)&&M.hw>0))throw Error(`Invalid segment ${w.id}/${b}/${D-1}`);n.value[v].set(z,y,C,I),f.value[v++].set(M.hw,M.front,P,M.kind),P+=H}}for(const b of w.rectangles)p.value[u].set(b.f.ox,b.f.oz,b.f.ax,b.f.az),l.value[u].set(b.a0,b.a1,b.c0,b.c1),i.value[u++].set(b.kind,b.y,0,0);for(const b of w.mats)d.value[h].set(b.x,b.z,b.along,b.angle),c.value.setComponent(h++,b.across)}function x(w,g,b){var P,D;const M=(D=(P=t.get(w))==null?void 0:P.get(g))==null?void 0:D.pts;if(!(M!=null&&M[b])||!M[b+1])throw Error(`Missing paving axis ${w}/${g}/${b}`);return{value:new qt(...M[b],...M[b+1])}}return{segment:x,uniforms:{uLaneA:n,uLaneB:f,uRectA:p,uRectB:l,uRectC:i,uMatA:d,uMatAcross:c}}}const Sr=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${vt.air}]; uniform vec4 uAirB[${vt.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${jo}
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
  for (int i = 0; i < ${vt.air}; i++) {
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
  for (int i = 0; i < ${vt.air}; i++) {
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
}`;class kr{constructor(o,t,a,s){ee(this,"rt");ee(this,"mat");ee(this,"frame",0);ee(this,"invVP",new o0);vo("shaft air boxes",s.length,vt.air),this.rt=p0(o,t);const r=Array.from({length:vt.air},()=>new qt),n=Array.from({length:vt.air},()=>new qt);s.forEach((f,p)=>{r[p].set(f.cx,f.cz,f.halfLen,f.halfWidth),n[p].set(f.ax,f.az,f.density,f.height)}),this.mat=r0(Sr,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new o0},uCam:{value:new B},uSunDir:{value:new B},uSunColor:{value:new Pe},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:r},uAirB:{value:n}},{STEPS:String(a)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,t){this.rt.setSize(o,t)}render(o,t,a,s,r,n){const f=s.shadow.map;if(!f)return!1;const p=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),p.tDepth.value=a,p.tShadow.value=f.texture,p.uShadowMat.value.copy(s.shadow.matrix),p.uCam.value.copy(t.position),p.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),p.uSunColor.value.copy(r),p.uFrame.value=this.frame++%32,p.uTime.value=performance.now()/1e3,p.uNear.value=t.near,p.uFar.value=t.far,p.uGain.value=n,p.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,i0(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const zr=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${jo}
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
}`;class Pr{constructor(o,t,a){ee(this,"rt");ee(this,"mat");ee(this,"frame",0);this.rt=p0(o,t),this.mat=r0(zr,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new o0},uProjInv:{value:new o0},uFrame:{value:0}},{SSR_STEPS:String(a)})}resize(o,t){this.rt.setSize(o,t)}render(o,t,a,s,r){const n=this.mat.uniforms;n.tColor.value=a,n.tDepth.value=s,n.tG.value=r,n.uProj.value.copy(t.projectionMatrix),n.uProjInv.value.copy(t.projectionMatrixInverse),n.uFrame.value=this.frame++%16,i0(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const Dr=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class Er{constructor(o,t){ee(this,"renderer");ee(this,"sceneRT");ee(this,"width",2);ee(this,"height",2);ee(this,"preset",O0.balanced);ee(this,"caps");ee(this,"ao",null);ee(this,"shafts",null);ee(this,"ssr",null);ee(this,"bloom");ee(this,"exposure",new yr);ee(this,"comp");ee(this,"debugMat",r0(Dr,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));ee(this,"airs",[]);ee(this,"sun",null);ee(this,"sunColor",new Pe(1,1,1));ee(this,"shaftGain",1);ee(this,"flare",1);ee(this,"glareWorld",null);ee(this,"glareAmt",0);ee(this,"glareV",new B);ee(this,"hazeDensity",.03);ee(this,"hazeScale",1.1);ee(this,"preRender",[]);ee(this,"debug",null);ee(this,"fixedExposure",null);ee(this,"viewEV",0);ee(this,"sunUV",new B);ee(this,"sunTmp",new B);ee(this,"camera",null);ee(this,"shaftResV",new yt(1,1));this.settings=t;const a=new l1({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=a,a.toneMapping=f1,a.outputColorSpace=u1,a.shadowMap.enabled=!0,a.shadowMap.type=h1,a.shadowMap.autoUpdate=!1,a.autoClear=!0,a.setClearColor(0,1);const s=a.getContext(),r=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:r,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:r?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const o=Te.uSkyWarm.value,t=this.hazeScale;this.comp.setHaze(this.sunColor.r*t,this.sunColor.g*t*.8,this.sunColor.b*t*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,t,a,s=1){let r=o*a,n=t*a;const f=this.preset.maxPixels,p=Math.min(1,Math.sqrt(f/(r*n)))*s;r=Math.max(2,Math.round(r*p)),n=Math.max(2,Math.round(n*p)),!(r===this.width&&n===this.height&&this.sceneRT)&&(this.width=r,this.height=n,this.renderer.setPixelRatio(1),this.renderer.setSize(r,n,!1),this.build())}build(){var l,i,d,c;const o=this.width,t=this.height,a=this.preset,s=Math.min(a.msaa,this.caps.maxSamples);this.caps.msaa=s,(l=this.sceneRT)==null||l.dispose();const r=new d1(o,t);r.type=p1,this.sceneRT=new vn(o,t,{type:ws,format:pa,count:2,samples:s,minFilter:Wo,magFilter:Wo,depthBuffer:!0,depthTexture:r,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const n=v=>[Math.max(2,Math.round(o*v)),Math.max(2,Math.round(t*v))];if((i=this.ao)==null||i.dispose(),this.ao=null,a.gtao!=="off"){const[v,u]=n(a.gtao==="half"?.5:1);this.ao=new hr(v,u)}(d=this.shafts)==null||d.dispose();const[f,p]=n(a.rayScale);if(this.shafts=new kr(f,p,a.steps,this.airs),(c=this.ssr)==null||c.dispose(),this.ssr=null,a.ssr!=="off"){const[v,u]=n(a.ssr==="half"?.5:1);this.ssr=new Pr(v,u,a.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,t):this.bloom=new vr(o,t),this.comp?this.comp.resize(o,t):this.comp=new xr(o,t),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,t,a){const s=this.renderer,r=this.settings();for(const c of this.preRender)c(s,o,t);this.camera=t,Te.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,t);const n=this.sceneRT.depthTexture,f=this.sceneRT.textures[0],p=this.sceneRT.textures[1];let l=null;this.ao&&r.ao&&(this.ao.render(s,t,n,p),l=this.ao.rt.texture);let i=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(s,t,n,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let d=null;this.ssr&&r.reflections&&(this.ssr.render(s,t,f,n,p),d=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,f,p,l,i,d,n,t,this.shaftRes()),this.finishFrom(this.comp.merged.texture,a,r),s.setRenderTarget(null)}finishFrom(o,t,a){const s=this.renderer;if(this.bloom.render(s,o,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,t.dt,this.sceneRT.textures[1]),this.debug){const r=this.debugMat.uniforms;let n=o;r.uMode.value=0,this.debug==="ao"&&this.ao?(n=this.ao.rt.texture,r.uMode.value=0):this.debug==="shafts"&&this.shafts?(n=this.shafts.rt.texture,r.uMode.value=2,r.uScale.value=1):this.debug==="g"?(n=this.sceneRT.textures[1],r.uMode.value=2,r.uScale.value=1):this.debug==="depth"?(n=this.sceneRT.depthTexture,r.uMode.value=1):this.debug==="ssr"&&this.ssr?(n=this.ssr.rt.texture,r.uMode.value=2):this.debug==="bloom"?(n=this.bloom.output,r.uMode.value=2,r.uScale.value=1):this.debug==="hdr"&&(n=this.sceneRT.textures[0],r.uMode.value=2,r.uScale.value=.3),r.tSrc.value=n,i0(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const r=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),n=r.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new B(0,0,-1).applyQuaternion(this.camera.quaternion).dot(r)>0&&Math.abs(n.x)<.98&&Math.abs(n.y)<.98&&this.sunUV.set(n.x*.5+.5,n.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const r=this.glareWorld.clone().project(this.camera),n=this.glareWorld.clone().sub(this.camera.position),f=new B(0,0,-1).applyQuaternion(this.camera.quaternion);n.dot(f)>0&&Math.abs(r.x)<.95&&Math.abs(r.y)<.95&&this.glareV.set(r.x*.5+.5,r.y*.5+.5,this.glareAmt)}this.comp.finish(s,o,this.bloom.output,this.exposure.texture,{glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:a.exposure+this.viewEV,bodycam:a.bodycam,sharp:a.sharpness,grain:a.grain?.019:0,time:t.time,tone:a.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,t){const a=this.renderer,s=this.settings();for(const d of this.preRender)d(a,o,t);a.setRenderTarget(this.sceneRT),a.setClearColor(0,1),a.clear(!0,!0,!0),a.render(o,t);const r=this.sceneRT.depthTexture,n=this.sceneRT.textures[0],f=this.sceneRT.textures[1];let p=null;this.ao&&s.ao&&(this.ao.render(a,t,r,f),p=this.ao.rt.texture);let l=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(a,t,r,this.sun,this.sunColor,this.shaftGain)&&(l=this.shafts.rt.texture);let i=null;return this.ssr&&s.reflections&&(this.ssr.render(a,t,n,r,f),i=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(a,n,f,p,l,i,r,t,this.shaftRes()),this.comp.merged.texture}}const u0=Math.PI/180;function Ar(e,o,t){const s=e.getTime()/864e5+24405875e-1-2451545,r=(280.46+.9856474*s)%360,n=(357.528+.9856003*s)%360*u0,f=(r+1.915*Math.sin(n)+.02*Math.sin(2*n))*u0,p=(23.439-4e-7*s)*u0,l=Math.asin(Math.sin(p)*Math.sin(f)),i=Math.atan2(Math.cos(p)*Math.sin(f),Math.cos(f)),c=((280.46061837+360.98564736629*s)%360+t)*u0-i,v=o*u0,u=Math.sin(v)*Math.sin(l)+Math.cos(v)*Math.cos(l)*Math.cos(c),h=Math.asin(u),x=Math.atan2(Math.sin(c),Math.cos(c)*Math.sin(v)-Math.tan(l)*Math.cos(v))+Math.PI;return{elevation:h/u0,azimuth:(x/u0%360+360)%360}}function Tr(e){const o=e.elevation*u0,t=e.azimuth*u0;return[Math.sin(t)*Math.cos(o),Math.sin(o),-Math.cos(t)*Math.cos(o)]}function Cr(e){const o=Math.max(e,1.5),t=1/(Math.sin(o*u0)+.15*Math.pow(o+3.885,-1.253)),s=[.115,.17,.27].map(n=>Math.exp(-n*t)),r=Math.max(...s);return[s[0]/r,s[1]/r,s[2]/r]}const Gr={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},fo={el:NaN,az:NaN},C0={el:NaN,az:NaN};function ja(e){const o=Gr[e],t=Ar(new Date(o.when),er,tr);o.el!==void 0&&o.az!==void 0&&(t.elevation=o.el,t.azimuth=o.az),e==="golden"&&Number.isFinite(C0.el)&&Number.isFinite(C0.az)&&(t.elevation=C0.el,t.azimuth=C0.az),Number.isFinite(fo.el)&&(t.elevation=fo.el),Number.isFinite(fo.az)&&(t.azimuth=fo.az);const a=Tr(t),s=new B(a[0],a[1],a[2]).normalize(),r=Cr(e==="golden"?Math.min(t.elevation,Te.uSkyWarm.value>0?5.5:8.5):t.elevation),n=new Pe(r[0],r[1],r[2]);return Te.uSunDir.value.copy(s),Te.uSunColor.value.copy(n),Te.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),Te.uSkyHorizon.value.setRGB(...o.horizon),Te.uSkyMid.value.setRGB(...o.mid),Te.uSkyZenith.value.setRGB(...o.zenith),Te.uSkyGlow.value.setRGB(...o.glow),Te.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:t,dir:s,colour:n}}const qr=`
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
}`,Rr=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,Na=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${qr}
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
}`;function Ua(e,o){const t={};e?t.MRT="1":t.ENVCOOL="1",o&&(t.DISC="1",t.MOUNTAINS="1");const a=e?Na:Na.replace("layout(location = 1) out highp vec4 gNormal;","");return new ma({vertexShader:Rr,fragmentShader:a,defines:t,uniforms:{uSunDir:Te.uSunDir,uSunColor:Te.uSunColor,uSkyHorizon:Te.uSkyHorizon,uSkyMid:Te.uSkyMid,uSkyGain:e?Te.uSkyGain:{value:1},uExpTex:Te.uExpTex,uSkyZenith:Te.uSkyZenith,uSkyGlow:Te.uSkyGlow,uSkyGround:Te.uSkyGround,uSkyWarm:Te.uSkyWarm,uDisc:{value:60}},side:w1,depthWrite:!1,depthTest:!1,toneMapped:!1})}class Ir{constructor(o){ee(this,"dome");ee(this,"cubeRT");ee(this,"cubeCam");ee(this,"capScene",new va);ee(this,"pmrem");ee(this,"envRT",null);this.renderer=o;const t=new ls(1,3);this.dome=new je(t,Ua(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const a=new je(t,Ua(!1,!1));a.frustumCulled=!1,this.capScene.add(a),this.cubeRT=new v1(128,{type:ws,generateMipmaps:!1}),this.cubeCam=new m1(.1,10,this.cubeRT),this.pmrem=new g1(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,o.environment=t.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class Le{constructor(){ee(this,"pos",[]);ee(this,"nor",[]);ee(this,"uv",[]);ee(this,"idx",[]);ee(this,"seeds",[]);ee(this,"seed",0);ee(this,"extra",{});ee(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,t){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*t).fill(0),this.extraSize[o]=t)}vertex(o,t,a,s,r){const n=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(a,s),this.seeds.push(this.seed);for(const f of Object.keys(this.extra)){const p=this.extraSize[f],l=r&&r[f]?r[f]:new Array(p).fill(0);for(let i=0;i<p;i++)this.extra[f].push(l[i])}return n}tri(o,t,a){this.idx.push(o,t,a)}quad(o,t,a,s,r=0,n=0,f){const p=Va(o,t,s),l=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),i=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),d=this.vertex(o,p,r,n,f),c=this.vertex(t,p,r+l,n,f),v=this.vertex(a,p,r+l,n+i,f),u=this.vertex(s,p,r,n+i,f);this.tri(d,c,v),this.tri(d,v,u)}quadUV(o,t,a,s,r,n,f,p){const l=Va(o,t,s),i=this.vertex(o,l,r[0],r[1]),d=this.vertex(t,l,n[0],n[1]),c=this.vertex(a,l,f[0],f[1]),v=this.vertex(s,l,p[0],p[1]);this.tri(i,d,c),this.tri(i,c,v)}box(o,t,a,s,r,n){this.quad([o,t,n],[s,t,n],[s,r,n],[o,r,n],o,t),this.quad([s,t,a],[o,t,a],[o,r,a],[s,r,a],-s,t),this.quad([s,t,n],[s,t,a],[s,r,a],[s,r,n],n,t),this.quad([o,t,a],[o,t,n],[o,r,n],[o,r,a],-a,t),this.quad([o,r,n],[s,r,n],[s,r,a],[o,r,a],o,-n),this.quad([o,t,a],[s,t,a],[s,t,n],[o,t,n],o,a)}obox(o,t,a,s,r,n,f,p){const l=-s,i=a,d=r/2,c=n/2,v=(b,M)=>[o+a*b+l*M,t+s*b+i*M],u=v(-d,-c),h=v(d,-c),x=v(d,c),w=v(-d,c),g=(b,M)=>this.quad([b[0],f,b[1]],[M[0],f,M[1]],[M[0],p,M[1]],[b[0],p,b[1]],0,f);g(h,u),g(x,h),g(w,x),g(u,w),this.quad([u[0],p,u[1]],[w[0],p,w[1]],[x[0],p,x[1]],[h[0],p,h[1]],0,0)}horizontal(o,t,a=!0,s,r=[]){const n=[...o];for(const c of r)n.push(...c);const f=o.map(c=>new yt(c[0],c[1])),p=r.map(c=>c.map(v=>new yt(v[0],v[1]))),l=xs.triangulateShape(f,p),i=a?[0,1,0]:[0,-1,0],d=this.vertexCount;for(const c of n){const v=s?s(c[0],c[1]):[c[0],c[1]];this.vertex([c[0],t,c[1]],i,v[0],v[1])}for(const c of l){const v=n[c[0]],u=n[c[1]],h=n[c[2]];(u[0]-v[0])*(h[1]-v[1])-(u[1]-v[1])*(h[0]-v[0])<0===a?this.tri(d+c[0],d+c[1],d+c[2]):this.tri(d+c[0],d+c[2],d+c[1])}}merge(o){const t=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const a of o.idx)this.idx.push(a+t)}build(){const o=new c0;o.setAttribute("position",new pt(this.pos,3)),o.setAttribute("normal",new pt(this.nor,3)),o.setAttribute("uv",new pt(this.uv,2)),o.setAttribute("aSeed",new pt(this.seeds,1));for(const t of Object.keys(this.extra))o.setAttribute(t,new pt(this.extra[t],this.extraSize[t]));return o.setIndex(this.vertexCount>65535?new mn(this.idx,1):new gn(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function Va(e,o,t){const a=o[0]-e[0],s=o[1]-e[1],r=o[2]-e[2],n=t[0]-e[0],f=t[1]-e[1],p=t[2]-e[2];let l=s*p-r*f,i=r*n-a*p,d=a*f-s*n;const c=Math.hypot(l,i,d)||1;return l/=c,i/=c,d/=c,[l,i,d]}const _r=`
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
`,Wr=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,$a=`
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

  // IMG_2520 and 2203. Sky returned by the court walls is much brighter
  // than the floor. The west return is warmer than the open east lane.
  vec3 laneSky = mix(vec3(.94,.98,1.), vec3(1.,.77,.55), uSkyWarm)*uBounce;
  // IMG_2974 and 2461. Provisional skylight reflected between the
  // north lane returns. Preserve the shadow under the raised beds.
  vec2 northAxis = normalize(vec2(19.67,33.76));
  vec2 lanePos = vPWorld.xz - vec2(-164.75,18.93);
  float station = dot(lanePos,northAxis);
  float lateral = abs(dot(lanePos,vec2(-northAxis.y,northAxis.x)));
  float lane = smoothstep(6.,10.,station)*(1.-smoothstep(35.,38.,station))
    *(1.-smoothstep(2.1,2.85,lateral))*(1.-smoothstep(3.5,5.,vPWorld.y));
  float liftLane = smoothstep(.12,2.65,vPWorld.y);
  iblIrradiance += laneSky*lane*(1.-inside)*(4.+liftLane*14.)
    *(.68+.32*max(nWorld.y,abs(dot(nWorld.xz,northAxis))));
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
    float wallFill = wallFacing * (8.+14.*litEnd) * (.55+.45*headroom);
    // A fan of reflected light runs onto the soffit directly above each
    // mouth, falling off both across the passage and towards the middle.
    float fan = exp(-.45*max(ends,0.)) * (1.-.65*smoothstep(.25,1.65,across));
    float soffit = max(-nWorld.y,0.) * (3.+20.*fan);
    iblIrradiance += returnLight * inside * (wallFill + soffit) * (.38+.62*fill) * occ;

    // Contact at the two raised thresholds. Derive depth from the wall
    // plane, leaving the central tile field free of wall occlusion.
    float foot = exp(-13.*max(vPWorld.y-.487,0.))*smoothstep(1.37,1.65,across);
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
      +tileReturn*(9.-6.*jamb)+lip*13.);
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
  // smaller pots on the court edges. Coordinates match scene/props.
  if (east>7.4 && east<12.4 && across<1.72 && vPWorld.y<2.) {
    float side = dot(rel,vec2(-axis.y,axis.x));
    vec2 q = vec2(east,side);
    float largePot = length(vec2(east-8.25,across-1.));
    float smallPot = min(min(length(q-vec2(9.55,-.91)),length(q-vec2(10.08,.92))),
                         min(length(q-vec2(11.15,-.93)),length(q-vec2(11.55,.94))));
    float radius = min(largePot,smallPot/.7);
    float contact = (1.-smoothstep(.18,.39,radius))*(1.-smoothstep(.41,.57,vPWorld.y));
    float lowerLeaves = smoothstep(.72,.99,vPWorld.y)*(1.-smoothstep(1.18,1.73,vPWorld.y));
    float shade = 1.-smoothstep(.34,.66,min(largePot,smallPot));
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
`;function Ue(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},t=e.physical?new x1({...o,clearcoat:1}):new b1(o);return t.shadowSide=l0,t.onBeforeCompile=a=>{if(a.uniforms.uTime=Te.uTime,a.uniforms.uWind=Te.uWind,a.uniforms.uSunDir=Te.uSunDir,a.uniforms.uSunColor=Te.uSunColor,a.uniforms.uBounce=Te.uBounce,a.uniforms.uProbeOn=Te.uProbeOn,a.uniforms.uProbeA=Te.uProbeA,a.uniforms.uProbeB=Te.uProbeB,a.uniforms.uProbeC=Te.uProbeC,a.uniforms.uProbeD=Te.uProbeD,a.uniforms.uProbeOrigin=Te.uProbeOrigin,a.uniforms.uProbeSize=Te.uProbeSize,a.uniforms.uPcss=Te.uPcss,a.uniforms.uFlash=Te.uFlash,a.uniforms.uCoverA=Te.uCoverA,a.uniforms.uCoverB=Te.uCoverB,a.uniforms.uGroundBounce=Te.uGroundBounce,a.uniforms.uSkyWarm=Te.uSkyWarm,e.uniforms)for(const n of Object.keys(e.uniforms))a.uniforms[n]=e.uniforms[n];a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${Wr}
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
 #endif`);let s=a.fragmentShader;s=s.replace("#include <common>",`#include <common>
${_r}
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
      #endif`);const r=e.key==="stucco"||e.key==="stuccoWarm";s=s.replace("#include <lights_fragment_maps>",r?`#define ELENA_LIME
`+$a:$a),s=s.replace("#include <opaque_fragment>",`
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
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),a.fragmentShader=s},t.customProgramCacheKey=()=>e.key,t}function Qe(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let t=o;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function F0(e){let o=2166136261;for(let t=0;t<e.length;t++)o^=e.charCodeAt(t),o=Math.imul(o,16777619);return o>>>0}function G(e,o,t){return o+(t-o)*e()}function ke(e,o,t){const[a,s]=Rt(e,o);return new B(a,t,s)}const Dt=e=>[e.x,e.y,e.z];function ut(e,o,t,a,s=a,r=6){const n=t.clone().sub(o).normalize(),f=n.clone().cross(Math.abs(n.y)>.9?new B(1,0,0):new B(0,1,0)).normalize(),p=n.clone().cross(f),l=i=>f.clone().multiplyScalar(Math.cos(i*2*Math.PI/r)).addScaledVector(p,Math.sin(i*2*Math.PI/r));for(let i=0;i<r;i++){const d=l(i),c=l(i+1);if(r>=6&&a>=.01)for(const[v,u,h]of[[o,a,-1],[t,s,1]]){const x=Dt(n.clone().multiplyScalar(h)),w=e.vertex(Dt(v),x,0,0),g=b=>e.vertex(Dt(v.clone().addScaledVector(b,u)),x,b.dot(f)*u,b.dot(p)*u);e.tri(w,g(h>0?d:c),g(h>0?c:d))}e.quad(Dt(o.clone().addScaledVector(d,a)),Dt(o.clone().addScaledVector(c,a)),Dt(t.clone().addScaledVector(c,s)),Dt(t.clone().addScaledVector(d,s)))}}const S0=(e,o,t)=>new B(o*Math.cos(e),t,o*Math.sin(e));function Sa(e,o,t,a){function s(p,l,i){t(p,l,.005,.0015,3);const d=e()*.5;for(let c=0;c<11;c++){const v=c*2.4+l.x*.9,u=c%2===0||o>=.75,h=.06+e()*.085,x=.023+e()*.025,w=.035+e()*.086,g=.045+e()*.075,b=d+.18*e();u&&a(p.clone().lerp(l,c/10),v,h,x,w,g,b)}if(i&&e()<.34)for(let c=0;c<6;c++)a(l,c*1.047,.044,.03,.055+e()*.029,.025,i)}function r(p,l,i,d,c=0){for(let v=0;v<8;v++){const u=v*2.4+l,h=p.clone().add(S0(u,d*.58,i*(.34+e()*.31)));t(p,h,.017,.006,5);for(let x=0;x<5;x++){const w=u+x*.91-1.82,g=h.clone().add(S0(w,d*(.34+e()*.45),i*(.08+e()*.35)));s(h,g,c)}}}function n(p,l,i,d){t(p,l,.026,.017),t(l,i,.018,.009);for(let c=0;c<8;c++){const v=i.clone().lerp(l,e()**2),u=v.clone().add(S0(2.4*c,.19+e()*.24,e()*.45-.12));t(v,u,.009,.004,4);for(let h=0;h<4;h++)s(u,u.clone().add(S0(h*1.57,.12+e()*.15,e()*.43-.22)),d)}}function f(p,l,i){t(p,l,.133,.085,9);for(const d of i)t(l,d,.078,.051,9);for(let d=0;d<13;d++){const c=i[d%i.length],v=c.clone().add(S0(d*2.4,.23+e()*.23,.04+e()*.2)),u=v.clone().add(S0(d*2.4+.38,.39+e()*.64,.11+e()*.84));t(c,v,.042,.03),t(v,u,.03,.013);for(let h=0;h<12;h++){const x=u.clone().add(S0(h*2.4,.52,e()*.83-.31));t(u,x,.014,.004,4);for(let w=0;w<6;w++)s(x,x.clone().add(S0(w,.28,e()*.55-.26)),0)}}}return{climber:n,shrub:r,tree:f}}const Ba=new B(0,1,0),Yo=(e,o,t)=>new B(o*Math.cos(e),t,o*Math.sin(e));function Lr(e,o){const t=new Bt;t.name="W1-planting";let a=Qe(3090);const s=new Le,r=new Le,n=new Le;function f(x,w,g,b,M,P,D,z=2){const y=Yo(w+Math.PI/2,1,0),C=Yo(w,g,M);s.seed=D;const I=y.clone().multiplyScalar(8e-4);let H=[x.clone().sub(I),x,x.clone().add(I)];for(let Q=1;Q<=z;Q++){const V=Q/z,j=x.clone().addScaledVector(C,V).addScaledVector(Ba,-P*V*V),pe=b*(.035+.965*Math.sin(V*Math.PI)**.64),ne=j.clone().addScaledVector(Ba,-.24*pe),le=[ne.clone().addScaledVector(y,-pe),j,ne.clone().addScaledVector(y,pe)];for(let E=0;E<2;E++)s.quadUV(Dt(H[E]),Dt(le[E]),Dt(le[E+1]),Dt(H[E+1]),[E/2,(Q-1)/z],[E/2,V],[(E+1)/2,V],[(E+1)/2,(Q-1)/z]);H=le}}const{climber:p,shrub:l,tree:i}=Sa(()=>a(),o,(x,w,g,b,M)=>{if(ut(r,x,w,Math.max(g,.007),Math.max(b,.0035),M),M===5&&x.y<.69)for(let P=1;P<=6;P++)f(x.clone().lerp(w,P/7),P*2.4+w.z,.118,.052,.095,.064,.29)},(x,w,g,b,M,P,D)=>{const z=D>.7?.93:x.y>1.55?1.57:1.17;f(x,w,g*z,b*z,M,P*z,D)});for(let x=11.82;x<25.6;x+=.245+a()*.1)l(ke(x,-1.31,.678),x,.59+.19*a(),.22);a=Qe(4094428816);for(const[x,w,g]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const b=ke(x,-1.76,.67);for(let M=-2;M<=2;M++){const P=b.clone().lerp(ke(x+M*.38,-1.68,.69+w),.62),D=ke(x+M*.43,-1.73+a()*.14,.67+w+a()*.37);p(b,P,D,g)}}a=Qe(3092);for(let x=-3;x<=3;x++)p(ke(28.25,-1.76,.68),ke(28.25+x*.18,-1.8,1.46),ke(28.25+x*.41,-1.69,1.87+.17*a()),.91);a=Qe(3685289768);for(const x of[19.13,23.93,24.33]){const w=ke(x,-1.4,1.43+a()*.35);ut(r,ke(x+.09,-1.39,.67),w,.038,.023);for(let g=0;g<23;g++)f(w,g*2.4,.3+a()*.25,.078,.26+a()*.48,.14+g*.04,.735,8)}a=Qe(687629809);const d=ke(7.5,-2.03,2.36);ut(n,ke(7.26,-1.85,1.37),d,.165,.121,9);for(let x=0;x<17;x++){const w=x*2.4,g=d.clone().add(Yo(w,.48,.71-x*.056));ut(r,d,g,.026,.015);for(let b=-8;b<=8;b++)f(g,w+b*.123,.69-.003*b*b,.047,.75-x*.044,.25+a()*.31,.33+a()*.29,4)}a=Qe(2770714907);for(let x=6.57;x<8.82;x+=.31)l(ke(x,-1.3,1.38),x,.19,.24,.81);a=Qe(724199201);const c=ke(11.84,-1.65,1.31);ut(n,ke(11.82,-1.54,.684),c,.14,.109,9);for(let x=0;x<19;x++){const w=x*2.4,g=.63+.15*a(),b=.95-.032*x;let M=c;for(let P=1;P<=20;P++){const D=P/20,z=c.clone().add(Yo(w,g*D,b*D-.38*D*D));if(ut(r,M,z,.009,.007,3),P>=3)for(const y of[-1,1])f(z,w+y*1.12,.176*Math.sin(D*2.99),.011,.088,.045,.24);M=z}}a=Qe(1164211280);for(const x of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])l(ke(x,-1.53,.68),x,(x<14?1.51:.91)+.39*a(),.35,x<13?.81:.91);a=Qe(3090);for(const x of[12.03,12.57,13.07,13.62,14.07])l(ke(x,-1.43,.68),x,1.39+a()*.38,.29);a=Qe(1925033327);const v=ke(13.43,2.26,2.57);i(ke(13.75,2.33,0),v,[ke(13.04,2.37,3.15),ke(13.79,2.13,2.96),ke(13.39,1.76,3.34)]);const u=Ue({key:"W1-garden",translucency:!0,surface:`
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
}`});u.side=l0;const h=new je(s.build(),u);h.name="W1-garden",h.castShadow=h.receiveShadow=!0,t.add(h);for(const[x,w,g]of[["W1-bark",r,e.bark],["W1-palmBark",n,e.palmBark]]){const b=new je(w.build(),g);b.name=x,b.castShadow=b.receiveShadow=!0,t.add(b)}return t.userData.dispose=()=>{t.removeFromParent();for(const x of t.children)x instanceof je&&x.geometry.dispose();u.dispose()},t}const hs=gt(Rt(0,0),[22.77,45.73]),Y0=(e,o=0)=>$(hs,e,-o);function E0(e,o){const[t,a]=Be(hs,e,o);return[t,-a]}const A0=e=>.85-.04*Fo((e-2)/42,0,1),y0=[1.35,2.8],go=y0[0]-.38,ds=e=>{const o=Fo((1.56-e)/.56,0,1);return y0[0]-(y0[0]-go)*o*o},En=(e,o)=>rt(e)-.39*Fo((o-1)/4.3,0,1);function Fr(e,o){const[t,a]=E0(e,o);if(!(t<-2||t>53||a<-2.4||a>10.5)){if(t>44){const[s,r]=Ss(e,o);if(s>=ds(r)&&s<=y0[1]&&r>=1&&r<=5.3)return En(s,r);if(s<=0&&Math.abs(r)<=1)return A0(t)}if(a<=1.85||f0(e,o)[0]<=2&&t<2)return A0(t)}}function jr(e,o){const[t,a]=E0(e,o);if(t<-1.45||t>53||a<-1.83||a>10.5)return!1;if(t<47.75&&a<1.72)return!0;if(t<2){const[n,f]=f0(e,o);return n<2.35&&Math.abs(f)<.77}if(t<44)return!1;const[s,r]=Ss(e,o);return s<=.05&&Math.abs(r)<.76||s>ds(r)+.2&&s<y0[1]-.2&&r>.65&&r<5.05}const m0=.5,j0=n0.steps.end+.65;function Nr(e,o){const t=[],a=([j,pe],ne)=>[j,ne,pe],s=(j,pe,ne)=>a($(e,j,pe),ne),r=(j,pe,ne)=>a($(o,j,pe),ne),n=n0.steps.width/2,f=n0.steps.risers[0],p=n0.steps.end,l=no.planter.ring,i=a(l[5],0),d=a(l[4],0),c=a(l[3],0),v=s(f,-n,0),u=s(p,-n,m0),h=s(j0,-n,m0),x=s(j0,n,m0),w=r($e.end,$e.across[1],m0),g=r($e.end,1.05,m0),b=[-139.4,m0,99.8],M=[-141.1,0,99.8],P=s(j0+1.6,-n,0),D=(j,pe,ne,le)=>t.push([j,pe,ne],[j,ne,le]);D(v,u,b,i),t.push([i,b,d],[d,b,c]),t.push([c,b,g]),D(u,h,M,b),t.push([h,P,M],[M,g,b]);const z=a(d0(xt,-1),rt(xt)),y=34.18,C=a(d0(y,-1),rt(y)),I=a(d0(y,-1.45),0);t.push([M,z,g],[M,I,z],[z,I,C]),D(c,g,w,r(.62,$e.across[1],0));const H=s(p,n,m0),Q=s(j0,1.6,0);D(u,H,x,h),D(h,x,s(j0+1.6,n,0),P),D(H,x,Q,s(f,n,0)),t.push([x,Q,s(j0+1.6,n,0)]);const V=t.map(([j,pe,ne])=>{const le=pe[0]-j[0],E=pe[2]-j[2],W=ne[0]-j[0],Y=ne[2]-j[2],de=le*Y-E*W,Me=pe[1]-j[1],Se=ne[1]-j[1],Ie=(E*Se-Me*Y)/de,Ve=(Me*W-le*Se)/de,it=Math.hypot(Ie,1,Ve),ct=[Ie/it,1/it,Ve/it];return{a:j,b:pe,c:ne,dx:le,dz:E,ex:W,ez:Y,det:de,normal:ct}});return{height(j,pe){if(!(j<-146||j>-135||pe<87||pe>102))for(const{a:ne,b:le,c:E,dx:W,dz:Y,ex:de,ez:Me,det:Se}of V){const Ie=((j-ne[0])*Me-(pe-ne[2])*de)/Se,Ve=((pe-ne[2])*W-(j-ne[0])*Y)/Se;if(Ie>=-1e-8&&Ve>=-1e-8&&Ie+Ve<=1+1e-8)return(1-Ie-Ve)*ne[1]+Ie*le[1]+Ve*E[1]}},draw(j){for(const{a:pe,b:ne,c:le,det:E,normal:W}of V){const Y=de=>j.vertex(de,W,de[0],de[2]);j.tri(Y(pe),Y(E<0?ne:le),Y(E<0?le:ne))}}}}const Is=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],Ur=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],Vr=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],$r=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],An=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],Br=Ur;function Ha(e){const[o,t,a,s]=q1(e);return(r,n,f=0)=>{if(r<o-f||r>a+f||n<t-f||n>s+f)return!1;if(g0(r,n,e))return!0;if(f>0){for(let p=0,l=e.length-1;p<e.length;l=p++)if(Mn(r,n,...e[l],...e[p])<f)return!0}return!1}}function Tn(e){const o=e.water,t=xs.area(o.map(([s,r])=>new yt(s,r)));if(!Number.isFinite(t)||!t||o.some(([s,r],n)=>{const[f,p]=o[(n+1)%o.length],[l,i]=o[(n+2)%o.length];return f===s&&p===r||l===s&&i===r}))throw Error("Invalid water outline: "+e.id);const a=t<0?[...o].reverse():o;return{...e,water:a,wet:Ha(a),apron:Ha(e.deck)}}const ks=Tn({id:"north",centre:[-176.66,20.09],water:Br,deck:Vr,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),zs=Tn({id:"middle",centre:[-128.57,91.95],water:$r,deck:An,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),Hr=ks.wet,Or=zs.wet;function ta(e,o){return ks.apron(e,o)||zs.apron(e,o)}function Cn(e){function o(a,s){e.beginPath();for(const[r,n]of a)e.lineTo(r,n);e.closePath(),e.fillStyle=s,e.fill()}function t(a,s){e.strokeStyle=s,e.lineWidth=a,e.stroke()}return{draw:o,edge:t}}function Yr(e,{deck:o,water:t}){e.save();const{draw:a,edge:s}=Cn(e);a(o,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),a(t,"#ffff00"),s(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let r=0;r<8;r++)s(.72+r*.03,"#00000e");e.restore()}let _s;const Gn=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function qn(){if(_s)return _s;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const t=1024/24,{draw:a,edge:s}=Cn(o);for(const[n,f,p,l]of[[0,-189,8,ks],[1024,-141,80,zs]]){if(o.save(),o.beginPath(),o.rect(n,0,1024,1024),o.clip(),o.setTransform(t,0,0,t,n-f*t,-p*t),o.lineJoin="round",!n){const i=Ea.surfaces.find(d=>d.id==="north-pool-lawn");a(i.outline,"#004000");for(const d of Ea.surfaces)if(d.finish==="crazy-paving"){d.outline&&a(d.outline,"#400000");for(const c of d.lines??[]){o.beginPath();for(const[v,u]of c)o.lineTo(v,u);s(d.width,"#400000")}}}Yr(o,l),o.restore()}const r=new ga(e);return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=Wo,_s=r,r}const[Ws,Oa]=a0.gateway.points,To=gt(a0.lane.from,[a0.lane.to[0]-a0.lane.from[0],a0.lane.to[1]-a0.lane.from[1]]),Io=gt(Ws,[Oa[0]-Ws[0],Oa[1]-Ws[1]]),Rn=-Be(Io,To.ox,To.oz)[1]/(Io.cx*To.ax+Io.cz*To.az),Mt=gt($(To,Rn,0),[Io.cx,Io.cz]),bt=gt(Zt.foot,[Zt.toward[0]-Zt.foot[0],Zt.toward[1]-Zt.foot[1]]),Fe=.6,Gt=Zt.end,R0=Zt.risers,{foot:Ls,toward:Ya}=n0.steps,No=gt(Ls,[Ya[0]-Ls[0],Ya[1]-Ls[1]]),Xt=gt(_o.axis.origin,_o.axis.along),ka={id:"elena-south",name:"Calle Elena (south)",pts:[_o.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},$t=gt($e.foot,[$e.toward[0]-$e.foot[0],$e.toward[1]-$e.foot[1]]),In=Nr(No,$t),za=15.8,mo=[-154.45,99.4],ps=$($t,za,0),dt=gt(mo,[ps[0]-mo[0],ps[1]-mo[1]]),jt=Math.hypot(ps[0]-mo[0],ps[1]-mo[1]),_n={id:"eva-west",name:"Calle Eva",pts:[ka.pts[3],$e.foot,$($t,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},Wn={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],mo],hw:.85,front:2.3,walk:[0,99],kind:2},t0=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[a0.lane.from,a0.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},ka,Wn,_n],ye=gt(Ct.frame.origin,Ct.frame.along),Lt=Ct.frame.length,ze=Ct.frame.halfWidth,ge=Ct.level.rise,x0=ge+2.65,h0=.087,Lo=.94,Z0=.94,wo=Ct.doors.map(e=>{const o=Math.max(e.along,Ct.level.rampLength+Z0+.26+e.width/2),t=e.width/2+.26+Z0/2;return{...e,along:o,bays:[o-t,o+t]}});function oa(e,o,t=0){return Math.abs(o)<=ze+Lo-t&&wo.some(a=>a.side*o>0&&a.bays.some(s=>Math.abs(s-e)<Z0/2-t))}const Xo=L0.points.map(([e,o])=>Be(ye,e,o)),mt={a0:Lt,a1:(Xo[0][0]+Xo[1][0])/2,hw:Math.abs(Xo[0][1]-Xo[1][1])/2},Xr={a0:-1.6},zt={a0:mt.a1,a1:mt.a1+5,hw:1.7,path:.95},wt=gt([-170.75,68.45],[.3,.954]),Yt=1.15,Tt=7.4,at=1.45,e0=Fe+2.85,sa=[-176.66,20.09],aa=[-128.57,91.95],Kr=-.16,Re={x0:-185,x1:-168.3,z0:10.6,z1:29.4},At=[{id:"walk-apron",f:ye,a0:Xr.a0,a1:.02,c0:-ze,c1:ze,kind:1,y:0},{id:"walkway",f:ye,a0:0,a1:Lt,c0:-ze,c1:ze,kind:2,y:ge},{id:"walk-court",f:ye,a0:mt.a0,a1:mt.a1,c0:-mt.hw,c1:mt.hw,kind:2,y:ge},{id:"miguel",f:wt,a0:0,a1:Tt,c0:-at,c1:at,kind:2,y:Fe},{id:"junction",f:gt([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:ye,a0:zt.a0,a1:zt.a1-.5,c0:-.95,c1:zt.path,kind:1,y:ge},{id:"miguel-return",f:dt,a0:-.25,a1:jt,c0:-1.27,c1:1.27,kind:2,y:Fe}];function Zr(e,o){if(e<0)return 0;const{rampAcross:t,rampLength:a,risers:s}=Ct.level;return o>t[0]?Math.min(1,e/a)*ge:ge*s.filter(r=>e>=r).length/s.length}function Qr(e,o){return e<0?0:e>=$e.end?.5+(Fe-.5)*Math.min(1,(e-$e.end)/(za-$e.end)):o>=$e.across[0]&&o<=$e.across[1]?.5*$e.risers.filter(t=>e>=t).length/$e.risers.length:.5*e/$e.end}function Ln(e,o){const t=U1(e,o);if(t!==void 0)return t;const a=L1(e,o);if(a!==void 0)return a;const s=O1(e,o);if(s!==void 0)return s;const r=Fr(e,o);if(r!==void 0)return r;const[n,f]=Be(ye,e,o);if(n>=0&&n<=Lt&&Math.abs(f)<=ze)return Zr(n,f);if(oa(n,f))return ge+h0;if(n>Lt&&n<=mt.a1&&Math.abs(f)<=mt.hw||n>mt.a1&&n<=zt.a1+.3&&Math.abs(f)<=zt.hw+.3)return ge;const[p,l]=Be(No,e,o);if(p>=0&&p<=n0.steps.end&&Math.abs(l)<=n0.steps.width/2)return m0*n0.steps.risers.filter(b=>p>=b).length/n0.steps.count;const i=In.height(e,o);if(i!==void 0)return i;const[d,c]=Be(bt,e,o);if(d>0&&Math.abs(c)<2.2)return d>=Gt?Fe:c>=Zt.across[0]?Fe*R0.filter(b=>d>=b).length/R0.length:Fe*d/Gt;const[v,u]=Be($t,e,o);if(v>=0&&v<za+1.1&&Math.abs(u)<1.1)return Qr(v,u);const[h,x]=Be(dt,e,o);if(h>-.5&&h<=jt&&Math.abs(x)<1.4)return Fe;const[w,g]=Be(wt,e,o);return w>-1&&w<Tt+1&&Math.abs(g)<2||I0(Wn,e,o).d<2?Fe:0}function I0(e,o,t){let a={d:1/0,s:0,side:0},s=0;for(let r=0;r+1<e.pts.length;r++){const n=e.pts[r],f=e.pts[r+1],p=f[0]-n[0],l=f[1]-n[1],i=Math.hypot(p,l);let d=((o-n[0])*p+(t-n[1])*l)/(i*i);d=Math.max(0,Math.min(1,d));const c=n[0]+p*d,v=n[1]+l*d,u=Math.hypot(o-c,t-v);u<a.d&&(a={d:u,s:s+d*i,side:Math.sign(p*(t-n[1])-l*(o-n[0]))}),s+=i}return a}function Wt(e,o,t,a=0){const[s,r]=Be(e.f,o,t);return s>=e.a0-a&&s<=e.a1+a&&r>=e.c0-a&&r<=e.c1+a}function St(e,o,t,a,s){return[$(e,o,a),$(e,t,a),$(e,t,s),$(e,o,s)]}function Jr(e,o){const t=[];for(let a=0;a+1<e.pts.length;a++){const s=e.pts[a],r=e.pts[a+1],n=r[0]-s[0],f=r[1]-s[1],p=Math.hypot(n,f),l=n/p,i=f/p,d=-i*o,c=l*o,v=.02;if(t.push([[s[0]-l*v+d,s[1]-i*v+c],[r[0]+l*v+d,r[1]+i*v+c],[r[0]+l*v-d,r[1]+i*v-c],[s[0]-l*v-d,s[1]-i*v-c]]),a>0){const u=[];for(let h=0;h<16;h++){const x=h/16*Math.PI*2;u.push([s[0]+Math.cos(x)*o,s[1]+Math.sin(x)*o])}t.push(u)}}return t}function Qt(e,o,t,a){const s=o.map(([r,n,f])=>[r,a??n-t,f]);if(s.some((r,n)=>!(r[1]<o[n][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(s[3],s[2],s[1],s[0]);for(let r=0;r<4;r++){const n=(r+1)%4;e.quad(s[r],s[n],o[n],o[r])}}function vs(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const t=o.length-1;for(let d=1;d<=t;d++){const c=o[d-1],v=o[d];for(let u=0;u<4;u++){const h=(u+1)%4;e.quad(c[u],c[h],v[h],v[u])}}const[a,s,r,n]=o[0];e.quad(n,r,s,a);const[f,p,l,i]=o[t];e.quad(f,p,l,i)}function Xa(e,o){vs(e,o.map(({left:t,right:a,base:s,top:r})=>{if(!(r>s)||t[0]===a[0]&&t[1]===a[1])throw Error("Wall needs positive height and width");return[[t[0],s,t[1]],[t[0],r,t[1]],[a[0],r,a[1]],[a[0],s,a[1]]]}))}function na(e,o,t,a,s,r=[]){if(!(a>t))throw Error("Wall needs positive thickness");const n=[s,...r].map((d,c)=>{const v=d[0],u=d.at(-1);u&&v[0]===u[0]&&v[1]===u[1]&&(d=d.slice(0,-1));const h=rs(d);if(!h)throw Error("Empty wall contour");return h>0==(c===0)?d:[...d].reverse()}),f=([d,c],v)=>{const[u,h]=$(o,d,v);return[u,c,h]},p=n.map(d=>d.map(([c,v])=>new yt(c,v))),l=xs.triangulateShape(p[0],p.slice(1)),i=n.flat();for(const d of[-1,1]){const c=e.vertexCount,v=[o.cx*d,0,o.cz*d];for(const u of i)e.vertex(f(u,d<0?t:a),v,...u);for(const[u,h,x]of l)d>0?e.tri(c+u,c+h,c+x):e.tri(c+u,c+x,c+h)}for(const d of n)d.forEach((c,v)=>{const u=d[(v+1)%d.length];e.quad(f(c,t),f(u,t),f(u,a),f(c,a))})}const ei=()=>Ue({key:"eva-mat",surface:`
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
}`}),ti=()=>Ue({key:"eva-cover",surface:`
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
}`});function Fn(e,o,t){const a=Qe(2708),s=e(Ue({key:"eva-leaf",params:{side:l0},translucency:!0,surface:`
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
}`})),r=e(o.bark),n=new B(0,1,0),f=y=>y.toArray();function p(y,C,I,H=I*.65){H=Math.max(H,.0035);const Q=C.clone().sub(y).normalize(),V=Q.clone().cross(Math.abs(Q.y)>.96?new B(1,0,0):n).normalize(),j=Q.clone().cross(V),pe=I>.036?8:3;let ne=y.clone().addScaledVector(V,I),le=C.clone().addScaledVector(V,H);for(let E=1;E<=pe;E++){const W=Math.PI*2*E/pe,Y=V.clone().multiplyScalar(Math.cos(W)).addScaledVector(j,Math.sin(W)),de=y.clone().addScaledVector(Y,I),Me=C.clone().addScaledVector(Y,H);r.quad(f(ne),f(de),f(Me),f(le)),I>.024&&(r.quad(f(y),f(de),f(de),f(ne)),r.quad(f(C),f(le),f(le),f(Me))),ne=de,le=Me}}function l(y,C,I,H,Q,V=0,j=a,pe=1){if(I<.001)return;const ne=Math.cos(C),le=Math.sin(C),E=y.clone().add(new B(ne*I,H,le*I*pe)),W=y.clone().lerp(E,.49);W.y+=I*.21,s.seed=V+j();for(const Y of[-1,1]){const de=W.clone().add(new B(le*Q*Y,-Q*.38,-ne*Q*Y*pe)),Me=y.clone().lerp(E,.81).add(new B(le*Q*Y*.66,I*.08,-ne*Q*Y*pe*.66));s.quadUV(f(y),f(de),f(Me),f(E),[.5,0],[.5+Y*.5,.48],[.5+Y*.33,.81],[.5,1])}}function i(y,C,I,H=0,Q=1){const V=a()*6;for(let j=0;j<I;j++){const pe=C*(.51+.6*a());l(y,V+j*2.4,pe,pe*(a()*1.9-.96),pe*(H?.43:.24),H,a,Q)}}function d(y,C,I,H,Q=0){const V=r.idx.length,j=s.idx.length;for(let pe=0;pe<H*(.55+t*.45);pe++){const ne=pe*2.4,le=I*Math.sqrt(a()),E=y.clone().add(new B(Math.cos(ne)*le,C*(.5+a()*.51),Math.sin(ne)*le));p(y,E,.009,.003);for(let W=1;W<=3;W++)i(y.clone().lerp(E,W/3),.089+I*.13,6);Q&&a()<.23&&i(E,.048,7,Q)}y.x>go-I-.12&&y.x<y0[1]+I+.12&&y.z>1&&(r.idx.length=V,s.idx.length=j)}for(const[y,C]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let I=y;I<C;I+=.14)d(new B(I,rt(I)+.05,1.31),.35+a()*.059,.137,9);for(let I=y+.51;I<C;I+=1.26+a()*.75)d(new B(I,rt(I)+.05,2.1+a()*.49),.4+a()*.48,.31,18,1)}for(const[y,C]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let I=y;I<C;I+=.26)d(new B(I,y>32?.66:rt(y)+.26,y>32?-2.067:-1.26),.46+a()*.36,.17,14,a()<.5?2:1);function c(y,C,I,H,Q){const V=y.clone().add(new B(Math.cos(C)*I,I*(.31+a()),Math.sin(C)*I));if(y.x<22?(H===3&&(V.y+=.76*I),V.z=Math.max(-1.24,Math.min(V.y<2.98?-.99:.72,V.z))):V.z=Math.max(-3.19,Math.min(-2.28,V.z)),Q>.035){const j=y.clone().lerp(V,.43);j.y-=.09*I,j.x+=.11*I*Math.sin(C),p(y,j,Q,Q*.83),p(j,V,Q*.83,Q*.64)}else p(y,V,Q,Q*.64);if(H)for(let j=0;j<3;j++)c(V,C+j*2.1+a(),I*.66,H-1,Q*.56);else{const j=y.x<22?.315:.263;for(let pe=0;pe<4;pe++)i(y.clone().lerp(V,.25*(pe+1)),j,9)}}const v=new B(31.47,.82,-3.05),u=e(o.pot);for(let y=0;y<20;y++){const C=(I,H,Q)=>[v.x+Math.cos(I*Math.PI/10)*H,Q,v.z+Math.sin(I*Math.PI/10)*H];u.quad(C(y,.18,.82),C(y,.265,1.24),C(y+1,.265,1.24),C(y+1,.18,.82)),u.quad(C(y,.27,1.19),C(y,.27,1.26),C(y+1,.27,1.26),C(y+1,.27,1.19)),e(o.soil).quad(C(y,0,1.24),C(y+1,.27,1.24),C(y+1,.27,1.24),C(y,.27,1.24))}const h=new B(31.31,2.14,-2.91);p(v,h,.042);for(let y=0;y<8;y++)c(h,y*2.4,.23+.03*y,1,.018);d(new B(31.47,1.21,-3.05),.32,.21,14);const x=new B(17.34,.87,-1.31),w=new B(17.04,2.73,-1.03),g=new B(17.37,1.63,-1.26),b=[[x,.135],[x.clone().lerp(g,.68),.111],[g,.11],[g.clone().lerp(w,.22),.099],[w,.078]];for(let y=0;y<12;y++){let C=function(I,H){const[Q,V]=b[I],j=H*Math.PI/6;return f(Q.clone().add(new B(Math.cos(j)*V,0,Math.sin(j)*V)))};for(let I=1;I<b.length;I++)r.quad(C(I-1,y),C(I,y),C(I,y+1),C(I-1,y+1));r.quad(f(w),C(4,y+1),C(4,y+1),C(4,y))}for(const y of[-1,1]){const C=g.clone().lerp(w,y<0?.39:.68),I=C.clone().add(new B(y*.24,.32,.055)),H=I.clone().add(new B(y*.46,.43,.19));p(C,I,.069,.054),p(I,H,.057,.039),c(H,y<0?2.7:.31,.58,2,.039)}for(let y=0;y<12;y++)c(w,y*2.4,.32+a()*.2,2,.028);for(let y=0;y<6;y++)c(w,y*1.04,.73+a()*.36,3,.081);for(let y=0;y<5;y++){const C=new B(8.97+a()*.77,.83,-2.98+a()*.5),I=C.clone().add(new B(a()*.48-.24,1.1+a(),a()*.54-.27));p(C,I,.094,.063);for(let H=0;H<9;H++){const Q=.5+y*.82+H*Math.PI+.24*a(),V=I.clone().add(new B(Math.cos(Q)*a()*.83,.32+a()*.76,Math.sin(Q)*a()*.87));p(I,V,.03,.015);const j=.29+a()*.73,pe=.53+a()*.91,ne=.213+a()*.14;s.seed=.18+a()*.77;const le=Math.cos(Q),E=Math.sin(Q);for(const W of[-1,1]){let Y=V,de=V.clone().add(new B(E*.005*W,0,-le*.005*W));for(let Me=1;Me<=9;Me++){const Se=Me/9,Ie=ne*Math.pow(Math.sin(Math.PI*Se),.56),Ve=.24*Math.sin(Se*Math.PI),it=V.clone().add(new B(le*j*Se,pe*Se+Ve,E*j*Se)),ct=it.clone().add(new B(E*Ie*W,-Ie*(.35+.27*Math.sin(Se*11+y)),-le*Ie*W)),Xe=(Me-1)/9;if(Me===1||Me===9||(H+3*y+Me*2+W)%13!==0)s.quadUV(f(Y),f(it),f(ct),f(de),[.5,Xe],[.5,Se],[.5+.5*W,Se],[.5+.5*W,Xe]);else{const Ke=de.clone().lerp(ct,.8);s.quadUV(f(Y),f(it),f(Ke),f(de),[.5,Xe],[.5,Se],[.5+.5*W,Se],[.5+.5*W,Xe])}Y=it,de=ct}}}}const M=Qe(2706);function P(y){let C=y;const I=3+Math.floor(M()*5);for(let H=0;H<I;H++){const Q=C.clone().add(new B(M()*.13-.065,-.108,-.027));p(C,Q,.008,.006);for(let V=0;V<6;V++){const j=.086+M()*.105;l(Q,V*2.4+H,j,j*(M()-.72),j*.32,0,M)}C=Q}}function D(y,C,I,H,Q=1){const V=(pe,ne,le,E=0)=>i(pe,ne,le,E,Q),j=y.clone().lerp(C,.68);y.x>33&&j.set(34.25,2.98,-2.12),j.x-=.16,p(y,j,.032),p(j,C,.024);for(let pe=0;pe<6;pe++){const ne=.28+.12*pe,le=y.clone().lerp(j,ne),E=pe%2?1:-1,W=le.clone().add(new B((.09+a()*.21)*E,.21+a()*.19,(y.z>0?-.06:.06)*Q));for(let Y=1;Y<=3;Y++){const de=le.clone().lerp(W,Y/4),Me=de.clone().add(new B(E*(.06+.17*a()),a()*.29-.095,(y.z>0?-1:1)*.085*Q));p(de,Me,.005,.002),V(Me,.165,6),H&&pe>2&&a()<.42&&V(Me,.065,6,H)}p(le,W,.009),V(W,.177,9),V(le,.126,6)}for(const pe of[-1,1]){let ne=C;for(let le=1;le<=12;le++){const E=C.clone().addScaledVector(I,le*pe/12);E.y+=.13*Math.sin(le*.75)+.16*Math.sin(le*.49+y.x)-.095*a(),p(ne,E,.014),E.z>3&&E.x>7.45&&E.x<14.2&&le%2===0&&P(E);for(let W=0;W<6;W++){const Y=E.clone().add(new B(a()*.38-.19,a()*.66-.36,(a()*.36-.18)*Q));p(E,Y,.004),V(Y,.194,8),V(E.clone().lerp(Y,.49),.154,5),H&&a()<.71&&V(Y,.099,9,H)}ne=E}}}for(const[y,C,I]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])D(new B(y,rt(y),C),new B(y,rt(y)+2.06,C-.04),new B(y===16.63?1.34:y===22?1.02:1.81,0,0),I);D(new B(27.6,.94,.94),new B(27.6,2.78,.935),new B(.78,0,0),1,.165),D(new B(28.87,.86,-1.22),new B(28.68,3.68,-1.19),new B(1.49,0,0),1),D(new B(33.73,.66,-2.05),new B(34.33,3.38,-.89),new B(0,0,1.32),1),D(new B(11.27,.77,-5.43),new B(11.24,2.67,-4.58),new B(0,0,1.68),1),D(new B(24.05,.63,1.69),new B(24.09,2.74,2.16),new B(0,0,.94),1);for(let y=32.2;y<34.1;y+=.13){const C=new B(y,.68,-2.03);for(let I=0;I<13;I++)l(C,I*2.4,.18+a()*.21,.08+a()*.36,.019)}for(let y=16.58;y<20.63;y+=.3){const C=new B(y,rt(16.3)+.295,-1.13);for(let I=0;I<9;I++)l(C,I*2.4,.088+a()*.15,.15+a()*.21,.012)}for(const y of[18.52,20.86]){const C=new B(y,.65,4.1);p(C,C.clone().addScaledVector(n,2.54),.048);for(let I=0;I<10;I++)d(C.clone().addScaledVector(n,.236*I),.36,I>7?.12:.23,13)}const z=new B(17.86,3.17,3.82);p(new B(18,.65,3.82),z,.103,.082);for(let y=0;y<14;y++){const C=y*2.4,I=Math.cos(C),H=Math.sin(C);let Q=z;for(let V=1;V<=17;V++){const j=V/17,pe=z.clone().add(new B(I*j*1.43,2.37*j-(1.1+y*.128)*j*j,H*j*1.43));p(Q,pe,.013*(1-j*.8));for(const ne of[-1,1])l(pe,C+ne*1.24,.38*Math.sin(Math.PI*j)+.04,-.215*j,.032);Q=pe}}for(const y of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])d(new B(y,rt(16.3)+.28,-1.25),.57+a()*.32,.146,18);for(const y of[5.81,7.19,18.76,20.64])for(let C=0;C<5;C++)d(new B(y,rt(y)+.05,1.47+C*.125),.25+a()*.13,.092,7)}const oi=`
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
`,[si,Ko]=po,ai=`
  vec2 offsetMP=wp.xz-vec2(${we(D0.ox)},${we(D0.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${we(D0.ax)},${we(D0.az)})),
               dot(offsetMP,vec2(${we(D0.cx)},${we(D0.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${we(uo.paving.along[0])} && mp.x<${we(po[0].a)} &&
       mp.y>=${we(uo.paving.across[0])} && mp.y<=${we(uo.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${po.map(({a:e,b:o,l:t,r:a,t:s,s:r})=>`
    if(mp.x>=${we(e)} && mp.x<${we(o)}) bounds=mix(vec2(${we(t)},${we(s)}),vec2(${we(a)},${we(r)}),(mp.x-${we(e)})/${we(o-e)});`).join("")}
    bool apron=mp.x>=${we(qs.along[0])} && mp.x<${we(qs.along[1])} && mp.y<${we(qs.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${we(Qs.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${we(Ko.a)} && mp.x<${we(Ko.b)})
        right=mix(${we(si.s)},right,smoothstep(${we(Ko.a)},${we(Ko.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${we(Qs.columns)}*pitch/(right-bounds.x),mp.x-${we(po[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,ni=new qt(ye.ox,ye.oz,ye.ax,ye.az),jn=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function Ka(e=new Pe(1,1,1),o="stucco"){return Ue({key:o,uniforms:{uTint:{value:e},uWalkF:{value:ni},uStains:Te.uStains},surface:jn+`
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
}`})}function ri(){return Ue({key:"painted",surface:jn+`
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
}`})}const Nn=`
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
`;function ii(e){return Ue({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:qn()}},surface:Nn+Sn+_1+`
uniform vec4 uLaneA[${vt.segments}]; uniform vec4 uLaneB[${vt.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${vt.rectangles}]; uniform vec4 uRectB[${vt.rectangles}]; uniform vec4 uRectC[${vt.rectangles}];
uniform vec4 uMatA[${vt.mats}];
${Gn}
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
  for (int i = 0; i < ${vt.segments}; i++) {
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
  for (int i = 0; i < ${vt.rectangles}; i++) {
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
    kind=eva.x<${we(Ye.ramp.end)} && eva.y>=${we(Ye.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${we(Ye.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${we(Ft.miguelInset)};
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
    float pitch = upperEva ? ${we(Ye.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${we(Ft.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${we(Ft.aggregate)} : 0.115;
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
  for (int i = 0; i < ${vt.mats}; i++) {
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
  ${oi}
  ${ai}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function ci(e="terracotta"){return Ue({key:e,surface:Nn+`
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
}`})}function li(){return Ue({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function fi(){return Ue({key:"roof",surface:`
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
}`})}function Zo(e=new Pe(.28,.14,.07),o="timber"){return Ue({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
    float bottom = ${we(ge+h0)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function ra(e,o){return Ue({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function ui(){return Ue({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function hi(){const e=Ue({key:"awning",surface:`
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
}`});return e.side=l0,e}function Fs(e="leaves",o=.55){const t=Ue({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return t.side=l0,t}function ia(e=new Pe(.2,.15,.11),o="bark"){return Ue({key:o,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function di(){return Ue({key:"pot",surface:`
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
}`})}function ms(e=null,o=new Pe(.78,.78,.74),t="ceramic"){return Ue({key:t,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function pi(){return Ue({key:"coping",surface:`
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
}`})}function vi(){return Ue({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function mi(){return Ue({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function gi(){return Ue({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function wi({centre:e,depths:o,steps:t}){return Ue({key:"water",uniforms:{uBasin:{value:new qt(...e,...o)},uFlight:{value:t?new qt(...t.start,...t.forward):new qt},uBend:{value:new B(...(t==null?void 0:t.bend)??[0,0],t!=null&&t.bend?2:t?1:0)}},physical:!0,surface:`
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
}`})}function xi(){return Ue({key:"pooltile",physical:!0,surface:`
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
}`})}function Za(e=6){return Ue({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function bi(){const e=Ue({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=l0,e}function eo(e,o){return Ue({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function yi(){return Ue({key:"coir",surface:`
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
  float mid = across > 0. ? ${we(wo.find(e=>e.side>0).bays[1])}
                          : ${we(wo.find(e=>e.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${we(ze+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${we(ge+h0+.019)}) < .002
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
  s.albedo = c;
  s.rough = 0.98;
  s.height = f * 0.004 * (1.0 - 0.6 * trod) - fray * 0.003;
  return s;
}`})}function Mi(){return Ue({key:"soilmound",surface:`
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
}`})}function Si(e,o,t){const a=e.painted,s=e.ironBlack,r=e.timberDark;t(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),t(s,33.15,33.4,.193,.21,1.76,1.8),t(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),t(e.brass,33.24,33.29,.193,.21,1.615,1.65),vs(o(a),Array.from({length:25},(i,d)=>{const c=-5.22+d*.052,v=2.98-.4*(c+4.6)**2;return[[11.72,2.69,c],[11.72,v,c],[11.36,v,c],[11.36,2.69,c]]}));for(let i=0;i<12;i++){const d=-5.074+i*.079;t(r,11.51,11.55,d,d+.075,.805,2.73)}t(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const i of[-5.66,-3.39]){t(a,11.65,11.78,i-.63,i+.63,4,5.92),t(r,11.63,11.66,i-.5,i+.5,4.1,5.72);for(let d=0;d<24;d++)t(r,11.592,11.633,i-.48,i+.48,4.11+d*.066,4.161+d*.066);t(a,11.55,11.79,i-.66,i+.66,5.73,5.85)}function n(i,d,c,v,u,h,x){const w=i-c/2,g=i+c/2,b=(D,z,y,C,I,H,Q)=>t(D,z,y,d+(h>0?C:-I),d+(h>0?I:-C),v+H,v+Q),M=x==="gate";M||b(e.glass,w,g,0,.035,0,u);for(const D of[w-.06,g])b(a,D,D+.06,-.012,M?.11:.122,-.04,u+.065);if(b(a,w-.09,g+.09,0,.11,u,u+.085),b(e.terracotta,w-.08,g+.08,0,.14,-.04,0),x==="grille"){for(let D=w;D<=g;D+=.106)b(s,D,D+.016,.118,.134,0,u);for(const D of[0,.19,u*.53,u-.18,u-.025])b(s,w,g,.104,.126,D,D+.024);for(const D of[w,g-.032])b(s,D,D+.032,.035,.14,0,u);b(r,i-.024,i+.024,.034,.06,0,u);return}const P=Math.ceil(c/.088);for(let D=0;D<P;D++){const z=w+D*c/P;b(D%5===1?e.timberBench:r,z,z+c/P-.003,.034,.063,.01,u)}for(const D of[w,i-.024,g-.048])b(r,D,D+.048,.06,.081,0,u);if(M){for(const D of[.01,u-.13])b(r,w,g,.064,.085,D,D+.112);b(e.brass,g-.14,g-.084,.064,.108,.89,1.04),b(e.steel,g-.22,g-.085,.106,.135,.96,.985)}else for(let D=.07;D<u-.06;D+=.06)b(r,w+.04,g-.04,.061,.09,D,D+.039)}n(12.43,-1.96,.89,.78,2.1,1,"gate"),n(6.5,3.58,.94,.77,1.92,-1,"gate"),n(19.7,4.54,1.54,.65,2,-1,"gate"),n(25.515,1.14,1,.57,2.1,-1,"gate"),n(29.245,1.92,1.05,.87,2.09,-1,"gate"),n(32.49,.61,.83,.57,2.1,-1,"gate");for(const[i,d,c]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])n(i,d,c,1.58,1.55,1,"grille");for(const[i,d,c]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])n(i,d,c,4.19,1.56,1,"shutter");for(const[i,d]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])n(i,d,1.38,4.05,1.63,-1,"shutter");for(const[i,d,c]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])t(a,i,d,c-.22,c+.108,6.18,6.36),t(a,i,d,c-.16,c+.045,6.36,6.47);t(a,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const i of[11.87,12.91])t(r,i,i+.078,-1.8,-1.38,2.89,2.99);t(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),t(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const i of[29.55,31.97]){const d=i<31;t(a,d?i-.03:32,d?29.68:32.18,-1.9,-1.635,.32,1.15),t(a,d?i:32,d?29.68:i+.17,-1.86,-1.67,1.15,3.2),t(a,i-.03,i+.2,-1.9,-1.64,1.57,1.606)}vs(o(a),Array.from({length:43},(i,d)=>{const c=Math.cos(Math.PI*(1-d/42)),v=30.845+1.155*c,u=3.12-.63*(1-Math.sqrt(1-c*c));return[[v,u,-2.08],[v,3.15,-2.08],[v,3.15,-1.765],[v,u,-1.765]]})),t(e.soil,27.25,27.94,.875,1.035,.82,.961),t(a,27.19,28,.832,.875,.42,.998);for(const i of[27.19,27.94])t(a,i,i+.06,.875,1.035,.42,.998);for(const[i,d]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])t(a,i,d,.947,1.08,.41,.91),t(a,i,d,.932,1.08,.91,.938);t(a,31.41,31.91,-3.501,-3.48,1.04,1.42),t(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),t(s,31.95,32.02,-1.88,-1.21,2.95,3.006),t(s,31.85,32.09,-1.46,-1.2,2.86,2.95),t(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),t(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const i of[31.86,32.056])for(const d of[-1.44,-1.226])t(s,i,i+.02,d,d+.02,2.58,2.89);const f=ra(new Pe(.19,.082,.054),"eva-oxide");f.name="oxidised-iron";const p=ti();p.name="cast-lid";const l=o(p);for(let i=0;i<48;i++){let d=function(u,h){const x=29.99+Math.cos(u)*.192;return[x,rt(x)+h,-.63+Math.sin(u)*.192]};const c=i*Math.PI/24,v=(i+1)*Math.PI/24;for(const u of[1,-1]){const h=u>0?.004:-.01,x=[0,u,0],w=l.vertex([29.99,rt(29.99)+h,-.63],x,0,0),g=b=>l.vertex(d(b,h),x,.192*Math.cos(b),.192*Math.sin(b));l.tri(w,g(u>0?v:c),g(u>0?c:v))}l.quad(d(c,-.01),d(c,.004),d(v,.004),d(v,-.01))}for(const[i,d,c]of[[0,9.79,-1.06],[0,go,1.06],[y0[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let v=i;v<d;v+=.54){const u=Math.min(d,v+.54);t(a,v,u,c-.06,c+.06,.21,rt(v)+.114),t(a,v,u,c-.049,c+.049,rt(v)+.112,rt(v)+.124)}for(const i of[.45,26.08]){const d=rt(i);for(let c=0;c<57;c++)t(f,i-.055,i+.055,-1+c*.035,-.982+c*.035,d-.004,d+.007);for(const c of[i-.066,i+.055])t(f,c,c+.011,-1,1,d-.008,d+.008)}for(const[i,d,c]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const v=rt(i)+(i<4?.075:.007);t(f,i-c/2,i+c/2,d-c*.42,d+c*.42,v-.03,v),t(f,i-c*.46,i+c*.46,d-c*.38,d+c*.38,v,v+.004);for(let u=-5;u<=5;u++){const h=i+u*c*.075;t(f,h-.004,h+.004,d-c*.34,d+c*.34,v+.004,v+.006)}}for(const[i,d]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const c=rt(i),v=i===1.8?2.83:.61;if(t(e.ironGreen,i-.065,i+.065,d-.065,d+.065,c,c+v),t(e.lanternPane,i-.11,i+.11,d-.11,d+.11,c+v-.16,c+v+.042),t(s,i-.133,i+.133,d-.133,d+.133,c+v+.04,c+v+.086),v>1){for(let u=0;u<9;u++){const h=.18-.017*u;t(s,i-h,i+h,d-h,d+h,c+v+.086+u*.02,c+v+.106+u*.02)}t(e.steel,i-.16,i+.16,d-.02,d+.086,c+2.28,c+2.39)}}}const Un=()=>Ue({key:"eva-pressed-clay",surface:I1+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${we(Ye.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${we(Ye.face.porch)};
  bool tread=face==${we(Ye.face.tread)};
  float approach=smoothstep(${we(Ye.blendStart)},${we(Ye.end)},uv.x);
  float pitch=(porch||tread)?${we(Ye.porch.pitch)}:${we(Ye.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${we(Ye.porch.halfJoint)}:mix(${we(Ye.clay.halfJoint)},${we(Ye.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${we(Ye.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),Vn=()=>Ue({key:"eva-lime",surface:`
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
}`}),$n=()=>Ue({key:"eva-earth",surface:`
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
}`});function ki(e,o=1,t=!0){const a=new Bt;a.name="W2",a.position.set(kt.ox,0,kt.oz),a.rotation.y=Math.atan2(-kt.az,kt.ax);const s=Un(),r=Vn(),n=$n(),f=new Map;function p(z){return f.has(z)||f.set(z,new Le),f.get(z)}function l(z,y,C,I,H,Q,V){p(z).box(y,Q,I,C,V,H)}function i(z,y,C,I,H,Q=0,V=!1){const j=[y,...Eo.filter(ne=>ne>y&&ne<C),C];function pe(ne,le){return[ne,rt(ne)+Q,le+(V?Nt(ne):0)]}for(let ne=1;ne<j.length;ne++){const le=j[ne-1],E=j[ne];p(z).quadUV(pe(le,I),pe(le,H),pe(E,H),pe(E,I),[le,I],[le,H],[E,H],[E,I])}}let d=0;for(const z of Ye.drains)i(s,d,z-Ye.drainHalfWidth,-1,1),i(e.ironBlack,z-Ye.drainHalfWidth,z+Ye.drainHalfWidth,-1,1),d=z+Ye.drainHalfWidth;i(s,d,xt,-1,1,0,!0);const c=z=>{const[y,C]=Be(kt,...$($t,Ye.ramp.end,-z));return[y,.5,C]};p(s).quadUV([xt,rt(xt),Nt(xt)-1],[xt,rt(xt),Nt(xt)+1],c(1.05),c(-1.05),[xt,-1],[xt,1],[xt+Ye.gate-Ye.ramp.end,1.05],[xt+Ye.gate-Ye.ramp.end,-1.05]),i(e.lawn,0,9.9,-6,-1,.07);for(const[z,y,C]of[[0,go,3.6],[y0[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])i(n,z,y,1,C,.06);for(const[z,y,C]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){i(s,z,y,1,C);for(const I of[z-.11,y])l(r,I,I+.11,1.1,C,.25,rt(I)+.115)}i(s,20.78,23.61,-1.5,-1),i(s,11.45,16.3,-1.82,-1),i(s,9.9,11.45,-5.15,-1),l(r,9.79,9.9,-6,-1,.26,rt(9.9)+.12),i(n,9.9,11.45,-6,-5.15,.06),l(r,9.9,11.45,-5.25,-5.15,.26,.918),i(s,24.24,29.5,1,1.24),l(r,24.32,28.55,1.21,3.24,.3,.67);function v(z,y,C,I,H=2){l(r,z,y,C,I,0,rt((z+y)/2)+H)}v(2.9,3.12,3.6,10.1);for(const z of[6.5,10.84,15.19])v(z,z+.19,3.71,10.4,1.86);v(2.9,6.025,3.49,3.71),v(6.975,15.19,3.49,3.71),v(15.19,15.41,3.6,4.72),v(15.19,18.9,4.51,4.73),v(20.5,24.25,4.51,4.73),l(e.timber,6.025,6.975,3.58,3.67,.73,2.69),l(e.timber,18.9,20.5,4.54,4.65,.6,2.68),v(11.66,11.86,-6.35,-1.801,5.7),v(11.45,11.69,-6.2,-5.075),v(11.45,11.69,-4.125,-1.78),l(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),v(11.69,11.92,-3.52,-1.8,5.68),v(12.94,16.3,-3.52,-1.8,5.68),l(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),l(r,11.92,12.94,-3.52,-1.8,2.91,6.45),l(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),v(16.3,20.78,-3.51,-1.5,5.65),v(23.61,29.54,-3.51,-1.49,5.72),l(r,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[z,y]of[[16.3,20.78],[23.61,29.54]]){l(e.painted,z,y,-1.5,-1,0,rt(z)+.29);const I=rt(z)+.29;l(n,z+.066,y-.066,-1.5+.01,-1.078,I,I+.022),l(r,z,y,-1.078,-.992,I,I+.067);for(const H of[z,y-.066])l(r,H,H+.066,-1.5,-1.078,I,I+.067)}v(29.54,29.68,-3.51,-1.8,5.77),v(32,34.2,-3.51,-2.27,5.77),l(r,29.68,32,-3.51,-1.8,3.13,6.31);function u(z,y,C,I,H,Q,V=Ye.face.tread){const j=p(e.terracotta),pe=[[z,Q,C],[z,Q,I],[y,Q,I],[y,Q,C]],ne=pe.map(([E,,W])=>[E,H,W]);j.quad(ne[3],ne[2],ne[1],ne[0]);for(let E=0;E<4;E++){const W=(E+1)%4;j.quad(ne[E],ne[W],pe[W],pe[E])}const le=p(s);le.seed=V,le.quadUV([z,Q,C],[z,Q,I],[y,Q,I],[y,Q,C],[z,C],[z,I],[y,I],[y,C]),le.seed=Ye.face.lane}u(29.68,32,-3.51,-1.8,.3,.82,Ye.face.porch),l(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),l(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),u(29.68,30.82,-1.57,-1.235,.68,.696),u(29.68,30.82,-1.8,-1.56,.804,.82);const h=(z,y)=>[z,rt(z)+y,Nt(z)-1],x=(z,y)=>[[30.82,y,-1.8],h(30.82,z),h(32,z),[32,y,-1.8]];Qt(p(e.painted),x(0,.805),0,.32);const w=ei();w.name="porch-mat",Qt(p(w),x(.015,.82),.015);for(const[z,y,C]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const I=(Q,V)=>[Q,rt(Q),V],H=Q=>Nt(Q)-1;p(s).quadUV(I(z,C),I(z,H(z)),I(y,H(y)),I(y,C),[z,C-Nt(z)],[z,-1],[y,-1],[y,C-Nt(y)])}function g(z,y,C,I,H,Q){const V=(j,pe)=>[j,rt(j)+H,pe];Qt(p(Q),[V(z,I),V(z,Nt(z)-1-C),V(y,Nt(y)-1-C),V(y,I)],0,.25)}const b=34.18,M=(z,y)=>[z,rt(z)+.19,y];g(32.08,b-.08,0,-2.27,.17,r),Qt(p(n),[M(32.08,-2.27),M(32.08,Nt(32.08)-1.081),M(b-.08,Nt(b-.08)-1.081),M(b-.08,-2.27)],.02);for(const z of[32,b-.08])g(z,z+.08,0,-2.27,.24,r);const P=(z,y)=>[z,rt(z)+.24,Nt(z)-1-y];Qt(p(r),[P(32.08,.081),P(32.08,0),P(b-.08,0),P(b-.08,.081)],.07),g(b,xt,0,-1.96,.17,r),v(34.18,xt,-2.32,-1.91,2.27);const D=xt-32.94;p(r).obox(32.94+D/2,.85,.985,-.1724,D*1.024,1,0,2.78),i(s,29.5,xt,1,1.5,0,!0),v(24.24,25.01,1.04,1.23,2.08),v(26.02,28.65,1.04,1.23,2.08),v(24.24,24.44,1.23,3.43,2.08),v(24.24,28.65,3.14,3.43,5.68),l(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),vs(p(e.painted),Array.from({length:31},(z,y)=>{const C=24.82+y*.047,I=2.91-.31*(C-25.5)**2;return[[C,2.66,.98],[C,I,.98],[C,I,1.32],[C,2.66,1.32]]}));for(const z of[24.9,26.02])l(r,z,z+.11,.986,1.31,.32,2.69);for(const[z,y]of[[24.24,24.9],[26.13,28.42]])l(r,z,y,1.006,1.262,2.61,2.716);l(r,24.207,24.47,1.262,3.19,2.61,2.716),v(29.84,32.04,.99,3.43,5.68),l(r,28.65,29.84,1.04,3.42,3.01,6.26),l(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),l(e.painted,28.65,29.84,.93,1.96,.45,.71),l(e.painted,28.65,29.84,1.22,1.96,.71,.87),l(r,28.42,28.65,1.04,3.43,.42,6.26),l(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),l(r,32.04,32.94,.46,3.42,2.7,6.26),l(e.terracotta,32.04,32.94,.43,.66,.4,.57),l(r,31.91,32.04,.46,1.02,.31,6.26),l(r,32.94,33.05,.44,1.03,.31,6.26),u(28.65,29.84,.918,1.23,.71,.725),u(28.65,29.84,1.216,1.96,.87,.885),Si(e,p,l),t&&Fn(p,e,o);for(const[z,y]of f){const C=new je(y.build(),z);C.name=z===s?"W2-clay":z===r?"W2-lime":z===n?"W2-earth":"W2-"+(Object.keys(e).find(I=>e[I]===z)??(z.name||"leaves")),C.castShadow=C.receiveShadow=!0,a.add(C)}return a}function zi(e,o){const t=new Bt;t.name="W2-planting",t.position.set(kt.ox,0,kt.oz),t.rotation.y=Math.atan2(-kt.az,kt.ax);const a=new Map;Fn(n=>(a.has(n)||a.set(n,new Le),a.get(n)),e,o);const s=new Set(Object.values(e)),r=Array.from(a,([n,f])=>{const p=new je(f.build(),n);return p.name="W2-"+(Object.keys(e).find(l=>e[l]===n)??"leaves"),p.castShadow=p.receiveShadow=!0,t.add(p),p});return a.clear(),t.userData.dispose=()=>{t.removeFromParent();for(const n of r)n.geometry.dispose(),s.has(n.material)||n.material.dispose()},t}function js(e,o,t,a,s,r=s*.86){const[n,f]=$(o,t,a);return{id:e,x:n,z:f,angle:Math.atan2(o.az,o.ax),along:s,across:r}}const{along:Qo,across:Jo}=Ct.pebbleMat,Bn={id:"B0",lanes:t0,rectangles:At,mats:[js("walkway",ye,(Qo[0]+Qo[1])/2,(Jo[0]+Jo[1])/2,(Qo[1]-Qo[0])/2,(Jo[1]-Jo[0])/2),js("inner",dt,4.85,0,.76),js("miguel",wt,4.9,0,.8)]};function Ns(e){return{value:new qt(e.ox,e.oz,e.ax,e.az)}}function Pi(e){const o=Mr(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:Ns($t),uSouth:Ns(Xt),uGateway:Ns(Mt),uDeck:{value:new qt(Re.x0,Re.x1,Re.z0,Re.z1)}}}function $0(e,o){const t=e.map(s=>s[0]),a=e.map(s=>s[1]);return{x0:Math.min(...t)-o,x1:Math.max(...t)+o,z0:Math.min(...a)-o,z1:Math.max(...a)+o}}function Hn(e){return $0(e.flatMap(({x0:o,x1:t,z0:a,z1:s})=>[[o,a],[t,s]]),0)}const z0={cervantes:ba(0),west:Rt(2,0),eva:d0(0),east:d0(xt),south:w0(0,0),alberto:Rt(lo,0)},X0=[{id:"B0",bounds:Ao,joins:["cervantes","east","south","alberto"],surface:Bn},{id:"E1",bounds:$0([z0.alberto,Rt(Ms,0)],6),joins:["alberto"]},{id:"W1",bounds:$0([z0.west,z0.cervantes,Rt(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:$0([Y0(-2,-2),Y0(-2,10.5),Y0(53,-2),Y0(53,10.5),z0.west,z0.eva],3),joins:["west","eva"]},{id:"W2",bounds:$0([z0.eva,z0.east],4),joins:["eva","east"]},{id:"MP2",bounds:$0(po.flatMap(({a:e,b:o,l:t,r:a,t:s,s:r})=>[w0(e,t),w0(e,s),w0(o,a),w0(o,r)]),4),joins:["south"]}],Co=Hn(X0.map(e=>e.bounds)),Di={x0:-245,x1:-75,z0:-35,z1:135},On=Hn([Di,J1,$0([[Co.x0,Co.z0],[Co.x1,Co.z1]],12)]),Ei=X0.flatMap(e=>e.surface?[e.surface]:[]);function Ai(e,o,t){const a=[{id:"W1",build:()=>Lr(o,t)},{id:"W2",build:()=>zi(o,t)}],s=new Set(X0.map(n=>n.id));if(s.size!==X0.length)throw Error("Duplicate section ID");for(const[n,[f,p]]of Object.entries(z0)){const l=X0.filter(i=>i.joins.includes(n));if(l.length!==2||l.some(({bounds:i})=>f<i.x0||f>i.x1||p<i.z0||p>i.z1))throw Error("Unpaired or uncovered join "+n)}const r=a.map(({id:n,build:f})=>{if(!s.delete(n))throw Error("Unknown or duplicate garden "+n);const p=X0.find(c=>c.id===n).bounds;let l;function i(){l==null||l.userData.dispose(),l=void 0}function d(c,v,u){const h=Math.hypot(Math.max(0,p.x0-c,c-p.x1),Math.max(0,p.z0-v,v-p.z1));if(!l&&h<=26)l=f(),e.add(l),l.updateWorldMatrix(!0,!0);else if(l&&h>(u?26:32))i();else return!1;return!0}return{update:d,release:i}});return{update(n,f,p=!1){let l=!1;for(const i of r)i.update(n,f,p)&&(l=!0);return l},dispose(){for(const n of r)n.release()}}}function Ti(){const e=Ta.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
float getShadowOrig(`;Ta.shadowmap_pars_fragment=e.replace("float getShadow(",o)}function Ci(e,o,t,a){const s=a??Co,r=a??On,n=new B((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);e.target.position.copy(n),e.target.updateMatrixWorld();const f=n.clone().addScaledVector(o,200);e.position.copy(f),e.updateMatrixWorld();const p=e.shadow.camera;p.position.copy(f),p.lookAt(n),p.updateMatrixWorld(!0);const l=p.matrixWorldInverse.copy(p.matrixWorld).invert(),i=a?[a]:X0.map(C=>C.bounds);let d=1/0,c=-1/0,v=1/0,u=-1/0;const h=new B;for(const C of i)for(const I of[C.x0-3,C.x1+3])for(const H of[C.z0-3,C.z1+3])for(const Q of[a?-4:-.5,8])h.set(I,Q,H).applyMatrix4(l),d=Math.min(d,h.x),c=Math.max(c,h.x),v=Math.min(v,h.y),u=Math.max(u,h.y);let x=1/0,w=-1/0;for(const C of[r.x0,r.x1])for(const I of[r.z0,r.z1])for(const H of[a?-4:-1,14])h.set(C,H,I).applyMatrix4(l),x=Math.min(x,-h.z),w=Math.max(w,-h.z);p.left=d,p.right=c,p.bottom=v,p.top=u,p.near=Math.max(.5,x-5),p.far=w+5,p.updateProjectionMatrix();const g=c-d,b=u-v,M=t/Math.max(g,b),P=Math.min(t,Math.max(256,Math.ceil(g*M/64)*64)),D=Math.min(t,Math.max(256,Math.ceil(b*M/64)*64));e.shadow.mapSize.set(P,D),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const z=p.far-p.near,y=Math.max(g,b)/t;return e.shadow.bias=-.05/z,e.shadow.normalBias=y*2.6,e.shadow.radius=1,Te.uPcss.value.set(z,y,2*Math.tan(.265*Math.PI/180),14),{range:z,texelM:y}}const Qa="villacana-pilot-settings-v2";class Ja{constructor(o={}){ee(this,"value");ee(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem(Qa)??"{}")}catch{}this.value={...Fa,...t,...o},this.value.quality in O0||(this.value.quality=Fa.quality)}set(o,t){if(this.value[o]!==t){this.value[o]=t;try{localStorage.setItem(Qa,JSON.stringify(this.value))}catch{}for(const a of this.listeners)a(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function Gi(){const{scene:e}=await new a1().loadAsync(y1("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(T0.x,T0.soil-.012,T0.z),e.rotation.y=T0.turn*Math.PI/180,e.traverse(o=>{var s;if(!(o instanceof je))return;const t=o.material,a=t.name==="banana-leaf";o.material=Ue({key:t.name,params:{side:l0,map:t.map,alphaTest:t.alphaTest},translucency:a,alphaTest:t.alphaTest,uniforms:{uAtlas:{value:t.map},uGlow:{value:t.emissiveMap??t.map}},surface:`
uniform sampler2D uAtlas;
uniform sampler2D uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  vec4 texel=texture2D(uAtlas,uv);
  s.alpha=texel.a;
  s.emissive=texture2D(uGlow,uv).rgb*${(t.emissive.r*8).toFixed(3)};
  s.trans=${a?"0.6":"0.0"};
  s.rough=0.62;
  return s;
}`}),o.castShadow=o.receiveShadow=!0,(s=t.normalMap)==null||s.dispose(),o.material.addEventListener("dispose",()=>{var r;return(r=t.emissiveMap)==null?void 0:r.dispose()}),t.dispose()}),e}function qi(e,o){const t=Qe(2446),a=o(e.bark),s=o(Ue({key:"e1-garden",params:{side:l0},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),r=Sa(t,.65,(c,v,u,h,x)=>ut(a,c,v,u,h,x),(c,v,u,h,x,w,g)=>{const b=new B(-Math.sin(v),0,Math.cos(v)).multiplyScalar(h*.5),M=c.clone().add(new B(Math.cos(v)*u,x-w,Math.sin(v)*u)),P=c.clone().lerp(M,.48);P.y+=w*.26,s.seed=g,s.quad(Dt(c),Dt(P.clone().add(b)),Dt(M),Dt(P.sub(b)))}),{pollardedTree:n,floweringShrub:f,lantern:p}=Ga.furtherNorthLawn,l=ke(n.s,n.o,Ne+1.78);ut(a,ke(n.s,n.o,Ne),l,.21,.16,9);for(let c=0;c<7;c++){const v=ke(n.s+.48*Math.cos(c*2.4),n.o+.46*Math.sin(c*2.4),Ne+2.25+t()*.44);ut(a,l,v,.11,.064,8),r.shrub(v,c,.42,.21)}r.shrub(ke(f.s,f.o,Ne),f.s,f.height,f.radius,1.2);for(const c of[-1,1])r.climber(ke(104.2+c*.83,-4.35,Ne),ke(104.2+c*.76,-4.38,1.43),ke(104.2+c*1.63,-4.39,1.83),1.25);const i=o(e.ironGreen);ut(i,ke(p.s,p.o,Ne),ke(p.s,p.o,p.height+Ne),.048,.033,10),ut(i,ke(p.s,p.o,p.height+Ne),ke(p.s,p.o,p.height+Ne+.08),.09,.2,8),ut(o(e.ceramicWhite),ke(p.s,p.o,p.height+Ne+.08),ke(p.s,p.o,p.height+Ne+.35),.15,.21,8),ut(i,ke(p.s,p.o,p.height+Ne+.35),ke(p.s,p.o,p.height+Ne+.55),.26,.017,8);const d=o(e.timberGreen);for(const c of Ga.candelabraCacti.items){const v=ke(c.s,c.o,.88);ut(a,ke(c.s,c.o,-.36),v,c.trunkRadius,c.trunkRadius*.68,9);for(let u=0;u<22;u++){const h=u*2.4,x=(.12+.32*t())*c.spread,w=c.s+Math.cos(h)*x,g=c.o+Math.sin(h)*x*.68,b=ke(w,g,1.5+t()*.61),M=ke(w,g,c.height-.9*t());ut(d,v,b,.105,.086,6),ut(d,b,M,.091,.045,6);const P=ke(w+.19*Math.cos(h),g+.19*Math.sin(h),b.y+.35);ut(d,b,P,.071,.056,6),ut(d,P,ke(w+.19*Math.cos(h),g+.19*Math.sin(h),M.y-.26),.055,.027,6)}}return r}const Ri=()=>Ue({key:"e1-clay",surface:Sn+`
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
}`});function Ii(e,o){const t=new Bt;t.name="E1";const a=new Map;function s(u){return a.has(u)||a.set(u,new Le),a.get(u)}function r(u,h,x){const[w,g]=Rt(u,h);return[w,x,g]}function n(u,h,x,w,g,b,M,P=M){Qt(s(u),[r(h,w,M),r(h,g,M),r(x,g,P),r(x,w,P)],0,b)}const f=s(o),p=[[lo,0],[lo+.5,-.012],[90.8,-.012],[93.1,Ne-.014],[128,Ne-.014],[130,0]];for(let u=1;u<p.length;u++){const[h,x]=p[u-1],[w,g]=p[u];f.quad(r(h,-6,0),r(h,-5,x),r(w,-5,g),r(w,-6,0)),f.quad(r(h,-5,x),r(h,2,x),r(w,2,g),r(w,-5,g)),f.quad(r(h,2,x),r(h,3,0),r(w,3,0),r(w,2,g))}n(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const l=Ri();n(l,lo,Po,-.95,.95,-.4,0),n(l,Po,Ro,Do,.95,-.4,0,Ne);for(const[u,h]of[Po,V0[1],V0[0]].entries()){const x=[V0[1],V0[0],Ro][u],w=ao((h+x)/2,-.4);n(e.stucco,h,x,-.95,Do,-.4,w-.032);const g=u===2?x:x-.085;n(l,h,g,-.95,Do,w-.032,w),g<x&&n(e.junctionStone,g,x,-.95,Do,w-.032,w)}n(l,Ro,96.6,-.95,.95,-.4,Ne),n(l,94.6,96.6,-2,-.95,-.4,Ne),n(l,96.6,128,-.95,.95,-.4,Ne),n(e.lawn,96.6,110.75,-4.8,-.95,-.4,Ne);const i=As.gardenWall;n(e.stucco,...to(i.s),-4.76,-4.54,-.4,Ne+i.heightStart,Ne+i.heightEnd),n(e.stucco,...to(i.s),-4.23,-4.07,-.4,Ne+.15,Ne+.38),n(e.stucco,lo,78.2,1.25,1.45,-.4,1.85),n(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+ao(93,.6));for(const u of[83.5,90]){n(e.timberDark,u-.47,u+.47,1.2,1.26,0,1.89);for(let h=0;h<8;h++)n(e.timber,u-.45+h*.114,u-.344+h*.114,1.18,1.21,.02,1.86)}for(let u=0;u<24;u++){const h=i.door.s-.575+u*.048,x=w=>Math.sqrt(Math.max(0,w*w-(h+.024-i.door.s)**2));n(e.painted,h,h+.048,-4.55,-4.46,Ne,Ne+1.58+x(.58)),Math.abs(h+.024-i.door.s)<.46&&n(e.timberDark,h,h+.047,-4.47,-4.44,Ne,Ne+1.49+x(.46))}const d=qi(e,s);for(const u of pn.planters){const[h,x]=u.s;if(h<71||x>Ms)continue;const[w,g]=[...u.o].sort((P,D)=>P-D),b=P=>Math.max(ao(P,w),ao(P,g),ao(P,.5))+u.height,M=[h,Po,...V0.slice().reverse(),x].filter(P=>P>=h&&P<=x);for(let P=1;P<M.length;P++){const D=M[P-1],z=M[P];n(e.painted,D,z,w,g,-.4,b(D),b(z));const y=Math.min(.055,(g-w)*.2);n(e.soil,D+.025,z-.025,w+y,g-y,-.38,b(D)+.006,b(z)+.006);const C=u.height>.3||u.id==="cervantes-alberto-corner-bed";C&&u.coping!=="brick"&&n(e.foliageCore,D+.008,z-.008,w+.074,g-.074,Math.min(b(D),b(z)),b(D)+.89,b(z)+.89);const I=Math.ceil((z-D)/.5);for(let H=0;H<I;H++){const Q=(H+.5)/I,V=D+(z-D)*Q,j=ke(V,(w+g)/2,b(D)*(1-Q)+b(z)*Q);d.shrub(j,V,u.coping==="brick"?.36:C?1.16:.44,Math.min(.315,(g-w)*.4),C?0:1.25)}}u.coping==="brick"&&n(e.terracotta,h,x,w-.015,w+.135,b(h),b(h)+.038)}const c=As.seatPillar;n(e.stucco,...to(c.s),-1.8,-.95,-.4,Ne+c.seatHeight),n(e.stucco,...to(c.s),-1.8,-1.37,Ne+c.seatHeight,Ne+c.pillarHeight),n(e.stucco,118.56,119.29,-1.8,-1.37,Ne+c.pillarHeight,Ne+c.crestHeight),n(e.painted,119.4,119.426,-1.753,-1.412,Ne+.54,Ne+1.28),n(e.coping,119.426,119.431,-1.723,-1.442,Ne+.57,Ne+1.25),n(e.ceramicBlue,118.82,119.03,-1.37,-1.346,Ne+1.15,Ne+1.36);const v=As.brickSteps;for(let u=0;u<v.risers;u++){const h=-.95-u*.28,x=Ne+v.totalRise*(u+1)/v.risers;n(e.painted,...to(v.s),h-.28,h,-.4,x-.036);for(let w=0;w<6;w++){const g=v.s[0]+w*.126;n(e.terracotta,g,g+.124,h-.28,h+.015,x-.036,x)}}n(e.terracotta,...to(v.s),-2.18,-1.79,-.4,Ne+v.totalRise);for(const[u,h]of a){const x=new je(h.build(),u);x.receiveShadow=!0,x.castShadow=u!==o,x.name="E1-"+u.name,t.add(x)}return t}function to(e){return[e[0],e[1]]}function _i({x0:e,x1:o,z0:t,z1:a}){const s=new B0([[e,-a],[e,-t],[o,-t],[o,-a]].map(([r,n])=>new yt(r,n)));return s.holes.push(new M1([[71.7,-6],[130,-6],[130,3],[71.7,3]].map(([r,n])=>{const[f,p]=Rt(r,n);return new yt(f,-p)}))),new S1(s).rotateX(-Math.PI/2)}function Wi(e){const o=new Bt;o.name="D2";const t=Ue({key:"dali-asphalt",surface:`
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
}`}),a=new Map;function s(g){return a.has(g)||a.set(g,new Le),a.get(g)}function r(g,b,M=A0(g)){const[P,D]=Y0(g,b);return[P,M,D]}const n=[[-70,2],[-2,2],[...E0(...Rt(2,-1.03))],[...E0(...Rt(2,1.03))],[2,6.49],[44,6.49],[...E0(...d0(0,-1))],[...E0(...d0(0,1))],[...E0(...d0(0,3.6))],[51,2],[105,2]];for(let g=1;g<n.length;g++){const[b,M]=n[g-1],[P,D]=n[g];s(t).quadUV(r(b,-2.4),r(P,-2.4),r(P,D),r(b,M),[b,-2.4],[P,-2.4],[P,D],[b,M]),s(e.stucco).quad(r(b,M),r(P,D),r(P,D,0),r(b,M,0))}function f(g,b,M,P,D,z,y){const[C,I]=Y0((b+M)/2,(P+D)/2);s(g).obox(C,I,hs.ax,hs.az,M-b,D-P,z,y)}for(let g=-70;g<105;g++){const b=A0(g);f(e.painted,g,g+1,-2.46,-2.19,0,b+.12),f(e.stucco,g,g+1,-2.65,-2.4,b+.1,b+.42),f(e.foliageCore,g,g+1,-3.8,-2.36+.035*Math.sin(g*2),b+.4,b+1.96+.05*Math.sin(g))}const p=Qe(2269),l=new wn(new ls(1,1),e.foliageCore,352),i=new k1;for(let g=0;g<16;g++){const b=-64+g*11+p()*3,M=6+p()*5;f(e.bark,b-.17,b+.17,-5.78,-5.44,0,M);for(let P=0;P<22;P++){const D=P*2.4,[z,y]=Y0(b+Math.min(2.4,P*.23)*Math.sin(D),-5.6+Math.min(2.4,P*.23)*Math.cos(D));i.position.set(z,M-1.6+p()*3.6,y),i.scale.set(1.1+p(),1.35+p()*1.7,1.1+p()),i.rotation.set(.22*p(),D,.33*p()),i.updateMatrix(),l.setMatrixAt(g*22+P,i.matrix)}}l.name="D2-west-screen",l.castShadow=l.receiveShadow=!0,o.add(l);for(const[g,b]of[[-160,-24],[50,180]])s(e.lawn).quad(r(g,-35,-.12),r(b,-35,-.12),r(b,48,-.12),r(g,48,-.12));for(const[g,b]of[[-70,-2],[51,105]])s(e.lawn).quad(r(g,2),r(b,2),r(b,6.5),r(g,6.5));for(const g of[-69,103])f(e.lawn,g-1,g+1,2,14,0,.78),f(e.foliageCore,g-1,g+1,2,14,.79,2.55);for(let g=2;g<44;g++){const b=A0(g);if(f(e.painted,g,g+1,6.46,6.58,0,b+.1),g>=3&&g<40){const M=P=>A0(P)-.23*Fo((35.5-P)/16,0,1);Qt(s(e.lawn),[r(g,6.58,b+.04),r(g+1,6.58,A0(g+1)+.04),r(g+1,9.1,M(g+1)),r(g,9.1,M(g))],0,0)}}for(const[g,b]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[M]=E0(g,b),P=6.78,D=A0(M);f(e.stucco,M-.14,M+.14,P-.14,P+.14,D-.04,D+.052);const z=(y,C,I,H)=>f(y,M-C,M+C,P-C,P+C,D+I,D+H);z(e.ironBlack,.1,0,.29),z(e.ironBlack,.049,.27,2.65),z(e.ironBlack,.17,2.65,2.72),z(e.lanternPane,.135,2.72,3.09);for(const y of[-.14,.14])for(const C of[-.14,.14])f(e.ironBlack,M+y-.013,M+y+.013,P+C-.013,P+C+.013,D+2.72,D+3.09);z(e.ironBlack,.2,3.09,3.15),z(e.ironBlack,.13,3.15,3.2)}for(const g of[-1,1]){const b=(C,I,H)=>{const[Q,V]=Rt(C,I*g);return[Q,H,V]},M=g<0?-2:2,P=b(2,1.08,.87),D=b(6.4,1.1,.94),z=r(M,6.49,.89),y=r(M,2,.87);if(g>0){const C=b(6.4,2.22,.938);Qt(s(e.lawn),[P,z,C,D],0,0)}else Qt(s(e.lawn),[y,P,D,z],0,0)}const[d,c]=y0,v=s(Un());function u(g,b,M=En(g,b)){const[P,D]=d0(g,b);return[P,M,D]}const h=s(e.painted),x=s($n()),w=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let g=1;g<w.length;g++){const b=w[g-1],M=w[g],P=ds(b),D=ds(M);if(v.quadUV(u(P,b),u(D,M),u(c,M),u(c,b),[P,b],[D,M],[c,M],[c,b]),M<=3.6){const z=(y,C)=>u(y,C,.88-.001*y);x.quad(z(go,b),z(go,M),z(D,M),g===1?z(D,M):z(P,b))}for(const[z,y]of[[P-.1,D-.1],[c,c]]){const C=(I,H)=>u(I,H,.93);h.quad(C(z,b),C(y,M),C(y+.1,M),C(z+.1,b)),h.quad(u(z,b,0),u(y,M,0),C(y,M),C(z,b)),h.quad(C(z+.1,b),C(y+.1,M),u(y+.1,M,0),u(z+.1,b,0)),g===1&&h.quad(u(z,b,0),C(z,b),C(z+.1,b),u(z+.1,b,0)),g===w.length-1&&h.quad(C(y,M),u(y,M,0),u(y+.1,M,0),C(y+.1,M))}}Qt(s(e.lawn),[u(0,5.3,.41),u(0,10,.41),u(2.9,10,.41),u(2.9,5.3,.41)],0,0),Qt(s(e.lawn),[u(0,3.6,.83),u(0,5.3,.83),u(d-.1,5.3,.83),u(d-.1,3.6,.83)],0,0),s(e.stucco).quad(u(d,5.3),u(d,5.3,0),u(c,5.3,0),u(c,5.3)),x.quad(u(0,3.6,.88),u(0,3.6,0),u(d-.1,3.6,0),u(d-.1,3.6,.88)),x.quad(u(0,1,0),u(0,3.6,0),u(0,3.6,.88),u(0,1,.88));for(const[g,b]of a){const M=new je(b.build(),g);M.name="D2-"+g.name,M.receiveShadow=!0,M.castShadow=g!==t&&b!==v,o.add(M)}return o}function Li(e,o,t,a){const s=e.outline,r=s.length;function n(g,b){return s.map(([M,P],D)=>{const z=s[(D+r-1)%r],y=s[(D+1)%r],[C,I]=w0(M-g*Math.sign(y[1]-z[1]),P+g*Math.sign(y[0]-z[0]));return[C,b,I]})}const f=e.height,p=e.wall,l=f-.052,i=n(.012,0),d=n(.012,f-.04),c=n(0,f-.04),v=n(0,f),u=n(p,f),h=n(p,l);function x(g,b,M){for(let P=0;P<r;P++){const D=(P+1)%r;g.quad(b[P],M[P],M[D],b[D])}}x(o,i,d),x(t,d,c),x(t,c,v),x(t,v,u),x(o,u,h);function w(g,b,M){const P=b.map(D=>g.vertex(D,[0,M,0],D[0],D[2]));for(const[D,z,y]of xs.triangulateShape(b.map(([C,,I])=>new yt(C,I)),[]))g.tri(P[D],P[M>0?y:z],P[M>0?z:y])}return w(a,h,1),w(o,i,-1),l}function Fi(e,o,t,a){const{width:s,bottom:r,height:n,projection:f,bars:p,mid:l,frame:i}=e;function d(h,x,w,g,b,M,P){const D=(z,y)=>{const[C,I]=$(i,l+z,-y);return[C,P,I]};Qt(h,[D(x,b),D(x,g),D(w,g),D(w,b)],P-M)}const c=s/2,v=f,u=r+n;d(a,-c-.07,c+.07,0,v+.035,r-.055,r),d(o,-c,c,0,.038,r,u);for(const h of[-c,0,c])d(o,h-.025,h+.025,.038,.073,r,u);for(let h=r+.045;h<u-.05;h+=.088)for(const x of[-1,1]){const w=x*c/2;d(o,w-c/2+.028,w+c/2-.028,.038,.06,h,h+.078)}for(let h=0;h<p;h++){const x=-c+h*s/(p-1);d(t,x-.012,x+.012,v-.012,v+.012,r,u)}for(const h of[-1,1]){const x=h*c;d(t,x-.012,x+.012,v/2-.012,v/2+.012,r,u);for(const w of[r+.04,r+.48,u-.1])d(t,x-.016,x+.016,.065,v-.012,w,w+.03)}for(const h of[r+.04,r+.48,u-.1])d(t,-c-.025,c+.025,v+.012,v+.04,h,h+.03)}function ji(e,o){const t=new Bt;t.name="MP2";const a=new Map;function s(i){return a.has(i)||a.set(i,new Le),a.get(i)}const r=new Le,n=s("bark");function f(i,d,c,v,u,h,x){const w=new B(Math.cos(d),0,Math.sin(d)),g=new B(-w.z,0,w.x);r.seed=x;const b=(M,P)=>Dt(i.clone().addScaledVector(w,c*M).addScaledVector(g,v*P).add(new B(0,u*M-h*M*M-.26*v*Math.abs(P),0)));for(const M of[-1,1])r.quad(b(0,0),b(.48,0),b(.48,M),b(0,M*.03)),r.quad(b(.48,0),b(1,0),b(1,M*.035),b(.48,M))}for(const i of B1){const d=Li(i,s("stucco"),s("coping"),s("soilMound")),c=i.planting;for(let v=0,u=c.along[0];u<=c.along[1]+1e-6;u+=c.spacing,v++){const h=Qe(F0(i.id+"-"+v)),[x,w]=w0(u,c.across),g=new B(x,d-.009,w);if(c.kind==="mixed"&&v%2)for(let b=0;b<30;b++)f(g,b*2.4,.09+.16*h(),.012+.015*h(),.34+.37*h(),.075+.22*h(),.35+.35*h());else{const b=Sa(h,o,(P,D,z,y,C)=>ut(n,P,D,z,y,C),f),M=c.scale*(i.id==="south-lane-right-far-bed"&&v===0?.42:.68);b.shrub(g,h()*6.28,c.scale*c.heightScale*(.93+.16*h()),M)}}}for(const i of Pn)Fi(i,s("timberDark"),s("ironBlack"),s("terracotta"));const p=Ue({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});p.side=l0;function l(i,d,c){const v=new je(d.build(),c);v.name="MP2-"+i,v.castShadow=v.receiveShadow=!0,t.add(v)}l("leaves",r,p);for(const[i,d]of a)l(i,d,e[i]);return t.userData.dispose=()=>{t.removeFromParent();for(const i of t.children)i instanceof je&&i.geometry.dispose();p.dispose()},t}const ca=.026,Yn=46,G0=Yn*ca/2;function Ni(e,o){const t=document.createElement("canvas");t.width=1536,t.height=192;const a=t.getContext("2d");a.fillStyle="#151814",a.fillRect(0,0,1536,192),a.fillStyle="#fff4db",a.textAlign="center",a.font="156px serif";const s=new ga(t);s.colorSpace=xn;const r=ms(s,new Pe(.95,.94,.89),"W1-letters"),n=[],f=[],p=[];let l=13.21,i=0;for(const v of"CALLE DE MIGUEL"){if(v===" "){l-=.09;continue}a.fillText(v,(i+.5)*116,149,88),o("ironBlack",l-.04,l+.04,.97,.991,1.976,2.15);for(const[h,x]of[[0,1],[1,1],[0,0],[1,0]])n.push(...Dt(ke(l+(.5-h)*.079,.968,2.063+(x-.5)*.167))),f.push((i+h)*116/1536,x);const u=i*4;p.push(u,u+2,u+1,u+2,u+3,u+1),l-=.085,i++}const d=new c0;d.setAttribute("position",new pt(n,3)),d.setAttribute("uv",new pt(f,2)),d.setAttribute("aSeed",new pt(new Array(n.length/3).fill(0),1)),d.setIndex(p),d.computeVertexNormals(),r.side=l0;const c=new je(d,r);c.name="W1-sign",c.receiveShadow=!0,e.add(c)}function Ui(e,o,t,a){const s=t("ironBlack"),r=t("ironGreen");function n(l,i,d,c){const v=c/2;o("lanternPane",l-v*.82,l+v*.82,i-v*.82,i+v*.82,d,d+c*1.32);for(const h of[-1,1])for(const x of[-1,1]){const w=ke(l+h*v*.78,i+x*v*.78,d),g=ke(l+h*v,i+x*v,d+c*1.35);ut(s,w,g,.01),ut(s,g,ke(l,i,d+c*1.87),.018)}o("ironBlack",l-v*.86,l+v*.86,i-v*.86,i+v*.86,d-.014,d+.014),o("ironBlack",l-v*1.15,l+v*1.15,i-v*1.15,i+v*1.15,d+c*1.31,d+c*1.36);const u=(h,x,w)=>Dt(ke(l+(h===0||h===3?-x:x),i+(h<2?-x:x),d+c*w));for(let h=0;h<4;h++){const x=(h+1)%4;s.quad(u(x,v*1.15,1.36),u(h,v*1.15,1.36),u(h,.018,1.86),u(x,.018,1.86))}ut(s,ke(l,i,d+c*1.72),ke(l,i,d+c*2.07),.035,.012)}function f(l,i,d,c,v){const u=l-d/2,h=l+d/2;o("painted",u-.055,h+.055,i-.19,i+.08,c-.19,c),o("terracotta",u-.05,h+.05,i-.205,i+.12,c,c+.032),o("painted",u-.07,h+.07,i-.18,i+.08,v,v+.085),o("painted",u-.105,h+.105,i-.21,i+.04,v+.085,v+.14);const x=Math.round(d/.109);for(let w=0;w<=x;w++){const g=u+w*d/x;o("ironGreen",g-.009,g+.009,i-.169,i-.15,c+.03,v)}for(const w of[c+.08,c+.48,c+.56,v-.55,v-.47,v-.04]){o("ironGreen",u-.012,h+.012,i-.178,i-.153,w,w+.021);for(const g of[u,h])o("ironGreen",g-.011,g+.011,i-.16,i+.06,w,w+.021)}}a.forEach(({s:l,face:i,width:d,sill:c,head:v},u)=>{if(u)for(const x of[-1,1]){const w=l+x*d*.25;o("timberBench",w-d*.245,w+d*.245,i+.077,i+.122,c,v);for(const g of[-1,1]){const b=w+g*(d*.25-.032);o("timberDark",b-.029,b+.029,i+.047,i+.079,c,v)}for(let g=c+.09;g<v-.05;g+=.055)o("timberDark",w-d*.25+.061,w+d*.25-.061,i+.064,i+.08,g,g+.043)}if(!u){o("timberBench",l-.405,l+.405,i+.092,i+.122,c,v),o("timber",l-.322,l+.322,i+.07,i+.092,c+.092,v-.1),o("timberBench",l-.295,l+.295,i+.062,i+.07,c+.123,v-.128);for(const w of[-1,1]){const g=l+w*.37;o("timberDark",g-.036,g+.036,i+.035,i+.1,c,v)}for(let w=0;w<48;w++){const g=l-.48+w*.02;o("painted",g,g+.02,i-.064,i+.014,c-.15-.045*Math.sin(Math.PI*(w%12)/12),c)}o("terracotta",l-.5,l+.5,i-.052,i+.119,c-.044,c+.011);for(const w of[-1,1]){const g=l+w*(d/2+.055);o("painted",g-.055,g+.055,i-.047,i+.02,c-.14,v+.043)}const x=[[l-G0,v]];for(let w=0;w<Yn;w++){const g=w*ca-G0,b=l+((w+1)*ca-G0),M=2.59+.122*Math.cos(5.1*g);x.push([l+g,M],[b,M]),o("painted",l+g,b,.804,1.32,M-.006,M+.065),o("coping",l+g,b,.846,.99,M-.043,M-.005)}x.push([l+G0,v]),na(t("stucco"),H0,.985,1.26,x);return}o("stucco",l-d/2,l+d/2,i,i+.047,c,c+.49),o("stucco",l-d/2,l+d/2,i,i+.047,v-.23,v),o("terracotta",l-d/2,l+d/2,i-.02,i+.06,c+.49,c+.515),o("stucco",l-d/2-.035,l+d/2+.035,i-.148,i+.005,0,c-.19),o("painted",l-d/2-.05,l+d/2+.05,i-.175,i-.14,0,.756),f(l,i,d,c,v),o("timberDark",l-.48,l+.48,i-.011,i+.025,4.18,5.54),f(l,i,.96,4.18,5.54);const h=l+.99;o("ironBlack",h-.05,h+.05,i-.045,i+.02,2.42,2.86),ut(s,ke(h,i,2.56),ke(h,i-.45,2.56),.017);for(let x=0;x<22;x++){const w=g=>ke(h,i-.22+.17*Math.cos(g),2.44+.12*Math.sin(g));ut(s,w(x*.237),w((x+1)*.237),.008)}for(const x of[.093,.303]){const w=g=>ke(h,i-x+.072*Math.cos(g)*(1-g/10),2.485+.067*Math.sin(g)*(1-g/10));for(let g=0;g<20;g++)ut(s,w(.3*g),w(.3*(g+1)),.006)}n(h,i-.44,2.565,.225)}),Ni(e,o);for(const[l,i,d]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",l,i,d-.032,d,3.52,3.6),o("stucco",l,i,d-.12,1.93,6.23,6.36),o("coping",l,i,d-.19,d-.12,6.29,6.36);const c=Math.ceil((i-l)/.166);for(let v=0;v<c;v++){const u=l+(v+.5)*(i-l)/c;ut(t("roof"),ke(u,d-.2,6.39),ke(u,1.95,6.54),.083,.071,10)}}ut(t("painted"),ke(19.63,1.046,.59),ke(19.63,1.046,6.28),.044);for(const l of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,l,l+.029),ut(r,ke(19.63,1.046,l),ke(19.63,1.046,l+.029),.05,.05,10);for(let l=0;l<30;l++){const i=-1.93+l*.031,d=2.02+.14*Math.sin(l*Math.PI/30);o("stucco",8.84,9.16,i,i+.031,1.97,d),o("painted",8.8,9.2,i,i+.031,d-.01,d+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),ut(r,ke(9.58,-1.88,1.05),ke(9.58,-1.88,3.58),.057,.034,10),ut(r,ke(9.58,-1.88,1.05),ke(9.58,-1.88,1.37),.14,.07,10),n(9.58,-1.88,3.57,.29);for(let l=0;l<=30;l++){const i=-.905+l*.0314;o("steel",10.046,10.152,i,i+.006,.577,.581)}for(let l=0;l<3;l++)for(let i=0;i<2;i++)o("ironBlack",10.11+l*.06,10.14+l*.06,-1.26+.11*i,-1.17+.11*i,.578,.581);function p(l,i,d,c,v,u){const h=(g,b)=>Dt(ke(g,b,co(g)+u)),x=[h(i,c),h(i,v),h(d,v),h(d,c)];t(l).quad(x[0],x[1],x[2],x[3]);const w=u<=.005?u+.001:u-.0049;for(let g=0;g<4;g++){const b=x[g],M=x[(g+1)%4];t(l).quad([b[0],b[1]-w,b[2]],[M[0],M[1]-w,M[2]],M,b)}}p("ironBlack",8.51,8.89,-.514,-.124,.003),p("pot",8.52,8.88,-.503,-.137,.005);for(let l=0;l<19;l++)p("terracotta",8.535+.018*l,8.539+.018*l,-.49,-.15,.006);p("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[l,i,d,c]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const v=i-c/2,u=i+c/2,h=l-d/2,x=l+d/2;if(p("ironBlack",h,x,v,u,.003),p(l<15?"coping":"ironGreen",h+.012,x-.012,v+.012,u-.012,.005),l>15){for(let w=v+.025;w<u-.018;w+=.016)p("ironBlack",h+.018,x-.018,w,w+.005,.0065);if(l<29)for(let w=h+.025;w<x-.018;w+=.022)p("ironBlack",w,w+.004,v+.018,u-.018,.0075);for(const w of[-.019,.019])p("ironBlack",l-.01,l+.01,i+w-.015,i+w+.015,.009)}else p("ironBlack",l-.013,l+.013,i-.011,i+.011,.007)}}const en=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function Vi(e,o){const t=new Bt;t.name="W1";const a=new Map;function s(u){return a.has(u)||a.set(u,new Le),a.get(u)}const r=(u,h,x)=>{const[w,g]=u===ys?ba(h):Rt(u,h);return[w,x,g]},n=(u,h,x,w,g,b,M)=>{if(u==="coping"){Qt(s(u),[r(h,w,M),r(h,g,M),r(x,g,M),r(x,w,M)],M-b);return}const[P,D]=Rt((h+x)/2,(w+g)/2);b>0&&s(u).quad(r(h,w,b),r(x,w,b),r(x,g,b),r(h,g,b)),s(u).obox(P,D,H0.ax,H0.az,x-h,g-w,b,M)};function f(u,h,x,w=!0){const g=new je(h.build(),x);g.name=u,g.receiveShadow=!0,g.castShadow=w,t.add(g)}const p=new Le;for(let u=1;u<ho.length;u++){const[h,x]=ho[u-1],[w,g]=ho[u],b=u===4?1.12:1.03;p.quad(r(h,-b,x),r(h,b,x),r(w,b,g),r(w,-b,g));for(const M of[-1,1]){if(M<0&&h===10.1)continue;const P=b*M,D=[r(h,P,0),r(w,P,0),r(w,P,g),r(h,P,x)];M<0&&D.reverse(),s("stucco").quad(D[0],D[1],D[2],D[3])}}const l=s("stucco");p.quad(r(10.1,-1.5,.57),r(10.1,-1.03,.57),r(11.5,-1.03,.57),r(11.5,-1.5,.57)),l.quad(r(11.5,-1.5,0),r(10.1,-1.5,0),r(10.1,-1.5,.57),r(11.5,-1.5,.57));function i(u,h,x,w){l.quad(r(u,h,0),r(u,x,0),r(u,x,w),r(u,h,w))}i(2,-1.03,1.03,.85),i(11.5,-1.12,-1.5,.57),i(11.5,1.03,1.12,.57),f("W1-paving",p,o,!1),n("stucco",6.4,10.09,1,1.1,0,.98),n("lawn",6.4,9.99,1.1,2.22,0,.938),n("painted",9.99,10.09,1.1,2.22,0,.98),n("stucco",6.4,9.12,-2.38,-1.01,0,1.05),n("stucco",9.12,10.1,-1.11,-1.01,0,1.055),n("stucco",10,10.1,-2.38,-1.11,0,1.055),n("lawn",9.12,10,-2.38,-1.11,0,1.018),n("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),n("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),n("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),n("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),n("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const u of[-1,1]){const h=u<0?-1.08:.99,x=h+.09,w=s("painted"),g=co(2)+.023,b=co(6.4)+.023;w.quad(r(2,h,g),r(2,x,g),r(6.4,x,b),r(6.4,h,b));for(const[M,P,D]of[[2,6.4,x],[6.4,2,h]])w.quad(r(M,D,0),r(P,D,0),r(P,D,co(P)+.023),r(M,D,co(M)+.023));w.quad(r(2,h,0),r(2,x,0),r(2,x,g),r(2,h,g)),w.quad(r(6.4,x,0),r(6.4,h,0),r(6.4,h,b),r(6.4,x,b))}n("ironBlack",10.045,10.155,-.91,.045,.565,.578),n("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),n("stucco",11.5,13.5,-2.11,-1.89,0,2.3),n("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const d=(u,h,x,w)=>({left:Rt(u,h),right:Rt(u,x),base:0,top:w});Xa(s("painted"),[d(11.5,-.99,-.91,.707),d(24.95,-.99,-.91,.707),d(25.78,-.878,-.758,.8)]),Xa(s("soil"),[d(11.5,-1.9,-.94,.69),d(24.95,-1.9,-.94,.69),d(25.78,-1.9,-.82,.69),d(29.65,-1.9,-.82,.69)]),n("painted",11.49,11.6,-1.89,-.99,0,.707),n("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),n("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),n("coping",11.49,11.75,.96,3.31,2.49,2.535),n("coping",11.75,13.652,.96,1.29,2.49,2.535),n("coping",14.848,15.42,.96,1.29,2.49,2.535);function c(u,h,x,w){const{s:g,face:b,width:M,sill:P,head:D}=en[u],z=g-M/2,y=g+M/2,C=u===0?1.26:1.91;u===0?na(s("stucco"),H0,b,C,[[h,0],[x,0],[x,w],[g+G0,w],[g+G0,D],[y,D],[y,P],[z,P],[z,D],[g-G0,D],[g-G0,w],[h,w]]):na(s("stucco"),H0,b,C,[[h,0],[x,0],[x,w],[h,w]],[[[z,P],[y,P],[y,D],[z,D]]]),n("timberDark",z,y,b+.12,b+.18,P,D),u&&n("painted",h,x,b-.05,b,0,.81)}c(0,11.52,15.42,2.49),c(1,15.42,19.72,6.26),c(2,19.72,25.65,6.26),n("stucco",11.52,11.72,1.26,3.28,0,2.49);const v=new je(new Ut(.48,1.05,T0.soil,20),e.soilMound);v.name="W1-Musa-bed",v.position.set(T0.x,T0.soil/2,T0.z),v.receiveShadow=!0,t.add(v),Ui(t,n,s,en),t.userData.dispose=()=>{t.removeFromParent(),t.traverse(u=>{var h;u instanceof je&&(u.geometry.dispose(),(u.name.startsWith("banana-")||u.name==="W1-sign")&&((h=u.material.map)==null||h.dispose(),u.material.dispose()))})};for(const[u,h]of a)f("W1-"+u,h,e[u]);return t}const N0=.051;function $i(e){const o=new Bt;o.name="Eva-steps",o.position.set($t.ox,0,$t.oz),o.rotation.y=Math.atan2(-$t.az,$t.ax);const t=new Le,a=new Le,[s,r]=$e.across;$e.risers.forEach((p,l)=>{const i=$e.risers[l+1]??$e.end,d=.5*(l+1)/$e.risers.length,c=d-N0;t.box(p,0,s,i,c,r),a.box(p,c,s,p+N0,d,r),a.quad([p+N0,c,s],[p+N0,d,s],[i,d,s],[i,c,s]),a.quad([i,c,r],[i,d,r],[p+N0,d,r],[p+N0,c,r]),a.quad([i,c,s],[i,d,s],[i,d,r],[i,c,r])});function n(p,l,i){const d=(h,x)=>t.vertex([h,x,p],[0,0,i],h,x),c=d(0,0),v=d(l,0),u=d(l,.5*l/$e.end);t.tri(c,i>0?v:u,i>0?u:v)}n(-.64,$e.end,-1),n(s,$e.risers[0],1);for(const[p,l]of[[-1.05,-.64],[r,1.05]])t.quad([$e.end,0,p],[$e.end,0,l],[$e.end,.5,l],[$e.end,.5,p]);const f=Ue({key:"eva-stone",surface:`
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
}`});for(const p of[new je(t.build(),e.painted),new je(a.build(),f)])p.name=p.material===f?"Eva-stone":"Eva-risers",p.castShadow=p.receiveShadow=!0,o.add(p);return o}const gs=Os.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),Bi="elena-south-lawn-west-wall",U0=(e,o)=>gt(e,[o[0]-e[0],o[1]-e[1]]),is=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function P0(e){return(o,t,a,s,r,n,f)=>{const[p,l]=$(e,(t+a)/2,(s+r)/2);o.obox(p,l,e.ax,e.az,Math.abs(a-t),Math.abs(r-s),n,f)}}function Us(e,o,t,a){for(let s=1;s<o.length;s++){const r=o[s-1],n=o[s];P0(U0(r,n))(e,-.012,is(r,n)+.012,-t/2,t/2,0,a)}}function Vs(e,o,t,a,s=!1,r=!1){const n=t/2,f=Math.min(.02,n*.68),p=o.map(([c,v])=>new yt(c,v)),l=[],i=(c,v,u=0)=>{const h=[],x=(w,g,b,M)=>h.push(e.vertex([c.x-v.y*w,g>0?g+u:0,c.y+v.x*w],[-v.y*b,M,v.x*b],w,g));x(-n,0,-1,0);for(const w of[-1,1])for(let g=0;g<=5;g++){const b=(w<0?g:5-g)*Math.PI/10;x(w*(n-f+f*Math.cos(b)),a-f+f*Math.sin(b),w*Math.cos(b),Math.sin(b))}x(n,0,1,0),l.push(h)},d=p.length;p.forEach((c,v)=>{const u=c.clone().sub(p[(v+d-1)%d]).normalize(),h=p[(v+1)%d].clone().sub(c).normalize();if(!s&&(v===0||v===d-1)){if(i(c,v===0?h:u,r&&v===0?Fe:0),r&&v===0){const M=Be(bt,c.x,c.y)[0],P=h.x*bt.ax+h.y*bt.az;i(c.clone().addScaledVector(h,(Gt-M)/P),h,Fe)}return}const x=Math.atan2(u.cross(h),u.dot(h));if(Math.abs(x)<.001){i(c,h);return}const w=n+.006,g=c.clone().addScaledVector(u,-w*Math.tan(Math.abs(x)/2)),b=g.clone().addScaledVector(new yt(-u.y,u.x),Math.sign(x)*w);for(let M=0;M<=10;M++){const P=x*M/10,D=g.clone().rotateAround(b,P),z=r&&v===1?Fe*Be(bt,D.x,D.y)[0]/Gt:0;i(D,new yt(Math.cos(u.angle()+P),Math.sin(u.angle()+P)),z)}}),s&&l.push(l[0]);for(let c=1;c<l.length;c++){const v=l[c-1],u=l[c];for(let h=1;h<v.length;h++)e.tri(v[h-1],v[h],u[h]),e.tri(v[h-1],u[h],u[h-1])}if(!s)for(const c of[l[0].slice().reverse(),l[l.length-1]]){const v=c.map(x=>e.pos.slice(x*3,x*3+3)),u=new B().subVectors(new B(...v[1]),new B(...v[0])).cross(new B().subVectors(new B(...v[v.length-1]),new B(...v[0]))).normalize(),h=v.map(x=>e.vertex(x,[u.x,u.y,u.z],0,x[1]));for(let x=2;x<h.length;x++)e.tri(h[0],h[x-1],h[x])}}function Hi(e,o,t,a,s){const r=new Le;for(const X of gs)r.horizontal(X,.098);const n=new je(r.build(),o.lawn);n.name="elena-junction-lawns",n.receiveShadow=!0,t.add(n);const f=new Le;for(const X of Os.borders){const Ge=X.id==="cervantes-elena-lawn-1-curb",_e=Ge?[gs[0][3],...X.points]:X.points;Vs(f,_e,.106,.145,!1,Ge)}const p=Os.regions.find(X=>X.id==="cervantes-lawn-door-path");e.terra.horizontal(p.ring,.006);for(const X of _o.planters)Vs(f,X.ring,X.wall,X.height,!0);Vs(f,[[5.02,.85],[0,.85],[-1.045,.85],[-1.045,1.17]].map(([X,Ge])=>$(bt,X,Ge)),.14,.235,!1,!0);const i=new je(f.build(),o.lawnLime);i.name="elena-lawn-lime",i.receiveShadow=i.castShadow=!0,t.add(i);const d=(X,Ge,_e,ft,We)=>{const et=P0(X),lt=Ge-_e/2,It=Ge+_e/2,nt=Math.sign(We);for(let Oe=0;Oe<10;Oe++){const Ze=lt+_e*Oe/10;et(e.timberDark,Ze,Ze+_e/10-.004,We,We+nt*.033,.07,ft)}for(const Oe of[lt-.09,It])et(e.painted,Oe,Oe+.09,We,We+nt*.085,0,ft+.12);et(e.painted,lt-.1,It+.1,We,We+nt*.12,ft,ft+.12),et(e.terra,lt-.04,It+.04,We,We+nt*.2,0,.1),et(e.ironB,It-.17,It-.08,We+nt*.03,We+nt*.094,1,1.046)};for(const X of Ys.walls.filter(Ge=>Ge.id.startsWith("elena-south-")))for(let Ge=1;Ge<X.points.length;Ge++){const _e=X.points[Ge-1],ft=X.points[Ge],We=U0(_e,ft),et=is(_e,ft),lt=X.thickness/2,It=P0(We);It(e.painted,0,et,-lt,lt,0,X.height),It(e.painted,-.025,et+.025,-lt-.03,lt+.03,X.height,X.height+.065);for(const nt of X.doors){const[Oe]=Be(We,nt.at[0],nt.at[1]);Oe>0&&Oe<et&&d(We,Oe,nt.width,nt.height,-lt)}for(const nt of k0.climbers.filter(Oe=>Oe.wall===X.id&&Oe.segment===Ge-1)){const Oe=nt.side==="west"?1:-1;s.push({p:$(We,nt.from,Oe*lt),q:$(We,nt.to,Oe*lt),n:[Oe*We.cx,Oe*We.cz],top:nt.height+.24,base:nt.height*.46})}if(X.id===Bi&&Ge===1){const nt=k0.sign;nt.plaques.forEach((Oe,Ze)=>{const[q,N]=$(We,nt.from+nt.plaqueWidth/2+Ze*(nt.plaqueWidth+nt.gap),-lt);a.push({x:q,z:N,y:nt.y,nx:-We.cx,nz:-We.cz,text:Oe,w:nt.plaqueWidth})})}}for(const X of k0.facade){const Ge=P0(U0(X.face[0],X.face[1]));for(const _e of X.boxes)Ge(e.painted,_e.along[0],_e.along[1],-_e.out[1],-_e.out[0],_e.y[0],_e.y[1])}const[c,v]=$(Xt,k0.lamp.s,k0.lamp.o);for(const[X,Ge,_e]of[[.14,0,.24],[.063,.24,2.11],[.22,2.11,2.16],[.28,2.45,2.49],[.2,2.49,2.55],[.08,2.55,2.61]])e.ironB.obox(c,v,Xt.ax,Xt.az,X,X,Ge,_e);e.lantern.obox(c,v,Xt.ax,Xt.az,.17,.17,2.16,2.45);for(const X of[-.09,.09])for(const Ge of[-.09,.09]){const[_e,ft]=$(Xt,k0.lamp.s+X,k0.lamp.o+Ge);e.ironB.obox(_e,ft,Xt.ax,Xt.az,.015,.015,2.16,2.46)}const{wall:u,pergola:h,steps:x}=n0,[w,g]=u.points,b=U0(w,g);Us(e.painted,u.points,u.thickness,u.height),Us(e.painted,u.points,u.thickness+.05,.14),d(b,u.door.along,u.door.width,u.door.height,u.thickness/2);const[M,P]=h.points,D=U0(M,P),z=is(M,P),y=P0(D),C=h.depth/2,I=h.width/2;for(const X of[0,z])y(e.ironG,X-I/2,X+I/2,-.05,.05,0,h.height),y(e.ironG,X-I,X+I,-.08,.08,0,.18),y(e.painted,X-I,X+I,-C,C,h.height-.1,h.height+.04);const H=new B0;H.moveTo(-.1,0),H.quadraticCurveTo(z/2,.36,z+.1,0),H.lineTo(z+.1,.13),H.quadraticCurveTo(z/2,.49,-.1,.13),H.closePath();const Q=new ro(H,{depth:.094,bevelEnabled:!1,curveSegments:24});Q.rotateY(-Math.atan2(D.az,D.ax));for(const X of[-C,0,C-.094]){const Ge=new je(Q,o.painted),[_e,ft]=$(D,0,X);Ge.position.set(_e,h.height,ft),Ge.castShadow=Ge.receiveShadow=!0,t.add(Ge)}for(let X=0;X<=12;X++){const Ge=X/12,_e=h.height+.105+.18*(1-(2*Ge-1)**2);y(e.timberDark,Ge*z-.022,Ge*z+.022,-C-.06,C+.06,_e,_e+.05)}const V=no.planter,j=la;Us(e.painted,[...j,j[0]],V.wall,V.height),e.coir.horizontal(j,V.height-.025);const pe=P0(No);pe(e.painted,0,x.risers[0],-.41,.41,-.04,.005),x.risers.forEach((X,Ge)=>{const _e=x.risers[Ge+1]??x.end,ft=m0*(Ge+1)/x.count;pe(e.painted,X,_e,-.41,.41,0,ft),pe(e.terra,X+.065,_e,-.39,.39,ft,ft+.004)});const ne=P0($t),le=v0.gatewayAlong,E=v0.opening/2,W=.51+v0.height;for(const X of[-1,1]){ne(e.painted,le-.15,le+.15,X*E,X*(E+v0.pierWidth),0,W);for(let Ge=0;Ge<=9;Ge++){const _e=le-.95+Ge*.09;ne(e.ironG,_e-.01,_e+.01,X*.816,X*.842,.54,W-.08)}for(const Ge of[.54,.73,1.52,W-.3,W-.1])ne(e.ironG,le-.97,le-.12,X*.807,X*.85,Ge,Ge+.03)}ne(e.painted,le-.15,le+.15,-E-v0.pierWidth,E+v0.pierWidth,W,W+v0.headHeight),ne(e.painted,le-.2,le+.2,-E-.33,E+.33,W+v0.headHeight,W+v0.headHeight+.07);const Y=no.gateway,[de,Me]=Y.points,Se=U0(de,Me),Ie=P0(Se),Ve=U0(no.lane.from,no.lane.to),it=-Be(Ve,...de)[1]/(Se.ax*Ve.cx+Se.az*Ve.cz),[ct,Xe]=Y.opening.map(X=>it+X),Ke=Y.pier;Ie(e.painted,0,ct,-.125,.125,0,Y.height),Ie(e.painted,Xe,is(de,Me),-.125,.125,0,Y.height);for(const X of[ct-Ke.width,Xe])Ie(e.painted,X,X+Ke.width,-.37/2,Ke.depth/2,0,Ke.height);Ie(e.painted,ct,Xe,-.125,.125,Y.height,Ke.height),Ie(e.painted,ct-.46,Xe+.46,-.23,.23,Ke.height,Ke.height+.1);for(let X=0;X<14;X++)Ie(e.ironB,Xe-.042,Xe,.11+X*.106,.126+X*.106,.05,1.95);for(const X of[.05,.88,1.92])Ie(e.ironB,Xe-.046,Xe,.11,1.51,X,X+.04)}const la=[...no.planter.ring,...n0.cap.ring.slice(1,-1).reverse()];function Oi(e){const o=ze+.3,t=ze+Lo+.12,a=Z0/2+.04;for(const{side:s,bays:r}of wo){const n=(f,p,l,i,d,c,v)=>{const[u,h]=$(ye,(p+l)/2,s*(i+d)/2);f.obox(u,h,ye.ax,ye.az,l-p,d-i,c,v),c>0&&f.horizontal(St(ye,p,l,s*i,s*d),c,!1)};for(const f of r)n(e.stucco,f-a-.005,f+a+.005,o-.005,t+.005,x0-.005,5.8),n(e.stucco,f-a-.005,f+a+.005,t-.06,t+.005,0,x0);n(e.stucco,.003,1.02,o-.005,ze+1.005,x0-.005,5.76),n(e.painted,-.32,.035,ze-.115,o+.018,0,.74),n(e.painted,-.33,.048,ze-.126,o+.028,.74,.776)}}function Yi(e){const{from:o,to:t}=a0.lane,a=gt(o,[t[0]-o[0],t[1]-o[1]]),s=(u,h,x,w,g,b,M)=>{const[P,D]=$(a,(h+x)/2,(w+g)/2);u.obox(P,D,a.ax,a.az,x-h,g-w,b,M)};s(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),s(e.painted,19.43,19.71,-2.19,-.915,1.89,1.96);const{sill:r,height:n,width:f}=a0.gardenWindow,p=-1.5-f/2,l=-1.5+f/2,i=r+n;s(e.timberDark,19.675,19.715,p,l,r,i);for(let u=0;u<24;u++){const h=r+u*n/24;s(e.timberDark,19.713,19.73,p+.025,l-.025,h,h+n/24-.007)}s(e.painted,19.66,19.84,p-.045,l+.045,r-.075,r-.021),s(e.terra,19.66,19.855,p-.053,l+.053,r-.021,r+.005);for(let u=0;u<=6;u++){const h=p+.02+u*(f-.04)/6;s(e.ironG,19.782,19.802,h-.009,h+.009,r,i)}for(const u of[r+.05,i-.055]){s(e.ironG,19.798,19.822,p,l,u,u+.023);for(const h of[p+.02,l-.02])s(e.ironG,19.672,19.8,h-.012,h+.012,u,u+.023)}s(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),s(e.painted,10.625,10.885,2.37,2.58,2.01,2.075);const d=29.04,c=(u,h,x,w,g,b,M)=>s(u,d+h,d+x,w,g,b,M);c(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),c(e.painted,-.565,.565,1.925,2.04,.34,1.82),c(e.painted,-.63,.63,1.57,2.02,.055,.37),c(e.terra,-.657,.657,1.546,2.02,.37,.405),c(e.terra,-.475,.475,1.805,1.95,1.365,1.404),c(e.timberDark,-.44,.44,1.896,1.95,1.4,2.425);for(const u of[-.22,.22]){for(const h of[u-.194,u+.194])c(e.timberDark,h-.022,h+.022,1.853,1.904,1.403,2.43);for(const h of[1.403,1.889,2.377])c(e.timberDark,u-.175,u+.175,1.852,1.905,h,h+.052);for(let h=0;h<22;h++){const x=1.456+.039*h+(h>=11?.052:0);c(e.timberDark,u-.174,u+.174,1.864,1.899,x,x+.031)}}c(e.painted,-.6,.6,1.79,2.41,2.485,2.585);for(const u of[.46,1.14,1.98,2.39]){c(e.ironG,-.557,.557,1.606,1.629,u,u+.018);for(const h of[-.548,.548])c(e.ironG,h-.01,h+.01,1.615,1.932,u,u+.018)}const v=(u,h,x)=>{const[w,g]=$(a,d+u,h);return[w,x,g]};for(let u=0;u<11;u++){const h=(u-5)*.109,x=u%2===1,w=(b,M)=>{const P=x?20:1,D=(z,y)=>{const C=Math.PI*(4*z/P+y/2+.25);return v(h+.013*Math.cos(C),1.608+.013*Math.sin(C),b+(M-b)*z/P)};for(let z=0;z<P;z++)for(let y=0;y<4;y++)e.ironG.quad(D(z,y),D(z+1,y),D(z+1,y+1),D(z,y+1))};if(!x){w(.4,2.409);continue}w(.4,1.526),w(1.654,2.409);const g=(b,M,P)=>{const D=Math.PI*b/8;return v(h+(.045+M)*Math.cos(D),P,1.59+(.069+M)*Math.sin(D))};for(let b=0;b<16;b++){for(const M of[1.598,1.618]){const P=M===1.618?b:b+1,D=2*b+1-P;e.ironG.quad(g(P,.008,M),g(D,.008,M),g(D,-.008,M),g(P,-.008,M))}for(const M of[-.008,.008]){const P=M<0?b:b+1,D=2*b+1-P;e.ironG.quad(g(P,M,1.618),g(D,M,1.618),g(D,M,1.598),g(P,M,1.598))}}}s(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}class Ot{constructor(o,t,a=!0){ee(this,"mats",[]);ee(this,"cols",[]);this.geo=o,this.mat=t,this.cast=a}add(o,t){this.mats.push(o.clone()),this.cols.push(t.clone())}build(o){if(!this.mats.length)return null;const t=new wn(this.geo,this.mat,this.mats.length);for(let a=0;a<this.mats.length;a++)t.setMatrixAt(a,this.mats[a]),t.setColorAt(a,this.cols[a]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=o,t.computeBoundingSphere(),t}}function es(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],t=[],a=[],s=[];for(const[f,p]of o)t.push(f,p,-Math.abs(f)*.35),a.push(f/e+.5,p),s.push(0,0,1);const r=[];for(let f=1;f<o.length-1;f++)r.push(0,f,f+1);const n=new c0;return n.setAttribute("position",new pt(t,3)),n.setAttribute("normal",new pt(s,3)),n.setAttribute("uv",new pt(a,2)),n.setIndex(r),n.computeVertexNormals(),n}function $s(e=.16,o=.5){const t=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],a=[],s=[];for(const[f,p]of t)a.push(f,p,-Math.abs(f)*o-p*p*.12),s.push(f/e+.5,p);const r=[];for(let f=1;f<t.length-1;f++)r.push(0,f,f+1);const n=new c0;return n.setAttribute("position",new pt(a,3)),n.setAttribute("uv",new pt(s,2)),n.setIndex(r),n.computeVertexNormals(),n}function Bs(e=3){const o=[],t=[],a=[];for(let r=0;r<e;r++){const n=r/e*Math.PI*2,f=o.length/3,p=[[0,0,0]];for(let l=0;l<=6;l++){const i=(l/6-.5)*1.6,d=1-Math.abs(i)*.3,c=n+i*.55;p.push([Math.cos(c)*d,Math.sin(c)*d,.25+Math.abs(i)*.1])}for(const l of p)o.push(l[0],l[2],l[1]),t.push(.5+l[0]*.5,.5+l[1]*.5);for(let l=1;l<p.length-1;l++)a.push(f,f+l,f+l+1)}const s=new c0;return s.setAttribute("position",new pt(o,3)),s.setAttribute("uv",new pt(t,2)),s.setIndex(a),s.computeVertexNormals(),s}function Xi(e=22,o=.75){const t=[],a=[],s=[],n=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),a.push(.45,0,.55,0,.55,.3,.45,.3),s.push(n,n+1,n+2,n,n+2,n+3);for(let p=0;p<e;p++){const l=(p/(e-1)-.5)*Math.PI*1.25,i=Math.sin(l),d=Math.cos(l),c=.028,v=t.length/3,u=x=>-x*x*.18*(.6+Math.abs(l)),h=4;for(let x=0;x<=h;x++){const w=x/h,g=w*o,b=c*(1-w*.6),M=i*g,P=.55+d*g,D=u(w)+Math.abs(i)*.05*w;t.push(M-d*b,P+i*b,D,M+d*b,P-i*b,D-.01),a.push(0,w,1,w)}for(let x=0;x<h;x++){const w=v+x*2;s.push(w,w+1,w+3,w,w+3,w+2)}}const f=new c0;return f.setAttribute("position",new pt(t,3)),f.setAttribute("uv",new pt(a,2)),f.setIndex(s),f.computeVertexNormals(),f}function Ki(e=2.6,o=34){const t=[],a=[],s=[],r=l=>new B(0,e*(.42*Math.sin(l*Math.PI*.62)-.3*l*l),-l*e),n=l=>r(Math.min(1,l+.01)).sub(r(Math.max(0,l-.01))).normalize();{const i=t.length/3;for(let d=0;d<=14;d++){const c=d/14,v=r(c),u=.035*(1-c*.8);t.push(v.x-u,v.y+.01,v.z,v.x+u,v.y+.01,v.z),a.push(.45,c,.55,c)}for(let d=0;d<14;d++){const c=i+d*2;s.push(c,c+1,c+3,c,c+3,c+2)}}const f=new B(0,1,0);for(let l=0;l<o;l++){const i=.1+l/o*.88,d=r(i),c=n(i);for(const v of[-1,1]){const u=(.7*Math.sin(Math.min(1,i*1.05+.08)*Math.PI)+.14)*(.9+.2*((l*7+(v>0?3:0))%5)/5),h=new B(v*.78,.3-i*.35,0).addScaledVector(c,.5).normalize(),x=t.length/3,w=3;for(let g=0;g<=w;g++){const b=g/w,M=d.clone().addScaledVector(h,u*b).addScaledVector(f,-.22*u*b*b),P=.042*(1-b*.75);t.push(M.x-c.x*P,M.y-c.y*P,M.z-c.z*P,M.x+c.x*P,M.y+c.y*P+.004,M.z+c.z*P),a.push(0,b,1,b)}for(let g=0;g<w;g++){const b=x+g*2;s.push(b,b+1,b+3,b,b+3,b+2)}}}const p=new c0;return p.setAttribute("position",new pt(t,3)),p.setAttribute("uv",new pt(a,2)),p.setIndex(s),p.computeVertexNormals(),p}const tn=new o0,on=new fs,sn=new z1,an=new B,nn=new B;function tt(e,o,t,a,s,r,n,f,p){sn.set(s,r,n,"YXZ"),on.setFromEuler(sn),an.set(o,t,a),nn.set(f,f,f),tn.compose(an,on,nn),e.add(tn,p)}function Pt(e,o=0){return o===1?new Pe(G(e,.04,.075),G(e,.12,.2),G(e,.03,.055)):o===2?new Pe(G(e,.09,.15),G(e,.18,.27),G(e,.045,.08)):new Pe(G(e,.05,.11),G(e,.15,.27),G(e,.03,.065))}function _0(e){return new Pe(G(e,.55,.78),G(e,.015,.05),G(e,.2,.36))}function Zi(e,o,t,a,s=[]){const r=new Bt;r.name="foliage";const n=Qe(20261212),f=new Ot(es(),e.leaves),p=new Ot(es(.55),e.leaves),l=new Ot(es(.7),e.leaves),i=new Ot(Bs(3),e.bracts),d=new Ot(Bs(5),e.bracts,!1),c=new Ot(Xi(),e.fronds),v=new Ot(Ki(),e.fronds),u=new Ot($s(.16),e.fronds),h=new Ot($s(.05,.2),e.leaves,!1),x=[],w=[],g=new Ot(Bs(3),e.bracts,!1),b=new Ot(es(.5),e.bark,!1),M=new Ot($s(.035,.15),e.leaves,!0),P=Qe(4242),D=new Le,z=[],y=[],C=[],I=[],H=[],Q=[],V=Math.max(.3,t),j=(S,m,k,A,_,T,R,L,U=z)=>{const F=Math.hypot(A-S,_-m,T-k),se=new Ut(L,R,F,7,1,!0);se.translate(0,F/2,0);const ue=new B(A-S,_-m,T-k).normalize();se.applyQuaternion(new fs().setFromUnitVectors(new B(0,1,0),ue)),se.translate(S,m,k),U.push(se)},pe=(S,m,k,A,_)=>{const T=new ls(A,A>.3?2:1),R=T.getAttribute("position");for(let L=0;L<R.count;L++){const U=new B().fromBufferAttribute(R,L),F=1+.055*Math.sin(18*U.x+13*U.y+22*U.z+S);R.setXYZ(L,U.x*F,U.y*F*_,U.z*F)}T.translate(S,m,k),x.push(T)},ne=(S,m,k,A,_,T,R=f,L=.09,U,F=n)=>{pe(S,m,k,A*.94,.85);const se=Math.round(_*V);for(let ue=0;ue<se;ue++){const ae=F()*2-1,J=F()*Math.PI*2,oe=A*(.79+.14*Math.cbrt(F())),xe=Math.sqrt(1-ae*ae)*Math.cos(J),ce=Math.sqrt(1-ae*ae)*Math.sin(J),me=S+xe*oe,De=m+ae*oe*.85,qe=k+ce*oe;if(!(De<.02))if(U&&F()<U.frac)tt(U.sc,me,De,qe,F()*6,F()*6,F()*6,U.size*G(F,.7,1.3),U.col());else{const He=Math.atan2(xe,ce);tt(R,me,De,qe,Math.acos(Math.max(-1,Math.min(1,ae)))+G(F,-.5,.5),He+G(F,-.6,.6),G(F,-.6,.6),L*G(F,.75,1.25),Pt(F,T))}}};for(const S of s){const m=S.hall?us([f.mats,f.cols,x]):void 0;ne(S.x,S.y,S.z,S.r,Math.round(S.n*1.6),1,f,.092,S.flower==="red"?{col:()=>new Pe(.72,G(n,.01,.05),.03),frac:.14,sc:d,size:.032}:void 0),m==null||m()}const le=Qe(2520),E=(S,m,k,A,_,T,R,L)=>{const U=ge+(A+k)/2,[F,se]=$(ye,S,m),ue=ge+k+.04;j(F,ge+(S===8.25?.43:.28),se,F,ue,se,.029,.019);for(const me of[-1,1]){const[De,qe]=$(ye,S+_*me*.45,m+T*me*.4);j(F,ue,se,De,U,qe,.017,.007)}const ae=new ls(1,4),J=ae.getAttribute("position"),oe=me=>Math.sign(me)*Math.pow(Math.abs(me),S===8.25?.72:.51);for(let me=0;me<J.count;me++){const De=J.getX(me),qe=J.getY(me),He=J.getZ(me),ot=1+.068*Math.sin(De*7+qe*6+He*5+S*m),[Je,ht]=$(ye,S+oe(De)*_*ot,m+R*qe+oe(He)*T*ot*(.94+.1*qe));J.setXYZ(me,Je,U+(oe(qe)*ot+R*He*2)*(A-k)/2,ht)}ae.computeVertexNormals(),x.push(ae);const xe=new B,ce=new B;for(let me=0;me<L*V;me++){const De=Math.floor(le()*J.count/3)*3;xe.fromBufferAttribute(J,De).lerp(ce.fromBufferAttribute(J,De+1),le()),xe.lerp(ce.fromBufferAttribute(J,De+2),le()**2);const qe=Math.atan2(xe.x-F,xe.z-se)+G(le,-.85,.85),He=Math.PI/2-(xe.y-U)*1.8+G(le,-.7,.7),ot=Ks.smoothstep((xe.y-U)/(A-k),.11,.46),Je=Pt(le,1).multiplyScalar(G(le,.55,1.22)+(xe.y-U)*.45);Je.multiply(new Pe(.71+1.85*ot,.77+1.21*ot,.78+.24*ot)),tt(f,xe.x,xe.y,xe.z,He,qe,le()*6.28,G(le,.06,.13),Je)}};E(8.25,-1,.49,1.41,.38,.39,-.035,1300),E(8.25,1,.47,1.22,.39,.44,.049,1300),E(9.55,-.91,.34,.94,.39,.28,-.02,800),E(10.08,.92,.35,1.39,.53,.34,.02,1250),E(11.15,-.93,.35,.88,.42,.26,.015,750),E(11.55,.94,.35,1.46,.54,.32,-.03,1250);const W=Qe(2202),[Y,de]=$(ye,9.66,-.94),Me=ge+1.99,[Se,Ie]=$(ye,9.636,-.93);j(Se,ge+.28,Ie,Y,Me,de,.055,.034);const Ve=new bn(1,1,1,9),it=Ve.getAttribute("position");for(let S=0;S<it.count;S++){const m=Math.floor(S/2)/9;it.setXYZ(S,it.getX(S)*.03*(1-m**2),.31*m-1.26*m*m,.43*(1-(1-m)**3))}Ve.computeVertexNormals();const ct=new Ot(Ve,e.fronds),Xe=Qe(2519);for(let S=0;S<86;S++)tt(ct,Y,Me,de,G(Xe,-.09,.14),S*2.4,G(Xe,-.08,.08),G(Xe,.55,1.06),Pt(Xe,2).multiplyScalar(G(Xe,.72,1.85)));for(let S=0;S<290;S++)W();for(const S of[-1,1]){const[m,k]=$(ye,S<0?11.15:11.55,S*.94),A=ge+2.44;j(m,ge+.25,k,m,A,k,.046,.025);for(let _=0;_<8;_++){const[T,R]=$(ye,G(W,10,12.8),S*G(W,.23,1)),L=G(W,3.24,3.61);j(m,A,k,T,L,R,.021,.006),ne(T,L,R,G(W,.24,.43),240,2,f,.12,{col:()=>_0(W),frac:.027,sc:i,size:.054},W)}}const Ke=Qe(2521);for(const S of[-1,1]){const[m,k]=$(ye,S<0?11.15:11.55,S*.94),[A,_]=$(ye,10.28,S*.51),T=ge+2.75;j(m,ge+2.44,k,A,T,_,.018,.009);for(let R=0;R<7;R++){const L=.22+.13*R,U=[m+(A-m)*L,T-.31*(1-L),k+(_-k)*L],[F,se]=$(ye,G(Ke,9.66,10.6),S*G(Ke,.12,.74)),ue=G(Ke,2.77,3.17);j(...U,F,ue,se,.008,.002);for(let ae=0;ae<56*V;ae++){const J=G(Ke,.18,1);tt(f,U[0]+J*(F-U[0]),U[1]+J*(ue-U[1]),U[2]+J*(se-U[2]),G(Ke,.3,2.95),ae*2.4,Ke()*6.28,G(Ke,.068,.145),Pt(Ke,2).multiplyScalar(G(Ke,.7,1.65)))}}}for(const S of[-1,1]){const m=zt.a0+(S<0?1.7:1.1),[k,A]=$(ye,m,S*(zt.path+.14)),_=ge+.49;j(k,ge,A,k,_,A,.032,.019);for(let T=0;T<5;T++){const[R,L]=$(ye,m+G(W,-.35,.35),S*G(W,.5,1.02)),U=_+G(W,.08,S<0?.86:.49);j(k,_,A,R,U,L,.014,.005),ne(R,U,L,G(W,.18,.32),118,2,f,.115,void 0,W)}}const X=Qe(3164);for(let S=0;S<7;S++){const m=1.45+S*.64,k=-145.1-.5036*m-1.32,A=52.7-.864*m+.77,_=G(X,.39,.7);j(k,0,A,k,_,A,.095,.073);for(let T=0;T<19;T++)tt(c,k,_,A,-G(X,.2,1.32),2.4*T+S,0,G(X,.51,.86),Pt(X,2))}for(const S of[-1,1])for(const m of[1.3,2.2,4.7,5.6,6.5,7.4]){const[k,A]=$(Mt,m,S*.97);for(const _ of[-.23,0,.23])for(let T=0;T<32;T++)tt(u,k+_*Mt.ax,.313,A+_*Mt.az,-G(X,.18,1.35),2.4*T,0,G(X,.25,.49),Pt(X,2).multiplyScalar(T%4?1:2.4))}const Ge=qa.trees[0],[_e,ft]=Ge.point;j(_e,0,ft,_e,1.55,ft,.068,.044),ne(_e,1.65,ft,.65,820,1,f,.08),H.push({x:_e,z:ft,r:.14});const We=(S=!1)=>us([...[f,p,l,i,d,c,v,u,h,g,b,M].flatMap(m=>[m.mats,m.cols]),...S?[]:[H,Q],x,w,z,C,I,D.idx]),et=o.beds;for(let S=0;S<et.length;S++){const m=et[S];if(m.width<.3)continue;const[k,A]=Be(Xt,m.x,m.z),_=k>.7&&k<2.2&&A<0&&A>-1.55,[T,R]=Be(ye,m.x,m.z),U=m.lane==="elena-north"&&Math.abs(T+2.86)<.12&&Math.abs(R)<2.42?We(!0):m.lane==="cervantes"&&(_||Zs(m.x,m.z))?We():void 0,F=et[S-1];F&&F.lane===m.lane&&Math.hypot(F.x-m.x,F.z-m.z)<.9;const se=Math.floor(m.s/6.5)+(m.nx>0?100:0),ue=Qe(se*7919+m.lane.length*31)(),ae=m.width;{const J=Math.min(.42,ae*.55),oe=[new Pe(.85,.8,.72),new Pe(.75,.22,.42),new Pe(.45,.3,.75),new Pe(.9,.55,.08)][Math.floor(Qe(se*31+7)()*4)];ae>.8&&S%3===1&&ne(m.x,.45,m.z,Math.min(.5,ae*.4),180,0,f,.08),ne(m.x,.18,m.z,J,150,0,f,.07,{col:()=>oe.clone().multiplyScalar(G(n,.8,1.1)),frac:.16,sc:d,size:.026})}{const J=m.lane==="garden"?ge:0,oe=-m.nz,xe=m.nx;if(S%2===0&&ae>.35){const me=new ns(1,12,6,0,Math.PI*2,0,Math.PI/2);me.scale(Math.min(.6,ae*.6),.2+.06*P(),.45),me.rotateY(Math.atan2(m.nx,m.nz)),me.translate(m.x,J+.08,m.z),w.push(me);const De=Qe(S*977+se)();if(De<.5){const qe=Math.min(.62,ae*.5)*G(P,.85,1.15);ne(m.x,J+.14+qe*.75,m.z,qe,560,0,f,.095,P()<.35?{col:()=>new Pe(.9,.86,.8),frac:.06,sc:d,size:.02}:void 0,P)}else if(De<.72){const qe=De>.56,He=Math.round(120*V);for(let ot=0;ot<He;ot++){const Je=P()*Math.PI*2,ht=Math.sqrt(P())*Math.min(.32,ae*.4),Et=m.x+Math.cos(Je)*ht,Ht=m.z+Math.sin(Je)*ht,s0=G(P,.5,.9)*(1-ht*.8),M0=new Pe(G(P,.12,.2),G(P,.2,.28),G(P,.12,.18));tt(M,Et,J+.1,Ht,G(P,-.35,.35)+(ht>.2?.2:0),P()*6.3,G(P,-.3,.3),s0,M0),qe&&P()<.45&&tt(d,Et+G(P,-.03,.03),J+.1+s0*.95,Ht+G(P,-.03,.03),P()*6,P()*6,P()*6,.022,new Pe(G(P,.32,.42),G(P,.2,.26),G(P,.62,.78)))}}else{for(let He=0;He<16;He++){const ot=He/16*Math.PI*2+P()*.3,Je=He<5?G(P,.15,.4):G(P,.6,1.15),ht=new Pe(G(P,.17,.22),G(P,.26,.32),G(P,.22,.27));tt(u,m.x,J+.16,m.z,-Je,ot,0,G(P,.75,1),ht)}H.push({x:m.x,z:m.z,r:.3})}}const ce=Math.round(G(P,2,6)*V);for(let me=0;me<ce;me++){const De=ae/2+.16+Math.pow(P(),2)*.4,qe=G(P,-.35,.35),He=m.x-m.nx*De+oe*qe,ot=m.z-m.nz*De+xe*qe;P()<.7?tt(g,He,J+.004,ot,-Math.PI/2+G(P,-.2,.2),P()*6.3,0,G(P,.025,.04),_0(P)):tt(b,He,J+.006,ot,-Math.PI/2+G(P,-.25,.25),P()*6.3,0,G(P,.05,.08),new Pe(G(P,.45,.6),G(P,.3,.4),G(P,.12,.18)))}}if(ue<.2){const J=.75+.35*Qe(se*13)(),oe=new qo(.62,J,Math.min(ae,.95)*.9);oe.lookAt(new B(m.nx,0,m.nz)),oe.translate(m.x,J/2,m.z),x.push(oe);const xe=340;for(let ce=0;ce<xe*V;ce++){const me=n(),De=G(n,-.3,.3),qe=Math.min(ae,.95)*.45,He=me<.35?G(n,-qe,qe):(me<.7?-1:1)*(qe-.002),ot=m.x-m.nz*De+m.nx*He,Je=m.z+m.nx*De+m.nz*He,ht=me<.35?J-.002:G(n,.05,J);tt(p,ot,ht,Je,G(n,-1.5,1.5),n()*6.3,G(n,-1,1),.065*G(n,.8,1.2),Pt(n,1))}}else if(ue<.62){if(S%2===0){const J=Math.min(.55,ae*.55),oe=ue<.52;ne(m.x,J*.95,m.z,J,160,0,f,.07,oe?{col:()=>new Pe(G(n,.3,.4),G(n,.45,.55),G(n,.75,.9)),frac:.22,sc:d,size:.018}:{col:()=>new Pe(.75,G(n,.02,.06),.04),frac:.08,sc:d,size:.025})}}else if(ue<.8){if(S%2===0){const J=Math.round(16*V);for(let oe=0;oe<J;oe++){const xe=n()*Math.PI*2,ce=G(n,.3,1.1);tt(l,m.x+G(n,-.2,.2),G(n,.05,.3),m.z+G(n,-.2,.2),-ce,xe,0,G(n,.22,.38),Pt(n,0))}}}else if(ue<.88&&S%6===0&&ae>.6){for(let J=0;J<3;J++){const oe=J/3*Math.PI*2+n(),xe=G(n,.38,.5);ne(m.x+Math.cos(oe)*.22,xe*.95+G(n,0,.25),m.z+Math.sin(oe)*.22,xe,200,0,f,.075,{col:()=>new Pe(.9,.86,.78),frac:.05,sc:d,size:.02})}H.push({x:m.x,z:m.z,r:.35})}else ne(m.x,.18,m.z,.3,90,0,f,.07);U==null||U()}const lt=Qe(2538);for(let S=0;S<22;S++){const m=2.45-S*.228,[k,A]=$(ye,-2.49+.01*m,m),_=G(lt,.275,.33);j(k,0,A,k,_,A,.022,.012,y),ne(k,_,A,.166,91,1,p,.061,void 0,lt);const[T,R]=$(ye,-3.18+.01*m,m);j(T,0,R,T,.145,R,.014,.007,y),ne(T,G(lt,.135,.235),R,.17,48,1,f,.081,void 0,lt)}const[It,nt]=$(ye,-2.96,.36);for(let S=0;S<5;S++){const[m,k]=$(ye,G(lt,-3.09,-2.82),.12+S*.114),A=G(lt,.62,.87);j(It,0,nt,m,A,k,.017,.006,y),ne(m,A,k,G(lt,.139,.21),91,2,f,.079,void 0,lt)}{((A,_,T,R,L)=>{for(let U=0;U<L*V;U++){const F=P()*_,ue=(P()<.5?-1:1)*(T-.03-Math.pow(P(),3)*.4),ae=A.ox+A.ax*F+A.cx*ue,J=A.oz+A.az*F+A.cz*ue;P()<.62?tt(g,ae,R+.006,J,-Math.PI/2+G(P,-.45,.45),P()*6.3,G(P,-.3,.3),G(P,.04,.065),_0(P).multiplyScalar(G(P,.85,1.25))):tt(b,ae,R+.012,J,-Math.PI/2+G(P,-.6,.6),P()*6.3,G(P,-.6,.6),G(P,.07,.11),new Pe(G(P,.42,.58),G(P,.28,.38),G(P,.1,.16)))}})(wt,Tt,at,Fe,64);const m=Qe(60613);((A,_,T,R,L,U)=>{for(let F=0;F<U;F++){const se=G(m,_,T),ae=(F%2===0?-1:1)*(R-G(m,.28,.8)),J=Math.round(G(m,7,15));for(let oe=0;oe<J;oe++){const xe=Math.pow(m(),.7)*G(m,.16,.32),ce=m()*Math.PI*2,me=se+Math.cos(ce)*xe*1.6,De=Math.max(-R+.22,Math.min(R-.22,ae+Math.sin(ce)*xe)),qe=A.ox+A.ax*me+A.cx*De,He=A.oz+A.az*me+A.cz*De;if(m()<.72)tt(g,qe,L+.006+oe*4e-4,He,-Math.PI/2+G(m,-.3,.3),m()*6.3,G(m,-.25,.25),G(m,.075,.11),_0(m).multiplyScalar(G(m,1,1.3)));else{const Je=m()<.5?new Pe(G(m,.5,.62),G(m,.33,.42),G(m,.1,.15)):new Pe(G(m,.32,.42),G(m,.2,.26),G(m,.08,.12));tt(b,qe,L+.02,He,-Math.PI/2+G(m,-.7,.7),m()*6.3,G(m,-.9,.9),G(m,.11,.16),Je)}}}})(wt,1,Tt-.3,at,Fe,3)}for(const S of o.climbers){const m=S.q[0]-S.p[0],k=S.q[1]-S.p[1],A=Math.hypot(m,k);if(A<1)continue;const _=m/A,T=k/A,[R,L]=f0(...S.p),U=R>29&&R<29.6&&L<-1.7&&L>-2.1,F=R>8&&R<26.1&&Math.abs(L)<2.3||U?We():void 0,[se,ue]=Be(ye,...S.p),ae=Math.hypot(se+3.384,ue-2.459)<.05&&Math.abs(A-17.1)<.05&&Math.abs(S.top-1.95)<.01,J=Math.max(1,Math.floor(A/3.2));for(let oe=0;oe<J;oe++){if(n()>.8&&S.base===void 0)continue;const xe=(oe+.5)*(A/J)+(S.base===void 0?G(n,-.6,.6):0),ce=S.base===void 0?G(n,1.4,2.6):A,me=S.p[0]+_*(S.stemAt??xe)+S.n[0]*.12,De=S.p[1]+T*(S.stemAt??xe)+S.n[1]*.12;if(a(me,De,.05))continue;const qe=ae&&oe===0?We():void 0,He=0;j(me-S.n[0]*.06,He,De-S.n[1]*.06,me-S.n[0]*.04,S.top*.7,De-S.n[1]*.04,.045,.028);for(let Je=0;Je<2;Je++){const ht=G(n,-.5,.5);n(),j(me-S.n[0]*.04,S.top*.45,De-S.n[1]*.04,me+_*ht-S.n[0]*.03,S.top-G(n,.3,.6),De+T*ht-S.n[1]*.03,.018,.01)}const ot=Math.round(ce*62*V);for(let Je=0;Je<ot;Je++){const ht=G(n,-.5,.5)*ce,Et=Math.pow(n(),.7),Ht=S.top+.2-Et*(S.base===void 0?Math.min(2.4,S.top*.85):S.top-S.base)*(.55+.45*Math.cos(ht*1.4));if(Ht<.25)continue;const s0=.08+G(n,0,.3)*(1-Et*.6)+(Ht>S.top-.25?G(n,-.35,.05):0),M0=G(n,.14,.26),Uo=n(),xo=Math.round(G(n,14,26)),bo=_0(n);Uo<.25&&bo.setRGB(G(n,.42,.55),G(n,.01,.03),G(n,.08,.14));for(let yo=0;yo<xo+14;yo++){const Pa=G(n,-1,1)*M0,Jn=G(n,-1,.6)*M0,Da=G(n,-.4,1)*M0,Ps=S.p[0]+_*(xe+ht+Pa)+S.n[0]*(s0+Da),Vo=Ht+Jn,Ds=S.p[1]+T*(xe+ht+Pa)+S.n[1]*(s0+Da);if(!(Vo<.15)&&!(a(Ps,Ds,-.05)&&Vo<2))if(yo<xo){const e1=bo.clone().multiplyScalar(G(n,.8,1.15));tt(i,Ps,Vo,Ds,n()*6,n()*6,n()*6,G(n,.045,.07),e1)}else tt(f,Ps,Vo,Ds,n()*6,n()*6,n()*6,G(n,.08,.12),Pt(n,1))}}for(const Je of[1.2,2,2.8]){if(S.base!==void 0||Je>S.top-.15||Je<He+.3)continue;const ht=S.p[0]+_*xe+S.n[0]*.035,Et=S.p[1]+T*xe+S.n[1]*.035;D.obox(ht,Et,_,T,ce+.4,.008,Je-.004,Je+.004)}qe==null||qe(),Q.push({x:me,z:De,kind:"cicada"})}if(ae){const oe=Qe(2203),xe=(me,De)=>[S.p[0]+_*me+S.n[0]*.084,De,S.p[1]+T*me+S.n[1]*.084],ce=(me,De,qe=!1)=>{for(let He=1;He<me.length;He++){const ot=xe(...me[He-1]),Je=xe(...me[He]),ht=De*.79;if(j(...ot,...Je,De,ht,y),De=ht,Je[1]<.9)continue;const Et=Math.round(59*V);for(let Ht=0;Ht<Et;Ht++){const s0=G(oe,.25,1),[M0,Uo,xo]=ot.map((bo,yo)=>bo+s0*(Je[yo]-bo));qe&&Ht%5===0&&tt(i,M0,Uo,xo,oe()*6,oe()*6,oe()*6,.062,_0(oe)),tt(f,M0,Uo,xo,G(oe,.2,2.9),oe()*6.28,oe()*6.28,G(oe,.07,.155),Pt(oe,1))}}};ce([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),ce([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),ce([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),ce([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),ce([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),ce([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),ce([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),ce([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019)}F==null||F()}const Oe=(S,m,k,A,_)=>{if(a(S,m,.3))return;const T=Qe(Math.round(S*1009+m*1709)),R=Qe(Math.round(m*1777+S*379)),L=new B(S+G(T,-.14,.14),k*.49,m+G(T,-.14,.14));j(S,0,m,L.x,L.y,L.z,.16,.11);const U=_?6:5;for(let F=0;F<=U;F++){const se=F*2*Math.PI/U+G(T,-.25,.25),ue=F===U?0:A*G(T,.36,.52),ae=new B(S+Math.cos(se)*ue,k*(F===U?.87:G(T,.65,.78)),m+Math.sin(se)*ue);j(L.x,L.y,L.z,ae.x,ae.y,ae.z,.084,.043);for(let J=0;J<6;J++){const oe=se+J*2.4,xe=A*G(T,.11,.27),ce=ae.clone().add(new B(xe*Math.cos(oe),A*G(T,-.025,.21),xe*Math.sin(oe)));j(ae.x,ae.y,ae.z,ce.x,ce.y,ce.z,.034,.012);const me=A*G(T,.14,.21);pe(ce.x,ce.y,ce.z,me*.82,.84);for(let De=0;De<18;De++){const qe=De*2.4+oe,He=(De+.5)/9-1,ot=Math.sqrt(1-He*He),Je=new B(Math.cos(qe)*ot,He*.84,Math.sin(qe)*ot).multiplyScalar(me),ht=ce.clone().addScaledVector(Je,.53),Et=ce.clone().add(Je);j(ce.x,ce.y,ce.z,Et.x,Et.y,Et.z,.011,.004);for(let Ht=0;Ht<Math.ceil(6+6*V);Ht++){const s0=Et.clone().lerp(ht,R()*.42);tt(f,s0.x,s0.y,s0.z,G(R,.55,2.25),Math.PI/2-qe+G(R,-1.35,1.35),G(R,-.75,.75),G(R,.1,.18),Pt(R,J%3===0?2:0))}}}}H.push({x:S,z:m,r:.3}),Q.push({x:S,z:m,kind:"cicada"})},Ze=(S,m,k)=>{const A=S+G(n,-.4,.4),_=m+G(n,-.4,.4);j(S,0,m,A,k,_,.26,.2,C),j(A,k-.6,_,A,k+.15,_,.3,.34,C);const T=26;for(let R=0;R<T;R++){const L=R%3===0,U=L?G(n,.35,.75):G(n,-.45,.1),F=R*2.399+n()*.25;tt(v,A,k+(L?.12:0),_,U,F,G(n,-.15,.15),(L?.75:1)*G(n,.9,1.15),Pt(n,2))}H.push({x:S,z:m,r:.35})},q=(S,m,k)=>{j(S,0,m,S,k*.3,m,.12,.1);const A=new Ut(.06,.5,k-.7,10,6),_=A.getAttribute("position");for(let R=0;R<_.count;R++){const L=_.getY(R)/(k-.7)+.5,U=Math.sin(Math.min(1,(1-L)*1.25)*Math.PI*.5)*.5+.04,F=Math.atan2(_.getZ(R),_.getX(R)),se=U*(.9+.15*Math.sin(F*5+L*9));_.setXYZ(R,Math.cos(F)*se,_.getY(R),Math.sin(F)*se)}A.computeVertexNormals(),A.translate(S,.7+(k-.7)/2,m),x.push(A);const T=Math.round(1700*V);for(let R=0;R<T;R++){const L=n(),U=.6+L*(k-.6),F=.55*Math.sin(Math.min(1,(1-L)*1.25)*Math.PI*.5)*(.85+.25*n())+.05,se=n()*Math.PI*2;tt(p,S+Math.cos(se)*F,U,m+Math.sin(se)*F,G(n,-1.2,0),se+Math.PI/2,G(n,-.5,.5),G(n,.13,.18),Pt(n,1))}},[N,K]=$(ye,-2.93,-.24);if(!a(N,K,.3)){const S=Qe(22031),m=k=>{const A=new wa(k.map(([ue,ae,J])=>{const[oe,xe]=$(ye,ue,ae);return new B(oe,J,xe)})),_=A.getLength(),T=k.length*3,R=10,L=new xa(A,T,1,R),U=L.getAttribute("position"),F=L.getAttribute("normal"),se=new B;for(let ue=0;ue<=T;ue++){const ae=ue/T;A.getPointAt(ae,se);const J=A.getUtoTmapping(ae,ae*_)*(k.length-1),oe=Math.min(k.length-2,Math.floor(J)),xe=Ks.lerp(k[oe][3],k[oe+1][3],J-oe);for(let ce=0;ce<=R;ce++){const me=ue*(R+1)+ce,De=xe*(1+.075*Math.sin(6*Math.PI*ce/R+3*ae));U.setXYZ(me,se.x+De*F.getX(me),se.y+De*F.getY(me),se.z+De*F.getZ(me))}}y.push(L)};m([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),m([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);for(const k of[-1,1]){const[A,_]=$(ye,-2.86,k<0?-.88:.36);for(let T=0;T<5;T++){const[R,L]=$(ye,G(S,-3.05,-2.32),k*(.32+T*.29)),U=G(S,2.74,3.23);j(A,k<0?2.24:2.56,_,R,U,L,.035,.009,y),ne(R,U,L,G(S,.23,.42),164,2,f,.135,void 0,S)}}}Oe(-149.3,37,4.6,2.6,!0),Oe(-147.2,42.8,4.2,2.4,!0),Oe(-168.46,11.7,6,3.4,!1),Oe(-163,15.9,5.2,3,!1),Oe(-175.35,7,4.4,3,!0),Oe(-157.2,61.8,4,2.2,!0),Oe(-139,47,5,3,!1),Oe(-166.5,79.7,4.2,2.4,!0);const Z=We();Ze(-188.4,75.6,9),Z();for(const[S,m,k]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])Ze(S,m,k);for(const[S,m,k]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])q(S,m,k);const fe=(S,m,k)=>{for(let _=0;_<34;_++){const T=_/34,R=.15+T*1.15,L=new Pe(G(n,.1,.14),G(n,.2,.25),G(n,.15,.19));tt(u,S,.04,m,-R,_*2.399+n()*.2,0,k*(1.05-T*.45)*G(n,.9,1.1),L)}H.push({x:S,z:m,r:.35*k+.2})},te=(S,m,k=1)=>{for(let A=0;A<12;A++){const _=n()*6.3,T=G(n,.1,.6);j(S,0,m,S+Math.sin(_)*Math.sin(T)*.5*k,Math.cos(T)*.5*k,m+Math.cos(_)*Math.sin(T)*.5*k,.012*k,.01*k),tt(u,S+Math.sin(_)*Math.sin(T)*.5*k,Math.cos(T)*.5*k,m+Math.cos(_)*Math.sin(T)*.5*k,-T-.2,_,G(n,-.3,.3),G(n,.5,.75)*k,Pt(n,0))}for(let A=0;A<4;A++){const _=S+G(n,-.25,.25),T=G(n,.85,1.1)*k,R=m+G(n,-.25,.25);j(S,0,m,_,T,R,.009*k,.005*k),tt(d,_,T,R,0,n()*6,1.4,.06,new Pe(.8,.28,.03))}H.push({x:S,z:m,r:.4})};Ze(-169.9,11.6,5.4),Ze(-169.7,28.4,4.3),te(-178.87,26.5,2.4),te(-178.15,26.19,2.1),te(-172.2,28.4),fe(-178,28.1,.75),fe(-183.1,12.5,.9),fe(-169.4,12.2,.7);const O=(S,m,k,A,_,T,R=0)=>{const L=Math.hypot(k-S,A-m),U=(k-S)/L,F=(A-m)/L,se=new qo(L-R,_-.08,T-.1);se.rotateY(-Math.atan2(F,U)),se.translate((S+k-R*U)/2,(_-.08)/2,(m+A-R*F)/2),x.push(se);const ue=Math.round(L*T*260*V);for(let ae=0;ae<ue;ae++){const J=G(n,0,L-R),oe=n();let xe=G(n,-.5,.5)*T,ce=G(n,.05,_);oe<.4?ce=_+G(n,-.04,.02):xe=(oe<.7?-.5:.5)*T+G(n,-.03,.03),tt(p,S+U*J-F*xe,ce,m+F*J+U*xe,G(n,-1.5,1.5),n()*6.3,G(n,-1,1),.07*G(n,.8,1.2),Pt(n,1))}for(let ae=.3;ae<L-R;ae+=.6)H.push({x:S+U*ae,z:m+F*ae,r:T*.5+.05})};for(const[S,m,k]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){O(...$(bt,S,1.23),...$(bt,m,1.23),k,.59);for(let A=S+.28;A<m;A+=.47){const[_,T]=$(bt,A,1.11);ne(_,k-.1,T,.24,95,0,f,.072,{col:()=>new Pe(.36,.45,.84),frac:.24,sc:d,size:.043})}}for(const S of[-1,1]){const m=$(Mt,-.3,S*1.6),k=$(Mt,-3.7,S*1.6);O(...m,...k,S>0?1.1:.74,.68)}O(Re.x0+.6,Re.z1-.55,Re.x1-2.2,Re.z1-.55,.85,.7),O(Re.x0+.5,Re.z0+.8,Re.x0+.5,Re.z1-2.6,.95,.7),O(Re.x0+1.2,Re.z0+.5,Re.x1-3,Re.z0+.5,.8,.6);{const S=Math.round(9e3*V);for(let m=0;m<S;m++){const k=G(n,Re.x0+.9,Re.x1-.3),A=G(n,Re.z0+.9,Re.z1-1);if(ta(k,A))continue;const _=new Pe(G(n,.05,.1),G(n,.12,.2),G(n,.025,.045));tt(h,k,0,A,G(n,-.35,.35),n()*6.3,G(n,-.3,.3),G(n,.06,.11),_)}}for(const S of qa.trees.slice(1)){const[m,k]=S.point;j(m,0,k,m,S.trunk+.54,k,.065,.04),ne(m,S.trunk+S.crownHeight/2,k,S.crown/2,960,1,f,.076),H.push({x:m,z:k,r:.15})}for(const S of k0.cypresses)q(S.at[0],S.at[1],S.height);for(const S of _o.planters){const m=(S.o[0]+S.o[1])/2;O(...$(Xt,S.s[0],m),...$(Xt,S.s[1],m),S.planting.height,.34);for(let k=S.s[0]+.2;k<S.s[1];k+=.37){const[A,_]=$(Xt,k,m);ne(A,G(X,1.14,1.38),_,.245,126,0,f,.068,{col:()=>new Pe(.85,.15,.025),frac:.12,sc:d,size:.044})}}for(const S of gs){const[m,k,A,_]=S;for(let T=0;T<3800*V;T++){const R=n(),L=n(),U=F=>(1-L)*(m[F]+(k[F]-m[F])*R)+L*(_[F]+(A[F]-_[F])*R);tt(h,U(0),.098,U(1),G(n,-.38,.38),n()*6.28,0,G(n,.035,.076),Pt(n,2))}}for(const S of[-1,1]){const[m,k]=$(dt,-1.55,S*1.34);for(let T=0;T<24;T++)tt(l,m,Fe+.08,k,-G(X,.14,.83),T*2.4,0,G(X,.65,1.42),Pt(X,0));const[A,_]=$(dt,jt-1.65,S*.83);D.obox(A,_,1,0,.013,.013,2.82,3.46),ne(A,2.78,_,.36,325,1,f,.075);for(let T=0;T<6;T++){const R=T*2.39;for(let L=0;L<11;L++)tt(f,A+Math.cos(R)*.22,2.73-L*.05,_+Math.sin(R)*.22,2.1,R+L,0,.135,Pt(X,0))}}Ze(-122.57,81.95,7.1),Oe(-138.07,82.45,4.3,2.2,!0),Oe(-142.07,86.45,5.7,3.4,!1),Oe(-139.07,98.45,5.5,2.6,!1);for(const[S,m]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])te(S,m,2.6);O(-138.64,90.42,-134.84,98.71,1.44,.8);for(let S=0;S<32;S++){const m=S/32,k=-138.39+m*3.68,A=90.36+m*8.22;ne(k,G(X,1.27,1.48),A,G(X,.21,.32),90,1,f,.085,{col:()=>new Pe(.71,.024,.04),frac:.085,sc:d,size:.057})}O(-134.96,98.59,-136.61,99.59,1.42,.66);for(let S=0;S<9;S++)ne(-134.95-S*.2,1.37,98.66+S*.12,.235,80,1,f,.08,{col:()=>new Pe(.71,.024,.04),frac:.09,sc:d,size:.055});O(-135.95,83.3,-125,82.1,1.15,.65),O(-124.9,82.1,-118.3,83.5,1.14,.69),O(-118.2,86.22,-117.1,93.57,1.04,.85),O(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[S,m]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])te(S,m,2.38);Oe(-112.4,84.9,5.7,3.3,!1),Ze(-111.8,89.3,8.7),q(-115.2,86.8,5.4);const re=Qe(23612202);for(const S of[-1,1]){const m=(R,L,U)=>{const[F,se]=$(ye,zt.a0+R,S*L);return[F,ge+U,se]},k=m(.58,1.18,0),A=m(.26,1.09,1.19),_=m(.205,.99,2.28);j(...k,...A,.031,.019),j(...A,..._,.019,.013);const T=S>0?6:3;for(let R=0;R<T;R++){const L=.24+.77*R/(T-1),U=S>0&&(R===2||R===4||R===5),F=m(.095,L+.08,2.47+re()*.055),se=m(-.21,L,U?2.74+re()*.26:2.45+re()*.12);j(..._,...F,.01,.007),j(...F,...se,.007,.004);const ue=m(-.25,L-.08,se[1]-ge-.16);j(...se,...ue,.004,.002);for(const[ae,J]of[[F,se],[se,ue]])for(let oe=0;oe<29*V;oe++){const xe=re(),ce=ae[0]+xe*(J[0]-ae[0]),me=ae[1]+xe*(J[1]-ae[1]),De=ae[2]+xe*(J[2]-ae[2]);tt(f,ce,me,De,re()*3,oe*2.4,re()*6,G(re,.064,.125),Pt(re,1).multiplyScalar(G(re,.78,1.68))),U&&oe%4===0&&tt(i,ce,me,De,re()*6,re()*6,re()*6,.078,_0(re))}}}const ie=Qe(2361),ve=(S,m,k=.065)=>{const[A,_]=$(ye,zt.a1-k,S);return[A,ge+m,_]},be=ve(-.74,.65),Ce=ve(-.49,1.06);j(...ve(-1.09,0,.2),...be,.026,.018),j(...be,...Ce,.018,.012);for(const S of[-.96,-.69,-.38,-.16,.31,.72,.94]){const m=ve(S*.78-.13,G(ie,1.43,1.89)),k=ve(S,G(ie,1.94,2.24),.1);j(...Ce,...m,.008,.005),j(...m,...k,.005,.002);for(let A=0;A<42*V;A++){const _=ie(),T=m[0]+_*(k[0]-m[0]),R=m[1]+_*(k[1]-m[1]),L=m[2]+_*(k[2]-m[2]);tt(f,T,R,L,ie()*3,A*2.4,ie()*6,G(ie,.055,.098),Pt(ie,1))}}const he=[f.build("leaves"),p.build("hedge-leaves"),l.build("big-leaves"),i.build("bougainvillea"),d.build("flowers"),c.build("fan-palms"),v.build("feather-palms"),u.build("blades"),h.build("lawn-tufts"),g.build("fallen-petals"),b.build("dry-leaves"),M.build("herbs"),ct.build("elena-straps")];if(D.vertexCount){const S=new je(D.build(),e.ironBlack);S.castShadow=!0,S.receiveShadow=!0,r.add(S)}for(const S of he)S&&r.add(S);const Ee=(S,m,k)=>{if(!S.length)return;const A=K0(S),_=new je(A,m);_.castShadow=!0,_.receiveShadow=!0,_.name=k,r.add(_)};return Ee(z,e.bark,"trunks"),y.length&&Ee(y,ia(new Pe(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),Ee(C,e.palmBark,"palm-trunks"),Ee(I,e.foliageCore,"hedge-cores"),Ee(x,e.foliageCore,"foliage-cores"),Ee(w,e.soilMound,"soil-mounds"),{group:r,obstacles:H,emitters:Q}}function K0(e){const o=[],t=[],a=[],s=[];for(const n of e){const f=(n.index,n),p=o.length/3,l=f.getAttribute("position"),i=f.getAttribute("normal"),d=f.getAttribute("uv");for(let c=0;c<l.count;c++)o.push(l.getX(c),l.getY(c),l.getZ(c)),i?t.push(i.getX(c),i.getY(c),i.getZ(c)):t.push(0,1,0),d?a.push(d.getX(c),d.getY(c)):a.push(0,0);if(f.index)for(let c=0;c<f.index.count;c++)s.push(f.index.getX(c)+p);else for(let c=0;c<l.count;c++)s.push(p+c);n.dispose()}const r=new c0;return r.setAttribute("position",new pt(o,3)),r.setAttribute("normal",new pt(t,3)),r.setAttribute("uv",new pt(a,2)),r.setIndex(o.length/3>65535?new mn(s,1):new gn(s,1)),r.computeBoundingSphere(),r}let Kt=[],Go=[];function q0(e,o,t,a,s=28){const r=new yn(e.map(([n,f])=>new yt(n,f)),s);return r.translate(o,t,a),r}function fa(e,o,t=0){for(const a of t0)if(I0(a,e,o).d<=a.hw+t)return!0;for(const a of At)if(Wt(a,e,o,t))return!0;return e>Re.x0-t&&e<Re.x1+t&&o>Re.z0-t&&o<Re.z1+t}function Qi(){const e=[];for(const t of t0)for(const a of Jr(t,t.front))e.push([_t(a)]);e.push([_t(St(ye,-2.6,Lt+.01,-ze-.3,ze+.3))]);for(const{side:t,bays:a}of wo)for(const s of a)e.push([_t(St(ye,s-Z0/2-.04,s+Z0/2+.04,t*(ze+.25),t*(ze+Lo+.12)))]);e.push([_t(St(ye,mt.a0,mt.a1,-mt.hw,mt.hw))]),e.push([_t(St(ye,zt.a0-.01,zt.a1+.3,-1.7-.32,zt.hw+.32))]),e.push([_t(St(wt,-1,Tt+1.05,-at-.3,at+.3))]),e.push([_t([[Re.x0,Re.z0],[Re.x1,Re.z0],[Re.x1,Re.z1],[Re.x0,Re.z1]])]);for(const t of gs)e.push([_t(t)]);e.push([_t(An)]),e.push([_t(St(No,-.4,4.55,-.6,.6))]),e.push([_t(St(dt,-1.2,jt+1.3,-1.65,1.65))]);const o=[];for(let t=0;t<20;t++)o.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return e.push([_t(o)]),e}function _t(e){const o=e.map(s=>[s[0],s[1]]),t=o[0],a=o[o.length-1];return(t[0]!==a[0]||t[1]!==a[1])&&o.push([t[0],t[1]]),o}function rn(e,o,t){for(const a of e){if(!g0(o,t,a[0]))continue;let s=!1;for(let r=1;r<a.length;r++)g0(o,t,a[r])&&(s=!0);if(!s)return!0}return!1}function Q0(e){return(o,t,a,s,r,n,f)=>{const p=(t+a)/2,l=(s+r)/2,i=e.p[0]+e.d[0]*p+e.n[0]*l,d=e.p[1]+e.d[1]*p+e.n[1]*l;o.obox(i,d,e.d[0],e.d[1],Math.abs(a-t),Math.abs(r-s),n,f)}}function Ji(e,o,t,a,s,r){const n=(v,u)=>[o.p[0]+o.d[0]*v+o.n[0]*u,o.p[1]+o.d[1]*v+o.n[1]*u],f=n(t,.02),p=n(a,.02),l=n(a,r),i=n(t,r),d=s-r*.38;e.awning.quad([f[0],s,f[1]],[i[0],d,i[1]],[l[0],d,l[1]],[p[0],s,p[1]]),e.awning.quad([i[0],d,i[1]],[i[0],d-.2,i[1]],[l[0],d-.2,l[1]],[l[0],d,l[1]]);const c=Q0(o);for(const v of[t+.05,a-.05])c(e.ironB,v-.01,v+.01,0,r,d-.02,d)}function ec(e,o,t,a,s){const r=Q0(o),n=s/2;b0(e,r,t,.85,a+.1,a+2.15),r(e.timberDark,t-n,t+n,0,.95,a-.12,a);for(const u of[t-n+.1,t,t+n-.1])r(e.timberDark,u-.05,u+.05,0,.85,a-.3,a-.12);r(e.timber,t-n,t+n,.88,.95,a+.95,a+1);for(let u=t-n+.04;u<=t+n-.03;u+=.12)r(e.ironB,u-.009,u+.009,.9,.92,a,a+.95);for(const u of[-1,1]){r(e.timber,t+u*n-.035,t+u*n+.035,0,.95,a+.95,a+1);for(let h=.08;h<.9;h+=.12)r(e.ironB,t+u*n-.009,t+u*n+.009,h-.009,h+.009,a,a+.95)}const f=(u,h)=>[o.p[0]+o.d[0]*u+o.n[0]*h,o.p[1]+o.d[1]*u+o.n[1]*h],p=a+2.55,l=f(t-n-.15,0),i=f(t+n+.15,0),d=f(t+n+.15,1.15),c=f(t-n-.15,1.15),v=Math.hypot(1.15,.42);e.roof.quadUV([c[0],p-.42,c[1]],[d[0],p-.42,d[1]],[i[0],p,i[1]],[l[0],p,l[1]],[0,0],[s+.3,0],[s+.3,v],[0,v]),e.soffit.quad([l[0],p-.05,l[1]],[i[0],p-.05,i[1]],[d[0],p-.46,d[1]],[c[0],p-.46,c[1]]),r(e.terra,t-n-.15,t+n+.15,1.08,1.15,p-.5,p-.42);for(const u of[-1,1])r(e.timberDark,t+u*(n+.05)-.05,t+u*(n+.05)+.05,0,1.05,p-.5,p-.42),r(e.timberDark,t+u*(n+.05)-.04,t+u*(n+.05)+.04,0,.08,p-1.1,p-.42)}function Hs(e,o,t,a,s=e.pane){const r=a-.51,[n,f]=$(o,t,0);for(const p of[-.077,.077])for(const l of[-.077,.077])Ae(e.ironB,o,t+p-.006,t+p+.006,l-.006,l+.006,r,r+.245);if(o===ye){Kt.push(q0([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],n,r+.202,f));for(const[d,c]of[[.252,.132],[.28,.084],[.345,.019]])Kt.push(new io(c,.004,6,24).rotateX(Math.PI/2).translate(n,r+d,f));const p=St(o,t-.074,t+.074,-.074,.074);for(let d=0;d<p.length;d++){const[c,v]=p[d],[u,h]=p[(d+1)%p.length];s.quad([c,r,v],[u,r,h],[u,r+.244,h],[c,r+.244,v])}e.ironB.horizontal(St(o,t-.083,t+.083,-.083,.083),r+.244,!1);let l=St(o,t-.09,t+.09,-.09,.09),i=r-.012;for(const[d,c]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const v=St(o,t-d,t+d,-d,d);for(let u=0;u<4;++u){const h=(u+1)%4;e.ironB.quad([l[u][0],i,l[u][1]],[l[h][0],i,l[h][1]],[v[h][0],r-c,v[h][1]],[v[u][0],r-c,v[u][1]])}l=v,i=r-c}e.ironB.horizontal(l,i,!1)}else Ae(e.pane,o,t-.074,t+.074,-.074,.074,r,r+.245);Ae(e.ironB,o,t-.09,t+.09,-.09,.09,r-.012,r+.01),Kt.push(q0([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],n,r+.245,f)),o===ye?Kt.push(q0([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],n,r-.07,f)):Kt.push(q0([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],n,r-.07,f))}function cn(e,o,t,a,s,r,n,f){const p=[o.d[0]*Math.cos(n)*f+o.n[0]*Math.sin(n),o.d[1]*Math.cos(n)*f+o.n[1]*Math.sin(n)],l=o.p[0]+o.d[0]*t+o.n[0]*.03,i=o.p[1]+o.d[1]*t+o.n[1]*.03,d=l+p[0]*(a/2),c=i+p[1]*(a/2),v=[p[0]*f,p[1]*f];e.timber.obox(d,c,v[0],v[1],a,.035,s,s+.06),e.timber.obox(d,c,v[0],v[1],a,.035,r-.06,r);for(const u of[-1,1])e.timber.obox(d+p[0]*u*(a/2-.025),c+p[1]*u*(a/2-.025),v[0],v[1],.05,.035,s,r);for(let u=s+.08;u<r-.08;u+=.055)e.timber.obox(d,c,v[0],v[1],a-.08,.026,u,u+.035)}function Vt(e,o,t,a,s,r,n,f=e.timber){o(f,t,t+.05,n,n+.035,s,r),o(f,a-.05,a,n,n+.035,s,r),o(f,t,a,n,n+.035,s,s+.06),o(f,t,a,n,n+.035,r-.06,r);for(let l=s+.08;l<r-.08;l+=.055)o(f,t+.04,a-.04,n+.005,n+.035-.004,l,l+.035)}function ua(e,o,t,a,s,r,n){const f=a/2+.06,p=.016;for(let l=t-f+.05;l<=t+f-.04;l+=.105)o(e.ironG,l-p/2,l+p/2,n-p,n,s-.02,r+.02);for(const l of[s+.05,(s+r)/2,r-.05])o(e.ironG,t-f,t+f,n-p*1.4,n+.004,l-.012,l+.012),o(e.ironG,t-f-.01,t-f+.01,.01,n,l-.01,l+.01),o(e.ironG,t+f-.01,t+f+.01,.01,n,l-.01,l+.01);for(let l=s+.2;l<r-.1;l+=.3)o(e.ironG,t-f-.008,t-f+.008,.02,n,l-.008,l+.008),o(e.ironG,t+f-.008,t+f+.008,.02,n,l-.008,l+.008);o(e.painted,t-f-.08,t+f+.08,0,n+.07,r+.03,r+.1),o(e.painted,t-f-.04,t+f+.04,0,n+.04,r+.1,r+.15),o(e.terra,t-f-.05,t+f+.05,0,n+.05,s-.1,s-.03)}let cs=[];function Xn(e,o,t,a){e({obox:(r,n,f,p,l,i,d)=>cs.push([r,n,d,a])},o-.01,o+.01,0,.002,t,t+.01)}function b0(e,o,t,a,s,r){const n=a/2;Xn(o,t,s-.11,n+.08);const f=.17;o(e.glass,t-n,t+n,-.02,.006,s,r),o(e.painted,t-n-.12,t-n,0,f,s-.02,r+.12),o(e.painted,t+n,t+n+.12,0,f,s-.02,r+.12),o(e.painted,t-n-.12,t+n+.12,0,f,r,r+.12),o(e.painted,t-n-.17,t+n+.17,0,f-.03,r+.12,r+.17),o(e.timberDark,t-.02,t+.02,0,.02,s,r),o(e.timberDark,t-n,t+n,0,.02,s+(r-s)*.62,s+(r-s)*.62+.04),o(e.terra,t-n-.14,t+n+.14,0,f+.07,s-.06,s),o(e.painted,t-n-.1,t+n+.1,0,f-.02,s-.11,s-.06)}function tc(e,o,t,a,s){const r=a/2,n=2.12,f=s()<.7?e.timber:e.timberDark;o(f,t-r,t+r,-.04,0,0,n);const p=a>1.15?2:1,l=a/p;for(let i=0;i<p;i++){const d=t-r+i*l;for(let c=0;c<3;c++){const v=.18+c*.64;o(f,d+.09,d+l-.09,0,.022,v,v+.52)}o(e.ironB,d+l*(i===0?.85:.15)-.015,d+l*(i===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,t-r-.09,t-r,-.04,.1,0,n+.09),o(e.timberDark,t+r,t+r+.09,-.04,.1,0,n+.09),o(e.timberDark,t-r-.09,t+r+.09,-.04,.1,n,n+.09),o(e.painted,t-r-.24,t-r-.09,0,.2,0,n+.24),o(e.painted,t+r+.09,t+r+.24,0,.2,0,n+.24),o(e.painted,t-r-.24,t+r+.24,0,.2,n+.09,n+.24),o(e.terra,t-r-.05,t+r+.05,0,.34,0,.11),o(e.ceramic,t+r+.32,t+r+.54,0,.015,1.55,1.72),o(e.coir,t-r+.08,t+r-.08,.36,.86,0,.018),o(e.timberDark,t-r+.06,t+r-.06,.34,.36,0,.02),o(e.painted,t-r-.4,t-r-.32,0,.025,1.18,1.28),o(e.painted,t-r-.385,t-r-.335,0,.012,1.28,2.2),s()<.55&&(o(e.ironG,t+r+.3,t+r+.58,0,.1,1,1.32),Xn(o,t+r+.44,1,.13),o(e.ironB,t+r+.34,t+r+.54,.1,.106,1.24,1.26))}function Kn(e,o,t,a){o(e.painted,t-.13,t+.13,0,.03,a-.08,a+.08);for(let s=-2;s<=2;s++)o(e.ironB,t-.1,t+.1,0,.035,a+s*.028-.006,a+s*.028+.006)}function ha(e,o,t,a){o(e.painted,t-.045,t+.045,.04,.13,.12,a-.15);for(let s=.6;s<a-.3;s+=1.2)o(e.ironB,t-.06,t+.06,0,.05,s,s+.03);o(e.painted,t-.05,t+.12,.04,.16,0,.14),o(e.painted,t-.11,t+.11,0,.2,a-.22,a-.12),o(e.painted,t+.16,t+.42,0,.09,.55,.88)}function oc(e,o,t){const a=Q0(o),s=o.len;if(s<2.4)return;const r=Math.max(1,Math.floor((s-.6)/2.7)),n=s/r,f=Pn.some(({facade:l})=>[o.p,o.q].every(([i,d])=>l.some(([c,v])=>Math.hypot(i-c,d-v)<.001))),p=o.H>4.5;for(let l=0;l<r;l++){const i=n*(l+.5),d=t(),c=d<.62&&t()<.55;!f&&d<.62?(b0(e,a,i,.8,1,2),c?(Vt(e,a,i-.41,i-.01,1.01,1.99,.03,e.shutterG),Vt(e,a,i+.01,i+.41,1.01,1.99,.03,e.shutterG)):(Vt(e,a,i-.98,i-.56,1.01,1.99,0,e.shutterG),Vt(e,a,i+.56,i+.98,1.01,1.99,0,e.shutterG))):!f&&d<.8&&(b0(e,a,i,.5,1.45,1.95),ua(e,a,i,.5,1.45,1.95,.1)),p&&t()<.85&&(b0(e,a,i,.8,3.55,4.75),t()<.5?(Vt(e,a,i-.98,i-.56,3.56,4.74,0,e.shutterG),Vt(e,a,i+.56,i+.98,3.56,4.74,0,e.shutterG)):(Vt(e,a,i-.41,i-.01,3.56,4.74,.03,e.timber),Vt(e,a,i+.01,i+.41,3.56,4.74,.03,e.timber))),t()<.3&&Kn(e,a,i+.9,.3)}s>3&&t()<.6&&ha(e,a,s-.25,o.H)}function sc(e,o,t,a,s){e.stucco.obox(o,t,1,0,.6,.48,a,a+s),e.painted.obox(o,t,1,0,.7,.58,a+s,a+s+.06);for(const r of[-1,1])e.painted.obox(o+r*.24,t,1,0,.1,.4,a+s+.06,a+s+.3);e.terra.obox(o,t,1,0,.8,.66,a+s+.3,a+s+.36),e.roof.obox(o,t,1,0,.74,.6,a+s+.36,a+s+.44)}function ac(e,o,t,a){b0(e,o,t,.85,a+.1,a+2.15),o(e.painted,t-.85,t+.85,0,.55,a-.1,a),o(e.ironB,t-.85,t+.85,.5,.54,a+.92,a+.96);for(let s=t-.82;s<=t+.83;s+=.11)o(e.ironB,s-.007,s+.007,.515,.53,a,a+.93);o(e.ironB,t-.86,t-.84,0,.54,a+.92,a+.96),o(e.ironB,t+.84,t+.86,0,.54,a+.92,a+.96)}function Zn(e,o,t,a,s,r){o(e.ironB,t-.015,t+.015,0,.26,a+.33,a+.36),o(e.ironB,t-.04,t+.04,0,.02,a+.2,a+.42),o(e.lantern,t-.07,t+.07,.17,.31,a,a+.28),o(e.ironB,t-.095,t+.095,.145,.335,a+.28,a+.33),o(e.ironB,t-.05,t+.05,.19,.29,a+.33,a+.38),o(e.ironB,t-.08,t+.08,.16,.32,a-.04,a);const n=r.p[0]+r.d[0]*t+r.n[0]*.24,f=r.p[1]+r.d[1]*t+r.n[1]*.24;s.push({x:n,y:a+.14,z:f,hanging:!1})}function nc(e,o,t,a){const s=Q0(o),r=o.len;if(r<1.4)return;const n=Math.max(1,Math.floor((r-.6)/2.5)),f=r/n,p=o.H>4.5;for(let l=0;l<n;l++){const i=f*(l+.5),d=t();if(d<.42?(b0(e,s,i,.95,.85,1.95),t()<.6&&(Vt(e,s,i-.46,i-.01,.86,1.94,.008),Vt(e,s,i+.01,i+.46,.86,1.94,.008)),ua(e,s,i,.95,.85,1.95,.26),t()<.5&&Kn(e,s,i+.85,.32)):d<.62?tc(e,s,i,t()<.5?1:1.4,t):d<.78&&(b0(e,s,i,.6,1.25,1.85),ua(e,s,i,.6,1.25,1.85,.12)),o.kind==="pool"&&d<.78&&t()<.6&&Ji(e,o,i-Math.min(1,f*.42),i+Math.min(1,f*.42),2.45,1.15),p&&o.kind==="pool"&&t()<.5)ec(e,o,i,3.3,Math.min(1.9,f*.8));else if(p){const c=t();if(c<.55){b0(e,s,i,.9,3.55,4.85);const v=ln(t)*1.3+.15,u=ln(t)*1.3+.15;cn(e,o,i-.58,.46,3.55,4.85,Math.PI-v,1),cn(e,o,i+.58,.46,3.55,4.85,u,1)}else c<.75?ac(e,s,i,3.3):c<.85&&(b0(e,s,i,.9,3.55,4.85),Vt(e,s,i-.46,i-.01,3.56,4.84,.06),Vt(e,s,i+.01,i+.46,3.56,4.84,.06))}l%3===1&&t()<.7&&Zn(e,s,Math.min(r-.3,i+f*.5),2.25,a,o)}r>3&&t()<.75&&ha(e,s,.25,o.H),r>7&&t()<.5&&ha(e,s,r-.25,o.H)}function ln(e){return e()}function rc(e,o){const t=Q0(o);t(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),t(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function So(e,o,t=1){const s=Math.max(.7,Math.min(2.2,t)),r=(.55+s)*.4,n=o.H-.06,f=(u,h)=>[o.p[0]+o.d[0]*u+o.n[0]*h,o.p[1]+o.d[1]*u+o.n[1]*h],p=f(-.05,.55),l=f(o.len+.05,.55),i=f(o.len+.05,-s),d=f(-.05,-s),c=Math.hypot(.55+s,r);e.roof.quadUV([p[0],n,p[1]],[l[0],n,l[1]],[i[0],n+r,i[1]],[d[0],n+r,d[1]],[0,0],[o.len+.1,0],[o.len+.1,c],[0,c]),e.soffit.quad([l[0],n-.05,l[1]],[p[0],n-.05,p[1]],[d[0],n+r-.05,d[1]],[i[0],n+r-.05,i[1]]),e.soffit.quad([p[0],n-.05,p[1]],[l[0],n-.05,l[1]],[i[0],n+r-.05,i[1]],[d[0],n+r-.05,d[1]]);const v=Q0(o);for(let u=.18;u<o.len-.1;u+=.5)v(e.timberDark,u-.04,u+.04,0,.55-.12,n-.13,n-.05);v(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,n-.12,n-.02),v(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,n-.025,n+.06);{const[u,h]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let x=.1;x<0;x+=.21){const w=new Ut(.036,.04,.05,12,1,!1);w.rotateX(Math.PI/2),w.rotateY(Math.atan2(o.n[0],o.n[1])),w.translate(u+o.d[0]*x-o.n[0]*.028,n+.018,h+o.d[1]*x-o.n[1]*.028),Go.push(w)}}v(e.stucco,-.05,o.len+.05,-s-.14,-s+.02,o.H-.1,n+r),v(e.terra,-.06,o.len+.06,-s-.12,-s+.1,n+r-.02,n+r+.07),v(e.terra,-.06,o.len+.06,-s-.08,-s+.06,n+r+.07,n+r+.12);for(const u of[-.05,o.len+.05]){const h=f(u,.55),x=f(u,-s);e.stucco.quad([h[0],n-.05,h[1]],[x[0],n-.05,x[1]],[x[0],n+r-.03,x[1]],[h[0],n-.03,h[1]]),e.stucco.quad([h[0],n-.03,h[1]],[x[0],n+r-.03,x[1]],[x[0],n-.05,x[1]],[h[0],n-.05,h[1]])}}function W0(e,o,t,a,s,r,n,f){const p=new B0;p.moveTo(-t,a),p.lineTo(-r,a),p.lineTo(-r,n),p.absarc(0,n,r,Math.PI,0,!0),p.lineTo(r,a),p.lineTo(t,a),p.lineTo(t,s),p.lineTo(-t,s),p.lineTo(-t,a);const l=new ro(p,{depth:f,bevelEnabled:!1,curveSegments:28}),[i,d]=$(e,o,0),c=new o0().makeBasis(new B(e.az,0,-e.ax),new B(0,1,0),new B(e.ax,0,e.az));return c.setPosition(i,0,d),l.applyMatrix4(c),l}function Ae(e,o,t,a,s,r,n,f){const[p,l]=$(o,(t+a)/2,(s+r)/2);e.obox(p,l,o.ax,o.az,a-t,r-s,n,f)}function ic(e){const o=new Le,t=new Bt;t.name="architecture";const a=new Le,s={stucco:new Le,painted:new Le,glass:new Le,timber:new Le,timberDark:new Le,ironG:new Le,ironB:new Le,terra:new Le,eaveClay:new Le,roof:new Le,lantern:new Le,ceramic:new Le,rubber:new Le,soffit:new Le,pane:new Le,awning:new Le,shutterG:new Le,coir:new Le,hose:new Le},r=[],n=[],f=[],p=[],l=gt(Jt.origin,Jt.along),i=[];Kt=[],Go=[],cs=[];const d=Qi();for(const q of X1)d.push([_t(q)]);const c=Is.filter(q=>!q.passage||q.passage==="Calle Elena covered walkway").map(q=>[_t(q.ring),...q.holes.map(_t)]);let v=[];try{v=Aa.difference(Aa.union(c[0],...c.slice(1)),...d)}catch(q){console.warn("pilot: clipping failed",q),v=c.map(N=>N)}const u=(q,N)=>{for(const K of Is)if(g0(q,N,K.ring)){const Z=F0(K.id)/4294967296;return K.floors>=2?5.75+Z*.5:K.floors===1?3.15+Z*.3:2.6}return 5.9};for(const q of v){const N=q[0];if(Math.abs(rs(N))<1.5)continue;let K=0,Z=0;for(const re of N)K+=re[0],Z+=re[1];K/=N.length,Z/=N.length;let fe=u(K,Z);if(!g0(K,Z,N)){const re=N[0],ie=N[1];fe=u((re[0]+ie[0])/2+.01,(re[1]+ie[1])/2+.01)}s.stucco.seed=F0(String(K.toFixed(1)))%997/997;const te=Qe(F0(K.toFixed(1)+"/"+Z.toFixed(1)))()<.62,O=q.map((re,ie)=>{const ve=re.slice(0,-1),be=rs(ve);return(ie===0?be>0:be<0)?ve:ve.slice().reverse()});for(const re of O)for(let ie=0;ie<re.length;ie++){const ve=re[ie],be=re[(ie+1)%re.length],Ce=be[0]-ve[0],he=be[1]-ve[1],Ee=Math.hypot(Ce,he);if(Ee<.05)continue;const S=[Ce/Ee,he/Ee],m=[S[1],-S[0]],[k,A]=Be(kt,(ve[0]+be[0])/2,(ve[1]+be[1])/2);(k>-2&&k<32&&Math.abs(A)<12?a:s.stucco).quad([be[0],-.02,be[1]],[ve[0],-.02,ve[1]],[ve[0],fe,ve[1]],[be[0],fe,be[1]],0,-.02);const T=(ve[0]+be[0])/2+m[0]*.5,R=(ve[1]+be[1])/2+m[1]*.5;if(K1(T,R))continue;let L="back";for(const J of t0)I0(J,T,R).d<J.front+.6&&(L="lane");T>Re.x0&&T<Re.x1&&R>Re.z0&&R<Re.z1&&(L="pool");{const J=R>68?aa:sa,oe=J[0]-T,xe=J[1]-R,ce=Math.hypot(oe,xe);L==="back"&&ce<30&&(oe*m[0]+xe*m[1])/ce>.55&&Ee>2.5&&(L="pool")}const U=Wt(At[0],T,R,.6)||Wt(At[1],T,R,.8)||Wt(At[3],T,R,.8);U&&(L="back");const se=j1(T,R)?us([...Object.values(s).map(J=>J.idx),Kt,Go,n,cs]):void 0,ue={p:ve,q:be,d:S,n:m,len:Ee,H:fe,kind:L};let ae=.2;{const J=(ve[0]+be[0])/2,oe=(ve[1]+be[1])/2;for(;ae<8&&g0(J-m[0]*ae,oe-m[1]*ae,N);)ae+=.2}if(L==="back"&&!U&&re===O[0]&&Ee>2.4){const J=(ve[0]+be[0])/2+m[0]*1.6,oe=(ve[1]+be[1])/2+m[1]*1.6;let ce=J>Ao.x0-12&&J<Ao.x1+12&&oe>Ao.z0-12&&oe<Ao.z1+12&&!rn(v,J,oe);for(const me of At)Wt(me,J,oe,.6)&&(ce=!1);ce&&oc(s,ue,Qe(F0("b"+ve[0].toFixed(2)+","+ve[1].toFixed(2))))}if(L==="lane"||L==="pool"){const J=Qe(F0(ve[0].toFixed(2)+","+ve[1].toFixed(2)));nc(s,ue,J,n),J()<.35&&Ee>2&&f.push({p:ve,q:be,n:m,top:Math.min(fe,3.2)})}ie<0||re!==O[0]||(te||L==="lane"||L==="pool"?Ee>.8&&So(s,ue,ae/2-.05):Ee>.3&&rc(s,ue)),se==null||se()}if(te&&Math.abs(rs(N))>28&&g0(K,Z,N)){const re=Qe(F0("ch"+K.toFixed(1))),ie=K+(re()-.5)*1.5,ve=Z+(re()-.5)*1.5;g0(ie,ve,N)&&sc(s,ie,ve,fe-.1,1.7+re()*.5)}try{s.painted.horizontal(O[0],fe,!0,void 0,O.slice(1))}catch{}}const h=ye,x=6.15,w=Lt;s.painted.horizontal(St(h,0,w,-ze-.26,ze+.26),x0,!1),Ae(s.stucco,h,0,w,-ze-.3,ze+.3,x0,x);const{risers:g,rampLength:b,rampAcross:M}=Ct.level;Ae(s.terra,h,g[2]+.04,w,-ze,M[0],0,ge-.001),Ae(s.terra,h,Ct.level.rampLength,w,M[0],ze,0,ge-.001),Ae(s.terra,h,mt.a0,mt.a1,-mt.hw,mt.hw,0,ge-.001);const P=ge/g.length;for(let q=0;q<2;q++){const N=g[q];Ae(s.painted,h,N,g[q+1],-ze,M[0],0,(q+1)*P-.03),Ae(s.terra,h,N+.04,g[q+1],-ze,M[0],(q+1)*P-.03,(q+1)*P),Ae(s.painted,h,N,N+.04,-ze,M[0],(q+1)*P-.03,(q+1)*P+.004)}Ae(s.painted,h,g[2],g[2]+.04,-ze,M[0],0,ge+.004);{const q=M[0],N=ze,K=$(h,0,q),Z=$(h,0,N),fe=$(h,b,q),te=$(h,b,N);s.rubber.quad([K[0],.005,K[1]],[Z[0],.005,Z[1]],[te[0],ge,te[1]],[fe[0],ge,fe[1]]),s.painted.quad([K[0],0,K[1]],[fe[0],0,fe[1]],[fe[0],ge,fe[1]],[K[0],.005,K[1]])}const D=[];D.push(W0(h,-.3,ze+.3,0,x,ze-.05,1.72,.3)),D.push(W0(h,w-.3,ze+.3,ge-.01,x,1.15,ge+1.42,.32));for(const[q,N]of[[w-.36,w-.3],[w+.02,w+.08]])for(const K of[-1,1]){const Z=K<0?-ze:1.15,fe=K<0?-1.15:ze;Ae(s.painted,h,q,N,Z,fe,ge+1.37,ge+1.45),s.painted.horizontal(St(h,q,N,Z,fe),ge+1.37,!1)}for(const q of[-1,1])Ae(s.painted,h,w-.36,w+.08,q*1.15-.04,q*1.15+.04,ge+1.37,ge+1.45);for(const q of[-1,1])Ae(s.painted,h,-.36,-.28,q*(ze-.05),q*(ze+.3),1.67,1.75);const z=mt;Ae(s.stucco,h,z.a0,z.a1+.3,-z.hw-.3,-z.hw,0,3.4),Ae(s.stucco,h,z.a0,z.a1+.3,z.hw,z.hw+.3,0,3.4);const y=L0.opening/2+L0.pierWidth/2,C=.075,I=y-L0.pierWidth/2,H=(I+C)/2,Q=ge+L0.height,V=z.a1;for(const q of[-y,0,y]){const N=q===0?C:L0.pierWidth/2;Ae(s.painted,h,V-.13,V+.13,q-N,q+N,ge,Q),Ae(s.painted,h,V-.17,V+.17,q-N-.04,q+N+.04,Q-.12,Q)}const j=new B0;j.moveTo(-z.hw,Q),j.lineTo(z.hw,Q);for(const q of[z.hw,H,0,-H,-z.hw])j.lineTo(q,Q+L0.headHeight*(Math.abs(q)===H?1:.55));j.closePath();const pe=new ro(j,{depth:.28,bevelEnabled:!1}),[ne,le]=$(h,V-.14,0);pe.applyMatrix4(new o0().makeBasis(new B(-h.cx,0,-h.cz),new B(0,1,0),new B(h.ax,0,h.az)).setPosition(ne,0,le)),D.push(pe);for(const q of[-1,1]){const N=q*H,K=(I-C)/2,Z=(O,re,ie,ve)=>Ae(s.ironB,h,V-re,V+re,N+O-re,N+O+re,ge+ie,ge+ve);for(const O of[-1,1]){Z(O*(K-.02),.019,.05,2.095);const re=O*(K-.02)*.63;Z(re,.011,.05,.998),Z(re,.011,1.082,2.095);const[ie,ve]=$(h,V,N+re),be=new io(.045,.01,6,16);be.rotateY(Math.atan2(-h.cz,h.cx)).translate(ie,ge+1.04,ve),Kt.push(be),Z(O*(K-.02)*.31,.009,.05,2.095);for(const Ce of[-1,1]){const he=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([Ee,S])=>{const[m,k]=$(h,V,N+O*Ee);return new B(m,ge+1.04+Ce*S,k)});Kt.push(new xa(new wa(he),14,.007,5,!1))}}Z(0,.01,.05,2.095);const fe=N+q*(K-.02),te=N-q*(K-.055);Ae(s.ironB,h,V-.041,V+.029,te-.05,te+.05,ge+.89,ge+1.065);for(const O of[.17,1.69]){Ae(s.ironB,h,V-.031,V+.031,fe-.049,fe+.049,ge+O,ge+O+.045);const[re,ie]=$(h,V-.028,fe);Kt.push(q0([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],re,ge+O-.02,ie,10))}for(const O of[.05,2.05])Ae(s.ironB,h,V-.034,V+.034,N-K,N+K,ge+O,ge+O+.045)}const E=zt,W=ge+2.25;for(const q of[-1,1]){const N=(fe,te,O,re,ie,ve,be)=>Ae(fe,h,te,O,q>0?re:-ie,q>0?ie:-re,ve,be);N(s.stucco,E.a0,E.a1+.3,E.hw,E.hw+.3,0,W),N(s.painted,E.a0,E.a1+.3,E.hw-.04,E.hw+.34,W,W+.07),N(s.painted,E.a0+.3,E.a1-.3,E.path,E.path+.1,ge,ge+.16);const K=$(h,q>0?E.a0+.4:E.a1-.4,q*E.hw),Z=$(h,q>0?E.a1-.4:E.a0+.4,q*E.hw);f.push({p:K,q:Z,n:[-h.cx*q,-h.cz*q],top:W+.05});for(let fe=E.a0+.6;fe<E.a1-.4;fe+=.6){const[te,O]=$(h,fe,q*(E.path+E.hw)/2+q*.05);p.push({x:te,z:O,nx:h.cx*q,nz:h.cz*q,width:E.hw-E.path-.12,lane:"garden",s:fe})}}for(const q of[-1,1]){const N=(fe,te,O,re,ie,ve,be)=>Ae(fe,h,te,O,q>0?re:-ie,q>0?ie:-re,ve,be);N(s.stucco,z.a0,z.a1+.3,z.hw,z.hw+.3,3.4,6.14),N(s.painted,z.a0,z.a1+.32,z.hw-.025,z.hw+.32,6.14,6.22),N(s.stucco,z.a1+.1,z.a1+.3,z.hw+.3,E.hw,0,6.14),N(s.painted,z.a1+.08,z.a1+.32,z.hw+.32,E.hw,6.14,6.22),N(s.stucco,E.a0,E.a1+.3,E.hw,E.hw+.3,W+.07,6.14),N(s.painted,E.a0,E.a1+.3,E.hw-.025,E.hw+.32,6.14,6.22);const K=z.a1-(q>0?.98:1.38),Z=q>0?3.63:3.82;N(s.timberDark,K-.44,K+.44,z.hw-.055,z.hw,Z,5.25);for(let fe=0;fe<2;fe++){const te=K-.395+.405*fe;N(s.shutterG,te,te+.385,z.hw-.071,z.hw-.055,Z+.04,5.21)}N(s.terra,K-.5,K+.5,z.hw-.2,z.hw,Z-.065,Z),s.painted.horizontal(St(h,K-.5,K+.5,q*z.hw,q*(z.hw-.2)),Z-.065,!1);for(let fe=-4;fe<=4;fe++)N(s.ironB,K+fe*.11-.009,K+fe*.11+.009,z.hw-.168,z.hw-.15,Z,Z+.88);N(s.ironB,K-.46,K+.46,z.hw-.18,z.hw-.14,Z+.88,Z+.915);for(const fe of[K-.46,K+.44])N(s.ironB,fe,fe+.02,z.hw-.14,z.hw,Z+.88,Z+.915)}{const K=(Z,fe,te,O,re,ie)=>Ae(Z,h,27.85-O,27.85+O,-.52+fe,-.52+te,re,ie);for(const Z of[-1,1]){const fe=Z*.575;K(s.painted,Math.min(.99*Z,1.54*Z),Math.max(.99*Z,1.54*Z),.14,0,2.56);for(let te=-3;te<=3;te++){const O=fe+te*.135;K(s.ironB,O-.013,O+.013,.017,.04,2.3)}for(const te of[.04,2.26])K(s.ironB,fe-.415,fe+.415,.021,te,te+.04);K(s.painted,fe-.5,fe+.5,.17,2.6,2.68)}K(s.painted,-.16,.16,.14,0,2.3),K(s.painted,-.99,.99,.14,2.3,2.56),K(s.painted,-1.54,1.54,.15,2.56,2.6),Ae(s.painted,h,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),Ae(s.stucco,h,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const Y=Is.find(q=>q.id==="6265201UF1366N_part2");if(Y){const[q,N]=[...Y.ring].sort((S,m)=>Be(h,...S)[0]-Be(h,...m)[0]).slice(0,2).sort((S,m)=>Be(h,...S)[1]-Be(h,...m)[1]),K=N[0]-q[0],Z=N[1]-q[1],fe=Math.hypot(K,Z),te=fe/2,O=gt([(q[0]+N[0])/2,(q[1]+N[1])/2],[Z,-K]),re=(S,m,k,A,_,T,R)=>Ae(S,O,m,k,A,_,T,R),ie=2.17,ve=1.08,be=4.22,Ce=5.44,he=6.06,Ee=2.2;D.push(W0(O,0,te,0,be,ve,ie,.32)),re(s.stucco,.32,Ee,-te,te,ie+ve,he),s.soffit.horizontal(St(O,.32,Ee,-ve,ve),ie+ve,!1),re(s.painted,0,.32,-te,te,Ce,he),re(s.painted,0,.32,-.083,.083,be,Ce);for(const S of[-1,1]){const m=(k,A,_,T,R,L,U)=>re(k,A,_,S>0?T:-R,S>0?R:-T,L,U);m(s.stucco,.32,Ee,ve,te,0,ie+ve),m(s.painted,0,.32,te-.16,te,be,Ce),m(s.timberDark,.12,.32,.083,te-.16,be,Ce);for(let k=0;k<3;k++){const A=(te-.3)/3,_=.12+k*A;m(k===1?s.glass:s.timber,.1,.12,_,_+A-.035,be+.06,Ce-.065),m(s.timberDark,.085,.1,_,_+A-.035,be+.67,be+.703)}}re(s.terra,-.075,.12,-te+.11,te-.11,be,be+.045),s.painted.horizontal(St(O,-.075,0,-te+.11,te-.11),be,!1),So(s,{p:N,d:[-O.cx,-O.cz],n:[-O.ax,-O.az],len:fe,H:he},1.7)}Ae(s.painted,h,E.a1-.032,E.a1+.232,-1.7,E.hw,W,W+.055),Ae(s.terra,h,E.a0,E.a1+.3,-1.7,E.hw,0,ge-.001),Ae(s.painted,h,E.a1,E.a1+.2,-1.7,E.hw,ge,W),f.push({p:$(h,z.a0+.2,z.hw),q:$(h,z.a1-.2,z.hw),n:[-h.cx,-h.cz],top:3.4}),f.push({p:$(h,z.a1-.2,-z.hw),q:$(h,z.a0+.2,-z.hw),n:[h.cx,h.cz],top:3.4});const de=[],Me=[],Se=new Le,Ie=(q,N,K,Z)=>{const[fe,te]=$(h,q,N),O=new B(-Math.sign(N)*h.cx,0,-Math.sign(N)*h.cz),re=new fs().setFromUnitVectors(new B(0,1,0),O),ie=q0([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);de.push(ie.applyQuaternion(re).translate(fe,ge+K,te)),de.push(new ns(Z,14,10).translate(fe+.045*O.x,ge+K,te+.045*O.z))};for(const{side:q,along:N,width:K,height:Z,bays:fe}of wo){const te=(he,Ee,S,m,k,A,_)=>Ae(he,h,Ee,S,q*ze-Math.max(q*m,q*k),q*ze-Math.min(q*m,q*k),ge+A,ge+_),O=N-K/2,re=N+K/2,ie=6.55,ve=Z0/2,be=fe[0]-ve,Ce=fe[1]+ve;for(const[he,Ee]of[[0,be],[fe[0]+ve,O-.1],[re+.1,fe[1]-ve],[Ce,ie-.44],[ie+.44,w]])te(s.painted,he,Ee,-Lo-.06,0,-ge,2.65);te(Se,be,Ce,-.025,.016,-.04,h0),te(s.painted,O-.1,re+.1,-.3,0,Z+.08,2.65),s.painted.horizontal(St(h,O-.1,re+.1,q*ze,q*(ze+.27)),ge+Z+.08,!1),te(s.terra,O-.1,re+.1,-.26,-.025,0,h0);for(const he of fe){const Ee=he-ve,S=he+ve,m=Lo,k=h0;te(s.terra,Ee,S,-m-.04,-.025,0,k);const A=new B0;A.moveTo(-ve,2.1),A.quadraticCurveTo(0,2.32,ve,2.1),A.lineTo(ve,2.65),A.lineTo(-ve,2.65),A.closePath();const _=new ro(A,{depth:m+.05,bevelEnabled:!1,curveSegments:18}),[T,R]=$(h,he,q*ze+Math.min(q,0)*(m+.05));_.applyMatrix4(new o0().makeBasis(new B(h.ax,0,h.az),new B(0,1,0),new B(h.cx,0,h.cz)).setPosition(T,ge,R));const L=new je(_,e.painted);L.castShadow=L.receiveShadow=!0,t.add(L);const U=q>0&&he===fe[1],F=U?s.timberDark:s.timber,se=(ue,ae,J,oe,xe,ce,me)=>te(ue,he+ae,he+J,oe-m,xe-m,k+ce,k+me);se(s.timberDark,-ve,ve,-.07,-.015,0,2.14),se(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const ue of[-1,1])se(s.timberDark,ue*.438-.023,ue*.438+.023,-.016,.036,0,2.045),se(F,ue*.373-.036,ue*.373+.036,.007,.026,.02,1.98);for(const ue of[.02,.82,1.9])se(F,-.34,.34,.007,.026,ue,ue+.08);for(let ue=0;ue<6;ue++){const ae=-.33+ue*.11,J=F.seed;for(const[oe,xe]of[[.1,.82],[.9,1.9]])U&&(F.seed=-(xe-oe)),se(F,ae,ae+.106,.008,.017,oe,xe);F.seed=J}se(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const ue of[-.11,0,.11]){const[ae,J]=$(h,he+ue,q*(ze+m-.034));Me.push(new Ut(.011,.011,.36,10).translate(ae,ge+k+1.36,J));for(const me of[1.19,1.53]){const[De,qe]=$(h,he+ue,q*(ze+m-.023));Kt.push(new ns(.017,10,6).translate(De,ge+k+me,qe))}const[oe,xe]=$(h,he,q*(ze+m-.051)),ce=new fs().setFromUnitVectors(new B(0,1,0),new B(h.ax,0,h.az));Me.push(new Ut(.01,.01,.36,10).applyQuaternion(ce).translate(oe,ge+k+1.36+ue,xe))}if(Ie(he-.32,q*(ze+m-.025),k+.86,.03),U)te(s.terra,he-.307,he+.307,-.82,-.203,k,k+.004);else{te(s.painted,he-.37,he+.37,-.82,-.14,k,k+.004);for(let ue=0;ue<9;ue++){const ae=he-.32+.08*ue;te(s.ceramic,ae-.026,ae+.026,-.207,-.155,k+.004,k+.006)}for(const ue of[-1,1])for(let ae=0;ae<7;ae++){const J=he+ue*.327,oe=-.28-ae*.08;te(s.ceramic,J-.026,J+.026,oe,oe+.05,k+.004,k+.006)}}te(s.coir,he-.29,he+.29,-.81,-.22,k+.004,k+.019),te(s.painted,Ee,Ee+.022,-.46,-.38,1.16,1.25)}te(s.timberDark,O-.1,re+.1,-.25,-.19,h0,Z+.08);for(const he of[O-.1,re])te(s.timberDark,he,he+.1,-.19,-.135,h0,Z),te(s.timber,he+.016,he+.084,-.135,-.128,h0,Z);te(s.timberDark,O-.1,re+.1,-.19,-.135,Z,Z+.08),te(s.timber,O-.084,re+.084,-.135,-.128,Z,Z+.064);for(const he of[O,N]){const Ee=he+K/2;te(s.timberDark,he+.004,Ee-.004,-.19,-.16,h0+.004,Z);for(const[S,m]of[[.12,.79],[.9,Z-.1]]){const k=(_,T)=>{const R=he+.06+_,L=Ee-.06-_,U=S+_,F=m-_,se=(ae,J)=>{const[oe,xe]=$(h,ae,q*(ze+T));return[oe,ge+J,xe]},ue=[se(R,U),se(L,U),se(L,F),se(R,F)];return q===1?ue.reverse():ue};let A=k(0,.16);for(const[_,T]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const R=k(_,T);for(let L=0;L<4;++L){const U=(L+1)%4;(_===.028||_===.037?s.timber:s.timberDark).quad(A[L],A[U],R[U],R[L])}A=R}s.timber.quad(A[0],A[1],A[2],A[3],he,S)}}for(const he of[-.042,.042])for(const Ee of[.24,.85,1.81]){const[S,m]=$(h,N+he,q*(ze+.154));de.push(q0([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],S,ge+Ee-.03,m,10))}Ie(N+q*(K/2-.042),q*(ze+.16),.85,.021),te(s.painted,ie-.44,ie+.44,-.3,0,0,.97),te(s.painted,ie-.44,ie+.44,-.3,0,2.08,2.65),s.painted.horizontal(St(h,ie-.44,ie+.44,q*ze,q*(ze+.17)),ge+2.08,!1),te(s.terra,ie-.46,ie+.46,-.25,.065,.96,1),s.terra.horizontal(St(h,ie-.46,ie+.46,q*ze,q*(ze-.065)),ge+.96,!1),te(s.timberDark,ie-.44,ie+.44,-.25,-.17,1,2.08),Vt(s,te,ie-.44,ie,1,2.08,-.16),Vt(s,te,ie,ie+.44,1,2.08,-.16),te(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const he of[5.575,5.876])te(s.painted,he,he+.029,0,.019,.17,.45);for(const he of[.17,.422])te(s.painted,5.604,5.876,0,.019,he,he+.028);for(let he=0;he<10;he++){const Ee=.198+.0224*he;te(s.painted,5.604,5.876,.004,.014,Ee,Ee+.019)}}const Ve=new je(K0(Me),e.ironGreen);Ve.name="elena-door-grilles",Ve.castShadow=Ve.receiveShadow=!0,t.add(Ve);const it=new je(K0(de),e.brass);it.name="elena-brass-knobs",t.add(it);const ct=Ct.signs[0],[Xe,Ke]=$(h,Math.min(ct.along,b-ct.width/2-.05),ze);i.push({x:Xe,z:Ke,y:ge+ct.up,nx:-h.cx,nz:-h.cz,text:ct.text.join(" "),w:ct.width});const X=Ct.hatch;Ae(s.painted,h,X.along-X.width/2,X.along+X.width/2,ze-.025,ze,X.up-X.height/2,X.up+X.height/2);const Ge=new Le;Hs(s,h,Ct.lantern.along,x0,Ge);const[_e,ft]=$(h,Ct.lantern.along,0),We=new je(q0([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],_e,x0-.386,ft,16),e.ceramicWhite);We.name="elena-unlit-globe",t.add(We);{const q=$(h,-.3,ze+.3),N=$(h,-.3,-ze-.3),K=N[0]-q[0],Z=N[1]-q[1],fe=Math.hypot(K,Z),te=[K/fe,Z/fe];So(s,{p:q,d:te,n:[te[1],-te[0]],len:fe,H:x})}{const q=a0.gateway,N=q.opening[1],K=q.thickness/2,Z=new B0;Z.moveTo(-N-.16,0),Z.lineTo(-N,0),Z.lineTo(-N,q.archSpring),Z.absellipse(0,q.archSpring,N,q.archCrown-q.archSpring,Math.PI,0,!0,0),Z.lineTo(N,0),Z.lineTo(N+.16,0),Z.lineTo(N+.16,q.top-.13),Z.quadraticCurveTo(0,q.top+.13,-N-.16,q.top-.13);const fe=new ro(Z,{depth:q.thickness,bevelEnabled:!1,curveSegments:24});fe.rotateY(Math.atan2(Mt.ax,Mt.az));const[te,O]=$(Mt,-K,0);fe.translate(te,0,O),D.push(fe);const re=new B0,ie=q.top-.13;re.moveTo(-.98,ie-.02),re.quadraticCurveTo(0,ie+.27,.98,ie-.02),re.lineTo(.98,ie+.065),re.quadraticCurveTo(0,ie+.355,-.98,ie+.065);const ve=new ro(re,{depth:.42,bevelEnabled:!1,curveSegments:24}),[be,Ce]=$(Mt,-.21,0);ve.rotateY(Math.atan2(Mt.ax,Mt.az)).translate(be,0,Ce),D.push(ve);for(const[T,R,L]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const U=L/2;Ae(s.ironB,Mt,T-U,T+U,R-U,R+U,0,.004),Ae(s.rubber,Mt,T-U+.011,T+U-.011,R-U+.011,R+U-.011,.004,.007),Ae(s.ironB,Mt,T-.016,T+.016,R-.04,R+.04,.007,.009)}for(const T of q.points){const R=Be(Mt,T[0],T[1])[1],L=Math.sign(R),U=(ce,me,De,qe,He,ot,Je)=>Ae(ce,Mt,me,De,Math.min(qe*L,He*L),Math.max(qe*L,He*L),ot,Je);U(s.stucco,-K,K,N+.15,Math.abs(R),0,q.height),U(s.painted,-K-.025,K+.025,N+.14,Math.abs(R),1.99,2.06);for(let ce=0;ce<=8;ce++){const me=-.9+.091*ce,De=ce===0||ce===8?.018:.009;U(s.ironG,me-De,me+De,N-.044,N-.016,.045,1.99)}for(const ce of[.045,.26,1.01,1.78,1.96])U(s.ironG,-.92,-.15,N-.05,N,ce,ce+.032);for(const ce of[.23,1.54])U(s.ironB,-.22,-.1,N-.06,N+.04,ce,ce+.07);const F=L>0?1.36:1.15;U(s.painted,.13,8.75,F,F+.18,0,L>0?2.78:1.88),U(s.painted,.13,8.75,F-.025,F+.205,1.87,1.94);const se=L>0?2.55:1.02,ue=L>0?1.62:1.07;U(s.timberDark,se,se+ue,F-.03,F,.62,2.02);for(let ce=0;ce<28;ce++)U(s.timber,se,se+ue,F-.045,F-.03,.63+ce*.049,.67+ce*.049);U(s.painted,se-.065,se+ue+.065,F-.22,F,.51,.6),U(s.terra,se-.08,se+ue+.08,F-.24,F,.6,.635);for(let ce=0;ce<=12;ce++){const me=se+ue*ce/12;U(s.ironG,me-.011,me+.011,F-.212,F-.19,.63,2.07)}for(const ce of[.7,1.46,2.04]){U(s.ironG,se,se+ue,F-.22,F-.18,ce,ce+.028);for(const me of[se,se+ue])U(s.ironG,me-.012,me+.012,F-.2,F,ce,ce+.028)}for(const ce of[1.3,2.2,4.7,5.6,6.5,7.4])U(s.painted,ce-.4,ce+.4,.79,F,0,.31),U(s.coir,ce-.36,ce+.36,.84,F-.05,.31,.32);const[ae,J]=$(Mt,.16,L*1.01),[oe,xe]=$(Mt,.16,L*2.38);f.push({p:[ae,J],q:[oe,xe],n:[-Mt.ax,-Mt.az],top:2.42,base:1.65})}const he=Ys.walls.find(T=>T.id==="elena-north-corner-patio-wall");for(let T=0;T<2;T++){const R=he.points[T],L=he.points[T+1],U=Math.hypot(L[0]-R[0],L[1]-R[1]),F=[(L[0]-R[0])/U,(L[1]-R[1])/U],se=[F[1],-F[0]],ue={p:R,d:F,n:se,H:he.height},ae=Q0(ue);ae(s.stucco,T===1?.012:-.12,U,-he.thickness,0,0,he.height),ae(s.painted,-.14,U+.14,-he.thickness-.03,.04,he.height,he.height+.065);const J=(oe,xe=0)=>[R[0]+oe*F[0]+xe*se[0],R[1]+oe*F[1]+xe*se[1]];if(T)Zn(s,ae,$o.lamp.at,$o.lamp.y-.33,n,ue);else{const{centre:oe,y:xe,tileW:ce,words:me,gap:De}=$o.sign,[qe,He]=J(oe-.04);i.push({x:qe,z:He,y:xe,nx:se[0],nz:se[1],text:me.join(" "),w:me.join("").length*ce+2*De});const ot=he.doors[0],Je=Math.hypot(ot.at[0]-R[0],ot.at[1]-R[1]);for(let ht=0;ht<10;ht++){const Et=Je+ot.width*(ht/10-.5);ae(s.timberDark,Et,Et+ot.width/10-.003,0,.046,0,ot.height)}ae(s.ironB,Je-.07,Je-.035,.04,.1,1.07,1.14)}for(const oe of $o.climbers.filter(xe=>xe.segment===T))f.push({p:J(oe.from),q:J(oe.to),n:se,top:oe.base+oe.height-.17,base:oe.base,stemAt:T===0?.36:void 0})}const Ee=Jt.doorWidth/2;Ae(s.painted,l,-2.5/2,Jt.wallWidth/2,-.09,.09,0,Jt.wallHeight+Jt.rise);for(const T of Jt.steps){Ae(s.painted,l,-T.width/2,T.width/2,T.front,T.back,0,T.top-.02);for(let R=0;R<6;R++){const L=T.width*(R/6-.5);Ae(s.terra,l,L,L+T.width/6-.004,T.front,T.back-.004,T.top-.02,T.top)}}for(let T=0;T<9;T++){const R=Ee*(2*T/9-1);Ae(s.timberDark,l,R,R+2*Ee/9-.003,-.115,-.086,Jt.rise,Jt.rise+Jt.doorHeight)}for(const T of[-Ee-Jt.frame.width,Ee])Ae(s.painted,l,T,T+Jt.frame.width,-.15,.1,0,2.36);Ae(s.painted,l,-.55,.55,-.19,.14,2.35,2.425),Ae(s.ironB,l,.21,.27,-.165,-.11,1.31,1.37);const S=Ys.walls.find(T=>T.id==="cervantes-north-garden-wall-west"),[m,k]=S.points,A=gt(k,[m[0]-k[0],m[1]-k[1]]),_=Math.hypot(m[0]-k[0],m[1]-k[1]);Ae(s.painted,A,0,_,-.11,.11,0,S.height+Fe),Ae(s.painted,A,0,_,-.14,.14,S.height+Fe,S.height+Fe+.065);for(const T of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])f.push({p:$(A,T,-.13),q:$(A,T+2.12,-.13),n:[-A.cx,-A.cz],top:2.75,base:1.25});for(const T of[-.535,-.175])Ae(s.ironB,bt,-1.015,-.665,T-.175,T+.175,0,.004),Ae(o,bt,-1.004,-.676,T-.164,T+.164,.004,.006);R0.forEach((T,R)=>{const L=Fe*(R+1)/R0.length;Ae(s.painted,bt,T,R0[R+1]??Gt,.02,.78,0,L-.005),Ae(o,bt,T-.016,T+.095,.01,.78,L-.043,L+.004)})}Hi(s,e,t,i,f);const et=wt,lt=6.05;Ae(s.stucco,et,Yt,Tt,-at-.3,-at,0,lt),Ae(s.stucco,et,Yt,Tt,at,at+.3,0,lt),Ae(s.painted,et,Yt,Tt,-at,at,e0,e0+.25),Ae(s.stucco,et,Yt,Tt,-at-.3,at+.3,lt-.2,lt),s.soffit.horizontal(St(et,Yt,Tt,-at,at),e0,!1),D.push(W0(et,Yt-.3,at+.3,0,lt,at-.1,Fe+1.48,.3)),D.push(W0(et,Tt-.3,at+.3,0,lt,1.1,Fe+1.73,.3));{const[q,N]=$(et,3.4,0);Hs(s,et,3.4,e0),r.push({x:q,y:e0-.39,z:N}),n.push({x:q,y:e0-.39,z:N,hanging:!0});const K=$(et,Yt-.3,-at-.3),Z=$(et,Yt-.3,at+.3),fe=Z[0]-K[0],te=Z[1]-K[1],O=Math.hypot(fe,te),re=[fe/O,te/O];So(s,{p:K,d:re,n:[re[1],-re[0]],len:O,H:lt});const ie=$(et,1.68,at-.01);i.push({x:ie[0],y:Fe+1.74,z:ie[1],nx:-et.cx,nz:-et.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const ve of[-1,1]){const be=(Ce,he,Ee,S,m,k,A)=>Ae(Ce,et,he,Ee,ve*at-Math.max(ve*S,ve*m),ve*at-Math.min(ve*S,ve*m),Fe+k,Fe+A);be(s.painted,Yt,7.1,0,.045,0,.14),be(s.timberDark,2.24,3.96,0,.084,0,2.3),be(s.painted,2.18,4.02,0,.26,0,.095),be(s.terra,2.23,3.97,.08,.24,.095,.11);for(const Ce of[2.33,3.11]){be(s.timber,Ce,Ce+.76,.084,.11,.11,2.22);for(const[he,Ee]of[[.2,.86],[.97,2.13]])be(s.timberDark,Ce+.08,Ce+.68,.11,.132,he,Ee),be(s.timber,Ce+.11,Ce+.65,.132,.145,he+.035,Ee-.035)}for(const Ce of[3.02,3.16])be(s.ironB,Ce,Ce+.034,.11,.19,.92,.98);be(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let Ce=0;Ce<18;Ce++)be(s.timber,5.16,5.88,.035,.056,1.04+.055*Ce,1.08+.055*Ce);be(s.terra,5.08,5.96,0,.13,.96,1)}}{const q=t0.find(Ce=>Ce.id==="miguel-inner"),N=q.pts[q.pts.length-2],K=q.pts[q.pts.length-1],Z=gt(N,[K[0]-N[0],K[1]-N[1]]),fe=Math.hypot(K[0]-N[0],K[1]-N[1]);D.push(W0(Z,fe-.6,2.6,0,3.6,.85,Fe+2,.35));for(const Ce of[-1,1]){const he=(m,k,A,_,T,R,L)=>Ae(m,dt,k,A,Ce>0?_:-T,Ce>0?T:-_,Fe+R,Fe+L);he(s.painted,-.36,jt-.94,1.27,1.55,0,3.4),he(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const m of[1.14,1.85]){for(const[k,A]of[[.12,.84],[.95,2.15]])he(s.timber,m,m+.65,1.18,1.2,k,A);he(s.ironB,m+.53,m+.58,1.13,1.19,.89,.95)}he(s.painted,1.03,2.63,1.03,1.265,0,.08);const Ee=$(dt,jt-1,Ce*.54),S=$(dt,jt-1,Ce*1.7);f.push({p:Ee,q:S,n:[-dt.ax,-dt.az],top:3.28,base:2.48})}s.soffit.horizontal(St(dt,-.35,jt,-1.27,1.27),e0,!1),Ae(s.painted,dt,-.35,jt,-1.4,1.4,e0,e0+.24);for(const Ce of[2.55,7.35])Hs(s,dt,Ce,e0);for(const Ce of[-1,1]){const he=1.27*Ce,Ee=Math.min(he,he-Ce*.05),S=Math.max(he,he-Ce*.05);Ae(s.timberDark,dt,6.35,7.26,Ee,S,Fe,Fe+2.14);for(let m=0;m<3;m++)Ae(s.timber,dt,6.43,7.18,Ee-.02,S+.02,Fe+.16+m*.63,Fe+.71+m*.63)}D.push(W0(dt,jt-1.18,1.55,0,4,1.05,Fe+1.68,.24));const te=$(Z,fe-.6,2.6),O=$(Z,fe-.6,-2.6),re=O[0]-te[0],ie=O[1]-te[1],ve=Math.hypot(re,ie),be=[re/ve,ie/ve];So(s,{p:te,d:be,n:[be[1],-be[0]],len:ve,H:3.6})}const It=(q,N)=>{const[K,Z]=Be(bt,q,N);return K>-.95&&K<4.3&&Z<0},nt=(q,N)=>rn(v,q,N),Oe=(q,N)=>Wt(At[1],q,N,.35)||Wt(At[2],q,N,.35)||Wt(At[3],q,N,.35)||Wt(At[0],q,N,.1);for(const q of t0){let N=0;for(let K=0;K+1<q.pts.length;K++){const Z=q.pts[K],fe=q.pts[K+1],te=Math.hypot(fe[0]-Z[0],fe[1]-Z[1]),O=[(fe[0]-Z[0])/te,(fe[1]-Z[1])/te];for(const re of[-1,1]){const ie=[-O[1]*re,O[0]*re],ve=.3;let be=null,Ce=null;const he=S=>{if(be===null)return;const m=be,k=S,A=Z[0]+O[0]*((m+k)/2)+ie[0]*(q.hw+.06),_=Z[1]+O[1]*((m+k)/2)+ie[1]*(q.hw+.06),T=Ln(A,_);if(q.id==="cervantes"&&re>0&&(K===2||K===1&&m>te-1.3)){be=null;return}if(q.id==="cervantes"&&K===2){const R=(U,F,se)=>[Z[0]+O[0]*U+ie[0]*F,se,Z[1]+O[1]*U+ie[1]*F],L=[m,...m<Gt&&k>Gt?[Gt]:[],k];for(let U=1;U<L.length;U++){const F=L[U-1],se=L[U],ue=.18+Fe*Math.min(1,F/Gt),ae=.18+Fe*Math.min(1,se/Gt),J=re>0?.75:.87,oe=1.62-J;s.painted.quad(R(F,J,ue),R(F,oe,ue),R(se,oe,ae),R(se,J,ae)),s.painted.quad(R(F,J,0),R(F,J,ue),R(se,J,ae),R(se,J,0)),s.painted.quad(R(se,oe,0),R(se,oe,ae),R(F,oe,ue),R(F,oe,0))}be=null;return}s.painted.obox(A,_,O[0],O[1],k-m,.12,0,T+.2),be=null},Ee=S=>{if(Ce===null)return;const m=Ce,k=S;if(k-m>.5){const A=q.front+.13,_=Z[0]+O[0]*((m+k)/2)+ie[0]*A,T=Z[1]+O[1]*((m+k)/2)+ie[1]*A,R=q.id==="cervantes"&&Zs(_,T)?us([s.stucco.idx,s.painted.idx]):void 0,L=1.85;s.stucco.obox(_,T,O[0],O[1],k-m,.26,-.02,L),s.painted.obox(_,T,O[0],O[1],k-m+.02,.32,L,L+.06),s.painted.obox(_,T,O[0],O[1],k-m,.2,L+.06,L+.12),R==null||R();const U=[Z[0]+O[0]*m+ie[0]*q.front,Z[1]+O[1]*m+ie[1]*q.front],F=[Z[0]+O[0]*k+ie[0]*q.front,Z[1]+O[1]*k+ie[1]*q.front];f.push({p:U,q:F,n:[-ie[0],-ie[1]],top:L+.1})}Ce=null};for(let S=0;S<te;S+=ve){const m=S+ve/2,k=Z[0]+O[0]*m+ie[0]*(q.hw+.06),A=Z[1]+O[1]*m+ie[1]*(q.hw+.06);let _=!nt(k,A)&&!Oe(k,A);for(const qe of t0)qe!==q&&I0(qe,k,A).d<qe.hw+.1&&(_=!1);for(const qe of At)Wt(qe,k,A,.05)&&(_=!1);k>Re.x0&&k<Re.x1&&A>Re.z0&&A<Re.z1&&(_=!1);const T=q.id==="pool-link"||q.id==="elena-north"&&m<Rn+8.8,R=q.id==="cervantes"&&re>0&&Math.abs(Be(l,k,A)[0])<.72,L=q===_n||q===ka&&(K>0||m>29.6||m<(re>0?18.6:10)),U=q.id==="cervantes"&&re<0&&It(k,A);(R||T||L||U)&&(_=!1);const F=q.id==="cervantes"&&Zs(k,A);_&&!F&&be===null&&(be=S),(!_||F)&&he(S);const se=Z[0]+O[0]*m+ie[0]*(q.front+.15),ue=Z[1]+O[1]*m+ie[1]*(q.front+.15);let ae=!nt(se,ue)&&!Oe(se,ue)&&!fa(se,ue,.3);for(const qe of t0)qe!==q&&I0(qe,se,ue).d<qe.front+.05&&(ae=!1);Math.hypot(se+145.08,ue-52.69)<3.3&&(ae=!1),(L||U||T||q.id==="elena-north"&&re>0&&m>33||q.id==="cervantes"&&re>0&&N+m>12.5)&&(ae=!1),ae&&Ce===null&&(Ce=S),ae||Ee(S);const J=(q.hw+.15+q.front)/2,oe=Z[0]+O[0]*m+ie[0]*J,xe=Z[1]+O[1]*m+ie[1]*J,[ce,me]=Be(bt,oe,xe);!(ce>-.8&&ce<4.2&&me<-.7&&me>-3)&&_&&!nt(oe,xe)&&!fa(oe,xe,.1)&&Math.round(m/ve)%2===0&&p.push({x:oe,z:xe,nx:ie[0],nz:ie[1],width:q.front-q.hw-.2,lane:q.id,s:N+m})}he(te),Ee(te)}N+=te}}s.painted.obox((Re.x0+Re.x1)/2,Re.z1+.1,1,0,Re.x1-Re.x0,.2,0,.5),Oi(s),Yi(s);const Ze=(q,N,K=!0,Z="")=>{if(!q.vertexCount)return;const fe=new je(q.build(),N);fe.castShadow=K,fe.receiveShadow=!0,fe.name=Z,t.add(fe)};Ze(Se,Ue({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),Ze(Ge,Ue({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:l0},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec3 eye = normalize(cameraPosition-wp);
  float grazing = pow(1.-min(1.,abs(dot(wn,eye))),3.);
  vec3 ray = reflect(-eye,wn);
  float portal = smoothstep(.60,.98,abs(dot(ray.xz,uCoverA[0].zw)));
  vec2 rim = min(uv,vec2(.148,.244)-uv);
  float seal = 1.-smoothstep(.003,.012,min(rim.x,rim.y));
  float dust = fbm3(wp*37.);
  s.albedo = mix(vec3(.42,.48,.5),vec3(.9,.94,.98),.6*portal+.4*seal);
  s.alpha = .20+.28*grazing+.12*dust+.19*portal+.16*seal;
  s.rough = .10+.12*dust;
  s.clear = .83;
  s.ccRough = .09;
  return s;
}`}),!1,"elena-pendant-glass"),Ze(a,Vn(),!0,"eva-whitewash"),Ze(s.stucco,e.stucco,!0,"stucco"),Ze(s.painted,e.painted,!0,"painted"),Ze(s.glass,e.glass,!1,"glass"),Ze(s.timber,e.timber,!0,"timber"),Ze(s.timberDark,e.timberDark,!0,"timberDark"),Ze(s.ironG,e.ironGreen,!0,"ironG"),Ze(s.ironB,e.ironBlack,!0,"ironB"),Ze(s.terra,e.terracotta,!0,"terra"),Ze(s.eaveClay,e.pot,!0,"eave-course"),Ze(s.roof,e.roof,!0,"roof"),Ze(s.soffit,e.painted,!1,"soffit"),Ze(s.lantern,e.lanternPane,!1,"lantern"),Ze(s.pane,e.lanternPane,!1,"lantern-panes");{const q=new ns(.032,12,8);for(const N of r){const K=new je(q,e.bulb);K.position.set(N.x,N.y,N.z),K.scale.set(1,1.35,1),t.add(K)}}if(Kt.length){const q=new je(K0(Kt),e.ironBlack);q.castShadow=!0,q.receiveShadow=!0,q.name="lantern-iron",t.add(q)}if(Go.length){const q=new je(K0(Go),e.terracotta);q.castShadow=!0,q.receiveShadow=!0,q.name="tile-mouths",t.add(q)}Ze(o,e.junctionStone,!0,"elena-inserts"),Ze(s.ceramic,e.ceramicBlue,!1,"ceramic"),Ze(s.awning,e.awning,!0,"awnings"),Ze(s.shutterG,e.timberGreen,!0,"shutters-green"),Ze(s.coir,e.coir,!1,"doormats"),Ze(s.hose,e.hose,!0,"hose"),Ze(s.rubber,e.rubber,!1,"rubber");for(const[q,N]of D.entries()){const K=new je(N,q<2?e.painted:e.stucco);K.castShadow=!0,K.receiveShadow=!0,t.add(K)}{const[q,N]=$(ye,Lt/2,0),[K,Z]=$(wt,Tt/2,0),fe=O=>Math.min(Math.hypot(O[0]-q,O[1]-N),Math.hypot(O[0]-K,O[1]-Z)),te=cs.slice().sort((O,re)=>fe(O)-fe(re)).slice(0,24);Te.uStains.value.forEach((O,re)=>te[re]?O.set(te[re][0],te[re][1],te[re][2],te[re][3]):O.set(0,0,0,0))}return{group:t,masses:v,lanterns:n,climbers:f,beds:p,signs:i,bulbs:r}}function cc(){return{stucco:Ka(),stuccoWarm:Ka(new Pe(1,.97,.92),"stuccoWarm"),painted:ri(),glass:ui(),timber:Zo(new Pe(.3,.15,.07),"timber"),timberDark:Zo(new Pe(.16,.085,.045),"timberDark"),timberBench:Zo(new Pe(.11,.07,.045),"timberBench"),ironGreen:ra(new Pe(.035,.085,.055),"ironGreen"),ironBlack:ra(new Pe(.018,.018,.02),"ironBlack"),terracotta:ci(),rubber:li(),roof:fi(),leaves:Fs("leaves",.72),bracts:Fs("bracts",.6),fronds:Fs("fronds",.5),bark:ia(),palmBark:ia(new Pe(.24,.19,.13),"palmbark"),pot:di(),ceramicBlue:ms(null,new Pe(.55,.62,.78),"ceramicBlue"),ceramicWhite:ms(null,new Pe(.8,.8,.76),"ceramicWhite"),coping:pi(),steel:gi(),poolTile:xi(),awning:hi(),lantern:Za(7),lanternPane:bi(),bulb:Za(55),foliageCore:mi(),brass:vi(),lawnLime:Ue({key:"elena-rim",surface:`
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
}`}),lawn:Ue({key:"elena-turf",uniforms:{uPoolPlan:{value:qn()}},surface:`
${Gn}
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
}`}),cushion:eo(new Pe(.72,.68,.6),"cushion"),lounger:eo(new Pe(.75,.74,.72),"loungerframe"),lifeRing:eo(new Pe(.75,.12,.06),"lifering"),lifeRingWhite:eo(new Pe(.8,.8,.78),"liferingw"),soil:eo(new Pe(.12,.08,.05),"soil"),timberGreen:Zo(new Pe(.035,.11,.06),"timberGreen"),coir:yi(),hose:eo(new Pe(.03,.22,.06),"hose"),soilMound:Mi()}}function lc(e,o,t){const{water:a,id:s}=o,r=new Le,n=new Le,f=new Le;f.horizontal(a,Kr);const p=a.map(([i,d],c)=>{const[v,u]=a[(c+a.length-1)%a.length],[h,x]=a[(c+1)%a.length],w=Math.hypot(x-u,h-v);return(g,b)=>[i+(x-u)*g/w,b,d-(h-v)*g/w]});let l=0;for(let i=0;i<a.length;i++){const d=(i+1)%a.length,c=p[i],v=p[d],u=l+Math.hypot(a[i][0]-a[d][0],a[i][1]-a[d][1]);n.quadUV(c(0,-.4),v(0,-.4),v(0,0),c(0,0),[l,-.4],[u,-.4],[u,0],[l,0]);const h=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let x=1;x<h.length;x++){const w=h[x-1],g=h[x];r.quadUV(c(...w),v(...w),v(...g),c(...g),[l,0],[u,0],[u,.03],[l,.03])}l=u}for(const[i,d,c]of[[n,t.poolTile,"mosaic"],[r,t.coping,"coping"],[f,wi(o),"water"]]){const v=new je(i.build(),d);v.name=s+"-"+c,v.receiveShadow=!0,v.castShadow=c==="coping",e.add(v)}}function fc(e,o){const t=new Bt;t.name="pool-gardens";const a=[];for(const c of o)lc(t,c,e);const s=[],r=(c,v=.022)=>{const u=new wa(c.map(h=>new B(...h)));s.push(new xa(u,c.length*7,v,10,!1))},n=(c,v)=>{s.push(new Ut(.055,.07,.028,16).translate(c,.014,v))};function f(c,v,u){const[h,x]=u,w=v[0]-c[0],g=v[1]-c[1],b=Math.hypot(w,g);for(const M of[-1,1]){const[P,D]=M<0?c:v,z=h+w*M/2,y=x+g*M/2;n(P,D),r([[P,0,D],[P,.59,D],[(P+z)/2,.79,(D+y)/2],[z,.56,y],[z,-.96,y]]),a.push({x:P,z:D,r:.09})}for(const M of[-.12,-.44,-.76])s.push(new qo(b,.028,.1).rotateY(-Math.atan2(g,w)).translate(h,M,x))}for(const c of o)for(const v of c.ladders??[])f(...v);for(const{steps:c}of o){if(!c)continue;const{start:[v,u],forward:[h,x]}=c;for(const w of[-.35,.35]){const g=(M,P)=>[v+M*h-w*x,P,u+M*x+w*h],b=g(-.35,0);n(b[0],b[2]),r([b,g(-.35,.68),g(-.21,.86),g(.12,.8),g(.95,.39),g(1.11,.21),g(1.11,-.74)]),a.push({x:b[0],z:b[2],r:.08})}}for(const[c,v]of o.flatMap(u=>u.showers??[]))n(c,v),r([[c,0,v],[c,1.8,v],[c-.03,1.99,v],[c-.19,2.13,v],[c-.33,2.13,v],[c-.36,2.09,v]],.024),s.push(new Ut(.031,.068,.046,20).translate(c-.36,2.07,v)),s.push(new Ut(.027,.03,.07,16).rotateZ(Math.PI/2).translate(c-.041,1.04,v)),a.push({x:c,z:v,r:.07});const p=[],l=[];for(const[c,v]of o.flatMap(u=>u.covers??[]))p.push(new Ut(.14,.14,.008,48).translate(c,.004,v)),l.push(new Ut(.012,.012,.003,12).translate(c+.08,.009,v));for(const[c,v]of o.flatMap(u=>u.drains??[])){const u=new Le;u.box(c-.19,0,v-.19,c+.19,.006,v+.19),p.push(u.build()),l.push(new Ut(.15,.15,.006,48).translate(c,.009,v));for(const h of[.054,.079,.104,.129])s.push(new io(h,.004,6,48).rotateX(Math.PI/2).translate(c,.013,v));for(let h=0;h<4;h++)s.push(new qo(.27,.005,.008).rotateY(h*Math.PI/4).translate(c,.014,v));s.push(new Ut(.042,.042,.01,24).translate(c,.015,v))}for(const[c,v]of[[p,e.coping],[l,e.ironBlack]]){if(!c.length)continue;const u=new je(K0(c),v);u.receiveShadow=!0,t.add(u)}const i=[],d=[];for(const{centre:c,rings:v}of o)for(const[u,h]of v??[]){const x=Math.atan2(c[0]-u,c[1]-h);n(u,h),s.push(new Ut(.025,.031,1.23,12).translate(u,.615,h));const w=g=>g.translate(0,0,.104).rotateY(x).translate(u,.92,h);s.push(new qo(.042,.04,.21).rotateY(x).translate(u+.08*Math.sin(x),1.135,h+.08*Math.cos(x))),i.push(w(new io(.287,.064,14,56)));for(let g=0;g<4;g++)d.push(w(new io(.287,.066,14,6,.32).rotateZ(g*Math.PI/2-.16))),d.push(w(new io(.351,.006,6,16,Math.PI/2).rotateZ(g*Math.PI/2)));a.push({x:u,z:h,r:.13})}for(const[c,v]of[[s,e.steel],[i,e.lifeRing],[d,e.lifeRingWhite]]){if(!c.length)continue;const u=new je(K0(c),v);u.castShadow=u.receiveShadow=!0,t.add(u)}return{group:t,obstacles:a}}function uc(e){const{group:o,obstacles:t}=fc(e,[ks,zs]),a=new Le,s=new Le;a.box(-.55,0,-.45,.55,.51,.45),a.box(-.575,.51,-.475,.575,.57,.475);for(const r of[-1,1]){const n=r*.265;s.box(n-.235,.048,.45,n+.235,.477,.454);for(let f=0;f<10;f++)a.box(n-.228,.062+.04*f,.454,n+.228,.09+.04*f,.472);s.box(n-.02,.38,.471,n+.02,.42,.485)}for(const[r,n]of[[a,e.painted],[s,e.ironBlack]]){const f=new je(r.build(),n);f.position.set(-171.28,0,19.6),f.rotation.y=40.1*Math.PI/180,f.castShadow=f.receiveShadow=!0,o.add(f)}return t.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:t}}function hc(e,o){const a=Math.max(96,Math.round(512/o*.22)),s=document.createElement("canvas");s.width=512,s.height=a;const r=s.getContext("2d");r.fillStyle="#e9e6dc",r.fillRect(0,0,512,a);const n=Math.max(1,Math.round(o/.15));r.strokeStyle="rgba(120,120,110,0.55)",r.lineWidth=2;for(let p=1;p<n;p++)r.beginPath(),r.moveTo(p/n*512,0),r.lineTo(p/n*512,a),r.stroke();if(r.strokeStyle="#1d3f8f",r.lineWidth=a*.06,r.strokeRect(a*.07,a*.07,512-a*.14,a-a*.14),r.fillStyle="#1d3f8f",r.font="600 "+Math.round(a*.5)+"px Georgia, 'Times New Roman', serif",r.textAlign="center",r.textBaseline="middle",r.fillText(e,512/2,a*.54,512*.86),e==="CALLE ELENA 18 36"){r.clearRect(0,0,512,a);let p=0;for(const l of e.split(" ")){const i=l.length*34;r.fillStyle="#14181e",r.fillRect(p,15,i,66),r.fillStyle="#faf9ed",r.font="bold 44px Georgia, serif",r.fillText(l,p+i/2,50,i-6),p+=i+12}}if(e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const p=e.includes("MIGUEL"),l=512/e.length;r.clearRect(0,0,512,a),r.font="bold "+Math.round(a*.81)+"px Georgia, serif",[...e].forEach((i,d)=>{i!==" "&&(r.fillStyle=p?"#181923":"#fffced",r.fillRect(d*l+1,0,l-2,a),r.fillStyle=p?"#fffced":"#171827",r.fillText(i,(d+.5)*l,a*.54,l-5))})}const f=new ga(s);return f.colorSpace=xn,f.anisotropy=4,f}function ko(e,o=18){return new yn(e.map(([t,a])=>new yt(t,a)),o)}function dc(e,o){const t=new Bt;t.name="props";const a=[],s=[];for(const w of o.signs){const g=w.text.length<=3?.18:.22,b=new bn(w.w,g),M=ms(hc(w.text,w.w),new Pe(.8,.8,.76),"sign-"+w.text.replace(/\s/g,"")),P=new je(b,M);P.position.set(w.x+w.nx*.012,w.y,w.z+w.nz*.012),P.lookAt(w.x+w.nx,w.y,w.z+w.nz),t.add(P)}const r=ko([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),n=ko([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),f=ko([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),p=ko([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),l=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],i=ko(l,32),d=i.getIndex().array,c=(l.length-1)*6,v=[],u=[];for(let w=0;w<d.length;w+=c){const g=w+c;v.push(...d.subarray(w,g-6)),u.push(...d.subarray(g-6,g))}i.setIndex(v.concat(u)),i.clearGroups(),i.addGroup(0,v.length,0),i.addGroup(v.length,u.length,1);const h=Ue({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${ge.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${ye.ox},${ye.oz}), vec2(${ye.cx},${ye.cz})));
      float grain = vnoise(wp * 135.);
      float patchiness = fbm3(wp * vec3(12.,17.,12.)) + .19*(grain-.5);
      // Dry salt blooms concentrate on the lower south wall of the pot.
      float lime = smoothstep(.58,.70,patchiness + .054*south - .41*height);
      vec3 clay = vec3(.30,.086,.041) * (.72 + .42*patchiness + .12*grain);
      s.albedo = mix(clay, vec3(.65,.53,.41), lime * mix(.15,.87,south));
      float lip = smoothstep(.411,.428,height) - smoothstep(.43,.447,height);
      float shade = .43 + .57*smoothstep(.025,.135,height);
      shade *= (1. - .33*lip) * (1. - .30*smoothstep(.37,.49,height));
      s.albedo *= shade * mix(.76,.54,south);
      s.rough = .87;
      s.height = grain*.001 + lime*.0013;
      return s;
    }`}),x=(w,g,b,M,P="none",D=!1,z=0)=>{const y=z?new je(i,[h,e.soil]):new je(D?f:M?r:n,D?e.ceramicBlue:e.pot);z&&!M&&y.scale.set(.66,.64,.66),y.position.set(w,g+(z?.012*(M?1:.7):.03),b);const C=new je(p,z?h:e.pot);C.position.set(w,g,b),C.scale.setScalar(M?1:.7),C.receiveShadow=!0,t.add(C),y.rotation.y=w*3.1,y.castShadow=!0,y.receiveShadow=!0,t.add(y);const I=M?.5:D?.55:.31;a.push({x:w,y:g+I+(z&&M?.47-z*.055:M?.45:.26),z:b,r:z&&M?.46:M?.48:.28,n:M?520:180,flower:P,hall:!!z}),s.push({x:w,z:b,r:M?.38:.25})};for(const w of[-1,1]){const[g,b]=$(ye,8.25,w);x(g,ge,b,!0,"none",!1,w)}for(const[w,g]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[b,M]=$(ye,w,g);x(b,ge,M,!1,"none",!1,Math.sign(g));for(let P=0;P<3;P++){const[D,z]=$(ye,w+.24*P,g);a.push({x:D,y:ge+.81+P*.23+(g>0?.12:0),z,r:.34+.03*P,n:235,hall:!0})}}for(const[w,g,b]of[[1.78,-at+.35,!0],[1.68,at-.35,!0],[5.6,-at+.3,!1]]){const[M,P]=$(wt,w,g);x(M,Fe,P,b,"none",!b)}for(const w of[-1,1]){const[g,b]=$(dt,jt-1.72,w*.86);x(g,Fe,b,!1,"red")}for(const[w,g]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])x(w,0,g,!1,"red");{const w=new Le,[g,b]=$(wt,5.75,at-.28),M=wt.ax,P=wt.az;for(let z=-2;z<=2;z++)w.obox(g+wt.cx*z*.082,b+wt.cz*z*.082,M,P,1.5,.074,.42,.46);for(const z of[.55,.67,.79])w.obox(g+wt.cx*.17,b+wt.cz*.17,M,P,1.5,.045,z,z+.105);for(const z of[-.65,.65])w.obox(g+M*z,b+P*z,M,P,.06,.4,0,.42),w.obox(g+M*z+wt.cx*.17,b+P*z+wt.cz*.17,M,P,.05,.05,.42,.9);const D=new je(w.build().translate(0,Fe,0),e.timberBench);D.castShadow=!0,D.receiveShadow=!0,t.add(D),s.push({x:g+M*.5,z:b+P*.5,r:.35},{x:g-M*.5,z:b-P*.5,r:.35})}return{group:t,balls:a,obstacles:s}}const pc=`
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
}`,vc=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function mc(e){const o=new Bt;o.name="motes";const t=[];for(const s of e){const r=new Float32Array(s.n*3),n=new Float32Array(s.n*4);for(let u=0;u<s.n;u++)n[u*4]=Math.random(),n[u*4+1]=Math.random(),n[u*4+2]=Math.random(),n[u*4+3]=Math.random();const f=new c0;f.setAttribute("position",new Ca(r,3)),f.setAttribute("aSeed",new Ca(n,4));const p=s.a1-s.a0,l=s.c1-s.c0,i=new ma({vertexShader:pc,fragmentShader:vc,uniforms:{uTime:Te.uTime,uSunColor:Te.uSunColor,tShadow:{value:null},uShadowMat:{value:new o0},uBoxMin:{value:new B(0,s.y0,0)},uBoxSize:{value:new B(p,s.y1-s.y0,l)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:P1,depthWrite:!1,transparent:!0}),d=new D1(f,i);d.frustumCulled=!1;const[c,v]=$(s.f,s.a0,s.c0);d.matrixAutoUpdate=!1,d.matrix.makeBasis(new B(s.f.ax,0,s.f.az),new B(0,1,0),new B(s.f.cx,0,s.f.cz)),d.matrix.setPosition(c,0,v),d.renderOrder=20,o.add(d),t.push(i)}return{group:o,bind:(s,r)=>{const n=s.shadow.map;for(const f of t)f.uniforms.tShadow.value=n?n.texture:null,f.uniforms.uShadowMat.value.copy(s.shadow.matrix),f.uniforms.uPx.value=r,f.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,f.visible=!!n}}}async function gc(e,o,t){const a=new Bt;a.name="world";const s=cc(),r=()=>new Promise(E=>setTimeout(E,0));o(.05,"Laying the terracotta");const n=ii(Pi(Ei)),f=new je(_i(On),n);f.receiveShadow=!0,f.name="ground",a.add(f);{const E=new c0,W=[[1,Lt,-ze,.12],[Ct.level.rampLength,Lt,.12,ze],[Lt,mt.a1,-mt.hw,mt.hw],[zt.a0,zt.a1+.3,-1.7,zt.hw]],Y=[],de=[];for(const[Ie,Ve,it,ct]of W){const Xe=Y.length/3;for(const[Ke,X]of[[Ie,it],[Ve,it],[Ve,ct],[Ie,ct]]){const[Ge,_e]=$(ye,Ke,X);Y.push(Ge,ge,_e)}de.push(Xe,Xe+2,Xe+1,Xe,Xe+3,Xe+2)}if(E.setAttribute("position",new pt(Y,3)),E.setAttribute("normal",new pt(Y.map((Ie,Ve)=>Ve%3===1?1:0),3)),E.setAttribute("uv",new pt(new Array(Y.length/3*2).fill(0),2)),E.setIndex(de),E.computeVertexNormals(),E.getAttribute("normal").getY(0)<0){for(let Ie=0;Ie<de.length;Ie+=3)[de[Ie+1],de[Ie+2]]=[de[Ie+2],de[Ie+1]];E.setIndex(de),E.computeVertexNormals()}const Se=new je(E,n);Se.receiveShadow=!0,a.add(Se)}await r();const p=new Le,l=(E,W,Y,de,Me,Se,Ie=Se)=>{const Ve=(it,ct,Xe)=>{const[Ke,X]=$(E,it,ct);return[Ke,Xe,X]};p.quad(Ve(W,de,Se),Ve(W,Me,Se),Ve(Y,Me,Ie),Ve(Y,de,Ie))},i=-1.075;l(bt,0,Gt,i,.02,0,Fe);const[d,c]=$(bt,0,i),[v,u]=$(bt,Gt,i),h=[-bt.cx,0,-bt.cz];p.tri(p.vertex([d,0,c],h,0,0),p.vertex([v,Fe,u],h,Gt,Fe),p.vertex([v,0,u],h,Gt,0)),R0.forEach((E,W)=>l(bt,E,R0[W+1]??Gt,.02,.77,Fe*(W+1)/R0.length)),a.add(Vi(s,n)),a.add(Wi(s)),a.add(Ii(s,n)),a.add(ji(s,t.foliageDensity)),l(bt,Gt,kn,-1.12,1.12,Fe);const x=(E,W=!1)=>{const Y=Ie=>Be(bt,...$(wt,Ie,E))[1],de=W?Tt:(-1.12-Y(0))/(Y(1)-Y(0)),[Me,Se]=$(wt,de,E);return[Me,Fe+(W?.001:0),Se]};p.quad(x(-at),x(at),x(at,!0),x(-at,!0)),l($t,0,$e.end,-.64,$e.across[0],0,.5),$e.risers.forEach((E,W)=>l($t,E+N0,$e.risers[W+1]??$e.end,$e.across[0],$e.across[1],.5*(W+1)/$e.risers.length)),a.add($i(s));const w=t0.find(E=>E.id==="miguel-inner");for(let E=1;E<w.pts.length;E++){const[W,Y]=w.pts[E-1],[de,Me]=w.pts[E],Se=gt([W,Y],[de-W,Me-Y]);l(Se,-.07,Math.hypot(de-W,Me-Y)+.07,-1.15,1.15,Fe+5e-4*E)}const g=(E,W)=>{const[Y,de]=$(dt,-.35,E);if(W)return[Y,Fe+.002,de];const Se=(-1.5-Be(kt,Y,de)[1])/(dt.ax*kt.cx+dt.az*kt.cz);return[Y+dt.ax*Se,Fe,de+dt.az*Se]};p.quad(g(-1.27,!0),g(1.27,!0),g(1.27,!1),g(-1.27,!1)),In.draw(p);const b=new je(p.build(),n);b.receiveShadow=!0,b.name="cervantes-upper-lane",a.add(b),o(.2,"Raising the walls");const M=ic(s);M.signs.push(...Q1),a.add(M.group),a.add(ki(s,t.foliageDensity,!1)),await r(),o(.45,"Filling the pools");const P=uc(s);a.add(P.group);const D=dc(s,M);a.add(D.group),await r();const z=[...P.obstacles,...D.obstacles],y=(E,W)=>{const[Y,de]=Be(ye,E,W);if(Y>=mt.a1-.34&&Y<=zt.a1&&Math.abs(de)<zt.hw)return!1;const Me=Y>Lt-.55?1.15:ze;let Se=Y>=-1.38&&Y<mt.a1-.34&&Math.abs(de)<Me-.22;if(oa(Y,de,.22)&&(Se=!0),Y>=0&&Y<mt.a1&&Math.abs(de)<ze&&!Se)return!1;for(const We of t0){const et=I0(We,E,W);et.d<=We.hw-.05&&et.s>=We.walk[0]&&et.s<=We.walk[1]&&(Se=!0)}if(!Se)for(const We of At)Wt(We,E,W,-.22)&&(Se=!0);!Se&&E>Re.x0+.25&&E<Re.x1&&W>Re.z0+.25&&W<Re.z1-.25&&(Se=!0),!Se&&E>-137.65&&E<-119.7&&W>85.8&&W<99.3&&(Se=ta(E,W)||E>-137.58+Math.max(0,W-89.43)*.45&&E<-121&&W>86.3&&W<98);const[Ie,Ve]=Be(No,E,W);Ie>=-.56&&Ie<j0-.22&&Math.abs(Ve)<.31&&(Se=!0);const[it,ct]=Be($t,E,W);if(it>=0&&it<$e.end&&(ct<-.6||ct>$e.across[1])&&Math.abs(ct)<1.4||it>2.4&&it<3.7&&Math.abs(ct)>.61&&Math.abs(ct)<1.4||(Se=V1(E,W)||jr(E,W)||La(E,W)||(Y1(E,W)??Se),N1(E,W)||!Se&&!F1(E,W))||W>89&&W<101&&E<-134&&E>-140&&(g0(E,W,la)||G1(E,W,la)<.22))return!1;const[Xe,Ke]=Be(dt,E,W);if(Xe>jt-1.39&&Xe<jt-.78&&Math.abs(Ke)>.8&&Math.abs(Ke)<1.8||Xe>-.78&&Xe<.1&&Math.abs(Ke)>.63&&Math.abs(Ke)<1.9)return!1;const[X,Ge]=Be(Mt,E,W);if(X>-1&&X<.4&&Math.abs(Ge)>.51&&Math.abs(Ge)<3.9)return!1;const[_e,ft]=Be(wt,E,W);if(Math.abs(_e-Tt+.15)<.36&&Math.abs(ft)>.9&&Math.abs(ft)<at+.3||_e>Yt-.48&&_e<Yt+.15&&Math.abs(ft)>1.14&&Math.abs(ft)<1.94||Or(E,W,.38)||Hr(E,W,.38))return!1;for(const We of z)if(Math.hypot(E-We.x,W-We.z)<We.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const C=Zi(s,M,t.foliageDensity,(E,W,Y)=>fa(E,W,Y),D.balls);a.add(C.group);const I=Ai(C.group,s,t.foliageDensity);for(const E of C.obstacles)z.push(E);await r();const H=[];for(const E of M.lanterns.filter(W=>W.hanging)){const W=new E1(16761993,1.3,6.5,2);W.position.set(E.x,E.y-.9,E.z),W.castShadow=!1,a.add(W),H.push(W)}const Q=[];{const[E,W]=$(ye,Lt/2,0);Q.push([E,W,ye.ax,ye.az,Lt/2,ze,x0,2.4]);const[Y,de]=$(wt,(Tt+Yt)/2,0),[Me,Se]=$(dt,jt/2,0);Q.push([Me,Se,dt.ax,dt.az,jt/2,1.27,e0,1.5]),Q.push([Y,de,wt.ax,wt.az,(Tt-Yt)/2,at,e0,2.2])}vo("covered passages",Q.length,Te.uCoverA.value.length),Q.forEach((E,W)=>{Te.uCoverA.value[W].set(E[0],E[1],E[2],E[3]),Te.uCoverB.value[W].set(E[4],E[5],E[6],E[7])});const V=Q.map(E=>({cx:E[0],cz:E[1],ax:E[2],az:E[3],halfLen:E[4]+1.2,halfWidth:E[5]+.2,height:E[6]+.2,density:.2}));{const E=mt.a0,W=zt.a1,[Y,de]=$(ye,(E+W)/2,0);V.push({cx:Y,cz:de,ax:ye.ax,az:ye.az,halfLen:(W-E)/2,halfWidth:mt.hw+.2,height:3.6,density:.18})}vo("shaft air boxes",V.length,vt.air);const j=(E,W)=>{for(const Y of Q){const de=E-Y[0],Me=W-Y[1],Se=de*Y[2]+Me*Y[3],Ie=-de*Y[3]+Me*Y[2];if(Math.abs(Se)<Y[4]&&Math.abs(Ie)<Y[5]+.1)return Math.min(1,(Y[4]-Math.abs(Se))/2)}return 0},pe=(E,W)=>{for(const Me of Bn.mats){const Se=E-Me.x,Ie=W-Me.z,Ve=Math.cos(Me.angle),it=Math.sin(Me.angle);if(Math.abs(Ve*Se+it*Ie)<Me.along&&Math.abs(-it*Se+Ve*Ie)<Me.across)return"pebble"}const[Y,de]=Be(ye,E,W);if(oa(Y,de)&&Math.abs(de)>ze)return"tile";if(Y>0&&Y<1.65&&de>.12&&de<ze)return"rubber";for(const Me of At)if(Wt(Me,E,W)&&Me.kind===2)return"glaze";if(La(E,W)&&zn(E,W)[0]>=.15)return"tile";if(ta(E,W)||W>85&&E>-139)return"deck";for(const Me of t0)if(I0(Me,E,W).d<Me.hw&&Me.kind===2)return"glaze";return"tile"},ne=mc([{f:ye,a0:.2,a1:Lt,c0:-ze+.05,c1:ze-.05,y0:ge+.1,y1:x0-.1,n:1400},{f:ye,a0:Lt,a1:zt.a1,c0:-1.7,c1:zt.hw,y0:ge+.1,y1:3.3,n:1600}]);a.add(ne.group),e.add(a),o(1,"Ready");const le=[...C.emitters,{x:aa[0],z:aa[1],kind:"pool"},{x:sa[0],z:sa[1],kind:"pool"}];return{group:a,sections:I,mats:s,arch:M,walkable:y,groundY:Ln,surfaceAt:pe,coverAt:j,airs:V,lights:H,emitters:le,motes:ne}}const wc=2.1,fn=3.8,xc=.75;class bc{constructor(o){ee(this,"x",0);ee(this,"z",0);ee(this,"yaw",0);ee(this,"pitch",0);ee(this,"eye",1.62);ee(this,"y",0);ee(this,"vx",0);ee(this,"vz",0);ee(this,"phase",0);ee(this,"crouchT",0);ee(this,"yawVel",0);ee(this,"dip",0);ee(this,"lastGround",0);ee(this,"onStep",null);ee(this,"speed",0);this.env=o}teleport(o,t,a,s,r){this.x=o,this.z=t,this.yaw=a*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,t),this.y=r!==void 0?r-this.eye:this.lastGround}update(o,t,a){var D;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(o,.001)*.15;const s=t.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,o*8);const r=t.crouch?xc:t.run?fn:wc,n=Math.sin(this.yaw),f=-Math.cos(this.yaw),p=Math.cos(this.yaw),l=Math.sin(this.yaw);let i=n*t.move.y+p*t.move.x,d=f*t.move.y+l*t.move.x;const c=Math.hypot(i,d);c>1&&(i/=c,d/=c);const v=i*r,u=d*r,h=c>.01?7:9;this.vx+=(v-this.vx)*Math.min(1,o*h),this.vz+=(u-this.vz)*Math.min(1,o*h);const x=this.x,w=this.z,g=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let z=0;z<g;z++){const y=this.vx*o/g,C=this.vz*o/g,I=this.x+y,H=this.z+C;this.env.walkable(I,H)?(this.x=I,this.z=H):this.env.walkable(I,this.z)?(this.x=I,this.vz*=.5):this.env.walkable(this.x,H)?(this.z=H,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const b=Math.hypot(this.x-x,this.z-w);this.speed=o>0?b/o:0;const M=this.env.groundY(this.x,this.z);Math.abs(M-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=M,this.y+=(M-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const P=this.phase;this.phase+=b*(t.run?2.15:2.6),Math.floor(P/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((D=this.onStep)==null||D.call(this,this.speed))}apply(o,t,a){const s=this.eye-(this.eye-1.05)*this.crouchT,r=t,n=Math.min(1,this.speed/fn),f=Math.abs(Math.sin(this.phase))*(.022+.03*n)*r*Math.min(1,this.speed/.6),p=Math.sin(this.phase)*.012*r*Math.min(1,this.speed/.6),l=Math.sin(a*1.6)*.004*r,i=Math.cos(this.yaw),d=Math.sin(this.yaw);o.position.set(this.x+i*p,this.y+s+f+l-this.dip*r,this.z+d*p),o.rotation.order="YXZ";const c=Ks.clamp(-this.yawVel*.012,-.05,.05)*r+Math.sin(this.phase*.5)*.004*r*n;o.rotation.set(this.pitch+Math.sin(a*.9)*.002*r,-this.yaw,c)}}function un(e,o,t=!1){const a=Math.floor(e.sampleRate*o),s=e.createBuffer(2,a,e.sampleRate);for(let r=0;r<2;r++){const n=s.getChannelData(r);let f=0,p=0,l=0;for(let i=0;i<a;i++){const d=Math.random()*2-1;t?(f=.99765*f+d*.099,p=.963*p+d*.2965,l=.57*l+d*1.0526,n[i]=(f+p+l+d*.1848)*.18):n[i]=d}}return s}function hn(e,o,t){const a=Math.floor(e.sampleRate*o),s=e.createBuffer(2,a,e.sampleRate);for(let r=0;r<2;r++){const n=s.getChannelData(r);for(let f=0;f<a;f++){const p=f/e.sampleRate;n[f]=(Math.random()*2-1)*Math.pow(1-p/o,3)*.5}for(const f of t){const p=Math.floor((f+r*.0031)*e.sampleRate);p<a&&(n[p]+=.6*(1-f/o))}}return s}class yc{constructor(o){ee(this,"ctx",null);ee(this,"master");ee(this,"dry");ee(this,"wetIn");ee(this,"wetOut");ee(this,"passageSend");ee(this,"courtSend");ee(this,"noise");ee(this,"pink");ee(this,"cicadas",[]);ee(this,"pools");ee(this,"poolGain");ee(this,"poolPanner");ee(this,"outside");ee(this,"nextSong",0);ee(this,"nextVoice",0);ee(this,"birds");ee(this,"whistle");ee(this,"enabled",!0);this.pools=o.filter(t=>t.kind==="pool"),this.birds=o.filter(t=>t.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const t=new o;this.ctx=t,t.resume(),this.noise=un(t,3),this.pink=un(t,6,!0);const a=t.createBiquadFilter();a.type="highpass",a.frequency.value=36;const s=t.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=t.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,t.currentTime,.18),this.master.connect(a).connect(s).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.outside=t.createGain(),this.outside.connect(this.dry),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const r=t.createConvolver();r.buffer=hn(t,.75,[.009,.018,.027,.041,.055]);const n=t.createConvolver();n.buffer=hn(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(r).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(n).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,t=1){const a=this.ctx.createBufferSource();return a.buffer=o,a.loop=!0,a.playbackRate.value=t,a.loopStart=Math.random()*.5,a.start(0,Math.random()*o.duration),a}panner(o,t,a,s=3,r=1.2){const n=this.ctx.createPanner();return n.panningModel="HRTF",n.distanceModel="inverse",n.refDistance=s,n.rolloffFactor=r,n.positionX.value=o,n.positionY.value=t,n.positionZ.value=a,n}beds(){const o=this.ctx;{const s=this.loop(this.pink,1),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.4;const n=o.createGain();n.gain.value=.016;const f=o.createOscillator();f.frequency.value=.07;const p=o.createGain();p.gain.value=.009,f.connect(p).connect(n.gain),f.start(),s.connect(r).connect(n).connect(this.outside)}for(const[s,r,n]of[[-214,8.3,.67],[-75,11.8,.84]]){const f=o.createBiquadFilter();f.type="lowpass",f.frequency.value=750,f.Q.value=-3;const p=o.createGain();p.gain.value=.037;const l=o.createOscillator();l.frequency.value=1/r;const i=o.createGain();i.gain.value=.022,l.connect(i).connect(p.gain);const d=o.createGain();d.gain.value=420,l.connect(d).connect(f.frequency),l.start(),this.loop(this.pink,n).connect(f).connect(p).connect(this.panner(s,0,250,85,.35)).connect(this.outside)}const t=this.birds,a=[];for(const s of t)a.every(r=>Math.hypot(r.x-s.x,r.z-s.z)>12)&&a.push(s);for(const s of a.slice(0,7)){const r=this.loop(this.noise,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=4200+Math.random()*2500,n.Q.value=6;const f=o.createGain();f.gain.value=0;const p=o.createOscillator();p.type="square",p.frequency.value=55+Math.random()*60;const l=o.createGain();l.gain.value=.5,p.connect(l).connect(f.gain),p.start();const i=o.createGain();i.gain.value=0;const d=this.panner(s.x,3.5,s.z,2.5,1.4);r.connect(n).connect(f).connect(i).connect(d),d.connect(this.dry),d.connect(this.wetIn),this.cicadas.push({g:i,p:d,x:s.x,z:s.z})}{const s=this.loop(this.noise,.5),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=600,r.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const n=o.createOscillator();n.frequency.value=.6;const f=o.createGain();f.gain.value=300,n.connect(f).connect(r.frequency),n.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),s.connect(r).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,t){const a=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const r=this.birds.filter(d=>{const c=Math.hypot(o-d.x,t-d.z);return c>5&&c<17}),n=r[Math.floor(Math.random()*r.length)]??this.birds[0];if(!n){this.nextSong=1/0;return}const f=this.panner(n.x,4.4,n.z,8,.65);f.connect(this.outside);const p=.91+Math.random()*.18;let l=a.currentTime+.04;const i=(d,c,v,u,h)=>{const x=a.createOscillator();x.setPeriodicWave(this.whistle);const w=d*(.9+Math.random()*.2);x.frequency.setValueAtTime(c*p,l),x.frequency.exponentialRampToValueAtTime(v*p,l+w*.32),x.frequency.exponentialRampToValueAtTime(u*p,l+w*.86),x.frequency.exponentialRampToValueAtTime(u*p*.92,l+w);const g=a.createGain();g.gain.setValueAtTime(0,l);const b=h*(2+Math.random()*.5);g.gain.linearRampToValueAtTime(b,l+.012),g.gain.exponentialRampToValueAtTime(b*.65,l+w*.62),g.gain.linearRampToValueAtTime(0,l+w),x.connect(g).connect(f),x.start(l),x.stop(l+w),l+=w+.008+Math.random()*.014};if(!s)i(.19,1740,2310,2100,.021),i(.1,2040,1790,1590,.016),l+=.08+Math.random()*.12,i(.13,1470,1690,2590,.019),Math.random()<.7&&i(.15,2610,2490,1780,.014);else{i(.095,2980,3550,2460,.012),l+=.1;const d=3+Math.floor(Math.random()*4);for(let c=0;c<d;c++){const v=3420-c*95;i(.062,v,v*1.15,v*.75,.012-c*.001)}}this.nextSong=l+2.2+Math.random()*4.8}step(o,t,a){if(!this.ctx||!this.enabled)return;const s=this.ctx,r=s.currentTime,n=s.createBufferSource();n.buffer=this.noise;const f=s.createBiquadFilter(),p=s.createBiquadFilter(),l=s.createGain(),i=(a?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let d=.06;switch(o){case"glaze":f.type="bandpass",f.frequency.value=3200,f.Q.value=1.5,d=.09;break;case"pebble":f.type="bandpass",f.frequency.value=2200,f.Q.value=.6,d=.12;break;case"rubber":f.type="lowpass",f.frequency.value=320,f.Q.value=.7,d=.08;break;case"deck":f.type="bandpass",f.frequency.value=1500,f.Q.value=1,d=.05;break;default:f.type="bandpass",f.frequency.value=2400,f.Q.value=1.1,d=.06}if(p.type="peaking",p.frequency.value=350,p.gain.value=8,l.gain.setValueAtTime(0,r),l.gain.linearRampToValueAtTime(.32*i,r+.004),l.gain.exponentialRampToValueAtTime(.001,r+d),n.playbackRate.value=.94+Math.random()*.12,n.connect(f).connect(p).connect(l),l.connect(this.dry),l.connect(this.wetIn),n.start(r,Math.random()*2,d+.02),o==="pebble")for(let c=1;c<3;c++){const v=s.createBufferSource();v.buffer=this.noise;const u=s.createGain();u.gain.setValueAtTime(0,r+c*.025),u.gain.linearRampToValueAtTime(.12*i,r+c*.025+.003),u.gain.exponentialRampToValueAtTime(.001,r+c*.025+.04),v.connect(f),v.connect(u).connect(this.dry),v.start(r+c*.025,Math.random()*2,.05)}}update(o,t,a,s,r,n){if(!this.ctx)return;const f=this.ctx,p=f.listener,l=f.currentTime;p.positionX&&(p.positionX.setTargetAtTime(o,l,.05),p.positionY.setTargetAtTime(t,l,.05),p.positionZ.setTargetAtTime(a,l,.05),p.forwardX.setTargetAtTime(Math.sin(s),l,.05),p.forwardY.value=0,p.forwardZ.setTargetAtTime(-Math.cos(s),l,.05),p.upX.value=0,p.upY.value=1,p.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*r,l,.3),this.courtSend.gain.setTargetAtTime(.25*(1-r),l,.3),this.cicadas.forEach((c,v)=>{const u=Math.max(0,Math.sin(n*(.09+v*.013)+v*2.1));c.g.gain.setTargetAtTime(.019*u*u*(1-.6*r),l,.5)});let i=1/0,d;for(const c of this.pools){const v=Math.hypot(o-c.x,a-c.z);v<i&&(i=v,d=c)}d&&(this.poolPanner.positionX.value=d.x,this.poolPanner.positionZ.value=d.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-i/14),l,.4),this.outside.gain.setTargetAtTime(1-r*.59,l,.32),this.enabled&&l>=this.nextSong&&this.song(o,a)}}const Qn=gt([-100.46,74.56],[45.08,-26.42]),Mc=(e,o)=>$(Qn,e,o),Lc=(e,o)=>Be(Qn,e,o),Sc={x0:-125,x1:-46,z0:38,z1:154};function oo(e,o,t,a,s,r,n){const[f,p]=Mc(a,s);return{id:e,label:o,photo:"IMG_"+t,x:f,z:p,yaw:r,pitch:n,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const ts=[oo("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),oo("E2A","Eva · pool gate",2504,.045,0,239.6,-12),oo("E2B","Eva · bench",2727,38.4,0,235,-20),oo("E2C","Teodoro · inland",2493,0,40,329.6,-15),oo("E2D","Eva · paving",2732,18.8,0,218,-45),oo("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[os,dn]=n1.find(e=>e.id==="jorge").points,kc=gt([os[0],os[1]],[dn[0]-os[0],dn[1]-os[1]]),zc=(e,o)=>$(kc,e,o),Pc={x0:-140,x1:-15,z0:100,z1:198};function so(e,o,t,a,s,r,n,f){const[p,l]=zc(a,s);return{id:e,label:o,photo:"IMG_"+t,x:p,z:l,yaw:r,pitch:n,fov:62,note:f}}const ss=[so("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),so("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),so("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),so("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),so("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),so("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],Dc=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),Ec=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],Ac={x0:-130,x1:49,z0:90,z1:245},as=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...Ec,...Dc],st=e=>document.getElementById(e);function zo(e,o){st("loader-bar").style.width=Math.round(e*100)+"%",st("loader-text").textContent=o}function da(e){const o=st("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",st("loader").hidden=!0}const Tc=()=>new Promise(e=>requestAnimationFrame(()=>e()));function Cc(e,o){if(Wt(At[1],e,o)||Wt(At[2],e,o))return"Calle Elena · covered walkway";if(Wt(At[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>Re.x0&&e<Re.x1&&o>Re.z0&&o<Re.z1)return"North pool";let t="",a=9;for(const s of t0){const r=I0(s,e,o).d;r<a&&(a=r,t=s.name)}return t}async function Gc(){var S;const e=ir(),o=as.find(m=>{var k;return m.id===((k=e.cam)==null?void 0:k.toUpperCase())}),t=ts.find(m=>{var k;return m.id===((k=e.cam)==null?void 0:k.toUpperCase())}),a=ss.find(m=>{var k;return m.id===((k=e.cam)==null?void 0:k.toUpperCase())}),s=t?ts[0]:a?ss[0]:o?as[0]:ea[0];!t&&!o&&!a&&Ti();{const m=new URLSearchParams(location.search);m.get("el")&&(fo.el=Number(m.get("el"))),m.get("az")&&(fo.az=Number(m.get("az")))}Mo&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const r=st("view"),n=new Ja(e.time?{time:e.time}:{});e.quality?n.value.quality=e.quality:Mo&&!localStorage.getItem("villacana-pilot-settings-v2")&&(n.value.quality=Ja.defaultQuality(!0)),(e.cam||!e.hud)&&(n.value.flashlight=!1);let f;try{f=new Er(r,()=>n.value)}catch(m){da("WebGL 2 is required. "+m.message);return}if(!f.caps.webgl2||!f.caps.halfFloat){da("This browser lacks WebGL 2 with half-float render targets.");return}f.debug=e.debug;const p=f.renderer,l=new va,i=new A1(62,16/9,.05,400);l.add(i),zo(.05,"Lighting the sky");const d=new Ir(p);l.add(d.dome);const c=new T1(16777215,1);c.castShadow=!0,l.add(c,c.target),f.sun=c;const v=new C1(16773596,0,22,.42,.55,1.6);v.position.set(.12,-.18,0),v.target.position.set(0,-.3,-4),i.add(v,v.target);let u=s.shafts??1;f.viewEV=s.ev??0;let h=ja(n.value.time);const x=()=>{h=ja(n.value.time),c.color.copy(h.colour),c.intensity=Te.uSunIntensity.value,f.sunColor.copy(h.colour).multiplyScalar(Te.uSunIntensity.value/7),f.shaftGain=(n.value.time==="golden"?3.45:1)*u,f.flare=n.value.time==="midday"?.5:1,Ci(c,h.dir,O0[n.value.quality].shadowSize,t?Sc:a?Pc:o&&Ac),p.shadowMap.needsUpdate=!0,d.refreshEnvironment(l);const m=Math.max(.1,Math.sin(h.sun.elevation*Math.PI/180)),k=Te.uSunIntensity.value*Math.pow(m,.6)*.42*(1+.9*Te.uSkyWarm.value);Te.uGroundBounce.value.setRGB(h.colour.r*.4*k,h.colour.g*.26*k,h.colour.b*.17*k)},w=O0[n.value.quality];f.setQuality(w);const g=()=>Math.min(window.devicePixelRatio||1,2),b=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],M=()=>{const[m,k]=b();f.fit(m,k,e.w?1:g()),i.aspect=m/k,i.fov=m<k?78:62,i.updateProjectionMatrix()};M(),x(),zo(.15,t?"Building Eva and Teodoro":a?"Building Calle Jorge":o?"Building the Paseo":"Building Calle Elena"),await Tc();const P=t||a||o?null:Gi().catch(m=>(console.warn("Miguel banana unavailable",m),null)),D=t?(await Es(async()=>{const{buildEva:m}=await import("./index-SHK218R9.js");return{buildEva:m}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildEva(l):a?(await Es(async()=>{const{buildJorge:m}=await import("./index-B-zLHcZC.js");return{buildJorge:m}},__vite__mapDeps([9,1,7,3,10,11,4,5,6,8]),import.meta.url)).buildJorge(l):o?await(await Es(async()=>{const{buildCoast:m}=await import("./index-jbVCI9C3.js");return{buildCoast:m}},__vite__mapDeps([12,1,13,7,3,11,4,14,15,5,6,8]),import.meta.url)).buildCoast(l):await gc(l,(m,k)=>zo(.15+.7*m,k),w),z=await P;z&&((S=D.group.getObjectByName("W1"))==null||S.add(z)),f.setAirBoxes(D.airs),p.shadowMap.needsUpdate=!0;const y=new bc({walkable:D.walkable,groundY:D.groundY});function C(m=!1){var k;(k=D.sections)!=null&&k.update(y.x,y.z,m)&&(p.shadowMap.needsUpdate=!0)}const I=new yc(D.emitters);I.setEnabled(n.value.sound);const H=t??a??o??rr(e.cam),Q=(m,k=!0)=>{y.teleport(m.x,m.z,m.yaw,m.pitch,m.y),C(!0);const A=m.time??"golden";k&&(f.viewEV=m.ev??0);const _=m.sunEl??NaN,T=m.sunAz??NaN,R=k?m.warm??0:Te.uSkyWarm.value,L=!(Object.is(C0.el,_)&&Object.is(C0.az,T))||R!==Te.uSkyWarm.value;if(Te.uSkyWarm.value=R,k&&(u=m.shafts??1,f.shaftGain=(n.value.time==="golden"?3.45:1)*u,C0.el=_,C0.az=T),k&&(!e.time&&n.value.time!==A||L)){e.time||(n.value.time=A),x();const F=document.getElementById("s-time");F&&(F.value=A)}if(f.glareWorld=null,f.glareAmt=0,k&&m.glare){y.apply(i,0,0),i.updateMatrixWorld();const se=new B(m.glare[0]*2-1,m.glare[1]*2-1,.5).unproject(i).sub(i.position).normalize();f.glareWorld=i.position.clone().addScaledVector(se,11),f.glareAmt=m.glare[2]}const U=st("compare");U.src="photos-ref/"+m.photo+".jpg"};Q(H??s,!!H),y.apply(i,0,0),zo(.92,"Compiling shaders"),await p.compileAsync(l,i),zo(1,"Ready"),st("loader").hidden=!0;let V=e.autostart||!e.hud?"play":"title",pe=!!H&&(!e.hud||e.autostart)&&!e.hud;const ne=new Set,le={move:new yt,run:!1,crouch:!1,lookDX:0,lookDY:0};let E=!1,W=!1;const Y={id:-1,x:0,y:0,cx:0,cy:0},de={id:-1,x:0,y:0};let Me=!1,Se=0,Ie=0;const Ve=.0022,it=st("hud"),ct=st("panel"),Xe=st("title"),Ke=m=>{const k=st("toast");k.textContent=m,k.classList.add("show"),clearTimeout(Ke.h),Ke.h=window.setTimeout(()=>k.classList.remove("show"),1800)},X=m=>{V=m,Xe.hidden=m!=="title",it.hidden=m==="title"||!e.hud,ct.hidden=m!=="pause",m!=="play"&&document.pointerLockElement&&document.exitPointerLock()};X(V);const Ge=()=>{V==="play"&&n.value.sound&&I.start()};window.addEventListener("click",Ge),window.addEventListener("pointerdown",Ge),window.addEventListener("touchend",Ge,{passive:!0});const _e=()=>{if(!(Mo||!e.hud))try{const m=r.requestPointerLock();m&&typeof m.catch=="function"&&m.catch(()=>{})}catch{}};st("explore").addEventListener("click",()=>{pe=!1,X("play"),_e()});const ft=()=>X("pause");st("title-gear").addEventListener("click",ft),st("btn-pause").addEventListener("click",ft),st("panel-close").addEventListener("click",()=>X(Xe.hidden||V!=="title"?"play":"title")),st("btn-resume").addEventListener("click",()=>{X("play"),_e()}),st("btn-restart").addEventListener("click",()=>{Q(s),X("play"),_e(),Ke(t?"Back at the Eva lawn":a?"Back at the Jorge bench":o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&V==="play"&&!Mo&&X("pause")}),r.addEventListener("click",()=>{V==="play"&&!document.pointerLockElement&&_e()}),window.addEventListener("keydown",m=>{var k,A;m.repeat||Ge(),ne.add(m.code),m.code==="Escape"&&(V==="pause"?(X("play"),_e()):V==="play"&&X("pause")),V==="play"&&(m.code==="KeyF"&&!m.shiftKey&&(n.set("flashlight",!n.value.flashlight),Ke(n.value.flashlight?"Torch on":"Torch off")),m.code==="KeyF"&&m.shiftKey&&((A=(k=document.documentElement).requestFullscreen)==null||A.call(k)),m.code==="KeyG"&&(n.set("bounce",!n.value.bounce),Ke(n.value.bounce?"Bounced light on":"Bounced light off")),m.code==="KeyC"&&(E=!E),m.code==="KeyP"&&fe())}),window.addEventListener("keyup",m=>ne.delete(m.code)),window.addEventListener("blur",()=>ne.clear()),document.addEventListener("mousemove",m=>{V==="play"&&(document.pointerLockElement===r?(le.lookDX+=m.movementX*Ve,le.lookDY+=m.movementY*Ve):Me&&(le.lookDX+=(m.clientX-Se)*Ve*1.4,le.lookDY+=(m.clientY-Ie)*Ve*1.4,Se=m.clientX,Ie=m.clientY))}),r.addEventListener("mousedown",m=>{Me=!0,Se=m.clientX,Ie=m.clientY}),window.addEventListener("mouseup",()=>Me=!1);const We=st("stick"),et=We.querySelector("i");We.addEventListener("touchstart",m=>{const k=m.changedTouches[0],A=We.getBoundingClientRect();Y.id=k.identifier,Y.cx=A.left+A.width/2,Y.cy=A.top+A.height/2,Y.x=(k.clientX-Y.cx)/(A.width/2),Y.y=(k.clientY-Y.cy)/(A.height/2),m.preventDefault()},{passive:!1});const lt=m=>{for(const k of Array.from(m.changedTouches))if(k.identifier===Y.id){const A=We.getBoundingClientRect();let _=(k.clientX-Y.cx)/(A.width/2),T=(k.clientY-Y.cy)/(A.height/2);const R=Math.hypot(_,T);R>1&&(_/=R,T/=R),Y.x=_,Y.y=T,et.style.transform="translate("+_*34+"px,"+T*34+"px)"}else k.identifier===de.id&&(le.lookDX+=(k.clientX-de.x)*.0048,le.lookDY+=(k.clientY-de.y)*.0048,de.x=k.clientX,de.y=k.clientY);m.preventDefault()},It=m=>{for(const k of Array.from(m.changedTouches))k.identifier===Y.id&&(Y.id=-1,Y.x=Y.y=0,et.style.transform=""),k.identifier===de.id&&(de.id=-1)};r.addEventListener("touchstart",m=>{if(V!=="play")return;const k=m.changedTouches[0];de.id<0&&(de.id=k.identifier,de.x=k.clientX,de.y=k.clientY),m.preventDefault()},{passive:!1}),window.addEventListener("touchmove",lt,{passive:!1}),window.addEventListener("touchend",It),window.addEventListener("touchcancel",It),st("btn-crouch").addEventListener("click",()=>E=!E),st("btn-run").addEventListener("click",()=>{W=!W,st("btn-run").classList.toggle("on",W)}),st("btn-torch").addEventListener("click",()=>n.set("flashlight",!n.value.flashlight));const nt=[["exposure",m=>(m>=0?"+":"")+m.toFixed(1)+" EV"],["bodycam",m=>Math.round(m*100)+"%"],["motion",m=>Math.round(m*100)+"%"],["sharpness",m=>Math.round(m*100)+"%"]];for(const[m,k]of nt){const A=st("s-"+m),_=st("o-"+m);A.value=String(n.value[m]),_.textContent=k(Number(A.value)),A.addEventListener("input",()=>{n.set(m,Number(A.value)),_.textContent=k(Number(A.value))})}const Oe=st("s-quality"),Ze=()=>Oe.querySelectorAll("button").forEach(m=>m.classList.toggle("on",m.dataset.q===n.value.quality));Ze(),Oe.querySelectorAll("button").forEach(m=>m.addEventListener("click",()=>{const k=m.dataset.q;n.set("quality",k),f.setQuality(O0[k]),M(),x(),Ze(),Ke(O0[k].label)}));const q=st("s-time");q.value=n.value.time,q.addEventListener("change",()=>{n.set("time",q.value),x()});const N=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[m,k]of N){const A=st(m);A.checked=!!n.value[k],A.addEventListener("change",()=>n.set(k,A.checked))}n.on((m,k)=>{for(const[A,_]of N)_===k&&(st(A).checked=!!m[_]);k==="sound"&&(I.setEnabled(m.sound),m.sound&&I.start())});const K=st("photo-views");for(const m of[...ea,...as,...ss,...ts]){const k=document.createElement("button");k.innerHTML="<b>"+m.id+"</b>"+m.label,k.title=m.note+" ("+m.photo+")",k.addEventListener("click",()=>{if(ts.includes(m)!==!!t||as.includes(m)!==!!o||ss.includes(m)!==!!a){const A=new URL(location.href);A.searchParams.set("cam",m.id),location.assign(A);return}Q(m),X("play"),_e()}),K.appendChild(k)}const Z=st("t-compare");Z.addEventListener("change",()=>st("compare").hidden=!Z.checked);const fe=()=>{f.render(l,i,{time:performance.now()/1e3,dt:1/60});const m=r.toDataURL("image/jpeg",.92),k=document.createElement("a"),A=new Date,_=T=>String(T).padStart(2,"0");k.download="villacana-"+A.getFullYear()+"-"+_(A.getMonth()+1)+"-"+_(A.getDate())+"T"+_(A.getHours())+"-"+_(A.getMinutes())+"-"+_(A.getSeconds())+".jpg",k.href=m,k.click(),Ke("Still saved")};st("btn-save").addEventListener("click",fe),window.addEventListener("resize",M);let te=performance.now(),O=0,re=0,ie=0,ve=0,be="",Ce=0;const he={camera:i,pipeline:f,scene:l,store:n,world:D,player:y,frames:0,fps:0,openPanel:ft,goHero:Q};window.__pilot=he;const Ee=m=>{const k=Math.min(.1,(m-te)/1e3);te=m;const A=m/1e3;Te.uTime.value=A;const _=n.value;if(Te.uBounce.value+=((_.bounce?1:0)-Te.uBounce.value)*Math.min(1,k*6),v.intensity=_.flashlight?14:0,V==="play"&&!pe){const T=R=>ne.has(R)?1:0;le.move.set(T("KeyD")-T("KeyA")+Y.x,T("KeyW")+T("ArrowUp")-T("KeyS")-T("ArrowDown")-Y.y),le.lookDX+=(T("ArrowRight")-T("ArrowLeft"))*k*1.8,le.run=ne.has("ShiftLeft")||ne.has("ShiftRight")||W||Math.hypot(Y.x,Y.y)>.95,le.crouch=E,y.update(k,le,_.motion)}else V==="title"&&(le.lookDX=Math.sin(A*.15)*6e-4,le.lookDY=0,le.move.set(0,0),y.update(k,le,_.motion));if(le.lookDX=0,le.lookDY=0,y.apply(i,pe?0:_.motion,A),C(),d.follow(i),I.update(i.position.x,i.position.y,i.position.z,y.yaw,D.coverAt(y.x,y.z),A),V==="play"&&e.hud){const T=t?"Eva · Teodoro · provisional":a?"Jorge · provisional":o?"Paseo · provisional":Cc(y.x,y.z);T!==be&&(be=T,Ce=A,st("place").textContent=T),st("place").style.opacity=A-Ce<3.5?"1":"0"}D.motes.group.visible=_.shafts,D.motes.bind(c,f.height/(2*Math.tan(i.fov*Math.PI/360))),f.render(l,i,{time:A,dt:k}),O++,ve++,ie+=k,ie>1&&(re=ve/ie,ve=0,ie=0),he.frames=O,he.fps=Math.round(re),requestAnimationFrame(Ee)};y.onStep=m=>I.step(D.surfaceAt(y.x,y.z),m,le.crouch),requestAnimationFrame(Ee)}Gc().catch(e=>da(String(e&&e.message?e.message:e)));export{Le as M,Qn as a,mc as b,kc as c,zc as d,Tn as e,fc as f,cc as g,g0 as h,G1 as i,Lc as l,Qe as m,Sa as p,ut as r,Be as t,Dt as x};
